/* Bundled offline from IcestoneTech/video-studio-core@6e3634dc9a5997d8257893d203a83b42d22a78c0 (@ovs/workbench-ui) */
import { r as y, j as me, c as Pd, R as Wi } from "./react-vendor.js";
import { getActiveTimelineId as kt, aB as mo, B as An, syncActiveTimelineSnapshot as Qe, createTimelineInProject as ba, getProjectTimelines as Bs, duplicateTimelineInProject as Ia, switchTimelineInProject as Sa, renameTimelineInProject as ka, deleteTimelineInProject as Ca, createTimeRange as Ke, ClipSchema as hs, S as Td, z as St, aC as Md, M as Pa, createRationalTime as ce, aD as Ta, aE as Ma, validateProjectInvariants as bt, aF as It, o as Ra, t as Rd, aG as xd, createBlankStudioProject as _d, ProjectDocumentSchema as rs, AssetReferenceSchema as pn, l as Bd, aH as Ad, aI as wd, importTimelinesIntoProject as Ed, aJ as jd, MathExplainerSceneSchema as Od, e as Nd, d as Dd, aK as $d, Z as Xe, ac as Ld, aL as Ud, aM as Fd, aN as Hd, aO as Gd, a as Kd, aP as zd, aQ as Vd, aR as Zd, aS as Wd, a4 as qi, az as qd, a8 as Qd, aT as Jd, ae as Mn, aU as Xd, aV as Yd, a3 as eu, aW as tu, aX as Qi, aY as su, aZ as hn, a_ as ou, a$ as nu, b0 as iu, b1 as au, b2 as ru, a6 as wt, parseOvsActionsFromReply as ao, orcaHistoryFingerprint as ro, b3 as vt, b4 as mn, extractFallbackLocalMediaActionsFromReply as fn, b5 as cu, b6 as Rn, routeRoomMessage as lu, a9 as du, b7 as fo, b8 as uu, a5 as Ji, am as pu, a7 as hu, b9 as mu, ba as fu, bb as gu, bc as yu, bd as vu, be as Xi, af as bu, bf as co, extractRawMentionHandles as Iu, O as Su } from "./core-schema.js";
import { bg as bh, bh as Ih, bi as Sh, BUILTIN_DIRECTOR_SKILL_IDS as kh, bj as Ch, bk as Ph, BuiltinDirectorSkillIdSchema as Th, U as Mh, bl as Rh, bm as xh, as as _h, bn as Bh, DIRECTOR_SKILLS_CATALOG as Ah, DIRECTOR_SKILLS_UPSTREAM_SOURCE as wh, DirectorSkillCatalogEntrySchema as Eh, DirectorSkillUpstreamSourceSchema as jh, bo as Oh, MATH_EXPLAINER_TEMPLATES as Nh, MATH_EXPLAINER_TEMPLATE_IDS as Dh, w as $h, bp as Lh, bq as Uh, br as Fh, bs as Hh, aA as Gh, bt as Kh, bu as zh, c as Vh, bv as Zh, ProjectVisualBibleSchema as Wh, bw as qh, ReadMemberSessionHistoryInputSchema as Qh, ReadMemberSessionHistoryResultSchema as Jh, bx as Xh, by as Yh, bz as em, bA as tm, bB as sm, TimelineSequenceSchema as om, bC as nm, an as im, bD as am, bE as rm, createInitialProject as cm, bF as lm, getDirectorSkillById as dm, getDirectorSkillsForRole as um, D as pm, isBuiltinDirectorSkillId as hm, bG as mm, matchExplicitDirectorSkillIdInText as fm, bH as gm, ar as ym, ah as vm } from "./core-schema.js";
import { I as ku, W as xa, D as lo, d as Yi, e as Cu, f as Pu, P as Tu, O as Mu, g as Ru, G as xu, S as _u, h as Bu, R as Au, E as wu, i as Eu, B as ju, V as Ou, j as Nu, k as Du, T as $u, l as Lu, m as ps, n as Uu } from "./workbench-modals.js";
import { A as Im } from "./workbench-modals.js";
import { D as Fu, q as Hu, s as Gu, v as Ku, t as zu, u as Vu, w as Zu, x as Wu, y as qu, A as Qu, B as Ju, z as Xu, E as Yu, F as ep, G as _a, H as js, I as xn, J as Ba, K as go, j as tp, k as Aa, m as wa, l as Ea, T as ds, L as ja, O as sp, Q as ea, R as ta, S as op, U as yo, V as sa, X as oa, Y as na, Z as ia, _ as np, $ as ip, a0 as ap, a1 as rp, a2 as cp, a3 as lp, a4 as dp, a5 as gn, a6 as up, a7 as pp, a8 as hp, a9 as mp, n as fp } from "./ovs-engines.js";
import { o as km, aa as Cm, M as Pm, P as Tm, ab as Mm, ac as Rm, ad as xm } from "./ovs-engines.js";
import { r as gp, p as yp, b as _n, g as vp, B as bp, d as cs, e as yn, h as ws, i as Ip, j as Sp, k as kp, l as ls, m as Cp, n as Pp, A as Tp, o as Mp, q as vn, P as Rp, F as xp, s as _p, M as Bp, t as Ap, v as aa } from "./workbench-components.js";
import { w as Bm, V as Am, x as wm, y as Em } from "./workbench-components.js";
const ra = "ovs.webgpu-compositor", ca = "ovs.export-interop", la = Fu.id, wn = {
  serializeProjectToOtio: Zu,
  validateOtioDocument: Vu,
  exportProjectToFcpxml: zu,
  validateFcpxmlDocument: Ku,
  createDefaultLocalRenderSpec: Gu,
  planFfmpegRender: Hu
}, wp = [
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
function da(b) {
  const e = b.list(), s = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), o = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), i = wp.filter(
    (u) => e.some(
      (m) => !m.isMock && m.capabilities.includes(u)
    )
  ), n = s.length, r = n > 0 ? "external_enhanced" : "builtin_ready", d = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : ep;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: o.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: i
  };
}
function Ep() {
  return {
    manifest: {
      id: ra,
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
      const b = Date.now(), e = await yp(), s = Math.max(0, Date.now() - b);
      return {
        connectorId: ra,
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
    async invoke(b) {
      return gp(b);
    }
  };
}
function jp(b = wn) {
  return {
    manifest: {
      id: ca,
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
        connectorId: ca,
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
      return _n(e.project, e.format, {
        ...e.options,
        provider: b
      });
    }
  };
}
function Op(b = {}, e = {}) {
  const s = e.exportProvider ?? wn, o = new Wu(b);
  return o.register(Ep()), o.register(jp(s)), qu(o, e.aiProviders), o.register(new Qu(e.aeBridge)), o.register(new Ju()), o.register(new Xu()), o.register(Yu()), o;
}
function Np(b, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new _a(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return b.register(e);
}
function Dp(b, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new _a(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return b.register(e);
}
function us(b, e) {
  return JSON.stringify([b, e]);
}
function dt(b) {
  return b?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function ua(b, e, s) {
  const o = [], i = [], n = [], r = /* @__PURE__ */ new Set();
  for (const d of b) {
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
class $p {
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
async function Lp(b, e) {
  const s = [], o = [];
  for (const i of b) {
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
function xs(b, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...b, tracks: b.tracks.map((o) => o.id === e.id ? { ...e, clips: s } : o) };
}
function pa(b, e, s) {
  return Ma.parse({ id: s, presetId: b === "cross_dissolve" ? "fade" : b, durationSec: e });
}
function Oa(b, e) {
  const s = (c) => An(c, e), o = (c, u) => {
    const m = Math.round((St(c) + St(u)) * e);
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
  return Qe({
    ...b,
    playhead: s(b.playhead),
    tracks: b.tracks.map((c) => ({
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
function ha(b) {
  return b.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Na(b) {
  const e = b.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Up(b, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (b === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const o = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return o ? `V${o[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (b === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const o = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return o ? `A${o[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (b === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const o = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return o ? `S${o[1]} 字幕` : e;
  }
  return e ?? b;
}
function Da(b, e, s, o = !1) {
  const i = s ? b.tracks.find((n) => n.id === s) : b.tracks.find((n) => n.kind === e);
  if (s) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Na(s);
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
function Fp(b, e) {
  try {
    if (Da(b, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function Hp(b, { action: e, media: s }, o) {
  const i = b.settings.fps, n = (v) => ce(v, i), r = (v) => Math.round(St(v) * i), d = (v, R, A = 0) => v ?? (R === void 0 ? A : Math.round(R * i)), c = (v, R, A = !1) => {
    const C = Da(b, v, R, A);
    if (C) return { track: C, project: b };
    const _ = R ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${o}_track`), j = Ta.parse({ kind: v, id: _, name: Up(v, _) });
    return { track: j, project: { ...b, tracks: [...b.tracks, j] } };
  };
  if (e.type === "create_timeline") {
    const v = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, R = e.aspectRatio ? v[e.aspectRatio] : void 0, A = e.width ?? R?.[0], C = e.height ?? R?.[1];
    return {
      project: ba(b, {
        name: e.name,
        settings: {
          ...A !== void 0 ? { width: A } : {},
          ...C !== void 0 ? { height: C } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const v = Bs(b), R = (A) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const C = v.filter((_) => _.name === e.name);
        if (C.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (C.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${C.map((_) => _.id).join("、")}），请指定具体的 timelineId。`);
        return C[0].id;
      }
      if (A)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return kt(b);
    };
    return e.type === "duplicate_timeline" ? { project: Ia(b, R(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Sa(b, R(!0)) } : e.type === "rename_timeline" ? { project: ka(b, e.timelineId ?? kt(b), e.name) } : { project: Ca(b, R(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: v, width: R = b.settings.width, height: A = b.settings.height, fps: C = i } = e, _ = C === i ? b : Oa(b, C);
    return { project: Qe({ ..._, name: v ?? b.name, settings: { ..._.settings, width: R, height: A, fps: C } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const v = e.type === "add_shot_clip" ? e : void 0, R = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = v?.trackKind ?? (R && v ? b.tracks.find((l) => l.id === R)?.kind ?? Na(R) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), C = c(A, R, !!v?.trackKind);
    if (C.track.locked) throw new Error("轨道已锁定。");
    const _ = s ? Math.floor(s.durationSeconds * i + 1e-6) : d(v?.durationFrames, v?.durationSec, 3 * i), j = Ke(n(0), n(Math.max(1, Math.round(_))));
    if (e.type === "import_local_media" && s) {
      const l = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const Y = hs.parse({
          id: o,
          name: e.title ?? s.name ?? "素材",
          timelineStart: n(d(e.startFrame, e.startSec, 0)),
          sourceRange: j,
          nodeGraphId: b.nodeGraphs[0]?.id,
          mediaRef: l
        }), O = xs(C.project, C.track, []);
        return { project: js(O, C.track.id, Y), primary: Y };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const Y = ha(s.filePath), O = C.track.clips.find(
          (F) => ha(F.mediaRef.uri) === Y
        );
        if (O) {
          const F = {
            ...O,
            name: e.title ?? s.name ?? O.name,
            sourceRange: j,
            mediaRef: { ...O.mediaRef, ...l }
          };
          return {
            project: xs(
              C.project,
              C.track,
              C.track.clips.map((G) => G.id === O.id ? F : G)
            ),
            primary: F,
            warning: `目标轨道 ${C.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const H = C.track.clips.reduce((l, Y) => Math.max(l, r(Y.timelineStart) + r(Y.sourceRange.duration)), 0), U = hs.parse({
      id: o,
      name: e.title ?? v?.label ?? s?.name ?? "分镜",
      timelineStart: n(d(e.startFrame, e.startSec, H)),
      sourceRange: j,
      nodeGraphId: b.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? pa(v.transitionIn, Math.min(0.5, _ / i), `${o}_in`) : void 0
    });
    return { project: js(C.project, C.track.id, U), primary: U };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle");
    let R = e.subtitleId ?? `${o}_cue`, A = e.subtitleId ? v.track.clips.find((F) => F.subtitleCues.some((G) => G.id === R)) : void 0, C = A?.subtitleCues.find((F) => F.id === R);
    const _ = d(e.startFrame, e.startSec, r(C ? C.range.startTime : b.playhead)), j = d(e.endFrame, e.endSec, C ? _ + r(C.range.duration) : _ + Math.round(2 * i));
    if (j <= _) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const F = e.text.trim(), G = j - _;
      for (const pe of v.track.clips) {
        const ye = pe.subtitleCues.find(
          (Se) => Se.text.trim() === F && r(Se.range.startTime) === _ && r(Se.range.duration) === G
        );
        if (ye) {
          A = pe, C = ye, R = ye.id;
          break;
        }
      }
    }
    const H = Td.parse({ id: R, text: e.text, range: Ke(n(_), n(j - _)), style: e.style ?? C?.style }), U = A ?? v.track.clips.find((F) => F.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((F) => F.mediaRef.uri.startsWith("ovs://subtitles/")), l = U ?? hs.parse({
      id: o,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Ke(n(0), n(j)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), Y = l.subtitleCues.some((F) => F.id === R) ? l.subtitleCues.map((F) => F.id === R ? H : F) : [...l.subtitleCues, H], O = {
      ...l,
      subtitleCues: Y,
      sourceRange: { ...l.sourceRange, duration: n(Math.max(j, r(l.sourceRange.duration))) }
    };
    return { project: xs(v.project, v.track, U ? v.track.clips.map((F) => F.id === l.id ? O : F) : [...v.track.clips, O]), primary: { ...O, timelineStart: n(_) } };
  }
  if (e.type === "update_color_grade") {
    const v = b.nodeGraphs.find((D) => D.nodes.some((E) => E.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const R = vp(b.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, C = A && R.find((D) => D.id === A || D.title === A), _ = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, j = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, H = (D, E, ee) => Math.max(E, Math.min(ee, D)), U = j(e.exposure), l = j(e.contrast), Y = j(e.saturation), O = j(e.temperature), F = j(e.warmth), G = U !== void 0 || l !== void 0 || Y !== void 0 || O !== void 0 || F !== void 0, pe = !!(e.lutPreset && !C && _ === void 0);
    if (pe && !G) {
      const D = R.map((E) => E.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let ye = O;
    ye === void 0 && F !== void 0 && (ye = Math.abs(F) <= 1 ? F * 100 : F);
    const Se = ye === void 0 ? _ : H(ye, -100, 100), re = v.nodes.map((D) => {
      if (D.kind === "lut_3d" && C) return { ...D, params: { ...D.params, lutId: C.id } };
      if (D.kind !== "color_grade") return D;
      const E = U !== void 0 ? H(U, -6, 6) : D.params.exposure, ee = l !== void 0 ? H(l, 0, 3) : D.params.contrast, Ee = Y !== void 0 ? H(Y, 0, 3) : D.params.saturation, je = Se ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: E, contrast: ee, saturation: Ee, temperature: je } };
    }), we = C && re.some((D) => D.kind === "lut_3d") && !b.luts.some((D) => D.id === C.id), xe = pe ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...b,
        luts: we ? [...b.luts, C] : b.luts,
        nodeGraphs: b.nodeGraphs.map((D) => D.id === v.id ? { ...v, nodes: re } : D)
      },
      ...xe ? { warning: xe } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: b };
  const u = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, h = e.clipId ?? (m === void 0 ? b.selectedClipId : void 0), I = b.tracks.find((v) => u ? v.id === u : h ? v.clips.some((R) => R.id === h) : v.kind === "video"), x = h ? I?.clips.find((v) => v.id === h) : I?.clips[m ?? -1];
  if (!I || !x) throw new Error("未找到目标片段。");
  if (I.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: xs(b, I, I.clips.filter((v) => v.id !== x.id)) };
  if (e.type === "split_clip") {
    const v = n(d(e.atFrame, e.atSec, r(b.playhead))), R = xn(b, x.id, v), A = R.tracks.find((C) => C.id === I.id)?.clips.find((C) => r(C.timelineStart) === v.value);
    return { project: R, primary: A };
  }
  if (e.type === "move_clip") {
    const v = n(d(e.startFrame, e.startSec, r(x.timelineStart)));
    return { project: Ba(b, x.id, e.targetTrackId ?? I.id, v), primary: { ...x, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = r(x.sourceRange.startTime), R = e.inFrame ?? v, A = v + r(x.sourceRange.duration), C = e.outFrame ?? d(e.durationFrames, e.durationSec, A - R) + R;
    if (C <= R) throw new Error("修剪后的片段必须大于零帧。");
    let _ = b;
    return C > A && (_ = go(_, x.id, "out", n(C - A))), R !== v && (_ = go(_, x.id, "in", n(R - v))), C < A && (_ = go(_, x.id, "out", n(C - A))), { project: _, primary: _.tracks.find((j) => j.id === I.id)?.clips.find((j) => j.id === x.id) };
  }
  let k;
  if (e.type === "set_transition") {
    const v = Math.min(30, St(x.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    k = { ...x, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: pa(e.transitionType ?? e.typeName ?? "fade", v, o) };
  } else if (e.type === "apply_motion_3d") {
    const v = Md.parse(e.preset), R = Pa.parse({ ...tp(v).defaultScene, ...e.params, presetId: v });
    k = { ...x, motion3D: R, postprocessing: R.postprocessing };
  } else {
    const v = Aa.parse(e.preset), R = wa.parse({ ...Ea(v).defaultParams, ...e.params });
    k = { ...x, metadata: { ...x.metadata, commercialMotion: { templateId: v, params: R, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: xs(b, I, I.clips.map((v) => v.id === x.id ? k : v)), primary: k };
}
function bn(b, e, s) {
  let o = b, i;
  const n = [], r = [];
  let d = 0;
  e.forEach((x, k) => {
    try {
      const v = kt(o), R = Hp(o, x, `chat_${mo(s).slice(0, 14)}_${k}`);
      if (R.warning && n.push(R.warning), R.project === o) return;
      const A = kt(R.project);
      o = R.project, A !== v ? i = R.primary : i ??= R.primary, i && i.timelineStart.rate !== o.settings.fps && (i = { ...i, timelineStart: An(i.timelineStart, o.settings.fps) }), r.push(x.action.type);
    } catch (v) {
      d += 1, n.push(`${x.action.type}：${v instanceof Error ? v.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && o.tracks.some((x) => x.clips.some((k) => k.id === i?.id)) ? o = { ...o, selectedClipId: i.id, playhead: i.timelineStart } : o.selectedClipId && !o.tracks.some((x) => x.clips.some((k) => k.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null }), o = Qe(o);
  const c = r.filter((x) => x === "add_shot_clip").length, u = r.filter((x) => x === "upsert_subtitle").length, m = r.includes("update_color_grade"), h = r.filter((x) => x.endsWith("_timeline")).length, I = [
    h ? `${h} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: o, appliedCount: r.length, skippedCount: d, warnings: n, summaryZh: `已同步时间轴：${I || `${r.length} 项编辑`}` };
}
const Es = (b) => b !== null && typeof b == "object" && !Array.isArray(b), As = (b, e) => b === e || JSON.stringify(b) === JSON.stringify(e), In = (b) => Es(b) && Object.keys(b).length === 2 && typeof b.value == "number" && typeof b.rate == "number";
function Gp(b, e) {
  const s = ({ revision: o, updatedAt: i, ...n }) => n;
  return !As(s(b), s(e));
}
function Sn(b) {
  const e = /* @__PURE__ */ new Map();
  for (const s of b) {
    const o = Es(s) ? s.messageId ?? s.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, s);
  }
  return e;
}
function Bn(b, e, s, o) {
  if (As(e, b) || As(e, s)) return s;
  if (As(s, b)) return e;
  if (o && In(b) && In(e) && In(s) && (b.rate !== e.rate || b.rate !== s.rate))
    return As(An(b, s.rate), s) ? e : s;
  if (Es(e) && Es(s) && (b === void 0 || Es(b))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Bn(b?.[n], e[n], s[n], o)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (b === void 0 || Array.isArray(b))) {
    const i = Sn(b ?? []), n = Sn(e), r = Sn(s);
    if (i && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => Bn(i.get(c), n.get(c), r.get(c), o)).filter((c) => c !== void 0);
  }
  return s;
}
function uo(b) {
  const e = b?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function $a(b, e, s, o = !1) {
  const i = e.collaborationRoom, n = s.collaborationRoom, r = b.collaborationRoom ?? (o ? void 0 : i), d = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !i?.messages.length) return b;
  const c = new Map(r?.messages.map((m) => [m.messageId, m])), u = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const h = u.get(m.messageId), I = m.turnTrace?.actionExecution, x = h?.turnTrace?.actionExecution;
    I && (!x || !o || x.status === "proposed" && I.status !== "proposed" || x.status === "applied" && I.status === "undone") || !h && (o || m.turnTrace) || uo(m) && !uo(h) && (!o || !x) ? c.set(m.messageId, m) : h && uo(h) && !uo(m) && c.set(m.messageId, h);
  }
  return {
    ...b,
    collaborationRoom: {
      ...r ?? It(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function Kp(b, e, s, o) {
  if (!b.timelines?.length) return b;
  const i = kt(b);
  if (s.activeTimelineId === o.activeTimelineId)
    return Qe(b);
  const n = kt(e);
  if (!o.timelines?.length && s.timelines?.length && i !== n) {
    const d = b.timelines.map(
      (u) => u.id === n ? { ...u, settings: o.settings, tracks: o.tracks, playhead: o.playhead, selectedClipId: o.selectedClipId ?? null } : u
    ), c = d.find((u) => u.id === i) ?? d[0];
    return { ...b, timelines: d, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = b.timelines.find((d) => d.id === i) ?? b.timelines[0];
  return {
    ...b,
    activeTimelineId: r.id,
    settings: r.settings,
    tracks: r.tracks,
    playhead: r.playhead,
    selectedClipId: r.selectedClipId ?? null
  };
}
function La(b, e) {
  const s = Qe($a(e, b, e, !0));
  return bt(s).valid ? s : e;
}
function zp(b, e, s) {
  const o = b.settings.fps !== e.settings.fps || b.settings.fps !== s.settings.fps;
  try {
    const i = $a(Bn(b, e, s, o), e, s), n = Kp(i, b, e, s), r = o ? Oa(n, n.settings.fps) : n;
    if (bt(r).valid) return r;
  } catch {
  }
  return La(e, s);
}
function En(b, e, s, o) {
  const i = b.tracks.find((r) => r.id === s && r.kind === e) ?? b.tracks.find((r) => r.kind === e);
  if (i) return { project: b, track: i };
  const n = Ta.parse({ id: b.tracks.some((r) => r.id === s) ? `${s}_${b.revision}` : s, name: o, kind: e });
  return { project: { ...b, tracks: [...b.tracks, n] }, track: n };
}
function jn(b, e) {
  return b.clips.reduce((s, o) => {
    const i = Rd(Ke(o.timelineStart, o.sourceRange.duration));
    return Ra(i, s) > 0 ? i : s;
  }, ce(0, e));
}
function Ua(b, e) {
  return ce(Math.max(1, Math.floor(b * e + 1e-6)), e);
}
function Vp(b, e) {
  let s = b;
  const o = b.settings.fps;
  let i;
  for (const [n, r] of e.entries()) {
    const d = r.kind === "audio", c = En(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${b.revision}_${n}`, m = Ua(r.durationSeconds, o), h = Ke(ce(0, o), m);
    s = js(c.project, c.track.id, hs.parse({
      id: u,
      name: r.name,
      timelineStart: jn(c.track, o),
      sourceRange: h,
      nodeGraphId: d ? void 0 : b.nodeGraphs[0]?.id,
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
function Fa(b, e, s) {
  const o = b.mediaRef.metadata?.duration;
  return Ua(b.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, s);
}
function Zp(b, e, s) {
  const o = b.settings.fps, i = En(b, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return b;
  const r = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === r)) return b;
  const d = b.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return js(i.project, i.track.id, hs.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? jn(i.track, o),
    sourceRange: Ke(ce(0, o), Fa(n, s, o)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function Wp(b, e) {
  const s = b.tracks.find((k) => k.kind === "take-candidates"), o = s?.clips.find((k) => k.takes.some((v) => v.id === e)), i = o?.takes.find((k) => k.id === e);
  if (!o || !i || !s) return b;
  const { track: n, project: r } = En(b, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new ds("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = b.settings.fps, c = n.clips.find((k) => k.id === o.metadata?.generationTargetClipId), u = Fa(i, o.sourceRange.duration.value / d, d), m = Ke(
    ce(0, d),
    c && Ra(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), h = {
    ...c ?? o,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? jn(n, d),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? b.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, I = o.takes.filter((k) => k.id !== e), x = {
    ...r,
    selectedClipId: h.id,
    tracks: r.tracks.map((k) => k.id === n.id ? { ...k, clips: c ? k.clips.map((v) => v.id === h.id ? h : v) : [...k.clips, h] } : k.id !== s.id ? k : { ...k, clips: k.clips.flatMap((v) => v.id !== o.id ? [v] : I.length ? [{ ...v, takes: I, mediaRef: I[0].mediaRef }] : []) })
  };
  return ja(x, h.id, e);
}
const qp = "ovs.ae.v1";
function Qp(b) {
  return {
    status: b.status,
    platform: b.platform,
    aerenderPath: b.aerenderPath,
    version: b.version,
    installedPlugins: [...b.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function Jp(b, e) {
  const s = xa.find(
    (o) => o.id === b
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
function Xp(b, e) {
  const s = {};
  for (const o of b.connectors) {
    if (o.kind !== "ai-provider") continue;
    const n = e.get(o.id)?.manifest?.providerId;
    n && (s[n] = o.health ? o.health.status : "unchecked");
  }
  return s;
}
function Yp(b) {
  const e = b.audioMixSpec ?? yo(-14), s = b.voiceProfiles?.[0] ?? null;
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
function eh(b) {
  const e = b.settings.fps, s = b.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), i = b.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), r = b.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((u) => u.subtitleCues)), d = i.reduce((c, u) => {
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
function th(b) {
  const e = [];
  for (const s of b.tracks)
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
const zt = 2500, ma = 3e4, sh = "bot-group-member-";
function fa(b) {
  return b.toLowerCase().startsWith(sh);
}
function po(b) {
  if (!b?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const o = Object.entries(s).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(o.map(([i, n]) => [i, e(n)]));
    }
    return s;
  };
  return JSON.stringify(e(b));
}
function At(b) {
  return !!(b.readOnlySideChat || b.turnTrace?.turnId?.startsWith("side_") || b.messageId.startsWith("msg_orca_side_"));
}
function ct(b) {
  return !At(b) && b.messageId.startsWith("msg_orca_") && !b.messageId.startsWith("msg_orca_history_");
}
function kn(b) {
  if (b.senderType !== "bot" || !b.content.trim()) return !1;
  const e = b.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Bt(b) {
  return b.orcaChatId ?? b.turnTrace?.orcaChatId;
}
function _s(b, e, s) {
  return !b || !e || b === e ? !0 : fa(b) || fa(e);
}
function lt(b) {
  return b.turnTrace?.actionExecution?.batchKey ?? us(b.turnTrace?.turnId ?? b.messageId, b.messageId);
}
function Cn(b, e) {
  const s = b ? { ...b, ...e } : { ...e };
  if (e.playbackUrl === void 0 && "playbackUrl" in e) {
    const { playbackUrl: o, ...i } = s;
    return i;
  }
  return s;
}
const oh = /^ovs-media:\/\/local\/[a-f0-9]{48}(?:[?#].*)?$/i;
function nh(b) {
  const e = b.trim();
  return !e.startsWith(("https:"+"//")) && !e.startsWith(("http:"+"//")) && !e.startsWith("ovs-media://");
}
function ga(b) {
  if (typeof b.playbackUrl == "string" && oh.test(b.playbackUrl) && nh(b.sourceUriOrPath)) {
    const { playbackUrl: e, ...s } = b;
    return {
      changed: !0,
      item: { ...s, authorized: !1 }
    };
  }
  return { changed: !1, item: b };
}
function ih(b) {
  let e = !1;
  const s = b.map((o) => {
    const i = o.turnTrace;
    if (!i) return o;
    let n = !1, r = i.intermediateMedia;
    if (i.intermediateMedia?.length) {
      let c = !1;
      const u = i.intermediateMedia.map((m) => {
        const h = ga(m);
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
          const k = ga(x);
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
class ah {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new $p();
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
  aeHostDiagnostics = ku;
  aeSelectedTemplateId = xa[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = _d(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const o = new xd(Qe(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = o.execute.bind(o), r = o.patchSnapshots.bind(o), d = o.undo.bind(o), c = o.redo.bind(o);
    o.execute = (u, m) => (i(), n(
      {
        ...u,
        apply: (h) => Qe(u.apply(h))
      },
      m ? Qe(m) : void 0
    )), o.patchSnapshots = (u) => {
      i(), r((m) => Qe(u(m)));
    }, o.undo = () => (i(), d()), o.redo = () => (i(), c()), this.history = o, this.exportProvider = s.exportProvider ?? wn, this.connectorRegistry = s.connectorRegistry ?? Op(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new sp({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new bp(() => this.emit(!0));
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
    const i = (C) => {
      const _ = C?.trim();
      if (!(!_ || _ === "bot" || _ === "human-workbench" || _ === "creator-local"))
        return _;
    }, n = s.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((C) => C.messageId)
    ), d = new Set((e.botActions ?? []).map((C) => C.id)), c = new Map(
      (e.botPresence ?? []).map((C) => [C.botId, C])
    ), u = (C) => {
      if (o?.botId === C && o.displayName && o.displayName !== C && o.displayName.toLowerCase() !== "bot")
        return o.displayName;
      const _ = this.discoveredBots.find(
        (H) => H.botId === C
      )?.displayName;
      if (_ && _ !== C) return _;
      for (let H = n.length - 1; H >= 0; H--) {
        const U = n[H];
        if (U.senderId === C && U.senderName && U.senderName !== C && U.senderName.toLowerCase() !== "bot")
          return U.senderName;
      }
      const j = (s.botPresence ?? []).find(
        (H) => H.botId === C
      )?.displayNameZh;
      if (j && j !== C) return j;
    }, m = {}, h = (C, _) => {
      const j = i(C);
      if (!j) return;
      const H = this.discoveredBots.find((l) => l.botId === j), U = Sp(
        j,
        [_, H?.role, H?.displayName].filter(Boolean).join(" ")
      );
      m[U] || (m[U] = {
        botId: j,
        displayName: u(j)
      });
    }, I = (s.botActions ?? []).filter(
      (C) => !d.has(C.id)
    );
    for (const C of [...I].sort(
      (_, j) => _.botId < j.botId ? -1 : _.botId > j.botId ? 1 : 0
    ))
      h(C.botId, C.role);
    const x = this.teamLiveStatus.filter((C) => C.state === "working").sort((C, _) => C.botId < _.botId ? -1 : C.botId > _.botId ? 1 : 0);
    for (const C of x)
      h(C.botId, C.activeSummary);
    const k = (s.botPresence ?? []).filter((C) => {
      const _ = c.get(C.botId);
      return C.status === "working" || !_ || _.updatedAtIso !== C.updatedAtIso;
    }).sort((C, _) => C.botId < _.botId ? -1 : C.botId > _.botId ? 1 : 0);
    for (const C of k)
      h(C.botId, C.role);
    const v = n.filter((C) => C.senderType === "bot"), R = v.filter(
      (C) => C.turnTrace?.state === "working" || C.turnTrace?.state === "thinking" || !r.has(C.messageId)
    ).sort((C, _) => C.senderId < _.senderId ? -1 : C.senderId > _.senderId ? 1 : 0);
    for (const C of R) {
      const _ = i(C.senderId) ?? i(C.routedToBotIds[0]);
      h(_, C.senderName);
    }
    for (const C of [...this.discoveredBots].filter((_) => _.origin === "orca_real_bot").sort((_, j) => _.botId < j.botId ? -1 : _.botId > j.botId ? 1 : 0))
      h(C.botId, `${C.role ?? ""} ${C.displayName}`);
    let A = i(o?.botId);
    if (!A && I.length > 0 && (A = i(I[I.length - 1].botId)), !A && k.length > 0 && (A = i(k[k.length - 1].botId)), !A && R.length > 0) {
      const C = R[R.length - 1];
      A = i(C.senderId) ?? i(C.routedToBotIds[0]);
    }
    if (!A) {
      const C = new Set(
        (s.pendingTimelineProposals ?? []).map((j) => j.proposalId)
      ), _ = (s.pendingTimelineProposals ?? []).find(
        (j) => i(j.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (j) => !C.has(j.proposalId) && i(j.botId)
      );
      _ && (A = i(_.botId));
    }
    if (!A) {
      const C = new Set(
        (s.pendingBotPatches ?? []).map((j) => j.patchId)
      ), _ = (s.pendingBotPatches ?? []).find((j) => i(j.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (j) => !C.has(j.patchId) && i(j.authorBotId)
      );
      _ && (A = i(_.authorBotId));
    }
    if (!A && x.length > 0 && (A = i(x[0].botId)), !A && v.length > 0) {
      const C = v[v.length - 1];
      A = i(C.senderId) ?? i(C.routedToBotIds[0]);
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
    const e = Qe({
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
    const s = th(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return da(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const o = rs.parse(e), i = o.id !== this.history.current.id, n = s && !i;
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
    const o = rs.safeParse(e);
    if (!o.success || !bt(o.data).valid) return;
    const i = o.data, n = zp(this.liveProjectBaseline, s, i), r = bt(n).valid ? n : La(s, i), d = this.adoptedExternalProposalIds.get(i.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (h) => !d.has(h.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(s, c), m = cs(s, c);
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
    return Gp(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: da(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Xp(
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
      audioQc: Yp(e),
      syncQc: eh(e),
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
    const o = pn.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((u) => u.id === o.id);
    r < 0 && s.matchByContentSha256 && o.contentSha256 && (r = n.findIndex(
      (u) => u.contentSha256 === o.contentSha256 && u.kind === o.kind
    ));
    const d = r < 0 ? [...n, o] : n.map(
      (u, m) => m !== r ? u : s.replaceExisting ? o : pn.parse({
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
    const o = pn.parse(e), i = Bd.parse(s), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((h) => h.id !== o.id),
      o
    ], d = [
      ...(n.consistencyLocks ?? []).filter((h) => h.id !== i.id),
      i
    ], c = ea(r, d, {
      clipId: n.selectedClipId ?? void 0
    }), u = c.valid ? ta(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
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
    const s = op(e), i = [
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
    const o = yo(e, s), i = this.allocateNextRevision();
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
    const o = Ad.parse(e), i = wd.parse(s), n = this.getAuthoritativeProject(), r = o.fps, d = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, u = yn.find(
      (E) => E.id === o.recommendedLutId
    ), m = u && !n.luts.some((E) => E.id === u.id) ? [...n.luts, u] : [...n.luts], h = m.some(
      (E) => E.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, I = n.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (ee) => ee.kind === "lut_3d" ? { ...ee, params: { ...ee.params, lutId: h } } : ee
      )
    })), x = lo[0], k = /* @__PURE__ */ new Map();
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
      const ee = `lock_brand_${E}`;
      A.set(ee, {
        id: ee,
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
    const C = [...A.values()], _ = sa({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), j = [
      ...(n.voiceProfiles ?? []).filter((E) => E.id !== _.id),
      _
    ], H = yo(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let U = 0;
    const l = o.shots.map((E) => {
      const ee = Math.max(1, Math.round(E.durationSec * d)), je = {
        id: `clip_rep_${E.shotIndex + 1}`,
        name: `${String(E.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${E.framing} (${E.cameraMotion})`,
        sourceRange: Ke(
          ce(0, r),
          ce(ee, r)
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
      return U += ee, je;
    }), Y = Math.max(
      d,
      U > 0 ? U : Math.round(o.durationSec * d)
    ), O = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * d)
    ), F = [];
    let G = 0;
    for (let E = 0; E < Y; E += O)
      F.push({
        id: `beat_rep_${G + 1}`,
        time: ce(E, r),
        strength: G % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(G / 4),
        beatIndex: G % 4,
        isDownbeat: G % 4 === 0
      }), G += 1;
    let pe = 0;
    const ye = o.shots.map((E) => {
      const ee = Math.max(1, Math.round(E.durationSec * d)), Ee = {
        id: `cue_rep_${E.shotIndex + 1}`,
        range: Ke(
          ce(pe, r),
          ce(ee, r)
        ),
        text: E.onScreenText ?? E.voiceoverLine ?? E.visualSummary
      };
      return pe += ee, Ee;
    }), Se = n.tracks.map((E) => {
      if (E.id === "trk_v1" && l.length > 0)
        return { ...E, clips: l };
      if (E.kind === "audio" && E.clips.length > 0) {
        const ee = E.clips[0];
        return {
          ...E,
          name: `A1 Brand Bed (${Math.round(o.estimatedBpm)} BPM)`,
          clips: [
            {
              ...ee,
              timelineStart: ce(0, r),
              sourceRange: Ke(
                ce(0, r),
                ce(Y, r)
              ),
              beatMarkers: F
            }
          ]
        };
      }
      return E.kind === "subtitle" && ye.length > 0 ? {
        ...E,
        clips: [
          hs.parse({
            ...E.clips[0] ?? {
              id: `clip_captions_${E.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: ce(0, r),
            sourceRange: Ke(
              ce(0, r),
              ce(Y, r)
            ),
            subtitleCues: ye
          })
        ]
      } : E;
    }), re = ea(R, C, {
      clipId: l[0]?.id
    }), we = re.valid ? ta(re, { tier: "builtin_baseline" }) : null, xe = this.allocateNextRevision(), D = {
      ...n,
      name: `${i.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: xe,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: m,
      nodeGraphs: I,
      tracks: Se,
      selectedClipId: l[0]?.id ?? n.selectedClipId,
      playhead: ce(0, r),
      assetReferences: R,
      consistencyLocks: C,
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
    }), this.publishedRevision = xe, this.playhead = D.playhead, this.selectedClipId = D.selectedClipId ?? null, this.lastCompiledReferencePack = we, this.lastTimelineError = null, this.emit(), {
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
    const s = this.getAuthoritativeProject(), o = lo.find((D) => D.id === e.assetPackId) ?? lo[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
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
    }), I = sa({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), x = [
      ...(s.voiceProfiles ?? []).filter((D) => D.id !== I.id),
      I
    ], k = yo(i, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? s.luts[0]?.id ?? null, R = v !== null ? yn.find((D) => D.id === v) : void 0, A = R && !s.luts.some((D) => D.id === R.id) ? [...s.luts, R] : [...s.luts], C = v !== null && A.some((D) => D.id === v) ? s.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: v } } : E
      )
    })) : s.nodeGraphs, _ = s.settings.fps, j = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), H = Yi(j, r, 48e3), U = oa({
      samples: H,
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
            beatMarkers: [...U.markers]
          },
          ...D.clips.slice(1)
        ]
      };
    }), Y = e.creativeBrief.trim() || s.name;
    let O = {
      ...s,
      luts: A,
      nodeGraphs: C,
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
    const F = O.tracks.find((D) => D.kind === "video");
    let G = 0;
    F && !F.locked && F.clips.length > 0 && (G = na(O, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_))
    }).cuts.length, O = ia(O, {
      trackId: F.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_)),
      tier: h.tier
    }));
    const pe = O.tracks.find((D) => D.kind === "subtitle"), ye = O.tracks.find((D) => D.kind === "audio");
    if (pe && !pe.locked && pe.clips[0] && ye?.clips[0]) {
      const D = Y.split(/[.!?。\n]+/).map((ee) => ee.trim()).filter((ee) => ee.length > 0), E = np({
        scriptLines: D.length > 0 ? D : [Y],
        audioDurationSec: j,
        fps: _,
        videoTrackId: F?.id ?? "trk_v1",
        videoClipId: F?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ye.id,
        audioClipId: ye.clips[0].id
      });
      E.ok && (O = ip(O, {
        trackId: pe.id,
        clipId: pe.clips[0].id,
        alignment: E
      }));
    }
    const Se = this.allocateNextRevision(), re = {
      ...O,
      revision: Se
    };
    this.history.execute({
      label: `One-Click rough-cut (${h.tier}, ${i} LUFS)`,
      apply: () => re
    }), this.publishedRevision = Se, this.lastCompiledReferencePack = h.pack;
    const we = {
      detectedBeats: U.markers.length,
      estimatedBpm: Math.round(U.estimatedBpm || r),
      snappedCuts: G,
      elapsedMs: Number(U.elapsedMs.toFixed(2)),
      tier: h.tier
    };
    this.lastBeatSnapReport = we, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const xe = bt(re);
    return {
      ok: !0,
      tier: h.tier,
      referencePack: h.pack,
      beatReport: we,
      targetLufs: i,
      voiceProfileId: I.id,
      invariantsValid: xe.valid,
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
      const j = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), H = Yi(j, i, 48e3), U = oa({
        samples: H,
        sampleRateHz: 48e3,
        fps: o
      });
      I = U.markers.length, x = Math.round(U.estimatedBpm || i), k = Number(U.elapsedMs.toFixed(2)), h = {
        ...h,
        tracks: h.tracks.map((l) => {
          if (l.kind !== "audio" || l.locked || l.clips.length === 0)
            return l;
          const Y = l.clips[0];
          return {
            ...l,
            clips: [
              { ...Y, beatMarkers: [...U.markers] },
              ...l.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = h.tracks.find((j) => j.kind === "video");
    let R = 0;
    v && !v.locked && v.clips.length > 0 && (R = na(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, h = ia(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), C = {
      ...h,
      revision: A
    };
    this.history.execute({
      label: `Snap ${R} cuts to ${x} BPM beats`,
      apply: () => C
    }), this.publishedRevision = A;
    const _ = {
      detectedBeats: I,
      estimatedBpm: x,
      snappedCuts: R,
      elapsedMs: k,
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
    const s = this.getAuthoritativeProject(), o = ws(s);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = lo[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...i.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...i.locks], d = await this.consistencyEngine.compile({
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
    const s = Np(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Dp(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), o = s.reports[la];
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
    const i = this.getAuthoritativeProject(), n = o.targetClipId !== void 0 ? o.targetClipId : i.selectedClipId ?? null, r = o.targetTrackId ?? i.tracks.find((I) => I.clips.some((x) => x.id === n))?.id ?? i.tracks.find((I) => I.kind === "video")?.id, c = await new ap({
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
        const k = rp(I, c.batch, {
          takeId: x
        });
        u.push(
          cp({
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
    return lp({
      template: e,
      hostDiscovery: Qp(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, o = {}) {
    const i = this.getAuthoritativeProject(), n = typeof s == "string" ? Jp(s, i) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        la,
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
    const s = this.getAuthoritativeProject(), o = dp({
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
                aeBridgeSchemaVersion: qp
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
    const r = cs(s, n);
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
    const r = this.allocateNextRevision(), d = Qe({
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
      (s) => ba(s, e)
    );
  }
  duplicateTimeline(e = kt(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (o) => Ia(o, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return kt(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (o) => Sa(o, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (o) => ka(o, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => Ca(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (o) => Ed(o, e, s)
    );
  }
  setProjectAspectRatio(e, s) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(s) || s <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${s}`,
      (o) => Qe({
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
      if (d instanceof ds)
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
      (s) => gn(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => gn(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => gn(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (o) => ja(o, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => Vp(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (o) => Zp(o, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (o) => Wp(o, e));
    if (s) {
      const o = ws(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => xn(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const o = this.history.current.settings.fps, i = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => xn(n, e, ce(i, o))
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
          throw new ds(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new ds(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new ds(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
          throw new ds(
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
          for (const v of k.clips) u.add(v.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let h = m, I = 2;
        for (; u.has(h); )
          h = `${m}_${I}`, I += 1;
        const x = {
          id: h,
          name: s.label,
          sourceRange: Ke(
            ce(0, i),
            ce(r, i)
          ),
          timelineStart: ce(d, i),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Ke(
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
        return js(c, e, x);
      }
    );
  }
  moveClip(e, s, o, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${o.value}`,
      (n) => Ba(n, e, s, o, i)
    );
  }
  trimClip(e, s, o) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${o.value}`,
      (i) => go(i, e, s, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => up(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => pp(s, e)
    );
  }
  upsertSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${s}`,
      (i) => hp(i, e, s, o)
    );
  }
  deleteSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${s}`,
      (i) => mp(i, e, s, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, o) {
    const i = jd.parse(o), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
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
    const r = o ? Ma.parse(o) : void 0, d = this.allocateNextRevision();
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
    const r = Aa.parse(s), d = Ea(r), c = wa.parse({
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
    const n = Pa.parse(s), r = this.allocateNextRevision();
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
    const n = Od.parse(s), r = this.allocateNextRevision();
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
    const r = Nd.parse(s), d = fp(r), c = Dd.parse({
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
    const u = o !== null && !r.luts.some((h) => h.id === o) ? yn.find((h) => h.id === o) : void 0;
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
        const x = St(I.timelineStart) + St(I.sourceRange.duration);
        x > n && (n = x);
      }
    const r = Math.max(0, St(this.playhead)), d = n > 0 ? Math.max(0, n - 1 / i) : 0, c = Math.max(0, Math.min(r, d)), u = ce(Math.round(c * i), i), m = {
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
    return _n(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const o = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${o.exportManifests.length + 1}`, r = Ip(
      { ...o, revision: i },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), d = _n(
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
    const s = this.getAuthoritativeProject(), o = $d(s, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const n = o.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Xe[d], u = {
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
      r = Ld(s, n, {
        timestamp: i
      });
    } catch (k) {
      const v = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = v, this.emit(), { ok: !1, error: v };
    }
    const d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = Xe[d], u = {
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
    const x = cs(s, I);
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
      (d) => Ud.parse(d)
    ), i = s ? Fd.parse(s) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = Hd.parse({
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
    const s = Gd.parse(e), o = this.allocateNextRevision();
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
        displayNameZh: Xe["director-bot"].displayNameZh,
        colorHex: Xe["director-bot"].colorHex,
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
        displayNameZh: Xe["visual-grade-bot"].displayNameZh,
        colorHex: Xe["visual-grade-bot"].colorHex,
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
        displayNameZh: Xe["audio-beat-bot"].displayNameZh,
        colorHex: Xe["audio-beat-bot"].colorHex,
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
        displayNameZh: Xe["edit-export-bot"].displayNameZh,
        colorHex: Xe["edit-export-bot"].colorHex,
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
      schemaVersion: Kd,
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
    const s = rs.parse(e);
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
      const v = o.tracks.find((C) => C.id === k.id);
      if (!v) return k;
      const R = new Set(k.clips.map((C) => C.id)), A = v.clips.filter(
        (C) => !R.has(C.id)
      );
      return A.length === 0 ? k : {
        ...k,
        clips: [...k.clips, ...A]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, I = rs.parse({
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
    const x = cs(o, I);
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
    return zd(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), o = Vd(s, e);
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
    }, r = Zd(o, {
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
    const m = cs(o, c);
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
    const o = Wd.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
          (C) => C.messageId === I.messageId
        ), k = x?.turnTrace?.actionExecution;
        if (!x || !k || (x.messageId.startsWith("msg_orca_history_") || x.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(x.messageId)) continue;
        if ((k.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          x.messageId,
          s,
          m
        ), !m()) break;
        const R = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === I.messageId
        ), A = R?.turnTrace?.actionExecution;
        if (R && A?.pendingActions && dt(A) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(d, A.batchKey),
          R
        ) && (!A.pendingActions.some(
          (_) => _.type === "import_local_media"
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
            const R = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, C = A.turnTrace?.actionExecution ?? h, _ = v ? (C.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== u.requestId) : C.pendingMediaAuthorizations ?? [], j = (C.pendingActions?.length ?? 0) + _.length;
            this.commitChatActions(R, A, {
              ...C,
              pendingMediaAuthorizations: _,
              proposalCount: j,
              skippedCount: C.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...C.warnings ?? [], k])],
              status: C.appliedCount > 0 ? "applied" : j > 0 ? "proposed" : "skipped"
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
              const R = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((l) => l.messageId === m.messageId) ?? m, C = A.turnTrace?.actionExecution ?? h;
              if (!C.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const _ = bn(
                R,
                [{ action: { ...I, filePath: k.filePath }, media: v.media }],
                u.requestId
              ), j = bt(_.project);
              if (!_.appliedCount || !j.valid) {
                x(
                  _.warnings[0] ?? j.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (C.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== u.requestId
              ), U = (C.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(_.project, A, {
                ...C,
                pendingMediaAuthorizations: H,
                proposalCount: U,
                appliedCount: C.appliedCount + _.appliedCount,
                summaryZh: _.summaryZh,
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
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, qi(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), o = qd.parse({
      ...s.budgetGuard ?? Qd,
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
    const s = this.getAuthoritativeProject(), o = Jd.parse({
      ...s.modelPoolConfig ?? Mn,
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
    const o = this.getAuthoritativeProject().modelPoolConfig ?? Mn;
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
      (n) => Xd({
        ...n,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), o = Yd.parse({
      ...s.autoApprovePolicy ?? eu,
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
    const s = this.getAuthoritativeProject(), o = tu(s, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const i = o.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = rs.parse({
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
    const s = this.getAuthoritativeProject(), o = Qi(s, e), i = (/* @__PURE__ */ new Date()).toISOString();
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
    }, c = Qi(r, {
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
    const o = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await su(i, o, {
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
            qi(h.costLedger)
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
        fingerprintSha256: hn({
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
        fingerprintSha256: hn({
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
        fingerprintSha256: hn({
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
    ), n = i && e.length === 1 ? ou(o, i, e[0], s) : nu(o, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    const s = this.getAuthoritativeProject(), o = iu(s, e);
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
    const s = this.getAuthoritativeProject(), o = au(s, e);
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
    const s = ru.parse(e), o = this.getAuthoritativeProject(), i = o.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === s.decisionId), r = n >= 0 ? i.map((m, h) => h === n ? s : m) : [...i, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = o.id;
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
    const r = po(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return po(ao(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, o, i = !1) {
    if (!ct(o) || o.senderType !== "bot")
      return;
    const n = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), r = Bt(o), d = o.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = i ? ro(
      o.senderType,
      o.senderId,
      ao(o.content).displayText || o.content
    ) : void 0, m = s.filter((h) => {
      if (h.messageId === o.messageId || c?.has(h.messageId) || h.senderType !== "bot" || h.senderId !== o.senderId || At(h) || ct(h) || !kn(h)) return !1;
      const I = h.turnTrace?.turnId;
      if (!!(I && !I.startsWith("side_") && !I.startsWith("msg_orca_history_"))) {
        if (I !== d) return !1;
      } else if (!_s(r, Bt(h)) || i && u && ro(
        h.senderType,
        h.senderId,
        ao(h.content).displayText || h.content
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
      if (ct(h) && h.turnTrace?.state === "working") {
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
            fromBatchKey: lt(h),
            toBatchKey: lt(I)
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
      const I = h.collaborationRoom ?? It(s, [], h.defaultResponderBotId);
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
      const Z = Bt(P), te = Date.parse(P.createdAtIso) || 0, se = P.turnTrace?.turnId, ge = !!(se && !se.startsWith("side_") && !se.startsWith("msg_orca_history_"));
      return i.messages.some((Q) => {
        if (Q.senderType !== "bot" || Q.senderId !== P.senderId || !ct(Q)) return !1;
        const de = Bt(Q), oe = Q.turnTrace?.startedAtMs ?? (Date.parse(Q.createdAtIso) || 0);
        if (Q.turnTrace?.state === "working")
          return ge ? se === Q.turnTrace?.turnId : _s(de, Z) && oe <= te + zt;
        if (Q.turnTrace?.state === "done") {
          const V = Q.turnTrace.completedAtMs ?? (Date.parse(Q.createdAtIso) || oe);
          return _s(de, Z) && oe <= te + zt && te <= V + ma;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const P of e) {
      P.turnTrace?.turnId && c.set(P.messageId, P.turnTrace.turnId);
      const L = P.senderType === "bot" ? "assistant" : P.senderType, z = L === "assistant" ? mn(L, P.content) : null, Z = !!(P.readOnlySideChat || P.turnTrace?.turnId?.startsWith("side_")), te = !r(P) || d(P), se = !Z && te && z && z.actions.length === 0 && z.warnings.length === 0 ? fn(z.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], ge = P.turnTrace?.actionExecution?.pendingActions?.length ? P.turnTrace.actionExecution.pendingActions : z?.actions.length ? z.actions : se, Q = po(ge);
      Q && u.set(P.messageId, Q);
    }
    const m = e.flatMap(({ turnTrace: P, ...L }) => {
      const z = L.senderType === "bot" ? "assistant" : L.senderType, Z = L.orcaChatId ?? P?.orcaChatId, te = Z ? { orcaChatId: Z } : {}, se = {
        ...Z ? { orcaChatId: Z } : {},
        ...P?.orcaChatTitle ? { orcaChatTitle: P.orcaChatTitle } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!(L.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const V = mn(z, L.content)?.content?.trim();
        if (!V) return [];
        const le = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...P.thinkingSummary ? { thinkingSummary: P.thinkingSummary } : {},
          ...P.activitySteps?.length ? { activitySteps: P.activitySteps } : {},
          ...P.intermediateMedia?.length ? { intermediateMedia: P.intermediateMedia } : {},
          ...P.startedAtMs !== void 0 ? { startedAtMs: P.startedAtMs } : {},
          ...P.completedAtMs !== void 0 ? { completedAtMs: P.completedAtMs } : {},
          ...P.agentStatusDetail ? { agentStatusDetail: P.agentStatusDetail } : {},
          ...se
        } : void 0;
        return [vt.parse({
          ...L,
          ...te,
          readOnlySideChat: !0,
          content: V,
          ...le ? { turnTrace: le } : {}
        })];
      }
      if (z === "assistant" && s?.proposeActions) {
        const oe = mn(z, L.content), V = P?.actionExecution?.pendingActions ?? oe?.actions ?? [], le = P?.actionExecution?.warnings ?? oe?.warnings ?? [], Ae = { ...L, turnTrace: P }, et = !r(Ae) || d(Ae), tt = oe && et && V.length === 0 && le.length === 0 ? fn(oe.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], ut = V.length > 0 ? V : tt;
        if (oe && (ut.length || le.length)) {
          const Et = {
            batchKey: us(L.messageId, L.messageId),
            appliedCount: 0,
            skippedCount: le.length,
            proposalCount: ut.length,
            summaryZh: ut.length ? "待确认提案" : "未应用时间轴动作",
            status: ut.length ? "proposed" : "skipped",
            warnings: le,
            pendingActions: ut
          };
          return [vt.parse({
            ...L,
            ...te,
            roomMessageId: oe.roomMessageId ?? L.roomMessageId,
            content: oe.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? L.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...se,
              actionExecution: Et
            }
          })];
        }
      }
      const Q = cu(z, L.content);
      if (!Q) return [];
      const de = !!(P && (Z || P.state === "working"));
      return [vt.parse({
        ...L,
        ...te,
        ...Q,
        ...de ? { turnTrace: { ...P, ...se } } : {}
      })];
    });
    if (m.length === 0) return;
    const h = this.getAuthoritativeProject(), I = h.id, x = this.projectLoadEpoch, k = this.getCollaborationRoom(), v = (P) => {
      const L = this.getMessageActionPayload(I, P, u);
      return ro(
        P.senderType,
        P.senderId,
        L ? JSON.stringify([P.content, L]) : P.content
      );
    }, R = ({ senderType: P, senderId: L, content: z }) => ro(P, L, z), A = ({ senderType: P, senderId: L, roomMessageId: z }) => z && `${P}:${L}:${z.toLowerCase()}`, C = new Map(m.map((P) => [P.messageId, P])), _ = new Map(k.messages.map((P) => [P.messageId, P])), j = k.messages.filter((P) => P.turnTrace?.state !== "working"), H = new Set(j.map(A)), U = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), Y = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), F = (P, L, z) => {
      const Z = P.get(L);
      Z ? Z.push(z) : P.set(L, [z]);
    };
    for (const P of j) {
      const L = v(P), z = R(P);
      if (F(U, L, P), F(l, z, P), !P.roomMessageId || P.readOnlySideChat) {
        const Z = !!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(I, P, u));
        Z || F(Y, L, P), (P.readOnlySideChat || !Z) && F(O, z, P);
      }
    }
    const G = (P, L) => {
      if (L.senderType !== "bot" || !L.content.trim() || L.senderId !== P.senderId) return !1;
      const z = Bt(P), Z = Bt(L), te = P.turnTrace?.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), se = Date.parse(L.createdAtIso) || 0, ge = At(L), Q = kn(L);
      if (ct(P)) {
        if (!Q || ge && (!z || Z !== z)) return !1;
        const oe = L.messageId.startsWith("vg_bot_") ? L.messageId.slice(7) : void 0, V = L.turnTrace?.turnId ?? c.get(L.messageId) ?? oe;
        return V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_") ? V === P.turnTrace?.turnId : _s(z, Z) && te <= se + zt;
      }
      if (ge) {
        if (!Q && L.turnTrace?.state !== "working") return !1;
        const oe = !!(L.turnTrace?.turnId && L.turnTrace.turnId === P.turnTrace?.turnId);
        return (z && Z ? z === Z : !z && !Z || oe) && te <= se + zt;
      }
      return Q ? (!!(z && Z) && z === Z || R(L) === R(P)) && te <= se + zt : !1;
    }, pe = /* @__PURE__ */ new Set(), ye = /* @__PURE__ */ new Set(), Se = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Set(), xe = [], D = [];
    for (const P of m) {
      const L = _.get(P.messageId);
      if (L && L.turnTrace?.state !== "working") {
        re.add(P.messageId);
        continue;
      }
      const z = A(P);
      if (z && H.has(z)) {
        re.add(P.messageId);
        continue;
      }
      const Z = Date.parse(P.createdAtIso) || 0, te = v(P), se = R(P), ge = this.getMessageActionPayload(I, P, u), Q = z ? [
        ...Y.get(te) ?? [],
        ...ge ? [] : O.get(se) ?? []
      ] : [
        ...U.get(te) ?? [],
        ...P.readOnlySideChat ? l.get(se) ?? [] : []
      ];
      if (Q.length > 0) {
        const V = k.messages.find((le) => {
          if (le.senderType !== "bot" || le.turnTrace?.state !== "working" || C.has(le.messageId) || we.has(le.messageId) || !ct(le) && !At(le) || !G(le, P)) return !1;
          const Ae = le.turnTrace.startedAtMs ?? (Date.parse(le.createdAtIso) || 0);
          return Z < Ae ? !1 : Q.every((et) => {
            const tt = et.turnTrace?.completedAtMs ?? (Date.parse(et.createdAtIso) || 0);
            return tt < Ae && Z > tt || this.isTerminalHistoryMessagePaired(I, et.messageId);
          });
        });
        if (!V) {
          re.add(P.messageId);
          continue;
        }
        we.add(V.messageId);
      }
      if (!kn(P) || At(P)) continue;
      const de = Bt(P), oe = j.find((V) => {
        if (V.senderType !== "bot" || V.senderId !== P.senderId || At(V) || V.turnTrace?.state !== "done" || !ct(V) || V.roomMessageId && P.roomMessageId && V.roomMessageId.toLowerCase() !== P.roomMessageId.toLowerCase() || this.getMessageActionPayload(I, V, u) !== ge) return !1;
        const Ae = Bt(V), et = V.turnTrace.startedAtMs ?? (Date.parse(V.createdAtIso) || 0), tt = V.turnTrace.completedAtMs ?? (Date.parse(V.createdAtIso) || et);
        return R(V) !== se || !_s(Ae, de) || et > Z + zt || Z > tt + ma ? !1 : !k.messages.some((Ue) => {
          if (Ue.senderType !== "bot" || Ue.turnTrace?.state !== "working" || C.has(Ue.messageId) || !ct(Ue) && !At(Ue)) return !1;
          const Et = Ue.turnTrace.startedAtMs ?? (Date.parse(Ue.createdAtIso) || 0);
          return Et > tt && Z >= Et && G(Ue, P);
        });
      });
      if (oe) {
        Se.add(P.messageId), re.add(P.messageId), this.markTerminalHistoryPaired(I, P.messageId);
        const V = lt(oe), le = lt(P);
        D.push({
          fromId: P.messageId,
          fromTurnId: P.turnTrace?.turnId,
          toId: oe.messageId,
          toTurnId: oe.turnTrace?.turnId,
          fromBatchKey: le,
          toBatchKey: V
        }), this.isConvergedBatchSettled(h, [V], oe) && xe.push(le);
      }
    }
    const E = /* @__PURE__ */ new Set();
    for (const P of k.messages) {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || C.has(P.messageId)) continue;
      const L = ct(P);
      if (!At(P) && !L) continue;
      const z = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), Z = m.filter((se) => {
        if (re.has(se.messageId)) return !1;
        if (L) {
          const ge = se.turnTrace?.turnId ?? c.get(se.messageId);
          if (!!!(ge && !ge.startsWith("side_") && !ge.startsWith("msg_orca_history_")) && E.has(se.messageId))
            return !1;
        }
        return G(P, se);
      }), te = Z.find((se) => (Date.parse(se.createdAtIso) || 0) >= z) ?? Z[0];
      te && (pe.add(P.messageId), ye.add(te.messageId), this.markTerminalHistoryPaired(I, te.messageId), L && E.add(te.messageId), D.push({
        fromId: P.messageId,
        fromTurnId: P.turnTrace?.turnId,
        toId: te.messageId,
        toTurnId: te.turnTrace?.turnId,
        fromBatchKey: lt(P),
        toBatchKey: lt(te)
      }));
    }
    this.recordConvergedLinks(I, D);
    const ee = pe.size > 0 ? k.messages.filter((P) => !pe.has(P.messageId)) : k.messages, Ee = new Map(ee.map((P) => [P.messageId, P])), je = new Set(ee.map(({ messageId: P }) => P)), Be = new Set(ee.map(A)), Ye = new Set(ee.map(v)), ze = new Set(ee.map(R)), Ve = new Set(
      ee.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        if (!!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(I, P, u)) && !P.readOnlySideChat) return [];
        const z = [v(P)];
        return P.readOnlySideChat && z.push(R(P)), z;
      })
    ), ke = /* @__PURE__ */ new Map(), ms = m.filter((P) => {
      if (Se.has(P.messageId)) return !1;
      const L = Ee.get(P.messageId);
      if (L) {
        const Q = L.turnTrace, de = P.turnTrace;
        return (Q?.state !== de?.state || Q?.thinkingSummary !== de?.thinkingSummary || (Q?.activitySteps?.length ?? 0) !== (de?.activitySteps?.length ?? 0) || (Q?.toolCalls?.length ?? 0) !== (de?.toolCalls?.length ?? 0) || (Q?.intermediateMedia?.length ?? 0) !== (de?.intermediateMedia?.length ?? 0) || L.content !== P.content || L.orcaChatId !== P.orcaChatId) && ke.set(P.messageId, P), !1;
      }
      const z = A(P), Z = v(P), te = R(P), se = !!this.getMessageActionPayload(I, P, u), ge = ye.has(P.messageId);
      return je.has(P.messageId) || z && Be.has(z) || !ge && (z ? Ve.has(Z) || !se && Ve.has(te) : Ye.has(Z) || P.readOnlySideChat && ze.has(te)) ? !1 : (je.add(P.messageId), Be.add(z), Ye.add(Z), ze.add(te), (!z || P.readOnlySideChat) && (Ve.add(Z), P.readOnlySideChat && Ve.add(te)), !0);
    });
    for (const P of [...ms, ...ke.values()])
      this.recordMessageActionPayload(
        I,
        P.messageId,
        this.getMessageActionPayload(I, P, u)
      );
    if (ms.length || ke.size > 0 || pe.size > 0 || xe.length > 0) {
      const P = this.allocateNextRevision(), L = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((z) => {
        if (z.id !== I) return z;
        const Z = z.collaborationRoom ?? It(
          wt(z.defaultResponderBotId),
          [],
          z.defaultResponderBotId
        ), te = pe.size > 0 ? Z.messages.filter((de) => !pe.has(de.messageId)) : Z.messages, ge = [...ke.size > 0 ? te.map((de) => ke.get(de.messageId) ?? de) : te, ...ms].map((de) => ({
          message: de,
          timestamp: Date.parse(de.createdAtIso) || 0
        }));
        ge.sort((de, oe) => de.timestamp - oe.timestamp);
        const Q = xe.length > 0 ? [.../* @__PURE__ */ new Set([...Z.executedActionBatchKeys ?? [], ...xe])] : Z.executedActionBatchKeys;
        return {
          ...z,
          revision: P,
          updatedAt: L,
          collaborationRoom: {
            ...Z,
            ...Q ? { executedActionBatchKeys: Q } : {},
            messages: ge.map(({ message: de }) => de)
          }
        };
      }), xe.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = P, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const Os = () => this.isCurrentProject(I, x) && (s.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: L, readOnlySideChat: z } of m) {
      if (!Os()) break;
      if (z || L?.turnId?.startsWith("side_") || !dt(L?.actionExecution)) continue;
      const te = this.getCollaborationRoom().messages.find((Ae) => Ae.messageId === P);
      if (!te) continue;
      const se = te.turnTrace?.actionExecution;
      if (!dt(se) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(I, se?.batchKey ?? "", lt(te)),
        te
      )) continue;
      const ge = !!se?.pendingActions?.some(({ type: Ae }) => Ae === "import_local_media"), Q = P.startsWith("msg_orca_history_") || !!L?.turnId?.startsWith("msg_orca_history_"), de = ye.has(P) || !!this.pairedTerminalHistoryIds.get(I)?.has(P), oe = Q && !de;
      if (oe && !ge)
        continue;
      const V = oe ? se.pendingActions.filter(({ type: Ae }) => Ae === "import_local_media") : se.pendingActions, le = !oe && (ge ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        te,
        se,
        V,
        le ? s.importMedia : void 0,
        s.prepareMedia,
        !le,
        Os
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
    const r = !!(n && n.messageId !== e.messageId), d = us(e.turnTrace.turnId, e.messageId), c = n ? lt(n) : void 0;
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
    const { displayText: m, actions: h, warnings: I } = ao(e.content), x = h.length === 0 && I.length === 0 ? fn(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap((U) => U.clips.map((l) => l.mediaRef.uri))
    }) : h, k = po(x);
    if (!x.length && !I.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = r && c ? c : d, R = i.permissionMode === "plan_only", A = R ? x : x.filter((U) => U.type === "propose_ai_generation"), C = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: I.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: I,
      pendingActions: A
    }, _ = r && n ? n : e, j = _.turnTrace ?? e.turnTrace, H = {
      ..._,
      content: m || (r ? _.content : "已收到时间轴动作。"),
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
        actionExecution: C
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, k), r && this.recordMessageActionPayload(i.id, e.messageId, k), !R || o ? this.applyChatActions(H, C, x, s, o, R) : (this.commitChatActions(i, H, C), !0);
  }
  async adoptChatActions(e, s, o) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((d) => d.messageId === e), r = n?.turnTrace?.actionExecution;
    n && r?.pendingActions && dt(r) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, s, o);
  }
  async applySinglePendingMedia(e, s, o, i, n, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((re) => re.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((re) => re.requestId === s);
    if (!u || !m || !h) return { succeeded: !1 };
    const { filePath: I, targetTrack: x, startFrame: k, startSec: v, title: R, replaceTrack: A, parentDir: C } = h, _ = {
      type: "import_local_media",
      filePath: I,
      targetTrack: x,
      startFrame: k,
      startSec: v,
      title: R,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, j = async (re, we) => {
      const xe = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? xe.collaborationRoom?.messages.find((ke) => ke.messageId === e) ?? u, E = D.turnTrace?.actionExecution ?? m, ee = we ? await ua([_], n, E.batchKey) : void 0;
      if (!d()) return { succeeded: !1 };
      const Ee = this.getAuthoritativeProject(), je = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Ee.collaborationRoom?.messages.find((ke) => ke.messageId === e) ?? D, Be = je.turnTrace?.actionExecution ?? E;
      if (!Be.pendingMediaAuthorizations?.some((ke) => ke.requestId === s))
        return { succeeded: !1 };
      const Ye = ee ? (Be.pendingMediaAuthorizations ?? []).filter((ke) => ke.requestId !== s).concat(ee.pending) : Be.pendingMediaAuthorizations, ze = [...Be.pendingActions ?? [], ...ee?.ready ?? []], Ve = ze.length + (Ye?.length ?? 0);
      return this.commitChatActions(Ee, je, {
        ...Be,
        pendingMediaAuthorizations: Ye,
        pendingActions: ze,
        proposalCount: Ve,
        status: Be.appliedCount > 0 ? "applied" : Ve ? "proposed" : "skipped",
        skippedCount: Be.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Be.warnings ?? [], re, ...ee?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = Fp(c, h);
    if (H) return await j(H);
    const U = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!U.ok) return await j(U.error, U.refresh);
    const l = this.getAuthoritativeProject(), Y = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((re) => re.messageId === e) ?? u, O = Y.turnTrace?.actionExecution ?? m;
    if (!O.pendingMediaAuthorizations?.some((re) => re.requestId === s))
      return { succeeded: !1 };
    const F = bn(l, [{ action: _, media: U.media }], s), G = bt(F.project);
    if (!F.appliedCount || !G.valid)
      return await j(F.warnings[0] ?? G.issues[0]?.message ?? "无法插入目标轨道。");
    const pe = (O.pendingMediaAuthorizations ?? []).filter((re) => re.requestId !== s), ye = (O.pendingActions?.length ?? 0) + pe.length;
    let Se;
    return this.commitChatActions(F.project, Y, {
      ...O,
      pendingMediaAuthorizations: pe,
      proposalCount: ye,
      appliedCount: O.appliedCount + F.appliedCount,
      summaryZh: F.summaryZh,
      status: "applied"
    }, () => {
      const re = i({ requestId: s, authorizeDirectory: o });
      return re.ok ? !0 : (Se = re, !1);
    }), Se ? await j(Se.error, Se.refresh) : { succeeded: !0, parentDir: C };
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
      }, C = A(k.parentDir), _ = R.filter((j) => j.requestId !== s && A(j.parentDir) === C).map((j) => j.requestId);
      for (const j of _) {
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
    const h = (m.pendingMediaAuthorizations?.length ?? 0) > 0, I = dt(m);
    if (!h && !I || h && (!o || !n)) return;
    const x = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(x)) return;
    const k = () => this.isCurrentChatSession(d.id, c);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((C) => C.requestId);
      for (const C of v) {
        if (!k()) break;
        const _ = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(_, C, s, o, i, n, k);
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
      us(s.turnTrace?.turnId ?? s.messageId, s.messageId),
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
      us(e.turnTrace?.turnId ?? e.messageId, e.messageId),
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
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: m, pending: h, warnings: I } = await ua(o, n, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: k, warnings: v } = r ? { edits: [], warnings: [] } : await Lp(m, i);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const R = this.resolvePostAwaitChatActionTarget(e, s);
    if (R.settled) return !0;
    const { current: A, canonical: C } = R;
    if (!C && this.convergedMessageTargets.get(A.id)?.has(e.messageId))
      return !0;
    const _ = !!(C && C.messageId !== e.messageId), j = C?.turnTrace?.actionExecution ?? s, H = C ? _ ? {
      ...C,
      content: C.content || e.content,
      roomMessageId: C.roomMessageId ?? e.roomMessageId,
      orcaChatId: C.orcaChatId ?? e.orcaChatId,
      turnTrace: C.turnTrace ? {
        ...C.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : C.turnTrace.toolCalls,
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
      ...C,
      ...e,
      turnTrace: e.turnTrace ? {
        ...C.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: C.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : C.turnTrace
    } : e, U = bn(A, k, j.batchKey), l = r ? m : m.filter((G) => G.type === "propose_ai_generation"), Y = [...j.pendingMediaAuthorizations ?? [], ...h], O = l.length + Y.length, F = j.appliedCount + U.appliedCount;
    return this.commitChatActions(U.project, H, {
      ...j,
      appliedCount: F,
      proposalCount: O,
      pendingActions: l,
      pendingMediaAuthorizations: Y,
      skippedCount: j.skippedCount + I.length + v.length + U.skippedCount,
      warnings: [...j.warnings ?? [], ...I, ...v, ...U.warnings],
      summaryZh: U.appliedCount ? U.summaryZh : F ? j.summaryZh : O ? "待确认提案" : "未应用时间轴动作",
      status: F ? "applied" : O ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, o, i) {
    const n = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const v = bt(e);
      v.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...v.issues.map(({ code: R, message: A }) => `${R}: ${A}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !dt(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      us(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [o.batchKey], h = (v, R) => {
      if (v.id !== e.id) return v;
      const A = v.collaborationRoom ?? { ...r, messages: [] }, C = { ...s, turnTrace: { ...s.turnTrace, actionExecution: R } };
      return {
        ...v,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...m])],
          messages: A.messages.some((_) => _.messageId === s.messageId) ? A.messages.map((_) => _.messageId === s.messageId ? C : _) : [...A.messages, C]
        }
      };
    }, I = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, x = h(n, I), k = rs.parse(h(e, o));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(k), this.history.patchSnapshots((v) => h(v, I)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => k }, x), this.publishedRevision = d, this.selectedClipId = k.selectedClipId ?? null, this.playhead = { ...k.playhead }, o.status === "applied") {
        const v = cs(n, k);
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
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? Cn(c, s) : c
    ) : [...n, Cn(null, s)], d = i.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (u) => u.sourceUriOrPath === s.sourceUriOrPath ? Cn(u, s) : u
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
        messageId: `msg_needme_${mo(`${r}:${o}`).slice(0, 12)}_${v}`,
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
      }), A = this.allocateNextRevision(), C = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((_) => {
        if (_.id !== i.id) return _;
        const j = _.collaborationRoom ?? It(
          wt(_.defaultResponderBotId),
          [],
          _.defaultResponderBotId
        );
        return {
          ..._,
          revision: A,
          updatedAt: C,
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
    }), r = n ?? e.collaborationRoom.messages, c = ih(r) ?? n;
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
      const m = !!s.idleBotIds?.has(c.senderId), h = u.orcaChatId ? s.activeWorkingChatIds?.has(u.orcaChatId) : !1, I = s.activeWorkingChatIds !== void 0 && !h, x = !c.readOnlySideChat && u.startedAtMs === void 0, k = u.startedAtMs !== void 0 && i - u.startedAtMs > n;
      if (!m && !I && !x && !k)
        return c;
      r = !0;
      const v = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !u.activitySteps?.length && u.toolCalls.length === 0, R = v || k ? u.startedAtMs ?? i : i, A = u.startedAtMs !== void 0 ? Math.max(u.startedAtMs, R) : R, C = {
        ...u,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: A,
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
        content: v ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: C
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
    ), i = Rn(e.content), n = fo(i), r = n ? It() : this.getCollaborationRoom(o), d = !n && r.roomMode === "local_builtin_studio", c = lu(r, o, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", h = `msg_u_${mo(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, I = vt.parse({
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
      const O = d ? du : "消息未发送，请通过 Orca 对话连接发送。", F = {
        messageId: `${h}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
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
        summaryZh: O
      };
    }
    const x = c.routedToBotIds[0], v = o.find((O) => O.botId === x)?.displayName ?? "分镜导演", R = Date.now();
    let A, C = "", _ = "ovs.timeline.inspect", j = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      _ = "ovs_plan_execution", j = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), F = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", G = this.dispatchNaturalLanguageInstruction(F);
      A = G.patch?.patchId, _ = G.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", j = G.summaryZh, C = G.summaryZh;
    }
    const H = Math.max(4, Date.now() - R), U = `msg_b_${mo(`${h}:${x}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, Y = vt.parse({
      messageId: U,
      senderType: "bot",
      senderId: x,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${C}` : C,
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
            toolName: _,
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
    return this.appendCollaborationMessages([I, Y], o), {
      ok: !0,
      statusCode: 200,
      userMessage: I,
      replyMessage: Y,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: C,
      ...A ? { linkedPatchId: A } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Cu(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Pu(e, this.getAuthoritativeProject());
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
function Pn(b, e) {
  let s = !0, o = !1, i;
  const n = async () => {
    if (!(!s || o || document.hidden)) {
      window.clearTimeout(i), o = !0;
      try {
        await b(() => s);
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
async function ya(b, e, s, o) {
  const i = e?.turnTrace?.actionExecution;
  e && i && dt(i) && b.getSnapshot().project.permissionMode !== "plan_only" && (await o?.(), await b.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function rh(b, e, s, o) {
  const i = Math.max(1, s), n = Math.max(1, Math.floor(o)), r = Math.max(0, Math.floor(b)) % n, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (r + d) % n;
}
const Ge = [];
function q(b) {
  const e = y.useRef(b);
  return e.current = b, y.useCallback((...s) => e.current(...s), []);
}
async function ch(b) {
  const {
    action: e,
    options: s,
    store: o,
    hostAdapter: i,
    boundProjectPath: n,
    bindProject: r,
    onPausePlayback: d
  } = b;
  let c = n ?? o.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && i?.bindAndWatchProjectFile && (c = await r(), !c))
    return {
      ok: !1,
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行云端版本同步。"
    };
  if (!i?.runGitHubAction)
    return o.setGitHubBinding({
      status: "auth_required",
      authGuidanceText: "请在终端运行 gh auth login 完成本机 GitHub 登录，工作台不会采集任何明文 Token。",
      managedByBot: !0
    }), {
      ok: !1,
      invokedIpc: !1,
      cancelled: !1,
      statusMessage: "请先在桌面端通过 gh auth login 登录 GitHub CLI。"
    };
  if (!c)
    return {
      ok: !1,
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行云端版本同步。"
    };
  try {
    const u = s?.repoFullName?.trim(), m = await i.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...u ? { repoFullName: u } : {},
      ...s?.visibility ? { visibility: s.visibility } : {},
      ...s?.branchName ? { branchName: s.branchName } : {},
      ...s?.commitMessage ? { commitMessage: s.commitMessage } : {},
      ...s?.prTitle ? { prTitle: s.prTitle } : {},
      ...s?.conflictPreference ? { conflictPreference: s.conflictPreference } : {},
      ...s?.keepConflictCopyTimeline !== void 0 ? { keepConflictCopyTimeline: s.keepConflictCopyTimeline } : {}
    });
    if (m.ok && m.mergedProject && (d?.(), o.applyExternalProjectDocument(m.mergedProject)), o.setGitHubBinding(m.binding), m.ok) {
      const h = [];
      m.repoUrl && h.push(m.repoUrl), m.commitSha && h.push(`版本 ${m.commitSha.slice(0, 8)}`), m.prUrl && h.push(`PR ${m.prUrl}`);
      const I = m.smartMergeSummary || m.message;
      return {
        ok: !0,
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: I && /[\u4e00-\u9fff]/.test(I) ? h.length > 0 && !h.every((k) => I.includes(k)) ? `${I}（${h.join(" · ")}）` : I : h.length > 0 ? `云端版本同步成功（${h.join(" · ")}）` : "云端版本同步成功。",
        ...m.mergedProject ? { mergedProject: m.mergedProject } : {}
      };
    }
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ps(m.message ?? "", m.errorCode)
    };
  } catch (u) {
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ps(u)
    };
  }
}
const ho = 10 * 6e4, lh = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Tn = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: pu,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function va({
  store: b,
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
  initialRoomMessages: C,
  initialVirtualGroupRelayStatus: _ = null,
  initialTheme: j = "dark",
  botClockNowMs: H
} = {}) {
  const U = y.useMemo(
    () => uu(s),
    [s]
  ), l = y.useMemo(
    () => b ?? new ah(),
    [b]
  ), Y = y.useRef(null), [O, F] = y.useState(
    () => l.getSnapshot()
  ), [G, pe] = y.useState(o), [ye, Se] = y.useState(j), [re, we] = y.useState(
    r
  ), [xe, D] = y.useState(0), E = kp(Y, {
    leftHubActive: U.embedBotChat,
    rightDrawerOpen: re
  }), [ee, Ee] = y.useState(
    d
  ), [je, Be] = y.useState(
    c
  ), [Ye, ze] = y.useState(!1), [Ve, ke] = y.useState(!1), [ms, Os] = y.useState([]), [P, L] = y.useState(!1), [z, Z] = y.useState(null), [te, se] = y.useState(!1), [ge, Q] = y.useState(null), [de, oe] = y.useState(!1), V = y.useRef(0), le = y.useRef(0), [Ae, et] = y.useState(!0), [tt, ut] = y.useState(!1), [Ue, Et] = y.useState(!1), [Ns, Vt] = y.useState(
    v
  ), [vo, bo] = y.useState(
    m
  ), [Ha, Fe] = y.useState(null), [Ga, Ze] = y.useState("info"), [Ka, Ct] = y.useState(null), [za, fs] = y.useState(() => /* @__PURE__ */ new Set()), Io = y.useRef(/* @__PURE__ */ new Set()), [So, On] = y.useState(
    h
  ), [Va, Za] = y.useState(I), [Pt, ko] = y.useState(x), [Nn, Dn] = y.useState(() => k ?? []), [Wa, $n] = y.useState(!1), [qa, Zt] = y.useState(!1), [Co, Qa] = y.useState(null), gs = y.useRef(0), pt = y.useRef(/* @__PURE__ */ new Set()), [Ln, Ds] = y.useState(
    () => /* @__PURE__ */ new Set()
  ), Po = e?.onProviderNeedsMeCard;
  y.useEffect(() => {
    if (!Po) return;
    const t = Po((a) => {
      l.upsertPendingNeedsMeCard(a);
    });
    return () => {
      t?.();
    };
  }, [Po, l]);
  const To = e?.onVaultBalanceUpdated;
  y.useEffect(() => {
    if (!To) return;
    const t = To((a) => {
      Zs((p) => {
        const f = p.find((S) => S.providerId === a.providerId);
        if (f?.lastBalance && Date.parse(f.lastBalance.checkedAtIso) > Date.parse(a.balance.checkedAtIso))
          return p;
        const g = a.record ?? (f ? { ...f, lastBalance: a.balance } : null);
        return g ? [...p.filter((S) => S.providerId !== a.providerId), g] : p;
      });
    });
    return () => {
      t?.();
    };
  }, [To]);
  const Ja = y.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), Xa = y.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), $s = (t) => {
    gs.current++, Qa(t);
  }, [Ya, st] = y.useState(null), [er, ht] = y.useState("info"), [tr, Mo] = y.useState(!1), [sr, Ro] = y.useState(!1), [or, ot] = y.useState(null), [Un, xo] = y.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [Fn, Hn] = y.useState(), Wt = y.useRef(), [nr, ir] = y.useState(
    null
  );
  y.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((a) => {
        !t && a && typeof a.healthy == "boolean" && ir(a);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [ar, rr] = y.useState(null), [_o, Gn] = y.useState({}), [cr, lr] = y.useState([]), [Re, dr] = y.useState("local"), [Bo, Ao] = y.useState([]), [ur, Kn] = y.useState(!1), [wo, Ls] = y.useState([]), [pr, zn] = y.useState(!1), [mt, Eo] = y.useState(null), [jt, qt] = y.useState(null), [ys, Qt] = y.useState(null), [hr, Jt] = y.useState(!1), [mr, vs] = y.useState([]), [Vn, jo] = y.useState({}), [fr, Zn] = y.useState(null), [gr, Us] = y.useState({}), [yr, Wn] = y.useState(!1), [Fs, vr] = y.useState(!1), [br, Oo] = y.useState(!1), [Ir, qn] = y.useState("soul"), [Sr, Qn] = y.useState(null), [No, Hs] = y.useState(_), nt = y.useRef(0), Jn = y.useRef(null), Ce = y.useRef(/* @__PURE__ */ new Map()), Gs = y.useRef(() => {
  });
  y.useEffect(() => {
    const t = Jn.current;
    t !== null && (t.projectId !== O.project.id || t.epoch !== O.projectChatEpoch || t.store !== l) && (nt.current += 1, Hs(null)), Jn.current = {
      projectId: O.project.id,
      epoch: O.projectChatEpoch,
      store: l
    };
    const a = Ce.current;
    return () => {
      a.clear(), Ce.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [O.project.id, O.projectChatEpoch, l]);
  const [kr, Cr] = y.useState([]), [Ie, Ks] = y.useState(
    () => A && A.length > 0 ? A : wt(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [Pr, Xn] = y.useState(
    void 0
  ), [Do, $o] = y.useState(
    i
  ), [Tr, Yn] = y.useState(!1), [Mr, ei] = y.useState(!1), [Rr, ti] = y.useState(!1), [si, xr] = y.useState(!1), [oi, _r] = y.useState(null), [Lo, ni] = y.useState(!1), [Br, Uo] = y.useState(null), [Fo, ii] = y.useState(!1), [Ho, ai] = y.useState(!1), [Xt, zs] = y.useState(
    n
  ), [Ar, wr] = y.useState(null), [Er, ri] = y.useState("otio"), [Ot, jr] = y.useState(!1), [it, Je] = y.useState(
    u
  ), [Or, Nr] = y.useState(50), [Nt, ft] = y.useState(null), [bs, Dt] = y.useState(null), [Vs, Oe] = y.useState(!1), [Go, ci] = y.useState(!1), [Dr, Zs] = y.useState([]), [li, di] = y.useState(!1), [Ko, zo] = y.useState(!1), [Is, Ws] = y.useState(() => ({
    scopeKey: "",
    items: Ge,
    truncated: !1,
    loading: !1,
    error: null
  })), Vo = y.useRef(0), Tt = y.useRef(null), [W, Mt] = y.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Pe = y.useRef(W);
  Pe.current = W;
  const Me = `${O.project.id}\0${W ?? ""}`, ve = y.useRef(Me);
  ve.current = Me;
  const [ui, at] = y.useState(() => ({ scopeKey: Me, urls: {} })), Ss = ui.scopeKey === Me ? ui.urls : {}, fe = y.useRef(Ss);
  fe.current = Ss;
  const [pi, Zo] = y.useState(() => ({ scopeKey: Me, statuses: {} })), $r = pi.scopeKey === Me ? pi.statuses : {}, qs = y.useCallback((t) => {
    if (t.length === 0) return;
    const a = ve.current;
    fe.current = { ...fe.current, ...Object.fromEntries(t) }, at((p) => {
      const f = p.scopeKey === a ? p.urls : {};
      return {
        scopeKey: a,
        urls: { ...f, ...Object.fromEntries(t) }
      };
    });
  }, []), Lr = y.useCallback(
    async (t, a) => {
      const p = ve.current, f = fe.current[t];
      f && ls.evictByUrl(f);
      const g = (S) => {
        if (ve.current !== p) return;
        const T = fe.current[t];
        if (S) {
          if (T && T !== S && ls.evictByUrl(T), T === S) return;
          fe.current = { ...fe.current, [t]: S }, at((M) => {
            if (ve.current !== p) return M;
            const N = M.scopeKey === p ? M.urls : {};
            return N[t] === S ? M : { scopeKey: p, urls: { ...N, [t]: S } };
          });
          return;
        }
        if (T && ls.evictByUrl(T), !(t in fe.current)) return;
        const B = { ...fe.current };
        delete B[t], fe.current = B, at((M) => {
          if (ve.current !== p) return M;
          const N = M.scopeKey === p ? M.urls : {};
          if (!(t in N)) return M;
          const K = { ...N };
          return delete K[t], { scopeKey: p, urls: K };
        });
      };
      if (!e)
        return { uri: t, playbackUrl: null, cause: "unknown", message: "宿主适配器不可用" };
      try {
        if (e.resolveMediaPlaybackUrlDetail) {
          const S = await e.resolveMediaPlaybackUrlDetail(t, a);
          return ve.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(S.playbackUrl), S);
        }
        if (e.resolveMediaPlaybackUrl) {
          const S = await e.resolveMediaPlaybackUrl(t);
          return ve.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(S ?? null), S ? { uri: t, playbackUrl: S } : { uri: t, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: t, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (S) {
        g(null);
        const T = (S instanceof Error ? S.message : String(S ?? "")).toUpperCase(), B = T.includes("UNAUTHORIZED") || T.includes("SANDBOX_VIOLATION") || T.includes("INVALID_FILE_PATH") ? "unauthorized" : T.includes("ENOENT") ? "missing_file" : "unknown";
        return {
          uri: t,
          playbackUrl: null,
          cause: B,
          message: S instanceof Error ? S.message : String(S)
        };
      }
    },
    [e]
  ), [hi, We] = y.useState(), Yt = y.useRef(!1), Qs = y.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), a = [
      ...O.project.tracks,
      ...(O.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of a)
      for (const f of p.clips)
        for (const g of [f.mediaRef, ...f.takes.map((S) => S.mediaRef)])
          g.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(g.uri) && t.add(g.uri);
    return t;
  }, [O.project.tracks, O.project.timelines]), Wo = y.useMemo(
    () => [...Qs].sort().join("\0"),
    [Qs]
  ), Js = y.useRef(Qs);
  Js.current = Qs, y.useEffect(() => {
    fe.current = {}, at(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, urls: {} }
    ), Zo(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, statuses: {} }
    );
  }, [Me]), y.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== ve.current || !Js.current.has(t.originalUri)) return;
        const a = ve.current, p = fe.current[t.originalUri];
        p && p !== t.proxyUrl && ls.evictByUrl(p), fe.current = { ...fe.current, [t.originalUri]: t.proxyUrl }, at((f) => {
          const g = f.scopeKey === a ? f.urls : {};
          return g[t.originalUri] === t.proxyUrl ? f : {
            scopeKey: a,
            urls: { ...g, [t.originalUri]: t.proxyUrl }
          };
        }), Zo((f) => {
          const g = f.scopeKey === a ? f.statuses : {};
          return g[t.originalUri] === "ready" ? f : {
            scopeKey: a,
            statuses: { ...g, [t.originalUri]: "ready" }
          };
        });
      });
  }, [e]), y.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((t) => {
        if (t.projectScope && t.projectScope !== ve.current || !Js.current.has(t.originalUri)) return;
        const a = ve.current;
        if (Zo((p) => {
          const f = p.scopeKey === a ? p.statuses : {};
          return f[t.originalUri] === t.status ? p : {
            scopeKey: a,
            statuses: { ...f, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const p = fe.current[t.originalUri];
          p && p !== t.proxyUrl && ls.evictByUrl(p), fe.current = { ...fe.current, [t.originalUri]: t.proxyUrl }, at((f) => {
            const g = f.scopeKey === a ? f.urls : {};
            return g[t.originalUri] === t.proxyUrl ? f : {
              scopeKey: a,
              urls: { ...g, [t.originalUri]: t.proxyUrl }
            };
          });
        }
      });
  }, [e]), y.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((t) => {
        if (t.projectScope && t.projectScope !== ve.current || (as.current(), !Js.current.has(t.originalUri))) return;
        const a = ve.current, p = fe.current[t.originalUri];
        if (p && p !== t.playbackUrl && ls.evictByUrl(p), t.playbackUrl) {
          if (fe.current[t.originalUri] === t.playbackUrl) return;
          fe.current = { ...fe.current, [t.originalUri]: t.playbackUrl }, at((f) => {
            if (ve.current !== a) return f;
            const g = f.scopeKey === a ? f.urls : {};
            return {
              scopeKey: a,
              urls: { ...g, [t.originalUri]: t.playbackUrl }
            };
          });
        } else {
          if (!(t.originalUri in fe.current)) return;
          const f = { ...fe.current };
          delete f[t.originalUri], fe.current = f, at((g) => {
            if (ve.current !== a) return g;
            const S = g.scopeKey === a ? g.urls : {};
            if (!(t.originalUri in S)) return g;
            const T = { ...S };
            return delete T[t.originalUri], { scopeKey: a, urls: T };
          });
        }
      });
  }, [e]), y.useEffect(() => {
    if (!e || !Wo) return;
    const a = Wo.split("\0").filter(Boolean).filter((S) => !fe.current[S]);
    if (a.length === 0) return;
    let p = !0;
    const f = Me, g = (S) => {
      !p || S.length === 0 || at((T) => {
        if (ve.current !== f) return T;
        const B = T.scopeKey === f ? T.urls : {};
        return {
          scopeKey: f,
          urls: { ...B, ...Object.fromEntries(S) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(a.slice(0, 200)).then((S) => {
        if (!p || !S) return;
        const T = Object.entries(S).filter(
          ([, B]) => typeof B == "string" && B.length > 0
        );
        g(T);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const S = e.resolveMediaPlaybackUrl;
      Promise.all(
        a.slice(0, 64).map(async (T) => {
          try {
            const B = await S(T);
            return B ? [T, B] : null;
          } catch {
            return null;
          }
        })
      ).then((T) => {
        const B = T.filter((M) => M !== null);
        g(B);
      });
    }
    return () => {
      p = !1;
    };
  }, [e, Wo, Me]), y.useEffect(() => {
    if (Xt) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((a) => {
      t && ci(a);
    }).catch(() => {
      t && ci(!1);
    }), () => {
      t = !1;
    };
  }, [e, Xt]);
  const qo = y.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const a = await e.fetchVaultProviderBalance(t), p = a.lastBalance ?? a.balance;
      Zs((f) => {
        const g = f.find((T) => T.providerId === t), S = a.record ?? (g ? { ...g, lastBalance: p } : null);
        return S ? [...f.filter((T) => T.providerId !== t), S] : f;
      });
    },
    [e]
  ), [Ur, mi] = y.useState(!1), [Fr, X] = y.useState(null), [Hr, ue] = y.useState(null), [Ne, $t] = y.useState(
    R
  ), [fi, Rt] = y.useState(!1), [Gr, Kr] = y.useState(null), [gi, Lt] = y.useState(null), [zr, es] = y.useState(!1), [Vr, De] = y.useState(
    null
  );
  y.useEffect(() => (F(l.getSnapshot()), l.subscribe(() => {
    const t = l.getSnapshot();
    F(t);
    const a = t.project.orcaConnection?.boundProjectPath ?? null;
    a && (Pe.current = a, Mt((p) => p === a ? p : a)), ve.current = `${t.project.id}\0${a ?? Pe.current ?? ""}`;
  })), [l]), y.useEffect(() => {
    if (!e) return;
    let t = !0;
    const a = e.subscribeProjectSync((g) => {
      l.mergeExternalProjectDocument(g);
    }), p = e.subscribeProjectFileChanges?.((g) => {
      g.filePath && Mt(g.filePath), g.project ? (g.liveSession ? l.applyLiveProjectDocument(g.project) : l.mergeExternalProjectDocument(g.project), Lt(`已同步外部更新：${g.filePath.split(/[/\\]/).pop()}`), as.current()) : g.error && l.setOrcaConnection({
        liveSyncPhase: g.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: g.error
      }, !1);
    }), f = e.onThemeChange((g) => {
      Se(g);
    });
    return e.discoverStudioBots && !A ? (Rt(!0), e.discoverStudioBots({ activeProjectPath: W }).then((g) => {
      if (!t) return;
      Wt.current = g.groupBindingSignature;
      const S = Array.isArray(g?.discoveredBots) ? g.discoveredBots : [];
      $t(g), Ks(S), Xn(g?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!g?.runtimeReachable,
        connectedBotNames: S.filter(Ji).map((T) => T.botId)
      }, !1), l.syncDiscoveredStudioBots(S);
    }).catch(() => {
      t && $t(Tn);
    }).finally(() => {
      t && Rt(!1);
    })) : e.probeOrcaHost && !R && (Rt(!0), e.probeOrcaHost().then((g) => {
      t && ($t(g), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable
      }, !1));
    }).catch(() => {
      t && $t(Tn);
    }).finally(() => {
      t && Rt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((g) => {
      t && (Kr(g), g.boundProjectPath && (Pe.current = g.boundProjectPath, Mt(g.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, a(), p?.(), f();
    };
  }, [e, l, R]), y.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && Ne?.runtimeReachable && e.listOrchestrationEnvironments().then((a) => {
      t && Array.isArray(a) && lr(a);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ne?.runtimeReachable ? (Kn(!0), e.listInstalledAgentEngines({ environmentId: Re }).then((a) => {
      !t || !Array.isArray(a) || (Ao(a), a.length > 0 && Eo(
        (p) => p && a.some((f) => f.agentId === p) ? p : a.find((f) => f.isDefault)?.agentId ?? a[0].agentId
      ));
    }).catch(() => {
      t && Ao([]);
    }).finally(() => {
      t && Kn(!1);
    })) : Ne?.runtimeReachable || (Ao([]), Ls([])), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Re]), y.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ne?.runtimeReachable || !mt) {
      Ls([]);
      return;
    }
    let t = !0;
    return zn(!0), e.listAgentEngineModels({
      environmentId: Re,
      agentId: mt
    }).then((a) => {
      if (!t || !Array.isArray(a)) return;
      Ls(a);
      const p = a.find((f) => f.modelId === jt) ?? a.find((f) => f.isDefault) ?? a[0];
      p ? (qt(p.modelId), Qt(
        (f) => f && p.efforts.includes(f) ? f : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (qt(null), Qt(null));
    }).catch(() => {
      t && Ls([]);
    }).finally(() => {
      t && zn(!1);
    }), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Re, mt]), y.useEffect(() => {
    if (typeof window > "u") return;
    const t = (a) => {
      const p = a.target, f = !!(p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable));
      if ((a.metaKey || a.ctrlKey) && a.shiftKey && a.key.toLowerCase() === "l") {
        const g = !!p?.closest?.('[data-testid="resource-library-drawer"]');
        if (!f || g) {
          a.preventDefault(), zo((S) => !S);
          return;
        }
      }
      f || ((a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "o" ? (a.preventDefault(), Fi()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "z" ? (a.preventDefault(), a.shiftKey ? l.redo() : l.undo()) : (a.metaKey || a.ctrlKey) && a.key.toLowerCase() === "y" && (a.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), y.useEffect(() => {
    if (typeof window > "u" || E.expandedZone === "none") return;
    const t = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', a = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (T) => {
      if (!T || typeof HTMLElement > "u" || !(T instanceof HTMLElement)) return !1;
      const B = T.tagName;
      return B === "INPUT" || B === "TEXTAREA" || B === "SELECT" || T.isContentEditable ? !0 : !!T.closest?.('[contenteditable="true"]');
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
      const T = Y.current ? [Y.current, document] : [document];
      for (const B of T) {
        if (B.querySelector(a))
          return !0;
        try {
          if (B.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, S = (T) => {
      T.key === "Escape" && (T.defaultPrevented || Do || Xt || vo || So || ee || je || Ye || Ns || Ve || Ko || p(T.target) || f(T.target) || typeof document < "u" && (p(document.activeElement) || f(document.activeElement)) || g() || (T.preventDefault(), E.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", S, !1), () => window.removeEventListener("keydown", S, !1);
  }, [
    E.expandedZone,
    E.restoreExpandedZone,
    Do,
    Xt,
    vo,
    So,
    ee,
    je,
    Ye,
    Ns,
    Ve,
    Ko
  ]);
  const yi = y.useRef(O.projectLoadEpoch);
  y.useEffect(() => {
    yi.current !== O.projectLoadEpoch && (yi.current = O.projectLoadEpoch, Oe(!1), We(void 0));
  }, [O.projectLoadEpoch]), y.useEffect(() => {
    if (!Vs) return;
    const t = Math.max(1, O.project.settings.fps), a = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), f = p();
    let g = a, S = 0, T = !1;
    const B = () => {
      if (T) return;
      const M = Math.max(1, Ap(l.getSnapshot().project, 15)), N = rh(a, p() - f, t, M);
      N !== g && (g = N, l.scrubPlayhead(ce(N, t))), S = requestAnimationFrame(B);
    };
    return S = requestAnimationFrame(B), () => {
      T = !0, cancelAnimationFrame(S);
    };
  }, [Vs, O.project.settings.fps, O.project.activeTimelineId, l]);
  const { project: w } = O, ts = w.costLedger?.length ?? 0, Xs = y.useRef({
    projectId: w.id,
    count: ts
  });
  y.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((a) => {
      t && Zs(
        (p) => a.records.map((f) => {
          const g = p.find((S) => S.providerId === f.providerId);
          return g?.lastBalance && g.maskedPreview === f.maskedPreview && (!f.lastBalance || Date.parse(g.lastBalance.checkedAtIso) > Date.parse(f.lastBalance.checkedAtIso)) ? { ...f, lastBalance: g.lastBalance } : f;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, Xt]), y.useEffect(() => {
    const t = Xs.current;
    if (t.projectId !== w.id) {
      Xs.current = { projectId: w.id, count: ts };
      return;
    }
    if (ts <= t.count) {
      Xs.current = { projectId: w.id, count: ts };
      return;
    }
    const a = (w.costLedger ?? []).slice(t.count);
    Xs.current = { projectId: w.id, count: ts }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && a.some(
      (p) => p.providerId === "fal" && (p.actualCostUsd ?? 0) > 0
    ) && qo("fal").catch(() => {
    });
  }, [
    w.id,
    w.costLedger,
    ts,
    e,
    qo
  ]);
  const gt = ws(w), Qo = gt?.id === hi?.clipId ? gt?.takes.find((t) => t.id === hi?.takeId) : void 0, Zr = gt && Qo ? { ...gt, mediaRef: Qo.mediaRef } : gt, vi = w.nodeGraphs.find((t) => t.id === gt?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, ks = w.pendingBotPatches ?? Ge, Jo = async (t) => {
    if (!(li || !e?.importMediaFiles)) {
      di(!0);
      try {
        const a = await e.importMediaFiles(t);
        if (!a.length || l.getSnapshot().project.id !== w.id) return;
        if (l.importMediaFiles(a)) {
          qs(a.map((f) => [f.filePath, f.playbackUrl]));
          const p = ws(l.getSnapshot().project);
          p && l.scrubPlayhead(p.timelineStart), X(`已导入 ${a.length} 个素材。`);
        }
      } catch (a) {
        ue(a instanceof Error ? a.message : "无法导入素材。");
      } finally {
        di(!1);
      }
    }
  }, bi = (t, a) => {
    const p = t.takeCandidates ?? [];
    l.addFalTakeCandidates(p, a), qs(
      p.flatMap((f) => {
        const g = t.playbackUrls?.[f.id];
        return g ? [[f.mediaRef.uri, g]] : [];
      })
    );
  }, Wr = async (t) => {
    if (!Go || !e?.falRunQueue || Yt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Yt.current = !0;
    try {
      const a = await e.falRunQueue(t);
      return a.ok && l.getSnapshot().project.id === t.projectId && (a.ledgerEntry && l.recordExternalGenerationCost(a.ledgerEntry), bi(a, t.durationSec ?? 5)), a;
    } finally {
      Yt.current = !1;
    }
  }, qr = async () => {
    if (Yt.current) return;
    const a = l.getSnapshot().activeExecutionPlan?.steps.some((T) => T.enabledByUser && !T.cacheHit && T.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Go || !a) {
      const T = await l.executeActivePlanDemo();
      T && X(`离线演示 · ${T.messageZh}`);
      return;
    }
    const p = w.modelPoolConfig ?? Mn, f = bu(p.customFalEndpoints).filter((T) => T.modality === "video" && p.enabledModelIds.includes(T.modelId));
    Yt.current = !0;
    const g = [];
    let S = "";
    try {
      X("正在生成真实候选镜头…");
      const T = await l.executeActivePlanWithFal(async (B, M) => {
        const N = f.find((J) => J.modelId === B.providerId) ?? f.find((J) => J.category === "text-to-video");
        if (!N)
          return S = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: S } };
        const K = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), $ = M?.params, ne = await e.falRunQueue({
          projectId: w.id,
          clipId: B.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || B.labelZh,
          endpointIds: [N.modelId],
          durationSec: K,
          resolution: "480p",
          confirmedMaxCostUsd: B.estimatedCostUsd,
          startImageUrl: typeof $?.startImageUrl == "string" ? $.startImageUrl : void 0,
          videoUrl: typeof $?.videoUrl == "string" ? $.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ne.ok ? g.push({ result: ne, durationSec: K }) : S = ne.messageZh, {
          ledger: ne.ledgerEntry,
          result: {
            ok: ne.ok,
            actualCostUsd: ne.settledCostUsd,
            outputUri: ne.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: ne.messageZh
          }
        };
      });
      if (l.getSnapshot().project.id !== w.id) return;
      for (const B of g) bi(B.result, B.durationSec);
      X(S || T?.messageZh || "生成任务未完成。");
    } catch (T) {
      ue(T instanceof Error ? T.message : "无法执行生成计划。");
    } finally {
      Yt.current = !1;
    }
  }, Ut = w.pendingNeedsMeCards ?? Ge, Ii = w.conflictSessions ?? Ge, Si = w.conflictAuditLog ?? Ge, Qr = w.rolledBackAuditIds ?? Ge, Jr = y.useMemo(
    () => O.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [O.botProposals]
  ), Cs = y.useMemo(
    () => Cp(
      w.botPresence,
      O.ephemeralBotPresence
    ),
    [w.botPresence, O.ephemeralBotPresence]
  ), Xr = w.botActions ?? Ge;
  y.useEffect(() => (Ot ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Ot]);
  const [Yr, ki] = y.useState(
    () => H ?? Date.now()
  ), Xo = H ?? Yr;
  y.useEffect(() => {
    if (H !== void 0 || Ot || Cs.length === 0) return;
    ki(Date.now());
    const t = setInterval(() => {
      ki(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [H, Ot, Cs]);
  const ec = Cs.filter(
    (t) => Pp(t, Xo)
  ).length, Yo = bs?.patch ?? (Nt ? ks.find((t) => t.patchId === Nt) : ks.find((t) => !!t.gradeParams)) ?? null;
  y.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of Ut)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, Ut]);
  const en = y.useMemo(() => {
    const t = w.collaborationRoom ?? It(
      Ie,
      C ?? [],
      w.defaultResponderBotId
    );
    return t.messages.length === 0 && C && C.length > 0 ? { ...t, messages: [...C] } : t;
  }, [
    w.collaborationRoom,
    w.defaultResponderBotId,
    Ie,
    C
  ]), $e = en.defaultResponderBotId ?? w.defaultResponderBotId ?? Ie.find((t) => t.isDefaultLead)?.botId ?? Ie[0]?.botId ?? null, tc = Ie.find((t) => t.botId === $e) ?? null, Te = y.useMemo(
    () => Ie.filter(Ji),
    [Ie]
  ), tn = $e ?? Te[0]?.botId ?? null, qe = fr ?? tn, ss = qe ? gr[qe] ?? null : null;
  y.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, a = w.id;
    return Hn(void 0), Pn(async (p) => {
      const f = l.getSnapshot().projectLoadEpoch, g = Wt.current, S = gs.current, T = await t({ projectId: a }), B = () => p() && l.isCurrentProject(a, f) && S === gs.current;
      if (B() && !T.stale && !T.error && g === Wt.current) {
        Wt.current = T.bindingSignature, Hn(T.groupTitle);
        const M = Ce.current, N = /* @__PURE__ */ new Map();
        for (const [$, ne] of M)
          l.getCollaborationRoom().messages.some((J) => J.messageId === $ && J.turnTrace?.state === "working") && N.set($, ne);
        if (l.setActivePendingMessageIds(new Set(Ce.current.keys())), await l.mergeOrcaGroupHistory(T.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => B() && T.bindingSignature === Wt.current
        }), !B()) return;
        const K = l.getCollaborationRoom().messages;
        for (const [$, ne] of N)
          if (!K.some((J) => J.messageId === $ && J.turnTrace?.state === "working")) {
            const J = l.findConvergedCollaborationMessage($, ne.target.turnTag) ?? K.find((be) => be.messageId === $);
            if (await ya(l, J, e, is), !B()) return;
            M.delete($);
          }
        l.setActivePendingMessageIds(new Set(M.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(M.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, w.id, O.projectChatEpoch, Co]), y.useEffect(() => {
    const t = new Set(Ce.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, O.project.id, O.projectLoadEpoch]);
  const Ys = Te.length > 0;
  y.useEffect(() => {
    l.setTeamLiveStatus([]);
    const t = e?.getTeamLiveStatus;
    if (!(!t || !Ys))
      return Pn(async (a) => {
        const p = l.getSnapshot().projectLoadEpoch, f = gs.current, g = await t({ projectId: w.id });
        if (a() && !g.stale && f === gs.current && l.isCurrentProject(w.id, p)) {
          l.setTeamLiveStatus(g.members);
          const S = new Set(g.members.filter((M) => M.state === "idle").map((M) => M.botId)), T = new Set(g.members.filter((M) => M.state === "working" && M.activeChatId).map((M) => M.activeChatId)), B = new Set(Ce.current.keys());
          l.setActivePendingMessageIds(B), l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: B,
            idleBotIds: S,
            activeWorkingChatIds: T
          });
        }
      }, 2e3);
  }, [e, l, w.id, O.projectChatEpoch, Ys, Co]), y.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, a = Ce.current;
    let p = !1, f = !1, g, S = 1 / 0;
    const T = () => !p && l.isCurrentChatSession(w.id, O.projectChatEpoch), B = async (K, $, ne = !1, J) => {
      if (!T() || J !== void 0 && nt.current !== J)
        return;
      const { turnTag: be, botName: he } = K.target, ae = $.status === "working";
      if ($.interimText?.trim() && (K.interimText = $.interimText), $.status === "failed") {
        if (!ne && !lh.test($.error ?? "") && ++K.failures < 3) return;
        K.blocked = !0;
      } else
        K.failures = 0, ae && (K.expiresAt = Math.min(K.maxWallClockAt, Date.now() + ho));
      const Le = $.activitySteps?.length ? $.activitySteps.map((ie) => {
        if (ie.kind !== "tool" || !ie.detail) return ie;
        const He = aa(ie.detail);
        return He ? { ...ie, detail: He } : { ...ie, detail: void 0 };
      }) : void 0, _e = Le?.filter((ie) => ie.kind === "tool") ?? [], Gt = Le?.map((ie) => ie.kind === "tool" && ie.state === "running").lastIndexOf(!0) ?? -1, Id = $.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Gt >= 0 ? `正在运行：${Le?.[Gt]?.label}（第 ${Gt + 1} 步）` : `正在思考下一步…${Le?.length ? `（已记录 ${Le.length} 步）` : ""}`, _t = `msg_orca_${be}`, Sd = !!Le?.some(
        (ie) => /orchestration\s+(?:send|worker-start)/i.test(
          `${ie.toolName ?? ""} ${ie.label} ${ie.detail ?? ""} ${ie.argsPreview ?? ""} ${ie.outputPreview ?? ""}`
        )
      ) || $.toolCalls.some((ie) => {
        const He = ie;
        return /orchestration\s+(?:send|worker-start)/i.test(
          `${ie.name} ${String(He.argsPreview ?? "")} ${String(He.outputSummary ?? "")}`
        );
      }), kd = l.getSnapshot().teamLiveStatus.some((ie) => ie.botId !== K.target.botId && ie.state === "working"), Cd = Sd || kd ? `「${he}」已完成团队分工派发，协作成员正在执行（下方实时同步各 Bot 对话与进展）` : `「${he}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）`, io = {
        recordHistory: !1,
        content: ae ? K.interimText : $.status === "done" ? $.replyText || Cd : [K.interimText, `无法获取「${he}」的回复：${$.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Le ? { activitySteps: Le } : {},
          ...$.intermediateMedia?.length ? { intermediateMedia: $.intermediateMedia } : {},
          ...$.needMeSnapshots?.length ? { needMeSnapshots: $.needMeSnapshots } : {},
          thinkingSummary: ae ? Id : $.thinkingSummary,
          agentStatusDetail: $.agentStatusDetail ?? (ae ? "thinking" : $.status),
          completedAtMs: ae ? void 0 : Date.now()
        },
        toolCalls: $.toolCalls.length ? $.toolCalls.map((ie, He) => {
          const { name: yt, state: Rs } = ie, Kt = ie, Vi = _e[He]?.toolName === yt ? _e[He] : _e.find((Zi) => Zi.toolName === yt && !!Zi.detail), un = aa(
            Kt.argsPreview ?? Kt.args ?? Kt.input ?? Kt.detail ?? Vi?.detail
          );
          return {
            callId: `${be}_${He}`,
            toolName: yt,
            argsPreview: un,
            outputSummary: Rs,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Rs) ? "failed" : /done|success|complete|finish/i.test(Rs) ? "succeeded" : ae ? "running" : "interrupted"
          };
        }) : void 0
      };
      if ($.status === "done") {
        const ie = l.getCollaborationRoom().messages.find((un) => un.messageId === _t), He = ie ? void 0 : l.findConvergedCollaborationMessage(_t, be), yt = ie ?? He, Rs = He && !$.replyText?.trim() ? He.content : io.content ?? yt?.content, Kt = yt?.turnTrace ?? { turnId: be, state: "done", toolCalls: [] };
        (!yt || !!ie && !ie?.turnTrace || await l.receiveChatActionReply({
          ...yt,
          messageId: _t,
          content: Rs ?? yt.content,
          turnTrace: {
            ...Kt,
            ...io.trace,
            turnId: be,
            state: "done",
            toolCalls: io.toolCalls ?? Kt.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && T() && (J === void 0 || nt.current === J) && a.delete(_t);
      } else if (l.getCollaborationRoom().messages.some((ie) => ie.messageId === _t))
        l.updateCollaborationMessageTurnState(_t, ae ? "working" : "blocked", io);
      else {
        const ie = l.findConvergedCollaborationMessage(_t, be);
        ie && ie.turnTrace?.state !== "working" && a.delete(_t);
      }
    }, M = (K) => {
      if (!T() || f || ![...a.values()].some((ne) => !ne.blocked)) return;
      const $ = Date.now() + K;
      $ >= S || (clearTimeout(g), S = $, g = setTimeout(() => {
        S = 1 / 0, N();
      }, K));
    }, N = async () => {
      if (!(f || !T())) {
        f = !0;
        try {
          const K = [...a.values()].filter((ne) => ne.blocked ? !1 : Date.now() < ne.expiresAt ? !0 : (B(ne, { ...ne.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), $ = (ne) => a.has(`msg_orca_${ne.turnTag}`);
          for (let ne = 0; ne < K.length && T(); ne += 5) {
            const J = K.slice(ne, ne + 5).filter(({ target: ae }) => $(ae));
            if (!J.length) continue;
            const be = nt.current, he = await t.call(e, { targets: J.map(({ target: ae }) => ae) }).catch((ae) => ({
              ok: !1,
              error: ae instanceof Error ? ae.message : String(ae)
            }));
            if (!T() || nt.current !== be) return;
            for (const ae of J) {
              if (!$(ae.target) || nt.current !== be) continue;
              const Le = he.ok ? he.replies.find((_e) => _e.requestId === ae.target.requestId && _e.botId === ae.target.botId) : void 0;
              await B(
                ae,
                Le ?? {
                  ...ae.target,
                  status: "failed",
                  toolCalls: [],
                  error: he.ok ? "Orca 未返回对应回执。" : he.error
                },
                !he.ok && "stale" in he && he.stale,
                be
              );
            }
            if (he.ok && T() && nt.current === be && (he.relayStatus && Hs(he.relayStatus), he.relayedTargets?.length)) {
              const ae = Date.now(), Le = [];
              for (const _e of he.relayedTargets) {
                const Gt = `msg_orca_${_e.turnTag}`;
                a.has(Gt) || (a.set(Gt, {
                  target: _e,
                  expiresAt: ae + ho,
                  maxWallClockAt: ae + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Le.push({
                  messageId: Gt,
                  senderType: "bot",
                  senderId: _e.botId,
                  senderName: _e.botName,
                  content: `已接力发送给「${_e.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [_e.botId],
                  sourceCarrier: s,
                  turnTrace: {
                    turnId: _e.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: _e.chatId,
                    startedAtMs: ae,
                    ..._e.environment ? { orcaChatEnvironment: _e.environment } : {}
                  },
                  createdAtIso: new Date(ae).toISOString()
                }));
              }
              Le.length > 0 && (l.appendCollaborationMessages(Le, Ie, !1), M(500));
            }
          }
        } finally {
          f = !1, M(1e3);
        }
      }
    };
    return Gs.current = M, M(500), () => {
      p = !0, clearTimeout(g), Gs.current = () => {
      };
    };
  }, [e, w.id, O.projectChatEpoch, l]);
  const [eo, os] = y.useState([]), [sc, to] = y.useState({}), rt = y.useRef(/* @__PURE__ */ new Map()), so = y.useRef(/* @__PURE__ */ new Set()), oo = y.useRef(!0);
  y.useEffect(() => (oo.current = !0, () => {
    oo.current = !1;
  }), []), y.useEffect(() => {
    os((t) => t.length === 0 ? t : []), to((t) => Object.keys(t).length === 0 ? t : {});
  }, [w.id, O.projectChatEpoch]), y.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    let t = !0;
    const a = w.id, p = O.projectChatEpoch, f = e.onLiveMcpEvent((g) => {
      if (!(!t || !l.isCurrentChatSession(a, p))) {
        if (!g.mediaPath || !e.resolveChatIntermediateMedia) {
          l.ingestLiveMcpEventToChatAndCursors(g);
          return;
        }
        e.resolveChatIntermediateMedia({
          mediaPathOrUri: g.mediaPath,
          caption: g.caption,
          kind: g.mediaKind,
          projectFilePath: W
        }).then((S) => {
          if (!t || !l.isCurrentChatSession(a, p)) return;
          S.authorized && S.playbackUrl && so.current.add(S.playbackUrl);
          const T = {
            mediaId: `media_${g.eventId}`,
            kind: S.kind,
            sourceUriOrPath: S.sourceUriOrPath,
            ...S.authorized && S.playbackUrl ? { playbackUrl: S.playbackUrl } : {},
            displayName: S.displayName,
            ...S.mimeType ? { mimeType: S.mimeType } : {},
            ...g.caption ? { caption: g.caption } : {},
            ...S.sizeBytes !== void 0 ? { sizeBytes: S.sizeBytes } : {},
            authorized: S.authorized,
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
  }, [e, l, W, w.id, O.projectChatEpoch]), y.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    const a = w.id, p = O.projectChatEpoch, f = W, g = l.getCollaborationRoom().messages;
    for (const S of g) {
      const T = [
        ...S.turnTrace?.intermediateMedia ?? [],
        ...S.turnTrace?.activitySteps?.flatMap((B) => B.mediaItems ?? []) ?? []
      ];
      for (const B of T) {
        if (B.sourceUriOrPath.startsWith(("https:"+"//")) || B.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${a}\0${f ?? ""}\0${S.messageId}\0${B.sourceUriOrPath}`, N = rt.current.get(M), K = typeof B.playbackUrl == "string" && B.playbackUrl.startsWith("ovs-media://local/");
        if (!(B.authorized && B.playbackUrl && (!K || so.current.has(B.playbackUrl) || N && typeof N == "object" && N.playbackUrl === B.playbackUrl)) && !(N === "pending" || N === "denied")) {
          if (N && typeof N == "object") {
            l.updateMessageIntermediateMedia(S.messageId, {
              ...B,
              authorized: !0,
              playbackUrl: N.playbackUrl,
              mimeType: N.mimeType ?? B.mimeType,
              sizeBytes: N.sizeBytes ?? B.sizeBytes
            });
            continue;
          }
          rt.current.set(M, "pending"), t({
            mediaPathOrUri: B.sourceUriOrPath,
            displayName: B.displayName,
            caption: B.caption,
            kind: B.kind,
            projectFilePath: f
          }).then(($) => {
            if (!oo.current || !l.isCurrentChatSession(a, p) || Pe.current !== f) {
              rt.current.get(M) === "pending" && rt.current.delete(M);
              return;
            }
            $.ok && $.authorized && $.playbackUrl ? (so.current.add($.playbackUrl), rt.current.set(M, {
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType,
              sizeBytes: $.sizeBytes
            }), l.updateMessageIntermediateMedia(S.messageId, {
              ...B,
              authorized: !0,
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType ?? B.mimeType,
              sizeBytes: $.sizeBytes ?? B.sizeBytes
            })) : (rt.current.set(M, "denied"), (B.authorized || B.playbackUrl) && l.updateMessageIntermediateMedia(S.messageId, {
              ...B,
              authorized: !1,
              playbackUrl: void 0
            }));
          }).catch(() => {
            if (!oo.current || !l.isCurrentChatSession(a, p) || Pe.current !== f) {
              rt.current.get(M) === "pending" && rt.current.delete(M);
              return;
            }
            rt.current.set(M, "denied"), (B.authorized || B.playbackUrl) && l.updateMessageIntermediateMedia(S.messageId, {
              ...B,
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
    O.project.collaborationRoom?.messages,
    W,
    w.id,
    O.projectChatEpoch
  ]);
  const Ci = y.useMemo(() => (O.project.collaborationRoom?.messages ?? []).some(
    (a) => a.turnTrace?.agentStatusDetail === "waiting_approval" || !!a.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : eo.some(
    (a) => a.status === "pending" && (a.source === "orca_gate" || a.source === "orca_permission")
  ), [O.project.collaborationRoom?.messages, eo]);
  y.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !Ys) {
      os((g) => g.length === 0 ? g : []);
      return;
    }
    const a = w.id, p = O.projectChatEpoch, f = Te.map((g) => g.botId);
    return Pn(async (g) => {
      const S = await t({
        environmentId: Re,
        botIds: f,
        includeOrchestration: Ci
      }).catch(() => ({ ok: !1, items: [] }));
      !g() || !l.isCurrentChatSession(a, p) || !S.ok || os((T) => T.length === 0 && S.items.length === 0 || T.length === S.items.length && T.every((B, M) => {
        const N = S.items[M];
        return B.snapshotId === N.snapshotId && B.source === N.source && B.itemId === N.itemId && B.version === N.version && B.gateId === N.gateId && B.status === N.status && B.question === N.question && B.context === N.context && B.selectedSummary === N.selectedSummary && (B.options?.length ?? 0) === (N.options?.length ?? 0);
      }) ? T : [...S.items]);
    }, 3500);
  }, [
    e,
    l,
    w.id,
    O.projectChatEpoch,
    Ys,
    Te,
    Re,
    Ci
  ]);
  const oc = y.useCallback(
    async (t, a, p) => {
      const f = w.id, g = O.projectChatEpoch, S = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, T = () => to((K) => {
        if (!K[S]) return K;
        const $ = { ...K };
        return delete $[S], $;
      });
      if (t.source === "orca_bot_item" && t.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const K = await e.resolveOrcaBotItemNeedsYou({
          environmentId: t.environmentId ?? Re,
          itemId: t.itemId,
          expectedVersion: t.version ?? 1,
          comment: a,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (!l.isCurrentChatSession(f, g)) return;
        if (K.ok) {
          T();
          const $ = K.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, K.selectedSummary ?? a, $), os(
            (ne) => ne.filter((J) => J.itemId !== t.itemId)
          );
          return;
        }
        K.versionConflict && K.refreshedItem && os(
          ($) => $.map(
            (ne) => ne.itemId === t.itemId ? K.refreshedItem : ne
          )
        ), to(($) => ({
          ...$,
          [S]: K.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const B = t.environmentId ?? Re;
      let M = null;
      if (t.source === "orca_gate" && t.gateId)
        M = {
          kind: "decision_gate",
          environmentId: B,
          gateId: t.gateId,
          resolution: a
        };
      else if (t.source === "orca_permission" && t.dispatchId && t.approvalId) {
        const K = /拒绝|deny|reject|取消/i.test(a);
        M = {
          kind: "worker_permission",
          environmentId: B,
          dispatchId: t.dispatchId,
          approvalId: t.approvalId,
          decision: K ? "deny" : "approve",
          reason: a
        };
      } else t.source === "orca_waiting_reply" && t.sessionId && (M = {
        kind: "chat_waiting_reply",
        environmentId: B,
        sessionId: t.sessionId,
        replyText: a
      });
      if (!M) return;
      const N = await e.resolveRuntimeApproval(M);
      l.isCurrentChatSession(f, g) && (N.ok ? (T(), l.resolveNativeNeedMeInProject(t, a, (/* @__PURE__ */ new Date()).toISOString()), os(
        (K) => K.filter(
          ($) => ($.snapshotId ?? `${$.source}:${$.itemId ?? $.gateId ?? $.approvalId ?? $.sessionId ?? $.question}`) !== S
        )
      )) : to((K) => ({
        ...K,
        [S]: N.messageZh || N.error || "确认提交失败"
      })));
    },
    [e, Re, l, w.id, O.projectChatEpoch]
  ), nc = y.useCallback(
    async (t, a) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = w.id, f = O.projectChatEpoch, g = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: a.sourceUriOrPath,
        displayName: a.displayName,
        caption: a.caption,
        kind: a.kind,
        projectFilePath: W
      });
      if (l.isCurrentChatSession(p, f))
        if (g.ok && g.authorized && g.playbackUrl) {
          so.current.add(g.playbackUrl);
          const S = `${p}\0${W ?? ""}\0${t}\0${a.sourceUriOrPath}`;
          rt.current.set(S, {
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
          ue(g.error ?? "无法授权读取该本机媒体文件。");
    },
    [e, l, W, w.id, O.projectChatEpoch]
  ), ic = y.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith(("https:"+"//"))) {
        if (!t.authorized && e.authorizeChatIntermediateMedia) {
          const p = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: t.sourceUriOrPath,
            displayName: t.displayName,
            caption: t.caption,
            kind: t.kind,
            projectFilePath: W
          });
          if (!p.ok || !p.authorized) {
            ue(p.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
        }
        const a = await e.importActionLocalMedia(t.sourceUriOrPath);
        if (a.ok) {
          l.importMediaFiles([a.media]);
          return;
        }
        ue(a.error);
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
    [e, l, W]
  ), ac = y.useMemo(
    () => hu({
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ne?.runtimeReachable,
      linkedBotCount: Te.length
    }),
    [Te.length, Ne?.runtimeReachable]
  );
  y.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: W,
      activeProjectRevision: w.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: $e,
      linkedStudioBots: Te.map((t) => t.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...Ut.map((t) => t.decisionId),
        ...eo.map((t) => t.snapshotId ?? t.itemId ?? t.gateId ?? "").filter(Boolean)
      ],
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    W,
    w.revision,
    s,
    $e,
    Te,
    w.permissionMode,
    Ut
  ]);
  const Ft = () => {
    if (e?.discoverStudioBots) {
      Rt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: W
      }).then((t) => {
        Wt.current = t.groupBindingSignature;
        const a = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        $t(t), Ks(a), Xn(t?.probeDurationMs), l.syncDiscoveredStudioBots(a), Fe(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Rt(!1);
      });
      return;
    }
    an();
  }, sn = (t) => {
    t.mcpInstallStatuses && fs((a) => {
      const p = new Set(a);
      for (const f of t.mcpInstallStatuses)
        f.status === "failed" ? p.add(f.botId) : p.delete(f.botId);
      return p;
    });
  }, rc = async (t, a = "local") => {
    if (!Io.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        Pi(t, "bind", !0);
        return;
      }
      Io.current.add(t);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: a
        });
        fs((f) => {
          const g = new Set(f);
          return p.ok && p.hasVideoStudioMcp ? g.delete(t) : g.add(t), g;
        }), Ze(p.ok ? "success" : "error"), Fe(p.messageZh), p.ok && Ft();
      } catch (p) {
        fs((f) => {
          const g = new Set(f);
          return g.add(t), g;
        }), Ze("error"), Fe(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        Io.current.delete(t);
      }
    }
  }, Pi = (t, a, p) => {
    const g = Ie.find((T) => T.botId === t)?.displayName ?? t, S = a === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: g,
        projectPath: W,
        action: a,
        attachVideoStudioMcp: S
      }).then((T) => {
        Ct(null), Ze(T.ok ? "success" : "error"), Fe(T.messageZh), a === "bind" && S && fs((B) => {
          const M = new Set(B);
          return T.mcpAttached ? M.delete(t) : M.add(t), M;
        }), T.ok && Ft();
      }).catch((T) => {
        Ct(null), Ze("error"), Fe(
          T instanceof Error && T.message ? T.message : "授权或绑定 Studio Bot 失败"
        ), a === "bind" && S && fs((B) => {
          const M = new Set(B);
          return M.add(t), M;
        });
      });
      return;
    }
    Ks(
      (T) => T.map((B) => {
        if (B.botId !== t) return B;
        const M = a === "bind", N = M && (B.signals.hasVideoStudioMcp || !!S);
        return {
          ...B,
          linkState: M ? N ? "linked_ready" : "needs_mcp_setup" : B.signals.hasVideoStudioMcp || B.signals.installedOvsSkills.length > 0 || B.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...B.signals,
            hasVideoStudioMcp: N,
            explicitProjectBinding: M
          }
        };
      })
    ), Ct(null), Ze("success"), Fe(
      a === "bind" ? `已将「${g}」加入当前工程协作绑定。` : `已将「${g}」移出当前工程协作绑定。`
    );
  }, Ti = () => {
    const t = Ie.filter(
      (S) => S.origin === "orca_real_bot"
    );
    if (t.length === 0) return [];
    const a = t.filter((S) => S.linkState !== "unrelated_hidden"), p = t.filter((S) => S.linkState === "unrelated_hidden"), f = (S) => ({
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
    }), g = [];
    return a.length > 0 && g.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Pt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: a.map(f)
    }), p.length > 0 && g.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Pt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(f)
    }), g;
  }, Mi = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      $n(!0), ot(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Pt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, a]) => {
        ko(t), Dn(
          a.length > 0 ? a : Ti()
        );
      }).catch((t) => {
        ot(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        $n(!1);
      });
      return;
    }
    k || Dn(Ti());
  }, on = (t) => {
    Za(t), ot(null), st(null), On(!0), Mi();
  }, cc = (t) => {
    if (ot(null), e?.importOrcaGroupToProject) {
      Zt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: W
      }).then((M) => {
        sn(M), $s(M), xo(M.groupName), ht("success"), st(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && l.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), Ft();
      }).catch((M) => {
        ot(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        Zt(!1);
      });
      return;
    }
    const a = Nn.find((M) => M.groupId === t.groupId), p = [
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
      ot("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const S = g.find((M) => M.botId === t.defaultResponderBotId) ?? g[0], T = t.groupName ?? a?.name ?? "Orca 协作群", B = g.map((M) => M.displayName);
    xo(T), S && l.setDefaultResponderBotId(S.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: g.map((M) => M.botId)
    }), $s({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Pt,
      groupName: T,
      linkedBotIds: g.map((M) => M.botId),
      defaultResponderBotId: S?.botId ?? null,
      memberStatuses: g.map((M, N) => ({
        roleKey: `group-member-${N + 1}`,
        requestedName: M.displayName,
        displayName: M.displayName,
        botId: M.botId,
        state: M.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: M.botId === S?.botId,
        hasVideoStudioMcp: M.hasVideoStudioMcp
      })),
      ...Pt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Xi(
          T,
          B,
          W
        )
      } : {},
      messageZh: `已接入团队「${T}」（共 ${g.length} 位成员：${B.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    }), ht("success"), st(
      `已接入团队「${T}」（共 ${g.length} 位成员：${B.join("、")}），默认负责人已设为「${S?.displayName ?? "默认负责人"}」。`
    );
  }, Ri = async (t) => {
    sn(t), $s(t), ko(t.modeUsed), xo(t.groupName);
    const a = t.linkedBotIds.length, p = t.memberStatuses.length > 0 && a === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || p) {
      Mo(!1), ht("success"), st(
        t.messageZh ?? `团队「${t.groupName}」全部 ${a} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Ft();
      return;
    }
    const f = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (f ? await Ht(f) : !1) ? (Mo(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ht("info"), st(
      t.targetHintZh ?? t.messageZh ?? co
    )) : (ht("warning"), st(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ht("info"), st(
      t.targetHintZh ?? t.messageZh ?? co
    ))) : (Mo(!0), ht("warning"), st(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Ft();
  }, lc = (t) => {
    if (ot(null), e?.provisionTeamFromTemplate) {
      Zt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: W
      }).then((N) => Ri(N)).catch((N) => {
        ot(
          N instanceof Error ? N.message : "生成建队指令失败"
        );
      }).finally(() => {
        Zt(!1);
      });
      return;
    }
    const a = gu(t.templateId);
    if (!a) return;
    const p = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? a.members.filter((N) => t.selectedRoleKeys.includes(N.roleKey)) : a.members, f = t.groupName?.trim() || a.defaultGroupName, g = p.map((N, K) => {
      const $ = t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName;
      return {
        roleKey: N.roleKey,
        requestedName: $,
        displayName: $,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : K === 0,
        hasVideoStudioMcp: !1
      };
    }), S = p.map((N, K) => ({
      name: t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName,
      purpose: N.purposeOneLine,
      isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : K === 0
    })), T = yu({
      groupName: f,
      members: S,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), B = S.map(
      (N) => vu({
        name: N.name,
        purpose: N.purpose,
        ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: T,
      targetHintZh: co,
      offerCommands: B,
      modeUsed: Pt,
      groupName: f,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: g,
      ...Pt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Xi(
          f,
          g.map((N) => N.displayName),
          W
        )
      } : {},
      messageZh: co
    };
    Ri(M);
  }, dc = (t) => {
    if (ot(null), e?.refreshTemplateProvisioningStatus) {
      Zt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: W
      }).then((a) => {
        sn(a), $s(a), ko(a.modeUsed);
        const p = a.memberStatuses.filter(
          (f) => f.state === "ready_linked"
        ).length;
        ht(p > 0 ? "success" : "info"), st(
          a.messageZh ?? `已刷新：当前已就绪 ${p} / ${a.memberStatuses.length}。`
        ), a.linkedBotIds.length > 0 && Ft();
      }).catch((a) => {
        ot(
          a instanceof Error ? a.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Zt(!1);
      });
      return;
    }
    ht("info"), st(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, uc = (t, a) => {
    const p = async (f) => {
      if (!f.ok) {
        Ct(f.botPromptText || null), Ze("error"), Fe(f.messageZh);
        return;
      }
      if (f.cardPoppedInOrca === !0) {
        Ro(!1), Ct(null), Ze("success"), Fe(f.messageZh);
        return;
      }
      if (Ct(f.botPromptText), !await Ht(f.botPromptText)) {
        Ro(!0), Ze("warning"), Fe(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Ro(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ze("warning"), Fe(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ze("info"), Fe(f.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: a }).then((f) => p(f)).catch((f) => {
        Ct(null), Ze("error"), Fe(
          f instanceof Error ? f.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const f = mu({ name: t, purpose: a }), g = fu(t);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: f,
        targetHintZh: g,
        messageZh: g
      });
    } catch (f) {
      Ct(null), Ze("error"), Fe(
        f instanceof Error ? f.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, xi = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Te.map((p) => p.botId)
    }), Ks(
      (p) => p.map((f) => ({ ...f, isDefaultLead: f.botId === t }))
    );
    const a = Ie.find((p) => p.botId === t);
    X(
      `已将「${a?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, nn = async (t) => {
    let a = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        a = (await e.continueInOrca({
          projectPath: W ?? w.orcaConnection?.boundProjectPath ?? null,
          ...t
        })).messageZh;
      else if (e?.openOrcaApp) {
        const p = await e.openOrcaApp();
        a = p.ok ? "已打开 Orca 桌面端。" : p.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (p) {
      a = `无法打开 Orca：${p instanceof Error ? p.message : String(p)}`;
    }
    return rr(a), a;
  }, _i = (t, a) => {
    if (!Fs || Rn(t) || a && a.length > 0) return !1;
    const p = [
      ...Ie,
      ...wt($e)
    ].flatMap(
      (f) => [f.botId, f.displayName, f.displayName.replace(/\s+/g, ""), f.alias, f.mentionHandle].filter((g) => !!g).map((g) => g.trim().replace(/^@/, "").toLowerCase())
    );
    return Iu(t, p).length === 0;
  }, Bi = G === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Ps = async (t, a) => {
    if (_i(a.content, a.explicitMentions)) {
      ue(Bi);
      return;
    }
    const p = Ce.current, f = () => Ce.current === p && l.isCurrentChatSession(w.id, O.projectChatEpoch);
    if (!f()) return;
    Gn(({ [t]: S, ...T }) => T);
    let g;
    try {
      const S = Date.now(), T = w.tracks.flatMap((N) => N.clips), B = a.rotateOnModelChange ?? hr, M = await e?.sendRoomMessage?.({
        ...a,
        sourceCarrier: s,
        requireOrca: !0,
        ...Re && !a.environmentId ? { environmentId: Re } : {},
        ...ss && !B && !a.preferredSessionId && qe ? {
          preferredSessionId: ss,
          preferredSessionBotId: qe
        } : {},
        ...mt && !a.agentId ? { agentId: mt } : {},
        ...jt && !a.modelId ? { modelId: jt } : {},
        ...ys && !a.effort ? { effort: ys } : {},
        ...B ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: T.length,
          durationSec: T.reduce((N, K) => Math.max(
            N,
            St(K.timelineStart) + St(K.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Fs ? void 0 : $e ?? void 0,
          liveProject: w
        }
      });
      if (!f()) return;
      if (B && M?.ok && Jt(!1), M?.dispatchedTargets?.length) {
        const N = Date.now();
        Us((J) => {
          const be = { ...J };
          for (const he of M.dispatchedTargets)
            he.botId && he.chatId && (be[he.botId] = he.chatId);
          return be;
        }), l.appendCollaborationMessages(M.dispatchedTargets.map((J) => ({
          messageId: `msg_orca_${J.turnTag}`,
          senderType: "bot",
          senderId: J.botId,
          senderName: J.botName,
          content: `已发送给「${J.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [J.botId],
          sourceCarrier: s,
          turnTrace: {
            turnId: J.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: J.chatId,
            startedAtMs: S,
            orcaChatEnvironment: J.environment
          },
          createdAtIso: new Date(S).toISOString()
        })), Ie, !1);
        const K = l.getCollaborationRoom().messages, $ = [];
        let ne = !1;
        for (const J of M.dispatchedTargets) {
          const be = `msg_orca_${J.turnTag}`;
          if (K.some(
            (ae) => ae.messageId === be && ae.turnTrace?.state === "working"
          ))
            p.set(be, {
              target: J,
              expiresAt: N + ho,
              maxWallClockAt: N + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), ne = !0;
          else {
            const ae = l.findConvergedCollaborationMessage(be, J.turnTag);
            ae && $.push(ae);
          }
        }
        ne && (l.setActivePendingMessageIds(new Set(Ce.current.keys())), Gs.current(500));
        for (const J of $)
          if (await ya(l, J, e, is), !f()) return;
      }
      M?.failedTargets?.length ? g = {
        error: M.error || M.messageZh,
        errorCode: M.errorCode,
        recoverableActions: M.recoverableActions,
        botIds: M.failedTargets.map(({ botId: N }) => N)
      } : !M?.ok || !M.messageId ? g = {
        error: M?.error ?? M?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: M?.errorCode,
        recoverableActions: M?.recoverableActions
      } : M.dispatchedTargets?.length || (g = { messageId: M.messageId });
    } catch (S) {
      g = { error: S instanceof Error ? S.message : String(S), botIds: a.explicitMentions };
    }
    if (g && f()) {
      const S = g;
      Gn((T) => ({ ...T, [t]: S }));
    }
  }, pc = async () => {
    nt.current += 1;
    const t = nt.current;
    for (const [a] of Ce.current)
      l.updateCollaborationMessageTurnState(a, "interrupted", {
        recordHistory: !1
      });
    if (Ce.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Hs(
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
        ...No?.activeChainId ? { rootUserMessageId: No.activeChainId } : {}
      }).catch(() => {
      });
      a?.relayStatus && nt.current === t && l.isCurrentChatSession(w.id, O.projectChatEpoch) && Hs(a.relayStatus);
    }
    X("已停止团队协作，后续接力已取消。");
  }, Ai = y.useRef(/* @__PURE__ */ new Set()), wi = w.name && w.name.trim() && w.name.trim() !== "未命名工程" ? w.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ns = async (t) => {
    ue(null);
    const a = Rn(t.content);
    if (a === "/handoff-orca") {
      await nn();
      return;
    }
    if (_i(t.content)) {
      ue(Bi);
      return;
    }
    const p = `${w.id}:${O.projectChatEpoch}`, f = w.tracks.every((B) => B.clips.length === 0), g = en.messages.length > 0;
    let S = t.content;
    if (!fo(a) && f && !g && !Ai.current.has(p) && (Ai.current.add(p), e?.manageAestheticSim))
      try {
        const B = await e.manageAestheticSim({
          action: "query",
          scopeTag: wi,
          limit: 5
        });
        if (!l.isCurrentChatSession(w.id, O.projectChatEpoch))
          return;
        if (B.ok && B.rules.length > 0) {
          const M = Uu(B.rules);
          M && !S.includes("[OVS-Aesthetic-SIM]") && (S = `${M}

${S}`);
        }
      } catch {
      }
    if (!fo(a) && Te.length > 0) {
      const B = `msg_u_${crypto.randomUUID()}`;
      l.appendCollaborationMessages([{
        messageId: B,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: t.content.trim() || "（已附加素材文件）",
        attachments: t.attachments ? [...t.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: s,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], Ie, !1), await Ps(B, { ...t, content: S });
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
      ue(T.messageZh);
      return;
    }
    fo(a) && X(T.summaryZh), T.linkedPatchId && ft(T.linkedPatchId);
  }, an = () => {
    if (!e?.probeOrcaHost) {
      $t(Tn);
      return;
    }
    Rt(!0), e.probeOrcaHost().then((t) => {
      $t(t), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: t.runtimeReachable
      });
    }).finally(() => {
      Rt(!1);
    });
  }, Ei = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && an();
    });
  }, rn = async () => {
    const t = W ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Ce.current.keys()));
      const a = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        a,
        t
      );
      if (p.ok && p.filePath) {
        const f = p.filePath !== Pe.current, g = f ? ++V.current : V.current;
        return f && (Q(null), oe(!1)), Pe.current = p.filePath, Mt(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Lt(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((S) => {
          g !== V.current || Pe.current !== p.filePath || l.setGitHubBinding(S);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return t;
  }, hc = async () => {
    es(!0), De(null);
    try {
      const t = await rn();
      if (!t)
        return De(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const a = t.split(/[/\\]/).pop() ?? t;
      return De(
        `已保存到独立工程目录（${a}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return De(ps(t)), null;
    } finally {
      es(!1);
    }
  }, cn = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const a = ++V.current;
      Oe(!1), We(void 0), Q(null), oe(!1), De(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), Pe.current = t.filePath, Mt(t.filePath), Lt(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((p) => {
        a !== V.current || Pe.current !== t.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, mc = () => {
    e?.listLocalProjects && (L(!0), e.listLocalProjects().then((t) => Os(t)).catch(() => {
    }).finally(() => L(!1)));
  }, fc = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((a) => {
      if (!a) return;
      const p = ++V.current;
      Oe(!1), We(void 0), Je(!1), Q(null), oe(!1), De(null), l.applyExternalProjectDocument(a.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: a.filePath, liveSyncPhase: "watching" }), Pe.current = a.filePath, Mt(a.filePath), Lt(`已打开：${a.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(a.filePath).then((f) => {
        p !== V.current || Pe.current !== a.filePath || l.setGitHubBinding(f);
      }).catch(() => {
      });
    });
  }, ji = () => {
    e?.newProject && e.newProject().then((t) => {
      V.current += 1, Oe(!1), We(void 0), at({ scopeKey: ve.current, urls: {} }), Je(!1), X(null), ue(null), Q(null), oe(!1), De(null), Pe.current = t.orcaConnection?.boundProjectPath ?? null, Mt(t.orcaConnection?.boundProjectPath ?? null), Lt("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      Lt(t instanceof Error ? t.message : String(t));
    });
  }, gc = () => {
    !e?.importProjectAsTimelineDialog || tt || (ut(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Oe(!1), We(void 0), l.importProjectAsTimeline(t.project) && X(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      ue(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      ut(!1);
    }));
  }, Oi = () => {
    const t = l.getSnapshot().project, a = Bs(t), p = kt(t);
    return a.find((f) => f.id === p)?.name ?? "主时间轴";
  }, is = async () => {
    if (!Ae || !e?.createGitCheckpoint) return;
    const t = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const a = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(a, t, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${Oi()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), je && Ts();
      } catch {
      }
  }, Ts = (t) => {
    const a = ++V.current, p = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, f = p && !e?.isAutomaticLiveProjectPath?.(p) ? p : null, g = () => {
      const S = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return a === V.current && S === f;
    };
    if (f && e?.inspectGitHubBinding && e.inspectGitHubBinding(
      f,
      t?.fetchRemote ? { fetchRemote: !0 } : void 0
    ).then((S) => {
      if (!g()) return;
      const T = l.getSnapshot().project.githubBinding;
      if (!t?.fetchRemote && T?.status === "error" && S.status !== "auth_required") {
        l.setGitHubBinding({
          ...S,
          status: "error",
          ...T.lastCommitSummary !== void 0 && !S.lastCommitSummary ? { lastCommitSummary: T.lastCommitSummary } : {},
          ...T.pendingChangeSummary !== void 0 ? { pendingChangeSummary: T.pendingChangeSummary } : {},
          ...T.authGuidanceText !== void 0 && !S.authGuidanceText ? { authGuidanceText: T.authGuidanceText } : {}
        });
        return;
      }
      l.setGitHubBinding(S);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const S = ++le.current;
      se(!0), e.listGitHubAccountRepos().then((T) => {
        S === le.current && Z(T);
      }).catch((T) => {
        if (S !== le.current) return;
        const B = T instanceof Error ? T.message : String(T ?? ""), M = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(B);
        Z({
          ok: !1,
          status: M ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: M ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        S === le.current && se(!1);
      });
    }
    f && e?.listGitVersionHistory ? (oe(!0), e.listGitVersionHistory({ projectFilePath: f, limit: 20 }).then((S) => {
      g() && Q(S);
    }).catch(() => {
    }).finally(() => {
      a === V.current && oe(!1);
    })) : oe(!1);
  }, yc = (t) => {
    const a = Pe.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = a && !e?.isAutomaticLiveProjectPath?.(a) ? a : null;
    !p || !e?.rollbackGitVersion || (es(!0), De(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: t }).then((f) => {
      f.ok && f.restoredProject ? (Oe(!1), We(void 0), l.applyExternalProjectDocument(f.restoredProject), f.binding && l.setGitHubBinding(f.binding), De(f.message), Ts()) : (f.binding && l.setGitHubBinding(f.binding), De(ps(f.message, f.code)));
    }).catch((f) => {
      De(ps(f));
    }).finally(() => {
      es(!1);
    }));
  }, ln = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Ce.current.keys()));
    const a = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(a, W, t).then((p) => {
      if (p.ok && p.filePath) {
        const f = Pe.current ?? W, g = p.filePath !== f;
        g && (V.current += 1, Pe.current = p.filePath, Q(null), oe(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), Mt(p.filePath), Lt(`已保存：${p.filePath.split(/[/\\]/).pop()}`), g && Ts();
      }
    });
  }, vc = (t) => {
    mi(!0), ue(null), l.runFourBotDemoPipeline({ templateId: t }).then((a) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), f = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Xe["director-bot"].displayNameZh,
        content: a.messageZh,
        mentions: [],
        routedToBotIds: [...a.activeBotRoles],
        sourceCarrier: s,
        ...a.patchIds[0] ? { linkedProposalId: a.patchIds[0] } : {},
        createdAtIso: p
      };
      l.appendCollaborationMessages([f], Ie), X(
        `${a.messageZh}（耗时 ${(a.elapsedMs / 1e3).toFixed(2)}s）`
      ), a.patchIds[0] && ft(a.patchIds[0]);
    }).finally(() => {
      mi(!1);
    });
  }, bc = (t, a) => {
    es(!0), De(null), ch({
      action: t,
      options: a,
      store: l,
      hostAdapter: e,
      boundProjectPath: W,
      bindProject: rn,
      onPausePlayback: () => {
        Oe(!1), We(void 0);
      }
    }).then((p) => {
      De(p.statusMessage), p.ok && Ts();
    }).catch((p) => {
      De(ps(p));
    }).finally(() => {
      es(!1);
    });
  }, Ni = (t) => {
    ue(null), is().then(() => {
      const a = l.acceptBotPatch(t);
      if (!a.ok) {
        ue(a.error ?? "采纳提案失败");
        return;
      }
      Nt === t && ft(null), X("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, Ms = async (t, a, p) => {
    if (!pt.current.has(t.decisionId)) {
      if (ue(null), t.providerBudgetRequest) {
        const f = t.providerBudgetRequest;
        if (a.actionType === "cancel") {
          const g = e?.rejectUniversalProviderBudget;
          pt.current.add(t.decisionId), Ds(new Set(pt.current));
          try {
            g && await Promise.resolve(g({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            pt.current.delete(t.decisionId), Ds(new Set(pt.current)), l.removePendingNeedsMeCard(t.decisionId), X(
              G === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (a.actionType === "approve_plan" || a.actionType === "raise_cap") {
          const g = a.payload?.maxBudgetCeilingUsd, S = typeof g == "number" && Number.isFinite(g) && g > 0 ? g : f.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ue(
              G === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          pt.current.add(t.decisionId), Ds(new Set(pt.current));
          try {
            const T = await e.approveUniversalProviderBudget({
              projectId: f.projectId,
              providerId: f.providerId,
              modelId: f.modelId,
              inputSha256: f.inputSha256,
              maxBudgetCeilingUsd: S,
              decisionId: t.decisionId
            });
            if (!T.ok) {
              ue(T.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), X(
              G === "zh-CN" ? `已授权 ${f.modelId} 单次上限 $${T.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${f.modelId} up to $${T.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const B = Te.find((N) => N.botId === $e) ?? Te[0], M = Fs && B ? `@${B.displayName} ` : "";
            ns({
              content: `${M}已批准 ${f.modelId} 单次预算上限 $${T.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${T.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (T) {
            ue(
              T instanceof Error ? T.message : G === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            pt.current.delete(t.decisionId), Ds(new Set(pt.current));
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
        g.ok ? (Dt(null), X(
          `已采纳冲突方案（${g.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ue(g.messageZh);
        return;
      }
      if (a.actionType === "approve_plan" || a.actionType === "downgrade_local" || a.actionType === "raise_cap" || a.actionType === "cancel") {
        const f = typeof a.payload?.timelineProposalId == "string" ? a.payload.timelineProposalId : null;
        if (f) {
          if (a.actionType === "cancel")
            l.rejectTimelineEditProposal(f), X("已取消本次时间线提案，原镜头保持不变。");
          else if (a.actionType === "approve_plan") {
            await is();
            const S = l.applyTimelineEditProposal(f, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            S.ok ? X("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ue(S.messageZh);
          } else {
            await is();
            const S = l.applyTimelineEditProposal(f, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            S.ok ? X("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ue(S.messageZh);
          }
          return;
        }
        const g = l.getSnapshot().activeExecutionPlan;
        if (g && (!t.planId || g.planId === t.planId)) {
          const S = typeof a.payload?.runCostCapUsd == "number" ? a.payload.runCostCapUsd : void 0, T = l.approveExecutionPlan({
            plan: g,
            action: a.actionType,
            ...p ? { stepOverrides: p } : {},
            ...S !== void 0 ? { raisedRunCostCapUsd: S } : {}
          });
          if (!T.ok) {
            ue(T.messageZh);
            return;
          }
          if (T.cancelled) {
            X(T.messageZh);
            return;
          }
          qr();
          return;
        }
        if (a.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), X("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), X("已按你的选择处理待决策项。");
      }
    }
  }, Di = (t, a) => {
    const p = a.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const g = t.options.find((S) => S.actionType === "downgrade_local");
      if (g) {
        Ms(t, g);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const g = t.options.find((S) => S.actionType === "cancel");
      if (g) {
        Ms(t, g);
        return;
      }
    }
    const f = t.options.find((g) => g.recommended) ?? t.options[0];
    f && (Ms(t, f), X(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, $i = (t) => {
    const a = l.rollbackConflictResolution({
      auditId: t,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!a.ok) {
      ue(a.messageZh);
      return;
    }
    ue(null), X(
      `已一键撤销合并（耗时 ${a.elapsedMs}ms），原有时间线与 ${a.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Ic = async (t, a) => {
    let p = a?.overlayAssets;
    if (t === "local-render" && !p && e?.captureOverlayAssets) {
      const g = l.getSnapshot().project, S = l.exportProvider.createDefaultLocalRenderSpec(g, a?.localRender);
      p = await e.captureOverlayAssets(g, S, {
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
  }, Sc = y.useCallback((t) => l.renameProject(t), [l]), kc = y.useCallback(() => {
    ze(!1), Vt(!1), ke(!1), Ee((t) => !t);
  }, []), Cc = y.useCallback(() => {
    ze(!1), Vt(!1), ke(!1), Be((t) => !t);
  }, []), Pc = q(() => {
    Ee(!1), Be(!1), ze(!1), Vt(!1), ke((t) => {
      const a = !t;
      return a && mc(), a;
    });
  }), Li = y.useCallback(() => Je((t) => !t), []), Tc = y.useCallback(() => {
    ze(!1), ke(!1), Vt((t) => !t);
  }, []), Mc = y.useCallback(() => {
    ri("otio"), $o(!0);
  }, []), Rc = y.useCallback(
    () => pe((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), xc = y.useCallback(() => {
    Ee(!1), Be(!1), Vt(!1), ke(!1), ze((t) => !t);
  }, []), _c = y.useCallback((t) => l.canUndoChatActions(t), [l]), Bc = y.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), Ac = q((t) => {
    is().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), wc = q((t, a, p) => {
    l.confirmChatMedia(
      t,
      a,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Ec = q((t, a) => {
    l.confirmAllChatMedia(
      t,
      a,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), jc = y.useCallback((t) => {
    dr(t), qt(null), Qt(null);
  }, []), Oc = q((t) => {
    Eo(t), qt(null), Qt(null), ss && Jt(!0);
  }), Nc = q((t, a) => {
    qt(t), a && Qt(a), ss && Jt(!0);
  }), Dc = q((t) => {
    Qt(t), ss && Jt(!0);
  }), no = y.useRef(0), Ui = q((t) => {
    if (!t || !e?.listMemberSessions) return;
    const a = ++no.current;
    Wn(!0), e.listMemberSessions({ environmentId: Re, memberId: t }).then((p) => {
      jo((f) => ({ ...f, [t]: p })), no.current === a && vs(p);
    }).catch(() => {
      no.current === a && vs([]);
    }).finally(() => {
      no.current === a && Wn(!1);
    });
  }), $c = q((t) => {
    Zn(t);
    const a = Vn[t];
    vs(a ?? []);
  }), Lc = q(
    async (t) => e?.readMemberSessionHistory ? await e.readMemberSessionHistory({
      environmentId: Re,
      memberId: t.memberId,
      sessionId: t.sessionId,
      limit: t.limit ?? 60
    }) : {
      ok: !1,
      environmentId: Re,
      memberId: t.memberId,
      sessionId: t.sessionId,
      messages: [],
      error: "当前宿主暂不支持读取成员历史会话。"
    }
  ), Uc = q(() => {
    const t = qe ?? $e ?? Te[0]?.botId;
    t && (Zn(t), Ui(t));
  }), Fc = q((t) => {
    qe && Us((a) => ({
      ...a,
      [qe]: t
    })), Jt(!1);
  }), Hc = q(() => {
    const t = qe;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Re,
      memberId: t,
      ...mt ? { agentId: mt } : {},
      ...jt ? { modelId: jt } : {},
      ...ys ? { effort: ys } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((a) => {
      a.ok ? (Us((p) => ({
        ...p,
        [t]: a.session.sessionId
      })), vs((p) => [a.session, ...p]), jo((p) => ({
        ...p,
        [t]: [a.session, ...p[t] ?? []]
      })), Jt(!1), X(`已为成员开启新对话：${a.session.title}`)) : ue(a.error);
    });
  }), Gc = q((t, a) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Re,
      sessionId: t,
      title: a
    }).then((p) => {
      p.ok && (vs(
        (f) => f.map((g) => g.sessionId === t ? { ...g, title: p.title } : g)
      ), qe && jo((f) => ({
        ...f,
        [qe]: (f[qe] ?? []).map(
          (g) => g.sessionId === t ? { ...g, title: p.title } : g
        )
      })));
    });
  }), Kc = y.useCallback((t) => vr(t), []), zc = q((t) => {
    ns({ ...t, deliveryMode: "steer_now" });
  }), Vc = q(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const a = await e.resolveRuntimeApproval(t);
    return X(a.messageZh), a;
  }), Zc = q((t, a) => {
    const p = _o[t.messageId], f = p && "error" in p ? p.botIds : void 0;
    if (a.kind === "cold_launch")
      Us((g) => {
        const S = { ...g };
        for (const T of f ?? (tn ? [tn] : []))
          delete S[T];
        return S;
      }), Ps(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f,
        rotateOnModelChange: !0
      });
    else if (a.kind === "switch_fallback_model") {
      const g = wo.find((T) => T.modelId !== jt) ?? wo[0], S = Bo.find((T) => T.agentId !== mt) ?? Bo[0];
      g && qt(g.modelId), S && Eo(S.agentId), Ps(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f,
        agentId: a.agentId ?? S?.agentId,
        modelId: a.modelId ?? g?.modelId,
        rotateOnModelChange: !0
      });
    } else
      Ps(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f
      });
  }), Wc = q((t, a) => {
    Qn(t ?? $e ?? null), qn(a ?? "soul"), Oo(!0);
  }), qc = q(xi), Qc = y.useCallback(() => bo(!0), []), Jc = q(() => on("import-group")), Xc = q(() => on("create-template")), Yc = q(nn), el = y.useCallback(
    (t) => !!Ce.current.get(t)?.blocked,
    []
  ), tl = q((t) => {
    const a = Ce.current.get(t);
    if (!a?.blocked) return;
    a.blocked = !1, a.failures = 0;
    const p = Date.now();
    a.expiresAt = p + ho, a.maxWallClockAt = Math.max(a.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: a.interimText ?? `正在重新获取「${a.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Gs.current(0);
  }), sl = q((t) => {
    const a = _o[t.messageId];
    a && "error" in a && Ps(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: a.botIds
    });
  }), ol = q(ns), nl = y.useCallback((t) => {
    const a = Ce.current.delete(t);
    l.setActivePendingMessageIds(new Set(Ce.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), X(
      a ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), il = y.useCallback((t) => {
    Cr((a) => [...a, t]), X(`已加入追问队列：${t}`);
  }, []), al = q(vc), rl = q((t) => {
    ns({ content: t });
  }), cl = q(
    async ({ videoPath: t, contactSheetPngPath: a }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...a ? { outputPngPath: a } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), ll = q(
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
  ), dl = y.useCallback(() => {
    ri("local-render"), $o(!0);
  }, []), ul = q(
    (t) => {
      const a = t.timecode ?? t.timecodeRange;
      ns({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${a}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), pl = q(Ni), hl = y.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), ml = q((t) => {
    l.rejectBotPatch(t), Nt === t && ft(null);
  }), fl = q((t) => {
    Dt(null), it && Nt === t ? Je(!1) : (ft(t), Je(!0));
  }), gl = y.useCallback((t, a) => {
    l.promoteTake(t, a);
  }, [l]), yl = q((t) => {
    l.setExecutionPermissionMode(t, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), X({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[t]);
  }), vl = q((t, a) => {
    const p = w.budgetGuard?.cycleCostCapUsd ?? 20, f = Math.max(p, a);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: a,
      cycleCostCapUsd: f
    }), X(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${a.toFixed(2)} / 周期上限 $${f.toFixed(2)}。`
    );
  }), bl = y.useCallback(() => {
    ue(null);
    const t = l.runDemoCostApprovalScenario();
    X(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), Il = y.useCallback(() => {
    ue(null);
    const t = l.runDemoMultiBotConflictScenario();
    X(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), Sl = y.useCallback(() => {
    ue(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && X(t.messageZh);
    });
  }, [l]), kl = q(Ms), Cl = q(Di), Pl = q((t, a) => {
    it && bs?.candidateId === t ? (Je(!1), Dt(null)) : (ft(null), Dt({ candidateId: t, patch: a }), Je(!0));
  }), Tl = y.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), Ml = q($i), Rl = y.useCallback(() => zs(!0), []), xl = q(() => {
    pc();
  }), _l = y.useCallback(() => {
    ue(null);
    const t = l.previewShotModelRouting(!0);
    wr(t);
    const a = t.filter(
      (f) => f.chosenChannel === "local_motion_graphic_ae"
    ).length, p = t.reduce(
      (f, g) => f + g.estimatedCostUsd,
      0
    );
    X(
      `智能选模完成：${a} 个镜头使用本地动效 $0.00，${t.length - a} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${t.some((f) => f.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), Bl = q((t) => {
    Jo(t);
  }), Fi = q(cn), Al = y.useCallback(() => {
    E.restoreExpandedZone(), we(!0), D((t) => t + 1);
  }, [E.restoreExpandedZone]), wl = y.useCallback(() => Oe((t) => !t), []), Hi = y.useCallback(() => l.undo(), [l]), Gi = y.useCallback(() => l.redo(), [l]), El = y.useCallback(() => {
    jr((t) => {
      const a = !t;
      return a && l.flushBotChoreography(), a;
    });
  }, [l]), jl = y.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), Ol = q(() => {
    Jo();
  }), Nl = y.useCallback((t) => l.selectClip(t), [l]), Dl = y.useCallback((t) => l.scrubPlayhead(t), [l]), $l = y.useCallback((t) => l.splitClipAtPlayhead(t), [l]), Ll = y.useCallback((t, a) => l.splitClipAtFrame(t, a), [l]), Ul = y.useCallback(
    (t, a, p) => l.moveClip(t, a, p),
    [l]
  ), Fl = y.useCallback(
    (t, a, p) => l.trimClip(t, a, p),
    [l]
  ), Hl = y.useCallback((t) => l.rippleDeleteClip(t), [l]), Gl = y.useCallback((t) => l.closeTrackGaps(t), [l]), Kl = y.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), zl = y.useCallback(async () => {
    if (Ue) return;
    const t = l.getSnapshot().project, a = t.tracks.flatMap((p) => p.clips).find((p) => p.id === t.selectedClipId) ?? t.tracks.filter((p) => p.kind === "audio" || p.kind === "video").flatMap((p) => p.clips).find((p) => p.enabled && p.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(p.mediaRef.uri));
    if (a) {
      if (!e?.cutDeadAir) {
        for (const p of t.tracks)
          (p.kind === "audio" || p.kind === "video") && l.closeTrackGaps(p.id);
        X("已闭合时间轴空隙（1.0x 原速）。");
        return;
      }
      Et(!0);
      try {
        const p = await e.cutDeadAir({
          projectPath: W,
          timelineId: t.activeTimelineId,
          clipId: a.id,
          attachWordCaptions: !1
        });
        p.ok && p.updatedProject && l.applyWave4Project(p.updatedProject, "去气口/字幕剪辑"), X(
          p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成 1.0x 去气口剪辑。" : "去气口剪辑未执行。")
        );
      } finally {
        Et(!1);
      }
    }
  }, [W, Ue, e, l]), Vl = y.useCallback(() => {
    Uo(null), Yn(!0);
  }, []), Zl = y.useCallback(() => {
    ei(!1);
  }, []), Wl = y.useCallback(() => {
    ti(!0);
  }, []), ql = y.useCallback(() => {
    ti(!1);
  }, []), Ki = y.useCallback(() => {
    xr((t) => !t);
  }, []), Ql = y.useCallback(
    async (t) => {
      if (!Lo) {
        if (!e?.surgicalEditShot) {
          Uo("当前桌面/离线适配器未绑定本地 FFmpeg IPC，请在桌面端运行局部改片。");
          return;
        }
        ni(!0);
        try {
          const a = l.getSnapshot().project, p = await e.surgicalEditShot({
            projectPath: W,
            timelineId: a.activeTimelineId,
            clipId: t.clipId,
            timestampSec: t.timestampSec,
            mode: t.mode,
            prompt: t.prompt,
            provider: t.provider,
            ...t.lightingPreset ? { lightingPreset: t.lightingPreset } : {},
            ...t.cameraMotionPreset ? { cameraMotionPreset: t.cameraMotionPreset } : {},
            ...t.regionBox ? { regionBox: t.regionBox } : {}
          });
          p.ok && p.updatedProject && (l.applyWave4Project(p.updatedProject, `局部改片 (${t.mode})`), as.current(!0));
          const f = p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成局部改片。" : "局部改片未执行。");
          Uo(f), X(f);
        } finally {
          ni(!1);
        }
      }
    },
    [Lo, W, e, l]
  ), Jl = y.useCallback(async () => {
    if (Fo) return;
    const t = l.getSnapshot().project;
    if (!e?.reframeTimeline) {
      l.createTimeline({ name: `${t.name} · 9:16`, settings: { width: 1080, height: 1920 }, switchTo: !1 }), l.createTimeline({ name: `${t.name} · 1:1`, settings: { width: 1080, height: 1080 }, switchTo: !1 }), X("已无损创建 9:16 / 1:1 多画幅时间轴。");
      return;
    }
    ii(!0);
    try {
      const a = await e.reframeTimeline({
        projectPath: W,
        sourceTimelineId: t.activeTimelineId,
        targetAspectRatios: ["9:16", "1:1"],
        trackingMode: "subject_center",
        renderReframedMedia: !1
      });
      a.ok && a.updatedProject && l.applyWave4Project(a.updatedProject, "多画幅时间轴重构"), X(
        a.summaryZh ?? a.messageZh ?? (a.ok ? "已完成 9:16 / 1:1 多画幅重构。" : "多画幅重构未执行。")
      );
    } finally {
      ii(!1);
    }
  }, [W, e, Fo, l]), Xl = y.useCallback(async () => {
    if (Ho) return;
    const t = l.getSnapshot().project;
    if (!e?.scoreTimelineSfx) {
      X("当前适配器未绑定本地 FFmpeg SFX 合成。");
      return;
    }
    ai(!0);
    try {
      const a = await e.scoreTimelineSfx({
        projectPath: W,
        timelineId: t.activeTimelineId,
        includeTransitions: !0,
        includeHardCuts: !0,
        includeMotionPeaks: !0,
        generateBgmBed: !1,
        duckingDb: -8,
        style: "cinematic_obsidian"
      });
      a.ok && a.updatedProject && (l.applyWave4Project(a.updatedProject, "帧对齐卡点配效"), as.current(!0)), X(
        a.summaryZh ?? a.messageZh ?? (a.ok ? "已完成帧对齐卡点配效。" : "卡点配效未执行。")
      );
    } finally {
      ai(!1);
    }
  }, [W, e, Ho, l]), Yl = y.useCallback(
    (t, a, p, f) => {
      l.updateClipInspectParam(t, a, p), e?.patchMotionElement && f && e.patchMotionElement({
        projectPath: W,
        sourceFilePath: f,
        clipId: t,
        targetId: a,
        operation: "set-const",
        payload: { value: p }
      });
    },
    [W, e, l]
  ), ed = y.useCallback((t) => l.toggleTrackSolo(t), [l]), td = y.useCallback((t) => l.toggleTrackMute(t), [l]), sd = y.useCallback((t) => l.toggleTrackLock(t), [l]), od = y.useCallback(() => {
    l.addVideoTrack();
  }, [l]), nd = y.useCallback(() => {
    l.addAudioTrack();
  }, [l]), id = y.useCallback(
    (t, a) => {
      l.insertMediaClip(t, a);
    },
    [l]
  ), ad = y.useCallback(
    (t, a, p) => {
      l.upsertSubtitleCue(t, a, p);
    },
    [l]
  ), rd = y.useCallback(() => l.beginHumanTimelineTransaction(), [l]), cd = y.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), ld = y.useMemo(() => {
    const t = (w.assetReferences ?? []).map((f) => `${f.id}:${f.name}:${f.referenceUris.join(",")}`).join("|"), a = Bs(w), p = a.map((f) => {
      const S = (f.id === (w.activeTimelineId ?? a[0]?.id) ? w.tracks : f.tracks).map((T) => `${T.id}:${T.clips.map((B) => `${B.id}@${B.mediaRef.uri}`).join(",")}`).join(";");
      return `${f.id}:${f.name}:${S}`;
    }).join("||");
    return `${w.revision}\0${t}\0${p}`;
  }, [w.revision, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId]), dd = y.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const a of w.assetReferences ?? [])
      for (const p of a.referenceUris)
        t.add(p);
    return t;
  }, [w.assetReferences]), dn = y.useCallback(() => {
    if (!e?.listProjectResources) return;
    const t = ve.current, a = l.getSnapshot().project.id, p = ++Vo.current;
    Ws((f) => ({
      scopeKey: t,
      items: f.scopeKey === t ? f.items : Ge,
      truncated: f.scopeKey === t ? f.truncated : !1,
      loading: !0,
      error: null
    })), e.listProjectResources({ projectId: a }).then((f) => {
      p !== Vo.current || ve.current !== t || l.getSnapshot().project.id !== a || f.projectId !== a || Ws({
        scopeKey: t,
        items: f.items,
        truncated: f.truncated,
        loading: !1,
        error: null
      });
    }).catch((f) => {
      p !== Vo.current || ve.current !== t || Ws((g) => ({
        scopeKey: t,
        items: g.scopeKey === t ? g.items : Ge,
        truncated: !1,
        loading: !1,
        error: f instanceof Error ? f.message : String(f)
      }));
    });
  }, [e, l]), xt = y.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (Tt.current && (clearTimeout(Tt.current), Tt.current = null), t) {
          dn();
          return;
        }
        Tt.current = setTimeout(() => {
          Tt.current = null, dn();
        }, 120);
      }
    },
    [e, dn]
  ), as = y.useRef(xt);
  as.current = xt, y.useEffect(() => () => {
    Tt.current && (clearTimeout(Tt.current), Tt.current = null);
  }, []);
  const zi = y.useRef(null);
  y.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = zi.current !== Me;
    if (zi.current = Me, t) {
      Ws(
        (a) => a.scopeKey === Me ? a : {
          scopeKey: Me,
          items: Ge,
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
    ld,
    xt
  ]);
  const ud = y.useMemo(() => {
    if (e?.listProjectResources) return Ge;
    const t = /* @__PURE__ */ new Map(), a = Bs(w), p = w.activeTimelineId ?? a[0]?.id, f = (g) => {
      const S = Ss[g];
      return typeof S == "string" && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(S) ? S : null;
    };
    for (const g of w.assetReferences ?? []) {
      const S = g.referenceUris[0] ?? `ovs://asset/${g.id}`, T = g.kind === "3d_model" || g.kind === "3d", B = g.kind === "audio";
      t.set(S, {
        id: `res_${g.id}`,
        filePath: S,
        uri: S,
        name: g.name,
        mediaKind: T ? "3d" : B ? "audio" : "image",
        category: T ? "3d_motion" : "reference",
        isRenderOutput: !1,
        isReferenceAsset: !0,
        canReveal: !1,
        assetReferenceId: g.id,
        assetReferenceKind: g.kind,
        ...g.brandHexColors ? { brandHexColors: g.brandHexColors } : {},
        sourceTag: "reference_asset",
        playbackUrl: f(S),
        modifiedAtMs: Date.parse(w.updatedAt) || 0,
        usedInTimelineIds: [],
        usedInTimelineNames: []
      });
    }
    for (const g of a) {
      const S = g.id === p ? w.tracks : g.tracks;
      for (const T of S)
        for (const B of T.clips) {
          if (B.mediaRef.kind === "missing") continue;
          const M = B.mediaRef.uri, N = t.get(M);
          if (N) {
            N.usedInTimelineIds.includes(g.id) || t.set(M, {
              ...N,
              usedInTimelineIds: [...N.usedInTimelineIds, g.id],
              usedInTimelineNames: [...N.usedInTimelineNames, g.name]
            });
            continue;
          }
          const K = B.mediaRef.kind === "audio" ? "audio" : B.mediaRef.kind === "image" ? "image" : "video";
          t.set(M, {
            id: `res_${M}`,
            filePath: M,
            uri: M,
            name: B.name,
            mediaKind: K,
            category: K,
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
  }, [e, w.assetReferences, w.timelines, w.tracks, w.activeTimelineId, w.updatedAt, Ss]), pd = e?.listProjectResources ? Is.scopeKey === Me ? Is.items : Ge : ud, hd = y.useCallback(
    () => zo((t) => !t),
    []
  ), md = y.useCallback(
    () => zo(!1),
    []
  ), fd = y.useCallback(() => {
    xt(!0);
  }, [xt]), gd = q(() => {
    Jo().then(() => {
      xt(!0);
    });
  }), yd = y.useCallback(
    (t) => {
      const a = t.mediaKind === "audio" ? "audio" : t.mediaKind === "image" ? "image" : "video", p = t.filePath || t.uri;
      if (!p) return !1;
      const f = t.mimeType ?? (a === "audio" ? "audio/wav" : a === "image" ? "image/png" : "video/mp4"), g = t.durationSec && t.durationSec > 0 ? t.durationSec : a === "image" ? 5 : 4, S = a !== "audio" && (t.sourceTag === "blender" || t.sourceTag === "hyperframes" || t.category === "3d_motion"), T = a === "audio" && t.sourceTag === "voiceover";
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
        const M = l.getSnapshot().project, N = M.selectedClipId;
        if (N && (S || T)) {
          const K = M.settings.fps, $ = T ? "audio" : "video", J = M.tracks.filter(
            (he) => he.kind === $
          )[1] ?? (T ? l.addAudioTrack() : l.addVideoTrack()), be = J.clips.reduce(
            (he, ae) => Math.max(
              he,
              ae.timelineStart.value + ae.sourceRange.duration.value
            ),
            0
          );
          l.moveClip(
            N,
            J.id,
            ce(be, K)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && qs([[p, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, qs]
  ), vd = y.useCallback(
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
      ]), S = t.assetReferenceKind && g.has(t.assetReferenceKind) ? t.assetReferenceKind : t.mediaKind === "audio" ? "audio" : t.mediaKind === "3d" || t.sourceTag === "blender" ? "3d_model" : p.includes("characters/") ? "character" : p.includes("products/") ? "product_sku" : "scene";
      let T = 2166136261;
      for (let M = 0; M < p.length; M += 1)
        T ^= p.charCodeAt(M), T = Math.imul(T, 16777619);
      const B = `asset_ref_${(T >>> 0).toString(16).padStart(8, "0")}`;
      return l.upsertAssetReference(
        {
          id: B,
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
  ), bd = y.useCallback(
    async (t) => {
      !e?.revealProjectResource || !t.filePath || await e.revealProjectResource(t.filePath);
    },
    [e]
  );
  return /* @__PURE__ */ me.jsxs(
    "div",
    {
      ref: Y,
      className: `workbench-root aio-workbench-root ${U.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: E.layoutStyle,
      "data-theme": ye,
      "data-locale": G,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String(U.embedBotChat),
      "data-resizing": String(E.isResizing),
      "data-expanded-zone": E.expandedZone,
      "data-pro-inspector-open": String(re),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ me.jsx(
          Tp,
          {
            projectName: w.name,
            locale: G,
            carrierMode: s,
            linkedGroupLabel: Un ?? (Te.length > 0 ? `Orca 协作群 · ${Te.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: tc?.displayName ?? null,
            splitCompareOpen: it,
            pluginProposalsOpen: Ns,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: Ne,
            activeBotCount: ec,
            pendingProposalCount: ks.length,
            pendingNeedsMeCount: Ut.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: ee,
            githubPopoverOpen: je,
            systemPopoverOpen: Ye,
            projectMenuOpen: Ve,
            onRenameProject: Sc,
            onToggleProjectMenu: Pc,
            onToggleOrcaPopover: kc,
            onToggleGitHubPopover: Cc,
            onToggleSplitCompare: Li,
            onTogglePluginProposals: Tc,
            onOpenExportModal: Mc,
            onToggleLocale: Rc,
            onToggleSystemPopover: xc
          }
        ),
        !U.embedBotChat && /* @__PURE__ */ me.jsx(
          Tu,
          {
            open: Ns,
            locale: G,
            pendingPatches: ks,
            pendingNeedsMeCards: Ut,
            activeExecutionPlan: O.activeExecutionPlan,
            conflictSessions: Ii,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: Si,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: it ? Yo?.patchId ?? null : null,
            activeCompareCandidateId: it ? bs?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Ln,
            onClose: () => Vt(!1),
            onAcceptPatch: Ni,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), Nt === t && ft(null);
            },
            onToggleComparePatch: (t) => {
              Dt(null), it && Nt === t ? Je(!1) : (ft(t), Je(!0));
            },
            onSelectNeedsMeOption: Ms,
            onFreeformNeedsMeReply: Di,
            onToggleSplitCompareCandidate: (t, a) => {
              it && bs?.candidateId === t ? (Je(!1), Dt(null)) : (ft(null), Dt({ candidateId: t, patch: a }), Je(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: $i
          }
        ),
        /* @__PURE__ */ me.jsx(
          Mu,
          {
            open: ee,
            locale: G,
            projectName: w.name,
            orcaHostProbe: Ne,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: Fn,
            discoveredBots: Ie,
            boundProjectPath: W,
            probing: fi,
            onClose: () => Ee(!1),
            onRecheckHost: an,
            onOpenOrcaApp: nn,
            onImportTeam: () => {
              Ee(!1), on("import-group");
            },
            onBindAndWatchProject: rn,
            onCopyText: Ht
          }
        ),
        /* @__PURE__ */ me.jsx(
          Ru,
          {
            open: Ve,
            locale: G,
            boundProjectPath: W,
            projects: ms,
            loading: P,
            statusMessage: gi,
            onClose: () => ke(!1),
            onOpenNativeDialog: e?.openProjectFile ? cn : void 0,
            onNewProject: e?.newProject ? ji : void 0,
            onSaveProject: e?.saveProjectFile ? () => ln() : void 0,
            onOpenKnownProject: fc
          }
        ),
        /* @__PURE__ */ me.jsx(
          xu,
          {
            open: je,
            locale: G,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(W) ? null : W,
            projectId: w.id,
            projectName: w.name,
            activeTimelineName: Oi(),
            accountContext: z,
            accountLoading: te,
            versionHistory: ge,
            historyLoading: de,
            autoCheckpointEnabled: Ae,
            busy: zr,
            statusMessage: Vr,
            onClose: () => Be(!1),
            onBindProject: e?.bindAndWatchProjectFile ? hc : void 0,
            onRefreshContext: Ts,
            onCopyText: Ht,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: et,
            onRollbackVersion: yc,
            onRunAction: bc
          }
        ),
        /* @__PURE__ */ me.jsx(
          _u,
          {
            open: Ye,
            locale: G,
            revision: w.revision,
            invariantsValid: O.invariants.valid,
            boundProjectPath: W,
            diagnostics: Gr,
            statusNote: gi,
            onClose: () => ze(!1),
            onOpenProjectFile: e?.openProjectFile ? cn : void 0,
            onNewProject: e?.newProject ? ji : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => ln() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => ln(!0) : void 0,
            onOpenModelSettings: () => zs(!0)
          }
        ),
        /* @__PURE__ */ me.jsxs(
          "div",
          {
            className: `aio-main-stage ${U.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              U.embedBotChat && /* @__PURE__ */ me.jsx(
                Mp,
                {
                  canUndoChatActions: _c,
                  onUndoChatActions: Bc,
                  onAdoptChatActions: Ac,
                  onConfirmChatMedia: wc,
                  onConfirmAllChatMedia: Ec,
                  teamLiveStatus: O.teamLiveStatus,
                  locale: G,
                  demoBusy: Ur,
                  demoStatusMessage: Fr,
                  pendingPatches: ks,
                  takeProposals: Jr,
                  activeComparePatchId: it ? Yo?.patchId ?? null : null,
                  activeCompareCandidateId: it ? bs?.candidateId ?? null : null,
                  guardrailMessage: Hr,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger ?? Ge,
                  vaultRecords: Dr,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? qo : void 0,
                  activeExecutionPlan: O.activeExecutionPlan,
                  pendingNeedsMeCards: Ut,
                  conflictSessions: Ii,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: Si,
                  rolledBackAuditIds: Qr,
                  roomTitle: Un,
                  orcaGroupTitle: Fn,
                  roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ne?.runtimeReachable,
                  discoveredBots: Ie,
                  defaultResponderBotId: $e,
                  roomMessages: en.messages,
                  harnessManifest: ac,
                  continueInOrcaNote: ar,
                  orcaDispatchFeedback: _o,
                  projectName: w.name,
                  environments: cr,
                  activeEnvironmentId: Re,
                  onSelectEnvironment: jc,
                  installedEngines: Bo,
                  loadingEngines: ur,
                  engineModels: wo,
                  loadingModels: pr,
                  selectedAgentId: mt,
                  selectedModelId: jt,
                  selectedEffort: ys,
                  onSelectEngine: Oc,
                  onSelectModel: Nc,
                  onSelectEffort: Dc,
                  memberSessions: mr,
                  memberSessionsByBot: Vn,
                  inspectedSessionBotId: qe,
                  activeSessionId: ss,
                  loadingSessions: yr,
                  onOpenSessionsPopover: Uc,
                  onSelectSessionMember: $c,
                  onLoadMemberSessions: Ui,
                  onReadMemberSessionHistory: e?.readMemberSessionHistory ? Lc : void 0,
                  onSelectSession: Fc,
                  onCreateNewSession: Hc,
                  onRenameSession: Gc,
                  mentionOnlyMode: Fs,
                  onToggleMentionOnlyMode: Kc,
                  onSteerNowMessage: zc,
                  onResolveRuntimeApproval: Vc,
                  onRecoverFailedMessage: Zc,
                  onOpenRoleSoulEditor: Wc,
                  queuedFollowUps: kr,
                  nativeFollowUp: Te.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: qc,
                  onOpenManageBotsDrawer: Qc,
                  onOpenImportOrcaGroupWizard: Jc,
                  onOpenCreateTeamTemplateWizard: Xc,
                  onContinueInOrca: Yc,
                  canRetryOrcaReply: el,
                  onRetryOrcaReply: tl,
                  onRetryOrcaDispatch: sl,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: ol,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Ln,
                  onUpsertNeedsMeCard: Ja,
                  onDismissNeedsMeCard: Xa,
                  onInterruptTurn: nl,
                  onQueueFollowUp: il,
                  onRunFourBotDemo: al,
                  onSendInstruction: rl,
                  defaultAestheticScopeTag: wi,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? cl : void 0,
                  onSubmitTasteCorrection: ll,
                  onDirectExportFromAesthetic: dl,
                  onLocalizedClipRedo: ul,
                  onAcceptPatch: pl,
                  onRetryPatch: hl,
                  onRejectPatch: ml,
                  onToggleComparePatch: fl,
                  onPromoteTakeProposal: gl,
                  onChangePermissionMode: yl,
                  onUpdateBudgetCap: vl,
                  onTriggerDemoCostApproval: bl,
                  onTriggerDemoConflict: Il,
                  onTriggerDemoBudgetCap: Sl,
                  onSelectNeedsMeOption: kl,
                  onFreeformNeedsMeReply: Cl,
                  onToggleSplitCompareCandidate: Pl,
                  onToggleAutoApprovePolicy: Tl,
                  onRollbackConflictAudit: Ml,
                  shotRoutingPreview: Ar,
                  onOpenModelSettings: Rl,
                  virtualGroupRelayStatus: No,
                  onStopTeamCollaboration: xl,
                  onTriggerShotRoutingPreview: _l,
                  nativeNeedMeSnapshots: eo,
                  nativeNeedMeErrors: sc,
                  onResolveNativeNeedMe: oc,
                  onAuthorizeIntermediateMedia: nc,
                  onAddIntermediateMediaToTimeline: ic
                }
              ),
              U.embedBotChat && E.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                vn,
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
              /* @__PURE__ */ me.jsx(
                Rp,
                {
                  locale: G,
                  embedBotChat: U.embedBotChat,
                  project: w,
                  activeClip: Zr,
                  auditioning: !!Qo,
                  activeGraph: vi,
                  playbackUrls: Ss,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: Lr,
                  previewProxyStatusByUri: $r,
                  projectFilePath: W,
                  luts: w.luts,
                  playhead: w.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: Vs,
                  canUndo: O.canUndo,
                  canRedo: O.canRedo,
                  cursorsHidden: Ot,
                  splitCompareOpen: it,
                  splitPositionPct: Or,
                  comparePatch: Yo,
                  isExpanded: E.expandedZone === "preview",
                  onToggleExpand: E.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? Bl : void 0,
                  onOpenProject: e?.openProjectFile ? Fi : void 0,
                  onGenerateFirstShot: Al,
                  onTogglePlay: wl,
                  onUndo: Hi,
                  onRedo: Gi,
                  onToggleCursorsHidden: El,
                  onToggleSplitCompare: Li,
                  onChangeSplitPosition: Nr,
                  onOpenEditingRoom: Vl,
                  viralityReport: oi,
                  viralityOverlayOpen: si,
                  onToggleViralityOverlay: Ki
                }
              ),
              re && E.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                vn,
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
              /* @__PURE__ */ me.jsx(
                Bu,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    xp,
                    {
                      project: w,
                      clip: gt,
                      focusPrompt: xe,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Go,
                      quote: e?.falQuote,
                      run: Wr,
                      adopt: (t) => {
                        const a = l.adoptFalTake(t);
                        return a && Oe(!1), a;
                      },
                      audition: (t, a) => {
                        Oe(!1), We({ clipId: t, takeId: a }), l.selectClip(t);
                        const p = ws(l.getSnapshot().project);
                        p && l.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => zs(!0)
                    }
                  ),
                  locale: G,
                  connectedMemberCount: Te.filter((t) => !t.paused).length,
                  open: re,
                  project: w,
                  activeClip: gt,
                  activeGraph: vi,
                  luts: w.luts,
                  onToggleOpen: () => we((t) => !t),
                  onUpdateColorGrade: (t, a, p) => l.updateColorGrade(t, a, p),
                  onUpdateLut3d: (t, a, p, f) => l.updateLut3d(t, a, p, f),
                  onUpdateVisualBible: (t) => l.updateVisualBible(t),
                  onOpenBrandKitModal: () => ei(!0),
                  onOpenViralityModal: Wl,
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
                  manimProbe: nr,
                  onApplyMathExplainer: (t, a) => {
                    l.applyMathExplainerScene(t, a);
                  },
                  onClearMathExplainer: (t) => {
                    l.clearMathExplainerScene(t);
                  },
                  onUpdateSubtitleCue: (t, a, p) => {
                    l.upsertSubtitleCue(t, a, p);
                  },
                  onPatchMotionParam: Yl
                }
              )
            ]
          }
        ),
        E.expandedZone === "none" && /* @__PURE__ */ me.jsx(
          vn,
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
        /* @__PURE__ */ me.jsx(
          _p,
          {
            onImportMedia: e?.importMediaFiles ? Ol : void 0,
            importingMedia: li,
            locale: G,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: Cs,
            botActions: Xr,
            choreoEnteringTargets: O.choreoEnteringTargets,
            choreoPendingTargetIds: O.choreoPendingTargetIds,
            choreoActiveTargetId: O.choreoActiveTargetId,
            choreoRevealedTargetIds: O.choreoRevealedTargetIds,
            isPlaying: Vs,
            isHumanTimelineDragging: O.isHumanTimelineDragging,
            cursorsHidden: Ot,
            onFlushBotChoreography: jl,
            canUndo: O.canUndo,
            canRedo: O.canRedo,
            lastTimelineError: O.lastTimelineError,
            nowMs: Xo,
            trackDensity: E.trackDensity,
            onChangeTrackDensity: E.setTrackDensity,
            isExpanded: E.expandedZone === "timeline",
            onToggleExpand: E.toggleExpandTimeline,
            onSelectClip: Nl,
            onScrubPlayhead: Dl,
            onSplitAtPlayhead: $l,
            onSplitClipAtFrame: Ll,
            onMoveClip: Ul,
            onTrimClip: Fl,
            onRippleDeleteClip: Hl,
            onCloseTrackGaps: Gl,
            onSnapCutsToBeats: Kl,
            onToggleTrackSolo: ed,
            onToggleTrackMute: td,
            onToggleTrackLock: sd,
            onAddVideoTrack: od,
            onAddAudioTrack: nd,
            onInsertMediaClip: id,
            onUpsertSubtitleCue: ad,
            onUndo: Hi,
            onRedo: Gi,
            onBeginTimelineTransaction: rd,
            onEndTimelineTransaction: cd,
            onSwitchTimeline: (t) => {
              Oe(!1), We(void 0), l.switchTimeline(t);
            },
            onCreateTimeline: () => {
              Oe(!1), We(void 0);
              const t = Bs(l.getSnapshot().project).length;
              l.createTimeline({ name: `时间轴 ${t + 1}` });
            },
            onDuplicateTimeline: (t) => {
              Oe(!1), We(void 0), l.duplicateTimeline(t);
            },
            onRenameTimeline: (t, a) => l.renameTimeline(t, a),
            onDeleteTimeline: (t) => {
              Oe(!1), We(void 0), l.deleteTimeline(t);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? gc : void 0,
            importingTimelineProject: tt,
            onCutDeadAir: zl,
            cuttingDeadAir: Ue,
            onMultiAspectReframe: Jl,
            reframingTimeline: Fo,
            onScoreTimelineSfx: Xl,
            scoringTimelineSfx: Ho
          }
        ),
        /* @__PURE__ */ me.jsx(
          Bp,
          {
            presence: Cs,
            containerRef: Y,
            hidden: Ot,
            nowMs: Xo,
            activeTargetId: O.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ me.jsx(
          Au,
          {
            open: Ko,
            locale: G,
            items: pd,
            loading: Is.loading,
            truncated: Is.truncated,
            errorMessage: Is.error,
            assetReferenceUris: dd,
            onToggleOpen: hd,
            onClose: md,
            onRefresh: e?.listProjectResources ? fd : void 0,
            onImportMedia: e?.importMediaFiles ? gd : void 0,
            onAddToTimeline: yd,
            onSetAsReferenceAsset: vd,
            onRevealInFinder: e?.revealProjectResource ? bd : void 0
          }
        ),
        /* @__PURE__ */ me.jsx(
          wu,
          {
            hostAdapter: e,
            project: w,
            open: Do,
            initialFormat: Er,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => $o(!1),
            onPlanExport: Ic
          }
        ),
        /* @__PURE__ */ me.jsx(
          Eu,
          {
            open: Tr,
            locale: G,
            activeClip: gt,
            playhead: w.playhead,
            applying: Lo,
            statusMessage: Br,
            onClose: () => Yn(!1),
            onApplySurgicalEdit: Ql
          }
        ),
        /* @__PURE__ */ me.jsx(
          ju,
          {
            open: Mr,
            locale: G,
            project: w,
            boundProjectPath: W,
            hostAdapter: e,
            onClose: Zl,
            onApplyUpdatedProject: (t, a) => {
              l.applyWave4Project(t, a);
            },
            onRefreshResources: () => {
              as.current(!0);
            }
          }
        ),
        /* @__PURE__ */ me.jsx(
          Ou,
          {
            open: Rr,
            locale: G,
            project: w,
            boundProjectPath: W,
            hostAdapter: e,
            report: oi,
            overlayOpen: si,
            onToggleOverlay: Ki,
            onReportUpdated: _r,
            onApplyUpdatedProject: (t, a) => {
              l.applyWave4Project(t, a);
            },
            onClose: ql
          }
        ),
        /* @__PURE__ */ me.jsx(
          Nu,
          {
            open: Xt,
            locale: G,
            modelPoolConfig: w.modelPoolConfig,
            budgetGuard: w.budgetGuard,
            costLedger: w.costLedger,
            cycleSpentUsd: w.cycleSpentUsd,
            onClose: () => zs(!1),
            onUpdateModelPool: (t) => {
              const a = l.updateModelPoolConfig(t);
              X(
                `已更新模型池配置：共勾选 ${a.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (t) => {
              const a = l.updateBudgetGuard(t);
              X(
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
            onVaultRecordsChange: Zs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Ei : void 0
          }
        ),
        U.embedBotChat && /* @__PURE__ */ me.jsx(
          Du,
          {
            open: vo,
            locale: G,
            discoveredBots: Ie,
            defaultResponderBotId: $e,
            probeDurationMs: Pr,
            refreshing: fi,
            statusMessage: Ha,
            statusTone: Ga,
            handoffPromptText: Ka,
            autoExpandPrompt: sr,
            hostOffline: Ne !== null && (Ne.status === "installed_not_running" || Ne.status === "not_installed"),
            mcpInstallFailedBotIds: za,
            onClose: () => bo(!1),
            onRefresh: Ft,
            onAuthorizeBot: Pi,
            onEnsureBotVideoStudioMcp: rc,
            onSetDefaultLead: xi,
            onProposeNewBot: uc,
            onCopyPrompt: Ht,
            onOpenRoleSoulEditor: (t, a) => {
              bo(!1), Qn(t ?? $e ?? null), qn(a ?? "soul"), Oo(!0);
            }
          }
        ),
        U.embedBotChat && /* @__PURE__ */ me.jsx(
          $u,
          {
            open: br,
            locale: G,
            initialTab: Ir,
            bots: Ie.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: Sr ?? $e,
            environmentId: Re,
            onClose: () => Oo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        U.embedBotChat && /* @__PURE__ */ me.jsx(
          Lu,
          {
            open: So,
            initialTab: Va,
            locale: G,
            provisioningMode: Pt,
            existingGroups: Nn,
            discoveredBots: Ie,
            loadingGroups: Wa,
            busy: qa,
            provisioningResult: Co,
            statusMessage: Ya,
            statusTone: er,
            errorMessage: or,
            autoExpandPrompt: tr,
            onClose: () => On(!1),
            onRefreshGroups: Mi,
            onImportGroup: cc,
            onProvisionTemplate: lc,
            onRefreshTemplateStatus: dc,
            onCopyGuidedSetup: Ht,
            onOpenOrcaApp: Ei
          }
        )
      ]
    }
  );
}
const fh = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "6e3634dc9a5997d8257893d203a83b42d22a78c0",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Su
});
function gh(b, e) {
  const s = Pd.createRoot(b);
  return s.render(Wi.createElement(va, e)), {
    rerender(o) {
      s.render(Wi.createElement(va, o));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  bh as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Ih as ActiveStudioSessionPointerSchema,
  Bm as AestheticScoreBadge,
  Im as AestheticTasteFeedbackPopover,
  Sh as BANNED_TEAM_JARGON_TOKENS,
  Xe as BOT_ROLE_DEFAULTS,
  kh as BUILTIN_DIRECTOR_SKILL_IDS,
  Ch as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Fd as BotActionEventSchema,
  Ph as BotDrivenParameterPatchSchema,
  Ud as BotPresenceStateSchema,
  Th as BuiltinDirectorSkillIdSchema,
  Mh as CLIP_TRANSITION_PRESET_IDS,
  km as COMMERCIAL_MOTION_TEMPLATES,
  Cm as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Rh as ClipTransitionPresetIdSchema,
  Ma as ClipTransitionSchema,
  xh as CollaborationRoomStateSchema,
  wa as CommercialMotionBaseParamsSchema,
  Aa as CommercialMotionTemplateIdSchema,
  _h as DEFAULT_FAL_MODEL_CATALOG,
  Mn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Bh as DEFAULT_POSTPROCESSING_STACK,
  Ah as DIRECTOR_SKILLS_CATALOG,
  wh as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Eh as DirectorSkillCatalogEntrySchema,
  jh as DirectorSkillUpstreamSourceSchema,
  Gd as GitHubBindingStateSchema,
  Oh as GitHubBotActionRequestSchema,
  Nh as MATH_EXPLAINER_TEMPLATES,
  Dh as MATH_EXPLAINER_TEMPLATE_IDS,
  $h as MIT_GL_TRANSITION_MANIFEST,
  Pm as MOTION_3D_PRESETS,
  Lh as MOTION_3D_PRESET_IDS,
  Od as MathExplainerSceneSchema,
  Md as Motion3DPresetIdSchema,
  Pa as Motion3DSceneSchema,
  Bp as MultiBotCursorLayer,
  ru as NeedsMeDecisionCardSchema,
  pu as ORCA_PLUGIN_INSTALL_COMMAND,
  Su as OVS_CORE_SCHEMA_VERSION,
  Uh as OrcaBotServerInfoSchema,
  Fh as OrcaHostProbeResultSchema,
  Hh as OrcaHostProbeResultV2Schema,
  Gh as PRESET_VIDEO_TEAM_TEMPLATES,
  Tm as PROGRAMMATIC_MOTION_TEMPLATES,
  Kh as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  zh as PluginSidebarCockpitStateSchema,
  Vh as PostprocessingStackSchema,
  Dd as ProgrammaticMotionParamsSchema,
  Zh as ProgrammaticMotionSceneSchema,
  Nd as ProgrammaticMotionTemplateIdSchema,
  rs as ProjectDocumentSchema,
  Wh as ProjectVisualBibleSchema,
  qh as ProposeNewStudioBotResultSchema,
  Qh as ReadMemberSessionHistoryInputSchema,
  Jh as ReadMemberSessionHistoryResultSchema,
  Xh as StudioBotCapabilityRecordSchema,
  Yh as StudioCarrierModeSchema,
  em as StudioHostCapabilitiesSchema,
  co as TEAM_CREATION_HANDOFF_HINT_ZH,
  tm as TeamProvisioningError,
  sm as TeamProvisioningResultSchema,
  om as TimelineSequenceSchema,
  fh as VENDOR_PROVENANCE,
  Am as VisualTreatmentCard,
  va as WorkbenchApp,
  ah as WorkbenchStore,
  Ld as applyConfirmedBotPatchToProject,
  Zd as applyTimelineEditProposalInProject,
  nm as assertSafeCliBotRef,
  Xi as buildGuidedGroupSetupPayload,
  im as buildMultiBotCollabPrompt,
  vu as buildSanitizedOfferCommand,
  mu as buildSingleBotCreationPromptZh,
  fu as buildSingleBotCreationTargetHintZh,
  yu as buildTeamCreationBotPromptZh,
  am as classifyStudioBotLinkState,
  wt as createBuiltinLocalPerspectiveBots,
  It as createDefaultCollaborationRoomState,
  hu as createDefaultHarnessManifest,
  rm as createDefaultPostprocessingStack,
  cm as createInitialProject,
  ce as createRationalTime,
  uu as createStudioHostCapabilities,
  Ke as createTimeRange,
  ba as createTimelineInProject,
  Ca as deleteTimelineInProject,
  Ia as duplicateTimelineInProject,
  $d as fromBridgeV1ApplyBotPatch,
  lm as fromBridgeV1GitHubSyncAction,
  kt as getActiveTimelineId,
  dm as getDirectorSkillById,
  um as getDirectorSkillsForRole,
  pm as getMitTransitionManifestEntry,
  tp as getMotion3DPreset,
  fp as getProgrammaticMotionTemplate,
  Bs as getProjectTimelines,
  Ed as importTimelinesIntoProject,
  zd as inspectTimelineForProject,
  Pp as isBotPresenceActive,
  hm as isBuiltinDirectorSkillId,
  Mm as listCommercialMotionTemplates,
  mm as listMitTransitionPresets,
  Rm as listMotion3DPresets,
  xm as listProgrammaticMotionTemplates,
  fm as matchExplicitDirectorSkillIdInText,
  gh as mountWorkbenchUi,
  Vd as proposeTimelineEditInProject,
  ka as renameTimelineInProject,
  wm as resolveActiveClipTransitionAtPlayhead,
  Em as resolveClipCommercialMotion,
  lu as routeRoomMessage,
  gm as sanitizeSafeCliBotRef,
  ym as searchOfflineFalModels,
  Xd as selectModelForShot,
  Sa as switchTimelineInProject,
  Qe as syncActiveTimelineSnapshot,
  vm as toBridgeV1Snapshot,
  bt as validateProjectInvariants
};
