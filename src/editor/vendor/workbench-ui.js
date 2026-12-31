/* Bundled offline from IcestoneTech/video-studio-core@dbb6451a1917b8a95235d883d67fcd4cd4a276af (@ovs/workbench-ui) */
import { r as b, j as ge, c as Od, R as Xi } from "./react-vendor.js";
import { getActiveTimelineId as Tt, aA as yn, z as Oo, syncActiveTimelineSnapshot as Je, createTimelineInProject as Ca, getProjectTimelines as Ns, duplicateTimelineInProject as Pa, switchTimelineInProject as Ta, renameTimelineInProject as Ma, deleteTimelineInProject as Ra, aB as Nd, isTrackHidden as $d, createTimeRange as Ge, ClipSchema as bs, S as Dd, y as Pt, aC as Ud, M as xa, createRationalTime as de, TrackSchema as Ba, aD as _a, validateProjectInvariants as St, aE as Ct, o as wa, t as Ld, aF as Fd, createBlankStudioProject as Hd, ProjectDocumentSchema as hs, AssetReferenceSchema as fo, l as Kd, aG as Gd, aH as zd, importTimelinesIntoProject as Vd, aI as Zd, MathExplainerSceneSchema as Wd, e as qd, d as Qd, aJ as Jd, Z as et, ac as Xd, aK as Yd, aL as eu, aM as tu, aN as su, a as nu, aO as ou, aP as iu, aQ as au, aR as ru, a4 as Yi, ay as cu, a8 as lu, aS as du, ad as _o, aT as uu, aU as pu, a3 as hu, aV as mu, aW as ea, aX as fu, aY as go, aZ as gu, a_ as yu, a$ as vu, b0 as bu, b1 as Iu, a6 as Ot, parseOvsActionsFromReply as dn, orcaHistoryFingerprint as un, b2 as kt, normalizeSessionChatId as tt, b3 as yo, extractFallbackLocalMediaActionsFromReply as vo, b4 as ku, b5 as wo, routeRoomMessage as Su, a9 as Cu, b6 as vn, b7 as Pu, a5 as ta, al as Tu, a7 as Mu, b8 as Ru, b9 as xu, ba as Bu, bb as _u, bc as wu, bd as sa, ae as Au, be as pn, extractRawMentionHandles as Eu, O as ju } from "./core-schema.js";
import { bf as Uh, bg as Lh, bh as Fh, BUILTIN_DIRECTOR_SKILL_IDS as Hh, bi as Kh, bj as Gh, BuiltinDirectorSkillIdSchema as zh, Q as Vh, bk as Zh, bl as Wh, ar as qh, bm as Qh, DIRECTOR_SKILLS_CATALOG as Jh, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Xh, DirectorSkillCatalogEntrySchema as Yh, DirectorSkillUpstreamSourceSchema as em, bn as tm, MATH_EXPLAINER_TEMPLATES as sm, MATH_EXPLAINER_TEMPLATE_IDS as nm, w as om, bo as im, bp as am, bq as rm, br as cm, az as lm, bs as dm, bt as um, c as pm, bu as hm, ProjectVisualBibleSchema as mm, bv as fm, ReadMemberSessionHistoryInputSchema as gm, ReadMemberSessionHistoryResultSchema as ym, bw as vm, bx as bm, by as Im, bz as km, bA as Sm, TimelineSequenceSchema as Cm, bB as Pm, am as Tm, bC as Mm, bD as Rm, createInitialProject as xm, bE as Bm, getDirectorSkillById as _m, getDirectorSkillsForRole as wm, B as Am, isBuiltinDirectorSkillId as Em, bF as jm, matchExplicitDirectorSkillIdInText as Om, bG as Nm, aq as $m, ag as Dm } from "./core-schema.js";
import { I as Ou, W as Aa, D as hn, d as na, e as Nu, f as $u, P as Du, O as Uu, g as Lu, G as Fu, S as Hu, h as Ku, R as Gu, E as zu, i as Vu, B as Zu, V as Wu, j as qu, k as Qu, T as Ju, l as Xu, m as vs, n as Yu } from "./workbench-modals.js";
import { A as Lm } from "./workbench-modals.js";
import { D as ep, q as tp, s as sp, v as np, t as op, u as ip, w as ap, x as rp, y as cp, A as lp, B as dp, z as up, E as pp, F as hp, G as Ea, H as qt, I as mp, J as Ls, K as Ao, L as ja, O as bn, j as fp, k as Oa, m as Na, l as $a, T as gs, Q as Da, R as gp, S as oa, U as ia, V as yp, X as In, Y as aa, Z as ra, _ as ca, $ as la, a0 as vp, a1 as bp, a2 as Ip, a3 as kp, a4 as Sp, a5 as Cp, a6 as Pp, a7 as Tp, a8 as Mp, a9 as Rp, aa as xp, ab as Bp, ac as _p, ad as wp, n as Ap } from "./ovs-engines.js";
import { o as Hm, ae as Km, M as Gm, P as zm, af as Vm, ag as Zm, ah as Wm } from "./ovs-engines.js";
import { r as Ep, p as jp, b as Eo, g as Op, B as Np, d as ms, e as bo, h as Ds, i as $p, j as Dp, k as Up, l as fs, m as Lp, n as Fp, A as Hp, o as Kp, q as Io, P as Gp, F as zp, s as Vp, M as Zp, t as Wp, v as da } from "./workbench-components.js";
import { w as Qm, V as Jm, x as Xm, y as Ym } from "./workbench-components.js";
const ua = "ovs.webgpu-compositor", pa = "ovs.export-interop", ha = ep.id, No = {
  serializeProjectToOtio: ap,
  validateOtioDocument: ip,
  exportProjectToFcpxml: op,
  validateFcpxmlDocument: np,
  createDefaultLocalRenderSpec: sp,
  planFfmpegRender: tp
}, qp = [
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
function ma(m) {
  const e = m.list(), s = e.filter(
    (u) => u.kind === "mcp-external" || u.tier === "external_enhanced"
  ), n = e.filter(
    (u) => u.tier === "builtin_baseline" && !u.isMock
  ), a = qp.filter(
    (u) => e.some(
      (h) => !h.isMock && h.capabilities.includes(u)
    )
  ), o = s.length, r = o > 0 ? "external_enhanced" : "builtin_ready", d = o > 0 ? `Engine: External Enhanced (${o} MCP${o === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = o > 0 ? `${o} headless external MCP enhancement${o === 1 ? "" : "s"} connected with built-in fallback active.` : hp;
  return {
    mode: r,
    externalMcpCount: o,
    builtinPhase2Count: n.length,
    badgeLabel: d,
    notice: c,
    coveredCapabilities: a
  };
}
function Qp() {
  return {
    manifest: {
      id: ua,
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
      const m = Date.now(), e = await jp(), s = Math.max(0, Date.now() - m);
      return {
        connectorId: ua,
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
      return Ep(m);
    }
  };
}
function Jp(m = No) {
  return {
    manifest: {
      id: pa,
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
        connectorId: pa,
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
      return Eo(e.project, e.format, {
        ...e.options,
        provider: m
      });
    }
  };
}
function Xp(m = {}, e = {}) {
  const s = e.exportProvider ?? No, n = new rp(m);
  return n.register(Qp()), n.register(Jp(s)), cp(n, e.aiProviders), n.register(new lp(e.aeBridge)), n.register(new dp()), n.register(new up()), n.register(pp()), n;
}
function Yp(m, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Ea(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function eh(m, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Ea(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return m.register(e);
}
function ys(m, e) {
  return JSON.stringify([m, e]);
}
function ht(m) {
  return m?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function fa(m, e, s) {
  const n = [], a = [], o = [], r = /* @__PURE__ */ new Set();
  for (const d of m) {
    if (d.type !== "import_local_media") {
      n.push(d);
      continue;
    }
    const { targetTrack: c, startFrame: u, startSec: h, title: f } = d, k = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      u,
      u === void 0 ? h : void 0,
      f
    ]), _ = k(d.filePath);
    if (r.has(_)) continue;
    const S = e ? await e(d, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: d.filePath };
    if ("error" in S) {
      o.push(S.error);
      continue;
    }
    const v = k("pending" in S ? S.pending.filePath : S.filePath);
    r.has(v) || ("pending" in S ? a.push(S.pending) : n.push({ ...d, filePath: S.filePath })), r.add(_), r.add(v);
  }
  return { ready: n, pending: a, warnings: o };
}
class th {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const n = new Set(s.messages.flatMap((o) => {
      const r = o.turnTrace?.actionExecution;
      return r && (ht(r) || r.pendingMediaAuthorizations?.length) ? [r.batchKey] : [];
    })), a = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const o of s.executedActionBatchKeys)
      a.get(o) !== "settled" && a.set(o, n.has(o) ? "proposed" : "settled");
    this.projects.set(e.id, a);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function sh(m, e) {
  const s = [], n = [];
  for (const a of m) {
    if (a.type === "propose_ai_generation") continue;
    if (a.type !== "import_local_media") {
      s.push({ action: a });
      continue;
    }
    const o = await e?.(a.filePath).catch(() => {
    });
    o?.ok ? s.push({ action: a, media: o.media }) : n.push(o?.error ?? "无法导入本机素材。");
  }
  return { edits: s, warnings: n };
}
function js(m, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...m, tracks: m.tracks.map((n) => n.id === e.id ? { ...e, clips: s } : n) };
}
function ga(m, e, s) {
  return _a.parse({ id: s, presetId: m === "cross_dissolve" ? "fade" : m, durationSec: e });
}
function Ua(m, e) {
  const s = (c) => Oo(c, e), n = (c, u) => {
    const h = Math.round((Pt(c) + Pt(u)) * e);
    return de(Math.max(u.value > 0 ? 1 : 0, h - s(c).value), e);
  }, a = (c) => ({
    startTime: s(c.startTime),
    duration: n(c.startTime, c.duration)
  }), o = (c) => ({
    ...c,
    time: s(c.time),
    duration: c.duration && n(c.time, c.duration),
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
      markers: c.markers.map(o),
      clips: c.clips.map((u) => ({
        ...u,
        timelineStart: s(u.timelineStart),
        sourceRange: {
          startTime: s(u.sourceRange.startTime),
          duration: n(u.timelineStart, u.sourceRange.duration)
        },
        mediaRef: r(u.mediaRef),
        takes: u.takes.map((h) => ({ ...h, mediaRef: r(h.mediaRef) })),
        markers: u.markers.map(o),
        subtitleCues: u.subtitleCues.map((h) => ({ ...h, range: a(h.range) })),
        beatMarkers: u.beatMarkers.map((h) => ({ ...h, time: s(h.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function ya(m) {
  return m.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function La(m) {
  const e = m.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function nh(m, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (m === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const n = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return n ? `V${n[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (m === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const n = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return n ? `A${n[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (m === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const n = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return n ? `S${n[1]} 字幕` : e;
  }
  return e ?? m;
}
function Fa(m, e, s, n = !1) {
  const a = s ? m.tracks.find((o) => o.id === s) : m.tracks.find((o) => o.kind === e);
  if (s) {
    if (a) {
      if (a.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${a.kind} 轨，不能导入 ${e} 素材。`);
      return a;
    }
    const o = La(s);
    if (o !== void 0) {
      if (o !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${o} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!n)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return a;
}
function oh(m, e) {
  try {
    if (Fa(m, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function ih(m, { action: e, media: s }, n) {
  const a = m.settings.fps, o = (v) => de(v, a), r = (v) => Math.round(Pt(v) * a), d = (v, x, B = 0) => v ?? (x === void 0 ? B : Math.round(x * a)), c = (v, x, B = !1) => {
    const C = Fa(m, v, x, B);
    if (C) return { track: C, project: m };
    const w = x ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${n}_track`), E = Ba.parse({ kind: v, id: w, name: nh(v, w) });
    return { track: E, project: { ...m, tracks: [...m.tracks, E] } };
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
      project: Ca(m, {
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
    const v = Ns(m), x = (B) => {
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
      return Tt(m);
    };
    return e.type === "duplicate_timeline" ? { project: Pa(m, x(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Ta(m, x(!0)) } : e.type === "rename_timeline" ? { project: Ma(m, e.timelineId ?? Tt(m), e.name) } : { project: Ra(m, x(!0)) };
  }
  if (e.type === "toggle_track") {
    const v = Nd(m.tracks, e.trackId);
    if (!v) throw new Error(`未找到轨道：${e.trackId}。`);
    if (v.locked) throw new Error("轨道已锁定。");
    if (e.flag === "locked")
      return {
        project: (e.value ?? !v.locked) === v.locked ? m : qt(m, v.id, "locked")
      };
    if (e.flag === "hidden") {
      const B = e.value ?? !$d(v);
      return { project: mp(m, v.id, B) };
    }
    return e.flag === "mute" ? {
      project: (e.value ?? !v.muted) === v.muted ? m : qt(m, v.id, "muted")
    } : {
      project: (e.value ?? !v.solo) === v.solo ? m : qt(m, v.id, "solo")
    };
  }
  if (e.type === "set_project_meta") {
    const { title: v, width: x = m.settings.width, height: B = m.settings.height, fps: C = a } = e, w = C === a ? m : Ua(m, C);
    return { project: Je({ ...w, name: v ?? m.name, settings: { ...w.settings, width: x, height: B, fps: C } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const v = e.type === "add_shot_clip" ? e : void 0, x = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = v?.trackKind ?? (x && v ? m.tracks.find((l) => l.id === x)?.kind ?? La(x) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), C = c(B, x, !!v?.trackKind);
    if (C.track.locked) throw new Error("轨道已锁定。");
    const w = s ? Math.floor(s.durationSeconds * a + 1e-6) : d(v?.durationFrames, v?.durationSec, 3 * a), E = Ge(o(0), o(Math.max(1, Math.round(w))));
    if (e.type === "import_local_media" && s) {
      const l = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: E,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const te = bs.parse({
          id: n,
          name: e.title ?? s.name ?? "素材",
          timelineStart: o(d(e.startFrame, e.startSec, 0)),
          sourceRange: E,
          nodeGraphId: m.nodeGraphs[0]?.id,
          mediaRef: l
        }), O = js(C.project, C.track, []);
        return { project: Ls(O, C.track.id, te), primary: te };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const te = ya(s.filePath), O = C.track.clips.find(
          (K) => ya(K.mediaRef.uri) === te
        );
        if (O) {
          const K = {
            ...O,
            name: e.title ?? s.name ?? O.name,
            sourceRange: E,
            mediaRef: { ...O.mediaRef, ...l }
          };
          return {
            project: js(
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
    const F = C.track.clips.reduce((l, te) => Math.max(l, r(te.timelineStart) + r(te.sourceRange.duration)), 0), L = bs.parse({
      id: n,
      name: e.title ?? v?.label ?? s?.name ?? "分镜",
      timelineStart: o(d(e.startFrame, e.startSec, F)),
      sourceRange: E,
      nodeGraphId: m.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: E,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${n}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? ga(v.transitionIn, Math.min(0.5, w / a), `${n}_in`) : void 0
    });
    return { project: Ls(C.project, C.track.id, L), primary: L };
  }
  if (e.type === "upsert_subtitle") {
    const v = c("subtitle");
    let x = e.subtitleId ?? `${n}_cue`, B = e.subtitleId ? v.track.clips.find((K) => K.subtitleCues.some((G) => G.id === x)) : void 0, C = B?.subtitleCues.find((K) => K.id === x);
    const w = d(e.startFrame, e.startSec, r(C ? C.range.startTime : m.playhead)), E = d(e.endFrame, e.endSec, C ? w + r(C.range.duration) : w + Math.round(2 * a));
    if (E <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const K = e.text.trim(), G = E - w;
      for (const me of v.track.clips) {
        const ve = me.subtitleCues.find(
          (Se) => Se.text.trim() === K && r(Se.range.startTime) === w && r(Se.range.duration) === G
        );
        if (ve) {
          B = me, C = ve, x = ve.id;
          break;
        }
      }
    }
    const F = Dd.parse({ id: x, text: e.text, range: Ge(o(w), o(E - w)), style: e.style ?? C?.style }), L = B ?? v.track.clips.find((K) => K.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((K) => K.mediaRef.uri.startsWith("ovs://subtitles/")), l = L ?? bs.parse({
      id: n,
      name: "字幕",
      timelineStart: o(0),
      sourceRange: Ge(o(0), o(E)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${n}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), te = l.subtitleCues.some((K) => K.id === x) ? l.subtitleCues.map((K) => K.id === x ? F : K) : [...l.subtitleCues, F], O = {
      ...l,
      subtitleCues: te,
      sourceRange: { ...l.sourceRange, duration: o(Math.max(E, r(l.sourceRange.duration))) }
    };
    return { project: js(v.project, v.track, L ? v.track.clips.map((K) => K.id === l.id ? O : K) : [...v.track.clips, O]), primary: { ...O, timelineStart: o(w) } };
  }
  if (e.type === "update_color_grade") {
    const v = m.nodeGraphs.find((D) => D.nodes.some((j) => j.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const x = Op(m.luts), B = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, C = B && x.find((D) => D.id === B || D.title === B), w = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, E = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, F = (D, j, se) => Math.max(j, Math.min(se, D)), L = E(e.exposure), l = E(e.contrast), te = E(e.saturation), O = E(e.temperature), K = E(e.warmth), G = L !== void 0 || l !== void 0 || te !== void 0 || O !== void 0 || K !== void 0, me = !!(e.lutPreset && !C && w === void 0);
    if (me && !G) {
      const D = x.map((j) => j.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let ve = O;
    ve === void 0 && K !== void 0 && (ve = Math.abs(K) <= 1 ? K * 100 : K);
    const Se = ve === void 0 ? w : F(ve, -100, 100), re = v.nodes.map((D) => {
      if (D.kind === "lut_3d" && C) return { ...D, params: { ...D.params, lutId: C.id } };
      if (D.kind !== "color_grade") return D;
      const j = L !== void 0 ? F(L, -6, 6) : D.params.exposure, se = l !== void 0 ? F(l, 0, 3) : D.params.contrast, Ee = te !== void 0 ? F(te, 0, 3) : D.params.saturation, je = Se ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: j, contrast: se, saturation: Ee, temperature: je } };
    }), Ae = C && re.some((D) => D.kind === "lut_3d") && !m.luts.some((D) => D.id === C.id), Re = me ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...m,
        luts: Ae ? [...m.luts, C] : m.luts,
        nodeGraphs: m.nodeGraphs.map((D) => D.id === v.id ? { ...v, nodes: re } : D)
      },
      ...Re ? { warning: Re } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: m };
  const u = "trackId" in e ? e.trackId : void 0, h = "clipIndex" in e ? e.clipIndex : void 0, f = e.clipId ?? (h === void 0 ? m.selectedClipId : void 0), k = m.tracks.find((v) => u ? v.id === u : f ? v.clips.some((x) => x.id === f) : v.kind === "video"), _ = f ? k?.clips.find((v) => v.id === f) : k?.clips[h ?? -1];
  if (!k || !_) throw new Error("未找到目标片段。");
  if (k.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: js(m, k, k.clips.filter((v) => v.id !== _.id)) };
  if (e.type === "split_clip") {
    const v = o(d(e.atFrame, e.atSec, r(m.playhead))), x = Ao(m, _.id, v), B = x.tracks.find((C) => C.id === k.id)?.clips.find((C) => r(C.timelineStart) === v.value);
    return { project: x, primary: B };
  }
  if (e.type === "move_clip") {
    const v = o(d(e.startFrame, e.startSec, r(_.timelineStart)));
    return { project: ja(m, _.id, e.targetTrackId ?? k.id, v), primary: { ..._, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = r(_.sourceRange.startTime), x = e.inFrame ?? v, B = v + r(_.sourceRange.duration), C = e.outFrame ?? d(e.durationFrames, e.durationSec, B - x) + x;
    if (C <= x) throw new Error("修剪后的片段必须大于零帧。");
    let w = m;
    return C > B && (w = bn(w, _.id, "out", o(C - B))), x !== v && (w = bn(w, _.id, "in", o(x - v))), C < B && (w = bn(w, _.id, "out", o(C - B))), { project: w, primary: w.tracks.find((E) => E.id === k.id)?.clips.find((E) => E.id === _.id) };
  }
  let S;
  if (e.type === "set_transition") {
    const v = Math.min(30, Pt(_.sourceRange.duration), d(e.durationFrames, e.durationSec, Math.round(a / 2)) / a);
    S = { ..._, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ga(e.transitionType ?? e.typeName ?? "fade", v, n) };
  } else if (e.type === "apply_motion_3d") {
    const v = Ud.parse(e.preset), x = xa.parse({ ...fp(v).defaultScene, ...e.params, presetId: v });
    S = { ..._, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const v = Oa.parse(e.preset), x = Na.parse({ ...$a(v).defaultParams, ...e.params });
    S = { ..._, metadata: { ..._.metadata, commercialMotion: { templateId: v, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: js(m, k, k.clips.map((v) => v.id === _.id ? S : v)), primary: S };
}
function ko(m, e, s) {
  let n = m, a;
  const o = [], r = [];
  let d = 0;
  e.forEach((S, v) => {
    try {
      const x = Tt(n), B = ih(n, S, `chat_${yn(s).slice(0, 14)}_${v}`);
      if (B.warning && o.push(B.warning), B.project === n) return;
      const C = Tt(B.project);
      n = B.project, C !== x ? a = B.primary : a ??= B.primary, a && a.timelineStart.rate !== n.settings.fps && (a = { ...a, timelineStart: Oo(a.timelineStart, n.settings.fps) }), r.push(S.action.type);
    } catch (x) {
      d += 1, o.push(`${S.action.type}：${x instanceof Error ? x.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), a && n.tracks.some((S) => S.clips.some((v) => v.id === a?.id)) ? n = { ...n, selectedClipId: a.id, playhead: a.timelineStart } : n.selectedClipId && !n.tracks.some((S) => S.clips.some((v) => v.id === n.selectedClipId)) && (n = { ...n, selectedClipId: null }), n = Je(n);
  const c = r.filter((S) => S === "add_shot_clip").length, u = r.filter((S) => S === "upsert_subtitle").length, h = r.includes("update_color_grade"), f = r.filter((S) => S.endsWith("_timeline")).length, k = r.filter((S) => S === "toggle_track").length, _ = [
    f ? `${f} 项时间轴操作` : "",
    k ? `${k} 项轨道开关` : "",
    c ? `+${c} 分镜` : "",
    u ? `+${u} 字幕` : "",
    h ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: n, appliedCount: r.length, skippedCount: d, warnings: o, summaryZh: `已同步时间轴：${_ || `${r.length} 项编辑`}` };
}
const Us = (m) => m !== null && typeof m == "object" && !Array.isArray(m), $s = (m, e) => m === e || JSON.stringify(m) === JSON.stringify(e), So = (m) => Us(m) && Object.keys(m).length === 2 && typeof m.value == "number" && typeof m.rate == "number";
function ah(m, e) {
  const s = ({ revision: n, updatedAt: a, ...o }) => o;
  return !$s(s(m), s(e));
}
function Co(m) {
  const e = /* @__PURE__ */ new Map();
  for (const s of m) {
    const n = Us(s) ? s.messageId ?? s.id : void 0;
    if (typeof n != "string" || e.has(n)) return;
    e.set(n, s);
  }
  return e;
}
function jo(m, e, s, n) {
  if ($s(e, m) || $s(e, s)) return s;
  if ($s(s, m)) return e;
  if (n && So(m) && So(e) && So(s) && (m.rate !== e.rate || m.rate !== s.rate))
    return $s(Oo(m, s.rate), s) ? e : s;
  if (Us(e) && Us(s) && (m === void 0 || Us(m))) {
    const a = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...a].map((o) => [o, jo(m?.[o], e[o], s[o], n)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (m === void 0 || Array.isArray(m))) {
    const a = Co(m ?? []), o = Co(e), r = Co(s);
    if (a && o && r)
      return [.../* @__PURE__ */ new Set([...r.keys(), ...o.keys()])].map((c) => jo(a.get(c), o.get(c), r.get(c), n)).filter((c) => c !== void 0);
  }
  return s;
}
function mn(m) {
  const e = m?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ha(m, e, s, n = !1) {
  const a = e.collaborationRoom, o = s.collaborationRoom, r = m.collaborationRoom ?? (n ? void 0 : a), d = [.../* @__PURE__ */ new Set([...o?.executedActionBatchKeys ?? [], ...a?.executedActionBatchKeys ?? []])];
  if (!r && !d.length && !a?.messages.length) return m;
  const c = new Map(r?.messages.map((h) => [h.messageId, h])), u = new Map(o?.messages.map((h) => [h.messageId, h]));
  for (const h of a?.messages ?? []) {
    const f = u.get(h.messageId), k = h.turnTrace?.actionExecution, _ = f?.turnTrace?.actionExecution;
    k && (!_ || !n || _.status === "proposed" && k.status !== "proposed" || _.status === "applied" && k.status === "undone") || !f && (n || h.turnTrace) || mn(h) && !mn(f) && (!n || !_) ? c.set(h.messageId, h) : f && mn(f) && !mn(h) && c.set(h.messageId, f);
  }
  return {
    ...m,
    collaborationRoom: {
      ...r ?? Ct(),
      messages: [...c.values()],
      ...d.length ? { executedActionBatchKeys: d } : {}
    }
  };
}
function rh(m, e, s, n) {
  if (!m.timelines?.length) return m;
  const a = Tt(m);
  if (s.activeTimelineId === n.activeTimelineId)
    return Je(m);
  const o = Tt(e);
  if (!n.timelines?.length && s.timelines?.length && a !== o) {
    const d = m.timelines.map(
      (u) => u.id === o ? { ...u, settings: n.settings, tracks: n.tracks, playhead: n.playhead, selectedClipId: n.selectedClipId ?? null } : u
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
function Ka(m, e) {
  const s = Je(Ha(e, m, e, !0));
  return St(s).valid ? s : e;
}
function ch(m, e, s) {
  const n = m.settings.fps !== e.settings.fps || m.settings.fps !== s.settings.fps;
  try {
    const a = Ha(jo(m, e, s, n), e, s), o = rh(a, m, e, s), r = n ? Ua(o, o.settings.fps) : o;
    if (St(r).valid) return r;
  } catch {
  }
  return Ka(e, s);
}
function $o(m, e, s, n) {
  const a = m.tracks.find((r) => r.id === s && r.kind === e) ?? m.tracks.find((r) => r.kind === e);
  if (a) return { project: m, track: a };
  const o = Ba.parse({ id: m.tracks.some((r) => r.id === s) ? `${s}_${m.revision}` : s, name: n, kind: e });
  return { project: { ...m, tracks: [...m.tracks, o] }, track: o };
}
function Do(m, e) {
  return m.clips.reduce((s, n) => {
    const a = Ld(Ge(n.timelineStart, n.sourceRange.duration));
    return wa(a, s) > 0 ? a : s;
  }, de(0, e));
}
function Ga(m, e) {
  return de(Math.max(1, Math.floor(m * e + 1e-6)), e);
}
function lh(m, e) {
  let s = m;
  const n = m.settings.fps;
  let a;
  for (const [o, r] of e.entries()) {
    const d = r.kind === "audio", c = $o(s, d ? "audio" : "video", d ? "trk_a1" : "trk_v1", d ? "A1 音频" : "V1 主轨"), u = `clip_import_${m.revision}_${o}`, h = Ga(r.durationSeconds, n), f = Ge(de(0, n), h);
    s = Ls(c.project, c.track.id, bs.parse({
      id: u,
      name: r.name,
      timelineStart: Do(c.track, n),
      sourceRange: f,
      nodeGraphId: d ? void 0 : m.nodeGraphs[0]?.id,
      mediaRef: {
        uri: r.filePath,
        kind: r.kind,
        mimeType: r.mimeType,
        availableRange: f,
        metadata: { hasAudio: r.hasAudio, width: r.width, height: r.height, fps: r.fps }
      }
    })), a ??= u;
  }
  return a ? { ...s, selectedClipId: a } : s;
}
function za(m, e, s) {
  const n = m.mediaRef.metadata?.duration;
  return Ga(m.mediaRef.kind === "image" ? 5 : typeof n == "number" && Number.isFinite(n) && n > 0 ? n : e, s);
}
function dh(m, e, s) {
  const n = m.settings.fps, a = $o(m, "take-candidates", "trk_takes", "T1 候选"), o = e[0];
  if (!o) return m;
  const r = `clip_${o.id}`;
  if (a.track.clips.some((c) => c.id === r)) return m;
  const d = m.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === o.clipId);
  return Ls(a.project, a.track.id, bs.parse({
    id: r,
    name: "AI 生成候选",
    timelineStart: d?.timelineStart ?? Do(a.track, n),
    sourceRange: Ge(de(0, n), za(o, s, n)),
    mediaRef: o.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: r })),
    metadata: { generationTargetClipId: d?.id }
  }));
}
function uh(m, e) {
  const s = m.tracks.find((S) => S.kind === "take-candidates"), n = s?.clips.find((S) => S.takes.some((v) => v.id === e)), a = n?.takes.find((S) => S.id === e);
  if (!n || !a || !s) return m;
  const { track: o, project: r } = $o(m, "video", "trk_v1", "V1 主轨");
  if (o.locked || s.locked)
    throw new gs("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const d = m.settings.fps, c = o.clips.find((S) => S.id === n.metadata?.generationTargetClipId), u = za(a, n.sourceRange.duration.value / d, d), h = Ge(
    de(0, d),
    c && wa(c.sourceRange.duration, u) < 0 ? c.sourceRange.duration : u
  ), f = {
    ...c ?? n,
    id: c?.id ?? `main_${a.id}`,
    name: c?.name ?? a.label,
    timelineStart: c?.timelineStart ?? Do(o, d),
    sourceRange: h,
    nodeGraphId: c?.nodeGraphId ?? m.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...a, clipId: c?.id ?? `main_${a.id}` }]
  }, k = n.takes.filter((S) => S.id !== e), _ = {
    ...r,
    selectedClipId: f.id,
    tracks: r.tracks.map((S) => S.id === o.id ? { ...S, clips: c ? S.clips.map((v) => v.id === f.id ? f : v) : [...S.clips, f] } : S.id !== s.id ? S : { ...S, clips: S.clips.flatMap((v) => v.id !== n.id ? [v] : k.length ? [{ ...v, takes: k, mediaRef: k[0].mediaRef }] : []) })
  };
  return Da(_, f.id, e);
}
const ph = "ovs.ae.v1";
function hh(m) {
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
function mh(m, e) {
  const s = Aa.find(
    (n) => n.id === m
  );
  return s ? {
    id: s.id,
    name: s.name,
    format: s.format,
    requiredPlugins: [...s.requiredPlugins],
    params: s.params.map((n) => ({
      id: n.id,
      name: n.name,
      kind: n.kind,
      defaultValue: n.defaultValue,
      required: n.required ?? !1,
      ...n.min !== void 0 ? { min: n.min } : {},
      ...n.max !== void 0 ? { max: n.max } : {}
    })),
    width: e.settings.width,
    height: e.settings.height,
    fps: e.settings.fps,
    durationSec: 5
  } : null;
}
function fh(m, e) {
  const s = {};
  for (const n of m.connectors) {
    if (n.kind !== "ai-provider") continue;
    const o = e.get(n.id)?.manifest?.providerId;
    o && (s[o] = n.health ? n.health.status : "unchecked");
  }
  return s;
}
function gh(m) {
  const e = m.audioMixSpec ?? In(-14), s = m.voiceProfiles?.[0] ?? null;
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
function yh(m) {
  const e = m.settings.fps, s = m.settings.sampleRate === 44100 ? 44100 : 48e3, n = Number((1e3 / e).toFixed(2)), a = m.avSyncAnchors ?? [], o = a.filter((c) => c.kind === "beat_cut"), r = m.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((u) => u.subtitleCues)), d = a.reduce((c, u) => {
    const h = u.provenance?.measuredDriftMs ?? 0;
    return h > c ? h : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: s,
    maxAllowedDriftMs: n,
    measuredDriftMs: Number(d.toFixed(2)),
    withinOneFrame: d <= n,
    beatLockedCutCount: o.length,
    alignedCueCount: r.length
  };
}
function vh(m) {
  const e = [];
  for (const s of m.tracks)
    if (s.kind === "video")
      for (const n of s.clips)
        for (const a of n.takes)
          a.status === "candidate" && e.push({
            id: `prop_${n.id}_${a.id}`,
            actor: "orca-plugin",
            clipId: n.id,
            takeId: a.id,
            label: a.label,
            summary: `Candidate take (${a.providerId}) ready for human promotion on ${n.name}`,
            status: "pending"
          });
  return e;
}
const Wt = 2500, va = 3e4, bh = "bot-group-member-";
function ba(m) {
  return m.toLowerCase().startsWith(bh);
}
function fn(m) {
  if (!m?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const n = Object.entries(s).filter(([, a]) => a !== void 0).sort(([a], [o]) => a.localeCompare(o));
      return Object.fromEntries(n.map(([a, o]) => [a, e(o)]));
    }
    return s;
  };
  return JSON.stringify(e(m));
}
function jt(m) {
  return !!(m.readOnlySideChat || m.turnTrace?.turnId?.startsWith("side_") || m.messageId.startsWith("msg_orca_side_"));
}
function ut(m) {
  return !jt(m) && m.messageId.startsWith("msg_orca_") && !m.messageId.startsWith("msg_orca_history_");
}
function Po(m) {
  if (m.senderType !== "bot" || !m.content.trim()) return !1;
  const e = m.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function Et(m) {
  return m.orcaChatId ?? m.turnTrace?.orcaChatId;
}
function Os(m, e, s) {
  return !m || !e || m === e ? !0 : ba(m) || ba(e);
}
function To(m) {
  const e = m.turnTrace, s = (e?.activitySteps ?? []).map((n) => ({
    label: n.label,
    state: n.state === "interrupted" ? "running" : n.state ?? ""
  }));
  return JSON.stringify({
    content: m.content,
    thinkingSummary: e?.thinkingSummary ?? "",
    steps: s,
    toolCallCount: e?.toolCalls?.length ?? 0,
    mediaCount: e?.intermediateMedia?.length ?? 0
  });
}
function Ih(m, e) {
  if (m.content !== e.content || tt(m.orcaChatId ?? m.turnTrace?.orcaChatId) !== tt(e.orcaChatId ?? e.turnTrace?.orcaChatId))
    return !1;
  const s = m.turnTrace, n = e.turnTrace;
  if (!s && !n) return !0;
  if (!s || !n || s.state !== n.state || (s.thinkingSummary ?? "") !== (n.thinkingSummary ?? ""))
    return !1;
  const a = s.activitySteps ?? [], o = n.activitySteps ?? [];
  if (a.length !== o.length) return !1;
  for (let r = 0; r < a.length; r += 1) {
    const d = a[r], c = o[r];
    if (d.label !== c.label || d.state !== c.state)
      return !1;
  }
  return !((s.toolCalls?.length ?? 0) !== (n.toolCalls?.length ?? 0) || (s.intermediateMedia?.length ?? 0) !== (n.intermediateMedia?.length ?? 0));
}
function pt(m) {
  return m.turnTrace?.actionExecution?.batchKey ?? ys(m.turnTrace?.turnId ?? m.messageId, m.messageId);
}
function Mo(m, e) {
  const s = m ? { ...m, ...e } : { ...e };
  if (e.playbackUrl === void 0 && "playbackUrl" in e) {
    const { playbackUrl: n, ...a } = s;
    return a;
  }
  return s;
}
const kh = /^ovs-media:\/\/local\/[a-f0-9]{48}(?:[?#].*)?$/i;
function Sh(m) {
  const e = m.trim();
  return !e.startsWith(("https:"+"//")) && !e.startsWith(("http:"+"//")) && !e.startsWith("ovs-media://");
}
function Ia(m) {
  if (typeof m.playbackUrl == "string" && kh.test(m.playbackUrl) && Sh(m.sourceUriOrPath)) {
    const { playbackUrl: e, ...s } = m;
    return {
      changed: !0,
      item: { ...s, authorized: !1 }
    };
  }
  return { changed: !1, item: m };
}
function Ch(m) {
  let e = !1;
  const s = m.map((n) => {
    const a = n.turnTrace;
    if (!a) return n;
    let o = !1, r = a.intermediateMedia;
    if (a.intermediateMedia?.length) {
      let c = !1;
      const u = a.intermediateMedia.map((h) => {
        const f = Ia(h);
        return f.changed && (c = !0), f.item;
      });
      c && (o = !0, r = u);
    }
    let d = a.activitySteps;
    if (a.activitySteps?.length) {
      let c = !1;
      const u = a.activitySteps.map((h) => {
        if (!h.mediaItems?.length) return h;
        let f = !1;
        const k = h.mediaItems.map((_) => {
          const S = Ia(_);
          return S.changed && (f = !0), S.item;
        });
        return f ? (c = !0, { ...h, mediaItems: k }) : h;
      });
      c && (o = !0, d = u);
    }
    return o ? (e = !0, {
      ...n,
      turnTrace: {
        ...a,
        ...r !== void 0 ? { intermediateMedia: r } : {},
        ...d !== void 0 ? { activitySteps: d } : {}
      }
    }) : n;
  });
  return e ? s : null;
}
class Ph {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new th();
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
  aeHostDiagnostics = Ou;
  aeSelectedTemplateId = Aa[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Hd(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const n = new Fd(Je(e), {
      maxDepth: 100
    }), a = () => {
      this.cachedBaseDoc = null;
    }, o = n.execute.bind(n), r = n.patchSnapshots.bind(n), d = n.undo.bind(n), c = n.redo.bind(n);
    n.execute = (u, h) => (a(), o(
      {
        ...u,
        apply: (f) => Je(u.apply(f))
      },
      h ? Je(h) : void 0
    )), n.patchSnapshots = (u) => {
      a(), r((h) => Je(u(h)));
    }, n.undo = () => (a(), d()), n.redo = () => (a(), c()), this.history = n, this.exportProvider = s.exportProvider ?? No, this.connectorRegistry = s.connectorRegistry ?? Xp(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new gp({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Np(() => this.emit(!0));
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
  resolveChoreographyActor(e, s, n) {
    const a = (C) => {
      const w = C?.trim();
      if (!(!w || w === "bot" || w === "human-workbench" || w === "creator-local"))
        return w;
    }, o = s.collaborationRoom?.messages ?? [], r = new Set(
      (e.collaborationRoom?.messages ?? []).map((C) => C.messageId)
    ), d = new Set((e.botActions ?? []).map((C) => C.id)), c = new Map(
      (e.botPresence ?? []).map((C) => [C.botId, C])
    ), u = (C) => {
      if (n?.botId === C && n.displayName && n.displayName !== C && n.displayName.toLowerCase() !== "bot")
        return n.displayName;
      const w = this.discoveredBots.find(
        (F) => F.botId === C
      )?.displayName;
      if (w && w !== C) return w;
      for (let F = o.length - 1; F >= 0; F--) {
        const L = o[F];
        if (L.senderId === C && L.senderName && L.senderName !== C && L.senderName.toLowerCase() !== "bot")
          return L.senderName;
      }
      const E = (s.botPresence ?? []).find(
        (F) => F.botId === C
      )?.displayNameZh;
      if (E && E !== C) return E;
    }, h = {}, f = (C, w) => {
      const E = a(C);
      if (!E) return;
      const F = this.discoveredBots.find((l) => l.botId === E), L = Dp(
        E,
        [w, F?.role, F?.displayName].filter(Boolean).join(" ")
      );
      h[L] || (h[L] = {
        botId: E,
        displayName: u(E)
      });
    }, k = (s.botActions ?? []).filter(
      (C) => !d.has(C.id)
    );
    for (const C of [...k].sort(
      (w, E) => w.botId < E.botId ? -1 : w.botId > E.botId ? 1 : 0
    ))
      f(C.botId, C.role);
    const _ = this.teamLiveStatus.filter((C) => C.state === "working").sort((C, w) => C.botId < w.botId ? -1 : C.botId > w.botId ? 1 : 0);
    for (const C of _)
      f(C.botId, C.activeSummary);
    const S = (s.botPresence ?? []).filter((C) => {
      const w = c.get(C.botId);
      return C.status === "working" || !w || w.updatedAtIso !== C.updatedAtIso;
    }).sort((C, w) => C.botId < w.botId ? -1 : C.botId > w.botId ? 1 : 0);
    for (const C of S)
      f(C.botId, C.role);
    const v = o.filter((C) => C.senderType === "bot"), x = v.filter(
      (C) => C.turnTrace?.state === "working" || C.turnTrace?.state === "thinking" || !r.has(C.messageId)
    ).sort((C, w) => C.senderId < w.senderId ? -1 : C.senderId > w.senderId ? 1 : 0);
    for (const C of x) {
      const w = a(C.senderId) ?? a(C.routedToBotIds[0]);
      f(w, C.senderName);
    }
    for (const C of [...this.discoveredBots].filter((w) => w.origin === "orca_real_bot").sort((w, E) => w.botId < E.botId ? -1 : w.botId > E.botId ? 1 : 0))
      f(C.botId, `${C.role ?? ""} ${C.displayName}`);
    let B = a(n?.botId);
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
    return !B && n?.preferredRole && h[n.preferredRole] && (B = h[n.preferredRole].botId), {
      ...B ? {
        botId: B,
        displayName: u(B)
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
        } catch (n) {
          console.error("[WorkbenchStore] listener error", n);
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
    const s = vh(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((n) => n.clips.some((a) => a.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return ma(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const n = hs.parse(e), a = n.id !== this.history.current.id, o = s && !a;
    this.liveProjectBaseline = n, a ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : o || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(n, o, !o);
  }
  replaceProjectDocument(e, s, n = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const o = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), r = {
      ...e,
      revision: o
    };
    this.history.execute({
      label: `Sync external project revision ${o}`,
      apply: () => r
    }), this.publishedRevision = o, this.selectedClipId = r.selectedClipId ?? null, this.playhead = { ...r.playhead }, this.lastTimelineError = null, n && this.projectLoadEpoch++, s || this.projectChatEpoch++, this.syncChoreographerLiveState(r), this.emit();
  }
  applyLiveProjectDocument(e) {
    const s = this.getAuthoritativeProject();
    if (e.id !== s.id) return;
    const n = hs.safeParse(e);
    if (!n.success || !St(n.data).valid) return;
    const a = n.data, o = ch(this.liveProjectBaseline, s, a), r = St(o).valid ? o : Ka(s, a), d = this.adoptedExternalProposalIds.get(a.id), c = d?.size && r.pendingTimelineProposals?.length ? {
      ...r,
      pendingTimelineProposals: r.pendingTimelineProposals.filter(
        (f) => !d.has(f.proposalId)
      )
    } : r;
    if (this.liveProjectBaseline = a, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const u = this.hasTimelineStructureDiff(s, c), h = ms(s, c);
    if (h && this.choreographer.startChoreography(
      h,
      this.resolveChoreographyActor(s, c),
      !1
    ), u)
      this.replaceProjectDocument(c, !0);
    else {
      const f = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), k = { ...c, revision: f };
      this.history.patchSnapshots((_) => _ === s ? k : _), this.publishedRevision = f, this.syncChoreographerLiveState(k), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, s) {
    const n = (a) => ({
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
    return JSON.stringify(n(e)) !== JSON.stringify(n(s));
  }
  hasMeaningfulExternalSyncDiff(e, s) {
    const n = (a) => ({
      ...a,
      revision: 0,
      updatedAt: "",
      orcaConnection: a.orcaConnection ? { ...a.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(n(e)) !== JSON.stringify(n(s));
  }
  needsLiveProjectSave(e) {
    return ah(e, this.liveProjectBaseline);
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
    const e = this.getAuthoritativeProject(), s = this.history.getUndoLabels(), n = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: s[s.length - 1] ?? null,
      invariants: St(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: n,
      progressiveEngineStatus: ma(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: fh(
        n,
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
      audioQc: gh(e),
      syncQc: yh(e),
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
    const n = fo.parse(e), o = this.getAuthoritativeProject().assetReferences ?? [];
    let r = o.findIndex((u) => u.id === n.id);
    r < 0 && s.matchByContentSha256 && n.contentSha256 && (r = o.findIndex(
      (u) => u.contentSha256 === n.contentSha256 && u.kind === n.kind
    ));
    const d = r < 0 ? [...o, n] : o.map(
      (u, h) => h !== r ? u : s.replaceExisting ? n : fo.parse({
        ...u,
        ...n,
        id: u.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...u.referenceUris, ...n.referenceUris])),
        canonicalTraitTokens: n.canonicalTraitTokens.length > 0 ? n.canonicalTraitTokens : u.canonicalTraitTokens,
        metadata: u.metadata || n.metadata ? { ...u.metadata ?? {}, ...n.metadata ?? {} } : void 0
      })
    );
    if (r >= 0 && JSON.stringify(o[r]) === JSON.stringify(d[r]))
      return o[r];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${n.name}`,
      apply: (u) => ({
        ...u,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: d
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), r < 0 ? n : d[r];
  }
  upsertAssetReferenceAndLock(e, s) {
    const n = fo.parse(e), a = Kd.parse(s), o = this.getAuthoritativeProject(), r = [
      ...(o.assetReferences ?? []).filter((f) => f.id !== n.id),
      n
    ], d = [
      ...(o.consistencyLocks ?? []).filter((f) => f.id !== a.id),
      a
    ], c = oa(r, d, {
      clipId: o.selectedClipId ?? void 0
    }), u = c.valid ? ia(c, { tier: "builtin_baseline" }) : null, h = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${n.name} (${a.scope})`,
      apply: (f) => ({
        ...f,
        revision: h,
        assetReferences: r,
        consistencyLocks: d
      })
    }), this.publishedRevision = h, this.lastCompiledReferencePack = u, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: u };
  }
  upsertVoiceProfile(e) {
    const s = yp(e), a = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((r) => r.id !== s.id),
      s
    ], o = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${s.displayName}`,
      apply: (r) => ({
        ...r,
        revision: o,
        voiceProfiles: a
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), s;
  }
  updateAudioMixSpec(e = -14, s = {}) {
    const n = In(e, s), a = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${n.targetLufs} LUFS`,
      apply: (o) => ({
        ...o,
        revision: a,
        audioMixSpec: {
          ...n,
          ducking: {
            ...n.ducking,
            dialogueTrackIds: [...n.ducking.dialogueTrackIds],
            bgmTrackIds: [...n.ducking.bgmTrackIds]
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
    const n = Gd.parse(e), a = zd.parse(s), o = this.getAuthoritativeProject(), r = n.fps, d = Math.max(1, Math.round(r)), c = o.nodeGraphs[0]?.id ?? null, u = bo.find(
      (j) => j.id === n.recommendedLutId
    ), h = u && !o.luts.some((j) => j.id === u.id) ? [...o.luts, u] : [...o.luts], f = h.some(
      (j) => j.id === n.recommendedLutId
    ) ? n.recommendedLutId : h[0]?.id ?? null, k = o.nodeGraphs.map((j) => ({
      ...j,
      nodes: j.nodes.map(
        (se) => se.kind === "lut_3d" ? { ...se, params: { ...se.params, lutId: f } } : se
      )
    })), _ = hn[0], S = /* @__PURE__ */ new Map();
    for (const j of [..._.assets, ...o.assetReferences ?? []])
      S.set(j.id, j);
    const v = `asset_${n.id}_palette`;
    n.dominantPaletteHex.length > 0 && S.set(v, {
      id: v,
      kind: "brand_palette",
      name: `${a.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${n.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${a.targetBrandName} brand look`,
        `${n.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...n.dominantPaletteHex]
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
    for (const j of o.consistencyLocks ?? [])
      B.set(j.id, j);
    for (const j of a.targetAssetIds) {
      const se = `lock_brand_${j}`;
      B.set(se, {
        id: se,
        assetId: j,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    n.dominantPaletteHex.length > 0 && B.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const C = [...B.values()], w = aa({
      id: a.targetVoiceProfileId,
      displayName: `${a.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), E = [
      ...(o.voiceProfiles ?? []).filter((j) => j.id !== w.id),
      w
    ], F = In(a.targetLufs, {
      sampleRateHz: 48e3
    });
    let L = 0;
    const l = n.shots.map((j) => {
      const se = Math.max(1, Math.round(j.durationSec * d)), je = {
        id: `clip_rep_${j.shotIndex + 1}`,
        name: `${String(j.shotIndex + 1).padStart(2, "0")} ${a.targetBrandName} — ${j.framing} (${j.cameraMotion})`,
        sourceRange: Ge(
          de(0, r),
          de(se, r)
        ),
        timelineStart: de(L, r),
        mediaRef: {
          uri: `ovs://replication/${n.id}/shot-${j.shotIndex + 1}.mov`,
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
          breakdownId: n.id
        }
      };
      return L += se, je;
    }), te = Math.max(
      d,
      L > 0 ? L : Math.round(n.durationSec * d)
    ), O = Math.max(
      1,
      Math.round(60 / n.estimatedBpm * d)
    ), K = [];
    let G = 0;
    for (let j = 0; j < te; j += O)
      K.push({
        id: `beat_rep_${G + 1}`,
        time: de(j, r),
        strength: G % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(G / 4),
        beatIndex: G % 4,
        isDownbeat: G % 4 === 0
      }), G += 1;
    let me = 0;
    const ve = n.shots.map((j) => {
      const se = Math.max(1, Math.round(j.durationSec * d)), Ee = {
        id: `cue_rep_${j.shotIndex + 1}`,
        range: Ge(
          de(me, r),
          de(se, r)
        ),
        text: j.onScreenText ?? j.voiceoverLine ?? j.visualSummary
      };
      return me += se, Ee;
    }), Se = o.tracks.map((j) => {
      if (j.id === "trk_v1" && l.length > 0)
        return { ...j, clips: l };
      if (j.kind === "audio" && j.clips.length > 0) {
        const se = j.clips[0];
        return {
          ...j,
          name: `A1 Brand Bed (${Math.round(n.estimatedBpm)} BPM)`,
          clips: [
            {
              ...se,
              timelineStart: de(0, r),
              sourceRange: Ge(
                de(0, r),
                de(te, r)
              ),
              beatMarkers: K
            }
          ]
        };
      }
      return j.kind === "subtitle" && ve.length > 0 ? {
        ...j,
        clips: [
          bs.parse({
            ...j.clips[0] ?? {
              id: `clip_captions_${j.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${n.id}/captions`, kind: "missing" }
            },
            timelineStart: de(0, r),
            sourceRange: Ge(
              de(0, r),
              de(te, r)
            ),
            subtitleCues: ve
          })
        ]
      } : j;
    }), re = oa(x, C, {
      clipId: l[0]?.id
    }), Ae = re.valid ? ia(re, { tier: "builtin_baseline" }) : null, Re = this.allocateNextRevision(), D = {
      ...o,
      name: `${a.targetBrandName} — Replication (${n.aspectRatio})`,
      revision: Re,
      settings: {
        ...o.settings,
        fps: r
      },
      luts: h,
      nodeGraphs: k,
      tracks: Se,
      selectedClipId: l[0]?.id ?? o.selectedClipId,
      playhead: de(0, r),
      assetReferences: x,
      consistencyLocks: C,
      voiceProfiles: E,
      audioMixSpec: {
        ...F,
        ducking: {
          ...F.ducking,
          dialogueTrackIds: [...F.ducking.dialogueTrackIds],
          bgmTrackIds: [...F.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: n,
      brandReplicationBrief: a
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${a.targetBrandName})`,
      apply: () => D
    }), this.publishedRevision = Re, this.playhead = D.playhead, this.selectedClipId = D.selectedClipId ?? null, this.lastCompiledReferencePack = Ae, this.lastTimelineError = null, this.emit(), {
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
    const s = this.getAuthoritativeProject(), n = hn.find((D) => D.id === e.assetPackId) ?? hn[0], a = e.targetLufs ?? -14, o = e.voiceLanguage ?? "en-US", r = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, d = /* @__PURE__ */ new Map();
    for (const D of [...n.assets, ...s.assetReferences ?? []])
      d.set(D.id, D);
    const c = /* @__PURE__ */ new Map();
    for (const D of [...n.locks, ...s.consistencyLocks ?? []])
      c.set(D.id, D);
    const u = [...d.values()], h = [...c.values()], f = await this.consistencyEngine.compile({
      assets: u,
      locks: h,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), k = aa({
      id: `voice_builtin_${o.toLowerCase().replace("-", "_")}`,
      language: o,
      locked: !0
    }), _ = [
      ...(s.voiceProfiles ?? []).filter((D) => D.id !== k.id),
      k
    ], S = In(a, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? s.luts[0]?.id ?? null, x = v !== null ? bo.find((D) => D.id === v) : void 0, B = x && !s.luts.some((D) => D.id === x.id) ? [...s.luts, x] : [...s.luts], C = v !== null && B.some((D) => D.id === v) ? s.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (j) => j.kind === "lut_3d" ? { ...j, params: { ...j.params, lutId: v } } : j
      )
    })) : s.nodeGraphs, w = s.settings.fps, E = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), F = na(E, r, 48e3), L = ra({
      samples: F,
      sampleRateHz: 48e3,
      fps: w
    }), l = s.tracks.map((D) => {
      if (D.kind !== "audio" || D.locked || D.clips.length === 0)
        return D;
      const j = D.clips[0];
      return {
        ...D,
        clips: [
          {
            ...j,
            beatMarkers: [...L.markers]
          },
          ...D.clips.slice(1)
        ]
      };
    }), te = e.creativeBrief.trim() || s.name;
    let O = {
      ...s,
      luts: B,
      nodeGraphs: C,
      tracks: l,
      assetReferences: u,
      consistencyLocks: h,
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
    const K = O.tracks.find((D) => D.kind === "video");
    let G = 0;
    K && !K.locked && K.clips.length > 0 && (G = ca(O, {
      trackId: K.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, O = la(O, {
      trackId: K.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: f.tier
    }));
    const me = O.tracks.find((D) => D.kind === "subtitle"), ve = O.tracks.find((D) => D.kind === "audio");
    if (me && !me.locked && me.clips[0] && ve?.clips[0]) {
      const D = te.split(/[.!?。\n]+/).map((se) => se.trim()).filter((se) => se.length > 0), j = vp({
        scriptLines: D.length > 0 ? D : [te],
        audioDurationSec: E,
        fps: w,
        videoTrackId: K?.id ?? "trk_v1",
        videoClipId: K?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ve.id,
        audioClipId: ve.clips[0].id
      });
      j.ok && (O = bp(O, {
        trackId: me.id,
        clipId: me.clips[0].id,
        alignment: j
      }));
    }
    const Se = this.allocateNextRevision(), re = {
      ...O,
      revision: Se
    };
    this.history.execute({
      label: `One-Click rough-cut (${f.tier}, ${a} LUFS)`,
      apply: () => re
    }), this.publishedRevision = Se, this.lastCompiledReferencePack = f.pack;
    const Ae = {
      detectedBeats: L.markers.length,
      estimatedBpm: Math.round(L.estimatedBpm || r),
      snappedCuts: G,
      elapsedMs: Number(L.elapsedMs.toFixed(2)),
      tier: f.tier
    };
    this.lastBeatSnapReport = Ae, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Re = St(re);
    return {
      ok: !0,
      tier: f.tier,
      referencePack: f.pack,
      beatReport: Ae,
      targetLufs: a,
      voiceProfileId: k.id,
      invariantsValid: Re.valid,
      message: `Rough-cut ready via ${f.tier} (${L.markers.length} beats, ${G} snapped cuts, ${a} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), n = s.settings.fps, a = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, o = s.tracks.find((E) => E.kind === "video"), r = s.tracks.filter((E) => E.kind === "audio"), d = r[0], c = r.find((E) => E.locked), u = r.reduce(
      (E, F) => E + F.clips.reduce((L, l) => L + l.beatMarkers.length, 0),
      0
    );
    if (o?.locked || c)
      return this.lastTimelineError = o?.locked && c ? `视频轨「${o.name}」与音频轨「${c.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : o?.locked ? `目标视频轨「${o.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${c.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: u,
        estimatedBpm: a,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const h = !!d?.clips.some((E) => E.beatMarkers.length > 0);
    let f = s, k = u, _ = a, S = 0;
    if (!h || e.redetect) {
      const E = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), F = na(E, a, 48e3), L = ra({
        samples: F,
        sampleRateHz: 48e3,
        fps: n
      });
      k = L.markers.length, _ = Math.round(L.estimatedBpm || a), S = Number(L.elapsedMs.toFixed(2)), f = {
        ...f,
        tracks: f.tracks.map((l) => {
          if (l.kind !== "audio" || l.locked || l.clips.length === 0)
            return l;
          const te = l.clips[0];
          return {
            ...l,
            clips: [
              { ...te, beatMarkers: [...L.markers] },
              ...l.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = f.tracks.find((E) => E.kind === "video");
    let x = 0;
    v && !v.locked && v.clips.length > 0 && (x = ca(f, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(n))
    }).cuts.length, f = la(f, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(n)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), C = {
      ...f,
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
    const s = this.getAuthoritativeProject(), n = Ds(s);
    if (!n)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const a = hn[0], o = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...a.assets], r = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...a.locks], d = await this.consistencyEngine.compile({
      assets: o,
      locks: r,
      target: { clipId: n.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof n.metadata?.visualSummary == "string" ? n.metadata.visualSummary : n.name), u = d.pack.promptConstraintBlock ? `${c}
${d.pack.promptConstraintBlock}` : c, h = `take_locked_${n.id}_${this.publishedRevision + 1}`, f = {
      id: h,
      clipId: n.id,
      batchId: s.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${d.tier}) — ${n.name}`,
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
    }, k = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${n.id}`,
      apply: (_) => ({
        ..._,
        revision: k,
        assetReferences: o,
        consistencyLocks: r,
        tracks: _.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (v) => v.id !== n.id ? v : {
              ...v,
              takes: [...v.takes, f]
            }
          )
        }))
      })
    }), this.publishedRevision = k, this.lastCompiledReferencePack = d.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: n.id,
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
    const s = Yp(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = eh(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), n = s.reports[ha];
    if (n) {
      const a = n.diagnostics.hostStatus, o = n.diagnostics.platform, r = n.diagnostics.version, d = n.diagnostics.aerenderPath, c = n.diagnostics.remoteNodeHealthy, u = a === "ready" || a === "not_installed" || a === "binary_not_executable" || a === "unsupported_platform" ? a : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: u,
        platform: typeof o == "string" ? o : this.aeHostDiagnostics.platform,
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
  async submitAiGenerationBatch(e, s, n = {}) {
    const a = this.getAuthoritativeProject(), o = n.targetClipId !== void 0 ? n.targetClipId : a.selectedClipId ?? null, r = n.targetTrackId ?? a.tracks.find((k) => k.clips.some((_) => _.id === o))?.id ?? a.tracks.find((k) => k.kind === "video")?.id, c = await new Ip({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: a.id,
      request: e,
      providers: s,
      ...r ? { targetTrackId: r } : {},
      ...o ? { targetClipId: o } : {},
      mockMode: n.mockMode,
      allowMockFallback: n.allowMockFallback ?? !0,
      timeoutMs: n.timeoutMs
    }), u = [], h = {
      ...this.aiVariantTelemetry
    };
    for (const k of c.results) {
      const _ = `take_${k.variant.id}`;
      if (h[k.variant.id] = {
        isMock: k.isMock,
        takeId: _,
        ...k.resolution ? {
          resolution: `${k.resolution.width}x${k.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: k.fallbackUsed
      }, k.variant.status === "succeeded" && o) {
        const S = kp(k, c.batch, {
          takeId: _
        });
        u.push(
          Sp({
            take: S,
            targetClipId: o,
            status: "candidate"
          })
        );
      }
    }
    const f = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (k) => ({
        ...k,
        revision: f,
        generationBatches: [c.batch, ...k.generationBatches],
        tracks: o && u.length > 0 ? k.tracks.map((_) => ({
          ..._,
          clips: _.clips.map(
            (S) => S.id !== o ? S : {
              ...S,
              takes: [...S.takes, ...u]
            }
          )
        })) : k.tracks
      })
    }), this.publishedRevision = f, this.aiVariantTelemetry = h, this.lastTimelineError = null, this.emit(), c;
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
    return Cp({
      template: e,
      hostDiscovery: hh(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, n = {}) {
    const a = this.getAuthoritativeProject(), o = typeof s == "string" ? mh(s, a) : s;
    if (!o)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const d = (await this.connectorRegistry.invokeWithPolicy(
        ha,
        {
          operation: "render",
          template: o,
          params: n.params ?? this.aeParamValues,
          preferredMode: n.preferredMode,
          allowAiVfxFallback: n.allowAiVfxFallback,
          hasNativeFallbackMapping: n.hasNativeFallbackMapping,
          fallbackNativeTemplateId: n.fallbackNativeTemplateId,
          width: a.settings.width,
          height: a.settings.height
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
          remediationOptions: d.route.remediationOptions.map((f) => ({
            tier: f.tier,
            action: f.action,
            label: f.label,
            description: f.description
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
    const s = this.getAuthoritativeProject(), n = Pp({
      ...e,
      project: s
    });
    if (!n.ok || !n.applied)
      return n;
    const a = this.allocateNextRevision(), o = {
      ...n.project,
      revision: a,
      tracks: n.project.tracks.map(
        (d) => d.id !== n.trackId ? d : {
          ...d,
          clips: d.clips.map(
            (c) => c.id !== n.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: ph
              }
            }
          )
        }
      )
    };
    this.history.execute({
      label: `AE round-trip ${n.provenance.compId} onto ${n.clipId}`,
      apply: () => o
    }), this.publishedRevision = a, this.lastTimelineError = null;
    const r = ms(s, o);
    return r && this.choreographer.startChoreography(
      r,
      this.resolveChoreographyActor(s, o, {
        botId: e.authorBotId ?? (e.actor !== "human-workbench" && e.actor !== "orca-plugin" ? e.actor : void 0),
        displayName: e.authorDisplayName,
        preferredRole: "edit-export-bot"
      }),
      !1
    ), this.syncChoreographerLiveState(o), this.emit(), {
      ...n,
      project: o
    };
  }
  // ---------------------------------------------------------------------------
  // Multi-Timeline Management (Item #1217 Pillars 1 & 2 — Atomic Undo/Redo)
  // ---------------------------------------------------------------------------
  runMultiTimelineMutation(e, s, n = !0) {
    const a = this.getAuthoritativeProject();
    let o;
    try {
      o = s(a);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const r = this.allocateNextRevision(), d = Je({
      ...o,
      revision: r,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.history.execute(
      {
        label: e,
        apply: () => d
      },
      a
    ), this.publishedRevision = r, n && (this.selectedClipId = d.selectedClipId ?? null, this.playhead = { ...d.playhead }), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (s) => Ca(s, e)
    );
  }
  duplicateTimeline(e = Tt(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (n) => Pa(n, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return Tt(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (n) => Ta(n, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (n) => Ma(n, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => Ra(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (n) => Vd(n, e, s)
    );
  }
  setProjectAspectRatio(e, s) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(s) || s <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${s}`,
      (n) => Je({
        ...n,
        settings: { ...n.settings, width: e, height: s }
      }),
      !1
    );
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, s) {
    const n = this.getAuthoritativeProject();
    let a;
    try {
      a = s(n);
    } catch (d) {
      if (d instanceof gs)
        return this.lastTimelineError = d.message, this.emit(), !1;
      throw d;
    }
    if (a.revision === n.revision)
      return !1;
    const o = this.allocateNextRevision(), r = {
      ...a,
      revision: o
    };
    return this.history.execute(
      {
        label: e,
        apply: () => r
      },
      n
    ), this.publishedRevision = o, r.selectedClipId !== n.selectedClipId && (this.selectedClipId = r.selectedClipId ?? null), this.lastTimelineError = null, this.choreographer.flushChoreography(!1), this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const s = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = s, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const s = de(Math.max(0, e.value), e.rate);
    if (this.playhead.value === s.value && this.playhead.rate === s.rate)
      return;
    const n = this.allocateNextRevision();
    this.playhead = s, this.publishedRevision = n, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (s) => qt(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => qt(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => qt(s, e, "locked")
    );
  }
  toggleTrackHidden(e) {
    return this.runTimelineMutation(
      `Toggle hidden on ${e}`,
      (s) => qt(s, e, "hidden")
    );
  }
  isolateTrackVisibility(e) {
    return this.runTimelineMutation(
      `Isolate visibility on ${e}`,
      (s) => Tp(s, e)
    );
  }
  showAllHiddenTracks() {
    return this.runTimelineMutation(
      "Show all hidden tracks",
      (e) => Mp(e)
    );
  }
  toggleClipEnabled(e) {
    return this.runTimelineMutation(
      `Toggle clip enabled on ${e}`,
      (s) => Rp(s, e)
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (n) => Da(n, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => lh(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (n) => dh(n, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (n) => uh(n, e));
    if (s) {
      const n = Ds(this.getAuthoritativeProject());
      n && this.scrubPlayhead(n.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => Ao(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const n = this.history.current.settings.fps, a = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${a}`,
      (o) => Ao(o, e, de(a, n))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), n = e.tracks.filter((u) => u.kind === "video").length + 1;
    let a = `trk_v${n}`, o = n;
    for (; e.tracks.some((u) => u.id === a); )
      o += 1, a = `trk_v${o}`;
    const r = {
      id: a,
      name: `V${n} 叠加画面`,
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
    const e = this.getAuthoritativeProject(), n = e.tracks.filter((u) => u.kind === "audio").length + 1;
    let a = `trk_a${n}`, o = n;
    for (; e.tracks.some((u) => u.id === a); )
      o += 1, a = `trk_a${o}`;
    const r = {
      id: a,
      name: `A${n} 辅助音频`,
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
      (n) => {
        const a = n.settings.fps, o = n.tracks.find((S) => S.id === e);
        if (!o)
          throw new gs(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (o.locked)
          throw new gs(
            "TRACK_LOCKED",
            `Track "${o.name}" is locked`
          );
        if (o.kind === "audio" && s.kind !== "audio")
          throw new gs(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (o.kind === "video" && s.kind === "audio")
          throw new gs(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const r = Math.max(
          Math.max(1, Math.round(0.25 * a)),
          Math.round(s.durationFrames)
        );
        let d = Math.max(0, Math.round(s.atFrame)), c = n;
        if (s.mode === "append") {
          let S = 0;
          for (const v of o.clips)
            S = Math.max(
              S,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          d = S;
        } else (o.kind === "video" || o.kind === "subtitle") && o.clips.some((v) => {
          const x = v.timelineStart.value, B = x + v.sourceRange.duration.value;
          return x < d + r && B > d;
        }) && (c = {
          ...n,
          tracks: n.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > d ? {
                ...x,
                timelineStart: de(
                  x.timelineStart.value + r,
                  a
                )
              } : x)
            }
          )
        });
        const u = /* @__PURE__ */ new Set();
        for (const S of c.tracks)
          for (const v of S.clips) u.add(v.id);
        const h = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let f = h, k = 2;
        for (; u.has(f); )
          f = `${h}_${k}`, k += 1;
        const _ = {
          id: f,
          name: s.label,
          sourceRange: Ge(
            de(0, a),
            de(r, a)
          ),
          timelineStart: de(d, a),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Ge(
              de(0, a),
              de(r, a)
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
        return Ls(c, e, _);
      }
    );
  }
  moveClip(e, s, n, a) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${n.value}`,
      (o) => ja(o, e, s, n, a)
    );
  }
  trimClip(e, s, n) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${n.value}`,
      (a) => bn(a, e, s, n)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => xp(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => Bp(s, e)
    );
  }
  upsertSubtitleCue(e, s, n) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${n.id} on ${s}`,
      (a) => _p(a, e, s, n)
    );
  }
  deleteSubtitleCue(e, s, n) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${n} on ${s}`,
      (a) => wp(a, e, s, n)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, n) {
    const a = Zd.parse(n), r = this.history.current.nodeGraphs.find((u) => u.id === e), d = r?.nodes.find(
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
              (f) => f.id === s && f.kind === "color_grade" ? { ...f, params: a } : f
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
  setClipTransition(e, s, n) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const r = n ? _a.parse(n) : void 0, d = this.allocateNextRevision();
    return this.history.execute({
      label: r ? `Set ${s} transition (${r.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: d,
        tracks: c.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((h) => {
            if (h.id !== e) return h;
            const f = { ...h };
            return s === "in" ? r ? f.transitionIn = r : delete f.transitionIn : r ? f.transitionOut = r : delete f.transitionOut, f;
          })
        }))
      })
    }), this.publishedRevision = d, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, s, n) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const r = Oa.parse(s), d = $a(r), c = Na.parse({
      ...d.defaultParams,
      ...n ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${r} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: u,
        tracks: h.tracks.map((f) => ({
          ...f,
          clips: f.clips.map((k) => k.id !== e ? k : {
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
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), !0;
  }
  clearCommercialMotionTemplate(e) {
    const n = this.history.current.tracks.flatMap((o) => o.clips).find((o) => o.id === e);
    if (!n || !n.metadata?.commercialMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (o) => ({
        ...o,
        revision: a,
        tracks: o.tracks.map((r) => ({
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
    const o = xa.parse(s), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${o.presetId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((u) => u.id !== e ? u : {
            ...u,
            motion3D: o,
            postprocessing: o.postprocessing
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const n = this.history.current.tracks.flatMap((o) => o.clips).find((o) => o.id === e);
    if (!n || !n.motion3D && !n.postprocessing)
      return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (o) => ({
        ...o,
        revision: a,
        tracks: o.tracks.map((r) => ({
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
    const o = Wd.parse(s), r = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${o.templateId}) on ${e}`,
      apply: (d) => ({
        ...d,
        revision: r,
        tracks: d.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((u) => u.id !== e ? u : {
            ...u,
            mathExplainer: o
          })
        }))
      })
    }), this.publishedRevision = r, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const n = this.history.current.tracks.flatMap((o) => o.clips).find((o) => o.id === e);
    if (!n || !n.mathExplainer)
      return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (o) => ({
        ...o,
        revision: a,
        tracks: o.tracks.map((r) => ({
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
  applyProgrammaticMotionTemplate(e, s, n) {
    if (!this.history.current.tracks.flatMap((h) => h.clips).find((h) => h.id === e)) return !1;
    const r = qd.parse(s), d = Ap(r), c = Qd.parse({
      ...d.defaultParams,
      ...n ?? {}
    }), u = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${r} on ${e}`,
      apply: (h) => ({
        ...h,
        revision: u,
        tracks: h.tracks.map((f) => ({
          ...f,
          clips: f.clips.map((k) => k.id !== e ? k : {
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
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), !0;
  }
  clearProgrammaticMotionTemplate(e) {
    const n = this.history.current.tracks.flatMap((o) => o.clips).find((o) => o.id === e);
    if (!n || !n.metadata?.programmaticMotion) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (o) => ({
        ...o,
        revision: a,
        tracks: o.tracks.map((r) => ({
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
  updateLut3d(e, s, n, a) {
    const o = Math.min(
      1,
      Math.max(0, Number.isFinite(a) ? a : 1)
    ), r = this.history.current, d = r.nodeGraphs.find((f) => f.id === e), c = d?.nodes.find((f) => f.id === s && f.kind === "lut_3d");
    if (!d || !c || c.kind !== "lut_3d")
      return !1;
    const u = n !== null && !r.luts.some((f) => f.id === n) ? bo.find((f) => f.id === n) : void 0;
    if (n !== null && !r.luts.some((f) => f.id === n) && !u)
      return !1;
    const h = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (f) => ({
        ...f,
        revision: h,
        luts: u && !f.luts.some((k) => k.id === u.id) ? [...f.luts, u] : f.luts,
        nodeGraphs: f.nodeGraphs.map(
          (k) => k.id !== e ? k : {
            ...k,
            nodes: k.nodes.map(
              (_) => _.id === s && _.kind === "lut_3d" ? {
                ..._,
                params: { lutId: n, intensity: o }
              } : _
            )
          }
        )
      })
    }), this.publishedRevision = h, this.lastTimelineError = null, this.emit(), !0;
  }
  updateVisualBible(e) {
    const a = {
      ...this.history.current.visualBible ?? {},
      ...e,
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }, o = this.allocateNextRevision();
    return this.history.execute({
      label: a.locked ? "Lock Visual Bible" : "Update Visual Bible",
      apply: (r) => ({
        ...r,
        revision: o,
        visualBible: a
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  updateClipInspectParam(e, s, n) {
    const o = this.history.current.tracks.flatMap((f) => f.clips).find((f) => f.id === e);
    if (!o) return !1;
    const r = Array.isArray(o.metadata?.inspectParams) ? o.metadata.inspectParams : Array.isArray(o.metadata?.motionInspectParams) ? o.metadata.motionInspectParams : null;
    if (!r) return !1;
    const d = r.map(
      (f) => f && typeof f == "object" && f.name === s ? { ...f, value: n } : f
    ), c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString(), h = (f) => f.map((k) => ({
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
      apply: (f) => {
        const k = h(f.tracks), _ = f.activeTimelineId ?? f.timelines?.[0]?.id, S = f.timelines?.length ? f.timelines.map(
          (v) => v.id === _ ? {
            ...v,
            tracks: h(v.tracks),
            updatedAt: u
          } : v
        ) : f.timelines;
        return {
          ...f,
          revision: c,
          tracks: k,
          ...S ? { timelines: S } : {}
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  applyWave4Project(e, s = "去气口/字幕剪辑") {
    const n = this.allocateNextRevision(), a = Math.max(1, e.settings?.fps ?? this.playhead.rate ?? 24);
    let o = 0;
    for (const f of e.tracks)
      for (const k of f.clips) {
        const _ = Pt(k.timelineStart) + Pt(k.sourceRange.duration);
        _ > o && (o = _);
      }
    const r = Math.max(0, Pt(this.playhead)), d = o > 0 ? Math.max(0, o - 1 / a) : 0, c = Math.max(0, Math.min(r, d)), u = de(Math.round(c * a), a), h = {
      ...e,
      revision: Math.max(n, e.revision),
      playhead: u
    };
    this.history.execute({
      label: s,
      apply: () => h
    }), this.playhead = u, this.selectedClipId && !h.tracks.some((f) => f.clips.some((k) => k.id === this.selectedClipId)) && (this.selectedClipId = h.selectedClipId ?? null), this.publishedRevision = h.revision, this.lastTimelineError = null, this.emit();
  }
  toggleNodeEnabled(e, s, n) {
    const o = this.history.current.nodeGraphs.find((u) => u.id === e), r = o?.nodes.find((u) => u.id === s);
    if (!o || !r)
      return !1;
    const d = n ?? !r.enabled;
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
              (f) => f.id === s ? { ...f, enabled: d } : f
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
    return Eo(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const n = this.getAuthoritativeProject(), a = this.allocateNextRevision(), o = `exp_${e}_${n.exportManifests.length + 1}`, r = $p(
      { ...n, revision: a },
      e,
      {
        ...s,
        id: o,
        provider: this.exportProvider
      }
    ), d = Eo(
      {
        ...n,
        revision: a,
        exportManifests: [...n.exportManifests, r]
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
    }), this.publishedRevision = a, this.lastExportPreview = d, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${d.fileName}）。` : `Validated ${e.toUpperCase()} export (${o} · ${d.fileName}).`, this.lastTimelineError = null, this.emit(), r;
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
    const n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${s}」`,
      apply: (o) => ({
        ...o,
        name: s,
        revision: n,
        updatedAt: a
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const s = this.getAuthoritativeProject(), n = Jd(s, e);
    if (!n.ok)
      return this.lastTimelineError = n.message, this.emit(), n;
    const o = n.proposal.patch, r = (/* @__PURE__ */ new Date()).toISOString(), d = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", c = et[d], u = {
      id: `act_${o.patchId}_${Date.now()}`,
      botId: o.authorBotId,
      role: d,
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      summaryZh: o.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: r,
      proposalId: o.patchId
    }, h = {
      botId: o.authorBotId,
      role: d,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: o.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: o.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: r,
      ttlMs: 8e3
    }, f = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${u.summaryZh}`,
      apply: (k) => {
        const _ = (k.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== o.patchId
        ), S = (k.botPresence ?? []).filter(
          (x) => x.botId !== h.botId
        ), v = (k.botActions ?? []).slice(-49);
        return {
          ...k,
          revision: f,
          updatedAt: r,
          pendingBotPatches: [..._, o],
          botPresence: [...S, h],
          botActions: [...v, u],
          ...k.orcaConnection ? {
            orcaConnection: {
              ...k.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: r
            }
          } : {}
        };
      }
    }), this.publishedRevision = f, this.lastTimelineError = null, this.emit(), n;
  }
  acceptBotPatch(e) {
    const s = this.getAuthoritativeProject(), n = (s.pendingBotPatches ?? []).find(
      (S) => S.patchId === e
    );
    if (!n)
      return { ok: !1, error: `未找到提案 ${e}` };
    const a = (/* @__PURE__ */ new Date()).toISOString(), o = {
      ...n,
      mode: "human_confirmed_apply",
      expectedRevision: s.revision
    };
    let r;
    try {
      r = Xd(s, o, {
        timestamp: a
      });
    } catch (S) {
      const v = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = v, this.emit(), { ok: !1, error: v };
    }
    const d = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = et[d], u = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: n.authorBotId,
      role: d,
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${n.summaryZh ?? c.displayNameZh}`,
      timestampIso: a,
      proposalId: e
    }, h = this.allocateNextRevision(), f = r.pendingBotPatches ?? [], k = {
      ...r,
      revision: h,
      updatedAt: a,
      botPresence: (r.botPresence ?? []).filter(
        (S) => S.botId !== n.authorBotId && S.status !== "idle"
      ),
      botActions: [...(r.botActions ?? []).slice(-49), u],
      ...r.orcaConnection ? {
        orcaConnection: {
          ...r.orcaConnection,
          liveSyncPhase: f.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: a
        }
      } : {}
    };
    this.history.execute({
      label: `采纳 Bot 提案：${n.summaryZh ?? e}`,
      apply: () => k
    }), this.publishedRevision = h, this.lastTimelineError = null;
    const _ = ms(s, k);
    return _ && this.choreographer.startChoreography(
      _,
      this.resolveChoreographyActor(s, k, {
        botId: n.authorBotId
      }),
      !1
    ), this.syncChoreographerLiveState(k), this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((o) => o.patchId === e))
      return !1;
    const n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (o) => ({
        ...o,
        revision: n,
        updatedAt: a,
        pendingBotPatches: (o.pendingBotPatches ?? []).filter(
          (r) => r.patchId !== e
        )
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const s = this.getAuthoritativeProject(), n = (s.pendingBotPatches ?? []).find(
      (c) => c.patchId === e
    );
    if (!n) return null;
    const a = (/* @__PURE__ */ new Date()).toISOString(), o = `${n.patchId}_r${Date.now().toString(36).slice(-3)}`, r = {
      ...n,
      patchId: o,
      expectedRevision: s.revision,
      mode: "propose_only",
      ...n.gradeParams ? {
        gradeParams: {
          ...n.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (n.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (n.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${n.summaryZh ?? "优化提案"}（重算精修版）`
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
    const n = e.map(
      (d) => Yd.parse(d)
    ), a = s ? eu.parse(s) : void 0, o = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: a ? `Bot 动态：${a.summaryZh}` : "更新多 Bot 在线指针",
      apply: (d) => ({
        ...d,
        revision: o,
        updatedAt: r,
        botPresence: n,
        ...a ? {
          botActions: [
            ...(d.botActions ?? []).slice(-49),
            a
          ]
        } : {}
      })
    }), this.publishedRevision = o, this.emit();
  }
  setOrcaConnection(e, s = !0) {
    const n = this.getAuthoritativeProject(), a = n.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, o = tu.parse({
      ...a,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), r = this.allocateNextRevision(), d = (c) => c.id === n.id ? { ...c, revision: r, orcaConnection: {
      ...o,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: o.lastSyncAtIso
    } } : c;
    s ? this.history.execute({ label: `更新 Orca 协同状态 (${o.liveSyncPhase})`, apply: d }) : this.history.patchSnapshots(d), this.publishedRevision = r, this.emit();
  }
  setGitHubBinding(e) {
    const s = su.parse(e), n = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${s.status})`,
      apply: (a) => ({
        ...a,
        revision: n,
        githubBinding: s
      })
    }), this.publishedRevision = n, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(e) {
    const s = Date.now(), n = e?.templateId ?? "brand-15s-flagship", a = e?.promptZh ?? (n === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : n === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: a,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: n === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: n === "tech-unboxing-15s" ? 128 : 120
    });
    const o = this.getAuthoritativeProject(), r = (/* @__PURE__ */ new Date()).toISOString(), d = o.tracks.find((S) => S.kind === "video")?.clips ?? [], c = d[1]?.id ?? d[0]?.id ?? "clip_hero", u = d[0]?.id ?? "clip_hook", h = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: et["director-bot"].displayNameZh,
        colorHex: et["director-bot"].colorHex,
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
        displayNameZh: et["visual-grade-bot"].displayNameZh,
        colorHex: et["visual-grade-bot"].colorHex,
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
        displayNameZh: et["audio-beat-bot"].displayNameZh,
        colorHex: et["audio-beat-bot"].colorHex,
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
        displayNameZh: et["edit-export-bot"].displayNameZh,
        colorHex: et["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: r,
        ttlMs: 8e3
      }
    ], f = [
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
        name: n === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : n === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: k,
        updatedAt: r,
        botPresence: h,
        botActions: [...(S.botActions ?? []).slice(-46), ...f],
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
    const n = s.toLowerCase();
    if (n.includes("github") || s.includes("提交") || s.includes("备份") || s.includes("分支") || n.includes("pr") || s.includes("评审") || n.includes("commit") || n.includes("push")) {
      const c = s.includes("分支") || n.includes("branch") ? "create_variant_branch" : n.includes("pr") || s.includes("评审") ? "open_review_pr" : s.includes("初始化") || s.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: c,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${c}）`
      };
    }
    const a = this.getAuthoritativeProject(), o = `patch_nl_${Date.now().toString(36)}`;
    let r;
    if (s.includes("暖") || s.includes("冷") || s.includes("亮") || s.includes("暗") || s.includes("调色") || s.includes("电影") || s.includes("对比") || s.includes("饱和") || n.includes("warm") || n.includes("cool") || n.includes("color") || n.includes("grade")) {
      const c = s.includes("冷") || n.includes("cool"), u = s.includes("亮") || n.includes("bright");
      r = {
        patchId: o,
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
    } else if (s.includes("节拍") || s.includes("卡点") || s.includes("重拍") || s.includes("副歌") || s.includes("配音") || s.includes("人声") || s.includes("音频") || s.includes("背景") || n.includes("beat") || n.includes("audio") || n.includes("voice"))
      r = {
        patchId: o,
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
    else if (s.includes("字幕") || s.includes("标题") || s.includes("片头") || s.includes("片尾") || s.includes("模板") || n.includes("subtitle") || n.includes("caption") || n.includes("title"))
      r = {
        patchId: o,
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
        patchId: o,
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
    } catch (n) {
      console.error("[WorkbenchStore] failed to flush buffered external sync:", n), this.emit();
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
    const n = this.getAuthoritativeProject(), a = /* @__PURE__ */ new Map();
    for (const S of n.pendingBotPatches ?? [])
      a.set(S.patchId, S);
    for (const S of e.pendingBotPatches ?? [])
      a.set(S.patchId, S);
    const o = /* @__PURE__ */ new Map();
    for (const S of n.botPresence ?? [])
      o.set(S.botId, S);
    for (const S of e.botPresence ?? [])
      o.set(S.botId, S);
    const r = /* @__PURE__ */ new Map();
    for (const S of n.botActions ?? [])
      r.set(S.id, S);
    for (const S of e.botActions ?? [])
      r.set(S.id, S);
    const d = this.adoptedExternalProposalIds.get(n.id), c = new Map(
      (n.pendingTimelineProposals ?? []).map((S) => [S.proposalId, S])
    );
    for (const S of e.pendingTimelineProposals ?? [])
      d?.has(S.proposalId) || c.set(S.proposalId, S);
    const u = new Map(
      (n.pendingNeedsMeCards ?? []).map((S) => [S.decisionId, S])
    );
    for (const S of e.pendingNeedsMeCards ?? [])
      u.set(S.decisionId, S);
    const h = s.preserveLocalTracks ? n.tracks : e.tracks.map((S) => {
      const v = n.tracks.find((C) => C.id === S.id);
      if (!v) return S;
      const x = new Set(S.clips.map((C) => C.id)), B = v.clips.filter(
        (C) => !x.has(C.id)
      );
      return B.length === 0 ? S : {
        ...S,
        clips: [...S.clips, ...B]
      };
    }), f = Math.max(e.revision, this.publishedRevision) + 1, k = hs.parse({
      ...s.preserveLocalTracks ? n : e,
      revision: f,
      tracks: h,
      botPresence: Array.from(o.values()),
      botActions: Array.from(r.values()).slice(-50),
      pendingBotPatches: Array.from(a.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(u.values()),
      ...e.orcaConnection ?? n.orcaConnection ? {
        orcaConnection: {
          ...n.orcaConnection ?? {},
          ...e.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...e.githubBinding ?? n.githubBinding ? {
        githubBinding: e.githubBinding ?? n.githubBinding
      } : {}
    });
    if (!this.hasMeaningfulExternalSyncDiff(n, k)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = k), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(n, k) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${f}`,
      apply: () => k
    }) : this.history.patchSnapshots((S) => S === n ? k : S), this.publishedRevision = f, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = k, this.projectLoadEpoch++, this.projectChatEpoch++);
    const _ = ms(n, k);
    _ && this.choreographer.startChoreography(
      _,
      this.resolveChoreographyActor(n, k),
      !1
    ), this.syncChoreographerLiveState(k), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return ou(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), n = iu(s, e);
    return n.ok && (this.history.execute({
      label: `收到时间线提案：${n.proposal.actionBubbleZh}`,
      apply: () => ({
        ...n.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), n;
  }
  applyTimelineEditProposal(e, s = "human-workbench") {
    const n = this.getAuthoritativeProject(), a = (n.pendingTimelineProposals ?? []).find(
      (f) => f.proposalId === e
    ), o = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, r = au(n, {
      proposalId: e,
      expectedRevision: n.revision,
      actor: o.actor,
      needsMeApproved: o.needsMeApproved,
      ...o.approvedDecisionId !== void 0 ? { approvedDecisionId: o.approvedDecisionId } : {}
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
    let u = this.adoptedExternalProposalIds.get(n.id);
    u || (u = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(n.id, u)), u.add(e), c.selectedClipId !== n.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null;
    const h = ms(n, c);
    return h && this.choreographer.startChoreography(
      h,
      this.resolveChoreographyActor(n, c, {
        botId: a?.botId ?? (o.actor !== "human-workbench" ? o.actor : void 0)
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
    const s = this.adoptedExternalProposalIds.get(e.id), n = [...e.pendingTimelineProposals ?? []];
    for (const a of n)
      s?.has(a.proposalId) || a.requiresNeedsMe || a.appliedToMainTrack || a.operations.some((o) => o.op === "ripple_delete_clip") || this.applyTimelineEditProposal(a.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const n = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (o) => o.proposalId === e
    );
    if (!n) return !1;
    const a = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (o) => ({
        ...o,
        revision: a,
        pendingTimelineProposals: (o.pendingTimelineProposals ?? []).filter(
          (r) => r.proposalId !== e
        ),
        pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== n.needsMeDecisionId && r.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = a, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, s) {
    const n = ru.parse(e), a = this.allocateNextRevision(), o = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[n],
      apply: (h) => ({
        ...h,
        revision: a,
        updatedAt: o,
        permissionMode: n
      })
    }), this.publishedRevision = a, this.emit(), !(n === "generate_without_asking" || n === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(n)).then(() => {
      }) : Promise.resolve();
    const d = this.getAuthoritativeProject().id, c = this.projectChatEpoch, u = this.autonomousDrainQueue.then(async () => {
      const h = () => {
        if (!this.isCurrentChatSession(d, c)) return !1;
        const k = this.getAuthoritativeProject().permissionMode;
        return k === "generate_without_asking" || k === "auto_execute";
      };
      if (!h() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(n)), !h()) || (this.autoAdoptEligibleTimelineProposals(), !h())) return;
      const f = [...this.getCollaborationRoom().messages];
      for (const k of f) {
        if (!h()) break;
        const _ = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === k.messageId
        ), S = _?.turnTrace?.actionExecution;
        if (!_ || !S || (_.messageId.startsWith("msg_orca_history_") || _.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(d)?.has(_.messageId)) continue;
        if ((S.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          _.messageId,
          s,
          h
        ), !h()) break;
        const x = this.getCollaborationRoom().messages.find(
          (C) => C.messageId === k.messageId
        ), B = x?.turnTrace?.actionExecution;
        if (x && B?.pendingActions && ht(B) && !this.isConvergedBatchSettled(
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
              h
            );
          } catch {
          }
      }
    });
    return this.autonomousDrainQueue = u.catch(() => {
    }), u;
  }
  async drainPendingMediaAuthorizationsForMessage(e, s, n) {
    if (!s.prepareMedia) return;
    const a = this.getAuthoritativeProject(), o = a.collaborationRoom?.messages.find((c) => c.messageId === e), r = o?.turnTrace?.actionExecution;
    if (!o || !r || !r.pendingMediaAuthorizations?.length) return;
    const d = this.collectMessageBatchLockKeys(a.id, o, r.batchKey);
    if (this.tryAcquireBatchLocks(d))
      try {
        const c = [...r.pendingMediaAuthorizations ?? []];
        for (const u of c) {
          if (!n()) break;
          const h = this.findConvergedCollaborationMessage(e, o.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((S) => S.messageId === e), f = h?.turnTrace?.actionExecution;
          if (!h || !f || !f.pendingMediaAuthorizations?.some((S) => S.requestId === u.requestId))
            continue;
          const k = {
            type: "import_local_media",
            filePath: u.filePath,
            targetTrack: u.targetTrack,
            startFrame: u.startFrame,
            startSec: u.startSec,
            title: u.title,
            ...u.replaceTrack !== void 0 ? { replaceTrack: u.replaceTrack } : {}
          }, _ = (S, v = !0) => {
            const x = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(h.messageId, h.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((F) => F.messageId === h.messageId) ?? h, C = B.turnTrace?.actionExecution ?? f, w = v ? (C.pendingMediaAuthorizations ?? []).filter((F) => F.requestId !== u.requestId) : C.pendingMediaAuthorizations ?? [], E = (C.pendingActions?.length ?? 0) + w.length;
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
            const S = await s.prepareMedia(k, f.batchKey).catch((v) => ({
              error: v instanceof Error ? v.message : "无法核验本机素材。"
            }));
            if (!n()) break;
            if ("error" in S) {
              _(S.error, !0);
              continue;
            }
            if ("ready" in S && S.ready && s.importMedia) {
              const v = await s.importMedia(S.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!n()) break;
              if (!v.ok) {
                _(v.error, !0);
                continue;
              }
              const x = this.getAuthoritativeProject(), B = this.findConvergedCollaborationMessage(h.messageId, h.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((l) => l.messageId === h.messageId) ?? h, C = B.turnTrace?.actionExecution ?? f;
              if (!C.pendingMediaAuthorizations?.some((l) => l.requestId === u.requestId))
                continue;
              const w = ko(
                x,
                [{ action: { ...k, filePath: S.filePath }, media: v.media }],
                u.requestId
              ), E = St(w.project);
              if (!w.appliedCount || !E.valid) {
                _(
                  w.warnings[0] ?? E.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const F = (C.pendingMediaAuthorizations ?? []).filter(
                (l) => l.requestId !== u.requestId
              ), L = (C.pendingActions?.length ?? 0) + F.length;
              this.commitChatActions(w.project, B, {
                ...C,
                pendingMediaAuthorizations: F,
                proposalCount: L,
                appliedCount: C.appliedCount + w.appliedCount,
                summaryZh: w.summaryZh,
                status: "applied"
              });
            }
          } catch (S) {
            n() && _(S instanceof Error ? S.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(d);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((n) => n.entryId === e.entryId)) return;
    const s = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (n) => ({
        ...n,
        revision: s,
        updatedAt: e.createdAtIso,
        costLedger: [...n.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(n.cycleSpentUsd ?? 0, Yi(n.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), n = cu.parse({
      ...s.budgetGuard ?? lu,
      ...e,
      autoFallbackToAskOnCap: !0
    }), a = this.allocateNextRevision(), o = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${n.runCostCapUsd.toFixed(2)} / $${n.projectCostCapUsd.toFixed(2)} / $${n.cycleCostCapUsd.toFixed(2)})`,
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: o,
        budgetGuard: n
      })
    }), this.publishedRevision = a, this.emit(), n;
  }
  updateModelPoolConfig(e) {
    const s = this.getAuthoritativeProject(), n = du.parse({
      ...s.modelPoolConfig ?? _o,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), a = this.allocateNextRevision(), o = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${n.enabledModelIds.length} 个云端模型）`,
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: o,
        modelPoolConfig: n
      })
    }), this.publishedRevision = a, this.emit(), n;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const n = this.getAuthoritativeProject().modelPoolConfig ?? _o;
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
      (o) => uu({
        ...o,
        modelPool: n,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), n = pu.parse({
      ...s.autoApprovePolicy ?? hu,
      ...e
    }), a = this.allocateNextRevision(), o = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: n.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (r) => ({
        ...r,
        revision: a,
        updatedAt: o,
        autoApprovePolicy: n
      })
    }), this.publishedRevision = a, this.emit(), n;
  }
  planExecution(e) {
    const s = this.getAuthoritativeProject(), n = mu(s, e);
    if (this.activeExecutionPlan = n.proposal, this.executionRequests = e.steps, n.needsMeCard) {
      const a = n.needsMeCard, o = this.allocateNextRevision(), r = (/* @__PURE__ */ new Date()).toISOString(), d = hs.parse({
        ...s,
        revision: o,
        updatedAt: r,
        pendingNeedsMeCards: [
          ...(s.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== a.decisionId && c.planId !== n.proposal.planId
          ),
          a
        ]
      });
      return this.activeExecutionPlan = {
        ...n.proposal,
        baseRevision: o
      }, this.history.execute({
        label: `生成前成本预算评估 (${n.proposal.planId})`,
        apply: () => d
      }), this.publishedRevision = o, this.emit(), {
        ...n,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), n;
  }
  approveExecutionPlan(e) {
    const s = this.getAuthoritativeProject(), n = ea(s, e), a = (/* @__PURE__ */ new Date()).toISOString();
    if (!n.ok) {
      if (n.replannedProposal && (this.activeExecutionPlan = n.replannedProposal), n.needsMeCard) {
        const f = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${n.code})`,
          apply: (k) => ({
            ...k,
            revision: f,
            updatedAt: a,
            pendingNeedsMeCards: [
              ...(k.pendingNeedsMeCards ?? []).filter(
                (_) => _.planId !== e.plan.planId
              ),
              n.needsMeCard
            ]
          })
        }), this.publishedRevision = f;
      }
      return this.emit(), n;
    }
    if (n.cancelled) {
      this.activeExecutionPlan = null;
      const f = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (k) => ({
          ...k,
          revision: f,
          updatedAt: a,
          pendingNeedsMeCards: (k.pendingNeedsMeCards ?? []).filter(
            (_) => _.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = f, this.emit(), n;
    }
    const o = this.allocateNextRevision(), r = {
      ...s,
      revision: o,
      updatedAt: a,
      ...n.updatedBudgetGuard ? { budgetGuard: n.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (f) => f.planId !== e.plan.planId
      )
    }, d = {
      ...n.approvedPlan,
      baseRevision: o
    }, c = ea(r, {
      plan: d,
      action: "approve_plan",
      timestampIso: a
    }), u = c.ok && !c.cancelled ? c.approvedPlan : d, h = c.ok && !c.cancelled ? c.approvalToken : n.approvalToken;
    return this.activeExecutionPlan = u, this.lastApprovalToken = h, this.history.execute({
      label: `确认执行计划 ($${u.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => r
    }), this.publishedRevision = o, this.emit(), {
      ...n,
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
    const s = this.executionRequests, n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (o) => {
      if (o.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const r = n.get(o.stepId) ?? e(o, s.find((u) => u.stepId === o.stepId));
      n.set(o.stepId, r);
      const { result: d, ledger: c } = await r;
      return c && a.set(o.stepId, c), d;
    }, a);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const n = this.activeExecutionPlan, a = this.getAuthoritativeProject(), o = await fu(a, n, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== a.id) return o;
    const r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const f of a.stepFingerprintCache ?? [])
      c.set(f.fingerprintSha256, f);
    for (const f of o.newCacheEntries)
      c.set(f.fingerprintSha256, f);
    const u = (a.pendingNeedsMeCards ?? []).filter(
      (f) => f.planId !== n.planId
    ), h = o.needsMeCard ? [...u, o.needsMeCard] : u;
    return this.history.execute({
      label: o.ok ? `完成生成执行（花费 $${o.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${o.haltedReasonCode ?? "PAUSED"})`,
      apply: (f) => ({
        ...f,
        revision: r,
        updatedAt: d,
        permissionMode: o.nextPermissionMode,
        costLedger: [...f.costLedger ?? [], ...o.newLedgerEntries.map((k) => s?.get(k.stepId) ?? k)],
        cycleSpentUsd: Number(
          (Math.max(
            f.cycleSpentUsd ?? 0,
            Yi(f.costLedger)
          ) + o.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = r, o.ok && (this.activeExecutionPlan = null), this.emit(), o;
  }
  /**
   * Deterministic interactive demo: seeds Clips #1/#2/#4 + audio in SHA-256
   * fingerprint cache (`CACHED $0.00`), then plans partial rerun where only
   * edited Clip #3 Hero Shot (`$0.38`) + Local Grade (`$0.00`) run.
   */
  runDemoCostApprovalScenario() {
    const e = this.getAuthoritativeProject(), s = (/* @__PURE__ */ new Date()).toISOString(), n = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: go({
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
        fingerprintSha256: go({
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
        fingerprintSha256: go({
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
      apply: (o) => ({
        ...o,
        revision: a,
        updatedAt: s,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: n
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
    const n = this.getAuthoritativeProject(), a = (n.conflictSessions ?? []).find(
      (f) => f.status === "open" || f.status === "escalated_manual"
    ), o = a && e.length === 1 ? gu(n, a, e[0], s) : yu(n, e, s), r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...o.session,
      baseRevision: r,
      sourcePatches: o.session.sourcePatches.map((f) => ({
        ...f,
        expectedRevision: r
      })),
      candidates: o.session.candidates.map((f) => ({
        ...f,
        patchPayload: {
          ...f.patchPayload,
          expectedRevision: r
        }
      }))
    }, u = [
      ...(n.conflictSessions ?? []).filter(
        (f) => f.conflictId !== c.conflictId
      ),
      c
    ], h = [
      ...(n.pendingNeedsMeCards ?? []).filter(
        (f) => f.conflictId !== c.conflictId
      ),
      o.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (f) => ({
        ...f,
        revision: r,
        updatedAt: d,
        conflictSessions: u,
        pendingNeedsMeCards: h
      })
    }), this.publishedRevision = r, this.emit(), {
      ...o,
      session: c
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), s = e.tracks.find((o) => o.kind === "video")?.clips[1]?.id ?? e.tracks.find((o) => o.kind === "video")?.clips[0]?.id ?? "clip_hero", n = {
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
    return this.triggerMultiBotConflict([n, a], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const s = this.getAuthoritativeProject(), n = vu(s, e);
    if (!n.ok) {
      if (n.needsMeCard) {
        const c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${n.code})`,
          apply: (h) => ({
            ...h,
            revision: c,
            updatedAt: u,
            conflictSessions: (h.conflictSessions ?? []).map(
              (f) => f.conflictId === e.conflictId && f.status !== "resolved" ? {
                ...f,
                baseRevision: c,
                sourcePatches: f.sourcePatches.map((k) => ({
                  ...k,
                  expectedRevision: c
                })),
                candidates: f.candidates.map((k) => ({
                  ...k,
                  patchPayload: {
                    ...k.patchPayload,
                    expectedRevision: c
                  }
                }))
              } : f
            ),
            pendingNeedsMeCards: [
              ...(h.pendingNeedsMeCards ?? []).filter(
                (f) => f.conflictId !== e.conflictId
              ),
              n.needsMeCard
            ]
          })
        }), this.publishedRevision = c, this.emit();
      }
      return n;
    }
    const a = this.allocateNextRevision(), o = a === n.project.revision ? n.project.conflictAuditLog : (n.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === n.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: a }) : c
    ), r = {
      ...n.project,
      revision: a,
      conflictAuditLog: o
    }, d = o?.[o.length - 1] ?? n.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${n.chosenCandidate.origin})`,
      apply: () => r
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...n,
      auditRecord: d,
      project: r
    };
  }
  rollbackConflictResolution(e) {
    const s = this.getAuthoritativeProject(), n = bu(s, e);
    if (!n.ok)
      return n;
    const a = this.allocateNextRevision(), o = {
      ...n.project,
      revision: a
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => o
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), {
      ...n,
      project: o
    };
  }
  upsertPendingNeedsMeCard(e) {
    const s = Iu.parse(e), n = this.getAuthoritativeProject(), a = n.pendingNeedsMeCards ?? [], o = a.findIndex((h) => h.decisionId === s.decisionId), r = o >= 0 ? a.map((h, f) => f === o ? s : h) : [...a, s], d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), u = n.id;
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
    const n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), o = s.id;
    this.history.patchSnapshots((r) => r.id !== o ? r : {
      ...r,
      revision: n,
      updatedAt: a,
      pendingNeedsMeCards: (r.pendingNeedsMeCards ?? []).filter(
        (d) => d.decisionId !== e
      )
    }), this.publishedRevision = n, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((o) => o.decisionId === e))
      return;
    const n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (o) => ({
        ...o,
        revision: n,
        updatedAt: a,
        pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
          (r) => r.decisionId !== e
        )
      })
    }), this.publishedRevision = n, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const s = this.getAuthoritativeProject();
    return s.collaborationRoom ? s.collaborationRoom : Ct(
      e.length > 0 ? e : Ot(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const n = this.getAuthoritativeProject(), a = n.collaborationRoom ?? Ct(
      Ot(n.defaultResponderBotId),
      [],
      n.defaultResponderBotId
    ), o = {
      ...a,
      roomMode: s?.roomMode ?? a.roomMode,
      linkedBotIds: s?.linkedBotIds ? [...s.linkedBotIds] : a.linkedBotIds,
      defaultResponderBotId: e
    }, r = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === n.id ? {
      ...c,
      revision: r,
      updatedAt: d,
      defaultResponderBotId: e,
      linkedBotIds: o.linkedBotIds,
      collaborationRoom: {
        ...o,
        messages: c.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: c.collaborationRoom?.executedActionBatchKeys
      }
    } : c), this.publishedRevision = r, this.emit(), o;
  }
  syncDiscoveredStudioBots(e = []) {
    const s = Array.isArray(e) ? e : [];
    this.discoveredBots = s;
    const n = this.getAuthoritativeProject(), a = n.collaborationRoom, o = { ...Ct(
      s,
      a?.messages,
      a?.defaultResponderBotId ?? n.defaultResponderBotId
    ), executedActionBatchKeys: a?.executedActionBatchKeys }, { linkedBotIds: r, defaultResponderBotId: d } = o, c = this.allocateNextRevision(), u = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((h) => h.id === n.id ? {
      ...h,
      revision: c,
      updatedAt: u,
      linkedBotIds: r,
      defaultResponderBotId: d,
      collaborationRoom: {
        ...o,
        messages: h.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: h.collaborationRoom?.executedActionBatchKeys
      }
    } : h), this.publishedRevision = c, this.emit(), o;
  }
  markTerminalHistoryPaired(e, s) {
    let n = this.pairedTerminalHistoryIds.get(e);
    n || (n = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, n)), n.add(s);
  }
  isTerminalHistoryMessagePaired(e, s) {
    return this.pairedTerminalHistoryIds.get(e)?.has(s) ?? !1;
  }
  recordMessageActionPayload(e, s, n) {
    if (!n) return;
    let a = this.messageActionPayloads.get(e);
    a || (a = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, a)), a.set(s, n);
  }
  getMessageActionPayload(e, s, n) {
    const a = n?.get(s.messageId);
    if (a) return a;
    const o = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (o) return o;
    const r = fn(s.turnTrace?.actionExecution?.pendingActions);
    if (r) return r;
    if (s.senderType === "bot")
      return fn(dn(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, n, a = !1) {
    if (!ut(n) || n.senderType !== "bot")
      return;
    const o = n.turnTrace?.startedAtMs ?? (Date.parse(n.createdAtIso) || 0), r = Et(n), d = n.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), u = a ? un(
      n.senderType,
      n.senderId,
      dn(n.content).displayText || n.content
    ) : void 0, h = s.filter((f) => {
      if (f.messageId === n.messageId || c?.has(f.messageId) || f.senderType !== "bot" || f.senderId !== n.senderId || jt(f) || ut(f) || !Po(f)) return !1;
      const k = f.turnTrace?.turnId;
      if (!!(k && !k.startsWith("side_") && !k.startsWith("msg_orca_history_"))) {
        if (k !== d) return !1;
      } else if (!Os(r, Et(f)) || a && u && un(
        f.senderType,
        f.senderId,
        dn(f.content).displayText || f.content
      ) !== u)
        return !1;
      return (Date.parse(f.createdAtIso) || 0) >= o - Wt;
    });
    if (h.length !== 0)
      return h.find((f) => (Date.parse(f.createdAtIso) || 0) >= o) ?? h[0];
  }
  appendCollaborationMessages(e, s = [], n = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const a = e.map((f) => kt.parse(f)), o = this.getCollaborationRoom(s), r = this.getAuthoritativeProject().id, d = [];
    for (const f of a) {
      if (ut(f) && f.turnTrace?.state === "working") {
        const k = this.findMatchingTerminalHistoryForOptimistic(
          r,
          [...o.messages, ...d],
          f
        );
        if (k) {
          this.markTerminalHistoryPaired(r, k.messageId), this.recordConvergedLinks(r, [{
            fromId: f.messageId,
            fromTurnId: f.turnTrace?.turnId,
            toId: k.messageId,
            toTurnId: k.turnTrace?.turnId,
            fromBatchKey: pt(f),
            toBatchKey: pt(k)
          }]);
          continue;
        }
      }
      d.push(f);
    }
    if (d.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), this.getCollaborationRoom(s);
    const c = {
      ...o,
      messages: [...o.messages, ...d]
    }, u = this.allocateNextRevision(), h = (/* @__PURE__ */ new Date()).toISOString();
    return n ? this.history.execute({
      label: "追加协作消息",
      apply: (f) => ({
        ...f,
        revision: u,
        updatedAt: h,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((f) => {
      if (f.id !== r) return f;
      const k = f.collaborationRoom ?? Ct(s, [], f.defaultResponderBotId);
      return {
        ...f,
        updatedAt: h,
        revision: u,
        collaborationRoom: { ...k, messages: [...k.messages, ...d] }
      };
    }), this.publishedRevision = u, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const s = (n) => n.map(({ botId: a, state: o, activeSummary: r, activeChatId: d, activeChatIds: c, activeSessionCount: u, lastActivityAtIso: h }) => ({
      botId: a,
      state: o,
      activeSummary: r,
      activeChatId: d,
      activeChatIds: c,
      activeSessionCount: u,
      hasActivityIso: !!h
    }));
    JSON.stringify(s(this.teamLiveStatus)) !== JSON.stringify(s(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  recordInterruptedSignature(e, s) {
    let n = this.interruptedSignaturesByProject.get(e);
    n || (n = /* @__PURE__ */ new Map(), this.interruptedSignaturesByProject.set(e, n)), n.set(s.messageId, To(s));
  }
  getConfirmedLiveChatIds(e) {
    if (e !== void 0)
      return new Set(Array.from(e, (n) => tt(n)).filter(Boolean));
    const s = new Set(this.lastActiveWorkingChatIds);
    for (const n of this.teamLiveStatus)
      if (n.state === "working" || n.state === "waiting" || n.state === "blocked") {
        const a = tt(n.activeChatId);
        a && s.add(a);
        for (const o of n.activeChatIds ?? []) {
          const r = tt(o);
          r && s.add(r);
        }
      }
    return s;
  }
  findConvergedCollaborationMessage(e, s) {
    const n = this.getAuthoritativeProject().collaborationRoom;
    if (!n) return;
    const a = n.messages.find((c) => c.messageId === e);
    if (a) return a;
    const o = this.getAuthoritativeProject().id, r = this.convergedMessageTargets.get(o);
    if (!r) return;
    let d = r.get(e) ?? (s ? r.get(`turn:${s}`) : void 0);
    for (let c = 0; c < 4 && d; c += 1) {
      const u = n.messages.find((h) => h.messageId === d);
      if (u) return u;
      d = r.get(d);
    }
  }
  recordConvergedLinks(e, s) {
    if (s.length === 0) return;
    let n = this.convergedMessageTargets.get(e);
    n || (n = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, n));
    let a = this.convergedBatchAliases.get(e);
    a || (a = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, a));
    const o = (r, d) => {
      if (!r || !d || r === d) return;
      let c = a.get(r);
      c || (c = /* @__PURE__ */ new Set(), a.set(r, c)), c.add(d);
      let u = a.get(d);
      u || (u = /* @__PURE__ */ new Set(), a.set(d, u)), u.add(r);
    };
    for (const r of s)
      n.set(r.fromId, r.toId), r.fromTurnId && !r.fromTurnId.startsWith("side_") && !r.fromTurnId.startsWith("msg_orca_history_") && n.set(`turn:${r.fromTurnId}`, r.toId), o(r.fromBatchKey, r.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...s) {
    const n = /* @__PURE__ */ new Set(), a = [];
    for (const r of s)
      r && !n.has(r) && (n.add(r), a.push(r));
    const o = this.convergedBatchAliases.get(e);
    for (; a.length > 0; ) {
      const r = a.shift(), d = o?.get(r);
      if (d)
        for (const c of d)
          n.has(c) || (n.add(c), a.push(c));
    }
    return [...n];
  }
  isConvergedBatchSettled(e, s, n) {
    if (s.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const a = n?.turnTrace?.actionExecution, o = a?.status, r = ht(a);
    if (o === "skipped" || o === "undone" || o === "applied" && !r)
      return !0;
    const d = e.collaborationRoom?.executedActionBatchKeys;
    return !!(d?.length && o !== "proposed" && !r && s.some((c) => d.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const n = this.getAuthoritativeProject(), a = this.getCollaborationRoom(), o = n.tracks.flatMap(
      (T) => T.clips.map((U) => U.mediaRef.uri)
    ), r = (T) => T.messageId.startsWith("msg_orca_history_") || !!T.turnTrace?.turnId?.startsWith("msg_orca_history_"), d = (T) => {
      if (this.pairedTerminalHistoryIds.get(n.id)?.has(T.messageId))
        return !0;
      if (T.senderType !== "bot" || !T.content.trim()) return !1;
      const U = T.turnTrace?.state;
      if (!(U === void 0 || U === "done" || U === "blocked" || U === "interrupted")) return !1;
      const q = Et(T), Y = Date.parse(T.createdAtIso) || 0, ne = T.turnTrace?.turnId, ue = !!(ne && !ne.startsWith("side_") && !ne.startsWith("msg_orca_history_"));
      return a.messages.some((ie) => {
        if (ie.senderType !== "bot" || ie.senderId !== T.senderId || !ut(ie)) return !1;
        const ce = Et(ie), Q = ie.turnTrace?.startedAtMs ?? (Date.parse(ie.createdAtIso) || 0);
        if (ie.turnTrace?.state === "working")
          return ue ? ne === ie.turnTrace?.turnId : Os(ce, q) && Q <= Y + Wt;
        if (ie.turnTrace?.state === "done") {
          const J = ie.turnTrace.completedAtMs ?? (Date.parse(ie.createdAtIso) || Q);
          return Os(ce, q) && Q <= Y + Wt && Y <= J + va;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
    for (const T of e) {
      T.turnTrace?.turnId && c.set(T.messageId, T.turnTrace.turnId);
      const U = T.senderType === "bot" ? "assistant" : T.senderType, z = U === "assistant" ? yo(U, T.content) : null, q = !!(T.readOnlySideChat || T.turnTrace?.turnId?.startsWith("side_")), Y = !r(T) || d(T), ne = !q && Y && z && z.actions.length === 0 && z.warnings.length === 0 ? vo(z.content, {
        permissionMode: n.permissionMode,
        existingUris: o
      }) : [], ue = T.turnTrace?.actionExecution?.pendingActions?.length ? T.turnTrace.actionExecution.pendingActions : z?.actions.length ? z.actions : ne, ie = fn(ue);
      ie && u.set(T.messageId, ie);
    }
    const h = e.flatMap(({ turnTrace: T, ...U }) => {
      const z = U.senderType === "bot" ? "assistant" : U.senderType, q = U.orcaChatId ?? T?.orcaChatId, Y = q ? { orcaChatId: q } : {}, ne = {
        ...q ? { orcaChatId: q } : {},
        ...T?.orcaChatTitle ? { orcaChatTitle: T.orcaChatTitle } : {},
        ...T?.orcaChatEnvironment ? { orcaChatEnvironment: T.orcaChatEnvironment } : {}
      };
      if (!!(U.readOnlySideChat || T?.turnId?.startsWith("side_"))) {
        const J = yo(z, U.content)?.content?.trim();
        if (!J) return [];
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
          ...ne
        } : void 0;
        return [kt.parse({
          ...U,
          ...Y,
          readOnlySideChat: !0,
          content: J,
          ...le ? { turnTrace: le } : {}
        })];
      }
      if (z === "assistant" && s?.proposeActions) {
        const Q = yo(z, U.content), J = T?.actionExecution?.pendingActions ?? Q?.actions ?? [], le = T?.actionExecution?.warnings ?? Q?.warnings ?? [], we = { ...U, turnTrace: T }, Xe = !r(we) || d(we), nt = Q && Xe && J.length === 0 && le.length === 0 ? vo(Q.content, {
          permissionMode: n.permissionMode,
          existingUris: o
        }) : [], ot = J.length > 0 ? J : nt;
        if (Q && (ot.length || le.length)) {
          const mt = {
            batchKey: ys(U.messageId, U.messageId),
            appliedCount: 0,
            skippedCount: le.length,
            proposalCount: ot.length,
            summaryZh: ot.length ? "待确认提案" : "未应用时间轴动作",
            status: ot.length ? "proposed" : "skipped",
            warnings: le,
            pendingActions: ot
          };
          return [kt.parse({
            ...U,
            ...Y,
            roomMessageId: Q.roomMessageId ?? U.roomMessageId,
            content: Q.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: T?.turnId ?? U.messageId,
              state: T?.state ?? "done",
              toolCalls: T?.toolCalls ?? [],
              ...ne,
              actionExecution: mt
            }
          })];
        }
      }
      const ie = ku(z, U.content);
      if (!ie) return [];
      const ce = !!(T && (q || T.state === "working"));
      return [kt.parse({
        ...U,
        ...Y,
        ...ie,
        ...ce ? { turnTrace: { ...T, ...ne } } : {}
      })];
    });
    if (h.length === 0) return;
    const f = this.getAuthoritativeProject(), k = f.id, _ = this.projectLoadEpoch, S = this.getCollaborationRoom(), v = (T) => {
      const U = this.getMessageActionPayload(k, T, u);
      return un(
        T.senderType,
        T.senderId,
        U ? JSON.stringify([T.content, U]) : T.content
      );
    }, x = ({ senderType: T, senderId: U, content: z }) => un(T, U, z), B = ({ senderType: T, senderId: U, roomMessageId: z }) => z && `${T}:${U}:${z.toLowerCase()}`, C = new Map(h.map((T) => [T.messageId, T])), w = new Map(S.messages.map((T) => [T.messageId, T])), E = S.messages.filter((T) => T.turnTrace?.state !== "working"), F = new Set(E.map(B)), L = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), K = (T, U, z) => {
      const q = T.get(U);
      q ? q.push(z) : T.set(U, [z]);
    };
    for (const T of E) {
      const U = v(T), z = x(T);
      if (K(L, U, T), K(l, z, T), !T.roomMessageId || T.readOnlySideChat) {
        const q = !!(T.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(k, T, u));
        q || K(te, U, T), (T.readOnlySideChat || !q) && K(O, z, T);
      }
    }
    const G = (T, U) => {
      if (U.senderType !== "bot" || !U.content.trim() || U.senderId !== T.senderId) return !1;
      const z = Et(T), q = Et(U), Y = T.turnTrace?.startedAtMs ?? (Date.parse(T.createdAtIso) || 0), ne = Date.parse(U.createdAtIso) || 0, ue = jt(U), ie = Po(U);
      if (ut(T)) {
        if (!ie || ue && (!z || q !== z)) return !1;
        const Q = U.messageId.startsWith("vg_bot_") ? U.messageId.slice(7) : void 0, J = U.turnTrace?.turnId ?? c.get(U.messageId) ?? Q;
        return J && !J.startsWith("side_") && !J.startsWith("msg_orca_history_") ? J === T.turnTrace?.turnId : Os(z, q) && Y <= ne + Wt;
      }
      if (ue) {
        if (!ie && U.turnTrace?.state !== "working") return !1;
        const Q = !!(U.turnTrace?.turnId && U.turnTrace.turnId === T.turnTrace?.turnId);
        return (z && q ? z === q : !z && !q || Q) && Y <= ne + Wt;
      }
      return ie ? (!!(z && q) && z === q || x(U) === x(T)) && Y <= ne + Wt : !1;
    }, me = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), Se = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Set(), Re = [], D = [];
    for (const T of h) {
      const U = w.get(T.messageId);
      if (U && U.turnTrace?.state !== "working") {
        re.add(T.messageId);
        continue;
      }
      const z = B(T);
      if (z && F.has(z)) {
        re.add(T.messageId);
        continue;
      }
      const q = Date.parse(T.createdAtIso) || 0, Y = v(T), ne = x(T), ue = this.getMessageActionPayload(k, T, u), ie = z ? [
        ...te.get(Y) ?? [],
        ...ue ? [] : O.get(ne) ?? []
      ] : [
        ...L.get(Y) ?? [],
        ...T.readOnlySideChat ? l.get(ne) ?? [] : []
      ];
      if (ie.length > 0) {
        const J = S.messages.find((le) => {
          if (le.senderType !== "bot" || le.turnTrace?.state !== "working" || C.has(le.messageId) || Ae.has(le.messageId) || !ut(le) && !jt(le) || !G(le, T)) return !1;
          const we = le.turnTrace.startedAtMs ?? (Date.parse(le.createdAtIso) || 0);
          return q < we ? !1 : ie.every((Xe) => {
            const nt = Xe.turnTrace?.completedAtMs ?? (Date.parse(Xe.createdAtIso) || 0);
            return nt < we && q > nt || this.isTerminalHistoryMessagePaired(k, Xe.messageId);
          });
        });
        if (!J) {
          re.add(T.messageId);
          continue;
        }
        Ae.add(J.messageId);
      }
      if (!Po(T) || jt(T)) continue;
      const ce = Et(T), Q = E.find((J) => {
        if (J.senderType !== "bot" || J.senderId !== T.senderId || jt(J) || J.turnTrace?.state !== "done" || !ut(J) || J.roomMessageId && T.roomMessageId && J.roomMessageId.toLowerCase() !== T.roomMessageId.toLowerCase() || this.getMessageActionPayload(k, J, u) !== ue) return !1;
        const we = Et(J), Xe = J.turnTrace.startedAtMs ?? (Date.parse(J.createdAtIso) || 0), nt = J.turnTrace.completedAtMs ?? (Date.parse(J.createdAtIso) || Xe);
        return x(J) !== ne || !Os(we, ce) || Xe > q + Wt || q > nt + va ? !1 : !S.messages.some((Ze) => {
          if (Ze.senderType !== "bot" || Ze.turnTrace?.state !== "working" || C.has(Ze.messageId) || !ut(Ze) && !jt(Ze)) return !1;
          const mt = Ze.turnTrace.startedAtMs ?? (Date.parse(Ze.createdAtIso) || 0);
          return mt > nt && q >= mt && G(Ze, T);
        });
      });
      if (Q) {
        Se.add(T.messageId), re.add(T.messageId), this.markTerminalHistoryPaired(k, T.messageId);
        const J = pt(Q), le = pt(T);
        D.push({
          fromId: T.messageId,
          fromTurnId: T.turnTrace?.turnId,
          toId: Q.messageId,
          toTurnId: Q.turnTrace?.turnId,
          fromBatchKey: le,
          toBatchKey: J
        }), this.isConvergedBatchSettled(f, [J], Q) && Re.push(le);
      }
    }
    const j = /* @__PURE__ */ new Set();
    for (const T of S.messages) {
      if (T.senderType !== "bot" || T.turnTrace?.state !== "working" || C.has(T.messageId)) continue;
      const U = ut(T);
      if (!jt(T) && !U) continue;
      const z = T.turnTrace.startedAtMs ?? (Date.parse(T.createdAtIso) || 0), q = h.filter((ne) => {
        if (re.has(ne.messageId)) return !1;
        if (U) {
          const ue = ne.turnTrace?.turnId ?? c.get(ne.messageId);
          if (!!!(ue && !ue.startsWith("side_") && !ue.startsWith("msg_orca_history_")) && j.has(ne.messageId))
            return !1;
        }
        return G(T, ne);
      }), Y = q.find((ne) => (Date.parse(ne.createdAtIso) || 0) >= z) ?? q[0];
      Y && (me.add(T.messageId), ve.add(Y.messageId), this.markTerminalHistoryPaired(k, Y.messageId), U && j.add(Y.messageId), D.push({
        fromId: T.messageId,
        fromTurnId: T.turnTrace?.turnId,
        toId: Y.messageId,
        toTurnId: Y.turnTrace?.turnId,
        fromBatchKey: pt(T),
        toBatchKey: pt(Y)
      }));
    }
    this.recordConvergedLinks(k, D);
    const se = me.size > 0 ? S.messages.filter((T) => !me.has(T.messageId)) : S.messages, Ee = new Map(se.map((T) => [T.messageId, T])), je = new Set(se.map(({ messageId: T }) => T)), Be = new Set(se.map(B)), st = new Set(se.map(v)), ze = new Set(se.map(x)), Ve = new Set(
      se.flatMap((T) => {
        if (T.roomMessageId && !T.readOnlySideChat) return [];
        if (!!(T.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(k, T, u)) && !T.readOnlySideChat) return [];
        const z = [v(T)];
        return T.readOnlySideChat && z.push(x(T)), z;
      })
    ), _e = this.getConfirmedLiveChatIds(s?.activeWorkingChatIds), Nt = /* @__PURE__ */ new Map(), Is = h.filter((T) => {
      if (Se.has(T.messageId)) return !1;
      const U = Ee.get(T.messageId);
      if (U) {
        if (U.turnTrace?.state === "interrupted" && T.turnTrace?.state === "working") {
          const ie = tt(
            T.orcaChatId ?? T.turnTrace?.orcaChatId ?? U.orcaChatId ?? U.turnTrace?.orcaChatId
          ), ce = this.activePendingMessageIds.has(U.messageId) || !!(ie && _e.has(ie)), Q = To(T), J = To(U), le = this.interruptedSignaturesByProject.get(k)?.get(U.messageId);
          if (!ce && (Q === J || le !== void 0 && Q === le))
            return !1;
        }
        return Ih(U, T) || (this.interruptedSignaturesByProject.get(k)?.delete(U.messageId), Nt.set(T.messageId, T)), !1;
      }
      const z = B(T), q = v(T), Y = x(T), ne = !!this.getMessageActionPayload(k, T, u), ue = ve.has(T.messageId);
      return je.has(T.messageId) || z && Be.has(z) || !ue && (z ? Ve.has(q) || !ne && Ve.has(Y) : st.has(q) || T.readOnlySideChat && ze.has(Y)) ? !1 : (je.add(T.messageId), Be.add(z), st.add(q), ze.add(Y), (!z || T.readOnlySideChat) && (Ve.add(q), T.readOnlySideChat && Ve.add(Y)), !0);
    });
    for (const T of [...Is, ...Nt.values()])
      this.recordMessageActionPayload(
        k,
        T.messageId,
        this.getMessageActionPayload(k, T, u)
      );
    if (Is.length || Nt.size > 0 || me.size > 0 || Re.length > 0) {
      const T = this.allocateNextRevision(), U = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((z) => {
        if (z.id !== k) return z;
        const q = z.collaborationRoom ?? Ct(
          Ot(z.defaultResponderBotId),
          [],
          z.defaultResponderBotId
        ), Y = me.size > 0 ? q.messages.filter((ce) => !me.has(ce.messageId)) : q.messages, ue = [...Nt.size > 0 ? Y.map((ce) => Nt.get(ce.messageId) ?? ce) : Y, ...Is].map((ce) => ({
          message: ce,
          timestamp: Date.parse(ce.createdAtIso) || 0
        }));
        ue.sort((ce, Q) => ce.timestamp - Q.timestamp);
        const ie = Re.length > 0 ? [.../* @__PURE__ */ new Set([...q.executedActionBatchKeys ?? [], ...Re])] : q.executedActionBatchKeys;
        return {
          ...z,
          revision: T,
          updatedAt: U,
          collaborationRoom: {
            ...q,
            ...ie ? { executedActionBatchKeys: ie } : {},
            messages: ue.map(({ message: ce }) => ce)
          }
        };
      }), Re.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = T, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const Fs = () => this.isCurrentProject(k, _) && (s.isCurrent?.() ?? !0);
    for (const { messageId: T, turnTrace: U, readOnlySideChat: z } of h) {
      if (!Fs()) break;
      if (z || U?.turnId?.startsWith("side_") || !ht(U?.actionExecution)) continue;
      const Y = this.getCollaborationRoom().messages.find((we) => we.messageId === T);
      if (!Y) continue;
      const ne = Y.turnTrace?.actionExecution;
      if (!ht(ne) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(k, ne?.batchKey ?? "", pt(Y)),
        Y
      )) continue;
      const ue = !!ne?.pendingActions?.some(({ type: we }) => we === "import_local_media"), ie = T.startsWith("msg_orca_history_") || !!U?.turnId?.startsWith("msg_orca_history_"), ce = ve.has(T) || !!this.pairedTerminalHistoryIds.get(k)?.has(T), Q = ie && !ce;
      if (Q && !ue)
        continue;
      const J = Q ? ne.pendingActions.filter(({ type: we }) => we === "import_local_media") : ne.pendingActions, le = !Q && (ue ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Y,
        ne,
        J,
        le ? s.importMedia : void 0,
        s.prepareMedia,
        !le,
        Fs
      );
    }
  }
  async receiveChatActionReply(e, s, n) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const a = this.getAuthoritativeProject();
    let o = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !o && ut(e) && !a.collaborationRoom?.messages.some((L) => L.messageId === e.messageId) && (o = this.findMatchingTerminalHistoryForOptimistic(
      a.id,
      a.collaborationRoom?.messages ?? [],
      e,
      !0
    ), o && this.markTerminalHistoryPaired(a.id, o.messageId));
    const r = !!(o && o.messageId !== e.messageId), d = ys(e.turnTrace.turnId, e.messageId), c = o ? pt(o) : void 0;
    this.recordConvergedLinks(a.id, r && o ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: o.messageId,
      toTurnId: o.turnTrace?.turnId,
      fromBatchKey: d,
      toBatchKey: c
    }] : []);
    const u = this.collectConvergedBatchKeys(a.id, d, c);
    if (this.isConvergedBatchSettled(a, u, o)) return !0;
    const { displayText: h, actions: f, warnings: k } = dn(e.content), _ = f.length === 0 && k.length === 0 ? vo(h, {
      permissionMode: a.permissionMode,
      existingUris: a.tracks.flatMap((L) => L.clips.map((l) => l.mediaRef.uri))
    }) : f, S = fn(_);
    if (!_.length && !k.length)
      return r || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = r && c ? c : d, x = a.permissionMode === "plan_only", B = x ? _ : _.filter((L) => L.type === "propose_ai_generation"), C = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: k.length,
      proposalCount: B.length,
      summaryZh: B.length ? "待确认提案" : "未应用时间轴动作",
      status: B.length ? "proposed" : "skipped",
      warnings: k,
      pendingActions: B
    }, w = r && o ? o : e, E = w.turnTrace ?? e.turnTrace, F = {
      ...w,
      content: h || (r ? w.content : "已收到时间轴动作。"),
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
    return this.recordMessageActionPayload(a.id, F.messageId, S), r && this.recordMessageActionPayload(a.id, e.messageId, S), !x || n ? this.applyChatActions(F, C, _, s, n, x) : (this.commitChatActions(a, F, C), !0);
  }
  async adoptChatActions(e, s, n) {
    const a = this.history.current, o = a.collaborationRoom?.messages.find((d) => d.messageId === e), r = o?.turnTrace?.actionExecution;
    o && r?.pendingActions && ht(r) && !this.isConvergedBatchSettled(a, this.collectConvergedBatchKeys(a.id, r.batchKey), o) && await this.applyChatActions(o, r, r.pendingActions, s, n);
  }
  async applySinglePendingMedia(e, s, n, a, o, r, d) {
    const c = this.getAuthoritativeProject(), u = c.collaborationRoom?.messages.find((re) => re.messageId === e), h = u?.turnTrace?.actionExecution, f = h?.pendingMediaAuthorizations?.find((re) => re.requestId === s);
    if (!u || !h || !f) return { succeeded: !1 };
    const { filePath: k, targetTrack: _, startFrame: S, startSec: v, title: x, replaceTrack: B, parentDir: C } = f, w = {
      type: "import_local_media",
      filePath: k,
      targetTrack: _,
      startFrame: S,
      startSec: v,
      title: x,
      ...B !== void 0 ? { replaceTrack: B } : {}
    }, E = async (re, Ae) => {
      const Re = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Re.collaborationRoom?.messages.find((_e) => _e.messageId === e) ?? u, j = D.turnTrace?.actionExecution ?? h, se = Ae ? await fa([w], o, j.batchKey) : void 0;
      if (!d()) return { succeeded: !1 };
      const Ee = this.getAuthoritativeProject(), je = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? Ee.collaborationRoom?.messages.find((_e) => _e.messageId === e) ?? D, Be = je.turnTrace?.actionExecution ?? j;
      if (!Be.pendingMediaAuthorizations?.some((_e) => _e.requestId === s))
        return { succeeded: !1 };
      const st = se ? (Be.pendingMediaAuthorizations ?? []).filter((_e) => _e.requestId !== s).concat(se.pending) : Be.pendingMediaAuthorizations, ze = [...Be.pendingActions ?? [], ...se?.ready ?? []], Ve = ze.length + (st?.length ?? 0);
      return this.commitChatActions(Ee, je, {
        ...Be,
        pendingMediaAuthorizations: st,
        pendingActions: ze,
        proposalCount: Ve,
        status: Be.appliedCount > 0 ? "applied" : Ve ? "proposed" : "skipped",
        skippedCount: Be.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Be.warnings ?? [], re, ...se?.warnings ?? []])]
      }), { succeeded: !1 };
    }, F = oh(c, f);
    if (F) return await E(F);
    const L = await r({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!d()) return { succeeded: !1 };
    if (!L.ok) return await E(L.error, L.refresh);
    const l = this.getAuthoritativeProject(), te = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId) ?? l.collaborationRoom?.messages.find((re) => re.messageId === e) ?? u, O = te.turnTrace?.actionExecution ?? h;
    if (!O.pendingMediaAuthorizations?.some((re) => re.requestId === s))
      return { succeeded: !1 };
    const K = ko(l, [{ action: w, media: L.media }], s), G = St(K.project);
    if (!K.appliedCount || !G.valid)
      return await E(K.warnings[0] ?? G.issues[0]?.message ?? "无法插入目标轨道。");
    const me = (O.pendingMediaAuthorizations ?? []).filter((re) => re.requestId !== s), ve = (O.pendingActions?.length ?? 0) + me.length;
    let Se;
    return this.commitChatActions(K.project, te, {
      ...O,
      pendingMediaAuthorizations: me,
      proposalCount: ve,
      appliedCount: O.appliedCount + K.appliedCount,
      summaryZh: K.summaryZh,
      status: "applied"
    }, () => {
      const re = a({ requestId: s, authorizeDirectory: n });
      return re.ok ? !0 : (Se = re, !1);
    }), Se ? await E(Se.error, Se.refresh) : { succeeded: !0, parentDir: C };
  }
  async confirmChatMedia(e, s, n, a, o, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((S) => S.messageId === e), h = u?.turnTrace?.actionExecution, f = h?.pendingMediaAuthorizations?.find((S) => S.requestId === s);
    if (!a || !r || !u || !h || !f) return;
    const k = this.collectMessageBatchLockKeys(d.id, u, h.batchKey);
    if (!this.tryAcquireBatchLocks(k)) return;
    const _ = () => this.isCurrentChatSession(d.id, c);
    try {
      const S = await this.applySinglePendingMedia(e, s, n, a, o, r, _);
      if (!S.succeeded || !n || !S.parentDir || !_()) return;
      const x = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], B = (E) => {
        const F = E.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return F.length > 1 ? F.replace(/\/+$/, "") : F;
      }, C = B(S.parentDir), w = x.filter((E) => E.requestId !== s && B(E.parentDir) === C).map((E) => E.requestId);
      for (const E of w) {
        if (!_()) break;
        const F = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(F, E, !1, a, o, r, _);
      }
    } finally {
      this.releaseBatchLocks(k);
    }
  }
  async confirmAllChatMedia(e, s, n, a, o, r) {
    const d = this.getAuthoritativeProject(), c = this.projectChatEpoch, u = d.collaborationRoom?.messages.find((v) => v.messageId === e), h = u?.turnTrace?.actionExecution;
    if (!u || !h) return;
    const f = (h.pendingMediaAuthorizations?.length ?? 0) > 0, k = ht(h);
    if (!f && !k || f && (!n || !o)) return;
    const _ = this.collectMessageBatchLockKeys(d.id, u, h.batchKey);
    if (!this.tryAcquireBatchLocks(_)) return;
    const S = () => this.isCurrentChatSession(d.id, c);
    try {
      const v = (h.pendingMediaAuthorizations ?? []).map((C) => C.requestId);
      for (const C of v) {
        if (!S()) break;
        const w = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(w, C, s, n, a, o, S);
      }
      if (!S()) return;
      const x = this.findConvergedCollaborationMessage(e, u.turnTrace?.turnId), B = x?.turnTrace?.actionExecution;
      x && B && B.pendingActions && ht(B) && await this.applyChatActionsUnlocked(x, B, B.pendingActions, r, a, !1, S);
    } finally {
      this.releaseBatchLocks(_);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const s = this.history.current.collaborationRoom?.messages.find((n) => n.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return s !== void 0 && this.canUndoChatActions(s) && this.undo();
  }
  collectMessageBatchLockKeys(e, s, n) {
    const a = this.findConvergedCollaborationMessage(s.messageId, s.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      n,
      ys(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      a ? pt(a) : void 0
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
    const n = this.getAuthoritativeProject(), a = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), o = this.collectConvergedBatchKeys(
      n.id,
      s.batchKey,
      ys(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      a ? pt(a) : void 0
    );
    return this.isConvergedBatchSettled(n, o, a) ? { settled: !0 } : { settled: !1, current: n, canonical: a };
  }
  async applyChatActions(e, s, n, a, o, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.collectMessageBatchLockKeys(c.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(u)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, n, a, o, r, d);
    } finally {
      this.releaseBatchLocks(u);
    }
  }
  async applyChatActionsUnlocked(e, s, n, a, o, r = !1, d = () => !0) {
    const c = this.getAuthoritativeProject(), u = this.projectChatEpoch, { ready: h, pending: f, warnings: k } = await fa(n, o, s.batchKey);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: S, warnings: v } = r ? { edits: [], warnings: [] } : await sh(h, a);
    if (!d() || !this.isCurrentChatSession(c.id, u)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, s);
    if (x.settled) return !0;
    const { current: B, canonical: C } = x;
    if (!C && this.convergedMessageTargets.get(B.id)?.has(e.messageId))
      return !0;
    const w = !!(C && C.messageId !== e.messageId), E = C?.turnTrace?.actionExecution ?? s, F = C ? w ? {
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
    } : e, L = ko(B, S, E.batchKey), l = r ? h : h.filter((G) => G.type === "propose_ai_generation"), te = [...E.pendingMediaAuthorizations ?? [], ...f], O = l.length + te.length, K = E.appliedCount + L.appliedCount;
    return this.commitChatActions(L.project, F, {
      ...E,
      appliedCount: K,
      proposalCount: O,
      pendingActions: l,
      pendingMediaAuthorizations: te,
      skippedCount: E.skippedCount + k.length + v.length + L.skippedCount,
      warnings: [...E.warnings ?? [], ...k, ...v, ...L.warnings],
      summaryZh: L.appliedCount ? L.summaryZh : K ? E.summaryZh : O ? "待确认提案" : "未应用时间轴动作",
      status: K ? "applied" : O ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, n, a) {
    const o = this.getAuthoritativeProject();
    if (n.status === "applied") {
      const v = St(e);
      v.valid || (n = {
        ...n,
        appliedCount: 0,
        skippedCount: n.skippedCount + n.appliedCount,
        status: n.proposalCount ? "proposed" : "skipped",
        summaryZh: n.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...n.warnings ?? [], ...v.issues.map(({ code: x, message: B }) => `${x}: ${B}`)]
      }, e = o);
    }
    const r = this.getCollaborationRoom(), d = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), h = !ht(n) && !n.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      n.batchKey,
      ys(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [n.batchKey], f = (v, x) => {
      if (v.id !== e.id) return v;
      const B = v.collaborationRoom ?? { ...r, messages: [] }, C = { ...s, turnTrace: { ...s.turnTrace, actionExecution: x } };
      return {
        ...v,
        revision: d,
        updatedAt: c,
        collaborationRoom: {
          ...B,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...B.executedActionBatchKeys ?? [], ...h])],
          messages: B.messages.some((w) => w.messageId === s.messageId) ? B.messages.map((w) => w.messageId === s.messageId ? C : w) : [...B.messages, C]
        }
      };
    }, k = n.status === "applied" ? { ...n, status: "undone", summaryZh: "已撤销时间轴编辑" } : n, _ = f(o, k), S = hs.parse(f(e, n));
    if (!(a && !a())) {
      if (this.chatBatchReceipts.remember(S), this.history.patchSnapshots((v) => f(v, k)), n.status === "applied" && this.history.execute({ id: `chat:${n.batchKey}`, label: n.summaryZh, apply: () => S }, _), this.publishedRevision = d, this.selectedClipId = S.selectedClipId ?? null, this.playhead = { ...S.playhead }, n.status === "applied") {
        const v = ms(o, S);
        v && this.choreographer.startChoreography(
          v,
          this.resolveChoreographyActor(o, S, {
            botId: s.senderId !== "bot" ? s.senderId : s.routedToBotIds[0],
            displayName: s.senderName
          }),
          !1
        );
      }
      this.syncChoreographerLiveState(S), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, s, n) {
    const a = this.getAuthoritativeProject(), o = a.collaborationRoom?.messages.find((v) => v.messageId === e);
    if (!o?.turnTrace) return;
    const r = n?.preservePreviousMediaAuth !== !1, d = /* @__PURE__ */ new Map();
    if (r) {
      for (const v of o.turnTrace.intermediateMedia ?? [])
        v.authorized && v.playbackUrl && d.set(v.sourceUriOrPath, v);
      for (const v of o.turnTrace.activitySteps ?? [])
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
    }, u = n?.trace ? {
      ...n.trace,
      ...n.trace.intermediateMedia ? { intermediateMedia: n.trace.intermediateMedia.map(c) } : {},
      ...n.trace.activitySteps ? {
        activitySteps: n.trace.activitySteps.map(
          (v) => v.mediaItems?.length ? { ...v, mediaItems: v.mediaItems.map(c) } : v
        )
      } : {}
    } : void 0, h = {
      ...o,
      content: n?.content ?? o.content,
      turnTrace: {
        ...o.turnTrace,
        ...u,
        state: s,
        ...s === "interrupted" && n?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!n?.trace?.activitySteps && s === "interrupted" && o.turnTrace.activitySteps?.length ? {
          activitySteps: o.turnTrace.activitySteps.map(
            (v) => v.state === "running" ? { ...v, state: "interrupted" } : v
          )
        } : {},
        toolCalls: n?.toolCalls ?? o.turnTrace.toolCalls.map(
          (v) => s === "interrupted" && v.status === "running" ? { ...v, status: "interrupted" } : v
        )
      }
    };
    if (h.content === o.content && JSON.stringify(h.turnTrace) === JSON.stringify(o.turnTrace)) return;
    const f = kt.parse(h);
    s === "interrupted" && o.turnTrace?.state !== "interrupted" ? this.recordInterruptedSignature(a.id, o) : s === "working" && this.interruptedSignaturesByProject.get(a.id)?.delete(o.messageId);
    const k = this.allocateNextRevision(), _ = (/* @__PURE__ */ new Date()).toISOString(), S = (v) => {
      const x = v.collaborationRoom;
      return v.id !== a.id || !x?.messages.some((B) => B.messageId === e) ? v : {
        ...v,
        revision: k,
        updatedAt: _,
        collaborationRoom: { ...x, messages: x.messages.map((B) => B.messageId === e ? f : B) }
      };
    };
    n?.recordHistory === !1 ? this.history.patchSnapshots(S) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: S }), this.publishedRevision = k, this.syncChoreographerLiveState(), this.emit();
  }
  setActivePendingMessageIds(e) {
    this.hasActivePendingTracker = !0, this.activePendingMessageIds = new Set(e);
  }
  ingestLiveMcpEventToChatAndCursors(e, s) {
    const a = this.getAuthoritativeProject().collaborationRoom, o = e.botId?.trim() || a?.defaultResponderBotId || "director-bot";
    if ((e.phase === "start" || e.phase === "progress" || e.phase === "complete") && this.ingestLiveBotToolEvent({
      botId: o,
      displayName: e.displayName,
      toolName: e.toolName,
      status: e.phase === "complete" ? "completed" : "running",
      argsPreview: e.argsHint,
      label: e.summary,
      timestampMs: Date.parse(e.timestampIso) || Date.now()
    }), !a) return;
    const r = a.messages, d = (e.turnTag ? [...r].reverse().find((h) => h.turnTrace?.turnId === e.turnTag) : void 0) ?? [...r].reverse().find(
      (h) => h.senderType === "bot" && h.turnTrace?.state === "working" && (!e.botId || h.senderId === e.botId)
    );
    if (!d?.turnTrace) return;
    const c = [...d.turnTrace.activitySteps ?? []], u = [...d.turnTrace.intermediateMedia ?? []];
    if (s) {
      const h = u.findIndex((f) => f.sourceUriOrPath === s.sourceUriOrPath);
      if (h >= 0 ? u[h] = { ...u[h], ...s } : u.push(s), e.phase === "media") {
        const f = `mcp_media_${e.eventId}`;
        c.some((k) => k.stepId === f) || c.push({
          stepId: f,
          kind: "media",
          label: s.caption || s.displayName,
          state: "info",
          mediaItems: [s],
          timestampIso: e.timestampIso
        });
      }
    }
    if (e.phase === "start" || e.phase === "progress" || e.phase === "complete") {
      const h = c.map((k) => k.kind === "tool" && k.toolName === e.toolName && k.state === "running").lastIndexOf(!0), f = {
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
        ...f,
        argsPreview: f.argsPreview ?? c[h].argsPreview
      } : c.some((k) => k.stepId === f.stepId) || c.push(f);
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
    const o = a.turnTrace.intermediateMedia ?? [], r = o.some((c) => c.sourceUriOrPath === s.sourceUriOrPath) ? o.map(
      (c) => c.sourceUriOrPath === s.sourceUriOrPath ? Mo(c, s) : c
    ) : [...o, Mo(null, s)], d = a.turnTrace.activitySteps?.map(
      (c) => c.mediaItems?.length ? {
        ...c,
        mediaItems: c.mediaItems.map(
          (u) => u.sourceUriOrPath === s.sourceUriOrPath ? Mo(u, s) : u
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
  resolveNativeNeedMeInProject(e, s, n) {
    const a = this.getAuthoritativeProject(), o = {
      ...e,
      status: "resolved",
      selectedSummary: s,
      resolvedAtIso: n
    }, r = e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`, d = {
      stepId: `needme_${r}`,
      kind: "need_me",
      label: `已确认：${s}`,
      state: "completed",
      needMeSnapshot: o,
      timestampIso: n
    }, c = a.collaborationRoom?.messages ?? [], u = [...c].reverse().find(
      (v) => v.turnTrace?.needMeSnapshots?.some(
        (x) => (x.snapshotId ?? `${x.source}:${x.itemId ?? x.gateId ?? x.approvalId ?? x.sessionId ?? x.question}`) === r
      )
    ) ?? (e.botId ? [...c].reverse().find((v) => v.senderType === "bot" && v.senderId === e.botId) : void 0) ?? [...c].reverse().find((v) => v.senderType === "bot");
    if (!u) {
      const v = r.replace(/[^0-9A-Za-z_-]/g, "_").slice(0, 48), x = kt.parse({
        messageId: `msg_needme_${yn(`${r}:${n}`).slice(0, 12)}_${v}`,
        senderType: "system",
        senderId: e.botId ?? "orca-orchestration",
        senderName: e.botName ?? (e.botId || "Orca 协作审批"),
        content: `已确认「${e.title || e.question}」：${s}`,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: "desktop-standalone",
        createdAtIso: n,
        turnTrace: {
          turnId: `needme_${v}`,
          state: "done",
          toolCalls: [],
          activitySteps: [d],
          needMeSnapshots: [o],
          completedAtMs: Date.parse(n) || Date.now()
        }
      }), B = this.allocateNextRevision(), C = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((w) => {
        if (w.id !== a.id) return w;
        const E = w.collaborationRoom ?? Ct(
          Ot(w.defaultResponderBotId),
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
    const h = u.turnTrace ?? {
      turnId: u.messageId,
      state: "done"
    }, f = [...h.needMeSnapshots ?? []], k = f.findIndex(
      (v) => (v.snapshotId ?? `${v.source}:${v.itemId ?? v.gateId ?? v.approvalId ?? v.sessionId ?? v.question}`) === r
    );
    k >= 0 ? f[k] = o : f.push(o);
    const _ = [...h.activitySteps ?? []], S = _.findIndex((v) => v.stepId === d.stepId);
    S >= 0 ? _[S] = d : _.push(d), this.updateCollaborationMessageTurnState(
      u.messageId,
      h.state,
      {
        recordHistory: !1,
        trace: {
          activitySteps: _,
          needMeSnapshots: f
        }
      }
    );
  }
  sanitizeProjectForSave(e, s = Date.now()) {
    if (!e.collaborationRoom) return e;
    const n = this.hasActivePendingTracker ? 6e4 : 15 * 6e4, a = new Set(
      this.teamLiveStatus.filter((u) => u.state === "idle" && (u.activeSessionCount ?? 0) === 0).map((u) => u.botId)
    ), o = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...a.size > 0 ? { idleBotIds: a } : {},
      nowMs: s,
      staleThresholdMs: n
    }), r = o ?? e.collaborationRoom.messages, c = Ch(r) ?? o;
    return c ? {
      ...e,
      collaborationRoom: {
        ...e.collaborationRoom,
        messages: [...c]
      }
    } : e;
  }
  buildReconciledWorkingMessages(e, s) {
    const n = e.collaborationRoom;
    if (!n?.messages.length) return null;
    const a = s.nowMs ?? Date.now(), o = s.staleThresholdMs ?? 15 * 6e4, r = s.activeWorkingChatIds ? new Set(
      Array.from(s.activeWorkingChatIds, (u) => tt(u)).filter(Boolean)
    ) : void 0;
    let d = !1;
    const c = n.messages.map((u) => {
      const h = u.turnTrace;
      if (!h || h.state !== "working" || s.activePendingMessageIds.has(u.messageId)) return u;
      const f = !!s.idleBotIds?.has(u.senderId), k = tt(h.orcaChatId ?? u.orcaChatId), _ = k ? !!r?.has(k) : !1, S = r !== void 0 && !_, v = !u.readOnlySideChat && h.startedAtMs === void 0, x = h.startedAtMs !== void 0 && a - h.startedAtMs > o;
      if (!f && !S && !v && !x)
        return u;
      d = !0;
      const B = (u.content.trim().length === 0 || u.content.startsWith("已发送给「") || u.content.startsWith("已接力发送给「")) && !h.activitySteps?.length && h.toolCalls.length === 0, C = B || x ? h.startedAtMs ?? a : a, w = h.startedAtMs !== void 0 ? Math.max(h.startedAtMs, C) : C, E = {
        ...h,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: w,
        ...h.activitySteps?.length ? {
          activitySteps: h.activitySteps.map(
            (F) => F.state === "running" ? { ...F, state: "interrupted" } : F
          )
        } : {},
        toolCalls: h.toolCalls.map(
          (F) => F.status === "running" ? { ...F, status: "interrupted" } : F
        )
      };
      return kt.parse({
        ...u,
        content: B ? "上次会话已结束，当前无运行中任务" : u.content,
        turnTrace: E
      });
    });
    return d ? c : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    e.activeWorkingChatIds !== void 0 && (this.lastActiveWorkingChatIds = new Set(
      Array.from(e.activeWorkingChatIds, (c) => tt(c)).filter(Boolean)
    ));
    const s = this.getAuthoritativeProject(), n = s.collaborationRoom;
    if (!n?.messages.length) return 0;
    const a = this.buildReconciledWorkingMessages(s, e);
    if (!a) return 0;
    for (let c = 0; c < n.messages.length; c += 1) {
      const u = n.messages[c], h = a[c];
      h && h !== u && h.turnTrace?.state === "interrupted" && this.recordInterruptedSignature(s.id, u);
    }
    const o = a.reduce(
      (c, u, h) => u !== n.messages[h] ? c + 1 : c,
      0
    ), r = this.allocateNextRevision(), d = (c) => c.id !== s.id || !c.collaborationRoom ? c : {
      ...c,
      revision: r,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: a
      }
    };
    return this.history.patchSnapshots(d), this.publishedRevision = r, this.syncChoreographerLiveState(), this.emit(), o;
  }
  dispatchCollaborationRoomTurn(e, s = []) {
    const n = s.length > 0 ? s : Ot(
      this.getAuthoritativeProject().defaultResponderBotId
    ), a = wo(e.content), o = vn(a), r = o ? Ct() : this.getCollaborationRoom(n), d = !o && r.roomMode === "local_builtin_studio", c = Su(r, n, {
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
    const u = (/* @__PURE__ */ new Date()).toISOString(), h = e.sourceCarrier ?? "desktop-standalone", f = `msg_u_${yn(`${r.messages.length}:${e.content}:${u}`).slice(0, 10)}`, k = kt.parse({
      messageId: f,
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
    if (!o) {
      const O = d ? Cu : "消息未发送，请通过 Orca 对话连接发送。", K = {
        messageId: `${f}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: O,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: h,
        createdAtIso: u
      };
      return this.appendCollaborationMessages([k, K], n), {
        ok: !0,
        statusCode: 200,
        userMessage: k,
        replyMessage: K,
        routedToBotIds: k.routedToBotIds,
        summaryZh: O
      };
    }
    const _ = c.routedToBotIds[0], v = n.find((O) => O.botId === _)?.displayName ?? "分镜导演", x = Date.now();
    let B, C = "", w = "ovs.timeline.inspect", E = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const O = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", E = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}`, C = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${O.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const O = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), K = c.slashCommand === "/grade" ? O || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? O || "副歌重拍再卡紧一点" : O || "优化当前片段节奏与画面表现", G = this.dispatchNaturalLanguageInstruction(K);
      B = G.patch?.patchId, w = G.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", E = G.summaryZh, C = G.summaryZh;
    }
    const F = Math.max(4, Date.now() - x), L = `msg_b_${yn(`${f}:${_}:${u}`).slice(0, 10)}`, l = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, te = kt.parse({
      messageId: L,
      senderType: "bot",
      senderId: _,
      senderName: v,
      content: c.isOfflineBuiltin ? `本地预览：${C}` : C,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: h,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${L}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${l > 0 ? `，读取 ${l} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${l > 0 ? `，已关联 ${l} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${L}`,
            toolName: w,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: l,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: F,
            status: "succeeded",
            outputSummary: E
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([k, te], n), {
      ok: !0,
      statusCode: 200,
      userMessage: k,
      replyMessage: te,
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
    return Nu(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return $u(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, s = e.id, n = this.allocateNextRevision(), a = this.history.nextUndoId?.startsWith("chat:"), o = this.history.undo();
    return o ? (this.publishedRevision = n, a || o.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = o.selectedClipId ?? null, this.playhead = { ...o.playhead }) : this.syncSelectionAfterHistoryRestore(o), this.lastTimelineError = null, o.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(o)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, s = e.id, n = this.allocateNextRevision(), a = this.history.nextRedoId?.startsWith("chat:"), o = this.history.redo();
    return o ? (this.publishedRevision = n, a || o.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = o.selectedClipId ?? null, this.playhead = { ...o.playhead }) : this.syncSelectionAfterHistoryRestore(o), this.lastTimelineError = null, o.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(o)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function Ro(m, e) {
  let s = !0, n = !1, a;
  const o = async () => {
    if (!(!s || n || document.hidden)) {
      window.clearTimeout(a), n = !0;
      try {
        await m(() => s);
      } catch {
      } finally {
        n = !1, s && (a = window.setTimeout(o, e));
      }
    }
  };
  return o(), window.addEventListener("focus", o), document.addEventListener("visibilitychange", o), () => {
    s = !1, window.clearTimeout(a), window.removeEventListener("focus", o), document.removeEventListener("visibilitychange", o);
  };
}
async function ka(m, e, s, n) {
  const a = e?.turnTrace?.actionExecution;
  e && a && ht(a) && m.getSnapshot().project.permissionMode !== "plan_only" && (await n?.(), await m.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function Th(m, e, s, n) {
  const a = Math.max(1, s), o = Math.max(1, Math.floor(n)), r = Math.max(0, Math.floor(m)) % o, d = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * a));
  return (r + d) % o;
}
function xo(m, e) {
  if (m === e) return !0;
  if (!m || !e || m.length !== e.length) return !1;
  for (let s = 0; s < m.length; s += 1)
    if (m[s] !== e[s]) return !1;
  return !0;
}
function Mh(m, e) {
  return m === e ? !0 : m.id === e.id && m.filePath === e.filePath && m.uri === e.uri && m.name === e.name && m.mediaKind === e.mediaKind && m.mimeType === e.mimeType && m.category === e.category && m.isRenderOutput === e.isRenderOutput && m.isReferenceAsset === e.isReferenceAsset && m.canReveal === e.canReveal && m.assetReferenceId === e.assetReferenceId && m.assetReferenceKind === e.assetReferenceKind && m.sourceTag === e.sourceTag && m.playbackUrl === e.playbackUrl && m.sizeBytes === e.sizeBytes && m.modifiedAtMs === e.modifiedAtMs && m.durationSec === e.durationSec && m.width === e.width && m.height === e.height && xo(m.brandHexColors, e.brandHexColors) && xo(m.usedInTimelineIds, e.usedInTimelineIds) && xo(m.usedInTimelineNames, e.usedInTimelineNames);
}
function Rh(m, e) {
  if (m === e || m.length === 0 && e.length === 0) return m;
  if (m.length === 0) return e;
  const s = /* @__PURE__ */ new Map();
  for (let o = 0; o < m.length; o += 1) {
    const r = m[o];
    s.set(r.id, r);
  }
  let n = m.length === e.length;
  const a = new Array(e.length);
  for (let o = 0; o < e.length; o += 1) {
    const r = e[o], d = s.get(r.id);
    d && Mh(d, r) ? (a[o] = d, n && m[o] !== d && (n = !1)) : (a[o] = r, n = !1);
  }
  return n ? m : a;
}
const Fe = [];
function X(m) {
  const e = b.useRef(m);
  return e.current = m, b.useCallback((...s) => e.current(...s), []);
}
async function xh(m) {
  const {
    action: e,
    options: s,
    store: n,
    hostAdapter: a,
    boundProjectPath: o,
    bindProject: r,
    onPausePlayback: d
  } = m;
  let c = o ?? n.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (a?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && a?.bindAndWatchProjectFile && (c = await r(), !c))
    return {
      ok: !1,
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行云端版本同步。"
    };
  if (!a?.runGitHubAction)
    return n.setGitHubBinding({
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
    const u = s?.repoFullName?.trim(), h = await a.runGitHubAction({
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
    if (h.ok && h.mergedProject && (d?.(), n.applyExternalProjectDocument(h.mergedProject)), n.setGitHubBinding(h.binding), h.ok) {
      const f = [];
      h.repoUrl && f.push(h.repoUrl), h.commitSha && f.push(`版本 ${h.commitSha.slice(0, 8)}`), h.prUrl && f.push(`PR ${h.prUrl}`);
      const k = h.smartMergeSummary || h.message;
      return {
        ok: !0,
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: k && /[\u4e00-\u9fff]/.test(k) ? f.length > 0 && !f.every((S) => k.includes(S)) ? `${k}（${f.join(" · ")}）` : k : f.length > 0 ? `云端版本同步成功（${f.join(" · ")}）` : "云端版本同步成功。",
        ...h.mergedProject ? { mergedProject: h.mergedProject } : {}
      };
    }
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: vs(h.message ?? "", h.errorCode)
    };
  } catch (u) {
    return {
      ok: !1,
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: vs(u)
    };
  }
}
const gn = 10 * 6e4, Bh = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Bo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Tu,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Sa({
  store: m,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: n = "zh-CN",
  initialExportModalOpen: a = !1,
  initialModelSettingsOpen: o = !1,
  initialProInspectorOpen: r = !1,
  initialOrcaPopoverOpen: d = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: u = !1,
  initialManageBotsDrawerOpen: h = !1,
  initialTeamWizardOpen: f = !1,
  initialTeamWizardTab: k = "import-group",
  initialProvisioningMode: _ = "safe_bridge_guided",
  initialExistingGroups: S,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: C,
  initialVirtualGroupRelayStatus: w = null,
  initialTheme: E = "dark",
  botClockNowMs: F
} = {}) {
  const L = b.useMemo(
    () => Pu(s),
    [s]
  ), l = b.useMemo(
    () => m ?? new Ph(),
    [m]
  ), te = b.useRef(null), [O, K] = b.useState(
    () => l.getSnapshot()
  ), [G, me] = b.useState(n), [ve, Se] = b.useState(E), [re, Ae] = b.useState(
    r
  ), [Re, D] = b.useState(0), j = Up(te, {
    leftHubActive: L.embedBotChat,
    rightDrawerOpen: re
  }), [se, Ee] = b.useState(
    d
  ), [je, Be] = b.useState(
    c
  ), [st, ze] = b.useState(!1), [Ve, _e] = b.useState(!1), [Nt, Is] = b.useState([]), [Fs, T] = b.useState(!1), [U, z] = b.useState(null), [q, Y] = b.useState(!1), [ne, ue] = b.useState(null), [ie, ce] = b.useState(!1), Q = b.useRef(0), J = b.useRef(0), [le, we] = b.useState(!0), [Xe, nt] = b.useState(!1), [ot, Ze] = b.useState(!1), [mt, Qt] = b.useState(
    v
  ), [kn, Sn] = b.useState(
    h
  ), [Va, He] = b.useState(null), [Za, We] = b.useState("info"), [Wa, Mt] = b.useState(null), [qa, ks] = b.useState(() => /* @__PURE__ */ new Set()), Cn = b.useRef(/* @__PURE__ */ new Set()), [Pn, Uo] = b.useState(
    f
  ), [Qa, Ja] = b.useState(k), [Rt, Tn] = b.useState(_), [Lo, Fo] = b.useState(() => S ?? []), [Xa, Ho] = b.useState(!1), [Ya, Jt] = b.useState(!1), [Mn, er] = b.useState(null), Ss = b.useRef(0), ft = b.useRef(/* @__PURE__ */ new Set()), [Ko, Hs] = b.useState(
    () => /* @__PURE__ */ new Set()
  ), Rn = e?.onProviderNeedsMeCard;
  b.useEffect(() => {
    if (!Rn) return;
    const t = Rn((i) => {
      l.upsertPendingNeedsMeCard(i);
    });
    return () => {
      t?.();
    };
  }, [Rn, l]);
  const xn = e?.onVaultBalanceUpdated;
  b.useEffect(() => {
    if (!xn) return;
    const t = xn((i) => {
      Xs((p) => {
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
  }, [xn]);
  const tr = b.useCallback(
    (t) => {
      l.upsertPendingNeedsMeCard(t);
    },
    [l]
  ), sr = b.useCallback(
    (t) => {
      l.removePendingNeedsMeCard(t);
    },
    [l]
  ), Ks = (t) => {
    Ss.current++, er(t);
  }, [nr, it] = b.useState(null), [or, gt] = b.useState("info"), [ir, Bn] = b.useState(!1), [ar, _n] = b.useState(!1), [rr, at] = b.useState(null), [Go, wn] = b.useState(() => l.getSnapshot().project.linkedGroupLabel ?? null), [zo, Vo] = b.useState(), Xt = b.useRef(), [cr, lr] = b.useState(
    null
  );
  b.useEffect(() => {
    let t = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((i) => {
        !t && i && typeof i.healthy == "boolean" && lr(i);
      }).catch(() => {
      }), () => {
        t = !0;
      };
  }, [e]);
  const [dr, ur] = b.useState(null), [An, Zo] = b.useState({}), [pr, hr] = b.useState([]), [Me, mr] = b.useState("local"), [En, jn] = b.useState([]), [fr, Wo] = b.useState(!1), [On, Gs] = b.useState([]), [gr, qo] = b.useState(!1), [yt, Nn] = b.useState(null), [$t, Yt] = b.useState(null), [Cs, es] = b.useState(null), [yr, ts] = b.useState(!1), [vr, Ps] = b.useState([]), [Qo, $n] = b.useState({}), [br, Jo] = b.useState(null), [Ir, zs] = b.useState({}), [kr, Xo] = b.useState(!1), [Vs, Sr] = b.useState(!1), [Cr, Dn] = b.useState(!1), [Pr, Yo] = b.useState("soul"), [Tr, ei] = b.useState(null), [Un, Zs] = b.useState(w), rt = b.useRef(0), ti = b.useRef(null), Ce = b.useRef(/* @__PURE__ */ new Map()), Ws = b.useRef(() => {
  });
  b.useEffect(() => {
    const t = ti.current;
    t !== null && (t.projectId !== O.project.id || t.epoch !== O.projectChatEpoch || t.store !== l) && (rt.current += 1, Zs(null)), ti.current = {
      projectId: O.project.id,
      epoch: O.projectChatEpoch,
      store: l
    };
    const i = Ce.current;
    return () => {
      i.clear(), Ce.current = /* @__PURE__ */ new Map(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [O.project.id, O.projectChatEpoch, l]);
  const [Mr, Rr] = b.useState([]), [ke, qs] = b.useState(
    () => B && B.length > 0 ? B : Ot(
      l.getSnapshot().project.defaultResponderBotId
    )
  ), [xr, si] = b.useState(
    void 0
  ), [Ln, Fn] = b.useState(
    a
  ), [Br, ni] = b.useState(!1), [_r, oi] = b.useState(!1), [wr, ii] = b.useState(!1), [ai, Ar] = b.useState(!1), [ri, Er] = b.useState(null), [Hn, ci] = b.useState(!1), [jr, Kn] = b.useState(null), [Gn, li] = b.useState(!1), [zn, di] = b.useState(!1), [ss, Qs] = b.useState(
    o
  ), [Or, Nr] = b.useState(null), [$r, ui] = b.useState("otio"), [Dt, Dr] = b.useState(!1), [ct, Ye] = b.useState(
    u
  ), [Ur, Lr] = b.useState(50), [Ut, vt] = b.useState(null), [Ts, Lt] = b.useState(null), [Js, Oe] = b.useState(!1), [Vn, pi] = b.useState(!1), [Fr, Xs] = b.useState([]), [hi, mi] = b.useState(!1), [Zn, Wn] = b.useState(!1), [Ms, Ys] = b.useState(() => ({
    scopeKey: "",
    items: Fe,
    truncated: !1,
    loading: !1,
    error: null
  })), qn = b.useRef(0), xt = b.useRef(null), [V, Bt] = b.useState(
    () => l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), be = b.useRef(V);
  be.current = V;
  const Pe = `${O.project.id}\0${V ?? ""}`, Ie = b.useRef(Pe);
  Ie.current = Pe;
  const [fi, lt] = b.useState(() => ({ scopeKey: Pe, urls: {} })), Rs = fi.scopeKey === Pe ? fi.urls : {}, ye = b.useRef(Rs);
  ye.current = Rs;
  const [gi, Qn] = b.useState(() => ({ scopeKey: Pe, statuses: {} })), Hr = gi.scopeKey === Pe ? gi.statuses : {}, en = b.useCallback((t) => {
    if (t.length === 0) return;
    const i = Ie.current;
    ye.current = { ...ye.current, ...Object.fromEntries(t) }, lt((p) => {
      const y = p.scopeKey === i ? p.urls : {};
      return {
        scopeKey: i,
        urls: { ...y, ...Object.fromEntries(t) }
      };
    });
  }, []), Kr = b.useCallback(
    async (t, i) => {
      const p = Ie.current, y = ye.current[t];
      y && fs.evictByUrl(y);
      const g = (I) => {
        if (Ie.current !== p) return;
        const P = ye.current[t];
        if (I) {
          if (P && P !== I && fs.evictByUrl(P), P === I) return;
          ye.current = { ...ye.current, [t]: I }, lt((M) => {
            if (Ie.current !== p) return M;
            const N = M.scopeKey === p ? M.urls : {};
            return N[t] === I ? M : { scopeKey: p, urls: { ...N, [t]: I } };
          });
          return;
        }
        if (P && fs.evictByUrl(P), !(t in ye.current)) return;
        const R = { ...ye.current };
        delete R[t], ye.current = R, lt((M) => {
          if (Ie.current !== p) return M;
          const N = M.scopeKey === p ? M.urls : {};
          if (!(t in N)) return M;
          const H = { ...N };
          return delete H[t], { scopeKey: p, urls: H };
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
  ), [yi, qe] = b.useState(), ns = b.useRef(!1), tn = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set(), i = [
      ...O.project.tracks,
      ...(O.project.timelines ?? []).flatMap((p) => p.tracks)
    ];
    for (const p of i)
      for (const y of p.clips)
        for (const g of [y.mediaRef, ...y.takes.map((I) => I.mediaRef)])
          g.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(g.uri) && t.add(g.uri);
    return t;
  }, [O.project.tracks, O.project.timelines]), Jn = b.useMemo(
    () => [...tn].sort().join("\0"),
    [tn]
  ), sn = b.useRef(tn);
  sn.current = tn, b.useEffect(() => {
    ye.current = {}, lt(
      (t) => t.scopeKey === Pe ? t : { scopeKey: Pe, urls: {} }
    ), Qn(
      (t) => t.scopeKey === Pe ? t : { scopeKey: Pe, statuses: {} }
    );
  }, [Pe]), b.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((t) => {
        if (t.projectScope && t.projectScope !== Ie.current || !sn.current.has(t.originalUri)) return;
        const i = Ie.current, p = ye.current[t.originalUri];
        p && p !== t.proxyUrl && fs.evictByUrl(p), ye.current = { ...ye.current, [t.originalUri]: t.proxyUrl }, lt((y) => {
          const g = y.scopeKey === i ? y.urls : {};
          return g[t.originalUri] === t.proxyUrl ? y : {
            scopeKey: i,
            urls: { ...g, [t.originalUri]: t.proxyUrl }
          };
        }), Qn((y) => {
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
        if (t.projectScope && t.projectScope !== Ie.current || !sn.current.has(t.originalUri)) return;
        const i = Ie.current;
        if (Qn((p) => {
          const y = p.scopeKey === i ? p.statuses : {};
          return y[t.originalUri] === t.status ? p : {
            scopeKey: i,
            statuses: { ...y, [t.originalUri]: t.status }
          };
        }), t.status === "ready" && t.proxyUrl) {
          const p = ye.current[t.originalUri];
          p && p !== t.proxyUrl && fs.evictByUrl(p), ye.current = { ...ye.current, [t.originalUri]: t.proxyUrl }, lt((y) => {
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
        if (t.projectScope && t.projectScope !== Ie.current || (ps.current(), !sn.current.has(t.originalUri))) return;
        const i = Ie.current, p = ye.current[t.originalUri];
        if (p && p !== t.playbackUrl && fs.evictByUrl(p), t.playbackUrl) {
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
            const P = { ...I };
            return delete P[t.originalUri], { scopeKey: i, urls: P };
          });
        }
      });
  }, [e]), b.useEffect(() => {
    if (!e || !Jn) return;
    const i = Jn.split("\0").filter(Boolean).filter((I) => !ye.current[I]);
    if (i.length === 0) return;
    let p = !0;
    const y = Pe, g = (I) => {
      !p || I.length === 0 || lt((P) => {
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
  }, [e, Jn, Pe]), b.useEffect(() => {
    if (ss) return;
    let t = !0;
    return e?.hasConfiguredFalKey?.().then((i) => {
      t && pi(i);
    }).catch(() => {
      t && pi(!1);
    }), () => {
      t = !1;
    };
  }, [e, ss]);
  const Xn = b.useCallback(
    async (t) => {
      if (!e?.fetchVaultProviderBalance) return;
      const i = await e.fetchVaultProviderBalance(t), p = i.lastBalance ?? i.balance;
      Xs((y) => {
        const g = y.find((P) => P.providerId === t), I = i.record ?? (g ? { ...g, lastBalance: p } : null);
        return I ? [...y.filter((P) => P.providerId !== t), I] : y;
      });
    },
    [e]
  ), [Gr, vi] = b.useState(!1), [zr, ee] = b.useState(null), [Vr, pe] = b.useState(null), [Ne, Ft] = b.useState(
    x
  ), [bi, _t] = b.useState(!1), [Zr, Wr] = b.useState(null), [Ii, Ht] = b.useState(null), [qr, os] = b.useState(!1), [Qr, $e] = b.useState(
    null
  );
  b.useEffect(() => (K(l.getSnapshot()), l.subscribe(() => {
    const t = l.getSnapshot();
    K(t);
    const i = t.project.orcaConnection?.boundProjectPath ?? null;
    i && (be.current = i, Bt((p) => p === i ? p : i)), Ie.current = `${t.project.id}\0${i ?? be.current ?? ""}`;
  })), [l]), b.useEffect(() => {
    if (!e) return;
    let t = !0;
    const i = e.subscribeProjectSync((g) => {
      l.mergeExternalProjectDocument(g);
    }), p = e.subscribeProjectFileChanges?.((g) => {
      g.filePath && Bt(g.filePath), g.project ? (g.liveSession ? l.applyLiveProjectDocument(g.project) : l.mergeExternalProjectDocument(g.project), Ht(`已同步外部更新：${g.filePath.split(/[/\\]/).pop()}`), ps.current()) : g.error && l.setOrcaConnection({
        liveSyncPhase: g.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: g.error
      }, !1);
    }), y = e.onThemeChange((g) => {
      Se(g);
    });
    return e.discoverStudioBots && !B ? (_t(!0), e.discoverStudioBots({ activeProjectPath: V }).then((g) => {
      if (!t) return;
      Xt.current = g.groupBindingSignature;
      const I = Array.isArray(g?.discoveredBots) ? g.discoveredBots : [];
      Ft(g), qs(I), si(g?.probeDurationMs), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!g?.runtimeReachable,
        connectedBotNames: I.filter(ta).map((P) => P.botId)
      }, !1), l.syncDiscoveredStudioBots(I);
    }).catch(() => {
      t && Ft(Bo);
    }).finally(() => {
      t && _t(!1);
    })) : e.probeOrcaHost && !x && (_t(!0), e.probeOrcaHost().then((g) => {
      t && (Ft(g), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: g.runtimeReachable
      }, !1));
    }).catch(() => {
      t && Ft(Bo);
    }).finally(() => {
      t && _t(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((g) => {
      t && (Wr(g), g.boundProjectPath && (be.current = g.boundProjectPath, Bt(g.boundProjectPath)));
    }).catch(() => {
    }), () => {
      t = !1, i(), p?.(), y();
    };
  }, [e, l, x]), b.useEffect(() => {
    if (!e) return;
    let t = !0;
    return e.listOrchestrationEnvironments && Ne?.runtimeReachable && e.listOrchestrationEnvironments().then((i) => {
      t && Array.isArray(i) && hr(i);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ne?.runtimeReachable ? (Wo(!0), e.listInstalledAgentEngines({ environmentId: Me }).then((i) => {
      !t || !Array.isArray(i) || (jn(i), i.length > 0 && Nn(
        (p) => p && i.some((y) => y.agentId === p) ? p : i.find((y) => y.isDefault)?.agentId ?? i[0].agentId
      ));
    }).catch(() => {
      t && jn([]);
    }).finally(() => {
      t && Wo(!1);
    })) : Ne?.runtimeReachable || (jn([]), Gs([])), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Me]), b.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ne?.runtimeReachable || !yt) {
      Gs([]);
      return;
    }
    let t = !0;
    return qo(!0), e.listAgentEngineModels({
      environmentId: Me,
      agentId: yt
    }).then((i) => {
      if (!t || !Array.isArray(i)) return;
      Gs(i);
      const p = i.find((y) => y.modelId === $t) ?? i.find((y) => y.isDefault) ?? i[0];
      p ? (Yt(p.modelId), es(
        (y) => y && p.efforts.includes(y) ? y : p.defaultEffort ?? p.efforts[0] ?? null
      )) : (Yt(null), es(null));
    }).catch(() => {
      t && Gs([]);
    }).finally(() => {
      t && qo(!1);
    }), () => {
      t = !1;
    };
  }, [e, Ne?.runtimeReachable, Me, yt]), b.useEffect(() => {
    if (typeof window > "u") return;
    const t = (i) => {
      const p = i.target, y = !!(p && (p.tagName === "INPUT" || p.tagName === "TEXTAREA" || p.tagName === "SELECT" || p.isContentEditable));
      if ((i.metaKey || i.ctrlKey) && i.shiftKey && i.key.toLowerCase() === "l") {
        const g = !!p?.closest?.('[data-testid="resource-library-drawer"]');
        if (!y || g) {
          i.preventDefault(), Wn((I) => !I);
          return;
        }
      }
      y || ((i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "o" ? (i.preventDefault(), zi()) : (i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "z" ? (i.preventDefault(), i.shiftKey ? l.redo() : l.undo()) : (i.metaKey || i.ctrlKey) && i.key.toLowerCase() === "y" && (i.preventDefault(), l.redo()));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, [l]), b.useEffect(() => {
    if (typeof window > "u" || j.expandedZone === "none") return;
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
      const P = te.current ? [te.current, document] : [document];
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
      P.key === "Escape" && (P.defaultPrevented || Ln || ss || kn || Pn || se || je || st || mt || Ve || Zn || p(P.target) || y(P.target) || typeof document < "u" && (p(document.activeElement) || y(document.activeElement)) || g() || (P.preventDefault(), j.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", I, !1), () => window.removeEventListener("keydown", I, !1);
  }, [
    j.expandedZone,
    j.restoreExpandedZone,
    Ln,
    ss,
    kn,
    Pn,
    se,
    je,
    st,
    mt,
    Ve,
    Zn
  ]);
  const ki = b.useRef(O.projectLoadEpoch);
  b.useEffect(() => {
    ki.current !== O.projectLoadEpoch && (ki.current = O.projectLoadEpoch, Oe(!1), qe(void 0));
  }, [O.projectLoadEpoch]), b.useEffect(() => {
    if (!Js) return;
    const t = Math.max(1, O.project.settings.fps), i = l.getSnapshot().project.playhead.value, p = () => typeof performance < "u" ? performance.now() : Date.now(), y = p();
    let g = i, I = 0, P = !1;
    const R = () => {
      if (P) return;
      const M = Math.max(1, Wp(l.getSnapshot().project, 15)), N = Th(i, p() - y, t, M);
      N !== g && (g = N, l.scrubPlayhead(de(N, t))), I = requestAnimationFrame(R);
    };
    return I = requestAnimationFrame(R), () => {
      P = !0, cancelAnimationFrame(I);
    };
  }, [Js, O.project.settings.fps, O.project.activeTimelineId, l]);
  const { project: A } = O, is = A.costLedger?.length ?? 0, nn = b.useRef({
    projectId: A.id,
    count: is
  });
  b.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let t = !0;
    return e.listVaultSecrets().then((i) => {
      t && Xs(
        (p) => i.records.map((y) => {
          const g = p.find((I) => I.providerId === y.providerId);
          return g?.lastBalance && g.maskedPreview === y.maskedPreview && (!y.lastBalance || Date.parse(g.lastBalance.checkedAtIso) > Date.parse(y.lastBalance.checkedAtIso)) ? { ...y, lastBalance: g.lastBalance } : y;
        })
      );
    }).catch(() => {
    }), () => {
      t = !1;
    };
  }, [e, ss]), b.useEffect(() => {
    const t = nn.current;
    if (t.projectId !== A.id) {
      nn.current = { projectId: A.id, count: is };
      return;
    }
    if (is <= t.count) {
      nn.current = { projectId: A.id, count: is };
      return;
    }
    const i = (A.costLedger ?? []).slice(t.count);
    nn.current = { projectId: A.id, count: is }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && i.some(
      (p) => p.providerId === "fal" && (p.actualCostUsd ?? 0) > 0
    ) && Xn("fal").catch(() => {
    });
  }, [
    A.id,
    A.costLedger,
    is,
    e,
    Xn
  ]);
  const bt = Ds(A), Yn = bt?.id === yi?.clipId ? bt?.takes.find((t) => t.id === yi?.takeId) : void 0, Jr = bt && Yn ? { ...bt, mediaRef: Yn.mediaRef } : bt, Si = A.nodeGraphs.find((t) => t.id === bt?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, xs = A.pendingBotPatches ?? Fe, eo = async (t) => {
    if (!(hi || !e?.importMediaFiles)) {
      mi(!0);
      try {
        const i = await e.importMediaFiles(t);
        if (!i.length || l.getSnapshot().project.id !== A.id) return;
        if (l.importMediaFiles(i)) {
          en(i.map((y) => [y.filePath, y.playbackUrl]));
          const p = Ds(l.getSnapshot().project);
          p && l.scrubPlayhead(p.timelineStart), ee(`已导入 ${i.length} 个素材。`);
        }
      } catch (i) {
        pe(i instanceof Error ? i.message : "无法导入素材。");
      } finally {
        mi(!1);
      }
    }
  }, Ci = (t, i) => {
    const p = t.takeCandidates ?? [];
    l.addFalTakeCandidates(p, i), en(
      p.flatMap((y) => {
        const g = t.playbackUrls?.[y.id];
        return g ? [[y.mediaRef.uri, g]] : [];
      })
    );
  }, Xr = async (t) => {
    if (!Vn || !e?.falRunQueue || ns.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    ns.current = !0;
    try {
      const i = await e.falRunQueue(t);
      return i.ok && l.getSnapshot().project.id === t.projectId && (i.ledgerEntry && l.recordExternalGenerationCost(i.ledgerEntry), Ci(i, t.durationSec ?? 5)), i;
    } finally {
      ns.current = !1;
    }
  }, Yr = async () => {
    if (ns.current) return;
    const i = l.getSnapshot().activeExecutionPlan?.steps.some((P) => P.enabledByUser && !P.cacheHit && P.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Vn || !i) {
      const P = await l.executeActivePlanDemo();
      P && ee(`离线演示 · ${P.messageZh}`);
      return;
    }
    const p = A.modelPoolConfig ?? _o, y = Au(p.customFalEndpoints).filter((P) => P.modality === "video" && p.enabledModelIds.includes(P.modelId));
    ns.current = !0;
    const g = [];
    let I = "";
    try {
      ee("正在生成真实候选镜头…");
      const P = await l.executeActivePlanWithFal(async (R, M) => {
        const N = y.find((Z) => Z.modelId === R.providerId) ?? y.find((Z) => Z.category === "text-to-video");
        if (!N)
          return I = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: I } };
        const H = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), $ = M?.params, W = await e.falRunQueue({
          projectId: A.id,
          clipId: R.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || R.labelZh,
          endpointIds: [N.modelId],
          durationSec: H,
          resolution: "480p",
          confirmedMaxCostUsd: R.estimatedCostUsd,
          startImageUrl: typeof $?.startImageUrl == "string" ? $.startImageUrl : void 0,
          videoUrl: typeof $?.videoUrl == "string" ? $.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return W.ok ? g.push({ result: W, durationSec: H }) : I = W.messageZh, {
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
      for (const R of g) Ci(R.result, R.durationSec);
      ee(I || P?.messageZh || "生成任务未完成。");
    } catch (P) {
      pe(P instanceof Error ? P.message : "无法执行生成计划。");
    } finally {
      ns.current = !1;
    }
  }, Kt = A.pendingNeedsMeCards ?? Fe, Pi = A.conflictSessions ?? Fe, Ti = A.conflictAuditLog ?? Fe, ec = A.rolledBackAuditIds ?? Fe, tc = b.useMemo(
    () => O.botProposals.filter((t) => t.takeId !== "take_hero_runway_02"),
    [O.botProposals]
  ), Bs = b.useMemo(
    () => Lp(
      A.botPresence,
      O.ephemeralBotPresence
    ),
    [A.botPresence, O.ephemeralBotPresence]
  ), sc = A.botActions ?? Fe;
  b.useEffect(() => (Dt ? (l.flushBotChoreography(), l.setCursorsPaused(!0)) : l.setCursorsPaused(!1), () => {
    l.flushBotChoreography(), l.setCursorsPaused(!0);
  }), [l, Dt]);
  const [nc, Mi] = b.useState(
    () => F ?? Date.now()
  ), to = F ?? nc;
  b.useEffect(() => {
    if (F !== void 0 || Dt || Bs.length === 0) return;
    Mi(Date.now());
    const t = setInterval(() => {
      Mi(Date.now());
    }, 1e3);
    return () => clearInterval(t);
  }, [F, Dt, Bs]);
  const oc = Bs.filter(
    (t) => Fp(t, to)
  ).length, so = Ts?.patch ?? (Ut ? xs.find((t) => t.patchId === Ut) : xs.find((t) => !!t.gradeParams)) ?? null;
  b.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const t of Kt)
        t.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(t);
  }, [e, Kt]);
  const no = b.useMemo(() => {
    const t = A.collaborationRoom ?? Ct(
      ke,
      C ?? [],
      A.defaultResponderBotId
    );
    return t.messages.length === 0 && C && C.length > 0 ? { ...t, messages: [...C] } : t;
  }, [
    A.collaborationRoom,
    A.defaultResponderBotId,
    ke,
    C
  ]), De = no.defaultResponderBotId ?? A.defaultResponderBotId ?? ke.find((t) => t.isDefaultLead)?.botId ?? ke[0]?.botId ?? null, ic = ke.find((t) => t.botId === De) ?? null, Te = b.useMemo(
    () => ke.filter(ta),
    [ke]
  ), oo = De ?? Te[0]?.botId ?? null, Qe = br ?? oo, as = Qe ? Ir[Qe] ?? null : null;
  b.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const t = e.syncGroupHistory, i = A.id;
    return Vo(void 0), Ro(async (p) => {
      const y = l.getSnapshot().projectLoadEpoch, g = Xt.current, I = Ss.current, P = await t({ projectId: i }), R = () => p() && l.isCurrentProject(i, y) && I === Ss.current;
      if (R() && !P.stale && !P.error && g === Xt.current) {
        Xt.current = P.bindingSignature, Vo(P.groupTitle);
        const M = Ce.current, N = /* @__PURE__ */ new Map();
        for (const [$, W] of M)
          l.getCollaborationRoom().messages.some((Z) => Z.messageId === $ && Z.turnTrace?.state === "working") && N.set($, W);
        if (l.setActivePendingMessageIds(new Set(Ce.current.keys())), await l.mergeOrcaGroupHistory(P.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => R() && P.bindingSignature === Xt.current
        }), !R()) return;
        const H = l.getCollaborationRoom().messages;
        for (const [$, W] of N)
          if (!H.some((Z) => Z.messageId === $ && Z.turnTrace?.state === "working")) {
            const Z = l.findConvergedCollaborationMessage($, W.target.turnTag) ?? H.find((he) => he.messageId === $);
            if (await ka(l, Z, e, us), !R()) return;
            M.delete($);
          }
        l.setActivePendingMessageIds(new Set(M.keys())), l.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(M.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, l, A.id, O.projectChatEpoch, Mn]), b.useEffect(() => {
    const t = new Set(Ce.current.keys());
    l.setActivePendingMessageIds(t), l.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: t,
      staleThresholdMs: 15 * 6e4
    });
  }, [l, O.project.id, O.projectLoadEpoch]);
  const on = Te.length > 0;
  b.useEffect(() => {
    l.setTeamLiveStatus([]);
    const t = e?.getTeamLiveStatus;
    if (!(!t || !on))
      return Ro(async (i) => {
        const p = l.getSnapshot().projectLoadEpoch, y = Ss.current, g = await t({ projectId: A.id });
        if (i() && !g.stale && y === Ss.current && l.isCurrentProject(A.id, p)) {
          (!g.partial || g.members.length > 0) && l.setTeamLiveStatus(g.members);
          const I = new Set(Ce.current.keys());
          if (l.setActivePendingMessageIds(I), g.partial) {
            l.reconcileOrphanedWorkingTurns({
              activePendingMessageIds: I
            });
            return;
          }
          const P = new Set(
            g.members.filter((M) => M.state === "idle" && (M.activeSessionCount ?? 0) === 0).map((M) => M.botId)
          ), R = /* @__PURE__ */ new Set();
          for (const M of g.members)
            if (M.state === "working" || M.state === "waiting" || M.state === "blocked") {
              const N = tt(M.activeChatId);
              N && R.add(N);
              for (const H of M.activeChatIds ?? []) {
                const $ = tt(H);
                $ && R.add($);
              }
            }
          l.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: I,
            idleBotIds: P,
            activeWorkingChatIds: R
          });
        }
      }, 2e3);
  }, [e, l, A.id, O.projectChatEpoch, on, Mn]), b.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const t = e.pollRoomReplies, i = Ce.current;
    let p = !1, y = !1, g, I = 1 / 0;
    const P = () => !p && l.isCurrentChatSession(A.id, O.projectChatEpoch), R = async (H, $, W = !1, Z) => {
      if (!P() || Z !== void 0 && rt.current !== Z)
        return;
      const { turnTag: he, botName: fe } = H.target, ae = $.status === "working";
      if ($.interimText?.trim() && (H.interimText = $.interimText), $.status === "failed") {
        if (!W && !Bh.test($.error ?? "") && ++H.failures < 3) return;
        H.blocked = !0;
      } else
        H.failures = 0, ae && (H.expiresAt = Math.min(H.maxWallClockAt, Date.now() + gn));
      const Le = $.activitySteps?.length ? $.activitySteps.map((oe) => {
        if (oe.kind !== "tool" || !oe.detail) return oe;
        const Ke = da(oe.detail);
        return Ke ? { ...oe, detail: Ke } : { ...oe, detail: void 0 };
      }) : void 0, xe = Le?.filter((oe) => oe.kind === "tool") ?? [], Vt = Le?.map((oe) => oe.kind === "tool" && oe.state === "running").lastIndexOf(!0) ?? -1, wd = $.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Vt >= 0 ? `正在运行：${Le?.[Vt]?.label}（第 ${Vt + 1} 步）` : `正在思考下一步…${Le?.length ? `（已记录 ${Le.length} 步）` : ""}`, At = `msg_orca_${he}`, Ad = !!Le?.some(
        (oe) => /orchestration\s+(?:send|worker-start)/i.test(
          `${oe.toolName ?? ""} ${oe.label} ${oe.detail ?? ""} ${oe.argsPreview ?? ""} ${oe.outputPreview ?? ""}`
        )
      ) || $.toolCalls.some((oe) => {
        const Ke = oe;
        return /orchestration\s+(?:send|worker-start)/i.test(
          `${oe.name} ${String(Ke.argsPreview ?? "")} ${String(Ke.outputSummary ?? "")}`
        );
      }), Ed = l.getSnapshot().teamLiveStatus.some((oe) => oe.botId !== H.target.botId && oe.state === "working"), jd = Ad || Ed ? `「${fe}」已完成团队分工派发，协作成员正在执行（下方实时同步各 Bot 对话与进展）` : `「${fe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）`, ln = {
        recordHistory: !1,
        content: ae ? H.interimText : $.status === "done" ? $.replyText || jd : [H.interimText, `无法获取「${fe}」的回复：${$.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Le ? { activitySteps: Le } : {},
          ...$.intermediateMedia?.length ? { intermediateMedia: $.intermediateMedia } : {},
          ...$.needMeSnapshots?.length ? { needMeSnapshots: $.needMeSnapshots } : {},
          thinkingSummary: ae ? wd : $.thinkingSummary,
          agentStatusDetail: $.agentStatusDetail ?? (ae ? "thinking" : $.status),
          completedAtMs: ae ? void 0 : Date.now()
        },
        toolCalls: $.toolCalls.length ? $.toolCalls.map((oe, Ke) => {
          const { name: It, state: Es } = oe, Zt = oe, Qi = xe[Ke]?.toolName === It ? xe[Ke] : xe.find((Ji) => Ji.toolName === It && !!Ji.detail), mo = da(
            Zt.argsPreview ?? Zt.args ?? Zt.input ?? Zt.detail ?? Qi?.detail
          );
          return {
            callId: `${he}_${Ke}`,
            toolName: It,
            argsPreview: mo,
            outputSummary: Es,
            durationMs: 0,
            status: /fail|err|cancel|interrupt|reject|denied/i.test(Es) ? "failed" : /done|success|complete|finish/i.test(Es) ? "succeeded" : ae ? "running" : "interrupted"
          };
        }) : void 0
      };
      if ($.status === "done") {
        const oe = l.getCollaborationRoom().messages.find((mo) => mo.messageId === At), Ke = oe ? void 0 : l.findConvergedCollaborationMessage(At, he), It = oe ?? Ke, Es = Ke && !$.replyText?.trim() ? Ke.content : ln.content ?? It?.content, Zt = It?.turnTrace ?? { turnId: he, state: "done", toolCalls: [] };
        (!It || !!oe && !oe?.turnTrace || await l.receiveChatActionReply({
          ...It,
          messageId: At,
          content: Es ?? It.content,
          turnTrace: {
            ...Zt,
            ...ln.trace,
            turnId: he,
            state: "done",
            toolCalls: ln.toolCalls ?? Zt.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && P() && (Z === void 0 || rt.current === Z) && i.delete(At);
      } else if (l.getCollaborationRoom().messages.some((oe) => oe.messageId === At))
        l.updateCollaborationMessageTurnState(At, ae ? "working" : "blocked", ln);
      else {
        const oe = l.findConvergedCollaborationMessage(At, he);
        oe && oe.turnTrace?.state !== "working" && i.delete(At);
      }
    }, M = (H) => {
      if (!P() || y || ![...i.values()].some((W) => !W.blocked)) return;
      const $ = Date.now() + H;
      $ >= I || (clearTimeout(g), I = $, g = setTimeout(() => {
        I = 1 / 0, N();
      }, H));
    }, N = async () => {
      if (!(y || !P())) {
        y = !0;
        try {
          const H = [...i.values()].filter((W) => W.blocked ? !1 : Date.now() < W.expiresAt ? !0 : (R(W, { ...W.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), $ = (W) => i.has(`msg_orca_${W.turnTag}`);
          for (let W = 0; W < H.length && P(); W += 5) {
            const Z = H.slice(W, W + 5).filter(({ target: ae }) => $(ae));
            if (!Z.length) continue;
            const he = rt.current, fe = await t.call(e, { targets: Z.map(({ target: ae }) => ae) }).catch((ae) => ({
              ok: !1,
              error: ae instanceof Error ? ae.message : String(ae)
            }));
            if (!P() || rt.current !== he) return;
            for (const ae of Z) {
              if (!$(ae.target) || rt.current !== he) continue;
              const Le = fe.ok ? fe.replies.find((xe) => xe.requestId === ae.target.requestId && xe.botId === ae.target.botId) : void 0;
              await R(
                ae,
                Le ?? {
                  ...ae.target,
                  status: "failed",
                  toolCalls: [],
                  error: fe.ok ? "Orca 未返回对应回执。" : fe.error
                },
                !fe.ok && "stale" in fe && fe.stale,
                he
              );
            }
            if (fe.ok && P() && rt.current === he && (fe.relayStatus && Zs(fe.relayStatus), fe.relayedTargets?.length)) {
              const ae = Date.now(), Le = [];
              for (const xe of fe.relayedTargets) {
                const Vt = `msg_orca_${xe.turnTag}`;
                i.has(Vt) || (i.set(Vt, {
                  target: xe,
                  expiresAt: ae + gn,
                  maxWallClockAt: ae + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Le.push({
                  messageId: Vt,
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
                    startedAtMs: ae,
                    ...xe.environment ? { orcaChatEnvironment: xe.environment } : {}
                  },
                  createdAtIso: new Date(ae).toISOString()
                }));
              }
              Le.length > 0 && (l.appendCollaborationMessages(Le, ke, !1), M(500));
            }
          }
        } finally {
          y = !1, M(1e3);
        }
      }
    };
    return Ws.current = M, M(500), () => {
      p = !0, clearTimeout(g), Ws.current = () => {
      };
    };
  }, [e, A.id, O.projectChatEpoch, l]);
  const [an, rs] = b.useState([]), [ac, rn] = b.useState({}), [rc, dt] = b.useState(
    () => /* @__PURE__ */ new Set()
  ), Ue = b.useRef(/* @__PURE__ */ new Map()), cs = b.useRef(/* @__PURE__ */ new Set()), ls = b.useRef(!0);
  b.useEffect(() => (ls.current = !0, () => {
    ls.current = !1;
  }), []), b.useEffect(() => {
    rs((t) => t.length === 0 ? t : []), rn((t) => Object.keys(t).length === 0 ? t : {}), dt((t) => t.size === 0 ? t : /* @__PURE__ */ new Set());
  }, [A.id, O.projectChatEpoch]), b.useEffect(() => {
    dt((t) => t.size === 0 ? t : /* @__PURE__ */ new Set());
  }, [V]), b.useEffect(() => {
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
          projectFilePath: V
        }).then((I) => {
          if (!t || !l.isCurrentChatSession(i, p)) return;
          I.authorized && I.playbackUrl && cs.current.add(I.playbackUrl);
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
  }, [e, l, V, A.id, O.projectChatEpoch]), b.useEffect(() => {
    const t = e?.resolveChatIntermediateMedia;
    if (!t) return;
    const i = A.id, p = O.projectChatEpoch, y = V, g = l.getCollaborationRoom().messages;
    for (const I of g) {
      const P = [
        ...I.turnTrace?.intermediateMedia ?? [],
        ...I.turnTrace?.activitySteps?.flatMap((R) => R.mediaItems ?? []) ?? []
      ];
      for (const R of P) {
        if (R.sourceUriOrPath.startsWith(("https:"+"//")) || R.sourceUriOrPath.startsWith("ovs-media://"))
          continue;
        const M = `${i}\0${y ?? ""}\0${I.messageId}\0${R.sourceUriOrPath}`, N = Ue.current.get(M), H = typeof R.playbackUrl == "string" && R.playbackUrl.startsWith("ovs-media://local/");
        if (!(R.authorized && R.playbackUrl && (!H || cs.current.has(R.playbackUrl) || N && typeof N == "object" && N.playbackUrl === R.playbackUrl)) && !(N === "pending" || N === "denied")) {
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
            if (!ls.current || !l.isCurrentChatSession(i, p) || be.current !== y) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            $.ok && $.authorized && $.playbackUrl ? (cs.current.add($.playbackUrl), Ue.current.set(M, {
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType,
              sizeBytes: $.sizeBytes
            }), dt((W) => {
              const Z = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (!W.has(Z)) return W;
              const he = new Set(W);
              return he.delete(Z), he;
            }), l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !0,
              playbackUrl: $.playbackUrl,
              mimeType: $.mimeType ?? R.mimeType,
              sizeBytes: $.sizeBytes ?? R.sizeBytes
            })) : (Ue.current.set(M, "denied"), $.ok || dt((W) => {
              const Z = `${I.messageId}\0${R.sourceUriOrPath}`;
              if (W.has(Z)) return W;
              const he = new Set(W);
              return he.add(Z), he;
            }), (R.authorized || R.playbackUrl) && l.updateMessageIntermediateMedia(I.messageId, {
              ...R,
              authorized: !1,
              playbackUrl: void 0
            }));
          }).catch(() => {
            if (!ls.current || !l.isCurrentChatSession(i, p) || be.current !== y) {
              Ue.current.get(M) === "pending" && Ue.current.delete(M);
              return;
            }
            Ue.current.set(M, "denied"), dt(($) => {
              const W = `${I.messageId}\0${R.sourceUriOrPath}`;
              if ($.has(W)) return $;
              const Z = new Set($);
              return Z.add(W), Z;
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
  const Ri = b.useMemo(() => (O.project.collaborationRoom?.messages ?? []).some(
    (i) => i.turnTrace?.agentStatusDetail === "waiting_approval" || !!i.turnTrace?.needMeSnapshots?.some(
      (p) => p.status === "pending" && (p.source === "orca_gate" || p.source === "orca_permission")
    )
  ) ? !0 : an.some(
    (i) => i.status === "pending" && (i.source === "orca_gate" || i.source === "orca_permission")
  ), [O.project.collaborationRoom?.messages, an]);
  b.useEffect(() => {
    const t = e?.pollNativeNeedsMe;
    if (!t || !on) {
      rs((g) => g.length === 0 ? g : []);
      return;
    }
    const i = A.id, p = O.projectChatEpoch, y = Te.map((g) => g.botId);
    return Ro(async (g) => {
      const I = await t({
        environmentId: Me,
        botIds: y,
        includeOrchestration: Ri
      }).catch(() => ({ ok: !1, items: [] }));
      !g() || !l.isCurrentChatSession(i, p) || !I.ok || rs((P) => P.length === 0 && I.items.length === 0 || P.length === I.items.length && P.every((R, M) => {
        const N = I.items[M];
        return R.snapshotId === N.snapshotId && R.source === N.source && R.itemId === N.itemId && R.version === N.version && R.gateId === N.gateId && R.status === N.status && R.question === N.question && R.context === N.context && R.selectedSummary === N.selectedSummary && (R.options?.length ?? 0) === (N.options?.length ?? 0);
      }) ? P : [...I.items]);
    }, 3500);
  }, [
    e,
    l,
    A.id,
    O.projectChatEpoch,
    on,
    Te,
    Me,
    Ri
  ]);
  const cc = b.useCallback(
    async (t, i, p) => {
      const y = A.id, g = O.projectChatEpoch, I = t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`, P = () => rn((H) => {
        if (!H[I]) return H;
        const $ = { ...H };
        return delete $[I], $;
      });
      if (t.source === "orca_bot_item" && t.itemId) {
        if (!e?.resolveOrcaBotItemNeedsYou) return;
        const H = await e.resolveOrcaBotItemNeedsYou({
          environmentId: t.environmentId ?? Me,
          itemId: t.itemId,
          expectedVersion: t.version ?? 1,
          comment: i,
          ...p?.length ? { selectedOptions: p } : {}
        });
        if (!l.isCurrentChatSession(y, g)) return;
        if (H.ok) {
          P();
          const $ = H.resolvedAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
          l.resolveNativeNeedMeInProject(t, H.selectedSummary ?? i, $), rs(
            (W) => W.filter((Z) => Z.itemId !== t.itemId)
          );
          return;
        }
        H.versionConflict && H.refreshedItem && rs(
          ($) => $.map(
            (W) => W.itemId === t.itemId ? H.refreshedItem : W
          )
        ), rn(($) => ({
          ...$,
          [I]: H.messageZh
        }));
        return;
      }
      if (!e?.resolveRuntimeApproval) return;
      const R = t.environmentId ?? Me;
      let M = null;
      if (t.source === "orca_gate" && t.gateId)
        M = {
          kind: "decision_gate",
          environmentId: R,
          gateId: t.gateId,
          resolution: i
        };
      else if (t.source === "orca_permission" && t.dispatchId && t.approvalId) {
        const H = /拒绝|deny|reject|取消/i.test(i);
        M = {
          kind: "worker_permission",
          environmentId: R,
          dispatchId: t.dispatchId,
          approvalId: t.approvalId,
          decision: H ? "deny" : "approve",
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
      l.isCurrentChatSession(y, g) && (N.ok ? (P(), l.resolveNativeNeedMeInProject(t, i, (/* @__PURE__ */ new Date()).toISOString()), rs(
        (H) => H.filter(
          ($) => ($.snapshotId ?? `${$.source}:${$.itemId ?? $.gateId ?? $.approvalId ?? $.sessionId ?? $.question}`) !== I
        )
      )) : rn((H) => ({
        ...H,
        [I]: N.messageZh || N.error || "确认提交失败"
      })));
    },
    [e, Me, l, A.id, O.projectChatEpoch]
  ), lc = b.useCallback(
    async (t, i) => {
      if (!e?.authorizeChatIntermediateMedia) return;
      const p = A.id, y = O.projectChatEpoch, g = await e.authorizeChatIntermediateMedia({
        mediaPathOrUri: i.sourceUriOrPath,
        displayName: i.displayName,
        caption: i.caption,
        kind: i.kind,
        projectFilePath: V
      });
      if (l.isCurrentChatSession(p, y)) {
        if (g.ok && g.authorized && g.playbackUrl) {
          cs.current.add(g.playbackUrl);
          const I = `${p}\0${V ?? ""}\0${t}\0${i.sourceUriOrPath}`;
          Ue.current.set(I, {
            playbackUrl: g.playbackUrl,
            mimeType: g.mimeType,
            sizeBytes: g.sizeBytes
          }), dt((P) => {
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
          g.ok || dt((I) => {
            const P = `${t}\0${i.sourceUriOrPath}`;
            if (I.has(P)) return I;
            const R = new Set(I);
            return R.add(P), R;
          }), pe(g.error ?? "无法授权读取该本机媒体文件。");
        return g;
      }
    },
    [e, l, V, A.id, O.projectChatEpoch]
  ), dc = b.useCallback(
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
  ), uc = b.useCallback(
    async (t, i) => {
      const p = e?.resolveChatIntermediateMedia;
      if (!p || i.sourceUriOrPath.startsWith(("https:"+"//")) || i.sourceUriOrPath.startsWith(("http:"+"//")))
        return null;
      const y = A.id, g = O.projectChatEpoch, I = V, P = `${y}\0${I ?? ""}\0${t}\0${i.sourceUriOrPath}`;
      i.playbackUrl && cs.current.delete(i.playbackUrl), Ue.current.delete(P);
      try {
        const R = await p({
          mediaPathOrUri: i.sourceUriOrPath,
          displayName: i.displayName,
          caption: i.caption,
          kind: i.kind,
          projectFilePath: I
        });
        return !ls.current || !l.isCurrentChatSession(y, g) || be.current !== I ? null : (R.ok && R.authorized && R.playbackUrl ? (cs.current.add(R.playbackUrl), Ue.current.set(P, {
          playbackUrl: R.playbackUrl,
          mimeType: R.mimeType,
          sizeBytes: R.sizeBytes
        }), dt((M) => {
          const N = `${t}\0${i.sourceUriOrPath}`;
          if (!M.has(N)) return M;
          const H = new Set(M);
          return H.delete(N), H;
        }), l.updateMessageIntermediateMedia(t, {
          ...i,
          authorized: !0,
          playbackUrl: R.playbackUrl,
          mimeType: R.mimeType ?? i.mimeType,
          sizeBytes: R.sizeBytes ?? i.sizeBytes
        })) : (Ue.current.set(P, "denied"), R.ok || dt((M) => {
          const N = `${t}\0${i.sourceUriOrPath}`;
          if (M.has(N)) return M;
          const H = new Set(M);
          return H.add(N), H;
        }), (i.authorized || i.playbackUrl) && l.updateMessageIntermediateMedia(t, {
          ...i,
          authorized: !1,
          playbackUrl: void 0
        })), R);
      } catch {
        return ls.current && l.isCurrentChatSession(y, g) && be.current === I && (Ue.current.set(P, "denied"), dt((R) => {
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
    [e, l, V, A.id, O.projectChatEpoch]
  ), pc = b.useCallback(
    async (t) => {
      if (e?.importActionLocalMedia && !t.sourceUriOrPath.startsWith(("https:"+"//"))) {
        let i = t.sourceUriOrPath;
        if (e.authorizeChatIntermediateMedia) {
          const y = await e.authorizeChatIntermediateMedia({
            mediaPathOrUri: t.sourceUriOrPath,
            displayName: t.displayName,
            caption: t.caption,
            kind: t.kind,
            projectFilePath: V
          });
          if (!y.ok || !y.authorized) {
            pe(y.error ?? "未授权访问该媒体文件，无法加入时间轴。");
            return;
          }
          i = y.sourceUriOrPath;
        }
        const p = await e.importActionLocalMedia(i);
        if (p.ok) {
          l.importMediaFiles([p.media]);
          return;
        }
        pe(p.error);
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
  ), hc = b.useMemo(
    () => Mu({
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ne?.runtimeReachable,
      linkedBotCount: Te.length
    }),
    [Te.length, Ne?.runtimeReachable]
  );
  b.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: V,
      activeProjectRevision: A.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: De,
      linkedStudioBots: Te.map((t) => t.botId),
      permissionMode: A.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: [
        ...Kt.map((t) => t.decisionId),
        ...an.map((t) => t.snapshotId ?? t.itemId ?? t.gateId ?? "").filter(Boolean)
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
    Kt
  ]);
  const Gt = () => {
    if (e?.discoverStudioBots) {
      _t(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: V
      }).then((t) => {
        Xt.current = t.groupBindingSignature;
        const i = Array.isArray(t?.discoveredBots) ? t.discoveredBots : [];
        Ft(t), qs(i), si(t?.probeDurationMs), l.syncDiscoveredStudioBots(i), He(
          `已完成三信号探测（${Math.round(t?.probeDurationMs ?? 0)}ms）：已绑定 ${t?.linkedCount ?? 0}，可加入 ${t?.capableUnboundCount ?? 0}，无关已折叠 ${t?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        _t(!1);
      });
      return;
    }
    co();
  }, io = (t) => {
    t.mcpInstallStatuses && ks((i) => {
      const p = new Set(i);
      for (const y of t.mcpInstallStatuses)
        y.status === "failed" ? p.add(y.botId) : p.delete(y.botId);
      return p;
    });
  }, mc = async (t, i = "local") => {
    if (!Cn.current.has(t)) {
      if (!e?.ensureBotVideoStudioMcp) {
        xi(t, "bind", !0);
        return;
      }
      Cn.current.add(t);
      try {
        const p = await e.ensureBotVideoStudioMcp({
          botId: t,
          environmentId: i
        });
        ks((y) => {
          const g = new Set(y);
          return p.ok && p.hasVideoStudioMcp ? g.delete(t) : g.add(t), g;
        }), We(p.ok ? "success" : "error"), He(p.messageZh), p.ok && Gt();
      } catch (p) {
        ks((y) => {
          const g = new Set(y);
          return g.add(t), g;
        }), We("error"), He(p instanceof Error ? p.message : "重装 MCP 失败");
      } finally {
        Cn.current.delete(t);
      }
    }
  }, xi = (t, i, p) => {
    const g = ke.find((P) => P.botId === t)?.displayName ?? t, I = i === "bind" ? p ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: t,
        displayName: g,
        projectPath: V,
        action: i,
        attachVideoStudioMcp: I
      }).then((P) => {
        Mt(null), We(P.ok ? "success" : "error"), He(P.messageZh), i === "bind" && I && ks((R) => {
          const M = new Set(R);
          return P.mcpAttached ? M.delete(t) : M.add(t), M;
        }), P.ok && Gt();
      }).catch((P) => {
        Mt(null), We("error"), He(
          P instanceof Error && P.message ? P.message : "授权或绑定 Studio Bot 失败"
        ), i === "bind" && I && ks((R) => {
          const M = new Set(R);
          return M.add(t), M;
        });
      });
      return;
    }
    qs(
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
    ), Mt(null), We("success"), He(
      i === "bind" ? `已将「${g}」加入当前工程协作绑定。` : `已将「${g}」移出当前工程协作绑定。`
    );
  }, Bi = () => {
    const t = ke.filter(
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
      sourceMode: Rt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: i.map(y)
    }), p.length > 0 && g.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Rt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: p.map(y)
    }), g;
  }, _i = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Ho(!0), at(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Rt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([t, i]) => {
        Tn(t), Fo(
          i.length > 0 ? i : Bi()
        );
      }).catch((t) => {
        at(
          t instanceof Error ? t.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Ho(!1);
      });
      return;
    }
    S || Fo(Bi());
  }, ao = (t) => {
    Ja(t), at(null), it(null), Uo(!0), _i();
  }, fc = (t) => {
    if (at(null), e?.importOrcaGroupToProject) {
      Jt(!0), e.importOrcaGroupToProject({
        ...t,
        projectPath: V
      }).then((M) => {
        io(M), Ks(M), wn(M.groupName), gt("success"), it(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && l.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), Gt();
      }).catch((M) => {
        at(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        Jt(!1);
      });
      return;
    }
    const i = Lo.find((M) => M.groupId === t.groupId), p = [
      ...i?.members ?? [],
      ...ke.filter((M) => M.origin === "orca_real_bot").map((M) => ({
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
      at("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const I = g.find((M) => M.botId === t.defaultResponderBotId) ?? g[0], P = t.groupName ?? i?.name ?? "Orca 协作群", R = g.map((M) => M.displayName);
    wn(P), I && l.setDefaultResponderBotId(I.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: g.map((M) => M.botId)
    }), Ks({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Rt,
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
      ...Rt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: sa(
          P,
          R,
          V
        )
      } : {},
      messageZh: `已接入团队「${P}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    }), gt("success"), it(
      `已接入团队「${P}」（共 ${g.length} 位成员：${R.join("、")}），默认负责人已设为「${I?.displayName ?? "默认负责人"}」。`
    );
  }, wi = async (t) => {
    io(t), Ks(t), Tn(t.modeUsed), wn(t.groupName);
    const i = t.linkedBotIds.length, p = t.memberStatuses.length > 0 && i === t.memberStatuses.length;
    if (t.cardPoppedInOrca === !0 || p) {
      Bn(!1), gt("success"), it(
        t.messageZh ?? `团队「${t.groupName}」全部 ${i} 位成员已创建并绑定当前工程。`
      ), t.linkedBotIds.length > 0 && Gt();
      return;
    }
    const y = t.botPromptText ?? t.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (y ? await zt(y) : !1) ? (Bn(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (gt("info"), it(
      t.targetHintZh ?? t.messageZh ?? pn
    )) : (gt("warning"), it(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (gt("info"), it(
      t.targetHintZh ?? t.messageZh ?? pn
    ))) : (Bn(!0), gt("warning"), it(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), t.linkedBotIds.length > 0 && Gt();
  }, gc = (t) => {
    if (at(null), e?.provisionTeamFromTemplate) {
      Jt(!0), e.provisionTeamFromTemplate({
        ...t,
        projectPath: V
      }).then((N) => wi(N)).catch((N) => {
        at(
          N instanceof Error ? N.message : "生成建队指令失败"
        );
      }).finally(() => {
        Jt(!1);
      });
      return;
    }
    const i = Bu(t.templateId);
    if (!i) return;
    const p = t.selectedRoleKeys && t.selectedRoleKeys.length > 0 ? i.members.filter((N) => t.selectedRoleKeys.includes(N.roleKey)) : i.members, y = t.groupName?.trim() || i.defaultGroupName, g = p.map((N, H) => {
      const $ = t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName;
      return {
        roleKey: N.roleKey,
        requestedName: $,
        displayName: $,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : H === 0,
        hasVideoStudioMcp: !1
      };
    }), I = p.map((N, H) => ({
      name: t.memberNameOverrides?.[N.roleKey]?.trim() || N.defaultName,
      purpose: N.purposeOneLine,
      isDefaultLead: t.defaultLeadRoleKey ? N.roleKey === t.defaultLeadRoleKey : H === 0
    })), P = _u({
      groupName: y,
      members: I,
      ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
    }), R = I.map(
      (N) => wu({
        name: N.name,
        purpose: N.purpose,
        ...t.worktreeSelector ? { worktreeSelector: t.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: P,
      targetHintZh: pn,
      offerCommands: R,
      modeUsed: Rt,
      groupName: y,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: g,
      ...Rt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: sa(
          y,
          g.map((N) => N.displayName),
          V
        )
      } : {},
      messageZh: pn
    };
    wi(M);
  }, yc = (t) => {
    if (at(null), e?.refreshTemplateProvisioningStatus) {
      Jt(!0), e.refreshTemplateProvisioningStatus({
        ...t,
        projectPath: V
      }).then((i) => {
        io(i), Ks(i), Tn(i.modeUsed);
        const p = i.memberStatuses.filter(
          (y) => y.state === "ready_linked"
        ).length;
        gt(p > 0 ? "success" : "info"), it(
          i.messageZh ?? `已刷新：当前已就绪 ${p} / ${i.memberStatuses.length}。`
        ), i.linkedBotIds.length > 0 && Gt();
      }).catch((i) => {
        at(
          i instanceof Error ? i.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Jt(!1);
      });
      return;
    }
    gt("info"), it(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, vc = (t, i) => {
    const p = async (y) => {
      if (!y.ok) {
        Mt(y.botPromptText || null), We("error"), He(y.messageZh);
        return;
      }
      if (y.cardPoppedInOrca === !0) {
        _n(!1), Mt(null), We("success"), He(y.messageZh);
        return;
      }
      if (Mt(y.botPromptText), !await zt(y.botPromptText)) {
        _n(!0), We("warning"), He(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (_n(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        We("warning"), He(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${t}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      We("info"), He(y.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: t, purpose: i }).then((y) => p(y)).catch((y) => {
        Mt(null), We("error"), He(
          y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const y = Ru({ name: t, purpose: i }), g = xu(t);
      p({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: y,
        targetHintZh: g,
        messageZh: g
      });
    } catch (y) {
      Mt(null), We("error"), He(
        y instanceof Error ? y.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ai = (t) => {
    l.setDefaultResponderBotId(t, {
      roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Te.map((p) => p.botId)
    }), qs(
      (p) => p.map((y) => ({ ...y, isDefaultLead: y.botId === t }))
    );
    const i = ke.find((p) => p.botId === t);
    ee(
      `已将「${i?.displayName ?? t}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, ro = async (t) => {
    let i = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        i = (await e.continueInOrca({
          projectPath: V ?? A.orcaConnection?.boundProjectPath ?? null,
          ...t
        })).messageZh;
      else if (e?.openOrcaApp) {
        const p = await e.openOrcaApp();
        i = p.ok ? "已打开 Orca 桌面端。" : p.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (p) {
      i = `无法打开 Orca：${p instanceof Error ? p.message : String(p)}`;
    }
    return ur(i), i;
  }, Ei = (t, i) => {
    if (!Vs || wo(t) || i && i.length > 0) return !1;
    const p = [
      ...ke,
      ...Ot(De)
    ].flatMap(
      (y) => [y.botId, y.displayName, y.displayName.replace(/\s+/g, ""), y.alias, y.mentionHandle].filter((g) => !!g).map((g) => g.trim().replace(/^@/, "").toLowerCase())
    );
    return Eu(t, p).length === 0;
  }, ji = G === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", _s = async (t, i) => {
    if (Ei(i.content, i.explicitMentions)) {
      pe(ji);
      return;
    }
    const p = Ce.current, y = () => Ce.current === p && l.isCurrentChatSession(A.id, O.projectChatEpoch);
    if (!y()) return;
    Zo(({ [t]: I, ...P }) => P);
    let g;
    try {
      const I = Date.now(), P = A.tracks.flatMap((N) => N.clips), R = i.rotateOnModelChange ?? yr, M = await e?.sendRoomMessage?.({
        ...i,
        sourceCarrier: s,
        requireOrca: !0,
        ...Me && !i.environmentId ? { environmentId: Me } : {},
        ...as && !R && !i.preferredSessionId && Qe ? {
          preferredSessionId: as,
          preferredSessionBotId: Qe
        } : {},
        ...yt && !i.agentId ? { agentId: yt } : {},
        ...$t && !i.modelId ? { modelId: $t } : {},
        ...Cs && !i.effort ? { effort: Cs } : {},
        ...R ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: A.name.slice(0, 256),
          width: A.settings.width,
          height: A.settings.height,
          fps: A.settings.fps,
          clipCount: P.length,
          durationSec: P.reduce((N, H) => Math.max(
            N,
            Pt(H.timelineStart) + Pt(H.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Vs ? void 0 : De ?? void 0,
          liveProject: A
        }
      });
      if (!y()) return;
      if (R && M?.ok && ts(!1), M?.dispatchedTargets?.length) {
        const N = Date.now();
        zs((Z) => {
          const he = { ...Z };
          for (const fe of M.dispatchedTargets)
            fe.botId && fe.chatId && (he[fe.botId] = fe.chatId);
          return he;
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
        })), ke, !1);
        const H = l.getCollaborationRoom().messages, $ = [];
        let W = !1;
        for (const Z of M.dispatchedTargets) {
          const he = `msg_orca_${Z.turnTag}`;
          if (H.some(
            (ae) => ae.messageId === he && ae.turnTrace?.state === "working"
          ))
            p.set(he, {
              target: Z,
              expiresAt: N + gn,
              maxWallClockAt: N + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), W = !0;
          else {
            const ae = l.findConvergedCollaborationMessage(he, Z.turnTag);
            ae && $.push(ae);
          }
        }
        W && (l.setActivePendingMessageIds(new Set(Ce.current.keys())), Ws.current(500));
        for (const Z of $)
          if (await ka(l, Z, e, us), !y()) return;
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
      Zo((P) => ({ ...P, [t]: I }));
    }
  }, bc = async () => {
    rt.current += 1;
    const t = rt.current;
    for (const [i] of Ce.current)
      l.updateCollaborationMessageTurnState(i, "interrupted", {
        recordHistory: !1
      });
    if (Ce.current.clear(), l.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Zs(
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
        ...Un?.activeChainId ? { rootUserMessageId: Un.activeChainId } : {}
      }).catch(() => {
      });
      i?.relayStatus && rt.current === t && l.isCurrentChatSession(A.id, O.projectChatEpoch) && Zs(i.relayStatus);
    }
    ee("已停止团队协作，后续接力已取消。");
  }, Oi = b.useRef(/* @__PURE__ */ new Set()), Ni = A.name && A.name.trim() && A.name.trim() !== "未命名工程" ? A.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ds = async (t) => {
    pe(null);
    const i = wo(t.content);
    if (i === "/handoff-orca") {
      await ro();
      return;
    }
    if (Ei(t.content)) {
      pe(ji);
      return;
    }
    const p = `${A.id}:${O.projectChatEpoch}`, y = A.tracks.every((R) => R.clips.length === 0), g = no.messages.length > 0;
    let I = t.content;
    if (!vn(i) && y && !g && !Oi.current.has(p) && (Oi.current.add(p), e?.manageAestheticSim))
      try {
        const R = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ni,
          limit: 5
        });
        if (!l.isCurrentChatSession(A.id, O.projectChatEpoch))
          return;
        if (R.ok && R.rules.length > 0) {
          const M = Yu(R.rules);
          M && !I.includes("[OVS-Aesthetic-SIM]") && (I = `${M}

${I}`);
        }
      } catch {
      }
    if (!vn(i) && Te.length > 0) {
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
      }], ke, !1), await _s(R, { ...t, content: I });
      return;
    }
    const P = l.dispatchCollaborationRoomTurn(
      {
        content: t.content,
        attachments: t.attachments,
        sourceCarrier: s
      },
      Ot(De)
    );
    if (!P.ok) {
      pe(P.messageZh);
      return;
    }
    vn(i) && ee(P.summaryZh), P.linkedPatchId && vt(P.linkedPatchId);
  }, co = () => {
    if (!e?.probeOrcaHost) {
      Ft(Bo);
      return;
    }
    _t(!0), e.probeOrcaHost().then((t) => {
      Ft(t), l.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: t.runtimeReachable
      });
    }).finally(() => {
      _t(!1);
    });
  }, $i = () => {
    e?.openOrcaApp && e.openOrcaApp().then((t) => {
      t.ok && co();
    });
  }, lo = async () => {
    const t = V ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      l.setActivePendingMessageIds(new Set(Ce.current.keys()));
      const i = l.sanitizeProjectForSave(l.getSnapshot().project), p = await e.bindAndWatchProjectFile(
        i,
        t
      );
      if (p.ok && p.filePath) {
        const y = p.filePath !== be.current, g = y ? ++Q.current : Q.current;
        return y && (ue(null), ce(!1)), be.current = p.filePath, Bt(p.filePath), l.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: p.filePath,
          liveSyncPhase: "watching"
        }), Ht(`已绑定 Live Sync：${p.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(p.filePath).then((I) => {
          g !== Q.current || be.current !== p.filePath || l.setGitHubBinding(I);
        }).catch(() => {
        }), p.filePath;
      }
      return null;
    }
    return t;
  }, Ic = async () => {
    os(!0), $e(null);
    try {
      const t = await lo();
      if (!t)
        return $e(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const i = t.split(/[/\\]/).pop() ?? t;
      return $e(
        `已保存到独立工程目录（${i}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), t;
    } catch (t) {
      return $e(vs(t)), null;
    } finally {
      os(!1);
    }
  }, uo = () => {
    e?.openProjectFile && e.openProjectFile().then((t) => {
      if (!t) return;
      const i = ++Q.current;
      Oe(!1), qe(void 0), ue(null), ce(!1), $e(null), l.applyExternalProjectDocument(t.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: t.filePath, liveSyncPhase: "watching" }), be.current = t.filePath, Bt(t.filePath), Ht(`已打开：${t.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(t.filePath).then((p) => {
        i !== Q.current || be.current !== t.filePath || l.setGitHubBinding(p);
      }).catch(() => {
      });
    });
  }, kc = () => {
    e?.listLocalProjects && (T(!0), e.listLocalProjects().then((t) => Is(t)).catch(() => {
    }).finally(() => T(!1)));
  }, Sc = (t) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(t).then((i) => {
      if (!i) return;
      const p = ++Q.current;
      Oe(!1), qe(void 0), Ye(!1), ue(null), ce(!1), $e(null), l.applyExternalProjectDocument(i.project), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: i.filePath, liveSyncPhase: "watching" }), be.current = i.filePath, Bt(i.filePath), Ht(`已打开：${i.filePath.split(/[/\\]/).pop()}`), l.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ce.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(i.filePath).then((y) => {
        p !== Q.current || be.current !== i.filePath || l.setGitHubBinding(y);
      }).catch(() => {
      });
    });
  }, Di = () => {
    e?.newProject && e.newProject().then((t) => {
      Q.current += 1, Oe(!1), qe(void 0), lt({ scopeKey: Ie.current, urls: {} }), Ye(!1), ee(null), pe(null), ue(null), ce(!1), $e(null), be.current = t.orcaConnection?.boundProjectPath ?? null, Bt(t.orcaConnection?.boundProjectPath ?? null), Ht("已新建工程"), l.applyExternalProjectDocument(t);
    }).catch((t) => {
      Ht(t instanceof Error ? t.message : String(t));
    });
  }, Cc = () => {
    !e?.importProjectAsTimelineDialog || Xe || (nt(!0), e.importProjectAsTimelineDialog().then((t) => {
      if (!t) return;
      Oe(!1), qe(void 0), l.importProjectAsTimeline(t.project) && ee(`已将「${t.project.name}」导入为新时间轴。`);
    }).catch((t) => {
      pe(t instanceof Error ? t.message : "导入工程时间轴失败。");
    }).finally(() => {
      nt(!1);
    }));
  }, Ui = () => {
    const t = l.getSnapshot().project, i = Ns(t), p = Tt(t);
    return i.find((y) => y.id === p)?.name ?? "主时间轴";
  }, us = async () => {
    if (!le || !e?.createGitCheckpoint) return;
    const t = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!t || e.isAutomaticLiveProjectPath?.(t)))
      try {
        const i = l.sanitizeProjectForSave(l.getSnapshot().project);
        await e.saveProjectFile?.(i, t, !1);
        const p = await e.createGitCheckpoint({
          projectFilePath: t,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${Ui()}）`
        });
        p.binding && l.setGitHubBinding(p.binding), je && ws();
      } catch {
      }
  }, ws = (t) => {
    const i = ++Q.current, p = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, y = p && !e?.isAutomaticLiveProjectPath?.(p) ? p : null, g = () => {
      const I = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return i === Q.current && I === y;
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
      const I = ++J.current;
      Y(!0), e.listGitHubAccountRepos().then((P) => {
        I === J.current && z(P);
      }).catch((P) => {
        if (I !== J.current) return;
        const R = P instanceof Error ? P.message : String(P ?? ""), M = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(R);
        z({
          ok: !1,
          status: M ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: M ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        I === J.current && Y(!1);
      });
    }
    y && e?.listGitVersionHistory ? (ce(!0), e.listGitVersionHistory({ projectFilePath: y, limit: 20 }).then((I) => {
      g() && ue(I);
    }).catch(() => {
    }).finally(() => {
      i === Q.current && ce(!1);
    })) : ce(!1);
  }, Pc = (t) => {
    const i = be.current ?? l.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, p = i && !e?.isAutomaticLiveProjectPath?.(i) ? i : null;
    !p || !e?.rollbackGitVersion || (os(!0), $e(null), e.rollbackGitVersion({ projectFilePath: p, targetSha: t }).then((y) => {
      y.ok && y.restoredProject ? (Oe(!1), qe(void 0), l.applyExternalProjectDocument(y.restoredProject), y.binding && l.setGitHubBinding(y.binding), $e(y.message), ws()) : (y.binding && l.setGitHubBinding(y.binding), $e(vs(y.message, y.code)));
    }).catch((y) => {
      $e(vs(y));
    }).finally(() => {
      os(!1);
    }));
  }, po = (t = !1) => {
    if (!e?.saveProjectFile) return;
    l.setActivePendingMessageIds(new Set(Ce.current.keys()));
    const i = l.sanitizeProjectForSave(l.getSnapshot().project);
    e.saveProjectFile(i, V, t).then((p) => {
      if (p.ok && p.filePath) {
        const y = be.current ?? V, g = p.filePath !== y;
        g && (Q.current += 1, be.current = p.filePath, ue(null), ce(!1), l.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: p.filePath, liveSyncPhase: "watching" })), Bt(p.filePath), Ht(`已保存：${p.filePath.split(/[/\\]/).pop()}`), g && ws();
      }
    });
  }, Tc = (t) => {
    vi(!0), pe(null), l.runFourBotDemoPipeline({ templateId: t }).then((i) => {
      const p = (/* @__PURE__ */ new Date()).toISOString(), y = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: et["director-bot"].displayNameZh,
        content: i.messageZh,
        mentions: [],
        routedToBotIds: [...i.activeBotRoles],
        sourceCarrier: s,
        ...i.patchIds[0] ? { linkedProposalId: i.patchIds[0] } : {},
        createdAtIso: p
      };
      l.appendCollaborationMessages([y], ke), ee(
        `${i.messageZh}（耗时 ${(i.elapsedMs / 1e3).toFixed(2)}s）`
      ), i.patchIds[0] && vt(i.patchIds[0]);
    }).finally(() => {
      vi(!1);
    });
  }, Mc = (t, i) => {
    os(!0), $e(null), xh({
      action: t,
      options: i,
      store: l,
      hostAdapter: e,
      boundProjectPath: V,
      bindProject: lo,
      onPausePlayback: () => {
        Oe(!1), qe(void 0);
      }
    }).then((p) => {
      $e(p.statusMessage), p.ok && ws();
    }).catch((p) => {
      $e(vs(p));
    }).finally(() => {
      os(!1);
    });
  }, Li = (t) => {
    pe(null), us().then(() => {
      const i = l.acceptBotPatch(t);
      if (!i.ok) {
        pe(i.error ?? "采纳提案失败");
        return;
      }
      Ut === t && vt(null), ee("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, As = async (t, i, p) => {
    if (!ft.current.has(t.decisionId)) {
      if (pe(null), t.providerBudgetRequest) {
        const y = t.providerBudgetRequest;
        if (i.actionType === "cancel") {
          const g = e?.rejectUniversalProviderBudget;
          ft.current.add(t.decisionId), Hs(new Set(ft.current));
          try {
            g && await Promise.resolve(g({ decisionId: t.decisionId })).catch(
              () => {
              }
            );
          } finally {
            ft.current.delete(t.decisionId), Hs(new Set(ft.current)), l.removePendingNeedsMeCard(t.decisionId), ee(
              G === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (i.actionType === "approve_plan" || i.actionType === "raise_cap") {
          const g = i.payload?.maxBudgetCeilingUsd, I = typeof g == "number" && Number.isFinite(g) && g > 0 ? g : y.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            pe(
              G === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          ft.current.add(t.decisionId), Hs(new Set(ft.current));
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
              pe(P.messageZh);
              return;
            }
            l.removePendingNeedsMeCard(t.decisionId), ee(
              G === "zh-CN" ? `已授权 ${y.modelId} 单次上限 $${P.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${y.modelId} up to $${P.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const R = Te.find((N) => N.botId === De) ?? Te[0], M = Vs && R ? `@${R.displayName} ` : "";
            ds({
              content: `${M}已批准 ${y.modelId} 单次预算上限 $${P.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${P.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (P) {
            pe(
              P instanceof Error ? P.message : G === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            ft.current.delete(t.decisionId), Hs(new Set(ft.current));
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
        g.ok ? (Lt(null), ee(
          `已采纳冲突方案（${g.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : pe(g.messageZh);
        return;
      }
      if (i.actionType === "approve_plan" || i.actionType === "downgrade_local" || i.actionType === "raise_cap" || i.actionType === "cancel") {
        const y = typeof i.payload?.timelineProposalId == "string" ? i.payload.timelineProposalId : null;
        if (y) {
          if (i.actionType === "cancel")
            l.rejectTimelineEditProposal(y), ee("已取消本次时间线提案，原镜头保持不变。");
          else if (i.actionType === "approve_plan") {
            await us();
            const I = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: t.decisionId
            });
            I.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : pe(I.messageZh);
          } else {
            await us();
            const I = l.applyTimelineEditProposal(y, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            I.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : pe(I.messageZh);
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
            pe(P.messageZh);
            return;
          }
          if (P.cancelled) {
            ee(P.messageZh);
            return;
          }
          Yr();
          return;
        }
        if (i.payload?.redoBots) {
          l.dismissNeedsMeCard(t.decisionId), ee("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        l.dismissNeedsMeCard(t.decisionId), ee("已按你的选择处理待决策项。");
      }
    }
  }, Fi = (t, i) => {
    const p = i.trim();
    if (!p) return;
    if (p.includes("本地") || p.includes("免费") || p.includes("0")) {
      const g = t.options.find((I) => I.actionType === "downgrade_local");
      if (g) {
        As(t, g);
        return;
      }
    }
    if (p.includes("取消") || p.includes("停止") || p.includes("保留")) {
      const g = t.options.find((I) => I.actionType === "cancel");
      if (g) {
        As(t, g);
        return;
      }
    }
    const y = t.options.find((g) => g.recommended) ?? t.options[0];
    y && (As(t, y), ee(`已收到自由回复「${p}」，按推荐路径继续执行。`));
  }, Hi = (t) => {
    const i = l.rollbackConflictResolution({
      auditId: t,
      expectedRevision: l.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!i.ok) {
      pe(i.messageZh);
      return;
    }
    pe(null), ee(
      `已一键撤销合并（耗时 ${i.elapsedMs}ms），原有时间线与 ${i.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Rc = async (t, i) => {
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
  }, zt = async (t) => {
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
  }, xc = b.useCallback((t) => l.renameProject(t), [l]), Bc = b.useCallback(() => {
    ze(!1), Qt(!1), _e(!1), Ee((t) => !t);
  }, []), _c = b.useCallback(() => {
    ze(!1), Qt(!1), _e(!1), Be((t) => !t);
  }, []), wc = X(() => {
    Ee(!1), Be(!1), ze(!1), Qt(!1), _e((t) => {
      const i = !t;
      return i && kc(), i;
    });
  }), Ki = b.useCallback(() => Ye((t) => !t), []), Ac = b.useCallback(() => {
    ze(!1), _e(!1), Qt((t) => !t);
  }, []), Ec = b.useCallback(() => {
    ui("otio"), Fn(!0);
  }, []), jc = b.useCallback(
    () => me((t) => t === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Oc = b.useCallback(() => {
    Ee(!1), Be(!1), Qt(!1), _e(!1), ze((t) => !t);
  }, []), Nc = b.useCallback((t) => l.canUndoChatActions(t), [l]), $c = b.useCallback((t) => {
    l.undoChatActions(t);
  }, [l]), Dc = X((t) => {
    us().then(
      () => l.adoptChatActions(t, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), Uc = X((t, i, p) => {
    l.confirmChatMedia(
      t,
      i,
      p,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Lc = X((t, i) => {
    l.confirmAllChatMedia(
      t,
      i,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Fc = b.useCallback((t) => {
    mr(t), Yt(null), es(null);
  }, []), Hc = X((t) => {
    Nn(t), Yt(null), es(null), as && ts(!0);
  }), Kc = X((t, i) => {
    Yt(t), i && es(i), as && ts(!0);
  }), Gc = X((t) => {
    es(t), as && ts(!0);
  }), cn = b.useRef(0), Gi = X((t) => {
    if (!t || !e?.listMemberSessions) return;
    const i = ++cn.current;
    Xo(!0), e.listMemberSessions({ environmentId: Me, memberId: t }).then((p) => {
      $n((y) => ({ ...y, [t]: p })), cn.current === i && Ps(p);
    }).catch(() => {
      cn.current === i && Ps([]);
    }).finally(() => {
      cn.current === i && Xo(!1);
    });
  }), zc = X((t) => {
    Jo(t);
    const i = Qo[t];
    Ps(i ?? []);
  }), Vc = X(
    async (t) => e?.readMemberSessionHistory ? await e.readMemberSessionHistory({
      environmentId: Me,
      memberId: t.memberId,
      sessionId: t.sessionId,
      limit: t.limit ?? 60
    }) : {
      ok: !1,
      environmentId: Me,
      memberId: t.memberId,
      sessionId: t.sessionId,
      messages: [],
      error: "当前宿主暂不支持读取成员历史会话。"
    }
  ), Zc = X(() => {
    const t = Qe ?? De ?? Te[0]?.botId;
    t && (Jo(t), Gi(t));
  }), Wc = X((t) => {
    Qe && zs((i) => ({
      ...i,
      [Qe]: t
    })), ts(!1);
  }), qc = X(() => {
    const t = Qe;
    !t || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Me,
      memberId: t,
      ...yt ? { agentId: yt } : {},
      ...$t ? { modelId: $t } : {},
      ...Cs ? { effort: Cs } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((i) => {
      i.ok ? (zs((p) => ({
        ...p,
        [t]: i.session.sessionId
      })), Ps((p) => [i.session, ...p]), $n((p) => ({
        ...p,
        [t]: [i.session, ...p[t] ?? []]
      })), ts(!1), ee(`已为成员开启新对话：${i.session.title}`)) : pe(i.error);
    });
  }), Qc = X((t, i) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Me,
      sessionId: t,
      title: i
    }).then((p) => {
      p.ok && (Ps(
        (y) => y.map((g) => g.sessionId === t ? { ...g, title: p.title } : g)
      ), Qe && $n((y) => ({
        ...y,
        [Qe]: (y[Qe] ?? []).map(
          (g) => g.sessionId === t ? { ...g, title: p.title } : g
        )
      })));
    });
  }), Jc = b.useCallback((t) => Sr(t), []), Xc = X((t) => {
    ds({ ...t, deliveryMode: "steer_now" });
  }), Yc = X(async (t) => {
    if (!e?.resolveRuntimeApproval) return;
    const i = await e.resolveRuntimeApproval(t);
    return ee(i.messageZh), i;
  }), el = X((t, i) => {
    const p = An[t.messageId], y = p && "error" in p ? p.botIds : void 0;
    if (i.kind === "cold_launch")
      zs((g) => {
        const I = { ...g };
        for (const P of y ?? (oo ? [oo] : []))
          delete I[P];
        return I;
      }), _s(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y,
        rotateOnModelChange: !0
      });
    else if (i.kind === "switch_fallback_model") {
      const g = On.find((P) => P.modelId !== $t) ?? On[0], I = En.find((P) => P.agentId !== yt) ?? En[0];
      g && Yt(g.modelId), I && Nn(I.agentId), _s(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y,
        agentId: i.agentId ?? I?.agentId,
        modelId: i.modelId ?? g?.modelId,
        rotateOnModelChange: !0
      });
    } else
      _s(t.messageId, {
        content: t.content,
        attachments: t.attachments,
        explicitMentions: y
      });
  }), tl = X((t, i) => {
    ei(t ?? De ?? null), Yo(i ?? "soul"), Dn(!0);
  }), sl = X(Ai), nl = b.useCallback(() => Sn(!0), []), ol = X(() => ao("import-group")), il = X(() => ao("create-template")), al = X(ro), rl = b.useCallback(
    (t) => !!Ce.current.get(t)?.blocked,
    []
  ), cl = X((t) => {
    const i = Ce.current.get(t);
    if (!i?.blocked) return;
    i.blocked = !1, i.failures = 0;
    const p = Date.now();
    i.expiresAt = p + gn, i.maxWallClockAt = Math.max(i.maxWallClockAt, p + 30 * 6e4), l.updateCollaborationMessageTurnState(t, "working", {
      recordHistory: !1,
      content: i.interimText ?? `正在重新获取「${i.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Ws.current(0);
  }), ll = X((t) => {
    const i = An[t.messageId];
    i && "error" in i && _s(t.messageId, {
      content: t.content,
      attachments: t.attachments,
      explicitMentions: i.botIds
    });
  }), dl = X(ds), ul = b.useCallback((t) => {
    const i = Ce.current.delete(t);
    l.setActivePendingMessageIds(new Set(Ce.current.keys())), l.updateCollaborationMessageTurnState(t, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), ee(
      i ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [l]), pl = b.useCallback((t) => {
    Rr((i) => [...i, t]), ee(`已加入追问队列：${t}`);
  }, []), hl = X(Tc), ml = X((t) => {
    ds({ content: t });
  }), fl = X(
    async ({ videoPath: t, contactSheetPngPath: i }) => !t || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: t,
      ...i ? { outputPngPath: i } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), gl = X(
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
  ), yl = b.useCallback(() => {
    ui("local-render"), Fn(!0);
  }, []), vl = X(
    (t) => {
      const i = t.timecode ?? t.timecodeRange;
      ds({
        content: `[局部重做镜头] 请仅局部重做镜头 ${t.clipId}（时间码 ${i}），保留其余已通过镜头（preserve passing shots）：${t.exactFixPrescriptionZh}`
      });
    }
  ), bl = X(Li), Il = b.useCallback((t) => {
    l.retryBotPatch(t);
  }, [l]), kl = X((t) => {
    l.rejectBotPatch(t), Ut === t && vt(null);
  }), Sl = X((t) => {
    Lt(null), ct && Ut === t ? Ye(!1) : (vt(t), Ye(!0));
  }), Cl = b.useCallback((t, i) => {
    l.promoteTake(t, i);
  }, [l]), Pl = X((t) => {
    l.setExecutionPermissionMode(t, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), ee({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[t]);
  }), Tl = X((t, i) => {
    const p = A.budgetGuard?.cycleCostCapUsd ?? 20, y = Math.max(p, i);
    l.updateBudgetGuard({
      runCostCapUsd: t,
      projectCostCapUsd: i,
      cycleCostCapUsd: y
    }), ee(
      `已更新预算护栏：单次上限 $${t.toFixed(2)} / 工程总上限 $${i.toFixed(2)} / 周期上限 $${y.toFixed(2)}。`
    );
  }), Ml = b.useCallback(() => {
    pe(null);
    const t = l.runDemoCostApprovalScenario();
    ee(
      `已完成增量内容指纹对比（${t.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${t.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [l]), Rl = b.useCallback(() => {
    pe(null);
    const t = l.runDemoMultiBotConflictScenario();
    ee(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${t.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [l]), xl = b.useCallback(() => {
    pe(null), l.runDemoBudgetCapCircuitBreakerScenario().then((t) => {
      t && ee(t.messageZh);
    });
  }, [l]), Bl = X(As), _l = X(Fi), wl = X((t, i) => {
    ct && Ts?.candidateId === t ? (Ye(!1), Lt(null)) : (vt(null), Lt({ candidateId: t, patch: i }), Ye(!0));
  }), Al = b.useCallback((t) => {
    l.updateAutoApprovePolicy({
      mode: t ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: t ? ["director-bot"] : []
    });
  }, [l]), El = X(Hi), jl = b.useCallback(() => Qs(!0), []), Ol = X(() => {
    bc();
  }), Nl = b.useCallback(() => {
    pe(null);
    const t = l.previewShotModelRouting(!0);
    Nr(t);
    const i = t.filter(
      (y) => y.chosenChannel === "local_motion_graphic_ae"
    ).length, p = t.reduce(
      (y, g) => y + g.estimatedCostUsd,
      0
    );
    ee(
      `智能选模完成：${i} 个镜头使用本地动效 $0.00，${t.length - i} 个镜头选用已勾选的 fal 模型（预估 $${p.toFixed(2)}）。${t.some((y) => y.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [l]), $l = X((t) => {
    eo(t);
  }), zi = X(uo), Dl = b.useCallback(() => {
    j.restoreExpandedZone(), Ae(!0), D((t) => t + 1);
  }, [j.restoreExpandedZone]), Ul = b.useCallback(() => Oe((t) => !t), []), Vi = b.useCallback(() => l.undo(), [l]), Zi = b.useCallback(() => l.redo(), [l]), Ll = b.useCallback(() => {
    Dr((t) => {
      const i = !t;
      return i && l.flushBotChoreography(), i;
    });
  }, [l]), Fl = b.useCallback(
    () => l.flushBotChoreography(),
    [l]
  ), Hl = X(() => {
    eo();
  }), Kl = b.useCallback((t) => l.selectClip(t), [l]), Gl = b.useCallback((t) => l.scrubPlayhead(t), [l]), zl = b.useCallback((t) => l.splitClipAtPlayhead(t), [l]), Vl = b.useCallback((t, i) => l.splitClipAtFrame(t, i), [l]), Zl = b.useCallback(
    (t, i, p) => l.moveClip(t, i, p),
    [l]
  ), Wl = b.useCallback(
    (t, i, p) => l.trimClip(t, i, p),
    [l]
  ), ql = b.useCallback((t) => l.rippleDeleteClip(t), [l]), Ql = b.useCallback((t) => l.closeTrackGaps(t), [l]), Jl = b.useCallback(() => {
    l.snapCutsToBeats({ redetect: !0 });
  }, [l]), Xl = b.useCallback(async () => {
    if (ot) return;
    const t = l.getSnapshot().project, i = t.tracks.flatMap((p) => p.clips).find((p) => p.id === t.selectedClipId) ?? t.tracks.filter((p) => p.kind === "audio" || p.kind === "video").flatMap((p) => p.clips).find((p) => p.enabled && p.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(p.mediaRef.uri));
    if (i) {
      if (!e?.cutDeadAir) {
        for (const p of t.tracks)
          (p.kind === "audio" || p.kind === "video") && l.closeTrackGaps(p.id);
        ee("已闭合时间轴空隙（1.0x 原速）。");
        return;
      }
      Ze(!0);
      try {
        const p = await e.cutDeadAir({
          projectPath: V,
          timelineId: t.activeTimelineId,
          clipId: i.id,
          attachWordCaptions: !1
        });
        p.ok && p.updatedProject && l.applyWave4Project(p.updatedProject, "去气口/字幕剪辑"), ee(
          p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成 1.0x 去气口剪辑。" : "去气口剪辑未执行。")
        );
      } finally {
        Ze(!1);
      }
    }
  }, [V, ot, e, l]), Yl = b.useCallback(() => {
    Kn(null), ni(!0);
  }, []), ed = b.useCallback(() => {
    oi(!1);
  }, []), td = b.useCallback(() => {
    ii(!0);
  }, []), sd = b.useCallback(() => {
    ii(!1);
  }, []), Wi = b.useCallback(() => {
    Ar((t) => !t);
  }, []), nd = b.useCallback(
    async (t) => {
      if (!Hn) {
        if (!e?.surgicalEditShot) {
          Kn("当前桌面/离线适配器未绑定本地 FFmpeg IPC，请在桌面端运行局部改片。");
          return;
        }
        ci(!0);
        try {
          const i = l.getSnapshot().project, p = await e.surgicalEditShot({
            projectPath: V,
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
          p.ok && p.updatedProject && (l.applyWave4Project(p.updatedProject, `局部改片 (${t.mode})`), ps.current(!0));
          const y = p.summaryZh ?? p.messageZh ?? (p.ok ? "已完成局部改片。" : "局部改片未执行。");
          Kn(y), ee(y);
        } finally {
          ci(!1);
        }
      }
    },
    [Hn, V, e, l]
  ), od = b.useCallback(async () => {
    if (Gn) return;
    const t = l.getSnapshot().project;
    if (!e?.reframeTimeline) {
      l.createTimeline({ name: `${t.name} · 9:16`, settings: { width: 1080, height: 1920 }, switchTo: !1 }), l.createTimeline({ name: `${t.name} · 1:1`, settings: { width: 1080, height: 1080 }, switchTo: !1 }), ee("已无损创建 9:16 / 1:1 多画幅时间轴。");
      return;
    }
    li(!0);
    try {
      const i = await e.reframeTimeline({
        projectPath: V,
        sourceTimelineId: t.activeTimelineId,
        targetAspectRatios: ["9:16", "1:1"],
        trackingMode: "subject_center",
        renderReframedMedia: !1
      });
      i.ok && i.updatedProject && l.applyWave4Project(i.updatedProject, "多画幅时间轴重构"), ee(
        i.summaryZh ?? i.messageZh ?? (i.ok ? "已完成 9:16 / 1:1 多画幅重构。" : "多画幅重构未执行。")
      );
    } finally {
      li(!1);
    }
  }, [V, e, Gn, l]), id = b.useCallback(async () => {
    if (zn) return;
    const t = l.getSnapshot().project;
    if (!e?.scoreTimelineSfx) {
      ee("当前适配器未绑定本地 FFmpeg SFX 合成。");
      return;
    }
    di(!0);
    try {
      const i = await e.scoreTimelineSfx({
        projectPath: V,
        timelineId: t.activeTimelineId,
        includeTransitions: !0,
        includeHardCuts: !0,
        includeMotionPeaks: !0,
        generateBgmBed: !1,
        duckingDb: -8,
        style: "cinematic_obsidian"
      });
      i.ok && i.updatedProject && (l.applyWave4Project(i.updatedProject, "帧对齐卡点配效"), ps.current(!0)), ee(
        i.summaryZh ?? i.messageZh ?? (i.ok ? "已完成帧对齐卡点配效。" : "卡点配效未执行。")
      );
    } finally {
      di(!1);
    }
  }, [V, e, zn, l]), ad = b.useCallback(
    (t, i, p, y) => {
      l.updateClipInspectParam(t, i, p), e?.patchMotionElement && y && e.patchMotionElement({
        projectPath: V,
        sourceFilePath: y,
        clipId: t,
        targetId: i,
        operation: "set-const",
        payload: { value: p }
      });
    },
    [V, e, l]
  ), rd = b.useCallback((t) => l.toggleTrackSolo(t), [l]), cd = b.useCallback((t) => l.toggleTrackMute(t), [l]), ld = b.useCallback((t) => l.toggleTrackLock(t), [l]), dd = b.useCallback((t) => l.toggleTrackHidden(t), [l]), ud = b.useCallback((t) => l.isolateTrackVisibility(t), [l]), pd = b.useCallback(() => l.showAllHiddenTracks(), [l]), hd = b.useCallback((t) => l.toggleClipEnabled(t), [l]), md = b.useCallback(() => {
    l.addVideoTrack();
  }, [l]), fd = b.useCallback(() => {
    l.addAudioTrack();
  }, [l]), gd = b.useCallback(
    (t, i) => {
      l.insertMediaClip(t, i);
    },
    [l]
  ), yd = b.useCallback(
    (t, i, p) => {
      l.upsertSubtitleCue(t, i, p);
    },
    [l]
  ), vd = b.useCallback(() => l.beginHumanTimelineTransaction(), [l]), bd = b.useCallback(() => {
    l.endHumanTimelineTransaction();
  }, [l]), Id = b.useMemo(() => {
    const t = (A.assetReferences ?? []).map((y) => `${y.id}:${y.name}:${y.referenceUris.join(",")}`).join("|"), i = Ns(A), p = i.map((y) => {
      const I = (y.id === (A.activeTimelineId ?? i[0]?.id) ? A.tracks : y.tracks).map((P) => `${P.id}:${P.clips.map((R) => `${R.id}@${R.mediaRef.uri}`).join(",")}`).join(";");
      return `${y.id}:${y.name}:${I}`;
    }).join("||");
    return `${A.revision}\0${t}\0${p}`;
  }, [A.revision, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId]), kd = b.useMemo(() => {
    const t = /* @__PURE__ */ new Set();
    for (const i of A.assetReferences ?? [])
      for (const p of i.referenceUris)
        t.add(p);
    return t;
  }, [A.assetReferences]), ho = b.useCallback((t = !0) => {
    if (!e?.listProjectResources) return;
    const i = Ie.current, p = l.getSnapshot().project.id, y = ++qn.current;
    Ys((g) => {
      const I = g.scopeKey === i, P = I ? g.items : Fe, R = I ? g.truncated : !1, M = t || g.loading || !I || g.items.length === 0;
      return I && g.items === P && g.truncated === R && g.loading === M && g.error === null ? g : {
        scopeKey: i,
        items: P,
        truncated: R,
        loading: M,
        error: null
      };
    }), e.listProjectResources({ projectId: p }).then((g) => {
      y !== qn.current || Ie.current !== i || l.getSnapshot().project.id !== p || g.projectId !== p || Ys((I) => {
        const P = I.scopeKey === i ? I.items : Fe, R = Rh(P, g.items);
        return I.scopeKey === i && I.items === R && I.truncated === g.truncated && I.loading === !1 && I.error === null ? I : {
          scopeKey: i,
          items: R,
          truncated: g.truncated,
          loading: !1,
          error: null
        };
      });
    }).catch((g) => {
      y !== qn.current || Ie.current !== i || Ys((I) => ({
        scopeKey: i,
        items: I.scopeKey === i ? I.items : Fe,
        truncated: !1,
        loading: !1,
        error: g instanceof Error ? g.message : String(g)
      }));
    });
  }, [e, l]), wt = b.useCallback(
    (t = !1) => {
      if (e?.listProjectResources) {
        if (xt.current && (clearTimeout(xt.current), xt.current = null), t) {
          ho(!0);
          return;
        }
        xt.current = setTimeout(() => {
          xt.current = null, ho(!1);
        }, 120);
      }
    },
    [e, ho]
  ), ps = b.useRef(wt);
  ps.current = wt, b.useEffect(() => () => {
    xt.current && (clearTimeout(xt.current), xt.current = null);
  }, []);
  const qi = b.useRef(null);
  b.useEffect(() => {
    if (!e?.listProjectResources) return;
    const t = qi.current !== Pe;
    if (qi.current = Pe, t) {
      Ys(
        (i) => i.scopeKey === Pe ? i : {
          scopeKey: Pe,
          items: Fe,
          truncated: !1,
          loading: !1,
          error: null
        }
      ), wt(!0);
      return;
    }
    wt(!1);
  }, [
    e,
    Pe,
    Id,
    wt
  ]);
  const Sd = b.useMemo(() => {
    if (e?.listProjectResources) return Fe;
    const t = /* @__PURE__ */ new Map(), i = Ns(A), p = A.activeTimelineId ?? i[0]?.id, y = (g) => {
      const I = Rs[g];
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
          const H = R.mediaRef.kind === "audio" ? "audio" : R.mediaRef.kind === "image" ? "image" : "video";
          t.set(M, {
            id: `res_${M}`,
            filePath: M,
            uri: M,
            name: R.name,
            mediaKind: H,
            category: H,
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
  }, [e, A.assetReferences, A.timelines, A.tracks, A.activeTimelineId, A.updatedAt, Rs]), Cd = e?.listProjectResources ? Ms.scopeKey === Pe ? Ms.items : Fe : Sd, Pd = b.useCallback(
    () => Wn((t) => !t),
    []
  ), Td = b.useCallback(
    () => Wn(!1),
    []
  ), Md = b.useCallback(() => {
    wt(!0);
  }, [wt]), Rd = X(() => {
    eo().then(() => {
      wt(!0);
    });
  }), xd = b.useCallback(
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
          const H = M.settings.fps, $ = P ? "audio" : "video", Z = M.tracks.filter(
            (fe) => fe.kind === $
          )[1] ?? (P ? l.addAudioTrack() : l.addVideoTrack()), he = Z.clips.reduce(
            (fe, ae) => Math.max(
              fe,
              ae.timelineStart.value + ae.sourceRange.duration.value
            ),
            0
          );
          l.moveClip(
            N,
            Z.id,
            de(he, H)
          );
        }
        return t.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(t.playbackUrl) && en([[p, t.playbackUrl]]), !0;
      } catch {
        return !1;
      }
    },
    [l, en]
  ), Bd = b.useCallback(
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
  ), _d = b.useCallback(
    async (t) => {
      !e?.revealProjectResource || !t.filePath || await e.revealProjectResource(t.filePath);
    },
    [e]
  );
  return /* @__PURE__ */ ge.jsxs(
    "div",
    {
      ref: te,
      className: `workbench-root aio-workbench-root ${L.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: j.layoutStyle,
      "data-theme": ve,
      "data-locale": G,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String(L.embedBotChat),
      "data-resizing": String(j.isResizing),
      "data-expanded-zone": j.expandedZone,
      "data-pro-inspector-open": String(re),
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ ge.jsx(
          Hp,
          {
            projectName: A.name,
            locale: G,
            carrierMode: s,
            linkedGroupLabel: Go ?? (Te.length > 0 ? `Orca 协作群 · ${Te.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: ic?.displayName ?? null,
            splitCompareOpen: ct,
            pluginProposalsOpen: mt,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: Ne,
            activeBotCount: oc,
            pendingProposalCount: xs.length,
            pendingNeedsMeCount: Kt.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: se,
            githubPopoverOpen: je,
            systemPopoverOpen: st,
            projectMenuOpen: Ve,
            onRenameProject: xc,
            onToggleProjectMenu: wc,
            onToggleOrcaPopover: Bc,
            onToggleGitHubPopover: _c,
            onToggleSplitCompare: Ki,
            onTogglePluginProposals: Ac,
            onOpenExportModal: Ec,
            onToggleLocale: jc,
            onToggleSystemPopover: Oc
          }
        ),
        !L.embedBotChat && /* @__PURE__ */ ge.jsx(
          Du,
          {
            open: mt,
            locale: G,
            pendingPatches: xs,
            pendingNeedsMeCards: Kt,
            activeExecutionPlan: O.activeExecutionPlan,
            conflictSessions: Pi,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: Ti,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: ct ? so?.patchId ?? null : null,
            activeCompareCandidateId: ct ? Ts?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Ko,
            onClose: () => Qt(!1),
            onAcceptPatch: Li,
            onRejectPatch: (t) => {
              l.rejectBotPatch(t), Ut === t && vt(null);
            },
            onToggleComparePatch: (t) => {
              Lt(null), ct && Ut === t ? Ye(!1) : (vt(t), Ye(!0));
            },
            onSelectNeedsMeOption: As,
            onFreeformNeedsMeReply: Fi,
            onToggleSplitCompareCandidate: (t, i) => {
              ct && Ts?.candidateId === t ? (Ye(!1), Lt(null)) : (vt(null), Lt({ candidateId: t, patch: i }), Ye(!0));
            },
            onToggleAutoApprovePolicy: (t) => {
              l.updateAutoApprovePolicy({
                mode: t ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: t ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Hi
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Uu,
          {
            open: se,
            locale: G,
            projectName: A.name,
            orcaHostProbe: Ne,
            orcaConnection: A.orcaConnection,
            orcaGroupTitle: zo,
            discoveredBots: ke,
            boundProjectPath: V,
            probing: bi,
            onClose: () => Ee(!1),
            onRecheckHost: co,
            onOpenOrcaApp: ro,
            onImportTeam: () => {
              Ee(!1), ao("import-group");
            },
            onBindAndWatchProject: lo,
            onCopyText: zt
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Lu,
          {
            open: Ve,
            locale: G,
            boundProjectPath: V,
            projects: Nt,
            loading: Fs,
            statusMessage: Ii,
            onClose: () => _e(!1),
            onOpenNativeDialog: e?.openProjectFile ? uo : void 0,
            onNewProject: e?.newProject ? Di : void 0,
            onSaveProject: e?.saveProjectFile ? () => po() : void 0,
            onOpenKnownProject: Sc
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Fu,
          {
            open: je,
            locale: G,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(V) ? null : V,
            projectId: A.id,
            projectName: A.name,
            activeTimelineName: Ui(),
            accountContext: U,
            accountLoading: q,
            versionHistory: ne,
            historyLoading: ie,
            autoCheckpointEnabled: le,
            busy: qr,
            statusMessage: Qr,
            onClose: () => Be(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ic : void 0,
            onRefreshContext: ws,
            onCopyText: zt,
            onOpenExternalUrl: (t) => {
              e?.openExternalGitHubUrl?.(t);
            },
            onToggleAutoCheckpoint: we,
            onRollbackVersion: Pc,
            onRunAction: Mc
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Hu,
          {
            open: st,
            locale: G,
            revision: A.revision,
            invariantsValid: O.invariants.valid,
            boundProjectPath: V,
            diagnostics: Zr,
            statusNote: Ii,
            onClose: () => ze(!1),
            onOpenProjectFile: e?.openProjectFile ? uo : void 0,
            onNewProject: e?.newProject ? Di : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => po() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => po(!0) : void 0,
            onOpenModelSettings: () => Qs(!0)
          }
        ),
        /* @__PURE__ */ ge.jsxs(
          "div",
          {
            className: `aio-main-stage ${L.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              L.embedBotChat && /* @__PURE__ */ ge.jsx(
                Kp,
                {
                  canUndoChatActions: Nc,
                  onUndoChatActions: $c,
                  onAdoptChatActions: Dc,
                  onConfirmChatMedia: Uc,
                  onConfirmAllChatMedia: Lc,
                  teamLiveStatus: O.teamLiveStatus,
                  locale: G,
                  demoBusy: Gr,
                  demoStatusMessage: zr,
                  pendingPatches: xs,
                  takeProposals: tc,
                  activeComparePatchId: ct ? so?.patchId ?? null : null,
                  activeCompareCandidateId: ct ? Ts?.candidateId ?? null : null,
                  guardrailMessage: Vr,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger ?? Fe,
                  vaultRecords: Fr,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Xn : void 0,
                  activeExecutionPlan: O.activeExecutionPlan,
                  pendingNeedsMeCards: Kt,
                  conflictSessions: Pi,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: Ti,
                  rolledBackAuditIds: ec,
                  roomTitle: Go,
                  orcaGroupTitle: zo,
                  roomMode: Te.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ne?.runtimeReachable,
                  discoveredBots: ke,
                  defaultResponderBotId: De,
                  roomMessages: no.messages,
                  harnessManifest: hc,
                  continueInOrcaNote: dr,
                  orcaDispatchFeedback: An,
                  projectName: A.name,
                  environments: pr,
                  activeEnvironmentId: Me,
                  onSelectEnvironment: Fc,
                  installedEngines: En,
                  loadingEngines: fr,
                  engineModels: On,
                  loadingModels: gr,
                  selectedAgentId: yt,
                  selectedModelId: $t,
                  selectedEffort: Cs,
                  onSelectEngine: Hc,
                  onSelectModel: Kc,
                  onSelectEffort: Gc,
                  memberSessions: vr,
                  memberSessionsByBot: Qo,
                  inspectedSessionBotId: Qe,
                  activeSessionId: as,
                  loadingSessions: kr,
                  onOpenSessionsPopover: Zc,
                  onSelectSessionMember: zc,
                  onLoadMemberSessions: Gi,
                  onReadMemberSessionHistory: e?.readMemberSessionHistory ? Vc : void 0,
                  onSelectSession: Wc,
                  onCreateNewSession: qc,
                  onRenameSession: Qc,
                  mentionOnlyMode: Vs,
                  onToggleMentionOnlyMode: Jc,
                  onSteerNowMessage: Xc,
                  onResolveRuntimeApproval: Yc,
                  onRecoverFailedMessage: el,
                  onOpenRoleSoulEditor: tl,
                  queuedFollowUps: Mr,
                  nativeFollowUp: Te.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: sl,
                  onOpenManageBotsDrawer: nl,
                  onOpenImportOrcaGroupWizard: ol,
                  onOpenCreateTeamTemplateWizard: il,
                  onContinueInOrca: al,
                  canRetryOrcaReply: rl,
                  onRetryOrcaReply: cl,
                  onRetryOrcaDispatch: ll,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: dl,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Ko,
                  onUpsertNeedsMeCard: tr,
                  onDismissNeedsMeCard: sr,
                  onInterruptTurn: ul,
                  onQueueFollowUp: pl,
                  onRunFourBotDemo: hl,
                  onSendInstruction: ml,
                  defaultAestheticScopeTag: Ni,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? fl : void 0,
                  onSubmitTasteCorrection: gl,
                  onDirectExportFromAesthetic: yl,
                  onLocalizedClipRedo: vl,
                  onAcceptPatch: bl,
                  onRetryPatch: Il,
                  onRejectPatch: kl,
                  onToggleComparePatch: Sl,
                  onPromoteTakeProposal: Cl,
                  onChangePermissionMode: Pl,
                  onUpdateBudgetCap: Tl,
                  onTriggerDemoCostApproval: Ml,
                  onTriggerDemoConflict: Rl,
                  onTriggerDemoBudgetCap: xl,
                  onSelectNeedsMeOption: Bl,
                  onFreeformNeedsMeReply: _l,
                  onToggleSplitCompareCandidate: wl,
                  onToggleAutoApprovePolicy: Al,
                  onRollbackConflictAudit: El,
                  shotRoutingPreview: Or,
                  onOpenModelSettings: jl,
                  virtualGroupRelayStatus: Un,
                  onStopTeamCollaboration: Ol,
                  onTriggerShotRoutingPreview: Nl,
                  nativeNeedMeSnapshots: an,
                  nativeNeedMeErrors: ac,
                  onResolveNativeNeedMe: cc,
                  onAuthorizeIntermediateMedia: lc,
                  onAddIntermediateMediaToTimeline: pc,
                  projectFilePath: V,
                  unavailableIntermediateMediaKeys: rc,
                  onResolveIntermediateMedia: e?.resolveChatIntermediateMedia ? dc : void 0,
                  onRefreshBrokenMedia: e?.resolveChatIntermediateMedia ? uc : void 0
                }
              ),
              L.embedBotChat && j.expandedZone === "none" && /* @__PURE__ */ ge.jsx(
                Io,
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
              /* @__PURE__ */ ge.jsx(
                Gp,
                {
                  locale: G,
                  embedBotChat: L.embedBotChat,
                  project: A,
                  activeClip: Jr,
                  auditioning: !!Yn,
                  activeGraph: Si,
                  playbackUrls: Rs,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  resolveMediaPlaybackUrlDetail: e?.resolveMediaPlaybackUrlDetail,
                  onInvalidatePlaybackUrl: Kr,
                  previewProxyStatusByUri: Hr,
                  projectFilePath: V,
                  luts: A.luts,
                  playhead: A.playhead,
                  subscribePlayhead: l.subscribePlayhead,
                  getPlayhead: l.getPlayhead,
                  isPlaying: Js,
                  canUndo: O.canUndo,
                  canRedo: O.canRedo,
                  cursorsHidden: Dt,
                  splitCompareOpen: ct,
                  splitPositionPct: Ur,
                  comparePatch: so,
                  isExpanded: j.expandedZone === "preview",
                  onToggleExpand: j.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? $l : void 0,
                  onOpenProject: e?.openProjectFile ? zi : void 0,
                  onGenerateFirstShot: Dl,
                  onTogglePlay: Ul,
                  onUndo: Vi,
                  onRedo: Zi,
                  onToggleCursorsHidden: Ll,
                  onToggleSplitCompare: Ki,
                  onChangeSplitPosition: Lr,
                  onOpenEditingRoom: Yl,
                  viralityReport: ri,
                  viralityOverlayOpen: ai,
                  onToggleViralityOverlay: Wi
                }
              ),
              re && j.expandedZone === "none" && /* @__PURE__ */ ge.jsx(
                Io,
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
              /* @__PURE__ */ ge.jsx(
                Ku,
                {
                  generationCard: /* @__PURE__ */ ge.jsx(
                    zp,
                    {
                      project: A,
                      clip: bt,
                      focusPrompt: Re,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Vn,
                      quote: e?.falQuote,
                      run: Xr,
                      adopt: (t) => {
                        const i = l.adoptFalTake(t);
                        return i && Oe(!1), i;
                      },
                      audition: (t, i) => {
                        Oe(!1), qe({ clipId: t, takeId: i }), l.selectClip(t);
                        const p = Ds(l.getSnapshot().project);
                        p && l.scrubPlayhead(p.timelineStart);
                      },
                      openSettings: () => Qs(!0)
                    }
                  ),
                  locale: G,
                  connectedMemberCount: Te.filter((t) => !t.paused).length,
                  open: re,
                  project: A,
                  activeClip: bt,
                  activeGraph: Si,
                  luts: A.luts,
                  onToggleOpen: () => Ae((t) => !t),
                  onUpdateColorGrade: (t, i, p) => l.updateColorGrade(t, i, p),
                  onUpdateLut3d: (t, i, p, y) => l.updateLut3d(t, i, p, y),
                  onUpdateVisualBible: (t) => l.updateVisualBible(t),
                  onOpenBrandKitModal: () => oi(!0),
                  onOpenViralityModal: td,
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
                  manimProbe: cr,
                  onApplyMathExplainer: (t, i) => {
                    l.applyMathExplainerScene(t, i);
                  },
                  onClearMathExplainer: (t) => {
                    l.clearMathExplainerScene(t);
                  },
                  onUpdateSubtitleCue: (t, i, p) => {
                    l.upsertSubtitleCue(t, i, p);
                  },
                  onPatchMotionParam: ad
                }
              )
            ]
          }
        ),
        j.expandedZone === "none" && /* @__PURE__ */ ge.jsx(
          Io,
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
        /* @__PURE__ */ ge.jsx(
          Vp,
          {
            onImportMedia: e?.importMediaFiles ? Hl : void 0,
            importingMedia: hi,
            locale: G,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            subscribePlayhead: l.subscribePlayhead,
            getPlayhead: l.getPlayhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: Bs,
            botActions: sc,
            choreoEnteringTargets: O.choreoEnteringTargets,
            choreoPendingTargetIds: O.choreoPendingTargetIds,
            choreoActiveTargetId: O.choreoActiveTargetId,
            choreoRevealedTargetIds: O.choreoRevealedTargetIds,
            isPlaying: Js,
            isHumanTimelineDragging: O.isHumanTimelineDragging,
            cursorsHidden: Dt,
            onFlushBotChoreography: Fl,
            canUndo: O.canUndo,
            canRedo: O.canRedo,
            lastTimelineError: O.lastTimelineError,
            nowMs: to,
            trackDensity: j.trackDensity,
            onChangeTrackDensity: j.setTrackDensity,
            isExpanded: j.expandedZone === "timeline",
            onToggleExpand: j.toggleExpandTimeline,
            onSelectClip: Kl,
            onScrubPlayhead: Gl,
            onSplitAtPlayhead: zl,
            onSplitClipAtFrame: Vl,
            onMoveClip: Zl,
            onTrimClip: Wl,
            onRippleDeleteClip: ql,
            onCloseTrackGaps: Ql,
            onSnapCutsToBeats: Jl,
            onToggleTrackSolo: rd,
            onToggleTrackMute: cd,
            onToggleTrackLock: ld,
            onToggleTrackHidden: dd,
            onIsolateTrackVisibility: ud,
            onShowAllHiddenTracks: pd,
            onToggleClipEnabled: hd,
            onAddVideoTrack: md,
            onAddAudioTrack: fd,
            onInsertMediaClip: gd,
            onUpsertSubtitleCue: yd,
            onUndo: Vi,
            onRedo: Zi,
            onBeginTimelineTransaction: vd,
            onEndTimelineTransaction: bd,
            onSwitchTimeline: (t) => {
              Oe(!1), qe(void 0), l.switchTimeline(t);
            },
            onCreateTimeline: () => {
              Oe(!1), qe(void 0);
              const t = Ns(l.getSnapshot().project).length;
              l.createTimeline({ name: `时间轴 ${t + 1}` });
            },
            onDuplicateTimeline: (t) => {
              Oe(!1), qe(void 0), l.duplicateTimeline(t);
            },
            onRenameTimeline: (t, i) => l.renameTimeline(t, i),
            onDeleteTimeline: (t) => {
              Oe(!1), qe(void 0), l.deleteTimeline(t);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? Cc : void 0,
            importingTimelineProject: Xe,
            onCutDeadAir: Xl,
            cuttingDeadAir: ot,
            onMultiAspectReframe: od,
            reframingTimeline: Gn,
            onScoreTimelineSfx: id,
            scoringTimelineSfx: zn
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Zp,
          {
            presence: Bs,
            containerRef: te,
            hidden: Dt,
            nowMs: to,
            activeTargetId: O.choreoActiveTargetId
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Gu,
          {
            open: Zn,
            scopeKey: Pe,
            locale: G,
            items: Cd,
            loading: Ms.loading,
            truncated: Ms.truncated,
            errorMessage: Ms.error,
            assetReferenceUris: kd,
            onToggleOpen: Pd,
            onClose: Td,
            onRefresh: e?.listProjectResources ? Md : void 0,
            onImportMedia: e?.importMediaFiles ? Rd : void 0,
            onAddToTimeline: xd,
            onSetAsReferenceAsset: Bd,
            onRevealInFinder: e?.revealProjectResource ? _d : void 0
          }
        ),
        /* @__PURE__ */ ge.jsx(
          zu,
          {
            hostAdapter: e,
            project: A,
            open: Ln,
            initialFormat: $r,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: l.exportProvider,
            onClose: () => Fn(!1),
            onPlanExport: Rc
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Vu,
          {
            open: Br,
            locale: G,
            activeClip: bt,
            playhead: A.playhead,
            applying: Hn,
            statusMessage: jr,
            onClose: () => ni(!1),
            onApplySurgicalEdit: nd
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Zu,
          {
            open: _r,
            locale: G,
            project: A,
            boundProjectPath: V,
            hostAdapter: e,
            onClose: ed,
            onApplyUpdatedProject: (t, i) => {
              l.applyWave4Project(t, i);
            },
            onRefreshResources: () => {
              ps.current(!0);
            }
          }
        ),
        /* @__PURE__ */ ge.jsx(
          Wu,
          {
            open: wr,
            locale: G,
            project: A,
            boundProjectPath: V,
            hostAdapter: e,
            report: ri,
            overlayOpen: ai,
            onToggleOverlay: Wi,
            onReportUpdated: Er,
            onApplyUpdatedProject: (t, i) => {
              l.applyWave4Project(t, i);
            },
            onClose: sd
          }
        ),
        /* @__PURE__ */ ge.jsx(
          qu,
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
              ee(
                `已更新模型池配置：共勾选 ${i.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (t) => {
              const i = l.updateBudgetGuard(t);
              ee(
                `已保存三档额度上限：单次 $${i.runCostCapUsd.toFixed(2)} / 工程 $${i.projectCostCapUsd.toFixed(2)} / 周期 $${i.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: zt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Xs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? $i : void 0
          }
        ),
        L.embedBotChat && /* @__PURE__ */ ge.jsx(
          Qu,
          {
            open: kn,
            locale: G,
            discoveredBots: ke,
            defaultResponderBotId: De,
            probeDurationMs: xr,
            refreshing: bi,
            statusMessage: Va,
            statusTone: Za,
            handoffPromptText: Wa,
            autoExpandPrompt: ar,
            hostOffline: Ne !== null && (Ne.status === "installed_not_running" || Ne.status === "not_installed"),
            mcpInstallFailedBotIds: qa,
            onClose: () => Sn(!1),
            onRefresh: Gt,
            onAuthorizeBot: xi,
            onEnsureBotVideoStudioMcp: mc,
            onSetDefaultLead: Ai,
            onProposeNewBot: vc,
            onCopyPrompt: zt,
            onOpenRoleSoulEditor: (t, i) => {
              Sn(!1), ei(t ?? De ?? null), Yo(i ?? "soul"), Dn(!0);
            }
          }
        ),
        L.embedBotChat && /* @__PURE__ */ ge.jsx(
          Ju,
          {
            open: Cr,
            locale: G,
            initialTab: Pr,
            bots: ke.filter((t) => t.origin === "orca_real_bot"),
            activeBotId: Tr ?? De,
            environmentId: Me,
            onClose: () => Dn(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        L.embedBotChat && /* @__PURE__ */ ge.jsx(
          Xu,
          {
            open: Pn,
            initialTab: Qa,
            locale: G,
            provisioningMode: Rt,
            existingGroups: Lo,
            discoveredBots: ke,
            loadingGroups: Xa,
            busy: Ya,
            provisioningResult: Mn,
            statusMessage: nr,
            statusTone: or,
            errorMessage: rr,
            autoExpandPrompt: ir,
            onClose: () => Uo(!1),
            onRefreshGroups: _i,
            onImportGroup: fc,
            onProvisionTemplate: gc,
            onRefreshTemplateStatus: yc,
            onCopyGuidedSetup: zt,
            onOpenOrcaApp: $i
          }
        )
      ]
    }
  );
}
const Oh = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "dbb6451a1917b8a95235d883d67fcd4cd4a276af",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: ju
});
function Nh(m, e) {
  const s = Od.createRoot(m);
  return s.render(Xi.createElement(Sa, e)), {
    rerender(n) {
      s.render(Xi.createElement(Sa, n));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  Uh as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Lh as ActiveStudioSessionPointerSchema,
  Qm as AestheticScoreBadge,
  Lm as AestheticTasteFeedbackPopover,
  Fh as BANNED_TEAM_JARGON_TOKENS,
  et as BOT_ROLE_DEFAULTS,
  Hh as BUILTIN_DIRECTOR_SKILL_IDS,
  Kh as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  eu as BotActionEventSchema,
  Gh as BotDrivenParameterPatchSchema,
  Yd as BotPresenceStateSchema,
  zh as BuiltinDirectorSkillIdSchema,
  Vh as CLIP_TRANSITION_PRESET_IDS,
  Hm as COMMERCIAL_MOTION_TEMPLATES,
  Km as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Zh as ClipTransitionPresetIdSchema,
  _a as ClipTransitionSchema,
  Wh as CollaborationRoomStateSchema,
  Na as CommercialMotionBaseParamsSchema,
  Oa as CommercialMotionTemplateIdSchema,
  qh as DEFAULT_FAL_MODEL_CATALOG,
  _o as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Qh as DEFAULT_POSTPROCESSING_STACK,
  Jh as DIRECTOR_SKILLS_CATALOG,
  Xh as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Yh as DirectorSkillCatalogEntrySchema,
  em as DirectorSkillUpstreamSourceSchema,
  su as GitHubBindingStateSchema,
  tm as GitHubBotActionRequestSchema,
  sm as MATH_EXPLAINER_TEMPLATES,
  nm as MATH_EXPLAINER_TEMPLATE_IDS,
  om as MIT_GL_TRANSITION_MANIFEST,
  Gm as MOTION_3D_PRESETS,
  im as MOTION_3D_PRESET_IDS,
  Wd as MathExplainerSceneSchema,
  Ud as Motion3DPresetIdSchema,
  xa as Motion3DSceneSchema,
  Zp as MultiBotCursorLayer,
  Iu as NeedsMeDecisionCardSchema,
  Tu as ORCA_PLUGIN_INSTALL_COMMAND,
  ju as OVS_CORE_SCHEMA_VERSION,
  am as OrcaBotServerInfoSchema,
  rm as OrcaHostProbeResultSchema,
  cm as OrcaHostProbeResultV2Schema,
  lm as PRESET_VIDEO_TEAM_TEMPLATES,
  zm as PROGRAMMATIC_MOTION_TEMPLATES,
  dm as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  um as PluginSidebarCockpitStateSchema,
  pm as PostprocessingStackSchema,
  Qd as ProgrammaticMotionParamsSchema,
  hm as ProgrammaticMotionSceneSchema,
  qd as ProgrammaticMotionTemplateIdSchema,
  hs as ProjectDocumentSchema,
  mm as ProjectVisualBibleSchema,
  fm as ProposeNewStudioBotResultSchema,
  gm as ReadMemberSessionHistoryInputSchema,
  ym as ReadMemberSessionHistoryResultSchema,
  vm as StudioBotCapabilityRecordSchema,
  bm as StudioCarrierModeSchema,
  Im as StudioHostCapabilitiesSchema,
  pn as TEAM_CREATION_HANDOFF_HINT_ZH,
  km as TeamProvisioningError,
  Sm as TeamProvisioningResultSchema,
  Cm as TimelineSequenceSchema,
  Oh as VENDOR_PROVENANCE,
  Jm as VisualTreatmentCard,
  Sa as WorkbenchApp,
  Ph as WorkbenchStore,
  Xd as applyConfirmedBotPatchToProject,
  au as applyTimelineEditProposalInProject,
  Pm as assertSafeCliBotRef,
  sa as buildGuidedGroupSetupPayload,
  Tm as buildMultiBotCollabPrompt,
  wu as buildSanitizedOfferCommand,
  Ru as buildSingleBotCreationPromptZh,
  xu as buildSingleBotCreationTargetHintZh,
  _u as buildTeamCreationBotPromptZh,
  Mm as classifyStudioBotLinkState,
  Ot as createBuiltinLocalPerspectiveBots,
  Ct as createDefaultCollaborationRoomState,
  Mu as createDefaultHarnessManifest,
  Rm as createDefaultPostprocessingStack,
  xm as createInitialProject,
  de as createRationalTime,
  Pu as createStudioHostCapabilities,
  Ge as createTimeRange,
  Ca as createTimelineInProject,
  Ra as deleteTimelineInProject,
  Pa as duplicateTimelineInProject,
  Jd as fromBridgeV1ApplyBotPatch,
  Bm as fromBridgeV1GitHubSyncAction,
  Tt as getActiveTimelineId,
  _m as getDirectorSkillById,
  wm as getDirectorSkillsForRole,
  Am as getMitTransitionManifestEntry,
  fp as getMotion3DPreset,
  Ap as getProgrammaticMotionTemplate,
  Ns as getProjectTimelines,
  Vd as importTimelinesIntoProject,
  ou as inspectTimelineForProject,
  Fp as isBotPresenceActive,
  Em as isBuiltinDirectorSkillId,
  Vm as listCommercialMotionTemplates,
  jm as listMitTransitionPresets,
  Zm as listMotion3DPresets,
  Wm as listProgrammaticMotionTemplates,
  Om as matchExplicitDirectorSkillIdInText,
  Nh as mountWorkbenchUi,
  iu as proposeTimelineEditInProject,
  Ma as renameTimelineInProject,
  Xm as resolveActiveClipTransitionAtPlayhead,
  Ym as resolveClipCommercialMotion,
  Su as routeRoomMessage,
  Nm as sanitizeSafeCliBotRef,
  $m as searchOfflineFalModels,
  uu as selectModelForShot,
  Ta as switchTimelineInProject,
  Je as syncActiveTimelineSnapshot,
  Dm as toBridgeV1Snapshot,
  St as validateProjectInvariants
};
