/* Bundled offline from IcestoneTech/video-studio-core@45ac8712bf31d6fe3e3f92213d36ce46f5129443 (@ovs/workbench-ui) */
import { r as f, j as me, c as Gc, R as Xn } from "./react-vendor.js";
import { getActiveTimelineId as ht, aG as Fo, D as zo, syncActiveTimelineSnapshot as Ge, createTimelineInProject as Si, getProjectTimelines as Uo, duplicateTimelineInProject as ki, switchTimelineInProject as Pi, renameTimelineInProject as Ti, deleteTimelineInProject as Mi, createTimeRange as Oe, ClipSchema as es, S as Kc, B as ts, aH as Vc, M as Ri, createRationalTime as ae, aI as xi, aJ as _i, v as pt, aK as kt, o as Ai, t as Zc, aL as zc, createBlankStudioProject as Wc, ProjectDocumentSchema as Qt, AssetReferenceSchema as Ro, l as qc, aM as Qc, aN as Jc, importTimelinesIntoProject as Xc, aO as Yc, MathExplainerSceneSchema as el, e as tl, d as sl, aP as ol, _ as We, af as nl, aQ as il, aR as al, aS as rl, aT as cl, a as ll, aU as dl, aV as ul, aW as pl, aX as hl, a7 as Yn, aE as ml, ab as gl, aY as fl, ah as Ho, aZ as vl, a_ as bl, a4 as yl, a$ as Il, b0 as ei, b1 as Cl, b2 as xo, b3 as Sl, b4 as kl, b5 as Pl, b6 as Tl, b7 as Ml, a9 as Dt, parseOvsActionsFromReply as Os, orcaHistoryFingerprint as Ds, b8 as It, b9 as _o, extractFallbackLocalMediaActionsFromReply as Ao, ba as Rl, bb as Go, routeRoomMessage as xl, ac as _l, bc as Hs, bd as Al, a8 as ti, ar as Bl, aa as El, be as wl, bf as jl, bg as Ol, bh as Dl, bi as Nl, bj as si, ai as $l, bk as Ns, extractRawMentionHandles as Ll, O as Fl } from "./core-schema.js";
import { bl as Bu, bm as Eu, bn as wu, BUILTIN_DIRECTOR_SKILL_IDS as ju, bo as Ou, bp as Du, BuiltinDirectorSkillIdSchema as Nu, X as $u, bq as Lu, br as Fu, ax as Uu, bs as Hu, DIRECTOR_SKILLS_CATALOG as Gu, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Ku, DirectorSkillCatalogEntrySchema as Vu, DirectorSkillUpstreamSourceSchema as Zu, bt as zu, MATH_EXPLAINER_TEMPLATES as Wu, MATH_EXPLAINER_TEMPLATE_IDS as qu, x as Qu, bu as Ju, bv as Xu, bw as Yu, bx as ep, aF as tp, by as sp, bz as op, c as np, bA as ip, bB as ap, bC as rp, bD as cp, bE as lp, bF as dp, bG as up, TimelineSequenceSchema as pp, bH as hp, as as mp, bI as gp, bJ as fp, createInitialProject as vp, bK as bp, getDirectorSkillById as yp, getDirectorSkillsForRole as Ip, E as Cp, isBuiltinDirectorSkillId as Sp, bL as kp, matchExplicitDirectorSkillIdInText as Pp, bM as Tp, aw as Mp, am as Rp } from "./core-schema.js";
import { I as Ul, W as Bi, D as $s, d as oi, e as Hl, f as Gl, P as Kl, O as Vl, g as Zl, G as zl, S as Wl, h as ql, E as Ql, i as Jl, j as Xl, T as Yl, k as ed, l as Yt, m as td } from "./workbench-modals.js";
import { A as _p } from "./workbench-modals.js";
import { D as sd, q as od, s as nd, v as id, t as ad, u as rd, w as cd, x as ld, y as dd, A as ud, B as pd, z as hd, E as md, F as gd, G as Ei, H as vs, I as Ko, J as wi, K as Gs, j as fd, k as ji, m as Oi, l as Di, T as Jt, L as Ni, O as vd, Q as ni, R as ii, S as bd, U as Ks, V as ai, X as ri, Y as ci, Z as li, _ as yd, $ as Id, a0 as Cd, a1 as Sd, a2 as kd, a3 as Pd, a4 as Td, a5 as Bo, a6 as Md, a7 as Rd, a8 as xd, a9 as _d, n as Ad } from "./ovs-engines.js";
import { o as Bp, aa as Ep, M as wp, P as jp, ab as Op, ac as Dp, ad as Np } from "./ovs-engines.js";
import { r as Bd, p as Ed, b as Vo, g as wd, B as jd, d as Eo, e as wo, h as gs, i as Od, j as Dd, m as Nd, k as $d, A as Ld, l as Fd, n as jo, P as Ud, F as Hd, o as Gd, M as Kd, q as Vd } from "./workbench-components.js";
import { s as Lp, V as Fp, t as Up, v as Hp } from "./workbench-components.js";
const di = "ovs.webgpu-compositor", ui = "ovs.export-interop", pi = sd.id, Wo = {
  serializeProjectToOtio: cd,
  validateOtioDocument: rd,
  exportProjectToFcpxml: ad,
  validateFcpxmlDocument: id,
  createDefaultLocalRenderSpec: nd,
  planFfmpegRender: od
}, Zd = [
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
function hi(h) {
  const e = h.list(), s = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = Zd.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = s.length, a = n > 0 ? "external_enhanced" : "builtin_ready", l = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : gd;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: i
  };
}
function zd() {
  return {
    manifest: {
      id: di,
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
      const h = Date.now(), e = await Ed(), s = Math.max(0, Date.now() - h);
      return {
        connectorId: di,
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
      return Bd(h);
    }
  };
}
function Wd(h = Wo) {
  return {
    manifest: {
      id: ui,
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
        connectorId: ui,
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
      return Vo(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function qd(h = {}, e = {}) {
  const s = e.exportProvider ?? Wo, t = new ld(h);
  return t.register(zd()), t.register(Wd(s)), dd(t, e.aiProviders), t.register(new ud(e.aeBridge)), t.register(new pd()), t.register(new hd()), t.register(md()), t;
}
function Qd(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Ei(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Jd(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Ei(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Xt(h, e) {
  return JSON.stringify([h, e]);
}
function ot(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function mi(h, e, s) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const l of h) {
    if (l.type !== "import_local_media") {
      t.push(l);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: m, title: p } = l, v = (T) => JSON.stringify([
      T.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? m : void 0,
      p
    ]), k = v(l.filePath);
    if (a.has(k)) continue;
    const b = e ? await e(l, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: l.filePath };
    if ("error" in b) {
      n.push(b.error);
      continue;
    }
    const y = v("pending" in b ? b.pending.filePath : b.filePath);
    a.has(y) || ("pending" in b ? i.push(b.pending) : t.push({ ...l, filePath: b.filePath })), a.add(k), a.add(y);
  }
  return { ready: t, pending: i, warnings: n };
}
class Xd {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const t = new Set(s.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (ot(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of s.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, t.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function Yd(h, e) {
  const s = [], t = [];
  for (const i of h) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      s.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? s.push({ action: i, media: n.media }) : t.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: s, warnings: t };
}
function ps(h, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: s } : t) };
}
function gi(h, e, s) {
  return _i.parse({ id: s, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function $i(h, e) {
  const s = (c) => zo(c, e), t = (c, d) => {
    const m = Math.round((ts(c) + ts(d)) * e);
    return ae(Math.max(d.value > 0 ? 1 : 0, m - s(c).value), e);
  }, i = (c) => ({
    startTime: s(c.startTime),
    duration: t(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: s(c.time),
    duration: c.duration && t(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: s(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return Ge({
    ...h,
    playhead: s(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((d) => ({
        ...d,
        timelineStart: s(d.timelineStart),
        sourceRange: {
          startTime: s(d.sourceRange.startTime),
          duration: t(d.timelineStart, d.sourceRange.duration)
        },
        mediaRef: a(d.mediaRef),
        takes: d.takes.map((m) => ({ ...m, mediaRef: a(m.mediaRef) })),
        markers: d.markers.map(n),
        subtitleCues: d.subtitleCues.map((m) => ({ ...m, range: i(m.range) })),
        beatMarkers: d.beatMarkers.map((m) => ({ ...m, time: s(m.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function fi(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Li(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function eu(h, e) {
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
function Fi(h, e, s, t = !1) {
  const i = s ? h.tracks.find((n) => n.id === s) : h.tracks.find((n) => n.kind === e);
  if (s) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Li(s);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!t)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function tu(h, e) {
  try {
    if (Fi(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function su(h, { action: e, media: s }, t) {
  const i = h.settings.fps, n = (y) => ae(y, i), a = (y) => Math.round(ts(y) * i), l = (y, T, A = 0) => y ?? (T === void 0 ? A : Math.round(T * i)), c = (y, T, A = !1) => {
    const P = Fi(h, y, T, A);
    if (P) return { track: P, project: h };
    const E = T ?? (y === "subtitle" ? "trk_s1" : y === "audio" ? "trk_a1" : y === "video" ? "trk_v1" : `${t}_track`), j = xi.parse({ kind: y, id: E, name: eu(y, E) });
    return { track: j, project: { ...h, tracks: [...h.tracks, j] } };
  };
  if (e.type === "create_timeline") {
    const y = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, T = e.aspectRatio ? y[e.aspectRatio] : void 0, A = e.width ?? T?.[0], P = e.height ?? T?.[1];
    return {
      project: Si(h, {
        name: e.name,
        settings: {
          ...A !== void 0 ? { width: A } : {},
          ...P !== void 0 ? { height: P } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const y = Uo(h), T = (A) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const P = y.filter((E) => E.name === e.name);
        if (P.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (P.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${P.map((E) => E.id).join("、")}），请指定具体的 timelineId。`);
        return P[0].id;
      }
      if (A)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return ht(h);
    };
    return e.type === "duplicate_timeline" ? { project: ki(h, T(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Pi(h, T(!0)) } : e.type === "rename_timeline" ? { project: Ti(h, e.timelineId ?? ht(h), e.name) } : { project: Mi(h, T(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: y, width: T = h.settings.width, height: A = h.settings.height, fps: P = i } = e, E = P === i ? h : $i(h, P);
    return { project: Ge({ ...E, name: y ?? h.name, settings: { ...E.settings, width: T, height: A, fps: P } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const y = e.type === "add_shot_clip" ? e : void 0, T = y?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = y?.trackKind ?? (T && y ? h.tracks.find((u) => u.id === T)?.kind ?? Li(T) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), P = c(A, T, !!y?.trackKind);
    if (P.track.locked) throw new Error("轨道已锁定。");
    const E = s ? Math.floor(s.durationSeconds * i + 1e-6) : l(y?.durationFrames, y?.durationSec, 3 * i), j = Oe(n(0), n(Math.max(1, Math.round(E))));
    if (e.type === "import_local_media" && s) {
      const u = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const Z = es.parse({
          id: t,
          name: e.title ?? s.name ?? "素材",
          timelineStart: n(l(e.startFrame, e.startSec, 0)),
          sourceRange: j,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: u
        }), B = ps(P.project, P.track, []);
        return { project: vs(B, P.track.id, Z), primary: Z };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const Z = fi(s.filePath), B = P.track.clips.find(
          (L) => fi(L.mediaRef.uri) === Z
        );
        if (B) {
          const L = {
            ...B,
            name: e.title ?? s.name ?? B.name,
            sourceRange: j,
            mediaRef: { ...B.mediaRef, ...u }
          };
          return {
            project: ps(
              P.project,
              P.track,
              P.track.clips.map((U) => U.id === B.id ? L : U)
            ),
            primary: L,
            warning: `目标轨道 ${P.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const H = P.track.clips.reduce((u, Z) => Math.max(u, a(Z.timelineStart) + a(Z.sourceRange.duration)), 0), $ = es.parse({
      id: t,
      name: e.title ?? y?.label ?? s?.name ?? "分镜",
      timelineStart: n(l(e.startFrame, e.startSec, H)),
      sourceRange: j,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: y ? { storyboard: !0, label: y.label, notes: y.notes, prompt: y.prompt, colorTag: y.colorTag } : void 0,
      transitionIn: y?.transitionIn ? gi(y.transitionIn, Math.min(0.5, E / i), `${t}_in`) : void 0
    });
    return { project: vs(P.project, P.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const y = c("subtitle");
    let T = e.subtitleId ?? `${t}_cue`, A = e.subtitleId ? y.track.clips.find((L) => L.subtitleCues.some((U) => U.id === T)) : void 0, P = A?.subtitleCues.find((L) => L.id === T);
    const E = l(e.startFrame, e.startSec, a(P ? P.range.startTime : h.playhead)), j = l(e.endFrame, e.endSec, P ? E + a(P.range.duration) : E + Math.round(2 * i));
    if (j <= E) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), U = j - E;
      for (const le of y.track.clips) {
        const pe = le.subtitleCues.find(
          (ve) => ve.text.trim() === L && a(ve.range.startTime) === E && a(ve.range.duration) === U
        );
        if (pe) {
          A = le, P = pe, T = pe.id;
          break;
        }
      }
    }
    const H = Kc.parse({ id: T, text: e.text, range: Oe(n(E), n(j - E)), style: e.style ?? P?.style }), $ = A ?? y.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? y.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), u = $ ?? es.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Oe(n(0), n(j)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), Z = u.subtitleCues.some((L) => L.id === T) ? u.subtitleCues.map((L) => L.id === T ? H : L) : [...u.subtitleCues, H], B = {
      ...u,
      subtitleCues: Z,
      sourceRange: { ...u.sourceRange, duration: n(Math.max(j, a(u.sourceRange.duration))) }
    };
    return { project: ps(y.project, y.track, $ ? y.track.clips.map((L) => L.id === u.id ? B : L) : [...y.track.clips, B]), primary: { ...B, timelineStart: n(E) } };
  }
  if (e.type === "update_color_grade") {
    const y = h.nodeGraphs.find((O) => O.nodes.some((M) => M.kind === "color_grade"));
    if (!y) throw new Error("未找到调色节点。");
    const T = wd(h.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, P = A && T.find((O) => O.id === A || O.title === A), E = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, j = (O) => typeof O == "number" && Number.isFinite(O) ? O : void 0, H = (O, M, z) => Math.max(M, Math.min(z, O)), $ = j(e.exposure), u = j(e.contrast), Z = j(e.saturation), B = j(e.temperature), L = j(e.warmth), U = $ !== void 0 || u !== void 0 || Z !== void 0 || B !== void 0 || L !== void 0, le = !!(e.lutPreset && !P && E === void 0);
    if (le && !U) {
      const O = T.map((M) => M.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${O}。`);
    }
    let pe = B;
    pe === void 0 && L !== void 0 && (pe = Math.abs(L) <= 1 ? L * 100 : L);
    const ve = pe === void 0 ? E : H(pe, -100, 100), ee = y.nodes.map((O) => {
      if (O.kind === "lut_3d" && P) return { ...O, params: { ...O.params, lutId: P.id } };
      if (O.kind !== "color_grade") return O;
      const M = $ !== void 0 ? H($, -6, 6) : O.params.exposure, z = u !== void 0 ? H(u, 0, 3) : O.params.contrast, Re = Z !== void 0 ? H(Z, 0, 3) : O.params.saturation, xe = ve ?? O.params.temperature;
      return { ...O, params: { ...O.params, exposure: M, contrast: z, saturation: Re, temperature: xe } };
    }), Me = P && ee.some((O) => O.kind === "lut_3d") && !h.luts.some((O) => O.id === P.id), Se = le ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: Me ? [...h.luts, P] : h.luts,
        nodeGraphs: h.nodeGraphs.map((O) => O.id === y.id ? { ...y, nodes: ee } : O)
      },
      ...Se ? { warning: Se } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), v = h.tracks.find((y) => d ? y.id === d : p ? y.clips.some((T) => T.id === p) : y.kind === "video"), k = p ? v?.clips.find((y) => y.id === p) : v?.clips[m ?? -1];
  if (!v || !k) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: ps(h, v, v.clips.filter((y) => y.id !== k.id)) };
  if (e.type === "split_clip") {
    const y = n(l(e.atFrame, e.atSec, a(h.playhead))), T = Ko(h, k.id, y), A = T.tracks.find((P) => P.id === v.id)?.clips.find((P) => a(P.timelineStart) === y.value);
    return { project: T, primary: A };
  }
  if (e.type === "move_clip") {
    const y = n(l(e.startFrame, e.startSec, a(k.timelineStart)));
    return { project: wi(h, k.id, e.targetTrackId ?? v.id, y), primary: { ...k, timelineStart: y } };
  }
  if (e.type === "trim_clip") {
    const y = a(k.sourceRange.startTime), T = e.inFrame ?? y, A = y + a(k.sourceRange.duration), P = e.outFrame ?? l(e.durationFrames, e.durationSec, A - T) + T;
    if (P <= T) throw new Error("修剪后的片段必须大于零帧。");
    let E = h;
    return P > A && (E = Gs(E, k.id, "out", n(P - A))), T !== y && (E = Gs(E, k.id, "in", n(T - y))), P < A && (E = Gs(E, k.id, "out", n(P - A))), { project: E, primary: E.tracks.find((j) => j.id === v.id)?.clips.find((j) => j.id === k.id) };
  }
  let b;
  if (e.type === "set_transition") {
    const y = Math.min(30, ts(k.sourceRange.duration), l(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    b = { ...k, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: gi(e.transitionType ?? e.typeName ?? "fade", y, t) };
  } else if (e.type === "apply_motion_3d") {
    const y = Vc.parse(e.preset), T = Ri.parse({ ...fd(y).defaultScene, ...e.params, presetId: y });
    b = { ...k, motion3D: T, postprocessing: T.postprocessing };
  } else {
    const y = ji.parse(e.preset), T = Oi.parse({ ...Di(y).defaultParams, ...e.params });
    b = { ...k, metadata: { ...k.metadata, commercialMotion: { templateId: y, params: T, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: ps(h, v, v.clips.map((y) => y.id === k.id ? b : y)), primary: b };
}
function Oo(h, e, s) {
  let t = h, i;
  const n = [], a = [];
  let l = 0;
  e.forEach((k, b) => {
    try {
      const y = ht(t), T = su(t, k, `chat_${Fo(s).slice(0, 14)}_${b}`);
      if (T.warning && n.push(T.warning), T.project === t) return;
      const A = ht(T.project);
      t = T.project, A !== y ? i = T.primary : i ??= T.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: zo(i.timelineStart, t.settings.fps) }), a.push(k.action.type);
    } catch (y) {
      l += 1, n.push(`${k.action.type}：${y instanceof Error ? y.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((k) => k.clips.some((b) => b.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((k) => k.clips.some((b) => b.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null }), t = Ge(t);
  const c = a.filter((k) => k === "add_shot_clip").length, d = a.filter((k) => k === "upsert_subtitle").length, m = a.includes("update_color_grade"), p = a.filter((k) => k.endsWith("_timeline")).length, v = [
    p ? `${p} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    d ? `+${d} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: l, warnings: n, summaryZh: `已同步时间轴：${v || `${a.length} 项编辑`}` };
}
const fs = (h) => h !== null && typeof h == "object" && !Array.isArray(h), ms = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), Do = (h) => fs(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function ou(h, e) {
  const s = ({ revision: t, updatedAt: i, ...n }) => n;
  return !ms(s(h), s(e));
}
function No(h) {
  const e = /* @__PURE__ */ new Map();
  for (const s of h) {
    const t = fs(s) ? s.messageId ?? s.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, s);
  }
  return e;
}
function Zo(h, e, s, t) {
  if (ms(e, h) || ms(e, s)) return s;
  if (ms(s, h)) return e;
  if (t && Do(h) && Do(e) && Do(s) && (h.rate !== e.rate || h.rate !== s.rate))
    return ms(zo(h, s.rate), s) ? e : s;
  if (fs(e) && fs(s) && (h === void 0 || fs(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Zo(h?.[n], e[n], s[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (h === void 0 || Array.isArray(h))) {
    const i = No(h ?? []), n = No(e), a = No(s);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((c) => Zo(i.get(c), n.get(c), a.get(c), t)).filter((c) => c !== void 0);
  }
  return s;
}
function Ls(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ui(h, e, s, t = !1) {
  const i = e.collaborationRoom, n = s.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), l = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !l.length && !i?.messages.length) return h;
  const c = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const p = d.get(m.messageId), v = m.turnTrace?.actionExecution, k = p?.turnTrace?.actionExecution;
    v && (!k || !t || k.status === "proposed" && v.status !== "proposed" || k.status === "applied" && v.status === "undone") || !p && (t || m.turnTrace) || Ls(m) && !Ls(p) && (!t || !k) ? c.set(m.messageId, m) : p && Ls(p) && !Ls(m) && c.set(m.messageId, p);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? kt(),
      messages: [...c.values()],
      ...l.length ? { executedActionBatchKeys: l } : {}
    }
  };
}
function nu(h, e, s, t) {
  if (!h.timelines?.length) return h;
  const i = ht(h);
  if (s.activeTimelineId === t.activeTimelineId)
    return Ge(h);
  const n = ht(e);
  if (!t.timelines?.length && s.timelines?.length && i !== n) {
    const l = h.timelines.map(
      (d) => d.id === n ? { ...d, settings: t.settings, tracks: t.tracks, playhead: t.playhead, selectedClipId: t.selectedClipId ?? null } : d
    ), c = l.find((d) => d.id === i) ?? l[0];
    return { ...h, timelines: l, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const a = h.timelines.find((l) => l.id === i) ?? h.timelines[0];
  return {
    ...h,
    activeTimelineId: a.id,
    settings: a.settings,
    tracks: a.tracks,
    playhead: a.playhead,
    selectedClipId: a.selectedClipId ?? null
  };
}
function Hi(h, e) {
  const s = Ge(Ui(e, h, e, !0));
  return pt(s).valid ? s : e;
}
function iu(h, e, s) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== s.settings.fps;
  try {
    const i = Ui(Zo(h, e, s, t), e, s), n = nu(i, h, e, s), a = t ? $i(n, n.settings.fps) : n;
    if (pt(a).valid) return a;
  } catch {
  }
  return Hi(e, s);
}
function qo(h, e, s, t) {
  const i = h.tracks.find((a) => a.id === s && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = xi.parse({ id: h.tracks.some((a) => a.id === s) ? `${s}_${h.revision}` : s, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function Qo(h, e) {
  return h.clips.reduce((s, t) => {
    const i = Zc(Oe(t.timelineStart, t.sourceRange.duration));
    return Ai(i, s) > 0 ? i : s;
  }, ae(0, e));
}
function Gi(h, e) {
  return ae(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function au(h, e) {
  let s = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const l = a.kind === "audio", c = qo(s, l ? "audio" : "video", l ? "trk_a1" : "trk_v1", l ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = Gi(a.durationSeconds, t), p = Oe(ae(0, t), m);
    s = vs(c.project, c.track.id, es.parse({
      id: d,
      name: a.name,
      timelineStart: Qo(c.track, t),
      sourceRange: p,
      nodeGraphId: l ? void 0 : h.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: p,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), i ??= d;
  }
  return i ? { ...s, selectedClipId: i } : s;
}
function Ki(h, e, s) {
  const t = h.mediaRef.metadata?.duration;
  return Gi(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, s);
}
function ru(h, e, s) {
  const t = h.settings.fps, i = qo(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === a)) return h;
  const l = h.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return vs(i.project, i.track.id, es.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: l?.timelineStart ?? Qo(i.track, t),
    sourceRange: Oe(ae(0, t), Ki(n, s, t)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: a })),
    metadata: { generationTargetClipId: l?.id }
  }));
}
function cu(h, e) {
  const s = h.tracks.find((b) => b.kind === "take-candidates"), t = s?.clips.find((b) => b.takes.some((y) => y.id === e)), i = t?.takes.find((b) => b.id === e);
  if (!t || !i || !s) return h;
  const { track: n, project: a } = qo(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new Jt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const l = h.settings.fps, c = n.clips.find((b) => b.id === t.metadata?.generationTargetClipId), d = Ki(i, t.sourceRange.duration.value / l, l), m = Oe(
    ae(0, l),
    c && Ai(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), p = {
    ...c ?? t,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? Qo(n, l),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, v = t.takes.filter((b) => b.id !== e), k = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((b) => b.id === n.id ? { ...b, clips: c ? b.clips.map((y) => y.id === p.id ? p : y) : [...b.clips, p] } : b.id !== s.id ? b : { ...b, clips: b.clips.flatMap((y) => y.id !== t.id ? [y] : v.length ? [{ ...y, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return Ni(k, p.id, e);
}
const lu = "ovs.ae.v1";
function du(h) {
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
function uu(h, e) {
  const s = Bi.find(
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
function pu(h, e) {
  const s = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (s[n] = t.health ? t.health.status : "unchecked");
  }
  return s;
}
function hu(h) {
  const e = h.audioMixSpec ?? Ks(-14), s = h.voiceProfiles?.[0] ?? null;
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
function mu(h) {
  const e = h.settings.fps, s = h.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), i = h.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), a = h.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), l = i.reduce((c, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: s,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(l.toFixed(2)),
    withinOneFrame: l <= t,
    beatLockedCutCount: n.length,
    alignedCueCount: a.length
  };
}
function gu(h) {
  const e = [];
  for (const s of h.tracks)
    if (s.kind === "video")
      for (const t of s.clips)
        for (const i of t.takes)
          i.status === "candidate" && e.push({
            id: `prop_${t.id}_${i.id}`,
            actor: "orca-plugin",
            clipId: t.id,
            takeId: i.id,
            label: i.label,
            summary: `Candidate take (${i.providerId}) ready for human promotion on ${t.name}`,
            status: "pending"
          });
  return e;
}
const jt = 2500, vi = 3e4, fu = "bot-group-member-";
function bi(h) {
  return h.toLowerCase().startsWith(fu);
}
function Fs(h) {
  if (!h?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const t = Object.entries(s).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(t.map(([i, n]) => [i, e(n)]));
    }
    return s;
  };
  return JSON.stringify(e(h));
}
function St(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function tt(h) {
  return !St(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function $o(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Ct(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function hs(h, e, s) {
  return !h || !e || h === e ? !0 : bi(h) || bi(e);
}
function st(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? Xt(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class vu {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Xd();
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
  aeHostDiagnostics = Ul;
  aeSelectedTemplateId = Bi[0]?.id ?? "ovs_tpl_kinetic_title";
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
  activePendingMessageIds = /* @__PURE__ */ new Set();
  hasActivePendingTracker = !1;
  adoptedExternalProposalIds = /* @__PURE__ */ new Map();
  autonomousDrainQueue = Promise.resolve();
  disposed = !1;
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = Wc(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const t = new zc(Ge(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = t.execute.bind(t), a = t.patchSnapshots.bind(t), l = t.undo.bind(t), c = t.redo.bind(t);
    t.execute = (d, m) => (i(), n(
      {
        ...d,
        apply: (p) => Ge(d.apply(p))
      },
      m ? Ge(m) : void 0
    )), t.patchSnapshots = (d) => {
      i(), a((m) => Ge(d(m)));
    }, t.undo = () => (i(), l()), t.redo = () => (i(), c()), this.history = t, this.exportProvider = s.exportProvider ?? Wo, this.connectorRegistry = s.connectorRegistry ?? qd(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new vd({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new jd(() => this.emit(!0));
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
    const e = Ge({
      ...this.getBaseProjectDoc(),
      revision: this.publishedRevision,
      selectedClipId: this.selectedClipId,
      playhead: { ...this.playhead }
    });
    return this.cachedAuthProject = e, this.cachedAuthVersion = this.projectDocVersion, this.cachedAuthRev = this.publishedRevision, this.cachedAuthClipId = this.selectedClipId, this.cachedAuthPlayhead = this.playhead, e;
  }
  getMemoizedBotProposals(e) {
    if (this.cachedBotProposalsTracks === e.tracks)
      return this.cachedBotProposals;
    const s = gu(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return hi(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const t = Qt.parse(e), i = t.id !== this.history.current.id, n = s && !i;
    this.liveProjectBaseline = t, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(t, n, !n);
  }
  replaceProjectDocument(e, s, t = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => a
    }), this.publishedRevision = n, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, s || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const s = this.getAuthoritativeProject();
    if (e.id !== s.id) return;
    const t = Qt.safeParse(e);
    if (!t.success || !pt(t.data).valid) return;
    const i = t.data, n = iu(this.liveProjectBaseline, s, i), a = pt(n).valid ? n : Hi(s, i), l = this.adoptedExternalProposalIds.get(i.id), c = l?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (p) => !l.has(p.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(s, c), m = Eo(s, c);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(c, !0);
    else {
      const p = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), v = { ...c, revision: p };
      this.history.patchSnapshots((k) => k === s ? v : k), this.publishedRevision = p, this.syncChoreographerLiveState(v), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, s) {
    const t = (i) => ({
      name: i.name,
      settings: i.settings,
      tracks: i.tracks,
      timelines: i.timelines,
      activeTimelineId: i.activeTimelineId,
      nodeGraphs: i.nodeGraphs,
      luts: i.luts,
      permissionMode: i.permissionMode,
      pendingTimelineProposals: i.pendingTimelineProposals,
      pendingNeedsMeCards: i.pendingNeedsMeCards,
      pendingBotPatches: i.pendingBotPatches
    });
    return JSON.stringify(t(e)) !== JSON.stringify(t(s));
  }
  hasMeaningfulExternalSyncDiff(e, s) {
    const t = (i) => ({
      ...i,
      revision: 0,
      updatedAt: "",
      orcaConnection: i.orcaConnection ? { ...i.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(t(e)) !== JSON.stringify(t(s));
  }
  needsLiveProjectSave(e) {
    return ou(e, this.liveProjectBaseline);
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
      invariants: pt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: hi(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: pu(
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
      audioQc: hu(e),
      syncQc: mu(e),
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
    const t = Ro.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === t.id);
    a < 0 && s.matchByContentSha256 && t.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const l = a < 0 ? [...n, t] : n.map(
      (d, m) => m !== a ? d : s.replaceExisting ? t : Ro.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(n[a]) === JSON.stringify(l[a]))
      return n[a];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${t.name}`,
      apply: (d) => ({
        ...d,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: l
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a < 0 ? t : l[a];
  }
  upsertAssetReferenceAndLock(e, s) {
    const t = Ro.parse(e), i = qc.parse(s), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], l = [
      ...(n.consistencyLocks ?? []).filter((p) => p.id !== i.id),
      i
    ], c = ni(a, l, {
      clipId: n.selectedClipId ?? void 0
    }), d = c.valid ? ii(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${i.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: a,
        consistencyLocks: l
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const s = bd(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== s.id),
      s
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${s.displayName}`,
      apply: (a) => ({
        ...a,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), s;
  }
  updateAudioMixSpec(e = -14, s = {}) {
    const t = Ks(e, s), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${t.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
        revision: i,
        audioMixSpec: {
          ...t,
          ducking: {
            ...t.ducking,
            dialogueTrackIds: [...t.ducking.dialogueTrackIds],
            bgmTrackIds: [...t.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(e, s) {
    const t = Qc.parse(e), i = Jc.parse(s), n = this.getAuthoritativeProject(), a = t.fps, l = Math.max(1, Math.round(a)), c = n.nodeGraphs[0]?.id ?? null, d = wo.find(
      (M) => M.id === t.recommendedLutId
    ), m = d && !n.luts.some((M) => M.id === d.id) ? [...n.luts, d] : [...n.luts], p = m.some(
      (M) => M.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, v = n.nodeGraphs.map((M) => ({
      ...M,
      nodes: M.nodes.map(
        (z) => z.kind === "lut_3d" ? { ...z, params: { ...z.params, lutId: p } } : z
      )
    })), k = $s[0], b = /* @__PURE__ */ new Map();
    for (const M of [...k.assets, ...n.assetReferences ?? []])
      b.set(M.id, M);
    const y = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && b.set(y, {
      id: y,
      kind: "brand_palette",
      name: `${i.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${t.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${i.targetBrandName} brand look`,
        `${t.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...t.dominantPaletteHex]
    });
    for (const M of i.targetAssetIds)
      b.has(M) || b.set(M, {
        id: M,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${M})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${M}.png`],
        framingAnchor: "product_hero"
      });
    const T = [...b.values()], A = /* @__PURE__ */ new Map();
    for (const M of n.consistencyLocks ?? [])
      A.set(M.id, M);
    for (const M of i.targetAssetIds) {
      const z = `lock_brand_${M}`;
      A.set(z, {
        id: z,
        assetId: M,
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
    const P = [...A.values()], E = ai({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), j = [
      ...(n.voiceProfiles ?? []).filter((M) => M.id !== E.id),
      E
    ], H = Ks(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const u = t.shots.map((M) => {
      const z = Math.max(1, Math.round(M.durationSec * l)), xe = {
        id: `clip_rep_${M.shotIndex + 1}`,
        name: `${String(M.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${M.framing} (${M.cameraMotion})`,
        sourceRange: Oe(
          ae(0, a),
          ae(z, a)
        ),
        timelineStart: ae($, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${M.shotIndex + 1}.mov`,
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
          framing: M.framing,
          cameraMotion: M.cameraMotion,
          visualSummary: M.visualSummary,
          cutOnBeat: M.cutOnBeat,
          breakdownId: t.id
        }
      };
      return $ += z, xe;
    }), Z = Math.max(
      l,
      $ > 0 ? $ : Math.round(t.durationSec * l)
    ), B = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * l)
    ), L = [];
    let U = 0;
    for (let M = 0; M < Z; M += B)
      L.push({
        id: `beat_rep_${U + 1}`,
        time: ae(M, a),
        strength: U % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(U / 4),
        beatIndex: U % 4,
        isDownbeat: U % 4 === 0
      }), U += 1;
    let le = 0;
    const pe = t.shots.map((M) => {
      const z = Math.max(1, Math.round(M.durationSec * l)), Re = {
        id: `cue_rep_${M.shotIndex + 1}`,
        range: Oe(
          ae(le, a),
          ae(z, a)
        ),
        text: M.onScreenText ?? M.voiceoverLine ?? M.visualSummary
      };
      return le += z, Re;
    }), ve = n.tracks.map((M) => {
      if (M.id === "trk_v1" && u.length > 0)
        return { ...M, clips: u };
      if (M.kind === "audio" && M.clips.length > 0) {
        const z = M.clips[0];
        return {
          ...M,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...z,
              timelineStart: ae(0, a),
              sourceRange: Oe(
                ae(0, a),
                ae(Z, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return M.kind === "subtitle" && pe.length > 0 ? {
        ...M,
        clips: [
          es.parse({
            ...M.clips[0] ?? {
              id: `clip_captions_${M.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: ae(0, a),
            sourceRange: Oe(
              ae(0, a),
              ae(Z, a)
            ),
            subtitleCues: pe
          })
        ]
      } : M;
    }), ee = ni(T, P, {
      clipId: u[0]?.id
    }), Me = ee.valid ? ii(ee, { tier: "builtin_baseline" }) : null, Se = this.allocateNextRevision(), O = {
      ...n,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Se,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: v,
      tracks: ve,
      selectedClipId: u[0]?.id ?? n.selectedClipId,
      playhead: ae(0, a),
      assetReferences: T,
      consistencyLocks: P,
      voiceProfiles: j,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => O
    }), this.publishedRevision = Se, this.playhead = O.playhead, this.selectedClipId = O.selectedClipId ?? null, this.lastCompiledReferencePack = Me, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Me,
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
    const s = this.getAuthoritativeProject(), t = $s.find((O) => O.id === e.assetPackId) ?? $s[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const O of [...t.assets, ...s.assetReferences ?? []])
      l.set(O.id, O);
    const c = /* @__PURE__ */ new Map();
    for (const O of [...t.locks, ...s.consistencyLocks ?? []])
      c.set(O.id, O);
    const d = [...l.values()], m = [...c.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), v = ai({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), k = [
      ...(s.voiceProfiles ?? []).filter((O) => O.id !== v.id),
      v
    ], b = Ks(i, {
      sampleRateHz: 48e3
    }), y = e.lutId ?? s.luts[0]?.id ?? null, T = y !== null ? wo.find((O) => O.id === y) : void 0, A = T && !s.luts.some((O) => O.id === T.id) ? [...s.luts, T] : [...s.luts], P = y !== null && A.some((O) => O.id === y) ? s.nodeGraphs.map((O) => ({
      ...O,
      nodes: O.nodes.map(
        (M) => M.kind === "lut_3d" ? { ...M, params: { ...M.params, lutId: y } } : M
      )
    })) : s.nodeGraphs, E = s.settings.fps, j = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), H = oi(j, a, 48e3), $ = ri({
      samples: H,
      sampleRateHz: 48e3,
      fps: E
    }), u = s.tracks.map((O) => {
      if (O.kind !== "audio" || O.locked || O.clips.length === 0)
        return O;
      const M = O.clips[0];
      return {
        ...O,
        clips: [
          {
            ...M,
            beatMarkers: [...$.markers]
          },
          ...O.clips.slice(1)
        ]
      };
    }), Z = e.creativeBrief.trim() || s.name;
    let B = {
      ...s,
      luts: A,
      nodeGraphs: P,
      tracks: u,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: k,
      audioMixSpec: {
        ...b,
        ducking: {
          ...b.ducking,
          dialogueTrackIds: [...b.ducking.dialogueTrackIds],
          bgmTrackIds: [...b.ducking.bgmTrackIds]
        }
      }
    };
    const L = B.tracks.find((O) => O.kind === "video");
    let U = 0;
    L && !L.locked && L.clips.length > 0 && (U = ci(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(E))
    }).cuts.length, B = li(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(E)),
      tier: p.tier
    }));
    const le = B.tracks.find((O) => O.kind === "subtitle"), pe = B.tracks.find((O) => O.kind === "audio");
    if (le && !le.locked && le.clips[0] && pe?.clips[0]) {
      const O = Z.split(/[.!?。\n]+/).map((z) => z.trim()).filter((z) => z.length > 0), M = yd({
        scriptLines: O.length > 0 ? O : [Z],
        audioDurationSec: j,
        fps: E,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: pe.id,
        audioClipId: pe.clips[0].id
      });
      M.ok && (B = Id(B, {
        trackId: le.id,
        clipId: le.clips[0].id,
        alignment: M
      }));
    }
    const ve = this.allocateNextRevision(), ee = {
      ...B,
      revision: ve
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${i} LUFS)`,
      apply: () => ee
    }), this.publishedRevision = ve, this.lastCompiledReferencePack = p.pack;
    const Me = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || a),
      snappedCuts: U,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = Me, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Se = pt(ee);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: Me,
      targetLufs: i,
      voiceProfileId: v.id,
      invariantsValid: Se.valid,
      message: `Rough-cut ready via ${p.tier} (${$.markers.length} beats, ${U} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), t = s.settings.fps, i = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, n = s.tracks.find((j) => j.kind === "video"), a = s.tracks.filter((j) => j.kind === "audio"), l = a[0], c = a.find((j) => j.locked), d = a.reduce(
      (j, H) => j + H.clips.reduce(($, u) => $ + u.beatMarkers.length, 0),
      0
    );
    if (n?.locked || c)
      return this.lastTimelineError = n?.locked && c ? `视频轨「${n.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : n?.locked ? `目标视频轨「${n.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: i,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!l?.clips.some((j) => j.beatMarkers.length > 0);
    let p = s, v = d, k = i, b = 0;
    if (!m || e.redetect) {
      const j = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), H = oi(j, i, 48e3), $ = ri({
        samples: H,
        sampleRateHz: 48e3,
        fps: t
      });
      v = $.markers.length, k = Math.round($.estimatedBpm || i), b = Number($.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const Z = u.clips[0];
          return {
            ...u,
            clips: [
              { ...Z, beatMarkers: [...$.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const y = p.tracks.find((j) => j.kind === "video");
    let T = 0;
    y && !y.locked && y.clips.length > 0 && (T = ci(p, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = li(p, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), P = {
      ...p,
      revision: A
    };
    this.history.execute({
      label: `Snap ${T} cuts to ${k} BPM beats`,
      apply: () => P
    }), this.publishedRevision = A;
    const E = {
      detectedBeats: v,
      estimatedBpm: k,
      snappedCuts: T,
      elapsedMs: b,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = E, this.lastTimelineError = null, this.emit(), E;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const s = this.getAuthoritativeProject(), t = gs(s);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = $s[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...i.assets], a = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...i.locks], l = await this.consistencyEngine.compile({
      assets: n,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = l.pack.promptConstraintBlock ? `${c}
${l.pack.promptConstraintBlock}` : c, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: m,
      clipId: t.id,
      batchId: s.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${l.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: l.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, v = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (k) => ({
        ...k,
        revision: v,
        assetReferences: n,
        consistencyLocks: a,
        tracks: k.tracks.map((b) => ({
          ...b,
          clips: b.clips.map(
            (y) => y.id !== t.id ? y : {
              ...y,
              takes: [...y.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = v, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
      tier: l.tier,
      referencePack: l.pack,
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
    const s = Qd(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Jd(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), t = s.reports[pi];
    if (t) {
      const i = t.diagnostics.hostStatus, n = t.diagnostics.platform, a = t.diagnostics.version, l = t.diagnostics.aerenderPath, c = t.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof n == "string" ? n : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
        aerenderPath: typeof l == "string" ? l : null,
        remoteNodeHealthy: !!c,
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
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((v) => v.clips.some((k) => k.id === n))?.id ?? i.tracks.find((v) => v.kind === "video")?.id, c = await new Cd({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: s,
      ...a ? { targetTrackId: a } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const v of c.results) {
      const k = `take_${v.variant.id}`;
      if (m[v.variant.id] = {
        isMock: v.isMock,
        takeId: k,
        ...v.resolution ? {
          resolution: `${v.resolution.width}x${v.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: v.fallbackUsed
      }, v.variant.status === "succeeded" && n) {
        const b = Sd(v, c.batch, {
          takeId: k
        });
        d.push(
          kd({
            take: b,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (v) => ({
        ...v,
        revision: p,
        generationBatches: [c.batch, ...v.generationBatches],
        tracks: n && d.length > 0 ? v.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (b) => b.id !== n ? b : {
              ...b,
              takes: [...b.takes, ...d]
            }
          )
        })) : v.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), c;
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
    return Pd({
      template: e,
      hostDiscovery: du(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof s == "string" ? uu(s, i) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        pi,
        {
          operation: "render",
          template: n,
          params: t.params ?? this.aeParamValues,
          preferredMode: t.preferredMode,
          allowAiVfxFallback: t.allowAiVfxFallback,
          hasNativeFallbackMapping: t.hasNativeFallbackMapping,
          fallbackNativeTemplateId: t.fallbackNativeTemplateId,
          width: i.settings.width,
          height: i.settings.height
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
        status: l.hostDiscovery.status,
        platform: l.hostDiscovery.platform,
        version: l.hostDiscovery.version,
        aerenderPath: l.hostDiscovery.aerenderPath,
        installedPlugins: [...l.hostDiscovery.installedPlugins],
        activeTier: l.route.selectedMode ?? (l.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !l.executed || !l.provenance) {
        const m = l.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || l.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? l.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
          message: l.route.reason,
          missingPlugins: [...l.route.missingPlugins],
          remediationOptions: l.route.remediationOptions.map((p) => ({
            tier: p.tier,
            action: p.action,
            label: p.label,
            description: p.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: l,
          error: l.route.reason
        };
      }
      const c = this.getAuthoritativeProject(), d = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: c.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: l.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = d.ok && d.applied ? 1 : 0, !d.ok || !d.applied ? (this.emit(), {
        ok: !1,
        output: l,
        roundTrip: d,
        error: d.ok ? "Round-trip proposal not applied" : d.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: l.provenance.compId,
        executionMode: l.provenance.executionMode,
        fidelity: l.provenance.fidelity,
        isMock: l.provenance.isMock,
        outputUri: l.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: l,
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
    const s = this.getAuthoritativeProject(), t = Td({
      ...e,
      project: s
    });
    if (!t.ok || !t.applied)
      return t;
    const i = this.allocateNextRevision(), n = {
      ...t.project,
      revision: i,
      tracks: t.project.tracks.map(
        (a) => a.id !== t.trackId ? a : {
          ...a,
          clips: a.clips.map(
            (l) => l.id !== t.clipId ? l : {
              ...l,
              metadata: {
                ...l.metadata ?? {},
                aeBridgeSchemaVersion: lu
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${t.provenance.compId} onto ${t.clipId}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: n
    };
  }
  // ---------------------------------------------------------------------------
  // Multi-Timeline Management (Item #1217 Pillars 1 & 2 — Atomic Undo/Redo)
  // ---------------------------------------------------------------------------
  runMultiTimelineMutation(e, s, t = !0) {
    const i = this.getAuthoritativeProject();
    let n;
    try {
      n = s(i);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const a = this.allocateNextRevision(), l = Ge({
      ...n,
      revision: a,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.history.execute(
      {
        label: e,
        apply: () => l
      },
      i
    ), this.publishedRevision = a, t && (this.selectedClipId = l.selectedClipId ?? null, this.playhead = { ...l.playhead }), this.lastTimelineError = null, this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (s) => Si(s, e)
    );
  }
  duplicateTimeline(e = ht(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (t) => ki(t, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return ht(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (t) => Pi(t, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (t) => Ti(t, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => Mi(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (t) => Xc(t, e, s)
    );
  }
  setProjectAspectRatio(e, s) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(s) || s <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${s}`,
      (t) => Ge({
        ...t,
        settings: { ...t.settings, width: e, height: s }
      }),
      !1
    );
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, s) {
    const t = this.getAuthoritativeProject();
    let i;
    try {
      i = s(t);
    } catch (l) {
      if (l instanceof Jt)
        return this.lastTimelineError = l.message, this.emit(), !1;
      throw l;
    }
    if (i.revision === t.revision)
      return !1;
    const n = this.allocateNextRevision(), a = {
      ...i,
      revision: n
    };
    return this.history.execute(
      {
        label: e,
        apply: () => a
      },
      t
    ), this.publishedRevision = n, a.selectedClipId !== t.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const s = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = s, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const s = ae(Math.max(0, e.value), e.rate);
    if (this.playhead.value === s.value && this.playhead.rate === s.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = s, this.publishedRevision = t, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (s) => Bo(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => Bo(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => Bo(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (t) => Ni(t, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => au(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (t) => ru(t, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (t) => cu(t, e));
    if (s) {
      const t = gs(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => Ko(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => Ko(n, e, ae(i, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let i = `trk_v${t}`, n = t;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_v${n}`;
    const a = {
      id: i,
      name: `V${t} 叠加画面`,
      kind: "video",
      clips: [],
      markers: [],
      muted: !1,
      solo: !1,
      locked: !1
    };
    let l = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (l = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(l, 0, a), {
          ...d,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let i = `trk_a${t}`, n = t;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_a${n}`;
    const a = {
      id: i,
      name: `A${t} 辅助音频`,
      kind: "audio",
      clips: [],
      markers: [],
      muted: !1,
      solo: !1,
      locked: !1
    };
    let l = e.tracks.length;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "audio" && (l = d + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(l, 0, a), {
          ...d,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, s) {
    return this.runTimelineMutation(
      `Insert media ${s.label} onto ${e}`,
      (t) => {
        const i = t.settings.fps, n = t.tracks.find((b) => b.id === e);
        if (!n)
          throw new Jt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new Jt(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new Jt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
          throw new Jt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(s.durationFrames)
        );
        let l = Math.max(0, Math.round(s.atFrame)), c = t;
        if (s.mode === "append") {
          let b = 0;
          for (const y of n.clips)
            b = Math.max(
              b,
              y.timelineStart.value + y.sourceRange.duration.value
            );
          l = b;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((y) => {
          const T = y.timelineStart.value, A = T + y.sourceRange.duration.value;
          return T < l + a && A > l;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (y) => y.id !== e ? y : {
              ...y,
              clips: y.clips.map((T) => T.timelineStart.value + T.sourceRange.duration.value > l ? {
                ...T,
                timelineStart: ae(
                  T.timelineStart.value + a,
                  i
                )
              } : T)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const b of c.tracks)
          for (const y of b.clips) d.add(y.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, v = 2;
        for (; d.has(p); )
          p = `${m}_${v}`, v += 1;
        const k = {
          id: p,
          name: s.label,
          sourceRange: Oe(
            ae(0, i),
            ae(a, i)
          ),
          timelineStart: ae(l, i),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Oe(
              ae(0, i),
              ae(a, i)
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
            mediaAssetId: s.mediaAssetId,
            mediaDurationFrames: a
          }
        };
        return vs(c, e, k);
      }
    );
  }
  moveClip(e, s, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${t.value}`,
      (n) => wi(n, e, s, t, i)
    );
  }
  trimClip(e, s, t) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${t.value}`,
      (i) => Gs(i, e, s, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => Md(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => Rd(s, e)
    );
  }
  upsertSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${s}`,
      (i) => xd(i, e, s, t)
    );
  }
  deleteSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${s}`,
      (i) => _d(i, e, s, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, t) {
    const i = Yc.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), l = a?.nodes.find(
      (d) => d.id === s && d.kind === "color_grade"
    );
    if (!a || !l || l.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${s}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === s && p.kind === "color_grade" ? { ...p, params: i } : p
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
  setClipTransition(e, s, t) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const a = t ? _i.parse(t) : void 0, l = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${s} transition (${a.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const p = { ...m };
            return s === "in" ? a ? p.transitionIn = a : delete p.transitionIn : a ? p.transitionOut = a : delete p.transitionOut, p;
          })
        }))
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, s, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = ji.parse(s), l = Di(a), c = Oi.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
              commercialMotion: {
                templateId: a,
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
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.metadata?.commercialMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l.metadata ?? {} };
            return delete c.commercialMotion, {
              ...l,
              metadata: c
            };
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a strict Zod-validated 3D Motion & Postprocessing scene (`clip.motion3D` +
   * `clip.postprocessing`) onto a clip with full undo/redo history support.
   */
  applyMotion3DScene(e, s) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = Ri.parse(s), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${n.presetId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: a,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: n,
            postprocessing: n.postprocessing
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.motion3D && !t.postprocessing)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l };
            return delete c.motion3D, delete c.postprocessing, c;
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Item #809 Phase C: Attaches a strict Zod-validated declarative math/formula/architecture
   * explainer scene (`clip.mathExplainer`) onto a clip with full undo/redo history support.
   */
  applyMathExplainerScene(e, s) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = el.parse(s), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${n.templateId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: a,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: n
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.mathExplainer)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l };
            return delete c.mathExplainer, c;
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated programmatic generator template (`Motion Canvas` MIT)
   * onto a clip's metadata for deterministic Straight-Alpha preview & FFmpeg export.
   */
  applyProgrammaticMotionTemplate(e, s, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = tl.parse(s), l = Ad(a), c = sl.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
              programmaticMotion: {
                templateId: a,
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
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.metadata?.programmaticMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
            if (l.id !== e) return l;
            const c = { ...l.metadata ?? {} };
            return delete c.programmaticMotion, {
              ...l,
              metadata: c
            };
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, s, t, i) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), a = this.history.current, l = a.nodeGraphs.find((p) => p.id === e), c = l?.nodes.find((p) => p.id === s && p.kind === "lut_3d");
    if (!l || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((p) => p.id === t) ? wo.find((p) => p.id === t) : void 0;
    if (t !== null && !a.luts.some((p) => p.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: d && !p.luts.some((v) => v.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (v) => v.id !== e ? v : {
            ...v,
            nodes: v.nodes.map(
              (k) => k.id === s && k.kind === "lut_3d" ? {
                ...k,
                params: { lutId: t, intensity: n }
              } : k
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, s, t) {
    const n = this.history.current.nodeGraphs.find((d) => d.id === e), a = n?.nodes.find((d) => d.id === s);
    if (!n || !a)
      return !1;
    const l = t ?? !a.enabled;
    if (l === a.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${l ? "Enable" : "Bypass"} pass ${s}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === s ? { ...p, enabled: l } : p
            )
          }
        )
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, s = {}) {
    return Vo(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = Od(
      { ...t, revision: i },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), l = Vo(
      {
        ...t,
        revision: i,
        exportManifests: [...t.exportManifests, a]
      },
      e,
      {
        ...s,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${e.toUpperCase()} export plan`,
      apply: (c) => ({
        ...c,
        revision: i,
        exportManifests: [...c.exportManifests, a]
      })
    }), this.publishedRevision = i, this.lastExportPreview = l, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${l.fileName}）。` : `Validated ${e.toUpperCase()} export (${n} · ${l.fileName}).`, this.lastTimelineError = null, this.emit(), a;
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
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${s}」`,
      apply: (n) => ({
        ...n,
        name: s,
        revision: t,
        updatedAt: i
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = ol(s, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const n = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), l = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = We[l], d = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: l,
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      summaryZh: n.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: n.patchId
    }, m = {
      botId: n.authorBotId,
      role: l,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: n.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (v) => {
        const k = (v.pendingBotPatches ?? []).filter(
          (T) => T.patchId !== n.patchId
        ), b = (v.botPresence ?? []).filter(
          (T) => T.botId !== m.botId
        ), y = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...k, n],
          botPresence: [...b, m],
          botActions: [...y, d],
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
    const s = this.getAuthoritativeProject(), t = (s.pendingBotPatches ?? []).find(
      (k) => k.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: s.revision
    };
    let a;
    try {
      a = nl(s, n, {
        timestamp: i
      });
    } catch (k) {
      const b = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = b, this.emit(), { ok: !1, error: b };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = We[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), p = a.pendingBotPatches ?? [], v = {
      ...a,
      revision: m,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (k) => k.botId === t.authorBotId ? {
          ...k,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : k
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: p.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => v
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: t,
        updatedAt: i,
        pendingBotPatches: (n.pendingBotPatches ?? []).filter(
          (a) => a.patchId !== e
        )
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = (s.pendingBotPatches ?? []).find(
      (c) => c.patchId === e
    );
    if (!t) return null;
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
      ...t,
      patchId: n,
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
    }, l = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        updatedAt: i,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = l, this.emit(), a;
  }
  setBotPresence(e, s) {
    const t = e.map(
      (l) => il.parse(l)
    ), i = s ? al.parse(s) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: a,
        botPresence: t,
        ...i ? {
          botActions: [
            ...(l.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, s = !0) {
    const t = this.getAuthoritativeProject(), i = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = rl.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), l = (c) => c.id === t.id ? { ...c, revision: a, orcaConnection: {
      ...n,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : c;
    s ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: l }) : this.history.patchSnapshots(l), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const s = cl.parse(e), t = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${s.status})`,
      apply: (i) => ({
        ...i,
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
    const s = Date.now(), t = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (t === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : t === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: t === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: t === "tech-unboxing-15s" ? 128 : 120
    });
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), l = n.tracks.find((b) => b.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: We["director-bot"].displayNameZh,
        colorHex: We["director-bot"].colorHex,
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
        displayNameZh: We["visual-grade-bot"].displayNameZh,
        colorHex: We["visual-grade-bot"].colorHex,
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
        displayNameZh: We["audio-beat-bot"].displayNameZh,
        colorHex: We["audio-beat-bot"].colorHex,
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
        displayNameZh: We["edit-export-bot"].displayNameZh,
        colorHex: We["edit-export-bot"].colorHex,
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
    ], v = this.allocateNextRevision(), k = [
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
      apply: (b) => ({
        ...b,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: v,
        updatedAt: a,
        botPresence: m,
        botActions: [...(b.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: k
      })
    }), this.publishedRevision = v, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: k.map((b) => b.patchId),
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
      const c = s.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || s.includes("评审") ? "open_review_pr" : s.includes("初始化") || s.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: c,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${c}）`
      };
    }
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (s.includes("暖") || s.includes("冷") || s.includes("亮") || s.includes("暗") || s.includes("调色") || s.includes("电影") || s.includes("对比") || s.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const c = s.includes("冷") || t.includes("cool"), d = s.includes("亮") || t.includes("bright");
      a = {
        patchId: n,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
        gradeParams: {
          temperature: c ? -0.3 : 0.36,
          exposure: d ? 0.35 : 0.16,
          contrast: 1.15,
          saturation: 1.14,
          lutStrength: 0.85
        },
        summaryZh: `调色方案：${s}`,
        targetAnchor: "zone:preview"
      };
    } else if (s.includes("节拍") || s.includes("卡点") || s.includes("重拍") || s.includes("副歌") || s.includes("配音") || s.includes("人声") || s.includes("音频") || s.includes("背景") || t.includes("beat") || t.includes("audio") || t.includes("voice"))
      a = {
        patchId: n,
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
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
      a = {
        patchId: n,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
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
      const c = i.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      a = {
        patchId: n,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
        timelineEdits: c ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: c.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${s}`,
        targetAnchor: c ? `clip:${c.id}` : "track:V1"
      };
    }
    const l = this.proposeBotPatch({
      schemaVersion: ll,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: i.id,
      expectedRevision: i.revision,
      patch: a
    });
    return l.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: a,
      summaryZh: `已提交提案：${a.summaryZh ?? a.patchId}`
    } : {
      ok: !1,
      kind: "bot_patch",
      summaryZh: l.message,
      error: l.code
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
    const s = Qt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(s);
      return;
    }
    this.mergeExternalProjectDocumentInternal(s, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, s) {
    const t = this.getAuthoritativeProject(), i = /* @__PURE__ */ new Map();
    for (const b of t.pendingBotPatches ?? [])
      i.set(b.patchId, b);
    for (const b of e.pendingBotPatches ?? [])
      i.set(b.patchId, b);
    const n = /* @__PURE__ */ new Map();
    for (const b of t.botPresence ?? [])
      n.set(b.botId, b);
    for (const b of e.botPresence ?? [])
      n.set(b.botId, b);
    const a = /* @__PURE__ */ new Map();
    for (const b of t.botActions ?? [])
      a.set(b.id, b);
    for (const b of e.botActions ?? [])
      a.set(b.id, b);
    const l = this.adoptedExternalProposalIds.get(t.id), c = new Map(
      (t.pendingTimelineProposals ?? []).map((b) => [b.proposalId, b])
    );
    for (const b of e.pendingTimelineProposals ?? [])
      l?.has(b.proposalId) || c.set(b.proposalId, b);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((b) => [b.decisionId, b])
    );
    for (const b of e.pendingNeedsMeCards ?? [])
      d.set(b.decisionId, b);
    const m = s.preserveLocalTracks ? t.tracks : e.tracks.map((b) => {
      const y = t.tracks.find((P) => P.id === b.id);
      if (!y) return b;
      const T = new Set(b.clips.map((P) => P.id)), A = y.clips.filter(
        (P) => !T.has(P.id)
      );
      return A.length === 0 ? b : {
        ...b,
        clips: [...b.clips, ...A]
      };
    }), p = Math.max(e.revision, this.publishedRevision) + 1, v = Qt.parse({
      ...s.preserveLocalTracks ? t : e,
      revision: p,
      tracks: m,
      botPresence: Array.from(n.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(c.values()),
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
    if (!this.hasMeaningfulExternalSyncDiff(t, v)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = v), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(t, v) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${p}`,
      apply: () => v
    }) : this.history.patchSnapshots((b) => b === t ? v : b), this.publishedRevision = p, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = v, this.projectLoadEpoch++, this.projectChatEpoch++);
    const k = Eo(t, v);
    k && this.choreographer.startChoreography(k, void 0, !1), this.syncChoreographerLiveState(v), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return dl(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), t = ul(s, e);
    return t.ok && (this.history.execute({
      label: `收到时间线提案：${t.proposal.actionBubbleZh}`,
      apply: () => ({
        ...t.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), t;
  }
  applyTimelineEditProposal(e, s = "human-workbench") {
    const t = this.getAuthoritativeProject(), i = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, n = pl(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: i.actor,
      needsMeApproved: i.needsMeApproved,
      ...i.approvedDecisionId !== void 0 ? { approvedDecisionId: i.approvedDecisionId } : {}
    });
    if (!n.ok)
      return this.lastTimelineError = n.messageZh, this.emit(), n;
    const a = this.allocateNextRevision(), l = {
      ...n.project,
      revision: a
    };
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => l
    }), this.publishedRevision = a;
    let c = this.adoptedExternalProposalIds.get(t.id);
    return c || (c = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(t.id, c)), c.add(e), l.selectedClipId !== t.selectedClipId && (this.selectedClipId = l.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...n,
      appliedRevision: a,
      project: l
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const s = this.adoptedExternalProposalIds.get(e.id), t = [...e.pendingTimelineProposals ?? []];
    for (const i of t)
      s?.has(i.proposalId) || i.requiresNeedsMe || i.appliedToMainTrack || i.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(i.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const t = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!t) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        pendingTimelineProposals: (n.pendingTimelineProposals ?? []).filter(
          (a) => a.proposalId !== e
        ),
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== t.needsMeDecisionId && a.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, s) {
    const t = hl.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[t],
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: n,
        permissionMode: t
      })
    }), this.publishedRevision = i, this.emit(), !(t === "generate_without_asking" || t === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(t)).then(() => {
      }) : Promise.resolve();
    const l = this.getAuthoritativeProject().id, c = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(l, c)) return !1;
        const v = this.getAuthoritativeProject().permissionMode;
        return v === "generate_without_asking" || v === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(t)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const p = [...this.getCollaborationRoom().messages];
      for (const v of p) {
        if (!m()) break;
        const k = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === v.messageId
        ), b = k?.turnTrace?.actionExecution;
        if (!k || !b || (k.messageId.startsWith("msg_orca_history_") || k.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(l)?.has(k.messageId)) continue;
        if ((b.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          k.messageId,
          s,
          m
        ), !m()) break;
        const T = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === v.messageId
        ), A = T?.turnTrace?.actionExecution;
        if (T && A?.pendingActions && ot(A) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(l, A.batchKey),
          T
        ) && (!A.pendingActions.some(
          (E) => E.type === "import_local_media"
        ) || s?.importMedia || s?.prepareMedia))
          try {
            await this.applyChatActions(
              T,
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
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    if (!n || !a || !a.pendingMediaAuthorizations?.length) return;
    const l = this.collectMessageBatchLockKeys(i.id, n, a.batchKey);
    if (this.tryAcquireBatchLocks(l))
      try {
        const c = [...a.pendingMediaAuthorizations ?? []];
        for (const d of c) {
          if (!t()) break;
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((b) => b.messageId === e), p = m?.turnTrace?.actionExecution;
          if (!m || !p || !p.pendingMediaAuthorizations?.some((b) => b.requestId === d.requestId))
            continue;
          const v = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, k = (b, y = !0) => {
            const T = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? T.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p, E = y ? (P.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : P.pendingMediaAuthorizations ?? [], j = (P.pendingActions?.length ?? 0) + E.length;
            this.commitChatActions(T, A, {
              ...P,
              pendingMediaAuthorizations: E,
              proposalCount: j,
              skippedCount: P.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...P.warnings ?? [], b])],
              status: P.appliedCount > 0 ? "applied" : j > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const b = await s.prepareMedia(v, p.batchKey).catch((y) => ({
              error: y instanceof Error ? y.message : "无法核验本机素材。"
            }));
            if (!t()) break;
            if ("error" in b) {
              k(b.error, !0);
              continue;
            }
            if ("ready" in b && b.ready && s.importMedia) {
              const y = await s.importMedia(b.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!t()) break;
              if (!y.ok) {
                k(y.error, !0);
                continue;
              }
              const T = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? T.collaborationRoom?.messages.find((u) => u.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p;
              if (!P.pendingMediaAuthorizations?.some((u) => u.requestId === d.requestId))
                continue;
              const E = Oo(
                T,
                [{ action: { ...v, filePath: b.filePath }, media: y.media }],
                d.requestId
              ), j = pt(E.project);
              if (!E.appliedCount || !j.valid) {
                k(
                  E.warnings[0] ?? j.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (P.pendingMediaAuthorizations ?? []).filter(
                (u) => u.requestId !== d.requestId
              ), $ = (P.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(E.project, A, {
                ...P,
                pendingMediaAuthorizations: H,
                proposalCount: $,
                appliedCount: P.appliedCount + E.appliedCount,
                summaryZh: E.summaryZh,
                status: "applied"
              });
            }
          } catch (b) {
            t() && k(b instanceof Error ? b.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(l);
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Yn(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), t = ml.parse({
      ...s.budgetGuard ?? gl,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        budgetGuard: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const s = this.getAuthoritativeProject(), t = fl.parse({
      ...s.modelPoolConfig ?? Ho,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        modelPoolConfig: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Ho;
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
      (n) => vl({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), t = bl.parse({
      ...s.autoApprovePolicy ?? yl,
      ...e
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  planExecution(e) {
    const s = this.getAuthoritativeProject(), t = Il(s, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), l = Qt.parse({
        ...s,
        revision: n,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(s.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== i.decisionId && c.planId !== t.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => l
      }), this.publishedRevision = n, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const s = this.getAuthoritativeProject(), t = ei(s, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (v) => ({
            ...v,
            revision: p,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(v.pendingNeedsMeCards ?? []).filter(
                (k) => k.planId !== e.plan.planId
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
          updatedAt: i,
          pendingNeedsMeCards: (v.pendingNeedsMeCards ?? []).filter(
            (k) => k.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = p, this.emit(), t;
    }
    const n = this.allocateNextRevision(), a = {
      ...s,
      revision: n,
      updatedAt: i,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (p) => p.planId !== e.plan.planId
      )
    }, l = {
      ...t.approvedPlan,
      baseRevision: n
    }, c = ei(a, {
      plan: l,
      action: "approve_plan",
      timestampIso: i
    }), d = c.ok && !c.cancelled ? c.approvedPlan : l, m = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = n, this.emit(), {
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
    const s = this.executionRequests, t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = t.get(n.stepId) ?? e(n, s.find((d) => d.stepId === n.stepId));
      t.set(n.stepId, a);
      const { result: l, ledger: c } = await a;
      return c && i.set(n.stepId, c), l;
    }, i);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Cl(i, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const p of i.stepFingerprintCache ?? [])
      c.set(p.fingerprintSha256, p);
    for (const p of n.newCacheEntries)
      c.set(p.fingerprintSha256, p);
    const d = (i.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), m = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: a,
        updatedAt: l,
        permissionMode: n.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...n.newLedgerEntries.map((v) => s?.get(v.stepId) ?? v)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            Yn(p.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, n.ok && (this.activeExecutionPlan = null), this.emit(), n;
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
        fingerprintSha256: xo({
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
        fingerprintSha256: xo({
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
        fingerprintSha256: xo({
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
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: s,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: t
      })
    }), this.publishedRevision = i, this.planExecution({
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
    const t = this.getAuthoritativeProject(), i = (t.conflictSessions ?? []).find(
      (p) => p.status === "open" || p.status === "escalated_manual"
    ), n = i && e.length === 1 ? Sl(t, i, e[0], s) : kl(t, e, s), a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...n.session,
      baseRevision: a,
      sourcePatches: n.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: a
      })),
      candidates: n.session.candidates.map((p) => ({
        ...p,
        patchPayload: {
          ...p.patchPayload,
          expectedRevision: a
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      c
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: a,
        updatedAt: l,
        conflictSessions: d,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, this.emit(), {
      ...n,
      session: c
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), s = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", t = {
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
    }, i = {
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
    return this.triggerMultiBotConflict([t, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const s = this.getAuthoritativeProject(), t = Pl(s, e);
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
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: c,
                sourcePatches: p.sourcePatches.map((v) => ({
                  ...v,
                  expectedRevision: c
                })),
                candidates: p.candidates.map((v) => ({
                  ...v,
                  patchPayload: {
                    ...v.patchPayload,
                    expectedRevision: c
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
        }), this.publishedRevision = c, this.emit();
      }
      return t;
    }
    const i = this.allocateNextRevision(), n = i === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === t.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: i }) : c
    ), a = {
      ...t.project,
      revision: i,
      conflictAuditLog: n
    }, l = n?.[n.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: l,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const s = this.getAuthoritativeProject(), t = Tl(s, e);
    if (!t.ok)
      return t;
    const i = this.allocateNextRevision(), n = {
      ...t.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const s = Ml.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === s.decisionId), a = n >= 0 ? i.map((m, p) => p === n ? s : m) : [...i, s], l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: l,
      updatedAt: c,
      pendingNeedsMeCards: a
    }), this.publishedRevision = l, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const s = this.getAuthoritativeProject();
    if (!(s.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = s.id;
    this.history.patchSnapshots((a) => a.id !== n ? a : {
      ...a,
      revision: t,
      updatedAt: i,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (l) => l.decisionId !== e
      )
    }), this.publishedRevision = t, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: t,
        updatedAt: i,
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== e
        )
      })
    }), this.publishedRevision = t, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const s = this.getAuthoritativeProject();
    return s.collaborationRoom ? s.collaborationRoom : kt(
      e.length > 0 ? e : Dt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? kt(
      Dt(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: s?.roomMode ?? i.roomMode,
      linkedBotIds: s?.linkedBotIds ? [...s.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === t.id ? {
      ...c,
      revision: a,
      updatedAt: l,
      defaultResponderBotId: e,
      linkedBotIds: n.linkedBotIds,
      collaborationRoom: {
        ...n,
        messages: c.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: c.collaborationRoom?.executedActionBatchKeys
      }
    } : c), this.publishedRevision = a, this.emit(), n;
  }
  syncDiscoveredStudioBots(e = []) {
    const s = Array.isArray(e) ? e : [];
    this.discoveredBots = s;
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom, n = { ...kt(
      s,
      i?.messages,
      i?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: l } = n, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === t.id ? {
      ...m,
      revision: c,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: l,
      collaborationRoom: {
        ...n,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = c, this.emit(), n;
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
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(s, t);
  }
  getMessageActionPayload(e, s, t) {
    const i = t?.get(s.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (n) return n;
    const a = Fs(s.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (s.senderType === "bot")
      return Fs(Os(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, t, i = !1) {
    if (!tt(t) || t.senderType !== "bot")
      return;
    const n = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), a = Ct(t), l = t.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), d = i ? Ds(
      t.senderType,
      t.senderId,
      Os(t.content).displayText || t.content
    ) : void 0, m = s.filter((p) => {
      if (p.messageId === t.messageId || c?.has(p.messageId) || p.senderType !== "bot" || p.senderId !== t.senderId || St(p) || tt(p) || !$o(p)) return !1;
      const v = p.turnTrace?.turnId;
      if (!!(v && !v.startsWith("side_") && !v.startsWith("msg_orca_history_"))) {
        if (v !== l) return !1;
      } else if (!hs(a, Ct(p)) || i && d && Ds(
        p.senderType,
        p.senderId,
        Os(p.content).displayText || p.content
      ) !== d)
        return !1;
      return (Date.parse(p.createdAtIso) || 0) >= n - jt;
    });
    if (m.length !== 0)
      return m.find((p) => (Date.parse(p.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, s = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const i = e.map((p) => It.parse(p)), n = this.getCollaborationRoom(s), a = this.getAuthoritativeProject().id, l = [];
    for (const p of i) {
      if (tt(p) && p.turnTrace?.state === "working") {
        const v = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...n.messages, ...l],
          p
        );
        if (v) {
          this.markTerminalHistoryPaired(a, v.messageId), this.recordConvergedLinks(a, [{
            fromId: p.messageId,
            fromTurnId: p.turnTrace?.turnId,
            toId: v.messageId,
            toTurnId: v.turnTrace?.turnId,
            fromBatchKey: st(p),
            toBatchKey: st(v)
          }]);
          continue;
        }
      }
      l.push(p);
    }
    if (l.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), this.getCollaborationRoom(s);
    const c = {
      ...n,
      messages: [...n.messages, ...l]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return t ? this.history.execute({
      label: "追加协作消息",
      apply: (p) => ({
        ...p,
        revision: d,
        updatedAt: m,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((p) => {
      if (p.id !== a) return p;
      const v = p.collaborationRoom ?? kt(s, [], p.defaultResponderBotId);
      return {
        ...p,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...v, messages: [...v.messages, ...l] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const s = (t) => t.map(({ botId: i, state: n, activeSummary: a, activeChatId: l, activeSessionCount: c, lastActivityAtIso: d }) => ({
      botId: i,
      state: n,
      activeSummary: a,
      activeChatId: l,
      activeSessionCount: c,
      hasActivityIso: !!d
    }));
    JSON.stringify(s(this.teamLiveStatus)) !== JSON.stringify(s(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, s) {
    const t = this.getAuthoritativeProject().collaborationRoom;
    if (!t) return;
    const i = t.messages.find((c) => c.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, a = this.convergedMessageTargets.get(n);
    if (!a) return;
    let l = a.get(e) ?? (s ? a.get(`turn:${s}`) : void 0);
    for (let c = 0; c < 4 && l; c += 1) {
      const d = t.messages.find((m) => m.messageId === l);
      if (d) return d;
      l = a.get(l);
    }
  }
  recordConvergedLinks(e, s) {
    if (s.length === 0) return;
    let t = this.convergedMessageTargets.get(e);
    t || (t = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, t));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (a, l) => {
      if (!a || !l || a === l) return;
      let c = i.get(a);
      c || (c = /* @__PURE__ */ new Set(), i.set(a, c)), c.add(l);
      let d = i.get(l);
      d || (d = /* @__PURE__ */ new Set(), i.set(l, d)), d.add(a);
    };
    for (const a of s)
      t.set(a.fromId, a.toId), a.fromTurnId && !a.fromTurnId.startsWith("side_") && !a.fromTurnId.startsWith("msg_orca_history_") && t.set(`turn:${a.fromTurnId}`, a.toId), n(a.fromBatchKey, a.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...s) {
    const t = /* @__PURE__ */ new Set(), i = [];
    for (const a of s)
      a && !t.has(a) && (t.add(a), i.push(a));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const a = i.shift(), l = n?.get(a);
      if (l)
        for (const c of l)
          t.has(c) || (t.add(c), i.push(c));
    }
    return [...t];
  }
  isConvergedBatchSettled(e, s, t) {
    if (s.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const i = t?.turnTrace?.actionExecution, n = i?.status, a = ot(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !a)
      return !0;
    const l = e.collaborationRoom?.executedActionBatchKeys;
    return !!(l?.length && n !== "proposed" && !a && s.some((c) => l.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const t = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = t.tracks.flatMap(
      (C) => C.clips.map((D) => D.mediaRef.uri)
    ), a = (C) => C.messageId.startsWith("msg_orca_history_") || !!C.turnTrace?.turnId?.startsWith("msg_orca_history_"), l = (C) => {
      if (this.pairedTerminalHistoryIds.get(t.id)?.has(C.messageId))
        return !0;
      if (C.senderType !== "bot" || !C.content.trim()) return !1;
      const D = C.turnTrace?.state;
      if (!(D === void 0 || D === "done" || D === "blocked" || D === "interrupted")) return !1;
      const K = Ct(C), W = Date.parse(C.createdAtIso) || 0, Q = C.turnTrace?.turnId, de = !!(Q && !Q.startsWith("side_") && !Q.startsWith("msg_orca_history_"));
      return i.messages.some((te) => {
        if (te.senderType !== "bot" || te.senderId !== C.senderId || !tt(te)) return !1;
        const he = Ct(te), oe = te.turnTrace?.startedAtMs ?? (Date.parse(te.createdAtIso) || 0);
        if (te.turnTrace?.state === "working")
          return de ? Q === te.turnTrace?.turnId : hs(he, K) && oe <= W + jt;
        if (te.turnTrace?.state === "done") {
          const q = te.turnTrace.completedAtMs ?? (Date.parse(te.createdAtIso) || oe);
          return hs(he, K) && oe <= W + jt && W <= q + vi;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const C of e) {
      C.turnTrace?.turnId && c.set(C.messageId, C.turnTrace.turnId);
      const D = C.senderType === "bot" ? "assistant" : C.senderType, F = D === "assistant" ? _o(D, C.content) : null, K = !!(C.readOnlySideChat || C.turnTrace?.turnId?.startsWith("side_")), W = !a(C) || l(C), Q = !K && W && F && F.actions.length === 0 && F.warnings.length === 0 ? Ao(F.content, {
        permissionMode: t.permissionMode,
        existingUris: n
      }) : [], de = C.turnTrace?.actionExecution?.pendingActions?.length ? C.turnTrace.actionExecution.pendingActions : F?.actions.length ? F.actions : Q, te = Fs(de);
      te && d.set(C.messageId, te);
    }
    const m = e.flatMap(({ turnTrace: C, ...D }) => {
      const F = D.senderType === "bot" ? "assistant" : D.senderType, K = D.orcaChatId ?? C?.orcaChatId, W = K ? { orcaChatId: K } : {}, Q = {
        ...K ? { orcaChatId: K } : {},
        ...C?.orcaChatEnvironment ? { orcaChatEnvironment: C.orcaChatEnvironment } : {}
      };
      if (!!(D.readOnlySideChat || C?.turnId?.startsWith("side_"))) {
        const q = _o(F, D.content)?.content?.trim();
        if (!q) return [];
        const re = C ? {
          turnId: C.turnId,
          state: C.state,
          toolCalls: C.toolCalls,
          ...Q
        } : void 0;
        return [It.parse({
          ...D,
          ...W,
          readOnlySideChat: !0,
          content: q,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if (F === "assistant" && s?.proposeActions) {
        const oe = _o(F, D.content), q = C?.actionExecution?.pendingActions ?? oe?.actions ?? [], re = C?.actionExecution?.warnings ?? oe?.warnings ?? [], Te = { ...D, turnTrace: C }, Ke = !a(Te) || l(Te), $e = oe && Ke && q.length === 0 && re.length === 0 ? Ao(oe.content, {
          permissionMode: t.permissionMode,
          existingUris: n
        }) : [], we = q.length > 0 ? q : $e;
        if (oe && (we.length || re.length)) {
          const mt = {
            batchKey: Xt(D.messageId, D.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: we.length,
            summaryZh: we.length ? "待确认提案" : "未应用时间轴动作",
            status: we.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: we
          };
          return [It.parse({
            ...D,
            ...W,
            roomMessageId: oe.roomMessageId ?? D.roomMessageId,
            content: oe.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: C?.turnId ?? D.messageId,
              state: C?.state ?? "done",
              toolCalls: C?.toolCalls ?? [],
              ...Q,
              actionExecution: mt
            }
          })];
        }
      }
      const te = Rl(F, D.content);
      if (!te) return [];
      const he = !!(C && (K || C.state === "working"));
      return [It.parse({
        ...D,
        ...W,
        ...te,
        ...he ? { turnTrace: { ...C, ...Q } } : {}
      })];
    });
    if (m.length === 0) return;
    const p = this.getAuthoritativeProject(), v = p.id, k = this.projectLoadEpoch, b = this.getCollaborationRoom(), y = (C) => {
      const D = this.getMessageActionPayload(v, C, d);
      return Ds(
        C.senderType,
        C.senderId,
        D ? JSON.stringify([C.content, D]) : C.content
      );
    }, T = ({ senderType: C, senderId: D, content: F }) => Ds(C, D, F), A = ({ senderType: C, senderId: D, roomMessageId: F }) => F && `${C}:${D}:${F.toLowerCase()}`, P = new Map(m.map((C) => [C.messageId, C])), E = new Map(b.messages.map((C) => [C.messageId, C])), j = b.messages.filter((C) => C.turnTrace?.state !== "working"), H = new Set(j.map(A)), $ = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), L = (C, D, F) => {
      const K = C.get(D);
      K ? K.push(F) : C.set(D, [F]);
    };
    for (const C of j) {
      const D = y(C), F = T(C);
      if (L($, D, C), L(u, F, C), !C.roomMessageId || C.readOnlySideChat) {
        const K = !!(C.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(v, C, d));
        K || L(Z, D, C), (C.readOnlySideChat || !K) && L(B, F, C);
      }
    }
    const U = (C, D) => {
      if (D.senderType !== "bot" || !D.content.trim() || D.senderId !== C.senderId) return !1;
      const F = Ct(C), K = Ct(D), W = C.turnTrace?.startedAtMs ?? (Date.parse(C.createdAtIso) || 0), Q = Date.parse(D.createdAtIso) || 0, de = St(D), te = $o(D);
      if (tt(C)) {
        if (!te || de && (!F || K !== F)) return !1;
        const oe = D.messageId.startsWith("vg_bot_") ? D.messageId.slice(7) : void 0, q = D.turnTrace?.turnId ?? c.get(D.messageId) ?? oe;
        return q && !q.startsWith("side_") && !q.startsWith("msg_orca_history_") ? q === C.turnTrace?.turnId : hs(F, K) && W <= Q + jt;
      }
      if (de) {
        if (!te && D.turnTrace?.state !== "working") return !1;
        const oe = !!(D.turnTrace?.turnId && D.turnTrace.turnId === C.turnTrace?.turnId);
        return (F && K ? F === K : !F && !K || oe) && W <= Q + jt;
      }
      return te ? (!!(F && K) && F === K || T(D) === T(C)) && W <= Q + jt : !1;
    }, le = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), ee = /* @__PURE__ */ new Set(), Me = /* @__PURE__ */ new Set(), Se = [], O = [];
    for (const C of m) {
      const D = E.get(C.messageId);
      if (D && D.turnTrace?.state !== "working") {
        ee.add(C.messageId);
        continue;
      }
      const F = A(C);
      if (F && H.has(F)) {
        ee.add(C.messageId);
        continue;
      }
      const K = Date.parse(C.createdAtIso) || 0, W = y(C), Q = T(C), de = this.getMessageActionPayload(v, C, d), te = F ? [
        ...Z.get(W) ?? [],
        ...de ? [] : B.get(Q) ?? []
      ] : [
        ...$.get(W) ?? [],
        ...C.readOnlySideChat ? u.get(Q) ?? [] : []
      ];
      if (te.length > 0) {
        const q = b.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || P.has(re.messageId) || Me.has(re.messageId) || !tt(re) && !St(re) || !U(re, C)) return !1;
          const Te = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return K < Te ? !1 : te.every((Ke) => {
            const $e = Ke.turnTrace?.completedAtMs ?? (Date.parse(Ke.createdAtIso) || 0);
            return $e < Te && K > $e || this.isTerminalHistoryMessagePaired(v, Ke.messageId);
          });
        });
        if (!q) {
          ee.add(C.messageId);
          continue;
        }
        Me.add(q.messageId);
      }
      if (!$o(C) || St(C)) continue;
      const he = Ct(C), oe = j.find((q) => {
        if (q.senderType !== "bot" || q.senderId !== C.senderId || St(q) || q.turnTrace?.state !== "done" || !tt(q) || q.roomMessageId && C.roomMessageId && q.roomMessageId.toLowerCase() !== C.roomMessageId.toLowerCase() || this.getMessageActionPayload(v, q, d) !== de) return !1;
        const Te = Ct(q), Ke = q.turnTrace.startedAtMs ?? (Date.parse(q.createdAtIso) || 0), $e = q.turnTrace.completedAtMs ?? (Date.parse(q.createdAtIso) || Ke);
        return T(q) !== Q || !hs(Te, he) || Ke > K + jt || K > $e + vi ? !1 : !b.messages.some((je) => {
          if (je.senderType !== "bot" || je.turnTrace?.state !== "working" || P.has(je.messageId) || !tt(je) && !St(je)) return !1;
          const mt = je.turnTrace.startedAtMs ?? (Date.parse(je.createdAtIso) || 0);
          return mt > $e && K >= mt && U(je, C);
        });
      });
      if (oe) {
        ve.add(C.messageId), ee.add(C.messageId), this.markTerminalHistoryPaired(v, C.messageId);
        const q = st(oe), re = st(C);
        O.push({
          fromId: C.messageId,
          fromTurnId: C.turnTrace?.turnId,
          toId: oe.messageId,
          toTurnId: oe.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: q
        }), this.isConvergedBatchSettled(p, [q], oe) && Se.push(re);
      }
    }
    const M = /* @__PURE__ */ new Set();
    for (const C of b.messages) {
      if (C.senderType !== "bot" || C.turnTrace?.state !== "working" || P.has(C.messageId)) continue;
      const D = tt(C);
      if (!St(C) && !D) continue;
      const F = C.turnTrace.startedAtMs ?? (Date.parse(C.createdAtIso) || 0), K = m.filter((Q) => {
        if (ee.has(Q.messageId)) return !1;
        if (D) {
          const de = Q.turnTrace?.turnId ?? c.get(Q.messageId);
          if (!!!(de && !de.startsWith("side_") && !de.startsWith("msg_orca_history_")) && M.has(Q.messageId))
            return !1;
        }
        return U(C, Q);
      }), W = K.find((Q) => (Date.parse(Q.createdAtIso) || 0) >= F) ?? K[0];
      W && (le.add(C.messageId), pe.add(W.messageId), this.markTerminalHistoryPaired(v, W.messageId), D && M.add(W.messageId), O.push({
        fromId: C.messageId,
        fromTurnId: C.turnTrace?.turnId,
        toId: W.messageId,
        toTurnId: W.turnTrace?.turnId,
        fromBatchKey: st(C),
        toBatchKey: st(W)
      }));
    }
    this.recordConvergedLinks(v, O);
    const z = le.size > 0 ? b.messages.filter((C) => !le.has(C.messageId)) : b.messages, Re = new Map(z.map((C) => [C.messageId, C])), xe = new Set(z.map(({ messageId: C }) => C)), Pe = new Set(z.map(A)), qe = new Set(z.map(y)), De = new Set(z.map(T)), Ne = new Set(
      z.flatMap((C) => {
        if (C.roomMessageId && !C.readOnlySideChat) return [];
        if (!!(C.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(v, C, d)) && !C.readOnlySideChat) return [];
        const F = [y(C)];
        return C.readOnlySideChat && F.push(T(C)), F;
      })
    ), be = /* @__PURE__ */ new Map(), ss = m.filter((C) => {
      if (ve.has(C.messageId)) return !1;
      const D = Re.get(C.messageId);
      if (D)
        return (D.turnTrace?.state !== C.turnTrace?.state || D.content !== C.content || D.orcaChatId !== C.orcaChatId) && be.set(C.messageId, C), !1;
      const F = A(C), K = y(C), W = T(C), Q = !!this.getMessageActionPayload(v, C, d), de = pe.has(C.messageId);
      return xe.has(C.messageId) || F && Pe.has(F) || !de && (F ? Ne.has(K) || !Q && Ne.has(W) : qe.has(K) || C.readOnlySideChat && De.has(W)) ? !1 : (xe.add(C.messageId), Pe.add(F), qe.add(K), De.add(W), (!F || C.readOnlySideChat) && (Ne.add(K), C.readOnlySideChat && Ne.add(W)), !0);
    });
    for (const C of [...ss, ...be.values()])
      this.recordMessageActionPayload(
        v,
        C.messageId,
        this.getMessageActionPayload(v, C, d)
      );
    if (ss.length || be.size > 0 || le.size > 0 || Se.length > 0) {
      const C = this.allocateNextRevision(), D = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((F) => {
        if (F.id !== v) return F;
        const K = F.collaborationRoom ?? kt(
          Dt(F.defaultResponderBotId),
          [],
          F.defaultResponderBotId
        ), W = le.size > 0 ? K.messages.filter((he) => !le.has(he.messageId)) : K.messages, de = [...be.size > 0 ? W.map((he) => be.get(he.messageId) ?? he) : W, ...ss].map((he) => ({
          message: he,
          timestamp: Date.parse(he.createdAtIso) || 0
        }));
        de.sort((he, oe) => he.timestamp - oe.timestamp);
        const te = Se.length > 0 ? [.../* @__PURE__ */ new Set([...K.executedActionBatchKeys ?? [], ...Se])] : K.executedActionBatchKeys;
        return {
          ...F,
          revision: C,
          updatedAt: D,
          collaborationRoom: {
            ...K,
            ...te ? { executedActionBatchKeys: te } : {},
            messages: de.map(({ message: he }) => he)
          }
        };
      }), Se.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = C, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const bs = () => this.isCurrentProject(v, k) && (s.isCurrent?.() ?? !0);
    for (const { messageId: C, turnTrace: D, readOnlySideChat: F } of m) {
      if (!bs()) break;
      if (F || D?.turnId?.startsWith("side_") || !ot(D?.actionExecution)) continue;
      const W = this.getCollaborationRoom().messages.find((Te) => Te.messageId === C);
      if (!W) continue;
      const Q = W.turnTrace?.actionExecution;
      if (!ot(Q) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(v, Q?.batchKey ?? "", st(W)),
        W
      )) continue;
      const de = !!Q?.pendingActions?.some(({ type: Te }) => Te === "import_local_media"), te = C.startsWith("msg_orca_history_") || !!D?.turnId?.startsWith("msg_orca_history_"), he = pe.has(C) || !!this.pairedTerminalHistoryIds.get(v)?.has(C), oe = te && !he;
      if (oe && !de)
        continue;
      const q = oe ? Q.pendingActions.filter(({ type: Te }) => Te === "import_local_media") : Q.pendingActions, re = !oe && (de ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        W,
        Q,
        q,
        re ? s.importMedia : void 0,
        s.prepareMedia,
        !re,
        bs
      );
    }
  }
  async receiveChatActionReply(e, s, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && tt(e) && !i.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), l = Xt(e.turnTrace.turnId, e.messageId), c = n ? st(n) : void 0;
    this.recordConvergedLinks(i.id, a && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: l,
      toBatchKey: c
    }] : []);
    const d = this.collectConvergedBatchKeys(i.id, l, c);
    if (this.isConvergedBatchSettled(i, d, n)) return !0;
    const { displayText: m, actions: p, warnings: v } = Os(e.content), k = p.length === 0 && v.length === 0 ? Ao(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap(($) => $.clips.map((u) => u.mediaRef.uri))
    }) : p, b = Fs(k);
    if (!k.length && !v.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const y = a && c ? c : l, T = i.permissionMode === "plan_only", A = T ? k : k.filter(($) => $.type === "propose_ai_generation"), P = {
      batchKey: y,
      appliedCount: 0,
      skippedCount: v.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: v,
      pendingActions: A
    }, E = a && n ? n : e, j = E.turnTrace ?? e.turnTrace, H = {
      ...E,
      content: m || (a ? E.content : "已收到时间轴动作。"),
      turnTrace: {
        ...j,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : j.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: P
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, b), a && this.recordMessageActionPayload(i.id, e.messageId, b), !T || t ? this.applyChatActions(H, P, k, s, t, T) : (this.commitChatActions(i, H, P), !0);
  }
  async adoptChatActions(e, s, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((l) => l.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && ot(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, s, t);
  }
  async applySinglePendingMedia(e, s, t, i, n, a, l) {
    const c = this.getAuthoritativeProject(), d = c.collaborationRoom?.messages.find((ee) => ee.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((ee) => ee.requestId === s);
    if (!d || !m || !p) return { succeeded: !1 };
    const { filePath: v, targetTrack: k, startFrame: b, startSec: y, title: T, replaceTrack: A, parentDir: P } = p, E = {
      type: "import_local_media",
      filePath: v,
      targetTrack: k,
      startFrame: b,
      startSec: y,
      title: T,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, j = async (ee, Me) => {
      const Se = this.getAuthoritativeProject(), O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Se.collaborationRoom?.messages.find((be) => be.messageId === e) ?? d, M = O.turnTrace?.actionExecution ?? m, z = Me ? await mi([E], n, M.batchKey) : void 0;
      if (!l()) return { succeeded: !1 };
      const Re = this.getAuthoritativeProject(), xe = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Re.collaborationRoom?.messages.find((be) => be.messageId === e) ?? O, Pe = xe.turnTrace?.actionExecution ?? M;
      if (!Pe.pendingMediaAuthorizations?.some((be) => be.requestId === s))
        return { succeeded: !1 };
      const qe = z ? (Pe.pendingMediaAuthorizations ?? []).filter((be) => be.requestId !== s).concat(z.pending) : Pe.pendingMediaAuthorizations, De = [...Pe.pendingActions ?? [], ...z?.ready ?? []], Ne = De.length + (qe?.length ?? 0);
      return this.commitChatActions(Re, xe, {
        ...Pe,
        pendingMediaAuthorizations: qe,
        pendingActions: De,
        proposalCount: Ne,
        status: Pe.appliedCount > 0 ? "applied" : Ne ? "proposed" : "skipped",
        skippedCount: Pe.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Pe.warnings ?? [], ee, ...z?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = tu(c, p);
    if (H) return await j(H);
    const $ = await a({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!l()) return { succeeded: !1 };
    if (!$.ok) return await j($.error, $.refresh);
    const u = this.getAuthoritativeProject(), Z = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? u.collaborationRoom?.messages.find((ee) => ee.messageId === e) ?? d, B = Z.turnTrace?.actionExecution ?? m;
    if (!B.pendingMediaAuthorizations?.some((ee) => ee.requestId === s))
      return { succeeded: !1 };
    const L = Oo(u, [{ action: E, media: $.media }], s), U = pt(L.project);
    if (!L.appliedCount || !U.valid)
      return await j(L.warnings[0] ?? U.issues[0]?.message ?? "无法插入目标轨道。");
    const le = (B.pendingMediaAuthorizations ?? []).filter((ee) => ee.requestId !== s), pe = (B.pendingActions?.length ?? 0) + le.length;
    let ve;
    return this.commitChatActions(L.project, Z, {
      ...B,
      pendingMediaAuthorizations: le,
      proposalCount: pe,
      appliedCount: B.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const ee = i({ requestId: s, authorizeDirectory: t });
      return ee.ok ? !0 : (ve = ee, !1);
    }), ve ? await j(ve.error, ve.refresh) : { succeeded: !0, parentDir: P };
  }
  async confirmChatMedia(e, s, t, i, n, a) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((b) => b.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((b) => b.requestId === s);
    if (!i || !a || !d || !m || !p) return;
    const v = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(v)) return;
    const k = () => this.isCurrentChatSession(l.id, c);
    try {
      const b = await this.applySinglePendingMedia(e, s, t, i, n, a, k);
      if (!b.succeeded || !t || !b.parentDir || !k()) return;
      const T = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], A = (j) => {
        const H = j.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, P = A(b.parentDir), E = T.filter((j) => j.requestId !== s && A(j.parentDir) === P).map((j) => j.requestId);
      for (const j of E) {
        if (!k()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, j, !1, i, n, a, k);
      }
    } finally {
      this.releaseBatchLocks(v);
    }
  }
  async confirmAllChatMedia(e, s, t, i, n, a) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((y) => y.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const p = (m.pendingMediaAuthorizations?.length ?? 0) > 0, v = ot(m);
    if (!p && !v || p && (!t || !n)) return;
    const k = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(k)) return;
    const b = () => this.isCurrentChatSession(l.id, c);
    try {
      const y = (m.pendingMediaAuthorizations ?? []).map((P) => P.requestId);
      for (const P of y) {
        if (!b()) break;
        const E = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(E, P, s, t, i, n, b);
      }
      if (!b()) return;
      const T = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), A = T?.turnTrace?.actionExecution;
      T && A && A.pendingActions && ot(A) && await this.applyChatActionsUnlocked(T, A, A.pendingActions, a, i, !1, b);
    } finally {
      this.releaseBatchLocks(k);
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
    const i = this.findConvergedCollaborationMessage(s.messageId, s.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      t,
      Xt(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      i ? st(i) : void 0
    ).map((a) => JSON.stringify([e, a]));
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
    const t = this.getAuthoritativeProject(), i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      t.id,
      s.batchKey,
      Xt(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? st(i) : void 0
    );
    return this.isConvergedBatchSettled(t, n, i) ? { settled: !0 } : { settled: !1, current: t, canonical: i };
  }
  async applyChatActions(e, s, t, i, n, a = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(c.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, t, i, n, a, l);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, s, t, i, n, a = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: p, warnings: v } = await mi(t, n, s.batchKey);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: b, warnings: y } = a ? { edits: [], warnings: [] } : await Yd(m, i);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    const T = this.resolvePostAwaitChatActionTarget(e, s);
    if (T.settled) return !0;
    const { current: A, canonical: P } = T;
    if (!P && this.convergedMessageTargets.get(A.id)?.has(e.messageId))
      return !0;
    const E = !!(P && P.messageId !== e.messageId), j = P?.turnTrace?.actionExecution ?? s, H = P ? E ? {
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
        actionExecution: j
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: j
      } : void 0
    } : {
      ...P,
      ...e,
      turnTrace: e.turnTrace ? {
        ...P.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: P.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : P.turnTrace
    } : e, $ = Oo(A, b, j.batchKey), u = a ? m : m.filter((U) => U.type === "propose_ai_generation"), Z = [...j.pendingMediaAuthorizations ?? [], ...p], B = u.length + Z.length, L = j.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, H, {
      ...j,
      appliedCount: L,
      proposalCount: B,
      pendingActions: u,
      pendingMediaAuthorizations: Z,
      skippedCount: j.skippedCount + v.length + y.length + $.skippedCount,
      warnings: [...j.warnings ?? [], ...v, ...y, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : L ? j.summaryZh : B ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : B ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, t, i) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const y = pt(e);
      y.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...y.issues.map(({ code: T, message: A }) => `${T}: ${A}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !ot(t) && !t.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      Xt(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [t.batchKey], p = (y, T) => {
      if (y.id !== e.id) return y;
      const A = y.collaborationRoom ?? { ...a, messages: [] }, P = { ...s, turnTrace: { ...s.turnTrace, actionExecution: T } };
      return {
        ...y,
        revision: l,
        updatedAt: c,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...m])],
          messages: A.messages.some((E) => E.messageId === s.messageId) ? A.messages.map((E) => E.messageId === s.messageId ? P : E) : [...A.messages, P]
        }
      };
    }, v = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, k = p(n, v), b = Qt.parse(p(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(b), this.history.patchSnapshots((y) => p(y, v)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => b }, k), this.publishedRevision = l, this.selectedClipId = b.selectedClipId ?? null, this.playhead = { ...b.playhead }, t.status === "applied") {
        const y = Eo(n, b);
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
      this.syncChoreographerLiveState(b), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, s, t) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((p) => p.messageId === e);
    if (!n?.turnTrace) return;
    const a = {
      ...n,
      content: t?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...t?.trace,
        state: s,
        ...s === "interrupted" && t?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!t?.trace?.activitySteps && s === "interrupted" && n.turnTrace.activitySteps?.length ? {
          activitySteps: n.turnTrace.activitySteps.map(
            (p) => p.state === "running" ? { ...p, state: "interrupted" } : p
          )
        } : {},
        toolCalls: t?.toolCalls ?? n.turnTrace.toolCalls.map(
          (p) => s === "interrupted" && p.status === "running" ? { ...p, status: "interrupted" } : p
        )
      }
    };
    if (a.content === n.content && JSON.stringify(a.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const l = It.parse(a), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (p) => {
      const v = p.collaborationRoom;
      return p.id !== i.id || !v?.messages.some((k) => k.messageId === e) ? p : {
        ...p,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...v, messages: v.messages.map((k) => k.messageId === e ? l : k) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: m }), this.publishedRevision = c, this.syncChoreographerLiveState(), this.emit();
  }
  setActivePendingMessageIds(e) {
    this.hasActivePendingTracker = !0, this.activePendingMessageIds = new Set(e);
  }
  sanitizeProjectForSave(e, s = Date.now()) {
    const t = this.hasActivePendingTracker ? 6e4 : 9e5, i = new Set(this.teamLiveStatus.filter((a) => a.state === "idle").map((a) => a.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...i.size > 0 ? { idleBotIds: i } : {},
      nowMs: s,
      staleThresholdMs: t
    });
    return !n || !e.collaborationRoom ? e : {
      ...e,
      collaborationRoom: {
        ...e.collaborationRoom,
        messages: n
      }
    };
  }
  buildReconciledWorkingMessages(e, s) {
    const t = e.collaborationRoom;
    if (!t?.messages.length) return null;
    const i = s.nowMs ?? Date.now(), n = s.staleThresholdMs ?? 15 * 6e4;
    let a = !1;
    const l = t.messages.map((c) => {
      const d = c.turnTrace;
      if (!d || d.state !== "working" || s.activePendingMessageIds.has(c.messageId)) return c;
      const m = !!s.idleBotIds?.has(c.senderId), p = d.orcaChatId ? s.activeWorkingChatIds?.has(d.orcaChatId) : !1, v = s.activeWorkingChatIds !== void 0 && !p, k = d.startedAtMs === void 0, b = d.startedAtMs !== void 0 && i - d.startedAtMs > n;
      if (!m && !v && !k && !b)
        return c;
      a = !0;
      const y = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !d.activitySteps?.length && d.toolCalls.length === 0, T = y || b ? d.startedAtMs ?? i : i, A = d.startedAtMs !== void 0 ? Math.max(d.startedAtMs, T) : T, P = {
        ...d,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: A,
        ...d.activitySteps?.length ? {
          activitySteps: d.activitySteps.map(
            (E) => E.state === "running" ? { ...E, state: "interrupted" } : E
          )
        } : {},
        toolCalls: d.toolCalls.map(
          (E) => E.status === "running" ? { ...E, status: "interrupted" } : E
        )
      };
      return It.parse({
        ...c,
        content: y ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: P
      });
    });
    return a ? l : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    const s = this.getAuthoritativeProject(), t = s.collaborationRoom;
    if (!t?.messages.length) return 0;
    const i = this.buildReconciledWorkingMessages(s, e);
    if (!i) return 0;
    const n = i.reduce(
      (c, d, m) => d !== t.messages[m] ? c + 1 : c,
      0
    ), a = this.allocateNextRevision(), l = (c) => c.id !== s.id || !c.collaborationRoom ? c : {
      ...c,
      revision: a,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: i
      }
    };
    return this.history.patchSnapshots(l), this.publishedRevision = a, this.syncChoreographerLiveState(), this.emit(), n;
  }
  dispatchCollaborationRoomTurn(e, s = []) {
    const t = s.length > 0 ? s : Dt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = Go(e.content), n = Hs(i), a = n ? kt() : this.getCollaborationRoom(t), l = !n && a.roomMode === "local_builtin_studio", c = xl(a, t, {
      content: e.content,
      explicitMentions: l ? [""] : e.explicitMentions,
      attachments: e.attachments
    });
    if (!c.ok)
      return {
        ok: !1,
        statusCode: c.statusCode,
        code: c.code,
        messageZh: c.messageZh
      };
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${Fo(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = It.parse({
      messageId: p,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: l ? [] : [...c.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: d
    });
    if (!n) {
      const B = l ? _l : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: B,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([v, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: v,
        replyMessage: L,
        routedToBotIds: v.routedToBotIds,
        summaryZh: B
      };
    }
    const k = c.routedToBotIds[0], y = t.find((B) => B.botId === k)?.displayName ?? "分镜导演", T = Date.now();
    let A, P = "", E = "ovs.timeline.inspect", j = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const B = this.runDemoCostApprovalScenario();
      E = "ovs_plan_execution", j = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}`, P = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const B = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = c.slashCommand === "/grade" ? B || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? B || "副歌重拍再卡紧一点" : B || "优化当前片段节奏与画面表现", U = this.dispatchNaturalLanguageInstruction(L);
      A = U.patch?.patchId, E = U.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", j = U.summaryZh, P = U.summaryZh;
    }
    const H = Math.max(4, Date.now() - T), $ = `msg_b_${Fo(`${p}:${k}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, Z = It.parse({
      messageId: $,
      senderType: "bot",
      senderId: k,
      senderName: y,
      content: c.isOfflineBuiltin ? `本地预览：${P}` : P,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${y}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${y}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${y}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${$}`,
            toolName: E,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: u,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: j
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([v, Z], t), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: Z,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: P,
      ...A ? { linkedPatchId: A } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Hl(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Gl(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, s = e.id, t = this.allocateNextRevision(), i = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = t, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, s = e.id, t = this.allocateNextRevision(), i = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = t, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function yi(h, e) {
  let s = !0, t = !1, i;
  const n = async () => {
    if (!(!s || t || document.hidden)) {
      window.clearTimeout(i), t = !0;
      try {
        await h(() => s);
      } catch {
      } finally {
        t = !1, s && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    s = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function Ii(h, e, s, t) {
  const i = e?.turnTrace?.actionExecution;
  e && i && ot(i) && h.getSnapshot().project.permissionMode !== "plan_only" && (await t?.(), await h.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function bu(h, e, s, t) {
  const i = Math.max(1, s), n = Math.max(1, Math.floor(t)), a = Math.max(0, Math.floor(h)) % n, l = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (a + l) % n;
}
const Ot = [];
function J(h) {
  const e = f.useRef(h);
  return e.current = h, f.useCallback((...s) => e.current(...s), []);
}
async function yu(h) {
  const { action: e, options: s, store: t, hostAdapter: i, boundProjectPath: n, bindProject: a } = h;
  let l = n ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(l) && (l = null), !l && i?.bindAndWatchProjectFile && (l = await a(), !l))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!i?.runGitHubAction)
    return t.setGitHubBinding({
      status: "auth_required",
      authGuidanceText: "请在终端运行 gh auth login 完成本机 GitHub 登录，工作台不会采集任何明文 Token。",
      managedByBot: !0
    }), {
      invokedIpc: !1,
      cancelled: !1,
      statusMessage: "请先在桌面端通过 gh auth login 登录 GitHub CLI。"
    };
  if (!l)
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  try {
    const c = s?.repoFullName?.trim(), d = await i.runGitHubAction({
      action: e,
      projectFilePath: l,
      ...c ? { repoFullName: c } : {},
      ...s?.branchName ? { branchName: s.branchName } : {},
      ...s?.commitMessage ? { commitMessage: s.commitMessage } : {},
      ...s?.prTitle ? { prTitle: s.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((v) => d.message.includes(v)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Yt(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Yt(c)
    };
  }
}
const Us = 10 * 6e4, Iu = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Lo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Bl,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Ci({
  store: h,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: l = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: v = "import-group",
  initialProvisioningMode: k = "safe_bridge_guided",
  initialExistingGroups: b,
  initialPluginProposalsPopoverOpen: y = !1,
  initialOrcaHostProbe: T = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: P,
  initialVirtualGroupRelayStatus: E = null,
  initialTheme: j = "dark",
  botClockNowMs: H
} = {}) {
  const $ = f.useMemo(
    () => Al(s),
    [s]
  ), u = f.useMemo(
    () => h ?? new vu(),
    [h]
  ), Z = f.useRef(null), [B, L] = f.useState(
    () => u.getSnapshot()
  ), [U, le] = f.useState(t), [pe, ve] = f.useState(j), [ee, Me] = f.useState(
    a
  ), [Se, O] = f.useState(0), M = Dd(Z, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: ee
  }), [z, Re] = f.useState(
    l
  ), [xe, Pe] = f.useState(
    c
  ), [qe, De] = f.useState(!1), [Ne, be] = f.useState(!1), [ss, bs] = f.useState([]), [C, D] = f.useState(!1), [F, K] = f.useState(null), [W, Q] = f.useState(!1), [de, te] = f.useState(null), [he, oe] = f.useState(!1), [q, re] = f.useState(!0), [Te, Ke] = f.useState(!1), [$e, we] = f.useState(
    y
  ), [je, mt] = f.useState(
    m
  ), [Vi, Le] = f.useState(null), [Zi, Ve] = f.useState("info"), [zi, Pt] = f.useState(null), [Wi, ys] = f.useState(() => /* @__PURE__ */ new Set()), Vs = f.useRef(/* @__PURE__ */ new Set()), [Zs, Jo] = f.useState(
    p
  ), [qi, Qi] = f.useState(v), [gt, zs] = f.useState(k), [Xo, Yo] = f.useState(() => b ?? []), [Ji, en] = f.useState(!1), [Xi, Nt] = f.useState(!1), [Ws, Yi] = f.useState(null), os = f.useRef(0), nt = f.useRef(/* @__PURE__ */ new Set()), [tn, Is] = f.useState(
    () => /* @__PURE__ */ new Set()
  ), qs = e?.onProviderNeedsMeCard;
  f.useEffect(() => {
    if (!qs) return;
    const o = qs((r) => {
      u.upsertPendingNeedsMeCard(r);
    });
    return () => {
      o?.();
    };
  }, [qs, u]);
  const Qs = e?.onVaultBalanceUpdated;
  f.useEffect(() => {
    if (!Qs) return;
    const o = Qs((r) => {
      As((g) => {
        const I = g.find((x) => x.providerId === r.providerId);
        if (I?.lastBalance && Date.parse(I.lastBalance.checkedAtIso) > Date.parse(r.balance.checkedAtIso))
          return g;
        const S = r.record ?? (I ? { ...I, lastBalance: r.balance } : null);
        return S ? [...g.filter((x) => x.providerId !== r.providerId), S] : g;
      });
    });
    return () => {
      o?.();
    };
  }, [Qs]);
  const ea = f.useCallback(
    (o) => {
      u.upsertPendingNeedsMeCard(o);
    },
    [u]
  ), ta = f.useCallback(
    (o) => {
      u.removePendingNeedsMeCard(o);
    },
    [u]
  ), Cs = (o) => {
    os.current++, Yi(o);
  }, [sa, Qe] = f.useState(null), [oa, it] = f.useState("info"), [na, Js] = f.useState(!1), [ia, Xs] = f.useState(!1), [aa, Je] = f.useState(null), [sn, Ys] = f.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [on, nn] = f.useState(), $t = f.useRef(), [ra, ca] = f.useState(
    null
  );
  f.useEffect(() => {
    let o = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !o && r && typeof r.healthy == "boolean" && ca(r);
      }).catch(() => {
      }), () => {
        o = !0;
      };
  }, [e]);
  const [la, da] = f.useState(null), [eo, an] = f.useState({}), [ua, pa] = f.useState([]), [Ze, ha] = f.useState("local"), [to, so] = f.useState([]), [ma, rn] = f.useState(!1), [oo, Ss] = f.useState([]), [ga, cn] = f.useState(!1), [at, no] = f.useState(null), [Tt, Lt] = f.useState(null), [ns, Ft] = f.useState(null), [fa, Ut] = f.useState(!1), [va, ks] = f.useState([]), [ba, Ps] = f.useState({}), [ya, ln] = f.useState(!1), [Ts, Ia] = f.useState(!1), [Ca, io] = f.useState(!1), [Sa, dn] = f.useState("soul"), [ka, un] = f.useState(null), [ao, Ms] = f.useState(E), Xe = f.useRef(0), pn = f.useRef(null), ye = f.useRef(/* @__PURE__ */ new Map()), Rs = f.useRef(() => {
  });
  f.useEffect(() => {
    const o = pn.current;
    o !== null && (o.projectId !== B.project.id || o.epoch !== B.projectChatEpoch || o.store !== u) && (Xe.current += 1, Ms(null)), pn.current = {
      projectId: B.project.id,
      epoch: B.projectChatEpoch,
      store: u
    };
    const r = ye.current;
    return () => {
      r.clear(), ye.current = /* @__PURE__ */ new Map(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [B.project.id, B.projectChatEpoch, u]);
  const [Pa, Ta] = f.useState([]), [ge, xs] = f.useState(
    () => A && A.length > 0 ? A : Dt(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Ma, hn] = f.useState(
    void 0
  ), [ro, co] = f.useState(
    i
  ), [Ht, _s] = f.useState(
    n
  ), [Ra, xa] = f.useState(null), [_a, mn] = f.useState("otio"), [Gt, Aa] = f.useState(!1), [Ye, Fe] = f.useState(
    d
  ), [Ba, Ea] = f.useState(50), [Mt, rt] = f.useState(null), [is, Rt] = f.useState(null), [lo, _e] = f.useState(!1), [uo, gn] = f.useState(!1), [wa, As] = f.useState([]), [fn, vn] = f.useState(!1), [ue, ct] = f.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), et = f.useRef(ue);
  et.current = ue;
  const lt = `${B.project.id}\0${ue ?? ""}`, ft = f.useRef(lt);
  ft.current = lt;
  const [bn, Kt] = f.useState(() => ({ scopeKey: lt, urls: {} })), po = bn.scopeKey === lt ? bn.urls : {}, ho = f.useRef(po);
  ho.current = po;
  const yn = f.useCallback((o) => {
    if (o.length === 0) return;
    const r = ft.current;
    Kt((g) => {
      const I = g.scopeKey === r ? g.urls : {};
      return {
        scopeKey: r,
        urls: { ...I, ...Object.fromEntries(o) }
      };
    });
  }, []), [In, Ue] = f.useState(), Vt = f.useRef(!1), Bs = f.useMemo(() => {
    const o = /* @__PURE__ */ new Set(), r = [
      ...B.project.tracks,
      ...(B.project.timelines ?? []).flatMap((g) => g.tracks)
    ];
    for (const g of r)
      for (const I of g.clips)
        for (const S of [I.mediaRef, ...I.takes.map((x) => x.mediaRef)])
          S.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(S.uri) && o.add(S.uri);
    return o;
  }, [B.project.tracks, B.project.timelines]), mo = f.useMemo(
    () => [...Bs].sort().join("\0"),
    [Bs]
  ), Cn = f.useRef(Bs);
  Cn.current = Bs, f.useEffect(() => {
    ho.current = {}, Kt(
      (o) => o.scopeKey === lt ? o : { scopeKey: lt, urls: {} }
    );
  }, [lt]), f.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((o) => {
        if (o.projectScope && o.projectScope !== ft.current || !Cn.current.has(o.originalUri)) return;
        const r = ft.current;
        Kt((g) => {
          const I = g.scopeKey === r ? g.urls : {};
          return I[o.originalUri] === o.proxyUrl ? g : {
            scopeKey: r,
            urls: { ...I, [o.originalUri]: o.proxyUrl }
          };
        });
      });
  }, [e]), f.useEffect(() => {
    if (!e || !mo) return;
    const r = mo.split("\0").filter(Boolean).filter((x) => !ho.current[x]);
    if (r.length === 0) return;
    let g = !0;
    const I = lt, S = (x) => {
      !g || x.length === 0 || Kt((R) => {
        if (ft.current !== I) return R;
        const N = R.scopeKey === I ? R.urls : {};
        return {
          scopeKey: I,
          urls: { ...N, ...Object.fromEntries(x) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(r.slice(0, 200)).then((x) => {
        if (!g || !x) return;
        const R = Object.entries(x).filter(
          ([, N]) => typeof N == "string" && N.length > 0
        );
        S(R);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const x = e.resolveMediaPlaybackUrl;
      Promise.all(
        r.slice(0, 64).map(async (R) => {
          try {
            const N = await x(R);
            return N ? [R, N] : null;
          } catch {
            return null;
          }
        })
      ).then((R) => {
        const N = R.filter((_) => _ !== null);
        S(N);
      });
    }
    return () => {
      g = !1;
    };
  }, [e, mo, lt]), f.useEffect(() => {
    if (Ht) return;
    let o = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      o && gn(r);
    }).catch(() => {
      o && gn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Ht]);
  const go = f.useCallback(
    async (o) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(o), g = r.lastBalance ?? r.balance;
      As((I) => {
        const S = I.find((R) => R.providerId === o), x = r.record ?? (S ? { ...S, lastBalance: g } : null);
        return x ? [...I.filter((R) => R.providerId !== o), x] : I;
      });
    },
    [e]
  ), [ja, Sn] = f.useState(!1), [Oa, Y] = f.useState(null), [Da, ce] = f.useState(null), [Ae, xt] = f.useState(
    T
  ), [kn, vt] = f.useState(!1), [Na, $a] = f.useState(null), [Pn, dt] = f.useState(null), [La, Zt] = f.useState(!1), [Fa, ze] = f.useState(
    null
  );
  f.useEffect(() => (L(u.getSnapshot()), u.subscribe(() => {
    const o = u.getSnapshot();
    L(o);
    const r = o.project.orcaConnection?.boundProjectPath ?? null;
    r && (et.current = r, ct((g) => g === r ? g : r)), ft.current = `${o.project.id}\0${r ?? et.current ?? ""}`;
  })), [u]), f.useEffect(() => {
    if (!e) return;
    let o = !0;
    const r = e.subscribeProjectSync((S) => {
      u.mergeExternalProjectDocument(S);
    }), g = e.subscribeProjectFileChanges?.((S) => {
      S.filePath && ct(S.filePath), S.project ? (S.liveSession ? u.applyLiveProjectDocument(S.project) : u.mergeExternalProjectDocument(S.project), dt(`已同步外部更新：${S.filePath.split(/[/\\]/).pop()}`)) : S.error && u.setOrcaConnection({
        liveSyncPhase: S.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: S.error
      }, !1);
    }), I = e.onThemeChange((S) => {
      ve(S);
    });
    return e.discoverStudioBots && !A ? (vt(!0), e.discoverStudioBots({ activeProjectPath: ue }).then((S) => {
      if (!o) return;
      $t.current = S.groupBindingSignature;
      const x = Array.isArray(S?.discoveredBots) ? S.discoveredBots : [];
      xt(S), xs(x), hn(S?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!S?.runtimeReachable,
        connectedBotNames: x.filter(ti).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(x);
    }).catch(() => {
      o && xt(Lo);
    }).finally(() => {
      o && vt(!1);
    })) : e.probeOrcaHost && !T && (vt(!0), e.probeOrcaHost().then((S) => {
      o && (xt(S), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: S.runtimeReachable
      }, !1));
    }).catch(() => {
      o && xt(Lo);
    }).finally(() => {
      o && vt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((S) => {
      o && ($a(S), S.boundProjectPath && ct(S.boundProjectPath));
    }).catch(() => {
    }), () => {
      o = !1, r(), g?.(), I();
    };
  }, [e, u, T]), f.useEffect(() => {
    if (!e) return;
    let o = !0;
    return e.listOrchestrationEnvironments && Ae?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      o && Array.isArray(r) && pa(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ae?.runtimeReachable ? (rn(!0), e.listInstalledAgentEngines({ environmentId: Ze }).then((r) => {
      !o || !Array.isArray(r) || (so(r), r.length > 0 && no(
        (g) => g && r.some((I) => I.agentId === g) ? g : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      o && so([]);
    }).finally(() => {
      o && rn(!1);
    })) : Ae?.runtimeReachable || (so([]), Ss([])), () => {
      o = !1;
    };
  }, [e, Ae?.runtimeReachable, Ze]), f.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ae?.runtimeReachable || !at) {
      Ss([]);
      return;
    }
    let o = !0;
    return cn(!0), e.listAgentEngineModels({
      environmentId: Ze,
      agentId: at
    }).then((r) => {
      if (!o || !Array.isArray(r)) return;
      Ss(r);
      const g = r.find((I) => I.modelId === Tt) ?? r.find((I) => I.isDefault) ?? r[0];
      g ? (Lt(g.modelId), Ft(
        (I) => I && g.efforts.includes(I) ? I : g.defaultEffort ?? g.efforts[0] ?? null
      )) : (Lt(null), Ft(null));
    }).catch(() => {
      o && Ss([]);
    }).finally(() => {
      o && cn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Ae?.runtimeReachable, Ze, at]), f.useEffect(() => {
    if (typeof window > "u") return;
    const o = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.tagName === "SELECT" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "o" ? (r.preventDefault(), Wn()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [u]), f.useEffect(() => {
    if (typeof window > "u" || M.expandedZone === "none") return;
    const o = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const N = R.tagName;
      return N === "INPUT" || N === "TEXTAREA" || N === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, I = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(o))
        return !0;
      try {
        if (R.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, S = () => {
      if (typeof document > "u") return !1;
      const R = Z.current ? [Z.current, document] : [document];
      for (const N of R) {
        if (N.querySelector(r))
          return !0;
        try {
          if (N.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, x = (R) => {
      R.key === "Escape" && (R.defaultPrevented || ro || Ht || je || Zs || z || xe || qe || $e || Ne || g(R.target) || I(R.target) || typeof document < "u" && (g(document.activeElement) || I(document.activeElement)) || S() || (R.preventDefault(), M.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", x, !1), () => window.removeEventListener("keydown", x, !1);
  }, [
    M.expandedZone,
    M.restoreExpandedZone,
    ro,
    Ht,
    je,
    Zs,
    z,
    xe,
    qe,
    $e,
    Ne
  ]);
  const Tn = f.useRef(B.projectLoadEpoch);
  f.useEffect(() => {
    Tn.current !== B.projectLoadEpoch && (Tn.current = B.projectLoadEpoch, _e(!1), Ue(void 0));
  }, [B.projectLoadEpoch]), f.useEffect(() => {
    if (!lo) return;
    const o = Math.max(1, B.project.settings.fps), r = u.getSnapshot().project.playhead.value, g = () => typeof performance < "u" ? performance.now() : Date.now(), I = g();
    let S = r, x = 0, R = !1;
    const N = () => {
      if (R) return;
      const _ = Math.max(1, Vd(u.getSnapshot().project, 15)), G = bu(r, g() - I, o, _);
      G !== S && (S = G, u.scrubPlayhead(ae(G, o))), x = requestAnimationFrame(N);
    };
    return x = requestAnimationFrame(N), () => {
      R = !0, cancelAnimationFrame(x);
    };
  }, [lo, B.project.settings.fps, B.project.activeTimelineId, u]);
  const { project: w } = B, zt = w.costLedger?.length ?? 0, Es = f.useRef({
    projectId: w.id,
    count: zt
  });
  f.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let o = !0;
    return e.listVaultSecrets().then((r) => {
      o && As(
        (g) => r.records.map((I) => {
          const S = g.find((x) => x.providerId === I.providerId);
          return S?.lastBalance && S.maskedPreview === I.maskedPreview && (!I.lastBalance || Date.parse(S.lastBalance.checkedAtIso) > Date.parse(I.lastBalance.checkedAtIso)) ? { ...I, lastBalance: S.lastBalance } : I;
        })
      );
    }).catch(() => {
    }), () => {
      o = !1;
    };
  }, [e, Ht]), f.useEffect(() => {
    const o = Es.current;
    if (o.projectId !== w.id) {
      Es.current = { projectId: w.id, count: zt };
      return;
    }
    if (zt <= o.count) {
      Es.current = { projectId: w.id, count: zt };
      return;
    }
    const r = (w.costLedger ?? []).slice(o.count);
    Es.current = { projectId: w.id, count: zt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (g) => g.providerId === "fal" && (g.actualCostUsd ?? 0) > 0
    ) && go("fal").catch(() => {
    });
  }, [
    w.id,
    w.costLedger,
    zt,
    e,
    go
  ]);
  const bt = gs(w), fo = bt?.id === In?.clipId ? bt?.takes.find((o) => o.id === In?.takeId) : void 0, Ua = bt && fo ? { ...bt, mediaRef: fo.mediaRef } : bt, Mn = w.nodeGraphs.find((o) => o.id === bt?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, as = w.pendingBotPatches ?? Ot, Rn = async (o) => {
    if (!(fn || !e?.importMediaFiles)) {
      vn(!0);
      try {
        const r = await e.importMediaFiles(o);
        if (!r.length || u.getSnapshot().project.id !== w.id) return;
        if (u.importMediaFiles(r)) {
          yn(r.map((I) => [I.filePath, I.playbackUrl]));
          const g = gs(u.getSnapshot().project);
          g && u.scrubPlayhead(g.timelineStart), Y(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        ce(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        vn(!1);
      }
    }
  }, xn = (o, r) => {
    const g = o.takeCandidates ?? [];
    u.addFalTakeCandidates(g, r), yn(
      g.flatMap((I) => {
        const S = o.playbackUrls?.[I.id];
        return S ? [[I.mediaRef.uri, S]] : [];
      })
    );
  }, Ha = async (o) => {
    if (!uo || !e?.falRunQueue || Vt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Vt.current = !0;
    try {
      const r = await e.falRunQueue(o);
      return r.ok && u.getSnapshot().project.id === o.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), xn(r, o.durationSec ?? 5)), r;
    } finally {
      Vt.current = !1;
    }
  }, Ga = async () => {
    if (Vt.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !uo || !r) {
      const R = await u.executeActivePlanDemo();
      R && Y(`离线演示 · ${R.messageZh}`);
      return;
    }
    const g = w.modelPoolConfig ?? Ho, I = $l(g.customFalEndpoints).filter((R) => R.modality === "video" && g.enabledModelIds.includes(R.modelId));
    Vt.current = !0;
    const S = [];
    let x = "";
    try {
      Y("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async (N, _) => {
        const G = I.find((X) => X.modelId === N.providerId) ?? I.find((X) => X.category === "text-to-video");
        if (!G)
          return x = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: x } };
        const ie = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), V = _?.params, ne = await e.falRunQueue({
          projectId: w.id,
          clipId: N.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || N.labelZh,
          endpointIds: [G.modelId],
          durationSec: ie,
          resolution: "480p",
          confirmedMaxCostUsd: N.estimatedCostUsd,
          startImageUrl: typeof V?.startImageUrl == "string" ? V.startImageUrl : void 0,
          videoUrl: typeof V?.videoUrl == "string" ? V.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ne.ok ? S.push({ result: ne, durationSec: ie }) : x = ne.messageZh, {
          ledger: ne.ledgerEntry,
          result: {
            ok: ne.ok,
            actualCostUsd: ne.settledCostUsd,
            outputUri: ne.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: ne.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== w.id) return;
      for (const N of S) xn(N.result, N.durationSec);
      Y(x || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      ce(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      Vt.current = !1;
    }
  }, _t = w.pendingNeedsMeCards ?? Ot, _n = w.conflictSessions ?? Ot, An = w.conflictAuditLog ?? Ot, Ka = w.rolledBackAuditIds ?? Ot, Va = f.useMemo(
    () => B.botProposals.filter((o) => o.takeId !== "take_hero_runway_02"),
    [B.botProposals]
  ), rs = f.useMemo(
    () => Nd(
      w.botPresence,
      B.ephemeralBotPresence
    ),
    [w.botPresence, B.ephemeralBotPresence]
  ), Za = w.botActions ?? Ot;
  f.useEffect(() => (u.setCursorsPaused(Gt), () => {
    u.setCursorsPaused(!0);
  }), [u, Gt]);
  const [za, Bn] = f.useState(
    () => H ?? Date.now()
  ), vo = H ?? za;
  f.useEffect(() => {
    if (H !== void 0 || Gt || rs.length === 0) return;
    Bn(Date.now());
    const o = setInterval(() => {
      Bn(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [H, Gt, rs]);
  const Wa = rs.filter(
    (o) => $d(o, vo)
  ).length, bo = is?.patch ?? (Mt ? as.find((o) => o.patchId === Mt) : as.find((o) => !!o.gradeParams)) ?? null;
  f.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const o of _t)
        o.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(o);
  }, [e, _t]);
  const yo = f.useMemo(() => {
    const o = w.collaborationRoom ?? kt(
      ge,
      P ?? [],
      w.defaultResponderBotId
    );
    return o.messages.length === 0 && P && P.length > 0 ? { ...o, messages: [...P] } : o;
  }, [
    w.collaborationRoom,
    w.defaultResponderBotId,
    ge,
    P
  ]), Be = yo.defaultResponderBotId ?? w.defaultResponderBotId ?? ge.find((o) => o.isDefaultLead)?.botId ?? ge[0]?.botId ?? null, qa = ge.find((o) => o.botId === Be) ?? null, Ce = f.useMemo(
    () => ge.filter(ti),
    [ge]
  ), ut = Be ?? Ce[0]?.botId ?? null, Wt = ut ? ba[ut] ?? null : null;
  f.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const o = e.syncGroupHistory, r = w.id;
    return nn(void 0), yi(async (g) => {
      const I = u.getSnapshot().projectLoadEpoch, S = $t.current, x = os.current, R = await o({ projectId: r }), N = () => g() && u.isCurrentProject(r, I) && x === os.current;
      if (N() && !R.stale && !R.error && S === $t.current) {
        $t.current = R.bindingSignature, nn(R.groupTitle);
        const _ = ye.current, G = /* @__PURE__ */ new Map();
        for (const [V, ne] of _)
          u.getCollaborationRoom().messages.some((X) => X.messageId === V && X.turnTrace?.state === "working") && G.set(V, ne);
        if (u.setActivePendingMessageIds(new Set(ye.current.keys())), await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => N() && R.bindingSignature === $t.current
        }), !N()) return;
        const ie = u.getCollaborationRoom().messages;
        for (const [V, ne] of G)
          if (!ie.some((X) => X.messageId === V && X.turnTrace?.state === "working")) {
            const X = u.findConvergedCollaborationMessage(V, ne.target.turnTag) ?? ie.find((Ie) => Ie.messageId === V);
            if (await Ii(u, X, e, qt), !N()) return;
            _.delete(V);
          }
        u.setActivePendingMessageIds(new Set(_.keys())), u.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(_.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, u, w.id, B.projectChatEpoch, Ws]), f.useEffect(() => {
    const o = new Set(ye.current.keys());
    u.setActivePendingMessageIds(o), u.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: o,
      staleThresholdMs: 15 * 6e4
    });
  }, [u, B.project.id, B.projectLoadEpoch]);
  const En = Ce.length > 0;
  f.useEffect(() => {
    u.setTeamLiveStatus([]);
    const o = e?.getTeamLiveStatus;
    if (!(!o || !En))
      return yi(async (r) => {
        const g = u.getSnapshot().projectLoadEpoch, I = os.current, S = await o({ projectId: w.id });
        if (r() && !S.stale && I === os.current && u.isCurrentProject(w.id, g)) {
          u.setTeamLiveStatus(S.members);
          const x = new Set(S.members.filter((_) => _.state === "idle").map((_) => _.botId)), R = new Set(S.members.filter((_) => _.state === "working" && _.activeChatId).map((_) => _.activeChatId)), N = new Set(ye.current.keys());
          u.setActivePendingMessageIds(N), u.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: N,
            idleBotIds: x,
            activeWorkingChatIds: R
          });
        }
      }, 2e3);
  }, [e, u, w.id, B.projectChatEpoch, En, Ws]), f.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const o = e.pollRoomReplies, r = ye.current;
    let g = !1, I = !1, S, x = 1 / 0;
    const R = () => !g && u.isCurrentChatSession(w.id, B.projectChatEpoch), N = async (ie, V, ne = !1, X) => {
      if (!R() || X !== void 0 && Xe.current !== X)
        return;
      const { turnTag: Ie, botName: fe } = ie.target, se = V.status === "working";
      if (V.interimText?.trim() && (ie.interimText = V.interimText), V.status === "failed") {
        if (!ne && !Iu.test(V.error ?? "") && ++ie.failures < 3) return;
        ie.blocked = !0;
      } else
        ie.failures = 0, se && (ie.expiresAt = Math.min(ie.maxWallClockAt, Date.now() + Us));
      const He = V.activitySteps?.length ? V.activitySteps : void 0, ke = He?.map((Ee) => Ee.kind === "tool" && Ee.state === "running").lastIndexOf(!0) ?? -1, us = V.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : ke >= 0 ? `正在运行：${He?.[ke]?.label}（第 ${ke + 1} 步）` : `正在思考下一步…${He?.length ? `（已记录 ${He.length} 步）` : ""}`, yt = `msg_orca_${Ie}`, js = {
        recordHistory: !1,
        content: se ? ie.interimText : V.status === "done" ? V.replyText || `「${fe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ie.interimText, `无法获取「${fe}」的回复：${V.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...He ? { activitySteps: He } : {},
          thinkingSummary: se ? us : void 0,
          agentStatusDetail: V.agentStatusDetail ?? (se ? "thinking" : V.status),
          completedAtMs: se ? void 0 : Date.now()
        },
        toolCalls: V.toolCalls.length ? V.toolCalls.map(({ name: Ee, state: Et }, wt) => ({
          callId: `${Ie}_${wt}`,
          toolName: Ee,
          argsPreview: "",
          outputSummary: Et,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Et) ? "failed" : /done|success|complete|finish/i.test(Et) ? "succeeded" : se ? "running" : "interrupted"
        })) : void 0
      };
      if (V.status === "done") {
        const Ee = u.getCollaborationRoom().messages.find((Hc) => Hc.messageId === yt), Et = Ee ? void 0 : u.findConvergedCollaborationMessage(yt, Ie), wt = Ee ?? Et, Uc = Et && !V.replyText?.trim() ? Et.content : js.content ?? wt?.content, Jn = wt?.turnTrace ?? { turnId: Ie, state: "done", toolCalls: [] };
        (!wt || !!Ee && !Ee?.turnTrace || await u.receiveChatActionReply({
          ...wt,
          messageId: yt,
          content: Uc ?? wt.content,
          turnTrace: {
            ...Jn,
            ...js.trace,
            turnId: Ie,
            state: "done",
            toolCalls: js.toolCalls ?? Jn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (X === void 0 || Xe.current === X) && r.delete(yt);
      } else if (u.getCollaborationRoom().messages.some((Ee) => Ee.messageId === yt))
        u.updateCollaborationMessageTurnState(yt, se ? "working" : "blocked", js);
      else {
        const Ee = u.findConvergedCollaborationMessage(yt, Ie);
        Ee && Ee.turnTrace?.state !== "working" && r.delete(yt);
      }
    }, _ = (ie) => {
      if (!R() || I || ![...r.values()].some((ne) => !ne.blocked)) return;
      const V = Date.now() + ie;
      V >= x || (clearTimeout(S), x = V, S = setTimeout(() => {
        x = 1 / 0, G();
      }, ie));
    }, G = async () => {
      if (!(I || !R())) {
        I = !0;
        try {
          const ie = [...r.values()].filter((ne) => ne.blocked ? !1 : Date.now() < ne.expiresAt ? !0 : (N(ne, { ...ne.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), V = (ne) => r.has(`msg_orca_${ne.turnTag}`);
          for (let ne = 0; ne < ie.length && R(); ne += 5) {
            const X = ie.slice(ne, ne + 5).filter(({ target: se }) => V(se));
            if (!X.length) continue;
            const Ie = Xe.current, fe = await o.call(e, { targets: X.map(({ target: se }) => se) }).catch((se) => ({
              ok: !1,
              error: se instanceof Error ? se.message : String(se)
            }));
            if (!R() || Xe.current !== Ie) return;
            for (const se of X) {
              if (!V(se.target) || Xe.current !== Ie) continue;
              const He = fe.ok ? fe.replies.find((ke) => ke.requestId === se.target.requestId && ke.botId === se.target.botId) : void 0;
              await N(
                se,
                He ?? {
                  ...se.target,
                  status: "failed",
                  toolCalls: [],
                  error: fe.ok ? "Orca 未返回对应回执。" : fe.error
                },
                !fe.ok && "stale" in fe && fe.stale,
                Ie
              );
            }
            if (fe.ok && R() && Xe.current === Ie && (fe.relayStatus && Ms(fe.relayStatus), fe.relayedTargets?.length)) {
              const se = Date.now(), He = [];
              for (const ke of fe.relayedTargets) {
                const us = `msg_orca_${ke.turnTag}`;
                r.has(us) || (r.set(us, {
                  target: ke,
                  expiresAt: se + Us,
                  maxWallClockAt: se + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), He.push({
                  messageId: us,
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
              He.length > 0 && (u.appendCollaborationMessages(He, ge, !1), _(500));
            }
          }
        } finally {
          I = !1, _(1e3);
        }
      }
    };
    return Rs.current = _, _(500), () => {
      g = !0, clearTimeout(S), Rs.current = () => {
      };
    };
  }, [e, w.id, B.projectChatEpoch, u]);
  const Qa = f.useMemo(
    () => El({
      roomMode: Ce.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ae?.runtimeReachable,
      linkedBotCount: Ce.length
    }),
    [Ce.length, Ae?.runtimeReachable]
  );
  f.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ue,
      activeProjectRevision: w.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Be,
      linkedStudioBots: Ce.map((o) => o.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: _t.map((o) => o.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ue,
    w.revision,
    s,
    Be,
    Ce,
    w.permissionMode,
    _t
  ]);
  const At = () => {
    if (e?.discoverStudioBots) {
      vt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ue
      }).then((o) => {
        $t.current = o.groupBindingSignature;
        const r = Array.isArray(o?.discoveredBots) ? o.discoveredBots : [];
        xt(o), xs(r), hn(o?.probeDurationMs), u.syncDiscoveredStudioBots(r), Le(
          `已完成三信号探测（${Math.round(o?.probeDurationMs ?? 0)}ms）：已绑定 ${o?.linkedCount ?? 0}，可加入 ${o?.capableUnboundCount ?? 0}，无关已折叠 ${o?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        vt(!1);
      });
      return;
    }
    ko();
  }, Io = (o) => {
    o.mcpInstallStatuses && ys((r) => {
      const g = new Set(r);
      for (const I of o.mcpInstallStatuses)
        I.status === "failed" ? g.add(I.botId) : g.delete(I.botId);
      return g;
    });
  }, Ja = async (o, r = "local") => {
    if (!Vs.current.has(o)) {
      if (!e?.ensureBotVideoStudioMcp) {
        wn(o, "bind", !0);
        return;
      }
      Vs.current.add(o);
      try {
        const g = await e.ensureBotVideoStudioMcp({
          botId: o,
          environmentId: r
        });
        ys((I) => {
          const S = new Set(I);
          return g.ok && g.hasVideoStudioMcp ? S.delete(o) : S.add(o), S;
        }), Ve(g.ok ? "success" : "error"), Le(g.messageZh), g.ok && At();
      } catch (g) {
        ys((I) => {
          const S = new Set(I);
          return S.add(o), S;
        }), Ve("error"), Le(g instanceof Error ? g.message : "重装 MCP 失败");
      } finally {
        Vs.current.delete(o);
      }
    }
  }, wn = (o, r, g) => {
    const S = ge.find((R) => R.botId === o)?.displayName ?? o, x = r === "bind" ? g ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: o,
        displayName: S,
        projectPath: ue,
        action: r,
        attachVideoStudioMcp: x
      }).then((R) => {
        Pt(null), Ve(R.ok ? "success" : "error"), Le(R.messageZh), r === "bind" && x && ys((N) => {
          const _ = new Set(N);
          return R.mcpAttached ? _.delete(o) : _.add(o), _;
        }), R.ok && At();
      });
      return;
    }
    xs(
      (R) => R.map((N) => {
        if (N.botId !== o) return N;
        const _ = r === "bind", G = _ && (N.signals.hasVideoStudioMcp || !!g);
        return {
          ...N,
          linkState: _ ? G ? "linked_ready" : "needs_mcp_setup" : N.signals.hasVideoStudioMcp || N.signals.installedOvsSkills.length > 0 || N.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...N.signals,
            hasVideoStudioMcp: G,
            explicitProjectBinding: _
          }
        };
      })
    ), Pt(null), Ve("success"), Le(
      r === "bind" ? `已将「${S}」加入当前工程协作绑定。` : `已将「${S}」移出当前工程协作绑定。`
    );
  }, jn = () => {
    const o = ge.filter(
      (x) => x.origin === "orca_real_bot"
    );
    if (o.length === 0) return [];
    const r = o.filter((x) => x.linkState !== "unrelated_hidden"), g = o.filter((x) => x.linkState === "unrelated_hidden"), I = (x) => ({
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
    }), S = [];
    return r.length > 0 && S.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: gt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), g.length > 0 && S.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: gt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(I)
    }), S;
  }, On = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      en(!0), Je(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(gt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([o, r]) => {
        zs(o), Yo(
          r.length > 0 ? r : jn()
        );
      }).catch((o) => {
        Je(
          o instanceof Error ? o.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        en(!1);
      });
      return;
    }
    b || Yo(jn());
  }, Co = (o) => {
    Qi(o), Je(null), Qe(null), Jo(!0), On();
  }, Xa = (o) => {
    if (Je(null), e?.importOrcaGroupToProject) {
      Nt(!0), e.importOrcaGroupToProject({
        ...o,
        projectPath: ue
      }).then((_) => {
        Io(_), Cs(_), Ys(_.groupName), it("success"), Qe(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), At();
      }).catch((_) => {
        Je(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        Nt(!1);
      });
      return;
    }
    const r = Xo.find((_) => _.groupId === o.groupId), g = [
      ...r?.members ?? [],
      ...ge.filter((_) => _.origin === "orca_real_bot").map((_) => ({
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
    ], I = new Map(g.map((_) => [_.botId, _])), S = o.memberBotIds && o.memberBotIds.length > 0 ? o.memberBotIds.map((_) => I.get(_)).filter((_) => !!_) : r?.members ?? [];
    if (S.length === 0) {
      Je("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const x = S.find((_) => _.botId === o.defaultResponderBotId) ?? S[0], R = o.groupName ?? r?.name ?? "Orca 协作群", N = S.map((_) => _.displayName);
    Ys(R), x && u.setDefaultResponderBotId(x.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: S.map((_) => _.botId)
    }), Cs({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: gt,
      groupName: R,
      linkedBotIds: S.map((_) => _.botId),
      defaultResponderBotId: x?.botId ?? null,
      memberStatuses: S.map((_, G) => ({
        roleKey: `group-member-${G + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === x?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...gt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: si(
          R,
          N,
          ue
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${S.length} 位成员：${N.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    }), it("success"), Qe(
      `已接入团队「${R}」（共 ${S.length} 位成员：${N.join("、")}），默认负责人已设为「${x?.displayName ?? "默认负责人"}」。`
    );
  }, Dn = async (o) => {
    Io(o), Cs(o), zs(o.modeUsed), Ys(o.groupName);
    const r = o.linkedBotIds.length, g = o.memberStatuses.length > 0 && r === o.memberStatuses.length;
    if (o.cardPoppedInOrca === !0 || g) {
      Js(!1), it("success"), Qe(
        o.messageZh ?? `团队「${o.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), o.linkedBotIds.length > 0 && At();
      return;
    }
    const I = o.botPromptText ?? o.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await Bt(I) : !1) ? (Js(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (it("info"), Qe(
      o.targetHintZh ?? o.messageZh ?? Ns
    )) : (it("warning"), Qe(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (it("info"), Qe(
      o.targetHintZh ?? o.messageZh ?? Ns
    ))) : (Js(!0), it("warning"), Qe(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), o.linkedBotIds.length > 0 && At();
  }, Ya = (o) => {
    if (Je(null), e?.provisionTeamFromTemplate) {
      Nt(!0), e.provisionTeamFromTemplate({
        ...o,
        projectPath: ue
      }).then((G) => Dn(G)).catch((G) => {
        Je(
          G instanceof Error ? G.message : "生成建队指令失败"
        );
      }).finally(() => {
        Nt(!1);
      });
      return;
    }
    const r = Ol(o.templateId);
    if (!r) return;
    const g = o.selectedRoleKeys && o.selectedRoleKeys.length > 0 ? r.members.filter((G) => o.selectedRoleKeys.includes(G.roleKey)) : r.members, I = o.groupName?.trim() || r.defaultGroupName, S = g.map((G, ie) => {
      const V = o.memberNameOverrides?.[G.roleKey]?.trim() || G.defaultName;
      return {
        roleKey: G.roleKey,
        requestedName: V,
        displayName: V,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: o.defaultLeadRoleKey ? G.roleKey === o.defaultLeadRoleKey : ie === 0,
        hasVideoStudioMcp: !1
      };
    }), x = g.map((G, ie) => ({
      name: o.memberNameOverrides?.[G.roleKey]?.trim() || G.defaultName,
      purpose: G.purposeOneLine,
      isDefaultLead: o.defaultLeadRoleKey ? G.roleKey === o.defaultLeadRoleKey : ie === 0
    })), R = Dl({
      groupName: I,
      members: x,
      ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
    }), N = x.map(
      (G) => Nl({
        name: G.name,
        purpose: G.purpose,
        ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Ns,
      offerCommands: N,
      modeUsed: gt,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: S,
      ...gt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: si(
          I,
          S.map((G) => G.displayName),
          ue
        )
      } : {},
      messageZh: Ns
    };
    Dn(_);
  }, er = (o) => {
    if (Je(null), e?.refreshTemplateProvisioningStatus) {
      Nt(!0), e.refreshTemplateProvisioningStatus({
        ...o,
        projectPath: ue
      }).then((r) => {
        Io(r), Cs(r), zs(r.modeUsed);
        const g = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        it(g > 0 ? "success" : "info"), Qe(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && At();
      }).catch((r) => {
        Je(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Nt(!1);
      });
      return;
    }
    it("info"), Qe(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, tr = (o, r) => {
    const g = async (I) => {
      if (!I.ok) {
        Pt(I.botPromptText || null), Ve("error"), Le(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Xs(!1), Pt(null), Ve("success"), Le(I.messageZh);
        return;
      }
      if (Pt(I.botPromptText), !await Bt(I.botPromptText)) {
        Xs(!0), Ve("warning"), Le(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Xs(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ve("warning"), Le(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${o}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ve("info"), Le(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: o, purpose: r }).then((I) => g(I)).catch((I) => {
        Pt(null), Ve("error"), Le(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = wl({ name: o, purpose: r }), S = jl(o);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: S,
        messageZh: S
      });
    } catch (I) {
      Pt(null), Ve("error"), Le(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Nn = (o) => {
    u.setDefaultResponderBotId(o, {
      roomMode: Ce.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Ce.map((g) => g.botId)
    }), xs(
      (g) => g.map((I) => ({ ...I, isDefaultLead: I.botId === o }))
    );
    const r = ge.find((g) => g.botId === o);
    Y(
      `已将「${r?.displayName ?? o}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, So = async (o) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: ue ?? w.orcaConnection?.boundProjectPath ?? null,
          ...o
        })).messageZh;
      else if (e?.openOrcaApp) {
        const g = await e.openOrcaApp();
        r = g.ok ? "已打开 Orca 桌面端。" : g.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (g) {
      r = `无法打开 Orca：${g instanceof Error ? g.message : String(g)}`;
    }
    return da(r), r;
  }, $n = (o, r) => {
    if (!Ts || Go(o) || r && r.length > 0) return !1;
    const g = [
      ...ge,
      ...Dt(Be)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((S) => !!S).map((S) => S.trim().replace(/^@/, "").toLowerCase())
    );
    return Ll(o, g).length === 0;
  }, Ln = U === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", cs = async (o, r) => {
    if ($n(r.content, r.explicitMentions)) {
      ce(Ln);
      return;
    }
    const g = ye.current, I = () => ye.current === g && u.isCurrentChatSession(w.id, B.projectChatEpoch);
    if (!I()) return;
    an(({ [o]: x, ...R }) => R);
    let S;
    try {
      const x = Date.now(), R = w.tracks.flatMap((G) => G.clips), N = r.rotateOnModelChange ?? fa, _ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: s,
        requireOrca: !0,
        ...Ze && !r.environmentId ? { environmentId: Ze } : {},
        ...Wt && !N && !r.preferredSessionId && ut ? {
          preferredSessionId: Wt,
          preferredSessionBotId: ut
        } : {},
        ...at && !r.agentId ? { agentId: at } : {},
        ...Tt && !r.modelId ? { modelId: Tt } : {},
        ...ns && !r.effort ? { effort: ns } : {},
        ...N ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((G, ie) => Math.max(
            G,
            ts(ie.timelineStart) + ts(ie.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Ts ? void 0 : Be ?? void 0,
          liveProject: w
        }
      });
      if (!I()) return;
      if (N && _?.ok && Ut(!1), _?.dispatchedTargets?.length) {
        const G = Date.now();
        Ps((X) => {
          const Ie = { ...X };
          for (const fe of _.dispatchedTargets)
            fe.botId && fe.chatId && (Ie[fe.botId] = fe.chatId);
          return Ie;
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
            startedAtMs: x,
            orcaChatEnvironment: X.environment
          },
          createdAtIso: new Date(x).toISOString()
        })), ge, !1);
        const ie = u.getCollaborationRoom().messages, V = [];
        let ne = !1;
        for (const X of _.dispatchedTargets) {
          const Ie = `msg_orca_${X.turnTag}`;
          if (ie.some(
            (se) => se.messageId === Ie && se.turnTrace?.state === "working"
          ))
            g.set(Ie, {
              target: X,
              expiresAt: G + Us,
              maxWallClockAt: G + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), ne = !0;
          else {
            const se = u.findConvergedCollaborationMessage(Ie, X.turnTag);
            se && V.push(se);
          }
        }
        ne && (u.setActivePendingMessageIds(new Set(ye.current.keys())), Rs.current(500));
        for (const X of V)
          if (await Ii(u, X, e, qt), !I()) return;
      }
      _?.failedTargets?.length ? S = {
        error: _.error || _.messageZh,
        errorCode: _.errorCode,
        recoverableActions: _.recoverableActions,
        botIds: _.failedTargets.map(({ botId: G }) => G)
      } : !_?.ok || !_.messageId ? S = {
        error: _?.error ?? _?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: _?.errorCode,
        recoverableActions: _?.recoverableActions
      } : _.dispatchedTargets?.length || (S = { messageId: _.messageId });
    } catch (x) {
      S = { error: x instanceof Error ? x.message : String(x), botIds: r.explicitMentions };
    }
    if (S && I()) {
      const x = S;
      an((R) => ({ ...R, [o]: x }));
    }
  }, sr = async () => {
    Xe.current += 1;
    const o = Xe.current;
    for (const [r] of ye.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (ye.current.clear(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Ms(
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
        projectId: w.id,
        ...ao?.activeChainId ? { rootUserMessageId: ao.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Xe.current === o && u.isCurrentChatSession(w.id, B.projectChatEpoch) && Ms(r.relayStatus);
    }
    Y("已停止团队协作，后续接力已取消。");
  }, Fn = f.useRef(/* @__PURE__ */ new Set()), Un = w.name && w.name.trim() && w.name.trim() !== "未命名工程" ? w.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ls = async (o) => {
    ce(null);
    const r = Go(o.content);
    if (r === "/handoff-orca") {
      await So();
      return;
    }
    if ($n(o.content)) {
      ce(Ln);
      return;
    }
    const g = `${w.id}:${B.projectChatEpoch}`, I = w.tracks.every((N) => N.clips.length === 0), S = yo.messages.length > 0;
    let x = o.content;
    if (!Hs(r) && I && !S && !Fn.current.has(g) && (Fn.current.add(g), e?.manageAestheticSim))
      try {
        const N = await e.manageAestheticSim({
          action: "query",
          scopeTag: Un,
          limit: 5
        });
        if (!u.isCurrentChatSession(w.id, B.projectChatEpoch))
          return;
        if (N.ok && N.rules.length > 0) {
          const _ = td(N.rules);
          _ && !x.includes("[OVS-Aesthetic-SIM]") && (x = `${_}

${x}`);
        }
      } catch {
      }
    if (!Hs(r) && Ce.length > 0) {
      const N = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: N,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: o.content.trim() || "（已附加素材文件）",
        attachments: o.attachments ? [...o.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: s,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ge, !1), await cs(N, { ...o, content: x });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: o.content,
        attachments: o.attachments,
        sourceCarrier: s
      },
      Dt(Be)
    );
    if (!R.ok) {
      ce(R.messageZh);
      return;
    }
    Hs(r) && Y(R.summaryZh), R.linkedPatchId && rt(R.linkedPatchId);
  }, ko = () => {
    if (!e?.probeOrcaHost) {
      xt(Lo);
      return;
    }
    vt(!0), e.probeOrcaHost().then((o) => {
      xt(o), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: o.runtimeReachable
      });
    }).finally(() => {
      vt(!1);
    });
  }, Hn = () => {
    e?.openOrcaApp && e.openOrcaApp().then((o) => {
      o.ok && ko();
    });
  }, Po = async () => {
    const o = ue ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      u.setActivePendingMessageIds(new Set(ye.current.keys()));
      const r = u.sanitizeProjectForSave(u.getSnapshot().project), g = await e.bindAndWatchProjectFile(
        r,
        o
      );
      return g.ok && g.filePath ? (ct(g.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: g.filePath,
        liveSyncPhase: "watching"
      }), dt(`已绑定 Live Sync：${g.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(g.filePath).then((I) => {
        u.setGitHubBinding(I);
      }).catch(() => {
      }), g.filePath) : null;
    }
    return o;
  }, or = async () => {
    Zt(!0), ze(null);
    try {
      const o = await Po();
      if (!o)
        return ze(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = o.split(/[/\\]/).pop() ?? o;
      return ze(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), o;
    } catch (o) {
      return ze(Yt(o)), null;
    } finally {
      Zt(!1);
    }
  }, To = () => {
    e?.openProjectFile && e.openProjectFile().then((o) => {
      o && (_e(!1), Ue(void 0), u.applyExternalProjectDocument(o.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: o.filePath, liveSyncPhase: "watching" }), et.current = o.filePath, ct(o.filePath), dt(`已打开：${o.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(ye.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(o.filePath).then((r) => {
        u.setGitHubBinding(r);
      }).catch(() => {
      }));
    });
  }, nr = () => {
    e?.listLocalProjects && (D(!0), e.listLocalProjects().then((o) => bs(o)).catch(() => {
    }).finally(() => D(!1)));
  }, ir = (o) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(o).then((r) => {
      r && (_e(!1), Ue(void 0), Fe(!1), u.applyExternalProjectDocument(r.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), et.current = r.filePath, ct(r.filePath), dt(`已打开：${r.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(ye.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }));
    });
  }, ar = () => {
    e?.newProject && e.newProject().then((o) => {
      _e(!1), Ue(void 0), Kt({ scopeKey: ft.current, urls: {} }), Fe(!1), Y(null), ce(null), et.current = o.orcaConnection?.boundProjectPath ?? null, ct(o.orcaConnection?.boundProjectPath ?? null), dt("已新建工程"), u.applyExternalProjectDocument(o);
    }).catch((o) => {
      dt(o instanceof Error ? o.message : String(o));
    });
  }, rr = () => {
    !e?.importProjectAsTimelineDialog || Te || (Ke(!0), e.importProjectAsTimelineDialog().then((o) => {
      if (!o) return;
      _e(!1), Ue(void 0), u.importProjectAsTimeline(o.project) && Y(`已将「${o.project.name}」导入为新时间轴。`);
    }).catch((o) => {
      ce(o instanceof Error ? o.message : "导入工程时间轴失败。");
    }).finally(() => {
      Ke(!1);
    }));
  }, Gn = () => {
    const o = u.getSnapshot().project, r = Uo(o), g = ht(o);
    return r.find((I) => I.id === g)?.name ?? "主时间轴";
  }, qt = async () => {
    if (!q || !e?.createGitCheckpoint) return;
    const o = et.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!o || e.isAutomaticLiveProjectPath?.(o)))
      try {
        const r = u.sanitizeProjectForSave(u.getSnapshot().project);
        await e.saveProjectFile?.(r, o, !1);
        const g = await e.createGitCheckpoint({
          projectFilePath: o,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${Gn()}）`
        });
        g.binding && u.setGitHubBinding(g.binding), xe && ws();
      } catch {
      }
  }, ws = () => {
    const o = et.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, r = o && !e?.isAutomaticLiveProjectPath?.(o) ? o : null;
    r && e?.inspectGitHubBinding && e.inspectGitHubBinding(r).then((g) => u.setGitHubBinding(g)).catch(() => {
    }), e?.listGitHubAccountRepos && (Q(!0), e.listGitHubAccountRepos().then((g) => K(g)).catch(() => {
    }).finally(() => Q(!1))), r && e?.listGitVersionHistory && (oe(!0), e.listGitVersionHistory({ projectFilePath: r, limit: 20 }).then((g) => te(g)).catch(() => {
    }).finally(() => oe(!1)));
  }, cr = (o) => {
    const r = et.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, g = r && !e?.isAutomaticLiveProjectPath?.(r) ? r : null;
    !g || !e?.rollbackGitVersion || (Zt(!0), ze(null), e.rollbackGitVersion({ projectFilePath: g, targetSha: o }).then((I) => {
      I.ok && I.restoredProject ? (_e(!1), Ue(void 0), u.applyExternalProjectDocument(I.restoredProject), I.binding && u.setGitHubBinding(I.binding), ze(I.message), ws()) : (I.binding && u.setGitHubBinding(I.binding), ze(Yt(I.message, I.code)));
    }).catch((I) => {
      ze(Yt(I));
    }).finally(() => {
      Zt(!1);
    }));
  }, Mo = (o = !1) => {
    if (!e?.saveProjectFile) return;
    u.setActivePendingMessageIds(new Set(ye.current.keys()));
    const r = u.sanitizeProjectForSave(u.getSnapshot().project);
    e.saveProjectFile(r, ue, o).then((g) => {
      g.ok && g.filePath && (g.filePath !== ue && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: g.filePath, liveSyncPhase: "watching" }), ct(g.filePath), dt(`已保存：${g.filePath.split(/[/\\]/).pop()}`));
    });
  }, lr = (o) => {
    Sn(!0), ce(null), u.runFourBotDemoPipeline({ templateId: o }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: We["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: s,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([I], ge), Y(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && rt(r.patchIds[0]);
    }).finally(() => {
      Sn(!1);
    });
  }, dr = (o, r) => {
    Zt(!0), ze(null), yu({
      action: o,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: ue,
      bindProject: Po
    }).then((g) => {
      ze(g.statusMessage), ws();
    }).catch((g) => {
      ze(Yt(g));
    }).finally(() => {
      Zt(!1);
    });
  }, Kn = (o) => {
    ce(null), qt().then(() => {
      const r = u.acceptBotPatch(o);
      if (!r.ok) {
        ce(r.error ?? "采纳提案失败");
        return;
      }
      Mt === o && rt(null), Y("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, ds = async (o, r, g) => {
    if (!nt.current.has(o.decisionId)) {
      if (ce(null), o.providerBudgetRequest) {
        const I = o.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const S = e?.rejectUniversalProviderBudget;
          nt.current.add(o.decisionId), Is(new Set(nt.current));
          try {
            S && await Promise.resolve(S({ decisionId: o.decisionId })).catch(
              () => {
              }
            );
          } finally {
            nt.current.delete(o.decisionId), Is(new Set(nt.current)), u.removePendingNeedsMeCard(o.decisionId), Y(
              U === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const S = r.payload?.maxBudgetCeilingUsd, x = typeof S == "number" && Number.isFinite(S) && S > 0 ? S : I.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ce(
              U === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          nt.current.add(o.decisionId), Is(new Set(nt.current));
          try {
            const R = await e.approveUniversalProviderBudget({
              projectId: I.projectId,
              providerId: I.providerId,
              modelId: I.modelId,
              inputSha256: I.inputSha256,
              maxBudgetCeilingUsd: x,
              decisionId: o.decisionId
            });
            if (!R.ok) {
              ce(R.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(o.decisionId), Y(
              U === "zh-CN" ? `已授权 ${I.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${I.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const N = Ce.find((G) => G.botId === Be) ?? Ce[0], _ = Ts && N ? `@${N.displayName} ` : "";
            ls({
              content: `${_}已批准 ${I.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            ce(
              R instanceof Error ? R.message : U === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            nt.current.delete(o.decisionId), Is(new Set(nt.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && o.conflictId) {
        const I = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, S = u.resolveConflict({
          conflictId: o.conflictId,
          executionMode: "manual_apply",
          expectedRevision: u.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: I
        });
        S.ok ? (Rt(null), Y(
          `已采纳冲突方案（${S.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ce(S.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (I) {
          if (r.actionType === "cancel")
            u.rejectTimelineEditProposal(I), Y("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            await qt();
            const x = u.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: o.decisionId
            });
            x.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(x.messageZh);
          } else {
            await qt();
            const x = u.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            x.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(x.messageZh);
          }
          return;
        }
        const S = u.getSnapshot().activeExecutionPlan;
        if (S && (!o.planId || S.planId === o.planId)) {
          const x = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = u.approveExecutionPlan({
            plan: S,
            action: r.actionType,
            ...g ? { stepOverrides: g } : {},
            ...x !== void 0 ? { raisedRunCostCapUsd: x } : {}
          });
          if (!R.ok) {
            ce(R.messageZh);
            return;
          }
          if (R.cancelled) {
            Y(R.messageZh);
            return;
          }
          Ga();
          return;
        }
        if (r.payload?.redoBots) {
          u.dismissNeedsMeCard(o.decisionId), Y("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(o.decisionId), Y("已按你的选择处理待决策项。");
      }
    }
  }, Vn = (o, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const S = o.options.find((x) => x.actionType === "downgrade_local");
      if (S) {
        ds(o, S);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const S = o.options.find((x) => x.actionType === "cancel");
      if (S) {
        ds(o, S);
        return;
      }
    }
    const I = o.options.find((S) => S.recommended) ?? o.options[0];
    I && (ds(o, I), Y(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Zn = (o) => {
    const r = u.rollbackConflictResolution({
      auditId: o,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      ce(r.messageZh);
      return;
    }
    ce(null), Y(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ur = async (o, r) => {
    let g = r?.overlayAssets;
    if (o === "local-render" && !g && e?.captureOverlayAssets) {
      const S = u.getSnapshot().project, x = u.exportProvider.createDefaultLocalRenderSpec(S, r?.localRender);
      g = await e.captureOverlayAssets(S, x, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(o, { ...r, overlayAssets: g });
    const I = u.getSnapshot().lastExportPreview;
    if (e && I) {
      const S = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: o === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...S ? { bytes: S.encode(I.content) } : {}
      });
    }
  }, Bt = async (o) => {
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
  }, pr = f.useCallback((o) => u.renameProject(o), [u]), hr = f.useCallback(() => {
    De(!1), we(!1), be(!1), Re((o) => !o);
  }, []), mr = f.useCallback(() => {
    De(!1), we(!1), be(!1), Pe((o) => !o);
  }, []), gr = J(() => {
    Re(!1), Pe(!1), De(!1), we(!1), be((o) => {
      const r = !o;
      return r && nr(), r;
    });
  }), zn = f.useCallback(() => Fe((o) => !o), []), fr = f.useCallback(() => {
    De(!1), be(!1), we((o) => !o);
  }, []), vr = f.useCallback(() => {
    mn("otio"), co(!0);
  }, []), br = f.useCallback(
    () => le((o) => o === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), yr = f.useCallback(() => {
    Re(!1), Pe(!1), we(!1), be(!1), De((o) => !o);
  }, []), Ir = f.useCallback((o) => u.canUndoChatActions(o), [u]), Cr = f.useCallback((o) => {
    u.undoChatActions(o);
  }, [u]), Sr = J((o) => {
    qt().then(
      () => u.adoptChatActions(o, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), kr = J((o, r, g) => {
    u.confirmChatMedia(
      o,
      r,
      g,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Pr = J((o, r) => {
    u.confirmAllChatMedia(
      o,
      r,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Tr = f.useCallback((o) => {
    ha(o), Lt(null), Ft(null);
  }, []), Mr = J((o) => {
    no(o), Lt(null), Ft(null), Wt && Ut(!0);
  }), Rr = J((o, r) => {
    Lt(o), r && Ft(r), Wt && Ut(!0);
  }), xr = J((o) => {
    Ft(o), Wt && Ut(!0);
  }), _r = J(() => {
    const o = Be ?? Ce[0]?.botId;
    !o || !e?.listMemberSessions || (ln(!0), e.listMemberSessions({ environmentId: Ze, memberId: o }).then((r) => ks(r)).catch(() => ks([])).finally(() => ln(!1)));
  }), Ar = J((o) => {
    ut && Ps((r) => ({
      ...r,
      [ut]: o
    })), Ut(!1);
  }), Br = J(() => {
    const o = ut;
    !o || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Ze,
      memberId: o,
      ...at ? { agentId: at } : {},
      ...Tt ? { modelId: Tt } : {},
      ...ns ? { effort: ns } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((r) => {
      r.ok ? (Ps((g) => ({
        ...g,
        [o]: r.session.sessionId
      })), ks((g) => [r.session, ...g]), Ut(!1), Y(`已为成员开启新对话：${r.session.title}`)) : ce(r.error);
    });
  }), Er = J((o, r) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Ze,
      sessionId: o,
      title: r
    }).then((g) => {
      g.ok && ks(
        (I) => I.map((S) => S.sessionId === o ? { ...S, title: g.title } : S)
      );
    });
  }), wr = f.useCallback((o) => Ia(o), []), jr = J((o) => {
    ls({ ...o, deliveryMode: "steer_now" });
  }), Or = J(async (o) => {
    if (!e?.resolveRuntimeApproval) return;
    const r = await e.resolveRuntimeApproval(o);
    return Y(r.messageZh), r;
  }), Dr = J((o, r) => {
    const g = eo[o.messageId], I = g && "error" in g ? g.botIds : void 0;
    if (r.kind === "cold_launch")
      Ps((S) => {
        const x = { ...S };
        for (const R of I ?? (ut ? [ut] : []))
          delete x[R];
        return x;
      }), cs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: I,
        rotateOnModelChange: !0
      });
    else if (r.kind === "switch_fallback_model") {
      const S = oo.find((R) => R.modelId !== Tt) ?? oo[0], x = to.find((R) => R.agentId !== at) ?? to[0];
      S && Lt(S.modelId), x && no(x.agentId), cs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: I,
        agentId: r.agentId ?? x?.agentId,
        modelId: r.modelId ?? S?.modelId,
        rotateOnModelChange: !0
      });
    } else
      cs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: I
      });
  }), Nr = J((o, r) => {
    un(o ?? Be ?? null), dn(r ?? "soul"), io(!0);
  }), $r = J(Nn), Lr = f.useCallback(() => mt(!0), []), Fr = J(() => Co("import-group")), Ur = J(() => Co("create-template")), Hr = J(So), Gr = f.useCallback(
    (o) => !!ye.current.get(o)?.blocked,
    []
  ), Kr = J((o) => {
    const r = ye.current.get(o);
    if (!r?.blocked) return;
    r.blocked = !1, r.failures = 0;
    const g = Date.now();
    r.expiresAt = g + Us, r.maxWallClockAt = Math.max(r.maxWallClockAt, g + 30 * 6e4), u.updateCollaborationMessageTurnState(o, "working", {
      recordHistory: !1,
      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Rs.current(0);
  }), Vr = J((o) => {
    const r = eo[o.messageId];
    r && "error" in r && cs(o.messageId, {
      content: o.content,
      attachments: o.attachments,
      explicitMentions: r.botIds
    });
  }), Zr = J(ls), zr = f.useCallback((o) => {
    const r = ye.current.delete(o);
    u.setActivePendingMessageIds(new Set(ye.current.keys())), u.updateCollaborationMessageTurnState(o, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), Y(
      r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [u]), Wr = f.useCallback((o) => {
    Ta((r) => [...r, o]), Y(`已加入追问队列：${o}`);
  }, []), qr = J(lr), Qr = J((o) => {
    ls({ content: o });
  }), Jr = J(
    async ({ videoPath: o, contactSheetPngPath: r }) => !o || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: o,
      ...r ? { outputPngPath: r } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), Xr = J(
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
      }), !r.ok) || await ls({
        content: `[品味纠偏] ${o.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), r;
    }
  ), Yr = f.useCallback(() => {
    mn("local-render"), co(!0);
  }, []), ec = J(Kn), tc = f.useCallback((o) => {
    u.retryBotPatch(o);
  }, [u]), sc = J((o) => {
    u.rejectBotPatch(o), Mt === o && rt(null);
  }), oc = J((o) => {
    Rt(null), Ye && Mt === o ? Fe(!1) : (rt(o), Fe(!0));
  }), nc = f.useCallback((o, r) => {
    u.promoteTake(o, r);
  }, [u]), ic = J((o) => {
    u.setExecutionPermissionMode(o, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), Y({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[o]);
  }), ac = J((o, r) => {
    const g = w.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(g, r);
    u.updateBudgetGuard({
      runCostCapUsd: o,
      projectCostCapUsd: r,
      cycleCostCapUsd: I
    }), Y(
      `已更新预算护栏：单次上限 $${o.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
    );
  }), rc = f.useCallback(() => {
    ce(null);
    const o = u.runDemoCostApprovalScenario();
    Y(
      `已完成增量内容指纹对比（${o.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${o.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [u]), cc = f.useCallback(() => {
    ce(null);
    const o = u.runDemoMultiBotConflictScenario();
    Y(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${o.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [u]), lc = f.useCallback(() => {
    ce(null), u.runDemoBudgetCapCircuitBreakerScenario().then((o) => {
      o && Y(o.messageZh);
    });
  }, [u]), dc = J(ds), uc = J(Vn), pc = J((o, r) => {
    Ye && is?.candidateId === o ? (Fe(!1), Rt(null)) : (rt(null), Rt({ candidateId: o, patch: r }), Fe(!0));
  }), hc = f.useCallback((o) => {
    u.updateAutoApprovePolicy({
      mode: o ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: o ? ["director-bot"] : []
    });
  }, [u]), mc = J(Zn), gc = f.useCallback(() => _s(!0), []), fc = J(() => {
    sr();
  }), vc = f.useCallback(() => {
    ce(null);
    const o = u.previewShotModelRouting(!0);
    xa(o);
    const r = o.filter(
      (I) => I.chosenChannel === "local_motion_graphic_ae"
    ).length, g = o.reduce(
      (I, S) => I + S.estimatedCostUsd,
      0
    );
    Y(
      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${o.length - r} 个镜头选用已勾选的 fal 模型（预估 $${g.toFixed(2)}）。${o.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [u]), bc = J((o) => {
    Rn(o);
  }), Wn = J(To), yc = f.useCallback(() => {
    M.restoreExpandedZone(), Me(!0), O((o) => o + 1);
  }, [M.restoreExpandedZone]), Ic = f.useCallback(() => _e((o) => !o), []), qn = f.useCallback(() => u.undo(), [u]), Qn = f.useCallback(() => u.redo(), [u]), Cc = f.useCallback(() => Aa((o) => !o), []), Sc = J(() => {
    Rn();
  }), kc = f.useCallback((o) => u.selectClip(o), [u]), Pc = f.useCallback((o) => u.scrubPlayhead(o), [u]), Tc = f.useCallback((o) => u.splitClipAtPlayhead(o), [u]), Mc = f.useCallback((o, r) => u.splitClipAtFrame(o, r), [u]), Rc = f.useCallback(
    (o, r, g) => u.moveClip(o, r, g),
    [u]
  ), xc = f.useCallback(
    (o, r, g) => u.trimClip(o, r, g),
    [u]
  ), _c = f.useCallback((o) => u.rippleDeleteClip(o), [u]), Ac = f.useCallback((o) => u.closeTrackGaps(o), [u]), Bc = f.useCallback(() => {
    u.snapCutsToBeats({ redetect: !0 });
  }, [u]), Ec = f.useCallback((o) => u.toggleTrackSolo(o), [u]), wc = f.useCallback((o) => u.toggleTrackMute(o), [u]), jc = f.useCallback((o) => u.toggleTrackLock(o), [u]), Oc = f.useCallback(() => {
    u.addVideoTrack();
  }, [u]), Dc = f.useCallback(() => {
    u.addAudioTrack();
  }, [u]), Nc = f.useCallback(
    (o, r) => {
      u.insertMediaClip(o, r);
    },
    [u]
  ), $c = f.useCallback(
    (o, r, g) => {
      u.upsertSubtitleCue(o, r, g);
    },
    [u]
  ), Lc = f.useCallback(() => u.beginHumanTimelineTransaction(), [u]), Fc = f.useCallback(() => {
    u.endHumanTimelineTransaction();
  }, [u]);
  return /* @__PURE__ */ me.jsxs(
    "div",
    {
      ref: Z,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: M.layoutStyle,
      "data-theme": pe,
      "data-locale": U,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(M.isResizing),
      "data-expanded-zone": M.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ me.jsx(
          Ld,
          {
            projectName: w.name,
            locale: U,
            carrierMode: s,
            linkedGroupLabel: sn ?? (Ce.length > 0 ? `Orca 协作群 · ${Ce.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: qa?.displayName ?? null,
            splitCompareOpen: Ye,
            pluginProposalsOpen: $e,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: Ae,
            activeBotCount: Wa,
            pendingProposalCount: as.length,
            pendingNeedsMeCount: _t.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: z,
            githubPopoverOpen: xe,
            systemPopoverOpen: qe,
            projectMenuOpen: Ne,
            onRenameProject: pr,
            onToggleProjectMenu: gr,
            onToggleOrcaPopover: hr,
            onToggleGitHubPopover: mr,
            onToggleSplitCompare: zn,
            onTogglePluginProposals: fr,
            onOpenExportModal: vr,
            onToggleLocale: br,
            onToggleSystemPopover: yr
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ me.jsx(
          Kl,
          {
            open: $e,
            locale: U,
            pendingPatches: as,
            pendingNeedsMeCards: _t,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: _n,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: An,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: Ye ? bo?.patchId ?? null : null,
            activeCompareCandidateId: Ye ? is?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: tn,
            onClose: () => we(!1),
            onAcceptPatch: Kn,
            onRejectPatch: (o) => {
              u.rejectBotPatch(o), Mt === o && rt(null);
            },
            onToggleComparePatch: (o) => {
              Rt(null), Ye && Mt === o ? Fe(!1) : (rt(o), Fe(!0));
            },
            onSelectNeedsMeOption: ds,
            onFreeformNeedsMeReply: Vn,
            onToggleSplitCompareCandidate: (o, r) => {
              Ye && is?.candidateId === o ? (Fe(!1), Rt(null)) : (rt(null), Rt({ candidateId: o, patch: r }), Fe(!0));
            },
            onToggleAutoApprovePolicy: (o) => {
              u.updateAutoApprovePolicy({
                mode: o ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: o ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Zn
          }
        ),
        /* @__PURE__ */ me.jsx(
          Vl,
          {
            open: z,
            locale: U,
            projectName: w.name,
            orcaHostProbe: Ae,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: on,
            discoveredBots: ge,
            boundProjectPath: ue,
            probing: kn,
            onClose: () => Re(!1),
            onRecheckHost: ko,
            onOpenOrcaApp: So,
            onImportTeam: () => {
              Re(!1), Co("import-group");
            },
            onBindAndWatchProject: Po,
            onCopyText: Bt
          }
        ),
        /* @__PURE__ */ me.jsx(
          Zl,
          {
            open: Ne,
            locale: U,
            boundProjectPath: ue,
            projects: ss,
            loading: C,
            statusMessage: Pn,
            onClose: () => be(!1),
            onOpenNativeDialog: e?.openProjectFile ? To : void 0,
            onNewProject: e?.newProject ? ar : void 0,
            onSaveProject: e?.saveProjectFile ? () => Mo() : void 0,
            onOpenKnownProject: ir
          }
        ),
        /* @__PURE__ */ me.jsx(
          zl,
          {
            open: xe,
            locale: U,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ue) ? null : ue,
            projectName: w.name,
            activeTimelineName: Gn(),
            accountContext: F,
            accountLoading: W,
            versionHistory: de,
            historyLoading: he,
            autoCheckpointEnabled: q,
            busy: La,
            statusMessage: Fa,
            onClose: () => Pe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? or : void 0,
            onRefreshContext: ws,
            onCopyText: Bt,
            onOpenExternalUrl: (o) => {
              e?.openExternalGitHubUrl?.(o);
            },
            onToggleAutoCheckpoint: re,
            onRollbackVersion: cr,
            onRunAction: dr
          }
        ),
        /* @__PURE__ */ me.jsx(
          Wl,
          {
            open: qe,
            locale: U,
            revision: w.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: ue,
            diagnostics: Na,
            statusNote: Pn,
            onClose: () => De(!1),
            onOpenProjectFile: e?.openProjectFile ? To : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((o) => {
                _e(!1), Ue(void 0), Kt({ scopeKey: ft.current, urls: {} }), Fe(!1), Y(null), ce(null), et.current = o.orcaConnection?.boundProjectPath ?? null, ct(o.orcaConnection?.boundProjectPath ?? null), dt("已新建工程"), u.applyExternalProjectDocument(o);
              }).catch((o) => {
                dt(o instanceof Error ? o.message : String(o));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Mo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Mo(!0) : void 0,
            onOpenModelSettings: () => _s(!0)
          }
        ),
        /* @__PURE__ */ me.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ me.jsx(
                Fd,
                {
                  canUndoChatActions: Ir,
                  onUndoChatActions: Cr,
                  onAdoptChatActions: Sr,
                  onConfirmChatMedia: kr,
                  onConfirmAllChatMedia: Pr,
                  teamLiveStatus: B.teamLiveStatus,
                  locale: U,
                  demoBusy: ja,
                  demoStatusMessage: Oa,
                  pendingPatches: as,
                  takeProposals: Va,
                  activeComparePatchId: Ye ? bo?.patchId ?? null : null,
                  activeCompareCandidateId: Ye ? is?.candidateId ?? null : null,
                  guardrailMessage: Da,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger ?? Ot,
                  vaultRecords: wa,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? go : void 0,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: _t,
                  conflictSessions: _n,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: An,
                  rolledBackAuditIds: Ka,
                  roomTitle: sn,
                  orcaGroupTitle: on,
                  roomMode: Ce.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ae?.runtimeReachable,
                  discoveredBots: ge,
                  defaultResponderBotId: Be,
                  roomMessages: yo.messages,
                  harnessManifest: Qa,
                  continueInOrcaNote: la,
                  orcaDispatchFeedback: eo,
                  projectName: w.name,
                  environments: ua,
                  activeEnvironmentId: Ze,
                  onSelectEnvironment: Tr,
                  installedEngines: to,
                  loadingEngines: ma,
                  engineModels: oo,
                  loadingModels: ga,
                  selectedAgentId: at,
                  selectedModelId: Tt,
                  selectedEffort: ns,
                  onSelectEngine: Mr,
                  onSelectModel: Rr,
                  onSelectEffort: xr,
                  memberSessions: va,
                  activeSessionId: Wt,
                  loadingSessions: ya,
                  onOpenSessionsPopover: _r,
                  onSelectSession: Ar,
                  onCreateNewSession: Br,
                  onRenameSession: Er,
                  mentionOnlyMode: Ts,
                  onToggleMentionOnlyMode: wr,
                  onSteerNowMessage: jr,
                  onResolveRuntimeApproval: Or,
                  onRecoverFailedMessage: Dr,
                  onOpenRoleSoulEditor: Nr,
                  queuedFollowUps: Pa,
                  nativeFollowUp: Ce.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: $r,
                  onOpenManageBotsDrawer: Lr,
                  onOpenImportOrcaGroupWizard: Fr,
                  onOpenCreateTeamTemplateWizard: Ur,
                  onContinueInOrca: Hr,
                  canRetryOrcaReply: Gr,
                  onRetryOrcaReply: Kr,
                  onRetryOrcaDispatch: Vr,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Zr,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: tn,
                  onUpsertNeedsMeCard: ea,
                  onDismissNeedsMeCard: ta,
                  onInterruptTurn: zr,
                  onQueueFollowUp: Wr,
                  onRunFourBotDemo: qr,
                  onSendInstruction: Qr,
                  defaultAestheticScopeTag: Un,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? Jr : void 0,
                  onSubmitTasteCorrection: Xr,
                  onDirectExportFromAesthetic: Yr,
                  onAcceptPatch: ec,
                  onRetryPatch: tc,
                  onRejectPatch: sc,
                  onToggleComparePatch: oc,
                  onPromoteTakeProposal: nc,
                  onChangePermissionMode: ic,
                  onUpdateBudgetCap: ac,
                  onTriggerDemoCostApproval: rc,
                  onTriggerDemoConflict: cc,
                  onTriggerDemoBudgetCap: lc,
                  onSelectNeedsMeOption: dc,
                  onFreeformNeedsMeReply: uc,
                  onToggleSplitCompareCandidate: pc,
                  onToggleAutoApprovePolicy: hc,
                  onRollbackConflictAudit: mc,
                  shotRoutingPreview: Ra,
                  onOpenModelSettings: gc,
                  virtualGroupRelayStatus: ao,
                  onStopTeamCollaboration: fc,
                  onTriggerShotRoutingPreview: vc
                }
              ),
              $.embedBotChat && M.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                jo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: U === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: M.leftHubWidth,
                  min: M.bounds.leftMin,
                  max: M.bounds.leftMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setLeftHubWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                Ud,
                {
                  locale: U,
                  embedBotChat: $.embedBotChat,
                  project: w,
                  activeClip: Ua,
                  auditioning: !!fo,
                  activeGraph: Mn,
                  playbackUrls: po,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ue,
                  luts: w.luts,
                  playhead: w.playhead,
                  subscribePlayhead: u.subscribePlayhead,
                  getPlayhead: u.getPlayhead,
                  isPlaying: lo,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: Gt,
                  splitCompareOpen: Ye,
                  splitPositionPct: Ba,
                  comparePatch: bo,
                  isExpanded: M.expandedZone === "preview",
                  onToggleExpand: M.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? bc : void 0,
                  onOpenProject: e?.openProjectFile ? Wn : void 0,
                  onGenerateFirstShot: yc,
                  onTogglePlay: Ic,
                  onUndo: qn,
                  onRedo: Qn,
                  onToggleCursorsHidden: Cc,
                  onToggleSplitCompare: zn,
                  onChangeSplitPosition: Ea
                }
              ),
              ee && M.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                jo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: U === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: M.rightDrawerWidth,
                  min: M.bounds.rightMin,
                  max: M.bounds.rightMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setRightDrawerWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                ql,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    Hd,
                    {
                      project: w,
                      clip: bt,
                      focusPrompt: Se,
                      queueAvailable: !!e?.falRunQueue,
                      ready: uo,
                      quote: e?.falQuote,
                      run: Ha,
                      adopt: (o) => {
                        const r = u.adoptFalTake(o);
                        return r && _e(!1), r;
                      },
                      audition: (o, r) => {
                        _e(!1), Ue({ clipId: o, takeId: r }), u.selectClip(o);
                        const g = gs(u.getSnapshot().project);
                        g && u.scrubPlayhead(g.timelineStart);
                      },
                      openSettings: () => _s(!0)
                    }
                  ),
                  locale: U,
                  connectedMemberCount: Ce.filter((o) => !o.paused).length,
                  open: ee,
                  project: w,
                  activeClip: bt,
                  activeGraph: Mn,
                  luts: w.luts,
                  onToggleOpen: () => Me((o) => !o),
                  onUpdateColorGrade: (o, r, g) => u.updateColorGrade(o, r, g),
                  onUpdateLut3d: (o, r, g, I) => u.updateLut3d(o, r, g, I),
                  onUpdateAudioMix: (o, r, g) => {
                    const I = w.tracks.filter((S) => S.kind === "audio").map((S) => S.id);
                    u.updateAudioMixSpec(o, {
                      ducking: {
                        enabled: r,
                        attenuationDb: g,
                        bgmTrackIds: I
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (o, r) => {
                    u.renderAeMotionLayer(o, r);
                  },
                  onSetClipTransition: (o, r, g) => {
                    u.setClipTransition(o, r, g);
                  },
                  onApplyCommercialMotion: (o, r, g) => {
                    u.applyCommercialMotionTemplate(o, r, g);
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
                  onApplyProgrammaticMotion: (o, r, g) => {
                    u.applyProgrammaticMotionTemplate(o, r, g);
                  },
                  onClearProgrammaticMotion: (o) => {
                    u.clearProgrammaticMotionTemplate(o);
                  },
                  manimProbe: ra,
                  onApplyMathExplainer: (o, r) => {
                    u.applyMathExplainerScene(o, r);
                  },
                  onClearMathExplainer: (o) => {
                    u.clearMathExplainerScene(o);
                  },
                  onUpdateSubtitleCue: (o, r, g) => {
                    u.upsertSubtitleCue(o, r, g);
                  }
                }
              )
            ]
          }
        ),
        M.expandedZone === "none" && /* @__PURE__ */ me.jsx(
          jo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: U === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: M.timelineHeight,
            min: M.bounds.timelineMin,
            max: M.bounds.timelineMax,
            onResizeStart: () => M.setIsResizing(!0),
            onResize: M.setTimelineHeight,
            onResizeEnd: () => M.setIsResizing(!1),
            onReset: M.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ me.jsx(
          Gd,
          {
            onImportMedia: e?.importMediaFiles ? Sc : void 0,
            importingMedia: fn,
            locale: U,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            subscribePlayhead: u.subscribePlayhead,
            getPlayhead: u.getPlayhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: rs,
            botActions: Za,
            choreoEnteringTargets: B.choreoEnteringTargets,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: vo,
            trackDensity: M.trackDensity,
            onChangeTrackDensity: M.setTrackDensity,
            isExpanded: M.expandedZone === "timeline",
            onToggleExpand: M.toggleExpandTimeline,
            onSelectClip: kc,
            onScrubPlayhead: Pc,
            onSplitAtPlayhead: Tc,
            onSplitClipAtFrame: Mc,
            onMoveClip: Rc,
            onTrimClip: xc,
            onRippleDeleteClip: _c,
            onCloseTrackGaps: Ac,
            onSnapCutsToBeats: Bc,
            onToggleTrackSolo: Ec,
            onToggleTrackMute: wc,
            onToggleTrackLock: jc,
            onAddVideoTrack: Oc,
            onAddAudioTrack: Dc,
            onInsertMediaClip: Nc,
            onUpsertSubtitleCue: $c,
            onUndo: qn,
            onRedo: Qn,
            onBeginTimelineTransaction: Lc,
            onEndTimelineTransaction: Fc,
            onSwitchTimeline: (o) => {
              _e(!1), Ue(void 0), u.switchTimeline(o);
            },
            onCreateTimeline: () => {
              _e(!1), Ue(void 0);
              const o = Uo(u.getSnapshot().project).length;
              u.createTimeline({ name: `时间轴 ${o + 1}` });
            },
            onDuplicateTimeline: (o) => {
              _e(!1), Ue(void 0), u.duplicateTimeline(o);
            },
            onRenameTimeline: (o, r) => u.renameTimeline(o, r),
            onDeleteTimeline: (o) => {
              _e(!1), Ue(void 0), u.deleteTimeline(o);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? rr : void 0,
            importingTimelineProject: Te
          }
        ),
        /* @__PURE__ */ me.jsx(
          Kd,
          {
            presence: rs,
            containerRef: Z,
            hidden: Gt,
            nowMs: vo
          }
        ),
        /* @__PURE__ */ me.jsx(
          Ql,
          {
            hostAdapter: e,
            project: w,
            open: ro,
            initialFormat: _a,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => co(!1),
            onPlanExport: ur
          }
        ),
        /* @__PURE__ */ me.jsx(
          Jl,
          {
            open: Ht,
            locale: U,
            modelPoolConfig: w.modelPoolConfig,
            budgetGuard: w.budgetGuard,
            costLedger: w.costLedger,
            cycleSpentUsd: w.cycleSpentUsd,
            onClose: () => _s(!1),
            onUpdateModelPool: (o) => {
              const r = u.updateModelPoolConfig(o);
              Y(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (o) => {
              const r = u.updateBudgetGuard(o);
              Y(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Bt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: As,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Hn : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          Xl,
          {
            open: je,
            locale: U,
            discoveredBots: ge,
            defaultResponderBotId: Be,
            probeDurationMs: Ma,
            refreshing: kn,
            statusMessage: Vi,
            statusTone: Zi,
            handoffPromptText: zi,
            autoExpandPrompt: ia,
            hostOffline: Ae !== null && (Ae.status === "installed_not_running" || Ae.status === "not_installed"),
            mcpInstallFailedBotIds: Wi,
            onClose: () => mt(!1),
            onRefresh: At,
            onAuthorizeBot: wn,
            onEnsureBotVideoStudioMcp: Ja,
            onSetDefaultLead: Nn,
            onProposeNewBot: tr,
            onCopyPrompt: Bt,
            onOpenRoleSoulEditor: (o, r) => {
              mt(!1), un(o ?? Be ?? null), dn(r ?? "soul"), io(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          Yl,
          {
            open: Ca,
            locale: U,
            initialTab: Sa,
            bots: ge.filter((o) => o.origin === "orca_real_bot"),
            activeBotId: ka ?? Be,
            environmentId: Ze,
            onClose: () => io(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          ed,
          {
            open: Zs,
            initialTab: qi,
            locale: U,
            provisioningMode: gt,
            existingGroups: Xo,
            discoveredBots: ge,
            loadingGroups: Ji,
            busy: Xi,
            provisioningResult: Ws,
            statusMessage: sa,
            statusTone: oa,
            errorMessage: aa,
            autoExpandPrompt: na,
            onClose: () => Jo(!1),
            onRefreshGroups: On,
            onImportGroup: Xa,
            onProvisionTemplate: Ya,
            onRefreshTemplateStatus: er,
            onCopyGuidedSetup: Bt,
            onOpenOrcaApp: Hn
          }
        )
      ]
    }
  );
}
const Ru = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "45ac8712bf31d6fe3e3f92213d36ce46f5129443",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Fl
});
function xu(h, e) {
  const s = Gc.createRoot(h);
  return s.render(Xn.createElement(Ci, e)), {
    rerender(t) {
      s.render(Xn.createElement(Ci, t));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  Bu as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Eu as ActiveStudioSessionPointerSchema,
  Lp as AestheticScoreBadge,
  _p as AestheticTasteFeedbackPopover,
  wu as BANNED_TEAM_JARGON_TOKENS,
  We as BOT_ROLE_DEFAULTS,
  ju as BUILTIN_DIRECTOR_SKILL_IDS,
  Ou as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  al as BotActionEventSchema,
  Du as BotDrivenParameterPatchSchema,
  il as BotPresenceStateSchema,
  Nu as BuiltinDirectorSkillIdSchema,
  $u as CLIP_TRANSITION_PRESET_IDS,
  Bp as COMMERCIAL_MOTION_TEMPLATES,
  Ep as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Lu as ClipTransitionPresetIdSchema,
  _i as ClipTransitionSchema,
  Fu as CollaborationRoomStateSchema,
  Oi as CommercialMotionBaseParamsSchema,
  ji as CommercialMotionTemplateIdSchema,
  Uu as DEFAULT_FAL_MODEL_CATALOG,
  Ho as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Hu as DEFAULT_POSTPROCESSING_STACK,
  Gu as DIRECTOR_SKILLS_CATALOG,
  Ku as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Vu as DirectorSkillCatalogEntrySchema,
  Zu as DirectorSkillUpstreamSourceSchema,
  cl as GitHubBindingStateSchema,
  zu as GitHubBotActionRequestSchema,
  Wu as MATH_EXPLAINER_TEMPLATES,
  qu as MATH_EXPLAINER_TEMPLATE_IDS,
  Qu as MIT_GL_TRANSITION_MANIFEST,
  wp as MOTION_3D_PRESETS,
  Ju as MOTION_3D_PRESET_IDS,
  el as MathExplainerSceneSchema,
  Vc as Motion3DPresetIdSchema,
  Ri as Motion3DSceneSchema,
  Kd as MultiBotCursorLayer,
  Ml as NeedsMeDecisionCardSchema,
  Bl as ORCA_PLUGIN_INSTALL_COMMAND,
  Fl as OVS_CORE_SCHEMA_VERSION,
  Xu as OrcaBotServerInfoSchema,
  Yu as OrcaHostProbeResultSchema,
  ep as OrcaHostProbeResultV2Schema,
  tp as PRESET_VIDEO_TEAM_TEMPLATES,
  jp as PROGRAMMATIC_MOTION_TEMPLATES,
  sp as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  op as PluginSidebarCockpitStateSchema,
  np as PostprocessingStackSchema,
  sl as ProgrammaticMotionParamsSchema,
  ip as ProgrammaticMotionSceneSchema,
  tl as ProgrammaticMotionTemplateIdSchema,
  Qt as ProjectDocumentSchema,
  ap as ProposeNewStudioBotResultSchema,
  rp as StudioBotCapabilityRecordSchema,
  cp as StudioCarrierModeSchema,
  lp as StudioHostCapabilitiesSchema,
  Ns as TEAM_CREATION_HANDOFF_HINT_ZH,
  dp as TeamProvisioningError,
  up as TeamProvisioningResultSchema,
  pp as TimelineSequenceSchema,
  Ru as VENDOR_PROVENANCE,
  Fp as VisualTreatmentCard,
  Ci as WorkbenchApp,
  vu as WorkbenchStore,
  nl as applyConfirmedBotPatchToProject,
  pl as applyTimelineEditProposalInProject,
  hp as assertSafeCliBotRef,
  si as buildGuidedGroupSetupPayload,
  mp as buildMultiBotCollabPrompt,
  Nl as buildSanitizedOfferCommand,
  wl as buildSingleBotCreationPromptZh,
  jl as buildSingleBotCreationTargetHintZh,
  Dl as buildTeamCreationBotPromptZh,
  gp as classifyStudioBotLinkState,
  Dt as createBuiltinLocalPerspectiveBots,
  kt as createDefaultCollaborationRoomState,
  El as createDefaultHarnessManifest,
  fp as createDefaultPostprocessingStack,
  vp as createInitialProject,
  ae as createRationalTime,
  Al as createStudioHostCapabilities,
  Oe as createTimeRange,
  Si as createTimelineInProject,
  Mi as deleteTimelineInProject,
  ki as duplicateTimelineInProject,
  ol as fromBridgeV1ApplyBotPatch,
  bp as fromBridgeV1GitHubSyncAction,
  ht as getActiveTimelineId,
  yp as getDirectorSkillById,
  Ip as getDirectorSkillsForRole,
  Cp as getMitTransitionManifestEntry,
  fd as getMotion3DPreset,
  Ad as getProgrammaticMotionTemplate,
  Uo as getProjectTimelines,
  Xc as importTimelinesIntoProject,
  dl as inspectTimelineForProject,
  $d as isBotPresenceActive,
  Sp as isBuiltinDirectorSkillId,
  Op as listCommercialMotionTemplates,
  kp as listMitTransitionPresets,
  Dp as listMotion3DPresets,
  Np as listProgrammaticMotionTemplates,
  Pp as matchExplicitDirectorSkillIdInText,
  xu as mountWorkbenchUi,
  ul as proposeTimelineEditInProject,
  Ti as renameTimelineInProject,
  Up as resolveActiveClipTransitionAtPlayhead,
  Hp as resolveClipCommercialMotion,
  xl as routeRoomMessage,
  Tp as sanitizeSafeCliBotRef,
  Mp as searchOfflineFalModels,
  vl as selectModelForShot,
  Pi as switchTimelineInProject,
  Ge as syncActiveTimelineSnapshot,
  Rp as toBridgeV1Snapshot,
  pt as validateProjectInvariants
};
