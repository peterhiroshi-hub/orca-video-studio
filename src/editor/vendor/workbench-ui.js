/* Bundled offline from IcestoneTech/video-studio-core@bb7ddb4dec66348de02f210555877fd148526c15 (@ovs/workbench-ui) */
import { r as P, j as he, c as la, R as ln } from "./react-vendor.js";
import { aG as cs, D as ms, createTimeRange as Me, ClipSchema as Et, S as da, B as wt, aH as ua, M as wn, createRationalTime as ne, aI as Nn, aJ as On, v as et, aK as tt, o as Dn, t as pa, aL as ha, createBlankStudioProject as ma, ProjectDocumentSchema as xt, AssetReferenceSchema as Qo, l as fa, aM as ga, aN as va, aO as ya, MathExplainerSceneSchema as ba, e as Ia, d as Ca, aP as Sa, _ as Ne, af as ka, aQ as Pa, aR as Ta, aS as Ra, aT as Ma, a as xa, aU as _a, aV as Aa, aW as Ba, aX as Ea, a7 as dn, aE as wa, ab as Na, aY as Oa, ah as ls, aZ as Da, a_ as $a, a4 as La, a$ as ja, b0 as un, b1 as Fa, b2 as Jo, b3 as Ua, b4 as Ga, b5 as Ha, b6 as Za, b7 as Ka, a9 as mt, parseOvsActionsFromReply as po, orcaHistoryFingerprint as ho, b8 as pt, b9 as Xo, ba as Va, bb as ds, routeRoomMessage as za, ac as Wa, bc as bo, bd as qa, a8 as pn, ar as Qa, aa as Ja, be as Xa, bf as Ya, bg as er, bh as tr, bi as or, bj as hn, ai as sr, extractRawMentionHandles as nr, bk as mo, O as ir } from "./core-schema.js";
import { bl as Wc, bm as qc, bn as Qc, BUILTIN_DIRECTOR_SKILL_IDS as Jc, bo as Xc, bp as Yc, BuiltinDirectorSkillIdSchema as el, X as tl, bq as ol, br as sl, ax as nl, bs as il, DIRECTOR_SKILLS_CATALOG as al, DIRECTOR_SKILLS_UPSTREAM_SOURCE as rl, DirectorSkillCatalogEntrySchema as cl, DirectorSkillUpstreamSourceSchema as ll, bt as dl, MATH_EXPLAINER_TEMPLATES as ul, MATH_EXPLAINER_TEMPLATE_IDS as pl, x as hl, bu as ml, bv as fl, bw as gl, bx as vl, aF as yl, by as bl, bz as Il, c as Cl, bA as Sl, bB as kl, bC as Pl, bD as Tl, bE as Rl, bF as Ml, bG as xl, bH as _l, as as Al, bI as Bl, bJ as El, createInitialProject as wl, bK as Nl, getDirectorSkillById as Ol, getDirectorSkillsForRole as Dl, E as $l, isBuiltinDirectorSkillId as Ll, bL as jl, matchExplicitDirectorSkillIdInText as Fl, bM as Ul, aw as Gl, am as Hl } from "./core-schema.js";
import { I as ar, W as $n, D as fo, d as mn, e as rr, f as cr, P as lr, O as dr, G as ur, S as pr, g as hr, E as mr, h as fr, i as gr, T as vr, j as yr, k as So, l as br } from "./workbench-modals.js";
import { A as Kl } from "./workbench-modals.js";
import { D as Ir, q as Cr, s as Sr, v as kr, t as Pr, u as Tr, w as Rr, x as Mr, y as xr, A as _r, B as Ar, z as Br, E as Er, F as wr, G as Ln, H as qt, I as us, J as jn, K as Io, m as Nr, d as Fn, f as Un, g as Gn, T as At, L as Hn, O as Or, Q as fn, R as gn, S as Dr, U as Co, V as vn, X as yn, Y as bn, Z as In, _ as $r, $ as Lr, a0 as jr, a1 as Fr, a2 as Ur, a3 as Gr, a4 as Hr, a5 as Yo, a6 as Zr, a7 as Kr, a8 as Vr, a9 as zr, n as Wr } from "./ovs-engines.js";
import { o as zl, aa as Wl, M as ql, P as Ql, ab as Jl, ac as Xl, ad as Yl } from "./ovs-engines.js";
import { r as qr, p as Qr, b as ps, g as Jr, B as Xr, d as es, c as ts, f as zt, e as Yr, h as ec, i as tc, m as oc, j as sc, A as nc, k as ic, l as os, P as ac, F as rc, n as cc, M as lc } from "./workbench-components.js";
import { o as td, V as od, q as sd, s as nd } from "./workbench-components.js";
const Cn = "ovs.webgpu-compositor", Sn = "ovs.export-interop", kn = Ir.id, fs = {
  serializeProjectToOtio: Rr,
  validateOtioDocument: Tr,
  exportProjectToFcpxml: Pr,
  validateFcpxmlDocument: kr,
  createDefaultLocalRenderSpec: Sr,
  planFfmpegRender: Cr
}, dc = [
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
function Pn(h) {
  const e = h.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = dc.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = o.length, a = n > 0 ? "external_enhanced" : "builtin_ready", c = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : wr;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: i
  };
}
function uc() {
  return {
    manifest: {
      id: Cn,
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
      const h = Date.now(), e = await Qr(), o = Math.max(0, Date.now() - h);
      return {
        connectorId: Cn,
        status: e.supported && e.backend === "webgpu" ? "ready" : "degraded",
        latencyMs: o,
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
      return qr(h);
    }
  };
}
function pc(h = fs) {
  return {
    manifest: {
      id: Sn,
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
        connectorId: Sn,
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
      return ps(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function hc(h = {}, e = {}) {
  const o = e.exportProvider ?? fs, t = new Mr(h);
  return t.register(uc()), t.register(pc(o)), xr(t, e.aiProviders), t.register(new _r(e.aeBridge)), t.register(new Ar()), t.register(new Br()), t.register(Er()), t;
}
function mc(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Ln(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function fc(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Ln(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Bt(h, e) {
  return JSON.stringify([h, e]);
}
function ht(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Tn(h, e, o) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: u } = c, f = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? m : void 0,
      u
    ]), b = f(c.filePath);
    if (a.has(b)) continue;
    const S = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in S) {
      n.push(S.error);
      continue;
    }
    const g = f("pending" in S ? S.pending.filePath : S.filePath);
    a.has(g) || ("pending" in S ? i.push(S.pending) : t.push({ ...c, filePath: S.filePath })), a.add(b), a.add(g);
  }
  return { ready: t, pending: i, warnings: n };
}
class gc {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (ht(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of o.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, t.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function vc(h, e) {
  const o = [], t = [];
  for (const i of h) {
    if (i.type === "propose_ai_generation") continue;
    if (i.type !== "import_local_media") {
      o.push({ action: i });
      continue;
    }
    const n = await e?.(i.filePath).catch(() => {
    });
    n?.ok ? o.push({ action: i, media: n.media }) : t.push(n?.error ?? "无法导入本机素材。");
  }
  return { edits: o, warnings: t };
}
function Zt(h, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function Rn(h, e, o) {
  return On.parse({ id: o, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Zn(h, e) {
  const o = (c) => ms(c, e), t = (c, l) => {
    const d = Math.round((wt(c) + wt(l)) * e);
    return ne(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
  }, i = (c) => ({
    startTime: o(c.startTime),
    duration: t(c.startTime, c.duration)
  }), n = (c) => ({
    ...c,
    time: o(c.time),
    duration: c.duration && t(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: o(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && i(c.availableRange)
  });
  return {
    ...h,
    playhead: o(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(n),
      clips: c.clips.map((l) => ({
        ...l,
        timelineStart: o(l.timelineStart),
        sourceRange: {
          startTime: o(l.sourceRange.startTime),
          duration: t(l.timelineStart, l.sourceRange.duration)
        },
        mediaRef: a(l.mediaRef),
        takes: l.takes.map((d) => ({ ...d, mediaRef: a(d.mediaRef) })),
        markers: l.markers.map(n),
        subtitleCues: l.subtitleCues.map((d) => ({ ...d, range: i(d.range) })),
        beatMarkers: l.beatMarkers.map((d) => ({ ...d, time: o(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function Mn(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Kn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function yc(h, e) {
  const o = (e ?? "").trim().toLowerCase();
  if (h === "video") {
    if (o === "trk_v1" || o === "v1") return "V1 主画面";
    if (o === "trk_v2" || o === "v2") return "V2 动效/HUD";
    const t = /^(?:trk_v|v)([1-9]\d*)$/.exec(o);
    return t ? `V${t[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (h === "audio") {
    if (o === "trk_a1" || o === "a1") return "A1 配乐 BGM";
    if (o === "trk_a2" || o === "a2") return "A2 音效 SFX";
    const t = /^(?:trk_a|a)([1-9]\d*)$/.exec(o);
    return t ? `A${t[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (h === "subtitle") {
    if (!e || o === "trk_s1" || o === "s1") return "S1 字幕";
    const t = /^(?:trk_s|s)([1-9]\d*)$/.exec(o);
    return t ? `S${t[1]} 字幕` : e;
  }
  return e ?? h;
}
function Vn(h, e, o, t = !1) {
  const i = o ? h.tracks.find((n) => n.id === o) : h.tracks.find((n) => n.kind === e);
  if (o) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Kn(o);
    if (n !== void 0) {
      if (n !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${n} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!t)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return i;
}
function bc(h, e) {
  try {
    if (Vn(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Ic(h, { action: e, media: o }, t) {
  const i = h.settings.fps, n = (g) => ne(g, i), a = (g) => Math.round(wt(g) * i), c = (g, x, B = 0) => g ?? (x === void 0 ? B : Math.round(x * i)), l = (g, x, B = !1) => {
    const M = Vn(h, g, x, B);
    if (M) return { track: M, project: h };
    const D = x ?? (g === "subtitle" ? "trk_s1" : g === "audio" ? "trk_a1" : g === "video" ? "trk_v1" : `${t}_track`), w = Nn.parse({ kind: g, id: D, name: yc(g, D) });
    return { track: w, project: { ...h, tracks: [...h.tracks, w] } };
  };
  if (e.type === "set_project_meta") {
    const { title: g, width: x = h.settings.width, height: B = h.settings.height, fps: M = i } = e, D = M === i ? h : Zn(h, M);
    return { project: { ...D, name: g ?? h.name, settings: { ...D.settings, width: x, height: B, fps: M } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const g = e.type === "add_shot_clip" ? e : void 0, x = g?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), B = g?.trackKind ?? (x && g ? h.tracks.find((p) => p.id === x)?.kind ?? Kn(x) : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), M = l(B, x, !!g?.trackKind);
    if (M.track.locked) throw new Error("轨道已锁定。");
    const D = o ? Math.floor(o.durationSeconds * i + 1e-6) : c(g?.durationFrames, g?.durationSec, 3 * i), w = Me(n(0), n(Math.max(1, Math.round(D))));
    if (e.type === "import_local_media" && o) {
      const p = {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: w,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      };
      if (e.replaceTrack) {
        const z = Et.parse({
          id: t,
          name: e.title ?? o.name ?? "素材",
          timelineStart: n(c(e.startFrame, e.startSec, 0)),
          sourceRange: w,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: p
        }), E = Zt(M.project, M.track, []);
        return { project: qt(E, M.track.id, z), primary: z };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const z = Mn(o.filePath), E = M.track.clips.find(
          (L) => Mn(L.mediaRef.uri) === z
        );
        if (E) {
          const L = {
            ...E,
            name: e.title ?? o.name ?? E.name,
            sourceRange: w,
            mediaRef: { ...E.mediaRef, ...p }
          };
          return {
            project: Zt(
              M.project,
              M.track,
              M.track.clips.map((F) => F.id === E.id ? L : F)
            ),
            primary: L,
            warning: `目标轨道 ${M.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${o.filePath}`
          };
        }
      }
    }
    const G = M.track.clips.reduce((p, z) => Math.max(p, a(z.timelineStart) + a(z.sourceRange.duration)), 0), j = Et.parse({
      id: t,
      name: e.title ?? g?.label ?? o?.name ?? "分镜",
      timelineStart: n(c(e.startFrame, e.startSec, G)),
      sourceRange: w,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: w,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: g ? { storyboard: !0, label: g.label, notes: g.notes, prompt: g.prompt, colorTag: g.colorTag } : void 0,
      transitionIn: g?.transitionIn ? Rn(g.transitionIn, Math.min(0.5, D / i), `${t}_in`) : void 0
    });
    return { project: qt(M.project, M.track.id, j), primary: j };
  }
  if (e.type === "upsert_subtitle") {
    const g = l("subtitle");
    let x = e.subtitleId ?? `${t}_cue`, B = e.subtitleId ? g.track.clips.find((L) => L.subtitleCues.some((F) => F.id === x)) : void 0, M = B?.subtitleCues.find((L) => L.id === x);
    const D = c(e.startFrame, e.startSec, a(M ? M.range.startTime : h.playhead)), w = c(e.endFrame, e.endSec, M ? D + a(M.range.duration) : D + Math.round(2 * i));
    if (w <= D) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), F = w - D;
      for (const ae of g.track.clips) {
        const le = ae.subtitleCues.find(
          (me) => me.text.trim() === L && a(me.range.startTime) === D && a(me.range.duration) === F
        );
        if (le) {
          B = ae, M = le, x = le.id;
          break;
        }
      }
    }
    const G = da.parse({ id: x, text: e.text, range: Me(n(D), n(w - D)), style: e.style ?? M?.style }), j = B ?? g.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0), p = j ?? Et.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Me(n(0), n(w)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), z = p.subtitleCues.some((L) => L.id === x) ? p.subtitleCues.map((L) => L.id === x ? G : L) : [...p.subtitleCues, G], E = {
      ...p,
      subtitleCues: z,
      sourceRange: { ...p.sourceRange, duration: n(Math.max(w, a(p.sourceRange.duration))) }
    };
    return { project: Zt(g.project, g.track, j ? g.track.clips.map((L) => L.id === p.id ? E : L) : [...g.track.clips, E]), primary: { ...E, timelineStart: n(D) } };
  }
  if (e.type === "update_color_grade") {
    const g = h.nodeGraphs.find((N) => N.nodes.some((k) => k.kind === "color_grade"));
    if (!g) throw new Error("未找到调色节点。");
    const x = Jr(h.luts), B = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, M = B && x.find((N) => N.id === B || N.title === B), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, w = (N) => typeof N == "number" && Number.isFinite(N) ? N : void 0, G = (N, k, Q) => Math.max(k, Math.min(Q, N)), j = w(e.exposure), p = w(e.contrast), z = w(e.saturation), E = w(e.temperature), L = w(e.warmth), F = j !== void 0 || p !== void 0 || z !== void 0 || E !== void 0 || L !== void 0, ae = !!(e.lutPreset && !M && D === void 0);
    if (ae && !F) {
      const N = x.map((k) => k.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${N}。`);
    }
    let le = E;
    le === void 0 && L !== void 0 && (le = Math.abs(L) <= 1 ? L * 100 : L);
    const me = le === void 0 ? D : G(le, -100, 100), J = g.nodes.map((N) => {
      if (N.kind === "lut_3d" && M) return { ...N, params: { ...N.params, lutId: M.id } };
      if (N.kind !== "color_grade") return N;
      const k = j !== void 0 ? G(j, -6, 6) : N.params.exposure, Q = p !== void 0 ? G(p, 0, 3) : N.params.contrast, be = z !== void 0 ? G(z, 0, 3) : N.params.saturation, Ie = me ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: k, contrast: Q, saturation: be, temperature: Ie } };
    }), ke = M && J.some((N) => N.kind === "lut_3d") && !h.luts.some((N) => N.id === M.id), Pe = ae ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: ke ? [...h.luts, M] : h.luts,
        nodeGraphs: h.nodeGraphs.map((N) => N.id === g.id ? { ...g, nodes: J } : N)
      },
      ...Pe ? { warning: Pe } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), f = h.tracks.find((g) => d ? g.id === d : u ? g.clips.some((x) => x.id === u) : g.kind === "video"), b = u ? f?.clips.find((g) => g.id === u) : f?.clips[m ?? -1];
  if (!f || !b) throw new Error("未找到目标片段。");
  if (f.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Zt(h, f, f.clips.filter((g) => g.id !== b.id)) };
  if (e.type === "split_clip") {
    const g = n(c(e.atFrame, e.atSec, a(h.playhead))), x = us(h, b.id, g), B = x.tracks.find((M) => M.id === f.id)?.clips.find((M) => a(M.timelineStart) === g.value);
    return { project: x, primary: B };
  }
  if (e.type === "move_clip") {
    const g = n(c(e.startFrame, e.startSec, a(b.timelineStart)));
    return { project: jn(h, b.id, e.targetTrackId ?? f.id, g), primary: { ...b, timelineStart: g } };
  }
  if (e.type === "trim_clip") {
    const g = a(b.sourceRange.startTime), x = e.inFrame ?? g, B = g + a(b.sourceRange.duration), M = e.outFrame ?? c(e.durationFrames, e.durationSec, B - x) + x;
    if (M <= x) throw new Error("修剪后的片段必须大于零帧。");
    let D = h;
    return M > B && (D = Io(D, b.id, "out", n(M - B))), x !== g && (D = Io(D, b.id, "in", n(x - g))), M < B && (D = Io(D, b.id, "out", n(M - B))), { project: D, primary: D.tracks.find((w) => w.id === f.id)?.clips.find((w) => w.id === b.id) };
  }
  let S;
  if (e.type === "set_transition") {
    const g = Math.min(30, wt(b.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    S = { ...b, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Rn(e.transitionType ?? e.typeName ?? "fade", g, t) };
  } else if (e.type === "apply_motion_3d") {
    const g = ua.parse(e.preset), x = wn.parse({ ...Nr(g).defaultScene, ...e.params, presetId: g });
    S = { ...b, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const g = Fn.parse(e.preset), x = Un.parse({ ...Gn(g).defaultParams, ...e.params });
    S = { ...b, metadata: { ...b.metadata, commercialMotion: { templateId: g, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Zt(h, f, f.clips.map((g) => g.id === b.id ? S : g)), primary: S };
}
function xn(h, e, o) {
  let t = h, i;
  const n = [], a = [];
  let c = 0;
  e.forEach((f, b) => {
    try {
      const S = Ic(t, f, `chat_${cs(o).slice(0, 14)}_${b}`);
      if (S.warning && n.push(S.warning), S.project === t) return;
      t = S.project, i ??= S.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: ms(i.timelineStart, t.settings.fps) }), a.push(f.action.type);
    } catch (S) {
      c += 1, n.push(`${f.action.type}：${S instanceof Error ? S.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((f) => f.clips.some((b) => b.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((f) => f.clips.some((b) => b.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const l = a.filter((f) => f === "add_shot_clip").length, d = a.filter((f) => f === "upsert_subtitle").length, m = a.includes("update_color_grade"), u = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: c, warnings: n, summaryZh: `已同步时间轴：${u || `${a.length} 项编辑`}` };
}
const Wt = (h) => h !== null && typeof h == "object" && !Array.isArray(h), Vt = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), ss = (h) => Wt(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function Cc(h, e) {
  const o = ({ revision: t, updatedAt: i, ...n }) => n;
  return !Vt(o(h), o(e));
}
function ns(h) {
  const e = /* @__PURE__ */ new Map();
  for (const o of h) {
    const t = Wt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function hs(h, e, o, t) {
  if (Vt(e, h) || Vt(e, o)) return o;
  if (Vt(o, h)) return e;
  if (t && ss(h) && ss(e) && ss(o) && (h.rate !== e.rate || h.rate !== o.rate))
    return Vt(ms(h, o.rate), o) ? e : o;
  if (Wt(e) && Wt(o) && (h === void 0 || Wt(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, hs(h?.[n], e[n], o[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (h === void 0 || Array.isArray(h))) {
    const i = ns(h ?? []), n = ns(e), a = ns(o);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((l) => hs(i.get(l), n.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function go(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function zn(h, e, o, t = !1) {
  const i = e.collaborationRoom, n = o.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), c = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !i?.messages.length) return h;
  const l = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const u = d.get(m.messageId), f = m.turnTrace?.actionExecution, b = u?.turnTrace?.actionExecution;
    f && (!b || !t || b.status === "proposed" && f.status !== "proposed" || b.status === "applied" && f.status === "undone") || !u && (t || m.turnTrace) || go(m) && !go(u) && (!t || !b) ? l.set(m.messageId, m) : u && go(u) && !go(m) && l.set(m.messageId, u);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? tt(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function Wn(h, e) {
  const o = zn(e, h, e, !0);
  return et(o).valid ? o : e;
}
function Sc(h, e, o) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== o.settings.fps;
  try {
    const i = zn(hs(h, e, o, t), e, o), n = t ? Zn(i, i.settings.fps) : i;
    if (et(n).valid) return n;
  } catch {
  }
  return Wn(e, o);
}
function gs(h, e, o, t) {
  const i = h.tracks.find((a) => a.id === o && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = Nn.parse({ id: h.tracks.some((a) => a.id === o) ? `${o}_${h.revision}` : o, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function vs(h, e) {
  return h.clips.reduce((o, t) => {
    const i = pa(Me(t.timelineStart, t.sourceRange.duration));
    return Dn(i, o) > 0 ? i : o;
  }, ne(0, e));
}
function qn(h, e) {
  return ne(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function kc(h, e) {
  let o = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const c = a.kind === "audio", l = gs(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = qn(a.durationSeconds, t), u = Me(ne(0, t), m);
    o = qt(l.project, l.track.id, Et.parse({
      id: d,
      name: a.name,
      timelineStart: vs(l.track, t),
      sourceRange: u,
      nodeGraphId: c ? void 0 : h.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: u,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), i ??= d;
  }
  return i ? { ...o, selectedClipId: i } : o;
}
function Qn(h, e, o) {
  const t = h.mediaRef.metadata?.duration;
  return qn(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Pc(h, e, o) {
  const t = h.settings.fps, i = gs(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === n.clipId);
  return qt(i.project, i.track.id, Et.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? vs(i.track, t),
    sourceRange: Me(ne(0, t), Qn(n, o, t)),
    mediaRef: n.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Tc(h, e) {
  const o = h.tracks.find((S) => S.kind === "take-candidates"), t = o?.clips.find((S) => S.takes.some((g) => g.id === e)), i = t?.takes.find((S) => S.id === e);
  if (!t || !i || !o) return h;
  const { track: n, project: a } = gs(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || o.locked)
    throw new At("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = n.clips.find((S) => S.id === t.metadata?.generationTargetClipId), d = Qn(i, t.sourceRange.duration.value / c, c), m = Me(
    ne(0, c),
    l && Dn(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? t,
    id: l?.id ?? `main_${i.id}`,
    name: l?.name ?? i.label,
    timelineStart: l?.timelineStart ?? vs(n, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...i, clipId: l?.id ?? `main_${i.id}` }]
  }, f = t.takes.filter((S) => S.id !== e), b = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((S) => S.id === n.id ? { ...S, clips: l ? S.clips.map((g) => g.id === u.id ? u : g) : [...S.clips, u] } : S.id !== o.id ? S : { ...S, clips: S.clips.flatMap((g) => g.id !== t.id ? [g] : f.length ? [{ ...g, takes: f, mediaRef: f[0].mediaRef }] : []) })
  };
  return Hn(b, u.id, e);
}
const Rc = "ovs.ae.v1";
function Mc(h) {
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
function xc(h, e) {
  const o = $n.find(
    (t) => t.id === h
  );
  return o ? {
    id: o.id,
    name: o.name,
    format: o.format,
    requiredPlugins: [...o.requiredPlugins],
    params: o.params.map((t) => ({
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
function _c(h, e) {
  const o = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (o[n] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Ac(h) {
  const e = h.audioMixSpec ?? Co(-14), o = h.voiceProfiles?.[0] ?? null;
  return {
    targetLufs: e.targetLufs <= -15 ? -16 : -14,
    truePeakLimitDbtp: e.truePeakDbtp,
    sampleRateHz: e.sampleRateHz,
    duckingEnabled: e.ducking.enabled,
    attenuationDb: e.ducking.attenuationDb,
    voiceLocked: o ? o.locked : !1,
    voiceProfileName: o ? o.displayName : "Built-in Narrator (Default)",
    status: e.truePeakDbtp <= -1 ? "ready" : "needs_config"
  };
}
function Bc(h) {
  const e = h.settings.fps, o = h.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), i = h.avSyncAnchors ?? [], n = i.filter((l) => l.kind === "beat_cut"), a = h.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = i.reduce((l, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > l ? m : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: o,
    maxAllowedDriftMs: t,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= t,
    beatLockedCutCount: n.length,
    alignedCueCount: a.length
  };
}
function Ec(h) {
  const e = [];
  for (const o of h.tracks)
    if (o.kind === "video")
      for (const t of o.clips)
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
const Kt = 2500, wc = 3e4, Nc = "bot-group-member-";
function _n(h) {
  return h.toLowerCase().startsWith(Nc);
}
function vo(h) {
  if (!h?.length) return;
  const e = (o) => {
    if (Array.isArray(o)) return o.map(e);
    if (o && typeof o == "object") {
      const t = Object.entries(o).filter(([, i]) => i !== void 0).sort(([i], [n]) => i.localeCompare(n));
      return Object.fromEntries(t.map(([i, n]) => [i, e(n)]));
    }
    return o;
  };
  return JSON.stringify(e(h));
}
function Ye(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function We(h) {
  return !Ye(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function is(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function _t(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function as(h, e, o) {
  return !h || !e || h === e ? !0 : _n(h) || _n(e);
}
function Ue(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? Bt(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class Oc {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new gc();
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
  aeHostDiagnostics = ar;
  aeSelectedTemplateId = $n[0]?.id ?? "ovs_tpl_kinetic_title";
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
  projectDocVersion = 0;
  cachedAuthVersion = -1;
  cachedAuthRev = -1;
  cachedAuthClipId = null;
  cachedAuthPlayhead = null;
  listeners = /* @__PURE__ */ new Set();
  choreographer;
  disposed = !1;
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = ma(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new ha(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? fs, this.connectorRegistry = o.connectorRegistry ?? hc(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new Or({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Xr(() => this.emit(!0));
  }
  cancelChoreography() {
    this.disposed || this.choreographer.cancelChoreography(!0);
  }
  setCursorsPaused(e) {
    this.disposed || this.choreographer.setPaused(e);
  }
  dispose() {
    this.disposed = !0, this.choreographer.dispose(), this.listeners.clear();
  }
  syncChoreographerLiveState(e = this.getAuthoritativeProject(), o = this.discoveredBots) {
    this.choreographer.syncLiveState(
      {
        teamLiveStatus: this.teamLiveStatus,
        roomMessages: e.collaborationRoom?.messages ?? [],
        discoveredBots: o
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
  emit(e = !1) {
    if (!this.disposed) {
      e || (this.projectDocVersion += 1);
      for (const o of this.listeners)
        try {
          o();
        } catch (t) {
          console.error("[WorkbenchStore] listener error", t);
        }
    }
  }
  getAuthoritativeProject() {
    if (this.cachedAuthProject !== null && this.cachedAuthVersion === this.projectDocVersion && this.cachedAuthRev === this.publishedRevision && this.cachedAuthClipId === this.selectedClipId && this.cachedAuthPlayhead === this.playhead)
      return this.cachedAuthProject;
    const e = {
      ...this.history.current,
      revision: this.publishedRevision,
      selectedClipId: this.selectedClipId,
      playhead: { ...this.playhead }
    };
    return this.cachedAuthProject = e, this.cachedAuthVersion = this.projectDocVersion, this.cachedAuthRev = this.publishedRevision, this.cachedAuthClipId = this.selectedClipId, this.cachedAuthPlayhead = this.playhead, e;
  }
  syncSelectionAfterHistoryRestore(e) {
    this.selectedClipId !== null && e.tracks.some((t) => t.clips.some((i) => i.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return Pn(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = xt.parse(e), i = t.id !== this.history.current.id, n = o && !i;
    this.liveProjectBaseline = t, i ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : n || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(t, n, !n);
  }
  replaceProjectDocument(e, o, t = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const n = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: n
    };
    this.history.execute({
      label: `Sync external project revision ${n}`,
      apply: () => a
    }), this.publishedRevision = n, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, t && this.projectLoadEpoch++, o || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const o = this.getAuthoritativeProject();
    if (e.id !== o.id) return;
    const t = xt.safeParse(e);
    if (!t.success || !et(t.data).valid) return;
    const i = t.data, n = Sc(this.liveProjectBaseline, o, i), a = et(n).valid ? n : Wn(o, i);
    this.liveProjectBaseline = i;
    const c = es(o, a);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return Cc(e, this.liveProjectBaseline);
  }
  confirmLiveProjectSave(e, o) {
    this.isCurrentProject(e.id, o) && (this.liveProjectBaseline = e);
  }
  isCurrentProject(e, o) {
    return this.history.current.id === e && this.projectLoadEpoch === o;
  }
  isCurrentChatSession(e, o) {
    return this.history.current.id === e && this.projectChatEpoch === o;
  }
  getSnapshot() {
    const e = this.getAuthoritativeProject(), o = this.history.getUndoLabels(), t = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: o[o.length - 1] ?? null,
      invariants: et(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: Pn(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: _c(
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
      audioQc: Ac(e),
      syncQc: Bc(e),
      botProposals: Ec(e),
      activeExecutionPlan: this.activeExecutionPlan,
      lastApprovalToken: this.lastApprovalToken,
      pendingNeedsMeCards: e.pendingNeedsMeCards ?? [],
      isHumanTimelineDragging: this.humanTimelineDragging,
      bufferedExternalSyncCount: this.bufferedExternalSyncQueue.length,
      ephemeralBotPresence: this.choreographer.getPresence(),
      choreoEnteringTargets: this.choreographer.getEnteringTargets()
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Consistency, Audio, AV-Sync & Brand Replication (OVS-13/14/15/19)
  // ---------------------------------------------------------------------------
  upsertAssetReference(e, o = {}) {
    const t = Qo.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === t.id);
    a < 0 && o.matchByContentSha256 && t.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = a < 0 ? [...n, t] : n.map(
      (d, m) => m !== a ? d : o.replaceExisting ? t : Qo.parse({
        ...d,
        ...t,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...t.referenceUris])),
        canonicalTraitTokens: t.canonicalTraitTokens.length > 0 ? t.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || t.metadata ? { ...d.metadata ?? {}, ...t.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(n[a]) === JSON.stringify(c[a]))
      return n[a];
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${t.name}`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: c
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a < 0 ? t : c[a];
  }
  upsertAssetReferenceAndLock(e, o) {
    const t = Qo.parse(e), i = fa.parse(o), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], c = [
      ...(n.consistencyLocks ?? []).filter((u) => u.id !== i.id),
      i
    ], l = fn(a, c, {
      clipId: n.selectedClipId ?? void 0
    }), d = l.valid ? gn(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${i.scope})`,
      apply: (u) => ({
        ...u,
        revision: m,
        assetReferences: a,
        consistencyLocks: c
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Dr(e), i = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== o.id),
      o
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${o.displayName}`,
      apply: (a) => ({
        ...a,
        revision: n,
        voiceProfiles: i
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), o;
  }
  updateAudioMixSpec(e = -14, o = {}) {
    const t = Co(e, o), i = this.allocateNextRevision();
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
  loadReferenceVideoBreakdown(e, o) {
    const t = ga.parse(e), i = va.parse(o), n = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = n.nodeGraphs[0]?.id ?? null, d = ts.find(
      (k) => k.id === t.recommendedLutId
    ), m = d && !n.luts.some((k) => k.id === d.id) ? [...n.luts, d] : [...n.luts], u = m.some(
      (k) => k.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, f = n.nodeGraphs.map((k) => ({
      ...k,
      nodes: k.nodes.map(
        (Q) => Q.kind === "lut_3d" ? { ...Q, params: { ...Q.params, lutId: u } } : Q
      )
    })), b = fo[0], S = /* @__PURE__ */ new Map();
    for (const k of [...b.assets, ...n.assetReferences ?? []])
      S.set(k.id, k);
    const g = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && S.set(g, {
      id: g,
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
    for (const k of i.targetAssetIds)
      S.has(k) || S.set(k, {
        id: k,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${k})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${k}.png`],
        framingAnchor: "product_hero"
      });
    const x = [...S.values()], B = /* @__PURE__ */ new Map();
    for (const k of n.consistencyLocks ?? [])
      B.set(k.id, k);
    for (const k of i.targetAssetIds) {
      const Q = `lock_brand_${k}`;
      B.set(Q, {
        id: Q,
        assetId: k,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && B.set(`lock_${g}`, {
      id: `lock_${g}`,
      assetId: g,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const M = [...B.values()], D = vn({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), w = [
      ...(n.voiceProfiles ?? []).filter((k) => k.id !== D.id),
      D
    ], G = Co(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let j = 0;
    const p = t.shots.map((k) => {
      const Q = Math.max(1, Math.round(k.durationSec * c)), Ie = {
        id: `clip_rep_${k.shotIndex + 1}`,
        name: `${String(k.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${k.framing} (${k.cameraMotion})`,
        sourceRange: Me(
          ne(0, a),
          ne(Q, a)
        ),
        timelineStart: ne(j, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${k.shotIndex + 1}.mov`,
          kind: "generated",
          mimeType: "video/quicktime"
        },
        activeTakeId: null,
        takes: [],
        nodeGraphId: l,
        markers: [],
        subtitleCues: [],
        beatMarkers: [],
        enabled: !0,
        metadata: {
          framing: k.framing,
          cameraMotion: k.cameraMotion,
          visualSummary: k.visualSummary,
          cutOnBeat: k.cutOnBeat,
          breakdownId: t.id
        }
      };
      return j += Q, Ie;
    }), z = Math.max(
      c,
      j > 0 ? j : Math.round(t.durationSec * c)
    ), E = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), L = [];
    let F = 0;
    for (let k = 0; k < z; k += E)
      L.push({
        id: `beat_rep_${F + 1}`,
        time: ne(k, a),
        strength: F % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(F / 4),
        beatIndex: F % 4,
        isDownbeat: F % 4 === 0
      }), F += 1;
    let ae = 0;
    const le = t.shots.map((k) => {
      const Q = Math.max(1, Math.round(k.durationSec * c)), be = {
        id: `cue_rep_${k.shotIndex + 1}`,
        range: Me(
          ne(ae, a),
          ne(Q, a)
        ),
        text: k.onScreenText ?? k.voiceoverLine ?? k.visualSummary
      };
      return ae += Q, be;
    }), me = n.tracks.map((k) => {
      if (k.id === "trk_v1" && p.length > 0)
        return { ...k, clips: p };
      if (k.kind === "audio" && k.clips.length > 0) {
        const Q = k.clips[0];
        return {
          ...k,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...Q,
              timelineStart: ne(0, a),
              sourceRange: Me(
                ne(0, a),
                ne(z, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return k.kind === "subtitle" && le.length > 0 ? {
        ...k,
        clips: [
          Et.parse({
            ...k.clips[0] ?? {
              id: `clip_captions_${k.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: ne(0, a),
            sourceRange: Me(
              ne(0, a),
              ne(z, a)
            ),
            subtitleCues: le
          })
        ]
      } : k;
    }), J = fn(x, M, {
      clipId: p[0]?.id
    }), ke = J.valid ? gn(J, { tier: "builtin_baseline" }) : null, Pe = this.allocateNextRevision(), N = {
      ...n,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Pe,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: f,
      tracks: me,
      selectedClipId: p[0]?.id ?? n.selectedClipId,
      playhead: ne(0, a),
      assetReferences: x,
      consistencyLocks: M,
      voiceProfiles: w,
      audioMixSpec: {
        ...G,
        ducking: {
          ...G.ducking,
          dialogueTrackIds: [...G.ducking.dialogueTrackIds],
          bgmTrackIds: [...G.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => N
    }), this.publishedRevision = Pe, this.playhead = N.playhead, this.selectedClipId = N.selectedClipId ?? null, this.lastCompiledReferencePack = ke, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: ke,
      shotCount: p.length
    };
  }
  /**
   * Executes Stage 1 **One-Click Rough-Cut Generation** out-of-the-box with
   * 0 external MCPs (`builtin_baseline`, `forbidMockForProductionOutput: true`).
   * Compiles Reference Pack locks, locks voice/mix spec, runs real PCM beat
   * detection + beat-snapping + subtitle alignment, and advances to Stage 2.
   */
  async runOneClickRoughCut(e) {
    const o = this.getAuthoritativeProject(), t = fo.find((N) => N.id === e.assetPackId) ?? fo[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const N of [...t.assets, ...o.assetReferences ?? []])
      c.set(N.id, N);
    const l = /* @__PURE__ */ new Map();
    for (const N of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(N.id, N);
    const d = [...c.values()], m = [...l.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), f = vn({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), b = [
      ...(o.voiceProfiles ?? []).filter((N) => N.id !== f.id),
      f
    ], S = Co(i, {
      sampleRateHz: 48e3
    }), g = e.lutId ?? o.luts[0]?.id ?? null, x = g !== null ? ts.find((N) => N.id === g) : void 0, B = x && !o.luts.some((N) => N.id === x.id) ? [...o.luts, x] : [...o.luts], M = g !== null && B.some((N) => N.id === g) ? o.nodeGraphs.map((N) => ({
      ...N,
      nodes: N.nodes.map(
        (k) => k.kind === "lut_3d" ? { ...k, params: { ...k.params, lutId: g } } : k
      )
    })) : o.nodeGraphs, D = o.settings.fps, w = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), G = mn(w, a, 48e3), j = yn({
      samples: G,
      sampleRateHz: 48e3,
      fps: D
    }), p = o.tracks.map((N) => {
      if (N.kind !== "audio" || N.locked || N.clips.length === 0)
        return N;
      const k = N.clips[0];
      return {
        ...N,
        clips: [
          {
            ...k,
            beatMarkers: [...j.markers]
          },
          ...N.clips.slice(1)
        ]
      };
    }), z = e.creativeBrief.trim() || o.name;
    let E = {
      ...o,
      luts: B,
      nodeGraphs: M,
      tracks: p,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: b,
      audioMixSpec: {
        ...S,
        ducking: {
          ...S.ducking,
          dialogueTrackIds: [...S.ducking.dialogueTrackIds],
          bgmTrackIds: [...S.ducking.bgmTrackIds]
        }
      }
    };
    const L = E.tracks.find((N) => N.kind === "video");
    let F = 0;
    L && !L.locked && L.clips.length > 0 && (F = bn(E, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D))
    }).cuts.length, E = In(E, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D)),
      tier: u.tier
    }));
    const ae = E.tracks.find((N) => N.kind === "subtitle"), le = E.tracks.find((N) => N.kind === "audio");
    if (ae && !ae.locked && ae.clips[0] && le?.clips[0]) {
      const N = z.split(/[.!?。\n]+/).map((Q) => Q.trim()).filter((Q) => Q.length > 0), k = $r({
        scriptLines: N.length > 0 ? N : [z],
        audioDurationSec: w,
        fps: D,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: le.id,
        audioClipId: le.clips[0].id
      });
      k.ok && (E = Lr(E, {
        trackId: ae.id,
        clipId: ae.clips[0].id,
        alignment: k
      }));
    }
    const me = this.allocateNextRevision(), J = {
      ...E,
      revision: me
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${i} LUFS)`,
      apply: () => J
    }), this.publishedRevision = me, this.lastCompiledReferencePack = u.pack;
    const ke = {
      detectedBeats: j.markers.length,
      estimatedBpm: Math.round(j.estimatedBpm || a),
      snappedCuts: F,
      elapsedMs: Number(j.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ke, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Pe = et(J);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ke,
      targetLufs: i,
      voiceProfileId: f.id,
      invariantsValid: Pe.valid,
      message: `Rough-cut ready via ${u.tier} (${j.markers.length} beats, ${F} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, i = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, n = o.tracks.find((w) => w.kind === "video"), a = o.tracks.filter((w) => w.kind === "audio"), c = a[0], l = a.find((w) => w.locked), d = a.reduce(
      (w, G) => w + G.clips.reduce((j, p) => j + p.beatMarkers.length, 0),
      0
    );
    if (n?.locked || l)
      return this.lastTimelineError = n?.locked && l ? `视频轨「${n.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : n?.locked ? `目标视频轨「${n.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: i,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!c?.clips.some((w) => w.beatMarkers.length > 0);
    let u = o, f = d, b = i, S = 0;
    if (!m || e.redetect) {
      const w = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), G = mn(w, i, 48e3), j = yn({
        samples: G,
        sampleRateHz: 48e3,
        fps: t
      });
      f = j.markers.length, b = Math.round(j.estimatedBpm || i), S = Number(j.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((p) => {
          if (p.kind !== "audio" || p.locked || p.clips.length === 0)
            return p;
          const z = p.clips[0];
          return {
            ...p,
            clips: [
              { ...z, beatMarkers: [...j.markers] },
              ...p.clips.slice(1)
            ]
          };
        })
      };
    }
    const g = u.tracks.find((w) => w.kind === "video");
    let x = 0;
    g && !g.locked && g.clips.length > 0 && (x = bn(u, {
      trackId: g.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = In(u, {
      trackId: g.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const B = this.allocateNextRevision(), M = {
      ...u,
      revision: B
    };
    this.history.execute({
      label: `Snap ${x} cuts to ${b} BPM beats`,
      apply: () => M
    }), this.publishedRevision = B;
    const D = {
      detectedBeats: f,
      estimatedBpm: b,
      snappedCuts: x,
      elapsedMs: S,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = D, this.lastTimelineError = null, this.emit(), D;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = zt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = fo[0], n = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...i.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...i.locks], c = await this.consistencyEngine.compile({
      assets: n,
      locks: a,
      target: { clipId: t.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof t.metadata?.visualSummary == "string" ? t.metadata.visualSummary : t.name), d = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, m = `take_locked_${t.id}_${this.publishedRevision + 1}`, u = {
      id: m,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${m}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, f = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (b) => ({
        ...b,
        revision: f,
        assetReferences: n,
        consistencyLocks: a,
        tracks: b.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (g) => g.id !== t.id ? g : {
              ...g,
              takes: [...g.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = f, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: m,
      tier: c.tier,
      referencePack: c.pack,
      promptInjected: d
    };
  }
  // ---------------------------------------------------------------------------
  // Connector Registry & Extension Hooks (OVS-11, OVS-4, OVS-10)
  // ---------------------------------------------------------------------------
  registerConnector(e) {
    const o = this.connectorRegistry.register(e);
    return this.emit(), o;
  }
  registerAiProviderConnector(e) {
    const o = mc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = fc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[kn];
    if (t) {
      const i = t.diagnostics.hostStatus, n = t.diagnostics.platform, a = t.diagnostics.version, c = t.diagnostics.aerenderPath, l = t.diagnostics.remoteNodeHealthy, d = i === "ready" || i === "not_installed" || i === "binary_not_executable" || i === "unsupported_platform" ? i : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof n == "string" ? n : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!l,
        activeTier: d === "ready" ? "local_aerender" : "native_motion_webgpu"
      };
    }
    return this.emit(), o;
  }
  getConnectorDiagnostics() {
    return this.connectorRegistry.getDiagnosticsSnapshot();
  }
  // ---------------------------------------------------------------------------
  // AI Multi-Model Generation (OVS-4)
  // ---------------------------------------------------------------------------
  async submitAiGenerationBatch(e, o, t = {}) {
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((f) => f.clips.some((b) => b.id === n))?.id ?? i.tracks.find((f) => f.kind === "video")?.id, l = await new jr({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: i.id,
      request: e,
      providers: o,
      ...a ? { targetTrackId: a } : {},
      ...n ? { targetClipId: n } : {},
      mockMode: t.mockMode,
      allowMockFallback: t.allowMockFallback ?? !0,
      timeoutMs: t.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const f of l.results) {
      const b = `take_${f.variant.id}`;
      if (m[f.variant.id] = {
        isMock: f.isMock,
        takeId: b,
        ...f.resolution ? {
          resolution: `${f.resolution.width}x${f.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: f.fallbackUsed
      }, f.variant.status === "succeeded" && n) {
        const S = Fr(f, l.batch, {
          takeId: b
        });
        d.push(
          Ur({
            take: S,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (f) => ({
        ...f,
        revision: u,
        generationBatches: [l.batch, ...f.generationBatches],
        tracks: n && d.length > 0 ? f.tracks.map((b) => ({
          ...b,
          clips: b.clips.map(
            (S) => S.id !== n ? S : {
              ...S,
              takes: [...S.takes, ...d]
            }
          )
        })) : f.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), l;
  }
  // ---------------------------------------------------------------------------
  // After Effects 4-Tier Bridge & Native Motion (OVS-10)
  // ---------------------------------------------------------------------------
  selectAeTemplate(e) {
    this.aeSelectedTemplateId !== e && (this.aeSelectedTemplateId = e, this.aeParamValues = {}, this.aePluginGuard = null, this.emit());
  }
  setAeParamValue(e, o) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: o
    }, this.emit();
  }
  resolveAeRoute(e, o = {}) {
    return Gr({
      template: e,
      hostDiscovery: Mc(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof o == "string" ? xc(o, i) : o;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        kn,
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
        status: c.hostDiscovery.status,
        platform: c.hostDiscovery.platform,
        version: c.hostDiscovery.version,
        aerenderPath: c.hostDiscovery.aerenderPath,
        installedPlugins: [...c.hostDiscovery.installedPlugins],
        activeTier: c.route.selectedMode ?? (c.hostDiscovery.status === "ready" ? "local_aerender" : "native_motion_webgpu")
      }, !c.executed || !c.provenance) {
        const m = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: m,
          message: c.route.reason,
          missingPlugins: [...c.route.missingPlugins],
          remediationOptions: c.route.remediationOptions.map((u) => ({
            tier: u.tier,
            action: u.action,
            label: u.label,
            description: u.description
          }))
        }, this.aeIsRendering = !1, this.aeRenderProgress = 0, this.emit(), {
          ok: !1,
          output: c,
          error: c.route.reason
        };
      }
      const l = this.getAuthoritativeProject(), d = this.commitAeRoundTrip({
        clipId: e,
        expectedProjectRevision: l.revision,
        actor: "human-workbench",
        applyMode: "commit",
        provenance: c.provenance
      });
      return this.aeIsRendering = !1, this.aeRenderProgress = d.ok && d.applied ? 1 : 0, !d.ok || !d.applied ? (this.emit(), {
        ok: !1,
        output: c,
        roundTrip: d,
        error: d.ok ? "Round-trip proposal not applied" : d.message
      }) : (this.aePluginGuard = null, this.aeLastProvenance = {
        compId: c.provenance.compId,
        executionMode: c.provenance.executionMode,
        fidelity: c.provenance.fidelity,
        isMock: c.provenance.isMock,
        outputUri: c.provenance.outputUri
      }, this.emit(), {
        ok: !0,
        output: c,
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
    const o = this.getAuthoritativeProject(), t = Hr({
      ...e,
      project: o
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
            (c) => c.id !== t.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Rc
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
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, o) {
    const t = this.getAuthoritativeProject();
    let i;
    try {
      i = o(t);
    } catch (c) {
      if (c instanceof At)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
    }
    if (i.revision === t.revision)
      return !1;
    const n = this.allocateNextRevision(), a = {
      ...i,
      revision: n
    };
    return this.history.execute({
      label: e,
      apply: () => a
    }), this.publishedRevision = n, a.selectedClipId !== t.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
  }
  selectClip(e) {
    if (this.selectedClipId === e) return;
    const o = this.allocateNextRevision();
    this.selectedClipId = e, this.publishedRevision = o, this.lastTimelineError = null, this.emit();
  }
  scrubPlayhead(e) {
    const o = ne(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => Yo(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => Yo(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => Yo(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Hn(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => kc(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Pc(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Tc(t, e));
    if (o) {
      const t = zt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => us(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => us(n, e, ne(i, t))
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
    let c = 0;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "video" && (c = d + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add video track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(c, 0, a), {
          ...d,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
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
    let c = e.tracks.length;
    for (let d = 0; d < e.tracks.length; d += 1)
      e.tracks[d].kind === "audio" && (c = d + 1);
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Add audio track ${a.name}`,
      apply: (d) => {
        const m = [...d.tracks];
        return m.splice(c, 0, a), {
          ...d,
          revision: l,
          tracks: m
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const i = t.settings.fps, n = t.tracks.find((S) => S.id === e);
        if (!n)
          throw new At(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new At(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && o.kind !== "audio")
          throw new At(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && o.kind === "audio")
          throw new At(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let S = 0;
          for (const g of n.clips)
            S = Math.max(
              S,
              g.timelineStart.value + g.sourceRange.duration.value
            );
          c = S;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((g) => {
          const x = g.timelineStart.value, B = x + g.sourceRange.duration.value;
          return x < c + a && B > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (g) => g.id !== e ? g : {
              ...g,
              clips: g.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > c ? {
                ...x,
                timelineStart: ne(
                  x.timelineStart.value + a,
                  i
                )
              } : x)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const S of l.tracks)
          for (const g of S.clips) d.add(g.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = m, f = 2;
        for (; d.has(u); )
          u = `${m}_${f}`, f += 1;
        const b = {
          id: u,
          name: o.label,
          sourceRange: Me(
            ne(0, i),
            ne(a, i)
          ),
          timelineStart: ne(c, i),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: Me(
              ne(0, i),
              ne(a, i)
            )
          },
          activeTakeId: null,
          takes: [],
          nodeGraphId: l.nodeGraphs[0]?.id ?? null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: !0,
          metadata: {
            mediaAssetId: o.mediaAssetId,
            mediaDurationFrames: a
          }
        };
        return qt(l, e, b);
      }
    );
  }
  moveClip(e, o, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (n) => jn(n, e, o, t, i)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (i) => Io(i, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Zr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Kr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (i) => Vr(i, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (i) => zr(i, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const i = ya.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
      (d) => d.id === o && d.kind === "color_grade"
    );
    if (!a || !c || c.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${o}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (u) => u.id === o && u.kind === "color_grade" ? { ...u, params: i } : u
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches or clears a curated MIT `gl-transitions` `transitionIn` / `transitionOut`
   * on a clip with full undo/redo history support.
   */
  setClipTransition(e, o, t) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const a = t ? On.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${o} transition (${a.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const u = { ...m };
            return o === "in" ? a ? u.transitionIn = a : delete u.transitionIn : a ? u.transitionOut = a : delete u.transitionOut, u;
          })
        }))
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = Fn.parse(o), c = Gn(a), l = Un.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((f) => f.id !== e ? f : {
            ...f,
            metadata: {
              ...f.metadata ?? {},
              commercialMotion: {
                templateId: a,
                engine: "animejs-v4",
                params: l,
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
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c.metadata ?? {} };
            return delete l.commercialMotion, {
              ...c,
              metadata: l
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
  applyMotion3DScene(e, o) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const n = wn.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${n.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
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
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.motion3D, delete l.postprocessing, l;
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Item #809 Phase C: Attaches a strict Zod-validated declarative math/formula/architecture
   * explainer scene (`clip.mathExplainer`) onto a clip with full undo/redo history support.
   */
  applyMathExplainerScene(e, o) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const n = ba.parse(o), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${n.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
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
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.mathExplainer, l;
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated programmatic generator template (`Motion Canvas` MIT)
   * onto a clip's metadata for deterministic Straight-Alpha preview & FFmpeg export.
   */
  applyProgrammaticMotionTemplate(e, o, t) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = Ia.parse(o), c = Wr(a), l = Ca.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((f) => f.id !== e ? f : {
            ...f,
            metadata: {
              ...f.metadata ?? {},
              programmaticMotion: {
                templateId: a,
                engine: "motion-canvas-core",
                params: l,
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
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c.metadata ?? {} };
            return delete l.programmaticMotion, {
              ...c,
              metadata: l
            };
          })
        }))
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, o, t, i) {
    const n = Math.min(
      1,
      Math.max(0, Number.isFinite(i) ? i : 1)
    ), a = this.history.current, c = a.nodeGraphs.find((u) => u.id === e), l = c?.nodes.find((u) => u.id === o && u.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((u) => u.id === t) ? ts.find((u) => u.id === t) : void 0;
    if (t !== null && !a.luts.some((u) => u.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: m,
        luts: d && !u.luts.some((f) => f.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (f) => f.id !== e ? f : {
            ...f,
            nodes: f.nodes.map(
              (b) => b.id === o && b.kind === "lut_3d" ? {
                ...b,
                params: { lutId: t, intensity: n }
              } : b
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, o, t) {
    const n = this.history.current.nodeGraphs.find((d) => d.id === e), a = n?.nodes.find((d) => d.id === o);
    if (!n || !a)
      return !1;
    const c = t ?? !a.enabled;
    if (c === a.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${o}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (u) => u.id === o ? { ...u, enabled: c } : u
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, o = {}) {
    return ps(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = Yr(
      { ...t, revision: i },
      e,
      {
        ...o,
        id: n,
        provider: this.exportProvider
      }
    ), c = ps(
      {
        ...t,
        revision: i,
        exportManifests: [...t.exportManifests, a]
      },
      e,
      {
        ...o,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${e.toUpperCase()} export plan`,
      apply: (l) => ({
        ...l,
        revision: i,
        exportManifests: [...l.exportManifests, a]
      })
    }), this.publishedRevision = i, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${n} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), a;
  }
  planExportStub(e) {
    return this.planExport(e);
  }
  // ---------------------------------------------------------------------------
  // Phase 2.1 All-in-One Multi-Bot Collaboration, Proposals & Live Sync (OVS-20)
  // ---------------------------------------------------------------------------
  renameProject(e) {
    const o = e.trim();
    if (!o || o === this.history.current.name)
      return !1;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${o}」`,
      apply: (n) => ({
        ...n,
        name: o,
        revision: t,
        updatedAt: i
      })
    }), this.publishedRevision = t, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = Sa(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const n = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", l = Ne[c], d = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: c,
      targetAnchor: n.targetAnchor ?? l.defaultAnchor,
      summaryZh: n.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: n.patchId
    }, m = {
      botId: n.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: n.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: n.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (f) => {
        const b = (f.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== n.patchId
        ), S = (f.botPresence ?? []).filter(
          (x) => x.botId !== m.botId
        ), g = (f.botActions ?? []).slice(-49);
        return {
          ...f,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...b, n],
          botPresence: [...S, m],
          botActions: [...g, d],
          ...f.orcaConnection ? {
            orcaConnection: {
              ...f.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: a
            }
          } : {}
        };
      }
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (b) => b.patchId === e
    );
    if (!t)
      return { ok: !1, error: `未找到提案 ${e}` };
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: o.revision
    };
    let a;
    try {
      a = ka(o, n, {
        timestamp: i
      });
    } catch (b) {
      const S = b instanceof Error ? b.message : String(b);
      return this.lastTimelineError = S, this.emit(), { ok: !1, error: S };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = Ne[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], f = {
      ...a,
      revision: m,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (b) => b.botId === t.authorBotId ? {
          ...b,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : b
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: u.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => f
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
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (l) => l.patchId === e
    );
    if (!t) return null;
    const i = (/* @__PURE__ */ new Date()).toISOString(), n = `${t.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
      ...t,
      patchId: n,
      expectedRevision: o.revision,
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
    }, c = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        updatedAt: i,
        pendingBotPatches: [
          ...(l.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = c, this.emit(), a;
  }
  setBotPresence(e, o) {
    const t = e.map(
      (c) => Pa.parse(c)
    ), i = o ? Ta.parse(o) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: i ? `Bot 动态：${i.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: n,
        updatedAt: a,
        botPresence: t,
        ...i ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            i
          ]
        } : {}
      })
    }), this.publishedRevision = n, this.emit();
  }
  setOrcaConnection(e, o = !0) {
    const t = this.getAuthoritativeProject(), i = t.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, n = Ra.parse({
      ...i,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), c = (l) => l.id === t.id ? { ...l, revision: a, orcaConnection: {
      ...n,
      ...l.orcaConnection,
      ...e,
      lastSyncAtIso: n.lastSyncAtIso
    } } : l;
    o ? this.history.execute({ label: `更新 Orca 协同状态 (${n.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const o = Ma.parse(e), t = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${o.status})`,
      apply: (i) => ({
        ...i,
        revision: t,
        githubBinding: o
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
    const o = Date.now(), t = e?.templateId ?? "brand-15s-flagship", i = e?.promptZh ?? (t === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : t === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: i,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: t === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: t === "tech-unboxing-15s" ? 128 : 120
    });
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = n.tracks.find((S) => S.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Ne["director-bot"].displayNameZh,
        colorHex: Ne["director-bot"].colorHex,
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
        displayNameZh: Ne["visual-grade-bot"].displayNameZh,
        colorHex: Ne["visual-grade-bot"].colorHex,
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
        displayNameZh: Ne["audio-beat-bot"].displayNameZh,
        colorHex: Ne["audio-beat-bot"].colorHex,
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
        displayNameZh: Ne["edit-export-bot"].displayNameZh,
        colorHex: Ne["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      }
    ], u = [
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
    ], f = this.allocateNextRevision(), b = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: f,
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
        expectedRevision: f,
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
        expectedRevision: f,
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
            clipId: l,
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
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: f,
        updatedAt: a,
        botPresence: m,
        botActions: [...(S.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: b
      })
    }), this.publishedRevision = f, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: b.map((S) => S.patchId),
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
    const o = e.trim();
    if (!o)
      return {
        ok: !1,
        kind: "bot_patch",
        summaryZh: "请输入想要 Bot 调整的指令",
        error: "EMPTY_INSTRUCTION"
      };
    const t = o.toLowerCase();
    if (t.includes("github") || o.includes("提交") || o.includes("备份") || o.includes("分支") || t.includes("pr") || o.includes("评审") || t.includes("commit") || t.includes("push")) {
      const l = o.includes("分支") || t.includes("branch") ? "create_variant_branch" : t.includes("pr") || o.includes("评审") ? "open_review_pr" : o.includes("初始化") || o.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: l,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${l}）`
      };
    }
    const i = this.getAuthoritativeProject(), n = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (o.includes("暖") || o.includes("冷") || o.includes("亮") || o.includes("暗") || o.includes("调色") || o.includes("电影") || o.includes("对比") || o.includes("饱和") || t.includes("warm") || t.includes("cool") || t.includes("color") || t.includes("grade")) {
      const l = o.includes("冷") || t.includes("cool"), d = o.includes("亮") || t.includes("bright");
      a = {
        patchId: n,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
        gradeParams: {
          temperature: l ? -0.3 : 0.36,
          exposure: d ? 0.35 : 0.16,
          contrast: 1.15,
          saturation: 1.14,
          lutStrength: 0.85
        },
        summaryZh: `调色方案：${o}`,
        targetAnchor: "zone:preview"
      };
    } else if (o.includes("节拍") || o.includes("卡点") || o.includes("重拍") || o.includes("副歌") || o.includes("配音") || o.includes("人声") || o.includes("音频") || o.includes("背景") || t.includes("beat") || t.includes("audio") || t.includes("voice"))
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
        summaryZh: `节拍与混音方案：${o}`,
        targetAnchor: "track:A1"
      };
    else if (o.includes("字幕") || o.includes("标题") || o.includes("片头") || o.includes("片尾") || o.includes("模板") || t.includes("subtitle") || t.includes("caption") || t.includes("title"))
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
              text: o.length > 28 ? `${o.slice(0, 28)}…` : o,
              startSec: 0,
              durationSec: 4
            }
          }
        ],
        summaryZh: `字幕与标版方案：${o}`,
        targetAnchor: "track:S1"
      };
    else {
      const l = i.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      a = {
        patchId: n,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: i.revision,
        timelineEdits: l ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: l.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${o}`,
        targetAnchor: l ? `clip:${l.id}` : "track:V1"
      };
    }
    const c = this.proposeBotPatch({
      schemaVersion: xa,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: i.id,
      expectedRevision: i.revision,
      patch: a
    });
    return c.ok ? {
      ok: !0,
      kind: "bot_patch",
      patch: a,
      summaryZh: `已提交提案：${a.summaryZh ?? a.patchId}`
    } : {
      ok: !1,
      kind: "bot_patch",
      summaryZh: c.message,
      error: c.code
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
    const o = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(o, {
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
    const o = xt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(o);
      return;
    }
    this.mergeExternalProjectDocumentInternal(o, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, o) {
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
    const c = new Map(
      (t.pendingTimelineProposals ?? []).map((b) => [b.proposalId, b])
    );
    for (const b of e.pendingTimelineProposals ?? [])
      c.set(b.proposalId, b);
    const l = new Map(
      (t.pendingNeedsMeCards ?? []).map((b) => [b.decisionId, b])
    );
    for (const b of e.pendingNeedsMeCards ?? [])
      l.set(b.decisionId, b);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((b) => {
      const S = t.tracks.find((B) => B.id === b.id);
      if (!S) return b;
      const g = new Set(b.clips.map((B) => B.id)), x = S.clips.filter(
        (B) => !g.has(B.id)
      );
      return x.length === 0 ? b : {
        ...b,
        clips: [...b.clips, ...x]
      };
    }), m = Math.max(e.revision, this.publishedRevision) + 1, u = xt.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: m,
      tracks: d,
      botPresence: Array.from(n.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(c.values()),
      pendingNeedsMeCards: Array.from(l.values()),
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
    this.history.execute({
      label: `Live Sync 合并外部修订 #${m}`,
      apply: () => u
    }), this.publishedRevision = m, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = u, this.projectLoadEpoch++, this.projectChatEpoch++);
    const f = es(t, u);
    f && this.choreographer.startChoreography(f, void 0, !1), this.syncChoreographerLiveState(u), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return _a(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Aa(o, e);
    return t.ok && (this.history.execute({
      label: `收到时间线提案：${t.proposal.actionBubbleZh}`,
      apply: () => ({
        ...t.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), t;
  }
  applyTimelineEditProposal(e, o = "human-workbench") {
    const t = this.getAuthoritativeProject(), i = typeof o == "string" ? { actor: o, needsMeApproved: !1 } : {
      actor: o.actor ?? "human-workbench",
      needsMeApproved: o.needsMeApproved ?? !1,
      approvedDecisionId: o.approvedDecisionId
    }, n = Ba(t, {
      proposalId: e,
      expectedRevision: t.revision,
      actor: i.actor,
      needsMeApproved: i.needsMeApproved,
      ...i.approvedDecisionId !== void 0 ? { approvedDecisionId: i.approvedDecisionId } : {}
    });
    if (!n.ok)
      return this.lastTimelineError = n.messageZh, this.emit(), n;
    const a = this.allocateNextRevision(), c = {
      ...n.project,
      revision: a
    };
    return this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = a, c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...n,
      appliedRevision: a,
      project: c
    };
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
  setExecutionPermissionMode(e) {
    const o = Ea.parse(e), t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (n) => ({
        ...n,
        revision: t,
        updatedAt: i,
        permissionMode: o
      })
    }), this.publishedRevision = t, this.emit();
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((t) => t.entryId === e.entryId)) return;
    const o = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (t) => ({
        ...t,
        revision: o,
        updatedAt: e.createdAtIso,
        costLedger: [...t.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, dn(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = wa.parse({
      ...o.budgetGuard ?? Na,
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
    const o = this.getAuthoritativeProject(), t = Oa.parse({
      ...o.modelPoolConfig ?? ls,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? ls;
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
      (n) => Da({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = $a.parse({
      ...o.autoApprovePolicy ?? La,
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
    const o = this.getAuthoritativeProject(), t = ja(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = xt.parse({
        ...o,
        revision: n,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(o.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== i.decisionId && l.planId !== t.proposal.planId
          ),
          i
        ]
      });
      return this.activeExecutionPlan = {
        ...t.proposal,
        baseRevision: n
      }, this.history.execute({
        label: `生成前成本预算评估 (${t.proposal.planId})`,
        apply: () => c
      }), this.publishedRevision = n, this.emit(), {
        ...t,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), t;
  }
  approveExecutionPlan(e) {
    const o = this.getAuthoritativeProject(), t = un(o, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (f) => ({
            ...f,
            revision: u,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(f.pendingNeedsMeCards ?? []).filter(
                (b) => b.planId !== e.plan.planId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = u;
      }
      return this.emit(), t;
    }
    if (t.cancelled) {
      this.activeExecutionPlan = null;
      const u = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (f) => ({
          ...f,
          revision: u,
          updatedAt: i,
          pendingNeedsMeCards: (f.pendingNeedsMeCards ?? []).filter(
            (b) => b.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = u, this.emit(), t;
    }
    const n = this.allocateNextRevision(), a = {
      ...o,
      revision: n,
      updatedAt: i,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (u) => u.planId !== e.plan.planId
      )
    }, c = {
      ...t.approvedPlan,
      baseRevision: n
    }, l = un(a, {
      plan: c,
      action: "approve_plan",
      timestampIso: i
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, m = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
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
    return this.executeActivePlan(async (o) => e.simulateFailureStepId && o.stepId === e.simulateFailureStepId ? { ok: !1, errorMessage: "模拟外部节点超时" } : {
      ok: !0,
      actualCostUsd: o.estimatedCostUsd,
      outputUri: `ovs://generated/${o.stepId}_${o.inputFingerprintSha256.slice(0, 8)}.mov`
    });
  }
  async executeActivePlanWithFal(e) {
    const o = this.executionRequests, t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (n) => {
      if (n.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = t.get(n.stepId) ?? e(n, o.find((d) => d.stepId === n.stepId));
      t.set(n.stepId, a);
      const { result: c, ledger: l } = await a;
      return l && i.set(n.stepId, l), c;
    }, i);
  }
  async executeActivePlan(e, o) {
    if (!this.activeExecutionPlan) return null;
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Fa(i, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const u of i.stepFingerprintCache ?? [])
      l.set(u.fingerprintSha256, u);
    for (const u of n.newCacheEntries)
      l.set(u.fingerprintSha256, u);
    const d = (i.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== t.planId
    ), m = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        permissionMode: n.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...n.newLedgerEntries.map((f) => o?.get(f.stepId) ?? f)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            dn(u.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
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
    const e = this.getAuthoritativeProject(), o = (/* @__PURE__ */ new Date()).toISOString(), t = [
      {
        stepId: "step_clip_01",
        targetClipIds: ["clip_hook"],
        fingerprintSha256: Jo({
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
        cachedAtIso: o
      },
      {
        stepId: "step_clip_02",
        targetClipIds: ["clip_hero"],
        fingerprintSha256: Jo({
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
        cachedAtIso: o
      },
      {
        stepId: "step_audio_bgm",
        targetClipIds: ["clip_bgm_01"],
        fingerprintSha256: Jo({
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
        cachedAtIso: o
      }
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (n) => ({
        ...n,
        revision: i,
        updatedAt: o,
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
  triggerMultiBotConflict(e, o = {}) {
    const t = this.getAuthoritativeProject(), i = (t.conflictSessions ?? []).find(
      (u) => u.status === "open" || u.status === "escalated_manual"
    ), n = i && e.length === 1 ? Ua(t, i, e[0], o) : Ga(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...n.session,
      baseRevision: a,
      sourcePatches: n.session.sourcePatches.map((u) => ({
        ...u,
        expectedRevision: a
      })),
      candidates: n.session.candidates.map((u) => ({
        ...u,
        patchPayload: {
          ...u.patchPayload,
          expectedRevision: a
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      l
    ], m = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        conflictSessions: d,
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, this.emit(), {
      ...n,
      session: l
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), o = e.tracks.find((n) => n.kind === "video")?.clips[1]?.id ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero", t = {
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
      targetAnchor: `clip:${o}`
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
          clipId: o,
          payload: { toleranceSec: 1.2 }
        }
      ],
      summaryZh: "音频节拍 Bot：副歌重拍精准卡点与人声压低背景乐",
      targetAnchor: `clip:${o}`
    };
    return this.triggerMultiBotConflict([t, i], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const o = this.getAuthoritativeProject(), t = Ha(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (m) => ({
            ...m,
            revision: l,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: l,
                sourcePatches: u.sourcePatches.map((f) => ({
                  ...f,
                  expectedRevision: l
                })),
                candidates: u.candidates.map((f) => ({
                  ...f,
                  patchPayload: {
                    ...f.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : u
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (u) => u.conflictId !== e.conflictId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = l, this.emit();
      }
      return t;
    }
    const i = this.allocateNextRevision(), n = i === t.project.revision ? t.project.conflictAuditLog : (t.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === t.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: i }) : l
    ), a = {
      ...t.project,
      revision: i,
      conflictAuditLog: n
    }, c = n?.[n.length - 1] ?? t.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${t.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), {
      ...t,
      auditRecord: c,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const o = this.getAuthoritativeProject(), t = Za(o, e);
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
    const o = Ka.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === o.decisionId), a = n >= 0 ? i.map((m, u) => u === n ? o : m) : [...i, o], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: c,
      updatedAt: l,
      pendingNeedsMeCards: a
    }), this.publishedRevision = c, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const o = this.getAuthoritativeProject();
    if (!(o.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString(), n = o.id;
    this.history.patchSnapshots((a) => a.id !== n ? a : {
      ...a,
      revision: t,
      updatedAt: i,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (c) => c.decisionId !== e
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
    const o = this.getAuthoritativeProject();
    return o.collaborationRoom ? o.collaborationRoom : tt(
      e.length > 0 ? e : mt(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? tt(
      mt(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    ), n = {
      ...i,
      roomMode: o?.roomMode ?? i.roomMode,
      linkedBotIds: o?.linkedBotIds ? [...o.linkedBotIds] : i.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((l) => l.id === t.id ? {
      ...l,
      revision: a,
      updatedAt: c,
      defaultResponderBotId: e,
      linkedBotIds: n.linkedBotIds,
      collaborationRoom: {
        ...n,
        messages: l.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: l.collaborationRoom?.executedActionBatchKeys
      }
    } : l), this.publishedRevision = a, this.emit(), n;
  }
  syncDiscoveredStudioBots(e = []) {
    const o = Array.isArray(e) ? e : [];
    this.discoveredBots = o;
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom, n = { ...tt(
      o,
      i?.messages,
      i?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: c } = n, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === t.id ? {
      ...m,
      revision: l,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: c,
      collaborationRoom: {
        ...n,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = l, this.emit(), n;
  }
  markTerminalHistoryPaired(e, o) {
    let t = this.pairedTerminalHistoryIds.get(e);
    t || (t = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, t)), t.add(o);
  }
  isTerminalHistoryMessagePaired(e, o) {
    return this.pairedTerminalHistoryIds.get(e)?.has(o) ?? !1;
  }
  recordMessageActionPayload(e, o, t) {
    if (!t) return;
    let i = this.messageActionPayloads.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, i)), i.set(o, t);
  }
  getMessageActionPayload(e, o, t) {
    const i = t?.get(o.messageId);
    if (i) return i;
    const n = this.messageActionPayloads.get(e)?.get(o.messageId);
    if (n) return n;
    const a = vo(o.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (o.senderType === "bot")
      return vo(po(o.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, o, t, i = !1) {
    if (!We(t) || t.senderType !== "bot")
      return;
    const n = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), a = _t(t), c = t.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = i ? ho(
      t.senderType,
      t.senderId,
      po(t.content).displayText || t.content
    ) : void 0, m = o.filter((u) => {
      if (u.messageId === t.messageId || l?.has(u.messageId) || u.senderType !== "bot" || u.senderId !== t.senderId || Ye(u) || We(u) || !is(u)) return !1;
      const f = u.turnTrace?.turnId;
      if (!!(f && !f.startsWith("side_") && !f.startsWith("msg_orca_history_"))) {
        if (f !== c) return !1;
      } else if (!as(a, _t(u)) || i && d && ho(
        u.senderType,
        u.senderId,
        po(u.content).displayText || u.content
      ) !== d)
        return !1;
      return (Date.parse(u.createdAtIso) || 0) >= n - Kt;
    });
    if (m.length !== 0)
      return m.find((u) => (Date.parse(u.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const i = e.map((u) => pt.parse(u)), n = this.getCollaborationRoom(o), a = this.getAuthoritativeProject().id, c = [];
    for (const u of i) {
      if (We(u) && u.turnTrace?.state === "working") {
        const f = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...n.messages, ...c],
          u
        );
        if (f) {
          this.markTerminalHistoryPaired(a, f.messageId), this.recordConvergedLinks(a, [{
            fromId: u.messageId,
            fromTurnId: u.turnTrace?.turnId,
            toId: f.messageId,
            toTurnId: f.turnTrace?.turnId,
            fromBatchKey: Ue(u),
            toBatchKey: Ue(f)
          }]);
          continue;
        }
      }
      c.push(u);
    }
    if (c.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), this.getCollaborationRoom(o);
    const l = {
      ...n,
      messages: [...n.messages, ...c]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return t ? this.history.execute({
      label: "追加协作消息",
      apply: (u) => ({
        ...u,
        revision: d,
        updatedAt: m,
        collaborationRoom: l
      })
    }) : this.history.patchSnapshots((u) => {
      if (u.id !== a) return u;
      const f = u.collaborationRoom ?? tt(o, [], u.defaultResponderBotId);
      return {
        ...u,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...f, messages: [...f.messages, ...c] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), l;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, o) {
    const t = this.getAuthoritativeProject().collaborationRoom;
    if (!t) return;
    const i = t.messages.find((l) => l.messageId === e);
    if (i) return i;
    const n = this.getAuthoritativeProject().id, a = this.convergedMessageTargets.get(n);
    if (!a) return;
    let c = a.get(e) ?? (o ? a.get(`turn:${o}`) : void 0);
    for (let l = 0; l < 4 && c; l += 1) {
      const d = t.messages.find((m) => m.messageId === c);
      if (d) return d;
      c = a.get(c);
    }
  }
  recordConvergedLinks(e, o) {
    if (o.length === 0) return;
    let t = this.convergedMessageTargets.get(e);
    t || (t = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, t));
    let i = this.convergedBatchAliases.get(e);
    i || (i = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, i));
    const n = (a, c) => {
      if (!a || !c || a === c) return;
      let l = i.get(a);
      l || (l = /* @__PURE__ */ new Set(), i.set(a, l)), l.add(c);
      let d = i.get(c);
      d || (d = /* @__PURE__ */ new Set(), i.set(c, d)), d.add(a);
    };
    for (const a of o)
      t.set(a.fromId, a.toId), a.fromTurnId && !a.fromTurnId.startsWith("side_") && !a.fromTurnId.startsWith("msg_orca_history_") && t.set(`turn:${a.fromTurnId}`, a.toId), n(a.fromBatchKey, a.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...o) {
    const t = /* @__PURE__ */ new Set(), i = [];
    for (const a of o)
      a && !t.has(a) && (t.add(a), i.push(a));
    const n = this.convergedBatchAliases.get(e);
    for (; i.length > 0; ) {
      const a = i.shift(), c = n?.get(a);
      if (c)
        for (const l of c)
          t.has(l) || (t.add(l), i.push(l));
    }
    return [...t];
  }
  isConvergedBatchSettled(e, o, t) {
    if (o.some((l) => this.chatBatchReceipts.get(e.id, l) === "settled"))
      return !0;
    const i = t?.turnTrace?.actionExecution, n = i?.status, a = ht(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !a)
      return !0;
    const c = e.collaborationRoom?.executedActionBatchKeys;
    return !!(c?.length && n !== "proposed" && !a && o.some((l) => c.includes(l)));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    for (const y of e) {
      y.turnTrace?.turnId && t.set(y.messageId, y.turnTrace.turnId);
      const O = y.senderType === "bot" ? "assistant" : y.senderType, $ = O === "assistant" ? Xo(O, y.content) : null, H = y.turnTrace?.actionExecution?.pendingActions?.length ? y.turnTrace.actionExecution.pendingActions : $?.actions, W = vo(H);
      W && i.set(y.messageId, W);
    }
    const n = e.flatMap(({ turnTrace: y, ...O }) => {
      const $ = O.senderType === "bot" ? "assistant" : O.senderType, H = O.orcaChatId ?? y?.orcaChatId, W = H ? { orcaChatId: H } : {}, oe = {
        ...H ? { orcaChatId: H } : {},
        ...y?.orcaChatEnvironment ? { orcaChatEnvironment: y.orcaChatEnvironment } : {}
      };
      if (!!(O.readOnlySideChat || y?.turnId?.startsWith("side_"))) {
        const Z = Xo($, O.content)?.content?.trim();
        if (!Z) return [];
        const re = y ? {
          turnId: y.turnId,
          state: y.state,
          toolCalls: y.toolCalls,
          ...oe
        } : void 0;
        return [pt.parse({
          ...O,
          ...W,
          readOnlySideChat: !0,
          content: Z,
          ...re ? { turnTrace: re } : {}
        })];
      }
      if ($ === "assistant" && o?.proposeActions) {
        const fe = Xo($, O.content), Z = y?.actionExecution?.pendingActions ?? fe?.actions ?? [], re = y?.actionExecution?.warnings ?? fe?.warnings ?? [];
        if (fe && (Z.length || re.length)) {
          const De = {
            batchKey: Bt(O.messageId, O.messageId),
            appliedCount: 0,
            skippedCount: re.length,
            proposalCount: Z.length,
            summaryZh: Z.length ? "待确认提案" : "未应用时间轴动作",
            status: Z.length ? "proposed" : "skipped",
            warnings: re,
            pendingActions: Z
          };
          return [pt.parse({
            ...O,
            ...W,
            roomMessageId: fe.roomMessageId ?? O.roomMessageId,
            content: fe.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: y?.turnId ?? O.messageId,
              state: y?.state ?? "done",
              toolCalls: y?.toolCalls ?? [],
              ...oe,
              actionExecution: De
            }
          })];
        }
      }
      const de = Va($, O.content);
      if (!de) return [];
      const ie = !!(y && (H || y.state === "working"));
      return [pt.parse({
        ...O,
        ...W,
        ...de,
        ...ie ? { turnTrace: { ...y, ...oe } } : {}
      })];
    });
    if (n.length === 0) return;
    const a = this.getAuthoritativeProject(), c = a.id, l = this.projectLoadEpoch, d = this.getCollaborationRoom(), m = (y) => {
      const O = this.getMessageActionPayload(c, y, i);
      return ho(
        y.senderType,
        y.senderId,
        O ? JSON.stringify([y.content, O]) : y.content
      );
    }, u = ({ senderType: y, senderId: O, content: $ }) => ho(y, O, $), f = ({ senderType: y, senderId: O, roomMessageId: $ }) => $ && `${y}:${O}:${$.toLowerCase()}`, b = new Map(n.map((y) => [y.messageId, y])), S = new Map(d.messages.map((y) => [y.messageId, y])), g = d.messages.filter((y) => y.turnTrace?.state !== "working"), x = new Set(g.map(f)), B = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), G = (y, O, $) => {
      const H = y.get(O);
      H ? H.push($) : y.set(O, [$]);
    };
    for (const y of g) {
      const O = m(y), $ = u(y);
      if (G(B, O, y), G(M, $, y), !y.roomMessageId || y.readOnlySideChat) {
        const H = !!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(c, y, i));
        H || G(D, O, y), (y.readOnlySideChat || !H) && G(w, $, y);
      }
    }
    const j = (y, O) => {
      if (O.senderType !== "bot" || !O.content.trim() || O.senderId !== y.senderId) return !1;
      const $ = _t(y), H = _t(O), W = y.turnTrace?.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), oe = Date.parse(O.createdAtIso) || 0, se = Ye(O), de = is(O);
      if (We(y)) {
        if (!de || se && (!$ || H !== $)) return !1;
        const fe = O.messageId.startsWith("vg_bot_") ? O.messageId.slice(7) : void 0, Z = O.turnTrace?.turnId ?? t.get(O.messageId) ?? fe;
        return Z && !Z.startsWith("side_") && !Z.startsWith("msg_orca_history_") ? Z === y.turnTrace?.turnId : as($, H) && W <= oe + Kt;
      }
      if (se) {
        if (!de && O.turnTrace?.state !== "working") return !1;
        const fe = !!(O.turnTrace?.turnId && O.turnTrace.turnId === y.turnTrace?.turnId);
        return ($ && H ? $ === H : !$ && !H || fe) && W <= oe + Kt;
      }
      return de ? (!!($ && H) && $ === H || u(O) === u(y)) && W <= oe + Kt : !1;
    }, p = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Set(), ae = [], le = [];
    for (const y of n) {
      const O = S.get(y.messageId);
      if (O && O.turnTrace?.state !== "working") {
        L.add(y.messageId);
        continue;
      }
      const $ = f(y);
      if ($ && x.has($)) {
        L.add(y.messageId);
        continue;
      }
      const H = Date.parse(y.createdAtIso) || 0, W = m(y), oe = u(y), se = this.getMessageActionPayload(c, y, i), de = $ ? [
        ...D.get(W) ?? [],
        ...se ? [] : w.get(oe) ?? []
      ] : [
        ...B.get(W) ?? [],
        ...y.readOnlySideChat ? M.get(oe) ?? [] : []
      ];
      if (de.length > 0) {
        const Z = d.messages.find((re) => {
          if (re.senderType !== "bot" || re.turnTrace?.state !== "working" || b.has(re.messageId) || F.has(re.messageId) || !We(re) && !Ye(re) || !j(re, y)) return !1;
          const qe = re.turnTrace.startedAtMs ?? (Date.parse(re.createdAtIso) || 0);
          return H < qe ? !1 : de.every((De) => {
            const ot = De.turnTrace?.completedAtMs ?? (Date.parse(De.createdAtIso) || 0);
            return ot < qe && H > ot || this.isTerminalHistoryMessagePaired(c, De.messageId);
          });
        });
        if (!Z) {
          L.add(y.messageId);
          continue;
        }
        F.add(Z.messageId);
      }
      if (!is(y) || Ye(y)) continue;
      const ie = _t(y), fe = g.find((Z) => {
        if (Z.senderType !== "bot" || Z.senderId !== y.senderId || Ye(Z) || Z.turnTrace?.state !== "done" || !We(Z) || Z.roomMessageId && y.roomMessageId && Z.roomMessageId.toLowerCase() !== y.roomMessageId.toLowerCase() || this.getMessageActionPayload(c, Z, i) !== se) return !1;
        const qe = _t(Z), De = Z.turnTrace.startedAtMs ?? (Date.parse(Z.createdAtIso) || 0), ot = Z.turnTrace.completedAtMs ?? (Date.parse(Z.createdAtIso) || De);
        return u(Z) !== oe || !as(qe, ie) || De > H + Kt || H > ot + wc ? !1 : !d.messages.some((xe) => {
          if (xe.senderType !== "bot" || xe.turnTrace?.state !== "working" || b.has(xe.messageId) || !We(xe) && !Ye(xe)) return !1;
          const Nt = xe.turnTrace.startedAtMs ?? (Date.parse(xe.createdAtIso) || 0);
          return Nt > ot && H >= Nt && j(xe, y);
        });
      });
      if (fe) {
        E.add(y.messageId), L.add(y.messageId), this.markTerminalHistoryPaired(c, y.messageId);
        const Z = Ue(fe), re = Ue(y);
        le.push({
          fromId: y.messageId,
          fromTurnId: y.turnTrace?.turnId,
          toId: fe.messageId,
          toTurnId: fe.turnTrace?.turnId,
          fromBatchKey: re,
          toBatchKey: Z
        }), this.isConvergedBatchSettled(a, [Z], fe) && ae.push(re);
      }
    }
    const me = /* @__PURE__ */ new Set();
    for (const y of d.messages) {
      if (y.senderType !== "bot" || y.turnTrace?.state !== "working" || b.has(y.messageId)) continue;
      const O = We(y);
      if (!Ye(y) && !O) continue;
      const $ = y.turnTrace.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), H = n.filter((oe) => {
        if (L.has(oe.messageId)) return !1;
        if (O) {
          const se = oe.turnTrace?.turnId ?? t.get(oe.messageId);
          if (!!!(se && !se.startsWith("side_") && !se.startsWith("msg_orca_history_")) && me.has(oe.messageId))
            return !1;
        }
        return j(y, oe);
      }), W = H.find((oe) => (Date.parse(oe.createdAtIso) || 0) >= $) ?? H[0];
      W && (p.add(y.messageId), z.add(W.messageId), this.markTerminalHistoryPaired(c, W.messageId), O && me.add(W.messageId), le.push({
        fromId: y.messageId,
        fromTurnId: y.turnTrace?.turnId,
        toId: W.messageId,
        toTurnId: W.turnTrace?.turnId,
        fromBatchKey: Ue(y),
        toBatchKey: Ue(W)
      }));
    }
    this.recordConvergedLinks(c, le);
    const J = p.size > 0 ? d.messages.filter((y) => !p.has(y.messageId)) : d.messages, ke = new Map(J.map((y) => [y.messageId, y])), Pe = new Set(J.map(({ messageId: y }) => y)), N = new Set(J.map(f)), k = new Set(J.map(m)), Q = new Set(J.map(u)), be = new Set(
      J.flatMap((y) => {
        if (y.roomMessageId && !y.readOnlySideChat) return [];
        if (!!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(c, y, i)) && !y.readOnlySideChat) return [];
        const $ = [m(y)];
        return y.readOnlySideChat && $.push(u(y)), $;
      })
    ), Ie = /* @__PURE__ */ new Map(), Se = n.filter((y) => {
      if (E.has(y.messageId)) return !1;
      const O = ke.get(y.messageId);
      if (O)
        return (O.turnTrace?.state !== y.turnTrace?.state || O.content !== y.content || O.orcaChatId !== y.orcaChatId) && Ie.set(y.messageId, y), !1;
      const $ = f(y), H = m(y), W = u(y), oe = !!this.getMessageActionPayload(c, y, i), se = z.has(y.messageId);
      return Pe.has(y.messageId) || $ && N.has($) || !se && ($ ? be.has(H) || !oe && be.has(W) : k.has(H) || y.readOnlySideChat && Q.has(W)) ? !1 : (Pe.add(y.messageId), N.add($), k.add(H), Q.add(W), (!$ || y.readOnlySideChat) && (be.add(H), y.readOnlySideChat && be.add(W)), !0);
    });
    for (const y of [...Se, ...Ie.values()])
      this.recordMessageActionPayload(
        c,
        y.messageId,
        this.getMessageActionPayload(c, y, i)
      );
    if (Se.length || Ie.size > 0 || p.size > 0 || ae.length > 0) {
      const y = this.allocateNextRevision(), O = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots(($) => {
        if ($.id !== c) return $;
        const H = $.collaborationRoom ?? tt(
          mt($.defaultResponderBotId),
          [],
          $.defaultResponderBotId
        ), W = p.size > 0 ? H.messages.filter((ie) => !p.has(ie.messageId)) : H.messages, se = [...Ie.size > 0 ? W.map((ie) => Ie.get(ie.messageId) ?? ie) : W, ...Se].map((ie) => ({
          message: ie,
          timestamp: Date.parse(ie.createdAtIso) || 0
        }));
        se.sort((ie, fe) => ie.timestamp - fe.timestamp);
        const de = ae.length > 0 ? [.../* @__PURE__ */ new Set([...H.executedActionBatchKeys ?? [], ...ae])] : H.executedActionBatchKeys;
        return {
          ...$,
          revision: y,
          updatedAt: O,
          collaborationRoom: {
            ...H,
            ...de ? { executedActionBatchKeys: de } : {},
            messages: se.map(({ message: ie }) => ie)
          }
        };
      }), ae.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = y, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const Oe = () => this.isCurrentProject(c, l) && (o.isCurrent?.() ?? !0);
    for (const { messageId: y, turnTrace: O, readOnlySideChat: $ } of n) {
      if (!Oe()) break;
      if ($ || O?.turnId?.startsWith("side_") || !O?.actionExecution?.pendingActions?.some(({ type: de }) => de === "import_local_media")) continue;
      const W = this.getCollaborationRoom().messages.find((de) => de.messageId === y);
      if (!W) continue;
      const oe = W.turnTrace?.actionExecution;
      if (!oe?.pendingActions?.some(({ type: de }) => de === "import_local_media") || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(c, oe.batchKey, Ue(W)),
        W
      )) continue;
      const se = !!o.importMedia && (o.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        W,
        oe,
        oe.pendingActions,
        se ? o.importMedia : void 0,
        o.prepareMedia,
        !se,
        Oe
      );
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && We(e) && !i.collaborationRoom?.messages.some((G) => G.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), c = Bt(e.turnTrace.turnId, e.messageId), l = n ? Ue(n) : void 0;
    this.recordConvergedLinks(i.id, a && n ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: n.messageId,
      toTurnId: n.turnTrace?.turnId,
      fromBatchKey: c,
      toBatchKey: l
    }] : []);
    const d = this.collectConvergedBatchKeys(i.id, c, l);
    if (this.isConvergedBatchSettled(i, d, n)) return !0;
    const { displayText: m, actions: u, warnings: f } = po(e.content), b = vo(u);
    if (!u.length && !f.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const S = a && l ? l : c, g = i.permissionMode === "plan_only", x = g ? u : u.filter((G) => G.type === "propose_ai_generation"), B = {
      batchKey: S,
      appliedCount: 0,
      skippedCount: f.length,
      proposalCount: x.length,
      summaryZh: x.length ? "待确认提案" : "未应用时间轴动作",
      status: x.length ? "proposed" : "skipped",
      warnings: f,
      pendingActions: x
    }, M = a && n ? n : e, D = M.turnTrace ?? e.turnTrace, w = {
      ...M,
      content: m || (a ? M.content : "已收到时间轴动作。"),
      turnTrace: {
        ...D,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : D.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: B
      }
    };
    return this.recordMessageActionPayload(i.id, w.messageId, b), a && this.recordMessageActionPayload(i.id, e.messageId, b), !g || t ? this.applyChatActions(w, B, u, o, t, g) : (this.commitChatActions(i, w, B), !0);
  }
  async adoptChatActions(e, o, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && ht(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, o, t);
  }
  async applySinglePendingMedia(e, o, t, i, n, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((J) => J.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((J) => J.requestId === o);
    if (!d || !m || !u) return { succeeded: !1 };
    const { filePath: f, targetTrack: b, startFrame: S, startSec: g, title: x, replaceTrack: B, parentDir: M } = u, D = {
      type: "import_local_media",
      filePath: f,
      targetTrack: b,
      startFrame: S,
      startSec: g,
      title: x,
      ...B !== void 0 ? { replaceTrack: B } : {}
    }, w = async (J, ke) => {
      const Pe = this.getAuthoritativeProject(), N = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Pe.collaborationRoom?.messages.find(($) => $.messageId === e) ?? d, k = N.turnTrace?.actionExecution ?? m, Q = ke ? await Tn([D], n, k.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const be = this.getAuthoritativeProject(), Ie = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? be.collaborationRoom?.messages.find(($) => $.messageId === e) ?? N, Se = Ie.turnTrace?.actionExecution ?? k;
      if (!Se.pendingMediaAuthorizations?.some(($) => $.requestId === o))
        return { succeeded: !1 };
      const Oe = Q ? (Se.pendingMediaAuthorizations ?? []).filter(($) => $.requestId !== o).concat(Q.pending) : Se.pendingMediaAuthorizations, y = [...Se.pendingActions ?? [], ...Q?.ready ?? []], O = y.length + (Oe?.length ?? 0);
      return this.commitChatActions(be, Ie, {
        ...Se,
        pendingMediaAuthorizations: Oe,
        pendingActions: y,
        proposalCount: O,
        status: Se.appliedCount > 0 ? "applied" : O ? "proposed" : "skipped",
        skippedCount: Se.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Se.warnings ?? [], J, ...Q?.warnings ?? []])]
      }), { succeeded: !1 };
    }, G = bc(l, u);
    if (G) return await w(G);
    const j = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!j.ok) return await w(j.error, j.refresh);
    const p = this.getAuthoritativeProject(), z = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? p.collaborationRoom?.messages.find((J) => J.messageId === e) ?? d, E = z.turnTrace?.actionExecution ?? m;
    if (!E.pendingMediaAuthorizations?.some((J) => J.requestId === o))
      return { succeeded: !1 };
    const L = xn(p, [{ action: D, media: j.media }], o), F = et(L.project);
    if (!L.appliedCount || !F.valid)
      return await w(L.warnings[0] ?? F.issues[0]?.message ?? "无法插入目标轨道。");
    const ae = (E.pendingMediaAuthorizations ?? []).filter((J) => J.requestId !== o), le = (E.pendingActions?.length ?? 0) + ae.length;
    let me;
    return this.commitChatActions(L.project, z, {
      ...E,
      pendingMediaAuthorizations: ae,
      proposalCount: le,
      appliedCount: E.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const J = i({ requestId: o, authorizeDirectory: t });
      return J.ok ? !0 : (me = J, !1);
    }), me ? await w(me.error, me.refresh) : { succeeded: !0, parentDir: M };
  }
  async confirmChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((S) => S.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((S) => S.requestId === o);
    if (!i || !a || !d || !m || !u) return;
    const f = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(f)) return;
    const b = () => this.isCurrentChatSession(c.id, l);
    try {
      const S = await this.applySinglePendingMedia(e, o, t, i, n, a, b);
      if (!S.succeeded || !t || !S.parentDir || !b()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], B = (w) => {
        const G = w.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return G.length > 1 ? G.replace(/\/+$/, "") : G;
      }, M = B(S.parentDir), D = x.filter((w) => w.requestId !== o && B(w.parentDir) === M).map((w) => w.requestId);
      for (const w of D) {
        if (!b()) break;
        const G = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(G, w, !1, i, n, a, b);
      }
    } finally {
      this.releaseBatchLocks(f);
    }
  }
  async confirmAllChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((g) => g.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const u = (m.pendingMediaAuthorizations?.length ?? 0) > 0, f = ht(m);
    if (!u && !f || u && (!t || !n)) return;
    const b = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(b)) return;
    const S = () => this.isCurrentChatSession(c.id, l);
    try {
      const g = (m.pendingMediaAuthorizations ?? []).map((M) => M.requestId);
      for (const M of g) {
        if (!S()) break;
        const D = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(D, M, o, t, i, n, S);
      }
      if (!S()) return;
      const x = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), B = x?.turnTrace?.actionExecution;
      x && B && B.pendingActions && ht(B) && await this.applyChatActionsUnlocked(x, B, B.pendingActions, a, i, !1, S);
    } finally {
      this.releaseBatchLocks(b);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  collectMessageBatchLockKeys(e, o, t) {
    const i = this.findConvergedCollaborationMessage(o.messageId, o.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      t,
      Bt(o.turnTrace?.turnId ?? o.messageId, o.messageId),
      i ? Ue(i) : void 0
    ).map((a) => JSON.stringify([e, a]));
  }
  tryAcquireBatchLocks(e) {
    if (e.some((o) => this.chatBatchesInFlight.has(o)))
      return !1;
    for (const o of e)
      this.chatBatchesInFlight.add(o);
    return !0;
  }
  releaseBatchLocks(e) {
    for (const o of e)
      this.chatBatchesInFlight.delete(o);
  }
  resolvePostAwaitChatActionTarget(e, o) {
    const t = this.getAuthoritativeProject(), i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), n = this.collectConvergedBatchKeys(
      t.id,
      o.batchKey,
      Bt(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? Ue(i) : void 0
    );
    return this.isConvergedBatchSettled(t, n, i) ? { settled: !0 } : { settled: !1, current: t, canonical: i };
  }
  async applyChatActions(e, o, t, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(l.id, e, o.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, o, t, i, n, a, c);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, o, t, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: u, warnings: f } = await Tn(t, n, o.batchKey);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, o).settled) return !0;
    const { edits: S, warnings: g } = a ? { edits: [], warnings: [] } : await vc(m, i);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const x = this.resolvePostAwaitChatActionTarget(e, o);
    if (x.settled) return !0;
    const { current: B, canonical: M } = x;
    if (!M && this.convergedMessageTargets.get(B.id)?.has(e.messageId))
      return !0;
    const D = !!(M && M.messageId !== e.messageId), w = M?.turnTrace?.actionExecution ?? o, G = M ? D ? {
      ...M,
      content: M.content || e.content,
      roomMessageId: M.roomMessageId ?? e.roomMessageId,
      orcaChatId: M.orcaChatId ?? e.orcaChatId,
      turnTrace: M.turnTrace ? {
        ...M.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : M.turnTrace.toolCalls,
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
      ...M,
      ...e,
      turnTrace: e.turnTrace ? {
        ...M.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: M.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : M.turnTrace
    } : e, j = xn(B, S, w.batchKey), p = a ? m : m.filter((F) => F.type === "propose_ai_generation"), z = [...w.pendingMediaAuthorizations ?? [], ...u], E = p.length + z.length, L = w.appliedCount + j.appliedCount;
    return this.commitChatActions(j.project, G, {
      ...w,
      appliedCount: L,
      proposalCount: E,
      pendingActions: p,
      pendingMediaAuthorizations: z,
      skippedCount: w.skippedCount + f.length + g.length + j.skippedCount,
      warnings: [...w.warnings ?? [], ...f, ...g, ...j.warnings],
      summaryZh: j.appliedCount ? j.summaryZh : L ? w.summaryZh : E ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : E ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, o, t, i) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const g = et(e);
      g.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...g.issues.map(({ code: x, message: B }) => `${x}: ${B}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), m = !ht(t) && !t.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      Bt(o.turnTrace?.turnId ?? o.messageId, o.messageId)
    ) : [t.batchKey], u = (g, x) => {
      if (g.id !== e.id) return g;
      const B = g.collaborationRoom ?? { ...a, messages: [] }, M = { ...o, turnTrace: { ...o.turnTrace, actionExecution: x } };
      return {
        ...g,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...B,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...B.executedActionBatchKeys ?? [], ...m])],
          messages: B.messages.some((D) => D.messageId === o.messageId) ? B.messages.map((D) => D.messageId === o.messageId ? M : D) : [...B.messages, M]
        }
      };
    }, f = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, b = u(n, f), S = xt.parse(u(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(S), this.history.patchSnapshots((g) => u(g, f)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => S }, b), this.publishedRevision = c, this.selectedClipId = S.selectedClipId ?? null, this.playhead = { ...S.playhead }, t.status === "applied") {
        const g = es(n, S);
        g && this.choreographer.startChoreography(
          g,
          {
            botId: o.senderId,
            displayName: o.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(S), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((u) => u.messageId === e);
    if (!n?.turnTrace) return;
    const a = {
      ...n,
      content: t?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...t?.trace,
        state: o,
        toolCalls: t?.toolCalls ?? n.turnTrace.toolCalls.map(
          (u) => o === "interrupted" && u.status === "running" ? { ...u, status: "interrupted" } : u
        )
      }
    };
    if (a.content === n.content && JSON.stringify(a.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const c = pt.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (u) => {
      const f = u.collaborationRoom;
      return u.id !== i.id || !f?.messages.some((b) => b.messageId === e) ? u : {
        ...u,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...f, messages: f.messages.map((b) => b.messageId === e ? c : b) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: m }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : mt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = ds(e.content), n = bo(i), a = n ? tt() : this.getCollaborationRoom(t), c = !n && a.roomMode === "local_builtin_studio", l = za(a, t, {
      content: e.content,
      explicitMentions: c ? [""] : e.explicitMentions,
      attachments: e.attachments
    });
    if (!l.ok)
      return {
        ok: !1,
        statusCode: l.statusCode,
        code: l.code,
        messageZh: l.messageZh
      };
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${cs(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, f = pt.parse({
      messageId: u,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      mentions: [...l.mentions],
      routedToBotIds: c ? [] : [...l.routedToBotIds],
      sourceCarrier: m,
      createdAtIso: d
    });
    if (!n) {
      const E = c ? Wa : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: E,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([f, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: f,
        replyMessage: L,
        routedToBotIds: f.routedToBotIds,
        summaryZh: E
      };
    }
    const b = l.routedToBotIds[0], g = t.find((E) => E.botId === b)?.displayName ?? "分镜导演", x = Date.now();
    let B, M = "", D = "ovs.timeline.inspect", w = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const E = this.runDemoCostApprovalScenario();
      D = "ovs_plan_execution", w = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${E.proposal.totalEstimatedCostUsd.toFixed(2)}`, M = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${E.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const E = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? E || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? E || "副歌重拍再卡紧一点" : E || "优化当前片段节奏与画面表现", F = this.dispatchNaturalLanguageInstruction(L);
      B = F.patch?.patchId, D = F.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", w = F.summaryZh, M = F.summaryZh;
    }
    const G = Math.max(4, Date.now() - x), j = `msg_b_${cs(`${u}:${b}:${d}`).slice(0, 10)}`, p = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, z = pt.parse({
      messageId: j,
      senderType: "bot",
      senderId: b,
      senderName: g,
      content: l.isOfflineBuiltin ? `本地预览：${M}` : M,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: m,
      ...B ? { linkedProposalId: B } : {},
      turnTrace: {
        turnId: `turn_${j}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${g}」（默认负责人保持不变）${p > 0 ? `，读取 ${p} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${g}」生成本地预览供你确认${p > 0 ? `，已关联 ${p} 个本地文件` : ""}。` : `已路由至默认负责人「${g}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${j}`,
            toolName: D,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: p,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: G,
            status: "succeeded",
            outputSummary: w
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([f, z], t), {
      ok: !0,
      statusCode: 200,
      userMessage: f,
      replyMessage: z,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: M,
      ...B ? { linkedPatchId: B } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return rr(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return cr(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextUndoId?.startsWith("chat:"), i = this.history.undo();
    return i ? (this.publishedRevision = o, t ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextRedoId?.startsWith("chat:"), i = this.history.redo();
    return i ? (this.publishedRevision = o, t ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function An(h, e) {
  let o = !0, t = !1, i;
  const n = async () => {
    if (!(!o || t || document.hidden)) {
      window.clearTimeout(i), t = !0;
      try {
        await h(() => o);
      } catch {
      } finally {
        t = !1, o && (i = window.setTimeout(n, e));
      }
    }
  };
  return n(), window.addEventListener("focus", n), document.addEventListener("visibilitychange", n), () => {
    o = !1, window.clearTimeout(i), window.removeEventListener("focus", n), document.removeEventListener("visibilitychange", n);
  };
}
async function Bn(h, e, o) {
  const t = e?.turnTrace?.actionExecution;
  e && t && ht(t) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
    e.messageId,
    o?.importActionLocalMedia,
    o?.prepareChatMedia
  );
}
async function Dc(h) {
  const { action: e, options: o, store: t, hostAdapter: i, boundProjectPath: n, bindProject: a } = h;
  let c = n ?? t.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (i?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && i?.bindAndWatchProjectFile && (c = await a(), !c))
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
  if (!c)
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  try {
    const l = o?.repoFullName?.trim(), d = await i.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...l ? { repoFullName: l } : {},
      ...o?.branchName ? { branchName: o.branchName } : {},
      ...o?.commitMessage ? { commitMessage: o.commitMessage } : {},
      ...o?.prTitle ? { prTitle: o.prTitle } : {}
    });
    if (t.setGitHubBinding(d.binding), d.ok) {
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((f) => d.message.includes(f)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: So(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: So(l)
    };
  }
}
const yo = 10 * 6e4, $c = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, rs = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Qa,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function En({
  store: h,
  hostAdapter: e,
  carrierMode: o = "desktop-standalone",
  initialLocale: t = "zh-CN",
  initialExportModalOpen: i = !1,
  initialModelSettingsOpen: n = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: f = "import-group",
  initialProvisioningMode: b = "safe_bridge_guided",
  initialExistingGroups: S,
  initialPluginProposalsPopoverOpen: g = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: B = null,
  initialRoomMessages: M,
  initialVirtualGroupRelayStatus: D = null,
  initialTheme: w = "dark",
  botClockNowMs: G
} = {}) {
  const j = P.useMemo(
    () => qa(o),
    [o]
  ), p = P.useMemo(
    () => h ?? new Oc(),
    [h]
  ), z = P.useRef(null), [E, L] = P.useState(
    () => p.getSnapshot()
  ), [F, ae] = P.useState(t), [le, me] = P.useState(w), [J, ke] = P.useState(
    a
  ), [Pe, N] = P.useState(0), k = ec(z, {
    leftHubActive: j.embedBotChat,
    rightDrawerOpen: J
  }), [Q, be] = P.useState(
    c
  ), [Ie, Se] = P.useState(
    l
  ), [Oe, y] = P.useState(!1), [O, $] = P.useState(
    g
  ), [H, W] = P.useState(
    m
  ), [oe, se] = P.useState(null), [de, ie] = P.useState("info"), [fe, Z] = P.useState(null), [re, qe] = P.useState(
    u
  ), [De, ot] = P.useState(f), [Ge, xe] = P.useState(b), [Nt, ys] = P.useState(() => S ?? []), [Jn, bs] = P.useState(!1), [Xn, ft] = P.useState(!1), [ko, Yn] = P.useState(null), Ot = P.useRef(0), He = P.useRef(/* @__PURE__ */ new Set()), [Is, Qt] = P.useState(
    () => /* @__PURE__ */ new Set()
  ), Po = e?.onProviderNeedsMeCard;
  P.useEffect(() => {
    if (!Po) return;
    const s = Po((r) => {
      p.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [Po, p]);
  const To = e?.onVaultBalanceUpdated;
  P.useEffect(() => {
    if (!To) return;
    const s = To((r) => {
      ro((v) => {
        const I = v.find((T) => T.providerId === r.providerId);
        if (I?.lastBalance && Date.parse(I.lastBalance.checkedAtIso) > Date.parse(r.balance.checkedAtIso))
          return v;
        const C = r.record ?? (I ? { ...I, lastBalance: r.balance } : null);
        return C ? [...v.filter((T) => T.providerId !== r.providerId), C] : v;
      });
    });
    return () => {
      s?.();
    };
  }, [To]);
  const ei = P.useCallback(
    (s) => {
      p.upsertPendingNeedsMeCard(s);
    },
    [p]
  ), ti = P.useCallback(
    (s) => {
      p.removePendingNeedsMeCard(s);
    },
    [p]
  ), Jt = (s) => {
    Ot.current++, Yn(s);
  }, [oi, $e] = P.useState(null), [si, Ze] = P.useState("info"), [ni, Ro] = P.useState(!1), [ii, Mo] = P.useState(!1), [ai, Le] = P.useState(null), [Cs, xo] = P.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Ss, ks] = P.useState(), gt = P.useRef(), [ri, ci] = P.useState(
    null
  );
  P.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && ci(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [li, di] = P.useState(null), [_o, Ps] = P.useState({}), [ui, pi] = P.useState([]), [Ae, hi] = P.useState("local"), [Ao, Bo] = P.useState([]), [mi, Ts] = P.useState(!1), [Eo, Xt] = P.useState([]), [fi, Rs] = P.useState(!1), [Ke, wo] = P.useState(null), [st, vt] = P.useState(null), [Dt, yt] = P.useState(null), [gi, bt] = P.useState(!1), [vi, Yt] = P.useState([]), [yi, eo] = P.useState({}), [bi, Ms] = P.useState(!1), [to, Ii] = P.useState(!1), [Ci, No] = P.useState(!1), [Si, xs] = P.useState("soul"), [ki, _s] = P.useState(null), [Oo, oo] = P.useState(D), je = P.useRef(0), As = P.useRef(null), Be = P.useRef(/* @__PURE__ */ new Map()), so = P.useRef(() => {
  });
  P.useEffect(() => {
    const s = As.current;
    s !== null && (s.projectId !== E.project.id || s.epoch !== E.projectChatEpoch || s.store !== p) && (je.current += 1, oo(null)), As.current = {
      projectId: E.project.id,
      epoch: E.projectChatEpoch,
      store: p
    };
    const r = Be.current;
    return () => {
      r.clear(), Be.current = /* @__PURE__ */ new Map();
    };
  }, [E.project.id, E.projectChatEpoch, p]);
  const [Pi, Ti] = P.useState([]), [ue, no] = P.useState(
    () => B && B.length > 0 ? B : mt(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [Ri, Bs] = P.useState(
    void 0
  ), [Do, $o] = P.useState(
    i
  ), [It, io] = P.useState(
    n
  ), [Mi, xi] = P.useState(null), [_i, Es] = P.useState("otio"), [Ct, Ai] = P.useState(!1), [Fe, Ee] = P.useState(
    d
  ), [Bi, Ei] = P.useState(50), [nt, Ve] = P.useState(null), [$t, it] = P.useState(null), [Lo, ao] = P.useState(!1), [jo, ws] = P.useState(!1), [wi, ro] = P.useState([]), [Ns, Os] = P.useState(!1), [Ni, Fo] = P.useState({}), [Ds, $s] = P.useState(), St = P.useRef(!1);
  P.useEffect(() => {
    if (It) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && ws(r);
    }).catch(() => {
      s && ws(!1);
    }), () => {
      s = !1;
    };
  }, [e, It]);
  const Uo = P.useCallback(
    async (s) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(s), v = r.lastBalance ?? r.balance;
      ro((I) => {
        const C = I.find((R) => R.providerId === s), T = r.record ?? (C ? { ...C, lastBalance: v } : null);
        return T ? [...I.filter((R) => R.providerId !== s), T] : I;
      });
    },
    [e]
  ), [Oi, Ls] = P.useState(!1), [Di, X] = P.useState(null), [$i, ce] = P.useState(null), [we, at] = P.useState(
    x
  ), [js, Qe] = P.useState(!1), [ge, rt] = P.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Li, ji] = P.useState(null), [Fi, kt] = P.useState(null), [Ui, co] = P.useState(!1), [Gi, ct] = P.useState(
    null
  );
  P.useEffect(() => (L(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    L(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && rt((v) => v === r ? v : r);
  })), [p]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((C) => {
      p.mergeExternalProjectDocument(C);
    }), v = e.subscribeProjectFileChanges?.((C) => {
      C.filePath && rt(C.filePath), C.project ? (C.liveSession ? p.applyLiveProjectDocument(C.project) : p.mergeExternalProjectDocument(C.project), kt(`已同步外部更新：${C.filePath.split(/[/\\]/).pop()}`)) : C.error && p.setOrcaConnection({
        liveSyncPhase: C.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: C.error
      }, !1);
    }), I = e.onThemeChange((C) => {
      me(C);
    });
    return e.discoverStudioBots && !B ? (Qe(!0), e.discoverStudioBots({ activeProjectPath: ge }).then((C) => {
      if (!s) return;
      gt.current = C.groupBindingSignature;
      const T = Array.isArray(C?.discoveredBots) ? C.discoveredBots : [];
      at(C), no(T), Bs(C?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!C?.runtimeReachable,
        connectedBotNames: T.filter(pn).map((R) => R.botId)
      }, !1), p.syncDiscoveredStudioBots(T);
    }).catch(() => {
      s && at(rs);
    }).finally(() => {
      s && Qe(!1);
    })) : e.probeOrcaHost && !x && (Qe(!0), e.probeOrcaHost().then((C) => {
      s && (at(C), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: C.runtimeReachable
      }, !1));
    }).catch(() => {
      s && at(rs);
    }).finally(() => {
      s && Qe(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((C) => {
      s && (ji(C), C.boundProjectPath && rt(C.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), v?.(), I();
    };
  }, [e, p, x]), P.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && we?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && pi(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && we?.runtimeReachable ? (Ts(!0), e.listInstalledAgentEngines({ environmentId: Ae }).then((r) => {
      !s || !Array.isArray(r) || (Bo(r), r.length > 0 && wo(
        (v) => v && r.some((I) => I.agentId === v) ? v : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && Bo([]);
    }).finally(() => {
      s && Ts(!1);
    })) : we?.runtimeReachable || (Bo([]), Xt([])), () => {
      s = !1;
    };
  }, [e, we?.runtimeReachable, Ae]), P.useEffect(() => {
    if (!e?.listAgentEngineModels || !we?.runtimeReachable || !Ke) {
      Xt([]);
      return;
    }
    let s = !0;
    return Rs(!0), e.listAgentEngineModels({
      environmentId: Ae,
      agentId: Ke
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      Xt(r);
      const v = r.find((I) => I.modelId === st) ?? r.find((I) => I.isDefault) ?? r[0];
      v ? (vt(v.modelId), yt(
        (I) => I && v.efforts.includes(I) ? I : v.defaultEffort ?? v.efforts[0] ?? null
      )) : (vt(null), yt(null));
    }).catch(() => {
      s && Xt([]);
    }).finally(() => {
      s && Rs(!1);
    }), () => {
      s = !1;
    };
  }, [e, we?.runtimeReachable, Ae, Ke]), P.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const v = r.target;
      v && (v.tagName === "INPUT" || v.tagName === "TEXTAREA" || v.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), P.useEffect(() => {
    if (typeof window > "u" || k.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', v = (R) => {
      if (!R || typeof HTMLElement > "u" || !(R instanceof HTMLElement)) return !1;
      const U = R.tagName;
      return U === "INPUT" || U === "TEXTAREA" || U === "SELECT" || R.isContentEditable ? !0 : !!R.closest?.('[contenteditable="true"]');
    }, I = (R) => {
      if (!R || typeof Element > "u" || !(R instanceof Element)) return !1;
      if (R.closest?.(s))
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
      for (const U of R) {
        if (U.querySelector(r))
          return !0;
        try {
          if (U.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, T = (R) => {
      R.key === "Escape" && (R.defaultPrevented || Do || It || H || re || Q || Ie || Oe || O || v(R.target) || I(R.target) || typeof document < "u" && (v(document.activeElement) || I(document.activeElement)) || C() || (R.preventDefault(), k.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", T, !1), () => window.removeEventListener("keydown", T, !1);
  }, [
    k.expandedZone,
    k.restoreExpandedZone,
    Do,
    It,
    H,
    re,
    Q,
    Ie,
    Oe,
    O
  ]), P.useEffect(() => {
    if (!Lo) return;
    const s = E.project.settings.fps, r = tc(E.project, 15), v = setInterval(() => {
      const I = p.getSnapshot().project.playhead.value, C = I + 2 >= r ? 0 : I + 2;
      p.scrubPlayhead(ne(C, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(v);
  }, [Lo, E.project.settings.fps, p]);
  const { project: A } = E, Pt = A.costLedger?.length ?? 0, lo = P.useRef({
    projectId: A.id,
    count: Pt
  });
  P.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let s = !0;
    return e.listVaultSecrets().then((r) => {
      s && ro(
        (v) => r.records.map((I) => {
          const C = v.find((T) => T.providerId === I.providerId);
          return C?.lastBalance && C.maskedPreview === I.maskedPreview && (!I.lastBalance || Date.parse(C.lastBalance.checkedAtIso) > Date.parse(I.lastBalance.checkedAtIso)) ? { ...I, lastBalance: C.lastBalance } : I;
        })
      );
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [e, It]), P.useEffect(() => {
    const s = lo.current;
    if (s.projectId !== A.id) {
      lo.current = { projectId: A.id, count: Pt };
      return;
    }
    if (Pt <= s.count) {
      lo.current = { projectId: A.id, count: Pt };
      return;
    }
    const r = (A.costLedger ?? []).slice(s.count);
    lo.current = { projectId: A.id, count: Pt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (v) => v.providerId === "fal" && (v.actualCostUsd ?? 0) > 0
    ) && Uo("fal").catch(() => {
    });
  }, [
    A.id,
    A.costLedger,
    Pt,
    e,
    Uo
  ]);
  const Je = zt(A), Go = Je?.id === Ds?.clipId ? Je?.takes.find((s) => s.id === Ds?.takeId) : void 0, Hi = Je && Go ? { ...Je, mediaRef: Go.mediaRef } : Je, Fs = A.nodeGraphs.find((s) => s.id === Je?.nodeGraphId) ?? A.nodeGraphs[0] ?? null, Lt = A.pendingBotPatches ?? [], Us = async (s) => {
    if (!(Ns || !e?.importMediaFiles)) {
      Os(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== A.id) return;
        if (p.importMediaFiles(r)) {
          Fo((I) => ({ ...I, ...Object.fromEntries(r.map((C) => [C.filePath, C.playbackUrl])) }));
          const v = zt(p.getSnapshot().project);
          v && p.scrubPlayhead(v.timelineStart), X(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        ce(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        Os(!1);
      }
    }
  }, Gs = (s, r) => {
    const v = s.takeCandidates ?? [];
    p.addFalTakeCandidates(v, r), Fo((I) => ({
      ...I,
      ...Object.fromEntries(v.flatMap((C) => {
        const T = s.playbackUrls?.[C.id];
        return T ? [[C.mediaRef.uri, T]] : [];
      }))
    }));
  }, Zi = async (s) => {
    if (!jo || !e?.falRunQueue || St.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    St.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), Gs(r, s.durationSec ?? 5)), r;
    } finally {
      St.current = !1;
    }
  }, Ki = async () => {
    if (St.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((R) => R.enabledByUser && !R.cacheHit && R.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !jo || !r) {
      const R = await p.executeActivePlanDemo();
      R && X(`离线演示 · ${R.messageZh}`);
      return;
    }
    const v = A.modelPoolConfig ?? ls, I = sr(v.customFalEndpoints).filter((R) => R.modality === "video" && v.enabledModelIds.includes(R.modelId));
    St.current = !0;
    const C = [];
    let T = "";
    try {
      X("正在生成真实候选镜头…");
      const R = await p.executeActivePlanWithFal(async (U, _) => {
        const K = I.find((q) => q.modelId === U.providerId) ?? I.find((q) => q.category === "text-to-video");
        if (!K)
          return T = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: T } };
        const te = Math.min(45, Math.max(2, _?.clipDurationSec ?? 5)), V = _?.params, ee = await e.falRunQueue({
          projectId: A.id,
          clipId: U.targetClipIds[0] ?? "new-shot",
          prompt: _?.prompt || U.labelZh,
          endpointIds: [K.modelId],
          durationSec: te,
          resolution: "480p",
          confirmedMaxCostUsd: U.estimatedCostUsd,
          startImageUrl: typeof V?.startImageUrl == "string" ? V.startImageUrl : void 0,
          videoUrl: typeof V?.videoUrl == "string" ? V.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return ee.ok ? C.push({ result: ee, durationSec: te }) : T = ee.messageZh, {
          ledger: ee.ledgerEntry,
          result: {
            ok: ee.ok,
            actualCostUsd: ee.settledCostUsd,
            outputUri: ee.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: ee.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== A.id) return;
      for (const U of C) Gs(U.result, U.durationSec);
      X(T || R?.messageZh || "生成任务未完成。");
    } catch (R) {
      ce(R instanceof Error ? R.message : "无法执行生成计划。");
    } finally {
      St.current = !1;
    }
  }, lt = A.pendingNeedsMeCards ?? [], Hs = A.conflictSessions ?? [], Zs = A.conflictAuditLog ?? [], jt = P.useMemo(
    () => oc(
      A.botPresence,
      E.ephemeralBotPresence
    ),
    [A.botPresence, E.ephemeralBotPresence]
  ), Vi = A.botActions ?? [];
  P.useEffect(() => (p.setCursorsPaused(Ct), () => {
    p.setCursorsPaused(!0);
  }), [p, Ct]);
  const [zi, Ks] = P.useState(
    () => G ?? Date.now()
  ), Ho = G ?? zi;
  P.useEffect(() => {
    if (G !== void 0 || Ct || jt.length === 0) return;
    Ks(Date.now());
    const s = setInterval(() => {
      Ks(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [G, Ct, jt]);
  const Wi = jt.filter(
    (s) => sc(s, Ho)
  ).length, Zo = $t?.patch ?? (nt ? Lt.find((s) => s.patchId === nt) : Lt.find((s) => !!s.gradeParams)) ?? null;
  P.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of lt)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, lt]);
  const Ko = P.useMemo(() => {
    const s = A.collaborationRoom ?? tt(
      ue,
      M ?? [],
      A.defaultResponderBotId
    );
    return s.messages.length === 0 && M && M.length > 0 ? { ...s, messages: [...M] } : s;
  }, [
    A.collaborationRoom,
    A.defaultResponderBotId,
    ue,
    M
  ]), Te = Ko.defaultResponderBotId ?? A.defaultResponderBotId ?? ue.find((s) => s.isDefaultLead)?.botId ?? ue[0]?.botId ?? null, qi = ue.find((s) => s.botId === Te) ?? null, ye = P.useMemo(
    () => ue.filter(pn),
    [ue]
  ), ze = Te ?? ye[0]?.botId ?? null, Tt = ze ? yi[ze] ?? null : null;
  P.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = A.id;
    return ks(void 0), An(async (v) => {
      const I = p.getSnapshot().projectLoadEpoch, C = gt.current, T = Ot.current, R = await s({ projectId: r }), U = () => v() && p.isCurrentProject(r, I) && T === Ot.current;
      if (U() && !R.stale && !R.error && C === gt.current) {
        gt.current = R.bindingSignature, ks(R.groupTitle);
        const _ = Be.current, K = /* @__PURE__ */ new Map();
        for (const [V, ee] of _)
          p.getCollaborationRoom().messages.some((q) => q.messageId === V && q.turnTrace?.state === "working") && K.set(V, ee);
        if (await p.mergeOrcaGroupHistory(R.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => U() && R.bindingSignature === gt.current
        }), !U()) return;
        const te = p.getCollaborationRoom().messages;
        for (const [V, ee] of K)
          if (!te.some((q) => q.messageId === V && q.turnTrace?.state === "working")) {
            const q = p.findConvergedCollaborationMessage(V, ee.target.turnTag) ?? te.find((ve) => ve.messageId === V);
            if (await Bn(p, q, e), !U()) return;
            _.delete(V);
          }
      }
    }, 3e3);
  }, [e, p, A.id, E.projectChatEpoch, ko]);
  const Vs = ye.length > 0;
  P.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Vs))
      return An(async (r) => {
        const v = p.getSnapshot().projectLoadEpoch, I = Ot.current, C = await s({ projectId: A.id });
        r() && !C.stale && I === Ot.current && p.isCurrentProject(A.id, v) && p.setTeamLiveStatus(C.members);
      }, 2e3);
  }, [e, p, A.id, E.projectChatEpoch, Vs, ko]), P.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = Be.current;
    let v = !1, I = !1, C, T = 1 / 0;
    const R = () => !v && p.isCurrentChatSession(A.id, E.projectChatEpoch), U = async (te, V, ee = !1, q) => {
      if (!R() || q !== void 0 && je.current !== q)
        return;
      const { turnTag: ve, botName: pe } = te.target, Y = V.status === "working";
      if (V.interimText?.trim() && (te.interimText = V.interimText), V.status === "failed") {
        if (!ee && !$c.test(V.error ?? "") && ++te.failures < 3) return;
        te.blocked = !0;
      } else
        te.failures = 0, Y && (te.expiresAt = Math.min(te.maxWallClockAt, Date.now() + yo));
      const _e = V.activitySteps?.length ? V.activitySteps : void 0, Ce = _e?.map((Re) => Re.kind === "tool" && Re.state === "running").lastIndexOf(!0) ?? -1, Ht = V.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ce >= 0 ? `正在运行：${_e?.[Ce]?.label}（第 ${Ce + 1} 步）` : `正在思考下一步…${_e?.length ? `（已记录 ${_e.length} 步）` : ""}`, Xe = `msg_orca_${ve}`, uo = {
        recordHistory: !1,
        content: Y ? te.interimText : V.status === "done" ? V.replyText || `「${pe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [te.interimText, `无法获取「${pe}」的回复：${V.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ..._e ? { activitySteps: _e } : {},
          thinkingSummary: Y ? Ht : void 0,
          agentStatusDetail: V.agentStatusDetail ?? (Y ? "thinking" : V.status),
          completedAtMs: Y ? void 0 : Date.now()
        },
        toolCalls: V.toolCalls.length ? V.toolCalls.map(({ name: Re, state: dt }, ut) => ({
          callId: `${ve}_${ut}`,
          toolName: Re,
          argsPreview: "",
          outputSummary: dt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(dt) ? "failed" : /done|success|complete|finish/i.test(dt) ? "succeeded" : Y ? "running" : "interrupted"
        })) : void 0
      };
      if (V.status === "done") {
        const Re = p.getCollaborationRoom().messages.find((ca) => ca.messageId === Xe), dt = Re ? void 0 : p.findConvergedCollaborationMessage(Xe, ve), ut = Re ?? dt, ra = dt && !V.replyText?.trim() ? dt.content : uo.content ?? ut?.content, cn = ut?.turnTrace ?? { turnId: ve, state: "done", toolCalls: [] };
        (!ut || !!Re && !Re?.turnTrace || await p.receiveChatActionReply({
          ...ut,
          messageId: Xe,
          content: ra ?? ut.content,
          turnTrace: {
            ...cn,
            ...uo.trace,
            turnId: ve,
            state: "done",
            toolCalls: uo.toolCalls ?? cn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && R() && (q === void 0 || je.current === q) && r.delete(Xe);
      } else if (p.getCollaborationRoom().messages.some((Re) => Re.messageId === Xe))
        p.updateCollaborationMessageTurnState(Xe, Y ? "working" : "blocked", uo);
      else {
        const Re = p.findConvergedCollaborationMessage(Xe, ve);
        Re && Re.turnTrace?.state !== "working" && r.delete(Xe);
      }
    }, _ = (te) => {
      if (!R() || I || ![...r.values()].some((ee) => !ee.blocked)) return;
      const V = Date.now() + te;
      V >= T || (clearTimeout(C), T = V, C = setTimeout(() => {
        T = 1 / 0, K();
      }, te));
    }, K = async () => {
      if (!(I || !R())) {
        I = !0;
        try {
          const te = [...r.values()].filter((ee) => ee.blocked ? !1 : Date.now() < ee.expiresAt ? !0 : (U(ee, { ...ee.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), V = (ee) => r.has(`msg_orca_${ee.turnTag}`);
          for (let ee = 0; ee < te.length && R(); ee += 5) {
            const q = te.slice(ee, ee + 5).filter(({ target: Y }) => V(Y));
            if (!q.length) continue;
            const ve = je.current, pe = await s.call(e, { targets: q.map(({ target: Y }) => Y) }).catch((Y) => ({
              ok: !1,
              error: Y instanceof Error ? Y.message : String(Y)
            }));
            if (!R() || je.current !== ve) return;
            for (const Y of q) {
              if (!V(Y.target) || je.current !== ve) continue;
              const _e = pe.ok ? pe.replies.find((Ce) => Ce.requestId === Y.target.requestId && Ce.botId === Y.target.botId) : void 0;
              await U(
                Y,
                _e ?? {
                  ...Y.target,
                  status: "failed",
                  toolCalls: [],
                  error: pe.ok ? "Orca 未返回对应回执。" : pe.error
                },
                !pe.ok && "stale" in pe && pe.stale,
                ve
              );
            }
            if (pe.ok && R() && je.current === ve && (pe.relayStatus && oo(pe.relayStatus), pe.relayedTargets?.length)) {
              const Y = Date.now(), _e = [];
              for (const Ce of pe.relayedTargets) {
                const Ht = `msg_orca_${Ce.turnTag}`;
                r.has(Ht) || (r.set(Ht, {
                  target: Ce,
                  expiresAt: Y + yo,
                  maxWallClockAt: Y + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), _e.push({
                  messageId: Ht,
                  senderType: "bot",
                  senderId: Ce.botId,
                  senderName: Ce.botName,
                  content: `已接力发送给「${Ce.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Ce.botId],
                  sourceCarrier: o,
                  turnTrace: {
                    turnId: Ce.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Ce.chatId,
                    startedAtMs: Y,
                    ...Ce.environment ? { orcaChatEnvironment: Ce.environment } : {}
                  },
                  createdAtIso: new Date(Y).toISOString()
                }));
              }
              _e.length > 0 && (p.appendCollaborationMessages(_e, ue, !1), _(500));
            }
          }
        } finally {
          I = !1, _(1e3);
        }
      }
    };
    return so.current = _, _(500), () => {
      v = !0, clearTimeout(C), so.current = () => {
      };
    };
  }, [e, A.id, E.projectChatEpoch, p]);
  const Qi = P.useMemo(
    () => Ja({
      roomMode: ye.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!we?.runtimeReachable,
      linkedBotCount: ye.length
    }),
    [ye.length, we?.runtimeReachable]
  );
  P.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: ge,
      activeProjectRevision: A.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Te,
      linkedStudioBots: ye.map((s) => s.botId),
      permissionMode: A.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: lt.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    ge,
    A.revision,
    o,
    Te,
    ye,
    A.permissionMode,
    lt
  ]);
  const Rt = () => {
    if (e?.discoverStudioBots) {
      Qe(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: ge
      }).then((s) => {
        gt.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        at(s), no(r), Bs(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), se(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Qe(!1);
      });
      return;
    }
    Wo();
  }, Ji = (s, r, v) => {
    const C = ue.find((T) => T.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: C,
        projectPath: ge,
        action: r,
        attachVideoStudioMcp: v
      }).then((T) => {
        Z(null), ie(T.ok ? "success" : "error"), se(T.messageZh), T.ok && Rt();
      });
      return;
    }
    no(
      (T) => T.map((R) => {
        if (R.botId !== s) return R;
        const U = r === "bind", _ = U && (R.signals.hasVideoStudioMcp || !!v);
        return {
          ...R,
          linkState: U ? _ ? "linked_ready" : "needs_mcp_setup" : R.signals.hasVideoStudioMcp || R.signals.installedOvsSkills.length > 0 || R.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...R.signals,
            hasVideoStudioMcp: _,
            explicitProjectBinding: U
          }
        };
      })
    ), Z(null), ie("success"), se(
      r === "bind" ? `已将「${C}」加入当前工程协作绑定。` : `已将「${C}」移出当前工程协作绑定。`
    );
  }, zs = () => {
    const s = ue.filter(
      (T) => T.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((T) => T.linkState !== "unrelated_hidden"), v = s.filter((T) => T.linkState === "unrelated_hidden"), I = (T) => ({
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
      sourceMode: Ge,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), v.length > 0 && C.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Ge,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: v.map(I)
    }), C;
  }, Ws = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      bs(!0), Le(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Ge),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        xe(s), ys(
          r.length > 0 ? r : zs()
        );
      }).catch((s) => {
        Le(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        bs(!1);
      });
      return;
    }
    S || ys(zs());
  }, Vo = (s) => {
    ot(s), Le(null), $e(null), qe(!0), Ws();
  }, Xi = (s) => {
    if (Le(null), e?.importOrcaGroupToProject) {
      ft(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: ge
      }).then((_) => {
        Jt(_), xo(_.groupName), Ze("success"), $e(
          _.messageZh ?? `已成功接入并绑定团队「${_.groupName}」。`
        ), _.defaultResponderBotId && p.setDefaultResponderBotId(_.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: _.linkedBotIds
        }), Rt();
      }).catch((_) => {
        Le(
          _ instanceof Error ? _.message : "接入团队失败"
        );
      }).finally(() => {
        ft(!1);
      });
      return;
    }
    const r = Nt.find((_) => _.groupId === s.groupId), v = [
      ...r?.members ?? [],
      ...ue.filter((_) => _.origin === "orca_real_bot").map((_) => ({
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
    ], I = new Map(v.map((_) => [_.botId, _])), C = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((_) => I.get(_)).filter((_) => !!_) : r?.members ?? [];
    if (C.length === 0) {
      Le("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const T = C.find((_) => _.botId === s.defaultResponderBotId) ?? C[0], R = s.groupName ?? r?.name ?? "Orca 协作群", U = C.map((_) => _.displayName);
    xo(R), T && p.setDefaultResponderBotId(T.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: C.map((_) => _.botId)
    }), Jt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Ge,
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
      ...Ge === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: hn(
          R,
          U,
          ge
        )
      } : {},
      messageZh: `已接入团队「${R}」（共 ${C.length} 位成员：${U.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    }), Ze("success"), $e(
      `已接入团队「${R}」（共 ${C.length} 位成员：${U.join("、")}），默认负责人已设为「${T?.displayName ?? "默认负责人"}」。`
    );
  }, qs = async (s) => {
    Jt(s), xe(s.modeUsed), xo(s.groupName);
    const r = s.linkedBotIds.length, v = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || v) {
      Ro(!1), Ze("success"), $e(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Rt();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await Mt(I) : !1) ? (Ro(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Ze("info"), $e(
      s.targetHintZh ?? s.messageZh ?? mo
    )) : (Ze("warning"), $e(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Ze("info"), $e(
      s.targetHintZh ?? s.messageZh ?? mo
    ))) : (Ro(!0), Ze("warning"), $e(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Rt();
  }, Yi = (s) => {
    if (Le(null), e?.provisionTeamFromTemplate) {
      ft(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: ge
      }).then((K) => qs(K)).catch((K) => {
        Le(
          K instanceof Error ? K.message : "生成建队指令失败"
        );
      }).finally(() => {
        ft(!1);
      });
      return;
    }
    const r = er(s.templateId);
    if (!r) return;
    const v = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((K) => s.selectedRoleKeys.includes(K.roleKey)) : r.members, I = s.groupName?.trim() || r.defaultGroupName, C = v.map((K, te) => {
      const V = s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName;
      return {
        roleKey: K.roleKey,
        requestedName: V,
        displayName: V,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : te === 0,
        hasVideoStudioMcp: !1
      };
    }), T = v.map((K, te) => ({
      name: s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName,
      purpose: K.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : te === 0
    })), R = tr({
      groupName: I,
      members: T,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), U = T.map(
      (K) => or({
        name: K.name,
        purpose: K.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), _ = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: R,
      targetHintZh: mo,
      offerCommands: U,
      modeUsed: Ge,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: C,
      ...Ge === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: hn(
          I,
          C.map((K) => K.displayName),
          ge
        )
      } : {},
      messageZh: mo
    };
    qs(_);
  }, ea = (s) => {
    if (Le(null), e?.refreshTemplateProvisioningStatus) {
      ft(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: ge
      }).then((r) => {
        Jt(r), xe(r.modeUsed);
        const v = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        Ze(v > 0 ? "success" : "info"), $e(
          r.messageZh ?? `已刷新：当前已就绪 ${v} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Rt();
      }).catch((r) => {
        Le(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        ft(!1);
      });
      return;
    }
    Ze("info"), $e(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, ta = (s, r) => {
    const v = async (I) => {
      if (!I.ok) {
        Z(I.botPromptText || null), ie("error"), se(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Mo(!1), Z(null), ie("success"), se(I.messageZh);
        return;
      }
      if (Z(I.botPromptText), !await Mt(I.botPromptText)) {
        Mo(!0), ie("warning"), se(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Mo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        ie("warning"), se(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      ie("info"), se(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((I) => v(I)).catch((I) => {
        Z(null), ie("error"), se(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = Xa({ name: s, purpose: r }), C = Ya(s);
      v({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: C,
        messageZh: C
      });
    } catch (I) {
      Z(null), ie("error"), se(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Qs = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: ye.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: ye.map((v) => v.botId)
    }), no(
      (v) => v.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
    );
    const r = ue.find((v) => v.botId === s);
    X(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, zo = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: ge ?? A.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const v = await e.openOrcaApp();
        r = v.ok ? "已打开 Orca 桌面端。" : v.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (v) {
      r = `无法打开 Orca：${v instanceof Error ? v.message : String(v)}`;
    }
    return di(r), r;
  }, Js = (s, r) => {
    if (!to || ds(s) || r && r.length > 0) return !1;
    const v = [
      ...ue,
      ...mt(Te)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((C) => !!C).map((C) => C.trim().replace(/^@/, "").toLowerCase())
    );
    return nr(s, v).length === 0;
  }, Xs = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Ft = async (s, r) => {
    if (Js(r.content, r.explicitMentions)) {
      ce(Xs);
      return;
    }
    const v = Be.current, I = () => Be.current === v && p.isCurrentChatSession(A.id, E.projectChatEpoch);
    if (!I()) return;
    Ps(({ [s]: T, ...R }) => R);
    let C;
    try {
      const T = Date.now(), R = A.tracks.flatMap((K) => K.clips), U = r.rotateOnModelChange ?? gi, _ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...Ae && !r.environmentId ? { environmentId: Ae } : {},
        ...Tt && !U && !r.preferredSessionId && ze ? {
          preferredSessionId: Tt,
          preferredSessionBotId: ze
        } : {},
        ...Ke && !r.agentId ? { agentId: Ke } : {},
        ...st && !r.modelId ? { modelId: st } : {},
        ...Dt && !r.effort ? { effort: Dt } : {},
        ...U ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: A.name.slice(0, 256),
          width: A.settings.width,
          height: A.settings.height,
          fps: A.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((K, te) => Math.max(
            K,
            wt(te.timelineStart) + wt(te.sourceRange.duration)
          ), 0),
          defaultResponderBotId: to ? void 0 : Te ?? void 0,
          liveProject: A
        }
      });
      if (!I()) return;
      if (U && _?.ok && bt(!1), _?.dispatchedTargets?.length) {
        const K = Date.now();
        eo((q) => {
          const ve = { ...q };
          for (const pe of _.dispatchedTargets)
            pe.botId && pe.chatId && (ve[pe.botId] = pe.chatId);
          return ve;
        }), p.appendCollaborationMessages(_.dispatchedTargets.map((q) => ({
          messageId: `msg_orca_${q.turnTag}`,
          senderType: "bot",
          senderId: q.botId,
          senderName: q.botName,
          content: `已发送给「${q.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [q.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: q.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: q.chatId,
            startedAtMs: T,
            orcaChatEnvironment: q.environment
          },
          createdAtIso: new Date(T).toISOString()
        })), ue, !1);
        const te = p.getCollaborationRoom().messages, V = [];
        let ee = !1;
        for (const q of _.dispatchedTargets) {
          const ve = `msg_orca_${q.turnTag}`;
          if (te.some(
            (Y) => Y.messageId === ve && Y.turnTrace?.state === "working"
          ))
            v.set(ve, {
              target: q,
              expiresAt: K + yo,
              maxWallClockAt: K + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), ee = !0;
          else {
            const Y = p.findConvergedCollaborationMessage(ve, q.turnTag);
            Y && V.push(Y);
          }
        }
        ee && so.current(500);
        for (const q of V)
          if (await Bn(p, q, e), !I()) return;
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
    if (C && I()) {
      const T = C;
      Ps((R) => ({ ...R, [s]: T }));
    }
  }, oa = async () => {
    je.current += 1;
    const s = je.current;
    for (const [r] of Be.current)
      p.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (Be.current.clear(), oo(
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
        projectId: A.id,
        ...Oo?.activeChainId ? { rootUserMessageId: Oo.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && je.current === s && p.isCurrentChatSession(A.id, E.projectChatEpoch) && oo(r.relayStatus);
    }
    X("已停止团队协作，后续接力已取消。");
  }, Ys = P.useRef(/* @__PURE__ */ new Set()), en = A.name && A.name.trim() && A.name.trim() !== "未命名工程" ? A.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Ut = async (s) => {
    ce(null);
    const r = ds(s.content);
    if (r === "/handoff-orca") {
      await zo();
      return;
    }
    if (Js(s.content)) {
      ce(Xs);
      return;
    }
    const v = `${A.id}:${E.projectChatEpoch}`, I = A.tracks.every((U) => U.clips.length === 0), C = Ko.messages.length > 0;
    let T = s.content;
    if (!bo(r) && I && !C && !Ys.current.has(v) && (Ys.current.add(v), e?.manageAestheticSim))
      try {
        const U = await e.manageAestheticSim({
          action: "query",
          scopeTag: en,
          limit: 5
        });
        if (!p.isCurrentChatSession(A.id, E.projectChatEpoch))
          return;
        if (U.ok && U.rules.length > 0) {
          const _ = br(U.rules);
          _ && !T.includes("[OVS-Aesthetic-SIM]") && (T = `${_}

${T}`);
        }
      } catch {
      }
    if (!bo(r) && ye.length > 0) {
      const U = `msg_u_${crypto.randomUUID()}`;
      p.appendCollaborationMessages([{
        messageId: U,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ue, !1), await Ft(U, { ...s, content: T });
      return;
    }
    const R = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      mt(Te)
    );
    if (!R.ok) {
      ce(R.messageZh);
      return;
    }
    bo(r) && X(R.summaryZh), R.linkedPatchId && Ve(R.linkedPatchId);
  }, Wo = () => {
    if (!e?.probeOrcaHost) {
      at(rs);
      return;
    }
    Qe(!0), e.probeOrcaHost().then((s) => {
      at(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      Qe(!1);
    });
  }, tn = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Wo();
    });
  }, qo = async () => {
    const s = ge ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (rt(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), kt(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((v) => {
        p.setGitHubBinding(v);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, sa = async () => {
    co(!0), ct(null);
    try {
      const s = await qo();
      if (!s)
        return ct(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return ct(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return ct(So(s)), null;
    } finally {
      co(!1);
    }
  }, on = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), rt(s.filePath), kt(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, sn = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, ge, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== ge && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), rt(r.filePath), kt(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, na = (s) => {
    Ls(!0), ce(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const v = (/* @__PURE__ */ new Date()).toISOString(), I = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Ne["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: v
      };
      p.appendCollaborationMessages([I], ue), X(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && Ve(r.patchIds[0]);
    }).finally(() => {
      Ls(!1);
    });
  }, ia = (s, r) => {
    co(!0), ct(null), Dc({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: ge,
      bindProject: qo
    }).then((v) => {
      ct(v.statusMessage);
    }).catch((v) => {
      ct(So(v));
    }).finally(() => {
      co(!1);
    });
  }, nn = (s) => {
    ce(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      ce(r.error ?? "采纳提案失败");
      return;
    }
    nt === s && Ve(null), X("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Gt = async (s, r, v) => {
    if (!He.current.has(s.decisionId)) {
      if (ce(null), s.providerBudgetRequest) {
        const I = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const C = e?.rejectUniversalProviderBudget;
          He.current.add(s.decisionId), Qt(new Set(He.current));
          try {
            C && await Promise.resolve(C({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            He.current.delete(s.decisionId), Qt(new Set(He.current)), p.removePendingNeedsMeCard(s.decisionId), X(
              F === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const C = r.payload?.maxBudgetCeilingUsd, T = typeof C == "number" && Number.isFinite(C) && C > 0 ? C : I.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ce(
              F === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          He.current.add(s.decisionId), Qt(new Set(He.current));
          try {
            const R = await e.approveUniversalProviderBudget({
              projectId: I.projectId,
              providerId: I.providerId,
              modelId: I.modelId,
              inputSha256: I.inputSha256,
              maxBudgetCeilingUsd: T,
              decisionId: s.decisionId
            });
            if (!R.ok) {
              ce(R.messageZh);
              return;
            }
            p.removePendingNeedsMeCard(s.decisionId), X(
              F === "zh-CN" ? `已授权 ${I.modelId} 单次上限 $${R.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${I.modelId} up to $${R.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const U = ye.find((K) => K.botId === Te) ?? ye[0], _ = to && U ? `@${U.displayName} ` : "";
            Ut({
              content: `${_}已批准 ${I.modelId} 单次预算上限 $${R.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${R.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (R) {
            ce(
              R instanceof Error ? R.message : F === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            He.current.delete(s.decisionId), Qt(new Set(He.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
        const I = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, C = p.resolveConflict({
          conflictId: s.conflictId,
          executionMode: "manual_apply",
          expectedRevision: p.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: I
        });
        C.ok ? (it(null), X(
          `已采纳冲突方案（${C.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ce(C.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (I) {
          if (r.actionType === "cancel")
            p.rejectTimelineEditProposal(I), X("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const T = p.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            T.ok ? X("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(T.messageZh);
          } else {
            const T = p.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            T.ok ? X("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(T.messageZh);
          }
          return;
        }
        const C = p.getSnapshot().activeExecutionPlan;
        if (C && (!s.planId || C.planId === s.planId)) {
          const T = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, R = p.approveExecutionPlan({
            plan: C,
            action: r.actionType,
            ...v ? { stepOverrides: v } : {},
            ...T !== void 0 ? { raisedRunCostCapUsd: T } : {}
          });
          if (!R.ok) {
            ce(R.messageZh);
            return;
          }
          if (R.cancelled) {
            X(R.messageZh);
            return;
          }
          Ki();
          return;
        }
        if (r.payload?.redoBots) {
          p.dismissNeedsMeCard(s.decisionId), X("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        p.dismissNeedsMeCard(s.decisionId), X("已按你的选择处理待决策项。");
      }
    }
  }, an = (s, r) => {
    const v = r.trim();
    if (!v) return;
    if (v.includes("本地") || v.includes("免费") || v.includes("0")) {
      const C = s.options.find((T) => T.actionType === "downgrade_local");
      if (C) {
        Gt(s, C);
        return;
      }
    }
    if (v.includes("取消") || v.includes("停止") || v.includes("保留")) {
      const C = s.options.find((T) => T.actionType === "cancel");
      if (C) {
        Gt(s, C);
        return;
      }
    }
    const I = s.options.find((C) => C.recommended) ?? s.options[0];
    I && (Gt(s, I), X(`已收到自由回复「${v}」，按推荐路径继续执行。`));
  }, rn = (s) => {
    const r = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      ce(r.messageZh);
      return;
    }
    ce(null), X(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, aa = async (s, r) => {
    let v = r?.overlayAssets;
    if (s === "local-render" && !v && e?.captureOverlayAssets) {
      const C = p.getSnapshot().project, T = p.exportProvider.createDefaultLocalRenderSpec(C, r?.localRender);
      v = await e.captureOverlayAssets(C, T, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: v });
    const I = p.getSnapshot().lastExportPreview;
    if (e && I) {
      const C = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...C ? { bytes: C.encode(I.content) } : {}
      });
    }
  }, Mt = async (s) => {
    if (e?.copyToClipboard)
      try {
        if (await e.copyToClipboard(s) === !0) return !0;
      } catch {
      }
    try {
      if (typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function")
        return await navigator.clipboard.writeText(s), !0;
    } catch {
    }
    if (typeof document < "u" && document.body && typeof document.createElement == "function" && typeof document.execCommand == "function") {
      const r = document.createElement("textarea");
      r.value = s, r.setAttribute("readonly", ""), r.style.position = "fixed", r.style.top = "-9999px", r.style.left = "-9999px", r.style.opacity = "0", document.body.appendChild(r);
      try {
        if (r.focus(), r.select(), r.setSelectionRange(0, s.length), document.execCommand("copy") === !0) return !0;
      } catch {
      } finally {
        r.parentNode && r.parentNode.removeChild(r);
      }
    }
    return !1;
  };
  return /* @__PURE__ */ he.jsxs(
    "div",
    {
      ref: z,
      className: `workbench-root aio-workbench-root ${j.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: k.layoutStyle,
      "data-theme": le,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(j.embedBotChat),
      "data-resizing": String(k.isResizing),
      "data-expanded-zone": k.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ he.jsx(
          nc,
          {
            projectName: A.name,
            locale: F,
            carrierMode: o,
            linkedGroupLabel: Cs ?? (ye.length > 0 ? `Orca 协作群 · ${ye.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: qi?.displayName ?? null,
            splitCompareOpen: Fe,
            pluginProposalsOpen: O,
            orcaConnection: A.orcaConnection,
            orcaHostProbe: we,
            activeBotCount: Wi,
            pendingProposalCount: Lt.length,
            pendingNeedsMeCount: lt.length,
            githubBinding: A.githubBinding,
            orcaPopoverOpen: Q,
            githubPopoverOpen: Ie,
            systemPopoverOpen: Oe,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              y(!1), $(!1), be((s) => !s);
            },
            onToggleGitHubPopover: () => {
              y(!1), $(!1), Se((s) => !s);
            },
            onToggleSplitCompare: () => Ee((s) => !s),
            onTogglePluginProposals: () => {
              y(!1), $((s) => !s);
            },
            onOpenExportModal: () => {
              Es("otio"), $o(!0);
            },
            onToggleLocale: () => ae((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              be(!1), Se(!1), $(!1), y((s) => !s);
            }
          }
        ),
        !j.embedBotChat && /* @__PURE__ */ he.jsx(
          lr,
          {
            open: O,
            locale: F,
            pendingPatches: Lt,
            pendingNeedsMeCards: lt,
            activeExecutionPlan: E.activeExecutionPlan,
            conflictSessions: Hs,
            autoApprovePolicy: A.autoApprovePolicy,
            conflictAuditLog: Zs,
            rolledBackAuditIds: A.rolledBackAuditIds ?? [],
            activeComparePatchId: Fe ? Zo?.patchId ?? null : null,
            activeCompareCandidateId: Fe ? $t?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Is,
            onClose: () => $(!1),
            onAcceptPatch: nn,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), nt === s && Ve(null);
            },
            onToggleComparePatch: (s) => {
              it(null), Fe && nt === s ? Ee(!1) : (Ve(s), Ee(!0));
            },
            onSelectNeedsMeOption: Gt,
            onFreeformNeedsMeReply: an,
            onToggleSplitCompareCandidate: (s, r) => {
              Fe && $t?.candidateId === s ? (Ee(!1), it(null)) : (Ve(null), it({ candidateId: s, patch: r }), Ee(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: rn
          }
        ),
        /* @__PURE__ */ he.jsx(
          dr,
          {
            open: Q,
            locale: F,
            projectName: A.name,
            orcaHostProbe: we,
            orcaConnection: A.orcaConnection,
            orcaGroupTitle: Ss,
            discoveredBots: ue,
            boundProjectPath: ge,
            probing: js,
            onClose: () => be(!1),
            onRecheckHost: Wo,
            onOpenOrcaApp: zo,
            onImportTeam: () => {
              be(!1), Vo("import-group");
            },
            onBindAndWatchProject: qo,
            onCopyText: Mt
          }
        ),
        /* @__PURE__ */ he.jsx(
          ur,
          {
            open: Ie,
            locale: F,
            githubBinding: A.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(ge) ? null : ge,
            busy: Ui,
            statusMessage: Gi,
            onClose: () => Se(!1),
            onBindProject: e?.bindAndWatchProjectFile ? sa : void 0,
            onRunAction: ia
          }
        ),
        /* @__PURE__ */ he.jsx(
          pr,
          {
            open: Oe,
            locale: F,
            revision: A.revision,
            invariantsValid: E.invariants.valid,
            boundProjectPath: ge,
            diagnostics: Li,
            statusNote: Fi,
            onClose: () => y(!1),
            onOpenProjectFile: e?.openProjectFile ? on : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                ao(!1), $s(void 0), Fo({}), Ee(!1), X(null), ce(null), rt(s.orcaConnection?.boundProjectPath ?? null), kt("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                kt(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => sn() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => sn(!0) : void 0,
            onOpenModelSettings: () => io(!0)
          }
        ),
        /* @__PURE__ */ he.jsxs(
          "div",
          {
            className: `aio-main-stage ${j.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              j.embedBotChat && /* @__PURE__ */ he.jsx(
                ic,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, r, v) => {
                    p.confirmChatMedia(
                      s,
                      r,
                      v,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  onConfirmAllChatMedia: (s, r) => {
                    p.confirmAllChatMedia(
                      s,
                      r,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia,
                      e?.importActionLocalMedia
                    );
                  },
                  teamLiveStatus: E.teamLiveStatus,
                  locale: F,
                  demoBusy: Oi,
                  demoStatusMessage: Di,
                  pendingPatches: Lt,
                  takeProposals: E.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Fe ? Zo?.patchId ?? null : null,
                  activeCompareCandidateId: Fe ? $t?.candidateId ?? null : null,
                  guardrailMessage: $i,
                  permissionMode: A.permissionMode,
                  budgetGuard: A.budgetGuard,
                  costLedger: A.costLedger,
                  vaultRecords: wi,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Uo : void 0,
                  activeExecutionPlan: E.activeExecutionPlan,
                  pendingNeedsMeCards: lt,
                  conflictSessions: Hs,
                  autoApprovePolicy: A.autoApprovePolicy,
                  conflictAuditLog: Zs,
                  rolledBackAuditIds: A.rolledBackAuditIds,
                  roomTitle: Cs,
                  orcaGroupTitle: Ss,
                  roomMode: ye.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!we?.runtimeReachable,
                  discoveredBots: ue,
                  defaultResponderBotId: Te,
                  roomMessages: Ko.messages,
                  harnessManifest: Qi,
                  continueInOrcaNote: li,
                  orcaDispatchFeedback: _o,
                  projectName: A.name,
                  environments: ui,
                  activeEnvironmentId: Ae,
                  onSelectEnvironment: (s) => {
                    hi(s), vt(null), yt(null);
                  },
                  installedEngines: Ao,
                  loadingEngines: mi,
                  engineModels: Eo,
                  loadingModels: fi,
                  selectedAgentId: Ke,
                  selectedModelId: st,
                  selectedEffort: Dt,
                  onSelectEngine: (s) => {
                    wo(s), vt(null), yt(null), Tt && bt(!0);
                  },
                  onSelectModel: (s, r) => {
                    vt(s), r && yt(r), Tt && bt(!0);
                  },
                  onSelectEffort: (s) => {
                    yt(s), Tt && bt(!0);
                  },
                  memberSessions: vi,
                  activeSessionId: Tt,
                  loadingSessions: bi,
                  onOpenSessionsPopover: () => {
                    const s = Te ?? ye[0]?.botId;
                    !s || !e?.listMemberSessions || (Ms(!0), e.listMemberSessions({ environmentId: Ae, memberId: s }).then((r) => Yt(r)).catch(() => Yt([])).finally(() => Ms(!1)));
                  },
                  onSelectSession: (s) => {
                    ze && eo((r) => ({
                      ...r,
                      [ze]: s
                    })), bt(!1);
                  },
                  onCreateNewSession: () => {
                    const s = ze;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: Ae,
                      memberId: s,
                      ...Ke ? { agentId: Ke } : {},
                      ...st ? { modelId: st } : {},
                      ...Dt ? { effort: Dt } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (eo((v) => ({
                        ...v,
                        [s]: r.session.sessionId
                      })), Yt((v) => [r.session, ...v]), bt(!1), X(`已为成员开启新对话：${r.session.title}`)) : ce(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: Ae,
                      sessionId: s,
                      title: r
                    }).then((v) => {
                      v.ok && Yt(
                        (I) => I.map((C) => C.sessionId === s ? { ...C, title: v.title } : C)
                      );
                    });
                  },
                  mentionOnlyMode: to,
                  onToggleMentionOnlyMode: (s) => Ii(s),
                  onSteerNowMessage: (s) => {
                    Ut({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return X(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const v = _o[s.messageId], I = v && "error" in v ? v.botIds : void 0;
                    if (r.kind === "cold_launch")
                      eo((C) => {
                        const T = { ...C };
                        for (const R of I ?? (ze ? [ze] : []))
                          delete T[R];
                        return T;
                      }), Ft(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const C = Eo.find((R) => R.modelId !== st) ?? Eo[0], T = Ao.find((R) => R.agentId !== Ke) ?? Ao[0];
                      C && vt(C.modelId), T && wo(T.agentId), Ft(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        agentId: r.agentId ?? T?.agentId,
                        modelId: r.modelId ?? C?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      Ft(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    _s(s ?? Te ?? null), xs(r ?? "soul"), No(!0);
                  },
                  queuedFollowUps: Pi,
                  nativeFollowUp: ye.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Qs,
                  onOpenManageBotsDrawer: () => W(!0),
                  onOpenImportOrcaGroupWizard: () => Vo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Vo("create-template"),
                  onContinueInOrca: zo,
                  canRetryOrcaReply: (s) => !!Be.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = Be.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const v = Date.now();
                    r.expiresAt = v + yo, r.maxWallClockAt = Math.max(r.maxWallClockAt, v + 30 * 6e4), p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), so.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = _o[s.messageId];
                    r && "error" in r && Ft(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Ut,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Is,
                  onUpsertNeedsMeCard: ei,
                  onDismissNeedsMeCard: ti,
                  onInterruptTurn: (s) => {
                    const r = Be.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), X(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ti((r) => [...r, s]), X(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: na,
                  onSendInstruction: (s) => void Ut({ content: s }),
                  defaultAestheticScopeTag: en,
                  onLoadContactSheetPreview: e?.extractAestheticContactSheet ? async ({ videoPath: s, contactSheetPngPath: r }) => !s || !e.extractAestheticContactSheet ? void 0 : (await e.extractAestheticContactSheet({
                    videoPath: s,
                    ...r ? { outputPngPath: r } : {},
                    includePreviewDataUrl: !0
                  })).previewDataUrl : void 0,
                  onSubmitTasteCorrection: async (s) => {
                    let r;
                    return e?.manageAestheticSim && (r = await e.manageAestheticSim({
                      action: "adopt",
                      rules: [
                        {
                          ruleId: `sim_taste_${Date.now()}`,
                          scopeTag: s.scopeTag,
                          problemClass: "creator_taste_feedback",
                          hypothesisZh: `创作者品味纠偏：${s.directive}`,
                          actionableDirectiveZh: s.directive,
                          beforeScore: s.report.totalScore,
                          afterScore: Math.min(
                            100,
                            Math.max(85, Math.round((s.report.totalScore + 6) * 100) / 100)
                          )
                        }
                      ]
                    }), !r.ok) || await Ut({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    Es("local-render"), $o(!0);
                  },
                  onAcceptPatch: nn,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), nt === s && Ve(null);
                  },
                  onToggleComparePatch: (s) => {
                    it(null), Fe && nt === s ? Ee(!1) : (Ve(s), Ee(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    p.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s), X({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const v = A.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(v, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: I
                    }), X(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    ce(null);
                    const s = p.runDemoCostApprovalScenario();
                    X(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    ce(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    X(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    ce(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && X(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Gt,
                  onFreeformNeedsMeReply: an,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Fe && $t?.candidateId === s ? (Ee(!1), it(null)) : (Ve(null), it({ candidateId: s, patch: r }), Ee(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: rn,
                  shotRoutingPreview: Mi,
                  onOpenModelSettings: () => io(!0),
                  virtualGroupRelayStatus: Oo,
                  onStopTeamCollaboration: () => {
                    oa();
                  },
                  onTriggerShotRoutingPreview: () => {
                    ce(null);
                    const s = p.previewShotModelRouting(!0);
                    xi(s);
                    const r = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, v = s.reduce(
                      (I, C) => I + C.estimatedCostUsd,
                      0
                    );
                    X(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${v.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              j.embedBotChat && k.expandedZone === "none" && /* @__PURE__ */ he.jsx(
                os,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: F === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: k.leftHubWidth,
                  min: k.bounds.leftMin,
                  max: k.bounds.leftMax,
                  onResizeStart: () => k.setIsResizing(!0),
                  onResize: k.setLeftHubWidth,
                  onResizeEnd: () => k.setIsResizing(!1),
                  onReset: k.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ he.jsx(
                ac,
                {
                  locale: F,
                  embedBotChat: j.embedBotChat,
                  project: A,
                  activeClip: Hi,
                  auditioning: !!Go,
                  activeGraph: Fs,
                  playbackUrls: Ni,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: ge,
                  luts: A.luts,
                  playhead: A.playhead,
                  isPlaying: Lo,
                  canUndo: E.canUndo,
                  canRedo: E.canRedo,
                  cursorsHidden: Ct,
                  splitCompareOpen: Fe,
                  splitPositionPct: Bi,
                  comparePatch: Zo,
                  isExpanded: k.expandedZone === "preview",
                  onToggleExpand: k.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Us(s) : void 0,
                  onOpenProject: e?.openProjectFile ? on : void 0,
                  onGenerateFirstShot: () => {
                    k.restoreExpandedZone(), ke(!0), N((s) => s + 1);
                  },
                  onTogglePlay: () => ao((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ai((s) => !s),
                  onToggleSplitCompare: () => Ee((s) => !s),
                  onChangeSplitPosition: Ei
                }
              ),
              J && k.expandedZone === "none" && /* @__PURE__ */ he.jsx(
                os,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: F === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: k.rightDrawerWidth,
                  min: k.bounds.rightMin,
                  max: k.bounds.rightMax,
                  onResizeStart: () => k.setIsResizing(!0),
                  onResize: k.setRightDrawerWidth,
                  onResizeEnd: () => k.setIsResizing(!1),
                  onReset: k.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ he.jsx(
                hr,
                {
                  generationCard: /* @__PURE__ */ he.jsx(
                    rc,
                    {
                      project: A,
                      clip: Je,
                      focusPrompt: Pe,
                      queueAvailable: !!e?.falRunQueue,
                      ready: jo,
                      quote: e?.falQuote,
                      run: Zi,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && ao(!1), r;
                      },
                      audition: (s, r) => {
                        ao(!1), $s({ clipId: s, takeId: r }), p.selectClip(s);
                        const v = zt(p.getSnapshot().project);
                        v && p.scrubPlayhead(v.timelineStart);
                      },
                      openSettings: () => io(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: ye.filter((s) => !s.paused).length,
                  open: J,
                  project: A,
                  activeClip: Je,
                  activeGraph: Fs,
                  luts: A.luts,
                  onToggleOpen: () => ke((s) => !s),
                  onUpdateColorGrade: (s, r, v) => p.updateColorGrade(s, r, v),
                  onUpdateLut3d: (s, r, v, I) => p.updateLut3d(s, r, v, I),
                  onUpdateAudioMix: (s, r, v) => {
                    const I = A.tracks.filter((C) => C.kind === "audio").map((C) => C.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: v,
                        bgmTrackIds: I
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    p.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    p.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, v) => {
                    p.setClipTransition(s, r, v);
                  },
                  onApplyCommercialMotion: (s, r, v) => {
                    p.applyCommercialMotionTemplate(s, r, v);
                  },
                  onClearCommercialMotion: (s) => {
                    p.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, r) => {
                    p.applyMotion3DScene(s, r);
                  },
                  onClearMotion3D: (s) => {
                    p.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, r, v) => {
                    p.applyProgrammaticMotionTemplate(s, r, v);
                  },
                  onClearProgrammaticMotion: (s) => {
                    p.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: ri,
                  onApplyMathExplainer: (s, r) => {
                    p.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    p.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, v) => {
                    p.upsertSubtitleCue(s, r, v);
                  }
                }
              )
            ]
          }
        ),
        k.expandedZone === "none" && /* @__PURE__ */ he.jsx(
          os,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: F === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: k.timelineHeight,
            min: k.bounds.timelineMin,
            max: k.bounds.timelineMax,
            onResizeStart: () => k.setIsResizing(!0),
            onResize: k.setTimelineHeight,
            onResizeEnd: () => k.setIsResizing(!1),
            onReset: k.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ he.jsx(
          cc,
          {
            onImportMedia: e?.importMediaFiles ? () => void Us() : void 0,
            importingMedia: Ns,
            locale: F,
            project: A,
            tracks: A.tracks,
            playhead: A.playhead,
            selectedClipId: A.selectedClipId ?? null,
            botPresence: jt,
            botActions: Vi,
            choreoEnteringTargets: E.choreoEnteringTargets,
            canUndo: E.canUndo,
            canRedo: E.canRedo,
            lastTimelineError: E.lastTimelineError,
            nowMs: Ho,
            trackDensity: k.trackDensity,
            onChangeTrackDensity: k.setTrackDensity,
            isExpanded: k.expandedZone === "timeline",
            onToggleExpand: k.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => p.splitClipAtFrame(s, r),
            onMoveClip: (s, r, v) => p.moveClip(s, r, v),
            onTrimClip: (s, r, v) => p.trimClip(s, r, v),
            onRippleDeleteClip: (s) => p.rippleDeleteClip(s),
            onCloseTrackGaps: (s) => p.closeTrackGaps(s),
            onSnapCutsToBeats: () => {
              p.snapCutsToBeats({ redetect: !0 });
            },
            onToggleTrackSolo: (s) => p.toggleTrackSolo(s),
            onToggleTrackMute: (s) => p.toggleTrackMute(s),
            onToggleTrackLock: (s) => p.toggleTrackLock(s),
            onAddVideoTrack: () => {
              p.addVideoTrack();
            },
            onAddAudioTrack: () => {
              p.addAudioTrack();
            },
            onInsertMediaClip: (s, r) => {
              p.insertMediaClip(s, r);
            },
            onUpsertSubtitleCue: (s, r, v) => {
              p.upsertSubtitleCue(s, r, v);
            },
            onUndo: () => p.undo(),
            onRedo: () => p.redo(),
            onBeginTimelineTransaction: () => p.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              p.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ he.jsx(
          lc,
          {
            presence: jt,
            containerRef: z,
            hidden: Ct,
            nowMs: Ho
          }
        ),
        /* @__PURE__ */ he.jsx(
          mr,
          {
            hostAdapter: e,
            project: A,
            open: Do,
            initialFormat: _i,
            manifests: A.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => $o(!1),
            onPlanExport: aa
          }
        ),
        /* @__PURE__ */ he.jsx(
          fr,
          {
            open: It,
            locale: F,
            modelPoolConfig: A.modelPoolConfig,
            budgetGuard: A.budgetGuard,
            costLedger: A.costLedger,
            cycleSpentUsd: A.cycleSpentUsd,
            onClose: () => io(!1),
            onUpdateModelPool: (s) => {
              const r = p.updateModelPoolConfig(s);
              X(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = p.updateBudgetGuard(s);
              X(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Mt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: ro,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? tn : void 0
          }
        ),
        j.embedBotChat && /* @__PURE__ */ he.jsx(
          gr,
          {
            open: H,
            locale: F,
            discoveredBots: ue,
            defaultResponderBotId: Te,
            probeDurationMs: Ri,
            refreshing: js,
            statusMessage: oe,
            statusTone: de,
            handoffPromptText: fe,
            autoExpandPrompt: ii,
            onClose: () => W(!1),
            onRefresh: Rt,
            onAuthorizeBot: Ji,
            onSetDefaultLead: Qs,
            onProposeNewBot: ta,
            onCopyPrompt: Mt,
            onOpenRoleSoulEditor: (s, r) => {
              W(!1), _s(s ?? Te ?? null), xs(r ?? "soul"), No(!0);
            }
          }
        ),
        j.embedBotChat && /* @__PURE__ */ he.jsx(
          vr,
          {
            open: Ci,
            locale: F,
            initialTab: Si,
            bots: ue.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: ki ?? Te,
            environmentId: Ae,
            onClose: () => No(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        j.embedBotChat && /* @__PURE__ */ he.jsx(
          yr,
          {
            open: re,
            initialTab: De,
            locale: F,
            provisioningMode: Ge,
            existingGroups: Nt,
            discoveredBots: ue,
            loadingGroups: Jn,
            busy: Xn,
            provisioningResult: ko,
            statusMessage: oi,
            statusTone: si,
            errorMessage: ai,
            autoExpandPrompt: ni,
            onClose: () => qe(!1),
            onRefreshGroups: Ws,
            onImportGroup: Xi,
            onProvisionTemplate: Yi,
            onRefreshTemplateStatus: ea,
            onCopyGuidedSetup: Mt,
            onOpenOrcaApp: tn
          }
        )
      ]
    }
  );
}
const Zc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "bb7ddb4dec66348de02f210555877fd148526c15",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: ir
});
function Kc(h, e) {
  const o = la.createRoot(h);
  return o.render(ln.createElement(En, e)), {
    rerender(t) {
      o.render(ln.createElement(En, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Wc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  qc as ActiveStudioSessionPointerSchema,
  td as AestheticScoreBadge,
  Kl as AestheticTasteFeedbackPopover,
  Qc as BANNED_TEAM_JARGON_TOKENS,
  Ne as BOT_ROLE_DEFAULTS,
  Jc as BUILTIN_DIRECTOR_SKILL_IDS,
  Xc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ta as BotActionEventSchema,
  Yc as BotDrivenParameterPatchSchema,
  Pa as BotPresenceStateSchema,
  el as BuiltinDirectorSkillIdSchema,
  tl as CLIP_TRANSITION_PRESET_IDS,
  zl as COMMERCIAL_MOTION_TEMPLATES,
  Wl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  ol as ClipTransitionPresetIdSchema,
  On as ClipTransitionSchema,
  sl as CollaborationRoomStateSchema,
  Un as CommercialMotionBaseParamsSchema,
  Fn as CommercialMotionTemplateIdSchema,
  nl as DEFAULT_FAL_MODEL_CATALOG,
  ls as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  il as DEFAULT_POSTPROCESSING_STACK,
  al as DIRECTOR_SKILLS_CATALOG,
  rl as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  cl as DirectorSkillCatalogEntrySchema,
  ll as DirectorSkillUpstreamSourceSchema,
  Ma as GitHubBindingStateSchema,
  dl as GitHubBotActionRequestSchema,
  ul as MATH_EXPLAINER_TEMPLATES,
  pl as MATH_EXPLAINER_TEMPLATE_IDS,
  hl as MIT_GL_TRANSITION_MANIFEST,
  ql as MOTION_3D_PRESETS,
  ml as MOTION_3D_PRESET_IDS,
  ba as MathExplainerSceneSchema,
  ua as Motion3DPresetIdSchema,
  wn as Motion3DSceneSchema,
  lc as MultiBotCursorLayer,
  Ka as NeedsMeDecisionCardSchema,
  Qa as ORCA_PLUGIN_INSTALL_COMMAND,
  ir as OVS_CORE_SCHEMA_VERSION,
  fl as OrcaBotServerInfoSchema,
  gl as OrcaHostProbeResultSchema,
  vl as OrcaHostProbeResultV2Schema,
  yl as PRESET_VIDEO_TEAM_TEMPLATES,
  Ql as PROGRAMMATIC_MOTION_TEMPLATES,
  bl as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Il as PluginSidebarCockpitStateSchema,
  Cl as PostprocessingStackSchema,
  Ca as ProgrammaticMotionParamsSchema,
  Sl as ProgrammaticMotionSceneSchema,
  Ia as ProgrammaticMotionTemplateIdSchema,
  xt as ProjectDocumentSchema,
  kl as ProposeNewStudioBotResultSchema,
  Pl as StudioBotCapabilityRecordSchema,
  Tl as StudioCarrierModeSchema,
  Rl as StudioHostCapabilitiesSchema,
  mo as TEAM_CREATION_HANDOFF_HINT_ZH,
  Ml as TeamProvisioningError,
  xl as TeamProvisioningResultSchema,
  Zc as VENDOR_PROVENANCE,
  od as VisualTreatmentCard,
  En as WorkbenchApp,
  Oc as WorkbenchStore,
  ka as applyConfirmedBotPatchToProject,
  Ba as applyTimelineEditProposalInProject,
  _l as assertSafeCliBotRef,
  hn as buildGuidedGroupSetupPayload,
  Al as buildMultiBotCollabPrompt,
  or as buildSanitizedOfferCommand,
  Xa as buildSingleBotCreationPromptZh,
  Ya as buildSingleBotCreationTargetHintZh,
  tr as buildTeamCreationBotPromptZh,
  Bl as classifyStudioBotLinkState,
  mt as createBuiltinLocalPerspectiveBots,
  tt as createDefaultCollaborationRoomState,
  Ja as createDefaultHarnessManifest,
  El as createDefaultPostprocessingStack,
  wl as createInitialProject,
  ne as createRationalTime,
  qa as createStudioHostCapabilities,
  Me as createTimeRange,
  Sa as fromBridgeV1ApplyBotPatch,
  Nl as fromBridgeV1GitHubSyncAction,
  Ol as getDirectorSkillById,
  Dl as getDirectorSkillsForRole,
  $l as getMitTransitionManifestEntry,
  Nr as getMotion3DPreset,
  Wr as getProgrammaticMotionTemplate,
  _a as inspectTimelineForProject,
  sc as isBotPresenceActive,
  Ll as isBuiltinDirectorSkillId,
  Jl as listCommercialMotionTemplates,
  jl as listMitTransitionPresets,
  Xl as listMotion3DPresets,
  Yl as listProgrammaticMotionTemplates,
  Fl as matchExplicitDirectorSkillIdInText,
  Kc as mountWorkbenchUi,
  Aa as proposeTimelineEditInProject,
  sd as resolveActiveClipTransitionAtPlayhead,
  nd as resolveClipCommercialMotion,
  za as routeRoomMessage,
  Ul as sanitizeSafeCliBotRef,
  Gl as searchOfflineFalModels,
  Da as selectModelForShot,
  Hl as toBridgeV1Snapshot,
  et as validateProjectInvariants
};
