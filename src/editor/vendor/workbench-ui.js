/* Bundled offline from IcestoneTech/video-studio-core@4c908aaddb4ceaee0e81f429979376b7cb7a5569 (@ovs/workbench-ui) */
import { r as I, j as fe, c as dl, R as mi } from "./react-vendor.js";
import { getActiveTimelineId as bt, aG as eo, D as cn, syncActiveTimelineSnapshot as Ve, createTimelineInProject as $i, getProjectTimelines as tn, duplicateTimelineInProject as Li, switchTimelineInProject as Ui, renameTimelineInProject as Fi, deleteTimelineInProject as Hi, createTimeRange as He, ClipSchema as as, S as ul, B as rs, aH as pl, M as Gi, createRationalTime as le, aI as zi, aJ as Ki, v as vt, aK as yt, o as Vi, t as hl, aL as ml, createBlankStudioProject as gl, ProjectDocumentSchema as es, AssetReferenceSchema as Ho, l as fl, aM as vl, aN as yl, importTimelinesIntoProject as bl, aO as Il, MathExplainerSceneSchema as Cl, e as Sl, d as kl, aP as Pl, _ as Qe, af as Tl, aQ as Ml, aR as Rl, aS as xl, aT as _l, a as Bl, aU as Al, aV as wl, aW as El, aX as Nl, a7 as gi, aE as Ol, ab as jl, aY as Dl, ah as sn, aZ as $l, a_ as Ll, a4 as Ul, a$ as Fl, b0 as fi, b1 as Hl, b2 as Go, b3 as Gl, b4 as zl, b5 as Kl, b6 as Vl, b7 as Zl, a9 as xt, parseOvsActionsFromReply as Zs, orcaHistoryFingerprint as Ws, b8 as ft, b9 as zo, extractFallbackLocalMediaActionsFromReply as Ko, ba as Wl, bb as on, routeRoomMessage as ql, ac as Ql, bc as to, bd as Jl, a8 as vi, ar as Xl, aa as Yl, be as ed, bf as td, bg as sd, bh as od, bi as nd, bj as yi, ai as id, bk as qs, extractRawMentionHandles as ad, O as rd } from "./core-schema.js";
import { bl as Xu, bm as Yu, bn as ep, BUILTIN_DIRECTOR_SKILL_IDS as tp, bo as sp, bp as op, BuiltinDirectorSkillIdSchema as np, X as ip, bq as ap, br as rp, ax as cp, bs as lp, DIRECTOR_SKILLS_CATALOG as dp, DIRECTOR_SKILLS_UPSTREAM_SOURCE as up, DirectorSkillCatalogEntrySchema as pp, DirectorSkillUpstreamSourceSchema as hp, bt as mp, MATH_EXPLAINER_TEMPLATES as gp, MATH_EXPLAINER_TEMPLATE_IDS as fp, x as vp, bu as yp, bv as bp, bw as Ip, bx as Cp, aF as Sp, by as kp, bz as Pp, c as Tp, bA as Mp, bB as Rp, bC as xp, bD as _p, bE as Bp, bF as Ap, bG as wp, TimelineSequenceSchema as Ep, bH as Np, as as Op, bI as jp, bJ as Dp, createInitialProject as $p, bK as Lp, getDirectorSkillById as Up, getDirectorSkillsForRole as Fp, E as Hp, isBuiltinDirectorSkillId as Gp, bL as zp, matchExplicitDirectorSkillIdInText as Kp, bM as Vp, aw as Zp, am as Wp } from "./core-schema.js";
import { I as cd, W as Zi, D as Qs, d as bi, e as ld, f as dd, P as ud, O as pd, g as hd, G as md, S as gd, h as fd, E as vd, i as yd, j as bd, T as Id, k as Cd, l as is, m as Sd } from "./workbench-modals.js";
import { A as Qp } from "./workbench-modals.js";
import { D as kd, q as Pd, s as Td, v as Md, t as Rd, u as xd, w as _d, x as Bd, y as Ad, A as wd, B as Ed, z as Nd, E as Od, F as jd, G as Wi, H as Ms, I as nn, J as qi, K as so, j as Dd, k as Qi, m as Ji, l as Xi, T as os, L as Yi, O as $d, Q as Ii, R as Ci, S as Ld, U as oo, V as Si, X as ki, Y as Pi, Z as Ti, _ as Ud, $ as Fd, a0 as Hd, a1 as Gd, a2 as zd, a3 as Kd, a4 as Vd, a5 as Vo, a6 as Zd, a7 as Wd, a8 as qd, a9 as Qd, n as Jd } from "./ovs-engines.js";
import { o as Xp, aa as Yp, M as eh, P as th, ab as sh, ac as oh, ad as nh } from "./ovs-engines.js";
import { r as Xd, p as Yd, b as an, g as eu, B as tu, d as ts, e as Zo, h as Ps, i as su, j as ou, k as nu, l as ss, m as iu, n as au, A as ru, o as cu, q as Wo, P as lu, F as du, s as uu, M as pu, t as hu, v as Mi } from "./workbench-components.js";
import { w as ah, V as rh, x as ch, y as lh } from "./workbench-components.js";
const Ri = "ovs.webgpu-compositor", xi = "ovs.export-interop", _i = kd.id, ln = {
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
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), s = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), i = mu.filter(
    (u) => e.some(
      (m) => !m.isMock && m.capabilities.includes(u)
    )
  ), n = t.length, r = n > 0 ? "external_enhanced" : "builtin_ready", d = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : jd;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: s.length,
    badgeLabel: d,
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
function ns(f, e) {
  return JSON.stringify([f, e]);
}
function ct(f) {
  return f?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Ai(f, e, t) {
  const s = [], i = [], n = [], r = /* @__PURE__ */ new Set();
  for (const d of f) {
    if (d.type !== "import_local_media") {
      s.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: u, startSec: m, title: h } = d, C = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      u,
      u === void 0 ? m : void 0,
      h
    ]), x = C(d.filePath);
    if (r.has(x)) continue;
    const g = e ? await e(d, t).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in g) {
      n.push(g.error);
      continue;
    }
    const v = C("pending" in g ? g.pending.filePath : g.filePath);
    r.has(v) || ("pending" in g ? i.push(g.pending) : s.push({ ...d, filePath: g.filePath })), r.add(x), r.add(v);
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
  const t = (c) => cn(c, e), s = (c, u) => {
    const m = Math.round((rs(c) + rs(u)) * e);
    return le(Math.max(u.value > 0 ? 1 : 0, m - t(c).value), e);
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
      clips: c.clips.map((u) => ({
        ...u,
        timelineStart: t(u.timelineStart),
        sourceRange: {
          startTime: t(u.sourceRange.startTime),
          duration: s(u.timelineStart, u.sourceRange.duration)
        },
        mediaRef: r(u.mediaRef),
        takes: u.takes.map((m) => ({ ...m, mediaRef: r(m.mediaRef) })),
        markers: u.markers.map(n),
        subtitleCues: u.subtitleCues.map((m) => ({ ...m, range: i(m.range) })),
        beatMarkers: u.beatMarkers.map((m) => ({ ...m, time: t(m.time) }))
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
function Su(f, e) {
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
function ku(f, e) {
  try {
    if (sa(f, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (t) {
    return t.message;
  }
}
function Pu(f, { action: e, media: t }, s) {
  const i = f.settings.fps, n = (v) => le(v, i), r = (v) => Math.round(rs(v) * i), d = (v, M, B = 0) => v ?? (M === void 0 ? B : Math.round(M * i)), c = (v, M, B = !1) => {
    const S = sa(f, v, M, B);
    if (S) return { track: S, project: f };
    const _ = M ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${s}_track`), w = zi.parse({ kind: v, id: _, name: Su(v, _) });
    return { track: w, project: { ...f, tracks: [...f.tracks, w] } };
  };
  if (e.type === "create_timeline") {
    const v = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, M = e.aspectRatio ? v[e.aspectRatio] : void 0, B = e.width ?? M?.[0], S = e.height ?? M?.[1];
    return {
      project: $i(f, {
        name: e.name,
        settings: {
          ...B !== void 0 ? { width: B } : {},
          ...S !== void 0 ? { height: S } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const v = tn(f), M = (B) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const S = v.filter((_) => _.name === e.name);
        if (S.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (S.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${S.map((_) => _.id).join("、")}），请指定具体的 timelineId。`);
        return S[0].id;
      }
      if (B)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return bt(f);
    };
    return e.type === "duplicate_timeline" ? { project: Li(f, M(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Ui(f, M(!0)) } : e.type === "rename_timeline" ? { project: Fi(f, e.timelineId ?? bt(f), e.name) } : { project: Hi(f, M(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: v, width: M = f.settings.width, height: B = f.settings.height, fps: S = i } = e, _ = S === i ? f : ea(f, S);
    return { project: Ve({ ..._, name: v ?? f.name, settings: { ..._.settings, width: M, height: B, fps: S } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && t) {
    const v = e.type === "add_shot_clip" ? e : void 0, M = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = v?.trackKind ?? (M && v ? f.tracks.find((l) => l.id === M)?.kind ?? ta(M) : void 0) ?? (t?.kind === "audio" ? "audio" : "video"), S = c(B, M, !!v?.trackKind);
    if (S.track.locked) throw new Error("轨道已锁定。");
    const _ = t ? Math.floor(t.durationSeconds * i + 1e-6) : d(v?.durationFrames, v?.durationSec, 3 * i), w = He(n(0), n(Math.max(1, Math.round(_))));
    if (e.type === "import_local_media" && t) {
      const l = {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      };
      if (e.replaceTrack) {
        const W = as.parse({
          id: s,
          name: e.title ?? t.name ?? "素材",
          timelineStart: n(d(e.startFrame, e.startSec, 0)),
          sourceRange: w,
          nodeGraphId: f.nodeGraphs[0]?.id,
          mediaRef: l
        }), N = Cs(S.project, S.track, []);
        return { project: Ms(N, S.track.id, W), primary: W };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const W = Ei(t.filePath), N = S.track.clips.find(
          (F) => Ei(F.mediaRef.uri) === W
        );
        if (N) {
          const F = {
            ...N,
            name: e.title ?? t.name ?? N.name,
            sourceRange: w,
            mediaRef: { ...N.mediaRef, ...l }
          };
          return {
            project: Cs(
              S.project,
              S.track,
              S.track.clips.map((K) => K.id === N.id ? F : K)
            ),
            primary: F,
            warning: `目标轨道 ${S.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${t.filePath}`
          };
        }
      }
    }
    const H = S.track.clips.reduce((l, W) => Math.max(l, r(W.timelineStart) + r(W.sourceRange.duration)), 0), L = as.parse({
      id: s,
      name: e.title ?? v?.label ?? t?.name ?? "分镜",
      timelineStart: n(d(e.startFrame, e.startSec, H)),
      sourceRange: w,
      nodeGraphId: f.nodeGraphs[0]?.id,
      mediaRef: t ? {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      } : { uri: `ovs://storyboard/${s}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? wi(v.transitionIn, Math.min(0.5, _ / i), `${s}_in`) : void 0
    });
    return { project: Ms(S.project, S.track.id, L), primary: L };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle");
    let M = e.subtitleId ?? `${s}_cue`, B = e.subtitleId ? v.track.clips.find((F) => F.subtitleCues.some((K) => K.id === M)) : void 0, S = B?.subtitleCues.find((F) => F.id === M);
    const _ = d(e.startFrame, e.startSec, r(S ? S.range.startTime : f.playhead)), w = d(e.endFrame, e.endSec, S ? _ + r(S.range.duration) : _ + Math.round(2 * i));
    if (w <= _) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const F = e.text.trim(), K = w - _;
      for (const de of v.track.clips) {
        const me = de.subtitleCues.find(
          (be) => be.text.trim() === F && r(be.range.startTime) === _ && r(be.range.duration) === K
        );
        if (me) {
          B = de, S = me, M = me.id;
          break;
        }
      }
    }
    const H = ul.parse({ id: M, text: e.text, range: He(n(_), n(w - _)), style: e.style ?? S?.style }), L = B ?? v.track.clips.find((F) => F.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((F) => F.mediaRef.uri.startsWith("ovs://subtitles/")), l = L ?? as.parse({
      id: s,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: He(n(0), n(w)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${s}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), W = l.subtitleCues.some((F) => F.id === M) ? l.subtitleCues.map((F) => F.id === M ? H : F) : [...l.subtitleCues, H], N = {
      ...l,
      subtitleCues: W,
      sourceRange: { ...l.sourceRange, duration: n(Math.max(w, r(l.sourceRange.duration))) }
    };
    return { project: Cs(v.project, v.track, L ? v.track.clips.map((F) => F.id === l.id ? N : F) : [...v.track.clips, N]), primary: { ...N, timelineStart: n(_) } };
  }
  if (e.type === "update_color_grade") {
    const v = f.nodeGraphs.find((j) => j.nodes.some((A) => A.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const M = eu(f.luts), B = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, S = B && M.find((j) => j.id === B || j.title === B), _ = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, w = (j) => typeof j == "number" && Number.isFinite(j) ? j : void 0, H = (j, A, q) => Math.max(A, Math.min(q, j)), L = w(e.exposure), l = w(e.contrast), W = w(e.saturation), N = w(e.temperature), F = w(e.warmth), K = L !== void 0 || l !== void 0 || W !== void 0 || N !== void 0 || F !== void 0, de = !!(e.lutPreset && !S && _ === void 0);
    if (de && !K) {
      const j = M.map((A) => A.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${j}。`);
    }
    let me = N;
    me === void 0 && F !== void 0 && (me = Math.abs(F) <= 1 ? F * 100 : F);
    const be = me === void 0 ? _ : H(me, -100, 100), ne = v.nodes.map((j) => {
      if (j.kind === "lut_3d" && S) return { ...j, params: { ...j.params, lutId: S.id } };
      if (j.kind !== "color_grade") return j;
      const A = L !== void 0 ? H(L, -6, 6) : j.params.exposure, q = l !== void 0 ? H(l, 0, 3) : j.params.contrast, we = W !== void 0 ? H(W, 0, 3) : j.params.saturation, Ee = be ?? j.params.temperature;
      return { ...j, params: { ...j.params, exposure: A, contrast: q, saturation: we, temperature: Ee } };
    }), Ae = S && ne.some((j) => j.kind === "lut_3d") && !f.luts.some((j) => j.id === S.id), Me = de ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...f,
        luts: Ae ? [...f.luts, S] : f.luts,
        nodeGraphs: f.nodeGraphs.map((j) => j.id === v.id ? { ...v, nodes: ne } : j)
      },
      ...Me ? { warning: Me } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: f };
  const u = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, h = e.clipId ?? (m === void 0 ? f.selectedClipId : void 0), C = f.tracks.find((v) => u ? v.id === u : h ? v.clips.some((M) => M.id === h) : v.kind === "video"), x = h ? C?.clips.find((v) => v.id === h) : C?.clips[m ?? -1];
  if (!C || !x) throw new Error("未找到目标片段。");
  if (C.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Cs(f, C, C.clips.filter((v) => v.id !== x.id)) };
  if (e.type === "split_clip") {
    const v = n(d(e.atFrame, e.atSec, r(f.playhead))), M = nn(f, x.id, v), B = M.tracks.find((S) => S.id === C.id)?.clips.find((S) => r(S.timelineStart) === v.value);
    return { project: M, primary: B };
  }
  if (e.type === "move_clip") {
    const v = n(d(e.startFrame, e.startSec, r(x.timelineStart)));
    return { project: qi(f, x.id, e.targetTrackId ?? C.id, v), primary: { ...x, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = r(x.sourceRange.startTime), M = e.inFrame ?? v, B = v + r(x.sourceRange.duration), S = e.outFrame ?? d(e.durationFrames, e.durationSec, B - M) + M;
    if (S <= M) throw new Error("修剪后的片段必须大于零帧。");
    let _ = f;
    return S > B && (_ = so(_, x.id, "out", n(S - B))), M !== v && (_ = so(_, x.id, "in", n(M - v))), S < B && (_ = so(_, x.id, "out", n(S - B))), { project: _, primary: _.tracks.find((w) => w.id === C.id)?.clips.find((w) => w.id === x.id) };
  }
  let g;
  if (e.type === "set_transition") {
    const v = Math.min(30, rs(x.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    g = { ...x, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: wi(e.transitionType ?? e.typeName ?? "fade", v, s) };
  } else if (e.type === "apply_motion_3d") {
    const v = pl.parse(e.preset), M = Gi.parse({ ...Dd(v).defaultScene, ...e.params, presetId: v });
    g = { ...x, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const v = Qi.parse(e.preset), M = Ji.parse({ ...Xi(v).defaultParams, ...e.params });
    g = { ...x, metadata: { ...x.metadata, commercialMotion: { templateId: v, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Cs(f, C, C.clips.map((v) => v.id === x.id ? g : v)), primary: g };
}
function qo(f, e, t) {
  let s = f, i;
  const n = [], r = [];
  let d = 0;
  e.forEach((x, g) => {
    try {
      const v = bt(s), M = Pu(s, x, `chat_${eo(t).slice(0, 14)}_${g}`);
      if (M.warning && n.push(M.warning), M.project === s) return;
      const B = bt(M.project);
      s = M.project, B !== v ? i = M.primary : i ??= M.primary, i && i.timelineStart.rate !== s.settings.fps && (i = { ...i, timelineStart: cn(i.timelineStart, s.settings.fps) }), r.push(x.action.type);
    } catch (v) {
      d += 1, n.push(`${x.action.type}：${v instanceof Error ? v.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && s.tracks.some((x) => x.clips.some((g) => g.id === i?.id)) ? s = { ...s, selectedClipId: i.id, playhead: i.timelineStart } : s.selectedClipId && !s.tracks.some((x) => x.clips.some((g) => g.id === s.selectedClipId)) && (s = { ...s, selectedClipId: null }), s = Ve(s);
  const c = r.filter((x) => x === "add_shot_clip").length, u = r.filter((x) => x === "upsert_subtitle").length, m = r.includes("update_color_grade"), h = r.filter((x) => x.endsWith("_timeline")).length, C = [
    h ? `${h} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: s, appliedCount: r.length, skippedCount: d, warnings: n, summaryZh: `已同步时间轴：${C || `${r.length} 项编辑`}` };
}
const Ts = (f) => f !== null && typeof f == "object" && !Array.isArray(f), ks = (f, e) => f === e || JSON.stringify(f) === JSON.stringify(e), Qo = (f) => Ts(f) && Object.keys(f).length === 2 && typeof f.value == "number" && typeof f.rate == "number";
function Tu(f, e) {
  const t = ({ revision: s, updatedAt: i, ...n }) => n;
  return !ks(t(f), t(e));
}
function Jo(f) {
  const e = /* @__PURE__ */ new Map();
  for (const t of f) {
    const s = Ts(t) ? t.messageId ?? t.id : void 0;
    if (typeof s != "string" || e.has(s)) return;
    e.set(s, t);
  }
  return e;
}
function rn(f, e, t, s) {
  if (ks(e, f) || ks(e, t)) return t;
  if (ks(t, f)) return e;
  if (s && Qo(f) && Qo(e) && Qo(t) && (f.rate !== e.rate || f.rate !== t.rate))
    return ks(cn(f, t.rate), t) ? e : t;
  if (Ts(e) && Ts(t) && (f === void 0 || Ts(f))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, rn(f?.[n], e[n], t[n], s)]));
  }
  if (Array.isArray(e) && Array.isArray(t) && (f === void 0 || Array.isArray(f))) {
    const i = Jo(f ?? []), n = Jo(e), r = Jo(t);
    if (i && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => rn(i.get(c), n.get(c), r.get(c), s)).filter((c) => c !== void 0);
  }
  return t;
}
function Js(f) {
  const e = f?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function oa(f, e, t, s = !1) {
  const i = e.collaborationRoom, n = t.collaborationRoom, r = f.collaborationRoom ?? (s ? void 0 : i), d = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !i?.messages.length) return f;
  const c = new Map(r?.messages.map((m) => [m.messageId, m])), u = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const h = u.get(m.messageId), C = m.turnTrace?.actionExecution, x = h?.turnTrace?.actionExecution;
    C && (!x || !s || x.status === "proposed" && C.status !== "proposed" || x.status === "applied" && C.status === "undone") || !h && (s || m.turnTrace) || Js(m) && !Js(h) && (!s || !x) ? c.set(m.messageId, m) : h && Js(h) && !Js(m) && c.set(m.messageId, h);
  }
  return {
    ...f,
    collaborationRoom: {
      ...r ?? yt(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function Mu(f, e, t, s) {
  if (!f.timelines?.length) return f;
  const i = bt(f);
  if (t.activeTimelineId === s.activeTimelineId)
    return Ve(f);
  const n = bt(e);
  if (!s.timelines?.length && t.timelines?.length && i !== n) {
    const d = f.timelines.map(
      (u) => u.id === n ? { ...u, settings: s.settings, tracks: s.tracks, playhead: s.playhead, selectedClipId: s.selectedClipId ?? null } : u
    ), c = d.find((u) => u.id === i) ?? d[0];
    return { ...f, timelines: d, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = f.timelines.find((d) => d.id === i) ?? f.timelines[0];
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
  return vt(t).valid ? t : e;
}
function Ru(f, e, t) {
  const s = f.settings.fps !== e.settings.fps || f.settings.fps !== t.settings.fps;
  try {
    const i = oa(rn(f, e, t, s), e, t), n = Mu(i, f, e, t), r = s ? ea(n, n.settings.fps) : n;
    if (vt(r).valid) return r;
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
    const d = r.kind === "audio", c = dn(t, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${f.revision}_${n}`, m = ia(r.durationSeconds, s), h = He(le(0, s), m);
    t = Ms(c.project, c.track.id, as.parse({
      id: u,
      name: r.name,
      timelineStart: un(c.track, s),
      sourceRange: h,
      nodeGraphId: d ? void 0 : f.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: h,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), i ??= u;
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
  const d = f.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return Ms(i.project, i.track.id, as.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? un(i.track, s),
    sourceRange: He(le(0, s), aa(n, t, s)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function Bu(f, e) {
  const t = f.tracks.find((g) => g.kind === "take-candidates"), s = t?.clips.find((g) => g.takes.some((v) => v.id === e)), i = s?.takes.find((g) => g.id === e);
  if (!s || !i || !t) return f;
  const { track: n, project: r } = dn(f, "video", "trk_v1", "V1 主轨");
  if (n.locked || t.locked)
    throw new os("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = f.settings.fps, c = n.clips.find((g) => g.id === s.metadata?.generationTargetClipId), u = aa(i, s.sourceRange.duration.value / d, d), m = He(
    le(0, d),
    c && Vi(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), h = {
    ...c ?? s,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? un(n, d),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? f.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, C = s.takes.filter((g) => g.id !== e), x = {
    ...r,
    selectedClipId: h.id,
    tracks: r.tracks.map((g) => g.id === n.id ? { ...g, clips: c ? g.clips.map((v) => v.id === h.id ? h : v) : [...g.clips, h] } : g.id !== t.id ? g : { ...g, clips: g.clips.flatMap((v) => v.id !== s.id ? [v] : C.length ? [{ ...v, takes: C, mediaRef: C[0].mediaRef }] : []) })
  };
  return Yi(x, h.id, e);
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
  const e = f.audioMixSpec ?? oo(-14), t = f.voiceProfiles?.[0] ?? null;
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
  const e = f.settings.fps, t = f.settings.sampleRate === 44100 ? 44100 : 48e3, s = Number((1e3 / e).toFixed(2)), i = f.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), r = f.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((u) => u.subtitleCues)), d = i.reduce((c, u) => {
    const m = u.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: t,
    maxAllowedDriftMs: s,
    measuredDriftMs: Number(d.toFixed(2)),
    withinOneFrame: d <= s,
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
const Ut = 2500, Ni = 3e4, $u = "bot-group-member-";
function Oi(f) {
  return f.toLowerCase().startsWith($u);
}
function Xs(f) {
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
function Rt(f) {
  return !!(f.readOnlySideChat || f.turnTrace?.turnId?.startsWith("side_") || f.messageId.startsWith("msg_orca_side_"));
}
function at(f) {
  return !Rt(f) && f.messageId.startsWith("msg_orca_") && !f.messageId.startsWith("msg_orca_history_");
}
function Xo(f) {
  if (f.senderType !== "bot" || !f.content.trim()) return !1;
  const e = f.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Mt(f) {
  return f.orcaChatId ?? f.turnTrace?.orcaChatId;
}
function Ss(f, e, t) {
  return !f || !e || f === e ? !0 : Oi(f) || Oi(e);
}
function rt(f) {
  return f.turnTrace?.actionExecution?.batchKey ?? ns(f.turnTrace?.turnId ?? f.messageId, f.messageId);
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
    }, n = s.execute.bind(s), r = s.patchSnapshots.bind(s), d = s.undo.bind(s), c = s.redo.bind(s);
    s.execute = (u, m) => (i(), n(
      {
        ...u,
        apply: (h) => Ve(u.apply(h))
      },
      m ? Ve(m) : void 0
    )), s.patchSnapshots = (u) => {
      i(), r((m) => Ve(u(m)));
    }, s.undo = () => (i(), d()), s.redo = () => (i(), c()), this.history = s, this.exportProvider = t.exportProvider ?? ln, this.connectorRegistry = t.connectorRegistry ?? vu(t.connectorEnv, {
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
    const i = (S) => {
      const _ = S?.trim();
      if (!(!_ || _ === "bot" || _ === "human-workbench" || _ === "creator-local"))
        return _;
    }, n = t.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((S) => S.messageId)
    ), d = new Set((e.botActions ?? []).map((S) => S.id)), c = new Map(
      (e.botPresence ?? []).map((S) => [S.botId, S])
    ), u = (S) => {
      if (s?.botId === S && s.displayName && s.displayName !== S && s.displayName.toLowerCase() !== "bot")
        return s.displayName;
      const _ = this.discoveredBots.find(
        (H) => H.botId === S
      )?.displayName;
      if (_ && _ !== S) return _;
      for (let H = n.length - 1; H >= 0; H--) {
        const L = n[H];
        if (L.senderId === S && L.senderName && L.senderName !== S && L.senderName.toLowerCase() !== "bot")
          return L.senderName;
      }
      const w = (t.botPresence ?? []).find(
        (H) => H.botId === S
      )?.displayNameZh;
      if (w && w !== S) return w;
    }, m = {}, h = (S, _) => {
      const w = i(S);
      if (!w) return;
      const H = this.discoveredBots.find((l) => l.botId === w), L = ou(
        w,
        [_, H?.role, H?.displayName].filter(Boolean).join(" ")
      );
      m[L] || (m[L] = {
        botId: w,
        displayName: u(w)
      });
    }, C = (t.botActions ?? []).filter(
      (S) => !d.has(S.id)
    );
    for (const S of [...C].sort(
      (_, w) => _.botId < w.botId ? -1 : _.botId > w.botId ? 1 : 0
    ))
      h(S.botId, S.role);
    const x = this.teamLiveStatus.filter((S) => S.state === "working").sort((S, _) => S.botId < _.botId ? -1 : S.botId > _.botId ? 1 : 0);
    for (const S of x)
      h(S.botId, S.activeSummary);
    const g = (t.botPresence ?? []).filter((S) => {
      const _ = c.get(S.botId);
      return S.status === "working" || !_ || _.updatedAtIso !== S.updatedAtIso;
    }).sort((S, _) => S.botId < _.botId ? -1 : S.botId > _.botId ? 1 : 0);
    for (const S of g)
      h(S.botId, S.role);
    const v = n.filter((S) => S.senderType === "bot"), M = v.filter(
      (S) => S.turnTrace?.state === "working" || S.turnTrace?.state === "thinking" || !r.has(S.messageId)
    ).sort((S, _) => S.senderId < _.senderId ? -1 : S.senderId > _.senderId ? 1 : 0);
    for (const S of M) {
      const _ = i(S.senderId) ?? i(S.routedToBotIds[0]);
      h(_, S.senderName);
    }
    for (const S of [...this.discoveredBots].filter((_) => _.origin === "orca_real_bot").sort((_, w) => _.botId < w.botId ? -1 : _.botId > w.botId ? 1 : 0))
      h(S.botId, `${S.role ?? ""} ${S.displayName}`);
    let B = i(s?.botId);
    if (!B && C.length > 0 && (B = i(C[C.length - 1].botId)), !B && g.length > 0 && (B = i(g[g.length - 1].botId)), !B && M.length > 0) {
      const S = M[M.length - 1];
      B = i(S.senderId) ?? i(S.routedToBotIds[0]);
    }
    if (!B) {
      const S = new Set(
        (t.pendingTimelineProposals ?? []).map((w) => w.proposalId)
      ), _ = (t.pendingTimelineProposals ?? []).find(
        (w) => i(w.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (w) => !S.has(w.proposalId) && i(w.botId)
      );
      _ && (B = i(_.botId));
    }
    if (!B) {
      const S = new Set(
        (t.pendingBotPatches ?? []).map((w) => w.patchId)
      ), _ = (t.pendingBotPatches ?? []).find((w) => i(w.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (w) => !S.has(w.patchId) && i(w.authorBotId)
      );
      _ && (B = i(_.authorBotId));
    }
    if (!B && x.length > 0 && (B = i(x[0].botId)), !B && v.length > 0) {
      const S = v[v.length - 1];
      B = i(S.senderId) ?? i(S.routedToBotIds[0]);
    }
    return !B && s?.preferredRole && m[s.preferredRole] && (B = m[s.preferredRole].botId), {
      ...B ? {
        botId: B,
        displayName: u(B)
      } : {},
      bots: this.discoveredBots,
      ...Object.keys(m).length > 0 ? { roleActors: m } : {}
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
    const s = es.parse(e), i = s.id !== this.history.current.id, n = t && !i;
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
    const s = es.safeParse(e);
    if (!s.success || !vt(s.data).valid) return;
    const i = s.data, n = Ru(this.liveProjectBaseline, t, i), r = vt(n).valid ? n : na(t, i), d = this.adoptedExternalProposalIds.get(i.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (h) => !d.has(h.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(t, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(t, c), m = ts(t, c);
    if (m && this.choreographer.startChoreography(
      m,
      this.resolveChoreographyActor(t, c),
      !1
    ), u)
      this.replaceProjectDocument(c, !0);
    else {
      const h = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), C = { ...c, revision: h };
      this.history.patchSnapshots((x) => x === t ? C : x), this.publishedRevision = h, this.syncChoreographerLiveState(C), this.emit();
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
      invariants: vt(e),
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
    const s = Ho.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((u) => u.id === s.id);
    r < 0 && t.matchByContentSha256 && s.contentSha256 && (r = n.findIndex(
      (u) => u.contentSha256 === s.contentSha256 && u.kind === s.kind
    ));
    const d = r < 0 ? [...n, s] : n.map(
      (u, m) => m !== r ? u : t.replaceExisting ? s : Ho.parse({
        ...u,
        ...s,
        id: u.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...u.referenceUris, ...s.referenceUris])),
        canonicalTraitTokens: s.canonicalTraitTokens.length > 0 ? s.canonicalTraitTokens : u.canonicalTraitTokens,
        metadata: u.metadata || s.metadata ? { ...u.metadata ?? {}, ...s.metadata ?? {} } : void 0
      })
    );
    if (r >= 0 && JSON.stringify(n[r]) === JSON.stringify(d[r]))
      return n[r];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${s.name}`,
      apply: (u) => ({
        ...u,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: d
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r < 0 ? s : d[r];
  }
  upsertAssetReferenceAndLock(e, t) {
    const s = Ho.parse(e), i = fl.parse(t), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((h) => h.id !== s.id),
      s
    ], d = [
      ...(n.consistencyLocks ?? []).filter((h) => h.id !== i.id),
      i
    ], c = Ii(r, d, {
      clipId: n.selectedClipId ?? void 0
    }), u = c.valid ? Ci(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${s.name} (${i.scope})`,
      apply: (h) => ({
        ...h,
        revision: m,
        assetReferences: r,
        consistencyLocks: d
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = u, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: u };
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
    const s = oo(e, t), i = this.allocateNextRevision();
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
    const s = vl.parse(e), i = yl.parse(t), n = this.getAuthoritativeProject(), r = s.fps, d = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, u = Zo.find(
      (A) => A.id === s.recommendedLutId
    ), m = u && !n.luts.some((A) => A.id === u.id) ? [...n.luts, u] : [...n.luts], h = m.some(
      (A) => A.id === s.recommendedLutId
    ) ? s.recommendedLutId : m[0]?.id ?? null, C = n.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (q) => q.kind === "lut_3d" ? { ...q, params: { ...q.params, lutId: h } } : q
      )
    })), x = Qs[0], g = /* @__PURE__ */ new Map();
    for (const A of [...x.assets, ...n.assetReferences ?? []])
      g.set(A.id, A);
    const v = `asset_${s.id}_palette`;
    s.dominantPaletteHex.length > 0 && g.set(v, {
      id: v,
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
    const M = [...g.values()], B = /* @__PURE__ */ new Map();
    for (const A of n.consistencyLocks ?? [])
      B.set(A.id, A);
    for (const A of i.targetAssetIds) {
      const q = `lock_brand_${A}`;
      B.set(q, {
        id: q,
        assetId: A,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    s.dominantPaletteHex.length > 0 && B.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const S = [...B.values()], _ = Si({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), w = [
      ...(n.voiceProfiles ?? []).filter((A) => A.id !== _.id),
      _
    ], H = oo(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let L = 0;
    const l = s.shots.map((A) => {
      const q = Math.max(1, Math.round(A.durationSec * d)), Ee = {
        id: `clip_rep_${A.shotIndex + 1}`,
        name: `${String(A.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${A.framing} (${A.cameraMotion})`,
        sourceRange: He(
          le(0, r),
          le(q, r)
        ),
        timelineStart: le(L, r),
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
      return L += q, Ee;
    }), W = Math.max(
      d,
      L > 0 ? L : Math.round(s.durationSec * d)
    ), N = Math.max(
      1,
      Math.round(60 / s.estimatedBpm * d)
    ), F = [];
    let K = 0;
    for (let A = 0; A < W; A += N)
      F.push({
        id: `beat_rep_${K + 1}`,
        time: le(A, r),
        strength: K % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(K / 4),
        beatIndex: K % 4,
        isDownbeat: K % 4 === 0
      }), K += 1;
    let de = 0;
    const me = s.shots.map((A) => {
      const q = Math.max(1, Math.round(A.durationSec * d)), we = {
        id: `cue_rep_${A.shotIndex + 1}`,
        range: He(
          le(de, r),
          le(q, r)
        ),
        text: A.onScreenText ?? A.voiceoverLine ?? A.visualSummary
      };
      return de += q, we;
    }), be = n.tracks.map((A) => {
      if (A.id === "trk_v1" && l.length > 0)
        return { ...A, clips: l };
      if (A.kind === "audio" && A.clips.length > 0) {
        const q = A.clips[0];
        return {
          ...A,
          name: `A1 Brand Bed (${Math.round(s.estimatedBpm)} BPM)`,
          clips: [
            {
              ...q,
              timelineStart: le(0, r),
              sourceRange: He(
                le(0, r),
                le(W, r)
              ),
              beatMarkers: F
            }
          ]
        };
      }
      return A.kind === "subtitle" && me.length > 0 ? {
        ...A,
        clips: [
          as.parse({
            ...A.clips[0] ?? {
              id: `clip_captions_${A.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${s.id}/captions`, kind: "missing" }
            },
            timelineStart: le(0, r),
            sourceRange: He(
              le(0, r),
              le(W, r)
            ),
            subtitleCues: me
          })
        ]
      } : A;
    }), ne = Ii(M, S, {
      clipId: l[0]?.id
    }), Ae = ne.valid ? Ci(ne, { tier: "builtin_baseline" }) : null, Me = this.allocateNextRevision(), j = {
      ...n,
      name: `${i.targetBrandName} — Replication (${s.aspectRatio})`,
      revision: Me,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: m,
      nodeGraphs: C,
      tracks: be,
      selectedClipId: l[0]?.id ?? n.selectedClipId,
      playhead: le(0, r),
      assetReferences: M,
      consistencyLocks: S,
      voiceProfiles: w,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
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
      shotCount: l.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const t = this.getAuthoritativeProject(), s = Qs.find((j) => j.id === e.assetPackId) ?? Qs[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
    for (const j of [...s.assets, ...t.assetReferences ?? []])
      d.set(j.id, j);
    const c = /* @__PURE__ */ new Map();
    for (const j of [...s.locks, ...t.consistencyLocks ?? []])
      c.set(j.id, j);
    const u = [...d.values()], m = [...c.values()], h = await this.consistencyEngine.compile({
      assets: u,
      locks: m,
      target: { clipId: t.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), C = Si({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), x = [
      ...(t.voiceProfiles ?? []).filter((j) => j.id !== C.id),
      C
    ], g = oo(i, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? t.luts[0]?.id ?? null, M = v !== null ? Zo.find((j) => j.id === v) : void 0, B = M && !t.luts.some((j) => j.id === M.id) ? [...t.luts, M] : [...t.luts], S = v !== null && B.some((j) => j.id === v) ? t.nodeGraphs.map((j) => ({
      ...j,
      nodes: j.nodes.map(
        (A) => A.kind === "lut_3d" ? { ...A, params: { ...A.params, lutId: v } } : A
      )
    })) : t.nodeGraphs, _ = t.settings.fps, w = Math.max(
      4,
      t.referenceBreakdown?.durationSec ?? 15
    ), H = bi(w, r, 48e3), L = ki({
      samples: H,
      sampleRateHz: 48e3,
      fps: _
    }), l = t.tracks.map((j) => {
      if (j.kind !== "audio" || j.locked || j.clips.length === 0)
        return j;
      const A = j.clips[0];
      return {
        ...j,
        clips: [
          {
            ...A,
            beatMarkers: [...L.markers]
          },
          ...j.clips.slice(1)
        ]
      };
    }), W = e.creativeBrief.trim() || t.name;
    let N = {
      ...t,
      luts: B,
      nodeGraphs: S,
      tracks: l,
      assetReferences: u,
      consistencyLocks: m,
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
    const F = N.tracks.find((j) => j.kind === "video");
    let K = 0;
    F && !F.locked && F.clips.length > 0 && (K = Pi(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_))
    }).cuts.length, N = Ti(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_)),
      tier: h.tier
    }));
    const de = N.tracks.find((j) => j.kind === "subtitle"), me = N.tracks.find((j) => j.kind === "audio");
    if (de && !de.locked && de.clips[0] && me?.clips[0]) {
      const j = W.split(/[.!?。\n]+/).map((q) => q.trim()).filter((q) => q.length > 0), A = Ud({
        scriptLines: j.length > 0 ? j : [W],
        audioDurationSec: w,
        fps: _,
        videoTrackId: F?.id ?? "trk_v1",
        videoClipId: F?.clips[0]?.id ?? "clip_hook",
        audioTrackId: me.id,
        audioClipId: me.clips[0].id
      });
      A.ok && (N = Fd(N, {
        trackId: de.id,
        clipId: de.clips[0].id,
        alignment: A
      }));
    }
    const be = this.allocateNextRevision(), ne = {
      ...N,
      revision: be
    };
    this.history.execute({
      label: `One-Click rough-cut (${h.tier}, ${i} LUFS)`,
      apply: () => ne
    }), this.publishedRevision = be, this.lastCompiledReferencePack = h.pack;
    const Ae = {
      detectedBeats: L.markers.length,
      estimatedBpm: Math.round(L.estimatedBpm || r),
      snappedCuts: K,
      elapsedMs: Number(L.elapsedMs.toFixed(2)),
      tier: h.tier
    };
    this.lastBeatSnapReport = Ae, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Me = vt(ne);
    return {
      ok: !0,
      tier: h.tier,
      referencePack: h.pack,
      beatReport: Ae,
      targetLufs: i,
      voiceProfileId: C.id,
      invariantsValid: Me.valid,
      message: `Rough-cut ready via ${h.tier} (${L.markers.length} beats, ${K} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const t = this.getAuthoritativeProject(), s = t.settings.fps, i = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, n = t.tracks.find((w) => w.kind === "video"), r = t.tracks.filter((w) => w.kind === "audio"), d = r[0], c = r.find((w) => w.locked), u = r.reduce(
      (w, H) => w + H.clips.reduce((L, l) => L + l.beatMarkers.length, 0),
      0
    );
    if (n?.locked || c)
      return this.lastTimelineError = n?.locked && c ? `视频轨「${n.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : n?.locked ? `目标视频轨「${n.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: u,
        estimatedBpm: i,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!d?.clips.some((w) => w.beatMarkers.length > 0);
    let h = t, C = u, x = i, g = 0;
    if (!m || e.redetect) {
      const w = Math.max(4, t.referenceBreakdown?.durationSec ?? 15), H = bi(w, i, 48e3), L = ki({
        samples: H,
        sampleRateHz: 48e3,
        fps: s
      });
      C = L.markers.length, x = Math.round(L.estimatedBpm || i), g = Number(L.elapsedMs.toFixed(2)), h = {
        ...h,
        tracks: h.tracks.map((l) => {
          if (l.kind !== "audio" || l.locked || l.clips.length === 0)
            return l;
          const W = l.clips[0];
          return {
            ...l,
            clips: [
              { ...W, beatMarkers: [...L.markers] },
              ...l.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = h.tracks.find((w) => w.kind === "video");
    let M = 0;
    v && !v.locked && v.clips.length > 0 && (M = Pi(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s))
    }).cuts.length, h = Ti(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), S = {
      ...h,
      revision: B
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${x} BPM beats`,
      apply: () => S
    }), this.publishedRevision = B;
    const _ = {
      detectedBeats: C,
      estimatedBpm: x,
      snappedCuts: M,
      elapsedMs: g,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = _, this.lastTimelineError = null, this.emit(), _;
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
    const i = Qs[0], n = t.assetReferences && t.assetReferences.length > 0 ? t.assetReferences : [...i.assets], r = t.consistencyLocks && t.consistencyLocks.length > 0 ? t.consistencyLocks : [...i.locks], d = await this.consistencyEngine.compile({
      assets: n,
      locks: r,
      target: { clipId: s.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof s.metadata?.visualSummary == "string" ? s.metadata.visualSummary : s.name), u = d.pack.promptConstraintBlock ? `${c}
${d.pack.promptConstraintBlock}` : c, m = `take_locked_${s.id}_${this.publishedRevision + 1}`, h = {
      id: m,
      clipId: s.id,
      batchId: t.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${d.tier}) — ${s.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: u,
      seed: d.pack.seedAnchor ?? 4201,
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
            (v) => v.id !== s.id ? v : {
              ...v,
              takes: [...v.takes, h]
            }
          )
        }))
      })
    }), this.publishedRevision = C, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: s.id,
      takeId: m,
      tier: d.tier,
      referencePack: d.pack,
      promptInjected: u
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
      const i = s.diagnostics.hostStatus, n = s.diagnostics.platform, r = s.diagnostics.version, d = s.diagnostics.aerenderPath, c = s.diagnostics.remoteNodeHealthy, u = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: u,
        platform: typeof n == "string" ? n : this.aeHostDiagnostics.platform,
        version: typeof r == "string" ? r : null,
        aerenderPath: typeof d == "string" ? d : null,
        remoteNodeHealthy: !!c,
        activeTier: u === "ready" ? "local_aerender" : "native_motion_webgpu"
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
    }), u = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const C of c.results) {
      const x = `take_${C.variant.id}`;
      if (m[C.variant.id] = {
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
        u.push(
          zd({
            take: g,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${t.join(", ")})`,
      apply: (C) => ({
        ...C,
        revision: h,
        generationBatches: [c.batch, ...C.generationBatches],
        tracks: n && u.length > 0 ? C.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
            (g) => g.id !== n ? g : {
              ...g,
              takes: [...g.takes, ...u]
            }
          )
        })) : C.tracks
      })
    }), this.publishedRevision = h, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), c;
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
      const d = (await this.connectorRegistry.invokeWithPolicy(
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
          onProgress: (m) => {
            this.aeRenderProgress = m.progress;
          }
        }
      )).output;
      if (this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d.hostDiscovery.status,
        platform: d.hostDiscovery.platform,
        version: d.hostDiscovery.version,
        aerenderPath: d.hostDiscovery.aerenderPath,
        installedPlugins: [...d.hostDiscovery.installedPlugins],
        activeTier: d.route.selectedMode ?? (d.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !d.executed || !d.provenance) {
        const m = d.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || d.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? d.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
          message: d.route.reason,
          missingPlugins: [...d.route.missingPlugins],
          remediationOptions: d.route.remediationOptions.map((h) => ({
            tier: h.tier,
            action: h.action,
            label: h.label,
            description: h.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: d,
          error: d.route.reason
        };
      }
      const c = this.getAuthoritativeProject(), u = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: c.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: d.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = u.ok && u.applied ? 1 : 0, !u.ok || !u.applied ? (this.emit(), {
        ok: !1,
        output: d,
        roundTrip: u,
        error: u.ok ? "Round-trip proposal not applied" : u.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: d.provenance.compId,
        executionMode: d.provenance.executionMode,
        fidelity: d.provenance.fidelity,
        isMock: d.provenance.isMock,
        outputUri: d.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: d,
        roundTrip: u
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
        (d) => d.id !== s.trackId ? d : {
          ...d,
          clips: d.clips.map(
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
    const r = ts(t, n);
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
    const r = this.allocateNextRevision(), d = Ve({
      ...n,
      revision: r,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.history.execute(
      {
        label: e,
        apply: () => d
      },
      i
    ), this.publishedRevision = r, s && (this.selectedClipId = d.selectedClipId ?? null, this.playhead = { ...d.playhead }), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (t) => $i(t, e)
    );
  }
  duplicateTimeline(e = bt(this.getAuthoritativeProject()), t) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (s) => Li(s, e, t)
    );
  }
  switchTimeline(e) {
    const t = this.getAuthoritativeProject();
    return bt(t) === e && t.timelines?.length ? !0 : this.runMultiTimelineMutation(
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
    } catch (d) {
      if (d instanceof os)
        return this.lastTimelineError = d.message, this.emit(), !1;
      throw d;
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
      (t) => Vo(t, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (t) => Vo(t, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (t) => Vo(t, e, "locked")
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
    const e = this.getAuthoritativeProject(), s = e.tracks.filter((u) => u.kind === "video").length + 1;
    let i = `trk_v${s}`, n = s;
    for (; e.tracks.some((u) => u.id === i); )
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
    let d = 0;
    for (let u = 0; u < e.tracks.length; u += 1)
      e.tracks[u].kind === "video" && (d = u + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${r.name}`,
      apply: (u) => {
        const m = [...u.tracks];
        return m.splice(d, 0, r), {
          ...u,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), s = e.tracks.filter((u) => u.kind === "audio").length + 1;
    let i = `trk_a${s}`, n = s;
    for (; e.tracks.some((u) => u.id === i); )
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
    let d = e.tracks.length;
    for (let u = 0; u < e.tracks.length; u += 1)
      e.tracks[u].kind === "audio" && (d = u + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${r.name}`,
      apply: (u) => {
        const m = [...u.tracks];
        return m.splice(d, 0, r), {
          ...u,
          revision: c,
          tracks: m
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
          throw new os(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new os(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && t.kind !== "audio")
          throw new os(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && t.kind === "audio")
          throw new os(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(t.durationFrames)
        );
        let d = Math.max(0, Math.round(t.atFrame)), c = s;
        if (t.mode === "append") {
          let g = 0;
          for (const v of n.clips)
            g = Math.max(
              g,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          d = g;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((v) => {
          const M = v.timelineStart.value, B = M + v.sourceRange.duration.value;
          return M < d + r && B > d;
        }) && (c = {
          ...s,
          tracks: s.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > d ? {
                ...M,
                timelineStart: le(
                  M.timelineStart.value + r,
                  i
                )
              } : M)
            }
          )
        });
        const u = /* @__PURE__ */ new Set();
        for (const g of c.tracks)
          for (const v of g.clips) u.add(v.id);
        const m = `clip_bin_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let h = m, C = 2;
        for (; u.has(h); )
          h = `${m}_${C}`, C += 1;
        const x = {
          id: h,
          name: t.label,
          sourceRange: He(
            le(0, i),
            le(r, i)
          ),
          timelineStart: le(d, i),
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
      (i) => so(i, e, t, s)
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
    const i = Il.parse(s), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
      (u) => u.id === t && u.kind === "color_grade"
    );
    if (!r || !d || d.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${t}`,
      apply: (u) => ({
        ...u,
        revision: c,
        nodeGraphs: u.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (h) => h.id === t && h.kind === "color_grade" ? { ...h, params: i } : h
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
    const r = s ? Ki.parse(s) : void 0, d = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${t} transition (${r.presetId}) on ${e}` : `Clear ${t} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: d,
        tracks: c.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => {
            if (m.id !== e) return m;
            const h = { ...m };
            return t === "in" ? r ? h.transitionIn = r : delete h.transitionIn : r ? h.transitionOut = r : delete h.transitionOut, h;
          })
        }))
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, t, s) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const r = Qi.parse(t), d = Xi(r), c = Ji.parse({
      ...d.defaultParams,
      ...s ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${r} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: u,
        tracks: m.tracks.map((h) => ({
          ...h,
          clips: h.clips.map((C) => C.id !== e ? C : {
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
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), !0;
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
          clips: r.clips.map((d) => {
            if (d.id !== e) return d;
            const c = { ...d.metadata ?? {} };
            return delete c.commercialMotion, {
              ...d,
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
    if (!this.history.current.tracks.flatMap((d) => d.clips).find((d) => d.id === e)) return !1;
    const n = Gi.parse(t), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${n.presetId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((u) => u.id !== e ? u : {
            ...u,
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
          clips: r.clips.map((d) => {
            if (d.id !== e) return d;
            const c = { ...d };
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
    if (!this.history.current.tracks.flatMap((d) => d.clips).find((d) => d.id === e)) return !1;
    const n = Cl.parse(t), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${n.templateId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((u) => u.id !== e ? u : {
            ...u,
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
          clips: r.clips.map((d) => {
            if (d.id !== e) return d;
            const c = { ...d };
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const r = Sl.parse(t), d = Jd(r), c = kl.parse({
      ...d.defaultParams,
      ...s ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${r} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: u,
        tracks: m.tracks.map((h) => ({
          ...h,
          clips: h.clips.map((C) => C.id !== e ? C : {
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
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), !0;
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
          clips: r.clips.map((d) => {
            if (d.id !== e) return d;
            const c = { ...d.metadata ?? {} };
            return delete c.programmaticMotion, {
              ...d,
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
    ), r = this.history.current, d = r.nodeGraphs.find((h) => h.id === e), c = d?.nodes.find((h) => h.id === t && h.kind === "lut_3d");
    if (!d || !c || c.kind !== "lut_3d")
      return !1;
    const u = s !== null && !r.luts.some((h) => h.id === s) ? Zo.find((h) => h.id === s) : void 0;
    if (s !== null && !r.luts.some((h) => h.id === s) && !u)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${t}`,
      apply: (h) => ({
        ...h,
        revision: m,
        luts: u && !h.luts.some((C) => C.id === u.id) ? [...h.luts, u] : h.luts,
        nodeGraphs: h.nodeGraphs.map(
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
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, t, s) {
    const n = this.history.current.nodeGraphs.find((u) => u.id === e), r = n?.nodes.find((u) => u.id === t);
    if (!n || !r)
      return !1;
    const d = s ?? !r.enabled;
    if (d === r.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${d ? "Enable" : "Bypass"} pass ${t}`,
      apply: (u) => ({
        ...u,
        revision: c,
        nodeGraphs: u.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (h) => h.id === t ? { ...h, enabled: d } : h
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
    ), d = an(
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
    }), this.publishedRevision = i, this.lastExportPreview = d, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${d.fileName}）。` : `Validated ${e.toUpperCase()} export (${n} · ${d.fileName}).`, this.lastTimelineError = null, this.emit(), r;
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
    const n = s.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Qe[d], u = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: d,
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      summaryZh: n.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: n.patchId
    }, m = {
      botId: n.authorBotId,
      role: d,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: n.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: r,
      ttlMs: 8e3
    }, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${u.summaryZh}`,
      apply: (C) => {
        const x = (C.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== n.patchId
        ), g = (C.botPresence ?? []).filter(
          (M) => M.botId !== m.botId
        ), v = (C.botActions ?? []).slice(-49);
        return {
          ...C,
          revision: h,
          updatedAt: r,
          pendingBotPatches: [...x, n],
          botPresence: [...g, m],
          botActions: [...v, u],
          ...C.orcaConnection ? {
            orcaConnection: {
              ...C.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), s;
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
      const v = g instanceof Error ? g.message : String(g);
      return this.lastTimelineError = v, this.emit(), { ok: !1, error: v };
    }
    const d = s.authorBotId === "director-bot" || s.authorBotId === "visual-grade-bot" || s.authorBotId === "audio-beat-bot" || s.authorBotId === "edit-export-bot" ? s.authorBotId : "director-bot", c = Qe[d], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: s.authorBotId,
      role: d,
      targetAnchor: s.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${s.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), h = r.pendingBotPatches ?? [], C = {
      ...r,
      revision: m,
      updatedAt: i,
      botPresence: (r.botPresence ?? []).filter(
        (g) => g.botId !== s.authorBotId && g.status !== "idle"
      ),
      botActions: [...(r.botActions ?? []).slice(-49), u],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
          liveSyncPhase: h.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    this.history.execute({
      label: `采纳 Bot 提案：${s.summaryZh ?? e}`,
      apply: () => C
    }), this.publishedRevision = m, this.lastTimelineError = null;
    const x = ts(t, C);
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
    }, d = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (c) => ({
        ...c,
        revision: d,
        updatedAt: i,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((u) => u.patchId !== e),
          r
        ]
      })
    }), this.publishedRevision = d, this.emit(), r;
  }
  setBotPresence(e, t) {
    const s = e.map(
      (d) => Ml.parse(d)
    ), i = t ? Rl.parse(t) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: r,
        botPresence: s,
        ...i ? {
          botActions: [
            ...(d.botActions ?? []).slice(-49),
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
    }), r = this.allocateNextRevision(), d = (c) => c.id === s.id ? { ...c, revision: r, orcaConnection: {
      ...n,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : c;
    t ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: d }) : this.history.patchSnapshots(d), this.publishedRevision = r, this.emit();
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
    const n = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = n.tracks.find((g) => g.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", u = d[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Qe["director-bot"].displayNameZh,
        colorHex: Qe["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${u}`,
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
    ], h = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${u}`,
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
        botPresence: m,
        botActions: [...(g.botActions ?? []).slice(-46), ...h],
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
      const c = t.includes("冷") || s.includes("cool"), u = t.includes("亮") || s.includes("bright");
      r = {
        patchId: n,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
        gradeParams: {
          temperature: c ? -0.3 : 0.36,
          exposure: u ? 0.35 : 0.16,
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
      const c = i.tracks.find((u) => u.kind === "video")?.clips[0] ?? null;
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
    const d = this.proposeBotPatch({
      schemaVersion: Bl,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: i.id,
      expectedRevision: i.revision,
      patch: r
    });
    return d.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: r,
      summaryZh: `已提交提案：${r.summaryZh ?? r.patchId}`
    } : {
      ok: !1,
      kind: "bot_patch",
      summaryZh: d.message,
      error: d.code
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
    const t = es.parse(e);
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
    const d = this.adoptedExternalProposalIds.get(s.id), c = new Map(
      (s.pendingTimelineProposals ?? []).map((g) => [g.proposalId, g])
    );
    for (const g of e.pendingTimelineProposals ?? [])
      d?.has(g.proposalId) || c.set(g.proposalId, g);
    const u = new Map(
      (s.pendingNeedsMeCards ?? []).map((g) => [g.decisionId, g])
    );
    for (const g of e.pendingNeedsMeCards ?? [])
      u.set(g.decisionId, g);
    const m = t.preserveLocalTracks ? s.tracks : e.tracks.map((g) => {
      const v = s.tracks.find((S) => S.id === g.id);
      if (!v) return g;
      const M = new Set(g.clips.map((S) => S.id)), B = v.clips.filter(
        (S) => !M.has(S.id)
      );
      return B.length === 0 ? g : {
        ...g,
        clips: [...g.clips, ...B]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, C = es.parse({
      ...t.preserveLocalTracks ? s : e,
      revision: h,
      tracks: m,
      botPresence: Array.from(n.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(u.values()),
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
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => C
    }) : this.history.patchSnapshots((g) => g === s ? C : g), this.publishedRevision = h, this.lastTimelineError = null, t.preserveLocalTracks || (this.liveProjectBaseline = C, this.projectLoadEpoch++, this.projectChatEpoch++);
    const x = ts(s, C);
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
      (h) => h.proposalId === e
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
    const d = this.allocateNextRevision(), c = {
      ...r.project,
      revision: d
    };
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = d;
    let u = this.adoptedExternalProposalIds.get(s.id);
    u || (u = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(s.id, u)), u.add(e), c.selectedClipId !== s.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null;
    const m = ts(s, c);
    return m && this.choreographer.startChoreography(
      m,
      this.resolveChoreographyActor(s, c, {
        botId: i?.botId ?? (n.actor !== "human-workbench" ? n.actor : void 0)
      }),
      !1
    ), this.syncChoreographerLiveState(c), this.emit(), {
      ...r,
      appliedRevision: d,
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
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: n,
        permissionMode: s
      })
    }), this.publishedRevision = i, this.emit(), !(s === "generate_without_asking" || s === "auto_execute"))
      return t?.syncPermissionMode ? Promise.resolve(t.syncPermissionMode(s)).then(() => {
      }) : Promise.resolve();
    const d = this.getAuthoritativeProject().id, c = this.projectChatEpoch, u = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(d, c)) return !1;
        const C = this.getAuthoritativeProject().permissionMode;
        return C === "generate_without_asking" || C === "auto_execute";
      };
      if (!m() || (t?.syncPermissionMode && await Promise.resolve(t.syncPermissionMode(s)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const h = [...this.getCollaborationRoom().messages];
      for (const C of h) {
        if (!m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (S) => S.messageId === C.messageId
        ), g = x?.turnTrace?.actionExecution;
        if (!x || !g || (x.messageId.startsWith("msg_orca_history_") || x.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(x.messageId)) continue;
        if ((g.pendingMediaAuthorizations?.length ?? 0) > 0 && t?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          x.messageId,
          t,
          m
        ), !m()) break;
        const M = this.getCollaborationRoom().messages.find(
          (S) => S.messageId === C.messageId
        ), B = M?.turnTrace?.actionExecution;
        if (M && B?.pendingActions && ct(B) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(d, B.batchKey),
          M
        ) && (!B.pendingActions.some(
          (_) => _.type === "import_local_media"
        ) || t?.importMedia || t?.prepareMedia))
          try {
            await this.applyChatActions(
              M,
              B,
              B.pendingActions,
              t?.importMedia,
              t?.prepareMedia,
              !1,
              m
            );
          } catch {
          }
      }
    });
    return this.autonomousDrainQueue = u.catch(() => {
    }), u;
  }
  async drainPendingMediaAuthorizationsForMessage(e, t, s) {
    if (!t.prepareMedia) return;
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((c) => c.messageId === e), r = n?.turnTrace?.actionExecution;
    if (!n || !r || !r.pendingMediaAuthorizations?.length) return;
    const d = this.collectMessageBatchLockKeys(i.id, n, r.batchKey);
    if (this.tryAcquireBatchLocks(d))
      try {
        const c = [...r.pendingMediaAuthorizations ?? []];
        for (const u of c) {
          if (!s()) break;
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((g) => g.messageId === e), h = m?.turnTrace?.actionExecution;
          if (!m || !h || !h.pendingMediaAuthorizations?.some((g) => g.requestId === u.requestId))
            continue;
          const C = {
            type: "import_local_media",
            filePath: u.filePath,
            targetTrack: u.targetTrack,
            startFrame: u.startFrame,
            startSec: u.startSec,
            title: u.title,
            ...u.replaceTrack !== void 0 ? { replaceTrack: u.replaceTrack } : {}
          }, x = (g, v = !0) => {
            const M = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, S = B.turnTrace?.actionExecution ?? h, _ = v ? (S.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== u.requestId) : S.pendingMediaAuthorizations ?? [], w = (S.pendingActions?.length ?? 0) + _.length;
            this.commitChatActions(M, B, {
              ...S,
              pendingMediaAuthorizations: _,
              proposalCount: w,
              skippedCount: S.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...S.warnings ?? [], g])],
              status: S.appliedCount > 0 ? "applied" : w > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const g = await t.prepareMedia(C, h.batchKey).catch((v) => ({
              error: v instanceof Error ? v.message : "无法核验本机素材。"
            }));
            if (!s()) break;
            if ("error" in g) {
              x(g.error, !0);
              continue;
            }
            if ("ready" in g && g.ready && t.importMedia) {
              const v = await t.importMedia(g.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!s()) break;
              if (!v.ok) {
                x(v.error, !0);
                continue;
              }
              const M = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((l) => l.messageId === m.messageId) ?? m, S = B.turnTrace?.actionExecution ?? h;
              if (!S.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const _ = qo(
                M,
                [{ action: { ...C, filePath: g.filePath }, media: v.media }],
                u.requestId
              ), w = vt(_.project);
              if (!_.appliedCount || !w.valid) {
                x(
                  _.warnings[0] ?? w.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (S.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== u.requestId
              ), L = (S.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(_.project, B, {
                ...S,
                pendingMediaAuthorizations: H,
                proposalCount: L,
                appliedCount: S.appliedCount + _.appliedCount,
                summaryZh: _.summaryZh,
                status: "applied"
              });
            }
          } catch (g) {
            s() && x(g instanceof Error ? g.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(d);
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
      const i = s.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = es.parse({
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
        apply: () => d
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
        const h = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${s.code})`,
          apply: (C) => ({
            ...C,
            revision: h,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(C.pendingNeedsMeCards ?? []).filter(
                (x) => x.planId !== e.plan.planId
              ),
              s.needsMeCard
            ]
          })
        }), this.publishedRevision = h;
      }
      return this.emit(), s;
    }
    if (s.cancelled) {
      this.activeExecutionPlan = null;
      const h = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (C) => ({
          ...C,
          revision: h,
          updatedAt: i,
          pendingNeedsMeCards: (C.pendingNeedsMeCards ?? []).filter(
            (x) => x.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = h, this.emit(), s;
    }
    const n = this.allocateNextRevision(), r = {
      ...t,
      revision: n,
      updatedAt: i,
      ...s.updatedBudgetGuard ? { budgetGuard: s.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (t.pendingNeedsMeCards ?? []).filter(
        (h) => h.planId !== e.plan.planId
      )
    }, d = {
      ...s.approvedPlan,
      baseRevision: n
    }, c = fi(r, {
      plan: d,
      action: "approve_plan",
      timestampIso: i
    }), u = c.ok && !c.cancelled ? c.approvedPlan : d, m = c.ok && !c.cancelled ? c.approvalToken : s.approvalToken;
    return this.activeExecutionPlan = u, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${u.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = n, this.emit(), {
      ...s,
      approvedPlan: u,
      approvalToken: m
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
      const r = s.get(n.stepId) ?? e(n, t.find((u) => u.stepId === n.stepId));
      s.set(n.stepId, r);
      const { result: d, ledger: c } = await r;
      return c && i.set(n.stepId, c), d;
    }, i);
  }
  async executeActivePlan(e, t) {
    if (!this.activeExecutionPlan) return null;
    const s = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Hl(i, s, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const h of i.stepFingerprintCache ?? [])
      c.set(h.fingerprintSha256, h);
    for (const h of n.newCacheEntries)
      c.set(h.fingerprintSha256, h);
    const u = (i.pendingNeedsMeCards ?? []).filter(
      (h) => h.planId !== s.planId
    ), m = n.needsMeCard ? [...u, n.needsMeCard] : u;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: r,
        updatedAt: d,
        permissionMode: n.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...n.newLedgerEntries.map((C) => t?.get(C.stepId) ?? C)],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            gi(h.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: m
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
        fingerprintSha256: Go({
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
        fingerprintSha256: Go({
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
        fingerprintSha256: Go({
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
      (h) => h.status === "open" || h.status === "escalated_manual"
    ), n = i && e.length === 1 ? Gl(s, i, e[0], t) : zl(s, e, t), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...n.session,
      baseRevision: r,
      sourcePatches: n.session.sourcePatches.map((h) => ({
        ...h,
        expectedRevision: r
      })),
      candidates: n.session.candidates.map((h) => ({
        ...h,
        patchPayload: {
          ...h.patchPayload,
          expectedRevision: r
        }
      }))
    }, u = [
      ...(s.conflictSessions ?? []).filter(
        (h) => h.conflictId !== c.conflictId
      ),
      c
    ], m = [
      ...(s.pendingNeedsMeCards ?? []).filter(
        (h) => h.conflictId !== c.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (h) => ({
        ...h,
        revision: r,
        updatedAt: d,
        conflictSessions: u,
        pendingNeedsMeCards: m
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
        const c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${s.code})`,
          apply: (m) => ({
            ...m,
            revision: c,
            updatedAt: u,
            conflictSessions: (m.conflictSessions ?? []).map(
              (h) => h.conflictId === e.conflictId && h.status !== "resolved" ? {
                ...h,
                baseRevision: c,
                sourcePatches: h.sourcePatches.map((C) => ({
                  ...C,
                  expectedRevision: c
                })),
                candidates: h.candidates.map((C) => ({
                  ...C,
                  patchPayload: {
                    ...C.patchPayload,
                    expectedRevision: c
                  }
                }))
              } : h
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (h) => h.conflictId !== e.conflictId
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
    }, d = n?.[n.length - 1] ?? s.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${s.chosenCandidate.origin})`,
      apply: () => r
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...s,
      auditRecord: d,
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
    const t = Zl.parse(e), s = this.getAuthoritativeProject(), i = s.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === t.decisionId), r = n >= 0 ? i.map((m, h) => h === n ? t : m) : [...i, t], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = s.id;
    this.history.patchSnapshots((m) => m.id !== u ? m : {
      ...m,
      revision: d,
      updatedAt: c,
      pendingNeedsMeCards: r
    }), this.publishedRevision = d, this.emit();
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
        (d) => d.decisionId !== e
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
    return t.collaborationRoom ? t.collaborationRoom : yt(
      e.length > 0 ? e : xt(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, t) {
    const s = this.getAuthoritativeProject(), i = s.collaborationRoom ?? yt(
      xt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: t?.roomMode ?? i.roomMode,
      linkedBotIds: t?.linkedBotIds ? [...t.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === s.id ? {
      ...c,
      revision: r,
      updatedAt: d,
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
    const s = this.getAuthoritativeProject(), i = s.collaborationRoom, n = { ...yt(
      t,
      i?.messages,
      i?.defaultResponderBotId ?? s.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: d } = n, c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === s.id ? {
      ...m,
      revision: c,
      updatedAt: u,
      linkedBotIds: r,
      defaultResponderBotId: d,
      collaborationRoom: {
        ...n,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = c, this.emit(), n;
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
    const r = Xs(t.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (t.senderType === "bot")
      return Xs(Zs(t.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, t, s, i = !1) {
    if (!at(s) || s.senderType !== "bot")
      return;
    const n = s.turnTrace?.startedAtMs ?? (Date.parse(s.createdAtIso) || 0), r = Mt(s), d = s.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = i ? Ws(
      s.senderType,
      s.senderId,
      Zs(s.content).displayText || s.content
    ) : void 0, m = t.filter((h) => {
      if (h.messageId === s.messageId || c?.has(h.messageId) || h.senderType !== "bot" || h.senderId !== s.senderId || Rt(h) || at(h) || !Xo(h)) return !1;
      const C = h.turnTrace?.turnId;
      if (!!(C && !C.startsWith("side_") && !C.startsWith("msg_orca_history_"))) {
        if (C !== d) return !1;
      } else if (!Ss(r, Mt(h)) || i && u && Ws(
        h.senderType,
        h.senderId,
        Zs(h.content).displayText || h.content
      ) !== u)
        return !1;
      return (Date.parse(h.createdAtIso) || 0) >= n - Ut;
    });
    if (m.length !== 0)
      return m.find((h) => (Date.parse(h.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, t = [], s = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(t);
    const i = e.map((h) => ft.parse(h)), n = this.getCollaborationRoom(t), r = this.getAuthoritativeProject().id, d = [];
    for (const h of i) {
      if (at(h) && h.turnTrace?.state === "working") {
        const C = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...n.messages, ...d],
          h
        );
        if (C) {
          this.markTerminalHistoryPaired(r, C.messageId), this.recordConvergedLinks(r, [{
            fromId: h.messageId,
            fromTurnId: h.turnTrace?.turnId,
            toId: C.messageId,
            toTurnId: C.turnTrace?.turnId,
            fromBatchKey: rt(h),
            toBatchKey: rt(C)
          }]);
          continue;
        }
      }
      d.push(h);
    }
    if (d.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), this.getCollaborationRoom(t);
    const c = {
      ...n,
      messages: [...n.messages, ...d]
    }, u = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return s ? this.history.execute({
      label: "追加协作消息",
      apply: (h) => ({
        ...h,
        revision: u,
        updatedAt: m,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((h) => {
      if (h.id !== r) return h;
      const C = h.collaborationRoom ?? yt(t, [], h.defaultResponderBotId);
      return {
        ...h,
        updatedAt: m,
        revision: u,
        collaborationRoom: { ...C, messages: [...C.messages, ...d] }
      };
    }), this.publishedRevision = u, this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const t = (s) => s.map(({ botId: i, state: n, activeSummary: r, activeChatId: d, activeSessionCount: c, lastActivityAtIso: u }) => ({
      botId: i,
      state: n,
      activeSummary: r,
      activeChatId: d,
      activeSessionCount: c,
      hasActivityIso: !!u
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
    let d = r.get(e) ?? (t ? r.get(`turn:${t}`) : void 0);
    for (let c = 0; c < 4 && d; c += 1) {
      const u = s.messages.find((m) => m.messageId === d);
      if (u) return u;
      d = r.get(d);
    }
  }
  recordConvergedLinks(e, t) {
    if (t.length === 0) return;
    let s = this.convergedMessageTargets.get(e);
    s || (s = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, s));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (r, d) => {
      if (!r || !d || r === d) return;
      let c = i.get(r);
      c || (c = /* @__PURE__ */ new Set(), i.set(r, c)), c.add(d);
      let u = i.get(d);
      u || (u = /* @__PURE__ */ new Set(), i.set(d, u)), u.add(r);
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
      const r = i.shift(), d = n?.get(r);
      if (d)
        for (const c of d)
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
    const d = e.collaborationRoom?.executedActionBatchKeys;
    return !!(d?.length && n !== "proposed" && !r && t.some((c) => d.includes(c)));
  }
  async mergeOrcaGroupHistory(e, t) {
    const s = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = s.tracks.flatMap(
      (P) => P.clips.map(($) => $.mediaRef.uri)
    ), r = (P) => P.messageId.startsWith("msg_orca_history_") || !!P.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (P) => {
      if (this.pairedTerminalHistoryIds.get(s.id)?.has(P.messageId))
        return !0;
      if (P.senderType !== "bot" || !P.content.trim()) return !1;
      const $ = P.turnTrace?.state;
      if (!($ === void 0 || $ === "done" || $ === "blocked" || $ === "interrupted")) return !1;
      const Z = Mt(P), Q = Date.parse(P.createdAtIso) || 0, J = P.turnTrace?.turnId, pe = !!(J && !J.startsWith("side_") && !J.startsWith("msg_orca_history_"));
      return i.messages.some((ee) => {
        if (ee.senderType !== "bot" || ee.senderId !== P.senderId || !at(ee)) return !1;
        const ge = Mt(ee), te = ee.turnTrace?.startedAtMs ?? (Date.parse(ee.createdAtIso) || 0);
        if (ee.turnTrace?.state === "working")
          return pe ? J === ee.turnTrace?.turnId : Ss(ge, Z) && te <= Q + Ut;
        if (ee.turnTrace?.state === "done") {
          const V = ee.turnTrace.completedAtMs ?? (Date.parse(ee.createdAtIso) || te);
          return Ss(ge, Z) && te <= Q + Ut && Q <= V + Ni;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const P of e) {
      P.turnTrace?.turnId && c.set(P.messageId, P.turnTrace.turnId);
      const $ = P.senderType === "bot" ? "assistant" : P.senderType, z = $ === "assistant" ? zo($, P.content) : null, Z = !!(P.readOnlySideChat || P.turnTrace?.turnId?.startsWith("side_")), Q = !r(P) || d(P), J = !Z && Q && z && z.actions.length === 0 && z.warnings.length === 0 ? Ko(z.content, {
        permissionMode: s.permissionMode,
        existingUris: n
      }) : [], pe = P.turnTrace?.actionExecution?.pendingActions?.length ? P.turnTrace.actionExecution.pendingActions : z?.actions.length ? z.actions : J, ee = Xs(pe);
      ee && u.set(P.messageId, ee);
    }
    const m = e.flatMap(({ turnTrace: P, ...$ }) => {
      const z = $.senderType === "bot" ? "assistant" : $.senderType, Z = $.orcaChatId ?? P?.orcaChatId, Q = Z ? { orcaChatId: Z } : {}, J = {
        ...Z ? { orcaChatId: Z } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!($.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const V = zo(z, $.content)?.content?.trim();
        if (!V) return [];
        const re = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...J
        } : void 0;
        return [ft.parse({
          ...$,
          ...Q,
          readOnlySideChat: !0,
          content: V,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if (z === "assistant" && t?.proposeActions) {
        const te = zo(z, $.content), V = P?.actionExecution?.pendingActions ?? te?.actions ?? [], re = P?.actionExecution?.warnings ?? te?.warnings ?? [], _e = { ...$, turnTrace: P }, Xe = !r(_e) || d(_e), Ye = te && Xe && V.length === 0 && re.length === 0 ? Ko(te.content, {
          permissionMode: s.permissionMode,
          existingUris: n
        }) : [], lt = V.length > 0 ? V : Ye;
        if (te && (lt.length || re.length)) {
          const Ze = {
            batchKey: ns($.messageId, $.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: lt.length,
            summaryZh: lt.length ? "待确认提案" : "未应用时间轴动作",
            status: lt.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: lt
          };
          return [ft.parse({
            ...$,
            ...Q,
            roomMessageId: te.roomMessageId ?? $.roomMessageId,
            content: te.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? $.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...J,
              actionExecution: Ze
            }
          })];
        }
      }
      const ee = Wl(z, $.content);
      if (!ee) return [];
      const ge = !!(P && (Z || P.state === "working"));
      return [ft.parse({
        ...$,
        ...Q,
        ...ee,
        ...ge ? { turnTrace: { ...P, ...J } } : {}
      })];
    });
    if (m.length === 0) return;
    const h = this.getAuthoritativeProject(), C = h.id, x = this.projectLoadEpoch, g = this.getCollaborationRoom(), v = (P) => {
      const $ = this.getMessageActionPayload(C, P, u);
      return Ws(
        P.senderType,
        P.senderId,
        $ ? JSON.stringify([P.content, $]) : P.content
      );
    }, M = ({ senderType: P, senderId: $, content: z }) => Ws(P, $, z), B = ({ senderType: P, senderId: $, roomMessageId: z }) => z && `${P}:${$}:${z.toLowerCase()}`, S = new Map(m.map((P) => [P.messageId, P])), _ = new Map(g.messages.map((P) => [P.messageId, P])), w = g.messages.filter((P) => P.turnTrace?.state !== "working"), H = new Set(w.map(B)), L = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), F = (P, $, z) => {
      const Z = P.get($);
      Z ? Z.push(z) : P.set($, [z]);
    };
    for (const P of w) {
      const $ = v(P), z = M(P);
      if (F(L, $, P), F(l, z, P), !P.roomMessageId || P.readOnlySideChat) {
        const Z = !!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(C, P, u));
        Z || F(W, $, P), (P.readOnlySideChat || !Z) && F(N, z, P);
      }
    }
    const K = (P, $) => {
      if ($.senderType !== "bot" || !$.content.trim() || $.senderId !== P.senderId) return !1;
      const z = Mt(P), Z = Mt($), Q = P.turnTrace?.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), J = Date.parse($.createdAtIso) || 0, pe = Rt($), ee = Xo($);
      if (at(P)) {
        if (!ee || pe && (!z || Z !== z)) return !1;
        const te = $.messageId.startsWith("vg_bot_") ? $.messageId.slice(7) : void 0, V = $.turnTrace?.turnId ?? c.get($.messageId) ?? te;
        return V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_") ? V === P.turnTrace?.turnId : Ss(z, Z) && Q <= J + Ut;
      }
      if (pe) {
        if (!ee && $.turnTrace?.state !== "working") return !1;
        const te = !!($.turnTrace?.turnId && $.turnTrace.turnId === P.turnTrace?.turnId);
        return (z && Z ? z === Z : !z && !Z || te) && Q <= J + Ut;
      }
      return ee ? (!!(z && Z) && z === Z || M($) === M(P)) && Q <= J + Ut : !1;
    }, de = /* @__PURE__ */ new Set(), me = /* @__PURE__ */ new Set(), be = /* @__PURE__ */ new Set(), ne = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Set(), Me = [], j = [];
    for (const P of m) {
      const $ = _.get(P.messageId);
      if ($ && $.turnTrace?.state !== "working") {
        ne.add(P.messageId);
        continue;
      }
      const z = B(P);
      if (z && H.has(z)) {
        ne.add(P.messageId);
        continue;
      }
      const Z = Date.parse(P.createdAtIso) || 0, Q = v(P), J = M(P), pe = this.getMessageActionPayload(C, P, u), ee = z ? [
        ...W.get(Q) ?? [],
        ...pe ? [] : N.get(J) ?? []
      ] : [
        ...L.get(Q) ?? [],
        ...P.readOnlySideChat ? l.get(J) ?? [] : []
      ];
      if (ee.length > 0) {
        const V = g.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || S.has(re.messageId) || Ae.has(re.messageId) || !at(re) && !Rt(re) || !K(re, P)) return !1;
          const _e = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return Z < _e ? !1 : ee.every((Xe) => {
            const Ye = Xe.turnTrace?.completedAtMs ?? (Date.parse(Xe.createdAtIso) || 0);
            return Ye < _e && Z > Ye || this.isTerminalHistoryMessagePaired(C, Xe.messageId);
          });
        });
        if (!V) {
          ne.add(P.messageId);
          continue;
        }
        Ae.add(V.messageId);
      }
      if (!Xo(P) || Rt(P)) continue;
      const ge = Mt(P), te = w.find((V) => {
        if (V.senderType !== "bot" || V.senderId !== P.senderId || Rt(V) || V.turnTrace?.state !== "done" || !at(V) || V.roomMessageId && P.roomMessageId && V.roomMessageId.toLowerCase() !== P.roomMessageId.toLowerCase() || this.getMessageActionPayload(C, V, u) !== pe) return !1;
        const _e = Mt(V), Xe = V.turnTrace.startedAtMs ?? (Date.parse(V.createdAtIso) || 0), Ye = V.turnTrace.completedAtMs ?? (Date.parse(V.createdAtIso) || Xe);
        return M(V) !== J || !Ss(_e, ge) || Xe > Z + Ut || Z > Ye + Ni ? !1 : !g.messages.some((Ne) => {
          if (Ne.senderType !== "bot" || Ne.turnTrace?.state !== "working" || S.has(Ne.messageId) || !at(Ne) && !Rt(Ne)) return !1;
          const Ze = Ne.turnTrace.startedAtMs ?? (Date.parse(Ne.createdAtIso) || 0);
          return Ze > Ye && Z >= Ze && K(Ne, P);
        });
      });
      if (te) {
        be.add(P.messageId), ne.add(P.messageId), this.markTerminalHistoryPaired(C, P.messageId);
        const V = rt(te), re = rt(P);
        j.push({
          fromId: P.messageId,
          fromTurnId: P.turnTrace?.turnId,
          toId: te.messageId,
          toTurnId: te.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: V
        }), this.isConvergedBatchSettled(h, [V], te) && Me.push(re);
      }
    }
    const A = /* @__PURE__ */ new Set();
    for (const P of g.messages) {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || S.has(P.messageId)) continue;
      const $ = at(P);
      if (!Rt(P) && !$) continue;
      const z = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Z = m.filter((J) => {
        if (ne.has(J.messageId)) return !1;
        if ($) {
          const pe = J.turnTrace?.turnId ?? c.get(J.messageId);
          if (!!!(pe && !pe.startsWith("side_") && !pe.startsWith("msg_orca_history_")) && A.has(J.messageId))
            return !1;
        }
        return K(P, J);
      }), Q = Z.find((J) => (Date.parse(J.createdAtIso) || 0) >= z) ?? Z[0];
      Q && (de.add(P.messageId), me.add(Q.messageId), this.markTerminalHistoryPaired(C, Q.messageId), $ && A.add(Q.messageId), j.push({
        fromId: P.messageId,
        fromTurnId: P.turnTrace?.turnId,
        toId: Q.messageId,
        toTurnId: Q.turnTrace?.turnId,
        fromBatchKey: rt(P),
        toBatchKey: rt(Q)
      }));
    }
    this.recordConvergedLinks(C, j);
    const q = de.size > 0 ? g.messages.filter((P) => !de.has(P.messageId)) : g.messages, we = new Map(q.map((P) => [P.messageId, P])), Ee = new Set(q.map(({ messageId: P }) => P)), xe = new Set(q.map(B)), Je = new Set(q.map(v)), Ge = new Set(q.map(M)), ze = new Set(
      q.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        if (!!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(C, P, u)) && !P.readOnlySideChat) return [];
        const z = [v(P)];
        return P.readOnlySideChat && z.push(M(P)), z;
      })
    ), Ie = /* @__PURE__ */ new Map(), cs = m.filter((P) => {
      if (be.has(P.messageId)) return !1;
      const $ = we.get(P.messageId);
      if ($)
        return ($.turnTrace?.state !== P.turnTrace?.state || $.content !== P.content || $.orcaChatId !== P.orcaChatId) && Ie.set(P.messageId, P), !1;
      const z = B(P), Z = v(P), Q = M(P), J = !!this.getMessageActionPayload(C, P, u), pe = me.has(P.messageId);
      return Ee.has(P.messageId) || z && xe.has(z) || !pe && (z ? ze.has(Z) || !J && ze.has(Q) : Je.has(Z) || P.readOnlySideChat && Ge.has(Q)) ? !1 : (Ee.add(P.messageId), xe.add(z), Je.add(Z), Ge.add(Q), (!z || P.readOnlySideChat) && (ze.add(Z), P.readOnlySideChat && ze.add(Q)), !0);
    });
    for (const P of [...cs, ...Ie.values()])
      this.recordMessageActionPayload(
        C,
        P.messageId,
        this.getMessageActionPayload(C, P, u)
      );
    if (cs.length || Ie.size > 0 || de.size > 0 || Me.length > 0) {
      const P = this.allocateNextRevision(), $ = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((z) => {
        if (z.id !== C) return z;
        const Z = z.collaborationRoom ?? yt(
          xt(z.defaultResponderBotId),
          [],
          z.defaultResponderBotId
        ), Q = de.size > 0 ? Z.messages.filter((ge) => !de.has(ge.messageId)) : Z.messages, pe = [...Ie.size > 0 ? Q.map((ge) => Ie.get(ge.messageId) ?? ge) : Q, ...cs].map((ge) => ({
          message: ge,
          timestamp: Date.parse(ge.createdAtIso) || 0
        }));
        pe.sort((ge, te) => ge.timestamp - te.timestamp);
        const ee = Me.length > 0 ? [.../* @__PURE__ */ new Set([...Z.executedActionBatchKeys ?? [], ...Me])] : Z.executedActionBatchKeys;
        return {
          ...z,
          revision: P,
          updatedAt: $,
          collaborationRoom: {
            ...Z,
            ...ee ? { executedActionBatchKeys: ee } : {},
            messages: pe.map(({ message: ge }) => ge)
          }
        };
      }), Me.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = P, this.syncChoreographerLiveState(), this.emit();
    }
    if (!t?.prepareMedia && !t?.importMedia) return;
    const Rs = () => this.isCurrentProject(C, x) && (t.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: $, readOnlySideChat: z } of m) {
      if (!Rs()) break;
      if (z || $?.turnId?.startsWith("side_") || !ct($?.actionExecution)) continue;
      const Q = this.getCollaborationRoom().messages.find((_e) => _e.messageId === P);
      if (!Q) continue;
      const J = Q.turnTrace?.actionExecution;
      if (!ct(J) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(C, J?.batchKey ?? "", rt(Q)),
        Q
      )) continue;
      const pe = !!J?.pendingActions?.some(({ type: _e }) => _e === "import_local_media"), ee = P.startsWith("msg_orca_history_") || !!$?.turnId?.startsWith("msg_orca_history_"), ge = me.has(P) || !!this.pairedTerminalHistoryIds.get(C)?.has(P), te = ee && !ge;
      if (te && !pe)
        continue;
      const V = te ? J.pendingActions.filter(({ type: _e }) => _e === "import_local_media") : J.pendingActions, re = !te && (pe ? !!t.importMedia : !0) && (t.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Q,
        J,
        V,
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
    !n && at(e) && !i.collaborationRoom?.messages.some((L) => L.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const r = !!(n && n.messageId !== e.messageId), d = ns(e.turnTrace.turnId, e.messageId), c = n ? rt(n) : void 0;
    this.recordConvergedLinks(i.id, r && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: d,
      toBatchKey: c
    }] : []);
    const u = this.collectConvergedBatchKeys(i.id, d, c);
    if (this.isConvergedBatchSettled(i, u, n)) return !0;
    const { displayText: m, actions: h, warnings: C } = Zs(e.content), x = h.length === 0 && C.length === 0 ? Ko(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap((L) => L.clips.map((l) => l.mediaRef.uri))
    }) : h, g = Xs(x);
    if (!x.length && !C.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = r && c ? c : d, M = i.permissionMode === "plan_only", B = M ? x : x.filter((L) => L.type === "propose_ai_generation"), S = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: C.length,
      proposalCount: B.length,
      summaryZh: B.length ? "待确认提案" : "未应用时间轴动作",
      status: B.length ? "proposed" : "skipped",
      warnings: C,
      pendingActions: B
    }, _ = r && n ? n : e, w = _.turnTrace ?? e.turnTrace, H = {
      ..._,
      content: m || (r ? _.content : "已收到时间轴动作。"),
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
        actionExecution: S
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, g), r && this.recordMessageActionPayload(i.id, e.messageId, g), !M || s ? this.applyChatActions(H, S, x, t, s, M) : (this.commitChatActions(i, H, S), !0);
  }
  async adoptChatActions(e, t, s) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((d) => d.messageId === e), r = n?.turnTrace?.actionExecution;
    n && r?.pendingActions && ct(r) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, t, s);
  }
  async applySinglePendingMedia(e, t, s, i, n, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((ne) => ne.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((ne) => ne.requestId === t);
    if (!u || !m || !h) return { succeeded: !1 };
    const { filePath: C, targetTrack: x, startFrame: g, startSec: v, title: M, replaceTrack: B, parentDir: S } = h, _ = {
      type: "import_local_media",
      filePath: C,
      targetTrack: x,
      startFrame: g,
      startSec: v,
      title: M,
      ...B !== void 0 ? { replaceTrack: B } : {}
    }, w = async (ne, Ae) => {
      const Me = this.getAuthoritativeProject(), j = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Me.collaborationRoom?.messages.find((Ie) => Ie.messageId === e) ?? u, A = j.turnTrace?.actionExecution ?? m, q = Ae ? await Ai([_], n, A.batchKey) : void 0;
      if (!d()) return { succeeded: !1 };
      const we = this.getAuthoritativeProject(), Ee = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? we.collaborationRoom?.messages.find((Ie) => Ie.messageId === e) ?? j, xe = Ee.turnTrace?.actionExecution ?? A;
      if (!xe.pendingMediaAuthorizations?.some((Ie) => Ie.requestId === t))
        return { succeeded: !1 };
      const Je = q ? (xe.pendingMediaAuthorizations ?? []).filter((Ie) => Ie.requestId !== t).concat(q.pending) : xe.pendingMediaAuthorizations, Ge = [...xe.pendingActions ?? [], ...q?.ready ?? []], ze = Ge.length + (Je?.length ?? 0);
      return this.commitChatActions(we, Ee, {
        ...xe,
        pendingMediaAuthorizations: Je,
        pendingActions: Ge,
        proposalCount: ze,
        status: xe.appliedCount > 0 ? "applied" : ze ? "proposed" : "skipped",
        skippedCount: xe.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...xe.warnings ?? [], ne, ...q?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = ku(c, h);
    if (H) return await w(H);
    const L = await r({ requestId: t }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!L.ok) return await w(L.error, L.refresh);
    const l = this.getAuthoritativeProject(), W = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((ne) => ne.messageId === e) ?? u, N = W.turnTrace?.actionExecution ?? m;
    if (!N.pendingMediaAuthorizations?.some((ne) => ne.requestId === t))
      return { succeeded: !1 };
    const F = qo(l, [{ action: _, media: L.media }], t), K = vt(F.project);
    if (!F.appliedCount || !K.valid)
      return await w(F.warnings[0] ?? K.issues[0]?.message ?? "无法插入目标轨道。");
    const de = (N.pendingMediaAuthorizations ?? []).filter((ne) => ne.requestId !== t), me = (N.pendingActions?.length ?? 0) + de.length;
    let be;
    return this.commitChatActions(F.project, W, {
      ...N,
      pendingMediaAuthorizations: de,
      proposalCount: me,
      appliedCount: N.appliedCount + F.appliedCount,
      summaryZh: F.summaryZh,
      status: "applied"
    }, () => {
      const ne = i({ requestId: t, authorizeDirectory: s });
      return ne.ok ? !0 : (be = ne, !1);
    }), be ? await w(be.error, be.refresh) : { succeeded: !0, parentDir: S };
  }
  async confirmChatMedia(e, t, s, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((g) => g.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((g) => g.requestId === t);
    if (!i || !r || !u || !m || !h) return;
    const C = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(C)) return;
    const x = () => this.isCurrentChatSession(d.id, c);
    try {
      const g = await this.applySinglePendingMedia(e, t, s, i, n, r, x);
      if (!g.succeeded || !s || !g.parentDir || !x()) return;
      const M = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], B = (w) => {
        const H = w.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, S = B(g.parentDir), _ = M.filter((w) => w.requestId !== t && B(w.parentDir) === S).map((w) => w.requestId);
      for (const w of _) {
        if (!x()) break;
        const H = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, w, !1, i, n, r, x);
      }
    } finally {
      this.releaseBatchLocks(C);
    }
  }
  async confirmAllChatMedia(e, t, s, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((v) => v.messageId === e), m = u?.turnTrace?.actionExecution;
    if (!u || !m) return;
    const h = (m.pendingMediaAuthorizations?.length ?? 0) > 0, C = ct(m);
    if (!h && !C || h && (!s || !n)) return;
    const x = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(x)) return;
    const g = () => this.isCurrentChatSession(d.id, c);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((S) => S.requestId);
      for (const S of v) {
        if (!g()) break;
        const _ = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(_, S, t, s, i, n, g);
      }
      if (!g()) return;
      const M = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId), B = M?.turnTrace?.actionExecution;
      M && B && B.pendingActions && ct(B) && await this.applyChatActionsUnlocked(M, B, B.pendingActions, r, i, !1, g);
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
      ns(t.turnTrace?.turnId ?? t.messageId, t.messageId),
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
      ns(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? rt(i) : void 0
    );
    return this.isConvergedBatchSettled(s, n, i) ? { settled: !0 } : { settled: !1, current: s, canonical: i };
  }
  async applyChatActions(e, t, s, i, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.collectMessageBatchLockKeys(c.id, e, t.batchKey);
    if (!this.tryAcquireBatchLocks(u)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, t, s, i, n, r, d);
    } finally {
      this.releaseBatchLocks(u);
    }
  }
  async applyChatActionsUnlocked(e, t, s, i, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: m, pending: h, warnings: C } = await Ai(s, n, t.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, t).settled) return !0;
    const { edits: g, warnings: v } = r ? { edits: [], warnings: [] } : await Cu(m, i);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const M = this.resolvePostAwaitChatActionTarget(e, t);
    if (M.settled) return !0;
    const { current: B, canonical: S } = M;
    if (!S && this.convergedMessageTargets.get(B.id)?.has(e.messageId))
      return !0;
    const _ = !!(S && S.messageId !== e.messageId), w = S?.turnTrace?.actionExecution ?? t, H = S ? _ ? {
      ...S,
      content: S.content || e.content,
      roomMessageId: S.roomMessageId ?? e.roomMessageId,
      orcaChatId: S.orcaChatId ?? e.orcaChatId,
      turnTrace: S.turnTrace ? {
        ...S.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : S.turnTrace.toolCalls,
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
      ...S,
      ...e,
      turnTrace: e.turnTrace ? {
        ...S.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: S.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : S.turnTrace
    } : e, L = qo(B, g, w.batchKey), l = r ? m : m.filter((K) => K.type === "propose_ai_generation"), W = [...w.pendingMediaAuthorizations ?? [], ...h], N = l.length + W.length, F = w.appliedCount + L.appliedCount;
    return this.commitChatActions(L.project, H, {
      ...w,
      appliedCount: F,
      proposalCount: N,
      pendingActions: l,
      pendingMediaAuthorizations: W,
      skippedCount: w.skippedCount + C.length + v.length + L.skippedCount,
      warnings: [...w.warnings ?? [], ...C, ...v, ...L.warnings],
      summaryZh: L.appliedCount ? L.summaryZh : F ? w.summaryZh : N ? "待确认提案" : "未应用时间轴动作",
      status: F ? "applied" : N ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, t, s, i) {
    const n = this.getAuthoritativeProject();
    if (s.status === "applied") {
      const v = vt(e);
      v.valid || (s = {
        ...s,
        appliedCount: 0,
        skippedCount: s.skippedCount + s.appliedCount,
        status: s.proposalCount ? "proposed" : "skipped",
        summaryZh: s.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...s.warnings ?? [], ...v.issues.map(({ code: M, message: B }) => `${M}: ${B}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !ct(s) && !s.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      s.batchKey,
      ns(t.turnTrace?.turnId ?? t.messageId, t.messageId)
    ) : [s.batchKey], h = (v, M) => {
      if (v.id !== e.id) return v;
      const B = v.collaborationRoom ?? { ...r, messages: [] }, S = { ...t, turnTrace: { ...t.turnTrace, actionExecution: M } };
      return {
        ...v,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...B,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...B.executedActionBatchKeys ?? [], ...m])],
          messages: B.messages.some((_) => _.messageId === t.messageId) ? B.messages.map((_) => _.messageId === t.messageId ? S : _) : [...B.messages, S]
        }
      };
    }, C = s.status === "applied" ? { ...s, status: "undone", summaryZh: "已撤销时间轴编辑" } : s, x = h(n, C), g = es.parse(h(e, s));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(g), this.history.patchSnapshots((v) => h(v, C)), s.status === "applied" && this.history.execute({ id: `chat:${s.batchKey}`, label: s.summaryZh, apply: () => g }, x), this.publishedRevision = d, this.selectedClipId = g.selectedClipId ?? null, this.playhead = { ...g.playhead }, s.status === "applied") {
        const v = ts(n, g);
        v && this.choreographer.startChoreography(
          v,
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
      for (const v of g.mediaItems ?? [])
        v.authorized && v.playbackUrl && !r.has(v.sourceUriOrPath) && r.set(v.sourceUriOrPath, v);
    const d = (g) => {
      if (g.authorized && g.playbackUrl) return g;
      const v = r.get(g.sourceUriOrPath);
      return v?.playbackUrl ? {
        ...g,
        authorized: !0,
        playbackUrl: v.playbackUrl,
        ...v.mimeType && !g.mimeType ? { mimeType: v.mimeType } : {},
        ...v.sizeBytes !== void 0 && g.sizeBytes === void 0 ? { sizeBytes: v.sizeBytes } : {}
      } : g;
    }, c = s?.trace ? {
      ...s.trace,
      ...s.trace.intermediateMedia ? { intermediateMedia: s.trace.intermediateMedia.map(d) } : {},
      ...s.trace.activitySteps ? {
        activitySteps: s.trace.activitySteps.map(
          (g) => g.mediaItems?.length ? { ...g, mediaItems: g.mediaItems.map(d) } : g
        )
      } : {}
    } : void 0, u = {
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
    if (u.content === n.content && JSON.stringify(u.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const m = ft.parse(u), h = this.allocateNextRevision(), C = (/* @__PURE__ */ new Date()).toISOString(), x = (g) => {
      const v = g.collaborationRoom;
      return g.id !== i.id || !v?.messages.some((M) => M.messageId === e) ? g : {
        ...g,
        revision: h,
        updatedAt: C,
        collaborationRoom: { ...v, messages: v.messages.map((M) => M.messageId === e ? m : M) }
      };
    };
    s?.recordHistory === !1 ? this.history.patchSnapshots(x) : this.history.execute({ label: `更新协作轮次状态 (${t})`, apply: x }), this.publishedRevision = h, this.syncChoreographerLiveState(), this.emit();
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
    const r = i.messages, d = (e.turnTag ? [...r].reverse().find((m) => m.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (m) => m.senderType === "bot" && m.turnTrace?.state === "working" && (!e.botId || m.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], u = [...d.turnTrace.intermediateMedia ?? []];
    if (t) {
      const m = u.findIndex((h) => h.sourceUriOrPath === t.sourceUriOrPath);
      if (m >= 0 ? u[m] = { ...u[m], ...t } : u.push(t), e.phase === "media") {
        const h = `mcp_media_${e.eventId}`;
        c.some((C) => C.stepId === h) || c.push({
          stepId: h,
          kind: "media",
          label: t.caption || t.displayName,
          state: "info",
          mediaItems: [t],
          timestampIso: e.timestampIso
        });
      }
    }
    if (e.phase === "start" || e.phase === "progress" || e.phase === "complete") {
      const m = c.map((C) => C.kind === "tool" && C.toolName === e.toolName && C.state === "running").lastIndexOf(!0), h = {
        stepId: m >= 0 ? c[m].stepId : `mcp_${e.eventId}`,
        kind: "tool",
        label: e.summary || e.toolName,
        toolName: e.toolName,
        state: e.phase === "complete" ? "completed" : "running",
        ...e.argsHint ? { argsPreview: e.argsHint, detail: e.argsHint } : {},
        ...e.phase === "complete" && e.summary ? { outputPreview: e.summary } : {},
        timestampIso: e.timestampIso
      };
      m >= 0 ? c[m] = {
        ...c[m],
        ...h,
        argsPreview: h.argsPreview ?? c[m].argsPreview
      } : c.some((C) => C.stepId === h.stepId) || c.push(h);
    }
    this.updateCollaborationMessageTurnState(
      d.messageId,
      d.turnTrace.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: c,
          ...u.length ? { intermediateMedia: u } : {}
        }
      }
    );
  }
  updateMessageIntermediateMedia(e, t) {
    const i = this.getAuthoritativeProject().collaborationRoom?.messages.find((c) => c.messageId === e);
    if (!i?.turnTrace) return;
    const n = i.turnTrace.intermediateMedia ?? [], r = n.some((c) => c.sourceUriOrPath === t.sourceUriOrPath) ? n.map(
      (c) => c.sourceUriOrPath === t.sourceUriOrPath ? { ...c, ...t } : c
    ) : [...n, t], d = i.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (u) => u.sourceUriOrPath === t.sourceUriOrPath ? { ...u, ...t } : u
        )
      } : c
    );
    this.updateCollaborationMessageTurnState(e, i.turnTrace.state, {
      recordHistory: !1,
      trace: {
        intermediateMedia: r,
        ...d ? { activitySteps: d } : {}
      }
    });
  }
  resolveNativeNeedMeInProject(e, t, s) {
    const i = this.getAuthoritativeProject(), n = {
      ...e,
      status: "resolved",
      selectedSummary: t,
      resolvedAtIso: s
    }, r = e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`, d = {
      stepId: `needme_${r}`,
      kind: "need_me",
      label: `已确认：${t}`,
      state: "completed",
      needMeSnapshot: n,
      timestampIso: s
    }, c = i.collaborationRoom?.messages ?? [], u = [...c].reverse().find(
      (v) => v.turnTrace?.needMeSnapshots?.some(
        (M) => (M.snapshotId ?? `${M.source}:${M.itemId ?? M.gateId ?? M.approvalId ?? M.sessionId ?? M.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((v) => v.senderType === "bot" && v.senderId === e.botId) : void 0) ?? [...c].reverse().find((v) => v.senderType === "bot");
    if (!u) {
      const v = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), M = ft.parse({
        messageId: `msg_needme_${eo(`${r}:${s}`).slice(0, 12)}_${v}`,
        senderType: "system",
        senderId: e.botId ?? "orca-orchestration",
        senderName: e.botName ?? (e.botId || "Orca 协作审批"),
        content: `已确认「${e.title || e.question}」：${t}`,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: "desktop-standalone",
        createdAtIso: s,
        turnTrace: {
          turnId: `needme_${v}`,
          state: "done",
          toolCalls: [],
          activitySteps: [d],
          needMeSnapshots: [n],
          completedAtMs: Date.parse(s) || Date.now()
        }
      }), B = this.allocateNextRevision(), S = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((_) => {
        if (_.id !== i.id) return _;
        const w = _.collaborationRoom ?? yt(
          xt(_.defaultResponderBotId),
          [],
          _.defaultResponderBotId
        );
        return {
          ..._,
          revision: B,
          updatedAt: S,
          collaborationRoom: {
            ...w,
            messages: [...w.messages, M]
          }
        };
      }), this.publishedRevision = B, this.syncChoreographerLiveState(), this.emit();
      return;
    }
    const m = u.turnTrace ?? {
      turnId: u.messageId,
      state: "done"
    }, h = [...m.needMeSnapshots ?? []], C = h.findIndex(
      (v) => (v.snapshotId ?? `${v.source}:${v.itemId ?? v.gateId ?? v.approvalId ?? v.sessionId ?? v.question}`) === r
    );
    C >= 0 ? h[C] = n : h.push(n);
    const x = [...m.activitySteps ?? []], g = x.findIndex((v) => v.stepId === d.stepId);
    g >= 0 ? x[g] = d : x.push(d), this.updateCollaborationMessageTurnState(
      u.messageId,
      m.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: x,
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
    const d = s.messages.map((c) => {
      const u = c.turnTrace;
      if (!u || u.state !== "working" || t.activePendingMessageIds.has(c.messageId)) return c;
      const m = !!t.idleBotIds?.has(c.senderId), h = u.orcaChatId ? t.activeWorkingChatIds?.has(u.orcaChatId) : !1, C = t.activeWorkingChatIds !== void 0 && !h, x = u.startedAtMs === void 0, g = u.startedAtMs !== void 0 && i - u.startedAtMs > n;
      if (!m && !C && !x && !g)
        return c;
      r = !0;
      const v = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !u.activitySteps?.length && u.toolCalls.length === 0, M = v || g ? u.startedAtMs ?? i : i, B = u.startedAtMs !== void 0 ? Math.max(u.startedAtMs, M) : M, S = {
        ...u,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: B,
        ...u.activitySteps?.length ? {
          activitySteps: u.activitySteps.map(
            (_) => _.state === "running" ? { ..._, state: "interrupted" } : _
          )
        } : {},
        toolCalls: u.toolCalls.map(
          (_) => _.status === "running" ? { ..._, status: "interrupted" } : _
        )
      };
      return ft.parse({
        ...c,
        content: v ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: S
      });
    });
    return r ? d : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    const t = this.getAuthoritativeProject(), s = t.collaborationRoom;
    if (!s?.messages.length) return 0;
    const i = this.buildReconciledWorkingMessages(t, e);
    if (!i) return 0;
    const n = i.reduce(
      (c, u, m) => u !== s.messages[m] ? c + 1 : c,
      0
    ), r = this.allocateNextRevision(), d = (c) => c.id !== t.id || !c.collaborationRoom ? c : {
      ...c,
      revision: r,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: i
      }
    };
    return this.history.patchSnapshots(d), this.publishedRevision = r, this.syncChoreographerLiveState(), this.emit(), n;
  }
  dispatchCollaborationRoomTurn(e, t = []) {
    const s = t.length > 0 ? t : xt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = on(e.content), n = to(i), r = n ? yt() : this.getCollaborationRoom(s), d = !n && r.roomMode === "local_builtin_studio", c = ql(r, s, {
      content: e.content,
      explicitMentions: d ? [""] : e.explicitMentions,
      attachments: e.attachments
    });
    if (!c.ok)
      return {
        ok: !1,
        statusCode: c.statusCode,
        code: c.code,
        messageZh: c.messageZh
      };
    const u = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", h = `msg_u_${eo(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, C = ft.parse({
      messageId: h,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: d ? [] : [...c.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: u
    });
    if (!n) {
      const N = d ? Ql : "消息未发送，请通过 Orca 对话连接发送。", F = {
        messageId: `${h}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: N,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: u
      };
      return this.appendCollaborationMessages([C, F], s), {
        ok: !0,
        statusCode: 200,
        userMessage: C,
        replyMessage: F,
        routedToBotIds: C.routedToBotIds,
        summaryZh: N
      };
    }
    const x = c.routedToBotIds[0], v = s.find((N) => N.botId === x)?.displayName ?? "分镜导演", M = Date.now();
    let B, S = "", _ = "ovs.timeline.inspect", w = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const N = this.runDemoCostApprovalScenario();
      _ = "ovs_plan_execution", w = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}`, S = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const N = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), F = c.slashCommand === "/grade" ? N || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? N || "副歌重拍再卡紧一点" : N || "优化当前片段节奏与画面表现", K = this.dispatchNaturalLanguageInstruction(F);
      B = K.patch?.patchId, _ = K.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", w = K.summaryZh, S = K.summaryZh;
    }
    const H = Math.max(4, Date.now() - M), L = `msg_b_${eo(`${h}:${x}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, W = ft.parse({
      messageId: L,
      senderType: "bot",
      senderId: x,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${S}` : S,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${L}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${l > 0 ? `，读取 ${l} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${l > 0 ? `，已关联 ${l} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${L}`,
            toolName: _,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: l,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: w
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([C, W], s), {
      ok: !0,
      statusCode: 200,
      userMessage: C,
      replyMessage: W,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: S,
      ...B ? { linkedPatchId: B } : {}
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
function Yo(f, e) {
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
  const i = Math.max(1, t), n = Math.max(1, Math.floor(s)), r = Math.max(0, Math.floor(f)) % n, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (r + d) % n;
}
const Ft = [];
function Y(f) {
  const e = I.useRef(f);
  return e.current = f, I.useCallback((...t) => e.current(...t), []);
}
async function Fu(f) {
  const { action: e, options: t, store: s, hostAdapter: i, boundProjectPath: n, bindProject: r } = f;
  let d = n ?? s.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(d) && (d = null), !d && i?.bindAndWatchProjectFile && (d = await r(), !d))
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
  if (!d)
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  try {
    const c = t?.repoFullName?.trim(), u = await i.runGitHubAction({
      action: e,
      projectFilePath: d,
      ...c ? { repoFullName: c } : {},
      ...t?.branchName ? { branchName: t.branchName } : {},
      ...t?.commitMessage ? { commitMessage: t.commitMessage } : {},
      ...t?.prTitle ? { prTitle: t.prTitle } : {}
    });
    if (s.setGitHubBinding(u.binding), u.ok) {
      const m = [];
      return u.repoUrl && m.push(u.repoUrl), u.commitSha && m.push(`提交 ${u.commitSha.slice(0, 8)}`), u.prUrl && m.push(`PR ${u.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: u.message && /[\u4e00-\u9fff]/.test(u.message) ? m.length > 0 && !m.every((C) => u.message.includes(C)) ? `${u.message}（${m.join(" · ")}）` : u.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: is(u.message ?? "", u.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: is(c)
    };
  }
}
const Ys = 10 * 6e4, Hu = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, en = {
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
  initialOrcaPopoverOpen: d = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: u = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: h = !1,
  initialTeamWizardTab: C = "import-group",
  initialProvisioningMode: x = "safe_bridge_guided",
  initialExistingGroups: g,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: S,
  initialVirtualGroupRelayStatus: _ = null,
  initialTheme: w = "dark",
  botClockNowMs: H
} = {}) {
  const L = I.useMemo(
    () => Jl(t),
    [t]
  ), l = I.useMemo(
    () => f ?? new Lu(),
    [f]
  ), W = I.useRef(null), [N, F] = I.useState(
    () => l.getSnapshot()
  ), [K, de] = I.useState(s), [me, be] = I.useState(w), [ne, Ae] = I.useState(
    r
  ), [Me, j] = I.useState(0), A = nu(W, {
    leftHubActive: L.embedBotChat,
    rightDrawerOpen: ne
  }), [q, we] = I.useState(
    d
  ), [Ee, xe] = I.useState(
    c
  ), [Je, Ge] = I.useState(!1), [ze, Ie] = I.useState(!1), [cs, Rs] = I.useState([]), [P, $] = I.useState(!1), [z, Z] = I.useState(null), [Q, J] = I.useState(!1), [pe, ee] = I.useState(null), [ge, te] = I.useState(!1), V = I.useRef(0), re = I.useRef(0), [_e, Xe] = I.useState(!0), [Ye, lt] = I.useState(!1), [Ne, Ze] = I.useState(
    v
  ), [no, io] = I.useState(
    m
  ), [ra, $e] = I.useState(null), [ca, Ke] = I.useState("info"), [la, It] = I.useState(null), [da, ls] = I.useState(() => /* @__PURE__ */ new Set()), ao = I.useRef(/* @__PURE__ */ new Set()), [ro, pn] = I.useState(
    h
  ), [ua, pa] = I.useState(C), [Ct, co] = I.useState(x), [hn, mn] = I.useState(() => g ?? []), [ha, gn] = I.useState(!1), [ma, Ht] = I.useState(!1), [lo, ga] = I.useState(null), ds = I.useRef(0), dt = I.useRef(/* @__PURE__ */ new Set()), [fn, xs] = I.useState(
    () => /* @__PURE__ */ new Set()
  ), uo = e?.onProviderNeedsMeCard;
  I.useEffect(() => {
    if (!uo) return;
    const o = uo((a) => {
      l.upsertPendingNeedsMeCard(a);
    });
    return () => {
      o?.();
    };
  }, [uo, l]);
  const po = e?.onVaultBalanceUpdated;
  I.useEffect(() => {
    if (!po) return;
    const o = po((a) => {
      Ls((p) => {
        const y = p.find((k) => k.providerId === a.providerId);
        if (y?.lastBalance && Date.parse(y.lastBalance.checkedAtIso) > Date.parse(a.balance.checkedAtIso))
          return p;
        const b = a.record ?? (y ? { ...y, lastBalance: a.balance } : null);
        return b ? [...p.filter((k) => k.providerId !== a.providerId), b] : p;
      });
    });
    return () => {
      o?.();
    };
  }, [po]);
  const fa = I.useCallback(
    (o) => {
      l.upsertPendingNeedsMeCard(o);
    },
    [l]
  ), va = I.useCallback(
    (o) => {
      l.removePendingNeedsMeCard(o);
    },
    [l]
  ), _s = (o) => {
    ds.current++, ga(o);
  }, [ya, et] = I.useState(null), [ba, ut] = I.useState("info"), [Ia, ho] = I.useState(!1), [Ca, mo] = I.useState(!1), [Sa, tt] = I.useState(null), [vn, go] = I.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [yn, bn] = I.useState(), Gt = I.useRef(), [ka, Pa] = I.useState(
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
  const [Ta, Ma] = I.useState(null), [fo, In] = I.useState({}), [Ra, xa] = I.useState([]), [Be, _a] = I.useState("local"), [vo, yo] = I.useState([]), [Ba, Cn] = I.useState(!1), [bo, Bs] = I.useState([]), [Aa, Sn] = I.useState(!1), [pt, Io] = I.useState(null), [_t, zt] = I.useState(null), [us, Kt] = I.useState(null), [wa, Vt] = I.useState(!1), [Ea, As] = I.useState([]), [Na, ws] = I.useState({}), [Oa, kn] = I.useState(!1), [Es, ja] = I.useState(!1), [Da, Co] = I.useState(!1), [$a, Pn] = I.useState("soul"), [La, Tn] = I.useState(null), [So, Ns] = I.useState(_), st = I.useRef(0), Mn = I.useRef(null), Ce = I.useRef(/* @__PURE__ */ new Map()), Os = I.useRef(() => {
  });
  I.useEffect(() => {
    const o = Mn.current;
    o !== null && (o.projectId !== N.project.id || o.epoch !== N.projectChatEpoch || o.store !== l) && (st.current += 1, Ns(null)), Mn.current = {
      projectId: N.project.id,
      epoch: N.projectChatEpoch,
      store: l
    };
    const a = Ce.current;
    return () => {
      a.clear(), Ce.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [N.project.id, N.projectChatEpoch, l]);
  const [Ua, Fa] = I.useState([]), [ve, js] = I.useState(
    () => B && B.length > 0 ? B : xt(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [Ha, Rn] = I.useState(
    void 0
  ), [ko, Po] = I.useState(
    i
  ), [Zt, Ds] = I.useState(
    n
  ), [Ga, za] = I.useState(null), [Ka, xn] = I.useState("otio"), [Bt, Va] = I.useState(!1), [ot, We] = I.useState(
    u
  ), [Za, Wa] = I.useState(50), [At, ht] = I.useState(null), [ps, wt] = I.useState(null), [$s, Le] = I.useState(!1), [To, _n] = I.useState(!1), [qa, Ls] = I.useState([]), [Bn, An] = I.useState(!1), [ie, St] = I.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Te = I.useRef(ie);
  Te.current = ie;
  const Ue = `${N.project.id}\0${ie ?? ""}`, Pe = I.useRef(Ue);
  Pe.current = Ue;
  const [wn, nt] = I.useState(() => ({ scopeKey: Ue, urls: {} })), Mo = wn.scopeKey === Ue ? wn.urls : {}, ue = I.useRef(Mo);
  ue.current = Mo;
  const [En, Ro] = I.useState(() => ({ scopeKey: Ue, statuses: {} })), Qa = En.scopeKey === Ue ? En.statuses : {}, Nn = I.useCallback((o) => {
    if (o.length === 0) return;
    const a = Pe.current;
    ue.current = { ...ue.current, ...Object.fromEntries(o) }, nt((p) => {
      const y = p.scopeKey === a ? p.urls : {};
      return {
        scopeKey: a,
        urls: { ...y, ...Object.fromEntries(o) }
      };
    });
  }, []), Ja = I.useCallback(
    async (o, a) => {
      const p = Pe.current, y = ue.current[o];
      y && ss.evictByUrl(y);
      const b = (k) => {
        if (Pe.current !== p) return;
        const T = ue.current[o];
        if (k) {
          if (T && T !== k && ss.evictByUrl(T), T === k) return;
          ue.current = { ...ue.current, [o]: k }, nt((R) => {
            if (Pe.current !== p) return R;
            const D = R.scopeKey === p ? R.urls : {};
            return D[o] === k ? R : { scopeKey: p, urls: { ...D, [o]: k } };
          });
          return;
        }
        if (T && ss.evictByUrl(T), !(o in ue.current)) return;
        const E = { ...ue.current };
        delete E[o], ue.current = E, nt((R) => {
          if (Pe.current !== p) return R;
          const D = R.scopeKey === p ? R.urls : {};
          if (!(o in D)) return R;
          const G = { ...D };
          return delete G[o], { scopeKey: p, urls: G };
        });
      };
      if (!e)
        return { uri: o, playbackUrl: null, cause: "unknown", message: "宿主适配器不可用" };
      try {
        if (e.resolveMediaPlaybackUrlDetail) {
          const k = await e.resolveMediaPlaybackUrlDetail(o, a);
          return Pe.current !== p ? { uri: o, playbackUrl: null, cause: "expired", message: "工程已切换" } : (b(k.playbackUrl), k);
        }
        if (e.resolveMediaPlaybackUrl) {
          const k = await e.resolveMediaPlaybackUrl(o);
          return Pe.current !== p ? { uri: o, playbackUrl: null, cause: "expired", message: "工程已切换" } : (b(k ?? null), k ? { uri: o, playbackUrl: k } : { uri: o, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: o, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (k) {
        b(null);
        const T = (k instanceof Error ? k.message : String(k ?? "")).toUpperCase(), E = T.includes("UNAUTHORIZED") || T.includes("SANDBOX_VIOLATION") || T.includes("INVALID_FILE_PATH") ? "unauthorized" : T.includes("ENOENT") ? "missing_file" : "unknown";
        return {
          uri: o,
          playbackUrl: null,
          cause: E,
          message: k instanceof Error ? k.message : String(k)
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
      for (const y of p.clips)
        for (const b of [y.mediaRef, ...y.takes.map((k) => k.mediaRef)])
          b.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(b.uri) && o.add(b.uri);
    return o;
  }, [N.project.tracks, N.project.timelines]), xo = I.useMemo(
    () => [...Us].sort().join("\0"),
    [Us]
  ), Fs = I.useRef(Us);
  Fs.current = Us, I.useEffect(() => {
    ue.current = {}, nt(
      (o) => o.scopeKey === Ue ? o : { scopeKey: Ue, urls: {} }
    ), Ro(
      (o) => o.scopeKey === Ue ? o : { scopeKey: Ue, statuses: {} }
    );
  }, [Ue]), I.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((o) => {
        if (o.projectScope && o.projectScope !== Pe.current || !Fs.current.has(o.originalUri)) return;
        const a = Pe.current, p = ue.current[o.originalUri];
        p && p !== o.proxyUrl && ss.evictByUrl(p), ue.current = { ...ue.current, [o.originalUri]: o.proxyUrl }, nt((y) => {
          const b = y.scopeKey === a ? y.urls : {};
          return b[o.originalUri] === o.proxyUrl ? y : {
            scopeKey: a,
            urls: { ...b, [o.originalUri]: o.proxyUrl }
          };
        }), Ro((y) => {
          const b = y.scopeKey === a ? y.statuses : {};
          return b[o.originalUri] === "ready" ? y : {
            scopeKey: a,
            statuses: { ...b, [o.originalUri]: "ready" }
          };
        });
      });
  }, [e]), I.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((o) => {
        if (o.projectScope && o.projectScope !== Pe.current || !Fs.current.has(o.originalUri)) return;
        const a = Pe.current;
        if (Ro((p) => {
          const y = p.scopeKey === a ? p.statuses : {};
          return y[o.originalUri] === o.status ? p : {
            scopeKey: a,
            statuses: { ...y, [o.originalUri]: o.status }
          };
        }), o.status === "ready" && o.proxyUrl) {
          const p = ue.current[o.originalUri];
          p && p !== o.proxyUrl && ss.evictByUrl(p), ue.current = { ...ue.current, [o.originalUri]: o.proxyUrl }, nt((y) => {
            const b = y.scopeKey === a ? y.urls : {};
            return b[o.originalUri] === o.proxyUrl ? y : {
              scopeKey: a,
              urls: { ...b, [o.originalUri]: o.proxyUrl }
            };
          });
        }
      });
  }, [e]), I.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((o) => {
        if (o.projectScope && o.projectScope !== Pe.current || !Fs.current.has(o.originalUri)) return;
        const a = Pe.current, p = ue.current[o.originalUri];
        if (p && p !== o.playbackUrl && ss.evictByUrl(p), o.playbackUrl) {
          if (ue.current[o.originalUri] === o.playbackUrl) return;
          ue.current = { ...ue.current, [o.originalUri]: o.playbackUrl }, nt((y) => {
            if (Pe.current !== a) return y;
            const b = y.scopeKey === a ? y.urls : {};
            return {
              scopeKey: a,
              urls: { ...b, [o.originalUri]: o.playbackUrl }
            };
          });
        } else {
          if (!(o.originalUri in ue.current)) return;
          const y = { ...ue.current };
          delete y[o.originalUri], ue.current = y, nt((b) => {
            if (Pe.current !== a) return b;
            const k = b.scopeKey === a ? b.urls : {};
            if (!(o.originalUri in k)) return b;
            const T = { ...k };
            return delete T[o.originalUri], { scopeKey: a, urls: T };
          });
        }
      });
  }, [e]), I.useEffect(() => {
    if (!e || !xo) return;
    const a = xo.split("\0").filter(Boolean).filter((k) => !ue.current[k]);
    if (a.length === 0) return;
    let p = !0;
    const y = Ue, b = (k) => {
      !p || k.length === 0 || nt((T) => {
        if (Pe.current !== y) return T;
        const E = T.scopeKey === y ? T.urls : {};
        return {
          scopeKey: y,
          urls: { ...E, ...Object.fromEntries(k) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(a.slice(0, 200)).then((k) => {
        if (!p || !k) return;
        const T = Object.entries(k).filter(
          ([, E]) => typeof E == "string" && E.length > 0
        );
        b(T);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const k = e.resolveMediaPlaybackUrl;
      Promise.all(
        a.slice(0, 64).map(async (T) => {
          try {
            const E = await k(T);
            return E ? [T, E] : null;
          } catch {
            return null;
          }
        })
      ).then((T) => {
        const E = T.filter((R) => R !== null);
        b(E);
      });
    }
    return () => {
      p = !1;
    };
  }, [e, xo, Ue]), I.useEffect(() => {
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
  const _o = I.useCallback(
    async (o) => {
      if (!e?.fetchVaultProviderBalance) return;
      const a = await e.fetchVaultProviderBalance(o), p = a.lastBalance ?? a.balance;
      Ls((y) => {
        const b = y.find((T) => T.providerId === o), k = a.record ?? (b ? { ...b, lastBalance: p } : null);
        return k ? [...y.filter((T) => T.providerId !== o), k] : y;
      });
    },
    [e]
  ), [Xa, jn] = I.useState(!1), [Ya, oe] = I.useState(null), [er, ce] = I.useState(null), [Oe, Et] = I.useState(
    M
  ), [Dn, kt] = I.useState(!1), [tr, sr] = I.useState(null), [$n, Nt] = I.useState(null), [or, qt] = I.useState(!1), [nr, je] = I.useState(
    null
  );
  I.useEffect(() => (F(l.getSnapshot()), l.subscribe(() => {
    const o = l.getSnapshot();
    F(o);
    const a = o.project.orcaConnection?.boundProjectPath ?? null;
    a && (Te.current = a, St((p) => p === a ? p : a)), Pe.current = `${o.project.id}\0${a ?? Te.current ?? ""}`;
  })), [l]), I.useEffect(() => {
    if (!e) return;
    let o = !0;
    const a = e.subscribeProjectSync((b) => {
      l.mergeExternalProjectDocument(b);
    }), p = e.subscribeProjectFileChanges?.((b) => {
      b.filePath && St(b.filePath), b.project ? (b.liveSession ? l.applyLiveProjectDocument(b.project) : l.mergeExternalProjectDocument(b.project), Nt(`已同步外部更新：${b.filePath.split(/[/\\]/).pop()}`)) : b.error && l.setOrcaConnection({
        liveSyncPhase: b.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: b.error
      }, !1);
    }), y = e.onThemeChange((b) => {
      be(b);
    });
    return e.discoverStudioBots && !B ? (kt(!0), e.discoverStudioBots({ activeProjectPath: ie }).then((b) => {
      if (!o) return;
      Gt.current = b.groupBindingSignature;
      const k = Array.isArray(b?.discoveredBots) ? b.discoveredBots : [];
      Et(b), js(k), Rn(b?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!b?.runtimeReachable,
        connectedBotNames: k.filter(vi).map((T) => T.botId)
      }, !1), l.syncDiscoveredStudioBots(k);
    }).catch(() => {
      o && Et(en);
    }).finally(() => {
      o && kt(!1);
    })) : e.probeOrcaHost && !M && (kt(!0), e.probeOrcaHost().then((b) => {
      o && (Et(b), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: b.runtimeReachable
      }, !1));
    }).catch(() => {
      o && Et(en);
    }).finally(() => {
      o && kt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((b) => {
      o && (sr(b), b.boundProjectPath && (Te.current = b.boundProjectPath, St(b.boundProjectPath)));
    }).catch(() => {
    }), () => {
      o = !1, a(), p?.(), y();
    };
  }, [e, l, M]), I.useEffect(() => {
    if (!e) return;
    let o = !0;
    return e.listOrchestrationEnvironments && Oe?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      o && Array.isArray(a) && xa(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Oe?.runtimeReachable ? (Cn(!0), e.listInstalledAgentEngines({ environmentId: Be }).then((a) => {
      !o || !Array.isArray(a) || (yo(a), a.length > 0 && Io(
        (p) => p && a.some((y) => y.agentId === p) ? p : a.find((y) => y.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      o && yo([]);
    }).finally(() => {
      o && Cn(!1);
    })) : Oe?.runtimeReachable || (yo([]), Bs([])), () => {
      o = !1;
    };
  }, [e, Oe?.runtimeReachable, Be]), I.useEffect(() => {
    if (!e?.listAgentEngineModels || !Oe?.runtimeReachable || !pt) {
      Bs([]);
      return;
    }
    let o = !0;
    return Sn(!0), e.listAgentEngineModels({
      environmentId: Be,
      agentId: pt
    }).then((a) => {
      if (!o || !Array.isArray(a)) return;
      Bs(a);
      const p = a.find((y) => y.modelId === _t) ?? a.find((y) => y.isDefault) ?? a[0];
      p ? (zt(p.modelId), Kt(
        (y) => y && p.efforts.includes(y) ? y : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (zt(null), Kt(null));
    }).catch(() => {
      o && Bs([]);
    }).finally(() => {
      o && Sn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Oe?.runtimeReachable, Be, pt]), I.useEffect(() => {
    if (typeof window > "u") return;
    const o = (a) => {
      const p = a.target;
      p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable) || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "o" ? (a.preventDefault(), li()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? l.redo() : l.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [l]), I.useEffect(() => {
    if (typeof window > "u" || A.expandedZone === "none") return;
    const o = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (T) => {
      if (!T || typeof HTMLElement > "u" || !(T instanceof HTMLElement)) return !1;
      const E = T.tagName;
      return E === "INPUT" || E === "TEXTAREA" || E === "SELECT" || T.isContentEditable ? !0 : !!T.closest?.('[contenteditable="true"]');
    }, y = (T) => {
      if (!T || typeof Element > "u" || !(T instanceof Element)) return !1;
      if (T.closest?.(o))
        return !0;
      try {
        if (T.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, b = () => {
      if (typeof document > "u") return !1;
      const T = W.current ? [W.current, document] : [document];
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
    }, k = (T) => {
      T.key === "Escape" && (T.defaultPrevented || ko || Zt || no || ro || q || Ee || Je || Ne || ze || p(T.target) || y(T.target) || typeof document < "u" && (p(document.activeElement) || y(document.activeElement)) || b() || (T.preventDefault(), A.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", k, !1), () => window.removeEventListener("keydown", k, !1);
  }, [
    A.expandedZone,
    A.restoreExpandedZone,
    ko,
    Zt,
    no,
    ro,
    q,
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
    const o = Math.max(1, N.project.settings.fps), a = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), y = p();
    let b = a, k = 0, T = !1;
    const E = () => {
      if (T) return;
      const R = Math.max(1, hu(l.getSnapshot().project, 15)), D = Uu(a, p() - y, o, R);
      D !== b && (b = D, l.scrubPlayhead(le(D, o))), k = requestAnimationFrame(E);
    };
    return k = requestAnimationFrame(E), () => {
      T = !0, cancelAnimationFrame(k);
    };
  }, [$s, N.project.settings.fps, N.project.activeTimelineId, l]);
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
        (p) => a.records.map((y) => {
          const b = p.find((k) => k.providerId === y.providerId);
          return b?.lastBalance && b.maskedPreview === y.maskedPreview && (!y.lastBalance || Date.parse(b.lastBalance.checkedAtIso) > Date.parse(y.lastBalance.checkedAtIso)) ? { ...y, lastBalance: b.lastBalance } : y;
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
    ) && _o("fal").catch(() => {
    });
  }, [
    O.id,
    O.costLedger,
    Qt,
    e,
    _o
  ]);
  const Pt = Ps(O), Bo = Pt?.id === On?.clipId ? Pt?.takes.find((o) => o.id === On?.takeId) : void 0, ir = Pt && Bo ? { ...Pt, mediaRef: Bo.mediaRef } : Pt, Un = O.nodeGraphs.find((o) => o.id === Pt?.nodeGraphId) ?? O.nodeGraphs[0] ?? null, hs = O.pendingBotPatches ?? Ft, Fn = async (o) => {
    if (!(Bn || !e?.importMediaFiles)) {
      An(!0);
      try {
        const a = await e.importMediaFiles(o);
        if (!a.length || l.getSnapshot().project.id !== O.id) return;
        if (l.importMediaFiles(a)) {
          Nn(a.map((y) => [y.filePath, y.playbackUrl]));
          const p = Ps(l.getSnapshot().project);
          p && l.scrubPlayhead(p.timelineStart), oe(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        ce(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        An(!1);
      }
    }
  }, Hn = (o, a) => {
    const p = o.takeCandidates ?? [];
    l.addFalTakeCandidates(p, a), Nn(
      p.flatMap((y) => {
        const b = o.playbackUrls?.[y.id];
        return b ? [[y.mediaRef.uri, b]] : [];
      })
    );
  }, ar = async (o) => {
    if (!To || !e?.falRunQueue || Wt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Wt.current = !0;
    try {
      const a = await e.falRunQueue(o);
      return a.ok && l.getSnapshot().project.id === o.projectId && (a.ledgerEntry && l.recordExternalGenerationCost(a.ledgerEntry), Hn(a, o.durationSec ?? 5)), a;
    } finally {
      Wt.current = !1;
    }
  }, rr = async () => {
    if (Wt.current) return;
    const a = l.getSnapshot().activeExecutionPlan?.steps.some((T) => T.enabledByUser && !T.cacheHit && T.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !To || !a) {
      const T = await l.executeActivePlanDemo();
      T && oe(`离线演示 · ${T.messageZh}`);
      return;
    }
    const p = O.modelPoolConfig ?? sn, y = id(p.customFalEndpoints).filter((T) => T.modality === "video" && p.enabledModelIds.includes(T.modelId));
    Wt.current = !0;
    const b = [];
    let k = "";
    try {
      oe("正在生成真实候选镜头…");
      const T = await l.executeActivePlanWithFal(async (E, R) => {
        const D = y.find((X) => X.modelId === E.providerId) ?? y.find((X) => X.category === "text-to-video");
        if (!D)
          return k = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: k } };
        const G = Math.min(45, Math.max(2, R?.clipDurationSec ?? 5)), U = R?.params, se = await e.falRunQueue({
          projectId: O.id,
          clipId: E.targetClipIds[0] ?? "new-shot",
          prompt: R?.prompt || E.labelZh,
          endpointIds: [D.modelId],
          durationSec: G,
          resolution: "480p",
          confirmedMaxCostUsd: E.estimatedCostUsd,
          startImageUrl: typeof U?.startImageUrl == "string" ? U.startImageUrl : void 0,
          videoUrl: typeof U?.videoUrl == "string" ? U.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return se.ok ? b.push({ result: se, durationSec: G }) : k = se.messageZh, {
          ledger: se.ledgerEntry,
          result: {
            ok: se.ok,
            actualCostUsd: se.settledCostUsd,
            outputUri: se.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: se.messageZh
          }
        };
      });
      if (l.getSnapshot().project.id !== O.id) return;
      for (const E of b) Hn(E.result, E.durationSec);
      oe(k || T?.messageZh || "生成任务未完成。");
    } catch (T) {
      ce(T instanceof Error ? T.message : "无法执行生成计划。");
    } finally {
      Wt.current = !1;
    }
  }, Ot = O.pendingNeedsMeCards ?? Ft, Gn = O.conflictSessions ?? Ft, zn = O.conflictAuditLog ?? Ft, cr = O.rolledBackAuditIds ?? Ft, lr = I.useMemo(
    () => N.botProposals.filter((o) => o.takeId !== "take_hero_runway_02"),
    [N.botProposals]
  ), ms = I.useMemo(
    () => iu(
      O.botPresence,
      N.ephemeralBotPresence
    ),
    [O.botPresence, N.ephemeralBotPresence]
  ), dr = O.botActions ?? Ft;
  I.useEffect(() => (Bt ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Bt]);
  const [ur, Kn] = I.useState(
    () => H ?? Date.now()
  ), Ao = H ?? ur;
  I.useEffect(() => {
    if (H !== void 0 || Bt || ms.length === 0) return;
    Kn(Date.now());
    const o = setInterval(() => {
      Kn(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [H, Bt, ms]);
  const pr = ms.filter(
    (o) => au(o, Ao)
  ).length, wo = ps?.patch ?? (At ? hs.find((o) => o.patchId === At) : hs.find((o) => !!o.gradeParams)) ?? null;
  I.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const o of Ot)
        o.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(o);
  }, [e, Ot]);
  const Eo = I.useMemo(() => {
    const o = O.collaborationRoom ?? yt(
      ve,
      S ?? [],
      O.defaultResponderBotId
    );
    return o.messages.length === 0 && S && S.length > 0 ? { ...o, messages: [...S] } : o;
  }, [
    O.collaborationRoom,
    O.defaultResponderBotId,
    ve,
    S
  ]), De = Eo.defaultResponderBotId ?? O.defaultResponderBotId ?? ve.find((o) => o.isDefaultLead)?.botId ?? ve[0]?.botId ?? null, hr = ve.find((o) => o.botId === De) ?? null, Se = I.useMemo(
    () => ve.filter(vi),
    [ve]
  ), mt = De ?? Se[0]?.botId ?? null, Jt = mt ? Na[mt] ?? null : null;
  I.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const o = e.syncGroupHistory, a = O.id;
    return bn(void 0), Yo(async (p) => {
      const y = l.getSnapshot().projectLoadEpoch, b = Gt.current, k = ds.current, T = await o({ projectId: a }), E = () => p() && l.isCurrentProject(a, y) && k === ds.current;
      if (E() && !T.stale && !T.error && b === Gt.current) {
        Gt.current = T.bindingSignature, bn(T.groupTitle);
        const R = Ce.current, D = /* @__PURE__ */ new Map();
        for (const [U, se] of R)
          l.getCollaborationRoom().messages.some((X) => X.messageId === U && X.turnTrace?.state === "working") && D.set(U, se);
        if (l.setActivePendingMessageIds(new Set(Ce.current.keys())), await l.mergeOrcaGroupHistory(T.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => E() && T.bindingSignature === Gt.current
        }), !E()) return;
        const G = l.getCollaborationRoom().messages;
        for (const [U, se] of D)
          if (!G.some((X) => X.messageId === U && X.turnTrace?.state === "working")) {
            const X = l.findConvergedCollaborationMessage(U, se.target.turnTag) ?? G.find((ke) => ke.messageId === U);
            if (await ji(l, X, e, Yt), !E()) return;
            R.delete(U);
          }
        l.setActivePendingMessageIds(new Set(R.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(R.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, O.id, N.projectChatEpoch, lo]), I.useEffect(() => {
    const o = new Set(Ce.current.keys());
    l.setActivePendingMessageIds(o), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: o,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, N.project.id, N.projectLoadEpoch]);
  const Gs = Se.length > 0;
  I.useEffect(() => {
    l.setTeamLiveStatus([]);
    const o = e?.getTeamLiveStatus;
    if (!(!o || !Gs))
      return Yo(async (a) => {
        const p = l.getSnapshot().projectLoadEpoch, y = ds.current, b = await o({ projectId: O.id });
        if (a() && !b.stale && y === ds.current && l.isCurrentProject(O.id, p)) {
          l.setTeamLiveStatus(b.members);
          const k = new Set(b.members.filter((R) => R.state === "idle").map((R) => R.botId)), T = new Set(b.members.filter((R) => R.state === "working" && R.activeChatId).map((R) => R.activeChatId)), E = new Set(Ce.current.keys());
          l.setActivePendingMessageIds(E), l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: E,
            idleBotIds: k,
            activeWorkingChatIds: T
          });
        }
      }, 2e3);
  }, [e, l, O.id, N.projectChatEpoch, Gs, lo]), I.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const o = e.pollRoomReplies, a = Ce.current;
    let p = !1, y = !1, b, k = 1 / 0;
    const T = () => !p && l.isCurrentChatSession(O.id, N.projectChatEpoch), E = async (G, U, se = !1, X) => {
      if (!T() || X !== void 0 && st.current !== X)
        return;
      const { turnTag: ke, botName: ye } = G.target, ae = U.status === "working";
      if (U.interimText?.trim() && (G.interimText = U.interimText), U.status === "failed") {
        if (!se && !Hu.test(U.error ?? "") && ++G.failures < 3) return;
        G.blocked = !0;
      } else
        G.failures = 0, ae && (G.expiresAt = Math.min(G.maxWallClockAt, Date.now() + Ys));
      const Fe = U.activitySteps?.length ? U.activitySteps.map((he) => {
        if (he.kind !== "tool" || !he.detail) return he;
        const it = Mi(he.detail);
        return it ? { ...he, detail: it } : { ...he, detail: void 0 };
      }) : void 0, Re = Fe?.filter((he) => he.kind === "tool") ?? [], $t = Fe?.map((he) => he.kind === "tool" && he.state === "running").lastIndexOf(!0) ?? -1, ll = U.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : $t >= 0 ? `正在运行：${Fe?.[$t]?.label}（第 ${$t + 1} 步）` : `正在思考下一步…${Fe?.length ? `（已记录 ${Fe.length} 步）` : ""}`, Tt = `msg_orca_${ke}`, Vs = {
        recordHistory: !1,
        content: ae ? G.interimText : U.status === "done" ? U.replyText || `「${ye}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [G.interimText, `无法获取「${ye}」的回复：${U.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Fe ? { activitySteps: Fe } : {},
          ...U.intermediateMedia?.length ? { intermediateMedia: U.intermediateMedia } : {},
          ...U.needMeSnapshots?.length ? { needMeSnapshots: U.needMeSnapshots } : {},
          thinkingSummary: ae ? ll : U.thinkingSummary,
          agentStatusDetail: U.agentStatusDetail ?? (ae ? "thinking" : U.status),
          completedAtMs: ae ? void 0 : Date.now()
        },
        toolCalls: U.toolCalls.length ? U.toolCalls.map((he, it) => {
          const { name: gt, state: Is } = he, Lt = he, pi = Re[it]?.toolName === gt ? Re[it] : Re.find((hi) => hi.toolName === gt && !!hi.detail), Fo = Mi(
            Lt.argsPreview ?? Lt.args ?? Lt.input ?? Lt.detail ?? pi?.detail
          );
          return {
            callId: `${ke}_${it}`,
            toolName: gt,
            argsPreview: Fo,
            outputSummary: Is,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Is) ? "failed" : /done|success|complete|finish/i.test(Is) ? "succeeded" : ae ? "running" : "interrupted"
          };
        }) : void 0
      };
      if (U.status === "done") {
        const he = l.getCollaborationRoom().messages.find((Fo) => Fo.messageId === Tt), it = he ? void 0 : l.findConvergedCollaborationMessage(Tt, ke), gt = he ?? it, Is = it && !U.replyText?.trim() ? it.content : Vs.content ?? gt?.content, Lt = gt?.turnTrace ?? { turnId: ke, state: "done", toolCalls: [] };
        (!gt || !!he && !he?.turnTrace || await l.receiveChatActionReply({
          ...gt,
          messageId: Tt,
          content: Is ?? gt.content,
          turnTrace: {
            ...Lt,
            ...Vs.trace,
            turnId: ke,
            state: "done",
            toolCalls: Vs.toolCalls ?? Lt.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && T() && (X === void 0 || st.current === X) && a.delete(Tt);
      } else if (l.getCollaborationRoom().messages.some((he) => he.messageId === Tt))
        l.updateCollaborationMessageTurnState(Tt, ae ? "working" : "blocked", Vs);
      else {
        const he = l.findConvergedCollaborationMessage(Tt, ke);
        he && he.turnTrace?.state !== "working" && a.delete(Tt);
      }
    }, R = (G) => {
      if (!T() || y || ![...a.values()].some((se) => !se.blocked)) return;
      const U = Date.now() + G;
      U >= k || (clearTimeout(b), k = U, b = setTimeout(() => {
        k = 1 / 0, D();
      }, G));
    }, D = async () => {
      if (!(y || !T())) {
        y = !0;
        try {
          const G = [...a.values()].filter((se) => se.blocked ? !1 : Date.now() < se.expiresAt ? !0 : (E(se, { ...se.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), U = (se) => a.has(`msg_orca_${se.turnTag}`);
          for (let se = 0; se < G.length && T(); se += 5) {
            const X = G.slice(se, se + 5).filter(({ target: ae }) => U(ae));
            if (!X.length) continue;
            const ke = st.current, ye = await o.call(e, { targets: X.map(({ target: ae }) => ae) }).catch((ae) => ({
              ok: !1,
              error: ae instanceof Error ? ae.message : String(ae)
            }));
            if (!T() || st.current !== ke) return;
            for (const ae of X) {
              if (!U(ae.target) || st.current !== ke) continue;
              const Fe = ye.ok ? ye.replies.find((Re) => Re.requestId === ae.target.requestId && Re.botId === ae.target.botId) : void 0;
              await E(
                ae,
                Fe ?? {
                  ...ae.target,
                  status: "failed",
                  toolCalls: [],
                  error: ye.ok ? "Orca 未返回对应回执。" : ye.error
                },
                !ye.ok && "stale" in ye && ye.stale,
                ke
              );
            }
            if (ye.ok && T() && st.current === ke && (ye.relayStatus && Ns(ye.relayStatus), ye.relayedTargets?.length)) {
              const ae = Date.now(), Fe = [];
              for (const Re of ye.relayedTargets) {
                const $t = `msg_orca_${Re.turnTag}`;
                a.has($t) || (a.set($t, {
                  target: Re,
                  expiresAt: ae + Ys,
                  maxWallClockAt: ae + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Fe.push({
                  messageId: $t,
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
                    startedAtMs: ae,
                    ...Re.environment ? { orcaChatEnvironment: Re.environment } : {}
                  },
                  createdAtIso: new Date(ae).toISOString()
                }));
              }
              Fe.length > 0 && (l.appendCollaborationMessages(Fe, ve, !1), R(500));
            }
          }
        } finally {
          y = !1, R(1e3);
        }
      }
    };
    return Os.current = R, R(500), () => {
      p = !0, clearTimeout(b), Os.current = () => {
      };
    };
  }, [e, O.id, N.projectChatEpoch, l]);
  const [zs, Xt] = I.useState([]), [mr, Ks] = I.useState({}), gs = I.useRef(/* @__PURE__ */ new Map());
  I.useEffect(() => {
    Xt((o) => o.length === 0 ? o : []), Ks((o) => Object.keys(o).length === 0 ? o : {});
  }, [O.id, N.projectChatEpoch]), I.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    let o = !0;
    const a = O.id, p = N.projectChatEpoch, y = e.onLiveMcpEvent((b) => {
      if (!(!o || !l.isCurrentChatSession(a, p))) {
        if (!b.mediaPath || !e.resolveChatIntermediateMedia) {
          l.ingestLiveMcpEventToChatAndCursors(b);
          return;
        }
        e.resolveChatIntermediateMedia({
          mediaPathOrUri: b.mediaPath,
          caption: b.caption,
          kind: b.mediaKind,
          projectFilePath: ie
        }).then((k) => {
          if (!o || !l.isCurrentChatSession(a, p)) return;
          const T = {
            mediaId: `media_${b.eventId}`,
            kind: k.kind,
            sourceUriOrPath: k.sourceUriOrPath,
            ...k.authorized && k.playbackUrl ? { playbackUrl: k.playbackUrl } : {},
            displayName: k.displayName,
            ...k.mimeType ? { mimeType: k.mimeType } : {},
            ...b.caption ? { caption: b.caption } : {},
            ...k.sizeBytes !== void 0 ? { sizeBytes: k.sizeBytes } : {},
            authorized: k.authorized,
            createdAtIso: b.timestampIso
          };
          l.ingestLiveMcpEventToChatAndCursors(b, T);
        }).catch(() => {
          !o || !l.isCurrentChatSession(a, p) || l.ingestLiveMcpEventToChatAndCursors(b);
        });
      }
    });
    return () => {
      o = !1, y();
    };
  }, [e, l, ie, O.id, N.projectChatEpoch]), I.useEffect(() => {
    const o = e?.resolveChatIntermediateMedia;
    if (!o) return;
    let a = !0;
    const p = O.id, y = N.projectChatEpoch, b = l.getCollaborationRoom().messages;
    for (const k of b) {
      const T = [
        ...k.turnTrace?.intermediateMedia ?? [],
        ...k.turnTrace?.activitySteps?.flatMap((E) => E.mediaItems ?? []) ?? []
      ];
      for (const E of T) {
        if (E.authorized && E.playbackUrl || E.sourceUriOrPath.startsWith("ovs-offline://") || E.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const R = `${p}\0${ie ?? ""}\0${k.messageId}\0${E.sourceUriOrPath}`, D = gs.current.get(R);
        if (!(D === "pending" || D === "denied")) {
          if (D && typeof D == "object") {
            l.updateMessageIntermediateMedia(k.messageId, {
              ...E,
              authorized: !0,
              playbackUrl: D.playbackUrl,
              mimeType: D.mimeType ?? E.mimeType,
              sizeBytes: D.sizeBytes ?? E.sizeBytes
            });
            continue;
          }
          gs.current.set(R, "pending"), o({
            mediaPathOrUri: E.sourceUriOrPath,
            displayName: E.displayName,
            caption: E.caption,
            kind: E.kind,
            projectFilePath: ie
          }).then((G) => {
            !a || !l.isCurrentChatSession(p, y) || (G.ok && G.authorized && G.playbackUrl ? (gs.current.set(R, {
              playbackUrl: G.playbackUrl,
              mimeType: G.mimeType,
              sizeBytes: G.sizeBytes
            }), l.updateMessageIntermediateMedia(k.messageId, {
              ...E,
              authorized: !0,
              playbackUrl: G.playbackUrl,
              mimeType: G.mimeType ?? E.mimeType,
              sizeBytes: G.sizeBytes ?? E.sizeBytes
            })) : gs.current.set(R, "denied"));
          }).catch(() => {
            !a || !l.isCurrentChatSession(p, y) || gs.current.set(R, "denied");
          });
        }
      }
    }
    return () => {
      a = !1;
    };
  }, [
    e,
    l,
    N.project.collaborationRoom?.messages,
    ie,
    O.id,
    N.projectChatEpoch
  ]);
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
      Xt((b) => b.length === 0 ? b : []);
      return;
    }
    const a = O.id, p = N.projectChatEpoch, y = Se.map((b) => b.botId);
    return Yo(async (b) => {
      const k = await o({
        environmentId: Be,
        botIds: y,
        includeOrchestration: Vn
      }).catch(() => ({ ok: !1, items: [] }));
      !b() || !l.isCurrentChatSession(a, p) || !k.ok || Xt((T) => T.length === 0 && k.items.length === 0 || T.length === k.items.length && T.every((E, R) => {
        const D = k.items[R];
        return E.snapshotId === D.snapshotId && E.source === D.source && E.itemId === D.itemId && E.version === D.version && E.gateId === D.gateId && E.status === D.status && E.question === D.question && E.context === D.context && E.selectedSummary === D.selectedSummary && (E.options?.length ?? 0) === (D.options?.length ?? 0);
      }) ? T : [...k.items]);
    }, 3500);
  }, [
    e,
    l,
    O.id,
    N.projectChatEpoch,
    Gs,
    Se,
    Be,
    Vn
  ]);
  const gr = I.useCallback(
    async (o, a, p) => {
      const y = O.id, b = N.projectChatEpoch, k = o.snapshotId ?? `${o.source}:${o.itemId ?? o.gateId ?? o.approvalId ?? o.sessionId ?? o.question}`, T = () => Ks((G) => {
        if (!G[k]) return G;
        const U = { ...G };
        return delete U[k], U;
      });
      if (o.source === "orca_bot_item" && o.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const G = await e.resolveOrcaBotItemNeedsYou({
          environmentId: o.environmentId ?? Be,
          itemId: o.itemId,
          expectedVersion: o.version ?? 1,
          comment: a,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (!l.isCurrentChatSession(y, b)) return;
        if (G.ok) {
          T();
          const U = G.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(o, G.selectedSummary ?? a, U), Xt(
            (se) => se.filter((X) => X.itemId !== o.itemId)
          );
          return;
        }
        G.versionConflict && G.refreshedItem && Xt(
          (U) => U.map(
            (se) => se.itemId === o.itemId ? G.refreshedItem : se
          )
        ), Ks((U) => ({
          ...U,
          [k]: G.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const E = o.environmentId ?? Be;
      let R = null;
      if (o.source === "orca_gate" && o.gateId)
        R = {
          kind: "decision_gate",
          environmentId: E,
          gateId: o.gateId,
          resolution: a
        };
      else if (o.source === "orca_permission" && o.dispatchId && o.approvalId) {
        const G = /拒绝|deny|reject|取消/i.test(a);
        R = {
          kind: "worker_permission",
          environmentId: E,
          dispatchId: o.dispatchId,
          approvalId: o.approvalId,
          decision: G ? "deny" : "approve",
          reason: a
        };
      } else o.source === "orca_waiting_reply" && o.sessionId && (R = {
        kind: "chat_waiting_reply",
        environmentId: E,
        sessionId: o.sessionId,
        replyText: a
      });
      if (!R) return;
      const D = await e.resolveRuntimeApproval(R);
      l.isCurrentChatSession(y, b) && (D.ok ? (T(), l.resolveNativeNeedMeInProject(o, a, (/* @__PURE__ */ new Date()).toISOString()), Xt(
        (G) => G.filter(
          (U) => (U.snapshotId ?? `${U.source}:${U.itemId ?? U.gateId ?? U.approvalId ?? U.sessionId ?? U.question}`) !== k
        )
      )) : Ks((G) => ({
        ...G,
        [k]: D.messageZh || D.error || "确认提交失败"
      })));
    },
    [e, Be, l, O.id, N.projectChatEpoch]
  ), fr = I.useCallback(
    async (o, a) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = O.id, y = N.projectChatEpoch, b = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: a.sourceUriOrPath,
        displayName: a.displayName,
        caption: a.caption,
        kind: a.kind,
        projectFilePath: ie
      });
      l.isCurrentChatSession(p, y) && (b.ok && b.authorized && b.playbackUrl ? l.updateMessageIntermediateMedia(o, {
        ...a,
        authorized: !0,
        playbackUrl: b.playbackUrl,
        mimeType: b.mimeType ?? a.mimeType,
        sizeBytes: b.sizeBytes ?? a.sizeBytes
      }) : ce(b.error ?? "无法授权读取该本机媒体文件。"));
    },
    [e, l, ie]
  ), vr = I.useCallback(
    async (o) => {
      if (e?.importActionLocalMedia && !o.sourceUriOrPath.startsWith("ovs-offline://")) {
        if (!o.authorized && e.authorizeChatIntermediateMedia) {
          const p = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: o.sourceUriOrPath,
            displayName: o.displayName,
            caption: o.caption,
            kind: o.kind,
            projectFilePath: ie
          });
          if (!p.ok || !p.authorized) {
            ce(p.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
        }
        const a = await e.importActionLocalMedia(o.sourceUriOrPath);
        if (a.ok) {
          l.importMediaFiles([a.media]);
          return;
        }
        ce(a.error);
        return;
      }
      o.playbackUrl && (o.kind === "image" || o.kind === "video" || o.kind === "audio") && l.importMediaFiles([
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
    [e, l, ie]
  ), yr = I.useMemo(
    () => Yl({
      roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Oe?.runtimeReachable,
      linkedBotCount: Se.length
    }),
    [Se.length, Oe?.runtimeReachable]
  );
  I.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ie,
      activeProjectRevision: O.revision,
      carrier: t === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: De,
      linkedStudioBots: Se.map((o) => o.botId),
      permissionMode: O.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...Ot.map((o) => o.decisionId),
        ...zs.map((o) => o.snapshotId ?? o.itemId ?? o.gateId ?? "").filter(Boolean)
      ],
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ie,
    O.revision,
    t,
    De,
    Se,
    O.permissionMode,
    Ot
  ]);
  const jt = () => {
    if (e?.discoverStudioBots) {
      kt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ie
      }).then((o) => {
        Gt.current = o.groupBindingSignature;
        const a = Array.isArray(o?.discoveredBots) ? o.discoveredBots : [];
        Et(o), js(a), Rn(o?.probeDurationMs), l.syncDiscoveredStudioBots(a), $e(
          `已完成三信号探测（${Math.round(o?.probeDurationMs ?? 0)}ms）：已绑定 ${o?.linkedCount ?? 0}，可加入 ${o?.capableUnboundCount ?? 0}，无关已折叠 ${o?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        kt(!1);
      });
      return;
    }
    Do();
  }, No = (o) => {
    o.mcpInstallStatuses && ls((a) => {
      const p = new Set(a);
      for (const y of o.mcpInstallStatuses)
        y.status === "failed" ? p.add(y.botId) : p.delete(y.botId);
      return p;
    });
  }, br = async (o, a = "local") => {
    if (!ao.current.has(o)) {
      if (!e?.ensureBotVideoStudioMcp) {
        Zn(o, "bind", !0);
        return;
      }
      ao.current.add(o);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: o,
          environmentId: a
        });
        ls((y) => {
          const b = new Set(y);
          return p.ok && p.hasVideoStudioMcp ? b.delete(o) : b.add(o), b;
        }), Ke(p.ok ? "success" : "error"), $e(p.messageZh), p.ok && jt();
      } catch (p) {
        ls((y) => {
          const b = new Set(y);
          return b.add(o), b;
        }), Ke("error"), $e(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        ao.current.delete(o);
      }
    }
  }, Zn = (o, a, p) => {
    const b = ve.find((T) => T.botId === o)?.displayName ?? o, k = a === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: o,
        displayName: b,
        projectPath: ie,
        action: a,
        attachVideoStudioMcp: k
      }).then((T) => {
        It(null), Ke(T.ok ? "success" : "error"), $e(T.messageZh), a === "bind" && k && ls((E) => {
          const R = new Set(E);
          return T.mcpAttached ? R.delete(o) : R.add(o), R;
        }), T.ok && jt();
      }).catch((T) => {
        It(null), Ke("error"), $e(
          T instanceof Error && T.message ? T.message : "授权或绑定 Studio Bot 失败"
        ), a === "bind" && k && ls((E) => {
          const R = new Set(E);
          return R.add(o), R;
        });
      });
      return;
    }
    js(
      (T) => T.map((E) => {
        if (E.botId !== o) return E;
        const R = a === "bind", D = R && (E.signals.hasVideoStudioMcp || !!k);
        return {
          ...E,
          linkState: R ? D ? "linked_ready" : "needs_mcp_setup" : E.signals.hasVideoStudioMcp || E.signals.installedOvsSkills.length > 0 || E.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...E.signals,
            hasVideoStudioMcp: D,
            explicitProjectBinding: R
          }
        };
      })
    ), It(null), Ke("success"), $e(
      a === "bind" ? `已将「${b}」加入当前工程协作绑定。` : `已将「${b}」移出当前工程协作绑定。`
    );
  }, Wn = () => {
    const o = ve.filter(
      (k) => k.origin === "orca_real_bot"
    );
    if (o.length === 0) return [];
    const a = o.filter((k) => k.linkState !== "unrelated_hidden"), p = o.filter((k) => k.linkState === "unrelated_hidden"), y = (k) => ({
      botId: k.botId,
      displayName: k.displayName,
      agent: k.agent,
      specialtySummary: k.specialtySummary,
      hasVideoStudioMcp: k.signals.hasVideoStudioMcp,
      installedOvsSkills: [...k.signals.installedOvsSkills],
      soulCapabilityTag: k.signals.soulCapabilityTag,
      paused: k.paused,
      linkState: k.linkState,
      ...k.hostLabel !== void 0 ? { hostLabel: k.hostLabel } : {},
      ...k.isRemoteHost !== void 0 ? { isRemoteHost: k.isRemoteHost } : {},
      ...k.server !== void 0 ? { server: k.server } : {}
    }), b = [];
    return a.length > 0 && b.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Ct,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(y)
    }), p.length > 0 && b.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Ct,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(y)
    }), b;
  }, qn = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      gn(!0), tt(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Ct),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([o, a]) => {
        co(o), mn(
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
  }, Oo = (o) => {
    pa(o), tt(null), et(null), pn(!0), qn();
  }, Ir = (o) => {
    if (tt(null), e?.importOrcaGroupToProject) {
      Ht(!0), e.importOrcaGroupToProject({
        ...o,
        projectPath: ie
      }).then((R) => {
        No(R), _s(R), go(R.groupName), ut("success"), et(
          R.messageZh ?? `已成功接入并绑定团队「${R.groupName}」。`
        ), R.defaultResponderBotId && l.setDefaultResponderBotId(R.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: R.linkedBotIds
        }), jt();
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
    ], y = new Map(p.map((R) => [R.botId, R])), b = o.memberBotIds && o.memberBotIds.length > 0 ? o.memberBotIds.map((R) => y.get(R)).filter((R) => !!R) : a?.members ?? [];
    if (b.length === 0) {
      tt("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const k = b.find((R) => R.botId === o.defaultResponderBotId) ?? b[0], T = o.groupName ?? a?.name ?? "Orca 协作群", E = b.map((R) => R.displayName);
    go(T), k && l.setDefaultResponderBotId(k.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: b.map((R) => R.botId)
    }), _s({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Ct,
      groupName: T,
      linkedBotIds: b.map((R) => R.botId),
      defaultResponderBotId: k?.botId ?? null,
      memberStatuses: b.map((R, D) => ({
        roleKey: `group-member-${D + 1}`,
        requestedName: R.displayName,
        displayName: R.displayName,
        botId: R.botId,
        state: R.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: R.botId === k?.botId,
        hasVideoStudioMcp: R.hasVideoStudioMcp
      })),
      ...Ct === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: yi(
          T,
          E,
          ie
        )
      } : {},
      messageZh: `已接入团队「${T}」（共 ${b.length} 位成员：${E.join("、")}），默认负责人已设为「${k?.displayName ?? "默认负责人"}」。`
    }), ut("success"), et(
      `已接入团队「${T}」（共 ${b.length} 位成员：${E.join("、")}），默认负责人已设为「${k?.displayName ?? "默认负责人"}」。`
    );
  }, Qn = async (o) => {
    No(o), _s(o), co(o.modeUsed), go(o.groupName);
    const a = o.linkedBotIds.length, p = o.memberStatuses.length > 0 && a === o.memberStatuses.length;
    if (o.cardPoppedInOrca === !0 || p) {
      ho(!1), ut("success"), et(
        o.messageZh ?? `团队「${o.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), o.linkedBotIds.length > 0 && jt();
      return;
    }
    const y = o.botPromptText ?? o.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (y ? await Dt(y) : !1) ? (ho(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ut("info"), et(
      o.targetHintZh ?? o.messageZh ?? qs
    )) : (ut("warning"), et(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ut("info"), et(
      o.targetHintZh ?? o.messageZh ?? qs
    ))) : (ho(!0), ut("warning"), et(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), o.linkedBotIds.length > 0 && jt();
  }, Cr = (o) => {
    if (tt(null), e?.provisionTeamFromTemplate) {
      Ht(!0), e.provisionTeamFromTemplate({
        ...o,
        projectPath: ie
      }).then((D) => Qn(D)).catch((D) => {
        tt(
          D instanceof Error ? D.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ht(!1);
      });
      return;
    }
    const a = sd(o.templateId);
    if (!a) return;
    const p = o.selectedRoleKeys && o.selectedRoleKeys.length > 0 ? a.members.filter((D) => o.selectedRoleKeys.includes(D.roleKey)) : a.members, y = o.groupName?.trim() || a.defaultGroupName, b = p.map((D, G) => {
      const U = o.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName;
      return {
        roleKey: D.roleKey,
        requestedName: U,
        displayName: U,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: o.defaultLeadRoleKey ? D.roleKey === o.defaultLeadRoleKey : G === 0,
        hasVideoStudioMcp: !1
      };
    }), k = p.map((D, G) => ({
      name: o.memberNameOverrides?.[D.roleKey]?.trim() || D.defaultName,
      purpose: D.purposeOneLine,
      isDefaultLead: o.defaultLeadRoleKey ? D.roleKey === o.defaultLeadRoleKey : G === 0
    })), T = od({
      groupName: y,
      members: k,
      ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
    }), E = k.map(
      (D) => nd({
        name: D.name,
        purpose: D.purpose,
        ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
      })
    ), R = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: T,
      targetHintZh: qs,
      offerCommands: E,
      modeUsed: Ct,
      groupName: y,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: b,
      ...Ct === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: yi(
          y,
          b.map((D) => D.displayName),
          ie
        )
      } : {},
      messageZh: qs
    };
    Qn(R);
  }, Sr = (o) => {
    if (tt(null), e?.refreshTemplateProvisioningStatus) {
      Ht(!0), e.refreshTemplateProvisioningStatus({
        ...o,
        projectPath: ie
      }).then((a) => {
        No(a), _s(a), co(a.modeUsed);
        const p = a.memberStatuses.filter(
          (y) => y.state === "ready_linked"
        ).length;
        ut(p > 0 ? "success" : "info"), et(
          a.messageZh ?? `已刷新：当前已就绪 ${p} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && jt();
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
  }, kr = (o, a) => {
    const p = async (y) => {
      if (!y.ok) {
        It(y.botPromptText || null), Ke("error"), $e(y.messageZh);
        return;
      }
      if (y.cardPoppedInOrca === !0) {
        mo(!1), It(null), Ke("success"), $e(y.messageZh);
        return;
      }
      if (It(y.botPromptText), !await Dt(y.botPromptText)) {
        mo(!0), Ke("warning"), $e(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (mo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ke("warning"), $e(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${o}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ke("info"), $e(y.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: o, purpose: a }).then((y) => p(y)).catch((y) => {
        It(null), Ke("error"), $e(
          y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const y = ed({ name: o, purpose: a }), b = td(o);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: y,
        targetHintZh: b,
        messageZh: b
      });
    } catch (y) {
      It(null), Ke("error"), $e(
        y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Jn = (o) => {
    l.setDefaultResponderBotId(o, {
      roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Se.map((p) => p.botId)
    }), js(
      (p) => p.map((y) => ({ ...y, isDefaultLead: y.botId === o }))
    );
    const a = ve.find((p) => p.botId === o);
    oe(
      `已将「${a?.displayName ?? o}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, jo = async (o) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: ie ?? O.orcaConnection?.boundProjectPath ?? null,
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
      ...xt(De)
    ].flatMap(
      (y) => [y.botId, y.displayName, y.displayName.replace(/\s+/g, ""), y.alias, y.mentionHandle].filter((b) => !!b).map((b) => b.trim().replace(/^@/, "").toLowerCase())
    );
    return ad(o, p).length === 0;
  }, Yn = K === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", fs = async (o, a) => {
    if (Xn(a.content, a.explicitMentions)) {
      ce(Yn);
      return;
    }
    const p = Ce.current, y = () => Ce.current === p && l.isCurrentChatSession(O.id, N.projectChatEpoch);
    if (!y()) return;
    In(({ [o]: k, ...T }) => T);
    let b;
    try {
      const k = Date.now(), T = O.tracks.flatMap((D) => D.clips), E = a.rotateOnModelChange ?? wa, R = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: t,
        requireOrca: !0,
        ...Be && !a.environmentId ? { environmentId: Be } : {},
        ...Jt && !E && !a.preferredSessionId && mt ? {
          preferredSessionId: Jt,
          preferredSessionBotId: mt
        } : {},
        ...pt && !a.agentId ? { agentId: pt } : {},
        ..._t && !a.modelId ? { modelId: _t } : {},
        ...us && !a.effort ? { effort: us } : {},
        ...E ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: O.name.slice(0, 256),
          width: O.settings.width,
          height: O.settings.height,
          fps: O.settings.fps,
          clipCount: T.length,
          durationSec: T.reduce((D, G) => Math.max(
            D,
            rs(G.timelineStart) + rs(G.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Es ? void 0 : De ?? void 0,
          liveProject: O
        }
      });
      if (!y()) return;
      if (E && R?.ok && Vt(!1), R?.dispatchedTargets?.length) {
        const D = Date.now();
        ws((X) => {
          const ke = { ...X };
          for (const ye of R.dispatchedTargets)
            ye.botId && ye.chatId && (ke[ye.botId] = ye.chatId);
          return ke;
        }), l.appendCollaborationMessages(R.dispatchedTargets.map((X) => ({
          messageId: `msg_orca_${X.turnTag}`,
          senderType: "bot",
          senderId: X.botId,
          senderName: X.botName,
          content: `已发送给「${X.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [X.botId],
          sourceCarrier: t,
          turnTrace: {
            turnId: X.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: X.chatId,
            startedAtMs: k,
            orcaChatEnvironment: X.environment
          },
          createdAtIso: new Date(k).toISOString()
        })), ve, !1);
        const G = l.getCollaborationRoom().messages, U = [];
        let se = !1;
        for (const X of R.dispatchedTargets) {
          const ke = `msg_orca_${X.turnTag}`;
          if (G.some(
            (ae) => ae.messageId === ke && ae.turnTrace?.state === "working"
          ))
            p.set(ke, {
              target: X,
              expiresAt: D + Ys,
              maxWallClockAt: D + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), se = !0;
          else {
            const ae = l.findConvergedCollaborationMessage(ke, X.turnTag);
            ae && U.push(ae);
          }
        }
        se && (l.setActivePendingMessageIds(new Set(Ce.current.keys())), Os.current(500));
        for (const X of U)
          if (await ji(l, X, e, Yt), !y()) return;
      }
      R?.failedTargets?.length ? b = {
        error: R.error || R.messageZh,
        errorCode: R.errorCode,
        recoverableActions: R.recoverableActions,
        botIds: R.failedTargets.map(({ botId: D }) => D)
      } : !R?.ok || !R.messageId ? b = {
        error: R?.error ?? R?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: R?.errorCode,
        recoverableActions: R?.recoverableActions
      } : R.dispatchedTargets?.length || (b = { messageId: R.messageId });
    } catch (k) {
      b = { error: k instanceof Error ? k.message : String(k), botIds: a.explicitMentions };
    }
    if (b && y()) {
      const k = b;
      In((T) => ({ ...T, [o]: k }));
    }
  }, Pr = async () => {
    st.current += 1;
    const o = st.current;
    for (const [a] of Ce.current)
      l.updateCollaborationMessageTurnState(a, "interrupted", {
        recordHistory: !1
      });
    if (Ce.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Ns(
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
        ...So?.activeChainId ? { rootUserMessageId: So.activeChainId } : {}
      }).catch(() => {
      });
      a?.relayStatus && st.current === o && l.isCurrentChatSession(O.id, N.projectChatEpoch) && Ns(a.relayStatus);
    }
    oe("已停止团队协作，后续接力已取消。");
  }, ei = I.useRef(/* @__PURE__ */ new Set()), ti = O.name && O.name.trim() && O.name.trim() !== "未命名工程" ? O.name.trim().toLowerCase().slice(0, 48) : "commercial-video", vs = async (o) => {
    ce(null);
    const a = on(o.content);
    if (a === "/handoff-orca") {
      await jo();
      return;
    }
    if (Xn(o.content)) {
      ce(Yn);
      return;
    }
    const p = `${O.id}:${N.projectChatEpoch}`, y = O.tracks.every((E) => E.clips.length === 0), b = Eo.messages.length > 0;
    let k = o.content;
    if (!to(a) && y && !b && !ei.current.has(p) && (ei.current.add(p), e?.manageAestheticSim))
      try {
        const E = await e.manageAestheticSim({
          action: "query",
          scopeTag: ti,
          limit: 5
        });
        if (!l.isCurrentChatSession(O.id, N.projectChatEpoch))
          return;
        if (E.ok && E.rules.length > 0) {
          const R = Sd(E.rules);
          R && !k.includes("[OVS-Aesthetic-SIM]") && (k = `${R}

${k}`);
        }
      } catch {
      }
    if (!to(a) && Se.length > 0) {
      const E = `msg_u_${crypto.randomUUID()}`;
      l.appendCollaborationMessages([{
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
      }], ve, !1), await fs(E, { ...o, content: k });
      return;
    }
    const T = l.dispatchCollaborationRoomTurn(
      {
        content: o.content,
        attachments: o.attachments,
        sourceCarrier: t
      },
      xt(De)
    );
    if (!T.ok) {
      ce(T.messageZh);
      return;
    }
    to(a) && oe(T.summaryZh), T.linkedPatchId && ht(T.linkedPatchId);
  }, Do = () => {
    if (!e?.probeOrcaHost) {
      Et(en);
      return;
    }
    kt(!0), e.probeOrcaHost().then((o) => {
      Et(o), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: o.runtimeReachable
      });
    }).finally(() => {
      kt(!1);
    });
  }, si = () => {
    e?.openOrcaApp && e.openOrcaApp().then((o) => {
      o.ok && Do();
    });
  }, $o = async () => {
    const o = ie ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Ce.current.keys()));
      const a = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        a,
        o
      );
      if (p.ok && p.filePath) {
        const y = p.filePath !== Te.current, b = y ? ++V.current : V.current;
        return y && (ee(null), te(!1)), Te.current = p.filePath, St(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Nt(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((k) => {
          b !== V.current || Te.current !== p.filePath || l.setGitHubBinding(k);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return o;
  }, Tr = async () => {
    qt(!0), je(null);
    try {
      const o = await $o();
      if (!o)
        return je(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = o.split(/[/\\]/).pop() ?? o;
      return je(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), o;
    } catch (o) {
      return je(is(o)), null;
    } finally {
      qt(!1);
    }
  }, Lo = () => {
    e?.openProjectFile && e.openProjectFile().then((o) => {
      if (!o) return;
      const a = ++V.current;
      Le(!1), qe(void 0), ee(null), te(!1), je(null), l.applyExternalProjectDocument(o.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: o.filePath, liveSyncPhase: "watching" }), Te.current = o.filePath, St(o.filePath), Nt(`已打开：${o.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(o.filePath).then((p) => {
        a !== V.current || Te.current !== o.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, Mr = () => {
    e?.listLocalProjects && ($(!0), e.listLocalProjects().then((o) => Rs(o)).catch(() => {
    }).finally(() => $(!1)));
  }, Rr = (o) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(o).then((a) => {
      if (!a) return;
      const p = ++V.current;
      Le(!1), qe(void 0), We(!1), ee(null), te(!1), je(null), l.applyExternalProjectDocument(a.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), Te.current = a.filePath, St(a.filePath), Nt(`已打开：${a.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((y) => {
        p !== V.current || Te.current !== a.filePath || l.setGitHubBinding(y);
      }).catch(() => {
      });
    });
  }, oi = () => {
    e?.newProject && e.newProject().then((o) => {
      V.current += 1, Le(!1), qe(void 0), nt({ scopeKey: Pe.current, urls: {} }), We(!1), oe(null), ce(null), ee(null), te(!1), je(null), Te.current = o.orcaConnection?.boundProjectPath ?? null, St(o.orcaConnection?.boundProjectPath ?? null), Nt("已新建工程"), l.applyExternalProjectDocument(o);
    }).catch((o) => {
      Nt(o instanceof Error ? o.message : String(o));
    });
  }, xr = () => {
    !e?.importProjectAsTimelineDialog || Ye || (lt(!0), e.importProjectAsTimelineDialog().then((o) => {
      if (!o) return;
      Le(!1), qe(void 0), l.importProjectAsTimeline(o.project) && oe(`已将「${o.project.name}」导入为新时间轴。`);
    }).catch((o) => {
      ce(o instanceof Error ? o.message : "导入工程时间轴失败。");
    }).finally(() => {
      lt(!1);
    }));
  }, ni = () => {
    const o = l.getSnapshot().project, a = tn(o), p = bt(o);
    return a.find((y) => y.id === p)?.name ?? "主时间轴";
  }, Yt = async () => {
    if (!_e || !e?.createGitCheckpoint) return;
    const o = Te.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!o || e.isAutomaticLiveProjectPath?.(o)))
      try {
        const a = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(a, o, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: o,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${ni()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), Ee && ys();
      } catch {
      }
  }, ys = () => {
    const o = ++V.current, a = Te.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null, y = () => {
      const b = Te.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return o === V.current && b === p;
    };
    if (p && e?.inspectGitHubBinding && e.inspectGitHubBinding(p).then((b) => {
      y() && l.setGitHubBinding(b);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const b = ++re.current;
      J(!0), e.listGitHubAccountRepos().then((k) => {
        b === re.current && Z(k);
      }).catch((k) => {
        if (b !== re.current) return;
        const T = k instanceof Error ? k.message : String(k ?? ""), E = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(T);
        Z({
          ok: !1,
          status: E ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: E ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        b === re.current && J(!1);
      });
    }
    p && e?.listGitVersionHistory ? (te(!0), e.listGitVersionHistory({ projectFilePath: p, limit: 20 }).then((b) => {
      y() && ee(b);
    }).catch(() => {
    }).finally(() => {
      o === V.current && te(!1);
    })) : te(!1);
  }, _r = (o) => {
    const a = Te.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null;
    !p || !e?.rollbackGitVersion || (qt(!0), je(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: o }).then((y) => {
      y.ok && y.restoredProject ? (Le(!1), qe(void 0), l.applyExternalProjectDocument(y.restoredProject), y.binding && l.setGitHubBinding(y.binding), je(y.message), ys()) : (y.binding && l.setGitHubBinding(y.binding), je(is(y.message, y.code)));
    }).catch((y) => {
      je(is(y));
    }).finally(() => {
      qt(!1);
    }));
  }, Uo = (o = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Ce.current.keys()));
    const a = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(a, ie, o).then((p) => {
      if (p.ok && p.filePath) {
        const y = Te.current ?? ie, b = p.filePath !== y;
        b && (V.current += 1, Te.current = p.filePath, ee(null), te(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), St(p.filePath), Nt(`已保存：${p.filePath.split(/[/\\]/).pop()}`), b && ys();
      }
    });
  }, Br = (o) => {
    jn(!0), ce(null), l.runFourBotDemoPipeline({ templateId: o }).then((a) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), y = {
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
      l.appendCollaborationMessages([y], ve), oe(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && ht(a.patchIds[0]);
    }).finally(() => {
      jn(!1);
    });
  }, Ar = (o, a) => {
    qt(!0), je(null), Fu({
      action: o,
      options: a,
      store: l,
      hostAdapter: e,
      boundProjectPath: ie,
      bindProject: $o
    }).then((p) => {
      je(p.statusMessage), ys();
    }).catch((p) => {
      je(is(p));
    }).finally(() => {
      qt(!1);
    });
  }, ii = (o) => {
    ce(null), Yt().then(() => {
      const a = l.acceptBotPatch(o);
      if (!a.ok) {
        ce(a.error ?? "采纳提案失败");
        return;
      }
      At === o && ht(null), oe("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, bs = async (o, a, p) => {
    if (!dt.current.has(o.decisionId)) {
      if (ce(null), o.providerBudgetRequest) {
        const y = o.providerBudgetRequest;
        if (a.actionType === "cancel") {
          const b = e?.rejectUniversalProviderBudget;
          dt.current.add(o.decisionId), xs(new Set(dt.current));
          try {
            b && await Promise.resolve(b({ decisionId: o.decisionId })).catch(
              () => {
              }
            );
          } finally {
            dt.current.delete(o.decisionId), xs(new Set(dt.current)), l.removePendingNeedsMeCard(o.decisionId), oe(
              K === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (a.actionType === "approve_plan" || a.actionType === "raise_cap") {
          const b = a.payload?.maxBudgetCeilingUsd, k = typeof b == "number" && Number.isFinite(b) && b > 0 ? b : y.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ce(
              K === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          dt.current.add(o.decisionId), xs(new Set(dt.current));
          try {
            const T = await e.approveUniversalProviderBudget({
              projectId: y.projectId,
              providerId: y.providerId,
              modelId: y.modelId,
              inputSha256: y.inputSha256,
              maxBudgetCeilingUsd: k,
              decisionId: o.decisionId
            });
            if (!T.ok) {
              ce(T.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(o.decisionId), oe(
              K === "zh-CN" ? `已授权 ${y.modelId} 单次上限 $${T.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${y.modelId} up to $${T.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const E = Se.find((D) => D.botId === De) ?? Se[0], R = Es && E ? `@${E.displayName} ` : "";
            vs({
              content: `${R}已批准 ${y.modelId} 单次预算上限 $${T.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${T.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (T) {
            ce(
              T instanceof Error ? T.message : K === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            dt.current.delete(o.decisionId), xs(new Set(dt.current));
          }
          return;
        }
        return;
      }
      if (a.actionType === "apply_conflict_candidate" && o.conflictId) {
        const y = typeof a.payload?.candidateId == "string" ? a.payload.candidateId : void 0, b = l.resolveConflict({
          conflictId: o.conflictId,
          executionMode: "manual_apply",
          expectedRevision: l.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: y
        });
        b.ok ? (wt(null), oe(
          `已采纳冲突方案（${b.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ce(b.messageZh);
        return;
      }
      if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
        const y = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
        if (y) {
          if (a.actionType === "cancel")
            l.rejectTimelineEditProposal(y), oe("已取消本次时间线提案，原镜头保持不变。");
          else if (a.actionType === "approve_plan") {
            await Yt();
            const k = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: o.decisionId
            });
            k.ok ? oe("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(k.messageZh);
          } else {
            await Yt();
            const k = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            k.ok ? oe("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(k.messageZh);
          }
          return;
        }
        const b = l.getSnapshot().activeExecutionPlan;
        if (b && (!o.planId || b.planId === o.planId)) {
          const k = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, T = l.approveExecutionPlan({
            plan: b,
            action: a.actionType,
            ...p ? { stepOverrides: p } : {},
            ...k !== void 0 ? { raisedRunCostCapUsd: k } : {}
          });
          if (!T.ok) {
            ce(T.messageZh);
            return;
          }
          if (T.cancelled) {
            oe(T.messageZh);
            return;
          }
          rr();
          return;
        }
        if (a.payload?.redoBots) {
          l.dismissNeedsMeCard(o.decisionId), oe("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(o.decisionId), oe("已按你的选择处理待决策项。");
      }
    }
  }, ai = (o, a) => {
    const p = a.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const b = o.options.find((k) => k.actionType === "downgrade_local");
      if (b) {
        bs(o, b);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const b = o.options.find((k) => k.actionType === "cancel");
      if (b) {
        bs(o, b);
        return;
      }
    }
    const y = o.options.find((b) => b.recommended) ?? o.options[0];
    y && (bs(o, y), oe(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, ri = (o) => {
    const a = l.rollbackConflictResolution({
      auditId: o,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      ce(a.messageZh);
      return;
    }
    ce(null), oe(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, wr = async (o, a) => {
    let p = a?.overlayAssets;
    if (o === "local-render" && !p && e?.captureOverlayAssets) {
      const b = l.getSnapshot().project, k = l.exportProvider.createDefaultLocalRenderSpec(b, a?.localRender);
      p = await e.captureOverlayAssets(b, k, {
        outputDir: a?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    l.planExport(o, { ...a, overlayAssets: p });
    const y = l.getSnapshot().lastExportPreview;
    if (e && y) {
      const b = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: o === "local-render" ? `${y.fileName}.txt` : y.fileName,
        mimeType: y.mimeType,
        ...b ? { bytes: b.encode(y.content) } : {}
      });
    }
  }, Dt = async (o) => {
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
  }, Er = I.useCallback((o) => l.renameProject(o), [l]), Nr = I.useCallback(() => {
    Ge(!1), Ze(!1), Ie(!1), we((o) => !o);
  }, []), Or = I.useCallback(() => {
    Ge(!1), Ze(!1), Ie(!1), xe((o) => !o);
  }, []), jr = Y(() => {
    we(!1), xe(!1), Ge(!1), Ze(!1), Ie((o) => {
      const a = !o;
      return a && Mr(), a;
    });
  }), ci = I.useCallback(() => We((o) => !o), []), Dr = I.useCallback(() => {
    Ge(!1), Ie(!1), Ze((o) => !o);
  }, []), $r = I.useCallback(() => {
    xn("otio"), Po(!0);
  }, []), Lr = I.useCallback(
    () => de((o) => o === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Ur = I.useCallback(() => {
    we(!1), xe(!1), Ze(!1), Ie(!1), Ge((o) => !o);
  }, []), Fr = I.useCallback((o) => l.canUndoChatActions(o), [l]), Hr = I.useCallback((o) => {
    l.undoChatActions(o);
  }, [l]), Gr = Y((o) => {
    Yt().then(
      () => l.adoptChatActions(o, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), zr = Y((o, a, p) => {
    l.confirmChatMedia(
      o,
      a,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Kr = Y((o, a) => {
    l.confirmAllChatMedia(
      o,
      a,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Vr = I.useCallback((o) => {
    _a(o), zt(null), Kt(null);
  }, []), Zr = Y((o) => {
    Io(o), zt(null), Kt(null), Jt && Vt(!0);
  }), Wr = Y((o, a) => {
    zt(o), a && Kt(a), Jt && Vt(!0);
  }), qr = Y((o) => {
    Kt(o), Jt && Vt(!0);
  }), Qr = Y(() => {
    const o = De ?? Se[0]?.botId;
    !o || !e?.listMemberSessions || (kn(!0), e.listMemberSessions({ environmentId: Be, memberId: o }).then((a) => As(a)).catch(() => As([])).finally(() => kn(!1)));
  }), Jr = Y((o) => {
    mt && ws((a) => ({
      ...a,
      [mt]: o
    })), Vt(!1);
  }), Xr = Y(() => {
    const o = mt;
    !o || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Be,
      memberId: o,
      ...pt ? { agentId: pt } : {},
      ..._t ? { modelId: _t } : {},
      ...us ? { effort: us } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((a) => {
      a.ok ? (ws((p) => ({
        ...p,
        [o]: a.session.sessionId
      })), As((p) => [a.session, ...p]), Vt(!1), oe(`已为成员开启新对话：${a.session.title}`)) : ce(a.error);
    });
  }), Yr = Y((o, a) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Be,
      sessionId: o,
      title: a
    }).then((p) => {
      p.ok && As(
        (y) => y.map((b) => b.sessionId === o ? { ...b, title: p.title } : b)
      );
    });
  }), ec = I.useCallback((o) => ja(o), []), tc = Y((o) => {
    vs({ ...o, deliveryMode: "steer_now" });
  }), sc = Y(async (o) => {
    if (!e?.resolveRuntimeApproval) return;
    const a = await e.resolveRuntimeApproval(o);
    return oe(a.messageZh), a;
  }), oc = Y((o, a) => {
    const p = fo[o.messageId], y = p && "error" in p ? p.botIds : void 0;
    if (a.kind === "cold_launch")
      ws((b) => {
        const k = { ...b };
        for (const T of y ?? (mt ? [mt] : []))
          delete k[T];
        return k;
      }), fs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: y,
        rotateOnModelChange: !0
      });
    else if (a.kind === "switch_fallback_model") {
      const b = bo.find((T) => T.modelId !== _t) ?? bo[0], k = vo.find((T) => T.agentId !== pt) ?? vo[0];
      b && zt(b.modelId), k && Io(k.agentId), fs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: y,
        agentId: a.agentId ?? k?.agentId,
        modelId: a.modelId ?? b?.modelId,
        rotateOnModelChange: !0
      });
    } else
      fs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: y
      });
  }), nc = Y((o, a) => {
    Tn(o ?? De ?? null), Pn(a ?? "soul"), Co(!0);
  }), ic = Y(Jn), ac = I.useCallback(() => io(!0), []), rc = Y(() => Oo("import-group")), cc = Y(() => Oo("create-template")), lc = Y(jo), dc = I.useCallback(
    (o) => !!Ce.current.get(o)?.blocked,
    []
  ), uc = Y((o) => {
    const a = Ce.current.get(o);
    if (!a?.blocked) return;
    a.blocked = !1, a.failures = 0;
    const p = Date.now();
    a.expiresAt = p + Ys, a.maxWallClockAt = Math.max(a.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(o, "working", {
      recordHistory: !1,
      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Os.current(0);
  }), pc = Y((o) => {
    const a = fo[o.messageId];
    a && "error" in a && fs(o.messageId, {
      content: o.content,
      attachments: o.attachments,
      explicitMentions: a.botIds
    });
  }), hc = Y(vs), mc = I.useCallback((o) => {
    const a = Ce.current.delete(o);
    l.setActivePendingMessageIds(new Set(Ce.current.keys())), l.updateCollaborationMessageTurnState(o, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), oe(
      a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), gc = I.useCallback((o) => {
    Fa((a) => [...a, o]), oe(`已加入追问队列：${o}`);
  }, []), fc = Y(Br), vc = Y((o) => {
    vs({ content: o });
  }), yc = Y(
    async ({ videoPath: o, contactSheetPngPath: a }) => !o || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: o,
      ...a ? { outputPngPath: a } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), bc = Y(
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
    xn("local-render"), Po(!0);
  }, []), Cc = Y(ii), Sc = I.useCallback((o) => {
    l.retryBotPatch(o);
  }, [l]), kc = Y((o) => {
    l.rejectBotPatch(o), At === o && ht(null);
  }), Pc = Y((o) => {
    wt(null), ot && At === o ? We(!1) : (ht(o), We(!0));
  }), Tc = I.useCallback((o, a) => {
    l.promoteTake(o, a);
  }, [l]), Mc = Y((o) => {
    l.setExecutionPermissionMode(o, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), oe({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[o]);
  }), Rc = Y((o, a) => {
    const p = O.budgetGuard?.cycleCostCapUsd ?? 20, y = Math.max(p, a);
    l.updateBudgetGuard({
      runCostCapUsd: o,
      projectCostCapUsd: a,
      cycleCostCapUsd: y
    }), oe(
      `已更新预算护栏：单次上限 $${o.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${y.toFixed(2)}。`
    );
  }), xc = I.useCallback(() => {
    ce(null);
    const o = l.runDemoCostApprovalScenario();
    oe(
      `已完成增量内容指纹对比（${o.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${o.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), _c = I.useCallback(() => {
    ce(null);
    const o = l.runDemoMultiBotConflictScenario();
    oe(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${o.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), Bc = I.useCallback(() => {
    ce(null), l.runDemoBudgetCapCircuitBreakerScenario().then((o) => {
      o && oe(o.messageZh);
    });
  }, [l]), Ac = Y(bs), wc = Y(ai), Ec = Y((o, a) => {
    ot && ps?.candidateId === o ? (We(!1), wt(null)) : (ht(null), wt({ candidateId: o, patch: a }), We(!0));
  }), Nc = I.useCallback((o) => {
    l.updateAutoApprovePolicy({
      mode: o ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: o ? ["director-bot"] : []
    });
  }, [l]), Oc = Y(ri), jc = I.useCallback(() => Ds(!0), []), Dc = Y(() => {
    Pr();
  }), $c = I.useCallback(() => {
    ce(null);
    const o = l.previewShotModelRouting(!0);
    za(o);
    const a = o.filter(
      (y) => y.chosenChannel === "local_motion_graphic_ae"
    ).length, p = o.reduce(
      (y, b) => y + b.estimatedCostUsd,
      0
    );
    oe(
      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${o.length - a} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${o.some((y) => y.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), Lc = Y((o) => {
    Fn(o);
  }), li = Y(Lo), Uc = I.useCallback(() => {
    A.restoreExpandedZone(), Ae(!0), j((o) => o + 1);
  }, [A.restoreExpandedZone]), Fc = I.useCallback(() => Le((o) => !o), []), di = I.useCallback(() => l.undo(), [l]), ui = I.useCallback(() => l.redo(), [l]), Hc = I.useCallback(() => {
    Va((o) => {
      const a = !o;
      return a && l.flushBotChoreography(), a;
    });
  }, [l]), Gc = I.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), zc = Y(() => {
    Fn();
  }), Kc = I.useCallback((o) => l.selectClip(o), [l]), Vc = I.useCallback((o) => l.scrubPlayhead(o), [l]), Zc = I.useCallback((o) => l.splitClipAtPlayhead(o), [l]), Wc = I.useCallback((o, a) => l.splitClipAtFrame(o, a), [l]), qc = I.useCallback(
    (o, a, p) => l.moveClip(o, a, p),
    [l]
  ), Qc = I.useCallback(
    (o, a, p) => l.trimClip(o, a, p),
    [l]
  ), Jc = I.useCallback((o) => l.rippleDeleteClip(o), [l]), Xc = I.useCallback((o) => l.closeTrackGaps(o), [l]), Yc = I.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), el = I.useCallback((o) => l.toggleTrackSolo(o), [l]), tl = I.useCallback((o) => l.toggleTrackMute(o), [l]), sl = I.useCallback((o) => l.toggleTrackLock(o), [l]), ol = I.useCallback(() => {
    l.addVideoTrack();
  }, [l]), nl = I.useCallback(() => {
    l.addAudioTrack();
  }, [l]), il = I.useCallback(
    (o, a) => {
      l.insertMediaClip(o, a);
    },
    [l]
  ), al = I.useCallback(
    (o, a, p) => {
      l.upsertSubtitleCue(o, a, p);
    },
    [l]
  ), rl = I.useCallback(() => l.beginHumanTimelineTransaction(), [l]), cl = I.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]);
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: W,
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: A.layoutStyle,
      "data-theme": me,
      "data-locale": K,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": t,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(A.isResizing),
      "data-expanded-zone": A.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ fe.jsx(
          ru,
          {
            projectName: O.name,
            locale: K,
            carrierMode: t,
            linkedGroupLabel: vn ?? (Se.length > 0 ? `Orca 协作群 · ${Se.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: hr?.displayName ?? null,
            splitCompareOpen: ot,
            pluginProposalsOpen: Ne,
            orcaConnection: O.orcaConnection,
            orcaHostProbe: Oe,
            activeBotCount: pr,
            pendingProposalCount: hs.length,
            pendingNeedsMeCount: Ot.length,
            githubBinding: O.githubBinding,
            orcaPopoverOpen: q,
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
        !L.embedBotChat && /* @__PURE__ */ fe.jsx(
          ud,
          {
            open: Ne,
            locale: K,
            pendingPatches: hs,
            pendingNeedsMeCards: Ot,
            activeExecutionPlan: N.activeExecutionPlan,
            conflictSessions: Gn,
            autoApprovePolicy: O.autoApprovePolicy,
            conflictAuditLog: zn,
            rolledBackAuditIds: O.rolledBackAuditIds ?? [],
            activeComparePatchId: ot ? wo?.patchId ?? null : null,
            activeCompareCandidateId: ot ? ps?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: fn,
            onClose: () => Ze(!1),
            onAcceptPatch: ii,
            onRejectPatch: (o) => {
              l.rejectBotPatch(o), At === o && ht(null);
            },
            onToggleComparePatch: (o) => {
              wt(null), ot && At === o ? We(!1) : (ht(o), We(!0));
            },
            onSelectNeedsMeOption: bs,
            onFreeformNeedsMeReply: ai,
            onToggleSplitCompareCandidate: (o, a) => {
              ot && ps?.candidateId === o ? (We(!1), wt(null)) : (ht(null), wt({ candidateId: o, patch: a }), We(!0));
            },
            onToggleAutoApprovePolicy: (o) => {
              l.updateAutoApprovePolicy({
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
            open: q,
            locale: K,
            projectName: O.name,
            orcaHostProbe: Oe,
            orcaConnection: O.orcaConnection,
            orcaGroupTitle: yn,
            discoveredBots: ve,
            boundProjectPath: ie,
            probing: Dn,
            onClose: () => we(!1),
            onRecheckHost: Do,
            onOpenOrcaApp: jo,
            onImportTeam: () => {
              we(!1), Oo("import-group");
            },
            onBindAndWatchProject: $o,
            onCopyText: Dt
          }
        ),
        /* @__PURE__ */ fe.jsx(
          hd,
          {
            open: ze,
            locale: K,
            boundProjectPath: ie,
            projects: cs,
            loading: P,
            statusMessage: $n,
            onClose: () => Ie(!1),
            onOpenNativeDialog: e?.openProjectFile ? Lo : void 0,
            onNewProject: e?.newProject ? oi : void 0,
            onSaveProject: e?.saveProjectFile ? () => Uo() : void 0,
            onOpenKnownProject: Rr
          }
        ),
        /* @__PURE__ */ fe.jsx(
          md,
          {
            open: Ee,
            locale: K,
            githubBinding: O.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ie) ? null : ie,
            projectId: O.id,
            projectName: O.name,
            activeTimelineName: ni(),
            accountContext: z,
            accountLoading: Q,
            versionHistory: pe,
            historyLoading: ge,
            autoCheckpointEnabled: _e,
            busy: or,
            statusMessage: nr,
            onClose: () => xe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Tr : void 0,
            onRefreshContext: ys,
            onCopyText: Dt,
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
            locale: K,
            revision: O.revision,
            invariantsValid: N.invariants.valid,
            boundProjectPath: ie,
            diagnostics: tr,
            statusNote: $n,
            onClose: () => Ge(!1),
            onOpenProjectFile: e?.openProjectFile ? Lo : void 0,
            onNewProject: e?.newProject ? oi : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Uo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Uo(!0) : void 0,
            onOpenModelSettings: () => Ds(!0)
          }
        ),
        /* @__PURE__ */ fe.jsxs(
          "div",
          {
            className: `aio-main-stage ${L.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              L.embedBotChat && /* @__PURE__ */ fe.jsx(
                cu,
                {
                  canUndoChatActions: Fr,
                  onUndoChatActions: Hr,
                  onAdoptChatActions: Gr,
                  onConfirmChatMedia: zr,
                  onConfirmAllChatMedia: Kr,
                  teamLiveStatus: N.teamLiveStatus,
                  locale: K,
                  demoBusy: Xa,
                  demoStatusMessage: Ya,
                  pendingPatches: hs,
                  takeProposals: lr,
                  activeComparePatchId: ot ? wo?.patchId ?? null : null,
                  activeCompareCandidateId: ot ? ps?.candidateId ?? null : null,
                  guardrailMessage: er,
                  permissionMode: O.permissionMode,
                  budgetGuard: O.budgetGuard,
                  costLedger: O.costLedger ?? Ft,
                  vaultRecords: qa,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? _o : void 0,
                  activeExecutionPlan: N.activeExecutionPlan,
                  pendingNeedsMeCards: Ot,
                  conflictSessions: Gn,
                  autoApprovePolicy: O.autoApprovePolicy,
                  conflictAuditLog: zn,
                  rolledBackAuditIds: cr,
                  roomTitle: vn,
                  orcaGroupTitle: yn,
                  roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Oe?.runtimeReachable,
                  discoveredBots: ve,
                  defaultResponderBotId: De,
                  roomMessages: Eo.messages,
                  harnessManifest: yr,
                  continueInOrcaNote: Ta,
                  orcaDispatchFeedback: fo,
                  projectName: O.name,
                  environments: Ra,
                  activeEnvironmentId: Be,
                  onSelectEnvironment: Vr,
                  installedEngines: vo,
                  loadingEngines: Ba,
                  engineModels: bo,
                  loadingModels: Aa,
                  selectedAgentId: pt,
                  selectedModelId: _t,
                  selectedEffort: us,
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
                  nativeFollowUp: Se.length > 0 && !!e?.sendRoomMessage,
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
                  onRetryPatch: Sc,
                  onRejectPatch: kc,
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
                  virtualGroupRelayStatus: So,
                  onStopTeamCollaboration: Dc,
                  onTriggerShotRoutingPreview: $c,
                  nativeNeedMeSnapshots: zs,
                  nativeNeedMeErrors: mr,
                  onResolveNativeNeedMe: gr,
                  onAuthorizeIntermediateMedia: fr,
                  onAddIntermediateMediaToTimeline: vr
                }
              ),
              L.embedBotChat && A.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                Wo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: K === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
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
                  locale: K,
                  embedBotChat: L.embedBotChat,
                  project: O,
                  activeClip: ir,
                  auditioning: !!Bo,
                  activeGraph: Un,
                  playbackUrls: Mo,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: Ja,
                  previewProxyStatusByUri: Qa,
                  projectFilePath: ie,
                  luts: O.luts,
                  playhead: O.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: $s,
                  canUndo: N.canUndo,
                  canRedo: N.canRedo,
                  cursorsHidden: Bt,
                  splitCompareOpen: ot,
                  splitPositionPct: Za,
                  comparePatch: wo,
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
              ne && A.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                Wo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: K === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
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
                      clip: Pt,
                      focusPrompt: Me,
                      queueAvailable: !!e?.falRunQueue,
                      ready: To,
                      quote: e?.falQuote,
                      run: ar,
                      adopt: (o) => {
                        const a = l.adoptFalTake(o);
                        return a && Le(!1), a;
                      },
                      audition: (o, a) => {
                        Le(!1), qe({ clipId: o, takeId: a }), l.selectClip(o);
                        const p = Ps(l.getSnapshot().project);
                        p && l.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => Ds(!0)
                    }
                  ),
                  locale: K,
                  connectedMemberCount: Se.filter((o) => !o.paused).length,
                  open: ne,
                  project: O,
                  activeClip: Pt,
                  activeGraph: Un,
                  luts: O.luts,
                  onToggleOpen: () => Ae((o) => !o),
                  onUpdateColorGrade: (o, a, p) => l.updateColorGrade(o, a, p),
                  onUpdateLut3d: (o, a, p, y) => l.updateLut3d(o, a, p, y),
                  onUpdateAudioMix: (o, a, p) => {
                    const y = O.tracks.filter((b) => b.kind === "audio").map((b) => b.id);
                    l.updateAudioMixSpec(o, {
                      ducking: {
                        enabled: a,
                        attenuationDb: p,
                        bgmTrackIds: y
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    l.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (o, a) => {
                    l.renderAeMotionLayer(o, a);
                  },
                  onSetClipTransition: (o, a, p) => {
                    l.setClipTransition(o, a, p);
                  },
                  onApplyCommercialMotion: (o, a, p) => {
                    l.applyCommercialMotionTemplate(o, a, p);
                  },
                  onClearCommercialMotion: (o) => {
                    l.clearCommercialMotionTemplate(o);
                  },
                  onApplyMotion3D: (o, a) => {
                    l.applyMotion3DScene(o, a);
                  },
                  onClearMotion3D: (o) => {
                    l.clearMotion3DScene(o);
                  },
                  onApplyProgrammaticMotion: (o, a, p) => {
                    l.applyProgrammaticMotionTemplate(o, a, p);
                  },
                  onClearProgrammaticMotion: (o) => {
                    l.clearProgrammaticMotionTemplate(o);
                  },
                  manimProbe: ka,
                  onApplyMathExplainer: (o, a) => {
                    l.applyMathExplainerScene(o, a);
                  },
                  onClearMathExplainer: (o) => {
                    l.clearMathExplainerScene(o);
                  },
                  onUpdateSubtitleCue: (o, a, p) => {
                    l.upsertSubtitleCue(o, a, p);
                  }
                }
              )
            ]
          }
        ),
        A.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
          Wo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: K === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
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
            locale: K,
            project: O,
            tracks: O.tracks,
            playhead: O.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: O.selectedClipId ?? null,
            botPresence: ms,
            botActions: dr,
            choreoEnteringTargets: N.choreoEnteringTargets,
            choreoPendingTargetIds: N.choreoPendingTargetIds,
            choreoActiveTargetId: N.choreoActiveTargetId,
            choreoRevealedTargetIds: N.choreoRevealedTargetIds,
            isPlaying: $s,
            isHumanTimelineDragging: N.isHumanTimelineDragging,
            cursorsHidden: Bt,
            onFlushBotChoreography: Gc,
            canUndo: N.canUndo,
            canRedo: N.canRedo,
            lastTimelineError: N.lastTimelineError,
            nowMs: Ao,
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
              Le(!1), qe(void 0), l.switchTimeline(o);
            },
            onCreateTimeline: () => {
              Le(!1), qe(void 0);
              const o = tn(l.getSnapshot().project).length;
              l.createTimeline({ name: `时间轴 ${o + 1}` });
            },
            onDuplicateTimeline: (o) => {
              Le(!1), qe(void 0), l.duplicateTimeline(o);
            },
            onRenameTimeline: (o, a) => l.renameTimeline(o, a),
            onDeleteTimeline: (o) => {
              Le(!1), qe(void 0), l.deleteTimeline(o);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? xr : void 0,
            importingTimelineProject: Ye
          }
        ),
        /* @__PURE__ */ fe.jsx(
          pu,
          {
            presence: ms,
            containerRef: W,
            hidden: Bt,
            nowMs: Ao,
            activeTargetId: N.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ fe.jsx(
          vd,
          {
            hostAdapter: e,
            project: O,
            open: ko,
            initialFormat: Ka,
            manifests: O.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => Po(!1),
            onPlanExport: wr
          }
        ),
        /* @__PURE__ */ fe.jsx(
          yd,
          {
            open: Zt,
            locale: K,
            modelPoolConfig: O.modelPoolConfig,
            budgetGuard: O.budgetGuard,
            costLedger: O.costLedger,
            cycleSpentUsd: O.cycleSpentUsd,
            onClose: () => Ds(!1),
            onUpdateModelPool: (o) => {
              const a = l.updateModelPoolConfig(o);
              oe(
                `已更新模型池配置：共勾选 ${a.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (o) => {
              const a = l.updateBudgetGuard(o);
              oe(
                `已保存三档额度上限：单次 $${a.runCostCapUsd.toFixed(2)} / 工程 $${a.projectCostCapUsd.toFixed(2)} / 周期 $${a.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Dt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Ls,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? si : void 0
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          bd,
          {
            open: no,
            locale: K,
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
            onClose: () => io(!1),
            onRefresh: jt,
            onAuthorizeBot: Zn,
            onEnsureBotVideoStudioMcp: br,
            onSetDefaultLead: Jn,
            onProposeNewBot: kr,
            onCopyPrompt: Dt,
            onOpenRoleSoulEditor: (o, a) => {
              io(!1), Tn(o ?? De ?? null), Pn(a ?? "soul"), Co(!0);
            }
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Id,
          {
            open: Da,
            locale: K,
            initialTab: $a,
            bots: ve.filter((o) => o.origin === "orca_real_bot"),
            activeBotId: La ?? De,
            environmentId: Be,
            onClose: () => Co(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Cd,
          {
            open: ro,
            initialTab: ua,
            locale: K,
            provisioningMode: Ct,
            existingGroups: hn,
            discoveredBots: ve,
            loadingGroups: ha,
            busy: ma,
            provisioningResult: lo,
            statusMessage: ya,
            statusTone: ba,
            errorMessage: Sa,
            autoExpandPrompt: Ia,
            onClose: () => pn(!1),
            onRefreshGroups: qn,
            onImportGroup: Ir,
            onProvisionTemplate: Cr,
            onRefreshTemplateStatus: Sr,
            onCopyGuidedSetup: Dt,
            onOpenOrcaApp: si
          }
        )
      ]
    }
  );
}
const Wu = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "4c908aaddb4ceaee0e81f429979376b7cb7a5569",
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
  Sp as PRESET_VIDEO_TEAM_TEMPLATES,
  th as PROGRAMMATIC_MOTION_TEMPLATES,
  kp as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Pp as PluginSidebarCockpitStateSchema,
  Tp as PostprocessingStackSchema,
  kl as ProgrammaticMotionParamsSchema,
  Mp as ProgrammaticMotionSceneSchema,
  Sl as ProgrammaticMotionTemplateIdSchema,
  es as ProjectDocumentSchema,
  Rp as ProposeNewStudioBotResultSchema,
  xp as StudioBotCapabilityRecordSchema,
  _p as StudioCarrierModeSchema,
  Bp as StudioHostCapabilitiesSchema,
  qs as TEAM_CREATION_HANDOFF_HINT_ZH,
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
  xt as createBuiltinLocalPerspectiveBots,
  yt as createDefaultCollaborationRoomState,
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
  bt as getActiveTimelineId,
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
  vt as validateProjectInvariants
};
