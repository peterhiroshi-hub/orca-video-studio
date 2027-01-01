/* Bundled offline from IcestoneTech/video-studio-core@852fbd6fbb6992e9f943d7f053594fe3bb56889e (@ovs/workbench-ui) */
import { r as b, j as fe, c as Nd, R as Yi } from "./react-vendor.js";
import { getActiveTimelineId as Mt, aA as yo, z as Nn, syncActiveTimelineSnapshot as Je, createTimelineInProject as Pa, getProjectTimelines as $s, duplicateTimelineInProject as Ta, switchTimelineInProject as Ma, renameTimelineInProject as Ra, deleteTimelineInProject as xa, aB as $d, isTrackHidden as Dd, createTimeRange as Ve, ClipSchema as Is, S as Ld, y as Tt, aC as Ud, M as Ba, createRationalTime as ue, TrackSchema as _a, aD as wa, validateProjectInvariants as Ct, aE as Pt, o as Aa, t as Fd, aF as Hd, createBlankStudioProject as Kd, ProjectDocumentSchema as hs, AssetReferenceSchema as gn, l as Gd, aG as zd, aH as Vd, importTimelinesIntoProject as Wd, aI as Zd, MathExplainerSceneSchema as qd, e as Qd, d as Jd, aJ as Xd, Z as st, ac as Yd, aK as eu, aL as tu, aM as su, aN as ou, a as nu, aO as iu, aP as au, aQ as ru, aR as cu, a4 as ea, ay as lu, a8 as du, aS as uu, ad as wn, aT as pu, aU as hu, a3 as mu, aV as fu, aW as ta, aX as gu, aY as yn, aZ as yu, a_ as vu, a$ as bu, b0 as Iu, b1 as ku, a6 as Nt, parseOvsActionsFromReply as lo, orcaHistoryFingerprint as uo, b2 as St, normalizeSessionChatId as ze, b3 as vn, extractFallbackLocalMediaActionsFromReply as bn, b4 as Su, b5 as An, routeRoomMessage as Cu, a9 as Pu, b6 as vo, b7 as Tu, a5 as sa, al as Mu, a7 as Ru, b8 as xu, b9 as Bu, ba as _u, bb as wu, bc as Au, bd as oa, ae as Eu, be as po, extractRawMentionHandles as ju, O as Ou } from "./core-schema.js";
import { bf as Uh, bg as Fh, bh as Hh, BUILTIN_DIRECTOR_SKILL_IDS as Kh, bi as Gh, bj as zh, BuiltinDirectorSkillIdSchema as Vh, Q as Wh, bk as Zh, bl as qh, ar as Qh, bm as Jh, DIRECTOR_SKILLS_CATALOG as Xh, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Yh, DirectorSkillCatalogEntrySchema as em, DirectorSkillUpstreamSourceSchema as tm, bn as sm, MATH_EXPLAINER_TEMPLATES as om, MATH_EXPLAINER_TEMPLATE_IDS as nm, w as im, bo as am, bp as rm, bq as cm, br as lm, az as dm, bs as um, bt as pm, c as hm, bu as mm, ProjectVisualBibleSchema as fm, bv as gm, ReadMemberSessionHistoryInputSchema as ym, ReadMemberSessionHistoryResultSchema as vm, bw as bm, bx as Im, by as km, bz as Sm, bA as Cm, TimelineSequenceSchema as Pm, bB as Tm, am as Mm, bC as Rm, bD as xm, createInitialProject as Bm, bE as _m, getDirectorSkillById as wm, getDirectorSkillsForRole as Am, B as Em, isBuiltinDirectorSkillId as jm, bF as Om, matchExplicitDirectorSkillIdInText as Nm, bG as $m, aq as Dm, ag as Lm } from "./core-schema.js";
import { I as Nu, W as Ea, D as ho, d as na, e as $u, f as Du, P as Lu, O as Uu, g as Fu, G as Hu, S as Ku, h as Gu, R as zu, E as Vu, i as Wu, B as Zu, V as qu, j as Qu, k as Ju, T as Xu, l as Yu, m as bs, n as ep } from "./workbench-modals.js";
import { A as Fm } from "./workbench-modals.js";
import { D as tp, q as sp, s as op, v as np, t as ip, u as ap, w as rp, x as cp, y as lp, A as dp, B as up, z as pp, E as hp, F as mp, G as ja, H as Qt, I as fp, J as Fs, K as En, L as Oa, O as bo, j as gp, k as Na, m as $a, l as Da, T as ys, Q as La, R as yp, S as ia, U as aa, V as vp, X as Io, Y as ra, Z as ca, _ as la, $ as da, a0 as bp, a1 as Ip, a2 as kp, a3 as Sp, a4 as Cp, a5 as Pp, a6 as Tp, a7 as Mp, a8 as Rp, a9 as xp, aa as Bp, ab as _p, ac as wp, ad as Ap, n as Ep } from "./ovs-engines.js";
import { o as Km, ae as Gm, M as zm, P as Vm, af as Wm, ag as Zm, ah as qm } from "./ovs-engines.js";
import { r as jp, p as Op, b as jn, g as Np, B as $p, d as ms, e as In, h as Ls, i as Dp, j as Lp, k as Up, l as fs, m as Fp, n as Hp, A as Kp, o as Gp, q as kn, P as zp, F as Vp, s as Wp, M as Zp, t as qp, v as ua } from "./workbench-components.js";
import { w as Jm, V as Xm, x as Ym, y as ef } from "./workbench-components.js";
const pa = "ovs.webgpu-compositor", ha = "ovs.export-interop", ma = tp.id, $n = {
  serializeProjectToOtio: rp,
  validateOtioDocument: ap,
  exportProjectToFcpxml: ip,
  validateFcpxmlDocument: np,
  createDefaultLocalRenderSpec: op,
  planFfmpegRender: sp
}, Qp = [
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
function fa(f) {
  const e = f.list(), s = e.filter(
    (p) => p.kind === "mcp-external" || p.tier === "external_enhanced"
  ), o = e.filter(
    (p) => p.tier === "builtin_baseline" && !p.isMock
  ), a = Qp.filter(
    (p) => e.some(
      (m) => !m.isMock && m.capabilities.includes(p)
    )
  ), n = s.length, r = n > 0 ? "external_enhanced" : "builtin_ready", d = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : mp;
  return {
    mode: r,
    externalMcpCount: n,
    builtinPhase2Count: o.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: a
  };
}
function Jp() {
  return {
    manifest: {
      id: pa,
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
      const f = Date.now(), e = await Op(), s = Math.max(0, Date.now() - f);
      return {
        connectorId: pa,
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
    async invoke(f) {
      return jp(f);
    }
  };
}
function Xp(f = $n) {
  return {
    manifest: {
      id: ha,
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
        connectorId: ha,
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
      return jn(e.project, e.format, {
        ...e.options,
        provider: f
      });
    }
  };
}
function Yp(f = {}, e = {}) {
  const s = e.exportProvider ?? $n, o = new cp(f);
  return o.register(Jp()), o.register(Xp(s)), lp(o, e.aiProviders), o.register(new dp(e.aeBridge)), o.register(new up()), o.register(new pp()), o.register(hp()), o;
}
function eh(f, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new ja(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return f.register(e);
}
function th(f, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new ja(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return f.register(e);
}
function vs(f, e) {
  return JSON.stringify([f, e]);
}
function mt(f) {
  return f?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function ga(f, e, s) {
  const o = [], a = [], n = [], r = /* @__PURE__ */ new Set();
  for (const d of f) {
    if (d.type !== "import_local_media") {
      o.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: p, startSec: m, title: h } = d, k = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      p,
      p === void 0 ? m : void 0,
      h
    ]), _ = k(d.filePath);
    if (r.has(_)) continue;
    const S = e ? await e(d, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in S) {
      n.push(S.error);
      continue;
    }
    const v = k("pending" in S ? S.pending.filePath : S.filePath);
    r.has(v) || ("pending" in S ? a.push(S.pending) : o.push({ ...d, filePath: S.filePath })), r.add(_), r.add(v);
  }
  return { ready: o, pending: a, warnings: n };
}
class sh {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const o = new Set(s.messages.flatMap((n) => {
      const r = n.turnTrace?.actionExecution;
      return r && (mt(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of s.executedActionBatchKeys)
      a.get(n) !== "settled" && a.set(n, o.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function oh(f, e) {
  const s = [], o = [];
  for (const a of f) {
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
function Ns(f, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...f, tracks: f.tracks.map((o) => o.id === e.id ? { ...e, clips: s } : o) };
}
function ya(f, e, s) {
  return wa.parse({ id: s, presetId: f === "cross_dissolve" ? "fade" : f, durationSec: e });
}
function Ua(f, e) {
  const s = (c) => Nn(c, e), o = (c, p) => {
    const m = Math.round((Tt(c) + Tt(p)) * e);
    return ue(Math.max(p.value > 0 ? 1 : 0, m - s(c).value), e);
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
    ...f,
    playhead: s(f.playhead),
    tracks: f.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((p) => ({
        ...p,
        timelineStart: s(p.timelineStart),
        sourceRange: {
          startTime: s(p.sourceRange.startTime),
          duration: o(p.timelineStart, p.sourceRange.duration)
        },
        mediaRef: r(p.mediaRef),
        takes: p.takes.map((m) => ({ ...m, mediaRef: r(m.mediaRef) })),
        markers: p.markers.map(n),
        subtitleCues: p.subtitleCues.map((m) => ({ ...m, range: a(m.range) })),
        beatMarkers: p.beatMarkers.map((m) => ({ ...m, time: s(m.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function va(f) {
  return f.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Fa(f) {
  const e = f.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function nh(f, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (f === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const o = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return o ? `V${o[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (f === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const o = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return o ? `A${o[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (f === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const o = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return o ? `S${o[1]} 字幕` : e;
  }
  return e ?? f;
}
function Ha(f, e, s, o = !1) {
  const a = s ? f.tracks.find((n) => n.id === s) : f.tracks.find((n) => n.kind === e);
  if (s) {
    if (a) {
      if (a.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${a.kind} 轨，不能导入 ${e} 素材。`);
      return a;
    }
    const n = Fa(s);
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
function ih(f, e) {
  try {
    if (Ha(f, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function ah(f, { action: e, media: s }, o) {
  const a = f.settings.fps, n = (v) => ue(v, a), r = (v) => Math.round(Tt(v) * a), d = (v, x, B = 0) => v ?? (x === void 0 ? B : Math.round(x * a)), c = (v, x, B = !1) => {
    const C = Ha(f, v, x, B);
    if (C) return { track: C, project: f };
    const w = x ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${o}_track`), E = _a.parse({ kind: v, id: w, name: nh(v, w) });
    return { track: E, project: { ...f, tracks: [...f.tracks, E] } };
  };
  if (e.type === "create_timeline") {
    const v = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, x = e.aspectRatio ? v[e.aspectRatio] : void 0, B = e.width ?? x?.[0], C = e.height ?? x?.[1];
    return {
      project: Pa(f, {
        name: e.name,
        settings: {
          ...B !== void 0 ? { width: B } : {},
          ...C !== void 0 ? { height: C } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const v = $s(f), x = (B) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const C = v.filter((w) => w.name === e.name);
        if (C.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (C.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${C.map((w) => w.id).join("、")}），请指定具体的 timelineId。`);
        return C[0].id;
      }
      if (B)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return Mt(f);
    };
    return e.type === "duplicate_timeline" ? { project: Ta(f, x(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Ma(f, x(!0)) } : e.type === "rename_timeline" ? { project: Ra(f, e.timelineId ?? Mt(f), e.name) } : { project: xa(f, x(!0)) };
  }
  if (e.type === "toggle_track") {
    const v = $d(f.tracks, e.trackId);
    if (!v) throw new Error(`未找到轨道：${e.trackId}。`);
    if (v.locked) throw new Error("轨道已锁定。");
    if (e.flag === "locked")
      return {
        project: (e.value ?? !v.locked) === v.locked ? f : Qt(f, v.id, "locked")
      };
    if (e.flag === "hidden") {
      const B = e.value ?? !Dd(v);
      return { project: fp(f, v.id, B) };
    }
    return e.flag === "mute" ? {
      project: (e.value ?? !v.muted) === v.muted ? f : Qt(f, v.id, "muted")
    } : {
      project: (e.value ?? !v.solo) === v.solo ? f : Qt(f, v.id, "solo")
    };
  }
  if (e.type === "set_project_meta") {
    const { title: v, width: x = f.settings.width, height: B = f.settings.height, fps: C = a } = e, w = C === a ? f : Ua(f, C);
    return { project: Je({ ...w, name: v ?? f.name, settings: { ...w.settings, width: x, height: B, fps: C } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const v = e.type === "add_shot_clip" ? e : void 0, x = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = v?.trackKind ?? (x && v ? f.tracks.find((l) => l.id === x)?.kind ?? Fa(x) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), C = c(B, x, !!v?.trackKind);
    if (C.track.locked) throw new Error("轨道已锁定。");
    const w = s ? Math.floor(s.durationSeconds * a + 1e-6) : d(v?.durationFrames, v?.durationSec, 3 * a), E = Ve(n(0), n(Math.max(1, Math.round(w))));
    if (e.type === "import_local_media" && s) {
      const l = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: E,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const se = Is.parse({
          id: o,
          name: e.title ?? s.name ?? "素材",
          timelineStart: n(d(e.startFrame, e.startSec, 0)),
          sourceRange: E,
          nodeGraphId: f.nodeGraphs[0]?.id,
          mediaRef: l
        }), O = Ns(C.project, C.track, []);
        return { project: Fs(O, C.track.id, se), primary: se };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const se = va(s.filePath), O = C.track.clips.find(
          (K) => va(K.mediaRef.uri) === se
        );
        if (O) {
          const K = {
            ...O,
            name: e.title ?? s.name ?? O.name,
            sourceRange: E,
            mediaRef: { ...O.mediaRef, ...l }
          };
          return {
            project: Ns(
              C.project,
              C.track,
              C.track.clips.map((G) => G.id === O.id ? K : G)
            ),
            primary: K,
            warning: `目标轨道 ${C.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const H = C.track.clips.reduce((l, se) => Math.max(l, r(se.timelineStart) + r(se.sourceRange.duration)), 0), U = Is.parse({
      id: o,
      name: e.title ?? v?.label ?? s?.name ?? "分镜",
      timelineStart: n(d(e.startFrame, e.startSec, H)),
      sourceRange: E,
      nodeGraphId: f.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: E,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? ya(v.transitionIn, Math.min(0.5, w / a), `${o}_in`) : void 0
    });
    return { project: Fs(C.project, C.track.id, U), primary: U };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle");
    let x = e.subtitleId ?? `${o}_cue`, B = e.subtitleId ? v.track.clips.find((K) => K.subtitleCues.some((G) => G.id === x)) : void 0, C = B?.subtitleCues.find((K) => K.id === x);
    const w = d(e.startFrame, e.startSec, r(C ? C.range.startTime : f.playhead)), E = d(e.endFrame, e.endSec, C ? w + r(C.range.duration) : w + Math.round(2 * a));
    if (E <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const K = e.text.trim(), G = E - w;
      for (const me of v.track.clips) {
        const ve = me.subtitleCues.find(
          (ke) => ke.text.trim() === K && r(ke.range.startTime) === w && r(ke.range.duration) === G
        );
        if (ve) {
          B = me, C = ve, x = ve.id;
          break;
        }
      }
    }
    const H = Ld.parse({ id: x, text: e.text, range: Ve(n(w), n(E - w)), style: e.style ?? C?.style }), U = B ?? v.track.clips.find((K) => K.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((K) => K.mediaRef.uri.startsWith("ovs://subtitles/")), l = U ?? Is.parse({
      id: o,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Ve(n(0), n(E)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), se = l.subtitleCues.some((K) => K.id === x) ? l.subtitleCues.map((K) => K.id === x ? H : K) : [...l.subtitleCues, H], O = {
      ...l,
      subtitleCues: se,
      sourceRange: { ...l.sourceRange, duration: n(Math.max(E, r(l.sourceRange.duration))) }
    };
    return { project: Ns(v.project, v.track, U ? v.track.clips.map((K) => K.id === l.id ? O : K) : [...v.track.clips, O]), primary: { ...O, timelineStart: n(w) } };
  }
  if (e.type === "update_color_grade") {
    const v = f.nodeGraphs.find((L) => L.nodes.some((j) => j.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const x = Np(f.luts), B = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, C = B && x.find((L) => L.id === B || L.title === B), w = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, E = (L) => typeof L == "number" && Number.isFinite(L) ? L : void 0, H = (L, j, ae) => Math.max(j, Math.min(ae, L)), U = E(e.exposure), l = E(e.contrast), se = E(e.saturation), O = E(e.temperature), K = E(e.warmth), G = U !== void 0 || l !== void 0 || se !== void 0 || O !== void 0 || K !== void 0, me = !!(e.lutPreset && !C && w === void 0);
    if (me && !G) {
      const L = x.map((j) => j.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${L}。`);
    }
    let ve = O;
    ve === void 0 && K !== void 0 && (ve = Math.abs(K) <= 1 ? K * 100 : K);
    const ke = ve === void 0 ? w : H(ve, -100, 100), ce = v.nodes.map((L) => {
      if (L.kind === "lut_3d" && C) return { ...L, params: { ...L.params, lutId: C.id } };
      if (L.kind !== "color_grade") return L;
      const j = U !== void 0 ? H(U, -6, 6) : L.params.exposure, ae = l !== void 0 ? H(l, 0, 3) : L.params.contrast, Ce = se !== void 0 ? H(se, 0, 3) : L.params.saturation, je = ke ?? L.params.temperature;
      return { ...L, params: { ...L.params, exposure: j, contrast: ae, saturation: Ce, temperature: je } };
    }), Ee = C && ce.some((L) => L.kind === "lut_3d") && !f.luts.some((L) => L.id === C.id), Be = me ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...f,
        luts: Ee ? [...f.luts, C] : f.luts,
        nodeGraphs: f.nodeGraphs.map((L) => L.id === v.id ? { ...v, nodes: ce } : L)
      },
      ...Be ? { warning: Be } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: f };
  const p = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, h = e.clipId ?? (m === void 0 ? f.selectedClipId : void 0), k = f.tracks.find((v) => p ? v.id === p : h ? v.clips.some((x) => x.id === h) : v.kind === "video"), _ = h ? k?.clips.find((v) => v.id === h) : k?.clips[m ?? -1];
  if (!k || !_) throw new Error("未找到目标片段。");
  if (k.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Ns(f, k, k.clips.filter((v) => v.id !== _.id)) };
  if (e.type === "split_clip") {
    const v = n(d(e.atFrame, e.atSec, r(f.playhead))), x = En(f, _.id, v), B = x.tracks.find((C) => C.id === k.id)?.clips.find((C) => r(C.timelineStart) === v.value);
    return { project: x, primary: B };
  }
  if (e.type === "move_clip") {
    const v = n(d(e.startFrame, e.startSec, r(_.timelineStart)));
    return { project: Oa(f, _.id, e.targetTrackId ?? k.id, v), primary: { ..._, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = r(_.sourceRange.startTime), x = e.inFrame ?? v, B = v + r(_.sourceRange.duration), C = e.outFrame ?? d(e.durationFrames, e.durationSec, B - x) + x;
    if (C <= x) throw new Error("修剪后的片段必须大于零帧。");
    let w = f;
    return C > B && (w = bo(w, _.id, "out", n(C - B))), x !== v && (w = bo(w, _.id, "in", n(x - v))), C < B && (w = bo(w, _.id, "out", n(C - B))), { project: w, primary: w.tracks.find((E) => E.id === k.id)?.clips.find((E) => E.id === _.id) };
  }
  let S;
  if (e.type === "set_transition") {
    const v = Math.min(30, Tt(_.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    S = { ..._, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ya(e.transitionType ?? e.typeName ?? "fade", v, o) };
  } else if (e.type === "apply_motion_3d") {
    const v = Ud.parse(e.preset), x = Ba.parse({ ...gp(v).defaultScene, ...e.params, presetId: v });
    S = { ..._, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const v = Na.parse(e.preset), x = $a.parse({ ...Da(v).defaultParams, ...e.params });
    S = { ..._, metadata: { ..._.metadata, commercialMotion: { templateId: v, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Ns(f, k, k.clips.map((v) => v.id === _.id ? S : v)), primary: S };
}
function Sn(f, e, s) {
  let o = f, a;
  const n = [], r = [];
  let d = 0;
  e.forEach((S, v) => {
    try {
      const x = Mt(o), B = ah(o, S, `chat_${yo(s).slice(0, 14)}_${v}`);
      if (B.warning && n.push(B.warning), B.project === o) return;
      const C = Mt(B.project);
      o = B.project, C !== x ? a = B.primary : a ??= B.primary, a && a.timelineStart.rate !== o.settings.fps && (a = { ...a, timelineStart: Nn(a.timelineStart, o.settings.fps) }), r.push(S.action.type);
    } catch (x) {
      d += 1, n.push(`${S.action.type}：${x instanceof Error ? x.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && o.tracks.some((S) => S.clips.some((v) => v.id === a?.id)) ? o = { ...o, selectedClipId: a.id, playhead: a.timelineStart } : o.selectedClipId && !o.tracks.some((S) => S.clips.some((v) => v.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null }), o = Je(o);
  const c = r.filter((S) => S === "add_shot_clip").length, p = r.filter((S) => S === "upsert_subtitle").length, m = r.includes("update_color_grade"), h = r.filter((S) => S.endsWith("_timeline")).length, k = r.filter((S) => S === "toggle_track").length, _ = [
    h ? `${h} 项时间轴操作` : "",
    k ? `${k} 项轨道开关` : "",
    c ? `+${c} 分镜` : "",
    p ? `+${p} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: o, appliedCount: r.length, skippedCount: d, warnings: n, summaryZh: `已同步时间轴：${_ || `${r.length} 项编辑`}` };
}
const Us = (f) => f !== null && typeof f == "object" && !Array.isArray(f), Ds = (f, e) => f === e || JSON.stringify(f) === JSON.stringify(e), Cn = (f) => Us(f) && Object.keys(f).length === 2 && typeof f.value == "number" && typeof f.rate == "number";
function rh(f, e) {
  const s = ({ revision: o, updatedAt: a, ...n }) => n;
  return !Ds(s(f), s(e));
}
function Pn(f) {
  const e = /* @__PURE__ */ new Map();
  for (const s of f) {
    const o = Us(s) ? s.messageId ?? s.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, s);
  }
  return e;
}
function On(f, e, s, o) {
  if (Ds(e, f) || Ds(e, s)) return s;
  if (Ds(s, f)) return e;
  if (o && Cn(f) && Cn(e) && Cn(s) && (f.rate !== e.rate || f.rate !== s.rate))
    return Ds(Nn(f, s.rate), s) ? e : s;
  if (Us(e) && Us(s) && (f === void 0 || Us(f))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((n) => [n, On(f?.[n], e[n], s[n], o)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (f === void 0 || Array.isArray(f))) {
    const a = Pn(f ?? []), n = Pn(e), r = Pn(s);
    if (a && n && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...n.keys()])].map((c) => On(a.get(c), n.get(c), r.get(c), o)).filter((c) => c !== void 0);
  }
  return s;
}
function mo(f) {
  const e = f?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ka(f, e, s, o = !1) {
  const a = e.collaborationRoom, n = s.collaborationRoom, r = f.collaborationRoom ?? (o ? void 0 : a), d = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !a?.messages.length) return f;
  const c = new Map(r?.messages.map((m) => [m.messageId, m])), p = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of a?.messages ?? []) {
    const h = p.get(m.messageId), k = m.turnTrace?.actionExecution, _ = h?.turnTrace?.actionExecution;
    k && (!_ || !o || _.status === "proposed" && k.status !== "proposed" || _.status === "applied" && k.status === "undone") || !h && (o || m.turnTrace) || mo(m) && !mo(h) && (!o || !_) ? c.set(m.messageId, m) : h && mo(h) && !mo(m) && c.set(m.messageId, h);
  }
  return {
    ...f,
    collaborationRoom: {
      ...r ?? Pt(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function ch(f, e, s, o) {
  if (!f.timelines?.length) return f;
  const a = Mt(f);
  if (s.activeTimelineId === o.activeTimelineId)
    return Je(f);
  const n = Mt(e);
  if (!o.timelines?.length && s.timelines?.length && a !== n) {
    const d = f.timelines.map(
      (p) => p.id === n ? { ...p, settings: o.settings, tracks: o.tracks, playhead: o.playhead, selectedClipId: o.selectedClipId ?? null } : p
    ), c = d.find((p) => p.id === a) ?? d[0];
    return { ...f, timelines: d, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const r = f.timelines.find((d) => d.id === a) ?? f.timelines[0];
  return {
    ...f,
    activeTimelineId: r.id,
    settings: r.settings,
    tracks: r.tracks,
    playhead: r.playhead,
    selectedClipId: r.selectedClipId ?? null
  };
}
function Ga(f, e) {
  const s = Je(Ka(e, f, e, !0));
  return Ct(s).valid ? s : e;
}
function lh(f, e, s) {
  const o = f.settings.fps !== e.settings.fps || f.settings.fps !== s.settings.fps;
  try {
    const a = Ka(On(f, e, s, o), e, s), n = ch(a, f, e, s), r = o ? Ua(n, n.settings.fps) : n;
    if (Ct(r).valid) return r;
  } catch {
  }
  return Ga(e, s);
}
function Dn(f, e, s, o) {
  const a = f.tracks.find((r) => r.id === s && r.kind === e) ?? f.tracks.find((r) => r.kind === e);
  if (a) return { project: f, track: a };
  const n = _a.parse({ id: f.tracks.some((r) => r.id === s) ? `${s}_${f.revision}` : s, name: o, kind: e });
  return { project: { ...f, tracks: [...f.tracks, n] }, track: n };
}
function Ln(f, e) {
  return f.clips.reduce((s, o) => {
    const a = Fd(Ve(o.timelineStart, o.sourceRange.duration));
    return Aa(a, s) > 0 ? a : s;
  }, ue(0, e));
}
function za(f, e) {
  return ue(Math.max(1, Math.floor(f * e + 1e-6)), e);
}
function dh(f, e) {
  let s = f;
  const o = f.settings.fps;
  let a;
  for (const [n, r] of e.entries()) {
    const d = r.kind === "audio", c = Dn(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), p = `clip_import_${f.revision}_${n}`, m = za(r.durationSeconds, o), h = Ve(ue(0, o), m);
    s = Fs(c.project, c.track.id, Is.parse({
      id: p,
      name: r.name,
      timelineStart: Ln(c.track, o),
      sourceRange: h,
      nodeGraphId: d ? void 0 : f.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: h,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), a ??= p;
  }
  return a ? { ...s, selectedClipId: a } : s;
}
function Va(f, e, s) {
  const o = f.mediaRef.metadata?.duration;
  return za(f.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, s);
}
function uh(f, e, s) {
  const o = f.settings.fps, a = Dn(f, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return f;
  const r = `clip_${n.id}`;
  if (a.track.clips.some((c) => c.id === r)) return f;
  const d = f.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return Fs(a.project, a.track.id, Is.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? Ln(a.track, o),
    sourceRange: Ve(ue(0, o), Va(n, s, o)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function ph(f, e) {
  const s = f.tracks.find((S) => S.kind === "take-candidates"), o = s?.clips.find((S) => S.takes.some((v) => v.id === e)), a = o?.takes.find((S) => S.id === e);
  if (!o || !a || !s) return f;
  const { track: n, project: r } = Dn(f, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new ys("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = f.settings.fps, c = n.clips.find((S) => S.id === o.metadata?.generationTargetClipId), p = Va(a, o.sourceRange.duration.value / d, d), m = Ve(
    ue(0, d),
    c && Aa(c.sourceRange.duration, p) < 0 ? c.sourceRange.duration : p
  ), h = {
    ...c ?? o,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? Ln(n, d),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? f.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, k = o.takes.filter((S) => S.id !== e), _ = {
    ...r,
    selectedClipId: h.id,
    tracks: r.tracks.map((S) => S.id === n.id ? { ...S, clips: c ? S.clips.map((v) => v.id === h.id ? h : v) : [...S.clips, h] } : S.id !== s.id ? S : { ...S, clips: S.clips.flatMap((v) => v.id !== o.id ? [v] : k.length ? [{ ...v, takes: k, mediaRef: k[0].mediaRef }] : []) })
  };
  return La(_, h.id, e);
}
const hh = "ovs.ae.v1";
function mh(f) {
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
function fh(f, e) {
  const s = Ea.find(
    (o) => o.id === f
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
function gh(f, e) {
  const s = {};
  for (const o of f.connectors) {
    if (o.kind !== "ai-provider") continue;
    const n = e.get(o.id)?.manifest?.providerId;
    n && (s[n] = o.health ? o.health.status : "unchecked");
  }
  return s;
}
function yh(f) {
  const e = f.audioMixSpec ?? Io(-14), s = f.voiceProfiles?.[0] ?? null;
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
function vh(f) {
  const e = f.settings.fps, s = f.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), a = f.avSyncAnchors ?? [], n = a.filter((c) => c.kind === "beat_cut"), r = f.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((p) => p.subtitleCues)), d = a.reduce((c, p) => {
    const m = p.provenance?.measuredDriftMs ?? 0;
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
function bh(f) {
  const e = [];
  for (const s of f.tracks)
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
const jt = 2500, ba = 3e4, Ih = "bot-group-member-";
function Ia(f) {
  return f.toLowerCase().startsWith(Ih);
}
function fo(f) {
  if (!f?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const o = Object.entries(s).filter(([, a]) => a !== void 0).sort(([a], [n]) => a.localeCompare(n));
      return Object.fromEntries(o.map(([a, n]) => [a, e(n)]));
    }
    return s;
  };
  return JSON.stringify(e(f));
}
function Ot(f) {
  return !!(f.readOnlySideChat || f.turnTrace?.turnId?.startsWith("side_") || f.messageId.startsWith("msg_orca_side_"));
}
function ut(f) {
  return !Ot(f) && f.messageId.startsWith("msg_orca_") && !f.messageId.startsWith("msg_orca_history_");
}
function Tn(f) {
  if (f.senderType !== "bot" || !f.content.trim()) return !1;
  const e = f.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function pt(f) {
  return f.orcaChatId ?? f.turnTrace?.orcaChatId;
}
function gs(f, e, s) {
  return !f || !e || f === e ? !0 : Ia(f) || Ia(e);
}
function Mn(f) {
  const e = f.turnTrace, s = (e?.activitySteps ?? []).map((o) => ({
    label: o.label,
    state: o.state === "interrupted" ? "running" : o.state ?? ""
  }));
  return JSON.stringify({
    content: f.content,
    thinkingSummary: e?.thinkingSummary ?? "",
    steps: s,
    toolCallCount: e?.toolCalls?.length ?? 0,
    mediaCount: e?.intermediateMedia?.length ?? 0
  });
}
function kh(f, e) {
  if (f.content !== e.content || ze(f.orcaChatId ?? f.turnTrace?.orcaChatId) !== ze(e.orcaChatId ?? e.turnTrace?.orcaChatId))
    return !1;
  const s = f.turnTrace, o = e.turnTrace;
  if (!s && !o) return !0;
  if (!s || !o || s.state !== o.state || (s.thinkingSummary ?? "") !== (o.thinkingSummary ?? ""))
    return !1;
  const a = s.activitySteps ?? [], n = o.activitySteps ?? [];
  if (a.length !== n.length) return !1;
  for (let r = 0; r < a.length; r += 1) {
    const d = a[r], c = n[r];
    if (d.label !== c.label || d.state !== c.state)
      return !1;
  }
  return !((s.toolCalls?.length ?? 0) !== (o.toolCalls?.length ?? 0) || (s.intermediateMedia?.length ?? 0) !== (o.intermediateMedia?.length ?? 0));
}
function ht(f) {
  return f.turnTrace?.actionExecution?.batchKey ?? vs(f.turnTrace?.turnId ?? f.messageId, f.messageId);
}
function Rn(f, e) {
  const s = f ? { ...f, ...e } : { ...e };
  if (e.playbackUrl === void 0 && "playbackUrl" in e) {
    const { playbackUrl: o, ...a } = s;
    return a;
  }
  return s;
}
const Sh = /^ovs-media:\/\/local\/[a-f0-9]{48}(?:[?#].*)?$/i;
function Ch(f) {
  const e = f.trim();
  return !e.startsWith(("https:"+"//")) && !e.startsWith(("http:"+"//")) && !e.startsWith("ovs-media://");
}
function ka(f) {
  if (typeof f.playbackUrl == "string" && Sh.test(f.playbackUrl) && Ch(f.sourceUriOrPath)) {
    const { playbackUrl: e, ...s } = f;
    return {
      changed: !0,
      item: { ...s, authorized: !1 }
    };
  }
  return { changed: !1, item: f };
}
function Ph(f) {
  let e = !1;
  const s = f.map((o) => {
    const a = o.turnTrace;
    if (!a) return o;
    let n = !1, r = a.intermediateMedia;
    if (a.intermediateMedia?.length) {
      let c = !1;
      const p = a.intermediateMedia.map((m) => {
        const h = ka(m);
        return h.changed && (c = !0), h.item;
      });
      c && (n = !0, r = p);
    }
    let d = a.activitySteps;
    if (a.activitySteps?.length) {
      let c = !1;
      const p = a.activitySteps.map((m) => {
        if (!m.mediaItems?.length) return m;
        let h = !1;
        const k = m.mediaItems.map((_) => {
          const S = ka(_);
          return S.changed && (h = !0), S.item;
        });
        return h ? (c = !0, { ...m, mediaItems: k }) : m;
      });
      c && (n = !0, d = p);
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
class Th {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new sh();
  convergedMessageTargets = /* @__PURE__ */ new Map();
  convergedBatchAliases = /* @__PURE__ */ new Map();
  pairedTerminalHistoryIds = /* @__PURE__ */ new Map();
  messageActionPayloads = /* @__PURE__ */ new Map();
  interruptedSignaturesByProject = /* @__PURE__ */ new Map();
  lastActiveWorkingChatIds = /* @__PURE__ */ new Set();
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
  aeHostDiagnostics = Nu;
  aeSelectedTemplateId = Ea[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Kd(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const o = new Hd(Je(e), {
      maxDepth: 100
    }), a = () => {
      this.cachedBaseDoc = null;
    }, n = o.execute.bind(o), r = o.patchSnapshots.bind(o), d = o.undo.bind(o), c = o.redo.bind(o);
    o.execute = (p, m) => (a(), n(
      {
        ...p,
        apply: (h) => Je(p.apply(h))
      },
      m ? Je(m) : void 0
    )), o.patchSnapshots = (p) => {
      a(), r((m) => Je(p(m)));
    }, o.undo = () => (a(), d()), o.redo = () => (a(), c()), this.history = o, this.exportProvider = s.exportProvider ?? $n, this.connectorRegistry = s.connectorRegistry ?? Yp(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new yp({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new $p(() => this.emit(!0));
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
      const w = C?.trim();
      if (!(!w || w === "bot" || w === "human-workbench" || w === "creator-local"))
        return w;
    }, n = s.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((C) => C.messageId)
    ), d = new Set((e.botActions ?? []).map((C) => C.id)), c = new Map(
      (e.botPresence ?? []).map((C) => [C.botId, C])
    ), p = (C) => {
      if (o?.botId === C && o.displayName && o.displayName !== C && o.displayName.toLowerCase() !== "bot")
        return o.displayName;
      const w = this.discoveredBots.find(
        (H) => H.botId === C
      )?.displayName;
      if (w && w !== C) return w;
      for (let H = n.length - 1; H >= 0; H--) {
        const U = n[H];
        if (U.senderId === C && U.senderName && U.senderName !== C && U.senderName.toLowerCase() !== "bot")
          return U.senderName;
      }
      const E = (s.botPresence ?? []).find(
        (H) => H.botId === C
      )?.displayNameZh;
      if (E && E !== C) return E;
    }, m = {}, h = (C, w) => {
      const E = a(C);
      if (!E) return;
      const H = this.discoveredBots.find((l) => l.botId === E), U = Lp(
        E,
        [w, H?.role, H?.displayName].filter(Boolean).join(" ")
      );
      m[U] || (m[U] = {
        botId: E,
        displayName: p(E)
      });
    }, k = (s.botActions ?? []).filter(
      (C) => !d.has(C.id)
    );
    for (const C of [...k].sort(
      (w, E) => w.botId < E.botId ? -1 : w.botId > E.botId ? 1 : 0
    ))
      h(C.botId, C.role);
    const _ = this.teamLiveStatus.filter((C) => C.state === "working").sort((C, w) => C.botId < w.botId ? -1 : C.botId > w.botId ? 1 : 0);
    for (const C of _)
      h(C.botId, C.activeSummary);
    const S = (s.botPresence ?? []).filter((C) => {
      const w = c.get(C.botId);
      return C.status === "working" || !w || w.updatedAtIso !== C.updatedAtIso;
    }).sort((C, w) => C.botId < w.botId ? -1 : C.botId > w.botId ? 1 : 0);
    for (const C of S)
      h(C.botId, C.role);
    const v = n.filter((C) => C.senderType === "bot"), x = v.filter(
      (C) => C.turnTrace?.state === "working" || C.turnTrace?.state === "thinking" || !r.has(C.messageId)
    ).sort((C, w) => C.senderId < w.senderId ? -1 : C.senderId > w.senderId ? 1 : 0);
    for (const C of x) {
      const w = a(C.senderId) ?? a(C.routedToBotIds[0]);
      h(w, C.senderName);
    }
    for (const C of [...this.discoveredBots].filter((w) => w.origin === "orca_real_bot").sort((w, E) => w.botId < E.botId ? -1 : w.botId > E.botId ? 1 : 0))
      h(C.botId, `${C.role ?? ""} ${C.displayName}`);
    let B = a(o?.botId);
    if (!B && k.length > 0 && (B = a(k[k.length - 1].botId)), !B && S.length > 0 && (B = a(S[S.length - 1].botId)), !B && x.length > 0) {
      const C = x[x.length - 1];
      B = a(C.senderId) ?? a(C.routedToBotIds[0]);
    }
    if (!B) {
      const C = new Set(
        (s.pendingTimelineProposals ?? []).map((E) => E.proposalId)
      ), w = (s.pendingTimelineProposals ?? []).find(
        (E) => a(E.botId)
      ) ?? (e.pendingTimelineProposals ?? []).find(
        (E) => !C.has(E.proposalId) && a(E.botId)
      );
      w && (B = a(w.botId));
    }
    if (!B) {
      const C = new Set(
        (s.pendingBotPatches ?? []).map((E) => E.patchId)
      ), w = (s.pendingBotPatches ?? []).find((E) => a(E.authorBotId)) ?? (e.pendingBotPatches ?? []).find(
        (E) => !C.has(E.patchId) && a(E.authorBotId)
      );
      w && (B = a(w.authorBotId));
    }
    if (!B && _.length > 0 && (B = a(_[0].botId)), !B && v.length > 0) {
      const C = v[v.length - 1];
      B = a(C.senderId) ?? a(C.routedToBotIds[0]);
    }
    return !B && o?.preferredRole && m[o.preferredRole] && (B = m[o.preferredRole].botId), {
      ...B ? {
        botId: B,
        displayName: p(B)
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
    const s = bh(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((a) => a.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return fa(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const o = hs.parse(e), a = o.id !== this.history.current.id, n = s && !a;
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
    const o = hs.safeParse(e);
    if (!o.success || !Ct(o.data).valid) return;
    const a = o.data, n = lh(this.liveProjectBaseline, s, a), r = Ct(n).valid ? n : Ga(s, a), d = this.adoptedExternalProposalIds.get(a.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (h) => !d.has(h.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = a, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const p = this.hasTimelineStructureDiff(s, c), m = ms(s, c);
    if (m && this.choreographer.startChoreography(
      m,
      this.resolveChoreographyActor(s, c),
      !1
    ), p)
      this.replaceProjectDocument(c, !0);
    else {
      const h = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), k = { ...c, revision: h };
      this.history.patchSnapshots((_) => _ === s ? k : _), this.publishedRevision = h, this.syncChoreographerLiveState(k), this.emit();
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
    return rh(e, this.liveProjectBaseline);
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
      invariants: Ct(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: o,
      progressiveEngineStatus: fa(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: gh(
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
      audioQc: yh(e),
      syncQc: vh(e),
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
    const o = gn.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let r = n.findIndex((p) => p.id === o.id);
    r < 0 && s.matchByContentSha256 && o.contentSha256 && (r = n.findIndex(
      (p) => p.contentSha256 === o.contentSha256 && p.kind === o.kind
    ));
    const d = r < 0 ? [...n, o] : n.map(
      (p, m) => m !== r ? p : s.replaceExisting ? o : gn.parse({
        ...p,
        ...o,
        id: p.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...p.referenceUris, ...o.referenceUris])),
        canonicalTraitTokens: o.canonicalTraitTokens.length > 0 ? o.canonicalTraitTokens : p.canonicalTraitTokens,
        metadata: p.metadata || o.metadata ? { ...p.metadata ?? {}, ...o.metadata ?? {} } : void 0
      })
    );
    if (r >= 0 && JSON.stringify(n[r]) === JSON.stringify(d[r]))
      return n[r];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${o.name}`,
      apply: (p) => ({
        ...p,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: d
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r < 0 ? o : d[r];
  }
  upsertAssetReferenceAndLock(e, s) {
    const o = gn.parse(e), a = Gd.parse(s), n = this.getAuthoritativeProject(), r = [
      ...(n.assetReferences ?? []).filter((h) => h.id !== o.id),
      o
    ], d = [
      ...(n.consistencyLocks ?? []).filter((h) => h.id !== a.id),
      a
    ], c = ia(r, d, {
      clipId: n.selectedClipId ?? void 0
    }), p = c.valid ? aa(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${o.name} (${a.scope})`,
      apply: (h) => ({
        ...h,
        revision: m,
        assetReferences: r,
        consistencyLocks: d
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = p, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: p };
  }
  upsertVoiceProfile(e) {
    const s = vp(e), a = [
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
    const o = Io(e, s), a = this.allocateNextRevision();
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
    const o = zd.parse(e), a = Vd.parse(s), n = this.getAuthoritativeProject(), r = o.fps, d = Math.max(1, Math.round(r)), c = n.nodeGraphs[0]?.id ?? null, p = In.find(
      (j) => j.id === o.recommendedLutId
    ), m = p && !n.luts.some((j) => j.id === p.id) ? [...n.luts, p] : [...n.luts], h = m.some(
      (j) => j.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, k = n.nodeGraphs.map((j) => ({
      ...j,
      nodes: j.nodes.map(
        (ae) => ae.kind === "lut_3d" ? { ...ae, params: { ...ae.params, lutId: h } } : ae
      )
    })), _ = ho[0], S = /* @__PURE__ */ new Map();
    for (const j of [..._.assets, ...n.assetReferences ?? []])
      S.set(j.id, j);
    const v = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && S.set(v, {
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
    for (const j of a.targetAssetIds)
      S.has(j) || S.set(j, {
        id: j,
        kind: "product_sku",
        name: `${a.targetBrandName} Asset (${j})`,
        description: `Locked target brand asset for ${a.targetBrandName}`,
        canonicalTraitTokens: [a.targetBrandName],
        referenceUris: [`ovs://assets/${j}.png`],
        framingAnchor: "product_hero"
      });
    const x = [...S.values()], B = /* @__PURE__ */ new Map();
    for (const j of n.consistencyLocks ?? [])
      B.set(j.id, j);
    for (const j of a.targetAssetIds) {
      const ae = `lock_brand_${j}`;
      B.set(ae, {
        id: ae,
        assetId: j,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    o.dominantPaletteHex.length > 0 && B.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const C = [...B.values()], w = ra({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), E = [
      ...(n.voiceProfiles ?? []).filter((j) => j.id !== w.id),
      w
    ], H = Io(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let U = 0;
    const l = o.shots.map((j) => {
      const ae = Math.max(1, Math.round(j.durationSec * d)), je = {
        id: `clip_rep_${j.shotIndex + 1}`,
        name: `${String(j.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${j.framing} (${j.cameraMotion})`,
        sourceRange: Ve(
          ue(0, r),
          ue(ae, r)
        ),
        timelineStart: ue(U, r),
        mediaRef: {
          uri: `ovs://replication/${o.id}/shot-${j.shotIndex + 1}.mov`,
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
          framing: j.framing,
          cameraMotion: j.cameraMotion,
          visualSummary: j.visualSummary,
          cutOnBeat: j.cutOnBeat,
          breakdownId: o.id
        }
      };
      return U += ae, je;
    }), se = Math.max(
      d,
      U > 0 ? U : Math.round(o.durationSec * d)
    ), O = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * d)
    ), K = [];
    let G = 0;
    for (let j = 0; j < se; j += O)
      K.push({
        id: `beat_rep_${G + 1}`,
        time: ue(j, r),
        strength: G % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(G / 4),
        beatIndex: G % 4,
        isDownbeat: G % 4 === 0
      }), G += 1;
    let me = 0;
    const ve = o.shots.map((j) => {
      const ae = Math.max(1, Math.round(j.durationSec * d)), Ce = {
        id: `cue_rep_${j.shotIndex + 1}`,
        range: Ve(
          ue(me, r),
          ue(ae, r)
        ),
        text: j.onScreenText ?? j.voiceoverLine ?? j.visualSummary
      };
      return me += ae, Ce;
    }), ke = n.tracks.map((j) => {
      if (j.id === "trk_v1" && l.length > 0)
        return { ...j, clips: l };
      if (j.kind === "audio" && j.clips.length > 0) {
        const ae = j.clips[0];
        return {
          ...j,
          name: `A1 Brand Bed (${Math.round(o.estimatedBpm)} BPM)`,
          clips: [
            {
              ...ae,
              timelineStart: ue(0, r),
              sourceRange: Ve(
                ue(0, r),
                ue(se, r)
              ),
              beatMarkers: K
            }
          ]
        };
      }
      return j.kind === "subtitle" && ve.length > 0 ? {
        ...j,
        clips: [
          Is.parse({
            ...j.clips[0] ?? {
              id: `clip_captions_${j.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: ue(0, r),
            sourceRange: Ve(
              ue(0, r),
              ue(se, r)
            ),
            subtitleCues: ve
          })
        ]
      } : j;
    }), ce = ia(x, C, {
      clipId: l[0]?.id
    }), Ee = ce.valid ? aa(ce, { tier: "builtin_baseline" }) : null, Be = this.allocateNextRevision(), L = {
      ...n,
      name: `${a.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: Be,
      settings: {
        ...n.settings,
        fps: r
      },
      luts: m,
      nodeGraphs: k,
      tracks: ke,
      selectedClipId: l[0]?.id ?? n.selectedClipId,
      playhead: ue(0, r),
      assetReferences: x,
      consistencyLocks: C,
      voiceProfiles: E,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: o,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => L
    }), this.publishedRevision = Be, this.playhead = L.playhead, this.selectedClipId = L.selectedClipId ?? null, this.lastCompiledReferencePack = Ee, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Ee,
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
    const s = this.getAuthoritativeProject(), o = ho.find((L) => L.id === e.assetPackId) ?? ho[0], a = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
    for (const L of [...o.assets, ...s.assetReferences ?? []])
      d.set(L.id, L);
    const c = /* @__PURE__ */ new Map();
    for (const L of [...o.locks, ...s.consistencyLocks ?? []])
      c.set(L.id, L);
    const p = [...d.values()], m = [...c.values()], h = await this.consistencyEngine.compile({
      assets: p,
      locks: m,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), k = ra({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), _ = [
      ...(s.voiceProfiles ?? []).filter((L) => L.id !== k.id),
      k
    ], S = Io(a, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? s.luts[0]?.id ?? null, x = v !== null ? In.find((L) => L.id === v) : void 0, B = x && !s.luts.some((L) => L.id === x.id) ? [...s.luts, x] : [...s.luts], C = v !== null && B.some((L) => L.id === v) ? s.nodeGraphs.map((L) => ({
      ...L,
      nodes: L.nodes.map(
        (j) => j.kind === "lut_3d" ? { ...j, params: { ...j.params, lutId: v } } : j
      )
    })) : s.nodeGraphs, w = s.settings.fps, E = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), H = na(E, r, 48e3), U = ca({
      samples: H,
      sampleRateHz: 48e3,
      fps: w
    }), l = s.tracks.map((L) => {
      if (L.kind !== "audio" || L.locked || L.clips.length === 0)
        return L;
      const j = L.clips[0];
      return {
        ...L,
        clips: [
          {
            ...j,
            beatMarkers: [...U.markers]
          },
          ...L.clips.slice(1)
        ]
      };
    }), se = e.creativeBrief.trim() || s.name;
    let O = {
      ...s,
      luts: B,
      nodeGraphs: C,
      tracks: l,
      assetReferences: p,
      consistencyLocks: m,
      voiceProfiles: _,
      audioMixSpec: {
        ...S,
        ducking: {
          ...S.ducking,
          dialogueTrackIds: [...S.ducking.dialogueTrackIds],
          bgmTrackIds: [...S.ducking.bgmTrackIds]
        }
      }
    };
    const K = O.tracks.find((L) => L.kind === "video");
    let G = 0;
    K && !K.locked && K.clips.length > 0 && (G = la(O, {
      trackId: K.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, O = da(O, {
      trackId: K.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: h.tier
    }));
    const me = O.tracks.find((L) => L.kind === "subtitle"), ve = O.tracks.find((L) => L.kind === "audio");
    if (me && !me.locked && me.clips[0] && ve?.clips[0]) {
      const L = se.split(/[.!?。\n]+/).map((ae) => ae.trim()).filter((ae) => ae.length > 0), j = bp({
        scriptLines: L.length > 0 ? L : [se],
        audioDurationSec: E,
        fps: w,
        videoTrackId: K?.id ?? "trk_v1",
        videoClipId: K?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ve.id,
        audioClipId: ve.clips[0].id
      });
      j.ok && (O = Ip(O, {
        trackId: me.id,
        clipId: me.clips[0].id,
        alignment: j
      }));
    }
    const ke = this.allocateNextRevision(), ce = {
      ...O,
      revision: ke
    };
    this.history.execute({
      label: `One-Click rough-cut (${h.tier}, ${a} LUFS)`,
      apply: () => ce
    }), this.publishedRevision = ke, this.lastCompiledReferencePack = h.pack;
    const Ee = {
      detectedBeats: U.markers.length,
      estimatedBpm: Math.round(U.estimatedBpm || r),
      snappedCuts: G,
      elapsedMs: Number(U.elapsedMs.toFixed(2)),
      tier: h.tier
    };
    this.lastBeatSnapReport = Ee, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Be = Ct(ce);
    return {
      ok: !0,
      tier: h.tier,
      referencePack: h.pack,
      beatReport: Ee,
      targetLufs: a,
      voiceProfileId: k.id,
      invariantsValid: Be.valid,
      message: `Rough-cut ready via ${h.tier} (${U.markers.length} beats, ${G} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), o = s.settings.fps, a = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, n = s.tracks.find((E) => E.kind === "video"), r = s.tracks.filter((E) => E.kind === "audio"), d = r[0], c = r.find((E) => E.locked), p = r.reduce(
      (E, H) => E + H.clips.reduce((U, l) => U + l.beatMarkers.length, 0),
      0
    );
    if (n?.locked || c)
      return this.lastTimelineError = n?.locked && c ? `视频轨「${n.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : n?.locked ? `目标视频轨「${n.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: p,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!d?.clips.some((E) => E.beatMarkers.length > 0);
    let h = s, k = p, _ = a, S = 0;
    if (!m || e.redetect) {
      const E = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), H = na(E, a, 48e3), U = ca({
        samples: H,
        sampleRateHz: 48e3,
        fps: o
      });
      k = U.markers.length, _ = Math.round(U.estimatedBpm || a), S = Number(U.elapsedMs.toFixed(2)), h = {
        ...h,
        tracks: h.tracks.map((l) => {
          if (l.kind !== "audio" || l.locked || l.clips.length === 0)
            return l;
          const se = l.clips[0];
          return {
            ...l,
            clips: [
              { ...se, beatMarkers: [...U.markers] },
              ...l.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = h.tracks.find((E) => E.kind === "video");
    let x = 0;
    v && !v.locked && v.clips.length > 0 && (x = la(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, h = da(h, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), C = {
      ...h,
      revision: B
    };
    this.history.execute({
      label: `Snap ${x} cuts to ${_} BPM beats`,
      apply: () => C
    }), this.publishedRevision = B;
    const w = {
      detectedBeats: k,
      estimatedBpm: _,
      snappedCuts: x,
      elapsedMs: S,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = w, this.lastTimelineError = null, this.emit(), w;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const s = this.getAuthoritativeProject(), o = Ls(s);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = ho[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...a.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...a.locks], d = await this.consistencyEngine.compile({
      assets: n,
      locks: r,
      target: { clipId: o.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof o.metadata?.visualSummary == "string" ? o.metadata.visualSummary : o.name), p = d.pack.promptConstraintBlock ? `${c}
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
      prompt: p,
      seed: d.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, k = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${o.id}`,
      apply: (_) => ({
        ..._,
        revision: k,
        assetReferences: n,
        consistencyLocks: r,
        tracks: _.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (v) => v.id !== o.id ? v : {
              ...v,
              takes: [...v.takes, h]
            }
          )
        }))
      })
    }), this.publishedRevision = k, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: o.id,
      takeId: m,
      tier: d.tier,
      referencePack: d.pack,
      promptInjected: p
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
    const s = eh(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = th(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), o = s.reports[ma];
    if (o) {
      const a = o.diagnostics.hostStatus, n = o.diagnostics.platform, r = o.diagnostics.version, d = o.diagnostics.aerenderPath, c = o.diagnostics.remoteNodeHealthy, p = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: p,
        platform: typeof n == "string" ? n : this.aeHostDiagnostics.platform,
        version: typeof r == "string" ? r : null,
        aerenderPath: typeof d == "string" ? d : null,
        remoteNodeHealthy: !!c,
        activeTier: p === "ready" ? "local_aerender" : "native_motion_webgpu"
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
    const a = this.getAuthoritativeProject(), n = o.targetClipId !== void 0 ? o.targetClipId : a.selectedClipId ?? null, r = o.targetTrackId ?? a.tracks.find((k) => k.clips.some((_) => _.id === n))?.id ?? a.tracks.find((k) => k.kind === "video")?.id, c = await new kp({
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
    }), p = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const k of c.results) {
      const _ = `take_${k.variant.id}`;
      if (m[k.variant.id] = {
        isMock: k.isMock,
        takeId: _,
        ...k.resolution ? {
          resolution: `${k.resolution.width}x${k.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: k.fallbackUsed
      }, k.variant.status === "succeeded" && n) {
        const S = Sp(k, c.batch, {
          takeId: _
        });
        p.push(
          Cp({
            take: S,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (k) => ({
        ...k,
        revision: h,
        generationBatches: [c.batch, ...k.generationBatches],
        tracks: n && p.length > 0 ? k.tracks.map((_) => ({
          ..._,
          clips: _.clips.map(
            (S) => S.id !== n ? S : {
              ...S,
              takes: [...S.takes, ...p]
            }
          )
        })) : k.tracks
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
    return Pp({
      template: e,
      hostDiscovery: mh(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, o = {}) {
    const a = this.getAuthoritativeProject(), n = typeof s == "string" ? fh(s, a) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        ma,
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
      const c = this.getAuthoritativeProject(), p = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: c.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: d.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = p.ok && p.applied ? 1 : 0, !p.ok || !p.applied ? (this.emit(), {
        ok: !1,
        output: d,
        roundTrip: p,
        error: p.ok ? "Round-trip proposal not applied" : p.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: d.provenance.compId,
        executionMode: d.provenance.executionMode,
        fidelity: d.provenance.fidelity,
        isMock: d.provenance.isMock,
        outputUri: d.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: d,
        roundTrip: p
      });
    } catch (r) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: r instanceof Error ? r.message : String(r)
      };
    }
  }
  commitAeRoundTrip(e) {
    const s = this.getAuthoritativeProject(), o = Tp({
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
                aeBridgeSchemaVersion: hh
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
    const r = ms(s, n);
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
      (s) => Pa(s, e)
    );
  }
  duplicateTimeline(e = Mt(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (o) => Ta(o, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return Mt(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (o) => Ma(o, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (o) => Ra(o, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => xa(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (o) => Wd(o, e, s)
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
      if (d instanceof ys)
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
    const s = ue(Math.max(0, e.value), e.rate);
    if (this.playhead.value === s.value && this.playhead.rate === s.rate)
      return;
    const o = this.allocateNextRevision();
    this.playhead = s, this.publishedRevision = o, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (s) => Qt(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => Qt(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => Qt(s, e, "locked")
    );
  }
  toggleTrackHidden(e) {
    return this.runTimelineMutation(
      `Toggle hidden on ${e}`,
      (s) => Qt(s, e, "hidden")
    );
  }
  isolateTrackVisibility(e) {
    return this.runTimelineMutation(
      `Isolate visibility on ${e}`,
      (s) => Mp(s, e)
    );
  }
  showAllHiddenTracks() {
    return this.runTimelineMutation(
      "Show all hidden tracks",
      (e) => Rp(e)
    );
  }
  toggleClipEnabled(e) {
    return this.runTimelineMutation(
      `Toggle clip enabled on ${e}`,
      (s) => xp(s, e)
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (o) => La(o, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => dh(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (o) => uh(o, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (o) => ph(o, e));
    if (s) {
      const o = Ls(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => En(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const o = this.history.current.settings.fps, a = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (n) => En(n, e, ue(a, o))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((p) => p.kind === "video").length + 1;
    let a = `trk_v${o}`, n = o;
    for (; e.tracks.some((p) => p.id === a); )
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
    for (let p = 0; p < e.tracks.length; p += 1)
      e.tracks[p].kind === "video" && (d = p + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${r.name}`,
      apply: (p) => {
        const m = [...p.tracks];
        return m.splice(d, 0, r), {
          ...p,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((p) => p.kind === "audio").length + 1;
    let a = `trk_a${o}`, n = o;
    for (; e.tracks.some((p) => p.id === a); )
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
    for (let p = 0; p < e.tracks.length; p += 1)
      e.tracks[p].kind === "audio" && (d = p + 1);
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${r.name}`,
      apply: (p) => {
        const m = [...p.tracks];
        return m.splice(d, 0, r), {
          ...p,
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
        const a = o.settings.fps, n = o.tracks.find((S) => S.id === e);
        if (!n)
          throw new ys(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new ys(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new ys(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
          throw new ys(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(s.durationFrames)
        );
        let d = Math.max(0, Math.round(s.atFrame)), c = o;
        if (s.mode === "append") {
          let S = 0;
          for (const v of n.clips)
            S = Math.max(
              S,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          d = S;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((v) => {
          const x = v.timelineStart.value, B = x + v.sourceRange.duration.value;
          return x < d + r && B > d;
        }) && (c = {
          ...o,
          tracks: o.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > d ? {
                ...x,
                timelineStart: ue(
                  x.timelineStart.value + r,
                  a
                )
              } : x)
            }
          )
        });
        const p = /* @__PURE__ */ new Set();
        for (const S of c.tracks)
          for (const v of S.clips) p.add(v.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let h = m, k = 2;
        for (; p.has(h); )
          h = `${m}_${k}`, k += 1;
        const _ = {
          id: h,
          name: s.label,
          sourceRange: Ve(
            ue(0, a),
            ue(r, a)
          ),
          timelineStart: ue(d, a),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Ve(
              ue(0, a),
              ue(r, a)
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
        return Fs(c, e, _);
      }
    );
  }
  moveClip(e, s, o, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${o.value}`,
      (n) => Oa(n, e, s, o, a)
    );
  }
  trimClip(e, s, o) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${o.value}`,
      (a) => bo(a, e, s, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => Bp(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => _p(s, e)
    );
  }
  upsertSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${s}`,
      (a) => wp(a, e, s, o)
    );
  }
  deleteSubtitleCue(e, s, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${s}`,
      (a) => Ap(a, e, s, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, o) {
    const a = Zd.parse(o), r = this.history.current.nodeGraphs.find((p) => p.id === e), d = r?.nodes.find(
      (p) => p.id === s && p.kind === "color_grade"
    );
    if (!r || !d || d.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${s}`,
      apply: (p) => ({
        ...p,
        revision: c,
        nodeGraphs: p.nodeGraphs.map(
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
    const r = o ? wa.parse(o) : void 0, d = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${s} transition (${r.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: d,
        tracks: c.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((m) => {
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
    const r = Na.parse(s), d = Da(r), c = $a.parse({
      ...d.defaultParams,
      ...o ?? {}
    }), p = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${r} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: p,
        tracks: m.tracks.map((h) => ({
          ...h,
          clips: h.clips.map((k) => k.id !== e ? k : {
            ...k,
            metadata: {
              ...k.metadata ?? {},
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
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), !0;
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
    const n = Ba.parse(s), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${n.presetId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((p) => p.id !== e ? p : {
            ...p,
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
    const n = qd.parse(s), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${n.templateId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((p) => p.id !== e ? p : {
            ...p,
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
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const r = Qd.parse(s), d = Ep(r), c = Jd.parse({
      ...d.defaultParams,
      ...o ?? {}
    }), p = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${r} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: p,
        tracks: m.tracks.map((h) => ({
          ...h,
          clips: h.clips.map((k) => k.id !== e ? k : {
            ...k,
            metadata: {
              ...k.metadata ?? {},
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
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), !0;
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
    const p = o !== null && !r.luts.some((h) => h.id === o) ? In.find((h) => h.id === o) : void 0;
    if (o !== null && !r.luts.some((h) => h.id === o) && !p)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (h) => ({
        ...h,
        revision: m,
        luts: p && !h.luts.some((k) => k.id === p.id) ? [...h.luts, p] : h.luts,
        nodeGraphs: h.nodeGraphs.map(
          (k) => k.id !== e ? k : {
            ...k,
            nodes: k.nodes.map(
              (_) => _.id === s && _.kind === "lut_3d" ? {
                ..._,
                params: { lutId: o, intensity: n }
              } : _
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
    ), c = this.allocateNextRevision(), p = (/* @__PURE__ */ new Date()).toISOString(), m = (h) => h.map((k) => ({
      ...k,
      clips: k.clips.map(
        (_) => _.id !== e ? _ : {
          ..._,
          metadata: {
            ..._.metadata ?? {},
            inspectParams: d
          }
        }
      )
    }));
    return this.history.execute({
      label: `Patch motion param ${s}`,
      apply: (h) => {
        const k = m(h.tracks), _ = h.activeTimelineId ?? h.timelines?.[0]?.id, S = h.timelines?.length ? h.timelines.map(
          (v) => v.id === _ ? {
            ...v,
            tracks: m(v.tracks),
            updatedAt: p
          } : v
        ) : h.timelines;
        return {
          ...h,
          revision: c,
          tracks: k,
          ...S ? { timelines: S } : {}
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  applyWave4Project(e, s = "去气口/字幕剪辑") {
    const o = this.allocateNextRevision(), a = Math.max(1, e.settings?.fps ?? this.playhead.rate ?? 24);
    let n = 0;
    for (const h of e.tracks)
      for (const k of h.clips) {
        const _ = Tt(k.timelineStart) + Tt(k.sourceRange.duration);
        _ > n && (n = _);
      }
    const r = Math.max(0, Tt(this.playhead)), d = n > 0 ? Math.max(0, n - 1 / a) : 0, c = Math.max(0, Math.min(r, d)), p = ue(Math.round(c * a), a), m = {
      ...e,
      revision: Math.max(o, e.revision),
      playhead: p
    };
    this.history.execute({
      label: s,
      apply: () => m
    }), this.playhead = p, this.selectedClipId && !m.tracks.some((h) => h.clips.some((k) => k.id === this.selectedClipId)) && (this.selectedClipId = m.selectedClipId ?? null), this.publishedRevision = m.revision, this.lastTimelineError = null, this.emit();
  }
  toggleNodeEnabled(e, s, o) {
    const n = this.history.current.nodeGraphs.find((p) => p.id === e), r = n?.nodes.find((p) => p.id === s);
    if (!n || !r)
      return !1;
    const d = o ?? !r.enabled;
    if (d === r.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${d ? "Enable" : "Bypass"} pass ${s}`,
      apply: (p) => ({
        ...p,
        revision: c,
        nodeGraphs: p.nodeGraphs.map(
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
    return jn(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const o = this.getAuthoritativeProject(), a = this.allocateNextRevision(), n = `exp_${e}_${o.exportManifests.length + 1}`, r = Dp(
      { ...o, revision: a },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), d = jn(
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
    const s = this.getAuthoritativeProject(), o = Xd(s, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const n = o.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = st[d], p = {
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
      label: `Bot 提案：${p.summaryZh}`,
      apply: (k) => {
        const _ = (k.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== n.patchId
        ), S = (k.botPresence ?? []).filter(
          (x) => x.botId !== m.botId
        ), v = (k.botActions ?? []).slice(-49);
        return {
          ...k,
          revision: h,
          updatedAt: r,
          pendingBotPatches: [..._, n],
          botPresence: [...S, m],
          botActions: [...v, p],
          ...k.orcaConnection ? {
            orcaConnection: {
              ...k.orcaConnection,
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
      (S) => S.patchId === e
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
      r = Yd(s, n, {
        timestamp: a
      });
    } catch (S) {
      const v = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = v, this.emit(), { ok: !1, error: v };
    }
    const d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = st[d], p = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: d,
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, m = this.allocateNextRevision(), h = r.pendingBotPatches ?? [], k = {
      ...r,
      revision: m,
      updatedAt: a,
      botPresence: (r.botPresence ?? []).filter(
        (S) => S.botId !== o.authorBotId && S.status !== "idle"
      ),
      botActions: [...(r.botActions ?? []).slice(-49), p],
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
      apply: () => k
    }), this.publishedRevision = m, this.lastTimelineError = null;
    const _ = ms(s, k);
    return _ && this.choreographer.startChoreography(
      _,
      this.resolveChoreographyActor(s, k, {
        botId: o.authorBotId
      }),
      !1
    ), this.syncChoreographerLiveState(k), this.emit(), { ok: !0 };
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
          ...(c.pendingBotPatches ?? []).filter((p) => p.patchId !== e),
          r
        ]
      })
    }), this.publishedRevision = d, this.emit(), r;
  }
  setBotPresence(e, s) {
    const o = e.map(
      (d) => eu.parse(d)
    ), a = s ? tu.parse(s) : void 0, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = su.parse({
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
    const s = ou.parse(e), o = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = n.tracks.find((S) => S.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", p = d[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: st["director-bot"].displayNameZh,
        colorHex: st["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${p}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: st["visual-grade-bot"].displayNameZh,
        colorHex: st["visual-grade-bot"].colorHex,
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
        displayNameZh: st["audio-beat-bot"].displayNameZh,
        colorHex: st["audio-beat-bot"].colorHex,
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
        displayNameZh: st["edit-export-bot"].displayNameZh,
        colorHex: st["edit-export-bot"].colorHex,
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
        targetAnchor: `clip:${p}`,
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
    ], k = this.allocateNextRevision(), _ = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: k,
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
        expectedRevision: k,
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
        expectedRevision: k,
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
      apply: (S) => ({
        ...S,
        name: o === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : o === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: k,
        updatedAt: r,
        botPresence: m,
        botActions: [...(S.botActions ?? []).slice(-46), ...h],
        pendingBotPatches: _
      })
    }), this.publishedRevision = k, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: _.map((S) => S.patchId),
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
      const c = s.includes("冷") || o.includes("cool"), p = s.includes("亮") || o.includes("bright");
      r = {
        patchId: n,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: a.revision,
        gradeParams: {
          temperature: c ? -0.3 : 0.36,
          exposure: p ? 0.35 : 0.16,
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
      const c = a.tracks.find((p) => p.kind === "video")?.clips[0] ?? null;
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
      schemaVersion: nu,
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
    const s = hs.parse(e);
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
    for (const S of o.pendingBotPatches ?? [])
      a.set(S.patchId, S);
    for (const S of e.pendingBotPatches ?? [])
      a.set(S.patchId, S);
    const n = /* @__PURE__ */ new Map();
    for (const S of o.botPresence ?? [])
      n.set(S.botId, S);
    for (const S of e.botPresence ?? [])
      n.set(S.botId, S);
    const r = /* @__PURE__ */ new Map();
    for (const S of o.botActions ?? [])
      r.set(S.id, S);
    for (const S of e.botActions ?? [])
      r.set(S.id, S);
    const d = this.adoptedExternalProposalIds.get(o.id), c = new Map(
      (o.pendingTimelineProposals ?? []).map((S) => [S.proposalId, S])
    );
    for (const S of e.pendingTimelineProposals ?? [])
      d?.has(S.proposalId) || c.set(S.proposalId, S);
    const p = new Map(
      (o.pendingNeedsMeCards ?? []).map((S) => [S.decisionId, S])
    );
    for (const S of e.pendingNeedsMeCards ?? [])
      p.set(S.decisionId, S);
    const m = s.preserveLocalTracks ? o.tracks : e.tracks.map((S) => {
      const v = o.tracks.find((C) => C.id === S.id);
      if (!v) return S;
      const x = new Set(S.clips.map((C) => C.id)), B = v.clips.filter(
        (C) => !x.has(C.id)
      );
      return B.length === 0 ? S : {
        ...S,
        clips: [...S.clips, ...B]
      };
    }), h = Math.max(e.revision, this.publishedRevision) + 1, k = hs.parse({
      ...s.preserveLocalTracks ? o : e,
      revision: h,
      tracks: m,
      botPresence: Array.from(n.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(p.values()),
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
    if (!this.hasMeaningfulExternalSyncDiff(o, k)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = k), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(o, k) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${h}`,
      apply: () => k
    }) : this.history.patchSnapshots((S) => S === o ? k : S), this.publishedRevision = h, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = k, this.projectLoadEpoch++, this.projectChatEpoch++);
    const _ = ms(o, k);
    _ && this.choreographer.startChoreography(
      _,
      this.resolveChoreographyActor(o, k),
      !1
    ), this.syncChoreographerLiveState(k), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return iu(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), o = au(s, e);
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
    }, r = ru(o, {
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
    let p = this.adoptedExternalProposalIds.get(o.id);
    p || (p = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(o.id, p)), p.add(e), c.selectedClipId !== o.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null;
    const m = ms(o, c);
    return m && this.choreographer.startChoreography(
      m,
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
    const o = cu.parse(e), a = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        updatedAt: n,
        permissionMode: o
      })
    }), this.publishedRevision = a, this.emit(), !(o === "generate_without_asking" || o === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(o)).then(() => {
      }) : Promise.resolve();
    const d = this.getAuthoritativeProject().id, c = this.projectChatEpoch, p = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(d, c)) return !1;
        const k = this.getAuthoritativeProject().permissionMode;
        return k === "generate_without_asking" || k === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(o)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const h = [...this.getCollaborationRoom().messages];
      for (const k of h) {
        if (!m()) break;
        const _ = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === k.messageId
        ), S = _?.turnTrace?.actionExecution;
        if (!_ || !S || (_.messageId.startsWith("msg_orca_history_") || _.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(_.messageId)) continue;
        if ((S.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          _.messageId,
          s,
          m
        ), !m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === k.messageId
        ), B = x?.turnTrace?.actionExecution;
        if (x && B?.pendingActions && mt(B) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(d, B.batchKey),
          x
        ) && (!B.pendingActions.some(
          (w) => w.type === "import_local_media"
        ) || s?.importMedia || s?.prepareMedia))
          try {
            await this.applyChatActions(
              x,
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
    return this.autonomousDrainQueue = p.catch(() => {
    }), p;
  }
  async drainPendingMediaAuthorizationsForMessage(e, s, o) {
    if (!s.prepareMedia) return;
    const a = this.getAuthoritativeProject(), n = a.collaborationRoom?.messages.find((c) => c.messageId === e), r = n?.turnTrace?.actionExecution;
    if (!n || !r || !r.pendingMediaAuthorizations?.length) return;
    const d = this.collectMessageBatchLockKeys(a.id, n, r.batchKey);
    if (this.tryAcquireBatchLocks(d))
      try {
        const c = [...r.pendingMediaAuthorizations ?? []];
        for (const p of c) {
          if (!o()) break;
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((S) => S.messageId === e), h = m?.turnTrace?.actionExecution;
          if (!m || !h || !h.pendingMediaAuthorizations?.some((S) => S.requestId === p.requestId))
            continue;
          const k = {
            type: "import_local_media",
            filePath: p.filePath,
            targetTrack: p.targetTrack,
            startFrame: p.startFrame,
            startSec: p.startSec,
            title: p.title,
            ...p.replaceTrack !== void 0 ? { replaceTrack: p.replaceTrack } : {}
          }, _ = (S, v = !0) => {
            const x = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, C = B.turnTrace?.actionExecution ?? h, w = v ? (C.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== p.requestId) : C.pendingMediaAuthorizations ?? [], E = (C.pendingActions?.length ?? 0) + w.length;
            this.commitChatActions(x, B, {
              ...C,
              pendingMediaAuthorizations: w,
              proposalCount: E,
              skippedCount: C.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...C.warnings ?? [], S])],
              status: C.appliedCount > 0 ? "applied" : E > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const S = await s.prepareMedia(k, h.batchKey).catch((v) => ({
              error: v instanceof Error ? v.message : "无法核验本机素材。"
            }));
            if (!o()) break;
            if ("error" in S) {
              _(S.error, !0);
              continue;
            }
            if ("ready" in S && S.ready && s.importMedia) {
              const v = await s.importMedia(S.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!o()) break;
              if (!v.ok) {
                _(v.error, !0);
                continue;
              }
              const x = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((l) => l.messageId === m.messageId) ?? m, C = B.turnTrace?.actionExecution ?? h;
              if (!C.pendingMediaAuthorizations?.some((l) => l.requestId === p.requestId))
                continue;
              const w = Sn(
                x,
                [{ action: { ...k, filePath: S.filePath }, media: v.media }],
                p.requestId
              ), E = Ct(w.project);
              if (!w.appliedCount || !E.valid) {
                _(
                  w.warnings[0] ?? E.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (C.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== p.requestId
              ), U = (C.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(w.project, B, {
                ...C,
                pendingMediaAuthorizations: H,
                proposalCount: U,
                appliedCount: C.appliedCount + w.appliedCount,
                summaryZh: w.summaryZh,
                status: "applied"
              });
            }
          } catch (S) {
            o() && _(S instanceof Error ? S.message : "无法导入本机素材。", !0);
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
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, ea(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), o = lu.parse({
      ...s.budgetGuard ?? du,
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
    const s = this.getAuthoritativeProject(), o = uu.parse({
      ...s.modelPoolConfig ?? wn,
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
    const o = this.getAuthoritativeProject().modelPoolConfig ?? wn;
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
      (n) => pu({
        ...n,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), o = hu.parse({
      ...s.autoApprovePolicy ?? mu,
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
    const s = this.getAuthoritativeProject(), o = fu(s, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const a = o.needsMeCard, n = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = hs.parse({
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
    const s = this.getAuthoritativeProject(), o = ta(s, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!o.ok) {
      if (o.replannedProposal && (this.activeExecutionPlan = o.replannedProposal), o.needsMeCard) {
        const h = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${o.code})`,
          apply: (k) => ({
            ...k,
            revision: h,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(k.pendingNeedsMeCards ?? []).filter(
                (_) => _.planId !== e.plan.planId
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
        apply: (k) => ({
          ...k,
          revision: h,
          updatedAt: a,
          pendingNeedsMeCards: (k.pendingNeedsMeCards ?? []).filter(
            (_) => _.planId !== e.plan.planId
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
    }, c = ta(r, {
      plan: d,
      action: "approve_plan",
      timestampIso: a
    }), p = c.ok && !c.cancelled ? c.approvedPlan : d, m = c.ok && !c.cancelled ? c.approvalToken : o.approvalToken;
    return this.activeExecutionPlan = p, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${p.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = n, this.emit(), {
      ...o,
      approvedPlan: p,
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
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const r = o.get(n.stepId) ?? e(n, s.find((p) => p.stepId === n.stepId));
      o.set(n.stepId, r);
      const { result: d, ledger: c } = await r;
      return c && a.set(n.stepId, c), d;
    }, a);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, a = this.getAuthoritativeProject(), n = await gu(a, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return n;
    const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const h of a.stepFingerprintCache ?? [])
      c.set(h.fingerprintSha256, h);
    for (const h of n.newCacheEntries)
      c.set(h.fingerprintSha256, h);
    const p = (a.pendingNeedsMeCards ?? []).filter(
      (h) => h.planId !== o.planId
    ), m = n.needsMeCard ? [...p, n.needsMeCard] : p;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (h) => ({
        ...h,
        revision: r,
        updatedAt: d,
        permissionMode: n.nextPermissionMode,
        costLedger: [...h.costLedger ?? [], ...n.newLedgerEntries.map((k) => s?.get(k.stepId) ?? k)],
        cycleSpentUsd: Number(
          (Math.max(
            h.cycleSpentUsd ?? 0,
            ea(h.costLedger)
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
        fingerprintSha256: yn({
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
        fingerprintSha256: yn({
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
        fingerprintSha256: yn({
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
    ), n = a && e.length === 1 ? yu(o, a, e[0], s) : vu(o, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    }, p = [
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
        conflictSessions: p,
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
    const s = this.getAuthoritativeProject(), o = bu(s, e);
    if (!o.ok) {
      if (o.needsMeCard) {
        const c = this.allocateNextRevision(), p = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${o.code})`,
          apply: (m) => ({
            ...m,
            revision: c,
            updatedAt: p,
            conflictSessions: (m.conflictSessions ?? []).map(
              (h) => h.conflictId === e.conflictId && h.status !== "resolved" ? {
                ...h,
                baseRevision: c,
                sourcePatches: h.sourcePatches.map((k) => ({
                  ...k,
                  expectedRevision: c
                })),
                candidates: h.candidates.map((k) => ({
                  ...k,
                  patchPayload: {
                    ...k.patchPayload,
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
    const s = this.getAuthoritativeProject(), o = Iu(s, e);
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
    const s = ku.parse(e), o = this.getAuthoritativeProject(), a = o.pendingNeedsMeCards ?? [], n = a.findIndex((m) => m.decisionId === s.decisionId), r = n >= 0 ? a.map((m, h) => h === n ? s : m) : [...a, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), p = o.id;
    this.history.patchSnapshots((m) => m.id !== p ? m : {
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
    return s.collaborationRoom ? s.collaborationRoom : Pt(
      e.length > 0 ? e : Nt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const o = this.getAuthoritativeProject(), a = o.collaborationRoom ?? Pt(
      Nt(o.defaultResponderBotId),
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
    const o = this.getAuthoritativeProject(), a = o.collaborationRoom, n = { ...Pt(
      s,
      a?.messages,
      a?.defaultResponderBotId ?? o.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: d } = n, c = this.allocateNextRevision(), p = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === o.id ? {
      ...m,
      revision: c,
      updatedAt: p,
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
    let a = this.messageActionPayloads.get(e);
    a || (a = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, a)), a.set(s, o);
  }
  getMessageActionPayload(e, s, o) {
    const a = o?.get(s.messageId);
    if (a) return a;
    const n = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (n) return n;
    const r = fo(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return fo(lo(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, o, a = !1) {
    if (!ut(o) || o.senderType !== "bot")
      return;
    const n = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), r = pt(o), d = o.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), p = a ? uo(
      o.senderType,
      o.senderId,
      lo(o.content).displayText || o.content
    ) : void 0, m = s.filter((h) => {
      if (h.messageId === o.messageId || c?.has(h.messageId) || h.senderType !== "bot" || h.senderId !== o.senderId || Ot(h) || ut(h) || !Tn(h)) return !1;
      const k = h.turnTrace?.turnId;
      if (!!(k && !k.startsWith("side_") && !k.startsWith("msg_orca_history_"))) {
        if (k !== d) return !1;
      } else if (!gs(r, pt(h)) || a && p && uo(
        h.senderType,
        h.senderId,
        lo(h.content).displayText || h.content
      ) !== p)
        return !1;
      return (Date.parse(h.createdAtIso) || 0) >= n - jt;
    });
    if (m.length !== 0)
      return m.find((h) => (Date.parse(h.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, s = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const a = e.map((h) => St.parse(h)), n = this.getCollaborationRoom(s), r = this.getAuthoritativeProject().id, d = [];
    for (const h of a) {
      if (ut(h) && h.turnTrace?.state === "working") {
        const k = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...n.messages, ...d],
          h
        );
        if (k) {
          this.markTerminalHistoryPaired(r, k.messageId), this.recordConvergedLinks(r, [{
            fromId: h.messageId,
            fromTurnId: h.turnTrace?.turnId,
            toId: k.messageId,
            toTurnId: k.turnTrace?.turnId,
            fromBatchKey: ht(h),
            toBatchKey: ht(k)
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
    }, p = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return o ? this.history.execute({
      label: "追加协作消息",
      apply: (h) => ({
        ...h,
        revision: p,
        updatedAt: m,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((h) => {
      if (h.id !== r) return h;
      const k = h.collaborationRoom ?? Pt(s, [], h.defaultResponderBotId);
      return {
        ...h,
        updatedAt: m,
        revision: p,
        collaborationRoom: { ...k, messages: [...k.messages, ...d] }
      };
    }), this.publishedRevision = p, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const s = (o) => o.map(({ botId: a, state: n, activeSummary: r, activeChatId: d, activeChatIds: c, activeSessionCount: p, lastActivityAtIso: m }) => ({
      botId: a,
      state: n,
      activeSummary: r,
      activeChatId: d,
      activeChatIds: c,
      activeSessionCount: p,
      hasActivityIso: !!m
    }));
    JSON.stringify(s(this.teamLiveStatus)) !== JSON.stringify(s(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  recordInterruptedSignature(e, s) {
    let o = this.interruptedSignaturesByProject.get(e);
    o || (o = /* @__PURE__ */ new Map(), this.interruptedSignaturesByProject.set(e, o)), o.set(s.messageId, Mn(s));
  }
  getConfirmedLiveChatIds(e) {
    if (e !== void 0)
      return new Set(Array.from(e, (o) => ze(o)).filter(Boolean));
    const s = new Set(this.lastActiveWorkingChatIds);
    for (const o of this.teamLiveStatus)
      if (o.state === "working" || o.state === "waiting" || o.state === "blocked") {
        const a = ze(o.activeChatId);
        a && s.add(a);
        for (const n of o.activeChatIds ?? []) {
          const r = ze(n);
          r && s.add(r);
        }
      }
    return s;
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
      const p = o.messages.find((m) => m.messageId === d);
      if (p) return p;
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
      let p = a.get(d);
      p || (p = /* @__PURE__ */ new Set(), a.set(d, p)), p.add(r);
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
    const a = o?.turnTrace?.actionExecution, n = a?.status, r = mt(a);
    if (n === "skipped" || n === "undone" || n === "applied" && !r)
      return !0;
    const d = e.collaborationRoom?.executedActionBatchKeys;
    return !!(d?.length && n !== "proposed" && !r && s.some((c) => d.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const o = this.getAuthoritativeProject(), a = this.getCollaborationRoom(), n = o.tracks.flatMap(
      (P) => P.clips.map(($) => $.mediaRef.uri)
    ), r = (P) => P.messageId.startsWith("msg_orca_history_") || !!P.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (P) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(P.messageId))
        return !0;
      if (P.senderType !== "bot" || !P.content.trim()) return !1;
      const $ = P.turnTrace?.state;
      if (!($ === void 0 || $ === "done" || $ === "blocked" || $ === "interrupted")) return !1;
      const q = pt(P), Q = Date.parse(P.createdAtIso) || 0, J = P.turnTrace?.turnId, ge = !!(J && !J.startsWith("side_") && !J.startsWith("msg_orca_history_"));
      return a.messages.some((X) => {
        if (X.senderType !== "bot" || X.senderId !== P.senderId || !ut(X)) return !1;
        const oe = pt(X), ne = X.turnTrace?.startedAtMs ?? (Date.parse(X.createdAtIso) || 0);
        if (X.turnTrace?.state === "working")
          return ge ? J === X.turnTrace?.turnId : gs(oe, q) && ne <= Q + jt;
        if (X.turnTrace?.state === "done") {
          const ee = X.turnTrace.completedAtMs ?? (Date.parse(X.createdAtIso) || ne);
          return gs(oe, q) && ne <= Q + jt && Q <= ee + ba;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
    for (const P of e) {
      P.turnTrace?.turnId && c.set(P.messageId, P.turnTrace.turnId);
      const $ = P.senderType === "bot" ? "assistant" : P.senderType, z = $ === "assistant" ? vn($, P.content) : null, q = !!(P.readOnlySideChat || P.turnTrace?.turnId?.startsWith("side_")), Q = !r(P) || d(P), J = !q && Q && z && z.actions.length === 0 && z.warnings.length === 0 ? bn(z.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], ge = P.turnTrace?.actionExecution?.pendingActions?.length ? P.turnTrace.actionExecution.pendingActions : z?.actions.length ? z.actions : J, X = fo(ge);
      X && p.set(P.messageId, X);
    }
    const m = e.flatMap(({ turnTrace: P, ...$ }) => {
      const z = $.senderType === "bot" ? "assistant" : $.senderType, q = $.orcaChatId ?? P?.orcaChatId, Q = q ? { orcaChatId: q } : {}, J = {
        ...q ? { orcaChatId: q } : {},
        ...P?.orcaChatTitle ? { orcaChatTitle: P.orcaChatTitle } : {},
        ...P?.orcaChatEnvironment ? { orcaChatEnvironment: P.orcaChatEnvironment } : {}
      };
      if (!!($.readOnlySideChat || P?.turnId?.startsWith("side_"))) {
        const ee = vn(z, $.content)?.content?.trim();
        if (!ee) return [];
        const pe = P ? {
          turnId: P.turnId,
          state: P.state,
          toolCalls: P.toolCalls,
          ...P.thinkingSummary ? { thinkingSummary: P.thinkingSummary } : {},
          ...P.activitySteps?.length ? { activitySteps: P.activitySteps } : {},
          ...P.intermediateMedia?.length ? { intermediateMedia: P.intermediateMedia } : {},
          ...P.startedAtMs !== void 0 ? { startedAtMs: P.startedAtMs } : {},
          ...P.completedAtMs !== void 0 ? { completedAtMs: P.completedAtMs } : {},
          ...P.agentStatusDetail ? { agentStatusDetail: P.agentStatusDetail } : {},
          ...J
        } : void 0;
        return [St.parse({
          ...$,
          ...Q,
          readOnlySideChat: !0,
          content: ee,
          ...pe ? { turnTrace: pe } : {}
        })];
      }
      if (z === "assistant" && s?.proposeActions) {
        const ne = vn(z, $.content), ee = P?.actionExecution?.pendingActions ?? ne?.actions ?? [], pe = P?.actionExecution?.warnings ?? ne?.warnings ?? [], _e = { ...$, turnTrace: P }, Xe = !r(_e) || d(_e), Ye = ne && Xe && ee.length === 0 && pe.length === 0 ? bn(ne.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], ft = ee.length > 0 ? ee : Ye;
        if (ne && (ft.length || pe.length)) {
          const et = {
            batchKey: vs($.messageId, $.messageId),
            appliedCount: 0,
            skippedCount: pe.length,
            proposalCount: ft.length,
            summaryZh: ft.length ? "待确认提案" : "未应用时间轴动作",
            status: ft.length ? "proposed" : "skipped",
            warnings: pe,
            pendingActions: ft
          };
          return [St.parse({
            ...$,
            ...Q,
            roomMessageId: ne.roomMessageId ?? $.roomMessageId,
            content: ne.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: P?.turnId ?? $.messageId,
              state: P?.state ?? "done",
              toolCalls: P?.toolCalls ?? [],
              ...J,
              actionExecution: et
            }
          })];
        }
      }
      const X = Su(z, $.content);
      if (!X) return [];
      const oe = !!(P && (q || P.state === "working"));
      return [St.parse({
        ...$,
        ...Q,
        ...X,
        ...oe ? { turnTrace: { ...P, ...J } } : {}
      })];
    });
    if (m.length === 0) return;
    const h = this.getAuthoritativeProject(), k = h.id, _ = this.projectLoadEpoch, S = this.getCollaborationRoom(), v = (P) => {
      const $ = this.getMessageActionPayload(k, P, p);
      return uo(
        P.senderType,
        P.senderId,
        $ ? JSON.stringify([P.content, $]) : P.content
      );
    }, x = ({ senderType: P, senderId: $, content: z }) => uo(P, $, z), B = ({ senderType: P, senderId: $, roomMessageId: z }) => z && `${P}:${$}:${z.toLowerCase()}`, C = new Map(m.map((P) => [P.messageId, P])), w = new Map(S.messages.map((P) => [P.messageId, P])), E = S.messages.filter((P) => P.turnTrace?.state !== "working"), H = new Set(E.map(B)), U = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), K = (P, $, z) => {
      const q = P.get($);
      q ? q.push(z) : P.set($, [z]);
    };
    for (const P of E) {
      const $ = v(P), z = x(P);
      if (K(U, $, P), K(l, z, P), !P.roomMessageId || P.readOnlySideChat) {
        const q = !!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(k, P, p));
        q || K(se, $, P), (P.readOnlySideChat || !q) && K(O, z, P);
      }
    }
    const G = (P, $) => {
      if ($.senderType !== "bot" || !$.content.trim() || $.senderId !== P.senderId) return !1;
      const z = pt(P), q = pt($), Q = P.turnTrace?.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), J = Date.parse($.createdAtIso) || 0, ge = Ot($), X = Tn($);
      if (ut(P)) {
        if (!X || ge && (!z || q !== z)) return !1;
        const ne = $.messageId.startsWith("vg_bot_") ? $.messageId.slice(7) : void 0, ee = $.turnTrace?.turnId ?? c.get($.messageId) ?? ne;
        return ee && !ee.startsWith("side_") && !ee.startsWith("msg_orca_history_") ? ee === P.turnTrace?.turnId : gs(z, q) && Q <= J + jt;
      }
      if (ge) {
        if (!X && $.turnTrace?.state !== "working") return !1;
        const ne = !!($.turnTrace?.turnId && $.turnTrace.turnId === P.turnTrace?.turnId);
        return (z && q ? z === q : !z && !q || ne) && Q <= J + jt;
      }
      return X ? (!!(z && q) && z === q || x($) === x(P)) && Q <= J + jt : !1;
    }, me = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Set(), Be = [], L = [], j = (P) => {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || w.has(P.messageId) || !P.messageId.startsWith("msg_orca_history_") && !P.messageId.startsWith("msg_orca_side_"))
        return !1;
      const $ = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), z = pt(P), q = ze(z);
      return S.messages.some((Q) => {
        if (Q.senderType !== "bot" || Q.senderId !== P.senderId) return !1;
        const J = Q.turnTrace?.state;
        if (!(J === "done" || J === "interrupted" || J === "blocked" && Q.turnTrace?.completedAtMs !== void 0)) return !1;
        const X = pt(Q), oe = ze(X);
        return gs(X, z) || !!oe && oe === q ? (Q.turnTrace?.completedAtMs ?? (Date.parse(Q.createdAtIso) || 0)) >= $ - jt : !1;
      });
    };
    for (const P of m) {
      if (j(P)) {
        ce.add(P.messageId), ke.add(P.messageId);
        continue;
      }
      const $ = w.get(P.messageId);
      if ($ && $.turnTrace?.state !== "working") {
        ce.add(P.messageId);
        continue;
      }
      const z = B(P);
      if (z && H.has(z)) {
        ce.add(P.messageId);
        continue;
      }
      const q = Date.parse(P.createdAtIso) || 0, Q = v(P), J = x(P), ge = this.getMessageActionPayload(k, P, p), X = z ? [
        ...se.get(Q) ?? [],
        ...ge ? [] : O.get(J) ?? []
      ] : [
        ...U.get(Q) ?? [],
        ...P.readOnlySideChat ? l.get(J) ?? [] : []
      ];
      if (X.length > 0) {
        const ee = S.messages.find((pe) => {
          if (pe.senderType !== "bot" || pe.turnTrace?.state !== "working" || C.has(pe.messageId) || Ee.has(pe.messageId) || !ut(pe) && !Ot(pe) || !G(pe, P)) return !1;
          const _e = pe.turnTrace.startedAtMs ?? (Date.parse(pe.createdAtIso) || 0);
          return q < _e ? !1 : X.every((Xe) => {
            const Ye = Xe.turnTrace?.completedAtMs ?? (Date.parse(Xe.createdAtIso) || 0);
            return Ye < _e && q > Ye || this.isTerminalHistoryMessagePaired(k, Xe.messageId);
          });
        });
        if (!ee) {
          ce.add(P.messageId);
          continue;
        }
        Ee.add(ee.messageId);
      }
      if (!Tn(P) || Ot(P)) continue;
      const oe = pt(P), ne = E.find((ee) => {
        if (ee.senderType !== "bot" || ee.senderId !== P.senderId || Ot(ee) || ee.turnTrace?.state !== "done" || !ut(ee) || ee.roomMessageId && P.roomMessageId && ee.roomMessageId.toLowerCase() !== P.roomMessageId.toLowerCase() || this.getMessageActionPayload(k, ee, p) !== ge) return !1;
        const _e = pt(ee), Xe = ee.turnTrace.startedAtMs ?? (Date.parse(ee.createdAtIso) || 0), Ye = ee.turnTrace.completedAtMs ?? (Date.parse(ee.createdAtIso) || Xe);
        return x(ee) !== J || !gs(_e, oe) || Xe > q + jt || q > Ye + ba ? !1 : !S.messages.some((Oe) => {
          if (Oe.senderType !== "bot" || Oe.turnTrace?.state !== "working" || C.has(Oe.messageId) || !ut(Oe) && !Ot(Oe)) return !1;
          const et = Oe.turnTrace.startedAtMs ?? (Date.parse(Oe.createdAtIso) || 0);
          return et > Ye && q >= et && G(Oe, P);
        });
      });
      if (ne) {
        ke.add(P.messageId), ce.add(P.messageId), this.markTerminalHistoryPaired(k, P.messageId);
        const ee = ht(ne), pe = ht(P);
        L.push({
          fromId: P.messageId,
          fromTurnId: P.turnTrace?.turnId,
          toId: ne.messageId,
          toTurnId: ne.turnTrace?.turnId,
          fromBatchKey: pe,
          toBatchKey: ee
        }), this.isConvergedBatchSettled(h, [ee], ne) && Be.push(pe);
      }
    }
    const ae = /* @__PURE__ */ new Set();
    for (const P of S.messages) {
      if (P.senderType !== "bot" || P.turnTrace?.state !== "working" || C.has(P.messageId)) continue;
      const $ = ut(P);
      if (!Ot(P) && !$) continue;
      const z = P.turnTrace.startedAtMs ?? (Date.parse(P.createdAtIso) || 0), q = m.filter((J) => {
        if (ce.has(J.messageId)) return !1;
        if ($) {
          const ge = J.turnTrace?.turnId ?? c.get(J.messageId);
          if (!!!(ge && !ge.startsWith("side_") && !ge.startsWith("msg_orca_history_")) && ae.has(J.messageId))
            return !1;
        }
        return G(P, J);
      }), Q = q.find((J) => (Date.parse(J.createdAtIso) || 0) >= z) ?? q[0];
      Q && (me.add(P.messageId), ve.add(Q.messageId), this.markTerminalHistoryPaired(k, Q.messageId), $ && ae.add(Q.messageId), L.push({
        fromId: P.messageId,
        fromTurnId: P.turnTrace?.turnId,
        toId: Q.messageId,
        toTurnId: Q.turnTrace?.turnId,
        fromBatchKey: ht(P),
        toBatchKey: ht(Q)
      }));
    }
    this.recordConvergedLinks(k, L);
    const Ce = me.size > 0 ? S.messages.filter((P) => !me.has(P.messageId)) : S.messages, je = new Map(Ce.map((P) => [P.messageId, P])), Ae = new Set(Ce.map(({ messageId: P }) => P)), ot = new Set(Ce.map(B)), We = new Set(Ce.map(v)), nt = new Set(Ce.map(x)), Re = new Set(
      Ce.flatMap((P) => {
        if (P.roomMessageId && !P.readOnlySideChat) return [];
        if (!!(P.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(k, P, p)) && !P.readOnlySideChat) return [];
        const z = [v(P)];
        return P.readOnlySideChat && z.push(x(P)), z;
      })
    ), ko = this.getConfirmedLiveChatIds(s?.activeWorkingChatIds), $t = /* @__PURE__ */ new Map(), ks = m.filter((P) => {
      if (ke.has(P.messageId)) return !1;
      const $ = je.get(P.messageId);
      if ($) {
        if ($.turnTrace?.state === "interrupted" && P.turnTrace?.state === "working") {
          const X = ze(
            P.orcaChatId ?? P.turnTrace?.orcaChatId ?? $.orcaChatId ?? $.turnTrace?.orcaChatId
          ), oe = this.activePendingMessageIds.has($.messageId) || !!(X && ko.has(X)), ne = Mn(P), ee = Mn($), pe = this.interruptedSignaturesByProject.get(k)?.get($.messageId);
          if (!oe && (ne === ee || pe !== void 0 && ne === pe))
            return !1;
        }
        return kh($, P) || (this.interruptedSignaturesByProject.get(k)?.delete($.messageId), $t.set(P.messageId, P)), !1;
      }
      const z = B(P), q = v(P), Q = x(P), J = !!this.getMessageActionPayload(k, P, p), ge = ve.has(P.messageId);
      return Ae.has(P.messageId) || z && ot.has(z) || !ge && (z ? Re.has(q) || !J && Re.has(Q) : We.has(q) || P.readOnlySideChat && nt.has(Q)) ? !1 : (Ae.add(P.messageId), ot.add(z), We.add(q), nt.add(Q), (!z || P.readOnlySideChat) && (Re.add(q), P.readOnlySideChat && Re.add(Q)), !0);
    });
    for (const P of [...ks, ...$t.values()])
      this.recordMessageActionPayload(
        k,
        P.messageId,
        this.getMessageActionPayload(k, P, p)
      );
    if (ks.length || $t.size > 0 || me.size > 0 || Be.length > 0) {
      const P = this.allocateNextRevision(), $ = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((z) => {
        if (z.id !== k) return z;
        const q = z.collaborationRoom ?? Pt(
          Nt(z.defaultResponderBotId),
          [],
          z.defaultResponderBotId
        ), Q = me.size > 0 ? q.messages.filter((oe) => !me.has(oe.messageId)) : q.messages, ge = [...$t.size > 0 ? Q.map((oe) => $t.get(oe.messageId) ?? oe) : Q, ...ks].map((oe) => ({
          message: oe,
          timestamp: Date.parse(oe.createdAtIso) || 0
        }));
        ge.sort((oe, ne) => oe.timestamp - ne.timestamp);
        const X = Be.length > 0 ? [.../* @__PURE__ */ new Set([...q.executedActionBatchKeys ?? [], ...Be])] : q.executedActionBatchKeys;
        return {
          ...z,
          revision: P,
          updatedAt: $,
          collaborationRoom: {
            ...q,
            ...X ? { executedActionBatchKeys: X } : {},
            messages: ge.map(({ message: oe }) => oe)
          }
        };
      }), Be.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = P, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const Ss = () => this.isCurrentProject(k, _) && (s.isCurrent?.() ?? !0);
    for (const { messageId: P, turnTrace: $, readOnlySideChat: z } of m) {
      if (!Ss()) break;
      if (z || $?.turnId?.startsWith("side_") || !mt($?.actionExecution)) continue;
      const Q = this.getCollaborationRoom().messages.find((_e) => _e.messageId === P);
      if (!Q) continue;
      const J = Q.turnTrace?.actionExecution;
      if (!mt(J) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(k, J?.batchKey ?? "", ht(Q)),
        Q
      )) continue;
      const ge = !!J?.pendingActions?.some(({ type: _e }) => _e === "import_local_media"), X = P.startsWith("msg_orca_history_") || !!$?.turnId?.startsWith("msg_orca_history_"), oe = ve.has(P) || !!this.pairedTerminalHistoryIds.get(k)?.has(P), ne = X && !oe;
      if (ne && !ge)
        continue;
      const ee = ne ? J.pendingActions.filter(({ type: _e }) => _e === "import_local_media") : J.pendingActions, pe = !ne && (ge ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Q,
        J,
        ee,
        pe ? s.importMedia : void 0,
        s.prepareMedia,
        !pe,
        Ss
      );
    }
  }
  async receiveChatActionReply(e, s, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const a = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && ut(e) && !a.collaborationRoom?.messages.some((U) => U.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      a.id,
      a.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(a.id, n.messageId));
    const r = !!(n && n.messageId !== e.messageId), d = vs(e.turnTrace.turnId, e.messageId), c = n ? ht(n) : void 0;
    this.recordConvergedLinks(a.id, r && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: d,
      toBatchKey: c
    }] : []);
    const p = this.collectConvergedBatchKeys(a.id, d, c);
    if (this.isConvergedBatchSettled(a, p, n)) return !0;
    const { displayText: m, actions: h, warnings: k } = lo(e.content), _ = h.length === 0 && k.length === 0 ? bn(m, {
      permissionMode: a.permissionMode,
      existingUris: a.tracks.flatMap((U) => U.clips.map((l) => l.mediaRef.uri))
    }) : h, S = fo(_);
    if (!_.length && !k.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = r && c ? c : d, x = a.permissionMode === "plan_only", B = x ? _ : _.filter((U) => U.type === "propose_ai_generation"), C = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: k.length,
      proposalCount: B.length,
      summaryZh: B.length ? "待确认提案" : "未应用时间轴动作",
      status: B.length ? "proposed" : "skipped",
      warnings: k,
      pendingActions: B
    }, w = r && n ? n : e, E = w.turnTrace ?? e.turnTrace, H = {
      ...w,
      content: m || (r ? w.content : "已收到时间轴动作。"),
      turnTrace: {
        ...E,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : E.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.intermediateMedia ? { intermediateMedia: e.turnTrace.intermediateMedia } : {},
        ...e.turnTrace.needMeSnapshots ? { needMeSnapshots: e.turnTrace.needMeSnapshots } : {},
        ...e.turnTrace.thinkingSummary !== void 0 ? { thinkingSummary: e.turnTrace.thinkingSummary } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: C
      }
    };
    return this.recordMessageActionPayload(a.id, H.messageId, S), r && this.recordMessageActionPayload(a.id, e.messageId, S), !x || o ? this.applyChatActions(H, C, _, s, o, x) : (this.commitChatActions(a, H, C), !0);
  }
  async adoptChatActions(e, s, o) {
    const a = this.history.current, n = a.collaborationRoom?.messages.find((d) => d.messageId === e), r = n?.turnTrace?.actionExecution;
    n && r?.pendingActions && mt(r) && !this.isConvergedBatchSettled(a, this.collectConvergedBatchKeys(a.id, r.batchKey), n) && await this.applyChatActions(n, r, r.pendingActions, s, o);
  }
  async applySinglePendingMedia(e, s, o, a, n, r, d) {
    const c = this.getAuthoritativeProject(), p = c.collaborationRoom?.messages.find((ce) => ce.messageId === e), m = p?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((ce) => ce.requestId === s);
    if (!p || !m || !h) return { succeeded: !1 };
    const { filePath: k, targetTrack: _, startFrame: S, startSec: v, title: x, replaceTrack: B, parentDir: C } = h, w = {
      type: "import_local_media",
      filePath: k,
      targetTrack: _,
      startFrame: S,
      startSec: v,
      title: x,
      ...B !== void 0 ? { replaceTrack: B } : {}
    }, E = async (ce, Ee) => {
      const Be = this.getAuthoritativeProject(), L = this.findConvergedCollaborationMessage(e, p.turnTrace?.turnId) ?? Be.collaborationRoom?.messages.find((Re) => Re.messageId === e) ?? p, j = L.turnTrace?.actionExecution ?? m, ae = Ee ? await ga([w], n, j.batchKey) : void 0;
      if (!d()) return { succeeded: !1 };
      const Ce = this.getAuthoritativeProject(), je = this.findConvergedCollaborationMessage(e, p.turnTrace?.turnId) ?? Ce.collaborationRoom?.messages.find((Re) => Re.messageId === e) ?? L, Ae = je.turnTrace?.actionExecution ?? j;
      if (!Ae.pendingMediaAuthorizations?.some((Re) => Re.requestId === s))
        return { succeeded: !1 };
      const ot = ae ? (Ae.pendingMediaAuthorizations ?? []).filter((Re) => Re.requestId !== s).concat(ae.pending) : Ae.pendingMediaAuthorizations, We = [...Ae.pendingActions ?? [], ...ae?.ready ?? []], nt = We.length + (ot?.length ?? 0);
      return this.commitChatActions(Ce, je, {
        ...Ae,
        pendingMediaAuthorizations: ot,
        pendingActions: We,
        proposalCount: nt,
        status: Ae.appliedCount > 0 ? "applied" : nt ? "proposed" : "skipped",
        skippedCount: Ae.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Ae.warnings ?? [], ce, ...ae?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = ih(c, h);
    if (H) return await E(H);
    const U = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!U.ok) return await E(U.error, U.refresh);
    const l = this.getAuthoritativeProject(), se = this.findConvergedCollaborationMessage(e, p.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((ce) => ce.messageId === e) ?? p, O = se.turnTrace?.actionExecution ?? m;
    if (!O.pendingMediaAuthorizations?.some((ce) => ce.requestId === s))
      return { succeeded: !1 };
    const K = Sn(l, [{ action: w, media: U.media }], s), G = Ct(K.project);
    if (!K.appliedCount || !G.valid)
      return await E(K.warnings[0] ?? G.issues[0]?.message ?? "无法插入目标轨道。");
    const me = (O.pendingMediaAuthorizations ?? []).filter((ce) => ce.requestId !== s), ve = (O.pendingActions?.length ?? 0) + me.length;
    let ke;
    return this.commitChatActions(K.project, se, {
      ...O,
      pendingMediaAuthorizations: me,
      proposalCount: ve,
      appliedCount: O.appliedCount + K.appliedCount,
      summaryZh: K.summaryZh,
      status: "applied"
    }, () => {
      const ce = a({ requestId: s, authorizeDirectory: o });
      return ce.ok ? !0 : (ke = ce, !1);
    }), ke ? await E(ke.error, ke.refresh) : { succeeded: !0, parentDir: C };
  }
  async confirmChatMedia(e, s, o, a, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, p = d.collaborationRoom?.messages.find((S) => S.messageId === e), m = p?.turnTrace?.actionExecution, h = m?.pendingMediaAuthorizations?.find((S) => S.requestId === s);
    if (!a || !r || !p || !m || !h) return;
    const k = this.collectMessageBatchLockKeys(d.id, p, m.batchKey);
    if (!this.tryAcquireBatchLocks(k)) return;
    const _ = () => this.isCurrentChatSession(d.id, c);
    try {
      const S = await this.applySinglePendingMedia(e, s, o, a, n, r, _);
      if (!S.succeeded || !o || !S.parentDir || !_()) return;
      const x = this.findConvergedCollaborationMessage(e, p.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], B = (E) => {
        const H = E.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, C = B(S.parentDir), w = x.filter((E) => E.requestId !== s && B(E.parentDir) === C).map((E) => E.requestId);
      for (const E of w) {
        if (!_()) break;
        const H = this.findConvergedCollaborationMessage(e, p.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, E, !1, a, n, r, _);
      }
    } finally {
      this.releaseBatchLocks(k);
    }
  }
  async confirmAllChatMedia(e, s, o, a, n, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, p = d.collaborationRoom?.messages.find((v) => v.messageId === e), m = p?.turnTrace?.actionExecution;
    if (!p || !m) return;
    const h = (m.pendingMediaAuthorizations?.length ?? 0) > 0, k = mt(m);
    if (!h && !k || h && (!o || !n)) return;
    const _ = this.collectMessageBatchLockKeys(d.id, p, m.batchKey);
    if (!this.tryAcquireBatchLocks(_)) return;
    const S = () => this.isCurrentChatSession(d.id, c);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((C) => C.requestId);
      for (const C of v) {
        if (!S()) break;
        const w = this.findConvergedCollaborationMessage(e, p.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(w, C, s, o, a, n, S);
      }
      if (!S()) return;
      const x = this.findConvergedCollaborationMessage(e, p.turnTrace?.turnId), B = x?.turnTrace?.actionExecution;
      x && B && B.pendingActions && mt(B) && await this.applyChatActionsUnlocked(x, B, B.pendingActions, r, a, !1, S);
    } finally {
      this.releaseBatchLocks(_);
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
      vs(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      a ? ht(a) : void 0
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
      vs(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      a ? ht(a) : void 0
    );
    return this.isConvergedBatchSettled(o, n, a) ? { settled: !0 } : { settled: !1, current: o, canonical: a };
  }
  async applyChatActions(e, s, o, a, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), p = this.collectMessageBatchLockKeys(c.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(p)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, o, a, n, r, d);
    } finally {
      this.releaseBatchLocks(p);
    }
  }
  async applyChatActionsUnlocked(e, s, o, a, n, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), p = this.projectChatEpoch, { ready: m, pending: h, warnings: k } = await ga(o, n, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, p)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: S, warnings: v } = r ? { edits: [], warnings: [] } : await oh(m, a);
    if (!d() || !this.isCurrentChatSession(c.id, p)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, s);
    if (x.settled) return !0;
    const { current: B, canonical: C } = x;
    if (!C && this.convergedMessageTargets.get(B.id)?.has(e.messageId))
      return !0;
    const w = !!(C && C.messageId !== e.messageId), E = C?.turnTrace?.actionExecution ?? s, H = C ? w ? {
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
        actionExecution: E
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: E
      } : void 0
    } : {
      ...C,
      ...e,
      turnTrace: e.turnTrace ? {
        ...C.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: C.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : C.turnTrace
    } : e, U = Sn(B, S, E.batchKey), l = r ? m : m.filter((G) => G.type === "propose_ai_generation"), se = [...E.pendingMediaAuthorizations ?? [], ...h], O = l.length + se.length, K = E.appliedCount + U.appliedCount;
    return this.commitChatActions(U.project, H, {
      ...E,
      appliedCount: K,
      proposalCount: O,
      pendingActions: l,
      pendingMediaAuthorizations: se,
      skippedCount: E.skippedCount + k.length + v.length + U.skippedCount,
      warnings: [...E.warnings ?? [], ...k, ...v, ...U.warnings],
      summaryZh: U.appliedCount ? U.summaryZh : K ? E.summaryZh : O ? "待确认提案" : "未应用时间轴动作",
      status: K ? "applied" : O ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, o, a) {
    const n = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const v = Ct(e);
      v.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...v.issues.map(({ code: x, message: B }) => `${x}: ${B}`)]
      }, e = n);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !mt(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      vs(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [o.batchKey], h = (v, x) => {
      if (v.id !== e.id) return v;
      const B = v.collaborationRoom ?? { ...r, messages: [] }, C = { ...s, turnTrace: { ...s.turnTrace, actionExecution: x } };
      return {
        ...v,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...B,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...B.executedActionBatchKeys ?? [], ...m])],
          messages: B.messages.some((w) => w.messageId === s.messageId) ? B.messages.map((w) => w.messageId === s.messageId ? C : w) : [...B.messages, C]
        }
      };
    }, k = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, _ = h(n, k), S = hs.parse(h(e, o));
    if (!(a && !a())) {
      if (this.chatBatchReceipts.remember(S), this.history.patchSnapshots((v) => h(v, k)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => S }, _), this.publishedRevision = d, this.selectedClipId = S.selectedClipId ?? null, this.playhead = { ...S.playhead }, o.status === "applied") {
        const v = ms(n, S);
        v && this.choreographer.startChoreography(
          v,
          this.resolveChoreographyActor(n, S, {
            botId: s.senderId !== "bot" ? s.senderId : s.routedToBotIds[0],
            displayName: s.senderName
          }),
          !1
        );
      }
      this.syncChoreographerLiveState(S), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, s, o) {
    const a = this.getAuthoritativeProject(), n = a.collaborationRoom?.messages.find((v) => v.messageId === e);
    if (!n?.turnTrace) return;
    const r = o?.preservePreviousMediaAuth !== !1, d = /* @__PURE__ */ new Map();
    if (r) {
      for (const v of n.turnTrace.intermediateMedia ?? [])
        v.authorized && v.playbackUrl && d.set(v.sourceUriOrPath, v);
      for (const v of n.turnTrace.activitySteps ?? [])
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
    }, p = o?.trace ? {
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
        ...p,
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
    const h = St.parse(m);
    s === "interrupted" && n.turnTrace?.state !== "interrupted" ? this.recordInterruptedSignature(a.id, n) : s === "working" && this.interruptedSignaturesByProject.get(a.id)?.delete(n.messageId);
    const k = this.allocateNextRevision(), _ = (/* @__PURE__ */ new Date()).toISOString(), S = (v) => {
      const x = v.collaborationRoom;
      return v.id !== a.id || !x?.messages.some((B) => B.messageId === e) ? v : {
        ...v,
        revision: k,
        updatedAt: _,
        collaborationRoom: { ...x, messages: x.messages.map((B) => B.messageId === e ? h : B) }
      };
    };
    o?.recordHistory === !1 ? this.history.patchSnapshots(S) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: S }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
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
    const r = a.messages, d = (e.turnTag ? [...r].reverse().find((m) => m.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (m) => m.senderType === "bot" && m.turnTrace?.state === "working" && (!e.botId || m.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], p = [...d.turnTrace.intermediateMedia ?? []];
    if (s) {
      const m = p.findIndex((h) => h.sourceUriOrPath === s.sourceUriOrPath);
      if (m >= 0 ? p[m] = { ...p[m], ...s } : p.push(s), e.phase === "media") {
        const h = `mcp_media_${e.eventId}`;
        c.some((k) => k.stepId === h) || c.push({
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
      const m = c.map((k) => k.kind === "tool" && k.toolName === e.toolName && k.state === "running").lastIndexOf(!0), h = {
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
      } : c.some((k) => k.stepId === h.stepId) || c.push(h);
    }
    this.updateCollaborationMessageTurnState(
      d.messageId,
      d.turnTrace.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: c,
          ...p.length ? { intermediateMedia: p } : {}
        }
      }
    );
  }
  updateMessageIntermediateMedia(e, s) {
    const a = this.getAuthoritativeProject().collaborationRoom?.messages.find((c) => c.messageId === e);
    if (!a?.turnTrace) return;
    const n = a.turnTrace.intermediateMedia ?? [], r = n.some((c) => c.sourceUriOrPath === s.sourceUriOrPath) ? n.map(
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? Rn(c, s) : c
    ) : [...n, Rn(null, s)], d = a.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (p) => p.sourceUriOrPath === s.sourceUriOrPath ? Rn(p, s) : p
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
    }, c = a.collaborationRoom?.messages ?? [], p = [...c].reverse().find(
      (v) => v.turnTrace?.needMeSnapshots?.some(
        (x) => (x.snapshotId ?? `${x.source}:${x.itemId ?? x.gateId ?? x.approvalId ?? x.sessionId ?? x.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((v) => v.senderType === "bot" && v.senderId === e.botId) : void 0) ?? [...c].reverse().find((v) => v.senderType === "bot");
    if (!p) {
      const v = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), x = St.parse({
        messageId: `msg_needme_${yo(`${r}:${o}`).slice(0, 12)}_${v}`,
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
      }), B = this.allocateNextRevision(), C = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((w) => {
        if (w.id !== a.id) return w;
        const E = w.collaborationRoom ?? Pt(
          Nt(w.defaultResponderBotId),
          [],
          w.defaultResponderBotId
        );
        return {
          ...w,
          revision: B,
          updatedAt: C,
          collaborationRoom: {
            ...E,
            messages: [...E.messages, x]
          }
        };
      }), this.publishedRevision = B, this.syncChoreographerLiveState(), this.emit();
      return;
    }
    const m = p.turnTrace ?? {
      turnId: p.messageId,
      state: "done"
    }, h = [...m.needMeSnapshots ?? []], k = h.findIndex(
      (v) => (v.snapshotId ?? `${v.source}:${v.itemId ?? v.gateId ?? v.approvalId ?? v.sessionId ?? v.question}`) === r
    );
    k >= 0 ? h[k] = n : h.push(n);
    const _ = [...m.activitySteps ?? []], S = _.findIndex((v) => v.stepId === d.stepId);
    S >= 0 ? _[S] = d : _.push(d), this.updateCollaborationMessageTurnState(
      p.messageId,
      m.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: _,
          needMeSnapshots: h
        }
      }
    );
  }
  sanitizeProjectForSave(e, s = Date.now()) {
    if (!e.collaborationRoom) return e;
    const o = this.hasActivePendingTracker ? 6e4 : 15 * 6e4, a = new Set(
      this.teamLiveStatus.filter((p) => p.state === "idle" && (p.activeSessionCount ?? 0) === 0).map((p) => p.botId)
    ), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...a.size > 0 ? { idleBotIds: a } : {},
      nowMs: s,
      staleThresholdMs: o
    }), r = n ?? e.collaborationRoom.messages, c = Ph(r) ?? n;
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
    const a = s.nowMs ?? Date.now(), n = s.staleThresholdMs ?? 15 * 6e4, r = s.activeWorkingChatIds ? new Set(
      Array.from(s.activeWorkingChatIds, (m) => ze(m)).filter(Boolean)
    ) : void 0, d = s.protectedBotIds ? new Set(
      Array.from(s.protectedBotIds, (m) => m.trim().toLowerCase()).filter(Boolean)
    ) : void 0;
    let c = !1;
    const p = o.messages.map((m) => {
      const h = m.turnTrace;
      if (!h || h.state !== "working" || s.activePendingMessageIds.has(m.messageId)) return m;
      const k = !!s.idleBotIds?.has(m.senderId), _ = !!(s.protectedBotIds?.has(m.senderId) || d?.has(m.senderId.trim().toLowerCase())), S = ze(h.orcaChatId ?? m.orcaChatId), v = S ? !!r?.has(S) : !1, x = !_ && r !== void 0 && !v, B = !m.readOnlySideChat && h.startedAtMs === void 0, C = h.startedAtMs !== void 0 && a - h.startedAtMs > n;
      if (!k && !x && !B && !C)
        return m;
      c = !0;
      const w = (m.content.trim().length === 0 || m.content.startsWith("已发送给「") || m.content.startsWith("已接力发送给「")) && !h.activitySteps?.length && h.toolCalls.length === 0, E = w || C ? h.startedAtMs ?? a : a, H = h.startedAtMs !== void 0 ? Math.max(h.startedAtMs, E) : E, U = {
        ...h,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: H,
        ...h.activitySteps?.length ? {
          activitySteps: h.activitySteps.map(
            (l) => l.state === "running" ? { ...l, state: "interrupted" } : l
          )
        } : {},
        toolCalls: h.toolCalls.map(
          (l) => l.status === "running" ? { ...l, status: "interrupted" } : l
        )
      };
      return St.parse({
        ...m,
        content: w ? "上次会话已结束，当前无运行中任务" : m.content,
        turnTrace: U
      });
    });
    return c ? p : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    e.activeWorkingChatIds !== void 0 && (this.lastActiveWorkingChatIds = new Set(
      Array.from(e.activeWorkingChatIds, (c) => ze(c)).filter(Boolean)
    ));
    const s = this.getAuthoritativeProject(), o = s.collaborationRoom;
    if (!o?.messages.length) return 0;
    const a = this.buildReconciledWorkingMessages(s, e);
    if (!a) return 0;
    for (let c = 0; c < o.messages.length; c += 1) {
      const p = o.messages[c], m = a[c];
      m && m !== p && m.turnTrace?.state === "interrupted" && this.recordInterruptedSignature(s.id, p);
    }
    const n = a.reduce(
      (c, p, m) => p !== o.messages[m] ? c + 1 : c,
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
    const o = s.length > 0 ? s : Nt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = An(e.content), n = vo(a), r = n ? Pt() : this.getCollaborationRoom(o), d = !n && r.roomMode === "local_builtin_studio", c = Cu(r, o, {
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
    const p = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", h = `msg_u_${yo(`${r.messages.length}:${e.content}:${p}`).slice(0, 10)}`, k = St.parse({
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
      createdAtIso: p
    });
    if (!n) {
      const O = d ? Pu : "消息未发送，请通过 Orca 对话连接发送。", K = {
        messageId: `${h}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: p
      };
      return this.appendCollaborationMessages([k, K], o), {
        ok: !0,
        statusCode: 200,
        userMessage: k,
        replyMessage: K,
        routedToBotIds: k.routedToBotIds,
        summaryZh: O
      };
    }
    const _ = c.routedToBotIds[0], v = o.find((O) => O.botId === _)?.displayName ?? "分镜导演", x = Date.now();
    let B, C = "", w = "ovs.timeline.inspect", E = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", E = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), K = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", G = this.dispatchNaturalLanguageInstruction(K);
      B = G.patch?.patchId, w = G.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", E = G.summaryZh, C = G.summaryZh;
    }
    const H = Math.max(4, Date.now() - x), U = `msg_b_${yo(`${h}:${_}:${p}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, se = St.parse({
      messageId: U,
      senderType: "bot",
      senderId: _,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${C}` : C,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${U}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${l > 0 ? `，读取 ${l} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${l > 0 ? `，已关联 ${l} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${U}`,
            toolName: w,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: l,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: E
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([k, se], o), {
      ok: !0,
      statusCode: 200,
      userMessage: k,
      replyMessage: se,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: C,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return $u(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Du(e, this.getAuthoritativeProject());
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
function xn(f, e) {
  let s = !0, o = !1, a;
  const n = async () => {
    if (!(!s || o || document.hidden)) {
      window.clearTimeout(a), o = !0;
      try {
        await f(() => s);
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
async function Sa(f, e, s, o) {
  const a = e?.turnTrace?.actionExecution;
  e && a && mt(a) && f.getSnapshot().project.permissionMode !== "plan_only" && (await o?.(), await f.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function Mh(f, e, s, o) {
  const a = Math.max(1, s), n = Math.max(1, Math.floor(o)), r = Math.max(0, Math.floor(f)) % n, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * a));
  return (r + d) % n;
}
function Bn(f, e) {
  if (f === e) return !0;
  if (!f || !e || f.length !== e.length) return !1;
  for (let s = 0; s < f.length; s += 1)
    if (f[s] !== e[s]) return !1;
  return !0;
}
function Rh(f, e) {
  return f === e ? !0 : f.id === e.id && f.filePath === e.filePath && f.uri === e.uri && f.name === e.name && f.mediaKind === e.mediaKind && f.mimeType === e.mimeType && f.category === e.category && f.isRenderOutput === e.isRenderOutput && f.isReferenceAsset === e.isReferenceAsset && f.canReveal === e.canReveal && f.assetReferenceId === e.assetReferenceId && f.assetReferenceKind === e.assetReferenceKind && f.sourceTag === e.sourceTag && f.playbackUrl === e.playbackUrl && f.sizeBytes === e.sizeBytes && f.modifiedAtMs === e.modifiedAtMs && f.durationSec === e.durationSec && f.width === e.width && f.height === e.height && Bn(f.brandHexColors, e.brandHexColors) && Bn(f.usedInTimelineIds, e.usedInTimelineIds) && Bn(f.usedInTimelineNames, e.usedInTimelineNames);
}
function xh(f, e) {
  if (f === e || f.length === 0 && e.length === 0) return f;
  if (f.length === 0) return e;
  const s = /* @__PURE__ */ new Map();
  for (let n = 0; n < f.length; n += 1) {
    const r = f[n];
    s.set(r.id, r);
  }
  let o = f.length === e.length;
  const a = new Array(e.length);
  for (let n = 0; n < e.length; n += 1) {
    const r = e[n], d = s.get(r.id);
    d && Rh(d, r) ? (a[n] = d, o && f[n] !== d && (o = !1)) : (a[n] = r, o = !1);
  }
  return o ? f : a;
}
const He = [];
function Y(f) {
  const e = b.useRef(f);
  return e.current = f, b.useCallback((...s) => e.current(...s), []);
}
async function Bh(f) {
  const {
    action: e,
    options: s,
    store: o,
    hostAdapter: a,
    boundProjectPath: n,
    bindProject: r,
    onPausePlayback: d
  } = f;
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
    const p = s?.repoFullName?.trim(), m = await a.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...p ? { repoFullName: p } : {},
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
      const k = m.smartMergeSummary || m.message;
      return {
        ok: !0,
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: k && /[\u4e00-\u9fff]/.test(k) ? h.length > 0 && !h.every((S) => k.includes(S)) ? `${k}（${h.join(" · ")}）` : k : h.length > 0 ? `云端版本同步成功（${h.join(" · ")}）` : "云端版本同步成功。",
        ...m.mergedProject ? { mergedProject: m.mergedProject } : {}
      };
    }
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: bs(m.message ?? "", m.errorCode)
    };
  } catch (p) {
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: bs(p)
    };
  }
}
const go = 10 * 6e4, _h = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, _n = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Mu,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Ca({
  store: f,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: o = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: d = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: p = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: h = !1,
  initialTeamWizardTab: k = "import-group",
  initialProvisioningMode: _ = "safe_bridge_guided",
  initialExistingGroups: S,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: C,
  initialVirtualGroupRelayStatus: w = null,
  initialTheme: E = "dark",
  botClockNowMs: H
} = {}) {
  const U = b.useMemo(
    () => Tu(s),
    [s]
  ), l = b.useMemo(
    () => f ?? new Th(),
    [f]
  ), se = b.useRef(null), [O, K] = b.useState(
    () => l.getSnapshot()
  ), [G, me] = b.useState(o), [ve, ke] = b.useState(E), [ce, Ee] = b.useState(
    r
  ), [Be, L] = b.useState(0), j = Up(se, {
    leftHubActive: U.embedBotChat,
    rightDrawerOpen: ce
  }), [ae, Ce] = b.useState(
    d
  ), [je, Ae] = b.useState(
    c
  ), [ot, We] = b.useState(!1), [nt, Re] = b.useState(!1), [ko, $t] = b.useState([]), [ks, Ss] = b.useState(!1), [P, $] = b.useState(null), [z, q] = b.useState(!1), [Q, J] = b.useState(null), [ge, X] = b.useState(!1), oe = b.useRef(0), ne = b.useRef(0), [ee, pe] = b.useState(!0), [_e, Xe] = b.useState(!1), [Ye, ft] = b.useState(!1), [Oe, et] = b.useState(
    v
  ), [So, Co] = b.useState(
    m
  ), [Wa, Ke] = b.useState(null), [Za, Ze] = b.useState("info"), [qa, Rt] = b.useState(null), [Qa, Cs] = b.useState(() => /* @__PURE__ */ new Set()), Po = b.useRef(/* @__PURE__ */ new Set()), [To, Un] = b.useState(
    h
  ), [Ja, Xa] = b.useState(k), [xt, Mo] = b.useState(_), [Fn, Hn] = b.useState(() => S ?? []), [Ya, Kn] = b.useState(!1), [er, Jt] = b.useState(!1), [Ro, tr] = b.useState(null), Ps = b.useRef(0), gt = b.useRef(/* @__PURE__ */ new Set()), [Gn, Hs] = b.useState(
    () => /* @__PURE__ */ new Set()
  ), xo = e?.onProviderNeedsMeCard;
  b.useEffect(() => {
    if (!xo) return;
    const t = xo((i) => {
      l.upsertPendingNeedsMeCard(i);
    });
    return () => {
      t?.();
    };
  }, [xo, l]);
  const Bo = e?.onVaultBalanceUpdated;
  b.useEffect(() => {
    if (!Bo) return;
    const t = Bo((i) => {
      Xs((u) => {
        const y = u.find((I) => I.providerId === i.providerId);
        if (y?.lastBalance && Date.parse(y.lastBalance.checkedAtIso) > Date.parse(i.balance.checkedAtIso))
          return u;
        const g = i.record ?? (y ? { ...y, lastBalance: i.balance } : null);
        return g ? [...u.filter((I) => I.providerId !== i.providerId), g] : u;
      });
    });
    return () => {
      t?.();
    };
  }, [Bo]);
  const sr = b.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), or = b.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), Ks = (t) => {
    Ps.current++, tr(t);
  }, [nr, it] = b.useState(null), [ir, yt] = b.useState("info"), [ar, _o] = b.useState(!1), [rr, wo] = b.useState(!1), [cr, at] = b.useState(null), [zn, Ao] = b.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [Vn, Wn] = b.useState(), Xt = b.useRef(), [lr, dr] = b.useState(
    null
  );
  b.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((i) => {
        !t && i && typeof i.healthy == "boolean" && dr(i);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [ur, pr] = b.useState(null), [Eo, Zn] = b.useState({}), [hr, mr] = b.useState([]), [xe, fr] = b.useState("local"), [jo, Oo] = b.useState([]), [gr, qn] = b.useState(!1), [No, Gs] = b.useState([]), [yr, Qn] = b.useState(!1), [vt, $o] = b.useState(null), [Dt, Yt] = b.useState(null), [Ts, es] = b.useState(null), [vr, ts] = b.useState(!1), [br, Ms] = b.useState([]), [Jn, Do] = b.useState({}), [Ir, Xn] = b.useState(null), [kr, zs] = b.useState({}), [Sr, Yn] = b.useState(!1), [Vs, Cr] = b.useState(!1), [Pr, Lo] = b.useState(!1), [Tr, ei] = b.useState("soul"), [Mr, ti] = b.useState(null), [Uo, Ws] = b.useState(w), rt = b.useRef(0), si = b.useRef(null), Pe = b.useRef(/* @__PURE__ */ new Map()), Lt = b.useRef(null), Zs = b.useRef(() => {
  });
  b.useEffect(() => {
    const t = si.current;
    t !== null && (t.projectId !== O.project.id || t.epoch !== O.projectChatEpoch || t.store !== l) && (rt.current += 1, Ws(null), Lt.current = null), si.current = {
      projectId: O.project.id,
      epoch: O.projectChatEpoch,
      store: l
    };
    const i = Pe.current;
    return () => {
      i.clear(), Pe.current = /* @__PURE__ */ new Map(), Lt.current = null, l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [O.project.id, O.projectChatEpoch, l]);
  const [Rr, xr] = b.useState([]), [Se, qs] = b.useState(
    () => B && B.length > 0 ? B : Nt(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [Br, oi] = b.useState(
    void 0
  ), [Fo, Ho] = b.useState(
    a
  ), [_r, ni] = b.useState(!1), [wr, ii] = b.useState(!1), [Ar, ai] = b.useState(!1), [ri, Er] = b.useState(!1), [ci, jr] = b.useState(null), [Ko, li] = b.useState(!1), [Or, Go] = b.useState(null), [zo, di] = b.useState(!1), [Vo, ui] = b.useState(!1), [ss, Qs] = b.useState(
    n
  ), [Nr, $r] = b.useState(null), [Dr, pi] = b.useState("otio"), [Ut, Lr] = b.useState(!1), [ct, tt] = b.useState(
    p
  ), [Ur, Fr] = b.useState(50), [Ft, bt] = b.useState(null), [Rs, Ht] = b.useState(null), [Js, Ne] = b.useState(!1), [Wo, hi] = b.useState(!1), [Hr, Xs] = b.useState([]), [mi, fi] = b.useState(!1), [Zo, qo] = b.useState(!1), [xs, Ys] = b.useState(() => ({
    scopeKey: "",
    items: He,
    truncated: !1,
    loading: !1,
    error: null
  })), Qo = b.useRef(0), Bt = b.useRef(null), [Z, _t] = b.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), be = b.useRef(Z);
  be.current = Z;
  const Te = `${O.project.id}\0${Z ?? ""}`, Ie = b.useRef(Te);
  Ie.current = Te;
  const [gi, lt] = b.useState(() => ({ scopeKey: Te, urls: {} })), Bs = gi.scopeKey === Te ? gi.urls : {}, ye = b.useRef(Bs);
  ye.current = Bs;
  const [yi, Jo] = b.useState(() => ({ scopeKey: Te, statuses: {} })), Kr = yi.scopeKey === Te ? yi.statuses : {}, eo = b.useCallback((t) => {
    if (t.length === 0) return;
    const i = Ie.current;
    ye.current = { ...ye.current, ...Object.fromEntries(t) }, lt((u) => {
      const y = u.scopeKey === i ? u.urls : {};
      return {
        scopeKey: i,
        urls: { ...y, ...Object.fromEntries(t) }
      };
    });
  }, []), Gr = b.useCallback(
    async (t, i) => {
      const u = Ie.current, y = ye.current[t];
      y && fs.evictByUrl(y);
      const g = (I) => {
        if (Ie.current !== u) return;
        const T = ye.current[t];
        if (I) {
          if (T && T !== I && fs.evictByUrl(T), T === I) return;
          ye.current = { ...ye.current, [t]: I }, lt((M) => {
            if (Ie.current !== u) return M;
            const N = M.scopeKey === u ? M.urls : {};
            return N[t] === I ? M : { scopeKey: u, urls: { ...N, [t]: I } };
          });
          return;
        }
        if (T && fs.evictByUrl(T), !(t in ye.current)) return;
        const R = { ...ye.current };
        delete R[t], ye.current = R, lt((M) => {
          if (Ie.current !== u) return M;
          const N = M.scopeKey === u ? M.urls : {};
          if (!(t in N)) return M;
          const F = { ...N };
          return delete F[t], { scopeKey: u, urls: F };
        });
      };
      if (!e)
        return { uri: t, playbackUrl: null, cause: "unknown", message: "宿主适配器不可用" };
      try {
        if (e.resolveMediaPlaybackUrlDetail) {
          const I = await e.resolveMediaPlaybackUrlDetail(t, i);
          return Ie.current !== u ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(I.playbackUrl), I);
        }
        if (e.resolveMediaPlaybackUrl) {
          const I = await e.resolveMediaPlaybackUrl(t);
          return Ie.current !== u ? { uri: t, playbackUrl: null, cause: "expired", message: "工程已切换" } : (g(I ?? null), I ? { uri: t, playbackUrl: I } : { uri: t, playbackUrl: null, cause: "missing_file", message: "文件不存在" });
        }
        return { uri: t, playbackUrl: null, cause: "unknown", message: "媒体解析器不可用" };
      } catch (I) {
        g(null);
        const T = (I instanceof Error ? I.message : String(I ?? "")).toUpperCase(), R = T.includes("UNAUTHORIZED") || T.includes("SANDBOX_VIOLATION") || T.includes("INVALID_FILE_PATH") ? "unauthorized" : T.includes("ENOENT") ? "missing_file" : "unknown";
        return {
          uri: t,
          playbackUrl: null,
          cause: R,
          message: I instanceof Error ? I.message : String(I)
        };
      }
    },
    [e]
  ), [vi, qe] = b.useState(), os = b.useRef(!1), to = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), i = [
      ...O.project.tracks,
      ...(O.project.timelines ?? []).flatMap((u) => u.tracks)
    ];
    for (const u of i)
      for (const y of u.clips)
        for (const g of [y.mediaRef, ...y.takes.map((I) => I.mediaRef)])
          g.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(g.uri) && t.add(g.uri);
    return t;
  }, [O.project.tracks, O.project.timelines]), Xo = b.useMemo(
    () => [...to].sort().join("\0"),
    [to]
  ), so = b.useRef(to);
  so.current = to, b.useEffect(() => {
    ye.current = {}, lt(
      (t) => t.scopeKey === Te ? t : { scopeKey: Te, urls: {} }
    ), Jo(
      (t) => t.scopeKey === Te ? t : { scopeKey: Te, statuses: {} }
    );
  }, [Te]), b.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || !so.current.has(t.originalUri)) return;
        const i = Ie.current, u = ye.current[t.originalUri];
        u && u !== t.proxyUrl && fs.evictByUrl(u), ye.current = { ...ye.current, [t.originalUri]: t.proxyUrl }, lt((y) => {
          const g = y.scopeKey === i ? y.urls : {};
          return g[t.originalUri] === t.proxyUrl ? y : {
            scopeKey: i,
            urls: { ...g, [t.originalUri]: t.proxyUrl }
          };
        }), Jo((y) => {
          const g = y.scopeKey === i ? y.statuses : {};
          return g[t.originalUri] === "ready" ? y : {
            scopeKey: i,
            statuses: { ...g, [t.originalUri]: "ready" }
          };
        });
      });
  }, [e]), b.useEffect(() => {
    if (e?.onPreviewProxyStatus)
      return e.onPreviewProxyStatus((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || !so.current.has(t.originalUri)) return;
        const i = Ie.current;
        if (Jo((u) => {
          const y = u.scopeKey === i ? u.statuses : {};
          return y[t.originalUri] === t.status ? u : {
            scopeKey: i,
            statuses: { ...y, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const u = ye.current[t.originalUri];
          u && u !== t.proxyUrl && fs.evictByUrl(u), ye.current = { ...ye.current, [t.originalUri]: t.proxyUrl }, lt((y) => {
            const g = y.scopeKey === i ? y.urls : {};
            return g[t.originalUri] === t.proxyUrl ? y : {
              scopeKey: i,
              urls: { ...g, [t.originalUri]: t.proxyUrl }
            };
          });
        }
      });
  }, [e]), b.useEffect(() => {
    if (e?.onMediaPlaybackUrlUpdated)
      return e.onMediaPlaybackUrlUpdated((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || (ps.current(), !so.current.has(t.originalUri))) return;
        const i = Ie.current, u = ye.current[t.originalUri];
        if (u && u !== t.playbackUrl && fs.evictByUrl(u), t.playbackUrl) {
          if (ye.current[t.originalUri] === t.playbackUrl) return;
          ye.current = { ...ye.current, [t.originalUri]: t.playbackUrl }, lt((y) => {
            if (Ie.current !== i) return y;
            const g = y.scopeKey === i ? y.urls : {};
            return {
              scopeKey: i,
              urls: { ...g, [t.originalUri]: t.playbackUrl }
            };
          });
        } else {
          if (!(t.originalUri in ye.current)) return;
          const y = { ...ye.current };
          delete y[t.originalUri], ye.current = y, lt((g) => {
            if (Ie.current !== i) return g;
            const I = g.scopeKey === i ? g.urls : {};
            if (!(t.originalUri in I)) return g;
            const T = { ...I };
            return delete T[t.originalUri], { scopeKey: i, urls: T };
          });
        }
      });
  }, [e]), b.useEffect(() => {
    if (!e || !Xo) return;
    const i = Xo.split("\0").filter(Boolean).filter((I) => !ye.current[I]);
    if (i.length === 0) return;
    let u = !0;
    const y = Te, g = (I) => {
      !u || I.length === 0 || lt((T) => {
        if (Ie.current !== y) return T;
        const R = T.scopeKey === y ? T.urls : {};
        return {
          scopeKey: y,
          urls: { ...R, ...Object.fromEntries(I) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(i.slice(0, 200)).then((I) => {
        if (!u || !I) return;
        const T = Object.entries(I).filter(
          ([, R]) => typeof R == "string" && R.length > 0
        );
        g(T);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const I = e.resolveMediaPlaybackUrl;
      Promise.all(
        i.slice(0, 64).map(async (T) => {
          try {
            const R = await I(T);
            return R ? [T, R] : null;
          } catch {
            return null;
          }
        })
      ).then((T) => {
        const R = T.filter((M) => M !== null);
        g(R);
      });
    }
    return () => {
      u = !1;
    };
  }, [e, Xo, Te]), b.useEffect(() => {
    if (ss) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((i) => {
      t && hi(i);
    }).catch(() => {
      t && hi(!1);
    }), () => {
      t = !1;
    };
  }, [e, ss]);
  const Yo = b.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const i = await e.fetchVaultProviderBalance(t), u = i.lastBalance ?? i.balance;
      Xs((y) => {
        const g = y.find((T) => T.providerId === t), I = i.record ?? (g ? { ...g, lastBalance: u } : null);
        return I ? [...y.filter((T) => T.providerId !== t), I] : y;
      });
    },
    [e]
  ), [zr, bi] = b.useState(!1), [Vr, te] = b.useState(null), [Wr, he] = b.useState(null), [$e, Kt] = b.useState(
    x
  ), [Ii, wt] = b.useState(!1), [Zr, qr] = b.useState(null), [ki, Gt] = b.useState(null), [Qr, ns] = b.useState(!1), [Jr, De] = b.useState(
    null
  );
  b.useEffect(() => (K(l.getSnapshot()), l.subscribe(() => {
    const t = l.getSnapshot();
    K(t);
    const i = t.project.orcaConnection?.boundProjectPath ?? null;
    i && (be.current = i, _t((u) => u === i ? u : i)), Ie.current = `${t.project.id}\0${i ?? be.current ?? ""}`;
  })), [l]), b.useEffect(() => {
    if (!e) return;
    let t = !0;
    const i = e.subscribeProjectSync((g) => {
      l.mergeExternalProjectDocument(g);
    }), u = e.subscribeProjectFileChanges?.((g) => {
      g.filePath && _t(g.filePath), g.project ? (g.liveSession ? l.applyLiveProjectDocument(g.project) : l.mergeExternalProjectDocument(g.project), Gt(`已同步外部更新：${g.filePath.split(/[/\\]/).pop()}`), ps.current()) : g.error && l.setOrcaConnection({
        liveSyncPhase: g.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: g.error
      }, !1);
    }), y = e.onThemeChange((g) => {
      ke(g);
    });
    return e.discoverStudioBots && !B ? (wt(!0), e.discoverStudioBots({ activeProjectPath: Z }).then((g) => {
      if (!t) return;
      Xt.current = g.groupBindingSignature;
      const I = Array.isArray(g?.discoveredBots) ? g.discoveredBots : [];
      Kt(g), qs(I), oi(g?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!g?.runtimeReachable,
        connectedBotNames: I.filter(sa).map((T) => T.botId)
      }, !1), l.syncDiscoveredStudioBots(I);
    }).catch(() => {
      t && Kt(_n);
    }).finally(() => {
      t && wt(!1);
    })) : e.probeOrcaHost && !x && (wt(!0), e.probeOrcaHost().then((g) => {
      t && (Kt(g), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable
      }, !1));
    }).catch(() => {
      t && Kt(_n);
    }).finally(() => {
      t && wt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((g) => {
      t && (qr(g), g.boundProjectPath && (be.current = g.boundProjectPath, _t(g.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, i(), u?.(), y();
    };
  }, [e, l, x]), b.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && $e?.runtimeReachable && e.listOrchestrationEnvironments().then((i) => {
      t && Array.isArray(i) && mr(i);
    }).catch(() => {
    }), e.listInstalledAgentEngines && $e?.runtimeReachable ? (qn(!0), e.listInstalledAgentEngines({ environmentId: xe }).then((i) => {
      !t || !Array.isArray(i) || (Oo(i), i.length > 0 && $o(
        (u) => u && i.some((y) => y.agentId === u) ? u : i.find((y) => y.isDefault)?.agentId ?? i[0].agentId
      ));
    }).catch(() => {
      t && Oo([]);
    }).finally(() => {
      t && qn(!1);
    })) : $e?.runtimeReachable || (Oo([]), Gs([])), () => {
      t = !1;
    };
  }, [e, $e?.runtimeReachable, xe]), b.useEffect(() => {
    if (!e?.listAgentEngineModels || !$e?.runtimeReachable || !vt) {
      Gs([]);
      return;
    }
    let t = !0;
    return Qn(!0), e.listAgentEngineModels({
      environmentId: xe,
      agentId: vt
    }).then((i) => {
      if (!t || !Array.isArray(i)) return;
      Gs(i);
      const u = i.find((y) => y.modelId === Dt) ?? i.find((y) => y.isDefault) ?? i[0];
      u ? (Yt(u.modelId), es(
        (y) => y && u.efforts.includes(y) ? y : u.defaultEffort ?? u.efforts[0] ?? null
      )) : (Yt(null), es(null));
    }).catch(() => {
      t && Gs([]);
    }).finally(() => {
      t && Qn(!1);
    }), () => {
      t = !1;
    };
  }, [e, $e?.runtimeReachable, xe, vt]), b.useEffect(() => {
    if (typeof window > "u") return;
    const t = (i) => {
      const u = i.target, y = !!(u && (u.tagName === "INPUT" || u.tagName === "TEXTAREA" || u.tagName === "SELECT" || u.isContentEditable));
      if ((i.metaKey || i.ctrlKey) && i.shiftKey && i.key.toLowerCase() === "l") {
        const g = !!u?.closest?.('[data-testid="resource-library-drawer"]');
        if (!y || g) {
          i.preventDefault(), qo((I) => !I);
          return;
        }
      }
      y || ((i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "o" ? (i.preventDefault(), Vi()) : (i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "z" ? (i.preventDefault(), i.shiftKey ? l.redo() : l.undo()) : (i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "y" && (i.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), b.useEffect(() => {
    if (typeof window > "u" || j.expandedZone === "none") return;
    const t = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', i = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', u = (T) => {
      if (!T || typeof HTMLElement > "u" || !(T instanceof HTMLElement)) return !1;
      const R = T.tagName;
      return R === "INPUT" || R === "TEXTAREA" || R === "SELECT" || T.isContentEditable ? !0 : !!T.closest?.('[contenteditable="true"]');
    }, y = (T) => {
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
      const T = se.current ? [se.current, document] : [document];
      for (const R of T) {
        if (R.querySelector(i))
          return !0;
        try {
          if (R.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, I = (T) => {
      T.key === "Escape" && (T.defaultPrevented || Fo || ss || So || To || ae || je || ot || Oe || nt || Zo || u(T.target) || y(T.target) || typeof document < "u" && (u(document.activeElement) || y(document.activeElement)) || g() || (T.preventDefault(), j.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", I, !1), () => window.removeEventListener("keydown", I, !1);
  }, [
    j.expandedZone,
    j.restoreExpandedZone,
    Fo,
    ss,
    So,
    To,
    ae,
    je,
    ot,
    Oe,
    nt,
    Zo
  ]);
  const Si = b.useRef(O.projectLoadEpoch);
  b.useEffect(() => {
    Si.current !== O.projectLoadEpoch && (Si.current = O.projectLoadEpoch, Ne(!1), qe(void 0));
  }, [O.projectLoadEpoch]), b.useEffect(() => {
    if (!Js) return;
    const t = Math.max(1, O.project.settings.fps), i = l.getSnapshot().project.playhead.value, u = () => typeof performance < "u" ? performance.now() : Date.now(), y = u();
    let g = i, I = 0, T = !1;
    const R = () => {
      if (T) return;
      const M = Math.max(1, qp(l.getSnapshot().project, 15)), N = Mh(i, u() - y, t, M);
      N !== g && (g = N, l.scrubPlayhead(ue(N, t))), I = requestAnimationFrame(R);
    };
    return I = requestAnimationFrame(R), () => {
      T = !0, cancelAnimationFrame(I);
    };
  }, [Js, O.project.settings.fps, O.project.activeTimelineId, l]);
  const { project: A } = O, is = A.costLedger?.length ?? 0, oo = b.useRef({
    projectId: A.id,
    count: is
  });
  b.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((i) => {
      t && Xs(
        (u) => i.records.map((y) => {
          const g = u.find((I) => I.providerId === y.providerId);
          return g?.lastBalance && g.maskedPreview === y.maskedPreview && (!y.lastBalance || Date.parse(g.lastBalance.checkedAtIso) > Date.parse(y.lastBalance.checkedAtIso)) ? { ...y, lastBalance: g.lastBalance } : y;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, ss]), b.useEffect(() => {
    const t = oo.current;
    if (t.projectId !== A.id) {
      oo.current = { projectId: A.id, count: is };
      return;
    }
    if (is <= t.count) {
      oo.current = { projectId: A.id, count: is };
      return;
    }
    const i = (A.costLedger ?? []).slice(t.count);
    oo.current = { projectId: A.id, count: is }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && i.some(
      (u) => u.providerId === "fal" && (u.actualCostUsd ?? 0) > 0
    ) && Yo("fal").catch(() => {
    });
  }, [
    A.id,
    A.costLedger,
    is,
    e,
    Yo
  ]);
  const It = Ls(A), en = It?.id === vi?.clipId ? It?.takes.find((t) => t.id === vi?.takeId) : void 0, Xr = It && en ? { ...It, mediaRef: en.mediaRef } : It, Ci = A.nodeGraphs.find((t) => t.id === It?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, _s = A.pendingBotPatches ?? He, tn = async (t) => {
    if (!(mi || !e?.importMediaFiles)) {
      fi(!0);
      try {
        const i = await e.importMediaFiles(t);
        if (!i.length || l.getSnapshot().project.id !== A.id) return;
        if (l.importMediaFiles(i)) {
          eo(i.map((y) => [y.filePath, y.playbackUrl]));
          const u = Ls(l.getSnapshot().project);
          u && l.scrubPlayhead(u.timelineStart), te(`已导入 ${i.length} 个素材。`);
        }
      } catch (i) {
        he(i instanceof Error ? i.message : "无法导入素材。");
      } finally {
        fi(!1);
      }
    }
  }, Pi = (t, i) => {
    const u = t.takeCandidates ?? [];
    l.addFalTakeCandidates(u, i), eo(
      u.flatMap((y) => {
        const g = t.playbackUrls?.[y.id];
        return g ? [[y.mediaRef.uri, g]] : [];
      })
    );
  }, Yr = async (t) => {
    if (!Wo || !e?.falRunQueue || os.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    os.current = !0;
    try {
      const i = await e.falRunQueue(t);
      return i.ok && l.getSnapshot().project.id === t.projectId && (i.ledgerEntry && l.recordExternalGenerationCost(i.ledgerEntry), Pi(i, t.durationSec ?? 5)), i;
    } finally {
      os.current = !1;
    }
  }, ec = async () => {
    if (os.current) return;
    const i = l.getSnapshot().activeExecutionPlan?.steps.some((T) => T.enabledByUser && !T.cacheHit && T.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Wo || !i) {
      const T = await l.executeActivePlanDemo();
      T && te(`离线演示 · ${T.messageZh}`);
      return;
    }
    const u = A.modelPoolConfig ?? wn, y = Eu(u.customFalEndpoints).filter((T) => T.modality === "video" && u.enabledModelIds.includes(T.modelId));
    os.current = !0;
    const g = [];
    let I = "";
    try {
      te("正在生成真实候选镜头…");
      const T = await l.executeActivePlanWithFal(async (R, M) => {
        const N = y.find((V) => V.modelId === R.providerId) ?? y.find((V) => V.category === "text-to-video");
        if (!N)
          return I = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: I } };
        const F = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), D = M?.params, W = await e.falRunQueue({
          projectId: A.id,
          clipId: R.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || R.labelZh,
          endpointIds: [N.modelId],
          durationSec: F,
          resolution: "480p",
          confirmedMaxCostUsd: R.estimatedCostUsd,
          startImageUrl: typeof D?.startImageUrl == "string" ? D.startImageUrl : void 0,
          videoUrl: typeof D?.videoUrl == "string" ? D.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return W.ok ? g.push({ result: W, durationSec: F }) : I = W.messageZh, {
          ledger: W.ledgerEntry,
          result: {
            ok: W.ok,
            actualCostUsd: W.settledCostUsd,
            outputUri: W.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: W.messageZh
          }
        };
      });
      if (l.getSnapshot().project.id !== A.id) return;
      for (const R of g) Pi(R.result, R.durationSec);
      te(I || T?.messageZh || "生成任务未完成。");
    } catch (T) {
      he(T instanceof Error ? T.message : "无法执行生成计划。");
    } finally {
      os.current = !1;
    }
  }, zt = A.pendingNeedsMeCards ?? He, Ti = A.conflictSessions ?? He, Mi = A.conflictAuditLog ?? He, tc = A.rolledBackAuditIds ?? He, sc = b.useMemo(
    () => O.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [O.botProposals]
  ), ws = b.useMemo(
    () => Fp(
      A.botPresence,
      O.ephemeralBotPresence
    ),
    [A.botPresence, O.ephemeralBotPresence]
  ), oc = A.botActions ?? He;
  b.useEffect(() => (Ut ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Ut]);
  const [nc, Ri] = b.useState(
    () => H ?? Date.now()
  ), sn = H ?? nc;
  b.useEffect(() => {
    if (H !== void 0 || Ut || ws.length === 0) return;
    Ri(Date.now());
    const t = setInterval(() => {
      Ri(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [H, Ut, ws]);
  const ic = ws.filter(
    (t) => Hp(t, sn)
  ).length, on = Rs?.patch ?? (Ft ? _s.find((t) => t.patchId === Ft) : _s.find((t) => !!t.gradeParams)) ?? null;
  b.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of zt)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, zt]);
  const nn = b.useMemo(() => {
    const t = A.collaborationRoom ?? Pt(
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
  ]), Le = nn.defaultResponderBotId ?? A.defaultResponderBotId ?? Se.find((t) => t.isDefaultLead)?.botId ?? Se[0]?.botId ?? null, ac = Se.find((t) => t.botId === Le) ?? null, Me = b.useMemo(
    () => Se.filter(sa),
    [Se]
  ), an = Le ?? Me[0]?.botId ?? null, Qe = Ir ?? an, as = Qe ? kr[Qe] ?? null : null;
  b.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, i = A.id;
    return Wn(void 0), xn(async (u) => {
      const y = l.getSnapshot().projectLoadEpoch, g = Xt.current, I = Ps.current, T = Date.now(), R = await t({ projectId: i }), M = () => u() && l.isCurrentProject(i, y) && I === Ps.current;
      if (M() && !R.stale && !R.error && g === Xt.current) {
        Xt.current = R.bindingSignature, Wn(R.groupTitle);
        const N = Pe.current, F = /* @__PURE__ */ new Map();
        for (const [V, de] of N)
          l.getCollaborationRoom().messages.some((le) => le.messageId === V && le.turnTrace?.state === "working") && F.set(V, de);
        if (l.setActivePendingMessageIds(new Set(Pe.current.keys())), await l.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => M() && R.bindingSignature === Xt.current
        }), !M()) return;
        const D = l.getCollaborationRoom().messages;
        for (const [V, de] of F)
          if (!D.some((le) => le.messageId === V && le.turnTrace?.state === "working")) {
            const le = l.findConvergedCollaborationMessage(V, de.target.turnTag) ?? D.find((ie) => ie.messageId === V);
            if (await Sa(l, le, e, us), !M()) return;
            N.delete(V);
          }
        l.setActivePendingMessageIds(new Set(N.keys()));
        const W = Lt.current && Lt.current.fetchedAtMs >= T ? Lt.current : null;
        l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(N.keys()),
          staleThresholdMs: 15 * 6e4,
          ...W ? {
            idleBotIds: W.idleBotIds,
            protectedBotIds: W.protectedBotIds,
            activeWorkingChatIds: W.activeWorkingChatIds
          } : {}
        });
      }
    }, 3e3);
  }, [e, l, A.id, O.projectChatEpoch, Ro]), b.useEffect(() => {
    const t = new Set(Pe.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, O.project.id, O.projectLoadEpoch]);
  const no = Me.length > 0;
  b.useEffect(() => {
    l.setTeamLiveStatus([]), Lt.current = null;
    const t = e?.getTeamLiveStatus;
    if (!(!t || !no))
      return xn(async (i) => {
        const u = l.getSnapshot().projectLoadEpoch, y = Ps.current, g = await t({ projectId: A.id });
        if (i() && !g.stale && y === Ps.current && l.isCurrentProject(A.id, u)) {
          (!g.partial || g.members.length > 0) && l.setTeamLiveStatus(g.members);
          const I = new Set(Pe.current.keys());
          if (l.setActivePendingMessageIds(I), g.partial) {
            l.reconcileOrphanedWorkingTurns({
              activePendingMessageIds: I
            });
            return;
          }
          const T = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
          for (const N of g.members) {
            const F = N.activeSessionCount ?? 0;
            N.state === "idle" && F === 0 && T.add(N.botId);
            const D = ze(N.activeChatId), W = (N.activeChatIds ?? []).map(ze).filter(Boolean), V = !!(D || W.length > 0);
            if ((N.state === "ready" && N.activeSessionCount !== 0 || F > 0 && (!V || N.state === "idle")) && R.add(N.botId), N.state === "working" || N.state === "waiting" || N.state === "blocked" || F > 0) {
              D && M.add(D);
              for (const de of W) M.add(de);
            }
          }
          Lt.current = {
            fetchedAtMs: Date.now(),
            idleBotIds: T,
            protectedBotIds: R,
            activeWorkingChatIds: M
          }, l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: I,
            idleBotIds: T,
            protectedBotIds: R,
            activeWorkingChatIds: M
          });
        }
      }, 2e3);
  }, [e, l, A.id, O.projectChatEpoch, no, Ro]), b.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, i = Pe.current;
    let u = !1, y = !1, g, I = 1 / 0;
    const T = () => !u && l.isCurrentChatSession(A.id, O.projectChatEpoch), R = async (F, D, W = !1, V) => {
      if (!T() || V !== void 0 && rt.current !== V)
        return;
      const { turnTag: de, botName: le } = F.target, ie = D.status === "working";
      if (D.interimText?.trim() && (F.interimText = D.interimText), D.status === "failed") {
        if (!W && !_h.test(D.error ?? "") && ++F.failures < 3) return;
        F.blocked = !0;
      } else
        F.failures = 0, ie && (F.expiresAt = Math.min(F.maxWallClockAt, Date.now() + go));
      const Fe = D.activitySteps?.length ? D.activitySteps.map((re) => {
        if (re.kind !== "tool" || !re.detail) return re;
        const Ge = ua(re.detail);
        return Ge ? { ...re, detail: Ge } : { ...re, detail: void 0 };
      }) : void 0, we = Fe?.filter((re) => re.kind === "tool") ?? [], Zt = Fe?.map((re) => re.kind === "tool" && re.state === "running").lastIndexOf(!0) ?? -1, Ad = D.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Zt >= 0 ? `正在运行：${Fe?.[Zt]?.label}（第 ${Zt + 1} 步）` : `正在思考下一步…${Fe?.length ? `（已记录 ${Fe.length} 步）` : ""}`, Et = `msg_orca_${de}`, Ed = !!Fe?.some(
        (re) => /orchestration\s+(?:send|worker-start)/i.test(
          `${re.toolName ?? ""} ${re.label} ${re.detail ?? ""} ${re.argsPreview ?? ""} ${re.outputPreview ?? ""}`
        )
      ) || D.toolCalls.some((re) => {
        const Ge = re;
        return /orchestration\s+(?:send|worker-start)/i.test(
          `${re.name} ${String(Ge.argsPreview ?? "")} ${String(Ge.outputSummary ?? "")}`
        );
      }), jd = l.getSnapshot().teamLiveStatus.some((re) => re.botId !== F.target.botId && re.state === "working"), Od = Ed || jd ? `「${le}」已完成团队分工派发，协作成员正在执行（下方实时同步各 Bot 对话与进展）` : `「${le}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）`, co = {
        recordHistory: !1,
        content: ie ? F.interimText : D.status === "done" ? D.replyText || Od : [F.interimText, `无法获取「${le}」的回复：${D.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Fe ? { activitySteps: Fe } : {},
          ...D.intermediateMedia?.length ? { intermediateMedia: D.intermediateMedia } : {},
          ...D.needMeSnapshots?.length ? { needMeSnapshots: D.needMeSnapshots } : {},
          thinkingSummary: ie ? Ad : D.thinkingSummary,
          agentStatusDetail: D.agentStatusDetail ?? (ie ? "thinking" : D.status),
          completedAtMs: ie ? void 0 : Date.now()
        },
        toolCalls: D.toolCalls.length ? D.toolCalls.map((re, Ge) => {
          const { name: kt, state: Os } = re, qt = re, Ji = we[Ge]?.toolName === kt ? we[Ge] : we.find((Xi) => Xi.toolName === kt && !!Xi.detail), fn = ua(
            qt.argsPreview ?? qt.args ?? qt.input ?? qt.detail ?? Ji?.detail
          );
          return {
            callId: `${de}_${Ge}`,
            toolName: kt,
            argsPreview: fn,
            outputSummary: Os,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Os) ? "failed" : /done|success|complete|finish/i.test(Os) ? "succeeded" : ie ? "running" : "interrupted"
          };
        }) : void 0
      };
      if (D.status === "done") {
        const re = l.getCollaborationRoom().messages.find((fn) => fn.messageId === Et), Ge = re ? void 0 : l.findConvergedCollaborationMessage(Et, de), kt = re ?? Ge, Os = Ge && !D.replyText?.trim() ? Ge.content : co.content ?? kt?.content, qt = kt?.turnTrace ?? { turnId: de, state: "done", toolCalls: [] };
        (!kt || !!re && !re?.turnTrace || await l.receiveChatActionReply({
          ...kt,
          messageId: Et,
          content: Os ?? kt.content,
          turnTrace: {
            ...qt,
            ...co.trace,
            turnId: de,
            state: "done",
            toolCalls: co.toolCalls ?? qt.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && T() && (V === void 0 || rt.current === V) && i.delete(Et);
      } else if (l.getCollaborationRoom().messages.some((re) => re.messageId === Et))
        l.updateCollaborationMessageTurnState(Et, ie ? "working" : "blocked", co);
      else {
        const re = l.findConvergedCollaborationMessage(Et, de);
        re && re.turnTrace?.state !== "working" && i.delete(Et);
      }
    }, M = (F) => {
      if (!T() || y || ![...i.values()].some((W) => !W.blocked)) return;
      const D = Date.now() + F;
      D >= I || (clearTimeout(g), I = D, g = setTimeout(() => {
        I = 1 / 0, N();
      }, F));
    }, N = async () => {
      if (!(y || !T())) {
        y = !0;
        try {
          const F = [...i.values()].filter((W) => W.blocked ? !1 : Date.now() < W.expiresAt ? !0 : (R(W, { ...W.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), D = (W) => i.has(`msg_orca_${W.turnTag}`);
          for (let W = 0; W < F.length && T(); W += 5) {
            const V = F.slice(W, W + 5).filter(({ target: ie }) => D(ie));
            if (!V.length) continue;
            const de = rt.current, le = await t.call(e, { targets: V.map(({ target: ie }) => ie) }).catch((ie) => ({
              ok: !1,
              error: ie instanceof Error ? ie.message : String(ie)
            }));
            if (!T() || rt.current !== de) return;
            for (const ie of V) {
              if (!D(ie.target) || rt.current !== de) continue;
              const Fe = le.ok ? le.replies.find((we) => we.requestId === ie.target.requestId && we.botId === ie.target.botId) : void 0;
              await R(
                ie,
                Fe ?? {
                  ...ie.target,
                  status: "failed",
                  toolCalls: [],
                  error: le.ok ? "Orca 未返回对应回执。" : le.error
                },
                !le.ok && "stale" in le && le.stale,
                de
              );
            }
            if (le.ok && T() && rt.current === de && (le.relayStatus && Ws(le.relayStatus), le.relayedTargets?.length)) {
              const ie = Date.now(), Fe = [];
              for (const we of le.relayedTargets) {
                const Zt = `msg_orca_${we.turnTag}`;
                i.has(Zt) || (i.set(Zt, {
                  target: we,
                  expiresAt: ie + go,
                  maxWallClockAt: ie + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Fe.push({
                  messageId: Zt,
                  senderType: "bot",
                  senderId: we.botId,
                  senderName: we.botName,
                  content: `已接力发送给「${we.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [we.botId],
                  sourceCarrier: s,
                  turnTrace: {
                    turnId: we.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: we.chatId,
                    startedAtMs: ie,
                    ...we.environment ? { orcaChatEnvironment: we.environment } : {}
                  },
                  createdAtIso: new Date(ie).toISOString()
                }));
              }
              Fe.length > 0 && (l.appendCollaborationMessages(Fe, Se, !1), M(500));
            }
          }
        } finally {
          y = !1, M(1e3);
        }
      }
    };
    return Zs.current = M, M(500), () => {
      u = !0, clearTimeout(g), Zs.current = () => {
      };
    };
  }, [e, A.id, O.projectChatEpoch, l]);
  const [io, rs] = b.useState([]), [rc, ao] = b.useState({}), [cc, dt] = b.useState(
    () => /* @__PURE__ */ new Set()
  ), Ue = b.useRef(/* @__PURE__ */ new Map()), cs = b.useRef(/* @__PURE__ */ new Set()), ls = b.useRef(!0);
  b.useEffect(() => (ls.current = !0, () => {
    ls.current = !1;
  }), []), b.useEffect(() => {
    rs((t) => t.length === 0 ? t : []), ao((t) => Object.keys(t).length === 0 ? t : {}), dt((t) => t.size === 0 ? t : /* @__PURE__ */ new Set());
  }, [A.id, O.projectChatEpoch]), b.useEffect(() => {
    dt((t) => t.size === 0 ? t : /* @__PURE__ */ new Set());
  }, [Z]), b.useEffect(() => {
    if (!e?.onLiveMcpEvent) return;
    let t = !0;
    const i = A.id, u = O.projectChatEpoch, y = e.onLiveMcpEvent((g) => {
      if (!(!t || !l.isCurrentChatSession(i, u))) {
        if (!g.mediaPath || !e.resolveChatIntermediateMedia) {
          l.ingestLiveMcpEventToChatAndCursors(g);
          return;
        }
        e.resolveChatIntermediateMedia({
          mediaPathOrUri: g.mediaPath,
          caption: g.caption,
          kind: g.mediaKind,
          projectFilePath: Z
        }).then((I) => {
          if (!t || !l.isCurrentChatSession(i, u)) return;
          I.authorized && I.playbackUrl && cs.current.add(I.playbackUrl);
          const T = {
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
          l.ingestLiveMcpEventToChatAndCursors(g, T);
        }).catch(() => {
          !t || !l.isCurrentChatSession(i, u) || l.ingestLiveMcpEventToChatAndCursors(g);
        });
      }
    });
    return () => {
      t = !1, y();
    };
  }, [e, l, Z, A.id, O.projectChatEpoch]), b.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    const i = A.id, u = O.projectChatEpoch, y = Z, g = l.getCollaborationRoom().messages;
    for (const I of g) {
      const T = [
        ...I.turnTrace?.intermediateMedia ?? [],
        ...I.turnTrace?.activitySteps?.flatMap((R) => R.mediaItems ?? []) ?? []
      ];
      for (const R of T) {
        if (R.sourceUriOrPath.startsWith(("https:"+"//")) || R.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${i}\0${y ?? ""}\0${I.messageId}\0${R.sourceUriOrPath}`, N = Ue.current.get(M), F = typeof R.playbackUrl == "string" && R.playbackUrl.startsWith("ovs-media://local/");
        if (!(R.authorized && R.playbackUrl && (!F || cs.current.has(R.playbackUrl) || N && typeof N == "object" && N.playbackUrl === R.playbackUrl)) && !(N === "pending" || N === "denied")) {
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
          }).then((D) => {
            if (!ls.current || !l.isCurrentChatSession(i, u) || be.current !== y) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            D.ok && D.authorized && D.playbackUrl ? (cs.current.add(D.playbackUrl), Ue.current.set(M, {
              playbackUrl: D.playbackUrl,
              mimeType: D.mimeType,
              sizeBytes: D.sizeBytes
            }), dt((W) => {
              const V = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (!W.has(V)) return W;
              const de = new Set(W);
              return de.delete(V), de;
            }), l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !0,
              playbackUrl: D.playbackUrl,
              mimeType: D.mimeType ?? R.mimeType,
              sizeBytes: D.sizeBytes ?? R.sizeBytes
            })) : (Ue.current.set(M, "denied"), D.ok || dt((W) => {
              const V = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (W.has(V)) return W;
              const de = new Set(W);
              return de.add(V), de;
            }), (R.authorized || R.playbackUrl) && l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !1,
              playbackUrl: void 0
            }));
          }).catch(() => {
            if (!ls.current || !l.isCurrentChatSession(i, u) || be.current !== y) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            Ue.current.set(M, "denied"), dt((D) => {
              const W = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (D.has(W)) return D;
              const V = new Set(D);
              return V.add(W), V;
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
    Z,
    A.id,
    O.projectChatEpoch
  ]);
  const xi = b.useMemo(() => (O.project.collaborationRoom?.messages ?? []).some(
    (i) => i.turnTrace?.agentStatusDetail === "waiting_approval" || !!i.turnTrace?.needMeSnapshots?.some(
      (u) => u.status === "pending" && (u.source === "orca_gate" || u.source === "orca_permission")
    )
  ) ? !0 : io.some(
    (i) => i.status === "pending" && (i.source === "orca_gate" || i.source === "orca_permission")
  ), [O.project.collaborationRoom?.messages, io]);
  b.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !no) {
      rs((g) => g.length === 0 ? g : []);
      return;
    }
    const i = A.id, u = O.projectChatEpoch, y = Me.map((g) => g.botId);
    return xn(async (g) => {
      const I = await t({
        environmentId: xe,
        botIds: y,
        includeOrchestration: xi
      }).catch(() => ({ ok: !1, items: [] }));
      !g() || !l.isCurrentChatSession(i, u) || !I.ok || rs((T) => T.length === 0 && I.items.length === 0 || T.length === I.items.length && T.every((R, M) => {
        const N = I.items[M];
        return R.snapshotId === N.snapshotId && R.source === N.source && R.itemId === N.itemId && R.version === N.version && R.gateId === N.gateId && R.status === N.status && R.question === N.question && R.context === N.context && R.selectedSummary === N.selectedSummary && (R.options?.length ?? 0) === (N.options?.length ?? 0);
      }) ? T : [...I.items]);
    }, 3500);
  }, [
    e,
    l,
    A.id,
    O.projectChatEpoch,
    no,
    Me,
    xe,
    xi
  ]);
  const lc = b.useCallback(
    async (t, i, u) => {
      const y = A.id, g = O.projectChatEpoch, I = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, T = () => ao((F) => {
        if (!F[I]) return F;
        const D = { ...F };
        return delete D[I], D;
      });
      if (t.source === "orca_bot_item" && t.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const F = await e.resolveOrcaBotItemNeedsYou({
          environmentId: t.environmentId ?? xe,
          itemId: t.itemId,
          expectedVersion: t.version ?? 1,
          comment: i,
          ...u?.length ? { selectedOptions: u } : {}
        });
        if (!l.isCurrentChatSession(y, g)) return;
        if (F.ok) {
          T();
          const D = F.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, F.selectedSummary ?? i, D), rs(
            (W) => W.filter((V) => V.itemId !== t.itemId)
          );
          return;
        }
        F.versionConflict && F.refreshedItem && rs(
          (D) => D.map(
            (W) => W.itemId === t.itemId ? F.refreshedItem : W
          )
        ), ao((D) => ({
          ...D,
          [I]: F.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const R = t.environmentId ?? xe;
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
      l.isCurrentChatSession(y, g) && (N.ok ? (T(), l.resolveNativeNeedMeInProject(t, i, (/* @__PURE__ */ new Date()).toISOString()), rs(
        (F) => F.filter(
          (D) => (D.snapshotId ?? `${D.source}:${D.itemId ?? D.gateId ?? D.approvalId ?? D.sessionId ?? D.question}`) !== I
        )
      )) : ao((F) => ({
        ...F,
        [I]: N.messageZh || N.error || "确认提交失败"
      })));
    },
    [e, xe, l, A.id, O.projectChatEpoch]
  ), dc = b.useCallback(
    async (t, i) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const u = A.id, y = O.projectChatEpoch, g = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: i.sourceUriOrPath,
        displayName: i.displayName,
        caption: i.caption,
        kind: i.kind,
        projectFilePath: Z
      });
      if (l.isCurrentChatSession(u, y)) {
        if (g.ok && g.authorized && g.playbackUrl) {
          cs.current.add(g.playbackUrl);
          const I = `${u}\0${Z ?? ""}\0${t}\0${i.sourceUriOrPath}`;
          Ue.current.set(I, {
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType,
            sizeBytes: g.sizeBytes
          }), dt((T) => {
            const R = `${t}\0${i.sourceUriOrPath}`;
            if (!T.has(R)) return T;
            const M = new Set(T);
            return M.delete(R), M;
          }), l.updateMessageIntermediateMedia(t, {
            ...i,
            authorized: !0,
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType ?? i.mimeType,
            sizeBytes: g.sizeBytes ?? i.sizeBytes
          });
        } else
          g.ok || dt((I) => {
            const T = `${t}\0${i.sourceUriOrPath}`;
            if (I.has(T)) return I;
            const R = new Set(I);
            return R.add(T), R;
          }), he(g.error ?? "无法授权读取该本机媒体文件。");
        return g;
      }
    },
    [e, l, Z, A.id, O.projectChatEpoch]
  ), uc = b.useCallback(
    async (t) => e?.resolveChatIntermediateMedia ? await e.resolveChatIntermediateMedia({
      ...t,
      projectFilePath: t.projectFilePath ?? Z
    }) : {
      ok: !1,
      authorized: !1,
      sourceUriOrPath: t.mediaPathOrUri,
      displayName: t.displayName ?? t.mediaPathOrUri,
      kind: t.kind ?? "file"
    },
    [e, Z]
  ), pc = b.useCallback(
    async (t, i) => {
      const u = e?.resolveChatIntermediateMedia;
      if (!u || i.sourceUriOrPath.startsWith(("https:"+"//")) || i.sourceUriOrPath.startsWith(("http:"+"//")))
        return null;
      const y = A.id, g = O.projectChatEpoch, I = Z, T = `${y}\0${I ?? ""}\0${t}\0${i.sourceUriOrPath}`;
      i.playbackUrl && cs.current.delete(i.playbackUrl), Ue.current.delete(T);
      try {
        const R = await u({
          mediaPathOrUri: i.sourceUriOrPath,
          displayName: i.displayName,
          caption: i.caption,
          kind: i.kind,
          projectFilePath: I
        });
        return !ls.current || !l.isCurrentChatSession(y, g) || be.current !== I ? null : (R.ok && R.authorized && R.playbackUrl ? (cs.current.add(R.playbackUrl), Ue.current.set(T, {
          playbackUrl: R.playbackUrl,
          mimeType: R.mimeType,
          sizeBytes: R.sizeBytes
        }), dt((M) => {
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
        })) : (Ue.current.set(T, "denied"), R.ok || dt((M) => {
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
        return ls.current && l.isCurrentChatSession(y, g) && be.current === I && (Ue.current.set(T, "denied"), dt((R) => {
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
    [e, l, Z, A.id, O.projectChatEpoch]
  ), hc = b.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith(("https:"+"//"))) {
        let i = t.sourceUriOrPath;
        if (e.authorizeChatIntermediateMedia) {
          const y = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: t.sourceUriOrPath,
            displayName: t.displayName,
            caption: t.caption,
            kind: t.kind,
            projectFilePath: Z
          });
          if (!y.ok || !y.authorized) {
            he(y.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
          i = y.sourceUriOrPath;
        }
        const u = await e.importActionLocalMedia(i);
        if (u.ok) {
          l.importMediaFiles([u.media]);
          return;
        }
        he(u.error);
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
    [e, l, Z]
  ), mc = b.useMemo(
    () => Ru({
      roomMode: Me.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!$e?.runtimeReachable,
      linkedBotCount: Me.length
    }),
    [Me.length, $e?.runtimeReachable]
  );
  b.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: Z,
      activeProjectRevision: A.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Le,
      linkedStudioBots: Me.map((t) => t.botId),
      permissionMode: A.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...zt.map((t) => t.decisionId),
        ...io.map((t) => t.snapshotId ?? t.itemId ?? t.gateId ?? "").filter(Boolean)
      ],
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    Z,
    A.revision,
    s,
    Le,
    Me,
    A.permissionMode,
    zt
  ]);
  const Vt = () => {
    if (e?.discoverStudioBots) {
      wt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: Z
      }).then((t) => {
        Xt.current = t.groupBindingSignature;
        const i = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        Kt(t), qs(i), oi(t?.probeDurationMs), l.syncDiscoveredStudioBots(i), Ke(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        wt(!1);
      });
      return;
    }
    dn();
  }, rn = (t) => {
    t.mcpInstallStatuses && Cs((i) => {
      const u = new Set(i);
      for (const y of t.mcpInstallStatuses)
        y.status === "failed" ? u.add(y.botId) : u.delete(y.botId);
      return u;
    });
  }, fc = async (t, i = "local") => {
    if (!Po.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        Bi(t, "bind", !0);
        return;
      }
      Po.current.add(t);
      try {
        const u = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: i
        });
        Cs((y) => {
          const g = new Set(y);
          return u.ok && u.hasVideoStudioMcp ? g.delete(t) : g.add(t), g;
        }), Ze(u.ok ? "success" : "error"), Ke(u.messageZh), u.ok && Vt();
      } catch (u) {
        Cs((y) => {
          const g = new Set(y);
          return g.add(t), g;
        }), Ze("error"), Ke(u instanceof Error ? u.message : "重装 MCP 失败");
      } finally {
        Po.current.delete(t);
      }
    }
  }, Bi = (t, i, u) => {
    const g = Se.find((T) => T.botId === t)?.displayName ?? t, I = i === "bind" ? u ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: g,
        projectPath: Z,
        action: i,
        attachVideoStudioMcp: I
      }).then((T) => {
        Rt(null), Ze(T.ok ? "success" : "error"), Ke(T.messageZh), i === "bind" && I && Cs((R) => {
          const M = new Set(R);
          return T.mcpAttached ? M.delete(t) : M.add(t), M;
        }), T.ok && Vt();
      }).catch((T) => {
        Rt(null), Ze("error"), Ke(
          T instanceof Error && T.message ? T.message : "授权或绑定 Studio Bot 失败"
        ), i === "bind" && I && Cs((R) => {
          const M = new Set(R);
          return M.add(t), M;
        });
      });
      return;
    }
    qs(
      (T) => T.map((R) => {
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
    ), Rt(null), Ze("success"), Ke(
      i === "bind" ? `已将「${g}」加入当前工程协作绑定。` : `已将「${g}」移出当前工程协作绑定。`
    );
  }, _i = () => {
    const t = Se.filter(
      (I) => I.origin === "orca_real_bot"
    );
    if (t.length === 0) return [];
    const i = t.filter((I) => I.linkState !== "unrelated_hidden"), u = t.filter((I) => I.linkState === "unrelated_hidden"), y = (I) => ({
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
      sourceMode: xt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: i.map(y)
    }), u.length > 0 && g.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: xt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: u.map(y)
    }), g;
  }, wi = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Kn(!0), at(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(xt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, i]) => {
        Mo(t), Hn(
          i.length > 0 ? i : _i()
        );
      }).catch((t) => {
        at(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Kn(!1);
      });
      return;
    }
    S || Hn(_i());
  }, cn = (t) => {
    Xa(t), at(null), it(null), Un(!0), wi();
  }, gc = (t) => {
    if (at(null), e?.importOrcaGroupToProject) {
      Jt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: Z
      }).then((M) => {
        rn(M), Ks(M), Ao(M.groupName), yt("success"), it(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && l.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), Vt();
      }).catch((M) => {
        at(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        Jt(!1);
      });
      return;
    }
    const i = Fn.find((M) => M.groupId === t.groupId), u = [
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
    ], y = new Map(u.map((M) => [M.botId, M])), g = t.memberBotIds && t.memberBotIds.length > 0 ? t.memberBotIds.map((M) => y.get(M)).filter((M) => !!M) : i?.members ?? [];
    if (g.length === 0) {
      at("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const I = g.find((M) => M.botId === t.defaultResponderBotId) ?? g[0], T = t.groupName ?? i?.name ?? "Orca 协作群", R = g.map((M) => M.displayName);
    Ao(T), I && l.setDefaultResponderBotId(I.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: g.map((M) => M.botId)
    }), Ks({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: xt,
      groupName: T,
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
      ...xt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: oa(
          T,
          R,
          Z
        )
      } : {},
      messageZh: `已接入团队「${T}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    }), yt("success"), it(
      `已接入团队「${T}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    );
  }, Ai = async (t) => {
    rn(t), Ks(t), Mo(t.modeUsed), Ao(t.groupName);
    const i = t.linkedBotIds.length, u = t.memberStatuses.length > 0 && i === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || u) {
      _o(!1), yt("success"), it(
        t.messageZh ?? `团队「${t.groupName}」全部 ${i} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Vt();
      return;
    }
    const y = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (y ? await Wt(y) : !1) ? (_o(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (yt("info"), it(
      t.targetHintZh ?? t.messageZh ?? po
    )) : (yt("warning"), it(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (yt("info"), it(
      t.targetHintZh ?? t.messageZh ?? po
    ))) : (_o(!0), yt("warning"), it(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Vt();
  }, yc = (t) => {
    if (at(null), e?.provisionTeamFromTemplate) {
      Jt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: Z
      }).then((N) => Ai(N)).catch((N) => {
        at(
          N instanceof Error ? N.message : "生成建队指令失败"
        );
      }).finally(() => {
        Jt(!1);
      });
      return;
    }
    const i = _u(t.templateId);
    if (!i) return;
    const u = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? i.members.filter((N) => t.selectedRoleKeys.includes(N.roleKey)) : i.members, y = t.groupName?.trim() || i.defaultGroupName, g = u.map((N, F) => {
      const D = t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName;
      return {
        roleKey: N.roleKey,
        requestedName: D,
        displayName: D,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : F === 0,
        hasVideoStudioMcp: !1
      };
    }), I = u.map((N, F) => ({
      name: t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName,
      purpose: N.purposeOneLine,
      isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : F === 0
    })), T = wu({
      groupName: y,
      members: I,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), R = I.map(
      (N) => Au({
        name: N.name,
        purpose: N.purpose,
        ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: T,
      targetHintZh: po,
      offerCommands: R,
      modeUsed: xt,
      groupName: y,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: g,
      ...xt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: oa(
          y,
          g.map((N) => N.displayName),
          Z
        )
      } : {},
      messageZh: po
    };
    Ai(M);
  }, vc = (t) => {
    if (at(null), e?.refreshTemplateProvisioningStatus) {
      Jt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: Z
      }).then((i) => {
        rn(i), Ks(i), Mo(i.modeUsed);
        const u = i.memberStatuses.filter(
          (y) => y.state === "ready_linked"
        ).length;
        yt(u > 0 ? "success" : "info"), it(
          i.messageZh ?? `已刷新：当前已就绪 ${u} / ${i.memberStatuses.length}。`
        ), i.linkedBotIds.length > 0 && Vt();
      }).catch((i) => {
        at(
          i instanceof Error ? i.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Jt(!1);
      });
      return;
    }
    yt("info"), it(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, bc = (t, i) => {
    const u = async (y) => {
      if (!y.ok) {
        Rt(y.botPromptText || null), Ze("error"), Ke(y.messageZh);
        return;
      }
      if (y.cardPoppedInOrca === !0) {
        wo(!1), Rt(null), Ze("success"), Ke(y.messageZh);
        return;
      }
      if (Rt(y.botPromptText), !await Wt(y.botPromptText)) {
        wo(!0), Ze("warning"), Ke(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (wo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Ze("warning"), Ke(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Ze("info"), Ke(y.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: i }).then((y) => u(y)).catch((y) => {
        Rt(null), Ze("error"), Ke(
          y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const y = xu({ name: t, purpose: i }), g = Bu(t);
      u({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: y,
        targetHintZh: g,
        messageZh: g
      });
    } catch (y) {
      Rt(null), Ze("error"), Ke(
        y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ei = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Me.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Me.map((u) => u.botId)
    }), qs(
      (u) => u.map((y) => ({ ...y, isDefaultLead: y.botId === t }))
    );
    const i = Se.find((u) => u.botId === t);
    te(
      `已将「${i?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, ln = async (t) => {
    let i = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        i = (await e.continueInOrca({
          projectPath: Z ?? A.orcaConnection?.boundProjectPath ?? null,
          ...t
        })).messageZh;
      else if (e?.openOrcaApp) {
        const u = await e.openOrcaApp();
        i = u.ok ? "已打开 Orca 桌面端。" : u.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (u) {
      i = `无法打开 Orca：${u instanceof Error ? u.message : String(u)}`;
    }
    return pr(i), i;
  }, ji = (t, i) => {
    if (!Vs || An(t) || i && i.length > 0) return !1;
    const u = [
      ...Se,
      ...Nt(Le)
    ].flatMap(
      (y) => [y.botId, y.displayName, y.displayName.replace(/\s+/g, ""), y.alias, y.mentionHandle].filter((g) => !!g).map((g) => g.trim().replace(/^@/, "").toLowerCase())
    );
    return ju(t, u).length === 0;
  }, Oi = G === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", As = async (t, i) => {
    if (ji(i.content, i.explicitMentions)) {
      he(Oi);
      return;
    }
    const u = Pe.current, y = () => Pe.current === u && l.isCurrentChatSession(A.id, O.projectChatEpoch);
    if (!y()) return;
    Zn(({ [t]: I, ...T }) => T);
    let g;
    try {
      const I = Date.now(), T = A.tracks.flatMap((N) => N.clips), R = i.rotateOnModelChange ?? vr, M = await e?.sendRoomMessage?.({
        ...i,
        sourceCarrier: s,
        requireOrca: !0,
        ...xe && !i.environmentId ? { environmentId: xe } : {},
        ...as && !R && !i.preferredSessionId && Qe ? {
          preferredSessionId: as,
          preferredSessionBotId: Qe
        } : {},
        ...vt && !i.agentId ? { agentId: vt } : {},
        ...Dt && !i.modelId ? { modelId: Dt } : {},
        ...Ts && !i.effort ? { effort: Ts } : {},
        ...R ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: A.name.slice(0, 256),
          width: A.settings.width,
          height: A.settings.height,
          fps: A.settings.fps,
          clipCount: T.length,
          durationSec: T.reduce((N, F) => Math.max(
            N,
            Tt(F.timelineStart) + Tt(F.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Vs ? void 0 : Le ?? void 0,
          liveProject: A
        }
      });
      if (!y()) return;
      if (R && M?.ok && ts(!1), M?.dispatchedTargets?.length) {
        const N = Date.now();
        zs((V) => {
          const de = { ...V };
          for (const le of M.dispatchedTargets)
            le.botId && le.chatId && (de[le.botId] = le.chatId);
          return de;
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
        const F = l.getCollaborationRoom().messages, D = [];
        let W = !1;
        for (const V of M.dispatchedTargets) {
          const de = `msg_orca_${V.turnTag}`;
          if (F.some(
            (ie) => ie.messageId === de && ie.turnTrace?.state === "working"
          ))
            u.set(de, {
              target: V,
              expiresAt: N + go,
              maxWallClockAt: N + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), W = !0;
          else {
            const ie = l.findConvergedCollaborationMessage(de, V.turnTag);
            ie && D.push(ie);
          }
        }
        W && (l.setActivePendingMessageIds(new Set(Pe.current.keys())), Zs.current(500));
        for (const V of D)
          if (await Sa(l, V, e, us), !y()) return;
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
      Zn((T) => ({ ...T, [t]: I }));
    }
  }, Ic = async () => {
    rt.current += 1;
    const t = rt.current;
    for (const [i] of Pe.current)
      l.updateCollaborationMessageTurnState(i, "interrupted", {
        recordHistory: !1
      });
    if (Pe.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Ws(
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
        ...Uo?.activeChainId ? { rootUserMessageId: Uo.activeChainId } : {}
      }).catch(() => {
      });
      i?.relayStatus && rt.current === t && l.isCurrentChatSession(A.id, O.projectChatEpoch) && Ws(i.relayStatus);
    }
    te("已停止团队协作，后续接力已取消。");
  }, Ni = b.useRef(/* @__PURE__ */ new Set()), $i = A.name && A.name.trim() && A.name.trim() !== "未命名工程" ? A.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ds = async (t) => {
    he(null);
    const i = An(t.content);
    if (i === "/handoff-orca") {
      await ln();
      return;
    }
    if (ji(t.content)) {
      he(Oi);
      return;
    }
    const u = `${A.id}:${O.projectChatEpoch}`, y = A.tracks.every((R) => R.clips.length === 0), g = nn.messages.length > 0;
    let I = t.content;
    if (!vo(i) && y && !g && !Ni.current.has(u) && (Ni.current.add(u), e?.manageAestheticSim))
      try {
        const R = await e.manageAestheticSim({
          action: "query",
          scopeTag: $i,
          limit: 5
        });
        if (!l.isCurrentChatSession(A.id, O.projectChatEpoch))
          return;
        if (R.ok && R.rules.length > 0) {
          const M = ep(R.rules);
          M && !I.includes("[OVS-Aesthetic-SIM]") && (I = `${M}

${I}`);
        }
      } catch {
      }
    if (!vo(i) && Me.length > 0) {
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
      }], Se, !1), await As(R, { ...t, content: I });
      return;
    }
    const T = l.dispatchCollaborationRoomTurn(
      {
        content: t.content,
        attachments: t.attachments,
        sourceCarrier: s
      },
      Nt(Le)
    );
    if (!T.ok) {
      he(T.messageZh);
      return;
    }
    vo(i) && te(T.summaryZh), T.linkedPatchId && bt(T.linkedPatchId);
  }, dn = () => {
    if (!e?.probeOrcaHost) {
      Kt(_n);
      return;
    }
    wt(!0), e.probeOrcaHost().then((t) => {
      Kt(t), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: t.runtimeReachable
      });
    }).finally(() => {
      wt(!1);
    });
  }, Di = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && dn();
    });
  }, un = async () => {
    const t = Z ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Pe.current.keys()));
      const i = l.sanitizeProjectForSave(l.getSnapshot().project), u = await e.bindAndWatchProjectFile(
        i,
        t
      );
      if (u.ok && u.filePath) {
        const y = u.filePath !== be.current, g = y ? ++oe.current : oe.current;
        return y && (J(null), X(!1)), be.current = u.filePath, _t(u.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: u.filePath,
          liveSyncPhase: "watching"
        }), Gt(`已绑定 Live Sync：${u.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(u.filePath).then((I) => {
          g !== oe.current || be.current !== u.filePath || l.setGitHubBinding(I);
        }).catch(() => {
        }), u.filePath;
      }
      return null;
    }
    return t;
  }, kc = async () => {
    ns(!0), De(null);
    try {
      const t = await un();
      if (!t)
        return De(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const i = t.split(/[/\\]/).pop() ?? t;
      return De(
        `已保存到独立工程目录（${i}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return De(bs(t)), null;
    } finally {
      ns(!1);
    }
  }, pn = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const i = ++oe.current;
      Ne(!1), qe(void 0), J(null), X(!1), De(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), be.current = t.filePath, _t(t.filePath), Gt(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Pe.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((u) => {
        i !== oe.current || be.current !== t.filePath || l.setGitHubBinding(u);
      }).catch(() => {
      });
    });
  }, Sc = () => {
    e?.listLocalProjects && (Ss(!0), e.listLocalProjects().then((t) => $t(t)).catch(() => {
    }).finally(() => Ss(!1)));
  }, Cc = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((i) => {
      if (!i) return;
      const u = ++oe.current;
      Ne(!1), qe(void 0), tt(!1), J(null), X(!1), De(null), l.applyExternalProjectDocument(i.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: i.filePath, liveSyncPhase: "watching" }), be.current = i.filePath, _t(i.filePath), Gt(`已打开：${i.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Pe.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(i.filePath).then((y) => {
        u !== oe.current || be.current !== i.filePath || l.setGitHubBinding(y);
      }).catch(() => {
      });
    });
  }, Li = () => {
    e?.newProject && e.newProject().then((t) => {
      oe.current += 1, Ne(!1), qe(void 0), lt({ scopeKey: Ie.current, urls: {} }), tt(!1), te(null), he(null), J(null), X(!1), De(null), be.current = t.orcaConnection?.boundProjectPath ?? null, _t(t.orcaConnection?.boundProjectPath ?? null), Gt("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      Gt(t instanceof Error ? t.message : String(t));
    });
  }, Pc = () => {
    !e?.importProjectAsTimelineDialog || _e || (Xe(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Ne(!1), qe(void 0), l.importProjectAsTimeline(t.project) && te(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      he(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      Xe(!1);
    }));
  }, Ui = () => {
    const t = l.getSnapshot().project, i = $s(t), u = Mt(t);
    return i.find((y) => y.id === u)?.name ?? "主时间轴";
  }, us = async () => {
    if (!ee || !e?.createGitCheckpoint) return;
    const t = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const i = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(i, t, !1);
        const u = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${Ui()}）`
        });
        u.binding && l.setGitHubBinding(u.binding), je && Es();
      } catch {
      }
  }, Es = (t) => {
    const i = ++oe.current, u = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, y = u && !e?.isAutomaticLiveProjectPath?.(u) ? u : null, g = () => {
      const I = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return i === oe.current && I === y;
    };
    if (y && e?.inspectGitHubBinding && e.inspectGitHubBinding(
      y,
      t?.fetchRemote ? { fetchRemote: !0 } : void 0
    ).then((I) => {
      if (!g()) return;
      const T = l.getSnapshot().project.githubBinding;
      if (!t?.fetchRemote && T?.status === "error" && I.status !== "auth_required") {
        l.setGitHubBinding({
          ...I,
          status: "error",
          ...T.lastCommitSummary !== void 0 && !I.lastCommitSummary ? { lastCommitSummary: T.lastCommitSummary } : {},
          ...T.pendingChangeSummary !== void 0 ? { pendingChangeSummary: T.pendingChangeSummary } : {},
          ...T.authGuidanceText !== void 0 && !I.authGuidanceText ? { authGuidanceText: T.authGuidanceText } : {}
        });
        return;
      }
      l.setGitHubBinding(I);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const I = ++ne.current;
      q(!0), e.listGitHubAccountRepos().then((T) => {
        I === ne.current && $(T);
      }).catch((T) => {
        if (I !== ne.current) return;
        const R = T instanceof Error ? T.message : String(T ?? ""), M = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(R);
        $({
          ok: !1,
          status: M ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: M ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        I === ne.current && q(!1);
      });
    }
    y && e?.listGitVersionHistory ? (X(!0), e.listGitVersionHistory({ projectFilePath: y, limit: 20 }).then((I) => {
      g() && J(I);
    }).catch(() => {
    }).finally(() => {
      i === oe.current && X(!1);
    })) : X(!1);
  }, Tc = (t) => {
    const i = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, u = i && !e?.isAutomaticLiveProjectPath?.(i) ? i : null;
    !u || !e?.rollbackGitVersion || (ns(!0), De(null), e.rollbackGitVersion({ projectFilePath: u, targetSha: t }).then((y) => {
      y.ok && y.restoredProject ? (Ne(!1), qe(void 0), l.applyExternalProjectDocument(y.restoredProject), y.binding && l.setGitHubBinding(y.binding), De(y.message), Es()) : (y.binding && l.setGitHubBinding(y.binding), De(bs(y.message, y.code)));
    }).catch((y) => {
      De(bs(y));
    }).finally(() => {
      ns(!1);
    }));
  }, hn = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Pe.current.keys()));
    const i = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(i, Z, t).then((u) => {
      if (u.ok && u.filePath) {
        const y = be.current ?? Z, g = u.filePath !== y;
        g && (oe.current += 1, be.current = u.filePath, J(null), X(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: u.filePath, liveSyncPhase: "watching" })), _t(u.filePath), Gt(`已保存：${u.filePath.split(/[/\\]/).pop()}`), g && Es();
      }
    });
  }, Mc = (t) => {
    bi(!0), he(null), l.runFourBotDemoPipeline({ templateId: t }).then((i) => {
      const u = (/* @__PURE__ */ new Date()).toISOString(), y = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: st["director-bot"].displayNameZh,
        content: i.messageZh,
        mentions: [],
        routedToBotIds: [...i.activeBotRoles],
        sourceCarrier: s,
        ...i.patchIds[0] ? { linkedProposalId: i.patchIds[0] } : {},
        createdAtIso: u
      };
      l.appendCollaborationMessages([y], Se), te(
        `${i.messageZh}（耗时 ${(i.elapsedMs / 1e3).toFixed(2)}s）`
      ), i.patchIds[0] && bt(i.patchIds[0]);
    }).finally(() => {
      bi(!1);
    });
  }, Rc = (t, i) => {
    ns(!0), De(null), Bh({
      action: t,
      options: i,
      store: l,
      hostAdapter: e,
      boundProjectPath: Z,
      bindProject: un,
      onPausePlayback: () => {
        Ne(!1), qe(void 0);
      }
    }).then((u) => {
      De(u.statusMessage), u.ok && Es();
    }).catch((u) => {
      De(bs(u));
    }).finally(() => {
      ns(!1);
    });
  }, Fi = (t) => {
    he(null), us().then(() => {
      const i = l.acceptBotPatch(t);
      if (!i.ok) {
        he(i.error ?? "采纳提案失败");
        return;
      }
      Ft === t && bt(null), te("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, js = async (t, i, u) => {
    if (!gt.current.has(t.decisionId)) {
      if (he(null), t.providerBudgetRequest) {
        const y = t.providerBudgetRequest;
        if (i.actionType === "cancel") {
          const g = e?.rejectUniversalProviderBudget;
          gt.current.add(t.decisionId), Hs(new Set(gt.current));
          try {
            g && await Promise.resolve(g({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            gt.current.delete(t.decisionId), Hs(new Set(gt.current)), l.removePendingNeedsMeCard(t.decisionId), te(
              G === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (i.actionType === "approve_plan" || i.actionType === "raise_cap") {
          const g = i.payload?.maxBudgetCeilingUsd, I = typeof g == "number" && Number.isFinite(g) && g > 0 ? g : y.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            he(
              G === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          gt.current.add(t.decisionId), Hs(new Set(gt.current));
          try {
            const T = await e.approveUniversalProviderBudget({
              projectId: y.projectId,
              providerId: y.providerId,
              modelId: y.modelId,
              inputSha256: y.inputSha256,
              maxBudgetCeilingUsd: I,
              decisionId: t.decisionId
            });
            if (!T.ok) {
              he(T.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), te(
              G === "zh-CN" ? `已授权 ${y.modelId} 单次上限 $${T.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${y.modelId} up to $${T.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const R = Me.find((N) => N.botId === Le) ?? Me[0], M = Vs && R ? `@${R.displayName} ` : "";
            ds({
              content: `${M}已批准 ${y.modelId} 单次预算上限 $${T.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${T.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (T) {
            he(
              T instanceof Error ? T.message : G === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            gt.current.delete(t.decisionId), Hs(new Set(gt.current));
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
        g.ok ? (Ht(null), te(
          `已采纳冲突方案（${g.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : he(g.messageZh);
        return;
      }
      if (i.actionType === "approve_plan" || i.actionType === "downgrade_local" || i.actionType === "raise_cap" || i.actionType === "cancel") {
        const y = typeof i.payload?.timelineProposalId == "string" ? i.payload.timelineProposalId : null;
        if (y) {
          if (i.actionType === "cancel")
            l.rejectTimelineEditProposal(y), te("已取消本次时间线提案，原镜头保持不变。");
          else if (i.actionType === "approve_plan") {
            await us();
            const I = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            I.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : he(I.messageZh);
          } else {
            await us();
            const I = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            I.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : he(I.messageZh);
          }
          return;
        }
        const g = l.getSnapshot().activeExecutionPlan;
        if (g && (!t.planId || g.planId === t.planId)) {
          const I = typeof i.payload?.runCostCapUsd == "number" ? i.payload.runCostCapUsd : void 0, T = l.approveExecutionPlan({
            plan: g,
            action: i.actionType,
            ...u ? { stepOverrides: u } : {},
            ...I !== void 0 ? { raisedRunCostCapUsd: I } : {}
          });
          if (!T.ok) {
            he(T.messageZh);
            return;
          }
          if (T.cancelled) {
            te(T.messageZh);
            return;
          }
          ec();
          return;
        }
        if (i.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), te("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), te("已按你的选择处理待决策项。");
      }
    }
  }, Hi = (t, i) => {
    const u = i.trim();
    if (!u) return;
    if (u.includes("本地") || u.includes("免费") || u.includes("0")) {
      const g = t.options.find((I) => I.actionType === "downgrade_local");
      if (g) {
        js(t, g);
        return;
      }
    }
    if (u.includes("取消") || u.includes("停止") || u.includes("保留")) {
      const g = t.options.find((I) => I.actionType === "cancel");
      if (g) {
        js(t, g);
        return;
      }
    }
    const y = t.options.find((g) => g.recommended) ?? t.options[0];
    y && (js(t, y), te(`已收到自由回复「${u}」，按推荐路径继续执行。`));
  }, Ki = (t) => {
    const i = l.rollbackConflictResolution({
      auditId: t,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!i.ok) {
      he(i.messageZh);
      return;
    }
    he(null), te(
      `已一键撤销合并（耗时 ${i.elapsedMs}ms），原有时间线与 ${i.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, xc = async (t, i) => {
    let u = i?.overlayAssets;
    if (t === "local-render" && !u && e?.captureOverlayAssets) {
      const g = l.getSnapshot().project, I = l.exportProvider.createDefaultLocalRenderSpec(g, i?.localRender);
      u = await e.captureOverlayAssets(g, I, {
        outputDir: i?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    l.planExport(t, { ...i, overlayAssets: u });
    const y = l.getSnapshot().lastExportPreview;
    if (e && y) {
      const g = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: t === "local-render" ? `${y.fileName}.txt` : y.fileName,
        mimeType: y.mimeType,
        ...g ? { bytes: g.encode(y.content) } : {}
      });
    }
  }, Wt = async (t) => {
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
  }, Bc = b.useCallback((t) => l.renameProject(t), [l]), _c = b.useCallback(() => {
    We(!1), et(!1), Re(!1), Ce((t) => !t);
  }, []), wc = b.useCallback(() => {
    We(!1), et(!1), Re(!1), Ae((t) => !t);
  }, []), Ac = Y(() => {
    Ce(!1), Ae(!1), We(!1), et(!1), Re((t) => {
      const i = !t;
      return i && Sc(), i;
    });
  }), Gi = b.useCallback(() => tt((t) => !t), []), Ec = b.useCallback(() => {
    We(!1), Re(!1), et((t) => !t);
  }, []), jc = b.useCallback(() => {
    pi("otio"), Ho(!0);
  }, []), Oc = b.useCallback(
    () => me((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Nc = b.useCallback(() => {
    Ce(!1), Ae(!1), et(!1), Re(!1), We((t) => !t);
  }, []), $c = b.useCallback((t) => l.canUndoChatActions(t), [l]), Dc = b.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), Lc = Y((t) => {
    us().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), Uc = Y((t, i, u) => {
    l.confirmChatMedia(
      t,
      i,
      u,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Fc = Y((t, i) => {
    l.confirmAllChatMedia(
      t,
      i,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Hc = b.useCallback((t) => {
    fr(t), Yt(null), es(null);
  }, []), Kc = Y((t) => {
    $o(t), Yt(null), es(null), as && ts(!0);
  }), Gc = Y((t, i) => {
    Yt(t), i && es(i), as && ts(!0);
  }), zc = Y((t) => {
    es(t), as && ts(!0);
  }), ro = b.useRef(0), zi = Y((t) => {
    if (!t || !e?.listMemberSessions) return;
    const i = ++ro.current;
    Yn(!0), e.listMemberSessions({ environmentId: xe, memberId: t }).then((u) => {
      Do((y) => ({ ...y, [t]: u })), ro.current === i && Ms(u);
    }).catch(() => {
      ro.current === i && Ms([]);
    }).finally(() => {
      ro.current === i && Yn(!1);
    });
  }), Vc = Y((t) => {
    Xn(t);
    const i = Jn[t];
    Ms(i ?? []);
  }), Wc = Y(
    async (t) => e?.readMemberSessionHistory ? await e.readMemberSessionHistory({
      environmentId: xe,
      memberId: t.memberId,
      sessionId: t.sessionId,
      limit: t.limit ?? 60
    }) : {
      ok: !1,
      environmentId: xe,
      memberId: t.memberId,
      sessionId: t.sessionId,
      messages: [],
      error: "当前宿主暂不支持读取成员历史会话。"
    }
  ), Zc = Y(() => {
    const t = Qe ?? Le ?? Me[0]?.botId;
    t && (Xn(t), zi(t));
  }), qc = Y((t) => {
    Qe && zs((i) => ({
      ...i,
      [Qe]: t
    })), ts(!1);
  }), Qc = Y(() => {
    const t = Qe;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: xe,
      memberId: t,
      ...vt ? { agentId: vt } : {},
      ...Dt ? { modelId: Dt } : {},
      ...Ts ? { effort: Ts } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((i) => {
      i.ok ? (zs((u) => ({
        ...u,
        [t]: i.session.sessionId
      })), Ms((u) => [i.session, ...u]), Do((u) => ({
        ...u,
        [t]: [i.session, ...u[t] ?? []]
      })), ts(!1), te(`已为成员开启新对话：${i.session.title}`)) : he(i.error);
    });
  }), Jc = Y((t, i) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: xe,
      sessionId: t,
      title: i
    }).then((u) => {
      u.ok && (Ms(
        (y) => y.map((g) => g.sessionId === t ? { ...g, title: u.title } : g)
      ), Qe && Do((y) => ({
        ...y,
        [Qe]: (y[Qe] ?? []).map(
          (g) => g.sessionId === t ? { ...g, title: u.title } : g
        )
      })));
    });
  }), Xc = b.useCallback((t) => Cr(t), []), Yc = Y((t) => {
    ds({ ...t, deliveryMode: "steer_now" });
  }), el = Y(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const i = await e.resolveRuntimeApproval(t);
    return te(i.messageZh), i;
  }), tl = Y((t, i) => {
    const u = Eo[t.messageId], y = u && "error" in u ? u.botIds : void 0;
    if (i.kind === "cold_launch")
      zs((g) => {
        const I = { ...g };
        for (const T of y ?? (an ? [an] : []))
          delete I[T];
        return I;
      }), As(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y,
        rotateOnModelChange: !0
      });
    else if (i.kind === "switch_fallback_model") {
      const g = No.find((T) => T.modelId !== Dt) ?? No[0], I = jo.find((T) => T.agentId !== vt) ?? jo[0];
      g && Yt(g.modelId), I && $o(I.agentId), As(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y,
        agentId: i.agentId ?? I?.agentId,
        modelId: i.modelId ?? g?.modelId,
        rotateOnModelChange: !0
      });
    } else
      As(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y
      });
  }), sl = Y((t, i) => {
    ti(t ?? Le ?? null), ei(i ?? "soul"), Lo(!0);
  }), ol = Y(Ei), nl = b.useCallback(() => Co(!0), []), il = Y(() => cn("import-group")), al = Y(() => cn("create-template")), rl = Y(ln), cl = b.useCallback(
    (t) => !!Pe.current.get(t)?.blocked,
    []
  ), ll = Y((t) => {
    const i = Pe.current.get(t);
    if (!i?.blocked) return;
    i.blocked = !1, i.failures = 0;
    const u = Date.now();
    i.expiresAt = u + go, i.maxWallClockAt = Math.max(i.maxWallClockAt, u + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: i.interimText ?? `正在重新获取「${i.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Zs.current(0);
  }), dl = Y((t) => {
    const i = Eo[t.messageId];
    i && "error" in i && As(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: i.botIds
    });
  }), ul = Y(ds), pl = b.useCallback((t) => {
    const i = Pe.current.delete(t);
    l.setActivePendingMessageIds(new Set(Pe.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), te(
      i ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), hl = b.useCallback((t) => {
    xr((i) => [...i, t]), te(`已加入追问队列：${t}`);
  }, []), ml = Y(Mc), fl = Y((t) => {
    ds({ content: t });
  }), gl = Y(
    async ({ videoPath: t, contactSheetPngPath: i }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...i ? { outputPngPath: i } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), yl = Y(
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
      }), !i.ok) || await ds({
        content: `[品味纠偏] ${t.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), i;
    }
  ), vl = b.useCallback(() => {
    pi("local-render"), Ho(!0);
  }, []), bl = Y(
    (t) => {
      const i = t.timecode ?? t.timecodeRange;
      ds({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${i}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), Il = Y(Fi), kl = b.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), Sl = Y((t) => {
    l.rejectBotPatch(t), Ft === t && bt(null);
  }), Cl = Y((t) => {
    Ht(null), ct && Ft === t ? tt(!1) : (bt(t), tt(!0));
  }), Pl = b.useCallback((t, i) => {
    l.promoteTake(t, i);
  }, [l]), Tl = Y((t) => {
    l.setExecutionPermissionMode(t, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), te({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[t]);
  }), Ml = Y((t, i) => {
    const u = A.budgetGuard?.cycleCostCapUsd ?? 20, y = Math.max(u, i);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: i,
      cycleCostCapUsd: y
    }), te(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${i.toFixed(2)} / 周期上限 $${y.toFixed(2)}。`
    );
  }), Rl = b.useCallback(() => {
    he(null);
    const t = l.runDemoCostApprovalScenario();
    te(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), xl = b.useCallback(() => {
    he(null);
    const t = l.runDemoMultiBotConflictScenario();
    te(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), Bl = b.useCallback(() => {
    he(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && te(t.messageZh);
    });
  }, [l]), _l = Y(js), wl = Y(Hi), Al = Y((t, i) => {
    ct && Rs?.candidateId === t ? (tt(!1), Ht(null)) : (bt(null), Ht({ candidateId: t, patch: i }), tt(!0));
  }), El = b.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), jl = Y(Ki), Ol = b.useCallback(() => Qs(!0), []), Nl = Y(() => {
    Ic();
  }), $l = b.useCallback(() => {
    he(null);
    const t = l.previewShotModelRouting(!0);
    $r(t);
    const i = t.filter(
      (y) => y.chosenChannel === "local_motion_graphic_ae"
    ).length, u = t.reduce(
      (y, g) => y + g.estimatedCostUsd,
      0
    );
    te(
      `智能选模完成：${i} 个镜头使用本地动效 $0.00，${t.length - i} 个镜头选用已勾选的 fal 模型（预估 $${u.toFixed(2)}）。${t.some((y) => y.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), Dl = Y((t) => {
    tn(t);
  }), Vi = Y(pn), Ll = b.useCallback(() => {
    j.restoreExpandedZone(), Ee(!0), L((t) => t + 1);
  }, [j.restoreExpandedZone]), Ul = b.useCallback(() => Ne((t) => !t), []), Wi = b.useCallback(() => l.undo(), [l]), Zi = b.useCallback(() => l.redo(), [l]), Fl = b.useCallback(() => {
    Lr((t) => {
      const i = !t;
      return i && l.flushBotChoreography(), i;
    });
  }, [l]), Hl = b.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), Kl = Y(() => {
    tn();
  }), Gl = b.useCallback((t) => l.selectClip(t), [l]), zl = b.useCallback((t) => l.scrubPlayhead(t), [l]), Vl = b.useCallback((t) => l.splitClipAtPlayhead(t), [l]), Wl = b.useCallback((t, i) => l.splitClipAtFrame(t, i), [l]), Zl = b.useCallback(
    (t, i, u) => l.moveClip(t, i, u),
    [l]
  ), ql = b.useCallback(
    (t, i, u) => l.trimClip(t, i, u),
    [l]
  ), Ql = b.useCallback((t) => l.rippleDeleteClip(t), [l]), Jl = b.useCallback((t) => l.closeTrackGaps(t), [l]), Xl = b.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), Yl = b.useCallback(async () => {
    if (Ye) return;
    const t = l.getSnapshot().project, i = t.tracks.flatMap((u) => u.clips).find((u) => u.id === t.selectedClipId) ?? t.tracks.filter((u) => u.kind === "audio" || u.kind === "video").flatMap((u) => u.clips).find((u) => u.enabled && u.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(u.mediaRef.uri));
    if (i) {
      if (!e?.cutDeadAir) {
        for (const u of t.tracks)
          (u.kind === "audio" || u.kind === "video") && l.closeTrackGaps(u.id);
        te("已闭合时间轴空隙（1.0x 原速）。");
        return;
      }
      ft(!0);
      try {
        const u = await e.cutDeadAir({
          projectPath: Z,
          timelineId: t.activeTimelineId,
          clipId: i.id,
          attachWordCaptions: !1
        });
        u.ok && u.updatedProject && l.applyWave4Project(u.updatedProject, "去气口/字幕剪辑"), te(
          u.summaryZh ?? u.messageZh ?? (u.ok ? "已完成 1.0x 去气口剪辑。" : "去气口剪辑未执行。")
        );
      } finally {
        ft(!1);
      }
    }
  }, [Z, Ye, e, l]), ed = b.useCallback(() => {
    Go(null), ni(!0);
  }, []), td = b.useCallback(() => {
    ii(!1);
  }, []), sd = b.useCallback(() => {
    ai(!0);
  }, []), od = b.useCallback(() => {
    ai(!1);
  }, []), qi = b.useCallback(() => {
    Er((t) => !t);
  }, []), nd = b.useCallback(
    async (t) => {
      if (!Ko) {
        if (!e?.surgicalEditShot) {
          Go("当前桌面/离线适配器未绑定本地 FFmpeg IPC，请在桌面端运行局部改片。");
          return;
        }
        li(!0);
        try {
          const i = l.getSnapshot().project, u = await e.surgicalEditShot({
            projectPath: Z,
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
          u.ok && u.updatedProject && (l.applyWave4Project(u.updatedProject, `局部改片 (${t.mode})`), ps.current(!0));
          const y = u.summaryZh ?? u.messageZh ?? (u.ok ? "已完成局部改片。" : "局部改片未执行。");
          Go(y), te(y);
        } finally {
          li(!1);
        }
      }
    },
    [Ko, Z, e, l]
  ), id = b.useCallback(async () => {
    if (zo) return;
    const t = l.getSnapshot().project;
    if (!e?.reframeTimeline) {
      l.createTimeline({ name: `${t.name} · 9:16`, settings: { width: 1080, height: 1920 }, switchTo: !1 }), l.createTimeline({ name: `${t.name} · 1:1`, settings: { width: 1080, height: 1080 }, switchTo: !1 }), te("已无损创建 9:16 / 1:1 多画幅时间轴。");
      return;
    }
    di(!0);
    try {
      const i = await e.reframeTimeline({
        projectPath: Z,
        sourceTimelineId: t.activeTimelineId,
        targetAspectRatios: ["9:16", "1:1"],
        trackingMode: "subject_center",
        renderReframedMedia: !1
      });
      i.ok && i.updatedProject && l.applyWave4Project(i.updatedProject, "多画幅时间轴重构"), te(
        i.summaryZh ?? i.messageZh ?? (i.ok ? "已完成 9:16 / 1:1 多画幅重构。" : "多画幅重构未执行。")
      );
    } finally {
      di(!1);
    }
  }, [Z, e, zo, l]), ad = b.useCallback(async () => {
    if (Vo) return;
    const t = l.getSnapshot().project;
    if (!e?.scoreTimelineSfx) {
      te("当前适配器未绑定本地 FFmpeg SFX 合成。");
      return;
    }
    ui(!0);
    try {
      const i = await e.scoreTimelineSfx({
        projectPath: Z,
        timelineId: t.activeTimelineId,
        includeTransitions: !0,
        includeHardCuts: !0,
        includeMotionPeaks: !0,
        generateBgmBed: !1,
        duckingDb: -8,
        style: "cinematic_obsidian"
      });
      i.ok && i.updatedProject && (l.applyWave4Project(i.updatedProject, "帧对齐卡点配效"), ps.current(!0)), te(
        i.summaryZh ?? i.messageZh ?? (i.ok ? "已完成帧对齐卡点配效。" : "卡点配效未执行。")
      );
    } finally {
      ui(!1);
    }
  }, [Z, e, Vo, l]), rd = b.useCallback(
    (t, i, u, y) => {
      l.updateClipInspectParam(t, i, u), e?.patchMotionElement && y && e.patchMotionElement({
        projectPath: Z,
        sourceFilePath: y,
        clipId: t,
        targetId: i,
        operation: "set-const",
        payload: { value: u }
      });
    },
    [Z, e, l]
  ), cd = b.useCallback((t) => l.toggleTrackSolo(t), [l]), ld = b.useCallback((t) => l.toggleTrackMute(t), [l]), dd = b.useCallback((t) => l.toggleTrackLock(t), [l]), ud = b.useCallback((t) => l.toggleTrackHidden(t), [l]), pd = b.useCallback((t) => l.isolateTrackVisibility(t), [l]), hd = b.useCallback(() => l.showAllHiddenTracks(), [l]), md = b.useCallback((t) => l.toggleClipEnabled(t), [l]), fd = b.useCallback(() => {
    l.addVideoTrack();
  }, [l]), gd = b.useCallback(() => {
    l.addAudioTrack();
  }, [l]), yd = b.useCallback(
    (t, i) => {
      l.insertMediaClip(t, i);
    },
    [l]
  ), vd = b.useCallback(
    (t, i, u) => {
      l.upsertSubtitleCue(t, i, u);
    },
    [l]
  ), bd = b.useCallback(() => l.beginHumanTimelineTransaction(), [l]), Id = b.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), kd = b.useMemo(() => {
    const t = (A.assetReferences ?? []).map((y) => `${y.id}:${y.name}:${y.referenceUris.join(",")}`).join("|"), i = $s(A), u = i.map((y) => {
      const I = (y.id === (A.activeTimelineId ?? i[0]?.id) ? A.tracks : y.tracks).map((T) => `${T.id}:${T.clips.map((R) => `${R.id}@${R.mediaRef.uri}`).join(",")}`).join(";");
      return `${y.id}:${y.name}:${I}`;
    }).join("||");
    return `${A.revision}\0${t}\0${u}`;
  }, [A.revision, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId]), Sd = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const i of A.assetReferences ?? [])
      for (const u of i.referenceUris)
        t.add(u);
    return t;
  }, [A.assetReferences]), mn = b.useCallback((t = !0) => {
    if (!e?.listProjectResources) return;
    const i = Ie.current, u = l.getSnapshot().project.id, y = ++Qo.current;
    Ys((g) => {
      const I = g.scopeKey === i, T = I ? g.items : He, R = I ? g.truncated : !1, M = t || g.loading || !I || g.items.length === 0;
      return I && g.items === T && g.truncated === R && g.loading === M && g.error === null ? g : {
        scopeKey: i,
        items: T,
        truncated: R,
        loading: M,
        error: null
      };
    }), e.listProjectResources({ projectId: u }).then((g) => {
      y !== Qo.current || Ie.current !== i || l.getSnapshot().project.id !== u || g.projectId !== u || Ys((I) => {
        const T = I.scopeKey === i ? I.items : He, R = xh(T, g.items);
        return I.scopeKey === i && I.items === R && I.truncated === g.truncated && I.loading === !1 && I.error === null ? I : {
          scopeKey: i,
          items: R,
          truncated: g.truncated,
          loading: !1,
          error: null
        };
      });
    }).catch((g) => {
      y !== Qo.current || Ie.current !== i || Ys((I) => ({
        scopeKey: i,
        items: I.scopeKey === i ? I.items : He,
        truncated: !1,
        loading: !1,
        error: g instanceof Error ? g.message : String(g)
      }));
    });
  }, [e, l]), At = b.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (Bt.current && (clearTimeout(Bt.current), Bt.current = null), t) {
          mn(!0);
          return;
        }
        Bt.current = setTimeout(() => {
          Bt.current = null, mn(!1);
        }, 120);
      }
    },
    [e, mn]
  ), ps = b.useRef(At);
  ps.current = At, b.useEffect(() => () => {
    Bt.current && (clearTimeout(Bt.current), Bt.current = null);
  }, []);
  const Qi = b.useRef(null);
  b.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = Qi.current !== Te;
    if (Qi.current = Te, t) {
      Ys(
        (i) => i.scopeKey === Te ? i : {
          scopeKey: Te,
          items: He,
          truncated: !1,
          loading: !1,
          error: null
        }
      ), At(!0);
      return;
    }
    At(!1);
  }, [
    e,
    Te,
    kd,
    At
  ]);
  const Cd = b.useMemo(() => {
    if (e?.listProjectResources) return He;
    const t = /* @__PURE__ */ new Map(), i = $s(A), u = A.activeTimelineId ?? i[0]?.id, y = (g) => {
      const I = Bs[g];
      return typeof I == "string" && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(I) ? I : null;
    };
    for (const g of A.assetReferences ?? []) {
      const I = g.referenceUris[0] ?? `ovs://asset/${g.id}`, T = g.kind === "3d_model" || g.kind === "3d", R = g.kind === "audio";
      t.set(I, {
        id: `res_${g.id}`,
        filePath: I,
        uri: I,
        name: g.name,
        mediaKind: T ? "3d" : R ? "audio" : "image",
        category: T ? "3d_motion" : "reference",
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
      const I = g.id === u ? A.tracks : g.tracks;
      for (const T of I)
        for (const R of T.clips) {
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
  }, [e, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId, A.updatedAt, Bs]), Pd = e?.listProjectResources ? xs.scopeKey === Te ? xs.items : He : Cd, Td = b.useCallback(
    () => qo((t) => !t),
    []
  ), Md = b.useCallback(
    () => qo(!1),
    []
  ), Rd = b.useCallback(() => {
    At(!0);
  }, [At]), xd = Y(() => {
    tn().then(() => {
      At(!0);
    });
  }), Bd = b.useCallback(
    (t) => {
      const i = t.mediaKind === "audio" ? "audio" : t.mediaKind === "image" ? "image" : "video", u = t.filePath || t.uri;
      if (!u) return !1;
      const y = t.mimeType ?? (i === "audio" ? "audio/wav" : i === "image" ? "image/png" : "video/mp4"), g = t.durationSec && t.durationSec > 0 ? t.durationSec : i === "image" ? 5 : 4, I = i !== "audio" && (t.sourceTag === "blender" || t.sourceTag === "hyperframes" || t.category === "3d_motion"), T = i === "audio" && t.sourceTag === "voiceover";
      try {
        if (!l.importMediaFiles([
          {
            filePath: u,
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
        if (N && (I || T)) {
          const F = M.settings.fps, D = T ? "audio" : "video", V = M.tracks.filter(
            (le) => le.kind === D
          )[1] ?? (T ? l.addAudioTrack() : l.addVideoTrack()), de = V.clips.reduce(
            (le, ie) => Math.max(
              le,
              ie.timelineStart.value + ie.sourceRange.duration.value
            ),
            0
          );
          l.moveClip(
            N,
            V.id,
            ue(de, F)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && eo([[u, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, eo]
  ), _d = b.useCallback(
    (t) => {
      const i = l.getSnapshot().project, u = t.uri || t.filePath;
      if ((i.assetReferences ?? []).find(
        (M) => t.assetReferenceId && M.id === t.assetReferenceId || u && M.referenceUris.includes(u) || t.filePath && M.referenceUris.includes(t.filePath)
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
      ]), I = t.assetReferenceKind && g.has(t.assetReferenceKind) ? t.assetReferenceKind : t.mediaKind === "audio" ? "audio" : t.mediaKind === "3d" || t.sourceTag === "blender" ? "3d_model" : u.includes("characters/") ? "character" : u.includes("products/") ? "product_sku" : "scene";
      let T = 2166136261;
      for (let M = 0; M < u.length; M += 1)
        T ^= u.charCodeAt(M), T = Math.imul(T, 16777619);
      const R = `asset_ref_${(T >>> 0).toString(16).padStart(8, "0")}`;
      return l.upsertAssetReference(
        {
          id: R,
          kind: I,
          name: t.name,
          description: `参考资产：${t.name}`,
          canonicalTraitTokens: [],
          referenceUris: u ? [u] : []
        },
        { matchByContentSha256: !0 }
      ), !0;
    },
    [l]
  ), wd = b.useCallback(
    async (t) => {
      !e?.revealProjectResource || !t.filePath || await e.revealProjectResource(t.filePath);
    },
    [e]
  );
  return /* @__PURE__ */ fe.jsxs(
    "div",
    {
      ref: se,
      className: `workbench-root aio-workbench-root ${U.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: j.layoutStyle,
      "data-theme": ve,
      "data-locale": G,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String(U.embedBotChat),
      "data-resizing": String(j.isResizing),
      "data-expanded-zone": j.expandedZone,
      "data-pro-inspector-open": String(ce),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ fe.jsx(
          Kp,
          {
            projectName: A.name,
            locale: G,
            carrierMode: s,
            linkedGroupLabel: zn ?? (Me.length > 0 ? `Orca 协作群 · ${Me.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: ac?.displayName ?? null,
            splitCompareOpen: ct,
            pluginProposalsOpen: Oe,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: $e,
            activeBotCount: ic,
            pendingProposalCount: _s.length,
            pendingNeedsMeCount: zt.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: ae,
            githubPopoverOpen: je,
            systemPopoverOpen: ot,
            projectMenuOpen: nt,
            onRenameProject: Bc,
            onToggleProjectMenu: Ac,
            onToggleOrcaPopover: _c,
            onToggleGitHubPopover: wc,
            onToggleSplitCompare: Gi,
            onTogglePluginProposals: Ec,
            onOpenExportModal: jc,
            onToggleLocale: Oc,
            onToggleSystemPopover: Nc
          }
        ),
        !U.embedBotChat && /* @__PURE__ */ fe.jsx(
          Lu,
          {
            open: Oe,
            locale: G,
            pendingPatches: _s,
            pendingNeedsMeCards: zt,
            activeExecutionPlan: O.activeExecutionPlan,
            conflictSessions: Ti,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: Mi,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: ct ? on?.patchId ?? null : null,
            activeCompareCandidateId: ct ? Rs?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Gn,
            onClose: () => et(!1),
            onAcceptPatch: Fi,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), Ft === t && bt(null);
            },
            onToggleComparePatch: (t) => {
              Ht(null), ct && Ft === t ? tt(!1) : (bt(t), tt(!0));
            },
            onSelectNeedsMeOption: js,
            onFreeformNeedsMeReply: Hi,
            onToggleSplitCompareCandidate: (t, i) => {
              ct && Rs?.candidateId === t ? (tt(!1), Ht(null)) : (bt(null), Ht({ candidateId: t, patch: i }), tt(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Ki
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Uu,
          {
            open: ae,
            locale: G,
            projectName: A.name,
            orcaHostProbe: $e,
            orcaConnection: A.orcaConnection,
            orcaGroupTitle: Vn,
            discoveredBots: Se,
            boundProjectPath: Z,
            probing: Ii,
            onClose: () => Ce(!1),
            onRecheckHost: dn,
            onOpenOrcaApp: ln,
            onImportTeam: () => {
              Ce(!1), cn("import-group");
            },
            onBindAndWatchProject: un,
            onCopyText: Wt
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Fu,
          {
            open: nt,
            locale: G,
            boundProjectPath: Z,
            projects: ko,
            loading: ks,
            statusMessage: ki,
            onClose: () => Re(!1),
            onOpenNativeDialog: e?.openProjectFile ? pn : void 0,
            onNewProject: e?.newProject ? Li : void 0,
            onSaveProject: e?.saveProjectFile ? () => hn() : void 0,
            onOpenKnownProject: Cc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Hu,
          {
            open: je,
            locale: G,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(Z) ? null : Z,
            projectId: A.id,
            projectName: A.name,
            activeTimelineName: Ui(),
            accountContext: P,
            accountLoading: z,
            versionHistory: Q,
            historyLoading: ge,
            autoCheckpointEnabled: ee,
            busy: Qr,
            statusMessage: Jr,
            onClose: () => Ae(!1),
            onBindProject: e?.bindAndWatchProjectFile ? kc : void 0,
            onRefreshContext: Es,
            onCopyText: Wt,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: pe,
            onRollbackVersion: Tc,
            onRunAction: Rc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Ku,
          {
            open: ot,
            locale: G,
            revision: A.revision,
            invariantsValid: O.invariants.valid,
            boundProjectPath: Z,
            diagnostics: Zr,
            statusNote: ki,
            onClose: () => We(!1),
            onOpenProjectFile: e?.openProjectFile ? pn : void 0,
            onNewProject: e?.newProject ? Li : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => hn() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => hn(!0) : void 0,
            onOpenModelSettings: () => Qs(!0)
          }
        ),
        /* @__PURE__ */ fe.jsxs(
          "div",
          {
            className: `aio-main-stage ${U.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              U.embedBotChat && /* @__PURE__ */ fe.jsx(
                Gp,
                {
                  canUndoChatActions: $c,
                  onUndoChatActions: Dc,
                  onAdoptChatActions: Lc,
                  onConfirmChatMedia: Uc,
                  onConfirmAllChatMedia: Fc,
                  teamLiveStatus: O.teamLiveStatus,
                  locale: G,
                  demoBusy: zr,
                  demoStatusMessage: Vr,
                  pendingPatches: _s,
                  takeProposals: sc,
                  activeComparePatchId: ct ? on?.patchId ?? null : null,
                  activeCompareCandidateId: ct ? Rs?.candidateId ?? null : null,
                  guardrailMessage: Wr,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger ?? He,
                  vaultRecords: Hr,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Yo : void 0,
                  activeExecutionPlan: O.activeExecutionPlan,
                  pendingNeedsMeCards: zt,
                  conflictSessions: Ti,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: Mi,
                  rolledBackAuditIds: tc,
                  roomTitle: zn,
                  orcaGroupTitle: Vn,
                  roomMode: Me.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!$e?.runtimeReachable,
                  discoveredBots: Se,
                  defaultResponderBotId: Le,
                  roomMessages: nn.messages,
                  harnessManifest: mc,
                  continueInOrcaNote: ur,
                  orcaDispatchFeedback: Eo,
                  projectName: A.name,
                  environments: hr,
                  activeEnvironmentId: xe,
                  onSelectEnvironment: Hc,
                  installedEngines: jo,
                  loadingEngines: gr,
                  engineModels: No,
                  loadingModels: yr,
                  selectedAgentId: vt,
                  selectedModelId: Dt,
                  selectedEffort: Ts,
                  onSelectEngine: Kc,
                  onSelectModel: Gc,
                  onSelectEffort: zc,
                  memberSessions: br,
                  memberSessionsByBot: Jn,
                  inspectedSessionBotId: Qe,
                  activeSessionId: as,
                  loadingSessions: Sr,
                  onOpenSessionsPopover: Zc,
                  onSelectSessionMember: Vc,
                  onLoadMemberSessions: zi,
                  onReadMemberSessionHistory: e?.readMemberSessionHistory ? Wc : void 0,
                  onSelectSession: qc,
                  onCreateNewSession: Qc,
                  onRenameSession: Jc,
                  mentionOnlyMode: Vs,
                  onToggleMentionOnlyMode: Xc,
                  onSteerNowMessage: Yc,
                  onResolveRuntimeApproval: el,
                  onRecoverFailedMessage: tl,
                  onOpenRoleSoulEditor: sl,
                  queuedFollowUps: Rr,
                  nativeFollowUp: Me.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: ol,
                  onOpenManageBotsDrawer: nl,
                  onOpenImportOrcaGroupWizard: il,
                  onOpenCreateTeamTemplateWizard: al,
                  onContinueInOrca: rl,
                  canRetryOrcaReply: cl,
                  onRetryOrcaReply: ll,
                  onRetryOrcaDispatch: dl,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: ul,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Gn,
                  onUpsertNeedsMeCard: sr,
                  onDismissNeedsMeCard: or,
                  onInterruptTurn: pl,
                  onQueueFollowUp: hl,
                  onRunFourBotDemo: ml,
                  onSendInstruction: fl,
                  defaultAestheticScopeTag: $i,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? gl : void 0,
                  onSubmitTasteCorrection: yl,
                  onDirectExportFromAesthetic: vl,
                  onLocalizedClipRedo: bl,
                  onAcceptPatch: Il,
                  onRetryPatch: kl,
                  onRejectPatch: Sl,
                  onToggleComparePatch: Cl,
                  onPromoteTakeProposal: Pl,
                  onChangePermissionMode: Tl,
                  onUpdateBudgetCap: Ml,
                  onTriggerDemoCostApproval: Rl,
                  onTriggerDemoConflict: xl,
                  onTriggerDemoBudgetCap: Bl,
                  onSelectNeedsMeOption: _l,
                  onFreeformNeedsMeReply: wl,
                  onToggleSplitCompareCandidate: Al,
                  onToggleAutoApprovePolicy: El,
                  onRollbackConflictAudit: jl,
                  shotRoutingPreview: Nr,
                  onOpenModelSettings: Ol,
                  virtualGroupRelayStatus: Uo,
                  onStopTeamCollaboration: Nl,
                  onTriggerShotRoutingPreview: $l,
                  nativeNeedMeSnapshots: io,
                  nativeNeedMeErrors: rc,
                  onResolveNativeNeedMe: lc,
                  onAuthorizeIntermediateMedia: dc,
                  onAddIntermediateMediaToTimeline: hc,
                  projectFilePath: Z,
                  unavailableIntermediateMediaKeys: cc,
                  onResolveIntermediateMedia: e?.resolveChatIntermediateMedia ? uc : void 0,
                  onRefreshBrokenMedia: e?.resolveChatIntermediateMedia ? pc : void 0
                }
              ),
              U.embedBotChat && j.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                kn,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: G === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: j.leftHubWidth,
                  min: j.bounds.leftMin,
                  max: j.bounds.leftMax,
                  onResizeStart: () => j.setIsResizing(!0),
                  onResize: j.setLeftHubWidth,
                  onResizeEnd: () => j.setIsResizing(!1),
                  onReset: j.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                zp,
                {
                  locale: G,
                  embedBotChat: U.embedBotChat,
                  project: A,
                  activeClip: Xr,
                  auditioning: !!en,
                  activeGraph: Ci,
                  playbackUrls: Bs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: Gr,
                  previewProxyStatusByUri: Kr,
                  projectFilePath: Z,
                  luts: A.luts,
                  playhead: A.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: Js,
                  canUndo: O.canUndo,
                  canRedo: O.canRedo,
                  cursorsHidden: Ut,
                  splitCompareOpen: ct,
                  splitPositionPct: Ur,
                  comparePatch: on,
                  isExpanded: j.expandedZone === "preview",
                  onToggleExpand: j.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? Dl : void 0,
                  onOpenProject: e?.openProjectFile ? Vi : void 0,
                  onGenerateFirstShot: Ll,
                  onTogglePlay: Ul,
                  onUndo: Wi,
                  onRedo: Zi,
                  onToggleCursorsHidden: Fl,
                  onToggleSplitCompare: Gi,
                  onChangeSplitPosition: Fr,
                  onOpenEditingRoom: ed,
                  viralityReport: ci,
                  viralityOverlayOpen: ri,
                  onToggleViralityOverlay: qi
                }
              ),
              ce && j.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
                kn,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: G === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: j.rightDrawerWidth,
                  min: j.bounds.rightMin,
                  max: j.bounds.rightMax,
                  onResizeStart: () => j.setIsResizing(!0),
                  onResize: j.setRightDrawerWidth,
                  onResizeEnd: () => j.setIsResizing(!1),
                  onReset: j.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ fe.jsx(
                Gu,
                {
                  generationCard: /* @__PURE__ */ fe.jsx(
                    Vp,
                    {
                      project: A,
                      clip: It,
                      focusPrompt: Be,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Wo,
                      quote: e?.falQuote,
                      run: Yr,
                      adopt: (t) => {
                        const i = l.adoptFalTake(t);
                        return i && Ne(!1), i;
                      },
                      audition: (t, i) => {
                        Ne(!1), qe({ clipId: t, takeId: i }), l.selectClip(t);
                        const u = Ls(l.getSnapshot().project);
                        u && l.scrubPlayhead(u.timelineStart);
                      },
                      openSettings: () => Qs(!0)
                    }
                  ),
                  locale: G,
                  connectedMemberCount: Me.filter((t) => !t.paused).length,
                  open: ce,
                  project: A,
                  activeClip: It,
                  activeGraph: Ci,
                  luts: A.luts,
                  onToggleOpen: () => Ee((t) => !t),
                  onUpdateColorGrade: (t, i, u) => l.updateColorGrade(t, i, u),
                  onUpdateLut3d: (t, i, u, y) => l.updateLut3d(t, i, u, y),
                  onUpdateVisualBible: (t) => l.updateVisualBible(t),
                  onOpenBrandKitModal: () => ii(!0),
                  onOpenViralityModal: sd,
                  onUpdateAudioMix: (t, i, u) => {
                    const y = A.tracks.filter((g) => g.kind === "audio").map((g) => g.id);
                    l.updateAudioMixSpec(t, {
                      ducking: {
                        enabled: i,
                        attenuationDb: u,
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
                  onSetClipTransition: (t, i, u) => {
                    l.setClipTransition(t, i, u);
                  },
                  onApplyCommercialMotion: (t, i, u) => {
                    l.applyCommercialMotionTemplate(t, i, u);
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
                  onApplyProgrammaticMotion: (t, i, u) => {
                    l.applyProgrammaticMotionTemplate(t, i, u);
                  },
                  onClearProgrammaticMotion: (t) => {
                    l.clearProgrammaticMotionTemplate(t);
                  },
                  manimProbe: lr,
                  onApplyMathExplainer: (t, i) => {
                    l.applyMathExplainerScene(t, i);
                  },
                  onClearMathExplainer: (t) => {
                    l.clearMathExplainerScene(t);
                  },
                  onUpdateSubtitleCue: (t, i, u) => {
                    l.upsertSubtitleCue(t, i, u);
                  },
                  onPatchMotionParam: rd
                }
              )
            ]
          }
        ),
        j.expandedZone === "none" && /* @__PURE__ */ fe.jsx(
          kn,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: G === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: j.timelineHeight,
            min: j.bounds.timelineMin,
            max: j.bounds.timelineMax,
            onResizeStart: () => j.setIsResizing(!0),
            onResize: j.setTimelineHeight,
            onResizeEnd: () => j.setIsResizing(!1),
            onReset: j.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Wp,
          {
            onImportMedia: e?.importMediaFiles ? Kl : void 0,
            importingMedia: mi,
            locale: G,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: ws,
            botActions: oc,
            choreoEnteringTargets: O.choreoEnteringTargets,
            choreoPendingTargetIds: O.choreoPendingTargetIds,
            choreoActiveTargetId: O.choreoActiveTargetId,
            choreoRevealedTargetIds: O.choreoRevealedTargetIds,
            isPlaying: Js,
            isHumanTimelineDragging: O.isHumanTimelineDragging,
            cursorsHidden: Ut,
            onFlushBotChoreography: Hl,
            canUndo: O.canUndo,
            canRedo: O.canRedo,
            lastTimelineError: O.lastTimelineError,
            nowMs: sn,
            trackDensity: j.trackDensity,
            onChangeTrackDensity: j.setTrackDensity,
            isExpanded: j.expandedZone === "timeline",
            onToggleExpand: j.toggleExpandTimeline,
            onSelectClip: Gl,
            onScrubPlayhead: zl,
            onSplitAtPlayhead: Vl,
            onSplitClipAtFrame: Wl,
            onMoveClip: Zl,
            onTrimClip: ql,
            onRippleDeleteClip: Ql,
            onCloseTrackGaps: Jl,
            onSnapCutsToBeats: Xl,
            onToggleTrackSolo: cd,
            onToggleTrackMute: ld,
            onToggleTrackLock: dd,
            onToggleTrackHidden: ud,
            onIsolateTrackVisibility: pd,
            onShowAllHiddenTracks: hd,
            onToggleClipEnabled: md,
            onAddVideoTrack: fd,
            onAddAudioTrack: gd,
            onInsertMediaClip: yd,
            onUpsertSubtitleCue: vd,
            onUndo: Wi,
            onRedo: Zi,
            onBeginTimelineTransaction: bd,
            onEndTimelineTransaction: Id,
            onSwitchTimeline: (t) => {
              Ne(!1), qe(void 0), l.switchTimeline(t);
            },
            onCreateTimeline: () => {
              Ne(!1), qe(void 0);
              const t = $s(l.getSnapshot().project).length;
              l.createTimeline({ name: `时间轴 ${t + 1}` });
            },
            onDuplicateTimeline: (t) => {
              Ne(!1), qe(void 0), l.duplicateTimeline(t);
            },
            onRenameTimeline: (t, i) => l.renameTimeline(t, i),
            onDeleteTimeline: (t) => {
              Ne(!1), qe(void 0), l.deleteTimeline(t);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? Pc : void 0,
            importingTimelineProject: _e,
            onCutDeadAir: Yl,
            cuttingDeadAir: Ye,
            onMultiAspectReframe: id,
            reframingTimeline: zo,
            onScoreTimelineSfx: ad,
            scoringTimelineSfx: Vo
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Zp,
          {
            presence: ws,
            containerRef: se,
            hidden: Ut,
            nowMs: sn,
            activeTargetId: O.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ fe.jsx(
          zu,
          {
            open: Zo,
            scopeKey: Te,
            locale: G,
            items: Pd,
            loading: xs.loading,
            truncated: xs.truncated,
            errorMessage: xs.error,
            assetReferenceUris: Sd,
            onToggleOpen: Td,
            onClose: Md,
            onRefresh: e?.listProjectResources ? Rd : void 0,
            onImportMedia: e?.importMediaFiles ? xd : void 0,
            onAddToTimeline: Bd,
            onSetAsReferenceAsset: _d,
            onRevealInFinder: e?.revealProjectResource ? wd : void 0
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Vu,
          {
            hostAdapter: e,
            project: A,
            open: Fo,
            initialFormat: Dr,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => Ho(!1),
            onPlanExport: xc
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Wu,
          {
            open: _r,
            locale: G,
            activeClip: It,
            playhead: A.playhead,
            applying: Ko,
            statusMessage: Or,
            onClose: () => ni(!1),
            onApplySurgicalEdit: nd
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Zu,
          {
            open: wr,
            locale: G,
            project: A,
            boundProjectPath: Z,
            hostAdapter: e,
            onClose: td,
            onApplyUpdatedProject: (t, i) => {
              l.applyWave4Project(t, i);
            },
            onRefreshResources: () => {
              ps.current(!0);
            }
          }
        ),
        /* @__PURE__ */ fe.jsx(
          qu,
          {
            open: Ar,
            locale: G,
            project: A,
            boundProjectPath: Z,
            hostAdapter: e,
            report: ci,
            overlayOpen: ri,
            onToggleOverlay: qi,
            onReportUpdated: jr,
            onApplyUpdatedProject: (t, i) => {
              l.applyWave4Project(t, i);
            },
            onClose: od
          }
        ),
        /* @__PURE__ */ fe.jsx(
          Qu,
          {
            open: ss,
            locale: G,
            modelPoolConfig: A.modelPoolConfig,
            budgetGuard: A.budgetGuard,
            costLedger: A.costLedger,
            cycleSpentUsd: A.cycleSpentUsd,
            onClose: () => Qs(!1),
            onUpdateModelPool: (t) => {
              const i = l.updateModelPoolConfig(t);
              te(
                `已更新模型池配置：共勾选 ${i.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (t) => {
              const i = l.updateBudgetGuard(t);
              te(
                `已保存三档额度上限：单次 $${i.runCostCapUsd.toFixed(2)} / 工程 $${i.projectCostCapUsd.toFixed(2)} / 周期 $${i.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Wt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Xs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Di : void 0
          }
        ),
        U.embedBotChat && /* @__PURE__ */ fe.jsx(
          Ju,
          {
            open: So,
            locale: G,
            discoveredBots: Se,
            defaultResponderBotId: Le,
            probeDurationMs: Br,
            refreshing: Ii,
            statusMessage: Wa,
            statusTone: Za,
            handoffPromptText: qa,
            autoExpandPrompt: rr,
            hostOffline: $e !== null && ($e.status === "installed_not_running" || $e.status === "not_installed"),
            mcpInstallFailedBotIds: Qa,
            onClose: () => Co(!1),
            onRefresh: Vt,
            onAuthorizeBot: Bi,
            onEnsureBotVideoStudioMcp: fc,
            onSetDefaultLead: Ei,
            onProposeNewBot: bc,
            onCopyPrompt: Wt,
            onOpenRoleSoulEditor: (t, i) => {
              Co(!1), ti(t ?? Le ?? null), ei(i ?? "soul"), Lo(!0);
            }
          }
        ),
        U.embedBotChat && /* @__PURE__ */ fe.jsx(
          Xu,
          {
            open: Pr,
            locale: G,
            initialTab: Tr,
            bots: Se.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: Mr ?? Le,
            environmentId: xe,
            onClose: () => Lo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        U.embedBotChat && /* @__PURE__ */ fe.jsx(
          Yu,
          {
            open: To,
            initialTab: Ja,
            locale: G,
            provisioningMode: xt,
            existingGroups: Fn,
            discoveredBots: Se,
            loadingGroups: Ya,
            busy: er,
            provisioningResult: Ro,
            statusMessage: nr,
            statusTone: ir,
            errorMessage: cr,
            autoExpandPrompt: ar,
            onClose: () => Un(!1),
            onRefreshGroups: wi,
            onImportGroup: gc,
            onProvisionTemplate: yc,
            onRefreshTemplateStatus: vc,
            onCopyGuidedSetup: Wt,
            onOpenOrcaApp: Di
          }
        )
      ]
    }
  );
}
const Nh = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "852fbd6fbb6992e9f943d7f053594fe3bb56889e",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Ou
});
function $h(f, e) {
  const s = Nd.createRoot(f);
  return s.render(Yi.createElement(Ca, e)), {
    rerender(o) {
      s.render(Yi.createElement(Ca, o));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  Uh as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Fh as ActiveStudioSessionPointerSchema,
  Jm as AestheticScoreBadge,
  Fm as AestheticTasteFeedbackPopover,
  Hh as BANNED_TEAM_JARGON_TOKENS,
  st as BOT_ROLE_DEFAULTS,
  Kh as BUILTIN_DIRECTOR_SKILL_IDS,
  Gh as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  tu as BotActionEventSchema,
  zh as BotDrivenParameterPatchSchema,
  eu as BotPresenceStateSchema,
  Vh as BuiltinDirectorSkillIdSchema,
  Wh as CLIP_TRANSITION_PRESET_IDS,
  Km as COMMERCIAL_MOTION_TEMPLATES,
  Gm as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Zh as ClipTransitionPresetIdSchema,
  wa as ClipTransitionSchema,
  qh as CollaborationRoomStateSchema,
  $a as CommercialMotionBaseParamsSchema,
  Na as CommercialMotionTemplateIdSchema,
  Qh as DEFAULT_FAL_MODEL_CATALOG,
  wn as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Jh as DEFAULT_POSTPROCESSING_STACK,
  Xh as DIRECTOR_SKILLS_CATALOG,
  Yh as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  em as DirectorSkillCatalogEntrySchema,
  tm as DirectorSkillUpstreamSourceSchema,
  ou as GitHubBindingStateSchema,
  sm as GitHubBotActionRequestSchema,
  om as MATH_EXPLAINER_TEMPLATES,
  nm as MATH_EXPLAINER_TEMPLATE_IDS,
  im as MIT_GL_TRANSITION_MANIFEST,
  zm as MOTION_3D_PRESETS,
  am as MOTION_3D_PRESET_IDS,
  qd as MathExplainerSceneSchema,
  Ud as Motion3DPresetIdSchema,
  Ba as Motion3DSceneSchema,
  Zp as MultiBotCursorLayer,
  ku as NeedsMeDecisionCardSchema,
  Mu as ORCA_PLUGIN_INSTALL_COMMAND,
  Ou as OVS_CORE_SCHEMA_VERSION,
  rm as OrcaBotServerInfoSchema,
  cm as OrcaHostProbeResultSchema,
  lm as OrcaHostProbeResultV2Schema,
  dm as PRESET_VIDEO_TEAM_TEMPLATES,
  Vm as PROGRAMMATIC_MOTION_TEMPLATES,
  um as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  pm as PluginSidebarCockpitStateSchema,
  hm as PostprocessingStackSchema,
  Jd as ProgrammaticMotionParamsSchema,
  mm as ProgrammaticMotionSceneSchema,
  Qd as ProgrammaticMotionTemplateIdSchema,
  hs as ProjectDocumentSchema,
  fm as ProjectVisualBibleSchema,
  gm as ProposeNewStudioBotResultSchema,
  ym as ReadMemberSessionHistoryInputSchema,
  vm as ReadMemberSessionHistoryResultSchema,
  bm as StudioBotCapabilityRecordSchema,
  Im as StudioCarrierModeSchema,
  km as StudioHostCapabilitiesSchema,
  po as TEAM_CREATION_HANDOFF_HINT_ZH,
  Sm as TeamProvisioningError,
  Cm as TeamProvisioningResultSchema,
  Pm as TimelineSequenceSchema,
  Nh as VENDOR_PROVENANCE,
  Xm as VisualTreatmentCard,
  Ca as WorkbenchApp,
  Th as WorkbenchStore,
  Yd as applyConfirmedBotPatchToProject,
  ru as applyTimelineEditProposalInProject,
  Tm as assertSafeCliBotRef,
  oa as buildGuidedGroupSetupPayload,
  Mm as buildMultiBotCollabPrompt,
  Au as buildSanitizedOfferCommand,
  xu as buildSingleBotCreationPromptZh,
  Bu as buildSingleBotCreationTargetHintZh,
  wu as buildTeamCreationBotPromptZh,
  Rm as classifyStudioBotLinkState,
  Nt as createBuiltinLocalPerspectiveBots,
  Pt as createDefaultCollaborationRoomState,
  Ru as createDefaultHarnessManifest,
  xm as createDefaultPostprocessingStack,
  Bm as createInitialProject,
  ue as createRationalTime,
  Tu as createStudioHostCapabilities,
  Ve as createTimeRange,
  Pa as createTimelineInProject,
  xa as deleteTimelineInProject,
  Ta as duplicateTimelineInProject,
  Xd as fromBridgeV1ApplyBotPatch,
  _m as fromBridgeV1GitHubSyncAction,
  Mt as getActiveTimelineId,
  wm as getDirectorSkillById,
  Am as getDirectorSkillsForRole,
  Em as getMitTransitionManifestEntry,
  gp as getMotion3DPreset,
  Ep as getProgrammaticMotionTemplate,
  $s as getProjectTimelines,
  Wd as importTimelinesIntoProject,
  iu as inspectTimelineForProject,
  Hp as isBotPresenceActive,
  jm as isBuiltinDirectorSkillId,
  Wm as listCommercialMotionTemplates,
  Om as listMitTransitionPresets,
  Zm as listMotion3DPresets,
  qm as listProgrammaticMotionTemplates,
  Nm as matchExplicitDirectorSkillIdInText,
  $h as mountWorkbenchUi,
  au as proposeTimelineEditInProject,
  Ra as renameTimelineInProject,
  Ym as resolveActiveClipTransitionAtPlayhead,
  ef as resolveClipCommercialMotion,
  Cu as routeRoomMessage,
  $m as sanitizeSafeCliBotRef,
  Dm as searchOfflineFalModels,
  pu as selectModelForShot,
  Ma as switchTimelineInProject,
  Je as syncActiveTimelineSnapshot,
  Lm as toBridgeV1Snapshot,
  Ct as validateProjectInvariants
};
