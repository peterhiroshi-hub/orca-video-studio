/* Bundled offline from IcestoneTech/video-studio-core@b5edc263317d38f5d80a1dbc6ab26d5e50ce6a2b (@ovs/workbench-ui) */
import { r as f, j as me, c as Fc, R as Jn } from "./react-vendor.js";
import { getActiveTimelineId as pt, aG as Lo, D as Zo, syncActiveTimelineSnapshot as Le, createTimelineInProject as Ci, getProjectTimelines as Fo, duplicateTimelineInProject as Si, switchTimelineInProject as ki, renameTimelineInProject as Pi, deleteTimelineInProject as Ti, createTimeRange as Oe, ClipSchema as Yt, S as Uc, B as es, aH as Hc, M as Mi, createRationalTime as re, aI as Ri, aJ as xi, v as ut, aK as Ct, o as _i, t as Gc, aL as Kc, createBlankStudioProject as Vc, ProjectDocumentSchema as qt, AssetReferenceSchema as Mo, l as Zc, aM as zc, aN as Wc, importTimelinesIntoProject as qc, aO as Qc, MathExplainerSceneSchema as Jc, e as Xc, d as Yc, aP as el, _ as Ve, af as tl, aQ as sl, aR as ol, aS as nl, aT as il, a as al, aU as rl, aV as cl, aW as ll, aX as dl, a7 as Xn, aE as ul, ab as pl, aY as hl, ah as Uo, aZ as ml, a_ as gl, a4 as fl, a$ as vl, b0 as Yn, b1 as bl, b2 as Ro, b3 as yl, b4 as Il, b5 as Cl, b6 as Sl, b7 as kl, a9 as Ot, parseOvsActionsFromReply as js, orcaHistoryFingerprint as Os, b8 as bt, b9 as xo, extractFallbackLocalMediaActionsFromReply as _o, ba as Pl, bb as Ho, routeRoomMessage as Tl, ac as Ml, bc as Us, bd as Rl, a8 as ei, ar as xl, aa as _l, be as Al, bf as Bl, bg as El, bh as wl, bi as jl, bj as ti, ai as Ol, bk as Ds, extractRawMentionHandles as Dl, O as Nl } from "./core-schema.js";
import { bl as xu, bm as _u, bn as Au, BUILTIN_DIRECTOR_SKILL_IDS as Bu, bo as Eu, bp as wu, BuiltinDirectorSkillIdSchema as ju, X as Ou, bq as Du, br as Nu, ax as $u, bs as Lu, DIRECTOR_SKILLS_CATALOG as Fu, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Uu, DirectorSkillCatalogEntrySchema as Hu, DirectorSkillUpstreamSourceSchema as Gu, bt as Ku, MATH_EXPLAINER_TEMPLATES as Vu, MATH_EXPLAINER_TEMPLATE_IDS as Zu, x as zu, bu as Wu, bv as qu, bw as Qu, bx as Ju, aF as Xu, by as Yu, bz as ep, c as tp, bA as sp, bB as op, bC as np, bD as ip, bE as ap, bF as rp, bG as cp, TimelineSequenceSchema as lp, bH as dp, as as up, bI as pp, bJ as hp, createInitialProject as mp, bK as gp, getDirectorSkillById as fp, getDirectorSkillsForRole as vp, E as bp, isBuiltinDirectorSkillId as yp, bL as Ip, matchExplicitDirectorSkillIdInText as Cp, bM as Sp, aw as kp, am as Pp } from "./core-schema.js";
import { I as $l, W as Ai, D as Ns, d as si, e as Ll, f as Fl, P as Ul, O as Hl, g as Gl, G as Kl, S as Vl, h as Zl, E as zl, i as Wl, j as ql, T as Ql, k as Jl, l as Xt, m as Xl } from "./workbench-modals.js";
import { A as Mp } from "./workbench-modals.js";
import { D as Yl, q as ed, s as td, v as sd, t as od, u as nd, w as id, x as ad, y as rd, A as cd, B as ld, z as dd, E as ud, F as pd, G as Bi, H as bs, I as Go, J as Ei, K as Hs, j as hd, k as wi, m as ji, l as Oi, T as Qt, L as Di, O as md, Q as oi, R as ni, S as gd, U as Gs, V as ii, X as ai, Y as ri, Z as ci, _ as fd, $ as vd, a0 as bd, a1 as yd, a2 as Id, a3 as Cd, a4 as Sd, a5 as Ao, a6 as kd, a7 as Pd, a8 as Td, a9 as Md, n as Rd } from "./ovs-engines.js";
import { o as xp, aa as _p, M as Ap, P as Bp, ab as Ep, ac as wp, ad as jp } from "./ovs-engines.js";
import { r as xd, p as _d, b as Ko, g as Ad, B as Bd, d as Bo, e as Eo, h as fs, i as Ed, j as wd, m as jd, k as Od, A as Dd, l as Nd, n as wo, P as $d, F as Ld, o as Fd, M as Ud, q as Hd } from "./workbench-components.js";
import { s as Dp, V as Np, t as $p, v as Lp } from "./workbench-components.js";
const li = "ovs.webgpu-compositor", di = "ovs.export-interop", ui = Yl.id, zo = {
  serializeProjectToOtio: id,
  validateOtioDocument: nd,
  exportProjectToFcpxml: od,
  validateFcpxmlDocument: sd,
  createDefaultLocalRenderSpec: td,
  planFfmpegRender: ed
}, Gd = [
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
function pi(h) {
  const e = h.list(), s = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = Gd.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = s.length, a = n > 0 ? "external_enhanced" : "builtin_ready", l = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : pd;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: i
  };
}
function Kd() {
  return {
    manifest: {
      id: li,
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
      const h = Date.now(), e = await _d(), s = Math.max(0, Date.now() - h);
      return {
        connectorId: li,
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
    async invoke(h) {
      return xd(h);
    }
  };
}
function Vd(h = zo) {
  return {
    manifest: {
      id: di,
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
        connectorId: di,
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
      return Ko(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function Zd(h = {}, e = {}) {
  const s = e.exportProvider ?? zo, t = new ad(h);
  return t.register(Kd()), t.register(Vd(s)), rd(t, e.aiProviders), t.register(new cd(e.aeBridge)), t.register(new ld()), t.register(new dd()), t.register(ud()), t;
}
function zd(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Bi(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Wd(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Bi(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Jt(h, e) {
  return JSON.stringify([h, e]);
}
function st(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function hi(h, e, s) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const l of h) {
    if (l.type !== "import_local_media") {
      t.push(l);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: m, title: p } = l, v = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? m : void 0,
      p
    ]), k = v(l.filePath);
    if (a.has(k)) continue;
    const b = e ? await e(l, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: l.filePath };
    if ("error" in b) {
      n.push(b.error);
      continue;
    }
    const y = v("pending" in b ? b.pending.filePath : b.filePath);
    a.has(y) || ("pending" in b ? i.push(b.pending) : t.push({ ...l, filePath: b.filePath })), a.add(k), a.add(y);
  }
  return { ready: t, pending: i, warnings: n };
}
class qd {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const t = new Set(s.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (st(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of s.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, t.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function Qd(h, e) {
  const s = [], t = [];
  for (const i of h) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      s.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? s.push({ action: i, media: n.media }) : t.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: s, warnings: t };
}
function hs(h, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: s } : t) };
}
function mi(h, e, s) {
  return xi.parse({ id: s, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Ni(h, e) {
  const s = (c) => Zo(c, e), t = (c, d) => {
    const m = Math.round((es(c) + es(d)) * e);
    return re(Math.max(d.value > 0 ? 1 : 0, m - s(c).value), e);
  }, i = (c) => ({
    startTime: s(c.startTime),
    duration: t(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: s(c.time),
    duration: c.duration && t(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: s(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return Le({
    ...h,
    playhead: s(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((d) => ({
        ...d,
        timelineStart: s(d.timelineStart),
        sourceRange: {
          startTime: s(d.sourceRange.startTime),
          duration: t(d.timelineStart, d.sourceRange.duration)
        },
        mediaRef: a(d.mediaRef),
        takes: d.takes.map((m) => ({ ...m, mediaRef: a(m.mediaRef) })),
        markers: d.markers.map(n),
        subtitleCues: d.subtitleCues.map((m) => ({ ...m, range: i(m.range) })),
        beatMarkers: d.beatMarkers.map((m) => ({ ...m, time: s(m.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function gi(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function $i(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Jd(h, e) {
  const s = (e ?? "").trim().toLowerCase();
  if (h === "video") {
    if (s === "trk_v1" || s === "v1") return "V1 主画面";
    if (s === "trk_v2" || s === "v2") return "V2 动效/HUD";
    const t = /^(?:trk_v|v)([1-9]\d*)$/.exec(s);
    return t ? `V${t[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (h === "audio") {
    if (s === "trk_a1" || s === "a1") return "A1 配乐 BGM";
    if (s === "trk_a2" || s === "a2") return "A2 音效 SFX";
    const t = /^(?:trk_a|a)([1-9]\d*)$/.exec(s);
    return t ? `A${t[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (h === "subtitle") {
    if (!e || s === "trk_s1" || s === "s1") return "S1 字幕";
    const t = /^(?:trk_s|s)([1-9]\d*)$/.exec(s);
    return t ? `S${t[1]} 字幕` : e;
  }
  return e ?? h;
}
function Li(h, e, s, t = !1) {
  const i = s ? h.tracks.find((n) => n.id === s) : h.tracks.find((n) => n.kind === e);
  if (s) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = $i(s);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!t)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function Xd(h, e) {
  try {
    if (Li(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function Yd(h, { action: e, media: s }, t) {
  const i = h.settings.fps, n = (y) => re(y, i), a = (y) => Math.round(es(y) * i), l = (y, M, A = 0) => y ?? (M === void 0 ? A : Math.round(M * i)), c = (y, M, A = !1) => {
    const P = Li(h, y, M, A);
    if (P) return { track: P, project: h };
    const w = M ?? (y === "subtitle" ? "trk_s1" : y === "audio" ? "trk_a1" : y === "video" ? "trk_v1" : `${t}_track`), j = Ri.parse({ kind: y, id: w, name: Jd(y, w) });
    return { track: j, project: { ...h, tracks: [...h.tracks, j] } };
  };
  if (e.type === "create_timeline") {
    const y = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, M = e.aspectRatio ? y[e.aspectRatio] : void 0, A = e.width ?? M?.[0], P = e.height ?? M?.[1];
    return {
      project: Ci(h, {
        name: e.name,
        settings: {
          ...A !== void 0 ? { width: A } : {},
          ...P !== void 0 ? { height: P } : {},
          ...e.fps !== void 0 ? { fps: e.fps } : {}
        },
        switchTo: e.switchTo
      })
    };
  }
  if (e.type === "duplicate_timeline" || e.type === "switch_timeline" || e.type === "rename_timeline" || e.type === "delete_timeline") {
    const y = Fo(h), M = (A) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const P = y.filter((w) => w.name === e.name);
        if (P.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (P.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${P.map((w) => w.id).join("、")}），请指定具体的 timelineId。`);
        return P[0].id;
      }
      if (A)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return pt(h);
    };
    return e.type === "duplicate_timeline" ? { project: Si(h, M(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: ki(h, M(!0)) } : e.type === "rename_timeline" ? { project: Pi(h, e.timelineId ?? pt(h), e.name) } : { project: Ti(h, M(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: y, width: M = h.settings.width, height: A = h.settings.height, fps: P = i } = e, w = P === i ? h : Ni(h, P);
    return { project: Le({ ...w, name: y ?? h.name, settings: { ...w.settings, width: M, height: A, fps: P } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const y = e.type === "add_shot_clip" ? e : void 0, M = y?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = y?.trackKind ?? (M && y ? h.tracks.find((u) => u.id === M)?.kind ?? $i(M) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), P = c(A, M, !!y?.trackKind);
    if (P.track.locked) throw new Error("轨道已锁定。");
    const w = s ? Math.floor(s.durationSeconds * i + 1e-6) : l(y?.durationFrames, y?.durationSec, 3 * i), j = Oe(n(0), n(Math.max(1, Math.round(w))));
    if (e.type === "import_local_media" && s) {
      const u = {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      };
      if (e.replaceTrack) {
        const z = Yt.parse({
          id: t,
          name: e.title ?? s.name ?? "素材",
          timelineStart: n(l(e.startFrame, e.startSec, 0)),
          sourceRange: j,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: u
        }), B = hs(P.project, P.track, []);
        return { project: bs(B, P.track.id, z), primary: z };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const z = gi(s.filePath), B = P.track.clips.find(
          (L) => gi(L.mediaRef.uri) === z
        );
        if (B) {
          const L = {
            ...B,
            name: e.title ?? s.name ?? B.name,
            sourceRange: j,
            mediaRef: { ...B.mediaRef, ...u }
          };
          return {
            project: hs(
              P.project,
              P.track,
              P.track.clips.map((U) => U.id === B.id ? L : U)
            ),
            primary: L,
            warning: `目标轨道 ${P.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${s.filePath}`
          };
        }
      }
    }
    const H = P.track.clips.reduce((u, z) => Math.max(u, a(z.timelineStart) + a(z.sourceRange.duration)), 0), $ = Yt.parse({
      id: t,
      name: e.title ?? y?.label ?? s?.name ?? "分镜",
      timelineStart: n(l(e.startFrame, e.startSec, H)),
      sourceRange: j,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: s ? {
        uri: s.filePath,
        kind: s.kind,
        mimeType: s.mimeType,
        availableRange: j,
        metadata: { width: s.width, height: s.height, fps: s.fps, codec: s.codec, hasAudio: s.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: y ? { storyboard: !0, label: y.label, notes: y.notes, prompt: y.prompt, colorTag: y.colorTag } : void 0,
      transitionIn: y?.transitionIn ? mi(y.transitionIn, Math.min(0.5, w / i), `${t}_in`) : void 0
    });
    return { project: bs(P.project, P.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const y = c("subtitle");
    let M = e.subtitleId ?? `${t}_cue`, A = e.subtitleId ? y.track.clips.find((L) => L.subtitleCues.some((U) => U.id === M)) : void 0, P = A?.subtitleCues.find((L) => L.id === M);
    const w = l(e.startFrame, e.startSec, a(P ? P.range.startTime : h.playhead)), j = l(e.endFrame, e.endSec, P ? w + a(P.range.duration) : w + Math.round(2 * i));
    if (j <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), U = j - w;
      for (const ce of y.track.clips) {
        const pe = ce.subtitleCues.find(
          (ve) => ve.text.trim() === L && a(ve.range.startTime) === w && a(ve.range.duration) === U
        );
        if (pe) {
          A = ce, P = pe, M = pe.id;
          break;
        }
      }
    }
    const H = Uc.parse({ id: M, text: e.text, range: Oe(n(w), n(j - w)), style: e.style ?? P?.style }), $ = A ?? y.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? y.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), u = $ ?? Yt.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Oe(n(0), n(j)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), z = u.subtitleCues.some((L) => L.id === M) ? u.subtitleCues.map((L) => L.id === M ? H : L) : [...u.subtitleCues, H], B = {
      ...u,
      subtitleCues: z,
      sourceRange: { ...u.sourceRange, duration: n(Math.max(j, a(u.sourceRange.duration))) }
    };
    return { project: hs(y.project, y.track, $ ? y.track.clips.map((L) => L.id === u.id ? B : L) : [...y.track.clips, B]), primary: { ...B, timelineStart: n(w) } };
  }
  if (e.type === "update_color_grade") {
    const y = h.nodeGraphs.find((O) => O.nodes.some((x) => x.kind === "color_grade"));
    if (!y) throw new Error("未找到调色节点。");
    const M = Ad(h.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, P = A && M.find((O) => O.id === A || O.title === A), w = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, j = (O) => typeof O == "number" && Number.isFinite(O) ? O : void 0, H = (O, x, W) => Math.max(x, Math.min(W, O)), $ = j(e.exposure), u = j(e.contrast), z = j(e.saturation), B = j(e.temperature), L = j(e.warmth), U = $ !== void 0 || u !== void 0 || z !== void 0 || B !== void 0 || L !== void 0, ce = !!(e.lutPreset && !P && w === void 0);
    if (ce && !U) {
      const O = M.map((x) => x.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${O}。`);
    }
    let pe = B;
    pe === void 0 && L !== void 0 && (pe = Math.abs(L) <= 1 ? L * 100 : L);
    const ve = pe === void 0 ? w : H(pe, -100, 100), se = y.nodes.map((O) => {
      if (O.kind === "lut_3d" && P) return { ...O, params: { ...O.params, lutId: P.id } };
      if (O.kind !== "color_grade") return O;
      const x = $ !== void 0 ? H($, -6, 6) : O.params.exposure, W = u !== void 0 ? H(u, 0, 3) : O.params.contrast, xe = z !== void 0 ? H(z, 0, 3) : O.params.saturation, _e = ve ?? O.params.temperature;
      return { ...O, params: { ...O.params, exposure: x, contrast: W, saturation: xe, temperature: _e } };
    }), Re = P && se.some((O) => O.kind === "lut_3d") && !h.luts.some((O) => O.id === P.id), ke = ce ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: Re ? [...h.luts, P] : h.luts,
        nodeGraphs: h.nodeGraphs.map((O) => O.id === y.id ? { ...y, nodes: se } : O)
      },
      ...ke ? { warning: ke } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), v = h.tracks.find((y) => d ? y.id === d : p ? y.clips.some((M) => M.id === p) : y.kind === "video"), k = p ? v?.clips.find((y) => y.id === p) : v?.clips[m ?? -1];
  if (!v || !k) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: hs(h, v, v.clips.filter((y) => y.id !== k.id)) };
  if (e.type === "split_clip") {
    const y = n(l(e.atFrame, e.atSec, a(h.playhead))), M = Go(h, k.id, y), A = M.tracks.find((P) => P.id === v.id)?.clips.find((P) => a(P.timelineStart) === y.value);
    return { project: M, primary: A };
  }
  if (e.type === "move_clip") {
    const y = n(l(e.startFrame, e.startSec, a(k.timelineStart)));
    return { project: Ei(h, k.id, e.targetTrackId ?? v.id, y), primary: { ...k, timelineStart: y } };
  }
  if (e.type === "trim_clip") {
    const y = a(k.sourceRange.startTime), M = e.inFrame ?? y, A = y + a(k.sourceRange.duration), P = e.outFrame ?? l(e.durationFrames, e.durationSec, A - M) + M;
    if (P <= M) throw new Error("修剪后的片段必须大于零帧。");
    let w = h;
    return P > A && (w = Hs(w, k.id, "out", n(P - A))), M !== y && (w = Hs(w, k.id, "in", n(M - y))), P < A && (w = Hs(w, k.id, "out", n(P - A))), { project: w, primary: w.tracks.find((j) => j.id === v.id)?.clips.find((j) => j.id === k.id) };
  }
  let b;
  if (e.type === "set_transition") {
    const y = Math.min(30, es(k.sourceRange.duration), l(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    b = { ...k, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: mi(e.transitionType ?? e.typeName ?? "fade", y, t) };
  } else if (e.type === "apply_motion_3d") {
    const y = Hc.parse(e.preset), M = Mi.parse({ ...hd(y).defaultScene, ...e.params, presetId: y });
    b = { ...k, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const y = wi.parse(e.preset), M = ji.parse({ ...Oi(y).defaultParams, ...e.params });
    b = { ...k, metadata: { ...k.metadata, commercialMotion: { templateId: y, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: hs(h, v, v.clips.map((y) => y.id === k.id ? b : y)), primary: b };
}
function jo(h, e, s) {
  let t = h, i;
  const n = [], a = [];
  let l = 0;
  e.forEach((k, b) => {
    try {
      const y = pt(t), M = Yd(t, k, `chat_${Lo(s).slice(0, 14)}_${b}`);
      if (M.warning && n.push(M.warning), M.project === t) return;
      const A = pt(M.project);
      t = M.project, A !== y ? i = M.primary : i ??= M.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: Zo(i.timelineStart, t.settings.fps) }), a.push(k.action.type);
    } catch (y) {
      l += 1, n.push(`${k.action.type}：${y instanceof Error ? y.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((k) => k.clips.some((b) => b.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((k) => k.clips.some((b) => b.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null }), t = Le(t);
  const c = a.filter((k) => k === "add_shot_clip").length, d = a.filter((k) => k === "upsert_subtitle").length, m = a.includes("update_color_grade"), p = a.filter((k) => k.endsWith("_timeline")).length, v = [
    p ? `${p} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    d ? `+${d} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: l, warnings: n, summaryZh: `已同步时间轴：${v || `${a.length} 项编辑`}` };
}
const vs = (h) => h !== null && typeof h == "object" && !Array.isArray(h), gs = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), Oo = (h) => vs(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function eu(h, e) {
  const s = ({ revision: t, updatedAt: i, ...n }) => n;
  return !gs(s(h), s(e));
}
function Do(h) {
  const e = /* @__PURE__ */ new Map();
  for (const s of h) {
    const t = vs(s) ? s.messageId ?? s.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, s);
  }
  return e;
}
function Vo(h, e, s, t) {
  if (gs(e, h) || gs(e, s)) return s;
  if (gs(s, h)) return e;
  if (t && Oo(h) && Oo(e) && Oo(s) && (h.rate !== e.rate || h.rate !== s.rate))
    return gs(Zo(h, s.rate), s) ? e : s;
  if (vs(e) && vs(s) && (h === void 0 || vs(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Vo(h?.[n], e[n], s[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (h === void 0 || Array.isArray(h))) {
    const i = Do(h ?? []), n = Do(e), a = Do(s);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((c) => Vo(i.get(c), n.get(c), a.get(c), t)).filter((c) => c !== void 0);
  }
  return s;
}
function $s(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Fi(h, e, s, t = !1) {
  const i = e.collaborationRoom, n = s.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), l = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !l.length && !i?.messages.length) return h;
  const c = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const p = d.get(m.messageId), v = m.turnTrace?.actionExecution, k = p?.turnTrace?.actionExecution;
    v && (!k || !t || k.status === "proposed" && v.status !== "proposed" || k.status === "applied" && v.status === "undone") || !p && (t || m.turnTrace) || $s(m) && !$s(p) && (!t || !k) ? c.set(m.messageId, m) : p && $s(p) && !$s(m) && c.set(m.messageId, p);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? Ct(),
      messages: [...c.values()],
      ...l.length ? { executedActionBatchKeys: l } : {}
    }
  };
}
function tu(h, e, s, t) {
  if (!h.timelines?.length) return h;
  const i = pt(h);
  if (s.activeTimelineId === t.activeTimelineId)
    return Le(h);
  const n = pt(e);
  if (!t.timelines?.length && s.timelines?.length && i !== n) {
    const l = h.timelines.map(
      (d) => d.id === n ? { ...d, settings: t.settings, tracks: t.tracks, playhead: t.playhead, selectedClipId: t.selectedClipId ?? null } : d
    ), c = l.find((d) => d.id === i) ?? l[0];
    return { ...h, timelines: l, activeTimelineId: c.id, settings: c.settings, tracks: c.tracks, playhead: c.playhead, selectedClipId: c.selectedClipId ?? null };
  }
  const a = h.timelines.find((l) => l.id === i) ?? h.timelines[0];
  return {
    ...h,
    activeTimelineId: a.id,
    settings: a.settings,
    tracks: a.tracks,
    playhead: a.playhead,
    selectedClipId: a.selectedClipId ?? null
  };
}
function Ui(h, e) {
  const s = Le(Fi(e, h, e, !0));
  return ut(s).valid ? s : e;
}
function su(h, e, s) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== s.settings.fps;
  try {
    const i = Fi(Vo(h, e, s, t), e, s), n = tu(i, h, e, s), a = t ? Ni(n, n.settings.fps) : n;
    if (ut(a).valid) return a;
  } catch {
  }
  return Ui(e, s);
}
function Wo(h, e, s, t) {
  const i = h.tracks.find((a) => a.id === s && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = Ri.parse({ id: h.tracks.some((a) => a.id === s) ? `${s}_${h.revision}` : s, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function qo(h, e) {
  return h.clips.reduce((s, t) => {
    const i = Gc(Oe(t.timelineStart, t.sourceRange.duration));
    return _i(i, s) > 0 ? i : s;
  }, re(0, e));
}
function Hi(h, e) {
  return re(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function ou(h, e) {
  let s = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const l = a.kind === "audio", c = Wo(s, l ? "audio" : "video", l ? "trk_a1" : "trk_v1", l ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = Hi(a.durationSeconds, t), p = Oe(re(0, t), m);
    s = bs(c.project, c.track.id, Yt.parse({
      id: d,
      name: a.name,
      timelineStart: qo(c.track, t),
      sourceRange: p,
      nodeGraphId: l ? void 0 : h.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: p,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), i ??= d;
  }
  return i ? { ...s, selectedClipId: i } : s;
}
function Gi(h, e, s) {
  const t = h.mediaRef.metadata?.duration;
  return Hi(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, s);
}
function nu(h, e, s) {
  const t = h.settings.fps, i = Wo(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === a)) return h;
  const l = h.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return bs(i.project, i.track.id, Yt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: l?.timelineStart ?? qo(i.track, t),
    sourceRange: Oe(re(0, t), Gi(n, s, t)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: a })),
    metadata: { generationTargetClipId: l?.id }
  }));
}
function iu(h, e) {
  const s = h.tracks.find((b) => b.kind === "take-candidates"), t = s?.clips.find((b) => b.takes.some((y) => y.id === e)), i = t?.takes.find((b) => b.id === e);
  if (!t || !i || !s) return h;
  const { track: n, project: a } = Wo(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new Qt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const l = h.settings.fps, c = n.clips.find((b) => b.id === t.metadata?.generationTargetClipId), d = Gi(i, t.sourceRange.duration.value / l, l), m = Oe(
    re(0, l),
    c && _i(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), p = {
    ...c ?? t,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? qo(n, l),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, v = t.takes.filter((b) => b.id !== e), k = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((b) => b.id === n.id ? { ...b, clips: c ? b.clips.map((y) => y.id === p.id ? p : y) : [...b.clips, p] } : b.id !== s.id ? b : { ...b, clips: b.clips.flatMap((y) => y.id !== t.id ? [y] : v.length ? [{ ...y, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return Di(k, p.id, e);
}
const au = "ovs.ae.v1";
function ru(h) {
  return {
    status: h.status,
    platform: h.platform,
    aerenderPath: h.aerenderPath,
    version: h.version,
    installedPlugins: [...h.installedPlugins],
    probeDurationMs: 0,
    diagnostics: {}
  };
}
function cu(h, e) {
  const s = Ai.find(
    (t) => t.id === h
  );
  return s ? {
    id: s.id,
    name: s.name,
    format: s.format,
    requiredPlugins: [...s.requiredPlugins],
    params: s.params.map((t) => ({
      id: t.id,
      name: t.name,
      kind: t.kind,
      defaultValue: t.defaultValue,
      required: t.required ?? !1,
      ...t.min !== void 0 ? { min: t.min } : {},
      ...t.max !== void 0 ? { max: t.max } : {}
    })),
    width: e.settings.width,
    height: e.settings.height,
    fps: e.settings.fps,
    durationSec: 5
  } : null;
}
function lu(h, e) {
  const s = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (s[n] = t.health ? t.health.status : "unchecked");
  }
  return s;
}
function du(h) {
  const e = h.audioMixSpec ?? Gs(-14), s = h.voiceProfiles?.[0] ?? null;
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
function uu(h) {
  const e = h.settings.fps, s = h.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), i = h.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), a = h.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), l = i.reduce((c, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: s,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(l.toFixed(2)),
    withinOneFrame: l <= t,
    beatLockedCutCount: n.length,
    alignedCueCount: a.length
  };
}
function pu(h) {
  const e = [];
  for (const s of h.tracks)
    if (s.kind === "video")
      for (const t of s.clips)
        for (const i of t.takes)
          i.status === "candidate" && e.push({
            id: `prop_${t.id}_${i.id}`,
            actor: "orca-plugin",
            clipId: t.id,
            takeId: i.id,
            label: i.label,
            summary: `Candidate take (${i.providerId}) ready for human promotion on ${t.name}`,
            status: "pending"
          });
  return e;
}
const wt = 2500, fi = 3e4, hu = "bot-group-member-";
function vi(h) {
  return h.toLowerCase().startsWith(hu);
}
function Ls(h) {
  if (!h?.length) return;
  const e = (s) => {
    if (Array.isArray(s)) return s.map(e);
    if (s && typeof s == "object") {
      const t = Object.entries(s).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(t.map(([i, n]) => [i, e(n)]));
    }
    return s;
  };
  return JSON.stringify(e(h));
}
function It(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function et(h) {
  return !It(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function No(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function yt(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function ms(h, e, s) {
  return !h || !e || h === e ? !0 : vi(h) || vi(e);
}
function tt(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? Jt(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class mu {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new qd();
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
  aeHostDiagnostics = $l;
  aeSelectedTemplateId = Ai[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Vc(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const t = new Kc(Le(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = t.execute.bind(t), a = t.patchSnapshots.bind(t), l = t.undo.bind(t), c = t.redo.bind(t);
    t.execute = (d, m) => (i(), n(
      {
        ...d,
        apply: (p) => Le(d.apply(p))
      },
      m ? Le(m) : void 0
    )), t.patchSnapshots = (d) => {
      i(), a((m) => Le(d(m)));
    }, t.undo = () => (i(), l()), t.redo = () => (i(), c()), this.history = t, this.exportProvider = s.exportProvider ?? zo, this.connectorRegistry = s.connectorRegistry ?? Zd(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new md({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Bd(() => this.emit(!0));
  }
  cancelChoreography() {
    this.disposed || this.choreographer.cancelChoreography(!0);
  }
  setCursorsPaused(e) {
    this.disposed || this.choreographer.setPaused(e);
  }
  dispose() {
    this.disposed = !0, this.choreographer.dispose(), this.listeners.clear(), this.playheadListeners.clear();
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
        } catch (t) {
          console.error("[WorkbenchStore] listener error", t);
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
    const e = Le({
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
    const s = pu(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return pi(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, s = !1) {
    const t = qt.parse(e), i = t.id !== this.history.current.id, n = s && !i;
    this.liveProjectBaseline = t, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(t, n, !n);
  }
  replaceProjectDocument(e, s, t = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => a
    }), this.publishedRevision = n, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, s || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const s = this.getAuthoritativeProject();
    if (e.id !== s.id) return;
    const t = qt.safeParse(e);
    if (!t.success || !ut(t.data).valid) return;
    const i = t.data, n = su(this.liveProjectBaseline, s, i), a = ut(n).valid ? n : Ui(s, i), l = this.adoptedExternalProposalIds.get(i.id), c = l?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (p) => !l.has(p.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(s, c), m = Bo(s, c);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(c, !0);
    else {
      const p = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), v = { ...c, revision: p };
      this.history.patchSnapshots((k) => k === s ? v : k), this.publishedRevision = p, this.syncChoreographerLiveState(v), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, s) {
    const t = (i) => ({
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
    return JSON.stringify(t(e)) !== JSON.stringify(t(s));
  }
  hasMeaningfulExternalSyncDiff(e, s) {
    const t = (i) => ({
      ...i,
      revision: 0,
      updatedAt: "",
      orcaConnection: i.orcaConnection ? { ...i.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(t(e)) !== JSON.stringify(t(s));
  }
  needsLiveProjectSave(e) {
    return eu(e, this.liveProjectBaseline);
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
    const e = this.getAuthoritativeProject(), s = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: s[s.length - 1] ?? null,
      invariants: ut(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: pi(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: lu(
        t,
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
      audioQc: du(e),
      syncQc: uu(e),
      botProposals: this.getMemoizedBotProposals(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      pendingNeedsMeCards: e.pendingNeedsMeCards ?? this.emptyNeedsMeCards,
      isHumanTimelineDragging: this.humanTimelineDragging,
      bufferedExternalSyncCount: this.bufferedExternalSyncQueue.length,
      ephemeralBotPresence: this.choreographer.getPresence(),
      choreoEnteringTargets: this.choreographer.getEnteringTargets()
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReference(e, s = {}) {
    const t = Mo.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === t.id);
    a < 0 && s.matchByContentSha256 && t.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const l = a < 0 ? [...n, t] : n.map(
      (d, m) => m !== a ? d : s.replaceExisting ? t : Mo.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(n[a]) === JSON.stringify(l[a]))
      return n[a];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${t.name}`,
      apply: (d) => ({
        ...d,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: l
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a < 0 ? t : l[a];
  }
  upsertAssetReferenceAndLock(e, s) {
    const t = Mo.parse(e), i = Zc.parse(s), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], l = [
      ...(n.consistencyLocks ?? []).filter((p) => p.id !== i.id),
      i
    ], c = oi(a, l, {
      clipId: n.selectedClipId ?? void 0
    }), d = c.valid ? ni(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${i.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: a,
        consistencyLocks: l
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const s = gd(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== s.id),
      s
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${s.displayName}`,
      apply: (a) => ({
        ...a,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), s;
  }
  updateAudioMixSpec(e = -14, s = {}) {
    const t = Gs(e, s), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${t.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
        revision: i,
        audioMixSpec: {
          ...t,
          ducking: {
            ...t.ducking,
            dialogueTrackIds: [...t.ducking.dialogueTrackIds],
            bgmTrackIds: [...t.ducking.bgmTrackIds]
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
    const t = zc.parse(e), i = Wc.parse(s), n = this.getAuthoritativeProject(), a = t.fps, l = Math.max(1, Math.round(a)), c = n.nodeGraphs[0]?.id ?? null, d = Eo.find(
      (x) => x.id === t.recommendedLutId
    ), m = d && !n.luts.some((x) => x.id === d.id) ? [...n.luts, d] : [...n.luts], p = m.some(
      (x) => x.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, v = n.nodeGraphs.map((x) => ({
      ...x,
      nodes: x.nodes.map(
        (W) => W.kind === "lut_3d" ? { ...W, params: { ...W.params, lutId: p } } : W
      )
    })), k = Ns[0], b = /* @__PURE__ */ new Map();
    for (const x of [...k.assets, ...n.assetReferences ?? []])
      b.set(x.id, x);
    const y = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && b.set(y, {
      id: y,
      kind: "brand_palette",
      name: `${i.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${t.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${i.targetBrandName} brand look`,
        `${t.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...t.dominantPaletteHex]
    });
    for (const x of i.targetAssetIds)
      b.has(x) || b.set(x, {
        id: x,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${x})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${x}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...b.values()], A = /* @__PURE__ */ new Map();
    for (const x of n.consistencyLocks ?? [])
      A.set(x.id, x);
    for (const x of i.targetAssetIds) {
      const W = `lock_brand_${x}`;
      A.set(W, {
        id: W,
        assetId: x,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && A.set(`lock_${y}`, {
      id: `lock_${y}`,
      assetId: y,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const P = [...A.values()], w = ii({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), j = [
      ...(n.voiceProfiles ?? []).filter((x) => x.id !== w.id),
      w
    ], H = Gs(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const u = t.shots.map((x) => {
      const W = Math.max(1, Math.round(x.durationSec * l)), _e = {
        id: `clip_rep_${x.shotIndex + 1}`,
        name: `${String(x.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${x.framing} (${x.cameraMotion})`,
        sourceRange: Oe(
          re(0, a),
          re(W, a)
        ),
        timelineStart: re($, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${x.shotIndex + 1}.mov`,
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
          framing: x.framing,
          cameraMotion: x.cameraMotion,
          visualSummary: x.visualSummary,
          cutOnBeat: x.cutOnBeat,
          breakdownId: t.id
        }
      };
      return $ += W, _e;
    }), z = Math.max(
      l,
      $ > 0 ? $ : Math.round(t.durationSec * l)
    ), B = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * l)
    ), L = [];
    let U = 0;
    for (let x = 0; x < z; x += B)
      L.push({
        id: `beat_rep_${U + 1}`,
        time: re(x, a),
        strength: U % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(U / 4),
        beatIndex: U % 4,
        isDownbeat: U % 4 === 0
      }), U += 1;
    let ce = 0;
    const pe = t.shots.map((x) => {
      const W = Math.max(1, Math.round(x.durationSec * l)), xe = {
        id: `cue_rep_${x.shotIndex + 1}`,
        range: Oe(
          re(ce, a),
          re(W, a)
        ),
        text: x.onScreenText ?? x.voiceoverLine ?? x.visualSummary
      };
      return ce += W, xe;
    }), ve = n.tracks.map((x) => {
      if (x.id === "trk_v1" && u.length > 0)
        return { ...x, clips: u };
      if (x.kind === "audio" && x.clips.length > 0) {
        const W = x.clips[0];
        return {
          ...x,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...W,
              timelineStart: re(0, a),
              sourceRange: Oe(
                re(0, a),
                re(z, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return x.kind === "subtitle" && pe.length > 0 ? {
        ...x,
        clips: [
          Yt.parse({
            ...x.clips[0] ?? {
              id: `clip_captions_${x.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: re(0, a),
            sourceRange: Oe(
              re(0, a),
              re(z, a)
            ),
            subtitleCues: pe
          })
        ]
      } : x;
    }), se = oi(M, P, {
      clipId: u[0]?.id
    }), Re = se.valid ? ni(se, { tier: "builtin_baseline" }) : null, ke = this.allocateNextRevision(), O = {
      ...n,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ke,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: v,
      tracks: ve,
      selectedClipId: u[0]?.id ?? n.selectedClipId,
      playhead: re(0, a),
      assetReferences: M,
      consistencyLocks: P,
      voiceProfiles: j,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => O
    }), this.publishedRevision = ke, this.playhead = O.playhead, this.selectedClipId = O.selectedClipId ?? null, this.lastCompiledReferencePack = Re, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Re,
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
    const s = this.getAuthoritativeProject(), t = Ns.find((O) => O.id === e.assetPackId) ?? Ns[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const O of [...t.assets, ...s.assetReferences ?? []])
      l.set(O.id, O);
    const c = /* @__PURE__ */ new Map();
    for (const O of [...t.locks, ...s.consistencyLocks ?? []])
      c.set(O.id, O);
    const d = [...l.values()], m = [...c.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: s.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), v = ii({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), k = [
      ...(s.voiceProfiles ?? []).filter((O) => O.id !== v.id),
      v
    ], b = Gs(i, {
      sampleRateHz: 48e3
    }), y = e.lutId ?? s.luts[0]?.id ?? null, M = y !== null ? Eo.find((O) => O.id === y) : void 0, A = M && !s.luts.some((O) => O.id === M.id) ? [...s.luts, M] : [...s.luts], P = y !== null && A.some((O) => O.id === y) ? s.nodeGraphs.map((O) => ({
      ...O,
      nodes: O.nodes.map(
        (x) => x.kind === "lut_3d" ? { ...x, params: { ...x.params, lutId: y } } : x
      )
    })) : s.nodeGraphs, w = s.settings.fps, j = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), H = si(j, a, 48e3), $ = ai({
      samples: H,
      sampleRateHz: 48e3,
      fps: w
    }), u = s.tracks.map((O) => {
      if (O.kind !== "audio" || O.locked || O.clips.length === 0)
        return O;
      const x = O.clips[0];
      return {
        ...O,
        clips: [
          {
            ...x,
            beatMarkers: [...$.markers]
          },
          ...O.clips.slice(1)
        ]
      };
    }), z = e.creativeBrief.trim() || s.name;
    let B = {
      ...s,
      luts: A,
      nodeGraphs: P,
      tracks: u,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: k,
      audioMixSpec: {
        ...b,
        ducking: {
          ...b.ducking,
          dialogueTrackIds: [...b.ducking.dialogueTrackIds],
          bgmTrackIds: [...b.ducking.bgmTrackIds]
        }
      }
    };
    const L = B.tracks.find((O) => O.kind === "video");
    let U = 0;
    L && !L.locked && L.clips.length > 0 && (U = ri(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, B = ci(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: p.tier
    }));
    const ce = B.tracks.find((O) => O.kind === "subtitle"), pe = B.tracks.find((O) => O.kind === "audio");
    if (ce && !ce.locked && ce.clips[0] && pe?.clips[0]) {
      const O = z.split(/[.!?。\n]+/).map((W) => W.trim()).filter((W) => W.length > 0), x = fd({
        scriptLines: O.length > 0 ? O : [z],
        audioDurationSec: j,
        fps: w,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: pe.id,
        audioClipId: pe.clips[0].id
      });
      x.ok && (B = vd(B, {
        trackId: ce.id,
        clipId: ce.clips[0].id,
        alignment: x
      }));
    }
    const ve = this.allocateNextRevision(), se = {
      ...B,
      revision: ve
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${i} LUFS)`,
      apply: () => se
    }), this.publishedRevision = ve, this.lastCompiledReferencePack = p.pack;
    const Re = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || a),
      snappedCuts: U,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = Re, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ke = ut(se);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: Re,
      targetLufs: i,
      voiceProfileId: v.id,
      invariantsValid: ke.valid,
      message: `Rough-cut ready via ${p.tier} (${$.markers.length} beats, ${U} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const s = this.getAuthoritativeProject(), t = s.settings.fps, i = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, n = s.tracks.find((j) => j.kind === "video"), a = s.tracks.filter((j) => j.kind === "audio"), l = a[0], c = a.find((j) => j.locked), d = a.reduce(
      (j, H) => j + H.clips.reduce(($, u) => $ + u.beatMarkers.length, 0),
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
    const m = !!l?.clips.some((j) => j.beatMarkers.length > 0);
    let p = s, v = d, k = i, b = 0;
    if (!m || e.redetect) {
      const j = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), H = si(j, i, 48e3), $ = ai({
        samples: H,
        sampleRateHz: 48e3,
        fps: t
      });
      v = $.markers.length, k = Math.round($.estimatedBpm || i), b = Number($.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const z = u.clips[0];
          return {
            ...u,
            clips: [
              { ...z, beatMarkers: [...$.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const y = p.tracks.find((j) => j.kind === "video");
    let M = 0;
    y && !y.locked && y.clips.length > 0 && (M = ri(p, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = ci(p, {
      trackId: y.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), P = {
      ...p,
      revision: A
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${k} BPM beats`,
      apply: () => P
    }), this.publishedRevision = A;
    const w = {
      detectedBeats: v,
      estimatedBpm: k,
      snappedCuts: M,
      elapsedMs: b,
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
    const s = this.getAuthoritativeProject(), t = fs(s);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = Ns[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...i.assets], a = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...i.locks], l = await this.consistencyEngine.compile({
      assets: n,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = l.pack.promptConstraintBlock ? `${c}
${l.pack.promptConstraintBlock}` : c, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, p = {
      id: m,
      clipId: t.id,
      batchId: s.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${l.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: l.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, v = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (k) => ({
        ...k,
        revision: v,
        assetReferences: n,
        consistencyLocks: a,
        tracks: k.tracks.map((b) => ({
          ...b,
          clips: b.clips.map(
            (y) => y.id !== t.id ? y : {
              ...y,
              takes: [...y.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = v, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
      tier: l.tier,
      referencePack: l.pack,
      promptInjected: d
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
    const s = zd(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Wd(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), t = s.reports[ui];
    if (t) {
      const i = t.diagnostics.hostStatus, n = t.diagnostics.platform, a = t.diagnostics.version, l = t.diagnostics.aerenderPath, c = t.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof n == "string" ? n : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
        aerenderPath: typeof l == "string" ? l : null,
        remoteNodeHealthy: !!c,
        activeTier: d === "ready" ? "local_aerender" : "native_motion_webgpu"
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
  async submitAiGenerationBatch(e, s, t = {}) {
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((v) => v.clips.some((k) => k.id === n))?.id ?? i.tracks.find((v) => v.kind === "video")?.id, c = await new bd({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: s,
      ...a ? { targetTrackId: a } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const v of c.results) {
      const k = `take_${v.variant.id}`;
      if (m[v.variant.id] = {
        isMock: v.isMock,
        takeId: k,
        ...v.resolution ? {
          resolution: `${v.resolution.width}x${v.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: v.fallbackUsed
      }, v.variant.status === "succeeded" && n) {
        const b = yd(v, c.batch, {
          takeId: k
        });
        d.push(
          Id({
            take: b,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (v) => ({
        ...v,
        revision: p,
        generationBatches: [c.batch, ...v.generationBatches],
        tracks: n && d.length > 0 ? v.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (b) => b.id !== n ? b : {
              ...b,
              takes: [...b.takes, ...d]
            }
          )
        })) : v.tracks
      })
    }), this.publishedRevision = p, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), c;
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
    return Cd({
      template: e,
      hostDiscovery: ru(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof s == "string" ? cu(s, i) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        ui,
        {
          operation: "render",
          template: n,
          params: t.params ?? this.aeParamValues,
          preferredMode: t.preferredMode,
          allowAiVfxFallback: t.allowAiVfxFallback,
          hasNativeFallbackMapping: t.hasNativeFallbackMapping,
          fallbackNativeTemplateId: t.fallbackNativeTemplateId,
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
        status: l.hostDiscovery.status,
        platform: l.hostDiscovery.platform,
        version: l.hostDiscovery.version,
        aerenderPath: l.hostDiscovery.aerenderPath,
        installedPlugins: [...l.hostDiscovery.installedPlugins],
        activeTier: l.route.selectedMode ?? (l.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !l.executed || !l.provenance) {
        const m = l.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || l.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? l.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
          message: l.route.reason,
          missingPlugins: [...l.route.missingPlugins],
          remediationOptions: l.route.remediationOptions.map((p) => ({
            tier: p.tier,
            action: p.action,
            label: p.label,
            description: p.description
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
    } catch (a) {
      return this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
        ok: !1,
        error: a instanceof Error ? a.message : String(a)
      };
    }
  }
  commitAeRoundTrip(e) {
    const s = this.getAuthoritativeProject(), t = Sd({
      ...e,
      project: s
    });
    if (!t.ok || !t.applied)
      return t;
    const i = this.allocateNextRevision(), n = {
      ...t.project,
      revision: i,
      tracks: t.project.tracks.map(
        (a) => a.id !== t.trackId ? a : {
          ...a,
          clips: a.clips.map(
            (l) => l.id !== t.clipId ? l : {
              ...l,
              metadata: {
                ...l.metadata ?? {},
                aeBridgeSchemaVersion: au
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${t.provenance.compId} onto ${t.clipId}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: n
    };
  }
  // ---------------------------------------------------------------------------
  // Multi-Timeline Management (Item #1217 Pillars 1 & 2 — Atomic Undo/Redo)
  // ---------------------------------------------------------------------------
  runMultiTimelineMutation(e, s, t = !0) {
    const i = this.getAuthoritativeProject();
    let n;
    try {
      n = s(i);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const a = this.allocateNextRevision(), l = Le({
      ...n,
      revision: a,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.history.execute(
      {
        label: e,
        apply: () => l
      },
      i
    ), this.publishedRevision = a, t && (this.selectedClipId = l.selectedClipId ?? null, this.playhead = { ...l.playhead }), this.lastTimelineError = null, this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (s) => Ci(s, e)
    );
  }
  duplicateTimeline(e = pt(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (t) => Si(t, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return pt(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (t) => ki(t, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (t) => Pi(t, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => Ti(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (t) => qc(t, e, s)
    );
  }
  setProjectAspectRatio(e, s) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(s) || s <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${s}`,
      (t) => Le({
        ...t,
        settings: { ...t.settings, width: e, height: s }
      }),
      !1
    );
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, s) {
    const t = this.getAuthoritativeProject();
    let i;
    try {
      i = s(t);
    } catch (l) {
      if (l instanceof Qt)
        return this.lastTimelineError = l.message, this.emit(), !1;
      throw l;
    }
    if (i.revision === t.revision)
      return !1;
    const n = this.allocateNextRevision(), a = {
      ...i,
      revision: n
    };
    return this.history.execute(
      {
        label: e,
        apply: () => a
      },
      t
    ), this.publishedRevision = n, a.selectedClipId !== t.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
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
    const t = this.allocateNextRevision();
    this.playhead = s, this.publishedRevision = t, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (s) => Ao(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => Ao(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => Ao(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (t) => Di(t, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => ou(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (t) => nu(t, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (t) => iu(t, e));
    if (s) {
      const t = fs(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => Go(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => Go(n, e, re(i, t))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "video").length + 1;
    let i = `trk_v${t}`, n = t;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_v${n}`;
    const a = {
      id: i,
      name: `V${t} 叠加画面`,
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
      label: `Add video track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(l, 0, a), {
          ...d,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a;
  }
  addAudioTrack() {
    const e = this.getAuthoritativeProject(), t = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let i = `trk_a${t}`, n = t;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_a${n}`;
    const a = {
      id: i,
      name: `A${t} 辅助音频`,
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
      label: `Add audio track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(l, 0, a), {
          ...d,
          revision: c,
          tracks: m
        };
      }
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, s) {
    return this.runTimelineMutation(
      `Insert media ${s.label} onto ${e}`,
      (t) => {
        const i = t.settings.fps, n = t.tracks.find((b) => b.id === e);
        if (!n)
          throw new Qt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new Qt(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && s.kind !== "audio")
          throw new Qt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && s.kind === "audio")
          throw new Qt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(s.durationFrames)
        );
        let l = Math.max(0, Math.round(s.atFrame)), c = t;
        if (s.mode === "append") {
          let b = 0;
          for (const y of n.clips)
            b = Math.max(
              b,
              y.timelineStart.value + y.sourceRange.duration.value
            );
          l = b;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((y) => {
          const M = y.timelineStart.value, A = M + y.sourceRange.duration.value;
          return M < l + a && A > l;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (y) => y.id !== e ? y : {
              ...y,
              clips: y.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > l ? {
                ...M,
                timelineStart: re(
                  M.timelineStart.value + a,
                  i
                )
              } : M)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const b of c.tracks)
          for (const y of b.clips) d.add(y.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, v = 2;
        for (; d.has(p); )
          p = `${m}_${v}`, v += 1;
        const k = {
          id: p,
          name: s.label,
          sourceRange: Oe(
            re(0, i),
            re(a, i)
          ),
          timelineStart: re(l, i),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Oe(
              re(0, i),
              re(a, i)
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
            mediaDurationFrames: a
          }
        };
        return bs(c, e, k);
      }
    );
  }
  moveClip(e, s, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${t.value}`,
      (n) => Ei(n, e, s, t, i)
    );
  }
  trimClip(e, s, t) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${t.value}`,
      (i) => Hs(i, e, s, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => kd(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => Pd(s, e)
    );
  }
  upsertSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${s}`,
      (i) => Td(i, e, s, t)
    );
  }
  deleteSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${s}`,
      (i) => Md(i, e, s, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, t) {
    const i = Qc.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), l = a?.nodes.find(
      (d) => d.id === s && d.kind === "color_grade"
    );
    if (!a || !l || l.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${s}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === s && p.kind === "color_grade" ? { ...p, params: i } : p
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
  setClipTransition(e, s, t) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const a = t ? xi.parse(t) : void 0, l = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${s} transition (${a.presetId}) on ${e}` : `Clear ${s} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const p = { ...m };
            return s === "in" ? a ? p.transitionIn = a : delete p.transitionIn : a ? p.transitionOut = a : delete p.transitionOut, p;
          })
        }))
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, s, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = wi.parse(s), l = Oi(a), c = ji.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
              commercialMotion: {
                templateId: a,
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
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.metadata?.commercialMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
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
  applyMotion3DScene(e, s) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = Mi.parse(s), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${n.presetId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: a,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: n,
            postprocessing: n.postprocessing
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.motion3D && !t.postprocessing)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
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
  applyMathExplainerScene(e, s) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = Jc.parse(s), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${n.templateId}) on ${e}`,
      apply: (l) => ({
        ...l,
        revision: a,
        tracks: l.tracks.map((c) => ({
          ...c,
          clips: c.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: n
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.mathExplainer)
      return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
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
  applyProgrammaticMotionTemplate(e, s, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = Xc.parse(s), l = Rd(a), c = Yc.parse({
      ...l.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((p) => ({
          ...p,
          clips: p.clips.map((v) => v.id !== e ? v : {
            ...v,
            metadata: {
              ...v.metadata ?? {},
              programmaticMotion: {
                templateId: a,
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
    const t = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!t || !t.metadata?.programmaticMotion) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        tracks: n.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((l) => {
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
  updateLut3d(e, s, t, i) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), a = this.history.current, l = a.nodeGraphs.find((p) => p.id === e), c = l?.nodes.find((p) => p.id === s && p.kind === "lut_3d");
    if (!l || !c || c.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((p) => p.id === t) ? Eo.find((p) => p.id === t) : void 0;
    if (t !== null && !a.luts.some((p) => p.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: d && !p.luts.some((v) => v.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (v) => v.id !== e ? v : {
            ...v,
            nodes: v.nodes.map(
              (k) => k.id === s && k.kind === "lut_3d" ? {
                ...k,
                params: { lutId: t, intensity: n }
              } : k
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, s, t) {
    const n = this.history.current.nodeGraphs.find((d) => d.id === e), a = n?.nodes.find((d) => d.id === s);
    if (!n || !a)
      return !1;
    const l = t ?? !a.enabled;
    if (l === a.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${l ? "Enable" : "Bypass"} pass ${s}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === s ? { ...p, enabled: l } : p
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
    return Ko(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = Ed(
      { ...t, revision: i },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), l = Ko(
      {
        ...t,
        revision: i,
        exportManifests: [...t.exportManifests, a]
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
        exportManifests: [...c.exportManifests, a]
      })
    }), this.publishedRevision = i, this.lastExportPreview = l, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${l.fileName}）。` : `Validated ${e.toUpperCase()} export (${n} · ${l.fileName}).`, this.lastTimelineError = null, this.emit(), a;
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
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${s}」`,
      apply: (n) => ({
        ...n,
        name: s,
        revision: t,
        updatedAt: i
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = el(s, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const n = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), l = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Ve[l], d = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: l,
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      summaryZh: n.summaryZh ?? `${c.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: n.patchId
    }, m = {
      botId: n.authorBotId,
      role: l,
      displayNameZh: c.displayNameZh,
      colorHex: c.colorHex,
      status: "waiting_approval",
      targetAnchor: n.targetAnchor ?? c.defaultAnchor,
      actionBubbleZh: n.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, p = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (v) => {
        const k = (v.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== n.patchId
        ), b = (v.botPresence ?? []).filter(
          (M) => M.botId !== m.botId
        ), y = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...k, n],
          botPresence: [...b, m],
          botActions: [...y, d],
          ...v.orcaConnection ? {
            orcaConnection: {
              ...v.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: a
            }
          } : {}
        };
      }
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = (s.pendingBotPatches ?? []).find(
      (k) => k.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: s.revision
    };
    let a;
    try {
      a = tl(s, n, {
        timestamp: i
      });
    } catch (k) {
      const b = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = b, this.emit(), { ok: !1, error: b };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = Ve[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), p = a.pendingBotPatches ?? [], v = {
      ...a,
      revision: m,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (k) => k.botId === t.authorBotId ? {
          ...k,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : k
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: p.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => v
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: t,
        updatedAt: i,
        pendingBotPatches: (n.pendingBotPatches ?? []).filter(
          (a) => a.patchId !== e
        )
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const s = this.getAuthoritativeProject(), t = (s.pendingBotPatches ?? []).find(
      (c) => c.patchId === e
    );
    if (!t) return null;
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
      ...t,
      patchId: n,
      expectedRevision: s.revision,
      mode: "propose_only",
      ...t.gradeParams ? {
        gradeParams: {
          ...t.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (t.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (t.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${t.summaryZh ?? "优化提案"}（重算精修版）`
    }, l = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        updatedAt: i,
        pendingBotPatches: [
          ...(c.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = l, this.emit(), a;
  }
  setBotPresence(e, s) {
    const t = e.map(
      (l) => sl.parse(l)
    ), i = s ? ol.parse(s) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: a,
        botPresence: t,
        ...i ? {
          botActions: [
            ...(l.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, s = !0) {
    const t = this.getAuthoritativeProject(), i = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = nl.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), l = (c) => c.id === t.id ? { ...c, revision: a, orcaConnection: {
      ...n,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : c;
    s ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: l }) : this.history.patchSnapshots(l), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const s = il.parse(e), t = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${s.status})`,
      apply: (i) => ({
        ...i,
        revision: t,
        githubBinding: s
      })
    }), this.publishedRevision = t, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(e) {
    const s = Date.now(), t = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (t === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : t === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: t === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: t === "tech-unboxing-15s" ? 128 : 120
    });
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), l = n.tracks.find((b) => b.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Ve["director-bot"].displayNameZh,
        colorHex: Ve["director-bot"].colorHex,
        status: "working",
        targetAnchor: `clip:${d}`,
        relativeOffset: { x: 0.35, y: 0.45 },
        actionBubbleZh: "已编排 15 秒三段品牌分镜与镜头节奏",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      },
      {
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        displayNameZh: Ve["visual-grade-bot"].displayNameZh,
        colorHex: Ve["visual-grade-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "zone:preview",
        relativeOffset: { x: 0.62, y: 0.42 },
        actionBubbleZh: "生成电影级暖调高对比调色提案，可点分屏对比",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      },
      {
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        displayNameZh: Ve["audio-beat-bot"].displayNameZh,
        colorHex: Ve["audio-beat-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:A1",
        relativeOffset: { x: 0.36, y: 0.45 },
        actionBubbleZh: "已对齐 120 拍重音并优化人声背景压低",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      },
      {
        botId: "edit-export-bot",
        role: "edit-export-bot",
        displayNameZh: Ve["edit-export-bot"].displayNameZh,
        colorHex: Ve["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      }
    ], p = [
      {
        id: `act_demo_dir_${Date.now()}`,
        botId: "director-bot",
        role: "director-bot",
        targetAnchor: `clip:${d}`,
        summaryZh: "完成 15s 品牌大片三段分镜编排与主镜头锁定",
        timestampIso: a
      },
      {
        id: `act_demo_vis_${Date.now() + 1}`,
        botId: "visual-grade-bot",
        role: "visual-grade-bot",
        targetAnchor: "zone:preview",
        summaryZh: "提交温暖电影质感调色提案（支持分屏对比）",
        timestampIso: a,
        proposalId: "patch_demo_visual_grade"
      },
      {
        id: `act_demo_aud_${Date.now() + 2}`,
        botId: "audio-beat-bot",
        role: "audio-beat-bot",
        targetAnchor: "track:A1",
        summaryZh: "提交副歌重拍卡点与旁白清晰度优化提案",
        timestampIso: a,
        proposalId: "patch_demo_audio_beat"
      },
      {
        id: `act_demo_edt_${Date.now() + 3}`,
        botId: "edit-export-bot",
        role: "edit-export-bot",
        targetAnchor: "track:S1",
        summaryZh: "提交品牌中文主字幕与片尾动态标版提案",
        timestampIso: a,
        proposalId: "patch_demo_subtitle_title"
      }
    ], v = this.allocateNextRevision(), k = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: v,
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
        expectedRevision: v,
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
        expectedRevision: v,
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
      apply: (b) => ({
        ...b,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: v,
        updatedAt: a,
        botPresence: m,
        botActions: [...(b.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: k
      })
    }), this.publishedRevision = v, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: k.map((b) => b.patchId),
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
    const t = s.toLowerCase();
    if (t.includes("github") || s.includes("提交") || s.includes("备份") || s.includes("分支") || t.includes("pr") || s.includes("评审") || t.includes("commit") || t.includes("push")) {
      const c = s.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || s.includes("评审") ? "open_review_pr" : s.includes("初始化") || s.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: c,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${c}）`
      };
    }
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (s.includes("暖") || s.includes("冷") || s.includes("亮") || s.includes("暗") || s.includes("调色") || s.includes("电影") || s.includes("对比") || s.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const c = s.includes("冷") || t.includes("cool"), d = s.includes("亮") || t.includes("bright");
      a = {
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
        summaryZh: `调色方案：${s}`,
        targetAnchor: "zone:preview"
      };
    } else if (s.includes("节拍") || s.includes("卡点") || s.includes("重拍") || s.includes("副歌") || s.includes("配音") || s.includes("人声") || s.includes("音频") || s.includes("背景") || t.includes("beat") || t.includes("audio") || t.includes("voice"))
      a = {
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
    else if (s.includes("字幕") || s.includes("标题") || s.includes("片头") || s.includes("片尾") || s.includes("模板") || t.includes("subtitle") || t.includes("caption") || t.includes("title"))
      a = {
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
      const c = i.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      a = {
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
    const l = this.proposeBotPatch({
      schemaVersion: al,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: i.id,
      expectedRevision: i.revision,
      patch: a
    });
    return l.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: a,
      summaryZh: `已提交提案：${a.summaryZh ?? a.patchId}`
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
    const s = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(s, {
        preserveLocalTracks: !0
      });
    } catch (t) {
      console.error("[WorkbenchStore] failed to flush buffered external sync:", t), this.emit();
    }
    return e.length;
  }
  /**
   * Merges an external `.ovs.json` update (e.g. from Orca Bots Live Sync) while
   * preserving non-conflicting concurrent local edits to distinct entity IDs.
   * Buffers automatically during active human timeline drag/trim transactions.
   */
  mergeExternalProjectDocument(e) {
    const s = qt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(s);
      return;
    }
    this.mergeExternalProjectDocumentInternal(s, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, s) {
    const t = this.getAuthoritativeProject(), i = /* @__PURE__ */ new Map();
    for (const b of t.pendingBotPatches ?? [])
      i.set(b.patchId, b);
    for (const b of e.pendingBotPatches ?? [])
      i.set(b.patchId, b);
    const n = /* @__PURE__ */ new Map();
    for (const b of t.botPresence ?? [])
      n.set(b.botId, b);
    for (const b of e.botPresence ?? [])
      n.set(b.botId, b);
    const a = /* @__PURE__ */ new Map();
    for (const b of t.botActions ?? [])
      a.set(b.id, b);
    for (const b of e.botActions ?? [])
      a.set(b.id, b);
    const l = this.adoptedExternalProposalIds.get(t.id), c = new Map(
      (t.pendingTimelineProposals ?? []).map((b) => [b.proposalId, b])
    );
    for (const b of e.pendingTimelineProposals ?? [])
      l?.has(b.proposalId) || c.set(b.proposalId, b);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((b) => [b.decisionId, b])
    );
    for (const b of e.pendingNeedsMeCards ?? [])
      d.set(b.decisionId, b);
    const m = s.preserveLocalTracks ? t.tracks : e.tracks.map((b) => {
      const y = t.tracks.find((P) => P.id === b.id);
      if (!y) return b;
      const M = new Set(b.clips.map((P) => P.id)), A = y.clips.filter(
        (P) => !M.has(P.id)
      );
      return A.length === 0 ? b : {
        ...b,
        clips: [...b.clips, ...A]
      };
    }), p = Math.max(e.revision, this.publishedRevision) + 1, v = qt.parse({
      ...s.preserveLocalTracks ? t : e,
      revision: p,
      tracks: m,
      botPresence: Array.from(n.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(d.values()),
      ...e.orcaConnection ?? t.orcaConnection ? {
        orcaConnection: {
          ...t.orcaConnection ?? {},
          ...e.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...e.githubBinding ?? t.githubBinding ? {
        githubBinding: e.githubBinding ?? t.githubBinding
      } : {}
    });
    if (!this.hasMeaningfulExternalSyncDiff(t, v)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = v), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(t, v) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${p}`,
      apply: () => v
    }) : this.history.patchSnapshots((b) => b === t ? v : b), this.publishedRevision = p, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = v, this.projectLoadEpoch++, this.projectChatEpoch++);
    const k = Bo(t, v);
    k && this.choreographer.startChoreography(k, void 0, !1), this.syncChoreographerLiveState(v), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return rl(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), t = cl(s, e);
    return t.ok && (this.history.execute({
      label: `收到时间线提案：${t.proposal.actionBubbleZh}`,
      apply: () => ({
        ...t.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), t;
  }
  applyTimelineEditProposal(e, s = "human-workbench") {
    const t = this.getAuthoritativeProject(), i = typeof s == "string" ? { actor: s, needsMeApproved: !1 } : {
      actor: s.actor ?? "human-workbench",
      needsMeApproved: s.needsMeApproved ?? !1,
      approvedDecisionId: s.approvedDecisionId
    }, n = ll(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: i.actor,
      needsMeApproved: i.needsMeApproved,
      ...i.approvedDecisionId !== void 0 ? { approvedDecisionId: i.approvedDecisionId } : {}
    });
    if (!n.ok)
      return this.lastTimelineError = n.messageZh, this.emit(), n;
    const a = this.allocateNextRevision(), l = {
      ...n.project,
      revision: a
    };
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => l
    }), this.publishedRevision = a;
    let c = this.adoptedExternalProposalIds.get(t.id);
    return c || (c = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(t.id, c)), c.add(e), l.selectedClipId !== t.selectedClipId && (this.selectedClipId = l.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...n,
      appliedRevision: a,
      project: l
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const s = this.adoptedExternalProposalIds.get(e.id), t = [...e.pendingTimelineProposals ?? []];
    for (const i of t)
      s?.has(i.proposalId) || i.requiresNeedsMe || i.appliedToMainTrack || i.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(i.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const t = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!t) return !1;
    const i = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: i,
        pendingTimelineProposals: (n.pendingTimelineProposals ?? []).filter(
          (a) => a.proposalId !== e
        ),
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== t.needsMeDecisionId && a.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, s) {
    const t = dl.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[t],
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: n,
        permissionMode: t
      })
    }), this.publishedRevision = i, this.emit(), !(t === "generate_without_asking" || t === "auto_execute"))
      return s?.syncPermissionMode ? Promise.resolve(s.syncPermissionMode(t)).then(() => {
      }) : Promise.resolve();
    const l = this.getAuthoritativeProject().id, c = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(l, c)) return !1;
        const v = this.getAuthoritativeProject().permissionMode;
        return v === "generate_without_asking" || v === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(t)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const p = [...this.getCollaborationRoom().messages];
      for (const v of p) {
        if (!m()) break;
        const k = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === v.messageId
        ), b = k?.turnTrace?.actionExecution;
        if (!k || !b || (k.messageId.startsWith("msg_orca_history_") || k.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(l)?.has(k.messageId)) continue;
        if ((b.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          k.messageId,
          s,
          m
        ), !m()) break;
        const M = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === v.messageId
        ), A = M?.turnTrace?.actionExecution;
        if (M && A?.pendingActions && st(A) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(l, A.batchKey),
          M
        ) && (!A.pendingActions.some(
          (w) => w.type === "import_local_media"
        ) || s?.importMedia || s?.prepareMedia))
          try {
            await this.applyChatActions(
              M,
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
    return this.autonomousDrainQueue = d.catch(() => {
    }), d;
  }
  async drainPendingMediaAuthorizationsForMessage(e, s, t) {
    if (!s.prepareMedia) return;
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    if (!n || !a || !a.pendingMediaAuthorizations?.length) return;
    const l = this.collectMessageBatchLockKeys(i.id, n, a.batchKey);
    if (this.tryAcquireBatchLocks(l))
      try {
        const c = [...a.pendingMediaAuthorizations ?? []];
        for (const d of c) {
          if (!t()) break;
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((b) => b.messageId === e), p = m?.turnTrace?.actionExecution;
          if (!m || !p || !p.pendingMediaAuthorizations?.some((b) => b.requestId === d.requestId))
            continue;
          const v = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, k = (b, y = !0) => {
            const M = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p, w = y ? (P.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : P.pendingMediaAuthorizations ?? [], j = (P.pendingActions?.length ?? 0) + w.length;
            this.commitChatActions(M, A, {
              ...P,
              pendingMediaAuthorizations: w,
              proposalCount: j,
              skippedCount: P.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...P.warnings ?? [], b])],
              status: P.appliedCount > 0 ? "applied" : j > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const b = await s.prepareMedia(v, p.batchKey).catch((y) => ({
              error: y instanceof Error ? y.message : "无法核验本机素材。"
            }));
            if (!t()) break;
            if ("error" in b) {
              k(b.error, !0);
              continue;
            }
            if ("ready" in b && b.ready && s.importMedia) {
              const y = await s.importMedia(b.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!t()) break;
              if (!y.ok) {
                k(y.error, !0);
                continue;
              }
              const M = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((u) => u.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p;
              if (!P.pendingMediaAuthorizations?.some((u) => u.requestId === d.requestId))
                continue;
              const w = jo(
                M,
                [{ action: { ...v, filePath: b.filePath }, media: y.media }],
                d.requestId
              ), j = ut(w.project);
              if (!w.appliedCount || !j.valid) {
                k(
                  w.warnings[0] ?? j.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (P.pendingMediaAuthorizations ?? []).filter(
                (u) => u.requestId !== d.requestId
              ), $ = (P.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(w.project, A, {
                ...P,
                pendingMediaAuthorizations: H,
                proposalCount: $,
                appliedCount: P.appliedCount + w.appliedCount,
                summaryZh: w.summaryZh,
                status: "applied"
              });
            }
          } catch (b) {
            t() && k(b instanceof Error ? b.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(l);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((t) => t.entryId === e.entryId)) return;
    const s = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (t) => ({
        ...t,
        revision: s,
        updatedAt: e.createdAtIso,
        costLedger: [...t.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Xn(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), t = ul.parse({
      ...s.budgetGuard ?? pl,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${t.runCostCapUsd.toFixed(2)} / $${t.projectCostCapUsd.toFixed(2)} / $${t.cycleCostCapUsd.toFixed(2)})`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        budgetGuard: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  updateModelPoolConfig(e) {
    const s = this.getAuthoritativeProject(), t = hl.parse({
      ...s.modelPoolConfig ?? Uo,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${t.enabledModelIds.length} 个云端模型）`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        modelPoolConfig: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Uo;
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
      (n) => ml({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), t = gl.parse({
      ...s.autoApprovePolicy ?? fl,
      ...e
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: t.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        autoApprovePolicy: t
      })
    }), this.publishedRevision = i, this.emit(), t;
  }
  planExecution(e) {
    const s = this.getAuthoritativeProject(), t = vl(s, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), l = qt.parse({
        ...s,
        revision: n,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(s.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== i.decisionId && c.planId !== t.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => l
      }), this.publishedRevision = n, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const s = this.getAuthoritativeProject(), t = Yn(s, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (v) => ({
            ...v,
            revision: p,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(v.pendingNeedsMeCards ?? []).filter(
                (k) => k.planId !== e.plan.planId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = p;
      }
      return this.emit(), t;
    }
    if (t.cancelled) {
      this.activeExecutionPlan = null;
      const p = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (v) => ({
          ...v,
          revision: p,
          updatedAt: i,
          pendingNeedsMeCards: (v.pendingNeedsMeCards ?? []).filter(
            (k) => k.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = p, this.emit(), t;
    }
    const n = this.allocateNextRevision(), a = {
      ...s,
      revision: n,
      updatedAt: i,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (s.pendingNeedsMeCards ?? []).filter(
        (p) => p.planId !== e.plan.planId
      )
    }, l = {
      ...t.approvedPlan,
      baseRevision: n
    }, c = Yn(a, {
      plan: l,
      action: "approve_plan",
      timestampIso: i
    }), d = c.ok && !c.cancelled ? c.approvedPlan : l, m = c.ok && !c.cancelled ? c.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = n, this.emit(), {
      ...t,
      approvedPlan: d,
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
    const s = this.executionRequests, t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = t.get(n.stepId) ?? e(n, s.find((d) => d.stepId === n.stepId));
      t.set(n.stepId, a);
      const { result: l, ledger: c } = await a;
      return c && i.set(n.stepId, c), l;
    }, i);
  }
  async executeActivePlan(e, s) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await bl(i, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
    for (const p of i.stepFingerprintCache ?? [])
      c.set(p.fingerprintSha256, p);
    for (const p of n.newCacheEntries)
      c.set(p.fingerprintSha256, p);
    const d = (i.pendingNeedsMeCards ?? []).filter(
      (p) => p.planId !== t.planId
    ), m = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: a,
        updatedAt: l,
        permissionMode: n.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...n.newLedgerEntries.map((v) => s?.get(v.stepId) ?? v)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            Xn(p.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(c.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, n.ok && (this.activeExecutionPlan = null), this.emit(), n;
  }
  /**
   * Deterministic interactive demo: seeds Clips #1/#2/#4 + audio in SHA-256
   * fingerprint cache (`CACHED $0.00`), then plans partial rerun where only
   * edited Clip #3 Hero Shot (`$0.38`) + Local Grade (`$0.00`) run.
   */
  runDemoCostApprovalScenario() {
    const e = this.getAuthoritativeProject(), s = (/* @__PURE__ */ new Date()).toISOString(), t = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: Ro({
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
        fingerprintSha256: Ro({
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
        fingerprintSha256: Ro({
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
        stepFingerprintCache: t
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
    const t = this.getAuthoritativeProject(), i = (t.conflictSessions ?? []).find(
      (p) => p.status === "open" || p.status === "escalated_manual"
    ), n = i && e.length === 1 ? yl(t, i, e[0], s) : Il(t, e, s), a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
      ...n.session,
      baseRevision: a,
      sourcePatches: n.session.sourcePatches.map((p) => ({
        ...p,
        expectedRevision: a
      })),
      candidates: n.session.candidates.map((p) => ({
        ...p,
        patchPayload: {
          ...p.patchPayload,
          expectedRevision: a
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      c
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${c.conflictId})`,
      apply: (p) => ({
        ...p,
        revision: a,
        updatedAt: l,
        conflictSessions: d,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, this.emit(), {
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
    const e = this.getAuthoritativeProject(), s = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", t = {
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
    return this.triggerMultiBotConflict([t, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const s = this.getAuthoritativeProject(), t = Cl(s, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: c,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (p) => p.conflictId === e.conflictId && p.status !== "resolved" ? {
                ...p,
                baseRevision: c,
                sourcePatches: p.sourcePatches.map((v) => ({
                  ...v,
                  expectedRevision: c
                })),
                candidates: p.candidates.map((v) => ({
                  ...v,
                  patchPayload: {
                    ...v.patchPayload,
                    expectedRevision: c
                  }
                }))
              } : p
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (p) => p.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = c, this.emit();
      }
      return t;
    }
    const i = this.allocateNextRevision(), n = i === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === t.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: i }) : c
    ), a = {
      ...t.project,
      revision: i,
      conflictAuditLog: n
    }, l = n?.[n.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: l,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const s = this.getAuthoritativeProject(), t = Sl(s, e);
    if (!t.ok)
      return t;
    const i = this.allocateNextRevision(), n = {
      ...t.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const s = kl.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === s.decisionId), a = n >= 0 ? i.map((m, p) => p === n ? s : m) : [...i, s], l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: l,
      updatedAt: c,
      pendingNeedsMeCards: a
    }), this.publishedRevision = l, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const s = this.getAuthoritativeProject();
    if (!(s.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = s.id;
    this.history.patchSnapshots((a) => a.id !== n ? a : {
      ...a,
      revision: t,
      updatedAt: i,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (l) => l.decisionId !== e
      )
    }), this.publishedRevision = t, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: t,
        updatedAt: i,
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== e
        )
      })
    }), this.publishedRevision = t, this.emit();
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
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? Ct(
      Ot(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: s?.roomMode ?? i.roomMode,
      linkedBotIds: s?.linkedBotIds ? [...s.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === t.id ? {
      ...c,
      revision: a,
      updatedAt: l,
      defaultResponderBotId: e,
      linkedBotIds: n.linkedBotIds,
      collaborationRoom: {
        ...n,
        messages: c.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: c.collaborationRoom?.executedActionBatchKeys
      }
    } : c), this.publishedRevision = a, this.emit(), n;
  }
  syncDiscoveredStudioBots(e = []) {
    const s = Array.isArray(e) ? e : [];
    this.discoveredBots = s;
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom, n = { ...Ct(
      s,
      i?.messages,
      i?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: l } = n, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === t.id ? {
      ...m,
      revision: c,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: l,
      collaborationRoom: {
        ...n,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = c, this.emit(), n;
  }
  markTerminalHistoryPaired(e, s) {
    let t = this.pairedTerminalHistoryIds.get(e);
    t || (t = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, t)), t.add(s);
  }
  isTerminalHistoryMessagePaired(e, s) {
    return this.pairedTerminalHistoryIds.get(e)?.has(s) ?? !1;
  }
  recordMessageActionPayload(e, s, t) {
    if (!t) return;
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(s, t);
  }
  getMessageActionPayload(e, s, t) {
    const i = t?.get(s.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(s.messageId);
    if (n) return n;
    const a = Ls(s.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (s.senderType === "bot")
      return Ls(js(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, t, i = !1) {
    if (!et(t) || t.senderType !== "bot")
      return;
    const n = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), a = yt(t), l = t.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), d = i ? Os(
      t.senderType,
      t.senderId,
      js(t.content).displayText || t.content
    ) : void 0, m = s.filter((p) => {
      if (p.messageId === t.messageId || c?.has(p.messageId) || p.senderType !== "bot" || p.senderId !== t.senderId || It(p) || et(p) || !No(p)) return !1;
      const v = p.turnTrace?.turnId;
      if (!!(v && !v.startsWith("side_") && !v.startsWith("msg_orca_history_"))) {
        if (v !== l) return !1;
      } else if (!ms(a, yt(p)) || i && d && Os(
        p.senderType,
        p.senderId,
        js(p.content).displayText || p.content
      ) !== d)
        return !1;
      return (Date.parse(p.createdAtIso) || 0) >= n - wt;
    });
    if (m.length !== 0)
      return m.find((p) => (Date.parse(p.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, s = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const i = e.map((p) => bt.parse(p)), n = this.getCollaborationRoom(s), a = this.getAuthoritativeProject().id, l = [];
    for (const p of i) {
      if (et(p) && p.turnTrace?.state === "working") {
        const v = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...n.messages, ...l],
          p
        );
        if (v) {
          this.markTerminalHistoryPaired(a, v.messageId), this.recordConvergedLinks(a, [{
            fromId: p.messageId,
            fromTurnId: p.turnTrace?.turnId,
            toId: v.messageId,
            toTurnId: v.turnTrace?.turnId,
            fromBatchKey: tt(p),
            toBatchKey: tt(v)
          }]);
          continue;
        }
      }
      l.push(p);
    }
    if (l.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), this.getCollaborationRoom(s);
    const c = {
      ...n,
      messages: [...n.messages, ...l]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return t ? this.history.execute({
      label: "追加协作消息",
      apply: (p) => ({
        ...p,
        revision: d,
        updatedAt: m,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((p) => {
      if (p.id !== a) return p;
      const v = p.collaborationRoom ?? Ct(s, [], p.defaultResponderBotId);
      return {
        ...p,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...v, messages: [...v.messages, ...l] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), s), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const s = (t) => t.map(({ botId: i, state: n, activeSummary: a, activeChatId: l, activeSessionCount: c, lastActivityAtIso: d }) => ({
      botId: i,
      state: n,
      activeSummary: a,
      activeChatId: l,
      activeSessionCount: c,
      hasActivityIso: !!d
    }));
    JSON.stringify(s(this.teamLiveStatus)) !== JSON.stringify(s(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, s) {
    const t = this.getAuthoritativeProject().collaborationRoom;
    if (!t) return;
    const i = t.messages.find((c) => c.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, a = this.convergedMessageTargets.get(n);
    if (!a) return;
    let l = a.get(e) ?? (s ? a.get(`turn:${s}`) : void 0);
    for (let c = 0; c < 4 && l; c += 1) {
      const d = t.messages.find((m) => m.messageId === l);
      if (d) return d;
      l = a.get(l);
    }
  }
  recordConvergedLinks(e, s) {
    if (s.length === 0) return;
    let t = this.convergedMessageTargets.get(e);
    t || (t = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, t));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (a, l) => {
      if (!a || !l || a === l) return;
      let c = i.get(a);
      c || (c = /* @__PURE__ */ new Set(), i.set(a, c)), c.add(l);
      let d = i.get(l);
      d || (d = /* @__PURE__ */ new Set(), i.set(l, d)), d.add(a);
    };
    for (const a of s)
      t.set(a.fromId, a.toId), a.fromTurnId && !a.fromTurnId.startsWith("side_") && !a.fromTurnId.startsWith("msg_orca_history_") && t.set(`turn:${a.fromTurnId}`, a.toId), n(a.fromBatchKey, a.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...s) {
    const t = /* @__PURE__ */ new Set(), i = [];
    for (const a of s)
      a && !t.has(a) && (t.add(a), i.push(a));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const a = i.shift(), l = n?.get(a);
      if (l)
        for (const c of l)
          t.has(c) || (t.add(c), i.push(c));
    }
    return [...t];
  }
  isConvergedBatchSettled(e, s, t) {
    if (s.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const i = t?.turnTrace?.actionExecution, n = i?.status, a = st(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !a)
      return !0;
    const l = e.collaborationRoom?.executedActionBatchKeys;
    return !!(l?.length && n !== "proposed" && !a && s.some((c) => l.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const t = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = t.tracks.flatMap(
      (C) => C.clips.map((D) => D.mediaRef.uri)
    ), a = (C) => C.messageId.startsWith("msg_orca_history_") || !!C.turnTrace?.turnId?.startsWith("msg_orca_history_"), l = (C) => {
      if (this.pairedTerminalHistoryIds.get(t.id)?.has(C.messageId))
        return !0;
      if (C.senderType !== "bot" || !C.content.trim()) return !1;
      const D = C.turnTrace?.state;
      if (!(D === void 0 || D === "done" || D === "blocked" || D === "interrupted")) return !1;
      const K = yt(C), q = Date.parse(C.createdAtIso) || 0, Q = C.turnTrace?.turnId, de = !!(Q && !Q.startsWith("side_") && !Q.startsWith("msg_orca_history_"));
      return i.messages.some((X) => {
        if (X.senderType !== "bot" || X.senderId !== C.senderId || !et(X)) return !1;
        const he = yt(X), Y = X.turnTrace?.startedAtMs ?? (Date.parse(X.createdAtIso) || 0);
        if (X.turnTrace?.state === "working")
          return de ? Q === X.turnTrace?.turnId : ms(he, K) && Y <= q + wt;
        if (X.turnTrace?.state === "done") {
          const G = X.turnTrace.completedAtMs ?? (Date.parse(X.createdAtIso) || Y);
          return ms(he, K) && Y <= q + wt && q <= G + fi;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const C of e) {
      C.turnTrace?.turnId && c.set(C.messageId, C.turnTrace.turnId);
      const D = C.senderType === "bot" ? "assistant" : C.senderType, F = D === "assistant" ? xo(D, C.content) : null, K = !!(C.readOnlySideChat || C.turnTrace?.turnId?.startsWith("side_")), q = !a(C) || l(C), Q = !K && q && F && F.actions.length === 0 && F.warnings.length === 0 ? _o(F.content, {
        permissionMode: t.permissionMode,
        existingUris: n
      }) : [], de = C.turnTrace?.actionExecution?.pendingActions?.length ? C.turnTrace.actionExecution.pendingActions : F?.actions.length ? F.actions : Q, X = Ls(de);
      X && d.set(C.messageId, X);
    }
    const m = e.flatMap(({ turnTrace: C, ...D }) => {
      const F = D.senderType === "bot" ? "assistant" : D.senderType, K = D.orcaChatId ?? C?.orcaChatId, q = K ? { orcaChatId: K } : {}, Q = {
        ...K ? { orcaChatId: K } : {},
        ...C?.orcaChatEnvironment ? { orcaChatEnvironment: C.orcaChatEnvironment } : {}
      };
      if (!!(D.readOnlySideChat || C?.turnId?.startsWith("side_"))) {
        const G = xo(F, D.content)?.content?.trim();
        if (!G) return [];
        const ie = C ? {
          turnId: C.turnId,
          state: C.state,
          toolCalls: C.toolCalls,
          ...Q
        } : void 0;
        return [bt.parse({
          ...D,
          ...q,
          readOnlySideChat: !0,
          content: G,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (F === "assistant" && s?.proposeActions) {
        const Y = xo(F, D.content), G = C?.actionExecution?.pendingActions ?? Y?.actions ?? [], ie = C?.actionExecution?.warnings ?? Y?.warnings ?? [], Me = { ...D, turnTrace: C }, ze = !a(Me) || l(Me), We = Y && ze && G.length === 0 && ie.length === 0 ? _o(Y.content, {
          permissionMode: t.permissionMode,
          existingUris: n
        }) : [], ot = G.length > 0 ? G : We;
        if (Y && (ot.length || ie.length)) {
          const Fe = {
            batchKey: Jt(D.messageId, D.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: ot.length,
            summaryZh: ot.length ? "待确认提案" : "未应用时间轴动作",
            status: ot.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: ot
          };
          return [bt.parse({
            ...D,
            ...q,
            roomMessageId: Y.roomMessageId ?? D.roomMessageId,
            content: Y.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: C?.turnId ?? D.messageId,
              state: C?.state ?? "done",
              toolCalls: C?.toolCalls ?? [],
              ...Q,
              actionExecution: Fe
            }
          })];
        }
      }
      const X = Pl(F, D.content);
      if (!X) return [];
      const he = !!(C && (K || C.state === "working"));
      return [bt.parse({
        ...D,
        ...q,
        ...X,
        ...he ? { turnTrace: { ...C, ...Q } } : {}
      })];
    });
    if (m.length === 0) return;
    const p = this.getAuthoritativeProject(), v = p.id, k = this.projectLoadEpoch, b = this.getCollaborationRoom(), y = (C) => {
      const D = this.getMessageActionPayload(v, C, d);
      return Os(
        C.senderType,
        C.senderId,
        D ? JSON.stringify([C.content, D]) : C.content
      );
    }, M = ({ senderType: C, senderId: D, content: F }) => Os(C, D, F), A = ({ senderType: C, senderId: D, roomMessageId: F }) => F && `${C}:${D}:${F.toLowerCase()}`, P = new Map(m.map((C) => [C.messageId, C])), w = new Map(b.messages.map((C) => [C.messageId, C])), j = b.messages.filter((C) => C.turnTrace?.state !== "working"), H = new Set(j.map(A)), $ = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), L = (C, D, F) => {
      const K = C.get(D);
      K ? K.push(F) : C.set(D, [F]);
    };
    for (const C of j) {
      const D = y(C), F = M(C);
      if (L($, D, C), L(u, F, C), !C.roomMessageId || C.readOnlySideChat) {
        const K = !!(C.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(v, C, d));
        K || L(z, D, C), (C.readOnlySideChat || !K) && L(B, F, C);
      }
    }
    const U = (C, D) => {
      if (D.senderType !== "bot" || !D.content.trim() || D.senderId !== C.senderId) return !1;
      const F = yt(C), K = yt(D), q = C.turnTrace?.startedAtMs ?? (Date.parse(C.createdAtIso) || 0), Q = Date.parse(D.createdAtIso) || 0, de = It(D), X = No(D);
      if (et(C)) {
        if (!X || de && (!F || K !== F)) return !1;
        const Y = D.messageId.startsWith("vg_bot_") ? D.messageId.slice(7) : void 0, G = D.turnTrace?.turnId ?? c.get(D.messageId) ?? Y;
        return G && !G.startsWith("side_") && !G.startsWith("msg_orca_history_") ? G === C.turnTrace?.turnId : ms(F, K) && q <= Q + wt;
      }
      if (de) {
        if (!X && D.turnTrace?.state !== "working") return !1;
        const Y = !!(D.turnTrace?.turnId && D.turnTrace.turnId === C.turnTrace?.turnId);
        return (F && K ? F === K : !F && !K || Y) && q <= Q + wt;
      }
      return X ? (!!(F && K) && F === K || M(D) === M(C)) && q <= Q + wt : !1;
    }, ce = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), se = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set(), ke = [], O = [];
    for (const C of m) {
      const D = w.get(C.messageId);
      if (D && D.turnTrace?.state !== "working") {
        se.add(C.messageId);
        continue;
      }
      const F = A(C);
      if (F && H.has(F)) {
        se.add(C.messageId);
        continue;
      }
      const K = Date.parse(C.createdAtIso) || 0, q = y(C), Q = M(C), de = this.getMessageActionPayload(v, C, d), X = F ? [
        ...z.get(q) ?? [],
        ...de ? [] : B.get(Q) ?? []
      ] : [
        ...$.get(q) ?? [],
        ...C.readOnlySideChat ? u.get(Q) ?? [] : []
      ];
      if (X.length > 0) {
        const G = b.messages.find((ie) => {
          if (ie.senderType !== "bot" || ie.turnTrace?.state !== "working" || P.has(ie.messageId) || Re.has(ie.messageId) || !et(ie) && !It(ie) || !U(ie, C)) return !1;
          const Me = ie.turnTrace.startedAtMs ?? (Date.parse(ie.createdAtIso) || 0);
          return K < Me ? !1 : X.every((ze) => {
            const We = ze.turnTrace?.completedAtMs ?? (Date.parse(ze.createdAtIso) || 0);
            return We < Me && K > We || this.isTerminalHistoryMessagePaired(v, ze.messageId);
          });
        });
        if (!G) {
          se.add(C.messageId);
          continue;
        }
        Re.add(G.messageId);
      }
      if (!No(C) || It(C)) continue;
      const he = yt(C), Y = j.find((G) => {
        if (G.senderType !== "bot" || G.senderId !== C.senderId || It(G) || G.turnTrace?.state !== "done" || !et(G) || G.roomMessageId && C.roomMessageId && G.roomMessageId.toLowerCase() !== C.roomMessageId.toLowerCase() || this.getMessageActionPayload(v, G, d) !== de) return !1;
        const Me = yt(G), ze = G.turnTrace.startedAtMs ?? (Date.parse(G.createdAtIso) || 0), We = G.turnTrace.completedAtMs ?? (Date.parse(G.createdAtIso) || ze);
        return M(G) !== Q || !ms(Me, he) || ze > K + wt || K > We + fi ? !1 : !b.messages.some((Ae) => {
          if (Ae.senderType !== "bot" || Ae.turnTrace?.state !== "working" || P.has(Ae.messageId) || !et(Ae) && !It(Ae)) return !1;
          const Fe = Ae.turnTrace.startedAtMs ?? (Date.parse(Ae.createdAtIso) || 0);
          return Fe > We && K >= Fe && U(Ae, C);
        });
      });
      if (Y) {
        ve.add(C.messageId), se.add(C.messageId), this.markTerminalHistoryPaired(v, C.messageId);
        const G = tt(Y), ie = tt(C);
        O.push({
          fromId: C.messageId,
          fromTurnId: C.turnTrace?.turnId,
          toId: Y.messageId,
          toTurnId: Y.turnTrace?.turnId,
          fromBatchKey: ie,
          toBatchKey: G
        }), this.isConvergedBatchSettled(p, [G], Y) && ke.push(ie);
      }
    }
    const x = /* @__PURE__ */ new Set();
    for (const C of b.messages) {
      if (C.senderType !== "bot" || C.turnTrace?.state !== "working" || P.has(C.messageId)) continue;
      const D = et(C);
      if (!It(C) && !D) continue;
      const F = C.turnTrace.startedAtMs ?? (Date.parse(C.createdAtIso) || 0), K = m.filter((Q) => {
        if (se.has(Q.messageId)) return !1;
        if (D) {
          const de = Q.turnTrace?.turnId ?? c.get(Q.messageId);
          if (!!!(de && !de.startsWith("side_") && !de.startsWith("msg_orca_history_")) && x.has(Q.messageId))
            return !1;
        }
        return U(C, Q);
      }), q = K.find((Q) => (Date.parse(Q.createdAtIso) || 0) >= F) ?? K[0];
      q && (ce.add(C.messageId), pe.add(q.messageId), this.markTerminalHistoryPaired(v, q.messageId), D && x.add(q.messageId), O.push({
        fromId: C.messageId,
        fromTurnId: C.turnTrace?.turnId,
        toId: q.messageId,
        toTurnId: q.turnTrace?.turnId,
        fromBatchKey: tt(C),
        toBatchKey: tt(q)
      }));
    }
    this.recordConvergedLinks(v, O);
    const W = ce.size > 0 ? b.messages.filter((C) => !ce.has(C.messageId)) : b.messages, xe = new Map(W.map((C) => [C.messageId, C])), _e = new Set(W.map(({ messageId: C }) => C)), Te = new Set(W.map(A)), Ze = new Set(W.map(y)), De = new Set(W.map(M)), Ne = new Set(
      W.flatMap((C) => {
        if (C.roomMessageId && !C.readOnlySideChat) return [];
        if (!!(C.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(v, C, d)) && !C.readOnlySideChat) return [];
        const F = [y(C)];
        return C.readOnlySideChat && F.push(M(C)), F;
      })
    ), be = /* @__PURE__ */ new Map(), ts = m.filter((C) => {
      if (ve.has(C.messageId)) return !1;
      const D = xe.get(C.messageId);
      if (D)
        return (D.turnTrace?.state !== C.turnTrace?.state || D.content !== C.content || D.orcaChatId !== C.orcaChatId) && be.set(C.messageId, C), !1;
      const F = A(C), K = y(C), q = M(C), Q = !!this.getMessageActionPayload(v, C, d), de = pe.has(C.messageId);
      return _e.has(C.messageId) || F && Te.has(F) || !de && (F ? Ne.has(K) || !Q && Ne.has(q) : Ze.has(K) || C.readOnlySideChat && De.has(q)) ? !1 : (_e.add(C.messageId), Te.add(F), Ze.add(K), De.add(q), (!F || C.readOnlySideChat) && (Ne.add(K), C.readOnlySideChat && Ne.add(q)), !0);
    });
    for (const C of [...ts, ...be.values()])
      this.recordMessageActionPayload(
        v,
        C.messageId,
        this.getMessageActionPayload(v, C, d)
      );
    if (ts.length || be.size > 0 || ce.size > 0 || ke.length > 0) {
      const C = this.allocateNextRevision(), D = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((F) => {
        if (F.id !== v) return F;
        const K = F.collaborationRoom ?? Ct(
          Ot(F.defaultResponderBotId),
          [],
          F.defaultResponderBotId
        ), q = ce.size > 0 ? K.messages.filter((he) => !ce.has(he.messageId)) : K.messages, de = [...be.size > 0 ? q.map((he) => be.get(he.messageId) ?? he) : q, ...ts].map((he) => ({
          message: he,
          timestamp: Date.parse(he.createdAtIso) || 0
        }));
        de.sort((he, Y) => he.timestamp - Y.timestamp);
        const X = ke.length > 0 ? [.../* @__PURE__ */ new Set([...K.executedActionBatchKeys ?? [], ...ke])] : K.executedActionBatchKeys;
        return {
          ...F,
          revision: C,
          updatedAt: D,
          collaborationRoom: {
            ...K,
            ...X ? { executedActionBatchKeys: X } : {},
            messages: de.map(({ message: he }) => he)
          }
        };
      }), ke.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = C, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const ys = () => this.isCurrentProject(v, k) && (s.isCurrent?.() ?? !0);
    for (const { messageId: C, turnTrace: D, readOnlySideChat: F } of m) {
      if (!ys()) break;
      if (F || D?.turnId?.startsWith("side_") || !st(D?.actionExecution)) continue;
      const q = this.getCollaborationRoom().messages.find((Me) => Me.messageId === C);
      if (!q) continue;
      const Q = q.turnTrace?.actionExecution;
      if (!st(Q) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(v, Q?.batchKey ?? "", tt(q)),
        q
      )) continue;
      const de = !!Q?.pendingActions?.some(({ type: Me }) => Me === "import_local_media"), X = C.startsWith("msg_orca_history_") || !!D?.turnId?.startsWith("msg_orca_history_"), he = pe.has(C) || !!this.pairedTerminalHistoryIds.get(v)?.has(C), Y = X && !he;
      if (Y && !de)
        continue;
      const G = Y ? Q.pendingActions.filter(({ type: Me }) => Me === "import_local_media") : Q.pendingActions, ie = !Y && (de ? !!s.importMedia : !0) && (s.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        q,
        Q,
        G,
        ie ? s.importMedia : void 0,
        s.prepareMedia,
        !ie,
        ys
      );
    }
  }
  async receiveChatActionReply(e, s, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && et(e) && !i.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), l = Jt(e.turnTrace.turnId, e.messageId), c = n ? tt(n) : void 0;
    this.recordConvergedLinks(i.id, a && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: l,
      toBatchKey: c
    }] : []);
    const d = this.collectConvergedBatchKeys(i.id, l, c);
    if (this.isConvergedBatchSettled(i, d, n)) return !0;
    const { displayText: m, actions: p, warnings: v } = js(e.content), k = p.length === 0 && v.length === 0 ? _o(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap(($) => $.clips.map((u) => u.mediaRef.uri))
    }) : p, b = Ls(k);
    if (!k.length && !v.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const y = a && c ? c : l, M = i.permissionMode === "plan_only", A = M ? k : k.filter(($) => $.type === "propose_ai_generation"), P = {
      batchKey: y,
      appliedCount: 0,
      skippedCount: v.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: v,
      pendingActions: A
    }, w = a && n ? n : e, j = w.turnTrace ?? e.turnTrace, H = {
      ...w,
      content: m || (a ? w.content : "已收到时间轴动作。"),
      turnTrace: {
        ...j,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : j.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: P
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, b), a && this.recordMessageActionPayload(i.id, e.messageId, b), !M || t ? this.applyChatActions(H, P, k, s, t, M) : (this.commitChatActions(i, H, P), !0);
  }
  async adoptChatActions(e, s, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((l) => l.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && st(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, s, t);
  }
  async applySinglePendingMedia(e, s, t, i, n, a, l) {
    const c = this.getAuthoritativeProject(), d = c.collaborationRoom?.messages.find((se) => se.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((se) => se.requestId === s);
    if (!d || !m || !p) return { succeeded: !1 };
    const { filePath: v, targetTrack: k, startFrame: b, startSec: y, title: M, replaceTrack: A, parentDir: P } = p, w = {
      type: "import_local_media",
      filePath: v,
      targetTrack: k,
      startFrame: b,
      startSec: y,
      title: M,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, j = async (se, Re) => {
      const ke = this.getAuthoritativeProject(), O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? ke.collaborationRoom?.messages.find((be) => be.messageId === e) ?? d, x = O.turnTrace?.actionExecution ?? m, W = Re ? await hi([w], n, x.batchKey) : void 0;
      if (!l()) return { succeeded: !1 };
      const xe = this.getAuthoritativeProject(), _e = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? xe.collaborationRoom?.messages.find((be) => be.messageId === e) ?? O, Te = _e.turnTrace?.actionExecution ?? x;
      if (!Te.pendingMediaAuthorizations?.some((be) => be.requestId === s))
        return { succeeded: !1 };
      const Ze = W ? (Te.pendingMediaAuthorizations ?? []).filter((be) => be.requestId !== s).concat(W.pending) : Te.pendingMediaAuthorizations, De = [...Te.pendingActions ?? [], ...W?.ready ?? []], Ne = De.length + (Ze?.length ?? 0);
      return this.commitChatActions(xe, _e, {
        ...Te,
        pendingMediaAuthorizations: Ze,
        pendingActions: De,
        proposalCount: Ne,
        status: Te.appliedCount > 0 ? "applied" : Ne ? "proposed" : "skipped",
        skippedCount: Te.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Te.warnings ?? [], se, ...W?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = Xd(c, p);
    if (H) return await j(H);
    const $ = await a({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!l()) return { succeeded: !1 };
    if (!$.ok) return await j($.error, $.refresh);
    const u = this.getAuthoritativeProject(), z = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? u.collaborationRoom?.messages.find((se) => se.messageId === e) ?? d, B = z.turnTrace?.actionExecution ?? m;
    if (!B.pendingMediaAuthorizations?.some((se) => se.requestId === s))
      return { succeeded: !1 };
    const L = jo(u, [{ action: w, media: $.media }], s), U = ut(L.project);
    if (!L.appliedCount || !U.valid)
      return await j(L.warnings[0] ?? U.issues[0]?.message ?? "无法插入目标轨道。");
    const ce = (B.pendingMediaAuthorizations ?? []).filter((se) => se.requestId !== s), pe = (B.pendingActions?.length ?? 0) + ce.length;
    let ve;
    return this.commitChatActions(L.project, z, {
      ...B,
      pendingMediaAuthorizations: ce,
      proposalCount: pe,
      appliedCount: B.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const se = i({ requestId: s, authorizeDirectory: t });
      return se.ok ? !0 : (ve = se, !1);
    }), ve ? await j(ve.error, ve.refresh) : { succeeded: !0, parentDir: P };
  }
  async confirmChatMedia(e, s, t, i, n, a) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((b) => b.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((b) => b.requestId === s);
    if (!i || !a || !d || !m || !p) return;
    const v = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(v)) return;
    const k = () => this.isCurrentChatSession(l.id, c);
    try {
      const b = await this.applySinglePendingMedia(e, s, t, i, n, a, k);
      if (!b.succeeded || !t || !b.parentDir || !k()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], A = (j) => {
        const H = j.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, P = A(b.parentDir), w = M.filter((j) => j.requestId !== s && A(j.parentDir) === P).map((j) => j.requestId);
      for (const j of w) {
        if (!k()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, j, !1, i, n, a, k);
      }
    } finally {
      this.releaseBatchLocks(v);
    }
  }
  async confirmAllChatMedia(e, s, t, i, n, a) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((y) => y.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const p = (m.pendingMediaAuthorizations?.length ?? 0) > 0, v = st(m);
    if (!p && !v || p && (!t || !n)) return;
    const k = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(k)) return;
    const b = () => this.isCurrentChatSession(l.id, c);
    try {
      const y = (m.pendingMediaAuthorizations ?? []).map((P) => P.requestId);
      for (const P of y) {
        if (!b()) break;
        const w = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(w, P, s, t, i, n, b);
      }
      if (!b()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), A = M?.turnTrace?.actionExecution;
      M && A && A.pendingActions && st(A) && await this.applyChatActionsUnlocked(M, A, A.pendingActions, a, i, !1, b);
    } finally {
      this.releaseBatchLocks(k);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const s = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return s !== void 0 && this.canUndoChatActions(s) && this.undo();
  }
  collectMessageBatchLockKeys(e, s, t) {
    const i = this.findConvergedCollaborationMessage(s.messageId, s.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      t,
      Jt(s.turnTrace?.turnId ?? s.messageId, s.messageId),
      i ? tt(i) : void 0
    ).map((a) => JSON.stringify([e, a]));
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
    const t = this.getAuthoritativeProject(), i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      t.id,
      s.batchKey,
      Jt(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? tt(i) : void 0
    );
    return this.isConvergedBatchSettled(t, n, i) ? { settled: !0 } : { settled: !1, current: t, canonical: i };
  }
  async applyChatActions(e, s, t, i, n, a = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(c.id, e, s.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, s, t, i, n, a, l);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, s, t, i, n, a = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: p, warnings: v } = await hi(t, n, s.batchKey);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: b, warnings: y } = a ? { edits: [], warnings: [] } : await Qd(m, i);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    const M = this.resolvePostAwaitChatActionTarget(e, s);
    if (M.settled) return !0;
    const { current: A, canonical: P } = M;
    if (!P && this.convergedMessageTargets.get(A.id)?.has(e.messageId))
      return !0;
    const w = !!(P && P.messageId !== e.messageId), j = P?.turnTrace?.actionExecution ?? s, H = P ? w ? {
      ...P,
      content: P.content || e.content,
      roomMessageId: P.roomMessageId ?? e.roomMessageId,
      orcaChatId: P.orcaChatId ?? e.orcaChatId,
      turnTrace: P.turnTrace ? {
        ...P.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : P.turnTrace.toolCalls,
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
      ...P,
      ...e,
      turnTrace: e.turnTrace ? {
        ...P.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: P.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : P.turnTrace
    } : e, $ = jo(A, b, j.batchKey), u = a ? m : m.filter((U) => U.type === "propose_ai_generation"), z = [...j.pendingMediaAuthorizations ?? [], ...p], B = u.length + z.length, L = j.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, H, {
      ...j,
      appliedCount: L,
      proposalCount: B,
      pendingActions: u,
      pendingMediaAuthorizations: z,
      skippedCount: j.skippedCount + v.length + y.length + $.skippedCount,
      warnings: [...j.warnings ?? [], ...v, ...y, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : L ? j.summaryZh : B ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : B ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, t, i) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const y = ut(e);
      y.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...y.issues.map(({ code: M, message: A }) => `${M}: ${A}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !st(t) && !t.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      Jt(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [t.batchKey], p = (y, M) => {
      if (y.id !== e.id) return y;
      const A = y.collaborationRoom ?? { ...a, messages: [] }, P = { ...s, turnTrace: { ...s.turnTrace, actionExecution: M } };
      return {
        ...y,
        revision: l,
        updatedAt: c,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...m])],
          messages: A.messages.some((w) => w.messageId === s.messageId) ? A.messages.map((w) => w.messageId === s.messageId ? P : w) : [...A.messages, P]
        }
      };
    }, v = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, k = p(n, v), b = qt.parse(p(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(b), this.history.patchSnapshots((y) => p(y, v)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => b }, k), this.publishedRevision = l, this.selectedClipId = b.selectedClipId ?? null, this.playhead = { ...b.playhead }, t.status === "applied") {
        const y = Bo(n, b);
        y && this.choreographer.startChoreography(
          y,
          {
            botId: s.senderId,
            displayName: s.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(b), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, s, t) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((p) => p.messageId === e);
    if (!n?.turnTrace) return;
    const a = {
      ...n,
      content: t?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...t?.trace,
        state: s,
        ...s === "interrupted" && t?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!t?.trace?.activitySteps && s === "interrupted" && n.turnTrace.activitySteps?.length ? {
          activitySteps: n.turnTrace.activitySteps.map(
            (p) => p.state === "running" ? { ...p, state: "interrupted" } : p
          )
        } : {},
        toolCalls: t?.toolCalls ?? n.turnTrace.toolCalls.map(
          (p) => s === "interrupted" && p.status === "running" ? { ...p, status: "interrupted" } : p
        )
      }
    };
    if (a.content === n.content && JSON.stringify(a.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const l = bt.parse(a), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (p) => {
      const v = p.collaborationRoom;
      return p.id !== i.id || !v?.messages.some((k) => k.messageId === e) ? p : {
        ...p,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...v, messages: v.messages.map((k) => k.messageId === e ? l : k) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${s})`, apply: m }), this.publishedRevision = c, this.syncChoreographerLiveState(), this.emit();
  }
  setActivePendingMessageIds(e) {
    this.hasActivePendingTracker = !0, this.activePendingMessageIds = new Set(e);
  }
  sanitizeProjectForSave(e, s = Date.now()) {
    const t = this.hasActivePendingTracker ? 6e4 : 9e5, i = new Set(this.teamLiveStatus.filter((a) => a.state === "idle").map((a) => a.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...i.size > 0 ? { idleBotIds: i } : {},
      nowMs: s,
      staleThresholdMs: t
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
    const t = e.collaborationRoom;
    if (!t?.messages.length) return null;
    const i = s.nowMs ?? Date.now(), n = s.staleThresholdMs ?? 15 * 6e4;
    let a = !1;
    const l = t.messages.map((c) => {
      const d = c.turnTrace;
      if (!d || d.state !== "working" || s.activePendingMessageIds.has(c.messageId)) return c;
      const m = !!s.idleBotIds?.has(c.senderId), p = d.orcaChatId ? s.activeWorkingChatIds?.has(d.orcaChatId) : !1, v = s.activeWorkingChatIds !== void 0 && !p, k = d.startedAtMs === void 0, b = d.startedAtMs !== void 0 && i - d.startedAtMs > n;
      if (!m && !v && !k && !b)
        return c;
      a = !0;
      const y = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !d.activitySteps?.length && d.toolCalls.length === 0, M = y || b ? d.startedAtMs ?? i : i, A = d.startedAtMs !== void 0 ? Math.max(d.startedAtMs, M) : M, P = {
        ...d,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: A,
        ...d.activitySteps?.length ? {
          activitySteps: d.activitySteps.map(
            (w) => w.state === "running" ? { ...w, state: "interrupted" } : w
          )
        } : {},
        toolCalls: d.toolCalls.map(
          (w) => w.status === "running" ? { ...w, status: "interrupted" } : w
        )
      };
      return bt.parse({
        ...c,
        content: y ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: P
      });
    });
    return a ? l : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    const s = this.getAuthoritativeProject(), t = s.collaborationRoom;
    if (!t?.messages.length) return 0;
    const i = this.buildReconciledWorkingMessages(s, e);
    if (!i) return 0;
    const n = i.reduce(
      (c, d, m) => d !== t.messages[m] ? c + 1 : c,
      0
    ), a = this.allocateNextRevision(), l = (c) => c.id !== s.id || !c.collaborationRoom ? c : {
      ...c,
      revision: a,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: i
      }
    };
    return this.history.patchSnapshots(l), this.publishedRevision = a, this.syncChoreographerLiveState(), this.emit(), n;
  }
  dispatchCollaborationRoomTurn(e, s = []) {
    const t = s.length > 0 ? s : Ot(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = Ho(e.content), n = Us(i), a = n ? Ct() : this.getCollaborationRoom(t), l = !n && a.roomMode === "local_builtin_studio", c = Tl(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${Lo(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = bt.parse({
      messageId: p,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      mentions: [...c.mentions],
      routedToBotIds: l ? [] : [...c.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: d
    });
    if (!n) {
      const B = l ? Ml : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${p}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: B,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([v, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: v,
        replyMessage: L,
        routedToBotIds: v.routedToBotIds,
        summaryZh: B
      };
    }
    const k = c.routedToBotIds[0], y = t.find((B) => B.botId === k)?.displayName ?? "分镜导演", M = Date.now();
    let A, P = "", w = "ovs.timeline.inspect", j = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const B = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", j = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}`, P = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const B = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = c.slashCommand === "/grade" ? B || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? B || "副歌重拍再卡紧一点" : B || "优化当前片段节奏与画面表现", U = this.dispatchNaturalLanguageInstruction(L);
      A = U.patch?.patchId, w = U.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", j = U.summaryZh, P = U.summaryZh;
    }
    const H = Math.max(4, Date.now() - M), $ = `msg_b_${Lo(`${p}:${k}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, z = bt.parse({
      messageId: $,
      senderType: "bot",
      senderId: k,
      senderName: y,
      content: c.isOfflineBuiltin ? `本地预览：${P}` : P,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${y}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${y}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${y}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${$}`,
            toolName: w,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: u,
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
    return this.appendCollaborationMessages([v, z], t), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: z,
      routedToBotIds: c.routedToBotIds,
      ...c.slashCommand ? { slashCommand: c.slashCommand } : {},
      summaryZh: P,
      ...A ? { linkedPatchId: A } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Ll(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Fl(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, s = e.id, t = this.allocateNextRevision(), i = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = t, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, s = e.id, t = this.allocateNextRevision(), i = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = t, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== s ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function bi(h, e) {
  let s = !0, t = !1, i;
  const n = async () => {
    if (!(!s || t || document.hidden)) {
      window.clearTimeout(i), t = !0;
      try {
        await h(() => s);
      } catch {
      } finally {
        t = !1, s && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    s = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function yi(h, e, s, t) {
  const i = e?.turnTrace?.actionExecution;
  e && i && st(i) && h.getSnapshot().project.permissionMode !== "plan_only" && (await t?.(), await h.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function gu(h, e, s, t) {
  const i = Math.max(1, s), n = Math.max(1, Math.floor(t)), a = Math.max(0, Math.floor(h)) % n, l = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (a + l) % n;
}
const jt = [];
function J(h) {
  const e = f.useRef(h);
  return e.current = h, f.useCallback((...s) => e.current(...s), []);
}
async function fu(h) {
  const { action: e, options: s, store: t, hostAdapter: i, boundProjectPath: n, bindProject: a } = h;
  let l = n ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(l) && (l = null), !l && i?.bindAndWatchProjectFile && (l = await a(), !l))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!i?.runGitHubAction)
    return t.setGitHubBinding({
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
    const c = s?.repoFullName?.trim(), d = await i.runGitHubAction({
      action: e,
      projectFilePath: l,
      ...c ? { repoFullName: c } : {},
      ...s?.branchName ? { branchName: s.branchName } : {},
      ...s?.commitMessage ? { commitMessage: s.commitMessage } : {},
      ...s?.prTitle ? { prTitle: s.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((v) => d.message.includes(v)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Xt(d.message ?? "", d.errorCode)
    };
  } catch (c) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Xt(c)
    };
  }
}
const Fs = 10 * 6e4, vu = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, $o = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: xl,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Ii({
  store: h,
  hostAdapter: e,
  carrierMode: s = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: l = !1,
  initialGitHubPopoverOpen: c = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: p = !1,
  initialTeamWizardTab: v = "import-group",
  initialProvisioningMode: k = "safe_bridge_guided",
  initialExistingGroups: b,
  initialPluginProposalsPopoverOpen: y = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: P,
  initialVirtualGroupRelayStatus: w = null,
  initialTheme: j = "dark",
  botClockNowMs: H
} = {}) {
  const $ = f.useMemo(
    () => Rl(s),
    [s]
  ), u = f.useMemo(
    () => h ?? new mu(),
    [h]
  ), z = f.useRef(null), [B, L] = f.useState(
    () => u.getSnapshot()
  ), [U, ce] = f.useState(t), [pe, ve] = f.useState(j), [se, Re] = f.useState(
    a
  ), [ke, O] = f.useState(0), x = wd(z, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: se
  }), [W, xe] = f.useState(
    l
  ), [_e, Te] = f.useState(
    c
  ), [Ze, De] = f.useState(!1), [Ne, be] = f.useState(!1), [ts, ys] = f.useState([]), [C, D] = f.useState(!1), [F, K] = f.useState(null), [q, Q] = f.useState(!1), [de, X] = f.useState(null), [he, Y] = f.useState(!1), G = f.useRef(0), ie = f.useRef(0), [Me, ze] = f.useState(!0), [We, ot] = f.useState(!1), [Ae, Fe] = f.useState(
    y
  ), [Ks, Vs] = f.useState(
    m
  ), [Ki, qe] = f.useState(null), [Vi, nt] = f.useState("info"), [Zi, St] = f.useState(null), [Zs, Qo] = f.useState(
    p
  ), [zi, Wi] = f.useState(v), [ht, zs] = f.useState(k), [Jo, Xo] = f.useState(() => b ?? []), [qi, Yo] = f.useState(!1), [Qi, Dt] = f.useState(!1), [Ws, Ji] = f.useState(null), ss = f.useRef(0), it = f.useRef(/* @__PURE__ */ new Set()), [en, Is] = f.useState(
    () => /* @__PURE__ */ new Set()
  ), qs = e?.onProviderNeedsMeCard;
  f.useEffect(() => {
    if (!qs) return;
    const o = qs((r) => {
      u.upsertPendingNeedsMeCard(r);
    });
    return () => {
      o?.();
    };
  }, [qs, u]);
  const Qs = e?.onVaultBalanceUpdated;
  f.useEffect(() => {
    if (!Qs) return;
    const o = Qs((r) => {
      As((g) => {
        const I = g.find((T) => T.providerId === r.providerId);
        if (I?.lastBalance && Date.parse(I.lastBalance.checkedAtIso) > Date.parse(r.balance.checkedAtIso))
          return g;
        const S = r.record ?? (I ? { ...I, lastBalance: r.balance } : null);
        return S ? [...g.filter((T) => T.providerId !== r.providerId), S] : g;
      });
    });
    return () => {
      o?.();
    };
  }, [Qs]);
  const Xi = f.useCallback(
    (o) => {
      u.upsertPendingNeedsMeCard(o);
    },
    [u]
  ), Yi = f.useCallback(
    (o) => {
      u.removePendingNeedsMeCard(o);
    },
    [u]
  ), Cs = (o) => {
    ss.current++, Ji(o);
  }, [ea, Qe] = f.useState(null), [ta, at] = f.useState("info"), [sa, Js] = f.useState(!1), [oa, Xs] = f.useState(!1), [na, Je] = f.useState(null), [tn, Ys] = f.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [sn, on] = f.useState(), Nt = f.useRef(), [ia, aa] = f.useState(
    null
  );
  f.useEffect(() => {
    let o = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !o && r && typeof r.healthy == "boolean" && aa(r);
      }).catch(() => {
      }), () => {
        o = !0;
      };
  }, [e]);
  const [ra, ca] = f.useState(null), [eo, nn] = f.useState({}), [la, da] = f.useState([]), [Ue, ua] = f.useState("local"), [to, so] = f.useState([]), [pa, an] = f.useState(!1), [oo, Ss] = f.useState([]), [ha, rn] = f.useState(!1), [rt, no] = f.useState(null), [kt, $t] = f.useState(null), [os, Lt] = f.useState(null), [ma, Ft] = f.useState(!1), [ga, ks] = f.useState([]), [fa, Ps] = f.useState({}), [va, cn] = f.useState(!1), [Ts, ba] = f.useState(!1), [ya, io] = f.useState(!1), [Ia, ln] = f.useState("soul"), [Ca, dn] = f.useState(null), [ao, Ms] = f.useState(w), Xe = f.useRef(0), un = f.useRef(null), ye = f.useRef(/* @__PURE__ */ new Map()), Rs = f.useRef(() => {
  });
  f.useEffect(() => {
    const o = un.current;
    o !== null && (o.projectId !== B.project.id || o.epoch !== B.projectChatEpoch || o.store !== u) && (Xe.current += 1, Ms(null)), un.current = {
      projectId: B.project.id,
      epoch: B.projectChatEpoch,
      store: u
    };
    const r = ye.current;
    return () => {
      r.clear(), ye.current = /* @__PURE__ */ new Map(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [B.project.id, B.projectChatEpoch, u]);
  const [Sa, ka] = f.useState([]), [ge, xs] = f.useState(
    () => A && A.length > 0 ? A : Ot(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Pa, pn] = f.useState(
    void 0
  ), [ro, co] = f.useState(
    i
  ), [Ut, _s] = f.useState(
    n
  ), [Ta, Ma] = f.useState(null), [Ra, hn] = f.useState("otio"), [Ht, xa] = f.useState(!1), [Ye, He] = f.useState(
    d
  ), [_a, Aa] = f.useState(50), [Pt, ct] = f.useState(null), [ns, Tt] = f.useState(null), [lo, je] = f.useState(!1), [uo, mn] = f.useState(!1), [Ba, As] = f.useState([]), [gn, fn] = f.useState(!1), [ue, mt] = f.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Ce = f.useRef(ue);
  Ce.current = ue;
  const lt = `${B.project.id}\0${ue ?? ""}`, Mt = f.useRef(lt);
  Mt.current = lt;
  const [vn, is] = f.useState(() => ({ scopeKey: lt, urls: {} })), po = vn.scopeKey === lt ? vn.urls : {}, ho = f.useRef(po);
  ho.current = po;
  const bn = f.useCallback((o) => {
    if (o.length === 0) return;
    const r = Mt.current;
    is((g) => {
      const I = g.scopeKey === r ? g.urls : {};
      return {
        scopeKey: r,
        urls: { ...I, ...Object.fromEntries(o) }
      };
    });
  }, []), [yn, Ge] = f.useState(), Gt = f.useRef(!1), Bs = f.useMemo(() => {
    const o = /* @__PURE__ */ new Set(), r = [
      ...B.project.tracks,
      ...(B.project.timelines ?? []).flatMap((g) => g.tracks)
    ];
    for (const g of r)
      for (const I of g.clips)
        for (const S of [I.mediaRef, ...I.takes.map((T) => T.mediaRef)])
          S.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(S.uri) && o.add(S.uri);
    return o;
  }, [B.project.tracks, B.project.timelines]), mo = f.useMemo(
    () => [...Bs].sort().join("\0"),
    [Bs]
  ), In = f.useRef(Bs);
  In.current = Bs, f.useEffect(() => {
    ho.current = {}, is(
      (o) => o.scopeKey === lt ? o : { scopeKey: lt, urls: {} }
    );
  }, [lt]), f.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((o) => {
        if (o.projectScope && o.projectScope !== Mt.current || !In.current.has(o.originalUri)) return;
        const r = Mt.current;
        is((g) => {
          const I = g.scopeKey === r ? g.urls : {};
          return I[o.originalUri] === o.proxyUrl ? g : {
            scopeKey: r,
            urls: { ...I, [o.originalUri]: o.proxyUrl }
          };
        });
      });
  }, [e]), f.useEffect(() => {
    if (!e || !mo) return;
    const r = mo.split("\0").filter(Boolean).filter((T) => !ho.current[T]);
    if (r.length === 0) return;
    let g = !0;
    const I = lt, S = (T) => {
      !g || T.length === 0 || is((R) => {
        if (Mt.current !== I) return R;
        const N = R.scopeKey === I ? R.urls : {};
        return {
          scopeKey: I,
          urls: { ...N, ...Object.fromEntries(T) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(r.slice(0, 200)).then((T) => {
        if (!g || !T) return;
        const R = Object.entries(T).filter(
          ([, N]) => typeof N == "string" && N.length > 0
        );
        S(R);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const T = e.resolveMediaPlaybackUrl;
      Promise.all(
        r.slice(0, 64).map(async (R) => {
          try {
            const N = await T(R);
            return N ? [R, N] : null;
          } catch {
            return null;
          }
        })
      ).then((R) => {
        const N = R.filter((_) => _ !== null);
        S(N);
      });
    }
    return () => {
      g = !1;
    };
  }, [e, mo, lt]), f.useEffect(() => {
    if (Ut) return;
    let o = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      o && mn(r);
    }).catch(() => {
      o && mn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Ut]);
  const go = f.useCallback(
    async (o) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(o), g = r.lastBalance ?? r.balance;
      As((I) => {
        const S = I.find((R) => R.providerId === o), T = r.record ?? (S ? { ...S, lastBalance: g } : null);
        return T ? [...I.filter((R) => R.providerId !== o), T] : I;
      });
    },
    [e]
  ), [Ea, Cn] = f.useState(!1), [wa, te] = f.useState(null), [ja, le] = f.useState(null), [Ke, Rt] = f.useState(
    M
  ), [Sn, gt] = f.useState(!1), [Oa, Da] = f.useState(null), [kn, xt] = f.useState(null), [Na, Kt] = f.useState(!1), [$a, Be] = f.useState(
    null
  );
  f.useEffect(() => (L(u.getSnapshot()), u.subscribe(() => {
    const o = u.getSnapshot();
    L(o);
    const r = o.project.orcaConnection?.boundProjectPath ?? null;
    r && (Ce.current = r, mt((g) => g === r ? g : r)), Mt.current = `${o.project.id}\0${r ?? Ce.current ?? ""}`;
  })), [u]), f.useEffect(() => {
    if (!e) return;
    let o = !0;
    const r = e.subscribeProjectSync((S) => {
      u.mergeExternalProjectDocument(S);
    }), g = e.subscribeProjectFileChanges?.((S) => {
      S.filePath && mt(S.filePath), S.project ? (S.liveSession ? u.applyLiveProjectDocument(S.project) : u.mergeExternalProjectDocument(S.project), xt(`已同步外部更新：${S.filePath.split(/[/\\]/).pop()}`)) : S.error && u.setOrcaConnection({
        liveSyncPhase: S.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: S.error
      }, !1);
    }), I = e.onThemeChange((S) => {
      ve(S);
    });
    return e.discoverStudioBots && !A ? (gt(!0), e.discoverStudioBots({ activeProjectPath: ue }).then((S) => {
      if (!o) return;
      Nt.current = S.groupBindingSignature;
      const T = Array.isArray(S?.discoveredBots) ? S.discoveredBots : [];
      Rt(S), xs(T), pn(S?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!S?.runtimeReachable,
        connectedBotNames: T.filter(ei).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(T);
    }).catch(() => {
      o && Rt($o);
    }).finally(() => {
      o && gt(!1);
    })) : e.probeOrcaHost && !M && (gt(!0), e.probeOrcaHost().then((S) => {
      o && (Rt(S), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: S.runtimeReachable
      }, !1));
    }).catch(() => {
      o && Rt($o);
    }).finally(() => {
      o && gt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((S) => {
      o && (Da(S), S.boundProjectPath && (Ce.current = S.boundProjectPath, mt(S.boundProjectPath)));
    }).catch(() => {
    }), () => {
      o = !1, r(), g?.(), I();
    };
  }, [e, u, M]), f.useEffect(() => {
    if (!e) return;
    let o = !0;
    return e.listOrchestrationEnvironments && Ke?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      o && Array.isArray(r) && da(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ke?.runtimeReachable ? (an(!0), e.listInstalledAgentEngines({ environmentId: Ue }).then((r) => {
      !o || !Array.isArray(r) || (so(r), r.length > 0 && no(
        (g) => g && r.some((I) => I.agentId === g) ? g : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      o && so([]);
    }).finally(() => {
      o && an(!1);
    })) : Ke?.runtimeReachable || (so([]), Ss([])), () => {
      o = !1;
    };
  }, [e, Ke?.runtimeReachable, Ue]), f.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ke?.runtimeReachable || !rt) {
      Ss([]);
      return;
    }
    let o = !0;
    return rn(!0), e.listAgentEngineModels({
      environmentId: Ue,
      agentId: rt
    }).then((r) => {
      if (!o || !Array.isArray(r)) return;
      Ss(r);
      const g = r.find((I) => I.modelId === kt) ?? r.find((I) => I.isDefault) ?? r[0];
      g ? ($t(g.modelId), Lt(
        (I) => I && g.efforts.includes(I) ? I : g.defaultEffort ?? g.efforts[0] ?? null
      )) : ($t(null), Lt(null));
    }).catch(() => {
      o && Ss([]);
    }).finally(() => {
      o && rn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Ke?.runtimeReachable, Ue, rt]), f.useEffect(() => {
    if (typeof window > "u") return;
    const o = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.tagName === "SELECT" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "o" ? (r.preventDefault(), zn()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [u]), f.useEffect(() => {
    if (typeof window > "u" || x.expandedZone === "none") return;
    const o = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const N = R.tagName;
      return N === "INPUT" || N === "TEXTAREA" || N === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, I = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(o))
        return !0;
      try {
        if (R.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, S = () => {
      if (typeof document > "u") return !1;
      const R = z.current ? [z.current, document] : [document];
      for (const N of R) {
        if (N.querySelector(r))
          return !0;
        try {
          if (N.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, T = (R) => {
      R.key === "Escape" && (R.defaultPrevented || ro || Ut || Ks || Zs || W || _e || Ze || Ae || Ne || g(R.target) || I(R.target) || typeof document < "u" && (g(document.activeElement) || I(document.activeElement)) || S() || (R.preventDefault(), x.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", T, !1), () => window.removeEventListener("keydown", T, !1);
  }, [
    x.expandedZone,
    x.restoreExpandedZone,
    ro,
    Ut,
    Ks,
    Zs,
    W,
    _e,
    Ze,
    Ae,
    Ne
  ]);
  const Pn = f.useRef(B.projectLoadEpoch);
  f.useEffect(() => {
    Pn.current !== B.projectLoadEpoch && (Pn.current = B.projectLoadEpoch, je(!1), Ge(void 0));
  }, [B.projectLoadEpoch]), f.useEffect(() => {
    if (!lo) return;
    const o = Math.max(1, B.project.settings.fps), r = u.getSnapshot().project.playhead.value, g = () => typeof performance < "u" ? performance.now() : Date.now(), I = g();
    let S = r, T = 0, R = !1;
    const N = () => {
      if (R) return;
      const _ = Math.max(1, Hd(u.getSnapshot().project, 15)), V = gu(r, g() - I, o, _);
      V !== S && (S = V, u.scrubPlayhead(re(V, o))), T = requestAnimationFrame(N);
    };
    return T = requestAnimationFrame(N), () => {
      R = !0, cancelAnimationFrame(T);
    };
  }, [lo, B.project.settings.fps, B.project.activeTimelineId, u]);
  const { project: E } = B, Vt = E.costLedger?.length ?? 0, Es = f.useRef({
    projectId: E.id,
    count: Vt
  });
  f.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let o = !0;
    return e.listVaultSecrets().then((r) => {
      o && As(
        (g) => r.records.map((I) => {
          const S = g.find((T) => T.providerId === I.providerId);
          return S?.lastBalance && S.maskedPreview === I.maskedPreview && (!I.lastBalance || Date.parse(S.lastBalance.checkedAtIso) > Date.parse(I.lastBalance.checkedAtIso)) ? { ...I, lastBalance: S.lastBalance } : I;
        })
      );
    }).catch(() => {
    }), () => {
      o = !1;
    };
  }, [e, Ut]), f.useEffect(() => {
    const o = Es.current;
    if (o.projectId !== E.id) {
      Es.current = { projectId: E.id, count: Vt };
      return;
    }
    if (Vt <= o.count) {
      Es.current = { projectId: E.id, count: Vt };
      return;
    }
    const r = (E.costLedger ?? []).slice(o.count);
    Es.current = { projectId: E.id, count: Vt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (g) => g.providerId === "fal" && (g.actualCostUsd ?? 0) > 0
    ) && go("fal").catch(() => {
    });
  }, [
    E.id,
    E.costLedger,
    Vt,
    e,
    go
  ]);
  const ft = fs(E), fo = ft?.id === yn?.clipId ? ft?.takes.find((o) => o.id === yn?.takeId) : void 0, La = ft && fo ? { ...ft, mediaRef: fo.mediaRef } : ft, Tn = E.nodeGraphs.find((o) => o.id === ft?.nodeGraphId) ?? E.nodeGraphs[0] ?? null, as = E.pendingBotPatches ?? jt, Mn = async (o) => {
    if (!(gn || !e?.importMediaFiles)) {
      fn(!0);
      try {
        const r = await e.importMediaFiles(o);
        if (!r.length || u.getSnapshot().project.id !== E.id) return;
        if (u.importMediaFiles(r)) {
          bn(r.map((I) => [I.filePath, I.playbackUrl]));
          const g = fs(u.getSnapshot().project);
          g && u.scrubPlayhead(g.timelineStart), te(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        le(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        fn(!1);
      }
    }
  }, Rn = (o, r) => {
    const g = o.takeCandidates ?? [];
    u.addFalTakeCandidates(g, r), bn(
      g.flatMap((I) => {
        const S = o.playbackUrls?.[I.id];
        return S ? [[I.mediaRef.uri, S]] : [];
      })
    );
  }, Fa = async (o) => {
    if (!uo || !e?.falRunQueue || Gt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Gt.current = !0;
    try {
      const r = await e.falRunQueue(o);
      return r.ok && u.getSnapshot().project.id === o.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), Rn(r, o.durationSec ?? 5)), r;
    } finally {
      Gt.current = !1;
    }
  }, Ua = async () => {
    if (Gt.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !uo || !r) {
      const R = await u.executeActivePlanDemo();
      R && te(`离线演示 · ${R.messageZh}`);
      return;
    }
    const g = E.modelPoolConfig ?? Uo, I = Ol(g.customFalEndpoints).filter((R) => R.modality === "video" && g.enabledModelIds.includes(R.modelId));
    Gt.current = !0;
    const S = [];
    let T = "";
    try {
      te("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async (N, _) => {
        const V = I.find((ee) => ee.modelId === N.providerId) ?? I.find((ee) => ee.category === "text-to-video");
        if (!V)
          return T = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: T } };
        const ae = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), Z = _?.params, ne = await e.falRunQueue({
          projectId: E.id,
          clipId: N.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || N.labelZh,
          endpointIds: [V.modelId],
          durationSec: ae,
          resolution: "480p",
          confirmedMaxCostUsd: N.estimatedCostUsd,
          startImageUrl: typeof Z?.startImageUrl == "string" ? Z.startImageUrl : void 0,
          videoUrl: typeof Z?.videoUrl == "string" ? Z.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ne.ok ? S.push({ result: ne, durationSec: ae }) : T = ne.messageZh, {
          ledger: ne.ledgerEntry,
          result: {
            ok: ne.ok,
            actualCostUsd: ne.settledCostUsd,
            outputUri: ne.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: ne.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== E.id) return;
      for (const N of S) Rn(N.result, N.durationSec);
      te(T || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      le(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      Gt.current = !1;
    }
  }, _t = E.pendingNeedsMeCards ?? jt, xn = E.conflictSessions ?? jt, _n = E.conflictAuditLog ?? jt, Ha = E.rolledBackAuditIds ?? jt, Ga = f.useMemo(
    () => B.botProposals.filter((o) => o.takeId !== "take_hero_runway_02"),
    [B.botProposals]
  ), rs = f.useMemo(
    () => jd(
      E.botPresence,
      B.ephemeralBotPresence
    ),
    [E.botPresence, B.ephemeralBotPresence]
  ), Ka = E.botActions ?? jt;
  f.useEffect(() => (u.setCursorsPaused(Ht), () => {
    u.setCursorsPaused(!0);
  }), [u, Ht]);
  const [Va, An] = f.useState(
    () => H ?? Date.now()
  ), vo = H ?? Va;
  f.useEffect(() => {
    if (H !== void 0 || Ht || rs.length === 0) return;
    An(Date.now());
    const o = setInterval(() => {
      An(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [H, Ht, rs]);
  const Za = rs.filter(
    (o) => Od(o, vo)
  ).length, bo = ns?.patch ?? (Pt ? as.find((o) => o.patchId === Pt) : as.find((o) => !!o.gradeParams)) ?? null;
  f.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const o of _t)
        o.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(o);
  }, [e, _t]);
  const yo = f.useMemo(() => {
    const o = E.collaborationRoom ?? Ct(
      ge,
      P ?? [],
      E.defaultResponderBotId
    );
    return o.messages.length === 0 && P && P.length > 0 ? { ...o, messages: [...P] } : o;
  }, [
    E.collaborationRoom,
    E.defaultResponderBotId,
    ge,
    P
  ]), Ee = yo.defaultResponderBotId ?? E.defaultResponderBotId ?? ge.find((o) => o.isDefaultLead)?.botId ?? ge[0]?.botId ?? null, za = ge.find((o) => o.botId === Ee) ?? null, Se = f.useMemo(
    () => ge.filter(ei),
    [ge]
  ), dt = Ee ?? Se[0]?.botId ?? null, Zt = dt ? fa[dt] ?? null : null;
  f.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const o = e.syncGroupHistory, r = E.id;
    return on(void 0), bi(async (g) => {
      const I = u.getSnapshot().projectLoadEpoch, S = Nt.current, T = ss.current, R = await o({ projectId: r }), N = () => g() && u.isCurrentProject(r, I) && T === ss.current;
      if (N() && !R.stale && !R.error && S === Nt.current) {
        Nt.current = R.bindingSignature, on(R.groupTitle);
        const _ = ye.current, V = /* @__PURE__ */ new Map();
        for (const [Z, ne] of _)
          u.getCollaborationRoom().messages.some((ee) => ee.messageId === Z && ee.turnTrace?.state === "working") && V.set(Z, ne);
        if (u.setActivePendingMessageIds(new Set(ye.current.keys())), await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => N() && R.bindingSignature === Nt.current
        }), !N()) return;
        const ae = u.getCollaborationRoom().messages;
        for (const [Z, ne] of V)
          if (!ae.some((ee) => ee.messageId === Z && ee.turnTrace?.state === "working")) {
            const ee = u.findConvergedCollaborationMessage(Z, ne.target.turnTag) ?? ae.find((Ie) => Ie.messageId === Z);
            if (await yi(u, ee, e, Wt), !N()) return;
            _.delete(Z);
          }
        u.setActivePendingMessageIds(new Set(_.keys())), u.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(_.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, u, E.id, B.projectChatEpoch, Ws]), f.useEffect(() => {
    const o = new Set(ye.current.keys());
    u.setActivePendingMessageIds(o), u.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: o,
      staleThresholdMs: 15 * 6e4
    });
  }, [u, B.project.id, B.projectLoadEpoch]);
  const Bn = Se.length > 0;
  f.useEffect(() => {
    u.setTeamLiveStatus([]);
    const o = e?.getTeamLiveStatus;
    if (!(!o || !Bn))
      return bi(async (r) => {
        const g = u.getSnapshot().projectLoadEpoch, I = ss.current, S = await o({ projectId: E.id });
        if (r() && !S.stale && I === ss.current && u.isCurrentProject(E.id, g)) {
          u.setTeamLiveStatus(S.members);
          const T = new Set(S.members.filter((_) => _.state === "idle").map((_) => _.botId)), R = new Set(S.members.filter((_) => _.state === "working" && _.activeChatId).map((_) => _.activeChatId)), N = new Set(ye.current.keys());
          u.setActivePendingMessageIds(N), u.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: N,
            idleBotIds: T,
            activeWorkingChatIds: R
          });
        }
      }, 2e3);
  }, [e, u, E.id, B.projectChatEpoch, Bn, Ws]), f.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const o = e.pollRoomReplies, r = ye.current;
    let g = !1, I = !1, S, T = 1 / 0;
    const R = () => !g && u.isCurrentChatSession(E.id, B.projectChatEpoch), N = async (ae, Z, ne = !1, ee) => {
      if (!R() || ee !== void 0 && Xe.current !== ee)
        return;
      const { turnTag: Ie, botName: fe } = ae.target, oe = Z.status === "working";
      if (Z.interimText?.trim() && (ae.interimText = Z.interimText), Z.status === "failed") {
        if (!ne && !vu.test(Z.error ?? "") && ++ae.failures < 3) return;
        ae.blocked = !0;
      } else
        ae.failures = 0, oe && (ae.expiresAt = Math.min(ae.maxWallClockAt, Date.now() + Fs));
      const $e = Z.activitySteps?.length ? Z.activitySteps : void 0, Pe = $e?.map((we) => we.kind === "tool" && we.state === "running").lastIndexOf(!0) ?? -1, ps = Z.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Pe >= 0 ? `正在运行：${$e?.[Pe]?.label}（第 ${Pe + 1} 步）` : `正在思考下一步…${$e?.length ? `（已记录 ${$e.length} 步）` : ""}`, vt = `msg_orca_${Ie}`, ws = {
        recordHistory: !1,
        content: oe ? ae.interimText : Z.status === "done" ? Z.replyText || `「${fe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ae.interimText, `无法获取「${fe}」的回复：${Z.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...$e ? { activitySteps: $e } : {},
          thinkingSummary: oe ? ps : void 0,
          agentStatusDetail: Z.agentStatusDetail ?? (oe ? "thinking" : Z.status),
          completedAtMs: oe ? void 0 : Date.now()
        },
        toolCalls: Z.toolCalls.length ? Z.toolCalls.map(({ name: we, state: Bt }, Et) => ({
          callId: `${Ie}_${Et}`,
          toolName: we,
          argsPreview: "",
          outputSummary: Bt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Bt) ? "failed" : /done|success|complete|finish/i.test(Bt) ? "succeeded" : oe ? "running" : "interrupted"
        })) : void 0
      };
      if (Z.status === "done") {
        const we = u.getCollaborationRoom().messages.find((Lc) => Lc.messageId === vt), Bt = we ? void 0 : u.findConvergedCollaborationMessage(vt, Ie), Et = we ?? Bt, $c = Bt && !Z.replyText?.trim() ? Bt.content : ws.content ?? Et?.content, Qn = Et?.turnTrace ?? { turnId: Ie, state: "done", toolCalls: [] };
        (!Et || !!we && !we?.turnTrace || await u.receiveChatActionReply({
          ...Et,
          messageId: vt,
          content: $c ?? Et.content,
          turnTrace: {
            ...Qn,
            ...ws.trace,
            turnId: Ie,
            state: "done",
            toolCalls: ws.toolCalls ?? Qn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (ee === void 0 || Xe.current === ee) && r.delete(vt);
      } else if (u.getCollaborationRoom().messages.some((we) => we.messageId === vt))
        u.updateCollaborationMessageTurnState(vt, oe ? "working" : "blocked", ws);
      else {
        const we = u.findConvergedCollaborationMessage(vt, Ie);
        we && we.turnTrace?.state !== "working" && r.delete(vt);
      }
    }, _ = (ae) => {
      if (!R() || I || ![...r.values()].some((ne) => !ne.blocked)) return;
      const Z = Date.now() + ae;
      Z >= T || (clearTimeout(S), T = Z, S = setTimeout(() => {
        T = 1 / 0, V();
      }, ae));
    }, V = async () => {
      if (!(I || !R())) {
        I = !0;
        try {
          const ae = [...r.values()].filter((ne) => ne.blocked ? !1 : Date.now() < ne.expiresAt ? !0 : (N(ne, { ...ne.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), Z = (ne) => r.has(`msg_orca_${ne.turnTag}`);
          for (let ne = 0; ne < ae.length && R(); ne += 5) {
            const ee = ae.slice(ne, ne + 5).filter(({ target: oe }) => Z(oe));
            if (!ee.length) continue;
            const Ie = Xe.current, fe = await o.call(e, { targets: ee.map(({ target: oe }) => oe) }).catch((oe) => ({
              ok: !1,
              error: oe instanceof Error ? oe.message : String(oe)
            }));
            if (!R() || Xe.current !== Ie) return;
            for (const oe of ee) {
              if (!Z(oe.target) || Xe.current !== Ie) continue;
              const $e = fe.ok ? fe.replies.find((Pe) => Pe.requestId === oe.target.requestId && Pe.botId === oe.target.botId) : void 0;
              await N(
                oe,
                $e ?? {
                  ...oe.target,
                  status: "failed",
                  toolCalls: [],
                  error: fe.ok ? "Orca 未返回对应回执。" : fe.error
                },
                !fe.ok && "stale" in fe && fe.stale,
                Ie
              );
            }
            if (fe.ok && R() && Xe.current === Ie && (fe.relayStatus && Ms(fe.relayStatus), fe.relayedTargets?.length)) {
              const oe = Date.now(), $e = [];
              for (const Pe of fe.relayedTargets) {
                const ps = `msg_orca_${Pe.turnTag}`;
                r.has(ps) || (r.set(ps, {
                  target: Pe,
                  expiresAt: oe + Fs,
                  maxWallClockAt: oe + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), $e.push({
                  messageId: ps,
                  senderType: "bot",
                  senderId: Pe.botId,
                  senderName: Pe.botName,
                  content: `已接力发送给「${Pe.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Pe.botId],
                  sourceCarrier: s,
                  turnTrace: {
                    turnId: Pe.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Pe.chatId,
                    startedAtMs: oe,
                    ...Pe.environment ? { orcaChatEnvironment: Pe.environment } : {}
                  },
                  createdAtIso: new Date(oe).toISOString()
                }));
              }
              $e.length > 0 && (u.appendCollaborationMessages($e, ge, !1), _(500));
            }
          }
        } finally {
          I = !1, _(1e3);
        }
      }
    };
    return Rs.current = _, _(500), () => {
      g = !0, clearTimeout(S), Rs.current = () => {
      };
    };
  }, [e, E.id, B.projectChatEpoch, u]);
  const Wa = f.useMemo(
    () => _l({
      roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ke?.runtimeReachable,
      linkedBotCount: Se.length
    }),
    [Se.length, Ke?.runtimeReachable]
  );
  f.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ue,
      activeProjectRevision: E.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Ee,
      linkedStudioBots: Se.map((o) => o.botId),
      permissionMode: E.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: _t.map((o) => o.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ue,
    E.revision,
    s,
    Ee,
    Se,
    E.permissionMode,
    _t
  ]);
  const zt = () => {
    if (e?.discoverStudioBots) {
      gt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ue
      }).then((o) => {
        Nt.current = o.groupBindingSignature;
        const r = Array.isArray(o?.discoveredBots) ? o.discoveredBots : [];
        Rt(o), xs(r), pn(o?.probeDurationMs), u.syncDiscoveredStudioBots(r), qe(
          `已完成三信号探测（${Math.round(o?.probeDurationMs ?? 0)}ms）：已绑定 ${o?.linkedCount ?? 0}，可加入 ${o?.capableUnboundCount ?? 0}，无关已折叠 ${o?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        gt(!1);
      });
      return;
    }
    So();
  }, qa = (o, r, g) => {
    const S = ge.find((T) => T.botId === o)?.displayName ?? o;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: o,
        displayName: S,
        projectPath: ue,
        action: r,
        attachVideoStudioMcp: g
      }).then((T) => {
        St(null), nt(T.ok ? "success" : "error"), qe(T.messageZh), T.ok && zt();
      });
      return;
    }
    xs(
      (T) => T.map((R) => {
        if (R.botId !== o) return R;
        const N = r === "bind", _ = N && (R.signals.hasVideoStudioMcp || !!g);
        return {
          ...R,
          linkState: N ? _ ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: _,
            explicitProjectBinding: N
          }
        };
      })
    ), St(null), nt("success"), qe(
      r === "bind" ? `已将「${S}」加入当前工程协作绑定。` : `已将「${S}」移出当前工程协作绑定。`
    );
  }, En = () => {
    const o = ge.filter(
      (T) => T.origin === "orca_real_bot"
    );
    if (o.length === 0) return [];
    const r = o.filter((T) => T.linkState !== "unrelated_hidden"), g = o.filter((T) => T.linkState === "unrelated_hidden"), I = (T) => ({
      botId: T.botId,
      displayName: T.displayName,
      agent: T.agent,
      specialtySummary: T.specialtySummary,
      hasVideoStudioMcp: T.signals.hasVideoStudioMcp,
      installedOvsSkills: [...T.signals.installedOvsSkills],
      soulCapabilityTag: T.signals.soulCapabilityTag,
      paused: T.paused,
      linkState: T.linkState,
      ...T.hostLabel !== void 0 ? { hostLabel: T.hostLabel } : {},
      ...T.isRemoteHost !== void 0 ? { isRemoteHost: T.isRemoteHost } : {},
      ...T.server !== void 0 ? { server: T.server } : {}
    }), S = [];
    return r.length > 0 && S.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: ht,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), g.length > 0 && S.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: ht,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(I)
    }), S;
  }, wn = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Yo(!0), Je(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(ht),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([o, r]) => {
        zs(o), Xo(
          r.length > 0 ? r : En()
        );
      }).catch((o) => {
        Je(
          o instanceof Error ? o.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Yo(!1);
      });
      return;
    }
    b || Xo(En());
  }, Io = (o) => {
    Wi(o), Je(null), Qe(null), Qo(!0), wn();
  }, Qa = (o) => {
    if (Je(null), e?.importOrcaGroupToProject) {
      Dt(!0), e.importOrcaGroupToProject({
        ...o,
        projectPath: ue
      }).then((_) => {
        Cs(_), Ys(_.groupName), at("success"), Qe(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), zt();
      }).catch((_) => {
        Je(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        Dt(!1);
      });
      return;
    }
    const r = Jo.find((_) => _.groupId === o.groupId), g = [
      ...r?.members ?? [],
      ...ge.filter((_) => _.origin === "orca_real_bot").map((_) => ({
        botId: _.botId,
        displayName: _.displayName,
        agent: _.agent,
        specialtySummary: _.specialtySummary,
        hasVideoStudioMcp: _.signals.hasVideoStudioMcp,
        installedOvsSkills: [..._.signals.installedOvsSkills],
        soulCapabilityTag: _.signals.soulCapabilityTag,
        paused: _.paused,
        linkState: _.linkState,
        ..._.hostLabel !== void 0 ? { hostLabel: _.hostLabel } : {},
        ..._.isRemoteHost !== void 0 ? { isRemoteHost: _.isRemoteHost } : {},
        ..._.server !== void 0 ? { server: _.server } : {}
      }))
    ], I = new Map(g.map((_) => [_.botId, _])), S = o.memberBotIds && o.memberBotIds.length > 0 ? o.memberBotIds.map((_) => I.get(_)).filter((_) => !!_) : r?.members ?? [];
    if (S.length === 0) {
      Je("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const T = S.find((_) => _.botId === o.defaultResponderBotId) ?? S[0], R = o.groupName ?? r?.name ?? "Orca 协作群", N = S.map((_) => _.displayName);
    Ys(R), T && u.setDefaultResponderBotId(T.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: S.map((_) => _.botId)
    }), Cs({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: ht,
      groupName: R,
      linkedBotIds: S.map((_) => _.botId),
      defaultResponderBotId: T?.botId ?? null,
      memberStatuses: S.map((_, V) => ({
        roleKey: `group-member-${V + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === T?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...ht === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: ti(
          R,
          N,
          ue
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${S.length} 位成员：${N.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    }), at("success"), Qe(
      `已接入团队「${R}」（共 ${S.length} 位成员：${N.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    );
  }, jn = async (o) => {
    Cs(o), zs(o.modeUsed), Ys(o.groupName);
    const r = o.linkedBotIds.length, g = o.memberStatuses.length > 0 && r === o.memberStatuses.length;
    if (o.cardPoppedInOrca === !0 || g) {
      Js(!1), at("success"), Qe(
        o.messageZh ?? `团队「${o.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), o.linkedBotIds.length > 0 && zt();
      return;
    }
    const I = o.botPromptText ?? o.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await At(I) : !1) ? (Js(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (at("info"), Qe(
      o.targetHintZh ?? o.messageZh ?? Ds
    )) : (at("warning"), Qe(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (at("info"), Qe(
      o.targetHintZh ?? o.messageZh ?? Ds
    ))) : (Js(!0), at("warning"), Qe(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), o.linkedBotIds.length > 0 && zt();
  }, Ja = (o) => {
    if (Je(null), e?.provisionTeamFromTemplate) {
      Dt(!0), e.provisionTeamFromTemplate({
        ...o,
        projectPath: ue
      }).then((V) => jn(V)).catch((V) => {
        Je(
          V instanceof Error ? V.message : "生成建队指令失败"
        );
      }).finally(() => {
        Dt(!1);
      });
      return;
    }
    const r = El(o.templateId);
    if (!r) return;
    const g = o.selectedRoleKeys && o.selectedRoleKeys.length > 0 ? r.members.filter((V) => o.selectedRoleKeys.includes(V.roleKey)) : r.members, I = o.groupName?.trim() || r.defaultGroupName, S = g.map((V, ae) => {
      const Z = o.memberNameOverrides?.[V.roleKey]?.trim() || V.defaultName;
      return {
        roleKey: V.roleKey,
        requestedName: Z,
        displayName: Z,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: o.defaultLeadRoleKey ? V.roleKey === o.defaultLeadRoleKey : ae === 0,
        hasVideoStudioMcp: !1
      };
    }), T = g.map((V, ae) => ({
      name: o.memberNameOverrides?.[V.roleKey]?.trim() || V.defaultName,
      purpose: V.purposeOneLine,
      isDefaultLead: o.defaultLeadRoleKey ? V.roleKey === o.defaultLeadRoleKey : ae === 0
    })), R = wl({
      groupName: I,
      members: T,
      ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
    }), N = T.map(
      (V) => jl({
        name: V.name,
        purpose: V.purpose,
        ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Ds,
      offerCommands: N,
      modeUsed: ht,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: S,
      ...ht === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: ti(
          I,
          S.map((V) => V.displayName),
          ue
        )
      } : {},
      messageZh: Ds
    };
    jn(_);
  }, Xa = (o) => {
    if (Je(null), e?.refreshTemplateProvisioningStatus) {
      Dt(!0), e.refreshTemplateProvisioningStatus({
        ...o,
        projectPath: ue
      }).then((r) => {
        Cs(r), zs(r.modeUsed);
        const g = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        at(g > 0 ? "success" : "info"), Qe(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && zt();
      }).catch((r) => {
        Je(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Dt(!1);
      });
      return;
    }
    at("info"), Qe(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Ya = (o, r) => {
    const g = async (I) => {
      if (!I.ok) {
        St(I.botPromptText || null), nt("error"), qe(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Xs(!1), St(null), nt("success"), qe(I.messageZh);
        return;
      }
      if (St(I.botPromptText), !await At(I.botPromptText)) {
        Xs(!0), nt("warning"), qe(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Xs(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        nt("warning"), qe(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${o}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      nt("info"), qe(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: o, purpose: r }).then((I) => g(I)).catch((I) => {
        St(null), nt("error"), qe(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = Al({ name: o, purpose: r }), S = Bl(o);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: S,
        messageZh: S
      });
    } catch (I) {
      St(null), nt("error"), qe(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, On = (o) => {
    u.setDefaultResponderBotId(o, {
      roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Se.map((g) => g.botId)
    }), xs(
      (g) => g.map((I) => ({ ...I, isDefaultLead: I.botId === o }))
    );
    const r = ge.find((g) => g.botId === o);
    te(
      `已将「${r?.displayName ?? o}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Co = async (o) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: ue ?? E.orcaConnection?.boundProjectPath ?? null,
          ...o
        })).messageZh;
      else if (e?.openOrcaApp) {
        const g = await e.openOrcaApp();
        r = g.ok ? "已打开 Orca 桌面端。" : g.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (g) {
      r = `无法打开 Orca：${g instanceof Error ? g.message : String(g)}`;
    }
    return ca(r), r;
  }, Dn = (o, r) => {
    if (!Ts || Ho(o) || r && r.length > 0) return !1;
    const g = [
      ...ge,
      ...Ot(Ee)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((S) => !!S).map((S) => S.trim().replace(/^@/, "").toLowerCase())
    );
    return Dl(o, g).length === 0;
  }, Nn = U === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", cs = async (o, r) => {
    if (Dn(r.content, r.explicitMentions)) {
      le(Nn);
      return;
    }
    const g = ye.current, I = () => ye.current === g && u.isCurrentChatSession(E.id, B.projectChatEpoch);
    if (!I()) return;
    nn(({ [o]: T, ...R }) => R);
    let S;
    try {
      const T = Date.now(), R = E.tracks.flatMap((V) => V.clips), N = r.rotateOnModelChange ?? ma, _ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: s,
        requireOrca: !0,
        ...Ue && !r.environmentId ? { environmentId: Ue } : {},
        ...Zt && !N && !r.preferredSessionId && dt ? {
          preferredSessionId: Zt,
          preferredSessionBotId: dt
        } : {},
        ...rt && !r.agentId ? { agentId: rt } : {},
        ...kt && !r.modelId ? { modelId: kt } : {},
        ...os && !r.effort ? { effort: os } : {},
        ...N ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: E.name.slice(0, 256),
          width: E.settings.width,
          height: E.settings.height,
          fps: E.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((V, ae) => Math.max(
            V,
            es(ae.timelineStart) + es(ae.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Ts ? void 0 : Ee ?? void 0,
          liveProject: E
        }
      });
      if (!I()) return;
      if (N && _?.ok && Ft(!1), _?.dispatchedTargets?.length) {
        const V = Date.now();
        Ps((ee) => {
          const Ie = { ...ee };
          for (const fe of _.dispatchedTargets)
            fe.botId && fe.chatId && (Ie[fe.botId] = fe.chatId);
          return Ie;
        }), u.appendCollaborationMessages(_.dispatchedTargets.map((ee) => ({
          messageId: `msg_orca_${ee.turnTag}`,
          senderType: "bot",
          senderId: ee.botId,
          senderName: ee.botName,
          content: `已发送给「${ee.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [ee.botId],
          sourceCarrier: s,
          turnTrace: {
            turnId: ee.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: ee.chatId,
            startedAtMs: T,
            orcaChatEnvironment: ee.environment
          },
          createdAtIso: new Date(T).toISOString()
        })), ge, !1);
        const ae = u.getCollaborationRoom().messages, Z = [];
        let ne = !1;
        for (const ee of _.dispatchedTargets) {
          const Ie = `msg_orca_${ee.turnTag}`;
          if (ae.some(
            (oe) => oe.messageId === Ie && oe.turnTrace?.state === "working"
          ))
            g.set(Ie, {
              target: ee,
              expiresAt: V + Fs,
              maxWallClockAt: V + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), ne = !0;
          else {
            const oe = u.findConvergedCollaborationMessage(Ie, ee.turnTag);
            oe && Z.push(oe);
          }
        }
        ne && (u.setActivePendingMessageIds(new Set(ye.current.keys())), Rs.current(500));
        for (const ee of Z)
          if (await yi(u, ee, e, Wt), !I()) return;
      }
      _?.failedTargets?.length ? S = {
        error: _.error || _.messageZh,
        errorCode: _.errorCode,
        recoverableActions: _.recoverableActions,
        botIds: _.failedTargets.map(({ botId: V }) => V)
      } : !_?.ok || !_.messageId ? S = {
        error: _?.error ?? _?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: _?.errorCode,
        recoverableActions: _?.recoverableActions
      } : _.dispatchedTargets?.length || (S = { messageId: _.messageId });
    } catch (T) {
      S = { error: T instanceof Error ? T.message : String(T), botIds: r.explicitMentions };
    }
    if (S && I()) {
      const T = S;
      nn((R) => ({ ...R, [o]: T }));
    }
  }, er = async () => {
    Xe.current += 1;
    const o = Xe.current;
    for (const [r] of ye.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (ye.current.clear(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Ms(
      (r) => r ? {
        ...r,
        cancelled: !0,
        queuedTargets: [],
        activeRelays: [],
        stoppedReason: "user_stopped",
        updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
      } : null
    ), e?.stopTeamCollaboration) {
      const r = await e.stopTeamCollaboration({
        projectId: E.id,
        ...ao?.activeChainId ? { rootUserMessageId: ao.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Xe.current === o && u.isCurrentChatSession(E.id, B.projectChatEpoch) && Ms(r.relayStatus);
    }
    te("已停止团队协作，后续接力已取消。");
  }, $n = f.useRef(/* @__PURE__ */ new Set()), Ln = E.name && E.name.trim() && E.name.trim() !== "未命名工程" ? E.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ls = async (o) => {
    le(null);
    const r = Ho(o.content);
    if (r === "/handoff-orca") {
      await Co();
      return;
    }
    if (Dn(o.content)) {
      le(Nn);
      return;
    }
    const g = `${E.id}:${B.projectChatEpoch}`, I = E.tracks.every((N) => N.clips.length === 0), S = yo.messages.length > 0;
    let T = o.content;
    if (!Us(r) && I && !S && !$n.current.has(g) && ($n.current.add(g), e?.manageAestheticSim))
      try {
        const N = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ln,
          limit: 5
        });
        if (!u.isCurrentChatSession(E.id, B.projectChatEpoch))
          return;
        if (N.ok && N.rules.length > 0) {
          const _ = Xl(N.rules);
          _ && !T.includes("[OVS-Aesthetic-SIM]") && (T = `${_}

${T}`);
        }
      } catch {
      }
    if (!Us(r) && Se.length > 0) {
      const N = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: N,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: o.content.trim() || "（已附加素材文件）",
        attachments: o.attachments ? [...o.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: s,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ge, !1), await cs(N, { ...o, content: T });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: o.content,
        attachments: o.attachments,
        sourceCarrier: s
      },
      Ot(Ee)
    );
    if (!R.ok) {
      le(R.messageZh);
      return;
    }
    Us(r) && te(R.summaryZh), R.linkedPatchId && ct(R.linkedPatchId);
  }, So = () => {
    if (!e?.probeOrcaHost) {
      Rt($o);
      return;
    }
    gt(!0), e.probeOrcaHost().then((o) => {
      Rt(o), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: o.runtimeReachable
      });
    }).finally(() => {
      gt(!1);
    });
  }, Fn = () => {
    e?.openOrcaApp && e.openOrcaApp().then((o) => {
      o.ok && So();
    });
  }, ko = async () => {
    const o = ue ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      u.setActivePendingMessageIds(new Set(ye.current.keys()));
      const r = u.sanitizeProjectForSave(u.getSnapshot().project), g = await e.bindAndWatchProjectFile(
        r,
        o
      );
      if (g.ok && g.filePath) {
        const I = g.filePath !== Ce.current, S = I ? ++G.current : G.current;
        return I && (X(null), Y(!1)), Ce.current = g.filePath, mt(g.filePath), u.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: g.filePath,
          liveSyncPhase: "watching"
        }), xt(`已绑定 Live Sync：${g.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(g.filePath).then((T) => {
          S !== G.current || Ce.current !== g.filePath || u.setGitHubBinding(T);
        }).catch(() => {
        }), g.filePath;
      }
      return null;
    }
    return o;
  }, tr = async () => {
    Kt(!0), Be(null);
    try {
      const o = await ko();
      if (!o)
        return Be(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = o.split(/[/\\]/).pop() ?? o;
      return Be(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), o;
    } catch (o) {
      return Be(Xt(o)), null;
    } finally {
      Kt(!1);
    }
  }, Po = () => {
    e?.openProjectFile && e.openProjectFile().then((o) => {
      if (!o) return;
      const r = ++G.current;
      je(!1), Ge(void 0), X(null), Y(!1), Be(null), u.applyExternalProjectDocument(o.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: o.filePath, liveSyncPhase: "watching" }), Ce.current = o.filePath, mt(o.filePath), xt(`已打开：${o.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(ye.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(o.filePath).then((g) => {
        r !== G.current || Ce.current !== o.filePath || u.setGitHubBinding(g);
      }).catch(() => {
      });
    });
  }, sr = () => {
    e?.listLocalProjects && (D(!0), e.listLocalProjects().then((o) => ys(o)).catch(() => {
    }).finally(() => D(!1)));
  }, or = (o) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(o).then((r) => {
      if (!r) return;
      const g = ++G.current;
      je(!1), Ge(void 0), He(!1), X(null), Y(!1), Be(null), u.applyExternalProjectDocument(r.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), Ce.current = r.filePath, mt(r.filePath), xt(`已打开：${r.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(ye.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((I) => {
        g !== G.current || Ce.current !== r.filePath || u.setGitHubBinding(I);
      }).catch(() => {
      });
    });
  }, Un = () => {
    e?.newProject && e.newProject().then((o) => {
      G.current += 1, je(!1), Ge(void 0), is({ scopeKey: Mt.current, urls: {} }), He(!1), te(null), le(null), X(null), Y(!1), Be(null), Ce.current = o.orcaConnection?.boundProjectPath ?? null, mt(o.orcaConnection?.boundProjectPath ?? null), xt("已新建工程"), u.applyExternalProjectDocument(o);
    }).catch((o) => {
      xt(o instanceof Error ? o.message : String(o));
    });
  }, nr = () => {
    !e?.importProjectAsTimelineDialog || We || (ot(!0), e.importProjectAsTimelineDialog().then((o) => {
      if (!o) return;
      je(!1), Ge(void 0), u.importProjectAsTimeline(o.project) && te(`已将「${o.project.name}」导入为新时间轴。`);
    }).catch((o) => {
      le(o instanceof Error ? o.message : "导入工程时间轴失败。");
    }).finally(() => {
      ot(!1);
    }));
  }, Hn = () => {
    const o = u.getSnapshot().project, r = Fo(o), g = pt(o);
    return r.find((I) => I.id === g)?.name ?? "主时间轴";
  }, Wt = async () => {
    if (!Me || !e?.createGitCheckpoint) return;
    const o = Ce.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!o || e.isAutomaticLiveProjectPath?.(o)))
      try {
        const r = u.sanitizeProjectForSave(u.getSnapshot().project);
        await e.saveProjectFile?.(r, o, !1);
        const g = await e.createGitCheckpoint({
          projectFilePath: o,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${Hn()}）`
        });
        g.binding && u.setGitHubBinding(g.binding), _e && ds();
      } catch {
      }
  }, ds = () => {
    const o = ++G.current, r = Ce.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, g = r && !e?.isAutomaticLiveProjectPath?.(r) ? r : null, I = () => {
      const S = Ce.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return o === G.current && S === g;
    };
    if (g && e?.inspectGitHubBinding && e.inspectGitHubBinding(g).then((S) => {
      I() && u.setGitHubBinding(S);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const S = ++ie.current;
      Q(!0), e.listGitHubAccountRepos().then((T) => {
        S === ie.current && K(T);
      }).catch((T) => {
        if (S !== ie.current) return;
        const R = T instanceof Error ? T.message : String(T ?? ""), N = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(R);
        K({
          ok: !1,
          status: N ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: N ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        S === ie.current && Q(!1);
      });
    }
    g && e?.listGitVersionHistory ? (Y(!0), e.listGitVersionHistory({ projectFilePath: g, limit: 20 }).then((S) => {
      I() && X(S);
    }).catch(() => {
    }).finally(() => {
      o === G.current && Y(!1);
    })) : Y(!1);
  }, ir = (o) => {
    const r = Ce.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, g = r && !e?.isAutomaticLiveProjectPath?.(r) ? r : null;
    !g || !e?.rollbackGitVersion || (Kt(!0), Be(null), e.rollbackGitVersion({ projectFilePath: g, targetSha: o }).then((I) => {
      I.ok && I.restoredProject ? (je(!1), Ge(void 0), u.applyExternalProjectDocument(I.restoredProject), I.binding && u.setGitHubBinding(I.binding), Be(I.message), ds()) : (I.binding && u.setGitHubBinding(I.binding), Be(Xt(I.message, I.code)));
    }).catch((I) => {
      Be(Xt(I));
    }).finally(() => {
      Kt(!1);
    }));
  }, To = (o = !1) => {
    if (!e?.saveProjectFile) return;
    u.setActivePendingMessageIds(new Set(ye.current.keys()));
    const r = u.sanitizeProjectForSave(u.getSnapshot().project);
    e.saveProjectFile(r, ue, o).then((g) => {
      if (g.ok && g.filePath) {
        const I = Ce.current ?? ue, S = g.filePath !== I;
        S && (G.current += 1, Ce.current = g.filePath, X(null), Y(!1), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: g.filePath, liveSyncPhase: "watching" })), mt(g.filePath), xt(`已保存：${g.filePath.split(/[/\\]/).pop()}`), S && ds();
      }
    });
  }, ar = (o) => {
    Cn(!0), le(null), u.runFourBotDemoPipeline({ templateId: o }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Ve["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: s,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([I], ge), te(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && ct(r.patchIds[0]);
    }).finally(() => {
      Cn(!1);
    });
  }, rr = (o, r) => {
    Kt(!0), Be(null), fu({
      action: o,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: ue,
      bindProject: ko
    }).then((g) => {
      Be(g.statusMessage), ds();
    }).catch((g) => {
      Be(Xt(g));
    }).finally(() => {
      Kt(!1);
    });
  }, Gn = (o) => {
    le(null), Wt().then(() => {
      const r = u.acceptBotPatch(o);
      if (!r.ok) {
        le(r.error ?? "采纳提案失败");
        return;
      }
      Pt === o && ct(null), te("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, us = async (o, r, g) => {
    if (!it.current.has(o.decisionId)) {
      if (le(null), o.providerBudgetRequest) {
        const I = o.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const S = e?.rejectUniversalProviderBudget;
          it.current.add(o.decisionId), Is(new Set(it.current));
          try {
            S && await Promise.resolve(S({ decisionId: o.decisionId })).catch(
              () => {
              }
            );
          } finally {
            it.current.delete(o.decisionId), Is(new Set(it.current)), u.removePendingNeedsMeCard(o.decisionId), te(
              U === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const S = r.payload?.maxBudgetCeilingUsd, T = typeof S == "number" && Number.isFinite(S) && S > 0 ? S : I.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              U === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          it.current.add(o.decisionId), Is(new Set(it.current));
          try {
            const R = await e.approveUniversalProviderBudget({
              projectId: I.projectId,
              providerId: I.providerId,
              modelId: I.modelId,
              inputSha256: I.inputSha256,
              maxBudgetCeilingUsd: T,
              decisionId: o.decisionId
            });
            if (!R.ok) {
              le(R.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(o.decisionId), te(
              U === "zh-CN" ? `已授权 ${I.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${I.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const N = Se.find((V) => V.botId === Ee) ?? Se[0], _ = Ts && N ? `@${N.displayName} ` : "";
            ls({
              content: `${_}已批准 ${I.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            le(
              R instanceof Error ? R.message : U === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            it.current.delete(o.decisionId), Is(new Set(it.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && o.conflictId) {
        const I = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, S = u.resolveConflict({
          conflictId: o.conflictId,
          executionMode: "manual_apply",
          expectedRevision: u.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: I
        });
        S.ok ? (Tt(null), te(
          `已采纳冲突方案（${S.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : le(S.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (I) {
          if (r.actionType === "cancel")
            u.rejectTimelineEditProposal(I), te("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            await Wt();
            const T = u.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: o.decisionId
            });
            T.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(T.messageZh);
          } else {
            await Wt();
            const T = u.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            T.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(T.messageZh);
          }
          return;
        }
        const S = u.getSnapshot().activeExecutionPlan;
        if (S && (!o.planId || S.planId === o.planId)) {
          const T = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = u.approveExecutionPlan({
            plan: S,
            action: r.actionType,
            ...g ? { stepOverrides: g } : {},
            ...T !== void 0 ? { raisedRunCostCapUsd: T } : {}
          });
          if (!R.ok) {
            le(R.messageZh);
            return;
          }
          if (R.cancelled) {
            te(R.messageZh);
            return;
          }
          Ua();
          return;
        }
        if (r.payload?.redoBots) {
          u.dismissNeedsMeCard(o.decisionId), te("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(o.decisionId), te("已按你的选择处理待决策项。");
      }
    }
  }, Kn = (o, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const S = o.options.find((T) => T.actionType === "downgrade_local");
      if (S) {
        us(o, S);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const S = o.options.find((T) => T.actionType === "cancel");
      if (S) {
        us(o, S);
        return;
      }
    }
    const I = o.options.find((S) => S.recommended) ?? o.options[0];
    I && (us(o, I), te(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Vn = (o) => {
    const r = u.rollbackConflictResolution({
      auditId: o,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      le(r.messageZh);
      return;
    }
    le(null), te(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, cr = async (o, r) => {
    let g = r?.overlayAssets;
    if (o === "local-render" && !g && e?.captureOverlayAssets) {
      const S = u.getSnapshot().project, T = u.exportProvider.createDefaultLocalRenderSpec(S, r?.localRender);
      g = await e.captureOverlayAssets(S, T, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(o, { ...r, overlayAssets: g });
    const I = u.getSnapshot().lastExportPreview;
    if (e && I) {
      const S = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: o === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...S ? { bytes: S.encode(I.content) } : {}
      });
    }
  }, At = async (o) => {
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
      const r = document.createElement("textarea");
      r.value = o, r.setAttribute("readonly", ""), r.style.position = "fixed", r.style.top = "-9999px", r.style.left = "-9999px", r.style.opacity = "0", document.body.appendChild(r);
      try {
        if (r.focus(), r.select(), r.setSelectionRange(0, o.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        r.parentNode && r.parentNode.removeChild(r);
      }
    }
    return !1;
  }, lr = f.useCallback((o) => u.renameProject(o), [u]), dr = f.useCallback(() => {
    De(!1), Fe(!1), be(!1), xe((o) => !o);
  }, []), ur = f.useCallback(() => {
    De(!1), Fe(!1), be(!1), Te((o) => !o);
  }, []), pr = J(() => {
    xe(!1), Te(!1), De(!1), Fe(!1), be((o) => {
      const r = !o;
      return r && sr(), r;
    });
  }), Zn = f.useCallback(() => He((o) => !o), []), hr = f.useCallback(() => {
    De(!1), be(!1), Fe((o) => !o);
  }, []), mr = f.useCallback(() => {
    hn("otio"), co(!0);
  }, []), gr = f.useCallback(
    () => ce((o) => o === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), fr = f.useCallback(() => {
    xe(!1), Te(!1), Fe(!1), be(!1), De((o) => !o);
  }, []), vr = f.useCallback((o) => u.canUndoChatActions(o), [u]), br = f.useCallback((o) => {
    u.undoChatActions(o);
  }, [u]), yr = J((o) => {
    Wt().then(
      () => u.adoptChatActions(o, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), Ir = J((o, r, g) => {
    u.confirmChatMedia(
      o,
      r,
      g,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Cr = J((o, r) => {
    u.confirmAllChatMedia(
      o,
      r,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Sr = f.useCallback((o) => {
    ua(o), $t(null), Lt(null);
  }, []), kr = J((o) => {
    no(o), $t(null), Lt(null), Zt && Ft(!0);
  }), Pr = J((o, r) => {
    $t(o), r && Lt(r), Zt && Ft(!0);
  }), Tr = J((o) => {
    Lt(o), Zt && Ft(!0);
  }), Mr = J(() => {
    const o = Ee ?? Se[0]?.botId;
    !o || !e?.listMemberSessions || (cn(!0), e.listMemberSessions({ environmentId: Ue, memberId: o }).then((r) => ks(r)).catch(() => ks([])).finally(() => cn(!1)));
  }), Rr = J((o) => {
    dt && Ps((r) => ({
      ...r,
      [dt]: o
    })), Ft(!1);
  }), xr = J(() => {
    const o = dt;
    !o || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Ue,
      memberId: o,
      ...rt ? { agentId: rt } : {},
      ...kt ? { modelId: kt } : {},
      ...os ? { effort: os } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((r) => {
      r.ok ? (Ps((g) => ({
        ...g,
        [o]: r.session.sessionId
      })), ks((g) => [r.session, ...g]), Ft(!1), te(`已为成员开启新对话：${r.session.title}`)) : le(r.error);
    });
  }), _r = J((o, r) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Ue,
      sessionId: o,
      title: r
    }).then((g) => {
      g.ok && ks(
        (I) => I.map((S) => S.sessionId === o ? { ...S, title: g.title } : S)
      );
    });
  }), Ar = f.useCallback((o) => ba(o), []), Br = J((o) => {
    ls({ ...o, deliveryMode: "steer_now" });
  }), Er = J(async (o) => {
    if (!e?.resolveRuntimeApproval) return;
    const r = await e.resolveRuntimeApproval(o);
    return te(r.messageZh), r;
  }), wr = J((o, r) => {
    const g = eo[o.messageId], I = g && "error" in g ? g.botIds : void 0;
    if (r.kind === "cold_launch")
      Ps((S) => {
        const T = { ...S };
        for (const R of I ?? (dt ? [dt] : []))
          delete T[R];
        return T;
      }), cs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: I,
        rotateOnModelChange: !0
      });
    else if (r.kind === "switch_fallback_model") {
      const S = oo.find((R) => R.modelId !== kt) ?? oo[0], T = to.find((R) => R.agentId !== rt) ?? to[0];
      S && $t(S.modelId), T && no(T.agentId), cs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: I,
        agentId: r.agentId ?? T?.agentId,
        modelId: r.modelId ?? S?.modelId,
        rotateOnModelChange: !0
      });
    } else
      cs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: I
      });
  }), jr = J((o, r) => {
    dn(o ?? Ee ?? null), ln(r ?? "soul"), io(!0);
  }), Or = J(On), Dr = f.useCallback(() => Vs(!0), []), Nr = J(() => Io("import-group")), $r = J(() => Io("create-template")), Lr = J(Co), Fr = f.useCallback(
    (o) => !!ye.current.get(o)?.blocked,
    []
  ), Ur = J((o) => {
    const r = ye.current.get(o);
    if (!r?.blocked) return;
    r.blocked = !1, r.failures = 0;
    const g = Date.now();
    r.expiresAt = g + Fs, r.maxWallClockAt = Math.max(r.maxWallClockAt, g + 30 * 6e4), u.updateCollaborationMessageTurnState(o, "working", {
      recordHistory: !1,
      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Rs.current(0);
  }), Hr = J((o) => {
    const r = eo[o.messageId];
    r && "error" in r && cs(o.messageId, {
      content: o.content,
      attachments: o.attachments,
      explicitMentions: r.botIds
    });
  }), Gr = J(ls), Kr = f.useCallback((o) => {
    const r = ye.current.delete(o);
    u.setActivePendingMessageIds(new Set(ye.current.keys())), u.updateCollaborationMessageTurnState(o, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), te(
      r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [u]), Vr = f.useCallback((o) => {
    ka((r) => [...r, o]), te(`已加入追问队列：${o}`);
  }, []), Zr = J(ar), zr = J((o) => {
    ls({ content: o });
  }), Wr = J(
    async ({ videoPath: o, contactSheetPngPath: r }) => !o || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: o,
      ...r ? { outputPngPath: r } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), qr = J(
    async (o) => {
      let r;
      return e?.manageAestheticSim && (r = await e.manageAestheticSim({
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
      }), !r.ok) || await ls({
        content: `[品味纠偏] ${o.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), r;
    }
  ), Qr = f.useCallback(() => {
    hn("local-render"), co(!0);
  }, []), Jr = J(Gn), Xr = f.useCallback((o) => {
    u.retryBotPatch(o);
  }, [u]), Yr = J((o) => {
    u.rejectBotPatch(o), Pt === o && ct(null);
  }), ec = J((o) => {
    Tt(null), Ye && Pt === o ? He(!1) : (ct(o), He(!0));
  }), tc = f.useCallback((o, r) => {
    u.promoteTake(o, r);
  }, [u]), sc = J((o) => {
    u.setExecutionPermissionMode(o, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), te({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[o]);
  }), oc = J((o, r) => {
    const g = E.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(g, r);
    u.updateBudgetGuard({
      runCostCapUsd: o,
      projectCostCapUsd: r,
      cycleCostCapUsd: I
    }), te(
      `已更新预算护栏：单次上限 $${o.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
    );
  }), nc = f.useCallback(() => {
    le(null);
    const o = u.runDemoCostApprovalScenario();
    te(
      `已完成增量内容指纹对比（${o.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${o.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [u]), ic = f.useCallback(() => {
    le(null);
    const o = u.runDemoMultiBotConflictScenario();
    te(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${o.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [u]), ac = f.useCallback(() => {
    le(null), u.runDemoBudgetCapCircuitBreakerScenario().then((o) => {
      o && te(o.messageZh);
    });
  }, [u]), rc = J(us), cc = J(Kn), lc = J((o, r) => {
    Ye && ns?.candidateId === o ? (He(!1), Tt(null)) : (ct(null), Tt({ candidateId: o, patch: r }), He(!0));
  }), dc = f.useCallback((o) => {
    u.updateAutoApprovePolicy({
      mode: o ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: o ? ["director-bot"] : []
    });
  }, [u]), uc = J(Vn), pc = f.useCallback(() => _s(!0), []), hc = J(() => {
    er();
  }), mc = f.useCallback(() => {
    le(null);
    const o = u.previewShotModelRouting(!0);
    Ma(o);
    const r = o.filter(
      (I) => I.chosenChannel === "local_motion_graphic_ae"
    ).length, g = o.reduce(
      (I, S) => I + S.estimatedCostUsd,
      0
    );
    te(
      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${o.length - r} 个镜头选用已勾选的 fal 模型（预估 $${g.toFixed(2)}）。${o.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [u]), gc = J((o) => {
    Mn(o);
  }), zn = J(Po), fc = f.useCallback(() => {
    x.restoreExpandedZone(), Re(!0), O((o) => o + 1);
  }, [x.restoreExpandedZone]), vc = f.useCallback(() => je((o) => !o), []), Wn = f.useCallback(() => u.undo(), [u]), qn = f.useCallback(() => u.redo(), [u]), bc = f.useCallback(() => xa((o) => !o), []), yc = J(() => {
    Mn();
  }), Ic = f.useCallback((o) => u.selectClip(o), [u]), Cc = f.useCallback((o) => u.scrubPlayhead(o), [u]), Sc = f.useCallback((o) => u.splitClipAtPlayhead(o), [u]), kc = f.useCallback((o, r) => u.splitClipAtFrame(o, r), [u]), Pc = f.useCallback(
    (o, r, g) => u.moveClip(o, r, g),
    [u]
  ), Tc = f.useCallback(
    (o, r, g) => u.trimClip(o, r, g),
    [u]
  ), Mc = f.useCallback((o) => u.rippleDeleteClip(o), [u]), Rc = f.useCallback((o) => u.closeTrackGaps(o), [u]), xc = f.useCallback(() => {
    u.snapCutsToBeats({ redetect: !0 });
  }, [u]), _c = f.useCallback((o) => u.toggleTrackSolo(o), [u]), Ac = f.useCallback((o) => u.toggleTrackMute(o), [u]), Bc = f.useCallback((o) => u.toggleTrackLock(o), [u]), Ec = f.useCallback(() => {
    u.addVideoTrack();
  }, [u]), wc = f.useCallback(() => {
    u.addAudioTrack();
  }, [u]), jc = f.useCallback(
    (o, r) => {
      u.insertMediaClip(o, r);
    },
    [u]
  ), Oc = f.useCallback(
    (o, r, g) => {
      u.upsertSubtitleCue(o, r, g);
    },
    [u]
  ), Dc = f.useCallback(() => u.beginHumanTimelineTransaction(), [u]), Nc = f.useCallback(() => {
    u.endHumanTimelineTransaction();
  }, [u]);
  return /* @__PURE__ */ me.jsxs(
    "div",
    {
      ref: z,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: x.layoutStyle,
      "data-theme": pe,
      "data-locale": U,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": s,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(x.isResizing),
      "data-expanded-zone": x.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ me.jsx(
          Dd,
          {
            projectName: E.name,
            locale: U,
            carrierMode: s,
            linkedGroupLabel: tn ?? (Se.length > 0 ? `Orca 协作群 · ${Se.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: za?.displayName ?? null,
            splitCompareOpen: Ye,
            pluginProposalsOpen: Ae,
            orcaConnection: E.orcaConnection,
            orcaHostProbe: Ke,
            activeBotCount: Za,
            pendingProposalCount: as.length,
            pendingNeedsMeCount: _t.length,
            githubBinding: E.githubBinding,
            orcaPopoverOpen: W,
            githubPopoverOpen: _e,
            systemPopoverOpen: Ze,
            projectMenuOpen: Ne,
            onRenameProject: lr,
            onToggleProjectMenu: pr,
            onToggleOrcaPopover: dr,
            onToggleGitHubPopover: ur,
            onToggleSplitCompare: Zn,
            onTogglePluginProposals: hr,
            onOpenExportModal: mr,
            onToggleLocale: gr,
            onToggleSystemPopover: fr
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ me.jsx(
          Ul,
          {
            open: Ae,
            locale: U,
            pendingPatches: as,
            pendingNeedsMeCards: _t,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: xn,
            autoApprovePolicy: E.autoApprovePolicy,
            conflictAuditLog: _n,
            rolledBackAuditIds: E.rolledBackAuditIds ?? [],
            activeComparePatchId: Ye ? bo?.patchId ?? null : null,
            activeCompareCandidateId: Ye ? ns?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: en,
            onClose: () => Fe(!1),
            onAcceptPatch: Gn,
            onRejectPatch: (o) => {
              u.rejectBotPatch(o), Pt === o && ct(null);
            },
            onToggleComparePatch: (o) => {
              Tt(null), Ye && Pt === o ? He(!1) : (ct(o), He(!0));
            },
            onSelectNeedsMeOption: us,
            onFreeformNeedsMeReply: Kn,
            onToggleSplitCompareCandidate: (o, r) => {
              Ye && ns?.candidateId === o ? (He(!1), Tt(null)) : (ct(null), Tt({ candidateId: o, patch: r }), He(!0));
            },
            onToggleAutoApprovePolicy: (o) => {
              u.updateAutoApprovePolicy({
                mode: o ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: o ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Vn
          }
        ),
        /* @__PURE__ */ me.jsx(
          Hl,
          {
            open: W,
            locale: U,
            projectName: E.name,
            orcaHostProbe: Ke,
            orcaConnection: E.orcaConnection,
            orcaGroupTitle: sn,
            discoveredBots: ge,
            boundProjectPath: ue,
            probing: Sn,
            onClose: () => xe(!1),
            onRecheckHost: So,
            onOpenOrcaApp: Co,
            onImportTeam: () => {
              xe(!1), Io("import-group");
            },
            onBindAndWatchProject: ko,
            onCopyText: At
          }
        ),
        /* @__PURE__ */ me.jsx(
          Gl,
          {
            open: Ne,
            locale: U,
            boundProjectPath: ue,
            projects: ts,
            loading: C,
            statusMessage: kn,
            onClose: () => be(!1),
            onOpenNativeDialog: e?.openProjectFile ? Po : void 0,
            onNewProject: e?.newProject ? Un : void 0,
            onSaveProject: e?.saveProjectFile ? () => To() : void 0,
            onOpenKnownProject: or
          }
        ),
        /* @__PURE__ */ me.jsx(
          Kl,
          {
            open: _e,
            locale: U,
            githubBinding: E.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ue) ? null : ue,
            projectId: E.id,
            projectName: E.name,
            activeTimelineName: Hn(),
            accountContext: F,
            accountLoading: q,
            versionHistory: de,
            historyLoading: he,
            autoCheckpointEnabled: Me,
            busy: Na,
            statusMessage: $a,
            onClose: () => Te(!1),
            onBindProject: e?.bindAndWatchProjectFile ? tr : void 0,
            onRefreshContext: ds,
            onCopyText: At,
            onOpenExternalUrl: (o) => {
              e?.openExternalGitHubUrl?.(o);
            },
            onToggleAutoCheckpoint: ze,
            onRollbackVersion: ir,
            onRunAction: rr
          }
        ),
        /* @__PURE__ */ me.jsx(
          Vl,
          {
            open: Ze,
            locale: U,
            revision: E.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: ue,
            diagnostics: Oa,
            statusNote: kn,
            onClose: () => De(!1),
            onOpenProjectFile: e?.openProjectFile ? Po : void 0,
            onNewProject: e?.newProject ? Un : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => To() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => To(!0) : void 0,
            onOpenModelSettings: () => _s(!0)
          }
        ),
        /* @__PURE__ */ me.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ me.jsx(
                Nd,
                {
                  canUndoChatActions: vr,
                  onUndoChatActions: br,
                  onAdoptChatActions: yr,
                  onConfirmChatMedia: Ir,
                  onConfirmAllChatMedia: Cr,
                  teamLiveStatus: B.teamLiveStatus,
                  locale: U,
                  demoBusy: Ea,
                  demoStatusMessage: wa,
                  pendingPatches: as,
                  takeProposals: Ga,
                  activeComparePatchId: Ye ? bo?.patchId ?? null : null,
                  activeCompareCandidateId: Ye ? ns?.candidateId ?? null : null,
                  guardrailMessage: ja,
                  permissionMode: E.permissionMode,
                  budgetGuard: E.budgetGuard,
                  costLedger: E.costLedger ?? jt,
                  vaultRecords: Ba,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? go : void 0,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: _t,
                  conflictSessions: xn,
                  autoApprovePolicy: E.autoApprovePolicy,
                  conflictAuditLog: _n,
                  rolledBackAuditIds: Ha,
                  roomTitle: tn,
                  orcaGroupTitle: sn,
                  roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ke?.runtimeReachable,
                  discoveredBots: ge,
                  defaultResponderBotId: Ee,
                  roomMessages: yo.messages,
                  harnessManifest: Wa,
                  continueInOrcaNote: ra,
                  orcaDispatchFeedback: eo,
                  projectName: E.name,
                  environments: la,
                  activeEnvironmentId: Ue,
                  onSelectEnvironment: Sr,
                  installedEngines: to,
                  loadingEngines: pa,
                  engineModels: oo,
                  loadingModels: ha,
                  selectedAgentId: rt,
                  selectedModelId: kt,
                  selectedEffort: os,
                  onSelectEngine: kr,
                  onSelectModel: Pr,
                  onSelectEffort: Tr,
                  memberSessions: ga,
                  activeSessionId: Zt,
                  loadingSessions: va,
                  onOpenSessionsPopover: Mr,
                  onSelectSession: Rr,
                  onCreateNewSession: xr,
                  onRenameSession: _r,
                  mentionOnlyMode: Ts,
                  onToggleMentionOnlyMode: Ar,
                  onSteerNowMessage: Br,
                  onResolveRuntimeApproval: Er,
                  onRecoverFailedMessage: wr,
                  onOpenRoleSoulEditor: jr,
                  queuedFollowUps: Sa,
                  nativeFollowUp: Se.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Or,
                  onOpenManageBotsDrawer: Dr,
                  onOpenImportOrcaGroupWizard: Nr,
                  onOpenCreateTeamTemplateWizard: $r,
                  onContinueInOrca: Lr,
                  canRetryOrcaReply: Fr,
                  onRetryOrcaReply: Ur,
                  onRetryOrcaDispatch: Hr,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Gr,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: en,
                  onUpsertNeedsMeCard: Xi,
                  onDismissNeedsMeCard: Yi,
                  onInterruptTurn: Kr,
                  onQueueFollowUp: Vr,
                  onRunFourBotDemo: Zr,
                  onSendInstruction: zr,
                  defaultAestheticScopeTag: Ln,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? Wr : void 0,
                  onSubmitTasteCorrection: qr,
                  onDirectExportFromAesthetic: Qr,
                  onAcceptPatch: Jr,
                  onRetryPatch: Xr,
                  onRejectPatch: Yr,
                  onToggleComparePatch: ec,
                  onPromoteTakeProposal: tc,
                  onChangePermissionMode: sc,
                  onUpdateBudgetCap: oc,
                  onTriggerDemoCostApproval: nc,
                  onTriggerDemoConflict: ic,
                  onTriggerDemoBudgetCap: ac,
                  onSelectNeedsMeOption: rc,
                  onFreeformNeedsMeReply: cc,
                  onToggleSplitCompareCandidate: lc,
                  onToggleAutoApprovePolicy: dc,
                  onRollbackConflictAudit: uc,
                  shotRoutingPreview: Ta,
                  onOpenModelSettings: pc,
                  virtualGroupRelayStatus: ao,
                  onStopTeamCollaboration: hc,
                  onTriggerShotRoutingPreview: mc
                }
              ),
              $.embedBotChat && x.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                wo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: U === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: x.leftHubWidth,
                  min: x.bounds.leftMin,
                  max: x.bounds.leftMax,
                  onResizeStart: () => x.setIsResizing(!0),
                  onResize: x.setLeftHubWidth,
                  onResizeEnd: () => x.setIsResizing(!1),
                  onReset: x.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                $d,
                {
                  locale: U,
                  embedBotChat: $.embedBotChat,
                  project: E,
                  activeClip: La,
                  auditioning: !!fo,
                  activeGraph: Tn,
                  playbackUrls: po,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ue,
                  luts: E.luts,
                  playhead: E.playhead,
                  subscribePlayhead: u.subscribePlayhead,
                  getPlayhead: u.getPlayhead,
                  isPlaying: lo,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: Ht,
                  splitCompareOpen: Ye,
                  splitPositionPct: _a,
                  comparePatch: bo,
                  isExpanded: x.expandedZone === "preview",
                  onToggleExpand: x.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? gc : void 0,
                  onOpenProject: e?.openProjectFile ? zn : void 0,
                  onGenerateFirstShot: fc,
                  onTogglePlay: vc,
                  onUndo: Wn,
                  onRedo: qn,
                  onToggleCursorsHidden: bc,
                  onToggleSplitCompare: Zn,
                  onChangeSplitPosition: Aa
                }
              ),
              se && x.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                wo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: U === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: x.rightDrawerWidth,
                  min: x.bounds.rightMin,
                  max: x.bounds.rightMax,
                  onResizeStart: () => x.setIsResizing(!0),
                  onResize: x.setRightDrawerWidth,
                  onResizeEnd: () => x.setIsResizing(!1),
                  onReset: x.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                Zl,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    Ld,
                    {
                      project: E,
                      clip: ft,
                      focusPrompt: ke,
                      queueAvailable: !!e?.falRunQueue,
                      ready: uo,
                      quote: e?.falQuote,
                      run: Fa,
                      adopt: (o) => {
                        const r = u.adoptFalTake(o);
                        return r && je(!1), r;
                      },
                      audition: (o, r) => {
                        je(!1), Ge({ clipId: o, takeId: r }), u.selectClip(o);
                        const g = fs(u.getSnapshot().project);
                        g && u.scrubPlayhead(g.timelineStart);
                      },
                      openSettings: () => _s(!0)
                    }
                  ),
                  locale: U,
                  connectedMemberCount: Se.filter((o) => !o.paused).length,
                  open: se,
                  project: E,
                  activeClip: ft,
                  activeGraph: Tn,
                  luts: E.luts,
                  onToggleOpen: () => Re((o) => !o),
                  onUpdateColorGrade: (o, r, g) => u.updateColorGrade(o, r, g),
                  onUpdateLut3d: (o, r, g, I) => u.updateLut3d(o, r, g, I),
                  onUpdateAudioMix: (o, r, g) => {
                    const I = E.tracks.filter((S) => S.kind === "audio").map((S) => S.id);
                    u.updateAudioMixSpec(o, {
                      ducking: {
                        enabled: r,
                        attenuationDb: g,
                        bgmTrackIds: I
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (o, r) => {
                    u.renderAeMotionLayer(o, r);
                  },
                  onSetClipTransition: (o, r, g) => {
                    u.setClipTransition(o, r, g);
                  },
                  onApplyCommercialMotion: (o, r, g) => {
                    u.applyCommercialMotionTemplate(o, r, g);
                  },
                  onClearCommercialMotion: (o) => {
                    u.clearCommercialMotionTemplate(o);
                  },
                  onApplyMotion3D: (o, r) => {
                    u.applyMotion3DScene(o, r);
                  },
                  onClearMotion3D: (o) => {
                    u.clearMotion3DScene(o);
                  },
                  onApplyProgrammaticMotion: (o, r, g) => {
                    u.applyProgrammaticMotionTemplate(o, r, g);
                  },
                  onClearProgrammaticMotion: (o) => {
                    u.clearProgrammaticMotionTemplate(o);
                  },
                  manimProbe: ia,
                  onApplyMathExplainer: (o, r) => {
                    u.applyMathExplainerScene(o, r);
                  },
                  onClearMathExplainer: (o) => {
                    u.clearMathExplainerScene(o);
                  },
                  onUpdateSubtitleCue: (o, r, g) => {
                    u.upsertSubtitleCue(o, r, g);
                  }
                }
              )
            ]
          }
        ),
        x.expandedZone === "none" && /* @__PURE__ */ me.jsx(
          wo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: U === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: x.timelineHeight,
            min: x.bounds.timelineMin,
            max: x.bounds.timelineMax,
            onResizeStart: () => x.setIsResizing(!0),
            onResize: x.setTimelineHeight,
            onResizeEnd: () => x.setIsResizing(!1),
            onReset: x.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ me.jsx(
          Fd,
          {
            onImportMedia: e?.importMediaFiles ? yc : void 0,
            importingMedia: gn,
            locale: U,
            project: E,
            tracks: E.tracks,
            playhead: E.playhead,
            subscribePlayhead: u.subscribePlayhead,
            getPlayhead: u.getPlayhead,
            selectedClipId: E.selectedClipId ?? null,
            botPresence: rs,
            botActions: Ka,
            choreoEnteringTargets: B.choreoEnteringTargets,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: vo,
            trackDensity: x.trackDensity,
            onChangeTrackDensity: x.setTrackDensity,
            isExpanded: x.expandedZone === "timeline",
            onToggleExpand: x.toggleExpandTimeline,
            onSelectClip: Ic,
            onScrubPlayhead: Cc,
            onSplitAtPlayhead: Sc,
            onSplitClipAtFrame: kc,
            onMoveClip: Pc,
            onTrimClip: Tc,
            onRippleDeleteClip: Mc,
            onCloseTrackGaps: Rc,
            onSnapCutsToBeats: xc,
            onToggleTrackSolo: _c,
            onToggleTrackMute: Ac,
            onToggleTrackLock: Bc,
            onAddVideoTrack: Ec,
            onAddAudioTrack: wc,
            onInsertMediaClip: jc,
            onUpsertSubtitleCue: Oc,
            onUndo: Wn,
            onRedo: qn,
            onBeginTimelineTransaction: Dc,
            onEndTimelineTransaction: Nc,
            onSwitchTimeline: (o) => {
              je(!1), Ge(void 0), u.switchTimeline(o);
            },
            onCreateTimeline: () => {
              je(!1), Ge(void 0);
              const o = Fo(u.getSnapshot().project).length;
              u.createTimeline({ name: `时间轴 ${o + 1}` });
            },
            onDuplicateTimeline: (o) => {
              je(!1), Ge(void 0), u.duplicateTimeline(o);
            },
            onRenameTimeline: (o, r) => u.renameTimeline(o, r),
            onDeleteTimeline: (o) => {
              je(!1), Ge(void 0), u.deleteTimeline(o);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? nr : void 0,
            importingTimelineProject: We
          }
        ),
        /* @__PURE__ */ me.jsx(
          Ud,
          {
            presence: rs,
            containerRef: z,
            hidden: Ht,
            nowMs: vo
          }
        ),
        /* @__PURE__ */ me.jsx(
          zl,
          {
            hostAdapter: e,
            project: E,
            open: ro,
            initialFormat: Ra,
            manifests: E.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => co(!1),
            onPlanExport: cr
          }
        ),
        /* @__PURE__ */ me.jsx(
          Wl,
          {
            open: Ut,
            locale: U,
            modelPoolConfig: E.modelPoolConfig,
            budgetGuard: E.budgetGuard,
            costLedger: E.costLedger,
            cycleSpentUsd: E.cycleSpentUsd,
            onClose: () => _s(!1),
            onUpdateModelPool: (o) => {
              const r = u.updateModelPoolConfig(o);
              te(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (o) => {
              const r = u.updateBudgetGuard(o);
              te(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: At,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: As,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Fn : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          ql,
          {
            open: Ks,
            locale: U,
            discoveredBots: ge,
            defaultResponderBotId: Ee,
            probeDurationMs: Pa,
            refreshing: Sn,
            statusMessage: Ki,
            statusTone: Vi,
            handoffPromptText: Zi,
            autoExpandPrompt: oa,
            onClose: () => Vs(!1),
            onRefresh: zt,
            onAuthorizeBot: qa,
            onSetDefaultLead: On,
            onProposeNewBot: Ya,
            onCopyPrompt: At,
            onOpenRoleSoulEditor: (o, r) => {
              Vs(!1), dn(o ?? Ee ?? null), ln(r ?? "soul"), io(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          Ql,
          {
            open: ya,
            locale: U,
            initialTab: Ia,
            bots: ge.filter((o) => o.origin === "orca_real_bot"),
            activeBotId: Ca ?? Ee,
            environmentId: Ue,
            onClose: () => io(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          Jl,
          {
            open: Zs,
            initialTab: zi,
            locale: U,
            provisioningMode: ht,
            existingGroups: Jo,
            discoveredBots: ge,
            loadingGroups: qi,
            busy: Qi,
            provisioningResult: Ws,
            statusMessage: ea,
            statusTone: ta,
            errorMessage: na,
            autoExpandPrompt: sa,
            onClose: () => Qo(!1),
            onRefreshGroups: wn,
            onImportGroup: Qa,
            onProvisionTemplate: Ja,
            onRefreshTemplateStatus: Xa,
            onCopyGuidedSetup: At,
            onOpenOrcaApp: Fn
          }
        )
      ]
    }
  );
}
const Pu = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "b5edc263317d38f5d80a1dbc6ab26d5e50ce6a2b",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Nl
});
function Tu(h, e) {
  const s = Fc.createRoot(h);
  return s.render(Jn.createElement(Ii, e)), {
    rerender(t) {
      s.render(Jn.createElement(Ii, t));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  xu as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  _u as ActiveStudioSessionPointerSchema,
  Dp as AestheticScoreBadge,
  Mp as AestheticTasteFeedbackPopover,
  Au as BANNED_TEAM_JARGON_TOKENS,
  Ve as BOT_ROLE_DEFAULTS,
  Bu as BUILTIN_DIRECTOR_SKILL_IDS,
  Eu as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  ol as BotActionEventSchema,
  wu as BotDrivenParameterPatchSchema,
  sl as BotPresenceStateSchema,
  ju as BuiltinDirectorSkillIdSchema,
  Ou as CLIP_TRANSITION_PRESET_IDS,
  xp as COMMERCIAL_MOTION_TEMPLATES,
  _p as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Du as ClipTransitionPresetIdSchema,
  xi as ClipTransitionSchema,
  Nu as CollaborationRoomStateSchema,
  ji as CommercialMotionBaseParamsSchema,
  wi as CommercialMotionTemplateIdSchema,
  $u as DEFAULT_FAL_MODEL_CATALOG,
  Uo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Lu as DEFAULT_POSTPROCESSING_STACK,
  Fu as DIRECTOR_SKILLS_CATALOG,
  Uu as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Hu as DirectorSkillCatalogEntrySchema,
  Gu as DirectorSkillUpstreamSourceSchema,
  il as GitHubBindingStateSchema,
  Ku as GitHubBotActionRequestSchema,
  Vu as MATH_EXPLAINER_TEMPLATES,
  Zu as MATH_EXPLAINER_TEMPLATE_IDS,
  zu as MIT_GL_TRANSITION_MANIFEST,
  Ap as MOTION_3D_PRESETS,
  Wu as MOTION_3D_PRESET_IDS,
  Jc as MathExplainerSceneSchema,
  Hc as Motion3DPresetIdSchema,
  Mi as Motion3DSceneSchema,
  Ud as MultiBotCursorLayer,
  kl as NeedsMeDecisionCardSchema,
  xl as ORCA_PLUGIN_INSTALL_COMMAND,
  Nl as OVS_CORE_SCHEMA_VERSION,
  qu as OrcaBotServerInfoSchema,
  Qu as OrcaHostProbeResultSchema,
  Ju as OrcaHostProbeResultV2Schema,
  Xu as PRESET_VIDEO_TEAM_TEMPLATES,
  Bp as PROGRAMMATIC_MOTION_TEMPLATES,
  Yu as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  ep as PluginSidebarCockpitStateSchema,
  tp as PostprocessingStackSchema,
  Yc as ProgrammaticMotionParamsSchema,
  sp as ProgrammaticMotionSceneSchema,
  Xc as ProgrammaticMotionTemplateIdSchema,
  qt as ProjectDocumentSchema,
  op as ProposeNewStudioBotResultSchema,
  np as StudioBotCapabilityRecordSchema,
  ip as StudioCarrierModeSchema,
  ap as StudioHostCapabilitiesSchema,
  Ds as TEAM_CREATION_HANDOFF_HINT_ZH,
  rp as TeamProvisioningError,
  cp as TeamProvisioningResultSchema,
  lp as TimelineSequenceSchema,
  Pu as VENDOR_PROVENANCE,
  Np as VisualTreatmentCard,
  Ii as WorkbenchApp,
  mu as WorkbenchStore,
  tl as applyConfirmedBotPatchToProject,
  ll as applyTimelineEditProposalInProject,
  dp as assertSafeCliBotRef,
  ti as buildGuidedGroupSetupPayload,
  up as buildMultiBotCollabPrompt,
  jl as buildSanitizedOfferCommand,
  Al as buildSingleBotCreationPromptZh,
  Bl as buildSingleBotCreationTargetHintZh,
  wl as buildTeamCreationBotPromptZh,
  pp as classifyStudioBotLinkState,
  Ot as createBuiltinLocalPerspectiveBots,
  Ct as createDefaultCollaborationRoomState,
  _l as createDefaultHarnessManifest,
  hp as createDefaultPostprocessingStack,
  mp as createInitialProject,
  re as createRationalTime,
  Rl as createStudioHostCapabilities,
  Oe as createTimeRange,
  Ci as createTimelineInProject,
  Ti as deleteTimelineInProject,
  Si as duplicateTimelineInProject,
  el as fromBridgeV1ApplyBotPatch,
  gp as fromBridgeV1GitHubSyncAction,
  pt as getActiveTimelineId,
  fp as getDirectorSkillById,
  vp as getDirectorSkillsForRole,
  bp as getMitTransitionManifestEntry,
  hd as getMotion3DPreset,
  Rd as getProgrammaticMotionTemplate,
  Fo as getProjectTimelines,
  qc as importTimelinesIntoProject,
  rl as inspectTimelineForProject,
  Od as isBotPresenceActive,
  yp as isBuiltinDirectorSkillId,
  Ep as listCommercialMotionTemplates,
  Ip as listMitTransitionPresets,
  wp as listMotion3DPresets,
  jp as listProgrammaticMotionTemplates,
  Cp as matchExplicitDirectorSkillIdInText,
  Tu as mountWorkbenchUi,
  cl as proposeTimelineEditInProject,
  Pi as renameTimelineInProject,
  $p as resolveActiveClipTransitionAtPlayhead,
  Lp as resolveClipCommercialMotion,
  Tl as routeRoomMessage,
  Sp as sanitizeSafeCliBotRef,
  kp as searchOfflineFalModels,
  ml as selectModelForShot,
  ki as switchTimelineInProject,
  Le as syncActiveTimelineSnapshot,
  Pp as toBridgeV1Snapshot,
  ut as validateProjectInvariants
};
