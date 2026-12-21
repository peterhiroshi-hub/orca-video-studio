/* Bundled offline from IcestoneTech/video-studio-core@7cd0ca76a766ca00620e43d3e755e8b4564d388c (@ovs/workbench-ui) */
import { r as T, j as me, c as ia, R as cn } from "./react-vendor.js";
import { aG as ls, D as gs, createTimeRange as _e, ClipSchema as Dt, S as aa, B as $t, aH as ra, M as En, createRationalTime as ae, aI as wn, aJ as Nn, v as ot, aK as ct, o as On, t as ca, aL as la, createBlankStudioProject as da, ProjectDocumentSchema as wt, AssetReferenceSchema as Qo, l as ua, aM as pa, aN as ha, aO as ma, MathExplainerSceneSchema as ga, e as fa, d as va, aP as ya, _ as Fe, af as ba, aQ as Ia, aR as Ca, aS as Sa, aT as ka, a as Pa, aU as Ta, aV as Ma, aW as Ra, aX as xa, a7 as ln, aE as _a, ab as Aa, aY as Ba, ah as ds, aZ as Ea, a_ as wa, a4 as Na, a$ as Oa, b0 as dn, b1 as Da, b2 as Jo, b3 as $a, b4 as La, b5 as ja, b6 as Fa, b7 as Ua, a9 as Ct, parseOvsActionsFromReply as mo, orcaHistoryFingerprint as go, b8 as bt, b9 as Xo, extractFallbackLocalMediaActionsFromReply as Yo, ba as Ha, bb as us, routeRoomMessage as Ga, ac as Za, bc as Co, bd as Ka, a8 as un, ar as za, aa as Va, be as Wa, bf as qa, bg as Qa, bh as Ja, bi as Xa, bj as pn, ai as Ya, extractRawMentionHandles as er, bk as fo, O as tr } from "./core-schema.js";
import { bl as Zc, bm as Kc, bn as zc, BUILTIN_DIRECTOR_SKILL_IDS as Vc, bo as Wc, bp as qc, BuiltinDirectorSkillIdSchema as Qc, X as Jc, bq as Xc, br as Yc, ax as el, bs as tl, DIRECTOR_SKILLS_CATALOG as ol, DIRECTOR_SKILLS_UPSTREAM_SOURCE as sl, DirectorSkillCatalogEntrySchema as nl, DirectorSkillUpstreamSourceSchema as il, bt as al, MATH_EXPLAINER_TEMPLATES as rl, MATH_EXPLAINER_TEMPLATE_IDS as cl, x as ll, bu as dl, bv as ul, bw as pl, bx as hl, aF as ml, by as gl, bz as fl, c as vl, bA as yl, bB as bl, bC as Il, bD as Cl, bE as Sl, bF as kl, bG as Pl, bH as Tl, as as Ml, bI as Rl, bJ as xl, createInitialProject as _l, bK as Al, getDirectorSkillById as Bl, getDirectorSkillsForRole as El, E as wl, isBuiltinDirectorSkillId as Nl, bL as Ol, matchExplicitDirectorSkillIdInText as Dl, bM as $l, aw as Ll, am as jl } from "./core-schema.js";
import { I as or, W as Dn, D as vo, d as hn, e as sr, f as nr, P as ir, O as ar, G as rr, S as cr, g as lr, E as dr, h as ur, i as pr, T as hr, j as mr, k as Po, l as gr } from "./workbench-modals.js";
import { A as Ul } from "./workbench-modals.js";
import { D as fr, q as vr, s as yr, v as br, t as Ir, u as Cr, w as Sr, x as kr, y as Pr, A as Tr, B as Mr, z as Rr, E as xr, F as _r, G as $n, H as Yt, I as ps, J as Ln, K as So, m as Ar, d as jn, f as Fn, g as Un, T as Nt, L as Hn, O as Br, Q as mn, R as gn, S as Er, U as ko, V as fn, X as vn, Y as yn, Z as bn, _ as wr, $ as Nr, a0 as Or, a1 as Dr, a2 as $r, a3 as Lr, a4 as jr, a5 as es, a6 as Fr, a7 as Ur, a8 as Hr, a9 as Gr, n as Zr } from "./ovs-engines.js";
import { o as Gl, aa as Zl, M as Kl, P as zl, ab as Vl, ac as Wl, ad as ql } from "./ovs-engines.js";
import { r as Kr, p as zr, b as hs, g as Vr, B as Wr, d as ts, c as os, f as Jt, e as qr, h as Qr, m as Jr, i as Xr, A as Yr, j as ec, k as ss, P as tc, F as oc, l as sc, M as nc, n as ic } from "./workbench-components.js";
import { o as Jl, V as Xl, q as Yl, s as ed } from "./workbench-components.js";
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
  const e = h.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = ac.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = o.length, a = n > 0 ? "external_enhanced" : "builtin_ready", c = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : _r;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: i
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
      const h = Date.now(), e = await zr(), o = Math.max(0, Date.now() - h);
      return {
        connectorId: In,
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
  const o = e.exportProvider ?? fs, t = new kr(h);
  return t.register(rc()), t.register(cc(o)), Pr(t, e.aiProviders), t.register(new Tr(e.aeBridge)), t.register(new Mr()), t.register(new Rr()), t.register(xr()), t;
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
async function Pn(h, e, o) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: u } = c, g = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? m : void 0,
      u
    ]), S = g(c.filePath);
    if (a.has(S)) continue;
    const f = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in f) {
      n.push(f.error);
      continue;
    }
    const v = g("pending" in f ? f.pending.filePath : f.filePath);
    a.has(v) || ("pending" in f ? i.push(f.pending) : t.push({ ...c, filePath: f.filePath })), a.add(S), a.add(v);
  }
  return { ready: t, pending: i, warnings: n };
}
class pc {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (We(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of o.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, t.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function hc(h, e) {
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
function Wt(h, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function Tn(h, e, o) {
  return Nn.parse({ id: o, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Gn(h, e) {
  const o = (c) => gs(c, e), t = (c, l) => {
    const d = Math.round(($t(c) + $t(l)) * e);
    return ae(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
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
function Zn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function mc(h, e) {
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
function Kn(h, e, o, t = !1) {
  const i = o ? h.tracks.find((n) => n.id === o) : h.tracks.find((n) => n.kind === e);
  if (o) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = Zn(o);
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
function gc(h, e) {
  try {
    if (Kn(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function fc(h, { action: e, media: o }, t) {
  const i = h.settings.fps, n = (v) => ae(v, i), a = (v) => Math.round($t(v) * i), c = (v, M, _ = 0) => v ?? (M === void 0 ? _ : Math.round(M * i)), l = (v, M, _ = !1) => {
    const k = Kn(h, v, M, _);
    if (k) return { track: k, project: h };
    const D = M ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${t}_track`), B = wn.parse({ kind: v, id: D, name: mc(v, D) });
    return { track: B, project: { ...h, tracks: [...h.tracks, B] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: M = h.settings.width, height: _ = h.settings.height, fps: k = i } = e, D = k === i ? h : Gn(h, k);
    return { project: { ...D, name: v ?? h.name, settings: { ...D.settings, width: M, height: _, fps: k } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const v = e.type === "add_shot_clip" ? e : void 0, M = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), _ = v?.trackKind ?? (M && v ? h.tracks.find((p) => p.id === M)?.kind ?? Zn(M) : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), k = l(_, M, !!v?.trackKind);
    if (k.track.locked) throw new Error("轨道已锁定。");
    const D = o ? Math.floor(o.durationSeconds * i + 1e-6) : c(v?.durationFrames, v?.durationSec, 3 * i), B = _e(n(0), n(Math.max(1, Math.round(D))));
    if (e.type === "import_local_media" && o) {
      const p = {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: B,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      };
      if (e.replaceTrack) {
        const W = Dt.parse({
          id: t,
          name: e.title ?? o.name ?? "素材",
          timelineStart: n(c(e.startFrame, e.startSec, 0)),
          sourceRange: B,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: p
        }), w = Wt(k.project, k.track, []);
        return { project: Yt(w, k.track.id, W), primary: W };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const W = Mn(o.filePath), w = k.track.clips.find(
          (L) => Mn(L.mediaRef.uri) === W
        );
        if (w) {
          const L = {
            ...w,
            name: e.title ?? o.name ?? w.name,
            sourceRange: B,
            mediaRef: { ...w.mediaRef, ...p }
          };
          return {
            project: Wt(
              k.project,
              k.track,
              k.track.clips.map((F) => F.id === w.id ? L : F)
            ),
            primary: L,
            warning: `目标轨道 ${k.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${o.filePath}`
          };
        }
      }
    }
    const H = k.track.clips.reduce((p, W) => Math.max(p, a(W.timelineStart) + a(W.sourceRange.duration)), 0), $ = Dt.parse({
      id: t,
      name: e.title ?? v?.label ?? o?.name ?? "分镜",
      timelineStart: n(c(e.startFrame, e.startSec, H)),
      sourceRange: B,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: B,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? Tn(v.transitionIn, Math.min(0.5, D / i), `${t}_in`) : void 0
    });
    return { project: Yt(k.project, k.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const v = l("subtitle");
    let M = e.subtitleId ?? `${t}_cue`, _ = e.subtitleId ? v.track.clips.find((L) => L.subtitleCues.some((F) => F.id === M)) : void 0, k = _?.subtitleCues.find((L) => L.id === M);
    const D = c(e.startFrame, e.startSec, a(k ? k.range.startTime : h.playhead)), B = c(e.endFrame, e.endSec, k ? D + a(k.range.duration) : D + Math.round(2 * i));
    if (B <= D) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), F = B - D;
      for (const re of v.track.clips) {
        const de = re.subtitleCues.find(
          (ge) => ge.text.trim() === L && a(ge.range.startTime) === D && a(ge.range.duration) === F
        );
        if (de) {
          _ = re, k = de, M = de.id;
          break;
        }
      }
    }
    const H = aa.parse({ id: M, text: e.text, range: _e(n(D), n(B - D)), style: e.style ?? k?.style }), $ = _ ?? v.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), p = $ ?? Dt.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: _e(n(0), n(B)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), W = p.subtitleCues.some((L) => L.id === M) ? p.subtitleCues.map((L) => L.id === M ? H : L) : [...p.subtitleCues, H], w = {
      ...p,
      subtitleCues: W,
      sourceRange: { ...p.sourceRange, duration: n(Math.max(B, a(p.sourceRange.duration))) }
    };
    return { project: Wt(v.project, v.track, $ ? v.track.clips.map((L) => L.id === p.id ? w : L) : [...v.track.clips, w]), primary: { ...w, timelineStart: n(D) } };
  }
  if (e.type === "update_color_grade") {
    const v = h.nodeGraphs.find((N) => N.nodes.some((P) => P.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const M = Vr(h.luts), _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, k = _ && M.find((N) => N.id === _ || N.title === _), D = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, B = (N) => typeof N == "number" && Number.isFinite(N) ? N : void 0, H = (N, P, q) => Math.max(P, Math.min(q, N)), $ = B(e.exposure), p = B(e.contrast), W = B(e.saturation), w = B(e.temperature), L = B(e.warmth), F = $ !== void 0 || p !== void 0 || W !== void 0 || w !== void 0 || L !== void 0, re = !!(e.lutPreset && !k && D === void 0);
    if (re && !F) {
      const N = M.map((P) => P.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${N}。`);
    }
    let de = w;
    de === void 0 && L !== void 0 && (de = Math.abs(L) <= 1 ? L * 100 : L);
    const ge = de === void 0 ? D : H(de, -100, 100), X = v.nodes.map((N) => {
      if (N.kind === "lut_3d" && k) return { ...N, params: { ...N.params, lutId: k.id } };
      if (N.kind !== "color_grade") return N;
      const P = $ !== void 0 ? H($, -6, 6) : N.params.exposure, q = p !== void 0 ? H(p, 0, 3) : N.params.contrast, Te = W !== void 0 ? H(W, 0, 3) : N.params.saturation, Me = ge ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: P, contrast: q, saturation: Te, temperature: Me } };
    }), ke = k && X.some((N) => N.kind === "lut_3d") && !h.luts.some((N) => N.id === k.id), Ie = re ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: ke ? [...h.luts, k] : h.luts,
        nodeGraphs: h.nodeGraphs.map((N) => N.id === v.id ? { ...v, nodes: X } : N)
      },
      ...Ie ? { warning: Ie } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), g = h.tracks.find((v) => d ? v.id === d : u ? v.clips.some((M) => M.id === u) : v.kind === "video"), S = u ? g?.clips.find((v) => v.id === u) : g?.clips[m ?? -1];
  if (!g || !S) throw new Error("未找到目标片段。");
  if (g.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Wt(h, g, g.clips.filter((v) => v.id !== S.id)) };
  if (e.type === "split_clip") {
    const v = n(c(e.atFrame, e.atSec, a(h.playhead))), M = ps(h, S.id, v), _ = M.tracks.find((k) => k.id === g.id)?.clips.find((k) => a(k.timelineStart) === v.value);
    return { project: M, primary: _ };
  }
  if (e.type === "move_clip") {
    const v = n(c(e.startFrame, e.startSec, a(S.timelineStart)));
    return { project: Ln(h, S.id, e.targetTrackId ?? g.id, v), primary: { ...S, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = a(S.sourceRange.startTime), M = e.inFrame ?? v, _ = v + a(S.sourceRange.duration), k = e.outFrame ?? c(e.durationFrames, e.durationSec, _ - M) + M;
    if (k <= M) throw new Error("修剪后的片段必须大于零帧。");
    let D = h;
    return k > _ && (D = So(D, S.id, "out", n(k - _))), M !== v && (D = So(D, S.id, "in", n(M - v))), k < _ && (D = So(D, S.id, "out", n(k - _))), { project: D, primary: D.tracks.find((B) => B.id === g.id)?.clips.find((B) => B.id === S.id) };
  }
  let f;
  if (e.type === "set_transition") {
    const v = Math.min(30, $t(S.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    f = { ...S, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Tn(e.transitionType ?? e.typeName ?? "fade", v, t) };
  } else if (e.type === "apply_motion_3d") {
    const v = ra.parse(e.preset), M = En.parse({ ...Ar(v).defaultScene, ...e.params, presetId: v });
    f = { ...S, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const v = jn.parse(e.preset), M = Fn.parse({ ...Un(v).defaultParams, ...e.params });
    f = { ...S, metadata: { ...S.metadata, commercialMotion: { templateId: v, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Wt(h, g, g.clips.map((v) => v.id === S.id ? f : v)), primary: f };
}
function ns(h, e, o) {
  let t = h, i;
  const n = [], a = [];
  let c = 0;
  e.forEach((g, S) => {
    try {
      const f = fc(t, g, `chat_${ls(o).slice(0, 14)}_${S}`);
      if (f.warning && n.push(f.warning), f.project === t) return;
      t = f.project, i ??= f.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: gs(i.timelineStart, t.settings.fps) }), a.push(g.action.type);
    } catch (f) {
      c += 1, n.push(`${g.action.type}：${f instanceof Error ? f.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((g) => g.clips.some((S) => S.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((g) => g.clips.some((S) => S.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const l = a.filter((g) => g === "add_shot_clip").length, d = a.filter((g) => g === "upsert_subtitle").length, m = a.includes("update_color_grade"), u = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: c, warnings: n, summaryZh: `已同步时间轴：${u || `${a.length} 项编辑`}` };
}
const Xt = (h) => h !== null && typeof h == "object" && !Array.isArray(h), Qt = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), is = (h) => Xt(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function vc(h, e) {
  const o = ({ revision: t, updatedAt: i, ...n }) => n;
  return !Qt(o(h), o(e));
}
function as(h) {
  const e = /* @__PURE__ */ new Map();
  for (const o of h) {
    const t = Xt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function ms(h, e, o, t) {
  if (Qt(e, h) || Qt(e, o)) return o;
  if (Qt(o, h)) return e;
  if (t && is(h) && is(e) && is(o) && (h.rate !== e.rate || h.rate !== o.rate))
    return Qt(gs(h, o.rate), o) ? e : o;
  if (Xt(e) && Xt(o) && (h === void 0 || Xt(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, ms(h?.[n], e[n], o[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (h === void 0 || Array.isArray(h))) {
    const i = as(h ?? []), n = as(e), a = as(o);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((l) => ms(i.get(l), n.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function yo(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function zn(h, e, o, t = !1) {
  const i = e.collaborationRoom, n = o.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), c = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !i?.messages.length) return h;
  const l = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const u = d.get(m.messageId), g = m.turnTrace?.actionExecution, S = u?.turnTrace?.actionExecution;
    g && (!S || !t || S.status === "proposed" && g.status !== "proposed" || S.status === "applied" && g.status === "undone") || !u && (t || m.turnTrace) || yo(m) && !yo(u) && (!t || !S) ? l.set(m.messageId, m) : u && yo(u) && !yo(m) && l.set(m.messageId, u);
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
  const o = zn(e, h, e, !0);
  return ot(o).valid ? o : e;
}
function yc(h, e, o) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== o.settings.fps;
  try {
    const i = zn(ms(h, e, o, t), e, o), n = t ? Gn(i, i.settings.fps) : i;
    if (ot(n).valid) return n;
  } catch {
  }
  return Vn(e, o);
}
function vs(h, e, o, t) {
  const i = h.tracks.find((a) => a.id === o && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = wn.parse({ id: h.tracks.some((a) => a.id === o) ? `${o}_${h.revision}` : o, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function ys(h, e) {
  return h.clips.reduce((o, t) => {
    const i = ca(_e(t.timelineStart, t.sourceRange.duration));
    return On(i, o) > 0 ? i : o;
  }, ae(0, e));
}
function Wn(h, e) {
  return ae(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function bc(h, e) {
  let o = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const c = a.kind === "audio", l = vs(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = Wn(a.durationSeconds, t), u = _e(ae(0, t), m);
    o = Yt(l.project, l.track.id, Dt.parse({
      id: d,
      name: a.name,
      timelineStart: ys(l.track, t),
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
function qn(h, e, o) {
  const t = h.mediaRef.metadata?.duration;
  return Wn(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Ic(h, e, o) {
  const t = h.settings.fps, i = vs(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === n.clipId);
  return Yt(i.project, i.track.id, Dt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? ys(i.track, t),
    sourceRange: _e(ae(0, t), qn(n, o, t)),
    mediaRef: n.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Cc(h, e) {
  const o = h.tracks.find((f) => f.kind === "take-candidates"), t = o?.clips.find((f) => f.takes.some((v) => v.id === e)), i = t?.takes.find((f) => f.id === e);
  if (!t || !i || !o) return h;
  const { track: n, project: a } = vs(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || o.locked)
    throw new Nt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = n.clips.find((f) => f.id === t.metadata?.generationTargetClipId), d = qn(i, t.sourceRange.duration.value / c, c), m = _e(
    ae(0, c),
    l && On(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? t,
    id: l?.id ?? `main_${i.id}`,
    name: l?.name ?? i.label,
    timelineStart: l?.timelineStart ?? ys(n, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...i, clipId: l?.id ?? `main_${i.id}` }]
  }, g = t.takes.filter((f) => f.id !== e), S = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((f) => f.id === n.id ? { ...f, clips: l ? f.clips.map((v) => v.id === u.id ? u : v) : [...f.clips, u] } : f.id !== o.id ? f : { ...f, clips: f.clips.flatMap((v) => v.id !== t.id ? [v] : g.length ? [{ ...v, takes: g, mediaRef: g[0].mediaRef }] : []) })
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
  const o = Dn.find(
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
function Tc(h, e) {
  const o = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (o[n] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Mc(h) {
  const e = h.audioMixSpec ?? ko(-14), o = h.voiceProfiles?.[0] ?? null;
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
function Rc(h) {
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
function xc(h) {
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
const It = 2500, Rn = 3e4, _c = "bot-group-member-";
function xn(h) {
  return h.toLowerCase().startsWith(_c);
}
function bo(h) {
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
function qt(h, e, o) {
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
  constructor(e = da(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new la(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? fs, this.connectorRegistry = o.connectorRegistry ?? lc(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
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
    return kn(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = wt.parse(e), i = t.id !== this.history.current.id, n = o && !i;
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
    const t = wt.safeParse(e);
    if (!t.success || !ot(t.data).valid) return;
    const i = t.data, n = yc(this.liveProjectBaseline, o, i), a = ot(n).valid ? n : Vn(o, i), c = this.adoptedExternalProposalIds.get(i.id), l = c?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (u) => !c.has(u.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(o, l)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(o, l), m = ts(o, l);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(l, !0);
    else {
      const u = l.revision > this.publishedRevision ? l.revision : this.allocateNextRevision(), g = { ...l, revision: u };
      this.history.patchSnapshots((S) => S === o ? g : S), this.publishedRevision = u, this.syncChoreographerLiveState(g), this.emit();
    }
    this.autoAdoptEligibleTimelineProposals();
  }
  hasTimelineStructureDiff(e, o) {
    const t = (i) => ({
      name: i.name,
      settings: i.settings,
      tracks: i.tracks,
      nodeGraphs: i.nodeGraphs,
      luts: i.luts,
      permissionMode: i.permissionMode,
      pendingTimelineProposals: i.pendingTimelineProposals,
      pendingNeedsMeCards: i.pendingNeedsMeCards,
      pendingBotPatches: i.pendingBotPatches
    });
    return JSON.stringify(t(e)) !== JSON.stringify(t(o));
  }
  hasMeaningfulExternalSyncDiff(e, o) {
    const t = (i) => ({
      ...i,
      revision: 0,
      updatedAt: "",
      orcaConnection: i.orcaConnection ? { ...i.orcaConnection, lastSyncAtIso: "" } : void 0
    });
    return JSON.stringify(t(e)) !== JSON.stringify(t(o));
  }
  needsLiveProjectSave(e) {
    return vc(e, this.liveProjectBaseline);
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
      invariants: ot(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: kn(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Tc(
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
    const t = Qo.parse(e), i = ua.parse(o), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], c = [
      ...(n.consistencyLocks ?? []).filter((u) => u.id !== i.id),
      i
    ], l = mn(a, c, {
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
    const o = Er(e), i = [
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
    const t = ko(e, o), i = this.allocateNextRevision();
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
    const t = pa.parse(e), i = ha.parse(o), n = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = n.nodeGraphs[0]?.id ?? null, d = os.find(
      (P) => P.id === t.recommendedLutId
    ), m = d && !n.luts.some((P) => P.id === d.id) ? [...n.luts, d] : [...n.luts], u = m.some(
      (P) => P.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, g = n.nodeGraphs.map((P) => ({
      ...P,
      nodes: P.nodes.map(
        (q) => q.kind === "lut_3d" ? { ...q, params: { ...q.params, lutId: u } } : q
      )
    })), S = vo[0], f = /* @__PURE__ */ new Map();
    for (const P of [...S.assets, ...n.assetReferences ?? []])
      f.set(P.id, P);
    const v = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && f.set(v, {
      id: v,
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
    for (const P of i.targetAssetIds)
      f.has(P) || f.set(P, {
        id: P,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${P})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${P}.png`],
        framingAnchor: "product_hero"
      });
    const M = [...f.values()], _ = /* @__PURE__ */ new Map();
    for (const P of n.consistencyLocks ?? [])
      _.set(P.id, P);
    for (const P of i.targetAssetIds) {
      const q = `lock_brand_${P}`;
      _.set(q, {
        id: q,
        assetId: P,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && _.set(`lock_${v}`, {
      id: `lock_${v}`,
      assetId: v,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const k = [..._.values()], D = fn({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), B = [
      ...(n.voiceProfiles ?? []).filter((P) => P.id !== D.id),
      D
    ], H = ko(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const p = t.shots.map((P) => {
      const q = Math.max(1, Math.round(P.durationSec * c)), Me = {
        id: `clip_rep_${P.shotIndex + 1}`,
        name: `${String(P.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${P.framing} (${P.cameraMotion})`,
        sourceRange: _e(
          ae(0, a),
          ae(q, a)
        ),
        timelineStart: ae($, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${P.shotIndex + 1}.mov`,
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
          framing: P.framing,
          cameraMotion: P.cameraMotion,
          visualSummary: P.visualSummary,
          cutOnBeat: P.cutOnBeat,
          breakdownId: t.id
        }
      };
      return $ += q, Me;
    }), W = Math.max(
      c,
      $ > 0 ? $ : Math.round(t.durationSec * c)
    ), w = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), L = [];
    let F = 0;
    for (let P = 0; P < W; P += w)
      L.push({
        id: `beat_rep_${F + 1}`,
        time: ae(P, a),
        strength: F % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(F / 4),
        beatIndex: F % 4,
        isDownbeat: F % 4 === 0
      }), F += 1;
    let re = 0;
    const de = t.shots.map((P) => {
      const q = Math.max(1, Math.round(P.durationSec * c)), Te = {
        id: `cue_rep_${P.shotIndex + 1}`,
        range: _e(
          ae(re, a),
          ae(q, a)
        ),
        text: P.onScreenText ?? P.voiceoverLine ?? P.visualSummary
      };
      return re += q, Te;
    }), ge = n.tracks.map((P) => {
      if (P.id === "trk_v1" && p.length > 0)
        return { ...P, clips: p };
      if (P.kind === "audio" && P.clips.length > 0) {
        const q = P.clips[0];
        return {
          ...P,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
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
      return P.kind === "subtitle" && de.length > 0 ? {
        ...P,
        clips: [
          Dt.parse({
            ...P.clips[0] ?? {
              id: `clip_captions_${P.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: ae(0, a),
            sourceRange: _e(
              ae(0, a),
              ae(W, a)
            ),
            subtitleCues: de
          })
        ]
      } : P;
    }), X = mn(M, k, {
      clipId: p[0]?.id
    }), ke = X.valid ? gn(X, { tier: "builtin_baseline" }) : null, Ie = this.allocateNextRevision(), N = {
      ...n,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: Ie,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: g,
      tracks: ge,
      selectedClipId: p[0]?.id ?? n.selectedClipId,
      playhead: ae(0, a),
      assetReferences: M,
      consistencyLocks: k,
      voiceProfiles: B,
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
    const o = this.getAuthoritativeProject(), t = vo.find((N) => N.id === e.assetPackId) ?? vo[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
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
    }), g = fn({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), S = [
      ...(o.voiceProfiles ?? []).filter((N) => N.id !== g.id),
      g
    ], f = ko(i, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? o.luts[0]?.id ?? null, M = v !== null ? os.find((N) => N.id === v) : void 0, _ = M && !o.luts.some((N) => N.id === M.id) ? [...o.luts, M] : [...o.luts], k = v !== null && _.some((N) => N.id === v) ? o.nodeGraphs.map((N) => ({
      ...N,
      nodes: N.nodes.map(
        (P) => P.kind === "lut_3d" ? { ...P, params: { ...P.params, lutId: v } } : P
      )
    })) : o.nodeGraphs, D = o.settings.fps, B = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), H = hn(B, a, 48e3), $ = vn({
      samples: H,
      sampleRateHz: 48e3,
      fps: D
    }), p = o.tracks.map((N) => {
      if (N.kind !== "audio" || N.locked || N.clips.length === 0)
        return N;
      const P = N.clips[0];
      return {
        ...N,
        clips: [
          {
            ...P,
            beatMarkers: [...$.markers]
          },
          ...N.clips.slice(1)
        ]
      };
    }), W = e.creativeBrief.trim() || o.name;
    let w = {
      ...o,
      luts: _,
      nodeGraphs: k,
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
      const N = W.split(/[.!?。\n]+/).map((q) => q.trim()).filter((q) => q.length > 0), P = wr({
        scriptLines: N.length > 0 ? N : [W],
        audioDurationSec: B,
        fps: D,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: de.id,
        audioClipId: de.clips[0].id
      });
      P.ok && (w = Nr(w, {
        trackId: re.id,
        clipId: re.clips[0].id,
        alignment: P
      }));
    }
    const ge = this.allocateNextRevision(), X = {
      ...w,
      revision: ge
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${i} LUFS)`,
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
      targetLufs: i,
      voiceProfileId: g.id,
      invariantsValid: Ie.valid,
      message: `Rough-cut ready via ${u.tier} (${$.markers.length} beats, ${F} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, i = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, n = o.tracks.find((B) => B.kind === "video"), a = o.tracks.filter((B) => B.kind === "audio"), c = a[0], l = a.find((B) => B.locked), d = a.reduce(
      (B, H) => B + H.clips.reduce(($, p) => $ + p.beatMarkers.length, 0),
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
    const m = !!c?.clips.some((B) => B.beatMarkers.length > 0);
    let u = o, g = d, S = i, f = 0;
    if (!m || e.redetect) {
      const B = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), H = hn(B, i, 48e3), $ = vn({
        samples: H,
        sampleRateHz: 48e3,
        fps: t
      });
      g = $.markers.length, S = Math.round($.estimatedBpm || i), f = Number($.elapsedMs.toFixed(2)), u = {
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
    let M = 0;
    v && !v.locked && v.clips.length > 0 && (M = yn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = bn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const _ = this.allocateNextRevision(), k = {
      ...u,
      revision: _
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${S} BPM beats`,
      apply: () => k
    }), this.publishedRevision = _;
    const D = {
      detectedBeats: g,
      estimatedBpm: S,
      snappedCuts: M,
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
    const o = this.getAuthoritativeProject(), t = Jt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = vo[0], n = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...i.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...i.locks], c = await this.consistencyEngine.compile({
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
    }, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (S) => ({
        ...S,
        revision: g,
        assetReferences: n,
        consistencyLocks: a,
        tracks: S.tracks.map((f) => ({
          ...f,
          clips: f.clips.map(
            (v) => v.id !== t.id ? v : {
              ...v,
              takes: [...v.takes, u]
            }
          )
        }))
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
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
    const o = dc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = uc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Sn];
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
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((g) => g.clips.some((S) => S.id === n))?.id ?? i.tracks.find((g) => g.kind === "video")?.id, l = await new Or({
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
      }, g.variant.status === "succeeded" && n) {
        const f = Dr(g, l.batch, {
          takeId: S
        });
        d.push(
          $r({
            take: f,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const u = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (g) => ({
        ...g,
        revision: u,
        generationBatches: [l.batch, ...g.generationBatches],
        tracks: n && d.length > 0 ? g.tracks.map((S) => ({
          ...S,
          clips: S.clips.map(
            (f) => f.id !== n ? f : {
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
  setAeParamValue(e, o) {
    this.aeParamValues = {
      ...this.aeParamValues,
      [e]: o
    }, this.emit();
  }
  resolveAeRoute(e, o = {}) {
    return Lr({
      template: e,
      hostDiscovery: kc(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof o == "string" ? Pc(o, i) : o;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Sn,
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
    const o = this.getAuthoritativeProject(), t = jr({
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
                aeBridgeSchemaVersion: Sc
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
      if (c instanceof Nt)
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
    const o = ae(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => es(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => es(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => es(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => Hn(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => bc(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Ic(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Cc(t, e));
    if (o) {
      const t = Jt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => ps(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => ps(n, e, ae(i, t))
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
        const i = t.settings.fps, n = t.tracks.find((f) => f.id === e);
        if (!n)
          throw new Nt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new Nt(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && o.kind !== "audio")
          throw new Nt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && o.kind === "audio")
          throw new Nt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let f = 0;
          for (const v of n.clips)
            f = Math.max(
              f,
              v.timelineStart.value + v.sourceRange.duration.value
            );
          c = f;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((v) => {
          const M = v.timelineStart.value, _ = M + v.sourceRange.duration.value;
          return M < c + a && _ > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > c ? {
                ...M,
                timelineStart: ae(
                  M.timelineStart.value + a,
                  i
                )
              } : M)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const f of l.tracks)
          for (const v of f.clips) d.add(v.id);
        const m = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let u = m, g = 2;
        for (; d.has(u); )
          u = `${m}_${g}`, g += 1;
        const S = {
          id: u,
          name: o.label,
          sourceRange: _e(
            ae(0, i),
            ae(a, i)
          ),
          timelineStart: ae(c, i),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: _e(
              ae(0, i),
              ae(a, i)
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
        return Yt(l, e, S);
      }
    );
  }
  moveClip(e, o, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (n) => Ln(n, e, o, t, i)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (i) => So(i, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Fr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => Ur(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (i) => Hr(i, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (i) => Gr(i, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const i = ma.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
    const a = t ? Nn.parse(t) : void 0, c = this.allocateNextRevision();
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
    const a = jn.parse(o), c = Un(a), l = Fn.parse({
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
    const n = En.parse(o), a = this.allocateNextRevision();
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
    const n = ga.parse(o), a = this.allocateNextRevision();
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
    const a = fa.parse(o), c = Zr(a), l = va.parse({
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
    const d = t !== null && !a.luts.some((u) => u.id === t) ? os.find((u) => u.id === t) : void 0;
    if (t !== null && !a.luts.some((u) => u.id === t) && !d)
      return !1;
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (u) => ({
        ...u,
        revision: m,
        luts: d && !u.luts.some((g) => g.id === d.id) ? [...u.luts, d] : u.luts,
        nodeGraphs: u.nodeGraphs.map(
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (S) => S.id === o && S.kind === "lut_3d" ? {
                ...S,
                params: { lutId: t, intensity: n }
              } : S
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
    return hs(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = qr(
      { ...t, revision: i },
      e,
      {
        ...o,
        id: n,
        provider: this.exportProvider
      }
    ), c = hs(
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
    const o = this.getAuthoritativeProject(), t = ya(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const n = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", l = Fe[c], d = {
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
      apply: (g) => {
        const S = (g.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== n.patchId
        ), f = (g.botPresence ?? []).filter(
          (M) => M.botId !== m.botId
        ), v = (g.botActions ?? []).slice(-49);
        return {
          ...g,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...S, n],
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
    }), this.publishedRevision = u, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (S) => S.patchId === e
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
      a = ba(o, n, {
        timestamp: i
      });
    } catch (S) {
      const f = S instanceof Error ? S.message : String(S);
      return this.lastTimelineError = f, this.emit(), { ok: !1, error: f };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = Fe[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, m = this.allocateNextRevision(), u = a.pendingBotPatches ?? [], g = {
      ...a,
      revision: m,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (S) => S.botId === t.authorBotId ? {
          ...S,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : S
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
      apply: () => g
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
      (c) => Ia.parse(c)
    ), i = o ? Ca.parse(o) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = Sa.parse({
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
    const o = ka.parse(e), t = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = n.tracks.find((f) => f.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", m = [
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
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: g,
        updatedAt: a,
        botPresence: m,
        botActions: [...(f.botActions ?? []).slice(-46), ...u],
        pendingBotPatches: S
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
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
      schemaVersion: Pa,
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
    const o = wt.parse(e);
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
    for (const f of t.pendingBotPatches ?? [])
      i.set(f.patchId, f);
    for (const f of e.pendingBotPatches ?? [])
      i.set(f.patchId, f);
    const n = /* @__PURE__ */ new Map();
    for (const f of t.botPresence ?? [])
      n.set(f.botId, f);
    for (const f of e.botPresence ?? [])
      n.set(f.botId, f);
    const a = /* @__PURE__ */ new Map();
    for (const f of t.botActions ?? [])
      a.set(f.id, f);
    for (const f of e.botActions ?? [])
      a.set(f.id, f);
    const c = this.adoptedExternalProposalIds.get(t.id), l = new Map(
      (t.pendingTimelineProposals ?? []).map((f) => [f.proposalId, f])
    );
    for (const f of e.pendingTimelineProposals ?? [])
      c?.has(f.proposalId) || l.set(f.proposalId, f);
    const d = new Map(
      (t.pendingNeedsMeCards ?? []).map((f) => [f.decisionId, f])
    );
    for (const f of e.pendingNeedsMeCards ?? [])
      d.set(f.decisionId, f);
    const m = o.preserveLocalTracks ? t.tracks : e.tracks.map((f) => {
      const v = t.tracks.find((k) => k.id === f.id);
      if (!v) return f;
      const M = new Set(f.clips.map((k) => k.id)), _ = v.clips.filter(
        (k) => !M.has(k.id)
      );
      return _.length === 0 ? f : {
        ...f,
        clips: [...f.clips, ..._]
      };
    }), u = Math.max(e.revision, this.publishedRevision) + 1, g = wt.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: u,
      tracks: m,
      botPresence: Array.from(n.values()),
      botActions: Array.from(a.values()).slice(-50),
      pendingBotPatches: Array.from(i.values()),
      pendingTimelineProposals: Array.from(l.values()),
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
    if (!this.hasMeaningfulExternalSyncDiff(t, g)) {
      o.preserveLocalTracks || (this.liveProjectBaseline = g), this.autoAdoptEligibleTimelineProposals();
      return;
    }
    this.hasTimelineStructureDiff(t, g) ? this.history.execute({
      label: `Live Sync 合并外部修订 #${u}`,
      apply: () => g
    }) : this.history.patchSnapshots((f) => f === t ? g : f), this.publishedRevision = u, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = g, this.projectLoadEpoch++, this.projectChatEpoch++);
    const S = ts(t, g);
    S && this.choreographer.startChoreography(S, void 0, !1), this.syncChoreographerLiveState(g), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Ta(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Ma(o, e);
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
    }, n = Ra(t, {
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
    this.history.execute({
      label: `应用时间线提案 ${e}`,
      apply: () => c
    }), this.publishedRevision = a;
    let l = this.adoptedExternalProposalIds.get(t.id);
    return l || (l = /* @__PURE__ */ new Set(), this.adoptedExternalProposalIds.set(t.id, l)), l.add(e), c.selectedClipId !== t.selectedClipId && (this.selectedClipId = c.selectedClipId ?? null), this.lastTimelineError = null, this.emit(), {
      ...n,
      appliedRevision: a,
      project: c
    };
  }
  autoAdoptEligibleTimelineProposals() {
    const e = this.getAuthoritativeProject();
    if (e.permissionMode !== "generate_without_asking" && e.permissionMode !== "auto_execute")
      return;
    const o = this.adoptedExternalProposalIds.get(e.id), t = [...e.pendingTimelineProposals ?? []];
    for (const i of t)
      o?.has(i.proposalId) || i.requiresNeedsMe || i.appliedToMainTrack || i.operations.some((n) => n.op === "ripple_delete_clip") || this.applyTimelineEditProposal(i.proposalId, {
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
  setExecutionPermissionMode(e, o) {
    const t = xa.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
      return o?.syncPermissionMode ? Promise.resolve(o.syncPermissionMode(t)).then(() => {
      }) : Promise.resolve();
    const c = this.getAuthoritativeProject().id, l = this.projectChatEpoch, d = this.autonomousDrainQueue.then(async () => {
      const m = () => {
        if (!this.isCurrentChatSession(c, l)) return !1;
        const g = this.getAuthoritativeProject().permissionMode;
        return g === "generate_without_asking" || g === "auto_execute";
      };
      if (!m() || (o?.syncPermissionMode && await Promise.resolve(o.syncPermissionMode(t)), !m()) || (this.autoAdoptEligibleTimelineProposals(), !m())) return;
      const u = [...this.getCollaborationRoom().messages];
      for (const g of u) {
        if (!m()) break;
        const S = this.getCollaborationRoom().messages.find(
          (k) => k.messageId === g.messageId
        ), f = S?.turnTrace?.actionExecution;
        if (!S || !f || (S.messageId.startsWith("msg_orca_history_") || S.turnTrace?.turnId?.startsWith("msg_orca_history_")) && !this.pairedTerminalHistoryIds.get(c)?.has(S.messageId)) continue;
        if ((f.pendingMediaAuthorizations?.length ?? 0) > 0 && o?.prepareMedia && await this.drainPendingMediaAuthorizationsForMessage(
          S.messageId,
          o,
          m
        ), !m()) break;
        const M = this.getCollaborationRoom().messages.find(
          (k) => k.messageId === g.messageId
        ), _ = M?.turnTrace?.actionExecution;
        if (M && _?.pendingActions && We(_) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(c, _.batchKey),
          M
        ) && (!_.pendingActions.some(
          (D) => D.type === "import_local_media"
        ) || o?.importMedia || o?.prepareMedia))
          try {
            await this.applyChatActions(
              M,
              _,
              _.pendingActions,
              o?.importMedia,
              o?.prepareMedia,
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
  async drainPendingMediaAuthorizationsForMessage(e, o, t) {
    if (!o.prepareMedia) return;
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((l) => l.messageId === e), a = n?.turnTrace?.actionExecution;
    if (!n || !a || !a.pendingMediaAuthorizations?.length) return;
    const c = this.collectMessageBatchLockKeys(i.id, n, a.batchKey);
    if (this.tryAcquireBatchLocks(c))
      try {
        const l = [...a.pendingMediaAuthorizations ?? []];
        for (const d of l) {
          if (!t()) break;
          const m = this.findConvergedCollaborationMessage(e, n.turnTrace?.turnId) ?? this.getCollaborationRoom().messages.find((f) => f.messageId === e), u = m?.turnTrace?.actionExecution;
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
            const M = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, k = _.turnTrace?.actionExecution ?? u, D = v ? (k.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : k.pendingMediaAuthorizations ?? [], B = (k.pendingActions?.length ?? 0) + D.length;
            this.commitChatActions(M, _, {
              ...k,
              pendingMediaAuthorizations: D,
              proposalCount: B,
              skippedCount: k.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...k.warnings ?? [], f])],
              status: k.appliedCount > 0 ? "applied" : B > 0 ? "proposed" : "skipped"
            });
          };
          try {
            const f = await o.prepareMedia(g, u.batchKey).catch((v) => ({
              error: v instanceof Error ? v.message : "无法核验本机素材。"
            }));
            if (!t()) break;
            if ("error" in f) {
              S(f.error, !0);
              continue;
            }
            if ("ready" in f && f.ready && o.importMedia) {
              const v = await o.importMedia(f.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
              if (!t()) break;
              if (!v.ok) {
                S(v.error, !0);
                continue;
              }
              const M = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((p) => p.messageId === m.messageId) ?? m, k = _.turnTrace?.actionExecution ?? u;
              if (!k.pendingMediaAuthorizations?.some((p) => p.requestId === d.requestId))
                continue;
              const D = ns(
                M,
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
              const H = (k.pendingMediaAuthorizations ?? []).filter(
                (p) => p.requestId !== d.requestId
              ), $ = (k.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(D.project, _, {
                ...k,
                pendingMediaAuthorizations: H,
                proposalCount: $,
                appliedCount: k.appliedCount + D.appliedCount,
                summaryZh: D.summaryZh,
                status: "applied"
              });
            }
          } catch (f) {
            t() && S(f instanceof Error ? f.message : "无法导入本机素材。", !0);
          }
        }
      } finally {
        this.releaseBatchLocks(c);
      }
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, ln(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = _a.parse({
      ...o.budgetGuard ?? Aa,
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
    const o = this.getAuthoritativeProject(), t = Ba.parse({
      ...o.modelPoolConfig ?? ds,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? ds;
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
      (n) => Ea({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = wa.parse({
      ...o.autoApprovePolicy ?? Na,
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
    const o = this.getAuthoritativeProject(), t = Oa(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = wt.parse({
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
    const o = this.getAuthoritativeProject(), t = dn(o, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const u = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (g) => ({
            ...g,
            revision: u,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (S) => S.planId !== e.plan.planId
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
        apply: (g) => ({
          ...g,
          revision: u,
          updatedAt: i,
          pendingNeedsMeCards: (g.pendingNeedsMeCards ?? []).filter(
            (S) => S.planId !== e.plan.planId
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
    }, l = dn(a, {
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
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Da(i, t, {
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
        costLedger: [...u.costLedger ?? [], ...n.newLedgerEntries.map((g) => o?.get(g.stepId) ?? g)],
        cycleSpentUsd: Number(
          (Math.max(
            u.cycleSpentUsd ?? 0,
            ln(u.costLedger)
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
    ), n = i && e.length === 1 ? $a(t, i, e[0], o) : La(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const o = this.getAuthoritativeProject(), t = ja(o, e);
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
    const o = this.getAuthoritativeProject(), t = Fa(o, e);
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
    const o = Ua.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === o.decisionId), a = n >= 0 ? i.map((m, u) => u === n ? o : m) : [...i, o], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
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
    return o.collaborationRoom ? o.collaborationRoom : ct(
      e.length > 0 ? e : Ct(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? ct(
      Ct(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom, n = { ...ct(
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
    const a = bo(o.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (o.senderType === "bot")
      return bo(mo(o.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, o, t, i = !1) {
    if (!ze(t) || t.senderType !== "bot")
      return;
    const n = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), a = at(t), c = t.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = i ? go(
      t.senderType,
      t.senderId,
      mo(t.content).displayText || t.content
    ) : void 0, m = o.filter((u) => {
      if (u.messageId === t.messageId || l?.has(u.messageId) || u.senderType !== "bot" || u.senderId !== t.senderId || rt(u) || ze(u) || !rs(u)) return !1;
      const g = u.turnTrace?.turnId;
      if (!!(g && !g.startsWith("side_") && !g.startsWith("msg_orca_history_"))) {
        if (g !== c) return !1;
      } else if (!qt(a, at(u)) || i && d && go(
        u.senderType,
        u.senderId,
        mo(u.content).displayText || u.content
      ) !== d)
        return !1;
      return (Date.parse(u.createdAtIso) || 0) >= n - It;
    });
    if (m.length !== 0)
      return m.find((u) => (Date.parse(u.createdAtIso) || 0) >= n) ?? m[0];
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const i = e.map((u) => bt.parse(u)), n = this.getCollaborationRoom(o), a = this.getAuthoritativeProject().id, c = [];
    for (const u of i) {
      if (ze(u) && u.turnTrace?.state === "working") {
        const g = this.findMatchingTerminalHistoryForOptimistic(
          a,
          [...n.messages, ...c],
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
      const g = u.collaborationRoom ?? ct(o, [], u.defaultResponderBotId);
      return {
        ...u,
        updatedAt: m,
        revision: d,
        collaborationRoom: { ...g, messages: [...g.messages, ...c] }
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
    const i = t?.turnTrace?.actionExecution, n = i?.status, a = We(i);
    if (n === "skipped" || n === "undone" || n === "applied" && !a)
      return !0;
    const c = e.collaborationRoom?.executedActionBatchKeys;
    return !!(c?.length && n !== "proposed" && !a && o.some((l) => c.includes(l)));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = this.getAuthoritativeProject(), i = this.getCollaborationRoom(), n = t.tracks.flatMap(
      (y) => y.clips.map((E) => E.mediaRef.uri)
    ), a = (y) => y.messageId.startsWith("msg_orca_history_") || !!y.turnTrace?.turnId?.startsWith("msg_orca_history_"), c = (y) => {
      if (this.pairedTerminalHistoryIds.get(t.id)?.has(y.messageId))
        return !0;
      if (y.senderType !== "bot" || !y.content.trim()) return !1;
      const E = y.turnTrace?.state;
      if (!(E === void 0 || E === "done" || E === "blocked" || E === "interrupted")) return !1;
      const U = at(y), Q = Date.parse(y.createdAtIso) || 0, z = y.turnTrace?.turnId, ce = !!(z && !z.startsWith("side_") && !z.startsWith("msg_orca_history_"));
      return i.messages.some((Y) => {
        if (Y.senderType !== "bot" || Y.senderId !== y.senderId || !ze(Y)) return !1;
        const ue = at(Y), se = Y.turnTrace?.startedAtMs ?? (Date.parse(Y.createdAtIso) || 0);
        if (Y.turnTrace?.state === "working")
          return ce ? z === Y.turnTrace?.turnId : qt(ue, U) && se <= Q + It;
        if (Y.turnTrace?.state === "done") {
          const Z = Y.turnTrace.completedAtMs ?? (Date.parse(Y.createdAtIso) || se);
          return qt(ue, U) && se <= Q + It && Q <= Z + Rn;
        }
        return !1;
      });
    }, l = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const y of e) {
      y.turnTrace?.turnId && l.set(y.messageId, y.turnTrace.turnId);
      const E = y.senderType === "bot" ? "assistant" : y.senderType, j = E === "assistant" ? Xo(E, y.content) : null, U = !!(y.readOnlySideChat || y.turnTrace?.turnId?.startsWith("side_")), Q = !a(y) || c(y), z = !U && Q && j && j.actions.length === 0 && j.warnings.length === 0 ? Yo(j.content, {
        permissionMode: t.permissionMode,
        existingUris: n
      }) : [], ce = y.turnTrace?.actionExecution?.pendingActions?.length ? y.turnTrace.actionExecution.pendingActions : j?.actions.length ? j.actions : z, Y = bo(ce);
      Y && d.set(y.messageId, Y);
    }
    const m = e.flatMap(({ turnTrace: y, ...E }) => {
      const j = E.senderType === "bot" ? "assistant" : E.senderType, U = E.orcaChatId ?? y?.orcaChatId, Q = U ? { orcaChatId: U } : {}, z = {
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
          ...z
        } : void 0;
        return [bt.parse({
          ...E,
          ...Q,
          readOnlySideChat: !0,
          content: Z,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (j === "assistant" && o?.proposeActions) {
        const se = Xo(j, E.content), Z = y?.actionExecution?.pendingActions ?? se?.actions ?? [], ie = y?.actionExecution?.warnings ?? se?.warnings ?? [], Se = { ...E, turnTrace: y }, we = !a(Se) || c(Se), qe = se && we && Z.length === 0 && ie.length === 0 ? Yo(se.content, {
          permissionMode: t.permissionMode,
          existingUris: n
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
              ...z,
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
        ...ue ? { turnTrace: { ...y, ...z } } : {}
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
    }, M = ({ senderType: y, senderId: E, content: j }) => go(y, E, j), _ = ({ senderType: y, senderId: E, roomMessageId: j }) => j && `${y}:${E}:${j.toLowerCase()}`, k = new Map(m.map((y) => [y.messageId, y])), D = new Map(f.messages.map((y) => [y.messageId, y])), B = f.messages.filter((y) => y.turnTrace?.state !== "working"), H = new Set(B.map(_)), $ = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), L = (y, E, j) => {
      const U = y.get(E);
      U ? U.push(j) : y.set(E, [j]);
    };
    for (const y of B) {
      const E = v(y), j = M(y);
      if (L($, E, y), L(p, j, y), !y.roomMessageId || y.readOnlySideChat) {
        const U = !!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, y, d));
        U || L(W, E, y), (y.readOnlySideChat || !U) && L(w, j, y);
      }
    }
    const F = (y, E) => {
      if (E.senderType !== "bot" || !E.content.trim() || E.senderId !== y.senderId) return !1;
      const j = at(y), U = at(E), Q = y.turnTrace?.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), z = Date.parse(E.createdAtIso) || 0, ce = rt(E), Y = rs(E);
      if (ze(y)) {
        if (!Y || ce && (!j || U !== j)) return !1;
        const se = E.messageId.startsWith("vg_bot_") ? E.messageId.slice(7) : void 0, Z = E.turnTrace?.turnId ?? l.get(E.messageId) ?? se;
        return Z && !Z.startsWith("side_") && !Z.startsWith("msg_orca_history_") ? Z === y.turnTrace?.turnId : qt(j, U) && Q <= z + It;
      }
      if (ce) {
        if (!Y && E.turnTrace?.state !== "working") return !1;
        const se = !!(E.turnTrace?.turnId && E.turnTrace.turnId === y.turnTrace?.turnId);
        return (j && U ? j === U : !j && !U || se) && Q <= z + It;
      }
      return Y ? (!!(j && U) && j === U || M(E) === M(y)) && Q <= z + It : !1;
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
      const U = Date.parse(y.createdAtIso) || 0, Q = v(y), z = M(y), ce = this.getMessageActionPayload(g, y, d), Y = j ? [
        ...W.get(Q) ?? [],
        ...ce ? [] : w.get(z) ?? []
      ] : [
        ...$.get(Q) ?? [],
        ...y.readOnlySideChat ? p.get(z) ?? [] : []
      ];
      if (Y.length > 0) {
        const Z = f.messages.find((ie) => {
          if (ie.senderType !== "bot" || ie.turnTrace?.state !== "working" || k.has(ie.messageId) || ke.has(ie.messageId) || !ze(ie) && !rt(ie) || !F(ie, y)) return !1;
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
        return M(Z) !== z || !qt(Se, ue) || we > U + It || U > qe + Rn ? !1 : !f.messages.some((Ne) => {
          if (Ne.senderType !== "bot" || Ne.turnTrace?.state !== "working" || k.has(Ne.messageId) || !ze(Ne) && !rt(Ne)) return !1;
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
    const P = /* @__PURE__ */ new Set();
    for (const y of f.messages) {
      if (y.senderType !== "bot" || y.turnTrace?.state !== "working" || k.has(y.messageId)) continue;
      const E = ze(y);
      if (!rt(y) && !E) continue;
      const j = y.turnTrace.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), U = m.filter((z) => {
        if (X.has(z.messageId)) return !1;
        if (E) {
          const ce = z.turnTrace?.turnId ?? l.get(z.messageId);
          if (!!!(ce && !ce.startsWith("side_") && !ce.startsWith("msg_orca_history_")) && P.has(z.messageId))
            return !1;
        }
        return F(y, z);
      }), Q = U.find((z) => (Date.parse(z.createdAtIso) || 0) >= j) ?? U[0];
      Q && (re.add(y.messageId), de.add(Q.messageId), this.markTerminalHistoryPaired(g, Q.messageId), E && P.add(Q.messageId), N.push({
        fromId: y.messageId,
        fromTurnId: y.turnTrace?.turnId,
        toId: Q.messageId,
        toTurnId: Q.turnTrace?.turnId,
        fromBatchKey: Ve(y),
        toBatchKey: Ve(Q)
      }));
    }
    this.recordConvergedLinks(g, N);
    const q = re.size > 0 ? f.messages.filter((y) => !re.has(y.messageId)) : f.messages, Te = new Map(q.map((y) => [y.messageId, y])), Me = new Set(q.map(({ messageId: y }) => y)), Pe = new Set(q.map(_)), Ue = new Set(q.map(v)), Ee = new Set(q.map(M)), Ae = new Set(
      q.flatMap((y) => {
        if (y.roomMessageId && !y.readOnlySideChat) return [];
        if (!!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, y, d)) && !y.readOnlySideChat) return [];
        const j = [v(y)];
        return y.readOnlySideChat && j.push(M(y)), j;
      })
    ), ye = /* @__PURE__ */ new Map(), lt = m.filter((y) => {
      if (ge.has(y.messageId)) return !1;
      const E = Te.get(y.messageId);
      if (E)
        return (E.turnTrace?.state !== y.turnTrace?.state || E.content !== y.content || E.orcaChatId !== y.orcaChatId) && ye.set(y.messageId, y), !1;
      const j = _(y), U = v(y), Q = M(y), z = !!this.getMessageActionPayload(g, y, d), ce = de.has(y.messageId);
      return Me.has(y.messageId) || j && Pe.has(j) || !ce && (j ? Ae.has(U) || !z && Ae.has(Q) : Ue.has(U) || y.readOnlySideChat && Ee.has(Q)) ? !1 : (Me.add(y.messageId), Pe.add(j), Ue.add(U), Ee.add(Q), (!j || y.readOnlySideChat) && (Ae.add(U), y.readOnlySideChat && Ae.add(Q)), !0);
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
    if (!o?.prepareMedia && !o?.importMedia) return;
    const St = () => this.isCurrentProject(g, S) && (o.isCurrent?.() ?? !0);
    for (const { messageId: y, turnTrace: E, readOnlySideChat: j } of m) {
      if (!St()) break;
      if (j || E?.turnId?.startsWith("side_") || !We(E?.actionExecution)) continue;
      const Q = this.getCollaborationRoom().messages.find((Se) => Se.messageId === y);
      if (!Q) continue;
      const z = Q.turnTrace?.actionExecution;
      if (!We(z) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(g, z?.batchKey ?? "", Ve(Q)),
        Q
      )) continue;
      const ce = !!z?.pendingActions?.some(({ type: Se }) => Se === "import_local_media"), Y = y.startsWith("msg_orca_history_") || !!E?.turnId?.startsWith("msg_orca_history_"), ue = de.has(y) || !!this.pairedTerminalHistoryIds.get(g)?.has(y), se = Y && !ue;
      if (se && !ce)
        continue;
      const Z = se ? z.pendingActions.filter(({ type: Se }) => Se === "import_local_media") : z.pendingActions, ie = !se && (ce ? !!o.importMedia : !0) && (o.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Q,
        z,
        Z,
        ie ? o.importMedia : void 0,
        o.prepareMedia,
        !ie,
        St
      );
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject();
    let n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !n && ze(e) && !i.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), c = Ot(e.turnTrace.turnId, e.messageId), l = n ? Ve(n) : void 0;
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
    const { displayText: m, actions: u, warnings: g } = mo(e.content), S = u.length === 0 && g.length === 0 ? Yo(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap(($) => $.clips.map((p) => p.mediaRef.uri))
    }) : u, f = bo(S);
    if (!S.length && !g.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = a && l ? l : c, M = i.permissionMode === "plan_only", _ = M ? S : S.filter(($) => $.type === "propose_ai_generation"), k = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: g.length,
      proposalCount: _.length,
      summaryZh: _.length ? "待确认提案" : "未应用时间轴动作",
      status: _.length ? "proposed" : "skipped",
      warnings: g,
      pendingActions: _
    }, D = a && n ? n : e, B = D.turnTrace ?? e.turnTrace, H = {
      ...D,
      content: m || (a ? D.content : "已收到时间轴动作。"),
      turnTrace: {
        ...B,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : B.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: k
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, f), a && this.recordMessageActionPayload(i.id, e.messageId, f), !M || t ? this.applyChatActions(H, k, S, o, t, M) : (this.commitChatActions(i, H, k), !0);
  }
  async adoptChatActions(e, o, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && We(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, o, t);
  }
  async applySinglePendingMedia(e, o, t, i, n, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((X) => X.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((X) => X.requestId === o);
    if (!d || !m || !u) return { succeeded: !1 };
    const { filePath: g, targetTrack: S, startFrame: f, startSec: v, title: M, replaceTrack: _, parentDir: k } = u, D = {
      type: "import_local_media",
      filePath: g,
      targetTrack: S,
      startFrame: f,
      startSec: v,
      title: M,
      ..._ !== void 0 ? { replaceTrack: _ } : {}
    }, B = async (X, ke) => {
      const Ie = this.getAuthoritativeProject(), N = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Ie.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? d, P = N.turnTrace?.actionExecution ?? m, q = ke ? await Pn([D], n, P.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const Te = this.getAuthoritativeProject(), Me = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Te.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? N, Pe = Me.turnTrace?.actionExecution ?? P;
      if (!Pe.pendingMediaAuthorizations?.some((ye) => ye.requestId === o))
        return { succeeded: !1 };
      const Ue = q ? (Pe.pendingMediaAuthorizations ?? []).filter((ye) => ye.requestId !== o).concat(q.pending) : Pe.pendingMediaAuthorizations, Ee = [...Pe.pendingActions ?? [], ...q?.ready ?? []], Ae = Ee.length + (Ue?.length ?? 0);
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
    const $ = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!$.ok) return await B($.error, $.refresh);
    const p = this.getAuthoritativeProject(), W = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? p.collaborationRoom?.messages.find((X) => X.messageId === e) ?? d, w = W.turnTrace?.actionExecution ?? m;
    if (!w.pendingMediaAuthorizations?.some((X) => X.requestId === o))
      return { succeeded: !1 };
    const L = ns(p, [{ action: D, media: $.media }], o), F = ot(L.project);
    if (!L.appliedCount || !F.valid)
      return await B(L.warnings[0] ?? F.issues[0]?.message ?? "无法插入目标轨道。");
    const re = (w.pendingMediaAuthorizations ?? []).filter((X) => X.requestId !== o), de = (w.pendingActions?.length ?? 0) + re.length;
    let ge;
    return this.commitChatActions(L.project, W, {
      ...w,
      pendingMediaAuthorizations: re,
      proposalCount: de,
      appliedCount: w.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const X = i({ requestId: o, authorizeDirectory: t });
      return X.ok ? !0 : (ge = X, !1);
    }), ge ? await B(ge.error, ge.refresh) : { succeeded: !0, parentDir: k };
  }
  async confirmChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((f) => f.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((f) => f.requestId === o);
    if (!i || !a || !d || !m || !u) return;
    const g = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(g)) return;
    const S = () => this.isCurrentChatSession(c.id, l);
    try {
      const f = await this.applySinglePendingMedia(e, o, t, i, n, a, S);
      if (!f.succeeded || !t || !f.parentDir || !S()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], _ = (B) => {
        const H = B.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, k = _(f.parentDir), D = M.filter((B) => B.requestId !== o && _(B.parentDir) === k).map((B) => B.requestId);
      for (const B of D) {
        if (!S()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, B, !1, i, n, a, S);
      }
    } finally {
      this.releaseBatchLocks(g);
    }
  }
  async confirmAllChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((v) => v.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const u = (m.pendingMediaAuthorizations?.length ?? 0) > 0, g = We(m);
    if (!u && !g || u && (!t || !n)) return;
    const S = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(S)) return;
    const f = () => this.isCurrentChatSession(c.id, l);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((k) => k.requestId);
      for (const k of v) {
        if (!f()) break;
        const D = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(D, k, o, t, i, n, f);
      }
      if (!f()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), _ = M?.turnTrace?.actionExecution;
      M && _ && _.pendingActions && We(_) && await this.applyChatActionsUnlocked(M, _, _.pendingActions, a, i, !1, f);
    } finally {
      this.releaseBatchLocks(S);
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
      Ot(o.turnTrace?.turnId ?? o.messageId, o.messageId),
      i ? Ve(i) : void 0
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
      Ot(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? Ve(i) : void 0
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
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: u, warnings: g } = await Pn(t, n, o.batchKey);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, o).settled) return !0;
    const { edits: f, warnings: v } = a ? { edits: [], warnings: [] } : await hc(m, i);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const M = this.resolvePostAwaitChatActionTarget(e, o);
    if (M.settled) return !0;
    const { current: _, canonical: k } = M;
    if (!k && this.convergedMessageTargets.get(_.id)?.has(e.messageId))
      return !0;
    const D = !!(k && k.messageId !== e.messageId), B = k?.turnTrace?.actionExecution ?? o, H = k ? D ? {
      ...k,
      content: k.content || e.content,
      roomMessageId: k.roomMessageId ?? e.roomMessageId,
      orcaChatId: k.orcaChatId ?? e.orcaChatId,
      turnTrace: k.turnTrace ? {
        ...k.turnTrace,
        state: "done",
        toolCalls: e.turnTrace?.toolCalls.length ? e.turnTrace.toolCalls : k.turnTrace.toolCalls,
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
      ...k,
      ...e,
      turnTrace: e.turnTrace ? {
        ...k.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: k.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : k.turnTrace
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
  commitChatActions(e, o, t, i) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const v = ot(e);
      v.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...v.issues.map(({ code: M, message: _ }) => `${M}: ${_}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), m = !We(t) && !t.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      Ot(o.turnTrace?.turnId ?? o.messageId, o.messageId)
    ) : [t.batchKey], u = (v, M) => {
      if (v.id !== e.id) return v;
      const _ = v.collaborationRoom ?? { ...a, messages: [] }, k = { ...o, turnTrace: { ...o.turnTrace, actionExecution: M } };
      return {
        ...v,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ..._,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([..._.executedActionBatchKeys ?? [], ...m])],
          messages: _.messages.some((D) => D.messageId === o.messageId) ? _.messages.map((D) => D.messageId === o.messageId ? k : D) : [..._.messages, k]
        }
      };
    }, g = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, S = u(n, g), f = wt.parse(u(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((v) => u(v, g)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => f }, S), this.publishedRevision = c, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, t.status === "applied") {
        const v = ts(n, f);
        v && this.choreographer.startChoreography(
          v,
          {
            botId: o.senderId,
            displayName: o.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(f), this.emit();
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
    const c = bt.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (u) => {
      const g = u.collaborationRoom;
      return u.id !== i.id || !g?.messages.some((S) => S.messageId === e) ? u : {
        ...u,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...g, messages: g.messages.map((S) => S.messageId === e ? c : S) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: m }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : Ct(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = us(e.content), n = Co(i), a = n ? ct() : this.getCollaborationRoom(t), c = !n && a.roomMode === "local_builtin_studio", l = Ga(a, t, {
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
    if (!n) {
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
      return this.appendCollaborationMessages([g, L], t), {
        ok: !0,
        statusCode: 200,
        userMessage: g,
        replyMessage: L,
        routedToBotIds: g.routedToBotIds,
        summaryZh: w
      };
    }
    const S = l.routedToBotIds[0], v = t.find((w) => w.botId === S)?.displayName ?? "分镜导演", M = Date.now();
    let _, k = "", D = "ovs.timeline.inspect", B = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const w = this.runDemoCostApprovalScenario();
      D = "ovs_plan_execution", B = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${w.proposal.totalEstimatedCostUsd.toFixed(2)}`, k = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${w.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const w = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? w || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? w || "副歌重拍再卡紧一点" : w || "优化当前片段节奏与画面表现", F = this.dispatchNaturalLanguageInstruction(L);
      _ = F.patch?.patchId, D = F.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", B = F.summaryZh, k = F.summaryZh;
    }
    const H = Math.max(4, Date.now() - M), $ = `msg_b_${ls(`${u}:${S}:${d}`).slice(0, 10)}`, p = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, W = bt.parse({
      messageId: $,
      senderType: "bot",
      senderId: S,
      senderName: v,
      content: l.isOfflineBuiltin ? `本地预览：${k}` : k,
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
    return this.appendCollaborationMessages([g, W], t), {
      ok: !0,
      statusCode: 200,
      userMessage: g,
      replyMessage: W,
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: k,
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
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextUndoId?.startsWith("chat:"), i = this.history.undo();
    return i ? (this.publishedRevision = o, t ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
  redo() {
    if (!this.history.canRedo) return !1;
    const e = this.history.current.id, o = this.allocateNextRevision(), t = this.history.nextRedoId?.startsWith("chat:"), i = this.history.redo();
    return i ? (this.publishedRevision = o, t ? (this.selectedClipId = i.selectedClipId ?? null, this.playhead = { ...i.playhead }) : this.syncSelectionAfterHistoryRestore(i), this.lastTimelineError = null, i.id !== e ? (this.teamLiveStatus = [], this.choreographer.reset(!1), this.syncChoreographerLiveState(i)) : this.choreographer.cancelChoreography(!1), this.emit(), !0) : !1;
  }
}
function _n(h, e) {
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
async function An(h, e, o) {
  const t = e?.turnTrace?.actionExecution;
  e && t && We(t) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
    e.messageId,
    o?.importActionLocalMedia,
    o?.prepareChatMedia
  );
}
function Bc(h, e, o, t) {
  const i = Math.max(1, o), n = Math.max(1, Math.floor(t)), a = Math.max(0, Math.floor(h)) % n, c = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (a + c) % n;
}
async function Ec(h) {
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
const Io = 10 * 6e4, wc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, cs = {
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
  initialTeamWizardTab: g = "import-group",
  initialProvisioningMode: S = "safe_bridge_guided",
  initialExistingGroups: f,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: _ = null,
  initialRoomMessages: k,
  initialVirtualGroupRelayStatus: D = null,
  initialTheme: B = "dark",
  botClockNowMs: H
} = {}) {
  const $ = T.useMemo(
    () => Ka(o),
    [o]
  ), p = T.useMemo(
    () => h ?? new Ac(),
    [h]
  ), W = T.useRef(null), [w, L] = T.useState(
    () => p.getSnapshot()
  ), [F, re] = T.useState(t), [de, ge] = T.useState(B), [X, ke] = T.useState(
    a
  ), [Ie, N] = T.useState(0), P = Qr(W, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: X
  }), [q, Te] = T.useState(
    c
  ), [Me, Pe] = T.useState(
    l
  ), [Ue, Ee] = T.useState(!1), [Ae, ye] = T.useState(
    v
  ), [lt, St] = T.useState(
    m
  ), [y, E] = T.useState(null), [j, U] = T.useState("info"), [Q, z] = T.useState(null), [ce, Y] = T.useState(
    u
  ), [ue, se] = T.useState(g), [Z, ie] = T.useState(S), [Se, we] = T.useState(() => f ?? []), [qe, Qe] = T.useState(!1), [Ne, Oe] = T.useState(!1), [To, Qn] = T.useState(null), Lt = T.useRef(0), Je = T.useRef(/* @__PURE__ */ new Set()), [bs, eo] = T.useState(
    () => /* @__PURE__ */ new Set()
  ), Mo = e?.onProviderNeedsMeCard;
  T.useEffect(() => {
    if (!Mo) return;
    const s = Mo((r) => {
      p.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [Mo, p]);
  const Jn = T.useCallback(
    (s) => {
      p.upsertPendingNeedsMeCard(s);
    },
    [p]
  ), Xn = T.useCallback(
    (s) => {
      p.removePendingNeedsMeCard(s);
    },
    [p]
  ), to = (s) => {
    Lt.current++, Qn(s);
  }, [Yn, He] = T.useState(null), [ei, Xe] = T.useState("info"), [ti, Ro] = T.useState(!1), [oi, xo] = T.useState(!1), [si, Ge] = T.useState(null), [Is, _o] = T.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Cs, Ss] = T.useState(), kt = T.useRef(), [ni, ii] = T.useState(
    null
  );
  T.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && ii(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [ai, ri] = T.useState(null), [Ao, ks] = T.useState({}), [ci, li] = T.useState([]), [De, di] = T.useState("local"), [Bo, Eo] = T.useState([]), [ui, Ps] = T.useState(!1), [wo, oo] = T.useState([]), [pi, Ts] = T.useState(!1), [Ye, No] = T.useState(null), [dt, Pt] = T.useState(null), [jt, Tt] = T.useState(null), [hi, Mt] = T.useState(!1), [mi, so] = T.useState([]), [gi, no] = T.useState({}), [fi, Ms] = T.useState(!1), [io, vi] = T.useState(!1), [yi, Oo] = T.useState(!1), [bi, Rs] = T.useState("soul"), [Ii, xs] = T.useState(null), [Do, ao] = T.useState(D), Ze = T.useRef(0), _s = T.useRef(null), $e = T.useRef(/* @__PURE__ */ new Map()), ro = T.useRef(() => {
  });
  T.useEffect(() => {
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
  const [Ci, Si] = T.useState([]), [pe, co] = T.useState(
    () => _ && _.length > 0 ? _ : Ct(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [ki, As] = T.useState(
    void 0
  ), [$o, Lo] = T.useState(
    i
  ), [Ft, lo] = T.useState(
    n
  ), [Pi, Ti] = T.useState(null), [Mi, Bs] = T.useState("otio"), [Rt, Ri] = T.useState(!1), [Ke, Le] = T.useState(
    d
  ), [xi, _i] = T.useState(50), [ut, et] = T.useState(null), [Ut, pt] = T.useState(null), [jo, uo] = T.useState(!1), [Fo, Es] = T.useState(!1), [ws, Ns] = T.useState(!1), [Ai, Uo] = T.useState({}), [Os, Ds] = T.useState(), xt = T.useRef(!1);
  T.useEffect(() => {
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
  const [Bi, $s] = T.useState(!1), [Ei, ee] = T.useState(null), [wi, le] = T.useState(null), [je, ht] = T.useState(
    M
  ), [Ls, st] = T.useState(!1), [fe, mt] = T.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Ni, Oi] = T.useState(null), [Di, _t] = T.useState(null), [$i, po] = T.useState(!1), [Li, gt] = T.useState(
    null
  );
  T.useEffect(() => (L(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    L(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && mt((b) => b === r ? b : r);
  })), [p]), T.useEffect(() => {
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
    })) : e.probeOrcaHost && !M && (st(!0), e.probeOrcaHost().then((I) => {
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
  }, [e, p, M]), T.useEffect(() => {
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
  }, [e, je?.runtimeReachable, De]), T.useEffect(() => {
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
  }, [e, je?.runtimeReachable, De, Ye]), T.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const b = r.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), T.useEffect(() => {
    if (typeof window > "u" || P.expandedZone === "none") return;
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
      x.key === "Escape" && (x.defaultPrevented || $o || Ft || lt || ce || q || Me || Ue || Ae || b(x.target) || C(x.target) || typeof document < "u" && (b(document.activeElement) || C(document.activeElement)) || I() || (x.preventDefault(), P.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", R, !1), () => window.removeEventListener("keydown", R, !1);
  }, [
    P.expandedZone,
    P.restoreExpandedZone,
    $o,
    Ft,
    lt,
    ce,
    q,
    Me,
    Ue,
    Ae
  ]), T.useEffect(() => {
    if (!jo) return;
    const s = Math.max(1, w.project.settings.fps), r = p.getSnapshot().project.playhead.value, b = () => typeof performance < "u" ? performance.now() : Date.now(), C = b();
    let I = r, R = 0, x = !1;
    const G = () => {
      if (x) return;
      const A = Math.max(1, ic(p.getSnapshot().project, 15)), K = Bc(r, b() - C, s, A);
      K !== I && (I = K, p.scrubPlayhead(ae(K, s))), R = requestAnimationFrame(G);
    };
    return R = requestAnimationFrame(G), () => {
      x = !0, cancelAnimationFrame(R);
    };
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
        const K = C.find((J) => J.modelId === G.providerId) ?? C.find((J) => J.category === "text-to-video");
        if (!K)
          return R = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: R } };
        const ne = Math.min(45, Math.max(2, A?.clipDurationSec ?? 5)), V = A?.params, oe = await e.falRunQueue({
          projectId: O.id,
          clipId: G.targetClipIds[0] ?? "new-shot",
          prompt: A?.prompt || G.labelZh,
          endpointIds: [K.modelId],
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
  }, ft = O.pendingNeedsMeCards ?? [], Hs = O.conflictSessions ?? [], Gs = O.conflictAuditLog ?? [], Gt = T.useMemo(
    () => Jr(
      O.botPresence,
      w.ephemeralBotPresence
    ),
    [O.botPresence, w.ephemeralBotPresence]
  ), Hi = O.botActions ?? [];
  T.useEffect(() => (p.setCursorsPaused(Rt), () => {
    p.setCursorsPaused(!0);
  }), [p, Rt]);
  const [Gi, Zs] = T.useState(
    () => H ?? Date.now()
  ), Go = H ?? Gi;
  T.useEffect(() => {
    if (H !== void 0 || Rt || Gt.length === 0) return;
    Zs(Date.now());
    const s = setInterval(() => {
      Zs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [H, Rt, Gt]);
  const Zi = Gt.filter(
    (s) => Xr(s, Go)
  ).length, Zo = Ut?.patch ?? (ut ? Ht.find((s) => s.patchId === ut) : Ht.find((s) => !!s.gradeParams)) ?? null;
  T.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ft)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ft]);
  const Ko = T.useMemo(() => {
    const s = O.collaborationRoom ?? ct(
      pe,
      k ?? [],
      O.defaultResponderBotId
    );
    return s.messages.length === 0 && k && k.length > 0 ? { ...s, messages: [...k] } : s;
  }, [
    O.collaborationRoom,
    O.defaultResponderBotId,
    pe,
    k
  ]), Re = Ko.defaultResponderBotId ?? O.defaultResponderBotId ?? pe.find((s) => s.isDefaultLead)?.botId ?? pe[0]?.botId ?? null, Ki = pe.find((s) => s.botId === Re) ?? null, be = T.useMemo(
    () => pe.filter(un),
    [pe]
  ), tt = Re ?? be[0]?.botId ?? null, At = tt ? gi[tt] ?? null : null;
  T.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = O.id;
    return Ss(void 0), _n(async (b) => {
      const C = p.getSnapshot().projectLoadEpoch, I = kt.current, R = Lt.current, x = await s({ projectId: r }), G = () => b() && p.isCurrentProject(r, C) && R === Lt.current;
      if (G() && !x.stale && !x.error && I === kt.current) {
        kt.current = x.bindingSignature, Ss(x.groupTitle);
        const A = $e.current, K = /* @__PURE__ */ new Map();
        for (const [V, oe] of A)
          p.getCollaborationRoom().messages.some((J) => J.messageId === V && J.turnTrace?.state === "working") && K.set(V, oe);
        if (await p.mergeOrcaGroupHistory(x.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => G() && x.bindingSignature === kt.current
        }), !G()) return;
        const ne = p.getCollaborationRoom().messages;
        for (const [V, oe] of K)
          if (!ne.some((J) => J.messageId === V && J.turnTrace?.state === "working")) {
            const J = p.findConvergedCollaborationMessage(V, oe.target.turnTag) ?? ne.find((ve) => ve.messageId === V);
            if (await An(p, J, e), !G()) return;
            A.delete(V);
          }
      }
    }, 3e3);
  }, [e, p, O.id, w.projectChatEpoch, To]);
  const Ks = be.length > 0;
  T.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Ks))
      return _n(async (r) => {
        const b = p.getSnapshot().projectLoadEpoch, C = Lt.current, I = await s({ projectId: O.id });
        r() && !I.stale && C === Lt.current && p.isCurrentProject(O.id, b) && p.setTeamLiveStatus(I.members);
      }, 2e3);
  }, [e, p, O.id, w.projectChatEpoch, Ks, To]), T.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = $e.current;
    let b = !1, C = !1, I, R = 1 / 0;
    const x = () => !b && p.isCurrentChatSession(O.id, w.projectChatEpoch), G = async (ne, V, oe = !1, J) => {
      if (!x() || J !== void 0 && Ze.current !== J)
        return;
      const { turnTag: ve, botName: he } = ne.target, te = V.status === "working";
      if (V.interimText?.trim() && (ne.interimText = V.interimText), V.status === "failed") {
        if (!oe && !wc.test(V.error ?? "") && ++ne.failures < 3) return;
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
        R = 1 / 0, K();
      }, ne));
    }, K = async () => {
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
                  sourceCarrier: o,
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
  const zi = T.useMemo(
    () => Va({
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!je?.runtimeReachable,
      linkedBotCount: be.length
    }),
    [be.length, je?.runtimeReachable]
  );
  T.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: fe,
      activeProjectRevision: O.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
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
    o,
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
        z(null), U(R.ok ? "success" : "error"), E(R.messageZh), R.ok && Bt();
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
    ), z(null), U("success"), E(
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
      memberStatuses: I.map((A, K) => ({
        roleKey: `group-member-${K + 1}`,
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
      }).then((K) => Ws(K)).catch((K) => {
        Ge(
          K instanceof Error ? K.message : "生成建队指令失败"
        );
      }).finally(() => {
        Oe(!1);
      });
      return;
    }
    const r = Qa(s.templateId);
    if (!r) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((K) => s.selectedRoleKeys.includes(K.roleKey)) : r.members, C = s.groupName?.trim() || r.defaultGroupName, I = b.map((K, ne) => {
      const V = s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName;
      return {
        roleKey: K.roleKey,
        requestedName: V,
        displayName: V,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : ne === 0,
        hasVideoStudioMcp: !1
      };
    }), R = b.map((K, ne) => ({
      name: s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName,
      purpose: K.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : ne === 0
    })), x = Ja({
      groupName: C,
      members: R,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = R.map(
      (K) => Xa({
        name: K.name,
        purpose: K.purpose,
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
          I.map((K) => K.displayName),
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
        z(C.botPromptText || null), U("error"), E(C.messageZh);
        return;
      }
      if (C.cardPoppedInOrca === !0) {
        xo(!1), z(null), U("success"), E(C.messageZh);
        return;
      }
      if (z(C.botPromptText), !await Et(C.botPromptText)) {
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
        z(null), U("error"), E(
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
      z(null), U("error"), E(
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
      const R = Date.now(), x = O.tracks.flatMap((K) => K.clips), G = r.rotateOnModelChange ?? hi, A = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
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
          durationSec: x.reduce((K, ne) => Math.max(
            K,
            $t(ne.timelineStart) + $t(ne.sourceRange.duration)
          ), 0),
          defaultResponderBotId: io ? void 0 : Re ?? void 0,
          liveProject: O
        }
      });
      if (!C()) return;
      if (G && A?.ok && Mt(!1), A?.dispatchedTargets?.length) {
        const K = Date.now();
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
          sourceCarrier: o,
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
              expiresAt: K + Io,
              maxWallClockAt: K + 60 * 6e4,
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
        botIds: A.failedTargets.map(({ botId: K }) => K)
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
  }, Xs = T.useRef(/* @__PURE__ */ new Set()), Ys = O.name && O.name.trim() && O.name.trim() !== "未命名工程" ? O.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Kt = async (s) => {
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
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], pe, !1), await Zt(G, { ...s, content: R });
      return;
    }
    const x = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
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
        sourceCarrier: o,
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
    po(!0), gt(null), Ec({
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
            const G = be.find((K) => K.botId === Re) ?? be[0], A = io && G ? `@${G.displayName} ` : "";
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
      style: P.layoutStyle,
      "data-theme": de,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(P.isResizing),
      "data-expanded-zone": P.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ me.jsx(
          Yr,
          {
            projectName: O.name,
            locale: F,
            carrierMode: o,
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
                ec,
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
              $.embedBotChat && P.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                ss,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: F === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: P.leftHubWidth,
                  min: P.bounds.leftMin,
                  max: P.bounds.leftMax,
                  onResizeStart: () => P.setIsResizing(!0),
                  onResize: P.setLeftHubWidth,
                  onResizeEnd: () => P.setIsResizing(!1),
                  onReset: P.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                tc,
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
                  isExpanded: P.expandedZone === "preview",
                  onToggleExpand: P.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Fs(s) : void 0,
                  onOpenProject: e?.openProjectFile ? tn : void 0,
                  onGenerateFirstShot: () => {
                    P.restoreExpandedZone(), ke(!0), N((s) => s + 1);
                  },
                  onTogglePlay: () => uo((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ri((s) => !s),
                  onToggleSplitCompare: () => Le((s) => !s),
                  onChangeSplitPosition: _i
                }
              ),
              X && P.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                ss,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: F === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: P.rightDrawerWidth,
                  min: P.bounds.rightMin,
                  max: P.bounds.rightMax,
                  onResizeStart: () => P.setIsResizing(!0),
                  onResize: P.setRightDrawerWidth,
                  onResizeEnd: () => P.setIsResizing(!1),
                  onReset: P.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ me.jsx(
                lr,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    oc,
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
        P.expandedZone === "none" && /* @__PURE__ */ me.jsx(
          ss,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: F === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: P.timelineHeight,
            min: P.bounds.timelineMin,
            max: P.bounds.timelineMax,
            onResizeStart: () => P.setIsResizing(!0),
            onResize: P.setTimelineHeight,
            onResizeEnd: () => P.setIsResizing(!1),
            onReset: P.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ me.jsx(
          sc,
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
            trackDensity: P.trackDensity,
            onChangeTrackDensity: P.setTrackDensity,
            isExpanded: P.expandedZone === "timeline",
            onToggleExpand: P.toggleExpandTimeline,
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
          nc,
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
const Fc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "7cd0ca76a766ca00620e43d3e755e8b4564d388c",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: tr
});
function Uc(h, e) {
  const o = ia.createRoot(h);
  return o.render(cn.createElement(Bn, e)), {
    rerender(t) {
      o.render(cn.createElement(Bn, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Zc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Kc as ActiveStudioSessionPointerSchema,
  Jl as AestheticScoreBadge,
  Ul as AestheticTasteFeedbackPopover,
  zc as BANNED_TEAM_JARGON_TOKENS,
  Fe as BOT_ROLE_DEFAULTS,
  Vc as BUILTIN_DIRECTOR_SKILL_IDS,
  Wc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ca as BotActionEventSchema,
  qc as BotDrivenParameterPatchSchema,
  Ia as BotPresenceStateSchema,
  Qc as BuiltinDirectorSkillIdSchema,
  Jc as CLIP_TRANSITION_PRESET_IDS,
  Gl as COMMERCIAL_MOTION_TEMPLATES,
  Zl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Xc as ClipTransitionPresetIdSchema,
  Nn as ClipTransitionSchema,
  Yc as CollaborationRoomStateSchema,
  Fn as CommercialMotionBaseParamsSchema,
  jn as CommercialMotionTemplateIdSchema,
  el as DEFAULT_FAL_MODEL_CATALOG,
  ds as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  tl as DEFAULT_POSTPROCESSING_STACK,
  ol as DIRECTOR_SKILLS_CATALOG,
  sl as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  nl as DirectorSkillCatalogEntrySchema,
  il as DirectorSkillUpstreamSourceSchema,
  ka as GitHubBindingStateSchema,
  al as GitHubBotActionRequestSchema,
  rl as MATH_EXPLAINER_TEMPLATES,
  cl as MATH_EXPLAINER_TEMPLATE_IDS,
  ll as MIT_GL_TRANSITION_MANIFEST,
  Kl as MOTION_3D_PRESETS,
  dl as MOTION_3D_PRESET_IDS,
  ga as MathExplainerSceneSchema,
  ra as Motion3DPresetIdSchema,
  En as Motion3DSceneSchema,
  nc as MultiBotCursorLayer,
  Ua as NeedsMeDecisionCardSchema,
  za as ORCA_PLUGIN_INSTALL_COMMAND,
  tr as OVS_CORE_SCHEMA_VERSION,
  ul as OrcaBotServerInfoSchema,
  pl as OrcaHostProbeResultSchema,
  hl as OrcaHostProbeResultV2Schema,
  ml as PRESET_VIDEO_TEAM_TEMPLATES,
  zl as PROGRAMMATIC_MOTION_TEMPLATES,
  gl as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  fl as PluginSidebarCockpitStateSchema,
  vl as PostprocessingStackSchema,
  va as ProgrammaticMotionParamsSchema,
  yl as ProgrammaticMotionSceneSchema,
  fa as ProgrammaticMotionTemplateIdSchema,
  wt as ProjectDocumentSchema,
  bl as ProposeNewStudioBotResultSchema,
  Il as StudioBotCapabilityRecordSchema,
  Cl as StudioCarrierModeSchema,
  Sl as StudioHostCapabilitiesSchema,
  fo as TEAM_CREATION_HANDOFF_HINT_ZH,
  kl as TeamProvisioningError,
  Pl as TeamProvisioningResultSchema,
  Fc as VENDOR_PROVENANCE,
  Xl as VisualTreatmentCard,
  Bn as WorkbenchApp,
  Ac as WorkbenchStore,
  ba as applyConfirmedBotPatchToProject,
  Ra as applyTimelineEditProposalInProject,
  Tl as assertSafeCliBotRef,
  pn as buildGuidedGroupSetupPayload,
  Ml as buildMultiBotCollabPrompt,
  Xa as buildSanitizedOfferCommand,
  Wa as buildSingleBotCreationPromptZh,
  qa as buildSingleBotCreationTargetHintZh,
  Ja as buildTeamCreationBotPromptZh,
  Rl as classifyStudioBotLinkState,
  Ct as createBuiltinLocalPerspectiveBots,
  ct as createDefaultCollaborationRoomState,
  Va as createDefaultHarnessManifest,
  xl as createDefaultPostprocessingStack,
  _l as createInitialProject,
  ae as createRationalTime,
  Ka as createStudioHostCapabilities,
  _e as createTimeRange,
  ya as fromBridgeV1ApplyBotPatch,
  Al as fromBridgeV1GitHubSyncAction,
  Bl as getDirectorSkillById,
  El as getDirectorSkillsForRole,
  wl as getMitTransitionManifestEntry,
  Ar as getMotion3DPreset,
  Zr as getProgrammaticMotionTemplate,
  Ta as inspectTimelineForProject,
  Xr as isBotPresenceActive,
  Nl as isBuiltinDirectorSkillId,
  Vl as listCommercialMotionTemplates,
  Ol as listMitTransitionPresets,
  Wl as listMotion3DPresets,
  ql as listProgrammaticMotionTemplates,
  Dl as matchExplicitDirectorSkillIdInText,
  Uc as mountWorkbenchUi,
  Ma as proposeTimelineEditInProject,
  Yl as resolveActiveClipTransitionAtPlayhead,
  ed as resolveClipCommercialMotion,
  Ga as routeRoomMessage,
  $l as sanitizeSafeCliBotRef,
  Ll as searchOfflineFalModels,
  Ea as selectModelForShot,
  jl as toBridgeV1Snapshot,
  ot as validateProjectInvariants
};
