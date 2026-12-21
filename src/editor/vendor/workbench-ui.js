/* Bundled offline from IcestoneTech/video-studio-core@1adff1550dc02ce9d2eb9abf0753c7d2e1d9f927 (@ovs/workbench-ui) */
import { r as M, j as me, c as ia, R as cn } from "./react-vendor.js";
import { aG as ls, D as gs, createTimeRange as _e, ClipSchema as Dt, S as aa, B as $t, aH as ra, M as En, createRationalTime as ae, aI as wn, aJ as Nn, v as ot, aK as ct, o as On, t as ca, aL as la, createBlankStudioProject as da, ProjectDocumentSchema as wt, AssetReferenceSchema as Qo, l as ua, aM as pa, aN as ha, aO as ma, MathExplainerSceneSchema as ga, e as fa, d as va, aP as ya, _ as Fe, af as ba, aQ as Ia, aR as Ca, aS as Sa, aT as ka, a as Pa, aU as Ta, aV as Ma, aW as Ra, aX as xa, a7 as ln, aE as _a, ab as Aa, aY as Ba, ah as ds, aZ as Ea, a_ as wa, a4 as Na, a$ as Oa, b0 as dn, b1 as Da, b2 as Jo, b3 as $a, b4 as La, b5 as ja, b6 as Fa, b7 as Ua, a9 as Ct, parseOvsActionsFromReply as mo, orcaHistoryFingerprint as go, b8 as bt, b9 as Xo, extractFallbackLocalMediaActionsFromReply as Yo, ba as Ha, bb as us, routeRoomMessage as Ga, ac as Za, bc as Co, bd as Ka, a8 as un, ar as za, aa as Va, be as Wa, bf as qa, bg as Qa, bh as Ja, bi as Xa, bj as pn, ai as Ya, extractRawMentionHandles as er, bk as fo, O as tr } from "./core-schema.js";
import { bl as Gc, bm as Zc, bn as Kc, BUILTIN_DIRECTOR_SKILL_IDS as zc, bo as Vc, bp as Wc, BuiltinDirectorSkillIdSchema as qc, X as Qc, bq as Jc, br as Xc, ax as Yc, bs as el, DIRECTOR_SKILLS_CATALOG as tl, DIRECTOR_SKILLS_UPSTREAM_SOURCE as ol, DirectorSkillCatalogEntrySchema as sl, DirectorSkillUpstreamSourceSchema as nl, bt as il, MATH_EXPLAINER_TEMPLATES as al, MATH_EXPLAINER_TEMPLATE_IDS as rl, x as cl, bu as ll, bv as dl, bw as ul, bx as pl, aF as hl, by as ml, bz as gl, c as fl, bA as vl, bB as yl, bC as bl, bD as Il, bE as Cl, bF as Sl, bG as kl, bH as Pl, as as Tl, bI as Ml, bJ as Rl, createInitialProject as xl, bK as _l, getDirectorSkillById as Al, getDirectorSkillsForRole as Bl, E as El, isBuiltinDirectorSkillId as wl, bL as Nl, matchExplicitDirectorSkillIdInText as Ol, bM as Dl, aw as $l, am as Ll } from "./core-schema.js";
import { I as or, W as Dn, D as vo, d as hn, e as sr, f as nr, P as ir, O as ar, G as rr, S as cr, g as lr, E as dr, h as ur, i as pr, T as hr, j as mr, k as Po, l as gr } from "./workbench-modals.js";
import { A as Fl } from "./workbench-modals.js";
import { D as fr, q as vr, s as yr, v as br, t as Ir, u as Cr, w as Sr, x as kr, y as Pr, A as Tr, B as Mr, z as Rr, E as xr, F as _r, G as $n, H as Yt, I as ps, J as Ln, K as So, m as Ar, d as jn, f as Fn, g as Un, T as Nt, L as Hn, O as Br, Q as mn, R as gn, S as Er, U as ko, V as fn, X as vn, Y as yn, Z as bn, _ as wr, $ as Nr, a0 as Or, a1 as Dr, a2 as $r, a3 as Lr, a4 as jr, a5 as es, a6 as Fr, a7 as Ur, a8 as Hr, a9 as Gr, n as Zr } from "./ovs-engines.js";
import { o as Hl, aa as Gl, M as Zl, P as Kl, ab as zl, ac as Vl, ad as Wl } from "./ovs-engines.js";
import { r as Kr, p as zr, b as hs, g as Vr, B as Wr, d as ts, c as os, f as Jt, e as qr, h as Qr, i as Jr, m as Xr, j as Yr, A as ec, k as tc, l as ss, P as oc, F as sc, n as nc, M as ic } from "./workbench-components.js";
import { o as Ql, V as Jl, q as Xl, s as Yl } from "./workbench-components.js";
const In = "ovs.webgpu-compositor", Cn = "ovs.export-interop", Sn = fr.id, fs = {
  serializeProjectToOtio: Sr,
  validateOtioDocument: Cr,
  exportProjectToFcpxml: Ir,
  validateFcpxmlDocument: br,
  createDefaultLocalRenderSpec: yr,
  planFfmpegRender: vr
}, ac = [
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
function kn(h) {
  const e = h.list(), t = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), o = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = ac.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), i = t.length, a = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : _r;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: o.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function rc() {
  return {
    manifest: {
      id: In,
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
      const h = Date.now(), e = await zr(), t = Math.max(0, Date.now() - h);
      return {
        connectorId: In,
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
      return Kr(h);
    }
  };
}
function cc(h = fs) {
  return {
    manifest: {
      id: Cn,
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
        connectorId: Cn,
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
      return hs(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function lc(h = {}, e = {}) {
  const t = e.exportProvider ?? fs, o = new kr(h);
  return o.register(rc()), o.register(cc(t)), Pr(o, e.aiProviders), o.register(new Tr(e.aeBridge)), o.register(new Mr()), o.register(new Rr()), o.register(xr()), o;
}
function dc(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new $n(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function uc(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new $n(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function Ot(h, e) {
  return JSON.stringify([h, e]);
}
function We(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function Pn(h, e, t) {
  const o = [], n = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      o.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: u } = c, g = (T) => JSON.stringify([
      T.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? m : void 0,
      u
    ]), S = g(c.filePath);
    if (a.has(S)) continue;
    const f = e ? await e(c, t).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in f) {
      i.push(f.error);
      continue;
    }
    const v = g("pending" in f ? f.pending.filePath : f.filePath);
    a.has(v) || ("pending" in f ? n.push(f.pending) : o.push({ ...c, filePath: f.filePath })), a.add(S), a.add(v);
  }
  return { ready: o, pending: n, warnings: i };
}
class pc {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const t = e.collaborationRoom;
    if (!t?.executedActionBatchKeys?.length) return;
    const o = new Set(t.messages.flatMap((i) => {
      const a = i.turnTrace?.actionExecution;
      return a && (We(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of t.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, o.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, t) {
    return this.projects.get(e)?.get(t);
  }
}
async function hc(h, e) {
  const t = [], o = [];
  for (const n of h) {
    if (n.type === "propose_ai_generation") continue;
    if (n.type !== "import_local_media") {
      t.push({ action: n });
      continue;
    }
    const i = await e?.(n.filePath).catch(() => {
    });
    i?.ok ? t.push({ action: n, media: i.media }) : o.push(i?.error ?? "无法导入本机素材。");
  }
  return { edits: t, warnings: o };
}
function Wt(h, e, t) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((o) => o.id === e.id ? { ...e, clips: t } : o) };
}
function Tn(h, e, t) {
  return Nn.parse({ id: t, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Gn(h, e) {
  const t = (c) => gs(c, e), o = (c, l) => {
    const d = Math.round(($t(c) + $t(l)) * e);
    return ae(Math.max(l.value > 0 ? 1 : 0, d - t(c).value), e);
  }, n = (c) => ({
    startTime: t(c.startTime),
    duration: o(c.startTime, c.duration)
  }), i = (c) => ({
    ...c,
    time: t(c.time),
    duration: c.duration && o(c.time, c.duration),
    beat: c.beat && { ...c.beat, time: t(c.beat.time) }
  }), a = (c) => ({
    ...c,
    availableRange: c.availableRange && n(c.availableRange)
  });
  return {
    ...h,
    playhead: t(h.playhead),
    tracks: h.tracks.map((c) => ({
      ...c,
      markers: c.markers.map(i),
      clips: c.clips.map((l) => ({
        ...l,
        timelineStart: t(l.timelineStart),
        sourceRange: {
          startTime: t(l.sourceRange.startTime),
          duration: o(l.timelineStart, l.sourceRange.duration)
        },
        mediaRef: a(l.mediaRef),
        takes: l.takes.map((d) => ({ ...d, mediaRef: a(d.mediaRef) })),
        markers: l.markers.map(i),
        subtitleCues: l.subtitleCues.map((d) => ({ ...d, range: n(d.range) })),
        beatMarkers: l.beatMarkers.map((d) => ({ ...d, time: t(d.time) }))
        // Transitions store seconds, independent of the project frame rate.
      }))
    }))
  };
}
function Mn(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Zn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function mc(h, e) {
  const t = (e ?? "").trim().toLowerCase();
  if (h === "video") {
    if (t === "trk_v1" || t === "v1") return "V1 主画面";
    if (t === "trk_v2" || t === "v2") return "V2 动效/HUD";
    const o = /^(?:trk_v|v)([1-9]\d*)$/.exec(t);
    return o ? `V${o[1]} 视频轨` : e ?? "V2 动效/HUD";
  }
  if (h === "audio") {
    if (t === "trk_a1" || t === "a1") return "A1 配乐 BGM";
    if (t === "trk_a2" || t === "a2") return "A2 音效 SFX";
    const o = /^(?:trk_a|a)([1-9]\d*)$/.exec(t);
    return o ? `A${o[1]} 音频轨` : e ?? "A2 音效 SFX";
  }
  if (h === "subtitle") {
    if (!e || t === "trk_s1" || t === "s1") return "S1 字幕";
    const o = /^(?:trk_s|s)([1-9]\d*)$/.exec(t);
    return o ? `S${o[1]} 字幕` : e;
  }
  return e ?? h;
}
function Kn(h, e, t, o = !1) {
  const n = t ? h.tracks.find((i) => i.id === t) : h.tracks.find((i) => i.kind === e);
  if (t) {
    if (n) {
      if (n.kind !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${n.kind} 轨，不能导入 ${e} 素材。`);
      return n;
    }
    const i = Zn(t);
    if (i !== void 0) {
      if (i !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${i} 轨，不能导入 ${e} 素材。`);
      return;
    }
    if (!o)
      throw new Error("目标轨道不存在或类型不符。");
  }
  return n;
}
function gc(h, e) {
  try {
    if (Kn(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (t) {
    return t.message;
  }
}
function fc(h, { action: e, media: t }, o) {
  const n = h.settings.fps, i = (v) => ae(v, n), a = (v) => Math.round($t(v) * n), c = (v, T, _ = 0) => v ?? (T === void 0 ? _ : Math.round(T * n)), l = (v, T, _ = !1) => {
    const P = Kn(h, v, T, _);
    if (P) return { track: P, project: h };
    const D = T ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${o}_track`), B = wn.parse({ kind: v, id: D, name: mc(v, D) });
    return { track: B, project: { ...h, tracks: [...h.tracks, B] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: T = h.settings.width, height: _ = h.settings.height, fps: P = n } = e, D = P === n ? h : Gn(h, P);
    return { project: { ...D, name: v ?? h.name, settings: { ...D.settings, width: T, height: _, fps: P } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && t) {
    const v = e.type === "add_shot_clip" ? e : void 0, T = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), _ = v?.trackKind ?? (T && v ? h.tracks.find((p) => p.id === T)?.kind ?? Zn(T) : void 0) ?? (t?.kind === "audio" ? "audio" : "video"), P = l(_, T, !!v?.trackKind);
    if (P.track.locked) throw new Error("轨道已锁定。");
    const D = t ? Math.floor(t.durationSeconds * n + 1e-6) : c(v?.durationFrames, v?.durationSec, 3 * n), B = _e(i(0), i(Math.max(1, Math.round(D))));
    if (e.type === "import_local_media" && t) {
      const p = {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: B,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      };
      if (e.replaceTrack) {
        const W = Dt.parse({
          id: o,
          name: e.title ?? t.name ?? "素材",
          timelineStart: i(c(e.startFrame, e.startSec, 0)),
          sourceRange: B,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: p
        }), w = Wt(P.project, P.track, []);
        return { project: Yt(w, P.track.id, W), primary: W };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const W = Mn(t.filePath), w = P.track.clips.find(
          (L) => Mn(L.mediaRef.uri) === W
        );
        if (w) {
          const L = {
            ...w,
            name: e.title ?? t.name ?? w.name,
            sourceRange: B,
            mediaRef: { ...w.mediaRef, ...p }
          };
          return {
            project: Wt(
              P.project,
              P.track,
              P.track.clips.map((F) => F.id === w.id ? L : F)
            ),
            primary: L,
            warning: `目标轨道 ${P.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${t.filePath}`
          };
        }
      }
    }
    const H = P.track.clips.reduce((p, W) => Math.max(p, a(W.timelineStart) + a(W.sourceRange.duration)), 0), $ = Dt.parse({
      id: o,
      name: e.title ?? v?.label ?? t?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, H)),
      sourceRange: B,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: t ? {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: B,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? Tn(v.transitionIn, Math.min(0.5, D / n), `${o}_in`) : void 0
    });
    return { project: Yt(P.project, P.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const v = l("subtitle");
    let T = e.subtitleId ?? `${o}_cue`, _ = e.subtitleId ? v.track.clips.find((L) => L.subtitleCues.some((F) => F.id === T)) : void 0, P = _?.subtitleCues.find((L) => L.id === T);
    const D = c(e.startFrame, e.startSec, a(P ? P.range.startTime : h.playhead)), B = c(e.endFrame, e.endSec, P ? D + a(P.range.duration) : D + Math.round(2 * n));
    if (B <= D) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), F = B - D;
      for (const re of v.track.clips) {
        const de = re.subtitleCues.find(
          (ge) => ge.text.trim() === L && a(ge.range.startTime) === D && a(ge.range.duration) === F
        );
        if (de) {
          _ = re, P = de, T = de.id;
          break;
        }
      }
    }
    const H = aa.parse({ id: T, text: e.text, range: _e(i(D), i(B - D)), style: e.style ?? P?.style }), $ = _ ?? v.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), p = $ ?? Dt.parse({
      id: o,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: _e(i(0), i(B)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), W = p.subtitleCues.some((L) => L.id === T) ? p.subtitleCues.map((L) => L.id === T ? H : L) : [...p.subtitleCues, H], w = {
      ...p,
      subtitleCues: W,
      sourceRange: { ...p.sourceRange, duration: i(Math.max(B, a(p.sourceRange.duration))) }
    };
    return { project: Wt(v.project, v.track, $ ? v.track.clips.map((L) => L.id === p.id ? w : L) : [...v.track.clips, w]), primary: { ...w, timelineStart: i(D) } };
  }
  if (e.type === "update_color_grade") {
    const v = h.nodeGraphs.find((N) => N.nodes.some((k) => k.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const T = Vr(h.luts), _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, P = _ && T.find((N) => N.id === _ || N.title === _), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, B = (N) => typeof N == "number" && Number.isFinite(N) ? N : void 0, H = (N, k, q) => Math.max(k, Math.min(q, N)), $ = B(e.exposure), p = B(e.contrast), W = B(e.saturation), w = B(e.temperature), L = B(e.warmth), F = $ !== void 0 || p !== void 0 || W !== void 0 || w !== void 0 || L !== void 0, re = !!(e.lutPreset && !P && D === void 0);
    if (re && !F) {
      const N = T.map((k) => k.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${N}。`);
    }
    let de = w;
    de === void 0 && L !== void 0 && (de = Math.abs(L) <= 1 ? L * 100 : L);
    const ge = de === void 0 ? D : H(de, -100, 100), X = v.nodes.map((N) => {
      if (N.kind === "lut_3d" && P) return { ...N, params: { ...N.params, lutId: P.id } };
      if (N.kind !== "color_grade") return N;
      const k = $ !== void 0 ? H($, -6, 6) : N.params.exposure, q = p !== void 0 ? H(p, 0, 3) : N.params.contrast, Te = W !== void 0 ? H(W, 0, 3) : N.params.saturation, Me = ge ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: k, contrast: q, saturation: Te, temperature: Me } };
    }), ke = P && X.some((N) => N.kind === "lut_3d") && !h.luts.some((N) => N.id === P.id), Ie = re ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: ke ? [...h.luts, P] : h.luts,
        nodeGraphs: h.nodeGraphs.map((N) => N.id === v.id ? { ...v, nodes: X } : N)
      },
      ...Ie ? { warning: Ie } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), g = h.tracks.find((v) => d ? v.id === d : u ? v.clips.some((T) => T.id === u) : v.kind === "video"), S = u ? g?.clips.find((v) => v.id === u) : g?.clips[m ?? -1];
  if (!g || !S) throw new Error("未找到目标片段。");
  if (g.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Wt(h, g, g.clips.filter((v) => v.id !== S.id)) };
  if (e.type === "split_clip") {
    const v = i(c(e.atFrame, e.atSec, a(h.playhead))), T = ps(h, S.id, v), _ = T.tracks.find((P) => P.id === g.id)?.clips.find((P) => a(P.timelineStart) === v.value);
    return { project: T, primary: _ };
  }
  if (e.type === "move_clip") {
    const v = i(c(e.startFrame, e.startSec, a(S.timelineStart)));
    return { project: Ln(h, S.id, e.targetTrackId ?? g.id, v), primary: { ...S, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = a(S.sourceRange.startTime), T = e.inFrame ?? v, _ = v + a(S.sourceRange.duration), P = e.outFrame ?? c(e.durationFrames, e.durationSec, _ - T) + T;
    if (P <= T) throw new Error("修剪后的片段必须大于零帧。");
    let D = h;
    return P > _ && (D = So(D, S.id, "out", i(P - _))), T !== v && (D = So(D, S.id, "in", i(T - v))), P < _ && (D = So(D, S.id, "out", i(P - _))), { project: D, primary: D.tracks.find((B) => B.id === g.id)?.clips.find((B) => B.id === S.id) };
  }
  let f;
  if (e.type === "set_transition") {
    const v = Math.min(30, $t(S.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    f = { ...S, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Tn(e.transitionType ?? e.typeName ?? "fade", v, o) };
  } else if (e.type === "apply_motion_3d") {
    const v = ra.parse(e.preset), T = En.parse({ ...Ar(v).defaultScene, ...e.params, presetId: v });
    f = { ...S, motion3D: T, postprocessing: T.postprocessing };
  } else {
    const v = jn.parse(e.preset), T = Fn.parse({ ...Un(v).defaultParams, ...e.params });
    f = { ...S, metadata: { ...S.metadata, commercialMotion: { templateId: v, params: T, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Wt(h, g, g.clips.map((v) => v.id === S.id ? f : v)), primary: f };
}
function ns(h, e, t) {
  let o = h, n;
  const i = [], a = [];
  let c = 0;
  e.forEach((g, S) => {
    try {
      const f = fc(o, g, `chat_${ls(t).slice(0, 14)}_${S}`);
      if (f.warning && i.push(f.warning), f.project === o) return;
      o = f.project, n ??= f.primary, n && n.timelineStart.rate !== o.settings.fps && (n = { ...n, timelineStart: gs(n.timelineStart, o.settings.fps) }), a.push(g.action.type);
    } catch (f) {
      c += 1, i.push(`${g.action.type}：${f instanceof Error ? f.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && o.tracks.some((g) => g.clips.some((S) => S.id === n?.id)) ? o = { ...o, selectedClipId: n.id, playhead: n.timelineStart } : o.selectedClipId && !o.tracks.some((g) => g.clips.some((S) => S.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null });
  const l = a.filter((g) => g === "add_shot_clip").length, d = a.filter((g) => g === "upsert_subtitle").length, m = a.includes("update_color_grade"), u = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: o, appliedCount: a.length, skippedCount: c, warnings: i, summaryZh: `已同步时间轴：${u || `${a.length} 项编辑`}` };
}
const Xt = (h) => h !== null && typeof h == "object" && !Array.isArray(h), Qt = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), is = (h) => Xt(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function vc(h, e) {
  const t = ({ revision: o, updatedAt: n, ...i }) => i;
  return !Qt(t(h), t(e));
}
function as(h) {
  const e = /* @__PURE__ */ new Map();
  for (const t of h) {
    const o = Xt(t) ? t.messageId ?? t.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, t);
  }
  return e;
}
function ms(h, e, t, o) {
  if (Qt(e, h) || Qt(e, t)) return t;
  if (Qt(t, h)) return e;
  if (o && is(h) && is(e) && is(t) && (h.rate !== e.rate || h.rate !== t.rate))
    return Qt(gs(h, t.rate), t) ? e : t;
  if (Xt(e) && Xt(t) && (h === void 0 || Xt(h))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, ms(h?.[i], e[i], t[i], o)]));
  }
  if (Array.isArray(e) && Array.isArray(t) && (h === void 0 || Array.isArray(h))) {
    const n = as(h ?? []), i = as(e), a = as(t);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((l) => ms(n.get(l), i.get(l), a.get(l), o)).filter((l) => l !== void 0);
  }
  return t;
}
function yo(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function zn(h, e, t, o = !1) {
  const n = e.collaborationRoom, i = t.collaborationRoom, a = h.collaborationRoom ?? (o ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !n?.messages.length) return h;
  const l = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(i?.messages.map((m) => [m.messageId, m]));
  for (const m of n?.messages ?? []) {
    const u = d.get(m.messageId), g = m.turnTrace?.actionExecution, S = u?.turnTrace?.actionExecution;
    g && (!S || !o || S.status === "proposed" && g.status !== "proposed" || S.status === "applied" && g.status === "undone") || !u && (o || m.turnTrace) || yo(m) && !yo(u) && (!o || !S) ? l.set(m.messageId, m) : u && yo(u) && !yo(m) && l.set(m.messageId, u);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? ct(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function Vn(h, e) {
  const t = zn(e, h, e, !0);
  return ot(t).valid ? t : e;
}
function yc(h, e, t) {
  const o = h.settings.fps !== e.settings.fps || h.settings.fps !== t.settings.fps;
  try {
    const n = zn(ms(h, e, t, o), e, t), i = o ? Gn(n, n.settings.fps) : n;
    if (ot(i).valid) return i;
  } catch {
  }
  return Vn(e, t);
}
function vs(h, e, t, o) {
  const n = h.tracks.find((a) => a.id === t && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (n) return { project: h, track: n };
  const i = wn.parse({ id: h.tracks.some((a) => a.id === t) ? `${t}_${h.revision}` : t, name: o, kind: e });
  return { project: { ...h, tracks: [...h.tracks, i] }, track: i };
}
function ys(h, e) {
  return h.clips.reduce((t, o) => {
    const n = ca(_e(o.timelineStart, o.sourceRange.duration));
    return On(n, t) > 0 ? n : t;
  }, ae(0, e));
}
function Wn(h, e) {
  return ae(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function bc(h, e) {
  let t = h;
  const o = h.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const c = a.kind === "audio", l = vs(t, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${i}`, m = Wn(a.durationSeconds, o), u = _e(ae(0, o), m);
    t = Yt(l.project, l.track.id, Dt.parse({
      id: d,
      name: a.name,
      timelineStart: ys(l.track, o),
      sourceRange: u,
      nodeGraphId: c ? void 0 : h.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: u,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), n ??= d;
  }
  return n ? { ...t, selectedClipId: n } : t;
}
function qn(h, e, t) {
  const o = h.mediaRef.metadata?.duration;
  return Wn(h.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, t);
}
function Ic(h, e, t) {
  const o = h.settings.fps, n = vs(h, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return h;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return Yt(n.project, n.track.id, Dt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? ys(n.track, o),
    sourceRange: _e(ae(0, o), qn(i, t, o)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Cc(h, e) {
  const t = h.tracks.find((f) => f.kind === "take-candidates"), o = t?.clips.find((f) => f.takes.some((v) => v.id === e)), n = o?.takes.find((f) => f.id === e);
  if (!o || !n || !t) return h;
  const { track: i, project: a } = vs(h, "video", "trk_v1", "V1 主轨");
  if (i.locked || t.locked)
    throw new Nt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = i.clips.find((f) => f.id === o.metadata?.generationTargetClipId), d = qn(n, o.sourceRange.duration.value / c, c), m = _e(
    ae(0, c),
    l && On(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? o,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? ys(i, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, g = o.takes.filter((f) => f.id !== e), S = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((f) => f.id === i.id ? { ...f, clips: l ? f.clips.map((v) => v.id === u.id ? u : v) : [...f.clips, u] } : f.id !== t.id ? f : { ...f, clips: f.clips.flatMap((v) => v.id !== o.id ? [v] : g.length ? [{ ...v, takes: g, mediaRef: g[0].mediaRef }] : []) })
  };
  return Hn(S, u.id, e);
}
const Sc = "ovs.ae.v1";
function kc(h) {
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
function Pc(h, e) {
  const t = Dn.find(
    (o) => o.id === h
  );
  return t ? {
    id: t.id,
    name: t.name,
    format: t.format,
    requiredPlugins: [...t.requiredPlugins],
    params: t.params.map((o) => ({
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
function Tc(h, e) {
  const t = {};
  for (const o of h.connectors) {
    if (o.kind !== "ai-provider") continue;
    const i = e.get(o.id)?.manifest?.providerId;
    i && (t[i] = o.health ? o.health.status : "unchecked");
  }
  return t;
}
function Mc(h) {
  const e = h.audioMixSpec ?? ko(-14), t = h.voiceProfiles?.[0] ?? null;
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
function Rc(h) {
  const e = h.settings.fps, t = h.settings.sampleRate === 44100 ? 44100 : 48e3, o = Number((1e3 / e).toFixed(2)), n = h.avSyncAnchors ?? [], i = n.filter((l) => l.kind === "beat_cut"), a = h.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = n.reduce((l, d) => {
    const m = d.provenance?.measuredDriftMs ?? 0;
    return m > l ? m : l;
  }, 0);
  return {
    fps: e,
    sampleRateHz: t,
    maxAllowedDriftMs: o,
    measuredDriftMs: Number(c.toFixed(2)),
    withinOneFrame: c <= o,
    beatLockedCutCount: i.length,
    alignedCueCount: a.length
  };
}
function xc(h) {
  const e = [];
  for (const t of h.tracks)
    if (t.kind === "video")
      for (const o of t.clips)
        for (const n of o.takes)
          n.status === "candidate" && e.push({
            id: `prop_${o.id}_${n.id}`,
            actor: "orca-plugin",
            clipId: o.id,
            takeId: n.id,
            label: n.label,
            summary: `Candidate take (${n.providerId}) ready for human promotion on ${o.name}`,
            status: "pending"
          });
  return e;
}
const It = 2500, Rn = 3e4, _c = "bot-group-member-";
function xn(h) {
  return h.toLowerCase().startsWith(_c);
}
function bo(h) {
  if (!h?.length) return;
  const e = (t) => {
    if (Array.isArray(t)) return t.map(e);
    if (t && typeof t == "object") {
      const o = Object.entries(t).filter(([, n]) => n !== void 0).sort(([n], [i]) => n.localeCompare(i));
      return Object.fromEntries(o.map(([n, i]) => [n, e(i)]));
    }
    return t;
  };
  return JSON.stringify(e(h));
}
function rt(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function ze(h) {
  return !rt(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function rs(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function at(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function qt(h, e, t) {
  return !h || !e || h === e ? !0 : xn(h) || xn(e);
}
function Ve(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? Ot(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class Ac {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new pc();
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
  aeHostDiagnostics = or;
  aeSelectedTemplateId = Dn[0]?.id ?? "ovs_tpl_kinetic_title";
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
  adoptedExternalProposalIds = /* @__PURE__ */ new Map();
  autonomousDrainQueue = Promise.resolve();
  disposed = !1;
  connectorRegistry;
  exportProvider;
  consistencyEngine;
  constructor(e = da(), t = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = t.initialStage ?? "one_click", this.history = new la(e, {
      maxDepth: 100
    }), this.exportProvider = t.exportProvider ?? fs, this.connectorRegistry = t.connectorRegistry ?? lc(t.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: t.aiProviders,
      aeBridge: t.aeBridge
    }), this.consistencyEngine = new Br({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Wr(() => this.emit(!0));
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
  emit(e = !1) {
    if (!this.disposed) {
      e || (this.projectDocVersion += 1);
      for (const t of this.listeners)
        try {
          t();
        } catch (o) {
          console.error("[WorkbenchStore] listener error", o);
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
    this.selectedClipId !== null && e.tracks.some((o) => o.clips.some((n) => n.id === this.selectedClipId)) || (this.selectedClipId = e.selectedClipId ?? null), this.playhead.rate !== e.settings.fps && (this.playhead = { ...e.playhead });
  }
  getProgressiveEngineStatus() {
    return kn(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, t = !1) {
    const o = wt.parse(e), n = o.id !== this.history.current.id, i = t && !n;
    this.liveProjectBaseline = o, n ? (this.teamLiveStatus = [], this.choreographer.reset(!1)) : i || this.choreographer.cancelChoreography(!1), this.replaceProjectDocument(o, i, !i);
  }
  replaceProjectDocument(e, t, o = !0) {
    e.id !== this.history.current.id && (this.teamLiveStatus = [], this.choreographer.reset(!1)), this.chatBatchReceipts.remember(e);
    const i = e.revision > this.publishedRevision ? e.revision : this.allocateNextRevision(), a = {
      ...e,
      revision: i
    };
    this.history.execute({
      label: `Sync external project revision ${i}`,
      apply: () => a
    }), this.publishedRevision = i, this.selectedClipId = a.selectedClipId ?? null, this.playhead = { ...a.playhead }, this.lastTimelineError = null, o && this.projectLoadEpoch++, t || this.projectChatEpoch++, this.syncChoreographerLiveState(a), this.emit();
  }
  applyLiveProjectDocument(e) {
    const t = this.getAuthoritativeProject();
    if (e.id !== t.id) return;
    const o = wt.safeParse(e);
    if (!o.success || !ot(o.data).valid) return;
    const n = o.data, i = yc(this.liveProjectBaseline, t, n), a = ot(i).valid ? i : Vn(t, n), c = this.adoptedExternalProposalIds.get(n.id), l = c?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (u) => !c.has(u.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = n, !this.hasMeaningfulExternalSyncDiff(t, l)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(t, l), m = ts(t, l);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(l, !0);
    else {
      const u = l.revision > this.publishedRevision ? l.revision : this.allocateNextRevision(), g = { ...l, revision: u };
      this.history.patchSnapshots((S) => S === t ? g : S), this.publishedRevision = u, this.syncChoreographerLiveState(g), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, t) {
    const o = (n) => ({
      name: n.name,
      settings: n.settings,
      tracks: n.tracks,
      nodeGraphs: n.nodeGraphs,
      luts: n.luts,
      permissionMode: n.permissionMode,
      pendingTimelineProposals: n.pendingTimelineProposals,
      pendingNeedsMeCards: n.pendingNeedsMeCards,
      pendingBotPatches: n.pendingBotPatches
    });
    return JSON.stringify(o(e)) !== JSON.stringify(o(t));
  }
  hasMeaningfulExternalSyncDiff(e, t) {
    const o = (n) => ({
      ...n,
      revision: 0,
      updatedAt: "",
      orcaConnection: n.orcaConnection ? { ...n.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(o(e)) !== JSON.stringify(o(t));
  }
  needsLiveProjectSave(e) {
    return vc(e, this.liveProjectBaseline);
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
    const e = this.getAuthoritativeProject(), t = this.history.getUndoLabels(), o = this.connectorRegistry.getDiagnosticsSnapshot();
    return {
      project: e,
      projectLoadEpoch: this.projectLoadEpoch,
      projectChatEpoch: this.projectChatEpoch,
      teamLiveStatus: this.teamLiveStatus,
      activeStage: this.activeStage,
      canUndo: this.history.canUndo,
      canRedo: this.history.canRedo,
      lastActionLabel: t[t.length - 1] ?? null,
      invariants: ot(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: o,
      progressiveEngineStatus: kn(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Tc(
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
      audioQc: Mc(e),
      syncQc: Rc(e),
      botProposals: xc(e),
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
  upsertAssetReference(e, t = {}) {
    const o = Qo.parse(e), i = this.getAuthoritativeProject().assetReferences ?? [];
    let a = i.findIndex((d) => d.id === o.id);
    a < 0 && t.matchByContentSha256 && o.contentSha256 && (a = i.findIndex(
      (d) => d.contentSha256 === o.contentSha256 && d.kind === o.kind
    ));
    const c = a < 0 ? [...i, o] : i.map(
      (d, m) => m !== a ? d : t.replaceExisting ? o : Qo.parse({
        ...d,
        ...o,
        id: d.id,
        referenceUris: Array.from(/* @__PURE__ */ new Set([...d.referenceUris, ...o.referenceUris])),
        canonicalTraitTokens: o.canonicalTraitTokens.length > 0 ? o.canonicalTraitTokens : d.canonicalTraitTokens,
        metadata: d.metadata || o.metadata ? { ...d.metadata ?? {}, ...o.metadata ?? {} } : void 0
      })
    );
    if (a >= 0 && JSON.stringify(i[a]) === JSON.stringify(c[a]))
      return i[a];
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Upsert asset ${o.name}`,
      apply: (d) => ({
        ...d,
        revision: l,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        assetReferences: c
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a < 0 ? o : c[a];
  }
  upsertAssetReferenceAndLock(e, t) {
    const o = Qo.parse(e), n = ua.parse(t), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== o.id),
      o
    ], c = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== n.id),
      n
    ], l = mn(a, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? gn(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${o.name} (${n.scope})`,
      apply: (u) => ({
        ...u,
        revision: m,
        assetReferences: a,
        consistencyLocks: c
      })
    }), this.publishedRevision = m, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const t = Er(e), n = [
      ...(this.getAuthoritativeProject().voiceProfiles ?? []).filter((a) => a.id !== t.id),
      t
    ], i = this.allocateNextRevision();
    return this.history.execute({
      label: `Set voice profile ${t.displayName}`,
      apply: (a) => ({
        ...a,
        revision: i,
        voiceProfiles: n
      })
    }), this.publishedRevision = i, this.lastTimelineError = null, this.emit(), t;
  }
  updateAudioMixSpec(e = -14, t = {}) {
    const o = ko(e, t), n = this.allocateNextRevision();
    this.history.execute({
      label: `Set audio mix target ${o.targetLufs} LUFS`,
      apply: (i) => ({
        ...i,
        revision: n,
        audioMixSpec: {
          ...o,
          ducking: {
            ...o.ducking,
            dialogueTrackIds: [...o.ducking.dialogueTrackIds],
            bgmTrackIds: [...o.ducking.bgmTrackIds]
          }
        }
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit();
  }
  /**
   * Loads a validated `ReferenceVideoBreakdown` + `BrandReplicationBrief`
   * (`PRD-OVS-12 v1.3.1` §4.8.2) onto the project in a single atomic Undo/Redo
   * step: populates locked V1 shots, BPM beat markers, aligned captions,
   * brand asset locks, voice profile, recommended LUT, and `-14/-16 LUFS` mix spec.
   */
  loadReferenceVideoBreakdown(e, t) {
    const o = pa.parse(e), n = ha.parse(t), i = this.getAuthoritativeProject(), a = o.fps, c = Math.max(1, Math.round(a)), l = i.nodeGraphs[0]?.id ?? null, d = os.find(
      (k) => k.id === o.recommendedLutId
    ), m = d && !i.luts.some((k) => k.id === d.id) ? [...i.luts, d] : [...i.luts], u = m.some(
      (k) => k.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, g = i.nodeGraphs.map((k) => ({
      ...k,
      nodes: k.nodes.map(
        (q) => q.kind === "lut_3d" ? { ...q, params: { ...q.params, lutId: u } } : q
      )
    })), S = vo[0], f = /* @__PURE__ */ new Map();
    for (const k of [...S.assets, ...i.assetReferences ?? []])
      f.set(k.id, k);
    const v = `asset_${o.id}_palette`;
    o.dominantPaletteHex.length > 0 && f.set(v, {
      id: v,
      kind: "brand_palette",
      name: `${n.targetBrandName} Reference Palette`,
      description: `Extracted dominant palette from ${o.sourceVideoUri}`,
      canonicalTraitTokens: [
        `${n.targetBrandName} brand look`,
        `${o.aspectRatio} commercial framing`
      ],
      referenceUris: [],
      brandHexColors: [...o.dominantPaletteHex]
    });
    for (const k of n.targetAssetIds)
      f.has(k) || f.set(k, {
        id: k,
        kind: "product_sku",
        name: `${n.targetBrandName} Asset (${k})`,
        description: `Locked target brand asset for ${n.targetBrandName}`,
        canonicalTraitTokens: [n.targetBrandName],
        referenceUris: [`ovs://assets/${k}.png`],
        framingAnchor: "product_hero"
      });
    const T = [...f.values()], _ = /* @__PURE__ */ new Map();
    for (const k of i.consistencyLocks ?? [])
      _.set(k.id, k);
    for (const k of n.targetAssetIds) {
      const q = `lock_brand_${k}`;
      _.set(q, {
        id: q,
        assetId: k,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    o.dominantPaletteHex.length > 0 && _.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const P = [..._.values()], D = fn({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), B = [
      ...(i.voiceProfiles ?? []).filter((k) => k.id !== D.id),
      D
    ], H = ko(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const p = o.shots.map((k) => {
      const q = Math.max(1, Math.round(k.durationSec * c)), Me = {
        id: `clip_rep_${k.shotIndex + 1}`,
        name: `${String(k.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${k.framing} (${k.cameraMotion})`,
        sourceRange: _e(
          ae(0, a),
          ae(q, a)
        ),
        timelineStart: ae($, a),
        mediaRef: {
          uri: `ovs://replication/${o.id}/shot-${k.shotIndex + 1}.mov`,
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
          breakdownId: o.id
        }
      };
      return $ += q, Me;
    }), W = Math.max(
      c,
      $ > 0 ? $ : Math.round(o.durationSec * c)
    ), w = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * c)
    ), L = [];
    let F = 0;
    for (let k = 0; k < W; k += w)
      L.push({
        id: `beat_rep_${F + 1}`,
        time: ae(k, a),
        strength: F % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(F / 4),
        beatIndex: F % 4,
        isDownbeat: F % 4 === 0
      }), F += 1;
    let re = 0;
    const de = o.shots.map((k) => {
      const q = Math.max(1, Math.round(k.durationSec * c)), Te = {
        id: `cue_rep_${k.shotIndex + 1}`,
        range: _e(
          ae(re, a),
          ae(q, a)
        ),
        text: k.onScreenText ?? k.voiceoverLine ?? k.visualSummary
      };
      return re += q, Te;
    }), ge = i.tracks.map((k) => {
      if (k.id === "trk_v1" && p.length > 0)
        return { ...k, clips: p };
      if (k.kind === "audio" && k.clips.length > 0) {
        const q = k.clips[0];
        return {
          ...k,
          name: `A1 Brand Bed (${Math.round(o.estimatedBpm)} BPM)`,
          clips: [
            {
              ...q,
              timelineStart: ae(0, a),
              sourceRange: _e(
                ae(0, a),
                ae(W, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return k.kind === "subtitle" && de.length > 0 ? {
        ...k,
        clips: [
          Dt.parse({
            ...k.clips[0] ?? {
              id: `clip_captions_${k.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: ae(0, a),
            sourceRange: _e(
              ae(0, a),
              ae(W, a)
            ),
            subtitleCues: de
          })
        ]
      } : k;
    }), X = mn(T, P, {
      clipId: p[0]?.id
    }), ke = X.valid ? gn(X, { tier: "builtin_baseline" }) : null, Ie = this.allocateNextRevision(), N = {
      ...i,
      name: `${n.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: Ie,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: g,
      tracks: ge,
      selectedClipId: p[0]?.id ?? i.selectedClipId,
      playhead: ae(0, a),
      assetReferences: T,
      consistencyLocks: P,
      voiceProfiles: B,
      audioMixSpec: {
        ...H,
        ducking: {
          ...H.ducking,
          dialogueTrackIds: [...H.ducking.dialogueTrackIds],
          bgmTrackIds: [...H.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: o,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => N
    }), this.publishedRevision = Ie, this.playhead = N.playhead, this.selectedClipId = N.selectedClipId ?? null, this.lastCompiledReferencePack = ke, this.lastTimelineError = null, this.emit(), {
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
    const t = this.getAuthoritativeProject(), o = vo.find((N) => N.id === e.assetPackId) ?? vo[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const N of [...o.assets, ...t.assetReferences ?? []])
      c.set(N.id, N);
    const l = /* @__PURE__ */ new Map();
    for (const N of [...o.locks, ...t.consistencyLocks ?? []])
      l.set(N.id, N);
    const d = [...c.values()], m = [...l.values()], u = await this.consistencyEngine.compile({
      assets: d,
      locks: m,
      target: { clipId: t.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), g = fn({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), S = [
      ...(t.voiceProfiles ?? []).filter((N) => N.id !== g.id),
      g
    ], f = ko(n, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? t.luts[0]?.id ?? null, T = v !== null ? os.find((N) => N.id === v) : void 0, _ = T && !t.luts.some((N) => N.id === T.id) ? [...t.luts, T] : [...t.luts], P = v !== null && _.some((N) => N.id === v) ? t.nodeGraphs.map((N) => ({
      ...N,
      nodes: N.nodes.map(
        (k) => k.kind === "lut_3d" ? { ...k, params: { ...k.params, lutId: v } } : k
      )
    })) : t.nodeGraphs, D = t.settings.fps, B = Math.max(
      4,
      t.referenceBreakdown?.durationSec ?? 15
    ), H = hn(B, a, 48e3), $ = vn({
      samples: H,
      sampleRateHz: 48e3,
      fps: D
    }), p = t.tracks.map((N) => {
      if (N.kind !== "audio" || N.locked || N.clips.length === 0)
        return N;
      const k = N.clips[0];
      return {
        ...N,
        clips: [
          {
            ...k,
            beatMarkers: [...$.markers]
          },
          ...N.clips.slice(1)
        ]
      };
    }), W = e.creativeBrief.trim() || t.name;
    let w = {
      ...t,
      luts: _,
      nodeGraphs: P,
      tracks: p,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: S,
      audioMixSpec: {
        ...f,
        ducking: {
          ...f.ducking,
          dialogueTrackIds: [...f.ducking.dialogueTrackIds],
          bgmTrackIds: [...f.ducking.bgmTrackIds]
        }
      }
    };
    const L = w.tracks.find((N) => N.kind === "video");
    let F = 0;
    L && !L.locked && L.clips.length > 0 && (F = yn(w, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D))
    }).cuts.length, w = bn(w, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(D)),
      tier: u.tier
    }));
    const re = w.tracks.find((N) => N.kind === "subtitle"), de = w.tracks.find((N) => N.kind === "audio");
    if (re && !re.locked && re.clips[0] && de?.clips[0]) {
      const N = W.split(/[.!?。\n]+/).map((q) => q.trim()).filter((q) => q.length > 0), k = wr({
        scriptLines: N.length > 0 ? N : [W],
        audioDurationSec: B,
        fps: D,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: de.id,
        audioClipId: de.clips[0].id
      });
      k.ok && (w = Nr(w, {
        trackId: re.id,
        clipId: re.clips[0].id,
        alignment: k
      }));
    }
    const ge = this.allocateNextRevision(), X = {
      ...w,
      revision: ge
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${n} LUFS)`,
      apply: () => X
    }), this.publishedRevision = ge, this.lastCompiledReferencePack = u.pack;
    const ke = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || a),
      snappedCuts: F,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ke, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const Ie = ot(X);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ke,
      targetLufs: n,
      voiceProfileId: g.id,
      invariantsValid: Ie.valid,
      message: `Rough-cut ready via ${u.tier} (${$.markers.length} beats, ${F} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const t = this.getAuthoritativeProject(), o = t.settings.fps, n = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, i = t.tracks.find((B) => B.kind === "video"), a = t.tracks.filter((B) => B.kind === "audio"), c = a[0], l = a.find((B) => B.locked), d = a.reduce(
      (B, H) => B + H.clips.reduce(($, p) => $ + p.beatMarkers.length, 0),
      0
    );
    if (i?.locked || l)
      return this.lastTimelineError = i?.locked && l ? `视频轨「${i.name}」与音频轨「${l.name}」均已锁定（L / locked），请先解锁后再执行一键卡点` : i?.locked ? `目标视频轨「${i.name}」已锁定（L / locked），请先解锁后再执行一键卡点` : `音频节拍轨「${l.name}」已锁定（L / locked），请先解锁后再执行一键卡点`, this.emit(), {
        detectedBeats: d,
        estimatedBpm: n,
        snappedCuts: 0,
        elapsedMs: 0,
        tier: "builtin_baseline"
      };
    const m = !!c?.clips.some((B) => B.beatMarkers.length > 0);
    let u = t, g = d, S = n, f = 0;
    if (!m || e.redetect) {
      const B = Math.max(4, t.referenceBreakdown?.durationSec ?? 15), H = hn(B, n, 48e3), $ = vn({
        samples: H,
        sampleRateHz: 48e3,
        fps: o
      });
      g = $.markers.length, S = Math.round($.estimatedBpm || n), f = Number($.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((p) => {
          if (p.kind !== "audio" || p.locked || p.clips.length === 0)
            return p;
          const W = p.clips[0];
          return {
            ...p,
            clips: [
              { ...W, beatMarkers: [...$.markers] },
              ...p.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = u.tracks.find((B) => B.kind === "video");
    let T = 0;
    v && !v.locked && v.clips.length > 0 && (T = yn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, u = bn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const _ = this.allocateNextRevision(), P = {
      ...u,
      revision: _
    };
    this.history.execute({
      label: `Snap ${T} cuts to ${S} BPM beats`,
      apply: () => P
    }), this.publishedRevision = _;
    const D = {
      detectedBeats: g,
      estimatedBpm: S,
      snappedCuts: T,
      elapsedMs: f,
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
    const t = this.getAuthoritativeProject(), o = Jt(t);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = vo[0], i = t.assetReferences && t.assetReferences.length > 0 ? t.assetReferences : [...n.assets], a = t.consistencyLocks && t.consistencyLocks.length > 0 ? t.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
      assets: i,
      locks: a,
      target: { clipId: o.id },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), l = e?.trim() || (typeof o.metadata?.visualSummary == "string" ? o.metadata.visualSummary : o.name), d = c.pack.promptConstraintBlock ? `${l}
${c.pack.promptConstraintBlock}` : l, m = `take_locked_${o.id}_${this.publishedRevision + 1}`, u = {
      id: m,
      clipId: o.id,
      batchId: t.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${o.name}`,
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
    }, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${o.id}`,
      apply: (S) => ({
        ...S,
        revision: g,
        assetReferences: i,
        consistencyLocks: a,
        tracks: S.tracks.map((f) => ({
          ...f,
          clips: f.clips.map(
            (v) => v.id !== o.id ? v : {
              ...v,
              takes: [...v.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: o.id,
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
    const t = this.connectorRegistry.register(e);
    return this.emit(), t;
  }
  registerAiProviderConnector(e) {
    const t = dc(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  registerDccBridgeConnector(e) {
    const t = uc(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  async checkConnectorHealth(e) {
    const t = await this.connectorRegistry.healthCheckAll(e), o = t.reports[Sn];
    if (o) {
      const n = o.diagnostics.hostStatus, i = o.diagnostics.platform, a = o.diagnostics.version, c = o.diagnostics.aerenderPath, l = o.diagnostics.remoteNodeHealthy, d = n === "ready" || n === "not_installed" || n === "binary_not_executable" || n === "unsupported_platform" ? n : this.aeHostDiagnostics.status;
      this.aeHostDiagnostics = {
        ...this.aeHostDiagnostics,
        status: d,
        platform: typeof i == "string" ? i : this.aeHostDiagnostics.platform,
        version: typeof a == "string" ? a : null,
        aerenderPath: typeof c == "string" ? c : null,
        remoteNodeHealthy: !!l,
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
  async submitAiGenerationBatch(e, t, o = {}) {
    const n = this.getAuthoritativeProject(), i = o.targetClipId !== void 0 ? o.targetClipId : n.selectedClipId ?? null, a = o.targetTrackId ?? n.tracks.find((g) => g.clips.some((S) => S.id === i))?.id ?? n.tracks.find((g) => g.kind === "video")?.id, l = await new Or({
      registry: this.connectorRegistry
    }).dispatchBatch({
      projectId: n.id,
      request: e,
      providers: t,
      ...a ? { targetTrackId: a } : {},
      ...i ? { targetClipId: i } : {},
      mockMode: o.mockMode,
      allowMockFallback: o.allowMockFallback ?? !0,
      timeoutMs: o.timeoutMs
    }), d = [], m = {
      ...this.aiVariantTelemetry
    };
    for (const g of l.results) {
      const S = `take_${g.variant.id}`;
      if (m[g.variant.id] = {
        isMock: g.isMock,
        takeId: S,
        ...g.resolution ? {
          resolution: `${g.resolution.width}x${g.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: g.fallbackUsed
      }, g.variant.status === "succeeded" && i) {
        const f = Dr(g, l.batch, {
          takeId: S
        });
        d.push(
          $r({
            take: f,
            targetClipId: i,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${t.join(", ")})`,
      apply: (g) => ({
        ...g,
        revision: u,
        generationBatches: [l.batch, ...g.generationBatches],
        tracks: i && d.length > 0 ? g.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (f) => f.id !== i ? f : {
              ...f,
              takes: [...f.takes, ...d]
            }
          )
        })) : g.tracks
      })
    }), this.publishedRevision = u, this.aiVariantTelemetry = m, this.lastTimelineError = null, this.emit(), l;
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
    return Lr({
      template: e,
      hostDiscovery: kc(this.aeHostDiagnostics),
      preferredMode: t.preferredMode,
      allowAiVfxFallback: t.allowAiVfxFallback,
      hasNativeFallbackMapping: t.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, t, o = {}) {
    const n = this.getAuthoritativeProject(), i = typeof t == "string" ? Pc(t, n) : t;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(t)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Sn,
        {
          operation: "render",
          template: i,
          params: o.params ?? this.aeParamValues,
          preferredMode: o.preferredMode,
          allowAiVfxFallback: o.allowAiVfxFallback,
          hasNativeFallbackMapping: o.hasNativeFallbackMapping,
          fallbackNativeTemplateId: o.fallbackNativeTemplateId,
          width: n.settings.width,
          height: n.settings.height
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
    const t = this.getAuthoritativeProject(), o = jr({
      ...e,
      project: t
    });
    if (!o.ok || !o.applied)
      return o;
    const n = this.allocateNextRevision(), i = {
      ...o.project,
      revision: n,
      tracks: o.project.tracks.map(
        (a) => a.id !== o.trackId ? a : {
          ...a,
          clips: a.clips.map(
            (c) => c.id !== o.clipId ? c : {
              ...c,
              metadata: {
                ...c.metadata ?? {},
                aeBridgeSchemaVersion: Sc
              }
            }
          )
        }
      )
    };
    return this.history.execute({
      label: `AE round-trip ${o.provenance.compId} onto ${o.clipId}`,
      apply: () => i
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...o,
      project: i
    };
  }
  // ---------------------------------------------------------------------------
  // Timeline Engine Operations (OVS-3)
  // ---------------------------------------------------------------------------
  runTimelineMutation(e, t) {
    const o = this.getAuthoritativeProject();
    let n;
    try {
      n = t(o);
    } catch (c) {
      if (c instanceof Nt)
        return this.lastTimelineError = c.message, this.emit(), !1;
      throw c;
    }
    if (n.revision === o.revision)
      return !1;
    const i = this.allocateNextRevision(), a = {
      ...n,
      revision: i
    };
    return this.history.execute({
      label: e,
      apply: () => a
    }), this.publishedRevision = i, a.selectedClipId !== o.selectedClipId && (this.selectedClipId = a.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), !0;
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
    const o = this.allocateNextRevision();
    this.playhead = t, this.publishedRevision = o, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (t) => es(t, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (t) => es(t, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (t) => es(t, e, "locked")
    );
  }
  promoteTake(e, t) {
    return this.runTimelineMutation(
      `Promote take ${t} on ${e}`,
      (o) => Hn(o, e, t)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (t) => bc(t, e));
  }
  addFalTakeCandidates(e, t) {
    return this.runTimelineMutation("添加生成候选", (o) => Ic(o, e, t));
  }
  adoptFalTake(e) {
    const t = this.runTimelineMutation("采用到主轨 V1", (o) => Cc(o, e));
    if (t) {
      const o = Jt(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return t;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (t) => ps(t, e, t.playhead)
    );
  }
  splitClipAtFrame(e, t) {
    const o = this.history.current.settings.fps, n = Math.max(0, Math.round(t));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => ps(i, e, ae(n, o))
    );
  }
  addVideoTrack() {
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((d) => d.kind === "video").length + 1;
    let n = `trk_v${o}`, i = o;
    for (; e.tracks.some((d) => d.id === n); )
      i += 1, n = `trk_v${i}`;
    const a = {
      id: n,
      name: `V${o} 叠加画面`,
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
    const e = this.getAuthoritativeProject(), o = e.tracks.filter((d) => d.kind === "audio").length + 1;
    let n = `trk_a${o}`, i = o;
    for (; e.tracks.some((d) => d.id === n); )
      i += 1, n = `trk_a${i}`;
    const a = {
      id: n,
      name: `A${o} 辅助音频`,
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
  insertMediaClip(e, t) {
    return this.runTimelineMutation(
      `Insert media ${t.label} onto ${e}`,
      (o) => {
        const n = o.settings.fps, i = o.tracks.find((f) => f.id === e);
        if (!i)
          throw new Nt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new Nt(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && t.kind !== "audio")
          throw new Nt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && t.kind === "audio")
          throw new Nt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * n)),
          Math.round(t.durationFrames)
        );
        let c = Math.max(0, Math.round(t.atFrame)), l = o;
        if (t.mode === "append") {
          let f = 0;
          for (const v of i.clips)
            f = Math.max(
              f,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          c = f;
        } else (i.kind === "video" || i.kind === "subtitle") && i.clips.some((v) => {
          const T = v.timelineStart.value, _ = T + v.sourceRange.duration.value;
          return T < c + a && _ > c;
        }) && (l = {
          ...o,
          tracks: o.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((T) => T.timelineStart.value + T.sourceRange.duration.value > c ? {
                ...T,
                timelineStart: ae(
                  T.timelineStart.value + a,
                  n
                )
              } : T)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const f of l.tracks)
          for (const v of f.clips) d.add(v.id);
        const m = `clip_bin_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = m, g = 2;
        for (; d.has(u); )
          u = `${m}_${g}`, g += 1;
        const S = {
          id: u,
          name: t.label,
          sourceRange: _e(
            ae(0, n),
            ae(a, n)
          ),
          timelineStart: ae(c, n),
          mediaRef: {
            uri: `ovs://media/${t.mediaAssetId}`,
            kind: t.kind,
            availableRange: _e(
              ae(0, n),
              ae(a, n)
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
            mediaAssetId: t.mediaAssetId,
            mediaDurationFrames: a
          }
        };
        return Yt(l, e, S);
      }
    );
  }
  moveClip(e, t, o, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${t}@${o.value}`,
      (i) => Ln(i, e, t, o, n)
    );
  }
  trimClip(e, t, o) {
    return this.runTimelineMutation(
      `Trim ${t} of ${e} by ${o.value}`,
      (n) => So(n, e, t, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (t) => Fr(t, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (t) => Ur(t, e)
    );
  }
  upsertSubtitleCue(e, t, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${t}`,
      (n) => Hr(n, e, t, o)
    );
  }
  deleteSubtitleCue(e, t, o) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${o} on ${t}`,
      (n) => Gr(n, e, t, o)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, t, o) {
    const n = ma.parse(o), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
      (d) => d.id === t && d.kind === "color_grade"
    );
    if (!a || !c || c.kind !== "color_grade")
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `Update color grade on ${t}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (u) => u.id === t && u.kind === "color_grade" ? { ...u, params: n } : u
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
  setClipTransition(e, t, o) {
    if (!this.history.current.tracks.flatMap((l) => l.clips).find((l) => l.id === e)) return !1;
    const a = o ? Nn.parse(o) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${t} transition (${a.presetId}) on ${e}` : `Clear ${t} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((m) => {
            if (m.id !== e) return m;
            const u = { ...m };
            return t === "in" ? a ? u.transitionIn = a : delete u.transitionIn : a ? u.transitionOut = a : delete u.transitionOut, u;
          })
        }))
      })
    }), this.publishedRevision = c, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated `Anime.js v4` commercial motion graphic template
   * onto a clip's metadata for real-time Straight-Alpha preview & export.
   */
  applyCommercialMotionTemplate(e, t, o) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = jn.parse(t), c = Un(a), l = Fn.parse({
      ...c.defaultParams,
      ...o ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((g) => g.id !== e ? g : {
            ...g,
            metadata: {
              ...g.metadata ?? {},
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
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.metadata?.commercialMotion) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear commercial motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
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
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a strict Zod-validated 3D Motion & Postprocessing scene (`clip.motion3D` +
   * `clip.postprocessing`) onto a clip with full undo/redo history support.
   */
  applyMotion3DScene(e, t) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = En.parse(t), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply 3D motion preset (${i.presetId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            motion3D: i,
            postprocessing: i.postprocessing
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMotion3DScene(e) {
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.motion3D && !o.postprocessing)
      return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear 3D motion scene on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.motion3D, delete l.postprocessing, l;
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Item #809 Phase C: Attaches a strict Zod-validated declarative math/formula/architecture
   * explainer scene (`clip.mathExplainer`) onto a clip with full undo/redo history support.
   */
  applyMathExplainerScene(e, t) {
    if (!this.history.current.tracks.flatMap((c) => c.clips).find((c) => c.id === e)) return !1;
    const i = ga.parse(t), a = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply math explainer (${i.templateId}) on ${e}`,
      apply: (c) => ({
        ...c,
        revision: a,
        tracks: c.tracks.map((l) => ({
          ...l,
          clips: l.clips.map((d) => d.id !== e ? d : {
            ...d,
            mathExplainer: i
          })
        }))
      })
    }), this.publishedRevision = a, this.lastTimelineError = null, this.emit(), !0;
  }
  clearMathExplainerScene(e) {
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.mathExplainer)
      return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear math explainer on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
          ...a,
          clips: a.clips.map((c) => {
            if (c.id !== e) return c;
            const l = { ...c };
            return delete l.mathExplainer, l;
          })
        }))
      })
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  /**
   * Attaches a Zod-validated programmatic generator template (`Motion Canvas` MIT)
   * onto a clip's metadata for deterministic Straight-Alpha preview & FFmpeg export.
   */
  applyProgrammaticMotionTemplate(e, t, o) {
    if (!this.history.current.tracks.flatMap((m) => m.clips).find((m) => m.id === e)) return !1;
    const a = fa.parse(t), c = Zr(a), l = va.parse({
      ...c.defaultParams,
      ...o ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (m) => ({
        ...m,
        revision: d,
        tracks: m.tracks.map((u) => ({
          ...u,
          clips: u.clips.map((g) => g.id !== e ? g : {
            ...g,
            metadata: {
              ...g.metadata ?? {},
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
    const o = this.history.current.tracks.flatMap((i) => i.clips).find((i) => i.id === e);
    if (!o || !o.metadata?.programmaticMotion) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `Clear programmatic motion template on ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        tracks: i.tracks.map((a) => ({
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
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), !0;
  }
  updateLut3d(e, t, o, n) {
    const i = Math.min(
      1,
      Math.max(0, Number.isFinite(n) ? n : 1)
    ), a = this.history.current, c = a.nodeGraphs.find((u) => u.id === e), l = c?.nodes.find((u) => u.id === t && u.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = o !== null && !a.luts.some((u) => u.id === o) ? os.find((u) => u.id === o) : void 0;
    if (o !== null && !a.luts.some((u) => u.id === o) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${t}`,
      apply: (u) => ({
        ...u,
        revision: m,
        luts: d && !u.luts.some((g) => g.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (S) => S.id === t && S.kind === "lut_3d" ? {
                ...S,
                params: { lutId: o, intensity: i }
              } : S
            )
          }
        )
      })
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), !0;
  }
  toggleNodeEnabled(e, t, o) {
    const i = this.history.current.nodeGraphs.find((d) => d.id === e), a = i?.nodes.find((d) => d.id === t);
    if (!i || !a)
      return !1;
    const c = o ?? !a.enabled;
    if (c === a.enabled)
      return !1;
    const l = this.allocateNextRevision();
    return this.history.execute({
      label: `${c ? "Enable" : "Bypass"} pass ${t}`,
      apply: (d) => ({
        ...d,
        revision: l,
        nodeGraphs: d.nodeGraphs.map(
          (m) => m.id !== e ? m : {
            ...m,
            nodes: m.nodes.map(
              (u) => u.id === t ? { ...u, enabled: c } : u
            )
          }
        )
      })
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Export & Conform Interop (OVS-6)
  // ---------------------------------------------------------------------------
  buildExportPreview(e, t = {}) {
    return hs(this.getAuthoritativeProject(), e, {
      ...t,
      provider: this.exportProvider
    });
  }
  planExport(e, t = {}) {
    const o = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${o.exportManifests.length + 1}`, a = qr(
      { ...o, revision: n },
      e,
      {
        ...t,
        id: i,
        provider: this.exportProvider
      }
    ), c = hs(
      {
        ...o,
        revision: n,
        exportManifests: [...o.exportManifests, a]
      },
      e,
      {
        ...t,
        provider: this.exportProvider
      }
    );
    return this.history.execute({
      label: `Queue ${e.toUpperCase()} export plan`,
      apply: (l) => ({
        ...l,
        revision: n,
        exportManifests: [...l.exportManifests, a]
      })
    }), this.publishedRevision = n, this.lastExportPreview = c, this.exportStatusMessage = e === "local-render" ? `已生成离线导出方案（${c.fileName}）。` : `Validated ${e.toUpperCase()} export (${i} · ${c.fileName}).`, this.lastTimelineError = null, this.emit(), a;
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
    const o = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `重命名项目为「${t}」`,
      apply: (i) => ({
        ...i,
        name: t,
        revision: o,
        updatedAt: n
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  proposeBotPatch(e) {
    const t = this.getAuthoritativeProject(), o = ya(t, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const i = o.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = Fe[c], d = {
      id: `act_${i.patchId}_${Date.now()}`,
      botId: i.authorBotId,
      role: c,
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      summaryZh: i.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: i.patchId
    }, m = {
      botId: i.authorBotId,
      role: c,
      displayNameZh: l.displayNameZh,
      colorHex: l.colorHex,
      status: "waiting_approval",
      targetAnchor: i.targetAnchor ?? l.defaultAnchor,
      actionBubbleZh: i.summaryZh ?? "等待创作者确认采纳",
      progressPct: 100,
      updatedAtIso: a,
      ttlMs: 8e3
    }, u = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (g) => {
        const S = (g.pendingBotPatches ?? []).filter(
          (T) => T.patchId !== i.patchId
        ), f = (g.botPresence ?? []).filter(
          (T) => T.botId !== m.botId
        ), v = (g.botActions ?? []).slice(-49);
        return {
          ...g,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...S, i],
          botPresence: [...f, m],
          botActions: [...v, d],
          ...g.orcaConnection ? {
            orcaConnection: {
              ...g.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: a
            }
          } : {}
        };
      }
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), o;
  }
  acceptBotPatch(e) {
    const t = this.getAuthoritativeProject(), o = (t.pendingBotPatches ?? []).find(
      (S) => S.patchId === e
    );
    if (!o)
      return { ok: !1, error: `未找到提案 ${e}` };
    const n = (/* @__PURE__ */ new Date()).toISOString(), i = {
      ...o,
      mode: "human_confirmed_apply",
      expectedRevision: t.revision
    };
    let a;
    try {
      a = ba(t, i, {
        timestamp: n
      });
    } catch (S) {
      const f = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = f, this.emit(), { ok: !1, error: f };
    }
    const c = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", l = Fe[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: o.authorBotId,
      role: c,
      targetAnchor: o.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${o.summaryZh ?? l.displayNameZh}`,
      timestampIso: n,
      proposalId: e
    }, m = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], g = {
      ...a,
      revision: m,
      updatedAt: n,
      botPresence: (a.botPresence ?? []).map(
        (S) => S.botId === o.authorBotId ? {
          ...S,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : S
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: u.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: n
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${o.summaryZh ?? e}`,
      apply: () => g
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), { ok: !0 };
  }
  rejectBotPatch(e) {
    if (!(this.getAuthoritativeProject().pendingBotPatches ?? []).some((i) => i.patchId === e))
      return !1;
    const o = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `忽略 Bot 提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: o,
        updatedAt: n,
        pendingBotPatches: (i.pendingBotPatches ?? []).filter(
          (a) => a.patchId !== e
        )
      })
    }), this.publishedRevision = o, this.lastTimelineError = null, this.emit(), !0;
  }
  retryBotPatch(e) {
    const t = this.getAuthoritativeProject(), o = (t.pendingBotPatches ?? []).find(
      (l) => l.patchId === e
    );
    if (!o) return null;
    const n = (/* @__PURE__ */ new Date()).toISOString(), i = `${o.patchId}_r${Date.now().toString(36).slice(-3)}`, a = {
      ...o,
      patchId: i,
      expectedRevision: t.revision,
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
    }, c = this.allocateNextRevision();
    return this.history.execute({
      label: `重算 Bot 提案 ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        updatedAt: n,
        pendingBotPatches: [
          ...(l.pendingBotPatches ?? []).filter((d) => d.patchId !== e),
          a
        ]
      })
    }), this.publishedRevision = c, this.emit(), a;
  }
  setBotPresence(e, t) {
    const o = e.map(
      (c) => Ia.parse(c)
    ), n = t ? Ca.parse(t) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: n ? `Bot 动态：${n.summaryZh}` : "更新多 Bot 在线指针",
      apply: (c) => ({
        ...c,
        revision: i,
        updatedAt: a,
        botPresence: o,
        ...n ? {
          botActions: [
            ...(c.botActions ?? []).slice(-49),
            n
          ]
        } : {}
      })
    }), this.publishedRevision = i, this.emit();
  }
  setOrcaConnection(e, t = !0) {
    const o = this.getAuthoritativeProject(), n = o.orcaConnection ?? {
      hostMode: "web-standalone",
      orcaRuntimeDetected: !1,
      connectedBotNames: [],
      boundProjectPath: null,
      liveSyncPhase: "unbound"
    }, i = Sa.parse({
      ...n,
      ...e,
      lastSyncAtIso: e.lastSyncAtIso ?? (/* @__PURE__ */ new Date()).toISOString()
    }), a = this.allocateNextRevision(), c = (l) => l.id === o.id ? { ...l, revision: a, orcaConnection: {
      ...i,
      ...l.orcaConnection,
      ...e,
      lastSyncAtIso: i.lastSyncAtIso
    } } : l;
    t ? this.history.execute({ label: `更新 Orca 协同状态 (${i.liveSyncPhase})`, apply: c }) : this.history.patchSnapshots(c), this.publishedRevision = a, this.emit();
  }
  setGitHubBinding(e) {
    const t = ka.parse(e), o = this.allocateNextRevision();
    this.history.execute({
      label: `更新 GitHub 绑定状态 (${t.status})`,
      apply: (n) => ({
        ...n,
        revision: o,
        githubBinding: t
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
    const t = Date.now(), o = e?.templateId ?? "brand-15s-flagship", n = e?.promptZh ?? (o === "tech-unboxing-15s" ? "15 秒科技新品开箱快剪，高反差冷暖质感与重拍卡点" : o === "mood-color-demo" ? "15 秒情绪氛围短片调色演示，温暖胶片色调与轻柔人声混音" : "15 秒品牌旗舰大片，四角色多 Bot 实时协同分镜、调色、卡点与字幕");
    await this.runOneClickRoughCut({
      creativeBrief: n,
      assetPackId: "pack_orca_hardware_launch",
      voiceLanguage: "zh-CN",
      targetLufs: -14,
      lutId: o === "mood-color-demo" ? "lut_preset_film_matte" : "lut_preset_teal_orange",
      bpm: o === "tech-unboxing-15s" ? 128 : 120
    });
    const i = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = i.tracks.find((f) => f.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", m = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Fe["director-bot"].displayNameZh,
        colorHex: Fe["director-bot"].colorHex,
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
        displayNameZh: Fe["visual-grade-bot"].displayNameZh,
        colorHex: Fe["visual-grade-bot"].colorHex,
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
        displayNameZh: Fe["audio-beat-bot"].displayNameZh,
        colorHex: Fe["audio-beat-bot"].colorHex,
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
        displayNameZh: Fe["edit-export-bot"].displayNameZh,
        colorHex: Fe["edit-export-bot"].colorHex,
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
    ], g = this.allocateNextRevision(), S = [
      {
        patchId: "patch_demo_visual_grade",
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: g,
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
        expectedRevision: g,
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
        expectedRevision: g,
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
      apply: (f) => ({
        ...f,
        name: o === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : o === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: g,
        updatedAt: a,
        botPresence: m,
        botActions: [...(f.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: S
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - t,
      patchIds: S.map((f) => f.patchId),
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
    const o = t.toLowerCase();
    if (o.includes("github") || t.includes("提交") || t.includes("备份") || t.includes("分支") || o.includes("pr") || t.includes("评审") || o.includes("commit") || o.includes("push")) {
      const l = t.includes("分支") || o.includes("branch") ? "create_variant_branch" : o.includes("pr") || t.includes("评审") ? "open_review_pr" : t.includes("初始化") || t.includes("备份") ? "init_backup" : "commit_version";
      return {
        ok: !0,
        kind: "github_action",
        githubAction: l,
        summaryZh: `已交由字幕导出 Bot 发起 GitHub 同步动作（${l}）`
      };
    }
    const n = this.getAuthoritativeProject(), i = `patch_nl_${Date.now().toString(36)}`;
    let a;
    if (t.includes("暖") || t.includes("冷") || t.includes("亮") || t.includes("暗") || t.includes("调色") || t.includes("电影") || t.includes("对比") || t.includes("饱和") || o.includes("warm") || o.includes("cool") || o.includes("color") || o.includes("grade")) {
      const l = t.includes("冷") || o.includes("cool"), d = t.includes("亮") || o.includes("bright");
      a = {
        patchId: i,
        authorBotId: "visual-grade-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        gradeParams: {
          temperature: l ? -0.3 : 0.36,
          exposure: d ? 0.35 : 0.16,
          contrast: 1.15,
          saturation: 1.14,
          lutStrength: 0.85
        },
        summaryZh: `调色方案：${t}`,
        targetAnchor: "zone:preview"
      };
    } else if (t.includes("节拍") || t.includes("卡点") || t.includes("重拍") || t.includes("副歌") || t.includes("配音") || t.includes("人声") || t.includes("音频") || t.includes("背景") || o.includes("beat") || o.includes("audio") || o.includes("voice"))
      a = {
        patchId: i,
        authorBotId: "audio-beat-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
    else if (t.includes("字幕") || t.includes("标题") || t.includes("片头") || t.includes("片尾") || t.includes("模板") || o.includes("subtitle") || o.includes("caption") || o.includes("title"))
      a = {
        patchId: i,
        authorBotId: "edit-export-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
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
      const l = n.tracks.find((d) => d.kind === "video")?.clips[0] ?? null;
      a = {
        patchId: i,
        authorBotId: "director-bot",
        mode: "propose_only",
        expectedRevision: n.revision,
        timelineEdits: l ? [
          {
            action: "trim_clip",
            trackId: "V1",
            clipId: l.id,
            payload: { durationSec: 3.5 }
          }
        ] : [],
        summaryZh: `镜头节奏方案：${t}`,
        targetAnchor: l ? `clip:${l.id}` : "track:V1"
      };
    }
    const c = this.proposeBotPatch({
      schemaVersion: Pa,
      operation: "ovs_apply_bot_patch",
      actor: "human-workbench",
      applyMode: "propose_only",
      projectId: n.id,
      expectedRevision: n.revision,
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
    const t = e[e.length - 1];
    try {
      this.mergeExternalProjectDocumentInternal(t, {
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
    const t = wt.parse(e);
    if (this.humanTimelineDragging) {
      this.bufferedExternalSyncQueue.push(t);
      return;
    }
    this.mergeExternalProjectDocumentInternal(t, {
      preserveLocalTracks: !1
    });
  }
  mergeExternalProjectDocumentInternal(e, t) {
    const o = this.getAuthoritativeProject(), n = /* @__PURE__ */ new Map();
    for (const f of o.pendingBotPatches ?? [])
      n.set(f.patchId, f);
    for (const f of e.pendingBotPatches ?? [])
      n.set(f.patchId, f);
    const i = /* @__PURE__ */ new Map();
    for (const f of o.botPresence ?? [])
      i.set(f.botId, f);
    for (const f of e.botPresence ?? [])
      i.set(f.botId, f);
    const a = /* @__PURE__ */ new Map();
    for (const f of o.botActions ?? [])
      a.set(f.id, f);
    for (const f of e.botActions ?? [])
      a.set(f.id, f);
    const c = this.adoptedExternalProposalIds.get(o.id), l = new Map(
      (o.pendingTimelineProposals ?? []).map((f) => [f.proposalId, f])
    );
    for (const f of e.pendingTimelineProposals ?? [])
      c?.has(f.proposalId) || l.set(f.proposalId, f);
    const d = new Map(
      (o.pendingNeedsMeCards ?? []).map((f) => [f.decisionId, f])
    );
    for (const f of e.pendingNeedsMeCards ?? [])
      d.set(f.decisionId, f);
    const m = t.preserveLocalTracks ? o.tracks : e.tracks.map((f) => {
      const v = o.tracks.find((P) => P.id === f.id);
      if (!v) return f;
      const T = new Set(f.clips.map((P) => P.id)), _ = v.clips.filter(
        (P) => !T.has(P.id)
      );
      return _.length === 0 ? f : {
        ...f,
        clips: [...f.clips, ..._]
      };
    }), u = Math.max(e.revision, this.publishedRevision) + 1, g = wt.parse({
      ...t.preserveLocalTracks ? o : e,
      revision: u,
      tracks: m,
      botPresence: Array.from(i.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(n.values()),
      pendingTimelineProposals: Array.from(l.values()),
      pendingNeedsMeCards: Array.from(d.values()),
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
    if (!this.hasMeaningfulExternalSyncDiff(o, g)) {
      t.preserveLocalTracks || (this.liveProjectBaseline = g), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(o, g) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${u}`,
      apply: () => g
    }) : this.history.patchSnapshots((f) => f === o ? g : f), this.publishedRevision = u, this.lastTimelineError = null, t.preserveLocalTracks || (this.liveProjectBaseline = g, this.projectLoadEpoch++, this.projectChatEpoch++);
    const S = ts(o, g);
    S && this.choreographer.startChoreography(S, void 0, !1), this.syncChoreographerLiveState(g), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Ta(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const t = this.getAuthoritativeProject(), o = Ma(t, e);
    return o.ok && (this.history.execute({
      label: `收到时间线提案：${o.proposal.actionBubbleZh}`,
      apply: () => ({
        ...o.project,
        revision: this.publishedRevision
      })
    }), this.lastTimelineError = null, this.emit()), o;
  }
  applyTimelineEditProposal(e, t = "human-workbench") {
    const o = this.getAuthoritativeProject(), n = typeof t == "string" ? { actor: t, needsMeApproved: !1 } : {
      actor: t.actor ?? "human-workbench",
      needsMeApproved: t.needsMeApproved ?? !1,
      approvedDecisionId: t.approvedDecisionId
    }, i = Ra(o, {
      proposalId: e,
      expectedRevision: o.revision,
      actor: n.actor,
      needsMeApproved: n.needsMeApproved,
      ...n.approvedDecisionId !== void 0 ? { approvedDecisionId: n.approvedDecisionId } : {}
    });
    if (!i.ok)
      return this.lastTimelineError = i.messageZh, this.emit(), i;
    const a = this.allocateNextRevision(), c = {
      ...i.project,
      revision: a
    };
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = a;
    let l = this.adoptedExternalProposalIds.get(o.id);
    return l || (l = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(o.id, l)), l.add(e), c.selectedClipId !== o.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...i,
      appliedRevision: a,
      project: c
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const t = this.adoptedExternalProposalIds.get(e.id), o = [...e.pendingTimelineProposals ?? []];
    for (const n of o)
      t?.has(n.proposalId) || n.requiresNeedsMe || n.appliedToMainTrack || n.operations.some((i) => i.op === "ripple_delete_clip") || this.applyTimelineEditProposal(n.proposalId, {
        actor: "human-workbench"
      });
  }
  rejectTimelineEditProposal(e) {
    const o = (this.getAuthoritativeProject().pendingTimelineProposals ?? []).find(
      (i) => i.proposalId === e
    );
    if (!o) return !1;
    const n = this.allocateNextRevision();
    return this.history.execute({
      label: `取消时间线提案 ${e}`,
      apply: (i) => ({
        ...i,
        revision: n,
        pendingTimelineProposals: (i.pendingTimelineProposals ?? []).filter(
          (a) => a.proposalId !== e
        ),
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== o.needsMeDecisionId && a.pausedNodeId !== e
        )
      })
    }), this.publishedRevision = n, this.emit(), !0;
  }
  // ---------------------------------------------------------------------------
  // Phase 2.2 Outcome-Optimal Conflict Resolver, Execution Cost Control & NeedsMe
  // (Standard PRD v1.2.1 Modules 4.6 & 4.7)
  // ---------------------------------------------------------------------------
  setExecutionPermissionMode(e, t) {
    const o = xa.parse(e), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    if (this.history.execute({
      label: {
        plan_only: "切换为仅计划（提案确认）",
        ask_before_generating: "切换为生成前先询问（默认）",
        auto_execute: "切换为全自动连续执行",
        generate_without_asking: "切换为全自动连续执行"
      }[o],
      apply: (m) => ({
        ...m,
        revision: n,
        updatedAt: i,
        permissionMode: o
      })
    }), this.publishedRevision = n, this.emit(), !(o === "generate_without_asking" || o === "auto_execute"))
      return t?.syncPermissionMode ? Promise.resolve(t.syncPermissionMode(o)).then(() => {
      }) : Promise.resolve();
    const c = this.getAuthoritativeProject().id, l = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(c, l)) return !1;
        const g = this.getAuthoritativeProject().permissionMode;
        return g === "generate_without_asking" || g === "auto_execute";
      };
      if (!m() || (t?.syncPermissionMode && await Promise.resolve(t.syncPermissionMode(o)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const u = [...this.getCollaborationRoom().messages];
      for (const g of u) {
        if (!m()) break;
        const S = this.getCollaborationRoom().messages.find(
          (_) => _.messageId === g.messageId
        ), f = S?.turnTrace?.actionExecution;
        if (!S || !f) continue;
        if ((f.pendingMediaAuthorizations?.length ?? 0) > 0 && (t?.prepareMedia || t?.confirmMedia && t?.probeMedia) && await this.drainPendingMediaAuthorizationsForMessage(
          S.messageId,
          t,
          m
        ), !m()) break;
        const v = this.getCollaborationRoom().messages.find(
          (_) => _.messageId === g.messageId
        ), T = v?.turnTrace?.actionExecution;
        if (v && T?.pendingActions && We(T) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(c, T.batchKey),
          v
        ) && (!T.pendingActions.some(
          (P) => P.type === "import_local_media"
        ) || t?.importMedia || t?.prepareMedia))
          try {
            await this.applyChatActions(
              v,
              T,
              T.pendingActions,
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
  async drainPendingMediaAuthorizationsForMessage(e, t, o) {
    const n = this.getAuthoritativeProject(), i = n.collaborationRoom?.messages.find((l) => l.messageId === e), a = i?.turnTrace?.actionExecution;
    if (!i || !a || !a.pendingMediaAuthorizations?.length) return;
    const c = this.collectMessageBatchLockKeys(n.id, i, a.batchKey);
    if (this.tryAcquireBatchLocks(c))
      try {
        const l = [...a.pendingMediaAuthorizations ?? []];
        for (const d of l) {
          if (!o()) break;
          const m = this.findConvergedCollaborationMessage(e, i.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((f) => f.messageId === e), u = m?.turnTrace?.actionExecution;
          if (!m || !u || !u.pendingMediaAuthorizations?.some((f) => f.requestId === d.requestId))
            continue;
          const g = {
            type: "import_local_media",
            filePath: d.filePath,
            targetTrack: d.targetTrack,
            startFrame: d.startFrame,
            startSec: d.startSec,
            title: d.title,
            ...d.replaceTrack !== void 0 ? { replaceTrack: d.replaceTrack } : {}
          }, S = (f, v = !0) => {
            const T = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? T.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, P = _.turnTrace?.actionExecution ?? u, D = v ? (P.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : P.pendingMediaAuthorizations ?? [], B = (P.pendingActions?.length ?? 0) + D.length;
            this.commitChatActions(T, _, {
              ...P,
              pendingMediaAuthorizations: D,
              proposalCount: B,
              skippedCount: P.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...P.warnings ?? [], f])],
              status: P.appliedCount > 0 ? "applied" : B > 0 ? "proposed" : "skipped"
            });
          };
          try {
            if (t.prepareMedia) {
              const f = await t.prepareMedia(g, u.batchKey).catch((v) => ({
                error: v instanceof Error ? v.message : "无法核验本机素材。"
              }));
              if (!o()) break;
              if ("error" in f) {
                S(f.error, !0);
                continue;
              }
              if ("ready" in f && f.ready && t.importMedia) {
                const v = await t.importMedia(f.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
                if (!o()) break;
                if (!v.ok) {
                  S(v.error, !0);
                  continue;
                }
                const T = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? T.collaborationRoom?.messages.find((p) => p.messageId === m.messageId) ?? m, P = _.turnTrace?.actionExecution ?? u;
                if (!P.pendingMediaAuthorizations?.some((p) => p.requestId === d.requestId))
                  continue;
                const D = ns(
                  T,
                  [{ action: { ...g, filePath: f.filePath }, media: v.media }],
                  d.requestId
                ), B = ot(D.project);
                if (!D.appliedCount || !B.valid) {
                  S(
                    D.warnings[0] ?? B.issues[0]?.message ?? "无法插入目标轨道。",
                    !0
                  );
                  continue;
                }
                const H = (P.pendingMediaAuthorizations ?? []).filter(
                  (p) => p.requestId !== d.requestId
                ), $ = (P.pendingActions?.length ?? 0) + H.length;
                this.commitChatActions(D.project, _, {
                  ...P,
                  pendingMediaAuthorizations: H,
                  proposalCount: $,
                  appliedCount: P.appliedCount + D.appliedCount,
                  summaryZh: D.summaryZh,
                  status: "applied"
                });
                continue;
              }
            }
            t.confirmMedia && t.probeMedia && await this.applySinglePendingMedia(
              m.messageId,
              d.requestId,
              !1,
              t.confirmMedia,
              t.prepareMedia,
              t.probeMedia,
              o
            );
          } catch (f) {
            o() && S(f instanceof Error ? f.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(c);
      }
  }
  recordExternalGenerationCost(e) {
    if (this.history.current.costLedger?.some((o) => o.entryId === e.entryId)) return;
    const t = this.allocateNextRevision();
    this.history.execute({
      label: "记录云端生成费用",
      apply: (o) => ({
        ...o,
        revision: t,
        updatedAt: e.createdAtIso,
        costLedger: [...o.costLedger ?? [], e],
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, ln(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = t, this.emit();
  }
  updateBudgetGuard(e) {
    const t = this.getAuthoritativeProject(), o = _a.parse({
      ...t.budgetGuard ?? Aa,
      ...e,
      autoFallbackToAskOnCap: !0
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新预算上限 ($${o.runCostCapUsd.toFixed(2)} / $${o.projectCostCapUsd.toFixed(2)} / $${o.cycleCostCapUsd.toFixed(2)})`,
      apply: (a) => ({
        ...a,
        revision: n,
        updatedAt: i,
        budgetGuard: o
      })
    }), this.publishedRevision = n, this.emit(), o;
  }
  updateModelPoolConfig(e) {
    const t = this.getAuthoritativeProject(), o = Ba.parse({
      ...t.modelPoolConfig ?? ds,
      ...e,
      localMotionGraphicAlwaysOn: !0
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: `更新模型池配置（已勾选 ${o.enabledModelIds.length} 个云端模型）`,
      apply: (a) => ({
        ...a,
        revision: n,
        updatedAt: i,
        modelPoolConfig: o
      })
    }), this.publishedRevision = n, this.emit(), o;
  }
  /**
   * Runs a deterministic 4-shot semantic routing preview (`TC-35`) showing
   * 3 local Motion Graphic / AE shots (`$0.00`) + 1 photoreal hero shot from
   * the user's checked `fal` model pool.
   */
  previewShotModelRouting(e = !0) {
    const o = this.getAuthoritativeProject().modelPoolConfig ?? ds;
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
      (i) => Ea({
        ...i,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const t = this.getAuthoritativeProject(), o = wa.parse({
      ...t.autoApprovePolicy ?? Na,
      ...e
    }), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.execute({
      label: o.mode === "manual_only" ? "冲突审批策略：人工审批（默认）" : "冲突审批策略：授权仲裁自动合入",
      apply: (a) => ({
        ...a,
        revision: n,
        updatedAt: i,
        autoApprovePolicy: o
      })
    }), this.publishedRevision = n, this.emit(), o;
  }
  planExecution(e) {
    const t = this.getAuthoritativeProject(), o = Oa(t, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const n = o.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = wt.parse({
        ...t,
        revision: i,
        updatedAt: a,
        pendingNeedsMeCards: [
          ...(t.pendingNeedsMeCards ?? []).filter(
            (l) => l.decisionId !== n.decisionId && l.planId !== o.proposal.planId
          ),
          n
        ]
      });
      return this.activeExecutionPlan = {
        ...o.proposal,
        baseRevision: i
      }, this.history.execute({
        label: `生成前成本预算评估 (${o.proposal.planId})`,
        apply: () => c
      }), this.publishedRevision = i, this.emit(), {
        ...o,
        proposal: this.activeExecutionPlan
      };
    }
    return this.emit(), o;
  }
  approveExecutionPlan(e) {
    const t = this.getAuthoritativeProject(), o = dn(t, e), n = (/* @__PURE__ */ new Date()).toISOString();
    if (!o.ok) {
      if (o.replannedProposal && (this.activeExecutionPlan = o.replannedProposal), o.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${o.code})`,
          apply: (g) => ({
            ...g,
            revision: u,
            updatedAt: n,
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (S) => S.planId !== e.plan.planId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = u;
      }
      return this.emit(), o;
    }
    if (o.cancelled) {
      this.activeExecutionPlan = null;
      const u = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (g) => ({
          ...g,
          revision: u,
          updatedAt: n,
          pendingNeedsMeCards: (g.pendingNeedsMeCards ?? []).filter(
            (S) => S.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = u, this.emit(), o;
    }
    const i = this.allocateNextRevision(), a = {
      ...t,
      revision: i,
      updatedAt: n,
      ...o.updatedBudgetGuard ? { budgetGuard: o.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (t.pendingNeedsMeCards ?? []).filter(
        (u) => u.planId !== e.plan.planId
      )
    }, c = {
      ...o.approvedPlan,
      baseRevision: i
    }, l = dn(a, {
      plan: c,
      action: "approve_plan",
      timestampIso: n
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, m = l.ok && !l.cancelled ? l.approvalToken : o.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = m, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = i, this.emit(), {
      ...o,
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
    const t = this.executionRequests, o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
    return this.executeActivePlan(async (i) => {
      if (i.routeTier !== "external_paid_hero") return { ok: !0, actualCostUsd: 0 };
      const a = o.get(i.stepId) ?? e(i, t.find((d) => d.stepId === i.stepId));
      o.set(i.stepId, a);
      const { result: c, ledger: l } = await a;
      return l && n.set(i.stepId, l), c;
    }, n);
  }
  async executeActivePlan(e, t) {
    if (!this.activeExecutionPlan) return null;
    const o = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await Da(n, o, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== n.id) return i;
    const a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const u of n.stepFingerprintCache ?? [])
      l.set(u.fingerprintSha256, u);
    for (const u of i.newCacheEntries)
      l.set(u.fingerprintSha256, u);
    const d = (n.pendingNeedsMeCards ?? []).filter(
      (u) => u.planId !== o.planId
    ), m = i.needsMeCard ? [...d, i.needsMeCard] : d;
    return this.history.execute({
      label: i.ok ? `完成生成执行（花费 $${i.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${i.haltedReasonCode ?? "PAUSED"})`,
      apply: (u) => ({
        ...u,
        revision: a,
        updatedAt: c,
        permissionMode: i.nextPermissionMode,
        costLedger: [...u.costLedger ?? [], ...i.newLedgerEntries.map((g) => t?.get(g.stepId) ?? g)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            ln(u.costLedger)
          ) + i.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: m
      })
    }), this.publishedRevision = a, i.ok && (this.activeExecutionPlan = null), this.emit(), i;
  }
  /**
   * Deterministic interactive demo: seeds Clips #1/#2/#4 + audio in SHA-256
   * fingerprint cache (`CACHED $0.00`), then plans partial rerun where only
   * edited Clip #3 Hero Shot (`$0.38`) + Local Grade (`$0.00`) run.
   */
  runDemoCostApprovalScenario() {
    const e = this.getAuthoritativeProject(), t = (/* @__PURE__ */ new Date()).toISOString(), o = [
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
        cachedAtIso: t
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
        cachedAtIso: t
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
        cachedAtIso: t
      }
    ], n = this.allocateNextRevision();
    return this.history.execute({
      label: "写入已完成片段指纹缓存",
      apply: (i) => ({
        ...i,
        revision: n,
        updatedAt: t,
        permissionMode: "ask_before_generating",
        stepFingerprintCache: o
      })
    }), this.publishedRevision = n, this.planExecution({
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
    const o = this.getAuthoritativeProject(), n = (o.conflictSessions ?? []).find(
      (u) => u.status === "open" || u.status === "escalated_manual"
    ), i = n && e.length === 1 ? $a(o, n, e[0], t) : La(o, e, t), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...i.session,
      baseRevision: a,
      sourcePatches: i.session.sourcePatches.map((u) => ({
        ...u,
        expectedRevision: a
      })),
      candidates: i.session.candidates.map((u) => ({
        ...u,
        patchPayload: {
          ...u.patchPayload,
          expectedRevision: a
        }
      }))
    }, d = [
      ...(o.conflictSessions ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      l
    ], m = [
      ...(o.pendingNeedsMeCards ?? []).filter(
        (u) => u.conflictId !== l.conflictId
      ),
      i.needsMeCard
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
      ...i,
      session: l
    };
  }
  /**
   * Deterministic interactive demo: 2 Bots (`visual-grade-bot` + `audio-beat-bot`)
   * concurrently edit `clip_hero` on disjoint paramGroups -> synthesizes
   * `hybrid_merged` candidate (`<= 300ms`), scores 4 axes, and opens NeedsMe card.
   */
  runDemoMultiBotConflictScenario() {
    const e = this.getAuthoritativeProject(), t = e.tracks.find((i) => i.kind === "video")?.clips[1]?.id ?? e.tracks.find((i) => i.kind === "video")?.clips[0]?.id ?? "clip_hero", o = {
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
    }, n = {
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
    return this.triggerMultiBotConflict([o, n], {
      conflictId: "conf_hero_grade_vs_beat"
    });
  }
  resolveConflict(e) {
    const t = this.getAuthoritativeProject(), o = ja(t, e);
    if (!o.ok) {
      if (o.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${o.code})`,
          apply: (m) => ({
            ...m,
            revision: l,
            updatedAt: d,
            conflictSessions: (m.conflictSessions ?? []).map(
              (u) => u.conflictId === e.conflictId && u.status !== "resolved" ? {
                ...u,
                baseRevision: l,
                sourcePatches: u.sourcePatches.map((g) => ({
                  ...g,
                  expectedRevision: l
                })),
                candidates: u.candidates.map((g) => ({
                  ...g,
                  patchPayload: {
                    ...g.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : u
            ),
            pendingNeedsMeCards: [
              ...(m.pendingNeedsMeCards ?? []).filter(
                (u) => u.conflictId !== e.conflictId
              ),
              o.needsMeCard
            ]
          })
        }), this.publishedRevision = l, this.emit();
      }
      return o;
    }
    const n = this.allocateNextRevision(), i = n === o.project.revision ? o.project.conflictAuditLog : (o.project.conflictAuditLog ?? []).map(
      (l) => l.auditId === o.auditRecord.auditId ? Object.freeze({ ...l, appliedRevision: n }) : l
    ), a = {
      ...o.project,
      revision: n,
      conflictAuditLog: i
    }, c = i?.[i.length - 1] ?? o.auditRecord;
    return this.history.execute({
      label: `解决多 Bot 冲突 (${o.chosenCandidate.origin})`,
      apply: () => a
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...o,
      auditRecord: c,
      project: a
    };
  }
  rollbackConflictResolution(e) {
    const t = this.getAuthoritativeProject(), o = Fa(t, e);
    if (!o.ok)
      return o;
    const n = this.allocateNextRevision(), i = {
      ...o.project,
      revision: n
    };
    return this.history.execute({
      label: `一键撤销冲突合入 (${e.auditId})`,
      apply: () => i
    }), this.publishedRevision = n, this.lastTimelineError = null, this.emit(), {
      ...o,
      project: i
    };
  }
  upsertPendingNeedsMeCard(e) {
    const t = Ua.parse(e), o = this.getAuthoritativeProject(), n = o.pendingNeedsMeCards ?? [], i = n.findIndex((m) => m.decisionId === t.decisionId), a = i >= 0 ? n.map((m, u) => u === i ? t : m) : [...n, t], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = o.id;
    this.history.patchSnapshots((m) => m.id !== d ? m : {
      ...m,
      revision: c,
      updatedAt: l,
      pendingNeedsMeCards: a
    }), this.publishedRevision = c, this.emit();
  }
  removePendingNeedsMeCard(e) {
    const t = this.getAuthoritativeProject();
    if (!(t.pendingNeedsMeCards ?? []).some((a) => a.decisionId === e))
      return;
    const o = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString(), i = t.id;
    this.history.patchSnapshots((a) => a.id !== i ? a : {
      ...a,
      revision: o,
      updatedAt: n,
      pendingNeedsMeCards: (a.pendingNeedsMeCards ?? []).filter(
        (c) => c.decisionId !== e
      )
    }), this.publishedRevision = o, this.emit();
  }
  dismissNeedsMeCard(e) {
    if (!(this.getAuthoritativeProject().pendingNeedsMeCards ?? []).some((i) => i.decisionId === e))
      return;
    const o = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
    this.history.execute({
      label: `关闭待决策提醒 (${e})`,
      apply: (i) => ({
        ...i,
        revision: o,
        updatedAt: n,
        pendingNeedsMeCards: (i.pendingNeedsMeCards ?? []).filter(
          (a) => a.decisionId !== e
        )
      })
    }), this.publishedRevision = o, this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.5 Dual-Carrier Collaboration Room & Default Lead Helpers (OVS-22)
  // ---------------------------------------------------------------------------
  getCollaborationRoom(e = []) {
    const t = this.getAuthoritativeProject();
    return t.collaborationRoom ? t.collaborationRoom : ct(
      e.length > 0 ? e : Ct(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, t) {
    const o = this.getAuthoritativeProject(), n = o.collaborationRoom ?? ct(
      Ct(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    ), i = {
      ...n,
      roomMode: t?.roomMode ?? n.roomMode,
      linkedBotIds: t?.linkedBotIds ? [...t.linkedBotIds] : n.linkedBotIds,
      defaultResponderBotId: e
    }, a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((l) => l.id === o.id ? {
      ...l,
      revision: a,
      updatedAt: c,
      defaultResponderBotId: e,
      linkedBotIds: i.linkedBotIds,
      collaborationRoom: {
        ...i,
        messages: l.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: l.collaborationRoom?.executedActionBatchKeys
      }
    } : l), this.publishedRevision = a, this.emit(), i;
  }
  syncDiscoveredStudioBots(e = []) {
    const t = Array.isArray(e) ? e : [];
    this.discoveredBots = t;
    const o = this.getAuthoritativeProject(), n = o.collaborationRoom, i = { ...ct(
      t,
      n?.messages,
      n?.defaultResponderBotId ?? o.defaultResponderBotId
    ), executedActionBatchKeys: n?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: c } = i, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((m) => m.id === o.id ? {
      ...m,
      revision: l,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: c,
      collaborationRoom: {
        ...i,
        messages: m.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: m.collaborationRoom?.executedActionBatchKeys
      }
    } : m), this.publishedRevision = l, this.emit(), i;
  }
  markTerminalHistoryPaired(e, t) {
    let o = this.pairedTerminalHistoryIds.get(e);
    o || (o = /* @__PURE__ */ new Set(), this.pairedTerminalHistoryIds.set(e, o)), o.add(t);
  }
  isTerminalHistoryMessagePaired(e, t) {
    return this.pairedTerminalHistoryIds.get(e)?.has(t) ?? !1;
  }
  recordMessageActionPayload(e, t, o) {
    if (!o) return;
    let n = this.messageActionPayloads.get(e);
    n || (n = /* @__PURE__ */ new Map(), this.messageActionPayloads.set(e, n)), n.set(t, o);
  }
  getMessageActionPayload(e, t, o) {
    const n = o?.get(t.messageId);
    if (n) return n;
    const i = this.messageActionPayloads.get(e)?.get(t.messageId);
    if (i) return i;
    const a = bo(t.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (t.senderType === "bot")
      return bo(mo(t.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, t, o, n = !1) {
    if (!ze(o) || o.senderType !== "bot")
      return;
    const i = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), a = at(o), c = o.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = n ? go(
      o.senderType,
      o.senderId,
      mo(o.content).displayText || o.content
    ) : void 0, m = t.filter((u) => {
      if (u.messageId === o.messageId || l?.has(u.messageId) || u.senderType !== "bot" || u.senderId !== o.senderId || rt(u) || ze(u) || !rs(u)) return !1;
      const g = u.turnTrace?.turnId;
      if (!!(g && !g.startsWith("side_") && !g.startsWith("msg_orca_history_"))) {
        if (g !== c) return !1;
      } else if (!qt(a, at(u)) || n && d && go(
        u.senderType,
        u.senderId,
        mo(u.content).displayText || u.content
      ) !== d)
        return !1;
      return (Date.parse(u.createdAtIso) || 0) >= i - It;
    });
    if (m.length !== 0)
      return m.find((u) => (Date.parse(u.createdAtIso) || 0) >= i) ?? m[0];
  }
  appendCollaborationMessages(e, t = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(t);
    const n = e.map((u) => bt.parse(u)), i = this.getCollaborationRoom(t), a = this.getAuthoritativeProject().id, c = [];
    for (const u of n) {
      if (ze(u) && u.turnTrace?.state === "working") {
        const g = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...i.messages, ...c],
          u
        );
        if (g) {
          this.markTerminalHistoryPaired(a, g.messageId), this.recordConvergedLinks(a, [{
            fromId: u.messageId,
            fromTurnId: u.turnTrace?.turnId,
            toId: g.messageId,
            toTurnId: g.turnTrace?.turnId,
            fromBatchKey: Ve(u),
            toBatchKey: Ve(g)
          }]);
          continue;
        }
      }
      c.push(u);
    }
    if (c.length === 0)
      return this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), this.getCollaborationRoom(t);
    const l = {
      ...i,
      messages: [...i.messages, ...c]
    }, d = this.allocateNextRevision(), m = (/* @__PURE__ */ new Date()).toISOString();
    return o ? this.history.execute({
      label: "追加协作消息",
      apply: (u) => ({
        ...u,
        revision: d,
        updatedAt: m,
        collaborationRoom: l
      })
    }) : this.history.patchSnapshots((u) => {
      if (u.id !== a) return u;
      const g = u.collaborationRoom ?? ct(t, [], u.defaultResponderBotId);
      return {
        ...u,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...g, messages: [...g.messages, ...c] }
      };
    }), this.publishedRevision = d, this.syncChoreographerLiveState(this.getAuthoritativeProject(), t), this.emit(), l;
  }
  setTeamLiveStatus(e) {
    JSON.stringify(this.teamLiveStatus) !== JSON.stringify(e) && (this.teamLiveStatus = e, this.syncChoreographerLiveState(), this.emit(!0));
  }
  findConvergedCollaborationMessage(e, t) {
    const o = this.getAuthoritativeProject().collaborationRoom;
    if (!o) return;
    const n = o.messages.find((l) => l.messageId === e);
    if (n) return n;
    const i = this.getAuthoritativeProject().id, a = this.convergedMessageTargets.get(i);
    if (!a) return;
    let c = a.get(e) ?? (t ? a.get(`turn:${t}`) : void 0);
    for (let l = 0; l < 4 && c; l += 1) {
      const d = o.messages.find((m) => m.messageId === c);
      if (d) return d;
      c = a.get(c);
    }
  }
  recordConvergedLinks(e, t) {
    if (t.length === 0) return;
    let o = this.convergedMessageTargets.get(e);
    o || (o = /* @__PURE__ */ new Map(), this.convergedMessageTargets.set(e, o));
    let n = this.convergedBatchAliases.get(e);
    n || (n = /* @__PURE__ */ new Map(), this.convergedBatchAliases.set(e, n));
    const i = (a, c) => {
      if (!a || !c || a === c) return;
      let l = n.get(a);
      l || (l = /* @__PURE__ */ new Set(), n.set(a, l)), l.add(c);
      let d = n.get(c);
      d || (d = /* @__PURE__ */ new Set(), n.set(c, d)), d.add(a);
    };
    for (const a of t)
      o.set(a.fromId, a.toId), a.fromTurnId && !a.fromTurnId.startsWith("side_") && !a.fromTurnId.startsWith("msg_orca_history_") && o.set(`turn:${a.fromTurnId}`, a.toId), i(a.fromBatchKey, a.toBatchKey);
  }
  collectConvergedBatchKeys(e, ...t) {
    const o = /* @__PURE__ */ new Set(), n = [];
    for (const a of t)
      a && !o.has(a) && (o.add(a), n.push(a));
    const i = this.convergedBatchAliases.get(e);
    for (; n.length > 0; ) {
      const a = n.shift(), c = i?.get(a);
      if (c)
        for (const l of c)
          o.has(l) || (o.add(l), n.push(l));
    }
    return [...o];
  }
  isConvergedBatchSettled(e, t, o) {
    if (t.some((l) => this.chatBatchReceipts.get(e.id, l) === "settled"))
      return !0;
    const n = o?.turnTrace?.actionExecution, i = n?.status, a = We(n);
    if (i === "skipped" || i === "undone" || i === "applied" && !a)
      return !0;
    const c = e.collaborationRoom?.executedActionBatchKeys;
    return !!(c?.length && i !== "proposed" && !a && t.some((l) => c.includes(l)));
  }
  async mergeOrcaGroupHistory(e, t) {
    const o = this.getAuthoritativeProject(), n = this.getCollaborationRoom(), i = o.tracks.flatMap(
      (y) => y.clips.map((E) => E.mediaRef.uri)
    ), a = (y) => y.messageId.startsWith("msg_orca_history_") || !!y.turnTrace?.turnId?.startsWith("msg_orca_history_"), c = (y) => {
      if (this.pairedTerminalHistoryIds.get(o.id)?.has(y.messageId))
        return !0;
      if (y.senderType !== "bot" || !y.content.trim()) return !1;
      const E = y.turnTrace?.state;
      if (!(E === void 0 || E === "done" || E === "blocked" || E === "interrupted")) return !1;
      const U = at(y), Q = Date.parse(y.createdAtIso) || 0, K = y.turnTrace?.turnId, ce = !!(K && !K.startsWith("side_") && !K.startsWith("msg_orca_history_"));
      return n.messages.some((Y) => {
        if (Y.senderType !== "bot" || Y.senderId !== y.senderId || !ze(Y)) return !1;
        const ue = at(Y), se = Y.turnTrace?.startedAtMs ?? (Date.parse(Y.createdAtIso) || 0);
        if (Y.turnTrace?.state === "working")
          return ce ? K === Y.turnTrace?.turnId : qt(ue, U) && se <= Q + It;
        if (Y.turnTrace?.state === "done") {
          const Z = Y.turnTrace.completedAtMs ?? (Date.parse(Y.createdAtIso) || se);
          return qt(ue, U) && se <= Q + It && Q <= Z + Rn;
        }
        return !1;
      });
    }, l = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const y of e) {
      y.turnTrace?.turnId && l.set(y.messageId, y.turnTrace.turnId);
      const E = y.senderType === "bot" ? "assistant" : y.senderType, j = E === "assistant" ? Xo(E, y.content) : null, U = !!(y.readOnlySideChat || y.turnTrace?.turnId?.startsWith("side_")), Q = !a(y) || c(y), K = !U && Q && j && j.actions.length === 0 && j.warnings.length === 0 ? Yo(j.content, {
        permissionMode: o.permissionMode,
        existingUris: i
      }) : [], ce = y.turnTrace?.actionExecution?.pendingActions?.length ? y.turnTrace.actionExecution.pendingActions : j?.actions.length ? j.actions : K, Y = bo(ce);
      Y && d.set(y.messageId, Y);
    }
    const m = e.flatMap(({ turnTrace: y, ...E }) => {
      const j = E.senderType === "bot" ? "assistant" : E.senderType, U = E.orcaChatId ?? y?.orcaChatId, Q = U ? { orcaChatId: U } : {}, K = {
        ...U ? { orcaChatId: U } : {},
        ...y?.orcaChatEnvironment ? { orcaChatEnvironment: y.orcaChatEnvironment } : {}
      };
      if (!!(E.readOnlySideChat || y?.turnId?.startsWith("side_"))) {
        const Z = Xo(j, E.content)?.content?.trim();
        if (!Z) return [];
        const ie = y ? {
          turnId: y.turnId,
          state: y.state,
          toolCalls: y.toolCalls,
          ...K
        } : void 0;
        return [bt.parse({
          ...E,
          ...Q,
          readOnlySideChat: !0,
          content: Z,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (j === "assistant" && t?.proposeActions) {
        const se = Xo(j, E.content), Z = y?.actionExecution?.pendingActions ?? se?.actions ?? [], ie = y?.actionExecution?.warnings ?? se?.warnings ?? [], Se = { ...E, turnTrace: y }, we = !a(Se) || c(Se), qe = se && we && Z.length === 0 && ie.length === 0 ? Yo(se.content, {
          permissionMode: o.permissionMode,
          existingUris: i
        }) : [], Qe = Z.length > 0 ? Z : qe;
        if (se && (Qe.length || ie.length)) {
          const Oe = {
            batchKey: Ot(E.messageId, E.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: Qe.length,
            summaryZh: Qe.length ? "待确认提案" : "未应用时间轴动作",
            status: Qe.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: Qe
          };
          return [bt.parse({
            ...E,
            ...Q,
            roomMessageId: se.roomMessageId ?? E.roomMessageId,
            content: se.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: y?.turnId ?? E.messageId,
              state: y?.state ?? "done",
              toolCalls: y?.toolCalls ?? [],
              ...K,
              actionExecution: Oe
            }
          })];
        }
      }
      const Y = Ha(j, E.content);
      if (!Y) return [];
      const ue = !!(y && (U || y.state === "working"));
      return [bt.parse({
        ...E,
        ...Q,
        ...Y,
        ...ue ? { turnTrace: { ...y, ...K } } : {}
      })];
    });
    if (m.length === 0) return;
    const u = this.getAuthoritativeProject(), g = u.id, S = this.projectLoadEpoch, f = this.getCollaborationRoom(), v = (y) => {
      const E = this.getMessageActionPayload(g, y, d);
      return go(
        y.senderType,
        y.senderId,
        E ? JSON.stringify([y.content, E]) : y.content
      );
    }, T = ({ senderType: y, senderId: E, content: j }) => go(y, E, j), _ = ({ senderType: y, senderId: E, roomMessageId: j }) => j && `${y}:${E}:${j.toLowerCase()}`, P = new Map(m.map((y) => [y.messageId, y])), D = new Map(f.messages.map((y) => [y.messageId, y])), B = f.messages.filter((y) => y.turnTrace?.state !== "working"), H = new Set(B.map(_)), $ = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), L = (y, E, j) => {
      const U = y.get(E);
      U ? U.push(j) : y.set(E, [j]);
    };
    for (const y of B) {
      const E = v(y), j = T(y);
      if (L($, E, y), L(p, j, y), !y.roomMessageId || y.readOnlySideChat) {
        const U = !!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, y, d));
        U || L(W, E, y), (y.readOnlySideChat || !U) && L(w, j, y);
      }
    }
    const F = (y, E) => {
      if (E.senderType !== "bot" || !E.content.trim() || E.senderId !== y.senderId) return !1;
      const j = at(y), U = at(E), Q = y.turnTrace?.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), K = Date.parse(E.createdAtIso) || 0, ce = rt(E), Y = rs(E);
      if (ze(y)) {
        if (!Y || ce && (!j || U !== j)) return !1;
        const se = E.messageId.startsWith("vg_bot_") ? E.messageId.slice(7) : void 0, Z = E.turnTrace?.turnId ?? l.get(E.messageId) ?? se;
        return Z && !Z.startsWith("side_") && !Z.startsWith("msg_orca_history_") ? Z === y.turnTrace?.turnId : qt(j, U) && Q <= K + It;
      }
      if (ce) {
        if (!Y && E.turnTrace?.state !== "working") return !1;
        const se = !!(E.turnTrace?.turnId && E.turnTrace.turnId === y.turnTrace?.turnId);
        return (j && U ? j === U : !j && !U || se) && Q <= K + It;
      }
      return Y ? (!!(j && U) && j === U || T(E) === T(y)) && Q <= K + It : !1;
    }, re = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Set(), ge = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set(), Ie = [], N = [];
    for (const y of m) {
      const E = D.get(y.messageId);
      if (E && E.turnTrace?.state !== "working") {
        X.add(y.messageId);
        continue;
      }
      const j = _(y);
      if (j && H.has(j)) {
        X.add(y.messageId);
        continue;
      }
      const U = Date.parse(y.createdAtIso) || 0, Q = v(y), K = T(y), ce = this.getMessageActionPayload(g, y, d), Y = j ? [
        ...W.get(Q) ?? [],
        ...ce ? [] : w.get(K) ?? []
      ] : [
        ...$.get(Q) ?? [],
        ...y.readOnlySideChat ? p.get(K) ?? [] : []
      ];
      if (Y.length > 0) {
        const Z = f.messages.find((ie) => {
          if (ie.senderType !== "bot" || ie.turnTrace?.state !== "working" || P.has(ie.messageId) || ke.has(ie.messageId) || !ze(ie) && !rt(ie) || !F(ie, y)) return !1;
          const Se = ie.turnTrace.startedAtMs ?? (Date.parse(ie.createdAtIso) || 0);
          return U < Se ? !1 : Y.every((we) => {
            const qe = we.turnTrace?.completedAtMs ?? (Date.parse(we.createdAtIso) || 0);
            return qe < Se && U > qe || this.isTerminalHistoryMessagePaired(g, we.messageId);
          });
        });
        if (!Z) {
          X.add(y.messageId);
          continue;
        }
        ke.add(Z.messageId);
      }
      if (!rs(y) || rt(y)) continue;
      const ue = at(y), se = B.find((Z) => {
        if (Z.senderType !== "bot" || Z.senderId !== y.senderId || rt(Z) || Z.turnTrace?.state !== "done" || !ze(Z) || Z.roomMessageId && y.roomMessageId && Z.roomMessageId.toLowerCase() !== y.roomMessageId.toLowerCase() || this.getMessageActionPayload(g, Z, d) !== ce) return !1;
        const Se = at(Z), we = Z.turnTrace.startedAtMs ?? (Date.parse(Z.createdAtIso) || 0), qe = Z.turnTrace.completedAtMs ?? (Date.parse(Z.createdAtIso) || we);
        return T(Z) !== K || !qt(Se, ue) || we > U + It || U > qe + Rn ? !1 : !f.messages.some((Ne) => {
          if (Ne.senderType !== "bot" || Ne.turnTrace?.state !== "working" || P.has(Ne.messageId) || !ze(Ne) && !rt(Ne)) return !1;
          const Oe = Ne.turnTrace.startedAtMs ?? (Date.parse(Ne.createdAtIso) || 0);
          return Oe > qe && U >= Oe && F(Ne, y);
        });
      });
      if (se) {
        ge.add(y.messageId), X.add(y.messageId), this.markTerminalHistoryPaired(g, y.messageId);
        const Z = Ve(se), ie = Ve(y);
        N.push({
          fromId: y.messageId,
          fromTurnId: y.turnTrace?.turnId,
          toId: se.messageId,
          toTurnId: se.turnTrace?.turnId,
          fromBatchKey: ie,
          toBatchKey: Z
        }), this.isConvergedBatchSettled(u, [Z], se) && Ie.push(ie);
      }
    }
    const k = /* @__PURE__ */ new Set();
    for (const y of f.messages) {
      if (y.senderType !== "bot" || y.turnTrace?.state !== "working" || P.has(y.messageId)) continue;
      const E = ze(y);
      if (!rt(y) && !E) continue;
      const j = y.turnTrace.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), U = m.filter((K) => {
        if (X.has(K.messageId)) return !1;
        if (E) {
          const ce = K.turnTrace?.turnId ?? l.get(K.messageId);
          if (!!!(ce && !ce.startsWith("side_") && !ce.startsWith("msg_orca_history_")) && k.has(K.messageId))
            return !1;
        }
        return F(y, K);
      }), Q = U.find((K) => (Date.parse(K.createdAtIso) || 0) >= j) ?? U[0];
      Q && (re.add(y.messageId), de.add(Q.messageId), this.markTerminalHistoryPaired(g, Q.messageId), E && k.add(Q.messageId), N.push({
        fromId: y.messageId,
        fromTurnId: y.turnTrace?.turnId,
        toId: Q.messageId,
        toTurnId: Q.turnTrace?.turnId,
        fromBatchKey: Ve(y),
        toBatchKey: Ve(Q)
      }));
    }
    this.recordConvergedLinks(g, N);
    const q = re.size > 0 ? f.messages.filter((y) => !re.has(y.messageId)) : f.messages, Te = new Map(q.map((y) => [y.messageId, y])), Me = new Set(q.map(({ messageId: y }) => y)), Pe = new Set(q.map(_)), Ue = new Set(q.map(v)), Ee = new Set(q.map(T)), Ae = new Set(
      q.flatMap((y) => {
        if (y.roomMessageId && !y.readOnlySideChat) return [];
        if (!!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, y, d)) && !y.readOnlySideChat) return [];
        const j = [v(y)];
        return y.readOnlySideChat && j.push(T(y)), j;
      })
    ), ye = /* @__PURE__ */ new Map(), lt = m.filter((y) => {
      if (ge.has(y.messageId)) return !1;
      const E = Te.get(y.messageId);
      if (E)
        return (E.turnTrace?.state !== y.turnTrace?.state || E.content !== y.content || E.orcaChatId !== y.orcaChatId) && ye.set(y.messageId, y), !1;
      const j = _(y), U = v(y), Q = T(y), K = !!this.getMessageActionPayload(g, y, d), ce = de.has(y.messageId);
      return Me.has(y.messageId) || j && Pe.has(j) || !ce && (j ? Ae.has(U) || !K && Ae.has(Q) : Ue.has(U) || y.readOnlySideChat && Ee.has(Q)) ? !1 : (Me.add(y.messageId), Pe.add(j), Ue.add(U), Ee.add(Q), (!j || y.readOnlySideChat) && (Ae.add(U), y.readOnlySideChat && Ae.add(Q)), !0);
    });
    for (const y of [...lt, ...ye.values()])
      this.recordMessageActionPayload(
        g,
        y.messageId,
        this.getMessageActionPayload(g, y, d)
      );
    if (lt.length || ye.size > 0 || re.size > 0 || Ie.length > 0) {
      const y = this.allocateNextRevision(), E = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((j) => {
        if (j.id !== g) return j;
        const U = j.collaborationRoom ?? ct(
          Ct(j.defaultResponderBotId),
          [],
          j.defaultResponderBotId
        ), Q = re.size > 0 ? U.messages.filter((ue) => !re.has(ue.messageId)) : U.messages, ce = [...ye.size > 0 ? Q.map((ue) => ye.get(ue.messageId) ?? ue) : Q, ...lt].map((ue) => ({
          message: ue,
          timestamp: Date.parse(ue.createdAtIso) || 0
        }));
        ce.sort((ue, se) => ue.timestamp - se.timestamp);
        const Y = Ie.length > 0 ? [.../* @__PURE__ */ new Set([...U.executedActionBatchKeys ?? [], ...Ie])] : U.executedActionBatchKeys;
        return {
          ...j,
          revision: y,
          updatedAt: E,
          collaborationRoom: {
            ...U,
            ...Y ? { executedActionBatchKeys: Y } : {},
            messages: ce.map(({ message: ue }) => ue)
          }
        };
      }), Ie.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = y, this.syncChoreographerLiveState(), this.emit();
    }
    if (!t?.prepareMedia && !t?.importMedia) return;
    const St = () => this.isCurrentProject(g, S) && (t.isCurrent?.() ?? !0);
    for (const { messageId: y, turnTrace: E, readOnlySideChat: j } of m) {
      if (!St()) break;
      if (j || E?.turnId?.startsWith("side_") || !We(E?.actionExecution)) continue;
      const Q = this.getCollaborationRoom().messages.find((Se) => Se.messageId === y);
      if (!Q) continue;
      const K = Q.turnTrace?.actionExecution;
      if (!We(K) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(g, K?.batchKey ?? "", Ve(Q)),
        Q
      )) continue;
      const ce = !!K?.pendingActions?.some(({ type: Se }) => Se === "import_local_media"), Y = y.startsWith("msg_orca_history_") || !!E?.turnId?.startsWith("msg_orca_history_"), ue = de.has(y) || !!this.pairedTerminalHistoryIds.get(g)?.has(y), se = Y && !ue;
      if (se && !ce)
        continue;
      const Z = se ? K.pendingActions.filter(({ type: Se }) => Se === "import_local_media") : K.pendingActions, ie = !se && (ce ? !!t.importMedia : !0) && (t.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Q,
        K,
        Z,
        ie ? t.importMedia : void 0,
        t.prepareMedia,
        !ie,
        St
      );
    }
  }
  async receiveChatActionReply(e, t, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const n = this.getAuthoritativeProject();
    let i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !i && ze(e) && !n.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (i = this.findMatchingTerminalHistoryForOptimistic(
      n.id,
      n.collaborationRoom?.messages ?? [],
      e,
      !0
    ), i && this.markTerminalHistoryPaired(n.id, i.messageId));
    const a = !!(i && i.messageId !== e.messageId), c = Ot(e.turnTrace.turnId, e.messageId), l = i ? Ve(i) : void 0;
    this.recordConvergedLinks(n.id, a && i ? [{
      fromId: e.messageId,
      fromTurnId: e.turnTrace.turnId,
      toId: i.messageId,
      toTurnId: i.turnTrace?.turnId,
      fromBatchKey: c,
      toBatchKey: l
    }] : []);
    const d = this.collectConvergedBatchKeys(n.id, c, l);
    if (this.isConvergedBatchSettled(n, d, i)) return !0;
    const { displayText: m, actions: u, warnings: g } = mo(e.content), S = u.length === 0 && g.length === 0 ? Yo(m, {
      permissionMode: n.permissionMode,
      existingUris: n.tracks.flatMap(($) => $.clips.map((p) => p.mediaRef.uri))
    }) : u, f = bo(S);
    if (!S.length && !g.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = a && l ? l : c, T = n.permissionMode === "plan_only", _ = T ? S : S.filter(($) => $.type === "propose_ai_generation"), P = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: g.length,
      proposalCount: _.length,
      summaryZh: _.length ? "待确认提案" : "未应用时间轴动作",
      status: _.length ? "proposed" : "skipped",
      warnings: g,
      pendingActions: _
    }, D = a && i ? i : e, B = D.turnTrace ?? e.turnTrace, H = {
      ...D,
      content: m || (a ? D.content : "已收到时间轴动作。"),
      turnTrace: {
        ...B,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : B.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: P
      }
    };
    return this.recordMessageActionPayload(n.id, H.messageId, f), a && this.recordMessageActionPayload(n.id, e.messageId, f), !T || o ? this.applyChatActions(H, P, S, t, o, T) : (this.commitChatActions(n, H, P), !0);
  }
  async adoptChatActions(e, t, o) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((c) => c.messageId === e), a = i?.turnTrace?.actionExecution;
    i && a?.pendingActions && We(a) && !this.isConvergedBatchSettled(n, this.collectConvergedBatchKeys(n.id, a.batchKey), i) && await this.applyChatActions(i, a, a.pendingActions, t, o);
  }
  async applySinglePendingMedia(e, t, o, n, i, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((X) => X.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((X) => X.requestId === t);
    if (!d || !m || !u) return { succeeded: !1 };
    const { filePath: g, targetTrack: S, startFrame: f, startSec: v, title: T, replaceTrack: _, parentDir: P } = u, D = {
      type: "import_local_media",
      filePath: g,
      targetTrack: S,
      startFrame: f,
      startSec: v,
      title: T,
      ..._ !== void 0 ? { replaceTrack: _ } : {}
    }, B = async (X, ke) => {
      const Ie = this.getAuthoritativeProject(), N = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Ie.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? d, k = N.turnTrace?.actionExecution ?? m, q = ke ? await Pn([D], i, k.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const Te = this.getAuthoritativeProject(), Me = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Te.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? N, Pe = Me.turnTrace?.actionExecution ?? k;
      if (!Pe.pendingMediaAuthorizations?.some((ye) => ye.requestId === t))
        return { succeeded: !1 };
      const Ue = q ? (Pe.pendingMediaAuthorizations ?? []).filter((ye) => ye.requestId !== t).concat(q.pending) : Pe.pendingMediaAuthorizations, Ee = [...Pe.pendingActions ?? [], ...q?.ready ?? []], Ae = Ee.length + (Ue?.length ?? 0);
      return this.commitChatActions(Te, Me, {
        ...Pe,
        pendingMediaAuthorizations: Ue,
        pendingActions: Ee,
        proposalCount: Ae,
        status: Pe.appliedCount > 0 ? "applied" : Ae ? "proposed" : "skipped",
        skippedCount: Pe.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Pe.warnings ?? [], X, ...q?.warnings ?? []])]
      }), { succeeded: !1 };
    }, H = gc(l, u);
    if (H) return await B(H);
    const $ = await a({ requestId: t }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!$.ok) return await B($.error, $.refresh);
    const p = this.getAuthoritativeProject(), W = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? p.collaborationRoom?.messages.find((X) => X.messageId === e) ?? d, w = W.turnTrace?.actionExecution ?? m;
    if (!w.pendingMediaAuthorizations?.some((X) => X.requestId === t))
      return { succeeded: !1 };
    const L = ns(p, [{ action: D, media: $.media }], t), F = ot(L.project);
    if (!L.appliedCount || !F.valid)
      return await B(L.warnings[0] ?? F.issues[0]?.message ?? "无法插入目标轨道。");
    const re = (w.pendingMediaAuthorizations ?? []).filter((X) => X.requestId !== t), de = (w.pendingActions?.length ?? 0) + re.length;
    let ge;
    return this.commitChatActions(L.project, W, {
      ...w,
      pendingMediaAuthorizations: re,
      proposalCount: de,
      appliedCount: w.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const X = n({ requestId: t, authorizeDirectory: o });
      return X.ok ? !0 : (ge = X, !1);
    }), ge ? await B(ge.error, ge.refresh) : { succeeded: !0, parentDir: P };
  }
  async confirmChatMedia(e, t, o, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((f) => f.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((f) => f.requestId === t);
    if (!n || !a || !d || !m || !u) return;
    const g = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(g)) return;
    const S = () => this.isCurrentChatSession(c.id, l);
    try {
      const f = await this.applySinglePendingMedia(e, t, o, n, i, a, S);
      if (!f.succeeded || !o || !f.parentDir || !S()) return;
      const T = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], _ = (B) => {
        const H = B.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, P = _(f.parentDir), D = T.filter((B) => B.requestId !== t && _(B.parentDir) === P).map((B) => B.requestId);
      for (const B of D) {
        if (!S()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, B, !1, n, i, a, S);
      }
    } finally {
      this.releaseBatchLocks(g);
    }
  }
  async confirmAllChatMedia(e, t, o, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((v) => v.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const u = (m.pendingMediaAuthorizations?.length ?? 0) > 0, g = We(m);
    if (!u && !g || u && (!o || !i)) return;
    const S = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(S)) return;
    const f = () => this.isCurrentChatSession(c.id, l);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((P) => P.requestId);
      for (const P of v) {
        if (!f()) break;
        const D = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(D, P, t, o, n, i, f);
      }
      if (!f()) return;
      const T = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), _ = T?.turnTrace?.actionExecution;
      T && _ && _.pendingActions && We(_) && await this.applyChatActionsUnlocked(T, _, _.pendingActions, a, n, !1, f);
    } finally {
      this.releaseBatchLocks(S);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const t = this.history.current.collaborationRoom?.messages.find((o) => o.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return t !== void 0 && this.canUndoChatActions(t) && this.undo();
  }
  collectMessageBatchLockKeys(e, t, o) {
    const n = this.findConvergedCollaborationMessage(t.messageId, t.turnTrace?.turnId);
    return this.collectConvergedBatchKeys(
      e,
      o,
      Ot(t.turnTrace?.turnId ?? t.messageId, t.messageId),
      n ? Ve(n) : void 0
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
    const o = this.getAuthoritativeProject(), n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace?.turnId), i = this.collectConvergedBatchKeys(
      o.id,
      t.batchKey,
      Ot(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      n ? Ve(n) : void 0
    );
    return this.isConvergedBatchSettled(o, i, n) ? { settled: !0 } : { settled: !1, current: o, canonical: n };
  }
  async applyChatActions(e, t, o, n, i, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.collectMessageBatchLockKeys(l.id, e, t.batchKey);
    if (!this.tryAcquireBatchLocks(d)) return !1;
    try {
      return await this.applyChatActionsUnlocked(e, t, o, n, i, a, c);
    } finally {
      this.releaseBatchLocks(d);
    }
  }
  async applyChatActionsUnlocked(e, t, o, n, i, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: u, warnings: g } = await Pn(o, i, t.batchKey);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, t).settled) return !0;
    const { edits: f, warnings: v } = a ? { edits: [], warnings: [] } : await hc(m, n);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const T = this.resolvePostAwaitChatActionTarget(e, t);
    if (T.settled) return !0;
    const { current: _, canonical: P } = T;
    if (!P && this.convergedMessageTargets.get(_.id)?.has(e.messageId))
      return !0;
    const D = !!(P && P.messageId !== e.messageId), B = P?.turnTrace?.actionExecution ?? t, H = P ? D ? {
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
        actionExecution: B
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: B
      } : void 0
    } : {
      ...P,
      ...e,
      turnTrace: e.turnTrace ? {
        ...P.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: P.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : P.turnTrace
    } : e, $ = ns(_, f, B.batchKey), p = a ? m : m.filter((F) => F.type === "propose_ai_generation"), W = [...B.pendingMediaAuthorizations ?? [], ...u], w = p.length + W.length, L = B.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, H, {
      ...B,
      appliedCount: L,
      proposalCount: w,
      pendingActions: p,
      pendingMediaAuthorizations: W,
      skippedCount: B.skippedCount + g.length + v.length + $.skippedCount,
      warnings: [...B.warnings ?? [], ...g, ...v, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : L ? B.summaryZh : w ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : w ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, t, o, n) {
    const i = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const v = ot(e);
      v.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...v.issues.map(({ code: T, message: _ }) => `${T}: ${_}`)]
      }, e = i);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), m = !We(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      Ot(t.turnTrace?.turnId ?? t.messageId, t.messageId)
    ) : [o.batchKey], u = (v, T) => {
      if (v.id !== e.id) return v;
      const _ = v.collaborationRoom ?? { ...a, messages: [] }, P = { ...t, turnTrace: { ...t.turnTrace, actionExecution: T } };
      return {
        ...v,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ..._,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([..._.executedActionBatchKeys ?? [], ...m])],
          messages: _.messages.some((D) => D.messageId === t.messageId) ? _.messages.map((D) => D.messageId === t.messageId ? P : D) : [..._.messages, P]
        }
      };
    }, g = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, S = u(i, g), f = wt.parse(u(e, o));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((v) => u(v, g)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => f }, S), this.publishedRevision = c, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, o.status === "applied") {
        const v = ts(i, f);
        v && this.choreographer.startChoreography(
          v,
          {
            botId: t.senderId,
            displayName: t.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(f), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, t, o) {
    const n = this.getAuthoritativeProject(), i = n.collaborationRoom?.messages.find((u) => u.messageId === e);
    if (!i?.turnTrace) return;
    const a = {
      ...i,
      content: o?.content ?? i.content,
      turnTrace: {
        ...i.turnTrace,
        ...o?.trace,
        state: t,
        toolCalls: o?.toolCalls ?? i.turnTrace.toolCalls.map(
          (u) => t === "interrupted" && u.status === "running" ? { ...u, status: "interrupted" } : u
        )
      }
    };
    if (a.content === i.content && JSON.stringify(a.turnTrace) === JSON.stringify(i.turnTrace)) return;
    const c = bt.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (u) => {
      const g = u.collaborationRoom;
      return u.id !== n.id || !g?.messages.some((S) => S.messageId === e) ? u : {
        ...u,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...g, messages: g.messages.map((S) => S.messageId === e ? c : S) }
      };
    };
    o?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${t})`, apply: m }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, t = []) {
    const o = t.length > 0 ? t : Ct(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = us(e.content), i = Co(n), a = i ? ct() : this.getCollaborationRoom(o), c = !i && a.roomMode === "local_builtin_studio", l = Ga(a, o, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${ls(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, g = bt.parse({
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
    if (!i) {
      const w = c ? Za : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: w,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: m,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([g, L], o), {
        ok: !0,
        statusCode: 200,
        userMessage: g,
        replyMessage: L,
        routedToBotIds: g.routedToBotIds,
        summaryZh: w
      };
    }
    const S = l.routedToBotIds[0], v = o.find((w) => w.botId === S)?.displayName ?? "分镜导演", T = Date.now();
    let _, P = "", D = "ovs.timeline.inspect", B = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const w = this.runDemoCostApprovalScenario();
      D = "ovs_plan_execution", B = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${w.proposal.totalEstimatedCostUsd.toFixed(2)}`, P = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${w.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const w = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? w || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? w || "副歌重拍再卡紧一点" : w || "优化当前片段节奏与画面表现", F = this.dispatchNaturalLanguageInstruction(L);
      _ = F.patch?.patchId, D = F.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", B = F.summaryZh, P = F.summaryZh;
    }
    const H = Math.max(4, Date.now() - T), $ = `msg_b_${ls(`${u}:${S}:${d}`).slice(0, 10)}`, p = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, W = bt.parse({
      messageId: $,
      senderType: "bot",
      senderId: S,
      senderName: v,
      content: l.isOfflineBuiltin ? `本地预览：${P}` : P,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: m,
      ..._ ? { linkedProposalId: _ } : {},
      turnTrace: {
        turnId: `turn_${$}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${v}」（默认负责人保持不变）${p > 0 ? `，读取 ${p} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${v}」生成本地预览供你确认${p > 0 ? `，已关联 ${p} 个本地文件` : ""}。` : `已路由至默认负责人「${v}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${$}`,
            toolName: D,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: p,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: B
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([g, W], o), {
      ok: !0,
      statusCode: 200,
      userMessage: g,
      replyMessage: W,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: P,
      ..._ ? { linkedPatchId: _ } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return sr(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return nr(e, this.getAuthoritativeProject());
  }
  // ---------------------------------------------------------------------------
  // Undo / Redo (Strictly Monotonic Published Revision)
  // ---------------------------------------------------------------------------
  undo() {
    if (!this.history.canUndo) return !1;
    const e = this.history.current.id, t = this.allocateNextRevision(), o = this.history.nextUndoId?.startsWith("chat:"), n = this.history.undo();
    return n ? (this.publishedRevision = t, o ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, t = this.allocateNextRevision(), o = this.history.nextRedoId?.startsWith("chat:"), n = this.history.redo();
    return n ? (this.publishedRevision = t, o ? (this.selectedClipId = n.selectedClipId ?? null, this.playhead = { ...n.playhead }) : this.syncSelectionAfterHistoryRestore(n), this.lastTimelineError = null, n.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(n)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function _n(h, e) {
  let t = !0, o = !1, n;
  const i = async () => {
    if (!(!t || o || document.hidden)) {
      window.clearTimeout(n), o = !0;
      try {
        await h(() => t);
      } catch {
      } finally {
        o = !1, t && (n = window.setTimeout(i, e));
      }
    }
  };
  return i(), window.addEventListener("focus", i), document.addEventListener("visibilitychange", i), () => {
    t = !1, window.clearTimeout(n), window.removeEventListener("focus", i), document.removeEventListener("visibilitychange", i);
  };
}
async function An(h, e, t) {
  const o = e?.turnTrace?.actionExecution;
  e && o && We(o) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
    e.messageId,
    t?.importActionLocalMedia,
    t?.prepareChatMedia
  );
}
async function Bc(h) {
  const { action: e, options: t, store: o, hostAdapter: n, boundProjectPath: i, bindProject: a } = h;
  let c = i ?? o.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
  if (n?.isAutomaticLiveProjectPath?.(c) && (c = null), !c && n?.bindAndWatchProjectFile && (c = await a(), !c))
    return {
      invokedIpc: !1,
      cancelled: !0,
      statusMessage: "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
    };
  if (!n?.runGitHubAction)
    return o.setGitHubBinding({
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
    const l = t?.repoFullName?.trim(), d = await n.runGitHubAction({
      action: e,
      projectFilePath: c,
      ...l ? { repoFullName: l } : {},
      ...t?.branchName ? { branchName: t.branchName } : {},
      ...t?.commitMessage ? { commitMessage: t.commitMessage } : {},
      ...t?.prTitle ? { prTitle: t.prTitle } : {}
    });
    if (o.setGitHubBinding(d.binding), d.ok) {
      const m = [];
      return d.repoUrl && m.push(d.repoUrl), d.commitSha && m.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && m.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? m.length > 0 && !m.every((g) => d.message.includes(g)) ? `${d.message}（${m.join(" · ")}）` : d.message : m.length > 0 ? `GitHub 版本同步成功（${m.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Po(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Po(l)
    };
  }
}
const Io = 10 * 6e4, Ec = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, cs = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: za,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function Bn({
  store: h,
  hostAdapter: e,
  carrierMode: t = "desktop-standalone",
  initialLocale: o = "zh-CN",
  initialExportModalOpen: n = !1,
  initialModelSettingsOpen: i = !1,
  initialProInspectorOpen: a = !1,
  initialOrcaPopoverOpen: c = !1,
  initialGitHubPopoverOpen: l = !1,
  initialSplitCompareOpen: d = !1,
  initialManageBotsDrawerOpen: m = !1,
  initialTeamWizardOpen: u = !1,
  initialTeamWizardTab: g = "import-group",
  initialProvisioningMode: S = "safe_bridge_guided",
  initialExistingGroups: f,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: T = null,
  initialDiscoveredBots: _ = null,
  initialRoomMessages: P,
  initialVirtualGroupRelayStatus: D = null,
  initialTheme: B = "dark",
  botClockNowMs: H
} = {}) {
  const $ = M.useMemo(
    () => Ka(t),
    [t]
  ), p = M.useMemo(
    () => h ?? new Ac(),
    [h]
  ), W = M.useRef(null), [w, L] = M.useState(
    () => p.getSnapshot()
  ), [F, re] = M.useState(o), [de, ge] = M.useState(B), [X, ke] = M.useState(
    a
  ), [Ie, N] = M.useState(0), k = Qr(W, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: X
  }), [q, Te] = M.useState(
    c
  ), [Me, Pe] = M.useState(
    l
  ), [Ue, Ee] = M.useState(!1), [Ae, ye] = M.useState(
    v
  ), [lt, St] = M.useState(
    m
  ), [y, E] = M.useState(null), [j, U] = M.useState("info"), [Q, K] = M.useState(null), [ce, Y] = M.useState(
    u
  ), [ue, se] = M.useState(g), [Z, ie] = M.useState(S), [Se, we] = M.useState(() => f ?? []), [qe, Qe] = M.useState(!1), [Ne, Oe] = M.useState(!1), [To, Qn] = M.useState(null), Lt = M.useRef(0), Je = M.useRef(/* @__PURE__ */ new Set()), [bs, eo] = M.useState(
    () => /* @__PURE__ */ new Set()
  ), Mo = e?.onProviderNeedsMeCard;
  M.useEffect(() => {
    if (!Mo) return;
    const s = Mo((r) => {
      p.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [Mo, p]);
  const Jn = M.useCallback(
    (s) => {
      p.upsertPendingNeedsMeCard(s);
    },
    [p]
  ), Xn = M.useCallback(
    (s) => {
      p.removePendingNeedsMeCard(s);
    },
    [p]
  ), to = (s) => {
    Lt.current++, Qn(s);
  }, [Yn, He] = M.useState(null), [ei, Xe] = M.useState("info"), [ti, Ro] = M.useState(!1), [oi, xo] = M.useState(!1), [si, Ge] = M.useState(null), [Is, _o] = M.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Cs, Ss] = M.useState(), kt = M.useRef(), [ni, ii] = M.useState(
    null
  );
  M.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && ii(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [ai, ri] = M.useState(null), [Ao, ks] = M.useState({}), [ci, li] = M.useState([]), [De, di] = M.useState("local"), [Bo, Eo] = M.useState([]), [ui, Ps] = M.useState(!1), [wo, oo] = M.useState([]), [pi, Ts] = M.useState(!1), [Ye, No] = M.useState(null), [dt, Pt] = M.useState(null), [jt, Tt] = M.useState(null), [hi, Mt] = M.useState(!1), [mi, so] = M.useState([]), [gi, no] = M.useState({}), [fi, Ms] = M.useState(!1), [io, vi] = M.useState(!1), [yi, Oo] = M.useState(!1), [bi, Rs] = M.useState("soul"), [Ii, xs] = M.useState(null), [Do, ao] = M.useState(D), Ze = M.useRef(0), _s = M.useRef(null), $e = M.useRef(/* @__PURE__ */ new Map()), ro = M.useRef(() => {
  });
  M.useEffect(() => {
    const s = _s.current;
    s !== null && (s.projectId !== w.project.id || s.epoch !== w.projectChatEpoch || s.store !== p) && (Ze.current += 1, ao(null)), _s.current = {
      projectId: w.project.id,
      epoch: w.projectChatEpoch,
      store: p
    };
    const r = $e.current;
    return () => {
      r.clear(), $e.current = /* @__PURE__ */ new Map();
    };
  }, [w.project.id, w.projectChatEpoch, p]);
  const [Ci, Si] = M.useState([]), [pe, co] = M.useState(
    () => _ && _.length > 0 ? _ : Ct(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [ki, As] = M.useState(
    void 0
  ), [$o, Lo] = M.useState(
    n
  ), [Ft, lo] = M.useState(
    i
  ), [Pi, Ti] = M.useState(null), [Mi, Bs] = M.useState("otio"), [Rt, Ri] = M.useState(!1), [Ke, Le] = M.useState(
    d
  ), [xi, _i] = M.useState(50), [ut, et] = M.useState(null), [Ut, pt] = M.useState(null), [jo, uo] = M.useState(!1), [Fo, Es] = M.useState(!1), [ws, Ns] = M.useState(!1), [Ai, Uo] = M.useState({}), [Os, Ds] = M.useState(), xt = M.useRef(!1);
  M.useEffect(() => {
    if (Ft) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Es(r);
    }).catch(() => {
      s && Es(!1);
    }), () => {
      s = !1;
    };
  }, [e, Ft]);
  const [Bi, $s] = M.useState(!1), [Ei, ee] = M.useState(null), [wi, le] = M.useState(null), [je, ht] = M.useState(
    T
  ), [Ls, st] = M.useState(!1), [fe, mt] = M.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ni, Oi] = M.useState(null), [Di, _t] = M.useState(null), [$i, po] = M.useState(!1), [Li, gt] = M.useState(
    null
  );
  M.useEffect(() => (L(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    L(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && mt((b) => b === r ? b : r);
  })), [p]), M.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((I) => {
      p.mergeExternalProjectDocument(I);
    }), b = e.subscribeProjectFileChanges?.((I) => {
      I.filePath && mt(I.filePath), I.project ? (I.liveSession ? p.applyLiveProjectDocument(I.project) : p.mergeExternalProjectDocument(I.project), _t(`已同步外部更新：${I.filePath.split(/[/\\]/).pop()}`)) : I.error && p.setOrcaConnection({
        liveSyncPhase: I.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: I.error
      }, !1);
    }), C = e.onThemeChange((I) => {
      ge(I);
    });
    return e.discoverStudioBots && !_ ? (st(!0), e.discoverStudioBots({ activeProjectPath: fe }).then((I) => {
      if (!s) return;
      kt.current = I.groupBindingSignature;
      const R = Array.isArray(I?.discoveredBots) ? I.discoveredBots : [];
      ht(I), co(R), As(I?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!I?.runtimeReachable,
        connectedBotNames: R.filter(un).map((x) => x.botId)
      }, !1), p.syncDiscoveredStudioBots(R);
    }).catch(() => {
      s && ht(cs);
    }).finally(() => {
      s && st(!1);
    })) : e.probeOrcaHost && !T && (st(!0), e.probeOrcaHost().then((I) => {
      s && (ht(I), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: I.runtimeReachable
      }, !1));
    }).catch(() => {
      s && ht(cs);
    }).finally(() => {
      s && st(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((I) => {
      s && (Oi(I), I.boundProjectPath && mt(I.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), b?.(), C();
    };
  }, [e, p, T]), M.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && je?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && li(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && je?.runtimeReachable ? (Ps(!0), e.listInstalledAgentEngines({ environmentId: De }).then((r) => {
      !s || !Array.isArray(r) || (Eo(r), r.length > 0 && No(
        (b) => b && r.some((C) => C.agentId === b) ? b : r.find((C) => C.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && Eo([]);
    }).finally(() => {
      s && Ps(!1);
    })) : je?.runtimeReachable || (Eo([]), oo([])), () => {
      s = !1;
    };
  }, [e, je?.runtimeReachable, De]), M.useEffect(() => {
    if (!e?.listAgentEngineModels || !je?.runtimeReachable || !Ye) {
      oo([]);
      return;
    }
    let s = !0;
    return Ts(!0), e.listAgentEngineModels({
      environmentId: De,
      agentId: Ye
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      oo(r);
      const b = r.find((C) => C.modelId === dt) ?? r.find((C) => C.isDefault) ?? r[0];
      b ? (Pt(b.modelId), Tt(
        (C) => C && b.efforts.includes(C) ? C : b.defaultEffort ?? b.efforts[0] ?? null
      )) : (Pt(null), Tt(null));
    }).catch(() => {
      s && oo([]);
    }).finally(() => {
      s && Ts(!1);
    }), () => {
      s = !1;
    };
  }, [e, je?.runtimeReachable, De, Ye]), M.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const b = r.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), M.useEffect(() => {
    if (typeof window > "u" || k.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (x) => {
      if (!x || typeof HTMLElement > "u" || !(x instanceof HTMLElement)) return !1;
      const G = x.tagName;
      return G === "INPUT" || G === "TEXTAREA" || G === "SELECT" || x.isContentEditable ? !0 : !!x.closest?.('[contenteditable="true"]');
    }, C = (x) => {
      if (!x || typeof Element > "u" || !(x instanceof Element)) return !1;
      if (x.closest?.(s))
        return !0;
      try {
        if (x.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, I = () => {
      if (typeof document > "u") return !1;
      const x = W.current ? [W.current, document] : [document];
      for (const G of x) {
        if (G.querySelector(r))
          return !0;
        try {
          if (G.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, R = (x) => {
      x.key === "Escape" && (x.defaultPrevented || $o || Ft || lt || ce || q || Me || Ue || Ae || b(x.target) || C(x.target) || typeof document < "u" && (b(document.activeElement) || C(document.activeElement)) || I() || (x.preventDefault(), k.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", R, !1), () => window.removeEventListener("keydown", R, !1);
  }, [
    k.expandedZone,
    k.restoreExpandedZone,
    $o,
    Ft,
    lt,
    ce,
    q,
    Me,
    Ue,
    Ae
  ]), M.useEffect(() => {
    if (!jo) return;
    const s = w.project.settings.fps, r = Jr(w.project, 15), b = setInterval(() => {
      const C = p.getSnapshot().project.playhead.value, I = C + 2 >= r ? 0 : C + 2;
      p.scrubPlayhead(ae(I, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(b);
  }, [jo, w.project.settings.fps, p]);
  const { project: O } = w, nt = Jt(O), Ho = nt?.id === Os?.clipId ? nt?.takes.find((s) => s.id === Os?.takeId) : void 0, ji = nt && Ho ? { ...nt, mediaRef: Ho.mediaRef } : nt, js = O.nodeGraphs.find((s) => s.id === nt?.nodeGraphId) ?? O.nodeGraphs[0] ?? null, Ht = O.pendingBotPatches ?? [], Fs = async (s) => {
    if (!(ws || !e?.importMediaFiles)) {
      Ns(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== O.id) return;
        if (p.importMediaFiles(r)) {
          Uo((C) => ({ ...C, ...Object.fromEntries(r.map((I) => [I.filePath, I.playbackUrl])) }));
          const b = Jt(p.getSnapshot().project);
          b && p.scrubPlayhead(b.timelineStart), ee(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        le(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        Ns(!1);
      }
    }
  }, Us = (s, r) => {
    const b = s.takeCandidates ?? [];
    p.addFalTakeCandidates(b, r), Uo((C) => ({
      ...C,
      ...Object.fromEntries(b.flatMap((I) => {
        const R = s.playbackUrls?.[I.id];
        return R ? [[I.mediaRef.uri, R]] : [];
      }))
    }));
  }, Fi = async (s) => {
    if (!Fo || !e?.falRunQueue || xt.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    xt.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), Us(r, s.durationSec ?? 5)), r;
    } finally {
      xt.current = !1;
    }
  }, Ui = async () => {
    if (xt.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((x) => x.enabledByUser && !x.cacheHit && x.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Fo || !r) {
      const x = await p.executeActivePlanDemo();
      x && ee(`离线演示 · ${x.messageZh}`);
      return;
    }
    const b = O.modelPoolConfig ?? ds, C = Ya(b.customFalEndpoints).filter((x) => x.modality === "video" && b.enabledModelIds.includes(x.modelId));
    xt.current = !0;
    const I = [];
    let R = "";
    try {
      ee("正在生成真实候选镜头…");
      const x = await p.executeActivePlanWithFal(async (G, A) => {
        const z = C.find((J) => J.modelId === G.providerId) ?? C.find((J) => J.category === "text-to-video");
        if (!z)
          return R = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: R } };
        const ne = Math.min(45, Math.max(2, A?.clipDurationSec ?? 5)), V = A?.params, oe = await e.falRunQueue({
          projectId: O.id,
          clipId: G.targetClipIds[0] ?? "new-shot",
          prompt: A?.prompt || G.labelZh,
          endpointIds: [z.modelId],
          durationSec: ne,
          resolution: "480p",
          confirmedMaxCostUsd: G.estimatedCostUsd,
          startImageUrl: typeof V?.startImageUrl == "string" ? V.startImageUrl : void 0,
          videoUrl: typeof V?.videoUrl == "string" ? V.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return oe.ok ? I.push({ result: oe, durationSec: ne }) : R = oe.messageZh, {
          ledger: oe.ledgerEntry,
          result: {
            ok: oe.ok,
            actualCostUsd: oe.settledCostUsd,
            outputUri: oe.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: oe.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== O.id) return;
      for (const G of I) Us(G.result, G.durationSec);
      ee(R || x?.messageZh || "生成任务未完成。");
    } catch (x) {
      le(x instanceof Error ? x.message : "无法执行生成计划。");
    } finally {
      xt.current = !1;
    }
  }, ft = O.pendingNeedsMeCards ?? [], Hs = O.conflictSessions ?? [], Gs = O.conflictAuditLog ?? [], Gt = M.useMemo(
    () => Xr(
      O.botPresence,
      w.ephemeralBotPresence
    ),
    [O.botPresence, w.ephemeralBotPresence]
  ), Hi = O.botActions ?? [];
  M.useEffect(() => (p.setCursorsPaused(Rt), () => {
    p.setCursorsPaused(!0);
  }), [p, Rt]);
  const [Gi, Zs] = M.useState(
    () => H ?? Date.now()
  ), Go = H ?? Gi;
  M.useEffect(() => {
    if (H !== void 0 || Rt || Gt.length === 0) return;
    Zs(Date.now());
    const s = setInterval(() => {
      Zs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [H, Rt, Gt]);
  const Zi = Gt.filter(
    (s) => Yr(s, Go)
  ).length, Zo = Ut?.patch ?? (ut ? Ht.find((s) => s.patchId === ut) : Ht.find((s) => !!s.gradeParams)) ?? null;
  M.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ft)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ft]);
  const Ko = M.useMemo(() => {
    const s = O.collaborationRoom ?? ct(
      pe,
      P ?? [],
      O.defaultResponderBotId
    );
    return s.messages.length === 0 && P && P.length > 0 ? { ...s, messages: [...P] } : s;
  }, [
    O.collaborationRoom,
    O.defaultResponderBotId,
    pe,
    P
  ]), Re = Ko.defaultResponderBotId ?? O.defaultResponderBotId ?? pe.find((s) => s.isDefaultLead)?.botId ?? pe[0]?.botId ?? null, Ki = pe.find((s) => s.botId === Re) ?? null, be = M.useMemo(
    () => pe.filter(un),
    [pe]
  ), tt = Re ?? be[0]?.botId ?? null, At = tt ? gi[tt] ?? null : null;
  M.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = O.id;
    return Ss(void 0), _n(async (b) => {
      const C = p.getSnapshot().projectLoadEpoch, I = kt.current, R = Lt.current, x = await s({ projectId: r }), G = () => b() && p.isCurrentProject(r, C) && R === Lt.current;
      if (G() && !x.stale && !x.error && I === kt.current) {
        kt.current = x.bindingSignature, Ss(x.groupTitle);
        const A = $e.current, z = /* @__PURE__ */ new Map();
        for (const [V, oe] of A)
          p.getCollaborationRoom().messages.some((J) => J.messageId === V && J.turnTrace?.state === "working") && z.set(V, oe);
        if (await p.mergeOrcaGroupHistory(x.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => G() && x.bindingSignature === kt.current
        }), !G()) return;
        const ne = p.getCollaborationRoom().messages;
        for (const [V, oe] of z)
          if (!ne.some((J) => J.messageId === V && J.turnTrace?.state === "working")) {
            const J = p.findConvergedCollaborationMessage(V, oe.target.turnTag) ?? ne.find((ve) => ve.messageId === V);
            if (await An(p, J, e), !G()) return;
            A.delete(V);
          }
      }
    }, 3e3);
  }, [e, p, O.id, w.projectChatEpoch, To]);
  const Ks = be.length > 0;
  M.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Ks))
      return _n(async (r) => {
        const b = p.getSnapshot().projectLoadEpoch, C = Lt.current, I = await s({ projectId: O.id });
        r() && !I.stale && C === Lt.current && p.isCurrentProject(O.id, b) && p.setTeamLiveStatus(I.members);
      }, 2e3);
  }, [e, p, O.id, w.projectChatEpoch, Ks, To]), M.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = $e.current;
    let b = !1, C = !1, I, R = 1 / 0;
    const x = () => !b && p.isCurrentChatSession(O.id, w.projectChatEpoch), G = async (ne, V, oe = !1, J) => {
      if (!x() || J !== void 0 && Ze.current !== J)
        return;
      const { turnTag: ve, botName: he } = ne.target, te = V.status === "working";
      if (V.interimText?.trim() && (ne.interimText = V.interimText), V.status === "failed") {
        if (!oe && !Ec.test(V.error ?? "") && ++ne.failures < 3) return;
        ne.blocked = !0;
      } else
        ne.failures = 0, te && (ne.expiresAt = Math.min(ne.maxWallClockAt, Date.now() + Io));
      const Be = V.activitySteps?.length ? V.activitySteps : void 0, Ce = Be?.map((xe) => xe.kind === "tool" && xe.state === "running").lastIndexOf(!0) ?? -1, Vt = V.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ce >= 0 ? `正在运行：${Be?.[Ce]?.label}（第 ${Ce + 1} 步）` : `正在思考下一步…${Be?.length ? `（已记录 ${Be.length} 步）` : ""}`, it = `msg_orca_${ve}`, ho = {
        recordHistory: !1,
        content: te ? ne.interimText : V.status === "done" ? V.replyText || `「${he}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ne.interimText, `无法获取「${he}」的回复：${V.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Be ? { activitySteps: Be } : {},
          thinkingSummary: te ? Vt : void 0,
          agentStatusDetail: V.agentStatusDetail ?? (te ? "thinking" : V.status),
          completedAtMs: te ? void 0 : Date.now()
        },
        toolCalls: V.toolCalls.length ? V.toolCalls.map(({ name: xe, state: vt }, yt) => ({
          callId: `${ve}_${yt}`,
          toolName: xe,
          argsPreview: "",
          outputSummary: vt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(vt) ? "failed" : /done|success|complete|finish/i.test(vt) ? "succeeded" : te ? "running" : "interrupted"
        })) : void 0
      };
      if (V.status === "done") {
        const xe = p.getCollaborationRoom().messages.find((na) => na.messageId === it), vt = xe ? void 0 : p.findConvergedCollaborationMessage(it, ve), yt = xe ?? vt, sa = vt && !V.replyText?.trim() ? vt.content : ho.content ?? yt?.content, rn = yt?.turnTrace ?? { turnId: ve, state: "done", toolCalls: [] };
        (!yt || !!xe && !xe?.turnTrace || await p.receiveChatActionReply({
          ...yt,
          messageId: it,
          content: sa ?? yt.content,
          turnTrace: {
            ...rn,
            ...ho.trace,
            turnId: ve,
            state: "done",
            toolCalls: ho.toolCalls ?? rn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && x() && (J === void 0 || Ze.current === J) && r.delete(it);
      } else if (p.getCollaborationRoom().messages.some((xe) => xe.messageId === it))
        p.updateCollaborationMessageTurnState(it, te ? "working" : "blocked", ho);
      else {
        const xe = p.findConvergedCollaborationMessage(it, ve);
        xe && xe.turnTrace?.state !== "working" && r.delete(it);
      }
    }, A = (ne) => {
      if (!x() || C || ![...r.values()].some((oe) => !oe.blocked)) return;
      const V = Date.now() + ne;
      V >= R || (clearTimeout(I), R = V, I = setTimeout(() => {
        R = 1 / 0, z();
      }, ne));
    }, z = async () => {
      if (!(C || !x())) {
        C = !0;
        try {
          const ne = [...r.values()].filter((oe) => oe.blocked ? !1 : Date.now() < oe.expiresAt ? !0 : (G(oe, { ...oe.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), V = (oe) => r.has(`msg_orca_${oe.turnTag}`);
          for (let oe = 0; oe < ne.length && x(); oe += 5) {
            const J = ne.slice(oe, oe + 5).filter(({ target: te }) => V(te));
            if (!J.length) continue;
            const ve = Ze.current, he = await s.call(e, { targets: J.map(({ target: te }) => te) }).catch((te) => ({
              ok: !1,
              error: te instanceof Error ? te.message : String(te)
            }));
            if (!x() || Ze.current !== ve) return;
            for (const te of J) {
              if (!V(te.target) || Ze.current !== ve) continue;
              const Be = he.ok ? he.replies.find((Ce) => Ce.requestId === te.target.requestId && Ce.botId === te.target.botId) : void 0;
              await G(
                te,
                Be ?? {
                  ...te.target,
                  status: "failed",
                  toolCalls: [],
                  error: he.ok ? "Orca 未返回对应回执。" : he.error
                },
                !he.ok && "stale" in he && he.stale,
                ve
              );
            }
            if (he.ok && x() && Ze.current === ve && (he.relayStatus && ao(he.relayStatus), he.relayedTargets?.length)) {
              const te = Date.now(), Be = [];
              for (const Ce of he.relayedTargets) {
                const Vt = `msg_orca_${Ce.turnTag}`;
                r.has(Vt) || (r.set(Vt, {
                  target: Ce,
                  expiresAt: te + Io,
                  maxWallClockAt: te + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Be.push({
                  messageId: Vt,
                  senderType: "bot",
                  senderId: Ce.botId,
                  senderName: Ce.botName,
                  content: `已接力发送给「${Ce.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Ce.botId],
                  sourceCarrier: t,
                  turnTrace: {
                    turnId: Ce.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Ce.chatId,
                    startedAtMs: te,
                    ...Ce.environment ? { orcaChatEnvironment: Ce.environment } : {}
                  },
                  createdAtIso: new Date(te).toISOString()
                }));
              }
              Be.length > 0 && (p.appendCollaborationMessages(Be, pe, !1), A(500));
            }
          }
        } finally {
          C = !1, A(1e3);
        }
      }
    };
    return ro.current = A, A(500), () => {
      b = !0, clearTimeout(I), ro.current = () => {
      };
    };
  }, [e, O.id, w.projectChatEpoch, p]);
  const zi = M.useMemo(
    () => Va({
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!je?.runtimeReachable,
      linkedBotCount: be.length
    }),
    [be.length, je?.runtimeReachable]
  );
  M.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: fe,
      activeProjectRevision: O.revision,
      carrier: t === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Re,
      linkedStudioBots: be.map((s) => s.botId),
      permissionMode: O.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: ft.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    fe,
    O.revision,
    t,
    Re,
    be,
    O.permissionMode,
    ft
  ]);
  const Bt = () => {
    if (e?.discoverStudioBots) {
      st(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: fe
      }).then((s) => {
        kt.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        ht(s), co(r), As(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), E(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        st(!1);
      });
      return;
    }
    Wo();
  }, Vi = (s, r, b) => {
    const I = pe.find((R) => R.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: I,
        projectPath: fe,
        action: r,
        attachVideoStudioMcp: b
      }).then((R) => {
        K(null), U(R.ok ? "success" : "error"), E(R.messageZh), R.ok && Bt();
      });
      return;
    }
    co(
      (R) => R.map((x) => {
        if (x.botId !== s) return x;
        const G = r === "bind", A = G && (x.signals.hasVideoStudioMcp || !!b);
        return {
          ...x,
          linkState: G ? A ? "linked_ready" : "needs_mcp_setup" : x.signals.hasVideoStudioMcp || x.signals.installedOvsSkills.length > 0 || x.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...x.signals,
            hasVideoStudioMcp: A,
            explicitProjectBinding: G
          }
        };
      })
    ), K(null), U("success"), E(
      r === "bind" ? `已将「${I}」加入当前工程协作绑定。` : `已将「${I}」移出当前工程协作绑定。`
    );
  }, zs = () => {
    const s = pe.filter(
      (R) => R.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((R) => R.linkState !== "unrelated_hidden"), b = s.filter((R) => R.linkState === "unrelated_hidden"), C = (R) => ({
      botId: R.botId,
      displayName: R.displayName,
      agent: R.agent,
      specialtySummary: R.specialtySummary,
      hasVideoStudioMcp: R.signals.hasVideoStudioMcp,
      installedOvsSkills: [...R.signals.installedOvsSkills],
      soulCapabilityTag: R.signals.soulCapabilityTag,
      paused: R.paused,
      linkState: R.linkState,
      ...R.hostLabel !== void 0 ? { hostLabel: R.hostLabel } : {},
      ...R.isRemoteHost !== void 0 ? { isRemoteHost: R.isRemoteHost } : {},
      ...R.server !== void 0 ? { server: R.server } : {}
    }), I = [];
    return r.length > 0 && I.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Z,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(C)
    }), b.length > 0 && I.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Z,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(C)
    }), I;
  }, Vs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Qe(!0), Ge(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Z),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        ie(s), we(
          r.length > 0 ? r : zs()
        );
      }).catch((s) => {
        Ge(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        Qe(!1);
      });
      return;
    }
    f || we(zs());
  }, zo = (s) => {
    se(s), Ge(null), He(null), Y(!0), Vs();
  }, Wi = (s) => {
    if (Ge(null), e?.importOrcaGroupToProject) {
      Oe(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: fe
      }).then((A) => {
        to(A), _o(A.groupName), Xe("success"), He(
          A.messageZh ?? `已成功接入并绑定团队「${A.groupName}」。`
        ), A.defaultResponderBotId && p.setDefaultResponderBotId(A.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: A.linkedBotIds
        }), Bt();
      }).catch((A) => {
        Ge(
          A instanceof Error ? A.message : "接入团队失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const r = Se.find((A) => A.groupId === s.groupId), b = [
      ...r?.members ?? [],
      ...pe.filter((A) => A.origin === "orca_real_bot").map((A) => ({
        botId: A.botId,
        displayName: A.displayName,
        agent: A.agent,
        specialtySummary: A.specialtySummary,
        hasVideoStudioMcp: A.signals.hasVideoStudioMcp,
        installedOvsSkills: [...A.signals.installedOvsSkills],
        soulCapabilityTag: A.signals.soulCapabilityTag,
        paused: A.paused,
        linkState: A.linkState,
        ...A.hostLabel !== void 0 ? { hostLabel: A.hostLabel } : {},
        ...A.isRemoteHost !== void 0 ? { isRemoteHost: A.isRemoteHost } : {},
        ...A.server !== void 0 ? { server: A.server } : {}
      }))
    ], C = new Map(b.map((A) => [A.botId, A])), I = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((A) => C.get(A)).filter((A) => !!A) : r?.members ?? [];
    if (I.length === 0) {
      Ge("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const R = I.find((A) => A.botId === s.defaultResponderBotId) ?? I[0], x = s.groupName ?? r?.name ?? "Orca 协作群", G = I.map((A) => A.displayName);
    _o(x), R && p.setDefaultResponderBotId(R.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: I.map((A) => A.botId)
    }), to({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Z,
      groupName: x,
      linkedBotIds: I.map((A) => A.botId),
      defaultResponderBotId: R?.botId ?? null,
      memberStatuses: I.map((A, z) => ({
        roleKey: `group-member-${z + 1}`,
        requestedName: A.displayName,
        displayName: A.displayName,
        botId: A.botId,
        state: A.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: A.botId === R?.botId,
        hasVideoStudioMcp: A.hasVideoStudioMcp
      })),
      ...Z === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: pn(
          x,
          G,
          fe
        )
      } : {},
      messageZh: `已接入团队「${x}」（共 ${I.length} 位成员：${G.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    }), Xe("success"), He(
      `已接入团队「${x}」（共 ${I.length} 位成员：${G.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    );
  }, Ws = async (s) => {
    to(s), ie(s.modeUsed), _o(s.groupName);
    const r = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      Ro(!1), Xe("success"), He(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Bt();
      return;
    }
    const C = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (C ? await Et(C) : !1) ? (Ro(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Xe("info"), He(
      s.targetHintZh ?? s.messageZh ?? fo
    )) : (Xe("warning"), He(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Xe("info"), He(
      s.targetHintZh ?? s.messageZh ?? fo
    ))) : (Ro(!0), Xe("warning"), He(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Bt();
  }, qi = (s) => {
    if (Ge(null), e?.provisionTeamFromTemplate) {
      Oe(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: fe
      }).then((z) => Ws(z)).catch((z) => {
        Ge(
          z instanceof Error ? z.message : "生成建队指令失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const r = Qa(s.templateId);
    if (!r) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((z) => s.selectedRoleKeys.includes(z.roleKey)) : r.members, C = s.groupName?.trim() || r.defaultGroupName, I = b.map((z, ne) => {
      const V = s.memberNameOverrides?.[z.roleKey]?.trim() || z.defaultName;
      return {
        roleKey: z.roleKey,
        requestedName: V,
        displayName: V,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? z.roleKey === s.defaultLeadRoleKey : ne === 0,
        hasVideoStudioMcp: !1
      };
    }), R = b.map((z, ne) => ({
      name: s.memberNameOverrides?.[z.roleKey]?.trim() || z.defaultName,
      purpose: z.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? z.roleKey === s.defaultLeadRoleKey : ne === 0
    })), x = Ja({
      groupName: C,
      members: R,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = R.map(
      (z) => Xa({
        name: z.name,
        purpose: z.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), A = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: x,
      targetHintZh: fo,
      offerCommands: G,
      modeUsed: Z,
      groupName: C,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: I,
      ...Z === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: pn(
          C,
          I.map((z) => z.displayName),
          fe
        )
      } : {},
      messageZh: fo
    };
    Ws(A);
  }, Qi = (s) => {
    if (Ge(null), e?.refreshTemplateProvisioningStatus) {
      Oe(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: fe
      }).then((r) => {
        to(r), ie(r.modeUsed);
        const b = r.memberStatuses.filter(
          (C) => C.state === "ready_linked"
        ).length;
        Xe(b > 0 ? "success" : "info"), He(
          r.messageZh ?? `已刷新：当前已就绪 ${b} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Bt();
      }).catch((r) => {
        Ge(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    Xe("info"), He(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Ji = (s, r) => {
    const b = async (C) => {
      if (!C.ok) {
        K(C.botPromptText || null), U("error"), E(C.messageZh);
        return;
      }
      if (C.cardPoppedInOrca === !0) {
        xo(!1), K(null), U("success"), E(C.messageZh);
        return;
      }
      if (K(C.botPromptText), !await Et(C.botPromptText)) {
        xo(!0), U("warning"), E(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (xo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        U("warning"), E(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      U("info"), E(C.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((C) => b(C)).catch((C) => {
        K(null), U("error"), E(
          C instanceof Error ? C.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const C = Wa({ name: s, purpose: r }), I = qa(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: C,
        targetHintZh: I,
        messageZh: I
      });
    } catch (C) {
      K(null), U("error"), E(
        C instanceof Error ? C.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, qs = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: be.map((b) => b.botId)
    }), co(
      (b) => b.map((C) => ({ ...C, isDefaultLead: C.botId === s }))
    );
    const r = pe.find((b) => b.botId === s);
    ee(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Vo = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: fe ?? O.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        r = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      r = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return ri(r), r;
  }, Qs = (s, r) => {
    if (!io || us(s) || r && r.length > 0) return !1;
    const b = [
      ...pe,
      ...Ct(Re)
    ].flatMap(
      (C) => [C.botId, C.displayName, C.displayName.replace(/\s+/g, ""), C.alias, C.mentionHandle].filter((I) => !!I).map((I) => I.trim().replace(/^@/, "").toLowerCase())
    );
    return er(s, b).length === 0;
  }, Js = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Zt = async (s, r) => {
    if (Qs(r.content, r.explicitMentions)) {
      le(Js);
      return;
    }
    const b = $e.current, C = () => $e.current === b && p.isCurrentChatSession(O.id, w.projectChatEpoch);
    if (!C()) return;
    ks(({ [s]: R, ...x }) => x);
    let I;
    try {
      const R = Date.now(), x = O.tracks.flatMap((z) => z.clips), G = r.rotateOnModelChange ?? hi, A = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: t,
        requireOrca: !0,
        ...De && !r.environmentId ? { environmentId: De } : {},
        ...At && !G && !r.preferredSessionId && tt ? {
          preferredSessionId: At,
          preferredSessionBotId: tt
        } : {},
        ...Ye && !r.agentId ? { agentId: Ye } : {},
        ...dt && !r.modelId ? { modelId: dt } : {},
        ...jt && !r.effort ? { effort: jt } : {},
        ...G ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: O.name.slice(0, 256),
          width: O.settings.width,
          height: O.settings.height,
          fps: O.settings.fps,
          clipCount: x.length,
          durationSec: x.reduce((z, ne) => Math.max(
            z,
            $t(ne.timelineStart) + $t(ne.sourceRange.duration)
          ), 0),
          defaultResponderBotId: io ? void 0 : Re ?? void 0,
          liveProject: O
        }
      });
      if (!C()) return;
      if (G && A?.ok && Mt(!1), A?.dispatchedTargets?.length) {
        const z = Date.now();
        no((J) => {
          const ve = { ...J };
          for (const he of A.dispatchedTargets)
            he.botId && he.chatId && (ve[he.botId] = he.chatId);
          return ve;
        }), p.appendCollaborationMessages(A.dispatchedTargets.map((J) => ({
          messageId: `msg_orca_${J.turnTag}`,
          senderType: "bot",
          senderId: J.botId,
          senderName: J.botName,
          content: `已发送给「${J.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [J.botId],
          sourceCarrier: t,
          turnTrace: {
            turnId: J.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: J.chatId,
            startedAtMs: R,
            orcaChatEnvironment: J.environment
          },
          createdAtIso: new Date(R).toISOString()
        })), pe, !1);
        const ne = p.getCollaborationRoom().messages, V = [];
        let oe = !1;
        for (const J of A.dispatchedTargets) {
          const ve = `msg_orca_${J.turnTag}`;
          if (ne.some(
            (te) => te.messageId === ve && te.turnTrace?.state === "working"
          ))
            b.set(ve, {
              target: J,
              expiresAt: z + Io,
              maxWallClockAt: z + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), oe = !0;
          else {
            const te = p.findConvergedCollaborationMessage(ve, J.turnTag);
            te && V.push(te);
          }
        }
        oe && ro.current(500);
        for (const J of V)
          if (await An(p, J, e), !C()) return;
      }
      A?.failedTargets?.length ? I = {
        error: A.error || A.messageZh,
        errorCode: A.errorCode,
        recoverableActions: A.recoverableActions,
        botIds: A.failedTargets.map(({ botId: z }) => z)
      } : !A?.ok || !A.messageId ? I = {
        error: A?.error ?? A?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: A?.errorCode,
        recoverableActions: A?.recoverableActions
      } : A.dispatchedTargets?.length || (I = { messageId: A.messageId });
    } catch (R) {
      I = { error: R instanceof Error ? R.message : String(R), botIds: r.explicitMentions };
    }
    if (I && C()) {
      const R = I;
      ks((x) => ({ ...x, [s]: R }));
    }
  }, Xi = async () => {
    Ze.current += 1;
    const s = Ze.current;
    for (const [r] of $e.current)
      p.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if ($e.current.clear(), ao(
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
        projectId: O.id,
        ...Do?.activeChainId ? { rootUserMessageId: Do.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ze.current === s && p.isCurrentChatSession(O.id, w.projectChatEpoch) && ao(r.relayStatus);
    }
    ee("已停止团队协作，后续接力已取消。");
  }, Xs = M.useRef(/* @__PURE__ */ new Set()), Ys = O.name && O.name.trim() && O.name.trim() !== "未命名工程" ? O.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Kt = async (s) => {
    le(null);
    const r = us(s.content);
    if (r === "/handoff-orca") {
      await Vo();
      return;
    }
    if (Qs(s.content)) {
      le(Js);
      return;
    }
    const b = `${O.id}:${w.projectChatEpoch}`, C = O.tracks.every((G) => G.clips.length === 0), I = Ko.messages.length > 0;
    let R = s.content;
    if (!Co(r) && C && !I && !Xs.current.has(b) && (Xs.current.add(b), e?.manageAestheticSim))
      try {
        const G = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ys,
          limit: 5
        });
        if (!p.isCurrentChatSession(O.id, w.projectChatEpoch))
          return;
        if (G.ok && G.rules.length > 0) {
          const A = gr(G.rules);
          A && !R.includes("[OVS-Aesthetic-SIM]") && (R = `${A}

${R}`);
        }
      } catch {
      }
    if (!Co(r) && be.length > 0) {
      const G = `msg_u_${crypto.randomUUID()}`;
      p.appendCollaborationMessages([{
        messageId: G,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: t,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], pe, !1), await Zt(G, { ...s, content: R });
      return;
    }
    const x = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: t
      },
      Ct(Re)
    );
    if (!x.ok) {
      le(x.messageZh);
      return;
    }
    Co(r) && ee(x.summaryZh), x.linkedPatchId && et(x.linkedPatchId);
  }, Wo = () => {
    if (!e?.probeOrcaHost) {
      ht(cs);
      return;
    }
    st(!0), e.probeOrcaHost().then((s) => {
      ht(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      st(!1);
    });
  }, en = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Wo();
    });
  }, qo = async () => {
    const s = fe ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (mt(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), _t(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((b) => {
        p.setGitHubBinding(b);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Yi = async () => {
    po(!0), gt(null);
    try {
      const s = await qo();
      if (!s)
        return gt(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return gt(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return gt(Po(s)), null;
    } finally {
      po(!1);
    }
  }, tn = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), mt(s.filePath), _t(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, on = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, fe, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== fe && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), mt(r.filePath), _t(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, ea = (s) => {
    $s(!0), le(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), C = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Fe["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: t,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: b
      };
      p.appendCollaborationMessages([C], pe), ee(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && et(r.patchIds[0]);
    }).finally(() => {
      $s(!1);
    });
  }, ta = (s, r) => {
    po(!0), gt(null), Bc({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: fe,
      bindProject: qo
    }).then((b) => {
      gt(b.statusMessage);
    }).catch((b) => {
      gt(Po(b));
    }).finally(() => {
      po(!1);
    });
  }, sn = (s) => {
    le(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      le(r.error ?? "采纳提案失败");
      return;
    }
    ut === s && et(null), ee("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, zt = async (s, r, b) => {
    if (!Je.current.has(s.decisionId)) {
      if (le(null), s.providerBudgetRequest) {
        const C = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const I = e?.rejectUniversalProviderBudget;
          Je.current.add(s.decisionId), eo(new Set(Je.current));
          try {
            I && await Promise.resolve(I({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            Je.current.delete(s.decisionId), eo(new Set(Je.current)), p.removePendingNeedsMeCard(s.decisionId), ee(
              F === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const I = r.payload?.maxBudgetCeilingUsd, R = typeof I == "number" && Number.isFinite(I) && I > 0 ? I : C.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              F === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          Je.current.add(s.decisionId), eo(new Set(Je.current));
          try {
            const x = await e.approveUniversalProviderBudget({
              projectId: C.projectId,
              providerId: C.providerId,
              modelId: C.modelId,
              inputSha256: C.inputSha256,
              maxBudgetCeilingUsd: R,
              decisionId: s.decisionId
            });
            if (!x.ok) {
              le(x.messageZh);
              return;
            }
            p.removePendingNeedsMeCard(s.decisionId), ee(
              F === "zh-CN" ? `已授权 ${C.modelId} 单次上限 $${x.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${C.modelId} up to $${x.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const G = be.find((z) => z.botId === Re) ?? be[0], A = io && G ? `@${G.displayName} ` : "";
            Kt({
              content: `${A}已批准 ${C.modelId} 单次预算上限 $${x.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${x.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (x) {
            le(
              x instanceof Error ? x.message : F === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            Je.current.delete(s.decisionId), eo(new Set(Je.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
        const C = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, I = p.resolveConflict({
          conflictId: s.conflictId,
          executionMode: "manual_apply",
          expectedRevision: p.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: C
        });
        I.ok ? (pt(null), ee(
          `已采纳冲突方案（${I.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : le(I.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const C = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (C) {
          if (r.actionType === "cancel")
            p.rejectTimelineEditProposal(C), ee("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const R = p.applyTimelineEditProposal(C, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            R.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(R.messageZh);
          } else {
            const R = p.applyTimelineEditProposal(C, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            R.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(R.messageZh);
          }
          return;
        }
        const I = p.getSnapshot().activeExecutionPlan;
        if (I && (!s.planId || I.planId === s.planId)) {
          const R = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, x = p.approveExecutionPlan({
            plan: I,
            action: r.actionType,
            ...b ? { stepOverrides: b } : {},
            ...R !== void 0 ? { raisedRunCostCapUsd: R } : {}
          });
          if (!x.ok) {
            le(x.messageZh);
            return;
          }
          if (x.cancelled) {
            ee(x.messageZh);
            return;
          }
          Ui();
          return;
        }
        if (r.payload?.redoBots) {
          p.dismissNeedsMeCard(s.decisionId), ee("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        p.dismissNeedsMeCard(s.decisionId), ee("已按你的选择处理待决策项。");
      }
    }
  }, nn = (s, r) => {
    const b = r.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const I = s.options.find((R) => R.actionType === "downgrade_local");
      if (I) {
        zt(s, I);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const I = s.options.find((R) => R.actionType === "cancel");
      if (I) {
        zt(s, I);
        return;
      }
    }
    const C = s.options.find((I) => I.recommended) ?? s.options[0];
    C && (zt(s, C), ee(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, an = (s) => {
    const r = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      le(r.messageZh);
      return;
    }
    le(null), ee(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, oa = async (s, r) => {
    let b = r?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const I = p.getSnapshot().project, R = p.exportProvider.createDefaultLocalRenderSpec(I, r?.localRender);
      b = await e.captureOverlayAssets(I, R, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: b });
    const C = p.getSnapshot().lastExportPreview;
    if (e && C) {
      const I = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${C.fileName}.txt` : C.fileName,
        mimeType: C.mimeType,
        ...I ? { bytes: I.encode(C.content) } : {}
      });
    }
  }, Et = async (s) => {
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
  return /* @__PURE__ */ me.jsxs(
    "div",
    {
      ref: W,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: k.layoutStyle,
      "data-theme": de,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": t,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(k.isResizing),
      "data-expanded-zone": k.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ me.jsx(
          ec,
          {
            projectName: O.name,
            locale: F,
            carrierMode: t,
            linkedGroupLabel: Is ?? (be.length > 0 ? `Orca 协作群 · ${be.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Ki?.displayName ?? null,
            splitCompareOpen: Ke,
            pluginProposalsOpen: Ae,
            orcaConnection: O.orcaConnection,
            orcaHostProbe: je,
            activeBotCount: Zi,
            pendingProposalCount: Ht.length,
            pendingNeedsMeCount: ft.length,
            githubBinding: O.githubBinding,
            orcaPopoverOpen: q,
            githubPopoverOpen: Me,
            systemPopoverOpen: Ue,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              Ee(!1), ye(!1), Te((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ee(!1), ye(!1), Pe((s) => !s);
            },
            onToggleSplitCompare: () => Le((s) => !s),
            onTogglePluginProposals: () => {
              Ee(!1), ye((s) => !s);
            },
            onOpenExportModal: () => {
              Bs("otio"), Lo(!0);
            },
            onToggleLocale: () => re((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              Te(!1), Pe(!1), ye(!1), Ee((s) => !s);
            }
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ me.jsx(
          ir,
          {
            open: Ae,
            locale: F,
            pendingPatches: Ht,
            pendingNeedsMeCards: ft,
            activeExecutionPlan: w.activeExecutionPlan,
            conflictSessions: Hs,
            autoApprovePolicy: O.autoApprovePolicy,
            conflictAuditLog: Gs,
            rolledBackAuditIds: O.rolledBackAuditIds ?? [],
            activeComparePatchId: Ke ? Zo?.patchId ?? null : null,
            activeCompareCandidateId: Ke ? Ut?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: bs,
            onClose: () => ye(!1),
            onAcceptPatch: sn,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), ut === s && et(null);
            },
            onToggleComparePatch: (s) => {
              pt(null), Ke && ut === s ? Le(!1) : (et(s), Le(!0));
            },
            onSelectNeedsMeOption: zt,
            onFreeformNeedsMeReply: nn,
            onToggleSplitCompareCandidate: (s, r) => {
              Ke && Ut?.candidateId === s ? (Le(!1), pt(null)) : (et(null), pt({ candidateId: s, patch: r }), Le(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: an
          }
        ),
        /* @__PURE__ */ me.jsx(
          ar,
          {
            open: q,
            locale: F,
            projectName: O.name,
            orcaHostProbe: je,
            orcaConnection: O.orcaConnection,
            orcaGroupTitle: Cs,
            discoveredBots: pe,
            boundProjectPath: fe,
            probing: Ls,
            onClose: () => Te(!1),
            onRecheckHost: Wo,
            onOpenOrcaApp: Vo,
            onImportTeam: () => {
              Te(!1), zo("import-group");
            },
            onBindAndWatchProject: qo,
            onCopyText: Et
          }
        ),
        /* @__PURE__ */ me.jsx(
          rr,
          {
            open: Me,
            locale: F,
            githubBinding: O.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(fe) ? null : fe,
            busy: $i,
            statusMessage: Li,
            onClose: () => Pe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Yi : void 0,
            onRunAction: ta
          }
        ),
        /* @__PURE__ */ me.jsx(
          cr,
          {
            open: Ue,
            locale: F,
            revision: O.revision,
            invariantsValid: w.invariants.valid,
            boundProjectPath: fe,
            diagnostics: Ni,
            statusNote: Di,
            onClose: () => Ee(!1),
            onOpenProjectFile: e?.openProjectFile ? tn : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                uo(!1), Ds(void 0), Uo({}), Le(!1), ee(null), le(null), mt(s.orcaConnection?.boundProjectPath ?? null), _t("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                _t(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => on() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => on(!0) : void 0,
            onOpenModelSettings: () => lo(!0)
          }
        ),
        /* @__PURE__ */ me.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ me.jsx(
                tc,
                {
                  canUndoChatActions: (s) => p.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    p.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    p.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, r, b) => {
                    p.confirmChatMedia(
                      s,
                      r,
                      b,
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
                  teamLiveStatus: w.teamLiveStatus,
                  locale: F,
                  demoBusy: Bi,
                  demoStatusMessage: Ei,
                  pendingPatches: Ht,
                  takeProposals: w.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Ke ? Zo?.patchId ?? null : null,
                  activeCompareCandidateId: Ke ? Ut?.candidateId ?? null : null,
                  guardrailMessage: wi,
                  permissionMode: O.permissionMode,
                  budgetGuard: O.budgetGuard,
                  costLedger: O.costLedger,
                  activeExecutionPlan: w.activeExecutionPlan,
                  pendingNeedsMeCards: ft,
                  conflictSessions: Hs,
                  autoApprovePolicy: O.autoApprovePolicy,
                  conflictAuditLog: Gs,
                  rolledBackAuditIds: O.rolledBackAuditIds,
                  roomTitle: Is,
                  orcaGroupTitle: Cs,
                  roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!je?.runtimeReachable,
                  discoveredBots: pe,
                  defaultResponderBotId: Re,
                  roomMessages: Ko.messages,
                  harnessManifest: zi,
                  continueInOrcaNote: ai,
                  orcaDispatchFeedback: Ao,
                  projectName: O.name,
                  environments: ci,
                  activeEnvironmentId: De,
                  onSelectEnvironment: (s) => {
                    di(s), Pt(null), Tt(null);
                  },
                  installedEngines: Bo,
                  loadingEngines: ui,
                  engineModels: wo,
                  loadingModels: pi,
                  selectedAgentId: Ye,
                  selectedModelId: dt,
                  selectedEffort: jt,
                  onSelectEngine: (s) => {
                    No(s), Pt(null), Tt(null), At && Mt(!0);
                  },
                  onSelectModel: (s, r) => {
                    Pt(s), r && Tt(r), At && Mt(!0);
                  },
                  onSelectEffort: (s) => {
                    Tt(s), At && Mt(!0);
                  },
                  memberSessions: mi,
                  activeSessionId: At,
                  loadingSessions: fi,
                  onOpenSessionsPopover: () => {
                    const s = Re ?? be[0]?.botId;
                    !s || !e?.listMemberSessions || (Ms(!0), e.listMemberSessions({ environmentId: De, memberId: s }).then((r) => so(r)).catch(() => so([])).finally(() => Ms(!1)));
                  },
                  onSelectSession: (s) => {
                    tt && no((r) => ({
                      ...r,
                      [tt]: s
                    })), Mt(!1);
                  },
                  onCreateNewSession: () => {
                    const s = tt;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: De,
                      memberId: s,
                      ...Ye ? { agentId: Ye } : {},
                      ...dt ? { modelId: dt } : {},
                      ...jt ? { effort: jt } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (no((b) => ({
                        ...b,
                        [s]: r.session.sessionId
                      })), so((b) => [r.session, ...b]), Mt(!1), ee(`已为成员开启新对话：${r.session.title}`)) : le(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: De,
                      sessionId: s,
                      title: r
                    }).then((b) => {
                      b.ok && so(
                        (C) => C.map((I) => I.sessionId === s ? { ...I, title: b.title } : I)
                      );
                    });
                  },
                  mentionOnlyMode: io,
                  onToggleMentionOnlyMode: (s) => vi(s),
                  onSteerNowMessage: (s) => {
                    Kt({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return ee(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const b = Ao[s.messageId], C = b && "error" in b ? b.botIds : void 0;
                    if (r.kind === "cold_launch")
                      no((I) => {
                        const R = { ...I };
                        for (const x of C ?? (tt ? [tt] : []))
                          delete R[x];
                        return R;
                      }), Zt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: C,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const I = wo.find((x) => x.modelId !== dt) ?? wo[0], R = Bo.find((x) => x.agentId !== Ye) ?? Bo[0];
                      I && Pt(I.modelId), R && No(R.agentId), Zt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: C,
                        agentId: r.agentId ?? R?.agentId,
                        modelId: r.modelId ?? I?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      Zt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: C
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    xs(s ?? Re ?? null), Rs(r ?? "soul"), Oo(!0);
                  },
                  queuedFollowUps: Ci,
                  nativeFollowUp: be.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: qs,
                  onOpenManageBotsDrawer: () => St(!0),
                  onOpenImportOrcaGroupWizard: () => zo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => zo("create-template"),
                  onContinueInOrca: Vo,
                  canRetryOrcaReply: (s) => !!$e.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = $e.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const b = Date.now();
                    r.expiresAt = b + Io, r.maxWallClockAt = Math.max(r.maxWallClockAt, b + 30 * 6e4), p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), ro.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = Ao[s.messageId];
                    r && "error" in r && Zt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Kt,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: bs,
                  onUpsertNeedsMeCard: Jn,
                  onDismissNeedsMeCard: Xn,
                  onInterruptTurn: (s) => {
                    const r = $e.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), ee(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Si((r) => [...r, s]), ee(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: ea,
                  onSendInstruction: (s) => void Kt({ content: s }),
                  defaultAestheticScopeTag: Ys,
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
                    }), !r.ok) || await Kt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    Bs("local-render"), Lo(!0);
                  },
                  onAcceptPatch: sn,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), ut === s && et(null);
                  },
                  onToggleComparePatch: (s) => {
                    pt(null), Ke && ut === s ? Le(!1) : (et(s), Le(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    p.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    p.setExecutionPermissionMode(s, {
                      syncPermissionMode: e?.setPermissionMode,
                      prepareMedia: e?.prepareChatMedia,
                      probeMedia: e?.probeChatMedia,
                      confirmMedia: e?.confirmChatMedia,
                      importMedia: e?.importActionLocalMedia
                    }), ee({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const b = O.budgetGuard?.cycleCostCapUsd ?? 20, C = Math.max(b, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: C
                    }), ee(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${C.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    le(null);
                    const s = p.runDemoCostApprovalScenario();
                    ee(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    le(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    ee(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    le(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && ee(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: zt,
                  onFreeformNeedsMeReply: nn,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Ke && Ut?.candidateId === s ? (Le(!1), pt(null)) : (et(null), pt({ candidateId: s, patch: r }), Le(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: an,
                  shotRoutingPreview: Pi,
                  onOpenModelSettings: () => lo(!0),
                  virtualGroupRelayStatus: Do,
                  onStopTeamCollaboration: () => {
                    Xi();
                  },
                  onTriggerShotRoutingPreview: () => {
                    le(null);
                    const s = p.previewShotModelRouting(!0);
                    Ti(s);
                    const r = s.filter(
                      (C) => C.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (C, I) => C + I.estimatedCostUsd,
                      0
                    );
                    ee(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((C) => C.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              $.embedBotChat && k.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                ss,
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
              /* @__PURE__ */ me.jsx(
                oc,
                {
                  locale: F,
                  embedBotChat: $.embedBotChat,
                  project: O,
                  activeClip: ji,
                  auditioning: !!Ho,
                  activeGraph: js,
                  playbackUrls: Ai,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: fe,
                  luts: O.luts,
                  playhead: O.playhead,
                  isPlaying: jo,
                  canUndo: w.canUndo,
                  canRedo: w.canRedo,
                  cursorsHidden: Rt,
                  splitCompareOpen: Ke,
                  splitPositionPct: xi,
                  comparePatch: Zo,
                  isExpanded: k.expandedZone === "preview",
                  onToggleExpand: k.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Fs(s) : void 0,
                  onOpenProject: e?.openProjectFile ? tn : void 0,
                  onGenerateFirstShot: () => {
                    k.restoreExpandedZone(), ke(!0), N((s) => s + 1);
                  },
                  onTogglePlay: () => uo((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ri((s) => !s),
                  onToggleSplitCompare: () => Le((s) => !s),
                  onChangeSplitPosition: _i
                }
              ),
              X && k.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                ss,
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
              /* @__PURE__ */ me.jsx(
                lr,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    sc,
                    {
                      project: O,
                      clip: nt,
                      focusPrompt: Ie,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Fo,
                      quote: e?.falQuote,
                      run: Fi,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && uo(!1), r;
                      },
                      audition: (s, r) => {
                        uo(!1), Ds({ clipId: s, takeId: r }), p.selectClip(s);
                        const b = Jt(p.getSnapshot().project);
                        b && p.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => lo(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: be.filter((s) => !s.paused).length,
                  open: X,
                  project: O,
                  activeClip: nt,
                  activeGraph: js,
                  luts: O.luts,
                  onToggleOpen: () => ke((s) => !s),
                  onUpdateColorGrade: (s, r, b) => p.updateColorGrade(s, r, b),
                  onUpdateLut3d: (s, r, b, C) => p.updateLut3d(s, r, b, C),
                  onUpdateAudioMix: (s, r, b) => {
                    const C = O.tracks.filter((I) => I.kind === "audio").map((I) => I.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: b,
                        bgmTrackIds: C
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    p.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    p.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, b) => {
                    p.setClipTransition(s, r, b);
                  },
                  onApplyCommercialMotion: (s, r, b) => {
                    p.applyCommercialMotionTemplate(s, r, b);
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
                  onApplyProgrammaticMotion: (s, r, b) => {
                    p.applyProgrammaticMotionTemplate(s, r, b);
                  },
                  onClearProgrammaticMotion: (s) => {
                    p.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: ni,
                  onApplyMathExplainer: (s, r) => {
                    p.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    p.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, b) => {
                    p.upsertSubtitleCue(s, r, b);
                  }
                }
              )
            ]
          }
        ),
        k.expandedZone === "none" && /* @__PURE__ */ me.jsx(
          ss,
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
        /* @__PURE__ */ me.jsx(
          nc,
          {
            onImportMedia: e?.importMediaFiles ? () => void Fs() : void 0,
            importingMedia: ws,
            locale: F,
            project: O,
            tracks: O.tracks,
            playhead: O.playhead,
            selectedClipId: O.selectedClipId ?? null,
            botPresence: Gt,
            botActions: Hi,
            choreoEnteringTargets: w.choreoEnteringTargets,
            canUndo: w.canUndo,
            canRedo: w.canRedo,
            lastTimelineError: w.lastTimelineError,
            nowMs: Go,
            trackDensity: k.trackDensity,
            onChangeTrackDensity: k.setTrackDensity,
            isExpanded: k.expandedZone === "timeline",
            onToggleExpand: k.toggleExpandTimeline,
            onSelectClip: (s) => p.selectClip(s),
            onScrubPlayhead: (s) => p.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => p.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => p.splitClipAtFrame(s, r),
            onMoveClip: (s, r, b) => p.moveClip(s, r, b),
            onTrimClip: (s, r, b) => p.trimClip(s, r, b),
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
            onUpsertSubtitleCue: (s, r, b) => {
              p.upsertSubtitleCue(s, r, b);
            },
            onUndo: () => p.undo(),
            onRedo: () => p.redo(),
            onBeginTimelineTransaction: () => p.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              p.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ me.jsx(
          ic,
          {
            presence: Gt,
            containerRef: W,
            hidden: Rt,
            nowMs: Go
          }
        ),
        /* @__PURE__ */ me.jsx(
          dr,
          {
            hostAdapter: e,
            project: O,
            open: $o,
            initialFormat: Mi,
            manifests: O.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => Lo(!1),
            onPlanExport: oa
          }
        ),
        /* @__PURE__ */ me.jsx(
          ur,
          {
            open: Ft,
            locale: F,
            modelPoolConfig: O.modelPoolConfig,
            budgetGuard: O.budgetGuard,
            costLedger: O.costLedger,
            cycleSpentUsd: O.cycleSpentUsd,
            onClose: () => lo(!1),
            onUpdateModelPool: (s) => {
              const r = p.updateModelPoolConfig(s);
              ee(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = p.updateBudgetGuard(s);
              ee(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: Et,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? en : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          pr,
          {
            open: lt,
            locale: F,
            discoveredBots: pe,
            defaultResponderBotId: Re,
            probeDurationMs: ki,
            refreshing: Ls,
            statusMessage: y,
            statusTone: j,
            handoffPromptText: Q,
            autoExpandPrompt: oi,
            onClose: () => St(!1),
            onRefresh: Bt,
            onAuthorizeBot: Vi,
            onSetDefaultLead: qs,
            onProposeNewBot: Ji,
            onCopyPrompt: Et,
            onOpenRoleSoulEditor: (s, r) => {
              St(!1), xs(s ?? Re ?? null), Rs(r ?? "soul"), Oo(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          hr,
          {
            open: yi,
            locale: F,
            initialTab: bi,
            bots: pe.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Ii ?? Re,
            environmentId: De,
            onClose: () => Oo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          mr,
          {
            open: ce,
            initialTab: ue,
            locale: F,
            provisioningMode: Z,
            existingGroups: Se,
            discoveredBots: pe,
            loadingGroups: qe,
            busy: Ne,
            provisioningResult: To,
            statusMessage: Yn,
            statusTone: ei,
            errorMessage: si,
            autoExpandPrompt: ti,
            onClose: () => Y(!1),
            onRefreshGroups: Vs,
            onImportGroup: Wi,
            onProvisionTemplate: qi,
            onRefreshTemplateStatus: Qi,
            onCopyGuidedSetup: Et,
            onOpenOrcaApp: en
          }
        )
      ]
    }
  );
}
const jc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "1adff1550dc02ce9d2eb9abf0753c7d2e1d9f927",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: tr
});
function Fc(h, e) {
  const t = ia.createRoot(h);
  return t.render(cn.createElement(Bn, e)), {
    rerender(o) {
      t.render(cn.createElement(Bn, o));
    },
    unmount() {
      t.unmount();
    }
  };
}
export {
  Gc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Zc as ActiveStudioSessionPointerSchema,
  Ql as AestheticScoreBadge,
  Fl as AestheticTasteFeedbackPopover,
  Kc as BANNED_TEAM_JARGON_TOKENS,
  Fe as BOT_ROLE_DEFAULTS,
  zc as BUILTIN_DIRECTOR_SKILL_IDS,
  Vc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ca as BotActionEventSchema,
  Wc as BotDrivenParameterPatchSchema,
  Ia as BotPresenceStateSchema,
  qc as BuiltinDirectorSkillIdSchema,
  Qc as CLIP_TRANSITION_PRESET_IDS,
  Hl as COMMERCIAL_MOTION_TEMPLATES,
  Gl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Jc as ClipTransitionPresetIdSchema,
  Nn as ClipTransitionSchema,
  Xc as CollaborationRoomStateSchema,
  Fn as CommercialMotionBaseParamsSchema,
  jn as CommercialMotionTemplateIdSchema,
  Yc as DEFAULT_FAL_MODEL_CATALOG,
  ds as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  el as DEFAULT_POSTPROCESSING_STACK,
  tl as DIRECTOR_SKILLS_CATALOG,
  ol as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  sl as DirectorSkillCatalogEntrySchema,
  nl as DirectorSkillUpstreamSourceSchema,
  ka as GitHubBindingStateSchema,
  il as GitHubBotActionRequestSchema,
  al as MATH_EXPLAINER_TEMPLATES,
  rl as MATH_EXPLAINER_TEMPLATE_IDS,
  cl as MIT_GL_TRANSITION_MANIFEST,
  Zl as MOTION_3D_PRESETS,
  ll as MOTION_3D_PRESET_IDS,
  ga as MathExplainerSceneSchema,
  ra as Motion3DPresetIdSchema,
  En as Motion3DSceneSchema,
  ic as MultiBotCursorLayer,
  Ua as NeedsMeDecisionCardSchema,
  za as ORCA_PLUGIN_INSTALL_COMMAND,
  tr as OVS_CORE_SCHEMA_VERSION,
  dl as OrcaBotServerInfoSchema,
  ul as OrcaHostProbeResultSchema,
  pl as OrcaHostProbeResultV2Schema,
  hl as PRESET_VIDEO_TEAM_TEMPLATES,
  Kl as PROGRAMMATIC_MOTION_TEMPLATES,
  ml as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  gl as PluginSidebarCockpitStateSchema,
  fl as PostprocessingStackSchema,
  va as ProgrammaticMotionParamsSchema,
  vl as ProgrammaticMotionSceneSchema,
  fa as ProgrammaticMotionTemplateIdSchema,
  wt as ProjectDocumentSchema,
  yl as ProposeNewStudioBotResultSchema,
  bl as StudioBotCapabilityRecordSchema,
  Il as StudioCarrierModeSchema,
  Cl as StudioHostCapabilitiesSchema,
  fo as TEAM_CREATION_HANDOFF_HINT_ZH,
  Sl as TeamProvisioningError,
  kl as TeamProvisioningResultSchema,
  jc as VENDOR_PROVENANCE,
  Jl as VisualTreatmentCard,
  Bn as WorkbenchApp,
  Ac as WorkbenchStore,
  ba as applyConfirmedBotPatchToProject,
  Ra as applyTimelineEditProposalInProject,
  Pl as assertSafeCliBotRef,
  pn as buildGuidedGroupSetupPayload,
  Tl as buildMultiBotCollabPrompt,
  Xa as buildSanitizedOfferCommand,
  Wa as buildSingleBotCreationPromptZh,
  qa as buildSingleBotCreationTargetHintZh,
  Ja as buildTeamCreationBotPromptZh,
  Ml as classifyStudioBotLinkState,
  Ct as createBuiltinLocalPerspectiveBots,
  ct as createDefaultCollaborationRoomState,
  Va as createDefaultHarnessManifest,
  Rl as createDefaultPostprocessingStack,
  xl as createInitialProject,
  ae as createRationalTime,
  Ka as createStudioHostCapabilities,
  _e as createTimeRange,
  ya as fromBridgeV1ApplyBotPatch,
  _l as fromBridgeV1GitHubSyncAction,
  Al as getDirectorSkillById,
  Bl as getDirectorSkillsForRole,
  El as getMitTransitionManifestEntry,
  Ar as getMotion3DPreset,
  Zr as getProgrammaticMotionTemplate,
  Ta as inspectTimelineForProject,
  Yr as isBotPresenceActive,
  wl as isBuiltinDirectorSkillId,
  zl as listCommercialMotionTemplates,
  Nl as listMitTransitionPresets,
  Vl as listMotion3DPresets,
  Wl as listProgrammaticMotionTemplates,
  Ol as matchExplicitDirectorSkillIdInText,
  Fc as mountWorkbenchUi,
  Ma as proposeTimelineEditInProject,
  Xl as resolveActiveClipTransitionAtPlayhead,
  Yl as resolveClipCommercialMotion,
  Ga as routeRoomMessage,
  Dl as sanitizeSafeCliBotRef,
  $l as searchOfflineFalModels,
  Ea as selectModelForShot,
  Ll as toBridgeV1Snapshot,
  ot as validateProjectInvariants
};
