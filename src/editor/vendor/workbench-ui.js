/* Bundled offline from IcestoneTech/video-studio-core@14d7b6911b82eefa63ad43d89b2c0048de8ee8be (@ovs/workbench-ui) */
import { r as I, j as fe, c as dl, R as mi } from "./react-vendor.js";
import { getActiveTimelineId as vt, aG as en, D as cn, syncActiveTimelineSnapshot as Ve, createTimelineInProject as $i, getProjectTimelines as tn, duplicateTimelineInProject as Li, switchTimelineInProject as Ui, renameTimelineInProject as Fi, deleteTimelineInProject as Hi, createTimeRange as He, ClipSchema as is, S as ul, B as as, aH as pl, M as Gi, createRationalTime as le, aI as zi, aJ as Ki, v as ft, aK as Rt, o as Vi, t as hl, aL as ml, createBlankStudioProject as gl, ProjectDocumentSchema as Yt, AssetReferenceSchema as Fo, l as fl, aM as vl, aN as yl, importTimelinesIntoProject as bl, aO as Il, MathExplainerSceneSchema as Cl, e as kl, d as Sl, aP as Pl, _ as Qe, af as Tl, aQ as Ml, aR as Rl, aS as xl, aT as _l, a as Bl, aU as Al, aV as wl, aW as El, aX as Nl, a7 as gi, aE as Ol, ab as jl, aY as Dl, ah as sn, aZ as $l, a_ as Ll, a4 as Ul, a$ as Fl, b0 as fi, b1 as Hl, b2 as Ho, b3 as Gl, b4 as zl, b5 as Kl, b6 as Vl, b7 as Zl, a9 as Ft, parseOvsActionsFromReply as Vs, orcaHistoryFingerprint as Zs, b8 as Pt, b9 as Go, extractFallbackLocalMediaActionsFromReply as zo, ba as Wl, bb as on, routeRoomMessage as ql, ac as Ql, bc as Ys, bd as Jl, a8 as vi, ar as Xl, aa as Yl, be as ed, bf as td, bg as sd, bh as od, bi as nd, bj as yi, ai as id, bk as Ws, extractRawMentionHandles as ad, O as rd } from "./core-schema.js";
import { bl as Xu, bm as Yu, bn as ep, BUILTIN_DIRECTOR_SKILL_IDS as tp, bo as sp, bp as op, BuiltinDirectorSkillIdSchema as np, X as ip, bq as ap, br as rp, ax as cp, bs as lp, DIRECTOR_SKILLS_CATALOG as dp, DIRECTOR_SKILLS_UPSTREAM_SOURCE as up, DirectorSkillCatalogEntrySchema as pp, DirectorSkillUpstreamSourceSchema as hp, bt as mp, MATH_EXPLAINER_TEMPLATES as gp, MATH_EXPLAINER_TEMPLATE_IDS as fp, x as vp, bu as yp, bv as bp, bw as Ip, bx as Cp, aF as kp, by as Sp, bz as Pp, c as Tp, bA as Mp, bB as Rp, bC as xp, bD as _p, bE as Bp, bF as Ap, bG as wp, TimelineSequenceSchema as Ep, bH as Np, as as Op, bI as jp, bJ as Dp, createInitialProject as $p, bK as Lp, getDirectorSkillById as Up, getDirectorSkillsForRole as Fp, E as Hp, isBuiltinDirectorSkillId as Gp, bL as zp, matchExplicitDirectorSkillIdInText as Kp, bM as Vp, aw as Zp, am as Wp } from "./core-schema.js";
import { I as cd, W as Zi, D as qs, d as bi, e as ld, f as dd, P as ud, O as pd, g as hd, G as md, S as gd, h as fd, E as vd, i as yd, j as bd, T as Id, k as Cd, l as ns, m as kd } from "./workbench-modals.js";
import { A as Qp } from "./workbench-modals.js";
import { D as Sd, q as Pd, s as Td, v as Md, t as Rd, u as xd, w as _d, x as Bd, y as Ad, A as wd, B as Ed, z as Nd, E as Od, F as jd, G as Wi, H as Ms, I as nn, J as qi, K as eo, j as Dd, k as Qi, m as Ji, l as Xi, T as ss, L as Yi, O as $d, Q as Ii, R as Ci, S as Ld, U as to, V as ki, X as Si, Y as Pi, Z as Ti, _ as Ud, $ as Fd, a0 as Hd, a1 as Gd, a2 as zd, a3 as Kd, a4 as Vd, a5 as Ko, a6 as Zd, a7 as Wd, a8 as qd, a9 as Qd, n as Jd } from "./ovs-engines.js";
import { o as Xp, aa as Yp, M as eh, P as th, ab as sh, ac as oh, ad as nh } from "./ovs-engines.js";
import { r as Xd, p as Yd, b as an, g as eu, B as tu, d as es, e as Vo, h as Ps, i as su, j as ou, k as nu, l as ts, m as iu, n as au, A as ru, o as cu, q as Zo, P as lu, F as du, s as uu, M as pu, t as hu, v as Mi } from "./workbench-components.js";
import { w as ah, V as rh, x as ch, y as lh } from "./workbench-components.js";
const Ri = "ovs.webgpu-compositor", xi = "ovs.export-interop", _i = Sd.id, ln = {
  serializeProjectToOtio: _d,
  validateOtioDocument: xd,
  exportProjectToFcpxml: Rd,
  validateFcpxmlDocument: Md,
  createDefaultLocalRenderSpec: Td,
  planFfmpegRender: Pd
}, mu = [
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
function Bi(f) {
  const e = f.list(), t = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), s = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = mu.filter(
    (d) => e.some(
      (h) => !h.isMock && h.capabilities.includes(d)
    )
  ), n = t.length, r = n > 0 ? "external_enhanced" : "builtin_ready", l = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : jd;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: s.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: i
  };
}
function gu() {
  return {
    manifest: {
      id: Ri,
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
      const f = Date.now(), e = await Yd(), t = Math.max(0, Date.now() - f);
      return {
        connectorId: Ri,
        status: e.supported && e.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: t,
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
    async invoke(f) {
      return Xd(f);
    }
  };
}
function fu(f = ln) {
  return {
    manifest: {
      id: xi,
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
        connectorId: xi,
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
      return an(e.project, e.format, {
        ...e.options,
        provider: f
      });
    }
  };
}
function vu(f = {}, e = {}) {
  const t = e.exportProvider ?? ln, s = new Bd(f);
  return s.register(gu()), s.register(fu(t)), Ad(s, e.aiProviders), s.register(new wd(e.aeBridge)), s.register(new Ed()), s.register(new Nd()), s.register(Od()), s;
}
function yu(f, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Wi(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return f.register(e);
}
function bu(f, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Wi(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return f.register(e);
}
function os(f, e) {
  return JSON.stringify([f, e]);
}
function ct(f) {
  return f?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Ai(f, e, t) {
  const s = [], i = [], n = [], r = /* @__PURE__ */ new Set();
  for (const l of f) {
    if (l.type !== "import_local_media") {
      s.push(l);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: h, title: m } = l, C = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? h : void 0,
      m
    ]), x = C(l.filePath);
    if (r.has(x)) continue;
    const g = e ? await e(l, t).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: l.filePath };
    if ("error" in g) {
      n.push(g.error);
      continue;
    }
    const b = C("pending" in g ? g.pending.filePath : g.filePath);
    r.has(b) || ("pending" in g ? i.push(g.pending) : s.push({ ...l, filePath: g.filePath })), r.add(x), r.add(b);
  }
  return { ready: s, pending: i, warnings: n };
}
class Iu {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const t = e.collaborationRoom;
    if (!t?.executedActionBatchKeys?.length) return;
    const s = new Set(t.messages.flatMap((n) => {
      const r = n.turnTrace?.actionExecution;
      return r && (ct(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of t.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, s.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, t) {
    return this.projects.get(e)?.get(t);
  }
}
async function Cu(f, e) {
  const t = [], s = [];
  for (const i of f) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      t.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? t.push({ action: i, media: n.media }) : s.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: t, warnings: s };
}
function Cs(f, e, t) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...f, tracks: f.tracks.map((s) => s.id === e.id ? { ...e, clips: t } : s) };
}
function wi(f, e, t) {
  return Ki.parse({ id: t, presetId: f === "cross_dissolve" ? "fade" : f, durationSec: e });
}
function ea(f, e) {
  const t = (c) => cn(c, e), s = (c, d) => {
    const h = Math.round((as(c) + as(d)) * e);
    return le(Math.max(d.value > 0 ? 1 : 0, h - t(c).value), e);
  }, i = (c) => ({
    startTime: t(c.startTime),
    duration: s(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: t(c.time),
    duration: c.duration && s(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: t(c.beat.time) }
  }), r = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return Ve({
    ...f,
    playhead: t(f.playhead),
    tracks: f.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((d) => ({
        ...d,
        timelineStart: t(d.timelineStart),
        sourceRange: {
          startTime: t(d.sourceRange.startTime),
          duration: s(d.timelineStart, d.sourceRange.duration)
        },
        mediaRef: r(d.mediaRef),
        takes: d.takes.map((h) => ({ ...h, mediaRef: r(h.mediaRef) })),
        markers: d.markers.map(n),
        subtitleCues: d.subtitleCues.map((h) => ({ ...h, range: i(h.range) })),
        beatMarkers: d.beatMarkers.map((h) => ({ ...h, time: t(h.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function Ei(f) {
  return f.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function ta(f) {
  const e = f.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function ku(f, e) {
  const t = (e ?? "").trim().toLowerCase();
  if (f === "video") {
    if (t === "trk_v1" || t === "v1") return "V1 主画面";
    if (t === "trk_v2" || t === "v2") return "V2 动效/HUD";
    const s = /^(?:trk_v|v)([1-9]\d*)$/.exec(t);
    return s ? `V${s[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (f === "audio") {
    if (t === "trk_a1" || t === "a1") return "A1 配乐 BGM";
    if (t === "trk_a2" || t === "a2") return "A2 音效 SFX";
    const s = /^(?:trk_a|a)([1-9]\d*)$/.exec(t);
    return s ? `A${s[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (f === "subtitle") {
    if (!e || t === "trk_s1" || t === "s1") return "S1 字幕";
    const s = /^(?:trk_s|s)([1-9]\d*)$/.exec(t);
    return s ? `S${s[1]} 字幕` : e;
  }
  return e ?? f;
}
function sa(f, e, t, s = !1) {
  const i = t ? f.tracks.find((n) => n.id === t) : f.tracks.find((n) => n.kind === e);
  if (t) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = ta(t);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!s)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function Su(f, e) {
  try {
    if (sa(f, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (t) {
    return t.message;
  }
}
function Pu(f, { action: e, media: t }, s) {
  const i = f.settings.fps, n = (b) => le(b, i), r = (b) => Math.round(as(b) * i), l = (b, M, _ = 0) => b ?? (M === void 0 ? _ : Math.round(M * i)), c = (b, M, _ = !1) => {
    const k = sa(f, b, M, _);
    if (k) return { track: k, project: f };
    const B = M ?? (b === "subtitle" ? "trk_s1" : b === "audio" ? "trk_a1" : b === "video" ? "trk_v1" : `${s}_track`), w = zi.parse({ kind: b, id: B, name: ku(b, B) });
    return { track: w, project: { ...f, tracks: [...f.tracks, w] } };
  };
  if (e.type === "create_timeline") {
    const b = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, M = e.aspectRatio ? b[e.aspectRatio] : void 0, _ = e.width ?? M?.[0], k = e.height ?? M?.[1];
    return {
      project: $i(f, {
        name: e.name,
        settings: {
          ..._ !== void 0 ? { width: _ } : {},
          ...k !== void 0 ? { height: k } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const b = tn(f), M = (_) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const k = b.filter((B) => B.name === e.name);
        if (k.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (k.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${k.map((B) => B.id).join("、")}），请指定具体的 timelineId。`);
        return k[0].id;
      }
      if (_)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return vt(f);
    };
    return e.type === "duplicate_timeline" ? { project: Li(f, M(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Ui(f, M(!0)) } : e.type === "rename_timeline" ? { project: Fi(f, e.timelineId ?? vt(f), e.name) } : { project: Hi(f, M(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: b, width: M = f.settings.width, height: _ = f.settings.height, fps: k = i } = e, B = k === i ? f : ea(f, k);
    return { project: Ve({ ...B, name: b ?? f.name, settings: { ...B.settings, width: M, height: _, fps: k } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && t) {
    const b = e.type === "add_shot_clip" ? e : void 0, M = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), _ = b?.trackKind ?? (M && b ? f.tracks.find((u) => u.id === M)?.kind ?? ta(M) : void 0) ?? (t?.kind === "audio" ? "audio" : "video"), k = c(_, M, !!b?.trackKind);
    if (k.track.locked) throw new Error("轨道已锁定。");
    const B = t ? Math.floor(t.durationSeconds * i + 1e-6) : l(b?.durationFrames, b?.durationSec, 3 * i), w = He(n(0), n(Math.max(1, Math.round(B))));
    if (e.type === "import_local_media" && t) {
      const u = {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      };
      if (e.replaceTrack) {
        const Z = is.parse({
          id: s,
          name: e.title ?? t.name ?? "素材",
          timelineStart: n(l(e.startFrame, e.startSec, 0)),
          sourceRange: w,
          nodeGraphId: f.nodeGraphs[0]?.id,
          mediaRef: u
        }), N = Cs(k.project, k.track, []);
        return { project: Ms(N, k.track.id, Z), primary: Z };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const Z = Ei(t.filePath), N = k.track.clips.find(
          (U) => Ei(U.mediaRef.uri) === Z
        );
        if (N) {
          const U = {
            ...N,
            name: e.title ?? t.name ?? N.name,
            sourceRange: w,
            mediaRef: { ...N.mediaRef, ...u }
          };
          return {
            project: Cs(
              k.project,
              k.track,
              k.track.clips.map((G) => G.id === N.id ? U : G)
            ),
            primary: U,
            warning: `目标轨道 ${k.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${t.filePath}`
          };
        }
      }
    }
    const F = k.track.clips.reduce((u, Z) => Math.max(u, r(Z.timelineStart) + r(Z.sourceRange.duration)), 0), $ = is.parse({
      id: s,
      name: e.title ?? b?.label ?? t?.name ?? "分镜",
      timelineStart: n(l(e.startFrame, e.startSec, F)),
      sourceRange: w,
      nodeGraphId: f.nodeGraphs[0]?.id,
      mediaRef: t ? {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      } : { uri: `ovs://storyboard/${s}`, kind: "missing" },
      metadata: b ? { storyboard: !0, label: b.label, notes: b.notes, prompt: b.prompt, colorTag: b.colorTag } : void 0,
      transitionIn: b?.transitionIn ? wi(b.transitionIn, Math.min(0.5, B / i), `${s}_in`) : void 0
    });
    return { project: Ms(k.project, k.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const b = c("subtitle");
    let M = e.subtitleId ?? `${s}_cue`, _ = e.subtitleId ? b.track.clips.find((U) => U.subtitleCues.some((G) => G.id === M)) : void 0, k = _?.subtitleCues.find((U) => U.id === M);
    const B = l(e.startFrame, e.startSec, r(k ? k.range.startTime : f.playhead)), w = l(e.endFrame, e.endSec, k ? B + r(k.range.duration) : B + Math.round(2 * i));
    if (w <= B) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const U = e.text.trim(), G = w - B;
      for (const de of b.track.clips) {
        const me = de.subtitleCues.find(
          (be) => be.text.trim() === U && r(be.range.startTime) === B && r(be.range.duration) === G
        );
        if (me) {
          _ = de, k = me, M = me.id;
          break;
        }
      }
    }
    const F = ul.parse({ id: M, text: e.text, range: He(n(B), n(w - B)), style: e.style ?? k?.style }), $ = _ ?? b.track.clips.find((U) => U.metadata?.chatSubtitleCarrier === !0) ?? b.track.clips.find((U) => U.mediaRef.uri.startsWith("ovs://subtitles/")), u = $ ?? is.parse({
      id: s,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: He(n(0), n(w)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${s}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), Z = u.subtitleCues.some((U) => U.id === M) ? u.subtitleCues.map((U) => U.id === M ? F : U) : [...u.subtitleCues, F], N = {
      ...u,
      subtitleCues: Z,
      sourceRange: { ...u.sourceRange, duration: n(Math.max(w, r(u.sourceRange.duration))) }
    };
    return { project: Cs(b.project, b.track, $ ? b.track.clips.map((U) => U.id === u.id ? N : U) : [...b.track.clips, N]), primary: { ...N, timelineStart: n(B) } };
  }
  if (e.type === "update_color_grade") {
    const b = f.nodeGraphs.find((j) => j.nodes.some((A) => A.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const M = eu(f.luts), _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, k = _ && M.find((j) => j.id === _ || j.title === _), B = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, w = (j) => typeof j == "number" && Number.isFinite(j) ? j : void 0, F = (j, A, W) => Math.max(A, Math.min(W, j)), $ = w(e.exposure), u = w(e.contrast), Z = w(e.saturation), N = w(e.temperature), U = w(e.warmth), G = $ !== void 0 || u !== void 0 || Z !== void 0 || N !== void 0 || U !== void 0, de = !!(e.lutPreset && !k && B === void 0);
    if (de && !G) {
      const j = M.map((A) => A.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${j}。`);
    }
    let me = N;
    me === void 0 && U !== void 0 && (me = Math.abs(U) <= 1 ? U * 100 : U);
    const be = me === void 0 ? B : F(me, -100, 100), oe = b.nodes.map((j) => {
      if (j.kind === "lut_3d" && k) return { ...j, params: { ...j.params, lutId: k.id } };
      if (j.kind !== "color_grade") return j;
      const A = $ !== void 0 ? F($, -6, 6) : j.params.exposure, W = u !== void 0 ? F(u, 0, 3) : j.params.contrast, we = Z !== void 0 ? F(Z, 0, 3) : j.params.saturation, Ee = be ?? j.params.temperature;
      return { ...j, params: { ...j.params, exposure: A, contrast: W, saturation: we, temperature: Ee } };
    }), Ae = k && oe.some((j) => j.kind === "lut_3d") && !f.luts.some((j) => j.id === k.id), Me = de ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...f,
        luts: Ae ? [...f.luts, k] : f.luts,
        nodeGraphs: f.nodeGraphs.map((j) => j.id === b.id ? { ...b, nodes: oe } : j)
      },
      ...Me ? { warning: Me } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: f };
  const d = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, m = e.clipId ?? (h === void 0 ? f.selectedClipId : void 0), C = f.tracks.find((b) => d ? b.id === d : m ? b.clips.some((M) => M.id === m) : b.kind === "video"), x = m ? C?.clips.find((b) => b.id === m) : C?.clips[h ?? -1];
  if (!C || !x) throw new Error("未找到目标片段。");
  if (C.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Cs(f, C, C.clips.filter((b) => b.id !== x.id)) };
  if (e.type === "split_clip") {
    const b = n(l(e.atFrame, e.atSec, r(f.playhead))), M = nn(f, x.id, b), _ = M.tracks.find((k) => k.id === C.id)?.clips.find((k) => r(k.timelineStart) === b.value);
    return { project: M, primary: _ };
  }
  if (e.type === "move_clip") {
    const b = n(l(e.startFrame, e.startSec, r(x.timelineStart)));
    return { project: qi(f, x.id, e.targetTrackId ?? C.id, b), primary: { ...x, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = r(x.sourceRange.startTime), M = e.inFrame ?? b, _ = b + r(x.sourceRange.duration), k = e.outFrame ?? l(e.durationFrames, e.durationSec, _ - M) + M;
    if (k <= M) throw new Error("修剪后的片段必须大于零帧。");
    let B = f;
    return k > _ && (B = eo(B, x.id, "out", n(k - _))), M !== b && (B = eo(B, x.id, "in", n(M - b))), k < _ && (B = eo(B, x.id, "out", n(k - _))), { project: B, primary: B.tracks.find((w) => w.id === C.id)?.clips.find((w) => w.id === x.id) };
  }
  let g;
  if (e.type === "set_transition") {
    const b = Math.min(30, as(x.sourceRange.duration), l(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    g = { ...x, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: wi(e.transitionType ?? e.typeName ?? "fade", b, s) };
  } else if (e.type === "apply_motion_3d") {
    const b = pl.parse(e.preset), M = Gi.parse({ ...Dd(b).defaultScene, ...e.params, presetId: b });
    g = { ...x, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const b = Qi.parse(e.preset), M = Ji.parse({ ...Xi(b).defaultParams, ...e.params });
    g = { ...x, metadata: { ...x.metadata, commercialMotion: { templateId: b, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Cs(f, C, C.clips.map((b) => b.id === x.id ? g : b)), primary: g };
}
function Wo(f, e, t) {
  let s = f, i;
  const n = [], r = [];
  let l = 0;
  e.forEach((x, g) => {
    try {
      const b = vt(s), M = Pu(s, x, `chat_${en(t).slice(0, 14)}_${g}`);
      if (M.warning && n.push(M.warning), M.project === s) return;
      const _ = vt(M.project);
      s = M.project, _ !== b ? i = M.primary : i ??= M.primary, i && i.timelineStart.rate !== s.settings.fps && (i = { ...i, timelineStart: cn(i.timelineStart, s.settings.fps) }), r.push(x.action.type);
    } catch (b) {
      l += 1, n.push(`${x.action.type}：${b instanceof Error ? b.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && s.tracks.some((x) => x.clips.some((g) => g.id === i?.id)) ? s = { ...s, selectedClipId: i.id, playhead: i.timelineStart } : s.selectedClipId && !s.tracks.some((x) => x.clips.some((g) => g.id === s.selectedClipId)) && (s = { ...s, selectedClipId: null }), s = Ve(s);
  const c = r.filter((x) => x === "add_shot_clip").length, d = r.filter((x) => x === "upsert_subtitle").length, h = r.includes("update_color_grade"), m = r.filter((x) => x.endsWith("_timeline")).length, C = [
    m ? `${m} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    d ? `+${d} 字幕` : "",
    h ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: s, appliedCount: r.length, skippedCount: l, warnings: n, summaryZh: `已同步时间轴：${C || `${r.length} 项编辑`}` };
}
const Ts = (f) => f !== null && typeof f == "object" && !Array.isArray(f), Ss = (f, e) => f === e || JSON.stringify(f) === JSON.stringify(e), qo = (f) => Ts(f) && Object.keys(f).length === 2 && typeof f.value == "number" && typeof f.rate == "number";
function Tu(f, e) {
  const t = ({ revision: s, updatedAt: i, ...n }) => n;
  return !Ss(t(f), t(e));
}
function Qo(f) {
  const e = /* @__PURE__ */ new Map();
  for (const t of f) {
    const s = Ts(t) ? t.messageId ?? t.id : void 0;
    if (typeof s != "string" || e.has(s)) return;
    e.set(s, t);
  }
  return e;
}
function rn(f, e, t, s) {
  if (Ss(e, f) || Ss(e, t)) return t;
  if (Ss(t, f)) return e;
  if (s && qo(f) && qo(e) && qo(t) && (f.rate !== e.rate || f.rate !== t.rate))
    return Ss(cn(f, t.rate), t) ? e : t;
  if (Ts(e) && Ts(t) && (f === void 0 || Ts(f))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, rn(f?.[n], e[n], t[n], s)]));
  }
  if (Array.isArray(e) && Array.isArray(t) && (f === void 0 || Array.isArray(f))) {
    const i = Qo(f ?? []), n = Qo(e), r = Qo(t);
    if (i && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => rn(i.get(c), n.get(c), r.get(c), s)).filter((c) => c !== void 0);
  }
  return t;
}
function Qs(f) {
  const e = f?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function oa(f, e, t, s = !1) {
  const i = e.collaborationRoom, n = t.collaborationRoom, r = f.collaborationRoom ?? (s ? void 0 : i), l = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!r && !l.length && !i?.messages.length) return f;
  const c = new Map(r?.messages.map((h) => [h.messageId, h])), d = new Map(n?.messages.map((h) => [h.messageId, h]));
  for (const h of i?.messages ?? []) {
    const m = d.get(h.messageId), C = h.turnTrace?.actionExecution, x = m?.turnTrace?.actionExecution;
    C && (!x || !s || x.status === "proposed" && C.status !== "proposed" || x.status === "applied" && C.status === "undone") || !m && (s || h.turnTrace) || Qs(h) && !Qs(m) && (!s || !x) ? c.set(h.messageId, h) : m && Qs(m) && !Qs(h) && c.set(h.messageId, m);
  }
  return {
    ...f,
    collaborationRoom: {
      ...r ?? Rt(),
      messages: [...c.values()],
      ...l.length ? { executedActionBatchKeys: l } : {}
    }
  };
}
function Mu(f, e, t, s) {
  if (!f.timelines?.length) return f;
  const i = vt(f);
  if (t.activeTimelineId === s.activeTimelineId)
    return Ve(f);
  const n = vt(e);
  if (!s.timelines?.length && t.timelines?.length && i !== n) {
    const l = f.timelines.map(
      (d) => d.id === n ? { ...d, settings: s.settings, tracks: s.tracks, playhead: s.playhead, selectedClipId: s.selectedClipId ?? null } : d
    ), c = l.find((d) => d.id === i) ?? l[0];
    return { ...f, timelines: l, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = f.timelines.find((l) => l.id === i) ?? f.timelines[0];
  return {
    ...f,
    activeTimelineId: r.id,
    settings: r.settings,
    tracks: r.tracks,
    playhead: r.playhead,
    selectedClipId: r.selectedClipId ?? null
  };
}
function na(f, e) {
  const t = Ve(oa(e, f, e, !0));
  return ft(t).valid ? t : e;
}
function Ru(f, e, t) {
  const s = f.settings.fps !== e.settings.fps || f.settings.fps !== t.settings.fps;
  try {
    const i = oa(rn(f, e, t, s), e, t), n = Mu(i, f, e, t), r = s ? ea(n, n.settings.fps) : n;
    if (ft(r).valid) return r;
  } catch {
  }
  return na(e, t);
}
function dn(f, e, t, s) {
  const i = f.tracks.find((r) => r.id === t && r.kind === e) ?? f.tracks.find((r) => r.kind === e);
  if (i) return { project: f, track: i };
  const n = zi.parse({ id: f.tracks.some((r) => r.id === t) ? `${t}_${f.revision}` : t, name: s, kind: e });
  return { project: { ...f, tracks: [...f.tracks, n] }, track: n };
}
function un(f, e) {
  return f.clips.reduce((t, s) => {
    const i = hl(He(s.timelineStart, s.sourceRange.duration));
    return Vi(i, t) > 0 ? i : t;
  }, le(0, e));
}
function ia(f, e) {
  return le(Math.max(1, Math.floor(f * e + 1e-6)), e);
}
function xu(f, e) {
  let t = f;
  const s = f.settings.fps;
  let i;
  for (const [n, r] of e.entries()) {
    const l = r.kind === "audio", c = dn(t, l ? "audio" : "video", l ? "trk_a1" : "trk_v1", l ? "A1 音频" : "V1 主轨"), d = `clip_import_${f.revision}_${n}`, h = ia(r.durationSeconds, s), m = He(le(0, s), h);
    t = Ms(c.project, c.track.id, is.parse({
      id: d,
      name: r.name,
      timelineStart: un(c.track, s),
      sourceRange: m,
      nodeGraphId: l ? void 0 : f.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: m,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), i ??= d;
  }
  return i ? { ...t, selectedClipId: i } : t;
}
function aa(f, e, t) {
  const s = f.mediaRef.metadata?.duration;
  return ia(f.mediaRef.kind === "image" ? 5 : typeof s == "number" && Number.isFinite(s) && s > 0 ? s : e, t);
}
function _u(f, e, t) {
  const s = f.settings.fps, i = dn(f, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return f;
  const r = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === r)) return f;
  const l = f.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return Ms(i.project, i.track.id, is.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: l?.timelineStart ?? un(i.track, s),
    sourceRange: He(le(0, s), aa(n, t, s)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: l?.id }
  }));
}
function Bu(f, e) {
  const t = f.tracks.find((g) => g.kind === "take-candidates"), s = t?.clips.find((g) => g.takes.some((b) => b.id === e)), i = s?.takes.find((g) => g.id === e);
  if (!s || !i || !t) return f;
  const { track: n, project: r } = dn(f, "video", "trk_v1", "V1 主轨");
  if (n.locked || t.locked)
    throw new ss("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const l = f.settings.fps, c = n.clips.find((g) => g.id === s.metadata?.generationTargetClipId), d = aa(i, s.sourceRange.duration.value / l, l), h = He(
    le(0, l),
    c && Vi(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), m = {
    ...c ?? s,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? un(n, l),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? f.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, C = s.takes.filter((g) => g.id !== e), x = {
    ...r,
    selectedClipId: m.id,
    tracks: r.tracks.map((g) => g.id === n.id ? { ...g, clips: c ? g.clips.map((b) => b.id === m.id ? m : b) : [...g.clips, m] } : g.id !== t.id ? g : { ...g, clips: g.clips.flatMap((b) => b.id !== s.id ? [b] : C.length ? [{ ...b, takes: C, mediaRef: C[0].mediaRef }] : []) })
  };
  return Yi(x, m.id, e);
}
const Au = "ovs.ae.v1";
function wu(f) {
  return {
    status: f.status,
    platform: f.platform,
    aerenderPath: f.aerenderPath,
    version: f.version,
    installedPlugins: [...f.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Eu(f, e) {
  const t = Zi.find(
    (s) => s.id === f
  );
  return t ? {
    id: t.id,
    name: t.name,
    format: t.format,
    requiredPlugins: [...t.requiredPlugins],
    params: t.params.map((s) => ({
      id: s.id,
      name: s.name,
      kind: s.kind,
      defaultValue: s.defaultValue,
      required: s.required ?? !1,
      ...s.min !== void 0 ? { min: s.min } : {},
      ...s.max !== void 0 ? { max: s.max } : {}
    })),
    width: e.settings.width,
    height: e.settings.height,
    fps: e.settings.fps,
    durationSec: 5
  } : null;
}
function Nu(f, e) {
  const t = {};
  for (const s of f.connectors) {
    if (s.kind !== "ai-provider") continue;
    const n = e.get(s.id)?.manifest?.providerId;
    n && (t[n] = s.health ? s.health.status : "unchecked");
  }
  return t;
}
function Ou(f) {
  const e = f.audioMixSpec ?? to(-14), t = f.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: e.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: e.truePeakDbtp,
    sampleRateHz: e.sampleRateHz,
    duckingEnabled: e.ducking.enabled,
    attenuationDb: e.ducking.attenuationDb,
    voiceLocked: t ? t.locked : !1,
    voiceProfileName: t ? t.displayName : "Built-in Narrator (Default)",
    status: e.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function ju(f) {
  const e = f.settings.fps, t = f.settings.sampleRate === 44100 ? 44100 : 48e3, s = Number((1e3 / e).toFixed(2)), i = f.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), r = f.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), l = i.reduce((c, d) => {
    const h = d.provenance?.measuredDriftMs ?? 0;
    return h > c ? h : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: t,
    maxAllowedDriftMs: s,
    measuredDriftMs: Number(l.toFixed(2)),
    withinOneFrame: l <= s,
    beatLockedCutCount: n.length,
    alignedCueCount: r.length
  };
}
function Du(f) {
  const e = [];
  for (const t of f.tracks)
    if (t.kind === "video")
      for (const s of t.clips)
        for (const i of s.takes)
          i.status === "candidate" && e.push({
            id: `prop_${s.id}_${i.id}`,
            actor: "orca-plugin",
            clipId: s.id,
            takeId: i.id,
            label: i.label,
            summary: `Candidate take (${i.providerId}) ready for human promotion on ${s.name}`,
            status: "pending"
          });
  return e;
}
const Lt = 2500, Ni = 3e4, $u = "bot-group-member-";
function Oi(f) {
  return f.toLowerCase().startsWith($u);
}
function Js(f) {
  if (!f?.length) return;
  const e = (t) => {
    if (Array.isArray(t)) return t.map(e);
    if (t && typeof t == "object") {
      const s = Object.entries(t).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(s.map(([i, n]) => [i, e(n)]));
    }
    return t;
  };
  return JSON.stringify(e(f));
}
function Mt(f) {
  return !!(f.readOnlySideChat || f.turnTrace?.turnId?.startsWith("side_") || f.messageId.startsWith("msg_orca_side_"));
}
function at(f) {
  return !Mt(f) && f.messageId.startsWith("msg_orca_") && !f.messageId.startsWith("msg_orca_history_");
}
function Jo(f) {
  if (f.senderType !== "bot" || !f.content.trim()) return !1;
  const e = f.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Tt(f) {
  return f.orcaChatId ?? f.turnTrace?.orcaChatId;
}
function ks(f, e, t) {
  return !f || !e || f === e ? !0 : Oi(f) || Oi(e);
}
function rt(f) {
  return f.turnTrace?.actionExecution?.batchKey ?? os(f.turnTrace?.turnId ?? f.messageId, f.messageId);
}
class Lu {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Iu();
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
  aeHostDiagnostics = cd;
  aeSelectedTemplateId = Zi[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = gl(), t = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = t.initialStage ?? "one_click";
    const s = new ml(Ve(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = s.execute.bind(s), r = s.patchSnapshots.bind(s), l = s.undo.bind(s), c = s.redo.bind(s);
    s.execute = (d, h) => (i(), n(
      {
        ...d,
        apply: (m) => Ve(d.apply(m))
      },
      h ? Ve(h) : void 0
    )), s.patchSnapshots = (d) => {
      i(), r((h) => Ve(d(h)));
    }, s.undo = () => (i(), l()), s.redo = () => (i(), c()), this.history = s, this.exportProvider = t.exportProvider ?? ln, this.connectorRegistry = t.connectorRegistry ?? vu(t.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: t.aiProviders,
      aeBridge: t.aeBridge
    }), this.consistencyEngine = new $d({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new tu(() => this.emit(!0));
  }
  cancelChoreography() {
    this.disposed || this.choreographer.cancelChoreography(!0);
  }
  flushBotChoreography() {
    this.disposed || this.choreographer.flushChoreography(!0);
  }
  ingestLiveBotToolEvent(e) {
    this.disposed || this.choreographer.ingestLiveBotToolEvent(e, !0);
  }
  setCursorsPaused(e) {
    this.disposed || this.choreographer.setPaused(e);
  }
  dispose() {
    this.disposed = !0, this.choreographer.dispose(), this.listeners.clear(), this.playheadListeners.clear();
  }
  resolveChoreographyActor(e, t, s) {
    const i = (k) => {
      const B = k?.trim();
      if (!(!B || B === "bot" || B === "human-workbench" || B === "creator-local"))
        return B;
    }, n = t.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((k) => k.messageId)
    ), l = new Set((e.botActions ?? []).map((k) => k.id)), c = new Map(
      (e.botPresence ?? []).map((k) => [k.botId, k])
    ), d = (k) => {
      if (s?.botId === k && s.displayName && s.displayName !== k && s.displayName.toLowerCase() !== "bot")
        return s.displayName;
      const B = this.discoveredBots.find(
        (F) => F.botId === k
      )?.displayName;
      if (B && B !== k) return B;
      for (let F = n.length - 1; F >= 0; F--) {
        const $ = n[F];
        if ($.senderId === k && $.senderName && $.senderName !== k && $.senderName.toLowerCase() !== "bot")
          return $.senderName;
      }
      const w = (t.botPresence ?? []).find(
        (F) => F.botId === k
      )?.displayNameZh;
      if (w && w !== k) return w;
    }, h = {}, m = (k, B) => {
      const w = i(k);
      if (!w) return;
      const F = this.discoveredBots.find((u) => u.botId === w), $ = ou(
        w,
        [B, F?.role, F?.displayName].filter(Boolean).join(" ")
      );
      h[$] || (h[$] = {
        botId: w,
        displayName: d(w)
      });
    }, C = (t.botActions ?? []).filter(
      (k) => !l.has(k.id)
    );
    for (const k of [...C].sort(
      (B, w) => B.botId < w.botId ? -1 : B.botId > w.botId ? 1 : 0
    ))
      m(k.botId, k.role);
    const x = this.teamLiveStatus.filter((k) => k.state === "working").sort((k, B) => k.botId < B.botId ? -1 : k.botId > B.botId ? 1 : 0);
    for (const k of x)
      m(k.botId, k.activeSummary);
    const g = (t.botPresence ?? []).filter((k) => {
      const B = c.get(k.botId);
      return k.status === "working" || !B || B.updatedAtIso !== k.updatedAtIso;
    }).sort((k, B) => k.botId < B.botId ? -1 : k.botId > B.botId ? 1 : 0);
    for (const k of g)
      m(k.botId, k.role);
    const b = n.filter((k) => k.senderType === "bot"), M = b.filter(
      (k) => k.turnTrace?.state === "working" || k.turnTrace?.state === "thinking" || !r.has(k.messageId)
    ).sort((k, B) => k.senderId < B.senderId ? -1 : k.senderId > B.senderId ? 1 : 0);
    for (const k of M) {
      const B = i(k.senderId) ?? i(k.routedToBotIds[0]);
      m(B, k.senderName);
    }
    for (const k of [...this.discoveredBots].filter((B) => B.origin === "orca_real_bot").sort((B, w) => B.botId < w.botId ? -1 : B.botId > w.botId ? 1 : 0))
      m(k.botId, `${k.role ?? ""} ${k.displayName}`);
    let _ = i(s?.botId);
    if (!_ && C.length > 0 && (_ = i(C[C.length - 1].botId)), !_ && g.length > 0 && (_ = i(g[g.length - 1].botId)), !_ && M.length > 0) {
      const k = M[M.length - 1];
      _ = i(k.senderId) ?? i(k.routedToBotIds[0]);
    }
    if (!_) {
      const k = new Set(
        (t.pendingTimelineProposals ?? []).map((w) => w.proposalId)
      ), B = (t.pendingTimelineProposals ?? []).find(
        (w) => i(w.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (w) => !k.has(w.proposalId) && i(w.botId)
      );
      B && (_ = i(B.botId));
    }
    if (!_) {
      const k = new Set(
        (t.pendingBotPatches ?? []).map((w) => w.patchId)
      ), B = (t.pendingBotPatches ?? []).find((w) => i(w.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (w) => !k.has(w.patchId) && i(w.authorBotId)
      );
      B && (_ = i(B.authorBotId));
    }
    if (!_ && x.length > 0 && (_ = i(x[0].botId)), !_ && b.length > 0) {
      const k = b[b.length - 1];
      _ = i(k.senderId) ?? i(k.routedToBotIds[0]);
    }
    return !_ && s?.preferredRole && h[s.preferredRole] && (_ = h[s.preferredRole].botId), {
      ..._ ? {
        botId: _,
        displayName: d(_)
      } : {},
      bots: this.discoveredBots,
      ...Object.keys(h).length > 0 ? { roleActors: h } : {}
    };
  }
  syncChoreographerLiveState(e = this.getAuthoritativeProject(), t = this.discoveredBots) {
    this.choreographer.syncLiveState(
      {
        teamLiveStatus: this.teamLiveStatus,
        roomMessages: e.collaborationRoom?.messages ?? [],
        discoveredBots: t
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
        } catch (t) {
          console.error("[WorkbenchStore] playhead listener error", t);
        }
  }
  emit(e = !1) {
    if (!this.disposed) {
      e || (this.projectDocVersion += 1);
      for (const t of this.listeners)
        try {
          t();
        } catch (s) {
          console.error("[WorkbenchStore] listener error", s);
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
    const e = Ve({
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
    const t = Du(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = t, t;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((s) => s.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return Bi(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, t = !1) {
    const s = Yt.parse(e), i = s.id !== this.history.current.id, n = t && !i;
    this.liveProjectBaseline = s, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(s, n, !n);
  }
  replaceProjectDocument(e, t, s = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), r = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => r
    }), this.publishedRevision = n, this.selectedClipId = r.selectedClipId ?? null, this.playhead = { ...r.playhead }, this.lastTimelineError = null, s && this.projectLoadEpoch++, t || this.projectChatEpoch++, this.syncChoreographerLiveState(r), this.emit();
  }
  applyLiveProjectDocument(e) {
    const t = this.getAuthoritativeProject();
    if (e.id !== t.id) return;
    const s = Yt.safeParse(e);
    if (!s.success || !ft(s.data).valid) return;
    const i = s.data, n = Ru(this.liveProjectBaseline, t, i), r = ft(n).valid ? n : na(t, i), l = this.adoptedExternalProposalIds.get(i.id), c = l?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (m) => !l.has(m.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(t, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(t, c), h = es(t, c);
    if (h && this.choreographer.startChoreography(
      h,
      this.resolveChoreographyActor(t, c),
      !1
    ), d)
      this.replaceProjectDocument(c, !0);
    else {
      const m = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), C = { ...c, revision: m };
      this.history.patchSnapshots((x) => x === t ? C : x), this.publishedRevision = m, this.syncChoreographerLiveState(C), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, t) {
    const s = (i) => ({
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
    return JSON.stringify(s(e)) !== JSON.stringify(s(t));
  }
  hasMeaningfulExternalSyncDiff(e, t) {
    const s = (i) => ({
      ...i,
      revision: 0,
      updatedAt: "",
      orcaConnection: i.orcaConnection ? { ...i.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(s(e)) !== JSON.stringify(s(t));
  }
  needsLiveProjectSave(e) {
    return Tu(e, this.liveProjectBaseline);
  }
  confirmLiveProjectSave(e, t) {
    this.isCurrentProject(e.id, t) && (this.liveProjectBaseline = e);
  }
  isCurrentProject(e, t) {
    return this.history.current.id === e && this.projectLoadEpoch === t;
  }
  isCurrentChatSession(e, t) {
    return this.history.current.id === e && this.projectChatEpoch === t;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), t = this.history.getUndoLabels(), s = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: t[t.length - 1] ?? null,
      invariants: ft(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: s,
      progressiveEngineStatus: Bi(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Nu(
        s,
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
      audioQc: Ou(e),
      syncQc: ju(e),
      botProposals: this.getMemoizedBotProposals(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      pendingNeedsMeCards: e.pendingNeedsMeCards ?? this.emptyNeedsMeCards,
      isHumanTimelineDragging: this.humanTimelineDragging,
      bufferedExternalSyncCount: this.bufferedExternalSyncQueue.length,
      ephemeralBotPresence: this.choreographer.getPresence(),
      choreoEnteringTargets: this.choreographer.getEnteringTargets(),
      choreoPendingTargetIds: this.choreographer.getPendingTargetIds(),
      choreoActiveTargetId: this.choreographer.getActiveTargetId(),
      choreoRevealedTargetIds: this.choreographer.getRevealedTargetIds()
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReference(e, t = {}) {
    const s = Fo.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((d) => d.id === s.id);
    r < 0 && t.matchByContentSha256 && s.contentSha256 && (r = n.findIndex(
      (d) => d.contentSha256 === s.contentSha256 && d.kind === s.kind
    ));
    const l = r < 0 ? [...n, s] : n.map(
      (d, h) => h !== r ? d : t.replaceExisting ? s : Fo.parse({
        ...d,
        ...s,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...s.referenceUris])),
        canonicalTraitTokens: s.canonicalTraitTokens.length > 0 ? s.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || s.metadata ? { ...d.metadata ?? {}, ...s.metadata ?? {} } : void 0
      })
    );
    if (r >= 0 && JSON.stringify(n[r]) === JSON.stringify(l[r]))
      return n[r];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${s.name}`,
      apply: (d) => ({
        ...d,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: l
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r < 0 ? s : l[r];
  }
  upsertAssetReferenceAndLock(e, t) {
    const s = Fo.parse(e), i = fl.parse(t), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((m) => m.id !== s.id),
      s
    ], l = [
      ...(n.consistencyLocks ?? []).filter((m) => m.id !== i.id),
      i
    ], c = Ii(r, l, {
      clipId: n.selectedClipId ?? void 0
    }), d = c.valid ? Ci(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${s.name} (${i.scope})`,
      apply: (m) => ({
        ...m,
        revision: h,
        assetReferences: r,
        consistencyLocks: l
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const t = Ld(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== t.id),
      t
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${t.displayName}`,
      apply: (r) => ({
        ...r,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), t;
  }
  updateAudioMixSpec(e = -14, t = {}) {
    const s = to(e, t), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${s.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
        revision: i,
        audioMixSpec: {
          ...s,
          ducking: {
            ...s.ducking,
            dialogueTrackIds: [...s.ducking.dialogueTrackIds],
            bgmTrackIds: [...s.ducking.bgmTrackIds]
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
  loadReferenceVideoBreakdown(e, t) {
    const s = vl.parse(e), i = yl.parse(t), n = this.getAuthoritativeProject(), r = s.fps, l = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, d = Vo.find(
      (A) => A.id === s.recommendedLutId
    ), h = d && !n.luts.some((A) => A.id === d.id) ? [...n.luts, d] : [...n.luts], m = h.some(
      (A) => A.id === s.recommendedLutId
    ) ? s.recommendedLutId : h[0]?.id ?? null, C = n.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (W) => W.kind === "lut_3d" ? { ...W, params: { ...W.params, lutId: m } } : W
      )
    })), x = qs[0], g = /* @__PURE__ */ new Map();
    for (const A of [...x.assets, ...n.assetReferences ?? []])
      g.set(A.id, A);
    const b = `asset_${s.id}_palette`;
    s.dominantPaletteHex.length > 0 && g.set(b, {
      id: b,
      kind: "brand_palette",
      name: `${i.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${s.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${i.targetBrandName} brand look`,
        `${s.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...s.dominantPaletteHex]
    });
    for (const A of i.targetAssetIds)
      g.has(A) || g.set(A, {
        id: A,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${A})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${A}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...g.values()], _ = /* @__PURE__ */ new Map();
    for (const A of n.consistencyLocks ?? [])
      _.set(A.id, A);
    for (const A of i.targetAssetIds) {
      const W = `lock_brand_${A}`;
      _.set(W, {
        id: W,
        assetId: A,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    s.dominantPaletteHex.length > 0 && _.set(`lock_${b}`, {
      id: `lock_${b}`,
      assetId: b,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const k = [..._.values()], B = ki({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), w = [
      ...(n.voiceProfiles ?? []).filter((A) => A.id !== B.id),
      B
    ], F = to(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const u = s.shots.map((A) => {
      const W = Math.max(1, Math.round(A.durationSec * l)), Ee = {
        id: `clip_rep_${A.shotIndex + 1}`,
        name: `${String(A.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${A.framing} (${A.cameraMotion})`,
        sourceRange: He(
          le(0, r),
          le(W, r)
        ),
        timelineStart: le($, r),
        mediaRef: {
          uri: `ovs://replication/${s.id}/shot-${A.shotIndex + 1}.mov`,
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
          framing: A.framing,
          cameraMotion: A.cameraMotion,
          visualSummary: A.visualSummary,
          cutOnBeat: A.cutOnBeat,
          breakdownId: s.id
        }
      };
      return $ += W, Ee;
    }), Z = Math.max(
      l,
      $ > 0 ? $ : Math.round(s.durationSec * l)
    ), N = Math.max(
      1,
      Math.round(60 / s.estimatedBpm * l)
    ), U = [];
    let G = 0;
    for (let A = 0; A < Z; A += N)
      U.push({
        id: `beat_rep_${G + 1}`,
        time: le(A, r),
        strength: G % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(G / 4),
        beatIndex: G % 4,
        isDownbeat: G % 4 === 0
      }), G += 1;
    let de = 0;
    const me = s.shots.map((A) => {
      const W = Math.max(1, Math.round(A.durationSec * l)), we = {
        id: `cue_rep_${A.shotIndex + 1}`,
        range: He(
          le(de, r),
          le(W, r)
        ),
        text: A.onScreenText ?? A.voiceoverLine ?? A.visualSummary
      };
      return de += W, we;
    }), be = n.tracks.map((A) => {
      if (A.id === "trk_v1" && u.length > 0)
        return { ...A, clips: u };
      if (A.kind === "audio" && A.clips.length > 0) {
        const W = A.clips[0];
        return {
          ...A,
          name: `A1 Brand Bed (${Math.round(s.estimatedBpm)} BPM)`,
          clips: [
            {
              ...W,
              timelineStart: le(0, r),
              sourceRange: He(
                le(0, r),
                le(Z, r)
              ),
              beatMarkers: U
            }
          ]
        };
      }
      return A.kind === "subtitle" && me.length > 0 ? {
        ...A,
        clips: [
          is.parse({
            ...A.clips[0] ?? {
              id: `clip_captions_${A.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${s.id}/captions`, kind: "missing" }
            },
            timelineStart: le(0, r),
            sourceRange: He(
              le(0, r),
              le(Z, r)
            ),
            subtitleCues: me
          })
        ]
      } : A;
    }), oe = Ii(M, k, {
      clipId: u[0]?.id
    }), Ae = oe.valid ? Ci(oe, { tier: "builtin_baseline" }) : null, Me = this.allocateNextRevision(), j = {
      ...n,
      name: `${i.targetBrandName} — Replication (${s.aspectRatio})`,
      revision: Me,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: h,
      nodeGraphs: C,
      tracks: be,
      selectedClipId: u[0]?.id ?? n.selectedClipId,
      playhead: le(0, r),
      assetReferences: M,
      consistencyLocks: k,
      voiceProfiles: w,
      audioMixSpec: {
        ...F,
        ducking: {
          ...F.ducking,
          dialogueTrackIds: [...F.ducking.dialogueTrackIds],
          bgmTrackIds: [...F.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: s,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => j
    }), this.publishedRevision = Me, this.playhead = j.playhead, this.selectedClipId = j.selectedClipId ?? null, this.lastCompiledReferencePack = Ae, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Ae,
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
    const t = this.getAuthoritativeProject(), s = qs.find((j) => j.id === e.assetPackId) ?? qs[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const j of [...s.assets, ...t.assetReferences ?? []])
      l.set(j.id, j);
    const c = /* @__PURE__ */ new Map();
    for (const j of [...s.locks, ...t.consistencyLocks ?? []])
      c.set(j.id, j);
    const d = [...l.values()], h = [...c.values()], m = await this.consistencyEngine.compile({
      assets: d,
      locks: h,
      target: { clipId: t.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), C = ki({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), x = [
      ...(t.voiceProfiles ?? []).filter((j) => j.id !== C.id),
      C
    ], g = to(i, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? t.luts[0]?.id ?? null, M = b !== null ? Vo.find((j) => j.id === b) : void 0, _ = M && !t.luts.some((j) => j.id === M.id) ? [...t.luts, M] : [...t.luts], k = b !== null && _.some((j) => j.id === b) ? t.nodeGraphs.map((j) => ({
      ...j,
      nodes: j.nodes.map(
        (A) => A.kind === "lut_3d" ? { ...A, params: { ...A.params, lutId: b } } : A
      )
    })) : t.nodeGraphs, B = t.settings.fps, w = Math.max(
      4,
      t.referenceBreakdown?.durationSec ?? 15
    ), F = bi(w, r, 48e3), $ = Si({
      samples: F,
      sampleRateHz: 48e3,
      fps: B
    }), u = t.tracks.map((j) => {
      if (j.kind !== "audio" || j.locked || j.clips.length === 0)
        return j;
      const A = j.clips[0];
      return {
        ...j,
        clips: [
          {
            ...A,
            beatMarkers: [...$.markers]
          },
          ...j.clips.slice(1)
        ]
      };
    }), Z = e.creativeBrief.trim() || t.name;
    let N = {
      ...t,
      luts: _,
      nodeGraphs: k,
      tracks: u,
      assetReferences: d,
      consistencyLocks: h,
      voiceProfiles: x,
      audioMixSpec: {
        ...g,
        ducking: {
          ...g.ducking,
          dialogueTrackIds: [...g.ducking.dialogueTrackIds],
          bgmTrackIds: [...g.ducking.bgmTrackIds]
        }
      }
    };
    const U = N.tracks.find((j) => j.kind === "video");
    let G = 0;
    U && !U.locked && U.clips.length > 0 && (G = Pi(N, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(B))
    }).cuts.length, N = Ti(N, {
      trackId: U.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(B)),
      tier: m.tier
    }));
    const de = N.tracks.find((j) => j.kind === "subtitle"), me = N.tracks.find((j) => j.kind === "audio");
    if (de && !de.locked && de.clips[0] && me?.clips[0]) {
      const j = Z.split(/[.!?。\n]+/).map((W) => W.trim()).filter((W) => W.length > 0), A = Ud({
        scriptLines: j.length > 0 ? j : [Z],
        audioDurationSec: w,
        fps: B,
        videoTrackId: U?.id ?? "trk_v1",
        videoClipId: U?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      A.ok && (N = Fd(N, {
        trackId: de.id,
        clipId: de.clips[0].id,
        alignment: A
      }));
    }
    const be = this.allocateNextRevision(), oe = {
      ...N,
      revision: be
    };
    this.history.execute({
      label: `One-Click rough-cut (${m.tier}, ${i} LUFS)`,
      apply: () => oe
    }), this.publishedRevision = be, this.lastCompiledReferencePack = m.pack;
    const Ae = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || r),
      snappedCuts: G,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: m.tier
    };
    this.lastBeatSnapReport = Ae, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Me = ft(oe);
    return {
      ok: !0,
      tier: m.tier,
      referencePack: m.pack,
      beatReport: Ae,
      targetLufs: i,
      voiceProfileId: C.id,
      invariantsValid: Me.valid,
      message: `Rough-cut ready via ${m.tier} (${$.markers.length} beats, ${G} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const t = this.getAuthoritativeProject(), s = t.settings.fps, i = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, n = t.tracks.find((w) => w.kind === "video"), r = t.tracks.filter((w) => w.kind === "audio"), l = r[0], c = r.find((w) => w.locked), d = r.reduce(
      (w, F) => w + F.clips.reduce(($, u) => $ + u.beatMarkers.length, 0),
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
    const h = !!l?.clips.some((w) => w.beatMarkers.length > 0);
    let m = t, C = d, x = i, g = 0;
    if (!h || e.redetect) {
      const w = Math.max(4, t.referenceBreakdown?.durationSec ?? 15), F = bi(w, i, 48e3), $ = Si({
        samples: F,
        sampleRateHz: 48e3,
        fps: s
      });
      C = $.markers.length, x = Math.round($.estimatedBpm || i), g = Number($.elapsedMs.toFixed(2)), m = {
        ...m,
        tracks: m.tracks.map((u) => {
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
    const b = m.tracks.find((w) => w.kind === "video");
    let M = 0;
    b && !b.locked && b.clips.length > 0 && (M = Pi(m, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s))
    }).cuts.length, m = Ti(m, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s)),
      tier: "builtin_baseline"
    }));
    const _ = this.allocateNextRevision(), k = {
      ...m,
      revision: _
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${x} BPM beats`,
      apply: () => k
    }), this.publishedRevision = _;
    const B = {
      detectedBeats: C,
      estimatedBpm: x,
      snappedCuts: M,
      elapsedMs: g,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = B, this.lastTimelineError = null, this.emit(), B;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const t = this.getAuthoritativeProject(), s = Ps(t);
    if (!s)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = qs[0], n = t.assetReferences && t.assetReferences.length > 0 ? t.assetReferences : [...i.assets], r = t.consistencyLocks && t.consistencyLocks.length > 0 ? t.consistencyLocks : [...i.locks], l = await this.consistencyEngine.compile({
      assets: n,
      locks: r,
      target: { clipId: s.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof s.metadata?.visualSummary == "string" ? s.metadata.visualSummary : s.name), d = l.pack.promptConstraintBlock ? `${c}
${l.pack.promptConstraintBlock}` : c, h = `take_locked_${s.id}_${this.publishedRevision + 1}`, m = {
      id: h,
      clipId: s.id,
      batchId: t.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${l.tier}) — ${s.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${h}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: l.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, C = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${s.id}`,
      apply: (x) => ({
        ...x,
        revision: C,
        assetReferences: n,
        consistencyLocks: r,
        tracks: x.tracks.map((g) => ({
          ...g,
          clips: g.clips.map(
            (b) => b.id !== s.id ? b : {
              ...b,
              takes: [...b.takes, m]
            }
          )
        }))
      })
    }), this.publishedRevision = C, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: s.id,
      takeId: h,
      tier: l.tier,
      referencePack: l.pack,
      promptInjected: d
    };
  }
  // ---------------------------------------------------------------------------
  // Connector Registry & Extension Hooks (OVS-11, OVS-4, OVS-10)
  // ---------------------------------------------------------------------------
  registerConnector(e) {
    const t = this.connectorRegistry.register(e);
    return this.emit(), t;
  }
  registerAiProviderConnector(e) {
    const t = yu(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  registerDccBridgeConnector(e) {
    const t = bu(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  async checkConnectorHealth(e) {
    const t = await this.connectorRegistry.healthCheckAll(e), s = t.reports[_i];
    if (s) {
      const i = s.diagnostics.hostStatus, n = s.diagnostics.platform, r = s.diagnostics.version, l = s.diagnostics.aerenderPath, c = s.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof n == "string" ? n : this.aeHostDiagnostics.platform,
        version: typeof r == "string" ? r : null,
        aerenderPath: typeof l == "string" ? l : null,
        remoteNodeHealthy: !!c,
        activeTier: d === "ready" ? "local_aerender" : "native_motion_webgpu"
      };
    }
    return this.emit(), t;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(e, t, s = {}) {
    const i = this.getAuthoritativeProject(), n = s.targetClipId !== void 0 ? s.targetClipId : i.selectedClipId ?? null, r = s.targetTrackId ?? i.tracks.find((C) => C.clips.some((x) => x.id === n))?.id ?? i.tracks.find((C) => C.kind === "video")?.id, c = await new Hd({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: t,
      ...r ? { targetTrackId: r } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: s.mockMode,
      allowMockFallback: s.allowMockFallback ?? !0,
      timeoutMs: s.timeoutMs
    }), d = [], h = {
      ...this.aiVariantTelemetry
    };
    for (const C of c.results) {
      const x = `take_${C.variant.id}`;
      if (h[C.variant.id] = {
        isMock: C.isMock,
        takeId: x,
        ...C.resolution ? {
          resolution: `${C.resolution.width}x${C.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: C.fallbackUsed
      }, C.variant.status === "succeeded" && n) {
        const g = Gd(C, c.batch, {
          takeId: x
        });
        d.push(
          zd({
            take: g,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${t.join(", ")})`,
      apply: (C) => ({
        ...C,
        revision: m,
        generationBatches: [c.batch, ...C.generationBatches],
        tracks: n && d.length > 0 ? C.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
            (g) => g.id !== n ? g : {
              ...g,
              takes: [...g.takes, ...d]
            }
          )
        })) : C.tracks
      })
    }), this.publishedRevision = m, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), c;
  }
  // ---------------------------------------------------------------------------
  // After Effects 4-Tier Bridge & Native Motion (OVS-10)
  // ---------------------------------------------------------------------------
  selectAeTemplate(e) {
    this.aeSelectedTemplateId !== e && (this.aeSelectedTemplateId = e, this.aeParamValues = {}, this.aePluginGuard = null, this.emit());
  }
  setAeParamValue(e, t) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: t
    }, this.emit();
  }
  resolveAeRoute(e, t = {}) {
    return Kd({
      template: e,
      hostDiscovery: wu(this.aeHostDiagnostics),
      preferredMode: t.preferredMode,
      allowAiVfxFallback: t.allowAiVfxFallback,
      hasNativeFallbackMapping: t.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, t, s = {}) {
    const i = this.getAuthoritativeProject(), n = typeof t == "string" ? Eu(t, i) : t;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(t)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        _i,
        {
          operation: "render",
          template: n,
          params: s.params ?? this.aeParamValues,
          preferredMode: s.preferredMode,
          allowAiVfxFallback: s.allowAiVfxFallback,
          hasNativeFallbackMapping: s.hasNativeFallbackMapping,
          fallbackNativeTemplateId: s.fallbackNativeTemplateId,
          width: i.settings.width,
          height: i.settings.height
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
        status: l.hostDiscovery.status,
        platform: l.hostDiscovery.platform,
        version: l.hostDiscovery.version,
        aerenderPath: l.hostDiscovery.aerenderPath,
        installedPlugins: [...l.hostDiscovery.installedPlugins],
        activeTier: l.route.selectedMode ?? (l.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !l.executed || !l.provenance) {
        const h = l.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || l.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? l.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: h,
          message: l.route.reason,
          missingPlugins: [...l.route.missingPlugins],
          remediationOptions: l.route.remediationOptions.map((m) => ({
            tier: m.tier,
            action: m.action,
            label: m.label,
            description: m.description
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
    } catch (r) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  commitAeRoundTrip(e) {
    const t = this.getAuthoritativeProject(), s = Vd({
      ...e,
      project: t
    });
    if (!s.ok || !s.applied)
      return s;
    const i = this.allocateNextRevision(), n = {
      ...s.project,
      revision: i,
      tracks: s.project.tracks.map(
        (l) => l.id !== s.trackId ? l : {
          ...l,
          clips: l.clips.map(
            (c) => c.id !== s.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Au
              }
            }
          )
        }
      )
    };
    this.history.execute({
      label: `AE round-trip ${s.provenance.compId} onto ${s.clipId}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null;
    const r = es(t, n);
    return r && this.choreographer.startChoreography(
      r,
      this.resolveChoreographyActor(t, n, {
        botId: e.authorBotId ?? (e.actor !== "human-workbench" && e.actor !== "orca-plugin" ? e.actor : void 0),
        displayName: e.authorDisplayName,
        preferredRole: "edit-export-bot"
      }),
      !1
    ), this.syncChoreographerLiveState(n), this.emit(), {
      ...s,
      project: n
    };
  }
  // ---------------------------------------------------------------------------
  // Multi-Timeline Management (Item #1217 Pillars 1 & 2 — Atomic Undo/Redo)
  // ---------------------------------------------------------------------------
  runMultiTimelineMutation(e, t, s = !0) {
    const i = this.getAuthoritativeProject();
    let n;
    try {
      n = t(i);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const r = this.allocateNextRevision(), l = Ve({
      ...n,
      revision: r,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.history.execute(
      {
        label: e,
        apply: () => l
      },
      i
    ), this.publishedRevision = r, s && (this.selectedClipId = l.selectedClipId ?? null, this.playhead = { ...l.playhead }), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (t) => $i(t, e)
    );
  }
  duplicateTimeline(e = vt(this.getAuthoritativeProject()), t) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (s) => Li(s, e, t)
    );
  }
  switchTimeline(e) {
    const t = this.getAuthoritativeProject();
    return vt(t) === e && t.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (s) => Ui(s, e)
    );
  }
  renameTimeline(e, t) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${t}`,
      (s) => Fi(s, e, t),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (t) => Hi(t, e)
    );
  }
  importProjectAsTimeline(e, t) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (s) => bl(s, e, t)
    );
  }
  setProjectAspectRatio(e, t) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(t) || t <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${t}`,
      (s) => Ve({
        ...s,
        settings: { ...s.settings, width: e, height: t }
      }),
      !1
    );
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, t) {
    const s = this.getAuthoritativeProject();
    let i;
    try {
      i = t(s);
    } catch (l) {
      if (l instanceof ss)
        return this.lastTimelineError = l.message, this.emit(), !1;
      throw l;
    }
    if (i.revision === s.revision)
      return !1;
    const n = this.allocateNextRevision(), r = {
      ...i,
      revision: n
    };
    return this.history.execute(
      {
        label: e,
        apply: () => r
      },
      s
    ), this.publishedRevision = n, r.selectedClipId !== s.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const t = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const t = le(Math.max(0, e.value), e.rate);
    if (this.playhead.value === t.value && this.playhead.rate === t.rate)
      return;
    const s = this.allocateNextRevision();
    this.playhead = t, this.publishedRevision = s, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (t) => Ko(t, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (t) => Ko(t, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (t) => Ko(t, e, "locked")
    );
  }
  promoteTake(e, t) {
    return this.runTimelineMutation(
      `Promote take ${t} on ${e}`,
      (s) => Yi(s, e, t)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (t) => xu(t, e));
  }
  addFalTakeCandidates(e, t) {
    return this.runTimelineMutation("添加生成候选", (s) => _u(s, e, t));
  }
  adoptFalTake(e) {
    const t = this.runTimelineMutation("采用到主轨 V1", (s) => Bu(s, e));
    if (t) {
      const s = Ps(this.getAuthoritativeProject());
      s && this.scrubPlayhead(s.timelineStart);
    }
    return t;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (t) => nn(t, e, t.playhead)
    );
  }
  splitClipAtFrame(e, t) {
    const s = this.history.current.settings.fps, i = Math.max(0, Math.round(t));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => nn(n, e, le(i, s))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), s = e.tracks.filter((d) => d.kind === "video").length + 1;
    let i = `trk_v${s}`, n = s;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_v${n}`;
    const r = {
      id: i,
      name: `V${s} 叠加画面`,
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
      label: `Add video track ${r.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(l, 0, r), {
          ...d,
          revision: c,
          tracks: h
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), s = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let i = `trk_a${s}`, n = s;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_a${n}`;
    const r = {
      id: i,
      name: `A${s} 辅助音频`,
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
      label: `Add audio track ${r.name}`,
      apply: (d) => {
        const h = [...d.tracks];
        return h.splice(l, 0, r), {
          ...d,
          revision: c,
          tracks: h
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  insertMediaClip(e, t) {
    return this.runTimelineMutation(
      `Insert media ${t.label} onto ${e}`,
      (s) => {
        const i = s.settings.fps, n = s.tracks.find((g) => g.id === e);
        if (!n)
          throw new ss(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new ss(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && t.kind !== "audio")
          throw new ss(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && t.kind === "audio")
          throw new ss(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(t.durationFrames)
        );
        let l = Math.max(0, Math.round(t.atFrame)), c = s;
        if (t.mode === "append") {
          let g = 0;
          for (const b of n.clips)
            g = Math.max(
              g,
              b.timelineStart.value + b.sourceRange.duration.value
            );
          l = g;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((b) => {
          const M = b.timelineStart.value, _ = M + b.sourceRange.duration.value;
          return M < l + r && _ > l;
        }) && (c = {
          ...s,
          tracks: s.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > l ? {
                ...M,
                timelineStart: le(
                  M.timelineStart.value + r,
                  i
                )
              } : M)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const g of c.tracks)
          for (const b of g.clips) d.add(b.id);
        const h = `clip_bin_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let m = h, C = 2;
        for (; d.has(m); )
          m = `${h}_${C}`, C += 1;
        const x = {
          id: m,
          name: t.label,
          sourceRange: He(
            le(0, i),
            le(r, i)
          ),
          timelineStart: le(l, i),
          mediaRef: {
            uri: `ovs://media/${t.mediaAssetId}`,
            kind: t.kind,
            availableRange: He(
              le(0, i),
              le(r, i)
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
            mediaAssetId: t.mediaAssetId,
            mediaDurationFrames: r
          }
        };
        return Ms(c, e, x);
      }
    );
  }
  moveClip(e, t, s, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${t}@${s.value}`,
      (n) => qi(n, e, t, s, i)
    );
  }
  trimClip(e, t, s) {
    return this.runTimelineMutation(
      `Trim ${t} of ${e} by ${s.value}`,
      (i) => eo(i, e, t, s)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (t) => Zd(t, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (t) => Wd(t, e)
    );
  }
  upsertSubtitleCue(e, t, s) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${s.id} on ${t}`,
      (i) => qd(i, e, t, s)
    );
  }
  deleteSubtitleCue(e, t, s) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${s} on ${t}`,
      (i) => Qd(i, e, t, s)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, t, s) {
    const i = Il.parse(s), r = this.history.current.nodeGraphs.find((d) => d.id === e), l = r?.nodes.find(
      (d) => d.id === t && d.kind === "color_grade"
    );
    if (!r || !l || l.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${t}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (m) => m.id === t && m.kind === "color_grade" ? { ...m, params: i } : m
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
  setClipTransition(e, t, s) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const r = s ? Ki.parse(s) : void 0, l = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${t} transition (${r.presetId}) on ${e}` : `Clear ${t} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((h) => {
            if (h.id !== e) return h;
            const m = { ...h };
            return t === "in" ? r ? m.transitionIn = r : delete m.transitionIn : r ? m.transitionOut = r : delete m.transitionOut, m;
          })
        }))
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, t, s) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const r = Qi.parse(t), l = Xi(r), c = Ji.parse({
      ...l.defaultParams,
      ...s ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${r} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((C) => C.id !== e ? C : {
            ...C,
            metadata: {
              ...C.metadata ?? {},
              commercialMotion: {
                templateId: r,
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
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.metadata?.commercialMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((l) => {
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
  applyMotion3DScene(e, t) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = Gi.parse(t), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${n.presetId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: r,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: n,
            postprocessing: n.postprocessing
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.motion3D && !s.postprocessing)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((l) => {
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
  applyMathExplainerScene(e, t) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = Cl.parse(t), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${n.templateId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: r,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: n
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.mathExplainer)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((l) => {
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
  applyProgrammaticMotionTemplate(e, t, s) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const r = kl.parse(t), l = Jd(r), c = Sl.parse({
      ...l.defaultParams,
      ...s ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${r} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: d,
        tracks: h.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((C) => C.id !== e ? C : {
            ...C,
            metadata: {
              ...C.metadata ?? {},
              programmaticMotion: {
                templateId: r,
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
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.metadata?.programmaticMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((l) => {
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
  updateLut3d(e, t, s, i) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), r = this.history.current, l = r.nodeGraphs.find((m) => m.id === e), c = l?.nodes.find((m) => m.id === t && m.kind === "lut_3d");
    if (!l || !c || c.kind !== "lut_3d")
      return !1;
    const d = s !== null && !r.luts.some((m) => m.id === s) ? Vo.find((m) => m.id === s) : void 0;
    if (s !== null && !r.luts.some((m) => m.id === s) && !d)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${t}`,
      apply: (m) => ({
        ...m,
        revision: h,
        luts: d && !m.luts.some((C) => C.id === d.id) ? [...m.luts, d] : m.luts,
        nodeGraphs: m.nodeGraphs.map(
          (C) => C.id !== e ? C : {
            ...C,
            nodes: C.nodes.map(
              (x) => x.id === t && x.kind === "lut_3d" ? {
                ...x,
                params: { lutId: s, intensity: n }
              } : x
            )
          }
        )
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, t, s) {
    const n = this.history.current.nodeGraphs.find((d) => d.id === e), r = n?.nodes.find((d) => d.id === t);
    if (!n || !r)
      return !1;
    const l = s ?? !r.enabled;
    if (l === r.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${l ? "Enable" : "Bypass"} pass ${t}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (m) => m.id === t ? { ...m, enabled: l } : m
            )
          }
        )
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, t = {}) {
    return an(this.getAuthoritativeProject(), e, {
      ...t,
      provider: this.exportProvider
    });
  }
  planExport(e, t = {}) {
    const s = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${s.exportManifests.length + 1}`, r = su(
      { ...s, revision: i },
      e,
      {
        ...t,
        id: n,
        provider: this.exportProvider
      }
    ), l = an(
      {
        ...s,
        revision: i,
        exportManifests: [...s.exportManifests, r]
      },
      e,
      {
        ...t,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${e.toUpperCase()} export plan`,
      apply: (c) => ({
        ...c,
        revision: i,
        exportManifests: [...c.exportManifests, r]
      })
    }), this.publishedRevision = i, this.lastExportPreview = l, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${l.fileName}）。` : `Validated ${e.toUpperCase()} export (${n} · ${l.fileName}).`, this.lastTimelineError = null, this.emit(), r;
  }
  planExportStub(e) {
    return this.planExport(e);
  }
  // ---------------------------------------------------------------------------
  // Phase 2.1 All-in-One Multi-Bot Collaboration, Proposals & Live Sync (OVS-20)
  // ---------------------------------------------------------------------------
  renameProject(e) {
    const t = e.trim();
    if (!t || t === this.history.current.name)
      return !1;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${t}」`,
      apply: (n) => ({
        ...n,
        name: t,
        revision: s,
        updatedAt: i
      })
    }), this.publishedRevision = s, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const t = this.getAuthoritativeProject(), s = Pl(t, e);
    if (!s.ok)
      return this.lastTimelineError = s.message, this.emit(), s;
    const n = s.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), l = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Qe[l], d = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: l,
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      summaryZh: n.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: n.patchId
    }, h = {
      botId: n.authorBotId,
      role: l,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: n.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: r,
      ttlMs: 8e3
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (C) => {
        const x = (C.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== n.patchId
        ), g = (C.botPresence ?? []).filter(
          (M) => M.botId !== h.botId
        ), b = (C.botActions ?? []).slice(-49);
        return {
          ...C,
          revision: m,
          updatedAt: r,
          pendingBotPatches: [...x, n],
          botPresence: [...g, h],
          botActions: [...b, d],
          ...C.orcaConnection ? {
            orcaConnection: {
              ...C.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), s;
  }
  acceptBotPatch(e) {
    const t = this.getAuthoritativeProject(), s = (t.pendingBotPatches ?? []).find(
      (g) => g.patchId === e
    );
    if (!s)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...s,
      mode: "human_confirmed_apply",
      expectedRevision: t.revision
    };
    let r;
    try {
      r = Tl(t, n, {
        timestamp: i
      });
    } catch (g) {
      const b = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = b, this.emit(), { ok: !1, error: b };
    }
    const l = s.authorBotId === "director-bot" || s.authorBotId === "visual-grade-bot" || s.authorBotId === "audio-beat-bot" || s.authorBotId === "edit-export-bot" ? s.authorBotId : "director-bot", c = Qe[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: s.authorBotId,
      role: l,
      targetAnchor: s.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${s.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, h = this.allocateNextRevision(), m = r.pendingBotPatches ?? [], C = {
      ...r,
      revision: h,
      updatedAt: i,
      botPresence: (r.botPresence ?? []).filter(
        (g) => g.botId !== s.authorBotId && g.status !== "idle"
      ),
      botActions: [...(r.botActions ?? []).slice(-49), d],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
          liveSyncPhase: m.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    this.history.execute({
      label: `采纳 Bot 提案：${s.summaryZh ?? e}`,
      apply: () => C
    }), this.publishedRevision = h, this.lastTimelineError = null;
    const x = es(t, C);
    return x && this.choreographer.startChoreography(
      x,
      this.resolveChoreographyActor(t, C, {
        botId: s.authorBotId
      }),
      !1
    ), this.syncChoreographerLiveState(C), this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: s,
        updatedAt: i,
        pendingBotPatches: (n.pendingBotPatches ?? []).filter(
          (r) => r.patchId !== e
        )
      })
    }), this.publishedRevision = s, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const t = this.getAuthoritativeProject(), s = (t.pendingBotPatches ?? []).find(
      (c) => c.patchId === e
    );
    if (!s) return null;
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${s.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
      ...s,
      patchId: n,
      expectedRevision: t.revision,
      mode: "propose_only",
      ...s.gradeParams ? {
        gradeParams: {
          ...s.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (s.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (s.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${s.summaryZh ?? "优化提案"}（重算精修版）`
    }, l = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        updatedAt: i,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          r
        ]
      })
    }), this.publishedRevision = l, this.emit(), r;
  }
  setBotPresence(e, t) {
    const s = e.map(
      (l) => Ml.parse(l)
    ), i = t ? Rl.parse(t) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: r,
        botPresence: s,
        ...i ? {
          botActions: [
            ...(l.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, t = !0) {
    const s = this.getAuthoritativeProject(), i = s.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = xl.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), r = this.allocateNextRevision(), l = (c) => c.id === s.id ? { ...c, revision: r, orcaConnection: {
      ...n,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : c;
    t ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: l }) : this.history.patchSnapshots(l), this.publishedRevision = r, this.emit();
  }
  setGitHubBinding(e) {
    const t = _l.parse(e), s = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${t.status})`,
      apply: (i) => ({
        ...i,
        revision: s,
        githubBinding: t
      })
    }), this.publishedRevision = s, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(e) {
    const t = Date.now(), s = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (s === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : s === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: s === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: s === "tech-unboxing-15s" ? 128 : 120
    });
    const n = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), l = n.tracks.find((g) => g.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Qe["director-bot"].displayNameZh,
        colorHex: Qe["director-bot"].colorHex,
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
        displayNameZh: Qe["visual-grade-bot"].displayNameZh,
        colorHex: Qe["visual-grade-bot"].colorHex,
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
        displayNameZh: Qe["audio-beat-bot"].displayNameZh,
        colorHex: Qe["audio-beat-bot"].colorHex,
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
        displayNameZh: Qe["edit-export-bot"].displayNameZh,
        colorHex: Qe["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      }
    ], m = [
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
    ], C = this.allocateNextRevision(), x = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: C,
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
        expectedRevision: C,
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
        expectedRevision: C,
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
      apply: (g) => ({
        ...g,
        name: s === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : s === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: C,
        updatedAt: r,
        botPresence: h,
        botActions: [...(g.botActions ?? []).slice(-46), ...m],
        pendingBotPatches: x
      })
    }), this.publishedRevision = C, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - t,
      patchIds: x.map((g) => g.patchId),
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
    const t = e.trim();
    if (!t)
      return {
        ok: !1,
        kind: "bot_patch",
        summaryZh: "请输入想要 Bot 调整的指令",
        error: "EMPTY_INSTRUCTION"
      };
    const s = t.toLowerCase();
    if (s.includes("github") || t.includes("提交") || t.includes("备份") || t.includes("分支") || s.includes("pr") || t.includes("评审") || s.includes("commit") || s.includes("push")) {
      const c = t.includes("分支") || s.includes("branch") ? "create_variant_branch" : s.includes("pr") || t.includes("评审") ? "open_review_pr" : t.includes("初始化") || t.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: c,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${c}）`
      };
    }
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let r;
    if (t.includes("暖") || t.includes("冷") || t.includes("亮") || t.includes("暗") || t.includes("调色") || t.includes("电影") || t.includes("对比") || t.includes("饱和") || s.includes("warm") || s.includes("cool") || s.includes("color") || s.includes("grade")) {
      const c = t.includes("冷") || s.includes("cool"), d = t.includes("亮") || s.includes("bright");
      r = {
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
        summaryZh: `调色方案：${t}`,
        targetAnchor: "zone:preview"
      };
    } else if (t.includes("节拍") || t.includes("卡点") || t.includes("重拍") || t.includes("副歌") || t.includes("配音") || t.includes("人声") || t.includes("音频") || t.includes("背景") || s.includes("beat") || s.includes("audio") || s.includes("voice"))
      r = {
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
        summaryZh: `节拍与混音方案：${t}`,
        targetAnchor: "track:A1"
      };
    else if (t.includes("字幕") || t.includes("标题") || t.includes("片头") || t.includes("片尾") || t.includes("模板") || s.includes("subtitle") || s.includes("caption") || s.includes("title"))
      r = {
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
              text: t.length > 28 ? `${t.slice(0, 28)}…` : t,
              startSec: 0,
              durationSec: 4
            }
          }
        ],
        summaryZh: `字幕与标版方案：${t}`,
        targetAnchor: "track:S1"
      };
    else {
      const c = i.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      r = {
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
        summaryZh: `镜头节奏方案：${t}`,
        targetAnchor: c ? `clip:${c.id}` : "track:V1"
      };
    }
    const l = this.proposeBotPatch({
      schemaVersion: Bl,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: i.id,
      expectedRevision: i.revision,
      patch: r
    });
    return l.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: r,
      summaryZh: `已提交提案：${r.summaryZh ?? r.patchId}`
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
    const t = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(t, {
        preserveLocalTracks: !0
      });
    } catch (s) {
      console.error("[WorkbenchStore] failed to flush buffered external sync:", s), this.emit();
    }
    return e.length;
  }
  /**
   * Merges an external `.ovs.json` update (e.g. from Orca Bots Live Sync) while
   * preserving non-conflicting concurrent local edits to distinct entity IDs.
   * Buffers automatically during active human timeline drag/trim transactions.
   */
  mergeExternalProjectDocument(e) {
    const t = Yt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(t);
      return;
    }
    this.mergeExternalProjectDocumentInternal(t, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, t) {
    const s = this.getAuthoritativeProject(), i = /* @__PURE__ */ new Map();
    for (const g of s.pendingBotPatches ?? [])
      i.set(g.patchId, g);
    for (const g of e.pendingBotPatches ?? [])
      i.set(g.patchId, g);
    const n = /* @__PURE__ */ new Map();
    for (const g of s.botPresence ?? [])
      n.set(g.botId, g);
    for (const g of e.botPresence ?? [])
      n.set(g.botId, g);
    const r = /* @__PURE__ */ new Map();
    for (const g of s.botActions ?? [])
      r.set(g.id, g);
    for (const g of e.botActions ?? [])
      r.set(g.id, g);
    const l = this.adoptedExternalProposalIds.get(s.id), c = new Map(
      (s.pendingTimelineProposals ?? []).map((g) => [g.proposalId, g])
    );
    for (const g of e.pendingTimelineProposals ?? [])
      l?.has(g.proposalId) || c.set(g.proposalId, g);
    const d = new Map(
      (s.pendingNeedsMeCards ?? []).map((g) => [g.decisionId, g])
    );
    for (const g of e.pendingNeedsMeCards ?? [])
      d.set(g.decisionId, g);
    const h = t.preserveLocalTracks ? s.tracks : e.tracks.map((g) => {
      const b = s.tracks.find((k) => k.id === g.id);
      if (!b) return g;
      const M = new Set(g.clips.map((k) => k.id)), _ = b.clips.filter(
        (k) => !M.has(k.id)
      );
      return _.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ..._]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, C = Yt.parse({
      ...t.preserveLocalTracks ? s : e,
      revision: m,
      tracks: h,
      botPresence: Array.from(n.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(d.values()),
      ...e.orcaConnection ?? s.orcaConnection ? {
        orcaConnection: {
          ...s.orcaConnection ?? {},
          ...e.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...e.githubBinding ?? s.githubBinding ? {
        githubBinding: e.githubBinding ?? s.githubBinding
      } : {}
    });
    if (!this.hasMeaningfulExternalSyncDiff(s, C)) {
      t.preserveLocalTracks || (this.liveProjectBaseline = C), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(s, C) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${m}`,
      apply: () => C
    }) : this.history.patchSnapshots((g) => g === s ? C : g), this.publishedRevision = m, this.lastTimelineError = null, t.preserveLocalTracks || (this.liveProjectBaseline = C, this.projectLoadEpoch++, this.projectChatEpoch++);
    const x = es(s, C);
    x && this.choreographer.startChoreography(
      x,
      this.resolveChoreographyActor(s, C),
      !1
    ), this.syncChoreographerLiveState(C), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Al(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const t = this.getAuthoritativeProject(), s = wl(t, e);
    return s.ok && (this.history.execute({
      label: `收到时间线提案：${s.proposal.actionBubbleZh}`,
      apply: () => ({
        ...s.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), s;
  }
  applyTimelineEditProposal(e, t = "human-workbench") {
    const s = this.getAuthoritativeProject(), i = (s.pendingTimelineProposals ?? []).find(
      (m) => m.proposalId === e
    ), n = typeof t == "string" ? { actor: t, needsMeApproved: !1 } : {
      actor: t.actor ?? "human-workbench",
      needsMeApproved: t.needsMeApproved ?? !1,
      approvedDecisionId: t.approvedDecisionId
    }, r = El(s, {
      proposalId: e,
      expectedRevision: s.revision,
      actor: n.actor,
      needsMeApproved: n.needsMeApproved,
      ...n.approvedDecisionId !== void 0 ? { approvedDecisionId: n.approvedDecisionId } : {}
    });
    if (!r.ok)
      return this.lastTimelineError = r.messageZh, this.emit(), r;
    const l = this.allocateNextRevision(), c = {
      ...r.project,
      revision: l
    };
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = l;
    let d = this.adoptedExternalProposalIds.get(s.id);
    d || (d = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(s.id, d)), d.add(e), c.selectedClipId !== s.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null;
    const h = es(s, c);
    return h && this.choreographer.startChoreography(
      h,
      this.resolveChoreographyActor(s, c, {
        botId: i?.botId ?? (n.actor !== "human-workbench" ? n.actor : void 0)
      }),
      !1
    ), this.syncChoreographerLiveState(c), this.emit(), {
      ...r,
      appliedRevision: l,
      project: c
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const t = this.adoptedExternalProposalIds.get(e.id), s = [...e.pendingTimelineProposals ?? []];
    for (const i of s)
      t?.has(i.proposalId) || i.requiresNeedsMe || i.appliedToMainTrack || i.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(i.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const s = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!s) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        pendingTimelineProposals: (n.pendingTimelineProposals ?? []).filter(
          (r) => r.proposalId !== e
        ),
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== s.needsMeDecisionId && r.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, t) {
    const s = Nl.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[s],
      apply: (h) => ({
        ...h,
        revision: i,
        updatedAt: n,
        permissionMode: s
      })
    }), this.publishedRevision = i, this.emit(), !(s === "generate_without_asking" || s === "auto_execute"))
      return t?.syncPermissionMode ? Promise.resolve(t.syncPermissionMode(s)).then(() => {
      }) : Promise.resolve();
    const l = this.getAuthoritativeProject().id, c = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const h = () => {
        if (!this.isCurrentChatSession(l, c)) return !1;
        const C = this.getAuthoritativeProject().permissionMode;
        return C === "generate_without_asking" || C === "auto_execute";
      };
      if (!h() || (t?.syncPermissionMode && await Promise.resolve(t.syncPermissionMode(s)), !h()) || (this.autoAdoptEligibleTimelineProposals(), !h())) return;
      const m = [...this.getCollaborationRoom().messages];
      for (const C of m) {
        if (!h()) break;
        const x = this.getCollaborationRoom().messages.find(
          (k) => k.messageId === C.messageId
        ), g = x?.turnTrace?.actionExecution;
        if (!x || !g || (x.messageId.startsWith("msg_orca_history_") || x.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(l)?.has(x.messageId)) continue;
        if ((g.pendingMediaAuthorizations?.length ?? 0) > 0 && t?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          x.messageId,
          t,
          h
        ), !h()) break;
        const M = this.getCollaborationRoom().messages.find(
          (k) => k.messageId === C.messageId
        ), _ = M?.turnTrace?.actionExecution;
        if (M && _?.pendingActions && ct(_) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(l, _.batchKey),
          M
        ) && (!_.pendingActions.some(
          (B) => B.type === "import_local_media"
        ) || t?.importMedia || t?.prepareMedia))
          try {
            await this.applyChatActions(
              M,
              _,
              _.pendingActions,
              t?.importMedia,
              t?.prepareMedia,
              !1,
              h
            );
          } catch {
          }
      }
    });
    return this.autonomousDrainQueue = d.catch(() => {
    }), d;
  }
  async drainPendingMediaAuthorizationsForMessage(e, t, s) {
    if (!t.prepareMedia) return;
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((c) => c.messageId === e), r = n?.turnTrace?.actionExecution;
    if (!n || !r || !r.pendingMediaAuthorizations?.length) return;
    const l = this.collectMessageBatchLockKeys(i.id, n, r.batchKey);
    if (this.tryAcquireBatchLocks(l))
      try {
        const c = [...r.pendingMediaAuthorizations ?? []];
        for (const d of c) {
          if (!s()) break;
          const h = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((g) => g.messageId === e), m = h?.turnTrace?.actionExecution;
          if (!h || !m || !m.pendingMediaAuthorizations?.some((g) => g.requestId === d.requestId))
            continue;
          const C = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, x = (g, b = !0) => {
            const M = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(h.messageId, h.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((F) => F.messageId === h.messageId) ?? h, k = _.turnTrace?.actionExecution ?? m, B = b ? (k.pendingMediaAuthorizations ?? []).filter((F) => F.requestId !== d.requestId) : k.pendingMediaAuthorizations ?? [], w = (k.pendingActions?.length ?? 0) + B.length;
            this.commitChatActions(M, _, {
              ...k,
              pendingMediaAuthorizations: B,
              proposalCount: w,
              skippedCount: k.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...k.warnings ?? [], g])],
              status: k.appliedCount > 0 ? "applied" : w > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const g = await t.prepareMedia(C, m.batchKey).catch((b) => ({
              error: b instanceof Error ? b.message : "无法核验本机素材。"
            }));
            if (!s()) break;
            if ("error" in g) {
              x(g.error, !0);
              continue;
            }
            if ("ready" in g && g.ready && t.importMedia) {
              const b = await t.importMedia(g.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!s()) break;
              if (!b.ok) {
                x(b.error, !0);
                continue;
              }
              const M = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(h.messageId, h.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((u) => u.messageId === h.messageId) ?? h, k = _.turnTrace?.actionExecution ?? m;
              if (!k.pendingMediaAuthorizations?.some((u) => u.requestId === d.requestId))
                continue;
              const B = Wo(
                M,
                [{ action: { ...C, filePath: g.filePath }, media: b.media }],
                d.requestId
              ), w = ft(B.project);
              if (!B.appliedCount || !w.valid) {
                x(
                  B.warnings[0] ?? w.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const F = (k.pendingMediaAuthorizations ?? []).filter(
                (u) => u.requestId !== d.requestId
              ), $ = (k.pendingActions?.length ?? 0) + F.length;
              this.commitChatActions(B.project, _, {
                ...k,
                pendingMediaAuthorizations: F,
                proposalCount: $,
                appliedCount: k.appliedCount + B.appliedCount,
                summaryZh: B.summaryZh,
                status: "applied"
              });
            }
          } catch (g) {
            s() && x(g instanceof Error ? g.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(l);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((s) => s.entryId === e.entryId)) return;
    const t = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (s) => ({
        ...s,
        revision: t,
        updatedAt: e.createdAtIso,
        costLedger: [...s.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(s.cycleSpentUsd ?? 0, gi(s.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = t, this.emit();
  }
  updateBudgetGuard(e) {
    const t = this.getAuthoritativeProject(), s = Ol.parse({
      ...t.budgetGuard ?? jl,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${s.runCostCapUsd.toFixed(2)} / $${s.projectCostCapUsd.toFixed(2)} / $${s.cycleCostCapUsd.toFixed(2)})`,
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: n,
        budgetGuard: s
      })
    }), this.publishedRevision = i, this.emit(), s;
  }
  updateModelPoolConfig(e) {
    const t = this.getAuthoritativeProject(), s = Dl.parse({
      ...t.modelPoolConfig ?? sn,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${s.enabledModelIds.length} 个云端模型）`,
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: n,
        modelPoolConfig: s
      })
    }), this.publishedRevision = i, this.emit(), s;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const s = this.getAuthoritativeProject().modelPoolConfig ?? sn;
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
      (n) => $l({
        ...n,
        modelPool: s,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const t = this.getAuthoritativeProject(), s = Ll.parse({
      ...t.autoApprovePolicy ?? Ul,
      ...e
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: s.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: n,
        autoApprovePolicy: s
      })
    }), this.publishedRevision = i, this.emit(), s;
  }
  planExecution(e) {
    const t = this.getAuthoritativeProject(), s = Fl(t, e);
    if (this.activeExecutionPlan = s.proposal, this.executionRequests = e.steps, s.needsMeCard) {
      const i = s.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), l = Yt.parse({
        ...t,
        revision: n,
        updatedAt: r,
        pendingNeedsMeCards: [
          ...(t.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== i.decisionId && c.planId !== s.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...s.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${s.proposal.planId})`,
        apply: () => l
      }), this.publishedRevision = n, this.emit(), {
        ...s,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), s;
  }
  approveExecutionPlan(e) {
    const t = this.getAuthoritativeProject(), s = fi(t, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!s.ok) {
      if (s.replannedProposal && (this.activeExecutionPlan = s.replannedProposal), s.needsMeCard) {
        const m = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${s.code})`,
          apply: (C) => ({
            ...C,
            revision: m,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(C.pendingNeedsMeCards ?? []).filter(
                (x) => x.planId !== e.plan.planId
              ),
              s.needsMeCard
            ]
          })
        }), this.publishedRevision = m;
      }
      return this.emit(), s;
    }
    if (s.cancelled) {
      this.activeExecutionPlan = null;
      const m = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (C) => ({
          ...C,
          revision: m,
          updatedAt: i,
          pendingNeedsMeCards: (C.pendingNeedsMeCards ?? []).filter(
            (x) => x.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = m, this.emit(), s;
    }
    const n = this.allocateNextRevision(), r = {
      ...t,
      revision: n,
      updatedAt: i,
      ...s.updatedBudgetGuard ? { budgetGuard: s.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (t.pendingNeedsMeCards ?? []).filter(
        (m) => m.planId !== e.plan.planId
      )
    }, l = {
      ...s.approvedPlan,
      baseRevision: n
    }, c = fi(r, {
      plan: l,
      action: "approve_plan",
      timestampIso: i
    }), d = c.ok && !c.cancelled ? c.approvedPlan : l, h = c.ok && !c.cancelled ? c.approvalToken : s.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = n, this.emit(), {
      ...s,
      approvedPlan: d,
      approvalToken: h
    };
  }
  async executeActivePlanDemo(e = {}) {
    return this.executeActivePlan(async (t) => e.simulateFailureStepId && t.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
      ok: !0,
      actualCostUsd: t.estimatedCostUsd,
      outputUri: `ovs://generated/${t.stepId}_${t.inputFingerprintSha256.slice(0, 8)}.mov`
    });
  }
  async executeActivePlanWithFal(e) {
    const t = this.executionRequests, s = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const r = s.get(n.stepId) ?? e(n, t.find((d) => d.stepId === n.stepId));
      s.set(n.stepId, r);
      const { result: l, ledger: c } = await r;
      return c && i.set(n.stepId, c), l;
    }, i);
  }
  async executeActivePlan(e, t) {
    if (!this.activeExecutionPlan) return null;
    const s = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Hl(i, s, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const m of i.stepFingerprintCache ?? [])
      c.set(m.fingerprintSha256, m);
    for (const m of n.newCacheEntries)
      c.set(m.fingerprintSha256, m);
    const d = (i.pendingNeedsMeCards ?? []).filter(
      (m) => m.planId !== s.planId
    ), h = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (m) => ({
        ...m,
        revision: r,
        updatedAt: l,
        permissionMode: n.nextPermissionMode,
        costLedger: [...m.costLedger ?? [], ...n.newLedgerEntries.map((C) => t?.get(C.stepId) ?? C)],
        cycleSpentUsd: Number(
          (Math.max(
            m.cycleSpentUsd ?? 0,
            gi(m.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = r, n.ok && (this.activeExecutionPlan = null), this.emit(), n;
  }
  /**
   * Deterministic interactive demo: seeds Clips #1/#2/#4 + audio in SHA-256
   * fingerprint cache (`CACHED $0.00`), then plans partial rerun where only
   * edited Clip #3 Hero Shot (`$0.38`) + Local Grade (`$0.00`) run.
   */
  runDemoCostApprovalScenario() {
    const e = this.getAuthoritativeProject(), t = (/* @__PURE__ */ new Date()).toISOString(), s = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: Ho({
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
        cachedAtIso: t
      },
      {
        stepId: "step_clip_02",
        targetClipIds: ["clip_hero"],
        fingerprintSha256: Ho({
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
        cachedAtIso: t
      },
      {
        stepId: "step_audio_bgm",
        targetClipIds: ["clip_bgm_01"],
        fingerprintSha256: Ho({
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
        cachedAtIso: t
      }
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: t,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: s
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
  triggerMultiBotConflict(e, t = {}) {
    const s = this.getAuthoritativeProject(), i = (s.conflictSessions ?? []).find(
      (m) => m.status === "open" || m.status === "escalated_manual"
    ), n = i && e.length === 1 ? Gl(s, i, e[0], t) : zl(s, e, t), r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...n.session,
      baseRevision: r,
      sourcePatches: n.session.sourcePatches.map((m) => ({
        ...m,
        expectedRevision: r
      })),
      candidates: n.session.candidates.map((m) => ({
        ...m,
        patchPayload: {
          ...m.patchPayload,
          expectedRevision: r
        }
      }))
    }, d = [
      ...(s.conflictSessions ?? []).filter(
        (m) => m.conflictId !== c.conflictId
      ),
      c
    ], h = [
      ...(s.pendingNeedsMeCards ?? []).filter(
        (m) => m.conflictId !== c.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (m) => ({
        ...m,
        revision: r,
        updatedAt: l,
        conflictSessions: d,
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = r, this.emit(), {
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
    const e = this.getAuthoritativeProject(), t = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", s = {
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
      targetAnchor: `clip:${t}`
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
          clipId: t,
          payload: { toleranceSec: 1.2 }
        }
      ],
      summaryZh: "音频节拍 Bot：副歌重拍精准卡点与人声压低背景乐",
      targetAnchor: `clip:${t}`
    };
    return this.triggerMultiBotConflict([s, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const t = this.getAuthoritativeProject(), s = Kl(t, e);
    if (!s.ok) {
      if (s.needsMeCard) {
        const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${s.code})`,
          apply: (h) => ({
            ...h,
            revision: c,
            updatedAt: d,
            conflictSessions: (h.conflictSessions ?? []).map(
              (m) => m.conflictId === e.conflictId && m.status !== "resolved" ? {
                ...m,
                baseRevision: c,
                sourcePatches: m.sourcePatches.map((C) => ({
                  ...C,
                  expectedRevision: c
                })),
                candidates: m.candidates.map((C) => ({
                  ...C,
                  patchPayload: {
                    ...C.patchPayload,
                    expectedRevision: c
                  }
                }))
              } : m
            ),
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (m) => m.conflictId !== e.conflictId
              ),
              s.needsMeCard
            ]
          })
        }), this.publishedRevision = c, this.emit();
      }
      return s;
    }
    const i = this.allocateNextRevision(), n = i === s.project.revision ? s.project.conflictAuditLog : (s.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === s.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: i }) : c
    ), r = {
      ...s.project,
      revision: i,
      conflictAuditLog: n
    }, l = n?.[n.length - 1] ?? s.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${s.chosenCandidate.origin})`,
      apply: () => r
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...s,
      auditRecord: l,
      project: r
    };
  }
  rollbackConflictResolution(e) {
    const t = this.getAuthoritativeProject(), s = Vl(t, e);
    if (!s.ok)
      return s;
    const i = this.allocateNextRevision(), n = {
      ...s.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...s,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const t = Zl.parse(e), s = this.getAuthoritativeProject(), i = s.pendingNeedsMeCards ?? [], n = i.findIndex((h) => h.decisionId === t.decisionId), r = n >= 0 ? i.map((h, m) => m === n ? t : h) : [...i, t], l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = s.id;
    this.history.patchSnapshots((h) => h.id !== d ? h : {
      ...h,
      revision: l,
      updatedAt: c,
      pendingNeedsMeCards: r
    }), this.publishedRevision = l, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const t = this.getAuthoritativeProject();
    if (!(t.pendingNeedsMeCards ?? []).some((r) => r.decisionId === e))
      return;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = t.id;
    this.history.patchSnapshots((r) => r.id !== n ? r : {
      ...r,
      revision: s,
      updatedAt: i,
      pendingNeedsMeCards: (r.pendingNeedsMeCards ?? []).filter(
        (l) => l.decisionId !== e
      )
    }), this.publishedRevision = s, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: s,
        updatedAt: i,
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== e
        )
      })
    }), this.publishedRevision = s, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const t = this.getAuthoritativeProject();
    return t.collaborationRoom ? t.collaborationRoom : Rt(
      e.length > 0 ? e : Ft(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, t) {
    const s = this.getAuthoritativeProject(), i = s.collaborationRoom ?? Rt(
      Ft(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: t?.roomMode ?? i.roomMode,
      linkedBotIds: t?.linkedBotIds ? [...t.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, r = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === s.id ? {
      ...c,
      revision: r,
      updatedAt: l,
      defaultResponderBotId: e,
      linkedBotIds: n.linkedBotIds,
      collaborationRoom: {
        ...n,
        messages: c.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: c.collaborationRoom?.executedActionBatchKeys
      }
    } : c), this.publishedRevision = r, this.emit(), n;
  }
  syncDiscoveredStudioBots(e = []) {
    const t = Array.isArray(e) ? e : [];
    this.discoveredBots = t;
    const s = this.getAuthoritativeProject(), i = s.collaborationRoom, n = { ...Rt(
      t,
      i?.messages,
      i?.defaultResponderBotId ?? s.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: l } = n, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((h) => h.id === s.id ? {
      ...h,
      revision: c,
      updatedAt: d,
      linkedBotIds: r,
      defaultResponderBotId: l,
      collaborationRoom: {
        ...n,
        messages: h.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: h.collaborationRoom?.executedActionBatchKeys
      }
    } : h), this.publishedRevision = c, this.emit(), n;
  }
  markTerminalHistoryPaired(e, t) {
    let s = this.pairedTerminalHistoryIds.get(e);
    s || (s = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, s)), s.add(t);
  }
  isTerminalHistoryMessagePaired(e, t) {
    return this.pairedTerminalHistoryIds.get(e)?.has(t) ?? !1;
  }
  recordMessageActionPayload(e, t, s) {
    if (!s) return;
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(t, s);
  }
  getMessageActionPayload(e, t, s) {
    const i = s?.get(t.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(t.messageId);
    if (n) return n;
    const r = Js(t.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (t.senderType === "bot")
      return Js(Vs(t.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, t, s, i = !1) {
    if (!at(s) || s.senderType !== "bot")
      return;
    const n = s.turnTrace?.startedAtMs ?? (Date.parse(s.createdAtIso) || 0), r = Tt(s), l = s.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), d = i ? Zs(
      s.senderType,
      s.senderId,
      Vs(s.content).displayText || s.content
    ) : void 0, h = t.filter((m) => {
      if (m.messageId === s.messageId || c?.has(m.messageId) || m.senderType !== "bot" || m.senderId !== s.senderId || Mt(m) || at(m) || !Jo(m)) return !1;
      const C = m.turnTrace?.turnId;
      if (!!(C && !C.startsWith("side_") && !C.startsWith("msg_orca_history_"))) {
        if (C !== l) return !1;
      } else if (!ks(r, Tt(m)) || i && d && Zs(
        m.senderType,
        m.senderId,
        Vs(m.content).displayText || m.content
      ) !== d)
        return !1;
      return (Date.parse(m.createdAtIso) || 0) >= n - Lt;
    });
    if (h.length !== 0)
      return h.find((m) => (Date.parse(m.createdAtIso) || 0) >= n) ?? h[0];
  }
  appendCollaborationMessages(e, t = [], s = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(t);
    const i = e.map((m) => Pt.parse(m)), n = this.getCollaborationRoom(t), r = this.getAuthoritativeProject().id, l = [];
    for (const m of i) {
      if (at(m) && m.turnTrace?.state === "working") {
        const C = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...n.messages, ...l],
          m
        );
        if (C) {
          this.markTerminalHistoryPaired(r, C.messageId), this.recordConvergedLinks(r, [{
            fromId: m.messageId,
            fromTurnId: m.turnTrace?.turnId,
            toId: C.messageId,
            toTurnId: C.turnTrace?.turnId,
            fromBatchKey: rt(m),
            toBatchKey: rt(C)
          }]);
          continue;
        }
      }
      l.push(m);
    }
    if (l.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), this.getCollaborationRoom(t);
    const c = {
      ...n,
      messages: [...n.messages, ...l]
    }, d = this.allocateNextRevision(), h = (/* @__PURE__ */ new Date()).toISOString();
    return s ? this.history.execute({
      label: "追加协作消息",
      apply: (m) => ({
        ...m,
        revision: d,
        updatedAt: h,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((m) => {
      if (m.id !== r) return m;
      const C = m.collaborationRoom ?? Rt(t, [], m.defaultResponderBotId);
      return {
        ...m,
        updatedAt: h,
        revision: d,
        collaborationRoom: { ...C, messages: [...C.messages, ...l] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const t = (s) => s.map(({ botId: i, state: n, activeSummary: r, activeChatId: l, activeSessionCount: c, lastActivityAtIso: d }) => ({
      botId: i,
      state: n,
      activeSummary: r,
      activeChatId: l,
      activeSessionCount: c,
      hasActivityIso: !!d
    }));
    JSON.stringify(t(this.teamLiveStatus)) !== JSON.stringify(t(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, t) {
    const s = this.getAuthoritativeProject().collaborationRoom;
    if (!s) return;
    const i = s.messages.find((c) => c.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, r = this.convergedMessageTargets.get(n);
    if (!r) return;
    let l = r.get(e) ?? (t ? r.get(`turn:${t}`) : void 0);
    for (let c = 0; c < 4 && l; c += 1) {
      const d = s.messages.find((h) => h.messageId === l);
      if (d) return d;
      l = r.get(l);
    }
  }
  recordConvergedLinks(e, t) {
    if (t.length === 0) return;
    let s = this.convergedMessageTargets.get(e);
    s || (s = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, s));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (r, l) => {
      if (!r || !l || r === l) return;
      let c = i.get(r);
      c || (c = /* @__PURE__ */ new Set(), i.set(r, c)), c.add(l);
      let d = i.get(l);
      d || (d = /* @__PURE__ */ new Set(), i.set(l, d)), d.add(r);
    };
    for (const r of t)
      s.set(r.fromId, r.toId), r.fromTurnId && !r.fromTurnId.startsWith("side_") && !r.fromTurnId.startsWith("msg_orca_history_") && s.set(`turn:${r.fromTurnId}`, r.toId), n(r.fromBatchKey, r.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...t) {
    const s = /* @__PURE__ */ new Set(), i = [];
    for (const r of t)
      r && !s.has(r) && (s.add(r), i.push(r));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const r = i.shift(), l = n?.get(r);
      if (l)
        for (const c of l)
          s.has(c) || (s.add(c), i.push(c));
    }
    return [...s];
  }
  isConvergedBatchSettled(e, t, s) {
    if (t.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const i = s?.turnTrace?.actionExecution, n = i?.status, r = ct(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !r)
      return !0;
    const l = e.collaborationRoom?.executedActionBatchKeys;
    return !!(l?.length && n !== "proposed" && !r && t.some((c) => l.includes(c)));
  }
  async mergeOrcaGroupHistory(e, t) {
    const s = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = s.tracks.flatMap(
      (P) => P.clips.map((D) => D.mediaRef.uri)
    ), r = (P) => P.messageId.startsWith("msg_orca_history_") || !!P.turnTrace?.turnId?.startsWith("msg_orca_history_"), l = (P) => {
      if (this.pairedTerminalHistoryIds.get(s.id)?.has(P.messageId))
        return !0;
      if (P.senderType !== "bot" || !P.content.trim()) return !1;
      const D = P.turnTrace?.state;
      if (!(D === void 0 || D === "done" || D === "blocked" || D === "interrupted")) return !1;
      const V = Tt(P), q = Date.parse(P.createdAtIso) || 0, Q = P.turnTrace?.turnId, pe = !!(Q && !Q.startsWith("side_") && !Q.startsWith("msg_orca_history_"));
      return i.messages.some((Y) => {
        if (Y.senderType !== "bot" || Y.senderId !== P.senderId || !at(Y)) return !1;
        const ge = Tt(Y), ee = Y.turnTrace?.startedAtMs ?? (Date.parse(Y.createdAtIso) || 0);
        if (Y.turnTrace?.state === "working")
          return pe ? Q === Y.turnTrace?.turnId : ks(ge, V) && ee <= q + Lt;
        if (Y.turnTrace?.state === "done") {
          const z = Y.turnTrace.completedAtMs ?? (Date.parse(Y.createdAtIso) || ee);
          return ks(ge, V) && ee <= q + Lt && q <= z + Ni;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const P of e) {
      P.turnTrace?.turnId && c.set(P.messageId, P.turnTrace.turnId);
      const D = P.senderType === "bot" ? "assistant" : P.senderType, H = D === "assistant" ? Go(D, P.content) : null, V = !!(P.readOnlySideChat || P.turnTrace?.turnId?.startsWith("side_")), q = !r(P) || l(P), Q = !V && q && H && H.actions.length === 0 && H.warnings.length === 0 ? zo(H.content, {
        permissionMode: s.permissionMode,
        existingUris: n
      }) : [], pe = P.turnTrace?.actionExecution?.pendingActions?.length ? P.turnTrace.actionExecution.pendingActions : H?.actions.length ? H.actions : Q, Y = Js(pe);
      Y && d.set(P.messageId, Y);
    }
    const h = e.flatMap(({ turnTrace: P, ...D }) => {
      const H = D.senderType === "bot" ? "assistant" : D.senderType, V = D.orcaChatId ?? P?.orcaChatId, q = V ? { orcaChatId: V } : {}, Q = {
        ...V ? { orcaChatId: V } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!(D.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const z = Go(H, D.content)?.content?.trim();
        if (!z) return [];
        const re = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...Q
        } : void 0;
        return [Pt.parse({
          ...D,
          ...q,
          readOnlySideChat: !0,
          content: z,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if (H === "assistant" && t?.proposeActions) {
        const ee = Go(H, D.content), z = P?.actionExecution?.pendingActions ?? ee?.actions ?? [], re = P?.actionExecution?.warnings ?? ee?.warnings ?? [], _e = { ...D, turnTrace: P }, Xe = !r(_e) || l(_e), Ye = ee && Xe && z.length === 0 && re.length === 0 ? zo(ee.content, {
          permissionMode: s.permissionMode,
          existingUris: n
        }) : [], lt = z.length > 0 ? z : Ye;
        if (ee && (lt.length || re.length)) {
          const Ze = {
            batchKey: os(D.messageId, D.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: lt.length,
            summaryZh: lt.length ? "待确认提案" : "未应用时间轴动作",
            status: lt.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: lt
          };
          return [Pt.parse({
            ...D,
            ...q,
            roomMessageId: ee.roomMessageId ?? D.roomMessageId,
            content: ee.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? D.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...Q,
              actionExecution: Ze
            }
          })];
        }
      }
      const Y = Wl(H, D.content);
      if (!Y) return [];
      const ge = !!(P && (V || P.state === "working"));
      return [Pt.parse({
        ...D,
        ...q,
        ...Y,
        ...ge ? { turnTrace: { ...P, ...Q } } : {}
      })];
    });
    if (h.length === 0) return;
    const m = this.getAuthoritativeProject(), C = m.id, x = this.projectLoadEpoch, g = this.getCollaborationRoom(), b = (P) => {
      const D = this.getMessageActionPayload(C, P, d);
      return Zs(
        P.senderType,
        P.senderId,
        D ? JSON.stringify([P.content, D]) : P.content
      );
    }, M = ({ senderType: P, senderId: D, content: H }) => Zs(P, D, H), _ = ({ senderType: P, senderId: D, roomMessageId: H }) => H && `${P}:${D}:${H.toLowerCase()}`, k = new Map(h.map((P) => [P.messageId, P])), B = new Map(g.messages.map((P) => [P.messageId, P])), w = g.messages.filter((P) => P.turnTrace?.state !== "working"), F = new Set(w.map(_)), $ = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), U = (P, D, H) => {
      const V = P.get(D);
      V ? V.push(H) : P.set(D, [H]);
    };
    for (const P of w) {
      const D = b(P), H = M(P);
      if (U($, D, P), U(u, H, P), !P.roomMessageId || P.readOnlySideChat) {
        const V = !!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(C, P, d));
        V || U(Z, D, P), (P.readOnlySideChat || !V) && U(N, H, P);
      }
    }
    const G = (P, D) => {
      if (D.senderType !== "bot" || !D.content.trim() || D.senderId !== P.senderId) return !1;
      const H = Tt(P), V = Tt(D), q = P.turnTrace?.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Q = Date.parse(D.createdAtIso) || 0, pe = Mt(D), Y = Jo(D);
      if (at(P)) {
        if (!Y || pe && (!H || V !== H)) return !1;
        const ee = D.messageId.startsWith("vg_bot_") ? D.messageId.slice(7) : void 0, z = D.turnTrace?.turnId ?? c.get(D.messageId) ?? ee;
        return z && !z.startsWith("side_") && !z.startsWith("msg_orca_history_") ? z === P.turnTrace?.turnId : ks(H, V) && q <= Q + Lt;
      }
      if (pe) {
        if (!Y && D.turnTrace?.state !== "working") return !1;
        const ee = !!(D.turnTrace?.turnId && D.turnTrace.turnId === P.turnTrace?.turnId);
        return (H && V ? H === V : !H && !V || ee) && q <= Q + Lt;
      }
      return Y ? (!!(H && V) && H === V || M(D) === M(P)) && q <= Q + Lt : !1;
    }, de = /* @__PURE__ */ new Set(), me = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Set(), oe = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Set(), Me = [], j = [];
    for (const P of h) {
      const D = B.get(P.messageId);
      if (D && D.turnTrace?.state !== "working") {
        oe.add(P.messageId);
        continue;
      }
      const H = _(P);
      if (H && F.has(H)) {
        oe.add(P.messageId);
        continue;
      }
      const V = Date.parse(P.createdAtIso) || 0, q = b(P), Q = M(P), pe = this.getMessageActionPayload(C, P, d), Y = H ? [
        ...Z.get(q) ?? [],
        ...pe ? [] : N.get(Q) ?? []
      ] : [
        ...$.get(q) ?? [],
        ...P.readOnlySideChat ? u.get(Q) ?? [] : []
      ];
      if (Y.length > 0) {
        const z = g.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || k.has(re.messageId) || Ae.has(re.messageId) || !at(re) && !Mt(re) || !G(re, P)) return !1;
          const _e = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return V < _e ? !1 : Y.every((Xe) => {
            const Ye = Xe.turnTrace?.completedAtMs ?? (Date.parse(Xe.createdAtIso) || 0);
            return Ye < _e && V > Ye || this.isTerminalHistoryMessagePaired(C, Xe.messageId);
          });
        });
        if (!z) {
          oe.add(P.messageId);
          continue;
        }
        Ae.add(z.messageId);
      }
      if (!Jo(P) || Mt(P)) continue;
      const ge = Tt(P), ee = w.find((z) => {
        if (z.senderType !== "bot" || z.senderId !== P.senderId || Mt(z) || z.turnTrace?.state !== "done" || !at(z) || z.roomMessageId && P.roomMessageId && z.roomMessageId.toLowerCase() !== P.roomMessageId.toLowerCase() || this.getMessageActionPayload(C, z, d) !== pe) return !1;
        const _e = Tt(z), Xe = z.turnTrace.startedAtMs ?? (Date.parse(z.createdAtIso) || 0), Ye = z.turnTrace.completedAtMs ?? (Date.parse(z.createdAtIso) || Xe);
        return M(z) !== Q || !ks(_e, ge) || Xe > V + Lt || V > Ye + Ni ? !1 : !g.messages.some((Ne) => {
          if (Ne.senderType !== "bot" || Ne.turnTrace?.state !== "working" || k.has(Ne.messageId) || !at(Ne) && !Mt(Ne)) return !1;
          const Ze = Ne.turnTrace.startedAtMs ?? (Date.parse(Ne.createdAtIso) || 0);
          return Ze > Ye && V >= Ze && G(Ne, P);
        });
      });
      if (ee) {
        be.add(P.messageId), oe.add(P.messageId), this.markTerminalHistoryPaired(C, P.messageId);
        const z = rt(ee), re = rt(P);
        j.push({
          fromId: P.messageId,
          fromTurnId: P.turnTrace?.turnId,
          toId: ee.messageId,
          toTurnId: ee.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: z
        }), this.isConvergedBatchSettled(m, [z], ee) && Me.push(re);
      }
    }
    const A = /* @__PURE__ */ new Set();
    for (const P of g.messages) {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || k.has(P.messageId)) continue;
      const D = at(P);
      if (!Mt(P) && !D) continue;
      const H = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), V = h.filter((Q) => {
        if (oe.has(Q.messageId)) return !1;
        if (D) {
          const pe = Q.turnTrace?.turnId ?? c.get(Q.messageId);
          if (!!!(pe && !pe.startsWith("side_") && !pe.startsWith("msg_orca_history_")) && A.has(Q.messageId))
            return !1;
        }
        return G(P, Q);
      }), q = V.find((Q) => (Date.parse(Q.createdAtIso) || 0) >= H) ?? V[0];
      q && (de.add(P.messageId), me.add(q.messageId), this.markTerminalHistoryPaired(C, q.messageId), D && A.add(q.messageId), j.push({
        fromId: P.messageId,
        fromTurnId: P.turnTrace?.turnId,
        toId: q.messageId,
        toTurnId: q.turnTrace?.turnId,
        fromBatchKey: rt(P),
        toBatchKey: rt(q)
      }));
    }
    this.recordConvergedLinks(C, j);
    const W = de.size > 0 ? g.messages.filter((P) => !de.has(P.messageId)) : g.messages, we = new Map(W.map((P) => [P.messageId, P])), Ee = new Set(W.map(({ messageId: P }) => P)), xe = new Set(W.map(_)), Je = new Set(W.map(b)), Ge = new Set(W.map(M)), ze = new Set(
      W.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        if (!!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(C, P, d)) && !P.readOnlySideChat) return [];
        const H = [b(P)];
        return P.readOnlySideChat && H.push(M(P)), H;
      })
    ), Ie = /* @__PURE__ */ new Map(), rs = h.filter((P) => {
      if (be.has(P.messageId)) return !1;
      const D = we.get(P.messageId);
      if (D)
        return (D.turnTrace?.state !== P.turnTrace?.state || D.content !== P.content || D.orcaChatId !== P.orcaChatId) && Ie.set(P.messageId, P), !1;
      const H = _(P), V = b(P), q = M(P), Q = !!this.getMessageActionPayload(C, P, d), pe = me.has(P.messageId);
      return Ee.has(P.messageId) || H && xe.has(H) || !pe && (H ? ze.has(V) || !Q && ze.has(q) : Je.has(V) || P.readOnlySideChat && Ge.has(q)) ? !1 : (Ee.add(P.messageId), xe.add(H), Je.add(V), Ge.add(q), (!H || P.readOnlySideChat) && (ze.add(V), P.readOnlySideChat && ze.add(q)), !0);
    });
    for (const P of [...rs, ...Ie.values()])
      this.recordMessageActionPayload(
        C,
        P.messageId,
        this.getMessageActionPayload(C, P, d)
      );
    if (rs.length || Ie.size > 0 || de.size > 0 || Me.length > 0) {
      const P = this.allocateNextRevision(), D = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((H) => {
        if (H.id !== C) return H;
        const V = H.collaborationRoom ?? Rt(
          Ft(H.defaultResponderBotId),
          [],
          H.defaultResponderBotId
        ), q = de.size > 0 ? V.messages.filter((ge) => !de.has(ge.messageId)) : V.messages, pe = [...Ie.size > 0 ? q.map((ge) => Ie.get(ge.messageId) ?? ge) : q, ...rs].map((ge) => ({
          message: ge,
          timestamp: Date.parse(ge.createdAtIso) || 0
        }));
        pe.sort((ge, ee) => ge.timestamp - ee.timestamp);
        const Y = Me.length > 0 ? [.../* @__PURE__ */ new Set([...V.executedActionBatchKeys ?? [], ...Me])] : V.executedActionBatchKeys;
        return {
          ...H,
          revision: P,
          updatedAt: D,
          collaborationRoom: {
            ...V,
            ...Y ? { executedActionBatchKeys: Y } : {},
            messages: pe.map(({ message: ge }) => ge)
          }
        };
      }), Me.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = P, this.syncChoreographerLiveState(), this.emit();
    }
    if (!t?.prepareMedia && !t?.importMedia) return;
    const Rs = () => this.isCurrentProject(C, x) && (t.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: D, readOnlySideChat: H } of h) {
      if (!Rs()) break;
      if (H || D?.turnId?.startsWith("side_") || !ct(D?.actionExecution)) continue;
      const q = this.getCollaborationRoom().messages.find((_e) => _e.messageId === P);
      if (!q) continue;
      const Q = q.turnTrace?.actionExecution;
      if (!ct(Q) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(C, Q?.batchKey ?? "", rt(q)),
        q
      )) continue;
      const pe = !!Q?.pendingActions?.some(({ type: _e }) => _e === "import_local_media"), Y = P.startsWith("msg_orca_history_") || !!D?.turnId?.startsWith("msg_orca_history_"), ge = me.has(P) || !!this.pairedTerminalHistoryIds.get(C)?.has(P), ee = Y && !ge;
      if (ee && !pe)
        continue;
      const z = ee ? Q.pendingActions.filter(({ type: _e }) => _e === "import_local_media") : Q.pendingActions, re = !ee && (pe ? !!t.importMedia : !0) && (t.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        q,
        Q,
        z,
        re ? t.importMedia : void 0,
        t.prepareMedia,
        !re,
        Rs
      );
    }
  }
  async receiveChatActionReply(e, t, s) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && at(e) && !i.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const r = !!(n && n.messageId !== e.messageId), l = os(e.turnTrace.turnId, e.messageId), c = n ? rt(n) : void 0;
    this.recordConvergedLinks(i.id, r && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: l,
      toBatchKey: c
    }] : []);
    const d = this.collectConvergedBatchKeys(i.id, l, c);
    if (this.isConvergedBatchSettled(i, d, n)) return !0;
    const { displayText: h, actions: m, warnings: C } = Vs(e.content), x = m.length === 0 && C.length === 0 ? zo(h, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap(($) => $.clips.map((u) => u.mediaRef.uri))
    }) : m, g = Js(x);
    if (!x.length && !C.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const b = r && c ? c : l, M = i.permissionMode === "plan_only", _ = M ? x : x.filter(($) => $.type === "propose_ai_generation"), k = {
      batchKey: b,
      appliedCount: 0,
      skippedCount: C.length,
      proposalCount: _.length,
      summaryZh: _.length ? "待确认提案" : "未应用时间轴动作",
      status: _.length ? "proposed" : "skipped",
      warnings: C,
      pendingActions: _
    }, B = r && n ? n : e, w = B.turnTrace ?? e.turnTrace, F = {
      ...B,
      content: h || (r ? B.content : "已收到时间轴动作。"),
      turnTrace: {
        ...w,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : w.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.intermediateMedia ? { intermediateMedia: e.turnTrace.intermediateMedia } : {},
        ...e.turnTrace.needMeSnapshots ? { needMeSnapshots: e.turnTrace.needMeSnapshots } : {},
        ...e.turnTrace.thinkingSummary !== void 0 ? { thinkingSummary: e.turnTrace.thinkingSummary } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: k
      }
    };
    return this.recordMessageActionPayload(i.id, F.messageId, g), r && this.recordMessageActionPayload(i.id, e.messageId, g), !M || s ? this.applyChatActions(F, k, x, t, s, M) : (this.commitChatActions(i, F, k), !0);
  }
  async adoptChatActions(e, t, s) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((l) => l.messageId === e), r = n?.turnTrace?.actionExecution;
    n && r?.pendingActions && ct(r) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, t, s);
  }
  async applySinglePendingMedia(e, t, s, i, n, r, l) {
    const c = this.getAuthoritativeProject(), d = c.collaborationRoom?.messages.find((oe) => oe.messageId === e), h = d?.turnTrace?.actionExecution, m = h?.pendingMediaAuthorizations?.find((oe) => oe.requestId === t);
    if (!d || !h || !m) return { succeeded: !1 };
    const { filePath: C, targetTrack: x, startFrame: g, startSec: b, title: M, replaceTrack: _, parentDir: k } = m, B = {
      type: "import_local_media",
      filePath: C,
      targetTrack: x,
      startFrame: g,
      startSec: b,
      title: M,
      ..._ !== void 0 ? { replaceTrack: _ } : {}
    }, w = async (oe, Ae) => {
      const Me = this.getAuthoritativeProject(), j = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Me.collaborationRoom?.messages.find((Ie) => Ie.messageId === e) ?? d, A = j.turnTrace?.actionExecution ?? h, W = Ae ? await Ai([B], n, A.batchKey) : void 0;
      if (!l()) return { succeeded: !1 };
      const we = this.getAuthoritativeProject(), Ee = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? we.collaborationRoom?.messages.find((Ie) => Ie.messageId === e) ?? j, xe = Ee.turnTrace?.actionExecution ?? A;
      if (!xe.pendingMediaAuthorizations?.some((Ie) => Ie.requestId === t))
        return { succeeded: !1 };
      const Je = W ? (xe.pendingMediaAuthorizations ?? []).filter((Ie) => Ie.requestId !== t).concat(W.pending) : xe.pendingMediaAuthorizations, Ge = [...xe.pendingActions ?? [], ...W?.ready ?? []], ze = Ge.length + (Je?.length ?? 0);
      return this.commitChatActions(we, Ee, {
        ...xe,
        pendingMediaAuthorizations: Je,
        pendingActions: Ge,
        proposalCount: ze,
        status: xe.appliedCount > 0 ? "applied" : ze ? "proposed" : "skipped",
        skippedCount: xe.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...xe.warnings ?? [], oe, ...W?.warnings ?? []])]
      }), { succeeded: !1 };
    }, F = Su(c, m);
    if (F) return await w(F);
    const $ = await r({ requestId: t }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!l()) return { succeeded: !1 };
    if (!$.ok) return await w($.error, $.refresh);
    const u = this.getAuthoritativeProject(), Z = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? u.collaborationRoom?.messages.find((oe) => oe.messageId === e) ?? d, N = Z.turnTrace?.actionExecution ?? h;
    if (!N.pendingMediaAuthorizations?.some((oe) => oe.requestId === t))
      return { succeeded: !1 };
    const U = Wo(u, [{ action: B, media: $.media }], t), G = ft(U.project);
    if (!U.appliedCount || !G.valid)
      return await w(U.warnings[0] ?? G.issues[0]?.message ?? "无法插入目标轨道。");
    const de = (N.pendingMediaAuthorizations ?? []).filter((oe) => oe.requestId !== t), me = (N.pendingActions?.length ?? 0) + de.length;
    let be;
    return this.commitChatActions(U.project, Z, {
      ...N,
      pendingMediaAuthorizations: de,
      proposalCount: me,
      appliedCount: N.appliedCount + U.appliedCount,
      summaryZh: U.summaryZh,
      status: "applied"
    }, () => {
      const oe = i({ requestId: t, authorizeDirectory: s });
      return oe.ok ? !0 : (be = oe, !1);
    }), be ? await w(be.error, be.refresh) : { succeeded: !0, parentDir: k };
  }
  async confirmChatMedia(e, t, s, i, n, r) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((g) => g.messageId === e), h = d?.turnTrace?.actionExecution, m = h?.pendingMediaAuthorizations?.find((g) => g.requestId === t);
    if (!i || !r || !d || !h || !m) return;
    const C = this.collectMessageBatchLockKeys(l.id, d, h.batchKey);
    if (!this.tryAcquireBatchLocks(C)) return;
    const x = () => this.isCurrentChatSession(l.id, c);
    try {
      const g = await this.applySinglePendingMedia(e, t, s, i, n, r, x);
      if (!g.succeeded || !s || !g.parentDir || !x()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], _ = (w) => {
        const F = w.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return F.length > 1 ? F.replace(/\/+$/, "") : F;
      }, k = _(g.parentDir), B = M.filter((w) => w.requestId !== t && _(w.parentDir) === k).map((w) => w.requestId);
      for (const w of B) {
        if (!x()) break;
        const F = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(F, w, !1, i, n, r, x);
      }
    } finally {
      this.releaseBatchLocks(C);
    }
  }
  async confirmAllChatMedia(e, t, s, i, n, r) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((b) => b.messageId === e), h = d?.turnTrace?.actionExecution;
    if (!d || !h) return;
    const m = (h.pendingMediaAuthorizations?.length ?? 0) > 0, C = ct(h);
    if (!m && !C || m && (!s || !n)) return;
    const x = this.collectMessageBatchLockKeys(l.id, d, h.batchKey);
    if (!this.tryAcquireBatchLocks(x)) return;
    const g = () => this.isCurrentChatSession(l.id, c);
    try {
      const b = (h.pendingMediaAuthorizations ?? []).map((k) => k.requestId);
      for (const k of b) {
        if (!g()) break;
        const B = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(B, k, t, s, i, n, g);
      }
      if (!g()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), _ = M?.turnTrace?.actionExecution;
      M && _ && _.pendingActions && ct(_) && await this.applyChatActionsUnlocked(M, _, _.pendingActions, r, i, !1, g);
    } finally {
      this.releaseBatchLocks(x);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const t = this.history.current.collaborationRoom?.messages.find((s) => s.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return t !== void 0 && this.canUndoChatActions(t) && this.undo();
  }
  collectMessageBatchLockKeys(e, t, s) {
    const i = this.findConvergedCollaborationMessage(t.messageId, t.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      s,
      os(t.turnTrace?.turnId ?? t.messageId, t.messageId),
      i ? rt(i) : void 0
    ).map((r) => JSON.stringify([e, r]));
  }
  tryAcquireBatchLocks(e) {
    if (e.some((t) => this.chatBatchesInFlight.has(t)))
      return !1;
    for (const t of e)
      this.chatBatchesInFlight.add(t);
    return !0;
  }
  releaseBatchLocks(e) {
    for (const t of e)
      this.chatBatchesInFlight.delete(t);
  }
  resolvePostAwaitChatActionTarget(e, t) {
    const s = this.getAuthoritativeProject(), i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      s.id,
      t.batchKey,
      os(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? rt(i) : void 0
    );
    return this.isConvergedBatchSettled(s, n, i) ? { settled: !0 } : { settled: !1, current: s, canonical: i };
  }
  async applyChatActions(e, t, s, i, n, r = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(c.id, e, t.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, t, s, i, n, r, l);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, t, s, i, n, r = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: h, pending: m, warnings: C } = await Ai(s, n, t.batchKey);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, t).settled) return !0;
    const { edits: g, warnings: b } = r ? { edits: [], warnings: [] } : await Cu(h, i);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    const M = this.resolvePostAwaitChatActionTarget(e, t);
    if (M.settled) return !0;
    const { current: _, canonical: k } = M;
    if (!k && this.convergedMessageTargets.get(_.id)?.has(e.messageId))
      return !0;
    const B = !!(k && k.messageId !== e.messageId), w = k?.turnTrace?.actionExecution ?? t, F = k ? B ? {
      ...k,
      content: k.content || e.content,
      roomMessageId: k.roomMessageId ?? e.roomMessageId,
      orcaChatId: k.orcaChatId ?? e.orcaChatId,
      turnTrace: k.turnTrace ? {
        ...k.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : k.turnTrace.toolCalls,
        ...e.turnTrace?.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace?.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace?.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: w
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: w
      } : void 0
    } : {
      ...k,
      ...e,
      turnTrace: e.turnTrace ? {
        ...k.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: k.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : k.turnTrace
    } : e, $ = Wo(_, g, w.batchKey), u = r ? h : h.filter((G) => G.type === "propose_ai_generation"), Z = [...w.pendingMediaAuthorizations ?? [], ...m], N = u.length + Z.length, U = w.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, F, {
      ...w,
      appliedCount: U,
      proposalCount: N,
      pendingActions: u,
      pendingMediaAuthorizations: Z,
      skippedCount: w.skippedCount + C.length + b.length + $.skippedCount,
      warnings: [...w.warnings ?? [], ...C, ...b, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : U ? w.summaryZh : N ? "待确认提案" : "未应用时间轴动作",
      status: U ? "applied" : N ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, t, s, i) {
    const n = this.getAuthoritativeProject();
    if (s.status === "applied") {
      const b = ft(e);
      b.valid || (s = {
        ...s,
        appliedCount: 0,
        skippedCount: s.skippedCount + s.appliedCount,
        status: s.proposalCount ? "proposed" : "skipped",
        summaryZh: s.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...s.warnings ?? [], ...b.issues.map(({ code: M, message: _ }) => `${M}: ${_}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), h = !ct(s) && !s.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      s.batchKey,
      os(t.turnTrace?.turnId ?? t.messageId, t.messageId)
    ) : [s.batchKey], m = (b, M) => {
      if (b.id !== e.id) return b;
      const _ = b.collaborationRoom ?? { ...r, messages: [] }, k = { ...t, turnTrace: { ...t.turnTrace, actionExecution: M } };
      return {
        ...b,
        revision: l,
        updatedAt: c,
        collaborationRoom: {
          ..._,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([..._.executedActionBatchKeys ?? [], ...h])],
          messages: _.messages.some((B) => B.messageId === t.messageId) ? _.messages.map((B) => B.messageId === t.messageId ? k : B) : [..._.messages, k]
        }
      };
    }, C = s.status === "applied" ? { ...s, status: "undone", summaryZh: "已撤销时间轴编辑" } : s, x = m(n, C), g = Yt.parse(m(e, s));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(g), this.history.patchSnapshots((b) => m(b, C)), s.status === "applied" && this.history.execute({ id: `chat:${s.batchKey}`, label: s.summaryZh, apply: () => g }, x), this.publishedRevision = l, this.selectedClipId = g.selectedClipId ?? null, this.playhead = { ...g.playhead }, s.status === "applied") {
        const b = es(n, g);
        b && this.choreographer.startChoreography(
          b,
          this.resolveChoreographyActor(n, g, {
            botId: t.senderId !== "bot" ? t.senderId : t.routedToBotIds[0],
            displayName: t.senderName
          }),
          !1
        );
      }
      this.syncChoreographerLiveState(g), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, t, s) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((g) => g.messageId === e);
    if (!n?.turnTrace) return;
    const r = /* @__PURE__ */ new Map();
    for (const g of n.turnTrace.intermediateMedia ?? [])
      g.authorized && g.playbackUrl && r.set(g.sourceUriOrPath, g);
    for (const g of n.turnTrace.activitySteps ?? [])
      for (const b of g.mediaItems ?? [])
        b.authorized && b.playbackUrl && !r.has(b.sourceUriOrPath) && r.set(b.sourceUriOrPath, b);
    const l = (g) => {
      if (g.authorized && g.playbackUrl) return g;
      const b = r.get(g.sourceUriOrPath);
      return b?.playbackUrl ? {
        ...g,
        authorized: !0,
        playbackUrl: b.playbackUrl,
        ...b.mimeType && !g.mimeType ? { mimeType: b.mimeType } : {},
        ...b.sizeBytes !== void 0 && g.sizeBytes === void 0 ? { sizeBytes: b.sizeBytes } : {}
      } : g;
    }, c = s?.trace ? {
      ...s.trace,
      ...s.trace.intermediateMedia ? { intermediateMedia: s.trace.intermediateMedia.map(l) } : {},
      ...s.trace.activitySteps ? {
        activitySteps: s.trace.activitySteps.map(
          (g) => g.mediaItems?.length ? { ...g, mediaItems: g.mediaItems.map(l) } : g
        )
      } : {}
    } : void 0, d = {
      ...n,
      content: s?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...c,
        state: t,
        ...t === "interrupted" && s?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!s?.trace?.activitySteps && t === "interrupted" && n.turnTrace.activitySteps?.length ? {
          activitySteps: n.turnTrace.activitySteps.map(
            (g) => g.state === "running" ? { ...g, state: "interrupted" } : g
          )
        } : {},
        toolCalls: s?.toolCalls ?? n.turnTrace.toolCalls.map(
          (g) => t === "interrupted" && g.status === "running" ? { ...g, status: "interrupted" } : g
        )
      }
    };
    if (d.content === n.content && JSON.stringify(d.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const h = Pt.parse(d), m = this.allocateNextRevision(), C = (/* @__PURE__ */ new Date()).toISOString(), x = (g) => {
      const b = g.collaborationRoom;
      return g.id !== i.id || !b?.messages.some((M) => M.messageId === e) ? g : {
        ...g,
        revision: m,
        updatedAt: C,
        collaborationRoom: { ...b, messages: b.messages.map((M) => M.messageId === e ? h : M) }
      };
    };
    s?.recordHistory === !1 ? this.history.patchSnapshots(x) : this.history.execute({ label: `更新协作轮次状态 (${t})`, apply: x }), this.publishedRevision = m, this.syncChoreographerLiveState(), this.emit();
  }
  setActivePendingMessageIds(e) {
    this.hasActivePendingTracker = !0, this.activePendingMessageIds = new Set(e);
  }
  ingestLiveMcpEventToChatAndCursors(e, t) {
    const i = this.getAuthoritativeProject().collaborationRoom, n = e.botId?.trim() || i?.defaultResponderBotId || "director-bot";
    if ((e.phase === "start" || e.phase === "progress" || e.phase === "complete") && this.ingestLiveBotToolEvent({
      botId: n,
      displayName: e.displayName,
      toolName: e.toolName,
      status: e.phase === "complete" ? "completed" : "running",
      argsPreview: e.argsHint,
      label: e.summary,
      timestampMs: Date.parse(e.timestampIso) || Date.now()
    }), !i) return;
    const r = i.messages, l = (e.turnTag ? [...r].reverse().find((h) => h.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (h) => h.senderType === "bot" && h.turnTrace?.state === "working" && (!e.botId || h.senderId === e.botId)
    );
    if (!l?.turnTrace) return;
    const c = [...l.turnTrace.activitySteps ?? []], d = [...l.turnTrace.intermediateMedia ?? []];
    if (t) {
      const h = d.findIndex((m) => m.sourceUriOrPath === t.sourceUriOrPath);
      if (h >= 0 ? d[h] = { ...d[h], ...t } : d.push(t), e.phase === "media") {
        const m = `mcp_media_${e.eventId}`;
        c.some((C) => C.stepId === m) || c.push({
          stepId: m,
          kind: "media",
          label: t.caption || t.displayName,
          state: "info",
          mediaItems: [t],
          timestampIso: e.timestampIso
        });
      }
    }
    if (e.phase === "start" || e.phase === "progress" || e.phase === "complete") {
      const h = c.map((C) => C.kind === "tool" && C.toolName === e.toolName && C.state === "running").lastIndexOf(!0), m = {
        stepId: h >= 0 ? c[h].stepId : `mcp_${e.eventId}`,
        kind: "tool",
        label: e.summary || e.toolName,
        toolName: e.toolName,
        state: e.phase === "complete" ? "completed" : "running",
        ...e.argsHint ? { argsPreview: e.argsHint, detail: e.argsHint } : {},
        ...e.phase === "complete" && e.summary ? { outputPreview: e.summary } : {},
        timestampIso: e.timestampIso
      };
      h >= 0 ? c[h] = {
        ...c[h],
        ...m,
        argsPreview: m.argsPreview ?? c[h].argsPreview
      } : c.some((C) => C.stepId === m.stepId) || c.push(m);
    }
    this.updateCollaborationMessageTurnState(
      l.messageId,
      l.turnTrace.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: c,
          ...d.length ? { intermediateMedia: d } : {}
        }
      }
    );
  }
  updateMessageIntermediateMedia(e, t) {
    const i = this.getAuthoritativeProject().collaborationRoom?.messages.find((c) => c.messageId === e);
    if (!i?.turnTrace) return;
    const n = i.turnTrace.intermediateMedia ?? [], r = n.some((c) => c.sourceUriOrPath === t.sourceUriOrPath) ? n.map(
      (c) => c.sourceUriOrPath === t.sourceUriOrPath ? { ...c, ...t } : c
    ) : [...n, t], l = i.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (d) => d.sourceUriOrPath === t.sourceUriOrPath ? { ...d, ...t } : d
        )
      } : c
    );
    this.updateCollaborationMessageTurnState(e, i.turnTrace.state, {
      recordHistory: !1,
      trace: {
        intermediateMedia: r,
        ...l ? { activitySteps: l } : {}
      }
    });
  }
  resolveNativeNeedMeInProject(e, t, s) {
    const n = this.getAuthoritativeProject().collaborationRoom;
    if (!n) return;
    const r = {
      ...e,
      status: "resolved",
      selectedSummary: t,
      resolvedAtIso: s
    }, l = e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`, c = [...n.messages].reverse().find(
      (M) => M.senderType === "bot" && (M.turnTrace?.needMeSnapshots?.some(
        (_) => (_.snapshotId ?? `${_.source}:${_.itemId ?? _.gateId ?? _.approvalId ?? _.sessionId ?? _.question}`) === l
      ) || !e.botId || M.senderId === e.botId)
    ) ?? [...n.messages].reverse().find((M) => M.senderType === "bot");
    if (!c) return;
    const d = c.turnTrace ?? {
      turnId: c.messageId,
      state: "done"
    }, h = [...d.needMeSnapshots ?? []], m = h.findIndex(
      (M) => (M.snapshotId ?? `${M.source}:${M.itemId ?? M.gateId ?? M.approvalId ?? M.sessionId ?? M.question}`) === l
    );
    m >= 0 ? h[m] = r : h.push(r);
    const C = [...d.activitySteps ?? []], x = `needme_${l}`, g = {
      stepId: x,
      kind: "need_me",
      label: `已确认：${t}`,
      state: "completed",
      needMeSnapshot: r,
      timestampIso: s
    }, b = C.findIndex((M) => M.stepId === x);
    b >= 0 ? C[b] = g : C.push(g), this.updateCollaborationMessageTurnState(
      c.messageId,
      d.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: C,
          needMeSnapshots: h
        }
      }
    );
  }
  sanitizeProjectForSave(e, t = Date.now()) {
    const s = this.hasActivePendingTracker ? 6e4 : 9e5, i = new Set(this.teamLiveStatus.filter((r) => r.state === "idle").map((r) => r.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...i.size > 0 ? { idleBotIds: i } : {},
      nowMs: t,
      staleThresholdMs: s
    });
    return !n || !e.collaborationRoom ? e : {
      ...e,
      collaborationRoom: {
        ...e.collaborationRoom,
        messages: n
      }
    };
  }
  buildReconciledWorkingMessages(e, t) {
    const s = e.collaborationRoom;
    if (!s?.messages.length) return null;
    const i = t.nowMs ?? Date.now(), n = t.staleThresholdMs ?? 15 * 6e4;
    let r = !1;
    const l = s.messages.map((c) => {
      const d = c.turnTrace;
      if (!d || d.state !== "working" || t.activePendingMessageIds.has(c.messageId)) return c;
      const h = !!t.idleBotIds?.has(c.senderId), m = d.orcaChatId ? t.activeWorkingChatIds?.has(d.orcaChatId) : !1, C = t.activeWorkingChatIds !== void 0 && !m, x = d.startedAtMs === void 0, g = d.startedAtMs !== void 0 && i - d.startedAtMs > n;
      if (!h && !C && !x && !g)
        return c;
      r = !0;
      const b = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !d.activitySteps?.length && d.toolCalls.length === 0, M = b || g ? d.startedAtMs ?? i : i, _ = d.startedAtMs !== void 0 ? Math.max(d.startedAtMs, M) : M, k = {
        ...d,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: _,
        ...d.activitySteps?.length ? {
          activitySteps: d.activitySteps.map(
            (B) => B.state === "running" ? { ...B, state: "interrupted" } : B
          )
        } : {},
        toolCalls: d.toolCalls.map(
          (B) => B.status === "running" ? { ...B, status: "interrupted" } : B
        )
      };
      return Pt.parse({
        ...c,
        content: b ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: k
      });
    });
    return r ? l : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    const t = this.getAuthoritativeProject(), s = t.collaborationRoom;
    if (!s?.messages.length) return 0;
    const i = this.buildReconciledWorkingMessages(t, e);
    if (!i) return 0;
    const n = i.reduce(
      (c, d, h) => d !== s.messages[h] ? c + 1 : c,
      0
    ), r = this.allocateNextRevision(), l = (c) => c.id !== t.id || !c.collaborationRoom ? c : {
      ...c,
      revision: r,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: i
      }
    };
    return this.history.patchSnapshots(l), this.publishedRevision = r, this.syncChoreographerLiveState(), this.emit(), n;
  }
  dispatchCollaborationRoomTurn(e, t = []) {
    const s = t.length > 0 ? t : Ft(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = on(e.content), n = Ys(i), r = n ? Rt() : this.getCollaborationRoom(s), l = !n && r.roomMode === "local_builtin_studio", c = ql(r, s, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", m = `msg_u_${en(`${r.messages.length}:${e.content}:${d}`).slice(0, 10)}`, C = Pt.parse({
      messageId: m,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: l ? [] : [...c.routedToBotIds],
      sourceCarrier: h,
      createdAtIso: d
    });
    if (!n) {
      const N = l ? Ql : "消息未发送，请通过 Orca 对话连接发送。", U = {
        messageId: `${m}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: N,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([C, U], s), {
        ok: !0,
        statusCode: 200,
        userMessage: C,
        replyMessage: U,
        routedToBotIds: C.routedToBotIds,
        summaryZh: N
      };
    }
    const x = c.routedToBotIds[0], b = s.find((N) => N.botId === x)?.displayName ?? "分镜导演", M = Date.now();
    let _, k = "", B = "ovs.timeline.inspect", w = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const N = this.runDemoCostApprovalScenario();
      B = "ovs_plan_execution", w = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}`, k = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const N = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), U = c.slashCommand === "/grade" ? N || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? N || "副歌重拍再卡紧一点" : N || "优化当前片段节奏与画面表现", G = this.dispatchNaturalLanguageInstruction(U);
      _ = G.patch?.patchId, B = G.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", w = G.summaryZh, k = G.summaryZh;
    }
    const F = Math.max(4, Date.now() - M), $ = `msg_b_${en(`${m}:${x}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, Z = Pt.parse({
      messageId: $,
      senderType: "bot",
      senderId: x,
      senderName: b,
      content: c.isOfflineBuiltin ? `本地预览：${k}` : k,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ..._ ? { linkedProposalId: _ } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${b}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${b}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${b}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${$}`,
            toolName: B,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: u,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: F,
            status: "succeeded",
            outputSummary: w
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([C, Z], s), {
      ok: !0,
      statusCode: 200,
      userMessage: C,
      replyMessage: Z,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: k,
      ..._ ? { linkedPatchId: _ } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return ld(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return dd(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, t = e.id, s = this.allocateNextRevision(), i = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = s, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== t ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, t = e.id, s = this.allocateNextRevision(), i = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = s, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== t ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function Xo(f, e) {
  let t = !0, s = !1, i;
  const n = async () => {
    if (!(!t || s || document.hidden)) {
      window.clearTimeout(i), s = !0;
      try {
        await f(() => t);
      } catch {
      } finally {
        s = !1, t && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    t = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function ji(f, e, t, s) {
  const i = e?.turnTrace?.actionExecution;
  e && i && ct(i) && f.getSnapshot().project.permissionMode !== "plan_only" && (await s?.(), await f.adoptChatActions(
    e.messageId,
    t?.importActionLocalMedia,
    t?.prepareChatMedia
  ));
}
function Uu(f, e, t, s) {
  const i = Math.max(1, t), n = Math.max(1, Math.floor(s)), r = Math.max(0, Math.floor(f)) % n, l = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (r + l) % n;
}
const Ut = [];
function J(f) {
  const e = I.useRef(f);
  return e.current = f, I.useCallback((...t) => e.current(...t), []);
}
async function Fu(f) {
  const { action: e, options: t, store: s, hostAdapter: i, boundProjectPath: n, bindProject: r } = f;
  let l = n ?? s.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(l) && (l = null), !l && i?.bindAndWatchProjectFile && (l = await r(), !l))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!i?.runGitHubAction)
    return s.setGitHubBinding({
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
    const c = t?.repoFullName?.trim(), d = await i.runGitHubAction({
      action: e,
      projectFilePath: l,
      ...c ? { repoFullName: c } : {},
      ...t?.branchName ? { branchName: t.branchName } : {},
      ...t?.commitMessage ? { commitMessage: t.commitMessage } : {},
      ...t?.prTitle ? { prTitle: t.prTitle } : {}
    });
    if (s.setGitHubBinding(d.binding), d.ok) {
      const h = [];
      return d.repoUrl && h.push(d.repoUrl), d.commitSha && h.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && h.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? h.length > 0 && !h.every((C) => d.message.includes(C)) ? `${d.message}（${h.join(" · ")}）` : d.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ns(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ns(c)
    };
  }
}
const Xs = 10 * 6e4, Hu = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Yo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Xl,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Di({
  store: f,
  hostAdapter: e,
  carrierMode: t = "desktop-standalone",
  initialLocale: s = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: l = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: m = !1,
  initialTeamWizardTab: C = "import-group",
  initialProvisioningMode: x = "safe_bridge_guided",
  initialExistingGroups: g,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: _ = null,
  initialRoomMessages: k,
  initialVirtualGroupRelayStatus: B = null,
  initialTheme: w = "dark",
  botClockNowMs: F
} = {}) {
  const $ = I.useMemo(
    () => Jl(t),
    [t]
  ), u = I.useMemo(
    () => f ?? new Lu(),
    [f]
  ), Z = I.useRef(null), [N, U] = I.useState(
    () => u.getSnapshot()
  ), [G, de] = I.useState(s), [me, be] = I.useState(w), [oe, Ae] = I.useState(
    r
  ), [Me, j] = I.useState(0), A = nu(Z, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: oe
  }), [W, we] = I.useState(
    l
  ), [Ee, xe] = I.useState(
    c
  ), [Je, Ge] = I.useState(!1), [ze, Ie] = I.useState(!1), [rs, Rs] = I.useState([]), [P, D] = I.useState(!1), [H, V] = I.useState(null), [q, Q] = I.useState(!1), [pe, Y] = I.useState(null), [ge, ee] = I.useState(!1), z = I.useRef(0), re = I.useRef(0), [_e, Xe] = I.useState(!0), [Ye, lt] = I.useState(!1), [Ne, Ze] = I.useState(
    b
  ), [so, oo] = I.useState(
    h
  ), [ra, $e] = I.useState(null), [ca, Ke] = I.useState("info"), [la, yt] = I.useState(null), [da, cs] = I.useState(() => /* @__PURE__ */ new Set()), no = I.useRef(/* @__PURE__ */ new Set()), [io, pn] = I.useState(
    m
  ), [ua, pa] = I.useState(C), [bt, ao] = I.useState(x), [hn, mn] = I.useState(() => g ?? []), [ha, gn] = I.useState(!1), [ma, Ht] = I.useState(!1), [ro, ga] = I.useState(null), ls = I.useRef(0), dt = I.useRef(/* @__PURE__ */ new Set()), [fn, xs] = I.useState(
    () => /* @__PURE__ */ new Set()
  ), co = e?.onProviderNeedsMeCard;
  I.useEffect(() => {
    if (!co) return;
    const o = co((a) => {
      u.upsertPendingNeedsMeCard(a);
    });
    return () => {
      o?.();
    };
  }, [co, u]);
  const lo = e?.onVaultBalanceUpdated;
  I.useEffect(() => {
    if (!lo) return;
    const o = lo((a) => {
      Ls((p) => {
        const v = p.find((S) => S.providerId === a.providerId);
        if (v?.lastBalance && Date.parse(v.lastBalance.checkedAtIso) > Date.parse(a.balance.checkedAtIso))
          return p;
        const y = a.record ?? (v ? { ...v, lastBalance: a.balance } : null);
        return y ? [...p.filter((S) => S.providerId !== a.providerId), y] : p;
      });
    });
    return () => {
      o?.();
    };
  }, [lo]);
  const fa = I.useCallback(
    (o) => {
      u.upsertPendingNeedsMeCard(o);
    },
    [u]
  ), va = I.useCallback(
    (o) => {
      u.removePendingNeedsMeCard(o);
    },
    [u]
  ), _s = (o) => {
    ls.current++, ga(o);
  }, [ya, et] = I.useState(null), [ba, ut] = I.useState("info"), [Ia, uo] = I.useState(!1), [Ca, po] = I.useState(!1), [ka, tt] = I.useState(null), [vn, ho] = I.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [yn, bn] = I.useState(), Gt = I.useRef(), [Sa, Pa] = I.useState(
    null
  );
  I.useEffect(() => {
    let o = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !o && a && typeof a.healthy == "boolean" && Pa(a);
      }).catch(() => {
      }), () => {
        o = !0;
      };
  }, [e]);
  const [Ta, Ma] = I.useState(null), [mo, In] = I.useState({}), [Ra, xa] = I.useState([]), [Be, _a] = I.useState("local"), [go, fo] = I.useState([]), [Ba, Cn] = I.useState(!1), [vo, Bs] = I.useState([]), [Aa, kn] = I.useState(!1), [pt, yo] = I.useState(null), [xt, zt] = I.useState(null), [ds, Kt] = I.useState(null), [wa, Vt] = I.useState(!1), [Ea, As] = I.useState([]), [Na, ws] = I.useState({}), [Oa, Sn] = I.useState(!1), [Es, ja] = I.useState(!1), [Da, bo] = I.useState(!1), [$a, Pn] = I.useState("soul"), [La, Tn] = I.useState(null), [Io, Ns] = I.useState(B), st = I.useRef(0), Mn = I.useRef(null), Ce = I.useRef(/* @__PURE__ */ new Map()), Os = I.useRef(() => {
  });
  I.useEffect(() => {
    const o = Mn.current;
    o !== null && (o.projectId !== N.project.id || o.epoch !== N.projectChatEpoch || o.store !== u) && (st.current += 1, Ns(null)), Mn.current = {
      projectId: N.project.id,
      epoch: N.projectChatEpoch,
      store: u
    };
    const a = Ce.current;
    return () => {
      a.clear(), Ce.current = /* @__PURE__ */ new Map(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [N.project.id, N.projectChatEpoch, u]);
  const [Ua, Fa] = I.useState([]), [ve, js] = I.useState(
    () => _ && _.length > 0 ? _ : Ft(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Ha, Rn] = I.useState(
    void 0
  ), [Co, ko] = I.useState(
    i
  ), [Zt, Ds] = I.useState(
    n
  ), [Ga, za] = I.useState(null), [Ka, xn] = I.useState("otio"), [_t, Va] = I.useState(!1), [ot, We] = I.useState(
    d
  ), [Za, Wa] = I.useState(50), [Bt, ht] = I.useState(null), [us, At] = I.useState(null), [$s, Le] = I.useState(!1), [So, _n] = I.useState(!1), [qa, Ls] = I.useState([]), [Bn, An] = I.useState(!1), [ne, It] = I.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Te = I.useRef(ne);
  Te.current = ne;
  const Ue = `${N.project.id}\0${ne ?? ""}`, Pe = I.useRef(Ue);
  Pe.current = Ue;
  const [wn, nt] = I.useState(() => ({ scopeKey: Ue, urls: {} })), Po = wn.scopeKey === Ue ? wn.urls : {}, ue = I.useRef(Po);
  ue.current = Po;
  const [En, To] = I.useState(() => ({ scopeKey: Ue, statuses: {} })), Qa = En.scopeKey === Ue ? En.statuses : {}, Nn = I.useCallback((o) => {
    if (o.length === 0) return;
    const a = Pe.current;
    ue.current = { ...ue.current, ...Object.fromEntries(o) }, nt((p) => {
      const v = p.scopeKey === a ? p.urls : {};
      return {
        scopeKey: a,
        urls: { ...v, ...Object.fromEntries(o) }
      };
    });
  }, []), Ja = I.useCallback(
    async (o, a) => {
      const p = Pe.current, v = ue.current[o];
      v && ts.evictByUrl(v);
      const y = (S) => {
        if (Pe.current !== p) return;
        const T = ue.current[o];
        if (S) {
          if (T && T !== S && ts.evictByUrl(T), T === S) return;
          ue.current = { ...ue.current, [o]: S }, nt((R) => {
            if (Pe.current !== p) return R;
            const L = R.scopeKey === p ? R.urls : {};
            return L[o] === S ? R : { scopeKey: p, urls: { ...L, [o]: S } };
          });
          return;
        }
        if (T && ts.evictByUrl(T), !(o in ue.current)) return;
        const E = { ...ue.current };
        delete E[o], ue.current = E, nt((R) => {
          if (Pe.current !== p) return R;
          const L = R.scopeKey === p ? R.urls : {};
          if (!(o in L)) return R;
          const X = { ...L };
          return delete X[o], { scopeKey: p, urls: X };
        });
      };
      if (!e)
        return { uri: o, playbackUrl: null, cause: "unknown", message: "宿主适配器不可用" };
      try {
        if (e.resolveMediaPlaybackUrlDetail) {
          const S = await e.resolveMediaPlaybackUrlDetail(o, a);
          return Pe.current !== p ? { uri: o, playbackUrl: null, cause: "expired", message: "工程已切换" } : (y(S.playbackUrl), S);
        }
        if (e.resolveMediaPlaybackUrl) {
          const S = await e.resolveMediaPlaybackUrl(o);
          return Pe.current !== p ? { uri: o, playbackUrl: null, cause: "expired", message: "工程已切换" } : (y(S ?? null), S ? { uri: o, playbackUrl: S } : { uri: o, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: o, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (S) {
        y(null);
        const T = (S instanceof Error ? S.message : String(S ?? "")).toUpperCase(), E = T.includes("UNAUTHORIZED") || T.includes("SANDBOX_VIOLATION") || T.includes("INVALID_FILE_PATH") ? "unauthorized" : T.includes("ENOENT") ? "missing_file" : "unknown";
        return {
          uri: o,
          playbackUrl: null,
          cause: E,
          message: S instanceof Error ? S.message : String(S)
        };
      }
    },
    [e]
  ), [On, qe] = I.useState(), Wt = I.useRef(!1), Us = I.useMemo(() => {
    const o = /* @__PURE__ */ new Set(), a = [
      ...N.project.tracks,
      ...(N.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of a)
      for (const v of p.clips)
        for (const y of [v.mediaRef, ...v.takes.map((S) => S.mediaRef)])
          y.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(y.uri) && o.add(y.uri);
    return o;
  }, [N.project.tracks, N.project.timelines]), Mo = I.useMemo(
    () => [...Us].sort().join("\0"),
    [Us]
  ), Fs = I.useRef(Us);
  Fs.current = Us, I.useEffect(() => {
    ue.current = {}, nt(
      (o) => o.scopeKey === Ue ? o : { scopeKey: Ue, urls: {} }
    ), To(
      (o) => o.scopeKey === Ue ? o : { scopeKey: Ue, statuses: {} }
    );
  }, [Ue]), I.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((o) => {
        if (o.projectScope && o.projectScope !== Pe.current || !Fs.current.has(o.originalUri)) return;
        const a = Pe.current, p = ue.current[o.originalUri];
        p && p !== o.proxyUrl && ts.evictByUrl(p), ue.current = { ...ue.current, [o.originalUri]: o.proxyUrl }, nt((v) => {
          const y = v.scopeKey === a ? v.urls : {};
          return y[o.originalUri] === o.proxyUrl ? v : {
            scopeKey: a,
            urls: { ...y, [o.originalUri]: o.proxyUrl }
          };
        }), To((v) => {
          const y = v.scopeKey === a ? v.statuses : {};
          return y[o.originalUri] === "ready" ? v : {
            scopeKey: a,
            statuses: { ...y, [o.originalUri]: "ready" }
          };
        });
      });
  }, [e]), I.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((o) => {
        if (o.projectScope && o.projectScope !== Pe.current || !Fs.current.has(o.originalUri)) return;
        const a = Pe.current;
        if (To((p) => {
          const v = p.scopeKey === a ? p.statuses : {};
          return v[o.originalUri] === o.status ? p : {
            scopeKey: a,
            statuses: { ...v, [o.originalUri]: o.status }
          };
        }), o.status === "ready" && o.proxyUrl) {
          const p = ue.current[o.originalUri];
          p && p !== o.proxyUrl && ts.evictByUrl(p), ue.current = { ...ue.current, [o.originalUri]: o.proxyUrl }, nt((v) => {
            const y = v.scopeKey === a ? v.urls : {};
            return y[o.originalUri] === o.proxyUrl ? v : {
              scopeKey: a,
              urls: { ...y, [o.originalUri]: o.proxyUrl }
            };
          });
        }
      });
  }, [e]), I.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((o) => {
        if (o.projectScope && o.projectScope !== Pe.current || !Fs.current.has(o.originalUri)) return;
        const a = Pe.current, p = ue.current[o.originalUri];
        if (p && p !== o.playbackUrl && ts.evictByUrl(p), o.playbackUrl) {
          if (ue.current[o.originalUri] === o.playbackUrl) return;
          ue.current = { ...ue.current, [o.originalUri]: o.playbackUrl }, nt((v) => {
            if (Pe.current !== a) return v;
            const y = v.scopeKey === a ? v.urls : {};
            return {
              scopeKey: a,
              urls: { ...y, [o.originalUri]: o.playbackUrl }
            };
          });
        } else {
          if (!(o.originalUri in ue.current)) return;
          const v = { ...ue.current };
          delete v[o.originalUri], ue.current = v, nt((y) => {
            if (Pe.current !== a) return y;
            const S = y.scopeKey === a ? y.urls : {};
            if (!(o.originalUri in S)) return y;
            const T = { ...S };
            return delete T[o.originalUri], { scopeKey: a, urls: T };
          });
        }
      });
  }, [e]), I.useEffect(() => {
    if (!e || !Mo) return;
    const a = Mo.split("\0").filter(Boolean).filter((S) => !ue.current[S]);
    if (a.length === 0) return;
    let p = !0;
    const v = Ue, y = (S) => {
      !p || S.length === 0 || nt((T) => {
        if (Pe.current !== v) return T;
        const E = T.scopeKey === v ? T.urls : {};
        return {
          scopeKey: v,
          urls: { ...E, ...Object.fromEntries(S) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(a.slice(0, 200)).then((S) => {
        if (!p || !S) return;
        const T = Object.entries(S).filter(
          ([, E]) => typeof E == "string" && E.length > 0
        );
        y(T);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const S = e.resolveMediaPlaybackUrl;
      Promise.all(
        a.slice(0, 64).map(async (T) => {
          try {
            const E = await S(T);
            return E ? [T, E] : null;
          } catch {
            return null;
          }
        })
      ).then((T) => {
        const E = T.filter((R) => R !== null);
        y(E);
      });
    }
    return () => {
      p = !1;
    };
  }, [e, Mo, Ue]), I.useEffect(() => {
    if (Zt) return;
    let o = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      o && _n(a);
    }).catch(() => {
      o && _n(!1);
    }), () => {
      o = !1;
    };
  }, [e, Zt]);
  const Ro = I.useCallback(
    async (o) => {
      if (!e?.fetchVaultProviderBalance) return;
      const a = await e.fetchVaultProviderBalance(o), p = a.lastBalance ?? a.balance;
      Ls((v) => {
        const y = v.find((T) => T.providerId === o), S = a.record ?? (y ? { ...y, lastBalance: p } : null);
        return S ? [...v.filter((T) => T.providerId !== o), S] : v;
      });
    },
    [e]
  ), [Xa, jn] = I.useState(!1), [Ya, se] = I.useState(null), [er, ce] = I.useState(null), [Oe, wt] = I.useState(
    M
  ), [Dn, Ct] = I.useState(!1), [tr, sr] = I.useState(null), [$n, Et] = I.useState(null), [or, qt] = I.useState(!1), [nr, je] = I.useState(
    null
  );
  I.useEffect(() => (U(u.getSnapshot()), u.subscribe(() => {
    const o = u.getSnapshot();
    U(o);
    const a = o.project.orcaConnection?.boundProjectPath ?? null;
    a && (Te.current = a, It((p) => p === a ? p : a)), Pe.current = `${o.project.id}\0${a ?? Te.current ?? ""}`;
  })), [u]), I.useEffect(() => {
    if (!e) return;
    let o = !0;
    const a = e.subscribeProjectSync((y) => {
      u.mergeExternalProjectDocument(y);
    }), p = e.subscribeProjectFileChanges?.((y) => {
      y.filePath && It(y.filePath), y.project ? (y.liveSession ? u.applyLiveProjectDocument(y.project) : u.mergeExternalProjectDocument(y.project), Et(`已同步外部更新：${y.filePath.split(/[/\\]/).pop()}`)) : y.error && u.setOrcaConnection({
        liveSyncPhase: y.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: y.error
      }, !1);
    }), v = e.onThemeChange((y) => {
      be(y);
    });
    return e.discoverStudioBots && !_ ? (Ct(!0), e.discoverStudioBots({ activeProjectPath: ne }).then((y) => {
      if (!o) return;
      Gt.current = y.groupBindingSignature;
      const S = Array.isArray(y?.discoveredBots) ? y.discoveredBots : [];
      wt(y), js(S), Rn(y?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!y?.runtimeReachable,
        connectedBotNames: S.filter(vi).map((T) => T.botId)
      }, !1), u.syncDiscoveredStudioBots(S);
    }).catch(() => {
      o && wt(Yo);
    }).finally(() => {
      o && Ct(!1);
    })) : e.probeOrcaHost && !M && (Ct(!0), e.probeOrcaHost().then((y) => {
      o && (wt(y), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: y.runtimeReachable
      }, !1));
    }).catch(() => {
      o && wt(Yo);
    }).finally(() => {
      o && Ct(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((y) => {
      o && (sr(y), y.boundProjectPath && (Te.current = y.boundProjectPath, It(y.boundProjectPath)));
    }).catch(() => {
    }), () => {
      o = !1, a(), p?.(), v();
    };
  }, [e, u, M]), I.useEffect(() => {
    if (!e) return;
    let o = !0;
    return e.listOrchestrationEnvironments && Oe?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      o && Array.isArray(a) && xa(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Oe?.runtimeReachable ? (Cn(!0), e.listInstalledAgentEngines({ environmentId: Be }).then((a) => {
      !o || !Array.isArray(a) || (fo(a), a.length > 0 && yo(
        (p) => p && a.some((v) => v.agentId === p) ? p : a.find((v) => v.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      o && fo([]);
    }).finally(() => {
      o && Cn(!1);
    })) : Oe?.runtimeReachable || (fo([]), Bs([])), () => {
      o = !1;
    };
  }, [e, Oe?.runtimeReachable, Be]), I.useEffect(() => {
    if (!e?.listAgentEngineModels || !Oe?.runtimeReachable || !pt) {
      Bs([]);
      return;
    }
    let o = !0;
    return kn(!0), e.listAgentEngineModels({
      environmentId: Be,
      agentId: pt
    }).then((a) => {
      if (!o || !Array.isArray(a)) return;
      Bs(a);
      const p = a.find((v) => v.modelId === xt) ?? a.find((v) => v.isDefault) ?? a[0];
      p ? (zt(p.modelId), Kt(
        (v) => v && p.efforts.includes(v) ? v : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (zt(null), Kt(null));
    }).catch(() => {
      o && Bs([]);
    }).finally(() => {
      o && kn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Oe?.runtimeReachable, Be, pt]), I.useEffect(() => {
    if (typeof window > "u") return;
    const o = (a) => {
      const p = a.target;
      p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable) || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "o" ? (a.preventDefault(), li()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? u.redo() : u.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [u]), I.useEffect(() => {
    if (typeof window > "u" || A.expandedZone === "none") return;
    const o = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (T) => {
      if (!T || typeof HTMLElement > "u" || !(T instanceof HTMLElement)) return !1;
      const E = T.tagName;
      return E === "INPUT" || E === "TEXTAREA" || E === "SELECT" || T.isContentEditable ? !0 : !!T.closest?.('[contenteditable="true"]');
    }, v = (T) => {
      if (!T || typeof Element > "u" || !(T instanceof Element)) return !1;
      if (T.closest?.(o))
        return !0;
      try {
        if (T.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, y = () => {
      if (typeof document > "u") return !1;
      const T = Z.current ? [Z.current, document] : [document];
      for (const E of T) {
        if (E.querySelector(a))
          return !0;
        try {
          if (E.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, S = (T) => {
      T.key === "Escape" && (T.defaultPrevented || Co || Zt || so || io || W || Ee || Je || Ne || ze || p(T.target) || v(T.target) || typeof document < "u" && (p(document.activeElement) || v(document.activeElement)) || y() || (T.preventDefault(), A.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", S, !1), () => window.removeEventListener("keydown", S, !1);
  }, [
    A.expandedZone,
    A.restoreExpandedZone,
    Co,
    Zt,
    so,
    io,
    W,
    Ee,
    Je,
    Ne,
    ze
  ]);
  const Ln = I.useRef(N.projectLoadEpoch);
  I.useEffect(() => {
    Ln.current !== N.projectLoadEpoch && (Ln.current = N.projectLoadEpoch, Le(!1), qe(void 0));
  }, [N.projectLoadEpoch]), I.useEffect(() => {
    if (!$s) return;
    const o = Math.max(1, N.project.settings.fps), a = u.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), v = p();
    let y = a, S = 0, T = !1;
    const E = () => {
      if (T) return;
      const R = Math.max(1, hu(u.getSnapshot().project, 15)), L = Uu(a, p() - v, o, R);
      L !== y && (y = L, u.scrubPlayhead(le(L, o))), S = requestAnimationFrame(E);
    };
    return S = requestAnimationFrame(E), () => {
      T = !0, cancelAnimationFrame(S);
    };
  }, [$s, N.project.settings.fps, N.project.activeTimelineId, u]);
  const { project: O } = N, Qt = O.costLedger?.length ?? 0, Hs = I.useRef({
    projectId: O.id,
    count: Qt
  });
  I.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let o = !0;
    return e.listVaultSecrets().then((a) => {
      o && Ls(
        (p) => a.records.map((v) => {
          const y = p.find((S) => S.providerId === v.providerId);
          return y?.lastBalance && y.maskedPreview === v.maskedPreview && (!v.lastBalance || Date.parse(y.lastBalance.checkedAtIso) > Date.parse(v.lastBalance.checkedAtIso)) ? { ...v, lastBalance: y.lastBalance } : v;
        })
      );
    }).catch(() => {
    }), () => {
      o = !1;
    };
  }, [e, Zt]), I.useEffect(() => {
    const o = Hs.current;
    if (o.projectId !== O.id) {
      Hs.current = { projectId: O.id, count: Qt };
      return;
    }
    if (Qt <= o.count) {
      Hs.current = { projectId: O.id, count: Qt };
      return;
    }
    const a = (O.costLedger ?? []).slice(o.count);
    Hs.current = { projectId: O.id, count: Qt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && a.some(
      (p) => p.providerId === "fal" && (p.actualCostUsd ?? 0) > 0
    ) && Ro("fal").catch(() => {
    });
  }, [
    O.id,
    O.costLedger,
    Qt,
    e,
    Ro
  ]);
  const kt = Ps(O), xo = kt?.id === On?.clipId ? kt?.takes.find((o) => o.id === On?.takeId) : void 0, ir = kt && xo ? { ...kt, mediaRef: xo.mediaRef } : kt, Un = O.nodeGraphs.find((o) => o.id === kt?.nodeGraphId) ?? O.nodeGraphs[0] ?? null, ps = O.pendingBotPatches ?? Ut, Fn = async (o) => {
    if (!(Bn || !e?.importMediaFiles)) {
      An(!0);
      try {
        const a = await e.importMediaFiles(o);
        if (!a.length || u.getSnapshot().project.id !== O.id) return;
        if (u.importMediaFiles(a)) {
          Nn(a.map((v) => [v.filePath, v.playbackUrl]));
          const p = Ps(u.getSnapshot().project);
          p && u.scrubPlayhead(p.timelineStart), se(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        ce(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        An(!1);
      }
    }
  }, Hn = (o, a) => {
    const p = o.takeCandidates ?? [];
    u.addFalTakeCandidates(p, a), Nn(
      p.flatMap((v) => {
        const y = o.playbackUrls?.[v.id];
        return y ? [[v.mediaRef.uri, y]] : [];
      })
    );
  }, ar = async (o) => {
    if (!So || !e?.falRunQueue || Wt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Wt.current = !0;
    try {
      const a = await e.falRunQueue(o);
      return a.ok && u.getSnapshot().project.id === o.projectId && (a.ledgerEntry && u.recordExternalGenerationCost(a.ledgerEntry), Hn(a, o.durationSec ?? 5)), a;
    } finally {
      Wt.current = !1;
    }
  }, rr = async () => {
    if (Wt.current) return;
    const a = u.getSnapshot().activeExecutionPlan?.steps.some((T) => T.enabledByUser && !T.cacheHit && T.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !So || !a) {
      const T = await u.executeActivePlanDemo();
      T && se(`离线演示 · ${T.messageZh}`);
      return;
    }
    const p = O.modelPoolConfig ?? sn, v = id(p.customFalEndpoints).filter((T) => T.modality === "video" && p.enabledModelIds.includes(T.modelId));
    Wt.current = !0;
    const y = [];
    let S = "";
    try {
      se("正在生成真实候选镜头…");
      const T = await u.executeActivePlanWithFal(async (E, R) => {
        const L = v.find((te) => te.modelId === E.providerId) ?? v.find((te) => te.category === "text-to-video");
        if (!L)
          return S = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: S } };
        const X = Math.min(45, Math.max(2, R?.clipDurationSec ?? 5)), K = R?.params, ae = await e.falRunQueue({
          projectId: O.id,
          clipId: E.targetClipIds[0] ?? "new-shot",
          prompt: R?.prompt || E.labelZh,
          endpointIds: [L.modelId],
          durationSec: X,
          resolution: "480p",
          confirmedMaxCostUsd: E.estimatedCostUsd,
          startImageUrl: typeof K?.startImageUrl == "string" ? K.startImageUrl : void 0,
          videoUrl: typeof K?.videoUrl == "string" ? K.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ae.ok ? y.push({ result: ae, durationSec: X }) : S = ae.messageZh, {
          ledger: ae.ledgerEntry,
          result: {
            ok: ae.ok,
            actualCostUsd: ae.settledCostUsd,
            outputUri: ae.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: ae.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== O.id) return;
      for (const E of y) Hn(E.result, E.durationSec);
      se(S || T?.messageZh || "生成任务未完成。");
    } catch (T) {
      ce(T instanceof Error ? T.message : "无法执行生成计划。");
    } finally {
      Wt.current = !1;
    }
  }, Nt = O.pendingNeedsMeCards ?? Ut, Gn = O.conflictSessions ?? Ut, zn = O.conflictAuditLog ?? Ut, cr = O.rolledBackAuditIds ?? Ut, lr = I.useMemo(
    () => N.botProposals.filter((o) => o.takeId !== "take_hero_runway_02"),
    [N.botProposals]
  ), hs = I.useMemo(
    () => iu(
      O.botPresence,
      N.ephemeralBotPresence
    ),
    [O.botPresence, N.ephemeralBotPresence]
  ), dr = O.botActions ?? Ut;
  I.useEffect(() => (_t ? (u.flushBotChoreography(), u.setCursorsPaused(!0)) : u.setCursorsPaused(!1), () => {
    u.flushBotChoreography(), u.setCursorsPaused(!0);
  }), [u, _t]);
  const [ur, Kn] = I.useState(
    () => F ?? Date.now()
  ), _o = F ?? ur;
  I.useEffect(() => {
    if (F !== void 0 || _t || hs.length === 0) return;
    Kn(Date.now());
    const o = setInterval(() => {
      Kn(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [F, _t, hs]);
  const pr = hs.filter(
    (o) => au(o, _o)
  ).length, Bo = us?.patch ?? (Bt ? ps.find((o) => o.patchId === Bt) : ps.find((o) => !!o.gradeParams)) ?? null;
  I.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const o of Nt)
        o.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(o);
  }, [e, Nt]);
  const Ao = I.useMemo(() => {
    const o = O.collaborationRoom ?? Rt(
      ve,
      k ?? [],
      O.defaultResponderBotId
    );
    return o.messages.length === 0 && k && k.length > 0 ? { ...o, messages: [...k] } : o;
  }, [
    O.collaborationRoom,
    O.defaultResponderBotId,
    ve,
    k
  ]), De = Ao.defaultResponderBotId ?? O.defaultResponderBotId ?? ve.find((o) => o.isDefaultLead)?.botId ?? ve[0]?.botId ?? null, hr = ve.find((o) => o.botId === De) ?? null, ke = I.useMemo(
    () => ve.filter(vi),
    [ve]
  ), mt = De ?? ke[0]?.botId ?? null, Jt = mt ? Na[mt] ?? null : null;
  I.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const o = e.syncGroupHistory, a = O.id;
    return bn(void 0), Xo(async (p) => {
      const v = u.getSnapshot().projectLoadEpoch, y = Gt.current, S = ls.current, T = await o({ projectId: a }), E = () => p() && u.isCurrentProject(a, v) && S === ls.current;
      if (E() && !T.stale && !T.error && y === Gt.current) {
        Gt.current = T.bindingSignature, bn(T.groupTitle);
        const R = Ce.current, L = /* @__PURE__ */ new Map();
        for (const [K, ae] of R)
          u.getCollaborationRoom().messages.some((te) => te.messageId === K && te.turnTrace?.state === "working") && L.set(K, ae);
        if (u.setActivePendingMessageIds(new Set(Ce.current.keys())), await u.mergeOrcaGroupHistory(T.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => E() && T.bindingSignature === Gt.current
        }), !E()) return;
        const X = u.getCollaborationRoom().messages;
        for (const [K, ae] of L)
          if (!X.some((te) => te.messageId === K && te.turnTrace?.state === "working")) {
            const te = u.findConvergedCollaborationMessage(K, ae.target.turnTag) ?? X.find((Se) => Se.messageId === K);
            if (await ji(u, te, e, Xt), !E()) return;
            R.delete(K);
          }
        u.setActivePendingMessageIds(new Set(R.keys())), u.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(R.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, u, O.id, N.projectChatEpoch, ro]), I.useEffect(() => {
    const o = new Set(Ce.current.keys());
    u.setActivePendingMessageIds(o), u.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: o,
      staleThresholdMs: 15 * 6e4
    });
  }, [u, N.project.id, N.projectLoadEpoch]);
  const Gs = ke.length > 0;
  I.useEffect(() => {
    u.setTeamLiveStatus([]);
    const o = e?.getTeamLiveStatus;
    if (!(!o || !Gs))
      return Xo(async (a) => {
        const p = u.getSnapshot().projectLoadEpoch, v = ls.current, y = await o({ projectId: O.id });
        if (a() && !y.stale && v === ls.current && u.isCurrentProject(O.id, p)) {
          u.setTeamLiveStatus(y.members);
          const S = new Set(y.members.filter((R) => R.state === "idle").map((R) => R.botId)), T = new Set(y.members.filter((R) => R.state === "working" && R.activeChatId).map((R) => R.activeChatId)), E = new Set(Ce.current.keys());
          u.setActivePendingMessageIds(E), u.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: E,
            idleBotIds: S,
            activeWorkingChatIds: T
          });
        }
      }, 2e3);
  }, [e, u, O.id, N.projectChatEpoch, Gs, ro]), I.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const o = e.pollRoomReplies, a = Ce.current;
    let p = !1, v = !1, y, S = 1 / 0;
    const T = () => !p && u.isCurrentChatSession(O.id, N.projectChatEpoch), E = async (X, K, ae = !1, te) => {
      if (!T() || te !== void 0 && st.current !== te)
        return;
      const { turnTag: Se, botName: ye } = X.target, ie = K.status === "working";
      if (K.interimText?.trim() && (X.interimText = K.interimText), K.status === "failed") {
        if (!ae && !Hu.test(K.error ?? "") && ++X.failures < 3) return;
        X.blocked = !0;
      } else
        X.failures = 0, ie && (X.expiresAt = Math.min(X.maxWallClockAt, Date.now() + Xs));
      const Fe = K.activitySteps?.length ? K.activitySteps.map((he) => {
        if (he.kind !== "tool" || !he.detail) return he;
        const it = Mi(he.detail);
        return it ? { ...he, detail: it } : { ...he, detail: void 0 };
      }) : void 0, Re = Fe?.filter((he) => he.kind === "tool") ?? [], Dt = Fe?.map((he) => he.kind === "tool" && he.state === "running").lastIndexOf(!0) ?? -1, ll = K.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Dt >= 0 ? `正在运行：${Fe?.[Dt]?.label}（第 ${Dt + 1} 步）` : `正在思考下一步…${Fe?.length ? `（已记录 ${Fe.length} 步）` : ""}`, St = `msg_orca_${Se}`, Ks = {
        recordHistory: !1,
        content: ie ? X.interimText : K.status === "done" ? K.replyText || `「${ye}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [X.interimText, `无法获取「${ye}」的回复：${K.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Fe ? { activitySteps: Fe } : {},
          ...K.intermediateMedia?.length ? { intermediateMedia: K.intermediateMedia } : {},
          ...K.needMeSnapshots?.length ? { needMeSnapshots: K.needMeSnapshots } : {},
          thinkingSummary: ie ? ll : K.thinkingSummary,
          agentStatusDetail: K.agentStatusDetail ?? (ie ? "thinking" : K.status),
          completedAtMs: ie ? void 0 : Date.now()
        },
        toolCalls: K.toolCalls.length ? K.toolCalls.map((he, it) => {
          const { name: gt, state: Is } = he, $t = he, pi = Re[it]?.toolName === gt ? Re[it] : Re.find((hi) => hi.toolName === gt && !!hi.detail), Uo = Mi(
            $t.argsPreview ?? $t.args ?? $t.input ?? $t.detail ?? pi?.detail
          );
          return {
            callId: `${Se}_${it}`,
            toolName: gt,
            argsPreview: Uo,
            outputSummary: Is,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Is) ? "failed" : /done|success|complete|finish/i.test(Is) ? "succeeded" : ie ? "running" : "interrupted"
          };
        }) : void 0
      };
      if (K.status === "done") {
        const he = u.getCollaborationRoom().messages.find((Uo) => Uo.messageId === St), it = he ? void 0 : u.findConvergedCollaborationMessage(St, Se), gt = he ?? it, Is = it && !K.replyText?.trim() ? it.content : Ks.content ?? gt?.content, $t = gt?.turnTrace ?? { turnId: Se, state: "done", toolCalls: [] };
        (!gt || !!he && !he?.turnTrace || await u.receiveChatActionReply({
          ...gt,
          messageId: St,
          content: Is ?? gt.content,
          turnTrace: {
            ...$t,
            ...Ks.trace,
            turnId: Se,
            state: "done",
            toolCalls: Ks.toolCalls ?? $t.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && T() && (te === void 0 || st.current === te) && a.delete(St);
      } else if (u.getCollaborationRoom().messages.some((he) => he.messageId === St))
        u.updateCollaborationMessageTurnState(St, ie ? "working" : "blocked", Ks);
      else {
        const he = u.findConvergedCollaborationMessage(St, Se);
        he && he.turnTrace?.state !== "working" && a.delete(St);
      }
    }, R = (X) => {
      if (!T() || v || ![...a.values()].some((ae) => !ae.blocked)) return;
      const K = Date.now() + X;
      K >= S || (clearTimeout(y), S = K, y = setTimeout(() => {
        S = 1 / 0, L();
      }, X));
    }, L = async () => {
      if (!(v || !T())) {
        v = !0;
        try {
          const X = [...a.values()].filter((ae) => ae.blocked ? !1 : Date.now() < ae.expiresAt ? !0 : (E(ae, { ...ae.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), K = (ae) => a.has(`msg_orca_${ae.turnTag}`);
          for (let ae = 0; ae < X.length && T(); ae += 5) {
            const te = X.slice(ae, ae + 5).filter(({ target: ie }) => K(ie));
            if (!te.length) continue;
            const Se = st.current, ye = await o.call(e, { targets: te.map(({ target: ie }) => ie) }).catch((ie) => ({
              ok: !1,
              error: ie instanceof Error ? ie.message : String(ie)
            }));
            if (!T() || st.current !== Se) return;
            for (const ie of te) {
              if (!K(ie.target) || st.current !== Se) continue;
              const Fe = ye.ok ? ye.replies.find((Re) => Re.requestId === ie.target.requestId && Re.botId === ie.target.botId) : void 0;
              await E(
                ie,
                Fe ?? {
                  ...ie.target,
                  status: "failed",
                  toolCalls: [],
                  error: ye.ok ? "Orca 未返回对应回执。" : ye.error
                },
                !ye.ok && "stale" in ye && ye.stale,
                Se
              );
            }
            if (ye.ok && T() && st.current === Se && (ye.relayStatus && Ns(ye.relayStatus), ye.relayedTargets?.length)) {
              const ie = Date.now(), Fe = [];
              for (const Re of ye.relayedTargets) {
                const Dt = `msg_orca_${Re.turnTag}`;
                a.has(Dt) || (a.set(Dt, {
                  target: Re,
                  expiresAt: ie + Xs,
                  maxWallClockAt: ie + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Fe.push({
                  messageId: Dt,
                  senderType: "bot",
                  senderId: Re.botId,
                  senderName: Re.botName,
                  content: `已接力发送给「${Re.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Re.botId],
                  sourceCarrier: t,
                  turnTrace: {
                    turnId: Re.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Re.chatId,
                    startedAtMs: ie,
                    ...Re.environment ? { orcaChatEnvironment: Re.environment } : {}
                  },
                  createdAtIso: new Date(ie).toISOString()
                }));
              }
              Fe.length > 0 && (u.appendCollaborationMessages(Fe, ve, !1), R(500));
            }
          }
        } finally {
          v = !1, R(1e3);
        }
      }
    };
    return Os.current = R, R(500), () => {
      p = !0, clearTimeout(y), Os.current = () => {
      };
    };
  }, [e, O.id, N.projectChatEpoch, u]);
  const [zs, ms] = I.useState([]), [mr, wo] = I.useState({}), gs = I.useRef(/* @__PURE__ */ new Map());
  I.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    const o = e.onLiveMcpEvent((a) => {
      if (!a.mediaPath || !e.resolveChatIntermediateMedia) {
        u.ingestLiveMcpEventToChatAndCursors(a);
        return;
      }
      e.resolveChatIntermediateMedia({
        mediaPathOrUri: a.mediaPath,
        caption: a.caption,
        kind: a.mediaKind,
        projectFilePath: ne
      }).then((p) => {
        const v = {
          mediaId: `media_${a.eventId}`,
          kind: p.kind,
          sourceUriOrPath: p.sourceUriOrPath,
          ...p.authorized && p.playbackUrl ? { playbackUrl: p.playbackUrl } : {},
          displayName: p.displayName,
          ...p.mimeType ? { mimeType: p.mimeType } : {},
          ...a.caption ? { caption: a.caption } : {},
          ...p.sizeBytes !== void 0 ? { sizeBytes: p.sizeBytes } : {},
          authorized: p.authorized,
          createdAtIso: a.timestampIso
        };
        u.ingestLiveMcpEventToChatAndCursors(a, v);
      }).catch(() => {
        u.ingestLiveMcpEventToChatAndCursors(a);
      });
    });
    return () => {
      o();
    };
  }, [e, u, ne]), I.useEffect(() => {
    const o = e?.resolveChatIntermediateMedia;
    if (!o) return;
    const a = u.getCollaborationRoom().messages;
    for (const p of a) {
      const v = [
        ...p.turnTrace?.intermediateMedia ?? [],
        ...p.turnTrace?.activitySteps?.flatMap((y) => y.mediaItems ?? []) ?? []
      ];
      for (const y of v) {
        if (y.authorized && y.playbackUrl || y.sourceUriOrPath.startsWith("ovs-offline://") || y.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const S = `${O.id}\0${ne ?? ""}\0${p.messageId}\0${y.sourceUriOrPath}`, T = gs.current.get(S);
        if (!(T === "pending" || T === "denied")) {
          if (T && typeof T == "object") {
            u.updateMessageIntermediateMedia(p.messageId, {
              ...y,
              authorized: !0,
              playbackUrl: T.playbackUrl,
              mimeType: T.mimeType ?? y.mimeType,
              sizeBytes: T.sizeBytes ?? y.sizeBytes
            });
            continue;
          }
          gs.current.set(S, "pending"), o({
            mediaPathOrUri: y.sourceUriOrPath,
            displayName: y.displayName,
            caption: y.caption,
            kind: y.kind,
            projectFilePath: ne
          }).then((E) => {
            E.ok && E.authorized && E.playbackUrl ? (gs.current.set(S, {
              playbackUrl: E.playbackUrl,
              mimeType: E.mimeType,
              sizeBytes: E.sizeBytes
            }), u.updateMessageIntermediateMedia(p.messageId, {
              ...y,
              authorized: !0,
              playbackUrl: E.playbackUrl,
              mimeType: E.mimeType ?? y.mimeType,
              sizeBytes: E.sizeBytes ?? y.sizeBytes
            })) : gs.current.set(S, "denied");
          }).catch(() => {
            gs.current.set(S, "denied");
          });
        }
      }
    }
  }, [e, u, N.project.collaborationRoom?.messages, ne]);
  const Vn = I.useMemo(() => (N.project.collaborationRoom?.messages ?? []).some(
    (a) => a.turnTrace?.agentStatusDetail === "waiting_approval" || !!a.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : zs.some(
    (a) => a.status === "pending" && (a.source === "orca_gate" || a.source === "orca_permission")
  ), [N.project.collaborationRoom?.messages, zs]);
  I.useEffect(() => {
    const o = e?.pollNativeNeedsMe;
    if (!o || !Gs) {
      ms((p) => p.length === 0 ? p : []);
      return;
    }
    const a = ke.map((p) => p.botId);
    return Xo(async (p) => {
      const v = await o({
        environmentId: Be,
        botIds: a,
        includeOrchestration: Vn
      }).catch(() => ({ ok: !1, items: [] }));
      !p() || !v.ok || ms((y) => y.length === 0 && v.items.length === 0 || y.length === v.items.length && y.every((S, T) => {
        const E = v.items[T];
        return S.snapshotId === E.snapshotId && S.source === E.source && S.itemId === E.itemId && S.version === E.version && S.gateId === E.gateId && S.status === E.status && S.question === E.question && S.context === E.context && S.selectedSummary === E.selectedSummary && (S.options?.length ?? 0) === (E.options?.length ?? 0);
      }) ? y : [...v.items]);
    }, 3500);
  }, [
    e,
    Gs,
    ke,
    Be,
    Vn
  ]);
  const gr = I.useCallback(
    async (o, a, p) => {
      const v = o.snapshotId ?? `${o.source}:${o.itemId ?? o.gateId ?? o.approvalId ?? o.sessionId ?? o.question}`, y = () => wo((R) => {
        if (!R[v]) return R;
        const L = { ...R };
        return delete L[v], L;
      });
      if (o.source === "orca_bot_item" && o.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const R = await e.resolveOrcaBotItemNeedsYou({
          environmentId: o.environmentId ?? Be,
          itemId: o.itemId,
          expectedVersion: o.version ?? 1,
          comment: a,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (R.ok) {
          y();
          const L = R.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          u.resolveNativeNeedMeInProject(o, R.selectedSummary ?? a, L), ms(
            (X) => X.filter((K) => K.itemId !== o.itemId)
          );
          return;
        }
        R.versionConflict && R.refreshedItem && ms(
          (L) => L.map(
            (X) => X.itemId === o.itemId ? R.refreshedItem : X
          )
        ), wo((L) => ({
          ...L,
          [v]: R.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const S = o.environmentId ?? Be;
      let T = null;
      if (o.source === "orca_gate" && o.gateId)
        T = {
          kind: "decision_gate",
          environmentId: S,
          gateId: o.gateId,
          resolution: a
        };
      else if (o.source === "orca_permission" && o.dispatchId && o.approvalId) {
        const R = /拒绝|deny|reject|取消/i.test(a);
        T = {
          kind: "worker_permission",
          environmentId: S,
          dispatchId: o.dispatchId,
          approvalId: o.approvalId,
          decision: R ? "deny" : "approve",
          reason: a
        };
      } else o.source === "orca_waiting_reply" && o.sessionId && (T = {
        kind: "chat_waiting_reply",
        environmentId: S,
        sessionId: o.sessionId,
        replyText: a
      });
      if (!T) return;
      const E = await e.resolveRuntimeApproval(T);
      E.ok ? (y(), u.resolveNativeNeedMeInProject(o, a, (/* @__PURE__ */ new Date()).toISOString()), ms(
        (R) => R.filter(
          (L) => (L.snapshotId ?? `${L.source}:${L.itemId ?? L.gateId ?? L.approvalId ?? L.sessionId ?? L.question}`) !== v
        )
      )) : wo((R) => ({
        ...R,
        [v]: E.messageZh || E.error || "确认提交失败"
      }));
    },
    [e, Be, u]
  ), fr = I.useCallback(
    async (o, a) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: a.sourceUriOrPath,
        displayName: a.displayName,
        caption: a.caption,
        kind: a.kind,
        projectFilePath: ne
      });
      p.ok && p.authorized && p.playbackUrl ? u.updateMessageIntermediateMedia(o, {
        ...a,
        authorized: !0,
        playbackUrl: p.playbackUrl,
        mimeType: p.mimeType ?? a.mimeType,
        sizeBytes: p.sizeBytes ?? a.sizeBytes
      }) : ce(p.error ?? "无法授权读取该本机媒体文件。");
    },
    [e, u, ne]
  ), vr = I.useCallback(
    async (o) => {
      if (e?.importActionLocalMedia && !o.sourceUriOrPath.startsWith("ovs-offline://")) {
        if (!o.authorized && e.authorizeChatIntermediateMedia) {
          const p = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: o.sourceUriOrPath,
            displayName: o.displayName,
            caption: o.caption,
            kind: o.kind,
            projectFilePath: ne
          });
          if (!p.ok || !p.authorized) {
            ce(p.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
        }
        const a = await e.importActionLocalMedia(o.sourceUriOrPath);
        if (a.ok) {
          u.importMediaFiles([a.media]);
          return;
        }
        ce(a.error);
        return;
      }
      o.playbackUrl && (o.kind === "image" || o.kind === "video" || o.kind === "audio") && u.importMediaFiles([
        {
          filePath: o.sourceUriOrPath,
          name: o.displayName,
          kind: o.kind,
          mimeType: o.mimeType ?? (o.kind === "image" ? "image/png" : o.kind === "video" ? "video/mp4" : "audio/mpeg"),
          playbackUrl: o.playbackUrl,
          durationSeconds: o.kind === "image" ? 3 : 5,
          hasAudio: o.kind !== "image"
        }
      ]);
    },
    [e, u, ne]
  ), yr = I.useMemo(
    () => Yl({
      roomMode: ke.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Oe?.runtimeReachable,
      linkedBotCount: ke.length
    }),
    [ke.length, Oe?.runtimeReachable]
  );
  I.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ne,
      activeProjectRevision: O.revision,
      carrier: t === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: De,
      linkedStudioBots: ke.map((o) => o.botId),
      permissionMode: O.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...Nt.map((o) => o.decisionId),
        ...zs.map((o) => o.snapshotId ?? o.itemId ?? o.gateId ?? "").filter(Boolean)
      ],
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ne,
    O.revision,
    t,
    De,
    ke,
    O.permissionMode,
    Nt
  ]);
  const Ot = () => {
    if (e?.discoverStudioBots) {
      Ct(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ne
      }).then((o) => {
        Gt.current = o.groupBindingSignature;
        const a = Array.isArray(o?.discoveredBots) ? o.discoveredBots : [];
        wt(o), js(a), Rn(o?.probeDurationMs), u.syncDiscoveredStudioBots(a), $e(
          `已完成三信号探测（${Math.round(o?.probeDurationMs ?? 0)}ms）：已绑定 ${o?.linkedCount ?? 0}，可加入 ${o?.capableUnboundCount ?? 0}，无关已折叠 ${o?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Ct(!1);
      });
      return;
    }
    jo();
  }, Eo = (o) => {
    o.mcpInstallStatuses && cs((a) => {
      const p = new Set(a);
      for (const v of o.mcpInstallStatuses)
        v.status === "failed" ? p.add(v.botId) : p.delete(v.botId);
      return p;
    });
  }, br = async (o, a = "local") => {
    if (!no.current.has(o)) {
      if (!e?.ensureBotVideoStudioMcp) {
        Zn(o, "bind", !0);
        return;
      }
      no.current.add(o);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: o,
          environmentId: a
        });
        cs((v) => {
          const y = new Set(v);
          return p.ok && p.hasVideoStudioMcp ? y.delete(o) : y.add(o), y;
        }), Ke(p.ok ? "success" : "error"), $e(p.messageZh), p.ok && Ot();
      } catch (p) {
        cs((v) => {
          const y = new Set(v);
          return y.add(o), y;
        }), Ke("error"), $e(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        no.current.delete(o);
      }
    }
  }, Zn = (o, a, p) => {
    const y = ve.find((T) => T.botId === o)?.displayName ?? o, S = a === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: o,
        displayName: y,
        projectPath: ne,
        action: a,
        attachVideoStudioMcp: S
      }).then((T) => {
        yt(null), Ke(T.ok ? "success" : "error"), $e(T.messageZh), a === "bind" && S && cs((E) => {
          const R = new Set(E);
          return T.mcpAttached ? R.delete(o) : R.add(o), R;
        }), T.ok && Ot();
      }).catch((T) => {
        yt(null), Ke("error"), $e(
          T instanceof Error && T.message ? T.message : "授权或绑定 Studio Bot 失败"
        ), a === "bind" && S && cs((E) => {
          const R = new Set(E);
          return R.add(o), R;
        });
      });
      return;
    }
    js(
      (T) => T.map((E) => {
        if (E.botId !== o) return E;
        const R = a === "bind", L = R && (E.signals.hasVideoStudioMcp || !!S);
        return {
          ...E,
          linkState: R ? L ? "linked_ready" : "needs_mcp_setup" : E.signals.hasVideoStudioMcp || E.signals.installedOvsSkills.length > 0 || E.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...E.signals,
            hasVideoStudioMcp: L,
            explicitProjectBinding: R
          }
        };
      })
    ), yt(null), Ke("success"), $e(
      a === "bind" ? `已将「${y}」加入当前工程协作绑定。` : `已将「${y}」移出当前工程协作绑定。`
    );
  }, Wn = () => {
    const o = ve.filter(
      (S) => S.origin === "orca_real_bot"
    );
    if (o.length === 0) return [];
    const a = o.filter((S) => S.linkState !== "unrelated_hidden"), p = o.filter((S) => S.linkState === "unrelated_hidden"), v = (S) => ({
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
    return a.length > 0 && y.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: bt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(v)
    }), p.length > 0 && y.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: bt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(v)
    }), y;
  }, qn = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      gn(!0), tt(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(bt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([o, a]) => {
        ao(o), mn(
          a.length > 0 ? a : Wn()
        );
      }).catch((o) => {
        tt(
          o instanceof Error ? o.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        gn(!1);
      });
      return;
    }
    g || mn(Wn());
  }, No = (o) => {
    pa(o), tt(null), et(null), pn(!0), qn();
  }, Ir = (o) => {
    if (tt(null), e?.importOrcaGroupToProject) {
      Ht(!0), e.importOrcaGroupToProject({
        ...o,
        projectPath: ne
      }).then((R) => {
        Eo(R), _s(R), ho(R.groupName), ut("success"), et(
          R.messageZh ?? `已成功接入并绑定团队「${R.groupName}」。`
        ), R.defaultResponderBotId && u.setDefaultResponderBotId(R.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: R.linkedBotIds
        }), Ot();
      }).catch((R) => {
        tt(
          R instanceof Error ? R.message : "接入团队失败"
        );
      }).finally(() => {
        Ht(!1);
      });
      return;
    }
    const a = hn.find((R) => R.groupId === o.groupId), p = [
      ...a?.members ?? [],
      ...ve.filter((R) => R.origin === "orca_real_bot").map((R) => ({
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
    ], v = new Map(p.map((R) => [R.botId, R])), y = o.memberBotIds && o.memberBotIds.length > 0 ? o.memberBotIds.map((R) => v.get(R)).filter((R) => !!R) : a?.members ?? [];
    if (y.length === 0) {
      tt("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const S = y.find((R) => R.botId === o.defaultResponderBotId) ?? y[0], T = o.groupName ?? a?.name ?? "Orca 协作群", E = y.map((R) => R.displayName);
    ho(T), S && u.setDefaultResponderBotId(S.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: y.map((R) => R.botId)
    }), _s({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: bt,
      groupName: T,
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
      ...bt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: yi(
          T,
          E,
          ne
        )
      } : {},
      messageZh: `已接入团队「${T}」（共 ${y.length} 位成员：${E.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    }), ut("success"), et(
      `已接入团队「${T}」（共 ${y.length} 位成员：${E.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    );
  }, Qn = async (o) => {
    Eo(o), _s(o), ao(o.modeUsed), ho(o.groupName);
    const a = o.linkedBotIds.length, p = o.memberStatuses.length > 0 && a === o.memberStatuses.length;
    if (o.cardPoppedInOrca === !0 || p) {
      uo(!1), ut("success"), et(
        o.messageZh ?? `团队「${o.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), o.linkedBotIds.length > 0 && Ot();
      return;
    }
    const v = o.botPromptText ?? o.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (v ? await jt(v) : !1) ? (uo(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ut("info"), et(
      o.targetHintZh ?? o.messageZh ?? Ws
    )) : (ut("warning"), et(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ut("info"), et(
      o.targetHintZh ?? o.messageZh ?? Ws
    ))) : (uo(!0), ut("warning"), et(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), o.linkedBotIds.length > 0 && Ot();
  }, Cr = (o) => {
    if (tt(null), e?.provisionTeamFromTemplate) {
      Ht(!0), e.provisionTeamFromTemplate({
        ...o,
        projectPath: ne
      }).then((L) => Qn(L)).catch((L) => {
        tt(
          L instanceof Error ? L.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ht(!1);
      });
      return;
    }
    const a = sd(o.templateId);
    if (!a) return;
    const p = o.selectedRoleKeys && o.selectedRoleKeys.length > 0 ? a.members.filter((L) => o.selectedRoleKeys.includes(L.roleKey)) : a.members, v = o.groupName?.trim() || a.defaultGroupName, y = p.map((L, X) => {
      const K = o.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName;
      return {
        roleKey: L.roleKey,
        requestedName: K,
        displayName: K,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: o.defaultLeadRoleKey ? L.roleKey === o.defaultLeadRoleKey : X === 0,
        hasVideoStudioMcp: !1
      };
    }), S = p.map((L, X) => ({
      name: o.memberNameOverrides?.[L.roleKey]?.trim() || L.defaultName,
      purpose: L.purposeOneLine,
      isDefaultLead: o.defaultLeadRoleKey ? L.roleKey === o.defaultLeadRoleKey : X === 0
    })), T = od({
      groupName: v,
      members: S,
      ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
    }), E = S.map(
      (L) => nd({
        name: L.name,
        purpose: L.purpose,
        ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
      })
    ), R = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: T,
      targetHintZh: Ws,
      offerCommands: E,
      modeUsed: bt,
      groupName: v,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: y,
      ...bt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: yi(
          v,
          y.map((L) => L.displayName),
          ne
        )
      } : {},
      messageZh: Ws
    };
    Qn(R);
  }, kr = (o) => {
    if (tt(null), e?.refreshTemplateProvisioningStatus) {
      Ht(!0), e.refreshTemplateProvisioningStatus({
        ...o,
        projectPath: ne
      }).then((a) => {
        Eo(a), _s(a), ao(a.modeUsed);
        const p = a.memberStatuses.filter(
          (v) => v.state === "ready_linked"
        ).length;
        ut(p > 0 ? "success" : "info"), et(
          a.messageZh ?? `已刷新：当前已就绪 ${p} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && Ot();
      }).catch((a) => {
        tt(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ht(!1);
      });
      return;
    }
    ut("info"), et(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Sr = (o, a) => {
    const p = async (v) => {
      if (!v.ok) {
        yt(v.botPromptText || null), Ke("error"), $e(v.messageZh);
        return;
      }
      if (v.cardPoppedInOrca === !0) {
        po(!1), yt(null), Ke("success"), $e(v.messageZh);
        return;
      }
      if (yt(v.botPromptText), !await jt(v.botPromptText)) {
        po(!0), Ke("warning"), $e(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (po(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ke("warning"), $e(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${o}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ke("info"), $e(v.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: o, purpose: a }).then((v) => p(v)).catch((v) => {
        yt(null), Ke("error"), $e(
          v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const v = ed({ name: o, purpose: a }), y = td(o);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: v,
        targetHintZh: y,
        messageZh: y
      });
    } catch (v) {
      yt(null), Ke("error"), $e(
        v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Jn = (o) => {
    u.setDefaultResponderBotId(o, {
      roomMode: ke.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: ke.map((p) => p.botId)
    }), js(
      (p) => p.map((v) => ({ ...v, isDefaultLead: v.botId === o }))
    );
    const a = ve.find((p) => p.botId === o);
    se(
      `已将「${a?.displayName ?? o}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Oo = async (o) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: ne ?? O.orcaConnection?.boundProjectPath ?? null,
          ...o
        })).messageZh;
      else if (e?.openOrcaApp) {
        const p = await e.openOrcaApp();
        a = p.ok ? "已打开 Orca 桌面端。" : p.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (p) {
      a = `无法打开 Orca：${p instanceof Error ? p.message : String(p)}`;
    }
    return Ma(a), a;
  }, Xn = (o, a) => {
    if (!Es || on(o) || a && a.length > 0) return !1;
    const p = [
      ...ve,
      ...Ft(De)
    ].flatMap(
      (v) => [v.botId, v.displayName, v.displayName.replace(/\s+/g, ""), v.alias, v.mentionHandle].filter((y) => !!y).map((y) => y.trim().replace(/^@/, "").toLowerCase())
    );
    return ad(o, p).length === 0;
  }, Yn = G === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", fs = async (o, a) => {
    if (Xn(a.content, a.explicitMentions)) {
      ce(Yn);
      return;
    }
    const p = Ce.current, v = () => Ce.current === p && u.isCurrentChatSession(O.id, N.projectChatEpoch);
    if (!v()) return;
    In(({ [o]: S, ...T }) => T);
    let y;
    try {
      const S = Date.now(), T = O.tracks.flatMap((L) => L.clips), E = a.rotateOnModelChange ?? wa, R = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: t,
        requireOrca: !0,
        ...Be && !a.environmentId ? { environmentId: Be } : {},
        ...Jt && !E && !a.preferredSessionId && mt ? {
          preferredSessionId: Jt,
          preferredSessionBotId: mt
        } : {},
        ...pt && !a.agentId ? { agentId: pt } : {},
        ...xt && !a.modelId ? { modelId: xt } : {},
        ...ds && !a.effort ? { effort: ds } : {},
        ...E ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: O.name.slice(0, 256),
          width: O.settings.width,
          height: O.settings.height,
          fps: O.settings.fps,
          clipCount: T.length,
          durationSec: T.reduce((L, X) => Math.max(
            L,
            as(X.timelineStart) + as(X.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Es ? void 0 : De ?? void 0,
          liveProject: O
        }
      });
      if (!v()) return;
      if (E && R?.ok && Vt(!1), R?.dispatchedTargets?.length) {
        const L = Date.now();
        ws((te) => {
          const Se = { ...te };
          for (const ye of R.dispatchedTargets)
            ye.botId && ye.chatId && (Se[ye.botId] = ye.chatId);
          return Se;
        }), u.appendCollaborationMessages(R.dispatchedTargets.map((te) => ({
          messageId: `msg_orca_${te.turnTag}`,
          senderType: "bot",
          senderId: te.botId,
          senderName: te.botName,
          content: `已发送给「${te.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [te.botId],
          sourceCarrier: t,
          turnTrace: {
            turnId: te.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: te.chatId,
            startedAtMs: S,
            orcaChatEnvironment: te.environment
          },
          createdAtIso: new Date(S).toISOString()
        })), ve, !1);
        const X = u.getCollaborationRoom().messages, K = [];
        let ae = !1;
        for (const te of R.dispatchedTargets) {
          const Se = `msg_orca_${te.turnTag}`;
          if (X.some(
            (ie) => ie.messageId === Se && ie.turnTrace?.state === "working"
          ))
            p.set(Se, {
              target: te,
              expiresAt: L + Xs,
              maxWallClockAt: L + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), ae = !0;
          else {
            const ie = u.findConvergedCollaborationMessage(Se, te.turnTag);
            ie && K.push(ie);
          }
        }
        ae && (u.setActivePendingMessageIds(new Set(Ce.current.keys())), Os.current(500));
        for (const te of K)
          if (await ji(u, te, e, Xt), !v()) return;
      }
      R?.failedTargets?.length ? y = {
        error: R.error || R.messageZh,
        errorCode: R.errorCode,
        recoverableActions: R.recoverableActions,
        botIds: R.failedTargets.map(({ botId: L }) => L)
      } : !R?.ok || !R.messageId ? y = {
        error: R?.error ?? R?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: R?.errorCode,
        recoverableActions: R?.recoverableActions
      } : R.dispatchedTargets?.length || (y = { messageId: R.messageId });
    } catch (S) {
      y = { error: S instanceof Error ? S.message : String(S), botIds: a.explicitMentions };
    }
    if (y && v()) {
      const S = y;
      In((T) => ({ ...T, [o]: S }));
    }
  }, Pr = async () => {
    st.current += 1;
    const o = st.current;
    for (const [a] of Ce.current)
      u.updateCollaborationMessageTurnState(a, "interrupted", {
        recordHistory: !1
      });
    if (Ce.current.clear(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Ns(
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
        projectId: O.id,
        ...Io?.activeChainId ? { rootUserMessageId: Io.activeChainId } : {}
      }).catch(() => {
      });
      a?.relayStatus && st.current === o && u.isCurrentChatSession(O.id, N.projectChatEpoch) && Ns(a.relayStatus);
    }
    se("已停止团队协作，后续接力已取消。");
  }, ei = I.useRef(/* @__PURE__ */ new Set()), ti = O.name && O.name.trim() && O.name.trim() !== "未命名工程" ? O.name.trim().toLowerCase().slice(0, 48) : "commercial-video", vs = async (o) => {
    ce(null);
    const a = on(o.content);
    if (a === "/handoff-orca") {
      await Oo();
      return;
    }
    if (Xn(o.content)) {
      ce(Yn);
      return;
    }
    const p = `${O.id}:${N.projectChatEpoch}`, v = O.tracks.every((E) => E.clips.length === 0), y = Ao.messages.length > 0;
    let S = o.content;
    if (!Ys(a) && v && !y && !ei.current.has(p) && (ei.current.add(p), e?.manageAestheticSim))
      try {
        const E = await e.manageAestheticSim({
          action: "query",
          scopeTag: ti,
          limit: 5
        });
        if (!u.isCurrentChatSession(O.id, N.projectChatEpoch))
          return;
        if (E.ok && E.rules.length > 0) {
          const R = kd(E.rules);
          R && !S.includes("[OVS-Aesthetic-SIM]") && (S = `${R}

${S}`);
        }
      } catch {
      }
    if (!Ys(a) && ke.length > 0) {
      const E = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: E,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: o.content.trim() || "（已附加素材文件）",
        attachments: o.attachments ? [...o.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: t,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ve, !1), await fs(E, { ...o, content: S });
      return;
    }
    const T = u.dispatchCollaborationRoomTurn(
      {
        content: o.content,
        attachments: o.attachments,
        sourceCarrier: t
      },
      Ft(De)
    );
    if (!T.ok) {
      ce(T.messageZh);
      return;
    }
    Ys(a) && se(T.summaryZh), T.linkedPatchId && ht(T.linkedPatchId);
  }, jo = () => {
    if (!e?.probeOrcaHost) {
      wt(Yo);
      return;
    }
    Ct(!0), e.probeOrcaHost().then((o) => {
      wt(o), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: o.runtimeReachable
      });
    }).finally(() => {
      Ct(!1);
    });
  }, si = () => {
    e?.openOrcaApp && e.openOrcaApp().then((o) => {
      o.ok && jo();
    });
  }, Do = async () => {
    const o = ne ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      u.setActivePendingMessageIds(new Set(Ce.current.keys()));
      const a = u.sanitizeProjectForSave(u.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        a,
        o
      );
      if (p.ok && p.filePath) {
        const v = p.filePath !== Te.current, y = v ? ++z.current : z.current;
        return v && (Y(null), ee(!1)), Te.current = p.filePath, It(p.filePath), u.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Et(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((S) => {
          y !== z.current || Te.current !== p.filePath || u.setGitHubBinding(S);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return o;
  }, Tr = async () => {
    qt(!0), je(null);
    try {
      const o = await Do();
      if (!o)
        return je(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = o.split(/[/\\]/).pop() ?? o;
      return je(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), o;
    } catch (o) {
      return je(ns(o)), null;
    } finally {
      qt(!1);
    }
  }, $o = () => {
    e?.openProjectFile && e.openProjectFile().then((o) => {
      if (!o) return;
      const a = ++z.current;
      Le(!1), qe(void 0), Y(null), ee(!1), je(null), u.applyExternalProjectDocument(o.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: o.filePath, liveSyncPhase: "watching" }), Te.current = o.filePath, It(o.filePath), Et(`已打开：${o.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(o.filePath).then((p) => {
        a !== z.current || Te.current !== o.filePath || u.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, Mr = () => {
    e?.listLocalProjects && (D(!0), e.listLocalProjects().then((o) => Rs(o)).catch(() => {
    }).finally(() => D(!1)));
  }, Rr = (o) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(o).then((a) => {
      if (!a) return;
      const p = ++z.current;
      Le(!1), qe(void 0), We(!1), Y(null), ee(!1), je(null), u.applyExternalProjectDocument(a.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), Te.current = a.filePath, It(a.filePath), Et(`已打开：${a.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((v) => {
        p !== z.current || Te.current !== a.filePath || u.setGitHubBinding(v);
      }).catch(() => {
      });
    });
  }, oi = () => {
    e?.newProject && e.newProject().then((o) => {
      z.current += 1, Le(!1), qe(void 0), nt({ scopeKey: Pe.current, urls: {} }), We(!1), se(null), ce(null), Y(null), ee(!1), je(null), Te.current = o.orcaConnection?.boundProjectPath ?? null, It(o.orcaConnection?.boundProjectPath ?? null), Et("已新建工程"), u.applyExternalProjectDocument(o);
    }).catch((o) => {
      Et(o instanceof Error ? o.message : String(o));
    });
  }, xr = () => {
    !e?.importProjectAsTimelineDialog || Ye || (lt(!0), e.importProjectAsTimelineDialog().then((o) => {
      if (!o) return;
      Le(!1), qe(void 0), u.importProjectAsTimeline(o.project) && se(`已将「${o.project.name}」导入为新时间轴。`);
    }).catch((o) => {
      ce(o instanceof Error ? o.message : "导入工程时间轴失败。");
    }).finally(() => {
      lt(!1);
    }));
  }, ni = () => {
    const o = u.getSnapshot().project, a = tn(o), p = vt(o);
    return a.find((v) => v.id === p)?.name ?? "主时间轴";
  }, Xt = async () => {
    if (!_e || !e?.createGitCheckpoint) return;
    const o = Te.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!o || e.isAutomaticLiveProjectPath?.(o)))
      try {
        const a = u.sanitizeProjectForSave(u.getSnapshot().project);
        await e.saveProjectFile?.(a, o, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: o,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${ni()}）`
        });
        p.binding && u.setGitHubBinding(p.binding), Ee && ys();
      } catch {
      }
  }, ys = () => {
    const o = ++z.current, a = Te.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null, v = () => {
      const y = Te.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return o === z.current && y === p;
    };
    if (p && e?.inspectGitHubBinding && e.inspectGitHubBinding(p).then((y) => {
      v() && u.setGitHubBinding(y);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const y = ++re.current;
      Q(!0), e.listGitHubAccountRepos().then((S) => {
        y === re.current && V(S);
      }).catch((S) => {
        if (y !== re.current) return;
        const T = S instanceof Error ? S.message : String(S ?? ""), E = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(T);
        V({
          ok: !1,
          status: E ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: E ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        y === re.current && Q(!1);
      });
    }
    p && e?.listGitVersionHistory ? (ee(!0), e.listGitVersionHistory({ projectFilePath: p, limit: 20 }).then((y) => {
      v() && Y(y);
    }).catch(() => {
    }).finally(() => {
      o === z.current && ee(!1);
    })) : ee(!1);
  }, _r = (o) => {
    const a = Te.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null;
    !p || !e?.rollbackGitVersion || (qt(!0), je(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: o }).then((v) => {
      v.ok && v.restoredProject ? (Le(!1), qe(void 0), u.applyExternalProjectDocument(v.restoredProject), v.binding && u.setGitHubBinding(v.binding), je(v.message), ys()) : (v.binding && u.setGitHubBinding(v.binding), je(ns(v.message, v.code)));
    }).catch((v) => {
      je(ns(v));
    }).finally(() => {
      qt(!1);
    }));
  }, Lo = (o = !1) => {
    if (!e?.saveProjectFile) return;
    u.setActivePendingMessageIds(new Set(Ce.current.keys()));
    const a = u.sanitizeProjectForSave(u.getSnapshot().project);
    e.saveProjectFile(a, ne, o).then((p) => {
      if (p.ok && p.filePath) {
        const v = Te.current ?? ne, y = p.filePath !== v;
        y && (z.current += 1, Te.current = p.filePath, Y(null), ee(!1), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), It(p.filePath), Et(`已保存：${p.filePath.split(/[/\\]/).pop()}`), y && ys();
      }
    });
  }, Br = (o) => {
    jn(!0), ce(null), u.runFourBotDemoPipeline({ templateId: o }).then((a) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), v = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Qe["director-bot"].displayNameZh,
        content: a.messageZh,
        mentions: [],
        routedToBotIds: [...a.activeBotRoles],
        sourceCarrier: t,
        ...a.patchIds[0] ? { linkedProposalId: a.patchIds[0] } : {},
        createdAtIso: p
      };
      u.appendCollaborationMessages([v], ve), se(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && ht(a.patchIds[0]);
    }).finally(() => {
      jn(!1);
    });
  }, Ar = (o, a) => {
    qt(!0), je(null), Fu({
      action: o,
      options: a,
      store: u,
      hostAdapter: e,
      boundProjectPath: ne,
      bindProject: Do
    }).then((p) => {
      je(p.statusMessage), ys();
    }).catch((p) => {
      je(ns(p));
    }).finally(() => {
      qt(!1);
    });
  }, ii = (o) => {
    ce(null), Xt().then(() => {
      const a = u.acceptBotPatch(o);
      if (!a.ok) {
        ce(a.error ?? "采纳提案失败");
        return;
      }
      Bt === o && ht(null), se("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, bs = async (o, a, p) => {
    if (!dt.current.has(o.decisionId)) {
      if (ce(null), o.providerBudgetRequest) {
        const v = o.providerBudgetRequest;
        if (a.actionType === "cancel") {
          const y = e?.rejectUniversalProviderBudget;
          dt.current.add(o.decisionId), xs(new Set(dt.current));
          try {
            y && await Promise.resolve(y({ decisionId: o.decisionId })).catch(
              () => {
              }
            );
          } finally {
            dt.current.delete(o.decisionId), xs(new Set(dt.current)), u.removePendingNeedsMeCard(o.decisionId), se(
              G === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (a.actionType === "approve_plan" || a.actionType === "raise_cap") {
          const y = a.payload?.maxBudgetCeilingUsd, S = typeof y == "number" && Number.isFinite(y) && y > 0 ? y : v.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ce(
              G === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          dt.current.add(o.decisionId), xs(new Set(dt.current));
          try {
            const T = await e.approveUniversalProviderBudget({
              projectId: v.projectId,
              providerId: v.providerId,
              modelId: v.modelId,
              inputSha256: v.inputSha256,
              maxBudgetCeilingUsd: S,
              decisionId: o.decisionId
            });
            if (!T.ok) {
              ce(T.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(o.decisionId), se(
              G === "zh-CN" ? `已授权 ${v.modelId} 单次上限 $${T.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${v.modelId} up to $${T.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const E = ke.find((L) => L.botId === De) ?? ke[0], R = Es && E ? `@${E.displayName} ` : "";
            vs({
              content: `${R}已批准 ${v.modelId} 单次预算上限 $${T.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${T.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (T) {
            ce(
              T instanceof Error ? T.message : G === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            dt.current.delete(o.decisionId), xs(new Set(dt.current));
          }
          return;
        }
        return;
      }
      if (a.actionType === "apply_conflict_candidate" && o.conflictId) {
        const v = typeof a.payload?.candidateId == "string" ? a.payload.candidateId : void 0, y = u.resolveConflict({
          conflictId: o.conflictId,
          executionMode: "manual_apply",
          expectedRevision: u.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: v
        });
        y.ok ? (At(null), se(
          `已采纳冲突方案（${y.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ce(y.messageZh);
        return;
      }
      if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
        const v = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
        if (v) {
          if (a.actionType === "cancel")
            u.rejectTimelineEditProposal(v), se("已取消本次时间线提案，原镜头保持不变。");
          else if (a.actionType === "approve_plan") {
            await Xt();
            const S = u.applyTimelineEditProposal(v, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: o.decisionId
            });
            S.ok ? se("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(S.messageZh);
          } else {
            await Xt();
            const S = u.applyTimelineEditProposal(v, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            S.ok ? se("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(S.messageZh);
          }
          return;
        }
        const y = u.getSnapshot().activeExecutionPlan;
        if (y && (!o.planId || y.planId === o.planId)) {
          const S = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, T = u.approveExecutionPlan({
            plan: y,
            action: a.actionType,
            ...p ? { stepOverrides: p } : {},
            ...S !== void 0 ? { raisedRunCostCapUsd: S } : {}
          });
          if (!T.ok) {
            ce(T.messageZh);
            return;
          }
          if (T.cancelled) {
            se(T.messageZh);
            return;
          }
          rr();
          return;
        }
        if (a.payload?.redoBots) {
          u.dismissNeedsMeCard(o.decisionId), se("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(o.decisionId), se("已按你的选择处理待决策项。");
      }
    }
  }, ai = (o, a) => {
    const p = a.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const y = o.options.find((S) => S.actionType === "downgrade_local");
      if (y) {
        bs(o, y);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const y = o.options.find((S) => S.actionType === "cancel");
      if (y) {
        bs(o, y);
        return;
      }
    }
    const v = o.options.find((y) => y.recommended) ?? o.options[0];
    v && (bs(o, v), se(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, ri = (o) => {
    const a = u.rollbackConflictResolution({
      auditId: o,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      ce(a.messageZh);
      return;
    }
    ce(null), se(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, wr = async (o, a) => {
    let p = a?.overlayAssets;
    if (o === "local-render" && !p && e?.captureOverlayAssets) {
      const y = u.getSnapshot().project, S = u.exportProvider.createDefaultLocalRenderSpec(y, a?.localRender);
      p = await e.captureOverlayAssets(y, S, {
        outputDir: a?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(o, { ...a, overlayAssets: p });
    const v = u.getSnapshot().lastExportPreview;
    if (e && v) {
      const y = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: o === "local-render" ? `${v.fileName}.txt` : v.fileName,
        mimeType: v.mimeType,
        ...y ? { bytes: y.encode(v.content) } : {}
      });
    }
  }, jt = async (o) => {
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
      const a = document.createElement("textarea");
      a.value = o, a.setAttribute("readonly", ""), a.style.position = "fixed", a.style.top = "-9999px", a.style.left = "-9999px", a.style.opacity = "0", document.body.appendChild(a);
      try {
        if (a.focus(), a.select(), a.setSelectionRange(0, o.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        a.parentNode && a.parentNode.removeChild(a);
      }
    }
    return !1;
  }, Er = I.useCallback((o) => u.renameProject(o), [u]), Nr = I.useCallback(() => {
    Ge(!1), Ze(!1), Ie(!1), we((o) => !o);
  }, []), Or = I.useCallback(() => {
    Ge(!1), Ze(!1), Ie(!1), xe((o) => !o);
  }, []), jr = J(() => {
    we(!1), xe(!1), Ge(!1), Ze(!1), Ie((o) => {
      const a = !o;
      return a && Mr(), a;
    });
  }), ci = I.useCallback(() => We((o) => !o), []), Dr = I.useCallback(() => {
    Ge(!1), Ie(!1), Ze((o) => !o);
  }, []), $r = I.useCallback(() => {
    xn("otio"), ko(!0);
  }, []), Lr = I.useCallback(
    () => de((o) => o === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Ur = I.useCallback(() => {
    we(!1), xe(!1), Ze(!1), Ie(!1), Ge((o) => !o);
  }, []), Fr = I.useCallback((o) => u.canUndoChatActions(o), [u]), Hr = I.useCallback((o) => {
    u.undoChatActions(o);
  }, [u]), Gr = J((o) => {
    Xt().then(
      () => u.adoptChatActions(o, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), zr = J((o, a, p) => {
    u.confirmChatMedia(
      o,
      a,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Kr = J((o, a) => {
    u.confirmAllChatMedia(
      o,
      a,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Vr = I.useCallback((o) => {
    _a(o), zt(null), Kt(null);
  }, []), Zr = J((o) => {
    yo(o), zt(null), Kt(null), Jt && Vt(!0);
  }), Wr = J((o, a) => {
    zt(o), a && Kt(a), Jt && Vt(!0);
  }), qr = J((o) => {
    Kt(o), Jt && Vt(!0);
  }), Qr = J(() => {
    const o = De ?? ke[0]?.botId;
    !o || !e?.listMemberSessions || (Sn(!0), e.listMemberSessions({ environmentId: Be, memberId: o }).then((a) => As(a)).catch(() => As([])).finally(() => Sn(!1)));
  }), Jr = J((o) => {
    mt && ws((a) => ({
      ...a,
      [mt]: o
    })), Vt(!1);
  }), Xr = J(() => {
    const o = mt;
    !o || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Be,
      memberId: o,
      ...pt ? { agentId: pt } : {},
      ...xt ? { modelId: xt } : {},
      ...ds ? { effort: ds } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((a) => {
      a.ok ? (ws((p) => ({
        ...p,
        [o]: a.session.sessionId
      })), As((p) => [a.session, ...p]), Vt(!1), se(`已为成员开启新对话：${a.session.title}`)) : ce(a.error);
    });
  }), Yr = J((o, a) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Be,
      sessionId: o,
      title: a
    }).then((p) => {
      p.ok && As(
        (v) => v.map((y) => y.sessionId === o ? { ...y, title: p.title } : y)
      );
    });
  }), ec = I.useCallback((o) => ja(o), []), tc = J((o) => {
    vs({ ...o, deliveryMode: "steer_now" });
  }), sc = J(async (o) => {
    if (!e?.resolveRuntimeApproval) return;
    const a = await e.resolveRuntimeApproval(o);
    return se(a.messageZh), a;
  }), oc = J((o, a) => {
    const p = mo[o.messageId], v = p && "error" in p ? p.botIds : void 0;
    if (a.kind === "cold_launch")
      ws((y) => {
        const S = { ...y };
        for (const T of v ?? (mt ? [mt] : []))
          delete S[T];
        return S;
      }), fs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: v,
        rotateOnModelChange: !0
      });
    else if (a.kind === "switch_fallback_model") {
      const y = vo.find((T) => T.modelId !== xt) ?? vo[0], S = go.find((T) => T.agentId !== pt) ?? go[0];
      y && zt(y.modelId), S && yo(S.agentId), fs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: v,
        agentId: a.agentId ?? S?.agentId,
        modelId: a.modelId ?? y?.modelId,
        rotateOnModelChange: !0
      });
    } else
      fs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: v
      });
  }), nc = J((o, a) => {
    Tn(o ?? De ?? null), Pn(a ?? "soul"), bo(!0);
  }), ic = J(Jn), ac = I.useCallback(() => oo(!0), []), rc = J(() => No("import-group")), cc = J(() => No("create-template")), lc = J(Oo), dc = I.useCallback(
    (o) => !!Ce.current.get(o)?.blocked,
    []
  ), uc = J((o) => {
    const a = Ce.current.get(o);
    if (!a?.blocked) return;
    a.blocked = !1, a.failures = 0;
    const p = Date.now();
    a.expiresAt = p + Xs, a.maxWallClockAt = Math.max(a.maxWallClockAt, p + 30 * 6e4), u.updateCollaborationMessageTurnState(o, "working", {
      recordHistory: !1,
      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Os.current(0);
  }), pc = J((o) => {
    const a = mo[o.messageId];
    a && "error" in a && fs(o.messageId, {
      content: o.content,
      attachments: o.attachments,
      explicitMentions: a.botIds
    });
  }), hc = J(vs), mc = I.useCallback((o) => {
    const a = Ce.current.delete(o);
    u.setActivePendingMessageIds(new Set(Ce.current.keys())), u.updateCollaborationMessageTurnState(o, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), se(
      a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [u]), gc = I.useCallback((o) => {
    Fa((a) => [...a, o]), se(`已加入追问队列：${o}`);
  }, []), fc = J(Br), vc = J((o) => {
    vs({ content: o });
  }), yc = J(
    async ({ videoPath: o, contactSheetPngPath: a }) => !o || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: o,
      ...a ? { outputPngPath: a } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), bc = J(
    async (o) => {
      let a;
      return e?.manageAestheticSim && (a = await e.manageAestheticSim({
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
      }), !a.ok) || await vs({
        content: `[品味纠偏] ${o.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), a;
    }
  ), Ic = I.useCallback(() => {
    xn("local-render"), ko(!0);
  }, []), Cc = J(ii), kc = I.useCallback((o) => {
    u.retryBotPatch(o);
  }, [u]), Sc = J((o) => {
    u.rejectBotPatch(o), Bt === o && ht(null);
  }), Pc = J((o) => {
    At(null), ot && Bt === o ? We(!1) : (ht(o), We(!0));
  }), Tc = I.useCallback((o, a) => {
    u.promoteTake(o, a);
  }, [u]), Mc = J((o) => {
    u.setExecutionPermissionMode(o, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), se({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[o]);
  }), Rc = J((o, a) => {
    const p = O.budgetGuard?.cycleCostCapUsd ?? 20, v = Math.max(p, a);
    u.updateBudgetGuard({
      runCostCapUsd: o,
      projectCostCapUsd: a,
      cycleCostCapUsd: v
    }), se(
      `已更新预算护栏：单次上限 $${o.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${v.toFixed(2)}。`
    );
  }), xc = I.useCallback(() => {
    ce(null);
    const o = u.runDemoCostApprovalScenario();
    se(
      `已完成增量内容指纹对比（${o.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${o.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [u]), _c = I.useCallback(() => {
    ce(null);
    const o = u.runDemoMultiBotConflictScenario();
    se(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${o.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [u]), Bc = I.useCallback(() => {
    ce(null), u.runDemoBudgetCapCircuitBreakerScenario().then((o) => {
      o && se(o.messageZh);
    });
  }, [u]), Ac = J(bs), wc = J(ai), Ec = J((o, a) => {
    ot && us?.candidateId === o ? (We(!1), At(null)) : (ht(null), At({ candidateId: o, patch: a }), We(!0));
  }), Nc = I.useCallback((o) => {
    u.updateAutoApprovePolicy({
      mode: o ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: o ? ["director-bot"] : []
    });
  }, [u]), Oc = J(ri), jc = I.useCallback(() => Ds(!0), []), Dc = J(() => {
    Pr();
  }), $c = I.useCallback(() => {
    ce(null);
    const o = u.previewShotModelRouting(!0);
    za(o);
    const a = o.filter(
      (v) => v.chosenChannel === "local_motion_graphic_ae"
    ).length, p = o.reduce(
      (v, y) => v + y.estimatedCostUsd,
      0
    );
    se(
      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${o.length - a} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${o.some((v) => v.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [u]), Lc = J((o) => {
    Fn(o);
  }), li = J($o), Uc = I.useCallback(() => {
    A.restoreExpandedZone(), Ae(!0), j((o) => o + 1);
  }, [A.restoreExpandedZone]), Fc = I.useCallback(() => Le((o) => !o), []), di = I.useCallback(() => u.undo(), [u]), ui = I.useCallback(() => u.redo(), [u]), Hc = I.useCallback(() => {
    Va((o) => {
      const a = !o;
      return a && u.flushBotChoreography(), a;
    });
  }, [u]), Gc = I.useCallback(
    () => u.flushBotChoreography(),
    [u]
  ), zc = J(() => {
    Fn();
  }), Kc = I.useCallback((o) => u.selectClip(o), [u]), Vc = I.useCallback((o) => u.scrubPlayhead(o), [u]), Zc = I.useCallback((o) => u.splitClipAtPlayhead(o), [u]), Wc = I.useCallback((o, a) => u.splitClipAtFrame(o, a), [u]), qc = I.useCallback(
    (o, a, p) => u.moveClip(o, a, p),
    [u]
  ), Qc = I.useCallback(
    (o, a, p) => u.trimClip(o, a, p),
    [u]
  ), Jc = I.useCallback((o) => u.rippleDeleteClip(o), [u]), Xc = I.useCallback((o) => u.closeTrackGaps(o), [u]), Yc = I.useCallback(() => {
    u.snapCutsToBeats({ redetect: !0 });
  }, [u]), el = I.useCallback((o) => u.toggleTrackSolo(o), [u]), tl = I.useCallback((o) => u.toggleTrackMute(o), [u]), sl = I.useCallback((o) => u.toggleTrackLock(o), [u]), ol = I.useCallback(() => {
    u.addVideoTrack();
  }, [u]), nl = I.useCallback(() => {
    u.addAudioTrack();
  }, [u]), il = I.useCallback(
    (o, a) => {
      u.insertMediaClip(o, a);
    },
    [u]
  ), al = I.useCallback(
    (o, a, p) => {
      u.upsertSubtitleCue(o, a, p);
    },
    [u]
  ), rl = I.useCallback(() => u.beginHumanTimelineTransaction(), [u]), cl = I.useCallback(() => {
    u.endHumanTimelineTransaction();
  }, [u]);
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: Z,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: A.layoutStyle,
      "data-theme": me,
      "data-locale": G,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": t,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(A.isResizing),
      "data-expanded-zone": A.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ fe.jsx(
          ru,
          {
            projectName: O.name,
            locale: G,
            carrierMode: t,
            linkedGroupLabel: vn ?? (ke.length > 0 ? `Orca 协作群 · ${ke.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: hr?.displayName ?? null,
            splitCompareOpen: ot,
            pluginProposalsOpen: Ne,
            orcaConnection: O.orcaConnection,
            orcaHostProbe: Oe,
            activeBotCount: pr,
            pendingProposalCount: ps.length,
            pendingNeedsMeCount: Nt.length,
            githubBinding: O.githubBinding,
            orcaPopoverOpen: W,
            githubPopoverOpen: Ee,
            systemPopoverOpen: Je,
            projectMenuOpen: ze,
            onRenameProject: Er,
            onToggleProjectMenu: jr,
            onToggleOrcaPopover: Nr,
            onToggleGitHubPopover: Or,
            onToggleSplitCompare: ci,
            onTogglePluginProposals: Dr,
            onOpenExportModal: $r,
            onToggleLocale: Lr,
            onToggleSystemPopover: Ur
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ fe.jsx(
          ud,
          {
            open: Ne,
            locale: G,
            pendingPatches: ps,
            pendingNeedsMeCards: Nt,
            activeExecutionPlan: N.activeExecutionPlan,
            conflictSessions: Gn,
            autoApprovePolicy: O.autoApprovePolicy,
            conflictAuditLog: zn,
            rolledBackAuditIds: O.rolledBackAuditIds ?? [],
            activeComparePatchId: ot ? Bo?.patchId ?? null : null,
            activeCompareCandidateId: ot ? us?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: fn,
            onClose: () => Ze(!1),
            onAcceptPatch: ii,
            onRejectPatch: (o) => {
              u.rejectBotPatch(o), Bt === o && ht(null);
            },
            onToggleComparePatch: (o) => {
              At(null), ot && Bt === o ? We(!1) : (ht(o), We(!0));
            },
            onSelectNeedsMeOption: bs,
            onFreeformNeedsMeReply: ai,
            onToggleSplitCompareCandidate: (o, a) => {
              ot && us?.candidateId === o ? (We(!1), At(null)) : (ht(null), At({ candidateId: o, patch: a }), We(!0));
            },
            onToggleAutoApprovePolicy: (o) => {
              u.updateAutoApprovePolicy({
                mode: o ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: o ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: ri
          }
        ),
        /* @__PURE__ */ fe.jsx(
          pd,
          {
            open: W,
            locale: G,
            projectName: O.name,
            orcaHostProbe: Oe,
            orcaConnection: O.orcaConnection,
            orcaGroupTitle: yn,
            discoveredBots: ve,
            boundProjectPath: ne,
            probing: Dn,
            onClose: () => we(!1),
            onRecheckHost: jo,
            onOpenOrcaApp: Oo,
            onImportTeam: () => {
              we(!1), No("import-group");
            },
            onBindAndWatchProject: Do,
            onCopyText: jt
          }
        ),
        /* @__PURE__ */ fe.jsx(
          hd,
          {
            open: ze,
            locale: G,
            boundProjectPath: ne,
            projects: rs,
            loading: P,
            statusMessage: $n,
            onClose: () => Ie(!1),
            onOpenNativeDialog: e?.openProjectFile ? $o : void 0,
            onNewProject: e?.newProject ? oi : void 0,
            onSaveProject: e?.saveProjectFile ? () => Lo() : void 0,
            onOpenKnownProject: Rr
          }
        ),
        /* @__PURE__ */ fe.jsx(
          md,
          {
            open: Ee,
            locale: G,
            githubBinding: O.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ne) ? null : ne,
            projectId: O.id,
            projectName: O.name,
            activeTimelineName: ni(),
            accountContext: H,
            accountLoading: q,
            versionHistory: pe,
            historyLoading: ge,
            autoCheckpointEnabled: _e,
            busy: or,
            statusMessage: nr,
            onClose: () => xe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Tr : void 0,
            onRefreshContext: ys,
            onCopyText: jt,
            onOpenExternalUrl: (o) => {
              e?.openExternalGitHubUrl?.(o);
            },
            onToggleAutoCheckpoint: Xe,
            onRollbackVersion: _r,
            onRunAction: Ar
          }
        ),
        /* @__PURE__ */ fe.jsx(
          gd,
          {
            open: Je,
            locale: G,
            revision: O.revision,
            invariantsValid: N.invariants.valid,
            boundProjectPath: ne,
            diagnostics: tr,
            statusNote: $n,
            onClose: () => Ge(!1),
            onOpenProjectFile: e?.openProjectFile ? $o : void 0,
            onNewProject: e?.newProject ? oi : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Lo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Lo(!0) : void 0,
            onOpenModelSettings: () => Ds(!0)
          }
        ),
        /* @__PURE__ */ fe.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ fe.jsx(
                cu,
                {
                  canUndoChatActions: Fr,
                  onUndoChatActions: Hr,
                  onAdoptChatActions: Gr,
                  onConfirmChatMedia: zr,
                  onConfirmAllChatMedia: Kr,
                  teamLiveStatus: N.teamLiveStatus,
                  locale: G,
                  demoBusy: Xa,
                  demoStatusMessage: Ya,
                  pendingPatches: ps,
                  takeProposals: lr,
                  activeComparePatchId: ot ? Bo?.patchId ?? null : null,
                  activeCompareCandidateId: ot ? us?.candidateId ?? null : null,
                  guardrailMessage: er,
                  permissionMode: O.permissionMode,
                  budgetGuard: O.budgetGuard,
                  costLedger: O.costLedger ?? Ut,
                  vaultRecords: qa,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Ro : void 0,
                  activeExecutionPlan: N.activeExecutionPlan,
                  pendingNeedsMeCards: Nt,
                  conflictSessions: Gn,
                  autoApprovePolicy: O.autoApprovePolicy,
                  conflictAuditLog: zn,
                  rolledBackAuditIds: cr,
                  roomTitle: vn,
                  orcaGroupTitle: yn,
                  roomMode: ke.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Oe?.runtimeReachable,
                  discoveredBots: ve,
                  defaultResponderBotId: De,
                  roomMessages: Ao.messages,
                  harnessManifest: yr,
                  continueInOrcaNote: Ta,
                  orcaDispatchFeedback: mo,
                  projectName: O.name,
                  environments: Ra,
                  activeEnvironmentId: Be,
                  onSelectEnvironment: Vr,
                  installedEngines: go,
                  loadingEngines: Ba,
                  engineModels: vo,
                  loadingModels: Aa,
                  selectedAgentId: pt,
                  selectedModelId: xt,
                  selectedEffort: ds,
                  onSelectEngine: Zr,
                  onSelectModel: Wr,
                  onSelectEffort: qr,
                  memberSessions: Ea,
                  activeSessionId: Jt,
                  loadingSessions: Oa,
                  onOpenSessionsPopover: Qr,
                  onSelectSession: Jr,
                  onCreateNewSession: Xr,
                  onRenameSession: Yr,
                  mentionOnlyMode: Es,
                  onToggleMentionOnlyMode: ec,
                  onSteerNowMessage: tc,
                  onResolveRuntimeApproval: sc,
                  onRecoverFailedMessage: oc,
                  onOpenRoleSoulEditor: nc,
                  queuedFollowUps: Ua,
                  nativeFollowUp: ke.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: ic,
                  onOpenManageBotsDrawer: ac,
                  onOpenImportOrcaGroupWizard: rc,
                  onOpenCreateTeamTemplateWizard: cc,
                  onContinueInOrca: lc,
                  canRetryOrcaReply: dc,
                  onRetryOrcaReply: uc,
                  onRetryOrcaDispatch: pc,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: hc,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: fn,
                  onUpsertNeedsMeCard: fa,
                  onDismissNeedsMeCard: va,
                  onInterruptTurn: mc,
                  onQueueFollowUp: gc,
                  onRunFourBotDemo: fc,
                  onSendInstruction: vc,
                  defaultAestheticScopeTag: ti,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? yc : void 0,
                  onSubmitTasteCorrection: bc,
                  onDirectExportFromAesthetic: Ic,
                  onAcceptPatch: Cc,
                  onRetryPatch: kc,
                  onRejectPatch: Sc,
                  onToggleComparePatch: Pc,
                  onPromoteTakeProposal: Tc,
                  onChangePermissionMode: Mc,
                  onUpdateBudgetCap: Rc,
                  onTriggerDemoCostApproval: xc,
                  onTriggerDemoConflict: _c,
                  onTriggerDemoBudgetCap: Bc,
                  onSelectNeedsMeOption: Ac,
                  onFreeformNeedsMeReply: wc,
                  onToggleSplitCompareCandidate: Ec,
                  onToggleAutoApprovePolicy: Nc,
                  onRollbackConflictAudit: Oc,
                  shotRoutingPreview: Ga,
                  onOpenModelSettings: jc,
                  virtualGroupRelayStatus: Io,
                  onStopTeamCollaboration: Dc,
                  onTriggerShotRoutingPreview: $c,
                  nativeNeedMeSnapshots: zs,
                  nativeNeedMeErrors: mr,
                  onResolveNativeNeedMe: gr,
                  onAuthorizeIntermediateMedia: fr,
                  onAddIntermediateMediaToTimeline: vr
                }
              ),
              $.embedBotChat && A.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                Zo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: G === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: A.leftHubWidth,
                  min: A.bounds.leftMin,
                  max: A.bounds.leftMax,
                  onResizeStart: () => A.setIsResizing(!0),
                  onResize: A.setLeftHubWidth,
                  onResizeEnd: () => A.setIsResizing(!1),
                  onReset: A.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                lu,
                {
                  locale: G,
                  embedBotChat: $.embedBotChat,
                  project: O,
                  activeClip: ir,
                  auditioning: !!xo,
                  activeGraph: Un,
                  playbackUrls: Po,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: Ja,
                  previewProxyStatusByUri: Qa,
                  projectFilePath: ne,
                  luts: O.luts,
                  playhead: O.playhead,
                  subscribePlayhead: u.subscribePlayhead,
                  getPlayhead: u.getPlayhead,
                  isPlaying: $s,
                  canUndo: N.canUndo,
                  canRedo: N.canRedo,
                  cursorsHidden: _t,
                  splitCompareOpen: ot,
                  splitPositionPct: Za,
                  comparePatch: Bo,
                  isExpanded: A.expandedZone === "preview",
                  onToggleExpand: A.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? Lc : void 0,
                  onOpenProject: e?.openProjectFile ? li : void 0,
                  onGenerateFirstShot: Uc,
                  onTogglePlay: Fc,
                  onUndo: di,
                  onRedo: ui,
                  onToggleCursorsHidden: Hc,
                  onToggleSplitCompare: ci,
                  onChangeSplitPosition: Wa
                }
              ),
              oe && A.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                Zo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: G === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: A.rightDrawerWidth,
                  min: A.bounds.rightMin,
                  max: A.bounds.rightMax,
                  onResizeStart: () => A.setIsResizing(!0),
                  onResize: A.setRightDrawerWidth,
                  onResizeEnd: () => A.setIsResizing(!1),
                  onReset: A.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                fd,
                {
                  generationCard: /* @__PURE__ */ fe.jsx(
                    du,
                    {
                      project: O,
                      clip: kt,
                      focusPrompt: Me,
                      queueAvailable: !!e?.falRunQueue,
                      ready: So,
                      quote: e?.falQuote,
                      run: ar,
                      adopt: (o) => {
                        const a = u.adoptFalTake(o);
                        return a && Le(!1), a;
                      },
                      audition: (o, a) => {
                        Le(!1), qe({ clipId: o, takeId: a }), u.selectClip(o);
                        const p = Ps(u.getSnapshot().project);
                        p && u.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => Ds(!0)
                    }
                  ),
                  locale: G,
                  connectedMemberCount: ke.filter((o) => !o.paused).length,
                  open: oe,
                  project: O,
                  activeClip: kt,
                  activeGraph: Un,
                  luts: O.luts,
                  onToggleOpen: () => Ae((o) => !o),
                  onUpdateColorGrade: (o, a, p) => u.updateColorGrade(o, a, p),
                  onUpdateLut3d: (o, a, p, v) => u.updateLut3d(o, a, p, v),
                  onUpdateAudioMix: (o, a, p) => {
                    const v = O.tracks.filter((y) => y.kind === "audio").map((y) => y.id);
                    u.updateAudioMixSpec(o, {
                      ducking: {
                        enabled: a,
                        attenuationDb: p,
                        bgmTrackIds: v
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (o, a) => {
                    u.renderAeMotionLayer(o, a);
                  },
                  onSetClipTransition: (o, a, p) => {
                    u.setClipTransition(o, a, p);
                  },
                  onApplyCommercialMotion: (o, a, p) => {
                    u.applyCommercialMotionTemplate(o, a, p);
                  },
                  onClearCommercialMotion: (o) => {
                    u.clearCommercialMotionTemplate(o);
                  },
                  onApplyMotion3D: (o, a) => {
                    u.applyMotion3DScene(o, a);
                  },
                  onClearMotion3D: (o) => {
                    u.clearMotion3DScene(o);
                  },
                  onApplyProgrammaticMotion: (o, a, p) => {
                    u.applyProgrammaticMotionTemplate(o, a, p);
                  },
                  onClearProgrammaticMotion: (o) => {
                    u.clearProgrammaticMotionTemplate(o);
                  },
                  manimProbe: Sa,
                  onApplyMathExplainer: (o, a) => {
                    u.applyMathExplainerScene(o, a);
                  },
                  onClearMathExplainer: (o) => {
                    u.clearMathExplainerScene(o);
                  },
                  onUpdateSubtitleCue: (o, a, p) => {
                    u.upsertSubtitleCue(o, a, p);
                  }
                }
              )
            ]
          }
        ),
        A.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
          Zo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: G === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: A.timelineHeight,
            min: A.bounds.timelineMin,
            max: A.bounds.timelineMax,
            onResizeStart: () => A.setIsResizing(!0),
            onResize: A.setTimelineHeight,
            onResizeEnd: () => A.setIsResizing(!1),
            onReset: A.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ fe.jsx(
          uu,
          {
            onImportMedia: e?.importMediaFiles ? zc : void 0,
            importingMedia: Bn,
            locale: G,
            project: O,
            tracks: O.tracks,
            playhead: O.playhead,
            subscribePlayhead: u.subscribePlayhead,
            getPlayhead: u.getPlayhead,
            selectedClipId: O.selectedClipId ?? null,
            botPresence: hs,
            botActions: dr,
            choreoEnteringTargets: N.choreoEnteringTargets,
            choreoPendingTargetIds: N.choreoPendingTargetIds,
            choreoActiveTargetId: N.choreoActiveTargetId,
            choreoRevealedTargetIds: N.choreoRevealedTargetIds,
            isPlaying: $s,
            isHumanTimelineDragging: N.isHumanTimelineDragging,
            cursorsHidden: _t,
            onFlushBotChoreography: Gc,
            canUndo: N.canUndo,
            canRedo: N.canRedo,
            lastTimelineError: N.lastTimelineError,
            nowMs: _o,
            trackDensity: A.trackDensity,
            onChangeTrackDensity: A.setTrackDensity,
            isExpanded: A.expandedZone === "timeline",
            onToggleExpand: A.toggleExpandTimeline,
            onSelectClip: Kc,
            onScrubPlayhead: Vc,
            onSplitAtPlayhead: Zc,
            onSplitClipAtFrame: Wc,
            onMoveClip: qc,
            onTrimClip: Qc,
            onRippleDeleteClip: Jc,
            onCloseTrackGaps: Xc,
            onSnapCutsToBeats: Yc,
            onToggleTrackSolo: el,
            onToggleTrackMute: tl,
            onToggleTrackLock: sl,
            onAddVideoTrack: ol,
            onAddAudioTrack: nl,
            onInsertMediaClip: il,
            onUpsertSubtitleCue: al,
            onUndo: di,
            onRedo: ui,
            onBeginTimelineTransaction: rl,
            onEndTimelineTransaction: cl,
            onSwitchTimeline: (o) => {
              Le(!1), qe(void 0), u.switchTimeline(o);
            },
            onCreateTimeline: () => {
              Le(!1), qe(void 0);
              const o = tn(u.getSnapshot().project).length;
              u.createTimeline({ name: `时间轴 ${o + 1}` });
            },
            onDuplicateTimeline: (o) => {
              Le(!1), qe(void 0), u.duplicateTimeline(o);
            },
            onRenameTimeline: (o, a) => u.renameTimeline(o, a),
            onDeleteTimeline: (o) => {
              Le(!1), qe(void 0), u.deleteTimeline(o);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? xr : void 0,
            importingTimelineProject: Ye
          }
        ),
        /* @__PURE__ */ fe.jsx(
          pu,
          {
            presence: hs,
            containerRef: Z,
            hidden: _t,
            nowMs: _o,
            activeTargetId: N.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ fe.jsx(
          vd,
          {
            hostAdapter: e,
            project: O,
            open: Co,
            initialFormat: Ka,
            manifests: O.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => ko(!1),
            onPlanExport: wr
          }
        ),
        /* @__PURE__ */ fe.jsx(
          yd,
          {
            open: Zt,
            locale: G,
            modelPoolConfig: O.modelPoolConfig,
            budgetGuard: O.budgetGuard,
            costLedger: O.costLedger,
            cycleSpentUsd: O.cycleSpentUsd,
            onClose: () => Ds(!1),
            onUpdateModelPool: (o) => {
              const a = u.updateModelPoolConfig(o);
              se(
                `已更新模型池配置：共勾选 ${a.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (o) => {
              const a = u.updateBudgetGuard(o);
              se(
                `已保存三档额度上限：单次 $${a.runCostCapUsd.toFixed(2)} / 工程 $${a.projectCostCapUsd.toFixed(2)} / 周期 $${a.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: jt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Ls,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? si : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          bd,
          {
            open: so,
            locale: G,
            discoveredBots: ve,
            defaultResponderBotId: De,
            probeDurationMs: Ha,
            refreshing: Dn,
            statusMessage: ra,
            statusTone: ca,
            handoffPromptText: la,
            autoExpandPrompt: Ca,
            hostOffline: Oe !== null && (Oe.status === "installed_not_running" || Oe.status === "not_installed"),
            mcpInstallFailedBotIds: da,
            onClose: () => oo(!1),
            onRefresh: Ot,
            onAuthorizeBot: Zn,
            onEnsureBotVideoStudioMcp: br,
            onSetDefaultLead: Jn,
            onProposeNewBot: Sr,
            onCopyPrompt: jt,
            onOpenRoleSoulEditor: (o, a) => {
              oo(!1), Tn(o ?? De ?? null), Pn(a ?? "soul"), bo(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          Id,
          {
            open: Da,
            locale: G,
            initialTab: $a,
            bots: ve.filter((o) => o.origin === "orca_real_bot"),
            activeBotId: La ?? De,
            environmentId: Be,
            onClose: () => bo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ fe.jsx(
          Cd,
          {
            open: io,
            initialTab: ua,
            locale: G,
            provisioningMode: bt,
            existingGroups: hn,
            discoveredBots: ve,
            loadingGroups: ha,
            busy: ma,
            provisioningResult: ro,
            statusMessage: ya,
            statusTone: ba,
            errorMessage: ka,
            autoExpandPrompt: Ia,
            onClose: () => pn(!1),
            onRefreshGroups: qn,
            onImportGroup: Ir,
            onProvisionTemplate: Cr,
            onRefreshTemplateStatus: kr,
            onCopyGuidedSetup: jt,
            onOpenOrcaApp: si
          }
        )
      ]
    }
  );
}
const Wu = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "14d7b6911b82eefa63ad43d89b2c0048de8ee8be",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: rd
});
function qu(f, e) {
  const t = dl.createRoot(f);
  return t.render(mi.createElement(Di, e)), {
    rerender(s) {
      t.render(mi.createElement(Di, s));
    },
    unmount() {
      t.unmount();
    }
  };
}
export {
  Xu as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Yu as ActiveStudioSessionPointerSchema,
  ah as AestheticScoreBadge,
  Qp as AestheticTasteFeedbackPopover,
  ep as BANNED_TEAM_JARGON_TOKENS,
  Qe as BOT_ROLE_DEFAULTS,
  tp as BUILTIN_DIRECTOR_SKILL_IDS,
  sp as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Rl as BotActionEventSchema,
  op as BotDrivenParameterPatchSchema,
  Ml as BotPresenceStateSchema,
  np as BuiltinDirectorSkillIdSchema,
  ip as CLIP_TRANSITION_PRESET_IDS,
  Xp as COMMERCIAL_MOTION_TEMPLATES,
  Yp as COMMERCIAL_MOTION_TEMPLATE_IDS,
  ap as ClipTransitionPresetIdSchema,
  Ki as ClipTransitionSchema,
  rp as CollaborationRoomStateSchema,
  Ji as CommercialMotionBaseParamsSchema,
  Qi as CommercialMotionTemplateIdSchema,
  cp as DEFAULT_FAL_MODEL_CATALOG,
  sn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  lp as DEFAULT_POSTPROCESSING_STACK,
  dp as DIRECTOR_SKILLS_CATALOG,
  up as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  pp as DirectorSkillCatalogEntrySchema,
  hp as DirectorSkillUpstreamSourceSchema,
  _l as GitHubBindingStateSchema,
  mp as GitHubBotActionRequestSchema,
  gp as MATH_EXPLAINER_TEMPLATES,
  fp as MATH_EXPLAINER_TEMPLATE_IDS,
  vp as MIT_GL_TRANSITION_MANIFEST,
  eh as MOTION_3D_PRESETS,
  yp as MOTION_3D_PRESET_IDS,
  Cl as MathExplainerSceneSchema,
  pl as Motion3DPresetIdSchema,
  Gi as Motion3DSceneSchema,
  pu as MultiBotCursorLayer,
  Zl as NeedsMeDecisionCardSchema,
  Xl as ORCA_PLUGIN_INSTALL_COMMAND,
  rd as OVS_CORE_SCHEMA_VERSION,
  bp as OrcaBotServerInfoSchema,
  Ip as OrcaHostProbeResultSchema,
  Cp as OrcaHostProbeResultV2Schema,
  kp as PRESET_VIDEO_TEAM_TEMPLATES,
  th as PROGRAMMATIC_MOTION_TEMPLATES,
  Sp as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Pp as PluginSidebarCockpitStateSchema,
  Tp as PostprocessingStackSchema,
  Sl as ProgrammaticMotionParamsSchema,
  Mp as ProgrammaticMotionSceneSchema,
  kl as ProgrammaticMotionTemplateIdSchema,
  Yt as ProjectDocumentSchema,
  Rp as ProposeNewStudioBotResultSchema,
  xp as StudioBotCapabilityRecordSchema,
  _p as StudioCarrierModeSchema,
  Bp as StudioHostCapabilitiesSchema,
  Ws as TEAM_CREATION_HANDOFF_HINT_ZH,
  Ap as TeamProvisioningError,
  wp as TeamProvisioningResultSchema,
  Ep as TimelineSequenceSchema,
  Wu as VENDOR_PROVENANCE,
  rh as VisualTreatmentCard,
  Di as WorkbenchApp,
  Lu as WorkbenchStore,
  Tl as applyConfirmedBotPatchToProject,
  El as applyTimelineEditProposalInProject,
  Np as assertSafeCliBotRef,
  yi as buildGuidedGroupSetupPayload,
  Op as buildMultiBotCollabPrompt,
  nd as buildSanitizedOfferCommand,
  ed as buildSingleBotCreationPromptZh,
  td as buildSingleBotCreationTargetHintZh,
  od as buildTeamCreationBotPromptZh,
  jp as classifyStudioBotLinkState,
  Ft as createBuiltinLocalPerspectiveBots,
  Rt as createDefaultCollaborationRoomState,
  Yl as createDefaultHarnessManifest,
  Dp as createDefaultPostprocessingStack,
  $p as createInitialProject,
  le as createRationalTime,
  Jl as createStudioHostCapabilities,
  He as createTimeRange,
  $i as createTimelineInProject,
  Hi as deleteTimelineInProject,
  Li as duplicateTimelineInProject,
  Pl as fromBridgeV1ApplyBotPatch,
  Lp as fromBridgeV1GitHubSyncAction,
  vt as getActiveTimelineId,
  Up as getDirectorSkillById,
  Fp as getDirectorSkillsForRole,
  Hp as getMitTransitionManifestEntry,
  Dd as getMotion3DPreset,
  Jd as getProgrammaticMotionTemplate,
  tn as getProjectTimelines,
  bl as importTimelinesIntoProject,
  Al as inspectTimelineForProject,
  au as isBotPresenceActive,
  Gp as isBuiltinDirectorSkillId,
  sh as listCommercialMotionTemplates,
  zp as listMitTransitionPresets,
  oh as listMotion3DPresets,
  nh as listProgrammaticMotionTemplates,
  Kp as matchExplicitDirectorSkillIdInText,
  qu as mountWorkbenchUi,
  wl as proposeTimelineEditInProject,
  Fi as renameTimelineInProject,
  ch as resolveActiveClipTransitionAtPlayhead,
  lh as resolveClipCommercialMotion,
  ql as routeRoomMessage,
  Vp as sanitizeSafeCliBotRef,
  Zp as searchOfflineFalModels,
  $l as selectModelForShot,
  Ui as switchTimelineInProject,
  Ve as syncActiveTimelineSnapshot,
  Wp as toBridgeV1Snapshot,
  ft as validateProjectInvariants
};
