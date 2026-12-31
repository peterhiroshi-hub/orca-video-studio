/* Bundled offline from IcestoneTech/video-studio-core@40df313b2c9d13acc59dd3f1945e1c963bfa718f (@ovs/workbench-ui) */
import { r as v, j as fe, c as Bd, R as Qi } from "./react-vendor.js";
import { getActiveTimelineId as Ct, aB as fo, B as En, syncActiveTimelineSnapshot as Je, createTimelineInProject as Sa, getProjectTimelines as Es, duplicateTimelineInProject as ka, switchTimelineInProject as Ca, renameTimelineInProject as Pa, deleteTimelineInProject as Ta, createTimeRange as ze, ClipSchema as gs, S as _d, z as kt, aC as wd, M as Ma, createRationalTime as ce, aD as Ra, aE as xa, validateProjectInvariants as It, aF as St, o as Ba, t as Ad, aG as Ed, createBlankStudioProject as jd, ProjectDocumentSchema as ds, AssetReferenceSchema as hn, l as Od, aH as Nd, aI as $d, importTimelinesIntoProject as Dd, aJ as Ud, MathExplainerSceneSchema as Ld, e as Fd, d as Hd, aK as Kd, Z as Ye, ac as Gd, aL as zd, aM as Vd, aN as Zd, aO as Wd, a as qd, aP as Qd, aQ as Jd, aR as Xd, aS as Yd, a4 as Ji, az as eu, a8 as tu, aT as su, ae as xn, aU as ou, aV as nu, a3 as iu, aW as au, aX as Xi, aY as ru, aZ as mn, a_ as cu, a$ as lu, b0 as du, b1 as uu, b2 as pu, a6 as Et, parseOvsActionsFromReply as ro, orcaHistoryFingerprint as co, b3 as bt, b4 as fn, extractFallbackLocalMediaActionsFromReply as gn, b5 as hu, b6 as Bn, routeRoomMessage as mu, a9 as fu, b7 as go, b8 as gu, a5 as Yi, am as yu, a7 as vu, b9 as bu, ba as Iu, bb as Su, bc as ku, bd as Cu, be as ea, af as Pu, bf as lo, extractRawMentionHandles as Tu, O as Mu } from "./core-schema.js";
import { bg as Mh, bh as Rh, bi as xh, BUILTIN_DIRECTOR_SKILL_IDS as Bh, bj as _h, bk as wh, BuiltinDirectorSkillIdSchema as Ah, U as Eh, bl as jh, bm as Oh, as as Nh, bn as $h, DIRECTOR_SKILLS_CATALOG as Dh, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Uh, DirectorSkillCatalogEntrySchema as Lh, DirectorSkillUpstreamSourceSchema as Fh, bo as Hh, MATH_EXPLAINER_TEMPLATES as Kh, MATH_EXPLAINER_TEMPLATE_IDS as Gh, w as zh, bp as Vh, bq as Zh, br as Wh, bs as qh, aA as Qh, bt as Jh, bu as Xh, c as Yh, bv as em, ProjectVisualBibleSchema as tm, bw as sm, ReadMemberSessionHistoryInputSchema as om, ReadMemberSessionHistoryResultSchema as nm, bx as im, by as am, bz as rm, bA as cm, bB as lm, TimelineSequenceSchema as dm, bC as um, an as pm, bD as hm, bE as mm, createInitialProject as fm, bF as gm, getDirectorSkillById as ym, getDirectorSkillsForRole as vm, D as bm, isBuiltinDirectorSkillId as Im, bG as Sm, matchExplicitDirectorSkillIdInText as km, bH as Cm, ar as Pm, ah as Tm } from "./core-schema.js";
import { I as Ru, W as _a, D as uo, d as ta, e as xu, f as Bu, P as _u, O as wu, g as Au, G as Eu, S as ju, h as Ou, R as Nu, E as $u, i as Du, B as Uu, V as Lu, j as Fu, k as Hu, T as Ku, l as Gu, m as fs, n as zu } from "./workbench-modals.js";
import { A as Rm } from "./workbench-modals.js";
import { D as Vu, q as Zu, s as Wu, v as qu, t as Qu, u as Ju, w as Xu, x as Yu, y as ep, A as tp, B as sp, z as op, E as np, F as ip, G as wa, H as $s, I as _n, J as Aa, K as yo, j as ap, k as Ea, m as ja, l as Oa, T as hs, L as Na, O as rp, Q as sa, R as oa, S as cp, U as vo, V as na, X as ia, Y as aa, Z as ra, _ as lp, $ as dp, a0 as up, a1 as pp, a2 as hp, a3 as mp, a4 as fp, a5 as yn, a6 as gp, a7 as yp, a8 as vp, a9 as bp, n as Ip } from "./ovs-engines.js";
import { o as Bm, aa as _m, M as wm, P as Am, ab as Em, ac as jm, ad as Om } from "./ovs-engines.js";
import { r as Sp, p as kp, b as wn, g as Cp, B as Pp, d as us, e as vn, h as Os, i as Tp, j as Mp, k as Rp, l as ps, m as xp, n as Bp, A as _p, o as wp, q as bn, P as Ap, F as Ep, s as jp, M as Op, t as Np, v as ca } from "./workbench-components.js";
import { w as $m, V as Dm, x as Um, y as Lm } from "./workbench-components.js";
const la = "ovs.webgpu-compositor", da = "ovs.export-interop", ua = Vu.id, jn = {
  serializeProjectToOtio: Xu,
  validateOtioDocument: Ju,
  exportProjectToFcpxml: Qu,
  validateFcpxmlDocument: qu,
  createDefaultLocalRenderSpec: Wu,
  planFfmpegRender: Zu
}, $p = [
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
function pa(m) {
  const e = m.list(), s = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), o = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), a = $p.filter(
    (u) => e.some(
      (f) => !f.isMock && f.capabilities.includes(u)
    )
  ), n = s.length, r = n > 0 ? "external_enhanced" : "builtin_ready", d = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : ip;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: o.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: a
  };
}
function Dp() {
  return {
    manifest: {
      id: la,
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
      const m = Date.now(), e = await kp(), s = Math.max(0, Date.now() - m);
      return {
        connectorId: la,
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
    async invoke(m) {
      return Sp(m);
    }
  };
}
function Up(m = jn) {
  return {
    manifest: {
      id: da,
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
        connectorId: da,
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
      return wn(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function Lp(m = {}, e = {}) {
  const s = e.exportProvider ?? jn, o = new Yu(m);
  return o.register(Dp()), o.register(Up(s)), ep(o, e.aiProviders), o.register(new tp(e.aeBridge)), o.register(new sp()), o.register(new op()), o.register(np()), o;
}
function Fp(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new wa(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function Hp(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new wa(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function ms(m, e) {
  return JSON.stringify([m, e]);
}
function dt(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function ha(m, e, s) {
  const o = [], a = [], n = [], r = /* @__PURE__ */ new Set();
  for (const d of m) {
    if (d.type !== "import_local_media") {
      o.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: u, startSec: f, title: h } = d, S = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      u,
      u === void 0 ? f : void 0,
      h
    ]), B = S(d.filePath);
    if (r.has(B)) continue;
    const k = e ? await e(d, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in k) {
      n.push(k.error);
      continue;
    }
    const b = S("pending" in k ? k.pending.filePath : k.filePath);
    r.has(b) || ("pending" in k ? a.push(k.pending) : o.push({ ...d, filePath: k.filePath })), r.add(B), r.add(b);
  }
  return { ready: o, pending: a, warnings: n };
}
class Kp {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const o = new Set(s.messages.flatMap((n) => {
      const r = n.turnTrace?.actionExecution;
      return r && (dt(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of s.executedActionBatchKeys)
      a.get(n) !== "settled" && a.set(n, o.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function Gp(m, e) {
  const s = [], o = [];
  for (const a of m) {
    if (a.type === "propose_ai_generation") continue;
    if (a.type !== "import_local_media") {
      s.push({ action: a });
      continue;
    }
    const n = await e?.(a.filePath).catch(() => {
    });
    n?.ok ? s.push({ action: a, media: n.media }) : o.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: s, warnings: o };
}
function ws(m, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((o) => o.id === e.id ? { ...e, clips: s } : o) };
}
function ma(m, e, s) {
  return xa.parse({ id: s, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function $a(m, e) {
  const s = (c) => En(c, e), o = (c, u) => {
    const f = Math.round((kt(c) + kt(u)) * e);
    return ce(Math.max(u.value > 0 ? 1 : 0, f - s(c).value), e);
  }, a = (c) => ({
    startTime: s(c.startTime),
    duration: o(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: s(c.time),
    duration: c.duration && o(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: s(c.beat.time) }
  }), r = (c) => ({
    ...c,
    availableRange: c.availableRange && a(c.availableRange)
  });
  return Je({
    ...m,
    playhead: s(m.playhead),
    tracks: m.tracks.map((c) => ({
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
        takes: u.takes.map((f) => ({ ...f, mediaRef: r(f.mediaRef) })),
        markers: u.markers.map(n),
        subtitleCues: u.subtitleCues.map((f) => ({ ...f, range: a(f.range) })),
        beatMarkers: u.beatMarkers.map((f) => ({ ...f, time: s(f.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function fa(m) {
  return m.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Da(m) {
  const e = m.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function zp(m, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (m === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const o = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return o ? `V${o[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (m === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const o = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return o ? `A${o[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (m === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const o = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return o ? `S${o[1]} 字幕` : e;
  }
  return e ?? m;
}
function Ua(m, e, s, o = !1) {
  const a = s ? m.tracks.find((n) => n.id === s) : m.tracks.find((n) => n.kind === e);
  if (s) {
    if (a) {
      if (a.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${a.kind} 轨，不能导入 ${e} 素材。`);
      return a;
    }
    const n = Da(s);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!o)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return a;
}
function Vp(m, e) {
  try {
    if (Ua(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function Zp(m, { action: e, media: s }, o) {
  const a = m.settings.fps, n = (b) => ce(b, a), r = (b) => Math.round(kt(b) * a), d = (b, x, w = 0) => b ?? (x === void 0 ? w : Math.round(x * a)), c = (b, x, w = !1) => {
    const C = Ua(m, b, x, w);
    if (C) return { track: C, project: m };
    const _ = x ?? (b === "subtitle" ? "trk_s1" : b === "audio" ? "trk_a1" : b === "video" ? "trk_v1" : `${o}_track`), j = Ra.parse({ kind: b, id: _, name: zp(b, _) });
    return { track: j, project: { ...m, tracks: [...m.tracks, j] } };
  };
  if (e.type === "create_timeline") {
    const b = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, x = e.aspectRatio ? b[e.aspectRatio] : void 0, w = e.width ?? x?.[0], C = e.height ?? x?.[1];
    return {
      project: Sa(m, {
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
    const b = Es(m), x = (w) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const C = b.filter((_) => _.name === e.name);
        if (C.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (C.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${C.map((_) => _.id).join("、")}），请指定具体的 timelineId。`);
        return C[0].id;
      }
      if (w)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return Ct(m);
    };
    return e.type === "duplicate_timeline" ? { project: ka(m, x(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Ca(m, x(!0)) } : e.type === "rename_timeline" ? { project: Pa(m, e.timelineId ?? Ct(m), e.name) } : { project: Ta(m, x(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: b, width: x = m.settings.width, height: w = m.settings.height, fps: C = a } = e, _ = C === a ? m : $a(m, C);
    return { project: Je({ ..._, name: b ?? m.name, settings: { ..._.settings, width: x, height: w, fps: C } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const b = e.type === "add_shot_clip" ? e : void 0, x = b?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), w = b?.trackKind ?? (x && b ? m.tracks.find((l) => l.id === x)?.kind ?? Da(x) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), C = c(w, x, !!b?.trackKind);
    if (C.track.locked) throw new Error("轨道已锁定。");
    const _ = s ? Math.floor(s.durationSeconds * a + 1e-6) : d(b?.durationFrames, b?.durationSec, 3 * a), j = ze(n(0), n(Math.max(1, Math.round(_))));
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
          timelineStart: n(d(e.startFrame, e.startSec, 0)),
          sourceRange: j,
          nodeGraphId: m.nodeGraphs[0]?.id,
          mediaRef: l
        }), O = ws(C.project, C.track, []);
        return { project: $s(O, C.track.id, ee), primary: ee };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const ee = fa(s.filePath), O = C.track.clips.find(
          (H) => fa(H.mediaRef.uri) === ee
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
              C.track.clips.map((G) => G.id === O.id ? H : G)
            ),
            primary: H,
            warning: `目标轨道 ${C.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const K = C.track.clips.reduce((l, ee) => Math.max(l, r(ee.timelineStart) + r(ee.sourceRange.duration)), 0), L = gs.parse({
      id: o,
      name: e.title ?? b?.label ?? s?.name ?? "分镜",
      timelineStart: n(d(e.startFrame, e.startSec, K)),
      sourceRange: j,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: b ? { storyboard: !0, label: b.label, notes: b.notes, prompt: b.prompt, colorTag: b.colorTag } : void 0,
      transitionIn: b?.transitionIn ? ma(b.transitionIn, Math.min(0.5, _ / a), `${o}_in`) : void 0
    });
    return { project: $s(C.project, C.track.id, L), primary: L };
  }
  if (e.type === "upsert_subtitle") {
    const b = c("subtitle");
    let x = e.subtitleId ?? `${o}_cue`, w = e.subtitleId ? b.track.clips.find((H) => H.subtitleCues.some((G) => G.id === x)) : void 0, C = w?.subtitleCues.find((H) => H.id === x);
    const _ = d(e.startFrame, e.startSec, r(C ? C.range.startTime : m.playhead)), j = d(e.endFrame, e.endSec, C ? _ + r(C.range.duration) : _ + Math.round(2 * a));
    if (j <= _) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const H = e.text.trim(), G = j - _;
      for (const he of b.track.clips) {
        const ve = he.subtitleCues.find(
          (ke) => ke.text.trim() === H && r(ke.range.startTime) === _ && r(ke.range.duration) === G
        );
        if (ve) {
          w = he, C = ve, x = ve.id;
          break;
        }
      }
    }
    const K = _d.parse({ id: x, text: e.text, range: ze(n(_), n(j - _)), style: e.style ?? C?.style }), L = w ?? b.track.clips.find((H) => H.metadata?.chatSubtitleCarrier === !0) ?? b.track.clips.find((H) => H.mediaRef.uri.startsWith("ovs://subtitles/")), l = L ?? gs.parse({
      id: o,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: ze(n(0), n(j)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), ee = l.subtitleCues.some((H) => H.id === x) ? l.subtitleCues.map((H) => H.id === x ? K : H) : [...l.subtitleCues, K], O = {
      ...l,
      subtitleCues: ee,
      sourceRange: { ...l.sourceRange, duration: n(Math.max(j, r(l.sourceRange.duration))) }
    };
    return { project: ws(b.project, b.track, L ? b.track.clips.map((H) => H.id === l.id ? O : H) : [...b.track.clips, O]), primary: { ...O, timelineStart: n(_) } };
  }
  if (e.type === "update_color_grade") {
    const b = m.nodeGraphs.find((D) => D.nodes.some((E) => E.kind === "color_grade"));
    if (!b) throw new Error("未找到调色节点。");
    const x = Cp(m.luts), w = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, C = w && x.find((D) => D.id === w || D.title === w), _ = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, j = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, K = (D, E, te) => Math.max(E, Math.min(te, D)), L = j(e.exposure), l = j(e.contrast), ee = j(e.saturation), O = j(e.temperature), H = j(e.warmth), G = L !== void 0 || l !== void 0 || ee !== void 0 || O !== void 0 || H !== void 0, he = !!(e.lutPreset && !C && _ === void 0);
    if (he && !G) {
      const D = x.map((E) => E.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let ve = O;
    ve === void 0 && H !== void 0 && (ve = Math.abs(H) <= 1 ? H * 100 : H);
    const ke = ve === void 0 ? _ : K(ve, -100, 100), re = b.nodes.map((D) => {
      if (D.kind === "lut_3d" && C) return { ...D, params: { ...D.params, lutId: C.id } };
      if (D.kind !== "color_grade") return D;
      const E = L !== void 0 ? K(L, -6, 6) : D.params.exposure, te = l !== void 0 ? K(l, 0, 3) : D.params.contrast, Ee = ee !== void 0 ? K(ee, 0, 3) : D.params.saturation, je = ke ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: E, contrast: te, saturation: Ee, temperature: je } };
    }), Ae = C && re.some((D) => D.kind === "lut_3d") && !m.luts.some((D) => D.id === C.id), xe = he ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...m,
        luts: Ae ? [...m.luts, C] : m.luts,
        nodeGraphs: m.nodeGraphs.map((D) => D.id === b.id ? { ...b, nodes: re } : D)
      },
      ...xe ? { warning: xe } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const u = "trackId" in e ? e.trackId : void 0, f = "clipIndex" in e ? e.clipIndex : void 0, h = e.clipId ?? (f === void 0 ? m.selectedClipId : void 0), S = m.tracks.find((b) => u ? b.id === u : h ? b.clips.some((x) => x.id === h) : b.kind === "video"), B = h ? S?.clips.find((b) => b.id === h) : S?.clips[f ?? -1];
  if (!S || !B) throw new Error("未找到目标片段。");
  if (S.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: ws(m, S, S.clips.filter((b) => b.id !== B.id)) };
  if (e.type === "split_clip") {
    const b = n(d(e.atFrame, e.atSec, r(m.playhead))), x = _n(m, B.id, b), w = x.tracks.find((C) => C.id === S.id)?.clips.find((C) => r(C.timelineStart) === b.value);
    return { project: x, primary: w };
  }
  if (e.type === "move_clip") {
    const b = n(d(e.startFrame, e.startSec, r(B.timelineStart)));
    return { project: Aa(m, B.id, e.targetTrackId ?? S.id, b), primary: { ...B, timelineStart: b } };
  }
  if (e.type === "trim_clip") {
    const b = r(B.sourceRange.startTime), x = e.inFrame ?? b, w = b + r(B.sourceRange.duration), C = e.outFrame ?? d(e.durationFrames, e.durationSec, w - x) + x;
    if (C <= x) throw new Error("修剪后的片段必须大于零帧。");
    let _ = m;
    return C > w && (_ = yo(_, B.id, "out", n(C - w))), x !== b && (_ = yo(_, B.id, "in", n(x - b))), C < w && (_ = yo(_, B.id, "out", n(C - w))), { project: _, primary: _.tracks.find((j) => j.id === S.id)?.clips.find((j) => j.id === B.id) };
  }
  let k;
  if (e.type === "set_transition") {
    const b = Math.min(30, kt(B.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    k = { ...B, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ma(e.transitionType ?? e.typeName ?? "fade", b, o) };
  } else if (e.type === "apply_motion_3d") {
    const b = wd.parse(e.preset), x = Ma.parse({ ...ap(b).defaultScene, ...e.params, presetId: b });
    k = { ...B, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const b = Ea.parse(e.preset), x = ja.parse({ ...Oa(b).defaultParams, ...e.params });
    k = { ...B, metadata: { ...B.metadata, commercialMotion: { templateId: b, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: ws(m, S, S.clips.map((b) => b.id === B.id ? k : b)), primary: k };
}
function In(m, e, s) {
  let o = m, a;
  const n = [], r = [];
  let d = 0;
  e.forEach((B, k) => {
    try {
      const b = Ct(o), x = Zp(o, B, `chat_${fo(s).slice(0, 14)}_${k}`);
      if (x.warning && n.push(x.warning), x.project === o) return;
      const w = Ct(x.project);
      o = x.project, w !== b ? a = x.primary : a ??= x.primary, a && a.timelineStart.rate !== o.settings.fps && (a = { ...a, timelineStart: En(a.timelineStart, o.settings.fps) }), r.push(B.action.type);
    } catch (b) {
      d += 1, n.push(`${B.action.type}：${b instanceof Error ? b.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && o.tracks.some((B) => B.clips.some((k) => k.id === a?.id)) ? o = { ...o, selectedClipId: a.id, playhead: a.timelineStart } : o.selectedClipId && !o.tracks.some((B) => B.clips.some((k) => k.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null }), o = Je(o);
  const c = r.filter((B) => B === "add_shot_clip").length, u = r.filter((B) => B === "upsert_subtitle").length, f = r.includes("update_color_grade"), h = r.filter((B) => B.endsWith("_timeline")).length, S = [
    h ? `${h} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    f ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: o, appliedCount: r.length, skippedCount: d, warnings: n, summaryZh: `已同步时间轴：${S || `${r.length} 项编辑`}` };
}
const Ns = (m) => m !== null && typeof m == "object" && !Array.isArray(m), js = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), Sn = (m) => Ns(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function Wp(m, e) {
  const s = ({ revision: o, updatedAt: a, ...n }) => n;
  return !js(s(m), s(e));
}
function kn(m) {
  const e = /* @__PURE__ */ new Map();
  for (const s of m) {
    const o = Ns(s) ? s.messageId ?? s.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, s);
  }
  return e;
}
function An(m, e, s, o) {
  if (js(e, m) || js(e, s)) return s;
  if (js(s, m)) return e;
  if (o && Sn(m) && Sn(e) && Sn(s) && (m.rate !== e.rate || m.rate !== s.rate))
    return js(En(m, s.rate), s) ? e : s;
  if (Ns(e) && Ns(s) && (m === void 0 || Ns(m))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((n) => [n, An(m?.[n], e[n], s[n], o)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (m === void 0 || Array.isArray(m))) {
    const a = kn(m ?? []), n = kn(e), r = kn(s);
    if (a && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => An(a.get(c), n.get(c), r.get(c), o)).filter((c) => c !== void 0);
  }
  return s;
}
function po(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function La(m, e, s, o = !1) {
  const a = e.collaborationRoom, n = s.collaborationRoom, r = m.collaborationRoom ?? (o ? void 0 : a), d = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !a?.messages.length) return m;
  const c = new Map(r?.messages.map((f) => [f.messageId, f])), u = new Map(n?.messages.map((f) => [f.messageId, f]));
  for (const f of a?.messages ?? []) {
    const h = u.get(f.messageId), S = f.turnTrace?.actionExecution, B = h?.turnTrace?.actionExecution;
    S && (!B || !o || B.status === "proposed" && S.status !== "proposed" || B.status === "applied" && S.status === "undone") || !h && (o || f.turnTrace) || po(f) && !po(h) && (!o || !B) ? c.set(f.messageId, f) : h && po(h) && !po(f) && c.set(f.messageId, h);
  }
  return {
    ...m,
    collaborationRoom: {
      ...r ?? St(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function qp(m, e, s, o) {
  if (!m.timelines?.length) return m;
  const a = Ct(m);
  if (s.activeTimelineId === o.activeTimelineId)
    return Je(m);
  const n = Ct(e);
  if (!o.timelines?.length && s.timelines?.length && a !== n) {
    const d = m.timelines.map(
      (u) => u.id === n ? { ...u, settings: o.settings, tracks: o.tracks, playhead: o.playhead, selectedClipId: o.selectedClipId ?? null } : u
    ), c = d.find((u) => u.id === a) ?? d[0];
    return { ...m, timelines: d, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = m.timelines.find((d) => d.id === a) ?? m.timelines[0];
  return {
    ...m,
    activeTimelineId: r.id,
    settings: r.settings,
    tracks: r.tracks,
    playhead: r.playhead,
    selectedClipId: r.selectedClipId ?? null
  };
}
function Fa(m, e) {
  const s = Je(La(e, m, e, !0));
  return It(s).valid ? s : e;
}
function Qp(m, e, s) {
  const o = m.settings.fps !== e.settings.fps || m.settings.fps !== s.settings.fps;
  try {
    const a = La(An(m, e, s, o), e, s), n = qp(a, m, e, s), r = o ? $a(n, n.settings.fps) : n;
    if (It(r).valid) return r;
  } catch {
  }
  return Fa(e, s);
}
function On(m, e, s, o) {
  const a = m.tracks.find((r) => r.id === s && r.kind === e) ?? m.tracks.find((r) => r.kind === e);
  if (a) return { project: m, track: a };
  const n = Ra.parse({ id: m.tracks.some((r) => r.id === s) ? `${s}_${m.revision}` : s, name: o, kind: e });
  return { project: { ...m, tracks: [...m.tracks, n] }, track: n };
}
function Nn(m, e) {
  return m.clips.reduce((s, o) => {
    const a = Ad(ze(o.timelineStart, o.sourceRange.duration));
    return Ba(a, s) > 0 ? a : s;
  }, ce(0, e));
}
function Ha(m, e) {
  return ce(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function Jp(m, e) {
  let s = m;
  const o = m.settings.fps;
  let a;
  for (const [n, r] of e.entries()) {
    const d = r.kind === "audio", c = On(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${m.revision}_${n}`, f = Ha(r.durationSeconds, o), h = ze(ce(0, o), f);
    s = $s(c.project, c.track.id, gs.parse({
      id: u,
      name: r.name,
      timelineStart: Nn(c.track, o),
      sourceRange: h,
      nodeGraphId: d ? void 0 : m.nodeGraphs[0]?.id,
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
function Ka(m, e, s) {
  const o = m.mediaRef.metadata?.duration;
  return Ha(m.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, s);
}
function Xp(m, e, s) {
  const o = m.settings.fps, a = On(m, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return m;
  const r = `clip_${n.id}`;
  if (a.track.clips.some((c) => c.id === r)) return m;
  const d = m.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return $s(a.project, a.track.id, gs.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? Nn(a.track, o),
    sourceRange: ze(ce(0, o), Ka(n, s, o)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function Yp(m, e) {
  const s = m.tracks.find((k) => k.kind === "take-candidates"), o = s?.clips.find((k) => k.takes.some((b) => b.id === e)), a = o?.takes.find((k) => k.id === e);
  if (!o || !a || !s) return m;
  const { track: n, project: r } = On(m, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new hs("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = m.settings.fps, c = n.clips.find((k) => k.id === o.metadata?.generationTargetClipId), u = Ka(a, o.sourceRange.duration.value / d, d), f = ze(
    ce(0, d),
    c && Ba(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), h = {
    ...c ?? o,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? Nn(n, d),
    sourceRange: f,
    nodeGraphId: c?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, S = o.takes.filter((k) => k.id !== e), B = {
    ...r,
    selectedClipId: h.id,
    tracks: r.tracks.map((k) => k.id === n.id ? { ...k, clips: c ? k.clips.map((b) => b.id === h.id ? h : b) : [...k.clips, h] } : k.id !== s.id ? k : { ...k, clips: k.clips.flatMap((b) => b.id !== o.id ? [b] : S.length ? [{ ...b, takes: S, mediaRef: S[0].mediaRef }] : []) })
  };
  return Na(B, h.id, e);
}
const eh = "ovs.ae.v1";
function th(m) {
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
function sh(m, e) {
  const s = _a.find(
    (o) => o.id === m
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
function oh(m, e) {
  const s = {};
  for (const o of m.connectors) {
    if (o.kind !== "ai-provider") continue;
    const n = e.get(o.id)?.manifest?.providerId;
    n && (s[n] = o.health ? o.health.status : "unchecked");
  }
  return s;
}
function nh(m) {
  const e = m.audioMixSpec ?? vo(-14), s = m.voiceProfiles?.[0] ?? null;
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
function ih(m) {
  const e = m.settings.fps, s = m.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), a = m.avSyncAnchors ?? [], n = a.filter((c) => c.kind === "beat_cut"), r = m.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((u) => u.subtitleCues)), d = a.reduce((c, u) => {
    const f = u.provenance?.measuredDriftMs ?? 0;
    return f > c ? f : c;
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
function ah(m) {
  const e = [];
  for (const s of m.tracks)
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
const Vt = 2500, ga = 3e4, rh = "bot-group-member-";
function ya(m) {
  return m.toLowerCase().startsWith(rh);
}
function ho(m) {
  if (!m?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const o = Object.entries(s).filter(([, a]) => a !== void 0).sort(([a], [n]) => a.localeCompare(n));
      return Object.fromEntries(o.map(([a, n]) => [a, e(n)]));
    }
    return s;
  };
  return JSON.stringify(e(m));
}
function At(m) {
  return !!(m.readOnlySideChat || m.turnTrace?.turnId?.startsWith("side_") || m.messageId.startsWith("msg_orca_side_"));
}
function ct(m) {
  return !At(m) && m.messageId.startsWith("msg_orca_") && !m.messageId.startsWith("msg_orca_history_");
}
function Cn(m) {
  if (m.senderType !== "bot" || !m.content.trim()) return !1;
  const e = m.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function wt(m) {
  return m.orcaChatId ?? m.turnTrace?.orcaChatId;
}
function As(m, e, s) {
  return !m || !e || m === e ? !0 : ya(m) || ya(e);
}
function lt(m) {
  return m.turnTrace?.actionExecution?.batchKey ?? ms(m.turnTrace?.turnId ?? m.messageId, m.messageId);
}
function Pn(m, e) {
  const s = m ? { ...m, ...e } : { ...e };
  if (e.playbackUrl === void 0 && "playbackUrl" in e) {
    const { playbackUrl: o, ...a } = s;
    return a;
  }
  return s;
}
const ch = /^ovs-media:\/\/local\/[a-f0-9]{48}(?:[?#].*)?$/i;
function lh(m) {
  const e = m.trim();
  return !e.startsWith(("https:"+"//")) && !e.startsWith(("http:"+"//")) && !e.startsWith("ovs-media://");
}
function va(m) {
  if (typeof m.playbackUrl == "string" && ch.test(m.playbackUrl) && lh(m.sourceUriOrPath)) {
    const { playbackUrl: e, ...s } = m;
    return {
      changed: !0,
      item: { ...s, authorized: !1 }
    };
  }
  return { changed: !1, item: m };
}
function dh(m) {
  let e = !1;
  const s = m.map((o) => {
    const a = o.turnTrace;
    if (!a) return o;
    let n = !1, r = a.intermediateMedia;
    if (a.intermediateMedia?.length) {
      let c = !1;
      const u = a.intermediateMedia.map((f) => {
        const h = va(f);
        return h.changed && (c = !0), h.item;
      });
      c && (n = !0, r = u);
    }
    let d = a.activitySteps;
    if (a.activitySteps?.length) {
      let c = !1;
      const u = a.activitySteps.map((f) => {
        if (!f.mediaItems?.length) return f;
        let h = !1;
        const S = f.mediaItems.map((B) => {
          const k = va(B);
          return k.changed && (h = !0), k.item;
        });
        return h ? (c = !0, { ...f, mediaItems: S }) : f;
      });
      c && (n = !0, d = u);
    }
    return n ? (e = !0, {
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
class uh {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Kp();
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
  aeHostDiagnostics = Ru;
  aeSelectedTemplateId = _a[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = jd(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const o = new Ed(Je(e), {
      maxDepth: 100
    }), a = () => {
      this.cachedBaseDoc = null;
    }, n = o.execute.bind(o), r = o.patchSnapshots.bind(o), d = o.undo.bind(o), c = o.redo.bind(o);
    o.execute = (u, f) => (a(), n(
      {
        ...u,
        apply: (h) => Je(u.apply(h))
      },
      f ? Je(f) : void 0
    )), o.patchSnapshots = (u) => {
      a(), r((f) => Je(u(f)));
    }, o.undo = () => (a(), d()), o.redo = () => (a(), c()), this.history = o, this.exportProvider = s.exportProvider ?? jn, this.connectorRegistry = s.connectorRegistry ?? Lp(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new rp({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Pp(() => this.emit(!0));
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
    }, n = s.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((C) => C.messageId)
    ), d = new Set((e.botActions ?? []).map((C) => C.id)), c = new Map(
      (e.botPresence ?? []).map((C) => [C.botId, C])
    ), u = (C) => {
      if (o?.botId === C && o.displayName && o.displayName !== C && o.displayName.toLowerCase() !== "bot")
        return o.displayName;
      const _ = this.discoveredBots.find(
        (K) => K.botId === C
      )?.displayName;
      if (_ && _ !== C) return _;
      for (let K = n.length - 1; K >= 0; K--) {
        const L = n[K];
        if (L.senderId === C && L.senderName && L.senderName !== C && L.senderName.toLowerCase() !== "bot")
          return L.senderName;
      }
      const j = (s.botPresence ?? []).find(
        (K) => K.botId === C
      )?.displayNameZh;
      if (j && j !== C) return j;
    }, f = {}, h = (C, _) => {
      const j = a(C);
      if (!j) return;
      const K = this.discoveredBots.find((l) => l.botId === j), L = Mp(
        j,
        [_, K?.role, K?.displayName].filter(Boolean).join(" ")
      );
      f[L] || (f[L] = {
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
    const b = n.filter((C) => C.senderType === "bot"), x = b.filter(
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
    if (!w && B.length > 0 && (w = a(B[0].botId)), !w && b.length > 0) {
      const C = b[b.length - 1];
      w = a(C.senderId) ?? a(C.routedToBotIds[0]);
    }
    return !w && o?.preferredRole && f[o.preferredRole] && (w = f[o.preferredRole].botId), {
      ...w ? {
        botId: w,
        displayName: u(w)
      } : {},
      bots: this.discoveredBots,
      ...Object.keys(f).length > 0 ? { roleActors: f } : {}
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
    const s = ah(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((a) => a.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return pa(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const o = ds.parse(e), a = o.id !== this.history.current.id, n = s && !a;
    this.liveProjectBaseline = o, a ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(o, n, !n);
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
    const o = ds.safeParse(e);
    if (!o.success || !It(o.data).valid) return;
    const a = o.data, n = Qp(this.liveProjectBaseline, s, a), r = It(n).valid ? n : Fa(s, a), d = this.adoptedExternalProposalIds.get(a.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (h) => !d.has(h.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = a, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(s, c), f = us(s, c);
    if (f && this.choreographer.startChoreography(
      f,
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
    return Wp(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: pa(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: oh(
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
      audioQc: nh(e),
      syncQc: ih(e),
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
    const o = hn.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((u) => u.id === o.id);
    r < 0 && s.matchByContentSha256 && o.contentSha256 && (r = n.findIndex(
      (u) => u.contentSha256 === o.contentSha256 && u.kind === o.kind
    ));
    const d = r < 0 ? [...n, o] : n.map(
      (u, f) => f !== r ? u : s.replaceExisting ? o : hn.parse({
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
    const o = hn.parse(e), a = Od.parse(s), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((h) => h.id !== o.id),
      o
    ], d = [
      ...(n.consistencyLocks ?? []).filter((h) => h.id !== a.id),
      a
    ], c = sa(r, d, {
      clipId: n.selectedClipId ?? void 0
    }), u = c.valid ? oa(c, { tier: "builtin_baseline" }) : null, f = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${o.name} (${a.scope})`,
      apply: (h) => ({
        ...h,
        revision: f,
        assetReferences: r,
        consistencyLocks: d
      })
    }), this.publishedRevision = f, this.lastCompiledReferencePack = u, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: u };
  }
  upsertVoiceProfile(e) {
    const s = cp(e), a = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== s.id),
      s
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${s.displayName}`,
      apply: (r) => ({
        ...r,
        revision: n,
        voiceProfiles: a
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), s;
  }
  updateAudioMixSpec(e = -14, s = {}) {
    const o = vo(e, s), a = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${o.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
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
    const o = Nd.parse(e), a = $d.parse(s), n = this.getAuthoritativeProject(), r = o.fps, d = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, u = vn.find(
      (E) => E.id === o.recommendedLutId
    ), f = u && !n.luts.some((E) => E.id === u.id) ? [...n.luts, u] : [...n.luts], h = f.some(
      (E) => E.id === o.recommendedLutId
    ) ? o.recommendedLutId : f[0]?.id ?? null, S = n.nodeGraphs.map((E) => ({
      ...E,
      nodes: E.nodes.map(
        (te) => te.kind === "lut_3d" ? { ...te, params: { ...te.params, lutId: h } } : te
      )
    })), B = uo[0], k = /* @__PURE__ */ new Map();
    for (const E of [...B.assets, ...n.assetReferences ?? []])
      k.set(E.id, E);
    const b = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && k.set(b, {
      id: b,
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
    for (const E of n.consistencyLocks ?? [])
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
    o.dominantPaletteHex.length > 0 && w.set(`lock_${b}`, {
      id: `lock_${b}`,
      assetId: b,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const C = [...w.values()], _ = na({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), j = [
      ...(n.voiceProfiles ?? []).filter((E) => E.id !== _.id),
      _
    ], K = vo(a.targetLufs, {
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
    let G = 0;
    for (let E = 0; E < ee; E += O)
      H.push({
        id: `beat_rep_${G + 1}`,
        time: ce(E, r),
        strength: G % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(G / 4),
        beatIndex: G % 4,
        isDownbeat: G % 4 === 0
      }), G += 1;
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
    }), ke = n.tracks.map((E) => {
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
    }), re = sa(x, C, {
      clipId: l[0]?.id
    }), Ae = re.valid ? oa(re, { tier: "builtin_baseline" }) : null, xe = this.allocateNextRevision(), D = {
      ...n,
      name: `${a.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: xe,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: f,
      nodeGraphs: S,
      tracks: ke,
      selectedClipId: l[0]?.id ?? n.selectedClipId,
      playhead: ce(0, r),
      assetReferences: x,
      consistencyLocks: C,
      voiceProfiles: j,
      audioMixSpec: {
        ...K,
        ducking: {
          ...K.ducking,
          dialogueTrackIds: [...K.ducking.dialogueTrackIds],
          bgmTrackIds: [...K.ducking.bgmTrackIds]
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
    const s = this.getAuthoritativeProject(), o = uo.find((D) => D.id === e.assetPackId) ?? uo[0], a = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
    for (const D of [...o.assets, ...s.assetReferences ?? []])
      d.set(D.id, D);
    const c = /* @__PURE__ */ new Map();
    for (const D of [...o.locks, ...s.consistencyLocks ?? []])
      c.set(D.id, D);
    const u = [...d.values()], f = [...c.values()], h = await this.consistencyEngine.compile({
      assets: u,
      locks: f,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), S = na({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), B = [
      ...(s.voiceProfiles ?? []).filter((D) => D.id !== S.id),
      S
    ], k = vo(a, {
      sampleRateHz: 48e3
    }), b = e.lutId ?? s.luts[0]?.id ?? null, x = b !== null ? vn.find((D) => D.id === b) : void 0, w = x && !s.luts.some((D) => D.id === x.id) ? [...s.luts, x] : [...s.luts], C = b !== null && w.some((D) => D.id === b) ? s.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (E) => E.kind === "lut_3d" ? { ...E, params: { ...E.params, lutId: b } } : E
      )
    })) : s.nodeGraphs, _ = s.settings.fps, j = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), K = ta(j, r, 48e3), L = ia({
      samples: K,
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
      consistencyLocks: f,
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
    let G = 0;
    H && !H.locked && H.clips.length > 0 && (G = aa(O, {
      trackId: H.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_))
    }).cuts.length, O = ra(O, {
      trackId: H.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(_)),
      tier: h.tier
    }));
    const he = O.tracks.find((D) => D.kind === "subtitle"), ve = O.tracks.find((D) => D.kind === "audio");
    if (he && !he.locked && he.clips[0] && ve?.clips[0]) {
      const D = ee.split(/[.!?。\n]+/).map((te) => te.trim()).filter((te) => te.length > 0), E = lp({
        scriptLines: D.length > 0 ? D : [ee],
        audioDurationSec: j,
        fps: _,
        videoTrackId: H?.id ?? "trk_v1",
        videoClipId: H?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ve.id,
        audioClipId: ve.clips[0].id
      });
      E.ok && (O = dp(O, {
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
      snappedCuts: G,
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
      message: `Rough-cut ready via ${h.tier} (${L.markers.length} beats, ${G} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), o = s.settings.fps, a = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, n = s.tracks.find((j) => j.kind === "video"), r = s.tracks.filter((j) => j.kind === "audio"), d = r[0], c = r.find((j) => j.locked), u = r.reduce(
      (j, K) => j + K.clips.reduce((L, l) => L + l.beatMarkers.length, 0),
      0
    );
    if (n?.locked || c)
      return this.lastTimelineError = n?.locked && c ? `视频轨「${n.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : n?.locked ? `目标视频轨「${n.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: u,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const f = !!d?.clips.some((j) => j.beatMarkers.length > 0);
    let h = s, S = u, B = a, k = 0;
    if (!f || e.redetect) {
      const j = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), K = ta(j, a, 48e3), L = ia({
        samples: K,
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
    const b = h.tracks.find((j) => j.kind === "video");
    let x = 0;
    b && !b.locked && b.clips.length > 0 && (x = aa(h, {
      trackId: b.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, h = ra(h, {
      trackId: b.id,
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
    const a = uo[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...a.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...a.locks], d = await this.consistencyEngine.compile({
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
${d.pack.promptConstraintBlock}` : c, f = `take_locked_${o.id}_${this.publishedRevision + 1}`, h = {
      id: f,
      clipId: o.id,
      batchId: s.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${d.tier}) — ${o.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${f}.mov`,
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
        assetReferences: n,
        consistencyLocks: r,
        tracks: B.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (b) => b.id !== o.id ? b : {
              ...b,
              takes: [...b.takes, h]
            }
          )
        }))
      })
    }), this.publishedRevision = S, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: o.id,
      takeId: f,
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
    const s = Fp(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Hp(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), o = s.reports[ua];
    if (o) {
      const a = o.diagnostics.hostStatus, n = o.diagnostics.platform, r = o.diagnostics.version, d = o.diagnostics.aerenderPath, c = o.diagnostics.remoteNodeHealthy, u = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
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
    const a = this.getAuthoritativeProject(), n = o.targetClipId !== void 0 ? o.targetClipId : a.selectedClipId ?? null, r = o.targetTrackId ?? a.tracks.find((S) => S.clips.some((B) => B.id === n))?.id ?? a.tracks.find((S) => S.kind === "video")?.id, c = await new up({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: a.id,
      request: e,
      providers: s,
      ...r ? { targetTrackId: r } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: o.mockMode,
      allowMockFallback: o.allowMockFallback ?? !0,
      timeoutMs: o.timeoutMs
    }), u = [], f = {
      ...this.aiVariantTelemetry
    };
    for (const S of c.results) {
      const B = `take_${S.variant.id}`;
      if (f[S.variant.id] = {
        isMock: S.isMock,
        takeId: B,
        ...S.resolution ? {
          resolution: `${S.resolution.width}x${S.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: S.fallbackUsed
      }, S.variant.status === "succeeded" && n) {
        const k = pp(S, c.batch, {
          takeId: B
        });
        u.push(
          hp({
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
      apply: (S) => ({
        ...S,
        revision: h,
        generationBatches: [c.batch, ...S.generationBatches],
        tracks: n && u.length > 0 ? S.tracks.map((B) => ({
          ...B,
          clips: B.clips.map(
            (k) => k.id !== n ? k : {
              ...k,
              takes: [...k.takes, ...u]
            }
          )
        })) : S.tracks
      })
    }), this.publishedRevision = h, this.aiVariantTelemetry = f, this.lastTimelineError = null, this.emit(), c;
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
    return mp({
      template: e,
      hostDiscovery: th(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, o = {}) {
    const a = this.getAuthoritativeProject(), n = typeof s == "string" ? sh(s, a) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        ua,
        {
          operation: "render",
          template: n,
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
          onProgress: (f) => {
            this.aeRenderProgress = f.progress;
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
        const f = d.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || d.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? d.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: f,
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
    const s = this.getAuthoritativeProject(), o = fp({
      ...e,
      project: s
    });
    if (!o.ok || !o.applied)
      return o;
    const a = this.allocateNextRevision(), n = {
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
                aeBridgeSchemaVersion: eh
              }
            }
          )
        }
      )
    };
    this.history.execute({
      label: `AE round-trip ${o.provenance.compId} onto ${o.clipId}`,
      apply: () => n
    }), this.publishedRevision = a, this.lastTimelineError = null;
    const r = us(s, n);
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
    const a = this.getAuthoritativeProject();
    let n;
    try {
      n = s(a);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const r = this.allocateNextRevision(), d = Je({
      ...n,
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
      (s) => Sa(s, e)
    );
  }
  duplicateTimeline(e = Ct(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (o) => ka(o, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return Ct(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (o) => Ca(o, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (o) => Pa(o, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => Ta(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (o) => Dd(o, e, s)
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
    const n = this.allocateNextRevision(), r = {
      ...a,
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
      (o) => Na(o, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => Jp(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (o) => Xp(o, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (o) => Yp(o, e));
    if (s) {
      const o = Os(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => _n(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const o = this.history.current.settings.fps, a = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (n) => _n(n, e, ce(a, o))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((u) => u.kind === "video").length + 1;
    let a = `trk_v${o}`, n = o;
    for (; e.tracks.some((u) => u.id === a); )
      n += 1, a = `trk_v${n}`;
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
        const f = [...u.tracks];
        return f.splice(d, 0, r), {
          ...u,
          revision: c,
          tracks: f
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((u) => u.kind === "audio").length + 1;
    let a = `trk_a${o}`, n = o;
    for (; e.tracks.some((u) => u.id === a); )
      n += 1, a = `trk_a${n}`;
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
        const f = [...u.tracks];
        return f.splice(d, 0, r), {
          ...u,
          revision: c,
          tracks: f
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  insertMediaClip(e, s) {
    return this.runTimelineMutation(
      `Insert media ${s.label} onto ${e}`,
      (o) => {
        const a = o.settings.fps, n = o.tracks.find((k) => k.id === e);
        if (!n)
          throw new hs(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new hs(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new hs(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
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
          for (const b of n.clips)
            k = Math.max(
              k,
              b.timelineStart.value + b.sourceRange.duration.value
            );
          d = k;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((b) => {
          const x = b.timelineStart.value, w = x + b.sourceRange.duration.value;
          return x < d + r && w > d;
        }) && (c = {
          ...o,
          tracks: o.tracks.map(
            (b) => b.id !== e ? b : {
              ...b,
              clips: b.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > d ? {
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
          for (const b of k.clips) u.add(b.id);
        const f = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let h = f, S = 2;
        for (; u.has(h); )
          h = `${f}_${S}`, S += 1;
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
      (n) => Aa(n, e, s, o, a)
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
      (s) => gp(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => yp(s, e)
    );
  }
  upsertSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${s}`,
      (a) => vp(a, e, s, o)
    );
  }
  deleteSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${s}`,
      (a) => bp(a, e, s, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, o) {
    const a = Ud.parse(o), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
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
          (f) => f.id !== e ? f : {
            ...f,
            nodes: f.nodes.map(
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
    const r = o ? xa.parse(o) : void 0, d = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${s} transition (${r.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: d,
        tracks: c.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((f) => {
            if (f.id !== e) return f;
            const h = { ...f };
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
    if (!this.history.current.tracks.flatMap((f) => f.clips).find((f) => f.id === e)) return !1;
    const r = Ea.parse(s), d = Oa(r), c = ja.parse({
      ...d.defaultParams,
      ...o ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${r} on ${e}`,
      apply: (f) => ({
        ...f,
        revision: u,
        tracks: f.tracks.map((h) => ({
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.metadata?.commercialMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: a,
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
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a strict Zod-validated 3D Motion & Postprocessing scene (`clip.motion3D` +
   * `clip.postprocessing`) onto a clip with full undo/redo history support.
   */
  applyMotion3DScene(e, s) {
    if (!this.history.current.tracks.flatMap((d) => d.clips).find((d) => d.id === e)) return !1;
    const n = Ma.parse(s), r = this.allocateNextRevision();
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
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (n) => ({
        ...n,
        revision: a,
        tracks: n.tracks.map((r) => ({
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
    const n = Ld.parse(s), r = this.allocateNextRevision();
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
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (n) => ({
        ...n,
        revision: a,
        tracks: n.tracks.map((r) => ({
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
    if (!this.history.current.tracks.flatMap((f) => f.clips).find((f) => f.id === e)) return !1;
    const r = Fd.parse(s), d = Ip(r), c = Hd.parse({
      ...d.defaultParams,
      ...o ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${r} on ${e}`,
      apply: (f) => ({
        ...f,
        revision: u,
        tracks: f.tracks.map((h) => ({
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
    const o = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!o || !o.metadata?.programmaticMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: a,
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
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, s, o, a) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(a) ? a : 1)
    ), r = this.history.current, d = r.nodeGraphs.find((h) => h.id === e), c = d?.nodes.find((h) => h.id === s && h.kind === "lut_3d");
    if (!d || !c || c.kind !== "lut_3d")
      return !1;
    const u = o !== null && !r.luts.some((h) => h.id === o) ? vn.find((h) => h.id === o) : void 0;
    if (o !== null && !r.luts.some((h) => h.id === o) && !u)
      return !1;
    const f = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (h) => ({
        ...h,
        revision: f,
        luts: u && !h.luts.some((S) => S.id === u.id) ? [...h.luts, u] : h.luts,
        nodeGraphs: h.nodeGraphs.map(
          (S) => S.id !== e ? S : {
            ...S,
            nodes: S.nodes.map(
              (B) => B.id === s && B.kind === "lut_3d" ? {
                ...B,
                params: { lutId: o, intensity: n }
              } : B
            )
          }
        )
      })
    }), this.publishedRevision = f, this.lastTimelineError = null, this.emit(), !0;
  }
  updateVisualBible(e) {
    const a = {
      ...this.history.current.visualBible ?? {},
      ...e,
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }, n = this.allocateNextRevision();
    return this.history.execute({
      label: a.locked ? "Lock Visual Bible" : "Update Visual Bible",
      apply: (r) => ({
        ...r,
        revision: n,
        visualBible: a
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
    ), c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString(), f = (h) => h.map((S) => ({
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
        const S = f(h.tracks), B = h.activeTimelineId ?? h.timelines?.[0]?.id, k = h.timelines?.length ? h.timelines.map(
          (b) => b.id === B ? {
            ...b,
            tracks: f(b.tracks),
            updatedAt: u
          } : b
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
    let n = 0;
    for (const h of e.tracks)
      for (const S of h.clips) {
        const B = kt(S.timelineStart) + kt(S.sourceRange.duration);
        B > n && (n = B);
      }
    const r = Math.max(0, kt(this.playhead)), d = n > 0 ? Math.max(0, n - 1 / a) : 0, c = Math.max(0, Math.min(r, d)), u = ce(Math.round(c * a), a), f = {
      ...e,
      revision: Math.max(o, e.revision),
      playhead: u
    };
    this.history.execute({
      label: s,
      apply: () => f
    }), this.playhead = u, this.selectedClipId && !f.tracks.some((h) => h.clips.some((S) => S.id === this.selectedClipId)) && (this.selectedClipId = f.selectedClipId ?? null), this.publishedRevision = f.revision, this.lastTimelineError = null, this.emit();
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
          (f) => f.id !== e ? f : {
            ...f,
            nodes: f.nodes.map(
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
    return wn(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const o = this.getAuthoritativeProject(), a = this.allocateNextRevision(), n = `exp_${e}_${o.exportManifests.length + 1}`, r = Tp(
      { ...o, revision: a },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), d = wn(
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
    }), this.publishedRevision = a, this.lastExportPreview = d, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${d.fileName}）。` : `Validated ${e.toUpperCase()} export (${n} · ${d.fileName}).`, this.lastTimelineError = null, this.emit(), r;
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
      apply: (n) => ({
        ...n,
        name: s,
        revision: o,
        updatedAt: a
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const s = this.getAuthoritativeProject(), o = Kd(s, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const n = o.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Ye[d], u = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: d,
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      summaryZh: n.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: n.patchId
    }, f = {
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
      apply: (S) => {
        const B = (S.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== n.patchId
        ), k = (S.botPresence ?? []).filter(
          (x) => x.botId !== f.botId
        ), b = (S.botActions ?? []).slice(-49);
        return {
          ...S,
          revision: h,
          updatedAt: r,
          pendingBotPatches: [...B, n],
          botPresence: [...k, f],
          botActions: [...b, u],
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
    const a = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...o,
      mode: "human_confirmed_apply",
      expectedRevision: s.revision
    };
    let r;
    try {
      r = Gd(s, n, {
        timestamp: a
      });
    } catch (k) {
      const b = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = b, this.emit(), { ok: !1, error: b };
    }
    const d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = Ye[d], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: d,
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, f = this.allocateNextRevision(), h = r.pendingBotPatches ?? [], S = {
      ...r,
      revision: f,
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
    }), this.publishedRevision = f, this.lastTimelineError = null;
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
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const o = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: o,
        updatedAt: a,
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
    const a = (/* @__PURE__ */ new Date()).toISOString(), n = `${o.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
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
      (d) => zd.parse(d)
    ), a = s ? Vd.parse(s) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: a ? `Bot 动态：${a.summaryZh}` : "更新多 Bot 在线指针",
      apply: (d) => ({
        ...d,
        revision: n,
        updatedAt: r,
        botPresence: o,
        ...a ? {
          botActions: [
            ...(d.botActions ?? []).slice(-49),
            a
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, s = !0) {
    const o = this.getAuthoritativeProject(), a = o.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = Zd.parse({
      ...a,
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
    const s = Wd.parse(e), o = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = n.tracks.find((k) => k.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", u = d[0]?.id ?? "clip_hook", f = [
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
        botPresence: f,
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
    const a = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let r;
    if (s.includes("暖") || s.includes("冷") || s.includes("亮") || s.includes("暗") || s.includes("调色") || s.includes("电影") || s.includes("对比") || s.includes("饱和") || o.includes("warm") || o.includes("cool") || o.includes("color") || o.includes("grade")) {
      const c = s.includes("冷") || o.includes("cool"), u = s.includes("亮") || o.includes("bright");
      r = {
        patchId: n,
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
        patchId: n,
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
        patchId: n,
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
        patchId: n,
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
      schemaVersion: qd,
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
    const f = s.preserveLocalTracks ? o.tracks : e.tracks.map((k) => {
      const b = o.tracks.find((C) => C.id === k.id);
      if (!b) return k;
      const x = new Set(k.clips.map((C) => C.id)), w = b.clips.filter(
        (C) => !x.has(C.id)
      );
      return w.length === 0 ? k : {
        ...k,
        clips: [...k.clips, ...w]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, S = ds.parse({
      ...s.preserveLocalTracks ? o : e,
      revision: h,
      tracks: f,
      botPresence: Array.from(n.values()),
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
    return Qd(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), o = Jd(s, e);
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
    ), n = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, r = Xd(o, {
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
    const f = us(o, c);
    return f && this.choreographer.startChoreography(
      f,
      this.resolveChoreographyActor(o, c, {
        botId: a?.botId ?? (n.actor !== "human-workbench" ? n.actor : void 0)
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
      s?.has(a.proposalId) || a.requiresNeedsMe || a.appliedToMainTrack || a.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(a.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const o = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!o) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: a,
        pendingTimelineProposals: (n.pendingTimelineProposals ?? []).filter(
          (r) => r.proposalId !== e
        ),
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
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
    const o = Yd.parse(e), a = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (f) => ({
        ...f,
        revision: a,
        updatedAt: n,
        permissionMode: o
      })
    }), this.publishedRevision = a, this.emit(), !(o === "generate_without_asking" || o === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(o)).then(() => {
      }) : Promise.resolve();
    const d = this.getAuthoritativeProject().id, c = this.projectChatEpoch, u = this.autonomousDrainQueue.then(async () => {
      const f = () => {
        if (!this.isCurrentChatSession(d, c)) return !1;
        const S = this.getAuthoritativeProject().permissionMode;
        return S === "generate_without_asking" || S === "auto_execute";
      };
      if (!f() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(o)), !f()) || (this.autoAdoptEligibleTimelineProposals(), !f())) return;
      const h = [...this.getCollaborationRoom().messages];
      for (const S of h) {
        if (!f()) break;
        const B = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === S.messageId
        ), k = B?.turnTrace?.actionExecution;
        if (!B || !k || (B.messageId.startsWith("msg_orca_history_") || B.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(B.messageId)) continue;
        if ((k.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          B.messageId,
          s,
          f
        ), !f()) break;
        const x = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === S.messageId
        ), w = x?.turnTrace?.actionExecution;
        if (x && w?.pendingActions && dt(w) && !this.isConvergedBatchSettled(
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
              f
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
    const a = this.getAuthoritativeProject(), n = a.collaborationRoom?.messages.find((c) => c.messageId === e), r = n?.turnTrace?.actionExecution;
    if (!n || !r || !r.pendingMediaAuthorizations?.length) return;
    const d = this.collectMessageBatchLockKeys(a.id, n, r.batchKey);
    if (this.tryAcquireBatchLocks(d))
      try {
        const c = [...r.pendingMediaAuthorizations ?? []];
        for (const u of c) {
          if (!o()) break;
          const f = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((k) => k.messageId === e), h = f?.turnTrace?.actionExecution;
          if (!f || !h || !h.pendingMediaAuthorizations?.some((k) => k.requestId === u.requestId))
            continue;
          const S = {
            type: "import_local_media",
            filePath: u.filePath,
            targetTrack: u.targetTrack,
            startFrame: u.startFrame,
            startSec: u.startSec,
            title: u.title,
            ...u.replaceTrack !== void 0 ? { replaceTrack: u.replaceTrack } : {}
          }, B = (k, b = !0) => {
            const x = this.getAuthoritativeProject(), w = this.findConvergedCollaborationMessage(f.messageId, f.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((K) => K.messageId === f.messageId) ?? f, C = w.turnTrace?.actionExecution ?? h, _ = b ? (C.pendingMediaAuthorizations ?? []).filter((K) => K.requestId !== u.requestId) : C.pendingMediaAuthorizations ?? [], j = (C.pendingActions?.length ?? 0) + _.length;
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
            const k = await s.prepareMedia(S, h.batchKey).catch((b) => ({
              error: b instanceof Error ? b.message : "无法核验本机素材。"
            }));
            if (!o()) break;
            if ("error" in k) {
              B(k.error, !0);
              continue;
            }
            if ("ready" in k && k.ready && s.importMedia) {
              const b = await s.importMedia(k.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!o()) break;
              if (!b.ok) {
                B(b.error, !0);
                continue;
              }
              const x = this.getAuthoritativeProject(), w = this.findConvergedCollaborationMessage(f.messageId, f.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((l) => l.messageId === f.messageId) ?? f, C = w.turnTrace?.actionExecution ?? h;
              if (!C.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const _ = In(
                x,
                [{ action: { ...S, filePath: k.filePath }, media: b.media }],
                u.requestId
              ), j = It(_.project);
              if (!_.appliedCount || !j.valid) {
                B(
                  _.warnings[0] ?? j.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const K = (C.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== u.requestId
              ), L = (C.pendingActions?.length ?? 0) + K.length;
              this.commitChatActions(_.project, w, {
                ...C,
                pendingMediaAuthorizations: K,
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
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, Ji(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), o = eu.parse({
      ...s.budgetGuard ?? tu,
      ...e,
      autoFallbackToAskOnCap: !0
    }), a = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${o.runCostCapUsd.toFixed(2)} / $${o.projectCostCapUsd.toFixed(2)} / $${o.cycleCostCapUsd.toFixed(2)})`,
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: n,
        budgetGuard: o
      })
    }), this.publishedRevision = a, this.emit(), o;
  }
  updateModelPoolConfig(e) {
    const s = this.getAuthoritativeProject(), o = su.parse({
      ...s.modelPoolConfig ?? xn,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), a = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${o.enabledModelIds.length} 个云端模型）`,
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: n,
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
    const o = this.getAuthoritativeProject().modelPoolConfig ?? xn;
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
      (n) => ou({
        ...n,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), o = nu.parse({
      ...s.autoApprovePolicy ?? iu,
      ...e
    }), a = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: o.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: n,
        autoApprovePolicy: o
      })
    }), this.publishedRevision = a, this.emit(), o;
  }
  planExecution(e) {
    const s = this.getAuthoritativeProject(), o = au(s, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const a = o.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = ds.parse({
        ...s,
        revision: n,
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
    const s = this.getAuthoritativeProject(), o = Xi(s, e), a = (/* @__PURE__ */ new Date()).toISOString();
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
    const n = this.allocateNextRevision(), r = {
      ...s,
      revision: n,
      updatedAt: a,
      ...o.updatedBudgetGuard ? { budgetGuard: o.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (h) => h.planId !== e.plan.planId
      )
    }, d = {
      ...o.approvedPlan,
      baseRevision: n
    }, c = Xi(r, {
      plan: d,
      action: "approve_plan",
      timestampIso: a
    }), u = c.ok && !c.cancelled ? c.approvedPlan : d, f = c.ok && !c.cancelled ? c.approvalToken : o.approvalToken;
    return this.activeExecutionPlan = u, this.lastApprovalToken = f, this.history.execute({
      label: `确认执行计划 ($${u.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = n, this.emit(), {
      ...o,
      approvedPlan: u,
      approvalToken: f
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
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const r = o.get(n.stepId) ?? e(n, s.find((u) => u.stepId === n.stepId));
      o.set(n.stepId, r);
      const { result: d, ledger: c } = await r;
      return c && a.set(n.stepId, c), d;
    }, a);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, a = this.getAuthoritativeProject(), n = await ru(a, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return n;
    const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const h of a.stepFingerprintCache ?? [])
      c.set(h.fingerprintSha256, h);
    for (const h of n.newCacheEntries)
      c.set(h.fingerprintSha256, h);
    const u = (a.pendingNeedsMeCards ?? []).filter(
      (h) => h.planId !== o.planId
    ), f = n.needsMeCard ? [...u, n.needsMeCard] : u;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: r,
        updatedAt: d,
        permissionMode: n.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...n.newLedgerEntries.map((S) => s?.get(S.stepId) ?? S)],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            Ji(h.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: f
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
      apply: (n) => ({
        ...n,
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
    ), n = a && e.length === 1 ? cu(o, a, e[0], s) : lu(o, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    ], f = [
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
        pendingNeedsMeCards: f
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
    const s = this.getAuthoritativeProject(), o = du(s, e);
    if (!o.ok) {
      if (o.needsMeCard) {
        const c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${o.code})`,
          apply: (f) => ({
            ...f,
            revision: c,
            updatedAt: u,
            conflictSessions: (f.conflictSessions ?? []).map(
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
              ...(f.pendingNeedsMeCards ?? []).filter(
                (h) => h.conflictId !== e.conflictId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = c, this.emit();
      }
      return o;
    }
    const a = this.allocateNextRevision(), n = a === o.project.revision ? o.project.conflictAuditLog : (o.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === o.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: a }) : c
    ), r = {
      ...o.project,
      revision: a,
      conflictAuditLog: n
    }, d = n?.[n.length - 1] ?? o.auditRecord;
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
    const s = this.getAuthoritativeProject(), o = uu(s, e);
    if (!o.ok)
      return o;
    const a = this.allocateNextRevision(), n = {
      ...o.project,
      revision: a
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...o,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const s = pu.parse(e), o = this.getAuthoritativeProject(), a = o.pendingNeedsMeCards ?? [], n = a.findIndex((f) => f.decisionId === s.decisionId), r = n >= 0 ? a.map((f, h) => h === n ? s : f) : [...a, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = o.id;
    this.history.patchSnapshots((f) => f.id !== u ? f : {
      ...f,
      revision: d,
      updatedAt: c,
      pendingNeedsMeCards: r
    }), this.publishedRevision = d, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const s = this.getAuthoritativeProject();
    if (!(s.pendingNeedsMeCards ?? []).some((r) => r.decisionId === e))
      return;
    const o = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), n = s.id;
    this.history.patchSnapshots((r) => r.id !== n ? r : {
      ...r,
      revision: o,
      updatedAt: a,
      pendingNeedsMeCards: (r.pendingNeedsMeCards ?? []).filter(
        (d) => d.decisionId !== e
      )
    }), this.publishedRevision = o, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const o = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: o,
        updatedAt: a,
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
    ), n = {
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
    const o = this.getAuthoritativeProject(), a = o.collaborationRoom, n = { ...St(
      s,
      a?.messages,
      a?.defaultResponderBotId ?? o.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: d } = n, c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((f) => f.id === o.id ? {
      ...f,
      revision: c,
      updatedAt: u,
      linkedBotIds: r,
      defaultResponderBotId: d,
      collaborationRoom: {
        ...n,
        messages: f.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: f.collaborationRoom?.executedActionBatchKeys
      }
    } : f), this.publishedRevision = c, this.emit(), n;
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
    const n = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (n) return n;
    const r = ho(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return ho(ro(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, o, a = !1) {
    if (!ct(o) || o.senderType !== "bot")
      return;
    const n = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), r = wt(o), d = o.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = a ? co(
      o.senderType,
      o.senderId,
      ro(o.content).displayText || o.content
    ) : void 0, f = s.filter((h) => {
      if (h.messageId === o.messageId || c?.has(h.messageId) || h.senderType !== "bot" || h.senderId !== o.senderId || At(h) || ct(h) || !Cn(h)) return !1;
      const S = h.turnTrace?.turnId;
      if (!!(S && !S.startsWith("side_") && !S.startsWith("msg_orca_history_"))) {
        if (S !== d) return !1;
      } else if (!As(r, wt(h)) || a && u && co(
        h.senderType,
        h.senderId,
        ro(h.content).displayText || h.content
      ) !== u)
        return !1;
      return (Date.parse(h.createdAtIso) || 0) >= n - Vt;
    });
    if (f.length !== 0)
      return f.find((h) => (Date.parse(h.createdAtIso) || 0) >= n) ?? f[0];
  }
  appendCollaborationMessages(e, s = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const a = e.map((h) => bt.parse(h)), n = this.getCollaborationRoom(s), r = this.getAuthoritativeProject().id, d = [];
    for (const h of a) {
      if (ct(h) && h.turnTrace?.state === "working") {
        const S = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...n.messages, ...d],
          h
        );
        if (S) {
          this.markTerminalHistoryPaired(r, S.messageId), this.recordConvergedLinks(r, [{
            fromId: h.messageId,
            fromTurnId: h.turnTrace?.turnId,
            toId: S.messageId,
            toTurnId: S.turnTrace?.turnId,
            fromBatchKey: lt(h),
            toBatchKey: lt(S)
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
    }, u = this.allocateNextRevision(), f = (/* @__PURE__ */ new Date()).toISOString();
    return o ? this.history.execute({
      label: "追加协作消息",
      apply: (h) => ({
        ...h,
        revision: u,
        updatedAt: f,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((h) => {
      if (h.id !== r) return h;
      const S = h.collaborationRoom ?? St(s, [], h.defaultResponderBotId);
      return {
        ...h,
        updatedAt: f,
        revision: u,
        collaborationRoom: { ...S, messages: [...S.messages, ...d] }
      };
    }), this.publishedRevision = u, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const s = (o) => o.map(({ botId: a, state: n, activeSummary: r, activeChatId: d, activeSessionCount: c, lastActivityAtIso: u }) => ({
      botId: a,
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
    const a = o.messages.find((c) => c.messageId === e);
    if (a) return a;
    const n = this.getAuthoritativeProject().id, r = this.convergedMessageTargets.get(n);
    if (!r) return;
    let d = r.get(e) ?? (s ? r.get(`turn:${s}`) : void 0);
    for (let c = 0; c < 4 && d; c += 1) {
      const u = o.messages.find((f) => f.messageId === d);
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
    const n = (r, d) => {
      if (!r || !d || r === d) return;
      let c = a.get(r);
      c || (c = /* @__PURE__ */ new Set(), a.set(r, c)), c.add(d);
      let u = a.get(d);
      u || (u = /* @__PURE__ */ new Set(), a.set(d, u)), u.add(r);
    };
    for (const r of s)
      o.set(r.fromId, r.toId), r.fromTurnId && !r.fromTurnId.startsWith("side_") && !r.fromTurnId.startsWith("msg_orca_history_") && o.set(`turn:${r.fromTurnId}`, r.toId), n(r.fromBatchKey, r.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...s) {
    const o = /* @__PURE__ */ new Set(), a = [];
    for (const r of s)
      r && !o.has(r) && (o.add(r), a.push(r));
    const n = this.convergedBatchAliases.get(e);
    for (; a.length > 0; ) {
      const r = a.shift(), d = n?.get(r);
      if (d)
        for (const c of d)
          o.has(c) || (o.add(c), a.push(c));
    }
    return [...o];
  }
  isConvergedBatchSettled(e, s, o) {
    if (s.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const a = o?.turnTrace?.actionExecution, n = a?.status, r = dt(a);
    if (n === "skipped" || n === "undone" || n === "applied" && !r)
      return !0;
    const d = e.collaborationRoom?.executedActionBatchKeys;
    return !!(d?.length && n !== "proposed" && !r && s.some((c) => d.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const o = this.getAuthoritativeProject(), a = this.getCollaborationRoom(), n = o.tracks.flatMap(
      (T) => T.clips.map((U) => U.mediaRef.uri)
    ), r = (T) => T.messageId.startsWith("msg_orca_history_") || !!T.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (T) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(T.messageId))
        return !0;
      if (T.senderType !== "bot" || !T.content.trim()) return !1;
      const U = T.turnTrace?.state;
      if (!(U === void 0 || U === "done" || U === "blocked" || U === "interrupted")) return !1;
      const q = wt(T), se = Date.parse(T.createdAtIso) || 0, oe = T.turnTrace?.turnId, ye = !!(oe && !oe.startsWith("side_") && !oe.startsWith("msg_orca_history_"));
      return a.messages.some((X) => {
        if (X.senderType !== "bot" || X.senderId !== T.senderId || !ct(X)) return !1;
        const de = wt(X), ne = X.turnTrace?.startedAtMs ?? (Date.parse(X.createdAtIso) || 0);
        if (X.turnTrace?.state === "working")
          return ye ? oe === X.turnTrace?.turnId : As(de, q) && ne <= se + Vt;
        if (X.turnTrace?.state === "done") {
          const Z = X.turnTrace.completedAtMs ?? (Date.parse(X.createdAtIso) || ne);
          return As(de, q) && ne <= se + Vt && se <= Z + ga;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const T of e) {
      T.turnTrace?.turnId && c.set(T.messageId, T.turnTrace.turnId);
      const U = T.senderType === "bot" ? "assistant" : T.senderType, z = U === "assistant" ? fn(U, T.content) : null, q = !!(T.readOnlySideChat || T.turnTrace?.turnId?.startsWith("side_")), se = !r(T) || d(T), oe = !q && se && z && z.actions.length === 0 && z.warnings.length === 0 ? gn(z.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], ye = T.turnTrace?.actionExecution?.pendingActions?.length ? T.turnTrace.actionExecution.pendingActions : z?.actions.length ? z.actions : oe, X = ho(ye);
      X && u.set(T.messageId, X);
    }
    const f = e.flatMap(({ turnTrace: T, ...U }) => {
      const z = U.senderType === "bot" ? "assistant" : U.senderType, q = U.orcaChatId ?? T?.orcaChatId, se = q ? { orcaChatId: q } : {}, oe = {
        ...q ? { orcaChatId: q } : {},
        ...T?.orcaChatTitle ? { orcaChatTitle: T.orcaChatTitle } : {},
        ...T?.orcaChatEnvironment ? { orcaChatEnvironment: T.orcaChatEnvironment } : {}
      };
      if (!!(U.readOnlySideChat || T?.turnId?.startsWith("side_"))) {
        const Z = fn(z, U.content)?.content?.trim();
        if (!Z) return [];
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
          content: Z,
          ...le ? { turnTrace: le } : {}
        })];
      }
      if (z === "assistant" && s?.proposeActions) {
        const ne = fn(z, U.content), Z = T?.actionExecution?.pendingActions ?? ne?.actions ?? [], le = T?.actionExecution?.warnings ?? ne?.warnings ?? [], we = { ...U, turnTrace: T }, tt = !r(we) || d(we), st = ne && tt && Z.length === 0 && le.length === 0 ? gn(ne.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], ut = Z.length > 0 ? Z : st;
        if (ne && (ut.length || le.length)) {
          const jt = {
            batchKey: ms(U.messageId, U.messageId),
            appliedCount: 0,
            skippedCount: le.length,
            proposalCount: ut.length,
            summaryZh: ut.length ? "待确认提案" : "未应用时间轴动作",
            status: ut.length ? "proposed" : "skipped",
            warnings: le,
            pendingActions: ut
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
      const X = hu(z, U.content);
      if (!X) return [];
      const de = !!(T && (q || T.state === "working"));
      return [bt.parse({
        ...U,
        ...se,
        ...X,
        ...de ? { turnTrace: { ...T, ...oe } } : {}
      })];
    });
    if (f.length === 0) return;
    const h = this.getAuthoritativeProject(), S = h.id, B = this.projectLoadEpoch, k = this.getCollaborationRoom(), b = (T) => {
      const U = this.getMessageActionPayload(S, T, u);
      return co(
        T.senderType,
        T.senderId,
        U ? JSON.stringify([T.content, U]) : T.content
      );
    }, x = ({ senderType: T, senderId: U, content: z }) => co(T, U, z), w = ({ senderType: T, senderId: U, roomMessageId: z }) => z && `${T}:${U}:${z.toLowerCase()}`, C = new Map(f.map((T) => [T.messageId, T])), _ = new Map(k.messages.map((T) => [T.messageId, T])), j = k.messages.filter((T) => T.turnTrace?.state !== "working"), K = new Set(j.map(w)), L = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), H = (T, U, z) => {
      const q = T.get(U);
      q ? q.push(z) : T.set(U, [z]);
    };
    for (const T of j) {
      const U = b(T), z = x(T);
      if (H(L, U, T), H(l, z, T), !T.roomMessageId || T.readOnlySideChat) {
        const q = !!(T.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(S, T, u));
        q || H(ee, U, T), (T.readOnlySideChat || !q) && H(O, z, T);
      }
    }
    const G = (T, U) => {
      if (U.senderType !== "bot" || !U.content.trim() || U.senderId !== T.senderId) return !1;
      const z = wt(T), q = wt(U), se = T.turnTrace?.startedAtMs ?? (Date.parse(T.createdAtIso) || 0), oe = Date.parse(U.createdAtIso) || 0, ye = At(U), X = Cn(U);
      if (ct(T)) {
        if (!X || ye && (!z || q !== z)) return !1;
        const ne = U.messageId.startsWith("vg_bot_") ? U.messageId.slice(7) : void 0, Z = U.turnTrace?.turnId ?? c.get(U.messageId) ?? ne;
        return Z && !Z.startsWith("side_") && !Z.startsWith("msg_orca_history_") ? Z === T.turnTrace?.turnId : As(z, q) && se <= oe + Vt;
      }
      if (ye) {
        if (!X && U.turnTrace?.state !== "working") return !1;
        const ne = !!(U.turnTrace?.turnId && U.turnTrace.turnId === T.turnTrace?.turnId);
        return (z && q ? z === q : !z && !q || ne) && se <= oe + Vt;
      }
      return X ? (!!(z && q) && z === q || x(U) === x(T)) && se <= oe + Vt : !1;
    }, he = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Set(), xe = [], D = [];
    for (const T of f) {
      const U = _.get(T.messageId);
      if (U && U.turnTrace?.state !== "working") {
        re.add(T.messageId);
        continue;
      }
      const z = w(T);
      if (z && K.has(z)) {
        re.add(T.messageId);
        continue;
      }
      const q = Date.parse(T.createdAtIso) || 0, se = b(T), oe = x(T), ye = this.getMessageActionPayload(S, T, u), X = z ? [
        ...ee.get(se) ?? [],
        ...ye ? [] : O.get(oe) ?? []
      ] : [
        ...L.get(se) ?? [],
        ...T.readOnlySideChat ? l.get(oe) ?? [] : []
      ];
      if (X.length > 0) {
        const Z = k.messages.find((le) => {
          if (le.senderType !== "bot" || le.turnTrace?.state !== "working" || C.has(le.messageId) || Ae.has(le.messageId) || !ct(le) && !At(le) || !G(le, T)) return !1;
          const we = le.turnTrace.startedAtMs ?? (Date.parse(le.createdAtIso) || 0);
          return q < we ? !1 : X.every((tt) => {
            const st = tt.turnTrace?.completedAtMs ?? (Date.parse(tt.createdAtIso) || 0);
            return st < we && q > st || this.isTerminalHistoryMessagePaired(S, tt.messageId);
          });
        });
        if (!Z) {
          re.add(T.messageId);
          continue;
        }
        Ae.add(Z.messageId);
      }
      if (!Cn(T) || At(T)) continue;
      const de = wt(T), ne = j.find((Z) => {
        if (Z.senderType !== "bot" || Z.senderId !== T.senderId || At(Z) || Z.turnTrace?.state !== "done" || !ct(Z) || Z.roomMessageId && T.roomMessageId && Z.roomMessageId.toLowerCase() !== T.roomMessageId.toLowerCase() || this.getMessageActionPayload(S, Z, u) !== ye) return !1;
        const we = wt(Z), tt = Z.turnTrace.startedAtMs ?? (Date.parse(Z.createdAtIso) || 0), st = Z.turnTrace.completedAtMs ?? (Date.parse(Z.createdAtIso) || tt);
        return x(Z) !== oe || !As(we, de) || tt > q + Vt || q > st + ga ? !1 : !k.messages.some((He) => {
          if (He.senderType !== "bot" || He.turnTrace?.state !== "working" || C.has(He.messageId) || !ct(He) && !At(He)) return !1;
          const jt = He.turnTrace.startedAtMs ?? (Date.parse(He.createdAtIso) || 0);
          return jt > st && q >= jt && G(He, T);
        });
      });
      if (ne) {
        ke.add(T.messageId), re.add(T.messageId), this.markTerminalHistoryPaired(S, T.messageId);
        const Z = lt(ne), le = lt(T);
        D.push({
          fromId: T.messageId,
          fromTurnId: T.turnTrace?.turnId,
          toId: ne.messageId,
          toTurnId: ne.turnTrace?.turnId,
          fromBatchKey: le,
          toBatchKey: Z
        }), this.isConvergedBatchSettled(h, [Z], ne) && xe.push(le);
      }
    }
    const E = /* @__PURE__ */ new Set();
    for (const T of k.messages) {
      if (T.senderType !== "bot" || T.turnTrace?.state !== "working" || C.has(T.messageId)) continue;
      const U = ct(T);
      if (!At(T) && !U) continue;
      const z = T.turnTrace.startedAtMs ?? (Date.parse(T.createdAtIso) || 0), q = f.filter((oe) => {
        if (re.has(oe.messageId)) return !1;
        if (U) {
          const ye = oe.turnTrace?.turnId ?? c.get(oe.messageId);
          if (!!!(ye && !ye.startsWith("side_") && !ye.startsWith("msg_orca_history_")) && E.has(oe.messageId))
            return !1;
        }
        return G(T, oe);
      }), se = q.find((oe) => (Date.parse(oe.createdAtIso) || 0) >= z) ?? q[0];
      se && (he.add(T.messageId), ve.add(se.messageId), this.markTerminalHistoryPaired(S, se.messageId), U && E.add(se.messageId), D.push({
        fromId: T.messageId,
        fromTurnId: T.turnTrace?.turnId,
        toId: se.messageId,
        toTurnId: se.turnTrace?.turnId,
        fromBatchKey: lt(T),
        toBatchKey: lt(se)
      }));
    }
    this.recordConvergedLinks(S, D);
    const te = he.size > 0 ? k.messages.filter((T) => !he.has(T.messageId)) : k.messages, Ee = new Map(te.map((T) => [T.messageId, T])), je = new Set(te.map(({ messageId: T }) => T)), _e = new Set(te.map(w)), et = new Set(te.map(b)), Ve = new Set(te.map(x)), Ze = new Set(
      te.flatMap((T) => {
        if (T.roomMessageId && !T.readOnlySideChat) return [];
        if (!!(T.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(S, T, u)) && !T.readOnlySideChat) return [];
        const z = [b(T)];
        return T.readOnlySideChat && z.push(x(T)), z;
      })
    ), Ce = /* @__PURE__ */ new Map(), ys = f.filter((T) => {
      if (ke.has(T.messageId)) return !1;
      const U = Ee.get(T.messageId);
      if (U) {
        const X = U.turnTrace, de = T.turnTrace;
        return (X?.state !== de?.state || X?.thinkingSummary !== de?.thinkingSummary || (X?.activitySteps?.length ?? 0) !== (de?.activitySteps?.length ?? 0) || (X?.toolCalls?.length ?? 0) !== (de?.toolCalls?.length ?? 0) || (X?.intermediateMedia?.length ?? 0) !== (de?.intermediateMedia?.length ?? 0) || U.content !== T.content || U.orcaChatId !== T.orcaChatId) && Ce.set(T.messageId, T), !1;
      }
      const z = w(T), q = b(T), se = x(T), oe = !!this.getMessageActionPayload(S, T, u), ye = ve.has(T.messageId);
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
    for (const { messageId: T, turnTrace: U, readOnlySideChat: z } of f) {
      if (!Ds()) break;
      if (z || U?.turnId?.startsWith("side_") || !dt(U?.actionExecution)) continue;
      const se = this.getCollaborationRoom().messages.find((we) => we.messageId === T);
      if (!se) continue;
      const oe = se.turnTrace?.actionExecution;
      if (!dt(oe) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(S, oe?.batchKey ?? "", lt(se)),
        se
      )) continue;
      const ye = !!oe?.pendingActions?.some(({ type: we }) => we === "import_local_media"), X = T.startsWith("msg_orca_history_") || !!U?.turnId?.startsWith("msg_orca_history_"), de = ve.has(T) || !!this.pairedTerminalHistoryIds.get(S)?.has(T), ne = X && !de;
      if (ne && !ye)
        continue;
      const Z = ne ? oe.pendingActions.filter(({ type: we }) => we === "import_local_media") : oe.pendingActions, le = !ne && (ye ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        se,
        oe,
        Z,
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
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && ct(e) && !a.collaborationRoom?.messages.some((L) => L.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      a.id,
      a.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(a.id, n.messageId));
    const r = !!(n && n.messageId !== e.messageId), d = ms(e.turnTrace.turnId, e.messageId), c = n ? lt(n) : void 0;
    this.recordConvergedLinks(a.id, r && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: d,
      toBatchKey: c
    }] : []);
    const u = this.collectConvergedBatchKeys(a.id, d, c);
    if (this.isConvergedBatchSettled(a, u, n)) return !0;
    const { displayText: f, actions: h, warnings: S } = ro(e.content), B = h.length === 0 && S.length === 0 ? gn(f, {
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
    const b = r && c ? c : d, x = a.permissionMode === "plan_only", w = x ? B : B.filter((L) => L.type === "propose_ai_generation"), C = {
      batchKey: b,
      appliedCount: 0,
      skippedCount: S.length,
      proposalCount: w.length,
      summaryZh: w.length ? "待确认提案" : "未应用时间轴动作",
      status: w.length ? "proposed" : "skipped",
      warnings: S,
      pendingActions: w
    }, _ = r && n ? n : e, j = _.turnTrace ?? e.turnTrace, K = {
      ..._,
      content: f || (r ? _.content : "已收到时间轴动作。"),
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
    return this.recordMessageActionPayload(a.id, K.messageId, k), r && this.recordMessageActionPayload(a.id, e.messageId, k), !x || o ? this.applyChatActions(K, C, B, s, o, x) : (this.commitChatActions(a, K, C), !0);
  }
  async adoptChatActions(e, s, o) {
    const a = this.history.current, n = a.collaborationRoom?.messages.find((d) => d.messageId === e), r = n?.turnTrace?.actionExecution;
    n && r?.pendingActions && dt(r) && !this.isConvergedBatchSettled(a, this.collectConvergedBatchKeys(a.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, s, o);
  }
  async applySinglePendingMedia(e, s, o, a, n, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((re) => re.messageId === e), f = u?.turnTrace?.actionExecution, h = f?.pendingMediaAuthorizations?.find((re) => re.requestId === s);
    if (!u || !f || !h) return { succeeded: !1 };
    const { filePath: S, targetTrack: B, startFrame: k, startSec: b, title: x, replaceTrack: w, parentDir: C } = h, _ = {
      type: "import_local_media",
      filePath: S,
      targetTrack: B,
      startFrame: k,
      startSec: b,
      title: x,
      ...w !== void 0 ? { replaceTrack: w } : {}
    }, j = async (re, Ae) => {
      const xe = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? xe.collaborationRoom?.messages.find((Ce) => Ce.messageId === e) ?? u, E = D.turnTrace?.actionExecution ?? f, te = Ae ? await ha([_], n, E.batchKey) : void 0;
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
    }, K = Vp(c, h);
    if (K) return await j(K);
    const L = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!L.ok) return await j(L.error, L.refresh);
    const l = this.getAuthoritativeProject(), ee = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((re) => re.messageId === e) ?? u, O = ee.turnTrace?.actionExecution ?? f;
    if (!O.pendingMediaAuthorizations?.some((re) => re.requestId === s))
      return { succeeded: !1 };
    const H = In(l, [{ action: _, media: L.media }], s), G = It(H.project);
    if (!H.appliedCount || !G.valid)
      return await j(H.warnings[0] ?? G.issues[0]?.message ?? "无法插入目标轨道。");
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
  async confirmChatMedia(e, s, o, a, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((k) => k.messageId === e), f = u?.turnTrace?.actionExecution, h = f?.pendingMediaAuthorizations?.find((k) => k.requestId === s);
    if (!a || !r || !u || !f || !h) return;
    const S = this.collectMessageBatchLockKeys(d.id, u, f.batchKey);
    if (!this.tryAcquireBatchLocks(S)) return;
    const B = () => this.isCurrentChatSession(d.id, c);
    try {
      const k = await this.applySinglePendingMedia(e, s, o, a, n, r, B);
      if (!k.succeeded || !o || !k.parentDir || !B()) return;
      const x = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], w = (j) => {
        const K = j.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return K.length > 1 ? K.replace(/\/+$/, "") : K;
      }, C = w(k.parentDir), _ = x.filter((j) => j.requestId !== s && w(j.parentDir) === C).map((j) => j.requestId);
      for (const j of _) {
        if (!B()) break;
        const K = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(K, j, !1, a, n, r, B);
      }
    } finally {
      this.releaseBatchLocks(S);
    }
  }
  async confirmAllChatMedia(e, s, o, a, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((b) => b.messageId === e), f = u?.turnTrace?.actionExecution;
    if (!u || !f) return;
    const h = (f.pendingMediaAuthorizations?.length ?? 0) > 0, S = dt(f);
    if (!h && !S || h && (!o || !n)) return;
    const B = this.collectMessageBatchLockKeys(d.id, u, f.batchKey);
    if (!this.tryAcquireBatchLocks(B)) return;
    const k = () => this.isCurrentChatSession(d.id, c);
    try {
      const b = (f.pendingMediaAuthorizations ?? []).map((C) => C.requestId);
      for (const C of b) {
        if (!k()) break;
        const _ = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(_, C, s, o, a, n, k);
      }
      if (!k()) return;
      const x = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId), w = x?.turnTrace?.actionExecution;
      x && w && w.pendingActions && dt(w) && await this.applyChatActionsUnlocked(x, w, w.pendingActions, r, a, !1, k);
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
      a ? lt(a) : void 0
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
    const o = this.getAuthoritativeProject(), a = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      o.id,
      s.batchKey,
      ms(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      a ? lt(a) : void 0
    );
    return this.isConvergedBatchSettled(o, n, a) ? { settled: !0 } : { settled: !1, current: o, canonical: a };
  }
  async applyChatActions(e, s, o, a, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.collectMessageBatchLockKeys(c.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(u)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, o, a, n, r, d);
    } finally {
      this.releaseBatchLocks(u);
    }
  }
  async applyChatActionsUnlocked(e, s, o, a, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: f, pending: h, warnings: S } = await ha(o, n, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: k, warnings: b } = r ? { edits: [], warnings: [] } : await Gp(f, a);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, s);
    if (x.settled) return !0;
    const { current: w, canonical: C } = x;
    if (!C && this.convergedMessageTargets.get(w.id)?.has(e.messageId))
      return !0;
    const _ = !!(C && C.messageId !== e.messageId), j = C?.turnTrace?.actionExecution ?? s, K = C ? _ ? {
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
    } : e, L = In(w, k, j.batchKey), l = r ? f : f.filter((G) => G.type === "propose_ai_generation"), ee = [...j.pendingMediaAuthorizations ?? [], ...h], O = l.length + ee.length, H = j.appliedCount + L.appliedCount;
    return this.commitChatActions(L.project, K, {
      ...j,
      appliedCount: H,
      proposalCount: O,
      pendingActions: l,
      pendingMediaAuthorizations: ee,
      skippedCount: j.skippedCount + S.length + b.length + L.skippedCount,
      warnings: [...j.warnings ?? [], ...S, ...b, ...L.warnings],
      summaryZh: L.appliedCount ? L.summaryZh : H ? j.summaryZh : O ? "待确认提案" : "未应用时间轴动作",
      status: H ? "applied" : O ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, o, a) {
    const n = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const b = It(e);
      b.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...b.issues.map(({ code: x, message: w }) => `${x}: ${w}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), f = !dt(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      ms(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [o.batchKey], h = (b, x) => {
      if (b.id !== e.id) return b;
      const w = b.collaborationRoom ?? { ...r, messages: [] }, C = { ...s, turnTrace: { ...s.turnTrace, actionExecution: x } };
      return {
        ...b,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...w,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...w.executedActionBatchKeys ?? [], ...f])],
          messages: w.messages.some((_) => _.messageId === s.messageId) ? w.messages.map((_) => _.messageId === s.messageId ? C : _) : [...w.messages, C]
        }
      };
    }, S = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, B = h(n, S), k = ds.parse(h(e, o));
    if (!(a && !a())) {
      if (this.chatBatchReceipts.remember(k), this.history.patchSnapshots((b) => h(b, S)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => k }, B), this.publishedRevision = d, this.selectedClipId = k.selectedClipId ?? null, this.playhead = { ...k.playhead }, o.status === "applied") {
        const b = us(n, k);
        b && this.choreographer.startChoreography(
          b,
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
    const a = this.getAuthoritativeProject(), n = a.collaborationRoom?.messages.find((b) => b.messageId === e);
    if (!n?.turnTrace) return;
    const r = o?.preservePreviousMediaAuth !== !1, d = /* @__PURE__ */ new Map();
    if (r) {
      for (const b of n.turnTrace.intermediateMedia ?? [])
        b.authorized && b.playbackUrl && d.set(b.sourceUriOrPath, b);
      for (const b of n.turnTrace.activitySteps ?? [])
        for (const x of b.mediaItems ?? [])
          x.authorized && x.playbackUrl && !d.has(x.sourceUriOrPath) && d.set(x.sourceUriOrPath, x);
    }
    const c = (b) => {
      if (!r || b.authorized && b.playbackUrl) return b;
      const x = d.get(b.sourceUriOrPath);
      return x?.playbackUrl ? {
        ...b,
        authorized: !0,
        playbackUrl: x.playbackUrl,
        ...x.mimeType && !b.mimeType ? { mimeType: x.mimeType } : {},
        ...x.sizeBytes !== void 0 && b.sizeBytes === void 0 ? { sizeBytes: x.sizeBytes } : {}
      } : b;
    }, u = o?.trace ? {
      ...o.trace,
      ...o.trace.intermediateMedia ? { intermediateMedia: o.trace.intermediateMedia.map(c) } : {},
      ...o.trace.activitySteps ? {
        activitySteps: o.trace.activitySteps.map(
          (b) => b.mediaItems?.length ? { ...b, mediaItems: b.mediaItems.map(c) } : b
        )
      } : {}
    } : void 0, f = {
      ...n,
      content: o?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...u,
        state: s,
        ...s === "interrupted" && o?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!o?.trace?.activitySteps && s === "interrupted" && n.turnTrace.activitySteps?.length ? {
          activitySteps: n.turnTrace.activitySteps.map(
            (b) => b.state === "running" ? { ...b, state: "interrupted" } : b
          )
        } : {},
        toolCalls: o?.toolCalls ?? n.turnTrace.toolCalls.map(
          (b) => s === "interrupted" && b.status === "running" ? { ...b, status: "interrupted" } : b
        )
      }
    };
    if (f.content === n.content && JSON.stringify(f.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const h = bt.parse(f), S = this.allocateNextRevision(), B = (/* @__PURE__ */ new Date()).toISOString(), k = (b) => {
      const x = b.collaborationRoom;
      return b.id !== a.id || !x?.messages.some((w) => w.messageId === e) ? b : {
        ...b,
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
    const a = this.getAuthoritativeProject().collaborationRoom, n = e.botId?.trim() || a?.defaultResponderBotId || "director-bot";
    if ((e.phase === "start" || e.phase === "progress" || e.phase === "complete") && this.ingestLiveBotToolEvent({
      botId: n,
      displayName: e.displayName,
      toolName: e.toolName,
      status: e.phase === "complete" ? "completed" : "running",
      argsPreview: e.argsHint,
      label: e.summary,
      timestampMs: Date.parse(e.timestampIso) || Date.now()
    }), !a) return;
    const r = a.messages, d = (e.turnTag ? [...r].reverse().find((f) => f.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (f) => f.senderType === "bot" && f.turnTrace?.state === "working" && (!e.botId || f.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], u = [...d.turnTrace.intermediateMedia ?? []];
    if (s) {
      const f = u.findIndex((h) => h.sourceUriOrPath === s.sourceUriOrPath);
      if (f >= 0 ? u[f] = { ...u[f], ...s } : u.push(s), e.phase === "media") {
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
      const f = c.map((S) => S.kind === "tool" && S.toolName === e.toolName && S.state === "running").lastIndexOf(!0), h = {
        stepId: f >= 0 ? c[f].stepId : `mcp_${e.eventId}`,
        kind: "tool",
        label: e.summary || e.toolName,
        toolName: e.toolName,
        state: e.phase === "complete" ? "completed" : "running",
        ...e.argsHint ? { argsPreview: e.argsHint, detail: e.argsHint } : {},
        ...e.phase === "complete" && e.summary ? { outputPreview: e.summary } : {},
        timestampIso: e.timestampIso
      };
      f >= 0 ? c[f] = {
        ...c[f],
        ...h,
        argsPreview: h.argsPreview ?? c[f].argsPreview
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
    const n = a.turnTrace.intermediateMedia ?? [], r = n.some((c) => c.sourceUriOrPath === s.sourceUriOrPath) ? n.map(
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? Pn(c, s) : c
    ) : [...n, Pn(null, s)], d = a.turnTrace.activitySteps?.map(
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
    const a = this.getAuthoritativeProject(), n = {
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
    }, c = a.collaborationRoom?.messages ?? [], u = [...c].reverse().find(
      (b) => b.turnTrace?.needMeSnapshots?.some(
        (x) => (x.snapshotId ?? `${x.source}:${x.itemId ?? x.gateId ?? x.approvalId ?? x.sessionId ?? x.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((b) => b.senderType === "bot" && b.senderId === e.botId) : void 0) ?? [...c].reverse().find((b) => b.senderType === "bot");
    if (!u) {
      const b = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), x = bt.parse({
        messageId: `msg_needme_${fo(`${r}:${o}`).slice(0, 12)}_${b}`,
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
    const f = u.turnTrace ?? {
      turnId: u.messageId,
      state: "done"
    }, h = [...f.needMeSnapshots ?? []], S = h.findIndex(
      (b) => (b.snapshotId ?? `${b.source}:${b.itemId ?? b.gateId ?? b.approvalId ?? b.sessionId ?? b.question}`) === r
    );
    S >= 0 ? h[S] = n : h.push(n);
    const B = [...f.activitySteps ?? []], k = B.findIndex((b) => b.stepId === d.stepId);
    k >= 0 ? B[k] = d : B.push(d), this.updateCollaborationMessageTurnState(
      u.messageId,
      f.state,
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
    const o = this.hasActivePendingTracker ? 6e4 : 15 * 6e4, a = new Set(this.teamLiveStatus.filter((u) => u.state === "idle").map((u) => u.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...a.size > 0 ? { idleBotIds: a } : {},
      nowMs: s,
      staleThresholdMs: o
    }), r = n ?? e.collaborationRoom.messages, c = dh(r) ?? n;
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
    const a = s.nowMs ?? Date.now(), n = s.staleThresholdMs ?? 15 * 6e4;
    let r = !1;
    const d = o.messages.map((c) => {
      const u = c.turnTrace;
      if (!u || u.state !== "working" || s.activePendingMessageIds.has(c.messageId)) return c;
      const f = !!s.idleBotIds?.has(c.senderId), h = u.orcaChatId ? s.activeWorkingChatIds?.has(u.orcaChatId) : !1, S = s.activeWorkingChatIds !== void 0 && !h, B = !c.readOnlySideChat && u.startedAtMs === void 0, k = u.startedAtMs !== void 0 && a - u.startedAtMs > n;
      if (!f && !S && !B && !k)
        return c;
      r = !0;
      const b = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !u.activitySteps?.length && u.toolCalls.length === 0, x = b || k ? u.startedAtMs ?? a : a, w = u.startedAtMs !== void 0 ? Math.max(u.startedAtMs, x) : x, C = {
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
        content: b ? "上次会话已结束，当前无运行中任务" : c.content,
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
    const n = a.reduce(
      (c, u, f) => u !== o.messages[f] ? c + 1 : c,
      0
    ), r = this.allocateNextRevision(), d = (c) => c.id !== s.id || !c.collaborationRoom ? c : {
      ...c,
      revision: r,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: a
      }
    };
    return this.history.patchSnapshots(d), this.publishedRevision = r, this.syncChoreographerLiveState(), this.emit(), n;
  }
  dispatchCollaborationRoomTurn(e, s = []) {
    const o = s.length > 0 ? s : Et(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = Bn(e.content), n = go(a), r = n ? St() : this.getCollaborationRoom(o), d = !n && r.roomMode === "local_builtin_studio", c = mu(r, o, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), f = e.sourceCarrier ?? "desktop-standalone", h = `msg_u_${fo(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, S = bt.parse({
      messageId: h,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: d ? [] : [...c.routedToBotIds],
      sourceCarrier: f,
      createdAtIso: u
    });
    if (!n) {
      const O = d ? fu : "消息未发送，请通过 Orca 对话连接发送。", H = {
        messageId: `${h}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: f,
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
    const B = c.routedToBotIds[0], b = o.find((O) => O.botId === B)?.displayName ?? "分镜导演", x = Date.now();
    let w, C = "", _ = "ovs.timeline.inspect", j = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      _ = "ovs_plan_execution", j = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), H = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", G = this.dispatchNaturalLanguageInstruction(H);
      w = G.patch?.patchId, _ = G.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", j = G.summaryZh, C = G.summaryZh;
    }
    const K = Math.max(4, Date.now() - x), L = `msg_b_${fo(`${h}:${B}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, ee = bt.parse({
      messageId: L,
      senderType: "bot",
      senderId: B,
      senderName: b,
      content: c.isOfflineBuiltin ? `本地预览：${C}` : C,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: f,
      ...w ? { linkedProposalId: w } : {},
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
            durationMs: K,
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
    return xu(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Bu(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, s = e.id, o = this.allocateNextRevision(), a = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = o, a || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, s = e.id, o = this.allocateNextRevision(), a = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = o, a || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function Tn(m, e) {
  let s = !0, o = !1, a;
  const n = async () => {
    if (!(!s || o || document.hidden)) {
      window.clearTimeout(a), o = !0;
      try {
        await m(() => s);
      } catch {
      } finally {
        o = !1, s && (a = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    s = !1, window.clearTimeout(a), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function ba(m, e, s, o) {
  const a = e?.turnTrace?.actionExecution;
  e && a && dt(a) && m.getSnapshot().project.permissionMode !== "plan_only" && (await o?.(), await m.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function ph(m, e, s, o) {
  const a = Math.max(1, s), n = Math.max(1, Math.floor(o)), r = Math.max(0, Math.floor(m)) % n, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * a));
  return (r + d) % n;
}
function Mn(m, e) {
  if (m === e) return !0;
  if (!m || !e || m.length !== e.length) return !1;
  for (let s = 0; s < m.length; s += 1)
    if (m[s] !== e[s]) return !1;
  return !0;
}
function hh(m, e) {
  return m === e ? !0 : m.id === e.id && m.filePath === e.filePath && m.uri === e.uri && m.name === e.name && m.mediaKind === e.mediaKind && m.mimeType === e.mimeType && m.category === e.category && m.isRenderOutput === e.isRenderOutput && m.isReferenceAsset === e.isReferenceAsset && m.canReveal === e.canReveal && m.assetReferenceId === e.assetReferenceId && m.assetReferenceKind === e.assetReferenceKind && m.sourceTag === e.sourceTag && m.playbackUrl === e.playbackUrl && m.sizeBytes === e.sizeBytes && m.modifiedAtMs === e.modifiedAtMs && m.durationSec === e.durationSec && m.width === e.width && m.height === e.height && Mn(m.brandHexColors, e.brandHexColors) && Mn(m.usedInTimelineIds, e.usedInTimelineIds) && Mn(m.usedInTimelineNames, e.usedInTimelineNames);
}
function mh(m, e) {
  if (m === e || m.length === 0 && e.length === 0) return m;
  if (m.length === 0) return e;
  const s = /* @__PURE__ */ new Map();
  for (let n = 0; n < m.length; n += 1) {
    const r = m[n];
    s.set(r.id, r);
  }
  let o = m.length === e.length;
  const a = new Array(e.length);
  for (let n = 0; n < e.length; n += 1) {
    const r = e[n], d = s.get(r.id);
    d && hh(d, r) ? (a[n] = d, o && m[n] !== d && (o = !1)) : (a[n] = r, o = !1);
  }
  return o ? m : a;
}
const Fe = [];
function J(m) {
  const e = v.useRef(m);
  return e.current = m, v.useCallback((...s) => e.current(...s), []);
}
async function fh(m) {
  const {
    action: e,
    options: s,
    store: o,
    hostAdapter: a,
    boundProjectPath: n,
    bindProject: r,
    onPausePlayback: d
  } = m;
  let c = n ?? o.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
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
    const u = s?.repoFullName?.trim(), f = await a.runGitHubAction({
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
    if (f.ok && f.mergedProject && (d?.(), o.applyExternalProjectDocument(f.mergedProject)), o.setGitHubBinding(f.binding), f.ok) {
      const h = [];
      f.repoUrl && h.push(f.repoUrl), f.commitSha && h.push(`版本 ${f.commitSha.slice(0, 8)}`), f.prUrl && h.push(`PR ${f.prUrl}`);
      const S = f.smartMergeSummary || f.message;
      return {
        ok: !0,
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: S && /[\u4e00-\u9fff]/.test(S) ? h.length > 0 && !h.every((k) => S.includes(k)) ? `${S}（${h.join(" · ")}）` : S : h.length > 0 ? `云端版本同步成功（${h.join(" · ")}）` : "云端版本同步成功。",
        ...f.mergedProject ? { mergedProject: f.mergedProject } : {}
      };
    }
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: fs(f.message ?? "", f.errorCode)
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
const mo = 10 * 6e4, gh = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Rn = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: yu,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Ia({
  store: m,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: o = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: d = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: u = !1,
  initialManageBotsDrawerOpen: f = !1,
  initialTeamWizardOpen: h = !1,
  initialTeamWizardTab: S = "import-group",
  initialProvisioningMode: B = "safe_bridge_guided",
  initialExistingGroups: k,
  initialPluginProposalsPopoverOpen: b = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: w = null,
  initialRoomMessages: C,
  initialVirtualGroupRelayStatus: _ = null,
  initialTheme: j = "dark",
  botClockNowMs: K
} = {}) {
  const L = v.useMemo(
    () => gu(s),
    [s]
  ), l = v.useMemo(
    () => m ?? new uh(),
    [m]
  ), ee = v.useRef(null), [O, H] = v.useState(
    () => l.getSnapshot()
  ), [G, he] = v.useState(o), [ve, ke] = v.useState(j), [re, Ae] = v.useState(
    r
  ), [xe, D] = v.useState(0), E = Rp(ee, {
    leftHubActive: L.embedBotChat,
    rightDrawerOpen: re
  }), [te, Ee] = v.useState(
    d
  ), [je, _e] = v.useState(
    c
  ), [et, Ve] = v.useState(!1), [Ze, Ce] = v.useState(!1), [ys, Ds] = v.useState([]), [T, U] = v.useState(!1), [z, q] = v.useState(null), [se, oe] = v.useState(!1), [ye, X] = v.useState(null), [de, ne] = v.useState(!1), Z = v.useRef(0), le = v.useRef(0), [we, tt] = v.useState(!0), [st, ut] = v.useState(!1), [He, jt] = v.useState(!1), [Us, Zt] = v.useState(
    b
  ), [bo, Io] = v.useState(
    f
  ), [Ga, Ke] = v.useState(null), [za, We] = v.useState("info"), [Va, Pt] = v.useState(null), [Za, vs] = v.useState(() => /* @__PURE__ */ new Set()), So = v.useRef(/* @__PURE__ */ new Set()), [ko, $n] = v.useState(
    h
  ), [Wa, qa] = v.useState(S), [Tt, Co] = v.useState(B), [Dn, Un] = v.useState(() => k ?? []), [Qa, Ln] = v.useState(!1), [Ja, Wt] = v.useState(!1), [Po, Xa] = v.useState(null), bs = v.useRef(0), pt = v.useRef(/* @__PURE__ */ new Set()), [Fn, Ls] = v.useState(
    () => /* @__PURE__ */ new Set()
  ), To = e?.onProviderNeedsMeCard;
  v.useEffect(() => {
    if (!To) return;
    const t = To((i) => {
      l.upsertPendingNeedsMeCard(i);
    });
    return () => {
      t?.();
    };
  }, [To, l]);
  const Mo = e?.onVaultBalanceUpdated;
  v.useEffect(() => {
    if (!Mo) return;
    const t = Mo((i) => {
      Qs((p) => {
        const y = p.find((I) => I.providerId === i.providerId);
        if (y?.lastBalance && Date.parse(y.lastBalance.checkedAtIso) > Date.parse(i.balance.checkedAtIso))
          return p;
        const g = i.record ?? (y ? { ...y, lastBalance: i.balance } : null);
        return g ? [...p.filter((I) => I.providerId !== i.providerId), g] : p;
      });
    });
    return () => {
      t?.();
    };
  }, [Mo]);
  const Ya = v.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), er = v.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), Fs = (t) => {
    bs.current++, Xa(t);
  }, [tr, ot] = v.useState(null), [sr, ht] = v.useState("info"), [or, Ro] = v.useState(!1), [nr, xo] = v.useState(!1), [ir, nt] = v.useState(null), [Hn, Bo] = v.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [Kn, Gn] = v.useState(), qt = v.useRef(), [ar, rr] = v.useState(
    null
  );
  v.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((i) => {
        !t && i && typeof i.healthy == "boolean" && rr(i);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [cr, lr] = v.useState(null), [_o, zn] = v.useState({}), [dr, ur] = v.useState([]), [Re, pr] = v.useState("local"), [wo, Ao] = v.useState([]), [hr, Vn] = v.useState(!1), [Eo, Hs] = v.useState([]), [mr, Zn] = v.useState(!1), [mt, jo] = v.useState(null), [Ot, Qt] = v.useState(null), [Is, Jt] = v.useState(null), [fr, Xt] = v.useState(!1), [gr, Ss] = v.useState([]), [Wn, Oo] = v.useState({}), [yr, qn] = v.useState(null), [vr, Ks] = v.useState({}), [br, Qn] = v.useState(!1), [Gs, Ir] = v.useState(!1), [Sr, No] = v.useState(!1), [kr, Jn] = v.useState("soul"), [Cr, Xn] = v.useState(null), [$o, zs] = v.useState(_), it = v.useRef(0), Yn = v.useRef(null), Pe = v.useRef(/* @__PURE__ */ new Map()), Vs = v.useRef(() => {
  });
  v.useEffect(() => {
    const t = Yn.current;
    t !== null && (t.projectId !== O.project.id || t.epoch !== O.projectChatEpoch || t.store !== l) && (it.current += 1, zs(null)), Yn.current = {
      projectId: O.project.id,
      epoch: O.projectChatEpoch,
      store: l
    };
    const i = Pe.current;
    return () => {
      i.clear(), Pe.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [O.project.id, O.projectChatEpoch, l]);
  const [Pr, Tr] = v.useState([]), [Se, Zs] = v.useState(
    () => w && w.length > 0 ? w : Et(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [Mr, ei] = v.useState(
    void 0
  ), [Do, Uo] = v.useState(
    a
  ), [Rr, ti] = v.useState(!1), [xr, si] = v.useState(!1), [Br, oi] = v.useState(!1), [ni, _r] = v.useState(!1), [ii, wr] = v.useState(null), [Lo, ai] = v.useState(!1), [Ar, Fo] = v.useState(null), [Ho, ri] = v.useState(!1), [Ko, ci] = v.useState(!1), [Yt, Ws] = v.useState(
    n
  ), [Er, jr] = v.useState(null), [Or, li] = v.useState("otio"), [Nt, Nr] = v.useState(!1), [at, Xe] = v.useState(
    u
  ), [$r, Dr] = v.useState(50), [$t, ft] = v.useState(null), [ks, Dt] = v.useState(null), [qs, Oe] = v.useState(!1), [Go, di] = v.useState(!1), [Ur, Qs] = v.useState([]), [ui, pi] = v.useState(!1), [zo, Vo] = v.useState(!1), [Cs, Js] = v.useState(() => ({
    scopeKey: "",
    items: Fe,
    truncated: !1,
    loading: !1,
    error: null
  })), Zo = v.useRef(0), Mt = v.useRef(null), [W, Rt] = v.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), be = v.useRef(W);
  be.current = W;
  const Te = `${O.project.id}\0${W ?? ""}`, Ie = v.useRef(Te);
  Ie.current = Te;
  const [hi, rt] = v.useState(() => ({ scopeKey: Te, urls: {} })), Ps = hi.scopeKey === Te ? hi.urls : {}, ge = v.useRef(Ps);
  ge.current = Ps;
  const [mi, Wo] = v.useState(() => ({ scopeKey: Te, statuses: {} })), Lr = mi.scopeKey === Te ? mi.statuses : {}, Xs = v.useCallback((t) => {
    if (t.length === 0) return;
    const i = Ie.current;
    ge.current = { ...ge.current, ...Object.fromEntries(t) }, rt((p) => {
      const y = p.scopeKey === i ? p.urls : {};
      return {
        scopeKey: i,
        urls: { ...y, ...Object.fromEntries(t) }
      };
    });
  }, []), Fr = v.useCallback(
    async (t, i) => {
      const p = Ie.current, y = ge.current[t];
      y && ps.evictByUrl(y);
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
          const I = await e.resolveMediaPlaybackUrlDetail(t, i);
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
  ), [fi, qe] = v.useState(), es = v.useRef(!1), Ys = v.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), i = [
      ...O.project.tracks,
      ...(O.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of i)
      for (const y of p.clips)
        for (const g of [y.mediaRef, ...y.takes.map((I) => I.mediaRef)])
          g.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(g.uri) && t.add(g.uri);
    return t;
  }, [O.project.tracks, O.project.timelines]), qo = v.useMemo(
    () => [...Ys].sort().join("\0"),
    [Ys]
  ), eo = v.useRef(Ys);
  eo.current = Ys, v.useEffect(() => {
    ge.current = {}, rt(
      (t) => t.scopeKey === Te ? t : { scopeKey: Te, urls: {} }
    ), Wo(
      (t) => t.scopeKey === Te ? t : { scopeKey: Te, statuses: {} }
    );
  }, [Te]), v.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || !eo.current.has(t.originalUri)) return;
        const i = Ie.current, p = ge.current[t.originalUri];
        p && p !== t.proxyUrl && ps.evictByUrl(p), ge.current = { ...ge.current, [t.originalUri]: t.proxyUrl }, rt((y) => {
          const g = y.scopeKey === i ? y.urls : {};
          return g[t.originalUri] === t.proxyUrl ? y : {
            scopeKey: i,
            urls: { ...g, [t.originalUri]: t.proxyUrl }
          };
        }), Wo((y) => {
          const g = y.scopeKey === i ? y.statuses : {};
          return g[t.originalUri] === "ready" ? y : {
            scopeKey: i,
            statuses: { ...g, [t.originalUri]: "ready" }
          };
        });
      });
  }, [e]), v.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || !eo.current.has(t.originalUri)) return;
        const i = Ie.current;
        if (Wo((p) => {
          const y = p.scopeKey === i ? p.statuses : {};
          return y[t.originalUri] === t.status ? p : {
            scopeKey: i,
            statuses: { ...y, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const p = ge.current[t.originalUri];
          p && p !== t.proxyUrl && ps.evictByUrl(p), ge.current = { ...ge.current, [t.originalUri]: t.proxyUrl }, rt((y) => {
            const g = y.scopeKey === i ? y.urls : {};
            return g[t.originalUri] === t.proxyUrl ? y : {
              scopeKey: i,
              urls: { ...g, [t.originalUri]: t.proxyUrl }
            };
          });
        }
      });
  }, [e]), v.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || (ls.current(), !eo.current.has(t.originalUri))) return;
        const i = Ie.current, p = ge.current[t.originalUri];
        if (p && p !== t.playbackUrl && ps.evictByUrl(p), t.playbackUrl) {
          if (ge.current[t.originalUri] === t.playbackUrl) return;
          ge.current = { ...ge.current, [t.originalUri]: t.playbackUrl }, rt((y) => {
            if (Ie.current !== i) return y;
            const g = y.scopeKey === i ? y.urls : {};
            return {
              scopeKey: i,
              urls: { ...g, [t.originalUri]: t.playbackUrl }
            };
          });
        } else {
          if (!(t.originalUri in ge.current)) return;
          const y = { ...ge.current };
          delete y[t.originalUri], ge.current = y, rt((g) => {
            if (Ie.current !== i) return g;
            const I = g.scopeKey === i ? g.urls : {};
            if (!(t.originalUri in I)) return g;
            const P = { ...I };
            return delete P[t.originalUri], { scopeKey: i, urls: P };
          });
        }
      });
  }, [e]), v.useEffect(() => {
    if (!e || !qo) return;
    const i = qo.split("\0").filter(Boolean).filter((I) => !ge.current[I]);
    if (i.length === 0) return;
    let p = !0;
    const y = Te, g = (I) => {
      !p || I.length === 0 || rt((P) => {
        if (Ie.current !== y) return P;
        const R = P.scopeKey === y ? P.urls : {};
        return {
          scopeKey: y,
          urls: { ...R, ...Object.fromEntries(I) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(i.slice(0, 200)).then((I) => {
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
        i.slice(0, 64).map(async (P) => {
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
  }, [e, qo, Te]), v.useEffect(() => {
    if (Yt) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((i) => {
      t && di(i);
    }).catch(() => {
      t && di(!1);
    }), () => {
      t = !1;
    };
  }, [e, Yt]);
  const Qo = v.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const i = await e.fetchVaultProviderBalance(t), p = i.lastBalance ?? i.balance;
      Qs((y) => {
        const g = y.find((P) => P.providerId === t), I = i.record ?? (g ? { ...g, lastBalance: p } : null);
        return I ? [...y.filter((P) => P.providerId !== t), I] : y;
      });
    },
    [e]
  ), [Hr, gi] = v.useState(!1), [Kr, Y] = v.useState(null), [Gr, ue] = v.useState(null), [Ne, Ut] = v.useState(
    x
  ), [yi, xt] = v.useState(!1), [zr, Vr] = v.useState(null), [vi, Lt] = v.useState(null), [Zr, ts] = v.useState(!1), [Wr, $e] = v.useState(
    null
  );
  v.useEffect(() => (H(l.getSnapshot()), l.subscribe(() => {
    const t = l.getSnapshot();
    H(t);
    const i = t.project.orcaConnection?.boundProjectPath ?? null;
    i && (be.current = i, Rt((p) => p === i ? p : i)), Ie.current = `${t.project.id}\0${i ?? be.current ?? ""}`;
  })), [l]), v.useEffect(() => {
    if (!e) return;
    let t = !0;
    const i = e.subscribeProjectSync((g) => {
      l.mergeExternalProjectDocument(g);
    }), p = e.subscribeProjectFileChanges?.((g) => {
      g.filePath && Rt(g.filePath), g.project ? (g.liveSession ? l.applyLiveProjectDocument(g.project) : l.mergeExternalProjectDocument(g.project), Lt(`已同步外部更新：${g.filePath.split(/[/\\]/).pop()}`), ls.current()) : g.error && l.setOrcaConnection({
        liveSyncPhase: g.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: g.error
      }, !1);
    }), y = e.onThemeChange((g) => {
      ke(g);
    });
    return e.discoverStudioBots && !w ? (xt(!0), e.discoverStudioBots({ activeProjectPath: W }).then((g) => {
      if (!t) return;
      qt.current = g.groupBindingSignature;
      const I = Array.isArray(g?.discoveredBots) ? g.discoveredBots : [];
      Ut(g), Zs(I), ei(g?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!g?.runtimeReachable,
        connectedBotNames: I.filter(Yi).map((P) => P.botId)
      }, !1), l.syncDiscoveredStudioBots(I);
    }).catch(() => {
      t && Ut(Rn);
    }).finally(() => {
      t && xt(!1);
    })) : e.probeOrcaHost && !x && (xt(!0), e.probeOrcaHost().then((g) => {
      t && (Ut(g), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable
      }, !1));
    }).catch(() => {
      t && Ut(Rn);
    }).finally(() => {
      t && xt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((g) => {
      t && (Vr(g), g.boundProjectPath && (be.current = g.boundProjectPath, Rt(g.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, i(), p?.(), y();
    };
  }, [e, l, x]), v.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && Ne?.runtimeReachable && e.listOrchestrationEnvironments().then((i) => {
      t && Array.isArray(i) && ur(i);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ne?.runtimeReachable ? (Vn(!0), e.listInstalledAgentEngines({ environmentId: Re }).then((i) => {
      !t || !Array.isArray(i) || (Ao(i), i.length > 0 && jo(
        (p) => p && i.some((y) => y.agentId === p) ? p : i.find((y) => y.isDefault)?.agentId ?? i[0].agentId
      ));
    }).catch(() => {
      t && Ao([]);
    }).finally(() => {
      t && Vn(!1);
    })) : Ne?.runtimeReachable || (Ao([]), Hs([])), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Re]), v.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ne?.runtimeReachable || !mt) {
      Hs([]);
      return;
    }
    let t = !0;
    return Zn(!0), e.listAgentEngineModels({
      environmentId: Re,
      agentId: mt
    }).then((i) => {
      if (!t || !Array.isArray(i)) return;
      Hs(i);
      const p = i.find((y) => y.modelId === Ot) ?? i.find((y) => y.isDefault) ?? i[0];
      p ? (Qt(p.modelId), Jt(
        (y) => y && p.efforts.includes(y) ? y : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (Qt(null), Jt(null));
    }).catch(() => {
      t && Hs([]);
    }).finally(() => {
      t && Zn(!1);
    }), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Re, mt]), v.useEffect(() => {
    if (typeof window > "u") return;
    const t = (i) => {
      const p = i.target, y = !!(p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable));
      if ((i.metaKey || i.ctrlKey) && i.shiftKey && i.key.toLowerCase() === "l") {
        const g = !!p?.closest?.('[data-testid="resource-library-drawer"]');
        if (!y || g) {
          i.preventDefault(), Vo((I) => !I);
          return;
        }
      }
      y || ((i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "o" ? (i.preventDefault(), Ki()) : (i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "z" ? (i.preventDefault(), i.shiftKey ? l.redo() : l.undo()) : (i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "y" && (i.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), v.useEffect(() => {
    if (typeof window > "u" || E.expandedZone === "none") return;
    const t = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', i = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', p = (P) => {
      if (!P || typeof HTMLElement > "u" || !(P instanceof HTMLElement)) return !1;
      const R = P.tagName;
      return R === "INPUT" || R === "TEXTAREA" || R === "SELECT" || P.isContentEditable ? !0 : !!P.closest?.('[contenteditable="true"]');
    }, y = (P) => {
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
        if (R.querySelector(i))
          return !0;
        try {
          if (R.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, I = (P) => {
      P.key === "Escape" && (P.defaultPrevented || Do || Yt || bo || ko || te || je || et || Us || Ze || zo || p(P.target) || y(P.target) || typeof document < "u" && (p(document.activeElement) || y(document.activeElement)) || g() || (P.preventDefault(), E.restoreExpandedZone()));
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
  const bi = v.useRef(O.projectLoadEpoch);
  v.useEffect(() => {
    bi.current !== O.projectLoadEpoch && (bi.current = O.projectLoadEpoch, Oe(!1), qe(void 0));
  }, [O.projectLoadEpoch]), v.useEffect(() => {
    if (!qs) return;
    const t = Math.max(1, O.project.settings.fps), i = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), y = p();
    let g = i, I = 0, P = !1;
    const R = () => {
      if (P) return;
      const M = Math.max(1, Np(l.getSnapshot().project, 15)), N = ph(i, p() - y, t, M);
      N !== g && (g = N, l.scrubPlayhead(ce(N, t))), I = requestAnimationFrame(R);
    };
    return I = requestAnimationFrame(R), () => {
      P = !0, cancelAnimationFrame(I);
    };
  }, [qs, O.project.settings.fps, O.project.activeTimelineId, l]);
  const { project: A } = O, ss = A.costLedger?.length ?? 0, to = v.useRef({
    projectId: A.id,
    count: ss
  });
  v.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((i) => {
      t && Qs(
        (p) => i.records.map((y) => {
          const g = p.find((I) => I.providerId === y.providerId);
          return g?.lastBalance && g.maskedPreview === y.maskedPreview && (!y.lastBalance || Date.parse(g.lastBalance.checkedAtIso) > Date.parse(y.lastBalance.checkedAtIso)) ? { ...y, lastBalance: g.lastBalance } : y;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, Yt]), v.useEffect(() => {
    const t = to.current;
    if (t.projectId !== A.id) {
      to.current = { projectId: A.id, count: ss };
      return;
    }
    if (ss <= t.count) {
      to.current = { projectId: A.id, count: ss };
      return;
    }
    const i = (A.costLedger ?? []).slice(t.count);
    to.current = { projectId: A.id, count: ss }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && i.some(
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
  const gt = Os(A), Jo = gt?.id === fi?.clipId ? gt?.takes.find((t) => t.id === fi?.takeId) : void 0, qr = gt && Jo ? { ...gt, mediaRef: Jo.mediaRef } : gt, Ii = A.nodeGraphs.find((t) => t.id === gt?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, Ts = A.pendingBotPatches ?? Fe, Xo = async (t) => {
    if (!(ui || !e?.importMediaFiles)) {
      pi(!0);
      try {
        const i = await e.importMediaFiles(t);
        if (!i.length || l.getSnapshot().project.id !== A.id) return;
        if (l.importMediaFiles(i)) {
          Xs(i.map((y) => [y.filePath, y.playbackUrl]));
          const p = Os(l.getSnapshot().project);
          p && l.scrubPlayhead(p.timelineStart), Y(`已导入 ${i.length} 个素材。`);
        }
      } catch (i) {
        ue(i instanceof Error ? i.message : "无法导入素材。");
      } finally {
        pi(!1);
      }
    }
  }, Si = (t, i) => {
    const p = t.takeCandidates ?? [];
    l.addFalTakeCandidates(p, i), Xs(
      p.flatMap((y) => {
        const g = t.playbackUrls?.[y.id];
        return g ? [[y.mediaRef.uri, g]] : [];
      })
    );
  }, Qr = async (t) => {
    if (!Go || !e?.falRunQueue || es.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    es.current = !0;
    try {
      const i = await e.falRunQueue(t);
      return i.ok && l.getSnapshot().project.id === t.projectId && (i.ledgerEntry && l.recordExternalGenerationCost(i.ledgerEntry), Si(i, t.durationSec ?? 5)), i;
    } finally {
      es.current = !1;
    }
  }, Jr = async () => {
    if (es.current) return;
    const i = l.getSnapshot().activeExecutionPlan?.steps.some((P) => P.enabledByUser && !P.cacheHit && P.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Go || !i) {
      const P = await l.executeActivePlanDemo();
      P && Y(`离线演示 · ${P.messageZh}`);
      return;
    }
    const p = A.modelPoolConfig ?? xn, y = Pu(p.customFalEndpoints).filter((P) => P.modality === "video" && p.enabledModelIds.includes(P.modelId));
    es.current = !0;
    const g = [];
    let I = "";
    try {
      Y("正在生成真实候选镜头…");
      const P = await l.executeActivePlanWithFal(async (R, M) => {
        const N = y.find((V) => V.modelId === R.providerId) ?? y.find((V) => V.category === "text-to-video");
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
      for (const R of g) Si(R.result, R.durationSec);
      Y(I || P?.messageZh || "生成任务未完成。");
    } catch (P) {
      ue(P instanceof Error ? P.message : "无法执行生成计划。");
    } finally {
      es.current = !1;
    }
  }, Ft = A.pendingNeedsMeCards ?? Fe, ki = A.conflictSessions ?? Fe, Ci = A.conflictAuditLog ?? Fe, Xr = A.rolledBackAuditIds ?? Fe, Yr = v.useMemo(
    () => O.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [O.botProposals]
  ), Ms = v.useMemo(
    () => xp(
      A.botPresence,
      O.ephemeralBotPresence
    ),
    [A.botPresence, O.ephemeralBotPresence]
  ), ec = A.botActions ?? Fe;
  v.useEffect(() => (Nt ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Nt]);
  const [tc, Pi] = v.useState(
    () => K ?? Date.now()
  ), Yo = K ?? tc;
  v.useEffect(() => {
    if (K !== void 0 || Nt || Ms.length === 0) return;
    Pi(Date.now());
    const t = setInterval(() => {
      Pi(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [K, Nt, Ms]);
  const sc = Ms.filter(
    (t) => Bp(t, Yo)
  ).length, en = ks?.patch ?? ($t ? Ts.find((t) => t.patchId === $t) : Ts.find((t) => !!t.gradeParams)) ?? null;
  v.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of Ft)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, Ft]);
  const tn = v.useMemo(() => {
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
  ]), De = tn.defaultResponderBotId ?? A.defaultResponderBotId ?? Se.find((t) => t.isDefaultLead)?.botId ?? Se[0]?.botId ?? null, oc = Se.find((t) => t.botId === De) ?? null, Me = v.useMemo(
    () => Se.filter(Yi),
    [Se]
  ), sn = De ?? Me[0]?.botId ?? null, Qe = yr ?? sn, os = Qe ? vr[Qe] ?? null : null;
  v.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, i = A.id;
    return Gn(void 0), Tn(async (p) => {
      const y = l.getSnapshot().projectLoadEpoch, g = qt.current, I = bs.current, P = await t({ projectId: i }), R = () => p() && l.isCurrentProject(i, y) && I === bs.current;
      if (R() && !P.stale && !P.error && g === qt.current) {
        qt.current = P.bindingSignature, Gn(P.groupTitle);
        const M = Pe.current, N = /* @__PURE__ */ new Map();
        for (const [$, Q] of M)
          l.getCollaborationRoom().messages.some((V) => V.messageId === $ && V.turnTrace?.state === "working") && N.set($, Q);
        if (l.setActivePendingMessageIds(new Set(Pe.current.keys())), await l.mergeOrcaGroupHistory(P.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => R() && P.bindingSignature === qt.current
        }), !R()) return;
        const F = l.getCollaborationRoom().messages;
        for (const [$, Q] of N)
          if (!F.some((V) => V.messageId === $ && V.turnTrace?.state === "working")) {
            const V = l.findConvergedCollaborationMessage($, Q.target.turnTag) ?? F.find((pe) => pe.messageId === $);
            if (await ba(l, V, e, cs), !R()) return;
            M.delete($);
          }
        l.setActivePendingMessageIds(new Set(M.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(M.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, A.id, O.projectChatEpoch, Po]), v.useEffect(() => {
    const t = new Set(Pe.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, O.project.id, O.projectLoadEpoch]);
  const so = Me.length > 0;
  v.useEffect(() => {
    l.setTeamLiveStatus([]);
    const t = e?.getTeamLiveStatus;
    if (!(!t || !so))
      return Tn(async (i) => {
        const p = l.getSnapshot().projectLoadEpoch, y = bs.current, g = await t({ projectId: A.id });
        if (i() && !g.stale && y === bs.current && l.isCurrentProject(A.id, p)) {
          l.setTeamLiveStatus(g.members);
          const I = new Set(g.members.filter((M) => M.state === "idle").map((M) => M.botId)), P = new Set(g.members.filter((M) => M.state === "working" && M.activeChatId).map((M) => M.activeChatId)), R = new Set(Pe.current.keys());
          l.setActivePendingMessageIds(R), l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: R,
            idleBotIds: I,
            activeWorkingChatIds: P
          });
        }
      }, 2e3);
  }, [e, l, A.id, O.projectChatEpoch, so, Po]), v.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, i = Pe.current;
    let p = !1, y = !1, g, I = 1 / 0;
    const P = () => !p && l.isCurrentChatSession(A.id, O.projectChatEpoch), R = async (F, $, Q = !1, V) => {
      if (!P() || V !== void 0 && it.current !== V)
        return;
      const { turnTag: pe, botName: me } = F.target, ae = $.status === "working";
      if ($.interimText?.trim() && (F.interimText = $.interimText), $.status === "failed") {
        if (!Q && !gh.test($.error ?? "") && ++F.failures < 3) return;
        F.blocked = !0;
      } else
        F.failures = 0, ae && (F.expiresAt = Math.min(F.maxWallClockAt, Date.now() + mo));
      const Le = $.activitySteps?.length ? $.activitySteps.map((ie) => {
        if (ie.kind !== "tool" || !ie.detail) return ie;
        const Ge = ca(ie.detail);
        return Ge ? { ...ie, detail: Ge } : { ...ie, detail: void 0 };
      }) : void 0, Be = Le?.filter((ie) => ie.kind === "tool") ?? [], Gt = Le?.map((ie) => ie.kind === "tool" && ie.state === "running").lastIndexOf(!0) ?? -1, Td = $.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Gt >= 0 ? `正在运行：${Le?.[Gt]?.label}（第 ${Gt + 1} 步）` : `正在思考下一步…${Le?.length ? `（已记录 ${Le.length} 步）` : ""}`, _t = `msg_orca_${pe}`, Md = !!Le?.some(
        (ie) => /orchestration\s+(?:send|worker-start)/i.test(
          `${ie.toolName ?? ""} ${ie.label} ${ie.detail ?? ""} ${ie.argsPreview ?? ""} ${ie.outputPreview ?? ""}`
        )
      ) || $.toolCalls.some((ie) => {
        const Ge = ie;
        return /orchestration\s+(?:send|worker-start)/i.test(
          `${ie.name} ${String(Ge.argsPreview ?? "")} ${String(Ge.outputSummary ?? "")}`
        );
      }), Rd = l.getSnapshot().teamLiveStatus.some((ie) => ie.botId !== F.target.botId && ie.state === "working"), xd = Md || Rd ? `「${me}」已完成团队分工派发，协作成员正在执行（下方实时同步各 Bot 对话与进展）` : `「${me}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）`, ao = {
        recordHistory: !1,
        content: ae ? F.interimText : $.status === "done" ? $.replyText || xd : [F.interimText, `无法获取「${me}」的回复：${$.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Le ? { activitySteps: Le } : {},
          ...$.intermediateMedia?.length ? { intermediateMedia: $.intermediateMedia } : {},
          ...$.needMeSnapshots?.length ? { needMeSnapshots: $.needMeSnapshots } : {},
          thinkingSummary: ae ? Td : $.thinkingSummary,
          agentStatusDetail: $.agentStatusDetail ?? (ae ? "thinking" : $.status),
          completedAtMs: ae ? void 0 : Date.now()
        },
        toolCalls: $.toolCalls.length ? $.toolCalls.map((ie, Ge) => {
          const { name: vt, state: _s } = ie, zt = ie, Wi = Be[Ge]?.toolName === vt ? Be[Ge] : Be.find((qi) => qi.toolName === vt && !!qi.detail), pn = ca(
            zt.argsPreview ?? zt.args ?? zt.input ?? zt.detail ?? Wi?.detail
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
        }, e.importActionLocalMedia, e.prepareChatMedia)) && P() && (V === void 0 || it.current === V) && i.delete(_t);
      } else if (l.getCollaborationRoom().messages.some((ie) => ie.messageId === _t))
        l.updateCollaborationMessageTurnState(_t, ae ? "working" : "blocked", ao);
      else {
        const ie = l.findConvergedCollaborationMessage(_t, pe);
        ie && ie.turnTrace?.state !== "working" && i.delete(_t);
      }
    }, M = (F) => {
      if (!P() || y || ![...i.values()].some((Q) => !Q.blocked)) return;
      const $ = Date.now() + F;
      $ >= I || (clearTimeout(g), I = $, g = setTimeout(() => {
        I = 1 / 0, N();
      }, F));
    }, N = async () => {
      if (!(y || !P())) {
        y = !0;
        try {
          const F = [...i.values()].filter((Q) => Q.blocked ? !1 : Date.now() < Q.expiresAt ? !0 : (R(Q, { ...Q.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), $ = (Q) => i.has(`msg_orca_${Q.turnTag}`);
          for (let Q = 0; Q < F.length && P(); Q += 5) {
            const V = F.slice(Q, Q + 5).filter(({ target: ae }) => $(ae));
            if (!V.length) continue;
            const pe = it.current, me = await t.call(e, { targets: V.map(({ target: ae }) => ae) }).catch((ae) => ({
              ok: !1,
              error: ae instanceof Error ? ae.message : String(ae)
            }));
            if (!P() || it.current !== pe) return;
            for (const ae of V) {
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
                const Gt = `msg_orca_${Be.turnTag}`;
                i.has(Gt) || (i.set(Gt, {
                  target: Be,
                  expiresAt: ae + mo,
                  maxWallClockAt: ae + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Le.push({
                  messageId: Gt,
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
          y = !1, M(1e3);
        }
      }
    };
    return Vs.current = M, M(500), () => {
      p = !0, clearTimeout(g), Vs.current = () => {
      };
    };
  }, [e, A.id, O.projectChatEpoch, l]);
  const [oo, ns] = v.useState([]), [nc, no] = v.useState({}), [ic, yt] = v.useState(
    () => /* @__PURE__ */ new Set()
  ), Ue = v.useRef(/* @__PURE__ */ new Map()), is = v.useRef(/* @__PURE__ */ new Set()), as = v.useRef(!0);
  v.useEffect(() => (as.current = !0, () => {
    as.current = !1;
  }), []), v.useEffect(() => {
    ns((t) => t.length === 0 ? t : []), no((t) => Object.keys(t).length === 0 ? t : {}), yt((t) => t.size === 0 ? t : /* @__PURE__ */ new Set());
  }, [A.id, O.projectChatEpoch]), v.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    let t = !0;
    const i = A.id, p = O.projectChatEpoch, y = e.onLiveMcpEvent((g) => {
      if (!(!t || !l.isCurrentChatSession(i, p))) {
        if (!g.mediaPath || !e.resolveChatIntermediateMedia) {
          l.ingestLiveMcpEventToChatAndCursors(g);
          return;
        }
        e.resolveChatIntermediateMedia({
          mediaPathOrUri: g.mediaPath,
          caption: g.caption,
          kind: g.mediaKind,
          projectFilePath: W
        }).then((I) => {
          if (!t || !l.isCurrentChatSession(i, p)) return;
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
          !t || !l.isCurrentChatSession(i, p) || l.ingestLiveMcpEventToChatAndCursors(g);
        });
      }
    });
    return () => {
      t = !1, y();
    };
  }, [e, l, W, A.id, O.projectChatEpoch]), v.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    const i = A.id, p = O.projectChatEpoch, y = W, g = l.getCollaborationRoom().messages;
    for (const I of g) {
      const P = [
        ...I.turnTrace?.intermediateMedia ?? [],
        ...I.turnTrace?.activitySteps?.flatMap((R) => R.mediaItems ?? []) ?? []
      ];
      for (const R of P) {
        if (R.sourceUriOrPath.startsWith(("https:"+"//")) || R.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${i}\0${y ?? ""}\0${I.messageId}\0${R.sourceUriOrPath}`, N = Ue.current.get(M), F = typeof R.playbackUrl == "string" && R.playbackUrl.startsWith("ovs-media://local/");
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
            projectFilePath: y
          }).then(($) => {
            if (!as.current || !l.isCurrentChatSession(i, p) || be.current !== y) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            $.ok && $.authorized && $.playbackUrl ? (is.current.add($.playbackUrl), Ue.current.set(M, {
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType,
              sizeBytes: $.sizeBytes
            }), yt((Q) => {
              const V = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (!Q.has(V)) return Q;
              const pe = new Set(Q);
              return pe.delete(V), pe;
            }), l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !0,
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType ?? R.mimeType,
              sizeBytes: $.sizeBytes ?? R.sizeBytes
            })) : (Ue.current.set(M, "denied"), $.ok || yt((Q) => {
              const V = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (Q.has(V)) return Q;
              const pe = new Set(Q);
              return pe.add(V), pe;
            }), (R.authorized || R.playbackUrl) && l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !1,
              playbackUrl: void 0
            }));
          }).catch(() => {
            if (!as.current || !l.isCurrentChatSession(i, p) || be.current !== y) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            Ue.current.set(M, "denied"), yt(($) => {
              const Q = `${I.messageId}\0${R.sourceUriOrPath}`;
              if ($.has(Q)) return $;
              const V = new Set($);
              return V.add(Q), V;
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
    W,
    A.id,
    O.projectChatEpoch
  ]);
  const Ti = v.useMemo(() => (O.project.collaborationRoom?.messages ?? []).some(
    (i) => i.turnTrace?.agentStatusDetail === "waiting_approval" || !!i.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : oo.some(
    (i) => i.status === "pending" && (i.source === "orca_gate" || i.source === "orca_permission")
  ), [O.project.collaborationRoom?.messages, oo]);
  v.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !so) {
      ns((g) => g.length === 0 ? g : []);
      return;
    }
    const i = A.id, p = O.projectChatEpoch, y = Me.map((g) => g.botId);
    return Tn(async (g) => {
      const I = await t({
        environmentId: Re,
        botIds: y,
        includeOrchestration: Ti
      }).catch(() => ({ ok: !1, items: [] }));
      !g() || !l.isCurrentChatSession(i, p) || !I.ok || ns((P) => P.length === 0 && I.items.length === 0 || P.length === I.items.length && P.every((R, M) => {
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
    Me,
    Re,
    Ti
  ]);
  const ac = v.useCallback(
    async (t, i, p) => {
      const y = A.id, g = O.projectChatEpoch, I = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, P = () => no((F) => {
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
          comment: i,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (!l.isCurrentChatSession(y, g)) return;
        if (F.ok) {
          P();
          const $ = F.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, F.selectedSummary ?? i, $), ns(
            (Q) => Q.filter((V) => V.itemId !== t.itemId)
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
          resolution: i
        };
      else if (t.source === "orca_permission" && t.dispatchId && t.approvalId) {
        const F = /拒绝|deny|reject|取消/i.test(i);
        M = {
          kind: "worker_permission",
          environmentId: R,
          dispatchId: t.dispatchId,
          approvalId: t.approvalId,
          decision: F ? "deny" : "approve",
          reason: i
        };
      } else t.source === "orca_waiting_reply" && t.sessionId && (M = {
        kind: "chat_waiting_reply",
        environmentId: R,
        sessionId: t.sessionId,
        replyText: i
      });
      if (!M) return;
      const N = await e.resolveRuntimeApproval(M);
      l.isCurrentChatSession(y, g) && (N.ok ? (P(), l.resolveNativeNeedMeInProject(t, i, (/* @__PURE__ */ new Date()).toISOString()), ns(
        (F) => F.filter(
          ($) => ($.snapshotId ?? `${$.source}:${$.itemId ?? $.gateId ?? $.approvalId ?? $.sessionId ?? $.question}`) !== I
        )
      )) : no((F) => ({
        ...F,
        [I]: N.messageZh || N.error || "确认提交失败"
      })));
    },
    [e, Re, l, A.id, O.projectChatEpoch]
  ), rc = v.useCallback(
    async (t, i) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = A.id, y = O.projectChatEpoch, g = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: i.sourceUriOrPath,
        displayName: i.displayName,
        caption: i.caption,
        kind: i.kind,
        projectFilePath: W
      });
      if (l.isCurrentChatSession(p, y)) {
        if (g.ok && g.authorized && g.playbackUrl) {
          is.current.add(g.playbackUrl);
          const I = `${p}\0${W ?? ""}\0${t}\0${i.sourceUriOrPath}`;
          Ue.current.set(I, {
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType,
            sizeBytes: g.sizeBytes
          }), yt((P) => {
            const R = `${t}\0${i.sourceUriOrPath}`;
            if (!P.has(R)) return P;
            const M = new Set(P);
            return M.delete(R), M;
          }), l.updateMessageIntermediateMedia(t, {
            ...i,
            authorized: !0,
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType ?? i.mimeType,
            sizeBytes: g.sizeBytes ?? i.sizeBytes
          });
        } else
          g.ok || yt((I) => {
            const P = `${t}\0${i.sourceUriOrPath}`;
            if (I.has(P)) return I;
            const R = new Set(I);
            return R.add(P), R;
          }), ue(g.error ?? "无法授权读取该本机媒体文件。");
        return g;
      }
    },
    [e, l, W, A.id, O.projectChatEpoch]
  ), cc = v.useCallback(
    async (t) => e?.resolveChatIntermediateMedia ? await e.resolveChatIntermediateMedia({
      ...t,
      projectFilePath: t.projectFilePath ?? W
    }) : {
      ok: !1,
      authorized: !1,
      sourceUriOrPath: t.mediaPathOrUri,
      displayName: t.displayName ?? t.mediaPathOrUri,
      kind: t.kind ?? "file"
    },
    [e, W]
  ), lc = v.useCallback(
    async (t, i) => {
      const p = e?.resolveChatIntermediateMedia;
      if (!p || i.sourceUriOrPath.startsWith(("https:"+"//")) || i.sourceUriOrPath.startsWith(("http:"+"//")))
        return null;
      const y = A.id, g = O.projectChatEpoch, I = W, P = `${y}\0${I ?? ""}\0${t}\0${i.sourceUriOrPath}`;
      i.playbackUrl && is.current.delete(i.playbackUrl), Ue.current.delete(P);
      try {
        const R = await p({
          mediaPathOrUri: i.sourceUriOrPath,
          displayName: i.displayName,
          caption: i.caption,
          kind: i.kind,
          projectFilePath: I
        });
        return !as.current || !l.isCurrentChatSession(y, g) || be.current !== I ? null : (R.ok && R.authorized && R.playbackUrl ? (is.current.add(R.playbackUrl), Ue.current.set(P, {
          playbackUrl: R.playbackUrl,
          mimeType: R.mimeType,
          sizeBytes: R.sizeBytes
        }), yt((M) => {
          const N = `${t}\0${i.sourceUriOrPath}`;
          if (!M.has(N)) return M;
          const F = new Set(M);
          return F.delete(N), F;
        }), l.updateMessageIntermediateMedia(t, {
          ...i,
          authorized: !0,
          playbackUrl: R.playbackUrl,
          mimeType: R.mimeType ?? i.mimeType,
          sizeBytes: R.sizeBytes ?? i.sizeBytes
        })) : (Ue.current.set(P, "denied"), R.ok || yt((M) => {
          const N = `${t}\0${i.sourceUriOrPath}`;
          if (M.has(N)) return M;
          const F = new Set(M);
          return F.add(N), F;
        }), (i.authorized || i.playbackUrl) && l.updateMessageIntermediateMedia(t, {
          ...i,
          authorized: !1,
          playbackUrl: void 0
        })), R);
      } catch {
        return as.current && l.isCurrentChatSession(y, g) && be.current === I && (Ue.current.set(P, "denied"), yt((R) => {
          const M = `${t}\0${i.sourceUriOrPath}`;
          if (R.has(M)) return R;
          const N = new Set(R);
          return N.add(M), N;
        }), (i.authorized || i.playbackUrl) && l.updateMessageIntermediateMedia(t, {
          ...i,
          authorized: !1,
          playbackUrl: void 0
        })), null;
      }
    },
    [e, l, W, A.id, O.projectChatEpoch]
  ), dc = v.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith(("https:"+"//"))) {
        let i = t.sourceUriOrPath;
        if (e.authorizeChatIntermediateMedia) {
          const y = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: t.sourceUriOrPath,
            displayName: t.displayName,
            caption: t.caption,
            kind: t.kind,
            projectFilePath: W
          });
          if (!y.ok || !y.authorized) {
            ue(y.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
          i = y.sourceUriOrPath;
        }
        const p = await e.importActionLocalMedia(i);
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
    [e, l, W]
  ), uc = v.useMemo(
    () => vu({
      roomMode: Me.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ne?.runtimeReachable,
      linkedBotCount: Me.length
    }),
    [Me.length, Ne?.runtimeReachable]
  );
  v.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: W,
      activeProjectRevision: A.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: De,
      linkedStudioBots: Me.map((t) => t.botId),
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
    W,
    A.revision,
    s,
    De,
    Me,
    A.permissionMode,
    Ft
  ]);
  const Ht = () => {
    if (e?.discoverStudioBots) {
      xt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: W
      }).then((t) => {
        qt.current = t.groupBindingSignature;
        const i = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        Ut(t), Zs(i), ei(t?.probeDurationMs), l.syncDiscoveredStudioBots(i), Ke(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        xt(!1);
      });
      return;
    }
    rn();
  }, on = (t) => {
    t.mcpInstallStatuses && vs((i) => {
      const p = new Set(i);
      for (const y of t.mcpInstallStatuses)
        y.status === "failed" ? p.add(y.botId) : p.delete(y.botId);
      return p;
    });
  }, pc = async (t, i = "local") => {
    if (!So.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        Mi(t, "bind", !0);
        return;
      }
      So.current.add(t);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: i
        });
        vs((y) => {
          const g = new Set(y);
          return p.ok && p.hasVideoStudioMcp ? g.delete(t) : g.add(t), g;
        }), We(p.ok ? "success" : "error"), Ke(p.messageZh), p.ok && Ht();
      } catch (p) {
        vs((y) => {
          const g = new Set(y);
          return g.add(t), g;
        }), We("error"), Ke(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        So.current.delete(t);
      }
    }
  }, Mi = (t, i, p) => {
    const g = Se.find((P) => P.botId === t)?.displayName ?? t, I = i === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: g,
        projectPath: W,
        action: i,
        attachVideoStudioMcp: I
      }).then((P) => {
        Pt(null), We(P.ok ? "success" : "error"), Ke(P.messageZh), i === "bind" && I && vs((R) => {
          const M = new Set(R);
          return P.mcpAttached ? M.delete(t) : M.add(t), M;
        }), P.ok && Ht();
      }).catch((P) => {
        Pt(null), We("error"), Ke(
          P instanceof Error && P.message ? P.message : "授权或绑定 Studio Bot 失败"
        ), i === "bind" && I && vs((R) => {
          const M = new Set(R);
          return M.add(t), M;
        });
      });
      return;
    }
    Zs(
      (P) => P.map((R) => {
        if (R.botId !== t) return R;
        const M = i === "bind", N = M && (R.signals.hasVideoStudioMcp || !!I);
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
    ), Pt(null), We("success"), Ke(
      i === "bind" ? `已将「${g}」加入当前工程协作绑定。` : `已将「${g}」移出当前工程协作绑定。`
    );
  }, Ri = () => {
    const t = Se.filter(
      (I) => I.origin === "orca_real_bot"
    );
    if (t.length === 0) return [];
    const i = t.filter((I) => I.linkState !== "unrelated_hidden"), p = t.filter((I) => I.linkState === "unrelated_hidden"), y = (I) => ({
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
    return i.length > 0 && g.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Tt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: i.map(y)
    }), p.length > 0 && g.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Tt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(y)
    }), g;
  }, xi = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Ln(!0), nt(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Tt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, i]) => {
        Co(t), Un(
          i.length > 0 ? i : Ri()
        );
      }).catch((t) => {
        nt(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Ln(!1);
      });
      return;
    }
    k || Un(Ri());
  }, nn = (t) => {
    qa(t), nt(null), ot(null), $n(!0), xi();
  }, hc = (t) => {
    if (nt(null), e?.importOrcaGroupToProject) {
      Wt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: W
      }).then((M) => {
        on(M), Fs(M), Bo(M.groupName), ht("success"), ot(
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
    const i = Dn.find((M) => M.groupId === t.groupId), p = [
      ...i?.members ?? [],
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
    ], y = new Map(p.map((M) => [M.botId, M])), g = t.memberBotIds && t.memberBotIds.length > 0 ? t.memberBotIds.map((M) => y.get(M)).filter((M) => !!M) : i?.members ?? [];
    if (g.length === 0) {
      nt("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const I = g.find((M) => M.botId === t.defaultResponderBotId) ?? g[0], P = t.groupName ?? i?.name ?? "Orca 协作群", R = g.map((M) => M.displayName);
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
        guidedGroupSetupPayload: ea(
          P,
          R,
          W
        )
      } : {},
      messageZh: `已接入团队「${P}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    }), ht("success"), ot(
      `已接入团队「${P}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    );
  }, Bi = async (t) => {
    on(t), Fs(t), Co(t.modeUsed), Bo(t.groupName);
    const i = t.linkedBotIds.length, p = t.memberStatuses.length > 0 && i === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || p) {
      Ro(!1), ht("success"), ot(
        t.messageZh ?? `团队「${t.groupName}」全部 ${i} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Ht();
      return;
    }
    const y = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (y ? await Kt(y) : !1) ? (Ro(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ht("info"), ot(
      t.targetHintZh ?? t.messageZh ?? lo
    )) : (ht("warning"), ot(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ht("info"), ot(
      t.targetHintZh ?? t.messageZh ?? lo
    ))) : (Ro(!0), ht("warning"), ot(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Ht();
  }, mc = (t) => {
    if (nt(null), e?.provisionTeamFromTemplate) {
      Wt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: W
      }).then((N) => Bi(N)).catch((N) => {
        nt(
          N instanceof Error ? N.message : "生成建队指令失败"
        );
      }).finally(() => {
        Wt(!1);
      });
      return;
    }
    const i = Su(t.templateId);
    if (!i) return;
    const p = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? i.members.filter((N) => t.selectedRoleKeys.includes(N.roleKey)) : i.members, y = t.groupName?.trim() || i.defaultGroupName, g = p.map((N, F) => {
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
    })), P = ku({
      groupName: y,
      members: I,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), R = I.map(
      (N) => Cu({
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
      groupName: y,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: g,
      ...Tt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: ea(
          y,
          g.map((N) => N.displayName),
          W
        )
      } : {},
      messageZh: lo
    };
    Bi(M);
  }, fc = (t) => {
    if (nt(null), e?.refreshTemplateProvisioningStatus) {
      Wt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: W
      }).then((i) => {
        on(i), Fs(i), Co(i.modeUsed);
        const p = i.memberStatuses.filter(
          (y) => y.state === "ready_linked"
        ).length;
        ht(p > 0 ? "success" : "info"), ot(
          i.messageZh ?? `已刷新：当前已就绪 ${p} / ${i.memberStatuses.length}。`
        ), i.linkedBotIds.length > 0 && Ht();
      }).catch((i) => {
        nt(
          i instanceof Error ? i.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Wt(!1);
      });
      return;
    }
    ht("info"), ot(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, gc = (t, i) => {
    const p = async (y) => {
      if (!y.ok) {
        Pt(y.botPromptText || null), We("error"), Ke(y.messageZh);
        return;
      }
      if (y.cardPoppedInOrca === !0) {
        xo(!1), Pt(null), We("success"), Ke(y.messageZh);
        return;
      }
      if (Pt(y.botPromptText), !await Kt(y.botPromptText)) {
        xo(!0), We("warning"), Ke(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (xo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        We("warning"), Ke(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      We("info"), Ke(y.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: i }).then((y) => p(y)).catch((y) => {
        Pt(null), We("error"), Ke(
          y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const y = bu({ name: t, purpose: i }), g = Iu(t);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: y,
        targetHintZh: g,
        messageZh: g
      });
    } catch (y) {
      Pt(null), We("error"), Ke(
        y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, _i = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Me.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Me.map((p) => p.botId)
    }), Zs(
      (p) => p.map((y) => ({ ...y, isDefaultLead: y.botId === t }))
    );
    const i = Se.find((p) => p.botId === t);
    Y(
      `已将「${i?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, an = async (t) => {
    let i = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        i = (await e.continueInOrca({
          projectPath: W ?? A.orcaConnection?.boundProjectPath ?? null,
          ...t
        })).messageZh;
      else if (e?.openOrcaApp) {
        const p = await e.openOrcaApp();
        i = p.ok ? "已打开 Orca 桌面端。" : p.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (p) {
      i = `无法打开 Orca：${p instanceof Error ? p.message : String(p)}`;
    }
    return lr(i), i;
  }, wi = (t, i) => {
    if (!Gs || Bn(t) || i && i.length > 0) return !1;
    const p = [
      ...Se,
      ...Et(De)
    ].flatMap(
      (y) => [y.botId, y.displayName, y.displayName.replace(/\s+/g, ""), y.alias, y.mentionHandle].filter((g) => !!g).map((g) => g.trim().replace(/^@/, "").toLowerCase())
    );
    return Tu(t, p).length === 0;
  }, Ai = G === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Rs = async (t, i) => {
    if (wi(i.content, i.explicitMentions)) {
      ue(Ai);
      return;
    }
    const p = Pe.current, y = () => Pe.current === p && l.isCurrentChatSession(A.id, O.projectChatEpoch);
    if (!y()) return;
    zn(({ [t]: I, ...P }) => P);
    let g;
    try {
      const I = Date.now(), P = A.tracks.flatMap((N) => N.clips), R = i.rotateOnModelChange ?? fr, M = await e?.sendRoomMessage?.({
        ...i,
        sourceCarrier: s,
        requireOrca: !0,
        ...Re && !i.environmentId ? { environmentId: Re } : {},
        ...os && !R && !i.preferredSessionId && Qe ? {
          preferredSessionId: os,
          preferredSessionBotId: Qe
        } : {},
        ...mt && !i.agentId ? { agentId: mt } : {},
        ...Ot && !i.modelId ? { modelId: Ot } : {},
        ...Is && !i.effort ? { effort: Is } : {},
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
          defaultResponderBotId: Gs ? void 0 : De ?? void 0,
          liveProject: A
        }
      });
      if (!y()) return;
      if (R && M?.ok && Xt(!1), M?.dispatchedTargets?.length) {
        const N = Date.now();
        Ks((V) => {
          const pe = { ...V };
          for (const me of M.dispatchedTargets)
            me.botId && me.chatId && (pe[me.botId] = me.chatId);
          return pe;
        }), l.appendCollaborationMessages(M.dispatchedTargets.map((V) => ({
          messageId: `msg_orca_${V.turnTag}`,
          senderType: "bot",
          senderId: V.botId,
          senderName: V.botName,
          content: `已发送给「${V.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [V.botId],
          sourceCarrier: s,
          turnTrace: {
            turnId: V.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: V.chatId,
            startedAtMs: I,
            orcaChatEnvironment: V.environment
          },
          createdAtIso: new Date(I).toISOString()
        })), Se, !1);
        const F = l.getCollaborationRoom().messages, $ = [];
        let Q = !1;
        for (const V of M.dispatchedTargets) {
          const pe = `msg_orca_${V.turnTag}`;
          if (F.some(
            (ae) => ae.messageId === pe && ae.turnTrace?.state === "working"
          ))
            p.set(pe, {
              target: V,
              expiresAt: N + mo,
              maxWallClockAt: N + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), Q = !0;
          else {
            const ae = l.findConvergedCollaborationMessage(pe, V.turnTag);
            ae && $.push(ae);
          }
        }
        Q && (l.setActivePendingMessageIds(new Set(Pe.current.keys())), Vs.current(500));
        for (const V of $)
          if (await ba(l, V, e, cs), !y()) return;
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
      g = { error: I instanceof Error ? I.message : String(I), botIds: i.explicitMentions };
    }
    if (g && y()) {
      const I = g;
      zn((P) => ({ ...P, [t]: I }));
    }
  }, yc = async () => {
    it.current += 1;
    const t = it.current;
    for (const [i] of Pe.current)
      l.updateCollaborationMessageTurnState(i, "interrupted", {
        recordHistory: !1
      });
    if (Pe.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), zs(
      (i) => i ? {
        ...i,
        cancelled: !0,
        queuedTargets: [],
        activeRelays: [],
        stoppedReason: "user_stopped",
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
      } : null
    ), e?.stopTeamCollaboration) {
      const i = await e.stopTeamCollaboration({
        projectId: A.id,
        ...$o?.activeChainId ? { rootUserMessageId: $o.activeChainId } : {}
      }).catch(() => {
      });
      i?.relayStatus && it.current === t && l.isCurrentChatSession(A.id, O.projectChatEpoch) && zs(i.relayStatus);
    }
    Y("已停止团队协作，后续接力已取消。");
  }, Ei = v.useRef(/* @__PURE__ */ new Set()), ji = A.name && A.name.trim() && A.name.trim() !== "未命名工程" ? A.name.trim().toLowerCase().slice(0, 48) : "commercial-video", rs = async (t) => {
    ue(null);
    const i = Bn(t.content);
    if (i === "/handoff-orca") {
      await an();
      return;
    }
    if (wi(t.content)) {
      ue(Ai);
      return;
    }
    const p = `${A.id}:${O.projectChatEpoch}`, y = A.tracks.every((R) => R.clips.length === 0), g = tn.messages.length > 0;
    let I = t.content;
    if (!go(i) && y && !g && !Ei.current.has(p) && (Ei.current.add(p), e?.manageAestheticSim))
      try {
        const R = await e.manageAestheticSim({
          action: "query",
          scopeTag: ji,
          limit: 5
        });
        if (!l.isCurrentChatSession(A.id, O.projectChatEpoch))
          return;
        if (R.ok && R.rules.length > 0) {
          const M = zu(R.rules);
          M && !I.includes("[OVS-Aesthetic-SIM]") && (I = `${M}

${I}`);
        }
      } catch {
      }
    if (!go(i) && Me.length > 0) {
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
    go(i) && Y(P.summaryZh), P.linkedPatchId && ft(P.linkedPatchId);
  }, rn = () => {
    if (!e?.probeOrcaHost) {
      Ut(Rn);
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
  }, Oi = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && rn();
    });
  }, cn = async () => {
    const t = W ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Pe.current.keys()));
      const i = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        i,
        t
      );
      if (p.ok && p.filePath) {
        const y = p.filePath !== be.current, g = y ? ++Z.current : Z.current;
        return y && (X(null), ne(!1)), be.current = p.filePath, Rt(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Lt(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((I) => {
          g !== Z.current || be.current !== p.filePath || l.setGitHubBinding(I);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return t;
  }, vc = async () => {
    ts(!0), $e(null);
    try {
      const t = await cn();
      if (!t)
        return $e(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const i = t.split(/[/\\]/).pop() ?? t;
      return $e(
        `已保存到独立工程目录（${i}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return $e(fs(t)), null;
    } finally {
      ts(!1);
    }
  }, ln = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const i = ++Z.current;
      Oe(!1), qe(void 0), X(null), ne(!1), $e(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), be.current = t.filePath, Rt(t.filePath), Lt(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Pe.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((p) => {
        i !== Z.current || be.current !== t.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, bc = () => {
    e?.listLocalProjects && (U(!0), e.listLocalProjects().then((t) => Ds(t)).catch(() => {
    }).finally(() => U(!1)));
  }, Ic = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((i) => {
      if (!i) return;
      const p = ++Z.current;
      Oe(!1), qe(void 0), Xe(!1), X(null), ne(!1), $e(null), l.applyExternalProjectDocument(i.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: i.filePath, liveSyncPhase: "watching" }), be.current = i.filePath, Rt(i.filePath), Lt(`已打开：${i.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Pe.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(i.filePath).then((y) => {
        p !== Z.current || be.current !== i.filePath || l.setGitHubBinding(y);
      }).catch(() => {
      });
    });
  }, Ni = () => {
    e?.newProject && e.newProject().then((t) => {
      Z.current += 1, Oe(!1), qe(void 0), rt({ scopeKey: Ie.current, urls: {} }), Xe(!1), Y(null), ue(null), X(null), ne(!1), $e(null), be.current = t.orcaConnection?.boundProjectPath ?? null, Rt(t.orcaConnection?.boundProjectPath ?? null), Lt("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      Lt(t instanceof Error ? t.message : String(t));
    });
  }, Sc = () => {
    !e?.importProjectAsTimelineDialog || st || (ut(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Oe(!1), qe(void 0), l.importProjectAsTimeline(t.project) && Y(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      ue(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      ut(!1);
    }));
  }, $i = () => {
    const t = l.getSnapshot().project, i = Es(t), p = Ct(t);
    return i.find((y) => y.id === p)?.name ?? "主时间轴";
  }, cs = async () => {
    if (!we || !e?.createGitCheckpoint) return;
    const t = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const i = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(i, t, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${$i()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), je && xs();
      } catch {
      }
  }, xs = (t) => {
    const i = ++Z.current, p = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, y = p && !e?.isAutomaticLiveProjectPath?.(p) ? p : null, g = () => {
      const I = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return i === Z.current && I === y;
    };
    if (y && e?.inspectGitHubBinding && e.inspectGitHubBinding(
      y,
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
    y && e?.listGitVersionHistory ? (ne(!0), e.listGitVersionHistory({ projectFilePath: y, limit: 20 }).then((I) => {
      g() && X(I);
    }).catch(() => {
    }).finally(() => {
      i === Z.current && ne(!1);
    })) : ne(!1);
  }, kc = (t) => {
    const i = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = i && !e?.isAutomaticLiveProjectPath?.(i) ? i : null;
    !p || !e?.rollbackGitVersion || (ts(!0), $e(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: t }).then((y) => {
      y.ok && y.restoredProject ? (Oe(!1), qe(void 0), l.applyExternalProjectDocument(y.restoredProject), y.binding && l.setGitHubBinding(y.binding), $e(y.message), xs()) : (y.binding && l.setGitHubBinding(y.binding), $e(fs(y.message, y.code)));
    }).catch((y) => {
      $e(fs(y));
    }).finally(() => {
      ts(!1);
    }));
  }, dn = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Pe.current.keys()));
    const i = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(i, W, t).then((p) => {
      if (p.ok && p.filePath) {
        const y = be.current ?? W, g = p.filePath !== y;
        g && (Z.current += 1, be.current = p.filePath, X(null), ne(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), Rt(p.filePath), Lt(`已保存：${p.filePath.split(/[/\\]/).pop()}`), g && xs();
      }
    });
  }, Cc = (t) => {
    gi(!0), ue(null), l.runFourBotDemoPipeline({ templateId: t }).then((i) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), y = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Ye["director-bot"].displayNameZh,
        content: i.messageZh,
        mentions: [],
        routedToBotIds: [...i.activeBotRoles],
        sourceCarrier: s,
        ...i.patchIds[0] ? { linkedProposalId: i.patchIds[0] } : {},
        createdAtIso: p
      };
      l.appendCollaborationMessages([y], Se), Y(
        `${i.messageZh}（耗时 ${(i.elapsedMs / 1e3).toFixed(2)}s）`
      ), i.patchIds[0] && ft(i.patchIds[0]);
    }).finally(() => {
      gi(!1);
    });
  }, Pc = (t, i) => {
    ts(!0), $e(null), fh({
      action: t,
      options: i,
      store: l,
      hostAdapter: e,
      boundProjectPath: W,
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
  }, Di = (t) => {
    ue(null), cs().then(() => {
      const i = l.acceptBotPatch(t);
      if (!i.ok) {
        ue(i.error ?? "采纳提案失败");
        return;
      }
      $t === t && ft(null), Y("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, Bs = async (t, i, p) => {
    if (!pt.current.has(t.decisionId)) {
      if (ue(null), t.providerBudgetRequest) {
        const y = t.providerBudgetRequest;
        if (i.actionType === "cancel") {
          const g = e?.rejectUniversalProviderBudget;
          pt.current.add(t.decisionId), Ls(new Set(pt.current));
          try {
            g && await Promise.resolve(g({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            pt.current.delete(t.decisionId), Ls(new Set(pt.current)), l.removePendingNeedsMeCard(t.decisionId), Y(
              G === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (i.actionType === "approve_plan" || i.actionType === "raise_cap") {
          const g = i.payload?.maxBudgetCeilingUsd, I = typeof g == "number" && Number.isFinite(g) && g > 0 ? g : y.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ue(
              G === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          pt.current.add(t.decisionId), Ls(new Set(pt.current));
          try {
            const P = await e.approveUniversalProviderBudget({
              projectId: y.projectId,
              providerId: y.providerId,
              modelId: y.modelId,
              inputSha256: y.inputSha256,
              maxBudgetCeilingUsd: I,
              decisionId: t.decisionId
            });
            if (!P.ok) {
              ue(P.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), Y(
              G === "zh-CN" ? `已授权 ${y.modelId} 单次上限 $${P.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${y.modelId} up to $${P.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const R = Me.find((N) => N.botId === De) ?? Me[0], M = Gs && R ? `@${R.displayName} ` : "";
            rs({
              content: `${M}已批准 ${y.modelId} 单次预算上限 $${P.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${P.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (P) {
            ue(
              P instanceof Error ? P.message : G === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            pt.current.delete(t.decisionId), Ls(new Set(pt.current));
          }
          return;
        }
        return;
      }
      if (i.actionType === "apply_conflict_candidate" && t.conflictId) {
        const y = typeof i.payload?.candidateId == "string" ? i.payload.candidateId : void 0, g = l.resolveConflict({
          conflictId: t.conflictId,
          executionMode: "manual_apply",
          expectedRevision: l.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: y
        });
        g.ok ? (Dt(null), Y(
          `已采纳冲突方案（${g.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ue(g.messageZh);
        return;
      }
      if (i.actionType === "approve_plan" || i.actionType === "downgrade_local" || i.actionType === "raise_cap" || i.actionType === "cancel") {
        const y = typeof i.payload?.timelineProposalId == "string" ? i.payload.timelineProposalId : null;
        if (y) {
          if (i.actionType === "cancel")
            l.rejectTimelineEditProposal(y), Y("已取消本次时间线提案，原镜头保持不变。");
          else if (i.actionType === "approve_plan") {
            await cs();
            const I = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            I.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ue(I.messageZh);
          } else {
            await cs();
            const I = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            I.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ue(I.messageZh);
          }
          return;
        }
        const g = l.getSnapshot().activeExecutionPlan;
        if (g && (!t.planId || g.planId === t.planId)) {
          const I = typeof i.payload?.runCostCapUsd == "number" ? i.payload.runCostCapUsd : void 0, P = l.approveExecutionPlan({
            plan: g,
            action: i.actionType,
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
          Jr();
          return;
        }
        if (i.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), Y("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), Y("已按你的选择处理待决策项。");
      }
    }
  }, Ui = (t, i) => {
    const p = i.trim();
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
    const y = t.options.find((g) => g.recommended) ?? t.options[0];
    y && (Bs(t, y), Y(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, Li = (t) => {
    const i = l.rollbackConflictResolution({
      auditId: t,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!i.ok) {
      ue(i.messageZh);
      return;
    }
    ue(null), Y(
      `已一键撤销合并（耗时 ${i.elapsedMs}ms），原有时间线与 ${i.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Tc = async (t, i) => {
    let p = i?.overlayAssets;
    if (t === "local-render" && !p && e?.captureOverlayAssets) {
      const g = l.getSnapshot().project, I = l.exportProvider.createDefaultLocalRenderSpec(g, i?.localRender);
      p = await e.captureOverlayAssets(g, I, {
        outputDir: i?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    l.planExport(t, { ...i, overlayAssets: p });
    const y = l.getSnapshot().lastExportPreview;
    if (e && y) {
      const g = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: t === "local-render" ? `${y.fileName}.txt` : y.fileName,
        mimeType: y.mimeType,
        ...g ? { bytes: g.encode(y.content) } : {}
      });
    }
  }, Kt = async (t) => {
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
      const i = document.createElement("textarea");
      i.value = t, i.setAttribute("readonly", ""), i.style.position = "fixed", i.style.top = "-9999px", i.style.left = "-9999px", i.style.opacity = "0", document.body.appendChild(i);
      try {
        if (i.focus(), i.select(), i.setSelectionRange(0, t.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        i.parentNode && i.parentNode.removeChild(i);
      }
    }
    return !1;
  }, Mc = v.useCallback((t) => l.renameProject(t), [l]), Rc = v.useCallback(() => {
    Ve(!1), Zt(!1), Ce(!1), Ee((t) => !t);
  }, []), xc = v.useCallback(() => {
    Ve(!1), Zt(!1), Ce(!1), _e((t) => !t);
  }, []), Bc = J(() => {
    Ee(!1), _e(!1), Ve(!1), Zt(!1), Ce((t) => {
      const i = !t;
      return i && bc(), i;
    });
  }), Fi = v.useCallback(() => Xe((t) => !t), []), _c = v.useCallback(() => {
    Ve(!1), Ce(!1), Zt((t) => !t);
  }, []), wc = v.useCallback(() => {
    li("otio"), Uo(!0);
  }, []), Ac = v.useCallback(
    () => he((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Ec = v.useCallback(() => {
    Ee(!1), _e(!1), Zt(!1), Ce(!1), Ve((t) => !t);
  }, []), jc = v.useCallback((t) => l.canUndoChatActions(t), [l]), Oc = v.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), Nc = J((t) => {
    cs().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), $c = J((t, i, p) => {
    l.confirmChatMedia(
      t,
      i,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Dc = J((t, i) => {
    l.confirmAllChatMedia(
      t,
      i,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Uc = v.useCallback((t) => {
    pr(t), Qt(null), Jt(null);
  }, []), Lc = J((t) => {
    jo(t), Qt(null), Jt(null), os && Xt(!0);
  }), Fc = J((t, i) => {
    Qt(t), i && Jt(i), os && Xt(!0);
  }), Hc = J((t) => {
    Jt(t), os && Xt(!0);
  }), io = v.useRef(0), Hi = J((t) => {
    if (!t || !e?.listMemberSessions) return;
    const i = ++io.current;
    Qn(!0), e.listMemberSessions({ environmentId: Re, memberId: t }).then((p) => {
      Oo((y) => ({ ...y, [t]: p })), io.current === i && Ss(p);
    }).catch(() => {
      io.current === i && Ss([]);
    }).finally(() => {
      io.current === i && Qn(!1);
    });
  }), Kc = J((t) => {
    qn(t);
    const i = Wn[t];
    Ss(i ?? []);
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
  ), zc = J(() => {
    const t = Qe ?? De ?? Me[0]?.botId;
    t && (qn(t), Hi(t));
  }), Vc = J((t) => {
    Qe && Ks((i) => ({
      ...i,
      [Qe]: t
    })), Xt(!1);
  }), Zc = J(() => {
    const t = Qe;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Re,
      memberId: t,
      ...mt ? { agentId: mt } : {},
      ...Ot ? { modelId: Ot } : {},
      ...Is ? { effort: Is } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((i) => {
      i.ok ? (Ks((p) => ({
        ...p,
        [t]: i.session.sessionId
      })), Ss((p) => [i.session, ...p]), Oo((p) => ({
        ...p,
        [t]: [i.session, ...p[t] ?? []]
      })), Xt(!1), Y(`已为成员开启新对话：${i.session.title}`)) : ue(i.error);
    });
  }), Wc = J((t, i) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Re,
      sessionId: t,
      title: i
    }).then((p) => {
      p.ok && (Ss(
        (y) => y.map((g) => g.sessionId === t ? { ...g, title: p.title } : g)
      ), Qe && Oo((y) => ({
        ...y,
        [Qe]: (y[Qe] ?? []).map(
          (g) => g.sessionId === t ? { ...g, title: p.title } : g
        )
      })));
    });
  }), qc = v.useCallback((t) => Ir(t), []), Qc = J((t) => {
    rs({ ...t, deliveryMode: "steer_now" });
  }), Jc = J(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const i = await e.resolveRuntimeApproval(t);
    return Y(i.messageZh), i;
  }), Xc = J((t, i) => {
    const p = _o[t.messageId], y = p && "error" in p ? p.botIds : void 0;
    if (i.kind === "cold_launch")
      Ks((g) => {
        const I = { ...g };
        for (const P of y ?? (sn ? [sn] : []))
          delete I[P];
        return I;
      }), Rs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y,
        rotateOnModelChange: !0
      });
    else if (i.kind === "switch_fallback_model") {
      const g = Eo.find((P) => P.modelId !== Ot) ?? Eo[0], I = wo.find((P) => P.agentId !== mt) ?? wo[0];
      g && Qt(g.modelId), I && jo(I.agentId), Rs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y,
        agentId: i.agentId ?? I?.agentId,
        modelId: i.modelId ?? g?.modelId,
        rotateOnModelChange: !0
      });
    } else
      Rs(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y
      });
  }), Yc = J((t, i) => {
    Xn(t ?? De ?? null), Jn(i ?? "soul"), No(!0);
  }), el = J(_i), tl = v.useCallback(() => Io(!0), []), sl = J(() => nn("import-group")), ol = J(() => nn("create-template")), nl = J(an), il = v.useCallback(
    (t) => !!Pe.current.get(t)?.blocked,
    []
  ), al = J((t) => {
    const i = Pe.current.get(t);
    if (!i?.blocked) return;
    i.blocked = !1, i.failures = 0;
    const p = Date.now();
    i.expiresAt = p + mo, i.maxWallClockAt = Math.max(i.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: i.interimText ?? `正在重新获取「${i.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Vs.current(0);
  }), rl = J((t) => {
    const i = _o[t.messageId];
    i && "error" in i && Rs(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: i.botIds
    });
  }), cl = J(rs), ll = v.useCallback((t) => {
    const i = Pe.current.delete(t);
    l.setActivePendingMessageIds(new Set(Pe.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), Y(
      i ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), dl = v.useCallback((t) => {
    Tr((i) => [...i, t]), Y(`已加入追问队列：${t}`);
  }, []), ul = J(Cc), pl = J((t) => {
    rs({ content: t });
  }), hl = J(
    async ({ videoPath: t, contactSheetPngPath: i }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...i ? { outputPngPath: i } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), ml = J(
    async (t) => {
      let i;
      return e?.manageAestheticSim && (i = await e.manageAestheticSim({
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
      }), !i.ok) || await rs({
        content: `[品味纠偏] ${t.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), i;
    }
  ), fl = v.useCallback(() => {
    li("local-render"), Uo(!0);
  }, []), gl = J(
    (t) => {
      const i = t.timecode ?? t.timecodeRange;
      rs({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${i}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), yl = J(Di), vl = v.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), bl = J((t) => {
    l.rejectBotPatch(t), $t === t && ft(null);
  }), Il = J((t) => {
    Dt(null), at && $t === t ? Xe(!1) : (ft(t), Xe(!0));
  }), Sl = v.useCallback((t, i) => {
    l.promoteTake(t, i);
  }, [l]), kl = J((t) => {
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
  }), Cl = J((t, i) => {
    const p = A.budgetGuard?.cycleCostCapUsd ?? 20, y = Math.max(p, i);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: i,
      cycleCostCapUsd: y
    }), Y(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${i.toFixed(2)} / 周期上限 $${y.toFixed(2)}。`
    );
  }), Pl = v.useCallback(() => {
    ue(null);
    const t = l.runDemoCostApprovalScenario();
    Y(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), Tl = v.useCallback(() => {
    ue(null);
    const t = l.runDemoMultiBotConflictScenario();
    Y(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), Ml = v.useCallback(() => {
    ue(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && Y(t.messageZh);
    });
  }, [l]), Rl = J(Bs), xl = J(Ui), Bl = J((t, i) => {
    at && ks?.candidateId === t ? (Xe(!1), Dt(null)) : (ft(null), Dt({ candidateId: t, patch: i }), Xe(!0));
  }), _l = v.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), wl = J(Li), Al = v.useCallback(() => Ws(!0), []), El = J(() => {
    yc();
  }), jl = v.useCallback(() => {
    ue(null);
    const t = l.previewShotModelRouting(!0);
    jr(t);
    const i = t.filter(
      (y) => y.chosenChannel === "local_motion_graphic_ae"
    ).length, p = t.reduce(
      (y, g) => y + g.estimatedCostUsd,
      0
    );
    Y(
      `智能选模完成：${i} 个镜头使用本地动效 $0.00，${t.length - i} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${t.some((y) => y.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), Ol = J((t) => {
    Xo(t);
  }), Ki = J(ln), Nl = v.useCallback(() => {
    E.restoreExpandedZone(), Ae(!0), D((t) => t + 1);
  }, [E.restoreExpandedZone]), $l = v.useCallback(() => Oe((t) => !t), []), Gi = v.useCallback(() => l.undo(), [l]), zi = v.useCallback(() => l.redo(), [l]), Dl = v.useCallback(() => {
    Nr((t) => {
      const i = !t;
      return i && l.flushBotChoreography(), i;
    });
  }, [l]), Ul = v.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), Ll = J(() => {
    Xo();
  }), Fl = v.useCallback((t) => l.selectClip(t), [l]), Hl = v.useCallback((t) => l.scrubPlayhead(t), [l]), Kl = v.useCallback((t) => l.splitClipAtPlayhead(t), [l]), Gl = v.useCallback((t, i) => l.splitClipAtFrame(t, i), [l]), zl = v.useCallback(
    (t, i, p) => l.moveClip(t, i, p),
    [l]
  ), Vl = v.useCallback(
    (t, i, p) => l.trimClip(t, i, p),
    [l]
  ), Zl = v.useCallback((t) => l.rippleDeleteClip(t), [l]), Wl = v.useCallback((t) => l.closeTrackGaps(t), [l]), ql = v.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), Ql = v.useCallback(async () => {
    if (He) return;
    const t = l.getSnapshot().project, i = t.tracks.flatMap((p) => p.clips).find((p) => p.id === t.selectedClipId) ?? t.tracks.filter((p) => p.kind === "audio" || p.kind === "video").flatMap((p) => p.clips).find((p) => p.enabled && p.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(p.mediaRef.uri));
    if (i) {
      if (!e?.cutDeadAir) {
        for (const p of t.tracks)
          (p.kind === "audio" || p.kind === "video") && l.closeTrackGaps(p.id);
        Y("已闭合时间轴空隙（1.0x 原速）。");
        return;
      }
      jt(!0);
      try {
        const p = await e.cutDeadAir({
          projectPath: W,
          timelineId: t.activeTimelineId,
          clipId: i.id,
          attachWordCaptions: !1
        });
        p.ok && p.updatedProject && l.applyWave4Project(p.updatedProject, "去气口/字幕剪辑"), Y(
          p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成 1.0x 去气口剪辑。" : "去气口剪辑未执行。")
        );
      } finally {
        jt(!1);
      }
    }
  }, [W, He, e, l]), Jl = v.useCallback(() => {
    Fo(null), ti(!0);
  }, []), Xl = v.useCallback(() => {
    si(!1);
  }, []), Yl = v.useCallback(() => {
    oi(!0);
  }, []), ed = v.useCallback(() => {
    oi(!1);
  }, []), Vi = v.useCallback(() => {
    _r((t) => !t);
  }, []), td = v.useCallback(
    async (t) => {
      if (!Lo) {
        if (!e?.surgicalEditShot) {
          Fo("当前桌面/离线适配器未绑定本地 FFmpeg IPC，请在桌面端运行局部改片。");
          return;
        }
        ai(!0);
        try {
          const i = l.getSnapshot().project, p = await e.surgicalEditShot({
            projectPath: W,
            timelineId: i.activeTimelineId,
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
          const y = p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成局部改片。" : "局部改片未执行。");
          Fo(y), Y(y);
        } finally {
          ai(!1);
        }
      }
    },
    [Lo, W, e, l]
  ), sd = v.useCallback(async () => {
    if (Ho) return;
    const t = l.getSnapshot().project;
    if (!e?.reframeTimeline) {
      l.createTimeline({ name: `${t.name} · 9:16`, settings: { width: 1080, height: 1920 }, switchTo: !1 }), l.createTimeline({ name: `${t.name} · 1:1`, settings: { width: 1080, height: 1080 }, switchTo: !1 }), Y("已无损创建 9:16 / 1:1 多画幅时间轴。");
      return;
    }
    ri(!0);
    try {
      const i = await e.reframeTimeline({
        projectPath: W,
        sourceTimelineId: t.activeTimelineId,
        targetAspectRatios: ["9:16", "1:1"],
        trackingMode: "subject_center",
        renderReframedMedia: !1
      });
      i.ok && i.updatedProject && l.applyWave4Project(i.updatedProject, "多画幅时间轴重构"), Y(
        i.summaryZh ?? i.messageZh ?? (i.ok ? "已完成 9:16 / 1:1 多画幅重构。" : "多画幅重构未执行。")
      );
    } finally {
      ri(!1);
    }
  }, [W, e, Ho, l]), od = v.useCallback(async () => {
    if (Ko) return;
    const t = l.getSnapshot().project;
    if (!e?.scoreTimelineSfx) {
      Y("当前适配器未绑定本地 FFmpeg SFX 合成。");
      return;
    }
    ci(!0);
    try {
      const i = await e.scoreTimelineSfx({
        projectPath: W,
        timelineId: t.activeTimelineId,
        includeTransitions: !0,
        includeHardCuts: !0,
        includeMotionPeaks: !0,
        generateBgmBed: !1,
        duckingDb: -8,
        style: "cinematic_obsidian"
      });
      i.ok && i.updatedProject && (l.applyWave4Project(i.updatedProject, "帧对齐卡点配效"), ls.current(!0)), Y(
        i.summaryZh ?? i.messageZh ?? (i.ok ? "已完成帧对齐卡点配效。" : "卡点配效未执行。")
      );
    } finally {
      ci(!1);
    }
  }, [W, e, Ko, l]), nd = v.useCallback(
    (t, i, p, y) => {
      l.updateClipInspectParam(t, i, p), e?.patchMotionElement && y && e.patchMotionElement({
        projectPath: W,
        sourceFilePath: y,
        clipId: t,
        targetId: i,
        operation: "set-const",
        payload: { value: p }
      });
    },
    [W, e, l]
  ), id = v.useCallback((t) => l.toggleTrackSolo(t), [l]), ad = v.useCallback((t) => l.toggleTrackMute(t), [l]), rd = v.useCallback((t) => l.toggleTrackLock(t), [l]), cd = v.useCallback(() => {
    l.addVideoTrack();
  }, [l]), ld = v.useCallback(() => {
    l.addAudioTrack();
  }, [l]), dd = v.useCallback(
    (t, i) => {
      l.insertMediaClip(t, i);
    },
    [l]
  ), ud = v.useCallback(
    (t, i, p) => {
      l.upsertSubtitleCue(t, i, p);
    },
    [l]
  ), pd = v.useCallback(() => l.beginHumanTimelineTransaction(), [l]), hd = v.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), md = v.useMemo(() => {
    const t = (A.assetReferences ?? []).map((y) => `${y.id}:${y.name}:${y.referenceUris.join(",")}`).join("|"), i = Es(A), p = i.map((y) => {
      const I = (y.id === (A.activeTimelineId ?? i[0]?.id) ? A.tracks : y.tracks).map((P) => `${P.id}:${P.clips.map((R) => `${R.id}@${R.mediaRef.uri}`).join(",")}`).join(";");
      return `${y.id}:${y.name}:${I}`;
    }).join("||");
    return `${A.revision}\0${t}\0${p}`;
  }, [A.revision, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId]), fd = v.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const i of A.assetReferences ?? [])
      for (const p of i.referenceUris)
        t.add(p);
    return t;
  }, [A.assetReferences]), un = v.useCallback((t = !0) => {
    if (!e?.listProjectResources) return;
    const i = Ie.current, p = l.getSnapshot().project.id, y = ++Zo.current;
    Js((g) => {
      const I = g.scopeKey === i, P = I ? g.items : Fe, R = I ? g.truncated : !1, M = t || g.loading || !I || g.items.length === 0;
      return I && g.items === P && g.truncated === R && g.loading === M && g.error === null ? g : {
        scopeKey: i,
        items: P,
        truncated: R,
        loading: M,
        error: null
      };
    }), e.listProjectResources({ projectId: p }).then((g) => {
      y !== Zo.current || Ie.current !== i || l.getSnapshot().project.id !== p || g.projectId !== p || Js((I) => {
        const P = I.scopeKey === i ? I.items : Fe, R = mh(P, g.items);
        return I.scopeKey === i && I.items === R && I.truncated === g.truncated && I.loading === !1 && I.error === null ? I : {
          scopeKey: i,
          items: R,
          truncated: g.truncated,
          loading: !1,
          error: null
        };
      });
    }).catch((g) => {
      y !== Zo.current || Ie.current !== i || Js((I) => ({
        scopeKey: i,
        items: I.scopeKey === i ? I.items : Fe,
        truncated: !1,
        loading: !1,
        error: g instanceof Error ? g.message : String(g)
      }));
    });
  }, [e, l]), Bt = v.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (Mt.current && (clearTimeout(Mt.current), Mt.current = null), t) {
          un(!0);
          return;
        }
        Mt.current = setTimeout(() => {
          Mt.current = null, un(!1);
        }, 120);
      }
    },
    [e, un]
  ), ls = v.useRef(Bt);
  ls.current = Bt, v.useEffect(() => () => {
    Mt.current && (clearTimeout(Mt.current), Mt.current = null);
  }, []);
  const Zi = v.useRef(null);
  v.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = Zi.current !== Te;
    if (Zi.current = Te, t) {
      Js(
        (i) => i.scopeKey === Te ? i : {
          scopeKey: Te,
          items: Fe,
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
    Te,
    md,
    Bt
  ]);
  const gd = v.useMemo(() => {
    if (e?.listProjectResources) return Fe;
    const t = /* @__PURE__ */ new Map(), i = Es(A), p = A.activeTimelineId ?? i[0]?.id, y = (g) => {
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
        playbackUrl: y(I),
        modifiedAtMs: Date.parse(A.updatedAt) || 0,
        usedInTimelineIds: [],
        usedInTimelineNames: []
      });
    }
    for (const g of i) {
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
            playbackUrl: y(M),
            modifiedAtMs: Date.parse(A.updatedAt) || 0,
            usedInTimelineIds: [g.id],
            usedInTimelineNames: [g.name]
          });
        }
    }
    return [...t.values()];
  }, [e, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId, A.updatedAt, Ps]), yd = e?.listProjectResources ? Cs.scopeKey === Te ? Cs.items : Fe : gd, vd = v.useCallback(
    () => Vo((t) => !t),
    []
  ), bd = v.useCallback(
    () => Vo(!1),
    []
  ), Id = v.useCallback(() => {
    Bt(!0);
  }, [Bt]), Sd = J(() => {
    Xo().then(() => {
      Bt(!0);
    });
  }), kd = v.useCallback(
    (t) => {
      const i = t.mediaKind === "audio" ? "audio" : t.mediaKind === "image" ? "image" : "video", p = t.filePath || t.uri;
      if (!p) return !1;
      const y = t.mimeType ?? (i === "audio" ? "audio/wav" : i === "image" ? "image/png" : "video/mp4"), g = t.durationSec && t.durationSec > 0 ? t.durationSec : i === "image" ? 5 : 4, I = i !== "audio" && (t.sourceTag === "blender" || t.sourceTag === "hyperframes" || t.category === "3d_motion"), P = i === "audio" && t.sourceTag === "voiceover";
      try {
        if (!l.importMediaFiles([
          {
            filePath: p,
            name: t.name,
            mimeType: y,
            kind: i,
            durationSeconds: g,
            width: t.width,
            height: t.height,
            hasAudio: i !== "image",
            playbackUrl: t.playbackUrl ?? ""
          }
        ])) return !1;
        const M = l.getSnapshot().project, N = M.selectedClipId;
        if (N && (I || P)) {
          const F = M.settings.fps, $ = P ? "audio" : "video", V = M.tracks.filter(
            (me) => me.kind === $
          )[1] ?? (P ? l.addAudioTrack() : l.addVideoTrack()), pe = V.clips.reduce(
            (me, ae) => Math.max(
              me,
              ae.timelineStart.value + ae.sourceRange.duration.value
            ),
            0
          );
          l.moveClip(
            N,
            V.id,
            ce(pe, F)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && Xs([[p, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, Xs]
  ), Cd = v.useCallback(
    (t) => {
      const i = l.getSnapshot().project, p = t.uri || t.filePath;
      if ((i.assetReferences ?? []).find(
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
  ), Pd = v.useCallback(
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
      "data-locale": G,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(E.isResizing),
      "data-expanded-zone": E.expandedZone,
      "data-pro-inspector-open": String(re),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ fe.jsx(
          _p,
          {
            projectName: A.name,
            locale: G,
            carrierMode: s,
            linkedGroupLabel: Hn ?? (Me.length > 0 ? `Orca 协作群 · ${Me.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: oc?.displayName ?? null,
            splitCompareOpen: at,
            pluginProposalsOpen: Us,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: Ne,
            activeBotCount: sc,
            pendingProposalCount: Ts.length,
            pendingNeedsMeCount: Ft.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: te,
            githubPopoverOpen: je,
            systemPopoverOpen: et,
            projectMenuOpen: Ze,
            onRenameProject: Mc,
            onToggleProjectMenu: Bc,
            onToggleOrcaPopover: Rc,
            onToggleGitHubPopover: xc,
            onToggleSplitCompare: Fi,
            onTogglePluginProposals: _c,
            onOpenExportModal: wc,
            onToggleLocale: Ac,
            onToggleSystemPopover: Ec
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ fe.jsx(
          _u,
          {
            open: Us,
            locale: G,
            pendingPatches: Ts,
            pendingNeedsMeCards: Ft,
            activeExecutionPlan: O.activeExecutionPlan,
            conflictSessions: ki,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: Ci,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: at ? en?.patchId ?? null : null,
            activeCompareCandidateId: at ? ks?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Fn,
            onClose: () => Zt(!1),
            onAcceptPatch: Di,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), $t === t && ft(null);
            },
            onToggleComparePatch: (t) => {
              Dt(null), at && $t === t ? Xe(!1) : (ft(t), Xe(!0));
            },
            onSelectNeedsMeOption: Bs,
            onFreeformNeedsMeReply: Ui,
            onToggleSplitCompareCandidate: (t, i) => {
              at && ks?.candidateId === t ? (Xe(!1), Dt(null)) : (ft(null), Dt({ candidateId: t, patch: i }), Xe(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Li
          }
        ),
        /* @__PURE__ */ fe.jsx(
          wu,
          {
            open: te,
            locale: G,
            projectName: A.name,
            orcaHostProbe: Ne,
            orcaConnection: A.orcaConnection,
            orcaGroupTitle: Kn,
            discoveredBots: Se,
            boundProjectPath: W,
            probing: yi,
            onClose: () => Ee(!1),
            onRecheckHost: rn,
            onOpenOrcaApp: an,
            onImportTeam: () => {
              Ee(!1), nn("import-group");
            },
            onBindAndWatchProject: cn,
            onCopyText: Kt
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Au,
          {
            open: Ze,
            locale: G,
            boundProjectPath: W,
            projects: ys,
            loading: T,
            statusMessage: vi,
            onClose: () => Ce(!1),
            onOpenNativeDialog: e?.openProjectFile ? ln : void 0,
            onNewProject: e?.newProject ? Ni : void 0,
            onSaveProject: e?.saveProjectFile ? () => dn() : void 0,
            onOpenKnownProject: Ic
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Eu,
          {
            open: je,
            locale: G,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(W) ? null : W,
            projectId: A.id,
            projectName: A.name,
            activeTimelineName: $i(),
            accountContext: z,
            accountLoading: se,
            versionHistory: ye,
            historyLoading: de,
            autoCheckpointEnabled: we,
            busy: Zr,
            statusMessage: Wr,
            onClose: () => _e(!1),
            onBindProject: e?.bindAndWatchProjectFile ? vc : void 0,
            onRefreshContext: xs,
            onCopyText: Kt,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: tt,
            onRollbackVersion: kc,
            onRunAction: Pc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          ju,
          {
            open: et,
            locale: G,
            revision: A.revision,
            invariantsValid: O.invariants.valid,
            boundProjectPath: W,
            diagnostics: zr,
            statusNote: vi,
            onClose: () => Ve(!1),
            onOpenProjectFile: e?.openProjectFile ? ln : void 0,
            onNewProject: e?.newProject ? Ni : void 0,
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
                wp,
                {
                  canUndoChatActions: jc,
                  onUndoChatActions: Oc,
                  onAdoptChatActions: Nc,
                  onConfirmChatMedia: $c,
                  onConfirmAllChatMedia: Dc,
                  teamLiveStatus: O.teamLiveStatus,
                  locale: G,
                  demoBusy: Hr,
                  demoStatusMessage: Kr,
                  pendingPatches: Ts,
                  takeProposals: Yr,
                  activeComparePatchId: at ? en?.patchId ?? null : null,
                  activeCompareCandidateId: at ? ks?.candidateId ?? null : null,
                  guardrailMessage: Gr,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger ?? Fe,
                  vaultRecords: Ur,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Qo : void 0,
                  activeExecutionPlan: O.activeExecutionPlan,
                  pendingNeedsMeCards: Ft,
                  conflictSessions: ki,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: Ci,
                  rolledBackAuditIds: Xr,
                  roomTitle: Hn,
                  orcaGroupTitle: Kn,
                  roomMode: Me.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ne?.runtimeReachable,
                  discoveredBots: Se,
                  defaultResponderBotId: De,
                  roomMessages: tn.messages,
                  harnessManifest: uc,
                  continueInOrcaNote: cr,
                  orcaDispatchFeedback: _o,
                  projectName: A.name,
                  environments: dr,
                  activeEnvironmentId: Re,
                  onSelectEnvironment: Uc,
                  installedEngines: wo,
                  loadingEngines: hr,
                  engineModels: Eo,
                  loadingModels: mr,
                  selectedAgentId: mt,
                  selectedModelId: Ot,
                  selectedEffort: Is,
                  onSelectEngine: Lc,
                  onSelectModel: Fc,
                  onSelectEffort: Hc,
                  memberSessions: gr,
                  memberSessionsByBot: Wn,
                  inspectedSessionBotId: Qe,
                  activeSessionId: os,
                  loadingSessions: br,
                  onOpenSessionsPopover: zc,
                  onSelectSessionMember: Kc,
                  onLoadMemberSessions: Hi,
                  onReadMemberSessionHistory: e?.readMemberSessionHistory ? Gc : void 0,
                  onSelectSession: Vc,
                  onCreateNewSession: Zc,
                  onRenameSession: Wc,
                  mentionOnlyMode: Gs,
                  onToggleMentionOnlyMode: qc,
                  onSteerNowMessage: Qc,
                  onResolveRuntimeApproval: Jc,
                  onRecoverFailedMessage: Xc,
                  onOpenRoleSoulEditor: Yc,
                  queuedFollowUps: Pr,
                  nativeFollowUp: Me.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: el,
                  onOpenManageBotsDrawer: tl,
                  onOpenImportOrcaGroupWizard: sl,
                  onOpenCreateTeamTemplateWizard: ol,
                  onContinueInOrca: nl,
                  canRetryOrcaReply: il,
                  onRetryOrcaReply: al,
                  onRetryOrcaDispatch: rl,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: cl,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Fn,
                  onUpsertNeedsMeCard: Ya,
                  onDismissNeedsMeCard: er,
                  onInterruptTurn: ll,
                  onQueueFollowUp: dl,
                  onRunFourBotDemo: ul,
                  onSendInstruction: pl,
                  defaultAestheticScopeTag: ji,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? hl : void 0,
                  onSubmitTasteCorrection: ml,
                  onDirectExportFromAesthetic: fl,
                  onLocalizedClipRedo: gl,
                  onAcceptPatch: yl,
                  onRetryPatch: vl,
                  onRejectPatch: bl,
                  onToggleComparePatch: Il,
                  onPromoteTakeProposal: Sl,
                  onChangePermissionMode: kl,
                  onUpdateBudgetCap: Cl,
                  onTriggerDemoCostApproval: Pl,
                  onTriggerDemoConflict: Tl,
                  onTriggerDemoBudgetCap: Ml,
                  onSelectNeedsMeOption: Rl,
                  onFreeformNeedsMeReply: xl,
                  onToggleSplitCompareCandidate: Bl,
                  onToggleAutoApprovePolicy: _l,
                  onRollbackConflictAudit: wl,
                  shotRoutingPreview: Er,
                  onOpenModelSettings: Al,
                  virtualGroupRelayStatus: $o,
                  onStopTeamCollaboration: El,
                  onTriggerShotRoutingPreview: jl,
                  nativeNeedMeSnapshots: oo,
                  nativeNeedMeErrors: nc,
                  onResolveNativeNeedMe: ac,
                  onAuthorizeIntermediateMedia: rc,
                  onAddIntermediateMediaToTimeline: dc,
                  projectFilePath: W,
                  unavailableIntermediateMediaKeys: ic,
                  onResolveIntermediateMedia: e?.resolveChatIntermediateMedia ? cc : void 0,
                  onRefreshBrokenMedia: e?.resolveChatIntermediateMedia ? lc : void 0
                }
              ),
              L.embedBotChat && E.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                bn,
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
              /* @__PURE__ */ fe.jsx(
                Ap,
                {
                  locale: G,
                  embedBotChat: L.embedBotChat,
                  project: A,
                  activeClip: qr,
                  auditioning: !!Jo,
                  activeGraph: Ii,
                  playbackUrls: Ps,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: Fr,
                  previewProxyStatusByUri: Lr,
                  projectFilePath: W,
                  luts: A.luts,
                  playhead: A.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: qs,
                  canUndo: O.canUndo,
                  canRedo: O.canRedo,
                  cursorsHidden: Nt,
                  splitCompareOpen: at,
                  splitPositionPct: $r,
                  comparePatch: en,
                  isExpanded: E.expandedZone === "preview",
                  onToggleExpand: E.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? Ol : void 0,
                  onOpenProject: e?.openProjectFile ? Ki : void 0,
                  onGenerateFirstShot: Nl,
                  onTogglePlay: $l,
                  onUndo: Gi,
                  onRedo: zi,
                  onToggleCursorsHidden: Dl,
                  onToggleSplitCompare: Fi,
                  onChangeSplitPosition: Dr,
                  onOpenEditingRoom: Jl,
                  viralityReport: ii,
                  viralityOverlayOpen: ni,
                  onToggleViralityOverlay: Vi
                }
              ),
              re && E.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                bn,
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
              /* @__PURE__ */ fe.jsx(
                Ou,
                {
                  generationCard: /* @__PURE__ */ fe.jsx(
                    Ep,
                    {
                      project: A,
                      clip: gt,
                      focusPrompt: xe,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Go,
                      quote: e?.falQuote,
                      run: Qr,
                      adopt: (t) => {
                        const i = l.adoptFalTake(t);
                        return i && Oe(!1), i;
                      },
                      audition: (t, i) => {
                        Oe(!1), qe({ clipId: t, takeId: i }), l.selectClip(t);
                        const p = Os(l.getSnapshot().project);
                        p && l.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => Ws(!0)
                    }
                  ),
                  locale: G,
                  connectedMemberCount: Me.filter((t) => !t.paused).length,
                  open: re,
                  project: A,
                  activeClip: gt,
                  activeGraph: Ii,
                  luts: A.luts,
                  onToggleOpen: () => Ae((t) => !t),
                  onUpdateColorGrade: (t, i, p) => l.updateColorGrade(t, i, p),
                  onUpdateLut3d: (t, i, p, y) => l.updateLut3d(t, i, p, y),
                  onUpdateVisualBible: (t) => l.updateVisualBible(t),
                  onOpenBrandKitModal: () => si(!0),
                  onOpenViralityModal: Yl,
                  onUpdateAudioMix: (t, i, p) => {
                    const y = A.tracks.filter((g) => g.kind === "audio").map((g) => g.id);
                    l.updateAudioMixSpec(t, {
                      ducking: {
                        enabled: i,
                        attenuationDb: p,
                        bgmTrackIds: y
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    l.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (t, i) => {
                    l.renderAeMotionLayer(t, i);
                  },
                  onSetClipTransition: (t, i, p) => {
                    l.setClipTransition(t, i, p);
                  },
                  onApplyCommercialMotion: (t, i, p) => {
                    l.applyCommercialMotionTemplate(t, i, p);
                  },
                  onClearCommercialMotion: (t) => {
                    l.clearCommercialMotionTemplate(t);
                  },
                  onApplyMotion3D: (t, i) => {
                    l.applyMotion3DScene(t, i);
                  },
                  onClearMotion3D: (t) => {
                    l.clearMotion3DScene(t);
                  },
                  onApplyProgrammaticMotion: (t, i, p) => {
                    l.applyProgrammaticMotionTemplate(t, i, p);
                  },
                  onClearProgrammaticMotion: (t) => {
                    l.clearProgrammaticMotionTemplate(t);
                  },
                  manimProbe: ar,
                  onApplyMathExplainer: (t, i) => {
                    l.applyMathExplainerScene(t, i);
                  },
                  onClearMathExplainer: (t) => {
                    l.clearMathExplainerScene(t);
                  },
                  onUpdateSubtitleCue: (t, i, p) => {
                    l.upsertSubtitleCue(t, i, p);
                  },
                  onPatchMotionParam: nd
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
        /* @__PURE__ */ fe.jsx(
          jp,
          {
            onImportMedia: e?.importMediaFiles ? Ll : void 0,
            importingMedia: ui,
            locale: G,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: Ms,
            botActions: ec,
            choreoEnteringTargets: O.choreoEnteringTargets,
            choreoPendingTargetIds: O.choreoPendingTargetIds,
            choreoActiveTargetId: O.choreoActiveTargetId,
            choreoRevealedTargetIds: O.choreoRevealedTargetIds,
            isPlaying: qs,
            isHumanTimelineDragging: O.isHumanTimelineDragging,
            cursorsHidden: Nt,
            onFlushBotChoreography: Ul,
            canUndo: O.canUndo,
            canRedo: O.canRedo,
            lastTimelineError: O.lastTimelineError,
            nowMs: Yo,
            trackDensity: E.trackDensity,
            onChangeTrackDensity: E.setTrackDensity,
            isExpanded: E.expandedZone === "timeline",
            onToggleExpand: E.toggleExpandTimeline,
            onSelectClip: Fl,
            onScrubPlayhead: Hl,
            onSplitAtPlayhead: Kl,
            onSplitClipAtFrame: Gl,
            onMoveClip: zl,
            onTrimClip: Vl,
            onRippleDeleteClip: Zl,
            onCloseTrackGaps: Wl,
            onSnapCutsToBeats: ql,
            onToggleTrackSolo: id,
            onToggleTrackMute: ad,
            onToggleTrackLock: rd,
            onAddVideoTrack: cd,
            onAddAudioTrack: ld,
            onInsertMediaClip: dd,
            onUpsertSubtitleCue: ud,
            onUndo: Gi,
            onRedo: zi,
            onBeginTimelineTransaction: pd,
            onEndTimelineTransaction: hd,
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
            onRenameTimeline: (t, i) => l.renameTimeline(t, i),
            onDeleteTimeline: (t) => {
              Oe(!1), qe(void 0), l.deleteTimeline(t);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? Sc : void 0,
            importingTimelineProject: st,
            onCutDeadAir: Ql,
            cuttingDeadAir: He,
            onMultiAspectReframe: sd,
            reframingTimeline: Ho,
            onScoreTimelineSfx: od,
            scoringTimelineSfx: Ko
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Op,
          {
            presence: Ms,
            containerRef: ee,
            hidden: Nt,
            nowMs: Yo,
            activeTargetId: O.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Nu,
          {
            open: zo,
            scopeKey: Te,
            locale: G,
            items: yd,
            loading: Cs.loading,
            truncated: Cs.truncated,
            errorMessage: Cs.error,
            assetReferenceUris: fd,
            onToggleOpen: vd,
            onClose: bd,
            onRefresh: e?.listProjectResources ? Id : void 0,
            onImportMedia: e?.importMediaFiles ? Sd : void 0,
            onAddToTimeline: kd,
            onSetAsReferenceAsset: Cd,
            onRevealInFinder: e?.revealProjectResource ? Pd : void 0
          }
        ),
        /* @__PURE__ */ fe.jsx(
          $u,
          {
            hostAdapter: e,
            project: A,
            open: Do,
            initialFormat: Or,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => Uo(!1),
            onPlanExport: Tc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Du,
          {
            open: Rr,
            locale: G,
            activeClip: gt,
            playhead: A.playhead,
            applying: Lo,
            statusMessage: Ar,
            onClose: () => ti(!1),
            onApplySurgicalEdit: td
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Uu,
          {
            open: xr,
            locale: G,
            project: A,
            boundProjectPath: W,
            hostAdapter: e,
            onClose: Xl,
            onApplyUpdatedProject: (t, i) => {
              l.applyWave4Project(t, i);
            },
            onRefreshResources: () => {
              ls.current(!0);
            }
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Lu,
          {
            open: Br,
            locale: G,
            project: A,
            boundProjectPath: W,
            hostAdapter: e,
            report: ii,
            overlayOpen: ni,
            onToggleOverlay: Vi,
            onReportUpdated: wr,
            onApplyUpdatedProject: (t, i) => {
              l.applyWave4Project(t, i);
            },
            onClose: ed
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Fu,
          {
            open: Yt,
            locale: G,
            modelPoolConfig: A.modelPoolConfig,
            budgetGuard: A.budgetGuard,
            costLedger: A.costLedger,
            cycleSpentUsd: A.cycleSpentUsd,
            onClose: () => Ws(!1),
            onUpdateModelPool: (t) => {
              const i = l.updateModelPoolConfig(t);
              Y(
                `已更新模型池配置：共勾选 ${i.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (t) => {
              const i = l.updateBudgetGuard(t);
              Y(
                `已保存三档额度上限：单次 $${i.runCostCapUsd.toFixed(2)} / 工程 $${i.projectCostCapUsd.toFixed(2)} / 周期 $${i.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Kt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Qs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Oi : void 0
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Hu,
          {
            open: bo,
            locale: G,
            discoveredBots: Se,
            defaultResponderBotId: De,
            probeDurationMs: Mr,
            refreshing: yi,
            statusMessage: Ga,
            statusTone: za,
            handoffPromptText: Va,
            autoExpandPrompt: nr,
            hostOffline: Ne !== null && (Ne.status === "installed_not_running" || Ne.status === "not_installed"),
            mcpInstallFailedBotIds: Za,
            onClose: () => Io(!1),
            onRefresh: Ht,
            onAuthorizeBot: Mi,
            onEnsureBotVideoStudioMcp: pc,
            onSetDefaultLead: _i,
            onProposeNewBot: gc,
            onCopyPrompt: Kt,
            onOpenRoleSoulEditor: (t, i) => {
              Io(!1), Xn(t ?? De ?? null), Jn(i ?? "soul"), No(!0);
            }
          }
        ),
        L.embedBotChat && /* @__PURE__ */ fe.jsx(
          Ku,
          {
            open: Sr,
            locale: G,
            initialTab: kr,
            bots: Se.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: Cr ?? De,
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
            initialTab: Wa,
            locale: G,
            provisioningMode: Tt,
            existingGroups: Dn,
            discoveredBots: Se,
            loadingGroups: Qa,
            busy: Ja,
            provisioningResult: Po,
            statusMessage: tr,
            statusTone: sr,
            errorMessage: ir,
            autoExpandPrompt: or,
            onClose: () => $n(!1),
            onRefreshGroups: xi,
            onImportGroup: hc,
            onProvisionTemplate: mc,
            onRefreshTemplateStatus: fc,
            onCopyGuidedSetup: Kt,
            onOpenOrcaApp: Oi
          }
        )
      ]
    }
  );
}
const kh = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "40df313b2c9d13acc59dd3f1945e1c963bfa718f",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Mu
});
function Ch(m, e) {
  const s = Bd.createRoot(m);
  return s.render(Qi.createElement(Ia, e)), {
    rerender(o) {
      s.render(Qi.createElement(Ia, o));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  Mh as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Rh as ActiveStudioSessionPointerSchema,
  $m as AestheticScoreBadge,
  Rm as AestheticTasteFeedbackPopover,
  xh as BANNED_TEAM_JARGON_TOKENS,
  Ye as BOT_ROLE_DEFAULTS,
  Bh as BUILTIN_DIRECTOR_SKILL_IDS,
  _h as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Vd as BotActionEventSchema,
  wh as BotDrivenParameterPatchSchema,
  zd as BotPresenceStateSchema,
  Ah as BuiltinDirectorSkillIdSchema,
  Eh as CLIP_TRANSITION_PRESET_IDS,
  Bm as COMMERCIAL_MOTION_TEMPLATES,
  _m as COMMERCIAL_MOTION_TEMPLATE_IDS,
  jh as ClipTransitionPresetIdSchema,
  xa as ClipTransitionSchema,
  Oh as CollaborationRoomStateSchema,
  ja as CommercialMotionBaseParamsSchema,
  Ea as CommercialMotionTemplateIdSchema,
  Nh as DEFAULT_FAL_MODEL_CATALOG,
  xn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  $h as DEFAULT_POSTPROCESSING_STACK,
  Dh as DIRECTOR_SKILLS_CATALOG,
  Uh as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Lh as DirectorSkillCatalogEntrySchema,
  Fh as DirectorSkillUpstreamSourceSchema,
  Wd as GitHubBindingStateSchema,
  Hh as GitHubBotActionRequestSchema,
  Kh as MATH_EXPLAINER_TEMPLATES,
  Gh as MATH_EXPLAINER_TEMPLATE_IDS,
  zh as MIT_GL_TRANSITION_MANIFEST,
  wm as MOTION_3D_PRESETS,
  Vh as MOTION_3D_PRESET_IDS,
  Ld as MathExplainerSceneSchema,
  wd as Motion3DPresetIdSchema,
  Ma as Motion3DSceneSchema,
  Op as MultiBotCursorLayer,
  pu as NeedsMeDecisionCardSchema,
  yu as ORCA_PLUGIN_INSTALL_COMMAND,
  Mu as OVS_CORE_SCHEMA_VERSION,
  Zh as OrcaBotServerInfoSchema,
  Wh as OrcaHostProbeResultSchema,
  qh as OrcaHostProbeResultV2Schema,
  Qh as PRESET_VIDEO_TEAM_TEMPLATES,
  Am as PROGRAMMATIC_MOTION_TEMPLATES,
  Jh as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Xh as PluginSidebarCockpitStateSchema,
  Yh as PostprocessingStackSchema,
  Hd as ProgrammaticMotionParamsSchema,
  em as ProgrammaticMotionSceneSchema,
  Fd as ProgrammaticMotionTemplateIdSchema,
  ds as ProjectDocumentSchema,
  tm as ProjectVisualBibleSchema,
  sm as ProposeNewStudioBotResultSchema,
  om as ReadMemberSessionHistoryInputSchema,
  nm as ReadMemberSessionHistoryResultSchema,
  im as StudioBotCapabilityRecordSchema,
  am as StudioCarrierModeSchema,
  rm as StudioHostCapabilitiesSchema,
  lo as TEAM_CREATION_HANDOFF_HINT_ZH,
  cm as TeamProvisioningError,
  lm as TeamProvisioningResultSchema,
  dm as TimelineSequenceSchema,
  kh as VENDOR_PROVENANCE,
  Dm as VisualTreatmentCard,
  Ia as WorkbenchApp,
  uh as WorkbenchStore,
  Gd as applyConfirmedBotPatchToProject,
  Xd as applyTimelineEditProposalInProject,
  um as assertSafeCliBotRef,
  ea as buildGuidedGroupSetupPayload,
  pm as buildMultiBotCollabPrompt,
  Cu as buildSanitizedOfferCommand,
  bu as buildSingleBotCreationPromptZh,
  Iu as buildSingleBotCreationTargetHintZh,
  ku as buildTeamCreationBotPromptZh,
  hm as classifyStudioBotLinkState,
  Et as createBuiltinLocalPerspectiveBots,
  St as createDefaultCollaborationRoomState,
  vu as createDefaultHarnessManifest,
  mm as createDefaultPostprocessingStack,
  fm as createInitialProject,
  ce as createRationalTime,
  gu as createStudioHostCapabilities,
  ze as createTimeRange,
  Sa as createTimelineInProject,
  Ta as deleteTimelineInProject,
  ka as duplicateTimelineInProject,
  Kd as fromBridgeV1ApplyBotPatch,
  gm as fromBridgeV1GitHubSyncAction,
  Ct as getActiveTimelineId,
  ym as getDirectorSkillById,
  vm as getDirectorSkillsForRole,
  bm as getMitTransitionManifestEntry,
  ap as getMotion3DPreset,
  Ip as getProgrammaticMotionTemplate,
  Es as getProjectTimelines,
  Dd as importTimelinesIntoProject,
  Qd as inspectTimelineForProject,
  Bp as isBotPresenceActive,
  Im as isBuiltinDirectorSkillId,
  Em as listCommercialMotionTemplates,
  Sm as listMitTransitionPresets,
  jm as listMotion3DPresets,
  Om as listProgrammaticMotionTemplates,
  km as matchExplicitDirectorSkillIdInText,
  Ch as mountWorkbenchUi,
  Jd as proposeTimelineEditInProject,
  Pa as renameTimelineInProject,
  Um as resolveActiveClipTransitionAtPlayhead,
  Lm as resolveClipCommercialMotion,
  mu as routeRoomMessage,
  Cm as sanitizeSafeCliBotRef,
  Pm as searchOfflineFalModels,
  ou as selectModelForShot,
  Ca as switchTimelineInProject,
  Je as syncActiveTimelineSnapshot,
  Tm as toBridgeV1Snapshot,
  It as validateProjectInvariants
};
