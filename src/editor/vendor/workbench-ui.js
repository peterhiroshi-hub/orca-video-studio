/* Bundled offline from IcestoneTech/video-studio-core@657bd617a02d6de99250bff7a327c936dc145bd2 (@ovs/workbench-ui) */
import { r as I, j as ve, c as wl, R as Pi } from "./react-vendor.js";
import { getActiveTimelineId as It, aC as ro, D as bn, syncActiveTimelineSnapshot as Ze, createTimelineInProject as Wi, getProjectTimelines as Rs, duplicateTimelineInProject as qi, switchTimelineInProject as Qi, renameTimelineInProject as Ji, deleteTimelineInProject as Xi, createTimeRange as Ge, ClipSchema as ls, S as El, B as ds, aD as Nl, M as Yi, createRationalTime as ce, aE as ea, aF as ta, v as yt, aG as bt, o as sa, t as jl, aH as Ol, createBlankStudioProject as Dl, ProjectDocumentSchema as os, AssetReferenceSchema as en, l as $l, aI as Ll, aJ as Ul, importTimelinesIntoProject as Fl, aK as Hl, MathExplainerSceneSchema as Gl, e as Kl, d as zl, aL as Vl, _ as Je, ad as Zl, aM as Wl, aN as ql, aO as Ql, aP as Jl, a as Xl, aQ as Yl, aR as ed, aS as td, aT as sd, a5 as Ti, aA as od, a9 as nd, aU as id, af as mn, aV as ad, aW as rd, a4 as cd, aX as ld, aY as Mi, aZ as dd, a_ as tn, a$ as ud, b0 as pd, b1 as hd, b2 as md, b3 as fd, a7 as At, parseOvsActionsFromReply as eo, orcaHistoryFingerprint as to, b4 as vt, b5 as sn, extractFallbackLocalMediaActionsFromReply as on, b6 as gd, b7 as fn, routeRoomMessage as vd, aa as yd, b8 as co, b9 as bd, a6 as Ri, an as Id, a8 as Cd, ba as kd, bb as Sd, bc as Pd, bd as Td, be as Md, bf as xi, ag as Rd, bg as so, extractRawMentionHandles as xd, O as _d } from "./core-schema.js";
import { bh as Cp, bi as kp, bj as Sp, BUILTIN_DIRECTOR_SKILL_IDS as Pp, bk as Tp, bl as Mp, BuiltinDirectorSkillIdSchema as Rp, X as xp, bm as _p, bn as Bp, at as Ap, bo as wp, DIRECTOR_SKILLS_CATALOG as Ep, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Np, DirectorSkillCatalogEntrySchema as jp, DirectorSkillUpstreamSourceSchema as Op, bp as Dp, MATH_EXPLAINER_TEMPLATES as $p, MATH_EXPLAINER_TEMPLATE_IDS as Lp, x as Up, bq as Fp, br as Hp, bs as Gp, bt as Kp, aB as zp, bu as Vp, bv as Zp, c as Wp, bw as qp, ProjectVisualBibleSchema as Qp, bx as Jp, by as Xp, bz as Yp, bA as eh, bB as th, bC as sh, TimelineSequenceSchema as oh, bD as nh, ao as ih, bE as ah, bF as rh, createInitialProject as ch, bG as lh, getDirectorSkillById as dh, getDirectorSkillsForRole as uh, E as ph, isBuiltinDirectorSkillId as hh, bH as mh, matchExplicitDirectorSkillIdInText as fh, bI as gh, as as vh, ai as yh } from "./core-schema.js";
import { I as Bd, W as oa, D as oo, d as _i, e as Ad, f as wd, P as Ed, O as Nd, g as jd, G as Od, S as Dd, h as $d, R as Ld, E as Ud, i as Fd, j as Hd, T as Gd, k as Kd, l as cs, m as zd } from "./workbench-modals.js";
import { A as Ih } from "./workbench-modals.js";
import { D as Vd, q as Zd, s as Wd, v as qd, t as Qd, u as Jd, w as Xd, x as Yd, y as eu, A as tu, B as su, z as ou, E as nu, F as iu, G as na, H as As, I as gn, J as ia, K as lo, j as au, k as aa, m as ra, l as ca, T as as, L as la, O as ru, Q as Bi, R as Ai, S as cu, U as uo, V as wi, X as Ei, Y as Ni, Z as ji, _ as lu, $ as du, a0 as uu, a1 as pu, a2 as hu, a3 as mu, a4 as fu, a5 as nn, a6 as gu, a7 as vu, a8 as yu, a9 as bu, n as Iu } from "./ovs-engines.js";
import { o as kh, aa as Sh, M as Ph, P as Th, ab as Mh, ac as Rh, ad as xh } from "./ovs-engines.js";
import { r as Cu, p as ku, b as vn, g as Su, B as Pu, d as ns, e as an, h as _s, i as Tu, j as Mu, k as Ru, l as is, m as xu, n as _u, A as Bu, o as Au, q as rn, P as wu, F as Eu, s as Nu, M as ju, t as Ou, v as Oi } from "./workbench-components.js";
import { w as Bh, V as Ah, x as wh, y as Eh } from "./workbench-components.js";
const Di = "ovs.webgpu-compositor", $i = "ovs.export-interop", Li = Vd.id, In = {
  serializeProjectToOtio: Xd,
  validateOtioDocument: Jd,
  exportProjectToFcpxml: Qd,
  validateFcpxmlDocument: qd,
  createDefaultLocalRenderSpec: Wd,
  planFfmpegRender: Zd
}, Du = [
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
function Ui(y) {
  const e = y.list(), s = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), o = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), i = Du.filter(
    (u) => e.some(
      (m) => !m.isMock && m.capabilities.includes(u)
    )
  ), n = s.length, r = n > 0 ? "external_enhanced" : "builtin_ready", d = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : iu;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: o.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: i
  };
}
function $u() {
  return {
    manifest: {
      id: Di,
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
      const y = Date.now(), e = await ku(), s = Math.max(0, Date.now() - y);
      return {
        connectorId: Di,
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
    async invoke(y) {
      return Cu(y);
    }
  };
}
function Lu(y = In) {
  return {
    manifest: {
      id: $i,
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
        connectorId: $i,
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
      return vn(e.project, e.format, {
        ...e.options,
        provider: y
      });
    }
  };
}
function Uu(y = {}, e = {}) {
  const s = e.exportProvider ?? In, o = new Yd(y);
  return o.register($u()), o.register(Lu(s)), eu(o, e.aiProviders), o.register(new tu(e.aeBridge)), o.register(new su()), o.register(new ou()), o.register(nu()), o;
}
function Fu(y, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new na(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return y.register(e);
}
function Hu(y, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new na(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return y.register(e);
}
function rs(y, e) {
  return JSON.stringify([y, e]);
}
function lt(y) {
  return y?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Fi(y, e, s) {
  const o = [], i = [], n = [], r = /* @__PURE__ */ new Set();
  for (const d of y) {
    if (d.type !== "import_local_media") {
      o.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: u, startSec: m, title: h } = d, C = (R) => JSON.stringify([
      R.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      u,
      u === void 0 ? m : void 0,
      h
    ]), x = C(d.filePath);
    if (r.has(x)) continue;
    const v = e ? await e(d, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in v) {
      n.push(v.error);
      continue;
    }
    const b = C("pending" in v ? v.pending.filePath : v.filePath);
    r.has(b) || ("pending" in v ? i.push(v.pending) : o.push({ ...d, filePath: v.filePath })), r.add(x), r.add(b);
  }
  return { ready: o, pending: i, warnings: n };
}
class Gu {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const o = new Set(s.messages.flatMap((n) => {
      const r = n.turnTrace?.actionExecution;
      return r && (lt(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of s.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, o.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function Ku(y, e) {
  const s = [], o = [];
  for (const i of y) {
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
function Ts(y, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...y, tracks: y.tracks.map((o) => o.id === e.id ? { ...e, clips: s } : o) };
}
function Hi(y, e, s) {
  return ta.parse({ id: s, presetId: y === "cross_dissolve" ? "fade" : y, durationSec: e });
}
function da(y, e) {
  const s = (c) => bn(c, e), o = (c, u) => {
    const m = Math.round((ds(c) + ds(u)) * e);
    return ce(Math.max(u.value > 0 ? 1 : 0, m - s(c).value), e);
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
    ...y,
    playhead: s(y.playhead),
    tracks: y.tracks.map((c) => ({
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
        takes: u.takes.map((m) => ({ ...m, mediaRef: r(m.mediaRef) })),
        markers: u.markers.map(n),
        subtitleCues: u.subtitleCues.map((m) => ({ ...m, range: i(m.range) })),
        beatMarkers: u.beatMarkers.map((m) => ({ ...m, time: s(m.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function Gi(y) {
  return y.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function ua(y) {
  const e = y.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function zu(y, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (y === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const o = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return o ? `V${o[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (y === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const o = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return o ? `A${o[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (y === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const o = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return o ? `S${o[1]} 字幕` : e;
  }
  return e ?? y;
}
function pa(y, e, s, o = !1) {
  const i = s ? y.tracks.find((n) => n.id === s) : y.tracks.find((n) => n.kind === e);
  if (s) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = ua(s);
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
function Vu(y, e) {
  try {
    if (pa(y, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function Zu(y, { action: e, media: s }, o) {
  const i = y.settings.fps, n = (b) => ce(b, i), r = (b) => Math.round(ds(b) * i), d = (b, R, B = 0) => b ?? (R === void 0 ? B : Math.round(R * i)), c = (b, R, B = !1) => {
    const k = pa(y, b, R, B);
    if (k) return { track: k, project: y };
    const _ = R ?? (b === "subtitle" ? "trk_s1" : b === "audio" ? "trk_a1" : b === "video" ? "trk_v1" : `${o}_track`), N = ea.parse({ kind: b, id: _, name: zu(b, _) });
    return { track: N, project: { ...y, tracks: [...y.tracks, N] } };
  };
  if (e.type === "create_timeline") {
    const b = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, R = e.aspectRatio ? b[e.aspectRatio] : void 0, B = e.width ?? R?.[0], k = e.height ?? R?.[1];
    return {
      project: Wi(y, {
        name: e.name,
        settings: {
          ...B !== void 0 ? { width: B } : {},
          ...k !== void 0 ? { height: k } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const b = Rs(y), R = (B) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const k = b.filter((_) => _.name === e.name);
        if (k.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (k.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${k.map((_) => _.id).join("、")}），请指定具体的 timelineId。`);
        return k[0].id;
      }
      if (B)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return It(y);
    };
    return e.type === "duplicate_timeline" ? { project: qi(y, R(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Qi(y, R(!0)) } : e.type === "rename_timeline" ? { project: Ji(y, e.timelineId ?? It(y), e.name) } : { project: Xi(y, R(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: b, width: R = y.settings.width, height: B = y.settings.height, fps: k = i } = e, _ = k === i ? y : da(y, k);
    return { project: Ze({ ..._, name: b ?? y.name, settings: { ..._.settings, width: R, height: B, fps: k } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const b = e.type === "add_shot_clip" ? e : void 0, R = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = b?.trackKind ?? (R && b ? y.tracks.find((l) => l.id === R)?.kind ?? ua(R) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), k = c(B, R, !!b?.trackKind);
    if (k.track.locked) throw new Error("轨道已锁定。");
    const _ = s ? Math.floor(s.durationSeconds * i + 1e-6) : d(b?.durationFrames, b?.durationSec, 3 * i), N = Ge(n(0), n(Math.max(1, Math.round(_))));
    if (e.type === "import_local_media" && s) {
      const l = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: N,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const Q = ls.parse({
          id: o,
          name: e.title ?? s.name ?? "素材",
          timelineStart: n(d(e.startFrame, e.startSec, 0)),
          sourceRange: N,
          nodeGraphId: y.nodeGraphs[0]?.id,
          mediaRef: l
        }), j = Ts(k.project, k.track, []);
        return { project: As(j, k.track.id, Q), primary: Q };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const Q = Gi(s.filePath), j = k.track.clips.find(
          (H) => Gi(H.mediaRef.uri) === Q
        );
        if (j) {
          const H = {
            ...j,
            name: e.title ?? s.name ?? j.name,
            sourceRange: N,
            mediaRef: { ...j.mediaRef, ...l }
          };
          return {
            project: Ts(
              k.project,
              k.track,
              k.track.clips.map((K) => K.id === j.id ? H : K)
            ),
            primary: H,
            warning: `目标轨道 ${k.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const G = k.track.clips.reduce((l, Q) => Math.max(l, r(Q.timelineStart) + r(Q.sourceRange.duration)), 0), L = ls.parse({
      id: o,
      name: e.title ?? b?.label ?? s?.name ?? "分镜",
      timelineStart: n(d(e.startFrame, e.startSec, G)),
      sourceRange: N,
      nodeGraphId: y.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: N,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: b ? { storyboard: !0, label: b.label, notes: b.notes, prompt: b.prompt, colorTag: b.colorTag } : void 0,
      transitionIn: b?.transitionIn ? Hi(b.transitionIn, Math.min(0.5, _ / i), `${o}_in`) : void 0
    });
    return { project: As(k.project, k.track.id, L), primary: L };
  }
  if (e.type === "upsert_subtitle") {
    const b = c("subtitle");
    let R = e.subtitleId ?? `${o}_cue`, B = e.subtitleId ? b.track.clips.find((H) => H.subtitleCues.some((K) => K.id === R)) : void 0, k = B?.subtitleCues.find((H) => H.id === R);
    const _ = d(e.startFrame, e.startSec, r(k ? k.range.startTime : y.playhead)), N = d(e.endFrame, e.endSec, k ? _ + r(k.range.duration) : _ + Math.round(2 * i));
    if (N <= _) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const H = e.text.trim(), K = N - _;
      for (const de of b.track.clips) {
        const fe = de.subtitleCues.find(
          (Ce) => Ce.text.trim() === H && r(Ce.range.startTime) === _ && r(Ce.range.duration) === K
        );
        if (fe) {
          B = de, k = fe, R = fe.id;
          break;
        }
      }
    }
    const G = El.parse({ id: R, text: e.text, range: Ge(n(_), n(N - _)), style: e.style ?? k?.style }), L = B ?? b.track.clips.find((H) => H.metadata?.chatSubtitleCarrier === !0) ?? b.track.clips.find((H) => H.mediaRef.uri.startsWith("ovs://subtitles/")), l = L ?? ls.parse({
      id: o,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Ge(n(0), n(N)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), Q = l.subtitleCues.some((H) => H.id === R) ? l.subtitleCues.map((H) => H.id === R ? G : H) : [...l.subtitleCues, G], j = {
      ...l,
      subtitleCues: Q,
      sourceRange: { ...l.sourceRange, duration: n(Math.max(N, r(l.sourceRange.duration))) }
    };
    return { project: Ts(b.project, b.track, L ? b.track.clips.map((H) => H.id === l.id ? j : H) : [...b.track.clips, j]), primary: { ...j, timelineStart: n(_) } };
  }
  if (e.type === "update_color_grade") {
    const b = y.nodeGraphs.find((D) => D.nodes.some((E) => E.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const R = Su(y.luts), B = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, k = B && R.find((D) => D.id === B || D.title === B), _ = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, N = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, G = (D, E, J) => Math.max(E, Math.min(J, D)), L = N(e.exposure), l = N(e.contrast), Q = N(e.saturation), j = N(e.temperature), H = N(e.warmth), K = L !== void 0 || l !== void 0 || Q !== void 0 || j !== void 0 || H !== void 0, de = !!(e.lutPreset && !k && _ === void 0);
    if (de && !K) {
      const D = R.map((E) => E.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let fe = j;
    fe === void 0 && H !== void 0 && (fe = Math.abs(H) <= 1 ? H * 100 : H);
    const Ce = fe === void 0 ? _ : G(fe, -100, 100), ne = b.nodes.map((D) => {
      if (D.kind === "lut_3d" && k) return { ...D, params: { ...D.params, lutId: k.id } };
      if (D.kind !== "color_grade") return D;
      const E = L !== void 0 ? G(L, -6, 6) : D.params.exposure, J = l !== void 0 ? G(l, 0, 3) : D.params.contrast, Ee = Q !== void 0 ? G(Q, 0, 3) : D.params.saturation, Ne = Ce ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: E, contrast: J, saturation: Ee, temperature: Ne } };
    }), we = k && ne.some((D) => D.kind === "lut_3d") && !y.luts.some((D) => D.id === k.id), Re = de ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...y,
        luts: we ? [...y.luts, k] : y.luts,
        nodeGraphs: y.nodeGraphs.map((D) => D.id === b.id ? { ...b, nodes: ne } : D)
      },
      ...Re ? { warning: Re } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: y };
  const u = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, h = e.clipId ?? (m === void 0 ? y.selectedClipId : void 0), C = y.tracks.find((b) => u ? b.id === u : h ? b.clips.some((R) => R.id === h) : b.kind === "video"), x = h ? C?.clips.find((b) => b.id === h) : C?.clips[m ?? -1];
  if (!C || !x) throw new Error("未找到目标片段。");
  if (C.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Ts(y, C, C.clips.filter((b) => b.id !== x.id)) };
  if (e.type === "split_clip") {
    const b = n(d(e.atFrame, e.atSec, r(y.playhead))), R = gn(y, x.id, b), B = R.tracks.find((k) => k.id === C.id)?.clips.find((k) => r(k.timelineStart) === b.value);
    return { project: R, primary: B };
  }
  if (e.type === "move_clip") {
    const b = n(d(e.startFrame, e.startSec, r(x.timelineStart)));
    return { project: ia(y, x.id, e.targetTrackId ?? C.id, b), primary: { ...x, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = r(x.sourceRange.startTime), R = e.inFrame ?? b, B = b + r(x.sourceRange.duration), k = e.outFrame ?? d(e.durationFrames, e.durationSec, B - R) + R;
    if (k <= R) throw new Error("修剪后的片段必须大于零帧。");
    let _ = y;
    return k > B && (_ = lo(_, x.id, "out", n(k - B))), R !== b && (_ = lo(_, x.id, "in", n(R - b))), k < B && (_ = lo(_, x.id, "out", n(k - B))), { project: _, primary: _.tracks.find((N) => N.id === C.id)?.clips.find((N) => N.id === x.id) };
  }
  let v;
  if (e.type === "set_transition") {
    const b = Math.min(30, ds(x.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    v = { ...x, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Hi(e.transitionType ?? e.typeName ?? "fade", b, o) };
  } else if (e.type === "apply_motion_3d") {
    const b = Nl.parse(e.preset), R = Yi.parse({ ...au(b).defaultScene, ...e.params, presetId: b });
    v = { ...x, motion3D: R, postprocessing: R.postprocessing };
  } else {
    const b = aa.parse(e.preset), R = ra.parse({ ...ca(b).defaultParams, ...e.params });
    v = { ...x, metadata: { ...x.metadata, commercialMotion: { templateId: b, params: R, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Ts(y, C, C.clips.map((b) => b.id === x.id ? v : b)), primary: v };
}
function cn(y, e, s) {
  let o = y, i;
  const n = [], r = [];
  let d = 0;
  e.forEach((x, v) => {
    try {
      const b = It(o), R = Zu(o, x, `chat_${ro(s).slice(0, 14)}_${v}`);
      if (R.warning && n.push(R.warning), R.project === o) return;
      const B = It(R.project);
      o = R.project, B !== b ? i = R.primary : i ??= R.primary, i && i.timelineStart.rate !== o.settings.fps && (i = { ...i, timelineStart: bn(i.timelineStart, o.settings.fps) }), r.push(x.action.type);
    } catch (b) {
      d += 1, n.push(`${x.action.type}：${b instanceof Error ? b.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && o.tracks.some((x) => x.clips.some((v) => v.id === i?.id)) ? o = { ...o, selectedClipId: i.id, playhead: i.timelineStart } : o.selectedClipId && !o.tracks.some((x) => x.clips.some((v) => v.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null }), o = Ze(o);
  const c = r.filter((x) => x === "add_shot_clip").length, u = r.filter((x) => x === "upsert_subtitle").length, m = r.includes("update_color_grade"), h = r.filter((x) => x.endsWith("_timeline")).length, C = [
    h ? `${h} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: o, appliedCount: r.length, skippedCount: d, warnings: n, summaryZh: `已同步时间轴：${C || `${r.length} 项编辑`}` };
}
const Bs = (y) => y !== null && typeof y == "object" && !Array.isArray(y), xs = (y, e) => y === e || JSON.stringify(y) === JSON.stringify(e), ln = (y) => Bs(y) && Object.keys(y).length === 2 && typeof y.value == "number" && typeof y.rate == "number";
function Wu(y, e) {
  const s = ({ revision: o, updatedAt: i, ...n }) => n;
  return !xs(s(y), s(e));
}
function dn(y) {
  const e = /* @__PURE__ */ new Map();
  for (const s of y) {
    const o = Bs(s) ? s.messageId ?? s.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, s);
  }
  return e;
}
function yn(y, e, s, o) {
  if (xs(e, y) || xs(e, s)) return s;
  if (xs(s, y)) return e;
  if (o && ln(y) && ln(e) && ln(s) && (y.rate !== e.rate || y.rate !== s.rate))
    return xs(bn(y, s.rate), s) ? e : s;
  if (Bs(e) && Bs(s) && (y === void 0 || Bs(y))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, yn(y?.[n], e[n], s[n], o)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (y === void 0 || Array.isArray(y))) {
    const i = dn(y ?? []), n = dn(e), r = dn(s);
    if (i && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => yn(i.get(c), n.get(c), r.get(c), o)).filter((c) => c !== void 0);
  }
  return s;
}
function no(y) {
  const e = y?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function ha(y, e, s, o = !1) {
  const i = e.collaborationRoom, n = s.collaborationRoom, r = y.collaborationRoom ?? (o ? void 0 : i), d = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !i?.messages.length) return y;
  const c = new Map(r?.messages.map((m) => [m.messageId, m])), u = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const h = u.get(m.messageId), C = m.turnTrace?.actionExecution, x = h?.turnTrace?.actionExecution;
    C && (!x || !o || x.status === "proposed" && C.status !== "proposed" || x.status === "applied" && C.status === "undone") || !h && (o || m.turnTrace) || no(m) && !no(h) && (!o || !x) ? c.set(m.messageId, m) : h && no(h) && !no(m) && c.set(m.messageId, h);
  }
  return {
    ...y,
    collaborationRoom: {
      ...r ?? bt(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function qu(y, e, s, o) {
  if (!y.timelines?.length) return y;
  const i = It(y);
  if (s.activeTimelineId === o.activeTimelineId)
    return Ze(y);
  const n = It(e);
  if (!o.timelines?.length && s.timelines?.length && i !== n) {
    const d = y.timelines.map(
      (u) => u.id === n ? { ...u, settings: o.settings, tracks: o.tracks, playhead: o.playhead, selectedClipId: o.selectedClipId ?? null } : u
    ), c = d.find((u) => u.id === i) ?? d[0];
    return { ...y, timelines: d, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = y.timelines.find((d) => d.id === i) ?? y.timelines[0];
  return {
    ...y,
    activeTimelineId: r.id,
    settings: r.settings,
    tracks: r.tracks,
    playhead: r.playhead,
    selectedClipId: r.selectedClipId ?? null
  };
}
function ma(y, e) {
  const s = Ze(ha(e, y, e, !0));
  return yt(s).valid ? s : e;
}
function Qu(y, e, s) {
  const o = y.settings.fps !== e.settings.fps || y.settings.fps !== s.settings.fps;
  try {
    const i = ha(yn(y, e, s, o), e, s), n = qu(i, y, e, s), r = o ? da(n, n.settings.fps) : n;
    if (yt(r).valid) return r;
  } catch {
  }
  return ma(e, s);
}
function Cn(y, e, s, o) {
  const i = y.tracks.find((r) => r.id === s && r.kind === e) ?? y.tracks.find((r) => r.kind === e);
  if (i) return { project: y, track: i };
  const n = ea.parse({ id: y.tracks.some((r) => r.id === s) ? `${s}_${y.revision}` : s, name: o, kind: e });
  return { project: { ...y, tracks: [...y.tracks, n] }, track: n };
}
function kn(y, e) {
  return y.clips.reduce((s, o) => {
    const i = jl(Ge(o.timelineStart, o.sourceRange.duration));
    return sa(i, s) > 0 ? i : s;
  }, ce(0, e));
}
function fa(y, e) {
  return ce(Math.max(1, Math.floor(y * e + 1e-6)), e);
}
function Ju(y, e) {
  let s = y;
  const o = y.settings.fps;
  let i;
  for (const [n, r] of e.entries()) {
    const d = r.kind === "audio", c = Cn(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${y.revision}_${n}`, m = fa(r.durationSeconds, o), h = Ge(ce(0, o), m);
    s = As(c.project, c.track.id, ls.parse({
      id: u,
      name: r.name,
      timelineStart: kn(c.track, o),
      sourceRange: h,
      nodeGraphId: d ? void 0 : y.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: h,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), i ??= u;
  }
  return i ? { ...s, selectedClipId: i } : s;
}
function ga(y, e, s) {
  const o = y.mediaRef.metadata?.duration;
  return fa(y.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, s);
}
function Xu(y, e, s) {
  const o = y.settings.fps, i = Cn(y, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return y;
  const r = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === r)) return y;
  const d = y.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return As(i.project, i.track.id, ls.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? kn(i.track, o),
    sourceRange: Ge(ce(0, o), ga(n, s, o)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function Yu(y, e) {
  const s = y.tracks.find((v) => v.kind === "take-candidates"), o = s?.clips.find((v) => v.takes.some((b) => b.id === e)), i = o?.takes.find((v) => v.id === e);
  if (!o || !i || !s) return y;
  const { track: n, project: r } = Cn(y, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new as("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = y.settings.fps, c = n.clips.find((v) => v.id === o.metadata?.generationTargetClipId), u = ga(i, o.sourceRange.duration.value / d, d), m = Ge(
    ce(0, d),
    c && sa(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), h = {
    ...c ?? o,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? kn(n, d),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? y.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, C = o.takes.filter((v) => v.id !== e), x = {
    ...r,
    selectedClipId: h.id,
    tracks: r.tracks.map((v) => v.id === n.id ? { ...v, clips: c ? v.clips.map((b) => b.id === h.id ? h : b) : [...v.clips, h] } : v.id !== s.id ? v : { ...v, clips: v.clips.flatMap((b) => b.id !== o.id ? [b] : C.length ? [{ ...b, takes: C, mediaRef: C[0].mediaRef }] : []) })
  };
  return la(x, h.id, e);
}
const ep = "ovs.ae.v1";
function tp(y) {
  return {
    status: y.status,
    platform: y.platform,
    aerenderPath: y.aerenderPath,
    version: y.version,
    installedPlugins: [...y.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function sp(y, e) {
  const s = oa.find(
    (o) => o.id === y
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
function op(y, e) {
  const s = {};
  for (const o of y.connectors) {
    if (o.kind !== "ai-provider") continue;
    const n = e.get(o.id)?.manifest?.providerId;
    n && (s[n] = o.health ? o.health.status : "unchecked");
  }
  return s;
}
function np(y) {
  const e = y.audioMixSpec ?? uo(-14), s = y.voiceProfiles?.[0] ?? null;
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
function ip(y) {
  const e = y.settings.fps, s = y.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), i = y.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), r = y.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((u) => u.subtitleCues)), d = i.reduce((c, u) => {
    const m = u.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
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
function ap(y) {
  const e = [];
  for (const s of y.tracks)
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
const Gt = 2500, Ki = 3e4, rp = "bot-group-member-";
function zi(y) {
  return y.toLowerCase().startsWith(rp);
}
function io(y) {
  if (!y?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const o = Object.entries(s).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(o.map(([i, n]) => [i, e(n)]));
    }
    return s;
  };
  return JSON.stringify(e(y));
}
function Bt(y) {
  return !!(y.readOnlySideChat || y.turnTrace?.turnId?.startsWith("side_") || y.messageId.startsWith("msg_orca_side_"));
}
function rt(y) {
  return !Bt(y) && y.messageId.startsWith("msg_orca_") && !y.messageId.startsWith("msg_orca_history_");
}
function un(y) {
  if (y.senderType !== "bot" || !y.content.trim()) return !1;
  const e = y.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function _t(y) {
  return y.orcaChatId ?? y.turnTrace?.orcaChatId;
}
function Ms(y, e, s) {
  return !y || !e || y === e ? !0 : zi(y) || zi(e);
}
function ct(y) {
  return y.turnTrace?.actionExecution?.batchKey ?? rs(y.turnTrace?.turnId ?? y.messageId, y.messageId);
}
class cp {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Gu();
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
  aeHostDiagnostics = Bd;
  aeSelectedTemplateId = oa[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Dl(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const o = new Ol(Ze(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = o.execute.bind(o), r = o.patchSnapshots.bind(o), d = o.undo.bind(o), c = o.redo.bind(o);
    o.execute = (u, m) => (i(), n(
      {
        ...u,
        apply: (h) => Ze(u.apply(h))
      },
      m ? Ze(m) : void 0
    )), o.patchSnapshots = (u) => {
      i(), r((m) => Ze(u(m)));
    }, o.undo = () => (i(), d()), o.redo = () => (i(), c()), this.history = o, this.exportProvider = s.exportProvider ?? In, this.connectorRegistry = s.connectorRegistry ?? Uu(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new ru({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Pu(() => this.emit(!0));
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
    const i = (k) => {
      const _ = k?.trim();
      if (!(!_ || _ === "bot" || _ === "human-workbench" || _ === "creator-local"))
        return _;
    }, n = s.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((k) => k.messageId)
    ), d = new Set((e.botActions ?? []).map((k) => k.id)), c = new Map(
      (e.botPresence ?? []).map((k) => [k.botId, k])
    ), u = (k) => {
      if (o?.botId === k && o.displayName && o.displayName !== k && o.displayName.toLowerCase() !== "bot")
        return o.displayName;
      const _ = this.discoveredBots.find(
        (G) => G.botId === k
      )?.displayName;
      if (_ && _ !== k) return _;
      for (let G = n.length - 1; G >= 0; G--) {
        const L = n[G];
        if (L.senderId === k && L.senderName && L.senderName !== k && L.senderName.toLowerCase() !== "bot")
          return L.senderName;
      }
      const N = (s.botPresence ?? []).find(
        (G) => G.botId === k
      )?.displayNameZh;
      if (N && N !== k) return N;
    }, m = {}, h = (k, _) => {
      const N = i(k);
      if (!N) return;
      const G = this.discoveredBots.find((l) => l.botId === N), L = Mu(
        N,
        [_, G?.role, G?.displayName].filter(Boolean).join(" ")
      );
      m[L] || (m[L] = {
        botId: N,
        displayName: u(N)
      });
    }, C = (s.botActions ?? []).filter(
      (k) => !d.has(k.id)
    );
    for (const k of [...C].sort(
      (_, N) => _.botId < N.botId ? -1 : _.botId > N.botId ? 1 : 0
    ))
      h(k.botId, k.role);
    const x = this.teamLiveStatus.filter((k) => k.state === "working").sort((k, _) => k.botId < _.botId ? -1 : k.botId > _.botId ? 1 : 0);
    for (const k of x)
      h(k.botId, k.activeSummary);
    const v = (s.botPresence ?? []).filter((k) => {
      const _ = c.get(k.botId);
      return k.status === "working" || !_ || _.updatedAtIso !== k.updatedAtIso;
    }).sort((k, _) => k.botId < _.botId ? -1 : k.botId > _.botId ? 1 : 0);
    for (const k of v)
      h(k.botId, k.role);
    const b = n.filter((k) => k.senderType === "bot"), R = b.filter(
      (k) => k.turnTrace?.state === "working" || k.turnTrace?.state === "thinking" || !r.has(k.messageId)
    ).sort((k, _) => k.senderId < _.senderId ? -1 : k.senderId > _.senderId ? 1 : 0);
    for (const k of R) {
      const _ = i(k.senderId) ?? i(k.routedToBotIds[0]);
      h(_, k.senderName);
    }
    for (const k of [...this.discoveredBots].filter((_) => _.origin === "orca_real_bot").sort((_, N) => _.botId < N.botId ? -1 : _.botId > N.botId ? 1 : 0))
      h(k.botId, `${k.role ?? ""} ${k.displayName}`);
    let B = i(o?.botId);
    if (!B && C.length > 0 && (B = i(C[C.length - 1].botId)), !B && v.length > 0 && (B = i(v[v.length - 1].botId)), !B && R.length > 0) {
      const k = R[R.length - 1];
      B = i(k.senderId) ?? i(k.routedToBotIds[0]);
    }
    if (!B) {
      const k = new Set(
        (s.pendingTimelineProposals ?? []).map((N) => N.proposalId)
      ), _ = (s.pendingTimelineProposals ?? []).find(
        (N) => i(N.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (N) => !k.has(N.proposalId) && i(N.botId)
      );
      _ && (B = i(_.botId));
    }
    if (!B) {
      const k = new Set(
        (s.pendingBotPatches ?? []).map((N) => N.patchId)
      ), _ = (s.pendingBotPatches ?? []).find((N) => i(N.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (N) => !k.has(N.patchId) && i(N.authorBotId)
      );
      _ && (B = i(_.authorBotId));
    }
    if (!B && x.length > 0 && (B = i(x[0].botId)), !B && b.length > 0) {
      const k = b[b.length - 1];
      B = i(k.senderId) ?? i(k.routedToBotIds[0]);
    }
    return !B && o?.preferredRole && m[o.preferredRole] && (B = m[o.preferredRole].botId), {
      ...B ? {
        botId: B,
        displayName: u(B)
      } : {},
      bots: this.discoveredBots,
      ...Object.keys(m).length > 0 ? { roleActors: m } : {}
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
    const s = ap(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return Ui(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const o = os.parse(e), i = o.id !== this.history.current.id, n = s && !i;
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
    const o = os.safeParse(e);
    if (!o.success || !yt(o.data).valid) return;
    const i = o.data, n = Qu(this.liveProjectBaseline, s, i), r = yt(n).valid ? n : ma(s, i), d = this.adoptedExternalProposalIds.get(i.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (h) => !d.has(h.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(s, c), m = ns(s, c);
    if (m && this.choreographer.startChoreography(
      m,
      this.resolveChoreographyActor(s, c),
      !1
    ), u)
      this.replaceProjectDocument(c, !0);
    else {
      const h = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), C = { ...c, revision: h };
      this.history.patchSnapshots((x) => x === s ? C : x), this.publishedRevision = h, this.syncChoreographerLiveState(C), this.emit();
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
    return Wu(e, this.liveProjectBaseline);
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
      invariants: yt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: o,
      progressiveEngineStatus: Ui(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: op(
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
      audioQc: np(e),
      syncQc: ip(e),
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
    const o = en.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((u) => u.id === o.id);
    r < 0 && s.matchByContentSha256 && o.contentSha256 && (r = n.findIndex(
      (u) => u.contentSha256 === o.contentSha256 && u.kind === o.kind
    ));
    const d = r < 0 ? [...n, o] : n.map(
      (u, m) => m !== r ? u : s.replaceExisting ? o : en.parse({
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
    const o = en.parse(e), i = $l.parse(s), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((h) => h.id !== o.id),
      o
    ], d = [
      ...(n.consistencyLocks ?? []).filter((h) => h.id !== i.id),
      i
    ], c = Bi(r, d, {
      clipId: n.selectedClipId ?? void 0
    }), u = c.valid ? Ai(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${o.name} (${i.scope})`,
      apply: (h) => ({
        ...h,
        revision: m,
        assetReferences: r,
        consistencyLocks: d
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = u, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: u };
  }
  upsertVoiceProfile(e) {
    const s = cu(e), i = [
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
    const o = uo(e, s), i = this.allocateNextRevision();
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
    const o = Ll.parse(e), i = Ul.parse(s), n = this.getAuthoritativeProject(), r = o.fps, d = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, u = an.find(
      (E) => E.id === o.recommendedLutId
    ), m = u && !n.luts.some((E) => E.id === u.id) ? [...n.luts, u] : [...n.luts], h = m.some(
      (E) => E.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, C = n.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (J) => J.kind === "lut_3d" ? { ...J, params: { ...J.params, lutId: h } } : J
      )
    })), x = oo[0], v = /* @__PURE__ */ new Map();
    for (const E of [...x.assets, ...n.assetReferences ?? []])
      v.set(E.id, E);
    const b = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && v.set(b, {
      id: b,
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
      v.has(E) || v.set(E, {
        id: E,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${E})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${E}.png`],
        framingAnchor: "product_hero"
      });
    const R = [...v.values()], B = /* @__PURE__ */ new Map();
    for (const E of n.consistencyLocks ?? [])
      B.set(E.id, E);
    for (const E of i.targetAssetIds) {
      const J = `lock_brand_${E}`;
      B.set(J, {
        id: J,
        assetId: E,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    o.dominantPaletteHex.length > 0 && B.set(`lock_${b}`, {
      id: `lock_${b}`,
      assetId: b,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const k = [...B.values()], _ = wi({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), N = [
      ...(n.voiceProfiles ?? []).filter((E) => E.id !== _.id),
      _
    ], G = uo(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let L = 0;
    const l = o.shots.map((E) => {
      const J = Math.max(1, Math.round(E.durationSec * d)), Ne = {
        id: `clip_rep_${E.shotIndex + 1}`,
        name: `${String(E.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${E.framing} (${E.cameraMotion})`,
        sourceRange: Ge(
          ce(0, r),
          ce(J, r)
        ),
        timelineStart: ce(L, r),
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
      return L += J, Ne;
    }), Q = Math.max(
      d,
      L > 0 ? L : Math.round(o.durationSec * d)
    ), j = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * d)
    ), H = [];
    let K = 0;
    for (let E = 0; E < Q; E += j)
      H.push({
        id: `beat_rep_${K + 1}`,
        time: ce(E, r),
        strength: K % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(K / 4),
        beatIndex: K % 4,
        isDownbeat: K % 4 === 0
      }), K += 1;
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
              beatMarkers: H
            }
          ]
        };
      }
      return E.kind === "subtitle" && fe.length > 0 ? {
        ...E,
        clips: [
          ls.parse({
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
    }), ne = Bi(R, k, {
      clipId: l[0]?.id
    }), we = ne.valid ? Ai(ne, { tier: "builtin_baseline" }) : null, Re = this.allocateNextRevision(), D = {
      ...n,
      name: `${i.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: Re,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: m,
      nodeGraphs: C,
      tracks: Ce,
      selectedClipId: l[0]?.id ?? n.selectedClipId,
      playhead: ce(0, r),
      assetReferences: R,
      consistencyLocks: k,
      voiceProfiles: N,
      audioMixSpec: {
        ...G,
        ducking: {
          ...G.ducking,
          dialogueTrackIds: [...G.ducking.dialogueTrackIds],
          bgmTrackIds: [...G.ducking.bgmTrackIds]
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
    const s = this.getAuthoritativeProject(), o = oo.find((D) => D.id === e.assetPackId) ?? oo[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
    for (const D of [...o.assets, ...s.assetReferences ?? []])
      d.set(D.id, D);
    const c = /* @__PURE__ */ new Map();
    for (const D of [...o.locks, ...s.consistencyLocks ?? []])
      c.set(D.id, D);
    const u = [...d.values()], m = [...c.values()], h = await this.consistencyEngine.compile({
      assets: u,
      locks: m,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), C = wi({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), x = [
      ...(s.voiceProfiles ?? []).filter((D) => D.id !== C.id),
      C
    ], v = uo(i, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? s.luts[0]?.id ?? null, R = b !== null ? an.find((D) => D.id === b) : void 0, B = R && !s.luts.some((D) => D.id === R.id) ? [...s.luts, R] : [...s.luts], k = b !== null && B.some((D) => D.id === b) ? s.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: b } } : E
      )
    })) : s.nodeGraphs, _ = s.settings.fps, N = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), G = _i(N, r, 48e3), L = Ei({
      samples: G,
      sampleRateHz: 48e3,
      fps: _
    }), l = s.tracks.map((D) => {
      if (D.kind !== "audio" || D.locked || D.clips.length === 0)
        return D;
      const E = D.clips[0];
      return {
        ...D,
        clips: [
          {
            ...E,
            beatMarkers: [...L.markers]
          },
          ...D.clips.slice(1)
        ]
      };
    }), Q = e.creativeBrief.trim() || s.name;
    let j = {
      ...s,
      luts: B,
      nodeGraphs: k,
      tracks: l,
      assetReferences: u,
      consistencyLocks: m,
      voiceProfiles: x,
      audioMixSpec: {
        ...v,
        ducking: {
          ...v.ducking,
          dialogueTrackIds: [...v.ducking.dialogueTrackIds],
          bgmTrackIds: [...v.ducking.bgmTrackIds]
        }
      }
    };
    const H = j.tracks.find((D) => D.kind === "video");
    let K = 0;
    H && !H.locked && H.clips.length > 0 && (K = Ni(j, {
      trackId: H.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_))
    }).cuts.length, j = ji(j, {
      trackId: H.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_)),
      tier: h.tier
    }));
    const de = j.tracks.find((D) => D.kind === "subtitle"), fe = j.tracks.find((D) => D.kind === "audio");
    if (de && !de.locked && de.clips[0] && fe?.clips[0]) {
      const D = Q.split(/[.!?。\n]+/).map((J) => J.trim()).filter((J) => J.length > 0), E = lu({
        scriptLines: D.length > 0 ? D : [Q],
        audioDurationSec: N,
        fps: _,
        videoTrackId: H?.id ?? "trk_v1",
        videoClipId: H?.clips[0]?.id ?? "clip_hook",
        audioTrackId: fe.id,
        audioClipId: fe.clips[0].id
      });
      E.ok && (j = du(j, {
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
      label: `One-Click rough-cut (${h.tier}, ${i} LUFS)`,
      apply: () => ne
    }), this.publishedRevision = Ce, this.lastCompiledReferencePack = h.pack;
    const we = {
      detectedBeats: L.markers.length,
      estimatedBpm: Math.round(L.estimatedBpm || r),
      snappedCuts: K,
      elapsedMs: Number(L.elapsedMs.toFixed(2)),
      tier: h.tier
    };
    this.lastBeatSnapReport = we, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Re = yt(ne);
    return {
      ok: !0,
      tier: h.tier,
      referencePack: h.pack,
      beatReport: we,
      targetLufs: i,
      voiceProfileId: C.id,
      invariantsValid: Re.valid,
      message: `Rough-cut ready via ${h.tier} (${L.markers.length} beats, ${K} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), o = s.settings.fps, i = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, n = s.tracks.find((N) => N.kind === "video"), r = s.tracks.filter((N) => N.kind === "audio"), d = r[0], c = r.find((N) => N.locked), u = r.reduce(
      (N, G) => N + G.clips.reduce((L, l) => L + l.beatMarkers.length, 0),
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
    const m = !!d?.clips.some((N) => N.beatMarkers.length > 0);
    let h = s, C = u, x = i, v = 0;
    if (!m || e.redetect) {
      const N = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), G = _i(N, i, 48e3), L = Ei({
        samples: G,
        sampleRateHz: 48e3,
        fps: o
      });
      C = L.markers.length, x = Math.round(L.estimatedBpm || i), v = Number(L.elapsedMs.toFixed(2)), h = {
        ...h,
        tracks: h.tracks.map((l) => {
          if (l.kind !== "audio" || l.locked || l.clips.length === 0)
            return l;
          const Q = l.clips[0];
          return {
            ...l,
            clips: [
              { ...Q, beatMarkers: [...L.markers] },
              ...l.clips.slice(1)
            ]
          };
        })
      };
    }
    const b = h.tracks.find((N) => N.kind === "video");
    let R = 0;
    b && !b.locked && b.clips.length > 0 && (R = Ni(h, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, h = ji(h, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), k = {
      ...h,
      revision: B
    };
    this.history.execute({
      label: `Snap ${R} cuts to ${x} BPM beats`,
      apply: () => k
    }), this.publishedRevision = B;
    const _ = {
      detectedBeats: C,
      estimatedBpm: x,
      snappedCuts: R,
      elapsedMs: v,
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
    const i = oo[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...i.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...i.locks], d = await this.consistencyEngine.compile({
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
${d.pack.promptConstraintBlock}` : c, m = `take_locked_${o.id}_${this.publishedRevision + 1}`, h = {
      id: m,
      clipId: o.id,
      batchId: s.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${d.tier}) — ${o.name}`,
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
      label: `Regenerate locked candidate on ${o.id}`,
      apply: (x) => ({
        ...x,
        revision: C,
        assetReferences: n,
        consistencyLocks: r,
        tracks: x.tracks.map((v) => ({
          ...v,
          clips: v.clips.map(
            (b) => b.id !== o.id ? b : {
              ...b,
              takes: [...b.takes, h]
            }
          )
        }))
      })
    }), this.publishedRevision = C, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: o.id,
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
    const s = this.connectorRegistry.register(e);
    return this.emit(), s;
  }
  registerAiProviderConnector(e) {
    const s = Fu(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Hu(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), o = s.reports[Li];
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
    const i = this.getAuthoritativeProject(), n = o.targetClipId !== void 0 ? o.targetClipId : i.selectedClipId ?? null, r = o.targetTrackId ?? i.tracks.find((C) => C.clips.some((x) => x.id === n))?.id ?? i.tracks.find((C) => C.kind === "video")?.id, c = await new uu({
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
        const v = pu(C, c.batch, {
          takeId: x
        });
        u.push(
          hu({
            take: v,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (C) => ({
        ...C,
        revision: h,
        generationBatches: [c.batch, ...C.generationBatches],
        tracks: n && u.length > 0 ? C.tracks.map((x) => ({
          ...x,
          clips: x.clips.map(
            (v) => v.id !== n ? v : {
              ...v,
              takes: [...v.takes, ...u]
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
  setAeParamValue(e, s) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: s
    }, this.emit();
  }
  resolveAeRoute(e, s = {}) {
    return mu({
      template: e,
      hostDiscovery: tp(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, o = {}) {
    const i = this.getAuthoritativeProject(), n = typeof s == "string" ? sp(s, i) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        Li,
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
    const s = this.getAuthoritativeProject(), o = fu({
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
                aeBridgeSchemaVersion: ep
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
    const r = ns(s, n);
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
      (s) => Wi(s, e)
    );
  }
  duplicateTimeline(e = It(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (o) => qi(o, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return It(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (o) => Qi(o, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (o) => Ji(o, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => Xi(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (o) => Fl(o, e, s)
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
      if (d instanceof as)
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
      (s) => nn(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => nn(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => nn(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (o) => la(o, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => Ju(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (o) => Xu(o, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (o) => Yu(o, e));
    if (s) {
      const o = _s(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => gn(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const o = this.history.current.settings.fps, i = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => gn(n, e, ce(i, o))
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
        const m = [...u.tracks];
        return m.splice(d, 0, r), {
          ...u,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  insertMediaClip(e, s) {
    return this.runTimelineMutation(
      `Insert media ${s.label} onto ${e}`,
      (o) => {
        const i = o.settings.fps, n = o.tracks.find((v) => v.id === e);
        if (!n)
          throw new as(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new as(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new as(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
          throw new as(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(s.durationFrames)
        );
        let d = Math.max(0, Math.round(s.atFrame)), c = o;
        if (s.mode === "append") {
          let v = 0;
          for (const b of n.clips)
            v = Math.max(
              v,
              b.timelineStart.value + b.sourceRange.duration.value
            );
          d = v;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((b) => {
          const R = b.timelineStart.value, B = R + b.sourceRange.duration.value;
          return R < d + r && B > d;
        }) && (c = {
          ...o,
          tracks: o.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((R) => R.timelineStart.value + R.sourceRange.duration.value > d ? {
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
        for (const v of c.tracks)
          for (const b of v.clips) u.add(b.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let h = m, C = 2;
        for (; u.has(h); )
          h = `${m}_${C}`, C += 1;
        const x = {
          id: h,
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
      (n) => ia(n, e, s, o, i)
    );
  }
  trimClip(e, s, o) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${o.value}`,
      (i) => lo(i, e, s, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => gu(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => vu(s, e)
    );
  }
  upsertSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${s}`,
      (i) => yu(i, e, s, o)
    );
  }
  deleteSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${s}`,
      (i) => bu(i, e, s, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, o) {
    const i = Hl.parse(o), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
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
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (h) => h.id === s && h.kind === "color_grade" ? { ...h, params: i } : h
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
    const r = o ? ta.parse(o) : void 0, d = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${s} transition (${r.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: d,
        tracks: c.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((m) => {
            if (m.id !== e) return m;
            const h = { ...m };
            return s === "in" ? r ? h.transitionIn = r : delete h.transitionIn : r ? h.transitionOut = r : delete h.transitionOut, h;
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const r = aa.parse(s), d = ca(r), c = ra.parse({
      ...d.defaultParams,
      ...o ?? {}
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
    const n = Yi.parse(s), r = this.allocateNextRevision();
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
    const n = Gl.parse(s), r = this.allocateNextRevision();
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const r = Kl.parse(s), d = Iu(r), c = zl.parse({
      ...d.defaultParams,
      ...o ?? {}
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
    ), r = this.history.current, d = r.nodeGraphs.find((h) => h.id === e), c = d?.nodes.find((h) => h.id === s && h.kind === "lut_3d");
    if (!d || !c || c.kind !== "lut_3d")
      return !1;
    const u = o !== null && !r.luts.some((h) => h.id === o) ? an.find((h) => h.id === o) : void 0;
    if (o !== null && !r.luts.some((h) => h.id === o) && !u)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (h) => ({
        ...h,
        revision: m,
        luts: u && !h.luts.some((C) => C.id === u.id) ? [...h.luts, u] : h.luts,
        nodeGraphs: h.nodeGraphs.map(
          (C) => C.id !== e ? C : {
            ...C,
            nodes: C.nodes.map(
              (x) => x.id === s && x.kind === "lut_3d" ? {
                ...x,
                params: { lutId: o, intensity: n }
              } : x
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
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
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (h) => h.id === s ? { ...h, enabled: d } : h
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
    return vn(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const o = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${o.exportManifests.length + 1}`, r = Tu(
      { ...o, revision: i },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), d = vn(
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
    const s = this.getAuthoritativeProject(), o = Vl(s, e);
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
          (R) => R.patchId !== n.patchId
        ), v = (C.botPresence ?? []).filter(
          (R) => R.botId !== m.botId
        ), b = (C.botActions ?? []).slice(-49);
        return {
          ...C,
          revision: h,
          updatedAt: r,
          pendingBotPatches: [...x, n],
          botPresence: [...v, m],
          botActions: [...b, u],
          ...C.orcaConnection ? {
            orcaConnection: {
              ...C.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), o;
  }
  acceptBotPatch(e) {
    const s = this.getAuthoritativeProject(), o = (s.pendingBotPatches ?? []).find(
      (v) => v.patchId === e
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
      r = Zl(s, n, {
        timestamp: i
      });
    } catch (v) {
      const b = v instanceof Error ? v.message : String(v);
      return this.lastTimelineError = b, this.emit(), { ok: !1, error: b };
    }
    const d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = Je[d], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: d,
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), h = r.pendingBotPatches ?? [], C = {
      ...r,
      revision: m,
      updatedAt: i,
      botPresence: (r.botPresence ?? []).filter(
        (v) => v.botId !== o.authorBotId && v.status !== "idle"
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
      label: `采纳 Bot 提案：${o.summaryZh ?? e}`,
      apply: () => C
    }), this.publishedRevision = m, this.lastTimelineError = null;
    const x = ns(s, C);
    return x && this.choreographer.startChoreography(
      x,
      this.resolveChoreographyActor(s, C, {
        botId: o.authorBotId
      }),
      !1
    ), this.syncChoreographerLiveState(C), this.emit(), { ok: !0 };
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
      (d) => Wl.parse(d)
    ), i = s ? ql.parse(s) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = Ql.parse({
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
    const s = Jl.parse(e), o = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = n.tracks.find((v) => v.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", u = d[0]?.id ?? "clip_hook", m = [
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
      apply: (v) => ({
        ...v,
        name: o === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : o === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: C,
        updatedAt: r,
        botPresence: m,
        botActions: [...(v.botActions ?? []).slice(-46), ...h],
        pendingBotPatches: x
      })
    }), this.publishedRevision = C, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: x.map((v) => v.patchId),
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
      schemaVersion: Xl,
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
    const s = os.parse(e);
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
    for (const v of o.pendingBotPatches ?? [])
      i.set(v.patchId, v);
    for (const v of e.pendingBotPatches ?? [])
      i.set(v.patchId, v);
    const n = /* @__PURE__ */ new Map();
    for (const v of o.botPresence ?? [])
      n.set(v.botId, v);
    for (const v of e.botPresence ?? [])
      n.set(v.botId, v);
    const r = /* @__PURE__ */ new Map();
    for (const v of o.botActions ?? [])
      r.set(v.id, v);
    for (const v of e.botActions ?? [])
      r.set(v.id, v);
    const d = this.adoptedExternalProposalIds.get(o.id), c = new Map(
      (o.pendingTimelineProposals ?? []).map((v) => [v.proposalId, v])
    );
    for (const v of e.pendingTimelineProposals ?? [])
      d?.has(v.proposalId) || c.set(v.proposalId, v);
    const u = new Map(
      (o.pendingNeedsMeCards ?? []).map((v) => [v.decisionId, v])
    );
    for (const v of e.pendingNeedsMeCards ?? [])
      u.set(v.decisionId, v);
    const m = s.preserveLocalTracks ? o.tracks : e.tracks.map((v) => {
      const b = o.tracks.find((k) => k.id === v.id);
      if (!b) return v;
      const R = new Set(v.clips.map((k) => k.id)), B = b.clips.filter(
        (k) => !R.has(k.id)
      );
      return B.length === 0 ? v : {
        ...v,
        clips: [...v.clips, ...B]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, C = os.parse({
      ...s.preserveLocalTracks ? o : e,
      revision: h,
      tracks: m,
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
    if (!this.hasMeaningfulExternalSyncDiff(o, C)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = C), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(o, C) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => C
    }) : this.history.patchSnapshots((v) => v === o ? C : v), this.publishedRevision = h, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = C, this.projectLoadEpoch++, this.projectChatEpoch++);
    const x = ns(o, C);
    x && this.choreographer.startChoreography(
      x,
      this.resolveChoreographyActor(o, C),
      !1
    ), this.syncChoreographerLiveState(C), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Yl(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), o = ed(s, e);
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
      (h) => h.proposalId === e
    ), n = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, r = td(o, {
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
    const m = ns(o, c);
    return m && this.choreographer.startChoreography(
      m,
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
    const o = sd.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: n,
        permissionMode: o
      })
    }), this.publishedRevision = i, this.emit(), !(o === "generate_without_asking" || o === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(o)).then(() => {
      }) : Promise.resolve();
    const d = this.getAuthoritativeProject().id, c = this.projectChatEpoch, u = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(d, c)) return !1;
        const C = this.getAuthoritativeProject().permissionMode;
        return C === "generate_without_asking" || C === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(o)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const h = [...this.getCollaborationRoom().messages];
      for (const C of h) {
        if (!m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (k) => k.messageId === C.messageId
        ), v = x?.turnTrace?.actionExecution;
        if (!x || !v || (x.messageId.startsWith("msg_orca_history_") || x.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(x.messageId)) continue;
        if ((v.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          x.messageId,
          s,
          m
        ), !m()) break;
        const R = this.getCollaborationRoom().messages.find(
          (k) => k.messageId === C.messageId
        ), B = R?.turnTrace?.actionExecution;
        if (R && B?.pendingActions && lt(B) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(d, B.batchKey),
          R
        ) && (!B.pendingActions.some(
          (_) => _.type === "import_local_media"
        ) || s?.importMedia || s?.prepareMedia))
          try {
            await this.applyChatActions(
              R,
              B,
              B.pendingActions,
              s?.importMedia,
              s?.prepareMedia,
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
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((v) => v.messageId === e), h = m?.turnTrace?.actionExecution;
          if (!m || !h || !h.pendingMediaAuthorizations?.some((v) => v.requestId === u.requestId))
            continue;
          const C = {
            type: "import_local_media",
            filePath: u.filePath,
            targetTrack: u.targetTrack,
            startFrame: u.startFrame,
            startSec: u.startSec,
            title: u.title,
            ...u.replaceTrack !== void 0 ? { replaceTrack: u.replaceTrack } : {}
          }, x = (v, b = !0) => {
            const R = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((G) => G.messageId === m.messageId) ?? m, k = B.turnTrace?.actionExecution ?? h, _ = b ? (k.pendingMediaAuthorizations ?? []).filter((G) => G.requestId !== u.requestId) : k.pendingMediaAuthorizations ?? [], N = (k.pendingActions?.length ?? 0) + _.length;
            this.commitChatActions(R, B, {
              ...k,
              pendingMediaAuthorizations: _,
              proposalCount: N,
              skippedCount: k.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...k.warnings ?? [], v])],
              status: k.appliedCount > 0 ? "applied" : N > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const v = await s.prepareMedia(C, h.batchKey).catch((b) => ({
              error: b instanceof Error ? b.message : "无法核验本机素材。"
            }));
            if (!o()) break;
            if ("error" in v) {
              x(v.error, !0);
              continue;
            }
            if ("ready" in v && v.ready && s.importMedia) {
              const b = await s.importMedia(v.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!o()) break;
              if (!b.ok) {
                x(b.error, !0);
                continue;
              }
              const R = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((l) => l.messageId === m.messageId) ?? m, k = B.turnTrace?.actionExecution ?? h;
              if (!k.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const _ = cn(
                R,
                [{ action: { ...C, filePath: v.filePath }, media: b.media }],
                u.requestId
              ), N = yt(_.project);
              if (!_.appliedCount || !N.valid) {
                x(
                  _.warnings[0] ?? N.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const G = (k.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== u.requestId
              ), L = (k.pendingActions?.length ?? 0) + G.length;
              this.commitChatActions(_.project, B, {
                ...k,
                pendingMediaAuthorizations: G,
                proposalCount: L,
                appliedCount: k.appliedCount + _.appliedCount,
                summaryZh: _.summaryZh,
                status: "applied"
              });
            }
          } catch (v) {
            o() && x(v instanceof Error ? v.message : "无法导入本机素材。", !0);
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
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, Ti(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), o = od.parse({
      ...s.budgetGuard ?? nd,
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
    const s = this.getAuthoritativeProject(), o = id.parse({
      ...s.modelPoolConfig ?? mn,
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
    const o = this.getAuthoritativeProject().modelPoolConfig ?? mn;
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
      (n) => ad({
        ...n,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), o = rd.parse({
      ...s.autoApprovePolicy ?? cd,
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
    const s = this.getAuthoritativeProject(), o = ld(s, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const i = o.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = os.parse({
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
    const s = this.getAuthoritativeProject(), o = Mi(s, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!o.ok) {
      if (o.replannedProposal && (this.activeExecutionPlan = o.replannedProposal), o.needsMeCard) {
        const h = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${o.code})`,
          apply: (C) => ({
            ...C,
            revision: h,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(C.pendingNeedsMeCards ?? []).filter(
                (x) => x.planId !== e.plan.planId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = h;
      }
      return this.emit(), o;
    }
    if (o.cancelled) {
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
      }), this.publishedRevision = h, this.emit(), o;
    }
    const n = this.allocateNextRevision(), r = {
      ...s,
      revision: n,
      updatedAt: i,
      ...o.updatedBudgetGuard ? { budgetGuard: o.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (h) => h.planId !== e.plan.planId
      )
    }, d = {
      ...o.approvedPlan,
      baseRevision: n
    }, c = Mi(r, {
      plan: d,
      action: "approve_plan",
      timestampIso: i
    }), u = c.ok && !c.cancelled ? c.approvedPlan : d, m = c.ok && !c.cancelled ? c.approvalToken : o.approvalToken;
    return this.activeExecutionPlan = u, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${u.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = n, this.emit(), {
      ...o,
      approvedPlan: u,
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
    const o = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await dd(i, o, {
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
      (h) => h.planId !== o.planId
    ), m = n.needsMeCard ? [...u, n.needsMeCard] : u;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: r,
        updatedAt: d,
        permissionMode: n.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...n.newLedgerEntries.map((C) => s?.get(C.stepId) ?? C)],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            Ti(h.costLedger)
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
    const e = this.getAuthoritativeProject(), s = (/* @__PURE__ */ new Date()).toISOString(), o = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: tn({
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
        fingerprintSha256: tn({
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
        fingerprintSha256: tn({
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
      (h) => h.status === "open" || h.status === "escalated_manual"
    ), n = i && e.length === 1 ? ud(o, i, e[0], s) : pd(o, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
      ...(o.conflictSessions ?? []).filter(
        (h) => h.conflictId !== c.conflictId
      ),
      c
    ], m = [
      ...(o.pendingNeedsMeCards ?? []).filter(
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
    const s = this.getAuthoritativeProject(), o = hd(s, e);
    if (!o.ok) {
      if (o.needsMeCard) {
        const c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${o.code})`,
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
    const s = this.getAuthoritativeProject(), o = md(s, e);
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
    const s = fd.parse(e), o = this.getAuthoritativeProject(), i = o.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === s.decisionId), r = n >= 0 ? i.map((m, h) => h === n ? s : m) : [...i, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = o.id;
    this.history.patchSnapshots((m) => m.id !== u ? m : {
      ...m,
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
    return s.collaborationRoom ? s.collaborationRoom : bt(
      e.length > 0 ? e : At(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const o = this.getAuthoritativeProject(), i = o.collaborationRoom ?? bt(
      At(o.defaultResponderBotId),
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
    const o = this.getAuthoritativeProject(), i = o.collaborationRoom, n = { ...bt(
      s,
      i?.messages,
      i?.defaultResponderBotId ?? o.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: d } = n, c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === o.id ? {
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
    const r = io(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return io(eo(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, o, i = !1) {
    if (!rt(o) || o.senderType !== "bot")
      return;
    const n = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), r = _t(o), d = o.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = i ? to(
      o.senderType,
      o.senderId,
      eo(o.content).displayText || o.content
    ) : void 0, m = s.filter((h) => {
      if (h.messageId === o.messageId || c?.has(h.messageId) || h.senderType !== "bot" || h.senderId !== o.senderId || Bt(h) || rt(h) || !un(h)) return !1;
      const C = h.turnTrace?.turnId;
      if (!!(C && !C.startsWith("side_") && !C.startsWith("msg_orca_history_"))) {
        if (C !== d) return !1;
      } else if (!Ms(r, _t(h)) || i && u && to(
        h.senderType,
        h.senderId,
        eo(h.content).displayText || h.content
      ) !== u)
        return !1;
      return (Date.parse(h.createdAtIso) || 0) >= n - Gt;
    });
    if (m.length !== 0)
      return m.find((h) => (Date.parse(h.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, s = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const i = e.map((h) => vt.parse(h)), n = this.getCollaborationRoom(s), r = this.getAuthoritativeProject().id, d = [];
    for (const h of i) {
      if (rt(h) && h.turnTrace?.state === "working") {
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
            fromBatchKey: ct(h),
            toBatchKey: ct(C)
          }]);
          continue;
        }
      }
      d.push(h);
    }
    if (d.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), this.getCollaborationRoom(s);
    const c = {
      ...n,
      messages: [...n.messages, ...d]
    }, u = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return o ? this.history.execute({
      label: "追加协作消息",
      apply: (h) => ({
        ...h,
        revision: u,
        updatedAt: m,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((h) => {
      if (h.id !== r) return h;
      const C = h.collaborationRoom ?? bt(s, [], h.defaultResponderBotId);
      return {
        ...h,
        updatedAt: m,
        revision: u,
        collaborationRoom: { ...C, messages: [...C.messages, ...d] }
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
      const u = o.messages.find((m) => m.messageId === d);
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
    const i = o?.turnTrace?.actionExecution, n = i?.status, r = lt(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !r)
      return !0;
    const d = e.collaborationRoom?.executedActionBatchKeys;
    return !!(d?.length && n !== "proposed" && !r && s.some((c) => d.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const o = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = o.tracks.flatMap(
      (P) => P.clips.map(($) => $.mediaRef.uri)
    ), r = (P) => P.messageId.startsWith("msg_orca_history_") || !!P.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (P) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(P.messageId))
        return !0;
      if (P.senderType !== "bot" || !P.content.trim()) return !1;
      const $ = P.turnTrace?.state;
      if (!($ === void 0 || $ === "done" || $ === "blocked" || $ === "interrupted")) return !1;
      const Z = _t(P), X = Date.parse(P.createdAtIso) || 0, Y = P.turnTrace?.turnId, he = !!(Y && !Y.startsWith("side_") && !Y.startsWith("msg_orca_history_"));
      return i.messages.some((ee) => {
        if (ee.senderType !== "bot" || ee.senderId !== P.senderId || !rt(ee)) return !1;
        const ge = _t(ee), te = ee.turnTrace?.startedAtMs ?? (Date.parse(ee.createdAtIso) || 0);
        if (ee.turnTrace?.state === "working")
          return he ? Y === ee.turnTrace?.turnId : Ms(ge, Z) && te <= X + Gt;
        if (ee.turnTrace?.state === "done") {
          const V = ee.turnTrace.completedAtMs ?? (Date.parse(ee.createdAtIso) || te);
          return Ms(ge, Z) && te <= X + Gt && X <= V + Ki;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const P of e) {
      P.turnTrace?.turnId && c.set(P.messageId, P.turnTrace.turnId);
      const $ = P.senderType === "bot" ? "assistant" : P.senderType, z = $ === "assistant" ? sn($, P.content) : null, Z = !!(P.readOnlySideChat || P.turnTrace?.turnId?.startsWith("side_")), X = !r(P) || d(P), Y = !Z && X && z && z.actions.length === 0 && z.warnings.length === 0 ? on(z.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], he = P.turnTrace?.actionExecution?.pendingActions?.length ? P.turnTrace.actionExecution.pendingActions : z?.actions.length ? z.actions : Y, ee = io(he);
      ee && u.set(P.messageId, ee);
    }
    const m = e.flatMap(({ turnTrace: P, ...$ }) => {
      const z = $.senderType === "bot" ? "assistant" : $.senderType, Z = $.orcaChatId ?? P?.orcaChatId, X = Z ? { orcaChatId: Z } : {}, Y = {
        ...Z ? { orcaChatId: Z } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!($.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const V = sn(z, $.content)?.content?.trim();
        if (!V) return [];
        const re = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...Y
        } : void 0;
        return [vt.parse({
          ...$,
          ...X,
          readOnlySideChat: !0,
          content: V,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if (z === "assistant" && s?.proposeActions) {
        const te = sn(z, $.content), V = P?.actionExecution?.pendingActions ?? te?.actions ?? [], re = P?.actionExecution?.warnings ?? te?.warnings ?? [], Be = { ...$, turnTrace: P }, Ye = !r(Be) || d(Be), et = te && Ye && V.length === 0 && re.length === 0 ? on(te.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], dt = V.length > 0 ? V : et;
        if (te && (dt.length || re.length)) {
          const We = {
            batchKey: rs($.messageId, $.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: dt.length,
            summaryZh: dt.length ? "待确认提案" : "未应用时间轴动作",
            status: dt.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: dt
          };
          return [vt.parse({
            ...$,
            ...X,
            roomMessageId: te.roomMessageId ?? $.roomMessageId,
            content: te.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? $.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...Y,
              actionExecution: We
            }
          })];
        }
      }
      const ee = gd(z, $.content);
      if (!ee) return [];
      const ge = !!(P && (Z || P.state === "working"));
      return [vt.parse({
        ...$,
        ...X,
        ...ee,
        ...ge ? { turnTrace: { ...P, ...Y } } : {}
      })];
    });
    if (m.length === 0) return;
    const h = this.getAuthoritativeProject(), C = h.id, x = this.projectLoadEpoch, v = this.getCollaborationRoom(), b = (P) => {
      const $ = this.getMessageActionPayload(C, P, u);
      return to(
        P.senderType,
        P.senderId,
        $ ? JSON.stringify([P.content, $]) : P.content
      );
    }, R = ({ senderType: P, senderId: $, content: z }) => to(P, $, z), B = ({ senderType: P, senderId: $, roomMessageId: z }) => z && `${P}:${$}:${z.toLowerCase()}`, k = new Map(m.map((P) => [P.messageId, P])), _ = new Map(v.messages.map((P) => [P.messageId, P])), N = v.messages.filter((P) => P.turnTrace?.state !== "working"), G = new Set(N.map(B)), L = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), H = (P, $, z) => {
      const Z = P.get($);
      Z ? Z.push(z) : P.set($, [z]);
    };
    for (const P of N) {
      const $ = b(P), z = R(P);
      if (H(L, $, P), H(l, z, P), !P.roomMessageId || P.readOnlySideChat) {
        const Z = !!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(C, P, u));
        Z || H(Q, $, P), (P.readOnlySideChat || !Z) && H(j, z, P);
      }
    }
    const K = (P, $) => {
      if ($.senderType !== "bot" || !$.content.trim() || $.senderId !== P.senderId) return !1;
      const z = _t(P), Z = _t($), X = P.turnTrace?.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Y = Date.parse($.createdAtIso) || 0, he = Bt($), ee = un($);
      if (rt(P)) {
        if (!ee || he && (!z || Z !== z)) return !1;
        const te = $.messageId.startsWith("vg_bot_") ? $.messageId.slice(7) : void 0, V = $.turnTrace?.turnId ?? c.get($.messageId) ?? te;
        return V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_") ? V === P.turnTrace?.turnId : Ms(z, Z) && X <= Y + Gt;
      }
      if (he) {
        if (!ee && $.turnTrace?.state !== "working") return !1;
        const te = !!($.turnTrace?.turnId && $.turnTrace.turnId === P.turnTrace?.turnId);
        return (z && Z ? z === Z : !z && !Z || te) && X <= Y + Gt;
      }
      return ee ? (!!(z && Z) && z === Z || R($) === R(P)) && X <= Y + Gt : !1;
    }, de = /* @__PURE__ */ new Set(), fe = /* @__PURE__ */ new Set(), Ce = /* @__PURE__ */ new Set(), ne = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Set(), Re = [], D = [];
    for (const P of m) {
      const $ = _.get(P.messageId);
      if ($ && $.turnTrace?.state !== "working") {
        ne.add(P.messageId);
        continue;
      }
      const z = B(P);
      if (z && G.has(z)) {
        ne.add(P.messageId);
        continue;
      }
      const Z = Date.parse(P.createdAtIso) || 0, X = b(P), Y = R(P), he = this.getMessageActionPayload(C, P, u), ee = z ? [
        ...Q.get(X) ?? [],
        ...he ? [] : j.get(Y) ?? []
      ] : [
        ...L.get(X) ?? [],
        ...P.readOnlySideChat ? l.get(Y) ?? [] : []
      ];
      if (ee.length > 0) {
        const V = v.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || k.has(re.messageId) || we.has(re.messageId) || !rt(re) && !Bt(re) || !K(re, P)) return !1;
          const Be = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return Z < Be ? !1 : ee.every((Ye) => {
            const et = Ye.turnTrace?.completedAtMs ?? (Date.parse(Ye.createdAtIso) || 0);
            return et < Be && Z > et || this.isTerminalHistoryMessagePaired(C, Ye.messageId);
          });
        });
        if (!V) {
          ne.add(P.messageId);
          continue;
        }
        we.add(V.messageId);
      }
      if (!un(P) || Bt(P)) continue;
      const ge = _t(P), te = N.find((V) => {
        if (V.senderType !== "bot" || V.senderId !== P.senderId || Bt(V) || V.turnTrace?.state !== "done" || !rt(V) || V.roomMessageId && P.roomMessageId && V.roomMessageId.toLowerCase() !== P.roomMessageId.toLowerCase() || this.getMessageActionPayload(C, V, u) !== he) return !1;
        const Be = _t(V), Ye = V.turnTrace.startedAtMs ?? (Date.parse(V.createdAtIso) || 0), et = V.turnTrace.completedAtMs ?? (Date.parse(V.createdAtIso) || Ye);
        return R(V) !== Y || !Ms(Be, ge) || Ye > Z + Gt || Z > et + Ki ? !1 : !v.messages.some((je) => {
          if (je.senderType !== "bot" || je.turnTrace?.state !== "working" || k.has(je.messageId) || !rt(je) && !Bt(je)) return !1;
          const We = je.turnTrace.startedAtMs ?? (Date.parse(je.createdAtIso) || 0);
          return We > et && Z >= We && K(je, P);
        });
      });
      if (te) {
        Ce.add(P.messageId), ne.add(P.messageId), this.markTerminalHistoryPaired(C, P.messageId);
        const V = ct(te), re = ct(P);
        D.push({
          fromId: P.messageId,
          fromTurnId: P.turnTrace?.turnId,
          toId: te.messageId,
          toTurnId: te.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: V
        }), this.isConvergedBatchSettled(h, [V], te) && Re.push(re);
      }
    }
    const E = /* @__PURE__ */ new Set();
    for (const P of v.messages) {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || k.has(P.messageId)) continue;
      const $ = rt(P);
      if (!Bt(P) && !$) continue;
      const z = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Z = m.filter((Y) => {
        if (ne.has(Y.messageId)) return !1;
        if ($) {
          const he = Y.turnTrace?.turnId ?? c.get(Y.messageId);
          if (!!!(he && !he.startsWith("side_") && !he.startsWith("msg_orca_history_")) && E.has(Y.messageId))
            return !1;
        }
        return K(P, Y);
      }), X = Z.find((Y) => (Date.parse(Y.createdAtIso) || 0) >= z) ?? Z[0];
      X && (de.add(P.messageId), fe.add(X.messageId), this.markTerminalHistoryPaired(C, X.messageId), $ && E.add(X.messageId), D.push({
        fromId: P.messageId,
        fromTurnId: P.turnTrace?.turnId,
        toId: X.messageId,
        toTurnId: X.turnTrace?.turnId,
        fromBatchKey: ct(P),
        toBatchKey: ct(X)
      }));
    }
    this.recordConvergedLinks(C, D);
    const J = de.size > 0 ? v.messages.filter((P) => !de.has(P.messageId)) : v.messages, Ee = new Map(J.map((P) => [P.messageId, P])), Ne = new Set(J.map(({ messageId: P }) => P)), _e = new Set(J.map(B)), Xe = new Set(J.map(b)), Ke = new Set(J.map(R)), ze = new Set(
      J.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        if (!!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(C, P, u)) && !P.readOnlySideChat) return [];
        const z = [b(P)];
        return P.readOnlySideChat && z.push(R(P)), z;
      })
    ), ke = /* @__PURE__ */ new Map(), us = m.filter((P) => {
      if (Ce.has(P.messageId)) return !1;
      const $ = Ee.get(P.messageId);
      if ($)
        return ($.turnTrace?.state !== P.turnTrace?.state || $.content !== P.content || $.orcaChatId !== P.orcaChatId) && ke.set(P.messageId, P), !1;
      const z = B(P), Z = b(P), X = R(P), Y = !!this.getMessageActionPayload(C, P, u), he = fe.has(P.messageId);
      return Ne.has(P.messageId) || z && _e.has(z) || !he && (z ? ze.has(Z) || !Y && ze.has(X) : Xe.has(Z) || P.readOnlySideChat && Ke.has(X)) ? !1 : (Ne.add(P.messageId), _e.add(z), Xe.add(Z), Ke.add(X), (!z || P.readOnlySideChat) && (ze.add(Z), P.readOnlySideChat && ze.add(X)), !0);
    });
    for (const P of [...us, ...ke.values()])
      this.recordMessageActionPayload(
        C,
        P.messageId,
        this.getMessageActionPayload(C, P, u)
      );
    if (us.length || ke.size > 0 || de.size > 0 || Re.length > 0) {
      const P = this.allocateNextRevision(), $ = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((z) => {
        if (z.id !== C) return z;
        const Z = z.collaborationRoom ?? bt(
          At(z.defaultResponderBotId),
          [],
          z.defaultResponderBotId
        ), X = de.size > 0 ? Z.messages.filter((ge) => !de.has(ge.messageId)) : Z.messages, he = [...ke.size > 0 ? X.map((ge) => ke.get(ge.messageId) ?? ge) : X, ...us].map((ge) => ({
          message: ge,
          timestamp: Date.parse(ge.createdAtIso) || 0
        }));
        he.sort((ge, te) => ge.timestamp - te.timestamp);
        const ee = Re.length > 0 ? [.../* @__PURE__ */ new Set([...Z.executedActionBatchKeys ?? [], ...Re])] : Z.executedActionBatchKeys;
        return {
          ...z,
          revision: P,
          updatedAt: $,
          collaborationRoom: {
            ...Z,
            ...ee ? { executedActionBatchKeys: ee } : {},
            messages: he.map(({ message: ge }) => ge)
          }
        };
      }), Re.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = P, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const ws = () => this.isCurrentProject(C, x) && (s.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: $, readOnlySideChat: z } of m) {
      if (!ws()) break;
      if (z || $?.turnId?.startsWith("side_") || !lt($?.actionExecution)) continue;
      const X = this.getCollaborationRoom().messages.find((Be) => Be.messageId === P);
      if (!X) continue;
      const Y = X.turnTrace?.actionExecution;
      if (!lt(Y) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(C, Y?.batchKey ?? "", ct(X)),
        X
      )) continue;
      const he = !!Y?.pendingActions?.some(({ type: Be }) => Be === "import_local_media"), ee = P.startsWith("msg_orca_history_") || !!$?.turnId?.startsWith("msg_orca_history_"), ge = fe.has(P) || !!this.pairedTerminalHistoryIds.get(C)?.has(P), te = ee && !ge;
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
    !n && rt(e) && !i.collaborationRoom?.messages.some((L) => L.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const r = !!(n && n.messageId !== e.messageId), d = rs(e.turnTrace.turnId, e.messageId), c = n ? ct(n) : void 0;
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
    const { displayText: m, actions: h, warnings: C } = eo(e.content), x = h.length === 0 && C.length === 0 ? on(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap((L) => L.clips.map((l) => l.mediaRef.uri))
    }) : h, v = io(x);
    if (!x.length && !C.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const b = r && c ? c : d, R = i.permissionMode === "plan_only", B = R ? x : x.filter((L) => L.type === "propose_ai_generation"), k = {
      batchKey: b,
      appliedCount: 0,
      skippedCount: C.length,
      proposalCount: B.length,
      summaryZh: B.length ? "待确认提案" : "未应用时间轴动作",
      status: B.length ? "proposed" : "skipped",
      warnings: C,
      pendingActions: B
    }, _ = r && n ? n : e, N = _.turnTrace ?? e.turnTrace, G = {
      ..._,
      content: m || (r ? _.content : "已收到时间轴动作。"),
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
        actionExecution: k
      }
    };
    return this.recordMessageActionPayload(i.id, G.messageId, v), r && this.recordMessageActionPayload(i.id, e.messageId, v), !R || o ? this.applyChatActions(G, k, x, s, o, R) : (this.commitChatActions(i, G, k), !0);
  }
  async adoptChatActions(e, s, o) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((d) => d.messageId === e), r = n?.turnTrace?.actionExecution;
    n && r?.pendingActions && lt(r) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, s, o);
  }
  async applySinglePendingMedia(e, s, o, i, n, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((ne) => ne.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((ne) => ne.requestId === s);
    if (!u || !m || !h) return { succeeded: !1 };
    const { filePath: C, targetTrack: x, startFrame: v, startSec: b, title: R, replaceTrack: B, parentDir: k } = h, _ = {
      type: "import_local_media",
      filePath: C,
      targetTrack: x,
      startFrame: v,
      startSec: b,
      title: R,
      ...B !== void 0 ? { replaceTrack: B } : {}
    }, N = async (ne, we) => {
      const Re = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Re.collaborationRoom?.messages.find((ke) => ke.messageId === e) ?? u, E = D.turnTrace?.actionExecution ?? m, J = we ? await Fi([_], n, E.batchKey) : void 0;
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
    }, G = Vu(c, h);
    if (G) return await N(G);
    const L = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!L.ok) return await N(L.error, L.refresh);
    const l = this.getAuthoritativeProject(), Q = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((ne) => ne.messageId === e) ?? u, j = Q.turnTrace?.actionExecution ?? m;
    if (!j.pendingMediaAuthorizations?.some((ne) => ne.requestId === s))
      return { succeeded: !1 };
    const H = cn(l, [{ action: _, media: L.media }], s), K = yt(H.project);
    if (!H.appliedCount || !K.valid)
      return await N(H.warnings[0] ?? K.issues[0]?.message ?? "无法插入目标轨道。");
    const de = (j.pendingMediaAuthorizations ?? []).filter((ne) => ne.requestId !== s), fe = (j.pendingActions?.length ?? 0) + de.length;
    let Ce;
    return this.commitChatActions(H.project, Q, {
      ...j,
      pendingMediaAuthorizations: de,
      proposalCount: fe,
      appliedCount: j.appliedCount + H.appliedCount,
      summaryZh: H.summaryZh,
      status: "applied"
    }, () => {
      const ne = i({ requestId: s, authorizeDirectory: o });
      return ne.ok ? !0 : (Ce = ne, !1);
    }), Ce ? await N(Ce.error, Ce.refresh) : { succeeded: !0, parentDir: k };
  }
  async confirmChatMedia(e, s, o, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((v) => v.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((v) => v.requestId === s);
    if (!i || !r || !u || !m || !h) return;
    const C = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(C)) return;
    const x = () => this.isCurrentChatSession(d.id, c);
    try {
      const v = await this.applySinglePendingMedia(e, s, o, i, n, r, x);
      if (!v.succeeded || !o || !v.parentDir || !x()) return;
      const R = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], B = (N) => {
        const G = N.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return G.length > 1 ? G.replace(/\/+$/, "") : G;
      }, k = B(v.parentDir), _ = R.filter((N) => N.requestId !== s && B(N.parentDir) === k).map((N) => N.requestId);
      for (const N of _) {
        if (!x()) break;
        const G = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(G, N, !1, i, n, r, x);
      }
    } finally {
      this.releaseBatchLocks(C);
    }
  }
  async confirmAllChatMedia(e, s, o, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((b) => b.messageId === e), m = u?.turnTrace?.actionExecution;
    if (!u || !m) return;
    const h = (m.pendingMediaAuthorizations?.length ?? 0) > 0, C = lt(m);
    if (!h && !C || h && (!o || !n)) return;
    const x = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(x)) return;
    const v = () => this.isCurrentChatSession(d.id, c);
    try {
      const b = (m.pendingMediaAuthorizations ?? []).map((k) => k.requestId);
      for (const k of b) {
        if (!v()) break;
        const _ = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(_, k, s, o, i, n, v);
      }
      if (!v()) return;
      const R = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId), B = R?.turnTrace?.actionExecution;
      R && B && B.pendingActions && lt(B) && await this.applyChatActionsUnlocked(R, B, B.pendingActions, r, i, !1, v);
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
      rs(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      i ? ct(i) : void 0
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
      rs(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? ct(i) : void 0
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
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: m, pending: h, warnings: C } = await Fi(o, n, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: v, warnings: b } = r ? { edits: [], warnings: [] } : await Ku(m, i);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const R = this.resolvePostAwaitChatActionTarget(e, s);
    if (R.settled) return !0;
    const { current: B, canonical: k } = R;
    if (!k && this.convergedMessageTargets.get(B.id)?.has(e.messageId))
      return !0;
    const _ = !!(k && k.messageId !== e.messageId), N = k?.turnTrace?.actionExecution ?? s, G = k ? _ ? {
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
        actionExecution: N
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: N
      } : void 0
    } : {
      ...k,
      ...e,
      turnTrace: e.turnTrace ? {
        ...k.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: k.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : k.turnTrace
    } : e, L = cn(B, v, N.batchKey), l = r ? m : m.filter((K) => K.type === "propose_ai_generation"), Q = [...N.pendingMediaAuthorizations ?? [], ...h], j = l.length + Q.length, H = N.appliedCount + L.appliedCount;
    return this.commitChatActions(L.project, G, {
      ...N,
      appliedCount: H,
      proposalCount: j,
      pendingActions: l,
      pendingMediaAuthorizations: Q,
      skippedCount: N.skippedCount + C.length + b.length + L.skippedCount,
      warnings: [...N.warnings ?? [], ...C, ...b, ...L.warnings],
      summaryZh: L.appliedCount ? L.summaryZh : H ? N.summaryZh : j ? "待确认提案" : "未应用时间轴动作",
      status: H ? "applied" : j ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, o, i) {
    const n = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const b = yt(e);
      b.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...b.issues.map(({ code: R, message: B }) => `${R}: ${B}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !lt(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      rs(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [o.batchKey], h = (b, R) => {
      if (b.id !== e.id) return b;
      const B = b.collaborationRoom ?? { ...r, messages: [] }, k = { ...s, turnTrace: { ...s.turnTrace, actionExecution: R } };
      return {
        ...b,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...B,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...B.executedActionBatchKeys ?? [], ...m])],
          messages: B.messages.some((_) => _.messageId === s.messageId) ? B.messages.map((_) => _.messageId === s.messageId ? k : _) : [...B.messages, k]
        }
      };
    }, C = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, x = h(n, C), v = os.parse(h(e, o));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((b) => h(b, C)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => v }, x), this.publishedRevision = d, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, o.status === "applied") {
        const b = ns(n, v);
        b && this.choreographer.startChoreography(
          b,
          this.resolveChoreographyActor(n, v, {
            botId: s.senderId !== "bot" ? s.senderId : s.routedToBotIds[0],
            displayName: s.senderName
          }),
          !1
        );
      }
      this.syncChoreographerLiveState(v), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, s, o) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((v) => v.messageId === e);
    if (!n?.turnTrace) return;
    const r = /* @__PURE__ */ new Map();
    for (const v of n.turnTrace.intermediateMedia ?? [])
      v.authorized && v.playbackUrl && r.set(v.sourceUriOrPath, v);
    for (const v of n.turnTrace.activitySteps ?? [])
      for (const b of v.mediaItems ?? [])
        b.authorized && b.playbackUrl && !r.has(b.sourceUriOrPath) && r.set(b.sourceUriOrPath, b);
    const d = (v) => {
      if (v.authorized && v.playbackUrl) return v;
      const b = r.get(v.sourceUriOrPath);
      return b?.playbackUrl ? {
        ...v,
        authorized: !0,
        playbackUrl: b.playbackUrl,
        ...b.mimeType && !v.mimeType ? { mimeType: b.mimeType } : {},
        ...b.sizeBytes !== void 0 && v.sizeBytes === void 0 ? { sizeBytes: b.sizeBytes } : {}
      } : v;
    }, c = o?.trace ? {
      ...o.trace,
      ...o.trace.intermediateMedia ? { intermediateMedia: o.trace.intermediateMedia.map(d) } : {},
      ...o.trace.activitySteps ? {
        activitySteps: o.trace.activitySteps.map(
          (v) => v.mediaItems?.length ? { ...v, mediaItems: v.mediaItems.map(d) } : v
        )
      } : {}
    } : void 0, u = {
      ...n,
      content: o?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...c,
        state: s,
        ...s === "interrupted" && o?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!o?.trace?.activitySteps && s === "interrupted" && n.turnTrace.activitySteps?.length ? {
          activitySteps: n.turnTrace.activitySteps.map(
            (v) => v.state === "running" ? { ...v, state: "interrupted" } : v
          )
        } : {},
        toolCalls: o?.toolCalls ?? n.turnTrace.toolCalls.map(
          (v) => s === "interrupted" && v.status === "running" ? { ...v, status: "interrupted" } : v
        )
      }
    };
    if (u.content === n.content && JSON.stringify(u.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const m = vt.parse(u), h = this.allocateNextRevision(), C = (/* @__PURE__ */ new Date()).toISOString(), x = (v) => {
      const b = v.collaborationRoom;
      return v.id !== i.id || !b?.messages.some((R) => R.messageId === e) ? v : {
        ...v,
        revision: h,
        updatedAt: C,
        collaborationRoom: { ...b, messages: b.messages.map((R) => R.messageId === e ? m : R) }
      };
    };
    o?.recordHistory === !1 ? this.history.patchSnapshots(x) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: x }), this.publishedRevision = h, this.syncChoreographerLiveState(), this.emit();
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
    const r = i.messages, d = (e.turnTag ? [...r].reverse().find((m) => m.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (m) => m.senderType === "bot" && m.turnTrace?.state === "working" && (!e.botId || m.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], u = [...d.turnTrace.intermediateMedia ?? []];
    if (s) {
      const m = u.findIndex((h) => h.sourceUriOrPath === s.sourceUriOrPath);
      if (m >= 0 ? u[m] = { ...u[m], ...s } : u.push(s), e.phase === "media") {
        const h = `mcp_media_${e.eventId}`;
        c.some((C) => C.stepId === h) || c.push({
          stepId: h,
          kind: "media",
          label: s.caption || s.displayName,
          state: "info",
          mediaItems: [s],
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
  updateMessageIntermediateMedia(e, s) {
    const i = this.getAuthoritativeProject().collaborationRoom?.messages.find((c) => c.messageId === e);
    if (!i?.turnTrace) return;
    const n = i.turnTrace.intermediateMedia ?? [], r = n.some((c) => c.sourceUriOrPath === s.sourceUriOrPath) ? n.map(
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? { ...c, ...s } : c
    ) : [...n, s], d = i.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (u) => u.sourceUriOrPath === s.sourceUriOrPath ? { ...u, ...s } : u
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
      (b) => b.turnTrace?.needMeSnapshots?.some(
        (R) => (R.snapshotId ?? `${R.source}:${R.itemId ?? R.gateId ?? R.approvalId ?? R.sessionId ?? R.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((b) => b.senderType === "bot" && b.senderId === e.botId) : void 0) ?? [...c].reverse().find((b) => b.senderType === "bot");
    if (!u) {
      const b = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), R = vt.parse({
        messageId: `msg_needme_${ro(`${r}:${o}`).slice(0, 12)}_${b}`,
        senderType: "system",
        senderId: e.botId ?? "orca-orchestration",
        senderName: e.botName ?? (e.botId || "Orca 协作审批"),
        content: `已确认「${e.title || e.question}」：${s}`,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: "desktop-standalone",
        createdAtIso: o,
        turnTrace: {
          turnId: `needme_${b}`,
          state: "done",
          toolCalls: [],
          activitySteps: [d],
          needMeSnapshots: [n],
          completedAtMs: Date.parse(o) || Date.now()
        }
      }), B = this.allocateNextRevision(), k = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((_) => {
        if (_.id !== i.id) return _;
        const N = _.collaborationRoom ?? bt(
          At(_.defaultResponderBotId),
          [],
          _.defaultResponderBotId
        );
        return {
          ..._,
          revision: B,
          updatedAt: k,
          collaborationRoom: {
            ...N,
            messages: [...N.messages, R]
          }
        };
      }), this.publishedRevision = B, this.syncChoreographerLiveState(), this.emit();
      return;
    }
    const m = u.turnTrace ?? {
      turnId: u.messageId,
      state: "done"
    }, h = [...m.needMeSnapshots ?? []], C = h.findIndex(
      (b) => (b.snapshotId ?? `${b.source}:${b.itemId ?? b.gateId ?? b.approvalId ?? b.sessionId ?? b.question}`) === r
    );
    C >= 0 ? h[C] = n : h.push(n);
    const x = [...m.activitySteps ?? []], v = x.findIndex((b) => b.stepId === d.stepId);
    v >= 0 ? x[v] = d : x.push(d), this.updateCollaborationMessageTurnState(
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
  sanitizeProjectForSave(e, s = Date.now()) {
    const o = this.hasActivePendingTracker ? 6e4 : 9e5, i = new Set(this.teamLiveStatus.filter((r) => r.state === "idle").map((r) => r.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...i.size > 0 ? { idleBotIds: i } : {},
      nowMs: s,
      staleThresholdMs: o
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
    const o = e.collaborationRoom;
    if (!o?.messages.length) return null;
    const i = s.nowMs ?? Date.now(), n = s.staleThresholdMs ?? 15 * 6e4;
    let r = !1;
    const d = o.messages.map((c) => {
      const u = c.turnTrace;
      if (!u || u.state !== "working" || s.activePendingMessageIds.has(c.messageId)) return c;
      const m = !!s.idleBotIds?.has(c.senderId), h = u.orcaChatId ? s.activeWorkingChatIds?.has(u.orcaChatId) : !1, C = s.activeWorkingChatIds !== void 0 && !h, x = u.startedAtMs === void 0, v = u.startedAtMs !== void 0 && i - u.startedAtMs > n;
      if (!m && !C && !x && !v)
        return c;
      r = !0;
      const b = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !u.activitySteps?.length && u.toolCalls.length === 0, R = b || v ? u.startedAtMs ?? i : i, B = u.startedAtMs !== void 0 ? Math.max(u.startedAtMs, R) : R, k = {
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
      return vt.parse({
        ...c,
        content: b ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: k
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
      (c, u, m) => u !== o.messages[m] ? c + 1 : c,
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
    const o = s.length > 0 ? s : At(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = fn(e.content), n = co(i), r = n ? bt() : this.getCollaborationRoom(o), d = !n && r.roomMode === "local_builtin_studio", c = vd(r, o, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", h = `msg_u_${ro(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, C = vt.parse({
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
      const j = d ? yd : "消息未发送，请通过 Orca 对话连接发送。", H = {
        messageId: `${h}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: j,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: u
      };
      return this.appendCollaborationMessages([C, H], o), {
        ok: !0,
        statusCode: 200,
        userMessage: C,
        replyMessage: H,
        routedToBotIds: C.routedToBotIds,
        summaryZh: j
      };
    }
    const x = c.routedToBotIds[0], b = o.find((j) => j.botId === x)?.displayName ?? "分镜导演", R = Date.now();
    let B, k = "", _ = "ovs.timeline.inspect", N = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const j = this.runDemoCostApprovalScenario();
      _ = "ovs_plan_execution", N = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}`, k = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${j.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const j = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), H = c.slashCommand === "/grade" ? j || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? j || "副歌重拍再卡紧一点" : j || "优化当前片段节奏与画面表现", K = this.dispatchNaturalLanguageInstruction(H);
      B = K.patch?.patchId, _ = K.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", N = K.summaryZh, k = K.summaryZh;
    }
    const G = Math.max(4, Date.now() - R), L = `msg_b_${ro(`${h}:${x}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, Q = vt.parse({
      messageId: L,
      senderType: "bot",
      senderId: x,
      senderName: b,
      content: c.isOfflineBuiltin ? `本地预览：${k}` : k,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${L}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${b}」（默认负责人保持不变）${l > 0 ? `，读取 ${l} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${b}」生成本地预览供你确认${l > 0 ? `，已关联 ${l} 个本地文件` : ""}。` : `已路由至默认负责人「${b}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${L}`,
            toolName: _,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: l,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: G,
            status: "succeeded",
            outputSummary: N
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([C, Q], o), {
      ok: !0,
      statusCode: 200,
      userMessage: C,
      replyMessage: Q,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: k,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Ad(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return wd(e, this.getAuthoritativeProject());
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
function pn(y, e) {
  let s = !0, o = !1, i;
  const n = async () => {
    if (!(!s || o || document.hidden)) {
      window.clearTimeout(i), o = !0;
      try {
        await y(() => s);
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
async function Vi(y, e, s, o) {
  const i = e?.turnTrace?.actionExecution;
  e && i && lt(i) && y.getSnapshot().project.permissionMode !== "plan_only" && (await o?.(), await y.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function lp(y, e, s, o) {
  const i = Math.max(1, s), n = Math.max(1, Math.floor(o)), r = Math.max(0, Math.floor(y)) % n, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (r + d) % n;
}
const He = [];
function q(y) {
  const e = I.useRef(y);
  return e.current = y, I.useCallback((...s) => e.current(...s), []);
}
async function dp(y) {
  const { action: e, options: s, store: o, hostAdapter: i, boundProjectPath: n, bindProject: r } = y;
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
      statusMessage: cs(u.message ?? "", u.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: cs(c)
    };
  }
}
const ao = 10 * 6e4, up = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, hn = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Id,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Zi({
  store: y,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: o = "zh-CN",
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
  initialExistingGroups: v,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: R = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: k,
  initialVirtualGroupRelayStatus: _ = null,
  initialTheme: N = "dark",
  botClockNowMs: G
} = {}) {
  const L = I.useMemo(
    () => bd(s),
    [s]
  ), l = I.useMemo(
    () => y ?? new cp(),
    [y]
  ), Q = I.useRef(null), [j, H] = I.useState(
    () => l.getSnapshot()
  ), [K, de] = I.useState(o), [fe, Ce] = I.useState(N), [ne, we] = I.useState(
    r
  ), [Re, D] = I.useState(0), E = Ru(Q, {
    leftHubActive: L.embedBotChat,
    rightDrawerOpen: ne
  }), [J, Ee] = I.useState(
    d
  ), [Ne, _e] = I.useState(
    c
  ), [Xe, Ke] = I.useState(!1), [ze, ke] = I.useState(!1), [us, ws] = I.useState([]), [P, $] = I.useState(!1), [z, Z] = I.useState(null), [X, Y] = I.useState(!1), [he, ee] = I.useState(null), [ge, te] = I.useState(!1), V = I.useRef(0), re = I.useRef(0), [Be, Ye] = I.useState(!0), [et, dt] = I.useState(!1), [je, We] = I.useState(
    b
  ), [po, ho] = I.useState(
    m
  ), [va, Le] = I.useState(null), [ya, Ve] = I.useState("info"), [ba, Ct] = I.useState(null), [Ia, ps] = I.useState(() => /* @__PURE__ */ new Set()), mo = I.useRef(/* @__PURE__ */ new Set()), [fo, Sn] = I.useState(
    h
  ), [Ca, ka] = I.useState(C), [kt, go] = I.useState(x), [Pn, Tn] = I.useState(() => v ?? []), [Sa, Mn] = I.useState(!1), [Pa, Kt] = I.useState(!1), [vo, Ta] = I.useState(null), hs = I.useRef(0), ut = I.useRef(/* @__PURE__ */ new Set()), [Rn, Es] = I.useState(
    () => /* @__PURE__ */ new Set()
  ), yo = e?.onProviderNeedsMeCard;
  I.useEffect(() => {
    if (!yo) return;
    const t = yo((a) => {
      l.upsertPendingNeedsMeCard(a);
    });
    return () => {
      t?.();
    };
  }, [yo, l]);
  const bo = e?.onVaultBalanceUpdated;
  I.useEffect(() => {
    if (!bo) return;
    const t = bo((a) => {
      Ks((p) => {
        const g = p.find((S) => S.providerId === a.providerId);
        if (g?.lastBalance && Date.parse(g.lastBalance.checkedAtIso) > Date.parse(a.balance.checkedAtIso))
          return p;
        const f = a.record ?? (g ? { ...g, lastBalance: a.balance } : null);
        return f ? [...p.filter((S) => S.providerId !== a.providerId), f] : p;
      });
    });
    return () => {
      t?.();
    };
  }, [bo]);
  const Ma = I.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), Ra = I.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), Ns = (t) => {
    hs.current++, Ta(t);
  }, [xa, tt] = I.useState(null), [_a, pt] = I.useState("info"), [Ba, Io] = I.useState(!1), [Aa, Co] = I.useState(!1), [wa, st] = I.useState(null), [xn, ko] = I.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [_n, Bn] = I.useState(), zt = I.useRef(), [Ea, Na] = I.useState(
    null
  );
  I.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !t && a && typeof a.healthy == "boolean" && Na(a);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [ja, Oa] = I.useState(null), [So, An] = I.useState({}), [Da, $a] = I.useState([]), [Ae, La] = I.useState("local"), [Po, To] = I.useState([]), [Ua, wn] = I.useState(!1), [Mo, js] = I.useState([]), [Fa, En] = I.useState(!1), [ht, Ro] = I.useState(null), [wt, Vt] = I.useState(null), [ms, Zt] = I.useState(null), [Ha, Wt] = I.useState(!1), [Ga, Os] = I.useState([]), [Ka, Ds] = I.useState({}), [za, Nn] = I.useState(!1), [$s, Va] = I.useState(!1), [Za, xo] = I.useState(!1), [Wa, jn] = I.useState("soul"), [qa, On] = I.useState(null), [_o, Ls] = I.useState(_), ot = I.useRef(0), Dn = I.useRef(null), Se = I.useRef(/* @__PURE__ */ new Map()), Us = I.useRef(() => {
  });
  I.useEffect(() => {
    const t = Dn.current;
    t !== null && (t.projectId !== j.project.id || t.epoch !== j.projectChatEpoch || t.store !== l) && (ot.current += 1, Ls(null)), Dn.current = {
      projectId: j.project.id,
      epoch: j.projectChatEpoch,
      store: l
    };
    const a = Se.current;
    return () => {
      a.clear(), Se.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [j.project.id, j.projectChatEpoch, l]);
  const [Qa, Ja] = I.useState([]), [Ie, Fs] = I.useState(
    () => B && B.length > 0 ? B : At(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [Xa, $n] = I.useState(
    void 0
  ), [Bo, Ao] = I.useState(
    i
  ), [qt, Hs] = I.useState(
    n
  ), [Ya, er] = I.useState(null), [tr, Ln] = I.useState("otio"), [Et, sr] = I.useState(!1), [nt, qe] = I.useState(
    u
  ), [or, nr] = I.useState(50), [Nt, mt] = I.useState(null), [fs, jt] = I.useState(null), [Gs, Ue] = I.useState(!1), [wo, Un] = I.useState(!1), [ir, Ks] = I.useState([]), [Fn, Hn] = I.useState(!1), [Eo, No] = I.useState(!1), [gs, zs] = I.useState(() => ({
    scopeKey: "",
    items: He,
    truncated: !1,
    loading: !1,
    error: null
  })), jo = I.useRef(0), St = I.useRef(null), [ae, Pt] = I.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Me = I.useRef(ae);
  Me.current = ae;
  const Te = `${j.project.id}\0${ae ?? ""}`, ye = I.useRef(Te);
  ye.current = Te;
  const [Gn, it] = I.useState(() => ({ scopeKey: Te, urls: {} })), vs = Gn.scopeKey === Te ? Gn.urls : {}, ue = I.useRef(vs);
  ue.current = vs;
  const [Kn, Oo] = I.useState(() => ({ scopeKey: Te, statuses: {} })), ar = Kn.scopeKey === Te ? Kn.statuses : {}, Vs = I.useCallback((t) => {
    if (t.length === 0) return;
    const a = ye.current;
    ue.current = { ...ue.current, ...Object.fromEntries(t) }, it((p) => {
      const g = p.scopeKey === a ? p.urls : {};
      return {
        scopeKey: a,
        urls: { ...g, ...Object.fromEntries(t) }
      };
    });
  }, []), rr = I.useCallback(
    async (t, a) => {
      const p = ye.current, g = ue.current[t];
      g && is.evictByUrl(g);
      const f = (S) => {
        if (ye.current !== p) return;
        const T = ue.current[t];
        if (S) {
          if (T && T !== S && is.evictByUrl(T), T === S) return;
          ue.current = { ...ue.current, [t]: S }, it((M) => {
            if (ye.current !== p) return M;
            const O = M.scopeKey === p ? M.urls : {};
            return O[t] === S ? M : { scopeKey: p, urls: { ...O, [t]: S } };
          });
          return;
        }
        if (T && is.evictByUrl(T), !(t in ue.current)) return;
        const A = { ...ue.current };
        delete A[t], ue.current = A, it((M) => {
          if (ye.current !== p) return M;
          const O = M.scopeKey === p ? M.urls : {};
          if (!(t in O)) return M;
          const U = { ...O };
          return delete U[t], { scopeKey: p, urls: U };
        });
      };
      if (!e)
        return { uri: t, playbackUrl: null, cause: "unknown", message: "宿主适配器不可用" };
      try {
        if (e.resolveMediaPlaybackUrlDetail) {
          const S = await e.resolveMediaPlaybackUrlDetail(t, a);
          return ye.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (f(S.playbackUrl), S);
        }
        if (e.resolveMediaPlaybackUrl) {
          const S = await e.resolveMediaPlaybackUrl(t);
          return ye.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (f(S ?? null), S ? { uri: t, playbackUrl: S } : { uri: t, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: t, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (S) {
        f(null);
        const T = (S instanceof Error ? S.message : String(S ?? "")).toUpperCase(), A = T.includes("UNAUTHORIZED") || T.includes("SANDBOX_VIOLATION") || T.includes("INVALID_FILE_PATH") ? "unauthorized" : T.includes("ENOENT") ? "missing_file" : "unknown";
        return {
          uri: t,
          playbackUrl: null,
          cause: A,
          message: S instanceof Error ? S.message : String(S)
        };
      }
    },
    [e]
  ), [zn, Qe] = I.useState(), Qt = I.useRef(!1), Zs = I.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), a = [
      ...j.project.tracks,
      ...(j.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of a)
      for (const g of p.clips)
        for (const f of [g.mediaRef, ...g.takes.map((S) => S.mediaRef)])
          f.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(f.uri) && t.add(f.uri);
    return t;
  }, [j.project.tracks, j.project.timelines]), Do = I.useMemo(
    () => [...Zs].sort().join("\0"),
    [Zs]
  ), Ws = I.useRef(Zs);
  Ws.current = Zs, I.useEffect(() => {
    ue.current = {}, it(
      (t) => t.scopeKey === Te ? t : { scopeKey: Te, urls: {} }
    ), Oo(
      (t) => t.scopeKey === Te ? t : { scopeKey: Te, statuses: {} }
    );
  }, [Te]), I.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== ye.current || !Ws.current.has(t.originalUri)) return;
        const a = ye.current, p = ue.current[t.originalUri];
        p && p !== t.proxyUrl && is.evictByUrl(p), ue.current = { ...ue.current, [t.originalUri]: t.proxyUrl }, it((g) => {
          const f = g.scopeKey === a ? g.urls : {};
          return f[t.originalUri] === t.proxyUrl ? g : {
            scopeKey: a,
            urls: { ...f, [t.originalUri]: t.proxyUrl }
          };
        }), Oo((g) => {
          const f = g.scopeKey === a ? g.statuses : {};
          return f[t.originalUri] === "ready" ? g : {
            scopeKey: a,
            statuses: { ...f, [t.originalUri]: "ready" }
          };
        });
      });
  }, [e]), I.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((t) => {
        if (t.projectScope && t.projectScope !== ye.current || !Ws.current.has(t.originalUri)) return;
        const a = ye.current;
        if (Oo((p) => {
          const g = p.scopeKey === a ? p.statuses : {};
          return g[t.originalUri] === t.status ? p : {
            scopeKey: a,
            statuses: { ...g, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const p = ue.current[t.originalUri];
          p && p !== t.proxyUrl && is.evictByUrl(p), ue.current = { ...ue.current, [t.originalUri]: t.proxyUrl }, it((g) => {
            const f = g.scopeKey === a ? g.urls : {};
            return f[t.originalUri] === t.proxyUrl ? g : {
              scopeKey: a,
              urls: { ...f, [t.originalUri]: t.proxyUrl }
            };
          });
        }
      });
  }, [e]), I.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((t) => {
        if (t.projectScope && t.projectScope !== ye.current || (Xo.current(), !Ws.current.has(t.originalUri))) return;
        const a = ye.current, p = ue.current[t.originalUri];
        if (p && p !== t.playbackUrl && is.evictByUrl(p), t.playbackUrl) {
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
            const S = f.scopeKey === a ? f.urls : {};
            if (!(t.originalUri in S)) return f;
            const T = { ...S };
            return delete T[t.originalUri], { scopeKey: a, urls: T };
          });
        }
      });
  }, [e]), I.useEffect(() => {
    if (!e || !Do) return;
    const a = Do.split("\0").filter(Boolean).filter((S) => !ue.current[S]);
    if (a.length === 0) return;
    let p = !0;
    const g = Te, f = (S) => {
      !p || S.length === 0 || it((T) => {
        if (ye.current !== g) return T;
        const A = T.scopeKey === g ? T.urls : {};
        return {
          scopeKey: g,
          urls: { ...A, ...Object.fromEntries(S) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(a.slice(0, 200)).then((S) => {
        if (!p || !S) return;
        const T = Object.entries(S).filter(
          ([, A]) => typeof A == "string" && A.length > 0
        );
        f(T);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const S = e.resolveMediaPlaybackUrl;
      Promise.all(
        a.slice(0, 64).map(async (T) => {
          try {
            const A = await S(T);
            return A ? [T, A] : null;
          } catch {
            return null;
          }
        })
      ).then((T) => {
        const A = T.filter((M) => M !== null);
        f(A);
      });
    }
    return () => {
      p = !1;
    };
  }, [e, Do, Te]), I.useEffect(() => {
    if (qt) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      t && Un(a);
    }).catch(() => {
      t && Un(!1);
    }), () => {
      t = !1;
    };
  }, [e, qt]);
  const $o = I.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const a = await e.fetchVaultProviderBalance(t), p = a.lastBalance ?? a.balance;
      Ks((g) => {
        const f = g.find((T) => T.providerId === t), S = a.record ?? (f ? { ...f, lastBalance: p } : null);
        return S ? [...g.filter((T) => T.providerId !== t), S] : g;
      });
    },
    [e]
  ), [cr, Vn] = I.useState(!1), [lr, ie] = I.useState(null), [dr, le] = I.useState(null), [Oe, Ot] = I.useState(
    R
  ), [Zn, Tt] = I.useState(!1), [ur, pr] = I.useState(null), [Wn, Dt] = I.useState(null), [hr, Jt] = I.useState(!1), [mr, De] = I.useState(
    null
  );
  I.useEffect(() => (H(l.getSnapshot()), l.subscribe(() => {
    const t = l.getSnapshot();
    H(t);
    const a = t.project.orcaConnection?.boundProjectPath ?? null;
    a && (Me.current = a, Pt((p) => p === a ? p : a)), ye.current = `${t.project.id}\0${a ?? Me.current ?? ""}`;
  })), [l]), I.useEffect(() => {
    if (!e) return;
    let t = !0;
    const a = e.subscribeProjectSync((f) => {
      l.mergeExternalProjectDocument(f);
    }), p = e.subscribeProjectFileChanges?.((f) => {
      f.filePath && Pt(f.filePath), f.project ? (f.liveSession ? l.applyLiveProjectDocument(f.project) : l.mergeExternalProjectDocument(f.project), Dt(`已同步外部更新：${f.filePath.split(/[/\\]/).pop()}`), Xo.current()) : f.error && l.setOrcaConnection({
        liveSyncPhase: f.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: f.error
      }, !1);
    }), g = e.onThemeChange((f) => {
      Ce(f);
    });
    return e.discoverStudioBots && !B ? (Tt(!0), e.discoverStudioBots({ activeProjectPath: ae }).then((f) => {
      if (!t) return;
      zt.current = f.groupBindingSignature;
      const S = Array.isArray(f?.discoveredBots) ? f.discoveredBots : [];
      Ot(f), Fs(S), $n(f?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!f?.runtimeReachable,
        connectedBotNames: S.filter(Ri).map((T) => T.botId)
      }, !1), l.syncDiscoveredStudioBots(S);
    }).catch(() => {
      t && Ot(hn);
    }).finally(() => {
      t && Tt(!1);
    })) : e.probeOrcaHost && !R && (Tt(!0), e.probeOrcaHost().then((f) => {
      t && (Ot(f), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: f.runtimeReachable
      }, !1));
    }).catch(() => {
      t && Ot(hn);
    }).finally(() => {
      t && Tt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((f) => {
      t && (pr(f), f.boundProjectPath && (Me.current = f.boundProjectPath, Pt(f.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, a(), p?.(), g();
    };
  }, [e, l, R]), I.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && Oe?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      t && Array.isArray(a) && $a(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Oe?.runtimeReachable ? (wn(!0), e.listInstalledAgentEngines({ environmentId: Ae }).then((a) => {
      !t || !Array.isArray(a) || (To(a), a.length > 0 && Ro(
        (p) => p && a.some((g) => g.agentId === p) ? p : a.find((g) => g.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      t && To([]);
    }).finally(() => {
      t && wn(!1);
    })) : Oe?.runtimeReachable || (To([]), js([])), () => {
      t = !1;
    };
  }, [e, Oe?.runtimeReachable, Ae]), I.useEffect(() => {
    if (!e?.listAgentEngineModels || !Oe?.runtimeReachable || !ht) {
      js([]);
      return;
    }
    let t = !0;
    return En(!0), e.listAgentEngineModels({
      environmentId: Ae,
      agentId: ht
    }).then((a) => {
      if (!t || !Array.isArray(a)) return;
      js(a);
      const p = a.find((g) => g.modelId === wt) ?? a.find((g) => g.isDefault) ?? a[0];
      p ? (Vt(p.modelId), Zt(
        (g) => g && p.efforts.includes(g) ? g : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (Vt(null), Zt(null));
    }).catch(() => {
      t && js([]);
    }).finally(() => {
      t && En(!1);
    }), () => {
      t = !1;
    };
  }, [e, Oe?.runtimeReachable, Ae, ht]), I.useEffect(() => {
    if (typeof window > "u") return;
    const t = (a) => {
      const p = a.target, g = !!(p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable));
      if ((a.metaKey || a.ctrlKey) && a.shiftKey && a.key.toLowerCase() === "l") {
        const f = !!p?.closest?.('[data-testid="resource-library-drawer"]');
        if (!g || f) {
          a.preventDefault(), No((S) => !S);
          return;
        }
      }
      g || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "o" ? (a.preventDefault(), yi()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? l.redo() : l.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), I.useEffect(() => {
    if (typeof window > "u" || E.expandedZone === "none") return;
    const t = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (T) => {
      if (!T || typeof HTMLElement > "u" || !(T instanceof HTMLElement)) return !1;
      const A = T.tagName;
      return A === "INPUT" || A === "TEXTAREA" || A === "SELECT" || T.isContentEditable ? !0 : !!T.closest?.('[contenteditable="true"]');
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
      for (const A of T) {
        if (A.querySelector(a))
          return !0;
        try {
          if (A.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, S = (T) => {
      T.key === "Escape" && (T.defaultPrevented || Bo || qt || po || fo || J || Ne || Xe || je || ze || Eo || p(T.target) || g(T.target) || typeof document < "u" && (p(document.activeElement) || g(document.activeElement)) || f() || (T.preventDefault(), E.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", S, !1), () => window.removeEventListener("keydown", S, !1);
  }, [
    E.expandedZone,
    E.restoreExpandedZone,
    Bo,
    qt,
    po,
    fo,
    J,
    Ne,
    Xe,
    je,
    ze,
    Eo
  ]);
  const qn = I.useRef(j.projectLoadEpoch);
  I.useEffect(() => {
    qn.current !== j.projectLoadEpoch && (qn.current = j.projectLoadEpoch, Ue(!1), Qe(void 0));
  }, [j.projectLoadEpoch]), I.useEffect(() => {
    if (!Gs) return;
    const t = Math.max(1, j.project.settings.fps), a = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), g = p();
    let f = a, S = 0, T = !1;
    const A = () => {
      if (T) return;
      const M = Math.max(1, Ou(l.getSnapshot().project, 15)), O = lp(a, p() - g, t, M);
      O !== f && (f = O, l.scrubPlayhead(ce(O, t))), S = requestAnimationFrame(A);
    };
    return S = requestAnimationFrame(A), () => {
      T = !0, cancelAnimationFrame(S);
    };
  }, [Gs, j.project.settings.fps, j.project.activeTimelineId, l]);
  const { project: w } = j, Xt = w.costLedger?.length ?? 0, qs = I.useRef({
    projectId: w.id,
    count: Xt
  });
  I.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((a) => {
      t && Ks(
        (p) => a.records.map((g) => {
          const f = p.find((S) => S.providerId === g.providerId);
          return f?.lastBalance && f.maskedPreview === g.maskedPreview && (!g.lastBalance || Date.parse(f.lastBalance.checkedAtIso) > Date.parse(g.lastBalance.checkedAtIso)) ? { ...g, lastBalance: f.lastBalance } : g;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, qt]), I.useEffect(() => {
    const t = qs.current;
    if (t.projectId !== w.id) {
      qs.current = { projectId: w.id, count: Xt };
      return;
    }
    if (Xt <= t.count) {
      qs.current = { projectId: w.id, count: Xt };
      return;
    }
    const a = (w.costLedger ?? []).slice(t.count);
    qs.current = { projectId: w.id, count: Xt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && a.some(
      (p) => p.providerId === "fal" && (p.actualCostUsd ?? 0) > 0
    ) && $o("fal").catch(() => {
    });
  }, [
    w.id,
    w.costLedger,
    Xt,
    e,
    $o
  ]);
  const Mt = _s(w), Lo = Mt?.id === zn?.clipId ? Mt?.takes.find((t) => t.id === zn?.takeId) : void 0, fr = Mt && Lo ? { ...Mt, mediaRef: Lo.mediaRef } : Mt, Qn = w.nodeGraphs.find((t) => t.id === Mt?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, ys = w.pendingBotPatches ?? He, Uo = async (t) => {
    if (!(Fn || !e?.importMediaFiles)) {
      Hn(!0);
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
        Hn(!1);
      }
    }
  }, Jn = (t, a) => {
    const p = t.takeCandidates ?? [];
    l.addFalTakeCandidates(p, a), Vs(
      p.flatMap((g) => {
        const f = t.playbackUrls?.[g.id];
        return f ? [[g.mediaRef.uri, f]] : [];
      })
    );
  }, gr = async (t) => {
    if (!wo || !e?.falRunQueue || Qt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Qt.current = !0;
    try {
      const a = await e.falRunQueue(t);
      return a.ok && l.getSnapshot().project.id === t.projectId && (a.ledgerEntry && l.recordExternalGenerationCost(a.ledgerEntry), Jn(a, t.durationSec ?? 5)), a;
    } finally {
      Qt.current = !1;
    }
  }, vr = async () => {
    if (Qt.current) return;
    const a = l.getSnapshot().activeExecutionPlan?.steps.some((T) => T.enabledByUser && !T.cacheHit && T.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !wo || !a) {
      const T = await l.executeActivePlanDemo();
      T && ie(`离线演示 · ${T.messageZh}`);
      return;
    }
    const p = w.modelPoolConfig ?? mn, g = Rd(p.customFalEndpoints).filter((T) => T.modality === "video" && p.enabledModelIds.includes(T.modelId));
    Qt.current = !0;
    const f = [];
    let S = "";
    try {
      ie("正在生成真实候选镜头…");
      const T = await l.executeActivePlanWithFal(async (A, M) => {
        const O = g.find((W) => W.modelId === A.providerId) ?? g.find((W) => W.category === "text-to-video");
        if (!O)
          return S = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: S } };
        const U = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), F = M?.params, se = await e.falRunQueue({
          projectId: w.id,
          clipId: A.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || A.labelZh,
          endpointIds: [O.modelId],
          durationSec: U,
          resolution: "480p",
          confirmedMaxCostUsd: A.estimatedCostUsd,
          startImageUrl: typeof F?.startImageUrl == "string" ? F.startImageUrl : void 0,
          videoUrl: typeof F?.videoUrl == "string" ? F.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return se.ok ? f.push({ result: se, durationSec: U }) : S = se.messageZh, {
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
      for (const A of f) Jn(A.result, A.durationSec);
      ie(S || T?.messageZh || "生成任务未完成。");
    } catch (T) {
      le(T instanceof Error ? T.message : "无法执行生成计划。");
    } finally {
      Qt.current = !1;
    }
  }, $t = w.pendingNeedsMeCards ?? He, Xn = w.conflictSessions ?? He, Yn = w.conflictAuditLog ?? He, yr = w.rolledBackAuditIds ?? He, br = I.useMemo(
    () => j.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [j.botProposals]
  ), bs = I.useMemo(
    () => xu(
      w.botPresence,
      j.ephemeralBotPresence
    ),
    [w.botPresence, j.ephemeralBotPresence]
  ), Ir = w.botActions ?? He;
  I.useEffect(() => (Et ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Et]);
  const [Cr, ei] = I.useState(
    () => G ?? Date.now()
  ), Fo = G ?? Cr;
  I.useEffect(() => {
    if (G !== void 0 || Et || bs.length === 0) return;
    ei(Date.now());
    const t = setInterval(() => {
      ei(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [G, Et, bs]);
  const kr = bs.filter(
    (t) => _u(t, Fo)
  ).length, Ho = fs?.patch ?? (Nt ? ys.find((t) => t.patchId === Nt) : ys.find((t) => !!t.gradeParams)) ?? null;
  I.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of $t)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, $t]);
  const Go = I.useMemo(() => {
    const t = w.collaborationRoom ?? bt(
      Ie,
      k ?? [],
      w.defaultResponderBotId
    );
    return t.messages.length === 0 && k && k.length > 0 ? { ...t, messages: [...k] } : t;
  }, [
    w.collaborationRoom,
    w.defaultResponderBotId,
    Ie,
    k
  ]), $e = Go.defaultResponderBotId ?? w.defaultResponderBotId ?? Ie.find((t) => t.isDefaultLead)?.botId ?? Ie[0]?.botId ?? null, Sr = Ie.find((t) => t.botId === $e) ?? null, Pe = I.useMemo(
    () => Ie.filter(Ri),
    [Ie]
  ), ft = $e ?? Pe[0]?.botId ?? null, Yt = ft ? Ka[ft] ?? null : null;
  I.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, a = w.id;
    return Bn(void 0), pn(async (p) => {
      const g = l.getSnapshot().projectLoadEpoch, f = zt.current, S = hs.current, T = await t({ projectId: a }), A = () => p() && l.isCurrentProject(a, g) && S === hs.current;
      if (A() && !T.stale && !T.error && f === zt.current) {
        zt.current = T.bindingSignature, Bn(T.groupTitle);
        const M = Se.current, O = /* @__PURE__ */ new Map();
        for (const [F, se] of M)
          l.getCollaborationRoom().messages.some((W) => W.messageId === F && W.turnTrace?.state === "working") && O.set(F, se);
        if (l.setActivePendingMessageIds(new Set(Se.current.keys())), await l.mergeOrcaGroupHistory(T.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => A() && T.bindingSignature === zt.current
        }), !A()) return;
        const U = l.getCollaborationRoom().messages;
        for (const [F, se] of O)
          if (!U.some((W) => W.messageId === F && W.turnTrace?.state === "working")) {
            const W = l.findConvergedCollaborationMessage(F, se.target.turnTag) ?? U.find((be) => be.messageId === F);
            if (await Vi(l, W, e, ss), !A()) return;
            M.delete(F);
          }
        l.setActivePendingMessageIds(new Set(M.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(M.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, w.id, j.projectChatEpoch, vo]), I.useEffect(() => {
    const t = new Set(Se.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, j.project.id, j.projectLoadEpoch]);
  const Qs = Pe.length > 0;
  I.useEffect(() => {
    l.setTeamLiveStatus([]);
    const t = e?.getTeamLiveStatus;
    if (!(!t || !Qs))
      return pn(async (a) => {
        const p = l.getSnapshot().projectLoadEpoch, g = hs.current, f = await t({ projectId: w.id });
        if (a() && !f.stale && g === hs.current && l.isCurrentProject(w.id, p)) {
          l.setTeamLiveStatus(f.members);
          const S = new Set(f.members.filter((M) => M.state === "idle").map((M) => M.botId)), T = new Set(f.members.filter((M) => M.state === "working" && M.activeChatId).map((M) => M.activeChatId)), A = new Set(Se.current.keys());
          l.setActivePendingMessageIds(A), l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: A,
            idleBotIds: S,
            activeWorkingChatIds: T
          });
        }
      }, 2e3);
  }, [e, l, w.id, j.projectChatEpoch, Qs, vo]), I.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, a = Se.current;
    let p = !1, g = !1, f, S = 1 / 0;
    const T = () => !p && l.isCurrentChatSession(w.id, j.projectChatEpoch), A = async (U, F, se = !1, W) => {
      if (!T() || W !== void 0 && ot.current !== W)
        return;
      const { turnTag: be, botName: pe } = U.target, oe = F.status === "working";
      if (F.interimText?.trim() && (U.interimText = F.interimText), F.status === "failed") {
        if (!se && !up.test(F.error ?? "") && ++U.failures < 3) return;
        U.blocked = !0;
      } else
        U.failures = 0, oe && (U.expiresAt = Math.min(U.maxWallClockAt, Date.now() + ao));
      const Fe = F.activitySteps?.length ? F.activitySteps.map((me) => {
        if (me.kind !== "tool" || !me.detail) return me;
        const at = Oi(me.detail);
        return at ? { ...me, detail: at } : { ...me, detail: void 0 };
      }) : void 0, xe = Fe?.filter((me) => me.kind === "tool") ?? [], Ft = Fe?.map((me) => me.kind === "tool" && me.state === "running").lastIndexOf(!0) ?? -1, Al = F.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ft >= 0 ? `正在运行：${Fe?.[Ft]?.label}（第 ${Ft + 1} 步）` : `正在思考下一步…${Fe?.length ? `（已记录 ${Fe.length} 步）` : ""}`, xt = `msg_orca_${be}`, Ys = {
        recordHistory: !1,
        content: oe ? U.interimText : F.status === "done" ? F.replyText || `「${pe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [U.interimText, `无法获取「${pe}」的回复：${F.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Fe ? { activitySteps: Fe } : {},
          ...F.intermediateMedia?.length ? { intermediateMedia: F.intermediateMedia } : {},
          ...F.needMeSnapshots?.length ? { needMeSnapshots: F.needMeSnapshots } : {},
          thinkingSummary: oe ? Al : F.thinkingSummary,
          agentStatusDetail: F.agentStatusDetail ?? (oe ? "thinking" : F.status),
          completedAtMs: oe ? void 0 : Date.now()
        },
        toolCalls: F.toolCalls.length ? F.toolCalls.map((me, at) => {
          const { name: gt, state: Ps } = me, Ht = me, ki = xe[at]?.toolName === gt ? xe[at] : xe.find((Si) => Si.toolName === gt && !!Si.detail), Yo = Oi(
            Ht.argsPreview ?? Ht.args ?? Ht.input ?? Ht.detail ?? ki?.detail
          );
          return {
            callId: `${be}_${at}`,
            toolName: gt,
            argsPreview: Yo,
            outputSummary: Ps,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Ps) ? "failed" : /done|success|complete|finish/i.test(Ps) ? "succeeded" : oe ? "running" : "interrupted"
          };
        }) : void 0
      };
      if (F.status === "done") {
        const me = l.getCollaborationRoom().messages.find((Yo) => Yo.messageId === xt), at = me ? void 0 : l.findConvergedCollaborationMessage(xt, be), gt = me ?? at, Ps = at && !F.replyText?.trim() ? at.content : Ys.content ?? gt?.content, Ht = gt?.turnTrace ?? { turnId: be, state: "done", toolCalls: [] };
        (!gt || !!me && !me?.turnTrace || await l.receiveChatActionReply({
          ...gt,
          messageId: xt,
          content: Ps ?? gt.content,
          turnTrace: {
            ...Ht,
            ...Ys.trace,
            turnId: be,
            state: "done",
            toolCalls: Ys.toolCalls ?? Ht.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && T() && (W === void 0 || ot.current === W) && a.delete(xt);
      } else if (l.getCollaborationRoom().messages.some((me) => me.messageId === xt))
        l.updateCollaborationMessageTurnState(xt, oe ? "working" : "blocked", Ys);
      else {
        const me = l.findConvergedCollaborationMessage(xt, be);
        me && me.turnTrace?.state !== "working" && a.delete(xt);
      }
    }, M = (U) => {
      if (!T() || g || ![...a.values()].some((se) => !se.blocked)) return;
      const F = Date.now() + U;
      F >= S || (clearTimeout(f), S = F, f = setTimeout(() => {
        S = 1 / 0, O();
      }, U));
    }, O = async () => {
      if (!(g || !T())) {
        g = !0;
        try {
          const U = [...a.values()].filter((se) => se.blocked ? !1 : Date.now() < se.expiresAt ? !0 : (A(se, { ...se.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), F = (se) => a.has(`msg_orca_${se.turnTag}`);
          for (let se = 0; se < U.length && T(); se += 5) {
            const W = U.slice(se, se + 5).filter(({ target: oe }) => F(oe));
            if (!W.length) continue;
            const be = ot.current, pe = await t.call(e, { targets: W.map(({ target: oe }) => oe) }).catch((oe) => ({
              ok: !1,
              error: oe instanceof Error ? oe.message : String(oe)
            }));
            if (!T() || ot.current !== be) return;
            for (const oe of W) {
              if (!F(oe.target) || ot.current !== be) continue;
              const Fe = pe.ok ? pe.replies.find((xe) => xe.requestId === oe.target.requestId && xe.botId === oe.target.botId) : void 0;
              await A(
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
                const Ft = `msg_orca_${xe.turnTag}`;
                a.has(Ft) || (a.set(Ft, {
                  target: xe,
                  expiresAt: oe + ao,
                  maxWallClockAt: oe + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Fe.push({
                  messageId: Ft,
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
  const [Js, es] = I.useState([]), [Pr, Xs] = I.useState({}), Is = I.useRef(/* @__PURE__ */ new Map());
  I.useEffect(() => {
    es((t) => t.length === 0 ? t : []), Xs((t) => Object.keys(t).length === 0 ? t : {});
  }, [w.id, j.projectChatEpoch]), I.useEffect(() => {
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
        }).then((S) => {
          if (!t || !l.isCurrentChatSession(a, p)) return;
          const T = {
            mediaId: `media_${f.eventId}`,
            kind: S.kind,
            sourceUriOrPath: S.sourceUriOrPath,
            ...S.authorized && S.playbackUrl ? { playbackUrl: S.playbackUrl } : {},
            displayName: S.displayName,
            ...S.mimeType ? { mimeType: S.mimeType } : {},
            ...f.caption ? { caption: f.caption } : {},
            ...S.sizeBytes !== void 0 ? { sizeBytes: S.sizeBytes } : {},
            authorized: S.authorized,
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
  }, [e, l, ae, w.id, j.projectChatEpoch]), I.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    let a = !0;
    const p = w.id, g = j.projectChatEpoch, f = l.getCollaborationRoom().messages;
    for (const S of f) {
      const T = [
        ...S.turnTrace?.intermediateMedia ?? [],
        ...S.turnTrace?.activitySteps?.flatMap((A) => A.mediaItems ?? []) ?? []
      ];
      for (const A of T) {
        if (A.authorized && A.playbackUrl || A.sourceUriOrPath.startsWith("ovs-offline://") || A.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${p}\0${ae ?? ""}\0${S.messageId}\0${A.sourceUriOrPath}`, O = Is.current.get(M);
        if (!(O === "pending" || O === "denied")) {
          if (O && typeof O == "object") {
            l.updateMessageIntermediateMedia(S.messageId, {
              ...A,
              authorized: !0,
              playbackUrl: O.playbackUrl,
              mimeType: O.mimeType ?? A.mimeType,
              sizeBytes: O.sizeBytes ?? A.sizeBytes
            });
            continue;
          }
          Is.current.set(M, "pending"), t({
            mediaPathOrUri: A.sourceUriOrPath,
            displayName: A.displayName,
            caption: A.caption,
            kind: A.kind,
            projectFilePath: ae
          }).then((U) => {
            !a || !l.isCurrentChatSession(p, g) || (U.ok && U.authorized && U.playbackUrl ? (Is.current.set(M, {
              playbackUrl: U.playbackUrl,
              mimeType: U.mimeType,
              sizeBytes: U.sizeBytes
            }), l.updateMessageIntermediateMedia(S.messageId, {
              ...A,
              authorized: !0,
              playbackUrl: U.playbackUrl,
              mimeType: U.mimeType ?? A.mimeType,
              sizeBytes: U.sizeBytes ?? A.sizeBytes
            })) : Is.current.set(M, "denied"));
          }).catch(() => {
            !a || !l.isCurrentChatSession(p, g) || Is.current.set(M, "denied");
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
    j.project.collaborationRoom?.messages,
    ae,
    w.id,
    j.projectChatEpoch
  ]);
  const ti = I.useMemo(() => (j.project.collaborationRoom?.messages ?? []).some(
    (a) => a.turnTrace?.agentStatusDetail === "waiting_approval" || !!a.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : Js.some(
    (a) => a.status === "pending" && (a.source === "orca_gate" || a.source === "orca_permission")
  ), [j.project.collaborationRoom?.messages, Js]);
  I.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !Qs) {
      es((f) => f.length === 0 ? f : []);
      return;
    }
    const a = w.id, p = j.projectChatEpoch, g = Pe.map((f) => f.botId);
    return pn(async (f) => {
      const S = await t({
        environmentId: Ae,
        botIds: g,
        includeOrchestration: ti
      }).catch(() => ({ ok: !1, items: [] }));
      !f() || !l.isCurrentChatSession(a, p) || !S.ok || es((T) => T.length === 0 && S.items.length === 0 || T.length === S.items.length && T.every((A, M) => {
        const O = S.items[M];
        return A.snapshotId === O.snapshotId && A.source === O.source && A.itemId === O.itemId && A.version === O.version && A.gateId === O.gateId && A.status === O.status && A.question === O.question && A.context === O.context && A.selectedSummary === O.selectedSummary && (A.options?.length ?? 0) === (O.options?.length ?? 0);
      }) ? T : [...S.items]);
    }, 3500);
  }, [
    e,
    l,
    w.id,
    j.projectChatEpoch,
    Qs,
    Pe,
    Ae,
    ti
  ]);
  const Tr = I.useCallback(
    async (t, a, p) => {
      const g = w.id, f = j.projectChatEpoch, S = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, T = () => Xs((U) => {
        if (!U[S]) return U;
        const F = { ...U };
        return delete F[S], F;
      });
      if (t.source === "orca_bot_item" && t.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const U = await e.resolveOrcaBotItemNeedsYou({
          environmentId: t.environmentId ?? Ae,
          itemId: t.itemId,
          expectedVersion: t.version ?? 1,
          comment: a,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (!l.isCurrentChatSession(g, f)) return;
        if (U.ok) {
          T();
          const F = U.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, U.selectedSummary ?? a, F), es(
            (se) => se.filter((W) => W.itemId !== t.itemId)
          );
          return;
        }
        U.versionConflict && U.refreshedItem && es(
          (F) => F.map(
            (se) => se.itemId === t.itemId ? U.refreshedItem : se
          )
        ), Xs((F) => ({
          ...F,
          [S]: U.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const A = t.environmentId ?? Ae;
      let M = null;
      if (t.source === "orca_gate" && t.gateId)
        M = {
          kind: "decision_gate",
          environmentId: A,
          gateId: t.gateId,
          resolution: a
        };
      else if (t.source === "orca_permission" && t.dispatchId && t.approvalId) {
        const U = /拒绝|deny|reject|取消/i.test(a);
        M = {
          kind: "worker_permission",
          environmentId: A,
          dispatchId: t.dispatchId,
          approvalId: t.approvalId,
          decision: U ? "deny" : "approve",
          reason: a
        };
      } else t.source === "orca_waiting_reply" && t.sessionId && (M = {
        kind: "chat_waiting_reply",
        environmentId: A,
        sessionId: t.sessionId,
        replyText: a
      });
      if (!M) return;
      const O = await e.resolveRuntimeApproval(M);
      l.isCurrentChatSession(g, f) && (O.ok ? (T(), l.resolveNativeNeedMeInProject(t, a, (/* @__PURE__ */ new Date()).toISOString()), es(
        (U) => U.filter(
          (F) => (F.snapshotId ?? `${F.source}:${F.itemId ?? F.gateId ?? F.approvalId ?? F.sessionId ?? F.question}`) !== S
        )
      )) : Xs((U) => ({
        ...U,
        [S]: O.messageZh || O.error || "确认提交失败"
      })));
    },
    [e, Ae, l, w.id, j.projectChatEpoch]
  ), Mr = I.useCallback(
    async (t, a) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = w.id, g = j.projectChatEpoch, f = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: a.sourceUriOrPath,
        displayName: a.displayName,
        caption: a.caption,
        kind: a.kind,
        projectFilePath: ae
      });
      l.isCurrentChatSession(p, g) && (f.ok && f.authorized && f.playbackUrl ? l.updateMessageIntermediateMedia(t, {
        ...a,
        authorized: !0,
        playbackUrl: f.playbackUrl,
        mimeType: f.mimeType ?? a.mimeType,
        sizeBytes: f.sizeBytes ?? a.sizeBytes
      }) : le(f.error ?? "无法授权读取该本机媒体文件。"));
    },
    [e, l, ae]
  ), Rr = I.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith("ovs-offline://")) {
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
  ), xr = I.useMemo(
    () => Cd({
      roomMode: Pe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Oe?.runtimeReachable,
      linkedBotCount: Pe.length
    }),
    [Pe.length, Oe?.runtimeReachable]
  );
  I.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ae,
      activeProjectRevision: w.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: $e,
      linkedStudioBots: Pe.map((t) => t.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...$t.map((t) => t.decisionId),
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
    Pe,
    w.permissionMode,
    $t
  ]);
  const Lt = () => {
    if (e?.discoverStudioBots) {
      Tt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ae
      }).then((t) => {
        zt.current = t.groupBindingSignature;
        const a = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        Ot(t), Fs(a), $n(t?.probeDurationMs), l.syncDiscoveredStudioBots(a), Le(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Tt(!1);
      });
      return;
    }
    Zo();
  }, Ko = (t) => {
    t.mcpInstallStatuses && ps((a) => {
      const p = new Set(a);
      for (const g of t.mcpInstallStatuses)
        g.status === "failed" ? p.add(g.botId) : p.delete(g.botId);
      return p;
    });
  }, _r = async (t, a = "local") => {
    if (!mo.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        si(t, "bind", !0);
        return;
      }
      mo.current.add(t);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: a
        });
        ps((g) => {
          const f = new Set(g);
          return p.ok && p.hasVideoStudioMcp ? f.delete(t) : f.add(t), f;
        }), Ve(p.ok ? "success" : "error"), Le(p.messageZh), p.ok && Lt();
      } catch (p) {
        ps((g) => {
          const f = new Set(g);
          return f.add(t), f;
        }), Ve("error"), Le(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        mo.current.delete(t);
      }
    }
  }, si = (t, a, p) => {
    const f = Ie.find((T) => T.botId === t)?.displayName ?? t, S = a === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: f,
        projectPath: ae,
        action: a,
        attachVideoStudioMcp: S
      }).then((T) => {
        Ct(null), Ve(T.ok ? "success" : "error"), Le(T.messageZh), a === "bind" && S && ps((A) => {
          const M = new Set(A);
          return T.mcpAttached ? M.delete(t) : M.add(t), M;
        }), T.ok && Lt();
      }).catch((T) => {
        Ct(null), Ve("error"), Le(
          T instanceof Error && T.message ? T.message : "授权或绑定 Studio Bot 失败"
        ), a === "bind" && S && ps((A) => {
          const M = new Set(A);
          return M.add(t), M;
        });
      });
      return;
    }
    Fs(
      (T) => T.map((A) => {
        if (A.botId !== t) return A;
        const M = a === "bind", O = M && (A.signals.hasVideoStudioMcp || !!S);
        return {
          ...A,
          linkState: M ? O ? "linked_ready" : "needs_mcp_setup" : A.signals.hasVideoStudioMcp || A.signals.installedOvsSkills.length > 0 || A.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...A.signals,
            hasVideoStudioMcp: O,
            explicitProjectBinding: M
          }
        };
      })
    ), Ct(null), Ve("success"), Le(
      a === "bind" ? `已将「${f}」加入当前工程协作绑定。` : `已将「${f}」移出当前工程协作绑定。`
    );
  }, oi = () => {
    const t = Ie.filter(
      (S) => S.origin === "orca_real_bot"
    );
    if (t.length === 0) return [];
    const a = t.filter((S) => S.linkState !== "unrelated_hidden"), p = t.filter((S) => S.linkState === "unrelated_hidden"), g = (S) => ({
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
    }), f = [];
    return a.length > 0 && f.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: kt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(g)
    }), p.length > 0 && f.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: kt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(g)
    }), f;
  }, ni = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Mn(!0), st(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(kt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, a]) => {
        go(t), Tn(
          a.length > 0 ? a : oi()
        );
      }).catch((t) => {
        st(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Mn(!1);
      });
      return;
    }
    v || Tn(oi());
  }, zo = (t) => {
    ka(t), st(null), tt(null), Sn(!0), ni();
  }, Br = (t) => {
    if (st(null), e?.importOrcaGroupToProject) {
      Kt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: ae
      }).then((M) => {
        Ko(M), Ns(M), ko(M.groupName), pt("success"), tt(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && l.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), Lt();
      }).catch((M) => {
        st(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        Kt(!1);
      });
      return;
    }
    const a = Pn.find((M) => M.groupId === t.groupId), p = [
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
    const S = f.find((M) => M.botId === t.defaultResponderBotId) ?? f[0], T = t.groupName ?? a?.name ?? "Orca 协作群", A = f.map((M) => M.displayName);
    ko(T), S && l.setDefaultResponderBotId(S.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: f.map((M) => M.botId)
    }), Ns({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: kt,
      groupName: T,
      linkedBotIds: f.map((M) => M.botId),
      defaultResponderBotId: S?.botId ?? null,
      memberStatuses: f.map((M, O) => ({
        roleKey: `group-member-${O + 1}`,
        requestedName: M.displayName,
        displayName: M.displayName,
        botId: M.botId,
        state: M.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: M.botId === S?.botId,
        hasVideoStudioMcp: M.hasVideoStudioMcp
      })),
      ...kt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: xi(
          T,
          A,
          ae
        )
      } : {},
      messageZh: `已接入团队「${T}」（共 ${f.length} 位成员：${A.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    }), pt("success"), tt(
      `已接入团队「${T}」（共 ${f.length} 位成员：${A.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    );
  }, ii = async (t) => {
    Ko(t), Ns(t), go(t.modeUsed), ko(t.groupName);
    const a = t.linkedBotIds.length, p = t.memberStatuses.length > 0 && a === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || p) {
      Io(!1), pt("success"), tt(
        t.messageZh ?? `团队「${t.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Lt();
      return;
    }
    const g = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (g ? await Ut(g) : !1) ? (Io(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (pt("info"), tt(
      t.targetHintZh ?? t.messageZh ?? so
    )) : (pt("warning"), tt(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (pt("info"), tt(
      t.targetHintZh ?? t.messageZh ?? so
    ))) : (Io(!0), pt("warning"), tt(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Lt();
  }, Ar = (t) => {
    if (st(null), e?.provisionTeamFromTemplate) {
      Kt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: ae
      }).then((O) => ii(O)).catch((O) => {
        st(
          O instanceof Error ? O.message : "生成建队指令失败"
        );
      }).finally(() => {
        Kt(!1);
      });
      return;
    }
    const a = Pd(t.templateId);
    if (!a) return;
    const p = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? a.members.filter((O) => t.selectedRoleKeys.includes(O.roleKey)) : a.members, g = t.groupName?.trim() || a.defaultGroupName, f = p.map((O, U) => {
      const F = t.memberNameOverrides?.[O.roleKey]?.trim() || O.defaultName;
      return {
        roleKey: O.roleKey,
        requestedName: F,
        displayName: F,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: t.defaultLeadRoleKey ? O.roleKey === t.defaultLeadRoleKey : U === 0,
        hasVideoStudioMcp: !1
      };
    }), S = p.map((O, U) => ({
      name: t.memberNameOverrides?.[O.roleKey]?.trim() || O.defaultName,
      purpose: O.purposeOneLine,
      isDefaultLead: t.defaultLeadRoleKey ? O.roleKey === t.defaultLeadRoleKey : U === 0
    })), T = Td({
      groupName: g,
      members: S,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), A = S.map(
      (O) => Md({
        name: O.name,
        purpose: O.purpose,
        ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: T,
      targetHintZh: so,
      offerCommands: A,
      modeUsed: kt,
      groupName: g,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: f,
      ...kt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: xi(
          g,
          f.map((O) => O.displayName),
          ae
        )
      } : {},
      messageZh: so
    };
    ii(M);
  }, wr = (t) => {
    if (st(null), e?.refreshTemplateProvisioningStatus) {
      Kt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: ae
      }).then((a) => {
        Ko(a), Ns(a), go(a.modeUsed);
        const p = a.memberStatuses.filter(
          (g) => g.state === "ready_linked"
        ).length;
        pt(p > 0 ? "success" : "info"), tt(
          a.messageZh ?? `已刷新：当前已就绪 ${p} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && Lt();
      }).catch((a) => {
        st(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Kt(!1);
      });
      return;
    }
    pt("info"), tt(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Er = (t, a) => {
    const p = async (g) => {
      if (!g.ok) {
        Ct(g.botPromptText || null), Ve("error"), Le(g.messageZh);
        return;
      }
      if (g.cardPoppedInOrca === !0) {
        Co(!1), Ct(null), Ve("success"), Le(g.messageZh);
        return;
      }
      if (Ct(g.botPromptText), !await Ut(g.botPromptText)) {
        Co(!0), Ve("warning"), Le(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Co(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ve("warning"), Le(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ve("info"), Le(g.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: a }).then((g) => p(g)).catch((g) => {
        Ct(null), Ve("error"), Le(
          g instanceof Error ? g.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const g = kd({ name: t, purpose: a }), f = Sd(t);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: g,
        targetHintZh: f,
        messageZh: f
      });
    } catch (g) {
      Ct(null), Ve("error"), Le(
        g instanceof Error ? g.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, ai = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Pe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Pe.map((p) => p.botId)
    }), Fs(
      (p) => p.map((g) => ({ ...g, isDefaultLead: g.botId === t }))
    );
    const a = Ie.find((p) => p.botId === t);
    ie(
      `已将「${a?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Vo = async (t) => {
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
    return Oa(a), a;
  }, ri = (t, a) => {
    if (!$s || fn(t) || a && a.length > 0) return !1;
    const p = [
      ...Ie,
      ...At($e)
    ].flatMap(
      (g) => [g.botId, g.displayName, g.displayName.replace(/\s+/g, ""), g.alias, g.mentionHandle].filter((f) => !!f).map((f) => f.trim().replace(/^@/, "").toLowerCase())
    );
    return xd(t, p).length === 0;
  }, ci = K === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Cs = async (t, a) => {
    if (ri(a.content, a.explicitMentions)) {
      le(ci);
      return;
    }
    const p = Se.current, g = () => Se.current === p && l.isCurrentChatSession(w.id, j.projectChatEpoch);
    if (!g()) return;
    An(({ [t]: S, ...T }) => T);
    let f;
    try {
      const S = Date.now(), T = w.tracks.flatMap((O) => O.clips), A = a.rotateOnModelChange ?? Ha, M = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: s,
        requireOrca: !0,
        ...Ae && !a.environmentId ? { environmentId: Ae } : {},
        ...Yt && !A && !a.preferredSessionId && ft ? {
          preferredSessionId: Yt,
          preferredSessionBotId: ft
        } : {},
        ...ht && !a.agentId ? { agentId: ht } : {},
        ...wt && !a.modelId ? { modelId: wt } : {},
        ...ms && !a.effort ? { effort: ms } : {},
        ...A ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: T.length,
          durationSec: T.reduce((O, U) => Math.max(
            O,
            ds(U.timelineStart) + ds(U.sourceRange.duration)
          ), 0),
          defaultResponderBotId: $s ? void 0 : $e ?? void 0,
          liveProject: w
        }
      });
      if (!g()) return;
      if (A && M?.ok && Wt(!1), M?.dispatchedTargets?.length) {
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
            startedAtMs: S,
            orcaChatEnvironment: W.environment
          },
          createdAtIso: new Date(S).toISOString()
        })), Ie, !1);
        const U = l.getCollaborationRoom().messages, F = [];
        let se = !1;
        for (const W of M.dispatchedTargets) {
          const be = `msg_orca_${W.turnTag}`;
          if (U.some(
            (oe) => oe.messageId === be && oe.turnTrace?.state === "working"
          ))
            p.set(be, {
              target: W,
              expiresAt: O + ao,
              maxWallClockAt: O + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), se = !0;
          else {
            const oe = l.findConvergedCollaborationMessage(be, W.turnTag);
            oe && F.push(oe);
          }
        }
        se && (l.setActivePendingMessageIds(new Set(Se.current.keys())), Us.current(500));
        for (const W of F)
          if (await Vi(l, W, e, ss), !g()) return;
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
    } catch (S) {
      f = { error: S instanceof Error ? S.message : String(S), botIds: a.explicitMentions };
    }
    if (f && g()) {
      const S = f;
      An((T) => ({ ...T, [t]: S }));
    }
  }, Nr = async () => {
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
        ..._o?.activeChainId ? { rootUserMessageId: _o.activeChainId } : {}
      }).catch(() => {
      });
      a?.relayStatus && ot.current === t && l.isCurrentChatSession(w.id, j.projectChatEpoch) && Ls(a.relayStatus);
    }
    ie("已停止团队协作，后续接力已取消。");
  }, li = I.useRef(/* @__PURE__ */ new Set()), di = w.name && w.name.trim() && w.name.trim() !== "未命名工程" ? w.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ts = async (t) => {
    le(null);
    const a = fn(t.content);
    if (a === "/handoff-orca") {
      await Vo();
      return;
    }
    if (ri(t.content)) {
      le(ci);
      return;
    }
    const p = `${w.id}:${j.projectChatEpoch}`, g = w.tracks.every((A) => A.clips.length === 0), f = Go.messages.length > 0;
    let S = t.content;
    if (!co(a) && g && !f && !li.current.has(p) && (li.current.add(p), e?.manageAestheticSim))
      try {
        const A = await e.manageAestheticSim({
          action: "query",
          scopeTag: di,
          limit: 5
        });
        if (!l.isCurrentChatSession(w.id, j.projectChatEpoch))
          return;
        if (A.ok && A.rules.length > 0) {
          const M = zd(A.rules);
          M && !S.includes("[OVS-Aesthetic-SIM]") && (S = `${M}

${S}`);
        }
      } catch {
      }
    if (!co(a) && Pe.length > 0) {
      const A = `msg_u_${crypto.randomUUID()}`;
      l.appendCollaborationMessages([{
        messageId: A,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: t.content.trim() || "（已附加素材文件）",
        attachments: t.attachments ? [...t.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: s,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], Ie, !1), await Cs(A, { ...t, content: S });
      return;
    }
    const T = l.dispatchCollaborationRoomTurn(
      {
        content: t.content,
        attachments: t.attachments,
        sourceCarrier: s
      },
      At($e)
    );
    if (!T.ok) {
      le(T.messageZh);
      return;
    }
    co(a) && ie(T.summaryZh), T.linkedPatchId && mt(T.linkedPatchId);
  }, Zo = () => {
    if (!e?.probeOrcaHost) {
      Ot(hn);
      return;
    }
    Tt(!0), e.probeOrcaHost().then((t) => {
      Ot(t), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: t.runtimeReachable
      });
    }).finally(() => {
      Tt(!1);
    });
  }, ui = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && Zo();
    });
  }, Wo = async () => {
    const t = ae ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Se.current.keys()));
      const a = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        a,
        t
      );
      if (p.ok && p.filePath) {
        const g = p.filePath !== Me.current, f = g ? ++V.current : V.current;
        return g && (ee(null), te(!1)), Me.current = p.filePath, Pt(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Dt(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((S) => {
          f !== V.current || Me.current !== p.filePath || l.setGitHubBinding(S);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return t;
  }, jr = async () => {
    Jt(!0), De(null);
    try {
      const t = await Wo();
      if (!t)
        return De(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = t.split(/[/\\]/).pop() ?? t;
      return De(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return De(cs(t)), null;
    } finally {
      Jt(!1);
    }
  }, qo = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const a = ++V.current;
      Ue(!1), Qe(void 0), ee(null), te(!1), De(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), Me.current = t.filePath, Pt(t.filePath), Dt(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Se.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((p) => {
        a !== V.current || Me.current !== t.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, Or = () => {
    e?.listLocalProjects && ($(!0), e.listLocalProjects().then((t) => ws(t)).catch(() => {
    }).finally(() => $(!1)));
  }, Dr = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((a) => {
      if (!a) return;
      const p = ++V.current;
      Ue(!1), Qe(void 0), qe(!1), ee(null), te(!1), De(null), l.applyExternalProjectDocument(a.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), Me.current = a.filePath, Pt(a.filePath), Dt(`已打开：${a.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Se.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((g) => {
        p !== V.current || Me.current !== a.filePath || l.setGitHubBinding(g);
      }).catch(() => {
      });
    });
  }, pi = () => {
    e?.newProject && e.newProject().then((t) => {
      V.current += 1, Ue(!1), Qe(void 0), it({ scopeKey: ye.current, urls: {} }), qe(!1), ie(null), le(null), ee(null), te(!1), De(null), Me.current = t.orcaConnection?.boundProjectPath ?? null, Pt(t.orcaConnection?.boundProjectPath ?? null), Dt("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      Dt(t instanceof Error ? t.message : String(t));
    });
  }, $r = () => {
    !e?.importProjectAsTimelineDialog || et || (dt(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Ue(!1), Qe(void 0), l.importProjectAsTimeline(t.project) && ie(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      le(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      dt(!1);
    }));
  }, hi = () => {
    const t = l.getSnapshot().project, a = Rs(t), p = It(t);
    return a.find((g) => g.id === p)?.name ?? "主时间轴";
  }, ss = async () => {
    if (!Be || !e?.createGitCheckpoint) return;
    const t = Me.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const a = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(a, t, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${hi()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), Ne && ks();
      } catch {
      }
  }, ks = () => {
    const t = ++V.current, a = Me.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null, g = () => {
      const f = Me.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return t === V.current && f === p;
    };
    if (p && e?.inspectGitHubBinding && e.inspectGitHubBinding(p).then((f) => {
      g() && l.setGitHubBinding(f);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const f = ++re.current;
      Y(!0), e.listGitHubAccountRepos().then((S) => {
        f === re.current && Z(S);
      }).catch((S) => {
        if (f !== re.current) return;
        const T = S instanceof Error ? S.message : String(S ?? ""), A = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(T);
        Z({
          ok: !1,
          status: A ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: A ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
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
  }, Lr = (t) => {
    const a = Me.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null;
    !p || !e?.rollbackGitVersion || (Jt(!0), De(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: t }).then((g) => {
      g.ok && g.restoredProject ? (Ue(!1), Qe(void 0), l.applyExternalProjectDocument(g.restoredProject), g.binding && l.setGitHubBinding(g.binding), De(g.message), ks()) : (g.binding && l.setGitHubBinding(g.binding), De(cs(g.message, g.code)));
    }).catch((g) => {
      De(cs(g));
    }).finally(() => {
      Jt(!1);
    }));
  }, Qo = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Se.current.keys()));
    const a = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(a, ae, t).then((p) => {
      if (p.ok && p.filePath) {
        const g = Me.current ?? ae, f = p.filePath !== g;
        f && (V.current += 1, Me.current = p.filePath, ee(null), te(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), Pt(p.filePath), Dt(`已保存：${p.filePath.split(/[/\\]/).pop()}`), f && ks();
      }
    });
  }, Ur = (t) => {
    Vn(!0), le(null), l.runFourBotDemoPipeline({ templateId: t }).then((a) => {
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
      ), a.patchIds[0] && mt(a.patchIds[0]);
    }).finally(() => {
      Vn(!1);
    });
  }, Fr = (t, a) => {
    Jt(!0), De(null), dp({
      action: t,
      options: a,
      store: l,
      hostAdapter: e,
      boundProjectPath: ae,
      bindProject: Wo
    }).then((p) => {
      De(p.statusMessage), ks();
    }).catch((p) => {
      De(cs(p));
    }).finally(() => {
      Jt(!1);
    });
  }, mi = (t) => {
    le(null), ss().then(() => {
      const a = l.acceptBotPatch(t);
      if (!a.ok) {
        le(a.error ?? "采纳提案失败");
        return;
      }
      Nt === t && mt(null), ie("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, Ss = async (t, a, p) => {
    if (!ut.current.has(t.decisionId)) {
      if (le(null), t.providerBudgetRequest) {
        const g = t.providerBudgetRequest;
        if (a.actionType === "cancel") {
          const f = e?.rejectUniversalProviderBudget;
          ut.current.add(t.decisionId), Es(new Set(ut.current));
          try {
            f && await Promise.resolve(f({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            ut.current.delete(t.decisionId), Es(new Set(ut.current)), l.removePendingNeedsMeCard(t.decisionId), ie(
              K === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (a.actionType === "approve_plan" || a.actionType === "raise_cap") {
          const f = a.payload?.maxBudgetCeilingUsd, S = typeof f == "number" && Number.isFinite(f) && f > 0 ? f : g.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              K === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          ut.current.add(t.decisionId), Es(new Set(ut.current));
          try {
            const T = await e.approveUniversalProviderBudget({
              projectId: g.projectId,
              providerId: g.providerId,
              modelId: g.modelId,
              inputSha256: g.inputSha256,
              maxBudgetCeilingUsd: S,
              decisionId: t.decisionId
            });
            if (!T.ok) {
              le(T.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), ie(
              K === "zh-CN" ? `已授权 ${g.modelId} 单次上限 $${T.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${g.modelId} up to $${T.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const A = Pe.find((O) => O.botId === $e) ?? Pe[0], M = $s && A ? `@${A.displayName} ` : "";
            ts({
              content: `${M}已批准 ${g.modelId} 单次预算上限 $${T.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${T.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (T) {
            le(
              T instanceof Error ? T.message : K === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            ut.current.delete(t.decisionId), Es(new Set(ut.current));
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
        f.ok ? (jt(null), ie(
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
            await ss();
            const S = l.applyTimelineEditProposal(g, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            S.ok ? ie("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(S.messageZh);
          } else {
            await ss();
            const S = l.applyTimelineEditProposal(g, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            S.ok ? ie("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(S.messageZh);
          }
          return;
        }
        const f = l.getSnapshot().activeExecutionPlan;
        if (f && (!t.planId || f.planId === t.planId)) {
          const S = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, T = l.approveExecutionPlan({
            plan: f,
            action: a.actionType,
            ...p ? { stepOverrides: p } : {},
            ...S !== void 0 ? { raisedRunCostCapUsd: S } : {}
          });
          if (!T.ok) {
            le(T.messageZh);
            return;
          }
          if (T.cancelled) {
            ie(T.messageZh);
            return;
          }
          vr();
          return;
        }
        if (a.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), ie("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), ie("已按你的选择处理待决策项。");
      }
    }
  }, fi = (t, a) => {
    const p = a.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const f = t.options.find((S) => S.actionType === "downgrade_local");
      if (f) {
        Ss(t, f);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const f = t.options.find((S) => S.actionType === "cancel");
      if (f) {
        Ss(t, f);
        return;
      }
    }
    const g = t.options.find((f) => f.recommended) ?? t.options[0];
    g && (Ss(t, g), ie(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, gi = (t) => {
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
  }, Hr = async (t, a) => {
    let p = a?.overlayAssets;
    if (t === "local-render" && !p && e?.captureOverlayAssets) {
      const f = l.getSnapshot().project, S = l.exportProvider.createDefaultLocalRenderSpec(f, a?.localRender);
      p = await e.captureOverlayAssets(f, S, {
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
  }, Ut = async (t) => {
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
  }, Gr = I.useCallback((t) => l.renameProject(t), [l]), Kr = I.useCallback(() => {
    Ke(!1), We(!1), ke(!1), Ee((t) => !t);
  }, []), zr = I.useCallback(() => {
    Ke(!1), We(!1), ke(!1), _e((t) => !t);
  }, []), Vr = q(() => {
    Ee(!1), _e(!1), Ke(!1), We(!1), ke((t) => {
      const a = !t;
      return a && Or(), a;
    });
  }), vi = I.useCallback(() => qe((t) => !t), []), Zr = I.useCallback(() => {
    Ke(!1), ke(!1), We((t) => !t);
  }, []), Wr = I.useCallback(() => {
    Ln("otio"), Ao(!0);
  }, []), qr = I.useCallback(
    () => de((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Qr = I.useCallback(() => {
    Ee(!1), _e(!1), We(!1), ke(!1), Ke((t) => !t);
  }, []), Jr = I.useCallback((t) => l.canUndoChatActions(t), [l]), Xr = I.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), Yr = q((t) => {
    ss().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), ec = q((t, a, p) => {
    l.confirmChatMedia(
      t,
      a,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), tc = q((t, a) => {
    l.confirmAllChatMedia(
      t,
      a,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), sc = I.useCallback((t) => {
    La(t), Vt(null), Zt(null);
  }, []), oc = q((t) => {
    Ro(t), Vt(null), Zt(null), Yt && Wt(!0);
  }), nc = q((t, a) => {
    Vt(t), a && Zt(a), Yt && Wt(!0);
  }), ic = q((t) => {
    Zt(t), Yt && Wt(!0);
  }), ac = q(() => {
    const t = $e ?? Pe[0]?.botId;
    !t || !e?.listMemberSessions || (Nn(!0), e.listMemberSessions({ environmentId: Ae, memberId: t }).then((a) => Os(a)).catch(() => Os([])).finally(() => Nn(!1)));
  }), rc = q((t) => {
    ft && Ds((a) => ({
      ...a,
      [ft]: t
    })), Wt(!1);
  }), cc = q(() => {
    const t = ft;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Ae,
      memberId: t,
      ...ht ? { agentId: ht } : {},
      ...wt ? { modelId: wt } : {},
      ...ms ? { effort: ms } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((a) => {
      a.ok ? (Ds((p) => ({
        ...p,
        [t]: a.session.sessionId
      })), Os((p) => [a.session, ...p]), Wt(!1), ie(`已为成员开启新对话：${a.session.title}`)) : le(a.error);
    });
  }), lc = q((t, a) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Ae,
      sessionId: t,
      title: a
    }).then((p) => {
      p.ok && Os(
        (g) => g.map((f) => f.sessionId === t ? { ...f, title: p.title } : f)
      );
    });
  }), dc = I.useCallback((t) => Va(t), []), uc = q((t) => {
    ts({ ...t, deliveryMode: "steer_now" });
  }), pc = q(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const a = await e.resolveRuntimeApproval(t);
    return ie(a.messageZh), a;
  }), hc = q((t, a) => {
    const p = So[t.messageId], g = p && "error" in p ? p.botIds : void 0;
    if (a.kind === "cold_launch")
      Ds((f) => {
        const S = { ...f };
        for (const T of g ?? (ft ? [ft] : []))
          delete S[T];
        return S;
      }), Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: g,
        rotateOnModelChange: !0
      });
    else if (a.kind === "switch_fallback_model") {
      const f = Mo.find((T) => T.modelId !== wt) ?? Mo[0], S = Po.find((T) => T.agentId !== ht) ?? Po[0];
      f && Vt(f.modelId), S && Ro(S.agentId), Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: g,
        agentId: a.agentId ?? S?.agentId,
        modelId: a.modelId ?? f?.modelId,
        rotateOnModelChange: !0
      });
    } else
      Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: g
      });
  }), mc = q((t, a) => {
    On(t ?? $e ?? null), jn(a ?? "soul"), xo(!0);
  }), fc = q(ai), gc = I.useCallback(() => ho(!0), []), vc = q(() => zo("import-group")), yc = q(() => zo("create-template")), bc = q(Vo), Ic = I.useCallback(
    (t) => !!Se.current.get(t)?.blocked,
    []
  ), Cc = q((t) => {
    const a = Se.current.get(t);
    if (!a?.blocked) return;
    a.blocked = !1, a.failures = 0;
    const p = Date.now();
    a.expiresAt = p + ao, a.maxWallClockAt = Math.max(a.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Us.current(0);
  }), kc = q((t) => {
    const a = So[t.messageId];
    a && "error" in a && Cs(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: a.botIds
    });
  }), Sc = q(ts), Pc = I.useCallback((t) => {
    const a = Se.current.delete(t);
    l.setActivePendingMessageIds(new Set(Se.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), ie(
      a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), Tc = I.useCallback((t) => {
    Ja((a) => [...a, t]), ie(`已加入追问队列：${t}`);
  }, []), Mc = q(Ur), Rc = q((t) => {
    ts({ content: t });
  }), xc = q(
    async ({ videoPath: t, contactSheetPngPath: a }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...a ? { outputPngPath: a } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), _c = q(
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
      }), !a.ok) || await ts({
        content: `[品味纠偏] ${t.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), a;
    }
  ), Bc = I.useCallback(() => {
    Ln("local-render"), Ao(!0);
  }, []), Ac = q(
    (t) => {
      const a = t.timecode ?? t.timecodeRange;
      ts({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${a}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), wc = q(mi), Ec = I.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), Nc = q((t) => {
    l.rejectBotPatch(t), Nt === t && mt(null);
  }), jc = q((t) => {
    jt(null), nt && Nt === t ? qe(!1) : (mt(t), qe(!0));
  }), Oc = I.useCallback((t, a) => {
    l.promoteTake(t, a);
  }, [l]), Dc = q((t) => {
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
  }), $c = q((t, a) => {
    const p = w.budgetGuard?.cycleCostCapUsd ?? 20, g = Math.max(p, a);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: a,
      cycleCostCapUsd: g
    }), ie(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${g.toFixed(2)}。`
    );
  }), Lc = I.useCallback(() => {
    le(null);
    const t = l.runDemoCostApprovalScenario();
    ie(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), Uc = I.useCallback(() => {
    le(null);
    const t = l.runDemoMultiBotConflictScenario();
    ie(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), Fc = I.useCallback(() => {
    le(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && ie(t.messageZh);
    });
  }, [l]), Hc = q(Ss), Gc = q(fi), Kc = q((t, a) => {
    nt && fs?.candidateId === t ? (qe(!1), jt(null)) : (mt(null), jt({ candidateId: t, patch: a }), qe(!0));
  }), zc = I.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), Vc = q(gi), Zc = I.useCallback(() => Hs(!0), []), Wc = q(() => {
    Nr();
  }), qc = I.useCallback(() => {
    le(null);
    const t = l.previewShotModelRouting(!0);
    er(t);
    const a = t.filter(
      (g) => g.chosenChannel === "local_motion_graphic_ae"
    ).length, p = t.reduce(
      (g, f) => g + f.estimatedCostUsd,
      0
    );
    ie(
      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${t.length - a} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${t.some((g) => g.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), Qc = q((t) => {
    Uo(t);
  }), yi = q(qo), Jc = I.useCallback(() => {
    E.restoreExpandedZone(), we(!0), D((t) => t + 1);
  }, [E.restoreExpandedZone]), Xc = I.useCallback(() => Ue((t) => !t), []), bi = I.useCallback(() => l.undo(), [l]), Ii = I.useCallback(() => l.redo(), [l]), Yc = I.useCallback(() => {
    sr((t) => {
      const a = !t;
      return a && l.flushBotChoreography(), a;
    });
  }, [l]), el = I.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), tl = q(() => {
    Uo();
  }), sl = I.useCallback((t) => l.selectClip(t), [l]), ol = I.useCallback((t) => l.scrubPlayhead(t), [l]), nl = I.useCallback((t) => l.splitClipAtPlayhead(t), [l]), il = I.useCallback((t, a) => l.splitClipAtFrame(t, a), [l]), al = I.useCallback(
    (t, a, p) => l.moveClip(t, a, p),
    [l]
  ), rl = I.useCallback(
    (t, a, p) => l.trimClip(t, a, p),
    [l]
  ), cl = I.useCallback((t) => l.rippleDeleteClip(t), [l]), ll = I.useCallback((t) => l.closeTrackGaps(t), [l]), dl = I.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), ul = I.useCallback((t) => l.toggleTrackSolo(t), [l]), pl = I.useCallback((t) => l.toggleTrackMute(t), [l]), hl = I.useCallback((t) => l.toggleTrackLock(t), [l]), ml = I.useCallback(() => {
    l.addVideoTrack();
  }, [l]), fl = I.useCallback(() => {
    l.addAudioTrack();
  }, [l]), gl = I.useCallback(
    (t, a) => {
      l.insertMediaClip(t, a);
    },
    [l]
  ), vl = I.useCallback(
    (t, a, p) => {
      l.upsertSubtitleCue(t, a, p);
    },
    [l]
  ), yl = I.useCallback(() => l.beginHumanTimelineTransaction(), [l]), bl = I.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), Il = I.useMemo(() => {
    const t = (w.assetReferences ?? []).map((g) => `${g.id}:${g.name}:${g.referenceUris.join(",")}`).join("|"), a = Rs(w), p = a.map((g) => {
      const S = (g.id === (w.activeTimelineId ?? a[0]?.id) ? w.tracks : g.tracks).map((T) => `${T.id}:${T.clips.map((A) => `${A.id}@${A.mediaRef.uri}`).join(",")}`).join(";");
      return `${g.id}:${g.name}:${S}`;
    }).join("||");
    return `${w.revision}\0${t}\0${p}`;
  }, [w.revision, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId]), Cl = I.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const a of w.assetReferences ?? [])
      for (const p of a.referenceUris)
        t.add(p);
    return t;
  }, [w.assetReferences]), Jo = I.useCallback(() => {
    if (!e?.listProjectResources) return;
    const t = ye.current, a = l.getSnapshot().project.id, p = ++jo.current;
    zs((g) => ({
      scopeKey: t,
      items: g.scopeKey === t ? g.items : He,
      truncated: g.scopeKey === t ? g.truncated : !1,
      loading: !0,
      error: null
    })), e.listProjectResources({ projectId: a }).then((g) => {
      p !== jo.current || ye.current !== t || l.getSnapshot().project.id !== a || g.projectId !== a || zs({
        scopeKey: t,
        items: g.items,
        truncated: g.truncated,
        loading: !1,
        error: null
      });
    }).catch((g) => {
      p !== jo.current || ye.current !== t || zs((f) => ({
        scopeKey: t,
        items: f.scopeKey === t ? f.items : He,
        truncated: !1,
        loading: !1,
        error: g instanceof Error ? g.message : String(g)
      }));
    });
  }, [e, l]), Rt = I.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (St.current && (clearTimeout(St.current), St.current = null), t) {
          Jo();
          return;
        }
        St.current = setTimeout(() => {
          St.current = null, Jo();
        }, 120);
      }
    },
    [e, Jo]
  ), Xo = I.useRef(Rt);
  Xo.current = Rt, I.useEffect(() => () => {
    St.current && (clearTimeout(St.current), St.current = null);
  }, []);
  const Ci = I.useRef(null);
  I.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = Ci.current !== Te;
    if (Ci.current = Te, t) {
      zs(
        (a) => a.scopeKey === Te ? a : {
          scopeKey: Te,
          items: He,
          truncated: !1,
          loading: !1,
          error: null
        }
      ), Rt(!0);
      return;
    }
    Rt(!1);
  }, [
    e,
    Te,
    Il,
    Rt
  ]);
  const kl = I.useMemo(() => {
    if (e?.listProjectResources) return He;
    const t = /* @__PURE__ */ new Map(), a = Rs(w), p = w.activeTimelineId ?? a[0]?.id, g = (f) => {
      const S = vs[f];
      return typeof S == "string" && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(S) ? S : null;
    };
    for (const f of w.assetReferences ?? []) {
      const S = f.referenceUris[0] ?? `ovs://asset/${f.id}`, T = f.kind === "3d_model" || f.kind === "3d", A = f.kind === "audio";
      t.set(S, {
        id: `res_${f.id}`,
        filePath: S,
        uri: S,
        name: f.name,
        mediaKind: T ? "3d" : A ? "audio" : "image",
        category: T ? "3d_motion" : "reference",
        isRenderOutput: !1,
        isReferenceAsset: !0,
        canReveal: !1,
        assetReferenceId: f.id,
        assetReferenceKind: f.kind,
        ...f.brandHexColors ? { brandHexColors: f.brandHexColors } : {},
        sourceTag: "reference_asset",
        playbackUrl: g(S),
        modifiedAtMs: Date.parse(w.updatedAt) || 0,
        usedInTimelineIds: [],
        usedInTimelineNames: []
      });
    }
    for (const f of a) {
      const S = f.id === p ? w.tracks : f.tracks;
      for (const T of S)
        for (const A of T.clips) {
          if (A.mediaRef.kind === "missing") continue;
          const M = A.mediaRef.uri, O = t.get(M);
          if (O) {
            O.usedInTimelineIds.includes(f.id) || t.set(M, {
              ...O,
              usedInTimelineIds: [...O.usedInTimelineIds, f.id],
              usedInTimelineNames: [...O.usedInTimelineNames, f.name]
            });
            continue;
          }
          const U = A.mediaRef.kind === "audio" ? "audio" : A.mediaRef.kind === "image" ? "image" : "video";
          t.set(M, {
            id: `res_${M}`,
            filePath: M,
            uri: M,
            name: A.name,
            mediaKind: U,
            category: U,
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
  }, [e, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId, w.updatedAt, vs]), Sl = e?.listProjectResources ? gs.scopeKey === Te ? gs.items : He : kl, Pl = I.useCallback(
    () => No((t) => !t),
    []
  ), Tl = I.useCallback(
    () => No(!1),
    []
  ), Ml = I.useCallback(() => {
    Rt(!0);
  }, [Rt]), Rl = q(() => {
    Uo().then(() => {
      Rt(!0);
    });
  }), xl = I.useCallback(
    (t) => {
      const a = t.mediaKind === "audio" ? "audio" : t.mediaKind === "image" ? "image" : "video", p = t.filePath || t.uri;
      if (!p) return !1;
      const g = t.mimeType ?? (a === "audio" ? "audio/wav" : a === "image" ? "image/png" : "video/mp4"), f = t.durationSec && t.durationSec > 0 ? t.durationSec : a === "image" ? 5 : 4, S = a !== "audio" && (t.sourceTag === "blender" || t.sourceTag === "hyperframes" || t.category === "3d_motion"), T = a === "audio" && t.sourceTag === "voiceover";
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
        if (O && (S || T)) {
          const U = M.settings.fps, F = T ? "audio" : "video", W = M.tracks.filter(
            (pe) => pe.kind === F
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
            ce(be, U)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && Vs([[p, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, Vs]
  ), _l = I.useCallback(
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
      ]), S = t.assetReferenceKind && f.has(t.assetReferenceKind) ? t.assetReferenceKind : t.mediaKind === "audio" ? "audio" : t.mediaKind === "3d" || t.sourceTag === "blender" ? "3d_model" : p.includes("characters/") ? "character" : p.includes("products/") ? "product_sku" : "scene";
      let T = 2166136261;
      for (let M = 0; M < p.length; M += 1)
        T ^= p.charCodeAt(M), T = Math.imul(T, 16777619);
      const A = `asset_ref_${(T >>> 0).toString(16).padStart(8, "0")}`;
      return l.upsertAssetReference(
        {
          id: A,
          kind: S,
          name: t.name,
          description: `参考资产：${t.name}`,
          canonicalTraitTokens: [],
          referenceUris: p ? [p] : []
        },
        { matchByContentSha256: !0 }
      ), !0;
    },
    [l]
  ), Bl = I.useCallback(
    async (t) => {
      !e?.revealProjectResource || !t.filePath || await e.revealProjectResource(t.filePath);
    },
    [e]
  );
  return /* @__PURE__ */ ve.jsxs(
    "div",
    {
      ref: Q,
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: E.layoutStyle,
      "data-theme": fe,
      "data-locale": K,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(E.isResizing),
      "data-expanded-zone": E.expandedZone,
      "data-pro-inspector-open": String(ne),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ ve.jsx(
          Bu,
          {
            projectName: w.name,
            locale: K,
            carrierMode: s,
            linkedGroupLabel: xn ?? (Pe.length > 0 ? `Orca 协作群 · ${Pe.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Sr?.displayName ?? null,
            splitCompareOpen: nt,
            pluginProposalsOpen: je,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: Oe,
            activeBotCount: kr,
            pendingProposalCount: ys.length,
            pendingNeedsMeCount: $t.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: J,
            githubPopoverOpen: Ne,
            systemPopoverOpen: Xe,
            projectMenuOpen: ze,
            onRenameProject: Gr,
            onToggleProjectMenu: Vr,
            onToggleOrcaPopover: Kr,
            onToggleGitHubPopover: zr,
            onToggleSplitCompare: vi,
            onTogglePluginProposals: Zr,
            onOpenExportModal: Wr,
            onToggleLocale: qr,
            onToggleSystemPopover: Qr
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ ve.jsx(
          Ed,
          {
            open: je,
            locale: K,
            pendingPatches: ys,
            pendingNeedsMeCards: $t,
            activeExecutionPlan: j.activeExecutionPlan,
            conflictSessions: Xn,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: Yn,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: nt ? Ho?.patchId ?? null : null,
            activeCompareCandidateId: nt ? fs?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Rn,
            onClose: () => We(!1),
            onAcceptPatch: mi,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), Nt === t && mt(null);
            },
            onToggleComparePatch: (t) => {
              jt(null), nt && Nt === t ? qe(!1) : (mt(t), qe(!0));
            },
            onSelectNeedsMeOption: Ss,
            onFreeformNeedsMeReply: fi,
            onToggleSplitCompareCandidate: (t, a) => {
              nt && fs?.candidateId === t ? (qe(!1), jt(null)) : (mt(null), jt({ candidateId: t, patch: a }), qe(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: gi
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Nd,
          {
            open: J,
            locale: K,
            projectName: w.name,
            orcaHostProbe: Oe,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: _n,
            discoveredBots: Ie,
            boundProjectPath: ae,
            probing: Zn,
            onClose: () => Ee(!1),
            onRecheckHost: Zo,
            onOpenOrcaApp: Vo,
            onImportTeam: () => {
              Ee(!1), zo("import-group");
            },
            onBindAndWatchProject: Wo,
            onCopyText: Ut
          }
        ),
        /* @__PURE__ */ ve.jsx(
          jd,
          {
            open: ze,
            locale: K,
            boundProjectPath: ae,
            projects: us,
            loading: P,
            statusMessage: Wn,
            onClose: () => ke(!1),
            onOpenNativeDialog: e?.openProjectFile ? qo : void 0,
            onNewProject: e?.newProject ? pi : void 0,
            onSaveProject: e?.saveProjectFile ? () => Qo() : void 0,
            onOpenKnownProject: Dr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Od,
          {
            open: Ne,
            locale: K,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ae) ? null : ae,
            projectId: w.id,
            projectName: w.name,
            activeTimelineName: hi(),
            accountContext: z,
            accountLoading: X,
            versionHistory: he,
            historyLoading: ge,
            autoCheckpointEnabled: Be,
            busy: hr,
            statusMessage: mr,
            onClose: () => _e(!1),
            onBindProject: e?.bindAndWatchProjectFile ? jr : void 0,
            onRefreshContext: ks,
            onCopyText: Ut,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: Ye,
            onRollbackVersion: Lr,
            onRunAction: Fr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Dd,
          {
            open: Xe,
            locale: K,
            revision: w.revision,
            invariantsValid: j.invariants.valid,
            boundProjectPath: ae,
            diagnostics: ur,
            statusNote: Wn,
            onClose: () => Ke(!1),
            onOpenProjectFile: e?.openProjectFile ? qo : void 0,
            onNewProject: e?.newProject ? pi : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Qo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Qo(!0) : void 0,
            onOpenModelSettings: () => Hs(!0)
          }
        ),
        /* @__PURE__ */ ve.jsxs(
          "div",
          {
            className: `aio-main-stage ${L.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              L.embedBotChat && /* @__PURE__ */ ve.jsx(
                Au,
                {
                  canUndoChatActions: Jr,
                  onUndoChatActions: Xr,
                  onAdoptChatActions: Yr,
                  onConfirmChatMedia: ec,
                  onConfirmAllChatMedia: tc,
                  teamLiveStatus: j.teamLiveStatus,
                  locale: K,
                  demoBusy: cr,
                  demoStatusMessage: lr,
                  pendingPatches: ys,
                  takeProposals: br,
                  activeComparePatchId: nt ? Ho?.patchId ?? null : null,
                  activeCompareCandidateId: nt ? fs?.candidateId ?? null : null,
                  guardrailMessage: dr,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger ?? He,
                  vaultRecords: ir,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? $o : void 0,
                  activeExecutionPlan: j.activeExecutionPlan,
                  pendingNeedsMeCards: $t,
                  conflictSessions: Xn,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: Yn,
                  rolledBackAuditIds: yr,
                  roomTitle: xn,
                  orcaGroupTitle: _n,
                  roomMode: Pe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Oe?.runtimeReachable,
                  discoveredBots: Ie,
                  defaultResponderBotId: $e,
                  roomMessages: Go.messages,
                  harnessManifest: xr,
                  continueInOrcaNote: ja,
                  orcaDispatchFeedback: So,
                  projectName: w.name,
                  environments: Da,
                  activeEnvironmentId: Ae,
                  onSelectEnvironment: sc,
                  installedEngines: Po,
                  loadingEngines: Ua,
                  engineModels: Mo,
                  loadingModels: Fa,
                  selectedAgentId: ht,
                  selectedModelId: wt,
                  selectedEffort: ms,
                  onSelectEngine: oc,
                  onSelectModel: nc,
                  onSelectEffort: ic,
                  memberSessions: Ga,
                  activeSessionId: Yt,
                  loadingSessions: za,
                  onOpenSessionsPopover: ac,
                  onSelectSession: rc,
                  onCreateNewSession: cc,
                  onRenameSession: lc,
                  mentionOnlyMode: $s,
                  onToggleMentionOnlyMode: dc,
                  onSteerNowMessage: uc,
                  onResolveRuntimeApproval: pc,
                  onRecoverFailedMessage: hc,
                  onOpenRoleSoulEditor: mc,
                  queuedFollowUps: Qa,
                  nativeFollowUp: Pe.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: fc,
                  onOpenManageBotsDrawer: gc,
                  onOpenImportOrcaGroupWizard: vc,
                  onOpenCreateTeamTemplateWizard: yc,
                  onContinueInOrca: bc,
                  canRetryOrcaReply: Ic,
                  onRetryOrcaReply: Cc,
                  onRetryOrcaDispatch: kc,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Sc,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Rn,
                  onUpsertNeedsMeCard: Ma,
                  onDismissNeedsMeCard: Ra,
                  onInterruptTurn: Pc,
                  onQueueFollowUp: Tc,
                  onRunFourBotDemo: Mc,
                  onSendInstruction: Rc,
                  defaultAestheticScopeTag: di,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? xc : void 0,
                  onSubmitTasteCorrection: _c,
                  onDirectExportFromAesthetic: Bc,
                  onLocalizedClipRedo: Ac,
                  onAcceptPatch: wc,
                  onRetryPatch: Ec,
                  onRejectPatch: Nc,
                  onToggleComparePatch: jc,
                  onPromoteTakeProposal: Oc,
                  onChangePermissionMode: Dc,
                  onUpdateBudgetCap: $c,
                  onTriggerDemoCostApproval: Lc,
                  onTriggerDemoConflict: Uc,
                  onTriggerDemoBudgetCap: Fc,
                  onSelectNeedsMeOption: Hc,
                  onFreeformNeedsMeReply: Gc,
                  onToggleSplitCompareCandidate: Kc,
                  onToggleAutoApprovePolicy: zc,
                  onRollbackConflictAudit: Vc,
                  shotRoutingPreview: Ya,
                  onOpenModelSettings: Zc,
                  virtualGroupRelayStatus: _o,
                  onStopTeamCollaboration: Wc,
                  onTriggerShotRoutingPreview: qc,
                  nativeNeedMeSnapshots: Js,
                  nativeNeedMeErrors: Pr,
                  onResolveNativeNeedMe: Tr,
                  onAuthorizeIntermediateMedia: Mr,
                  onAddIntermediateMediaToTimeline: Rr
                }
              ),
              L.embedBotChat && E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
                rn,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: K === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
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
                wu,
                {
                  locale: K,
                  embedBotChat: L.embedBotChat,
                  project: w,
                  activeClip: fr,
                  auditioning: !!Lo,
                  activeGraph: Qn,
                  playbackUrls: vs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: rr,
                  previewProxyStatusByUri: ar,
                  projectFilePath: ae,
                  luts: w.luts,
                  playhead: w.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: Gs,
                  canUndo: j.canUndo,
                  canRedo: j.canRedo,
                  cursorsHidden: Et,
                  splitCompareOpen: nt,
                  splitPositionPct: or,
                  comparePatch: Ho,
                  isExpanded: E.expandedZone === "preview",
                  onToggleExpand: E.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? Qc : void 0,
                  onOpenProject: e?.openProjectFile ? yi : void 0,
                  onGenerateFirstShot: Jc,
                  onTogglePlay: Xc,
                  onUndo: bi,
                  onRedo: Ii,
                  onToggleCursorsHidden: Yc,
                  onToggleSplitCompare: vi,
                  onChangeSplitPosition: nr
                }
              ),
              ne && E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
                rn,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: K === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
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
                $d,
                {
                  generationCard: /* @__PURE__ */ ve.jsx(
                    Eu,
                    {
                      project: w,
                      clip: Mt,
                      focusPrompt: Re,
                      queueAvailable: !!e?.falRunQueue,
                      ready: wo,
                      quote: e?.falQuote,
                      run: gr,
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
                  locale: K,
                  connectedMemberCount: Pe.filter((t) => !t.paused).length,
                  open: ne,
                  project: w,
                  activeClip: Mt,
                  activeGraph: Qn,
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
                  manimProbe: Ea,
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
          rn,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: K === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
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
          Nu,
          {
            onImportMedia: e?.importMediaFiles ? tl : void 0,
            importingMedia: Fn,
            locale: K,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: bs,
            botActions: Ir,
            choreoEnteringTargets: j.choreoEnteringTargets,
            choreoPendingTargetIds: j.choreoPendingTargetIds,
            choreoActiveTargetId: j.choreoActiveTargetId,
            choreoRevealedTargetIds: j.choreoRevealedTargetIds,
            isPlaying: Gs,
            isHumanTimelineDragging: j.isHumanTimelineDragging,
            cursorsHidden: Et,
            onFlushBotChoreography: el,
            canUndo: j.canUndo,
            canRedo: j.canRedo,
            lastTimelineError: j.lastTimelineError,
            nowMs: Fo,
            trackDensity: E.trackDensity,
            onChangeTrackDensity: E.setTrackDensity,
            isExpanded: E.expandedZone === "timeline",
            onToggleExpand: E.toggleExpandTimeline,
            onSelectClip: sl,
            onScrubPlayhead: ol,
            onSplitAtPlayhead: nl,
            onSplitClipAtFrame: il,
            onMoveClip: al,
            onTrimClip: rl,
            onRippleDeleteClip: cl,
            onCloseTrackGaps: ll,
            onSnapCutsToBeats: dl,
            onToggleTrackSolo: ul,
            onToggleTrackMute: pl,
            onToggleTrackLock: hl,
            onAddVideoTrack: ml,
            onAddAudioTrack: fl,
            onInsertMediaClip: gl,
            onUpsertSubtitleCue: vl,
            onUndo: bi,
            onRedo: Ii,
            onBeginTimelineTransaction: yl,
            onEndTimelineTransaction: bl,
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
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? $r : void 0,
            importingTimelineProject: et
          }
        ),
        /* @__PURE__ */ ve.jsx(
          ju,
          {
            presence: bs,
            containerRef: Q,
            hidden: Et,
            nowMs: Fo,
            activeTargetId: j.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Ld,
          {
            open: Eo,
            locale: K,
            items: Sl,
            loading: gs.loading,
            truncated: gs.truncated,
            errorMessage: gs.error,
            assetReferenceUris: Cl,
            onToggleOpen: Pl,
            onClose: Tl,
            onRefresh: e?.listProjectResources ? Ml : void 0,
            onImportMedia: e?.importMediaFiles ? Rl : void 0,
            onAddToTimeline: xl,
            onSetAsReferenceAsset: _l,
            onRevealInFinder: e?.revealProjectResource ? Bl : void 0
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Ud,
          {
            hostAdapter: e,
            project: w,
            open: Bo,
            initialFormat: tr,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => Ao(!1),
            onPlanExport: Hr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Fd,
          {
            open: qt,
            locale: K,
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
            onCopyText: Ut,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Ks,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? ui : void 0
          }
        ),
        L.embedBotChat && /* @__PURE__ */ ve.jsx(
          Hd,
          {
            open: po,
            locale: K,
            discoveredBots: Ie,
            defaultResponderBotId: $e,
            probeDurationMs: Xa,
            refreshing: Zn,
            statusMessage: va,
            statusTone: ya,
            handoffPromptText: ba,
            autoExpandPrompt: Aa,
            hostOffline: Oe !== null && (Oe.status === "installed_not_running" || Oe.status === "not_installed"),
            mcpInstallFailedBotIds: Ia,
            onClose: () => ho(!1),
            onRefresh: Lt,
            onAuthorizeBot: si,
            onEnsureBotVideoStudioMcp: _r,
            onSetDefaultLead: ai,
            onProposeNewBot: Er,
            onCopyPrompt: Ut,
            onOpenRoleSoulEditor: (t, a) => {
              ho(!1), On(t ?? $e ?? null), jn(a ?? "soul"), xo(!0);
            }
          }
        ),
        L.embedBotChat && /* @__PURE__ */ ve.jsx(
          Gd,
          {
            open: Za,
            locale: K,
            initialTab: Wa,
            bots: Ie.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: qa ?? $e,
            environmentId: Ae,
            onClose: () => xo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        L.embedBotChat && /* @__PURE__ */ ve.jsx(
          Kd,
          {
            open: fo,
            initialTab: Ca,
            locale: K,
            provisioningMode: kt,
            existingGroups: Pn,
            discoveredBots: Ie,
            loadingGroups: Sa,
            busy: Pa,
            provisioningResult: vo,
            statusMessage: xa,
            statusTone: _a,
            errorMessage: wa,
            autoExpandPrompt: Ba,
            onClose: () => Sn(!1),
            onRefreshGroups: ni,
            onImportGroup: Br,
            onProvisionTemplate: Ar,
            onRefreshTemplateStatus: wr,
            onCopyGuidedSetup: Ut,
            onOpenOrcaApp: ui
          }
        )
      ]
    }
  );
}
const vp = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "657bd617a02d6de99250bff7a327c936dc145bd2",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: _d
});
function yp(y, e) {
  const s = wl.createRoot(y);
  return s.render(Pi.createElement(Zi, e)), {
    rerender(o) {
      s.render(Pi.createElement(Zi, o));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  Cp as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  kp as ActiveStudioSessionPointerSchema,
  Bh as AestheticScoreBadge,
  Ih as AestheticTasteFeedbackPopover,
  Sp as BANNED_TEAM_JARGON_TOKENS,
  Je as BOT_ROLE_DEFAULTS,
  Pp as BUILTIN_DIRECTOR_SKILL_IDS,
  Tp as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  ql as BotActionEventSchema,
  Mp as BotDrivenParameterPatchSchema,
  Wl as BotPresenceStateSchema,
  Rp as BuiltinDirectorSkillIdSchema,
  xp as CLIP_TRANSITION_PRESET_IDS,
  kh as COMMERCIAL_MOTION_TEMPLATES,
  Sh as COMMERCIAL_MOTION_TEMPLATE_IDS,
  _p as ClipTransitionPresetIdSchema,
  ta as ClipTransitionSchema,
  Bp as CollaborationRoomStateSchema,
  ra as CommercialMotionBaseParamsSchema,
  aa as CommercialMotionTemplateIdSchema,
  Ap as DEFAULT_FAL_MODEL_CATALOG,
  mn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  wp as DEFAULT_POSTPROCESSING_STACK,
  Ep as DIRECTOR_SKILLS_CATALOG,
  Np as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  jp as DirectorSkillCatalogEntrySchema,
  Op as DirectorSkillUpstreamSourceSchema,
  Jl as GitHubBindingStateSchema,
  Dp as GitHubBotActionRequestSchema,
  $p as MATH_EXPLAINER_TEMPLATES,
  Lp as MATH_EXPLAINER_TEMPLATE_IDS,
  Up as MIT_GL_TRANSITION_MANIFEST,
  Ph as MOTION_3D_PRESETS,
  Fp as MOTION_3D_PRESET_IDS,
  Gl as MathExplainerSceneSchema,
  Nl as Motion3DPresetIdSchema,
  Yi as Motion3DSceneSchema,
  ju as MultiBotCursorLayer,
  fd as NeedsMeDecisionCardSchema,
  Id as ORCA_PLUGIN_INSTALL_COMMAND,
  _d as OVS_CORE_SCHEMA_VERSION,
  Hp as OrcaBotServerInfoSchema,
  Gp as OrcaHostProbeResultSchema,
  Kp as OrcaHostProbeResultV2Schema,
  zp as PRESET_VIDEO_TEAM_TEMPLATES,
  Th as PROGRAMMATIC_MOTION_TEMPLATES,
  Vp as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Zp as PluginSidebarCockpitStateSchema,
  Wp as PostprocessingStackSchema,
  zl as ProgrammaticMotionParamsSchema,
  qp as ProgrammaticMotionSceneSchema,
  Kl as ProgrammaticMotionTemplateIdSchema,
  os as ProjectDocumentSchema,
  Qp as ProjectVisualBibleSchema,
  Jp as ProposeNewStudioBotResultSchema,
  Xp as StudioBotCapabilityRecordSchema,
  Yp as StudioCarrierModeSchema,
  eh as StudioHostCapabilitiesSchema,
  so as TEAM_CREATION_HANDOFF_HINT_ZH,
  th as TeamProvisioningError,
  sh as TeamProvisioningResultSchema,
  oh as TimelineSequenceSchema,
  vp as VENDOR_PROVENANCE,
  Ah as VisualTreatmentCard,
  Zi as WorkbenchApp,
  cp as WorkbenchStore,
  Zl as applyConfirmedBotPatchToProject,
  td as applyTimelineEditProposalInProject,
  nh as assertSafeCliBotRef,
  xi as buildGuidedGroupSetupPayload,
  ih as buildMultiBotCollabPrompt,
  Md as buildSanitizedOfferCommand,
  kd as buildSingleBotCreationPromptZh,
  Sd as buildSingleBotCreationTargetHintZh,
  Td as buildTeamCreationBotPromptZh,
  ah as classifyStudioBotLinkState,
  At as createBuiltinLocalPerspectiveBots,
  bt as createDefaultCollaborationRoomState,
  Cd as createDefaultHarnessManifest,
  rh as createDefaultPostprocessingStack,
  ch as createInitialProject,
  ce as createRationalTime,
  bd as createStudioHostCapabilities,
  Ge as createTimeRange,
  Wi as createTimelineInProject,
  Xi as deleteTimelineInProject,
  qi as duplicateTimelineInProject,
  Vl as fromBridgeV1ApplyBotPatch,
  lh as fromBridgeV1GitHubSyncAction,
  It as getActiveTimelineId,
  dh as getDirectorSkillById,
  uh as getDirectorSkillsForRole,
  ph as getMitTransitionManifestEntry,
  au as getMotion3DPreset,
  Iu as getProgrammaticMotionTemplate,
  Rs as getProjectTimelines,
  Fl as importTimelinesIntoProject,
  Yl as inspectTimelineForProject,
  _u as isBotPresenceActive,
  hh as isBuiltinDirectorSkillId,
  Mh as listCommercialMotionTemplates,
  mh as listMitTransitionPresets,
  Rh as listMotion3DPresets,
  xh as listProgrammaticMotionTemplates,
  fh as matchExplicitDirectorSkillIdInText,
  yp as mountWorkbenchUi,
  ed as proposeTimelineEditInProject,
  Ji as renameTimelineInProject,
  wh as resolveActiveClipTransitionAtPlayhead,
  Eh as resolveClipCommercialMotion,
  vd as routeRoomMessage,
  gh as sanitizeSafeCliBotRef,
  vh as searchOfflineFalModels,
  ad as selectModelForShot,
  Qi as switchTimelineInProject,
  Ze as syncActiveTimelineSnapshot,
  yh as toBridgeV1Snapshot,
  yt as validateProjectInvariants
};
