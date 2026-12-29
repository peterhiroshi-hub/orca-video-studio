/* Bundled offline from IcestoneTech/video-studio-core@06dab47fff340f0eb1731254b7192cc86a84eaf1 (@ovs/workbench-ui) */
import { r as b, j as ve, c as Ul, R as _i } from "./react-vendor.js";
import { getActiveTimelineId as kt, aC as po, D as Pn, syncActiveTimelineSnapshot as Ze, createTimelineInProject as ea, getProjectTimelines as xs, duplicateTimelineInProject as ta, switchTimelineInProject as sa, renameTimelineInProject as oa, deleteTimelineInProject as na, createTimeRange as Ge, ClipSchema as ps, S as Fl, B as It, aD as Hl, M as ia, createRationalTime as re, aE as aa, aF as ra, v as yt, aG as bt, o as ca, t as Gl, aH as Kl, createBlankStudioProject as zl, ProjectDocumentSchema as as, AssetReferenceSchema as nn, l as Vl, aI as Zl, aJ as Wl, importTimelinesIntoProject as ql, aK as Ql, MathExplainerSceneSchema as Jl, e as Xl, d as Yl, aL as ed, _ as Qe, ad as td, aM as sd, aN as od, aO as nd, aP as id, a as ad, aQ as rd, aR as cd, aS as ld, aT as dd, a5 as Bi, aA as ud, a9 as pd, aU as hd, af as bn, aV as md, aW as fd, a4 as gd, aX as vd, aY as Ai, aZ as yd, a_ as an, a$ as bd, b0 as Id, b1 as kd, b2 as Cd, b3 as Sd, a7 as wt, parseOvsActionsFromReply as no, orcaHistoryFingerprint as io, b4 as vt, b5 as rn, extractFallbackLocalMediaActionsFromReply as cn, b6 as Pd, b7 as In, routeRoomMessage as Td, aa as Md, b8 as ho, b9 as Rd, a6 as wi, an as xd, a8 as _d, ba as Bd, bb as Ad, bc as wd, bd as Ed, be as jd, bf as Ei, ag as Nd, bg as ao, extractRawMentionHandles as Od, O as Dd } from "./core-schema.js";
import { bh as wp, bi as Ep, bj as jp, BUILTIN_DIRECTOR_SKILL_IDS as Np, bk as Op, bl as Dp, BuiltinDirectorSkillIdSchema as $p, X as Lp, bm as Up, bn as Fp, at as Hp, bo as Gp, DIRECTOR_SKILLS_CATALOG as Kp, DIRECTOR_SKILLS_UPSTREAM_SOURCE as zp, DirectorSkillCatalogEntrySchema as Vp, DirectorSkillUpstreamSourceSchema as Zp, bp as Wp, MATH_EXPLAINER_TEMPLATES as qp, MATH_EXPLAINER_TEMPLATE_IDS as Qp, x as Jp, bq as Xp, br as Yp, bs as eh, bt as th, aB as sh, bu as oh, bv as nh, c as ih, bw as ah, ProjectVisualBibleSchema as rh, bx as ch, by as lh, bz as dh, bA as uh, bB as ph, bC as hh, TimelineSequenceSchema as mh, bD as fh, ao as gh, bE as vh, bF as yh, createInitialProject as bh, bG as Ih, getDirectorSkillById as kh, getDirectorSkillsForRole as Ch, E as Sh, isBuiltinDirectorSkillId as Ph, bH as Th, matchExplicitDirectorSkillIdInText as Mh, bI as Rh, as as xh, ai as _h } from "./core-schema.js";
import { I as $d, W as la, D as ro, d as ji, e as Ld, f as Ud, P as Fd, O as Hd, g as Gd, G as Kd, S as zd, h as Vd, R as Zd, E as Wd, i as qd, j as Qd, T as Jd, k as Xd, l as us, m as Yd } from "./workbench-modals.js";
import { A as Ah } from "./workbench-modals.js";
import { D as eu, q as tu, s as su, v as ou, t as nu, u as iu, w as au, x as ru, y as cu, A as lu, B as du, z as uu, E as pu, F as hu, G as da, H as ws, I as kn, J as ua, K as mo, j as mu, k as pa, m as ha, l as ma, T as ls, L as fa, O as fu, Q as Ni, R as Oi, S as gu, U as fo, V as Di, X as $i, Y as Li, Z as Ui, _ as vu, $ as yu, a0 as bu, a1 as Iu, a2 as ku, a3 as Cu, a4 as Su, a5 as ln, a6 as Pu, a7 as Tu, a8 as Mu, a9 as Ru, n as xu } from "./ovs-engines.js";
import { o as Eh, aa as jh, M as Nh, P as Oh, ab as Dh, ac as $h, ad as Lh } from "./ovs-engines.js";
import { r as _u, p as Bu, b as Cn, g as Au, B as wu, d as rs, e as dn, h as Bs, i as Eu, j as ju, k as Nu, l as cs, m as Ou, n as Du, A as $u, o as Lu, q as un, P as Uu, F as Fu, s as Hu, M as Gu, t as Ku, v as Fi } from "./workbench-components.js";
import { w as Fh, V as Hh, x as Gh, y as Kh } from "./workbench-components.js";
const Hi = "ovs.webgpu-compositor", Gi = "ovs.export-interop", Ki = eu.id, Tn = {
  serializeProjectToOtio: au,
  validateOtioDocument: iu,
  exportProjectToFcpxml: nu,
  validateFcpxmlDocument: ou,
  createDefaultLocalRenderSpec: su,
  planFfmpegRender: tu
}, zu = [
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
function zi(y) {
  const e = y.list(), s = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), o = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), i = zu.filter(
    (u) => e.some(
      (m) => !m.isMock && m.capabilities.includes(u)
    )
  ), n = s.length, r = n > 0 ? "external_enhanced" : "builtin_ready", d = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : hu;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: o.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: i
  };
}
function Vu() {
  return {
    manifest: {
      id: Hi,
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
      const y = Date.now(), e = await Bu(), s = Math.max(0, Date.now() - y);
      return {
        connectorId: Hi,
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
      return _u(y);
    }
  };
}
function Zu(y = Tn) {
  return {
    manifest: {
      id: Gi,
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
        connectorId: Gi,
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
      return Cn(e.project, e.format, {
        ...e.options,
        provider: y
      });
    }
  };
}
function Wu(y = {}, e = {}) {
  const s = e.exportProvider ?? Tn, o = new ru(y);
  return o.register(Vu()), o.register(Zu(s)), cu(o, e.aiProviders), o.register(new lu(e.aeBridge)), o.register(new du()), o.register(new uu()), o.register(pu()), o;
}
function qu(y, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new da(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return y.register(e);
}
function Qu(y, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new da(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return y.register(e);
}
function ds(y, e) {
  return JSON.stringify([y, e]);
}
function lt(y) {
  return y?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Vi(y, e, s) {
  const o = [], i = [], n = [], r = /* @__PURE__ */ new Set();
  for (const d of y) {
    if (d.type !== "import_local_media") {
      o.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: u, startSec: m, title: h } = d, I = (R) => JSON.stringify([
      R.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      u,
      u === void 0 ? m : void 0,
      h
    ]), x = I(d.filePath);
    if (r.has(x)) continue;
    const k = e ? await e(d, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in k) {
      n.push(k.error);
      continue;
    }
    const v = I("pending" in k ? k.pending.filePath : k.filePath);
    r.has(v) || ("pending" in k ? i.push(k.pending) : o.push({ ...d, filePath: k.filePath })), r.add(x), r.add(v);
  }
  return { ready: o, pending: i, warnings: n };
}
class Ju {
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
async function Xu(y, e) {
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
function Ms(y, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...y, tracks: y.tracks.map((o) => o.id === e.id ? { ...e, clips: s } : o) };
}
function Zi(y, e, s) {
  return ra.parse({ id: s, presetId: y === "cross_dissolve" ? "fade" : y, durationSec: e });
}
function ga(y, e) {
  const s = (c) => Pn(c, e), o = (c, u) => {
    const m = Math.round((It(c) + It(u)) * e);
    return re(Math.max(u.value > 0 ? 1 : 0, m - s(c).value), e);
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
function Wi(y) {
  return y.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function va(y) {
  const e = y.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Yu(y, e) {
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
function ya(y, e, s, o = !1) {
  const i = s ? y.tracks.find((n) => n.id === s) : y.tracks.find((n) => n.kind === e);
  if (s) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = va(s);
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
function ep(y, e) {
  try {
    if (ya(y, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function tp(y, { action: e, media: s }, o) {
  const i = y.settings.fps, n = (v) => re(v, i), r = (v) => Math.round(It(v) * i), d = (v, R, A = 0) => v ?? (R === void 0 ? A : Math.round(R * i)), c = (v, R, A = !1) => {
    const S = ya(y, v, R, A);
    if (S) return { track: S, project: y };
    const B = R ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${o}_track`), j = aa.parse({ kind: v, id: B, name: Yu(v, B) });
    return { track: j, project: { ...y, tracks: [...y.tracks, j] } };
  };
  if (e.type === "create_timeline") {
    const v = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, R = e.aspectRatio ? v[e.aspectRatio] : void 0, A = e.width ?? R?.[0], S = e.height ?? R?.[1];
    return {
      project: ea(y, {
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
    const v = xs(y), R = (A) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const S = v.filter((B) => B.name === e.name);
        if (S.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (S.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${S.map((B) => B.id).join("、")}），请指定具体的 timelineId。`);
        return S[0].id;
      }
      if (A)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return kt(y);
    };
    return e.type === "duplicate_timeline" ? { project: ta(y, R(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: sa(y, R(!0)) } : e.type === "rename_timeline" ? { project: oa(y, e.timelineId ?? kt(y), e.name) } : { project: na(y, R(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: v, width: R = y.settings.width, height: A = y.settings.height, fps: S = i } = e, B = S === i ? y : ga(y, S);
    return { project: Ze({ ...B, name: v ?? y.name, settings: { ...B.settings, width: R, height: A, fps: S } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const v = e.type === "add_shot_clip" ? e : void 0, R = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = v?.trackKind ?? (R && v ? y.tracks.find((l) => l.id === R)?.kind ?? va(R) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), S = c(A, R, !!v?.trackKind);
    if (S.track.locked) throw new Error("轨道已锁定。");
    const B = s ? Math.floor(s.durationSeconds * i + 1e-6) : d(v?.durationFrames, v?.durationSec, 3 * i), j = Ge(n(0), n(Math.max(1, Math.round(B))));
    if (e.type === "import_local_media" && s) {
      const l = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const Q = ps.parse({
          id: o,
          name: e.title ?? s.name ?? "素材",
          timelineStart: n(d(e.startFrame, e.startSec, 0)),
          sourceRange: j,
          nodeGraphId: y.nodeGraphs[0]?.id,
          mediaRef: l
        }), N = Ms(S.project, S.track, []);
        return { project: ws(N, S.track.id, Q), primary: Q };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const Q = Wi(s.filePath), N = S.track.clips.find(
          (F) => Wi(F.mediaRef.uri) === Q
        );
        if (N) {
          const F = {
            ...N,
            name: e.title ?? s.name ?? N.name,
            sourceRange: j,
            mediaRef: { ...N.mediaRef, ...l }
          };
          return {
            project: Ms(
              S.project,
              S.track,
              S.track.clips.map((G) => G.id === N.id ? F : G)
            ),
            primary: F,
            warning: `目标轨道 ${S.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const H = S.track.clips.reduce((l, Q) => Math.max(l, r(Q.timelineStart) + r(Q.sourceRange.duration)), 0), U = ps.parse({
      id: o,
      name: e.title ?? v?.label ?? s?.name ?? "分镜",
      timelineStart: n(d(e.startFrame, e.startSec, H)),
      sourceRange: j,
      nodeGraphId: y.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? Zi(v.transitionIn, Math.min(0.5, B / i), `${o}_in`) : void 0
    });
    return { project: ws(S.project, S.track.id, U), primary: U };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle");
    let R = e.subtitleId ?? `${o}_cue`, A = e.subtitleId ? v.track.clips.find((F) => F.subtitleCues.some((G) => G.id === R)) : void 0, S = A?.subtitleCues.find((F) => F.id === R);
    const B = d(e.startFrame, e.startSec, r(S ? S.range.startTime : y.playhead)), j = d(e.endFrame, e.endSec, S ? B + r(S.range.duration) : B + Math.round(2 * i));
    if (j <= B) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const F = e.text.trim(), G = j - B;
      for (const de of v.track.clips) {
        const fe = de.subtitleCues.find(
          (ke) => ke.text.trim() === F && r(ke.range.startTime) === B && r(ke.range.duration) === G
        );
        if (fe) {
          A = de, S = fe, R = fe.id;
          break;
        }
      }
    }
    const H = Fl.parse({ id: R, text: e.text, range: Ge(n(B), n(j - B)), style: e.style ?? S?.style }), U = A ?? v.track.clips.find((F) => F.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((F) => F.mediaRef.uri.startsWith("ovs://subtitles/")), l = U ?? ps.parse({
      id: o,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Ge(n(0), n(j)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), Q = l.subtitleCues.some((F) => F.id === R) ? l.subtitleCues.map((F) => F.id === R ? H : F) : [...l.subtitleCues, H], N = {
      ...l,
      subtitleCues: Q,
      sourceRange: { ...l.sourceRange, duration: n(Math.max(j, r(l.sourceRange.duration))) }
    };
    return { project: Ms(v.project, v.track, U ? v.track.clips.map((F) => F.id === l.id ? N : F) : [...v.track.clips, N]), primary: { ...N, timelineStart: n(B) } };
  }
  if (e.type === "update_color_grade") {
    const v = y.nodeGraphs.find((D) => D.nodes.some((E) => E.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const R = Au(y.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, S = A && R.find((D) => D.id === A || D.title === A), B = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, j = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, H = (D, E, J) => Math.max(E, Math.min(J, D)), U = j(e.exposure), l = j(e.contrast), Q = j(e.saturation), N = j(e.temperature), F = j(e.warmth), G = U !== void 0 || l !== void 0 || Q !== void 0 || N !== void 0 || F !== void 0, de = !!(e.lutPreset && !S && B === void 0);
    if (de && !G) {
      const D = R.map((E) => E.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let fe = N;
    fe === void 0 && F !== void 0 && (fe = Math.abs(F) <= 1 ? F * 100 : F);
    const ke = fe === void 0 ? B : H(fe, -100, 100), ae = v.nodes.map((D) => {
      if (D.kind === "lut_3d" && S) return { ...D, params: { ...D.params, lutId: S.id } };
      if (D.kind !== "color_grade") return D;
      const E = U !== void 0 ? H(U, -6, 6) : D.params.exposure, J = l !== void 0 ? H(l, 0, 3) : D.params.contrast, Ee = Q !== void 0 ? H(Q, 0, 3) : D.params.saturation, je = ke ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: E, contrast: J, saturation: Ee, temperature: je } };
    }), we = S && ae.some((D) => D.kind === "lut_3d") && !y.luts.some((D) => D.id === S.id), Re = de ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...y,
        luts: we ? [...y.luts, S] : y.luts,
        nodeGraphs: y.nodeGraphs.map((D) => D.id === v.id ? { ...v, nodes: ae } : D)
      },
      ...Re ? { warning: Re } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: y };
  const u = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, h = e.clipId ?? (m === void 0 ? y.selectedClipId : void 0), I = y.tracks.find((v) => u ? v.id === u : h ? v.clips.some((R) => R.id === h) : v.kind === "video"), x = h ? I?.clips.find((v) => v.id === h) : I?.clips[m ?? -1];
  if (!I || !x) throw new Error("未找到目标片段。");
  if (I.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Ms(y, I, I.clips.filter((v) => v.id !== x.id)) };
  if (e.type === "split_clip") {
    const v = n(d(e.atFrame, e.atSec, r(y.playhead))), R = kn(y, x.id, v), A = R.tracks.find((S) => S.id === I.id)?.clips.find((S) => r(S.timelineStart) === v.value);
    return { project: R, primary: A };
  }
  if (e.type === "move_clip") {
    const v = n(d(e.startFrame, e.startSec, r(x.timelineStart)));
    return { project: ua(y, x.id, e.targetTrackId ?? I.id, v), primary: { ...x, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = r(x.sourceRange.startTime), R = e.inFrame ?? v, A = v + r(x.sourceRange.duration), S = e.outFrame ?? d(e.durationFrames, e.durationSec, A - R) + R;
    if (S <= R) throw new Error("修剪后的片段必须大于零帧。");
    let B = y;
    return S > A && (B = mo(B, x.id, "out", n(S - A))), R !== v && (B = mo(B, x.id, "in", n(R - v))), S < A && (B = mo(B, x.id, "out", n(S - A))), { project: B, primary: B.tracks.find((j) => j.id === I.id)?.clips.find((j) => j.id === x.id) };
  }
  let k;
  if (e.type === "set_transition") {
    const v = Math.min(30, It(x.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    k = { ...x, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Zi(e.transitionType ?? e.typeName ?? "fade", v, o) };
  } else if (e.type === "apply_motion_3d") {
    const v = Hl.parse(e.preset), R = ia.parse({ ...mu(v).defaultScene, ...e.params, presetId: v });
    k = { ...x, motion3D: R, postprocessing: R.postprocessing };
  } else {
    const v = pa.parse(e.preset), R = ha.parse({ ...ma(v).defaultParams, ...e.params });
    k = { ...x, metadata: { ...x.metadata, commercialMotion: { templateId: v, params: R, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Ms(y, I, I.clips.map((v) => v.id === x.id ? k : v)), primary: k };
}
function pn(y, e, s) {
  let o = y, i;
  const n = [], r = [];
  let d = 0;
  e.forEach((x, k) => {
    try {
      const v = kt(o), R = tp(o, x, `chat_${po(s).slice(0, 14)}_${k}`);
      if (R.warning && n.push(R.warning), R.project === o) return;
      const A = kt(R.project);
      o = R.project, A !== v ? i = R.primary : i ??= R.primary, i && i.timelineStart.rate !== o.settings.fps && (i = { ...i, timelineStart: Pn(i.timelineStart, o.settings.fps) }), r.push(x.action.type);
    } catch (v) {
      d += 1, n.push(`${x.action.type}：${v instanceof Error ? v.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && o.tracks.some((x) => x.clips.some((k) => k.id === i?.id)) ? o = { ...o, selectedClipId: i.id, playhead: i.timelineStart } : o.selectedClipId && !o.tracks.some((x) => x.clips.some((k) => k.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null }), o = Ze(o);
  const c = r.filter((x) => x === "add_shot_clip").length, u = r.filter((x) => x === "upsert_subtitle").length, m = r.includes("update_color_grade"), h = r.filter((x) => x.endsWith("_timeline")).length, I = [
    h ? `${h} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: o, appliedCount: r.length, skippedCount: d, warnings: n, summaryZh: `已同步时间轴：${I || `${r.length} 项编辑`}` };
}
const As = (y) => y !== null && typeof y == "object" && !Array.isArray(y), _s = (y, e) => y === e || JSON.stringify(y) === JSON.stringify(e), hn = (y) => As(y) && Object.keys(y).length === 2 && typeof y.value == "number" && typeof y.rate == "number";
function sp(y, e) {
  const s = ({ revision: o, updatedAt: i, ...n }) => n;
  return !_s(s(y), s(e));
}
function mn(y) {
  const e = /* @__PURE__ */ new Map();
  for (const s of y) {
    const o = As(s) ? s.messageId ?? s.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, s);
  }
  return e;
}
function Sn(y, e, s, o) {
  if (_s(e, y) || _s(e, s)) return s;
  if (_s(s, y)) return e;
  if (o && hn(y) && hn(e) && hn(s) && (y.rate !== e.rate || y.rate !== s.rate))
    return _s(Pn(y, s.rate), s) ? e : s;
  if (As(e) && As(s) && (y === void 0 || As(y))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Sn(y?.[n], e[n], s[n], o)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (y === void 0 || Array.isArray(y))) {
    const i = mn(y ?? []), n = mn(e), r = mn(s);
    if (i && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => Sn(i.get(c), n.get(c), r.get(c), o)).filter((c) => c !== void 0);
  }
  return s;
}
function co(y) {
  const e = y?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function ba(y, e, s, o = !1) {
  const i = e.collaborationRoom, n = s.collaborationRoom, r = y.collaborationRoom ?? (o ? void 0 : i), d = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !i?.messages.length) return y;
  const c = new Map(r?.messages.map((m) => [m.messageId, m])), u = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const h = u.get(m.messageId), I = m.turnTrace?.actionExecution, x = h?.turnTrace?.actionExecution;
    I && (!x || !o || x.status === "proposed" && I.status !== "proposed" || x.status === "applied" && I.status === "undone") || !h && (o || m.turnTrace) || co(m) && !co(h) && (!o || !x) ? c.set(m.messageId, m) : h && co(h) && !co(m) && c.set(m.messageId, h);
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
function op(y, e, s, o) {
  if (!y.timelines?.length) return y;
  const i = kt(y);
  if (s.activeTimelineId === o.activeTimelineId)
    return Ze(y);
  const n = kt(e);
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
function Ia(y, e) {
  const s = Ze(ba(e, y, e, !0));
  return yt(s).valid ? s : e;
}
function np(y, e, s) {
  const o = y.settings.fps !== e.settings.fps || y.settings.fps !== s.settings.fps;
  try {
    const i = ba(Sn(y, e, s, o), e, s), n = op(i, y, e, s), r = o ? ga(n, n.settings.fps) : n;
    if (yt(r).valid) return r;
  } catch {
  }
  return Ia(e, s);
}
function Mn(y, e, s, o) {
  const i = y.tracks.find((r) => r.id === s && r.kind === e) ?? y.tracks.find((r) => r.kind === e);
  if (i) return { project: y, track: i };
  const n = aa.parse({ id: y.tracks.some((r) => r.id === s) ? `${s}_${y.revision}` : s, name: o, kind: e });
  return { project: { ...y, tracks: [...y.tracks, n] }, track: n };
}
function Rn(y, e) {
  return y.clips.reduce((s, o) => {
    const i = Gl(Ge(o.timelineStart, o.sourceRange.duration));
    return ca(i, s) > 0 ? i : s;
  }, re(0, e));
}
function ka(y, e) {
  return re(Math.max(1, Math.floor(y * e + 1e-6)), e);
}
function ip(y, e) {
  let s = y;
  const o = y.settings.fps;
  let i;
  for (const [n, r] of e.entries()) {
    const d = r.kind === "audio", c = Mn(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${y.revision}_${n}`, m = ka(r.durationSeconds, o), h = Ge(re(0, o), m);
    s = ws(c.project, c.track.id, ps.parse({
      id: u,
      name: r.name,
      timelineStart: Rn(c.track, o),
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
function Ca(y, e, s) {
  const o = y.mediaRef.metadata?.duration;
  return ka(y.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, s);
}
function ap(y, e, s) {
  const o = y.settings.fps, i = Mn(y, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return y;
  const r = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === r)) return y;
  const d = y.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return ws(i.project, i.track.id, ps.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? Rn(i.track, o),
    sourceRange: Ge(re(0, o), Ca(n, s, o)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function rp(y, e) {
  const s = y.tracks.find((k) => k.kind === "take-candidates"), o = s?.clips.find((k) => k.takes.some((v) => v.id === e)), i = o?.takes.find((k) => k.id === e);
  if (!o || !i || !s) return y;
  const { track: n, project: r } = Mn(y, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new ls("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = y.settings.fps, c = n.clips.find((k) => k.id === o.metadata?.generationTargetClipId), u = Ca(i, o.sourceRange.duration.value / d, d), m = Ge(
    re(0, d),
    c && ca(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), h = {
    ...c ?? o,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? Rn(n, d),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? y.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, I = o.takes.filter((k) => k.id !== e), x = {
    ...r,
    selectedClipId: h.id,
    tracks: r.tracks.map((k) => k.id === n.id ? { ...k, clips: c ? k.clips.map((v) => v.id === h.id ? h : v) : [...k.clips, h] } : k.id !== s.id ? k : { ...k, clips: k.clips.flatMap((v) => v.id !== o.id ? [v] : I.length ? [{ ...v, takes: I, mediaRef: I[0].mediaRef }] : []) })
  };
  return fa(x, h.id, e);
}
const cp = "ovs.ae.v1";
function lp(y) {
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
function dp(y, e) {
  const s = la.find(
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
function up(y, e) {
  const s = {};
  for (const o of y.connectors) {
    if (o.kind !== "ai-provider") continue;
    const n = e.get(o.id)?.manifest?.providerId;
    n && (s[n] = o.health ? o.health.status : "unchecked");
  }
  return s;
}
function pp(y) {
  const e = y.audioMixSpec ?? fo(-14), s = y.voiceProfiles?.[0] ?? null;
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
function hp(y) {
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
function mp(y) {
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
const zt = 2500, qi = 3e4, fp = "bot-group-member-";
function Qi(y) {
  return y.toLowerCase().startsWith(fp);
}
function lo(y) {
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
function At(y) {
  return !!(y.readOnlySideChat || y.turnTrace?.turnId?.startsWith("side_") || y.messageId.startsWith("msg_orca_side_"));
}
function rt(y) {
  return !At(y) && y.messageId.startsWith("msg_orca_") && !y.messageId.startsWith("msg_orca_history_");
}
function fn(y) {
  if (y.senderType !== "bot" || !y.content.trim()) return !1;
  const e = y.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Bt(y) {
  return y.orcaChatId ?? y.turnTrace?.orcaChatId;
}
function Rs(y, e, s) {
  return !y || !e || y === e ? !0 : Qi(y) || Qi(e);
}
function ct(y) {
  return y.turnTrace?.actionExecution?.batchKey ?? ds(y.turnTrace?.turnId ?? y.messageId, y.messageId);
}
function gn(y, e) {
  const s = y ? { ...y, ...e } : { ...e };
  if (e.playbackUrl === void 0 && "playbackUrl" in e) {
    const { playbackUrl: o, ...i } = s;
    return i;
  }
  return s;
}
const gp = /^ovs-media:\/\/local\/[a-f0-9]{48}(?:[?#].*)?$/i;
function vp(y) {
  const e = y.trim();
  return !e.startsWith(("https:"+"//")) && !e.startsWith(("http:"+"//")) && !e.startsWith("ovs-media://");
}
function Ji(y) {
  if (typeof y.playbackUrl == "string" && gp.test(y.playbackUrl) && vp(y.sourceUriOrPath)) {
    const { playbackUrl: e, ...s } = y;
    return {
      changed: !0,
      item: { ...s, authorized: !1 }
    };
  }
  return { changed: !1, item: y };
}
function yp(y) {
  let e = !1;
  const s = y.map((o) => {
    const i = o.turnTrace;
    if (!i) return o;
    let n = !1, r = i.intermediateMedia;
    if (i.intermediateMedia?.length) {
      let c = !1;
      const u = i.intermediateMedia.map((m) => {
        const h = Ji(m);
        return h.changed && (c = !0), h.item;
      });
      c && (n = !0, r = u);
    }
    let d = i.activitySteps;
    if (i.activitySteps?.length) {
      let c = !1;
      const u = i.activitySteps.map((m) => {
        if (!m.mediaItems?.length) return m;
        let h = !1;
        const I = m.mediaItems.map((x) => {
          const k = Ji(x);
          return k.changed && (h = !0), k.item;
        });
        return h ? (c = !0, { ...m, mediaItems: I }) : m;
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
class bp {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Ju();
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
  aeHostDiagnostics = $d;
  aeSelectedTemplateId = la[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = zl(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const o = new Kl(Ze(e), {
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
    }, o.undo = () => (i(), d()), o.redo = () => (i(), c()), this.history = o, this.exportProvider = s.exportProvider ?? Tn, this.connectorRegistry = s.connectorRegistry ?? Wu(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new fu({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new wu(() => this.emit(!0));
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
      const j = (s.botPresence ?? []).find(
        (H) => H.botId === S
      )?.displayNameZh;
      if (j && j !== S) return j;
    }, m = {}, h = (S, B) => {
      const j = i(S);
      if (!j) return;
      const H = this.discoveredBots.find((l) => l.botId === j), U = ju(
        j,
        [B, H?.role, H?.displayName].filter(Boolean).join(" ")
      );
      m[U] || (m[U] = {
        botId: j,
        displayName: u(j)
      });
    }, I = (s.botActions ?? []).filter(
      (S) => !d.has(S.id)
    );
    for (const S of [...I].sort(
      (B, j) => B.botId < j.botId ? -1 : B.botId > j.botId ? 1 : 0
    ))
      h(S.botId, S.role);
    const x = this.teamLiveStatus.filter((S) => S.state === "working").sort((S, B) => S.botId < B.botId ? -1 : S.botId > B.botId ? 1 : 0);
    for (const S of x)
      h(S.botId, S.activeSummary);
    const k = (s.botPresence ?? []).filter((S) => {
      const B = c.get(S.botId);
      return S.status === "working" || !B || B.updatedAtIso !== S.updatedAtIso;
    }).sort((S, B) => S.botId < B.botId ? -1 : S.botId > B.botId ? 1 : 0);
    for (const S of k)
      h(S.botId, S.role);
    const v = n.filter((S) => S.senderType === "bot"), R = v.filter(
      (S) => S.turnTrace?.state === "working" || S.turnTrace?.state === "thinking" || !r.has(S.messageId)
    ).sort((S, B) => S.senderId < B.senderId ? -1 : S.senderId > B.senderId ? 1 : 0);
    for (const S of R) {
      const B = i(S.senderId) ?? i(S.routedToBotIds[0]);
      h(B, S.senderName);
    }
    for (const S of [...this.discoveredBots].filter((B) => B.origin === "orca_real_bot").sort((B, j) => B.botId < j.botId ? -1 : B.botId > j.botId ? 1 : 0))
      h(S.botId, `${S.role ?? ""} ${S.displayName}`);
    let A = i(o?.botId);
    if (!A && I.length > 0 && (A = i(I[I.length - 1].botId)), !A && k.length > 0 && (A = i(k[k.length - 1].botId)), !A && R.length > 0) {
      const S = R[R.length - 1];
      A = i(S.senderId) ?? i(S.routedToBotIds[0]);
    }
    if (!A) {
      const S = new Set(
        (s.pendingTimelineProposals ?? []).map((j) => j.proposalId)
      ), B = (s.pendingTimelineProposals ?? []).find(
        (j) => i(j.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (j) => !S.has(j.proposalId) && i(j.botId)
      );
      B && (A = i(B.botId));
    }
    if (!A) {
      const S = new Set(
        (s.pendingBotPatches ?? []).map((j) => j.patchId)
      ), B = (s.pendingBotPatches ?? []).find((j) => i(j.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (j) => !S.has(j.patchId) && i(j.authorBotId)
      );
      B && (A = i(B.authorBotId));
    }
    if (!A && x.length > 0 && (A = i(x[0].botId)), !A && v.length > 0) {
      const S = v[v.length - 1];
      A = i(S.senderId) ?? i(S.routedToBotIds[0]);
    }
    return !A && o?.preferredRole && m[o.preferredRole] && (A = m[o.preferredRole].botId), {
      ...A ? {
        botId: A,
        displayName: u(A)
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
    const s = mp(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return zi(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const o = as.parse(e), i = o.id !== this.history.current.id, n = s && !i;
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
    const o = as.safeParse(e);
    if (!o.success || !yt(o.data).valid) return;
    const i = o.data, n = np(this.liveProjectBaseline, s, i), r = yt(n).valid ? n : Ia(s, i), d = this.adoptedExternalProposalIds.get(i.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (h) => !d.has(h.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(s, c), m = rs(s, c);
    if (m && this.choreographer.startChoreography(
      m,
      this.resolveChoreographyActor(s, c),
      !1
    ), u)
      this.replaceProjectDocument(c, !0);
    else {
      const h = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), I = { ...c, revision: h };
      this.history.patchSnapshots((x) => x === s ? I : x), this.publishedRevision = h, this.syncChoreographerLiveState(I), this.emit();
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
    return sp(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: zi(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: up(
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
      audioQc: pp(e),
      syncQc: hp(e),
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
    const o = nn.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((u) => u.id === o.id);
    r < 0 && s.matchByContentSha256 && o.contentSha256 && (r = n.findIndex(
      (u) => u.contentSha256 === o.contentSha256 && u.kind === o.kind
    ));
    const d = r < 0 ? [...n, o] : n.map(
      (u, m) => m !== r ? u : s.replaceExisting ? o : nn.parse({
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
    const o = nn.parse(e), i = Vl.parse(s), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((h) => h.id !== o.id),
      o
    ], d = [
      ...(n.consistencyLocks ?? []).filter((h) => h.id !== i.id),
      i
    ], c = Ni(r, d, {
      clipId: n.selectedClipId ?? void 0
    }), u = c.valid ? Oi(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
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
    const s = gu(e), i = [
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
    const o = fo(e, s), i = this.allocateNextRevision();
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
    const o = Zl.parse(e), i = Wl.parse(s), n = this.getAuthoritativeProject(), r = o.fps, d = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, u = dn.find(
      (E) => E.id === o.recommendedLutId
    ), m = u && !n.luts.some((E) => E.id === u.id) ? [...n.luts, u] : [...n.luts], h = m.some(
      (E) => E.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, I = n.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (J) => J.kind === "lut_3d" ? { ...J, params: { ...J.params, lutId: h } } : J
      )
    })), x = ro[0], k = /* @__PURE__ */ new Map();
    for (const E of [...x.assets, ...n.assetReferences ?? []])
      k.set(E.id, E);
    const v = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && k.set(v, {
      id: v,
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
    o.dominantPaletteHex.length > 0 && A.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const S = [...A.values()], B = Di({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), j = [
      ...(n.voiceProfiles ?? []).filter((E) => E.id !== B.id),
      B
    ], H = fo(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let U = 0;
    const l = o.shots.map((E) => {
      const J = Math.max(1, Math.round(E.durationSec * d)), je = {
        id: `clip_rep_${E.shotIndex + 1}`,
        name: `${String(E.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${E.framing} (${E.cameraMotion})`,
        sourceRange: Ge(
          re(0, r),
          re(J, r)
        ),
        timelineStart: re(U, r),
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
      return U += J, je;
    }), Q = Math.max(
      d,
      U > 0 ? U : Math.round(o.durationSec * d)
    ), N = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * d)
    ), F = [];
    let G = 0;
    for (let E = 0; E < Q; E += N)
      F.push({
        id: `beat_rep_${G + 1}`,
        time: re(E, r),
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
          re(de, r),
          re(J, r)
        ),
        text: E.onScreenText ?? E.voiceoverLine ?? E.visualSummary
      };
      return de += J, Ee;
    }), ke = n.tracks.map((E) => {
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
              timelineStart: re(0, r),
              sourceRange: Ge(
                re(0, r),
                re(Q, r)
              ),
              beatMarkers: F
            }
          ]
        };
      }
      return E.kind === "subtitle" && fe.length > 0 ? {
        ...E,
        clips: [
          ps.parse({
            ...E.clips[0] ?? {
              id: `clip_captions_${E.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: re(0, r),
            sourceRange: Ge(
              re(0, r),
              re(Q, r)
            ),
            subtitleCues: fe
          })
        ]
      } : E;
    }), ae = Ni(R, S, {
      clipId: l[0]?.id
    }), we = ae.valid ? Oi(ae, { tier: "builtin_baseline" }) : null, Re = this.allocateNextRevision(), D = {
      ...n,
      name: `${i.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: Re,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: m,
      nodeGraphs: I,
      tracks: ke,
      selectedClipId: l[0]?.id ?? n.selectedClipId,
      playhead: re(0, r),
      assetReferences: R,
      consistencyLocks: S,
      voiceProfiles: j,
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
    const s = this.getAuthoritativeProject(), o = ro.find((D) => D.id === e.assetPackId) ?? ro[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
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
    }), I = Di({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), x = [
      ...(s.voiceProfiles ?? []).filter((D) => D.id !== I.id),
      I
    ], k = fo(i, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? s.luts[0]?.id ?? null, R = v !== null ? dn.find((D) => D.id === v) : void 0, A = R && !s.luts.some((D) => D.id === R.id) ? [...s.luts, R] : [...s.luts], S = v !== null && A.some((D) => D.id === v) ? s.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: v } } : E
      )
    })) : s.nodeGraphs, B = s.settings.fps, j = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), H = ji(j, r, 48e3), U = $i({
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
    let N = {
      ...s,
      luts: A,
      nodeGraphs: S,
      tracks: l,
      assetReferences: u,
      consistencyLocks: m,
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
    const F = N.tracks.find((D) => D.kind === "video");
    let G = 0;
    F && !F.locked && F.clips.length > 0 && (G = Li(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(B))
    }).cuts.length, N = Ui(N, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(B)),
      tier: h.tier
    }));
    const de = N.tracks.find((D) => D.kind === "subtitle"), fe = N.tracks.find((D) => D.kind === "audio");
    if (de && !de.locked && de.clips[0] && fe?.clips[0]) {
      const D = Q.split(/[.!?。\n]+/).map((J) => J.trim()).filter((J) => J.length > 0), E = vu({
        scriptLines: D.length > 0 ? D : [Q],
        audioDurationSec: j,
        fps: B,
        videoTrackId: F?.id ?? "trk_v1",
        videoClipId: F?.clips[0]?.id ?? "clip_hook",
        audioTrackId: fe.id,
        audioClipId: fe.clips[0].id
      });
      E.ok && (N = yu(N, {
        trackId: de.id,
        clipId: de.clips[0].id,
        alignment: E
      }));
    }
    const ke = this.allocateNextRevision(), ae = {
      ...N,
      revision: ke
    };
    this.history.execute({
      label: `One-Click rough-cut (${h.tier}, ${i} LUFS)`,
      apply: () => ae
    }), this.publishedRevision = ke, this.lastCompiledReferencePack = h.pack;
    const we = {
      detectedBeats: U.markers.length,
      estimatedBpm: Math.round(U.estimatedBpm || r),
      snappedCuts: G,
      elapsedMs: Number(U.elapsedMs.toFixed(2)),
      tier: h.tier
    };
    this.lastBeatSnapReport = we, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Re = yt(ae);
    return {
      ok: !0,
      tier: h.tier,
      referencePack: h.pack,
      beatReport: we,
      targetLufs: i,
      voiceProfileId: I.id,
      invariantsValid: Re.valid,
      message: `Rough-cut ready via ${h.tier} (${U.markers.length} beats, ${G} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), o = s.settings.fps, i = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, n = s.tracks.find((j) => j.kind === "video"), r = s.tracks.filter((j) => j.kind === "audio"), d = r[0], c = r.find((j) => j.locked), u = r.reduce(
      (j, H) => j + H.clips.reduce((U, l) => U + l.beatMarkers.length, 0),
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
    const m = !!d?.clips.some((j) => j.beatMarkers.length > 0);
    let h = s, I = u, x = i, k = 0;
    if (!m || e.redetect) {
      const j = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), H = ji(j, i, 48e3), U = $i({
        samples: H,
        sampleRateHz: 48e3,
        fps: o
      });
      I = U.markers.length, x = Math.round(U.estimatedBpm || i), k = Number(U.elapsedMs.toFixed(2)), h = {
        ...h,
        tracks: h.tracks.map((l) => {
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
    const v = h.tracks.find((j) => j.kind === "video");
    let R = 0;
    v && !v.locked && v.clips.length > 0 && (R = Li(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, h = Ui(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), S = {
      ...h,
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
    const s = this.getAuthoritativeProject(), o = Bs(s);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = ro[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...i.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...i.locks], d = await this.consistencyEngine.compile({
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
            (v) => v.id !== o.id ? v : {
              ...v,
              takes: [...v.takes, h]
            }
          )
        }))
      })
    }), this.publishedRevision = I, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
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
    const s = qu(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Qu(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), o = s.reports[Ki];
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
    const i = this.getAuthoritativeProject(), n = o.targetClipId !== void 0 ? o.targetClipId : i.selectedClipId ?? null, r = o.targetTrackId ?? i.tracks.find((I) => I.clips.some((x) => x.id === n))?.id ?? i.tracks.find((I) => I.kind === "video")?.id, c = await new bu({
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
    for (const I of c.results) {
      const x = `take_${I.variant.id}`;
      if (m[I.variant.id] = {
        isMock: I.isMock,
        takeId: x,
        ...I.resolution ? {
          resolution: `${I.resolution.width}x${I.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: I.fallbackUsed
      }, I.variant.status === "succeeded" && n) {
        const k = Iu(I, c.batch, {
          takeId: x
        });
        u.push(
          ku({
            take: k,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (I) => ({
        ...I,
        revision: h,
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
    return Cu({
      template: e,
      hostDiscovery: lp(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, o = {}) {
    const i = this.getAuthoritativeProject(), n = typeof s == "string" ? dp(s, i) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        Ki,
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
    const s = this.getAuthoritativeProject(), o = Su({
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
                aeBridgeSchemaVersion: cp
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
    const r = rs(s, n);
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
      (s) => ea(s, e)
    );
  }
  duplicateTimeline(e = kt(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (o) => ta(o, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return kt(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (o) => sa(o, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (o) => oa(o, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => na(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (o) => ql(o, e, s)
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
      if (d instanceof ls)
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
    const s = re(Math.max(0, e.value), e.rate);
    if (this.playhead.value === s.value && this.playhead.rate === s.rate)
      return;
    const o = this.allocateNextRevision();
    this.playhead = s, this.publishedRevision = o, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (s) => ln(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => ln(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => ln(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (o) => fa(o, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => ip(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (o) => ap(o, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (o) => rp(o, e));
    if (s) {
      const o = Bs(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => kn(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const o = this.history.current.settings.fps, i = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => kn(n, e, re(i, o))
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
        const i = o.settings.fps, n = o.tracks.find((k) => k.id === e);
        if (!n)
          throw new ls(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new ls(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new ls(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
          throw new ls(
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
          for (const v of n.clips)
            k = Math.max(
              k,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          d = k;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((v) => {
          const R = v.timelineStart.value, A = R + v.sourceRange.duration.value;
          return R < d + r && A > d;
        }) && (c = {
          ...o,
          tracks: o.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((R) => R.timelineStart.value + R.sourceRange.duration.value > d ? {
                ...R,
                timelineStart: re(
                  R.timelineStart.value + r,
                  i
                )
              } : R)
            }
          )
        });
        const u = /* @__PURE__ */ new Set();
        for (const k of c.tracks)
          for (const v of k.clips) u.add(v.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let h = m, I = 2;
        for (; u.has(h); )
          h = `${m}_${I}`, I += 1;
        const x = {
          id: h,
          name: s.label,
          sourceRange: Ge(
            re(0, i),
            re(r, i)
          ),
          timelineStart: re(d, i),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Ge(
              re(0, i),
              re(r, i)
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
        return ws(c, e, x);
      }
    );
  }
  moveClip(e, s, o, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${o.value}`,
      (n) => ua(n, e, s, o, i)
    );
  }
  trimClip(e, s, o) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${o.value}`,
      (i) => mo(i, e, s, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => Pu(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => Tu(s, e)
    );
  }
  upsertSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${s}`,
      (i) => Mu(i, e, s, o)
    );
  }
  deleteSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${s}`,
      (i) => Ru(i, e, s, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, o) {
    const i = Ql.parse(o), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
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
    const r = o ? ra.parse(o) : void 0, d = this.allocateNextRevision();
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
    const r = pa.parse(s), d = ma(r), c = ha.parse({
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
          clips: h.clips.map((I) => I.id !== e ? I : {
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
    const n = ia.parse(s), r = this.allocateNextRevision();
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
    const n = Jl.parse(s), r = this.allocateNextRevision();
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
    const r = Xl.parse(s), d = xu(r), c = Yl.parse({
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
          clips: h.clips.map((I) => I.id !== e ? I : {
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
    ), r = this.history.current, d = r.nodeGraphs.find((h) => h.id === e), c = d?.nodes.find((h) => h.id === s && h.kind === "lut_3d");
    if (!d || !c || c.kind !== "lut_3d")
      return !1;
    const u = o !== null && !r.luts.some((h) => h.id === o) ? dn.find((h) => h.id === o) : void 0;
    if (o !== null && !r.luts.some((h) => h.id === o) && !u)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (h) => ({
        ...h,
        revision: m,
        luts: u && !h.luts.some((I) => I.id === u.id) ? [...h.luts, u] : h.luts,
        nodeGraphs: h.nodeGraphs.map(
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
  updateClipInspectParam(e, s, o) {
    const n = this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e);
    if (!n) return !1;
    const r = Array.isArray(n.metadata?.inspectParams) ? n.metadata.inspectParams : Array.isArray(n.metadata?.motionInspectParams) ? n.metadata.motionInspectParams : null;
    if (!r) return !1;
    const d = r.map(
      (h) => h && typeof h == "object" && h.name === s ? { ...h, value: o } : h
    ), c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString(), m = (h) => h.map((I) => ({
      ...I,
      clips: I.clips.map(
        (x) => x.id !== e ? x : {
          ...x,
          metadata: {
            ...x.metadata ?? {},
            inspectParams: d
          }
        }
      )
    }));
    return this.history.execute({
      label: `Patch motion param ${s}`,
      apply: (h) => {
        const I = m(h.tracks), x = h.activeTimelineId ?? h.timelines?.[0]?.id, k = h.timelines?.length ? h.timelines.map(
          (v) => v.id === x ? {
            ...v,
            tracks: m(v.tracks),
            updatedAt: u
          } : v
        ) : h.timelines;
        return {
          ...h,
          revision: c,
          tracks: I,
          ...k ? { timelines: k } : {}
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  applyWave4Project(e, s = "去气口/字幕剪辑") {
    const o = this.allocateNextRevision(), i = Math.max(1, e.settings?.fps ?? this.playhead.rate ?? 24);
    let n = 0;
    for (const h of e.tracks)
      for (const I of h.clips) {
        const x = It(I.timelineStart) + It(I.sourceRange.duration);
        x > n && (n = x);
      }
    const r = Math.max(0, It(this.playhead)), d = n > 0 ? Math.max(0, n - 1 / i) : 0, c = Math.max(0, Math.min(r, d)), u = re(Math.round(c * i), i), m = {
      ...e,
      revision: Math.max(o, e.revision),
      playhead: u
    };
    this.history.execute({
      label: s,
      apply: () => m
    }), this.playhead = u, this.selectedClipId && !m.tracks.some((h) => h.clips.some((I) => I.id === this.selectedClipId)) && (this.selectedClipId = m.selectedClipId ?? null), this.publishedRevision = m.revision, this.lastTimelineError = null, this.emit();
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
    return Cn(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const o = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${o.exportManifests.length + 1}`, r = Eu(
      { ...o, revision: i },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), d = Cn(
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
    const s = this.getAuthoritativeProject(), o = ed(s, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const n = o.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Qe[d], u = {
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
      apply: (I) => {
        const x = (I.pendingBotPatches ?? []).filter(
          (R) => R.patchId !== n.patchId
        ), k = (I.botPresence ?? []).filter(
          (R) => R.botId !== m.botId
        ), v = (I.botActions ?? []).slice(-49);
        return {
          ...I,
          revision: h,
          updatedAt: r,
          pendingBotPatches: [...x, n],
          botPresence: [...k, m],
          botActions: [...v, u],
          ...I.orcaConnection ? {
            orcaConnection: {
              ...I.orcaConnection,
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
      r = td(s, n, {
        timestamp: i
      });
    } catch (k) {
      const v = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = v, this.emit(), { ok: !1, error: v };
    }
    const d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = Qe[d], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: d,
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), h = r.pendingBotPatches ?? [], I = {
      ...r,
      revision: m,
      updatedAt: i,
      botPresence: (r.botPresence ?? []).filter(
        (k) => k.botId !== o.authorBotId && k.status !== "idle"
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
      apply: () => I
    }), this.publishedRevision = m, this.lastTimelineError = null;
    const x = rs(s, I);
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
      (d) => sd.parse(d)
    ), i = s ? od.parse(s) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = nd.parse({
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
    const s = id.parse(e), o = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = n.tracks.find((k) => k.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", u = d[0]?.id ?? "clip_hook", m = [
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
        botPresence: m,
        botActions: [...(k.botActions ?? []).slice(-46), ...h],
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
      schemaVersion: ad,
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
    const s = as.parse(e);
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
    const m = s.preserveLocalTracks ? o.tracks : e.tracks.map((k) => {
      const v = o.tracks.find((S) => S.id === k.id);
      if (!v) return k;
      const R = new Set(k.clips.map((S) => S.id)), A = v.clips.filter(
        (S) => !R.has(S.id)
      );
      return A.length === 0 ? k : {
        ...k,
        clips: [...k.clips, ...A]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, I = as.parse({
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
    if (!this.hasMeaningfulExternalSyncDiff(o, I)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = I), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(o, I) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => I
    }) : this.history.patchSnapshots((k) => k === o ? I : k), this.publishedRevision = h, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = I, this.projectLoadEpoch++, this.projectChatEpoch++);
    const x = rs(o, I);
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
    return rd(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), o = cd(s, e);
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
    }, r = ld(o, {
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
    const m = rs(o, c);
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
    const o = dd.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        const I = this.getAuthoritativeProject().permissionMode;
        return I === "generate_without_asking" || I === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(o)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const h = [...this.getCollaborationRoom().messages];
      for (const I of h) {
        if (!m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (S) => S.messageId === I.messageId
        ), k = x?.turnTrace?.actionExecution;
        if (!x || !k || (x.messageId.startsWith("msg_orca_history_") || x.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(x.messageId)) continue;
        if ((k.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          x.messageId,
          s,
          m
        ), !m()) break;
        const R = this.getCollaborationRoom().messages.find(
          (S) => S.messageId === I.messageId
        ), A = R?.turnTrace?.actionExecution;
        if (R && A?.pendingActions && lt(A) && !this.isConvergedBatchSettled(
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
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((k) => k.messageId === e), h = m?.turnTrace?.actionExecution;
          if (!m || !h || !h.pendingMediaAuthorizations?.some((k) => k.requestId === u.requestId))
            continue;
          const I = {
            type: "import_local_media",
            filePath: u.filePath,
            targetTrack: u.targetTrack,
            startFrame: u.startFrame,
            startSec: u.startSec,
            title: u.title,
            ...u.replaceTrack !== void 0 ? { replaceTrack: u.replaceTrack } : {}
          }, x = (k, v = !0) => {
            const R = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, S = A.turnTrace?.actionExecution ?? h, B = v ? (S.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== u.requestId) : S.pendingMediaAuthorizations ?? [], j = (S.pendingActions?.length ?? 0) + B.length;
            this.commitChatActions(R, A, {
              ...S,
              pendingMediaAuthorizations: B,
              proposalCount: j,
              skippedCount: S.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...S.warnings ?? [], k])],
              status: S.appliedCount > 0 ? "applied" : j > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const k = await s.prepareMedia(I, h.batchKey).catch((v) => ({
              error: v instanceof Error ? v.message : "无法核验本机素材。"
            }));
            if (!o()) break;
            if ("error" in k) {
              x(k.error, !0);
              continue;
            }
            if ("ready" in k && k.ready && s.importMedia) {
              const v = await s.importMedia(k.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!o()) break;
              if (!v.ok) {
                x(v.error, !0);
                continue;
              }
              const R = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((l) => l.messageId === m.messageId) ?? m, S = A.turnTrace?.actionExecution ?? h;
              if (!S.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const B = pn(
                R,
                [{ action: { ...I, filePath: k.filePath }, media: v.media }],
                u.requestId
              ), j = yt(B.project);
              if (!B.appliedCount || !j.valid) {
                x(
                  B.warnings[0] ?? j.issues[0]?.message ?? "无法插入目标轨道。",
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
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, Bi(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), o = ud.parse({
      ...s.budgetGuard ?? pd,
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
    const s = this.getAuthoritativeProject(), o = hd.parse({
      ...s.modelPoolConfig ?? bn,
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
    const o = this.getAuthoritativeProject().modelPoolConfig ?? bn;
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
      (n) => md({
        ...n,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), o = fd.parse({
      ...s.autoApprovePolicy ?? gd,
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
    const s = this.getAuthoritativeProject(), o = vd(s, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const i = o.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = as.parse({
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
    const s = this.getAuthoritativeProject(), o = Ai(s, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!o.ok) {
      if (o.replannedProposal && (this.activeExecutionPlan = o.replannedProposal), o.needsMeCard) {
        const h = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${o.code})`,
          apply: (I) => ({
            ...I,
            revision: h,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(I.pendingNeedsMeCards ?? []).filter(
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
        apply: (I) => ({
          ...I,
          revision: h,
          updatedAt: i,
          pendingNeedsMeCards: (I.pendingNeedsMeCards ?? []).filter(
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
    }, c = Ai(r, {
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
    const o = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await yd(i, o, {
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
        costLedger: [...h.costLedger ?? [], ...n.newLedgerEntries.map((I) => s?.get(I.stepId) ?? I)],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            Bi(h.costLedger)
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
        fingerprintSha256: an({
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
        fingerprintSha256: an({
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
        fingerprintSha256: an({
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
    ), n = i && e.length === 1 ? bd(o, i, e[0], s) : Id(o, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    const s = this.getAuthoritativeProject(), o = kd(s, e);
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
                sourcePatches: h.sourcePatches.map((I) => ({
                  ...I,
                  expectedRevision: c
                })),
                candidates: h.candidates.map((I) => ({
                  ...I,
                  patchPayload: {
                    ...I.patchPayload,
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
    const s = this.getAuthoritativeProject(), o = Cd(s, e);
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
    const s = Sd.parse(e), o = this.getAuthoritativeProject(), i = o.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === s.decisionId), r = n >= 0 ? i.map((m, h) => h === n ? s : m) : [...i, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = o.id;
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
      e.length > 0 ? e : wt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const o = this.getAuthoritativeProject(), i = o.collaborationRoom ?? bt(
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
    const r = lo(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return lo(no(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, o, i = !1) {
    if (!rt(o) || o.senderType !== "bot")
      return;
    const n = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), r = Bt(o), d = o.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = i ? io(
      o.senderType,
      o.senderId,
      no(o.content).displayText || o.content
    ) : void 0, m = s.filter((h) => {
      if (h.messageId === o.messageId || c?.has(h.messageId) || h.senderType !== "bot" || h.senderId !== o.senderId || At(h) || rt(h) || !fn(h)) return !1;
      const I = h.turnTrace?.turnId;
      if (!!(I && !I.startsWith("side_") && !I.startsWith("msg_orca_history_"))) {
        if (I !== d) return !1;
      } else if (!Rs(r, Bt(h)) || i && u && io(
        h.senderType,
        h.senderId,
        no(h.content).displayText || h.content
      ) !== u)
        return !1;
      return (Date.parse(h.createdAtIso) || 0) >= n - zt;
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
        const I = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...n.messages, ...d],
          h
        );
        if (I) {
          this.markTerminalHistoryPaired(r, I.messageId), this.recordConvergedLinks(r, [{
            fromId: h.messageId,
            fromTurnId: h.turnTrace?.turnId,
            toId: I.messageId,
            toTurnId: I.turnTrace?.turnId,
            fromBatchKey: ct(h),
            toBatchKey: ct(I)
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
      const I = h.collaborationRoom ?? bt(s, [], h.defaultResponderBotId);
      return {
        ...h,
        updatedAt: m,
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
      (P) => P.clips.map((L) => L.mediaRef.uri)
    ), r = (P) => P.messageId.startsWith("msg_orca_history_") || !!P.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (P) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(P.messageId))
        return !0;
      if (P.senderType !== "bot" || !P.content.trim()) return !1;
      const L = P.turnTrace?.state;
      if (!(L === void 0 || L === "done" || L === "blocked" || L === "interrupted")) return !1;
      const Z = Bt(P), X = Date.parse(P.createdAtIso) || 0, Y = P.turnTrace?.turnId, he = !!(Y && !Y.startsWith("side_") && !Y.startsWith("msg_orca_history_"));
      return i.messages.some((ee) => {
        if (ee.senderType !== "bot" || ee.senderId !== P.senderId || !rt(ee)) return !1;
        const ge = Bt(ee), te = ee.turnTrace?.startedAtMs ?? (Date.parse(ee.createdAtIso) || 0);
        if (ee.turnTrace?.state === "working")
          return he ? Y === ee.turnTrace?.turnId : Rs(ge, Z) && te <= X + zt;
        if (ee.turnTrace?.state === "done") {
          const V = ee.turnTrace.completedAtMs ?? (Date.parse(ee.createdAtIso) || te);
          return Rs(ge, Z) && te <= X + zt && X <= V + qi;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const P of e) {
      P.turnTrace?.turnId && c.set(P.messageId, P.turnTrace.turnId);
      const L = P.senderType === "bot" ? "assistant" : P.senderType, K = L === "assistant" ? rn(L, P.content) : null, Z = !!(P.readOnlySideChat || P.turnTrace?.turnId?.startsWith("side_")), X = !r(P) || d(P), Y = !Z && X && K && K.actions.length === 0 && K.warnings.length === 0 ? cn(K.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], he = P.turnTrace?.actionExecution?.pendingActions?.length ? P.turnTrace.actionExecution.pendingActions : K?.actions.length ? K.actions : Y, ee = lo(he);
      ee && u.set(P.messageId, ee);
    }
    const m = e.flatMap(({ turnTrace: P, ...L }) => {
      const K = L.senderType === "bot" ? "assistant" : L.senderType, Z = L.orcaChatId ?? P?.orcaChatId, X = Z ? { orcaChatId: Z } : {}, Y = {
        ...Z ? { orcaChatId: Z } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!(L.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const V = rn(K, L.content)?.content?.trim();
        if (!V) return [];
        const ce = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...Y
        } : void 0;
        return [vt.parse({
          ...L,
          ...X,
          readOnlySideChat: !0,
          content: V,
          ...ce ? { turnTrace: ce } : {}
        })];
      }
      if (K === "assistant" && s?.proposeActions) {
        const te = rn(K, L.content), V = P?.actionExecution?.pendingActions ?? te?.actions ?? [], ce = P?.actionExecution?.warnings ?? te?.warnings ?? [], Be = { ...L, turnTrace: P }, Xe = !r(Be) || d(Be), Ye = te && Xe && V.length === 0 && ce.length === 0 ? cn(te.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], dt = V.length > 0 ? V : Ye;
        if (te && (dt.length || ce.length)) {
          const Et = {
            batchKey: ds(L.messageId, L.messageId),
            appliedCount: 0,
            skippedCount: ce.length,
            proposalCount: dt.length,
            summaryZh: dt.length ? "待确认提案" : "未应用时间轴动作",
            status: dt.length ? "proposed" : "skipped",
            warnings: ce,
            pendingActions: dt
          };
          return [vt.parse({
            ...L,
            ...X,
            roomMessageId: te.roomMessageId ?? L.roomMessageId,
            content: te.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? L.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...Y,
              actionExecution: Et
            }
          })];
        }
      }
      const ee = Pd(K, L.content);
      if (!ee) return [];
      const ge = !!(P && (Z || P.state === "working"));
      return [vt.parse({
        ...L,
        ...X,
        ...ee,
        ...ge ? { turnTrace: { ...P, ...Y } } : {}
      })];
    });
    if (m.length === 0) return;
    const h = this.getAuthoritativeProject(), I = h.id, x = this.projectLoadEpoch, k = this.getCollaborationRoom(), v = (P) => {
      const L = this.getMessageActionPayload(I, P, u);
      return io(
        P.senderType,
        P.senderId,
        L ? JSON.stringify([P.content, L]) : P.content
      );
    }, R = ({ senderType: P, senderId: L, content: K }) => io(P, L, K), A = ({ senderType: P, senderId: L, roomMessageId: K }) => K && `${P}:${L}:${K.toLowerCase()}`, S = new Map(m.map((P) => [P.messageId, P])), B = new Map(k.messages.map((P) => [P.messageId, P])), j = k.messages.filter((P) => P.turnTrace?.state !== "working"), H = new Set(j.map(A)), U = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), F = (P, L, K) => {
      const Z = P.get(L);
      Z ? Z.push(K) : P.set(L, [K]);
    };
    for (const P of j) {
      const L = v(P), K = R(P);
      if (F(U, L, P), F(l, K, P), !P.roomMessageId || P.readOnlySideChat) {
        const Z = !!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(I, P, u));
        Z || F(Q, L, P), (P.readOnlySideChat || !Z) && F(N, K, P);
      }
    }
    const G = (P, L) => {
      if (L.senderType !== "bot" || !L.content.trim() || L.senderId !== P.senderId) return !1;
      const K = Bt(P), Z = Bt(L), X = P.turnTrace?.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Y = Date.parse(L.createdAtIso) || 0, he = At(L), ee = fn(L);
      if (rt(P)) {
        if (!ee || he && (!K || Z !== K)) return !1;
        const te = L.messageId.startsWith("vg_bot_") ? L.messageId.slice(7) : void 0, V = L.turnTrace?.turnId ?? c.get(L.messageId) ?? te;
        return V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_") ? V === P.turnTrace?.turnId : Rs(K, Z) && X <= Y + zt;
      }
      if (he) {
        if (!ee && L.turnTrace?.state !== "working") return !1;
        const te = !!(L.turnTrace?.turnId && L.turnTrace.turnId === P.turnTrace?.turnId);
        return (K && Z ? K === Z : !K && !Z || te) && X <= Y + zt;
      }
      return ee ? (!!(K && Z) && K === Z || R(L) === R(P)) && X <= Y + zt : !1;
    }, de = /* @__PURE__ */ new Set(), fe = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set(), ae = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Set(), Re = [], D = [];
    for (const P of m) {
      const L = B.get(P.messageId);
      if (L && L.turnTrace?.state !== "working") {
        ae.add(P.messageId);
        continue;
      }
      const K = A(P);
      if (K && H.has(K)) {
        ae.add(P.messageId);
        continue;
      }
      const Z = Date.parse(P.createdAtIso) || 0, X = v(P), Y = R(P), he = this.getMessageActionPayload(I, P, u), ee = K ? [
        ...Q.get(X) ?? [],
        ...he ? [] : N.get(Y) ?? []
      ] : [
        ...U.get(X) ?? [],
        ...P.readOnlySideChat ? l.get(Y) ?? [] : []
      ];
      if (ee.length > 0) {
        const V = k.messages.find((ce) => {
          if (ce.senderType !== "bot" || ce.turnTrace?.state !== "working" || S.has(ce.messageId) || we.has(ce.messageId) || !rt(ce) && !At(ce) || !G(ce, P)) return !1;
          const Be = ce.turnTrace.startedAtMs ?? (Date.parse(ce.createdAtIso) || 0);
          return Z < Be ? !1 : ee.every((Xe) => {
            const Ye = Xe.turnTrace?.completedAtMs ?? (Date.parse(Xe.createdAtIso) || 0);
            return Ye < Be && Z > Ye || this.isTerminalHistoryMessagePaired(I, Xe.messageId);
          });
        });
        if (!V) {
          ae.add(P.messageId);
          continue;
        }
        we.add(V.messageId);
      }
      if (!fn(P) || At(P)) continue;
      const ge = Bt(P), te = j.find((V) => {
        if (V.senderType !== "bot" || V.senderId !== P.senderId || At(V) || V.turnTrace?.state !== "done" || !rt(V) || V.roomMessageId && P.roomMessageId && V.roomMessageId.toLowerCase() !== P.roomMessageId.toLowerCase() || this.getMessageActionPayload(I, V, u) !== he) return !1;
        const Be = Bt(V), Xe = V.turnTrace.startedAtMs ?? (Date.parse(V.createdAtIso) || 0), Ye = V.turnTrace.completedAtMs ?? (Date.parse(V.createdAtIso) || Xe);
        return R(V) !== Y || !Rs(Be, ge) || Xe > Z + zt || Z > Ye + qi ? !1 : !k.messages.some(($e) => {
          if ($e.senderType !== "bot" || $e.turnTrace?.state !== "working" || S.has($e.messageId) || !rt($e) && !At($e)) return !1;
          const Et = $e.turnTrace.startedAtMs ?? (Date.parse($e.createdAtIso) || 0);
          return Et > Ye && Z >= Et && G($e, P);
        });
      });
      if (te) {
        ke.add(P.messageId), ae.add(P.messageId), this.markTerminalHistoryPaired(I, P.messageId);
        const V = ct(te), ce = ct(P);
        D.push({
          fromId: P.messageId,
          fromTurnId: P.turnTrace?.turnId,
          toId: te.messageId,
          toTurnId: te.turnTrace?.turnId,
          fromBatchKey: ce,
          toBatchKey: V
        }), this.isConvergedBatchSettled(h, [V], te) && Re.push(ce);
      }
    }
    const E = /* @__PURE__ */ new Set();
    for (const P of k.messages) {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || S.has(P.messageId)) continue;
      const L = rt(P);
      if (!At(P) && !L) continue;
      const K = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Z = m.filter((Y) => {
        if (ae.has(Y.messageId)) return !1;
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
        fromBatchKey: ct(P),
        toBatchKey: ct(X)
      }));
    }
    this.recordConvergedLinks(I, D);
    const J = de.size > 0 ? k.messages.filter((P) => !de.has(P.messageId)) : k.messages, Ee = new Map(J.map((P) => [P.messageId, P])), je = new Set(J.map(({ messageId: P }) => P)), _e = new Set(J.map(A)), Je = new Set(J.map(v)), Ke = new Set(J.map(R)), ze = new Set(
      J.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        if (!!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(I, P, u)) && !P.readOnlySideChat) return [];
        const K = [v(P)];
        return P.readOnlySideChat && K.push(R(P)), K;
      })
    ), Ce = /* @__PURE__ */ new Map(), hs = m.filter((P) => {
      if (ke.has(P.messageId)) return !1;
      const L = Ee.get(P.messageId);
      if (L)
        return (L.turnTrace?.state !== P.turnTrace?.state || L.content !== P.content || L.orcaChatId !== P.orcaChatId) && Ce.set(P.messageId, P), !1;
      const K = A(P), Z = v(P), X = R(P), Y = !!this.getMessageActionPayload(I, P, u), he = fe.has(P.messageId);
      return je.has(P.messageId) || K && _e.has(K) || !he && (K ? ze.has(Z) || !Y && ze.has(X) : Je.has(Z) || P.readOnlySideChat && Ke.has(X)) ? !1 : (je.add(P.messageId), _e.add(K), Je.add(Z), Ke.add(X), (!K || P.readOnlySideChat) && (ze.add(Z), P.readOnlySideChat && ze.add(X)), !0);
    });
    for (const P of [...hs, ...Ce.values()])
      this.recordMessageActionPayload(
        I,
        P.messageId,
        this.getMessageActionPayload(I, P, u)
      );
    if (hs.length || Ce.size > 0 || de.size > 0 || Re.length > 0) {
      const P = this.allocateNextRevision(), L = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((K) => {
        if (K.id !== I) return K;
        const Z = K.collaborationRoom ?? bt(
          wt(K.defaultResponderBotId),
          [],
          K.defaultResponderBotId
        ), X = de.size > 0 ? Z.messages.filter((ge) => !de.has(ge.messageId)) : Z.messages, he = [...Ce.size > 0 ? X.map((ge) => Ce.get(ge.messageId) ?? ge) : X, ...hs].map((ge) => ({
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
    const Es = () => this.isCurrentProject(I, x) && (s.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: L, readOnlySideChat: K } of m) {
      if (!Es()) break;
      if (K || L?.turnId?.startsWith("side_") || !lt(L?.actionExecution)) continue;
      const X = this.getCollaborationRoom().messages.find((Be) => Be.messageId === P);
      if (!X) continue;
      const Y = X.turnTrace?.actionExecution;
      if (!lt(Y) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(I, Y?.batchKey ?? "", ct(X)),
        X
      )) continue;
      const he = !!Y?.pendingActions?.some(({ type: Be }) => Be === "import_local_media"), ee = P.startsWith("msg_orca_history_") || !!L?.turnId?.startsWith("msg_orca_history_"), ge = fe.has(P) || !!this.pairedTerminalHistoryIds.get(I)?.has(P), te = ee && !ge;
      if (te && !he)
        continue;
      const V = te ? Y.pendingActions.filter(({ type: Be }) => Be === "import_local_media") : Y.pendingActions, ce = !te && (he ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        X,
        Y,
        V,
        ce ? s.importMedia : void 0,
        s.prepareMedia,
        !ce,
        Es
      );
    }
  }
  async receiveChatActionReply(e, s, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && rt(e) && !i.collaborationRoom?.messages.some((U) => U.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const r = !!(n && n.messageId !== e.messageId), d = ds(e.turnTrace.turnId, e.messageId), c = n ? ct(n) : void 0;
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
    const { displayText: m, actions: h, warnings: I } = no(e.content), x = h.length === 0 && I.length === 0 ? cn(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap((U) => U.clips.map((l) => l.mediaRef.uri))
    }) : h, k = lo(x);
    if (!x.length && !I.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = r && c ? c : d, R = i.permissionMode === "plan_only", A = R ? x : x.filter((U) => U.type === "propose_ai_generation"), S = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: I.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: I,
      pendingActions: A
    }, B = r && n ? n : e, j = B.turnTrace ?? e.turnTrace, H = {
      ...B,
      content: m || (r ? B.content : "已收到时间轴动作。"),
      turnTrace: {
        ...j,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : j.toolCalls,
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
    n && r?.pendingActions && lt(r) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, s, o);
  }
  async applySinglePendingMedia(e, s, o, i, n, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((ae) => ae.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((ae) => ae.requestId === s);
    if (!u || !m || !h) return { succeeded: !1 };
    const { filePath: I, targetTrack: x, startFrame: k, startSec: v, title: R, replaceTrack: A, parentDir: S } = h, B = {
      type: "import_local_media",
      filePath: I,
      targetTrack: x,
      startFrame: k,
      startSec: v,
      title: R,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, j = async (ae, we) => {
      const Re = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Re.collaborationRoom?.messages.find((Ce) => Ce.messageId === e) ?? u, E = D.turnTrace?.actionExecution ?? m, J = we ? await Vi([B], n, E.batchKey) : void 0;
      if (!d()) return { succeeded: !1 };
      const Ee = this.getAuthoritativeProject(), je = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Ee.collaborationRoom?.messages.find((Ce) => Ce.messageId === e) ?? D, _e = je.turnTrace?.actionExecution ?? E;
      if (!_e.pendingMediaAuthorizations?.some((Ce) => Ce.requestId === s))
        return { succeeded: !1 };
      const Je = J ? (_e.pendingMediaAuthorizations ?? []).filter((Ce) => Ce.requestId !== s).concat(J.pending) : _e.pendingMediaAuthorizations, Ke = [..._e.pendingActions ?? [], ...J?.ready ?? []], ze = Ke.length + (Je?.length ?? 0);
      return this.commitChatActions(Ee, je, {
        ..._e,
        pendingMediaAuthorizations: Je,
        pendingActions: Ke,
        proposalCount: ze,
        status: _e.appliedCount > 0 ? "applied" : ze ? "proposed" : "skipped",
        skippedCount: _e.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([..._e.warnings ?? [], ae, ...J?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = ep(c, h);
    if (H) return await j(H);
    const U = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!U.ok) return await j(U.error, U.refresh);
    const l = this.getAuthoritativeProject(), Q = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((ae) => ae.messageId === e) ?? u, N = Q.turnTrace?.actionExecution ?? m;
    if (!N.pendingMediaAuthorizations?.some((ae) => ae.requestId === s))
      return { succeeded: !1 };
    const F = pn(l, [{ action: B, media: U.media }], s), G = yt(F.project);
    if (!F.appliedCount || !G.valid)
      return await j(F.warnings[0] ?? G.issues[0]?.message ?? "无法插入目标轨道。");
    const de = (N.pendingMediaAuthorizations ?? []).filter((ae) => ae.requestId !== s), fe = (N.pendingActions?.length ?? 0) + de.length;
    let ke;
    return this.commitChatActions(F.project, Q, {
      ...N,
      pendingMediaAuthorizations: de,
      proposalCount: fe,
      appliedCount: N.appliedCount + F.appliedCount,
      summaryZh: F.summaryZh,
      status: "applied"
    }, () => {
      const ae = i({ requestId: s, authorizeDirectory: o });
      return ae.ok ? !0 : (ke = ae, !1);
    }), ke ? await j(ke.error, ke.refresh) : { succeeded: !0, parentDir: S };
  }
  async confirmChatMedia(e, s, o, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((k) => k.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((k) => k.requestId === s);
    if (!i || !r || !u || !m || !h) return;
    const I = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(I)) return;
    const x = () => this.isCurrentChatSession(d.id, c);
    try {
      const k = await this.applySinglePendingMedia(e, s, o, i, n, r, x);
      if (!k.succeeded || !o || !k.parentDir || !x()) return;
      const R = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], A = (j) => {
        const H = j.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, S = A(k.parentDir), B = R.filter((j) => j.requestId !== s && A(j.parentDir) === S).map((j) => j.requestId);
      for (const j of B) {
        if (!x()) break;
        const H = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, j, !1, i, n, r, x);
      }
    } finally {
      this.releaseBatchLocks(I);
    }
  }
  async confirmAllChatMedia(e, s, o, i, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((v) => v.messageId === e), m = u?.turnTrace?.actionExecution;
    if (!u || !m) return;
    const h = (m.pendingMediaAuthorizations?.length ?? 0) > 0, I = lt(m);
    if (!h && !I || h && (!o || !n)) return;
    const x = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(x)) return;
    const k = () => this.isCurrentChatSession(d.id, c);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((S) => S.requestId);
      for (const S of v) {
        if (!k()) break;
        const B = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(B, S, s, o, i, n, k);
      }
      if (!k()) return;
      const R = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId), A = R?.turnTrace?.actionExecution;
      R && A && A.pendingActions && lt(A) && await this.applyChatActionsUnlocked(R, A, A.pendingActions, r, i, !1, k);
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
      ds(s.turnTrace?.turnId ?? s.messageId, s.messageId),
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
      ds(e.turnTrace?.turnId ?? e.messageId, e.messageId),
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
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: m, pending: h, warnings: I } = await Vi(o, n, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: k, warnings: v } = r ? { edits: [], warnings: [] } : await Xu(m, i);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const R = this.resolvePostAwaitChatActionTarget(e, s);
    if (R.settled) return !0;
    const { current: A, canonical: S } = R;
    if (!S && this.convergedMessageTargets.get(A.id)?.has(e.messageId))
      return !0;
    const B = !!(S && S.messageId !== e.messageId), j = S?.turnTrace?.actionExecution ?? s, H = S ? B ? {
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
        actionExecution: j
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: j
      } : void 0
    } : {
      ...S,
      ...e,
      turnTrace: e.turnTrace ? {
        ...S.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: S.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : S.turnTrace
    } : e, U = pn(A, k, j.batchKey), l = r ? m : m.filter((G) => G.type === "propose_ai_generation"), Q = [...j.pendingMediaAuthorizations ?? [], ...h], N = l.length + Q.length, F = j.appliedCount + U.appliedCount;
    return this.commitChatActions(U.project, H, {
      ...j,
      appliedCount: F,
      proposalCount: N,
      pendingActions: l,
      pendingMediaAuthorizations: Q,
      skippedCount: j.skippedCount + I.length + v.length + U.skippedCount,
      warnings: [...j.warnings ?? [], ...I, ...v, ...U.warnings],
      summaryZh: U.appliedCount ? U.summaryZh : F ? j.summaryZh : N ? "待确认提案" : "未应用时间轴动作",
      status: F ? "applied" : N ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, o, i) {
    const n = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const v = yt(e);
      v.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...v.issues.map(({ code: R, message: A }) => `${R}: ${A}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !lt(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      ds(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [o.batchKey], h = (v, R) => {
      if (v.id !== e.id) return v;
      const A = v.collaborationRoom ?? { ...r, messages: [] }, S = { ...s, turnTrace: { ...s.turnTrace, actionExecution: R } };
      return {
        ...v,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...m])],
          messages: A.messages.some((B) => B.messageId === s.messageId) ? A.messages.map((B) => B.messageId === s.messageId ? S : B) : [...A.messages, S]
        }
      };
    }, I = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, x = h(n, I), k = as.parse(h(e, o));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(k), this.history.patchSnapshots((v) => h(v, I)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => k }, x), this.publishedRevision = d, this.selectedClipId = k.selectedClipId ?? null, this.playhead = { ...k.playhead }, o.status === "applied") {
        const v = rs(n, k);
        v && this.choreographer.startChoreography(
          v,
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
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((v) => v.messageId === e);
    if (!n?.turnTrace) return;
    const r = o?.preservePreviousMediaAuth !== !1, d = /* @__PURE__ */ new Map();
    if (r) {
      for (const v of n.turnTrace.intermediateMedia ?? [])
        v.authorized && v.playbackUrl && d.set(v.sourceUriOrPath, v);
      for (const v of n.turnTrace.activitySteps ?? [])
        for (const R of v.mediaItems ?? [])
          R.authorized && R.playbackUrl && !d.has(R.sourceUriOrPath) && d.set(R.sourceUriOrPath, R);
    }
    const c = (v) => {
      if (!r || v.authorized && v.playbackUrl) return v;
      const R = d.get(v.sourceUriOrPath);
      return R?.playbackUrl ? {
        ...v,
        authorized: !0,
        playbackUrl: R.playbackUrl,
        ...R.mimeType && !v.mimeType ? { mimeType: R.mimeType } : {},
        ...R.sizeBytes !== void 0 && v.sizeBytes === void 0 ? { sizeBytes: R.sizeBytes } : {}
      } : v;
    }, u = o?.trace ? {
      ...o.trace,
      ...o.trace.intermediateMedia ? { intermediateMedia: o.trace.intermediateMedia.map(c) } : {},
      ...o.trace.activitySteps ? {
        activitySteps: o.trace.activitySteps.map(
          (v) => v.mediaItems?.length ? { ...v, mediaItems: v.mediaItems.map(c) } : v
        )
      } : {}
    } : void 0, m = {
      ...n,
      content: o?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...u,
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
    if (m.content === n.content && JSON.stringify(m.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const h = vt.parse(m), I = this.allocateNextRevision(), x = (/* @__PURE__ */ new Date()).toISOString(), k = (v) => {
      const R = v.collaborationRoom;
      return v.id !== i.id || !R?.messages.some((A) => A.messageId === e) ? v : {
        ...v,
        revision: I,
        updatedAt: x,
        collaborationRoom: { ...R, messages: R.messages.map((A) => A.messageId === e ? h : A) }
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
    const r = i.messages, d = (e.turnTag ? [...r].reverse().find((m) => m.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (m) => m.senderType === "bot" && m.turnTrace?.state === "working" && (!e.botId || m.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], u = [...d.turnTrace.intermediateMedia ?? []];
    if (s) {
      const m = u.findIndex((h) => h.sourceUriOrPath === s.sourceUriOrPath);
      if (m >= 0 ? u[m] = { ...u[m], ...s } : u.push(s), e.phase === "media") {
        const h = `mcp_media_${e.eventId}`;
        c.some((I) => I.stepId === h) || c.push({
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
      const m = c.map((I) => I.kind === "tool" && I.toolName === e.toolName && I.state === "running").lastIndexOf(!0), h = {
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
      } : c.some((I) => I.stepId === h.stepId) || c.push(h);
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
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? gn(c, s) : c
    ) : [...n, gn(null, s)], d = i.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (u) => u.sourceUriOrPath === s.sourceUriOrPath ? gn(u, s) : u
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
      (v) => v.turnTrace?.needMeSnapshots?.some(
        (R) => (R.snapshotId ?? `${R.source}:${R.itemId ?? R.gateId ?? R.approvalId ?? R.sessionId ?? R.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((v) => v.senderType === "bot" && v.senderId === e.botId) : void 0) ?? [...c].reverse().find((v) => v.senderType === "bot");
    if (!u) {
      const v = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), R = vt.parse({
        messageId: `msg_needme_${po(`${r}:${o}`).slice(0, 12)}_${v}`,
        senderType: "system",
        senderId: e.botId ?? "orca-orchestration",
        senderName: e.botName ?? (e.botId || "Orca 协作审批"),
        content: `已确认「${e.title || e.question}」：${s}`,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: "desktop-standalone",
        createdAtIso: o,
        turnTrace: {
          turnId: `needme_${v}`,
          state: "done",
          toolCalls: [],
          activitySteps: [d],
          needMeSnapshots: [n],
          completedAtMs: Date.parse(o) || Date.now()
        }
      }), A = this.allocateNextRevision(), S = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((B) => {
        if (B.id !== i.id) return B;
        const j = B.collaborationRoom ?? bt(
          wt(B.defaultResponderBotId),
          [],
          B.defaultResponderBotId
        );
        return {
          ...B,
          revision: A,
          updatedAt: S,
          collaborationRoom: {
            ...j,
            messages: [...j.messages, R]
          }
        };
      }), this.publishedRevision = A, this.syncChoreographerLiveState(), this.emit();
      return;
    }
    const m = u.turnTrace ?? {
      turnId: u.messageId,
      state: "done"
    }, h = [...m.needMeSnapshots ?? []], I = h.findIndex(
      (v) => (v.snapshotId ?? `${v.source}:${v.itemId ?? v.gateId ?? v.approvalId ?? v.sessionId ?? v.question}`) === r
    );
    I >= 0 ? h[I] = n : h.push(n);
    const x = [...m.activitySteps ?? []], k = x.findIndex((v) => v.stepId === d.stepId);
    k >= 0 ? x[k] = d : x.push(d), this.updateCollaborationMessageTurnState(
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
    if (!e.collaborationRoom) return e;
    const o = this.hasActivePendingTracker ? 6e4 : 15 * 6e4, i = new Set(this.teamLiveStatus.filter((u) => u.state === "idle").map((u) => u.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...i.size > 0 ? { idleBotIds: i } : {},
      nowMs: s,
      staleThresholdMs: o
    }), r = n ?? e.collaborationRoom.messages, c = yp(r) ?? n;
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
      const m = !!s.idleBotIds?.has(c.senderId), h = u.orcaChatId ? s.activeWorkingChatIds?.has(u.orcaChatId) : !1, I = s.activeWorkingChatIds !== void 0 && !h, x = u.startedAtMs === void 0, k = u.startedAtMs !== void 0 && i - u.startedAtMs > n;
      if (!m && !I && !x && !k)
        return c;
      r = !0;
      const v = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !u.activitySteps?.length && u.toolCalls.length === 0, R = v || k ? u.startedAtMs ?? i : i, A = u.startedAtMs !== void 0 ? Math.max(u.startedAtMs, R) : R, S = {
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
      return vt.parse({
        ...c,
        content: v ? "上次会话已结束，当前无运行中任务" : c.content,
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
    const o = s.length > 0 ? s : wt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = In(e.content), n = ho(i), r = n ? bt() : this.getCollaborationRoom(o), d = !n && r.roomMode === "local_builtin_studio", c = Td(r, o, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", h = `msg_u_${po(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, I = vt.parse({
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
      const N = d ? Md : "消息未发送，请通过 Orca 对话连接发送。", F = {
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
      return this.appendCollaborationMessages([I, F], o), {
        ok: !0,
        statusCode: 200,
        userMessage: I,
        replyMessage: F,
        routedToBotIds: I.routedToBotIds,
        summaryZh: N
      };
    }
    const x = c.routedToBotIds[0], v = o.find((N) => N.botId === x)?.displayName ?? "分镜导演", R = Date.now();
    let A, S = "", B = "ovs.timeline.inspect", j = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const N = this.runDemoCostApprovalScenario();
      B = "ovs_plan_execution", j = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}`, S = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const N = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), F = c.slashCommand === "/grade" ? N || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? N || "副歌重拍再卡紧一点" : N || "优化当前片段节奏与画面表现", G = this.dispatchNaturalLanguageInstruction(F);
      A = G.patch?.patchId, B = G.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", j = G.summaryZh, S = G.summaryZh;
    }
    const H = Math.max(4, Date.now() - R), U = `msg_b_${po(`${h}:${x}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, Q = vt.parse({
      messageId: U,
      senderType: "bot",
      senderId: x,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${S}` : S,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${U}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${l > 0 ? `，读取 ${l} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${l > 0 ? `，已关联 ${l} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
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
            outputSummary: j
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
    return Ld(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ud(e, this.getAuthoritativeProject());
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
function vn(y, e) {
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
async function Xi(y, e, s, o) {
  const i = e?.turnTrace?.actionExecution;
  e && i && lt(i) && y.getSnapshot().project.permissionMode !== "plan_only" && (await o?.(), await y.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function Ip(y, e, s, o) {
  const i = Math.max(1, s), n = Math.max(1, Math.floor(o)), r = Math.max(0, Math.floor(y)) % n, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (r + d) % n;
}
const He = [];
function q(y) {
  const e = b.useRef(y);
  return e.current = y, b.useCallback((...s) => e.current(...s), []);
}
async function kp(y) {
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
        statusMessage: u.message && /[\u4e00-\u9fff]/.test(u.message) ? m.length > 0 && !m.every((I) => u.message.includes(I)) ? `${u.message}（${m.join(" · ")}）` : u.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: us(u.message ?? "", u.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: us(c)
    };
  }
}
const uo = 10 * 6e4, Cp = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, yn = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: xd,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Yi({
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
  initialTeamWizardTab: I = "import-group",
  initialProvisioningMode: x = "safe_bridge_guided",
  initialExistingGroups: k,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: R = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: S,
  initialVirtualGroupRelayStatus: B = null,
  initialTheme: j = "dark",
  botClockNowMs: H
} = {}) {
  const U = b.useMemo(
    () => Rd(s),
    [s]
  ), l = b.useMemo(
    () => y ?? new bp(),
    [y]
  ), Q = b.useRef(null), [N, F] = b.useState(
    () => l.getSnapshot()
  ), [G, de] = b.useState(o), [fe, ke] = b.useState(j), [ae, we] = b.useState(
    r
  ), [Re, D] = b.useState(0), E = Nu(Q, {
    leftHubActive: U.embedBotChat,
    rightDrawerOpen: ae
  }), [J, Ee] = b.useState(
    d
  ), [je, _e] = b.useState(
    c
  ), [Je, Ke] = b.useState(!1), [ze, Ce] = b.useState(!1), [hs, Es] = b.useState([]), [P, L] = b.useState(!1), [K, Z] = b.useState(null), [X, Y] = b.useState(!1), [he, ee] = b.useState(null), [ge, te] = b.useState(!1), V = b.useRef(0), ce = b.useRef(0), [Be, Xe] = b.useState(!0), [Ye, dt] = b.useState(!1), [$e, Et] = b.useState(!1), [js, Vt] = b.useState(
    v
  ), [go, vo] = b.useState(
    m
  ), [Sa, Le] = b.useState(null), [Pa, Ve] = b.useState("info"), [Ta, Ct] = b.useState(null), [Ma, ms] = b.useState(() => /* @__PURE__ */ new Set()), yo = b.useRef(/* @__PURE__ */ new Set()), [bo, xn] = b.useState(
    h
  ), [Ra, xa] = b.useState(I), [St, Io] = b.useState(x), [_n, Bn] = b.useState(() => k ?? []), [_a, An] = b.useState(!1), [Ba, Zt] = b.useState(!1), [ko, Aa] = b.useState(null), fs = b.useRef(0), ut = b.useRef(/* @__PURE__ */ new Set()), [wn, Ns] = b.useState(
    () => /* @__PURE__ */ new Set()
  ), Co = e?.onProviderNeedsMeCard;
  b.useEffect(() => {
    if (!Co) return;
    const t = Co((a) => {
      l.upsertPendingNeedsMeCard(a);
    });
    return () => {
      t?.();
    };
  }, [Co, l]);
  const So = e?.onVaultBalanceUpdated;
  b.useEffect(() => {
    if (!So) return;
    const t = So((a) => {
      Vs((p) => {
        const f = p.find((C) => C.providerId === a.providerId);
        if (f?.lastBalance && Date.parse(f.lastBalance.checkedAtIso) > Date.parse(a.balance.checkedAtIso))
          return p;
        const g = a.record ?? (f ? { ...f, lastBalance: a.balance } : null);
        return g ? [...p.filter((C) => C.providerId !== a.providerId), g] : p;
      });
    });
    return () => {
      t?.();
    };
  }, [So]);
  const wa = b.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), Ea = b.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), Os = (t) => {
    fs.current++, Aa(t);
  }, [ja, et] = b.useState(null), [Na, pt] = b.useState("info"), [Oa, Po] = b.useState(!1), [Da, To] = b.useState(!1), [$a, tt] = b.useState(null), [En, Mo] = b.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [jn, Nn] = b.useState(), Wt = b.useRef(), [La, Ua] = b.useState(
    null
  );
  b.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !t && a && typeof a.healthy == "boolean" && Ua(a);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [Fa, Ha] = b.useState(null), [Ro, On] = b.useState({}), [Ga, Ka] = b.useState([]), [Ae, za] = b.useState("local"), [xo, _o] = b.useState([]), [Va, Dn] = b.useState(!1), [Bo, Ds] = b.useState([]), [Za, $n] = b.useState(!1), [ht, Ao] = b.useState(null), [jt, qt] = b.useState(null), [gs, Qt] = b.useState(null), [Wa, Jt] = b.useState(!1), [qa, $s] = b.useState([]), [Qa, Ls] = b.useState({}), [Ja, Ln] = b.useState(!1), [Us, Xa] = b.useState(!1), [Ya, wo] = b.useState(!1), [er, Un] = b.useState("soul"), [tr, Fn] = b.useState(null), [Eo, Fs] = b.useState(B), st = b.useRef(0), Hn = b.useRef(null), Se = b.useRef(/* @__PURE__ */ new Map()), Hs = b.useRef(() => {
  });
  b.useEffect(() => {
    const t = Hn.current;
    t !== null && (t.projectId !== N.project.id || t.epoch !== N.projectChatEpoch || t.store !== l) && (st.current += 1, Fs(null)), Hn.current = {
      projectId: N.project.id,
      epoch: N.projectChatEpoch,
      store: l
    };
    const a = Se.current;
    return () => {
      a.clear(), Se.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [N.project.id, N.projectChatEpoch, l]);
  const [sr, or] = b.useState([]), [Ie, Gs] = b.useState(
    () => A && A.length > 0 ? A : wt(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [nr, Gn] = b.useState(
    void 0
  ), [jo, No] = b.useState(
    i
  ), [Xt, Ks] = b.useState(
    n
  ), [ir, ar] = b.useState(null), [rr, Kn] = b.useState("otio"), [Nt, cr] = b.useState(!1), [ot, We] = b.useState(
    u
  ), [lr, dr] = b.useState(50), [Ot, mt] = b.useState(null), [vs, Dt] = b.useState(null), [zs, Ue] = b.useState(!1), [Oo, zn] = b.useState(!1), [ur, Vs] = b.useState([]), [Vn, Zn] = b.useState(!1), [Do, $o] = b.useState(!1), [ys, Zs] = b.useState(() => ({
    scopeKey: "",
    items: He,
    truncated: !1,
    loading: !1,
    error: null
  })), Lo = b.useRef(0), Pt = b.useRef(null), [se, Tt] = b.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Pe = b.useRef(se);
  Pe.current = se;
  const Me = `${N.project.id}\0${se ?? ""}`, ye = b.useRef(Me);
  ye.current = Me;
  const [Wn, nt] = b.useState(() => ({ scopeKey: Me, urls: {} })), bs = Wn.scopeKey === Me ? Wn.urls : {}, ue = b.useRef(bs);
  ue.current = bs;
  const [qn, Uo] = b.useState(() => ({ scopeKey: Me, statuses: {} })), pr = qn.scopeKey === Me ? qn.statuses : {}, Ws = b.useCallback((t) => {
    if (t.length === 0) return;
    const a = ye.current;
    ue.current = { ...ue.current, ...Object.fromEntries(t) }, nt((p) => {
      const f = p.scopeKey === a ? p.urls : {};
      return {
        scopeKey: a,
        urls: { ...f, ...Object.fromEntries(t) }
      };
    });
  }, []), hr = b.useCallback(
    async (t, a) => {
      const p = ye.current, f = ue.current[t];
      f && cs.evictByUrl(f);
      const g = (C) => {
        if (ye.current !== p) return;
        const T = ue.current[t];
        if (C) {
          if (T && T !== C && cs.evictByUrl(T), T === C) return;
          ue.current = { ...ue.current, [t]: C }, nt((M) => {
            if (ye.current !== p) return M;
            const O = M.scopeKey === p ? M.urls : {};
            return O[t] === C ? M : { scopeKey: p, urls: { ...O, [t]: C } };
          });
          return;
        }
        if (T && cs.evictByUrl(T), !(t in ue.current)) return;
        const _ = { ...ue.current };
        delete _[t], ue.current = _, nt((M) => {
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
          return ye.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(C.playbackUrl), C);
        }
        if (e.resolveMediaPlaybackUrl) {
          const C = await e.resolveMediaPlaybackUrl(t);
          return ye.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(C ?? null), C ? { uri: t, playbackUrl: C } : { uri: t, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: t, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (C) {
        g(null);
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
  ), [Qn, qe] = b.useState(), Yt = b.useRef(!1), qs = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), a = [
      ...N.project.tracks,
      ...(N.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of a)
      for (const f of p.clips)
        for (const g of [f.mediaRef, ...f.takes.map((C) => C.mediaRef)])
          g.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(g.uri) && t.add(g.uri);
    return t;
  }, [N.project.tracks, N.project.timelines]), Fo = b.useMemo(
    () => [...qs].sort().join("\0"),
    [qs]
  ), Qs = b.useRef(qs);
  Qs.current = qs, b.useEffect(() => {
    ue.current = {}, nt(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, urls: {} }
    ), Uo(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, statuses: {} }
    );
  }, [Me]), b.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== ye.current || !Qs.current.has(t.originalUri)) return;
        const a = ye.current, p = ue.current[t.originalUri];
        p && p !== t.proxyUrl && cs.evictByUrl(p), ue.current = { ...ue.current, [t.originalUri]: t.proxyUrl }, nt((f) => {
          const g = f.scopeKey === a ? f.urls : {};
          return g[t.originalUri] === t.proxyUrl ? f : {
            scopeKey: a,
            urls: { ...g, [t.originalUri]: t.proxyUrl }
          };
        }), Uo((f) => {
          const g = f.scopeKey === a ? f.statuses : {};
          return g[t.originalUri] === "ready" ? f : {
            scopeKey: a,
            statuses: { ...g, [t.originalUri]: "ready" }
          };
        });
      });
  }, [e]), b.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((t) => {
        if (t.projectScope && t.projectScope !== ye.current || !Qs.current.has(t.originalUri)) return;
        const a = ye.current;
        if (Uo((p) => {
          const f = p.scopeKey === a ? p.statuses : {};
          return f[t.originalUri] === t.status ? p : {
            scopeKey: a,
            statuses: { ...f, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const p = ue.current[t.originalUri];
          p && p !== t.proxyUrl && cs.evictByUrl(p), ue.current = { ...ue.current, [t.originalUri]: t.proxyUrl }, nt((f) => {
            const g = f.scopeKey === a ? f.urls : {};
            return g[t.originalUri] === t.proxyUrl ? f : {
              scopeKey: a,
              urls: { ...g, [t.originalUri]: t.proxyUrl }
            };
          });
        }
      });
  }, [e]), b.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((t) => {
        if (t.projectScope && t.projectScope !== ye.current || (sn.current(), !Qs.current.has(t.originalUri))) return;
        const a = ye.current, p = ue.current[t.originalUri];
        if (p && p !== t.playbackUrl && cs.evictByUrl(p), t.playbackUrl) {
          if (ue.current[t.originalUri] === t.playbackUrl) return;
          ue.current = { ...ue.current, [t.originalUri]: t.playbackUrl }, nt((f) => {
            if (ye.current !== a) return f;
            const g = f.scopeKey === a ? f.urls : {};
            return {
              scopeKey: a,
              urls: { ...g, [t.originalUri]: t.playbackUrl }
            };
          });
        } else {
          if (!(t.originalUri in ue.current)) return;
          const f = { ...ue.current };
          delete f[t.originalUri], ue.current = f, nt((g) => {
            if (ye.current !== a) return g;
            const C = g.scopeKey === a ? g.urls : {};
            if (!(t.originalUri in C)) return g;
            const T = { ...C };
            return delete T[t.originalUri], { scopeKey: a, urls: T };
          });
        }
      });
  }, [e]), b.useEffect(() => {
    if (!e || !Fo) return;
    const a = Fo.split("\0").filter(Boolean).filter((C) => !ue.current[C]);
    if (a.length === 0) return;
    let p = !0;
    const f = Me, g = (C) => {
      !p || C.length === 0 || nt((T) => {
        if (ye.current !== f) return T;
        const _ = T.scopeKey === f ? T.urls : {};
        return {
          scopeKey: f,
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
        g(T);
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
        g(_);
      });
    }
    return () => {
      p = !1;
    };
  }, [e, Fo, Me]), b.useEffect(() => {
    if (Xt) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      t && zn(a);
    }).catch(() => {
      t && zn(!1);
    }), () => {
      t = !1;
    };
  }, [e, Xt]);
  const Ho = b.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const a = await e.fetchVaultProviderBalance(t), p = a.lastBalance ?? a.balance;
      Vs((f) => {
        const g = f.find((T) => T.providerId === t), C = a.record ?? (g ? { ...g, lastBalance: p } : null);
        return C ? [...f.filter((T) => T.providerId !== t), C] : f;
      });
    },
    [e]
  ), [mr, Jn] = b.useState(!1), [fr, ne] = b.useState(null), [gr, le] = b.useState(null), [Ne, $t] = b.useState(
    R
  ), [Xn, Mt] = b.useState(!1), [vr, yr] = b.useState(null), [Yn, Lt] = b.useState(null), [br, es] = b.useState(!1), [Ir, Oe] = b.useState(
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
    const a = e.subscribeProjectSync((g) => {
      l.mergeExternalProjectDocument(g);
    }), p = e.subscribeProjectFileChanges?.((g) => {
      g.filePath && Tt(g.filePath), g.project ? (g.liveSession ? l.applyLiveProjectDocument(g.project) : l.mergeExternalProjectDocument(g.project), Lt(`已同步外部更新：${g.filePath.split(/[/\\]/).pop()}`), sn.current()) : g.error && l.setOrcaConnection({
        liveSyncPhase: g.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: g.error
      }, !1);
    }), f = e.onThemeChange((g) => {
      ke(g);
    });
    return e.discoverStudioBots && !A ? (Mt(!0), e.discoverStudioBots({ activeProjectPath: se }).then((g) => {
      if (!t) return;
      Wt.current = g.groupBindingSignature;
      const C = Array.isArray(g?.discoveredBots) ? g.discoveredBots : [];
      $t(g), Gs(C), Gn(g?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!g?.runtimeReachable,
        connectedBotNames: C.filter(wi).map((T) => T.botId)
      }, !1), l.syncDiscoveredStudioBots(C);
    }).catch(() => {
      t && $t(yn);
    }).finally(() => {
      t && Mt(!1);
    })) : e.probeOrcaHost && !R && (Mt(!0), e.probeOrcaHost().then((g) => {
      t && ($t(g), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable
      }, !1));
    }).catch(() => {
      t && $t(yn);
    }).finally(() => {
      t && Mt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((g) => {
      t && (yr(g), g.boundProjectPath && (Pe.current = g.boundProjectPath, Tt(g.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, a(), p?.(), f();
    };
  }, [e, l, R]), b.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && Ne?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      t && Array.isArray(a) && Ka(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ne?.runtimeReachable ? (Dn(!0), e.listInstalledAgentEngines({ environmentId: Ae }).then((a) => {
      !t || !Array.isArray(a) || (_o(a), a.length > 0 && Ao(
        (p) => p && a.some((f) => f.agentId === p) ? p : a.find((f) => f.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      t && _o([]);
    }).finally(() => {
      t && Dn(!1);
    })) : Ne?.runtimeReachable || (_o([]), Ds([])), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Ae]), b.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ne?.runtimeReachable || !ht) {
      Ds([]);
      return;
    }
    let t = !0;
    return $n(!0), e.listAgentEngineModels({
      environmentId: Ae,
      agentId: ht
    }).then((a) => {
      if (!t || !Array.isArray(a)) return;
      Ds(a);
      const p = a.find((f) => f.modelId === jt) ?? a.find((f) => f.isDefault) ?? a[0];
      p ? (qt(p.modelId), Qt(
        (f) => f && p.efforts.includes(f) ? f : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (qt(null), Qt(null));
    }).catch(() => {
      t && Ds([]);
    }).finally(() => {
      t && $n(!1);
    }), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Ae, ht]), b.useEffect(() => {
    if (typeof window > "u") return;
    const t = (a) => {
      const p = a.target, f = !!(p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable));
      if ((a.metaKey || a.ctrlKey) && a.shiftKey && a.key.toLowerCase() === "l") {
        const g = !!p?.closest?.('[data-testid="resource-library-drawer"]');
        if (!f || g) {
          a.preventDefault(), $o((C) => !C);
          return;
        }
      }
      f || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "o" ? (a.preventDefault(), Si()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? l.redo() : l.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), b.useEffect(() => {
    if (typeof window > "u" || E.expandedZone === "none") return;
    const t = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (T) => {
      if (!T || typeof HTMLElement > "u" || !(T instanceof HTMLElement)) return !1;
      const _ = T.tagName;
      return _ === "INPUT" || _ === "TEXTAREA" || _ === "SELECT" || T.isContentEditable ? !0 : !!T.closest?.('[contenteditable="true"]');
    }, f = (T) => {
      if (!T || typeof Element > "u" || !(T instanceof Element)) return !1;
      if (T.closest?.(t))
        return !0;
      try {
        if (T.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, g = () => {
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
      T.key === "Escape" && (T.defaultPrevented || jo || Xt || go || bo || J || je || Je || js || ze || Do || p(T.target) || f(T.target) || typeof document < "u" && (p(document.activeElement) || f(document.activeElement)) || g() || (T.preventDefault(), E.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", C, !1), () => window.removeEventListener("keydown", C, !1);
  }, [
    E.expandedZone,
    E.restoreExpandedZone,
    jo,
    Xt,
    go,
    bo,
    J,
    je,
    Je,
    js,
    ze,
    Do
  ]);
  const ei = b.useRef(N.projectLoadEpoch);
  b.useEffect(() => {
    ei.current !== N.projectLoadEpoch && (ei.current = N.projectLoadEpoch, Ue(!1), qe(void 0));
  }, [N.projectLoadEpoch]), b.useEffect(() => {
    if (!zs) return;
    const t = Math.max(1, N.project.settings.fps), a = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), f = p();
    let g = a, C = 0, T = !1;
    const _ = () => {
      if (T) return;
      const M = Math.max(1, Ku(l.getSnapshot().project, 15)), O = Ip(a, p() - f, t, M);
      O !== g && (g = O, l.scrubPlayhead(re(O, t))), C = requestAnimationFrame(_);
    };
    return C = requestAnimationFrame(_), () => {
      T = !0, cancelAnimationFrame(C);
    };
  }, [zs, N.project.settings.fps, N.project.activeTimelineId, l]);
  const { project: w } = N, ts = w.costLedger?.length ?? 0, Js = b.useRef({
    projectId: w.id,
    count: ts
  });
  b.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((a) => {
      t && Vs(
        (p) => a.records.map((f) => {
          const g = p.find((C) => C.providerId === f.providerId);
          return g?.lastBalance && g.maskedPreview === f.maskedPreview && (!f.lastBalance || Date.parse(g.lastBalance.checkedAtIso) > Date.parse(f.lastBalance.checkedAtIso)) ? { ...f, lastBalance: g.lastBalance } : f;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, Xt]), b.useEffect(() => {
    const t = Js.current;
    if (t.projectId !== w.id) {
      Js.current = { projectId: w.id, count: ts };
      return;
    }
    if (ts <= t.count) {
      Js.current = { projectId: w.id, count: ts };
      return;
    }
    const a = (w.costLedger ?? []).slice(t.count);
    Js.current = { projectId: w.id, count: ts }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && a.some(
      (p) => p.providerId === "fal" && (p.actualCostUsd ?? 0) > 0
    ) && Ho("fal").catch(() => {
    });
  }, [
    w.id,
    w.costLedger,
    ts,
    e,
    Ho
  ]);
  const Rt = Bs(w), Go = Rt?.id === Qn?.clipId ? Rt?.takes.find((t) => t.id === Qn?.takeId) : void 0, kr = Rt && Go ? { ...Rt, mediaRef: Go.mediaRef } : Rt, ti = w.nodeGraphs.find((t) => t.id === Rt?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, Is = w.pendingBotPatches ?? He, Ko = async (t) => {
    if (!(Vn || !e?.importMediaFiles)) {
      Zn(!0);
      try {
        const a = await e.importMediaFiles(t);
        if (!a.length || l.getSnapshot().project.id !== w.id) return;
        if (l.importMediaFiles(a)) {
          Ws(a.map((f) => [f.filePath, f.playbackUrl]));
          const p = Bs(l.getSnapshot().project);
          p && l.scrubPlayhead(p.timelineStart), ne(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        le(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        Zn(!1);
      }
    }
  }, si = (t, a) => {
    const p = t.takeCandidates ?? [];
    l.addFalTakeCandidates(p, a), Ws(
      p.flatMap((f) => {
        const g = t.playbackUrls?.[f.id];
        return g ? [[f.mediaRef.uri, g]] : [];
      })
    );
  }, Cr = async (t) => {
    if (!Oo || !e?.falRunQueue || Yt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Yt.current = !0;
    try {
      const a = await e.falRunQueue(t);
      return a.ok && l.getSnapshot().project.id === t.projectId && (a.ledgerEntry && l.recordExternalGenerationCost(a.ledgerEntry), si(a, t.durationSec ?? 5)), a;
    } finally {
      Yt.current = !1;
    }
  }, Sr = async () => {
    if (Yt.current) return;
    const a = l.getSnapshot().activeExecutionPlan?.steps.some((T) => T.enabledByUser && !T.cacheHit && T.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Oo || !a) {
      const T = await l.executeActivePlanDemo();
      T && ne(`离线演示 · ${T.messageZh}`);
      return;
    }
    const p = w.modelPoolConfig ?? bn, f = Nd(p.customFalEndpoints).filter((T) => T.modality === "video" && p.enabledModelIds.includes(T.modelId));
    Yt.current = !0;
    const g = [];
    let C = "";
    try {
      ne("正在生成真实候选镜头…");
      const T = await l.executeActivePlanWithFal(async (_, M) => {
        const O = f.find((W) => W.modelId === _.providerId) ?? f.find((W) => W.category === "text-to-video");
        if (!O)
          return C = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: C } };
        const z = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), $ = M?.params, oe = await e.falRunQueue({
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
        return oe.ok ? g.push({ result: oe, durationSec: z }) : C = oe.messageZh, {
          ledger: oe.ledgerEntry,
          result: {
            ok: oe.ok,
            actualCostUsd: oe.settledCostUsd,
            outputUri: oe.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: oe.messageZh
          }
        };
      });
      if (l.getSnapshot().project.id !== w.id) return;
      for (const _ of g) si(_.result, _.durationSec);
      ne(C || T?.messageZh || "生成任务未完成。");
    } catch (T) {
      le(T instanceof Error ? T.message : "无法执行生成计划。");
    } finally {
      Yt.current = !1;
    }
  }, Ut = w.pendingNeedsMeCards ?? He, oi = w.conflictSessions ?? He, ni = w.conflictAuditLog ?? He, Pr = w.rolledBackAuditIds ?? He, Tr = b.useMemo(
    () => N.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [N.botProposals]
  ), ks = b.useMemo(
    () => Ou(
      w.botPresence,
      N.ephemeralBotPresence
    ),
    [w.botPresence, N.ephemeralBotPresence]
  ), Mr = w.botActions ?? He;
  b.useEffect(() => (Nt ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Nt]);
  const [Rr, ii] = b.useState(
    () => H ?? Date.now()
  ), zo = H ?? Rr;
  b.useEffect(() => {
    if (H !== void 0 || Nt || ks.length === 0) return;
    ii(Date.now());
    const t = setInterval(() => {
      ii(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [H, Nt, ks]);
  const xr = ks.filter(
    (t) => Du(t, zo)
  ).length, Vo = vs?.patch ?? (Ot ? Is.find((t) => t.patchId === Ot) : Is.find((t) => !!t.gradeParams)) ?? null;
  b.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of Ut)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, Ut]);
  const Zo = b.useMemo(() => {
    const t = w.collaborationRoom ?? bt(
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
  ]), De = Zo.defaultResponderBotId ?? w.defaultResponderBotId ?? Ie.find((t) => t.isDefaultLead)?.botId ?? Ie[0]?.botId ?? null, _r = Ie.find((t) => t.botId === De) ?? null, Te = b.useMemo(
    () => Ie.filter(wi),
    [Ie]
  ), ft = De ?? Te[0]?.botId ?? null, ss = ft ? Qa[ft] ?? null : null;
  b.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, a = w.id;
    return Nn(void 0), vn(async (p) => {
      const f = l.getSnapshot().projectLoadEpoch, g = Wt.current, C = fs.current, T = await t({ projectId: a }), _ = () => p() && l.isCurrentProject(a, f) && C === fs.current;
      if (_() && !T.stale && !T.error && g === Wt.current) {
        Wt.current = T.bindingSignature, Nn(T.groupTitle);
        const M = Se.current, O = /* @__PURE__ */ new Map();
        for (const [$, oe] of M)
          l.getCollaborationRoom().messages.some((W) => W.messageId === $ && W.turnTrace?.state === "working") && O.set($, oe);
        if (l.setActivePendingMessageIds(new Set(Se.current.keys())), await l.mergeOrcaGroupHistory(T.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => _() && T.bindingSignature === Wt.current
        }), !_()) return;
        const z = l.getCollaborationRoom().messages;
        for (const [$, oe] of O)
          if (!z.some((W) => W.messageId === $ && W.turnTrace?.state === "working")) {
            const W = l.findConvergedCollaborationMessage($, oe.target.turnTag) ?? z.find((be) => be.messageId === $);
            if (await Xi(l, W, e, is), !_()) return;
            M.delete($);
          }
        l.setActivePendingMessageIds(new Set(M.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(M.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, w.id, N.projectChatEpoch, ko]), b.useEffect(() => {
    const t = new Set(Se.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, N.project.id, N.projectLoadEpoch]);
  const Xs = Te.length > 0;
  b.useEffect(() => {
    l.setTeamLiveStatus([]);
    const t = e?.getTeamLiveStatus;
    if (!(!t || !Xs))
      return vn(async (a) => {
        const p = l.getSnapshot().projectLoadEpoch, f = fs.current, g = await t({ projectId: w.id });
        if (a() && !g.stale && f === fs.current && l.isCurrentProject(w.id, p)) {
          l.setTeamLiveStatus(g.members);
          const C = new Set(g.members.filter((M) => M.state === "idle").map((M) => M.botId)), T = new Set(g.members.filter((M) => M.state === "working" && M.activeChatId).map((M) => M.activeChatId)), _ = new Set(Se.current.keys());
          l.setActivePendingMessageIds(_), l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: _,
            idleBotIds: C,
            activeWorkingChatIds: T
          });
        }
      }, 2e3);
  }, [e, l, w.id, N.projectChatEpoch, Xs, ko]), b.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, a = Se.current;
    let p = !1, f = !1, g, C = 1 / 0;
    const T = () => !p && l.isCurrentChatSession(w.id, N.projectChatEpoch), _ = async (z, $, oe = !1, W) => {
      if (!T() || W !== void 0 && st.current !== W)
        return;
      const { turnTag: be, botName: pe } = z.target, ie = $.status === "working";
      if ($.interimText?.trim() && (z.interimText = $.interimText), $.status === "failed") {
        if (!oe && !Cp.test($.error ?? "") && ++z.failures < 3) return;
        z.blocked = !0;
      } else
        z.failures = 0, ie && (z.expiresAt = Math.min(z.maxWallClockAt, Date.now() + uo));
      const Fe = $.activitySteps?.length ? $.activitySteps.map((me) => {
        if (me.kind !== "tool" || !me.detail) return me;
        const at = Fi(me.detail);
        return at ? { ...me, detail: at } : { ...me, detail: void 0 };
      }) : void 0, xe = Fe?.filter((me) => me.kind === "tool") ?? [], Gt = Fe?.map((me) => me.kind === "tool" && me.state === "running").lastIndexOf(!0) ?? -1, Ll = $.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Gt >= 0 ? `正在运行：${Fe?.[Gt]?.label}（第 ${Gt + 1} 步）` : `正在思考下一步…${Fe?.length ? `（已记录 ${Fe.length} 步）` : ""}`, _t = `msg_orca_${be}`, oo = {
        recordHistory: !1,
        content: ie ? z.interimText : $.status === "done" ? $.replyText || `「${pe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [z.interimText, `无法获取「${pe}」的回复：${$.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Fe ? { activitySteps: Fe } : {},
          ...$.intermediateMedia?.length ? { intermediateMedia: $.intermediateMedia } : {},
          ...$.needMeSnapshots?.length ? { needMeSnapshots: $.needMeSnapshots } : {},
          thinkingSummary: ie ? Ll : $.thinkingSummary,
          agentStatusDetail: $.agentStatusDetail ?? (ie ? "thinking" : $.status),
          completedAtMs: ie ? void 0 : Date.now()
        },
        toolCalls: $.toolCalls.length ? $.toolCalls.map((me, at) => {
          const { name: gt, state: Ts } = me, Kt = me, Ri = xe[at]?.toolName === gt ? xe[at] : xe.find((xi) => xi.toolName === gt && !!xi.detail), on = Fi(
            Kt.argsPreview ?? Kt.args ?? Kt.input ?? Kt.detail ?? Ri?.detail
          );
          return {
            callId: `${be}_${at}`,
            toolName: gt,
            argsPreview: on,
            outputSummary: Ts,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Ts) ? "failed" : /done|success|complete|finish/i.test(Ts) ? "succeeded" : ie ? "running" : "interrupted"
          };
        }) : void 0
      };
      if ($.status === "done") {
        const me = l.getCollaborationRoom().messages.find((on) => on.messageId === _t), at = me ? void 0 : l.findConvergedCollaborationMessage(_t, be), gt = me ?? at, Ts = at && !$.replyText?.trim() ? at.content : oo.content ?? gt?.content, Kt = gt?.turnTrace ?? { turnId: be, state: "done", toolCalls: [] };
        (!gt || !!me && !me?.turnTrace || await l.receiveChatActionReply({
          ...gt,
          messageId: _t,
          content: Ts ?? gt.content,
          turnTrace: {
            ...Kt,
            ...oo.trace,
            turnId: be,
            state: "done",
            toolCalls: oo.toolCalls ?? Kt.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && T() && (W === void 0 || st.current === W) && a.delete(_t);
      } else if (l.getCollaborationRoom().messages.some((me) => me.messageId === _t))
        l.updateCollaborationMessageTurnState(_t, ie ? "working" : "blocked", oo);
      else {
        const me = l.findConvergedCollaborationMessage(_t, be);
        me && me.turnTrace?.state !== "working" && a.delete(_t);
      }
    }, M = (z) => {
      if (!T() || f || ![...a.values()].some((oe) => !oe.blocked)) return;
      const $ = Date.now() + z;
      $ >= C || (clearTimeout(g), C = $, g = setTimeout(() => {
        C = 1 / 0, O();
      }, z));
    }, O = async () => {
      if (!(f || !T())) {
        f = !0;
        try {
          const z = [...a.values()].filter((oe) => oe.blocked ? !1 : Date.now() < oe.expiresAt ? !0 : (_(oe, { ...oe.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), $ = (oe) => a.has(`msg_orca_${oe.turnTag}`);
          for (let oe = 0; oe < z.length && T(); oe += 5) {
            const W = z.slice(oe, oe + 5).filter(({ target: ie }) => $(ie));
            if (!W.length) continue;
            const be = st.current, pe = await t.call(e, { targets: W.map(({ target: ie }) => ie) }).catch((ie) => ({
              ok: !1,
              error: ie instanceof Error ? ie.message : String(ie)
            }));
            if (!T() || st.current !== be) return;
            for (const ie of W) {
              if (!$(ie.target) || st.current !== be) continue;
              const Fe = pe.ok ? pe.replies.find((xe) => xe.requestId === ie.target.requestId && xe.botId === ie.target.botId) : void 0;
              await _(
                ie,
                Fe ?? {
                  ...ie.target,
                  status: "failed",
                  toolCalls: [],
                  error: pe.ok ? "Orca 未返回对应回执。" : pe.error
                },
                !pe.ok && "stale" in pe && pe.stale,
                be
              );
            }
            if (pe.ok && T() && st.current === be && (pe.relayStatus && Fs(pe.relayStatus), pe.relayedTargets?.length)) {
              const ie = Date.now(), Fe = [];
              for (const xe of pe.relayedTargets) {
                const Gt = `msg_orca_${xe.turnTag}`;
                a.has(Gt) || (a.set(Gt, {
                  target: xe,
                  expiresAt: ie + uo,
                  maxWallClockAt: ie + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Fe.push({
                  messageId: Gt,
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
                    startedAtMs: ie,
                    ...xe.environment ? { orcaChatEnvironment: xe.environment } : {}
                  },
                  createdAtIso: new Date(ie).toISOString()
                }));
              }
              Fe.length > 0 && (l.appendCollaborationMessages(Fe, Ie, !1), M(500));
            }
          }
        } finally {
          f = !1, M(1e3);
        }
      }
    };
    return Hs.current = M, M(500), () => {
      p = !0, clearTimeout(g), Hs.current = () => {
      };
    };
  }, [e, w.id, N.projectChatEpoch, l]);
  const [Ys, os] = b.useState([]), [Br, eo] = b.useState({}), it = b.useRef(/* @__PURE__ */ new Map()), to = b.useRef(/* @__PURE__ */ new Set()), so = b.useRef(!0);
  b.useEffect(() => (so.current = !0, () => {
    so.current = !1;
  }), []), b.useEffect(() => {
    os((t) => t.length === 0 ? t : []), eo((t) => Object.keys(t).length === 0 ? t : {});
  }, [w.id, N.projectChatEpoch]), b.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    let t = !0;
    const a = w.id, p = N.projectChatEpoch, f = e.onLiveMcpEvent((g) => {
      if (!(!t || !l.isCurrentChatSession(a, p))) {
        if (!g.mediaPath || !e.resolveChatIntermediateMedia) {
          l.ingestLiveMcpEventToChatAndCursors(g);
          return;
        }
        e.resolveChatIntermediateMedia({
          mediaPathOrUri: g.mediaPath,
          caption: g.caption,
          kind: g.mediaKind,
          projectFilePath: se
        }).then((C) => {
          if (!t || !l.isCurrentChatSession(a, p)) return;
          C.authorized && C.playbackUrl && to.current.add(C.playbackUrl);
          const T = {
            mediaId: `media_${g.eventId}`,
            kind: C.kind,
            sourceUriOrPath: C.sourceUriOrPath,
            ...C.authorized && C.playbackUrl ? { playbackUrl: C.playbackUrl } : {},
            displayName: C.displayName,
            ...C.mimeType ? { mimeType: C.mimeType } : {},
            ...g.caption ? { caption: g.caption } : {},
            ...C.sizeBytes !== void 0 ? { sizeBytes: C.sizeBytes } : {},
            authorized: C.authorized,
            createdAtIso: g.timestampIso
          };
          l.ingestLiveMcpEventToChatAndCursors(g, T);
        }).catch(() => {
          !t || !l.isCurrentChatSession(a, p) || l.ingestLiveMcpEventToChatAndCursors(g);
        });
      }
    });
    return () => {
      t = !1, f();
    };
  }, [e, l, se, w.id, N.projectChatEpoch]), b.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    const a = w.id, p = N.projectChatEpoch, f = se, g = l.getCollaborationRoom().messages;
    for (const C of g) {
      const T = [
        ...C.turnTrace?.intermediateMedia ?? [],
        ...C.turnTrace?.activitySteps?.flatMap((_) => _.mediaItems ?? []) ?? []
      ];
      for (const _ of T) {
        if (_.sourceUriOrPath.startsWith(("https:"+"//")) || _.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${a}\0${f ?? ""}\0${C.messageId}\0${_.sourceUriOrPath}`, O = it.current.get(M), z = typeof _.playbackUrl == "string" && _.playbackUrl.startsWith("ovs-media://local/");
        if (!(_.authorized && _.playbackUrl && (!z || to.current.has(_.playbackUrl) || O && typeof O == "object" && O.playbackUrl === _.playbackUrl)) && !(O === "pending" || O === "denied")) {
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
          it.current.set(M, "pending"), t({
            mediaPathOrUri: _.sourceUriOrPath,
            displayName: _.displayName,
            caption: _.caption,
            kind: _.kind,
            projectFilePath: f
          }).then(($) => {
            if (!so.current || !l.isCurrentChatSession(a, p) || Pe.current !== f) {
              it.current.get(M) === "pending" && it.current.delete(M);
              return;
            }
            $.ok && $.authorized && $.playbackUrl ? (to.current.add($.playbackUrl), it.current.set(M, {
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType,
              sizeBytes: $.sizeBytes
            }), l.updateMessageIntermediateMedia(C.messageId, {
              ..._,
              authorized: !0,
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType ?? _.mimeType,
              sizeBytes: $.sizeBytes ?? _.sizeBytes
            })) : (it.current.set(M, "denied"), (_.authorized || _.playbackUrl) && l.updateMessageIntermediateMedia(C.messageId, {
              ..._,
              authorized: !1,
              playbackUrl: void 0
            }));
          }).catch(() => {
            if (!so.current || !l.isCurrentChatSession(a, p) || Pe.current !== f) {
              it.current.get(M) === "pending" && it.current.delete(M);
              return;
            }
            it.current.set(M, "denied"), (_.authorized || _.playbackUrl) && l.updateMessageIntermediateMedia(C.messageId, {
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
    N.project.collaborationRoom?.messages,
    se,
    w.id,
    N.projectChatEpoch
  ]);
  const ai = b.useMemo(() => (N.project.collaborationRoom?.messages ?? []).some(
    (a) => a.turnTrace?.agentStatusDetail === "waiting_approval" || !!a.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : Ys.some(
    (a) => a.status === "pending" && (a.source === "orca_gate" || a.source === "orca_permission")
  ), [N.project.collaborationRoom?.messages, Ys]);
  b.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !Xs) {
      os((g) => g.length === 0 ? g : []);
      return;
    }
    const a = w.id, p = N.projectChatEpoch, f = Te.map((g) => g.botId);
    return vn(async (g) => {
      const C = await t({
        environmentId: Ae,
        botIds: f,
        includeOrchestration: ai
      }).catch(() => ({ ok: !1, items: [] }));
      !g() || !l.isCurrentChatSession(a, p) || !C.ok || os((T) => T.length === 0 && C.items.length === 0 || T.length === C.items.length && T.every((_, M) => {
        const O = C.items[M];
        return _.snapshotId === O.snapshotId && _.source === O.source && _.itemId === O.itemId && _.version === O.version && _.gateId === O.gateId && _.status === O.status && _.question === O.question && _.context === O.context && _.selectedSummary === O.selectedSummary && (_.options?.length ?? 0) === (O.options?.length ?? 0);
      }) ? T : [...C.items]);
    }, 3500);
  }, [
    e,
    l,
    w.id,
    N.projectChatEpoch,
    Xs,
    Te,
    Ae,
    ai
  ]);
  const Ar = b.useCallback(
    async (t, a, p) => {
      const f = w.id, g = N.projectChatEpoch, C = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, T = () => eo((z) => {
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
        if (!l.isCurrentChatSession(f, g)) return;
        if (z.ok) {
          T();
          const $ = z.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, z.selectedSummary ?? a, $), os(
            (oe) => oe.filter((W) => W.itemId !== t.itemId)
          );
          return;
        }
        z.versionConflict && z.refreshedItem && os(
          ($) => $.map(
            (oe) => oe.itemId === t.itemId ? z.refreshedItem : oe
          )
        ), eo(($) => ({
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
      l.isCurrentChatSession(f, g) && (O.ok ? (T(), l.resolveNativeNeedMeInProject(t, a, (/* @__PURE__ */ new Date()).toISOString()), os(
        (z) => z.filter(
          ($) => ($.snapshotId ?? `${$.source}:${$.itemId ?? $.gateId ?? $.approvalId ?? $.sessionId ?? $.question}`) !== C
        )
      )) : eo((z) => ({
        ...z,
        [C]: O.messageZh || O.error || "确认提交失败"
      })));
    },
    [e, Ae, l, w.id, N.projectChatEpoch]
  ), wr = b.useCallback(
    async (t, a) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = w.id, f = N.projectChatEpoch, g = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: a.sourceUriOrPath,
        displayName: a.displayName,
        caption: a.caption,
        kind: a.kind,
        projectFilePath: se
      });
      if (l.isCurrentChatSession(p, f))
        if (g.ok && g.authorized && g.playbackUrl) {
          to.current.add(g.playbackUrl);
          const C = `${p}\0${se ?? ""}\0${t}\0${a.sourceUriOrPath}`;
          it.current.set(C, {
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType,
            sizeBytes: g.sizeBytes
          }), l.updateMessageIntermediateMedia(t, {
            ...a,
            authorized: !0,
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType ?? a.mimeType,
            sizeBytes: g.sizeBytes ?? a.sizeBytes
          });
        } else
          le(g.error ?? "无法授权读取该本机媒体文件。");
    },
    [e, l, se, w.id, N.projectChatEpoch]
  ), Er = b.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith(("https:"+"//"))) {
        if (!t.authorized && e.authorizeChatIntermediateMedia) {
          const p = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: t.sourceUriOrPath,
            displayName: t.displayName,
            caption: t.caption,
            kind: t.kind,
            projectFilePath: se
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
    [e, l, se]
  ), jr = b.useMemo(
    () => _d({
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ne?.runtimeReachable,
      linkedBotCount: Te.length
    }),
    [Te.length, Ne?.runtimeReachable]
  );
  b.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: se,
      activeProjectRevision: w.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: De,
      linkedStudioBots: Te.map((t) => t.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...Ut.map((t) => t.decisionId),
        ...Ys.map((t) => t.snapshotId ?? t.itemId ?? t.gateId ?? "").filter(Boolean)
      ],
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    se,
    w.revision,
    s,
    De,
    Te,
    w.permissionMode,
    Ut
  ]);
  const Ft = () => {
    if (e?.discoverStudioBots) {
      Mt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: se
      }).then((t) => {
        Wt.current = t.groupBindingSignature;
        const a = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        $t(t), Gs(a), Gn(t?.probeDurationMs), l.syncDiscoveredStudioBots(a), Le(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Mt(!1);
      });
      return;
    }
    Jo();
  }, Wo = (t) => {
    t.mcpInstallStatuses && ms((a) => {
      const p = new Set(a);
      for (const f of t.mcpInstallStatuses)
        f.status === "failed" ? p.add(f.botId) : p.delete(f.botId);
      return p;
    });
  }, Nr = async (t, a = "local") => {
    if (!yo.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        ri(t, "bind", !0);
        return;
      }
      yo.current.add(t);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: a
        });
        ms((f) => {
          const g = new Set(f);
          return p.ok && p.hasVideoStudioMcp ? g.delete(t) : g.add(t), g;
        }), Ve(p.ok ? "success" : "error"), Le(p.messageZh), p.ok && Ft();
      } catch (p) {
        ms((f) => {
          const g = new Set(f);
          return g.add(t), g;
        }), Ve("error"), Le(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        yo.current.delete(t);
      }
    }
  }, ri = (t, a, p) => {
    const g = Ie.find((T) => T.botId === t)?.displayName ?? t, C = a === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: g,
        projectPath: se,
        action: a,
        attachVideoStudioMcp: C
      }).then((T) => {
        Ct(null), Ve(T.ok ? "success" : "error"), Le(T.messageZh), a === "bind" && C && ms((_) => {
          const M = new Set(_);
          return T.mcpAttached ? M.delete(t) : M.add(t), M;
        }), T.ok && Ft();
      }).catch((T) => {
        Ct(null), Ve("error"), Le(
          T instanceof Error && T.message ? T.message : "授权或绑定 Studio Bot 失败"
        ), a === "bind" && C && ms((_) => {
          const M = new Set(_);
          return M.add(t), M;
        });
      });
      return;
    }
    Gs(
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
    ), Ct(null), Ve("success"), Le(
      a === "bind" ? `已将「${g}」加入当前工程协作绑定。` : `已将「${g}」移出当前工程协作绑定。`
    );
  }, ci = () => {
    const t = Ie.filter(
      (C) => C.origin === "orca_real_bot"
    );
    if (t.length === 0) return [];
    const a = t.filter((C) => C.linkState !== "unrelated_hidden"), p = t.filter((C) => C.linkState === "unrelated_hidden"), f = (C) => ({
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
    }), g = [];
    return a.length > 0 && g.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: St,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(f)
    }), p.length > 0 && g.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: St,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(f)
    }), g;
  }, li = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      An(!0), tt(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(St),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, a]) => {
        Io(t), Bn(
          a.length > 0 ? a : ci()
        );
      }).catch((t) => {
        tt(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        An(!1);
      });
      return;
    }
    k || Bn(ci());
  }, qo = (t) => {
    xa(t), tt(null), et(null), xn(!0), li();
  }, Or = (t) => {
    if (tt(null), e?.importOrcaGroupToProject) {
      Zt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: se
      }).then((M) => {
        Wo(M), Os(M), Mo(M.groupName), pt("success"), et(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && l.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), Ft();
      }).catch((M) => {
        tt(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        Zt(!1);
      });
      return;
    }
    const a = _n.find((M) => M.groupId === t.groupId), p = [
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
    ], f = new Map(p.map((M) => [M.botId, M])), g = t.memberBotIds && t.memberBotIds.length > 0 ? t.memberBotIds.map((M) => f.get(M)).filter((M) => !!M) : a?.members ?? [];
    if (g.length === 0) {
      tt("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const C = g.find((M) => M.botId === t.defaultResponderBotId) ?? g[0], T = t.groupName ?? a?.name ?? "Orca 协作群", _ = g.map((M) => M.displayName);
    Mo(T), C && l.setDefaultResponderBotId(C.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: g.map((M) => M.botId)
    }), Os({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: St,
      groupName: T,
      linkedBotIds: g.map((M) => M.botId),
      defaultResponderBotId: C?.botId ?? null,
      memberStatuses: g.map((M, O) => ({
        roleKey: `group-member-${O + 1}`,
        requestedName: M.displayName,
        displayName: M.displayName,
        botId: M.botId,
        state: M.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: M.botId === C?.botId,
        hasVideoStudioMcp: M.hasVideoStudioMcp
      })),
      ...St === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ei(
          T,
          _,
          se
        )
      } : {},
      messageZh: `已接入团队「${T}」（共 ${g.length} 位成员：${_.join("、")}），默认负责人已设为「${C?.displayName ?? "默认负责人"}」。`
    }), pt("success"), et(
      `已接入团队「${T}」（共 ${g.length} 位成员：${_.join("、")}），默认负责人已设为「${C?.displayName ?? "默认负责人"}」。`
    );
  }, di = async (t) => {
    Wo(t), Os(t), Io(t.modeUsed), Mo(t.groupName);
    const a = t.linkedBotIds.length, p = t.memberStatuses.length > 0 && a === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || p) {
      Po(!1), pt("success"), et(
        t.messageZh ?? `团队「${t.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Ft();
      return;
    }
    const f = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (f ? await Ht(f) : !1) ? (Po(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (pt("info"), et(
      t.targetHintZh ?? t.messageZh ?? ao
    )) : (pt("warning"), et(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (pt("info"), et(
      t.targetHintZh ?? t.messageZh ?? ao
    ))) : (Po(!0), pt("warning"), et(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Ft();
  }, Dr = (t) => {
    if (tt(null), e?.provisionTeamFromTemplate) {
      Zt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: se
      }).then((O) => di(O)).catch((O) => {
        tt(
          O instanceof Error ? O.message : "生成建队指令失败"
        );
      }).finally(() => {
        Zt(!1);
      });
      return;
    }
    const a = wd(t.templateId);
    if (!a) return;
    const p = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? a.members.filter((O) => t.selectedRoleKeys.includes(O.roleKey)) : a.members, f = t.groupName?.trim() || a.defaultGroupName, g = p.map((O, z) => {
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
    })), T = Ed({
      groupName: f,
      members: C,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), _ = C.map(
      (O) => jd({
        name: O.name,
        purpose: O.purpose,
        ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: T,
      targetHintZh: ao,
      offerCommands: _,
      modeUsed: St,
      groupName: f,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: g,
      ...St === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ei(
          f,
          g.map((O) => O.displayName),
          se
        )
      } : {},
      messageZh: ao
    };
    di(M);
  }, $r = (t) => {
    if (tt(null), e?.refreshTemplateProvisioningStatus) {
      Zt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: se
      }).then((a) => {
        Wo(a), Os(a), Io(a.modeUsed);
        const p = a.memberStatuses.filter(
          (f) => f.state === "ready_linked"
        ).length;
        pt(p > 0 ? "success" : "info"), et(
          a.messageZh ?? `已刷新：当前已就绪 ${p} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && Ft();
      }).catch((a) => {
        tt(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Zt(!1);
      });
      return;
    }
    pt("info"), et(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Lr = (t, a) => {
    const p = async (f) => {
      if (!f.ok) {
        Ct(f.botPromptText || null), Ve("error"), Le(f.messageZh);
        return;
      }
      if (f.cardPoppedInOrca === !0) {
        To(!1), Ct(null), Ve("success"), Le(f.messageZh);
        return;
      }
      if (Ct(f.botPromptText), !await Ht(f.botPromptText)) {
        To(!0), Ve("warning"), Le(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (To(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ve("warning"), Le(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ve("info"), Le(f.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: a }).then((f) => p(f)).catch((f) => {
        Ct(null), Ve("error"), Le(
          f instanceof Error ? f.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const f = Bd({ name: t, purpose: a }), g = Ad(t);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: f,
        targetHintZh: g,
        messageZh: g
      });
    } catch (f) {
      Ct(null), Ve("error"), Le(
        f instanceof Error ? f.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, ui = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Te.map((p) => p.botId)
    }), Gs(
      (p) => p.map((f) => ({ ...f, isDefaultLead: f.botId === t }))
    );
    const a = Ie.find((p) => p.botId === t);
    ne(
      `已将「${a?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Qo = async (t) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: se ?? w.orcaConnection?.boundProjectPath ?? null,
          ...t
        })).messageZh;
      else if (e?.openOrcaApp) {
        const p = await e.openOrcaApp();
        a = p.ok ? "已打开 Orca 桌面端。" : p.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (p) {
      a = `无法打开 Orca：${p instanceof Error ? p.message : String(p)}`;
    }
    return Ha(a), a;
  }, pi = (t, a) => {
    if (!Us || In(t) || a && a.length > 0) return !1;
    const p = [
      ...Ie,
      ...wt(De)
    ].flatMap(
      (f) => [f.botId, f.displayName, f.displayName.replace(/\s+/g, ""), f.alias, f.mentionHandle].filter((g) => !!g).map((g) => g.trim().replace(/^@/, "").toLowerCase())
    );
    return Od(t, p).length === 0;
  }, hi = G === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Cs = async (t, a) => {
    if (pi(a.content, a.explicitMentions)) {
      le(hi);
      return;
    }
    const p = Se.current, f = () => Se.current === p && l.isCurrentChatSession(w.id, N.projectChatEpoch);
    if (!f()) return;
    On(({ [t]: C, ...T }) => T);
    let g;
    try {
      const C = Date.now(), T = w.tracks.flatMap((O) => O.clips), _ = a.rotateOnModelChange ?? Wa, M = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: s,
        requireOrca: !0,
        ...Ae && !a.environmentId ? { environmentId: Ae } : {},
        ...ss && !_ && !a.preferredSessionId && ft ? {
          preferredSessionId: ss,
          preferredSessionBotId: ft
        } : {},
        ...ht && !a.agentId ? { agentId: ht } : {},
        ...jt && !a.modelId ? { modelId: jt } : {},
        ...gs && !a.effort ? { effort: gs } : {},
        ..._ ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: T.length,
          durationSec: T.reduce((O, z) => Math.max(
            O,
            It(z.timelineStart) + It(z.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Us ? void 0 : De ?? void 0,
          liveProject: w
        }
      });
      if (!f()) return;
      if (_ && M?.ok && Jt(!1), M?.dispatchedTargets?.length) {
        const O = Date.now();
        Ls((W) => {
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
        let oe = !1;
        for (const W of M.dispatchedTargets) {
          const be = `msg_orca_${W.turnTag}`;
          if (z.some(
            (ie) => ie.messageId === be && ie.turnTrace?.state === "working"
          ))
            p.set(be, {
              target: W,
              expiresAt: O + uo,
              maxWallClockAt: O + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), oe = !0;
          else {
            const ie = l.findConvergedCollaborationMessage(be, W.turnTag);
            ie && $.push(ie);
          }
        }
        oe && (l.setActivePendingMessageIds(new Set(Se.current.keys())), Hs.current(500));
        for (const W of $)
          if (await Xi(l, W, e, is), !f()) return;
      }
      M?.failedTargets?.length ? g = {
        error: M.error || M.messageZh,
        errorCode: M.errorCode,
        recoverableActions: M.recoverableActions,
        botIds: M.failedTargets.map(({ botId: O }) => O)
      } : !M?.ok || !M.messageId ? g = {
        error: M?.error ?? M?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: M?.errorCode,
        recoverableActions: M?.recoverableActions
      } : M.dispatchedTargets?.length || (g = { messageId: M.messageId });
    } catch (C) {
      g = { error: C instanceof Error ? C.message : String(C), botIds: a.explicitMentions };
    }
    if (g && f()) {
      const C = g;
      On((T) => ({ ...T, [t]: C }));
    }
  }, Ur = async () => {
    st.current += 1;
    const t = st.current;
    for (const [a] of Se.current)
      l.updateCollaborationMessageTurnState(a, "interrupted", {
        recordHistory: !1
      });
    if (Se.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Fs(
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
        ...Eo?.activeChainId ? { rootUserMessageId: Eo.activeChainId } : {}
      }).catch(() => {
      });
      a?.relayStatus && st.current === t && l.isCurrentChatSession(w.id, N.projectChatEpoch) && Fs(a.relayStatus);
    }
    ne("已停止团队协作，后续接力已取消。");
  }, mi = b.useRef(/* @__PURE__ */ new Set()), fi = w.name && w.name.trim() && w.name.trim() !== "未命名工程" ? w.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ns = async (t) => {
    le(null);
    const a = In(t.content);
    if (a === "/handoff-orca") {
      await Qo();
      return;
    }
    if (pi(t.content)) {
      le(hi);
      return;
    }
    const p = `${w.id}:${N.projectChatEpoch}`, f = w.tracks.every((_) => _.clips.length === 0), g = Zo.messages.length > 0;
    let C = t.content;
    if (!ho(a) && f && !g && !mi.current.has(p) && (mi.current.add(p), e?.manageAestheticSim))
      try {
        const _ = await e.manageAestheticSim({
          action: "query",
          scopeTag: fi,
          limit: 5
        });
        if (!l.isCurrentChatSession(w.id, N.projectChatEpoch))
          return;
        if (_.ok && _.rules.length > 0) {
          const M = Yd(_.rules);
          M && !C.includes("[OVS-Aesthetic-SIM]") && (C = `${M}

${C}`);
        }
      } catch {
      }
    if (!ho(a) && Te.length > 0) {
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
      wt(De)
    );
    if (!T.ok) {
      le(T.messageZh);
      return;
    }
    ho(a) && ne(T.summaryZh), T.linkedPatchId && mt(T.linkedPatchId);
  }, Jo = () => {
    if (!e?.probeOrcaHost) {
      $t(yn);
      return;
    }
    Mt(!0), e.probeOrcaHost().then((t) => {
      $t(t), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: t.runtimeReachable
      });
    }).finally(() => {
      Mt(!1);
    });
  }, gi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && Jo();
    });
  }, Xo = async () => {
    const t = se ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Se.current.keys()));
      const a = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        a,
        t
      );
      if (p.ok && p.filePath) {
        const f = p.filePath !== Pe.current, g = f ? ++V.current : V.current;
        return f && (ee(null), te(!1)), Pe.current = p.filePath, Tt(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Lt(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((C) => {
          g !== V.current || Pe.current !== p.filePath || l.setGitHubBinding(C);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return t;
  }, Fr = async () => {
    es(!0), Oe(null);
    try {
      const t = await Xo();
      if (!t)
        return Oe(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = t.split(/[/\\]/).pop() ?? t;
      return Oe(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return Oe(us(t)), null;
    } finally {
      es(!1);
    }
  }, Yo = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const a = ++V.current;
      Ue(!1), qe(void 0), ee(null), te(!1), Oe(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), Pe.current = t.filePath, Tt(t.filePath), Lt(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Se.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((p) => {
        a !== V.current || Pe.current !== t.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, Hr = () => {
    e?.listLocalProjects && (L(!0), e.listLocalProjects().then((t) => Es(t)).catch(() => {
    }).finally(() => L(!1)));
  }, Gr = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((a) => {
      if (!a) return;
      const p = ++V.current;
      Ue(!1), qe(void 0), We(!1), ee(null), te(!1), Oe(null), l.applyExternalProjectDocument(a.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), Pe.current = a.filePath, Tt(a.filePath), Lt(`已打开：${a.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Se.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((f) => {
        p !== V.current || Pe.current !== a.filePath || l.setGitHubBinding(f);
      }).catch(() => {
      });
    });
  }, vi = () => {
    e?.newProject && e.newProject().then((t) => {
      V.current += 1, Ue(!1), qe(void 0), nt({ scopeKey: ye.current, urls: {} }), We(!1), ne(null), le(null), ee(null), te(!1), Oe(null), Pe.current = t.orcaConnection?.boundProjectPath ?? null, Tt(t.orcaConnection?.boundProjectPath ?? null), Lt("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      Lt(t instanceof Error ? t.message : String(t));
    });
  }, Kr = () => {
    !e?.importProjectAsTimelineDialog || Ye || (dt(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Ue(!1), qe(void 0), l.importProjectAsTimeline(t.project) && ne(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      le(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      dt(!1);
    }));
  }, yi = () => {
    const t = l.getSnapshot().project, a = xs(t), p = kt(t);
    return a.find((f) => f.id === p)?.name ?? "主时间轴";
  }, is = async () => {
    if (!Be || !e?.createGitCheckpoint) return;
    const t = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const a = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(a, t, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${yi()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), je && Ss();
      } catch {
      }
  }, Ss = () => {
    const t = ++V.current, a = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null, f = () => {
      const g = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return t === V.current && g === p;
    };
    if (p && e?.inspectGitHubBinding && e.inspectGitHubBinding(p).then((g) => {
      f() && l.setGitHubBinding(g);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const g = ++ce.current;
      Y(!0), e.listGitHubAccountRepos().then((C) => {
        g === ce.current && Z(C);
      }).catch((C) => {
        if (g !== ce.current) return;
        const T = C instanceof Error ? C.message : String(C ?? ""), _ = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(T);
        Z({
          ok: !1,
          status: _ ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: _ ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        g === ce.current && Y(!1);
      });
    }
    p && e?.listGitVersionHistory ? (te(!0), e.listGitVersionHistory({ projectFilePath: p, limit: 20 }).then((g) => {
      f() && ee(g);
    }).catch(() => {
    }).finally(() => {
      t === V.current && te(!1);
    })) : te(!1);
  }, zr = (t) => {
    const a = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null;
    !p || !e?.rollbackGitVersion || (es(!0), Oe(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: t }).then((f) => {
      f.ok && f.restoredProject ? (Ue(!1), qe(void 0), l.applyExternalProjectDocument(f.restoredProject), f.binding && l.setGitHubBinding(f.binding), Oe(f.message), Ss()) : (f.binding && l.setGitHubBinding(f.binding), Oe(us(f.message, f.code)));
    }).catch((f) => {
      Oe(us(f));
    }).finally(() => {
      es(!1);
    }));
  }, en = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Se.current.keys()));
    const a = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(a, se, t).then((p) => {
      if (p.ok && p.filePath) {
        const f = Pe.current ?? se, g = p.filePath !== f;
        g && (V.current += 1, Pe.current = p.filePath, ee(null), te(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), Tt(p.filePath), Lt(`已保存：${p.filePath.split(/[/\\]/).pop()}`), g && Ss();
      }
    });
  }, Vr = (t) => {
    Jn(!0), le(null), l.runFourBotDemoPipeline({ templateId: t }).then((a) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), f = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Qe["director-bot"].displayNameZh,
        content: a.messageZh,
        mentions: [],
        routedToBotIds: [...a.activeBotRoles],
        sourceCarrier: s,
        ...a.patchIds[0] ? { linkedProposalId: a.patchIds[0] } : {},
        createdAtIso: p
      };
      l.appendCollaborationMessages([f], Ie), ne(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && mt(a.patchIds[0]);
    }).finally(() => {
      Jn(!1);
    });
  }, Zr = (t, a) => {
    es(!0), Oe(null), kp({
      action: t,
      options: a,
      store: l,
      hostAdapter: e,
      boundProjectPath: se,
      bindProject: Xo
    }).then((p) => {
      Oe(p.statusMessage), Ss();
    }).catch((p) => {
      Oe(us(p));
    }).finally(() => {
      es(!1);
    });
  }, bi = (t) => {
    le(null), is().then(() => {
      const a = l.acceptBotPatch(t);
      if (!a.ok) {
        le(a.error ?? "采纳提案失败");
        return;
      }
      Ot === t && mt(null), ne("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, Ps = async (t, a, p) => {
    if (!ut.current.has(t.decisionId)) {
      if (le(null), t.providerBudgetRequest) {
        const f = t.providerBudgetRequest;
        if (a.actionType === "cancel") {
          const g = e?.rejectUniversalProviderBudget;
          ut.current.add(t.decisionId), Ns(new Set(ut.current));
          try {
            g && await Promise.resolve(g({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            ut.current.delete(t.decisionId), Ns(new Set(ut.current)), l.removePendingNeedsMeCard(t.decisionId), ne(
              G === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (a.actionType === "approve_plan" || a.actionType === "raise_cap") {
          const g = a.payload?.maxBudgetCeilingUsd, C = typeof g == "number" && Number.isFinite(g) && g > 0 ? g : f.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              G === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          ut.current.add(t.decisionId), Ns(new Set(ut.current));
          try {
            const T = await e.approveUniversalProviderBudget({
              projectId: f.projectId,
              providerId: f.providerId,
              modelId: f.modelId,
              inputSha256: f.inputSha256,
              maxBudgetCeilingUsd: C,
              decisionId: t.decisionId
            });
            if (!T.ok) {
              le(T.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), ne(
              G === "zh-CN" ? `已授权 ${f.modelId} 单次上限 $${T.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${f.modelId} up to $${T.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const _ = Te.find((O) => O.botId === De) ?? Te[0], M = Us && _ ? `@${_.displayName} ` : "";
            ns({
              content: `${M}已批准 ${f.modelId} 单次预算上限 $${T.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${T.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (T) {
            le(
              T instanceof Error ? T.message : G === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            ut.current.delete(t.decisionId), Ns(new Set(ut.current));
          }
          return;
        }
        return;
      }
      if (a.actionType === "apply_conflict_candidate" && t.conflictId) {
        const f = typeof a.payload?.candidateId == "string" ? a.payload.candidateId : void 0, g = l.resolveConflict({
          conflictId: t.conflictId,
          executionMode: "manual_apply",
          expectedRevision: l.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: f
        });
        g.ok ? (Dt(null), ne(
          `已采纳冲突方案（${g.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : le(g.messageZh);
        return;
      }
      if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
        const f = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
        if (f) {
          if (a.actionType === "cancel")
            l.rejectTimelineEditProposal(f), ne("已取消本次时间线提案，原镜头保持不变。");
          else if (a.actionType === "approve_plan") {
            await is();
            const C = l.applyTimelineEditProposal(f, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            C.ok ? ne("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(C.messageZh);
          } else {
            await is();
            const C = l.applyTimelineEditProposal(f, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            C.ok ? ne("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(C.messageZh);
          }
          return;
        }
        const g = l.getSnapshot().activeExecutionPlan;
        if (g && (!t.planId || g.planId === t.planId)) {
          const C = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, T = l.approveExecutionPlan({
            plan: g,
            action: a.actionType,
            ...p ? { stepOverrides: p } : {},
            ...C !== void 0 ? { raisedRunCostCapUsd: C } : {}
          });
          if (!T.ok) {
            le(T.messageZh);
            return;
          }
          if (T.cancelled) {
            ne(T.messageZh);
            return;
          }
          Sr();
          return;
        }
        if (a.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), ne("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), ne("已按你的选择处理待决策项。");
      }
    }
  }, Ii = (t, a) => {
    const p = a.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const g = t.options.find((C) => C.actionType === "downgrade_local");
      if (g) {
        Ps(t, g);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const g = t.options.find((C) => C.actionType === "cancel");
      if (g) {
        Ps(t, g);
        return;
      }
    }
    const f = t.options.find((g) => g.recommended) ?? t.options[0];
    f && (Ps(t, f), ne(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, ki = (t) => {
    const a = l.rollbackConflictResolution({
      auditId: t,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      le(a.messageZh);
      return;
    }
    le(null), ne(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Wr = async (t, a) => {
    let p = a?.overlayAssets;
    if (t === "local-render" && !p && e?.captureOverlayAssets) {
      const g = l.getSnapshot().project, C = l.exportProvider.createDefaultLocalRenderSpec(g, a?.localRender);
      p = await e.captureOverlayAssets(g, C, {
        outputDir: a?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    l.planExport(t, { ...a, overlayAssets: p });
    const f = l.getSnapshot().lastExportPreview;
    if (e && f) {
      const g = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: t === "local-render" ? `${f.fileName}.txt` : f.fileName,
        mimeType: f.mimeType,
        ...g ? { bytes: g.encode(f.content) } : {}
      });
    }
  }, Ht = async (t) => {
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
  }, qr = b.useCallback((t) => l.renameProject(t), [l]), Qr = b.useCallback(() => {
    Ke(!1), Vt(!1), Ce(!1), Ee((t) => !t);
  }, []), Jr = b.useCallback(() => {
    Ke(!1), Vt(!1), Ce(!1), _e((t) => !t);
  }, []), Xr = q(() => {
    Ee(!1), _e(!1), Ke(!1), Vt(!1), Ce((t) => {
      const a = !t;
      return a && Hr(), a;
    });
  }), Ci = b.useCallback(() => We((t) => !t), []), Yr = b.useCallback(() => {
    Ke(!1), Ce(!1), Vt((t) => !t);
  }, []), ec = b.useCallback(() => {
    Kn("otio"), No(!0);
  }, []), tc = b.useCallback(
    () => de((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), sc = b.useCallback(() => {
    Ee(!1), _e(!1), Vt(!1), Ce(!1), Ke((t) => !t);
  }, []), oc = b.useCallback((t) => l.canUndoChatActions(t), [l]), nc = b.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), ic = q((t) => {
    is().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), ac = q((t, a, p) => {
    l.confirmChatMedia(
      t,
      a,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), rc = q((t, a) => {
    l.confirmAllChatMedia(
      t,
      a,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), cc = b.useCallback((t) => {
    za(t), qt(null), Qt(null);
  }, []), lc = q((t) => {
    Ao(t), qt(null), Qt(null), ss && Jt(!0);
  }), dc = q((t, a) => {
    qt(t), a && Qt(a), ss && Jt(!0);
  }), uc = q((t) => {
    Qt(t), ss && Jt(!0);
  }), pc = q(() => {
    const t = De ?? Te[0]?.botId;
    !t || !e?.listMemberSessions || (Ln(!0), e.listMemberSessions({ environmentId: Ae, memberId: t }).then((a) => $s(a)).catch(() => $s([])).finally(() => Ln(!1)));
  }), hc = q((t) => {
    ft && Ls((a) => ({
      ...a,
      [ft]: t
    })), Jt(!1);
  }), mc = q(() => {
    const t = ft;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Ae,
      memberId: t,
      ...ht ? { agentId: ht } : {},
      ...jt ? { modelId: jt } : {},
      ...gs ? { effort: gs } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((a) => {
      a.ok ? (Ls((p) => ({
        ...p,
        [t]: a.session.sessionId
      })), $s((p) => [a.session, ...p]), Jt(!1), ne(`已为成员开启新对话：${a.session.title}`)) : le(a.error);
    });
  }), fc = q((t, a) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Ae,
      sessionId: t,
      title: a
    }).then((p) => {
      p.ok && $s(
        (f) => f.map((g) => g.sessionId === t ? { ...g, title: p.title } : g)
      );
    });
  }), gc = b.useCallback((t) => Xa(t), []), vc = q((t) => {
    ns({ ...t, deliveryMode: "steer_now" });
  }), yc = q(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const a = await e.resolveRuntimeApproval(t);
    return ne(a.messageZh), a;
  }), bc = q((t, a) => {
    const p = Ro[t.messageId], f = p && "error" in p ? p.botIds : void 0;
    if (a.kind === "cold_launch")
      Ls((g) => {
        const C = { ...g };
        for (const T of f ?? (ft ? [ft] : []))
          delete C[T];
        return C;
      }), Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f,
        rotateOnModelChange: !0
      });
    else if (a.kind === "switch_fallback_model") {
      const g = Bo.find((T) => T.modelId !== jt) ?? Bo[0], C = xo.find((T) => T.agentId !== ht) ?? xo[0];
      g && qt(g.modelId), C && Ao(C.agentId), Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f,
        agentId: a.agentId ?? C?.agentId,
        modelId: a.modelId ?? g?.modelId,
        rotateOnModelChange: !0
      });
    } else
      Cs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f
      });
  }), Ic = q((t, a) => {
    Fn(t ?? De ?? null), Un(a ?? "soul"), wo(!0);
  }), kc = q(ui), Cc = b.useCallback(() => vo(!0), []), Sc = q(() => qo("import-group")), Pc = q(() => qo("create-template")), Tc = q(Qo), Mc = b.useCallback(
    (t) => !!Se.current.get(t)?.blocked,
    []
  ), Rc = q((t) => {
    const a = Se.current.get(t);
    if (!a?.blocked) return;
    a.blocked = !1, a.failures = 0;
    const p = Date.now();
    a.expiresAt = p + uo, a.maxWallClockAt = Math.max(a.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Hs.current(0);
  }), xc = q((t) => {
    const a = Ro[t.messageId];
    a && "error" in a && Cs(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: a.botIds
    });
  }), _c = q(ns), Bc = b.useCallback((t) => {
    const a = Se.current.delete(t);
    l.setActivePendingMessageIds(new Set(Se.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), ne(
      a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), Ac = b.useCallback((t) => {
    or((a) => [...a, t]), ne(`已加入追问队列：${t}`);
  }, []), wc = q(Vr), Ec = q((t) => {
    ns({ content: t });
  }), jc = q(
    async ({ videoPath: t, contactSheetPngPath: a }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...a ? { outputPngPath: a } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), Nc = q(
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
      }), !a.ok) || await ns({
        content: `[品味纠偏] ${t.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), a;
    }
  ), Oc = b.useCallback(() => {
    Kn("local-render"), No(!0);
  }, []), Dc = q(
    (t) => {
      const a = t.timecode ?? t.timecodeRange;
      ns({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${a}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), $c = q(bi), Lc = b.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), Uc = q((t) => {
    l.rejectBotPatch(t), Ot === t && mt(null);
  }), Fc = q((t) => {
    Dt(null), ot && Ot === t ? We(!1) : (mt(t), We(!0));
  }), Hc = b.useCallback((t, a) => {
    l.promoteTake(t, a);
  }, [l]), Gc = q((t) => {
    l.setExecutionPermissionMode(t, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), ne({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[t]);
  }), Kc = q((t, a) => {
    const p = w.budgetGuard?.cycleCostCapUsd ?? 20, f = Math.max(p, a);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: a,
      cycleCostCapUsd: f
    }), ne(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${f.toFixed(2)}。`
    );
  }), zc = b.useCallback(() => {
    le(null);
    const t = l.runDemoCostApprovalScenario();
    ne(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), Vc = b.useCallback(() => {
    le(null);
    const t = l.runDemoMultiBotConflictScenario();
    ne(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), Zc = b.useCallback(() => {
    le(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && ne(t.messageZh);
    });
  }, [l]), Wc = q(Ps), qc = q(Ii), Qc = q((t, a) => {
    ot && vs?.candidateId === t ? (We(!1), Dt(null)) : (mt(null), Dt({ candidateId: t, patch: a }), We(!0));
  }), Jc = b.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), Xc = q(ki), Yc = b.useCallback(() => Ks(!0), []), el = q(() => {
    Ur();
  }), tl = b.useCallback(() => {
    le(null);
    const t = l.previewShotModelRouting(!0);
    ar(t);
    const a = t.filter(
      (f) => f.chosenChannel === "local_motion_graphic_ae"
    ).length, p = t.reduce(
      (f, g) => f + g.estimatedCostUsd,
      0
    );
    ne(
      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${t.length - a} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${t.some((f) => f.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), sl = q((t) => {
    Ko(t);
  }), Si = q(Yo), ol = b.useCallback(() => {
    E.restoreExpandedZone(), we(!0), D((t) => t + 1);
  }, [E.restoreExpandedZone]), nl = b.useCallback(() => Ue((t) => !t), []), Pi = b.useCallback(() => l.undo(), [l]), Ti = b.useCallback(() => l.redo(), [l]), il = b.useCallback(() => {
    cr((t) => {
      const a = !t;
      return a && l.flushBotChoreography(), a;
    });
  }, [l]), al = b.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), rl = q(() => {
    Ko();
  }), cl = b.useCallback((t) => l.selectClip(t), [l]), ll = b.useCallback((t) => l.scrubPlayhead(t), [l]), dl = b.useCallback((t) => l.splitClipAtPlayhead(t), [l]), ul = b.useCallback((t, a) => l.splitClipAtFrame(t, a), [l]), pl = b.useCallback(
    (t, a, p) => l.moveClip(t, a, p),
    [l]
  ), hl = b.useCallback(
    (t, a, p) => l.trimClip(t, a, p),
    [l]
  ), ml = b.useCallback((t) => l.rippleDeleteClip(t), [l]), fl = b.useCallback((t) => l.closeTrackGaps(t), [l]), gl = b.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), vl = b.useCallback(async () => {
    if ($e) return;
    const t = l.getSnapshot().project, a = t.tracks.flatMap((p) => p.clips).find((p) => p.id === t.selectedClipId) ?? t.tracks.filter((p) => p.kind === "audio" || p.kind === "video").flatMap((p) => p.clips).find((p) => p.enabled && p.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(p.mediaRef.uri));
    if (a) {
      if (!e?.cutDeadAir) {
        for (const p of t.tracks)
          (p.kind === "audio" || p.kind === "video") && l.closeTrackGaps(p.id);
        ne("已闭合时间轴空隙（1.0x 原速）。");
        return;
      }
      Et(!0);
      try {
        const p = await e.cutDeadAir({
          projectPath: se,
          timelineId: t.activeTimelineId,
          clipId: a.id,
          attachWordCaptions: !1
        });
        p.ok && p.updatedProject && l.applyWave4Project(p.updatedProject, "去气口/字幕剪辑"), ne(
          p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成 1.0x 去气口剪辑。" : "去气口剪辑未执行。")
        );
      } finally {
        Et(!1);
      }
    }
  }, [se, $e, e, l]), yl = b.useCallback(
    (t, a, p, f) => {
      l.updateClipInspectParam(t, a, p), e?.patchMotionElement && f && e.patchMotionElement({
        projectPath: se,
        sourceFilePath: f,
        clipId: t,
        targetId: a,
        operation: "set-const",
        payload: { value: p }
      });
    },
    [se, e, l]
  ), bl = b.useCallback((t) => l.toggleTrackSolo(t), [l]), Il = b.useCallback((t) => l.toggleTrackMute(t), [l]), kl = b.useCallback((t) => l.toggleTrackLock(t), [l]), Cl = b.useCallback(() => {
    l.addVideoTrack();
  }, [l]), Sl = b.useCallback(() => {
    l.addAudioTrack();
  }, [l]), Pl = b.useCallback(
    (t, a) => {
      l.insertMediaClip(t, a);
    },
    [l]
  ), Tl = b.useCallback(
    (t, a, p) => {
      l.upsertSubtitleCue(t, a, p);
    },
    [l]
  ), Ml = b.useCallback(() => l.beginHumanTimelineTransaction(), [l]), Rl = b.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), xl = b.useMemo(() => {
    const t = (w.assetReferences ?? []).map((f) => `${f.id}:${f.name}:${f.referenceUris.join(",")}`).join("|"), a = xs(w), p = a.map((f) => {
      const C = (f.id === (w.activeTimelineId ?? a[0]?.id) ? w.tracks : f.tracks).map((T) => `${T.id}:${T.clips.map((_) => `${_.id}@${_.mediaRef.uri}`).join(",")}`).join(";");
      return `${f.id}:${f.name}:${C}`;
    }).join("||");
    return `${w.revision}\0${t}\0${p}`;
  }, [w.revision, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId]), _l = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const a of w.assetReferences ?? [])
      for (const p of a.referenceUris)
        t.add(p);
    return t;
  }, [w.assetReferences]), tn = b.useCallback(() => {
    if (!e?.listProjectResources) return;
    const t = ye.current, a = l.getSnapshot().project.id, p = ++Lo.current;
    Zs((f) => ({
      scopeKey: t,
      items: f.scopeKey === t ? f.items : He,
      truncated: f.scopeKey === t ? f.truncated : !1,
      loading: !0,
      error: null
    })), e.listProjectResources({ projectId: a }).then((f) => {
      p !== Lo.current || ye.current !== t || l.getSnapshot().project.id !== a || f.projectId !== a || Zs({
        scopeKey: t,
        items: f.items,
        truncated: f.truncated,
        loading: !1,
        error: null
      });
    }).catch((f) => {
      p !== Lo.current || ye.current !== t || Zs((g) => ({
        scopeKey: t,
        items: g.scopeKey === t ? g.items : He,
        truncated: !1,
        loading: !1,
        error: f instanceof Error ? f.message : String(f)
      }));
    });
  }, [e, l]), xt = b.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (Pt.current && (clearTimeout(Pt.current), Pt.current = null), t) {
          tn();
          return;
        }
        Pt.current = setTimeout(() => {
          Pt.current = null, tn();
        }, 120);
      }
    },
    [e, tn]
  ), sn = b.useRef(xt);
  sn.current = xt, b.useEffect(() => () => {
    Pt.current && (clearTimeout(Pt.current), Pt.current = null);
  }, []);
  const Mi = b.useRef(null);
  b.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = Mi.current !== Me;
    if (Mi.current = Me, t) {
      Zs(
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
    xl,
    xt
  ]);
  const Bl = b.useMemo(() => {
    if (e?.listProjectResources) return He;
    const t = /* @__PURE__ */ new Map(), a = xs(w), p = w.activeTimelineId ?? a[0]?.id, f = (g) => {
      const C = bs[g];
      return typeof C == "string" && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(C) ? C : null;
    };
    for (const g of w.assetReferences ?? []) {
      const C = g.referenceUris[0] ?? `ovs://asset/${g.id}`, T = g.kind === "3d_model" || g.kind === "3d", _ = g.kind === "audio";
      t.set(C, {
        id: `res_${g.id}`,
        filePath: C,
        uri: C,
        name: g.name,
        mediaKind: T ? "3d" : _ ? "audio" : "image",
        category: T ? "3d_motion" : "reference",
        isRenderOutput: !1,
        isReferenceAsset: !0,
        canReveal: !1,
        assetReferenceId: g.id,
        assetReferenceKind: g.kind,
        ...g.brandHexColors ? { brandHexColors: g.brandHexColors } : {},
        sourceTag: "reference_asset",
        playbackUrl: f(C),
        modifiedAtMs: Date.parse(w.updatedAt) || 0,
        usedInTimelineIds: [],
        usedInTimelineNames: []
      });
    }
    for (const g of a) {
      const C = g.id === p ? w.tracks : g.tracks;
      for (const T of C)
        for (const _ of T.clips) {
          if (_.mediaRef.kind === "missing") continue;
          const M = _.mediaRef.uri, O = t.get(M);
          if (O) {
            O.usedInTimelineIds.includes(g.id) || t.set(M, {
              ...O,
              usedInTimelineIds: [...O.usedInTimelineIds, g.id],
              usedInTimelineNames: [...O.usedInTimelineNames, g.name]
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
            playbackUrl: f(M),
            modifiedAtMs: Date.parse(w.updatedAt) || 0,
            usedInTimelineIds: [g.id],
            usedInTimelineNames: [g.name]
          });
        }
    }
    return [...t.values()];
  }, [e, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId, w.updatedAt, bs]), Al = e?.listProjectResources ? ys.scopeKey === Me ? ys.items : He : Bl, wl = b.useCallback(
    () => $o((t) => !t),
    []
  ), El = b.useCallback(
    () => $o(!1),
    []
  ), jl = b.useCallback(() => {
    xt(!0);
  }, [xt]), Nl = q(() => {
    Ko().then(() => {
      xt(!0);
    });
  }), Ol = b.useCallback(
    (t) => {
      const a = t.mediaKind === "audio" ? "audio" : t.mediaKind === "image" ? "image" : "video", p = t.filePath || t.uri;
      if (!p) return !1;
      const f = t.mimeType ?? (a === "audio" ? "audio/wav" : a === "image" ? "image/png" : "video/mp4"), g = t.durationSec && t.durationSec > 0 ? t.durationSec : a === "image" ? 5 : 4, C = a !== "audio" && (t.sourceTag === "blender" || t.sourceTag === "hyperframes" || t.category === "3d_motion"), T = a === "audio" && t.sourceTag === "voiceover";
      try {
        if (!l.importMediaFiles([
          {
            filePath: p,
            name: t.name,
            mimeType: f,
            kind: a,
            durationSeconds: g,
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
            (pe, ie) => Math.max(
              pe,
              ie.timelineStart.value + ie.sourceRange.duration.value
            ),
            0
          );
          l.moveClip(
            O,
            W.id,
            re(be, z)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && Ws([[p, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, Ws]
  ), Dl = b.useCallback(
    (t) => {
      const a = l.getSnapshot().project, p = t.uri || t.filePath;
      if ((a.assetReferences ?? []).find(
        (M) => t.assetReferenceId && M.id === t.assetReferenceId || p && M.referenceUris.includes(p) || t.filePath && M.referenceUris.includes(t.filePath)
      ))
        return !0;
      const g = /* @__PURE__ */ new Set([
        "character",
        "product_sku",
        "scene",
        "brand_palette",
        "lut_preset",
        "3d_model",
        "3d",
        "audio"
      ]), C = t.assetReferenceKind && g.has(t.assetReferenceKind) ? t.assetReferenceKind : t.mediaKind === "audio" ? "audio" : t.mediaKind === "3d" || t.sourceTag === "blender" ? "3d_model" : p.includes("characters/") ? "character" : p.includes("products/") ? "product_sku" : "scene";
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
  ), $l = b.useCallback(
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
      "data-pro-inspector-open": String(ae),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ ve.jsx(
          $u,
          {
            projectName: w.name,
            locale: G,
            carrierMode: s,
            linkedGroupLabel: En ?? (Te.length > 0 ? `Orca 协作群 · ${Te.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: _r?.displayName ?? null,
            splitCompareOpen: ot,
            pluginProposalsOpen: js,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: Ne,
            activeBotCount: xr,
            pendingProposalCount: Is.length,
            pendingNeedsMeCount: Ut.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: J,
            githubPopoverOpen: je,
            systemPopoverOpen: Je,
            projectMenuOpen: ze,
            onRenameProject: qr,
            onToggleProjectMenu: Xr,
            onToggleOrcaPopover: Qr,
            onToggleGitHubPopover: Jr,
            onToggleSplitCompare: Ci,
            onTogglePluginProposals: Yr,
            onOpenExportModal: ec,
            onToggleLocale: tc,
            onToggleSystemPopover: sc
          }
        ),
        !U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Fd,
          {
            open: js,
            locale: G,
            pendingPatches: Is,
            pendingNeedsMeCards: Ut,
            activeExecutionPlan: N.activeExecutionPlan,
            conflictSessions: oi,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: ni,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: ot ? Vo?.patchId ?? null : null,
            activeCompareCandidateId: ot ? vs?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: wn,
            onClose: () => Vt(!1),
            onAcceptPatch: bi,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), Ot === t && mt(null);
            },
            onToggleComparePatch: (t) => {
              Dt(null), ot && Ot === t ? We(!1) : (mt(t), We(!0));
            },
            onSelectNeedsMeOption: Ps,
            onFreeformNeedsMeReply: Ii,
            onToggleSplitCompareCandidate: (t, a) => {
              ot && vs?.candidateId === t ? (We(!1), Dt(null)) : (mt(null), Dt({ candidateId: t, patch: a }), We(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: ki
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Hd,
          {
            open: J,
            locale: G,
            projectName: w.name,
            orcaHostProbe: Ne,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: jn,
            discoveredBots: Ie,
            boundProjectPath: se,
            probing: Xn,
            onClose: () => Ee(!1),
            onRecheckHost: Jo,
            onOpenOrcaApp: Qo,
            onImportTeam: () => {
              Ee(!1), qo("import-group");
            },
            onBindAndWatchProject: Xo,
            onCopyText: Ht
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Gd,
          {
            open: ze,
            locale: G,
            boundProjectPath: se,
            projects: hs,
            loading: P,
            statusMessage: Yn,
            onClose: () => Ce(!1),
            onOpenNativeDialog: e?.openProjectFile ? Yo : void 0,
            onNewProject: e?.newProject ? vi : void 0,
            onSaveProject: e?.saveProjectFile ? () => en() : void 0,
            onOpenKnownProject: Gr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Kd,
          {
            open: je,
            locale: G,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(se) ? null : se,
            projectId: w.id,
            projectName: w.name,
            activeTimelineName: yi(),
            accountContext: K,
            accountLoading: X,
            versionHistory: he,
            historyLoading: ge,
            autoCheckpointEnabled: Be,
            busy: br,
            statusMessage: Ir,
            onClose: () => _e(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Fr : void 0,
            onRefreshContext: Ss,
            onCopyText: Ht,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: Xe,
            onRollbackVersion: zr,
            onRunAction: Zr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          zd,
          {
            open: Je,
            locale: G,
            revision: w.revision,
            invariantsValid: N.invariants.valid,
            boundProjectPath: se,
            diagnostics: vr,
            statusNote: Yn,
            onClose: () => Ke(!1),
            onOpenProjectFile: e?.openProjectFile ? Yo : void 0,
            onNewProject: e?.newProject ? vi : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => en() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => en(!0) : void 0,
            onOpenModelSettings: () => Ks(!0)
          }
        ),
        /* @__PURE__ */ ve.jsxs(
          "div",
          {
            className: `aio-main-stage ${U.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              U.embedBotChat && /* @__PURE__ */ ve.jsx(
                Lu,
                {
                  canUndoChatActions: oc,
                  onUndoChatActions: nc,
                  onAdoptChatActions: ic,
                  onConfirmChatMedia: ac,
                  onConfirmAllChatMedia: rc,
                  teamLiveStatus: N.teamLiveStatus,
                  locale: G,
                  demoBusy: mr,
                  demoStatusMessage: fr,
                  pendingPatches: Is,
                  takeProposals: Tr,
                  activeComparePatchId: ot ? Vo?.patchId ?? null : null,
                  activeCompareCandidateId: ot ? vs?.candidateId ?? null : null,
                  guardrailMessage: gr,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger ?? He,
                  vaultRecords: ur,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Ho : void 0,
                  activeExecutionPlan: N.activeExecutionPlan,
                  pendingNeedsMeCards: Ut,
                  conflictSessions: oi,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: ni,
                  rolledBackAuditIds: Pr,
                  roomTitle: En,
                  orcaGroupTitle: jn,
                  roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ne?.runtimeReachable,
                  discoveredBots: Ie,
                  defaultResponderBotId: De,
                  roomMessages: Zo.messages,
                  harnessManifest: jr,
                  continueInOrcaNote: Fa,
                  orcaDispatchFeedback: Ro,
                  projectName: w.name,
                  environments: Ga,
                  activeEnvironmentId: Ae,
                  onSelectEnvironment: cc,
                  installedEngines: xo,
                  loadingEngines: Va,
                  engineModels: Bo,
                  loadingModels: Za,
                  selectedAgentId: ht,
                  selectedModelId: jt,
                  selectedEffort: gs,
                  onSelectEngine: lc,
                  onSelectModel: dc,
                  onSelectEffort: uc,
                  memberSessions: qa,
                  activeSessionId: ss,
                  loadingSessions: Ja,
                  onOpenSessionsPopover: pc,
                  onSelectSession: hc,
                  onCreateNewSession: mc,
                  onRenameSession: fc,
                  mentionOnlyMode: Us,
                  onToggleMentionOnlyMode: gc,
                  onSteerNowMessage: vc,
                  onResolveRuntimeApproval: yc,
                  onRecoverFailedMessage: bc,
                  onOpenRoleSoulEditor: Ic,
                  queuedFollowUps: sr,
                  nativeFollowUp: Te.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: kc,
                  onOpenManageBotsDrawer: Cc,
                  onOpenImportOrcaGroupWizard: Sc,
                  onOpenCreateTeamTemplateWizard: Pc,
                  onContinueInOrca: Tc,
                  canRetryOrcaReply: Mc,
                  onRetryOrcaReply: Rc,
                  onRetryOrcaDispatch: xc,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: _c,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: wn,
                  onUpsertNeedsMeCard: wa,
                  onDismissNeedsMeCard: Ea,
                  onInterruptTurn: Bc,
                  onQueueFollowUp: Ac,
                  onRunFourBotDemo: wc,
                  onSendInstruction: Ec,
                  defaultAestheticScopeTag: fi,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? jc : void 0,
                  onSubmitTasteCorrection: Nc,
                  onDirectExportFromAesthetic: Oc,
                  onLocalizedClipRedo: Dc,
                  onAcceptPatch: $c,
                  onRetryPatch: Lc,
                  onRejectPatch: Uc,
                  onToggleComparePatch: Fc,
                  onPromoteTakeProposal: Hc,
                  onChangePermissionMode: Gc,
                  onUpdateBudgetCap: Kc,
                  onTriggerDemoCostApproval: zc,
                  onTriggerDemoConflict: Vc,
                  onTriggerDemoBudgetCap: Zc,
                  onSelectNeedsMeOption: Wc,
                  onFreeformNeedsMeReply: qc,
                  onToggleSplitCompareCandidate: Qc,
                  onToggleAutoApprovePolicy: Jc,
                  onRollbackConflictAudit: Xc,
                  shotRoutingPreview: ir,
                  onOpenModelSettings: Yc,
                  virtualGroupRelayStatus: Eo,
                  onStopTeamCollaboration: el,
                  onTriggerShotRoutingPreview: tl,
                  nativeNeedMeSnapshots: Ys,
                  nativeNeedMeErrors: Br,
                  onResolveNativeNeedMe: Ar,
                  onAuthorizeIntermediateMedia: wr,
                  onAddIntermediateMediaToTimeline: Er
                }
              ),
              U.embedBotChat && E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
                un,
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
                Uu,
                {
                  locale: G,
                  embedBotChat: U.embedBotChat,
                  project: w,
                  activeClip: kr,
                  auditioning: !!Go,
                  activeGraph: ti,
                  playbackUrls: bs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: hr,
                  previewProxyStatusByUri: pr,
                  projectFilePath: se,
                  luts: w.luts,
                  playhead: w.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: zs,
                  canUndo: N.canUndo,
                  canRedo: N.canRedo,
                  cursorsHidden: Nt,
                  splitCompareOpen: ot,
                  splitPositionPct: lr,
                  comparePatch: Vo,
                  isExpanded: E.expandedZone === "preview",
                  onToggleExpand: E.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? sl : void 0,
                  onOpenProject: e?.openProjectFile ? Si : void 0,
                  onGenerateFirstShot: ol,
                  onTogglePlay: nl,
                  onUndo: Pi,
                  onRedo: Ti,
                  onToggleCursorsHidden: il,
                  onToggleSplitCompare: Ci,
                  onChangeSplitPosition: dr
                }
              ),
              ae && E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
                un,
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
                Vd,
                {
                  generationCard: /* @__PURE__ */ ve.jsx(
                    Fu,
                    {
                      project: w,
                      clip: Rt,
                      focusPrompt: Re,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Oo,
                      quote: e?.falQuote,
                      run: Cr,
                      adopt: (t) => {
                        const a = l.adoptFalTake(t);
                        return a && Ue(!1), a;
                      },
                      audition: (t, a) => {
                        Ue(!1), qe({ clipId: t, takeId: a }), l.selectClip(t);
                        const p = Bs(l.getSnapshot().project);
                        p && l.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => Ks(!0)
                    }
                  ),
                  locale: G,
                  connectedMemberCount: Te.filter((t) => !t.paused).length,
                  open: ae,
                  project: w,
                  activeClip: Rt,
                  activeGraph: ti,
                  luts: w.luts,
                  onToggleOpen: () => we((t) => !t),
                  onUpdateColorGrade: (t, a, p) => l.updateColorGrade(t, a, p),
                  onUpdateLut3d: (t, a, p, f) => l.updateLut3d(t, a, p, f),
                  onUpdateVisualBible: (t) => l.updateVisualBible(t),
                  onUpdateAudioMix: (t, a, p) => {
                    const f = w.tracks.filter((g) => g.kind === "audio").map((g) => g.id);
                    l.updateAudioMixSpec(t, {
                      ducking: {
                        enabled: a,
                        attenuationDb: p,
                        bgmTrackIds: f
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
                  manimProbe: La,
                  onApplyMathExplainer: (t, a) => {
                    l.applyMathExplainerScene(t, a);
                  },
                  onClearMathExplainer: (t) => {
                    l.clearMathExplainerScene(t);
                  },
                  onUpdateSubtitleCue: (t, a, p) => {
                    l.upsertSubtitleCue(t, a, p);
                  },
                  onPatchMotionParam: yl
                }
              )
            ]
          }
        ),
        E.expandedZone === "none" && /* @__PURE__ */ ve.jsx(
          un,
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
          Hu,
          {
            onImportMedia: e?.importMediaFiles ? rl : void 0,
            importingMedia: Vn,
            locale: G,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: ks,
            botActions: Mr,
            choreoEnteringTargets: N.choreoEnteringTargets,
            choreoPendingTargetIds: N.choreoPendingTargetIds,
            choreoActiveTargetId: N.choreoActiveTargetId,
            choreoRevealedTargetIds: N.choreoRevealedTargetIds,
            isPlaying: zs,
            isHumanTimelineDragging: N.isHumanTimelineDragging,
            cursorsHidden: Nt,
            onFlushBotChoreography: al,
            canUndo: N.canUndo,
            canRedo: N.canRedo,
            lastTimelineError: N.lastTimelineError,
            nowMs: zo,
            trackDensity: E.trackDensity,
            onChangeTrackDensity: E.setTrackDensity,
            isExpanded: E.expandedZone === "timeline",
            onToggleExpand: E.toggleExpandTimeline,
            onSelectClip: cl,
            onScrubPlayhead: ll,
            onSplitAtPlayhead: dl,
            onSplitClipAtFrame: ul,
            onMoveClip: pl,
            onTrimClip: hl,
            onRippleDeleteClip: ml,
            onCloseTrackGaps: fl,
            onSnapCutsToBeats: gl,
            onToggleTrackSolo: bl,
            onToggleTrackMute: Il,
            onToggleTrackLock: kl,
            onAddVideoTrack: Cl,
            onAddAudioTrack: Sl,
            onInsertMediaClip: Pl,
            onUpsertSubtitleCue: Tl,
            onUndo: Pi,
            onRedo: Ti,
            onBeginTimelineTransaction: Ml,
            onEndTimelineTransaction: Rl,
            onSwitchTimeline: (t) => {
              Ue(!1), qe(void 0), l.switchTimeline(t);
            },
            onCreateTimeline: () => {
              Ue(!1), qe(void 0);
              const t = xs(l.getSnapshot().project).length;
              l.createTimeline({ name: `时间轴 ${t + 1}` });
            },
            onDuplicateTimeline: (t) => {
              Ue(!1), qe(void 0), l.duplicateTimeline(t);
            },
            onRenameTimeline: (t, a) => l.renameTimeline(t, a),
            onDeleteTimeline: (t) => {
              Ue(!1), qe(void 0), l.deleteTimeline(t);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? Kr : void 0,
            importingTimelineProject: Ye,
            onCutDeadAir: vl,
            cuttingDeadAir: $e
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Gu,
          {
            presence: ks,
            containerRef: Q,
            hidden: Nt,
            nowMs: zo,
            activeTargetId: N.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Zd,
          {
            open: Do,
            locale: G,
            items: Al,
            loading: ys.loading,
            truncated: ys.truncated,
            errorMessage: ys.error,
            assetReferenceUris: _l,
            onToggleOpen: wl,
            onClose: El,
            onRefresh: e?.listProjectResources ? jl : void 0,
            onImportMedia: e?.importMediaFiles ? Nl : void 0,
            onAddToTimeline: Ol,
            onSetAsReferenceAsset: Dl,
            onRevealInFinder: e?.revealProjectResource ? $l : void 0
          }
        ),
        /* @__PURE__ */ ve.jsx(
          Wd,
          {
            hostAdapter: e,
            project: w,
            open: jo,
            initialFormat: rr,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => No(!1),
            onPlanExport: Wr
          }
        ),
        /* @__PURE__ */ ve.jsx(
          qd,
          {
            open: Xt,
            locale: G,
            modelPoolConfig: w.modelPoolConfig,
            budgetGuard: w.budgetGuard,
            costLedger: w.costLedger,
            cycleSpentUsd: w.cycleSpentUsd,
            onClose: () => Ks(!1),
            onUpdateModelPool: (t) => {
              const a = l.updateModelPoolConfig(t);
              ne(
                `已更新模型池配置：共勾选 ${a.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (t) => {
              const a = l.updateBudgetGuard(t);
              ne(
                `已保存三档额度上限：单次 $${a.runCostCapUsd.toFixed(2)} / 工程 $${a.projectCostCapUsd.toFixed(2)} / 周期 $${a.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Ht,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Vs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? gi : void 0
          }
        ),
        U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Qd,
          {
            open: go,
            locale: G,
            discoveredBots: Ie,
            defaultResponderBotId: De,
            probeDurationMs: nr,
            refreshing: Xn,
            statusMessage: Sa,
            statusTone: Pa,
            handoffPromptText: Ta,
            autoExpandPrompt: Da,
            hostOffline: Ne !== null && (Ne.status === "installed_not_running" || Ne.status === "not_installed"),
            mcpInstallFailedBotIds: Ma,
            onClose: () => vo(!1),
            onRefresh: Ft,
            onAuthorizeBot: ri,
            onEnsureBotVideoStudioMcp: Nr,
            onSetDefaultLead: ui,
            onProposeNewBot: Lr,
            onCopyPrompt: Ht,
            onOpenRoleSoulEditor: (t, a) => {
              vo(!1), Fn(t ?? De ?? null), Un(a ?? "soul"), wo(!0);
            }
          }
        ),
        U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Jd,
          {
            open: Ya,
            locale: G,
            initialTab: er,
            bots: Ie.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: tr ?? De,
            environmentId: Ae,
            onClose: () => wo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        U.embedBotChat && /* @__PURE__ */ ve.jsx(
          Xd,
          {
            open: bo,
            initialTab: Ra,
            locale: G,
            provisioningMode: St,
            existingGroups: _n,
            discoveredBots: Ie,
            loadingGroups: _a,
            busy: Ba,
            provisioningResult: ko,
            statusMessage: ja,
            statusTone: Na,
            errorMessage: $a,
            autoExpandPrompt: Oa,
            onClose: () => xn(!1),
            onRefreshGroups: li,
            onImportGroup: Or,
            onProvisionTemplate: Dr,
            onRefreshTemplateStatus: $r,
            onCopyGuidedSetup: Ht,
            onOpenOrcaApp: gi
          }
        )
      ]
    }
  );
}
const xp = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "06dab47fff340f0eb1731254b7192cc86a84eaf1",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Dd
});
function _p(y, e) {
  const s = Ul.createRoot(y);
  return s.render(_i.createElement(Yi, e)), {
    rerender(o) {
      s.render(_i.createElement(Yi, o));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  wp as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Ep as ActiveStudioSessionPointerSchema,
  Fh as AestheticScoreBadge,
  Ah as AestheticTasteFeedbackPopover,
  jp as BANNED_TEAM_JARGON_TOKENS,
  Qe as BOT_ROLE_DEFAULTS,
  Np as BUILTIN_DIRECTOR_SKILL_IDS,
  Op as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  od as BotActionEventSchema,
  Dp as BotDrivenParameterPatchSchema,
  sd as BotPresenceStateSchema,
  $p as BuiltinDirectorSkillIdSchema,
  Lp as CLIP_TRANSITION_PRESET_IDS,
  Eh as COMMERCIAL_MOTION_TEMPLATES,
  jh as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Up as ClipTransitionPresetIdSchema,
  ra as ClipTransitionSchema,
  Fp as CollaborationRoomStateSchema,
  ha as CommercialMotionBaseParamsSchema,
  pa as CommercialMotionTemplateIdSchema,
  Hp as DEFAULT_FAL_MODEL_CATALOG,
  bn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Gp as DEFAULT_POSTPROCESSING_STACK,
  Kp as DIRECTOR_SKILLS_CATALOG,
  zp as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Vp as DirectorSkillCatalogEntrySchema,
  Zp as DirectorSkillUpstreamSourceSchema,
  id as GitHubBindingStateSchema,
  Wp as GitHubBotActionRequestSchema,
  qp as MATH_EXPLAINER_TEMPLATES,
  Qp as MATH_EXPLAINER_TEMPLATE_IDS,
  Jp as MIT_GL_TRANSITION_MANIFEST,
  Nh as MOTION_3D_PRESETS,
  Xp as MOTION_3D_PRESET_IDS,
  Jl as MathExplainerSceneSchema,
  Hl as Motion3DPresetIdSchema,
  ia as Motion3DSceneSchema,
  Gu as MultiBotCursorLayer,
  Sd as NeedsMeDecisionCardSchema,
  xd as ORCA_PLUGIN_INSTALL_COMMAND,
  Dd as OVS_CORE_SCHEMA_VERSION,
  Yp as OrcaBotServerInfoSchema,
  eh as OrcaHostProbeResultSchema,
  th as OrcaHostProbeResultV2Schema,
  sh as PRESET_VIDEO_TEAM_TEMPLATES,
  Oh as PROGRAMMATIC_MOTION_TEMPLATES,
  oh as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  nh as PluginSidebarCockpitStateSchema,
  ih as PostprocessingStackSchema,
  Yl as ProgrammaticMotionParamsSchema,
  ah as ProgrammaticMotionSceneSchema,
  Xl as ProgrammaticMotionTemplateIdSchema,
  as as ProjectDocumentSchema,
  rh as ProjectVisualBibleSchema,
  ch as ProposeNewStudioBotResultSchema,
  lh as StudioBotCapabilityRecordSchema,
  dh as StudioCarrierModeSchema,
  uh as StudioHostCapabilitiesSchema,
  ao as TEAM_CREATION_HANDOFF_HINT_ZH,
  ph as TeamProvisioningError,
  hh as TeamProvisioningResultSchema,
  mh as TimelineSequenceSchema,
  xp as VENDOR_PROVENANCE,
  Hh as VisualTreatmentCard,
  Yi as WorkbenchApp,
  bp as WorkbenchStore,
  td as applyConfirmedBotPatchToProject,
  ld as applyTimelineEditProposalInProject,
  fh as assertSafeCliBotRef,
  Ei as buildGuidedGroupSetupPayload,
  gh as buildMultiBotCollabPrompt,
  jd as buildSanitizedOfferCommand,
  Bd as buildSingleBotCreationPromptZh,
  Ad as buildSingleBotCreationTargetHintZh,
  Ed as buildTeamCreationBotPromptZh,
  vh as classifyStudioBotLinkState,
  wt as createBuiltinLocalPerspectiveBots,
  bt as createDefaultCollaborationRoomState,
  _d as createDefaultHarnessManifest,
  yh as createDefaultPostprocessingStack,
  bh as createInitialProject,
  re as createRationalTime,
  Rd as createStudioHostCapabilities,
  Ge as createTimeRange,
  ea as createTimelineInProject,
  na as deleteTimelineInProject,
  ta as duplicateTimelineInProject,
  ed as fromBridgeV1ApplyBotPatch,
  Ih as fromBridgeV1GitHubSyncAction,
  kt as getActiveTimelineId,
  kh as getDirectorSkillById,
  Ch as getDirectorSkillsForRole,
  Sh as getMitTransitionManifestEntry,
  mu as getMotion3DPreset,
  xu as getProgrammaticMotionTemplate,
  xs as getProjectTimelines,
  ql as importTimelinesIntoProject,
  rd as inspectTimelineForProject,
  Du as isBotPresenceActive,
  Ph as isBuiltinDirectorSkillId,
  Dh as listCommercialMotionTemplates,
  Th as listMitTransitionPresets,
  $h as listMotion3DPresets,
  Lh as listProgrammaticMotionTemplates,
  Mh as matchExplicitDirectorSkillIdInText,
  _p as mountWorkbenchUi,
  cd as proposeTimelineEditInProject,
  oa as renameTimelineInProject,
  Gh as resolveActiveClipTransitionAtPlayhead,
  Kh as resolveClipCommercialMotion,
  Td as routeRoomMessage,
  Rh as sanitizeSafeCliBotRef,
  xh as searchOfflineFalModels,
  md as selectModelForShot,
  sa as switchTimelineInProject,
  Ze as syncActiveTimelineSnapshot,
  _h as toBridgeV1Snapshot,
  yt as validateProjectInvariants
};
