/* Bundled offline from IcestoneTech/video-studio-core@548996b98ce161111f5ed04b6dbaac35f41ce4ad (@ovs/workbench-ui) */
import { r as b, j as me, c as jc, R as Wn } from "./react-vendor.js";
import { aG as jo, D as Ko, syncActiveTimelineSnapshot as $e, createTimelineInProject as bi, getProjectTimelines as $o, duplicateTimelineInProject as yi, switchTimelineInProject as Vo, renameTimelineInProject as Ii, getActiveTimelineId as Dt, deleteTimelineInProject as Ci, createTimeRange as we, ClipSchema as Yt, S as $c, B as es, aH as Lc, M as Si, createRationalTime as ae, aI as ki, aJ as Pi, v as dt, aK as It, o as Ti, t as Fc, aL as Uc, createBlankStudioProject as Hc, ProjectDocumentSchema as qt, AssetReferenceSchema as Po, l as Gc, aM as Kc, aN as Vc, importTimelinesIntoProject as Zc, aO as zc, MathExplainerSceneSchema as Wc, e as qc, d as Qc, aP as Jc, _ as Ge, af as Xc, aQ as Yc, aR as el, aS as tl, aT as sl, a as ol, aU as nl, aV as il, aW as al, aX as rl, a7 as qn, aE as cl, ab as ll, aY as dl, ah as Lo, aZ as ul, a_ as pl, a4 as hl, a$ as ml, b0 as Qn, b1 as gl, b2 as To, b3 as fl, b4 as vl, b5 as bl, b6 as yl, b7 as Il, a9 as wt, parseOvsActionsFromReply as Ds, orcaHistoryFingerprint as Os, b8 as vt, b9 as Mo, extractFallbackLocalMediaActionsFromReply as Ro, ba as Cl, bb as Fo, routeRoomMessage as Sl, ac as kl, bc as Us, bd as Pl, a8 as Jn, ar as Tl, aa as Ml, be as Rl, bf as xl, bg as _l, bh as Al, bi as Bl, bj as Xn, ai as El, bk as Ns, extractRawMentionHandles as wl, O as Dl } from "./core-schema.js";
import { bl as Tu, bm as Mu, bn as Ru, BUILTIN_DIRECTOR_SKILL_IDS as xu, bo as _u, bp as Au, BuiltinDirectorSkillIdSchema as Bu, X as Eu, bq as wu, br as Du, ax as Ou, bs as Nu, DIRECTOR_SKILLS_CATALOG as ju, DIRECTOR_SKILLS_UPSTREAM_SOURCE as $u, DirectorSkillCatalogEntrySchema as Lu, DirectorSkillUpstreamSourceSchema as Fu, bt as Uu, MATH_EXPLAINER_TEMPLATES as Hu, MATH_EXPLAINER_TEMPLATE_IDS as Gu, x as Ku, bu as Vu, bv as Zu, bw as zu, bx as Wu, aF as qu, by as Qu, bz as Ju, c as Xu, bA as Yu, bB as ep, bC as tp, bD as sp, bE as op, bF as np, bG as ip, TimelineSequenceSchema as ap, bH as rp, as as cp, bI as lp, bJ as dp, createInitialProject as up, bK as pp, getDirectorSkillById as hp, getDirectorSkillsForRole as mp, E as gp, isBuiltinDirectorSkillId as fp, bL as vp, matchExplicitDirectorSkillIdInText as bp, bM as yp, aw as Ip, am as Cp } from "./core-schema.js";
import { I as Ol, W as Mi, D as js, d as Yn, e as Nl, f as jl, P as $l, O as Ll, g as Fl, G as Ul, S as Hl, h as Gl, E as Kl, i as Vl, j as Zl, T as zl, k as Wl, l as Xt, m as ql } from "./workbench-modals.js";
import { A as kp } from "./workbench-modals.js";
import { D as Ql, q as Jl, s as Xl, v as Yl, t as ed, u as td, w as sd, x as od, y as nd, A as id, B as ad, z as rd, E as cd, F as ld, G as Ri, H as vs, I as Uo, J as xi, K as Hs, j as dd, k as _i, m as Ai, l as Bi, T as Qt, L as Ei, O as ud, Q as ei, R as ti, S as pd, U as Gs, V as si, X as oi, Y as ni, Z as ii, _ as hd, $ as md, a0 as gd, a1 as fd, a2 as vd, a3 as bd, a4 as yd, a5 as xo, a6 as Id, a7 as Cd, a8 as Sd, a9 as kd, n as Pd } from "./ovs-engines.js";
import { o as Tp, aa as Mp, M as Rp, P as xp, ab as _p, ac as Ap, ad as Bp } from "./ovs-engines.js";
import { r as Td, p as Md, b as Ho, g as Rd, B as xd, d as _o, e as Ao, h as gs, i as _d, j as Ad, m as Bd, k as Ed, A as wd, l as Dd, n as Bo, P as Od, F as Nd, o as jd, M as $d, q as Ld } from "./workbench-components.js";
import { s as wp, V as Dp, t as Op, v as Np } from "./workbench-components.js";
const ai = "ovs.webgpu-compositor", ri = "ovs.export-interop", ci = Ql.id, Zo = {
  serializeProjectToOtio: sd,
  validateOtioDocument: td,
  exportProjectToFcpxml: ed,
  validateFcpxmlDocument: Yl,
  createDefaultLocalRenderSpec: Xl,
  planFfmpegRender: Jl
}, Fd = [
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
function li(h) {
  const e = h.list(), t = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), s = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = Fd.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = t.length, a = n > 0 ? "external_enhanced" : "builtin_ready", l = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", c = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : ld;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: s.length,
    badgeLabel: l,
    notice: c,
    coveredCapabilities: i
  };
}
function Ud() {
  return {
    manifest: {
      id: ai,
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
      const h = Date.now(), e = await Md(), t = Math.max(0, Date.now() - h);
      return {
        connectorId: ai,
        status: e.supported && e.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: t,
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
      return Td(h);
    }
  };
}
function Hd(h = Zo) {
  return {
    manifest: {
      id: ri,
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
        connectorId: ri,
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
      return Ho(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function Gd(h = {}, e = {}) {
  const t = e.exportProvider ?? Zo, s = new od(h);
  return s.register(Ud()), s.register(Hd(t)), nd(s, e.aiProviders), s.register(new id(e.aeBridge)), s.register(new ad()), s.register(new rd()), s.register(cd()), s;
}
function Kd(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Ri(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Vd(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Ri(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Jt(h, e) {
  return JSON.stringify([h, e]);
}
function et(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function di(h, e, t) {
  const s = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const l of h) {
    if (l.type !== "import_local_media") {
      s.push(l);
      continue;
    }
    const { targetTrack: c, startFrame: d, startSec: m, title: p } = l, v = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      c,
      d,
      d === void 0 ? m : void 0,
      p
    ]), k = v(l.filePath);
    if (a.has(k)) continue;
    const y = e ? await e(l, t).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: l.filePath };
    if ("error" in y) {
      n.push(y.error);
      continue;
    }
    const f = v("pending" in y ? y.pending.filePath : y.filePath);
    a.has(f) || ("pending" in y ? i.push(y.pending) : s.push({ ...l, filePath: y.filePath })), a.add(k), a.add(f);
  }
  return { ready: s, pending: i, warnings: n };
}
class Zd {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const t = e.collaborationRoom;
    if (!t?.executedActionBatchKeys?.length) return;
    const s = new Set(t.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (et(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of t.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, s.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, t) {
    return this.projects.get(e)?.get(t);
  }
}
async function zd(h, e) {
  const t = [], s = [];
  for (const i of h) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      t.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? t.push({ action: i, media: n.media }) : s.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: t, warnings: s };
}
function ps(h, e, t) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((s) => s.id === e.id ? { ...e, clips: t } : s) };
}
function ui(h, e, t) {
  return Pi.parse({ id: t, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function wi(h, e) {
  const t = (c) => Ko(c, e), s = (c, d) => {
    const m = Math.round((es(c) + es(d)) * e);
    return ae(Math.max(d.value > 0 ? 1 : 0, m - t(c).value), e);
  }, i = (c) => ({
    startTime: t(c.startTime),
    duration: s(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: t(c.time),
    duration: c.duration && s(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: t(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return $e({
    ...h,
    playhead: t(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((d) => ({
        ...d,
        timelineStart: t(d.timelineStart),
        sourceRange: {
          startTime: t(d.sourceRange.startTime),
          duration: s(d.timelineStart, d.sourceRange.duration)
        },
        mediaRef: a(d.mediaRef),
        takes: d.takes.map((m) => ({ ...m, mediaRef: a(m.mediaRef) })),
        markers: d.markers.map(n),
        subtitleCues: d.subtitleCues.map((m) => ({ ...m, range: i(m.range) })),
        beatMarkers: d.beatMarkers.map((m) => ({ ...m, time: t(m.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  });
}
function pi(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Di(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Wd(h, e) {
  const t = (e ?? "").trim().toLowerCase();
  if (h === "video") {
    if (t === "trk_v1" || t === "v1") return "V1 主画面";
    if (t === "trk_v2" || t === "v2") return "V2 动效/HUD";
    const s = /^(?:trk_v|v)([1-9]\d*)$/.exec(t);
    return s ? `V${s[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (h === "audio") {
    if (t === "trk_a1" || t === "a1") return "A1 配乐 BGM";
    if (t === "trk_a2" || t === "a2") return "A2 音效 SFX";
    const s = /^(?:trk_a|a)([1-9]\d*)$/.exec(t);
    return s ? `A${s[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (h === "subtitle") {
    if (!e || t === "trk_s1" || t === "s1") return "S1 字幕";
    const s = /^(?:trk_s|s)([1-9]\d*)$/.exec(t);
    return s ? `S${s[1]} 字幕` : e;
  }
  return e ?? h;
}
function Oi(h, e, t, s = !1) {
  const i = t ? h.tracks.find((n) => n.id === t) : h.tracks.find((n) => n.kind === e);
  if (t) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Di(t);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!s)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function qd(h, e) {
  try {
    if (Oi(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (t) {
    return t.message;
  }
}
function Qd(h, { action: e, media: t }, s) {
  const i = h.settings.fps, n = (f) => ae(f, i), a = (f) => Math.round(es(f) * i), l = (f, x, A = 0) => f ?? (x === void 0 ? A : Math.round(x * i)), c = (f, x, A = !1) => {
    const P = Oi(h, f, x, A);
    if (P) return { track: P, project: h };
    const O = x ?? (f === "subtitle" ? "trk_s1" : f === "audio" ? "trk_a1" : f === "video" ? "trk_v1" : `${s}_track`), w = ki.parse({ kind: f, id: O, name: Wd(f, O) });
    return { track: w, project: { ...h, tracks: [...h.tracks, w] } };
  };
  if (e.type === "create_timeline") {
    const f = {
      "16:9": [1920, 1080],
      "9:16": [1080, 1920],
      "1:1": [1080, 1080],
      "4:5": [1080, 1350],
      "21:9": [2560, 1080]
    }, x = e.aspectRatio ? f[e.aspectRatio] : void 0, A = e.width ?? x?.[0], P = e.height ?? x?.[1];
    return {
      project: bi(h, {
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
    const f = $o(h), x = () => {
      if (e.timelineId) return e.timelineId;
      if ("name" in e && e.name && e.type !== "rename_timeline") {
        const A = f.find((P) => P.name === e.name);
        if (!A) throw new Error(`未找到时间轴「${e.name}」。`);
        return A.id;
      }
      return Dt(h);
    };
    return e.type === "duplicate_timeline" ? { project: yi(h, x(), { name: e.newName, switchTo: e.switchTo }) } : e.type === "switch_timeline" ? { project: Vo(h, x()) } : e.type === "rename_timeline" ? { project: Ii(h, e.timelineId ?? Dt(h), e.name) } : { project: Ci(h, x()) };
  }
  if (e.type === "set_project_meta") {
    const { title: f, width: x = h.settings.width, height: A = h.settings.height, fps: P = i } = e, O = P === i ? h : wi(h, P);
    return { project: $e({ ...O, name: f ?? h.name, settings: { ...O.settings, width: x, height: A, fps: P } }) };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && t) {
    const f = e.type === "add_shot_clip" ? e : void 0, x = f?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), A = f?.trackKind ?? (x && f ? h.tracks.find((u) => u.id === x)?.kind ?? Di(x) : void 0) ?? (t?.kind === "audio" ? "audio" : "video"), P = c(A, x, !!f?.trackKind);
    if (P.track.locked) throw new Error("轨道已锁定。");
    const O = t ? Math.floor(t.durationSeconds * i + 1e-6) : l(f?.durationFrames, f?.durationSec, 3 * i), w = we(n(0), n(Math.max(1, Math.round(O))));
    if (e.type === "import_local_media" && t) {
      const u = {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      };
      if (e.replaceTrack) {
        const Z = Yt.parse({
          id: s,
          name: e.title ?? t.name ?? "素材",
          timelineStart: n(l(e.startFrame, e.startSec, 0)),
          sourceRange: w,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: u
        }), B = ps(P.project, P.track, []);
        return { project: vs(B, P.track.id, Z), primary: Z };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const Z = pi(t.filePath), B = P.track.clips.find(
          (L) => pi(L.mediaRef.uri) === Z
        );
        if (B) {
          const L = {
            ...B,
            name: e.title ?? t.name ?? B.name,
            sourceRange: w,
            mediaRef: { ...B.mediaRef, ...u }
          };
          return {
            project: ps(
              P.project,
              P.track,
              P.track.clips.map((U) => U.id === B.id ? L : U)
            ),
            primary: L,
            warning: `目标轨道 ${P.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${t.filePath}`
          };
        }
      }
    }
    const H = P.track.clips.reduce((u, Z) => Math.max(u, a(Z.timelineStart) + a(Z.sourceRange.duration)), 0), j = Yt.parse({
      id: s,
      name: e.title ?? f?.label ?? t?.name ?? "分镜",
      timelineStart: n(l(e.startFrame, e.startSec, H)),
      sourceRange: w,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: t ? {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: w,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      } : { uri: `ovs://storyboard/${s}`, kind: "missing" },
      metadata: f ? { storyboard: !0, label: f.label, notes: f.notes, prompt: f.prompt, colorTag: f.colorTag } : void 0,
      transitionIn: f?.transitionIn ? ui(f.transitionIn, Math.min(0.5, O / i), `${s}_in`) : void 0
    });
    return { project: vs(P.project, P.track.id, j), primary: j };
  }
  if (e.type === "upsert_subtitle") {
    const f = c("subtitle");
    let x = e.subtitleId ?? `${s}_cue`, A = e.subtitleId ? f.track.clips.find((L) => L.subtitleCues.some((U) => U.id === x)) : void 0, P = A?.subtitleCues.find((L) => L.id === x);
    const O = l(e.startFrame, e.startSec, a(P ? P.range.startTime : h.playhead)), w = l(e.endFrame, e.endSec, P ? O + a(P.range.duration) : O + Math.round(2 * i));
    if (w <= O) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), U = w - O;
      for (const le of f.track.clips) {
        const pe = le.subtitleCues.find(
          (ve) => ve.text.trim() === L && a(ve.range.startTime) === O && a(ve.range.duration) === U
        );
        if (pe) {
          A = le, P = pe, x = pe.id;
          break;
        }
      }
    }
    const H = $c.parse({ id: x, text: e.text, range: we(n(O), n(w - O)), style: e.style ?? P?.style }), j = A ?? f.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? f.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), u = j ?? Yt.parse({
      id: s,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: we(n(0), n(w)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${s}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), Z = u.subtitleCues.some((L) => L.id === x) ? u.subtitleCues.map((L) => L.id === x ? H : L) : [...u.subtitleCues, H], B = {
      ...u,
      subtitleCues: Z,
      sourceRange: { ...u.sourceRange, duration: n(Math.max(w, a(u.sourceRange.duration))) }
    };
    return { project: ps(f.project, f.track, j ? f.track.clips.map((L) => L.id === u.id ? B : L) : [...f.track.clips, B]), primary: { ...B, timelineStart: n(O) } };
  }
  if (e.type === "update_color_grade") {
    const f = h.nodeGraphs.find((D) => D.nodes.some((M) => M.kind === "color_grade"));
    if (!f) throw new Error("未找到调色节点。");
    const x = Rd(h.luts), A = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, P = A && x.find((D) => D.id === A || D.title === A), O = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, w = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, H = (D, M, z) => Math.max(M, Math.min(z, D)), j = w(e.exposure), u = w(e.contrast), Z = w(e.saturation), B = w(e.temperature), L = w(e.warmth), U = j !== void 0 || u !== void 0 || Z !== void 0 || B !== void 0 || L !== void 0, le = !!(e.lutPreset && !P && O === void 0);
    if (le && !U) {
      const D = x.map((M) => M.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let pe = B;
    pe === void 0 && L !== void 0 && (pe = Math.abs(L) <= 1 ? L * 100 : L);
    const ve = pe === void 0 ? O : H(pe, -100, 100), ee = f.nodes.map((D) => {
      if (D.kind === "lut_3d" && P) return { ...D, params: { ...D.params, lutId: P.id } };
      if (D.kind !== "color_grade") return D;
      const M = j !== void 0 ? H(j, -6, 6) : D.params.exposure, z = u !== void 0 ? H(u, 0, 3) : D.params.contrast, Re = Z !== void 0 ? H(Z, 0, 3) : D.params.saturation, xe = ve ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: M, contrast: z, saturation: Re, temperature: xe } };
    }), Me = P && ee.some((D) => D.kind === "lut_3d") && !h.luts.some((D) => D.id === P.id), Se = le ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: Me ? [...h.luts, P] : h.luts,
        nodeGraphs: h.nodeGraphs.map((D) => D.id === f.id ? { ...f, nodes: ee } : D)
      },
      ...Se ? { warning: Se } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, p = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), v = h.tracks.find((f) => d ? f.id === d : p ? f.clips.some((x) => x.id === p) : f.kind === "video"), k = p ? v?.clips.find((f) => f.id === p) : v?.clips[m ?? -1];
  if (!v || !k) throw new Error("未找到目标片段。");
  if (v.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: ps(h, v, v.clips.filter((f) => f.id !== k.id)) };
  if (e.type === "split_clip") {
    const f = n(l(e.atFrame, e.atSec, a(h.playhead))), x = Uo(h, k.id, f), A = x.tracks.find((P) => P.id === v.id)?.clips.find((P) => a(P.timelineStart) === f.value);
    return { project: x, primary: A };
  }
  if (e.type === "move_clip") {
    const f = n(l(e.startFrame, e.startSec, a(k.timelineStart)));
    return { project: xi(h, k.id, e.targetTrackId ?? v.id, f), primary: { ...k, timelineStart: f } };
  }
  if (e.type === "trim_clip") {
    const f = a(k.sourceRange.startTime), x = e.inFrame ?? f, A = f + a(k.sourceRange.duration), P = e.outFrame ?? l(e.durationFrames, e.durationSec, A - x) + x;
    if (P <= x) throw new Error("修剪后的片段必须大于零帧。");
    let O = h;
    return P > A && (O = Hs(O, k.id, "out", n(P - A))), x !== f && (O = Hs(O, k.id, "in", n(x - f))), P < A && (O = Hs(O, k.id, "out", n(P - A))), { project: O, primary: O.tracks.find((w) => w.id === v.id)?.clips.find((w) => w.id === k.id) };
  }
  let y;
  if (e.type === "set_transition") {
    const f = Math.min(30, es(k.sourceRange.duration), l(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    y = { ...k, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: ui(e.transitionType ?? e.typeName ?? "fade", f, s) };
  } else if (e.type === "apply_motion_3d") {
    const f = Lc.parse(e.preset), x = Si.parse({ ...dd(f).defaultScene, ...e.params, presetId: f });
    y = { ...k, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const f = _i.parse(e.preset), x = Ai.parse({ ...Bi(f).defaultParams, ...e.params });
    y = { ...k, metadata: { ...k.metadata, commercialMotion: { templateId: f, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: ps(h, v, v.clips.map((f) => f.id === k.id ? y : f)), primary: y };
}
function Eo(h, e, t) {
  let s = h, i;
  const n = [], a = [];
  let l = 0;
  e.forEach((k, y) => {
    try {
      const f = Qd(s, k, `chat_${jo(t).slice(0, 14)}_${y}`);
      if (f.warning && n.push(f.warning), f.project === s) return;
      s = f.project, i ??= f.primary, i && i.timelineStart.rate !== s.settings.fps && (i = { ...i, timelineStart: Ko(i.timelineStart, s.settings.fps) }), a.push(k.action.type);
    } catch (f) {
      l += 1, n.push(`${k.action.type}：${f instanceof Error ? f.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && s.tracks.some((k) => k.clips.some((y) => y.id === i?.id)) ? s = { ...s, selectedClipId: i.id, playhead: i.timelineStart } : s.selectedClipId && !s.tracks.some((k) => k.clips.some((y) => y.id === s.selectedClipId)) && (s = { ...s, selectedClipId: null }), s = $e(s);
  const c = a.filter((k) => k === "add_shot_clip").length, d = a.filter((k) => k === "upsert_subtitle").length, m = a.includes("update_color_grade"), p = a.filter((k) => k.endsWith("_timeline")).length, v = [
    p ? `${p} 项时间轴操作` : "",
    c ? `+${c} 分镜` : "",
    d ? `+${d} 字幕` : "",
    m ? "调色已更新" : ""
  ].filter(Boolean).join(" / ");
  return { project: s, appliedCount: a.length, skippedCount: l, warnings: n, summaryZh: `已同步时间轴：${v || `${a.length} 项编辑`}` };
}
const fs = (h) => h !== null && typeof h == "object" && !Array.isArray(h), ms = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), wo = (h) => fs(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function Jd(h, e) {
  const t = ({ revision: s, updatedAt: i, ...n }) => n;
  return !ms(t(h), t(e));
}
function Do(h) {
  const e = /* @__PURE__ */ new Map();
  for (const t of h) {
    const s = fs(t) ? t.messageId ?? t.id : void 0;
    if (typeof s != "string" || e.has(s)) return;
    e.set(s, t);
  }
  return e;
}
function Go(h, e, t, s) {
  if (ms(e, h) || ms(e, t)) return t;
  if (ms(t, h)) return e;
  if (s && wo(h) && wo(e) && wo(t) && (h.rate !== e.rate || h.rate !== t.rate))
    return ms(Ko(h, t.rate), t) ? e : t;
  if (fs(e) && fs(t) && (h === void 0 || fs(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Go(h?.[n], e[n], t[n], s)]));
  }
  if (Array.isArray(e) && Array.isArray(t) && (h === void 0 || Array.isArray(h))) {
    const i = Do(h ?? []), n = Do(e), a = Do(t);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((c) => Go(i.get(c), n.get(c), a.get(c), s)).filter((c) => c !== void 0);
  }
  return t;
}
function $s(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Ni(h, e, t, s = !1) {
  const i = e.collaborationRoom, n = t.collaborationRoom, a = h.collaborationRoom ?? (s ? void 0 : i), l = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !l.length && !i?.messages.length) return h;
  const c = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const p = d.get(m.messageId), v = m.turnTrace?.actionExecution, k = p?.turnTrace?.actionExecution;
    v && (!k || !s || k.status === "proposed" && v.status !== "proposed" || k.status === "applied" && v.status === "undone") || !p && (s || m.turnTrace) || $s(m) && !$s(p) && (!s || !k) ? c.set(m.messageId, m) : p && $s(p) && !$s(m) && c.set(m.messageId, p);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? It(),
      messages: [...c.values()],
      ...l.length ? { executedActionBatchKeys: l } : {}
    }
  };
}
function Xd(h, e, t, s) {
  if (!h.timelines?.length) return h;
  const i = Dt(h);
  if (t.activeTimelineId === s.activeTimelineId)
    return $e(h);
  const n = Dt(e);
  if (!s.timelines?.length && t.timelines?.length && i !== n) {
    const a = h.timelines.map(
      (c) => c.id === n ? { ...c, settings: s.settings, tracks: s.tracks, playhead: s.playhead, selectedClipId: s.selectedClipId ?? null } : c
    ), l = a.find((c) => c.id === i) ?? a[0];
    return { ...h, timelines: a, activeTimelineId: l.id, settings: l.settings, tracks: l.tracks, playhead: l.playhead, selectedClipId: l.selectedClipId ?? null };
  }
  return Vo(h, i);
}
function ji(h, e) {
  const t = $e(Ni(e, h, e, !0));
  return dt(t).valid ? t : e;
}
function Yd(h, e, t) {
  const s = h.settings.fps !== e.settings.fps || h.settings.fps !== t.settings.fps;
  try {
    const i = Ni(Go(h, e, t, s), e, t), n = Xd(i, h, e, t), a = s ? wi(n, n.settings.fps) : n;
    if (dt(a).valid) return a;
  } catch {
  }
  return ji(e, t);
}
function zo(h, e, t, s) {
  const i = h.tracks.find((a) => a.id === t && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = ki.parse({ id: h.tracks.some((a) => a.id === t) ? `${t}_${h.revision}` : t, name: s, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function Wo(h, e) {
  return h.clips.reduce((t, s) => {
    const i = Fc(we(s.timelineStart, s.sourceRange.duration));
    return Ti(i, t) > 0 ? i : t;
  }, ae(0, e));
}
function $i(h, e) {
  return ae(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function eu(h, e) {
  let t = h;
  const s = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const l = a.kind === "audio", c = zo(t, l ? "audio" : "video", l ? "trk_a1" : "trk_v1", l ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = $i(a.durationSeconds, s), p = we(ae(0, s), m);
    t = vs(c.project, c.track.id, Yt.parse({
      id: d,
      name: a.name,
      timelineStart: Wo(c.track, s),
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
  return i ? { ...t, selectedClipId: i } : t;
}
function Li(h, e, t) {
  const s = h.mediaRef.metadata?.duration;
  return $i(h.mediaRef.kind === "image" ? 5 : typeof s == "number" && Number.isFinite(s) && s > 0 ? s : e, t);
}
function tu(h, e, t) {
  const s = h.settings.fps, i = zo(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((c) => c.id === a)) return h;
  const l = h.tracks.find((c) => c.kind === "video")?.clips.find((c) => c.id === n.clipId);
  return vs(i.project, i.track.id, Yt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: l?.timelineStart ?? Wo(i.track, s),
    sourceRange: we(ae(0, s), Li(n, t, s)),
    mediaRef: n.mediaRef,
    takes: e.map((c) => ({ ...c, clipId: a })),
    metadata: { generationTargetClipId: l?.id }
  }));
}
function su(h, e) {
  const t = h.tracks.find((y) => y.kind === "take-candidates"), s = t?.clips.find((y) => y.takes.some((f) => f.id === e)), i = s?.takes.find((y) => y.id === e);
  if (!s || !i || !t) return h;
  const { track: n, project: a } = zo(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || t.locked)
    throw new Qt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const l = h.settings.fps, c = n.clips.find((y) => y.id === s.metadata?.generationTargetClipId), d = Li(i, s.sourceRange.duration.value / l, l), m = we(
    ae(0, l),
    c && Ti(c.sourceRange.duration, d) < 0 ? c.sourceRange.duration : d
  ), p = {
    ...c ?? s,
    id: c?.id ?? `main_${i.id}`,
    name: c?.name ?? i.label,
    timelineStart: c?.timelineStart ?? Wo(n, l),
    sourceRange: m,
    nodeGraphId: c?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...c?.takes ?? [], { ...i, clipId: c?.id ?? `main_${i.id}` }]
  }, v = s.takes.filter((y) => y.id !== e), k = {
    ...a,
    selectedClipId: p.id,
    tracks: a.tracks.map((y) => y.id === n.id ? { ...y, clips: c ? y.clips.map((f) => f.id === p.id ? p : f) : [...y.clips, p] } : y.id !== t.id ? y : { ...y, clips: y.clips.flatMap((f) => f.id !== s.id ? [f] : v.length ? [{ ...f, takes: v, mediaRef: v[0].mediaRef }] : []) })
  };
  return Ei(k, p.id, e);
}
const ou = "ovs.ae.v1";
function nu(h) {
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
function iu(h, e) {
  const t = Mi.find(
    (s) => s.id === h
  );
  return t ? {
    id: t.id,
    name: t.name,
    format: t.format,
    requiredPlugins: [...t.requiredPlugins],
    params: t.params.map((s) => ({
      id: s.id,
      name: s.name,
      kind: s.kind,
      defaultValue: s.defaultValue,
      required: s.required ?? !1,
      ...s.min !== void 0 ? { min: s.min } : {},
      ...s.max !== void 0 ? { max: s.max } : {}
    })),
    width: e.settings.width,
    height: e.settings.height,
    fps: e.settings.fps,
    durationSec: 5
  } : null;
}
function au(h, e) {
  const t = {};
  for (const s of h.connectors) {
    if (s.kind !== "ai-provider") continue;
    const n = e.get(s.id)?.manifest?.providerId;
    n && (t[n] = s.health ? s.health.status : "unchecked");
  }
  return t;
}
function ru(h) {
  const e = h.audioMixSpec ?? Gs(-14), t = h.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: e.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: e.truePeakDbtp,
    sampleRateHz: e.sampleRateHz,
    duckingEnabled: e.ducking.enabled,
    attenuationDb: e.ducking.attenuationDb,
    voiceLocked: t ? t.locked : !1,
    voiceProfileName: t ? t.displayName : "Built-in Narrator (Default)",
    status: e.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function cu(h) {
  const e = h.settings.fps, t = h.settings.sampleRate === 44100 ? 44100 : 48e3, s = Number((1e3 / e).toFixed(2)), i = h.avSyncAnchors ?? [], n = i.filter((c) => c.kind === "beat_cut"), a = h.tracks.filter((c) => c.kind === "subtitle").flatMap((c) => c.clips.flatMap((d) => d.subtitleCues)), l = i.reduce((c, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > c ? m : c;
  }, 0);
  return {
    fps: e,
    sampleRateHz: t,
    maxAllowedDriftMs: s,
    measuredDriftMs: Number(l.toFixed(2)),
    withinOneFrame: l <= s,
    beatLockedCutCount: n.length,
    alignedCueCount: a.length
  };
}
function lu(h) {
  const e = [];
  for (const t of h.tracks)
    if (t.kind === "video")
      for (const s of t.clips)
        for (const i of s.takes)
          i.status === "candidate" && e.push({
            id: `prop_${s.id}_${i.id}`,
            actor: "orca-plugin",
            clipId: s.id,
            takeId: i.id,
            label: i.label,
            summary: `Candidate take (${i.providerId}) ready for human promotion on ${s.name}`,
            status: "pending"
          });
  return e;
}
const Bt = 2500, hi = 3e4, du = "bot-group-member-";
function mi(h) {
  return h.toLowerCase().startsWith(du);
}
function Ls(h) {
  if (!h?.length) return;
  const e = (t) => {
    if (Array.isArray(t)) return t.map(e);
    if (t && typeof t == "object") {
      const s = Object.entries(t).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(s.map(([i, n]) => [i, e(n)]));
    }
    return t;
  };
  return JSON.stringify(e(h));
}
function yt(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function Xe(h) {
  return !yt(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function Oo(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function bt(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function hs(h, e, t) {
  return !h || !e || h === e ? !0 : mi(h) || mi(e);
}
function Ye(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? Jt(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class uu {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new Zd();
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
  aeHostDiagnostics = Ol;
  aeSelectedTemplateId = Mi[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = Hc(), t = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = t.initialStage ?? "one_click";
    const s = new Uc($e(e), {
      maxDepth: 100
    }), i = () => {
      this.cachedBaseDoc = null;
    }, n = s.execute.bind(s), a = s.patchSnapshots.bind(s), l = s.undo.bind(s), c = s.redo.bind(s);
    s.execute = (d, m) => (i(), n(
      {
        ...d,
        apply: (p) => $e(d.apply(p))
      },
      m ? $e(m) : void 0
    )), s.patchSnapshots = (d) => {
      i(), a((m) => $e(d(m)));
    }, s.undo = () => (i(), l()), s.redo = () => (i(), c()), this.history = s, this.exportProvider = t.exportProvider ?? Zo, this.connectorRegistry = t.connectorRegistry ?? Gd(t.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: t.aiProviders,
      aeBridge: t.aeBridge
    }), this.consistencyEngine = new ud({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new xd(() => this.emit(!0));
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
  syncChoreographerLiveState(e = this.getAuthoritativeProject(), t = this.discoveredBots) {
    this.choreographer.syncLiveState(
      {
        teamLiveStatus: this.teamLiveStatus,
        roomMessages: e.collaborationRoom?.messages ?? [],
        discoveredBots: t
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
        } catch (t) {
          console.error("[WorkbenchStore] playhead listener error", t);
        }
  }
  emit(e = !1) {
    if (!this.disposed) {
      e || (this.projectDocVersion += 1);
      for (const t of this.listeners)
        try {
          t();
        } catch (s) {
          console.error("[WorkbenchStore] listener error", s);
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
    const e = $e({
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
    const t = lu(e);
    return this.cachedBotProposalsTracks = e.tracks, this.cachedBotProposals = t, t;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((s) => s.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return li(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, t = !1) {
    const s = qt.parse(e), i = s.id !== this.history.current.id, n = t && !i;
    this.liveProjectBaseline = s, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(s, n, !n);
  }
  replaceProjectDocument(e, t, s = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => a
    }), this.publishedRevision = n, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, s && this.projectLoadEpoch++, t || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const t = this.getAuthoritativeProject();
    if (e.id !== t.id) return;
    const s = qt.safeParse(e);
    if (!s.success || !dt(s.data).valid) return;
    const i = s.data, n = Yd(this.liveProjectBaseline, t, i), a = dt(n).valid ? n : ji(t, i), l = this.adoptedExternalProposalIds.get(i.id), c = l?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (p) => !l.has(p.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(t, c)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(t, c), m = _o(t, c);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(c, !0);
    else {
      const p = c.revision > this.publishedRevision ? c.revision : this.allocateNextRevision(), v = { ...c, revision: p };
      this.history.patchSnapshots((k) => k === t ? v : k), this.publishedRevision = p, this.syncChoreographerLiveState(v), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, t) {
    const s = (i) => ({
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
    return JSON.stringify(s(e)) !== JSON.stringify(s(t));
  }
  hasMeaningfulExternalSyncDiff(e, t) {
    const s = (i) => ({
      ...i,
      revision: 0,
      updatedAt: "",
      orcaConnection: i.orcaConnection ? { ...i.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(s(e)) !== JSON.stringify(s(t));
  }
  needsLiveProjectSave(e) {
    return Jd(e, this.liveProjectBaseline);
  }
  confirmLiveProjectSave(e, t) {
    this.isCurrentProject(e.id, t) && (this.liveProjectBaseline = e);
  }
  isCurrentProject(e, t) {
    return this.history.current.id === e && this.projectLoadEpoch === t;
  }
  isCurrentChatSession(e, t) {
    return this.history.current.id === e && this.projectChatEpoch === t;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), t = this.history.getUndoLabels(), s = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: t[t.length - 1] ?? null,
      invariants: dt(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: s,
      progressiveEngineStatus: li(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: au(
        s,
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
      audioQc: ru(e),
      syncQc: cu(e),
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
  upsertAssetReference(e, t = {}) {
    const s = Po.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === s.id);
    a < 0 && t.matchByContentSha256 && s.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === s.contentSha256 && d.kind === s.kind
    ));
    const l = a < 0 ? [...n, s] : n.map(
      (d, m) => m !== a ? d : t.replaceExisting ? s : Po.parse({
        ...d,
        ...s,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...s.referenceUris])),
        canonicalTraitTokens: s.canonicalTraitTokens.length > 0 ? s.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || s.metadata ? { ...d.metadata ?? {}, ...s.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(n[a]) === JSON.stringify(l[a]))
      return n[a];
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${s.name}`,
      apply: (d) => ({
        ...d,
        revision: c,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: l
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), a < 0 ? s : l[a];
  }
  upsertAssetReferenceAndLock(e, t) {
    const s = Po.parse(e), i = Gc.parse(t), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((p) => p.id !== s.id),
      s
    ], l = [
      ...(n.consistencyLocks ?? []).filter((p) => p.id !== i.id),
      i
    ], c = ei(a, l, {
      clipId: n.selectedClipId ?? void 0
    }), d = c.valid ? ti(c, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${s.name} (${i.scope})`,
      apply: (p) => ({
        ...p,
        revision: m,
        assetReferences: a,
        consistencyLocks: l
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: c.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const t = pd(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== t.id),
      t
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${t.displayName}`,
      apply: (a) => ({
        ...a,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), t;
  }
  updateAudioMixSpec(e = -14, t = {}) {
    const s = Gs(e, t), i = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${s.targetLufs} LUFS`,
      apply: (n) => ({
        ...n,
        revision: i,
        audioMixSpec: {
          ...s,
          ducking: {
            ...s.ducking,
            dialogueTrackIds: [...s.ducking.dialogueTrackIds],
            bgmTrackIds: [...s.ducking.bgmTrackIds]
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
  loadReferenceVideoBreakdown(e, t) {
    const s = Kc.parse(e), i = Vc.parse(t), n = this.getAuthoritativeProject(), a = s.fps, l = Math.max(1, Math.round(a)), c = n.nodeGraphs[0]?.id ?? null, d = Ao.find(
      (M) => M.id === s.recommendedLutId
    ), m = d && !n.luts.some((M) => M.id === d.id) ? [...n.luts, d] : [...n.luts], p = m.some(
      (M) => M.id === s.recommendedLutId
    ) ? s.recommendedLutId : m[0]?.id ?? null, v = n.nodeGraphs.map((M) => ({
      ...M,
      nodes: M.nodes.map(
        (z) => z.kind === "lut_3d" ? { ...z, params: { ...z.params, lutId: p } } : z
      )
    })), k = js[0], y = /* @__PURE__ */ new Map();
    for (const M of [...k.assets, ...n.assetReferences ?? []])
      y.set(M.id, M);
    const f = `asset_${s.id}_palette`;
    s.dominantPaletteHex.length > 0 && y.set(f, {
      id: f,
      kind: "brand_palette",
      name: `${i.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${s.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${i.targetBrandName} brand look`,
        `${s.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...s.dominantPaletteHex]
    });
    for (const M of i.targetAssetIds)
      y.has(M) || y.set(M, {
        id: M,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${M})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${M}.png`],
        framingAnchor: "product_hero"
      });
    const x = [...y.values()], A = /* @__PURE__ */ new Map();
    for (const M of n.consistencyLocks ?? [])
      A.set(M.id, M);
    for (const M of i.targetAssetIds) {
      const z = `lock_brand_${M}`;
      A.set(z, {
        id: z,
        assetId: M,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    s.dominantPaletteHex.length > 0 && A.set(`lock_${f}`, {
      id: `lock_${f}`,
      assetId: f,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const P = [...A.values()], O = si({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), w = [
      ...(n.voiceProfiles ?? []).filter((M) => M.id !== O.id),
      O
    ], H = Gs(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let j = 0;
    const u = s.shots.map((M) => {
      const z = Math.max(1, Math.round(M.durationSec * l)), xe = {
        id: `clip_rep_${M.shotIndex + 1}`,
        name: `${String(M.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${M.framing} (${M.cameraMotion})`,
        sourceRange: we(
          ae(0, a),
          ae(z, a)
        ),
        timelineStart: ae(j, a),
        mediaRef: {
          uri: `ovs://replication/${s.id}/shot-${M.shotIndex + 1}.mov`,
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
          framing: M.framing,
          cameraMotion: M.cameraMotion,
          visualSummary: M.visualSummary,
          cutOnBeat: M.cutOnBeat,
          breakdownId: s.id
        }
      };
      return j += z, xe;
    }), Z = Math.max(
      l,
      j > 0 ? j : Math.round(s.durationSec * l)
    ), B = Math.max(
      1,
      Math.round(60 / s.estimatedBpm * l)
    ), L = [];
    let U = 0;
    for (let M = 0; M < Z; M += B)
      L.push({
        id: `beat_rep_${U + 1}`,
        time: ae(M, a),
        strength: U % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(U / 4),
        beatIndex: U % 4,
        isDownbeat: U % 4 === 0
      }), U += 1;
    let le = 0;
    const pe = s.shots.map((M) => {
      const z = Math.max(1, Math.round(M.durationSec * l)), Re = {
        id: `cue_rep_${M.shotIndex + 1}`,
        range: we(
          ae(le, a),
          ae(z, a)
        ),
        text: M.onScreenText ?? M.voiceoverLine ?? M.visualSummary
      };
      return le += z, Re;
    }), ve = n.tracks.map((M) => {
      if (M.id === "trk_v1" && u.length > 0)
        return { ...M, clips: u };
      if (M.kind === "audio" && M.clips.length > 0) {
        const z = M.clips[0];
        return {
          ...M,
          name: `A1 Brand Bed (${Math.round(s.estimatedBpm)} BPM)`,
          clips: [
            {
              ...z,
              timelineStart: ae(0, a),
              sourceRange: we(
                ae(0, a),
                ae(Z, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return M.kind === "subtitle" && pe.length > 0 ? {
        ...M,
        clips: [
          Yt.parse({
            ...M.clips[0] ?? {
              id: `clip_captions_${M.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${s.id}/captions`, kind: "missing" }
            },
            timelineStart: ae(0, a),
            sourceRange: we(
              ae(0, a),
              ae(Z, a)
            ),
            subtitleCues: pe
          })
        ]
      } : M;
    }), ee = ei(x, P, {
      clipId: u[0]?.id
    }), Me = ee.valid ? ti(ee, { tier: "builtin_baseline" }) : null, Se = this.allocateNextRevision(), D = {
      ...n,
      name: `${i.targetBrandName} — Replication (${s.aspectRatio})`,
      revision: Se,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: v,
      tracks: ve,
      selectedClipId: u[0]?.id ?? n.selectedClipId,
      playhead: ae(0, a),
      assetReferences: x,
      consistencyLocks: P,
      voiceProfiles: w,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: s,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => D
    }), this.publishedRevision = Se, this.playhead = D.playhead, this.selectedClipId = D.selectedClipId ?? null, this.lastCompiledReferencePack = Me, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: Me,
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
    const t = this.getAuthoritativeProject(), s = js.find((D) => D.id === e.assetPackId) ?? js[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, l = /* @__PURE__ */ new Map();
    for (const D of [...s.assets, ...t.assetReferences ?? []])
      l.set(D.id, D);
    const c = /* @__PURE__ */ new Map();
    for (const D of [...s.locks, ...t.consistencyLocks ?? []])
      c.set(D.id, D);
    const d = [...l.values()], m = [...c.values()], p = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: t.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), v = si({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), k = [
      ...(t.voiceProfiles ?? []).filter((D) => D.id !== v.id),
      v
    ], y = Gs(i, {
      sampleRateHz: 48e3
    }), f = e.lutId ?? t.luts[0]?.id ?? null, x = f !== null ? Ao.find((D) => D.id === f) : void 0, A = x && !t.luts.some((D) => D.id === x.id) ? [...t.luts, x] : [...t.luts], P = f !== null && A.some((D) => D.id === f) ? t.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (M) => M.kind === "lut_3d" ? { ...M, params: { ...M.params, lutId: f } } : M
      )
    })) : t.nodeGraphs, O = t.settings.fps, w = Math.max(
      4,
      t.referenceBreakdown?.durationSec ?? 15
    ), H = Yn(w, a, 48e3), j = oi({
      samples: H,
      sampleRateHz: 48e3,
      fps: O
    }), u = t.tracks.map((D) => {
      if (D.kind !== "audio" || D.locked || D.clips.length === 0)
        return D;
      const M = D.clips[0];
      return {
        ...D,
        clips: [
          {
            ...M,
            beatMarkers: [...j.markers]
          },
          ...D.clips.slice(1)
        ]
      };
    }), Z = e.creativeBrief.trim() || t.name;
    let B = {
      ...t,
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
    const L = B.tracks.find((D) => D.kind === "video");
    let U = 0;
    L && !L.locked && L.clips.length > 0 && (U = ni(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O))
    }).cuts.length, B = ii(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O)),
      tier: p.tier
    }));
    const le = B.tracks.find((D) => D.kind === "subtitle"), pe = B.tracks.find((D) => D.kind === "audio");
    if (le && !le.locked && le.clips[0] && pe?.clips[0]) {
      const D = Z.split(/[.!?。\n]+/).map((z) => z.trim()).filter((z) => z.length > 0), M = hd({
        scriptLines: D.length > 0 ? D : [Z],
        audioDurationSec: w,
        fps: O,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: pe.id,
        audioClipId: pe.clips[0].id
      });
      M.ok && (B = md(B, {
        trackId: le.id,
        clipId: le.clips[0].id,
        alignment: M
      }));
    }
    const ve = this.allocateNextRevision(), ee = {
      ...B,
      revision: ve
    };
    this.history.execute({
      label: `One-Click rough-cut (${p.tier}, ${i} LUFS)`,
      apply: () => ee
    }), this.publishedRevision = ve, this.lastCompiledReferencePack = p.pack;
    const Me = {
      detectedBeats: j.markers.length,
      estimatedBpm: Math.round(j.estimatedBpm || a),
      snappedCuts: U,
      elapsedMs: Number(j.elapsedMs.toFixed(2)),
      tier: p.tier
    };
    this.lastBeatSnapReport = Me, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Se = dt(ee);
    return {
      ok: !0,
      tier: p.tier,
      referencePack: p.pack,
      beatReport: Me,
      targetLufs: i,
      voiceProfileId: v.id,
      invariantsValid: Se.valid,
      message: `Rough-cut ready via ${p.tier} (${j.markers.length} beats, ${U} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const t = this.getAuthoritativeProject(), s = t.settings.fps, i = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, n = t.tracks.find((w) => w.kind === "video"), a = t.tracks.filter((w) => w.kind === "audio"), l = a[0], c = a.find((w) => w.locked), d = a.reduce(
      (w, H) => w + H.clips.reduce((j, u) => j + u.beatMarkers.length, 0),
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
    const m = !!l?.clips.some((w) => w.beatMarkers.length > 0);
    let p = t, v = d, k = i, y = 0;
    if (!m || e.redetect) {
      const w = Math.max(4, t.referenceBreakdown?.durationSec ?? 15), H = Yn(w, i, 48e3), j = oi({
        samples: H,
        sampleRateHz: 48e3,
        fps: s
      });
      v = j.markers.length, k = Math.round(j.estimatedBpm || i), y = Number(j.elapsedMs.toFixed(2)), p = {
        ...p,
        tracks: p.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const Z = u.clips[0];
          return {
            ...u,
            clips: [
              { ...Z, beatMarkers: [...j.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const f = p.tracks.find((w) => w.kind === "video");
    let x = 0;
    f && !f.locked && f.clips.length > 0 && (x = ni(p, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s))
    }).cuts.length, p = ii(p, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(s)),
      tier: "builtin_baseline"
    }));
    const A = this.allocateNextRevision(), P = {
      ...p,
      revision: A
    };
    this.history.execute({
      label: `Snap ${x} cuts to ${k} BPM beats`,
      apply: () => P
    }), this.publishedRevision = A;
    const O = {
      detectedBeats: v,
      estimatedBpm: k,
      snappedCuts: x,
      elapsedMs: y,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = O, this.lastTimelineError = null, this.emit(), O;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const t = this.getAuthoritativeProject(), s = gs(t);
    if (!s)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = js[0], n = t.assetReferences && t.assetReferences.length > 0 ? t.assetReferences : [...i.assets], a = t.consistencyLocks && t.consistencyLocks.length > 0 ? t.consistencyLocks : [...i.locks], l = await this.consistencyEngine.compile({
      assets: n,
      locks: a,
      target: { clipId: s.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), c = e?.trim() || (typeof s.metadata?.visualSummary == "string" ? s.metadata.visualSummary : s.name), d = l.pack.promptConstraintBlock ? `${c}
${l.pack.promptConstraintBlock}` : c, m = `take_locked_${s.id}_${this.publishedRevision + 1}`, p = {
      id: m,
      clipId: s.id,
      batchId: t.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${l.tier}) — ${s.name}`,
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
      label: `Regenerate locked candidate on ${s.id}`,
      apply: (k) => ({
        ...k,
        revision: v,
        assetReferences: n,
        consistencyLocks: a,
        tracks: k.tracks.map((y) => ({
          ...y,
          clips: y.clips.map(
            (f) => f.id !== s.id ? f : {
              ...f,
              takes: [...f.takes, p]
            }
          )
        }))
      })
    }), this.publishedRevision = v, this.lastCompiledReferencePack = l.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: s.id,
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
    const t = this.connectorRegistry.register(e);
    return this.emit(), t;
  }
  registerAiProviderConnector(e) {
    const t = Kd(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  registerDccBridgeConnector(e) {
    const t = Vd(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  async checkConnectorHealth(e) {
    const t = await this.connectorRegistry.healthCheckAll(e), s = t.reports[ci];
    if (s) {
      const i = s.diagnostics.hostStatus, n = s.diagnostics.platform, a = s.diagnostics.version, l = s.diagnostics.aerenderPath, c = s.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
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
    return this.emit(), t;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(e, t, s = {}) {
    const i = this.getAuthoritativeProject(), n = s.targetClipId !== void 0 ? s.targetClipId : i.selectedClipId ?? null, a = s.targetTrackId ?? i.tracks.find((v) => v.clips.some((k) => k.id === n))?.id ?? i.tracks.find((v) => v.kind === "video")?.id, c = await new gd({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: t,
      ...a ? { targetTrackId: a } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: s.mockMode,
      allowMockFallback: s.allowMockFallback ?? !0,
      timeoutMs: s.timeoutMs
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
        const y = fd(v, c.batch, {
          takeId: k
        });
        d.push(
          vd({
            take: y,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const p = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${c.batch.id} (${t.join(", ")})`,
      apply: (v) => ({
        ...v,
        revision: p,
        generationBatches: [c.batch, ...v.generationBatches],
        tracks: n && d.length > 0 ? v.tracks.map((k) => ({
          ...k,
          clips: k.clips.map(
            (y) => y.id !== n ? y : {
              ...y,
              takes: [...y.takes, ...d]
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
  setAeParamValue(e, t) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: t
    }, this.emit();
  }
  resolveAeRoute(e, t = {}) {
    return bd({
      template: e,
      hostDiscovery: nu(this.aeHostDiagnostics),
      preferredMode: t.preferredMode,
      allowAiVfxFallback: t.allowAiVfxFallback,
      hasNativeFallbackMapping: t.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, t, s = {}) {
    const i = this.getAuthoritativeProject(), n = typeof t == "string" ? iu(t, i) : t;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(t)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const l = (await this.connectorRegistry.invokeWithPolicy(
        ci,
        {
          operation: "render",
          template: n,
          params: s.params ?? this.aeParamValues,
          preferredMode: s.preferredMode,
          allowAiVfxFallback: s.allowAiVfxFallback,
          hasNativeFallbackMapping: s.hasNativeFallbackMapping,
          fallbackNativeTemplateId: s.fallbackNativeTemplateId,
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
    const t = this.getAuthoritativeProject(), s = yd({
      ...e,
      project: t
    });
    if (!s.ok || !s.applied)
      return s;
    const i = this.allocateNextRevision(), n = {
      ...s.project,
      revision: i,
      tracks: s.project.tracks.map(
        (a) => a.id !== s.trackId ? a : {
          ...a,
          clips: a.clips.map(
            (l) => l.id !== s.clipId ? l : {
              ...l,
              metadata: {
                ...l.metadata ?? {},
                aeBridgeSchemaVersion: ou
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${s.provenance.compId} onto ${s.clipId}`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...s,
      project: n
    };
  }
  // ---------------------------------------------------------------------------
  // Multi-Timeline Management (Item #1217 Pillars 1 & 2 — Atomic Undo/Redo)
  // ---------------------------------------------------------------------------
  runMultiTimelineMutation(e, t, s = !0) {
    const i = this.getAuthoritativeProject();
    let n;
    try {
      n = t(i);
    } catch (c) {
      return this.lastTimelineError = c instanceof Error ? c.message : String(c), this.emit(), !1;
    }
    const a = this.allocateNextRevision(), l = $e({
      ...n,
      revision: a,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.history.execute({
      label: e,
      apply: () => l
    }), this.publishedRevision = a, s && (this.selectedClipId = l.selectedClipId ?? null, this.playhead = { ...l.playhead }), this.lastTimelineError = null, this.emit(), !0;
  }
  createTimeline(e) {
    return this.runMultiTimelineMutation(
      `新建时间轴 ${e.name}`,
      (t) => bi(t, e)
    );
  }
  duplicateTimeline(e = Dt(this.getAuthoritativeProject()), t) {
    return this.runMultiTimelineMutation(
      "复制时间轴",
      (s) => yi(s, e, t)
    );
  }
  switchTimeline(e) {
    const t = this.getAuthoritativeProject();
    return Dt(t) === e && t.timelines?.length ? !0 : this.runMultiTimelineMutation(
      "切换时间轴",
      (s) => Vo(s, e)
    );
  }
  renameTimeline(e, t) {
    return this.runMultiTimelineMutation(
      `重命名时间轴 ${t}`,
      (s) => Ii(s, e, t),
      !1
    );
  }
  deleteTimeline(e) {
    return this.runMultiTimelineMutation(
      "删除时间轴",
      (t) => Ci(t, e)
    );
  }
  importProjectAsTimeline(e, t) {
    return this.runMultiTimelineMutation(
      `导入工程为时间轴 (${e.name})`,
      (s) => Zc(s, e, t)
    );
  }
  setProjectAspectRatio(e, t) {
    return !Number.isInteger(e) || e <= 0 || !Number.isInteger(t) || t <= 0 ? !1 : this.runMultiTimelineMutation(
      `调整画幅 ${e}x${t}`,
      (s) => $e({
        ...s,
        settings: { ...s.settings, width: e, height: t }
      }),
      !1
    );
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, t) {
    const s = this.getAuthoritativeProject();
    let i;
    try {
      i = t(s);
    } catch (l) {
      if (l instanceof Qt)
        return this.lastTimelineError = l.message, this.emit(), !1;
      throw l;
    }
    if (i.revision === s.revision)
      return !1;
    const n = this.allocateNextRevision(), a = {
      ...i,
      revision: n
    };
    return this.history.execute({
      label: e,
      apply: () => a
    }), this.publishedRevision = n, a.selectedClipId !== s.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const t = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const t = ae(Math.max(0, e.value), e.rate);
    if (this.playhead.value === t.value && this.playhead.rate === t.rate)
      return;
    const s = this.allocateNextRevision();
    this.playhead = t, this.publishedRevision = s, this.lastTimelineError = null, this.emitPlayhead();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (t) => xo(t, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (t) => xo(t, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (t) => xo(t, e, "locked")
    );
  }
  promoteTake(e, t) {
    return this.runTimelineMutation(
      `Promote take ${t} on ${e}`,
      (s) => Ei(s, e, t)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (t) => eu(t, e));
  }
  addFalTakeCandidates(e, t) {
    return this.runTimelineMutation("添加生成候选", (s) => tu(s, e, t));
  }
  adoptFalTake(e) {
    const t = this.runTimelineMutation("采用到主轨 V1", (s) => su(s, e));
    if (t) {
      const s = gs(this.getAuthoritativeProject());
      s && this.scrubPlayhead(s.timelineStart);
    }
    return t;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (t) => Uo(t, e, t.playhead)
    );
  }
  splitClipAtFrame(e, t) {
    const s = this.history.current.settings.fps, i = Math.max(0, Math.round(t));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => Uo(n, e, ae(i, s))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), s = e.tracks.filter((d) => d.kind === "video").length + 1;
    let i = `trk_v${s}`, n = s;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_v${n}`;
    const a = {
      id: i,
      name: `V${s} 叠加画面`,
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
    const e = this.getAuthoritativeProject(), s = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let i = `trk_a${s}`, n = s;
    for (; e.tracks.some((d) => d.id === i); )
      n += 1, i = `trk_a${n}`;
    const a = {
      id: i,
      name: `A${s} 辅助音频`,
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
  insertMediaClip(e, t) {
    return this.runTimelineMutation(
      `Insert media ${t.label} onto ${e}`,
      (s) => {
        const i = s.settings.fps, n = s.tracks.find((y) => y.id === e);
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
        if (n.kind === "audio" && t.kind !== "audio")
          throw new Qt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && t.kind === "audio")
          throw new Qt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(t.durationFrames)
        );
        let l = Math.max(0, Math.round(t.atFrame)), c = s;
        if (t.mode === "append") {
          let y = 0;
          for (const f of n.clips)
            y = Math.max(
              y,
              f.timelineStart.value + f.sourceRange.duration.value
            );
          l = y;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((f) => {
          const x = f.timelineStart.value, A = x + f.sourceRange.duration.value;
          return x < l + a && A > l;
        }) && (c = {
          ...s,
          tracks: s.tracks.map(
            (f) => f.id !== e ? f : {
              ...f,
              clips: f.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > l ? {
                ...x,
                timelineStart: ae(
                  x.timelineStart.value + a,
                  i
                )
              } : x)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const y of c.tracks)
          for (const f of y.clips) d.add(f.id);
        const m = `clip_bin_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let p = m, v = 2;
        for (; d.has(p); )
          p = `${m}_${v}`, v += 1;
        const k = {
          id: p,
          name: t.label,
          sourceRange: we(
            ae(0, i),
            ae(a, i)
          ),
          timelineStart: ae(l, i),
          mediaRef: {
            uri: `ovs://media/${t.mediaAssetId}`,
            kind: t.kind,
            availableRange: we(
              ae(0, i),
              ae(a, i)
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
            mediaAssetId: t.mediaAssetId,
            mediaDurationFrames: a
          }
        };
        return vs(c, e, k);
      }
    );
  }
  moveClip(e, t, s, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${t}@${s.value}`,
      (n) => xi(n, e, t, s, i)
    );
  }
  trimClip(e, t, s) {
    return this.runTimelineMutation(
      `Trim ${t} of ${e} by ${s.value}`,
      (i) => Hs(i, e, t, s)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (t) => Id(t, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (t) => Cd(t, e)
    );
  }
  upsertSubtitleCue(e, t, s) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${s.id} on ${t}`,
      (i) => Sd(i, e, t, s)
    );
  }
  deleteSubtitleCue(e, t, s) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${s} on ${t}`,
      (i) => kd(i, e, t, s)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, t, s) {
    const i = zc.parse(s), a = this.history.current.nodeGraphs.find((d) => d.id === e), l = a?.nodes.find(
      (d) => d.id === t && d.kind === "color_grade"
    );
    if (!a || !l || l.kind !== "color_grade")
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${t}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === t && p.kind === "color_grade" ? { ...p, params: i } : p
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
  setClipTransition(e, t, s) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const a = s ? Pi.parse(s) : void 0, l = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${t} transition (${a.presetId}) on ${e}` : `Clear ${t} transition on ${e}`,
      apply: (c) => ({
        ...c,
        revision: l,
        tracks: c.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const p = { ...m };
            return t === "in" ? a ? p.transitionIn = a : delete p.transitionIn : a ? p.transitionOut = a : delete p.transitionOut, p;
          })
        }))
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, t, s) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = _i.parse(t), l = Bi(a), c = Ai.parse({
      ...l.defaultParams,
      ...s ?? {}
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
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.metadata?.commercialMotion) return !1;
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
  applyMotion3DScene(e, t) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = Si.parse(t), a = this.allocateNextRevision();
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
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.motion3D && !s.postprocessing)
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
  applyMathExplainerScene(e, t) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const n = Wc.parse(t), a = this.allocateNextRevision();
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
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.mathExplainer)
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
  applyProgrammaticMotionTemplate(e, t, s) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = qc.parse(t), l = Pd(a), c = Qc.parse({
      ...l.defaultParams,
      ...s ?? {}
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
    const s = this.history.current.tracks.flatMap((n) => n.clips).find((n) => n.id === e);
    if (!s || !s.metadata?.programmaticMotion) return !1;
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
  updateLut3d(e, t, s, i) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), a = this.history.current, l = a.nodeGraphs.find((p) => p.id === e), c = l?.nodes.find((p) => p.id === t && p.kind === "lut_3d");
    if (!l || !c || c.kind !== "lut_3d")
      return !1;
    const d = s !== null && !a.luts.some((p) => p.id === s) ? Ao.find((p) => p.id === s) : void 0;
    if (s !== null && !a.luts.some((p) => p.id === s) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${t}`,
      apply: (p) => ({
        ...p,
        revision: m,
        luts: d && !p.luts.some((v) => v.id === d.id) ? [...p.luts, d] : p.luts,
        nodeGraphs: p.nodeGraphs.map(
          (v) => v.id !== e ? v : {
            ...v,
            nodes: v.nodes.map(
              (k) => k.id === t && k.kind === "lut_3d" ? {
                ...k,
                params: { lutId: s, intensity: n }
              } : k
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, t, s) {
    const n = this.history.current.nodeGraphs.find((d) => d.id === e), a = n?.nodes.find((d) => d.id === t);
    if (!n || !a)
      return !1;
    const l = s ?? !a.enabled;
    if (l === a.enabled)
      return !1;
    const c = this.allocateNextRevision();
    return this.history.execute({
      label: `${l ? "Enable" : "Bypass"} pass ${t}`,
      apply: (d) => ({
        ...d,
        revision: c,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (p) => p.id === t ? { ...p, enabled: l } : p
            )
          }
        )
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, t = {}) {
    return Ho(this.getAuthoritativeProject(), e, {
      ...t,
      provider: this.exportProvider
    });
  }
  planExport(e, t = {}) {
    const s = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${s.exportManifests.length + 1}`, a = _d(
      { ...s, revision: i },
      e,
      {
        ...t,
        id: n,
        provider: this.exportProvider
      }
    ), l = Ho(
      {
        ...s,
        revision: i,
        exportManifests: [...s.exportManifests, a]
      },
      e,
      {
        ...t,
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
    const t = e.trim();
    if (!t || t === this.history.current.name)
      return !1;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${t}」`,
      apply: (n) => ({
        ...n,
        name: t,
        revision: s,
        updatedAt: i
      })
    }), this.publishedRevision = s, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const t = this.getAuthoritativeProject(), s = Jc(t, e);
    if (!s.ok)
      return this.lastTimelineError = s.message, this.emit(), s;
    const n = s.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), l = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", c = Ge[l], d = {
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
          (x) => x.patchId !== n.patchId
        ), y = (v.botPresence ?? []).filter(
          (x) => x.botId !== m.botId
        ), f = (v.botActions ?? []).slice(-49);
        return {
          ...v,
          revision: p,
          updatedAt: a,
          pendingBotPatches: [...k, n],
          botPresence: [...y, m],
          botActions: [...f, d],
          ...v.orcaConnection ? {
            orcaConnection: {
              ...v.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: a
            }
          } : {}
        };
      }
    }), this.publishedRevision = p, this.lastTimelineError = null, this.emit(), s;
  }
  acceptBotPatch(e) {
    const t = this.getAuthoritativeProject(), s = (t.pendingBotPatches ?? []).find(
      (k) => k.patchId === e
    );
    if (!s)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...s,
      mode: "human_confirmed_apply",
      expectedRevision: t.revision
    };
    let a;
    try {
      a = Xc(t, n, {
        timestamp: i
      });
    } catch (k) {
      const y = k instanceof Error ? k.message : String(k);
      return this.lastTimelineError = y, this.emit(), { ok: !1, error: y };
    }
    const l = s.authorBotId === "director-bot" || s.authorBotId === "visual-grade-bot" || s.authorBotId === "audio-beat-bot" || s.authorBotId === "edit-export-bot" ? s.authorBotId : "director-bot", c = Ge[l], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: s.authorBotId,
      role: l,
      targetAnchor: s.targetAnchor ?? c.defaultAnchor,
      summaryZh: `已采纳：${s.summaryZh ?? c.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), p = a.pendingBotPatches ?? [], v = {
      ...a,
      revision: m,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (k) => k.botId === s.authorBotId ? {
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
      label: `采纳 Bot 提案：${s.summaryZh ?? e}`,
      apply: () => v
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((n) => n.patchId === e))
      return !1;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (n) => ({
        ...n,
        revision: s,
        updatedAt: i,
        pendingBotPatches: (n.pendingBotPatches ?? []).filter(
          (a) => a.patchId !== e
        )
      })
    }), this.publishedRevision = s, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const t = this.getAuthoritativeProject(), s = (t.pendingBotPatches ?? []).find(
      (c) => c.patchId === e
    );
    if (!s) return null;
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${s.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
      ...s,
      patchId: n,
      expectedRevision: t.revision,
      mode: "propose_only",
      ...s.gradeParams ? {
        gradeParams: {
          ...s.gradeParams,
          temperature: Math.max(
            -1,
            Math.min(1, (s.gradeParams.temperature ?? 0.25) + 0.1)
          ),
          contrast: Math.max(
            0.5,
            Math.min(1.5, (s.gradeParams.contrast ?? 1.08) + 0.04)
          )
        }
      } : {},
      summaryZh: `${s.summaryZh ?? "优化提案"}（重算精修版）`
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
  setBotPresence(e, t) {
    const s = e.map(
      (l) => Yc.parse(l)
    ), i = t ? el.parse(t) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (l) => ({
        ...l,
        revision: n,
        updatedAt: a,
        botPresence: s,
        ...i ? {
          botActions: [
            ...(l.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, t = !0) {
    const s = this.getAuthoritativeProject(), i = s.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = tl.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), l = (c) => c.id === s.id ? { ...c, revision: a, orcaConnection: {
      ...n,
      ...c.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : c;
    t ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: l }) : this.history.patchSnapshots(l), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const t = sl.parse(e), s = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${t.status})`,
      apply: (i) => ({
        ...i,
        revision: s,
        githubBinding: t
      })
    }), this.publishedRevision = s, this.emit();
  }
  /**
   * Executes the real 0-MCP local 4-Bot 15s brand promo pipeline (`<= 10s`).
   * Emits live `botPresence` and `botActions` across all 4 canonical Bot roles,
   * populates playable timeline clips + WebGPU grade + audio beat markers, and
   * queues ready-to-compare Bot proposals in the Proposal Inbox.
   */
  async runFourBotDemoPipeline(e) {
    const t = Date.now(), s = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (s === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : s === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: s === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: s === "tech-unboxing-15s" ? 128 : 120
    });
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), l = n.tracks.find((y) => y.kind === "video")?.clips ?? [], c = l[1]?.id ?? l[0]?.id ?? "clip_hero", d = l[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Ge["director-bot"].displayNameZh,
        colorHex: Ge["director-bot"].colorHex,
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
        displayNameZh: Ge["visual-grade-bot"].displayNameZh,
        colorHex: Ge["visual-grade-bot"].colorHex,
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
        displayNameZh: Ge["audio-beat-bot"].displayNameZh,
        colorHex: Ge["audio-beat-bot"].colorHex,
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
        displayNameZh: Ge["edit-export-bot"].displayNameZh,
        colorHex: Ge["edit-export-bot"].colorHex,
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
      apply: (y) => ({
        ...y,
        name: s === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : s === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: v,
        updatedAt: a,
        botPresence: m,
        botActions: [...(y.botActions ?? []).slice(-46), ...p],
        pendingBotPatches: k
      })
    }), this.publishedRevision = v, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - t,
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
    const t = e.trim();
    if (!t)
      return {
        ok: !1,
        kind: "bot_patch",
        summaryZh: "请输入想要 Bot 调整的指令",
        error: "EMPTY_INSTRUCTION"
      };
    const s = t.toLowerCase();
    if (s.includes("github") || t.includes("提交") || t.includes("备份") || t.includes("分支") || s.includes("pr") || t.includes("评审") || s.includes("commit") || s.includes("push")) {
      const c = t.includes("分支") || s.includes("branch") ? "create_variant_branch" : s.includes("pr") || t.includes("评审") ? "open_review_pr" : t.includes("初始化") || t.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: c,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${c}）`
      };
    }
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (t.includes("暖") || t.includes("冷") || t.includes("亮") || t.includes("暗") || t.includes("调色") || t.includes("电影") || t.includes("对比") || t.includes("饱和") || s.includes("warm") || s.includes("cool") || s.includes("color") || s.includes("grade")) {
      const c = t.includes("冷") || s.includes("cool"), d = t.includes("亮") || s.includes("bright");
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
        summaryZh: `调色方案：${t}`,
        targetAnchor: "zone:preview"
      };
    } else if (t.includes("节拍") || t.includes("卡点") || t.includes("重拍") || t.includes("副歌") || t.includes("配音") || t.includes("人声") || t.includes("音频") || t.includes("背景") || s.includes("beat") || s.includes("audio") || s.includes("voice"))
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
        summaryZh: `节拍与混音方案：${t}`,
        targetAnchor: "track:A1"
      };
    else if (t.includes("字幕") || t.includes("标题") || t.includes("片头") || t.includes("片尾") || t.includes("模板") || s.includes("subtitle") || s.includes("caption") || s.includes("title"))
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
              text: t.length > 28 ? `${t.slice(0, 28)}…` : t,
              startSec: 0,
              durationSec: 4
            }
          }
        ],
        summaryZh: `字幕与标版方案：${t}`,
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
        summaryZh: `镜头节奏方案：${t}`,
        targetAnchor: c ? `clip:${c.id}` : "track:V1"
      };
    }
    const l = this.proposeBotPatch({
      schemaVersion: ol,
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
    const t = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(t, {
        preserveLocalTracks: !0
      });
    } catch (s) {
      console.error("[WorkbenchStore] failed to flush buffered external sync:", s), this.emit();
    }
    return e.length;
  }
  /**
   * Merges an external `.ovs.json` update (e.g. from Orca Bots Live Sync) while
   * preserving non-conflicting concurrent local edits to distinct entity IDs.
   * Buffers automatically during active human timeline drag/trim transactions.
   */
  mergeExternalProjectDocument(e) {
    const t = qt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(t);
      return;
    }
    this.mergeExternalProjectDocumentInternal(t, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, t) {
    const s = this.getAuthoritativeProject(), i = /* @__PURE__ */ new Map();
    for (const y of s.pendingBotPatches ?? [])
      i.set(y.patchId, y);
    for (const y of e.pendingBotPatches ?? [])
      i.set(y.patchId, y);
    const n = /* @__PURE__ */ new Map();
    for (const y of s.botPresence ?? [])
      n.set(y.botId, y);
    for (const y of e.botPresence ?? [])
      n.set(y.botId, y);
    const a = /* @__PURE__ */ new Map();
    for (const y of s.botActions ?? [])
      a.set(y.id, y);
    for (const y of e.botActions ?? [])
      a.set(y.id, y);
    const l = this.adoptedExternalProposalIds.get(s.id), c = new Map(
      (s.pendingTimelineProposals ?? []).map((y) => [y.proposalId, y])
    );
    for (const y of e.pendingTimelineProposals ?? [])
      l?.has(y.proposalId) || c.set(y.proposalId, y);
    const d = new Map(
      (s.pendingNeedsMeCards ?? []).map((y) => [y.decisionId, y])
    );
    for (const y of e.pendingNeedsMeCards ?? [])
      d.set(y.decisionId, y);
    const m = t.preserveLocalTracks ? s.tracks : e.tracks.map((y) => {
      const f = s.tracks.find((P) => P.id === y.id);
      if (!f) return y;
      const x = new Set(y.clips.map((P) => P.id)), A = f.clips.filter(
        (P) => !x.has(P.id)
      );
      return A.length === 0 ? y : {
        ...y,
        clips: [...y.clips, ...A]
      };
    }), p = Math.max(e.revision, this.publishedRevision) + 1, v = qt.parse({
      ...t.preserveLocalTracks ? s : e,
      revision: p,
      tracks: m,
      botPresence: Array.from(n.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(d.values()),
      ...e.orcaConnection ?? s.orcaConnection ? {
        orcaConnection: {
          ...s.orcaConnection ?? {},
          ...e.orcaConnection ?? {},
          lastSyncAtIso: (/* @__PURE__ */ new Date()).toISOString()
        }
      } : {},
      ...e.githubBinding ?? s.githubBinding ? {
        githubBinding: e.githubBinding ?? s.githubBinding
      } : {}
    });
    if (!this.hasMeaningfulExternalSyncDiff(s, v)) {
      t.preserveLocalTracks || (this.liveProjectBaseline = v), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(s, v) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${p}`,
      apply: () => v
    }) : this.history.patchSnapshots((y) => y === s ? v : y), this.publishedRevision = p, this.lastTimelineError = null, t.preserveLocalTracks || (this.liveProjectBaseline = v, this.projectLoadEpoch++, this.projectChatEpoch++);
    const k = _o(s, v);
    k && this.choreographer.startChoreography(k, void 0, !1), this.syncChoreographerLiveState(v), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return nl(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const t = this.getAuthoritativeProject(), s = il(t, e);
    return s.ok && (this.history.execute({
      label: `收到时间线提案：${s.proposal.actionBubbleZh}`,
      apply: () => ({
        ...s.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), s;
  }
  applyTimelineEditProposal(e, t = "human-workbench") {
    const s = this.getAuthoritativeProject(), i = typeof t == "string" ? { actor: t, needsMeApproved: !1 } : {
      actor: t.actor ?? "human-workbench",
      needsMeApproved: t.needsMeApproved ?? !1,
      approvedDecisionId: t.approvedDecisionId
    }, n = al(s, {
      proposalId: e,
      expectedRevision: s.revision,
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
    let c = this.adoptedExternalProposalIds.get(s.id);
    return c || (c = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(s.id, c)), c.add(e), l.selectedClipId !== s.selectedClipId && (this.selectedClipId = l.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...n,
      appliedRevision: a,
      project: l
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const t = this.adoptedExternalProposalIds.get(e.id), s = [...e.pendingTimelineProposals ?? []];
    for (const i of s)
      t?.has(i.proposalId) || i.requiresNeedsMe || i.appliedToMainTrack || i.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(i.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const s = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (n) => n.proposalId === e
    );
    if (!s) return !1;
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
          (a) => a.decisionId !== s.needsMeDecisionId && a.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = i, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, t) {
    const s = rl.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[s],
      apply: (m) => ({
        ...m,
        revision: i,
        updatedAt: n,
        permissionMode: s
      })
    }), this.publishedRevision = i, this.emit(), !(s === "generate_without_asking" || s === "auto_execute"))
      return t?.syncPermissionMode ? Promise.resolve(t.syncPermissionMode(s)).then(() => {
      }) : Promise.resolve();
    const l = this.getAuthoritativeProject().id, c = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(l, c)) return !1;
        const v = this.getAuthoritativeProject().permissionMode;
        return v === "generate_without_asking" || v === "auto_execute";
      };
      if (!m() || (t?.syncPermissionMode && await Promise.resolve(t.syncPermissionMode(s)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const p = [...this.getCollaborationRoom().messages];
      for (const v of p) {
        if (!m()) break;
        const k = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === v.messageId
        ), y = k?.turnTrace?.actionExecution;
        if (!k || !y || (k.messageId.startsWith("msg_orca_history_") || k.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(l)?.has(k.messageId)) continue;
        if ((y.pendingMediaAuthorizations?.length ?? 0) > 0 && t?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          k.messageId,
          t,
          m
        ), !m()) break;
        const x = this.getCollaborationRoom().messages.find(
          (P) => P.messageId === v.messageId
        ), A = x?.turnTrace?.actionExecution;
        if (x && A?.pendingActions && et(A) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(l, A.batchKey),
          x
        ) && (!A.pendingActions.some(
          (O) => O.type === "import_local_media"
        ) || t?.importMedia || t?.prepareMedia))
          try {
            await this.applyChatActions(
              x,
              A,
              A.pendingActions,
              t?.importMedia,
              t?.prepareMedia,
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
  async drainPendingMediaAuthorizationsForMessage(e, t, s) {
    if (!t.prepareMedia) return;
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    if (!n || !a || !a.pendingMediaAuthorizations?.length) return;
    const l = this.collectMessageBatchLockKeys(i.id, n, a.batchKey);
    if (this.tryAcquireBatchLocks(l))
      try {
        const c = [...a.pendingMediaAuthorizations ?? []];
        for (const d of c) {
          if (!s()) break;
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((y) => y.messageId === e), p = m?.turnTrace?.actionExecution;
          if (!m || !p || !p.pendingMediaAuthorizations?.some((y) => y.requestId === d.requestId))
            continue;
          const v = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, k = (y, f = !0) => {
            const x = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p, O = f ? (P.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : P.pendingMediaAuthorizations ?? [], w = (P.pendingActions?.length ?? 0) + O.length;
            this.commitChatActions(x, A, {
              ...P,
              pendingMediaAuthorizations: O,
              proposalCount: w,
              skippedCount: P.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...P.warnings ?? [], y])],
              status: P.appliedCount > 0 ? "applied" : w > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const y = await t.prepareMedia(v, p.batchKey).catch((f) => ({
              error: f instanceof Error ? f.message : "无法核验本机素材。"
            }));
            if (!s()) break;
            if ("error" in y) {
              k(y.error, !0);
              continue;
            }
            if ("ready" in y && y.ready && t.importMedia) {
              const f = await t.importMedia(y.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!s()) break;
              if (!f.ok) {
                k(f.error, !0);
                continue;
              }
              const x = this.getAuthoritativeProject(), A = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? x.collaborationRoom?.messages.find((u) => u.messageId === m.messageId) ?? m, P = A.turnTrace?.actionExecution ?? p;
              if (!P.pendingMediaAuthorizations?.some((u) => u.requestId === d.requestId))
                continue;
              const O = Eo(
                x,
                [{ action: { ...v, filePath: y.filePath }, media: f.media }],
                d.requestId
              ), w = dt(O.project);
              if (!O.appliedCount || !w.valid) {
                k(
                  O.warnings[0] ?? w.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (P.pendingMediaAuthorizations ?? []).filter(
                (u) => u.requestId !== d.requestId
              ), j = (P.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(O.project, A, {
                ...P,
                pendingMediaAuthorizations: H,
                proposalCount: j,
                appliedCount: P.appliedCount + O.appliedCount,
                summaryZh: O.summaryZh,
                status: "applied"
              });
            }
          } catch (y) {
            s() && k(y instanceof Error ? y.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(l);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((s) => s.entryId === e.entryId)) return;
    const t = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (s) => ({
        ...s,
        revision: t,
        updatedAt: e.createdAtIso,
        costLedger: [...s.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(s.cycleSpentUsd ?? 0, qn(s.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = t, this.emit();
  }
  updateBudgetGuard(e) {
    const t = this.getAuthoritativeProject(), s = cl.parse({
      ...t.budgetGuard ?? ll,
      ...e,
      autoFallbackToAskOnCap: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${s.runCostCapUsd.toFixed(2)} / $${s.projectCostCapUsd.toFixed(2)} / $${s.cycleCostCapUsd.toFixed(2)})`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        budgetGuard: s
      })
    }), this.publishedRevision = i, this.emit(), s;
  }
  updateModelPoolConfig(e) {
    const t = this.getAuthoritativeProject(), s = dl.parse({
      ...t.modelPoolConfig ?? Lo,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${s.enabledModelIds.length} 个云端模型）`,
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        modelPoolConfig: s
      })
    }), this.publishedRevision = i, this.emit(), s;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const s = this.getAuthoritativeProject().modelPoolConfig ?? Lo;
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
      (n) => ul({
        ...n,
        modelPool: s,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const t = this.getAuthoritativeProject(), s = pl.parse({
      ...t.autoApprovePolicy ?? hl,
      ...e
    }), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: s.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (a) => ({
        ...a,
        revision: i,
        updatedAt: n,
        autoApprovePolicy: s
      })
    }), this.publishedRevision = i, this.emit(), s;
  }
  planExecution(e) {
    const t = this.getAuthoritativeProject(), s = ml(t, e);
    if (this.activeExecutionPlan = s.proposal, this.executionRequests = e.steps, s.needsMeCard) {
      const i = s.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), l = qt.parse({
        ...t,
        revision: n,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(t.pendingNeedsMeCards ?? []).filter(
            (c) => c.decisionId !== i.decisionId && c.planId !== s.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...s.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${s.proposal.planId})`,
        apply: () => l
      }), this.publishedRevision = n, this.emit(), {
        ...s,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), s;
  }
  approveExecutionPlan(e) {
    const t = this.getAuthoritativeProject(), s = Qn(t, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!s.ok) {
      if (s.replannedProposal && (this.activeExecutionPlan = s.replannedProposal), s.needsMeCard) {
        const p = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${s.code})`,
          apply: (v) => ({
            ...v,
            revision: p,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(v.pendingNeedsMeCards ?? []).filter(
                (k) => k.planId !== e.plan.planId
              ),
              s.needsMeCard
            ]
          })
        }), this.publishedRevision = p;
      }
      return this.emit(), s;
    }
    if (s.cancelled) {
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
      }), this.publishedRevision = p, this.emit(), s;
    }
    const n = this.allocateNextRevision(), a = {
      ...t,
      revision: n,
      updatedAt: i,
      ...s.updatedBudgetGuard ? { budgetGuard: s.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (t.pendingNeedsMeCards ?? []).filter(
        (p) => p.planId !== e.plan.planId
      )
    }, l = {
      ...s.approvedPlan,
      baseRevision: n
    }, c = Qn(a, {
      plan: l,
      action: "approve_plan",
      timestampIso: i
    }), d = c.ok && !c.cancelled ? c.approvedPlan : l, m = c.ok && !c.cancelled ? c.approvalToken : s.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = n, this.emit(), {
      ...s,
      approvedPlan: d,
      approvalToken: m
    };
  }
  async executeActivePlanDemo(e = {}) {
    return this.executeActivePlan(async (t) => e.simulateFailureStepId && t.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
      ok: !0,
      actualCostUsd: t.estimatedCostUsd,
      outputUri: `ovs://generated/${t.stepId}_${t.inputFingerprintSha256.slice(0, 8)}.mov`
    });
  }
  async executeActivePlanWithFal(e) {
    const t = this.executionRequests, s = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = s.get(n.stepId) ?? e(n, t.find((d) => d.stepId === n.stepId));
      s.set(n.stepId, a);
      const { result: l, ledger: c } = await a;
      return c && i.set(n.stepId, c), l;
    }, i);
  }
  async executeActivePlan(e, t) {
    if (!this.activeExecutionPlan) return null;
    const s = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await gl(i, s, {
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
      (p) => p.planId !== s.planId
    ), m = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (p) => ({
        ...p,
        revision: a,
        updatedAt: l,
        permissionMode: n.nextPermissionMode,
        costLedger: [...p.costLedger ?? [], ...n.newLedgerEntries.map((v) => t?.get(v.stepId) ?? v)],
        cycleSpentUsd: Number(
          (Math.max(
            p.cycleSpentUsd ?? 0,
            qn(p.costLedger)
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
    const e = this.getAuthoritativeProject(), t = (/* @__PURE__ */ new Date()).toISOString(), s = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: To({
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
        cachedAtIso: t
      },
      {
        stepId: "step_clip_02",
        targetClipIds: ["clip_hero"],
        fingerprintSha256: To({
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
        cachedAtIso: t
      },
      {
        stepId: "step_audio_bgm",
        targetClipIds: ["clip_bgm_01"],
        fingerprintSha256: To({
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
        cachedAtIso: t
      }
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: t,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: s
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
  triggerMultiBotConflict(e, t = {}) {
    const s = this.getAuthoritativeProject(), i = (s.conflictSessions ?? []).find(
      (p) => p.status === "open" || p.status === "escalated_manual"
    ), n = i && e.length === 1 ? fl(s, i, e[0], t) : vl(s, e, t), a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), c = {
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
      ...(s.conflictSessions ?? []).filter(
        (p) => p.conflictId !== c.conflictId
      ),
      c
    ], m = [
      ...(s.pendingNeedsMeCards ?? []).filter(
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
    const e = this.getAuthoritativeProject(), t = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", s = {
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
      targetAnchor: `clip:${t}`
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
          clipId: t,
          payload: { toleranceSec: 1.2 }
        }
      ],
      summaryZh: "音频节拍 Bot：副歌重拍精准卡点与人声压低背景乐",
      targetAnchor: `clip:${t}`
    };
    return this.triggerMultiBotConflict([s, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const t = this.getAuthoritativeProject(), s = bl(t, e);
    if (!s.ok) {
      if (s.needsMeCard) {
        const c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${s.code})`,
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
              s.needsMeCard
            ]
          })
        }), this.publishedRevision = c, this.emit();
      }
      return s;
    }
    const i = this.allocateNextRevision(), n = i === s.project.revision ? s.project.conflictAuditLog : (s.project.conflictAuditLog ?? []).map(
      (c) => c.auditId === s.auditRecord.auditId ? Object.freeze({ ...c, appliedRevision: i }) : c
    ), a = {
      ...s.project,
      revision: i,
      conflictAuditLog: n
    }, l = n?.[n.length - 1] ?? s.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${s.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...s,
      auditRecord: l,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const t = this.getAuthoritativeProject(), s = yl(t, e);
    if (!s.ok)
      return s;
    const i = this.allocateNextRevision(), n = {
      ...s.project,
      revision: i
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => n
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...s,
      project: n
    };
  }
  upsertPendingNeedsMeCard(e) {
    const t = Il.parse(e), s = this.getAuthoritativeProject(), i = s.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === t.decisionId), a = n >= 0 ? i.map((m, p) => p === n ? t : m) : [...i, t], l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), d = s.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: l,
      updatedAt: c,
      pendingNeedsMeCards: a
    }), this.publishedRevision = l, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const t = this.getAuthoritativeProject();
    if (!(t.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = t.id;
    this.history.patchSnapshots((a) => a.id !== n ? a : {
      ...a,
      revision: s,
      updatedAt: i,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (l) => l.decisionId !== e
      )
    }), this.publishedRevision = s, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((n) => n.decisionId === e))
      return;
    const s = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (n) => ({
        ...n,
        revision: s,
        updatedAt: i,
        pendingNeedsMeCards: (n.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== e
        )
      })
    }), this.publishedRevision = s, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const t = this.getAuthoritativeProject();
    return t.collaborationRoom ? t.collaborationRoom : It(
      e.length > 0 ? e : wt(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, t) {
    const s = this.getAuthoritativeProject(), i = s.collaborationRoom ?? It(
      wt(s.defaultResponderBotId),
      [],
      s.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: t?.roomMode ?? i.roomMode,
      linkedBotIds: t?.linkedBotIds ? [...t.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((c) => c.id === s.id ? {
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
    const t = Array.isArray(e) ? e : [];
    this.discoveredBots = t;
    const s = this.getAuthoritativeProject(), i = s.collaborationRoom, n = { ...It(
      t,
      i?.messages,
      i?.defaultResponderBotId ?? s.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: l } = n, c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === s.id ? {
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
  markTerminalHistoryPaired(e, t) {
    let s = this.pairedTerminalHistoryIds.get(e);
    s || (s = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, s)), s.add(t);
  }
  isTerminalHistoryMessagePaired(e, t) {
    return this.pairedTerminalHistoryIds.get(e)?.has(t) ?? !1;
  }
  recordMessageActionPayload(e, t, s) {
    if (!s) return;
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(t, s);
  }
  getMessageActionPayload(e, t, s) {
    const i = s?.get(t.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(t.messageId);
    if (n) return n;
    const a = Ls(t.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (t.senderType === "bot")
      return Ls(Ds(t.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, t, s, i = !1) {
    if (!Xe(s) || s.senderType !== "bot")
      return;
    const n = s.turnTrace?.startedAtMs ?? (Date.parse(s.createdAtIso) || 0), a = bt(s), l = s.turnTrace?.turnId, c = this.pairedTerminalHistoryIds.get(e), d = i ? Os(
      s.senderType,
      s.senderId,
      Ds(s.content).displayText || s.content
    ) : void 0, m = t.filter((p) => {
      if (p.messageId === s.messageId || c?.has(p.messageId) || p.senderType !== "bot" || p.senderId !== s.senderId || yt(p) || Xe(p) || !Oo(p)) return !1;
      const v = p.turnTrace?.turnId;
      if (!!(v && !v.startsWith("side_") && !v.startsWith("msg_orca_history_"))) {
        if (v !== l) return !1;
      } else if (!hs(a, bt(p)) || i && d && Os(
        p.senderType,
        p.senderId,
        Ds(p.content).displayText || p.content
      ) !== d)
        return !1;
      return (Date.parse(p.createdAtIso) || 0) >= n - Bt;
    });
    if (m.length !== 0)
      return m.find((p) => (Date.parse(p.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, t = [], s = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(t);
    const i = e.map((p) => vt.parse(p)), n = this.getCollaborationRoom(t), a = this.getAuthoritativeProject().id, l = [];
    for (const p of i) {
      if (Xe(p) && p.turnTrace?.state === "working") {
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
            fromBatchKey: Ye(p),
            toBatchKey: Ye(v)
          }]);
          continue;
        }
      }
      l.push(p);
    }
    if (l.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), this.getCollaborationRoom(t);
    const c = {
      ...n,
      messages: [...n.messages, ...l]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return s ? this.history.execute({
      label: "追加协作消息",
      apply: (p) => ({
        ...p,
        revision: d,
        updatedAt: m,
        collaborationRoom: c
      })
    }) : this.history.patchSnapshots((p) => {
      if (p.id !== a) return p;
      const v = p.collaborationRoom ?? It(t, [], p.defaultResponderBotId);
      return {
        ...p,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...v, messages: [...v.messages, ...l] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), c;
  }
  setTeamLiveStatus(e) {
    const t = (s) => s.map(({ botId: i, state: n, activeSummary: a, activeChatId: l, activeSessionCount: c, lastActivityAtIso: d }) => ({
      botId: i,
      state: n,
      activeSummary: a,
      activeChatId: l,
      activeSessionCount: c,
      hasActivityIso: !!d
    }));
    JSON.stringify(t(this.teamLiveStatus)) !== JSON.stringify(t(e)) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, t) {
    const s = this.getAuthoritativeProject().collaborationRoom;
    if (!s) return;
    const i = s.messages.find((c) => c.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, a = this.convergedMessageTargets.get(n);
    if (!a) return;
    let l = a.get(e) ?? (t ? a.get(`turn:${t}`) : void 0);
    for (let c = 0; c < 4 && l; c += 1) {
      const d = s.messages.find((m) => m.messageId === l);
      if (d) return d;
      l = a.get(l);
    }
  }
  recordConvergedLinks(e, t) {
    if (t.length === 0) return;
    let s = this.convergedMessageTargets.get(e);
    s || (s = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, s));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (a, l) => {
      if (!a || !l || a === l) return;
      let c = i.get(a);
      c || (c = /* @__PURE__ */ new Set(), i.set(a, c)), c.add(l);
      let d = i.get(l);
      d || (d = /* @__PURE__ */ new Set(), i.set(l, d)), d.add(a);
    };
    for (const a of t)
      s.set(a.fromId, a.toId), a.fromTurnId && !a.fromTurnId.startsWith("side_") && !a.fromTurnId.startsWith("msg_orca_history_") && s.set(`turn:${a.fromTurnId}`, a.toId), n(a.fromBatchKey, a.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...t) {
    const s = /* @__PURE__ */ new Set(), i = [];
    for (const a of t)
      a && !s.has(a) && (s.add(a), i.push(a));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const a = i.shift(), l = n?.get(a);
      if (l)
        for (const c of l)
          s.has(c) || (s.add(c), i.push(c));
    }
    return [...s];
  }
  isConvergedBatchSettled(e, t, s) {
    if (t.some((c) => this.chatBatchReceipts.get(e.id, c) === "settled"))
      return !0;
    const i = s?.turnTrace?.actionExecution, n = i?.status, a = et(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !a)
      return !0;
    const l = e.collaborationRoom?.executedActionBatchKeys;
    return !!(l?.length && n !== "proposed" && !a && t.some((c) => l.includes(c)));
  }
  async mergeOrcaGroupHistory(e, t) {
    const s = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = s.tracks.flatMap(
      (C) => C.clips.map((N) => N.mediaRef.uri)
    ), a = (C) => C.messageId.startsWith("msg_orca_history_") || !!C.turnTrace?.turnId?.startsWith("msg_orca_history_"), l = (C) => {
      if (this.pairedTerminalHistoryIds.get(s.id)?.has(C.messageId))
        return !0;
      if (C.senderType !== "bot" || !C.content.trim()) return !1;
      const N = C.turnTrace?.state;
      if (!(N === void 0 || N === "done" || N === "blocked" || N === "interrupted")) return !1;
      const G = bt(C), W = Date.parse(C.createdAtIso) || 0, Q = C.turnTrace?.turnId, de = !!(Q && !Q.startsWith("side_") && !Q.startsWith("msg_orca_history_"));
      return i.messages.some((te) => {
        if (te.senderType !== "bot" || te.senderId !== C.senderId || !Xe(te)) return !1;
        const he = bt(te), oe = te.turnTrace?.startedAtMs ?? (Date.parse(te.createdAtIso) || 0);
        if (te.turnTrace?.state === "working")
          return de ? Q === te.turnTrace?.turnId : hs(he, G) && oe <= W + Bt;
        if (te.turnTrace?.state === "done") {
          const q = te.turnTrace.completedAtMs ?? (Date.parse(te.createdAtIso) || oe);
          return hs(he, G) && oe <= W + Bt && W <= q + hi;
        }
        return !1;
      });
    }, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const C of e) {
      C.turnTrace?.turnId && c.set(C.messageId, C.turnTrace.turnId);
      const N = C.senderType === "bot" ? "assistant" : C.senderType, F = N === "assistant" ? Mo(N, C.content) : null, G = !!(C.readOnlySideChat || C.turnTrace?.turnId?.startsWith("side_")), W = !a(C) || l(C), Q = !G && W && F && F.actions.length === 0 && F.warnings.length === 0 ? Ro(F.content, {
        permissionMode: s.permissionMode,
        existingUris: n
      }) : [], de = C.turnTrace?.actionExecution?.pendingActions?.length ? C.turnTrace.actionExecution.pendingActions : F?.actions.length ? F.actions : Q, te = Ls(de);
      te && d.set(C.messageId, te);
    }
    const m = e.flatMap(({ turnTrace: C, ...N }) => {
      const F = N.senderType === "bot" ? "assistant" : N.senderType, G = N.orcaChatId ?? C?.orcaChatId, W = G ? { orcaChatId: G } : {}, Q = {
        ...G ? { orcaChatId: G } : {},
        ...C?.orcaChatEnvironment ? { orcaChatEnvironment: C.orcaChatEnvironment } : {}
      };
      if (!!(N.readOnlySideChat || C?.turnId?.startsWith("side_"))) {
        const q = Mo(F, N.content)?.content?.trim();
        if (!q) return [];
        const re = C ? {
          turnId: C.turnId,
          state: C.state,
          toolCalls: C.toolCalls,
          ...Q
        } : void 0;
        return [vt.parse({
          ...N,
          ...W,
          readOnlySideChat: !0,
          content: q,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if (F === "assistant" && t?.proposeActions) {
        const oe = Mo(F, N.content), q = C?.actionExecution?.pendingActions ?? oe?.actions ?? [], re = C?.actionExecution?.warnings ?? oe?.warnings ?? [], Te = { ...N, turnTrace: C }, Le = !a(Te) || l(Te), Oe = oe && Le && q.length === 0 && re.length === 0 ? Ro(oe.content, {
          permissionMode: s.permissionMode,
          existingUris: n
        }) : [], Be = q.length > 0 ? q : Oe;
        if (oe && (Be.length || re.length)) {
          const ut = {
            batchKey: Jt(N.messageId, N.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: Be.length,
            summaryZh: Be.length ? "待确认提案" : "未应用时间轴动作",
            status: Be.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: Be
          };
          return [vt.parse({
            ...N,
            ...W,
            roomMessageId: oe.roomMessageId ?? N.roomMessageId,
            content: oe.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: C?.turnId ?? N.messageId,
              state: C?.state ?? "done",
              toolCalls: C?.toolCalls ?? [],
              ...Q,
              actionExecution: ut
            }
          })];
        }
      }
      const te = Cl(F, N.content);
      if (!te) return [];
      const he = !!(C && (G || C.state === "working"));
      return [vt.parse({
        ...N,
        ...W,
        ...te,
        ...he ? { turnTrace: { ...C, ...Q } } : {}
      })];
    });
    if (m.length === 0) return;
    const p = this.getAuthoritativeProject(), v = p.id, k = this.projectLoadEpoch, y = this.getCollaborationRoom(), f = (C) => {
      const N = this.getMessageActionPayload(v, C, d);
      return Os(
        C.senderType,
        C.senderId,
        N ? JSON.stringify([C.content, N]) : C.content
      );
    }, x = ({ senderType: C, senderId: N, content: F }) => Os(C, N, F), A = ({ senderType: C, senderId: N, roomMessageId: F }) => F && `${C}:${N}:${F.toLowerCase()}`, P = new Map(m.map((C) => [C.messageId, C])), O = new Map(y.messages.map((C) => [C.messageId, C])), w = y.messages.filter((C) => C.turnTrace?.state !== "working"), H = new Set(w.map(A)), j = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), L = (C, N, F) => {
      const G = C.get(N);
      G ? G.push(F) : C.set(N, [F]);
    };
    for (const C of w) {
      const N = f(C), F = x(C);
      if (L(j, N, C), L(u, F, C), !C.roomMessageId || C.readOnlySideChat) {
        const G = !!(C.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(v, C, d));
        G || L(Z, N, C), (C.readOnlySideChat || !G) && L(B, F, C);
      }
    }
    const U = (C, N) => {
      if (N.senderType !== "bot" || !N.content.trim() || N.senderId !== C.senderId) return !1;
      const F = bt(C), G = bt(N), W = C.turnTrace?.startedAtMs ?? (Date.parse(C.createdAtIso) || 0), Q = Date.parse(N.createdAtIso) || 0, de = yt(N), te = Oo(N);
      if (Xe(C)) {
        if (!te || de && (!F || G !== F)) return !1;
        const oe = N.messageId.startsWith("vg_bot_") ? N.messageId.slice(7) : void 0, q = N.turnTrace?.turnId ?? c.get(N.messageId) ?? oe;
        return q && !q.startsWith("side_") && !q.startsWith("msg_orca_history_") ? q === C.turnTrace?.turnId : hs(F, G) && W <= Q + Bt;
      }
      if (de) {
        if (!te && N.turnTrace?.state !== "working") return !1;
        const oe = !!(N.turnTrace?.turnId && N.turnTrace.turnId === C.turnTrace?.turnId);
        return (F && G ? F === G : !F && !G || oe) && W <= Q + Bt;
      }
      return te ? (!!(F && G) && F === G || x(N) === x(C)) && W <= Q + Bt : !1;
    }, le = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set(), ee = /* @__PURE__ */ new Set(), Me = /* @__PURE__ */ new Set(), Se = [], D = [];
    for (const C of m) {
      const N = O.get(C.messageId);
      if (N && N.turnTrace?.state !== "working") {
        ee.add(C.messageId);
        continue;
      }
      const F = A(C);
      if (F && H.has(F)) {
        ee.add(C.messageId);
        continue;
      }
      const G = Date.parse(C.createdAtIso) || 0, W = f(C), Q = x(C), de = this.getMessageActionPayload(v, C, d), te = F ? [
        ...Z.get(W) ?? [],
        ...de ? [] : B.get(Q) ?? []
      ] : [
        ...j.get(W) ?? [],
        ...C.readOnlySideChat ? u.get(Q) ?? [] : []
      ];
      if (te.length > 0) {
        const q = y.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || P.has(re.messageId) || Me.has(re.messageId) || !Xe(re) && !yt(re) || !U(re, C)) return !1;
          const Te = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return G < Te ? !1 : te.every((Le) => {
            const Oe = Le.turnTrace?.completedAtMs ?? (Date.parse(Le.createdAtIso) || 0);
            return Oe < Te && G > Oe || this.isTerminalHistoryMessagePaired(v, Le.messageId);
          });
        });
        if (!q) {
          ee.add(C.messageId);
          continue;
        }
        Me.add(q.messageId);
      }
      if (!Oo(C) || yt(C)) continue;
      const he = bt(C), oe = w.find((q) => {
        if (q.senderType !== "bot" || q.senderId !== C.senderId || yt(q) || q.turnTrace?.state !== "done" || !Xe(q) || q.roomMessageId && C.roomMessageId && q.roomMessageId.toLowerCase() !== C.roomMessageId.toLowerCase() || this.getMessageActionPayload(v, q, d) !== de) return !1;
        const Te = bt(q), Le = q.turnTrace.startedAtMs ?? (Date.parse(q.createdAtIso) || 0), Oe = q.turnTrace.completedAtMs ?? (Date.parse(q.createdAtIso) || Le);
        return x(q) !== Q || !hs(Te, he) || Le > G + Bt || G > Oe + hi ? !1 : !y.messages.some((Ee) => {
          if (Ee.senderType !== "bot" || Ee.turnTrace?.state !== "working" || P.has(Ee.messageId) || !Xe(Ee) && !yt(Ee)) return !1;
          const ut = Ee.turnTrace.startedAtMs ?? (Date.parse(Ee.createdAtIso) || 0);
          return ut > Oe && G >= ut && U(Ee, C);
        });
      });
      if (oe) {
        ve.add(C.messageId), ee.add(C.messageId), this.markTerminalHistoryPaired(v, C.messageId);
        const q = Ye(oe), re = Ye(C);
        D.push({
          fromId: C.messageId,
          fromTurnId: C.turnTrace?.turnId,
          toId: oe.messageId,
          toTurnId: oe.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: q
        }), this.isConvergedBatchSettled(p, [q], oe) && Se.push(re);
      }
    }
    const M = /* @__PURE__ */ new Set();
    for (const C of y.messages) {
      if (C.senderType !== "bot" || C.turnTrace?.state !== "working" || P.has(C.messageId)) continue;
      const N = Xe(C);
      if (!yt(C) && !N) continue;
      const F = C.turnTrace.startedAtMs ?? (Date.parse(C.createdAtIso) || 0), G = m.filter((Q) => {
        if (ee.has(Q.messageId)) return !1;
        if (N) {
          const de = Q.turnTrace?.turnId ?? c.get(Q.messageId);
          if (!!!(de && !de.startsWith("side_") && !de.startsWith("msg_orca_history_")) && M.has(Q.messageId))
            return !1;
        }
        return U(C, Q);
      }), W = G.find((Q) => (Date.parse(Q.createdAtIso) || 0) >= F) ?? G[0];
      W && (le.add(C.messageId), pe.add(W.messageId), this.markTerminalHistoryPaired(v, W.messageId), N && M.add(W.messageId), D.push({
        fromId: C.messageId,
        fromTurnId: C.turnTrace?.turnId,
        toId: W.messageId,
        toTurnId: W.turnTrace?.turnId,
        fromBatchKey: Ye(C),
        toBatchKey: Ye(W)
      }));
    }
    this.recordConvergedLinks(v, D);
    const z = le.size > 0 ? y.messages.filter((C) => !le.has(C.messageId)) : y.messages, Re = new Map(z.map((C) => [C.messageId, C])), xe = new Set(z.map(({ messageId: C }) => C)), Pe = new Set(z.map(A)), Ke = new Set(z.map(f)), De = new Set(z.map(x)), Ve = new Set(
      z.flatMap((C) => {
        if (C.roomMessageId && !C.readOnlySideChat) return [];
        if (!!(C.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(v, C, d)) && !C.readOnlySideChat) return [];
        const F = [f(C)];
        return C.readOnlySideChat && F.push(x(C)), F;
      })
    ), ye = /* @__PURE__ */ new Map(), ts = m.filter((C) => {
      if (ve.has(C.messageId)) return !1;
      const N = Re.get(C.messageId);
      if (N)
        return (N.turnTrace?.state !== C.turnTrace?.state || N.content !== C.content || N.orcaChatId !== C.orcaChatId) && ye.set(C.messageId, C), !1;
      const F = A(C), G = f(C), W = x(C), Q = !!this.getMessageActionPayload(v, C, d), de = pe.has(C.messageId);
      return xe.has(C.messageId) || F && Pe.has(F) || !de && (F ? Ve.has(G) || !Q && Ve.has(W) : Ke.has(G) || C.readOnlySideChat && De.has(W)) ? !1 : (xe.add(C.messageId), Pe.add(F), Ke.add(G), De.add(W), (!F || C.readOnlySideChat) && (Ve.add(G), C.readOnlySideChat && Ve.add(W)), !0);
    });
    for (const C of [...ts, ...ye.values()])
      this.recordMessageActionPayload(
        v,
        C.messageId,
        this.getMessageActionPayload(v, C, d)
      );
    if (ts.length || ye.size > 0 || le.size > 0 || Se.length > 0) {
      const C = this.allocateNextRevision(), N = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((F) => {
        if (F.id !== v) return F;
        const G = F.collaborationRoom ?? It(
          wt(F.defaultResponderBotId),
          [],
          F.defaultResponderBotId
        ), W = le.size > 0 ? G.messages.filter((he) => !le.has(he.messageId)) : G.messages, de = [...ye.size > 0 ? W.map((he) => ye.get(he.messageId) ?? he) : W, ...ts].map((he) => ({
          message: he,
          timestamp: Date.parse(he.createdAtIso) || 0
        }));
        de.sort((he, oe) => he.timestamp - oe.timestamp);
        const te = Se.length > 0 ? [.../* @__PURE__ */ new Set([...G.executedActionBatchKeys ?? [], ...Se])] : G.executedActionBatchKeys;
        return {
          ...F,
          revision: C,
          updatedAt: N,
          collaborationRoom: {
            ...G,
            ...te ? { executedActionBatchKeys: te } : {},
            messages: de.map(({ message: he }) => he)
          }
        };
      }), Se.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = C, this.syncChoreographerLiveState(), this.emit();
    }
    if (!t?.prepareMedia && !t?.importMedia) return;
    const bs = () => this.isCurrentProject(v, k) && (t.isCurrent?.() ?? !0);
    for (const { messageId: C, turnTrace: N, readOnlySideChat: F } of m) {
      if (!bs()) break;
      if (F || N?.turnId?.startsWith("side_") || !et(N?.actionExecution)) continue;
      const W = this.getCollaborationRoom().messages.find((Te) => Te.messageId === C);
      if (!W) continue;
      const Q = W.turnTrace?.actionExecution;
      if (!et(Q) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(v, Q?.batchKey ?? "", Ye(W)),
        W
      )) continue;
      const de = !!Q?.pendingActions?.some(({ type: Te }) => Te === "import_local_media"), te = C.startsWith("msg_orca_history_") || !!N?.turnId?.startsWith("msg_orca_history_"), he = pe.has(C) || !!this.pairedTerminalHistoryIds.get(v)?.has(C), oe = te && !he;
      if (oe && !de)
        continue;
      const q = oe ? Q.pendingActions.filter(({ type: Te }) => Te === "import_local_media") : Q.pendingActions, re = !oe && (de ? !!t.importMedia : !0) && (t.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        W,
        Q,
        q,
        re ? t.importMedia : void 0,
        t.prepareMedia,
        !re,
        bs
      );
    }
  }
  async receiveChatActionReply(e, t, s) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && Xe(e) && !i.collaborationRoom?.messages.some((j) => j.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), l = Jt(e.turnTrace.turnId, e.messageId), c = n ? Ye(n) : void 0;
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
    const { displayText: m, actions: p, warnings: v } = Ds(e.content), k = p.length === 0 && v.length === 0 ? Ro(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap((j) => j.clips.map((u) => u.mediaRef.uri))
    }) : p, y = Ls(k);
    if (!k.length && !v.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const f = a && c ? c : l, x = i.permissionMode === "plan_only", A = x ? k : k.filter((j) => j.type === "propose_ai_generation"), P = {
      batchKey: f,
      appliedCount: 0,
      skippedCount: v.length,
      proposalCount: A.length,
      summaryZh: A.length ? "待确认提案" : "未应用时间轴动作",
      status: A.length ? "proposed" : "skipped",
      warnings: v,
      pendingActions: A
    }, O = a && n ? n : e, w = O.turnTrace ?? e.turnTrace, H = {
      ...O,
      content: m || (a ? O.content : "已收到时间轴动作。"),
      turnTrace: {
        ...w,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : w.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: P
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, y), a && this.recordMessageActionPayload(i.id, e.messageId, y), !x || s ? this.applyChatActions(H, P, k, t, s, x) : (this.commitChatActions(i, H, P), !0);
  }
  async adoptChatActions(e, t, s) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((l) => l.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && et(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, t, s);
  }
  async applySinglePendingMedia(e, t, s, i, n, a, l) {
    const c = this.getAuthoritativeProject(), d = c.collaborationRoom?.messages.find((ee) => ee.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((ee) => ee.requestId === t);
    if (!d || !m || !p) return { succeeded: !1 };
    const { filePath: v, targetTrack: k, startFrame: y, startSec: f, title: x, replaceTrack: A, parentDir: P } = p, O = {
      type: "import_local_media",
      filePath: v,
      targetTrack: k,
      startFrame: y,
      startSec: f,
      title: x,
      ...A !== void 0 ? { replaceTrack: A } : {}
    }, w = async (ee, Me) => {
      const Se = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Se.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? d, M = D.turnTrace?.actionExecution ?? m, z = Me ? await di([O], n, M.batchKey) : void 0;
      if (!l()) return { succeeded: !1 };
      const Re = this.getAuthoritativeProject(), xe = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Re.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? D, Pe = xe.turnTrace?.actionExecution ?? M;
      if (!Pe.pendingMediaAuthorizations?.some((ye) => ye.requestId === t))
        return { succeeded: !1 };
      const Ke = z ? (Pe.pendingMediaAuthorizations ?? []).filter((ye) => ye.requestId !== t).concat(z.pending) : Pe.pendingMediaAuthorizations, De = [...Pe.pendingActions ?? [], ...z?.ready ?? []], Ve = De.length + (Ke?.length ?? 0);
      return this.commitChatActions(Re, xe, {
        ...Pe,
        pendingMediaAuthorizations: Ke,
        pendingActions: De,
        proposalCount: Ve,
        status: Pe.appliedCount > 0 ? "applied" : Ve ? "proposed" : "skipped",
        skippedCount: Pe.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Pe.warnings ?? [], ee, ...z?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = qd(c, p);
    if (H) return await w(H);
    const j = await a({ requestId: t }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!l()) return { succeeded: !1 };
    if (!j.ok) return await w(j.error, j.refresh);
    const u = this.getAuthoritativeProject(), Z = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? u.collaborationRoom?.messages.find((ee) => ee.messageId === e) ?? d, B = Z.turnTrace?.actionExecution ?? m;
    if (!B.pendingMediaAuthorizations?.some((ee) => ee.requestId === t))
      return { succeeded: !1 };
    const L = Eo(u, [{ action: O, media: j.media }], t), U = dt(L.project);
    if (!L.appliedCount || !U.valid)
      return await w(L.warnings[0] ?? U.issues[0]?.message ?? "无法插入目标轨道。");
    const le = (B.pendingMediaAuthorizations ?? []).filter((ee) => ee.requestId !== t), pe = (B.pendingActions?.length ?? 0) + le.length;
    let ve;
    return this.commitChatActions(L.project, Z, {
      ...B,
      pendingMediaAuthorizations: le,
      proposalCount: pe,
      appliedCount: B.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const ee = i({ requestId: t, authorizeDirectory: s });
      return ee.ok ? !0 : (ve = ee, !1);
    }), ve ? await w(ve.error, ve.refresh) : { succeeded: !0, parentDir: P };
  }
  async confirmChatMedia(e, t, s, i, n, a) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((y) => y.messageId === e), m = d?.turnTrace?.actionExecution, p = m?.pendingMediaAuthorizations?.find((y) => y.requestId === t);
    if (!i || !a || !d || !m || !p) return;
    const v = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(v)) return;
    const k = () => this.isCurrentChatSession(l.id, c);
    try {
      const y = await this.applySinglePendingMedia(e, t, s, i, n, a, k);
      if (!y.succeeded || !s || !y.parentDir || !k()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], A = (w) => {
        const H = w.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, P = A(y.parentDir), O = x.filter((w) => w.requestId !== t && A(w.parentDir) === P).map((w) => w.requestId);
      for (const w of O) {
        if (!k()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, w, !1, i, n, a, k);
      }
    } finally {
      this.releaseBatchLocks(v);
    }
  }
  async confirmAllChatMedia(e, t, s, i, n, a) {
    const l = this.getAuthoritativeProject(), c = this.projectChatEpoch, d = l.collaborationRoom?.messages.find((f) => f.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const p = (m.pendingMediaAuthorizations?.length ?? 0) > 0, v = et(m);
    if (!p && !v || p && (!s || !n)) return;
    const k = this.collectMessageBatchLockKeys(l.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(k)) return;
    const y = () => this.isCurrentChatSession(l.id, c);
    try {
      const f = (m.pendingMediaAuthorizations ?? []).map((P) => P.requestId);
      for (const P of f) {
        if (!y()) break;
        const O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(O, P, t, s, i, n, y);
      }
      if (!y()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), A = x?.turnTrace?.actionExecution;
      x && A && A.pendingActions && et(A) && await this.applyChatActionsUnlocked(x, A, A.pendingActions, a, i, !1, y);
    } finally {
      this.releaseBatchLocks(k);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const t = this.history.current.collaborationRoom?.messages.find((s) => s.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return t !== void 0 && this.canUndoChatActions(t) && this.undo();
  }
  collectMessageBatchLockKeys(e, t, s) {
    const i = this.findConvergedCollaborationMessage(t.messageId, t.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      s,
      Jt(t.turnTrace?.turnId ?? t.messageId, t.messageId),
      i ? Ye(i) : void 0
    ).map((a) => JSON.stringify([e, a]));
  }
  tryAcquireBatchLocks(e) {
    if (e.some((t) => this.chatBatchesInFlight.has(t)))
      return !1;
    for (const t of e)
      this.chatBatchesInFlight.add(t);
    return !0;
  }
  releaseBatchLocks(e) {
    for (const t of e)
      this.chatBatchesInFlight.delete(t);
  }
  resolvePostAwaitChatActionTarget(e, t) {
    const s = this.getAuthoritativeProject(), i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      s.id,
      t.batchKey,
      Jt(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? Ye(i) : void 0
    );
    return this.isConvergedBatchSettled(s, n, i) ? { settled: !0 } : { settled: !1, current: s, canonical: i };
  }
  async applyChatActions(e, t, s, i, n, a = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(c.id, e, t.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, t, s, i, n, a, l);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, t, s, i, n, a = !1, l = () => !0) {
    const c = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: p, warnings: v } = await di(s, n, t.batchKey);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, t).settled) return !0;
    const { edits: y, warnings: f } = a ? { edits: [], warnings: [] } : await zd(m, i);
    if (!l() || !this.isCurrentChatSession(c.id, d)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, t);
    if (x.settled) return !0;
    const { current: A, canonical: P } = x;
    if (!P && this.convergedMessageTargets.get(A.id)?.has(e.messageId))
      return !0;
    const O = !!(P && P.messageId !== e.messageId), w = P?.turnTrace?.actionExecution ?? t, H = P ? O ? {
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
        actionExecution: w
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: w
      } : void 0
    } : {
      ...P,
      ...e,
      turnTrace: e.turnTrace ? {
        ...P.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: P.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : P.turnTrace
    } : e, j = Eo(A, y, w.batchKey), u = a ? m : m.filter((U) => U.type === "propose_ai_generation"), Z = [...w.pendingMediaAuthorizations ?? [], ...p], B = u.length + Z.length, L = w.appliedCount + j.appliedCount;
    return this.commitChatActions(j.project, H, {
      ...w,
      appliedCount: L,
      proposalCount: B,
      pendingActions: u,
      pendingMediaAuthorizations: Z,
      skippedCount: w.skippedCount + v.length + f.length + j.skippedCount,
      warnings: [...w.warnings ?? [], ...v, ...f, ...j.warnings],
      summaryZh: j.appliedCount ? j.summaryZh : L ? w.summaryZh : B ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : B ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, t, s, i) {
    const n = this.getAuthoritativeProject();
    if (s.status === "applied") {
      const f = dt(e);
      f.valid || (s = {
        ...s,
        appliedCount: 0,
        skippedCount: s.skippedCount + s.appliedCount,
        status: s.proposalCount ? "proposed" : "skipped",
        summaryZh: s.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...s.warnings ?? [], ...f.issues.map(({ code: x, message: A }) => `${x}: ${A}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), l = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), m = !et(s) && !s.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      s.batchKey,
      Jt(t.turnTrace?.turnId ?? t.messageId, t.messageId)
    ) : [s.batchKey], p = (f, x) => {
      if (f.id !== e.id) return f;
      const A = f.collaborationRoom ?? { ...a, messages: [] }, P = { ...t, turnTrace: { ...t.turnTrace, actionExecution: x } };
      return {
        ...f,
        revision: l,
        updatedAt: c,
        collaborationRoom: {
          ...A,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...A.executedActionBatchKeys ?? [], ...m])],
          messages: A.messages.some((O) => O.messageId === t.messageId) ? A.messages.map((O) => O.messageId === t.messageId ? P : O) : [...A.messages, P]
        }
      };
    }, v = s.status === "applied" ? { ...s, status: "undone", summaryZh: "已撤销时间轴编辑" } : s, k = p(n, v), y = qt.parse(p(e, s));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(y), this.history.patchSnapshots((f) => p(f, v)), s.status === "applied" && this.history.execute({ id: `chat:${s.batchKey}`, label: s.summaryZh, apply: () => y }, k), this.publishedRevision = l, this.selectedClipId = y.selectedClipId ?? null, this.playhead = { ...y.playhead }, s.status === "applied") {
        const f = _o(n, y);
        f && this.choreographer.startChoreography(
          f,
          {
            botId: t.senderId,
            displayName: t.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(y), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, t, s) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((p) => p.messageId === e);
    if (!n?.turnTrace) return;
    const a = {
      ...n,
      content: s?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...s?.trace,
        state: t,
        ...t === "interrupted" && s?.trace?.thinkingSummary === void 0 ? { thinkingSummary: void 0 } : {},
        ...!s?.trace?.activitySteps && t === "interrupted" && n.turnTrace.activitySteps?.length ? {
          activitySteps: n.turnTrace.activitySteps.map(
            (p) => p.state === "running" ? { ...p, state: "interrupted" } : p
          )
        } : {},
        toolCalls: s?.toolCalls ?? n.turnTrace.toolCalls.map(
          (p) => t === "interrupted" && p.status === "running" ? { ...p, status: "interrupted" } : p
        )
      }
    };
    if (a.content === n.content && JSON.stringify(a.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const l = vt.parse(a), c = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (p) => {
      const v = p.collaborationRoom;
      return p.id !== i.id || !v?.messages.some((k) => k.messageId === e) ? p : {
        ...p,
        revision: c,
        updatedAt: d,
        collaborationRoom: { ...v, messages: v.messages.map((k) => k.messageId === e ? l : k) }
      };
    };
    s?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${t})`, apply: m }), this.publishedRevision = c, this.syncChoreographerLiveState(), this.emit();
  }
  setActivePendingMessageIds(e) {
    this.hasActivePendingTracker = !0, this.activePendingMessageIds = new Set(e);
  }
  sanitizeProjectForSave(e, t = Date.now()) {
    const s = this.hasActivePendingTracker ? 6e4 : 9e5, i = new Set(this.teamLiveStatus.filter((a) => a.state === "idle").map((a) => a.botId)), n = this.buildReconciledWorkingMessages(e, {
      activePendingMessageIds: this.activePendingMessageIds,
      ...i.size > 0 ? { idleBotIds: i } : {},
      nowMs: t,
      staleThresholdMs: s
    });
    return !n || !e.collaborationRoom ? e : {
      ...e,
      collaborationRoom: {
        ...e.collaborationRoom,
        messages: n
      }
    };
  }
  buildReconciledWorkingMessages(e, t) {
    const s = e.collaborationRoom;
    if (!s?.messages.length) return null;
    const i = t.nowMs ?? Date.now(), n = t.staleThresholdMs ?? 15 * 6e4;
    let a = !1;
    const l = s.messages.map((c) => {
      const d = c.turnTrace;
      if (!d || d.state !== "working" || t.activePendingMessageIds.has(c.messageId)) return c;
      const m = !!t.idleBotIds?.has(c.senderId), p = d.orcaChatId ? t.activeWorkingChatIds?.has(d.orcaChatId) : !1, v = t.activeWorkingChatIds !== void 0 && !p, k = d.startedAtMs === void 0, y = d.startedAtMs !== void 0 && i - d.startedAtMs > n;
      if (!m && !v && !k && !y)
        return c;
      a = !0;
      const f = (c.content.startsWith("已发送给「") || c.content.startsWith("已接力发送给「")) && !d.activitySteps?.length && d.toolCalls.length === 0, x = f || y ? d.startedAtMs ?? i : i, A = {
        ...d,
        state: "interrupted",
        thinkingSummary: void 0,
        completedAtMs: x,
        ...d.activitySteps?.length ? {
          activitySteps: d.activitySteps.map(
            (P) => P.state === "running" ? { ...P, state: "interrupted" } : P
          )
        } : {},
        toolCalls: d.toolCalls.map(
          (P) => P.status === "running" ? { ...P, status: "interrupted" } : P
        )
      };
      return vt.parse({
        ...c,
        content: f ? "上次会话已结束，当前无运行中任务" : c.content,
        turnTrace: A
      });
    });
    return a ? l : null;
  }
  reconcileOrphanedWorkingTurns(e) {
    const t = this.getAuthoritativeProject(), s = t.collaborationRoom;
    if (!s?.messages.length) return 0;
    const i = this.buildReconciledWorkingMessages(t, e);
    if (!i) return 0;
    const n = i.reduce(
      (c, d, m) => d !== s.messages[m] ? c + 1 : c,
      0
    ), a = this.allocateNextRevision(), l = (c) => c.id !== t.id || !c.collaborationRoom ? c : {
      ...c,
      revision: a,
      collaborationRoom: {
        ...c.collaborationRoom,
        messages: i
      }
    };
    return this.history.patchSnapshots(l), this.publishedRevision = a, this.syncChoreographerLiveState(), this.emit(), n;
  }
  dispatchCollaborationRoomTurn(e, t = []) {
    const s = t.length > 0 ? t : wt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = Fo(e.content), n = Us(i), a = n ? It() : this.getCollaborationRoom(s), l = !n && a.roomMode === "local_builtin_studio", c = Sl(a, s, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", p = `msg_u_${jo(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, v = vt.parse({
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
      const B = l ? kl : "消息未发送，请通过 Orca 对话连接发送。", L = {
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
      return this.appendCollaborationMessages([v, L], s), {
        ok: !0,
        statusCode: 200,
        userMessage: v,
        replyMessage: L,
        routedToBotIds: v.routedToBotIds,
        summaryZh: B
      };
    }
    const k = c.routedToBotIds[0], f = s.find((B) => B.botId === k)?.displayName ?? "分镜导演", x = Date.now();
    let A, P = "", O = "ovs.timeline.inspect", w = "已完成当前工程时间线与参数检查";
    if (c.slashCommand === "/plan") {
      const B = this.runDemoCostApprovalScenario();
      O = "ovs_plan_execution", w = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}`, P = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const B = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = c.slashCommand === "/grade" ? B || "把画面调暖一点" : c.slashCommand === "/beat-snap" ? B || "副歌重拍再卡紧一点" : B || "优化当前片段节奏与画面表现", U = this.dispatchNaturalLanguageInstruction(L);
      A = U.patch?.patchId, O = U.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", w = U.summaryZh, P = U.summaryZh;
    }
    const H = Math.max(4, Date.now() - x), j = `msg_b_${jo(`${p}:${k}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + c.extractedFilePaths.length, Z = vt.parse({
      messageId: j,
      senderType: "bot",
      senderId: k,
      senderName: f,
      content: c.isOfflineBuiltin ? `本地预览：${P}` : P,
      mentions: [],
      routedToBotIds: [...c.routedToBotIds],
      sourceCarrier: m,
      ...A ? { linkedProposalId: A } : {},
      turnTrace: {
        turnId: `turn_${j}`,
        state: "done",
        thinkingSummary: c.routingKind === "explicit_mention" ? `已按 @点名路由至「${f}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : c.isOfflineBuiltin ? `由「${f}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${f}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${j}`,
            toolName: O,
            argsPreview: JSON.stringify({
              routing: c.routingKind,
              attachments: u,
              slashCommand: c.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: w
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([v, Z], s), {
      ok: !0,
      statusCode: 200,
      userMessage: v,
      replyMessage: Z,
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
    return Nl(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return jl(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current, t = e.id, s = this.allocateNextRevision(), i = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = s, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== t ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current, t = e.id, s = this.allocateNextRevision(), i = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = s, i || n.activeTimelineId !== e.activeTimelineId ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== t ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function gi(h, e) {
  let t = !0, s = !1, i;
  const n = async () => {
    if (!(!t || s || document.hidden)) {
      window.clearTimeout(i), s = !0;
      try {
        await h(() => t);
      } catch {
      } finally {
        s = !1, t && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    t = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function fi(h, e, t, s) {
  const i = e?.turnTrace?.actionExecution;
  e && i && et(i) && h.getSnapshot().project.permissionMode !== "plan_only" && (await s?.(), await h.adoptChatActions(
    e.messageId,
    t?.importActionLocalMedia,
    t?.prepareChatMedia
  ));
}
function pu(h, e, t, s) {
  const i = Math.max(1, t), n = Math.max(1, Math.floor(s)), a = Math.max(0, Math.floor(h)) % n, l = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (a + l) % n;
}
const Et = [];
function J(h) {
  const e = b.useRef(h);
  return e.current = h, b.useCallback((...t) => e.current(...t), []);
}
async function hu(h) {
  const { action: e, options: t, store: s, hostAdapter: i, boundProjectPath: n, bindProject: a } = h;
  let l = n ?? s.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(l) && (l = null), !l && i?.bindAndWatchProjectFile && (l = await a(), !l))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!i?.runGitHubAction)
    return s.setGitHubBinding({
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
    const c = t?.repoFullName?.trim(), d = await i.runGitHubAction({
      action: e,
      projectFilePath: l,
      ...c ? { repoFullName: c } : {},
      ...t?.branchName ? { branchName: t.branchName } : {},
      ...t?.commitMessage ? { commitMessage: t.commitMessage } : {},
      ...t?.prTitle ? { prTitle: t.prTitle } : {}
    });
    if (s.setGitHubBinding(d.binding), d.ok) {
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
const Fs = 10 * 6e4, mu = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, No = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Tl,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function vi({
  store: h,
  hostAdapter: e,
  carrierMode: t = "desktop-standalone",
  initialLocale: s = "zh-CN",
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
  initialExistingGroups: y,
  initialPluginProposalsPopoverOpen: f = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: A = null,
  initialRoomMessages: P,
  initialVirtualGroupRelayStatus: O = null,
  initialTheme: w = "dark",
  botClockNowMs: H
} = {}) {
  const j = b.useMemo(
    () => Pl(t),
    [t]
  ), u = b.useMemo(
    () => h ?? new uu(),
    [h]
  ), Z = b.useRef(null), [B, L] = b.useState(
    () => u.getSnapshot()
  ), [U, le] = b.useState(s), [pe, ve] = b.useState(w), [ee, Me] = b.useState(
    a
  ), [Se, D] = b.useState(0), M = Ad(Z, {
    leftHubActive: j.embedBotChat,
    rightDrawerOpen: ee
  }), [z, Re] = b.useState(
    l
  ), [xe, Pe] = b.useState(
    c
  ), [Ke, De] = b.useState(!1), [Ve, ye] = b.useState(!1), [ts, bs] = b.useState([]), [C, N] = b.useState(!1), [F, G] = b.useState(null), [W, Q] = b.useState(!1), [de, te] = b.useState(null), [he, oe] = b.useState(!1), [q, re] = b.useState(!0), [Te, Le] = b.useState(!1), [Oe, Be] = b.useState(
    f
  ), [Ee, ut] = b.useState(
    m
  ), [Fi, Ze] = b.useState(null), [Ui, tt] = b.useState("info"), [Hi, Ct] = b.useState(null), [Ks, qo] = b.useState(
    p
  ), [Gi, Ki] = b.useState(v), [pt, Vs] = b.useState(k), [Qo, Jo] = b.useState(() => y ?? []), [Vi, Xo] = b.useState(!1), [Zi, Ot] = b.useState(!1), [Zs, zi] = b.useState(null), ss = b.useRef(0), st = b.useRef(/* @__PURE__ */ new Set()), [Yo, ys] = b.useState(
    () => /* @__PURE__ */ new Set()
  ), zs = e?.onProviderNeedsMeCard;
  b.useEffect(() => {
    if (!zs) return;
    const o = zs((r) => {
      u.upsertPendingNeedsMeCard(r);
    });
    return () => {
      o?.();
    };
  }, [zs, u]);
  const Ws = e?.onVaultBalanceUpdated;
  b.useEffect(() => {
    if (!Ws) return;
    const o = Ws((r) => {
      _s((g) => {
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
  }, [Ws]);
  const Wi = b.useCallback(
    (o) => {
      u.upsertPendingNeedsMeCard(o);
    },
    [u]
  ), qi = b.useCallback(
    (o) => {
      u.removePendingNeedsMeCard(o);
    },
    [u]
  ), Is = (o) => {
    ss.current++, zi(o);
  }, [Qi, ze] = b.useState(null), [Ji, ot] = b.useState("info"), [Xi, qs] = b.useState(!1), [Yi, Qs] = b.useState(!1), [ea, We] = b.useState(null), [en, Js] = b.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [tn, sn] = b.useState(), Nt = b.useRef(), [ta, sa] = b.useState(
    null
  );
  b.useEffect(() => {
    let o = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !o && r && typeof r.healthy == "boolean" && sa(r);
      }).catch(() => {
      }), () => {
        o = !0;
      };
  }, [e]);
  const [oa, na] = b.useState(null), [Xs, on] = b.useState({}), [ia, aa] = b.useState([]), [Fe, ra] = b.useState("local"), [Ys, eo] = b.useState([]), [ca, nn] = b.useState(!1), [to, Cs] = b.useState([]), [la, an] = b.useState(!1), [nt, so] = b.useState(null), [St, jt] = b.useState(null), [os, $t] = b.useState(null), [da, Lt] = b.useState(!1), [ua, Ss] = b.useState([]), [pa, ks] = b.useState({}), [ha, rn] = b.useState(!1), [Ps, ma] = b.useState(!1), [ga, oo] = b.useState(!1), [fa, cn] = b.useState("soul"), [va, ln] = b.useState(null), [no, Ts] = b.useState(O), qe = b.useRef(0), dn = b.useRef(null), Ie = b.useRef(/* @__PURE__ */ new Map()), Ms = b.useRef(() => {
  });
  b.useEffect(() => {
    const o = dn.current;
    o !== null && (o.projectId !== B.project.id || o.epoch !== B.projectChatEpoch || o.store !== u) && (qe.current += 1, Ts(null)), dn.current = {
      projectId: B.project.id,
      epoch: B.projectChatEpoch,
      store: u
    };
    const r = Ie.current;
    return () => {
      r.clear(), Ie.current = /* @__PURE__ */ new Map(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set());
    };
  }, [B.project.id, B.projectChatEpoch, u]);
  const [ba, ya] = b.useState([]), [ge, Rs] = b.useState(
    () => A && A.length > 0 ? A : wt(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [Ia, un] = b.useState(
    void 0
  ), [io, ao] = b.useState(
    i
  ), [Ft, xs] = b.useState(
    n
  ), [Ca, Sa] = b.useState(null), [ka, pn] = b.useState("otio"), [Ut, Pa] = b.useState(!1), [Qe, Ne] = b.useState(
    d
  ), [Ta, Ma] = b.useState(50), [kt, it] = b.useState(null), [ns, Pt] = b.useState(null), [ro, Tt] = b.useState(!1), [co, hn] = b.useState(!1), [Ra, _s] = b.useState([]), [mn, gn] = b.useState(!1), [ue, at] = b.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), Je = b.useRef(ue);
  Je.current = ue;
  const rt = `${B.project.id}\0${ue ?? ""}`, ht = b.useRef(rt);
  ht.current = rt;
  const [fn, Ht] = b.useState(() => ({ scopeKey: rt, urls: {} })), lo = fn.scopeKey === rt ? fn.urls : {}, uo = b.useRef(lo);
  uo.current = lo;
  const vn = b.useCallback((o) => {
    if (o.length === 0) return;
    const r = ht.current;
    Ht((g) => {
      const I = g.scopeKey === r ? g.urls : {};
      return {
        scopeKey: r,
        urls: { ...I, ...Object.fromEntries(o) }
      };
    });
  }, []), [bn, is] = b.useState(), Gt = b.useRef(!1), As = b.useMemo(() => {
    const o = /* @__PURE__ */ new Set(), r = [
      ...B.project.tracks,
      ...(B.project.timelines ?? []).flatMap((g) => g.tracks)
    ];
    for (const g of r)
      for (const I of g.clips)
        for (const S of [I.mediaRef, ...I.takes.map((T) => T.mediaRef)])
          S.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(S.uri) && o.add(S.uri);
    return o;
  }, [B.project.tracks, B.project.timelines]), po = b.useMemo(
    () => [...As].sort().join("\0"),
    [As]
  ), yn = b.useRef(As);
  yn.current = As, b.useEffect(() => {
    uo.current = {}, Ht(
      (o) => o.scopeKey === rt ? o : { scopeKey: rt, urls: {} }
    );
  }, [rt]), b.useEffect(() => {
    if (e?.onPreviewProxyReady)
      return e.onPreviewProxyReady((o) => {
        if (o.projectScope && o.projectScope !== ht.current || !yn.current.has(o.originalUri)) return;
        const r = ht.current;
        Ht((g) => {
          const I = g.scopeKey === r ? g.urls : {};
          return I[o.originalUri] === o.proxyUrl ? g : {
            scopeKey: r,
            urls: { ...I, [o.originalUri]: o.proxyUrl }
          };
        });
      });
  }, [e]), b.useEffect(() => {
    if (!e || !po) return;
    const r = po.split("\0").filter(Boolean).filter((T) => !uo.current[T]);
    if (r.length === 0) return;
    let g = !0;
    const I = rt, S = (T) => {
      !g || T.length === 0 || Ht((R) => {
        if (ht.current !== I) return R;
        const $ = R.scopeKey === I ? R.urls : {};
        return {
          scopeKey: I,
          urls: { ...$, ...Object.fromEntries(T) }
        };
      });
    };
    if (e.resolveMediaPlaybackUrlsBatch)
      e.resolveMediaPlaybackUrlsBatch(r.slice(0, 200)).then((T) => {
        if (!g || !T) return;
        const R = Object.entries(T).filter(
          ([, $]) => typeof $ == "string" && $.length > 0
        );
        S(R);
      }).catch(() => {
      });
    else if (e.resolveMediaPlaybackUrl) {
      const T = e.resolveMediaPlaybackUrl;
      Promise.all(
        r.slice(0, 64).map(async (R) => {
          try {
            const $ = await T(R);
            return $ ? [R, $] : null;
          } catch {
            return null;
          }
        })
      ).then((R) => {
        const $ = R.filter((_) => _ !== null);
        S($);
      });
    }
    return () => {
      g = !1;
    };
  }, [e, po, rt]), b.useEffect(() => {
    if (Ft) return;
    let o = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      o && hn(r);
    }).catch(() => {
      o && hn(!1);
    }), () => {
      o = !1;
    };
  }, [e, Ft]);
  const ho = b.useCallback(
    async (o) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(o), g = r.lastBalance ?? r.balance;
      _s((I) => {
        const S = I.find((R) => R.providerId === o), T = r.record ?? (S ? { ...S, lastBalance: g } : null);
        return T ? [...I.filter((R) => R.providerId !== o), T] : I;
      });
    },
    [e]
  ), [xa, In] = b.useState(!1), [_a, Y] = b.useState(null), [Aa, ce] = b.useState(null), [Ue, Mt] = b.useState(
    x
  ), [Cn, mt] = b.useState(!1), [Ba, Ea] = b.useState(null), [Sn, ct] = b.useState(null), [wa, Kt] = b.useState(!1), [Da, He] = b.useState(
    null
  );
  b.useEffect(() => (L(u.getSnapshot()), u.subscribe(() => {
    const o = u.getSnapshot();
    L(o);
    const r = o.project.orcaConnection?.boundProjectPath ?? null;
    r && (Je.current = r, at((g) => g === r ? g : r)), ht.current = `${o.project.id}\0${r ?? Je.current ?? ""}`;
  })), [u]), b.useEffect(() => {
    if (!e) return;
    let o = !0;
    const r = e.subscribeProjectSync((S) => {
      u.mergeExternalProjectDocument(S);
    }), g = e.subscribeProjectFileChanges?.((S) => {
      S.filePath && at(S.filePath), S.project ? (S.liveSession ? u.applyLiveProjectDocument(S.project) : u.mergeExternalProjectDocument(S.project), ct(`已同步外部更新：${S.filePath.split(/[/\\]/).pop()}`)) : S.error && u.setOrcaConnection({
        liveSyncPhase: S.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: S.error
      }, !1);
    }), I = e.onThemeChange((S) => {
      ve(S);
    });
    return e.discoverStudioBots && !A ? (mt(!0), e.discoverStudioBots({ activeProjectPath: ue }).then((S) => {
      if (!o) return;
      Nt.current = S.groupBindingSignature;
      const T = Array.isArray(S?.discoveredBots) ? S.discoveredBots : [];
      Mt(S), Rs(T), un(S?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!S?.runtimeReachable,
        connectedBotNames: T.filter(Jn).map((R) => R.botId)
      }, !1), u.syncDiscoveredStudioBots(T);
    }).catch(() => {
      o && Mt(No);
    }).finally(() => {
      o && mt(!1);
    })) : e.probeOrcaHost && !x && (mt(!0), e.probeOrcaHost().then((S) => {
      o && (Mt(S), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: S.runtimeReachable
      }, !1));
    }).catch(() => {
      o && Mt(No);
    }).finally(() => {
      o && mt(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((S) => {
      o && (Ea(S), S.boundProjectPath && at(S.boundProjectPath));
    }).catch(() => {
    }), () => {
      o = !1, r(), g?.(), I();
    };
  }, [e, u, x]), b.useEffect(() => {
    if (!e) return;
    let o = !0;
    return e.listOrchestrationEnvironments && Ue?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      o && Array.isArray(r) && aa(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Ue?.runtimeReachable ? (nn(!0), e.listInstalledAgentEngines({ environmentId: Fe }).then((r) => {
      !o || !Array.isArray(r) || (eo(r), r.length > 0 && so(
        (g) => g && r.some((I) => I.agentId === g) ? g : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      o && eo([]);
    }).finally(() => {
      o && nn(!1);
    })) : Ue?.runtimeReachable || (eo([]), Cs([])), () => {
      o = !1;
    };
  }, [e, Ue?.runtimeReachable, Fe]), b.useEffect(() => {
    if (!e?.listAgentEngineModels || !Ue?.runtimeReachable || !nt) {
      Cs([]);
      return;
    }
    let o = !0;
    return an(!0), e.listAgentEngineModels({
      environmentId: Fe,
      agentId: nt
    }).then((r) => {
      if (!o || !Array.isArray(r)) return;
      Cs(r);
      const g = r.find((I) => I.modelId === St) ?? r.find((I) => I.isDefault) ?? r[0];
      g ? (jt(g.modelId), $t(
        (I) => I && g.efforts.includes(I) ? I : g.defaultEffort ?? g.efforts[0] ?? null
      )) : (jt(null), $t(null));
    }).catch(() => {
      o && Cs([]);
    }).finally(() => {
      o && an(!1);
    }), () => {
      o = !1;
    };
  }, [e, Ue?.runtimeReachable, Fe, nt]), b.useEffect(() => {
    if (typeof window > "u") return;
    const o = (r) => {
      const g = r.target;
      g && (g.tagName === "INPUT" || g.tagName === "TEXTAREA" || g.tagName === "SELECT" || g.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "o" ? (r.preventDefault(), Kn()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", o), () => window.removeEventListener("keydown", o);
  }, [u]), b.useEffect(() => {
    if (typeof window > "u" || M.expandedZone === "none") return;
    const o = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', g = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const $ = R.tagName;
      return $ === "INPUT" || $ === "TEXTAREA" || $ === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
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
      const R = Z.current ? [Z.current, document] : [document];
      for (const $ of R) {
        if ($.querySelector(r))
          return !0;
        try {
          if ($.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, T = (R) => {
      R.key === "Escape" && (R.defaultPrevented || io || Ft || Ee || Ks || z || xe || Ke || Oe || g(R.target) || I(R.target) || typeof document < "u" && (g(document.activeElement) || I(document.activeElement)) || S() || (R.preventDefault(), M.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", T, !1), () => window.removeEventListener("keydown", T, !1);
  }, [
    M.expandedZone,
    M.restoreExpandedZone,
    io,
    Ft,
    Ee,
    Ks,
    z,
    xe,
    Ke,
    Oe
  ]), b.useEffect(() => {
    if (!ro) return;
    const o = Math.max(1, B.project.settings.fps), r = u.getSnapshot().project.playhead.value, g = () => typeof performance < "u" ? performance.now() : Date.now(), I = g();
    let S = r, T = 0, R = !1;
    const $ = () => {
      if (R) return;
      const _ = Math.max(1, Ld(u.getSnapshot().project, 15)), K = pu(r, g() - I, o, _);
      K !== S && (S = K, u.scrubPlayhead(ae(K, o))), T = requestAnimationFrame($);
    };
    return T = requestAnimationFrame($), () => {
      R = !0, cancelAnimationFrame(T);
    };
  }, [ro, B.project.settings.fps, u]);
  const { project: E } = B, Vt = E.costLedger?.length ?? 0, Bs = b.useRef({
    projectId: E.id,
    count: Vt
  });
  b.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let o = !0;
    return e.listVaultSecrets().then((r) => {
      o && _s(
        (g) => r.records.map((I) => {
          const S = g.find((T) => T.providerId === I.providerId);
          return S?.lastBalance && S.maskedPreview === I.maskedPreview && (!I.lastBalance || Date.parse(S.lastBalance.checkedAtIso) > Date.parse(I.lastBalance.checkedAtIso)) ? { ...I, lastBalance: S.lastBalance } : I;
        })
      );
    }).catch(() => {
    }), () => {
      o = !1;
    };
  }, [e, Ft]), b.useEffect(() => {
    const o = Bs.current;
    if (o.projectId !== E.id) {
      Bs.current = { projectId: E.id, count: Vt };
      return;
    }
    if (Vt <= o.count) {
      Bs.current = { projectId: E.id, count: Vt };
      return;
    }
    const r = (E.costLedger ?? []).slice(o.count);
    Bs.current = { projectId: E.id, count: Vt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (g) => g.providerId === "fal" && (g.actualCostUsd ?? 0) > 0
    ) && ho("fal").catch(() => {
    });
  }, [
    E.id,
    E.costLedger,
    Vt,
    e,
    ho
  ]);
  const gt = gs(E), mo = gt?.id === bn?.clipId ? gt?.takes.find((o) => o.id === bn?.takeId) : void 0, Oa = gt && mo ? { ...gt, mediaRef: mo.mediaRef } : gt, kn = E.nodeGraphs.find((o) => o.id === gt?.nodeGraphId) ?? E.nodeGraphs[0] ?? null, as = E.pendingBotPatches ?? Et, Pn = async (o) => {
    if (!(mn || !e?.importMediaFiles)) {
      gn(!0);
      try {
        const r = await e.importMediaFiles(o);
        if (!r.length || u.getSnapshot().project.id !== E.id) return;
        if (u.importMediaFiles(r)) {
          vn(r.map((I) => [I.filePath, I.playbackUrl]));
          const g = gs(u.getSnapshot().project);
          g && u.scrubPlayhead(g.timelineStart), Y(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        ce(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        gn(!1);
      }
    }
  }, Tn = (o, r) => {
    const g = o.takeCandidates ?? [];
    u.addFalTakeCandidates(g, r), vn(
      g.flatMap((I) => {
        const S = o.playbackUrls?.[I.id];
        return S ? [[I.mediaRef.uri, S]] : [];
      })
    );
  }, Na = async (o) => {
    if (!co || !e?.falRunQueue || Gt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    Gt.current = !0;
    try {
      const r = await e.falRunQueue(o);
      return r.ok && u.getSnapshot().project.id === o.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), Tn(r, o.durationSec ?? 5)), r;
    } finally {
      Gt.current = !1;
    }
  }, ja = async () => {
    if (Gt.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !co || !r) {
      const R = await u.executeActivePlanDemo();
      R && Y(`离线演示 · ${R.messageZh}`);
      return;
    }
    const g = E.modelPoolConfig ?? Lo, I = El(g.customFalEndpoints).filter((R) => R.modality === "video" && g.enabledModelIds.includes(R.modelId));
    Gt.current = !0;
    const S = [];
    let T = "";
    try {
      Y("正在生成真实候选镜头…");
      const R = await u.executeActivePlanWithFal(async ($, _) => {
        const K = I.find((X) => X.modelId === $.providerId) ?? I.find((X) => X.category === "text-to-video");
        if (!K)
          return T = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: T } };
        const ie = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), V = _?.params, ne = await e.falRunQueue({
          projectId: E.id,
          clipId: $.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || $.labelZh,
          endpointIds: [K.modelId],
          durationSec: ie,
          resolution: "480p",
          confirmedMaxCostUsd: $.estimatedCostUsd,
          startImageUrl: typeof V?.startImageUrl == "string" ? V.startImageUrl : void 0,
          videoUrl: typeof V?.videoUrl == "string" ? V.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ne.ok ? S.push({ result: ne, durationSec: ie }) : T = ne.messageZh, {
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
      for (const $ of S) Tn($.result, $.durationSec);
      Y(T || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      ce(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      Gt.current = !1;
    }
  }, Rt = E.pendingNeedsMeCards ?? Et, Mn = E.conflictSessions ?? Et, Rn = E.conflictAuditLog ?? Et, $a = E.rolledBackAuditIds ?? Et, La = b.useMemo(
    () => B.botProposals.filter((o) => o.takeId !== "take_hero_runway_02"),
    [B.botProposals]
  ), rs = b.useMemo(
    () => Bd(
      E.botPresence,
      B.ephemeralBotPresence
    ),
    [E.botPresence, B.ephemeralBotPresence]
  ), Fa = E.botActions ?? Et;
  b.useEffect(() => (u.setCursorsPaused(Ut), () => {
    u.setCursorsPaused(!0);
  }), [u, Ut]);
  const [Ua, xn] = b.useState(
    () => H ?? Date.now()
  ), go = H ?? Ua;
  b.useEffect(() => {
    if (H !== void 0 || Ut || rs.length === 0) return;
    xn(Date.now());
    const o = setInterval(() => {
      xn(Date.now());
    }, 1e3);
    return () => clearInterval(o);
  }, [H, Ut, rs]);
  const Ha = rs.filter(
    (o) => Ed(o, go)
  ).length, fo = ns?.patch ?? (kt ? as.find((o) => o.patchId === kt) : as.find((o) => !!o.gradeParams)) ?? null;
  b.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const o of Rt)
        o.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(o);
  }, [e, Rt]);
  const vo = b.useMemo(() => {
    const o = E.collaborationRoom ?? It(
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
  ]), _e = vo.defaultResponderBotId ?? E.defaultResponderBotId ?? ge.find((o) => o.isDefaultLead)?.botId ?? ge[0]?.botId ?? null, Ga = ge.find((o) => o.botId === _e) ?? null, Ce = b.useMemo(
    () => ge.filter(Jn),
    [ge]
  ), lt = _e ?? Ce[0]?.botId ?? null, Zt = lt ? pa[lt] ?? null : null;
  b.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const o = e.syncGroupHistory, r = E.id;
    return sn(void 0), gi(async (g) => {
      const I = u.getSnapshot().projectLoadEpoch, S = Nt.current, T = ss.current, R = await o({ projectId: r }), $ = () => g() && u.isCurrentProject(r, I) && T === ss.current;
      if ($() && !R.stale && !R.error && S === Nt.current) {
        Nt.current = R.bindingSignature, sn(R.groupTitle);
        const _ = Ie.current, K = /* @__PURE__ */ new Map();
        for (const [V, ne] of _)
          u.getCollaborationRoom().messages.some((X) => X.messageId === V && X.turnTrace?.state === "working") && K.set(V, ne);
        if (u.setActivePendingMessageIds(new Set(Ie.current.keys())), await u.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => $() && R.bindingSignature === Nt.current
        }), !$()) return;
        const ie = u.getCollaborationRoom().messages;
        for (const [V, ne] of K)
          if (!ie.some((X) => X.messageId === V && X.turnTrace?.state === "working")) {
            const X = u.findConvergedCollaborationMessage(V, ne.target.turnTag) ?? ie.find((be) => be.messageId === V);
            if (await fi(u, X, e, Wt), !$()) return;
            _.delete(V);
          }
        u.setActivePendingMessageIds(new Set(_.keys())), u.reconcileOrphanedWorkingTurns({
          activePendingMessageIds: new Set(_.keys()),
          staleThresholdMs: 15 * 6e4
        });
      }
    }, 3e3);
  }, [e, u, E.id, B.projectChatEpoch, Zs]), b.useEffect(() => {
    const o = new Set(Ie.current.keys());
    u.setActivePendingMessageIds(o), u.reconcileOrphanedWorkingTurns({
      activePendingMessageIds: o,
      staleThresholdMs: 15 * 6e4
    });
  }, [u, B.project.id, B.projectLoadEpoch]);
  const _n = Ce.length > 0;
  b.useEffect(() => {
    u.setTeamLiveStatus([]);
    const o = e?.getTeamLiveStatus;
    if (!(!o || !_n))
      return gi(async (r) => {
        const g = u.getSnapshot().projectLoadEpoch, I = ss.current, S = await o({ projectId: E.id });
        if (r() && !S.stale && I === ss.current && u.isCurrentProject(E.id, g)) {
          u.setTeamLiveStatus(S.members);
          const T = new Set(S.members.filter((_) => _.state === "idle").map((_) => _.botId)), R = new Set(S.members.filter((_) => _.state === "working" && _.activeChatId).map((_) => _.activeChatId)), $ = new Set(Ie.current.keys());
          u.setActivePendingMessageIds($), u.reconcileOrphanedWorkingTurns({
            activePendingMessageIds: $,
            idleBotIds: T,
            activeWorkingChatIds: R
          });
        }
      }, 2e3);
  }, [e, u, E.id, B.projectChatEpoch, _n, Zs]), b.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const o = e.pollRoomReplies, r = Ie.current;
    let g = !1, I = !1, S, T = 1 / 0;
    const R = () => !g && u.isCurrentChatSession(E.id, B.projectChatEpoch), $ = async (ie, V, ne = !1, X) => {
      if (!R() || X !== void 0 && qe.current !== X)
        return;
      const { turnTag: be, botName: fe } = ie.target, se = V.status === "working";
      if (V.interimText?.trim() && (ie.interimText = V.interimText), V.status === "failed") {
        if (!ne && !mu.test(V.error ?? "") && ++ie.failures < 3) return;
        ie.blocked = !0;
      } else
        ie.failures = 0, se && (ie.expiresAt = Math.min(ie.maxWallClockAt, Date.now() + Fs));
      const je = V.activitySteps?.length ? V.activitySteps : void 0, ke = je?.map((Ae) => Ae.kind === "tool" && Ae.state === "running").lastIndexOf(!0) ?? -1, us = V.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : ke >= 0 ? `正在运行：${je?.[ke]?.label}（第 ${ke + 1} 步）` : `正在思考下一步…${je?.length ? `（已记录 ${je.length} 步）` : ""}`, ft = `msg_orca_${be}`, ws = {
        recordHistory: !1,
        content: se ? ie.interimText : V.status === "done" ? V.replyText || `「${fe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ie.interimText, `无法获取「${fe}」的回复：${V.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...je ? { activitySteps: je } : {},
          thinkingSummary: se ? us : void 0,
          agentStatusDetail: V.agentStatusDetail ?? (se ? "thinking" : V.status),
          completedAtMs: se ? void 0 : Date.now()
        },
        toolCalls: V.toolCalls.length ? V.toolCalls.map(({ name: Ae, state: _t }, At) => ({
          callId: `${be}_${At}`,
          toolName: Ae,
          argsPreview: "",
          outputSummary: _t,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(_t) ? "failed" : /done|success|complete|finish/i.test(_t) ? "succeeded" : se ? "running" : "interrupted"
        })) : void 0
      };
      if (V.status === "done") {
        const Ae = u.getCollaborationRoom().messages.find((Nc) => Nc.messageId === ft), _t = Ae ? void 0 : u.findConvergedCollaborationMessage(ft, be), At = Ae ?? _t, Oc = _t && !V.replyText?.trim() ? _t.content : ws.content ?? At?.content, zn = At?.turnTrace ?? { turnId: be, state: "done", toolCalls: [] };
        (!At || !!Ae && !Ae?.turnTrace || await u.receiveChatActionReply({
          ...At,
          messageId: ft,
          content: Oc ?? At.content,
          turnTrace: {
            ...zn,
            ...ws.trace,
            turnId: be,
            state: "done",
            toolCalls: ws.toolCalls ?? zn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (X === void 0 || qe.current === X) && r.delete(ft);
      } else if (u.getCollaborationRoom().messages.some((Ae) => Ae.messageId === ft))
        u.updateCollaborationMessageTurnState(ft, se ? "working" : "blocked", ws);
      else {
        const Ae = u.findConvergedCollaborationMessage(ft, be);
        Ae && Ae.turnTrace?.state !== "working" && r.delete(ft);
      }
    }, _ = (ie) => {
      if (!R() || I || ![...r.values()].some((ne) => !ne.blocked)) return;
      const V = Date.now() + ie;
      V >= T || (clearTimeout(S), T = V, S = setTimeout(() => {
        T = 1 / 0, K();
      }, ie));
    }, K = async () => {
      if (!(I || !R())) {
        I = !0;
        try {
          const ie = [...r.values()].filter((ne) => ne.blocked ? !1 : Date.now() < ne.expiresAt ? !0 : ($(ne, { ...ne.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), V = (ne) => r.has(`msg_orca_${ne.turnTag}`);
          for (let ne = 0; ne < ie.length && R(); ne += 5) {
            const X = ie.slice(ne, ne + 5).filter(({ target: se }) => V(se));
            if (!X.length) continue;
            const be = qe.current, fe = await o.call(e, { targets: X.map(({ target: se }) => se) }).catch((se) => ({
              ok: !1,
              error: se instanceof Error ? se.message : String(se)
            }));
            if (!R() || qe.current !== be) return;
            for (const se of X) {
              if (!V(se.target) || qe.current !== be) continue;
              const je = fe.ok ? fe.replies.find((ke) => ke.requestId === se.target.requestId && ke.botId === se.target.botId) : void 0;
              await $(
                se,
                je ?? {
                  ...se.target,
                  status: "failed",
                  toolCalls: [],
                  error: fe.ok ? "Orca 未返回对应回执。" : fe.error
                },
                !fe.ok && "stale" in fe && fe.stale,
                be
              );
            }
            if (fe.ok && R() && qe.current === be && (fe.relayStatus && Ts(fe.relayStatus), fe.relayedTargets?.length)) {
              const se = Date.now(), je = [];
              for (const ke of fe.relayedTargets) {
                const us = `msg_orca_${ke.turnTag}`;
                r.has(us) || (r.set(us, {
                  target: ke,
                  expiresAt: se + Fs,
                  maxWallClockAt: se + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), je.push({
                  messageId: us,
                  senderType: "bot",
                  senderId: ke.botId,
                  senderName: ke.botName,
                  content: `已接力发送给「${ke.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [ke.botId],
                  sourceCarrier: t,
                  turnTrace: {
                    turnId: ke.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: ke.chatId,
                    startedAtMs: se,
                    ...ke.environment ? { orcaChatEnvironment: ke.environment } : {}
                  },
                  createdAtIso: new Date(se).toISOString()
                }));
              }
              je.length > 0 && (u.appendCollaborationMessages(je, ge, !1), _(500));
            }
          }
        } finally {
          I = !1, _(1e3);
        }
      }
    };
    return Ms.current = _, _(500), () => {
      g = !0, clearTimeout(S), Ms.current = () => {
      };
    };
  }, [e, E.id, B.projectChatEpoch, u]);
  const Ka = b.useMemo(
    () => Ml({
      roomMode: Ce.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Ue?.runtimeReachable,
      linkedBotCount: Ce.length
    }),
    [Ce.length, Ue?.runtimeReachable]
  );
  b.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ue,
      activeProjectRevision: E.revision,
      carrier: t === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: _e,
      linkedStudioBots: Ce.map((o) => o.botId),
      permissionMode: E.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: Rt.map((o) => o.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ue,
    E.revision,
    t,
    _e,
    Ce,
    E.permissionMode,
    Rt
  ]);
  const zt = () => {
    if (e?.discoverStudioBots) {
      mt(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ue
      }).then((o) => {
        Nt.current = o.groupBindingSignature;
        const r = Array.isArray(o?.discoveredBots) ? o.discoveredBots : [];
        Mt(o), Rs(r), un(o?.probeDurationMs), u.syncDiscoveredStudioBots(r), Ze(
          `已完成三信号探测（${Math.round(o?.probeDurationMs ?? 0)}ms）：已绑定 ${o?.linkedCount ?? 0}，可加入 ${o?.capableUnboundCount ?? 0}，无关已折叠 ${o?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        mt(!1);
      });
      return;
    }
    Io();
  }, Va = (o, r, g) => {
    const S = ge.find((T) => T.botId === o)?.displayName ?? o;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: o,
        displayName: S,
        projectPath: ue,
        action: r,
        attachVideoStudioMcp: g
      }).then((T) => {
        Ct(null), tt(T.ok ? "success" : "error"), Ze(T.messageZh), T.ok && zt();
      });
      return;
    }
    Rs(
      (T) => T.map((R) => {
        if (R.botId !== o) return R;
        const $ = r === "bind", _ = $ && (R.signals.hasVideoStudioMcp || !!g);
        return {
          ...R,
          linkState: $ ? _ ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: _,
            explicitProjectBinding: $
          }
        };
      })
    ), Ct(null), tt("success"), Ze(
      r === "bind" ? `已将「${S}」加入当前工程协作绑定。` : `已将「${S}」移出当前工程协作绑定。`
    );
  }, An = () => {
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
      sourceMode: pt,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), g.length > 0 && S.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: pt,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: g.map(I)
    }), S;
  }, Bn = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Xo(!0), We(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(pt),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([o, r]) => {
        Vs(o), Jo(
          r.length > 0 ? r : An()
        );
      }).catch((o) => {
        We(
          o instanceof Error ? o.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Xo(!1);
      });
      return;
    }
    y || Jo(An());
  }, bo = (o) => {
    Ki(o), We(null), ze(null), qo(!0), Bn();
  }, Za = (o) => {
    if (We(null), e?.importOrcaGroupToProject) {
      Ot(!0), e.importOrcaGroupToProject({
        ...o,
        projectPath: ue
      }).then((_) => {
        Is(_), Js(_.groupName), ot("success"), ze(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && u.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), zt();
      }).catch((_) => {
        We(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        Ot(!1);
      });
      return;
    }
    const r = Qo.find((_) => _.groupId === o.groupId), g = [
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
      We("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const T = S.find((_) => _.botId === o.defaultResponderBotId) ?? S[0], R = o.groupName ?? r?.name ?? "Orca 协作群", $ = S.map((_) => _.displayName);
    Js(R), T && u.setDefaultResponderBotId(T.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: S.map((_) => _.botId)
    }), Is({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: pt,
      groupName: R,
      linkedBotIds: S.map((_) => _.botId),
      defaultResponderBotId: T?.botId ?? null,
      memberStatuses: S.map((_, K) => ({
        roleKey: `group-member-${K + 1}`,
        requestedName: _.displayName,
        displayName: _.displayName,
        botId: _.botId,
        state: _.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: _.botId === T?.botId,
        hasVideoStudioMcp: _.hasVideoStudioMcp
      })),
      ...pt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Xn(
          R,
          $,
          ue
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${S.length} 位成员：${$.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    }), ot("success"), ze(
      `已接入团队「${R}」（共 ${S.length} 位成员：${$.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    );
  }, En = async (o) => {
    Is(o), Vs(o.modeUsed), Js(o.groupName);
    const r = o.linkedBotIds.length, g = o.memberStatuses.length > 0 && r === o.memberStatuses.length;
    if (o.cardPoppedInOrca === !0 || g) {
      qs(!1), ot("success"), ze(
        o.messageZh ?? `团队「${o.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), o.linkedBotIds.length > 0 && zt();
      return;
    }
    const I = o.botPromptText ?? o.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await xt(I) : !1) ? (qs(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (ot("info"), ze(
      o.targetHintZh ?? o.messageZh ?? Ns
    )) : (ot("warning"), ze(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (ot("info"), ze(
      o.targetHintZh ?? o.messageZh ?? Ns
    ))) : (qs(!0), ot("warning"), ze(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), o.linkedBotIds.length > 0 && zt();
  }, za = (o) => {
    if (We(null), e?.provisionTeamFromTemplate) {
      Ot(!0), e.provisionTeamFromTemplate({
        ...o,
        projectPath: ue
      }).then((K) => En(K)).catch((K) => {
        We(
          K instanceof Error ? K.message : "生成建队指令失败"
        );
      }).finally(() => {
        Ot(!1);
      });
      return;
    }
    const r = _l(o.templateId);
    if (!r) return;
    const g = o.selectedRoleKeys && o.selectedRoleKeys.length > 0 ? r.members.filter((K) => o.selectedRoleKeys.includes(K.roleKey)) : r.members, I = o.groupName?.trim() || r.defaultGroupName, S = g.map((K, ie) => {
      const V = o.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName;
      return {
        roleKey: K.roleKey,
        requestedName: V,
        displayName: V,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: o.defaultLeadRoleKey ? K.roleKey === o.defaultLeadRoleKey : ie === 0,
        hasVideoStudioMcp: !1
      };
    }), T = g.map((K, ie) => ({
      name: o.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName,
      purpose: K.purposeOneLine,
      isDefaultLead: o.defaultLeadRoleKey ? K.roleKey === o.defaultLeadRoleKey : ie === 0
    })), R = Al({
      groupName: I,
      members: T,
      ...o.worktreeSelector ? { worktreeSelector: o.worktreeSelector } : {}
    }), $ = T.map(
      (K) => Bl({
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
      offerCommands: $,
      modeUsed: pt,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: S,
      ...pt === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Xn(
          I,
          S.map((K) => K.displayName),
          ue
        )
      } : {},
      messageZh: Ns
    };
    En(_);
  }, Wa = (o) => {
    if (We(null), e?.refreshTemplateProvisioningStatus) {
      Ot(!0), e.refreshTemplateProvisioningStatus({
        ...o,
        projectPath: ue
      }).then((r) => {
        Is(r), Vs(r.modeUsed);
        const g = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        ot(g > 0 ? "success" : "info"), ze(
          r.messageZh ?? `已刷新：当前已就绪 ${g} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && zt();
      }).catch((r) => {
        We(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Ot(!1);
      });
      return;
    }
    ot("info"), ze(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, qa = (o, r) => {
    const g = async (I) => {
      if (!I.ok) {
        Ct(I.botPromptText || null), tt("error"), Ze(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Qs(!1), Ct(null), tt("success"), Ze(I.messageZh);
        return;
      }
      if (Ct(I.botPromptText), !await xt(I.botPromptText)) {
        Qs(!0), tt("warning"), Ze(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Qs(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        tt("warning"), Ze(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${o}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      tt("info"), Ze(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: o, purpose: r }).then((I) => g(I)).catch((I) => {
        Ct(null), tt("error"), Ze(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = Rl({ name: o, purpose: r }), S = xl(o);
      g({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: S,
        messageZh: S
      });
    } catch (I) {
      Ct(null), tt("error"), Ze(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, wn = (o) => {
    u.setDefaultResponderBotId(o, {
      roomMode: Ce.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: Ce.map((g) => g.botId)
    }), Rs(
      (g) => g.map((I) => ({ ...I, isDefaultLead: I.botId === o }))
    );
    const r = ge.find((g) => g.botId === o);
    Y(
      `已将「${r?.displayName ?? o}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, yo = async (o) => {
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
    return na(r), r;
  }, Dn = (o, r) => {
    if (!Ps || Fo(o) || r && r.length > 0) return !1;
    const g = [
      ...ge,
      ...wt(_e)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((S) => !!S).map((S) => S.trim().replace(/^@/, "").toLowerCase())
    );
    return wl(o, g).length === 0;
  }, On = U === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", cs = async (o, r) => {
    if (Dn(r.content, r.explicitMentions)) {
      ce(On);
      return;
    }
    const g = Ie.current, I = () => Ie.current === g && u.isCurrentChatSession(E.id, B.projectChatEpoch);
    if (!I()) return;
    on(({ [o]: T, ...R }) => R);
    let S;
    try {
      const T = Date.now(), R = E.tracks.flatMap((K) => K.clips), $ = r.rotateOnModelChange ?? da, _ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: t,
        requireOrca: !0,
        ...Fe && !r.environmentId ? { environmentId: Fe } : {},
        ...Zt && !$ && !r.preferredSessionId && lt ? {
          preferredSessionId: Zt,
          preferredSessionBotId: lt
        } : {},
        ...nt && !r.agentId ? { agentId: nt } : {},
        ...St && !r.modelId ? { modelId: St } : {},
        ...os && !r.effort ? { effort: os } : {},
        ...$ ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: E.name.slice(0, 256),
          width: E.settings.width,
          height: E.settings.height,
          fps: E.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((K, ie) => Math.max(
            K,
            es(ie.timelineStart) + es(ie.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Ps ? void 0 : _e ?? void 0,
          liveProject: E
        }
      });
      if (!I()) return;
      if ($ && _?.ok && Lt(!1), _?.dispatchedTargets?.length) {
        const K = Date.now();
        ks((X) => {
          const be = { ...X };
          for (const fe of _.dispatchedTargets)
            fe.botId && fe.chatId && (be[fe.botId] = fe.chatId);
          return be;
        }), u.appendCollaborationMessages(_.dispatchedTargets.map((X) => ({
          messageId: `msg_orca_${X.turnTag}`,
          senderType: "bot",
          senderId: X.botId,
          senderName: X.botName,
          content: `已发送给「${X.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [X.botId],
          sourceCarrier: t,
          turnTrace: {
            turnId: X.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: X.chatId,
            startedAtMs: T,
            orcaChatEnvironment: X.environment
          },
          createdAtIso: new Date(T).toISOString()
        })), ge, !1);
        const ie = u.getCollaborationRoom().messages, V = [];
        let ne = !1;
        for (const X of _.dispatchedTargets) {
          const be = `msg_orca_${X.turnTag}`;
          if (ie.some(
            (se) => se.messageId === be && se.turnTrace?.state === "working"
          ))
            g.set(be, {
              target: X,
              expiresAt: K + Fs,
              maxWallClockAt: K + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), ne = !0;
          else {
            const se = u.findConvergedCollaborationMessage(be, X.turnTag);
            se && V.push(se);
          }
        }
        ne && (u.setActivePendingMessageIds(new Set(Ie.current.keys())), Ms.current(500));
        for (const X of V)
          if (await fi(u, X, e, Wt), !I()) return;
      }
      _?.failedTargets?.length ? S = {
        error: _.error || _.messageZh,
        errorCode: _.errorCode,
        recoverableActions: _.recoverableActions,
        botIds: _.failedTargets.map(({ botId: K }) => K)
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
      on((R) => ({ ...R, [o]: T }));
    }
  }, Qa = async () => {
    qe.current += 1;
    const o = qe.current;
    for (const [r] of Ie.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (Ie.current.clear(), u.setActivePendingMessageIds(/* @__PURE__ */ new Set()), Ts(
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
        ...no?.activeChainId ? { rootUserMessageId: no.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && qe.current === o && u.isCurrentChatSession(E.id, B.projectChatEpoch) && Ts(r.relayStatus);
    }
    Y("已停止团队协作，后续接力已取消。");
  }, Nn = b.useRef(/* @__PURE__ */ new Set()), jn = E.name && E.name.trim() && E.name.trim() !== "未命名工程" ? E.name.trim().toLowerCase().slice(0, 48) : "commercial-video", ls = async (o) => {
    ce(null);
    const r = Fo(o.content);
    if (r === "/handoff-orca") {
      await yo();
      return;
    }
    if (Dn(o.content)) {
      ce(On);
      return;
    }
    const g = `${E.id}:${B.projectChatEpoch}`, I = E.tracks.every(($) => $.clips.length === 0), S = vo.messages.length > 0;
    let T = o.content;
    if (!Us(r) && I && !S && !Nn.current.has(g) && (Nn.current.add(g), e?.manageAestheticSim))
      try {
        const $ = await e.manageAestheticSim({
          action: "query",
          scopeTag: jn,
          limit: 5
        });
        if (!u.isCurrentChatSession(E.id, B.projectChatEpoch))
          return;
        if ($.ok && $.rules.length > 0) {
          const _ = ql($.rules);
          _ && !T.includes("[OVS-Aesthetic-SIM]") && (T = `${_}

${T}`);
        }
      } catch {
      }
    if (!Us(r) && Ce.length > 0) {
      const $ = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: $,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: o.content.trim() || "（已附加素材文件）",
        attachments: o.attachments ? [...o.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: t,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ge, !1), await cs($, { ...o, content: T });
      return;
    }
    const R = u.dispatchCollaborationRoomTurn(
      {
        content: o.content,
        attachments: o.attachments,
        sourceCarrier: t
      },
      wt(_e)
    );
    if (!R.ok) {
      ce(R.messageZh);
      return;
    }
    Us(r) && Y(R.summaryZh), R.linkedPatchId && it(R.linkedPatchId);
  }, Io = () => {
    if (!e?.probeOrcaHost) {
      Mt(No);
      return;
    }
    mt(!0), e.probeOrcaHost().then((o) => {
      Mt(o), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: o.runtimeReachable
      });
    }).finally(() => {
      mt(!1);
    });
  }, $n = () => {
    e?.openOrcaApp && e.openOrcaApp().then((o) => {
      o.ok && Io();
    });
  }, Co = async () => {
    const o = ue ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        o
      );
      return r.ok && r.filePath ? (at(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), ct(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return o;
  }, Ja = async () => {
    Kt(!0), He(null);
    try {
      const o = await Co();
      if (!o)
        return He(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = o.split(/[/\\]/).pop() ?? o;
      return He(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), o;
    } catch (o) {
      return He(Xt(o)), null;
    } finally {
      Kt(!1);
    }
  }, So = () => {
    e?.openProjectFile && e.openProjectFile().then((o) => {
      o && (u.applyExternalProjectDocument(o.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: o.filePath, liveSyncPhase: "watching" }), Je.current = o.filePath, at(o.filePath), ct(`已打开：${o.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ie.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(o.filePath).then((r) => {
        u.setGitHubBinding(r);
      }).catch(() => {
      }));
    });
  }, Xa = () => {
    e?.listLocalProjects && (N(!0), e.listLocalProjects().then((o) => bs(o)).catch(() => {
    }).finally(() => N(!1)));
  }, Ya = (o) => {
    e?.openLocalProjectByPath && e.openLocalProjectByPath(o).then((r) => {
      r && (Tt(!1), is(void 0), Ne(!1), u.applyExternalProjectDocument(r.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), Je.current = r.filePath, at(r.filePath), ct(`已打开：${r.filePath.split(/[/\\]/).pop()}`), u.reconcileOrphanedWorkingTurns({
        activePendingMessageIds: new Set(Ie.current.keys()),
        staleThresholdMs: 15 * 6e4
      }), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((g) => {
        u.setGitHubBinding(g);
      }).catch(() => {
      }));
    });
  }, er = () => {
    e?.newProject && e.newProject().then((o) => {
      Tt(!1), is(void 0), Ht({ scopeKey: ht.current, urls: {} }), Ne(!1), Y(null), ce(null), Je.current = o.orcaConnection?.boundProjectPath ?? null, at(o.orcaConnection?.boundProjectPath ?? null), ct("已新建工程"), u.applyExternalProjectDocument(o);
    }).catch((o) => {
      ct(o instanceof Error ? o.message : String(o));
    });
  }, tr = () => {
    !e?.importProjectAsTimelineDialog || Te || (Le(!0), e.importProjectAsTimelineDialog().then((o) => {
      if (!o) return;
      u.importProjectAsTimeline(o.project) && Y(`已将「${o.project.name}」导入为新时间轴。`);
    }).catch((o) => {
      ce(o instanceof Error ? o.message : "导入工程时间轴失败。");
    }).finally(() => {
      Le(!1);
    }));
  }, Ln = () => {
    const o = u.getSnapshot().project, r = $o(o), g = Dt(o);
    return r.find((I) => I.id === g)?.name ?? "主时间轴";
  }, Wt = async () => {
    if (!q || !e?.createGitCheckpoint) return;
    const o = Je.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (!(!o || e.isAutomaticLiveProjectPath?.(o)))
      try {
        const r = u.sanitizeProjectForSave(u.getSnapshot().project);
        await e.saveProjectFile?.(r, o, !1);
        const g = await e.createGitCheckpoint({
          projectFilePath: o,
          localOnly: !0,
          message: `自动快照：Agent 修改前（${Ln()}）`
        });
        g.binding && u.setGitHubBinding(g.binding), xe && Es();
      } catch {
      }
  }, Es = () => {
    const o = Je.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, r = o && !e?.isAutomaticLiveProjectPath?.(o) ? o : null;
    r && e?.inspectGitHubBinding && e.inspectGitHubBinding(r).then((g) => u.setGitHubBinding(g)).catch(() => {
    }), e?.listGitHubAccountRepos && (Q(!0), e.listGitHubAccountRepos().then((g) => G(g)).catch(() => {
    }).finally(() => Q(!1))), r && e?.listGitVersionHistory && (oe(!0), e.listGitVersionHistory({ projectFilePath: r, limit: 20 }).then((g) => te(g)).catch(() => {
    }).finally(() => oe(!1)));
  }, sr = (o) => {
    const r = Je.current ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null, g = r && !e?.isAutomaticLiveProjectPath?.(r) ? r : null;
    !g || !e?.rollbackGitVersion || (Kt(!0), He(null), e.rollbackGitVersion({ projectFilePath: g, targetSha: o }).then((I) => {
      I.binding && u.setGitHubBinding(I.binding), I.ok && I.restoredProject ? (Tt(!1), is(void 0), u.applyExternalProjectDocument(I.restoredProject), He(I.message), Es()) : He(Xt(I.message, I.code));
    }).catch((I) => {
      He(Xt(I));
    }).finally(() => {
      Kt(!1);
    }));
  }, ko = (o = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, ue, o).then((r) => {
      r.ok && r.filePath && (r.filePath !== ue && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), at(r.filePath), ct(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, or = (o) => {
    In(!0), ce(null), u.runFourBotDemoPipeline({ templateId: o }).then((r) => {
      const g = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Ge["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: t,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: g
      };
      u.appendCollaborationMessages([I], ge), Y(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && it(r.patchIds[0]);
    }).finally(() => {
      In(!1);
    });
  }, nr = (o, r) => {
    Kt(!0), He(null), hu({
      action: o,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: ue,
      bindProject: Co
    }).then((g) => {
      He(g.statusMessage), Es();
    }).catch((g) => {
      He(Xt(g));
    }).finally(() => {
      Kt(!1);
    });
  }, Fn = (o) => {
    ce(null), Wt().then(() => {
      const r = u.acceptBotPatch(o);
      if (!r.ok) {
        ce(r.error ?? "采纳提案失败");
        return;
      }
      kt === o && it(null), Y("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
    });
  }, ds = async (o, r, g) => {
    if (!st.current.has(o.decisionId)) {
      if (ce(null), o.providerBudgetRequest) {
        const I = o.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const S = e?.rejectUniversalProviderBudget;
          st.current.add(o.decisionId), ys(new Set(st.current));
          try {
            S && await Promise.resolve(S({ decisionId: o.decisionId })).catch(
              () => {
              }
            );
          } finally {
            st.current.delete(o.decisionId), ys(new Set(st.current)), u.removePendingNeedsMeCard(o.decisionId), Y(
              U === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const S = r.payload?.maxBudgetCeilingUsd, T = typeof S == "number" && Number.isFinite(S) && S > 0 ? S : I.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ce(
              U === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          st.current.add(o.decisionId), ys(new Set(st.current));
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
              ce(R.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(o.decisionId), Y(
              U === "zh-CN" ? `已授权 ${I.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${I.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const $ = Ce.find((K) => K.botId === _e) ?? Ce[0], _ = Ps && $ ? `@${$.displayName} ` : "";
            ls({
              content: `${_}已批准 ${I.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            ce(
              R instanceof Error ? R.message : U === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            st.current.delete(o.decisionId), ys(new Set(st.current));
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
        S.ok ? (Pt(null), Y(
          `已采纳冲突方案（${S.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ce(S.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (I) {
          if (r.actionType === "cancel")
            u.rejectTimelineEditProposal(I), Y("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            await Wt();
            const T = u.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: o.decisionId
            });
            T.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(T.messageZh);
          } else {
            await Wt();
            const T = u.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            T.ok ? Y("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(T.messageZh);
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
            ce(R.messageZh);
            return;
          }
          if (R.cancelled) {
            Y(R.messageZh);
            return;
          }
          ja();
          return;
        }
        if (r.payload?.redoBots) {
          u.dismissNeedsMeCard(o.decisionId), Y("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(o.decisionId), Y("已按你的选择处理待决策项。");
      }
    }
  }, Un = (o, r) => {
    const g = r.trim();
    if (!g) return;
    if (g.includes("本地") || g.includes("免费") || g.includes("0")) {
      const S = o.options.find((T) => T.actionType === "downgrade_local");
      if (S) {
        ds(o, S);
        return;
      }
    }
    if (g.includes("取消") || g.includes("停止") || g.includes("保留")) {
      const S = o.options.find((T) => T.actionType === "cancel");
      if (S) {
        ds(o, S);
        return;
      }
    }
    const I = o.options.find((S) => S.recommended) ?? o.options[0];
    I && (ds(o, I), Y(`已收到自由回复「${g}」，按推荐路径继续执行。`));
  }, Hn = (o) => {
    const r = u.rollbackConflictResolution({
      auditId: o,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      ce(r.messageZh);
      return;
    }
    ce(null), Y(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ir = async (o, r) => {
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
  }, xt = async (o) => {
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
  }, ar = b.useCallback((o) => u.renameProject(o), [u]), rr = b.useCallback(() => {
    De(!1), Be(!1), Re((o) => !o);
  }, []), cr = b.useCallback(() => {
    De(!1), Be(!1), ye(!1), Pe((o) => !o);
  }, []), lr = J(() => {
    Re(!1), Pe(!1), De(!1), Be(!1), ye((o) => {
      const r = !o;
      return r && Xa(), r;
    });
  }), Gn = b.useCallback(() => Ne((o) => !o), []), dr = b.useCallback(() => {
    De(!1), ye(!1), Be((o) => !o);
  }, []), ur = b.useCallback(() => {
    pn("otio"), ao(!0);
  }, []), pr = b.useCallback(
    () => le((o) => o === "zh-CN" ? "en-US" : "zh-CN"),
    []
  ), hr = b.useCallback(() => {
    Re(!1), Pe(!1), Be(!1), ye(!1), De((o) => !o);
  }, []), mr = b.useCallback((o) => u.canUndoChatActions(o), [u]), gr = b.useCallback((o) => {
    u.undoChatActions(o);
  }, [u]), fr = J((o) => {
    Wt().then(
      () => u.adoptChatActions(o, e?.importActionLocalMedia, e?.prepareChatMedia)
    );
  }), vr = J((o, r, g) => {
    u.confirmChatMedia(
      o,
      r,
      g,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia
    );
  }), br = J((o, r) => {
    u.confirmAllChatMedia(
      o,
      r,
      e?.confirmChatMedia,
      e?.prepareChatMedia,
      e?.probeChatMedia,
      e?.importActionLocalMedia
    );
  }), yr = b.useCallback((o) => {
    ra(o), jt(null), $t(null);
  }, []), Ir = J((o) => {
    so(o), jt(null), $t(null), Zt && Lt(!0);
  }), Cr = J((o, r) => {
    jt(o), r && $t(r), Zt && Lt(!0);
  }), Sr = J((o) => {
    $t(o), Zt && Lt(!0);
  }), kr = J(() => {
    const o = _e ?? Ce[0]?.botId;
    !o || !e?.listMemberSessions || (rn(!0), e.listMemberSessions({ environmentId: Fe, memberId: o }).then((r) => Ss(r)).catch(() => Ss([])).finally(() => rn(!1)));
  }), Pr = J((o) => {
    lt && ks((r) => ({
      ...r,
      [lt]: o
    })), Lt(!1);
  }), Tr = J(() => {
    const o = lt;
    !o || !e?.ensureMemberSession || e.ensureMemberSession({
      environmentId: Fe,
      memberId: o,
      ...nt ? { agentId: nt } : {},
      ...St ? { modelId: St } : {},
      ...os ? { effort: os } : {},
      rotateOnModelChange: !0,
      forceNewSession: !0
    }).then((r) => {
      r.ok ? (ks((g) => ({
        ...g,
        [o]: r.session.sessionId
      })), Ss((g) => [r.session, ...g]), Lt(!1), Y(`已为成员开启新对话：${r.session.title}`)) : ce(r.error);
    });
  }), Mr = J((o, r) => {
    e?.renameMemberSession && e.renameMemberSession({
      environmentId: Fe,
      sessionId: o,
      title: r
    }).then((g) => {
      g.ok && Ss(
        (I) => I.map((S) => S.sessionId === o ? { ...S, title: g.title } : S)
      );
    });
  }), Rr = b.useCallback((o) => ma(o), []), xr = J((o) => {
    ls({ ...o, deliveryMode: "steer_now" });
  }), _r = J(async (o) => {
    if (!e?.resolveRuntimeApproval) return;
    const r = await e.resolveRuntimeApproval(o);
    return Y(r.messageZh), r;
  }), Ar = J((o, r) => {
    const g = Xs[o.messageId], I = g && "error" in g ? g.botIds : void 0;
    if (r.kind === "cold_launch")
      ks((S) => {
        const T = { ...S };
        for (const R of I ?? (lt ? [lt] : []))
          delete T[R];
        return T;
      }), cs(o.messageId, {
        content: o.content,
        attachments: o.attachments,
        explicitMentions: I,
        rotateOnModelChange: !0
      });
    else if (r.kind === "switch_fallback_model") {
      const S = to.find((R) => R.modelId !== St) ?? to[0], T = Ys.find((R) => R.agentId !== nt) ?? Ys[0];
      S && jt(S.modelId), T && so(T.agentId), cs(o.messageId, {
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
  }), Br = J((o, r) => {
    ln(o ?? _e ?? null), cn(r ?? "soul"), oo(!0);
  }), Er = J(wn), wr = b.useCallback(() => ut(!0), []), Dr = J(() => bo("import-group")), Or = J(() => bo("create-template")), Nr = J(yo), jr = b.useCallback(
    (o) => !!Ie.current.get(o)?.blocked,
    []
  ), $r = J((o) => {
    const r = Ie.current.get(o);
    if (!r?.blocked) return;
    r.blocked = !1, r.failures = 0;
    const g = Date.now();
    r.expiresAt = g + Fs, r.maxWallClockAt = Math.max(r.maxWallClockAt, g + 30 * 6e4), u.updateCollaborationMessageTurnState(o, "working", {
      recordHistory: !1,
      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
    }), Ms.current(0);
  }), Lr = J((o) => {
    const r = Xs[o.messageId];
    r && "error" in r && cs(o.messageId, {
      content: o.content,
      attachments: o.attachments,
      explicitMentions: r.botIds
    });
  }), Fr = J(ls), Ur = b.useCallback((o) => {
    const r = Ie.current.delete(o);
    u.setActivePendingMessageIds(new Set(Ie.current.keys())), u.updateCollaborationMessageTurnState(o, "interrupted", {
      recordHistory: !r,
      trace: { thinkingSummary: void 0, completedAtMs: Date.now() }
    }), Y(
      r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。"
    );
  }, [u]), Hr = b.useCallback((o) => {
    ya((r) => [...r, o]), Y(`已加入追问队列：${o}`);
  }, []), Gr = J(or), Kr = J((o) => {
    ls({ content: o });
  }), Vr = J(
    async ({ videoPath: o, contactSheetPngPath: r }) => !o || !e?.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
      videoPath: o,
      ...r ? { outputPngPath: r } : {},
      includePreviewDataUrl: !0
    })).previewDataUrl
  ), Zr = J(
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
  ), zr = b.useCallback(() => {
    pn("local-render"), ao(!0);
  }, []), Wr = J(Fn), qr = b.useCallback((o) => {
    u.retryBotPatch(o);
  }, [u]), Qr = J((o) => {
    u.rejectBotPatch(o), kt === o && it(null);
  }), Jr = J((o) => {
    Pt(null), Qe && kt === o ? Ne(!1) : (it(o), Ne(!0));
  }), Xr = b.useCallback((o, r) => {
    u.promoteTake(o, r);
  }, [u]), Yr = J((o) => {
    u.setExecutionPermissionMode(o, {
      syncPermissionMode: e?.setPermissionMode,
      prepareMedia: e?.prepareChatMedia,
      importMedia: e?.importActionLocalMedia
    }), Y({
      plan_only: "已切换为「仅计划」",
      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
    }[o]);
  }), ec = J((o, r) => {
    const g = E.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(g, r);
    u.updateBudgetGuard({
      runCostCapUsd: o,
      projectCostCapUsd: r,
      cycleCostCapUsd: I
    }), Y(
      `已更新预算护栏：单次上限 $${o.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
    );
  }), tc = b.useCallback(() => {
    ce(null);
    const o = u.runDemoCostApprovalScenario();
    Y(
      `已完成增量内容指纹对比（${o.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${o.proposal.totalEstimatedCostUsd.toFixed(2)}。`
    );
  }, [u]), sc = b.useCallback(() => {
    ce(null);
    const o = u.runDemoMultiBotConflictScenario();
    Y(
      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${o.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
    );
  }, [u]), oc = b.useCallback(() => {
    ce(null), u.runDemoBudgetCapCircuitBreakerScenario().then((o) => {
      o && Y(o.messageZh);
    });
  }, [u]), nc = J(ds), ic = J(Un), ac = J((o, r) => {
    Qe && ns?.candidateId === o ? (Ne(!1), Pt(null)) : (it(null), Pt({ candidateId: o, patch: r }), Ne(!0));
  }), rc = b.useCallback((o) => {
    u.updateAutoApprovePolicy({
      mode: o ? "authorized_bot_auto" : "manual_only",
      allowedArbiterBotIds: o ? ["director-bot"] : []
    });
  }, [u]), cc = J(Hn), lc = b.useCallback(() => xs(!0), []), dc = J(() => {
    Qa();
  }), uc = b.useCallback(() => {
    ce(null);
    const o = u.previewShotModelRouting(!0);
    Sa(o);
    const r = o.filter(
      (I) => I.chosenChannel === "local_motion_graphic_ae"
    ).length, g = o.reduce(
      (I, S) => I + S.estimatedCostUsd,
      0
    );
    Y(
      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${o.length - r} 个镜头选用已勾选的 fal 模型（预估 $${g.toFixed(2)}）。${o.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
    );
  }, [u]), pc = J((o) => {
    Pn(o);
  }), Kn = J(So), hc = b.useCallback(() => {
    M.restoreExpandedZone(), Me(!0), D((o) => o + 1);
  }, [M.restoreExpandedZone]), mc = b.useCallback(() => Tt((o) => !o), []), Vn = b.useCallback(() => u.undo(), [u]), Zn = b.useCallback(() => u.redo(), [u]), gc = b.useCallback(() => Pa((o) => !o), []), fc = J(() => {
    Pn();
  }), vc = b.useCallback((o) => u.selectClip(o), [u]), bc = b.useCallback((o) => u.scrubPlayhead(o), [u]), yc = b.useCallback((o) => u.splitClipAtPlayhead(o), [u]), Ic = b.useCallback((o, r) => u.splitClipAtFrame(o, r), [u]), Cc = b.useCallback(
    (o, r, g) => u.moveClip(o, r, g),
    [u]
  ), Sc = b.useCallback(
    (o, r, g) => u.trimClip(o, r, g),
    [u]
  ), kc = b.useCallback((o) => u.rippleDeleteClip(o), [u]), Pc = b.useCallback((o) => u.closeTrackGaps(o), [u]), Tc = b.useCallback(() => {
    u.snapCutsToBeats({ redetect: !0 });
  }, [u]), Mc = b.useCallback((o) => u.toggleTrackSolo(o), [u]), Rc = b.useCallback((o) => u.toggleTrackMute(o), [u]), xc = b.useCallback((o) => u.toggleTrackLock(o), [u]), _c = b.useCallback(() => {
    u.addVideoTrack();
  }, [u]), Ac = b.useCallback(() => {
    u.addAudioTrack();
  }, [u]), Bc = b.useCallback(
    (o, r) => {
      u.insertMediaClip(o, r);
    },
    [u]
  ), Ec = b.useCallback(
    (o, r, g) => {
      u.upsertSubtitleCue(o, r, g);
    },
    [u]
  ), wc = b.useCallback(() => u.beginHumanTimelineTransaction(), [u]), Dc = b.useCallback(() => {
    u.endHumanTimelineTransaction();
  }, [u]);
  return /* @__PURE__ */ me.jsxs(
    "div",
    {
      ref: Z,
      className: `workbench-root aio-workbench-root ${j.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: M.layoutStyle,
      "data-theme": pe,
      "data-locale": U,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": t,
      "data-embed-bot-chat": String(j.embedBotChat),
      "data-resizing": String(M.isResizing),
      "data-expanded-zone": M.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ me.jsx(
          wd,
          {
            projectName: E.name,
            locale: U,
            carrierMode: t,
            linkedGroupLabel: en ?? (Ce.length > 0 ? `Orca 协作群 · ${Ce.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Ga?.displayName ?? null,
            splitCompareOpen: Qe,
            pluginProposalsOpen: Oe,
            orcaConnection: E.orcaConnection,
            orcaHostProbe: Ue,
            activeBotCount: Ha,
            pendingProposalCount: as.length,
            pendingNeedsMeCount: Rt.length,
            githubBinding: E.githubBinding,
            orcaPopoverOpen: z,
            githubPopoverOpen: xe,
            systemPopoverOpen: Ke,
            projectMenuOpen: Ve,
            onRenameProject: ar,
            onToggleProjectMenu: lr,
            onToggleOrcaPopover: rr,
            onToggleGitHubPopover: cr,
            onToggleSplitCompare: Gn,
            onTogglePluginProposals: dr,
            onOpenExportModal: ur,
            onToggleLocale: pr,
            onToggleSystemPopover: hr
          }
        ),
        !j.embedBotChat && /* @__PURE__ */ me.jsx(
          $l,
          {
            open: Oe,
            locale: U,
            pendingPatches: as,
            pendingNeedsMeCards: Rt,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: Mn,
            autoApprovePolicy: E.autoApprovePolicy,
            conflictAuditLog: Rn,
            rolledBackAuditIds: E.rolledBackAuditIds ?? [],
            activeComparePatchId: Qe ? fo?.patchId ?? null : null,
            activeCompareCandidateId: Qe ? ns?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Yo,
            onClose: () => Be(!1),
            onAcceptPatch: Fn,
            onRejectPatch: (o) => {
              u.rejectBotPatch(o), kt === o && it(null);
            },
            onToggleComparePatch: (o) => {
              Pt(null), Qe && kt === o ? Ne(!1) : (it(o), Ne(!0));
            },
            onSelectNeedsMeOption: ds,
            onFreeformNeedsMeReply: Un,
            onToggleSplitCompareCandidate: (o, r) => {
              Qe && ns?.candidateId === o ? (Ne(!1), Pt(null)) : (it(null), Pt({ candidateId: o, patch: r }), Ne(!0));
            },
            onToggleAutoApprovePolicy: (o) => {
              u.updateAutoApprovePolicy({
                mode: o ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: o ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Hn
          }
        ),
        /* @__PURE__ */ me.jsx(
          Ll,
          {
            open: z,
            locale: U,
            projectName: E.name,
            orcaHostProbe: Ue,
            orcaConnection: E.orcaConnection,
            orcaGroupTitle: tn,
            discoveredBots: ge,
            boundProjectPath: ue,
            probing: Cn,
            onClose: () => Re(!1),
            onRecheckHost: Io,
            onOpenOrcaApp: yo,
            onImportTeam: () => {
              Re(!1), bo("import-group");
            },
            onBindAndWatchProject: Co,
            onCopyText: xt
          }
        ),
        /* @__PURE__ */ me.jsx(
          Fl,
          {
            open: Ve,
            locale: U,
            boundProjectPath: ue,
            projects: ts,
            loading: C,
            statusMessage: Sn,
            onClose: () => ye(!1),
            onOpenNativeDialog: e?.openProjectFile ? So : void 0,
            onNewProject: e?.newProject ? er : void 0,
            onSaveProject: e?.saveProjectFile ? () => ko() : void 0,
            onOpenKnownProject: Ya
          }
        ),
        /* @__PURE__ */ me.jsx(
          Ul,
          {
            open: xe,
            locale: U,
            githubBinding: E.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ue) ? null : ue,
            projectName: E.name,
            activeTimelineName: Ln(),
            accountContext: F,
            accountLoading: W,
            versionHistory: de,
            historyLoading: he,
            autoCheckpointEnabled: q,
            busy: wa,
            statusMessage: Da,
            onClose: () => Pe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Ja : void 0,
            onRefreshContext: Es,
            onCopyText: xt,
            onOpenExternalUrl: (o) => {
              e?.openExternalGitHubUrl?.(o);
            },
            onToggleAutoCheckpoint: re,
            onRollbackVersion: sr,
            onRunAction: nr
          }
        ),
        /* @__PURE__ */ me.jsx(
          Hl,
          {
            open: Ke,
            locale: U,
            revision: E.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: ue,
            diagnostics: Ba,
            statusNote: Sn,
            onClose: () => De(!1),
            onOpenProjectFile: e?.openProjectFile ? So : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((o) => {
                Tt(!1), is(void 0), Ht({ scopeKey: ht.current, urls: {} }), Ne(!1), Y(null), ce(null), Je.current = o.orcaConnection?.boundProjectPath ?? null, at(o.orcaConnection?.boundProjectPath ?? null), ct("已新建工程"), u.applyExternalProjectDocument(o);
              }).catch((o) => {
                ct(o instanceof Error ? o.message : String(o));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => ko() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => ko(!0) : void 0,
            onOpenModelSettings: () => xs(!0)
          }
        ),
        /* @__PURE__ */ me.jsxs(
          "div",
          {
            className: `aio-main-stage ${j.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              j.embedBotChat && /* @__PURE__ */ me.jsx(
                Dd,
                {
                  canUndoChatActions: mr,
                  onUndoChatActions: gr,
                  onAdoptChatActions: fr,
                  onConfirmChatMedia: vr,
                  onConfirmAllChatMedia: br,
                  teamLiveStatus: B.teamLiveStatus,
                  locale: U,
                  demoBusy: xa,
                  demoStatusMessage: _a,
                  pendingPatches: as,
                  takeProposals: La,
                  activeComparePatchId: Qe ? fo?.patchId ?? null : null,
                  activeCompareCandidateId: Qe ? ns?.candidateId ?? null : null,
                  guardrailMessage: Aa,
                  permissionMode: E.permissionMode,
                  budgetGuard: E.budgetGuard,
                  costLedger: E.costLedger ?? Et,
                  vaultRecords: Ra,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? ho : void 0,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: Rt,
                  conflictSessions: Mn,
                  autoApprovePolicy: E.autoApprovePolicy,
                  conflictAuditLog: Rn,
                  rolledBackAuditIds: $a,
                  roomTitle: en,
                  orcaGroupTitle: tn,
                  roomMode: Ce.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Ue?.runtimeReachable,
                  discoveredBots: ge,
                  defaultResponderBotId: _e,
                  roomMessages: vo.messages,
                  harnessManifest: Ka,
                  continueInOrcaNote: oa,
                  orcaDispatchFeedback: Xs,
                  projectName: E.name,
                  environments: ia,
                  activeEnvironmentId: Fe,
                  onSelectEnvironment: yr,
                  installedEngines: Ys,
                  loadingEngines: ca,
                  engineModels: to,
                  loadingModels: la,
                  selectedAgentId: nt,
                  selectedModelId: St,
                  selectedEffort: os,
                  onSelectEngine: Ir,
                  onSelectModel: Cr,
                  onSelectEffort: Sr,
                  memberSessions: ua,
                  activeSessionId: Zt,
                  loadingSessions: ha,
                  onOpenSessionsPopover: kr,
                  onSelectSession: Pr,
                  onCreateNewSession: Tr,
                  onRenameSession: Mr,
                  mentionOnlyMode: Ps,
                  onToggleMentionOnlyMode: Rr,
                  onSteerNowMessage: xr,
                  onResolveRuntimeApproval: _r,
                  onRecoverFailedMessage: Ar,
                  onOpenRoleSoulEditor: Br,
                  queuedFollowUps: ba,
                  nativeFollowUp: Ce.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Er,
                  onOpenManageBotsDrawer: wr,
                  onOpenImportOrcaGroupWizard: Dr,
                  onOpenCreateTeamTemplateWizard: Or,
                  onContinueInOrca: Nr,
                  canRetryOrcaReply: jr,
                  onRetryOrcaReply: $r,
                  onRetryOrcaDispatch: Lr,
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Fr,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Yo,
                  onUpsertNeedsMeCard: Wi,
                  onDismissNeedsMeCard: qi,
                  onInterruptTurn: Ur,
                  onQueueFollowUp: Hr,
                  onRunFourBotDemo: Gr,
                  onSendInstruction: Kr,
                  defaultAestheticScopeTag: jn,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? Vr : void 0,
                  onSubmitTasteCorrection: Zr,
                  onDirectExportFromAesthetic: zr,
                  onAcceptPatch: Wr,
                  onRetryPatch: qr,
                  onRejectPatch: Qr,
                  onToggleComparePatch: Jr,
                  onPromoteTakeProposal: Xr,
                  onChangePermissionMode: Yr,
                  onUpdateBudgetCap: ec,
                  onTriggerDemoCostApproval: tc,
                  onTriggerDemoConflict: sc,
                  onTriggerDemoBudgetCap: oc,
                  onSelectNeedsMeOption: nc,
                  onFreeformNeedsMeReply: ic,
                  onToggleSplitCompareCandidate: ac,
                  onToggleAutoApprovePolicy: rc,
                  onRollbackConflictAudit: cc,
                  shotRoutingPreview: Ca,
                  onOpenModelSettings: lc,
                  virtualGroupRelayStatus: no,
                  onStopTeamCollaboration: dc,
                  onTriggerShotRoutingPreview: uc
                }
              ),
              j.embedBotChat && M.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                Bo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: U === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: M.leftHubWidth,
                  min: M.bounds.leftMin,
                  max: M.bounds.leftMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setLeftHubWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                Od,
                {
                  locale: U,
                  embedBotChat: j.embedBotChat,
                  project: E,
                  activeClip: Oa,
                  auditioning: !!mo,
                  activeGraph: kn,
                  playbackUrls: lo,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ue,
                  luts: E.luts,
                  playhead: E.playhead,
                  subscribePlayhead: u.subscribePlayhead,
                  getPlayhead: u.getPlayhead,
                  isPlaying: ro,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: Ut,
                  splitCompareOpen: Qe,
                  splitPositionPct: Ta,
                  comparePatch: fo,
                  isExpanded: M.expandedZone === "preview",
                  onToggleExpand: M.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? pc : void 0,
                  onOpenProject: e?.openProjectFile ? Kn : void 0,
                  onGenerateFirstShot: hc,
                  onTogglePlay: mc,
                  onUndo: Vn,
                  onRedo: Zn,
                  onToggleCursorsHidden: gc,
                  onToggleSplitCompare: Gn,
                  onChangeSplitPosition: Ma
                }
              ),
              ee && M.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                Bo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: U === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: M.rightDrawerWidth,
                  min: M.bounds.rightMin,
                  max: M.bounds.rightMax,
                  onResizeStart: () => M.setIsResizing(!0),
                  onResize: M.setRightDrawerWidth,
                  onResizeEnd: () => M.setIsResizing(!1),
                  onReset: M.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                Gl,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    Nd,
                    {
                      project: E,
                      clip: gt,
                      focusPrompt: Se,
                      queueAvailable: !!e?.falRunQueue,
                      ready: co,
                      quote: e?.falQuote,
                      run: Na,
                      adopt: (o) => {
                        const r = u.adoptFalTake(o);
                        return r && Tt(!1), r;
                      },
                      audition: (o, r) => {
                        Tt(!1), is({ clipId: o, takeId: r }), u.selectClip(o);
                        const g = gs(u.getSnapshot().project);
                        g && u.scrubPlayhead(g.timelineStart);
                      },
                      openSettings: () => xs(!0)
                    }
                  ),
                  locale: U,
                  connectedMemberCount: Ce.filter((o) => !o.paused).length,
                  open: ee,
                  project: E,
                  activeClip: gt,
                  activeGraph: kn,
                  luts: E.luts,
                  onToggleOpen: () => Me((o) => !o),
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
                  manimProbe: ta,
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
        M.expandedZone === "none" && /* @__PURE__ */ me.jsx(
          Bo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: U === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: M.timelineHeight,
            min: M.bounds.timelineMin,
            max: M.bounds.timelineMax,
            onResizeStart: () => M.setIsResizing(!0),
            onResize: M.setTimelineHeight,
            onResizeEnd: () => M.setIsResizing(!1),
            onReset: M.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ me.jsx(
          jd,
          {
            onImportMedia: e?.importMediaFiles ? fc : void 0,
            importingMedia: mn,
            locale: U,
            project: E,
            tracks: E.tracks,
            playhead: E.playhead,
            subscribePlayhead: u.subscribePlayhead,
            getPlayhead: u.getPlayhead,
            selectedClipId: E.selectedClipId ?? null,
            botPresence: rs,
            botActions: Fa,
            choreoEnteringTargets: B.choreoEnteringTargets,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: go,
            trackDensity: M.trackDensity,
            onChangeTrackDensity: M.setTrackDensity,
            isExpanded: M.expandedZone === "timeline",
            onToggleExpand: M.toggleExpandTimeline,
            onSelectClip: vc,
            onScrubPlayhead: bc,
            onSplitAtPlayhead: yc,
            onSplitClipAtFrame: Ic,
            onMoveClip: Cc,
            onTrimClip: Sc,
            onRippleDeleteClip: kc,
            onCloseTrackGaps: Pc,
            onSnapCutsToBeats: Tc,
            onToggleTrackSolo: Mc,
            onToggleTrackMute: Rc,
            onToggleTrackLock: xc,
            onAddVideoTrack: _c,
            onAddAudioTrack: Ac,
            onInsertMediaClip: Bc,
            onUpsertSubtitleCue: Ec,
            onUndo: Vn,
            onRedo: Zn,
            onBeginTimelineTransaction: wc,
            onEndTimelineTransaction: Dc,
            onSwitchTimeline: (o) => u.switchTimeline(o),
            onCreateTimeline: () => {
              const o = $o(u.getSnapshot().project).length;
              u.createTimeline({ name: `时间轴 ${o + 1}` });
            },
            onDuplicateTimeline: (o) => u.duplicateTimeline(o),
            onRenameTimeline: (o, r) => u.renameTimeline(o, r),
            onDeleteTimeline: (o) => u.deleteTimeline(o),
            onImportProjectAsTimeline: e?.importProjectAsTimelineDialog ? tr : void 0,
            importingTimelineProject: Te
          }
        ),
        /* @__PURE__ */ me.jsx(
          $d,
          {
            presence: rs,
            containerRef: Z,
            hidden: Ut,
            nowMs: go
          }
        ),
        /* @__PURE__ */ me.jsx(
          Kl,
          {
            hostAdapter: e,
            project: E,
            open: io,
            initialFormat: ka,
            manifests: E.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => ao(!1),
            onPlanExport: ir
          }
        ),
        /* @__PURE__ */ me.jsx(
          Vl,
          {
            open: Ft,
            locale: U,
            modelPoolConfig: E.modelPoolConfig,
            budgetGuard: E.budgetGuard,
            costLedger: E.costLedger,
            cycleSpentUsd: E.cycleSpentUsd,
            onClose: () => xs(!1),
            onUpdateModelPool: (o) => {
              const r = u.updateModelPoolConfig(o);
              Y(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (o) => {
              const r = u.updateBudgetGuard(o);
              Y(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: xt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: _s,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? $n : void 0
          }
        ),
        j.embedBotChat && /* @__PURE__ */ me.jsx(
          Zl,
          {
            open: Ee,
            locale: U,
            discoveredBots: ge,
            defaultResponderBotId: _e,
            probeDurationMs: Ia,
            refreshing: Cn,
            statusMessage: Fi,
            statusTone: Ui,
            handoffPromptText: Hi,
            autoExpandPrompt: Yi,
            onClose: () => ut(!1),
            onRefresh: zt,
            onAuthorizeBot: Va,
            onSetDefaultLead: wn,
            onProposeNewBot: qa,
            onCopyPrompt: xt,
            onOpenRoleSoulEditor: (o, r) => {
              ut(!1), ln(o ?? _e ?? null), cn(r ?? "soul"), oo(!0);
            }
          }
        ),
        j.embedBotChat && /* @__PURE__ */ me.jsx(
          zl,
          {
            open: ga,
            locale: U,
            initialTab: fa,
            bots: ge.filter((o) => o.origin === "orca_real_bot"),
            activeBotId: va ?? _e,
            environmentId: Fe,
            onClose: () => oo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        j.embedBotChat && /* @__PURE__ */ me.jsx(
          Wl,
          {
            open: Ks,
            initialTab: Gi,
            locale: U,
            provisioningMode: pt,
            existingGroups: Qo,
            discoveredBots: ge,
            loadingGroups: Vi,
            busy: Zi,
            provisioningResult: Zs,
            statusMessage: Qi,
            statusTone: Ji,
            errorMessage: ea,
            autoExpandPrompt: Xi,
            onClose: () => qo(!1),
            onRefreshGroups: Bn,
            onImportGroup: Za,
            onProvisionTemplate: za,
            onRefreshTemplateStatus: Wa,
            onCopyGuidedSetup: xt,
            onOpenOrcaApp: $n
          }
        )
      ]
    }
  );
}
const Cu = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "548996b98ce161111f5ed04b6dbaac35f41ce4ad",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Dl
});
function Su(h, e) {
  const t = jc.createRoot(h);
  return t.render(Wn.createElement(vi, e)), {
    rerender(s) {
      t.render(Wn.createElement(vi, s));
    },
    unmount() {
      t.unmount();
    }
  };
}
export {
  Tu as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Mu as ActiveStudioSessionPointerSchema,
  wp as AestheticScoreBadge,
  kp as AestheticTasteFeedbackPopover,
  Ru as BANNED_TEAM_JARGON_TOKENS,
  Ge as BOT_ROLE_DEFAULTS,
  xu as BUILTIN_DIRECTOR_SKILL_IDS,
  _u as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  el as BotActionEventSchema,
  Au as BotDrivenParameterPatchSchema,
  Yc as BotPresenceStateSchema,
  Bu as BuiltinDirectorSkillIdSchema,
  Eu as CLIP_TRANSITION_PRESET_IDS,
  Tp as COMMERCIAL_MOTION_TEMPLATES,
  Mp as COMMERCIAL_MOTION_TEMPLATE_IDS,
  wu as ClipTransitionPresetIdSchema,
  Pi as ClipTransitionSchema,
  Du as CollaborationRoomStateSchema,
  Ai as CommercialMotionBaseParamsSchema,
  _i as CommercialMotionTemplateIdSchema,
  Ou as DEFAULT_FAL_MODEL_CATALOG,
  Lo as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Nu as DEFAULT_POSTPROCESSING_STACK,
  ju as DIRECTOR_SKILLS_CATALOG,
  $u as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Lu as DirectorSkillCatalogEntrySchema,
  Fu as DirectorSkillUpstreamSourceSchema,
  sl as GitHubBindingStateSchema,
  Uu as GitHubBotActionRequestSchema,
  Hu as MATH_EXPLAINER_TEMPLATES,
  Gu as MATH_EXPLAINER_TEMPLATE_IDS,
  Ku as MIT_GL_TRANSITION_MANIFEST,
  Rp as MOTION_3D_PRESETS,
  Vu as MOTION_3D_PRESET_IDS,
  Wc as MathExplainerSceneSchema,
  Lc as Motion3DPresetIdSchema,
  Si as Motion3DSceneSchema,
  $d as MultiBotCursorLayer,
  Il as NeedsMeDecisionCardSchema,
  Tl as ORCA_PLUGIN_INSTALL_COMMAND,
  Dl as OVS_CORE_SCHEMA_VERSION,
  Zu as OrcaBotServerInfoSchema,
  zu as OrcaHostProbeResultSchema,
  Wu as OrcaHostProbeResultV2Schema,
  qu as PRESET_VIDEO_TEAM_TEMPLATES,
  xp as PROGRAMMATIC_MOTION_TEMPLATES,
  Qu as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Ju as PluginSidebarCockpitStateSchema,
  Xu as PostprocessingStackSchema,
  Qc as ProgrammaticMotionParamsSchema,
  Yu as ProgrammaticMotionSceneSchema,
  qc as ProgrammaticMotionTemplateIdSchema,
  qt as ProjectDocumentSchema,
  ep as ProposeNewStudioBotResultSchema,
  tp as StudioBotCapabilityRecordSchema,
  sp as StudioCarrierModeSchema,
  op as StudioHostCapabilitiesSchema,
  Ns as TEAM_CREATION_HANDOFF_HINT_ZH,
  np as TeamProvisioningError,
  ip as TeamProvisioningResultSchema,
  ap as TimelineSequenceSchema,
  Cu as VENDOR_PROVENANCE,
  Dp as VisualTreatmentCard,
  vi as WorkbenchApp,
  uu as WorkbenchStore,
  Xc as applyConfirmedBotPatchToProject,
  al as applyTimelineEditProposalInProject,
  rp as assertSafeCliBotRef,
  Xn as buildGuidedGroupSetupPayload,
  cp as buildMultiBotCollabPrompt,
  Bl as buildSanitizedOfferCommand,
  Rl as buildSingleBotCreationPromptZh,
  xl as buildSingleBotCreationTargetHintZh,
  Al as buildTeamCreationBotPromptZh,
  lp as classifyStudioBotLinkState,
  wt as createBuiltinLocalPerspectiveBots,
  It as createDefaultCollaborationRoomState,
  Ml as createDefaultHarnessManifest,
  dp as createDefaultPostprocessingStack,
  up as createInitialProject,
  ae as createRationalTime,
  Pl as createStudioHostCapabilities,
  we as createTimeRange,
  bi as createTimelineInProject,
  Ci as deleteTimelineInProject,
  yi as duplicateTimelineInProject,
  Jc as fromBridgeV1ApplyBotPatch,
  pp as fromBridgeV1GitHubSyncAction,
  Dt as getActiveTimelineId,
  hp as getDirectorSkillById,
  mp as getDirectorSkillsForRole,
  gp as getMitTransitionManifestEntry,
  dd as getMotion3DPreset,
  Pd as getProgrammaticMotionTemplate,
  $o as getProjectTimelines,
  Zc as importTimelinesIntoProject,
  nl as inspectTimelineForProject,
  Ed as isBotPresenceActive,
  fp as isBuiltinDirectorSkillId,
  _p as listCommercialMotionTemplates,
  vp as listMitTransitionPresets,
  Ap as listMotion3DPresets,
  Bp as listProgrammaticMotionTemplates,
  bp as matchExplicitDirectorSkillIdInText,
  Su as mountWorkbenchUi,
  il as proposeTimelineEditInProject,
  Ii as renameTimelineInProject,
  Op as resolveActiveClipTransitionAtPlayhead,
  Np as resolveClipCommercialMotion,
  Sl as routeRoomMessage,
  yp as sanitizeSafeCliBotRef,
  Ip as searchOfflineFalModels,
  ul as selectModelForShot,
  Vo as switchTimelineInProject,
  $e as syncActiveTimelineSnapshot,
  Cp as toBridgeV1Snapshot,
  dt as validateProjectInvariants
};
