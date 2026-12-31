/* Bundled offline from IcestoneTech/video-studio-core@e19bf72ab9d2cb752d2f48e8dd1665ee86830299 (@ovs/workbench-ui) */
import { r as y, j as fe, c as xd, R as qi } from "./react-vendor.js";
import { getActiveTimelineId as Ct, aB as fo, B as An, syncActiveTimelineSnapshot as Je, createTimelineInProject as Ia, getProjectTimelines as Es, duplicateTimelineInProject as Sa, switchTimelineInProject as ka, renameTimelineInProject as Ca, deleteTimelineInProject as Pa, createTimeRange as ze, ClipSchema as gs, S as Bd, z as kt, aC as _d, M as Ta, createRationalTime as ce, aD as Ma, aE as Ra, validateProjectInvariants as It, aF as St, o as xa, t as wd, aG as Ad, createBlankStudioProject as Ed, ProjectDocumentSchema as ds, AssetReferenceSchema as hn, l as jd, aH as Od, aI as Nd, importTimelinesIntoProject as $d, aJ as Dd, MathExplainerSceneSchema as Ud, e as Ld, d as Fd, aK as Hd, Z as Ye, ac as Gd, aL as Kd, aM as zd, aN as Vd, aO as Zd, a as Wd, aP as qd, aQ as Qd, aR as Jd, aS as Xd, a4 as Qi, az as Yd, a8 as eu, aT as tu, ae as Rn, aU as su, aV as ou, a3 as nu, aW as iu, aX as Ji, aY as au, aZ as mn, a_ as ru, a$ as cu, b0 as lu, b1 as du, b2 as uu, a6 as Et, parseOvsActionsFromReply as ro, orcaHistoryFingerprint as co, b3 as bt, b4 as fn, extractFallbackLocalMediaActionsFromReply as gn, b5 as pu, b6 as xn, routeRoomMessage as hu, a9 as mu, b7 as go, b8 as fu, a5 as Xi, am as gu, a7 as yu, b9 as vu, ba as bu, bb as Iu, bc as Su, bd as ku, be as Yi, af as Cu, bf as lo, extractRawMentionHandles as Pu, O as Tu } from "./core-schema.js";
import { bg as Ch, bh as Ph, bi as Th, BUILTIN_DIRECTOR_SKILL_IDS as Mh, bj as Rh, bk as xh, BuiltinDirectorSkillIdSchema as Bh, U as _h, bl as wh, bm as Ah, as as Eh, bn as jh, DIRECTOR_SKILLS_CATALOG as Oh, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Nh, DirectorSkillCatalogEntrySchema as $h, DirectorSkillUpstreamSourceSchema as Dh, bo as Uh, MATH_EXPLAINER_TEMPLATES as Lh, MATH_EXPLAINER_TEMPLATE_IDS as Fh, w as Hh, bp as Gh, bq as Kh, br as zh, bs as Vh, aA as Zh, bt as Wh, bu as qh, c as Qh, bv as Jh, ProjectVisualBibleSchema as Xh, bw as Yh, ReadMemberSessionHistoryInputSchema as em, ReadMemberSessionHistoryResultSchema as tm, bx as sm, by as om, bz as nm, bA as im, bB as am, TimelineSequenceSchema as rm, bC as cm, an as lm, bD as dm, bE as um, createInitialProject as pm, bF as hm, getDirectorSkillById as mm, getDirectorSkillsForRole as fm, D as gm, isBuiltinDirectorSkillId as ym, bG as vm, matchExplicitDirectorSkillIdInText as bm, bH as Im, ar as Sm, ah as km } from "./core-schema.js";
import { I as Mu, W as Ba, D as uo, d as ea, e as Ru, f as xu, P as Bu, O as _u, g as wu, G as Au, S as Eu, h as ju, R as Ou, E as Nu, i as $u, B as Du, V as Uu, j as Lu, k as Fu, T as Hu, l as Gu, m as fs, n as Ku } from "./workbench-modals.js";
import { A as Pm } from "./workbench-modals.js";
import { D as zu, q as Vu, s as Zu, v as Wu, t as qu, u as Qu, w as Ju, x as Xu, y as Yu, A as ep, B as tp, z as sp, E as op, F as np, G as _a, H as $s, I as Bn, J as wa, K as yo, j as ip, k as Aa, m as Ea, l as ja, T as hs, L as Oa, O as ap, Q as ta, R as sa, S as rp, U as vo, V as oa, X as na, Y as ia, Z as aa, _ as cp, $ as lp, a0 as dp, a1 as up, a2 as pp, a3 as hp, a4 as mp, a5 as yn, a6 as fp, a7 as gp, a8 as yp, a9 as vp, n as bp } from "./ovs-engines.js";
import { o as Mm, aa as Rm, M as xm, P as Bm, ab as _m, ac as wm, ad as Am } from "./ovs-engines.js";
import { r as Ip, p as Sp, b as _n, g as kp, B as Cp, d as us, e as vn, h as Os, i as Pp, j as Tp, k as Mp, l as ps, m as Rp, n as xp, A as Bp, o as _p, q as bn, P as wp, F as Ap, s as Ep, M as jp, t as Op, v as ra } from "./workbench-components.js";
import { w as jm, V as Om, x as Nm, y as $m } from "./workbench-components.js";
const ca = "ovs.webgpu-compositor", la = "ovs.export-interop", da = zu.id, En = {
  serializeProjectToOtio: Ju,
  validateOtioDocument: Qu,
  exportProjectToFcpxml: qu,
  validateFcpxmlDocument: Wu,
  createDefaultLocalRenderSpec: Zu,
  planFfmpegRender: Vu
}, Np = [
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
function ua(b) {
  const e = b.list(), s = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), o = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), a = Np.filter(
    (u) => e.some(
      (m) => !m.isMock && m.capabilities.includes(u)
    )
  ), i = s.length, r = i > 0 ? "external_enhanced" : "builtin_ready", d = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : np;
  return {
    mode: r,
    externalMcpCount: i,
    builtinPhase2Count: o.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: a
  };
}
function $p() {
  return {
    manifest: {
      id: ca,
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
      const b = Date.now(), e = await Sp(), s = Math.max(0, Date.now() - b);
      return {
        connectorId: ca,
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
      return Ip(b);
    }
  };
}
function Dp(b = En) {
  return {
    manifest: {
      id: la,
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
        connectorId: la,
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
function Up(b = {}, e = {}) {
  const s = e.exportProvider ?? En, o = new Xu(b);
  return o.register($p()), o.register(Dp(s)), Yu(o, e.aiProviders), o.register(new ep(e.aeBridge)), o.register(new tp()), o.register(new sp()), o.register(op()), o;
}
function Lp(b, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new _a(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return b.register(e);
}
function Fp(b, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new _a(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return b.register(e);
}
function ms(b, e) {
  return JSON.stringify([b, e]);
}
function ut(b) {
  return b?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function pa(b, e, s) {
  const o = [], a = [], i = [], r = /* @__PURE__ */ new Set();
  for (const d of b) {
    if (d.type !== "import_local_media") {
      o.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: u, startSec: m, title: h } = d, S = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      u,
      u === void 0 ? m : void 0,
      h
    ]), B = S(d.filePath);
    if (r.has(B)) continue;
    const k = e ? await e(d, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in k) {
      i.push(k.error);
      continue;
    }
    const v = S("pending" in k ? k.pending.filePath : k.filePath);
    r.has(v) || ("pending" in k ? a.push(k.pending) : o.push({ ...d, filePath: k.filePath })), r.add(B), r.add(v);
  }
  return { ready: o, pending: a, warnings: i };
}
class Hp {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const o = new Set(s.messages.flatMap((i) => {
      const r = i.turnTrace?.actionExecution;
      return r && (ut(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of s.executedActionBatchKeys)
      a.get(i) !== "settled" && a.set(i, o.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function Gp(b, e) {
  const s = [], o = [];
  for (const a of b) {
    if (a.type === "propose_ai_generation") continue;
    if (a.type !== "import_local_media") {
      s.push({ action: a });
      continue;
    }
    const i = await e?.(a.filePath).catch(() => {
    });
    i?.ok ? s.push({ action: a, media: i.media }) : o.push(i?.error ?? "无法导入本机素材。");
  }
  return { edits: s, warnings: o };
}
function ws(b, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...b, tracks: b.tracks.map((o) => o.id === e.id ? { ...e, clips: s } : o) };
}
function ha(b, e, s) {
  return Ra.parse({ id: s, presetId: b === "cross_dissolve" ? "fade" : b, durationSec: e });
}
function Na(b, e) {
  const s = (c) => An(c, e), o = (c, u) => {
    const m = Math.round((kt(c) + kt(u)) * e);
    return ce(Math.max(u.value > 0 ? 1 : 0, m - s(c).value), e);
  }, a = (c) => ({
    startTime: s(c.startTime),
    duration: o(c.startTime, c.duration)
  }), i = (c) => ({
    ...c,
    time: s(c.time),
    duration: c.duration && o(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: s(c.beat.time) }
  }), r = (c) => ({
    ...c,
    availableRange: c.availableRange && a(c.availableRange)
  });
  return Je({
    ...b,
    playhead: s(b.playhead),
    tracks: b.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(i),
      clips: c.clips.map((u) => ({
        ...u,
        timelineStart: s(u.timelineStart),
        sourceRange: {
          startTime: s(u.sourceRange.startTime),
          duration: o(u.timelineStart, u.sourceRange.duration)
        },
        mediaRef: r(u.mediaRef),
        takes: u.takes.map((m) => ({ ...m, mediaRef: r(m.mediaRef) })),
        markers: u.markers.map(i),
        subtitleCues: u.subtitleCues.map((m) => ({ ...m, range: a(m.range) })),
        beatMarkers: u.beatMarkers.map((m) => ({ ...m, time: s(m.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function ma(b) {
  return b.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function $a(b) {
  const e = b.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Kp(b, e) {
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
  const a = s ? b.tracks.find((i) => i.id === s) : b.tracks.find((i) => i.kind === e);
  if (s) {
    if (a) {
      if (a.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${a.kind} 轨，不能导入 ${e} 素材。`);
      return a;
    }
    const i = $a(s);
    if (i !== void 0) {
      if (i !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!o)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return a;
}
function zp(b, e) {
  try {
    if (Da(b, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function Vp(b, { action: e, media: s }, o) {
  const a = b.settings.fps, i = (v) => ce(v, a), r = (v) => Math.round(kt(v) * a), d = (v, x, w = 0) => v ?? (x === void 0 ? w : Math.round(x * a)), c = (v, x, w = !1) => {
    const C = Da(b, v, x, w);
    if (C) return { track: C, project: b };
    const _ = x ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${o}_track`), j = Ma.parse({ kind: v, id: _, name: Kp(v, _) });
    return { track: j, project: { ...b, tracks: [...b.tracks, j] } };
  };
  if (e.type === "create_timeline") {
    const v = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, x = e.aspectRatio ? v[e.aspectRatio] : void 0, w = e.width ?? x?.[0], C = e.height ?? x?.[1];
    return {
      project: Ia(b, {
        name: e.name,
        settings: {
          ...w !== void 0 ? { width: w } : {},
          ...C !== void 0 ? { height: C } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const v = Es(b), x = (w) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const C = v.filter((_) => _.name === e.name);
        if (C.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (C.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${C.map((_) => _.id).join("、")}），请指定具体的 timelineId。`);
        return C[0].id;
      }
      if (w)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return Ct(b);
    };
    return e.type === "duplicate_timeline" ? { project: Sa(b, x(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: ka(b, x(!0)) } : e.type === "rename_timeline" ? { project: Ca(b, e.timelineId ?? Ct(b), e.name) } : { project: Pa(b, x(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: v, width: x = b.settings.width, height: w = b.settings.height, fps: C = a } = e, _ = C === a ? b : Na(b, C);
    return { project: Je({ ..._, name: v ?? b.name, settings: { ..._.settings, width: x, height: w, fps: C } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const v = e.type === "add_shot_clip" ? e : void 0, x = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), w = v?.trackKind ?? (x && v ? b.tracks.find((l) => l.id === x)?.kind ?? $a(x) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), C = c(w, x, !!v?.trackKind);
    if (C.track.locked) throw new Error("轨道已锁定。");
    const _ = s ? Math.floor(s.durationSeconds * a + 1e-6) : d(v?.durationFrames, v?.durationSec, 3 * a), j = ze(i(0), i(Math.max(1, Math.round(_))));
    if (e.type === "import_local_media" && s) {
      const l = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const ee = gs.parse({
          id: o,
          name: e.title ?? s.name ?? "素材",
          timelineStart: i(d(e.startFrame, e.startSec, 0)),
          sourceRange: j,
          nodeGraphId: b.nodeGraphs[0]?.id,
          mediaRef: l
        }), O = ws(C.project, C.track, []);
        return { project: $s(O, C.track.id, ee), primary: ee };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const ee = ma(s.filePath), O = C.track.clips.find(
          (H) => ma(H.mediaRef.uri) === ee
        );
        if (O) {
          const H = {
            ...O,
            name: e.title ?? s.name ?? O.name,
            sourceRange: j,
            mediaRef: { ...O.mediaRef, ...l }
          };
          return {
            project: ws(
              C.project,
              C.track,
              C.track.clips.map((K) => K.id === O.id ? H : K)
            ),
            primary: H,
            warning: `目标轨道 ${C.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const G = C.track.clips.reduce((l, ee) => Math.max(l, r(ee.timelineStart) + r(ee.sourceRange.duration)), 0), L = gs.parse({
      id: o,
      name: e.title ?? v?.label ?? s?.name ?? "分镜",
      timelineStart: i(d(e.startFrame, e.startSec, G)),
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
      transitionIn: v?.transitionIn ? ha(v.transitionIn, Math.min(0.5, _ / a), `${o}_in`) : void 0
    });
    return { project: $s(C.project, C.track.id, L), primary: L };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle");
    let x = e.subtitleId ?? `${o}_cue`, w = e.subtitleId ? v.track.clips.find((H) => H.subtitleCues.some((K) => K.id === x)) : void 0, C = w?.subtitleCues.find((H) => H.id === x);
    const _ = d(e.startFrame, e.startSec, r(C ? C.range.startTime : b.playhead)), j = d(e.endFrame, e.endSec, C ? _ + r(C.range.duration) : _ + Math.round(2 * a));
    if (j <= _) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const H = e.text.trim(), K = j - _;
      for (const he of v.track.clips) {
        const ve = he.subtitleCues.find(
          (ke) => ke.text.trim() === H && r(ke.range.startTime) === _ && r(ke.range.duration) === K
        );
        if (ve) {
          w = he, C = ve, x = ve.id;
          break;
        }
      }
    }
    const G = Bd.parse({ id: x, text: e.text, range: ze(i(_), i(j - _)), style: e.style ?? C?.style }), L = w ?? v.track.clips.find((H) => H.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((H) => H.mediaRef.uri.startsWith("ovs://subtitles/")), l = L ?? gs.parse({
      id: o,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: ze(i(0), i(j)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), ee = l.subtitleCues.some((H) => H.id === x) ? l.subtitleCues.map((H) => H.id === x ? G : H) : [...l.subtitleCues, G], O = {
      ...l,
      subtitleCues: ee,
      sourceRange: { ...l.sourceRange, duration: i(Math.max(j, r(l.sourceRange.duration))) }
    };
    return { project: ws(v.project, v.track, L ? v.track.clips.map((H) => H.id === l.id ? O : H) : [...v.track.clips, O]), primary: { ...O, timelineStart: i(_) } };
  }
  if (e.type === "update_color_grade") {
    const v = b.nodeGraphs.find((D) => D.nodes.some((E) => E.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const x = kp(b.luts), w = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, C = w && x.find((D) => D.id === w || D.title === w), _ = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, j = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, G = (D, E, te) => Math.max(E, Math.min(te, D)), L = j(e.exposure), l = j(e.contrast), ee = j(e.saturation), O = j(e.temperature), H = j(e.warmth), K = L !== void 0 || l !== void 0 || ee !== void 0 || O !== void 0 || H !== void 0, he = !!(e.lutPreset && !C && _ === void 0);
    if (he && !K) {
      const D = x.map((E) => E.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let ve = O;
    ve === void 0 && H !== void 0 && (ve = Math.abs(H) <= 1 ? H * 100 : H);
    const ke = ve === void 0 ? _ : G(ve, -100, 100), re = v.nodes.map((D) => {
      if (D.kind === "lut_3d" && C) return { ...D, params: { ...D.params, lutId: C.id } };
      if (D.kind !== "color_grade") return D;
      const E = L !== void 0 ? G(L, -6, 6) : D.params.exposure, te = l !== void 0 ? G(l, 0, 3) : D.params.contrast, Ee = ee !== void 0 ? G(ee, 0, 3) : D.params.saturation, je = ke ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: E, contrast: te, saturation: Ee, temperature: je } };
    }), Ae = C && re.some((D) => D.kind === "lut_3d") && !b.luts.some((D) => D.id === C.id), xe = he ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...b,
        luts: Ae ? [...b.luts, C] : b.luts,
        nodeGraphs: b.nodeGraphs.map((D) => D.id === v.id ? { ...v, nodes: re } : D)
      },
      ...xe ? { warning: xe } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: b };
  const u = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, h = e.clipId ?? (m === void 0 ? b.selectedClipId : void 0), S = b.tracks.find((v) => u ? v.id === u : h ? v.clips.some((x) => x.id === h) : v.kind === "video"), B = h ? S?.clips.find((v) => v.id === h) : S?.clips[m ?? -1];
  if (!S || !B) throw new Error("未找到目标片段。");
  if (S.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: ws(b, S, S.clips.filter((v) => v.id !== B.id)) };
  if (e.type === "split_clip") {
    const v = i(d(e.atFrame, e.atSec, r(b.playhead))), x = Bn(b, B.id, v), w = x.tracks.find((C) => C.id === S.id)?.clips.find((C) => r(C.timelineStart) === v.value);
    return { project: x, primary: w };
  }
  if (e.type === "move_clip") {
    const v = i(d(e.startFrame, e.startSec, r(B.timelineStart)));
    return { project: wa(b, B.id, e.targetTrackId ?? S.id, v), primary: { ...B, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = r(B.sourceRange.startTime), x = e.inFrame ?? v, w = v + r(B.sourceRange.duration), C = e.outFrame ?? d(e.durationFrames, e.durationSec, w - x) + x;
    if (C <= x) throw new Error("修剪后的片段必须大于零帧。");
    let _ = b;
    return C > w && (_ = yo(_, B.id, "out", i(C - w))), x !== v && (_ = yo(_, B.id, "in", i(x - v))), C < w && (_ = yo(_, B.id, "out", i(C - w))), { project: _, primary: _.tracks.find((j) => j.id === S.id)?.clips.find((j) => j.id === B.id) };
  }
  let k;
  if (e.type === "set_transition") {
    const v = Math.min(30, kt(B.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    k = { ...B, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ha(e.transitionType ?? e.typeName ?? "fade", v, o) };
  } else if (e.type === "apply_motion_3d") {
    const v = _d.parse(e.preset), x = Ta.parse({ ...ip(v).defaultScene, ...e.params, presetId: v });
    k = { ...B, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const v = Aa.parse(e.preset), x = Ea.parse({ ...ja(v).defaultParams, ...e.params });
    k = { ...B, metadata: { ...B.metadata, commercialMotion: { templateId: v, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: ws(b, S, S.clips.map((v) => v.id === B.id ? k : v)), primary: k };
}
function In(b, e, s) {
  let o = b, a;
  const i = [], r = [];
  let d = 0;
  e.forEach((B, k) => {
    try {
      const v = Ct(o), x = Vp(o, B, `chat_${fo(s).slice(0, 14)}_${k}`);
      if (x.warning && i.push(x.warning), x.project === o) return;
      const w = Ct(x.project);
      o = x.project, w !== v ? a = x.primary : a ??= x.primary, a && a.timelineStart.rate !== o.settings.fps && (a = { ...a, timelineStart: An(a.timelineStart, o.settings.fps) }), r.push(B.action.type);
    } catch (v) {
      d += 1, i.push(`${B.action.type}：${v instanceof Error ? v.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && o.tracks.some((B) => B.clips.some((k) => k.id === a?.id)) ? o = { ...o, selectedClipId: a.id, playhead: a.timelineStart } : o.selectedClipId && !o.tracks.some((B) => B.clips.some((k) => k.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null }), o = Je(o);
  const c = r.filter((B) => B === "add_shot_clip").length, u = r.filter((B) => B === "upsert_subtitle").length, m = r.includes("update_color_grade"), h = r.filter((B) => B.endsWith("_timeline")).length, S = [
    h ? `${h} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: o, appliedCount: r.length, skippedCount: d, warnings: i, summaryZh: `已同步时间轴：${S || `${r.length} 项编辑`}` };
}
const Ns = (b) => b !== null && typeof b == "object" && !Array.isArray(b), js = (b, e) => b === e || JSON.stringify(b) === JSON.stringify(e), Sn = (b) => Ns(b) && Object.keys(b).length === 2 && typeof b.value == "number" && typeof b.rate == "number";
function Zp(b, e) {
  const s = ({ revision: o, updatedAt: a, ...i }) => i;
  return !js(s(b), s(e));
}
function kn(b) {
  const e = /* @__PURE__ */ new Map();
  for (const s of b) {
    const o = Ns(s) ? s.messageId ?? s.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, s);
  }
  return e;
}
function wn(b, e, s, o) {
  if (js(e, b) || js(e, s)) return s;
  if (js(s, b)) return e;
  if (o && Sn(b) && Sn(e) && Sn(s) && (b.rate !== e.rate || b.rate !== s.rate))
    return js(An(b, s.rate), s) ? e : s;
  if (Ns(e) && Ns(s) && (b === void 0 || Ns(b))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((i) => [i, wn(b?.[i], e[i], s[i], o)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (b === void 0 || Array.isArray(b))) {
    const a = kn(b ?? []), i = kn(e), r = kn(s);
    if (a && i && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...i.keys()])].map((c) => wn(a.get(c), i.get(c), r.get(c), o)).filter((c) => c !== void 0);
  }
  return s;
}
function po(b) {
  const e = b?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ua(b, e, s, o = !1) {
  const a = e.collaborationRoom, i = s.collaborationRoom, r = b.collaborationRoom ?? (o ? void 0 : a), d = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !a?.messages.length) return b;
  const c = new Map(r?.messages.map((m) => [m.messageId, m])), u = new Map(i?.messages.map((m) => [m.messageId, m]));
  for (const m of a?.messages ?? []) {
    const h = u.get(m.messageId), S = m.turnTrace?.actionExecution, B = h?.turnTrace?.actionExecution;
    S && (!B || !o || B.status === "proposed" && S.status !== "proposed" || B.status === "applied" && S.status === "undone") || !h && (o || m.turnTrace) || po(m) && !po(h) && (!o || !B) ? c.set(m.messageId, m) : h && po(h) && !po(m) && c.set(m.messageId, h);
  }
  return {
    ...b,
    collaborationRoom: {
      ...r ?? St(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function Wp(b, e, s, o) {
  if (!b.timelines?.length) return b;
  const a = Ct(b);
  if (s.activeTimelineId === o.activeTimelineId)
    return Je(b);
  const i = Ct(e);
  if (!o.timelines?.length && s.timelines?.length && a !== i) {
    const d = b.timelines.map(
      (u) => u.id === i ? { ...u, settings: o.settings, tracks: o.tracks, playhead: o.playhead, selectedClipId: o.selectedClipId ?? null } : u
    ), c = d.find((u) => u.id === a) ?? d[0];
    return { ...b, timelines: d, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = b.timelines.find((d) => d.id === a) ?? b.timelines[0];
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
  const s = Je(Ua(e, b, e, !0));
  return It(s).valid ? s : e;
}
function qp(b, e, s) {
  const o = b.settings.fps !== e.settings.fps || b.settings.fps !== s.settings.fps;
  try {
    const a = Ua(wn(b, e, s, o), e, s), i = Wp(a, b, e, s), r = o ? Na(i, i.settings.fps) : i;
    if (It(r).valid) return r;
  } catch {
  }
  return La(e, s);
}
function jn(b, e, s, o) {
  const a = b.tracks.find((r) => r.id === s && r.kind === e) ?? b.tracks.find((r) => r.kind === e);
  if (a) return { project: b, track: a };
  const i = Ma.parse({ id: b.tracks.some((r) => r.id === s) ? `${s}_${b.revision}` : s, name: o, kind: e });
  return { project: { ...b, tracks: [...b.tracks, i] }, track: i };
}
function On(b, e) {
  return b.clips.reduce((s, o) => {
    const a = wd(ze(o.timelineStart, o.sourceRange.duration));
    return xa(a, s) > 0 ? a : s;
  }, ce(0, e));
}
function Fa(b, e) {
  return ce(Math.max(1, Math.floor(b * e + 1e-6)), e);
}
function Qp(b, e) {
  let s = b;
  const o = b.settings.fps;
  let a;
  for (const [i, r] of e.entries()) {
    const d = r.kind === "audio", c = jn(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${b.revision}_${i}`, m = Fa(r.durationSeconds, o), h = ze(ce(0, o), m);
    s = $s(c.project, c.track.id, gs.parse({
      id: u,
      name: r.name,
      timelineStart: On(c.track, o),
      sourceRange: h,
      nodeGraphId: d ? void 0 : b.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: h,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), a ??= u;
  }
  return a ? { ...s, selectedClipId: a } : s;
}
function Ha(b, e, s) {
  const o = b.mediaRef.metadata?.duration;
  return Fa(b.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, s);
}
function Jp(b, e, s) {
  const o = b.settings.fps, a = jn(b, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return b;
  const r = `clip_${i.id}`;
  if (a.track.clips.some((c) => c.id === r)) return b;
  const d = b.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === i.clipId);
  return $s(a.project, a.track.id, gs.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? On(a.track, o),
    sourceRange: ze(ce(0, o), Ha(i, s, o)),
    mediaRef: i.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function Xp(b, e) {
  const s = b.tracks.find((k) => k.kind === "take-candidates"), o = s?.clips.find((k) => k.takes.some((v) => v.id === e)), a = o?.takes.find((k) => k.id === e);
  if (!o || !a || !s) return b;
  const { track: i, project: r } = jn(b, "video", "trk_v1", "V1 主轨");
  if (i.locked || s.locked)
    throw new hs("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = b.settings.fps, c = i.clips.find((k) => k.id === o.metadata?.generationTargetClipId), u = Ha(a, o.sourceRange.duration.value / d, d), m = ze(
    ce(0, d),
    c && xa(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), h = {
    ...c ?? o,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? On(i, d),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? b.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, S = o.takes.filter((k) => k.id !== e), B = {
    ...r,
    selectedClipId: h.id,
    tracks: r.tracks.map((k) => k.id === i.id ? { ...k, clips: c ? k.clips.map((v) => v.id === h.id ? h : v) : [...k.clips, h] } : k.id !== s.id ? k : { ...k, clips: k.clips.flatMap((v) => v.id !== o.id ? [v] : S.length ? [{ ...v, takes: S, mediaRef: S[0].mediaRef }] : []) })
  };
  return Oa(B, h.id, e);
}
const Yp = "ovs.ae.v1";
function eh(b) {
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
function th(b, e) {
  const s = Ba.find(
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
function sh(b, e) {
  const s = {};
  for (const o of b.connectors) {
    if (o.kind !== "ai-provider") continue;
    const i = e.get(o.id)?.manifest?.providerId;
    i && (s[i] = o.health ? o.health.status : "unchecked");
  }
  return s;
}
function oh(b) {
  const e = b.audioMixSpec ?? vo(-14), s = b.voiceProfiles?.[0] ?? null;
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
function nh(b) {
  const e = b.settings.fps, s = b.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), a = b.avSyncAnchors ?? [], i = a.filter((c) => c.kind === "beat_cut"), r = b.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((u) => u.subtitleCues)), d = a.reduce((c, u) => {
    const m = u.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: s,
    maxAllowedDriftMs: o,
    measuredDriftMs: Number(d.toFixed(2)),
    withinOneFrame: d <= o,
    beatLockedCutCount: i.length,
    alignedCueCount: r.length
  };
}
function ih(b) {
  const e = [];
  for (const s of b.tracks)
    if (s.kind === "video")
      for (const o of s.clips)
        for (const a of o.takes)
          a.status === "candidate" && e.push({
            id: `prop_${o.id}_${a.id}`,
            actor: "orca-plugin",
            clipId: o.id,
            takeId: a.id,
            label: a.label,
            summary: `Candidate take (${a.providerId}) ready for human promotion on ${o.name}`,
            status: "pending"
          });
  return e;
}
const Vt = 2500, fa = 3e4, ah = "bot-group-member-";
function ga(b) {
  return b.toLowerCase().startsWith(ah);
}
function ho(b) {
  if (!b?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const o = Object.entries(s).filter(([, a]) => a !== void 0).sort(([a], [i]) => a.localeCompare(i));
      return Object.fromEntries(o.map(([a, i]) => [a, e(i)]));
    }
    return s;
  };
  return JSON.stringify(e(b));
}
function At(b) {
  return !!(b.readOnlySideChat || b.turnTrace?.turnId?.startsWith("side_") || b.messageId.startsWith("msg_orca_side_"));
}
function lt(b) {
  return !At(b) && b.messageId.startsWith("msg_orca_") && !b.messageId.startsWith("msg_orca_history_");
}
function Cn(b) {
  if (b.senderType !== "bot" || !b.content.trim()) return !1;
  const e = b.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function wt(b) {
  return b.orcaChatId ?? b.turnTrace?.orcaChatId;
}
function As(b, e, s) {
  return !b || !e || b === e ? !0 : ga(b) || ga(e);
}
function dt(b) {
  return b.turnTrace?.actionExecution?.batchKey ?? ms(b.turnTrace?.turnId ?? b.messageId, b.messageId);
}
function Pn(b, e) {
  const s = b ? { ...b, ...e } : { ...e };
  if (e.playbackUrl === void 0 && "playbackUrl" in e) {
    const { playbackUrl: o, ...a } = s;
    return a;
  }
  return s;
}
const rh = /^ovs-media:\/\/local\/[a-f0-9]{48}(?:[?#].*)?$/i;
function ch(b) {
  const e = b.trim();
  return !e.startsWith(("https:"+"//")) && !e.startsWith(("http:"+"//")) && !e.startsWith("ovs-media://");
}
function ya(b) {
  if (typeof b.playbackUrl == "string" && rh.test(b.playbackUrl) && ch(b.sourceUriOrPath)) {
    const { playbackUrl: e, ...s } = b;
    return {
      changed: !0,
      item: { ...s, authorized: !1 }
    };
  }
  return { changed: !1, item: b };
}
function lh(b) {
  let e = !1;
  const s = b.map((o) => {
    const a = o.turnTrace;
    if (!a) return o;
    let i = !1, r = a.intermediateMedia;
    if (a.intermediateMedia?.length) {
      let c = !1;
      const u = a.intermediateMedia.map((m) => {
        const h = ya(m);
        return h.changed && (c = !0), h.item;
      });
      c && (i = !0, r = u);
    }
    let d = a.activitySteps;
    if (a.activitySteps?.length) {
      let c = !1;
      const u = a.activitySteps.map((m) => {
        if (!m.mediaItems?.length) return m;
        let h = !1;
        const S = m.mediaItems.map((B) => {
          const k = ya(B);
          return k.changed && (h = !0), k.item;
        });
        return h ? (c = !0, { ...m, mediaItems: S }) : m;
      });
      c && (i = !0, d = u);
    }
    return i ? (e = !0, {
      ...o,
      turnTrace: {
        ...a,
        ...r !== void 0 ? { intermediateMedia: r } : {},
        ...d !== void 0 ? { activitySteps: d } : {}
      }
    }) : o;
  });
  return e ? s : null;
}
class dh {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Hp();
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
  aeHostDiagnostics = Mu;
  aeSelectedTemplateId = Ba[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Ed(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const o = new Ad(Je(e), {
      maxDepth: 100
    }), a = () => {
      this.cachedBaseDoc = null;
    }, i = o.execute.bind(o), r = o.patchSnapshots.bind(o), d = o.undo.bind(o), c = o.redo.bind(o);
    o.execute = (u, m) => (a(), i(
      {
        ...u,
        apply: (h) => Je(u.apply(h))
      },
      m ? Je(m) : void 0
    )), o.patchSnapshots = (u) => {
      a(), r((m) => Je(u(m)));
    }, o.undo = () => (a(), d()), o.redo = () => (a(), c()), this.history = o, this.exportProvider = s.exportProvider ?? En, this.connectorRegistry = s.connectorRegistry ?? Up(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new ap({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Cp(() => this.emit(!0));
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
    const a = (C) => {
      const _ = C?.trim();
      if (!(!_ || _ === "bot" || _ === "human-workbench" || _ === "creator-local"))
        return _;
    }, i = s.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((C) => C.messageId)
    ), d = new Set((e.botActions ?? []).map((C) => C.id)), c = new Map(
      (e.botPresence ?? []).map((C) => [C.botId, C])
    ), u = (C) => {
      if (o?.botId === C && o.displayName && o.displayName !== C && o.displayName.toLowerCase() !== "bot")
        return o.displayName;
      const _ = this.discoveredBots.find(
        (G) => G.botId === C
      )?.displayName;
      if (_ && _ !== C) return _;
      for (let G = i.length - 1; G >= 0; G--) {
        const L = i[G];
        if (L.senderId === C && L.senderName && L.senderName !== C && L.senderName.toLowerCase() !== "bot")
          return L.senderName;
      }
      const j = (s.botPresence ?? []).find(
        (G) => G.botId === C
      )?.displayNameZh;
      if (j && j !== C) return j;
    }, m = {}, h = (C, _) => {
      const j = a(C);
      if (!j) return;
      const G = this.discoveredBots.find((l) => l.botId === j), L = Tp(
        j,
        [_, G?.role, G?.displayName].filter(Boolean).join(" ")
      );
      m[L] || (m[L] = {
        botId: j,
        displayName: u(j)
      });
    }, S = (s.botActions ?? []).filter(
      (C) => !d.has(C.id)
    );
    for (const C of [...S].sort(
      (_, j) => _.botId < j.botId ? -1 : _.botId > j.botId ? 1 : 0
    ))
      h(C.botId, C.role);
    const B = this.teamLiveStatus.filter((C) => C.state === "working").sort((C, _) => C.botId < _.botId ? -1 : C.botId > _.botId ? 1 : 0);
    for (const C of B)
      h(C.botId, C.activeSummary);
    const k = (s.botPresence ?? []).filter((C) => {
      const _ = c.get(C.botId);
      return C.status === "working" || !_ || _.updatedAtIso !== C.updatedAtIso;
    }).sort((C, _) => C.botId < _.botId ? -1 : C.botId > _.botId ? 1 : 0);
    for (const C of k)
      h(C.botId, C.role);
    const v = i.filter((C) => C.senderType === "bot"), x = v.filter(
      (C) => C.turnTrace?.state === "working" || C.turnTrace?.state === "thinking" || !r.has(C.messageId)
    ).sort((C, _) => C.senderId < _.senderId ? -1 : C.senderId > _.senderId ? 1 : 0);
    for (const C of x) {
      const _ = a(C.senderId) ?? a(C.routedToBotIds[0]);
      h(_, C.senderName);
    }
    for (const C of [...this.discoveredBots].filter((_) => _.origin === "orca_real_bot").sort((_, j) => _.botId < j.botId ? -1 : _.botId > j.botId ? 1 : 0))
      h(C.botId, `${C.role ?? ""} ${C.displayName}`);
    let w = a(o?.botId);
    if (!w && S.length > 0 && (w = a(S[S.length - 1].botId)), !w && k.length > 0 && (w = a(k[k.length - 1].botId)), !w && x.length > 0) {
      const C = x[x.length - 1];
      w = a(C.senderId) ?? a(C.routedToBotIds[0]);
    }
    if (!w) {
      const C = new Set(
        (s.pendingTimelineProposals ?? []).map((j) => j.proposalId)
      ), _ = (s.pendingTimelineProposals ?? []).find(
        (j) => a(j.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (j) => !C.has(j.proposalId) && a(j.botId)
      );
      _ && (w = a(_.botId));
    }
    if (!w) {
      const C = new Set(
        (s.pendingBotPatches ?? []).map((j) => j.patchId)
      ), _ = (s.pendingBotPatches ?? []).find((j) => a(j.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (j) => !C.has(j.patchId) && a(j.authorBotId)
      );
      _ && (w = a(_.authorBotId));
    }
    if (!w && B.length > 0 && (w = a(B[0].botId)), !w && v.length > 0) {
      const C = v[v.length - 1];
      w = a(C.senderId) ?? a(C.routedToBotIds[0]);
    }
    return !w && o?.preferredRole && m[o.preferredRole] && (w = m[o.preferredRole].botId), {
      ...w ? {
        botId: w,
        displayName: u(w)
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
    const e = Je({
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
    const s = ih(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((a) => a.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return ua(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const o = ds.parse(e), a = o.id !== this.history.current.id, i = s && !a;
    this.liveProjectBaseline = o, a ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : i || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(o, i, !i);
  }
  replaceProjectDocument(e, s, o = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const i = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), r = {
      ...e,
      revision: i
    };
    this.history.execute({
      label: `Sync external project revision ${i}`,
      apply: () => r
    }), this.publishedRevision = i, this.selectedClipId = r.selectedClipId ?? null, this.playhead = { ...r.playhead }, this.lastTimelineError = null, o && this.projectLoadEpoch++, s || this.projectChatEpoch++, this.syncChoreographerLiveState(r), this.emit();
  }
  applyLiveProjectDocument(e) {
    const s = this.getAuthoritativeProject();
    if (e.id !== s.id) return;
    const o = ds.safeParse(e);
    if (!o.success || !It(o.data).valid) return;
    const a = o.data, i = qp(this.liveProjectBaseline, s, a), r = It(i).valid ? i : La(s, a), d = this.adoptedExternalProposalIds.get(a.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (h) => !d.has(h.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = a, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(s, c), m = us(s, c);
    if (m && this.choreographer.startChoreography(
      m,
      this.resolveChoreographyActor(s, c),
      !1
    ), u)
      this.replaceProjectDocument(c, !0);
    else {
      const h = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), S = { ...c, revision: h };
      this.history.patchSnapshots((B) => B === s ? S : B), this.publishedRevision = h, this.syncChoreographerLiveState(S), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, s) {
    const o = (a) => ({
      name: a.name,
      settings: a.settings,
      tracks: a.tracks,
      timelines: a.timelines,
      activeTimelineId: a.activeTimelineId,
      nodeGraphs: a.nodeGraphs,
      luts: a.luts,
      permissionMode: a.permissionMode,
      pendingTimelineProposals: a.pendingTimelineProposals,
      pendingNeedsMeCards: a.pendingNeedsMeCards,
      pendingBotPatches: a.pendingBotPatches
    });
    return JSON.stringify(o(e)) !== JSON.stringify(o(s));
  }
  hasMeaningfulExternalSyncDiff(e, s) {
    const o = (a) => ({
      ...a,
      revision: 0,
      updatedAt: "",
      orcaConnection: a.orcaConnection ? { ...a.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(o(e)) !== JSON.stringify(o(s));
  }
  needsLiveProjectSave(e) {
    return Zp(e, this.liveProjectBaseline);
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
      invariants: It(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: o,
      progressiveEngineStatus: ua(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: sh(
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
      audioQc: oh(e),
      syncQc: nh(e),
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
    const o = hn.parse(e), i = this.getAuthoritativeProject().assetReferences ?? [];
    let r = i.findIndex((u) => u.id === o.id);
    r < 0 && s.matchByContentSha256 && o.contentSha256 && (r = i.findIndex(
      (u) => u.contentSha256 === o.contentSha256 && u.kind === o.kind
    ));
    const d = r < 0 ? [...i, o] : i.map(
      (u, m) => m !== r ? u : s.replaceExisting ? o : hn.parse({
        ...u,
        ...o,
        id: u.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...u.referenceUris, ...o.referenceUris])),
        canonicalTraitTokens: o.canonicalTraitTokens.length > 0 ? o.canonicalTraitTokens : u.canonicalTraitTokens,
        metadata: u.metadata || o.metadata ? { ...u.metadata ?? {}, ...o.metadata ?? {} } : void 0
      })
    );
    if (r >= 0 && JSON.stringify(i[r]) === JSON.stringify(d[r]))
      return i[r];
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
    const o = hn.parse(e), a = jd.parse(s), i = this.getAuthoritativeProject(), r = [
      ...(i.assetReferences ?? []).filter((h) => h.id !== o.id),
      o
    ], d = [
      ...(i.consistencyLocks ?? []).filter((h) => h.id !== a.id),
      a
    ], c = ta(r, d, {
      clipId: i.selectedClipId ?? void 0
    }), u = c.valid ? sa(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${o.name} (${a.scope})`,
      apply: (h) => ({
        ...h,
        revision: m,
        assetReferences: r,
        consistencyLocks: d
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = u, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: u };
  }
  upsertVoiceProfile(e) {
    const s = rp(e), a = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== s.id),
      s
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${s.displayName}`,
      apply: (r) => ({
        ...r,
        revision: i,
        voiceProfiles: a
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), s;
  }
  updateAudioMixSpec(e = -14, s = {}) {
    const o = vo(e, s), a = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${o.targetLufs} LUFS`,
      apply: (i) => ({
        ...i,
        revision: a,
        audioMixSpec: {
          ...o,
          ducking: {
            ...o.ducking,
            dialogueTrackIds: [...o.ducking.dialogueTrackIds],
            bgmTrackIds: [...o.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(e, s) {
    const o = Od.parse(e), a = Nd.parse(s), i = this.getAuthoritativeProject(), r = o.fps, d = Math.max(1, Math.round(r)), c = i.nodeGraphs[0]?.id ?? null, u = vn.find(
      (E) => E.id === o.recommendedLutId
    ), m = u && !i.luts.some((E) => E.id === u.id) ? [...i.luts, u] : [...i.luts], h = m.some(
      (E) => E.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, S = i.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (te) => te.kind === "lut_3d" ? { ...te, params: { ...te.params, lutId: h } } : te
      )
    })), B = uo[0], k = /* @__PURE__ */ new Map();
    for (const E of [...B.assets, ...i.assetReferences ?? []])
      k.set(E.id, E);
    const v = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && k.set(v, {
      id: v,
      kind: "brand_palette",
      name: `${a.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${o.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${a.targetBrandName} brand look`,
        `${o.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...o.dominantPaletteHex]
    });
    for (const E of a.targetAssetIds)
      k.has(E) || k.set(E, {
        id: E,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${E})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${E}.png`],
        framingAnchor: "product_hero"
      });
    const x = [...k.values()], w = /* @__PURE__ */ new Map();
    for (const E of i.consistencyLocks ?? [])
      w.set(E.id, E);
    for (const E of a.targetAssetIds) {
      const te = `lock_brand_${E}`;
      w.set(te, {
        id: te,
        assetId: E,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    o.dominantPaletteHex.length > 0 && w.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const C = [...w.values()], _ = oa({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), j = [
      ...(i.voiceProfiles ?? []).filter((E) => E.id !== _.id),
      _
    ], G = vo(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let L = 0;
    const l = o.shots.map((E) => {
      const te = Math.max(1, Math.round(E.durationSec * d)), je = {
        id: `clip_rep_${E.shotIndex + 1}`,
        name: `${String(E.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${E.framing} (${E.cameraMotion})`,
        sourceRange: ze(
          ce(0, r),
          ce(te, r)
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
      return L += te, je;
    }), ee = Math.max(
      d,
      L > 0 ? L : Math.round(o.durationSec * d)
    ), O = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * d)
    ), H = [];
    let K = 0;
    for (let E = 0; E < ee; E += O)
      H.push({
        id: `beat_rep_${K + 1}`,
        time: ce(E, r),
        strength: K % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(K / 4),
        beatIndex: K % 4,
        isDownbeat: K % 4 === 0
      }), K += 1;
    let he = 0;
    const ve = o.shots.map((E) => {
      const te = Math.max(1, Math.round(E.durationSec * d)), Ee = {
        id: `cue_rep_${E.shotIndex + 1}`,
        range: ze(
          ce(he, r),
          ce(te, r)
        ),
        text: E.onScreenText ?? E.voiceoverLine ?? E.visualSummary
      };
      return he += te, Ee;
    }), ke = i.tracks.map((E) => {
      if (E.id === "trk_v1" && l.length > 0)
        return { ...E, clips: l };
      if (E.kind === "audio" && E.clips.length > 0) {
        const te = E.clips[0];
        return {
          ...E,
          name: `A1 Brand Bed (${Math.round(o.estimatedBpm)} BPM)`,
          clips: [
            {
              ...te,
              timelineStart: ce(0, r),
              sourceRange: ze(
                ce(0, r),
                ce(ee, r)
              ),
              beatMarkers: H
            }
          ]
        };
      }
      return E.kind === "subtitle" && ve.length > 0 ? {
        ...E,
        clips: [
          gs.parse({
            ...E.clips[0] ?? {
              id: `clip_captions_${E.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: ce(0, r),
            sourceRange: ze(
              ce(0, r),
              ce(ee, r)
            ),
            subtitleCues: ve
          })
        ]
      } : E;
    }), re = ta(x, C, {
      clipId: l[0]?.id
    }), Ae = re.valid ? sa(re, { tier: "builtin_baseline" }) : null, xe = this.allocateNextRevision(), D = {
      ...i,
      name: `${a.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: xe,
      settings: {
        ...i.settings,
        fps: r
      },
      luts: m,
      nodeGraphs: S,
      tracks: ke,
      selectedClipId: l[0]?.id ?? i.selectedClipId,
      playhead: ce(0, r),
      assetReferences: x,
      consistencyLocks: C,
      voiceProfiles: j,
      audioMixSpec: {
        ...G,
        ducking: {
          ...G.ducking,
          dialogueTrackIds: [...G.ducking.dialogueTrackIds],
          bgmTrackIds: [...G.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: o,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => D
    }), this.publishedRevision = xe, this.playhead = D.playhead, this.selectedClipId = D.selectedClipId ?? null, this.lastCompiledReferencePack = Ae, this.lastTimelineError = null, this.emit(), {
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
    const s = this.getAuthoritativeProject(), o = uo.find((D) => D.id === e.assetPackId) ?? uo[0], a = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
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
    }), S = oa({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), B = [
      ...(s.voiceProfiles ?? []).filter((D) => D.id !== S.id),
      S
    ], k = vo(a, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? s.luts[0]?.id ?? null, x = v !== null ? vn.find((D) => D.id === v) : void 0, w = x && !s.luts.some((D) => D.id === x.id) ? [...s.luts, x] : [...s.luts], C = v !== null && w.some((D) => D.id === v) ? s.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: v } } : E
      )
    })) : s.nodeGraphs, _ = s.settings.fps, j = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), G = ea(j, r, 48e3), L = na({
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
    }), ee = e.creativeBrief.trim() || s.name;
    let O = {
      ...s,
      luts: w,
      nodeGraphs: C,
      tracks: l,
      assetReferences: u,
      consistencyLocks: m,
      voiceProfiles: B,
      audioMixSpec: {
        ...k,
        ducking: {
          ...k.ducking,
          dialogueTrackIds: [...k.ducking.dialogueTrackIds],
          bgmTrackIds: [...k.ducking.bgmTrackIds]
        }
      }
    };
    const H = O.tracks.find((D) => D.kind === "video");
    let K = 0;
    H && !H.locked && H.clips.length > 0 && (K = ia(O, {
      trackId: H.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_))
    }).cuts.length, O = aa(O, {
      trackId: H.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_)),
      tier: h.tier
    }));
    const he = O.tracks.find((D) => D.kind === "subtitle"), ve = O.tracks.find((D) => D.kind === "audio");
    if (he && !he.locked && he.clips[0] && ve?.clips[0]) {
      const D = ee.split(/[.!?。\n]+/).map((te) => te.trim()).filter((te) => te.length > 0), E = cp({
        scriptLines: D.length > 0 ? D : [ee],
        audioDurationSec: j,
        fps: _,
        videoTrackId: H?.id ?? "trk_v1",
        videoClipId: H?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ve.id,
        audioClipId: ve.clips[0].id
      });
      E.ok && (O = lp(O, {
        trackId: he.id,
        clipId: he.clips[0].id,
        alignment: E
      }));
    }
    const ke = this.allocateNextRevision(), re = {
      ...O,
      revision: ke
    };
    this.history.execute({
      label: `One-Click rough-cut (${h.tier}, ${a} LUFS)`,
      apply: () => re
    }), this.publishedRevision = ke, this.lastCompiledReferencePack = h.pack;
    const Ae = {
      detectedBeats: L.markers.length,
      estimatedBpm: Math.round(L.estimatedBpm || r),
      snappedCuts: K,
      elapsedMs: Number(L.elapsedMs.toFixed(2)),
      tier: h.tier
    };
    this.lastBeatSnapReport = Ae, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const xe = It(re);
    return {
      ok: !0,
      tier: h.tier,
      referencePack: h.pack,
      beatReport: Ae,
      targetLufs: a,
      voiceProfileId: S.id,
      invariantsValid: xe.valid,
      message: `Rough-cut ready via ${h.tier} (${L.markers.length} beats, ${K} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), o = s.settings.fps, a = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, i = s.tracks.find((j) => j.kind === "video"), r = s.tracks.filter((j) => j.kind === "audio"), d = r[0], c = r.find((j) => j.locked), u = r.reduce(
      (j, G) => j + G.clips.reduce((L, l) => L + l.beatMarkers.length, 0),
      0
    );
    if (i?.locked || c)
      return this.lastTimelineError = i?.locked && c ? `视频轨「${i.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: u,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!d?.clips.some((j) => j.beatMarkers.length > 0);
    let h = s, S = u, B = a, k = 0;
    if (!m || e.redetect) {
      const j = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), G = ea(j, a, 48e3), L = na({
        samples: G,
        sampleRateHz: 48e3,
        fps: o
      });
      S = L.markers.length, B = Math.round(L.estimatedBpm || a), k = Number(L.elapsedMs.toFixed(2)), h = {
        ...h,
        tracks: h.tracks.map((l) => {
          if (l.kind !== "audio" || l.locked || l.clips.length === 0)
            return l;
          const ee = l.clips[0];
          return {
            ...l,
            clips: [
              { ...ee, beatMarkers: [...L.markers] },
              ...l.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = h.tracks.find((j) => j.kind === "video");
    let x = 0;
    v && !v.locked && v.clips.length > 0 && (x = ia(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, h = aa(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const w = this.allocateNextRevision(), C = {
      ...h,
      revision: w
    };
    this.history.execute({
      label: `Snap ${x} cuts to ${B} BPM beats`,
      apply: () => C
    }), this.publishedRevision = w;
    const _ = {
      detectedBeats: S,
      estimatedBpm: B,
      snappedCuts: x,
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
    const s = this.getAuthoritativeProject(), o = Os(s);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = uo[0], i = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...a.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...a.locks], d = await this.consistencyEngine.compile({
      assets: i,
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
    }, S = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${o.id}`,
      apply: (B) => ({
        ...B,
        revision: S,
        assetReferences: i,
        consistencyLocks: r,
        tracks: B.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (v) => v.id !== o.id ? v : {
              ...v,
              takes: [...v.takes, h]
            }
          )
        }))
      })
    }), this.publishedRevision = S, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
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
    const s = Lp(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Fp(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), o = s.reports[da];
    if (o) {
      const a = o.diagnostics.hostStatus, i = o.diagnostics.platform, r = o.diagnostics.version, d = o.diagnostics.aerenderPath, c = o.diagnostics.remoteNodeHealthy, u = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: u,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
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
    const a = this.getAuthoritativeProject(), i = o.targetClipId !== void 0 ? o.targetClipId : a.selectedClipId ?? null, r = o.targetTrackId ?? a.tracks.find((S) => S.clips.some((B) => B.id === i))?.id ?? a.tracks.find((S) => S.kind === "video")?.id, c = await new dp({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: a.id,
      request: e,
      providers: s,
      ...r ? { targetTrackId: r } : {},
      ...i ? { targetClipId: i } : {},
      mockMode: o.mockMode,
      allowMockFallback: o.allowMockFallback ?? !0,
      timeoutMs: o.timeoutMs
    }), u = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const S of c.results) {
      const B = `take_${S.variant.id}`;
      if (m[S.variant.id] = {
        isMock: S.isMock,
        takeId: B,
        ...S.resolution ? {
          resolution: `${S.resolution.width}x${S.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: S.fallbackUsed
      }, S.variant.status === "succeeded" && i) {
        const k = up(S, c.batch, {
          takeId: B
        });
        u.push(
          pp({
            take: k,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (S) => ({
        ...S,
        revision: h,
        generationBatches: [c.batch, ...S.generationBatches],
        tracks: i && u.length > 0 ? S.tracks.map((B) => ({
          ...B,
          clips: B.clips.map(
            (k) => k.id !== i ? k : {
              ...k,
              takes: [...k.takes, ...u]
            }
          )
        })) : S.tracks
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
    return hp({
      template: e,
      hostDiscovery: eh(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, o = {}) {
    const a = this.getAuthoritativeProject(), i = typeof s == "string" ? th(s, a) : s;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        da,
        {
          operation: "render",
          template: i,
          params: o.params ?? this.aeParamValues,
          preferredMode: o.preferredMode,
          allowAiVfxFallback: o.allowAiVfxFallback,
          hasNativeFallbackMapping: o.hasNativeFallbackMapping,
          fallbackNativeTemplateId: o.fallbackNativeTemplateId,
          width: a.settings.width,
          height: a.settings.height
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
    const s = this.getAuthoritativeProject(), o = mp({
      ...e,
      project: s
    });
    if (!o.ok || !o.applied)
      return o;
    const a = this.allocateNextRevision(), i = {
      ...o.project,
      revision: a,
      tracks: o.project.tracks.map(
        (d) => d.id !== o.trackId ? d : {
          ...d,
          clips: d.clips.map(
            (c) => c.id !== o.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Yp
              }
            }
          )
        }
      )
    };
    this.history.execute({
      label: `AE round-trip ${o.provenance.compId} onto ${o.clipId}`,
      apply: () => i
    }), this.publishedRevision = a, this.lastTimelineError = null;
    const r = us(s, i);
    return r && this.choreographer.startChoreography(
      r,
      this.resolveChoreographyActor(s, i, {
        botId: e.authorBotId ?? (e.actor !== "human-workbench" && e.actor !== "orca-plugin" ? e.actor : void 0),
        displayName: e.authorDisplayName,
        preferredRole: "edit-export-bot"
      }),
      !1
    ), this.syncChoreographerLiveState(i), this.emit(), {
      ...o,
      project: i
    };
  }
  // ---------------------------------------------------------------------------
  // Multi-Timeline Management (Item #1217 Pillars 1 & 2 — Atomic Undo/Redo)
  // ---------------------------------------------------------------------------
  runMultiTimelineMutation(e, s, o = !0) {
    const a = this.getAuthoritativeProject();
    let i;
    try {
      i = s(a);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const r = this.allocateNextRevision(), d = Je({
      ...i,
      revision: r,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.history.execute(
      {
        label: e,
        apply: () => d
      },
      a
    ), this.publishedRevision = r, o && (this.selectedClipId = d.selectedClipId ?? null, this.playhead = { ...d.playhead }), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (s) => Ia(s, e)
    );
  }
  duplicateTimeline(e = Ct(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (o) => Sa(o, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return Ct(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (o) => ka(o, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (o) => Ca(o, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => Pa(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (o) => $d(o, e, s)
    );
  }
  setProjectAspectRatio(e, s) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(s) || s <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${s}`,
      (o) => Je({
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
    let a;
    try {
      a = s(o);
    } catch (d) {
      if (d instanceof hs)
        return this.lastTimelineError = d.message, this.emit(), !1;
      throw d;
    }
    if (a.revision === o.revision)
      return !1;
    const i = this.allocateNextRevision(), r = {
      ...a,
      revision: i
    };
    return this.history.execute(
      {
        label: e,
        apply: () => r
      },
      o
    ), this.publishedRevision = i, r.selectedClipId !== o.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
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
      (s) => yn(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => yn(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => yn(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (o) => Oa(o, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => Qp(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (o) => Jp(o, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (o) => Xp(o, e));
    if (s) {
      const o = Os(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => Bn(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const o = this.history.current.settings.fps, a = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (i) => Bn(i, e, ce(a, o))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((u) => u.kind === "video").length + 1;
    let a = `trk_v${o}`, i = o;
    for (; e.tracks.some((u) => u.id === a); )
      i += 1, a = `trk_v${i}`;
    const r = {
      id: a,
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
    let a = `trk_a${o}`, i = o;
    for (; e.tracks.some((u) => u.id === a); )
      i += 1, a = `trk_a${i}`;
    const r = {
      id: a,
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
        const a = o.settings.fps, i = o.tracks.find((k) => k.id === e);
        if (!i)
          throw new hs(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new hs(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && s.kind !== "audio")
          throw new hs(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && s.kind === "audio")
          throw new hs(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(s.durationFrames)
        );
        let d = Math.max(0, Math.round(s.atFrame)), c = o;
        if (s.mode === "append") {
          let k = 0;
          for (const v of i.clips)
            k = Math.max(
              k,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          d = k;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((v) => {
          const x = v.timelineStart.value, w = x + v.sourceRange.duration.value;
          return x < d + r && w > d;
        }) && (c = {
          ...o,
          tracks: o.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > d ? {
                ...x,
                timelineStart: ce(
                  x.timelineStart.value + r,
                  a
                )
              } : x)
            }
          )
        });
        const u = /* @__PURE__ */ new Set();
        for (const k of c.tracks)
          for (const v of k.clips) u.add(v.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let h = m, S = 2;
        for (; u.has(h); )
          h = `${m}_${S}`, S += 1;
        const B = {
          id: h,
          name: s.label,
          sourceRange: ze(
            ce(0, a),
            ce(r, a)
          ),
          timelineStart: ce(d, a),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: ze(
              ce(0, a),
              ce(r, a)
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
        return $s(c, e, B);
      }
    );
  }
  moveClip(e, s, o, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${o.value}`,
      (i) => wa(i, e, s, o, a)
    );
  }
  trimClip(e, s, o) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${o.value}`,
      (a) => yo(a, e, s, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => fp(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => gp(s, e)
    );
  }
  upsertSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${s}`,
      (a) => yp(a, e, s, o)
    );
  }
  deleteSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${s}`,
      (a) => vp(a, e, s, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, o) {
    const a = Dd.parse(o), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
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
              (h) => h.id === s && h.kind === "color_grade" ? { ...h, params: a } : h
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
    const r = o ? Ra.parse(o) : void 0, d = this.allocateNextRevision();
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
    const r = Aa.parse(s), d = ja(r), c = Ea.parse({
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
          clips: h.clips.map((S) => S.id !== e ? S : {
            ...S,
            metadata: {
              ...S.metadata ?? {},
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
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.metadata?.commercialMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((r) => ({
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
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a strict Zod-validated 3D Motion & Postprocessing scene (`clip.motion3D` +
   * `clip.postprocessing`) onto a clip with full undo/redo history support.
   */
  applyMotion3DScene(e, s) {
    if (!this.history.current.tracks.flatMap((d) => d.clips).find((d) => d.id === e)) return !1;
    const i = Ta.parse(s), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((u) => u.id !== e ? u : {
            ...u,
            motion3D: i,
            postprocessing: i.postprocessing
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.motion3D && !o.postprocessing)
      return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((d) => {
            if (d.id !== e) return d;
            const c = { ...d };
            return delete c.motion3D, delete c.postprocessing, c;
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Item #809 Phase C: Attaches a strict Zod-validated declarative math/formula/architecture
   * explainer scene (`clip.mathExplainer`) onto a clip with full undo/redo history support.
   */
  applyMathExplainerScene(e, s) {
    if (!this.history.current.tracks.flatMap((d) => d.clips).find((d) => d.id === e)) return !1;
    const i = Ud.parse(s), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((u) => u.id !== e ? u : {
            ...u,
            mathExplainer: i
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.mathExplainer)
      return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((r) => ({
          ...r,
          clips: r.clips.map((d) => {
            if (d.id !== e) return d;
            const c = { ...d };
            return delete c.mathExplainer, c;
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated programmatic generator template (`Motion Canvas` MIT)
   * onto a clip's metadata for deterministic Straight-Alpha preview & FFmpeg export.
   */
  applyProgrammaticMotionTemplate(e, s, o) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const r = Ld.parse(s), d = bp(r), c = Fd.parse({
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
          clips: h.clips.map((S) => S.id !== e ? S : {
            ...S,
            metadata: {
              ...S.metadata ?? {},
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
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.metadata?.programmaticMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        tracks: i.tracks.map((r) => ({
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
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, s, o, a) {
    const i = Math.min(
      1,
      Math.max(0, Number.isFinite(a) ? a : 1)
    ), r = this.history.current, d = r.nodeGraphs.find((h) => h.id === e), c = d?.nodes.find((h) => h.id === s && h.kind === "lut_3d");
    if (!d || !c || c.kind !== "lut_3d")
      return !1;
    const u = o !== null && !r.luts.some((h) => h.id === o) ? vn.find((h) => h.id === o) : void 0;
    if (o !== null && !r.luts.some((h) => h.id === o) && !u)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (h) => ({
        ...h,
        revision: m,
        luts: u && !h.luts.some((S) => S.id === u.id) ? [...h.luts, u] : h.luts,
        nodeGraphs: h.nodeGraphs.map(
          (S) => S.id !== e ? S : {
            ...S,
            nodes: S.nodes.map(
              (B) => B.id === s && B.kind === "lut_3d" ? {
                ...B,
                params: { lutId: o, intensity: i }
              } : B
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  updateVisualBible(e) {
    const a = {
      ...this.history.current.visualBible ?? {},
      ...e,
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }, i = this.allocateNextRevision();
    return this.history.execute({
      label: a.locked ? "Lock Visual Bible" : "Update Visual Bible",
      apply: (r) => ({
        ...r,
        revision: i,
        visualBible: a
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  updateClipInspectParam(e, s, o) {
    const i = this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e);
    if (!i) return !1;
    const r = Array.isArray(i.metadata?.inspectParams) ? i.metadata.inspectParams : Array.isArray(i.metadata?.motionInspectParams) ? i.metadata.motionInspectParams : null;
    if (!r) return !1;
    const d = r.map(
      (h) => h && typeof h == "object" && h.name === s ? { ...h, value: o } : h
    ), c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString(), m = (h) => h.map((S) => ({
      ...S,
      clips: S.clips.map(
        (B) => B.id !== e ? B : {
          ...B,
          metadata: {
            ...B.metadata ?? {},
            inspectParams: d
          }
        }
      )
    }));
    return this.history.execute({
      label: `Patch motion param ${s}`,
      apply: (h) => {
        const S = m(h.tracks), B = h.activeTimelineId ?? h.timelines?.[0]?.id, k = h.timelines?.length ? h.timelines.map(
          (v) => v.id === B ? {
            ...v,
            tracks: m(v.tracks),
            updatedAt: u
          } : v
        ) : h.timelines;
        return {
          ...h,
          revision: c,
          tracks: S,
          ...k ? { timelines: k } : {}
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  applyWave4Project(e, s = "去气口/字幕剪辑") {
    const o = this.allocateNextRevision(), a = Math.max(1, e.settings?.fps ?? this.playhead.rate ?? 24);
    let i = 0;
    for (const h of e.tracks)
      for (const S of h.clips) {
        const B = kt(S.timelineStart) + kt(S.sourceRange.duration);
        B > i && (i = B);
      }
    const r = Math.max(0, kt(this.playhead)), d = i > 0 ? Math.max(0, i - 1 / a) : 0, c = Math.max(0, Math.min(r, d)), u = ce(Math.round(c * a), a), m = {
      ...e,
      revision: Math.max(o, e.revision),
      playhead: u
    };
    this.history.execute({
      label: s,
      apply: () => m
    }), this.playhead = u, this.selectedClipId && !m.tracks.some((h) => h.clips.some((S) => S.id === this.selectedClipId)) && (this.selectedClipId = m.selectedClipId ?? null), this.publishedRevision = m.revision, this.lastTimelineError = null, this.emit();
  }
  toggleNodeEnabled(e, s, o) {
    const i = this.history.current.nodeGraphs.find((u) => u.id === e), r = i?.nodes.find((u) => u.id === s);
    if (!i || !r)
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
    const o = this.getAuthoritativeProject(), a = this.allocateNextRevision(), i = `exp_${e}_${o.exportManifests.length + 1}`, r = Pp(
      { ...o, revision: a },
      e,
      {
        ...s,
        id: i,
        provider: this.exportProvider
      }
    ), d = _n(
      {
        ...o,
        revision: a,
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
        revision: a,
        exportManifests: [...c.exportManifests, r]
      })
    }), this.publishedRevision = a, this.lastExportPreview = d, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${d.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${d.fileName}).`, this.lastTimelineError = null, this.emit(), r;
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
    const o = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${s}」`,
      apply: (i) => ({
        ...i,
        name: s,
        revision: o,
        updatedAt: a
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const s = this.getAuthoritativeProject(), o = Hd(s, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const i = o.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", c = Ye[d], u = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: d,
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      summaryZh: i.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: i.patchId
    }, m = {
      botId: i.authorBotId,
      role: d,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: r,
      ttlMs: 8e3
    }, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${u.summaryZh}`,
      apply: (S) => {
        const B = (S.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== i.patchId
        ), k = (S.botPresence ?? []).filter(
          (x) => x.botId !== m.botId
        ), v = (S.botActions ?? []).slice(-49);
        return {
          ...S,
          revision: h,
          updatedAt: r,
          pendingBotPatches: [...B, i],
          botPresence: [...k, m],
          botActions: [...v, u],
          ...S.orcaConnection ? {
            orcaConnection: {
              ...S.orcaConnection,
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
    const a = (/* @__PURE__ */ new Date()).toISOString(), i = {
      ...o,
      mode: "human_confirmed_apply",
      expectedRevision: s.revision
    };
    let r;
    try {
      r = Gd(s, i, {
        timestamp: a
      });
    } catch (k) {
      const v = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = v, this.emit(), { ok: !1, error: v };
    }
    const d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = Ye[d], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: d,
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), h = r.pendingBotPatches ?? [], S = {
      ...r,
      revision: m,
      updatedAt: a,
      botPresence: (r.botPresence ?? []).filter(
        (k) => k.botId !== o.authorBotId && k.status !== "idle"
      ),
      botActions: [...(r.botActions ?? []).slice(-49), u],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
          liveSyncPhase: h.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: a
        }
      } : {}
    };
    this.history.execute({
      label: `采纳 Bot 提案：${o.summaryZh ?? e}`,
      apply: () => S
    }), this.publishedRevision = m, this.lastTimelineError = null;
    const B = us(s, S);
    return B && this.choreographer.startChoreography(
      B,
      this.resolveChoreographyActor(s, S, {
        botId: o.authorBotId
      }),
      !1
    ), this.syncChoreographerLiveState(S), this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((i) => i.patchId === e))
      return !1;
    const o = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: o,
        updatedAt: a,
        pendingBotPatches: (i.pendingBotPatches ?? []).filter(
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
    const a = (/* @__PURE__ */ new Date()).toISOString(), i = `${o.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
      ...o,
      patchId: i,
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
        updatedAt: a,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((u) => u.patchId !== e),
          r
        ]
      })
    }), this.publishedRevision = d, this.emit(), r;
  }
  setBotPresence(e, s) {
    const o = e.map(
      (d) => Kd.parse(d)
    ), a = s ? zd.parse(s) : void 0, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: a ? `Bot 动态：${a.summaryZh}` : "更新多 Bot 在线指针",
      apply: (d) => ({
        ...d,
        revision: i,
        updatedAt: r,
        botPresence: o,
        ...a ? {
          botActions: [
            ...(d.botActions ?? []).slice(-49),
            a
          ]
        } : {}
      })
    }), this.publishedRevision = i, this.emit();
  }
  setOrcaConnection(e, s = !0) {
    const o = this.getAuthoritativeProject(), a = o.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, i = Vd.parse({
      ...a,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), r = this.allocateNextRevision(), d = (c) => c.id === o.id ? { ...c, revision: r, orcaConnection: {
      ...i,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: i.lastSyncAtIso
    } } : c;
    s ? this.history.execute({ label: `更新 Orca 协同状态 (${i.liveSyncPhase})`, apply: d }) : this.history.patchSnapshots(d), this.publishedRevision = r, this.emit();
  }
  setGitHubBinding(e) {
    const s = Zd.parse(e), o = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${s.status})`,
      apply: (a) => ({
        ...a,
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
    const s = Date.now(), o = e?.templateId ?? "brand-15s-flagship", a = e?.promptZh ?? (o === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : o === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: a,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: o === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: o === "tech-unboxing-15s" ? 128 : 120
    });
    const i = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = i.tracks.find((k) => k.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", u = d[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Ye["director-bot"].displayNameZh,
        colorHex: Ye["director-bot"].colorHex,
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
        displayNameZh: Ye["visual-grade-bot"].displayNameZh,
        colorHex: Ye["visual-grade-bot"].colorHex,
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
        displayNameZh: Ye["audio-beat-bot"].displayNameZh,
        colorHex: Ye["audio-beat-bot"].colorHex,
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
        displayNameZh: Ye["edit-export-bot"].displayNameZh,
        colorHex: Ye["edit-export-bot"].colorHex,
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
    ], S = this.allocateNextRevision(), B = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: S,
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
        expectedRevision: S,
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
        expectedRevision: S,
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
        revision: S,
        updatedAt: r,
        botPresence: m,
        botActions: [...(k.botActions ?? []).slice(-46), ...h],
        pendingBotPatches: B
      })
    }), this.publishedRevision = S, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: B.map((k) => k.patchId),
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
    const a = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let r;
    if (s.includes("暖") || s.includes("冷") || s.includes("亮") || s.includes("暗") || s.includes("调色") || s.includes("电影") || s.includes("对比") || s.includes("饱和") || o.includes("warm") || o.includes("cool") || o.includes("color") || o.includes("grade")) {
      const c = s.includes("冷") || o.includes("cool"), u = s.includes("亮") || o.includes("bright");
      r = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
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
        patchId: i,
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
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
        patchId: i,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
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
      const c = a.tracks.find((u) => u.kind === "video")?.clips[0] ?? null;
      r = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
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
      schemaVersion: Wd,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: a.id,
      expectedRevision: a.revision,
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
    const s = ds.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(s);
      return;
    }
    this.mergeExternalProjectDocumentInternal(s, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, s) {
    const o = this.getAuthoritativeProject(), a = /* @__PURE__ */ new Map();
    for (const k of o.pendingBotPatches ?? [])
      a.set(k.patchId, k);
    for (const k of e.pendingBotPatches ?? [])
      a.set(k.patchId, k);
    const i = /* @__PURE__ */ new Map();
    for (const k of o.botPresence ?? [])
      i.set(k.botId, k);
    for (const k of e.botPresence ?? [])
      i.set(k.botId, k);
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
      const x = new Set(k.clips.map((C) => C.id)), w = v.clips.filter(
        (C) => !x.has(C.id)
      );
      return w.length === 0 ? k : {
        ...k,
        clips: [...k.clips, ...w]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, S = ds.parse({
      ...s.preserveLocalTracks ? o : e,
      revision: h,
      tracks: m,
      botPresence: Array.from(i.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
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
    if (!this.hasMeaningfulExternalSyncDiff(o, S)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = S), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(o, S) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => S
    }) : this.history.patchSnapshots((k) => k === o ? S : k), this.publishedRevision = h, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = S, this.projectLoadEpoch++, this.projectChatEpoch++);
    const B = us(o, S);
    B && this.choreographer.startChoreography(
      B,
      this.resolveChoreographyActor(o, S),
      !1
    ), this.syncChoreographerLiveState(S), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return qd(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), o = Qd(s, e);
    return o.ok && (this.history.execute({
      label: `收到时间线提案：${o.proposal.actionBubbleZh}`,
      apply: () => ({
        ...o.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), o;
  }
  applyTimelineEditProposal(e, s = "human-workbench") {
    const o = this.getAuthoritativeProject(), a = (o.pendingTimelineProposals ?? []).find(
      (h) => h.proposalId === e
    ), i = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, r = Jd(o, {
      proposalId: e,
      expectedRevision: o.revision,
      actor: i.actor,
      needsMeApproved: i.needsMeApproved,
      ...i.approvedDecisionId !== void 0 ? { approvedDecisionId: i.approvedDecisionId } : {}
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
    const m = us(o, c);
    return m && this.choreographer.startChoreography(
      m,
      this.resolveChoreographyActor(o, c, {
        botId: a?.botId ?? (i.actor !== "human-workbench" ? i.actor : void 0)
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
    for (const a of o)
      s?.has(a.proposalId) || a.requiresNeedsMe || a.appliedToMainTrack || a.operations.some((i) => i.op === "ripple_delete_clip") || this.applyTimelineEditProposal(a.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const o = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (i) => i.proposalId === e
    );
    if (!o) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: a,
        pendingTimelineProposals: (i.pendingTimelineProposals ?? []).filter(
          (r) => r.proposalId !== e
        ),
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== o.needsMeDecisionId && r.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = a, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, s) {
    const o = Xd.parse(e), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (m) => ({
        ...m,
        revision: a,
        updatedAt: i,
        permissionMode: o
      })
    }), this.publishedRevision = a, this.emit(), !(o === "generate_without_asking" || o === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(o)).then(() => {
      }) : Promise.resolve();
    const d = this.getAuthoritativeProject().id, c = this.projectChatEpoch, u = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(d, c)) return !1;
        const S = this.getAuthoritativeProject().permissionMode;
        return S === "generate_without_asking" || S === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(o)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const h = [...this.getCollaborationRoom().messages];
      for (const S of h) {
        if (!m()) break;
        const B = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === S.messageId
        ), k = B?.turnTrace?.actionExecution;
        if (!B || !k || (B.messageId.startsWith("msg_orca_history_") || B.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(B.messageId)) continue;
        if ((k.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          B.messageId,
          s,
          m
        ), !m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === S.messageId
        ), w = x?.turnTrace?.actionExecution;
        if (x && w?.pendingActions && ut(w) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(d, w.batchKey),
          x
        ) && (!w.pendingActions.some(
          (_) => _.type === "import_local_media"
        ) || s?.importMedia || s?.prepareMedia))
          try {
            await this.applyChatActions(
              x,
              w,
              w.pendingActions,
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
    const a = this.getAuthoritativeProject(), i = a.collaborationRoom?.messages.find((c) => c.messageId === e), r = i?.turnTrace?.actionExecution;
    if (!i || !r || !r.pendingMediaAuthorizations?.length) return;
    const d = this.collectMessageBatchLockKeys(a.id, i, r.batchKey);
    if (this.tryAcquireBatchLocks(d))
      try {
        const c = [...r.pendingMediaAuthorizations ?? []];
        for (const u of c) {
          if (!o()) break;
          const m = this.findConvergedCollaborationMessage(e, i.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((k) => k.messageId === e), h = m?.turnTrace?.actionExecution;
          if (!m || !h || !h.pendingMediaAuthorizations?.some((k) => k.requestId === u.requestId))
            continue;
          const S = {
            type: "import_local_media",
            filePath: u.filePath,
            targetTrack: u.targetTrack,
            startFrame: u.startFrame,
            startSec: u.startSec,
            title: u.title,
            ...u.replaceTrack !== void 0 ? { replaceTrack: u.replaceTrack } : {}
          }, B = (k, v = !0) => {
            const x = this.getAuthoritativeProject(), w = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((G) => G.messageId === m.messageId) ?? m, C = w.turnTrace?.actionExecution ?? h, _ = v ? (C.pendingMediaAuthorizations ?? []).filter((G) => G.requestId !== u.requestId) : C.pendingMediaAuthorizations ?? [], j = (C.pendingActions?.length ?? 0) + _.length;
            this.commitChatActions(x, w, {
              ...C,
              pendingMediaAuthorizations: _,
              proposalCount: j,
              skippedCount: C.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...C.warnings ?? [], k])],
              status: C.appliedCount > 0 ? "applied" : j > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const k = await s.prepareMedia(S, h.batchKey).catch((v) => ({
              error: v instanceof Error ? v.message : "无法核验本机素材。"
            }));
            if (!o()) break;
            if ("error" in k) {
              B(k.error, !0);
              continue;
            }
            if ("ready" in k && k.ready && s.importMedia) {
              const v = await s.importMedia(k.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!o()) break;
              if (!v.ok) {
                B(v.error, !0);
                continue;
              }
              const x = this.getAuthoritativeProject(), w = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((l) => l.messageId === m.messageId) ?? m, C = w.turnTrace?.actionExecution ?? h;
              if (!C.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const _ = In(
                x,
                [{ action: { ...S, filePath: k.filePath }, media: v.media }],
                u.requestId
              ), j = It(_.project);
              if (!_.appliedCount || !j.valid) {
                B(
                  _.warnings[0] ?? j.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const G = (C.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== u.requestId
              ), L = (C.pendingActions?.length ?? 0) + G.length;
              this.commitChatActions(_.project, w, {
                ...C,
                pendingMediaAuthorizations: G,
                proposalCount: L,
                appliedCount: C.appliedCount + _.appliedCount,
                summaryZh: _.summaryZh,
                status: "applied"
              });
            }
          } catch (k) {
            o() && B(k instanceof Error ? k.message : "无法导入本机素材。", !0);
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
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, Qi(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), o = Yd.parse({
      ...s.budgetGuard ?? eu,
      ...e,
      autoFallbackToAskOnCap: !0
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${o.runCostCapUsd.toFixed(2)} / $${o.projectCostCapUsd.toFixed(2)} / $${o.cycleCostCapUsd.toFixed(2)})`,
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: i,
        budgetGuard: o
      })
    }), this.publishedRevision = a, this.emit(), o;
  }
  updateModelPoolConfig(e) {
    const s = this.getAuthoritativeProject(), o = tu.parse({
      ...s.modelPoolConfig ?? Rn,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${o.enabledModelIds.length} 个云端模型）`,
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: i,
        modelPoolConfig: o
      })
    }), this.publishedRevision = a, this.emit(), o;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const o = this.getAuthoritativeProject().modelPoolConfig ?? Rn;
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
      (i) => su({
        ...i,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), o = ou.parse({
      ...s.autoApprovePolicy ?? nu,
      ...e
    }), a = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: o.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: i,
        autoApprovePolicy: o
      })
    }), this.publishedRevision = a, this.emit(), o;
  }
  planExecution(e) {
    const s = this.getAuthoritativeProject(), o = iu(s, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const a = o.needsMeCard, i = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = ds.parse({
        ...s,
        revision: i,
        updatedAt: r,
        pendingNeedsMeCards: [
          ...(s.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== a.decisionId && c.planId !== o.proposal.planId
          ),
          a
        ]
      });
      return this.activeExecutionPlan = {
        ...o.proposal,
        baseRevision: i
      }, this.history.execute({
        label: `生成前成本预算评估 (${o.proposal.planId})`,
        apply: () => d
      }), this.publishedRevision = i, this.emit(), {
        ...o,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), o;
  }
  approveExecutionPlan(e) {
    const s = this.getAuthoritativeProject(), o = Ji(s, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!o.ok) {
      if (o.replannedProposal && (this.activeExecutionPlan = o.replannedProposal), o.needsMeCard) {
        const h = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${o.code})`,
          apply: (S) => ({
            ...S,
            revision: h,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(S.pendingNeedsMeCards ?? []).filter(
                (B) => B.planId !== e.plan.planId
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
        apply: (S) => ({
          ...S,
          revision: h,
          updatedAt: a,
          pendingNeedsMeCards: (S.pendingNeedsMeCards ?? []).filter(
            (B) => B.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = h, this.emit(), o;
    }
    const i = this.allocateNextRevision(), r = {
      ...s,
      revision: i,
      updatedAt: a,
      ...o.updatedBudgetGuard ? { budgetGuard: o.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (h) => h.planId !== e.plan.planId
      )
    }, d = {
      ...o.approvedPlan,
      baseRevision: i
    }, c = Ji(r, {
      plan: d,
      action: "approve_plan",
      timestampIso: a
    }), u = c.ok && !c.cancelled ? c.approvedPlan : d, m = c.ok && !c.cancelled ? c.approvalToken : o.approvalToken;
    return this.activeExecutionPlan = u, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${u.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = i, this.emit(), {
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
    const s = this.executionRequests, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (i) => {
      if (i.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const r = o.get(i.stepId) ?? e(i, s.find((u) => u.stepId === i.stepId));
      o.set(i.stepId, r);
      const { result: d, ledger: c } = await r;
      return c && a.set(i.stepId, c), d;
    }, a);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, a = this.getAuthoritativeProject(), i = await au(a, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return i;
    const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const h of a.stepFingerprintCache ?? [])
      c.set(h.fingerprintSha256, h);
    for (const h of i.newCacheEntries)
      c.set(h.fingerprintSha256, h);
    const u = (a.pendingNeedsMeCards ?? []).filter(
      (h) => h.planId !== o.planId
    ), m = i.needsMeCard ? [...u, i.needsMeCard] : u;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: r,
        updatedAt: d,
        permissionMode: i.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...i.newLedgerEntries.map((S) => s?.get(S.stepId) ?? S)],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            Qi(h.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = r, i.ok && (this.activeExecutionPlan = null), this.emit(), i;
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
        fingerprintSha256: mn({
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
        fingerprintSha256: mn({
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
        fingerprintSha256: mn({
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
    ], a = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (i) => ({
        ...i,
        revision: a,
        updatedAt: s,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: o
      })
    }), this.publishedRevision = a, this.planExecution({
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
    const o = this.getAuthoritativeProject(), a = (o.conflictSessions ?? []).find(
      (h) => h.status === "open" || h.status === "escalated_manual"
    ), i = a && e.length === 1 ? ru(o, a, e[0], s) : cu(o, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...i.session,
      baseRevision: r,
      sourcePatches: i.session.sourcePatches.map((h) => ({
        ...h,
        expectedRevision: r
      })),
      candidates: i.session.candidates.map((h) => ({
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
      i.needsMeCard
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
      ...i,
      session: c
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), s = e.tracks.find((i) => i.kind === "video")?.clips[1]?.id ?? e.tracks.find((i) => i.kind === "video")?.clips[0]?.id ?? "clip_hero", o = {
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
    }, a = {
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
    return this.triggerMultiBotConflict([o, a], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const s = this.getAuthoritativeProject(), o = lu(s, e);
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
                sourcePatches: h.sourcePatches.map((S) => ({
                  ...S,
                  expectedRevision: c
                })),
                candidates: h.candidates.map((S) => ({
                  ...S,
                  patchPayload: {
                    ...S.patchPayload,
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
    const a = this.allocateNextRevision(), i = a === o.project.revision ? o.project.conflictAuditLog : (o.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === o.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: a }) : c
    ), r = {
      ...o.project,
      revision: a,
      conflictAuditLog: i
    }, d = i?.[i.length - 1] ?? o.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${o.chosenCandidate.origin})`,
      apply: () => r
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...o,
      auditRecord: d,
      project: r
    };
  }
  rollbackConflictResolution(e) {
    const s = this.getAuthoritativeProject(), o = du(s, e);
    if (!o.ok)
      return o;
    const a = this.allocateNextRevision(), i = {
      ...o.project,
      revision: a
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => i
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...o,
      project: i
    };
  }
  upsertPendingNeedsMeCard(e) {
    const s = uu.parse(e), o = this.getAuthoritativeProject(), a = o.pendingNeedsMeCards ?? [], i = a.findIndex((m) => m.decisionId === s.decisionId), r = i >= 0 ? a.map((m, h) => h === i ? s : m) : [...a, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = o.id;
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
    const o = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), i = s.id;
    this.history.patchSnapshots((r) => r.id !== i ? r : {
      ...r,
      revision: o,
      updatedAt: a,
      pendingNeedsMeCards: (r.pendingNeedsMeCards ?? []).filter(
        (d) => d.decisionId !== e
      )
    }), this.publishedRevision = o, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((i) => i.decisionId === e))
      return;
    const o = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (i) => ({
        ...i,
        revision: o,
        updatedAt: a,
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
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
    return s.collaborationRoom ? s.collaborationRoom : St(
      e.length > 0 ? e : Et(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const o = this.getAuthoritativeProject(), a = o.collaborationRoom ?? St(
      Et(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    ), i = {
      ...a,
      roomMode: s?.roomMode ?? a.roomMode,
      linkedBotIds: s?.linkedBotIds ? [...s.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === o.id ? {
      ...c,
      revision: r,
      updatedAt: d,
      defaultResponderBotId: e,
      linkedBotIds: i.linkedBotIds,
      collaborationRoom: {
        ...i,
        messages: c.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: c.collaborationRoom?.executedActionBatchKeys
      }
    } : c), this.publishedRevision = r, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const s = Array.isArray(e) ? e : [];
    this.discoveredBots = s;
    const o = this.getAuthoritativeProject(), a = o.collaborationRoom, i = { ...St(
      s,
      a?.messages,
      a?.defaultResponderBotId ?? o.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: d } = i, c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === o.id ? {
      ...m,
      revision: c,
      updatedAt: u,
      linkedBotIds: r,
      defaultResponderBotId: d,
      collaborationRoom: {
        ...i,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = c, this.emit(), i;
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
    let a = this.messageActionPayloads.get(e);
    a || (a = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, a)), a.set(s, o);
  }
  getMessageActionPayload(e, s, o) {
    const a = o?.get(s.messageId);
    if (a) return a;
    const i = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (i) return i;
    const r = ho(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return ho(ro(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, o, a = !1) {
    if (!lt(o) || o.senderType !== "bot")
      return;
    const i = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), r = wt(o), d = o.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = a ? co(
      o.senderType,
      o.senderId,
      ro(o.content).displayText || o.content
    ) : void 0, m = s.filter((h) => {
      if (h.messageId === o.messageId || c?.has(h.messageId) || h.senderType !== "bot" || h.senderId !== o.senderId || At(h) || lt(h) || !Cn(h)) return !1;
      const S = h.turnTrace?.turnId;
      if (!!(S && !S.startsWith("side_") && !S.startsWith("msg_orca_history_"))) {
        if (S !== d) return !1;
      } else if (!As(r, wt(h)) || a && u && co(
        h.senderType,
        h.senderId,
        ro(h.content).displayText || h.content
      ) !== u)
        return !1;
      return (Date.parse(h.createdAtIso) || 0) >= i - Vt;
    });
    if (m.length !== 0)
      return m.find((h) => (Date.parse(h.createdAtIso) || 0) >= i) ?? m[0];
  }
  appendCollaborationMessages(e, s = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const a = e.map((h) => bt.parse(h)), i = this.getCollaborationRoom(s), r = this.getAuthoritativeProject().id, d = [];
    for (const h of a) {
      if (lt(h) && h.turnTrace?.state === "working") {
        const S = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...i.messages, ...d],
          h
        );
        if (S) {
          this.markTerminalHistoryPaired(r, S.messageId), this.recordConvergedLinks(r, [{
            fromId: h.messageId,
            fromTurnId: h.turnTrace?.turnId,
            toId: S.messageId,
            toTurnId: S.turnTrace?.turnId,
            fromBatchKey: dt(h),
            toBatchKey: dt(S)
          }]);
          continue;
        }
      }
      d.push(h);
    }
    if (d.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), this.getCollaborationRoom(s);
    const c = {
      ...i,
      messages: [...i.messages, ...d]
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
      const S = h.collaborationRoom ?? St(s, [], h.defaultResponderBotId);
      return {
        ...h,
        updatedAt: m,
        revision: u,
        collaborationRoom: { ...S, messages: [...S.messages, ...d] }
      };
    }), this.publishedRevision = u, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const s = (o) => o.map(({ botId: a, state: i, activeSummary: r, activeChatId: d, activeSessionCount: c, lastActivityAtIso: u }) => ({
      botId: a,
      state: i,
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
    const a = o.messages.find((c) => c.messageId === e);
    if (a) return a;
    const i = this.getAuthoritativeProject().id, r = this.convergedMessageTargets.get(i);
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
    let a = this.convergedBatchAliases.get(e);
    a || (a = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, a));
    const i = (r, d) => {
      if (!r || !d || r === d) return;
      let c = a.get(r);
      c || (c = /* @__PURE__ */ new Set(), a.set(r, c)), c.add(d);
      let u = a.get(d);
      u || (u = /* @__PURE__ */ new Set(), a.set(d, u)), u.add(r);
    };
    for (const r of s)
      o.set(r.fromId, r.toId), r.fromTurnId && !r.fromTurnId.startsWith("side_") && !r.fromTurnId.startsWith("msg_orca_history_") && o.set(`turn:${r.fromTurnId}`, r.toId), i(r.fromBatchKey, r.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...s) {
    const o = /* @__PURE__ */ new Set(), a = [];
    for (const r of s)
      r && !o.has(r) && (o.add(r), a.push(r));
    const i = this.convergedBatchAliases.get(e);
    for (; a.length > 0; ) {
      const r = a.shift(), d = i?.get(r);
      if (d)
        for (const c of d)
          o.has(c) || (o.add(c), a.push(c));
    }
    return [...o];
  }
  isConvergedBatchSettled(e, s, o) {
    if (s.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const a = o?.turnTrace?.actionExecution, i = a?.status, r = ut(a);
    if (i === "skipped" || i === "undone" || i === "applied" && !r)
      return !0;
    const d = e.collaborationRoom?.executedActionBatchKeys;
    return !!(d?.length && i !== "proposed" && !r && s.some((c) => d.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const o = this.getAuthoritativeProject(), a = this.getCollaborationRoom(), i = o.tracks.flatMap(
      (T) => T.clips.map((U) => U.mediaRef.uri)
    ), r = (T) => T.messageId.startsWith("msg_orca_history_") || !!T.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (T) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(T.messageId))
        return !0;
      if (T.senderType !== "bot" || !T.content.trim()) return !1;
      const U = T.turnTrace?.state;
      if (!(U === void 0 || U === "done" || U === "blocked" || U === "interrupted")) return !1;
      const q = wt(T), se = Date.parse(T.createdAtIso) || 0, oe = T.turnTrace?.turnId, ye = !!(oe && !oe.startsWith("side_") && !oe.startsWith("msg_orca_history_"));
      return a.messages.some((X) => {
        if (X.senderType !== "bot" || X.senderId !== T.senderId || !lt(X)) return !1;
        const de = wt(X), ne = X.turnTrace?.startedAtMs ?? (Date.parse(X.createdAtIso) || 0);
        if (X.turnTrace?.state === "working")
          return ye ? oe === X.turnTrace?.turnId : As(de, q) && ne <= se + Vt;
        if (X.turnTrace?.state === "done") {
          const W = X.turnTrace.completedAtMs ?? (Date.parse(X.createdAtIso) || ne);
          return As(de, q) && ne <= se + Vt && se <= W + fa;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const T of e) {
      T.turnTrace?.turnId && c.set(T.messageId, T.turnTrace.turnId);
      const U = T.senderType === "bot" ? "assistant" : T.senderType, z = U === "assistant" ? fn(U, T.content) : null, q = !!(T.readOnlySideChat || T.turnTrace?.turnId?.startsWith("side_")), se = !r(T) || d(T), oe = !q && se && z && z.actions.length === 0 && z.warnings.length === 0 ? gn(z.content, {
        permissionMode: o.permissionMode,
        existingUris: i
      }) : [], ye = T.turnTrace?.actionExecution?.pendingActions?.length ? T.turnTrace.actionExecution.pendingActions : z?.actions.length ? z.actions : oe, X = ho(ye);
      X && u.set(T.messageId, X);
    }
    const m = e.flatMap(({ turnTrace: T, ...U }) => {
      const z = U.senderType === "bot" ? "assistant" : U.senderType, q = U.orcaChatId ?? T?.orcaChatId, se = q ? { orcaChatId: q } : {}, oe = {
        ...q ? { orcaChatId: q } : {},
        ...T?.orcaChatTitle ? { orcaChatTitle: T.orcaChatTitle } : {},
        ...T?.orcaChatEnvironment ? { orcaChatEnvironment: T.orcaChatEnvironment } : {}
      };
      if (!!(U.readOnlySideChat || T?.turnId?.startsWith("side_"))) {
        const W = fn(z, U.content)?.content?.trim();
        if (!W) return [];
        const le = T ? {
          turnId: T.turnId,
          state: T.state,
          toolCalls: T.toolCalls,
          ...T.thinkingSummary ? { thinkingSummary: T.thinkingSummary } : {},
          ...T.activitySteps?.length ? { activitySteps: T.activitySteps } : {},
          ...T.intermediateMedia?.length ? { intermediateMedia: T.intermediateMedia } : {},
          ...T.startedAtMs !== void 0 ? { startedAtMs: T.startedAtMs } : {},
          ...T.completedAtMs !== void 0 ? { completedAtMs: T.completedAtMs } : {},
          ...T.agentStatusDetail ? { agentStatusDetail: T.agentStatusDetail } : {},
          ...oe
        } : void 0;
        return [bt.parse({
          ...U,
          ...se,
          readOnlySideChat: !0,
          content: W,
          ...le ? { turnTrace: le } : {}
        })];
      }
      if (z === "assistant" && s?.proposeActions) {
        const ne = fn(z, U.content), W = T?.actionExecution?.pendingActions ?? ne?.actions ?? [], le = T?.actionExecution?.warnings ?? ne?.warnings ?? [], we = { ...U, turnTrace: T }, tt = !r(we) || d(we), st = ne && tt && W.length === 0 && le.length === 0 ? gn(ne.content, {
          permissionMode: o.permissionMode,
          existingUris: i
        }) : [], pt = W.length > 0 ? W : st;
        if (ne && (pt.length || le.length)) {
          const jt = {
            batchKey: ms(U.messageId, U.messageId),
            appliedCount: 0,
            skippedCount: le.length,
            proposalCount: pt.length,
            summaryZh: pt.length ? "待确认提案" : "未应用时间轴动作",
            status: pt.length ? "proposed" : "skipped",
            warnings: le,
            pendingActions: pt
          };
          return [bt.parse({
            ...U,
            ...se,
            roomMessageId: ne.roomMessageId ?? U.roomMessageId,
            content: ne.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: T?.turnId ?? U.messageId,
              state: T?.state ?? "done",
              toolCalls: T?.toolCalls ?? [],
              ...oe,
              actionExecution: jt
            }
          })];
        }
      }
      const X = pu(z, U.content);
      if (!X) return [];
      const de = !!(T && (q || T.state === "working"));
      return [bt.parse({
        ...U,
        ...se,
        ...X,
        ...de ? { turnTrace: { ...T, ...oe } } : {}
      })];
    });
    if (m.length === 0) return;
    const h = this.getAuthoritativeProject(), S = h.id, B = this.projectLoadEpoch, k = this.getCollaborationRoom(), v = (T) => {
      const U = this.getMessageActionPayload(S, T, u);
      return co(
        T.senderType,
        T.senderId,
        U ? JSON.stringify([T.content, U]) : T.content
      );
    }, x = ({ senderType: T, senderId: U, content: z }) => co(T, U, z), w = ({ senderType: T, senderId: U, roomMessageId: z }) => z && `${T}:${U}:${z.toLowerCase()}`, C = new Map(m.map((T) => [T.messageId, T])), _ = new Map(k.messages.map((T) => [T.messageId, T])), j = k.messages.filter((T) => T.turnTrace?.state !== "working"), G = new Set(j.map(w)), L = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), H = (T, U, z) => {
      const q = T.get(U);
      q ? q.push(z) : T.set(U, [z]);
    };
    for (const T of j) {
      const U = v(T), z = x(T);
      if (H(L, U, T), H(l, z, T), !T.roomMessageId || T.readOnlySideChat) {
        const q = !!(T.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(S, T, u));
        q || H(ee, U, T), (T.readOnlySideChat || !q) && H(O, z, T);
      }
    }
    const K = (T, U) => {
      if (U.senderType !== "bot" || !U.content.trim() || U.senderId !== T.senderId) return !1;
      const z = wt(T), q = wt(U), se = T.turnTrace?.startedAtMs ?? (Date.parse(T.createdAtIso) || 0), oe = Date.parse(U.createdAtIso) || 0, ye = At(U), X = Cn(U);
      if (lt(T)) {
        if (!X || ye && (!z || q !== z)) return !1;
        const ne = U.messageId.startsWith("vg_bot_") ? U.messageId.slice(7) : void 0, W = U.turnTrace?.turnId ?? c.get(U.messageId) ?? ne;
        return W && !W.startsWith("side_") && !W.startsWith("msg_orca_history_") ? W === T.turnTrace?.turnId : As(z, q) && se <= oe + Vt;
      }
      if (ye) {
        if (!X && U.turnTrace?.state !== "working") return !1;
        const ne = !!(U.turnTrace?.turnId && U.turnTrace.turnId === T.turnTrace?.turnId);
        return (z && q ? z === q : !z && !q || ne) && se <= oe + Vt;
      }
      return X ? (!!(z && q) && z === q || x(U) === x(T)) && se <= oe + Vt : !1;
    }, he = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Set(), xe = [], D = [];
    for (const T of m) {
      const U = _.get(T.messageId);
      if (U && U.turnTrace?.state !== "working") {
        re.add(T.messageId);
        continue;
      }
      const z = w(T);
      if (z && G.has(z)) {
        re.add(T.messageId);
        continue;
      }
      const q = Date.parse(T.createdAtIso) || 0, se = v(T), oe = x(T), ye = this.getMessageActionPayload(S, T, u), X = z ? [
        ...ee.get(se) ?? [],
        ...ye ? [] : O.get(oe) ?? []
      ] : [
        ...L.get(se) ?? [],
        ...T.readOnlySideChat ? l.get(oe) ?? [] : []
      ];
      if (X.length > 0) {
        const W = k.messages.find((le) => {
          if (le.senderType !== "bot" || le.turnTrace?.state !== "working" || C.has(le.messageId) || Ae.has(le.messageId) || !lt(le) && !At(le) || !K(le, T)) return !1;
          const we = le.turnTrace.startedAtMs ?? (Date.parse(le.createdAtIso) || 0);
          return q < we ? !1 : X.every((tt) => {
            const st = tt.turnTrace?.completedAtMs ?? (Date.parse(tt.createdAtIso) || 0);
            return st < we && q > st || this.isTerminalHistoryMessagePaired(S, tt.messageId);
          });
        });
        if (!W) {
          re.add(T.messageId);
          continue;
        }
        Ae.add(W.messageId);
      }
      if (!Cn(T) || At(T)) continue;
      const de = wt(T), ne = j.find((W) => {
        if (W.senderType !== "bot" || W.senderId !== T.senderId || At(W) || W.turnTrace?.state !== "done" || !lt(W) || W.roomMessageId && T.roomMessageId && W.roomMessageId.toLowerCase() !== T.roomMessageId.toLowerCase() || this.getMessageActionPayload(S, W, u) !== ye) return !1;
        const we = wt(W), tt = W.turnTrace.startedAtMs ?? (Date.parse(W.createdAtIso) || 0), st = W.turnTrace.completedAtMs ?? (Date.parse(W.createdAtIso) || tt);
        return x(W) !== oe || !As(we, de) || tt > q + Vt || q > st + fa ? !1 : !k.messages.some((Fe) => {
          if (Fe.senderType !== "bot" || Fe.turnTrace?.state !== "working" || C.has(Fe.messageId) || !lt(Fe) && !At(Fe)) return !1;
          const jt = Fe.turnTrace.startedAtMs ?? (Date.parse(Fe.createdAtIso) || 0);
          return jt > st && q >= jt && K(Fe, T);
        });
      });
      if (ne) {
        ke.add(T.messageId), re.add(T.messageId), this.markTerminalHistoryPaired(S, T.messageId);
        const W = dt(ne), le = dt(T);
        D.push({
          fromId: T.messageId,
          fromTurnId: T.turnTrace?.turnId,
          toId: ne.messageId,
          toTurnId: ne.turnTrace?.turnId,
          fromBatchKey: le,
          toBatchKey: W
        }), this.isConvergedBatchSettled(h, [W], ne) && xe.push(le);
      }
    }
    const E = /* @__PURE__ */ new Set();
    for (const T of k.messages) {
      if (T.senderType !== "bot" || T.turnTrace?.state !== "working" || C.has(T.messageId)) continue;
      const U = lt(T);
      if (!At(T) && !U) continue;
      const z = T.turnTrace.startedAtMs ?? (Date.parse(T.createdAtIso) || 0), q = m.filter((oe) => {
        if (re.has(oe.messageId)) return !1;
        if (U) {
          const ye = oe.turnTrace?.turnId ?? c.get(oe.messageId);
          if (!!!(ye && !ye.startsWith("side_") && !ye.startsWith("msg_orca_history_")) && E.has(oe.messageId))
            return !1;
        }
        return K(T, oe);
      }), se = q.find((oe) => (Date.parse(oe.createdAtIso) || 0) >= z) ?? q[0];
      se && (he.add(T.messageId), ve.add(se.messageId), this.markTerminalHistoryPaired(S, se.messageId), U && E.add(se.messageId), D.push({
        fromId: T.messageId,
        fromTurnId: T.turnTrace?.turnId,
        toId: se.messageId,
        toTurnId: se.turnTrace?.turnId,
        fromBatchKey: dt(T),
        toBatchKey: dt(se)
      }));
    }
    this.recordConvergedLinks(S, D);
    const te = he.size > 0 ? k.messages.filter((T) => !he.has(T.messageId)) : k.messages, Ee = new Map(te.map((T) => [T.messageId, T])), je = new Set(te.map(({ messageId: T }) => T)), _e = new Set(te.map(w)), et = new Set(te.map(v)), Ve = new Set(te.map(x)), Ze = new Set(
      te.flatMap((T) => {
        if (T.roomMessageId && !T.readOnlySideChat) return [];
        if (!!(T.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(S, T, u)) && !T.readOnlySideChat) return [];
        const z = [v(T)];
        return T.readOnlySideChat && z.push(x(T)), z;
      })
    ), Ce = /* @__PURE__ */ new Map(), ys = m.filter((T) => {
      if (ke.has(T.messageId)) return !1;
      const U = Ee.get(T.messageId);
      if (U) {
        const X = U.turnTrace, de = T.turnTrace;
        return (X?.state !== de?.state || X?.thinkingSummary !== de?.thinkingSummary || (X?.activitySteps?.length ?? 0) !== (de?.activitySteps?.length ?? 0) || (X?.toolCalls?.length ?? 0) !== (de?.toolCalls?.length ?? 0) || (X?.intermediateMedia?.length ?? 0) !== (de?.intermediateMedia?.length ?? 0) || U.content !== T.content || U.orcaChatId !== T.orcaChatId) && Ce.set(T.messageId, T), !1;
      }
      const z = w(T), q = v(T), se = x(T), oe = !!this.getMessageActionPayload(S, T, u), ye = ve.has(T.messageId);
      return je.has(T.messageId) || z && _e.has(z) || !ye && (z ? Ze.has(q) || !oe && Ze.has(se) : et.has(q) || T.readOnlySideChat && Ve.has(se)) ? !1 : (je.add(T.messageId), _e.add(z), et.add(q), Ve.add(se), (!z || T.readOnlySideChat) && (Ze.add(q), T.readOnlySideChat && Ze.add(se)), !0);
    });
    for (const T of [...ys, ...Ce.values()])
      this.recordMessageActionPayload(
        S,
        T.messageId,
        this.getMessageActionPayload(S, T, u)
      );
    if (ys.length || Ce.size > 0 || he.size > 0 || xe.length > 0) {
      const T = this.allocateNextRevision(), U = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((z) => {
        if (z.id !== S) return z;
        const q = z.collaborationRoom ?? St(
          Et(z.defaultResponderBotId),
          [],
          z.defaultResponderBotId
        ), se = he.size > 0 ? q.messages.filter((de) => !he.has(de.messageId)) : q.messages, ye = [...Ce.size > 0 ? se.map((de) => Ce.get(de.messageId) ?? de) : se, ...ys].map((de) => ({
          message: de,
          timestamp: Date.parse(de.createdAtIso) || 0
        }));
        ye.sort((de, ne) => de.timestamp - ne.timestamp);
        const X = xe.length > 0 ? [.../* @__PURE__ */ new Set([...q.executedActionBatchKeys ?? [], ...xe])] : q.executedActionBatchKeys;
        return {
          ...z,
          revision: T,
          updatedAt: U,
          collaborationRoom: {
            ...q,
            ...X ? { executedActionBatchKeys: X } : {},
            messages: ye.map(({ message: de }) => de)
          }
        };
      }), xe.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = T, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const Ds = () => this.isCurrentProject(S, B) && (s.isCurrent?.() ?? !0);
    for (const { messageId: T, turnTrace: U, readOnlySideChat: z } of m) {
      if (!Ds()) break;
      if (z || U?.turnId?.startsWith("side_") || !ut(U?.actionExecution)) continue;
      const se = this.getCollaborationRoom().messages.find((we) => we.messageId === T);
      if (!se) continue;
      const oe = se.turnTrace?.actionExecution;
      if (!ut(oe) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(S, oe?.batchKey ?? "", dt(se)),
        se
      )) continue;
      const ye = !!oe?.pendingActions?.some(({ type: we }) => we === "import_local_media"), X = T.startsWith("msg_orca_history_") || !!U?.turnId?.startsWith("msg_orca_history_"), de = ve.has(T) || !!this.pairedTerminalHistoryIds.get(S)?.has(T), ne = X && !de;
      if (ne && !ye)
        continue;
      const W = ne ? oe.pendingActions.filter(({ type: we }) => we === "import_local_media") : oe.pendingActions, le = !ne && (ye ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        se,
        oe,
        W,
        le ? s.importMedia : void 0,
        s.prepareMedia,
        !le,
        Ds
      );
    }
  }
  async receiveChatActionReply(e, s, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const a = this.getAuthoritativeProject();
    let i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !i && lt(e) && !a.collaborationRoom?.messages.some((L) => L.messageId === e.messageId) && (i = this.findMatchingTerminalHistoryForOptimistic(
      a.id,
      a.collaborationRoom?.messages ?? [],
      e,
      !0
    ), i && this.markTerminalHistoryPaired(a.id, i.messageId));
    const r = !!(i && i.messageId !== e.messageId), d = ms(e.turnTrace.turnId, e.messageId), c = i ? dt(i) : void 0;
    this.recordConvergedLinks(a.id, r && i ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: i.messageId,
      toTurnId: i.turnTrace?.turnId,
      fromBatchKey: d,
      toBatchKey: c
    }] : []);
    const u = this.collectConvergedBatchKeys(a.id, d, c);
    if (this.isConvergedBatchSettled(a, u, i)) return !0;
    const { displayText: m, actions: h, warnings: S } = ro(e.content), B = h.length === 0 && S.length === 0 ? gn(m, {
      permissionMode: a.permissionMode,
      existingUris: a.tracks.flatMap((L) => L.clips.map((l) => l.mediaRef.uri))
    }) : h, k = ho(B);
    if (!B.length && !S.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = r && c ? c : d, x = a.permissionMode === "plan_only", w = x ? B : B.filter((L) => L.type === "propose_ai_generation"), C = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: S.length,
      proposalCount: w.length,
      summaryZh: w.length ? "待确认提案" : "未应用时间轴动作",
      status: w.length ? "proposed" : "skipped",
      warnings: S,
      pendingActions: w
    }, _ = r && i ? i : e, j = _.turnTrace ?? e.turnTrace, G = {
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
    return this.recordMessageActionPayload(a.id, G.messageId, k), r && this.recordMessageActionPayload(a.id, e.messageId, k), !x || o ? this.applyChatActions(G, C, B, s, o, x) : (this.commitChatActions(a, G, C), !0);
  }
  async adoptChatActions(e, s, o) {
    const a = this.history.current, i = a.collaborationRoom?.messages.find((d) => d.messageId === e), r = i?.turnTrace?.actionExecution;
    i && r?.pendingActions && ut(r) && !this.isConvergedBatchSettled(a, this.collectConvergedBatchKeys(a.id, r.batchKey), i) && await this.applyChatActions(i, r, r.pendingActions, s, o);
  }
  async applySinglePendingMedia(e, s, o, a, i, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((re) => re.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((re) => re.requestId === s);
    if (!u || !m || !h) return { succeeded: !1 };
    const { filePath: S, targetTrack: B, startFrame: k, startSec: v, title: x, replaceTrack: w, parentDir: C } = h, _ = {
      type: "import_local_media",
      filePath: S,
      targetTrack: B,
      startFrame: k,
      startSec: v,
      title: x,
      ...w !== void 0 ? { replaceTrack: w } : {}
    }, j = async (re, Ae) => {
      const xe = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? xe.collaborationRoom?.messages.find((Ce) => Ce.messageId === e) ?? u, E = D.turnTrace?.actionExecution ?? m, te = Ae ? await pa([_], i, E.batchKey) : void 0;
      if (!d()) return { succeeded: !1 };
      const Ee = this.getAuthoritativeProject(), je = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Ee.collaborationRoom?.messages.find((Ce) => Ce.messageId === e) ?? D, _e = je.turnTrace?.actionExecution ?? E;
      if (!_e.pendingMediaAuthorizations?.some((Ce) => Ce.requestId === s))
        return { succeeded: !1 };
      const et = te ? (_e.pendingMediaAuthorizations ?? []).filter((Ce) => Ce.requestId !== s).concat(te.pending) : _e.pendingMediaAuthorizations, Ve = [..._e.pendingActions ?? [], ...te?.ready ?? []], Ze = Ve.length + (et?.length ?? 0);
      return this.commitChatActions(Ee, je, {
        ..._e,
        pendingMediaAuthorizations: et,
        pendingActions: Ve,
        proposalCount: Ze,
        status: _e.appliedCount > 0 ? "applied" : Ze ? "proposed" : "skipped",
        skippedCount: _e.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([..._e.warnings ?? [], re, ...te?.warnings ?? []])]
      }), { succeeded: !1 };
    }, G = zp(c, h);
    if (G) return await j(G);
    const L = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!L.ok) return await j(L.error, L.refresh);
    const l = this.getAuthoritativeProject(), ee = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((re) => re.messageId === e) ?? u, O = ee.turnTrace?.actionExecution ?? m;
    if (!O.pendingMediaAuthorizations?.some((re) => re.requestId === s))
      return { succeeded: !1 };
    const H = In(l, [{ action: _, media: L.media }], s), K = It(H.project);
    if (!H.appliedCount || !K.valid)
      return await j(H.warnings[0] ?? K.issues[0]?.message ?? "无法插入目标轨道。");
    const he = (O.pendingMediaAuthorizations ?? []).filter((re) => re.requestId !== s), ve = (O.pendingActions?.length ?? 0) + he.length;
    let ke;
    return this.commitChatActions(H.project, ee, {
      ...O,
      pendingMediaAuthorizations: he,
      proposalCount: ve,
      appliedCount: O.appliedCount + H.appliedCount,
      summaryZh: H.summaryZh,
      status: "applied"
    }, () => {
      const re = a({ requestId: s, authorizeDirectory: o });
      return re.ok ? !0 : (ke = re, !1);
    }), ke ? await j(ke.error, ke.refresh) : { succeeded: !0, parentDir: C };
  }
  async confirmChatMedia(e, s, o, a, i, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((k) => k.messageId === e), m = u?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((k) => k.requestId === s);
    if (!a || !r || !u || !m || !h) return;
    const S = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(S)) return;
    const B = () => this.isCurrentChatSession(d.id, c);
    try {
      const k = await this.applySinglePendingMedia(e, s, o, a, i, r, B);
      if (!k.succeeded || !o || !k.parentDir || !B()) return;
      const x = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], w = (j) => {
        const G = j.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return G.length > 1 ? G.replace(/\/+$/, "") : G;
      }, C = w(k.parentDir), _ = x.filter((j) => j.requestId !== s && w(j.parentDir) === C).map((j) => j.requestId);
      for (const j of _) {
        if (!B()) break;
        const G = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(G, j, !1, a, i, r, B);
      }
    } finally {
      this.releaseBatchLocks(S);
    }
  }
  async confirmAllChatMedia(e, s, o, a, i, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((v) => v.messageId === e), m = u?.turnTrace?.actionExecution;
    if (!u || !m) return;
    const h = (m.pendingMediaAuthorizations?.length ?? 0) > 0, S = ut(m);
    if (!h && !S || h && (!o || !i)) return;
    const B = this.collectMessageBatchLockKeys(d.id, u, m.batchKey);
    if (!this.tryAcquireBatchLocks(B)) return;
    const k = () => this.isCurrentChatSession(d.id, c);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((C) => C.requestId);
      for (const C of v) {
        if (!k()) break;
        const _ = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(_, C, s, o, a, i, k);
      }
      if (!k()) return;
      const x = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId), w = x?.turnTrace?.actionExecution;
      x && w && w.pendingActions && ut(w) && await this.applyChatActionsUnlocked(x, w, w.pendingActions, r, a, !1, k);
    } finally {
      this.releaseBatchLocks(B);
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
    const a = this.findConvergedCollaborationMessage(s.messageId, s.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      o,
      ms(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      a ? dt(a) : void 0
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
    const o = this.getAuthoritativeProject(), a = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), i = this.collectConvergedBatchKeys(
      o.id,
      s.batchKey,
      ms(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      a ? dt(a) : void 0
    );
    return this.isConvergedBatchSettled(o, i, a) ? { settled: !0 } : { settled: !1, current: o, canonical: a };
  }
  async applyChatActions(e, s, o, a, i, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.collectMessageBatchLockKeys(c.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(u)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, o, a, i, r, d);
    } finally {
      this.releaseBatchLocks(u);
    }
  }
  async applyChatActionsUnlocked(e, s, o, a, i, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: m, pending: h, warnings: S } = await pa(o, i, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: k, warnings: v } = r ? { edits: [], warnings: [] } : await Gp(m, a);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, s);
    if (x.settled) return !0;
    const { current: w, canonical: C } = x;
    if (!C && this.convergedMessageTargets.get(w.id)?.has(e.messageId))
      return !0;
    const _ = !!(C && C.messageId !== e.messageId), j = C?.turnTrace?.actionExecution ?? s, G = C ? _ ? {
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
    } : e, L = In(w, k, j.batchKey), l = r ? m : m.filter((K) => K.type === "propose_ai_generation"), ee = [...j.pendingMediaAuthorizations ?? [], ...h], O = l.length + ee.length, H = j.appliedCount + L.appliedCount;
    return this.commitChatActions(L.project, G, {
      ...j,
      appliedCount: H,
      proposalCount: O,
      pendingActions: l,
      pendingMediaAuthorizations: ee,
      skippedCount: j.skippedCount + S.length + v.length + L.skippedCount,
      warnings: [...j.warnings ?? [], ...S, ...v, ...L.warnings],
      summaryZh: L.appliedCount ? L.summaryZh : H ? j.summaryZh : O ? "待确认提案" : "未应用时间轴动作",
      status: H ? "applied" : O ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, o, a) {
    const i = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const v = It(e);
      v.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...v.issues.map(({ code: x, message: w }) => `${x}: ${w}`)]
      }, e = i);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !ut(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      ms(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [o.batchKey], h = (v, x) => {
      if (v.id !== e.id) return v;
      const w = v.collaborationRoom ?? { ...r, messages: [] }, C = { ...s, turnTrace: { ...s.turnTrace, actionExecution: x } };
      return {
        ...v,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...w,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...w.executedActionBatchKeys ?? [], ...m])],
          messages: w.messages.some((_) => _.messageId === s.messageId) ? w.messages.map((_) => _.messageId === s.messageId ? C : _) : [...w.messages, C]
        }
      };
    }, S = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, B = h(i, S), k = ds.parse(h(e, o));
    if (!(a && !a())) {
      if (this.chatBatchReceipts.remember(k), this.history.patchSnapshots((v) => h(v, S)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => k }, B), this.publishedRevision = d, this.selectedClipId = k.selectedClipId ?? null, this.playhead = { ...k.playhead }, o.status === "applied") {
        const v = us(i, k);
        v && this.choreographer.startChoreography(
          v,
          this.resolveChoreographyActor(i, k, {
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
    const a = this.getAuthoritativeProject(), i = a.collaborationRoom?.messages.find((v) => v.messageId === e);
    if (!i?.turnTrace) return;
    const r = o?.preservePreviousMediaAuth !== !1, d = /* @__PURE__ */ new Map();
    if (r) {
      for (const v of i.turnTrace.intermediateMedia ?? [])
        v.authorized && v.playbackUrl && d.set(v.sourceUriOrPath, v);
      for (const v of i.turnTrace.activitySteps ?? [])
        for (const x of v.mediaItems ?? [])
          x.authorized && x.playbackUrl && !d.has(x.sourceUriOrPath) && d.set(x.sourceUriOrPath, x);
    }
    const c = (v) => {
      if (!r || v.authorized && v.playbackUrl) return v;
      const x = d.get(v.sourceUriOrPath);
      return x?.playbackUrl ? {
        ...v,
        authorized: !0,
        playbackUrl: x.playbackUrl,
        ...x.mimeType && !v.mimeType ? { mimeType: x.mimeType } : {},
        ...x.sizeBytes !== void 0 && v.sizeBytes === void 0 ? { sizeBytes: x.sizeBytes } : {}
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
      ...i,
      content: o?.content ?? i.content,
      turnTrace: {
        ...i.turnTrace,
        ...u,
        state: s,
        ...s === "interrupted" && o?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!o?.trace?.activitySteps && s === "interrupted" && i.turnTrace.activitySteps?.length ? {
          activitySteps: i.turnTrace.activitySteps.map(
            (v) => v.state === "running" ? { ...v, state: "interrupted" } : v
          )
        } : {},
        toolCalls: o?.toolCalls ?? i.turnTrace.toolCalls.map(
          (v) => s === "interrupted" && v.status === "running" ? { ...v, status: "interrupted" } : v
        )
      }
    };
    if (m.content === i.content && JSON.stringify(m.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const h = bt.parse(m), S = this.allocateNextRevision(), B = (/* @__PURE__ */ new Date()).toISOString(), k = (v) => {
      const x = v.collaborationRoom;
      return v.id !== a.id || !x?.messages.some((w) => w.messageId === e) ? v : {
        ...v,
        revision: S,
        updatedAt: B,
        collaborationRoom: { ...x, messages: x.messages.map((w) => w.messageId === e ? h : w) }
      };
    };
    o?.recordHistory === !1 ? this.history.patchSnapshots(k) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: k }), this.publishedRevision = S, this.syncChoreographerLiveState(), this.emit();
  }
  setActivePendingMessageIds(e) {
    this.hasActivePendingTracker = !0, this.activePendingMessageIds = new Set(e);
  }
  ingestLiveMcpEventToChatAndCursors(e, s) {
    const a = this.getAuthoritativeProject().collaborationRoom, i = e.botId?.trim() || a?.defaultResponderBotId || "director-bot";
    if ((e.phase === "start" || e.phase === "progress" || e.phase === "complete") && this.ingestLiveBotToolEvent({
      botId: i,
      displayName: e.displayName,
      toolName: e.toolName,
      status: e.phase === "complete" ? "completed" : "running",
      argsPreview: e.argsHint,
      label: e.summary,
      timestampMs: Date.parse(e.timestampIso) || Date.now()
    }), !a) return;
    const r = a.messages, d = (e.turnTag ? [...r].reverse().find((m) => m.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (m) => m.senderType === "bot" && m.turnTrace?.state === "working" && (!e.botId || m.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], u = [...d.turnTrace.intermediateMedia ?? []];
    if (s) {
      const m = u.findIndex((h) => h.sourceUriOrPath === s.sourceUriOrPath);
      if (m >= 0 ? u[m] = { ...u[m], ...s } : u.push(s), e.phase === "media") {
        const h = `mcp_media_${e.eventId}`;
        c.some((S) => S.stepId === h) || c.push({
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
      const m = c.map((S) => S.kind === "tool" && S.toolName === e.toolName && S.state === "running").lastIndexOf(!0), h = {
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
      } : c.some((S) => S.stepId === h.stepId) || c.push(h);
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
    const a = this.getAuthoritativeProject().collaborationRoom?.messages.find((c) => c.messageId === e);
    if (!a?.turnTrace) return;
    const i = a.turnTrace.intermediateMedia ?? [], r = i.some((c) => c.sourceUriOrPath === s.sourceUriOrPath) ? i.map(
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? Pn(c, s) : c
    ) : [...i, Pn(null, s)], d = a.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (u) => u.sourceUriOrPath === s.sourceUriOrPath ? Pn(u, s) : u
        )
      } : c
    );
    this.updateCollaborationMessageTurnState(e, a.turnTrace.state, {
      recordHistory: !1,
      preservePreviousMediaAuth: !1,
      trace: {
        intermediateMedia: r,
        ...d ? { activitySteps: d } : {}
      }
    });
  }
  resolveNativeNeedMeInProject(e, s, o) {
    const a = this.getAuthoritativeProject(), i = {
      ...e,
      status: "resolved",
      selectedSummary: s,
      resolvedAtIso: o
    }, r = e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`, d = {
      stepId: `needme_${r}`,
      kind: "need_me",
      label: `已确认：${s}`,
      state: "completed",
      needMeSnapshot: i,
      timestampIso: o
    }, c = a.collaborationRoom?.messages ?? [], u = [...c].reverse().find(
      (v) => v.turnTrace?.needMeSnapshots?.some(
        (x) => (x.snapshotId ?? `${x.source}:${x.itemId ?? x.gateId ?? x.approvalId ?? x.sessionId ?? x.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((v) => v.senderType === "bot" && v.senderId === e.botId) : void 0) ?? [...c].reverse().find((v) => v.senderType === "bot");
    if (!u) {
      const v = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), x = bt.parse({
        messageId: `msg_needme_${fo(`${r}:${o}`).slice(0, 12)}_${v}`,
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
          needMeSnapshots: [i],
          completedAtMs: Date.parse(o) || Date.now()
        }
      }), w = this.allocateNextRevision(), C = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((_) => {
        if (_.id !== a.id) return _;
        const j = _.collaborationRoom ?? St(
          Et(_.defaultResponderBotId),
          [],
          _.defaultResponderBotId
        );
        return {
          ..._,
          revision: w,
          updatedAt: C,
          collaborationRoom: {
            ...j,
            messages: [...j.messages, x]
          }
        };
      }), this.publishedRevision = w, this.syncChoreographerLiveState(), this.emit();
      return;
    }
    const m = u.turnTrace ?? {
      turnId: u.messageId,
      state: "done"
    }, h = [...m.needMeSnapshots ?? []], S = h.findIndex(
      (v) => (v.snapshotId ?? `${v.source}:${v.itemId ?? v.gateId ?? v.approvalId ?? v.sessionId ?? v.question}`) === r
    );
    S >= 0 ? h[S] = i : h.push(i);
    const B = [...m.activitySteps ?? []], k = B.findIndex((v) => v.stepId === d.stepId);
    k >= 0 ? B[k] = d : B.push(d), this.updateCollaborationMessageTurnState(
      u.messageId,
      m.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: B,
          needMeSnapshots: h
        }
      }
    );
  }
  sanitizeProjectForSave(e, s = Date.now()) {
    if (!e.collaborationRoom) return e;
    const o = this.hasActivePendingTracker ? 6e4 : 15 * 6e4, a = new Set(this.teamLiveStatus.filter((u) => u.state === "idle").map((u) => u.botId)), i = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...a.size > 0 ? { idleBotIds: a } : {},
      nowMs: s,
      staleThresholdMs: o
    }), r = i ?? e.collaborationRoom.messages, c = lh(r) ?? i;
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
    const a = s.nowMs ?? Date.now(), i = s.staleThresholdMs ?? 15 * 6e4;
    let r = !1;
    const d = o.messages.map((c) => {
      const u = c.turnTrace;
      if (!u || u.state !== "working" || s.activePendingMessageIds.has(c.messageId)) return c;
      const m = !!s.idleBotIds?.has(c.senderId), h = u.orcaChatId ? s.activeWorkingChatIds?.has(u.orcaChatId) : !1, S = s.activeWorkingChatIds !== void 0 && !h, B = !c.readOnlySideChat && u.startedAtMs === void 0, k = u.startedAtMs !== void 0 && a - u.startedAtMs > i;
      if (!m && !S && !B && !k)
        return c;
      r = !0;
      const v = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !u.activitySteps?.length && u.toolCalls.length === 0, x = v || k ? u.startedAtMs ?? a : a, w = u.startedAtMs !== void 0 ? Math.max(u.startedAtMs, x) : x, C = {
        ...u,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: w,
        ...u.activitySteps?.length ? {
          activitySteps: u.activitySteps.map(
            (_) => _.state === "running" ? { ..._, state: "interrupted" } : _
          )
        } : {},
        toolCalls: u.toolCalls.map(
          (_) => _.status === "running" ? { ..._, status: "interrupted" } : _
        )
      };
      return bt.parse({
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
    const a = this.buildReconciledWorkingMessages(s, e);
    if (!a) return 0;
    const i = a.reduce(
      (c, u, m) => u !== o.messages[m] ? c + 1 : c,
      0
    ), r = this.allocateNextRevision(), d = (c) => c.id !== s.id || !c.collaborationRoom ? c : {
      ...c,
      revision: r,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: a
      }
    };
    return this.history.patchSnapshots(d), this.publishedRevision = r, this.syncChoreographerLiveState(), this.emit(), i;
  }
  dispatchCollaborationRoomTurn(e, s = []) {
    const o = s.length > 0 ? s : Et(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = xn(e.content), i = go(a), r = i ? St() : this.getCollaborationRoom(o), d = !i && r.roomMode === "local_builtin_studio", c = hu(r, o, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", h = `msg_u_${fo(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, S = bt.parse({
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
    if (!i) {
      const O = d ? mu : "消息未发送，请通过 Orca 对话连接发送。", H = {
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
      return this.appendCollaborationMessages([S, H], o), {
        ok: !0,
        statusCode: 200,
        userMessage: S,
        replyMessage: H,
        routedToBotIds: S.routedToBotIds,
        summaryZh: O
      };
    }
    const B = c.routedToBotIds[0], v = o.find((O) => O.botId === B)?.displayName ?? "分镜导演", x = Date.now();
    let w, C = "", _ = "ovs.timeline.inspect", j = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      _ = "ovs_plan_execution", j = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), H = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", K = this.dispatchNaturalLanguageInstruction(H);
      w = K.patch?.patchId, _ = K.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", j = K.summaryZh, C = K.summaryZh;
    }
    const G = Math.max(4, Date.now() - x), L = `msg_b_${fo(`${h}:${B}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, ee = bt.parse({
      messageId: L,
      senderType: "bot",
      senderId: B,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${C}` : C,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...w ? { linkedProposalId: w } : {},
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
            durationMs: G,
            status: "succeeded",
            outputSummary: j
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([S, ee], o), {
      ok: !0,
      statusCode: 200,
      userMessage: S,
      replyMessage: ee,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: C,
      ...w ? { linkedPatchId: w } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Ru(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return xu(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, s = e.id, o = this.allocateNextRevision(), a = this.history.nextUndoId?.startsWith("chat:"), i = this.history.undo();
    return i ? (this.publishedRevision = o, a || i.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, s = e.id, o = this.allocateNextRevision(), a = this.history.nextRedoId?.startsWith("chat:"), i = this.history.redo();
    return i ? (this.publishedRevision = o, a || i.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function Tn(b, e) {
  let s = !0, o = !1, a;
  const i = async () => {
    if (!(!s || o || document.hidden)) {
      window.clearTimeout(a), o = !0;
      try {
        await b(() => s);
      } catch {
      } finally {
        o = !1, s && (a = window.setTimeout(i, e));
      }
    }
  };
  return i(), window.addEventListener("focus", i), document.addEventListener("visibilitychange", i), () => {
    s = !1, window.clearTimeout(a), window.removeEventListener("focus", i), document.removeEventListener("visibilitychange", i);
  };
}
async function va(b, e, s, o) {
  const a = e?.turnTrace?.actionExecution;
  e && a && ut(a) && b.getSnapshot().project.permissionMode !== "plan_only" && (await o?.(), await b.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function uh(b, e, s, o) {
  const a = Math.max(1, s), i = Math.max(1, Math.floor(o)), r = Math.max(0, Math.floor(b)) % i, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * a));
  return (r + d) % i;
}
const Ke = [];
function J(b) {
  const e = y.useRef(b);
  return e.current = b, y.useCallback((...s) => e.current(...s), []);
}
async function ph(b) {
  const {
    action: e,
    options: s,
    store: o,
    hostAdapter: a,
    boundProjectPath: i,
    bindProject: r,
    onPausePlayback: d
  } = b;
  let c = i ?? o.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (a?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && a?.bindAndWatchProjectFile && (c = await r(), !c))
    return {
      ok: !1,
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行云端版本同步。"
    };
  if (!a?.runGitHubAction)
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
    const u = s?.repoFullName?.trim(), m = await a.runGitHubAction({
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
      const S = m.smartMergeSummary || m.message;
      return {
        ok: !0,
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: S && /[\u4e00-\u9fff]/.test(S) ? h.length > 0 && !h.every((k) => S.includes(k)) ? `${S}（${h.join(" · ")}）` : S : h.length > 0 ? `云端版本同步成功（${h.join(" · ")}）` : "云端版本同步成功。",
        ...m.mergedProject ? { mergedProject: m.mergedProject } : {}
      };
    }
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: fs(m.message ?? "", m.errorCode)
    };
  } catch (u) {
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: fs(u)
    };
  }
}
const mo = 10 * 6e4, hh = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Mn = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: gu,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function ba({
  store: b,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: o = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: d = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: u = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: h = !1,
  initialTeamWizardTab: S = "import-group",
  initialProvisioningMode: B = "safe_bridge_guided",
  initialExistingGroups: k,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: w = null,
  initialRoomMessages: C,
  initialVirtualGroupRelayStatus: _ = null,
  initialTheme: j = "dark",
  botClockNowMs: G
} = {}) {
  const L = y.useMemo(
    () => fu(s),
    [s]
  ), l = y.useMemo(
    () => b ?? new dh(),
    [b]
  ), ee = y.useRef(null), [O, H] = y.useState(
    () => l.getSnapshot()
  ), [K, he] = y.useState(o), [ve, ke] = y.useState(j), [re, Ae] = y.useState(
    r
  ), [xe, D] = y.useState(0), E = Mp(ee, {
    leftHubActive: L.embedBotChat,
    rightDrawerOpen: re
  }), [te, Ee] = y.useState(
    d
  ), [je, _e] = y.useState(
    c
  ), [et, Ve] = y.useState(!1), [Ze, Ce] = y.useState(!1), [ys, Ds] = y.useState([]), [T, U] = y.useState(!1), [z, q] = y.useState(null), [se, oe] = y.useState(!1), [ye, X] = y.useState(null), [de, ne] = y.useState(!1), W = y.useRef(0), le = y.useRef(0), [we, tt] = y.useState(!0), [st, pt] = y.useState(!1), [Fe, jt] = y.useState(!1), [Us, Zt] = y.useState(
    v
  ), [bo, Io] = y.useState(
    m
  ), [Ga, He] = y.useState(null), [Ka, We] = y.useState("info"), [za, Pt] = y.useState(null), [Va, vs] = y.useState(() => /* @__PURE__ */ new Set()), So = y.useRef(/* @__PURE__ */ new Set()), [ko, Nn] = y.useState(
    h
  ), [Za, Wa] = y.useState(S), [Tt, Co] = y.useState(B), [$n, Dn] = y.useState(() => k ?? []), [qa, Un] = y.useState(!1), [Qa, Wt] = y.useState(!1), [Po, Ja] = y.useState(null), bs = y.useRef(0), ht = y.useRef(/* @__PURE__ */ new Set()), [Ln, Ls] = y.useState(
    () => /* @__PURE__ */ new Set()
  ), To = e?.onProviderNeedsMeCard;
  y.useEffect(() => {
    if (!To) return;
    const t = To((n) => {
      l.upsertPendingNeedsMeCard(n);
    });
    return () => {
      t?.();
    };
  }, [To, l]);
  const Mo = e?.onVaultBalanceUpdated;
  y.useEffect(() => {
    if (!Mo) return;
    const t = Mo((n) => {
      Qs((p) => {
        const f = p.find((I) => I.providerId === n.providerId);
        if (f?.lastBalance && Date.parse(f.lastBalance.checkedAtIso) > Date.parse(n.balance.checkedAtIso))
          return p;
        const g = n.record ?? (f ? { ...f, lastBalance: n.balance } : null);
        return g ? [...p.filter((I) => I.providerId !== n.providerId), g] : p;
      });
    });
    return () => {
      t?.();
    };
  }, [Mo]);
  const Xa = y.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), Ya = y.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), Fs = (t) => {
    bs.current++, Ja(t);
  }, [er, ot] = y.useState(null), [tr, mt] = y.useState("info"), [sr, Ro] = y.useState(!1), [or, xo] = y.useState(!1), [nr, nt] = y.useState(null), [Fn, Bo] = y.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [Hn, Gn] = y.useState(), qt = y.useRef(), [ir, ar] = y.useState(
    null
  );
  y.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((n) => {
        !t && n && typeof n.healthy == "boolean" && ar(n);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [rr, cr] = y.useState(null), [_o, Kn] = y.useState({}), [lr, dr] = y.useState([]), [Re, ur] = y.useState("local"), [wo, Ao] = y.useState([]), [pr, zn] = y.useState(!1), [Eo, Hs] = y.useState([]), [hr, Vn] = y.useState(!1), [ft, jo] = y.useState(null), [Ot, Qt] = y.useState(null), [Is, Jt] = y.useState(null), [mr, Xt] = y.useState(!1), [fr, Ss] = y.useState([]), [Zn, Oo] = y.useState({}), [gr, Wn] = y.useState(null), [yr, Gs] = y.useState({}), [vr, qn] = y.useState(!1), [Ks, br] = y.useState(!1), [Ir, No] = y.useState(!1), [Sr, Qn] = y.useState("soul"), [kr, Jn] = y.useState(null), [$o, zs] = y.useState(_), it = y.useRef(0), Xn = y.useRef(null), Pe = y.useRef(/* @__PURE__ */ new Map()), Vs = y.useRef(() => {
  });
  y.useEffect(() => {
    const t = Xn.current;
    t !== null && (t.projectId !== O.project.id || t.epoch !== O.projectChatEpoch || t.store !== l) && (it.current += 1, zs(null)), Xn.current = {
      projectId: O.project.id,
      epoch: O.projectChatEpoch,
      store: l
    };
    const n = Pe.current;
    return () => {
      n.clear(), Pe.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [O.project.id, O.projectChatEpoch, l]);
  const [Cr, Pr] = y.useState([]), [Se, Zs] = y.useState(
    () => w && w.length > 0 ? w : Et(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [Tr, Yn] = y.useState(
    void 0
  ), [Do, Uo] = y.useState(
    a
  ), [Mr, ei] = y.useState(!1), [Rr, ti] = y.useState(!1), [xr, si] = y.useState(!1), [oi, Br] = y.useState(!1), [ni, _r] = y.useState(null), [Lo, ii] = y.useState(!1), [wr, Fo] = y.useState(null), [Ho, ai] = y.useState(!1), [Go, ri] = y.useState(!1), [Yt, Ws] = y.useState(
    i
  ), [Ar, Er] = y.useState(null), [jr, ci] = y.useState("otio"), [Nt, Or] = y.useState(!1), [at, Xe] = y.useState(
    u
  ), [Nr, $r] = y.useState(50), [$t, gt] = y.useState(null), [ks, Dt] = y.useState(null), [qs, Oe] = y.useState(!1), [Ko, li] = y.useState(!1), [Dr, Qs] = y.useState([]), [di, ui] = y.useState(!1), [zo, Vo] = y.useState(!1), [Cs, Js] = y.useState(() => ({
    scopeKey: "",
    items: Ke,
    truncated: !1,
    loading: !1,
    error: null
  })), Zo = y.useRef(0), Mt = y.useRef(null), [V, Rt] = y.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), be = y.useRef(V);
  be.current = V;
  const Me = `${O.project.id}\0${V ?? ""}`, Ie = y.useRef(Me);
  Ie.current = Me;
  const [pi, rt] = y.useState(() => ({ scopeKey: Me, urls: {} })), Ps = pi.scopeKey === Me ? pi.urls : {}, ge = y.useRef(Ps);
  ge.current = Ps;
  const [hi, Wo] = y.useState(() => ({ scopeKey: Me, statuses: {} })), Ur = hi.scopeKey === Me ? hi.statuses : {}, Xs = y.useCallback((t) => {
    if (t.length === 0) return;
    const n = Ie.current;
    ge.current = { ...ge.current, ...Object.fromEntries(t) }, rt((p) => {
      const f = p.scopeKey === n ? p.urls : {};
      return {
        scopeKey: n,
        urls: { ...f, ...Object.fromEntries(t) }
      };
    });
  }, []), Lr = y.useCallback(
    async (t, n) => {
      const p = Ie.current, f = ge.current[t];
      f && ps.evictByUrl(f);
      const g = (I) => {
        if (Ie.current !== p) return;
        const P = ge.current[t];
        if (I) {
          if (P && P !== I && ps.evictByUrl(P), P === I) return;
          ge.current = { ...ge.current, [t]: I }, rt((M) => {
            if (Ie.current !== p) return M;
            const N = M.scopeKey === p ? M.urls : {};
            return N[t] === I ? M : { scopeKey: p, urls: { ...N, [t]: I } };
          });
          return;
        }
        if (P && ps.evictByUrl(P), !(t in ge.current)) return;
        const R = { ...ge.current };
        delete R[t], ge.current = R, rt((M) => {
          if (Ie.current !== p) return M;
          const N = M.scopeKey === p ? M.urls : {};
          if (!(t in N)) return M;
          const F = { ...N };
          return delete F[t], { scopeKey: p, urls: F };
        });
      };
      if (!e)
        return { uri: t, playbackUrl: null, cause: "unknown", message: "宿主适配器不可用" };
      try {
        if (e.resolveMediaPlaybackUrlDetail) {
          const I = await e.resolveMediaPlaybackUrlDetail(t, n);
          return Ie.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(I.playbackUrl), I);
        }
        if (e.resolveMediaPlaybackUrl) {
          const I = await e.resolveMediaPlaybackUrl(t);
          return Ie.current !== p ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(I ?? null), I ? { uri: t, playbackUrl: I } : { uri: t, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: t, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (I) {
        g(null);
        const P = (I instanceof Error ? I.message : String(I ?? "")).toUpperCase(), R = P.includes("UNAUTHORIZED") || P.includes("SANDBOX_VIOLATION") || P.includes("INVALID_FILE_PATH") ? "unauthorized" : P.includes("ENOENT") ? "missing_file" : "unknown";
        return {
          uri: t,
          playbackUrl: null,
          cause: R,
          message: I instanceof Error ? I.message : String(I)
        };
      }
    },
    [e]
  ), [mi, qe] = y.useState(), es = y.useRef(!1), Ys = y.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), n = [
      ...O.project.tracks,
      ...(O.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of n)
      for (const f of p.clips)
        for (const g of [f.mediaRef, ...f.takes.map((I) => I.mediaRef)])
          g.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(g.uri) && t.add(g.uri);
    return t;
  }, [O.project.tracks, O.project.timelines]), qo = y.useMemo(
    () => [...Ys].sort().join("\0"),
    [Ys]
  ), eo = y.useRef(Ys);
  eo.current = Ys, y.useEffect(() => {
    ge.current = {}, rt(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, urls: {} }
    ), Wo(
      (t) => t.scopeKey === Me ? t : { scopeKey: Me, statuses: {} }
    );
  }, [Me]), y.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || !eo.current.has(t.originalUri)) return;
        const n = Ie.current, p = ge.current[t.originalUri];
        p && p !== t.proxyUrl && ps.evictByUrl(p), ge.current = { ...ge.current, [t.originalUri]: t.proxyUrl }, rt((f) => {
          const g = f.scopeKey === n ? f.urls : {};
          return g[t.originalUri] === t.proxyUrl ? f : {
            scopeKey: n,
            urls: { ...g, [t.originalUri]: t.proxyUrl }
          };
        }), Wo((f) => {
          const g = f.scopeKey === n ? f.statuses : {};
          return g[t.originalUri] === "ready" ? f : {
            scopeKey: n,
            statuses: { ...g, [t.originalUri]: "ready" }
          };
        });
      });
  }, [e]), y.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || !eo.current.has(t.originalUri)) return;
        const n = Ie.current;
        if (Wo((p) => {
          const f = p.scopeKey === n ? p.statuses : {};
          return f[t.originalUri] === t.status ? p : {
            scopeKey: n,
            statuses: { ...f, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const p = ge.current[t.originalUri];
          p && p !== t.proxyUrl && ps.evictByUrl(p), ge.current = { ...ge.current, [t.originalUri]: t.proxyUrl }, rt((f) => {
            const g = f.scopeKey === n ? f.urls : {};
            return g[t.originalUri] === t.proxyUrl ? f : {
              scopeKey: n,
              urls: { ...g, [t.originalUri]: t.proxyUrl }
            };
          });
        }
      });
  }, [e]), y.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || (ls.current(), !eo.current.has(t.originalUri))) return;
        const n = Ie.current, p = ge.current[t.originalUri];
        if (p && p !== t.playbackUrl && ps.evictByUrl(p), t.playbackUrl) {
          if (ge.current[t.originalUri] === t.playbackUrl) return;
          ge.current = { ...ge.current, [t.originalUri]: t.playbackUrl }, rt((f) => {
            if (Ie.current !== n) return f;
            const g = f.scopeKey === n ? f.urls : {};
            return {
              scopeKey: n,
              urls: { ...g, [t.originalUri]: t.playbackUrl }
            };
          });
        } else {
          if (!(t.originalUri in ge.current)) return;
          const f = { ...ge.current };
          delete f[t.originalUri], ge.current = f, rt((g) => {
            if (Ie.current !== n) return g;
            const I = g.scopeKey === n ? g.urls : {};
            if (!(t.originalUri in I)) return g;
            const P = { ...I };
            return delete P[t.originalUri], { scopeKey: n, urls: P };
          });
        }
      });
  }, [e]), y.useEffect(() => {
    if (!e || !qo) return;
    const n = qo.split("\0").filter(Boolean).filter((I) => !ge.current[I]);
    if (n.length === 0) return;
    let p = !0;
    const f = Me, g = (I) => {
      !p || I.length === 0 || rt((P) => {
        if (Ie.current !== f) return P;
        const R = P.scopeKey === f ? P.urls : {};
        return {
          scopeKey: f,
          urls: { ...R, ...Object.fromEntries(I) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(n.slice(0, 200)).then((I) => {
        if (!p || !I) return;
        const P = Object.entries(I).filter(
          ([, R]) => typeof R == "string" && R.length > 0
        );
        g(P);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const I = e.resolveMediaPlaybackUrl;
      Promise.all(
        n.slice(0, 64).map(async (P) => {
          try {
            const R = await I(P);
            return R ? [P, R] : null;
          } catch {
            return null;
          }
        })
      ).then((P) => {
        const R = P.filter((M) => M !== null);
        g(R);
      });
    }
    return () => {
      p = !1;
    };
  }, [e, qo, Me]), y.useEffect(() => {
    if (Yt) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((n) => {
      t && li(n);
    }).catch(() => {
      t && li(!1);
    }), () => {
      t = !1;
    };
  }, [e, Yt]);
  const Qo = y.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const n = await e.fetchVaultProviderBalance(t), p = n.lastBalance ?? n.balance;
      Qs((f) => {
        const g = f.find((P) => P.providerId === t), I = n.record ?? (g ? { ...g, lastBalance: p } : null);
        return I ? [...f.filter((P) => P.providerId !== t), I] : f;
      });
    },
    [e]
  ), [Fr, fi] = y.useState(!1), [Hr, Y] = y.useState(null), [Gr, ue] = y.useState(null), [Ne, Ut] = y.useState(
    x
  ), [gi, xt] = y.useState(!1), [Kr, zr] = y.useState(null), [yi, Lt] = y.useState(null), [Vr, ts] = y.useState(!1), [Zr, $e] = y.useState(
    null
  );
  y.useEffect(() => (H(l.getSnapshot()), l.subscribe(() => {
    const t = l.getSnapshot();
    H(t);
    const n = t.project.orcaConnection?.boundProjectPath ?? null;
    n && (be.current = n, Rt((p) => p === n ? p : n)), Ie.current = `${t.project.id}\0${n ?? be.current ?? ""}`;
  })), [l]), y.useEffect(() => {
    if (!e) return;
    let t = !0;
    const n = e.subscribeProjectSync((g) => {
      l.mergeExternalProjectDocument(g);
    }), p = e.subscribeProjectFileChanges?.((g) => {
      g.filePath && Rt(g.filePath), g.project ? (g.liveSession ? l.applyLiveProjectDocument(g.project) : l.mergeExternalProjectDocument(g.project), Lt(`已同步外部更新：${g.filePath.split(/[/\\]/).pop()}`), ls.current()) : g.error && l.setOrcaConnection({
        liveSyncPhase: g.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: g.error
      }, !1);
    }), f = e.onThemeChange((g) => {
      ke(g);
    });
    return e.discoverStudioBots && !w ? (xt(!0), e.discoverStudioBots({ activeProjectPath: V }).then((g) => {
      if (!t) return;
      qt.current = g.groupBindingSignature;
      const I = Array.isArray(g?.discoveredBots) ? g.discoveredBots : [];
      Ut(g), Zs(I), Yn(g?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!g?.runtimeReachable,
        connectedBotNames: I.filter(Xi).map((P) => P.botId)
      }, !1), l.syncDiscoveredStudioBots(I);
    }).catch(() => {
      t && Ut(Mn);
    }).finally(() => {
      t && xt(!1);
    })) : e.probeOrcaHost && !x && (xt(!0), e.probeOrcaHost().then((g) => {
      t && (Ut(g), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable
      }, !1));
    }).catch(() => {
      t && Ut(Mn);
    }).finally(() => {
      t && xt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((g) => {
      t && (zr(g), g.boundProjectPath && (be.current = g.boundProjectPath, Rt(g.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, n(), p?.(), f();
    };
  }, [e, l, x]), y.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && Ne?.runtimeReachable && e.listOrchestrationEnvironments().then((n) => {
      t && Array.isArray(n) && dr(n);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ne?.runtimeReachable ? (zn(!0), e.listInstalledAgentEngines({ environmentId: Re }).then((n) => {
      !t || !Array.isArray(n) || (Ao(n), n.length > 0 && jo(
        (p) => p && n.some((f) => f.agentId === p) ? p : n.find((f) => f.isDefault)?.agentId ?? n[0].agentId
      ));
    }).catch(() => {
      t && Ao([]);
    }).finally(() => {
      t && zn(!1);
    })) : Ne?.runtimeReachable || (Ao([]), Hs([])), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Re]), y.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ne?.runtimeReachable || !ft) {
      Hs([]);
      return;
    }
    let t = !0;
    return Vn(!0), e.listAgentEngineModels({
      environmentId: Re,
      agentId: ft
    }).then((n) => {
      if (!t || !Array.isArray(n)) return;
      Hs(n);
      const p = n.find((f) => f.modelId === Ot) ?? n.find((f) => f.isDefault) ?? n[0];
      p ? (Qt(p.modelId), Jt(
        (f) => f && p.efforts.includes(f) ? f : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (Qt(null), Jt(null));
    }).catch(() => {
      t && Hs([]);
    }).finally(() => {
      t && Vn(!1);
    }), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Re, ft]), y.useEffect(() => {
    if (typeof window > "u") return;
    const t = (n) => {
      const p = n.target, f = !!(p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable));
      if ((n.metaKey || n.ctrlKey) && n.shiftKey && n.key.toLowerCase() === "l") {
        const g = !!p?.closest?.('[data-testid="resource-library-drawer"]');
        if (!f || g) {
          n.preventDefault(), Vo((I) => !I);
          return;
        }
      }
      f || ((n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "o" ? (n.preventDefault(), Hi()) : (n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "z" ? (n.preventDefault(), n.shiftKey ? l.redo() : l.undo()) : (n.metaKey || n.ctrlKey) && n.key.toLowerCase() === "y" && (n.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), y.useEffect(() => {
    if (typeof window > "u" || E.expandedZone === "none") return;
    const t = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', n = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (P) => {
      if (!P || typeof HTMLElement > "u" || !(P instanceof HTMLElement)) return !1;
      const R = P.tagName;
      return R === "INPUT" || R === "TEXTAREA" || R === "SELECT" || P.isContentEditable ? !0 : !!P.closest?.('[contenteditable="true"]');
    }, f = (P) => {
      if (!P || typeof Element > "u" || !(P instanceof Element)) return !1;
      if (P.closest?.(t))
        return !0;
      try {
        if (P.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, g = () => {
      if (typeof document > "u") return !1;
      const P = ee.current ? [ee.current, document] : [document];
      for (const R of P) {
        if (R.querySelector(n))
          return !0;
        try {
          if (R.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, I = (P) => {
      P.key === "Escape" && (P.defaultPrevented || Do || Yt || bo || ko || te || je || et || Us || Ze || zo || p(P.target) || f(P.target) || typeof document < "u" && (p(document.activeElement) || f(document.activeElement)) || g() || (P.preventDefault(), E.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", I, !1), () => window.removeEventListener("keydown", I, !1);
  }, [
    E.expandedZone,
    E.restoreExpandedZone,
    Do,
    Yt,
    bo,
    ko,
    te,
    je,
    et,
    Us,
    Ze,
    zo
  ]);
  const vi = y.useRef(O.projectLoadEpoch);
  y.useEffect(() => {
    vi.current !== O.projectLoadEpoch && (vi.current = O.projectLoadEpoch, Oe(!1), qe(void 0));
  }, [O.projectLoadEpoch]), y.useEffect(() => {
    if (!qs) return;
    const t = Math.max(1, O.project.settings.fps), n = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), f = p();
    let g = n, I = 0, P = !1;
    const R = () => {
      if (P) return;
      const M = Math.max(1, Op(l.getSnapshot().project, 15)), N = uh(n, p() - f, t, M);
      N !== g && (g = N, l.scrubPlayhead(ce(N, t))), I = requestAnimationFrame(R);
    };
    return I = requestAnimationFrame(R), () => {
      P = !0, cancelAnimationFrame(I);
    };
  }, [qs, O.project.settings.fps, O.project.activeTimelineId, l]);
  const { project: A } = O, ss = A.costLedger?.length ?? 0, to = y.useRef({
    projectId: A.id,
    count: ss
  });
  y.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((n) => {
      t && Qs(
        (p) => n.records.map((f) => {
          const g = p.find((I) => I.providerId === f.providerId);
          return g?.lastBalance && g.maskedPreview === f.maskedPreview && (!f.lastBalance || Date.parse(g.lastBalance.checkedAtIso) > Date.parse(f.lastBalance.checkedAtIso)) ? { ...f, lastBalance: g.lastBalance } : f;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, Yt]), y.useEffect(() => {
    const t = to.current;
    if (t.projectId !== A.id) {
      to.current = { projectId: A.id, count: ss };
      return;
    }
    if (ss <= t.count) {
      to.current = { projectId: A.id, count: ss };
      return;
    }
    const n = (A.costLedger ?? []).slice(t.count);
    to.current = { projectId: A.id, count: ss }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && n.some(
      (p) => p.providerId === "fal" && (p.actualCostUsd ?? 0) > 0
    ) && Qo("fal").catch(() => {
    });
  }, [
    A.id,
    A.costLedger,
    ss,
    e,
    Qo
  ]);
  const yt = Os(A), Jo = yt?.id === mi?.clipId ? yt?.takes.find((t) => t.id === mi?.takeId) : void 0, Wr = yt && Jo ? { ...yt, mediaRef: Jo.mediaRef } : yt, bi = A.nodeGraphs.find((t) => t.id === yt?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, Ts = A.pendingBotPatches ?? Ke, Xo = async (t) => {
    if (!(di || !e?.importMediaFiles)) {
      ui(!0);
      try {
        const n = await e.importMediaFiles(t);
        if (!n.length || l.getSnapshot().project.id !== A.id) return;
        if (l.importMediaFiles(n)) {
          Xs(n.map((f) => [f.filePath, f.playbackUrl]));
          const p = Os(l.getSnapshot().project);
          p && l.scrubPlayhead(p.timelineStart), Y(`已导入 ${n.length} 个素材。`);
        }
      } catch (n) {
        ue(n instanceof Error ? n.message : "无法导入素材。");
      } finally {
        ui(!1);
      }
    }
  }, Ii = (t, n) => {
    const p = t.takeCandidates ?? [];
    l.addFalTakeCandidates(p, n), Xs(
      p.flatMap((f) => {
        const g = t.playbackUrls?.[f.id];
        return g ? [[f.mediaRef.uri, g]] : [];
      })
    );
  }, qr = async (t) => {
    if (!Ko || !e?.falRunQueue || es.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    es.current = !0;
    try {
      const n = await e.falRunQueue(t);
      return n.ok && l.getSnapshot().project.id === t.projectId && (n.ledgerEntry && l.recordExternalGenerationCost(n.ledgerEntry), Ii(n, t.durationSec ?? 5)), n;
    } finally {
      es.current = !1;
    }
  }, Qr = async () => {
    if (es.current) return;
    const n = l.getSnapshot().activeExecutionPlan?.steps.some((P) => P.enabledByUser && !P.cacheHit && P.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Ko || !n) {
      const P = await l.executeActivePlanDemo();
      P && Y(`离线演示 · ${P.messageZh}`);
      return;
    }
    const p = A.modelPoolConfig ?? Rn, f = Cu(p.customFalEndpoints).filter((P) => P.modality === "video" && p.enabledModelIds.includes(P.modelId));
    es.current = !0;
    const g = [];
    let I = "";
    try {
      Y("正在生成真实候选镜头…");
      const P = await l.executeActivePlanWithFal(async (R, M) => {
        const N = f.find((Z) => Z.modelId === R.providerId) ?? f.find((Z) => Z.category === "text-to-video");
        if (!N)
          return I = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: I } };
        const F = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), $ = M?.params, Q = await e.falRunQueue({
          projectId: A.id,
          clipId: R.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || R.labelZh,
          endpointIds: [N.modelId],
          durationSec: F,
          resolution: "480p",
          confirmedMaxCostUsd: R.estimatedCostUsd,
          startImageUrl: typeof $?.startImageUrl == "string" ? $.startImageUrl : void 0,
          videoUrl: typeof $?.videoUrl == "string" ? $.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return Q.ok ? g.push({ result: Q, durationSec: F }) : I = Q.messageZh, {
          ledger: Q.ledgerEntry,
          result: {
            ok: Q.ok,
            actualCostUsd: Q.settledCostUsd,
            outputUri: Q.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: Q.messageZh
          }
        };
      });
      if (l.getSnapshot().project.id !== A.id) return;
      for (const R of g) Ii(R.result, R.durationSec);
      Y(I || P?.messageZh || "生成任务未完成。");
    } catch (P) {
      ue(P instanceof Error ? P.message : "无法执行生成计划。");
    } finally {
      es.current = !1;
    }
  }, Ft = A.pendingNeedsMeCards ?? Ke, Si = A.conflictSessions ?? Ke, ki = A.conflictAuditLog ?? Ke, Jr = A.rolledBackAuditIds ?? Ke, Xr = y.useMemo(
    () => O.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [O.botProposals]
  ), Ms = y.useMemo(
    () => Rp(
      A.botPresence,
      O.ephemeralBotPresence
    ),
    [A.botPresence, O.ephemeralBotPresence]
  ), Yr = A.botActions ?? Ke;
  y.useEffect(() => (Nt ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Nt]);
  const [ec, Ci] = y.useState(
    () => G ?? Date.now()
  ), Yo = G ?? ec;
  y.useEffect(() => {
    if (G !== void 0 || Nt || Ms.length === 0) return;
    Ci(Date.now());
    const t = setInterval(() => {
      Ci(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [G, Nt, Ms]);
  const tc = Ms.filter(
    (t) => xp(t, Yo)
  ).length, en = ks?.patch ?? ($t ? Ts.find((t) => t.patchId === $t) : Ts.find((t) => !!t.gradeParams)) ?? null;
  y.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of Ft)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, Ft]);
  const tn = y.useMemo(() => {
    const t = A.collaborationRoom ?? St(
      Se,
      C ?? [],
      A.defaultResponderBotId
    );
    return t.messages.length === 0 && C && C.length > 0 ? { ...t, messages: [...C] } : t;
  }, [
    A.collaborationRoom,
    A.defaultResponderBotId,
    Se,
    C
  ]), De = tn.defaultResponderBotId ?? A.defaultResponderBotId ?? Se.find((t) => t.isDefaultLead)?.botId ?? Se[0]?.botId ?? null, sc = Se.find((t) => t.botId === De) ?? null, Te = y.useMemo(
    () => Se.filter(Xi),
    [Se]
  ), sn = De ?? Te[0]?.botId ?? null, Qe = gr ?? sn, os = Qe ? yr[Qe] ?? null : null;
  y.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, n = A.id;
    return Gn(void 0), Tn(async (p) => {
      const f = l.getSnapshot().projectLoadEpoch, g = qt.current, I = bs.current, P = await t({ projectId: n }), R = () => p() && l.isCurrentProject(n, f) && I === bs.current;
      if (R() && !P.stale && !P.error && g === qt.current) {
        qt.current = P.bindingSignature, Gn(P.groupTitle);
        const M = Pe.current, N = /* @__PURE__ */ new Map();
        for (const [$, Q] of M)
          l.getCollaborationRoom().messages.some((Z) => Z.messageId === $ && Z.turnTrace?.state === "working") && N.set($, Q);
        if (l.setActivePendingMessageIds(new Set(Pe.current.keys())), await l.mergeOrcaGroupHistory(P.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => R() && P.bindingSignature === qt.current
        }), !R()) return;
        const F = l.getCollaborationRoom().messages;
        for (const [$, Q] of N)
          if (!F.some((Z) => Z.messageId === $ && Z.turnTrace?.state === "working")) {
            const Z = l.findConvergedCollaborationMessage($, Q.target.turnTag) ?? F.find((pe) => pe.messageId === $);
            if (await va(l, Z, e, cs), !R()) return;
            M.delete($);
          }
        l.setActivePendingMessageIds(new Set(M.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(M.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, A.id, O.projectChatEpoch, Po]), y.useEffect(() => {
    const t = new Set(Pe.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, O.project.id, O.projectLoadEpoch]);
  const so = Te.length > 0;
  y.useEffect(() => {
    l.setTeamLiveStatus([]);
    const t = e?.getTeamLiveStatus;
    if (!(!t || !so))
      return Tn(async (n) => {
        const p = l.getSnapshot().projectLoadEpoch, f = bs.current, g = await t({ projectId: A.id });
        if (n() && !g.stale && f === bs.current && l.isCurrentProject(A.id, p)) {
          l.setTeamLiveStatus(g.members);
          const I = new Set(g.members.filter((M) => M.state === "idle").map((M) => M.botId)), P = new Set(g.members.filter((M) => M.state === "working" && M.activeChatId).map((M) => M.activeChatId)), R = new Set(Pe.current.keys());
          l.setActivePendingMessageIds(R), l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: R,
            idleBotIds: I,
            activeWorkingChatIds: P
          });
        }
      }, 2e3);
  }, [e, l, A.id, O.projectChatEpoch, so, Po]), y.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, n = Pe.current;
    let p = !1, f = !1, g, I = 1 / 0;
    const P = () => !p && l.isCurrentChatSession(A.id, O.projectChatEpoch), R = async (F, $, Q = !1, Z) => {
      if (!P() || Z !== void 0 && it.current !== Z)
        return;
      const { turnTag: pe, botName: me } = F.target, ae = $.status === "working";
      if ($.interimText?.trim() && (F.interimText = $.interimText), $.status === "failed") {
        if (!Q && !hh.test($.error ?? "") && ++F.failures < 3) return;
        F.blocked = !0;
      } else
        F.failures = 0, ae && (F.expiresAt = Math.min(F.maxWallClockAt, Date.now() + mo));
      const Le = $.activitySteps?.length ? $.activitySteps.map((ie) => {
        if (ie.kind !== "tool" || !ie.detail) return ie;
        const Ge = ra(ie.detail);
        return Ge ? { ...ie, detail: Ge } : { ...ie, detail: void 0 };
      }) : void 0, Be = Le?.filter((ie) => ie.kind === "tool") ?? [], Kt = Le?.map((ie) => ie.kind === "tool" && ie.state === "running").lastIndexOf(!0) ?? -1, Pd = $.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Kt >= 0 ? `正在运行：${Le?.[Kt]?.label}（第 ${Kt + 1} 步）` : `正在思考下一步…${Le?.length ? `（已记录 ${Le.length} 步）` : ""}`, _t = `msg_orca_${pe}`, Td = !!Le?.some(
        (ie) => /orchestration\s+(?:send|worker-start)/i.test(
          `${ie.toolName ?? ""} ${ie.label} ${ie.detail ?? ""} ${ie.argsPreview ?? ""} ${ie.outputPreview ?? ""}`
        )
      ) || $.toolCalls.some((ie) => {
        const Ge = ie;
        return /orchestration\s+(?:send|worker-start)/i.test(
          `${ie.name} ${String(Ge.argsPreview ?? "")} ${String(Ge.outputSummary ?? "")}`
        );
      }), Md = l.getSnapshot().teamLiveStatus.some((ie) => ie.botId !== F.target.botId && ie.state === "working"), Rd = Td || Md ? `「${me}」已完成团队分工派发，协作成员正在执行（下方实时同步各 Bot 对话与进展）` : `「${me}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）`, ao = {
        recordHistory: !1,
        content: ae ? F.interimText : $.status === "done" ? $.replyText || Rd : [F.interimText, `无法获取「${me}」的回复：${$.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Le ? { activitySteps: Le } : {},
          ...$.intermediateMedia?.length ? { intermediateMedia: $.intermediateMedia } : {},
          ...$.needMeSnapshots?.length ? { needMeSnapshots: $.needMeSnapshots } : {},
          thinkingSummary: ae ? Pd : $.thinkingSummary,
          agentStatusDetail: $.agentStatusDetail ?? (ae ? "thinking" : $.status),
          completedAtMs: ae ? void 0 : Date.now()
        },
        toolCalls: $.toolCalls.length ? $.toolCalls.map((ie, Ge) => {
          const { name: vt, state: _s } = ie, zt = ie, Zi = Be[Ge]?.toolName === vt ? Be[Ge] : Be.find((Wi) => Wi.toolName === vt && !!Wi.detail), pn = ra(
            zt.argsPreview ?? zt.args ?? zt.input ?? zt.detail ?? Zi?.detail
          );
          return {
            callId: `${pe}_${Ge}`,
            toolName: vt,
            argsPreview: pn,
            outputSummary: _s,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(_s) ? "failed" : /done|success|complete|finish/i.test(_s) ? "succeeded" : ae ? "running" : "interrupted"
          };
        }) : void 0
      };
      if ($.status === "done") {
        const ie = l.getCollaborationRoom().messages.find((pn) => pn.messageId === _t), Ge = ie ? void 0 : l.findConvergedCollaborationMessage(_t, pe), vt = ie ?? Ge, _s = Ge && !$.replyText?.trim() ? Ge.content : ao.content ?? vt?.content, zt = vt?.turnTrace ?? { turnId: pe, state: "done", toolCalls: [] };
        (!vt || !!ie && !ie?.turnTrace || await l.receiveChatActionReply({
          ...vt,
          messageId: _t,
          content: _s ?? vt.content,
          turnTrace: {
            ...zt,
            ...ao.trace,
            turnId: pe,
            state: "done",
            toolCalls: ao.toolCalls ?? zt.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && P() && (Z === void 0 || it.current === Z) && n.delete(_t);
      } else if (l.getCollaborationRoom().messages.some((ie) => ie.messageId === _t))
        l.updateCollaborationMessageTurnState(_t, ae ? "working" : "blocked", ao);
      else {
        const ie = l.findConvergedCollaborationMessage(_t, pe);
        ie && ie.turnTrace?.state !== "working" && n.delete(_t);
      }
    }, M = (F) => {
      if (!P() || f || ![...n.values()].some((Q) => !Q.blocked)) return;
      const $ = Date.now() + F;
      $ >= I || (clearTimeout(g), I = $, g = setTimeout(() => {
        I = 1 / 0, N();
      }, F));
    }, N = async () => {
      if (!(f || !P())) {
        f = !0;
        try {
          const F = [...n.values()].filter((Q) => Q.blocked ? !1 : Date.now() < Q.expiresAt ? !0 : (R(Q, { ...Q.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), $ = (Q) => n.has(`msg_orca_${Q.turnTag}`);
          for (let Q = 0; Q < F.length && P(); Q += 5) {
            const Z = F.slice(Q, Q + 5).filter(({ target: ae }) => $(ae));
            if (!Z.length) continue;
            const pe = it.current, me = await t.call(e, { targets: Z.map(({ target: ae }) => ae) }).catch((ae) => ({
              ok: !1,
              error: ae instanceof Error ? ae.message : String(ae)
            }));
            if (!P() || it.current !== pe) return;
            for (const ae of Z) {
              if (!$(ae.target) || it.current !== pe) continue;
              const Le = me.ok ? me.replies.find((Be) => Be.requestId === ae.target.requestId && Be.botId === ae.target.botId) : void 0;
              await R(
                ae,
                Le ?? {
                  ...ae.target,
                  status: "failed",
                  toolCalls: [],
                  error: me.ok ? "Orca 未返回对应回执。" : me.error
                },
                !me.ok && "stale" in me && me.stale,
                pe
              );
            }
            if (me.ok && P() && it.current === pe && (me.relayStatus && zs(me.relayStatus), me.relayedTargets?.length)) {
              const ae = Date.now(), Le = [];
              for (const Be of me.relayedTargets) {
                const Kt = `msg_orca_${Be.turnTag}`;
                n.has(Kt) || (n.set(Kt, {
                  target: Be,
                  expiresAt: ae + mo,
                  maxWallClockAt: ae + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Le.push({
                  messageId: Kt,
                  senderType: "bot",
                  senderId: Be.botId,
                  senderName: Be.botName,
                  content: `已接力发送给「${Be.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Be.botId],
                  sourceCarrier: s,
                  turnTrace: {
                    turnId: Be.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Be.chatId,
                    startedAtMs: ae,
                    ...Be.environment ? { orcaChatEnvironment: Be.environment } : {}
                  },
                  createdAtIso: new Date(ae).toISOString()
                }));
              }
              Le.length > 0 && (l.appendCollaborationMessages(Le, Se, !1), M(500));
            }
          }
        } finally {
          f = !1, M(1e3);
        }
      }
    };
    return Vs.current = M, M(500), () => {
      p = !0, clearTimeout(g), Vs.current = () => {
      };
    };
  }, [e, A.id, O.projectChatEpoch, l]);
  const [oo, ns] = y.useState([]), [oc, no] = y.useState({}), [nc, ct] = y.useState(
    () => /* @__PURE__ */ new Set()
  ), Ue = y.useRef(/* @__PURE__ */ new Map()), is = y.useRef(/* @__PURE__ */ new Set()), as = y.useRef(!0);
  y.useEffect(() => (as.current = !0, () => {
    as.current = !1;
  }), []), y.useEffect(() => {
    ns((t) => t.length === 0 ? t : []), no((t) => Object.keys(t).length === 0 ? t : {}), ct((t) => t.size === 0 ? t : /* @__PURE__ */ new Set());
  }, [A.id, O.projectChatEpoch]), y.useEffect(() => {
    ct((t) => t.size === 0 ? t : /* @__PURE__ */ new Set());
  }, [V]), y.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    let t = !0;
    const n = A.id, p = O.projectChatEpoch, f = e.onLiveMcpEvent((g) => {
      if (!(!t || !l.isCurrentChatSession(n, p))) {
        if (!g.mediaPath || !e.resolveChatIntermediateMedia) {
          l.ingestLiveMcpEventToChatAndCursors(g);
          return;
        }
        e.resolveChatIntermediateMedia({
          mediaPathOrUri: g.mediaPath,
          caption: g.caption,
          kind: g.mediaKind,
          projectFilePath: V
        }).then((I) => {
          if (!t || !l.isCurrentChatSession(n, p)) return;
          I.authorized && I.playbackUrl && is.current.add(I.playbackUrl);
          const P = {
            mediaId: `media_${g.eventId}`,
            kind: I.kind,
            sourceUriOrPath: I.sourceUriOrPath,
            ...I.authorized && I.playbackUrl ? { playbackUrl: I.playbackUrl } : {},
            displayName: I.displayName,
            ...I.mimeType ? { mimeType: I.mimeType } : {},
            ...g.caption ? { caption: g.caption } : {},
            ...I.sizeBytes !== void 0 ? { sizeBytes: I.sizeBytes } : {},
            authorized: I.authorized,
            createdAtIso: g.timestampIso
          };
          l.ingestLiveMcpEventToChatAndCursors(g, P);
        }).catch(() => {
          !t || !l.isCurrentChatSession(n, p) || l.ingestLiveMcpEventToChatAndCursors(g);
        });
      }
    });
    return () => {
      t = !1, f();
    };
  }, [e, l, V, A.id, O.projectChatEpoch]), y.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    const n = A.id, p = O.projectChatEpoch, f = V, g = l.getCollaborationRoom().messages;
    for (const I of g) {
      const P = [
        ...I.turnTrace?.intermediateMedia ?? [],
        ...I.turnTrace?.activitySteps?.flatMap((R) => R.mediaItems ?? []) ?? []
      ];
      for (const R of P) {
        if (R.sourceUriOrPath.startsWith(("https:"+"//")) || R.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${n}\0${f ?? ""}\0${I.messageId}\0${R.sourceUriOrPath}`, N = Ue.current.get(M), F = typeof R.playbackUrl == "string" && R.playbackUrl.startsWith("ovs-media://local/");
        if (!(R.authorized && R.playbackUrl && (!F || is.current.has(R.playbackUrl) || N && typeof N == "object" && N.playbackUrl === R.playbackUrl)) && !(N === "pending" || N === "denied")) {
          if (N && typeof N == "object") {
            l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !0,
              playbackUrl: N.playbackUrl,
              mimeType: N.mimeType ?? R.mimeType,
              sizeBytes: N.sizeBytes ?? R.sizeBytes
            });
            continue;
          }
          Ue.current.set(M, "pending"), t({
            mediaPathOrUri: R.sourceUriOrPath,
            displayName: R.displayName,
            caption: R.caption,
            kind: R.kind,
            projectFilePath: f
          }).then(($) => {
            if (!as.current || !l.isCurrentChatSession(n, p) || be.current !== f) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            $.ok && $.authorized && $.playbackUrl ? (is.current.add($.playbackUrl), Ue.current.set(M, {
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType,
              sizeBytes: $.sizeBytes
            }), ct((Q) => {
              const Z = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (!Q.has(Z)) return Q;
              const pe = new Set(Q);
              return pe.delete(Z), pe;
            }), l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !0,
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType ?? R.mimeType,
              sizeBytes: $.sizeBytes ?? R.sizeBytes
            })) : (Ue.current.set(M, "denied"), $.ok || ct((Q) => {
              const Z = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (Q.has(Z)) return Q;
              const pe = new Set(Q);
              return pe.add(Z), pe;
            }), (R.authorized || R.playbackUrl) && l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !1,
              playbackUrl: void 0
            }));
          }).catch(() => {
            if (!as.current || !l.isCurrentChatSession(n, p) || be.current !== f) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            Ue.current.set(M, "denied"), ct(($) => {
              const Q = `${I.messageId}\0${R.sourceUriOrPath}`;
              if ($.has(Q)) return $;
              const Z = new Set($);
              return Z.add(Q), Z;
            }), (R.authorized || R.playbackUrl) && l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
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
    V,
    A.id,
    O.projectChatEpoch
  ]);
  const Pi = y.useMemo(() => (O.project.collaborationRoom?.messages ?? []).some(
    (n) => n.turnTrace?.agentStatusDetail === "waiting_approval" || !!n.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : oo.some(
    (n) => n.status === "pending" && (n.source === "orca_gate" || n.source === "orca_permission")
  ), [O.project.collaborationRoom?.messages, oo]);
  y.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !so) {
      ns((g) => g.length === 0 ? g : []);
      return;
    }
    const n = A.id, p = O.projectChatEpoch, f = Te.map((g) => g.botId);
    return Tn(async (g) => {
      const I = await t({
        environmentId: Re,
        botIds: f,
        includeOrchestration: Pi
      }).catch(() => ({ ok: !1, items: [] }));
      !g() || !l.isCurrentChatSession(n, p) || !I.ok || ns((P) => P.length === 0 && I.items.length === 0 || P.length === I.items.length && P.every((R, M) => {
        const N = I.items[M];
        return R.snapshotId === N.snapshotId && R.source === N.source && R.itemId === N.itemId && R.version === N.version && R.gateId === N.gateId && R.status === N.status && R.question === N.question && R.context === N.context && R.selectedSummary === N.selectedSummary && (R.options?.length ?? 0) === (N.options?.length ?? 0);
      }) ? P : [...I.items]);
    }, 3500);
  }, [
    e,
    l,
    A.id,
    O.projectChatEpoch,
    so,
    Te,
    Re,
    Pi
  ]);
  const ic = y.useCallback(
    async (t, n, p) => {
      const f = A.id, g = O.projectChatEpoch, I = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, P = () => no((F) => {
        if (!F[I]) return F;
        const $ = { ...F };
        return delete $[I], $;
      });
      if (t.source === "orca_bot_item" && t.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const F = await e.resolveOrcaBotItemNeedsYou({
          environmentId: t.environmentId ?? Re,
          itemId: t.itemId,
          expectedVersion: t.version ?? 1,
          comment: n,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (!l.isCurrentChatSession(f, g)) return;
        if (F.ok) {
          P();
          const $ = F.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, F.selectedSummary ?? n, $), ns(
            (Q) => Q.filter((Z) => Z.itemId !== t.itemId)
          );
          return;
        }
        F.versionConflict && F.refreshedItem && ns(
          ($) => $.map(
            (Q) => Q.itemId === t.itemId ? F.refreshedItem : Q
          )
        ), no(($) => ({
          ...$,
          [I]: F.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const R = t.environmentId ?? Re;
      let M = null;
      if (t.source === "orca_gate" && t.gateId)
        M = {
          kind: "decision_gate",
          environmentId: R,
          gateId: t.gateId,
          resolution: n
        };
      else if (t.source === "orca_permission" && t.dispatchId && t.approvalId) {
        const F = /拒绝|deny|reject|取消/i.test(n);
        M = {
          kind: "worker_permission",
          environmentId: R,
          dispatchId: t.dispatchId,
          approvalId: t.approvalId,
          decision: F ? "deny" : "approve",
          reason: n
        };
      } else t.source === "orca_waiting_reply" && t.sessionId && (M = {
        kind: "chat_waiting_reply",
        environmentId: R,
        sessionId: t.sessionId,
        replyText: n
      });
      if (!M) return;
      const N = await e.resolveRuntimeApproval(M);
      l.isCurrentChatSession(f, g) && (N.ok ? (P(), l.resolveNativeNeedMeInProject(t, n, (/* @__PURE__ */ new Date()).toISOString()), ns(
        (F) => F.filter(
          ($) => ($.snapshotId ?? `${$.source}:${$.itemId ?? $.gateId ?? $.approvalId ?? $.sessionId ?? $.question}`) !== I
        )
      )) : no((F) => ({
        ...F,
        [I]: N.messageZh || N.error || "确认提交失败"
      })));
    },
    [e, Re, l, A.id, O.projectChatEpoch]
  ), ac = y.useCallback(
    async (t, n) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = A.id, f = O.projectChatEpoch, g = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: n.sourceUriOrPath,
        displayName: n.displayName,
        caption: n.caption,
        kind: n.kind,
        projectFilePath: V
      });
      if (l.isCurrentChatSession(p, f)) {
        if (g.ok && g.authorized && g.playbackUrl) {
          is.current.add(g.playbackUrl);
          const I = `${p}\0${V ?? ""}\0${t}\0${n.sourceUriOrPath}`;
          Ue.current.set(I, {
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType,
            sizeBytes: g.sizeBytes
          }), ct((P) => {
            const R = `${t}\0${n.sourceUriOrPath}`;
            if (!P.has(R)) return P;
            const M = new Set(P);
            return M.delete(R), M;
          }), l.updateMessageIntermediateMedia(t, {
            ...n,
            authorized: !0,
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType ?? n.mimeType,
            sizeBytes: g.sizeBytes ?? n.sizeBytes
          });
        } else
          g.ok || ct((I) => {
            const P = `${t}\0${n.sourceUriOrPath}`;
            if (I.has(P)) return I;
            const R = new Set(I);
            return R.add(P), R;
          }), ue(g.error ?? "无法授权读取该本机媒体文件。");
        return g;
      }
    },
    [e, l, V, A.id, O.projectChatEpoch]
  ), rc = y.useCallback(
    async (t) => e?.resolveChatIntermediateMedia ? await e.resolveChatIntermediateMedia({
      ...t,
      projectFilePath: t.projectFilePath ?? V
    }) : {
      ok: !1,
      authorized: !1,
      sourceUriOrPath: t.mediaPathOrUri,
      displayName: t.displayName ?? t.mediaPathOrUri,
      kind: t.kind ?? "file"
    },
    [e, V]
  ), cc = y.useCallback(
    async (t, n) => {
      const p = e?.resolveChatIntermediateMedia;
      if (!p || n.sourceUriOrPath.startsWith(("https:"+"//")) || n.sourceUriOrPath.startsWith(("http:"+"//")))
        return null;
      const f = A.id, g = O.projectChatEpoch, I = V, P = `${f}\0${I ?? ""}\0${t}\0${n.sourceUriOrPath}`;
      n.playbackUrl && is.current.delete(n.playbackUrl), Ue.current.delete(P);
      try {
        const R = await p({
          mediaPathOrUri: n.sourceUriOrPath,
          displayName: n.displayName,
          caption: n.caption,
          kind: n.kind,
          projectFilePath: I
        });
        return !as.current || !l.isCurrentChatSession(f, g) || be.current !== I ? null : (R.ok && R.authorized && R.playbackUrl ? (is.current.add(R.playbackUrl), Ue.current.set(P, {
          playbackUrl: R.playbackUrl,
          mimeType: R.mimeType,
          sizeBytes: R.sizeBytes
        }), ct((M) => {
          const N = `${t}\0${n.sourceUriOrPath}`;
          if (!M.has(N)) return M;
          const F = new Set(M);
          return F.delete(N), F;
        }), l.updateMessageIntermediateMedia(t, {
          ...n,
          authorized: !0,
          playbackUrl: R.playbackUrl,
          mimeType: R.mimeType ?? n.mimeType,
          sizeBytes: R.sizeBytes ?? n.sizeBytes
        })) : (Ue.current.set(P, "denied"), R.ok || ct((M) => {
          const N = `${t}\0${n.sourceUriOrPath}`;
          if (M.has(N)) return M;
          const F = new Set(M);
          return F.add(N), F;
        }), (n.authorized || n.playbackUrl) && l.updateMessageIntermediateMedia(t, {
          ...n,
          authorized: !1,
          playbackUrl: void 0
        })), R);
      } catch {
        return as.current && l.isCurrentChatSession(f, g) && be.current === I && (Ue.current.set(P, "denied"), ct((R) => {
          const M = `${t}\0${n.sourceUriOrPath}`;
          if (R.has(M)) return R;
          const N = new Set(R);
          return N.add(M), N;
        }), (n.authorized || n.playbackUrl) && l.updateMessageIntermediateMedia(t, {
          ...n,
          authorized: !1,
          playbackUrl: void 0
        })), null;
      }
    },
    [e, l, V, A.id, O.projectChatEpoch]
  ), lc = y.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith(("https:"+"//"))) {
        let n = t.sourceUriOrPath;
        if (e.authorizeChatIntermediateMedia) {
          const f = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: t.sourceUriOrPath,
            displayName: t.displayName,
            caption: t.caption,
            kind: t.kind,
            projectFilePath: V
          });
          if (!f.ok || !f.authorized) {
            ue(f.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
          n = f.sourceUriOrPath;
        }
        const p = await e.importActionLocalMedia(n);
        if (p.ok) {
          l.importMediaFiles([p.media]);
          return;
        }
        ue(p.error);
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
    [e, l, V]
  ), dc = y.useMemo(
    () => yu({
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ne?.runtimeReachable,
      linkedBotCount: Te.length
    }),
    [Te.length, Ne?.runtimeReachable]
  );
  y.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: V,
      activeProjectRevision: A.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: De,
      linkedStudioBots: Te.map((t) => t.botId),
      permissionMode: A.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...Ft.map((t) => t.decisionId),
        ...oo.map((t) => t.snapshotId ?? t.itemId ?? t.gateId ?? "").filter(Boolean)
      ],
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    V,
    A.revision,
    s,
    De,
    Te,
    A.permissionMode,
    Ft
  ]);
  const Ht = () => {
    if (e?.discoverStudioBots) {
      xt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: V
      }).then((t) => {
        qt.current = t.groupBindingSignature;
        const n = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        Ut(t), Zs(n), Yn(t?.probeDurationMs), l.syncDiscoveredStudioBots(n), He(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        xt(!1);
      });
      return;
    }
    rn();
  }, on = (t) => {
    t.mcpInstallStatuses && vs((n) => {
      const p = new Set(n);
      for (const f of t.mcpInstallStatuses)
        f.status === "failed" ? p.add(f.botId) : p.delete(f.botId);
      return p;
    });
  }, uc = async (t, n = "local") => {
    if (!So.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        Ti(t, "bind", !0);
        return;
      }
      So.current.add(t);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: n
        });
        vs((f) => {
          const g = new Set(f);
          return p.ok && p.hasVideoStudioMcp ? g.delete(t) : g.add(t), g;
        }), We(p.ok ? "success" : "error"), He(p.messageZh), p.ok && Ht();
      } catch (p) {
        vs((f) => {
          const g = new Set(f);
          return g.add(t), g;
        }), We("error"), He(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        So.current.delete(t);
      }
    }
  }, Ti = (t, n, p) => {
    const g = Se.find((P) => P.botId === t)?.displayName ?? t, I = n === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: g,
        projectPath: V,
        action: n,
        attachVideoStudioMcp: I
      }).then((P) => {
        Pt(null), We(P.ok ? "success" : "error"), He(P.messageZh), n === "bind" && I && vs((R) => {
          const M = new Set(R);
          return P.mcpAttached ? M.delete(t) : M.add(t), M;
        }), P.ok && Ht();
      }).catch((P) => {
        Pt(null), We("error"), He(
          P instanceof Error && P.message ? P.message : "授权或绑定 Studio Bot 失败"
        ), n === "bind" && I && vs((R) => {
          const M = new Set(R);
          return M.add(t), M;
        });
      });
      return;
    }
    Zs(
      (P) => P.map((R) => {
        if (R.botId !== t) return R;
        const M = n === "bind", N = M && (R.signals.hasVideoStudioMcp || !!I);
        return {
          ...R,
          linkState: M ? N ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: N,
            explicitProjectBinding: M
          }
        };
      })
    ), Pt(null), We("success"), He(
      n === "bind" ? `已将「${g}」加入当前工程协作绑定。` : `已将「${g}」移出当前工程协作绑定。`
    );
  }, Mi = () => {
    const t = Se.filter(
      (I) => I.origin === "orca_real_bot"
    );
    if (t.length === 0) return [];
    const n = t.filter((I) => I.linkState !== "unrelated_hidden"), p = t.filter((I) => I.linkState === "unrelated_hidden"), f = (I) => ({
      botId: I.botId,
      displayName: I.displayName,
      agent: I.agent,
      specialtySummary: I.specialtySummary,
      hasVideoStudioMcp: I.signals.hasVideoStudioMcp,
      installedOvsSkills: [...I.signals.installedOvsSkills],
      soulCapabilityTag: I.signals.soulCapabilityTag,
      paused: I.paused,
      linkState: I.linkState,
      ...I.hostLabel !== void 0 ? { hostLabel: I.hostLabel } : {},
      ...I.isRemoteHost !== void 0 ? { isRemoteHost: I.isRemoteHost } : {},
      ...I.server !== void 0 ? { server: I.server } : {}
    }), g = [];
    return n.length > 0 && g.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Tt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: n.map(f)
    }), p.length > 0 && g.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Tt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(f)
    }), g;
  }, Ri = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Un(!0), nt(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Tt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, n]) => {
        Co(t), Dn(
          n.length > 0 ? n : Mi()
        );
      }).catch((t) => {
        nt(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Un(!1);
      });
      return;
    }
    k || Dn(Mi());
  }, nn = (t) => {
    Wa(t), nt(null), ot(null), Nn(!0), Ri();
  }, pc = (t) => {
    if (nt(null), e?.importOrcaGroupToProject) {
      Wt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: V
      }).then((M) => {
        on(M), Fs(M), Bo(M.groupName), mt("success"), ot(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && l.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), Ht();
      }).catch((M) => {
        nt(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        Wt(!1);
      });
      return;
    }
    const n = $n.find((M) => M.groupId === t.groupId), p = [
      ...n?.members ?? [],
      ...Se.filter((M) => M.origin === "orca_real_bot").map((M) => ({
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
    ], f = new Map(p.map((M) => [M.botId, M])), g = t.memberBotIds && t.memberBotIds.length > 0 ? t.memberBotIds.map((M) => f.get(M)).filter((M) => !!M) : n?.members ?? [];
    if (g.length === 0) {
      nt("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const I = g.find((M) => M.botId === t.defaultResponderBotId) ?? g[0], P = t.groupName ?? n?.name ?? "Orca 协作群", R = g.map((M) => M.displayName);
    Bo(P), I && l.setDefaultResponderBotId(I.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: g.map((M) => M.botId)
    }), Fs({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Tt,
      groupName: P,
      linkedBotIds: g.map((M) => M.botId),
      defaultResponderBotId: I?.botId ?? null,
      memberStatuses: g.map((M, N) => ({
        roleKey: `group-member-${N + 1}`,
        requestedName: M.displayName,
        displayName: M.displayName,
        botId: M.botId,
        state: M.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: M.botId === I?.botId,
        hasVideoStudioMcp: M.hasVideoStudioMcp
      })),
      ...Tt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Yi(
          P,
          R,
          V
        )
      } : {},
      messageZh: `已接入团队「${P}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    }), mt("success"), ot(
      `已接入团队「${P}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    );
  }, xi = async (t) => {
    on(t), Fs(t), Co(t.modeUsed), Bo(t.groupName);
    const n = t.linkedBotIds.length, p = t.memberStatuses.length > 0 && n === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || p) {
      Ro(!1), mt("success"), ot(
        t.messageZh ?? `团队「${t.groupName}」全部 ${n} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Ht();
      return;
    }
    const f = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (f ? await Gt(f) : !1) ? (Ro(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (mt("info"), ot(
      t.targetHintZh ?? t.messageZh ?? lo
    )) : (mt("warning"), ot(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (mt("info"), ot(
      t.targetHintZh ?? t.messageZh ?? lo
    ))) : (Ro(!0), mt("warning"), ot(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Ht();
  }, hc = (t) => {
    if (nt(null), e?.provisionTeamFromTemplate) {
      Wt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: V
      }).then((N) => xi(N)).catch((N) => {
        nt(
          N instanceof Error ? N.message : "生成建队指令失败"
        );
      }).finally(() => {
        Wt(!1);
      });
      return;
    }
    const n = Iu(t.templateId);
    if (!n) return;
    const p = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? n.members.filter((N) => t.selectedRoleKeys.includes(N.roleKey)) : n.members, f = t.groupName?.trim() || n.defaultGroupName, g = p.map((N, F) => {
      const $ = t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName;
      return {
        roleKey: N.roleKey,
        requestedName: $,
        displayName: $,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : F === 0,
        hasVideoStudioMcp: !1
      };
    }), I = p.map((N, F) => ({
      name: t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName,
      purpose: N.purposeOneLine,
      isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : F === 0
    })), P = Su({
      groupName: f,
      members: I,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), R = I.map(
      (N) => ku({
        name: N.name,
        purpose: N.purpose,
        ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: P,
      targetHintZh: lo,
      offerCommands: R,
      modeUsed: Tt,
      groupName: f,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: g,
      ...Tt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Yi(
          f,
          g.map((N) => N.displayName),
          V
        )
      } : {},
      messageZh: lo
    };
    xi(M);
  }, mc = (t) => {
    if (nt(null), e?.refreshTemplateProvisioningStatus) {
      Wt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: V
      }).then((n) => {
        on(n), Fs(n), Co(n.modeUsed);
        const p = n.memberStatuses.filter(
          (f) => f.state === "ready_linked"
        ).length;
        mt(p > 0 ? "success" : "info"), ot(
          n.messageZh ?? `已刷新：当前已就绪 ${p} / ${n.memberStatuses.length}。`
        ), n.linkedBotIds.length > 0 && Ht();
      }).catch((n) => {
        nt(
          n instanceof Error ? n.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Wt(!1);
      });
      return;
    }
    mt("info"), ot(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, fc = (t, n) => {
    const p = async (f) => {
      if (!f.ok) {
        Pt(f.botPromptText || null), We("error"), He(f.messageZh);
        return;
      }
      if (f.cardPoppedInOrca === !0) {
        xo(!1), Pt(null), We("success"), He(f.messageZh);
        return;
      }
      if (Pt(f.botPromptText), !await Gt(f.botPromptText)) {
        xo(!0), We("warning"), He(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (xo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        We("warning"), He(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      We("info"), He(f.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: n }).then((f) => p(f)).catch((f) => {
        Pt(null), We("error"), He(
          f instanceof Error ? f.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const f = vu({ name: t, purpose: n }), g = bu(t);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: f,
        targetHintZh: g,
        messageZh: g
      });
    } catch (f) {
      Pt(null), We("error"), He(
        f instanceof Error ? f.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Bi = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Te.map((p) => p.botId)
    }), Zs(
      (p) => p.map((f) => ({ ...f, isDefaultLead: f.botId === t }))
    );
    const n = Se.find((p) => p.botId === t);
    Y(
      `已将「${n?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, an = async (t) => {
    let n = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        n = (await e.continueInOrca({
          projectPath: V ?? A.orcaConnection?.boundProjectPath ?? null,
          ...t
        })).messageZh;
      else if (e?.openOrcaApp) {
        const p = await e.openOrcaApp();
        n = p.ok ? "已打开 Orca 桌面端。" : p.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (p) {
      n = `无法打开 Orca：${p instanceof Error ? p.message : String(p)}`;
    }
    return cr(n), n;
  }, _i = (t, n) => {
    if (!Ks || xn(t) || n && n.length > 0) return !1;
    const p = [
      ...Se,
      ...Et(De)
    ].flatMap(
      (f) => [f.botId, f.displayName, f.displayName.replace(/\s+/g, ""), f.alias, f.mentionHandle].filter((g) => !!g).map((g) => g.trim().replace(/^@/, "").toLowerCase())
    );
    return Pu(t, p).length === 0;
  }, wi = K === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Rs = async (t, n) => {
    if (_i(n.content, n.explicitMentions)) {
      ue(wi);
      return;
    }
    const p = Pe.current, f = () => Pe.current === p && l.isCurrentChatSession(A.id, O.projectChatEpoch);
    if (!f()) return;
    Kn(({ [t]: I, ...P }) => P);
    let g;
    try {
      const I = Date.now(), P = A.tracks.flatMap((N) => N.clips), R = n.rotateOnModelChange ?? mr, M = await e?.sendRoomMessage?.({
        ...n,
        sourceCarrier: s,
        requireOrca: !0,
        ...Re && !n.environmentId ? { environmentId: Re } : {},
        ...os && !R && !n.preferredSessionId && Qe ? {
          preferredSessionId: os,
          preferredSessionBotId: Qe
        } : {},
        ...ft && !n.agentId ? { agentId: ft } : {},
        ...Ot && !n.modelId ? { modelId: Ot } : {},
        ...Is && !n.effort ? { effort: Is } : {},
        ...R ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: A.name.slice(0, 256),
          width: A.settings.width,
          height: A.settings.height,
          fps: A.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((N, F) => Math.max(
            N,
            kt(F.timelineStart) + kt(F.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Ks ? void 0 : De ?? void 0,
          liveProject: A
        }
      });
      if (!f()) return;
      if (R && M?.ok && Xt(!1), M?.dispatchedTargets?.length) {
        const N = Date.now();
        Gs((Z) => {
          const pe = { ...Z };
          for (const me of M.dispatchedTargets)
            me.botId && me.chatId && (pe[me.botId] = me.chatId);
          return pe;
        }), l.appendCollaborationMessages(M.dispatchedTargets.map((Z) => ({
          messageId: `msg_orca_${Z.turnTag}`,
          senderType: "bot",
          senderId: Z.botId,
          senderName: Z.botName,
          content: `已发送给「${Z.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [Z.botId],
          sourceCarrier: s,
          turnTrace: {
            turnId: Z.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: Z.chatId,
            startedAtMs: I,
            orcaChatEnvironment: Z.environment
          },
          createdAtIso: new Date(I).toISOString()
        })), Se, !1);
        const F = l.getCollaborationRoom().messages, $ = [];
        let Q = !1;
        for (const Z of M.dispatchedTargets) {
          const pe = `msg_orca_${Z.turnTag}`;
          if (F.some(
            (ae) => ae.messageId === pe && ae.turnTrace?.state === "working"
          ))
            p.set(pe, {
              target: Z,
              expiresAt: N + mo,
              maxWallClockAt: N + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), Q = !0;
          else {
            const ae = l.findConvergedCollaborationMessage(pe, Z.turnTag);
            ae && $.push(ae);
          }
        }
        Q && (l.setActivePendingMessageIds(new Set(Pe.current.keys())), Vs.current(500));
        for (const Z of $)
          if (await va(l, Z, e, cs), !f()) return;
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
    } catch (I) {
      g = { error: I instanceof Error ? I.message : String(I), botIds: n.explicitMentions };
    }
    if (g && f()) {
      const I = g;
      Kn((P) => ({ ...P, [t]: I }));
    }
  }, gc = async () => {
    it.current += 1;
    const t = it.current;
    for (const [n] of Pe.current)
      l.updateCollaborationMessageTurnState(n, "interrupted", {
        recordHistory: !1
      });
    if (Pe.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), zs(
      (n) => n ? {
        ...n,
        cancelled: !0,
        queuedTargets: [],
        activeRelays: [],
        stoppedReason: "user_stopped",
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
      } : null
    ), e?.stopTeamCollaboration) {
      const n = await e.stopTeamCollaboration({
        projectId: A.id,
        ...$o?.activeChainId ? { rootUserMessageId: $o.activeChainId } : {}
      }).catch(() => {
      });
      n?.relayStatus && it.current === t && l.isCurrentChatSession(A.id, O.projectChatEpoch) && zs(n.relayStatus);
    }
    Y("已停止团队协作，后续接力已取消。");
  }, Ai = y.useRef(/* @__PURE__ */ new Set()), Ei = A.name && A.name.trim() && A.name.trim() !== "未命名工程" ? A.name.trim().toLowerCase().slice(0, 48) : "commercial-video", rs = async (t) => {
    ue(null);
    const n = xn(t.content);
    if (n === "/handoff-orca") {
      await an();
      return;
    }
    if (_i(t.content)) {
      ue(wi);
      return;
    }
    const p = `${A.id}:${O.projectChatEpoch}`, f = A.tracks.every((R) => R.clips.length === 0), g = tn.messages.length > 0;
    let I = t.content;
    if (!go(n) && f && !g && !Ai.current.has(p) && (Ai.current.add(p), e?.manageAestheticSim))
      try {
        const R = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ei,
          limit: 5
        });
        if (!l.isCurrentChatSession(A.id, O.projectChatEpoch))
          return;
        if (R.ok && R.rules.length > 0) {
          const M = Ku(R.rules);
          M && !I.includes("[OVS-Aesthetic-SIM]") && (I = `${M}

${I}`);
        }
      } catch {
      }
    if (!go(n) && Te.length > 0) {
      const R = `msg_u_${crypto.randomUUID()}`;
      l.appendCollaborationMessages([{
        messageId: R,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: t.content.trim() || "（已附加素材文件）",
        attachments: t.attachments ? [...t.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: s,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], Se, !1), await Rs(R, { ...t, content: I });
      return;
    }
    const P = l.dispatchCollaborationRoomTurn(
      {
        content: t.content,
        attachments: t.attachments,
        sourceCarrier: s
      },
      Et(De)
    );
    if (!P.ok) {
      ue(P.messageZh);
      return;
    }
    go(n) && Y(P.summaryZh), P.linkedPatchId && gt(P.linkedPatchId);
  }, rn = () => {
    if (!e?.probeOrcaHost) {
      Ut(Mn);
      return;
    }
    xt(!0), e.probeOrcaHost().then((t) => {
      Ut(t), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: t.runtimeReachable
      });
    }).finally(() => {
      xt(!1);
    });
  }, ji = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && rn();
    });
  }, cn = async () => {
    const t = V ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Pe.current.keys()));
      const n = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        n,
        t
      );
      if (p.ok && p.filePath) {
        const f = p.filePath !== be.current, g = f ? ++W.current : W.current;
        return f && (X(null), ne(!1)), be.current = p.filePath, Rt(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Lt(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((I) => {
          g !== W.current || be.current !== p.filePath || l.setGitHubBinding(I);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return t;
  }, yc = async () => {
    ts(!0), $e(null);
    try {
      const t = await cn();
      if (!t)
        return $e(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const n = t.split(/[/\\]/).pop() ?? t;
      return $e(
        `已保存到独立工程目录（${n}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return $e(fs(t)), null;
    } finally {
      ts(!1);
    }
  }, ln = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const n = ++W.current;
      Oe(!1), qe(void 0), X(null), ne(!1), $e(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), be.current = t.filePath, Rt(t.filePath), Lt(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Pe.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((p) => {
        n !== W.current || be.current !== t.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, vc = () => {
    e?.listLocalProjects && (U(!0), e.listLocalProjects().then((t) => Ds(t)).catch(() => {
    }).finally(() => U(!1)));
  }, bc = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((n) => {
      if (!n) return;
      const p = ++W.current;
      Oe(!1), qe(void 0), Xe(!1), X(null), ne(!1), $e(null), l.applyExternalProjectDocument(n.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: n.filePath, liveSyncPhase: "watching" }), be.current = n.filePath, Rt(n.filePath), Lt(`已打开：${n.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Pe.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(n.filePath).then((f) => {
        p !== W.current || be.current !== n.filePath || l.setGitHubBinding(f);
      }).catch(() => {
      });
    });
  }, Oi = () => {
    e?.newProject && e.newProject().then((t) => {
      W.current += 1, Oe(!1), qe(void 0), rt({ scopeKey: Ie.current, urls: {} }), Xe(!1), Y(null), ue(null), X(null), ne(!1), $e(null), be.current = t.orcaConnection?.boundProjectPath ?? null, Rt(t.orcaConnection?.boundProjectPath ?? null), Lt("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      Lt(t instanceof Error ? t.message : String(t));
    });
  }, Ic = () => {
    !e?.importProjectAsTimelineDialog || st || (pt(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Oe(!1), qe(void 0), l.importProjectAsTimeline(t.project) && Y(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      ue(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      pt(!1);
    }));
  }, Ni = () => {
    const t = l.getSnapshot().project, n = Es(t), p = Ct(t);
    return n.find((f) => f.id === p)?.name ?? "主时间轴";
  }, cs = async () => {
    if (!we || !e?.createGitCheckpoint) return;
    const t = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const n = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(n, t, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${Ni()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), je && xs();
      } catch {
      }
  }, xs = (t) => {
    const n = ++W.current, p = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, f = p && !e?.isAutomaticLiveProjectPath?.(p) ? p : null, g = () => {
      const I = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return n === W.current && I === f;
    };
    if (f && e?.inspectGitHubBinding && e.inspectGitHubBinding(
      f,
      t?.fetchRemote ? { fetchRemote: !0 } : void 0
    ).then((I) => {
      if (!g()) return;
      const P = l.getSnapshot().project.githubBinding;
      if (!t?.fetchRemote && P?.status === "error" && I.status !== "auth_required") {
        l.setGitHubBinding({
          ...I,
          status: "error",
          ...P.lastCommitSummary !== void 0 && !I.lastCommitSummary ? { lastCommitSummary: P.lastCommitSummary } : {},
          ...P.pendingChangeSummary !== void 0 ? { pendingChangeSummary: P.pendingChangeSummary } : {},
          ...P.authGuidanceText !== void 0 && !I.authGuidanceText ? { authGuidanceText: P.authGuidanceText } : {}
        });
        return;
      }
      l.setGitHubBinding(I);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const I = ++le.current;
      oe(!0), e.listGitHubAccountRepos().then((P) => {
        I === le.current && q(P);
      }).catch((P) => {
        if (I !== le.current) return;
        const R = P instanceof Error ? P.message : String(P ?? ""), M = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(R);
        q({
          ok: !1,
          status: M ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: M ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        I === le.current && oe(!1);
      });
    }
    f && e?.listGitVersionHistory ? (ne(!0), e.listGitVersionHistory({ projectFilePath: f, limit: 20 }).then((I) => {
      g() && X(I);
    }).catch(() => {
    }).finally(() => {
      n === W.current && ne(!1);
    })) : ne(!1);
  }, Sc = (t) => {
    const n = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = n && !e?.isAutomaticLiveProjectPath?.(n) ? n : null;
    !p || !e?.rollbackGitVersion || (ts(!0), $e(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: t }).then((f) => {
      f.ok && f.restoredProject ? (Oe(!1), qe(void 0), l.applyExternalProjectDocument(f.restoredProject), f.binding && l.setGitHubBinding(f.binding), $e(f.message), xs()) : (f.binding && l.setGitHubBinding(f.binding), $e(fs(f.message, f.code)));
    }).catch((f) => {
      $e(fs(f));
    }).finally(() => {
      ts(!1);
    }));
  }, dn = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Pe.current.keys()));
    const n = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(n, V, t).then((p) => {
      if (p.ok && p.filePath) {
        const f = be.current ?? V, g = p.filePath !== f;
        g && (W.current += 1, be.current = p.filePath, X(null), ne(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), Rt(p.filePath), Lt(`已保存：${p.filePath.split(/[/\\]/).pop()}`), g && xs();
      }
    });
  }, kc = (t) => {
    fi(!0), ue(null), l.runFourBotDemoPipeline({ templateId: t }).then((n) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), f = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Ye["director-bot"].displayNameZh,
        content: n.messageZh,
        mentions: [],
        routedToBotIds: [...n.activeBotRoles],
        sourceCarrier: s,
        ...n.patchIds[0] ? { linkedProposalId: n.patchIds[0] } : {},
        createdAtIso: p
      };
      l.appendCollaborationMessages([f], Se), Y(
        `${n.messageZh}（耗时 ${(n.elapsedMs / 1e3).toFixed(2)}s）`
      ), n.patchIds[0] && gt(n.patchIds[0]);
    }).finally(() => {
      fi(!1);
    });
  }, Cc = (t, n) => {
    ts(!0), $e(null), ph({
      action: t,
      options: n,
      store: l,
      hostAdapter: e,
      boundProjectPath: V,
      bindProject: cn,
      onPausePlayback: () => {
        Oe(!1), qe(void 0);
      }
    }).then((p) => {
      $e(p.statusMessage), p.ok && xs();
    }).catch((p) => {
      $e(fs(p));
    }).finally(() => {
      ts(!1);
    });
  }, $i = (t) => {
    ue(null), cs().then(() => {
      const n = l.acceptBotPatch(t);
      if (!n.ok) {
        ue(n.error ?? "采纳提案失败");
        return;
      }
      $t === t && gt(null), Y("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, Bs = async (t, n, p) => {
    if (!ht.current.has(t.decisionId)) {
      if (ue(null), t.providerBudgetRequest) {
        const f = t.providerBudgetRequest;
        if (n.actionType === "cancel") {
          const g = e?.rejectUniversalProviderBudget;
          ht.current.add(t.decisionId), Ls(new Set(ht.current));
          try {
            g && await Promise.resolve(g({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            ht.current.delete(t.decisionId), Ls(new Set(ht.current)), l.removePendingNeedsMeCard(t.decisionId), Y(
              K === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (n.actionType === "approve_plan" || n.actionType === "raise_cap") {
          const g = n.payload?.maxBudgetCeilingUsd, I = typeof g == "number" && Number.isFinite(g) && g > 0 ? g : f.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ue(
              K === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          ht.current.add(t.decisionId), Ls(new Set(ht.current));
          try {
            const P = await e.approveUniversalProviderBudget({
              projectId: f.projectId,
              providerId: f.providerId,
              modelId: f.modelId,
              inputSha256: f.inputSha256,
              maxBudgetCeilingUsd: I,
              decisionId: t.decisionId
            });
            if (!P.ok) {
              ue(P.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), Y(
              K === "zh-CN" ? `已授权 ${f.modelId} 单次上限 $${P.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${f.modelId} up to $${P.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const R = Te.find((N) => N.botId === De) ?? Te[0], M = Ks && R ? `@${R.displayName} ` : "";
            rs({
              content: `${M}已批准 ${f.modelId} 单次预算上限 $${P.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${P.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (P) {
            ue(
              P instanceof Error ? P.message : K === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            ht.current.delete(t.decisionId), Ls(new Set(ht.current));
          }
          return;
        }
        return;
      }
      if (n.actionType === "apply_conflict_candidate" && t.conflictId) {
        const f = typeof n.payload?.candidateId == "string" ? n.payload.candidateId : void 0, g = l.resolveConflict({
          conflictId: t.conflictId,
          executionMode: "manual_apply",
          expectedRevision: l.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: f
        });
        g.ok ? (Dt(null), Y(
          `已采纳冲突方案（${g.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ue(g.messageZh);
        return;
      }
      if (n.actionType === "approve_plan" || n.actionType === "downgrade_local" || n.actionType === "raise_cap" || n.actionType === "cancel") {
        const f = typeof n.payload?.timelineProposalId == "string" ? n.payload.timelineProposalId : null;
        if (f) {
          if (n.actionType === "cancel")
            l.rejectTimelineEditProposal(f), Y("已取消本次时间线提案，原镜头保持不变。");
          else if (n.actionType === "approve_plan") {
            await cs();
            const I = l.applyTimelineEditProposal(f, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            I.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ue(I.messageZh);
          } else {
            await cs();
            const I = l.applyTimelineEditProposal(f, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            I.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ue(I.messageZh);
          }
          return;
        }
        const g = l.getSnapshot().activeExecutionPlan;
        if (g && (!t.planId || g.planId === t.planId)) {
          const I = typeof n.payload?.runCostCapUsd == "number" ? n.payload.runCostCapUsd : void 0, P = l.approveExecutionPlan({
            plan: g,
            action: n.actionType,
            ...p ? { stepOverrides: p } : {},
            ...I !== void 0 ? { raisedRunCostCapUsd: I } : {}
          });
          if (!P.ok) {
            ue(P.messageZh);
            return;
          }
          if (P.cancelled) {
            Y(P.messageZh);
            return;
          }
          Qr();
          return;
        }
        if (n.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), Y("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), Y("已按你的选择处理待决策项。");
      }
    }
  }, Di = (t, n) => {
    const p = n.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const g = t.options.find((I) => I.actionType === "downgrade_local");
      if (g) {
        Bs(t, g);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const g = t.options.find((I) => I.actionType === "cancel");
      if (g) {
        Bs(t, g);
        return;
      }
    }
    const f = t.options.find((g) => g.recommended) ?? t.options[0];
    f && (Bs(t, f), Y(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, Ui = (t) => {
    const n = l.rollbackConflictResolution({
      auditId: t,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!n.ok) {
      ue(n.messageZh);
      return;
    }
    ue(null), Y(
      `已一键撤销合并（耗时 ${n.elapsedMs}ms），原有时间线与 ${n.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Pc = async (t, n) => {
    let p = n?.overlayAssets;
    if (t === "local-render" && !p && e?.captureOverlayAssets) {
      const g = l.getSnapshot().project, I = l.exportProvider.createDefaultLocalRenderSpec(g, n?.localRender);
      p = await e.captureOverlayAssets(g, I, {
        outputDir: n?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    l.planExport(t, { ...n, overlayAssets: p });
    const f = l.getSnapshot().lastExportPreview;
    if (e && f) {
      const g = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: t === "local-render" ? `${f.fileName}.txt` : f.fileName,
        mimeType: f.mimeType,
        ...g ? { bytes: g.encode(f.content) } : {}
      });
    }
  }, Gt = async (t) => {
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
      const n = document.createElement("textarea");
      n.value = t, n.setAttribute("readonly", ""), n.style.position = "fixed", n.style.top = "-9999px", n.style.left = "-9999px", n.style.opacity = "0", document.body.appendChild(n);
      try {
        if (n.focus(), n.select(), n.setSelectionRange(0, t.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        n.parentNode && n.parentNode.removeChild(n);
      }
    }
    return !1;
  }, Tc = y.useCallback((t) => l.renameProject(t), [l]), Mc = y.useCallback(() => {
    Ve(!1), Zt(!1), Ce(!1), Ee((t) => !t);
  }, []), Rc = y.useCallback(() => {
    Ve(!1), Zt(!1), Ce(!1), _e((t) => !t);
  }, []), xc = J(() => {
    Ee(!1), _e(!1), Ve(!1), Zt(!1), Ce((t) => {
      const n = !t;
      return n && vc(), n;
    });
  }), Li = y.useCallback(() => Xe((t) => !t), []), Bc = y.useCallback(() => {
    Ve(!1), Ce(!1), Zt((t) => !t);
  }, []), _c = y.useCallback(() => {
    ci("otio"), Uo(!0);
  }, []), wc = y.useCallback(
    () => he((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Ac = y.useCallback(() => {
    Ee(!1), _e(!1), Zt(!1), Ce(!1), Ve((t) => !t);
  }, []), Ec = y.useCallback((t) => l.canUndoChatActions(t), [l]), jc = y.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), Oc = J((t) => {
    cs().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), Nc = J((t, n, p) => {
    l.confirmChatMedia(
      t,
      n,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), $c = J((t, n) => {
    l.confirmAllChatMedia(
      t,
      n,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Dc = y.useCallback((t) => {
    ur(t), Qt(null), Jt(null);
  }, []), Uc = J((t) => {
    jo(t), Qt(null), Jt(null), os && Xt(!0);
  }), Lc = J((t, n) => {
    Qt(t), n && Jt(n), os && Xt(!0);
  }), Fc = J((t) => {
    Jt(t), os && Xt(!0);
  }), io = y.useRef(0), Fi = J((t) => {
    if (!t || !e?.listMemberSessions) return;
    const n = ++io.current;
    qn(!0), e.listMemberSessions({ environmentId: Re, memberId: t }).then((p) => {
      Oo((f) => ({ ...f, [t]: p })), io.current === n && Ss(p);
    }).catch(() => {
      io.current === n && Ss([]);
    }).finally(() => {
      io.current === n && qn(!1);
    });
  }), Hc = J((t) => {
    Wn(t);
    const n = Zn[t];
    Ss(n ?? []);
  }), Gc = J(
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
  ), Kc = J(() => {
    const t = Qe ?? De ?? Te[0]?.botId;
    t && (Wn(t), Fi(t));
  }), zc = J((t) => {
    Qe && Gs((n) => ({
      ...n,
      [Qe]: t
    })), Xt(!1);
  }), Vc = J(() => {
    const t = Qe;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Re,
      memberId: t,
      ...ft ? { agentId: ft } : {},
      ...Ot ? { modelId: Ot } : {},
      ...Is ? { effort: Is } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((n) => {
      n.ok ? (Gs((p) => ({
        ...p,
        [t]: n.session.sessionId
      })), Ss((p) => [n.session, ...p]), Oo((p) => ({
        ...p,
        [t]: [n.session, ...p[t] ?? []]
      })), Xt(!1), Y(`已为成员开启新对话：${n.session.title}`)) : ue(n.error);
    });
  }), Zc = J((t, n) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Re,
      sessionId: t,
      title: n
    }).then((p) => {
      p.ok && (Ss(
        (f) => f.map((g) => g.sessionId === t ? { ...g, title: p.title } : g)
      ), Qe && Oo((f) => ({
        ...f,
        [Qe]: (f[Qe] ?? []).map(
          (g) => g.sessionId === t ? { ...g, title: p.title } : g
        )
      })));
    });
  }), Wc = y.useCallback((t) => br(t), []), qc = J((t) => {
    rs({ ...t, deliveryMode: "steer_now" });
  }), Qc = J(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const n = await e.resolveRuntimeApproval(t);
    return Y(n.messageZh), n;
  }), Jc = J((t, n) => {
    const p = _o[t.messageId], f = p && "error" in p ? p.botIds : void 0;
    if (n.kind === "cold_launch")
      Gs((g) => {
        const I = { ...g };
        for (const P of f ?? (sn ? [sn] : []))
          delete I[P];
        return I;
      }), Rs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f,
        rotateOnModelChange: !0
      });
    else if (n.kind === "switch_fallback_model") {
      const g = Eo.find((P) => P.modelId !== Ot) ?? Eo[0], I = wo.find((P) => P.agentId !== ft) ?? wo[0];
      g && Qt(g.modelId), I && jo(I.agentId), Rs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f,
        agentId: n.agentId ?? I?.agentId,
        modelId: n.modelId ?? g?.modelId,
        rotateOnModelChange: !0
      });
    } else
      Rs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: f
      });
  }), Xc = J((t, n) => {
    Jn(t ?? De ?? null), Qn(n ?? "soul"), No(!0);
  }), Yc = J(Bi), el = y.useCallback(() => Io(!0), []), tl = J(() => nn("import-group")), sl = J(() => nn("create-template")), ol = J(an), nl = y.useCallback(
    (t) => !!Pe.current.get(t)?.blocked,
    []
  ), il = J((t) => {
    const n = Pe.current.get(t);
    if (!n?.blocked) return;
    n.blocked = !1, n.failures = 0;
    const p = Date.now();
    n.expiresAt = p + mo, n.maxWallClockAt = Math.max(n.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: n.interimText ?? `正在重新获取「${n.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Vs.current(0);
  }), al = J((t) => {
    const n = _o[t.messageId];
    n && "error" in n && Rs(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: n.botIds
    });
  }), rl = J(rs), cl = y.useCallback((t) => {
    const n = Pe.current.delete(t);
    l.setActivePendingMessageIds(new Set(Pe.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), Y(
      n ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), ll = y.useCallback((t) => {
    Pr((n) => [...n, t]), Y(`已加入追问队列：${t}`);
  }, []), dl = J(kc), ul = J((t) => {
    rs({ content: t });
  }), pl = J(
    async ({ videoPath: t, contactSheetPngPath: n }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...n ? { outputPngPath: n } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), hl = J(
    async (t) => {
      let n;
      return e?.manageAestheticSim && (n = await e.manageAestheticSim({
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
      }), !n.ok) || await rs({
        content: `[品味纠偏] ${t.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), n;
    }
  ), ml = y.useCallback(() => {
    ci("local-render"), Uo(!0);
  }, []), fl = J(
    (t) => {
      const n = t.timecode ?? t.timecodeRange;
      rs({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${n}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), gl = J($i), yl = y.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), vl = J((t) => {
    l.rejectBotPatch(t), $t === t && gt(null);
  }), bl = J((t) => {
    Dt(null), at && $t === t ? Xe(!1) : (gt(t), Xe(!0));
  }), Il = y.useCallback((t, n) => {
    l.promoteTake(t, n);
  }, [l]), Sl = J((t) => {
    l.setExecutionPermissionMode(t, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), Y({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[t]);
  }), kl = J((t, n) => {
    const p = A.budgetGuard?.cycleCostCapUsd ?? 20, f = Math.max(p, n);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: n,
      cycleCostCapUsd: f
    }), Y(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${n.toFixed(2)} / 周期上限 $${f.toFixed(2)}。`
    );
  }), Cl = y.useCallback(() => {
    ue(null);
    const t = l.runDemoCostApprovalScenario();
    Y(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), Pl = y.useCallback(() => {
    ue(null);
    const t = l.runDemoMultiBotConflictScenario();
    Y(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), Tl = y.useCallback(() => {
    ue(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && Y(t.messageZh);
    });
  }, [l]), Ml = J(Bs), Rl = J(Di), xl = J((t, n) => {
    at && ks?.candidateId === t ? (Xe(!1), Dt(null)) : (gt(null), Dt({ candidateId: t, patch: n }), Xe(!0));
  }), Bl = y.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), _l = J(Ui), wl = y.useCallback(() => Ws(!0), []), Al = J(() => {
    gc();
  }), El = y.useCallback(() => {
    ue(null);
    const t = l.previewShotModelRouting(!0);
    Er(t);
    const n = t.filter(
      (f) => f.chosenChannel === "local_motion_graphic_ae"
    ).length, p = t.reduce(
      (f, g) => f + g.estimatedCostUsd,
      0
    );
    Y(
      `智能选模完成：${n} 个镜头使用本地动效 $0.00，${t.length - n} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${t.some((f) => f.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), jl = J((t) => {
    Xo(t);
  }), Hi = J(ln), Ol = y.useCallback(() => {
    E.restoreExpandedZone(), Ae(!0), D((t) => t + 1);
  }, [E.restoreExpandedZone]), Nl = y.useCallback(() => Oe((t) => !t), []), Gi = y.useCallback(() => l.undo(), [l]), Ki = y.useCallback(() => l.redo(), [l]), $l = y.useCallback(() => {
    Or((t) => {
      const n = !t;
      return n && l.flushBotChoreography(), n;
    });
  }, [l]), Dl = y.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), Ul = J(() => {
    Xo();
  }), Ll = y.useCallback((t) => l.selectClip(t), [l]), Fl = y.useCallback((t) => l.scrubPlayhead(t), [l]), Hl = y.useCallback((t) => l.splitClipAtPlayhead(t), [l]), Gl = y.useCallback((t, n) => l.splitClipAtFrame(t, n), [l]), Kl = y.useCallback(
    (t, n, p) => l.moveClip(t, n, p),
    [l]
  ), zl = y.useCallback(
    (t, n, p) => l.trimClip(t, n, p),
    [l]
  ), Vl = y.useCallback((t) => l.rippleDeleteClip(t), [l]), Zl = y.useCallback((t) => l.closeTrackGaps(t), [l]), Wl = y.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), ql = y.useCallback(async () => {
    if (Fe) return;
    const t = l.getSnapshot().project, n = t.tracks.flatMap((p) => p.clips).find((p) => p.id === t.selectedClipId) ?? t.tracks.filter((p) => p.kind === "audio" || p.kind === "video").flatMap((p) => p.clips).find((p) => p.enabled && p.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(p.mediaRef.uri));
    if (n) {
      if (!e?.cutDeadAir) {
        for (const p of t.tracks)
          (p.kind === "audio" || p.kind === "video") && l.closeTrackGaps(p.id);
        Y("已闭合时间轴空隙（1.0x 原速）。");
        return;
      }
      jt(!0);
      try {
        const p = await e.cutDeadAir({
          projectPath: V,
          timelineId: t.activeTimelineId,
          clipId: n.id,
          attachWordCaptions: !1
        });
        p.ok && p.updatedProject && l.applyWave4Project(p.updatedProject, "去气口/字幕剪辑"), Y(
          p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成 1.0x 去气口剪辑。" : "去气口剪辑未执行。")
        );
      } finally {
        jt(!1);
      }
    }
  }, [V, Fe, e, l]), Ql = y.useCallback(() => {
    Fo(null), ei(!0);
  }, []), Jl = y.useCallback(() => {
    ti(!1);
  }, []), Xl = y.useCallback(() => {
    si(!0);
  }, []), Yl = y.useCallback(() => {
    si(!1);
  }, []), zi = y.useCallback(() => {
    Br((t) => !t);
  }, []), ed = y.useCallback(
    async (t) => {
      if (!Lo) {
        if (!e?.surgicalEditShot) {
          Fo("当前桌面/离线适配器未绑定本地 FFmpeg IPC，请在桌面端运行局部改片。");
          return;
        }
        ii(!0);
        try {
          const n = l.getSnapshot().project, p = await e.surgicalEditShot({
            projectPath: V,
            timelineId: n.activeTimelineId,
            clipId: t.clipId,
            timestampSec: t.timestampSec,
            mode: t.mode,
            prompt: t.prompt,
            provider: t.provider,
            ...t.lightingPreset ? { lightingPreset: t.lightingPreset } : {},
            ...t.cameraMotionPreset ? { cameraMotionPreset: t.cameraMotionPreset } : {},
            ...t.regionBox ? { regionBox: t.regionBox } : {}
          });
          p.ok && p.updatedProject && (l.applyWave4Project(p.updatedProject, `局部改片 (${t.mode})`), ls.current(!0));
          const f = p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成局部改片。" : "局部改片未执行。");
          Fo(f), Y(f);
        } finally {
          ii(!1);
        }
      }
    },
    [Lo, V, e, l]
  ), td = y.useCallback(async () => {
    if (Ho) return;
    const t = l.getSnapshot().project;
    if (!e?.reframeTimeline) {
      l.createTimeline({ name: `${t.name} · 9:16`, settings: { width: 1080, height: 1920 }, switchTo: !1 }), l.createTimeline({ name: `${t.name} · 1:1`, settings: { width: 1080, height: 1080 }, switchTo: !1 }), Y("已无损创建 9:16 / 1:1 多画幅时间轴。");
      return;
    }
    ai(!0);
    try {
      const n = await e.reframeTimeline({
        projectPath: V,
        sourceTimelineId: t.activeTimelineId,
        targetAspectRatios: ["9:16", "1:1"],
        trackingMode: "subject_center",
        renderReframedMedia: !1
      });
      n.ok && n.updatedProject && l.applyWave4Project(n.updatedProject, "多画幅时间轴重构"), Y(
        n.summaryZh ?? n.messageZh ?? (n.ok ? "已完成 9:16 / 1:1 多画幅重构。" : "多画幅重构未执行。")
      );
    } finally {
      ai(!1);
    }
  }, [V, e, Ho, l]), sd = y.useCallback(async () => {
    if (Go) return;
    const t = l.getSnapshot().project;
    if (!e?.scoreTimelineSfx) {
      Y("当前适配器未绑定本地 FFmpeg SFX 合成。");
      return;
    }
    ri(!0);
    try {
      const n = await e.scoreTimelineSfx({
        projectPath: V,
        timelineId: t.activeTimelineId,
        includeTransitions: !0,
        includeHardCuts: !0,
        includeMotionPeaks: !0,
        generateBgmBed: !1,
        duckingDb: -8,
        style: "cinematic_obsidian"
      });
      n.ok && n.updatedProject && (l.applyWave4Project(n.updatedProject, "帧对齐卡点配效"), ls.current(!0)), Y(
        n.summaryZh ?? n.messageZh ?? (n.ok ? "已完成帧对齐卡点配效。" : "卡点配效未执行。")
      );
    } finally {
      ri(!1);
    }
  }, [V, e, Go, l]), od = y.useCallback(
    (t, n, p, f) => {
      l.updateClipInspectParam(t, n, p), e?.patchMotionElement && f && e.patchMotionElement({
        projectPath: V,
        sourceFilePath: f,
        clipId: t,
        targetId: n,
        operation: "set-const",
        payload: { value: p }
      });
    },
    [V, e, l]
  ), nd = y.useCallback((t) => l.toggleTrackSolo(t), [l]), id = y.useCallback((t) => l.toggleTrackMute(t), [l]), ad = y.useCallback((t) => l.toggleTrackLock(t), [l]), rd = y.useCallback(() => {
    l.addVideoTrack();
  }, [l]), cd = y.useCallback(() => {
    l.addAudioTrack();
  }, [l]), ld = y.useCallback(
    (t, n) => {
      l.insertMediaClip(t, n);
    },
    [l]
  ), dd = y.useCallback(
    (t, n, p) => {
      l.upsertSubtitleCue(t, n, p);
    },
    [l]
  ), ud = y.useCallback(() => l.beginHumanTimelineTransaction(), [l]), pd = y.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), hd = y.useMemo(() => {
    const t = (A.assetReferences ?? []).map((f) => `${f.id}:${f.name}:${f.referenceUris.join(",")}`).join("|"), n = Es(A), p = n.map((f) => {
      const I = (f.id === (A.activeTimelineId ?? n[0]?.id) ? A.tracks : f.tracks).map((P) => `${P.id}:${P.clips.map((R) => `${R.id}@${R.mediaRef.uri}`).join(",")}`).join(";");
      return `${f.id}:${f.name}:${I}`;
    }).join("||");
    return `${A.revision}\0${t}\0${p}`;
  }, [A.revision, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId]), md = y.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const n of A.assetReferences ?? [])
      for (const p of n.referenceUris)
        t.add(p);
    return t;
  }, [A.assetReferences]), un = y.useCallback(() => {
    if (!e?.listProjectResources) return;
    const t = Ie.current, n = l.getSnapshot().project.id, p = ++Zo.current;
    Js((f) => ({
      scopeKey: t,
      items: f.scopeKey === t ? f.items : Ke,
      truncated: f.scopeKey === t ? f.truncated : !1,
      loading: !0,
      error: null
    })), e.listProjectResources({ projectId: n }).then((f) => {
      p !== Zo.current || Ie.current !== t || l.getSnapshot().project.id !== n || f.projectId !== n || Js({
        scopeKey: t,
        items: f.items,
        truncated: f.truncated,
        loading: !1,
        error: null
      });
    }).catch((f) => {
      p !== Zo.current || Ie.current !== t || Js((g) => ({
        scopeKey: t,
        items: g.scopeKey === t ? g.items : Ke,
        truncated: !1,
        loading: !1,
        error: f instanceof Error ? f.message : String(f)
      }));
    });
  }, [e, l]), Bt = y.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (Mt.current && (clearTimeout(Mt.current), Mt.current = null), t) {
          un();
          return;
        }
        Mt.current = setTimeout(() => {
          Mt.current = null, un();
        }, 120);
      }
    },
    [e, un]
  ), ls = y.useRef(Bt);
  ls.current = Bt, y.useEffect(() => () => {
    Mt.current && (clearTimeout(Mt.current), Mt.current = null);
  }, []);
  const Vi = y.useRef(null);
  y.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = Vi.current !== Me;
    if (Vi.current = Me, t) {
      Js(
        (n) => n.scopeKey === Me ? n : {
          scopeKey: Me,
          items: Ke,
          truncated: !1,
          loading: !1,
          error: null
        }
      ), Bt(!0);
      return;
    }
    Bt(!1);
  }, [
    e,
    Me,
    hd,
    Bt
  ]);
  const fd = y.useMemo(() => {
    if (e?.listProjectResources) return Ke;
    const t = /* @__PURE__ */ new Map(), n = Es(A), p = A.activeTimelineId ?? n[0]?.id, f = (g) => {
      const I = Ps[g];
      return typeof I == "string" && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(I) ? I : null;
    };
    for (const g of A.assetReferences ?? []) {
      const I = g.referenceUris[0] ?? `ovs://asset/${g.id}`, P = g.kind === "3d_model" || g.kind === "3d", R = g.kind === "audio";
      t.set(I, {
        id: `res_${g.id}`,
        filePath: I,
        uri: I,
        name: g.name,
        mediaKind: P ? "3d" : R ? "audio" : "image",
        category: P ? "3d_motion" : "reference",
        isRenderOutput: !1,
        isReferenceAsset: !0,
        canReveal: !1,
        assetReferenceId: g.id,
        assetReferenceKind: g.kind,
        ...g.brandHexColors ? { brandHexColors: g.brandHexColors } : {},
        sourceTag: "reference_asset",
        playbackUrl: f(I),
        modifiedAtMs: Date.parse(A.updatedAt) || 0,
        usedInTimelineIds: [],
        usedInTimelineNames: []
      });
    }
    for (const g of n) {
      const I = g.id === p ? A.tracks : g.tracks;
      for (const P of I)
        for (const R of P.clips) {
          if (R.mediaRef.kind === "missing") continue;
          const M = R.mediaRef.uri, N = t.get(M);
          if (N) {
            N.usedInTimelineIds.includes(g.id) || t.set(M, {
              ...N,
              usedInTimelineIds: [...N.usedInTimelineIds, g.id],
              usedInTimelineNames: [...N.usedInTimelineNames, g.name]
            });
            continue;
          }
          const F = R.mediaRef.kind === "audio" ? "audio" : R.mediaRef.kind === "image" ? "image" : "video";
          t.set(M, {
            id: `res_${M}`,
            filePath: M,
            uri: M,
            name: R.name,
            mediaKind: F,
            category: F,
            isRenderOutput: !1,
            isReferenceAsset: !1,
            canReveal: !1,
            sourceTag: "local_import",
            playbackUrl: f(M),
            modifiedAtMs: Date.parse(A.updatedAt) || 0,
            usedInTimelineIds: [g.id],
            usedInTimelineNames: [g.name]
          });
        }
    }
    return [...t.values()];
  }, [e, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId, A.updatedAt, Ps]), gd = e?.listProjectResources ? Cs.scopeKey === Me ? Cs.items : Ke : fd, yd = y.useCallback(
    () => Vo((t) => !t),
    []
  ), vd = y.useCallback(
    () => Vo(!1),
    []
  ), bd = y.useCallback(() => {
    Bt(!0);
  }, [Bt]), Id = J(() => {
    Xo().then(() => {
      Bt(!0);
    });
  }), Sd = y.useCallback(
    (t) => {
      const n = t.mediaKind === "audio" ? "audio" : t.mediaKind === "image" ? "image" : "video", p = t.filePath || t.uri;
      if (!p) return !1;
      const f = t.mimeType ?? (n === "audio" ? "audio/wav" : n === "image" ? "image/png" : "video/mp4"), g = t.durationSec && t.durationSec > 0 ? t.durationSec : n === "image" ? 5 : 4, I = n !== "audio" && (t.sourceTag === "blender" || t.sourceTag === "hyperframes" || t.category === "3d_motion"), P = n === "audio" && t.sourceTag === "voiceover";
      try {
        if (!l.importMediaFiles([
          {
            filePath: p,
            name: t.name,
            mimeType: f,
            kind: n,
            durationSeconds: g,
            width: t.width,
            height: t.height,
            hasAudio: n !== "image",
            playbackUrl: t.playbackUrl ?? ""
          }
        ])) return !1;
        const M = l.getSnapshot().project, N = M.selectedClipId;
        if (N && (I || P)) {
          const F = M.settings.fps, $ = P ? "audio" : "video", Z = M.tracks.filter(
            (me) => me.kind === $
          )[1] ?? (P ? l.addAudioTrack() : l.addVideoTrack()), pe = Z.clips.reduce(
            (me, ae) => Math.max(
              me,
              ae.timelineStart.value + ae.sourceRange.duration.value
            ),
            0
          );
          l.moveClip(
            N,
            Z.id,
            ce(pe, F)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && Xs([[p, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, Xs]
  ), kd = y.useCallback(
    (t) => {
      const n = l.getSnapshot().project, p = t.uri || t.filePath;
      if ((n.assetReferences ?? []).find(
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
      ]), I = t.assetReferenceKind && g.has(t.assetReferenceKind) ? t.assetReferenceKind : t.mediaKind === "audio" ? "audio" : t.mediaKind === "3d" || t.sourceTag === "blender" ? "3d_model" : p.includes("characters/") ? "character" : p.includes("products/") ? "product_sku" : "scene";
      let P = 2166136261;
      for (let M = 0; M < p.length; M += 1)
        P ^= p.charCodeAt(M), P = Math.imul(P, 16777619);
      const R = `asset_ref_${(P >>> 0).toString(16).padStart(8, "0")}`;
      return l.upsertAssetReference(
        {
          id: R,
          kind: I,
          name: t.name,
          description: `参考资产：${t.name}`,
          canonicalTraitTokens: [],
          referenceUris: p ? [p] : []
        },
        { matchByContentSha256: !0 }
      ), !0;
    },
    [l]
  ), Cd = y.useCallback(
    async (t) => {
      !e?.revealProjectResource || !t.filePath || await e.revealProjectResource(t.filePath);
    },
    [e]
  );
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: ee,
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: E.layoutStyle,
      "data-theme": ve,
      "data-locale": K,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(E.isResizing),
      "data-expanded-zone": E.expandedZone,
      "data-pro-inspector-open": String(re),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ fe.jsx(
          Bp,
          {
            projectName: A.name,
            locale: K,
            carrierMode: s,
            linkedGroupLabel: Fn ?? (Te.length > 0 ? `Orca 协作群 · ${Te.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: sc?.displayName ?? null,
            splitCompareOpen: at,
            pluginProposalsOpen: Us,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: Ne,
            activeBotCount: tc,
            pendingProposalCount: Ts.length,
            pendingNeedsMeCount: Ft.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: te,
            githubPopoverOpen: je,
            systemPopoverOpen: et,
            projectMenuOpen: Ze,
            onRenameProject: Tc,
            onToggleProjectMenu: xc,
            onToggleOrcaPopover: Mc,
            onToggleGitHubPopover: Rc,
            onToggleSplitCompare: Li,
            onTogglePluginProposals: Bc,
            onOpenExportModal: _c,
            onToggleLocale: wc,
            onToggleSystemPopover: Ac
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Bu,
          {
            open: Us,
            locale: K,
            pendingPatches: Ts,
            pendingNeedsMeCards: Ft,
            activeExecutionPlan: O.activeExecutionPlan,
            conflictSessions: Si,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: ki,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: at ? en?.patchId ?? null : null,
            activeCompareCandidateId: at ? ks?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Ln,
            onClose: () => Zt(!1),
            onAcceptPatch: $i,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), $t === t && gt(null);
            },
            onToggleComparePatch: (t) => {
              Dt(null), at && $t === t ? Xe(!1) : (gt(t), Xe(!0));
            },
            onSelectNeedsMeOption: Bs,
            onFreeformNeedsMeReply: Di,
            onToggleSplitCompareCandidate: (t, n) => {
              at && ks?.candidateId === t ? (Xe(!1), Dt(null)) : (gt(null), Dt({ candidateId: t, patch: n }), Xe(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Ui
          }
        ),
        /* @__PURE__ */ fe.jsx(
          _u,
          {
            open: te,
            locale: K,
            projectName: A.name,
            orcaHostProbe: Ne,
            orcaConnection: A.orcaConnection,
            orcaGroupTitle: Hn,
            discoveredBots: Se,
            boundProjectPath: V,
            probing: gi,
            onClose: () => Ee(!1),
            onRecheckHost: rn,
            onOpenOrcaApp: an,
            onImportTeam: () => {
              Ee(!1), nn("import-group");
            },
            onBindAndWatchProject: cn,
            onCopyText: Gt
          }
        ),
        /* @__PURE__ */ fe.jsx(
          wu,
          {
            open: Ze,
            locale: K,
            boundProjectPath: V,
            projects: ys,
            loading: T,
            statusMessage: yi,
            onClose: () => Ce(!1),
            onOpenNativeDialog: e?.openProjectFile ? ln : void 0,
            onNewProject: e?.newProject ? Oi : void 0,
            onSaveProject: e?.saveProjectFile ? () => dn() : void 0,
            onOpenKnownProject: bc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Au,
          {
            open: je,
            locale: K,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(V) ? null : V,
            projectId: A.id,
            projectName: A.name,
            activeTimelineName: Ni(),
            accountContext: z,
            accountLoading: se,
            versionHistory: ye,
            historyLoading: de,
            autoCheckpointEnabled: we,
            busy: Vr,
            statusMessage: Zr,
            onClose: () => _e(!1),
            onBindProject: e?.bindAndWatchProjectFile ? yc : void 0,
            onRefreshContext: xs,
            onCopyText: Gt,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: tt,
            onRollbackVersion: Sc,
            onRunAction: Cc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Eu,
          {
            open: et,
            locale: K,
            revision: A.revision,
            invariantsValid: O.invariants.valid,
            boundProjectPath: V,
            diagnostics: Kr,
            statusNote: yi,
            onClose: () => Ve(!1),
            onOpenProjectFile: e?.openProjectFile ? ln : void 0,
            onNewProject: e?.newProject ? Oi : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => dn() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => dn(!0) : void 0,
            onOpenModelSettings: () => Ws(!0)
          }
        ),
        /* @__PURE__ */ fe.jsxs(
          "div",
          {
            className: `aio-main-stage ${L.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              L.embedBotChat && /* @__PURE__ */ fe.jsx(
                _p,
                {
                  canUndoChatActions: Ec,
                  onUndoChatActions: jc,
                  onAdoptChatActions: Oc,
                  onConfirmChatMedia: Nc,
                  onConfirmAllChatMedia: $c,
                  teamLiveStatus: O.teamLiveStatus,
                  locale: K,
                  demoBusy: Fr,
                  demoStatusMessage: Hr,
                  pendingPatches: Ts,
                  takeProposals: Xr,
                  activeComparePatchId: at ? en?.patchId ?? null : null,
                  activeCompareCandidateId: at ? ks?.candidateId ?? null : null,
                  guardrailMessage: Gr,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger ?? Ke,
                  vaultRecords: Dr,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Qo : void 0,
                  activeExecutionPlan: O.activeExecutionPlan,
                  pendingNeedsMeCards: Ft,
                  conflictSessions: Si,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: ki,
                  rolledBackAuditIds: Jr,
                  roomTitle: Fn,
                  orcaGroupTitle: Hn,
                  roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ne?.runtimeReachable,
                  discoveredBots: Se,
                  defaultResponderBotId: De,
                  roomMessages: tn.messages,
                  harnessManifest: dc,
                  continueInOrcaNote: rr,
                  orcaDispatchFeedback: _o,
                  projectName: A.name,
                  environments: lr,
                  activeEnvironmentId: Re,
                  onSelectEnvironment: Dc,
                  installedEngines: wo,
                  loadingEngines: pr,
                  engineModels: Eo,
                  loadingModels: hr,
                  selectedAgentId: ft,
                  selectedModelId: Ot,
                  selectedEffort: Is,
                  onSelectEngine: Uc,
                  onSelectModel: Lc,
                  onSelectEffort: Fc,
                  memberSessions: fr,
                  memberSessionsByBot: Zn,
                  inspectedSessionBotId: Qe,
                  activeSessionId: os,
                  loadingSessions: vr,
                  onOpenSessionsPopover: Kc,
                  onSelectSessionMember: Hc,
                  onLoadMemberSessions: Fi,
                  onReadMemberSessionHistory: e?.readMemberSessionHistory ? Gc : void 0,
                  onSelectSession: zc,
                  onCreateNewSession: Vc,
                  onRenameSession: Zc,
                  mentionOnlyMode: Ks,
                  onToggleMentionOnlyMode: Wc,
                  onSteerNowMessage: qc,
                  onResolveRuntimeApproval: Qc,
                  onRecoverFailedMessage: Jc,
                  onOpenRoleSoulEditor: Xc,
                  queuedFollowUps: Cr,
                  nativeFollowUp: Te.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Yc,
                  onOpenManageBotsDrawer: el,
                  onOpenImportOrcaGroupWizard: tl,
                  onOpenCreateTeamTemplateWizard: sl,
                  onContinueInOrca: ol,
                  canRetryOrcaReply: nl,
                  onRetryOrcaReply: il,
                  onRetryOrcaDispatch: al,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: rl,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Ln,
                  onUpsertNeedsMeCard: Xa,
                  onDismissNeedsMeCard: Ya,
                  onInterruptTurn: cl,
                  onQueueFollowUp: ll,
                  onRunFourBotDemo: dl,
                  onSendInstruction: ul,
                  defaultAestheticScopeTag: Ei,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? pl : void 0,
                  onSubmitTasteCorrection: hl,
                  onDirectExportFromAesthetic: ml,
                  onLocalizedClipRedo: fl,
                  onAcceptPatch: gl,
                  onRetryPatch: yl,
                  onRejectPatch: vl,
                  onToggleComparePatch: bl,
                  onPromoteTakeProposal: Il,
                  onChangePermissionMode: Sl,
                  onUpdateBudgetCap: kl,
                  onTriggerDemoCostApproval: Cl,
                  onTriggerDemoConflict: Pl,
                  onTriggerDemoBudgetCap: Tl,
                  onSelectNeedsMeOption: Ml,
                  onFreeformNeedsMeReply: Rl,
                  onToggleSplitCompareCandidate: xl,
                  onToggleAutoApprovePolicy: Bl,
                  onRollbackConflictAudit: _l,
                  shotRoutingPreview: Ar,
                  onOpenModelSettings: wl,
                  virtualGroupRelayStatus: $o,
                  onStopTeamCollaboration: Al,
                  onTriggerShotRoutingPreview: El,
                  nativeNeedMeSnapshots: oo,
                  nativeNeedMeErrors: oc,
                  onResolveNativeNeedMe: ic,
                  onAuthorizeIntermediateMedia: ac,
                  onAddIntermediateMediaToTimeline: lc,
                  projectFilePath: V,
                  unavailableIntermediateMediaKeys: nc,
                  onResolveIntermediateMedia: e?.resolveChatIntermediateMedia ? rc : void 0,
                  onRefreshBrokenMedia: e?.resolveChatIntermediateMedia ? cc : void 0
                }
              ),
              L.embedBotChat && E.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                bn,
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
              /* @__PURE__ */ fe.jsx(
                wp,
                {
                  locale: K,
                  embedBotChat: L.embedBotChat,
                  project: A,
                  activeClip: Wr,
                  auditioning: !!Jo,
                  activeGraph: bi,
                  playbackUrls: Ps,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: Lr,
                  previewProxyStatusByUri: Ur,
                  projectFilePath: V,
                  luts: A.luts,
                  playhead: A.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: qs,
                  canUndo: O.canUndo,
                  canRedo: O.canRedo,
                  cursorsHidden: Nt,
                  splitCompareOpen: at,
                  splitPositionPct: Nr,
                  comparePatch: en,
                  isExpanded: E.expandedZone === "preview",
                  onToggleExpand: E.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? jl : void 0,
                  onOpenProject: e?.openProjectFile ? Hi : void 0,
                  onGenerateFirstShot: Ol,
                  onTogglePlay: Nl,
                  onUndo: Gi,
                  onRedo: Ki,
                  onToggleCursorsHidden: $l,
                  onToggleSplitCompare: Li,
                  onChangeSplitPosition: $r,
                  onOpenEditingRoom: Ql,
                  viralityReport: ni,
                  viralityOverlayOpen: oi,
                  onToggleViralityOverlay: zi
                }
              ),
              re && E.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                bn,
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
              /* @__PURE__ */ fe.jsx(
                ju,
                {
                  generationCard: /* @__PURE__ */ fe.jsx(
                    Ap,
                    {
                      project: A,
                      clip: yt,
                      focusPrompt: xe,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Ko,
                      quote: e?.falQuote,
                      run: qr,
                      adopt: (t) => {
                        const n = l.adoptFalTake(t);
                        return n && Oe(!1), n;
                      },
                      audition: (t, n) => {
                        Oe(!1), qe({ clipId: t, takeId: n }), l.selectClip(t);
                        const p = Os(l.getSnapshot().project);
                        p && l.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => Ws(!0)
                    }
                  ),
                  locale: K,
                  connectedMemberCount: Te.filter((t) => !t.paused).length,
                  open: re,
                  project: A,
                  activeClip: yt,
                  activeGraph: bi,
                  luts: A.luts,
                  onToggleOpen: () => Ae((t) => !t),
                  onUpdateColorGrade: (t, n, p) => l.updateColorGrade(t, n, p),
                  onUpdateLut3d: (t, n, p, f) => l.updateLut3d(t, n, p, f),
                  onUpdateVisualBible: (t) => l.updateVisualBible(t),
                  onOpenBrandKitModal: () => ti(!0),
                  onOpenViralityModal: Xl,
                  onUpdateAudioMix: (t, n, p) => {
                    const f = A.tracks.filter((g) => g.kind === "audio").map((g) => g.id);
                    l.updateAudioMixSpec(t, {
                      ducking: {
                        enabled: n,
                        attenuationDb: p,
                        bgmTrackIds: f
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    l.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (t, n) => {
                    l.renderAeMotionLayer(t, n);
                  },
                  onSetClipTransition: (t, n, p) => {
                    l.setClipTransition(t, n, p);
                  },
                  onApplyCommercialMotion: (t, n, p) => {
                    l.applyCommercialMotionTemplate(t, n, p);
                  },
                  onClearCommercialMotion: (t) => {
                    l.clearCommercialMotionTemplate(t);
                  },
                  onApplyMotion3D: (t, n) => {
                    l.applyMotion3DScene(t, n);
                  },
                  onClearMotion3D: (t) => {
                    l.clearMotion3DScene(t);
                  },
                  onApplyProgrammaticMotion: (t, n, p) => {
                    l.applyProgrammaticMotionTemplate(t, n, p);
                  },
                  onClearProgrammaticMotion: (t) => {
                    l.clearProgrammaticMotionTemplate(t);
                  },
                  manimProbe: ir,
                  onApplyMathExplainer: (t, n) => {
                    l.applyMathExplainerScene(t, n);
                  },
                  onClearMathExplainer: (t) => {
                    l.clearMathExplainerScene(t);
                  },
                  onUpdateSubtitleCue: (t, n, p) => {
                    l.upsertSubtitleCue(t, n, p);
                  },
                  onPatchMotionParam: od
                }
              )
            ]
          }
        ),
        E.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
          bn,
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
        /* @__PURE__ */ fe.jsx(
          Ep,
          {
            onImportMedia: e?.importMediaFiles ? Ul : void 0,
            importingMedia: di,
            locale: K,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: Ms,
            botActions: Yr,
            choreoEnteringTargets: O.choreoEnteringTargets,
            choreoPendingTargetIds: O.choreoPendingTargetIds,
            choreoActiveTargetId: O.choreoActiveTargetId,
            choreoRevealedTargetIds: O.choreoRevealedTargetIds,
            isPlaying: qs,
            isHumanTimelineDragging: O.isHumanTimelineDragging,
            cursorsHidden: Nt,
            onFlushBotChoreography: Dl,
            canUndo: O.canUndo,
            canRedo: O.canRedo,
            lastTimelineError: O.lastTimelineError,
            nowMs: Yo,
            trackDensity: E.trackDensity,
            onChangeTrackDensity: E.setTrackDensity,
            isExpanded: E.expandedZone === "timeline",
            onToggleExpand: E.toggleExpandTimeline,
            onSelectClip: Ll,
            onScrubPlayhead: Fl,
            onSplitAtPlayhead: Hl,
            onSplitClipAtFrame: Gl,
            onMoveClip: Kl,
            onTrimClip: zl,
            onRippleDeleteClip: Vl,
            onCloseTrackGaps: Zl,
            onSnapCutsToBeats: Wl,
            onToggleTrackSolo: nd,
            onToggleTrackMute: id,
            onToggleTrackLock: ad,
            onAddVideoTrack: rd,
            onAddAudioTrack: cd,
            onInsertMediaClip: ld,
            onUpsertSubtitleCue: dd,
            onUndo: Gi,
            onRedo: Ki,
            onBeginTimelineTransaction: ud,
            onEndTimelineTransaction: pd,
            onSwitchTimeline: (t) => {
              Oe(!1), qe(void 0), l.switchTimeline(t);
            },
            onCreateTimeline: () => {
              Oe(!1), qe(void 0);
              const t = Es(l.getSnapshot().project).length;
              l.createTimeline({ name: `时间轴 ${t + 1}` });
            },
            onDuplicateTimeline: (t) => {
              Oe(!1), qe(void 0), l.duplicateTimeline(t);
            },
            onRenameTimeline: (t, n) => l.renameTimeline(t, n),
            onDeleteTimeline: (t) => {
              Oe(!1), qe(void 0), l.deleteTimeline(t);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? Ic : void 0,
            importingTimelineProject: st,
            onCutDeadAir: ql,
            cuttingDeadAir: Fe,
            onMultiAspectReframe: td,
            reframingTimeline: Ho,
            onScoreTimelineSfx: sd,
            scoringTimelineSfx: Go
          }
        ),
        /* @__PURE__ */ fe.jsx(
          jp,
          {
            presence: Ms,
            containerRef: ee,
            hidden: Nt,
            nowMs: Yo,
            activeTargetId: O.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Ou,
          {
            open: zo,
            locale: K,
            items: gd,
            loading: Cs.loading,
            truncated: Cs.truncated,
            errorMessage: Cs.error,
            assetReferenceUris: md,
            onToggleOpen: yd,
            onClose: vd,
            onRefresh: e?.listProjectResources ? bd : void 0,
            onImportMedia: e?.importMediaFiles ? Id : void 0,
            onAddToTimeline: Sd,
            onSetAsReferenceAsset: kd,
            onRevealInFinder: e?.revealProjectResource ? Cd : void 0
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Nu,
          {
            hostAdapter: e,
            project: A,
            open: Do,
            initialFormat: jr,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => Uo(!1),
            onPlanExport: Pc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          $u,
          {
            open: Mr,
            locale: K,
            activeClip: yt,
            playhead: A.playhead,
            applying: Lo,
            statusMessage: wr,
            onClose: () => ei(!1),
            onApplySurgicalEdit: ed
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Du,
          {
            open: Rr,
            locale: K,
            project: A,
            boundProjectPath: V,
            hostAdapter: e,
            onClose: Jl,
            onApplyUpdatedProject: (t, n) => {
              l.applyWave4Project(t, n);
            },
            onRefreshResources: () => {
              ls.current(!0);
            }
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Uu,
          {
            open: xr,
            locale: K,
            project: A,
            boundProjectPath: V,
            hostAdapter: e,
            report: ni,
            overlayOpen: oi,
            onToggleOverlay: zi,
            onReportUpdated: _r,
            onApplyUpdatedProject: (t, n) => {
              l.applyWave4Project(t, n);
            },
            onClose: Yl
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Lu,
          {
            open: Yt,
            locale: K,
            modelPoolConfig: A.modelPoolConfig,
            budgetGuard: A.budgetGuard,
            costLedger: A.costLedger,
            cycleSpentUsd: A.cycleSpentUsd,
            onClose: () => Ws(!1),
            onUpdateModelPool: (t) => {
              const n = l.updateModelPoolConfig(t);
              Y(
                `已更新模型池配置：共勾选 ${n.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (t) => {
              const n = l.updateBudgetGuard(t);
              Y(
                `已保存三档额度上限：单次 $${n.runCostCapUsd.toFixed(2)} / 工程 $${n.projectCostCapUsd.toFixed(2)} / 周期 $${n.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Gt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Qs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? ji : void 0
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Fu,
          {
            open: bo,
            locale: K,
            discoveredBots: Se,
            defaultResponderBotId: De,
            probeDurationMs: Tr,
            refreshing: gi,
            statusMessage: Ga,
            statusTone: Ka,
            handoffPromptText: za,
            autoExpandPrompt: or,
            hostOffline: Ne !== null && (Ne.status === "installed_not_running" || Ne.status === "not_installed"),
            mcpInstallFailedBotIds: Va,
            onClose: () => Io(!1),
            onRefresh: Ht,
            onAuthorizeBot: Ti,
            onEnsureBotVideoStudioMcp: uc,
            onSetDefaultLead: Bi,
            onProposeNewBot: fc,
            onCopyPrompt: Gt,
            onOpenRoleSoulEditor: (t, n) => {
              Io(!1), Jn(t ?? De ?? null), Qn(n ?? "soul"), No(!0);
            }
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Hu,
          {
            open: Ir,
            locale: K,
            initialTab: Sr,
            bots: Se.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: kr ?? De,
            environmentId: Re,
            onClose: () => No(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Gu,
          {
            open: ko,
            initialTab: Za,
            locale: K,
            provisioningMode: Tt,
            existingGroups: $n,
            discoveredBots: Se,
            loadingGroups: qa,
            busy: Qa,
            provisioningResult: Po,
            statusMessage: er,
            statusTone: tr,
            errorMessage: nr,
            autoExpandPrompt: sr,
            onClose: () => Nn(!1),
            onRefreshGroups: Ri,
            onImportGroup: pc,
            onProvisionTemplate: hc,
            onRefreshTemplateStatus: mc,
            onCopyGuidedSetup: Gt,
            onOpenOrcaApp: ji
          }
        )
      ]
    }
  );
}
const bh = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "e19bf72ab9d2cb752d2f48e8dd1665ee86830299",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Tu
});
function Ih(b, e) {
  const s = xd.createRoot(b);
  return s.render(qi.createElement(ba, e)), {
    rerender(o) {
      s.render(qi.createElement(ba, o));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  Ch as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Ph as ActiveStudioSessionPointerSchema,
  jm as AestheticScoreBadge,
  Pm as AestheticTasteFeedbackPopover,
  Th as BANNED_TEAM_JARGON_TOKENS,
  Ye as BOT_ROLE_DEFAULTS,
  Mh as BUILTIN_DIRECTOR_SKILL_IDS,
  Rh as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  zd as BotActionEventSchema,
  xh as BotDrivenParameterPatchSchema,
  Kd as BotPresenceStateSchema,
  Bh as BuiltinDirectorSkillIdSchema,
  _h as CLIP_TRANSITION_PRESET_IDS,
  Mm as COMMERCIAL_MOTION_TEMPLATES,
  Rm as COMMERCIAL_MOTION_TEMPLATE_IDS,
  wh as ClipTransitionPresetIdSchema,
  Ra as ClipTransitionSchema,
  Ah as CollaborationRoomStateSchema,
  Ea as CommercialMotionBaseParamsSchema,
  Aa as CommercialMotionTemplateIdSchema,
  Eh as DEFAULT_FAL_MODEL_CATALOG,
  Rn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  jh as DEFAULT_POSTPROCESSING_STACK,
  Oh as DIRECTOR_SKILLS_CATALOG,
  Nh as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  $h as DirectorSkillCatalogEntrySchema,
  Dh as DirectorSkillUpstreamSourceSchema,
  Zd as GitHubBindingStateSchema,
  Uh as GitHubBotActionRequestSchema,
  Lh as MATH_EXPLAINER_TEMPLATES,
  Fh as MATH_EXPLAINER_TEMPLATE_IDS,
  Hh as MIT_GL_TRANSITION_MANIFEST,
  xm as MOTION_3D_PRESETS,
  Gh as MOTION_3D_PRESET_IDS,
  Ud as MathExplainerSceneSchema,
  _d as Motion3DPresetIdSchema,
  Ta as Motion3DSceneSchema,
  jp as MultiBotCursorLayer,
  uu as NeedsMeDecisionCardSchema,
  gu as ORCA_PLUGIN_INSTALL_COMMAND,
  Tu as OVS_CORE_SCHEMA_VERSION,
  Kh as OrcaBotServerInfoSchema,
  zh as OrcaHostProbeResultSchema,
  Vh as OrcaHostProbeResultV2Schema,
  Zh as PRESET_VIDEO_TEAM_TEMPLATES,
  Bm as PROGRAMMATIC_MOTION_TEMPLATES,
  Wh as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  qh as PluginSidebarCockpitStateSchema,
  Qh as PostprocessingStackSchema,
  Fd as ProgrammaticMotionParamsSchema,
  Jh as ProgrammaticMotionSceneSchema,
  Ld as ProgrammaticMotionTemplateIdSchema,
  ds as ProjectDocumentSchema,
  Xh as ProjectVisualBibleSchema,
  Yh as ProposeNewStudioBotResultSchema,
  em as ReadMemberSessionHistoryInputSchema,
  tm as ReadMemberSessionHistoryResultSchema,
  sm as StudioBotCapabilityRecordSchema,
  om as StudioCarrierModeSchema,
  nm as StudioHostCapabilitiesSchema,
  lo as TEAM_CREATION_HANDOFF_HINT_ZH,
  im as TeamProvisioningError,
  am as TeamProvisioningResultSchema,
  rm as TimelineSequenceSchema,
  bh as VENDOR_PROVENANCE,
  Om as VisualTreatmentCard,
  ba as WorkbenchApp,
  dh as WorkbenchStore,
  Gd as applyConfirmedBotPatchToProject,
  Jd as applyTimelineEditProposalInProject,
  cm as assertSafeCliBotRef,
  Yi as buildGuidedGroupSetupPayload,
  lm as buildMultiBotCollabPrompt,
  ku as buildSanitizedOfferCommand,
  vu as buildSingleBotCreationPromptZh,
  bu as buildSingleBotCreationTargetHintZh,
  Su as buildTeamCreationBotPromptZh,
  dm as classifyStudioBotLinkState,
  Et as createBuiltinLocalPerspectiveBots,
  St as createDefaultCollaborationRoomState,
  yu as createDefaultHarnessManifest,
  um as createDefaultPostprocessingStack,
  pm as createInitialProject,
  ce as createRationalTime,
  fu as createStudioHostCapabilities,
  ze as createTimeRange,
  Ia as createTimelineInProject,
  Pa as deleteTimelineInProject,
  Sa as duplicateTimelineInProject,
  Hd as fromBridgeV1ApplyBotPatch,
  hm as fromBridgeV1GitHubSyncAction,
  Ct as getActiveTimelineId,
  mm as getDirectorSkillById,
  fm as getDirectorSkillsForRole,
  gm as getMitTransitionManifestEntry,
  ip as getMotion3DPreset,
  bp as getProgrammaticMotionTemplate,
  Es as getProjectTimelines,
  $d as importTimelinesIntoProject,
  qd as inspectTimelineForProject,
  xp as isBotPresenceActive,
  ym as isBuiltinDirectorSkillId,
  _m as listCommercialMotionTemplates,
  vm as listMitTransitionPresets,
  wm as listMotion3DPresets,
  Am as listProgrammaticMotionTemplates,
  bm as matchExplicitDirectorSkillIdInText,
  Ih as mountWorkbenchUi,
  Qd as proposeTimelineEditInProject,
  Ca as renameTimelineInProject,
  Nm as resolveActiveClipTransitionAtPlayhead,
  $m as resolveClipCommercialMotion,
  hu as routeRoomMessage,
  Im as sanitizeSafeCliBotRef,
  Sm as searchOfflineFalModels,
  su as selectModelForShot,
  ka as switchTimelineInProject,
  Je as syncActiveTimelineSnapshot,
  km as toBridgeV1Snapshot,
  It as validateProjectInvariants
};
