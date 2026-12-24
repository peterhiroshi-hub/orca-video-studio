/* Bundled offline from IcestoneTech/video-studio-core@13a4ec20665d9cb2633d5841544c208776f1384e (@ovs/workbench-ui) */
import { r as f, j as me, c as Vc, R as ti } from "./react-vendor.js";
import { getActiveTimelineId as pt, aG as Ho, D as qo, syncActiveTimelineSnapshot as He, createTimelineInProject as Ti, getProjectTimelines as Go, duplicateTimelineInProject as Mi, switchTimelineInProject as Ri, renameTimelineInProject as xi, deleteTimelineInProject as _i, createTimeRange as Ne, ClipSchema as Yt, S as Zc, B as es, aH as zc, M as Ai, createRationalTime as re, aI as Bi, aJ as Ei, v as ut, aK as St, o as wi, t as Wc, aL as qc, createBlankStudioProject as Qc, ProjectDocumentSchema as qt, AssetReferenceSchema as _o, l as Jc, aM as Xc, aN as Yc, importTimelinesIntoProject as el, aO as tl, MathExplainerSceneSchema as sl, e as ol, d as nl, aP as il, _ as ze, af as al, aQ as rl, aR as cl, aS as ll, aT as dl, a as ul, aU as pl, aV as hl, aW as ml, aX as gl, a7 as si, aE as fl, ab as vl, aY as bl, ah as Ko, aZ as yl, a_ as Il, a4 as Cl, a$ as Sl, b0 as oi, b1 as kl, b2 as Ao, b3 as Pl, b4 as Tl, b5 as Ml, b6 as Rl, b7 as xl, a9 as Dt, parseOvsActionsFromReply as Os, orcaHistoryFingerprint as Ds, b8 as yt, b9 as Bo, extractFallbackLocalMediaActionsFromReply as Eo, ba as _l, bb as Vo, routeRoomMessage as Al, ac as Bl, bc as Hs, bd as El, a8 as ni, ar as wl, aa as jl, be as Ol, bf as Dl, bg as Nl, bh as $l, bi as Ll, bj as ii, ai as Fl, bk as Ns, extractRawMentionHandles as Ul, O as Hl } from "./core-schema.js";
import { bl as wu, bm as ju, bn as Ou, BUILTIN_DIRECTOR_SKILL_IDS as Du, bo as Nu, bp as $u, BuiltinDirectorSkillIdSchema as Lu, X as Fu, bq as Uu, br as Hu, ax as Gu, bs as Ku, DIRECTOR_SKILLS_CATALOG as Vu, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Zu, DirectorSkillCatalogEntrySchema as zu, DirectorSkillUpstreamSourceSchema as Wu, bt as qu, MATH_EXPLAINER_TEMPLATES as Qu, MATH_EXPLAINER_TEMPLATE_IDS as Ju, x as Xu, bu as Yu, bv as ep, bw as tp, bx as sp, aF as op, by as np, bz as ip, c as ap, bA as rp, bB as cp, bC as lp, bD as dp, bE as up, bF as pp, bG as hp, TimelineSequenceSchema as mp, bH as gp, as as fp, bI as vp, bJ as bp, createInitialProject as yp, bK as Ip, getDirectorSkillById as Cp, getDirectorSkillsForRole as Sp, E as kp, isBuiltinDirectorSkillId as Pp, bL as Tp, matchExplicitDirectorSkillIdInText as Mp, bM as Rp, aw as xp, am as _p } from "./core-schema.js";
import { I as Gl, W as ji, D as $s, d as ai, e as Kl, f as Vl, P as Zl, O as zl, g as Wl, G as ql, S as Ql, h as Jl, E as Xl, i as Yl, j as ed, T as td, k as sd, l as Xt, m as od } from "./workbench-modals.js";
import { A as Bp } from "./workbench-modals.js";
import { D as nd, q as id, s as ad, v as rd, t as cd, u as ld, w as dd, x as ud, y as pd, A as hd, B as md, z as gd, E as fd, F as vd, G as Oi, H as ys, I as Zo, J as Di, K as Gs, j as bd, k as Ni, m as $i, l as Li, T as Qt, L as Fi, O as yd, Q as ri, R as ci, S as Id, U as Ks, V as li, X as di, Y as ui, Z as pi, _ as Cd, $ as Sd, a0 as kd, a1 as Pd, a2 as Td, a3 as Md, a4 as Rd, a5 as wo, a6 as xd, a7 as _d, a8 as Ad, a9 as Bd, n as Ed } from "./ovs-engines.js";
import { o as wp, aa as jp, M as Op, P as Dp, ab as Np, ac as $p, ad as Lp } from "./ovs-engines.js";
import { r as wd, p as jd, b as zo, g as Od, B as Dd, d as jo, e as Oo, h as vs, i as Nd, j as $d, m as Ld, k as Fd, A as Ud, l as Hd, n as Do, P as Gd, F as Kd, o as Vd, M as Zd, q as zd } from "./workbench-components.js";
import { s as Up, V as Hp, t as Gp, v as Kp } from "./workbench-components.js";
const hi = "ovs.webgpu-compositor", mi = "ovs.export-interop", gi = nd.id, Qo = {
  serializeProjectToOtio: dd,
  validateOtioDocument: ld,
  exportProjectToFcpxml: cd,
  validateFcpxmlDocument: rd,
  createDefaultLocalRenderSpec: ad,
  planFfmpegRender: id
}, Wd = [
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
function fi(h) {
  const e = h.list(), s = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = Wd.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = s.length, a = n > 0 ? "external_enhanced" : "builtin_ready", l = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : vd;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: i
  };
}
function qd() {
  return {
    manifest: {
      id: hi,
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
      const h = Date.now(), e = await jd(), s = Math.max(0, Date.now() - h);
      return {
        connectorId: hi,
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
      return wd(h);
    }
  };
}
function Qd(h = Qo) {
  return {
    manifest: {
      id: mi,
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
        connectorId: mi,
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
      return zo(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function Jd(h = {}, e = {}) {
  const s = e.exportProvider ?? Qo, t = new ud(h);
  return t.register(qd()), t.register(Qd(s)), pd(t, e.aiProviders), t.register(new hd(e.aeBridge)), t.register(new md()), t.register(new gd()), t.register(fd()), t;
}
function Xd(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Oi(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Yd(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Oi(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Jt(h, e) {
  return JSON.stringify([h, e]);
}
function ot(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function vi(h, e, s) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const l of h) {
    if (l.type !== "import_local_media") {
      t.push(l);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: m, title: p } = l, b = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? m : void 0,
      p
    ]), k = b(l.filePath);
    if (a.has(k)) continue;
    const y = e ? await e(l, s).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: l.filePath };
    if ("error" in y) {
      n.push(y.error);
      continue;
    }
    const I = b("pending" in y ? y.pending.filePath : y.filePath);
    a.has(I) || ("pending" in y ? i.push(y.pending) : t.push({ ...l, filePath: y.filePath })), a.add(k), a.add(I);
  }
  return { ready: t, pending: i, warnings: n };
}
class eu {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const s = e.collaborationRoom;
    if (!s?.executedActionBatchKeys?.length) return;
    const t = new Set(s.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (ot(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of s.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, t.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, s) {
    return this.projects.get(e)?.get(s);
  }
}
async function tu(h, e) {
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
function ms(h, e, s) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: s } : t) };
}
function bi(h, e, s) {
  return Ei.parse({ id: s, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Ui(h, e) {
  const s = (c) => qo(c, e), t = (c, d) => {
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
  return He({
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
function yi(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Hi(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function su(h, e) {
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
function Gi(h, e, s, t = !1) {
  const i = s ? h.tracks.find((n) => n.id === s) : h.tracks.find((n) => n.kind === e);
  if (s) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${s} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Hi(s);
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
function ou(h, e) {
  try {
    if (Gi(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (s) {
    return s.message;
  }
}
function nu(h, { action: e, media: s }, t) {
  const i = h.settings.fps, n = (I) => re(I, i), a = (I) => Math.round(es(I) * i), l = (I, M, A = 0) => I ?? (M === void 0 ? A : Math.round(M * i)), c = (I, M, A = !1) => {
    const P = Gi(h, I, M, A);
    if (P) return { track: P, project: h };
    const w = M ?? (I === "subtitle" ? "trk_s1" : I === "audio" ? "trk_a1" : I === "video" ? "trk_v1" : `${t}_track`), j = Bi.parse({ kind: I, id: w, name: su(I, w) });
    return { track: j, project: { ...h, tracks: [...h.tracks, j] } };
  };
  if (e.type === "create_timeline") {
    const I = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, M = e.aspectRatio ? I[e.aspectRatio] : void 0, A = e.width ?? M?.[0], P = e.height ?? M?.[1];
    return {
      project: Ti(h, {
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
    const I = Go(h), M = (A) => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const P = I.filter((w) => w.name === e.name);
        if (P.length === 0) throw new Error(`未找到时间轴「${e.name}」。`);
        if (P.length > 1)
          throw new Error(`存在多个同名时间轴「${e.name}」（${P.map((w) => w.id).join("、")}），请指定具体的 timelineId。`);
        return P[0].id;
      }
      if (A)
        throw new Error(`操作 ${e.type} 需要指定 timelineId 或时间轴名称。`);
      return pt(h);
    };
    return e.type === "duplicate_timeline" ? { project: Mi(h, M(!1), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Ri(h, M(!0)) } : e.type === "rename_timeline" ? { project: xi(h, e.timelineId ?? pt(h), e.name) } : { project: _i(h, M(!0)) };
  }
  if (e.type === "set_project_meta") {
    const { title: I, width: M = h.settings.width, height: A = h.settings.height, fps: P = i } = e, w = P === i ? h : Ui(h, P);
    return { project: He({ ...w, name: I ?? h.name, settings: { ...w.settings, width: M, height: A, fps: P } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && s) {
    const I = e.type === "add_shot_clip" ? e : void 0, M = I?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = I?.trackKind ?? (M && I ? h.tracks.find((u) => u.id === M)?.kind ?? Hi(M) : void 0) ?? (s?.kind === "audio" ? "audio" : "video"), P = c(A, M, !!I?.trackKind);
    if (P.track.locked) throw new Error("轨道已锁定。");
    const w = s ? Math.floor(s.durationSeconds * i + 1e-6) : l(I?.durationFrames, I?.durationSec, 3 * i), j = Ne(n(0), n(Math.max(1, Math.round(w))));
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
        }), B = ms(P.project, P.track, []);
        return { project: ys(B, P.track.id, z), primary: z };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const z = yi(s.filePath), B = P.track.clips.find(
          (L) => yi(L.mediaRef.uri) === z
        );
        if (B) {
          const L = {
            ...B,
            name: e.title ?? s.name ?? B.name,
            sourceRange: j,
            mediaRef: { ...B.mediaRef, ...u }
          };
          return {
            project: ms(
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
      name: e.title ?? I?.label ?? s?.name ?? "分镜",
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
      metadata: I ? { storyboard: !0, label: I.label, notes: I.notes, prompt: I.prompt, colorTag: I.colorTag } : void 0,
      transitionIn: I?.transitionIn ? bi(I.transitionIn, Math.min(0.5, w / i), `${t}_in`) : void 0
    });
    return { project: ys(P.project, P.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const I = c("subtitle");
    let M = e.subtitleId ?? `${t}_cue`, A = e.subtitleId ? I.track.clips.find((L) => L.subtitleCues.some((U) => U.id === M)) : void 0, P = A?.subtitleCues.find((L) => L.id === M);
    const w = l(e.startFrame, e.startSec, a(P ? P.range.startTime : h.playhead)), j = l(e.endFrame, e.endSec, P ? w + a(P.range.duration) : w + Math.round(2 * i));
    if (j <= w) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), U = j - w;
      for (const ce of I.track.clips) {
        const pe = ce.subtitleCues.find(
          (ve) => ve.text.trim() === L && a(ve.range.startTime) === w && a(ve.range.duration) === U
        );
        if (pe) {
          A = ce, P = pe, M = pe.id;
          break;
        }
      }
    }
    const H = Zc.parse({ id: M, text: e.text, range: Ne(n(w), n(j - w)), style: e.style ?? P?.style }), $ = A ?? I.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? I.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), u = $ ?? Yt.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Ne(n(0), n(j)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), z = u.subtitleCues.some((L) => L.id === M) ? u.subtitleCues.map((L) => L.id === M ? H : L) : [...u.subtitleCues, H], B = {
      ...u,
      subtitleCues: z,
      sourceRange: { ...u.sourceRange, duration: n(Math.max(j, a(u.sourceRange.duration))) }
    };
    return { project: ms(I.project, I.track, $ ? I.track.clips.map((L) => L.id === u.id ? B : L) : [...I.track.clips, B]), primary: { ...B, timelineStart: n(w) } };
  }
  if (e.type === "update_color_grade") {
    const I = h.nodeGraphs.find((O) => O.nodes.some((x) => x.kind === "color_grade"));
    if (!I) throw new Error("未找到调色节点。");
    const M = Od(h.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, P = A && M.find((O) => O.id === A || O.title === A), w = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, j = (O) => typeof O == "number" && Number.isFinite(O) ? O : void 0, H = (O, x, W) => Math.max(x, Math.min(W, O)), $ = j(e.exposure), u = j(e.contrast), z = j(e.saturation), B = j(e.temperature), L = j(e.warmth), U = $ !== void 0 || u !== void 0 || z !== void 0 || B !== void 0 || L !== void 0, ce = !!(e.lutPreset && !P && w === void 0);
    if (ce && !U) {
      const O = M.map((x) => x.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${O}。`);
    }
    let pe = B;
    pe === void 0 && L !== void 0 && (pe = Math.abs(L) <= 1 ? L * 100 : L);
    const ve = pe === void 0 ? w : H(pe, -100, 100), se = I.nodes.map((O) => {
      if (O.kind === "lut_3d" && P) return { ...O, params: { ...O.params, lutId: P.id } };
      if (O.kind !== "color_grade") return O;
      const x = $ !== void 0 ? H($, -6, 6) : O.params.exposure, W = u !== void 0 ? H(u, 0, 3) : O.params.contrast, xe = z !== void 0 ? H(z, 0, 3) : O.params.saturation, _e = ve ?? O.params.temperature;
      return { ...O, params: { ...O.params, exposure: x, contrast: W, saturation: xe, temperature: _e } };
    }), Re = P && se.some((O) => O.kind === "lut_3d") && !h.luts.some((O) => O.id === P.id), ke = ce ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: Re ? [...h.luts, P] : h.luts,
        nodeGraphs: h.nodeGraphs.map((O) => O.id === I.id ? { ...I, nodes: se } : O)
      },
      ...ke ? { warning: ke } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), b = h.tracks.find((I) => d ? I.id === d : p ? I.clips.some((M) => M.id === p) : I.kind === "video"), k = p ? b?.clips.find((I) => I.id === p) : b?.clips[m ?? -1];
  if (!b || !k) throw new Error("未找到目标片段。");
  if (b.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: ms(h, b, b.clips.filter((I) => I.id !== k.id)) };
  if (e.type === "split_clip") {
    const I = n(l(e.atFrame, e.atSec, a(h.playhead))), M = Zo(h, k.id, I), A = M.tracks.find((P) => P.id === b.id)?.clips.find((P) => a(P.timelineStart) === I.value);
    return { project: M, primary: A };
  }
  if (e.type === "move_clip") {
    const I = n(l(e.startFrame, e.startSec, a(k.timelineStart)));
    return { project: Di(h, k.id, e.targetTrackId ?? b.id, I), primary: { ...k, timelineStart: I } };
  }
  if (e.type === "trim_clip") {
    const I = a(k.sourceRange.startTime), M = e.inFrame ?? I, A = I + a(k.sourceRange.duration), P = e.outFrame ?? l(e.durationFrames, e.durationSec, A - M) + M;
    if (P <= M) throw new Error("修剪后的片段必须大于零帧。");
    let w = h;
    return P > A && (w = Gs(w, k.id, "out", n(P - A))), M !== I && (w = Gs(w, k.id, "in", n(M - I))), P < A && (w = Gs(w, k.id, "out", n(P - A))), { project: w, primary: w.tracks.find((j) => j.id === b.id)?.clips.find((j) => j.id === k.id) };
  }
  let y;
  if (e.type === "set_transition") {
    const I = Math.min(30, es(k.sourceRange.duration), l(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    y = { ...k, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: bi(e.transitionType ?? e.typeName ?? "fade", I, t) };
  } else if (e.type === "apply_motion_3d") {
    const I = zc.parse(e.preset), M = Ai.parse({ ...bd(I).defaultScene, ...e.params, presetId: I });
    y = { ...k, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const I = Ni.parse(e.preset), M = $i.parse({ ...Li(I).defaultParams, ...e.params });
    y = { ...k, metadata: { ...k.metadata, commercialMotion: { templateId: I, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: ms(h, b, b.clips.map((I) => I.id === k.id ? y : I)), primary: y };
}
function No(h, e, s) {
  let t = h, i;
  const n = [], a = [];
  let l = 0;
  e.forEach((k, y) => {
    try {
      const I = pt(t), M = nu(t, k, `chat_${Ho(s).slice(0, 14)}_${y}`);
      if (M.warning && n.push(M.warning), M.project === t) return;
      const A = pt(M.project);
      t = M.project, A !== I ? i = M.primary : i ??= M.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: qo(i.timelineStart, t.settings.fps) }), a.push(k.action.type);
    } catch (I) {
      l += 1, n.push(`${k.action.type}：${I instanceof Error ? I.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((k) => k.clips.some((y) => y.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((k) => k.clips.some((y) => y.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null }), t = He(t);
  const c = a.filter((k) => k === "add_shot_clip").length, d = a.filter((k) => k === "upsert_subtitle").length, m = a.includes("update_color_grade"), p = a.filter((k) => k.endsWith("_timeline")).length, b = [
    p ? `${p} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    d ? `+${d} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: l, warnings: n, summaryZh: `已同步时间轴：${b || `${a.length} 项编辑`}` };
}
const bs = (h) => h !== null && typeof h == "object" && !Array.isArray(h), fs = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), $o = (h) => bs(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function iu(h, e) {
  const s = ({ revision: t, updatedAt: i, ...n }) => n;
  return !fs(s(h), s(e));
}
function Lo(h) {
  const e = /* @__PURE__ */ new Map();
  for (const s of h) {
    const t = bs(s) ? s.messageId ?? s.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, s);
  }
  return e;
}
function Wo(h, e, s, t) {
  if (fs(e, h) || fs(e, s)) return s;
  if (fs(s, h)) return e;
  if (t && $o(h) && $o(e) && $o(s) && (h.rate !== e.rate || h.rate !== s.rate))
    return fs(qo(h, s.rate), s) ? e : s;
  if (bs(e) && bs(s) && (h === void 0 || bs(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Wo(h?.[n], e[n], s[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(s) && (h === void 0 || Array.isArray(h))) {
    const i = Lo(h ?? []), n = Lo(e), a = Lo(s);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((c) => Wo(i.get(c), n.get(c), a.get(c), t)).filter((c) => c !== void 0);
  }
  return s;
}
function Ls(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ki(h, e, s, t = !1) {
  const i = e.collaborationRoom, n = s.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), l = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !l.length && !i?.messages.length) return h;
  const c = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const p = d.get(m.messageId), b = m.turnTrace?.actionExecution, k = p?.turnTrace?.actionExecution;
    b && (!k || !t || k.status === "proposed" && b.status !== "proposed" || k.status === "applied" && b.status === "undone") || !p && (t || m.turnTrace) || Ls(m) && !Ls(p) && (!t || !k) ? c.set(m.messageId, m) : p && Ls(p) && !Ls(m) && c.set(m.messageId, p);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? St(),
      messages: [...c.values()],
      ...l.length ? { executedActionBatchKeys: l } : {}
    }
  };
}
function au(h, e, s, t) {
  if (!h.timelines?.length) return h;
  const i = pt(h);
  if (s.activeTimelineId === t.activeTimelineId)
    return He(h);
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
function Vi(h, e) {
  const s = He(Ki(e, h, e, !0));
  return ut(s).valid ? s : e;
}
function ru(h, e, s) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== s.settings.fps;
  try {
    const i = Ki(Wo(h, e, s, t), e, s), n = au(i, h, e, s), a = t ? Ui(n, n.settings.fps) : n;
    if (ut(a).valid) return a;
  } catch {
  }
  return Vi(e, s);
}
function Jo(h, e, s, t) {
  const i = h.tracks.find((a) => a.id === s && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = Bi.parse({ id: h.tracks.some((a) => a.id === s) ? `${s}_${h.revision}` : s, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function Xo(h, e) {
  return h.clips.reduce((s, t) => {
    const i = Wc(Ne(t.timelineStart, t.sourceRange.duration));
    return wi(i, s) > 0 ? i : s;
  }, re(0, e));
}
function Zi(h, e) {
  return re(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function cu(h, e) {
  let s = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const l = a.kind === "audio", c = Jo(s, l ? "audio" : "video", l ? "trk_a1" : "trk_v1", l ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = Zi(a.durationSeconds, t), p = Ne(re(0, t), m);
    s = ys(c.project, c.track.id, Yt.parse({
      id: d,
      name: a.name,
      timelineStart: Xo(c.track, t),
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
function zi(h, e, s) {
  const t = h.mediaRef.metadata?.duration;
  return Zi(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, s);
}
function lu(h, e, s) {
  const t = h.settings.fps, i = Jo(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === a)) return h;
  const l = h.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return ys(i.project, i.track.id, Yt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: l?.timelineStart ?? Xo(i.track, t),
    sourceRange: Ne(re(0, t), zi(n, s, t)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: a })),
    metadata: { generationTargetClipId: l?.id }
  }));
}
function du(h, e) {
  const s = h.tracks.find((y) => y.kind === "take-candidates"), t = s?.clips.find((y) => y.takes.some((I) => I.id === e)), i = t?.takes.find((y) => y.id === e);
  if (!t || !i || !s) return h;
  const { track: n, project: a } = Jo(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || s.locked)
    throw new Qt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const l = h.settings.fps, c = n.clips.find((y) => y.id === t.metadata?.generationTargetClipId), d = zi(i, t.sourceRange.duration.value / l, l), m = Ne(
    re(0, l),
    c && wi(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), p = {
    ...c ?? t,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? Xo(n, l),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, b = t.takes.filter((y) => y.id !== e), k = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((y) => y.id === n.id ? { ...y, clips: c ? y.clips.map((I) => I.id === p.id ? p : I) : [...y.clips, p] } : y.id !== s.id ? y : { ...y, clips: y.clips.flatMap((I) => I.id !== t.id ? [I] : b.length ? [{ ...I, takes: b, mediaRef: b[0].mediaRef }] : []) })
  };
  return Fi(k, p.id, e);
}
const uu = "ovs.ae.v1";
function pu(h) {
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
function hu(h, e) {
  const s = ji.find(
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
function mu(h, e) {
  const s = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (s[n] = t.health ? t.health.status : "unchecked");
  }
  return s;
}
function gu(h) {
  const e = h.audioMixSpec ?? Ks(-14), s = h.voiceProfiles?.[0] ?? null;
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
function fu(h) {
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
function vu(h) {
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
const jt = 2500, Ii = 3e4, bu = "bot-group-member-";
function Ci(h) {
  return h.toLowerCase().startsWith(bu);
}
function Fs(h) {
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
function Ct(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function tt(h) {
  return !Ct(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function Fo(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function It(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function gs(h, e, s) {
  return !h || !e || h === e ? !0 : Ci(h) || Ci(e);
}
function st(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? Jt(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class yu {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new eu();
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
  aeHostDiagnostics = Gl;
  aeSelectedTemplateId = ji[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Qc(), s = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = s.initialStage ?? "one_click";
    const t = new qc(He(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = t.execute.bind(t), a = t.patchSnapshots.bind(t), l = t.undo.bind(t), c = t.redo.bind(t);
    t.execute = (d, m) => (i(), n(
      {
        ...d,
        apply: (p) => He(d.apply(p))
      },
      m ? He(m) : void 0
    )), t.patchSnapshots = (d) => {
      i(), a((m) => He(d(m)));
    }, t.undo = () => (i(), l()), t.redo = () => (i(), c()), this.history = t, this.exportProvider = s.exportProvider ?? Qo, this.connectorRegistry = s.connectorRegistry ?? Jd(s.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: s.aiProviders,
      aeBridge: s.aeBridge
    }), this.consistencyEngine = new yd({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Dd(() => this.emit(!0));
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
    const e = He({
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
    const s = vu(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = s, s;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return fi(this.connectorRegistry);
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
    const i = t.data, n = ru(this.liveProjectBaseline, s, i), a = ut(n).valid ? n : Vi(s, i), l = this.adoptedExternalProposalIds.get(i.id), c = l?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (p) => !l.has(p.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(s, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(s, c), m = jo(s, c);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(c, !0);
    else {
      const p = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), b = { ...c, revision: p };
      this.history.patchSnapshots((k) => k === s ? b : k), this.publishedRevision = p, this.syncChoreographerLiveState(b), this.emit();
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
    return iu(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: fi(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: mu(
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
      audioQc: gu(e),
      syncQc: fu(e),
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
    const t = _o.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === t.id);
    a < 0 && s.matchByContentSha256 && t.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const l = a < 0 ? [...n, t] : n.map(
      (d, m) => m !== a ? d : s.replaceExisting ? t : _o.parse({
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
    const t = _o.parse(e), i = Jc.parse(s), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((p) => p.id !== t.id),
      t
    ], l = [
      ...(n.consistencyLocks ?? []).filter((p) => p.id !== i.id),
      i
    ], c = ri(a, l, {
      clipId: n.selectedClipId ?? void 0
    }), d = c.valid ? ci(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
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
    const s = Id(e), i = [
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
    const t = Ks(e, s), i = this.allocateNextRevision();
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
    const t = Xc.parse(e), i = Yc.parse(s), n = this.getAuthoritativeProject(), a = t.fps, l = Math.max(1, Math.round(a)), c = n.nodeGraphs[0]?.id ?? null, d = Oo.find(
      (x) => x.id === t.recommendedLutId
    ), m = d && !n.luts.some((x) => x.id === d.id) ? [...n.luts, d] : [...n.luts], p = m.some(
      (x) => x.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, b = n.nodeGraphs.map((x) => ({
      ...x,
      nodes: x.nodes.map(
        (W) => W.kind === "lut_3d" ? { ...W, params: { ...W.params, lutId: p } } : W
      )
    })), k = $s[0], y = /* @__PURE__ */ new Map();
    for (const x of [...k.assets, ...n.assetReferences ?? []])
      y.set(x.id, x);
    const I = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && y.set(I, {
      id: I,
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
      y.has(x) || y.set(x, {
        id: x,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${x})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${x}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...y.values()], A = /* @__PURE__ */ new Map();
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
    t.dominantPaletteHex.length > 0 && A.set(`lock_${I}`, {
      id: `lock_${I}`,
      assetId: I,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const P = [...A.values()], w = li({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), j = [
      ...(n.voiceProfiles ?? []).filter((x) => x.id !== w.id),
      w
    ], H = Ks(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const u = t.shots.map((x) => {
      const W = Math.max(1, Math.round(x.durationSec * l)), _e = {
        id: `clip_rep_${x.shotIndex + 1}`,
        name: `${String(x.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${x.framing} (${x.cameraMotion})`,
        sourceRange: Ne(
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
        range: Ne(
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
              sourceRange: Ne(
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
            sourceRange: Ne(
              re(0, a),
              re(z, a)
            ),
            subtitleCues: pe
          })
        ]
      } : x;
    }), se = ri(M, P, {
      clipId: u[0]?.id
    }), Re = se.valid ? ci(se, { tier: "builtin_baseline" }) : null, ke = this.allocateNextRevision(), O = {
      ...n,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ke,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: b,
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
    const s = this.getAuthoritativeProject(), t = $s.find((O) => O.id === e.assetPackId) ?? $s[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? s.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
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
    }), b = li({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), k = [
      ...(s.voiceProfiles ?? []).filter((O) => O.id !== b.id),
      b
    ], y = Ks(i, {
      sampleRateHz: 48e3
    }), I = e.lutId ?? s.luts[0]?.id ?? null, M = I !== null ? Oo.find((O) => O.id === I) : void 0, A = M && !s.luts.some((O) => O.id === M.id) ? [...s.luts, M] : [...s.luts], P = I !== null && A.some((O) => O.id === I) ? s.nodeGraphs.map((O) => ({
      ...O,
      nodes: O.nodes.map(
        (x) => x.kind === "lut_3d" ? { ...x, params: { ...x.params, lutId: I } } : x
      )
    })) : s.nodeGraphs, w = s.settings.fps, j = Math.max(
      4,
      s.referenceBreakdown?.durationSec ?? 15
    ), H = ai(j, a, 48e3), $ = di({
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
        ...y,
        ducking: {
          ...y.ducking,
          dialogueTrackIds: [...y.ducking.dialogueTrackIds],
          bgmTrackIds: [...y.ducking.bgmTrackIds]
        }
      }
    };
    const L = B.tracks.find((O) => O.kind === "video");
    let U = 0;
    L && !L.locked && L.clips.length > 0 && (U = ui(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w))
    }).cuts.length, B = pi(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(w)),
      tier: p.tier
    }));
    const ce = B.tracks.find((O) => O.kind === "subtitle"), pe = B.tracks.find((O) => O.kind === "audio");
    if (ce && !ce.locked && ce.clips[0] && pe?.clips[0]) {
      const O = z.split(/[.!?。\n]+/).map((W) => W.trim()).filter((W) => W.length > 0), x = Cd({
        scriptLines: O.length > 0 ? O : [z],
        audioDurationSec: j,
        fps: w,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: pe.id,
        audioClipId: pe.clips[0].id
      });
      x.ok && (B = Sd(B, {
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
      voiceProfileId: b.id,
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
    let p = s, b = d, k = i, y = 0;
    if (!m || e.redetect) {
      const j = Math.max(4, s.referenceBreakdown?.durationSec ?? 15), H = ai(j, i, 48e3), $ = di({
        samples: H,
        sampleRateHz: 48e3,
        fps: t
      });
      b = $.markers.length, k = Math.round($.estimatedBpm || i), y = Number($.elapsedMs.toFixed(2)), p = {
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
    const I = p.tracks.find((j) => j.kind === "video");
    let M = 0;
    I && !I.locked && I.clips.length > 0 && (M = ui(p, {
      trackId: I.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, p = pi(p, {
      trackId: I.id,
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
      detectedBeats: b,
      estimatedBpm: k,
      snappedCuts: M,
      elapsedMs: y,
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
    const s = this.getAuthoritativeProject(), t = vs(s);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = $s[0], n = s.assetReferences && s.assetReferences.length > 0 ? s.assetReferences : [...i.assets], a = s.consistencyLocks && s.consistencyLocks.length > 0 ? s.consistencyLocks : [...i.locks], l = await this.consistencyEngine.compile({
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
    }, b = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (k) => ({
        ...k,
        revision: b,
        assetReferences: n,
        consistencyLocks: a,
        tracks: k.tracks.map((y) => ({
          ...y,
          clips: y.clips.map(
            (I) => I.id !== t.id ? I : {
              ...I,
              takes: [...I.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = b, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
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
    const s = Xd(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  registerDccBridgeConnector(e) {
    const s = Yd(
      this.connectorRegistry,
      e
    );
    return this.emit(), s;
  }
  async checkConnectorHealth(e) {
    const s = await this.connectorRegistry.healthCheckAll(e), t = s.reports[gi];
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
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((b) => b.clips.some((k) => k.id === n))?.id ?? i.tracks.find((b) => b.kind === "video")?.id, c = await new kd({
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
    for (const b of c.results) {
      const k = `take_${b.variant.id}`;
      if (m[b.variant.id] = {
        isMock: b.isMock,
        takeId: k,
        ...b.resolution ? {
          resolution: `${b.resolution.width}x${b.resolution.height}`
        } : {},
        durationSeconds: c.batch.durationSeconds,
        fallbackUsed: b.fallbackUsed
      }, b.variant.status === "succeeded" && n) {
        const y = Pd(b, c.batch, {
          takeId: k
        });
        d.push(
          Td({
            take: y,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${s.join(", ")})`,
      apply: (b) => ({
        ...b,
        revision: p,
        generationBatches: [c.batch, ...b.generationBatches],
        tracks: n && d.length > 0 ? b.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (y) => y.id !== n ? y : {
              ...y,
              takes: [...y.takes, ...d]
            }
          )
        })) : b.tracks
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
    return Md({
      template: e,
      hostDiscovery: pu(this.aeHostDiagnostics),
      preferredMode: s.preferredMode,
      allowAiVfxFallback: s.allowAiVfxFallback,
      hasNativeFallbackMapping: s.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, s, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof s == "string" ? hu(s, i) : s;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(s)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        gi,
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
    const s = this.getAuthoritativeProject(), t = Rd({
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
                aeBridgeSchemaVersion: uu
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
    const a = this.allocateNextRevision(), l = He({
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
      (s) => Ti(s, e)
    );
  }
  duplicateTimeline(e = pt(this.getAuthoritativeProject()), s) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (t) => Mi(t, e, s)
    );
  }
  switchTimeline(e) {
    const s = this.getAuthoritativeProject();
    return pt(s) === e && s.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (t) => Ri(t, e)
    );
  }
  renameTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${s}`,
      (t) => xi(t, e, s),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (s) => _i(s, e)
    );
  }
  importProjectAsTimeline(e, s) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (t) => el(t, e, s)
    );
  }
  setProjectAspectRatio(e, s) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(s) || s <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${s}`,
      (t) => He({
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
      (s) => wo(s, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (s) => wo(s, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (s) => wo(s, e, "locked")
    );
  }
  promoteTake(e, s) {
    return this.runTimelineMutation(
      `Promote take ${s} on ${e}`,
      (t) => Fi(t, e, s)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (s) => cu(s, e));
  }
  addFalTakeCandidates(e, s) {
    return this.runTimelineMutation("添加生成候选", (t) => lu(t, e, s));
  }
  adoptFalTake(e) {
    const s = this.runTimelineMutation("采用到主轨 V1", (t) => du(t, e));
    if (s) {
      const t = vs(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return s;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (s) => Zo(s, e, s.playhead)
    );
  }
  splitClipAtFrame(e, s) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(s));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => Zo(n, e, re(i, t))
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
        const i = t.settings.fps, n = t.tracks.find((y) => y.id === e);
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
          let y = 0;
          for (const I of n.clips)
            y = Math.max(
              y,
              I.timelineStart.value + I.sourceRange.duration.value
            );
          l = y;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((I) => {
          const M = I.timelineStart.value, A = M + I.sourceRange.duration.value;
          return M < l + a && A > l;
        }) && (c = {
          ...t,
          tracks: t.tracks.map(
            (I) => I.id !== e ? I : {
              ...I,
              clips: I.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > l ? {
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
        for (const y of c.tracks)
          for (const I of y.clips) d.add(I.id);
        const m = `clip_bin_${s.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, b = 2;
        for (; d.has(p); )
          p = `${m}_${b}`, b += 1;
        const k = {
          id: p,
          name: s.label,
          sourceRange: Ne(
            re(0, i),
            re(a, i)
          ),
          timelineStart: re(l, i),
          mediaRef: {
            uri: `ovs://media/${s.mediaAssetId}`,
            kind: s.kind,
            availableRange: Ne(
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
        return ys(c, e, k);
      }
    );
  }
  moveClip(e, s, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${s}@${t.value}`,
      (n) => Di(n, e, s, t, i)
    );
  }
  trimClip(e, s, t) {
    return this.runTimelineMutation(
      `Trim ${s} of ${e} by ${t.value}`,
      (i) => Gs(i, e, s, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (s) => xd(s, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (s) => _d(s, e)
    );
  }
  upsertSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${s}`,
      (i) => Ad(i, e, s, t)
    );
  }
  deleteSubtitleCue(e, s, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${s}`,
      (i) => Bd(i, e, s, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, s, t) {
    const i = tl.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), l = a?.nodes.find(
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
    const a = t ? Ei.parse(t) : void 0, l = this.allocateNextRevision();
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
    const a = Ni.parse(s), l = Li(a), c = $i.parse({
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
          clips: p.clips.map((b) => b.id !== e ? b : {
            ...b,
            metadata: {
              ...b.metadata ?? {},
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
    const n = Ai.parse(s), a = this.allocateNextRevision();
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
    const n = sl.parse(s), a = this.allocateNextRevision();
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
    const a = ol.parse(s), l = Ed(a), c = nl.parse({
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
          clips: p.clips.map((b) => b.id !== e ? b : {
            ...b,
            metadata: {
              ...b.metadata ?? {},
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
    const d = t !== null && !a.luts.some((p) => p.id === t) ? Oo.find((p) => p.id === t) : void 0;
    if (t !== null && !a.luts.some((p) => p.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${s}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: d && !p.luts.some((b) => b.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (b) => b.id !== e ? b : {
            ...b,
            nodes: b.nodes.map(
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
    return zo(this.getAuthoritativeProject(), e, {
      ...s,
      provider: this.exportProvider
    });
  }
  planExport(e, s = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = Nd(
      { ...t, revision: i },
      e,
      {
        ...s,
        id: n,
        provider: this.exportProvider
      }
    ), l = zo(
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
    const s = this.getAuthoritativeProject(), t = il(s, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const n = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), l = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = ze[l], d = {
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
      apply: (b) => {
        const k = (b.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== n.patchId
        ), y = (b.botPresence ?? []).filter(
          (M) => M.botId !== m.botId
        ), I = (b.botActions ?? []).slice(-49);
        return {
          ...b,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...k, n],
          botPresence: [...y, m],
          botActions: [...I, d],
          ...b.orcaConnection ? {
            orcaConnection: {
              ...b.orcaConnection,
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
      a = al(s, n, {
        timestamp: i
      });
    } catch (k) {
      const y = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = y, this.emit(), { ok: !1, error: y };
    }
    const l = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", c = ze[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: l,
      targetAnchor: t.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), p = a.pendingBotPatches ?? [], b = {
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
      apply: () => b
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
      (l) => rl.parse(l)
    ), i = s ? cl.parse(s) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = ll.parse({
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
    const s = dl.parse(e), t = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), l = n.tracks.find((y) => y.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: ze["director-bot"].displayNameZh,
        colorHex: ze["director-bot"].colorHex,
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
        displayNameZh: ze["visual-grade-bot"].displayNameZh,
        colorHex: ze["visual-grade-bot"].colorHex,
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
        displayNameZh: ze["audio-beat-bot"].displayNameZh,
        colorHex: ze["audio-beat-bot"].colorHex,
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
        displayNameZh: ze["edit-export-bot"].displayNameZh,
        colorHex: ze["edit-export-bot"].colorHex,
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
    ], b = this.allocateNextRevision(), k = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: b,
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
        expectedRevision: b,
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
        expectedRevision: b,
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
      apply: (y) => ({
        ...y,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: b,
        updatedAt: a,
        botPresence: m,
        botActions: [...(y.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: k
      })
    }), this.publishedRevision = b, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - s,
      patchIds: k.map((y) => y.patchId),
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
      schemaVersion: ul,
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
    for (const y of t.pendingBotPatches ?? [])
      i.set(y.patchId, y);
    for (const y of e.pendingBotPatches ?? [])
      i.set(y.patchId, y);
    const n = /* @__PURE__ */ new Map();
    for (const y of t.botPresence ?? [])
      n.set(y.botId, y);
    for (const y of e.botPresence ?? [])
      n.set(y.botId, y);
    const a = /* @__PURE__ */ new Map();
    for (const y of t.botActions ?? [])
      a.set(y.id, y);
    for (const y of e.botActions ?? [])
      a.set(y.id, y);
    const l = this.adoptedExternalProposalIds.get(t.id), c = new Map(
      (t.pendingTimelineProposals ?? []).map((y) => [y.proposalId, y])
    );
    for (const y of e.pendingTimelineProposals ?? [])
      l?.has(y.proposalId) || c.set(y.proposalId, y);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((y) => [y.decisionId, y])
    );
    for (const y of e.pendingNeedsMeCards ?? [])
      d.set(y.decisionId, y);
    const m = s.preserveLocalTracks ? t.tracks : e.tracks.map((y) => {
      const I = t.tracks.find((P) => P.id === y.id);
      if (!I) return y;
      const M = new Set(y.clips.map((P) => P.id)), A = I.clips.filter(
        (P) => !M.has(P.id)
      );
      return A.length === 0 ? y : {
        ...y,
        clips: [...y.clips, ...A]
      };
    }), p = Math.max(e.revision, this.publishedRevision) + 1, b = qt.parse({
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
    if (!this.hasMeaningfulExternalSyncDiff(t, b)) {
      s.preserveLocalTracks || (this.liveProjectBaseline = b), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(t, b) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${p}`,
      apply: () => b
    }) : this.history.patchSnapshots((y) => y === t ? b : y), this.publishedRevision = p, this.lastTimelineError = null, s.preserveLocalTracks || (this.liveProjectBaseline = b, this.projectLoadEpoch++, this.projectChatEpoch++);
    const k = jo(t, b);
    k && this.choreographer.startChoreography(k, void 0, !1), this.syncChoreographerLiveState(b), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return pl(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const s = this.getAuthoritativeProject(), t = hl(s, e);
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
    }, n = ml(t, {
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
    const t = gl.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        const b = this.getAuthoritativeProject().permissionMode;
        return b === "generate_without_asking" || b === "auto_execute";
      };
      if (!m() || (s?.syncPermissionMode && await Promise.resolve(s.syncPermissionMode(t)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const p = [...this.getCollaborationRoom().messages];
      for (const b of p) {
        if (!m()) break;
        const k = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === b.messageId
        ), y = k?.turnTrace?.actionExecution;
        if (!k || !y || (k.messageId.startsWith("msg_orca_history_") || k.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(l)?.has(k.messageId)) continue;
        if ((y.pendingMediaAuthorizations?.length ?? 0) > 0 && s?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          k.messageId,
          s,
          m
        ), !m()) break;
        const M = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === b.messageId
        ), A = M?.turnTrace?.actionExecution;
        if (M && A?.pendingActions && ot(A) && !this.isConvergedBatchSettled(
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
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((y) => y.messageId === e), p = m?.turnTrace?.actionExecution;
          if (!m || !p || !p.pendingMediaAuthorizations?.some((y) => y.requestId === d.requestId))
            continue;
          const b = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, k = (y, I = !0) => {
            const M = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p, w = I ? (P.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : P.pendingMediaAuthorizations ?? [], j = (P.pendingActions?.length ?? 0) + w.length;
            this.commitChatActions(M, A, {
              ...P,
              pendingMediaAuthorizations: w,
              proposalCount: j,
              skippedCount: P.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...P.warnings ?? [], y])],
              status: P.appliedCount > 0 ? "applied" : j > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const y = await s.prepareMedia(b, p.batchKey).catch((I) => ({
              error: I instanceof Error ? I.message : "无法核验本机素材。"
            }));
            if (!t()) break;
            if ("error" in y) {
              k(y.error, !0);
              continue;
            }
            if ("ready" in y && y.ready && s.importMedia) {
              const I = await s.importMedia(y.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!t()) break;
              if (!I.ok) {
                k(I.error, !0);
                continue;
              }
              const M = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((u) => u.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p;
              if (!P.pendingMediaAuthorizations?.some((u) => u.requestId === d.requestId))
                continue;
              const w = No(
                M,
                [{ action: { ...b, filePath: y.filePath }, media: I.media }],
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
          } catch (y) {
            t() && k(y instanceof Error ? y.message : "无法导入本机素材。", !0);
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, si(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = s, this.emit();
  }
  updateBudgetGuard(e) {
    const s = this.getAuthoritativeProject(), t = fl.parse({
      ...s.budgetGuard ?? vl,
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
    const s = this.getAuthoritativeProject(), t = bl.parse({
      ...s.modelPoolConfig ?? Ko,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? Ko;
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
      (n) => yl({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const s = this.getAuthoritativeProject(), t = Il.parse({
      ...s.autoApprovePolicy ?? Cl,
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
    const s = this.getAuthoritativeProject(), t = Sl(s, e);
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
    const s = this.getAuthoritativeProject(), t = oi(s, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (b) => ({
            ...b,
            revision: p,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(b.pendingNeedsMeCards ?? []).filter(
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
        apply: (b) => ({
          ...b,
          revision: p,
          updatedAt: i,
          pendingNeedsMeCards: (b.pendingNeedsMeCards ?? []).filter(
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
    }, c = oi(a, {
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
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await kl(i, t, {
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
        costLedger: [...p.costLedger ?? [], ...n.newLedgerEntries.map((b) => s?.get(b.stepId) ?? b)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            si(p.costLedger)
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
        fingerprintSha256: Ao({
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
        fingerprintSha256: Ao({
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
        fingerprintSha256: Ao({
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
    ), n = i && e.length === 1 ? Pl(t, i, e[0], s) : Tl(t, e, s), a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
    const s = this.getAuthoritativeProject(), t = Ml(s, e);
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
                sourcePatches: p.sourcePatches.map((b) => ({
                  ...b,
                  expectedRevision: c
                })),
                candidates: p.candidates.map((b) => ({
                  ...b,
                  patchPayload: {
                    ...b.patchPayload,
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
    const s = this.getAuthoritativeProject(), t = Rl(s, e);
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
    const s = xl.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === s.decisionId), a = n >= 0 ? i.map((m, p) => p === n ? s : m) : [...i, s], l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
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
    return s.collaborationRoom ? s.collaborationRoom : St(
      e.length > 0 ? e : Dt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, s) {
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? St(
      Dt(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom, n = { ...St(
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
    const a = Fs(s.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (s.senderType === "bot")
      return Fs(Os(s.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, s, t, i = !1) {
    if (!tt(t) || t.senderType !== "bot")
      return;
    const n = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), a = It(t), l = t.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), d = i ? Ds(
      t.senderType,
      t.senderId,
      Os(t.content).displayText || t.content
    ) : void 0, m = s.filter((p) => {
      if (p.messageId === t.messageId || c?.has(p.messageId) || p.senderType !== "bot" || p.senderId !== t.senderId || Ct(p) || tt(p) || !Fo(p)) return !1;
      const b = p.turnTrace?.turnId;
      if (!!(b && !b.startsWith("side_") && !b.startsWith("msg_orca_history_"))) {
        if (b !== l) return !1;
      } else if (!gs(a, It(p)) || i && d && Ds(
        p.senderType,
        p.senderId,
        Os(p.content).displayText || p.content
      ) !== d)
        return !1;
      return (Date.parse(p.createdAtIso) || 0) >= n - jt;
    });
    if (m.length !== 0)
      return m.find((p) => (Date.parse(p.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, s = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(s);
    const i = e.map((p) => yt.parse(p)), n = this.getCollaborationRoom(s), a = this.getAuthoritativeProject().id, l = [];
    for (const p of i) {
      if (tt(p) && p.turnTrace?.state === "working") {
        const b = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...n.messages, ...l],
          p
        );
        if (b) {
          this.markTerminalHistoryPaired(a, b.messageId), this.recordConvergedLinks(a, [{
            fromId: p.messageId,
            fromTurnId: p.turnTrace?.turnId,
            toId: b.messageId,
            toTurnId: b.turnTrace?.turnId,
            fromBatchKey: st(p),
            toBatchKey: st(b)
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
      const b = p.collaborationRoom ?? St(s, [], p.defaultResponderBotId);
      return {
        ...p,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...b, messages: [...b.messages, ...l] }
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
    const i = t?.turnTrace?.actionExecution, n = i?.status, a = ot(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !a)
      return !0;
    const l = e.collaborationRoom?.executedActionBatchKeys;
    return !!(l?.length && n !== "proposed" && !a && s.some((c) => l.includes(c)));
  }
  async mergeOrcaGroupHistory(e, s) {
    const t = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = t.tracks.flatMap(
      (S) => S.clips.map((D) => D.mediaRef.uri)
    ), a = (S) => S.messageId.startsWith("msg_orca_history_") || !!S.turnTrace?.turnId?.startsWith("msg_orca_history_"), l = (S) => {
      if (this.pairedTerminalHistoryIds.get(t.id)?.has(S.messageId))
        return !0;
      if (S.senderType !== "bot" || !S.content.trim()) return !1;
      const D = S.turnTrace?.state;
      if (!(D === void 0 || D === "done" || D === "blocked" || D === "interrupted")) return !1;
      const V = It(S), q = Date.parse(S.createdAtIso) || 0, Q = S.turnTrace?.turnId, de = !!(Q && !Q.startsWith("side_") && !Q.startsWith("msg_orca_history_"));
      return i.messages.some((X) => {
        if (X.senderType !== "bot" || X.senderId !== S.senderId || !tt(X)) return !1;
        const he = It(X), Y = X.turnTrace?.startedAtMs ?? (Date.parse(X.createdAtIso) || 0);
        if (X.turnTrace?.state === "working")
          return de ? Q === X.turnTrace?.turnId : gs(he, V) && Y <= q + jt;
        if (X.turnTrace?.state === "done") {
          const G = X.turnTrace.completedAtMs ?? (Date.parse(X.createdAtIso) || Y);
          return gs(he, V) && Y <= q + jt && q <= G + Ii;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const S of e) {
      S.turnTrace?.turnId && c.set(S.messageId, S.turnTrace.turnId);
      const D = S.senderType === "bot" ? "assistant" : S.senderType, F = D === "assistant" ? Bo(D, S.content) : null, V = !!(S.readOnlySideChat || S.turnTrace?.turnId?.startsWith("side_")), q = !a(S) || l(S), Q = !V && q && F && F.actions.length === 0 && F.warnings.length === 0 ? Eo(F.content, {
        permissionMode: t.permissionMode,
        existingUris: n
      }) : [], de = S.turnTrace?.actionExecution?.pendingActions?.length ? S.turnTrace.actionExecution.pendingActions : F?.actions.length ? F.actions : Q, X = Fs(de);
      X && d.set(S.messageId, X);
    }
    const m = e.flatMap(({ turnTrace: S, ...D }) => {
      const F = D.senderType === "bot" ? "assistant" : D.senderType, V = D.orcaChatId ?? S?.orcaChatId, q = V ? { orcaChatId: V } : {}, Q = {
        ...V ? { orcaChatId: V } : {},
        ...S?.orcaChatEnvironment ? { orcaChatEnvironment: S.orcaChatEnvironment } : {}
      };
      if (!!(D.readOnlySideChat || S?.turnId?.startsWith("side_"))) {
        const G = Bo(F, D.content)?.content?.trim();
        if (!G) return [];
        const ie = S ? {
          turnId: S.turnId,
          state: S.state,
          toolCalls: S.toolCalls,
          ...Q
        } : void 0;
        return [yt.parse({
          ...D,
          ...q,
          readOnlySideChat: !0,
          content: G,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (F === "assistant" && s?.proposeActions) {
        const Y = Bo(F, D.content), G = S?.actionExecution?.pendingActions ?? Y?.actions ?? [], ie = S?.actionExecution?.warnings ?? Y?.warnings ?? [], Me = { ...D, turnTrace: S }, qe = !a(Me) || l(Me), Qe = Y && qe && G.length === 0 && ie.length === 0 ? Eo(Y.content, {
          permissionMode: t.permissionMode,
          existingUris: n
        }) : [], nt = G.length > 0 ? G : Qe;
        if (Y && (nt.length || ie.length)) {
          const Ge = {
            batchKey: Jt(D.messageId, D.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: nt.length,
            summaryZh: nt.length ? "待确认提案" : "未应用时间轴动作",
            status: nt.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: nt
          };
          return [yt.parse({
            ...D,
            ...q,
            roomMessageId: Y.roomMessageId ?? D.roomMessageId,
            content: Y.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: S?.turnId ?? D.messageId,
              state: S?.state ?? "done",
              toolCalls: S?.toolCalls ?? [],
              ...Q,
              actionExecution: Ge
            }
          })];
        }
      }
      const X = _l(F, D.content);
      if (!X) return [];
      const he = !!(S && (V || S.state === "working"));
      return [yt.parse({
        ...D,
        ...q,
        ...X,
        ...he ? { turnTrace: { ...S, ...Q } } : {}
      })];
    });
    if (m.length === 0) return;
    const p = this.getAuthoritativeProject(), b = p.id, k = this.projectLoadEpoch, y = this.getCollaborationRoom(), I = (S) => {
      const D = this.getMessageActionPayload(b, S, d);
      return Ds(
        S.senderType,
        S.senderId,
        D ? JSON.stringify([S.content, D]) : S.content
      );
    }, M = ({ senderType: S, senderId: D, content: F }) => Ds(S, D, F), A = ({ senderType: S, senderId: D, roomMessageId: F }) => F && `${S}:${D}:${F.toLowerCase()}`, P = new Map(m.map((S) => [S.messageId, S])), w = new Map(y.messages.map((S) => [S.messageId, S])), j = y.messages.filter((S) => S.turnTrace?.state !== "working"), H = new Set(j.map(A)), $ = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), L = (S, D, F) => {
      const V = S.get(D);
      V ? V.push(F) : S.set(D, [F]);
    };
    for (const S of j) {
      const D = I(S), F = M(S);
      if (L($, D, S), L(u, F, S), !S.roomMessageId || S.readOnlySideChat) {
        const V = !!(S.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(b, S, d));
        V || L(z, D, S), (S.readOnlySideChat || !V) && L(B, F, S);
      }
    }
    const U = (S, D) => {
      if (D.senderType !== "bot" || !D.content.trim() || D.senderId !== S.senderId) return !1;
      const F = It(S), V = It(D), q = S.turnTrace?.startedAtMs ?? (Date.parse(S.createdAtIso) || 0), Q = Date.parse(D.createdAtIso) || 0, de = Ct(D), X = Fo(D);
      if (tt(S)) {
        if (!X || de && (!F || V !== F)) return !1;
        const Y = D.messageId.startsWith("vg_bot_") ? D.messageId.slice(7) : void 0, G = D.turnTrace?.turnId ?? c.get(D.messageId) ?? Y;
        return G && !G.startsWith("side_") && !G.startsWith("msg_orca_history_") ? G === S.turnTrace?.turnId : gs(F, V) && q <= Q + jt;
      }
      if (de) {
        if (!X && D.turnTrace?.state !== "working") return !1;
        const Y = !!(D.turnTrace?.turnId && D.turnTrace.turnId === S.turnTrace?.turnId);
        return (F && V ? F === V : !F && !V || Y) && q <= Q + jt;
      }
      return X ? (!!(F && V) && F === V || M(D) === M(S)) && q <= Q + jt : !1;
    }, ce = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), se = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set(), ke = [], O = [];
    for (const S of m) {
      const D = w.get(S.messageId);
      if (D && D.turnTrace?.state !== "working") {
        se.add(S.messageId);
        continue;
      }
      const F = A(S);
      if (F && H.has(F)) {
        se.add(S.messageId);
        continue;
      }
      const V = Date.parse(S.createdAtIso) || 0, q = I(S), Q = M(S), de = this.getMessageActionPayload(b, S, d), X = F ? [
        ...z.get(q) ?? [],
        ...de ? [] : B.get(Q) ?? []
      ] : [
        ...$.get(q) ?? [],
        ...S.readOnlySideChat ? u.get(Q) ?? [] : []
      ];
      if (X.length > 0) {
        const G = y.messages.find((ie) => {
          if (ie.senderType !== "bot" || ie.turnTrace?.state !== "working" || P.has(ie.messageId) || Re.has(ie.messageId) || !tt(ie) && !Ct(ie) || !U(ie, S)) return !1;
          const Me = ie.turnTrace.startedAtMs ?? (Date.parse(ie.createdAtIso) || 0);
          return V < Me ? !1 : X.every((qe) => {
            const Qe = qe.turnTrace?.completedAtMs ?? (Date.parse(qe.createdAtIso) || 0);
            return Qe < Me && V > Qe || this.isTerminalHistoryMessagePaired(b, qe.messageId);
          });
        });
        if (!G) {
          se.add(S.messageId);
          continue;
        }
        Re.add(G.messageId);
      }
      if (!Fo(S) || Ct(S)) continue;
      const he = It(S), Y = j.find((G) => {
        if (G.senderType !== "bot" || G.senderId !== S.senderId || Ct(G) || G.turnTrace?.state !== "done" || !tt(G) || G.roomMessageId && S.roomMessageId && G.roomMessageId.toLowerCase() !== S.roomMessageId.toLowerCase() || this.getMessageActionPayload(b, G, d) !== de) return !1;
        const Me = It(G), qe = G.turnTrace.startedAtMs ?? (Date.parse(G.createdAtIso) || 0), Qe = G.turnTrace.completedAtMs ?? (Date.parse(G.createdAtIso) || qe);
        return M(G) !== Q || !gs(Me, he) || qe > V + jt || V > Qe + Ii ? !1 : !y.messages.some((Ae) => {
          if (Ae.senderType !== "bot" || Ae.turnTrace?.state !== "working" || P.has(Ae.messageId) || !tt(Ae) && !Ct(Ae)) return !1;
          const Ge = Ae.turnTrace.startedAtMs ?? (Date.parse(Ae.createdAtIso) || 0);
          return Ge > Qe && V >= Ge && U(Ae, S);
        });
      });
      if (Y) {
        ve.add(S.messageId), se.add(S.messageId), this.markTerminalHistoryPaired(b, S.messageId);
        const G = st(Y), ie = st(S);
        O.push({
          fromId: S.messageId,
          fromTurnId: S.turnTrace?.turnId,
          toId: Y.messageId,
          toTurnId: Y.turnTrace?.turnId,
          fromBatchKey: ie,
          toBatchKey: G
        }), this.isConvergedBatchSettled(p, [G], Y) && ke.push(ie);
      }
    }
    const x = /* @__PURE__ */ new Set();
    for (const S of y.messages) {
      if (S.senderType !== "bot" || S.turnTrace?.state !== "working" || P.has(S.messageId)) continue;
      const D = tt(S);
      if (!Ct(S) && !D) continue;
      const F = S.turnTrace.startedAtMs ?? (Date.parse(S.createdAtIso) || 0), V = m.filter((Q) => {
        if (se.has(Q.messageId)) return !1;
        if (D) {
          const de = Q.turnTrace?.turnId ?? c.get(Q.messageId);
          if (!!!(de && !de.startsWith("side_") && !de.startsWith("msg_orca_history_")) && x.has(Q.messageId))
            return !1;
        }
        return U(S, Q);
      }), q = V.find((Q) => (Date.parse(Q.createdAtIso) || 0) >= F) ?? V[0];
      q && (ce.add(S.messageId), pe.add(q.messageId), this.markTerminalHistoryPaired(b, q.messageId), D && x.add(q.messageId), O.push({
        fromId: S.messageId,
        fromTurnId: S.turnTrace?.turnId,
        toId: q.messageId,
        toTurnId: q.turnTrace?.turnId,
        fromBatchKey: st(S),
        toBatchKey: st(q)
      }));
    }
    this.recordConvergedLinks(b, O);
    const W = ce.size > 0 ? y.messages.filter((S) => !ce.has(S.messageId)) : y.messages, xe = new Map(W.map((S) => [S.messageId, S])), _e = new Set(W.map(({ messageId: S }) => S)), Te = new Set(W.map(A)), We = new Set(W.map(I)), $e = new Set(W.map(M)), Le = new Set(
      W.flatMap((S) => {
        if (S.roomMessageId && !S.readOnlySideChat) return [];
        if (!!(S.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(b, S, d)) && !S.readOnlySideChat) return [];
        const F = [I(S)];
        return S.readOnlySideChat && F.push(M(S)), F;
      })
    ), be = /* @__PURE__ */ new Map(), ts = m.filter((S) => {
      if (ve.has(S.messageId)) return !1;
      const D = xe.get(S.messageId);
      if (D)
        return (D.turnTrace?.state !== S.turnTrace?.state || D.content !== S.content || D.orcaChatId !== S.orcaChatId) && be.set(S.messageId, S), !1;
      const F = A(S), V = I(S), q = M(S), Q = !!this.getMessageActionPayload(b, S, d), de = pe.has(S.messageId);
      return _e.has(S.messageId) || F && Te.has(F) || !de && (F ? Le.has(V) || !Q && Le.has(q) : We.has(V) || S.readOnlySideChat && $e.has(q)) ? !1 : (_e.add(S.messageId), Te.add(F), We.add(V), $e.add(q), (!F || S.readOnlySideChat) && (Le.add(V), S.readOnlySideChat && Le.add(q)), !0);
    });
    for (const S of [...ts, ...be.values()])
      this.recordMessageActionPayload(
        b,
        S.messageId,
        this.getMessageActionPayload(b, S, d)
      );
    if (ts.length || be.size > 0 || ce.size > 0 || ke.length > 0) {
      const S = this.allocateNextRevision(), D = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((F) => {
        if (F.id !== b) return F;
        const V = F.collaborationRoom ?? St(
          Dt(F.defaultResponderBotId),
          [],
          F.defaultResponderBotId
        ), q = ce.size > 0 ? V.messages.filter((he) => !ce.has(he.messageId)) : V.messages, de = [...be.size > 0 ? q.map((he) => be.get(he.messageId) ?? he) : q, ...ts].map((he) => ({
          message: he,
          timestamp: Date.parse(he.createdAtIso) || 0
        }));
        de.sort((he, Y) => he.timestamp - Y.timestamp);
        const X = ke.length > 0 ? [.../* @__PURE__ */ new Set([...V.executedActionBatchKeys ?? [], ...ke])] : V.executedActionBatchKeys;
        return {
          ...F,
          revision: S,
          updatedAt: D,
          collaborationRoom: {
            ...V,
            ...X ? { executedActionBatchKeys: X } : {},
            messages: de.map(({ message: he }) => he)
          }
        };
      }), ke.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = S, this.syncChoreographerLiveState(), this.emit();
    }
    if (!s?.prepareMedia && !s?.importMedia) return;
    const Is = () => this.isCurrentProject(b, k) && (s.isCurrent?.() ?? !0);
    for (const { messageId: S, turnTrace: D, readOnlySideChat: F } of m) {
      if (!Is()) break;
      if (F || D?.turnId?.startsWith("side_") || !ot(D?.actionExecution)) continue;
      const q = this.getCollaborationRoom().messages.find((Me) => Me.messageId === S);
      if (!q) continue;
      const Q = q.turnTrace?.actionExecution;
      if (!ot(Q) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(b, Q?.batchKey ?? "", st(q)),
        q
      )) continue;
      const de = !!Q?.pendingActions?.some(({ type: Me }) => Me === "import_local_media"), X = S.startsWith("msg_orca_history_") || !!D?.turnId?.startsWith("msg_orca_history_"), he = pe.has(S) || !!this.pairedTerminalHistoryIds.get(b)?.has(S), Y = X && !he;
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
        Is
      );
    }
  }
  async receiveChatActionReply(e, s, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && tt(e) && !i.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), l = Jt(e.turnTrace.turnId, e.messageId), c = n ? st(n) : void 0;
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
    const { displayText: m, actions: p, warnings: b } = Os(e.content), k = p.length === 0 && b.length === 0 ? Eo(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap(($) => $.clips.map((u) => u.mediaRef.uri))
    }) : p, y = Fs(k);
    if (!k.length && !b.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const I = a && c ? c : l, M = i.permissionMode === "plan_only", A = M ? k : k.filter(($) => $.type === "propose_ai_generation"), P = {
      batchKey: I,
      appliedCount: 0,
      skippedCount: b.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: b,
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
    return this.recordMessageActionPayload(i.id, H.messageId, y), a && this.recordMessageActionPayload(i.id, e.messageId, y), !M || t ? this.applyChatActions(H, P, k, s, t, M) : (this.commitChatActions(i, H, P), !0);
  }
  async adoptChatActions(e, s, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((l) => l.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && ot(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, s, t);
  }
  async applySinglePendingMedia(e, s, t, i, n, a, l) {
    const c = this.getAuthoritativeProject(), d = c.collaborationRoom?.messages.find((se) => se.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((se) => se.requestId === s);
    if (!d || !m || !p) return { succeeded: !1 };
    const { filePath: b, targetTrack: k, startFrame: y, startSec: I, title: M, replaceTrack: A, parentDir: P } = p, w = {
      type: "import_local_media",
      filePath: b,
      targetTrack: k,
      startFrame: y,
      startSec: I,
      title: M,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, j = async (se, Re) => {
      const ke = this.getAuthoritativeProject(), O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? ke.collaborationRoom?.messages.find((be) => be.messageId === e) ?? d, x = O.turnTrace?.actionExecution ?? m, W = Re ? await vi([w], n, x.batchKey) : void 0;
      if (!l()) return { succeeded: !1 };
      const xe = this.getAuthoritativeProject(), _e = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? xe.collaborationRoom?.messages.find((be) => be.messageId === e) ?? O, Te = _e.turnTrace?.actionExecution ?? x;
      if (!Te.pendingMediaAuthorizations?.some((be) => be.requestId === s))
        return { succeeded: !1 };
      const We = W ? (Te.pendingMediaAuthorizations ?? []).filter((be) => be.requestId !== s).concat(W.pending) : Te.pendingMediaAuthorizations, $e = [...Te.pendingActions ?? [], ...W?.ready ?? []], Le = $e.length + (We?.length ?? 0);
      return this.commitChatActions(xe, _e, {
        ...Te,
        pendingMediaAuthorizations: We,
        pendingActions: $e,
        proposalCount: Le,
        status: Te.appliedCount > 0 ? "applied" : Le ? "proposed" : "skipped",
        skippedCount: Te.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Te.warnings ?? [], se, ...W?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = ou(c, p);
    if (H) return await j(H);
    const $ = await a({ requestId: s }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!l()) return { succeeded: !1 };
    if (!$.ok) return await j($.error, $.refresh);
    const u = this.getAuthoritativeProject(), z = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? u.collaborationRoom?.messages.find((se) => se.messageId === e) ?? d, B = z.turnTrace?.actionExecution ?? m;
    if (!B.pendingMediaAuthorizations?.some((se) => se.requestId === s))
      return { succeeded: !1 };
    const L = No(u, [{ action: w, media: $.media }], s), U = ut(L.project);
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
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((y) => y.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((y) => y.requestId === s);
    if (!i || !a || !d || !m || !p) return;
    const b = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(b)) return;
    const k = () => this.isCurrentChatSession(l.id, c);
    try {
      const y = await this.applySinglePendingMedia(e, s, t, i, n, a, k);
      if (!y.succeeded || !t || !y.parentDir || !k()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], A = (j) => {
        const H = j.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, P = A(y.parentDir), w = M.filter((j) => j.requestId !== s && A(j.parentDir) === P).map((j) => j.requestId);
      for (const j of w) {
        if (!k()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, j, !1, i, n, a, k);
      }
    } finally {
      this.releaseBatchLocks(b);
    }
  }
  async confirmAllChatMedia(e, s, t, i, n, a) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((I) => I.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const p = (m.pendingMediaAuthorizations?.length ?? 0) > 0, b = ot(m);
    if (!p && !b || p && (!t || !n)) return;
    const k = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(k)) return;
    const y = () => this.isCurrentChatSession(l.id, c);
    try {
      const I = (m.pendingMediaAuthorizations ?? []).map((P) => P.requestId);
      for (const P of I) {
        if (!y()) break;
        const w = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(w, P, s, t, i, n, y);
      }
      if (!y()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), A = M?.turnTrace?.actionExecution;
      M && A && A.pendingActions && ot(A) && await this.applyChatActionsUnlocked(M, A, A.pendingActions, a, i, !1, y);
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
      i ? st(i) : void 0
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
      i ? st(i) : void 0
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
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: p, warnings: b } = await vi(t, n, s.batchKey);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, s).settled) return !0;
    const { edits: y, warnings: I } = a ? { edits: [], warnings: [] } : await tu(m, i);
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
    } : e, $ = No(A, y, j.batchKey), u = a ? m : m.filter((U) => U.type === "propose_ai_generation"), z = [...j.pendingMediaAuthorizations ?? [], ...p], B = u.length + z.length, L = j.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, H, {
      ...j,
      appliedCount: L,
      proposalCount: B,
      pendingActions: u,
      pendingMediaAuthorizations: z,
      skippedCount: j.skippedCount + b.length + I.length + $.skippedCount,
      warnings: [...j.warnings ?? [], ...b, ...I, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : L ? j.summaryZh : B ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : B ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, s, t, i) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const I = ut(e);
      I.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...I.issues.map(({ code: M, message: A }) => `${M}: ${A}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !ot(t) && !t.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      Jt(s.turnTrace?.turnId ?? s.messageId, s.messageId)
    ) : [t.batchKey], p = (I, M) => {
      if (I.id !== e.id) return I;
      const A = I.collaborationRoom ?? { ...a, messages: [] }, P = { ...s, turnTrace: { ...s.turnTrace, actionExecution: M } };
      return {
        ...I,
        revision: l,
        updatedAt: c,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...m])],
          messages: A.messages.some((w) => w.messageId === s.messageId) ? A.messages.map((w) => w.messageId === s.messageId ? P : w) : [...A.messages, P]
        }
      };
    }, b = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, k = p(n, b), y = qt.parse(p(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(y), this.history.patchSnapshots((I) => p(I, b)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => y }, k), this.publishedRevision = l, this.selectedClipId = y.selectedClipId ?? null, this.playhead = { ...y.playhead }, t.status === "applied") {
        const I = jo(n, y);
        I && this.choreographer.startChoreography(
          I,
          {
            botId: s.senderId,
            displayName: s.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(y), this.emit();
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
    const l = yt.parse(a), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (p) => {
      const b = p.collaborationRoom;
      return p.id !== i.id || !b?.messages.some((k) => k.messageId === e) ? p : {
        ...p,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...b, messages: b.messages.map((k) => k.messageId === e ? l : k) }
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
      const m = !!s.idleBotIds?.has(c.senderId), p = d.orcaChatId ? s.activeWorkingChatIds?.has(d.orcaChatId) : !1, b = s.activeWorkingChatIds !== void 0 && !p, k = d.startedAtMs === void 0, y = d.startedAtMs !== void 0 && i - d.startedAtMs > n;
      if (!m && !b && !k && !y)
        return c;
      a = !0;
      const I = (c.content.trim().length === 0 || c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !d.activitySteps?.length && d.toolCalls.length === 0, M = I || y ? d.startedAtMs ?? i : i, A = d.startedAtMs !== void 0 ? Math.max(d.startedAtMs, M) : M, P = {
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
      return yt.parse({
        ...c,
        content: I ? "上次会话已结束，当前无运行中任务" : c.content,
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
    const t = s.length > 0 ? s : Dt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = Vo(e.content), n = Hs(i), a = n ? St() : this.getCollaborationRoom(t), l = !n && a.roomMode === "local_builtin_studio", c = Al(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${Ho(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, b = yt.parse({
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
      const B = l ? Bl : "消息未发送，请通过 Orca 对话连接发送。", L = {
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
      return this.appendCollaborationMessages([b, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: b,
        replyMessage: L,
        routedToBotIds: b.routedToBotIds,
        summaryZh: B
      };
    }
    const k = c.routedToBotIds[0], I = t.find((B) => B.botId === k)?.displayName ?? "分镜导演", M = Date.now();
    let A, P = "", w = "ovs.timeline.inspect", j = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const B = this.runDemoCostApprovalScenario();
      w = "ovs_plan_execution", j = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}`, P = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const B = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = c.slashCommand === "/grade" ? B || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? B || "副歌重拍再卡紧一点" : B || "优化当前片段节奏与画面表现", U = this.dispatchNaturalLanguageInstruction(L);
      A = U.patch?.patchId, w = U.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", j = U.summaryZh, P = U.summaryZh;
    }
    const H = Math.max(4, Date.now() - M), $ = `msg_b_${Ho(`${p}:${k}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, z = yt.parse({
      messageId: $,
      senderType: "bot",
      senderId: k,
      senderName: I,
      content: c.isOfflineBuiltin ? `本地预览：${P}` : P,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${I}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${I}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${I}」汇总拆解任务并生成提案。`,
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
    return this.appendCollaborationMessages([b, z], t), {
      ok: !0,
      statusCode: 200,
      userMessage: b,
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
    return Kl(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Vl(e, this.getAuthoritativeProject());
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
function Si(h, e) {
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
async function ki(h, e, s, t) {
  const i = e?.turnTrace?.actionExecution;
  e && i && ot(i) && h.getSnapshot().project.permissionMode !== "plan_only" && (await t?.(), await h.adoptChatActions(
    e.messageId,
    s?.importActionLocalMedia,
    s?.prepareChatMedia
  ));
}
function Iu(h, e, s, t) {
  const i = Math.max(1, s), n = Math.max(1, Math.floor(t)), a = Math.max(0, Math.floor(h)) % n, l = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (a + l) % n;
}
const Ot = [];
function J(h) {
  const e = f.useRef(h);
  return e.current = h, f.useCallback((...s) => e.current(...s), []);
}
async function Cu(h) {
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
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((b) => d.message.includes(b)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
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
const Us = 10 * 6e4, Su = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Uo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: wl,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Pi({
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
  initialTeamWizardTab: b = "import-group",
  initialProvisioningMode: k = "safe_bridge_guided",
  initialExistingGroups: y,
  initialPluginProposalsPopoverOpen: I = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: P,
  initialVirtualGroupRelayStatus: w = null,
  initialTheme: j = "dark",
  botClockNowMs: H
} = {}) {
  const $ = f.useMemo(
    () => El(s),
    [s]
  ), u = f.useMemo(
    () => h ?? new yu(),
    [h]
  ), z = f.useRef(null), [B, L] = f.useState(
    () => u.getSnapshot()
  ), [U, ce] = f.useState(t), [pe, ve] = f.useState(j), [se, Re] = f.useState(
    a
  ), [ke, O] = f.useState(0), x = $d(z, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: se
  }), [W, xe] = f.useState(
    l
  ), [_e, Te] = f.useState(
    c
  ), [We, $e] = f.useState(!1), [Le, be] = f.useState(!1), [ts, Is] = f.useState([]), [S, D] = f.useState(!1), [F, V] = f.useState(null), [q, Q] = f.useState(!1), [de, X] = f.useState(null), [he, Y] = f.useState(!1), G = f.useRef(0), ie = f.useRef(0), [Me, qe] = f.useState(!0), [Qe, nt] = f.useState(!1), [Ae, Ge] = f.useState(
    I
  ), [Vs, Zs] = f.useState(
    m
  ), [Wi, Oe] = f.useState(null), [qi, Fe] = f.useState("info"), [Qi, ht] = f.useState(null), [Ji, ss] = f.useState(() => /* @__PURE__ */ new Set()), zs = f.useRef(/* @__PURE__ */ new Set()), [Ws, Yo] = f.useState(
    p
  ), [Xi, Yi] = f.useState(b), [mt, qs] = f.useState(k), [en, tn] = f.useState(() => y ?? []), [ea, sn] = f.useState(!1), [ta, Nt] = f.useState(!1), [Qs, sa] = f.useState(null), os = f.useRef(0), it = f.useRef(/* @__PURE__ */ new Set()), [on, Cs] = f.useState(
    () => /* @__PURE__ */ new Set()
  ), Js = e?.onProviderNeedsMeCard;
  f.useEffect(() => {
    if (!Js) return;
    const o = Js((r) => {
      u.upsertPendingNeedsMeCard(r);
    });
    return () => {
      o?.();
    };
  }, [Js, u]);
  const Xs = e?.onVaultBalanceUpdated;
  f.useEffect(() => {
    if (!Xs) return;
    const o = Xs((r) => {
      Bs((g) => {
        const v = g.find((T) => T.providerId === r.providerId);
        if (v?.lastBalance && Date.parse(v.lastBalance.checkedAtIso) > Date.parse(r.balance.checkedAtIso))
          return g;
        const C = r.record ?? (v ? { ...v, lastBalance: r.balance } : null);
        return C ? [...g.filter((T) => T.providerId !== r.providerId), C] : g;
      });
    });
    return () => {
      o?.();
    };
  }, [Xs]);
  const oa = f.useCallback(
    (o) => {
      u.upsertPendingNeedsMeCard(o);
    },
    [u]
  ), na = f.useCallback(
    (o) => {
      u.removePendingNeedsMeCard(o);
    },
    [u]
  ), Ss = (o) => {
    os.current++, sa(o);
  }, [ia, Je] = f.useState(null), [aa, at] = f.useState("info"), [ra, Ys] = f.useState(!1), [ca, eo] = f.useState(!1), [la, Xe] = f.useState(null), [nn, to] = f.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [an, rn] = f.useState(), $t = f.useRef(), [da, ua] = f.useState(
    null
  );
  f.useEffect(() => {
    let o = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !o && r && typeof r.healthy == "boolean" && ua(r);
      }).catch(() => {
      }), () => {
        o = !0;
      };
  }, [e]);
  const [pa, ha] = f.useState(null), [so, cn] = f.useState({}), [ma, ga] = f.useState([]), [Ke, fa] = f.useState("local"), [oo, no] = f.useState([]), [va, ln] = f.useState(!1), [io, ks] = f.useState([]), [ba, dn] = f.useState(!1), [rt, ao] = f.useState(null), [kt, Lt] = f.useState(null), [ns, Ft] = f.useState(null), [ya, Ut] = f.useState(!1), [Ia, Ps] = f.useState([]), [Ca, Ts] = f.useState({}), [Sa, un] = f.useState(!1), [Ms, ka] = f.useState(!1), [Pa, ro] = f.useState(!1), [Ta, pn] = f.useState("soul"), [Ma, hn] = f.useState(null), [co, Rs] = f.useState(w), Ye = f.useRef(0), mn = f.useRef(null), ye = f.useRef(/* @__PURE__ */ new Map()), xs = f.useRef(() => {
  });
  f.useEffect(() => {
    const o = mn.current;
    o !== null && (o.projectId !== B.project.id || o.epoch !== B.projectChatEpoch || o.store !== u) && (Ye.current += 1, Rs(null)), mn.current = {
      projectId: B.project.id,
      epoch: B.projectChatEpoch,
      store: u
    };
    const r = ye.current;
    return () => {
      r.clear(), ye.current = /* @__PURE__ */ new Map(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [B.project.id, B.projectChatEpoch, u]);
  const [Ra, xa] = f.useState([]), [ge, _s] = f.useState(
    () => A && A.length > 0 ? A : Dt(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [_a, gn] = f.useState(
    void 0
  ), [lo, uo] = f.useState(
    i
  ), [Ht, As] = f.useState(
    n
  ), [Aa, Ba] = f.useState(null), [Ea, fn] = f.useState("otio"), [Gt, wa] = f.useState(!1), [et, Ve] = f.useState(
    d
  ), [ja, Oa] = f.useState(50), [Pt, ct] = f.useState(null), [is, Tt] = f.useState(null), [po, De] = f.useState(!1), [ho, vn] = f.useState(!1), [Da, Bs] = f.useState([]), [bn, yn] = f.useState(!1), [ue, gt] = f.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Ce = f.useRef(ue);
  Ce.current = ue;
  const lt = `${B.project.id}\0${ue ?? ""}`, Mt = f.useRef(lt);
  Mt.current = lt;
  const [In, as] = f.useState(() => ({ scopeKey: lt, urls: {} })), mo = In.scopeKey === lt ? In.urls : {}, go = f.useRef(mo);
  go.current = mo;
  const Cn = f.useCallback((o) => {
    if (o.length === 0) return;
    const r = Mt.current;
    as((g) => {
      const v = g.scopeKey === r ? g.urls : {};
      return {
        scopeKey: r,
        urls: { ...v, ...Object.fromEntries(o) }
      };
    });
  }, []), [Sn, Ze] = f.useState(), Kt = f.useRef(!1), Es = f.useMemo(() => {
    const o = /* @__PURE__ */ new Set(), r = [
      ...B.project.tracks,
      ...(B.project.timelines ?? []).flatMap((g) => g.tracks)
    ];
    for (const g of r)
      for (const v of g.clips)
        for (const C of [v.mediaRef, ...v.takes.map((T) => T.mediaRef)])
          C.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(C.uri) && o.add(C.uri);
    return o;
  }, [B.project.tracks, B.project.timelines]), fo = f.useMemo(
    () => [...Es].sort().join("\0"),
    [Es]
  ), kn = f.useRef(Es);
  kn.current = Es, f.useEffect(() => {
    go.current = {}, as(
      (o) => o.scopeKey === lt ? o : { scopeKey: lt, urls: {} }
    );
  }, [lt]), f.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((o) => {
        if (o.projectScope && o.projectScope !== Mt.current || !kn.current.has(o.originalUri)) return;
        const r = Mt.current;
        as((g) => {
          const v = g.scopeKey === r ? g.urls : {};
          return v[o.originalUri] === o.proxyUrl ? g : {
            scopeKey: r,
            urls: { ...v, [o.originalUri]: o.proxyUrl }
          };
        });
      });
  }, [e]), f.useEffect(() => {
    if (!e || !fo) return;
    const r = fo.split("\0").filter(Boolean).filter((T) => !go.current[T]);
    if (r.length === 0) return;
    let g = !0;
    const v = lt, C = (T) => {
      !g || T.length === 0 || as((R) => {
        if (Mt.current !== v) return R;
        const N = R.scopeKey === v ? R.urls : {};
        return {
          scopeKey: v,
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
        C(R);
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
        C(N);
      });
    }
    return () => {
      g = !1;
    };
  }, [e, fo, lt]), f.useEffect(() => {
    if (Ht) return;
    let o = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      o && vn(r);
    }).catch(() => {
      o && vn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Ht]);
  const vo = f.useCallback(
    async (o) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(o), g = r.lastBalance ?? r.balance;
      Bs((v) => {
        const C = v.find((R) => R.providerId === o), T = r.record ?? (C ? { ...C, lastBalance: g } : null);
        return T ? [...v.filter((R) => R.providerId !== o), T] : v;
      });
    },
    [e]
  ), [Na, Pn] = f.useState(!1), [$a, te] = f.useState(null), [La, le] = f.useState(null), [Be, Rt] = f.useState(
    M
  ), [Tn, ft] = f.useState(!1), [Fa, Ua] = f.useState(null), [Mn, xt] = f.useState(null), [Ha, Vt] = f.useState(!1), [Ga, Ee] = f.useState(
    null
  );
  f.useEffect(() => (L(u.getSnapshot()), u.subscribe(() => {
    const o = u.getSnapshot();
    L(o);
    const r = o.project.orcaConnection?.boundProjectPath ?? null;
    r && (Ce.current = r, gt((g) => g === r ? g : r)), Mt.current = `${o.project.id}\0${r ?? Ce.current ?? ""}`;
  })), [u]), f.useEffect(() => {
    if (!e) return;
    let o = !0;
    const r = e.subscribeProjectSync((C) => {
      u.mergeExternalProjectDocument(C);
    }), g = e.subscribeProjectFileChanges?.((C) => {
      C.filePath && gt(C.filePath), C.project ? (C.liveSession ? u.applyLiveProjectDocument(C.project) : u.mergeExternalProjectDocument(C.project), xt(`已同步外部更新：${C.filePath.split(/[/\\]/).pop()}`)) : C.error && u.setOrcaConnection({
        liveSyncPhase: C.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: C.error
      }, !1);
    }), v = e.onThemeChange((C) => {
      ve(C);
    });
    return e.discoverStudioBots && !A ? (ft(!0), e.discoverStudioBots({ activeProjectPath: ue }).then((C) => {
      if (!o) return;
      $t.current = C.groupBindingSignature;
      const T = Array.isArray(C?.discoveredBots) ? C.discoveredBots : [];
      Rt(C), _s(T), gn(C?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!C?.runtimeReachable,
        connectedBotNames: T.filter(ni).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(T);
    }).catch(() => {
      o && Rt(Uo);
    }).finally(() => {
      o && ft(!1);
    })) : e.probeOrcaHost && !M && (ft(!0), e.probeOrcaHost().then((C) => {
      o && (Rt(C), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: C.runtimeReachable
      }, !1));
    }).catch(() => {
      o && Rt(Uo);
    }).finally(() => {
      o && ft(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((C) => {
      o && (Ua(C), C.boundProjectPath && (Ce.current = C.boundProjectPath, gt(C.boundProjectPath)));
    }).catch(() => {
    }), () => {
      o = !1, r(), g?.(), v();
    };
  }, [e, u, M]), f.useEffect(() => {
    if (!e) return;
    let o = !0;
    return e.listOrchestrationEnvironments && Be?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      o && Array.isArray(r) && ga(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Be?.runtimeReachable ? (ln(!0), e.listInstalledAgentEngines({ environmentId: Ke }).then((r) => {
      !o || !Array.isArray(r) || (no(r), r.length > 0 && ao(
        (g) => g && r.some((v) => v.agentId === g) ? g : r.find((v) => v.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      o && no([]);
    }).finally(() => {
      o && ln(!1);
    })) : Be?.runtimeReachable || (no([]), ks([])), () => {
      o = !1;
    };
  }, [e, Be?.runtimeReachable, Ke]), f.useEffect(() => {
    if (!e?.listAgentEngineModels || !Be?.runtimeReachable || !rt) {
      ks([]);
      return;
    }
    let o = !0;
    return dn(!0), e.listAgentEngineModels({
      environmentId: Ke,
      agentId: rt
    }).then((r) => {
      if (!o || !Array.isArray(r)) return;
      ks(r);
      const g = r.find((v) => v.modelId === kt) ?? r.find((v) => v.isDefault) ?? r[0];
      g ? (Lt(g.modelId), Ft(
        (v) => v && g.efforts.includes(v) ? v : g.defaultEffort ?? g.efforts[0] ?? null
      )) : (Lt(null), Ft(null));
    }).catch(() => {
      o && ks([]);
    }).finally(() => {
      o && dn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Be?.runtimeReachable, Ke, rt]), f.useEffect(() => {
    if (typeof window > "u") return;
    const o = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.tagName === "SELECT" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "o" ? (r.preventDefault(), Jn()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [u]), f.useEffect(() => {
    if (typeof window > "u" || x.expandedZone === "none") return;
    const o = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const N = R.tagName;
      return N === "INPUT" || N === "TEXTAREA" || N === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, v = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(o))
        return !0;
      try {
        if (R.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, C = () => {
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
      R.key === "Escape" && (R.defaultPrevented || lo || Ht || Vs || Ws || W || _e || We || Ae || Le || g(R.target) || v(R.target) || typeof document < "u" && (g(document.activeElement) || v(document.activeElement)) || C() || (R.preventDefault(), x.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", T, !1), () => window.removeEventListener("keydown", T, !1);
  }, [
    x.expandedZone,
    x.restoreExpandedZone,
    lo,
    Ht,
    Vs,
    Ws,
    W,
    _e,
    We,
    Ae,
    Le
  ]);
  const Rn = f.useRef(B.projectLoadEpoch);
  f.useEffect(() => {
    Rn.current !== B.projectLoadEpoch && (Rn.current = B.projectLoadEpoch, De(!1), Ze(void 0));
  }, [B.projectLoadEpoch]), f.useEffect(() => {
    if (!po) return;
    const o = Math.max(1, B.project.settings.fps), r = u.getSnapshot().project.playhead.value, g = () => typeof performance < "u" ? performance.now() : Date.now(), v = g();
    let C = r, T = 0, R = !1;
    const N = () => {
      if (R) return;
      const _ = Math.max(1, zd(u.getSnapshot().project, 15)), K = Iu(r, g() - v, o, _);
      K !== C && (C = K, u.scrubPlayhead(re(K, o))), T = requestAnimationFrame(N);
    };
    return T = requestAnimationFrame(N), () => {
      R = !0, cancelAnimationFrame(T);
    };
  }, [po, B.project.settings.fps, B.project.activeTimelineId, u]);
  const { project: E } = B, Zt = E.costLedger?.length ?? 0, ws = f.useRef({
    projectId: E.id,
    count: Zt
  });
  f.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let o = !0;
    return e.listVaultSecrets().then((r) => {
      o && Bs(
        (g) => r.records.map((v) => {
          const C = g.find((T) => T.providerId === v.providerId);
          return C?.lastBalance && C.maskedPreview === v.maskedPreview && (!v.lastBalance || Date.parse(C.lastBalance.checkedAtIso) > Date.parse(v.lastBalance.checkedAtIso)) ? { ...v, lastBalance: C.lastBalance } : v;
        })
      );
    }).catch(() => {
    }), () => {
      o = !1;
    };
  }, [e, Ht]), f.useEffect(() => {
    const o = ws.current;
    if (o.projectId !== E.id) {
      ws.current = { projectId: E.id, count: Zt };
      return;
    }
    if (Zt <= o.count) {
      ws.current = { projectId: E.id, count: Zt };
      return;
    }
    const r = (E.costLedger ?? []).slice(o.count);
    ws.current = { projectId: E.id, count: Zt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (g) => g.providerId === "fal" && (g.actualCostUsd ?? 0) > 0
    ) && vo("fal").catch(() => {
    });
  }, [
    E.id,
    E.costLedger,
    Zt,
    e,
    vo
  ]);
  const vt = vs(E), bo = vt?.id === Sn?.clipId ? vt?.takes.find((o) => o.id === Sn?.takeId) : void 0, Ka = vt && bo ? { ...vt, mediaRef: bo.mediaRef } : vt, xn = E.nodeGraphs.find((o) => o.id === vt?.nodeGraphId) ?? E.nodeGraphs[0] ?? null, rs = E.pendingBotPatches ?? Ot, _n = async (o) => {
    if (!(bn || !e?.importMediaFiles)) {
      yn(!0);
      try {
        const r = await e.importMediaFiles(o);
        if (!r.length || u.getSnapshot().project.id !== E.id) return;
        if (u.importMediaFiles(r)) {
          Cn(r.map((v) => [v.filePath, v.playbackUrl]));
          const g = vs(u.getSnapshot().project);
          g && u.scrubPlayhead(g.timelineStart), te(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        le(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        yn(!1);
      }
    }
  }, An = (o, r) => {
    const g = o.takeCandidates ?? [];
    u.addFalTakeCandidates(g, r), Cn(
      g.flatMap((v) => {
        const C = o.playbackUrls?.[v.id];
        return C ? [[v.mediaRef.uri, C]] : [];
      })
    );
  }, Va = async (o) => {
    if (!ho || !e?.falRunQueue || Kt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Kt.current = !0;
    try {
      const r = await e.falRunQueue(o);
      return r.ok && u.getSnapshot().project.id === o.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), An(r, o.durationSec ?? 5)), r;
    } finally {
      Kt.current = !1;
    }
  }, Za = async () => {
    if (Kt.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !ho || !r) {
      const R = await u.executeActivePlanDemo();
      R && te(`离线演示 · ${R.messageZh}`);
      return;
    }
    const g = E.modelPoolConfig ?? Ko, v = Fl(g.customFalEndpoints).filter((R) => R.modality === "video" && g.enabledModelIds.includes(R.modelId));
    Kt.current = !0;
    const C = [];
    let T = "";
    try {
      te("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async (N, _) => {
        const K = v.find((ee) => ee.modelId === N.providerId) ?? v.find((ee) => ee.category === "text-to-video");
        if (!K)
          return T = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: T } };
        const ae = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), Z = _?.params, ne = await e.falRunQueue({
          projectId: E.id,
          clipId: N.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || N.labelZh,
          endpointIds: [K.modelId],
          durationSec: ae,
          resolution: "480p",
          confirmedMaxCostUsd: N.estimatedCostUsd,
          startImageUrl: typeof Z?.startImageUrl == "string" ? Z.startImageUrl : void 0,
          videoUrl: typeof Z?.videoUrl == "string" ? Z.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ne.ok ? C.push({ result: ne, durationSec: ae }) : T = ne.messageZh, {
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
      for (const N of C) An(N.result, N.durationSec);
      te(T || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      le(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      Kt.current = !1;
    }
  }, _t = E.pendingNeedsMeCards ?? Ot, Bn = E.conflictSessions ?? Ot, En = E.conflictAuditLog ?? Ot, za = E.rolledBackAuditIds ?? Ot, Wa = f.useMemo(
    () => B.botProposals.filter((o) => o.takeId !== "take_hero_runway_02"),
    [B.botProposals]
  ), cs = f.useMemo(
    () => Ld(
      E.botPresence,
      B.ephemeralBotPresence
    ),
    [E.botPresence, B.ephemeralBotPresence]
  ), qa = E.botActions ?? Ot;
  f.useEffect(() => (u.setCursorsPaused(Gt), () => {
    u.setCursorsPaused(!0);
  }), [u, Gt]);
  const [Qa, wn] = f.useState(
    () => H ?? Date.now()
  ), yo = H ?? Qa;
  f.useEffect(() => {
    if (H !== void 0 || Gt || cs.length === 0) return;
    wn(Date.now());
    const o = setInterval(() => {
      wn(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [H, Gt, cs]);
  const Ja = cs.filter(
    (o) => Fd(o, yo)
  ).length, Io = is?.patch ?? (Pt ? rs.find((o) => o.patchId === Pt) : rs.find((o) => !!o.gradeParams)) ?? null;
  f.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const o of _t)
        o.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(o);
  }, [e, _t]);
  const Co = f.useMemo(() => {
    const o = E.collaborationRoom ?? St(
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
  ]), we = Co.defaultResponderBotId ?? E.defaultResponderBotId ?? ge.find((o) => o.isDefaultLead)?.botId ?? ge[0]?.botId ?? null, Xa = ge.find((o) => o.botId === we) ?? null, Se = f.useMemo(
    () => ge.filter(ni),
    [ge]
  ), dt = we ?? Se[0]?.botId ?? null, zt = dt ? Ca[dt] ?? null : null;
  f.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const o = e.syncGroupHistory, r = E.id;
    return rn(void 0), Si(async (g) => {
      const v = u.getSnapshot().projectLoadEpoch, C = $t.current, T = os.current, R = await o({ projectId: r }), N = () => g() && u.isCurrentProject(r, v) && T === os.current;
      if (N() && !R.stale && !R.error && C === $t.current) {
        $t.current = R.bindingSignature, rn(R.groupTitle);
        const _ = ye.current, K = /* @__PURE__ */ new Map();
        for (const [Z, ne] of _)
          u.getCollaborationRoom().messages.some((ee) => ee.messageId === Z && ee.turnTrace?.state === "working") && K.set(Z, ne);
        if (u.setActivePendingMessageIds(new Set(ye.current.keys())), await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => N() && R.bindingSignature === $t.current
        }), !N()) return;
        const ae = u.getCollaborationRoom().messages;
        for (const [Z, ne] of K)
          if (!ae.some((ee) => ee.messageId === Z && ee.turnTrace?.state === "working")) {
            const ee = u.findConvergedCollaborationMessage(Z, ne.target.turnTag) ?? ae.find((Ie) => Ie.messageId === Z);
            if (await ki(u, ee, e, Wt), !N()) return;
            _.delete(Z);
          }
        u.setActivePendingMessageIds(new Set(_.keys())), u.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(_.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, u, E.id, B.projectChatEpoch, Qs]), f.useEffect(() => {
    const o = new Set(ye.current.keys());
    u.setActivePendingMessageIds(o), u.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: o,
      staleThresholdMs: 15 * 6e4
    });
  }, [u, B.project.id, B.projectLoadEpoch]);
  const jn = Se.length > 0;
  f.useEffect(() => {
    u.setTeamLiveStatus([]);
    const o = e?.getTeamLiveStatus;
    if (!(!o || !jn))
      return Si(async (r) => {
        const g = u.getSnapshot().projectLoadEpoch, v = os.current, C = await o({ projectId: E.id });
        if (r() && !C.stale && v === os.current && u.isCurrentProject(E.id, g)) {
          u.setTeamLiveStatus(C.members);
          const T = new Set(C.members.filter((_) => _.state === "idle").map((_) => _.botId)), R = new Set(C.members.filter((_) => _.state === "working" && _.activeChatId).map((_) => _.activeChatId)), N = new Set(ye.current.keys());
          u.setActivePendingMessageIds(N), u.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: N,
            idleBotIds: T,
            activeWorkingChatIds: R
          });
        }
      }, 2e3);
  }, [e, u, E.id, B.projectChatEpoch, jn, Qs]), f.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const o = e.pollRoomReplies, r = ye.current;
    let g = !1, v = !1, C, T = 1 / 0;
    const R = () => !g && u.isCurrentChatSession(E.id, B.projectChatEpoch), N = async (ae, Z, ne = !1, ee) => {
      if (!R() || ee !== void 0 && Ye.current !== ee)
        return;
      const { turnTag: Ie, botName: fe } = ae.target, oe = Z.status === "working";
      if (Z.interimText?.trim() && (ae.interimText = Z.interimText), Z.status === "failed") {
        if (!ne && !Su.test(Z.error ?? "") && ++ae.failures < 3) return;
        ae.blocked = !0;
      } else
        ae.failures = 0, oe && (ae.expiresAt = Math.min(ae.maxWallClockAt, Date.now() + Us));
      const Ue = Z.activitySteps?.length ? Z.activitySteps : void 0, Pe = Ue?.map((je) => je.kind === "tool" && je.state === "running").lastIndexOf(!0) ?? -1, hs = Z.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Pe >= 0 ? `正在运行：${Ue?.[Pe]?.label}（第 ${Pe + 1} 步）` : `正在思考下一步…${Ue?.length ? `（已记录 ${Ue.length} 步）` : ""}`, bt = `msg_orca_${Ie}`, js = {
        recordHistory: !1,
        content: oe ? ae.interimText : Z.status === "done" ? Z.replyText || `「${fe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ae.interimText, `无法获取「${fe}」的回复：${Z.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Ue ? { activitySteps: Ue } : {},
          thinkingSummary: oe ? hs : void 0,
          agentStatusDetail: Z.agentStatusDetail ?? (oe ? "thinking" : Z.status),
          completedAtMs: oe ? void 0 : Date.now()
        },
        toolCalls: Z.toolCalls.length ? Z.toolCalls.map(({ name: je, state: Et }, wt) => ({
          callId: `${Ie}_${wt}`,
          toolName: je,
          argsPreview: "",
          outputSummary: Et,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(Et) ? "failed" : /done|success|complete|finish/i.test(Et) ? "succeeded" : oe ? "running" : "interrupted"
        })) : void 0
      };
      if (Z.status === "done") {
        const je = u.getCollaborationRoom().messages.find((Kc) => Kc.messageId === bt), Et = je ? void 0 : u.findConvergedCollaborationMessage(bt, Ie), wt = je ?? Et, Gc = Et && !Z.replyText?.trim() ? Et.content : js.content ?? wt?.content, ei = wt?.turnTrace ?? { turnId: Ie, state: "done", toolCalls: [] };
        (!wt || !!je && !je?.turnTrace || await u.receiveChatActionReply({
          ...wt,
          messageId: bt,
          content: Gc ?? wt.content,
          turnTrace: {
            ...ei,
            ...js.trace,
            turnId: Ie,
            state: "done",
            toolCalls: js.toolCalls ?? ei.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (ee === void 0 || Ye.current === ee) && r.delete(bt);
      } else if (u.getCollaborationRoom().messages.some((je) => je.messageId === bt))
        u.updateCollaborationMessageTurnState(bt, oe ? "working" : "blocked", js);
      else {
        const je = u.findConvergedCollaborationMessage(bt, Ie);
        je && je.turnTrace?.state !== "working" && r.delete(bt);
      }
    }, _ = (ae) => {
      if (!R() || v || ![...r.values()].some((ne) => !ne.blocked)) return;
      const Z = Date.now() + ae;
      Z >= T || (clearTimeout(C), T = Z, C = setTimeout(() => {
        T = 1 / 0, K();
      }, ae));
    }, K = async () => {
      if (!(v || !R())) {
        v = !0;
        try {
          const ae = [...r.values()].filter((ne) => ne.blocked ? !1 : Date.now() < ne.expiresAt ? !0 : (N(ne, { ...ne.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), Z = (ne) => r.has(`msg_orca_${ne.turnTag}`);
          for (let ne = 0; ne < ae.length && R(); ne += 5) {
            const ee = ae.slice(ne, ne + 5).filter(({ target: oe }) => Z(oe));
            if (!ee.length) continue;
            const Ie = Ye.current, fe = await o.call(e, { targets: ee.map(({ target: oe }) => oe) }).catch((oe) => ({
              ok: !1,
              error: oe instanceof Error ? oe.message : String(oe)
            }));
            if (!R() || Ye.current !== Ie) return;
            for (const oe of ee) {
              if (!Z(oe.target) || Ye.current !== Ie) continue;
              const Ue = fe.ok ? fe.replies.find((Pe) => Pe.requestId === oe.target.requestId && Pe.botId === oe.target.botId) : void 0;
              await N(
                oe,
                Ue ?? {
                  ...oe.target,
                  status: "failed",
                  toolCalls: [],
                  error: fe.ok ? "Orca 未返回对应回执。" : fe.error
                },
                !fe.ok && "stale" in fe && fe.stale,
                Ie
              );
            }
            if (fe.ok && R() && Ye.current === Ie && (fe.relayStatus && Rs(fe.relayStatus), fe.relayedTargets?.length)) {
              const oe = Date.now(), Ue = [];
              for (const Pe of fe.relayedTargets) {
                const hs = `msg_orca_${Pe.turnTag}`;
                r.has(hs) || (r.set(hs, {
                  target: Pe,
                  expiresAt: oe + Us,
                  maxWallClockAt: oe + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Ue.push({
                  messageId: hs,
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
              Ue.length > 0 && (u.appendCollaborationMessages(Ue, ge, !1), _(500));
            }
          }
        } finally {
          v = !1, _(1e3);
        }
      }
    };
    return xs.current = _, _(500), () => {
      g = !0, clearTimeout(C), xs.current = () => {
      };
    };
  }, [e, E.id, B.projectChatEpoch, u]);
  const Ya = f.useMemo(
    () => jl({
      roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Be?.runtimeReachable,
      linkedBotCount: Se.length
    }),
    [Se.length, Be?.runtimeReachable]
  );
  f.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ue,
      activeProjectRevision: E.revision,
      carrier: s === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: we,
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
    we,
    Se,
    E.permissionMode,
    _t
  ]);
  const At = () => {
    if (e?.discoverStudioBots) {
      ft(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ue
      }).then((o) => {
        $t.current = o.groupBindingSignature;
        const r = Array.isArray(o?.discoveredBots) ? o.discoveredBots : [];
        Rt(o), _s(r), gn(o?.probeDurationMs), u.syncDiscoveredStudioBots(r), Oe(
          `已完成三信号探测（${Math.round(o?.probeDurationMs ?? 0)}ms）：已绑定 ${o?.linkedCount ?? 0}，可加入 ${o?.capableUnboundCount ?? 0}，无关已折叠 ${o?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        ft(!1);
      });
      return;
    }
    To();
  }, So = (o) => {
    o.mcpInstallStatuses && ss((r) => {
      const g = new Set(r);
      for (const v of o.mcpInstallStatuses)
        v.status === "failed" ? g.add(v.botId) : g.delete(v.botId);
      return g;
    });
  }, er = async (o, r = "local") => {
    if (!zs.current.has(o)) {
      if (!e?.ensureBotVideoStudioMcp) {
        On(o, "bind", !0);
        return;
      }
      zs.current.add(o);
      try {
        const g = await e.ensureBotVideoStudioMcp({
          botId: o,
          environmentId: r
        });
        ss((v) => {
          const C = new Set(v);
          return g.ok && g.hasVideoStudioMcp ? C.delete(o) : C.add(o), C;
        }), Fe(g.ok ? "success" : "error"), Oe(g.messageZh), g.ok && At();
      } catch (g) {
        ss((v) => {
          const C = new Set(v);
          return C.add(o), C;
        }), Fe("error"), Oe(g instanceof Error ? g.message : "重装 MCP 失败");
      } finally {
        zs.current.delete(o);
      }
    }
  }, On = (o, r, g) => {
    const C = ge.find((R) => R.botId === o)?.displayName ?? o, T = r === "bind" ? g ?? !0 : !1;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: o,
        displayName: C,
        projectPath: ue,
        action: r,
        attachVideoStudioMcp: T
      }).then((R) => {
        ht(null), Fe(R.ok ? "success" : "error"), Oe(R.messageZh), r === "bind" && T && ss((N) => {
          const _ = new Set(N);
          return R.mcpAttached ? _.delete(o) : _.add(o), _;
        }), R.ok && At();
      }).catch((R) => {
        ht(null), Fe("error"), Oe(
          R instanceof Error && R.message ? R.message : "授权或绑定 Studio Bot 失败"
        ), r === "bind" && T && ss((N) => {
          const _ = new Set(N);
          return _.add(o), _;
        });
      });
      return;
    }
    _s(
      (R) => R.map((N) => {
        if (N.botId !== o) return N;
        const _ = r === "bind", K = _ && (N.signals.hasVideoStudioMcp || !!T);
        return {
          ...N,
          linkState: _ ? K ? "linked_ready" : "needs_mcp_setup" : N.signals.hasVideoStudioMcp || N.signals.installedOvsSkills.length > 0 || N.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...N.signals,
            hasVideoStudioMcp: K,
            explicitProjectBinding: _
          }
        };
      })
    ), ht(null), Fe("success"), Oe(
      r === "bind" ? `已将「${C}」加入当前工程协作绑定。` : `已将「${C}」移出当前工程协作绑定。`
    );
  }, Dn = () => {
    const o = ge.filter(
      (T) => T.origin === "orca_real_bot"
    );
    if (o.length === 0) return [];
    const r = o.filter((T) => T.linkState !== "unrelated_hidden"), g = o.filter((T) => T.linkState === "unrelated_hidden"), v = (T) => ({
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
    }), C = [];
    return r.length > 0 && C.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: mt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(v)
    }), g.length > 0 && C.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: mt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(v)
    }), C;
  }, Nn = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      sn(!0), Xe(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(mt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([o, r]) => {
        qs(o), tn(
          r.length > 0 ? r : Dn()
        );
      }).catch((o) => {
        Xe(
          o instanceof Error ? o.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        sn(!1);
      });
      return;
    }
    y || tn(Dn());
  }, ko = (o) => {
    Yi(o), Xe(null), Je(null), Yo(!0), Nn();
  }, tr = (o) => {
    if (Xe(null), e?.importOrcaGroupToProject) {
      Nt(!0), e.importOrcaGroupToProject({
        ...o,
        projectPath: ue
      }).then((_) => {
        So(_), Ss(_), to(_.groupName), at("success"), Je(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), At();
      }).catch((_) => {
        Xe(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        Nt(!1);
      });
      return;
    }
    const r = en.find((_) => _.groupId === o.groupId), g = [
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
    ], v = new Map(g.map((_) => [_.botId, _])), C = o.memberBotIds && o.memberBotIds.length > 0 ? o.memberBotIds.map((_) => v.get(_)).filter((_) => !!_) : r?.members ?? [];
    if (C.length === 0) {
      Xe("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const T = C.find((_) => _.botId === o.defaultResponderBotId) ?? C[0], R = o.groupName ?? r?.name ?? "Orca 协作群", N = C.map((_) => _.displayName);
    to(R), T && u.setDefaultResponderBotId(T.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: C.map((_) => _.botId)
    }), Ss({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: mt,
      groupName: R,
      linkedBotIds: C.map((_) => _.botId),
      defaultResponderBotId: T?.botId ?? null,
      memberStatuses: C.map((_, K) => ({
        roleKey: `group-member-${K + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === T?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...mt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: ii(
          R,
          N,
          ue
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${C.length} 位成员：${N.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    }), at("success"), Je(
      `已接入团队「${R}」（共 ${C.length} 位成员：${N.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    );
  }, $n = async (o) => {
    So(o), Ss(o), qs(o.modeUsed), to(o.groupName);
    const r = o.linkedBotIds.length, g = o.memberStatuses.length > 0 && r === o.memberStatuses.length;
    if (o.cardPoppedInOrca === !0 || g) {
      Ys(!1), at("success"), Je(
        o.messageZh ?? `团队「${o.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), o.linkedBotIds.length > 0 && At();
      return;
    }
    const v = o.botPromptText ?? o.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (v ? await Bt(v) : !1) ? (Ys(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (at("info"), Je(
      o.targetHintZh ?? o.messageZh ?? Ns
    )) : (at("warning"), Je(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (at("info"), Je(
      o.targetHintZh ?? o.messageZh ?? Ns
    ))) : (Ys(!0), at("warning"), Je(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), o.linkedBotIds.length > 0 && At();
  }, sr = (o) => {
    if (Xe(null), e?.provisionTeamFromTemplate) {
      Nt(!0), e.provisionTeamFromTemplate({
        ...o,
        projectPath: ue
      }).then((K) => $n(K)).catch((K) => {
        Xe(
          K instanceof Error ? K.message : "生成建队指令失败"
        );
      }).finally(() => {
        Nt(!1);
      });
      return;
    }
    const r = Nl(o.templateId);
    if (!r) return;
    const g = o.selectedRoleKeys && o.selectedRoleKeys.length > 0 ? r.members.filter((K) => o.selectedRoleKeys.includes(K.roleKey)) : r.members, v = o.groupName?.trim() || r.defaultGroupName, C = g.map((K, ae) => {
      const Z = o.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName;
      return {
        roleKey: K.roleKey,
        requestedName: Z,
        displayName: Z,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: o.defaultLeadRoleKey ? K.roleKey === o.defaultLeadRoleKey : ae === 0,
        hasVideoStudioMcp: !1
      };
    }), T = g.map((K, ae) => ({
      name: o.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName,
      purpose: K.purposeOneLine,
      isDefaultLead: o.defaultLeadRoleKey ? K.roleKey === o.defaultLeadRoleKey : ae === 0
    })), R = $l({
      groupName: v,
      members: T,
      ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
    }), N = T.map(
      (K) => Ll({
        name: K.name,
        purpose: K.purpose,
        ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: Ns,
      offerCommands: N,
      modeUsed: mt,
      groupName: v,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: C,
      ...mt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: ii(
          v,
          C.map((K) => K.displayName),
          ue
        )
      } : {},
      messageZh: Ns
    };
    $n(_);
  }, or = (o) => {
    if (Xe(null), e?.refreshTemplateProvisioningStatus) {
      Nt(!0), e.refreshTemplateProvisioningStatus({
        ...o,
        projectPath: ue
      }).then((r) => {
        So(r), Ss(r), qs(r.modeUsed);
        const g = r.memberStatuses.filter(
          (v) => v.state === "ready_linked"
        ).length;
        at(g > 0 ? "success" : "info"), Je(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && At();
      }).catch((r) => {
        Xe(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Nt(!1);
      });
      return;
    }
    at("info"), Je(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, nr = (o, r) => {
    const g = async (v) => {
      if (!v.ok) {
        ht(v.botPromptText || null), Fe("error"), Oe(v.messageZh);
        return;
      }
      if (v.cardPoppedInOrca === !0) {
        eo(!1), ht(null), Fe("success"), Oe(v.messageZh);
        return;
      }
      if (ht(v.botPromptText), !await Bt(v.botPromptText)) {
        eo(!0), Fe("warning"), Oe(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (eo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Fe("warning"), Oe(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${o}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Fe("info"), Oe(v.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: o, purpose: r }).then((v) => g(v)).catch((v) => {
        ht(null), Fe("error"), Oe(
          v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const v = Ol({ name: o, purpose: r }), C = Dl(o);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: v,
        targetHintZh: C,
        messageZh: C
      });
    } catch (v) {
      ht(null), Fe("error"), Oe(
        v instanceof Error ? v.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ln = (o) => {
    u.setDefaultResponderBotId(o, {
      roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Se.map((g) => g.botId)
    }), _s(
      (g) => g.map((v) => ({ ...v, isDefaultLead: v.botId === o }))
    );
    const r = ge.find((g) => g.botId === o);
    te(
      `已将「${r?.displayName ?? o}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Po = async (o) => {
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
    return ha(r), r;
  }, Fn = (o, r) => {
    if (!Ms || Vo(o) || r && r.length > 0) return !1;
    const g = [
      ...ge,
      ...Dt(we)
    ].flatMap(
      (v) => [v.botId, v.displayName, v.displayName.replace(/\s+/g, ""), v.alias, v.mentionHandle].filter((C) => !!C).map((C) => C.trim().replace(/^@/, "").toLowerCase())
    );
    return Ul(o, g).length === 0;
  }, Un = U === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", ls = async (o, r) => {
    if (Fn(r.content, r.explicitMentions)) {
      le(Un);
      return;
    }
    const g = ye.current, v = () => ye.current === g && u.isCurrentChatSession(E.id, B.projectChatEpoch);
    if (!v()) return;
    cn(({ [o]: T, ...R }) => R);
    let C;
    try {
      const T = Date.now(), R = E.tracks.flatMap((K) => K.clips), N = r.rotateOnModelChange ?? ya, _ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: s,
        requireOrca: !0,
        ...Ke && !r.environmentId ? { environmentId: Ke } : {},
        ...zt && !N && !r.preferredSessionId && dt ? {
          preferredSessionId: zt,
          preferredSessionBotId: dt
        } : {},
        ...rt && !r.agentId ? { agentId: rt } : {},
        ...kt && !r.modelId ? { modelId: kt } : {},
        ...ns && !r.effort ? { effort: ns } : {},
        ...N ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: E.name.slice(0, 256),
          width: E.settings.width,
          height: E.settings.height,
          fps: E.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((K, ae) => Math.max(
            K,
            es(ae.timelineStart) + es(ae.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Ms ? void 0 : we ?? void 0,
          liveProject: E
        }
      });
      if (!v()) return;
      if (N && _?.ok && Ut(!1), _?.dispatchedTargets?.length) {
        const K = Date.now();
        Ts((ee) => {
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
              expiresAt: K + Us,
              maxWallClockAt: K + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), ne = !0;
          else {
            const oe = u.findConvergedCollaborationMessage(Ie, ee.turnTag);
            oe && Z.push(oe);
          }
        }
        ne && (u.setActivePendingMessageIds(new Set(ye.current.keys())), xs.current(500));
        for (const ee of Z)
          if (await ki(u, ee, e, Wt), !v()) return;
      }
      _?.failedTargets?.length ? C = {
        error: _.error || _.messageZh,
        errorCode: _.errorCode,
        recoverableActions: _.recoverableActions,
        botIds: _.failedTargets.map(({ botId: K }) => K)
      } : !_?.ok || !_.messageId ? C = {
        error: _?.error ?? _?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: _?.errorCode,
        recoverableActions: _?.recoverableActions
      } : _.dispatchedTargets?.length || (C = { messageId: _.messageId });
    } catch (T) {
      C = { error: T instanceof Error ? T.message : String(T), botIds: r.explicitMentions };
    }
    if (C && v()) {
      const T = C;
      cn((R) => ({ ...R, [o]: T }));
    }
  }, ir = async () => {
    Ye.current += 1;
    const o = Ye.current;
    for (const [r] of ye.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (ye.current.clear(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Rs(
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
        ...co?.activeChainId ? { rootUserMessageId: co.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ye.current === o && u.isCurrentChatSession(E.id, B.projectChatEpoch) && Rs(r.relayStatus);
    }
    te("已停止团队协作，后续接力已取消。");
  }, Hn = f.useRef(/* @__PURE__ */ new Set()), Gn = E.name && E.name.trim() && E.name.trim() !== "未命名工程" ? E.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ds = async (o) => {
    le(null);
    const r = Vo(o.content);
    if (r === "/handoff-orca") {
      await Po();
      return;
    }
    if (Fn(o.content)) {
      le(Un);
      return;
    }
    const g = `${E.id}:${B.projectChatEpoch}`, v = E.tracks.every((N) => N.clips.length === 0), C = Co.messages.length > 0;
    let T = o.content;
    if (!Hs(r) && v && !C && !Hn.current.has(g) && (Hn.current.add(g), e?.manageAestheticSim))
      try {
        const N = await e.manageAestheticSim({
          action: "query",
          scopeTag: Gn,
          limit: 5
        });
        if (!u.isCurrentChatSession(E.id, B.projectChatEpoch))
          return;
        if (N.ok && N.rules.length > 0) {
          const _ = od(N.rules);
          _ && !T.includes("[OVS-Aesthetic-SIM]") && (T = `${_}

${T}`);
        }
      } catch {
      }
    if (!Hs(r) && Se.length > 0) {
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
      }], ge, !1), await ls(N, { ...o, content: T });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: o.content,
        attachments: o.attachments,
        sourceCarrier: s
      },
      Dt(we)
    );
    if (!R.ok) {
      le(R.messageZh);
      return;
    }
    Hs(r) && te(R.summaryZh), R.linkedPatchId && ct(R.linkedPatchId);
  }, To = () => {
    if (!e?.probeOrcaHost) {
      Rt(Uo);
      return;
    }
    ft(!0), e.probeOrcaHost().then((o) => {
      Rt(o), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: o.runtimeReachable
      });
    }).finally(() => {
      ft(!1);
    });
  }, Kn = () => {
    e?.openOrcaApp && e.openOrcaApp().then((o) => {
      o.ok && To();
    });
  }, Mo = async () => {
    const o = ue ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      u.setActivePendingMessageIds(new Set(ye.current.keys()));
      const r = u.sanitizeProjectForSave(u.getSnapshot().project), g = await e.bindAndWatchProjectFile(
        r,
        o
      );
      if (g.ok && g.filePath) {
        const v = g.filePath !== Ce.current, C = v ? ++G.current : G.current;
        return v && (X(null), Y(!1)), Ce.current = g.filePath, gt(g.filePath), u.setOrcaConnection({
          hostMode: e.hostKind,
          boundProjectPath: g.filePath,
          liveSyncPhase: "watching"
        }), xt(`已绑定 Live Sync：${g.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(g.filePath).then((T) => {
          C !== G.current || Ce.current !== g.filePath || u.setGitHubBinding(T);
        }).catch(() => {
        }), g.filePath;
      }
      return null;
    }
    return o;
  }, ar = async () => {
    Vt(!0), Ee(null);
    try {
      const o = await Mo();
      if (!o)
        return Ee(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = o.split(/[/\\]/).pop() ?? o;
      return Ee(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), o;
    } catch (o) {
      return Ee(Xt(o)), null;
    } finally {
      Vt(!1);
    }
  }, Ro = () => {
    e?.openProjectFile && e.openProjectFile().then((o) => {
      if (!o) return;
      const r = ++G.current;
      De(!1), Ze(void 0), X(null), Y(!1), Ee(null), u.applyExternalProjectDocument(o.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: o.filePath, liveSyncPhase: "watching" }), Ce.current = o.filePath, gt(o.filePath), xt(`已打开：${o.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(ye.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(o.filePath).then((g) => {
        r !== G.current || Ce.current !== o.filePath || u.setGitHubBinding(g);
      }).catch(() => {
      });
    });
  }, rr = () => {
    e?.listLocalProjects && (D(!0), e.listLocalProjects().then((o) => Is(o)).catch(() => {
    }).finally(() => D(!1)));
  }, cr = (o) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(o).then((r) => {
      if (!r) return;
      const g = ++G.current;
      De(!1), Ze(void 0), Ve(!1), X(null), Y(!1), Ee(null), u.applyExternalProjectDocument(r.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), Ce.current = r.filePath, gt(r.filePath), xt(`已打开：${r.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(ye.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((v) => {
        g !== G.current || Ce.current !== r.filePath || u.setGitHubBinding(v);
      }).catch(() => {
      });
    });
  }, Vn = () => {
    e?.newProject && e.newProject().then((o) => {
      G.current += 1, De(!1), Ze(void 0), as({ scopeKey: Mt.current, urls: {} }), Ve(!1), te(null), le(null), X(null), Y(!1), Ee(null), Ce.current = o.orcaConnection?.boundProjectPath ?? null, gt(o.orcaConnection?.boundProjectPath ?? null), xt("已新建工程"), u.applyExternalProjectDocument(o);
    }).catch((o) => {
      xt(o instanceof Error ? o.message : String(o));
    });
  }, lr = () => {
    !e?.importProjectAsTimelineDialog || Qe || (nt(!0), e.importProjectAsTimelineDialog().then((o) => {
      if (!o) return;
      De(!1), Ze(void 0), u.importProjectAsTimeline(o.project) && te(`已将「${o.project.name}」导入为新时间轴。`);
    }).catch((o) => {
      le(o instanceof Error ? o.message : "导入工程时间轴失败。");
    }).finally(() => {
      nt(!1);
    }));
  }, Zn = () => {
    const o = u.getSnapshot().project, r = Go(o), g = pt(o);
    return r.find((v) => v.id === g)?.name ?? "主时间轴";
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
          message: `自动快照：Agent 修改前（${Zn()}）`
        });
        g.binding && u.setGitHubBinding(g.binding), _e && us();
      } catch {
      }
  }, us = () => {
    const o = ++G.current, r = Ce.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, g = r && !e?.isAutomaticLiveProjectPath?.(r) ? r : null, v = () => {
      const C = Ce.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
      return o === G.current && C === g;
    };
    if (g && e?.inspectGitHubBinding && e.inspectGitHubBinding(g).then((C) => {
      v() && u.setGitHubBinding(C);
    }).catch(() => {
    }), e?.listGitHubAccountRepos) {
      const C = ++ie.current;
      Q(!0), e.listGitHubAccountRepos().then((T) => {
        C === ie.current && V(T);
      }).catch((T) => {
        if (C !== ie.current) return;
        const R = T instanceof Error ? T.message : String(T ?? ""), N = /offline|timeout|timed out|etimedout|econnrefused|network|resolve host/i.test(R);
        V({
          ok: !1,
          status: N ? "offline" : "unavailable",
          orgs: [],
          repos: [],
          messageZh: N ? "当前离线或连接 GitHub 超时，请点击重试加载仓库。" : "读取 GitHub 账号或仓库列表失败，请点击重试加载仓库。"
        });
      }).finally(() => {
        C === ie.current && Q(!1);
      });
    }
    g && e?.listGitVersionHistory ? (Y(!0), e.listGitVersionHistory({ projectFilePath: g, limit: 20 }).then((C) => {
      v() && X(C);
    }).catch(() => {
    }).finally(() => {
      o === G.current && Y(!1);
    })) : Y(!1);
  }, dr = (o) => {
    const r = Ce.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, g = r && !e?.isAutomaticLiveProjectPath?.(r) ? r : null;
    !g || !e?.rollbackGitVersion || (Vt(!0), Ee(null), e.rollbackGitVersion({ projectFilePath: g, targetSha: o }).then((v) => {
      v.ok && v.restoredProject ? (De(!1), Ze(void 0), u.applyExternalProjectDocument(v.restoredProject), v.binding && u.setGitHubBinding(v.binding), Ee(v.message), us()) : (v.binding && u.setGitHubBinding(v.binding), Ee(Xt(v.message, v.code)));
    }).catch((v) => {
      Ee(Xt(v));
    }).finally(() => {
      Vt(!1);
    }));
  }, xo = (o = !1) => {
    if (!e?.saveProjectFile) return;
    u.setActivePendingMessageIds(new Set(ye.current.keys()));
    const r = u.sanitizeProjectForSave(u.getSnapshot().project);
    e.saveProjectFile(r, ue, o).then((g) => {
      if (g.ok && g.filePath) {
        const v = Ce.current ?? ue, C = g.filePath !== v;
        C && (G.current += 1, Ce.current = g.filePath, X(null), Y(!1), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: g.filePath, liveSyncPhase: "watching" })), gt(g.filePath), xt(`已保存：${g.filePath.split(/[/\\]/).pop()}`), C && us();
      }
    });
  }, ur = (o) => {
    Pn(!0), le(null), u.runFourBotDemoPipeline({ templateId: o }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), v = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: ze["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: s,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([v], ge), te(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && ct(r.patchIds[0]);
    }).finally(() => {
      Pn(!1);
    });
  }, pr = (o, r) => {
    Vt(!0), Ee(null), Cu({
      action: o,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: ue,
      bindProject: Mo
    }).then((g) => {
      Ee(g.statusMessage), us();
    }).catch((g) => {
      Ee(Xt(g));
    }).finally(() => {
      Vt(!1);
    });
  }, zn = (o) => {
    le(null), Wt().then(() => {
      const r = u.acceptBotPatch(o);
      if (!r.ok) {
        le(r.error ?? "采纳提案失败");
        return;
      }
      Pt === o && ct(null), te("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, ps = async (o, r, g) => {
    if (!it.current.has(o.decisionId)) {
      if (le(null), o.providerBudgetRequest) {
        const v = o.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const C = e?.rejectUniversalProviderBudget;
          it.current.add(o.decisionId), Cs(new Set(it.current));
          try {
            C && await Promise.resolve(C({ decisionId: o.decisionId })).catch(
              () => {
              }
            );
          } finally {
            it.current.delete(o.decisionId), Cs(new Set(it.current)), u.removePendingNeedsMeCard(o.decisionId), te(
              U === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const C = r.payload?.maxBudgetCeilingUsd, T = typeof C == "number" && Number.isFinite(C) && C > 0 ? C : v.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              U === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          it.current.add(o.decisionId), Cs(new Set(it.current));
          try {
            const R = await e.approveUniversalProviderBudget({
              projectId: v.projectId,
              providerId: v.providerId,
              modelId: v.modelId,
              inputSha256: v.inputSha256,
              maxBudgetCeilingUsd: T,
              decisionId: o.decisionId
            });
            if (!R.ok) {
              le(R.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(o.decisionId), te(
              U === "zh-CN" ? `已授权 ${v.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${v.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const N = Se.find((K) => K.botId === we) ?? Se[0], _ = Ms && N ? `@${N.displayName} ` : "";
            ds({
              content: `${_}已批准 ${v.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            le(
              R instanceof Error ? R.message : U === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            it.current.delete(o.decisionId), Cs(new Set(it.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && o.conflictId) {
        const v = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, C = u.resolveConflict({
          conflictId: o.conflictId,
          executionMode: "manual_apply",
          expectedRevision: u.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: v
        });
        C.ok ? (Tt(null), te(
          `已采纳冲突方案（${C.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : le(C.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const v = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (v) {
          if (r.actionType === "cancel")
            u.rejectTimelineEditProposal(v), te("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            await Wt();
            const T = u.applyTimelineEditProposal(v, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: o.decisionId
            });
            T.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(T.messageZh);
          } else {
            await Wt();
            const T = u.applyTimelineEditProposal(v, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            T.ok ? te("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(T.messageZh);
          }
          return;
        }
        const C = u.getSnapshot().activeExecutionPlan;
        if (C && (!o.planId || C.planId === o.planId)) {
          const T = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = u.approveExecutionPlan({
            plan: C,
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
          Za();
          return;
        }
        if (r.payload?.redoBots) {
          u.dismissNeedsMeCard(o.decisionId), te("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(o.decisionId), te("已按你的选择处理待决策项。");
      }
    }
  }, Wn = (o, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const C = o.options.find((T) => T.actionType === "downgrade_local");
      if (C) {
        ps(o, C);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const C = o.options.find((T) => T.actionType === "cancel");
      if (C) {
        ps(o, C);
        return;
      }
    }
    const v = o.options.find((C) => C.recommended) ?? o.options[0];
    v && (ps(o, v), te(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, qn = (o) => {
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
  }, hr = async (o, r) => {
    let g = r?.overlayAssets;
    if (o === "local-render" && !g && e?.captureOverlayAssets) {
      const C = u.getSnapshot().project, T = u.exportProvider.createDefaultLocalRenderSpec(C, r?.localRender);
      g = await e.captureOverlayAssets(C, T, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(o, { ...r, overlayAssets: g });
    const v = u.getSnapshot().lastExportPreview;
    if (e && v) {
      const C = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: o === "local-render" ? `${v.fileName}.txt` : v.fileName,
        mimeType: v.mimeType,
        ...C ? { bytes: C.encode(v.content) } : {}
      });
    }
  }, Bt = async (o) => {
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
  }, mr = f.useCallback((o) => u.renameProject(o), [u]), gr = f.useCallback(() => {
    $e(!1), Ge(!1), be(!1), xe((o) => !o);
  }, []), fr = f.useCallback(() => {
    $e(!1), Ge(!1), be(!1), Te((o) => !o);
  }, []), vr = J(() => {
    xe(!1), Te(!1), $e(!1), Ge(!1), be((o) => {
      const r = !o;
      return r && rr(), r;
    });
  }), Qn = f.useCallback(() => Ve((o) => !o), []), br = f.useCallback(() => {
    $e(!1), be(!1), Ge((o) => !o);
  }, []), yr = f.useCallback(() => {
    fn("otio"), uo(!0);
  }, []), Ir = f.useCallback(
    () => ce((o) => o === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), Cr = f.useCallback(() => {
    xe(!1), Te(!1), Ge(!1), be(!1), $e((o) => !o);
  }, []), Sr = f.useCallback((o) => u.canUndoChatActions(o), [u]), kr = f.useCallback((o) => {
    u.undoChatActions(o);
  }, [u]), Pr = J((o) => {
    Wt().then(
      () => u.adoptChatActions(o, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), Tr = J((o, r, g) => {
    u.confirmChatMedia(
      o,
      r,
      g,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), Mr = J((o, r) => {
    u.confirmAllChatMedia(
      o,
      r,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), Rr = f.useCallback((o) => {
    fa(o), Lt(null), Ft(null);
  }, []), xr = J((o) => {
    ao(o), Lt(null), Ft(null), zt && Ut(!0);
  }), _r = J((o, r) => {
    Lt(o), r && Ft(r), zt && Ut(!0);
  }), Ar = J((o) => {
    Ft(o), zt && Ut(!0);
  }), Br = J(() => {
    const o = we ?? Se[0]?.botId;
    !o || !e?.listMemberSessions || (un(!0), e.listMemberSessions({ environmentId: Ke, memberId: o }).then((r) => Ps(r)).catch(() => Ps([])).finally(() => un(!1)));
  }), Er = J((o) => {
    dt && Ts((r) => ({
      ...r,
      [dt]: o
    })), Ut(!1);
  }), wr = J(() => {
    const o = dt;
    !o || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Ke,
      memberId: o,
      ...rt ? { agentId: rt } : {},
      ...kt ? { modelId: kt } : {},
      ...ns ? { effort: ns } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((r) => {
      r.ok ? (Ts((g) => ({
        ...g,
        [o]: r.session.sessionId
      })), Ps((g) => [r.session, ...g]), Ut(!1), te(`已为成员开启新对话：${r.session.title}`)) : le(r.error);
    });
  }), jr = J((o, r) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Ke,
      sessionId: o,
      title: r
    }).then((g) => {
      g.ok && Ps(
        (v) => v.map((C) => C.sessionId === o ? { ...C, title: g.title } : C)
      );
    });
  }), Or = f.useCallback((o) => ka(o), []), Dr = J((o) => {
    ds({ ...o, deliveryMode: "steer_now" });
  }), Nr = J(async (o) => {
    if (!e?.resolveRuntimeApproval) return;
    const r = await e.resolveRuntimeApproval(o);
    return te(r.messageZh), r;
  }), $r = J((o, r) => {
    const g = so[o.messageId], v = g && "error" in g ? g.botIds : void 0;
    if (r.kind === "cold_launch")
      Ts((C) => {
        const T = { ...C };
        for (const R of v ?? (dt ? [dt] : []))
          delete T[R];
        return T;
      }), ls(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: v,
        rotateOnModelChange: !0
      });
    else if (r.kind === "switch_fallback_model") {
      const C = io.find((R) => R.modelId !== kt) ?? io[0], T = oo.find((R) => R.agentId !== rt) ?? oo[0];
      C && Lt(C.modelId), T && ao(T.agentId), ls(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: v,
        agentId: r.agentId ?? T?.agentId,
        modelId: r.modelId ?? C?.modelId,
        rotateOnModelChange: !0
      });
    } else
      ls(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: v
      });
  }), Lr = J((o, r) => {
    hn(o ?? we ?? null), pn(r ?? "soul"), ro(!0);
  }), Fr = J(Ln), Ur = f.useCallback(() => Zs(!0), []), Hr = J(() => ko("import-group")), Gr = J(() => ko("create-template")), Kr = J(Po), Vr = f.useCallback(
    (o) => !!ye.current.get(o)?.blocked,
    []
  ), Zr = J((o) => {
    const r = ye.current.get(o);
    if (!r?.blocked) return;
    r.blocked = !1, r.failures = 0;
    const g = Date.now();
    r.expiresAt = g + Us, r.maxWallClockAt = Math.max(r.maxWallClockAt, g + 30 * 6e4), u.updateCollaborationMessageTurnState(o, "working", {
      recordHistory: !1,
      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), xs.current(0);
  }), zr = J((o) => {
    const r = so[o.messageId];
    r && "error" in r && ls(o.messageId, {
      content: o.content,
      attachments: o.attachments,
      explicitMentions: r.botIds
    });
  }), Wr = J(ds), qr = f.useCallback((o) => {
    const r = ye.current.delete(o);
    u.setActivePendingMessageIds(new Set(ye.current.keys())), u.updateCollaborationMessageTurnState(o, "interrupted", {
      recordHistory: !1,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), te(
      r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [u]), Qr = f.useCallback((o) => {
    xa((r) => [...r, o]), te(`已加入追问队列：${o}`);
  }, []), Jr = J(ur), Xr = J((o) => {
    ds({ content: o });
  }), Yr = J(
    async ({ videoPath: o, contactSheetPngPath: r }) => !o || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: o,
      ...r ? { outputPngPath: r } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), ec = J(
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
      }), !r.ok) || await ds({
        content: `[品味纠偏] ${o.directive}（已沉淀团队经验，请按此标准局部返修）`
      }), r;
    }
  ), tc = f.useCallback(() => {
    fn("local-render"), uo(!0);
  }, []), sc = J(zn), oc = f.useCallback((o) => {
    u.retryBotPatch(o);
  }, [u]), nc = J((o) => {
    u.rejectBotPatch(o), Pt === o && ct(null);
  }), ic = J((o) => {
    Tt(null), et && Pt === o ? Ve(!1) : (ct(o), Ve(!0));
  }), ac = f.useCallback((o, r) => {
    u.promoteTake(o, r);
  }, [u]), rc = J((o) => {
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
  }), cc = J((o, r) => {
    const g = E.budgetGuard?.cycleCostCapUsd ?? 20, v = Math.max(g, r);
    u.updateBudgetGuard({
      runCostCapUsd: o,
      projectCostCapUsd: r,
      cycleCostCapUsd: v
    }), te(
      `已更新预算护栏：单次上限 $${o.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${v.toFixed(2)}。`
    );
  }), lc = f.useCallback(() => {
    le(null);
    const o = u.runDemoCostApprovalScenario();
    te(
      `已完成增量内容指纹对比（${o.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${o.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [u]), dc = f.useCallback(() => {
    le(null);
    const o = u.runDemoMultiBotConflictScenario();
    te(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${o.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [u]), uc = f.useCallback(() => {
    le(null), u.runDemoBudgetCapCircuitBreakerScenario().then((o) => {
      o && te(o.messageZh);
    });
  }, [u]), pc = J(ps), hc = J(Wn), mc = J((o, r) => {
    et && is?.candidateId === o ? (Ve(!1), Tt(null)) : (ct(null), Tt({ candidateId: o, patch: r }), Ve(!0));
  }), gc = f.useCallback((o) => {
    u.updateAutoApprovePolicy({
      mode: o ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: o ? ["director-bot"] : []
    });
  }, [u]), fc = J(qn), vc = f.useCallback(() => As(!0), []), bc = J(() => {
    ir();
  }), yc = f.useCallback(() => {
    le(null);
    const o = u.previewShotModelRouting(!0);
    Ba(o);
    const r = o.filter(
      (v) => v.chosenChannel === "local_motion_graphic_ae"
    ).length, g = o.reduce(
      (v, C) => v + C.estimatedCostUsd,
      0
    );
    te(
      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${o.length - r} 个镜头选用已勾选的 fal 模型（预估 $${g.toFixed(2)}）。${o.some((v) => v.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [u]), Ic = J((o) => {
    _n(o);
  }), Jn = J(Ro), Cc = f.useCallback(() => {
    x.restoreExpandedZone(), Re(!0), O((o) => o + 1);
  }, [x.restoreExpandedZone]), Sc = f.useCallback(() => De((o) => !o), []), Xn = f.useCallback(() => u.undo(), [u]), Yn = f.useCallback(() => u.redo(), [u]), kc = f.useCallback(() => wa((o) => !o), []), Pc = J(() => {
    _n();
  }), Tc = f.useCallback((o) => u.selectClip(o), [u]), Mc = f.useCallback((o) => u.scrubPlayhead(o), [u]), Rc = f.useCallback((o) => u.splitClipAtPlayhead(o), [u]), xc = f.useCallback((o, r) => u.splitClipAtFrame(o, r), [u]), _c = f.useCallback(
    (o, r, g) => u.moveClip(o, r, g),
    [u]
  ), Ac = f.useCallback(
    (o, r, g) => u.trimClip(o, r, g),
    [u]
  ), Bc = f.useCallback((o) => u.rippleDeleteClip(o), [u]), Ec = f.useCallback((o) => u.closeTrackGaps(o), [u]), wc = f.useCallback(() => {
    u.snapCutsToBeats({ redetect: !0 });
  }, [u]), jc = f.useCallback((o) => u.toggleTrackSolo(o), [u]), Oc = f.useCallback((o) => u.toggleTrackMute(o), [u]), Dc = f.useCallback((o) => u.toggleTrackLock(o), [u]), Nc = f.useCallback(() => {
    u.addVideoTrack();
  }, [u]), $c = f.useCallback(() => {
    u.addAudioTrack();
  }, [u]), Lc = f.useCallback(
    (o, r) => {
      u.insertMediaClip(o, r);
    },
    [u]
  ), Fc = f.useCallback(
    (o, r, g) => {
      u.upsertSubtitleCue(o, r, g);
    },
    [u]
  ), Uc = f.useCallback(() => u.beginHumanTimelineTransaction(), [u]), Hc = f.useCallback(() => {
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
          Ud,
          {
            projectName: E.name,
            locale: U,
            carrierMode: s,
            linkedGroupLabel: nn ?? (Se.length > 0 ? `Orca 协作群 · ${Se.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Xa?.displayName ?? null,
            splitCompareOpen: et,
            pluginProposalsOpen: Ae,
            orcaConnection: E.orcaConnection,
            orcaHostProbe: Be,
            activeBotCount: Ja,
            pendingProposalCount: rs.length,
            pendingNeedsMeCount: _t.length,
            githubBinding: E.githubBinding,
            orcaPopoverOpen: W,
            githubPopoverOpen: _e,
            systemPopoverOpen: We,
            projectMenuOpen: Le,
            onRenameProject: mr,
            onToggleProjectMenu: vr,
            onToggleOrcaPopover: gr,
            onToggleGitHubPopover: fr,
            onToggleSplitCompare: Qn,
            onTogglePluginProposals: br,
            onOpenExportModal: yr,
            onToggleLocale: Ir,
            onToggleSystemPopover: Cr
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ me.jsx(
          Zl,
          {
            open: Ae,
            locale: U,
            pendingPatches: rs,
            pendingNeedsMeCards: _t,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: Bn,
            autoApprovePolicy: E.autoApprovePolicy,
            conflictAuditLog: En,
            rolledBackAuditIds: E.rolledBackAuditIds ?? [],
            activeComparePatchId: et ? Io?.patchId ?? null : null,
            activeCompareCandidateId: et ? is?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: on,
            onClose: () => Ge(!1),
            onAcceptPatch: zn,
            onRejectPatch: (o) => {
              u.rejectBotPatch(o), Pt === o && ct(null);
            },
            onToggleComparePatch: (o) => {
              Tt(null), et && Pt === o ? Ve(!1) : (ct(o), Ve(!0));
            },
            onSelectNeedsMeOption: ps,
            onFreeformNeedsMeReply: Wn,
            onToggleSplitCompareCandidate: (o, r) => {
              et && is?.candidateId === o ? (Ve(!1), Tt(null)) : (ct(null), Tt({ candidateId: o, patch: r }), Ve(!0));
            },
            onToggleAutoApprovePolicy: (o) => {
              u.updateAutoApprovePolicy({
                mode: o ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: o ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: qn
          }
        ),
        /* @__PURE__ */ me.jsx(
          zl,
          {
            open: W,
            locale: U,
            projectName: E.name,
            orcaHostProbe: Be,
            orcaConnection: E.orcaConnection,
            orcaGroupTitle: an,
            discoveredBots: ge,
            boundProjectPath: ue,
            probing: Tn,
            onClose: () => xe(!1),
            onRecheckHost: To,
            onOpenOrcaApp: Po,
            onImportTeam: () => {
              xe(!1), ko("import-group");
            },
            onBindAndWatchProject: Mo,
            onCopyText: Bt
          }
        ),
        /* @__PURE__ */ me.jsx(
          Wl,
          {
            open: Le,
            locale: U,
            boundProjectPath: ue,
            projects: ts,
            loading: S,
            statusMessage: Mn,
            onClose: () => be(!1),
            onOpenNativeDialog: e?.openProjectFile ? Ro : void 0,
            onNewProject: e?.newProject ? Vn : void 0,
            onSaveProject: e?.saveProjectFile ? () => xo() : void 0,
            onOpenKnownProject: cr
          }
        ),
        /* @__PURE__ */ me.jsx(
          ql,
          {
            open: _e,
            locale: U,
            githubBinding: E.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ue) ? null : ue,
            projectId: E.id,
            projectName: E.name,
            activeTimelineName: Zn(),
            accountContext: F,
            accountLoading: q,
            versionHistory: de,
            historyLoading: he,
            autoCheckpointEnabled: Me,
            busy: Ha,
            statusMessage: Ga,
            onClose: () => Te(!1),
            onBindProject: e?.bindAndWatchProjectFile ? ar : void 0,
            onRefreshContext: us,
            onCopyText: Bt,
            onOpenExternalUrl: (o) => {
              e?.openExternalGitHubUrl?.(o);
            },
            onToggleAutoCheckpoint: qe,
            onRollbackVersion: dr,
            onRunAction: pr
          }
        ),
        /* @__PURE__ */ me.jsx(
          Ql,
          {
            open: We,
            locale: U,
            revision: E.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: ue,
            diagnostics: Fa,
            statusNote: Mn,
            onClose: () => $e(!1),
            onOpenProjectFile: e?.openProjectFile ? Ro : void 0,
            onNewProject: e?.newProject ? Vn : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => xo() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => xo(!0) : void 0,
            onOpenModelSettings: () => As(!0)
          }
        ),
        /* @__PURE__ */ me.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ me.jsx(
                Hd,
                {
                  canUndoChatActions: Sr,
                  onUndoChatActions: kr,
                  onAdoptChatActions: Pr,
                  onConfirmChatMedia: Tr,
                  onConfirmAllChatMedia: Mr,
                  teamLiveStatus: B.teamLiveStatus,
                  locale: U,
                  demoBusy: Na,
                  demoStatusMessage: $a,
                  pendingPatches: rs,
                  takeProposals: Wa,
                  activeComparePatchId: et ? Io?.patchId ?? null : null,
                  activeCompareCandidateId: et ? is?.candidateId ?? null : null,
                  guardrailMessage: La,
                  permissionMode: E.permissionMode,
                  budgetGuard: E.budgetGuard,
                  costLedger: E.costLedger ?? Ot,
                  vaultRecords: Da,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? vo : void 0,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: _t,
                  conflictSessions: Bn,
                  autoApprovePolicy: E.autoApprovePolicy,
                  conflictAuditLog: En,
                  rolledBackAuditIds: za,
                  roomTitle: nn,
                  orcaGroupTitle: an,
                  roomMode: Se.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Be?.runtimeReachable,
                  discoveredBots: ge,
                  defaultResponderBotId: we,
                  roomMessages: Co.messages,
                  harnessManifest: Ya,
                  continueInOrcaNote: pa,
                  orcaDispatchFeedback: so,
                  projectName: E.name,
                  environments: ma,
                  activeEnvironmentId: Ke,
                  onSelectEnvironment: Rr,
                  installedEngines: oo,
                  loadingEngines: va,
                  engineModels: io,
                  loadingModels: ba,
                  selectedAgentId: rt,
                  selectedModelId: kt,
                  selectedEffort: ns,
                  onSelectEngine: xr,
                  onSelectModel: _r,
                  onSelectEffort: Ar,
                  memberSessions: Ia,
                  activeSessionId: zt,
                  loadingSessions: Sa,
                  onOpenSessionsPopover: Br,
                  onSelectSession: Er,
                  onCreateNewSession: wr,
                  onRenameSession: jr,
                  mentionOnlyMode: Ms,
                  onToggleMentionOnlyMode: Or,
                  onSteerNowMessage: Dr,
                  onResolveRuntimeApproval: Nr,
                  onRecoverFailedMessage: $r,
                  onOpenRoleSoulEditor: Lr,
                  queuedFollowUps: Ra,
                  nativeFollowUp: Se.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Fr,
                  onOpenManageBotsDrawer: Ur,
                  onOpenImportOrcaGroupWizard: Hr,
                  onOpenCreateTeamTemplateWizard: Gr,
                  onContinueInOrca: Kr,
                  canRetryOrcaReply: Vr,
                  onRetryOrcaReply: Zr,
                  onRetryOrcaDispatch: zr,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Wr,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: on,
                  onUpsertNeedsMeCard: oa,
                  onDismissNeedsMeCard: na,
                  onInterruptTurn: qr,
                  onQueueFollowUp: Qr,
                  onRunFourBotDemo: Jr,
                  onSendInstruction: Xr,
                  defaultAestheticScopeTag: Gn,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? Yr : void 0,
                  onSubmitTasteCorrection: ec,
                  onDirectExportFromAesthetic: tc,
                  onAcceptPatch: sc,
                  onRetryPatch: oc,
                  onRejectPatch: nc,
                  onToggleComparePatch: ic,
                  onPromoteTakeProposal: ac,
                  onChangePermissionMode: rc,
                  onUpdateBudgetCap: cc,
                  onTriggerDemoCostApproval: lc,
                  onTriggerDemoConflict: dc,
                  onTriggerDemoBudgetCap: uc,
                  onSelectNeedsMeOption: pc,
                  onFreeformNeedsMeReply: hc,
                  onToggleSplitCompareCandidate: mc,
                  onToggleAutoApprovePolicy: gc,
                  onRollbackConflictAudit: fc,
                  shotRoutingPreview: Aa,
                  onOpenModelSettings: vc,
                  virtualGroupRelayStatus: co,
                  onStopTeamCollaboration: bc,
                  onTriggerShotRoutingPreview: yc
                }
              ),
              $.embedBotChat && x.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                Do,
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
                Gd,
                {
                  locale: U,
                  embedBotChat: $.embedBotChat,
                  project: E,
                  activeClip: Ka,
                  auditioning: !!bo,
                  activeGraph: xn,
                  playbackUrls: mo,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ue,
                  luts: E.luts,
                  playhead: E.playhead,
                  subscribePlayhead: u.subscribePlayhead,
                  getPlayhead: u.getPlayhead,
                  isPlaying: po,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: Gt,
                  splitCompareOpen: et,
                  splitPositionPct: ja,
                  comparePatch: Io,
                  isExpanded: x.expandedZone === "preview",
                  onToggleExpand: x.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? Ic : void 0,
                  onOpenProject: e?.openProjectFile ? Jn : void 0,
                  onGenerateFirstShot: Cc,
                  onTogglePlay: Sc,
                  onUndo: Xn,
                  onRedo: Yn,
                  onToggleCursorsHidden: kc,
                  onToggleSplitCompare: Qn,
                  onChangeSplitPosition: Oa
                }
              ),
              se && x.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                Do,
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
                Jl,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    Kd,
                    {
                      project: E,
                      clip: vt,
                      focusPrompt: ke,
                      queueAvailable: !!e?.falRunQueue,
                      ready: ho,
                      quote: e?.falQuote,
                      run: Va,
                      adopt: (o) => {
                        const r = u.adoptFalTake(o);
                        return r && De(!1), r;
                      },
                      audition: (o, r) => {
                        De(!1), Ze({ clipId: o, takeId: r }), u.selectClip(o);
                        const g = vs(u.getSnapshot().project);
                        g && u.scrubPlayhead(g.timelineStart);
                      },
                      openSettings: () => As(!0)
                    }
                  ),
                  locale: U,
                  connectedMemberCount: Se.filter((o) => !o.paused).length,
                  open: se,
                  project: E,
                  activeClip: vt,
                  activeGraph: xn,
                  luts: E.luts,
                  onToggleOpen: () => Re((o) => !o),
                  onUpdateColorGrade: (o, r, g) => u.updateColorGrade(o, r, g),
                  onUpdateLut3d: (o, r, g, v) => u.updateLut3d(o, r, g, v),
                  onUpdateAudioMix: (o, r, g) => {
                    const v = E.tracks.filter((C) => C.kind === "audio").map((C) => C.id);
                    u.updateAudioMixSpec(o, {
                      ducking: {
                        enabled: r,
                        attenuationDb: g,
                        bgmTrackIds: v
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
                  manimProbe: da,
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
          Do,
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
          Vd,
          {
            onImportMedia: e?.importMediaFiles ? Pc : void 0,
            importingMedia: bn,
            locale: U,
            project: E,
            tracks: E.tracks,
            playhead: E.playhead,
            subscribePlayhead: u.subscribePlayhead,
            getPlayhead: u.getPlayhead,
            selectedClipId: E.selectedClipId ?? null,
            botPresence: cs,
            botActions: qa,
            choreoEnteringTargets: B.choreoEnteringTargets,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: yo,
            trackDensity: x.trackDensity,
            onChangeTrackDensity: x.setTrackDensity,
            isExpanded: x.expandedZone === "timeline",
            onToggleExpand: x.toggleExpandTimeline,
            onSelectClip: Tc,
            onScrubPlayhead: Mc,
            onSplitAtPlayhead: Rc,
            onSplitClipAtFrame: xc,
            onMoveClip: _c,
            onTrimClip: Ac,
            onRippleDeleteClip: Bc,
            onCloseTrackGaps: Ec,
            onSnapCutsToBeats: wc,
            onToggleTrackSolo: jc,
            onToggleTrackMute: Oc,
            onToggleTrackLock: Dc,
            onAddVideoTrack: Nc,
            onAddAudioTrack: $c,
            onInsertMediaClip: Lc,
            onUpsertSubtitleCue: Fc,
            onUndo: Xn,
            onRedo: Yn,
            onBeginTimelineTransaction: Uc,
            onEndTimelineTransaction: Hc,
            onSwitchTimeline: (o) => {
              De(!1), Ze(void 0), u.switchTimeline(o);
            },
            onCreateTimeline: () => {
              De(!1), Ze(void 0);
              const o = Go(u.getSnapshot().project).length;
              u.createTimeline({ name: `时间轴 ${o + 1}` });
            },
            onDuplicateTimeline: (o) => {
              De(!1), Ze(void 0), u.duplicateTimeline(o);
            },
            onRenameTimeline: (o, r) => u.renameTimeline(o, r),
            onDeleteTimeline: (o) => {
              De(!1), Ze(void 0), u.deleteTimeline(o);
            },
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? lr : void 0,
            importingTimelineProject: Qe
          }
        ),
        /* @__PURE__ */ me.jsx(
          Zd,
          {
            presence: cs,
            containerRef: z,
            hidden: Gt,
            nowMs: yo
          }
        ),
        /* @__PURE__ */ me.jsx(
          Xl,
          {
            hostAdapter: e,
            project: E,
            open: lo,
            initialFormat: Ea,
            manifests: E.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => uo(!1),
            onPlanExport: hr
          }
        ),
        /* @__PURE__ */ me.jsx(
          Yl,
          {
            open: Ht,
            locale: U,
            modelPoolConfig: E.modelPoolConfig,
            budgetGuard: E.budgetGuard,
            costLedger: E.costLedger,
            cycleSpentUsd: E.cycleSpentUsd,
            onClose: () => As(!1),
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
            onCopyText: Bt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: Bs,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Kn : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          ed,
          {
            open: Vs,
            locale: U,
            discoveredBots: ge,
            defaultResponderBotId: we,
            probeDurationMs: _a,
            refreshing: Tn,
            statusMessage: Wi,
            statusTone: qi,
            handoffPromptText: Qi,
            autoExpandPrompt: ca,
            hostOffline: Be !== null && (Be.status === "installed_not_running" || Be.status === "not_installed"),
            mcpInstallFailedBotIds: Ji,
            onClose: () => Zs(!1),
            onRefresh: At,
            onAuthorizeBot: On,
            onEnsureBotVideoStudioMcp: er,
            onSetDefaultLead: Ln,
            onProposeNewBot: nr,
            onCopyPrompt: Bt,
            onOpenRoleSoulEditor: (o, r) => {
              Zs(!1), hn(o ?? we ?? null), pn(r ?? "soul"), ro(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          td,
          {
            open: Pa,
            locale: U,
            initialTab: Ta,
            bots: ge.filter((o) => o.origin === "orca_real_bot"),
            activeBotId: Ma ?? we,
            environmentId: Ke,
            onClose: () => ro(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          sd,
          {
            open: Ws,
            initialTab: Xi,
            locale: U,
            provisioningMode: mt,
            existingGroups: en,
            discoveredBots: ge,
            loadingGroups: ea,
            busy: ta,
            provisioningResult: Qs,
            statusMessage: ia,
            statusTone: aa,
            errorMessage: la,
            autoExpandPrompt: ra,
            onClose: () => Yo(!1),
            onRefreshGroups: Nn,
            onImportGroup: tr,
            onProvisionTemplate: sr,
            onRefreshTemplateStatus: or,
            onCopyGuidedSetup: Bt,
            onOpenOrcaApp: Kn
          }
        )
      ]
    }
  );
}
const _u = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "13a4ec20665d9cb2633d5841544c208776f1384e",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Hl
});
function Au(h, e) {
  const s = Vc.createRoot(h);
  return s.render(ti.createElement(Pi, e)), {
    rerender(t) {
      s.render(ti.createElement(Pi, t));
    },
    unmount() {
      s.unmount();
    }
  };
}
export {
  wu as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  ju as ActiveStudioSessionPointerSchema,
  Up as AestheticScoreBadge,
  Bp as AestheticTasteFeedbackPopover,
  Ou as BANNED_TEAM_JARGON_TOKENS,
  ze as BOT_ROLE_DEFAULTS,
  Du as BUILTIN_DIRECTOR_SKILL_IDS,
  Nu as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  cl as BotActionEventSchema,
  $u as BotDrivenParameterPatchSchema,
  rl as BotPresenceStateSchema,
  Lu as BuiltinDirectorSkillIdSchema,
  Fu as CLIP_TRANSITION_PRESET_IDS,
  wp as COMMERCIAL_MOTION_TEMPLATES,
  jp as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Uu as ClipTransitionPresetIdSchema,
  Ei as ClipTransitionSchema,
  Hu as CollaborationRoomStateSchema,
  $i as CommercialMotionBaseParamsSchema,
  Ni as CommercialMotionTemplateIdSchema,
  Gu as DEFAULT_FAL_MODEL_CATALOG,
  Ko as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Ku as DEFAULT_POSTPROCESSING_STACK,
  Vu as DIRECTOR_SKILLS_CATALOG,
  Zu as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  zu as DirectorSkillCatalogEntrySchema,
  Wu as DirectorSkillUpstreamSourceSchema,
  dl as GitHubBindingStateSchema,
  qu as GitHubBotActionRequestSchema,
  Qu as MATH_EXPLAINER_TEMPLATES,
  Ju as MATH_EXPLAINER_TEMPLATE_IDS,
  Xu as MIT_GL_TRANSITION_MANIFEST,
  Op as MOTION_3D_PRESETS,
  Yu as MOTION_3D_PRESET_IDS,
  sl as MathExplainerSceneSchema,
  zc as Motion3DPresetIdSchema,
  Ai as Motion3DSceneSchema,
  Zd as MultiBotCursorLayer,
  xl as NeedsMeDecisionCardSchema,
  wl as ORCA_PLUGIN_INSTALL_COMMAND,
  Hl as OVS_CORE_SCHEMA_VERSION,
  ep as OrcaBotServerInfoSchema,
  tp as OrcaHostProbeResultSchema,
  sp as OrcaHostProbeResultV2Schema,
  op as PRESET_VIDEO_TEAM_TEMPLATES,
  Dp as PROGRAMMATIC_MOTION_TEMPLATES,
  np as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  ip as PluginSidebarCockpitStateSchema,
  ap as PostprocessingStackSchema,
  nl as ProgrammaticMotionParamsSchema,
  rp as ProgrammaticMotionSceneSchema,
  ol as ProgrammaticMotionTemplateIdSchema,
  qt as ProjectDocumentSchema,
  cp as ProposeNewStudioBotResultSchema,
  lp as StudioBotCapabilityRecordSchema,
  dp as StudioCarrierModeSchema,
  up as StudioHostCapabilitiesSchema,
  Ns as TEAM_CREATION_HANDOFF_HINT_ZH,
  pp as TeamProvisioningError,
  hp as TeamProvisioningResultSchema,
  mp as TimelineSequenceSchema,
  _u as VENDOR_PROVENANCE,
  Hp as VisualTreatmentCard,
  Pi as WorkbenchApp,
  yu as WorkbenchStore,
  al as applyConfirmedBotPatchToProject,
  ml as applyTimelineEditProposalInProject,
  gp as assertSafeCliBotRef,
  ii as buildGuidedGroupSetupPayload,
  fp as buildMultiBotCollabPrompt,
  Ll as buildSanitizedOfferCommand,
  Ol as buildSingleBotCreationPromptZh,
  Dl as buildSingleBotCreationTargetHintZh,
  $l as buildTeamCreationBotPromptZh,
  vp as classifyStudioBotLinkState,
  Dt as createBuiltinLocalPerspectiveBots,
  St as createDefaultCollaborationRoomState,
  jl as createDefaultHarnessManifest,
  bp as createDefaultPostprocessingStack,
  yp as createInitialProject,
  re as createRationalTime,
  El as createStudioHostCapabilities,
  Ne as createTimeRange,
  Ti as createTimelineInProject,
  _i as deleteTimelineInProject,
  Mi as duplicateTimelineInProject,
  il as fromBridgeV1ApplyBotPatch,
  Ip as fromBridgeV1GitHubSyncAction,
  pt as getActiveTimelineId,
  Cp as getDirectorSkillById,
  Sp as getDirectorSkillsForRole,
  kp as getMitTransitionManifestEntry,
  bd as getMotion3DPreset,
  Ed as getProgrammaticMotionTemplate,
  Go as getProjectTimelines,
  el as importTimelinesIntoProject,
  pl as inspectTimelineForProject,
  Fd as isBotPresenceActive,
  Pp as isBuiltinDirectorSkillId,
  Np as listCommercialMotionTemplates,
  Tp as listMitTransitionPresets,
  $p as listMotion3DPresets,
  Lp as listProgrammaticMotionTemplates,
  Mp as matchExplicitDirectorSkillIdInText,
  Au as mountWorkbenchUi,
  hl as proposeTimelineEditInProject,
  xi as renameTimelineInProject,
  Gp as resolveActiveClipTransitionAtPlayhead,
  Kp as resolveClipCommercialMotion,
  Al as routeRoomMessage,
  Rp as sanitizeSafeCliBotRef,
  xp as searchOfflineFalModels,
  yl as selectModelForShot,
  Ri as switchTimelineInProject,
  He as syncActiveTimelineSnapshot,
  _p as toBridgeV1Snapshot,
  ut as validateProjectInvariants
};
