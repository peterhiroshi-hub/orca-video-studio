/* Bundled offline from IcestoneTech/video-studio-core@b952048416af84e5efb43d6ac97244f073782bbc (@ovs/workbench-ui) */
import { r as b, j as ve, c as Ol, R as Ri } from "./react-vendor.js";
import { getActiveTimelineId as Ct, aC as lo, D as kn, syncActiveTimelineSnapshot as Ze, createTimelineInProject as Xi, getProjectTimelines as Rs, duplicateTimelineInProject as Yi, switchTimelineInProject as ea, renameTimelineInProject as ta, deleteTimelineInProject as sa, createTimeRange as Ge, ClipSchema as ds, S as Dl, B as us, aD as $l, M as oa, createRationalTime as ce, aE as na, aF as ia, v as bt, aG as It, o as aa, t as Ll, aH as Ul, createBlankStudioProject as Fl, ProjectDocumentSchema as ns, AssetReferenceSchema as sn, l as Hl, aI as Gl, aJ as Kl, importTimelinesIntoProject as zl, aK as Vl, MathExplainerSceneSchema as Zl, e as Wl, d as ql, aL as Ql, _ as Je, ad as Jl, aM as Xl, aN as Yl, aO as ed, aP as td, a as sd, aQ as od, aR as nd, aS as id, aT as ad, a5 as xi, aA as rd, a9 as cd, aU as ld, af as vn, aV as dd, aW as ud, a4 as pd, aX as hd, aY as _i, aZ as md, a_ as on, a$ as fd, b0 as gd, b1 as vd, b2 as yd, b3 as bd, a7 as wt, parseOvsActionsFromReply as so, orcaHistoryFingerprint as oo, b4 as yt, b5 as nn, extractFallbackLocalMediaActionsFromReply as an, b6 as Id, b7 as yn, routeRoomMessage as Cd, aa as kd, b8 as uo, b9 as Sd, a6 as Bi, an as Pd, a8 as Td, ba as Md, bb as Rd, bc as xd, bd as _d, be as Bd, bf as Ai, ag as Ad, bg as no, extractRawMentionHandles as wd, O as Ed } from "./core-schema.js";
import { bh as xp, bi as _p, bj as Bp, BUILTIN_DIRECTOR_SKILL_IDS as Ap, bk as wp, bl as Ep, BuiltinDirectorSkillIdSchema as Np, X as jp, bm as Op, bn as Dp, at as $p, bo as Lp, DIRECTOR_SKILLS_CATALOG as Up, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Fp, DirectorSkillCatalogEntrySchema as Hp, DirectorSkillUpstreamSourceSchema as Gp, bp as Kp, MATH_EXPLAINER_TEMPLATES as zp, MATH_EXPLAINER_TEMPLATE_IDS as Vp, x as Zp, bq as Wp, br as qp, bs as Qp, bt as Jp, aB as Xp, bu as Yp, bv as eh, c as th, bw as sh, ProjectVisualBibleSchema as oh, bx as nh, by as ih, bz as ah, bA as rh, bB as ch, bC as lh, TimelineSequenceSchema as dh, bD as uh, ao as ph, bE as hh, bF as mh, createInitialProject as fh, bG as gh, getDirectorSkillById as vh, getDirectorSkillsForRole as yh, E as bh, isBuiltinDirectorSkillId as Ih, bH as Ch, matchExplicitDirectorSkillIdInText as kh, bI as Sh, as as Ph, ai as Th } from "./core-schema.js";
import { I as Nd, W as ra, D as io, d as wi, e as jd, f as Od, P as Dd, O as $d, g as Ld, G as Ud, S as Fd, h as Hd, R as Gd, E as Kd, i as zd, j as Vd, T as Zd, k as Wd, l as ls, m as qd } from "./workbench-modals.js";
import { A as Rh } from "./workbench-modals.js";
import { D as Qd, q as Jd, s as Xd, v as Yd, t as eu, u as tu, w as su, x as ou, y as nu, A as iu, B as au, z as ru, E as cu, F as lu, G as ca, H as As, I as bn, J as la, K as po, j as du, k as da, m as ua, l as pa, T as rs, L as ha, O as uu, Q as Ei, R as Ni, S as pu, U as ho, V as ji, X as Oi, Y as Di, Z as $i, _ as hu, $ as mu, a0 as fu, a1 as gu, a2 as vu, a3 as yu, a4 as bu, a5 as rn, a6 as Iu, a7 as Cu, a8 as ku, a9 as Su, n as Pu } from "./ovs-engines.js";
import { o as _h, aa as Bh, M as Ah, P as wh, ab as Eh, ac as Nh, ad as jh } from "./ovs-engines.js";
import { r as Tu, p as Mu, b as In, g as Ru, B as xu, d as is, e as cn, h as _s, i as _u, j as Bu, k as Au, l as as, m as wu, n as Eu, A as Nu, o as ju, q as ln, P as Ou, F as Du, s as $u, M as Lu, t as Uu, v as Li } from "./workbench-components.js";
import { w as Dh, V as $h, x as Lh, y as Uh } from "./workbench-components.js";
const Ui = "ovs.webgpu-compositor", Fi = "ovs.export-interop", Hi = Qd.id, Sn = {
  serializeProjectToOtio: su,
  validateOtioDocument: tu,
  exportProjectToFcpxml: eu,
  validateFcpxmlDocument: Yd,
  createDefaultLocalRenderSpec: Xd,
  planFfmpegRender: Jd
}, Fu = [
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
function Gi(v) {
  const e = v.list(), s = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), o = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), i = Fu.filter(
    (u) => e.some(
      (h) => !h.isMock && h.capabilities.includes(u)
    )
  ), n = s.length, r = n > 0 ? "external_enhanced" : "builtin_ready", d = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : lu;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: o.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: i
  };
}
function Hu() {
  return {
    manifest: {
      id: Ui,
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
      const v = Date.now(), e = await Mu(), s = Math.max(0, Date.now() - v);
      return {
        connectorId: Ui,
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
    async invoke(v) {
      return Tu(v);
    }
  };
}
function Gu(v = Sn) {
  return {
    manifest: {
      id: Fi,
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
        connectorId: Fi,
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
      return In(e.project, e.format, {
        ...e.options,
        provider: v
      });
    }
  };
}
function Ku(v = {}, e = {}) {
  const s = e.exportProvider ?? Sn, o = new ou(v);
  return o.register(Hu()), o.register(Gu(s)), nu(o, e.aiProviders), o.register(new iu(e.aeBridge)), o.register(new au()), o.register(new ru()), o.register(cu()), o;
}
function zu(v, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ca(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return v.register(e);
}
function Vu(v, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ca(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return v.register(e);
}
function cs(v, e) {
  return JSON.stringify([v, e]);
}
function dt(v) {
  return v?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Ki(v, e, s) {
  const o = [], i = [], n = [], r = /* @__PURE__ */ new Set();
  for (const d of v) {
    if (d.type !== "import_local_media") {
      o.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: u, startSec: h, title: m } = d, I = (R) => JSON.stringify([
      R.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      u,
      u === void 0 ? h : void 0,
      m
    ]), x = I(d.filePath);
    if (r.has(x)) continue;
    const k = e ? await e(d, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in k) {
      n.push(k.error);
      continue;
    }
    const y = I("pending" in k ? k.pending.filePath : k.filePath);
    r.has(y) || ("pending" in k ? i.push(k.pending) : o.push({ ...d, filePath: k.filePath })), r.add(x), r.add(y);
  }
  return { ready: o, pending: i, warnings: n };
}
class Zu {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const o = new Set(s.messages.flatMap((n) => {
      const r = n.turnTrace?.actionExecution;
      return r && (dt(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of s.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, o.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function Wu(v, e) {
  const s = [], o = [];
  for (const i of v) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      s.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? s.push({ action: i, media: n.media }) : o.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: s, warnings: o };
}
function Ts(v, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...v, tracks: v.tracks.map((o) => o.id === e.id ? { ...e, clips: s } : o) };
}
function zi(v, e, s) {
  return ia.parse({ id: s, presetId: v === "cross_dissolve" ? "fade" : v, durationSec: e });
}
function ma(v, e) {
  const s = (c) => kn(c, e), o = (c, u) => {
    const h = Math.round((us(c) + us(u)) * e);
    return ce(Math.max(u.value > 0 ? 1 : 0, h - s(c).value), e);
  }, i = (c) => ({
    startTime: s(c.startTime),
    duration: o(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: s(c.time),
    duration: c.duration && o(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: s(c.beat.time) }
  }), r = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return Ze({
    ...v,
    playhead: s(v.playhead),
    tracks: v.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((u) => ({
        ...u,
        timelineStart: s(u.timelineStart),
        sourceRange: {
          startTime: s(u.sourceRange.startTime),
          duration: o(u.timelineStart, u.sourceRange.duration)
        },
        mediaRef: r(u.mediaRef),
        takes: u.takes.map((h) => ({ ...h, mediaRef: r(h.mediaRef) })),
        markers: u.markers.map(n),
        subtitleCues: u.subtitleCues.map((h) => ({ ...h, range: i(h.range) })),
        beatMarkers: u.beatMarkers.map((h) => ({ ...h, time: s(h.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function Vi(v) {
  return v.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function fa(v) {
  const e = v.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function qu(v, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (v === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const o = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return o ? `V${o[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (v === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const o = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return o ? `A${o[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (v === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const o = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return o ? `S${o[1]} 字幕` : e;
  }
  return e ?? v;
}
function ga(v, e, s, o = !1) {
  const i = s ? v.tracks.find((n) => n.id === s) : v.tracks.find((n) => n.kind === e);
  if (s) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = fa(s);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!o)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function Qu(v, e) {
  try {
    if (ga(v, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function Ju(v, { action: e, media: s }, o) {
  const i = v.settings.fps, n = (y) => ce(y, i), r = (y) => Math.round(us(y) * i), d = (y, R, A = 0) => y ?? (R === void 0 ? A : Math.round(R * i)), c = (y, R, A = !1) => {
    const S = ga(v, y, R, A);
    if (S) return { track: S, project: v };
    const B = R ?? (y === "subtitle" ? "trk_s1" : y === "audio" ? "trk_a1" : y === "video" ? "trk_v1" : `${o}_track`), N = na.parse({ kind: y, id: B, name: qu(y, B) });
    return { track: N, project: { ...v, tracks: [...v.tracks, N] } };
  };
  if (e.type === "create_timeline") {
    const y = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, R = e.aspectRatio ? y[e.aspectRatio] : void 0, A = e.width ?? R?.[0], S = e.height ?? R?.[1];
    return {
      project: Xi(v, {
        name: e.name,
        settings: {
          ...A !== void 0 ? { width: A } : {},
          ...S !== void 0 ? { height: S } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const y = Rs(v), R = (A) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const S = y.filter((B) => B.name === e.name);
        if (S.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (S.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${S.map((B) => B.id).join("、")}），请指定具体的 timelineId。`);
        return S[0].id;
      }
      if (A)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return Ct(v);
    };
    return e.type === "duplicate_timeline" ? { project: Yi(v, R(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: ea(v, R(!0)) } : e.type === "rename_timeline" ? { project: ta(v, e.timelineId ?? Ct(v), e.name) } : { project: sa(v, R(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: y, width: R = v.settings.width, height: A = v.settings.height, fps: S = i } = e, B = S === i ? v : ma(v, S);
    return { project: Ze({ ...B, name: y ?? v.name, settings: { ...B.settings, width: R, height: A, fps: S } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const y = e.type === "add_shot_clip" ? e : void 0, R = y?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = y?.trackKind ?? (R && y ? v.tracks.find((l) => l.id === R)?.kind ?? fa(R) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), S = c(A, R, !!y?.trackKind);
    if (S.track.locked) throw new Error("轨道已锁定。");
    const B = s ? Math.floor(s.durationSeconds * i + 1e-6) : d(y?.durationFrames, y?.durationSec, 3 * i), N = Ge(n(0), n(Math.max(1, Math.round(B))));
    if (e.type === "import_local_media" && s) {
      const l = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: N,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const Q = ds.parse({
          id: o,
          name: e.title ?? s.name ?? "素材",
          timelineStart: n(d(e.startFrame, e.startSec, 0)),
          sourceRange: N,
          nodeGraphId: v.nodeGraphs[0]?.id,
          mediaRef: l
        }), j = Ts(S.project, S.track, []);
        return { project: As(j, S.track.id, Q), primary: Q };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const Q = Vi(s.filePath), j = S.track.clips.find(
          (F) => Vi(F.mediaRef.uri) === Q
        );
        if (j) {
          const F = {
            ...j,
            name: e.title ?? s.name ?? j.name,
            sourceRange: N,
            mediaRef: { ...j.mediaRef, ...l }
          };
          return {
            project: Ts(
              S.project,
              S.track,
              S.track.clips.map((G) => G.id === j.id ? F : G)
            ),
            primary: F,
            warning: `目标轨道 ${S.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const H = S.track.clips.reduce((l, Q) => Math.max(l, r(Q.timelineStart) + r(Q.sourceRange.duration)), 0), U = ds.parse({
      id: o,
      name: e.title ?? y?.label ?? s?.name ?? "分镜",
      timelineStart: n(d(e.startFrame, e.startSec, H)),
      sourceRange: N,
      nodeGraphId: v.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: N,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: y ? { storyboard: !0, label: y.label, notes: y.notes, prompt: y.prompt, colorTag: y.colorTag } : void 0,
      transitionIn: y?.transitionIn ? zi(y.transitionIn, Math.min(0.5, B / i), `${o}_in`) : void 0
    });
    return { project: As(S.project, S.track.id, U), primary: U };
  }
  if (e.type === "upsert_subtitle") {
    const y = c("subtitle");
    let R = e.subtitleId ?? `${o}_cue`, A = e.subtitleId ? y.track.clips.find((F) => F.subtitleCues.some((G) => G.id === R)) : void 0, S = A?.subtitleCues.find((F) => F.id === R);
    const B = d(e.startFrame, e.startSec, r(S ? S.range.startTime : v.playhead)), N = d(e.endFrame, e.endSec, S ? B + r(S.range.duration) : B + Math.round(2 * i));
    if (N <= B) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const F = e.text.trim(), G = N - B;
      for (const de of y.track.clips) {
        const fe = de.subtitleCues.find(
          (Ce) => Ce.text.trim() === F && r(Ce.range.startTime) === B && r(Ce.range.duration) === G
        );
        if (fe) {
          A = de, S = fe, R = fe.id;
          break;
        }
      }
    }
    const H = Dl.parse({ id: R, text: e.text, range: Ge(n(B), n(N - B)), style: e.style ?? S?.style }), U = A ?? y.track.clips.find((F) => F.metadata?.chatSubtitleCarrier === !0) ?? y.track.clips.find((F) => F.mediaRef.uri.startsWith("ovs://subtitles/")), l = U ?? ds.parse({
      id: o,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Ge(n(0), n(N)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), Q = l.subtitleCues.some((F) => F.id === R) ? l.subtitleCues.map((F) => F.id === R ? H : F) : [...l.subtitleCues, H], j = {
      ...l,
      subtitleCues: Q,
      sourceRange: { ...l.sourceRange, duration: n(Math.max(N, r(l.sourceRange.duration))) }
    };
    return { project: Ts(y.project, y.track, U ? y.track.clips.map((F) => F.id === l.id ? j : F) : [...y.track.clips, j]), primary: { ...j, timelineStart: n(B) } };
  }
  if (e.type === "update_color_grade") {
    const y = v.nodeGraphs.find((D) => D.nodes.some((E) => E.kind === "color_grade"));
    if (!y) throw new Error("未找到调色节点。");
    const R = Ru(v.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, S = A && R.find((D) => D.id === A || D.title === A), B = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, N = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, H = (D, E, J) => Math.max(E, Math.min(J, D)), U = N(e.exposure), l = N(e.contrast), Q = N(e.saturation), j = N(e.temperature), F = N(e.warmth), G = U !== void 0 || l !== void 0 || Q !== void 0 || j !== void 0 || F !== void 0, de = !!(e.lutPreset && !S && B === void 0);
    if (de && !G) {
      const D = R.map((E) => E.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let fe = j;
    fe === void 0 && F !== void 0 && (fe = Math.abs(F) <= 1 ? F * 100 : F);
    const Ce = fe === void 0 ? B : H(fe, -100, 100), ne = y.nodes.map((D) => {
      if (D.kind === "lut_3d" && S) return { ...D, params: { ...D.params, lutId: S.id } };
      if (D.kind !== "color_grade") return D;
      const E = U !== void 0 ? H(U, -6, 6) : D.params.exposure, J = l !== void 0 ? H(l, 0, 3) : D.params.contrast, Ee = Q !== void 0 ? H(Q, 0, 3) : D.params.saturation, Ne = Ce ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: E, contrast: J, saturation: Ee, temperature: Ne } };
    }), we = S && ne.some((D) => D.kind === "lut_3d") && !v.luts.some((D) => D.id === S.id), Re = de ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...v,
        luts: we ? [...v.luts, S] : v.luts,
        nodeGraphs: v.nodeGraphs.map((D) => D.id === y.id ? { ...y, nodes: ne } : D)
      },
      ...Re ? { warning: Re } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: v };
  const u = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, m = e.clipId ?? (h === void 0 ? v.selectedClipId : void 0), I = v.tracks.find((y) => u ? y.id === u : m ? y.clips.some((R) => R.id === m) : y.kind === "video"), x = m ? I?.clips.find((y) => y.id === m) : I?.clips[h ?? -1];
  if (!I || !x) throw new Error("未找到目标片段。");
  if (I.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Ts(v, I, I.clips.filter((y) => y.id !== x.id)) };
  if (e.type === "split_clip") {
    const y = n(d(e.atFrame, e.atSec, r(v.playhead))), R = bn(v, x.id, y), A = R.tracks.find((S) => S.id === I.id)?.clips.find((S) => r(S.timelineStart) === y.value);
    return { project: R, primary: A };
  }
  if (e.type === "move_clip") {
    const y = n(d(e.startFrame, e.startSec, r(x.timelineStart)));
    return { project: la(v, x.id, e.targetTrackId ?? I.id, y), primary: { ...x, timelineStart: y } };
  }
  if (e.type === "trim_clip") {
    const y = r(x.sourceRange.startTime), R = e.inFrame ?? y, A = y + r(x.sourceRange.duration), S = e.outFrame ?? d(e.durationFrames, e.durationSec, A - R) + R;
    if (S <= R) throw new Error("修剪后的片段必须大于零帧。");
    let B = v;
    return S > A && (B = po(B, x.id, "out", n(S - A))), R !== y && (B = po(B, x.id, "in", n(R - y))), S < A && (B = po(B, x.id, "out", n(S - A))), { project: B, primary: B.tracks.find((N) => N.id === I.id)?.clips.find((N) => N.id === x.id) };
  }
  let k;
  if (e.type === "set_transition") {
    const y = Math.min(30, us(x.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    k = { ...x, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: zi(e.transitionType ?? e.typeName ?? "fade", y, o) };
  } else if (e.type === "apply_motion_3d") {
    const y = $l.parse(e.preset), R = oa.parse({ ...du(y).defaultScene, ...e.params, presetId: y });
    k = { ...x, motion3D: R, postprocessing: R.postprocessing };
  } else {
    const y = da.parse(e.preset), R = ua.parse({ ...pa(y).defaultParams, ...e.params });
    k = { ...x, metadata: { ...x.metadata, commercialMotion: { templateId: y, params: R, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Ts(v, I, I.clips.map((y) => y.id === x.id ? k : y)), primary: k };
}
function dn(v, e, s) {
  let o = v, i;
  const n = [], r = [];
  let d = 0;
  e.forEach((x, k) => {
    try {
      const y = Ct(o), R = Ju(o, x, `chat_${lo(s).slice(0, 14)}_${k}`);
      if (R.warning && n.push(R.warning), R.project === o) return;
      const A = Ct(R.project);
      o = R.project, A !== y ? i = R.primary : i ??= R.primary, i && i.timelineStart.rate !== o.settings.fps && (i = { ...i, timelineStart: kn(i.timelineStart, o.settings.fps) }), r.push(x.action.type);
    } catch (y) {
      d += 1, n.push(`${x.action.type}：${y instanceof Error ? y.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && o.tracks.some((x) => x.clips.some((k) => k.id === i?.id)) ? o = { ...o, selectedClipId: i.id, playhead: i.timelineStart } : o.selectedClipId && !o.tracks.some((x) => x.clips.some((k) => k.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null }), o = Ze(o);
  const c = r.filter((x) => x === "add_shot_clip").length, u = r.filter((x) => x === "upsert_subtitle").length, h = r.includes("update_color_grade"), m = r.filter((x) => x.endsWith("_timeline")).length, I = [
    m ? `${m} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    h ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: o, appliedCount: r.length, skippedCount: d, warnings: n, summaryZh: `已同步时间轴：${I || `${r.length} 项编辑`}` };
}
const Bs = (v) => v !== null && typeof v == "object" && !Array.isArray(v), xs = (v, e) => v === e || JSON.stringify(v) === JSON.stringify(e), un = (v) => Bs(v) && Object.keys(v).length === 2 && typeof v.value == "number" && typeof v.rate == "number";
function Xu(v, e) {
  const s = ({ revision: o, updatedAt: i, ...n }) => n;
  return !xs(s(v), s(e));
}
function pn(v) {
  const e = /* @__PURE__ */ new Map();
  for (const s of v) {
    const o = Bs(s) ? s.messageId ?? s.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, s);
  }
  return e;
}
function Cn(v, e, s, o) {
  if (xs(e, v) || xs(e, s)) return s;
  if (xs(s, v)) return e;
  if (o && un(v) && un(e) && un(s) && (v.rate !== e.rate || v.rate !== s.rate))
    return xs(kn(v, s.rate), s) ? e : s;
  if (Bs(e) && Bs(s) && (v === void 0 || Bs(v))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Cn(v?.[n], e[n], s[n], o)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (v === void 0 || Array.isArray(v))) {
    const i = pn(v ?? []), n = pn(e), r = pn(s);
    if (i && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => Cn(i.get(c), n.get(c), r.get(c), o)).filter((c) => c !== void 0);
  }
  return s;
}
function ao(v) {
  const e = v?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function va(v, e, s, o = !1) {
  const i = e.collaborationRoom, n = s.collaborationRoom, r = v.collaborationRoom ?? (o ? void 0 : i), d = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !i?.messages.length) return v;
  const c = new Map(r?.messages.map((h) => [h.messageId, h])), u = new Map(n?.messages.map((h) => [h.messageId, h]));
  for (const h of i?.messages ?? []) {
    const m = u.get(h.messageId), I = h.turnTrace?.actionExecution, x = m?.turnTrace?.actionExecution;
    I && (!x || !o || x.status === "proposed" && I.status !== "proposed" || x.status === "applied" && I.status === "undone") || !m && (o || h.turnTrace) || ao(h) && !ao(m) && (!o || !x) ? c.set(h.messageId, h) : m && ao(m) && !ao(h) && c.set(h.messageId, m);
  }
  return {
    ...v,
    collaborationRoom: {
      ...r ?? It(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function Yu(v, e, s, o) {
  if (!v.timelines?.length) return v;
  const i = Ct(v);
  if (s.activeTimelineId === o.activeTimelineId)
    return Ze(v);
  const n = Ct(e);
  if (!o.timelines?.length && s.timelines?.length && i !== n) {
    const d = v.timelines.map(
      (u) => u.id === n ? { ...u, settings: o.settings, tracks: o.tracks, playhead: o.playhead, selectedClipId: o.selectedClipId ?? null } : u
    ), c = d.find((u) => u.id === i) ?? d[0];
    return { ...v, timelines: d, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = v.timelines.find((d) => d.id === i) ?? v.timelines[0];
  return {
    ...v,
    activeTimelineId: r.id,
    settings: r.settings,
    tracks: r.tracks,
    playhead: r.playhead,
    selectedClipId: r.selectedClipId ?? null
  };
}
function ya(v, e) {
  const s = Ze(va(e, v, e, !0));
  return bt(s).valid ? s : e;
}
function ep(v, e, s) {
  const o = v.settings.fps !== e.settings.fps || v.settings.fps !== s.settings.fps;
  try {
    const i = va(Cn(v, e, s, o), e, s), n = Yu(i, v, e, s), r = o ? ma(n, n.settings.fps) : n;
    if (bt(r).valid) return r;
  } catch {
  }
  return ya(e, s);
}
function Pn(v, e, s, o) {
  const i = v.tracks.find((r) => r.id === s && r.kind === e) ?? v.tracks.find((r) => r.kind === e);
  if (i) return { project: v, track: i };
  const n = na.parse({ id: v.tracks.some((r) => r.id === s) ? `${s}_${v.revision}` : s, name: o, kind: e });
  return { project: { ...v, tracks: [...v.tracks, n] }, track: n };
}
function Tn(v, e) {
  return v.clips.reduce((s, o) => {
    const i = Ll(Ge(o.timelineStart, o.sourceRange.duration));
    return aa(i, s) > 0 ? i : s;
  }, ce(0, e));
}
function ba(v, e) {
  return ce(Math.max(1, Math.floor(v * e + 1e-6)), e);
}
function tp(v, e) {
  let s = v;
  const o = v.settings.fps;
  let i;
  for (const [n, r] of e.entries()) {
    const d = r.kind === "audio", c = Pn(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${v.revision}_${n}`, h = ba(r.durationSeconds, o), m = Ge(ce(0, o), h);
    s = As(c.project, c.track.id, ds.parse({
      id: u,
      name: r.name,
      timelineStart: Tn(c.track, o),
      sourceRange: m,
      nodeGraphId: d ? void 0 : v.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: m,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), i ??= u;
  }
  return i ? { ...s, selectedClipId: i } : s;
}
function Ia(v, e, s) {
  const o = v.mediaRef.metadata?.duration;
  return ba(v.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, s);
}
function sp(v, e, s) {
  const o = v.settings.fps, i = Pn(v, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return v;
  const r = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === r)) return v;
  const d = v.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return As(i.project, i.track.id, ds.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? Tn(i.track, o),
    sourceRange: Ge(ce(0, o), Ia(n, s, o)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function op(v, e) {
  const s = v.tracks.find((k) => k.kind === "take-candidates"), o = s?.clips.find((k) => k.takes.some((y) => y.id === e)), i = o?.takes.find((k) => k.id === e);
  if (!o || !i || !s) return v;
  const { track: n, project: r } = Pn(v, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new rs("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = v.settings.fps, c = n.clips.find((k) => k.id === o.metadata?.generationTargetClipId), u = Ia(i, o.sourceRange.duration.value / d, d), h = Ge(
    ce(0, d),
    c && aa(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), m = {
    ...c ?? o,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? Tn(n, d),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? v.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, I = o.takes.filter((k) => k.id !== e), x = {
    ...r,
    selectedClipId: m.id,
    tracks: r.tracks.map((k) => k.id === n.id ? { ...k, clips: c ? k.clips.map((y) => y.id === m.id ? m : y) : [...k.clips, m] } : k.id !== s.id ? k : { ...k, clips: k.clips.flatMap((y) => y.id !== o.id ? [y] : I.length ? [{ ...y, takes: I, mediaRef: I[0].mediaRef }] : []) })
  };
  return ha(x, m.id, e);
}
const np = "ovs.ae.v1";
function ip(v) {
  return {
    status: v.status,
    platform: v.platform,
    aerenderPath: v.aerenderPath,
    version: v.version,
    installedPlugins: [...v.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function ap(v, e) {
  const s = ra.find(
    (o) => o.id === v
  );
  return s ? {
    id: s.id,
    name: s.name,
    format: s.format,
    requiredPlugins: [...s.requiredPlugins],
    params: s.params.map((o) => ({
      id: o.id,
      name: o.name,
      kind: o.kind,
      defaultValue: o.defaultValue,
      required: o.required ?? !1,
      ...o.min !== void 0 ? { min: o.min } : {},
      ...o.max !== void 0 ? { max: o.max } : {}
    })),
    width: e.settings.width,
    height: e.settings.height,
    fps: e.settings.fps,
    durationSec: 5
  } : null;
}
function rp(v, e) {
  const s = {};
  for (const o of v.connectors) {
    if (o.kind !== "ai-provider") continue;
    const n = e.get(o.id)?.manifest?.providerId;
    n && (s[n] = o.health ? o.health.status : "unchecked");
  }
  return s;
}
function cp(v) {
  const e = v.audioMixSpec ?? ho(-14), s = v.voiceProfiles?.[0] ?? null;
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
function lp(v) {
  const e = v.settings.fps, s = v.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), i = v.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), r = v.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((u) => u.subtitleCues)), d = i.reduce((c, u) => {
    const h = u.provenance?.measuredDriftMs ?? 0;
    return h > c ? h : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: s,
    maxAllowedDriftMs: o,
    measuredDriftMs: Number(d.toFixed(2)),
    withinOneFrame: d <= o,
    beatLockedCutCount: n.length,
    alignedCueCount: r.length
  };
}
function dp(v) {
  const e = [];
  for (const s of v.tracks)
    if (s.kind === "video")
      for (const o of s.clips)
        for (const i of o.takes)
          i.status === "candidate" && e.push({
            id: `prop_${o.id}_${i.id}`,
            actor: "orca-plugin",
            clipId: o.id,
            takeId: i.id,
            label: i.label,
            summary: `Candidate take (${i.providerId}) ready for human promotion on ${o.name}`,
            status: "pending"
          });
  return e;
}
const Kt = 2500, Zi = 3e4, up = "bot-group-member-";
function Wi(v) {
  return v.toLowerCase().startsWith(up);
}
function ro(v) {
  if (!v?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const o = Object.entries(s).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(o.map(([i, n]) => [i, e(n)]));
    }
    return s;
  };
  return JSON.stringify(e(v));
}
function At(v) {
  return !!(v.readOnlySideChat || v.turnTrace?.turnId?.startsWith("side_") || v.messageId.startsWith("msg_orca_side_"));
}
function ct(v) {
  return !At(v) && v.messageId.startsWith("msg_orca_") && !v.messageId.startsWith("msg_orca_history_");
}
function hn(v) {
  if (v.senderType !== "bot" || !v.content.trim()) return !1;
  const e = v.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Bt(v) {
  return v.orcaChatId ?? v.turnTrace?.orcaChatId;
}
function Ms(v, e, s) {
  return !v || !e || v === e ? !0 : Wi(v) || Wi(e);
}
function lt(v) {
  return v.turnTrace?.actionExecution?.batchKey ?? cs(v.turnTrace?.turnId ?? v.messageId, v.messageId);
}
function mn(v, e) {
  const s = v ? { ...v, ...e } : { ...e };
  if (e.playbackUrl === void 0 && "playbackUrl" in e) {
    const { playbackUrl: o, ...i } = s;
    return i;
  }
  return s;
}
const pp = /^ovs-media:\/\/local\/[a-f0-9]{48}(?:[?#].*)?$/i;
function hp(v) {
  const e = v.trim();
  return !e.startsWith(("https:"+"//")) && !e.startsWith(("http:"+"//")) && !e.startsWith("ovs-media://");
}
function qi(v) {
  if (typeof v.playbackUrl == "string" && pp.test(v.playbackUrl) && hp(v.sourceUriOrPath)) {
    const { playbackUrl: e, ...s } = v;
    return {
      changed: !0,
      item: { ...s, authorized: !1 }
    };
  }
  return { changed: !1, item: v };
}
function mp(v) {
  let e = !1;
  const s = v.map((o) => {
    const i = o.turnTrace;
    if (!i) return o;
    let n = !1, r = i.intermediateMedia;
    if (i.intermediateMedia?.length) {
      let c = !1;
      const u = i.intermediateMedia.map((h) => {
        const m = qi(h);
        return m.changed && (c = !0), m.item;
      });
      c && (n = !0, r = u);
    }
    let d = i.activitySteps;
    if (i.activitySteps?.length) {
      let c = !1;
      const u = i.activitySteps.map((h) => {
        if (!h.mediaItems?.length) return h;
        let m = !1;
        const I = h.mediaItems.map((x) => {
          const k = qi(x);
          return k.changed && (m = !0), k.item;
        });
        return m ? (c = !0, { ...h, mediaItems: I }) : h;
      });
      c && (n = !0, d = u);
    }
    return n ? (e = !0, {
      ...o,
      turnTrace: {
        ...i,
        ...r !== void 0 ? { intermediateMedia: r } : {},
        ...d !== void 0 ? { activitySteps: d } : {}
      }
    }) : o;
  });
  return e ? s : null;
}
class fp {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Zu();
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
  aeHostDiagnostics = Nd;
  aeSelectedTemplateId = ra[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Fl(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const o = new Ul(Ze(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = o.execute.bind(o), r = o.patchSnapshots.bind(o), d = o.undo.bind(o), c = o.redo.bind(o);
    o.execute = (u, h) => (i(), n(
      {
        ...u,
        apply: (m) => Ze(u.apply(m))
      },
      h ? Ze(h) : void 0
    )), o.patchSnapshots = (u) => {
      i(), r((h) => Ze(u(h)));
    }, o.undo = () => (i(), d()), o.redo = () => (i(), c()), this.history = o, this.exportProvider = s.exportProvider ?? Sn, this.connectorRegistry = s.connectorRegistry ?? Ku(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new uu({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new xu(() => this.emit(!0));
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
  resolveChoreographyActor(e, s, o) {
    const i = (S) => {
      const B = S?.trim();
      if (!(!B || B === "bot" || B === "human-workbench" || B === "creator-local"))
        return B;
    }, n = s.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((S) => S.messageId)
    ), d = new Set((e.botActions ?? []).map((S) => S.id)), c = new Map(
      (e.botPresence ?? []).map((S) => [S.botId, S])
    ), u = (S) => {
      if (o?.botId === S && o.displayName && o.displayName !== S && o.displayName.toLowerCase() !== "bot")
        return o.displayName;
      const B = this.discoveredBots.find(
        (H) => H.botId === S
      )?.displayName;
      if (B && B !== S) return B;
      for (let H = n.length - 1; H >= 0; H--) {
        const U = n[H];
        if (U.senderId === S && U.senderName && U.senderName !== S && U.senderName.toLowerCase() !== "bot")
          return U.senderName;
      }
      const N = (s.botPresence ?? []).find(
        (H) => H.botId === S
      )?.displayNameZh;
      if (N && N !== S) return N;
    }, h = {}, m = (S, B) => {
      const N = i(S);
      if (!N) return;
      const H = this.discoveredBots.find((l) => l.botId === N), U = Bu(
        N,
        [B, H?.role, H?.displayName].filter(Boolean).join(" ")
      );
      h[U] || (h[U] = {
        botId: N,
        displayName: u(N)
      });
    }, I = (s.botActions ?? []).filter(
      (S) => !d.has(S.id)
    );
    for (const S of [...I].sort(
      (B, N) => B.botId < N.botId ? -1 : B.botId > N.botId ? 1 : 0
    ))
      m(S.botId, S.role);
    const x = this.teamLiveStatus.filter((S) => S.state === "working").sort((S, B) => S.botId < B.botId ? -1 : S.botId > B.botId ? 1 : 0);
    for (const S of x)
      m(S.botId, S.activeSummary);
    const k = (s.botPresence ?? []).filter((S) => {
      const B = c.get(S.botId);
      return S.status === "working" || !B || B.updatedAtIso !== S.updatedAtIso;
    }).sort((S, B) => S.botId < B.botId ? -1 : S.botId > B.botId ? 1 : 0);
    for (const S of k)
      m(S.botId, S.role);
    const y = n.filter((S) => S.senderType === "bot"), R = y.filter(
      (S) => S.turnTrace?.state === "working" || S.turnTrace?.state === "thinking" || !r.has(S.messageId)
    ).sort((S, B) => S.senderId < B.senderId ? -1 : S.senderId > B.senderId ? 1 : 0);
    for (const S of R) {
      const B = i(S.senderId) ?? i(S.routedToBotIds[0]);
      m(B, S.senderName);
    }
    for (const S of [...this.discoveredBots].filter((B) => B.origin === "orca_real_bot").sort((B, N) => B.botId < N.botId ? -1 : B.botId > N.botId ? 1 : 0))
      m(S.botId, `${S.role ?? ""} ${S.displayName}`);
    let A = i(o?.botId);
    if (!A && I.length > 0 && (A = i(I[I.length - 1].botId)), !A && k.length > 0 && (A = i(k[k.length - 1].botId)), !A && R.length > 0) {
      const S = R[R.length - 1];
      A = i(S.senderId) ?? i(S.routedToBotIds[0]);
    }
    if (!A) {
      const S = new Set(
        (s.pendingTimelineProposals ?? []).map((N) => N.proposalId)
      ), B = (s.pendingTimelineProposals ?? []).find(
        (N) => i(N.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (N) => !S.has(N.proposalId) && i(N.botId)
      );
      B && (A = i(B.botId));
    }
    if (!A) {
      const S = new Set(
        (s.pendingBotPatches ?? []).map((N) => N.patchId)
      ), B = (s.pendingBotPatches ?? []).find((N) => i(N.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (N) => !S.has(N.patchId) && i(N.authorBotId)
      );
      B && (A = i(B.authorBotId));
    }
    if (!A && x.length > 0 && (A = i(x[0].botId)), !A && y.length > 0) {
      const S = y[y.length - 1];
      A = i(S.senderId) ?? i(S.routedToBotIds[0]);
    }
    return !A && o?.preferredRole && h[o.preferredRole] && (A = h[o.preferredRole].botId), {
      ...A ? {
        botId: A,
        displayName: u(A)
      } : {},
      bots: this.discoveredBots,
      ...Object.keys(h).length > 0 ? { roleActors: h } : {}
    };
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
        } catch (o) {
          console.error("[WorkbenchStore] listener error", o);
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
    const e = Ze({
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
    const s = dp(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return Gi(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const o = ns.parse(e), i = o.id !== this.history.current.id, n = s && !i;
    this.liveProjectBaseline = o, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(o, n, !n);
  }
  replaceProjectDocument(e, s, o = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), r = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => r
    }), this.publishedRevision = n, this.selectedClipId = r.selectedClipId ?? null, this.playhead = { ...r.playhead }, this.lastTimelineError = null, o && this.projectLoadEpoch++, s || this.projectChatEpoch++, this.syncChoreographerLiveState(r), this.emit();
  }
  applyLiveProjectDocument(e) {
    const s = this.getAuthoritativeProject();
    if (e.id !== s.id) return;
    const o = ns.safeParse(e);
    if (!o.success || !bt(o.data).valid) return;
    const i = o.data, n = ep(this.liveProjectBaseline, s, i), r = bt(n).valid ? n : ya(s, i), d = this.adoptedExternalProposalIds.get(i.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (m) => !d.has(m.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(s, c), h = is(s, c);
    if (h && this.choreographer.startChoreography(
      h,
      this.resolveChoreographyActor(s, c),
      !1
    ), u)
      this.replaceProjectDocument(c, !0);
    else {
      const m = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), I = { ...c, revision: m };
      this.history.patchSnapshots((x) => x === s ? I : x), this.publishedRevision = m, this.syncChoreographerLiveState(I), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, s) {
    const o = (i) => ({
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
    return JSON.stringify(o(e)) !== JSON.stringify(o(s));
  }
  hasMeaningfulExternalSyncDiff(e, s) {
    const o = (i) => ({
      ...i,
      revision: 0,
      updatedAt: "",
      orcaConnection: i.orcaConnection ? { ...i.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(o(e)) !== JSON.stringify(o(s));
  }
  needsLiveProjectSave(e) {
    return Xu(e, this.liveProjectBaseline);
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
    const e = this.getAuthoritativeProject(), s = this.history.getUndoLabels(), o = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: s[s.length - 1] ?? null,
      invariants: bt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: o,
      progressiveEngineStatus: Gi(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: rp(
        o,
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
      audioQc: cp(e),
      syncQc: lp(e),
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
  upsertAssetReference(e, s = {}) {
    const o = sn.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((u) => u.id === o.id);
    r < 0 && s.matchByContentSha256 && o.contentSha256 && (r = n.findIndex(
      (u) => u.contentSha256 === o.contentSha256 && u.kind === o.kind
    ));
    const d = r < 0 ? [...n, o] : n.map(
      (u, h) => h !== r ? u : s.replaceExisting ? o : sn.parse({
        ...u,
        ...o,
        id: u.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...u.referenceUris, ...o.referenceUris])),
        canonicalTraitTokens: o.canonicalTraitTokens.length > 0 ? o.canonicalTraitTokens : u.canonicalTraitTokens,
        metadata: u.metadata || o.metadata ? { ...u.metadata ?? {}, ...o.metadata ?? {} } : void 0
      })
    );
    if (r >= 0 && JSON.stringify(n[r]) === JSON.stringify(d[r]))
      return n[r];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${o.name}`,
      apply: (u) => ({
        ...u,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: d
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r < 0 ? o : d[r];
  }
  upsertAssetReferenceAndLock(e, s) {
    const o = sn.parse(e), i = Hl.parse(s), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((m) => m.id !== o.id),
      o
    ], d = [
      ...(n.consistencyLocks ?? []).filter((m) => m.id !== i.id),
      i
    ], c = Ei(r, d, {
      clipId: n.selectedClipId ?? void 0
    }), u = c.valid ? Ni(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${o.name} (${i.scope})`,
      apply: (m) => ({
        ...m,
        revision: h,
        assetReferences: r,
        consistencyLocks: d
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = u, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: u };
  }
  upsertVoiceProfile(e) {
    const s = pu(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== s.id),
      s
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${s.displayName}`,
      apply: (r) => ({
        ...r,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), s;
  }
  updateAudioMixSpec(e = -14, s = {}) {
    const o = ho(e, s), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${o.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
        revision: i,
        audioMixSpec: {
          ...o,
          ducking: {
            ...o.ducking,
            dialogueTrackIds: [...o.ducking.dialogueTrackIds],
            bgmTrackIds: [...o.ducking.bgmTrackIds]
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
    const o = Gl.parse(e), i = Kl.parse(s), n = this.getAuthoritativeProject(), r = o.fps, d = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, u = cn.find(
      (E) => E.id === o.recommendedLutId
    ), h = u && !n.luts.some((E) => E.id === u.id) ? [...n.luts, u] : [...n.luts], m = h.some(
      (E) => E.id === o.recommendedLutId
    ) ? o.recommendedLutId : h[0]?.id ?? null, I = n.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (J) => J.kind === "lut_3d" ? { ...J, params: { ...J.params, lutId: m } } : J
      )
    })), x = io[0], k = /* @__PURE__ */ new Map();
    for (const E of [...x.assets, ...n.assetReferences ?? []])
      k.set(E.id, E);
    const y = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && k.set(y, {
      id: y,
      kind: "brand_palette",
      name: `${i.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${o.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${i.targetBrandName} brand look`,
        `${o.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...o.dominantPaletteHex]
    });
    for (const E of i.targetAssetIds)
      k.has(E) || k.set(E, {
        id: E,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${E})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${E}.png`],
        framingAnchor: "product_hero"
      });
    const R = [...k.values()], A = /* @__PURE__ */ new Map();
    for (const E of n.consistencyLocks ?? [])
      A.set(E.id, E);
    for (const E of i.targetAssetIds) {
      const J = `lock_brand_${E}`;
      A.set(J, {
        id: J,
        assetId: E,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    o.dominantPaletteHex.length > 0 && A.set(`lock_${y}`, {
      id: `lock_${y}`,
      assetId: y,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const S = [...A.values()], B = ji({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(n.voiceProfiles ?? []).filter((E) => E.id !== B.id),
      B
    ], H = ho(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let U = 0;
    const l = o.shots.map((E) => {
      const J = Math.max(1, Math.round(E.durationSec * d)), Ne = {
        id: `clip_rep_${E.shotIndex + 1}`,
        name: `${String(E.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${E.framing} (${E.cameraMotion})`,
        sourceRange: Ge(
          ce(0, r),
          ce(J, r)
        ),
        timelineStart: ce(U, r),
        mediaRef: {
          uri: `ovs://replication/${o.id}/shot-${E.shotIndex + 1}.mov`,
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
          framing: E.framing,
          cameraMotion: E.cameraMotion,
          visualSummary: E.visualSummary,
          cutOnBeat: E.cutOnBeat,
          breakdownId: o.id
        }
      };
      return U += J, Ne;
    }), Q = Math.max(
      d,
      U > 0 ? U : Math.round(o.durationSec * d)
    ), j = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * d)
    ), F = [];
    let G = 0;
    for (let E = 0; E < Q; E += j)
      F.push({
        id: `beat_rep_${G + 1}`,
        time: ce(E, r),
        strength: G % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(G / 4),
        beatIndex: G % 4,
        isDownbeat: G % 4 === 0
      }), G += 1;
    let de = 0;
    const fe = o.shots.map((E) => {
      const J = Math.max(1, Math.round(E.durationSec * d)), Ee = {
        id: `cue_rep_${E.shotIndex + 1}`,
        range: Ge(
          ce(de, r),
          ce(J, r)
        ),
        text: E.onScreenText ?? E.voiceoverLine ?? E.visualSummary
      };
      return de += J, Ee;
    }), Ce = n.tracks.map((E) => {
      if (E.id === "trk_v1" && l.length > 0)
        return { ...E, clips: l };
      if (E.kind === "audio" && E.clips.length > 0) {
        const J = E.clips[0];
        return {
          ...E,
          name: `A1 Brand Bed (${Math.round(o.estimatedBpm)} BPM)`,
          clips: [
            {
              ...J,
              timelineStart: ce(0, r),
              sourceRange: Ge(
                ce(0, r),
                ce(Q, r)
              ),
              beatMarkers: F
            }
          ]
        };
      }
      return E.kind === "subtitle" && fe.length > 0 ? {
        ...E,
        clips: [
          ds.parse({
            ...E.clips[0] ?? {
              id: `clip_captions_${E.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: ce(0, r),
            sourceRange: Ge(
              ce(0, r),
              ce(Q, r)
            ),
            subtitleCues: fe
          })
        ]
      } : E;
    }), ne = Ei(R, S, {
      clipId: l[0]?.id
    }), we = ne.valid ? Ni(ne, { tier: "builtin_baseline" }) : null, Re = this.allocateNextRevision(), D = {
      ...n,
      name: `${i.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: Re,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: h,
      nodeGraphs: I,
      tracks: Ce,
      selectedClipId: l[0]?.id ?? n.selectedClipId,
      playhead: ce(0, r),
      assetReferences: R,
      consistencyLocks: S,
      voiceProfiles: N,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: o,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => D
    }), this.publishedRevision = Re, this.playhead = D.playhead, this.selectedClipId = D.selectedClipId ?? null, this.lastCompiledReferencePack = we, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: we,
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
    const s = this.getAuthoritativeProject(), o = io.find((D) => D.id === e.assetPackId) ?? io[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
    for (const D of [...o.assets, ...s.assetReferences ?? []])
      d.set(D.id, D);
    const c = /* @__PURE__ */ new Map();
    for (const D of [...o.locks, ...s.consistencyLocks ?? []])
      c.set(D.id, D);
    const u = [...d.values()], h = [...c.values()], m = await this.consistencyEngine.compile({
      assets: u,
      locks: h,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), I = ji({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), x = [
      ...(s.voiceProfiles ?? []).filter((D) => D.id !== I.id),
      I
    ], k = ho(i, {
      sampleRateHz: 48e3
    }), y = e.lutId ?? s.luts[0]?.id ?? null, R = y !== null ? cn.find((D) => D.id === y) : void 0, A = R && !s.luts.some((D) => D.id === R.id) ? [...s.luts, R] : [...s.luts], S = y !== null && A.some((D) => D.id === y) ? s.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: y } } : E
      )
    })) : s.nodeGraphs, B = s.settings.fps, N = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), H = wi(N, r, 48e3), U = Oi({
      samples: H,
      sampleRateHz: 48e3,
      fps: B
    }), l = s.tracks.map((D) => {
      if (D.kind !== "audio" || D.locked || D.clips.length === 0)
        return D;
      const E = D.clips[0];
      return {
        ...D,
        clips: [
          {
            ...E,
            beatMarkers: [...U.markers]
          },
          ...D.clips.slice(1)
        ]
      };
    }), Q = e.creativeBrief.trim() || s.name;
    let j = {
      ...s,
      luts: A,
      nodeGraphs: S,
      tracks: l,
      assetReferences: u,
      consistencyLocks: h,
      voiceProfiles: x,
      audioMixSpec: {
        ...k,
        ducking: {
          ...k.ducking,
          dialogueTrackIds: [...k.ducking.dialogueTrackIds],
          bgmTrackIds: [...k.ducking.bgmTrackIds]
        }
      }
    };
    const F = j.tracks.find((D) => D.kind === "video");
    let G = 0;
    F && !F.locked && F.clips.length > 0 && (G = Di(j, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(B))
    }).cuts.length, j = $i(j, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(B)),
      tier: m.tier
    }));
    const de = j.tracks.find((D) => D.kind === "subtitle"), fe = j.tracks.find((D) => D.kind === "audio");
    if (de && !de.locked && de.clips[0] && fe?.clips[0]) {
      const D = Q.split(/[.!?。\n]+/).map((J) => J.trim()).filter((J) => J.length > 0), E = hu({
        scriptLines: D.length > 0 ? D : [Q],
        audioDurationSec: N,
        fps: B,
        videoTrackId: F?.id ?? "trk_v1",
        videoClipId: F?.clips[0]?.id ?? "clip_hook",
        audioTrackId: fe.id,
        audioClipId: fe.clips[0].id
      });
      E.ok && (j = mu(j, {
        trackId: de.id,
        clipId: de.clips[0].id,
        alignment: E
      }));
    }
    const Ce = this.allocateNextRevision(), ne = {
      ...j,
      revision: Ce
    };
    this.history.execute({
      label: `One-Click rough-cut (${m.tier}, ${i} LUFS)`,
      apply: () => ne
    }), this.publishedRevision = Ce, this.lastCompiledReferencePack = m.pack;
    const we = {
      detectedBeats: U.markers.length,
      estimatedBpm: Math.round(U.estimatedBpm || r),
      snappedCuts: G,
      elapsedMs: Number(U.elapsedMs.toFixed(2)),
      tier: m.tier
    };
    this.lastBeatSnapReport = we, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Re = bt(ne);
    return {
      ok: !0,
      tier: m.tier,
      referencePack: m.pack,
      beatReport: we,
      targetLufs: i,
      voiceProfileId: I.id,
      invariantsValid: Re.valid,
      message: `Rough-cut ready via ${m.tier} (${U.markers.length} beats, ${G} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), o = s.settings.fps, i = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, n = s.tracks.find((N) => N.kind === "video"), r = s.tracks.filter((N) => N.kind === "audio"), d = r[0], c = r.find((N) => N.locked), u = r.reduce(
      (N, H) => N + H.clips.reduce((U, l) => U + l.beatMarkers.length, 0),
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
    const h = !!d?.clips.some((N) => N.beatMarkers.length > 0);
    let m = s, I = u, x = i, k = 0;
    if (!h || e.redetect) {
      const N = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), H = wi(N, i, 48e3), U = Oi({
        samples: H,
        sampleRateHz: 48e3,
        fps: o
      });
      I = U.markers.length, x = Math.round(U.estimatedBpm || i), k = Number(U.elapsedMs.toFixed(2)), m = {
        ...m,
        tracks: m.tracks.map((l) => {
          if (l.kind !== "audio" || l.locked || l.clips.length === 0)
            return l;
          const Q = l.clips[0];
          return {
            ...l,
            clips: [
              { ...Q, beatMarkers: [...U.markers] },
              ...l.clips.slice(1)
            ]
          };
        })
      };
    }
    const y = m.tracks.find((N) => N.kind === "video");
    let R = 0;
    y && !y.locked && y.clips.length > 0 && (R = Di(m, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, m = $i(m, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), S = {
      ...m,
      revision: A
    };
    this.history.execute({
      label: `Snap ${R} cuts to ${x} BPM beats`,
      apply: () => S
    }), this.publishedRevision = A;
    const B = {
      detectedBeats: I,
      estimatedBpm: x,
      snappedCuts: R,
      elapsedMs: k,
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
    const s = this.getAuthoritativeProject(), o = _s(s);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = io[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...i.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...i.locks], d = await this.consistencyEngine.compile({
      assets: n,
      locks: r,
      target: { clipId: o.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof o.metadata?.visualSummary == "string" ? o.metadata.visualSummary : o.name), u = d.pack.promptConstraintBlock ? `${c}
${d.pack.promptConstraintBlock}` : c, h = `take_locked_${o.id}_${this.publishedRevision + 1}`, m = {
      id: h,
      clipId: o.id,
      batchId: s.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${d.tier}) — ${o.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${h}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: u,
      seed: d.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, I = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${o.id}`,
      apply: (x) => ({
        ...x,
        revision: I,
        assetReferences: n,
        consistencyLocks: r,
        tracks: x.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (y) => y.id !== o.id ? y : {
              ...y,
              takes: [...y.takes, m]
            }
          )
        }))
      })
    }), this.publishedRevision = I, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: o.id,
      takeId: h,
      tier: d.tier,
      referencePack: d.pack,
      promptInjected: u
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
    const s = zu(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Vu(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), o = s.reports[Hi];
    if (o) {
      const i = o.diagnostics.hostStatus, n = o.diagnostics.platform, r = o.diagnostics.version, d = o.diagnostics.aerenderPath, c = o.diagnostics.remoteNodeHealthy, u = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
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
    return this.emit(), s;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(e, s, o = {}) {
    const i = this.getAuthoritativeProject(), n = o.targetClipId !== void 0 ? o.targetClipId : i.selectedClipId ?? null, r = o.targetTrackId ?? i.tracks.find((I) => I.clips.some((x) => x.id === n))?.id ?? i.tracks.find((I) => I.kind === "video")?.id, c = await new fu({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: s,
      ...r ? { targetTrackId: r } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: o.mockMode,
      allowMockFallback: o.allowMockFallback ?? !0,
      timeoutMs: o.timeoutMs
    }), u = [], h = {
      ...this.aiVariantTelemetry
    };
    for (const I of c.results) {
      const x = `take_${I.variant.id}`;
      if (h[I.variant.id] = {
        isMock: I.isMock,
        takeId: x,
        ...I.resolution ? {
          resolution: `${I.resolution.width}x${I.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: I.fallbackUsed
      }, I.variant.status === "succeeded" && n) {
        const k = gu(I, c.batch, {
          takeId: x
        });
        u.push(
          vu({
            take: k,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (I) => ({
        ...I,
        revision: m,
        generationBatches: [c.batch, ...I.generationBatches],
        tracks: n && u.length > 0 ? I.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
            (k) => k.id !== n ? k : {
              ...k,
              takes: [...k.takes, ...u]
            }
          )
        })) : I.tracks
      })
    }), this.publishedRevision = m, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), c;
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
    return yu({
      template: e,
      hostDiscovery: ip(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, o = {}) {
    const i = this.getAuthoritativeProject(), n = typeof s == "string" ? ap(s, i) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        Hi,
        {
          operation: "render",
          template: n,
          params: o.params ?? this.aeParamValues,
          preferredMode: o.preferredMode,
          allowAiVfxFallback: o.allowAiVfxFallback,
          hasNativeFallbackMapping: o.hasNativeFallbackMapping,
          fallbackNativeTemplateId: o.fallbackNativeTemplateId,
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
        status: d.hostDiscovery.status,
        platform: d.hostDiscovery.platform,
        version: d.hostDiscovery.version,
        aerenderPath: d.hostDiscovery.aerenderPath,
        installedPlugins: [...d.hostDiscovery.installedPlugins],
        activeTier: d.route.selectedMode ?? (d.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !d.executed || !d.provenance) {
        const h = d.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || d.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? d.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: h,
          message: d.route.reason,
          missingPlugins: [...d.route.missingPlugins],
          remediationOptions: d.route.remediationOptions.map((m) => ({
            tier: m.tier,
            action: m.action,
            label: m.label,
            description: m.description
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
    const s = this.getAuthoritativeProject(), o = bu({
      ...e,
      project: s
    });
    if (!o.ok || !o.applied)
      return o;
    const i = this.allocateNextRevision(), n = {
      ...o.project,
      revision: i,
      tracks: o.project.tracks.map(
        (d) => d.id !== o.trackId ? d : {
          ...d,
          clips: d.clips.map(
            (c) => c.id !== o.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: np
              }
            }
          )
        }
      )
    };
    this.history.execute({
      label: `AE round-trip ${o.provenance.compId} onto ${o.clipId}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null;
    const r = is(s, n);
    return r && this.choreographer.startChoreography(
      r,
      this.resolveChoreographyActor(s, n, {
        botId: e.authorBotId ?? (e.actor !== "human-workbench" && e.actor !== "orca-plugin" ? e.actor : void 0),
        displayName: e.authorDisplayName,
        preferredRole: "edit-export-bot"
      }),
      !1
    ), this.syncChoreographerLiveState(n), this.emit(), {
      ...o,
      project: n
    };
  }
  // ---------------------------------------------------------------------------
  // Multi-Timeline Management (Item #1217 Pillars 1 & 2 — Atomic Undo/Redo)
  // ---------------------------------------------------------------------------
  runMultiTimelineMutation(e, s, o = !0) {
    const i = this.getAuthoritativeProject();
    let n;
    try {
      n = s(i);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const r = this.allocateNextRevision(), d = Ze({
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
    ), this.publishedRevision = r, o && (this.selectedClipId = d.selectedClipId ?? null, this.playhead = { ...d.playhead }), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (s) => Xi(s, e)
    );
  }
  duplicateTimeline(e = Ct(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (o) => Yi(o, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return Ct(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (o) => ea(o, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (o) => ta(o, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => sa(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (o) => zl(o, e, s)
    );
  }
  setProjectAspectRatio(e, s) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(s) || s <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${s}`,
      (o) => Ze({
        ...o,
        settings: { ...o.settings, width: e, height: s }
      }),
      !1
    );
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, s) {
    const o = this.getAuthoritativeProject();
    let i;
    try {
      i = s(o);
    } catch (d) {
      if (d instanceof rs)
        return this.lastTimelineError = d.message, this.emit(), !1;
      throw d;
    }
    if (i.revision === o.revision)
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
      o
    ), this.publishedRevision = n, r.selectedClipId !== o.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const s = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = s, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const s = ce(Math.max(0, e.value), e.rate);
    if (this.playhead.value === s.value && this.playhead.rate === s.rate)
      return;
    const o = this.allocateNextRevision();
    this.playhead = s, this.publishedRevision = o, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (s) => rn(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => rn(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => rn(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (o) => ha(o, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => tp(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (o) => sp(o, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (o) => op(o, e));
    if (s) {
      const o = _s(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => bn(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const o = this.history.current.settings.fps, i = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => bn(n, e, ce(i, o))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((u) => u.kind === "video").length + 1;
    let i = `trk_v${o}`, n = o;
    for (; e.tracks.some((u) => u.id === i); )
      n += 1, i = `trk_v${n}`;
    const r = {
      id: i,
      name: `V${o} 叠加画面`,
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
        const h = [...u.tracks];
        return h.splice(d, 0, r), {
          ...u,
          revision: c,
          tracks: h
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((u) => u.kind === "audio").length + 1;
    let i = `trk_a${o}`, n = o;
    for (; e.tracks.some((u) => u.id === i); )
      n += 1, i = `trk_a${n}`;
    const r = {
      id: i,
      name: `A${o} 辅助音频`,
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
        const h = [...u.tracks];
        return h.splice(d, 0, r), {
          ...u,
          revision: c,
          tracks: h
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  insertMediaClip(e, s) {
    return this.runTimelineMutation(
      `Insert media ${s.label} onto ${e}`,
      (o) => {
        const i = o.settings.fps, n = o.tracks.find((k) => k.id === e);
        if (!n)
          throw new rs(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new rs(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new rs(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
          throw new rs(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(s.durationFrames)
        );
        let d = Math.max(0, Math.round(s.atFrame)), c = o;
        if (s.mode === "append") {
          let k = 0;
          for (const y of n.clips)
            k = Math.max(
              k,
              y.timelineStart.value + y.sourceRange.duration.value
            );
          d = k;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((y) => {
          const R = y.timelineStart.value, A = R + y.sourceRange.duration.value;
          return R < d + r && A > d;
        }) && (c = {
          ...o,
          tracks: o.tracks.map(
            (y) => y.id !== e ? y : {
              ...y,
              clips: y.clips.map((R) => R.timelineStart.value + R.sourceRange.duration.value > d ? {
                ...R,
                timelineStart: ce(
                  R.timelineStart.value + r,
                  i
                )
              } : R)
            }
          )
        });
        const u = /* @__PURE__ */ new Set();
        for (const k of c.tracks)
          for (const y of k.clips) u.add(y.id);
        const h = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let m = h, I = 2;
        for (; u.has(m); )
          m = `${h}_${I}`, I += 1;
        const x = {
          id: m,
          name: s.label,
          sourceRange: Ge(
            ce(0, i),
            ce(r, i)
          ),
          timelineStart: ce(d, i),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Ge(
              ce(0, i),
              ce(r, i)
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
            mediaDurationFrames: r
          }
        };
        return As(c, e, x);
      }
    );
  }
  moveClip(e, s, o, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${o.value}`,
      (n) => la(n, e, s, o, i)
    );
  }
  trimClip(e, s, o) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${o.value}`,
      (i) => po(i, e, s, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => Iu(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => Cu(s, e)
    );
  }
  upsertSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${s}`,
      (i) => ku(i, e, s, o)
    );
  }
  deleteSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${s}`,
      (i) => Su(i, e, s, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, o) {
    const i = Vl.parse(o), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
      (u) => u.id === s && u.kind === "color_grade"
    );
    if (!r || !d || d.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${s}`,
      apply: (u) => ({
        ...u,
        revision: c,
        nodeGraphs: u.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (m) => m.id === s && m.kind === "color_grade" ? { ...m, params: i } : m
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
  setClipTransition(e, s, o) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const r = o ? ia.parse(o) : void 0, d = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${s} transition (${r.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: d,
        tracks: c.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((h) => {
            if (h.id !== e) return h;
            const m = { ...h };
            return s === "in" ? r ? m.transitionIn = r : delete m.transitionIn : r ? m.transitionOut = r : delete m.transitionOut, m;
          })
        }))
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, s, o) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const r = da.parse(s), d = pa(r), c = ua.parse({
      ...d.defaultParams,
      ...o ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${r} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: u,
        tracks: h.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((I) => I.id !== e ? I : {
            ...I,
            metadata: {
              ...I.metadata ?? {},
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.metadata?.commercialMotion) return !1;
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
  applyMotion3DScene(e, s) {
    if (!this.history.current.tracks.flatMap((d) => d.clips).find((d) => d.id === e)) return !1;
    const n = oa.parse(s), r = this.allocateNextRevision();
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.motion3D && !o.postprocessing)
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
  applyMathExplainerScene(e, s) {
    if (!this.history.current.tracks.flatMap((d) => d.clips).find((d) => d.id === e)) return !1;
    const n = Zl.parse(s), r = this.allocateNextRevision();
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.mathExplainer)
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
  applyProgrammaticMotionTemplate(e, s, o) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const r = Wl.parse(s), d = Pu(r), c = ql.parse({
      ...d.defaultParams,
      ...o ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${r} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: u,
        tracks: h.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((I) => I.id !== e ? I : {
            ...I,
            metadata: {
              ...I.metadata ?? {},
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.metadata?.programmaticMotion) return !1;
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
  updateLut3d(e, s, o, i) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), r = this.history.current, d = r.nodeGraphs.find((m) => m.id === e), c = d?.nodes.find((m) => m.id === s && m.kind === "lut_3d");
    if (!d || !c || c.kind !== "lut_3d")
      return !1;
    const u = o !== null && !r.luts.some((m) => m.id === o) ? cn.find((m) => m.id === o) : void 0;
    if (o !== null && !r.luts.some((m) => m.id === o) && !u)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (m) => ({
        ...m,
        revision: h,
        luts: u && !m.luts.some((I) => I.id === u.id) ? [...m.luts, u] : m.luts,
        nodeGraphs: m.nodeGraphs.map(
          (I) => I.id !== e ? I : {
            ...I,
            nodes: I.nodes.map(
              (x) => x.id === s && x.kind === "lut_3d" ? {
                ...x,
                params: { lutId: o, intensity: n }
              } : x
            )
          }
        )
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), !0;
  }
  updateVisualBible(e) {
    const i = {
      ...this.history.current.visualBible ?? {},
      ...e,
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }, n = this.allocateNextRevision();
    return this.history.execute({
      label: i.locked ? "Lock Visual Bible" : "Update Visual Bible",
      apply: (r) => ({
        ...r,
        revision: n,
        visualBible: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, s, o) {
    const n = this.history.current.nodeGraphs.find((u) => u.id === e), r = n?.nodes.find((u) => u.id === s);
    if (!n || !r)
      return !1;
    const d = o ?? !r.enabled;
    if (d === r.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${d ? "Enable" : "Bypass"} pass ${s}`,
      apply: (u) => ({
        ...u,
        revision: c,
        nodeGraphs: u.nodeGraphs.map(
          (h) => h.id !== e ? h : {
            ...h,
            nodes: h.nodes.map(
              (m) => m.id === s ? { ...m, enabled: d } : m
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
    return In(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const o = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${o.exportManifests.length + 1}`, r = _u(
      { ...o, revision: i },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), d = In(
      {
        ...o,
        revision: i,
        exportManifests: [...o.exportManifests, r]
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
    const s = e.trim();
    if (!s || s === this.history.current.name)
      return !1;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${s}」`,
      apply: (n) => ({
        ...n,
        name: s,
        revision: o,
        updatedAt: i
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const s = this.getAuthoritativeProject(), o = Ql(s, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const n = o.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Je[d], u = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: d,
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      summaryZh: n.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: n.patchId
    }, h = {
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
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${u.summaryZh}`,
      apply: (I) => {
        const x = (I.pendingBotPatches ?? []).filter(
          (R) => R.patchId !== n.patchId
        ), k = (I.botPresence ?? []).filter(
          (R) => R.botId !== h.botId
        ), y = (I.botActions ?? []).slice(-49);
        return {
          ...I,
          revision: m,
          updatedAt: r,
          pendingBotPatches: [...x, n],
          botPresence: [...k, h],
          botActions: [...y, u],
          ...I.orcaConnection ? {
            orcaConnection: {
              ...I.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), o;
  }
  acceptBotPatch(e) {
    const s = this.getAuthoritativeProject(), o = (s.pendingBotPatches ?? []).find(
      (k) => k.patchId === e
    );
    if (!o)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...o,
      mode: "human_confirmed_apply",
      expectedRevision: s.revision
    };
    let r;
    try {
      r = Jl(s, n, {
        timestamp: i
      });
    } catch (k) {
      const y = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = y, this.emit(), { ok: !1, error: y };
    }
    const d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = Je[d], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: d,
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, h = this.allocateNextRevision(), m = r.pendingBotPatches ?? [], I = {
      ...r,
      revision: h,
      updatedAt: i,
      botPresence: (r.botPresence ?? []).filter(
        (k) => k.botId !== o.authorBotId && k.status !== "idle"
      ),
      botActions: [...(r.botActions ?? []).slice(-49), u],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
          liveSyncPhase: m.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    this.history.execute({
      label: `采纳 Bot 提案：${o.summaryZh ?? e}`,
      apply: () => I
    }), this.publishedRevision = h, this.lastTimelineError = null;
    const x = is(s, I);
    return x && this.choreographer.startChoreography(
      x,
      this.resolveChoreographyActor(s, I, {
        botId: o.authorBotId
      }),
      !1
    ), this.syncChoreographerLiveState(I), this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: o,
        updatedAt: i,
        pendingBotPatches: (n.pendingBotPatches ?? []).filter(
          (r) => r.patchId !== e
        )
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const s = this.getAuthoritativeProject(), o = (s.pendingBotPatches ?? []).find(
      (c) => c.patchId === e
    );
    if (!o) return null;
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${o.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
      ...o,
      patchId: n,
      expectedRevision: s.revision,
      mode: "propose_only",
      ...o.gradeParams ? {
        gradeParams: {
          ...o.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (o.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (o.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${o.summaryZh ?? "优化提案"}（重算精修版）`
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
  setBotPresence(e, s) {
    const o = e.map(
      (d) => Xl.parse(d)
    ), i = s ? Yl.parse(s) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: r,
        botPresence: o,
        ...i ? {
          botActions: [
            ...(d.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, s = !0) {
    const o = this.getAuthoritativeProject(), i = o.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = ed.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), r = this.allocateNextRevision(), d = (c) => c.id === o.id ? { ...c, revision: r, orcaConnection: {
      ...n,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : c;
    s ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: d }) : this.history.patchSnapshots(d), this.publishedRevision = r, this.emit();
  }
  setGitHubBinding(e) {
    const s = td.parse(e), o = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${s.status})`,
      apply: (i) => ({
        ...i,
        revision: o,
        githubBinding: s
      })
    }), this.publishedRevision = o, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(e) {
    const s = Date.now(), o = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (o === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : o === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: o === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: o === "tech-unboxing-15s" ? 128 : 120
    });
    const n = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = n.tracks.find((k) => k.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", u = d[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Je["director-bot"].displayNameZh,
        colorHex: Je["director-bot"].colorHex,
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
        displayNameZh: Je["visual-grade-bot"].displayNameZh,
        colorHex: Je["visual-grade-bot"].colorHex,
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
        displayNameZh: Je["audio-beat-bot"].displayNameZh,
        colorHex: Je["audio-beat-bot"].colorHex,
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
        displayNameZh: Je["edit-export-bot"].displayNameZh,
        colorHex: Je["edit-export-bot"].colorHex,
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
    ], I = this.allocateNextRevision(), x = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: I,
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
        expectedRevision: I,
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
        expectedRevision: I,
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
      apply: (k) => ({
        ...k,
        name: o === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : o === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: I,
        updatedAt: r,
        botPresence: h,
        botActions: [...(k.botActions ?? []).slice(-46), ...m],
        pendingBotPatches: x
      })
    }), this.publishedRevision = I, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: x.map((k) => k.patchId),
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
    const o = s.toLowerCase();
    if (o.includes("github") || s.includes("提交") || s.includes("备份") || s.includes("分支") || o.includes("pr") || s.includes("评审") || o.includes("commit") || o.includes("push")) {
      const c = s.includes("分支") || o.includes("branch") ? "create_variant_branch" : o.includes("pr") || s.includes("评审") ? "open_review_pr" : s.includes("初始化") || s.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: c,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${c}）`
      };
    }
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let r;
    if (s.includes("暖") || s.includes("冷") || s.includes("亮") || s.includes("暗") || s.includes("调色") || s.includes("电影") || s.includes("对比") || s.includes("饱和") || o.includes("warm") || o.includes("cool") || o.includes("color") || o.includes("grade")) {
      const c = s.includes("冷") || o.includes("cool"), u = s.includes("亮") || o.includes("bright");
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
        summaryZh: `调色方案：${s}`,
        targetAnchor: "zone:preview"
      };
    } else if (s.includes("节拍") || s.includes("卡点") || s.includes("重拍") || s.includes("副歌") || s.includes("配音") || s.includes("人声") || s.includes("音频") || s.includes("背景") || o.includes("beat") || o.includes("audio") || o.includes("voice"))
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
        summaryZh: `节拍与混音方案：${s}`,
        targetAnchor: "track:A1"
      };
    else if (s.includes("字幕") || s.includes("标题") || s.includes("片头") || s.includes("片尾") || s.includes("模板") || o.includes("subtitle") || o.includes("caption") || o.includes("title"))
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
        summaryZh: `镜头节奏方案：${s}`,
        targetAnchor: c ? `clip:${c.id}` : "track:V1"
      };
    }
    const d = this.proposeBotPatch({
      schemaVersion: sd,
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
    const s = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(s, {
        preserveLocalTracks: !0
      });
    } catch (o) {
      console.error("[WorkbenchStore] failed to flush buffered external sync:", o), this.emit();
    }
    return e.length;
  }
  /**
   * Merges an external `.ovs.json` update (e.g. from Orca Bots Live Sync) while
   * preserving non-conflicting concurrent local edits to distinct entity IDs.
   * Buffers automatically during active human timeline drag/trim transactions.
   */
  mergeExternalProjectDocument(e) {
    const s = ns.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(s);
      return;
    }
    this.mergeExternalProjectDocumentInternal(s, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, s) {
    const o = this.getAuthoritativeProject(), i = /* @__PURE__ */ new Map();
    for (const k of o.pendingBotPatches ?? [])
      i.set(k.patchId, k);
    for (const k of e.pendingBotPatches ?? [])
      i.set(k.patchId, k);
    const n = /* @__PURE__ */ new Map();
    for (const k of o.botPresence ?? [])
      n.set(k.botId, k);
    for (const k of e.botPresence ?? [])
      n.set(k.botId, k);
    const r = /* @__PURE__ */ new Map();
    for (const k of o.botActions ?? [])
      r.set(k.id, k);
    for (const k of e.botActions ?? [])
      r.set(k.id, k);
    const d = this.adoptedExternalProposalIds.get(o.id), c = new Map(
      (o.pendingTimelineProposals ?? []).map((k) => [k.proposalId, k])
    );
    for (const k of e.pendingTimelineProposals ?? [])
      d?.has(k.proposalId) || c.set(k.proposalId, k);
    const u = new Map(
      (o.pendingNeedsMeCards ?? []).map((k) => [k.decisionId, k])
    );
    for (const k of e.pendingNeedsMeCards ?? [])
      u.set(k.decisionId, k);
    const h = s.preserveLocalTracks ? o.tracks : e.tracks.map((k) => {
      const y = o.tracks.find((S) => S.id === k.id);
      if (!y) return k;
      const R = new Set(k.clips.map((S) => S.id)), A = y.clips.filter(
        (S) => !R.has(S.id)
      );
      return A.length === 0 ? k : {
        ...k,
        clips: [...k.clips, ...A]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, I = ns.parse({
      ...s.preserveLocalTracks ? o : e,
      revision: m,
      tracks: h,
      botPresence: Array.from(n.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(u.values()),
      ...e.orcaConnection ?? o.orcaConnection ? {
        orcaConnection: {
          ...o.orcaConnection ?? {},
          ...e.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...e.githubBinding ?? o.githubBinding ? {
        githubBinding: e.githubBinding ?? o.githubBinding
      } : {}
    });
    if (!this.hasMeaningfulExternalSyncDiff(o, I)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = I), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(o, I) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${m}`,
      apply: () => I
    }) : this.history.patchSnapshots((k) => k === o ? I : k), this.publishedRevision = m, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = I, this.projectLoadEpoch++, this.projectChatEpoch++);
    const x = is(o, I);
    x && this.choreographer.startChoreography(
      x,
      this.resolveChoreographyActor(o, I),
      !1
    ), this.syncChoreographerLiveState(I), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return od(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), o = nd(s, e);
    return o.ok && (this.history.execute({
      label: `收到时间线提案：${o.proposal.actionBubbleZh}`,
      apply: () => ({
        ...o.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), o;
  }
  applyTimelineEditProposal(e, s = "human-workbench") {
    const o = this.getAuthoritativeProject(), i = (o.pendingTimelineProposals ?? []).find(
      (m) => m.proposalId === e
    ), n = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, r = id(o, {
      proposalId: e,
      expectedRevision: o.revision,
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
    let u = this.adoptedExternalProposalIds.get(o.id);
    u || (u = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(o.id, u)), u.add(e), c.selectedClipId !== o.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null;
    const h = is(o, c);
    return h && this.choreographer.startChoreography(
      h,
      this.resolveChoreographyActor(o, c, {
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
    const s = this.adoptedExternalProposalIds.get(e.id), o = [...e.pendingTimelineProposals ?? []];
    for (const i of o)
      s?.has(i.proposalId) || i.requiresNeedsMe || i.appliedToMainTrack || i.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(i.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const o = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!o) return !1;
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
          (r) => r.decisionId !== o.needsMeDecisionId && r.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, s) {
    const o = ad.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (h) => ({
        ...h,
        revision: i,
        updatedAt: n,
        permissionMode: o
      })
    }), this.publishedRevision = i, this.emit(), !(o === "generate_without_asking" || o === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(o)).then(() => {
      }) : Promise.resolve();
    const d = this.getAuthoritativeProject().id, c = this.projectChatEpoch, u = this.autonomousDrainQueue.then(async () => {
      const h = () => {
        if (!this.isCurrentChatSession(d, c)) return !1;
        const I = this.getAuthoritativeProject().permissionMode;
        return I === "generate_without_asking" || I === "auto_execute";
      };
      if (!h() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(o)), !h()) || (this.autoAdoptEligibleTimelineProposals(), !h())) return;
      const m = [...this.getCollaborationRoom().messages];
      for (const I of m) {
        if (!h()) break;
        const x = this.getCollaborationRoom().messages.find(
          (S) => S.messageId === I.messageId
        ), k = x?.turnTrace?.actionExecution;
        if (!x || !k || (x.messageId.startsWith("msg_orca_history_") || x.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(x.messageId)) continue;
        if ((k.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          x.messageId,
          s,
          h
        ), !h()) break;
        const R = this.getCollaborationRoom().messages.find(
          (S) => S.messageId === I.messageId
        ), A = R?.turnTrace?.actionExecution;
        if (R && A?.pendingActions && dt(A) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(d, A.batchKey),
          R
        ) && (!A.pendingActions.some(
          (B) => B.type === "import_local_media"
        ) || s?.importMedia || s?.prepareMedia))
          try {
            await this.applyChatActions(
              R,
              A,
              A.pendingActions,
              s?.importMedia,
              s?.prepareMedia,
              !1,
              h
            );
          } catch {
          }
      }
    });
    return this.autonomousDrainQueue = u.catch(() => {
    }), u;
  }
  async drainPendingMediaAuthorizationsForMessage(e, s, o) {
    if (!s.prepareMedia) return;
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((c) => c.messageId === e), r = n?.turnTrace?.actionExecution;
    if (!n || !r || !r.pendingMediaAuthorizations?.length) return;
    const d = this.collectMessageBatchLockKeys(i.id, n, r.batchKey);
    if (this.tryAcquireBatchLocks(d))
      try {
        const c = [...r.pendingMediaAuthorizations ?? []];
        for (const u of c) {
          if (!o()) break;
          const h = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((k) => k.messageId === e), m = h?.turnTrace?.actionExecution;
          if (!h || !m || !m.pendingMediaAuthorizations?.some((k) => k.requestId === u.requestId))
            continue;
          const I = {
            type: "import_local_media",
            filePath: u.filePath,
            targetTrack: u.targetTrack,
            startFrame: u.startFrame,
            startSec: u.startSec,
            title: u.title,
            ...u.replaceTrack !== void 0 ? { replaceTrack: u.replaceTrack } : {}
          }, x = (k, y = !0) => {
            const R = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(h.messageId, h.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((H) => H.messageId === h.messageId) ?? h, S = A.turnTrace?.actionExecution ?? m, B = y ? (S.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== u.requestId) : S.pendingMediaAuthorizations ?? [], N = (S.pendingActions?.length ?? 0) + B.length;
            this.commitChatActions(R, A, {
              ...S,
              pendingMediaAuthorizations: B,
              proposalCount: N,
              skippedCount: S.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...S.warnings ?? [], k])],
              status: S.appliedCount > 0 ? "applied" : N > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const k = await s.prepareMedia(I, m.batchKey).catch((y) => ({
              error: y instanceof Error ? y.message : "无法核验本机素材。"
            }));
            if (!o()) break;
            if ("error" in k) {
              x(k.error, !0);
              continue;
            }
            if ("ready" in k && k.ready && s.importMedia) {
              const y = await s.importMedia(k.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!o()) break;
              if (!y.ok) {
                x(y.error, !0);
                continue;
              }
              const R = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(h.messageId, h.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((l) => l.messageId === h.messageId) ?? h, S = A.turnTrace?.actionExecution ?? m;
              if (!S.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const B = dn(
                R,
                [{ action: { ...I, filePath: k.filePath }, media: y.media }],
                u.requestId
              ), N = bt(B.project);
              if (!B.appliedCount || !N.valid) {
                x(
                  B.warnings[0] ?? N.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (S.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== u.requestId
              ), U = (S.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(B.project, A, {
                ...S,
                pendingMediaAuthorizations: H,
                proposalCount: U,
                appliedCount: S.appliedCount + B.appliedCount,
                summaryZh: B.summaryZh,
                status: "applied"
              });
            }
          } catch (k) {
            o() && x(k instanceof Error ? k.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(d);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((o) => o.entryId === e.entryId)) return;
    const s = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (o) => ({
        ...o,
        revision: s,
        updatedAt: e.createdAtIso,
        costLedger: [...o.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, xi(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), o = rd.parse({
      ...s.budgetGuard ?? cd,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${o.runCostCapUsd.toFixed(2)} / $${o.projectCostCapUsd.toFixed(2)} / $${o.cycleCostCapUsd.toFixed(2)})`,
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: n,
        budgetGuard: o
      })
    }), this.publishedRevision = i, this.emit(), o;
  }
  updateModelPoolConfig(e) {
    const s = this.getAuthoritativeProject(), o = ld.parse({
      ...s.modelPoolConfig ?? vn,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${o.enabledModelIds.length} 个云端模型）`,
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: n,
        modelPoolConfig: o
      })
    }), this.publishedRevision = i, this.emit(), o;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const o = this.getAuthoritativeProject().modelPoolConfig ?? vn;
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
      (n) => dd({
        ...n,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), o = ud.parse({
      ...s.autoApprovePolicy ?? pd,
      ...e
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: o.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (r) => ({
        ...r,
        revision: i,
        updatedAt: n,
        autoApprovePolicy: o
      })
    }), this.publishedRevision = i, this.emit(), o;
  }
  planExecution(e) {
    const s = this.getAuthoritativeProject(), o = hd(s, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const i = o.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = ns.parse({
        ...s,
        revision: n,
        updatedAt: r,
        pendingNeedsMeCards: [
          ...(s.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== i.decisionId && c.planId !== o.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...o.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${o.proposal.planId})`,
        apply: () => d
      }), this.publishedRevision = n, this.emit(), {
        ...o,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), o;
  }
  approveExecutionPlan(e) {
    const s = this.getAuthoritativeProject(), o = _i(s, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!o.ok) {
      if (o.replannedProposal && (this.activeExecutionPlan = o.replannedProposal), o.needsMeCard) {
        const m = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${o.code})`,
          apply: (I) => ({
            ...I,
            revision: m,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(I.pendingNeedsMeCards ?? []).filter(
                (x) => x.planId !== e.plan.planId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = m;
      }
      return this.emit(), o;
    }
    if (o.cancelled) {
      this.activeExecutionPlan = null;
      const m = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (I) => ({
          ...I,
          revision: m,
          updatedAt: i,
          pendingNeedsMeCards: (I.pendingNeedsMeCards ?? []).filter(
            (x) => x.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = m, this.emit(), o;
    }
    const n = this.allocateNextRevision(), r = {
      ...s,
      revision: n,
      updatedAt: i,
      ...o.updatedBudgetGuard ? { budgetGuard: o.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (m) => m.planId !== e.plan.planId
      )
    }, d = {
      ...o.approvedPlan,
      baseRevision: n
    }, c = _i(r, {
      plan: d,
      action: "approve_plan",
      timestampIso: i
    }), u = c.ok && !c.cancelled ? c.approvedPlan : d, h = c.ok && !c.cancelled ? c.approvalToken : o.approvalToken;
    return this.activeExecutionPlan = u, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${u.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = n, this.emit(), {
      ...o,
      approvedPlan: u,
      approvalToken: h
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
    const s = this.executionRequests, o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const r = o.get(n.stepId) ?? e(n, s.find((u) => u.stepId === n.stepId));
      o.set(n.stepId, r);
      const { result: d, ledger: c } = await r;
      return c && i.set(n.stepId, c), d;
    }, i);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await md(i, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const m of i.stepFingerprintCache ?? [])
      c.set(m.fingerprintSha256, m);
    for (const m of n.newCacheEntries)
      c.set(m.fingerprintSha256, m);
    const u = (i.pendingNeedsMeCards ?? []).filter(
      (m) => m.planId !== o.planId
    ), h = n.needsMeCard ? [...u, n.needsMeCard] : u;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (m) => ({
        ...m,
        revision: r,
        updatedAt: d,
        permissionMode: n.nextPermissionMode,
        costLedger: [...m.costLedger ?? [], ...n.newLedgerEntries.map((I) => s?.get(I.stepId) ?? I)],
        cycleSpentUsd: Number(
          (Math.max(
            m.cycleSpentUsd ?? 0,
            xi(m.costLedger)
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
    const e = this.getAuthoritativeProject(), s = (/* @__PURE__ */ new Date()).toISOString(), o = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: on({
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
        fingerprintSha256: on({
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
        fingerprintSha256: on({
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
        stepFingerprintCache: o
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
    const o = this.getAuthoritativeProject(), i = (o.conflictSessions ?? []).find(
      (m) => m.status === "open" || m.status === "escalated_manual"
    ), n = i && e.length === 1 ? fd(o, i, e[0], s) : gd(o, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    }, u = [
      ...(o.conflictSessions ?? []).filter(
        (m) => m.conflictId !== c.conflictId
      ),
      c
    ], h = [
      ...(o.pendingNeedsMeCards ?? []).filter(
        (m) => m.conflictId !== c.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (m) => ({
        ...m,
        revision: r,
        updatedAt: d,
        conflictSessions: u,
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
    const e = this.getAuthoritativeProject(), s = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", o = {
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
    return this.triggerMultiBotConflict([o, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const s = this.getAuthoritativeProject(), o = vd(s, e);
    if (!o.ok) {
      if (o.needsMeCard) {
        const c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${o.code})`,
          apply: (h) => ({
            ...h,
            revision: c,
            updatedAt: u,
            conflictSessions: (h.conflictSessions ?? []).map(
              (m) => m.conflictId === e.conflictId && m.status !== "resolved" ? {
                ...m,
                baseRevision: c,
                sourcePatches: m.sourcePatches.map((I) => ({
                  ...I,
                  expectedRevision: c
                })),
                candidates: m.candidates.map((I) => ({
                  ...I,
                  patchPayload: {
                    ...I.patchPayload,
                    expectedRevision: c
                  }
                }))
              } : m
            ),
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (m) => m.conflictId !== e.conflictId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = c, this.emit();
      }
      return o;
    }
    const i = this.allocateNextRevision(), n = i === o.project.revision ? o.project.conflictAuditLog : (o.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === o.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: i }) : c
    ), r = {
      ...o.project,
      revision: i,
      conflictAuditLog: n
    }, d = n?.[n.length - 1] ?? o.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${o.chosenCandidate.origin})`,
      apply: () => r
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...o,
      auditRecord: d,
      project: r
    };
  }
  rollbackConflictResolution(e) {
    const s = this.getAuthoritativeProject(), o = yd(s, e);
    if (!o.ok)
      return o;
    const i = this.allocateNextRevision(), n = {
      ...o.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...o,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const s = bd.parse(e), o = this.getAuthoritativeProject(), i = o.pendingNeedsMeCards ?? [], n = i.findIndex((h) => h.decisionId === s.decisionId), r = n >= 0 ? i.map((h, m) => m === n ? s : h) : [...i, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = o.id;
    this.history.patchSnapshots((h) => h.id !== u ? h : {
      ...h,
      revision: d,
      updatedAt: c,
      pendingNeedsMeCards: r
    }), this.publishedRevision = d, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const s = this.getAuthoritativeProject();
    if (!(s.pendingNeedsMeCards ?? []).some((r) => r.decisionId === e))
      return;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = s.id;
    this.history.patchSnapshots((r) => r.id !== n ? r : {
      ...r,
      revision: o,
      updatedAt: i,
      pendingNeedsMeCards: (r.pendingNeedsMeCards ?? []).filter(
        (d) => d.decisionId !== e
      )
    }), this.publishedRevision = o, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const o = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: o,
        updatedAt: i,
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== e
        )
      })
    }), this.publishedRevision = o, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const s = this.getAuthoritativeProject();
    return s.collaborationRoom ? s.collaborationRoom : It(
      e.length > 0 ? e : wt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const o = this.getAuthoritativeProject(), i = o.collaborationRoom ?? It(
      wt(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: s?.roomMode ?? i.roomMode,
      linkedBotIds: s?.linkedBotIds ? [...s.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === o.id ? {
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
    const s = Array.isArray(e) ? e : [];
    this.discoveredBots = s;
    const o = this.getAuthoritativeProject(), i = o.collaborationRoom, n = { ...It(
      s,
      i?.messages,
      i?.defaultResponderBotId ?? o.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: d } = n, c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((h) => h.id === o.id ? {
      ...h,
      revision: c,
      updatedAt: u,
      linkedBotIds: r,
      defaultResponderBotId: d,
      collaborationRoom: {
        ...n,
        messages: h.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: h.collaborationRoom?.executedActionBatchKeys
      }
    } : h), this.publishedRevision = c, this.emit(), n;
  }
  markTerminalHistoryPaired(e, s) {
    let o = this.pairedTerminalHistoryIds.get(e);
    o || (o = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, o)), o.add(s);
  }
  isTerminalHistoryMessagePaired(e, s) {
    return this.pairedTerminalHistoryIds.get(e)?.has(s) ?? !1;
  }
  recordMessageActionPayload(e, s, o) {
    if (!o) return;
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(s, o);
  }
  getMessageActionPayload(e, s, o) {
    const i = o?.get(s.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (n) return n;
    const r = ro(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return ro(so(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, o, i = !1) {
    if (!ct(o) || o.senderType !== "bot")
      return;
    const n = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), r = Bt(o), d = o.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = i ? oo(
      o.senderType,
      o.senderId,
      so(o.content).displayText || o.content
    ) : void 0, h = s.filter((m) => {
      if (m.messageId === o.messageId || c?.has(m.messageId) || m.senderType !== "bot" || m.senderId !== o.senderId || At(m) || ct(m) || !hn(m)) return !1;
      const I = m.turnTrace?.turnId;
      if (!!(I && !I.startsWith("side_") && !I.startsWith("msg_orca_history_"))) {
        if (I !== d) return !1;
      } else if (!Ms(r, Bt(m)) || i && u && oo(
        m.senderType,
        m.senderId,
        so(m.content).displayText || m.content
      ) !== u)
        return !1;
      return (Date.parse(m.createdAtIso) || 0) >= n - Kt;
    });
    if (h.length !== 0)
      return h.find((m) => (Date.parse(m.createdAtIso) || 0) >= n) ?? h[0];
  }
  appendCollaborationMessages(e, s = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const i = e.map((m) => yt.parse(m)), n = this.getCollaborationRoom(s), r = this.getAuthoritativeProject().id, d = [];
    for (const m of i) {
      if (ct(m) && m.turnTrace?.state === "working") {
        const I = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...n.messages, ...d],
          m
        );
        if (I) {
          this.markTerminalHistoryPaired(r, I.messageId), this.recordConvergedLinks(r, [{
            fromId: m.messageId,
            fromTurnId: m.turnTrace?.turnId,
            toId: I.messageId,
            toTurnId: I.turnTrace?.turnId,
            fromBatchKey: lt(m),
            toBatchKey: lt(I)
          }]);
          continue;
        }
      }
      d.push(m);
    }
    if (d.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), this.getCollaborationRoom(s);
    const c = {
      ...n,
      messages: [...n.messages, ...d]
    }, u = this.allocateNextRevision(), h = (/* @__PURE__ */ new Date()).toISOString();
    return o ? this.history.execute({
      label: "追加协作消息",
      apply: (m) => ({
        ...m,
        revision: u,
        updatedAt: h,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((m) => {
      if (m.id !== r) return m;
      const I = m.collaborationRoom ?? It(s, [], m.defaultResponderBotId);
      return {
        ...m,
        updatedAt: h,
        revision: u,
        collaborationRoom: { ...I, messages: [...I.messages, ...d] }
      };
    }), this.publishedRevision = u, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const s = (o) => o.map(({ botId: i, state: n, activeSummary: r, activeChatId: d, activeSessionCount: c, lastActivityAtIso: u }) => ({
      botId: i,
      state: n,
      activeSummary: r,
      activeChatId: d,
      activeSessionCount: c,
      hasActivityIso: !!u
    }));
    JSON.stringify(s(this.teamLiveStatus)) !== JSON.stringify(s(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, s) {
    const o = this.getAuthoritativeProject().collaborationRoom;
    if (!o) return;
    const i = o.messages.find((c) => c.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, r = this.convergedMessageTargets.get(n);
    if (!r) return;
    let d = r.get(e) ?? (s ? r.get(`turn:${s}`) : void 0);
    for (let c = 0; c < 4 && d; c += 1) {
      const u = o.messages.find((h) => h.messageId === d);
      if (u) return u;
      d = r.get(d);
    }
  }
  recordConvergedLinks(e, s) {
    if (s.length === 0) return;
    let o = this.convergedMessageTargets.get(e);
    o || (o = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, o));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (r, d) => {
      if (!r || !d || r === d) return;
      let c = i.get(r);
      c || (c = /* @__PURE__ */ new Set(), i.set(r, c)), c.add(d);
      let u = i.get(d);
      u || (u = /* @__PURE__ */ new Set(), i.set(d, u)), u.add(r);
    };
    for (const r of s)
      o.set(r.fromId, r.toId), r.fromTurnId && !r.fromTurnId.startsWith("side_") && !r.fromTurnId.startsWith("msg_orca_history_") && o.set(`turn:${r.fromTurnId}`, r.toId), n(r.fromBatchKey, r.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...s) {
    const o = /* @__PURE__ */ new Set(), i = [];
    for (const r of s)
      r && !o.has(r) && (o.add(r), i.push(r));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const r = i.shift(), d = n?.get(r);
      if (d)
        for (const c of d)
          o.has(c) || (o.add(c), i.push(c));
    }
    return [...o];
  }
  isConvergedBatchSettled(e, s, o) {
    if (s.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const i = o?.turnTrace?.actionExecution, n = i?.status, r = dt(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !r)
      return !0;
    const d = e.collaborationRoom?.executedActionBatchKeys;
    return !!(d?.length && n !== "proposed" && !r && s.some((c) => d.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const o = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = o.tracks.flatMap(
      (P) => P.clips.map((L) => L.mediaRef.uri)
    ), r = (P) => P.messageId.startsWith("msg_orca_history_") || !!P.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (P) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(P.messageId))
        return !0;
      if (P.senderType !== "bot" || !P.content.trim()) return !1;
      const L = P.turnTrace?.state;
      if (!(L === void 0 || L === "done" || L === "blocked" || L === "interrupted")) return !1;
      const Z = Bt(P), X = Date.parse(P.createdAtIso) || 0, Y = P.turnTrace?.turnId, he = !!(Y && !Y.startsWith("side_") && !Y.startsWith("msg_orca_history_"));
      return i.messages.some((ee) => {
        if (ee.senderType !== "bot" || ee.senderId !== P.senderId || !ct(ee)) return !1;
        const ge = Bt(ee), te = ee.turnTrace?.startedAtMs ?? (Date.parse(ee.createdAtIso) || 0);
        if (ee.turnTrace?.state === "working")
          return he ? Y === ee.turnTrace?.turnId : Ms(ge, Z) && te <= X + Kt;
        if (ee.turnTrace?.state === "done") {
          const V = ee.turnTrace.completedAtMs ?? (Date.parse(ee.createdAtIso) || te);
          return Ms(ge, Z) && te <= X + Kt && X <= V + Zi;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const P of e) {
      P.turnTrace?.turnId && c.set(P.messageId, P.turnTrace.turnId);
      const L = P.senderType === "bot" ? "assistant" : P.senderType, K = L === "assistant" ? nn(L, P.content) : null, Z = !!(P.readOnlySideChat || P.turnTrace?.turnId?.startsWith("side_")), X = !r(P) || d(P), Y = !Z && X && K && K.actions.length === 0 && K.warnings.length === 0 ? an(K.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], he = P.turnTrace?.actionExecution?.pendingActions?.length ? P.turnTrace.actionExecution.pendingActions : K?.actions.length ? K.actions : Y, ee = ro(he);
      ee && u.set(P.messageId, ee);
    }
    const h = e.flatMap(({ turnTrace: P, ...L }) => {
      const K = L.senderType === "bot" ? "assistant" : L.senderType, Z = L.orcaChatId ?? P?.orcaChatId, X = Z ? { orcaChatId: Z } : {}, Y = {
        ...Z ? { orcaChatId: Z } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!(L.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const V = nn(K, L.content)?.content?.trim();
        if (!V) return [];
        const re = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...Y
        } : void 0;
        return [yt.parse({
          ...L,
          ...X,
          readOnlySideChat: !0,
          content: V,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if (K === "assistant" && s?.proposeActions) {
        const te = nn(K, L.content), V = P?.actionExecution?.pendingActions ?? te?.actions ?? [], re = P?.actionExecution?.warnings ?? te?.warnings ?? [], Be = { ...L, turnTrace: P }, Ye = !r(Be) || d(Be), et = te && Ye && V.length === 0 && re.length === 0 ? an(te.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], ut = V.length > 0 ? V : et;
        if (te && (ut.length || re.length)) {
          const We = {
            batchKey: cs(L.messageId, L.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: ut.length,
            summaryZh: ut.length ? "待确认提案" : "未应用时间轴动作",
            status: ut.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: ut
          };
          return [yt.parse({
            ...L,
            ...X,
            roomMessageId: te.roomMessageId ?? L.roomMessageId,
            content: te.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? L.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...Y,
              actionExecution: We
            }
          })];
        }
      }
      const ee = Id(K, L.content);
      if (!ee) return [];
      const ge = !!(P && (Z || P.state === "working"));
      return [yt.parse({
        ...L,
        ...X,
        ...ee,
        ...ge ? { turnTrace: { ...P, ...Y } } : {}
      })];
    });
    if (h.length === 0) return;
    const m = this.getAuthoritativeProject(), I = m.id, x = this.projectLoadEpoch, k = this.getCollaborationRoom(), y = (P) => {
      const L = this.getMessageActionPayload(I, P, u);
      return oo(
        P.senderType,
        P.senderId,
        L ? JSON.stringify([P.content, L]) : P.content
      );
    }, R = ({ senderType: P, senderId: L, content: K }) => oo(P, L, K), A = ({ senderType: P, senderId: L, roomMessageId: K }) => K && `${P}:${L}:${K.toLowerCase()}`, S = new Map(h.map((P) => [P.messageId, P])), B = new Map(k.messages.map((P) => [P.messageId, P])), N = k.messages.filter((P) => P.turnTrace?.state !== "working"), H = new Set(N.map(A)), U = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), F = (P, L, K) => {
      const Z = P.get(L);
      Z ? Z.push(K) : P.set(L, [K]);
    };
    for (const P of N) {
      const L = y(P), K = R(P);
      if (F(U, L, P), F(l, K, P), !P.roomMessageId || P.readOnlySideChat) {
        const Z = !!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(I, P, u));
        Z || F(Q, L, P), (P.readOnlySideChat || !Z) && F(j, K, P);
      }
    }
    const G = (P, L) => {
      if (L.senderType !== "bot" || !L.content.trim() || L.senderId !== P.senderId) return !1;
      const K = Bt(P), Z = Bt(L), X = P.turnTrace?.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Y = Date.parse(L.createdAtIso) || 0, he = At(L), ee = hn(L);
      if (ct(P)) {
        if (!ee || he && (!K || Z !== K)) return !1;
        const te = L.messageId.startsWith("vg_bot_") ? L.messageId.slice(7) : void 0, V = L.turnTrace?.turnId ?? c.get(L.messageId) ?? te;
        return V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_") ? V === P.turnTrace?.turnId : Ms(K, Z) && X <= Y + Kt;
      }
      if (he) {
        if (!ee && L.turnTrace?.state !== "working") return !1;
        const te = !!(L.turnTrace?.turnId && L.turnTrace.turnId === P.turnTrace?.turnId);
        return (K && Z ? K === Z : !K && !Z || te) && X <= Y + Kt;
      }
      return ee ? (!!(K && Z) && K === Z || R(L) === R(P)) && X <= Y + Kt : !1;
    }, de = /* @__PURE__ */ new Set(), fe = /* @__PURE__ */ new Set(), Ce = /* @__PURE__ */ new Set(), ne = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Set(), Re = [], D = [];
    for (const P of h) {
      const L = B.get(P.messageId);
      if (L && L.turnTrace?.state !== "working") {
        ne.add(P.messageId);
        continue;
      }
      const K = A(P);
      if (K && H.has(K)) {
        ne.add(P.messageId);
        continue;
      }
      const Z = Date.parse(P.createdAtIso) || 0, X = y(P), Y = R(P), he = this.getMessageActionPayload(I, P, u), ee = K ? [
        ...Q.get(X) ?? [],
        ...he ? [] : j.get(Y) ?? []
      ] : [
        ...U.get(X) ?? [],
        ...P.readOnlySideChat ? l.get(Y) ?? [] : []
      ];
      if (ee.length > 0) {
        const V = k.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || S.has(re.messageId) || we.has(re.messageId) || !ct(re) && !At(re) || !G(re, P)) return !1;
          const Be = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return Z < Be ? !1 : ee.every((Ye) => {
            const et = Ye.turnTrace?.completedAtMs ?? (Date.parse(Ye.createdAtIso) || 0);
            return et < Be && Z > et || this.isTerminalHistoryMessagePaired(I, Ye.messageId);
          });
        });
        if (!V) {
          ne.add(P.messageId);
          continue;
        }
        we.add(V.messageId);
      }
      if (!hn(P) || At(P)) continue;
      const ge = Bt(P), te = N.find((V) => {
        if (V.senderType !== "bot" || V.senderId !== P.senderId || At(V) || V.turnTrace?.state !== "done" || !ct(V) || V.roomMessageId && P.roomMessageId && V.roomMessageId.toLowerCase() !== P.roomMessageId.toLowerCase() || this.getMessageActionPayload(I, V, u) !== he) return !1;
        const Be = Bt(V), Ye = V.turnTrace.startedAtMs ?? (Date.parse(V.createdAtIso) || 0), et = V.turnTrace.completedAtMs ?? (Date.parse(V.createdAtIso) || Ye);
        return R(V) !== Y || !Ms(Be, ge) || Ye > Z + Kt || Z > et + Zi ? !1 : !k.messages.some((je) => {
          if (je.senderType !== "bot" || je.turnTrace?.state !== "working" || S.has(je.messageId) || !ct(je) && !At(je)) return !1;
          const We = je.turnTrace.startedAtMs ?? (Date.parse(je.createdAtIso) || 0);
          return We > et && Z >= We && G(je, P);
        });
      });
      if (te) {
        Ce.add(P.messageId), ne.add(P.messageId), this.markTerminalHistoryPaired(I, P.messageId);
        const V = lt(te), re = lt(P);
        D.push({
          fromId: P.messageId,
          fromTurnId: P.turnTrace?.turnId,
          toId: te.messageId,
          toTurnId: te.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: V
        }), this.isConvergedBatchSettled(m, [V], te) && Re.push(re);
      }
    }
    const E = /* @__PURE__ */ new Set();
    for (const P of k.messages) {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || S.has(P.messageId)) continue;
      const L = ct(P);
      if (!At(P) && !L) continue;
      const K = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Z = h.filter((Y) => {
        if (ne.has(Y.messageId)) return !1;
        if (L) {
          const he = Y.turnTrace?.turnId ?? c.get(Y.messageId);
          if (!!!(he && !he.startsWith("side_") && !he.startsWith("msg_orca_history_")) && E.has(Y.messageId))
            return !1;
        }
        return G(P, Y);
      }), X = Z.find((Y) => (Date.parse(Y.createdAtIso) || 0) >= K) ?? Z[0];
      X && (de.add(P.messageId), fe.add(X.messageId), this.markTerminalHistoryPaired(I, X.messageId), L && E.add(X.messageId), D.push({
        fromId: P.messageId,
        fromTurnId: P.turnTrace?.turnId,
        toId: X.messageId,
        toTurnId: X.turnTrace?.turnId,
        fromBatchKey: lt(P),
        toBatchKey: lt(X)
      }));
    }
    this.recordConvergedLinks(I, D);
    const J = de.size > 0 ? k.messages.filter((P) => !de.has(P.messageId)) : k.messages, Ee = new Map(J.map((P) => [P.messageId, P])), Ne = new Set(J.map(({ messageId: P }) => P)), _e = new Set(J.map(A)), Xe = new Set(J.map(y)), Ke = new Set(J.map(R)), ze = new Set(
      J.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        if (!!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(I, P, u)) && !P.readOnlySideChat) return [];
        const K = [y(P)];
        return P.readOnlySideChat && K.push(R(P)), K;
      })
    ), ke = /* @__PURE__ */ new Map(), ps = h.filter((P) => {
      if (Ce.has(P.messageId)) return !1;
      const L = Ee.get(P.messageId);
      if (L)
        return (L.turnTrace?.state !== P.turnTrace?.state || L.content !== P.content || L.orcaChatId !== P.orcaChatId) && ke.set(P.messageId, P), !1;
      const K = A(P), Z = y(P), X = R(P), Y = !!this.getMessageActionPayload(I, P, u), he = fe.has(P.messageId);
      return Ne.has(P.messageId) || K && _e.has(K) || !he && (K ? ze.has(Z) || !Y && ze.has(X) : Xe.has(Z) || P.readOnlySideChat && Ke.has(X)) ? !1 : (Ne.add(P.messageId), _e.add(K), Xe.add(Z), Ke.add(X), (!K || P.readOnlySideChat) && (ze.add(Z), P.readOnlySideChat && ze.add(X)), !0);
    });
    for (const P of [...ps, ...ke.values()])
      this.recordMessageActionPayload(
        I,
        P.messageId,
        this.getMessageActionPayload(I, P, u)
      );
    if (ps.length || ke.size > 0 || de.size > 0 || Re.length > 0) {
      const P = this.allocateNextRevision(), L = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((K) => {
        if (K.id !== I) return K;
        const Z = K.collaborationRoom ?? It(
          wt(K.defaultResponderBotId),
          [],
          K.defaultResponderBotId
        ), X = de.size > 0 ? Z.messages.filter((ge) => !de.has(ge.messageId)) : Z.messages, he = [...ke.size > 0 ? X.map((ge) => ke.get(ge.messageId) ?? ge) : X, ...ps].map((ge) => ({
          message: ge,
          timestamp: Date.parse(ge.createdAtIso) || 0
        }));
        he.sort((ge, te) => ge.timestamp - te.timestamp);
        const ee = Re.length > 0 ? [.../* @__PURE__ */ new Set([...Z.executedActionBatchKeys ?? [], ...Re])] : Z.executedActionBatchKeys;
        return {
          ...K,
          revision: P,
          updatedAt: L,
          collaborationRoom: {
            ...Z,
            ...ee ? { executedActionBatchKeys: ee } : {},
            messages: he.map(({ message: ge }) => ge)
          }
        };
      }), Re.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = P, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const ws = () => this.isCurrentProject(I, x) && (s.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: L, readOnlySideChat: K } of h) {
      if (!ws()) break;
      if (K || L?.turnId?.startsWith("side_") || !dt(L?.actionExecution)) continue;
      const X = this.getCollaborationRoom().messages.find((Be) => Be.messageId === P);
      if (!X) continue;
      const Y = X.turnTrace?.actionExecution;
      if (!dt(Y) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(I, Y?.batchKey ?? "", lt(X)),
        X
      )) continue;
      const he = !!Y?.pendingActions?.some(({ type: Be }) => Be === "import_local_media"), ee = P.startsWith("msg_orca_history_") || !!L?.turnId?.startsWith("msg_orca_history_"), ge = fe.has(P) || !!this.pairedTerminalHistoryIds.get(I)?.has(P), te = ee && !ge;
      if (te && !he)
        continue;
      const V = te ? Y.pendingActions.filter(({ type: Be }) => Be === "import_local_media") : Y.pendingActions, re = !te && (he ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        X,
        Y,
        V,
        re ? s.importMedia : void 0,
        s.prepareMedia,
        !re,
        ws
      );
    }
  }
  async receiveChatActionReply(e, s, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && ct(e) && !i.collaborationRoom?.messages.some((U) => U.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const r = !!(n && n.messageId !== e.messageId), d = cs(e.turnTrace.turnId, e.messageId), c = n ? lt(n) : void 0;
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
    const { displayText: h, actions: m, warnings: I } = so(e.content), x = m.length === 0 && I.length === 0 ? an(h, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap((U) => U.clips.map((l) => l.mediaRef.uri))
    }) : m, k = ro(x);
    if (!x.length && !I.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const y = r && c ? c : d, R = i.permissionMode === "plan_only", A = R ? x : x.filter((U) => U.type === "propose_ai_generation"), S = {
      batchKey: y,
      appliedCount: 0,
      skippedCount: I.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: I,
      pendingActions: A
    }, B = r && n ? n : e, N = B.turnTrace ?? e.turnTrace, H = {
      ...B,
      content: h || (r ? B.content : "已收到时间轴动作。"),
      turnTrace: {
        ...N,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : N.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.intermediateMedia ? { intermediateMedia: e.turnTrace.intermediateMedia } : {},
        ...e.turnTrace.needMeSnapshots ? { needMeSnapshots: e.turnTrace.needMeSnapshots } : {},
        ...e.turnTrace.thinkingSummary !== void 0 ? { thinkingSummary: e.turnTrace.thinkingSummary } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: S
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, k), r && this.recordMessageActionPayload(i.id, e.messageId, k), !R || o ? this.applyChatActions(H, S, x, s, o, R) : (this.commitChatActions(i, H, S), !0);
  }
  async adoptChatActions(e, s, o) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((d) => d.messageId === e), r = n?.turnTrace?.actionExecution;
    n && r?.pendingActions && dt(r) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, s, o);
  }
  async applySinglePendingMedia(e, s, o, i, n, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((ne) => ne.messageId === e), h = u?.turnTrace?.actionExecution, m = h?.pendingMediaAuthorizations?.find((ne) => ne.requestId === s);
    if (!u || !h || !m) return { succeeded: !1 };
    const { filePath: I, targetTrack: x, startFrame: k, startSec: y, title: R, replaceTrack: A, parentDir: S } = m, B = {
      type: "import_local_media",
      filePath: I,
      targetTrack: x,
      startFrame: k,
      startSec: y,
      title: R,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, N = async (ne, we) => {
      const Re = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Re.collaborationRoom?.messages.find((ke) => ke.messageId === e) ?? u, E = D.turnTrace?.actionExecution ?? h, J = we ? await Ki([B], n, E.batchKey) : void 0;
      if (!d()) return { succeeded: !1 };
      const Ee = this.getAuthoritativeProject(), Ne = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Ee.collaborationRoom?.messages.find((ke) => ke.messageId === e) ?? D, _e = Ne.turnTrace?.actionExecution ?? E;
      if (!_e.pendingMediaAuthorizations?.some((ke) => ke.requestId === s))
        return { succeeded: !1 };
      const Xe = J ? (_e.pendingMediaAuthorizations ?? []).filter((ke) => ke.requestId !== s).concat(J.pending) : _e.pendingMediaAuthorizations, Ke = [..._e.pendingActions ?? [], ...J?.ready ?? []], ze = Ke.length + (Xe?.length ?? 0);
      return this.commitChatActions(Ee, Ne, {
        ..._e,
        pendingMediaAuthorizations: Xe,
        pendingActions: Ke,
        proposalCount: ze,
        status: _e.appliedCount > 0 ? "applied" : ze ? "proposed" : "skipped",
        skippedCount: _e.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([..._e.warnings ?? [], ne, ...J?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = Qu(c, m);
    if (H) return await N(H);
    const U = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!U.ok) return await N(U.error, U.refresh);
    const l = this.getAuthoritativeProject(), Q = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((ne) => ne.messageId === e) ?? u, j = Q.turnTrace?.actionExecution ?? h;
    if (!j.pendingMediaAuthorizations?.some((ne) => ne.requestId === s))
      return { succeeded: !1 };
    const F = dn(l, [{ action: B, media: U.media }], s), G = bt(F.project);
    if (!F.appliedCount || !G.valid)
      return await N(F.warnings[0] ?? G.issues[0]?.message ?? "无法插入目标轨道。");
    const de = (j.pendingMediaAuthorizations ?? []).filter((ne) => ne.requestId !== s), fe = (j.pendingActions?.length ?? 0) + de.length;
    let Ce;
    return this.commitChatActions(F.project, Q, {
      ...j,
      pendingMediaAuthorizations: de,
      proposalCount: fe,
      appliedCount: j.appliedCount + F.appliedCount,
      summaryZh: F.summaryZh,
      status: "applied"
    }, () => {
      const ne = i({ requestId: s, authorizeDirectory: o });
      return ne.ok ? !0 : (Ce = ne, !1);
    }), Ce ? await N(Ce.error, Ce.refresh) : { succeeded: !0, parentDir: S };
  }
  async confirmChatMedia(e, s, o, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((k) => k.messageId === e), h = u?.turnTrace?.actionExecution, m = h?.pendingMediaAuthorizations?.find((k) => k.requestId === s);
    if (!i || !r || !u || !h || !m) return;
    const I = this.collectMessageBatchLockKeys(d.id, u, h.batchKey);
    if (!this.tryAcquireBatchLocks(I)) return;
    const x = () => this.isCurrentChatSession(d.id, c);
    try {
      const k = await this.applySinglePendingMedia(e, s, o, i, n, r, x);
      if (!k.succeeded || !o || !k.parentDir || !x()) return;
      const R = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], A = (N) => {
        const H = N.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, S = A(k.parentDir), B = R.filter((N) => N.requestId !== s && A(N.parentDir) === S).map((N) => N.requestId);
      for (const N of B) {
        if (!x()) break;
        const H = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, N, !1, i, n, r, x);
      }
    } finally {
      this.releaseBatchLocks(I);
    }
  }
  async confirmAllChatMedia(e, s, o, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((y) => y.messageId === e), h = u?.turnTrace?.actionExecution;
    if (!u || !h) return;
    const m = (h.pendingMediaAuthorizations?.length ?? 0) > 0, I = dt(h);
    if (!m && !I || m && (!o || !n)) return;
    const x = this.collectMessageBatchLockKeys(d.id, u, h.batchKey);
    if (!this.tryAcquireBatchLocks(x)) return;
    const k = () => this.isCurrentChatSession(d.id, c);
    try {
      const y = (h.pendingMediaAuthorizations ?? []).map((S) => S.requestId);
      for (const S of y) {
        if (!k()) break;
        const B = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(B, S, s, o, i, n, k);
      }
      if (!k()) return;
      const R = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId), A = R?.turnTrace?.actionExecution;
      R && A && A.pendingActions && dt(A) && await this.applyChatActionsUnlocked(R, A, A.pendingActions, r, i, !1, k);
    } finally {
      this.releaseBatchLocks(x);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const s = this.history.current.collaborationRoom?.messages.find((o) => o.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return s !== void 0 && this.canUndoChatActions(s) && this.undo();
  }
  collectMessageBatchLockKeys(e, s, o) {
    const i = this.findConvergedCollaborationMessage(s.messageId, s.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      o,
      cs(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      i ? lt(i) : void 0
    ).map((r) => JSON.stringify([e, r]));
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
    const o = this.getAuthoritativeProject(), i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      o.id,
      s.batchKey,
      cs(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? lt(i) : void 0
    );
    return this.isConvergedBatchSettled(o, n, i) ? { settled: !0 } : { settled: !1, current: o, canonical: i };
  }
  async applyChatActions(e, s, o, i, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.collectMessageBatchLockKeys(c.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(u)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, o, i, n, r, d);
    } finally {
      this.releaseBatchLocks(u);
    }
  }
  async applyChatActionsUnlocked(e, s, o, i, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: h, pending: m, warnings: I } = await Ki(o, n, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: k, warnings: y } = r ? { edits: [], warnings: [] } : await Wu(h, i);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const R = this.resolvePostAwaitChatActionTarget(e, s);
    if (R.settled) return !0;
    const { current: A, canonical: S } = R;
    if (!S && this.convergedMessageTargets.get(A.id)?.has(e.messageId))
      return !0;
    const B = !!(S && S.messageId !== e.messageId), N = S?.turnTrace?.actionExecution ?? s, H = S ? B ? {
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
        actionExecution: N
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: N
      } : void 0
    } : {
      ...S,
      ...e,
      turnTrace: e.turnTrace ? {
        ...S.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: S.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : S.turnTrace
    } : e, U = dn(A, k, N.batchKey), l = r ? h : h.filter((G) => G.type === "propose_ai_generation"), Q = [...N.pendingMediaAuthorizations ?? [], ...m], j = l.length + Q.length, F = N.appliedCount + U.appliedCount;
    return this.commitChatActions(U.project, H, {
      ...N,
      appliedCount: F,
      proposalCount: j,
      pendingActions: l,
      pendingMediaAuthorizations: Q,
      skippedCount: N.skippedCount + I.length + y.length + U.skippedCount,
      warnings: [...N.warnings ?? [], ...I, ...y, ...U.warnings],
      summaryZh: U.appliedCount ? U.summaryZh : F ? N.summaryZh : j ? "待确认提案" : "未应用时间轴动作",
      status: F ? "applied" : j ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, o, i) {
    const n = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const y = bt(e);
      y.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...y.issues.map(({ code: R, message: A }) => `${R}: ${A}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), h = !dt(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      cs(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [o.batchKey], m = (y, R) => {
      if (y.id !== e.id) return y;
      const A = y.collaborationRoom ?? { ...r, messages: [] }, S = { ...s, turnTrace: { ...s.turnTrace, actionExecution: R } };
      return {
        ...y,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...h])],
          messages: A.messages.some((B) => B.messageId === s.messageId) ? A.messages.map((B) => B.messageId === s.messageId ? S : B) : [...A.messages, S]
        }
      };
    }, I = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, x = m(n, I), k = ns.parse(m(e, o));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(k), this.history.patchSnapshots((y) => m(y, I)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => k }, x), this.publishedRevision = d, this.selectedClipId = k.selectedClipId ?? null, this.playhead = { ...k.playhead }, o.status === "applied") {
        const y = is(n, k);
        y && this.choreographer.startChoreography(
          y,
          this.resolveChoreographyActor(n, k, {
            botId: s.senderId !== "bot" ? s.senderId : s.routedToBotIds[0],
            displayName: s.senderName
          }),
          !1
        );
      }
      this.syncChoreographerLiveState(k), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, s, o) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((y) => y.messageId === e);
    if (!n?.turnTrace) return;
    const r = o?.preservePreviousMediaAuth !== !1, d = /* @__PURE__ */ new Map();
    if (r) {
      for (const y of n.turnTrace.intermediateMedia ?? [])
        y.authorized && y.playbackUrl && d.set(y.sourceUriOrPath, y);
      for (const y of n.turnTrace.activitySteps ?? [])
        for (const R of y.mediaItems ?? [])
          R.authorized && R.playbackUrl && !d.has(R.sourceUriOrPath) && d.set(R.sourceUriOrPath, R);
    }
    const c = (y) => {
      if (!r || y.authorized && y.playbackUrl) return y;
      const R = d.get(y.sourceUriOrPath);
      return R?.playbackUrl ? {
        ...y,
        authorized: !0,
        playbackUrl: R.playbackUrl,
        ...R.mimeType && !y.mimeType ? { mimeType: R.mimeType } : {},
        ...R.sizeBytes !== void 0 && y.sizeBytes === void 0 ? { sizeBytes: R.sizeBytes } : {}
      } : y;
    }, u = o?.trace ? {
      ...o.trace,
      ...o.trace.intermediateMedia ? { intermediateMedia: o.trace.intermediateMedia.map(c) } : {},
      ...o.trace.activitySteps ? {
        activitySteps: o.trace.activitySteps.map(
          (y) => y.mediaItems?.length ? { ...y, mediaItems: y.mediaItems.map(c) } : y
        )
      } : {}
    } : void 0, h = {
      ...n,
      content: o?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...u,
        state: s,
        ...s === "interrupted" && o?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!o?.trace?.activitySteps && s === "interrupted" && n.turnTrace.activitySteps?.length ? {
          activitySteps: n.turnTrace.activitySteps.map(
            (y) => y.state === "running" ? { ...y, state: "interrupted" } : y
          )
        } : {},
        toolCalls: o?.toolCalls ?? n.turnTrace.toolCalls.map(
          (y) => s === "interrupted" && y.status === "running" ? { ...y, status: "interrupted" } : y
        )
      }
    };
    if (h.content === n.content && JSON.stringify(h.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const m = yt.parse(h), I = this.allocateNextRevision(), x = (/* @__PURE__ */ new Date()).toISOString(), k = (y) => {
      const R = y.collaborationRoom;
      return y.id !== i.id || !R?.messages.some((A) => A.messageId === e) ? y : {
        ...y,
        revision: I,
        updatedAt: x,
        collaborationRoom: { ...R, messages: R.messages.map((A) => A.messageId === e ? m : A) }
      };
    };
    o?.recordHistory === !1 ? this.history.patchSnapshots(k) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: k }), this.publishedRevision = I, this.syncChoreographerLiveState(), this.emit();
  }
  setActivePendingMessageIds(e) {
    this.hasActivePendingTracker = !0, this.activePendingMessageIds = new Set(e);
  }
  ingestLiveMcpEventToChatAndCursors(e, s) {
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
    const r = i.messages, d = (e.turnTag ? [...r].reverse().find((h) => h.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (h) => h.senderType === "bot" && h.turnTrace?.state === "working" && (!e.botId || h.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], u = [...d.turnTrace.intermediateMedia ?? []];
    if (s) {
      const h = u.findIndex((m) => m.sourceUriOrPath === s.sourceUriOrPath);
      if (h >= 0 ? u[h] = { ...u[h], ...s } : u.push(s), e.phase === "media") {
        const m = `mcp_media_${e.eventId}`;
        c.some((I) => I.stepId === m) || c.push({
          stepId: m,
          kind: "media",
          label: s.caption || s.displayName,
          state: "info",
          mediaItems: [s],
          timestampIso: e.timestampIso
        });
      }
    }
    if (e.phase === "start" || e.phase === "progress" || e.phase === "complete") {
      const h = c.map((I) => I.kind === "tool" && I.toolName === e.toolName && I.state === "running").lastIndexOf(!0), m = {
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
      } : c.some((I) => I.stepId === m.stepId) || c.push(m);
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
  updateMessageIntermediateMedia(e, s) {
    const i = this.getAuthoritativeProject().collaborationRoom?.messages.find((c) => c.messageId === e);
    if (!i?.turnTrace) return;
    const n = i.turnTrace.intermediateMedia ?? [], r = n.some((c) => c.sourceUriOrPath === s.sourceUriOrPath) ? n.map(
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? mn(c, s) : c
    ) : [...n, mn(null, s)], d = i.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (u) => u.sourceUriOrPath === s.sourceUriOrPath ? mn(u, s) : u
        )
      } : c
    );
    this.updateCollaborationMessageTurnState(e, i.turnTrace.state, {
      recordHistory: !1,
      preservePreviousMediaAuth: !1,
      trace: {
        intermediateMedia: r,
        ...d ? { activitySteps: d } : {}
      }
    });
  }
  resolveNativeNeedMeInProject(e, s, o) {
    const i = this.getAuthoritativeProject(), n = {
      ...e,
      status: "resolved",
      selectedSummary: s,
      resolvedAtIso: o
    }, r = e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`, d = {
      stepId: `needme_${r}`,
      kind: "need_me",
      label: `已确认：${s}`,
      state: "completed",
      needMeSnapshot: n,
      timestampIso: o
    }, c = i.collaborationRoom?.messages ?? [], u = [...c].reverse().find(
      (y) => y.turnTrace?.needMeSnapshots?.some(
        (R) => (R.snapshotId ?? `${R.source}:${R.itemId ?? R.gateId ?? R.approvalId ?? R.sessionId ?? R.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((y) => y.senderType === "bot" && y.senderId === e.botId) : void 0) ?? [...c].reverse().find((y) => y.senderType === "bot");
    if (!u) {
      const y = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), R = yt.parse({
        messageId: `msg_needme_${lo(`${r}:${o}`).slice(0, 12)}_${y}`,
        senderType: "system",
        senderId: e.botId ?? "orca-orchestration",
        senderName: e.botName ?? (e.botId || "Orca 协作审批"),
        content: `已确认「${e.title || e.question}」：${s}`,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: "desktop-standalone",
        createdAtIso: o,
        turnTrace: {
          turnId: `needme_${y}`,
          state: "done",
          toolCalls: [],
          activitySteps: [d],
          needMeSnapshots: [n],
          completedAtMs: Date.parse(o) || Date.now()
        }
      }), A = this.allocateNextRevision(), S = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((B) => {
        if (B.id !== i.id) return B;
        const N = B.collaborationRoom ?? It(
          wt(B.defaultResponderBotId),
          [],
          B.defaultResponderBotId
        );
        return {
          ...B,
          revision: A,
          updatedAt: S,
          collaborationRoom: {
            ...N,
            messages: [...N.messages, R]
          }
        };
      }), this.publishedRevision = A, this.syncChoreographerLiveState(), this.emit();
      return;
    }
    const h = u.turnTrace ?? {
      turnId: u.messageId,
      state: "done"
    }, m = [...h.needMeSnapshots ?? []], I = m.findIndex(
      (y) => (y.snapshotId ?? `${y.source}:${y.itemId ?? y.gateId ?? y.approvalId ?? y.sessionId ?? y.question}`) === r
    );
    I >= 0 ? m[I] = n : m.push(n);
    const x = [...h.activitySteps ?? []], k = x.findIndex((y) => y.stepId === d.stepId);
    k >= 0 ? x[k] = d : x.push(d), this.updateCollaborationMessageTurnState(
      u.messageId,
      h.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: x,
          needMeSnapshots: m
        }
      }
    );
  }
  sanitizeProjectForSave(e, s = Date.now()) {
    if (!e.collaborationRoom) return e;
    const o = this.hasActivePendingTracker ? 6e4 : 15 * 6e4, i = new Set(this.teamLiveStatus.filter((u) => u.state === "idle").map((u) => u.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...i.size > 0 ? { idleBotIds: i } : {},
      nowMs: s,
      staleThresholdMs: o
    }), r = n ?? e.collaborationRoom.messages, c = mp(r) ?? n;
    return c ? {
      ...e,
      collaborationRoom: {
        ...e.collaborationRoom,
        messages: [...c]
      }
    } : e;
  }
  buildReconciledWorkingMessages(e, s) {
    const o = e.collaborationRoom;
    if (!o?.messages.length) return null;
    const i = s.nowMs ?? Date.now(), n = s.staleThresholdMs ?? 15 * 6e4;
    let r = !1;
    const d = o.messages.map((c) => {
      const u = c.turnTrace;
      if (!u || u.state !== "working" || s.activePendingMessageIds.has(c.messageId)) return c;
      const h = !!s.idleBotIds?.has(c.senderId), m = u.orcaChatId ? s.activeWorkingChatIds?.has(u.orcaChatId) : !1, I = s.activeWorkingChatIds !== void 0 && !m, x = u.startedAtMs === void 0, k = u.startedAtMs !== void 0 && i - u.startedAtMs > n;
      if (!h && !I && !x && !k)
        return c;
      r = !0;
      const y = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !u.activitySteps?.length && u.toolCalls.length === 0, R = y || k ? u.startedAtMs ?? i : i, A = u.startedAtMs !== void 0 ? Math.max(u.startedAtMs, R) : R, S = {
        ...u,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: A,
        ...u.activitySteps?.length ? {
          activitySteps: u.activitySteps.map(
            (B) => B.state === "running" ? { ...B, state: "interrupted" } : B
          )
        } : {},
        toolCalls: u.toolCalls.map(
          (B) => B.status === "running" ? { ...B, status: "interrupted" } : B
        )
      };
      return yt.parse({
        ...c,
        content: y ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: S
      });
    });
    return r ? d : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    const s = this.getAuthoritativeProject(), o = s.collaborationRoom;
    if (!o?.messages.length) return 0;
    const i = this.buildReconciledWorkingMessages(s, e);
    if (!i) return 0;
    const n = i.reduce(
      (c, u, h) => u !== o.messages[h] ? c + 1 : c,
      0
    ), r = this.allocateNextRevision(), d = (c) => c.id !== s.id || !c.collaborationRoom ? c : {
      ...c,
      revision: r,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: i
      }
    };
    return this.history.patchSnapshots(d), this.publishedRevision = r, this.syncChoreographerLiveState(), this.emit(), n;
  }
  dispatchCollaborationRoomTurn(e, s = []) {
    const o = s.length > 0 ? s : wt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = yn(e.content), n = uo(i), r = n ? It() : this.getCollaborationRoom(o), d = !n && r.roomMode === "local_builtin_studio", c = Cd(r, o, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", m = `msg_u_${lo(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, I = yt.parse({
      messageId: m,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: d ? [] : [...c.routedToBotIds],
      sourceCarrier: h,
      createdAtIso: u
    });
    if (!n) {
      const j = d ? kd : "消息未发送，请通过 Orca 对话连接发送。", F = {
        messageId: `${m}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: j,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: u
      };
      return this.appendCollaborationMessages([I, F], o), {
        ok: !0,
        statusCode: 200,
        userMessage: I,
        replyMessage: F,
        routedToBotIds: I.routedToBotIds,
        summaryZh: j
      };
    }
    const x = c.routedToBotIds[0], y = o.find((j) => j.botId === x)?.displayName ?? "分镜导演", R = Date.now();
    let A, S = "", B = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const j = this.runDemoCostApprovalScenario();
      B = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}`, S = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const j = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), F = c.slashCommand === "/grade" ? j || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? j || "副歌重拍再卡紧一点" : j || "优化当前片段节奏与画面表现", G = this.dispatchNaturalLanguageInstruction(F);
      A = G.patch?.patchId, B = G.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = G.summaryZh, S = G.summaryZh;
    }
    const H = Math.max(4, Date.now() - R), U = `msg_b_${lo(`${m}:${x}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, Q = yt.parse({
      messageId: U,
      senderType: "bot",
      senderId: x,
      senderName: y,
      content: c.isOfflineBuiltin ? `本地预览：${S}` : S,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${U}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${y}」（默认负责人保持不变）${l > 0 ? `，读取 ${l} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${y}」生成本地预览供你确认${l > 0 ? `，已关联 ${l} 个本地文件` : ""}。` : `已路由至默认负责人「${y}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${U}`,
            toolName: B,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: l,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: N
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([I, Q], o), {
      ok: !0,
      statusCode: 200,
      userMessage: I,
      replyMessage: Q,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: S,
      ...A ? { linkedPatchId: A } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return jd(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Od(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, s = e.id, o = this.allocateNextRevision(), i = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = o, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, s = e.id, o = this.allocateNextRevision(), i = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = o, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function fn(v, e) {
  let s = !0, o = !1, i;
  const n = async () => {
    if (!(!s || o || document.hidden)) {
      window.clearTimeout(i), o = !0;
      try {
        await v(() => s);
      } catch {
      } finally {
        o = !1, s && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    s = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function Qi(v, e, s, o) {
  const i = e?.turnTrace?.actionExecution;
  e && i && dt(i) && v.getSnapshot().project.permissionMode !== "plan_only" && (await o?.(), await v.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function gp(v, e, s, o) {
  const i = Math.max(1, s), n = Math.max(1, Math.floor(o)), r = Math.max(0, Math.floor(v)) % n, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (r + d) % n;
}
const He = [];
function q(v) {
  const e = b.useRef(v);
  return e.current = v, b.useCallback((...s) => e.current(...s), []);
}
async function vp(v) {
  const { action: e, options: s, store: o, hostAdapter: i, boundProjectPath: n, bindProject: r } = v;
  let d = n ?? o.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(d) && (d = null), !d && i?.bindAndWatchProjectFile && (d = await r(), !d))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!i?.runGitHubAction)
    return o.setGitHubBinding({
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
    const c = s?.repoFullName?.trim(), u = await i.runGitHubAction({
      action: e,
      projectFilePath: d,
      ...c ? { repoFullName: c } : {},
      ...s?.branchName ? { branchName: s.branchName } : {},
      ...s?.commitMessage ? { commitMessage: s.commitMessage } : {},
      ...s?.prTitle ? { prTitle: s.prTitle } : {}
    });
    if (o.setGitHubBinding(u.binding), u.ok) {
      const h = [];
      return u.repoUrl && h.push(u.repoUrl), u.commitSha && h.push(`提交 ${u.commitSha.slice(0, 8)}`), u.prUrl && h.push(`PR ${u.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: u.message && /[\u4e00-\u9fff]/.test(u.message) ? h.length > 0 && !h.every((I) => u.message.includes(I)) ? `${u.message}（${h.join(" · ")}）` : u.message : h.length > 0 ? `GitHub 版本同步成功（${h.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ls(u.message ?? "", u.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ls(c)
    };
  }
}
const co = 10 * 6e4, yp = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, gn = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Pd,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Ji({
  store: v,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: o = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: d = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: u = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: m = !1,
  initialTeamWizardTab: I = "import-group",
  initialProvisioningMode: x = "safe_bridge_guided",
  initialExistingGroups: k,
  initialPluginProposalsPopoverOpen: y = !1,
  initialOrcaHostProbe: R = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: S,
  initialVirtualGroupRelayStatus: B = null,
  initialTheme: N = "dark",
  botClockNowMs: H
} = {}) {
  const U = b.useMemo(
    () => Sd(s),
    [s]
  ), l = b.useMemo(
    () => v ?? new fp(),
    [v]
  ), Q = b.useRef(null), [j, F] = b.useState(
    () => l.getSnapshot()
  ), [G, de] = b.useState(o), [fe, Ce] = b.useState(N), [ne, we] = b.useState(
    r
  ), [Re, D] = b.useState(0), E = Au(Q, {
    leftHubActive: U.embedBotChat,
    rightDrawerOpen: ne
  }), [J, Ee] = b.useState(
    d
  ), [Ne, _e] = b.useState(
    c
  ), [Xe, Ke] = b.useState(!1), [ze, ke] = b.useState(!1), [ps, ws] = b.useState([]), [P, L] = b.useState(!1), [K, Z] = b.useState(null), [X, Y] = b.useState(!1), [he, ee] = b.useState(null), [ge, te] = b.useState(!1), V = b.useRef(0), re = b.useRef(0), [Be, Ye] = b.useState(!0), [et, ut] = b.useState(!1), [je, We] = b.useState(
    y
  ), [mo, fo] = b.useState(
    h
  ), [Ca, Le] = b.useState(null), [ka, Ve] = b.useState("info"), [Sa, kt] = b.useState(null), [Pa, hs] = b.useState(() => /* @__PURE__ */ new Set()), go = b.useRef(/* @__PURE__ */ new Set()), [vo, Mn] = b.useState(
    m
  ), [Ta, Ma] = b.useState(I), [St, yo] = b.useState(x), [Rn, xn] = b.useState(() => k ?? []), [Ra, _n] = b.useState(!1), [xa, zt] = b.useState(!1), [bo, _a] = b.useState(null), ms = b.useRef(0), pt = b.useRef(/* @__PURE__ */ new Set()), [Bn, Es] = b.useState(
    () => /* @__PURE__ */ new Set()
  ), Io = e?.onProviderNeedsMeCard;
  b.useEffect(() => {
    if (!Io) return;
    const t = Io((a) => {
      l.upsertPendingNeedsMeCard(a);
    });
    return () => {
      t?.();
    };
  }, [Io, l]);
  const Co = e?.onVaultBalanceUpdated;
  b.useEffect(() => {
    if (!Co) return;
    const t = Co((a) => {
      Ks((p) => {
        const g = p.find((C) => C.providerId === a.providerId);
        if (g?.lastBalance && Date.parse(g.lastBalance.checkedAtIso) > Date.parse(a.balance.checkedAtIso))
          return p;
        const f = a.record ?? (g ? { ...g, lastBalance: a.balance } : null);
        return f ? [...p.filter((C) => C.providerId !== a.providerId), f] : p;
      });
    });
    return () => {
      t?.();
    };
  }, [Co]);
  const Ba = b.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), Aa = b.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), Ns = (t) => {
    ms.current++, _a(t);
  }, [wa, tt] = b.useState(null), [Ea, ht] = b.useState("info"), [Na, ko] = b.useState(!1), [ja, So] = b.useState(!1), [Oa, st] = b.useState(null), [An, Po] = b.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [wn, En] = b.useState(), Vt = b.useRef(), [Da, $a] = b.useState(
    null
  );
  b.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !t && a && typeof a.healthy == "boolean" && $a(a);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [La, Ua] = b.useState(null), [To, Nn] = b.useState({}), [Fa, Ha] = b.useState([]), [Ae, Ga] = b.useState("local"), [Mo, Ro] = b.useState([]), [Ka, jn] = b.useState(!1), [xo, js] = b.useState([]), [za, On] = b.useState(!1), [mt, _o] = b.useState(null), [Et, Zt] = b.useState(null), [fs, Wt] = b.useState(null), [Va, qt] = b.useState(!1), [Za, Os] = b.useState([]), [Wa, Ds] = b.useState({}), [qa, Dn] = b.useState(!1), [$s, Qa] = b.useState(!1), [Ja, Bo] = b.useState(!1), [Xa, $n] = b.useState("soul"), [Ya, Ln] = b.useState(null), [Ao, Ls] = b.useState(B), ot = b.useRef(0), Un = b.useRef(null), Se = b.useRef(/* @__PURE__ */ new Map()), Us = b.useRef(() => {
  });
  b.useEffect(() => {
    const t = Un.current;
    t !== null && (t.projectId !== j.project.id || t.epoch !== j.projectChatEpoch || t.store !== l) && (ot.current += 1, Ls(null)), Un.current = {
      projectId: j.project.id,
      epoch: j.projectChatEpoch,
      store: l
    };
    const a = Se.current;
    return () => {
      a.clear(), Se.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [j.project.id, j.projectChatEpoch, l]);
  const [er, tr] = b.useState([]), [Ie, Fs] = b.useState(
    () => A && A.length > 0 ? A : wt(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [sr, Fn] = b.useState(
    void 0
  ), [wo, Eo] = b.useState(
    i
  ), [Qt, Hs] = b.useState(
    n
  ), [or, nr] = b.useState(null), [ir, Hn] = b.useState("otio"), [Nt, ar] = b.useState(!1), [nt, qe] = b.useState(
    u
  ), [rr, cr] = b.useState(50), [jt, ft] = b.useState(null), [gs, Ot] = b.useState(null), [Gs, Ue] = b.useState(!1), [No, Gn] = b.useState(!1), [lr, Ks] = b.useState([]), [Kn, zn] = b.useState(!1), [jo, Oo] = b.useState(!1), [vs, zs] = b.useState(() => ({
    scopeKey: "",
    items: He,
    truncated: !1,
    loading: !1,
    error: null
  })), Do = b.useRef(0), Pt = b.useRef(null), [ae, Tt] = b.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Pe = b.useRef(ae);
  Pe.current = ae;
  const Me = `${j.project.id}\0${ae ?? ""}`, ye = b.useRef(Me);
  ye.current = Me;
  const [Vn, it] = b.useState(() => ({ scopeKey: Me, urls: {} })), ys = Vn.scopeKey === Me ? Vn.urls : {}, ue = b.useRef(ys);
  ue.current = ys;
  const [Zn, $o] = b.useState(() => ({ scopeKey: Me, statuses: {} })), dr = Zn.scopeKey === Me ? Zn.statuses : {}, Vs = b.useCallback((t) => {
    if (t.length === 0) return;
    const a = ye.current;
    ue.current = { ...ue.current, ...Object.fromEntries(t) }, it((p) => {
      const g = p.scopeKey === a ? p.urls : {};
      return {
        scopeKey: a,
        urls: { ...g, ...Object.fromEntries(t) }
      };
    });
  }, []), ur = b.useCallback(
    async (t, a) => {
      const p = ye.current, g = ue.current[t];
      g && as.evictByUrl(g);
      const f = (C) => {
        if (ye.current !== p) return;
        const T = ue.current[t];
        if (C) {
          if (T && T !== C && as.evictByUrl(T), T === C) return;
          ue.current = { ...ue.current, [t]: C }, it((M) => {
            if (ye.current !== p) return M;
            const O = M.scopeKey === p ? M.urls : {};
            return O[t] === C ? M : { scopeKey: p, urls: { ...O, [t]: C } };
          });
          return;
        }
        if (T && as.evictByUrl(T), !(t in ue.current)) return;
        const _ = { ...ue.current };
        delete _[t], ue.current = _, it((M) => {
          if (ye.current !== p) return M;
          const O = M.scopeKey === p ? M.urls : {};
          if (!(t in O)) return M;
          const z = { ...O };
          return delete z[t], { scopeKey: p, urls: z };
        });
      };
      if (!e)
        return { uri: t, playbackUrl: null, cause: "unknown", message: "宿主适配器不可用" };
      try {
        if (e.resolveMediaPlaybackUrlDetail) {
          const C = await e.resolveMediaPlaybackUrlDetail(t, a);
          return ye.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (f(C.playbackUrl), C);
        }
        if (e.resolveMediaPlaybackUrl) {
          const C = await e.resolveMediaPlaybackUrl(t);
          return ye.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (f(C ?? null), C ? { uri: t, playbackUrl: C } : { uri: t, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: t, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (C) {
        f(null);
        const T = (C instanceof Error ? C.message : String(C ?? "")).toUpperCase(), _ = T.includes("UNAUTHORIZED") || T.includes("SANDBOX_VIOLATION") || T.includes("INVALID_FILE_PATH") ? "unauthorized" : T.includes("ENOENT") ? "missing_file" : "unknown";
        return {
          uri: t,
          playbackUrl: null,
          cause: _,
          message: C instanceof Error ? C.message : String(C)
        };
      }
    },
    [e]
  ), [Wn, Qe] = b.useState(), Jt = b.useRef(!1), Zs = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), a = [
      ...j.project.tracks,
      ...(j.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of a)
      for (const g of p.clips)
        for (const f of [g.mediaRef, ...g.takes.map((C) => C.mediaRef)])
          f.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(f.uri) && t.add(f.uri);
    return t;
  }, [j.project.tracks, j.project.timelines]), Lo = b.useMemo(
    () => [...Zs].sort().join("\0"),
    [Zs]
  ), Ws = b.useRef(Zs);
  Ws.current = Zs, b.useEffect(() => {
    ue.current = {}, it(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, urls: {} }
    ), $o(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, statuses: {} }
    );
  }, [Me]), b.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== ye.current || !Ws.current.has(t.originalUri)) return;
        const a = ye.current, p = ue.current[t.originalUri];
        p && p !== t.proxyUrl && as.evictByUrl(p), ue.current = { ...ue.current, [t.originalUri]: t.proxyUrl }, it((g) => {
          const f = g.scopeKey === a ? g.urls : {};
          return f[t.originalUri] === t.proxyUrl ? g : {
            scopeKey: a,
            urls: { ...f, [t.originalUri]: t.proxyUrl }
          };
        }), $o((g) => {
          const f = g.scopeKey === a ? g.statuses : {};
          return f[t.originalUri] === "ready" ? g : {
            scopeKey: a,
            statuses: { ...f, [t.originalUri]: "ready" }
          };
        });
      });
  }, [e]), b.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((t) => {
        if (t.projectScope && t.projectScope !== ye.current || !Ws.current.has(t.originalUri)) return;
        const a = ye.current;
        if ($o((p) => {
          const g = p.scopeKey === a ? p.statuses : {};
          return g[t.originalUri] === t.status ? p : {
            scopeKey: a,
            statuses: { ...g, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const p = ue.current[t.originalUri];
          p && p !== t.proxyUrl && as.evictByUrl(p), ue.current = { ...ue.current, [t.originalUri]: t.proxyUrl }, it((g) => {
            const f = g.scopeKey === a ? g.urls : {};
            return f[t.originalUri] === t.proxyUrl ? g : {
              scopeKey: a,
              urls: { ...f, [t.originalUri]: t.proxyUrl }
            };
          });
        }
      });
  }, [e]), b.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((t) => {
        if (t.projectScope && t.projectScope !== ye.current || (en.current(), !Ws.current.has(t.originalUri))) return;
        const a = ye.current, p = ue.current[t.originalUri];
        if (p && p !== t.playbackUrl && as.evictByUrl(p), t.playbackUrl) {
          if (ue.current[t.originalUri] === t.playbackUrl) return;
          ue.current = { ...ue.current, [t.originalUri]: t.playbackUrl }, it((g) => {
            if (ye.current !== a) return g;
            const f = g.scopeKey === a ? g.urls : {};
            return {
              scopeKey: a,
              urls: { ...f, [t.originalUri]: t.playbackUrl }
            };
          });
        } else {
          if (!(t.originalUri in ue.current)) return;
          const g = { ...ue.current };
          delete g[t.originalUri], ue.current = g, it((f) => {
            if (ye.current !== a) return f;
            const C = f.scopeKey === a ? f.urls : {};
            if (!(t.originalUri in C)) return f;
            const T = { ...C };
            return delete T[t.originalUri], { scopeKey: a, urls: T };
          });
        }
      });
  }, [e]), b.useEffect(() => {
    if (!e || !Lo) return;
    const a = Lo.split("\0").filter(Boolean).filter((C) => !ue.current[C]);
    if (a.length === 0) return;
    let p = !0;
    const g = Me, f = (C) => {
      !p || C.length === 0 || it((T) => {
        if (ye.current !== g) return T;
        const _ = T.scopeKey === g ? T.urls : {};
        return {
          scopeKey: g,
          urls: { ..._, ...Object.fromEntries(C) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(a.slice(0, 200)).then((C) => {
        if (!p || !C) return;
        const T = Object.entries(C).filter(
          ([, _]) => typeof _ == "string" && _.length > 0
        );
        f(T);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const C = e.resolveMediaPlaybackUrl;
      Promise.all(
        a.slice(0, 64).map(async (T) => {
          try {
            const _ = await C(T);
            return _ ? [T, _] : null;
          } catch {
            return null;
          }
        })
      ).then((T) => {
        const _ = T.filter((M) => M !== null);
        f(_);
      });
    }
    return () => {
      p = !1;
    };
  }, [e, Lo, Me]), b.useEffect(() => {
    if (Qt) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      t && Gn(a);
    }).catch(() => {
      t && Gn(!1);
    }), () => {
      t = !1;
    };
  }, [e, Qt]);
  const Uo = b.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const a = await e.fetchVaultProviderBalance(t), p = a.lastBalance ?? a.balance;
      Ks((g) => {
        const f = g.find((T) => T.providerId === t), C = a.record ?? (f ? { ...f, lastBalance: p } : null);
        return C ? [...g.filter((T) => T.providerId !== t), C] : g;
      });
    },
    [e]
  ), [pr, qn] = b.useState(!1), [hr, ie] = b.useState(null), [mr, le] = b.useState(null), [Oe, Dt] = b.useState(
    R
  ), [Qn, Mt] = b.useState(!1), [fr, gr] = b.useState(null), [Jn, $t] = b.useState(null), [vr, Xt] = b.useState(!1), [yr, De] = b.useState(
    null
  );
  b.useEffect(() => (F(l.getSnapshot()), l.subscribe(() => {
    const t = l.getSnapshot();
    F(t);
    const a = t.project.orcaConnection?.boundProjectPath ?? null;
    a && (Pe.current = a, Tt((p) => p === a ? p : a)), ye.current = `${t.project.id}\0${a ?? Pe.current ?? ""}`;
  })), [l]), b.useEffect(() => {
    if (!e) return;
    let t = !0;
    const a = e.subscribeProjectSync((f) => {
      l.mergeExternalProjectDocument(f);
    }), p = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && Tt(f.filePath), f.project ? (f.liveSession ? l.applyLiveProjectDocument(f.project) : l.mergeExternalProjectDocument(f.project), $t(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`), en.current()) : f.error && l.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      }, !1);
    }), g = e.onThemeChange((f) => {
      Ce(f);
    });
    return e.discoverStudioBots && !A ? (Mt(!0), e.discoverStudioBots({ activeProjectPath: ae }).then((f) => {
      if (!t) return;
      Vt.current = f.groupBindingSignature;
      const C = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      Dt(f), Fs(C), Fn(f?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: C.filter(Bi).map((T) => T.botId)
      }, !1), l.syncDiscoveredStudioBots(C);
    }).catch(() => {
      t && Dt(gn);
    }).finally(() => {
      t && Mt(!1);
    })) : e.probeOrcaHost && !R && (Mt(!0), e.probeOrcaHost().then((f) => {
      t && (Dt(f), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }, !1));
    }).catch(() => {
      t && Dt(gn);
    }).finally(() => {
      t && Mt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      t && (gr(f), f.boundProjectPath && (Pe.current = f.boundProjectPath, Tt(f.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, a(), p?.(), g();
    };
  }, [e, l, R]), b.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && Oe?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      t && Array.isArray(a) && Ha(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Oe?.runtimeReachable ? (jn(!0), e.listInstalledAgentEngines({ environmentId: Ae }).then((a) => {
      !t || !Array.isArray(a) || (Ro(a), a.length > 0 && _o(
        (p) => p && a.some((g) => g.agentId === p) ? p : a.find((g) => g.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      t && Ro([]);
    }).finally(() => {
      t && jn(!1);
    })) : Oe?.runtimeReachable || (Ro([]), js([])), () => {
      t = !1;
    };
  }, [e, Oe?.runtimeReachable, Ae]), b.useEffect(() => {
    if (!e?.listAgentEngineModels || !Oe?.runtimeReachable || !mt) {
      js([]);
      return;
    }
    let t = !0;
    return On(!0), e.listAgentEngineModels({
      environmentId: Ae,
      agentId: mt
    }).then((a) => {
      if (!t || !Array.isArray(a)) return;
      js(a);
      const p = a.find((g) => g.modelId === Et) ?? a.find((g) => g.isDefault) ?? a[0];
      p ? (Zt(p.modelId), Wt(
        (g) => g && p.efforts.includes(g) ? g : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (Zt(null), Wt(null));
    }).catch(() => {
      t && js([]);
    }).finally(() => {
      t && On(!1);
    }), () => {
      t = !1;
    };
  }, [e, Oe?.runtimeReachable, Ae, mt]), b.useEffect(() => {
    if (typeof window > "u") return;
    const t = (a) => {
      const p = a.target, g = !!(p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable));
      if ((a.metaKey || a.ctrlKey) && a.shiftKey && a.key.toLowerCase() === "l") {
        const f = !!p?.closest?.('[data-testid="resource-library-drawer"]');
        if (!g || f) {
          a.preventDefault(), Oo((C) => !C);
          return;
        }
      }
      g || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "o" ? (a.preventDefault(), Ci()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? l.redo() : l.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), b.useEffect(() => {
    if (typeof window > "u" || E.expandedZone === "none") return;
    const t = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (T) => {
      if (!T || typeof HTMLElement > "u" || !(T instanceof HTMLElement)) return !1;
      const _ = T.tagName;
      return _ === "INPUT" || _ === "TEXTAREA" || _ === "SELECT" || T.isContentEditable ? !0 : !!T.closest?.('[contenteditable="true"]');
    }, g = (T) => {
      if (!T || typeof Element > "u" || !(T instanceof Element)) return !1;
      if (T.closest?.(t))
        return !0;
      try {
        if (T.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, f = () => {
      if (typeof document > "u") return !1;
      const T = Q.current ? [Q.current, document] : [document];
      for (const _ of T) {
        if (_.querySelector(a))
          return !0;
        try {
          if (_.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, C = (T) => {
      T.key === "Escape" && (T.defaultPrevented || wo || Qt || mo || vo || J || Ne || Xe || je || ze || jo || p(T.target) || g(T.target) || typeof document < "u" && (p(document.activeElement) || g(document.activeElement)) || f() || (T.preventDefault(), E.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", C, !1), () => window.removeEventListener("keydown", C, !1);
  }, [
    E.expandedZone,
    E.restoreExpandedZone,
    wo,
    Qt,
    mo,
    vo,
    J,
    Ne,
    Xe,
    je,
    ze,
    jo
  ]);
  const Xn = b.useRef(j.projectLoadEpoch);
  b.useEffect(() => {
    Xn.current !== j.projectLoadEpoch && (Xn.current = j.projectLoadEpoch, Ue(!1), Qe(void 0));
  }, [j.projectLoadEpoch]), b.useEffect(() => {
    if (!Gs) return;
    const t = Math.max(1, j.project.settings.fps), a = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), g = p();
    let f = a, C = 0, T = !1;
    const _ = () => {
      if (T) return;
      const M = Math.max(1, Uu(l.getSnapshot().project, 15)), O = gp(a, p() - g, t, M);
      O !== f && (f = O, l.scrubPlayhead(ce(O, t))), C = requestAnimationFrame(_);
    };
    return C = requestAnimationFrame(_), () => {
      T = !0, cancelAnimationFrame(C);
    };
  }, [Gs, j.project.settings.fps, j.project.activeTimelineId, l]);
  const { project: w } = j, Yt = w.costLedger?.length ?? 0, qs = b.useRef({
    projectId: w.id,
    count: Yt
  });
  b.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((a) => {
      t && Ks(
        (p) => a.records.map((g) => {
          const f = p.find((C) => C.providerId === g.providerId);
          return f?.lastBalance && f.maskedPreview === g.maskedPreview && (!g.lastBalance || Date.parse(f.lastBalance.checkedAtIso) > Date.parse(g.lastBalance.checkedAtIso)) ? { ...g, lastBalance: f.lastBalance } : g;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, Qt]), b.useEffect(() => {
    const t = qs.current;
    if (t.projectId !== w.id) {
      qs.current = { projectId: w.id, count: Yt };
      return;
    }
    if (Yt <= t.count) {
      qs.current = { projectId: w.id, count: Yt };
      return;
    }
    const a = (w.costLedger ?? []).slice(t.count);
    qs.current = { projectId: w.id, count: Yt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && a.some(
      (p) => p.providerId === "fal" && (p.actualCostUsd ?? 0) > 0
    ) && Uo("fal").catch(() => {
    });
  }, [
    w.id,
    w.costLedger,
    Yt,
    e,
    Uo
  ]);
  const Rt = _s(w), Fo = Rt?.id === Wn?.clipId ? Rt?.takes.find((t) => t.id === Wn?.takeId) : void 0, br = Rt && Fo ? { ...Rt, mediaRef: Fo.mediaRef } : Rt, Yn = w.nodeGraphs.find((t) => t.id === Rt?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, bs = w.pendingBotPatches ?? He, Ho = async (t) => {
    if (!(Kn || !e?.importMediaFiles)) {
      zn(!0);
      try {
        const a = await e.importMediaFiles(t);
        if (!a.length || l.getSnapshot().project.id !== w.id) return;
        if (l.importMediaFiles(a)) {
          Vs(a.map((g) => [g.filePath, g.playbackUrl]));
          const p = _s(l.getSnapshot().project);
          p && l.scrubPlayhead(p.timelineStart), ie(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        le(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        zn(!1);
      }
    }
  }, ei = (t, a) => {
    const p = t.takeCandidates ?? [];
    l.addFalTakeCandidates(p, a), Vs(
      p.flatMap((g) => {
        const f = t.playbackUrls?.[g.id];
        return f ? [[g.mediaRef.uri, f]] : [];
      })
    );
  }, Ir = async (t) => {
    if (!No || !e?.falRunQueue || Jt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Jt.current = !0;
    try {
      const a = await e.falRunQueue(t);
      return a.ok && l.getSnapshot().project.id === t.projectId && (a.ledgerEntry && l.recordExternalGenerationCost(a.ledgerEntry), ei(a, t.durationSec ?? 5)), a;
    } finally {
      Jt.current = !1;
    }
  }, Cr = async () => {
    if (Jt.current) return;
    const a = l.getSnapshot().activeExecutionPlan?.steps.some((T) => T.enabledByUser && !T.cacheHit && T.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !No || !a) {
      const T = await l.executeActivePlanDemo();
      T && ie(`离线演示 · ${T.messageZh}`);
      return;
    }
    const p = w.modelPoolConfig ?? vn, g = Ad(p.customFalEndpoints).filter((T) => T.modality === "video" && p.enabledModelIds.includes(T.modelId));
    Jt.current = !0;
    const f = [];
    let C = "";
    try {
      ie("正在生成真实候选镜头…");
      const T = await l.executeActivePlanWithFal(async (_, M) => {
        const O = g.find((W) => W.modelId === _.providerId) ?? g.find((W) => W.category === "text-to-video");
        if (!O)
          return C = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: C } };
        const z = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), $ = M?.params, se = await e.falRunQueue({
          projectId: w.id,
          clipId: _.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || _.labelZh,
          endpointIds: [O.modelId],
          durationSec: z,
          resolution: "480p",
          confirmedMaxCostUsd: _.estimatedCostUsd,
          startImageUrl: typeof $?.startImageUrl == "string" ? $.startImageUrl : void 0,
          videoUrl: typeof $?.videoUrl == "string" ? $.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return se.ok ? f.push({ result: se, durationSec: z }) : C = se.messageZh, {
          ledger: se.ledgerEntry,
          result: {
            ok: se.ok,
            actualCostUsd: se.settledCostUsd,
            outputUri: se.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: se.messageZh
          }
        };
      });
      if (l.getSnapshot().project.id !== w.id) return;
      for (const _ of f) ei(_.result, _.durationSec);
      ie(C || T?.messageZh || "生成任务未完成。");
    } catch (T) {
      le(T instanceof Error ? T.message : "无法执行生成计划。");
    } finally {
      Jt.current = !1;
    }
  }, Lt = w.pendingNeedsMeCards ?? He, ti = w.conflictSessions ?? He, si = w.conflictAuditLog ?? He, kr = w.rolledBackAuditIds ?? He, Sr = b.useMemo(
    () => j.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [j.botProposals]
  ), Is = b.useMemo(
    () => wu(
      w.botPresence,
      j.ephemeralBotPresence
    ),
    [w.botPresence, j.ephemeralBotPresence]
  ), Pr = w.botActions ?? He;
  b.useEffect(() => (Nt ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Nt]);
  const [Tr, oi] = b.useState(
    () => H ?? Date.now()
  ), Go = H ?? Tr;
  b.useEffect(() => {
    if (H !== void 0 || Nt || Is.length === 0) return;
    oi(Date.now());
    const t = setInterval(() => {
      oi(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [H, Nt, Is]);
  const Mr = Is.filter(
    (t) => Eu(t, Go)
  ).length, Ko = gs?.patch ?? (jt ? bs.find((t) => t.patchId === jt) : bs.find((t) => !!t.gradeParams)) ?? null;
  b.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of Lt)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, Lt]);
  const zo = b.useMemo(() => {
    const t = w.collaborationRoom ?? It(
      Ie,
      S ?? [],
      w.defaultResponderBotId
    );
    return t.messages.length === 0 && S && S.length > 0 ? { ...t, messages: [...S] } : t;
  }, [
    w.collaborationRoom,
    w.defaultResponderBotId,
    Ie,
    S
  ]), $e = zo.defaultResponderBotId ?? w.defaultResponderBotId ?? Ie.find((t) => t.isDefaultLead)?.botId ?? Ie[0]?.botId ?? null, Rr = Ie.find((t) => t.botId === $e) ?? null, Te = b.useMemo(
    () => Ie.filter(Bi),
    [Ie]
  ), gt = $e ?? Te[0]?.botId ?? null, es = gt ? Wa[gt] ?? null : null;
  b.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, a = w.id;
    return En(void 0), fn(async (p) => {
      const g = l.getSnapshot().projectLoadEpoch, f = Vt.current, C = ms.current, T = await t({ projectId: a }), _ = () => p() && l.isCurrentProject(a, g) && C === ms.current;
      if (_() && !T.stale && !T.error && f === Vt.current) {
        Vt.current = T.bindingSignature, En(T.groupTitle);
        const M = Se.current, O = /* @__PURE__ */ new Map();
        for (const [$, se] of M)
          l.getCollaborationRoom().messages.some((W) => W.messageId === $ && W.turnTrace?.state === "working") && O.set($, se);
        if (l.setActivePendingMessageIds(new Set(Se.current.keys())), await l.mergeOrcaGroupHistory(T.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => _() && T.bindingSignature === Vt.current
        }), !_()) return;
        const z = l.getCollaborationRoom().messages;
        for (const [$, se] of O)
          if (!z.some((W) => W.messageId === $ && W.turnTrace?.state === "working")) {
            const W = l.findConvergedCollaborationMessage($, se.target.turnTag) ?? z.find((be) => be.messageId === $);
            if (await Qi(l, W, e, os), !_()) return;
            M.delete($);
          }
        l.setActivePendingMessageIds(new Set(M.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(M.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, w.id, j.projectChatEpoch, bo]), b.useEffect(() => {
    const t = new Set(Se.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, j.project.id, j.projectLoadEpoch]);
  const Qs = Te.length > 0;
  b.useEffect(() => {
    l.setTeamLiveStatus([]);
    const t = e?.getTeamLiveStatus;
    if (!(!t || !Qs))
      return fn(async (a) => {
        const p = l.getSnapshot().projectLoadEpoch, g = ms.current, f = await t({ projectId: w.id });
        if (a() && !f.stale && g === ms.current && l.isCurrentProject(w.id, p)) {
          l.setTeamLiveStatus(f.members);
          const C = new Set(f.members.filter((M) => M.state === "idle").map((M) => M.botId)), T = new Set(f.members.filter((M) => M.state === "working" && M.activeChatId).map((M) => M.activeChatId)), _ = new Set(Se.current.keys());
          l.setActivePendingMessageIds(_), l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: _,
            idleBotIds: C,
            activeWorkingChatIds: T
          });
        }
      }, 2e3);
  }, [e, l, w.id, j.projectChatEpoch, Qs, bo]), b.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, a = Se.current;
    let p = !1, g = !1, f, C = 1 / 0;
    const T = () => !p && l.isCurrentChatSession(w.id, j.projectChatEpoch), _ = async (z, $, se = !1, W) => {
      if (!T() || W !== void 0 && ot.current !== W)
        return;
      const { turnTag: be, botName: pe } = z.target, oe = $.status === "working";
      if ($.interimText?.trim() && (z.interimText = $.interimText), $.status === "failed") {
        if (!se && !yp.test($.error ?? "") && ++z.failures < 3) return;
        z.blocked = !0;
      } else
        z.failures = 0, oe && (z.expiresAt = Math.min(z.maxWallClockAt, Date.now() + co));
      const Fe = $.activitySteps?.length ? $.activitySteps.map((me) => {
        if (me.kind !== "tool" || !me.detail) return me;
        const rt = Li(me.detail);
        return rt ? { ...me, detail: rt } : { ...me, detail: void 0 };
      }) : void 0, xe = Fe?.filter((me) => me.kind === "tool") ?? [], Ht = Fe?.map((me) => me.kind === "tool" && me.state === "running").lastIndexOf(!0) ?? -1, jl = $.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ht >= 0 ? `正在运行：${Fe?.[Ht]?.label}（第 ${Ht + 1} 步）` : `正在思考下一步…${Fe?.length ? `（已记录 ${Fe.length} 步）` : ""}`, _t = `msg_orca_${be}`, to = {
        recordHistory: !1,
        content: oe ? z.interimText : $.status === "done" ? $.replyText || `「${pe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [z.interimText, `无法获取「${pe}」的回复：${$.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Fe ? { activitySteps: Fe } : {},
          ...$.intermediateMedia?.length ? { intermediateMedia: $.intermediateMedia } : {},
          ...$.needMeSnapshots?.length ? { needMeSnapshots: $.needMeSnapshots } : {},
          thinkingSummary: oe ? jl : $.thinkingSummary,
          agentStatusDetail: $.agentStatusDetail ?? (oe ? "thinking" : $.status),
          completedAtMs: oe ? void 0 : Date.now()
        },
        toolCalls: $.toolCalls.length ? $.toolCalls.map((me, rt) => {
          const { name: vt, state: Ps } = me, Gt = me, Ti = xe[rt]?.toolName === vt ? xe[rt] : xe.find((Mi) => Mi.toolName === vt && !!Mi.detail), tn = Li(
            Gt.argsPreview ?? Gt.args ?? Gt.input ?? Gt.detail ?? Ti?.detail
          );
          return {
            callId: `${be}_${rt}`,
            toolName: vt,
            argsPreview: tn,
            outputSummary: Ps,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Ps) ? "failed" : /done|success|complete|finish/i.test(Ps) ? "succeeded" : oe ? "running" : "interrupted"
          };
        }) : void 0
      };
      if ($.status === "done") {
        const me = l.getCollaborationRoom().messages.find((tn) => tn.messageId === _t), rt = me ? void 0 : l.findConvergedCollaborationMessage(_t, be), vt = me ?? rt, Ps = rt && !$.replyText?.trim() ? rt.content : to.content ?? vt?.content, Gt = vt?.turnTrace ?? { turnId: be, state: "done", toolCalls: [] };
        (!vt || !!me && !me?.turnTrace || await l.receiveChatActionReply({
          ...vt,
          messageId: _t,
          content: Ps ?? vt.content,
          turnTrace: {
            ...Gt,
            ...to.trace,
            turnId: be,
            state: "done",
            toolCalls: to.toolCalls ?? Gt.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && T() && (W === void 0 || ot.current === W) && a.delete(_t);
      } else if (l.getCollaborationRoom().messages.some((me) => me.messageId === _t))
        l.updateCollaborationMessageTurnState(_t, oe ? "working" : "blocked", to);
      else {
        const me = l.findConvergedCollaborationMessage(_t, be);
        me && me.turnTrace?.state !== "working" && a.delete(_t);
      }
    }, M = (z) => {
      if (!T() || g || ![...a.values()].some((se) => !se.blocked)) return;
      const $ = Date.now() + z;
      $ >= C || (clearTimeout(f), C = $, f = setTimeout(() => {
        C = 1 / 0, O();
      }, z));
    }, O = async () => {
      if (!(g || !T())) {
        g = !0;
        try {
          const z = [...a.values()].filter((se) => se.blocked ? !1 : Date.now() < se.expiresAt ? !0 : (_(se, { ...se.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), $ = (se) => a.has(`msg_orca_${se.turnTag}`);
          for (let se = 0; se < z.length && T(); se += 5) {
            const W = z.slice(se, se + 5).filter(({ target: oe }) => $(oe));
            if (!W.length) continue;
            const be = ot.current, pe = await t.call(e, { targets: W.map(({ target: oe }) => oe) }).catch((oe) => ({
              ok: !1,
              error: oe instanceof Error ? oe.message : String(oe)
            }));
            if (!T() || ot.current !== be) return;
            for (const oe of W) {
              if (!$(oe.target) || ot.current !== be) continue;
              const Fe = pe.ok ? pe.replies.find((xe) => xe.requestId === oe.target.requestId && xe.botId === oe.target.botId) : void 0;
              await _(
                oe,
                Fe ?? {
                  ...oe.target,
                  status: "failed",
                  toolCalls: [],
                  error: pe.ok ? "Orca 未返回对应回执。" : pe.error
                },
                !pe.ok && "stale" in pe && pe.stale,
                be
              );
            }
            if (pe.ok && T() && ot.current === be && (pe.relayStatus && Ls(pe.relayStatus), pe.relayedTargets?.length)) {
              const oe = Date.now(), Fe = [];
              for (const xe of pe.relayedTargets) {
                const Ht = `msg_orca_${xe.turnTag}`;
                a.has(Ht) || (a.set(Ht, {
                  target: xe,
                  expiresAt: oe + co,
                  maxWallClockAt: oe + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Fe.push({
                  messageId: Ht,
                  senderType: "bot",
                  senderId: xe.botId,
                  senderName: xe.botName,
                  content: `已接力发送给「${xe.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [xe.botId],
                  sourceCarrier: s,
                  turnTrace: {
                    turnId: xe.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: xe.chatId,
                    startedAtMs: oe,
                    ...xe.environment ? { orcaChatEnvironment: xe.environment } : {}
                  },
                  createdAtIso: new Date(oe).toISOString()
                }));
              }
              Fe.length > 0 && (l.appendCollaborationMessages(Fe, Ie, !1), M(500));
            }
          }
        } finally {
          g = !1, M(1e3);
        }
      }
    };
    return Us.current = M, M(500), () => {
      p = !0, clearTimeout(f), Us.current = () => {
      };
    };
  }, [e, w.id, j.projectChatEpoch, l]);
  const [Js, ts] = b.useState([]), [xr, Xs] = b.useState({}), at = b.useRef(/* @__PURE__ */ new Map()), Ys = b.useRef(/* @__PURE__ */ new Set()), eo = b.useRef(!0);
  b.useEffect(() => (eo.current = !0, () => {
    eo.current = !1;
  }), []), b.useEffect(() => {
    ts((t) => t.length === 0 ? t : []), Xs((t) => Object.keys(t).length === 0 ? t : {});
  }, [w.id, j.projectChatEpoch]), b.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    let t = !0;
    const a = w.id, p = j.projectChatEpoch, g = e.onLiveMcpEvent((f) => {
      if (!(!t || !l.isCurrentChatSession(a, p))) {
        if (!f.mediaPath || !e.resolveChatIntermediateMedia) {
          l.ingestLiveMcpEventToChatAndCursors(f);
          return;
        }
        e.resolveChatIntermediateMedia({
          mediaPathOrUri: f.mediaPath,
          caption: f.caption,
          kind: f.mediaKind,
          projectFilePath: ae
        }).then((C) => {
          if (!t || !l.isCurrentChatSession(a, p)) return;
          C.authorized && C.playbackUrl && Ys.current.add(C.playbackUrl);
          const T = {
            mediaId: `media_${f.eventId}`,
            kind: C.kind,
            sourceUriOrPath: C.sourceUriOrPath,
            ...C.authorized && C.playbackUrl ? { playbackUrl: C.playbackUrl } : {},
            displayName: C.displayName,
            ...C.mimeType ? { mimeType: C.mimeType } : {},
            ...f.caption ? { caption: f.caption } : {},
            ...C.sizeBytes !== void 0 ? { sizeBytes: C.sizeBytes } : {},
            authorized: C.authorized,
            createdAtIso: f.timestampIso
          };
          l.ingestLiveMcpEventToChatAndCursors(f, T);
        }).catch(() => {
          !t || !l.isCurrentChatSession(a, p) || l.ingestLiveMcpEventToChatAndCursors(f);
        });
      }
    });
    return () => {
      t = !1, g();
    };
  }, [e, l, ae, w.id, j.projectChatEpoch]), b.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    const a = w.id, p = j.projectChatEpoch, g = ae, f = l.getCollaborationRoom().messages;
    for (const C of f) {
      const T = [
        ...C.turnTrace?.intermediateMedia ?? [],
        ...C.turnTrace?.activitySteps?.flatMap((_) => _.mediaItems ?? []) ?? []
      ];
      for (const _ of T) {
        if (_.sourceUriOrPath.startsWith(("https:"+"//")) || _.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${a}\0${g ?? ""}\0${C.messageId}\0${_.sourceUriOrPath}`, O = at.current.get(M), z = typeof _.playbackUrl == "string" && _.playbackUrl.startsWith("ovs-media://local/");
        if (!(_.authorized && _.playbackUrl && (!z || Ys.current.has(_.playbackUrl) || O && typeof O == "object" && O.playbackUrl === _.playbackUrl)) && !(O === "pending" || O === "denied")) {
          if (O && typeof O == "object") {
            l.updateMessageIntermediateMedia(C.messageId, {
              ..._,
              authorized: !0,
              playbackUrl: O.playbackUrl,
              mimeType: O.mimeType ?? _.mimeType,
              sizeBytes: O.sizeBytes ?? _.sizeBytes
            });
            continue;
          }
          at.current.set(M, "pending"), t({
            mediaPathOrUri: _.sourceUriOrPath,
            displayName: _.displayName,
            caption: _.caption,
            kind: _.kind,
            projectFilePath: g
          }).then(($) => {
            if (!eo.current || !l.isCurrentChatSession(a, p) || Pe.current !== g) {
              at.current.get(M) === "pending" && at.current.delete(M);
              return;
            }
            $.ok && $.authorized && $.playbackUrl ? (Ys.current.add($.playbackUrl), at.current.set(M, {
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType,
              sizeBytes: $.sizeBytes
            }), l.updateMessageIntermediateMedia(C.messageId, {
              ..._,
              authorized: !0,
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType ?? _.mimeType,
              sizeBytes: $.sizeBytes ?? _.sizeBytes
            })) : (at.current.set(M, "denied"), (_.authorized || _.playbackUrl) && l.updateMessageIntermediateMedia(C.messageId, {
              ..._,
              authorized: !1,
              playbackUrl: void 0
            }));
          }).catch(() => {
            if (!eo.current || !l.isCurrentChatSession(a, p) || Pe.current !== g) {
              at.current.get(M) === "pending" && at.current.delete(M);
              return;
            }
            at.current.set(M, "denied"), (_.authorized || _.playbackUrl) && l.updateMessageIntermediateMedia(C.messageId, {
              ..._,
              authorized: !1,
              playbackUrl: void 0
            });
          });
        }
      }
    }
  }, [
    e,
    l,
    j.project.collaborationRoom?.messages,
    ae,
    w.id,
    j.projectChatEpoch
  ]);
  const ni = b.useMemo(() => (j.project.collaborationRoom?.messages ?? []).some(
    (a) => a.turnTrace?.agentStatusDetail === "waiting_approval" || !!a.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : Js.some(
    (a) => a.status === "pending" && (a.source === "orca_gate" || a.source === "orca_permission")
  ), [j.project.collaborationRoom?.messages, Js]);
  b.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !Qs) {
      ts((f) => f.length === 0 ? f : []);
      return;
    }
    const a = w.id, p = j.projectChatEpoch, g = Te.map((f) => f.botId);
    return fn(async (f) => {
      const C = await t({
        environmentId: Ae,
        botIds: g,
        includeOrchestration: ni
      }).catch(() => ({ ok: !1, items: [] }));
      !f() || !l.isCurrentChatSession(a, p) || !C.ok || ts((T) => T.length === 0 && C.items.length === 0 || T.length === C.items.length && T.every((_, M) => {
        const O = C.items[M];
        return _.snapshotId === O.snapshotId && _.source === O.source && _.itemId === O.itemId && _.version === O.version && _.gateId === O.gateId && _.status === O.status && _.question === O.question && _.context === O.context && _.selectedSummary === O.selectedSummary && (_.options?.length ?? 0) === (O.options?.length ?? 0);
      }) ? T : [...C.items]);
    }, 3500);
  }, [
    e,
    l,
    w.id,
    j.projectChatEpoch,
    Qs,
    Te,
    Ae,
    ni
  ]);
  const _r = b.useCallback(
    async (t, a, p) => {
      const g = w.id, f = j.projectChatEpoch, C = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, T = () => Xs((z) => {
        if (!z[C]) return z;
        const $ = { ...z };
        return delete $[C], $;
      });
      if (t.source === "orca_bot_item" && t.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const z = await e.resolveOrcaBotItemNeedsYou({
          environmentId: t.environmentId ?? Ae,
          itemId: t.itemId,
          expectedVersion: t.version ?? 1,
          comment: a,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (!l.isCurrentChatSession(g, f)) return;
        if (z.ok) {
          T();
          const $ = z.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, z.selectedSummary ?? a, $), ts(
            (se) => se.filter((W) => W.itemId !== t.itemId)
          );
          return;
        }
        z.versionConflict && z.refreshedItem && ts(
          ($) => $.map(
            (se) => se.itemId === t.itemId ? z.refreshedItem : se
          )
        ), Xs(($) => ({
          ...$,
          [C]: z.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const _ = t.environmentId ?? Ae;
      let M = null;
      if (t.source === "orca_gate" && t.gateId)
        M = {
          kind: "decision_gate",
          environmentId: _,
          gateId: t.gateId,
          resolution: a
        };
      else if (t.source === "orca_permission" && t.dispatchId && t.approvalId) {
        const z = /拒绝|deny|reject|取消/i.test(a);
        M = {
          kind: "worker_permission",
          environmentId: _,
          dispatchId: t.dispatchId,
          approvalId: t.approvalId,
          decision: z ? "deny" : "approve",
          reason: a
        };
      } else t.source === "orca_waiting_reply" && t.sessionId && (M = {
        kind: "chat_waiting_reply",
        environmentId: _,
        sessionId: t.sessionId,
        replyText: a
      });
      if (!M) return;
      const O = await e.resolveRuntimeApproval(M);
      l.isCurrentChatSession(g, f) && (O.ok ? (T(), l.resolveNativeNeedMeInProject(t, a, (/* @__PURE__ */ new Date()).toISOString()), ts(
        (z) => z.filter(
          ($) => ($.snapshotId ?? `${$.source}:${$.itemId ?? $.gateId ?? $.approvalId ?? $.sessionId ?? $.question}`) !== C
        )
      )) : Xs((z) => ({
        ...z,
        [C]: O.messageZh || O.error || "确认提交失败"
      })));
    },
    [e, Ae, l, w.id, j.projectChatEpoch]
  ), Br = b.useCallback(
    async (t, a) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = w.id, g = j.projectChatEpoch, f = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: a.sourceUriOrPath,
        displayName: a.displayName,
        caption: a.caption,
        kind: a.kind,
        projectFilePath: ae
      });
      if (l.isCurrentChatSession(p, g))
        if (f.ok && f.authorized && f.playbackUrl) {
          Ys.current.add(f.playbackUrl);
          const C = `${p}\0${ae ?? ""}\0${t}\0${a.sourceUriOrPath}`;
          at.current.set(C, {
            playbackUrl: f.playbackUrl,
            mimeType: f.mimeType,
            sizeBytes: f.sizeBytes
          }), l.updateMessageIntermediateMedia(t, {
            ...a,
            authorized: !0,
            playbackUrl: f.playbackUrl,
            mimeType: f.mimeType ?? a.mimeType,
            sizeBytes: f.sizeBytes ?? a.sizeBytes
          });
        } else
          le(f.error ?? "无法授权读取该本机媒体文件。");
    },
    [e, l, ae, w.id, j.projectChatEpoch]
  ), Ar = b.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith(("https:"+"//"))) {
        if (!t.authorized && e.authorizeChatIntermediateMedia) {
          const p = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: t.sourceUriOrPath,
            displayName: t.displayName,
            caption: t.caption,
            kind: t.kind,
            projectFilePath: ae
          });
          if (!p.ok || !p.authorized) {
            le(p.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
        }
        const a = await e.importActionLocalMedia(t.sourceUriOrPath);
        if (a.ok) {
          l.importMediaFiles([a.media]);
          return;
        }
        le(a.error);
        return;
      }
      t.playbackUrl && (t.kind === "image" || t.kind === "video" || t.kind === "audio") && l.importMediaFiles([
        {
          filePath: t.sourceUriOrPath,
          name: t.displayName,
          kind: t.kind,
          mimeType: t.mimeType ?? (t.kind === "image" ? "image/png" : t.kind === "video" ? "video/mp4" : "audio/mpeg"),
          playbackUrl: t.playbackUrl,
          durationSeconds: t.kind === "image" ? 3 : 5,
          hasAudio: t.kind !== "image"
        }
      ]);
    },
    [e, l, ae]
  ), wr = b.useMemo(
    () => Td({
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Oe?.runtimeReachable,
      linkedBotCount: Te.length
    }),
    [Te.length, Oe?.runtimeReachable]
  );
  b.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ae,
      activeProjectRevision: w.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: $e,
      linkedStudioBots: Te.map((t) => t.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...Lt.map((t) => t.decisionId),
        ...Js.map((t) => t.snapshotId ?? t.itemId ?? t.gateId ?? "").filter(Boolean)
      ],
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ae,
    w.revision,
    s,
    $e,
    Te,
    w.permissionMode,
    Lt
  ]);
  const Ut = () => {
    if (e?.discoverStudioBots) {
      Mt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ae
      }).then((t) => {
        Vt.current = t.groupBindingSignature;
        const a = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        Dt(t), Fs(a), Fn(t?.probeDurationMs), l.syncDiscoveredStudioBots(a), Le(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Mt(!1);
      });
      return;
    }
    qo();
  }, Vo = (t) => {
    t.mcpInstallStatuses && hs((a) => {
      const p = new Set(a);
      for (const g of t.mcpInstallStatuses)
        g.status === "failed" ? p.add(g.botId) : p.delete(g.botId);
      return p;
    });
  }, Er = async (t, a = "local") => {
    if (!go.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        ii(t, "bind", !0);
        return;
      }
      go.current.add(t);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: a
        });
        hs((g) => {
          const f = new Set(g);
          return p.ok && p.hasVideoStudioMcp ? f.delete(t) : f.add(t), f;
        }), Ve(p.ok ? "success" : "error"), Le(p.messageZh), p.ok && Ut();
      } catch (p) {
        hs((g) => {
          const f = new Set(g);
          return f.add(t), f;
        }), Ve("error"), Le(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        go.current.delete(t);
      }
    }
  }, ii = (t, a, p) => {
    const f = Ie.find((T) => T.botId === t)?.displayName ?? t, C = a === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: f,
        projectPath: ae,
        action: a,
        attachVideoStudioMcp: C
      }).then((T) => {
        kt(null), Ve(T.ok ? "success" : "error"), Le(T.messageZh), a === "bind" && C && hs((_) => {
          const M = new Set(_);
          return T.mcpAttached ? M.delete(t) : M.add(t), M;
        }), T.ok && Ut();
      }).catch((T) => {
        kt(null), Ve("error"), Le(
          T instanceof Error && T.message ? T.message : "授权或绑定 Studio Bot 失败"
        ), a === "bind" && C && hs((_) => {
          const M = new Set(_);
          return M.add(t), M;
        });
      });
      return;
    }
    Fs(
      (T) => T.map((_) => {
        if (_.botId !== t) return _;
        const M = a === "bind", O = M && (_.signals.hasVideoStudioMcp || !!C);
        return {
          ..._,
          linkState: M ? O ? "linked_ready" : "needs_mcp_setup" : _.signals.hasVideoStudioMcp || _.signals.installedOvsSkills.length > 0 || _.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ..._.signals,
            hasVideoStudioMcp: O,
            explicitProjectBinding: M
          }
        };
      })
    ), kt(null), Ve("success"), Le(
      a === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, ai = () => {
    const t = Ie.filter(
      (C) => C.origin === "orca_real_bot"
    );
    if (t.length === 0) return [];
    const a = t.filter((C) => C.linkState !== "unrelated_hidden"), p = t.filter((C) => C.linkState === "unrelated_hidden"), g = (C) => ({
      botId: C.botId,
      displayName: C.displayName,
      agent: C.agent,
      specialtySummary: C.specialtySummary,
      hasVideoStudioMcp: C.signals.hasVideoStudioMcp,
      installedOvsSkills: [...C.signals.installedOvsSkills],
      soulCapabilityTag: C.signals.soulCapabilityTag,
      paused: C.paused,
      linkState: C.linkState,
      ...C.hostLabel !== void 0 ? { hostLabel: C.hostLabel } : {},
      ...C.isRemoteHost !== void 0 ? { isRemoteHost: C.isRemoteHost } : {},
      ...C.server !== void 0 ? { server: C.server } : {}
    }), f = [];
    return a.length > 0 && f.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: St,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(g)
    }), p.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: St,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(g)
    }), f;
  }, ri = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      _n(!0), st(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(St),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, a]) => {
        yo(t), xn(
          a.length > 0 ? a : ai()
        );
      }).catch((t) => {
        st(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        _n(!1);
      });
      return;
    }
    k || xn(ai());
  }, Zo = (t) => {
    Ma(t), st(null), tt(null), Mn(!0), ri();
  }, Nr = (t) => {
    if (st(null), e?.importOrcaGroupToProject) {
      zt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: ae
      }).then((M) => {
        Vo(M), Ns(M), Po(M.groupName), ht("success"), tt(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && l.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), Ut();
      }).catch((M) => {
        st(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        zt(!1);
      });
      return;
    }
    const a = Rn.find((M) => M.groupId === t.groupId), p = [
      ...a?.members ?? [],
      ...Ie.filter((M) => M.origin === "orca_real_bot").map((M) => ({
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
      }))
    ], g = new Map(p.map((M) => [M.botId, M])), f = t.memberBotIds && t.memberBotIds.length > 0 ? t.memberBotIds.map((M) => g.get(M)).filter((M) => !!M) : a?.members ?? [];
    if (f.length === 0) {
      st("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const C = f.find((M) => M.botId === t.defaultResponderBotId) ?? f[0], T = t.groupName ?? a?.name ?? "Orca 协作群", _ = f.map((M) => M.displayName);
    Po(T), C && l.setDefaultResponderBotId(C.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((M) => M.botId)
    }), Ns({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: St,
      groupName: T,
      linkedBotIds: f.map((M) => M.botId),
      defaultResponderBotId: C?.botId ?? null,
      memberStatuses: f.map((M, O) => ({
        roleKey: `group-member-${O + 1}`,
        requestedName: M.displayName,
        displayName: M.displayName,
        botId: M.botId,
        state: M.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: M.botId === C?.botId,
        hasVideoStudioMcp: M.hasVideoStudioMcp
      })),
      ...St === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ai(
          T,
          _,
          ae
        )
      } : {},
      messageZh: `已接入团队「${T}」（共 ${f.length} 位成员：${_.join("、")}），默认负责人已设为「${C?.displayName ?? "默认负责人"}」。`
    }), ht("success"), tt(
      `已接入团队「${T}」（共 ${f.length} 位成员：${_.join("、")}），默认负责人已设为「${C?.displayName ?? "默认负责人"}」。`
    );
  }, ci = async (t) => {
    Vo(t), Ns(t), yo(t.modeUsed), Po(t.groupName);
    const a = t.linkedBotIds.length, p = t.memberStatuses.length > 0 && a === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || p) {
      ko(!1), ht("success"), tt(
        t.messageZh ?? `团队「${t.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Ut();
      return;
    }
    const g = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (g ? await Ft(g) : !1) ? (ko(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ht("info"), tt(
      t.targetHintZh ?? t.messageZh ?? no
    )) : (ht("warning"), tt(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ht("info"), tt(
      t.targetHintZh ?? t.messageZh ?? no
    ))) : (ko(!0), ht("warning"), tt(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Ut();
  }, jr = (t) => {
    if (st(null), e?.provisionTeamFromTemplate) {
      zt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: ae
      }).then((O) => ci(O)).catch((O) => {
        st(
          O instanceof Error ? O.message : "生成建队指令失败"
        );
      }).finally(() => {
        zt(!1);
      });
      return;
    }
    const a = xd(t.templateId);
    if (!a) return;
    const p = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? a.members.filter((O) => t.selectedRoleKeys.includes(O.roleKey)) : a.members, g = t.groupName?.trim() || a.defaultGroupName, f = p.map((O, z) => {
      const $ = t.memberNameOverrides?.[O.roleKey]?.trim() || O.defaultName;
      return {
        roleKey: O.roleKey,
        requestedName: $,
        displayName: $,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: t.defaultLeadRoleKey ? O.roleKey === t.defaultLeadRoleKey : z === 0,
        hasVideoStudioMcp: !1
      };
    }), C = p.map((O, z) => ({
      name: t.memberNameOverrides?.[O.roleKey]?.trim() || O.defaultName,
      purpose: O.purposeOneLine,
      isDefaultLead: t.defaultLeadRoleKey ? O.roleKey === t.defaultLeadRoleKey : z === 0
    })), T = _d({
      groupName: g,
      members: C,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), _ = C.map(
      (O) => Bd({
        name: O.name,
        purpose: O.purpose,
        ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: T,
      targetHintZh: no,
      offerCommands: _,
      modeUsed: St,
      groupName: g,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...St === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ai(
          g,
          f.map((O) => O.displayName),
          ae
        )
      } : {},
      messageZh: no
    };
    ci(M);
  }, Or = (t) => {
    if (st(null), e?.refreshTemplateProvisioningStatus) {
      zt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: ae
      }).then((a) => {
        Vo(a), Ns(a), yo(a.modeUsed);
        const p = a.memberStatuses.filter(
          (g) => g.state === "ready_linked"
        ).length;
        ht(p > 0 ? "success" : "info"), tt(
          a.messageZh ?? `已刷新：当前已就绪 ${p} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && Ut();
      }).catch((a) => {
        st(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        zt(!1);
      });
      return;
    }
    ht("info"), tt(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Dr = (t, a) => {
    const p = async (g) => {
      if (!g.ok) {
        kt(g.botPromptText || null), Ve("error"), Le(g.messageZh);
        return;
      }
      if (g.cardPoppedInOrca === !0) {
        So(!1), kt(null), Ve("success"), Le(g.messageZh);
        return;
      }
      if (kt(g.botPromptText), !await Ft(g.botPromptText)) {
        So(!0), Ve("warning"), Le(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (So(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ve("warning"), Le(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ve("info"), Le(g.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: a }).then((g) => p(g)).catch((g) => {
        kt(null), Ve("error"), Le(
          g instanceof Error ? g.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const g = Md({ name: t, purpose: a }), f = Rd(t);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: g,
        targetHintZh: f,
        messageZh: f
      });
    } catch (g) {
      kt(null), Ve("error"), Le(
        g instanceof Error ? g.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, li = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Te.map((p) => p.botId)
    }), Fs(
      (p) => p.map((g) => ({ ...g, isDefaultLead: g.botId === t }))
    );
    const a = Ie.find((p) => p.botId === t);
    ie(
      `已将「${a?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Wo = async (t) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: ae ?? w.orcaConnection?.boundProjectPath ?? null,
          ...t
        })).messageZh;
      else if (e?.openOrcaApp) {
        const p = await e.openOrcaApp();
        a = p.ok ? "已打开 Orca 桌面端。" : p.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (p) {
      a = `无法打开 Orca：${p instanceof Error ? p.message : String(p)}`;
    }
    return Ua(a), a;
  }, di = (t, a) => {
    if (!$s || yn(t) || a && a.length > 0) return !1;
    const p = [
      ...Ie,
      ...wt($e)
    ].flatMap(
      (g) => [g.botId, g.displayName, g.displayName.replace(/\s+/g, ""), g.alias, g.mentionHandle].filter((f) => !!f).map((f) => f.trim().replace(/^@/, "").toLowerCase())
    );
    return wd(t, p).length === 0;
  }, ui = G === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Cs = async (t, a) => {
    if (di(a.content, a.explicitMentions)) {
      le(ui);
      return;
    }
    const p = Se.current, g = () => Se.current === p && l.isCurrentChatSession(w.id, j.projectChatEpoch);
    if (!g()) return;
    Nn(({ [t]: C, ...T }) => T);
    let f;
    try {
      const C = Date.now(), T = w.tracks.flatMap((O) => O.clips), _ = a.rotateOnModelChange ?? Va, M = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: s,
        requireOrca: !0,
        ...Ae && !a.environmentId ? { environmentId: Ae } : {},
        ...es && !_ && !a.preferredSessionId && gt ? {
          preferredSessionId: es,
          preferredSessionBotId: gt
        } : {},
        ...mt && !a.agentId ? { agentId: mt } : {},
        ...Et && !a.modelId ? { modelId: Et } : {},
        ...fs && !a.effort ? { effort: fs } : {},
        ..._ ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: T.length,
          durationSec: T.reduce((O, z) => Math.max(
            O,
            us(z.timelineStart) + us(z.sourceRange.duration)
          ), 0),
          defaultResponderBotId: $s ? void 0 : $e ?? void 0,
          liveProject: w
        }
      });
      if (!g()) return;
      if (_ && M?.ok && qt(!1), M?.dispatchedTargets?.length) {
        const O = Date.now();
        Ds((W) => {
          const be = { ...W };
          for (const pe of M.dispatchedTargets)
            pe.botId && pe.chatId && (be[pe.botId] = pe.chatId);
          return be;
        }), l.appendCollaborationMessages(M.dispatchedTargets.map((W) => ({
          messageId: `msg_orca_${W.turnTag}`,
          senderType: "bot",
          senderId: W.botId,
          senderName: W.botName,
          content: `已发送给「${W.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [W.botId],
          sourceCarrier: s,
          turnTrace: {
            turnId: W.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: W.chatId,
            startedAtMs: C,
            orcaChatEnvironment: W.environment
          },
          createdAtIso: new Date(C).toISOString()
        })), Ie, !1);
        const z = l.getCollaborationRoom().messages, $ = [];
        let se = !1;
        for (const W of M.dispatchedTargets) {
          const be = `msg_orca_${W.turnTag}`;
          if (z.some(
            (oe) => oe.messageId === be && oe.turnTrace?.state === "working"
          ))
            p.set(be, {
              target: W,
              expiresAt: O + co,
              maxWallClockAt: O + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), se = !0;
          else {
            const oe = l.findConvergedCollaborationMessage(be, W.turnTag);
            oe && $.push(oe);
          }
        }
        se && (l.setActivePendingMessageIds(new Set(Se.current.keys())), Us.current(500));
        for (const W of $)
          if (await Qi(l, W, e, os), !g()) return;
      }
      M?.failedTargets?.length ? f = {
        error: M.error || M.messageZh,
        errorCode: M.errorCode,
        recoverableActions: M.recoverableActions,
        botIds: M.failedTargets.map(({ botId: O }) => O)
      } : !M?.ok || !M.messageId ? f = {
        error: M?.error ?? M?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: M?.errorCode,
        recoverableActions: M?.recoverableActions
      } : M.dispatchedTargets?.length || (f = { messageId: M.messageId });
    } catch (C) {
      f = { error: C instanceof Error ? C.message : String(C), botIds: a.explicitMentions };
    }
    if (f && g()) {
      const C = f;
      Nn((T) => ({ ...T, [t]: C }));
    }
  }, $r = async () => {
    ot.current += 1;
    const t = ot.current;
    for (const [a] of Se.current)
      l.updateCollaborationMessageTurnState(a, "interrupted", {
        recordHistory: !1
      });
    if (Se.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Ls(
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
        projectId: w.id,
        ...Ao?.activeChainId ? { rootUserMessageId: Ao.activeChainId } : {}
      }).catch(() => {
      });
      a?.relayStatus && ot.current === t && l.isCurrentChatSession(w.id, j.projectChatEpoch) && Ls(a.relayStatus);
    }
    ie("已停止团队协作，后续接力已取消。");
  }, pi = b.useRef(/* @__PURE__ */ new Set()), hi = w.name && w.name.trim() && w.name.trim() !== "未命名工程" ? w.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ss = async (t) => {
    le(null);
    const a = yn(t.content);
    if (a === "/handoff-orca") {
      await Wo();
      return;
    }
    if (di(t.content)) {
      le(ui);
      return;
    }
    const p = `${w.id}:${j.projectChatEpoch}`, g = w.tracks.every((_) => _.clips.length === 0), f = zo.messages.length > 0;
    let C = t.content;
    if (!uo(a) && g && !f && !pi.current.has(p) && (pi.current.add(p), e?.manageAestheticSim))
      try {
        const _ = await e.manageAestheticSim({
          action: "query",
          scopeTag: hi,
          limit: 5
        });
        if (!l.isCurrentChatSession(w.id, j.projectChatEpoch))
          return;
        if (_.ok && _.rules.length > 0) {
          const M = qd(_.rules);
          M && !C.includes("[OVS-Aesthetic-SIM]") && (C = `${M}

${C}`);
        }
      } catch {
      }
    if (!uo(a) && Te.length > 0) {
      const _ = `msg_u_${crypto.randomUUID()}`;
      l.appendCollaborationMessages([{
        messageId: _,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: t.content.trim() || "（已附加素材文件）",
        attachments: t.attachments ? [...t.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: s,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], Ie, !1), await Cs(_, { ...t, content: C });
      return;
    }
    const T = l.dispatchCollaborationRoomTurn(
      {
        content: t.content,
        attachments: t.attachments,
        sourceCarrier: s
      },
      wt($e)
    );
    if (!T.ok) {
      le(T.messageZh);
      return;
    }
    uo(a) && ie(T.summaryZh), T.linkedPatchId && ft(T.linkedPatchId);
  }, qo = () => {
    if (!e?.probeOrcaHost) {
      Dt(gn);
      return;
    }
    Mt(!0), e.probeOrcaHost().then((t) => {
      Dt(t), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: t.runtimeReachable
      });
    }).finally(() => {
      Mt(!1);
    });
  }, mi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && qo();
    });
  }, Qo = async () => {
    const t = ae ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Se.current.keys()));
      const a = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        a,
        t
      );
      if (p.ok && p.filePath) {
        const g = p.filePath !== Pe.current, f = g ? ++V.current : V.current;
        return g && (ee(null), te(!1)), Pe.current = p.filePath, Tt(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), $t(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((C) => {
          f !== V.current || Pe.current !== p.filePath || l.setGitHubBinding(C);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return t;
  }, Lr = async () => {
    Xt(!0), De(null);
    try {
      const t = await Qo();
      if (!t)
        return De(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = t.split(/[/\\]/).pop() ?? t;
      return De(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return De(ls(t)), null;
    } finally {
      Xt(!1);
    }
  }, Jo = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const a = ++V.current;
      Ue(!1), Qe(void 0), ee(null), te(!1), De(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), Pe.current = t.filePath, Tt(t.filePath), $t(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Se.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((p) => {
        a !== V.current || Pe.current !== t.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, Ur = () => {
    e?.listLocalProjects && (L(!0), e.listLocalProjects().then((t) => ws(t)).catch(() => {
    }).finally(() => L(!1)));
  }, Fr = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((a) => {
      if (!a) return;
      const p = ++V.current;
      Ue(!1), Qe(void 0), qe(!1), ee(null), te(!1), De(null), l.applyExternalProjectDocument(a.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), Pe.current = a.filePath, Tt(a.filePath), $t(`已打开：${a.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Se.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((g) => {
        p !== V.current || Pe.current !== a.filePath || l.setGitHubBinding(g);
      }).catch(() => {
      });
    });
  }, fi = () => {
    e?.newProject && e.newProject().then((t) => {
      V.current += 1, Ue(!1), Qe(void 0), it({ scopeKey: ye.current, urls: {} }), qe(!1), ie(null), le(null), ee(null), te(!1), De(null), Pe.current = t.orcaConnection?.boundProjectPath ?? null, Tt(t.orcaConnection?.boundProjectPath ?? null), $t("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      $t(t instanceof Error ? t.message : String(t));
    });
  }, Hr = () => {
    !e?.importProjectAsTimelineDialog || et || (ut(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Ue(!1), Qe(void 0), l.importProjectAsTimeline(t.project) && ie(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      le(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      ut(!1);
    }));
  }, gi = () => {
    const t = l.getSnapshot().project, a = Rs(t), p = Ct(t);
    return a.find((g) => g.id === p)?.name ?? "主时间轴";
  }, os = async () => {
    if (!Be || !e?.createGitCheckpoint) return;
    const t = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const a = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(a, t, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${gi()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), Ne && ks();
      } catch {
      }
  }, ks = () => {
    const t = ++V.current, a = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null, g = () => {
      const f = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return t === V.current && f === p;
    };
    if (p && e?.inspectGitHubBinding && e.inspectGitHubBinding(p).then((f) => {
      g() && l.setGitHubBinding(f);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const f = ++re.current;
      Y(!0), e.listGitHubAccountRepos().then((C) => {
        f === re.current && Z(C);
      }).catch((C) => {
        if (f !== re.current) return;
        const T = C instanceof Error ? C.message : String(C ?? ""), _ = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(T);
        Z({
          ok: !1,
          status: _ ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: _ ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        f === re.current && Y(!1);
      });
    }
    p && e?.listGitVersionHistory ? (te(!0), e.listGitVersionHistory({ projectFilePath: p, limit: 20 }).then((f) => {
      g() && ee(f);
    }).catch(() => {
    }).finally(() => {
      t === V.current && te(!1);
    })) : te(!1);
  }, Gr = (t) => {
    const a = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null;
    !p || !e?.rollbackGitVersion || (Xt(!0), De(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: t }).then((g) => {
      g.ok && g.restoredProject ? (Ue(!1), Qe(void 0), l.applyExternalProjectDocument(g.restoredProject), g.binding && l.setGitHubBinding(g.binding), De(g.message), ks()) : (g.binding && l.setGitHubBinding(g.binding), De(ls(g.message, g.code)));
    }).catch((g) => {
      De(ls(g));
    }).finally(() => {
      Xt(!1);
    }));
  }, Xo = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Se.current.keys()));
    const a = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(a, ae, t).then((p) => {
      if (p.ok && p.filePath) {
        const g = Pe.current ?? ae, f = p.filePath !== g;
        f && (V.current += 1, Pe.current = p.filePath, ee(null), te(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), Tt(p.filePath), $t(`已保存：${p.filePath.split(/[/\\]/).pop()}`), f && ks();
      }
    });
  }, Kr = (t) => {
    qn(!0), le(null), l.runFourBotDemoPipeline({ templateId: t }).then((a) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), g = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Je["director-bot"].displayNameZh,
        content: a.messageZh,
        mentions: [],
        routedToBotIds: [...a.activeBotRoles],
        sourceCarrier: s,
        ...a.patchIds[0] ? { linkedProposalId: a.patchIds[0] } : {},
        createdAtIso: p
      };
      l.appendCollaborationMessages([g], Ie), ie(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && ft(a.patchIds[0]);
    }).finally(() => {
      qn(!1);
    });
  }, zr = (t, a) => {
    Xt(!0), De(null), vp({
      action: t,
      options: a,
      store: l,
      hostAdapter: e,
      boundProjectPath: ae,
      bindProject: Qo
    }).then((p) => {
      De(p.statusMessage), ks();
    }).catch((p) => {
      De(ls(p));
    }).finally(() => {
      Xt(!1);
    });
  }, vi = (t) => {
    le(null), os().then(() => {
      const a = l.acceptBotPatch(t);
      if (!a.ok) {
        le(a.error ?? "采纳提案失败");
        return;
      }
      jt === t && ft(null), ie("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, Ss = async (t, a, p) => {
    if (!pt.current.has(t.decisionId)) {
      if (le(null), t.providerBudgetRequest) {
        const g = t.providerBudgetRequest;
        if (a.actionType === "cancel") {
          const f = e?.rejectUniversalProviderBudget;
          pt.current.add(t.decisionId), Es(new Set(pt.current));
          try {
            f && await Promise.resolve(f({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            pt.current.delete(t.decisionId), Es(new Set(pt.current)), l.removePendingNeedsMeCard(t.decisionId), ie(
              G === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (a.actionType === "approve_plan" || a.actionType === "raise_cap") {
          const f = a.payload?.maxBudgetCeilingUsd, C = typeof f == "number" && Number.isFinite(f) && f > 0 ? f : g.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              G === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          pt.current.add(t.decisionId), Es(new Set(pt.current));
          try {
            const T = await e.approveUniversalProviderBudget({
              projectId: g.projectId,
              providerId: g.providerId,
              modelId: g.modelId,
              inputSha256: g.inputSha256,
              maxBudgetCeilingUsd: C,
              decisionId: t.decisionId
            });
            if (!T.ok) {
              le(T.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), ie(
              G === "zh-CN" ? `已授权 ${g.modelId} 单次上限 $${T.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${g.modelId} up to $${T.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const _ = Te.find((O) => O.botId === $e) ?? Te[0], M = $s && _ ? `@${_.displayName} ` : "";
            ss({
              content: `${M}已批准 ${g.modelId} 单次预算上限 $${T.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${T.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (T) {
            le(
              T instanceof Error ? T.message : G === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            pt.current.delete(t.decisionId), Es(new Set(pt.current));
          }
          return;
        }
        return;
      }
      if (a.actionType === "apply_conflict_candidate" && t.conflictId) {
        const g = typeof a.payload?.candidateId == "string" ? a.payload.candidateId : void 0, f = l.resolveConflict({
          conflictId: t.conflictId,
          executionMode: "manual_apply",
          expectedRevision: l.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: g
        });
        f.ok ? (Ot(null), ie(
          `已采纳冲突方案（${f.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : le(f.messageZh);
        return;
      }
      if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
        const g = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
        if (g) {
          if (a.actionType === "cancel")
            l.rejectTimelineEditProposal(g), ie("已取消本次时间线提案，原镜头保持不变。");
          else if (a.actionType === "approve_plan") {
            await os();
            const C = l.applyTimelineEditProposal(g, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            C.ok ? ie("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(C.messageZh);
          } else {
            await os();
            const C = l.applyTimelineEditProposal(g, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            C.ok ? ie("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(C.messageZh);
          }
          return;
        }
        const f = l.getSnapshot().activeExecutionPlan;
        if (f && (!t.planId || f.planId === t.planId)) {
          const C = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, T = l.approveExecutionPlan({
            plan: f,
            action: a.actionType,
            ...p ? { stepOverrides: p } : {},
            ...C !== void 0 ? { raisedRunCostCapUsd: C } : {}
          });
          if (!T.ok) {
            le(T.messageZh);
            return;
          }
          if (T.cancelled) {
            ie(T.messageZh);
            return;
          }
          Cr();
          return;
        }
        if (a.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), ie("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), ie("已按你的选择处理待决策项。");
      }
    }
  }, yi = (t, a) => {
    const p = a.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const f = t.options.find((C) => C.actionType === "downgrade_local");
      if (f) {
        Ss(t, f);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const f = t.options.find((C) => C.actionType === "cancel");
      if (f) {
        Ss(t, f);
        return;
      }
    }
    const g = t.options.find((f) => f.recommended) ?? t.options[0];
    g && (Ss(t, g), ie(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, bi = (t) => {
    const a = l.rollbackConflictResolution({
      auditId: t,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      le(a.messageZh);
      return;
    }
    le(null), ie(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Vr = async (t, a) => {
    let p = a?.overlayAssets;
    if (t === "local-render" && !p && e?.captureOverlayAssets) {
      const f = l.getSnapshot().project, C = l.exportProvider.createDefaultLocalRenderSpec(f, a?.localRender);
      p = await e.captureOverlayAssets(f, C, {
        outputDir: a?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    l.planExport(t, { ...a, overlayAssets: p });
    const g = l.getSnapshot().lastExportPreview;
    if (e && g) {
      const f = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: t === "local-render" ? `${g.fileName}.txt` : g.fileName,
        mimeType: g.mimeType,
        ...f ? { bytes: f.encode(g.content) } : {}
      });
    }
  }, Ft = async (t) => {
    if (e?.copyToClipboard)
      try {
        if (await e.copyToClipboard(t) === !0) return !0;
      } catch {
      }
    try {
      if (typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function")
        return await navigator.clipboard.writeText(t), !0;
    } catch {
    }
    if (typeof document < "u" && document.body && typeof document.createElement == "function" && typeof document.execCommand == "function") {
      const a = document.createElement("textarea");
      a.value = t, a.setAttribute("readonly", ""), a.style.position = "fixed", a.style.top = "-9999px", a.style.left = "-9999px", a.style.opacity = "0", document.body.appendChild(a);
      try {
        if (a.focus(), a.select(), a.setSelectionRange(0, t.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        a.parentNode && a.parentNode.removeChild(a);
      }
    }
    return !1;
  }, Zr = b.useCallback((t) => l.renameProject(t), [l]), Wr = b.useCallback(() => {
    Ke(!1), We(!1), ke(!1), Ee((t) => !t);
  }, []), qr = b.useCallback(() => {
    Ke(!1), We(!1), ke(!1), _e((t) => !t);
  }, []), Qr = q(() => {
    Ee(!1), _e(!1), Ke(!1), We(!1), ke((t) => {
      const a = !t;
      return a && Ur(), a;
    });
  }), Ii = b.useCallback(() => qe((t) => !t), []), Jr = b.useCallback(() => {
    Ke(!1), ke(!1), We((t) => !t);
  }, []), Xr = b.useCallback(() => {
    Hn("otio"), Eo(!0);
  }, []), Yr = b.useCallback(
    () => de((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), ec = b.useCallback(() => {
    Ee(!1), _e(!1), We(!1), ke(!1), Ke((t) => !t);
  }, []), tc = b.useCallback((t) => l.canUndoChatActions(t), [l]), sc = b.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), oc = q((t) => {
    os().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), nc = q((t, a, p) => {
    l.confirmChatMedia(
      t,
      a,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), ic = q((t, a) => {
    l.confirmAllChatMedia(
      t,
      a,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), ac = b.useCallback((t) => {
    Ga(t), Zt(null), Wt(null);
  }, []), rc = q((t) => {
    _o(t), Zt(null), Wt(null), es && qt(!0);
  }), cc = q((t, a) => {
    Zt(t), a && Wt(a), es && qt(!0);
  }), lc = q((t) => {
    Wt(t), es && qt(!0);
  }), dc = q(() => {
    const t = $e ?? Te[0]?.botId;
    !t || !e?.listMemberSessions || (Dn(!0), e.listMemberSessions({ environmentId: Ae, memberId: t }).then((a) => Os(a)).catch(() => Os([])).finally(() => Dn(!1)));
  }), uc = q((t) => {
    gt && Ds((a) => ({
      ...a,
      [gt]: t
    })), qt(!1);
  }), pc = q(() => {
    const t = gt;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Ae,
      memberId: t,
      ...mt ? { agentId: mt } : {},
      ...Et ? { modelId: Et } : {},
      ...fs ? { effort: fs } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((a) => {
      a.ok ? (Ds((p) => ({
        ...p,
        [t]: a.session.sessionId
      })), Os((p) => [a.session, ...p]), qt(!1), ie(`已为成员开启新对话：${a.session.title}`)) : le(a.error);
    });
  }), hc = q((t, a) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Ae,
      sessionId: t,
      title: a
    }).then((p) => {
      p.ok && Os(
        (g) => g.map((f) => f.sessionId === t ? { ...f, title: p.title } : f)
      );
    });
  }), mc = b.useCallback((t) => Qa(t), []), fc = q((t) => {
    ss({ ...t, deliveryMode: "steer_now" });
  }), gc = q(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const a = await e.resolveRuntimeApproval(t);
    return ie(a.messageZh), a;
  }), vc = q((t, a) => {
    const p = To[t.messageId], g = p && "error" in p ? p.botIds : void 0;
    if (a.kind === "cold_launch")
      Ds((f) => {
        const C = { ...f };
        for (const T of g ?? (gt ? [gt] : []))
          delete C[T];
        return C;
      }), Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: g,
        rotateOnModelChange: !0
      });
    else if (a.kind === "switch_fallback_model") {
      const f = xo.find((T) => T.modelId !== Et) ?? xo[0], C = Mo.find((T) => T.agentId !== mt) ?? Mo[0];
      f && Zt(f.modelId), C && _o(C.agentId), Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: g,
        agentId: a.agentId ?? C?.agentId,
        modelId: a.modelId ?? f?.modelId,
        rotateOnModelChange: !0
      });
    } else
      Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: g
      });
  }), yc = q((t, a) => {
    Ln(t ?? $e ?? null), $n(a ?? "soul"), Bo(!0);
  }), bc = q(li), Ic = b.useCallback(() => fo(!0), []), Cc = q(() => Zo("import-group")), kc = q(() => Zo("create-template")), Sc = q(Wo), Pc = b.useCallback(
    (t) => !!Se.current.get(t)?.blocked,
    []
  ), Tc = q((t) => {
    const a = Se.current.get(t);
    if (!a?.blocked) return;
    a.blocked = !1, a.failures = 0;
    const p = Date.now();
    a.expiresAt = p + co, a.maxWallClockAt = Math.max(a.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Us.current(0);
  }), Mc = q((t) => {
    const a = To[t.messageId];
    a && "error" in a && Cs(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: a.botIds
    });
  }), Rc = q(ss), xc = b.useCallback((t) => {
    const a = Se.current.delete(t);
    l.setActivePendingMessageIds(new Set(Se.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), ie(
      a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), _c = b.useCallback((t) => {
    tr((a) => [...a, t]), ie(`已加入追问队列：${t}`);
  }, []), Bc = q(Kr), Ac = q((t) => {
    ss({ content: t });
  }), wc = q(
    async ({ videoPath: t, contactSheetPngPath: a }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...a ? { outputPngPath: a } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), Ec = q(
    async (t) => {
      let a;
      return e?.manageAestheticSim && (a = await e.manageAestheticSim({
        action: "adopt",
        rules: [
          {
            ruleId: `sim_taste_${Date.now()}`,
            scopeTag: t.scopeTag,
            problemClass: "creator_taste_feedback",
            hypothesisZh: `创作者品味纠偏：${t.directive}`,
            actionableDirectiveZh: t.directive,
            beforeScore: t.report.totalScore,
            afterScore: Math.min(
              100,
              Math.max(85, Math.round((t.report.totalScore + 6) * 100) / 100)
            )
          }
        ]
      }), !a.ok) || await ss({
        content: `[品味纠偏] ${t.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), a;
    }
  ), Nc = b.useCallback(() => {
    Hn("local-render"), Eo(!0);
  }, []), jc = q(
    (t) => {
      const a = t.timecode ?? t.timecodeRange;
      ss({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${a}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), Oc = q(vi), Dc = b.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), $c = q((t) => {
    l.rejectBotPatch(t), jt === t && ft(null);
  }), Lc = q((t) => {
    Ot(null), nt && jt === t ? qe(!1) : (ft(t), qe(!0));
  }), Uc = b.useCallback((t, a) => {
    l.promoteTake(t, a);
  }, [l]), Fc = q((t) => {
    l.setExecutionPermissionMode(t, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), ie({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[t]);
  }), Hc = q((t, a) => {
    const p = w.budgetGuard?.cycleCostCapUsd ?? 20, g = Math.max(p, a);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: a,
      cycleCostCapUsd: g
    }), ie(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${g.toFixed(2)}。`
    );
  }), Gc = b.useCallback(() => {
    le(null);
    const t = l.runDemoCostApprovalScenario();
    ie(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), Kc = b.useCallback(() => {
    le(null);
    const t = l.runDemoMultiBotConflictScenario();
    ie(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), zc = b.useCallback(() => {
    le(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && ie(t.messageZh);
    });
  }, [l]), Vc = q(Ss), Zc = q(yi), Wc = q((t, a) => {
    nt && gs?.candidateId === t ? (qe(!1), Ot(null)) : (ft(null), Ot({ candidateId: t, patch: a }), qe(!0));
  }), qc = b.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), Qc = q(bi), Jc = b.useCallback(() => Hs(!0), []), Xc = q(() => {
    $r();
  }), Yc = b.useCallback(() => {
    le(null);
    const t = l.previewShotModelRouting(!0);
    nr(t);
    const a = t.filter(
      (g) => g.chosenChannel === "local_motion_graphic_ae"
    ).length, p = t.reduce(
      (g, f) => g + f.estimatedCostUsd,
      0
    );
    ie(
      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${t.length - a} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${t.some((g) => g.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), el = q((t) => {
    Ho(t);
  }), Ci = q(Jo), tl = b.useCallback(() => {
    E.restoreExpandedZone(), we(!0), D((t) => t + 1);
  }, [E.restoreExpandedZone]), sl = b.useCallback(() => Ue((t) => !t), []), ki = b.useCallback(() => l.undo(), [l]), Si = b.useCallback(() => l.redo(), [l]), ol = b.useCallback(() => {
    ar((t) => {
      const a = !t;
      return a && l.flushBotChoreography(), a;
    });
  }, [l]), nl = b.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), il = q(() => {
    Ho();
  }), al = b.useCallback((t) => l.selectClip(t), [l]), rl = b.useCallback((t) => l.scrubPlayhead(t), [l]), cl = b.useCallback((t) => l.splitClipAtPlayhead(t), [l]), ll = b.useCallback((t, a) => l.splitClipAtFrame(t, a), [l]), dl = b.useCallback(
    (t, a, p) => l.moveClip(t, a, p),
    [l]
  ), ul = b.useCallback(
    (t, a, p) => l.trimClip(t, a, p),
    [l]
  ), pl = b.useCallback((t) => l.rippleDeleteClip(t), [l]), hl = b.useCallback((t) => l.closeTrackGaps(t), [l]), ml = b.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), fl = b.useCallback((t) => l.toggleTrackSolo(t), [l]), gl = b.useCallback((t) => l.toggleTrackMute(t), [l]), vl = b.useCallback((t) => l.toggleTrackLock(t), [l]), yl = b.useCallback(() => {
    l.addVideoTrack();
  }, [l]), bl = b.useCallback(() => {
    l.addAudioTrack();
  }, [l]), Il = b.useCallback(
    (t, a) => {
      l.insertMediaClip(t, a);
    },
    [l]
  ), Cl = b.useCallback(
    (t, a, p) => {
      l.upsertSubtitleCue(t, a, p);
    },
    [l]
  ), kl = b.useCallback(() => l.beginHumanTimelineTransaction(), [l]), Sl = b.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), Pl = b.useMemo(() => {
    const t = (w.assetReferences ?? []).map((g) => `${g.id}:${g.name}:${g.referenceUris.join(",")}`).join("|"), a = Rs(w), p = a.map((g) => {
      const C = (g.id === (w.activeTimelineId ?? a[0]?.id) ? w.tracks : g.tracks).map((T) => `${T.id}:${T.clips.map((_) => `${_.id}@${_.mediaRef.uri}`).join(",")}`).join(";");
      return `${g.id}:${g.name}:${C}`;
    }).join("||");
    return `${w.revision}\0${t}\0${p}`;
  }, [w.revision, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId]), Tl = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const a of w.assetReferences ?? [])
      for (const p of a.referenceUris)
        t.add(p);
    return t;
  }, [w.assetReferences]), Yo = b.useCallback(() => {
    if (!e?.listProjectResources) return;
    const t = ye.current, a = l.getSnapshot().project.id, p = ++Do.current;
    zs((g) => ({
      scopeKey: t,
      items: g.scopeKey === t ? g.items : He,
      truncated: g.scopeKey === t ? g.truncated : !1,
      loading: !0,
      error: null
    })), e.listProjectResources({ projectId: a }).then((g) => {
      p !== Do.current || ye.current !== t || l.getSnapshot().project.id !== a || g.projectId !== a || zs({
        scopeKey: t,
        items: g.items,
        truncated: g.truncated,
        loading: !1,
        error: null
      });
    }).catch((g) => {
      p !== Do.current || ye.current !== t || zs((f) => ({
        scopeKey: t,
        items: f.scopeKey === t ? f.items : He,
        truncated: !1,
        loading: !1,
        error: g instanceof Error ? g.message : String(g)
      }));
    });
  }, [e, l]), xt = b.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (Pt.current && (clearTimeout(Pt.current), Pt.current = null), t) {
          Yo();
          return;
        }
        Pt.current = setTimeout(() => {
          Pt.current = null, Yo();
        }, 120);
      }
    },
    [e, Yo]
  ), en = b.useRef(xt);
  en.current = xt, b.useEffect(() => () => {
    Pt.current && (clearTimeout(Pt.current), Pt.current = null);
  }, []);
  const Pi = b.useRef(null);
  b.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = Pi.current !== Me;
    if (Pi.current = Me, t) {
      zs(
        (a) => a.scopeKey === Me ? a : {
          scopeKey: Me,
          items: He,
          truncated: !1,
          loading: !1,
          error: null
        }
      ), xt(!0);
      return;
    }
    xt(!1);
  }, [
    e,
    Me,
    Pl,
    xt
  ]);
  const Ml = b.useMemo(() => {
    if (e?.listProjectResources) return He;
    const t = /* @__PURE__ */ new Map(), a = Rs(w), p = w.activeTimelineId ?? a[0]?.id, g = (f) => {
      const C = ys[f];
      return typeof C == "string" && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(C) ? C : null;
    };
    for (const f of w.assetReferences ?? []) {
      const C = f.referenceUris[0] ?? `ovs://asset/${f.id}`, T = f.kind === "3d_model" || f.kind === "3d", _ = f.kind === "audio";
      t.set(C, {
        id: `res_${f.id}`,
        filePath: C,
        uri: C,
        name: f.name,
        mediaKind: T ? "3d" : _ ? "audio" : "image",
        category: T ? "3d_motion" : "reference",
        isRenderOutput: !1,
        isReferenceAsset: !0,
        canReveal: !1,
        assetReferenceId: f.id,
        assetReferenceKind: f.kind,
        ...f.brandHexColors ? { brandHexColors: f.brandHexColors } : {},
        sourceTag: "reference_asset",
        playbackUrl: g(C),
        modifiedAtMs: Date.parse(w.updatedAt) || 0,
        usedInTimelineIds: [],
        usedInTimelineNames: []
      });
    }
    for (const f of a) {
      const C = f.id === p ? w.tracks : f.tracks;
      for (const T of C)
        for (const _ of T.clips) {
          if (_.mediaRef.kind === "missing") continue;
          const M = _.mediaRef.uri, O = t.get(M);
          if (O) {
            O.usedInTimelineIds.includes(f.id) || t.set(M, {
              ...O,
              usedInTimelineIds: [...O.usedInTimelineIds, f.id],
              usedInTimelineNames: [...O.usedInTimelineNames, f.name]
            });
            continue;
          }
          const z = _.mediaRef.kind === "audio" ? "audio" : _.mediaRef.kind === "image" ? "image" : "video";
          t.set(M, {
            id: `res_${M}`,
            filePath: M,
            uri: M,
            name: _.name,
            mediaKind: z,
            category: z,
            isRenderOutput: !1,
            isReferenceAsset: !1,
            canReveal: !1,
            sourceTag: "local_import",
            playbackUrl: g(M),
            modifiedAtMs: Date.parse(w.updatedAt) || 0,
            usedInTimelineIds: [f.id],
            usedInTimelineNames: [f.name]
          });
        }
    }
    return [...t.values()];
  }, [e, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId, w.updatedAt, ys]), Rl = e?.listProjectResources ? vs.scopeKey === Me ? vs.items : He : Ml, xl = b.useCallback(
    () => Oo((t) => !t),
    []
  ), _l = b.useCallback(
    () => Oo(!1),
    []
  ), Bl = b.useCallback(() => {
    xt(!0);
  }, [xt]), Al = q(() => {
    Ho().then(() => {
      xt(!0);
    });
  }), wl = b.useCallback(
    (t) => {
      const a = t.mediaKind === "audio" ? "audio" : t.mediaKind === "image" ? "image" : "video", p = t.filePath || t.uri;
      if (!p) return !1;
      const g = t.mimeType ?? (a === "audio" ? "audio/wav" : a === "image" ? "image/png" : "video/mp4"), f = t.durationSec && t.durationSec > 0 ? t.durationSec : a === "image" ? 5 : 4, C = a !== "audio" && (t.sourceTag === "blender" || t.sourceTag === "hyperframes" || t.category === "3d_motion"), T = a === "audio" && t.sourceTag === "voiceover";
      try {
        if (!l.importMediaFiles([
          {
            filePath: p,
            name: t.name,
            mimeType: g,
            kind: a,
            durationSeconds: f,
            width: t.width,
            height: t.height,
            hasAudio: a !== "image",
            playbackUrl: t.playbackUrl ?? ""
          }
        ])) return !1;
        const M = l.getSnapshot().project, O = M.selectedClipId;
        if (O && (C || T)) {
          const z = M.settings.fps, $ = T ? "audio" : "video", W = M.tracks.filter(
            (pe) => pe.kind === $
          )[1] ?? (T ? l.addAudioTrack() : l.addVideoTrack()), be = W.clips.reduce(
            (pe, oe) => Math.max(
              pe,
              oe.timelineStart.value + oe.sourceRange.duration.value
            ),
            0
          );
          l.moveClip(
            O,
            W.id,
            ce(be, z)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && Vs([[p, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, Vs]
  ), El = b.useCallback(
    (t) => {
      const a = l.getSnapshot().project, p = t.uri || t.filePath;
      if ((a.assetReferences ?? []).find(
        (M) => t.assetReferenceId && M.id === t.assetReferenceId || p && M.referenceUris.includes(p) || t.filePath && M.referenceUris.includes(t.filePath)
      ))
        return !0;
      const f = /* @__PURE__ */ new Set([
        "character",
        "product_sku",
        "scene",
        "brand_palette",
        "lut_preset",
        "3d_model",
        "3d",
        "audio"
      ]), C = t.assetReferenceKind && f.has(t.assetReferenceKind) ? t.assetReferenceKind : t.mediaKind === "audio" ? "audio" : t.mediaKind === "3d" || t.sourceTag === "blender" ? "3d_model" : p.includes("characters/") ? "character" : p.includes("products/") ? "product_sku" : "scene";
      let T = 2166136261;
      for (let M = 0; M < p.length; M += 1)
        T ^= p.charCodeAt(M), T = Math.imul(T, 16777619);
      const _ = `asset_ref_${(T >>> 0).toString(16).padStart(8, "0")}`;
      return l.upsertAssetReference(
        {
          id: _,
          kind: C,
          name: t.name,
          description: `参考资产：${t.name}`,
          canonicalTraitTokens: [],
          referenceUris: p ? [p] : []
        },
        { matchByContentSha256: !0 }
      ), !0;
    },
    [l]
  ), Nl = b.useCallback(
    async (t) => {
      !e?.revealProjectResource || !t.filePath || await e.revealProjectResource(t.filePath);
    },
    [e]
  );
  return /* @__PURE__ */ ve.jsxs(
    "div",
    {
      ref: Q,
      className: `workbench-root aio-workbench-root ${U.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: E.layoutStyle,
      "data-theme": fe,
      "data-locale": G,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String(U.embedBotChat),
      "data-resizing": String(E.isResizing),
      "data-expanded-zone": E.expandedZone,
      "data-pro-inspector-open": String(ne),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ ve.jsx(
          Nu,
          {
            projectName: w.name,
            locale: G,
            carrierMode: s,
            linkedGroupLabel: An ?? (Te.length > 0 ? `Orca 协作群 · ${Te.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Rr?.displayName ?? null,
            splitCompareOpen: nt,
            pluginProposalsOpen: je,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: Oe,
            activeBotCount: Mr,
            pendingProposalCount: bs.length,
            pendingNeedsMeCount: Lt.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: J,
            githubPopoverOpen: Ne,
            systemPopoverOpen: Xe,
            projectMenuOpen: ze,
            onRenameProject: Zr,
            onToggleProjectMenu: Qr,
            onToggleOrcaPopover: Wr,
            onToggleGitHubPopover: qr,
            onToggleSplitCompare: Ii,
            onTogglePluginProposals: Jr,
            onOpenExportModal: Xr,
            onToggleLocale: Yr,
            onToggleSystemPopover: ec
          }
        ),
        !U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Dd,
          {
            open: je,
            locale: G,
            pendingPatches: bs,
            pendingNeedsMeCards: Lt,
            activeExecutionPlan: j.activeExecutionPlan,
            conflictSessions: ti,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: si,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: nt ? Ko?.patchId ?? null : null,
            activeCompareCandidateId: nt ? gs?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Bn,
            onClose: () => We(!1),
            onAcceptPatch: vi,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), jt === t && ft(null);
            },
            onToggleComparePatch: (t) => {
              Ot(null), nt && jt === t ? qe(!1) : (ft(t), qe(!0));
            },
            onSelectNeedsMeOption: Ss,
            onFreeformNeedsMeReply: yi,
            onToggleSplitCompareCandidate: (t, a) => {
              nt && gs?.candidateId === t ? (qe(!1), Ot(null)) : (ft(null), Ot({ candidateId: t, patch: a }), qe(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: bi
          }
        ),
        /* @__PURE__ */ ve.jsx(
          $d,
          {
            open: J,
            locale: G,
            projectName: w.name,
            orcaHostProbe: Oe,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: wn,
            discoveredBots: Ie,
            boundProjectPath: ae,
            probing: Qn,
            onClose: () => Ee(!1),
            onRecheckHost: qo,
            onOpenOrcaApp: Wo,
            onImportTeam: () => {
              Ee(!1), Zo("import-group");
            },
            onBindAndWatchProject: Qo,
            onCopyText: Ft
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Ld,
          {
            open: ze,
            locale: G,
            boundProjectPath: ae,
            projects: ps,
            loading: P,
            statusMessage: Jn,
            onClose: () => ke(!1),
            onOpenNativeDialog: e?.openProjectFile ? Jo : void 0,
            onNewProject: e?.newProject ? fi : void 0,
            onSaveProject: e?.saveProjectFile ? () => Xo() : void 0,
            onOpenKnownProject: Fr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Ud,
          {
            open: Ne,
            locale: G,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ae) ? null : ae,
            projectId: w.id,
            projectName: w.name,
            activeTimelineName: gi(),
            accountContext: K,
            accountLoading: X,
            versionHistory: he,
            historyLoading: ge,
            autoCheckpointEnabled: Be,
            busy: vr,
            statusMessage: yr,
            onClose: () => _e(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Lr : void 0,
            onRefreshContext: ks,
            onCopyText: Ft,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: Ye,
            onRollbackVersion: Gr,
            onRunAction: zr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Fd,
          {
            open: Xe,
            locale: G,
            revision: w.revision,
            invariantsValid: j.invariants.valid,
            boundProjectPath: ae,
            diagnostics: fr,
            statusNote: Jn,
            onClose: () => Ke(!1),
            onOpenProjectFile: e?.openProjectFile ? Jo : void 0,
            onNewProject: e?.newProject ? fi : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Xo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Xo(!0) : void 0,
            onOpenModelSettings: () => Hs(!0)
          }
        ),
        /* @__PURE__ */ ve.jsxs(
          "div",
          {
            className: `aio-main-stage ${U.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              U.embedBotChat && /* @__PURE__ */ ve.jsx(
                ju,
                {
                  canUndoChatActions: tc,
                  onUndoChatActions: sc,
                  onAdoptChatActions: oc,
                  onConfirmChatMedia: nc,
                  onConfirmAllChatMedia: ic,
                  teamLiveStatus: j.teamLiveStatus,
                  locale: G,
                  demoBusy: pr,
                  demoStatusMessage: hr,
                  pendingPatches: bs,
                  takeProposals: Sr,
                  activeComparePatchId: nt ? Ko?.patchId ?? null : null,
                  activeCompareCandidateId: nt ? gs?.candidateId ?? null : null,
                  guardrailMessage: mr,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger ?? He,
                  vaultRecords: lr,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Uo : void 0,
                  activeExecutionPlan: j.activeExecutionPlan,
                  pendingNeedsMeCards: Lt,
                  conflictSessions: ti,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: si,
                  rolledBackAuditIds: kr,
                  roomTitle: An,
                  orcaGroupTitle: wn,
                  roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Oe?.runtimeReachable,
                  discoveredBots: Ie,
                  defaultResponderBotId: $e,
                  roomMessages: zo.messages,
                  harnessManifest: wr,
                  continueInOrcaNote: La,
                  orcaDispatchFeedback: To,
                  projectName: w.name,
                  environments: Fa,
                  activeEnvironmentId: Ae,
                  onSelectEnvironment: ac,
                  installedEngines: Mo,
                  loadingEngines: Ka,
                  engineModels: xo,
                  loadingModels: za,
                  selectedAgentId: mt,
                  selectedModelId: Et,
                  selectedEffort: fs,
                  onSelectEngine: rc,
                  onSelectModel: cc,
                  onSelectEffort: lc,
                  memberSessions: Za,
                  activeSessionId: es,
                  loadingSessions: qa,
                  onOpenSessionsPopover: dc,
                  onSelectSession: uc,
                  onCreateNewSession: pc,
                  onRenameSession: hc,
                  mentionOnlyMode: $s,
                  onToggleMentionOnlyMode: mc,
                  onSteerNowMessage: fc,
                  onResolveRuntimeApproval: gc,
                  onRecoverFailedMessage: vc,
                  onOpenRoleSoulEditor: yc,
                  queuedFollowUps: er,
                  nativeFollowUp: Te.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: bc,
                  onOpenManageBotsDrawer: Ic,
                  onOpenImportOrcaGroupWizard: Cc,
                  onOpenCreateTeamTemplateWizard: kc,
                  onContinueInOrca: Sc,
                  canRetryOrcaReply: Pc,
                  onRetryOrcaReply: Tc,
                  onRetryOrcaDispatch: Mc,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Rc,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Bn,
                  onUpsertNeedsMeCard: Ba,
                  onDismissNeedsMeCard: Aa,
                  onInterruptTurn: xc,
                  onQueueFollowUp: _c,
                  onRunFourBotDemo: Bc,
                  onSendInstruction: Ac,
                  defaultAestheticScopeTag: hi,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? wc : void 0,
                  onSubmitTasteCorrection: Ec,
                  onDirectExportFromAesthetic: Nc,
                  onLocalizedClipRedo: jc,
                  onAcceptPatch: Oc,
                  onRetryPatch: Dc,
                  onRejectPatch: $c,
                  onToggleComparePatch: Lc,
                  onPromoteTakeProposal: Uc,
                  onChangePermissionMode: Fc,
                  onUpdateBudgetCap: Hc,
                  onTriggerDemoCostApproval: Gc,
                  onTriggerDemoConflict: Kc,
                  onTriggerDemoBudgetCap: zc,
                  onSelectNeedsMeOption: Vc,
                  onFreeformNeedsMeReply: Zc,
                  onToggleSplitCompareCandidate: Wc,
                  onToggleAutoApprovePolicy: qc,
                  onRollbackConflictAudit: Qc,
                  shotRoutingPreview: or,
                  onOpenModelSettings: Jc,
                  virtualGroupRelayStatus: Ao,
                  onStopTeamCollaboration: Xc,
                  onTriggerShotRoutingPreview: Yc,
                  nativeNeedMeSnapshots: Js,
                  nativeNeedMeErrors: xr,
                  onResolveNativeNeedMe: _r,
                  onAuthorizeIntermediateMedia: Br,
                  onAddIntermediateMediaToTimeline: Ar
                }
              ),
              U.embedBotChat && E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
                ln,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: G === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: E.leftHubWidth,
                  min: E.bounds.leftMin,
                  max: E.bounds.leftMax,
                  onResizeStart: () => E.setIsResizing(!0),
                  onResize: E.setLeftHubWidth,
                  onResizeEnd: () => E.setIsResizing(!1),
                  onReset: E.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ ve.jsx(
                Ou,
                {
                  locale: G,
                  embedBotChat: U.embedBotChat,
                  project: w,
                  activeClip: br,
                  auditioning: !!Fo,
                  activeGraph: Yn,
                  playbackUrls: ys,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: ur,
                  previewProxyStatusByUri: dr,
                  projectFilePath: ae,
                  luts: w.luts,
                  playhead: w.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: Gs,
                  canUndo: j.canUndo,
                  canRedo: j.canRedo,
                  cursorsHidden: Nt,
                  splitCompareOpen: nt,
                  splitPositionPct: rr,
                  comparePatch: Ko,
                  isExpanded: E.expandedZone === "preview",
                  onToggleExpand: E.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? el : void 0,
                  onOpenProject: e?.openProjectFile ? Ci : void 0,
                  onGenerateFirstShot: tl,
                  onTogglePlay: sl,
                  onUndo: ki,
                  onRedo: Si,
                  onToggleCursorsHidden: ol,
                  onToggleSplitCompare: Ii,
                  onChangeSplitPosition: cr
                }
              ),
              ne && E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
                ln,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: G === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: E.rightDrawerWidth,
                  min: E.bounds.rightMin,
                  max: E.bounds.rightMax,
                  onResizeStart: () => E.setIsResizing(!0),
                  onResize: E.setRightDrawerWidth,
                  onResizeEnd: () => E.setIsResizing(!1),
                  onReset: E.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ ve.jsx(
                Hd,
                {
                  generationCard: /* @__PURE__ */ ve.jsx(
                    Du,
                    {
                      project: w,
                      clip: Rt,
                      focusPrompt: Re,
                      queueAvailable: !!e?.falRunQueue,
                      ready: No,
                      quote: e?.falQuote,
                      run: Ir,
                      adopt: (t) => {
                        const a = l.adoptFalTake(t);
                        return a && Ue(!1), a;
                      },
                      audition: (t, a) => {
                        Ue(!1), Qe({ clipId: t, takeId: a }), l.selectClip(t);
                        const p = _s(l.getSnapshot().project);
                        p && l.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => Hs(!0)
                    }
                  ),
                  locale: G,
                  connectedMemberCount: Te.filter((t) => !t.paused).length,
                  open: ne,
                  project: w,
                  activeClip: Rt,
                  activeGraph: Yn,
                  luts: w.luts,
                  onToggleOpen: () => we((t) => !t),
                  onUpdateColorGrade: (t, a, p) => l.updateColorGrade(t, a, p),
                  onUpdateLut3d: (t, a, p, g) => l.updateLut3d(t, a, p, g),
                  onUpdateVisualBible: (t) => l.updateVisualBible(t),
                  onUpdateAudioMix: (t, a, p) => {
                    const g = w.tracks.filter((f) => f.kind === "audio").map((f) => f.id);
                    l.updateAudioMixSpec(t, {
                      ducking: {
                        enabled: a,
                        attenuationDb: p,
                        bgmTrackIds: g
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    l.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (t, a) => {
                    l.renderAeMotionLayer(t, a);
                  },
                  onSetClipTransition: (t, a, p) => {
                    l.setClipTransition(t, a, p);
                  },
                  onApplyCommercialMotion: (t, a, p) => {
                    l.applyCommercialMotionTemplate(t, a, p);
                  },
                  onClearCommercialMotion: (t) => {
                    l.clearCommercialMotionTemplate(t);
                  },
                  onApplyMotion3D: (t, a) => {
                    l.applyMotion3DScene(t, a);
                  },
                  onClearMotion3D: (t) => {
                    l.clearMotion3DScene(t);
                  },
                  onApplyProgrammaticMotion: (t, a, p) => {
                    l.applyProgrammaticMotionTemplate(t, a, p);
                  },
                  onClearProgrammaticMotion: (t) => {
                    l.clearProgrammaticMotionTemplate(t);
                  },
                  manimProbe: Da,
                  onApplyMathExplainer: (t, a) => {
                    l.applyMathExplainerScene(t, a);
                  },
                  onClearMathExplainer: (t) => {
                    l.clearMathExplainerScene(t);
                  },
                  onUpdateSubtitleCue: (t, a, p) => {
                    l.upsertSubtitleCue(t, a, p);
                  }
                }
              )
            ]
          }
        ),
        E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
          ln,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: G === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: E.timelineHeight,
            min: E.bounds.timelineMin,
            max: E.bounds.timelineMax,
            onResizeStart: () => E.setIsResizing(!0),
            onResize: E.setTimelineHeight,
            onResizeEnd: () => E.setIsResizing(!1),
            onReset: E.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ ve.jsx(
          $u,
          {
            onImportMedia: e?.importMediaFiles ? il : void 0,
            importingMedia: Kn,
            locale: G,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: Is,
            botActions: Pr,
            choreoEnteringTargets: j.choreoEnteringTargets,
            choreoPendingTargetIds: j.choreoPendingTargetIds,
            choreoActiveTargetId: j.choreoActiveTargetId,
            choreoRevealedTargetIds: j.choreoRevealedTargetIds,
            isPlaying: Gs,
            isHumanTimelineDragging: j.isHumanTimelineDragging,
            cursorsHidden: Nt,
            onFlushBotChoreography: nl,
            canUndo: j.canUndo,
            canRedo: j.canRedo,
            lastTimelineError: j.lastTimelineError,
            nowMs: Go,
            trackDensity: E.trackDensity,
            onChangeTrackDensity: E.setTrackDensity,
            isExpanded: E.expandedZone === "timeline",
            onToggleExpand: E.toggleExpandTimeline,
            onSelectClip: al,
            onScrubPlayhead: rl,
            onSplitAtPlayhead: cl,
            onSplitClipAtFrame: ll,
            onMoveClip: dl,
            onTrimClip: ul,
            onRippleDeleteClip: pl,
            onCloseTrackGaps: hl,
            onSnapCutsToBeats: ml,
            onToggleTrackSolo: fl,
            onToggleTrackMute: gl,
            onToggleTrackLock: vl,
            onAddVideoTrack: yl,
            onAddAudioTrack: bl,
            onInsertMediaClip: Il,
            onUpsertSubtitleCue: Cl,
            onUndo: ki,
            onRedo: Si,
            onBeginTimelineTransaction: kl,
            onEndTimelineTransaction: Sl,
            onSwitchTimeline: (t) => {
              Ue(!1), Qe(void 0), l.switchTimeline(t);
            },
            onCreateTimeline: () => {
              Ue(!1), Qe(void 0);
              const t = Rs(l.getSnapshot().project).length;
              l.createTimeline({ name: `时间轴 ${t + 1}` });
            },
            onDuplicateTimeline: (t) => {
              Ue(!1), Qe(void 0), l.duplicateTimeline(t);
            },
            onRenameTimeline: (t, a) => l.renameTimeline(t, a),
            onDeleteTimeline: (t) => {
              Ue(!1), Qe(void 0), l.deleteTimeline(t);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? Hr : void 0,
            importingTimelineProject: et
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Lu,
          {
            presence: Is,
            containerRef: Q,
            hidden: Nt,
            nowMs: Go,
            activeTargetId: j.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Gd,
          {
            open: jo,
            locale: G,
            items: Rl,
            loading: vs.loading,
            truncated: vs.truncated,
            errorMessage: vs.error,
            assetReferenceUris: Tl,
            onToggleOpen: xl,
            onClose: _l,
            onRefresh: e?.listProjectResources ? Bl : void 0,
            onImportMedia: e?.importMediaFiles ? Al : void 0,
            onAddToTimeline: wl,
            onSetAsReferenceAsset: El,
            onRevealInFinder: e?.revealProjectResource ? Nl : void 0
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Kd,
          {
            hostAdapter: e,
            project: w,
            open: wo,
            initialFormat: ir,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => Eo(!1),
            onPlanExport: Vr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          zd,
          {
            open: Qt,
            locale: G,
            modelPoolConfig: w.modelPoolConfig,
            budgetGuard: w.budgetGuard,
            costLedger: w.costLedger,
            cycleSpentUsd: w.cycleSpentUsd,
            onClose: () => Hs(!1),
            onUpdateModelPool: (t) => {
              const a = l.updateModelPoolConfig(t);
              ie(
                `已更新模型池配置：共勾选 ${a.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (t) => {
              const a = l.updateBudgetGuard(t);
              ie(
                `已保存三档额度上限：单次 $${a.runCostCapUsd.toFixed(2)} / 工程 $${a.projectCostCapUsd.toFixed(2)} / 周期 $${a.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Ft,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Ks,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? mi : void 0
          }
        ),
        U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Vd,
          {
            open: mo,
            locale: G,
            discoveredBots: Ie,
            defaultResponderBotId: $e,
            probeDurationMs: sr,
            refreshing: Qn,
            statusMessage: Ca,
            statusTone: ka,
            handoffPromptText: Sa,
            autoExpandPrompt: ja,
            hostOffline: Oe !== null && (Oe.status === "installed_not_running" || Oe.status === "not_installed"),
            mcpInstallFailedBotIds: Pa,
            onClose: () => fo(!1),
            onRefresh: Ut,
            onAuthorizeBot: ii,
            onEnsureBotVideoStudioMcp: Er,
            onSetDefaultLead: li,
            onProposeNewBot: Dr,
            onCopyPrompt: Ft,
            onOpenRoleSoulEditor: (t, a) => {
              fo(!1), Ln(t ?? $e ?? null), $n(a ?? "soul"), Bo(!0);
            }
          }
        ),
        U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Zd,
          {
            open: Ja,
            locale: G,
            initialTab: Xa,
            bots: Ie.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: Ya ?? $e,
            environmentId: Ae,
            onClose: () => Bo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Wd,
          {
            open: vo,
            initialTab: Ta,
            locale: G,
            provisioningMode: St,
            existingGroups: Rn,
            discoveredBots: Ie,
            loadingGroups: Ra,
            busy: xa,
            provisioningResult: bo,
            statusMessage: wa,
            statusTone: Ea,
            errorMessage: Oa,
            autoExpandPrompt: Na,
            onClose: () => Mn(!1),
            onRefreshGroups: ri,
            onImportGroup: Nr,
            onProvisionTemplate: jr,
            onRefreshTemplateStatus: Or,
            onCopyGuidedSetup: Ft,
            onOpenOrcaApp: mi
          }
        )
      ]
    }
  );
}
const Pp = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "b952048416af84e5efb43d6ac97244f073782bbc",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Ed
});
function Tp(v, e) {
  const s = Ol.createRoot(v);
  return s.render(Ri.createElement(Ji, e)), {
    rerender(o) {
      s.render(Ri.createElement(Ji, o));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  xp as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  _p as ActiveStudioSessionPointerSchema,
  Dh as AestheticScoreBadge,
  Rh as AestheticTasteFeedbackPopover,
  Bp as BANNED_TEAM_JARGON_TOKENS,
  Je as BOT_ROLE_DEFAULTS,
  Ap as BUILTIN_DIRECTOR_SKILL_IDS,
  wp as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Yl as BotActionEventSchema,
  Ep as BotDrivenParameterPatchSchema,
  Xl as BotPresenceStateSchema,
  Np as BuiltinDirectorSkillIdSchema,
  jp as CLIP_TRANSITION_PRESET_IDS,
  _h as COMMERCIAL_MOTION_TEMPLATES,
  Bh as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Op as ClipTransitionPresetIdSchema,
  ia as ClipTransitionSchema,
  Dp as CollaborationRoomStateSchema,
  ua as CommercialMotionBaseParamsSchema,
  da as CommercialMotionTemplateIdSchema,
  $p as DEFAULT_FAL_MODEL_CATALOG,
  vn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Lp as DEFAULT_POSTPROCESSING_STACK,
  Up as DIRECTOR_SKILLS_CATALOG,
  Fp as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Hp as DirectorSkillCatalogEntrySchema,
  Gp as DirectorSkillUpstreamSourceSchema,
  td as GitHubBindingStateSchema,
  Kp as GitHubBotActionRequestSchema,
  zp as MATH_EXPLAINER_TEMPLATES,
  Vp as MATH_EXPLAINER_TEMPLATE_IDS,
  Zp as MIT_GL_TRANSITION_MANIFEST,
  Ah as MOTION_3D_PRESETS,
  Wp as MOTION_3D_PRESET_IDS,
  Zl as MathExplainerSceneSchema,
  $l as Motion3DPresetIdSchema,
  oa as Motion3DSceneSchema,
  Lu as MultiBotCursorLayer,
  bd as NeedsMeDecisionCardSchema,
  Pd as ORCA_PLUGIN_INSTALL_COMMAND,
  Ed as OVS_CORE_SCHEMA_VERSION,
  qp as OrcaBotServerInfoSchema,
  Qp as OrcaHostProbeResultSchema,
  Jp as OrcaHostProbeResultV2Schema,
  Xp as PRESET_VIDEO_TEAM_TEMPLATES,
  wh as PROGRAMMATIC_MOTION_TEMPLATES,
  Yp as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  eh as PluginSidebarCockpitStateSchema,
  th as PostprocessingStackSchema,
  ql as ProgrammaticMotionParamsSchema,
  sh as ProgrammaticMotionSceneSchema,
  Wl as ProgrammaticMotionTemplateIdSchema,
  ns as ProjectDocumentSchema,
  oh as ProjectVisualBibleSchema,
  nh as ProposeNewStudioBotResultSchema,
  ih as StudioBotCapabilityRecordSchema,
  ah as StudioCarrierModeSchema,
  rh as StudioHostCapabilitiesSchema,
  no as TEAM_CREATION_HANDOFF_HINT_ZH,
  ch as TeamProvisioningError,
  lh as TeamProvisioningResultSchema,
  dh as TimelineSequenceSchema,
  Pp as VENDOR_PROVENANCE,
  $h as VisualTreatmentCard,
  Ji as WorkbenchApp,
  fp as WorkbenchStore,
  Jl as applyConfirmedBotPatchToProject,
  id as applyTimelineEditProposalInProject,
  uh as assertSafeCliBotRef,
  Ai as buildGuidedGroupSetupPayload,
  ph as buildMultiBotCollabPrompt,
  Bd as buildSanitizedOfferCommand,
  Md as buildSingleBotCreationPromptZh,
  Rd as buildSingleBotCreationTargetHintZh,
  _d as buildTeamCreationBotPromptZh,
  hh as classifyStudioBotLinkState,
  wt as createBuiltinLocalPerspectiveBots,
  It as createDefaultCollaborationRoomState,
  Td as createDefaultHarnessManifest,
  mh as createDefaultPostprocessingStack,
  fh as createInitialProject,
  ce as createRationalTime,
  Sd as createStudioHostCapabilities,
  Ge as createTimeRange,
  Xi as createTimelineInProject,
  sa as deleteTimelineInProject,
  Yi as duplicateTimelineInProject,
  Ql as fromBridgeV1ApplyBotPatch,
  gh as fromBridgeV1GitHubSyncAction,
  Ct as getActiveTimelineId,
  vh as getDirectorSkillById,
  yh as getDirectorSkillsForRole,
  bh as getMitTransitionManifestEntry,
  du as getMotion3DPreset,
  Pu as getProgrammaticMotionTemplate,
  Rs as getProjectTimelines,
  zl as importTimelinesIntoProject,
  od as inspectTimelineForProject,
  Eu as isBotPresenceActive,
  Ih as isBuiltinDirectorSkillId,
  Eh as listCommercialMotionTemplates,
  Ch as listMitTransitionPresets,
  Nh as listMotion3DPresets,
  jh as listProgrammaticMotionTemplates,
  kh as matchExplicitDirectorSkillIdInText,
  Tp as mountWorkbenchUi,
  nd as proposeTimelineEditInProject,
  ta as renameTimelineInProject,
  Lh as resolveActiveClipTransitionAtPlayhead,
  Uh as resolveClipCommercialMotion,
  Cd as routeRoomMessage,
  Sh as sanitizeSafeCliBotRef,
  Ph as searchOfflineFalModels,
  dd as selectModelForShot,
  ea as switchTimelineInProject,
  Ze as syncActiveTimelineSnapshot,
  Th as toBridgeV1Snapshot,
  bt as validateProjectInvariants
};
