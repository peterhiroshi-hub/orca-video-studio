/* Bundled offline from IcestoneTech/video-studio-core@974c734a9b88a88f5f5737f66548a8c5a9fb4c23 (@ovs/workbench-ui) */
import { r as T, j as ge, c as na, R as rn } from "./react-vendor.js";
import { aG as rs, D as hs, createTimeRange as _e, ClipSchema as Bt, S as ia, B as Et, aH as aa, M as An, createRationalTime as ne, aI as Bn, aJ as En, v as Xe, aK as nt, o as wn, t as ra, aL as ca, createBlankStudioProject as la, ProjectDocumentSchema as Rt, AssetReferenceSchema as Vo, l as da, aM as ua, aN as pa, aO as ha, MathExplainerSceneSchema as ma, e as ga, d as fa, aP as va, _ as $e, af as ya, aQ as ba, aR as Ia, aS as Ca, aT as Sa, a as ka, aU as Pa, aV as Ta, aW as Ma, aX as Ra, a7 as cn, aE as xa, ab as _a, aY as Aa, ah as cs, aZ as Ba, a_ as Ea, a4 as wa, a$ as Na, b0 as ln, b1 as Oa, b2 as Wo, b3 as Da, b4 as $a, b5 as La, b6 as ja, b7 as Fa, a9 as gt, parseOvsActionsFromReply as uo, orcaHistoryFingerprint as po, b8 as mt, b9 as qo, extractFallbackLocalMediaActionsFromReply as Qo, ba as Ua, bb as ls, routeRoomMessage as Ga, ac as Ha, bc as yo, bd as Za, a8 as dn, ar as Ka, aa as za, be as Va, bf as Wa, bg as qa, bh as Qa, bi as Ja, bj as un, ai as Xa, extractRawMentionHandles as Ya, bk as ho, O as er } from "./core-schema.js";
import { bl as Hc, bm as Zc, bn as Kc, BUILTIN_DIRECTOR_SKILL_IDS as zc, bo as Vc, bp as Wc, BuiltinDirectorSkillIdSchema as qc, X as Qc, bq as Jc, br as Xc, ax as Yc, bs as el, DIRECTOR_SKILLS_CATALOG as tl, DIRECTOR_SKILLS_UPSTREAM_SOURCE as ol, DirectorSkillCatalogEntrySchema as sl, DirectorSkillUpstreamSourceSchema as nl, bt as il, MATH_EXPLAINER_TEMPLATES as al, MATH_EXPLAINER_TEMPLATE_IDS as rl, x as cl, bu as ll, bv as dl, bw as ul, bx as pl, aF as hl, by as ml, bz as gl, c as fl, bA as vl, bB as yl, bC as bl, bD as Il, bE as Cl, bF as Sl, bG as kl, bH as Pl, as as Tl, bI as Ml, bJ as Rl, createInitialProject as xl, bK as _l, getDirectorSkillById as Al, getDirectorSkillsForRole as Bl, E as El, isBuiltinDirectorSkillId as wl, bL as Nl, matchExplicitDirectorSkillIdInText as Ol, bM as Dl, aw as $l, am as Ll } from "./core-schema.js";
import { I as tr, W as Nn, D as mo, d as pn, e as or, f as sr, P as nr, O as ir, G as ar, S as rr, g as cr, E as lr, h as dr, i as ur, T as pr, j as hr, k as Co, l as mr } from "./workbench-modals.js";
import { A as Fl } from "./workbench-modals.js";
import { D as gr, q as fr, s as vr, v as yr, t as br, u as Ir, w as Cr, x as Sr, y as kr, A as Pr, B as Tr, z as Mr, E as Rr, F as xr, G as On, H as qt, I as ds, J as Dn, K as bo, m as _r, d as $n, f as Ln, g as jn, T as _t, L as Fn, O as Ar, Q as hn, R as mn, S as Br, U as Io, V as gn, X as fn, Y as vn, Z as yn, _ as Er, $ as wr, a0 as Nr, a1 as Or, a2 as Dr, a3 as $r, a4 as Lr, a5 as Jo, a6 as jr, a7 as Fr, a8 as Ur, a9 as Gr, n as Hr } from "./ovs-engines.js";
import { o as Gl, aa as Hl, M as Zl, P as Kl, ab as zl, ac as Vl, ad as Wl } from "./ovs-engines.js";
import { r as Zr, p as Kr, b as us, g as zr, B as Vr, d as Xo, c as Yo, f as Vt, e as Wr, h as qr, i as Qr, m as Jr, j as Xr, A as Yr, k as ec, l as es, P as tc, F as oc, n as sc, M as nc } from "./workbench-components.js";
import { o as Ql, V as Jl, q as Xl, s as Yl } from "./workbench-components.js";
const bn = "ovs.webgpu-compositor", In = "ovs.export-interop", Cn = gr.id, ms = {
  serializeProjectToOtio: Cr,
  validateOtioDocument: Ir,
  exportProjectToFcpxml: br,
  validateFcpxmlDocument: yr,
  createDefaultLocalRenderSpec: vr,
  planFfmpegRender: fr
}, ic = [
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
function Sn(h) {
  const e = h.list(), t = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), o = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), n = ic.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), i = t.length, a = i > 0 ? "external_enhanced" : "builtin_ready", c = i > 0 ? `Engine: External Enhanced (${i} MCP${i === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = i > 0 ? `${i} headless external MCP enhancement${i === 1 ? "" : "s"} connected with built-in fallback active.` : xr;
  return {
    mode: a,
    externalMcpCount: i,
    builtinPhase2Count: o.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: n
  };
}
function ac() {
  return {
    manifest: {
      id: bn,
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
      const h = Date.now(), e = await Kr(), t = Math.max(0, Date.now() - h);
      return {
        connectorId: bn,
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
      return Zr(h);
    }
  };
}
function rc(h = ms) {
  return {
    manifest: {
      id: In,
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
        connectorId: In,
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
      return us(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function cc(h = {}, e = {}) {
  const t = e.exportProvider ?? ms, o = new Sr(h);
  return o.register(ac()), o.register(rc(t)), kr(o, e.aiProviders), o.register(new Pr(e.aeBridge)), o.register(new Tr()), o.register(new Mr()), o.register(Rr()), o;
}
function lc(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new On(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function dc(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new On(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function At(h, e) {
  return JSON.stringify([h, e]);
}
function Ke(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function kn(h, e, t) {
  const o = [], n = [], i = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      o.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: u } = c, g = (M) => JSON.stringify([
      M.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? m : void 0,
      u
    ]), C = g(c.filePath);
    if (a.has(C)) continue;
    const f = e ? await e(c, t).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in f) {
      i.push(f.error);
      continue;
    }
    const v = g("pending" in f ? f.pending.filePath : f.filePath);
    a.has(v) || ("pending" in f ? n.push(f.pending) : o.push({ ...c, filePath: f.filePath })), a.add(C), a.add(v);
  }
  return { ready: o, pending: n, warnings: i };
}
class uc {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const t = e.collaborationRoom;
    if (!t?.executedActionBatchKeys?.length) return;
    const o = new Set(t.messages.flatMap((i) => {
      const a = i.turnTrace?.actionExecution;
      return a && (Ke(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), n = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const i of t.executedActionBatchKeys)
      n.get(i) !== "settled" && n.set(i, o.has(i) ? "proposed" : "settled");
    this.projects.set(e.id, n);
  }
  get(e, t) {
    return this.projects.get(e)?.get(t);
  }
}
async function pc(h, e) {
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
function Zt(h, e, t) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((o) => o.id === e.id ? { ...e, clips: t } : o) };
}
function Pn(h, e, t) {
  return En.parse({ id: t, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Un(h, e) {
  const t = (c) => hs(c, e), o = (c, l) => {
    const d = Math.round((Et(c) + Et(l)) * e);
    return ne(Math.max(l.value > 0 ? 1 : 0, d - t(c).value), e);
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
function Tn(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Gn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function hc(h, e) {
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
function Hn(h, e, t, o = !1) {
  const n = t ? h.tracks.find((i) => i.id === t) : h.tracks.find((i) => i.kind === e);
  if (t) {
    if (n) {
      if (n.kind !== e)
        throw new Error(`目标轨道类型不符：${t} 为 ${n.kind} 轨，不能导入 ${e} 素材。`);
      return n;
    }
    const i = Gn(t);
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
function mc(h, e) {
  try {
    if (Hn(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (t) {
    return t.message;
  }
}
function gc(h, { action: e, media: t }, o) {
  const n = h.settings.fps, i = (v) => ne(v, n), a = (v) => Math.round(Et(v) * n), c = (v, M, _ = 0) => v ?? (M === void 0 ? _ : Math.round(M * n)), l = (v, M, _ = !1) => {
    const P = Hn(h, v, M, _);
    if (P) return { track: P, project: h };
    const O = M ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${o}_track`), E = Bn.parse({ kind: v, id: O, name: hc(v, O) });
    return { track: E, project: { ...h, tracks: [...h.tracks, E] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: M = h.settings.width, height: _ = h.settings.height, fps: P = n } = e, O = P === n ? h : Un(h, P);
    return { project: { ...O, name: v ?? h.name, settings: { ...O.settings, width: M, height: _, fps: P } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && t) {
    const v = e.type === "add_shot_clip" ? e : void 0, M = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), _ = v?.trackKind ?? (M && v ? h.tracks.find((p) => p.id === M)?.kind ?? Gn(M) : void 0) ?? (t?.kind === "audio" ? "audio" : "video"), P = l(_, M, !!v?.trackKind);
    if (P.track.locked) throw new Error("轨道已锁定。");
    const O = t ? Math.floor(t.durationSeconds * n + 1e-6) : c(v?.durationFrames, v?.durationSec, 3 * n), E = _e(i(0), i(Math.max(1, Math.round(O))));
    if (e.type === "import_local_media" && t) {
      const p = {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: E,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      };
      if (e.replaceTrack) {
        const V = Bt.parse({
          id: o,
          name: e.title ?? t.name ?? "素材",
          timelineStart: i(c(e.startFrame, e.startSec, 0)),
          sourceRange: E,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: p
        }), B = Zt(P.project, P.track, []);
        return { project: qt(B, P.track.id, V), primary: V };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const V = Tn(t.filePath), B = P.track.clips.find(
          (L) => Tn(L.mediaRef.uri) === V
        );
        if (B) {
          const L = {
            ...B,
            name: e.title ?? t.name ?? B.name,
            sourceRange: E,
            mediaRef: { ...B.mediaRef, ...p }
          };
          return {
            project: Zt(
              P.project,
              P.track,
              P.track.clips.map((F) => F.id === B.id ? L : F)
            ),
            primary: L,
            warning: `目标轨道 ${P.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${t.filePath}`
          };
        }
      }
    }
    const U = P.track.clips.reduce((p, V) => Math.max(p, a(V.timelineStart) + a(V.sourceRange.duration)), 0), $ = Bt.parse({
      id: o,
      name: e.title ?? v?.label ?? t?.name ?? "分镜",
      timelineStart: i(c(e.startFrame, e.startSec, U)),
      sourceRange: E,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: t ? {
        uri: t.filePath,
        kind: t.kind,
        mimeType: t.mimeType,
        availableRange: E,
        metadata: { width: t.width, height: t.height, fps: t.fps, codec: t.codec, hasAudio: t.hasAudio }
      } : { uri: `ovs://storyboard/${o}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? Pn(v.transitionIn, Math.min(0.5, O / n), `${o}_in`) : void 0
    });
    return { project: qt(P.project, P.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const v = l("subtitle");
    let M = e.subtitleId ?? `${o}_cue`, _ = e.subtitleId ? v.track.clips.find((L) => L.subtitleCues.some((F) => F.id === M)) : void 0, P = _?.subtitleCues.find((L) => L.id === M);
    const O = c(e.startFrame, e.startSec, a(P ? P.range.startTime : h.playhead)), E = c(e.endFrame, e.endSec, P ? O + a(P.range.duration) : O + Math.round(2 * n));
    if (E <= O) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), F = E - O;
      for (const re of v.track.clips) {
        const ue = re.subtitleCues.find(
          (de) => de.text.trim() === L && a(de.range.startTime) === O && a(de.range.duration) === F
        );
        if (ue) {
          _ = re, P = ue, M = ue.id;
          break;
        }
      }
    }
    const U = ia.parse({ id: M, text: e.text, range: _e(i(O), i(E - O)), style: e.style ?? P?.style }), $ = _ ?? v.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), p = $ ?? Bt.parse({
      id: o,
      name: "字幕",
      timelineStart: i(0),
      sourceRange: _e(i(0), i(E)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${o}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), V = p.subtitleCues.some((L) => L.id === M) ? p.subtitleCues.map((L) => L.id === M ? U : L) : [...p.subtitleCues, U], B = {
      ...p,
      subtitleCues: V,
      sourceRange: { ...p.sourceRange, duration: i(Math.max(E, a(p.sourceRange.duration))) }
    };
    return { project: Zt(v.project, v.track, $ ? v.track.clips.map((L) => L.id === p.id ? B : L) : [...v.track.clips, B]), primary: { ...B, timelineStart: i(O) } };
  }
  if (e.type === "update_color_grade") {
    const v = h.nodeGraphs.find((N) => N.nodes.some((k) => k.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const M = zr(h.luts), _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, P = _ && M.find((N) => N.id === _ || N.title === _), O = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, E = (N) => typeof N == "number" && Number.isFinite(N) ? N : void 0, U = (N, k, Q) => Math.max(k, Math.min(Q, N)), $ = E(e.exposure), p = E(e.contrast), V = E(e.saturation), B = E(e.temperature), L = E(e.warmth), F = $ !== void 0 || p !== void 0 || V !== void 0 || B !== void 0 || L !== void 0, re = !!(e.lutPreset && !P && O === void 0);
    if (re && !F) {
      const N = M.map((k) => k.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${N}。`);
    }
    let ue = B;
    ue === void 0 && L !== void 0 && (ue = Math.abs(L) <= 1 ? L * 100 : L);
    const de = ue === void 0 ? O : U(ue, -100, 100), ee = v.nodes.map((N) => {
      if (N.kind === "lut_3d" && P) return { ...N, params: { ...N.params, lutId: P.id } };
      if (N.kind !== "color_grade") return N;
      const k = $ !== void 0 ? U($, -6, 6) : N.params.exposure, Q = p !== void 0 ? U(p, 0, 3) : N.params.contrast, Pe = V !== void 0 ? U(V, 0, 3) : N.params.saturation, Te = de ?? N.params.temperature;
      return { ...N, params: { ...N.params, exposure: k, contrast: Q, saturation: Pe, temperature: Te } };
    }), ke = P && ee.some((N) => N.kind === "lut_3d") && !h.luts.some((N) => N.id === P.id), ye = re ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: ke ? [...h.luts, P] : h.luts,
        nodeGraphs: h.nodeGraphs.map((N) => N.id === v.id ? { ...v, nodes: ee } : N)
      },
      ...ye ? { warning: ye } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), g = h.tracks.find((v) => d ? v.id === d : u ? v.clips.some((M) => M.id === u) : v.kind === "video"), C = u ? g?.clips.find((v) => v.id === u) : g?.clips[m ?? -1];
  if (!g || !C) throw new Error("未找到目标片段。");
  if (g.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Zt(h, g, g.clips.filter((v) => v.id !== C.id)) };
  if (e.type === "split_clip") {
    const v = i(c(e.atFrame, e.atSec, a(h.playhead))), M = ds(h, C.id, v), _ = M.tracks.find((P) => P.id === g.id)?.clips.find((P) => a(P.timelineStart) === v.value);
    return { project: M, primary: _ };
  }
  if (e.type === "move_clip") {
    const v = i(c(e.startFrame, e.startSec, a(C.timelineStart)));
    return { project: Dn(h, C.id, e.targetTrackId ?? g.id, v), primary: { ...C, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = a(C.sourceRange.startTime), M = e.inFrame ?? v, _ = v + a(C.sourceRange.duration), P = e.outFrame ?? c(e.durationFrames, e.durationSec, _ - M) + M;
    if (P <= M) throw new Error("修剪后的片段必须大于零帧。");
    let O = h;
    return P > _ && (O = bo(O, C.id, "out", i(P - _))), M !== v && (O = bo(O, C.id, "in", i(M - v))), P < _ && (O = bo(O, C.id, "out", i(P - _))), { project: O, primary: O.tracks.find((E) => E.id === g.id)?.clips.find((E) => E.id === C.id) };
  }
  let f;
  if (e.type === "set_transition") {
    const v = Math.min(30, Et(C.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(n / 2)) / n);
    f = { ...C, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: Pn(e.transitionType ?? e.typeName ?? "fade", v, o) };
  } else if (e.type === "apply_motion_3d") {
    const v = aa.parse(e.preset), M = An.parse({ ..._r(v).defaultScene, ...e.params, presetId: v });
    f = { ...C, motion3D: M, postprocessing: M.postprocessing };
  } else {
    const v = $n.parse(e.preset), M = Ln.parse({ ...jn(v).defaultParams, ...e.params });
    f = { ...C, metadata: { ...C.metadata, commercialMotion: { templateId: v, params: M, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Zt(h, g, g.clips.map((v) => v.id === C.id ? f : v)), primary: f };
}
function ts(h, e, t) {
  let o = h, n;
  const i = [], a = [];
  let c = 0;
  e.forEach((g, C) => {
    try {
      const f = gc(o, g, `chat_${rs(t).slice(0, 14)}_${C}`);
      if (f.warning && i.push(f.warning), f.project === o) return;
      o = f.project, n ??= f.primary, n && n.timelineStart.rate !== o.settings.fps && (n = { ...n, timelineStart: hs(n.timelineStart, o.settings.fps) }), a.push(g.action.type);
    } catch (f) {
      c += 1, i.push(`${g.action.type}：${f instanceof Error ? f.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), n && o.tracks.some((g) => g.clips.some((C) => C.id === n?.id)) ? o = { ...o, selectedClipId: n.id, playhead: n.timelineStart } : o.selectedClipId && !o.tracks.some((g) => g.clips.some((C) => C.id === o.selectedClipId)) && (o = { ...o, selectedClipId: null });
  const l = a.filter((g) => g === "add_shot_clip").length, d = a.filter((g) => g === "upsert_subtitle").length, m = a.includes("update_color_grade"), u = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: o, appliedCount: a.length, skippedCount: c, warnings: i, summaryZh: `已同步时间轴：${u || `${a.length} 项编辑`}` };
}
const Wt = (h) => h !== null && typeof h == "object" && !Array.isArray(h), zt = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), os = (h) => Wt(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function fc(h, e) {
  const t = ({ revision: o, updatedAt: n, ...i }) => i;
  return !zt(t(h), t(e));
}
function ss(h) {
  const e = /* @__PURE__ */ new Map();
  for (const t of h) {
    const o = Wt(t) ? t.messageId ?? t.id : void 0;
    if (typeof o != "string" || e.has(o)) return;
    e.set(o, t);
  }
  return e;
}
function ps(h, e, t, o) {
  if (zt(e, h) || zt(e, t)) return t;
  if (zt(t, h)) return e;
  if (o && os(h) && os(e) && os(t) && (h.rate !== e.rate || h.rate !== t.rate))
    return zt(hs(h, t.rate), t) ? e : t;
  if (Wt(e) && Wt(t) && (h === void 0 || Wt(h))) {
    const n = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    return Object.fromEntries([...n].map((i) => [i, ps(h?.[i], e[i], t[i], o)]));
  }
  if (Array.isArray(e) && Array.isArray(t) && (h === void 0 || Array.isArray(h))) {
    const n = ss(h ?? []), i = ss(e), a = ss(t);
    if (n && i && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...i.keys()])].map((l) => ps(n.get(l), i.get(l), a.get(l), o)).filter((l) => l !== void 0);
  }
  return t;
}
function go(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Zn(h, e, t, o = !1) {
  const n = e.collaborationRoom, i = t.collaborationRoom, a = h.collaborationRoom ?? (o ? void 0 : n), c = [.../* @__PURE__ */ new Set([...i?.executedActionBatchKeys ?? [], ...n?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !n?.messages.length) return h;
  const l = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(i?.messages.map((m) => [m.messageId, m]));
  for (const m of n?.messages ?? []) {
    const u = d.get(m.messageId), g = m.turnTrace?.actionExecution, C = u?.turnTrace?.actionExecution;
    g && (!C || !o || C.status === "proposed" && g.status !== "proposed" || C.status === "applied" && g.status === "undone") || !u && (o || m.turnTrace) || go(m) && !go(u) && (!o || !C) ? l.set(m.messageId, m) : u && go(u) && !go(m) && l.set(m.messageId, u);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? nt(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function Kn(h, e) {
  const t = Zn(e, h, e, !0);
  return Xe(t).valid ? t : e;
}
function vc(h, e, t) {
  const o = h.settings.fps !== e.settings.fps || h.settings.fps !== t.settings.fps;
  try {
    const n = Zn(ps(h, e, t, o), e, t), i = o ? Un(n, n.settings.fps) : n;
    if (Xe(i).valid) return i;
  } catch {
  }
  return Kn(e, t);
}
function gs(h, e, t, o) {
  const n = h.tracks.find((a) => a.id === t && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (n) return { project: h, track: n };
  const i = Bn.parse({ id: h.tracks.some((a) => a.id === t) ? `${t}_${h.revision}` : t, name: o, kind: e });
  return { project: { ...h, tracks: [...h.tracks, i] }, track: i };
}
function fs(h, e) {
  return h.clips.reduce((t, o) => {
    const n = ra(_e(o.timelineStart, o.sourceRange.duration));
    return wn(n, t) > 0 ? n : t;
  }, ne(0, e));
}
function zn(h, e) {
  return ne(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function yc(h, e) {
  let t = h;
  const o = h.settings.fps;
  let n;
  for (const [i, a] of e.entries()) {
    const c = a.kind === "audio", l = gs(t, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${i}`, m = zn(a.durationSeconds, o), u = _e(ne(0, o), m);
    t = qt(l.project, l.track.id, Bt.parse({
      id: d,
      name: a.name,
      timelineStart: fs(l.track, o),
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
function Vn(h, e, t) {
  const o = h.mediaRef.metadata?.duration;
  return zn(h.mediaRef.kind === "image" ? 5 : typeof o == "number" && Number.isFinite(o) && o > 0 ? o : e, t);
}
function bc(h, e, t) {
  const o = h.settings.fps, n = gs(h, "take-candidates", "trk_takes", "T1 候选"), i = e[0];
  if (!i) return h;
  const a = `clip_${i.id}`;
  if (n.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === i.clipId);
  return qt(n.project, n.track.id, Bt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? fs(n.track, o),
    sourceRange: _e(ne(0, o), Vn(i, t, o)),
    mediaRef: i.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Ic(h, e) {
  const t = h.tracks.find((f) => f.kind === "take-candidates"), o = t?.clips.find((f) => f.takes.some((v) => v.id === e)), n = o?.takes.find((f) => f.id === e);
  if (!o || !n || !t) return h;
  const { track: i, project: a } = gs(h, "video", "trk_v1", "V1 主轨");
  if (i.locked || t.locked)
    throw new _t("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = i.clips.find((f) => f.id === o.metadata?.generationTargetClipId), d = Vn(n, o.sourceRange.duration.value / c, c), m = _e(
    ne(0, c),
    l && wn(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? o,
    id: l?.id ?? `main_${n.id}`,
    name: l?.name ?? n.label,
    timelineStart: l?.timelineStart ?? fs(i, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...n, clipId: l?.id ?? `main_${n.id}` }]
  }, g = o.takes.filter((f) => f.id !== e), C = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((f) => f.id === i.id ? { ...f, clips: l ? f.clips.map((v) => v.id === u.id ? u : v) : [...f.clips, u] } : f.id !== t.id ? f : { ...f, clips: f.clips.flatMap((v) => v.id !== o.id ? [v] : g.length ? [{ ...v, takes: g, mediaRef: g[0].mediaRef }] : []) })
  };
  return Fn(C, u.id, e);
}
const Cc = "ovs.ae.v1";
function Sc(h) {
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
function kc(h, e) {
  const t = Nn.find(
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
function Pc(h, e) {
  const t = {};
  for (const o of h.connectors) {
    if (o.kind !== "ai-provider") continue;
    const i = e.get(o.id)?.manifest?.providerId;
    i && (t[i] = o.health ? o.health.status : "unchecked");
  }
  return t;
}
function Tc(h) {
  const e = h.audioMixSpec ?? Io(-14), t = h.voiceProfiles?.[0] ?? null;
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
function Mc(h) {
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
function Rc(h) {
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
const Kt = 2500, xc = 3e4, _c = "bot-group-member-";
function Mn(h) {
  return h.toLowerCase().startsWith(_c);
}
function fo(h) {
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
function st(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function Je(h) {
  return !st(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function ns(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function xt(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function is(h, e, t) {
  return !h || !e || h === e ? !0 : Mn(h) || Mn(e);
}
function Ze(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? At(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class Ac {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new uc();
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
  aeHostDiagnostics = tr;
  aeSelectedTemplateId = Nn[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = la(), t = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = t.initialStage ?? "one_click", this.history = new ca(e, {
      maxDepth: 100
    }), this.exportProvider = t.exportProvider ?? ms, this.connectorRegistry = t.connectorRegistry ?? cc(t.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: t.aiProviders,
      aeBridge: t.aeBridge
    }), this.consistencyEngine = new Ar({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Vr(() => this.emit(!0));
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
    return Sn(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, t = !1) {
    const o = Rt.parse(e), n = o.id !== this.history.current.id, i = t && !n;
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
    const o = Rt.safeParse(e);
    if (!o.success || !Xe(o.data).valid) return;
    const n = o.data, i = vc(this.liveProjectBaseline, t, n), a = Xe(i).valid ? i : Kn(t, n), c = this.adoptedExternalProposalIds.get(n.id), l = c?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (u) => !c.has(u.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = n, !this.hasMeaningfulExternalSyncDiff(t, l)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(t, l), m = Xo(t, l);
    if (m && this.choreographer.startChoreography(m, void 0, !1), d)
      this.replaceProjectDocument(l, !0);
    else {
      const u = l.revision > this.publishedRevision ? l.revision : this.allocateNextRevision(), g = { ...l, revision: u };
      this.history.patchSnapshots((C) => C === t ? g : C), this.publishedRevision = u, this.syncChoreographerLiveState(g), this.emit();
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
    return fc(e, this.liveProjectBaseline);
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
      invariants: Xe(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: o,
      progressiveEngineStatus: Sn(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Pc(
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
      audioQc: Tc(e),
      syncQc: Mc(e),
      botProposals: Rc(e),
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
    const o = Vo.parse(e), i = this.getAuthoritativeProject().assetReferences ?? [];
    let a = i.findIndex((d) => d.id === o.id);
    a < 0 && t.matchByContentSha256 && o.contentSha256 && (a = i.findIndex(
      (d) => d.contentSha256 === o.contentSha256 && d.kind === o.kind
    ));
    const c = a < 0 ? [...i, o] : i.map(
      (d, m) => m !== a ? d : t.replaceExisting ? o : Vo.parse({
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
    const o = Vo.parse(e), n = da.parse(t), i = this.getAuthoritativeProject(), a = [
      ...(i.assetReferences ?? []).filter((u) => u.id !== o.id),
      o
    ], c = [
      ...(i.consistencyLocks ?? []).filter((u) => u.id !== n.id),
      n
    ], l = hn(a, c, {
      clipId: i.selectedClipId ?? void 0
    }), d = l.valid ? mn(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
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
    const t = Br(e), n = [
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
    const o = Io(e, t), n = this.allocateNextRevision();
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
    const o = ua.parse(e), n = pa.parse(t), i = this.getAuthoritativeProject(), a = o.fps, c = Math.max(1, Math.round(a)), l = i.nodeGraphs[0]?.id ?? null, d = Yo.find(
      (k) => k.id === o.recommendedLutId
    ), m = d && !i.luts.some((k) => k.id === d.id) ? [...i.luts, d] : [...i.luts], u = m.some(
      (k) => k.id === o.recommendedLutId
    ) ? o.recommendedLutId : m[0]?.id ?? null, g = i.nodeGraphs.map((k) => ({
      ...k,
      nodes: k.nodes.map(
        (Q) => Q.kind === "lut_3d" ? { ...Q, params: { ...Q.params, lutId: u } } : Q
      )
    })), C = mo[0], f = /* @__PURE__ */ new Map();
    for (const k of [...C.assets, ...i.assetReferences ?? []])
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
    const M = [...f.values()], _ = /* @__PURE__ */ new Map();
    for (const k of i.consistencyLocks ?? [])
      _.set(k.id, k);
    for (const k of n.targetAssetIds) {
      const Q = `lock_brand_${k}`;
      _.set(Q, {
        id: Q,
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
    const P = [..._.values()], O = gn({
      id: n.targetVoiceProfileId,
      displayName: `${n.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), E = [
      ...(i.voiceProfiles ?? []).filter((k) => k.id !== O.id),
      O
    ], U = Io(n.targetLufs, {
      sampleRateHz: 48e3
    });
    let $ = 0;
    const p = o.shots.map((k) => {
      const Q = Math.max(1, Math.round(k.durationSec * c)), Te = {
        id: `clip_rep_${k.shotIndex + 1}`,
        name: `${String(k.shotIndex + 1).padStart(2, "0")} ${n.targetBrandName} — ${k.framing} (${k.cameraMotion})`,
        sourceRange: _e(
          ne(0, a),
          ne(Q, a)
        ),
        timelineStart: ne($, a),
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
      return $ += Q, Te;
    }), V = Math.max(
      c,
      $ > 0 ? $ : Math.round(o.durationSec * c)
    ), B = Math.max(
      1,
      Math.round(60 / o.estimatedBpm * c)
    ), L = [];
    let F = 0;
    for (let k = 0; k < V; k += B)
      L.push({
        id: `beat_rep_${F + 1}`,
        time: ne(k, a),
        strength: F % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(F / 4),
        beatIndex: F % 4,
        isDownbeat: F % 4 === 0
      }), F += 1;
    let re = 0;
    const ue = o.shots.map((k) => {
      const Q = Math.max(1, Math.round(k.durationSec * c)), Pe = {
        id: `cue_rep_${k.shotIndex + 1}`,
        range: _e(
          ne(re, a),
          ne(Q, a)
        ),
        text: k.onScreenText ?? k.voiceoverLine ?? k.visualSummary
      };
      return re += Q, Pe;
    }), de = i.tracks.map((k) => {
      if (k.id === "trk_v1" && p.length > 0)
        return { ...k, clips: p };
      if (k.kind === "audio" && k.clips.length > 0) {
        const Q = k.clips[0];
        return {
          ...k,
          name: `A1 Brand Bed (${Math.round(o.estimatedBpm)} BPM)`,
          clips: [
            {
              ...Q,
              timelineStart: ne(0, a),
              sourceRange: _e(
                ne(0, a),
                ne(V, a)
              ),
              beatMarkers: L
            }
          ]
        };
      }
      return k.kind === "subtitle" && ue.length > 0 ? {
        ...k,
        clips: [
          Bt.parse({
            ...k.clips[0] ?? {
              id: `clip_captions_${k.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${o.id}/captions`, kind: "missing" }
            },
            timelineStart: ne(0, a),
            sourceRange: _e(
              ne(0, a),
              ne(V, a)
            ),
            subtitleCues: ue
          })
        ]
      } : k;
    }), ee = hn(M, P, {
      clipId: p[0]?.id
    }), ke = ee.valid ? mn(ee, { tier: "builtin_baseline" }) : null, ye = this.allocateNextRevision(), N = {
      ...i,
      name: `${n.targetBrandName} — Replication (${o.aspectRatio})`,
      revision: ye,
      settings: {
        ...i.settings,
        fps: a
      },
      luts: m,
      nodeGraphs: g,
      tracks: de,
      selectedClipId: p[0]?.id ?? i.selectedClipId,
      playhead: ne(0, a),
      assetReferences: M,
      consistencyLocks: P,
      voiceProfiles: E,
      audioMixSpec: {
        ...U,
        ducking: {
          ...U.ducking,
          dialogueTrackIds: [...U.ducking.dialogueTrackIds],
          bgmTrackIds: [...U.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: o,
      brandReplicationBrief: n
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${n.targetBrandName})`,
      apply: () => N
    }), this.publishedRevision = ye, this.playhead = N.playhead, this.selectedClipId = N.selectedClipId ?? null, this.lastCompiledReferencePack = ke, this.lastTimelineError = null, this.emit(), {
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
    const t = this.getAuthoritativeProject(), o = mo.find((N) => N.id === e.assetPackId) ?? mo[0], n = e.targetLufs ?? -14, i = e.voiceLanguage ?? "en-US", a = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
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
    }), g = gn({
      id: `voice_builtin_${i.toLowerCase().replace("-", "_")}`,
      language: i,
      locked: !0
    }), C = [
      ...(t.voiceProfiles ?? []).filter((N) => N.id !== g.id),
      g
    ], f = Io(n, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? t.luts[0]?.id ?? null, M = v !== null ? Yo.find((N) => N.id === v) : void 0, _ = M && !t.luts.some((N) => N.id === M.id) ? [...t.luts, M] : [...t.luts], P = v !== null && _.some((N) => N.id === v) ? t.nodeGraphs.map((N) => ({
      ...N,
      nodes: N.nodes.map(
        (k) => k.kind === "lut_3d" ? { ...k, params: { ...k.params, lutId: v } } : k
      )
    })) : t.nodeGraphs, O = t.settings.fps, E = Math.max(
      4,
      t.referenceBreakdown?.durationSec ?? 15
    ), U = pn(E, a, 48e3), $ = fn({
      samples: U,
      sampleRateHz: 48e3,
      fps: O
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
    }), V = e.creativeBrief.trim() || t.name;
    let B = {
      ...t,
      luts: _,
      nodeGraphs: P,
      tracks: p,
      assetReferences: d,
      consistencyLocks: m,
      voiceProfiles: C,
      audioMixSpec: {
        ...f,
        ducking: {
          ...f.ducking,
          dialogueTrackIds: [...f.ducking.dialogueTrackIds],
          bgmTrackIds: [...f.ducking.bgmTrackIds]
        }
      }
    };
    const L = B.tracks.find((N) => N.kind === "video");
    let F = 0;
    L && !L.locked && L.clips.length > 0 && (F = vn(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O))
    }).cuts.length, B = yn(B, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O)),
      tier: u.tier
    }));
    const re = B.tracks.find((N) => N.kind === "subtitle"), ue = B.tracks.find((N) => N.kind === "audio");
    if (re && !re.locked && re.clips[0] && ue?.clips[0]) {
      const N = V.split(/[.!?。\n]+/).map((Q) => Q.trim()).filter((Q) => Q.length > 0), k = Er({
        scriptLines: N.length > 0 ? N : [V],
        audioDurationSec: E,
        fps: O,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ue.id,
        audioClipId: ue.clips[0].id
      });
      k.ok && (B = wr(B, {
        trackId: re.id,
        clipId: re.clips[0].id,
        alignment: k
      }));
    }
    const de = this.allocateNextRevision(), ee = {
      ...B,
      revision: de
    };
    this.history.execute({
      label: `One-Click rough-cut (${u.tier}, ${n} LUFS)`,
      apply: () => ee
    }), this.publishedRevision = de, this.lastCompiledReferencePack = u.pack;
    const ke = {
      detectedBeats: $.markers.length,
      estimatedBpm: Math.round($.estimatedBpm || a),
      snappedCuts: F,
      elapsedMs: Number($.elapsedMs.toFixed(2)),
      tier: u.tier
    };
    this.lastBeatSnapReport = ke, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ye = Xe(ee);
    return {
      ok: !0,
      tier: u.tier,
      referencePack: u.pack,
      beatReport: ke,
      targetLufs: n,
      voiceProfileId: g.id,
      invariantsValid: ye.valid,
      message: `Rough-cut ready via ${u.tier} (${$.markers.length} beats, ${F} snapped cuts, ${n} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const t = this.getAuthoritativeProject(), o = t.settings.fps, n = e.bpm ?? t.referenceBreakdown?.estimatedBpm ?? 120, i = t.tracks.find((E) => E.kind === "video"), a = t.tracks.filter((E) => E.kind === "audio"), c = a[0], l = a.find((E) => E.locked), d = a.reduce(
      (E, U) => E + U.clips.reduce(($, p) => $ + p.beatMarkers.length, 0),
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
    const m = !!c?.clips.some((E) => E.beatMarkers.length > 0);
    let u = t, g = d, C = n, f = 0;
    if (!m || e.redetect) {
      const E = Math.max(4, t.referenceBreakdown?.durationSec ?? 15), U = pn(E, n, 48e3), $ = fn({
        samples: U,
        sampleRateHz: 48e3,
        fps: o
      });
      g = $.markers.length, C = Math.round($.estimatedBpm || n), f = Number($.elapsedMs.toFixed(2)), u = {
        ...u,
        tracks: u.tracks.map((p) => {
          if (p.kind !== "audio" || p.locked || p.clips.length === 0)
            return p;
          const V = p.clips[0];
          return {
            ...p,
            clips: [
              { ...V, beatMarkers: [...$.markers] },
              ...p.clips.slice(1)
            ]
          };
        })
      };
    }
    const v = u.tracks.find((E) => E.kind === "video");
    let M = 0;
    v && !v.locked && v.clips.length > 0 && (M = vn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o))
    }).cuts.length, u = yn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(o)),
      tier: "builtin_baseline"
    }));
    const _ = this.allocateNextRevision(), P = {
      ...u,
      revision: _
    };
    this.history.execute({
      label: `Snap ${M} cuts to ${C} BPM beats`,
      apply: () => P
    }), this.publishedRevision = _;
    const O = {
      detectedBeats: g,
      estimatedBpm: C,
      snappedCuts: M,
      elapsedMs: f,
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
    const t = this.getAuthoritativeProject(), o = Vt(t);
    if (!o)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const n = mo[0], i = t.assetReferences && t.assetReferences.length > 0 ? t.assetReferences : [...n.assets], a = t.consistencyLocks && t.consistencyLocks.length > 0 ? t.consistencyLocks : [...n.locks], c = await this.consistencyEngine.compile({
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
      apply: (C) => ({
        ...C,
        revision: g,
        assetReferences: i,
        consistencyLocks: a,
        tracks: C.tracks.map((f) => ({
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
    const t = lc(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  registerDccBridgeConnector(e) {
    const t = dc(
      this.connectorRegistry,
      e
    );
    return this.emit(), t;
  }
  async checkConnectorHealth(e) {
    const t = await this.connectorRegistry.healthCheckAll(e), o = t.reports[Cn];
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
    const n = this.getAuthoritativeProject(), i = o.targetClipId !== void 0 ? o.targetClipId : n.selectedClipId ?? null, a = o.targetTrackId ?? n.tracks.find((g) => g.clips.some((C) => C.id === i))?.id ?? n.tracks.find((g) => g.kind === "video")?.id, l = await new Nr({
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
      const C = `take_${g.variant.id}`;
      if (m[g.variant.id] = {
        isMock: g.isMock,
        takeId: C,
        ...g.resolution ? {
          resolution: `${g.resolution.width}x${g.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: g.fallbackUsed
      }, g.variant.status === "succeeded" && i) {
        const f = Or(g, l.batch, {
          takeId: C
        });
        d.push(
          Dr({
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
        tracks: i && d.length > 0 ? g.tracks.map((C) => ({
          ...C,
          clips: C.clips.map(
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
    return $r({
      template: e,
      hostDiscovery: Sc(this.aeHostDiagnostics),
      preferredMode: t.preferredMode,
      allowAiVfxFallback: t.allowAiVfxFallback,
      hasNativeFallbackMapping: t.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, t, o = {}) {
    const n = this.getAuthoritativeProject(), i = typeof t == "string" ? kc(t, n) : t;
    if (!i)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(t)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Cn,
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
    const t = this.getAuthoritativeProject(), o = Lr({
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
                aeBridgeSchemaVersion: Cc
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
      if (c instanceof _t)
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
    const t = ne(Math.max(0, e.value), e.rate);
    if (this.playhead.value === t.value && this.playhead.rate === t.rate)
      return;
    const o = this.allocateNextRevision();
    this.playhead = t, this.publishedRevision = o, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (t) => Jo(t, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (t) => Jo(t, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (t) => Jo(t, e, "locked")
    );
  }
  promoteTake(e, t) {
    return this.runTimelineMutation(
      `Promote take ${t} on ${e}`,
      (o) => Fn(o, e, t)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (t) => yc(t, e));
  }
  addFalTakeCandidates(e, t) {
    return this.runTimelineMutation("添加生成候选", (o) => bc(o, e, t));
  }
  adoptFalTake(e) {
    const t = this.runTimelineMutation("采用到主轨 V1", (o) => Ic(o, e));
    if (t) {
      const o = Vt(this.getAuthoritativeProject());
      o && this.scrubPlayhead(o.timelineStart);
    }
    return t;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (t) => ds(t, e, t.playhead)
    );
  }
  splitClipAtFrame(e, t) {
    const o = this.history.current.settings.fps, n = Math.max(0, Math.round(t));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${n}`,
      (i) => ds(i, e, ne(n, o))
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
          throw new _t(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (i.locked)
          throw new _t(
            "TRACK_LOCKED",
            `Track "${i.name}" is locked`
          );
        if (i.kind === "audio" && t.kind !== "audio")
          throw new _t(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (i.kind === "video" && t.kind === "audio")
          throw new _t(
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
          const M = v.timelineStart.value, _ = M + v.sourceRange.duration.value;
          return M < c + a && _ > c;
        }) && (l = {
          ...o,
          tracks: o.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((M) => M.timelineStart.value + M.sourceRange.duration.value > c ? {
                ...M,
                timelineStart: ne(
                  M.timelineStart.value + a,
                  n
                )
              } : M)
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
        const C = {
          id: u,
          name: t.label,
          sourceRange: _e(
            ne(0, n),
            ne(a, n)
          ),
          timelineStart: ne(c, n),
          mediaRef: {
            uri: `ovs://media/${t.mediaAssetId}`,
            kind: t.kind,
            availableRange: _e(
              ne(0, n),
              ne(a, n)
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
        return qt(l, e, C);
      }
    );
  }
  moveClip(e, t, o, n) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${t}@${o.value}`,
      (i) => Dn(i, e, t, o, n)
    );
  }
  trimClip(e, t, o) {
    return this.runTimelineMutation(
      `Trim ${t} of ${e} by ${o.value}`,
      (n) => bo(n, e, t, o)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (t) => jr(t, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (t) => Fr(t, e)
    );
  }
  upsertSubtitleCue(e, t, o) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${o.id} on ${t}`,
      (n) => Ur(n, e, t, o)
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
    const n = ha.parse(o), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
    const a = o ? En.parse(o) : void 0, c = this.allocateNextRevision();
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
    const a = $n.parse(t), c = jn(a), l = Ln.parse({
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
    const i = An.parse(t), a = this.allocateNextRevision();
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
    const i = ma.parse(t), a = this.allocateNextRevision();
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
    const a = ga.parse(t), c = Hr(a), l = fa.parse({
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
    const d = o !== null && !a.luts.some((u) => u.id === o) ? Yo.find((u) => u.id === o) : void 0;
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
              (C) => C.id === t && C.kind === "lut_3d" ? {
                ...C,
                params: { lutId: o, intensity: i }
              } : C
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
    return us(this.getAuthoritativeProject(), e, {
      ...t,
      provider: this.exportProvider
    });
  }
  planExport(e, t = {}) {
    const o = this.getAuthoritativeProject(), n = this.allocateNextRevision(), i = `exp_${e}_${o.exportManifests.length + 1}`, a = Wr(
      { ...o, revision: n },
      e,
      {
        ...t,
        id: i,
        provider: this.exportProvider
      }
    ), c = us(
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
    const t = this.getAuthoritativeProject(), o = va(t, e);
    if (!o.ok)
      return this.lastTimelineError = o.message, this.emit(), o;
    const i = o.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = i.authorBotId === "director-bot" || i.authorBotId === "visual-grade-bot" || i.authorBotId === "audio-beat-bot" || i.authorBotId === "edit-export-bot" ? i.authorBotId : "director-bot", l = $e[c], d = {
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
        const C = (g.pendingBotPatches ?? []).filter(
          (M) => M.patchId !== i.patchId
        ), f = (g.botPresence ?? []).filter(
          (M) => M.botId !== m.botId
        ), v = (g.botActions ?? []).slice(-49);
        return {
          ...g,
          revision: u,
          updatedAt: a,
          pendingBotPatches: [...C, i],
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
      (C) => C.patchId === e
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
      a = ya(t, i, {
        timestamp: n
      });
    } catch (C) {
      const f = C instanceof Error ? C.message : String(C);
      return this.lastTimelineError = f, this.emit(), { ok: !1, error: f };
    }
    const c = o.authorBotId === "director-bot" || o.authorBotId === "visual-grade-bot" || o.authorBotId === "audio-beat-bot" || o.authorBotId === "edit-export-bot" ? o.authorBotId : "director-bot", l = $e[c], d = {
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
        (C) => C.botId === o.authorBotId ? {
          ...C,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: n
        } : C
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
      (c) => ba.parse(c)
    ), n = t ? Ia.parse(t) : void 0, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, i = Ca.parse({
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
    const t = Sa.parse(e), o = this.allocateNextRevision();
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
        displayNameZh: $e["director-bot"].displayNameZh,
        colorHex: $e["director-bot"].colorHex,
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
        displayNameZh: $e["visual-grade-bot"].displayNameZh,
        colorHex: $e["visual-grade-bot"].colorHex,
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
        displayNameZh: $e["audio-beat-bot"].displayNameZh,
        colorHex: $e["audio-beat-bot"].colorHex,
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
        displayNameZh: $e["edit-export-bot"].displayNameZh,
        colorHex: $e["edit-export-bot"].colorHex,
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
    ], g = this.allocateNextRevision(), C = [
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
        pendingBotPatches: C
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - t,
      patchIds: C.map((f) => f.patchId),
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
      schemaVersion: ka,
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
    const t = Rt.parse(e);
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
      const M = new Set(f.clips.map((P) => P.id)), _ = v.clips.filter(
        (P) => !M.has(P.id)
      );
      return _.length === 0 ? f : {
        ...f,
        clips: [...f.clips, ..._]
      };
    }), u = Math.max(e.revision, this.publishedRevision) + 1, g = Rt.parse({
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
    const C = Xo(o, g);
    C && this.choreographer.startChoreography(C, void 0, !1), this.syncChoreographerLiveState(g), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Pa(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const t = this.getAuthoritativeProject(), o = Ta(t, e);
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
    }, i = Ma(o, {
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
    const o = Ra.parse(e), n = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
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
        const C = this.getCollaborationRoom().messages.find(
          (_) => _.messageId === g.messageId
        ), f = C?.turnTrace?.actionExecution;
        if (!C || !f) continue;
        if ((f.pendingMediaAuthorizations?.length ?? 0) > 0 && (t?.prepareMedia || t?.confirmMedia && t?.probeMedia) && await this.drainPendingMediaAuthorizationsForMessage(
          C.messageId,
          t,
          m
        ), !m()) break;
        const v = this.getCollaborationRoom().messages.find(
          (_) => _.messageId === g.messageId
        ), M = v?.turnTrace?.actionExecution;
        if (v && M?.pendingActions && Ke(M) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(c, M.batchKey),
          v
        ) && (!M.pendingActions.some(
          (P) => P.type === "import_local_media"
        ) || t?.importMedia || t?.prepareMedia))
          try {
            await this.applyChatActions(
              v,
              M,
              M.pendingActions,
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
          }, C = (f, v = !0) => {
            const M = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((U) => U.messageId === m.messageId) ?? m, P = _.turnTrace?.actionExecution ?? u, O = v ? (P.pendingMediaAuthorizations ?? []).filter((U) => U.requestId !== d.requestId) : P.pendingMediaAuthorizations ?? [], E = (P.pendingActions?.length ?? 0) + O.length;
            this.commitChatActions(M, _, {
              ...P,
              pendingMediaAuthorizations: O,
              proposalCount: E,
              skippedCount: P.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...P.warnings ?? [], f])],
              status: P.appliedCount > 0 ? "applied" : E > 0 ? "proposed" : "skipped"
            });
          };
          try {
            if (t.prepareMedia) {
              const f = await t.prepareMedia(g, u.batchKey).catch((v) => ({
                error: v instanceof Error ? v.message : "无法核验本机素材。"
              }));
              if (!o()) break;
              if ("error" in f) {
                C(f.error, !0);
                continue;
              }
              if ("ready" in f && f.ready && t.importMedia) {
                const v = await t.importMedia(f.filePath).catch(() => ({ ok: !1, error: "无法导入本机素材。" }));
                if (!o()) break;
                if (!v.ok) {
                  C(v.error, !0);
                  continue;
                }
                const M = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? M.collaborationRoom?.messages.find((p) => p.messageId === m.messageId) ?? m, P = _.turnTrace?.actionExecution ?? u;
                if (!P.pendingMediaAuthorizations?.some((p) => p.requestId === d.requestId))
                  continue;
                const O = ts(
                  M,
                  [{ action: { ...g, filePath: f.filePath }, media: v.media }],
                  d.requestId
                ), E = Xe(O.project);
                if (!O.appliedCount || !E.valid) {
                  C(
                    O.warnings[0] ?? E.issues[0]?.message ?? "无法插入目标轨道。",
                    !0
                  );
                  continue;
                }
                const U = (P.pendingMediaAuthorizations ?? []).filter(
                  (p) => p.requestId !== d.requestId
                ), $ = (P.pendingActions?.length ?? 0) + U.length;
                this.commitChatActions(O.project, _, {
                  ...P,
                  pendingMediaAuthorizations: U,
                  proposalCount: $,
                  appliedCount: P.appliedCount + O.appliedCount,
                  summaryZh: O.summaryZh,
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
            o() && C(f instanceof Error ? f.message : "无法导入本机素材。", !0);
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
        cycleSpentUsd: Number((Math.max(o.cycleSpentUsd ?? 0, cn(o.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = t, this.emit();
  }
  updateBudgetGuard(e) {
    const t = this.getAuthoritativeProject(), o = xa.parse({
      ...t.budgetGuard ?? _a,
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
    const t = this.getAuthoritativeProject(), o = Aa.parse({
      ...t.modelPoolConfig ?? cs,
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
    const o = this.getAuthoritativeProject().modelPoolConfig ?? cs;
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
      (i) => Ba({
        ...i,
        modelPool: o,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const t = this.getAuthoritativeProject(), o = Ea.parse({
      ...t.autoApprovePolicy ?? wa,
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
    const t = this.getAuthoritativeProject(), o = Na(t, e);
    if (this.activeExecutionPlan = o.proposal, this.executionRequests = e.steps, o.needsMeCard) {
      const n = o.needsMeCard, i = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = Rt.parse({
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
    const t = this.getAuthoritativeProject(), o = ln(t, e), n = (/* @__PURE__ */ new Date()).toISOString();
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
                (C) => C.planId !== e.plan.planId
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
            (C) => C.planId !== e.plan.planId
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
    }, l = ln(a, {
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
    const o = this.activeExecutionPlan, n = this.getAuthoritativeProject(), i = await Oa(n, o, {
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
            cn(u.costLedger)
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
        fingerprintSha256: Wo({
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
        fingerprintSha256: Wo({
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
        fingerprintSha256: Wo({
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
    ), i = n && e.length === 1 ? Da(o, n, e[0], t) : $a(o, e, t), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const t = this.getAuthoritativeProject(), o = La(t, e);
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
    const t = this.getAuthoritativeProject(), o = ja(t, e);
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
    const t = Fa.parse(e), o = this.getAuthoritativeProject(), n = o.pendingNeedsMeCards ?? [], i = n.findIndex((m) => m.decisionId === t.decisionId), a = i >= 0 ? n.map((m, u) => u === i ? t : m) : [...n, t], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = o.id;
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
    return t.collaborationRoom ? t.collaborationRoom : nt(
      e.length > 0 ? e : gt(t.defaultResponderBotId),
      [],
      t.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, t) {
    const o = this.getAuthoritativeProject(), n = o.collaborationRoom ?? nt(
      gt(o.defaultResponderBotId),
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
    const o = this.getAuthoritativeProject(), n = o.collaborationRoom, i = { ...nt(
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
    const a = fo(t.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (t.senderType === "bot")
      return fo(uo(t.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, t, o, n = !1) {
    if (!Je(o) || o.senderType !== "bot")
      return;
    const i = o.turnTrace?.startedAtMs ?? (Date.parse(o.createdAtIso) || 0), a = xt(o), c = o.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = n ? po(
      o.senderType,
      o.senderId,
      uo(o.content).displayText || o.content
    ) : void 0, m = t.filter((u) => {
      if (u.messageId === o.messageId || l?.has(u.messageId) || u.senderType !== "bot" || u.senderId !== o.senderId || st(u) || Je(u) || !ns(u)) return !1;
      const g = u.turnTrace?.turnId;
      if (!!(g && !g.startsWith("side_") && !g.startsWith("msg_orca_history_"))) {
        if (g !== c) return !1;
      } else if (!is(a, xt(u)) || n && d && po(
        u.senderType,
        u.senderId,
        uo(u.content).displayText || u.content
      ) !== d)
        return !1;
      return (Date.parse(u.createdAtIso) || 0) >= i - Kt;
    });
    if (m.length !== 0)
      return m.find((u) => (Date.parse(u.createdAtIso) || 0) >= i) ?? m[0];
  }
  appendCollaborationMessages(e, t = [], o = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(t);
    const n = e.map((u) => mt.parse(u)), i = this.getCollaborationRoom(t), a = this.getAuthoritativeProject().id, c = [];
    for (const u of n) {
      if (Je(u) && u.turnTrace?.state === "working") {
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
            fromBatchKey: Ze(u),
            toBatchKey: Ze(g)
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
      const g = u.collaborationRoom ?? nt(t, [], u.defaultResponderBotId);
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
    const n = o?.turnTrace?.actionExecution, i = n?.status, a = Ke(n);
    if (i === "skipped" || i === "undone" || i === "applied" && !a)
      return !0;
    const c = e.collaborationRoom?.executedActionBatchKeys;
    return !!(c?.length && i !== "proposed" && !a && t.some((l) => c.includes(l)));
  }
  async mergeOrcaGroupHistory(e, t) {
    const o = this.getAuthoritativeProject(), n = o.tracks.flatMap(
      (y) => y.clips.map((D) => D.mediaRef.uri)
    ), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
    for (const y of e) {
      y.turnTrace?.turnId && i.set(y.messageId, y.turnTrace.turnId);
      const D = y.senderType === "bot" ? "assistant" : y.senderType, j = D === "assistant" ? qo(D, y.content) : null, H = !!!(y.readOnlySideChat || y.turnTrace?.turnId?.startsWith("side_")) && j && j.actions.length === 0 && j.warnings.length === 0 ? Qo(j.content, {
        permissionMode: o.permissionMode,
        existingUris: n
      }) : [], X = y.turnTrace?.actionExecution?.pendingActions?.length ? y.turnTrace.actionExecution.pendingActions : j?.actions.length ? j.actions : H, te = fo(X);
      te && a.set(y.messageId, te);
    }
    const c = e.flatMap(({ turnTrace: y, ...D }) => {
      const j = D.senderType === "bot" ? "assistant" : D.senderType, Z = D.orcaChatId ?? y?.orcaChatId, H = Z ? { orcaChatId: Z } : {}, X = {
        ...Z ? { orcaChatId: Z } : {},
        ...y?.orcaChatEnvironment ? { orcaChatEnvironment: y.orcaChatEnvironment } : {}
      };
      if (!!(D.readOnlySideChat || y?.turnId?.startsWith("side_"))) {
        const W = qo(j, D.content)?.content?.trim();
        if (!W) return [];
        const le = y ? {
          turnId: y.turnId,
          state: y.state,
          toolCalls: y.toolCalls,
          ...X
        } : void 0;
        return [mt.parse({
          ...D,
          ...H,
          readOnlySideChat: !0,
          content: W,
          ...le ? { turnTrace: le } : {}
        })];
      }
      if (j === "assistant" && t?.proposeActions) {
        const ie = qo(j, D.content), W = y?.actionExecution?.pendingActions ?? ie?.actions ?? [], le = y?.actionExecution?.warnings ?? ie?.warnings ?? [], Ye = ie && W.length === 0 && le.length === 0 ? Qo(ie.content, {
          permissionMode: o.permissionMode,
          existingUris: n
        }) : [], pe = W.length > 0 ? W : Ye;
        if (ie && (pe.length || le.length)) {
          const wt = {
            batchKey: At(D.messageId, D.messageId),
            appliedCount: 0,
            skippedCount: le.length,
            proposalCount: pe.length,
            summaryZh: pe.length ? "待确认提案" : "未应用时间轴动作",
            status: pe.length ? "proposed" : "skipped",
            warnings: le,
            pendingActions: pe
          };
          return [mt.parse({
            ...D,
            ...H,
            roomMessageId: ie.roomMessageId ?? D.roomMessageId,
            content: ie.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: y?.turnId ?? D.messageId,
              state: y?.state ?? "done",
              toolCalls: y?.toolCalls ?? [],
              ...X,
              actionExecution: wt
            }
          })];
        }
      }
      const Ce = Ua(j, D.content);
      if (!Ce) return [];
      const ae = !!(y && (Z || y.state === "working"));
      return [mt.parse({
        ...D,
        ...H,
        ...Ce,
        ...ae ? { turnTrace: { ...y, ...X } } : {}
      })];
    });
    if (c.length === 0) return;
    const l = this.getAuthoritativeProject(), d = l.id, m = this.projectLoadEpoch, u = this.getCollaborationRoom(), g = (y) => {
      const D = this.getMessageActionPayload(d, y, a);
      return po(
        y.senderType,
        y.senderId,
        D ? JSON.stringify([y.content, D]) : y.content
      );
    }, C = ({ senderType: y, senderId: D, content: j }) => po(y, D, j), f = ({ senderType: y, senderId: D, roomMessageId: j }) => j && `${y}:${D}:${j.toLowerCase()}`, v = new Map(c.map((y) => [y.messageId, y])), M = new Map(u.messages.map((y) => [y.messageId, y])), _ = u.messages.filter((y) => y.turnTrace?.state !== "working"), P = new Set(_.map(f)), O = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map(), p = (y, D, j) => {
      const Z = y.get(D);
      Z ? Z.push(j) : y.set(D, [j]);
    };
    for (const y of _) {
      const D = g(y), j = C(y);
      if (p(O, D, y), p(E, j, y), !y.roomMessageId || y.readOnlySideChat) {
        const Z = !!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(d, y, a));
        Z || p(U, D, y), (y.readOnlySideChat || !Z) && p($, j, y);
      }
    }
    const V = (y, D) => {
      if (D.senderType !== "bot" || !D.content.trim() || D.senderId !== y.senderId) return !1;
      const j = xt(y), Z = xt(D), H = y.turnTrace?.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), X = Date.parse(D.createdAtIso) || 0, te = st(D), Ce = ns(D);
      if (Je(y)) {
        if (!Ce || te && (!j || Z !== j)) return !1;
        const ie = D.messageId.startsWith("vg_bot_") ? D.messageId.slice(7) : void 0, W = D.turnTrace?.turnId ?? i.get(D.messageId) ?? ie;
        return W && !W.startsWith("side_") && !W.startsWith("msg_orca_history_") ? W === y.turnTrace?.turnId : is(j, Z) && H <= X + Kt;
      }
      if (te) {
        if (!Ce && D.turnTrace?.state !== "working") return !1;
        const ie = !!(D.turnTrace?.turnId && D.turnTrace.turnId === y.turnTrace?.turnId);
        return (j && Z ? j === Z : !j && !Z || ie) && H <= X + Kt;
      }
      return Ce ? (!!(j && Z) && j === Z || C(D) === C(y)) && H <= X + Kt : !1;
    }, B = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Set(), de = [], ee = [];
    for (const y of c) {
      const D = M.get(y.messageId);
      if (D && D.turnTrace?.state !== "working") {
        re.add(y.messageId);
        continue;
      }
      const j = f(y);
      if (j && P.has(j)) {
        re.add(y.messageId);
        continue;
      }
      const Z = Date.parse(y.createdAtIso) || 0, H = g(y), X = C(y), te = this.getMessageActionPayload(d, y, a), Ce = j ? [
        ...U.get(H) ?? [],
        ...te ? [] : $.get(X) ?? []
      ] : [
        ...O.get(H) ?? [],
        ...y.readOnlySideChat ? E.get(X) ?? [] : []
      ];
      if (Ce.length > 0) {
        const W = u.messages.find((le) => {
          if (le.senderType !== "bot" || le.turnTrace?.state !== "working" || v.has(le.messageId) || ue.has(le.messageId) || !Je(le) && !st(le) || !V(le, y)) return !1;
          const Ye = le.turnTrace.startedAtMs ?? (Date.parse(le.createdAtIso) || 0);
          return Z < Ye ? !1 : Ce.every((pe) => {
            const je = pe.turnTrace?.completedAtMs ?? (Date.parse(pe.createdAtIso) || 0);
            return je < Ye && Z > je || this.isTerminalHistoryMessagePaired(d, pe.messageId);
          });
        });
        if (!W) {
          re.add(y.messageId);
          continue;
        }
        ue.add(W.messageId);
      }
      if (!ns(y) || st(y)) continue;
      const ae = xt(y), ie = _.find((W) => {
        if (W.senderType !== "bot" || W.senderId !== y.senderId || st(W) || W.turnTrace?.state !== "done" || !Je(W) || W.roomMessageId && y.roomMessageId && W.roomMessageId.toLowerCase() !== y.roomMessageId.toLowerCase() || this.getMessageActionPayload(d, W, a) !== te) return !1;
        const Ye = xt(W), pe = W.turnTrace.startedAtMs ?? (Date.parse(W.createdAtIso) || 0), je = W.turnTrace.completedAtMs ?? (Date.parse(W.createdAtIso) || pe);
        return C(W) !== X || !is(Ye, ae) || pe > Z + Kt || Z > je + xc ? !1 : !u.messages.some((Ee) => {
          if (Ee.senderType !== "bot" || Ee.turnTrace?.state !== "working" || v.has(Ee.messageId) || !Je(Ee) && !st(Ee)) return !1;
          const Qt = Ee.turnTrace.startedAtMs ?? (Date.parse(Ee.createdAtIso) || 0);
          return Qt > je && Z >= Qt && V(Ee, y);
        });
      });
      if (ie) {
        F.add(y.messageId), re.add(y.messageId), this.markTerminalHistoryPaired(d, y.messageId);
        const W = Ze(ie), le = Ze(y);
        ee.push({
          fromId: y.messageId,
          fromTurnId: y.turnTrace?.turnId,
          toId: ie.messageId,
          toTurnId: ie.turnTrace?.turnId,
          fromBatchKey: le,
          toBatchKey: W
        }), this.isConvergedBatchSettled(l, [W], ie) && de.push(le);
      }
    }
    const ke = /* @__PURE__ */ new Set();
    for (const y of u.messages) {
      if (y.senderType !== "bot" || y.turnTrace?.state !== "working" || v.has(y.messageId)) continue;
      const D = Je(y);
      if (!st(y) && !D) continue;
      const j = y.turnTrace.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), Z = c.filter((X) => {
        if (re.has(X.messageId)) return !1;
        if (D) {
          const te = X.turnTrace?.turnId ?? i.get(X.messageId);
          if (!!!(te && !te.startsWith("side_") && !te.startsWith("msg_orca_history_")) && ke.has(X.messageId))
            return !1;
        }
        return V(y, X);
      }), H = Z.find((X) => (Date.parse(X.createdAtIso) || 0) >= j) ?? Z[0];
      H && (B.add(y.messageId), L.add(H.messageId), this.markTerminalHistoryPaired(d, H.messageId), D && ke.add(H.messageId), ee.push({
        fromId: y.messageId,
        fromTurnId: y.turnTrace?.turnId,
        toId: H.messageId,
        toTurnId: H.turnTrace?.turnId,
        fromBatchKey: Ze(y),
        toBatchKey: Ze(H)
      }));
    }
    this.recordConvergedLinks(d, ee);
    const ye = B.size > 0 ? u.messages.filter((y) => !B.has(y.messageId)) : u.messages, N = new Map(ye.map((y) => [y.messageId, y])), k = new Set(ye.map(({ messageId: y }) => y)), Q = new Set(ye.map(f)), Pe = new Set(ye.map(g)), Te = new Set(ye.map(C)), Ie = new Set(
      ye.flatMap((y) => {
        if (y.roomMessageId && !y.readOnlySideChat) return [];
        if (!!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(d, y, a)) && !y.readOnlySideChat) return [];
        const j = [g(y)];
        return y.readOnlySideChat && j.push(C(y)), j;
      })
    ), xe = /* @__PURE__ */ new Map(), Ae = c.filter((y) => {
      if (F.has(y.messageId)) return !1;
      const D = N.get(y.messageId);
      if (D)
        return (D.turnTrace?.state !== y.turnTrace?.state || D.content !== y.content || D.orcaChatId !== y.orcaChatId) && xe.set(y.messageId, y), !1;
      const j = f(y), Z = g(y), H = C(y), X = !!this.getMessageActionPayload(d, y, a), te = L.has(y.messageId);
      return k.has(y.messageId) || j && Q.has(j) || !te && (j ? Ie.has(Z) || !X && Ie.has(H) : Pe.has(Z) || y.readOnlySideChat && Te.has(H)) ? !1 : (k.add(y.messageId), Q.add(j), Pe.add(Z), Te.add(H), (!j || y.readOnlySideChat) && (Ie.add(Z), y.readOnlySideChat && Ie.add(H)), !0);
    });
    for (const y of [...Ae, ...xe.values()])
      this.recordMessageActionPayload(
        d,
        y.messageId,
        this.getMessageActionPayload(d, y, a)
      );
    if (Ae.length || xe.size > 0 || B.size > 0 || de.length > 0) {
      const y = this.allocateNextRevision(), D = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((j) => {
        if (j.id !== d) return j;
        const Z = j.collaborationRoom ?? nt(
          gt(j.defaultResponderBotId),
          [],
          j.defaultResponderBotId
        ), H = B.size > 0 ? Z.messages.filter((ae) => !B.has(ae.messageId)) : Z.messages, te = [...xe.size > 0 ? H.map((ae) => xe.get(ae.messageId) ?? ae) : H, ...Ae].map((ae) => ({
          message: ae,
          timestamp: Date.parse(ae.createdAtIso) || 0
        }));
        te.sort((ae, ie) => ae.timestamp - ie.timestamp);
        const Ce = de.length > 0 ? [.../* @__PURE__ */ new Set([...Z.executedActionBatchKeys ?? [], ...de])] : Z.executedActionBatchKeys;
        return {
          ...j,
          revision: y,
          updatedAt: D,
          collaborationRoom: {
            ...Z,
            ...Ce ? { executedActionBatchKeys: Ce } : {},
            messages: te.map(({ message: ae }) => ae)
          }
        };
      }), de.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = y, this.syncChoreographerLiveState(), this.emit();
    }
    if (!t?.prepareMedia && !t?.importMedia) return;
    const Le = () => this.isCurrentProject(d, m) && (t.isCurrent?.() ?? !0);
    for (const { messageId: y, turnTrace: D, readOnlySideChat: j } of c) {
      if (!Le()) break;
      if (j || D?.turnId?.startsWith("side_") || !Ke(D?.actionExecution)) continue;
      const H = this.getCollaborationRoom().messages.find((W) => W.messageId === y);
      if (!H) continue;
      const X = H.turnTrace?.actionExecution;
      if (!Ke(X) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(d, X?.batchKey ?? "", Ze(H)),
        H
      )) continue;
      const te = !!X?.pendingActions?.some(({ type: W }) => W === "import_local_media"), Ce = y.startsWith("msg_orca_history_") || !!D?.turnId?.startsWith("msg_orca_history_"), ae = L.has(y) || !!this.pairedTerminalHistoryIds.get(d)?.has(y);
      if (Ce && !ae && !te)
        continue;
      const ie = (te ? !!t.importMedia : !0) && (t.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        H,
        X,
        X.pendingActions,
        ie ? t.importMedia : void 0,
        t.prepareMedia,
        !ie,
        Le
      );
    }
  }
  async receiveChatActionReply(e, t, o) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const n = this.getAuthoritativeProject();
    let i = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId);
    !i && Je(e) && !n.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (i = this.findMatchingTerminalHistoryForOptimistic(
      n.id,
      n.collaborationRoom?.messages ?? [],
      e,
      !0
    ), i && this.markTerminalHistoryPaired(n.id, i.messageId));
    const a = !!(i && i.messageId !== e.messageId), c = At(e.turnTrace.turnId, e.messageId), l = i ? Ze(i) : void 0;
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
    const { displayText: m, actions: u, warnings: g } = uo(e.content), C = u.length === 0 && g.length === 0 ? Qo(m, {
      permissionMode: n.permissionMode,
      existingUris: n.tracks.flatMap(($) => $.clips.map((p) => p.mediaRef.uri))
    }) : u, f = fo(C);
    if (!C.length && !g.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = a && l ? l : c, M = n.permissionMode === "plan_only", _ = M ? C : C.filter(($) => $.type === "propose_ai_generation"), P = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: g.length,
      proposalCount: _.length,
      summaryZh: _.length ? "待确认提案" : "未应用时间轴动作",
      status: _.length ? "proposed" : "skipped",
      warnings: g,
      pendingActions: _
    }, O = a && i ? i : e, E = O.turnTrace ?? e.turnTrace, U = {
      ...O,
      content: m || (a ? O.content : "已收到时间轴动作。"),
      turnTrace: {
        ...E,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : E.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: P
      }
    };
    return this.recordMessageActionPayload(n.id, U.messageId, f), a && this.recordMessageActionPayload(n.id, e.messageId, f), !M || o ? this.applyChatActions(U, P, C, t, o, M) : (this.commitChatActions(n, U, P), !0);
  }
  async adoptChatActions(e, t, o) {
    const n = this.history.current, i = n.collaborationRoom?.messages.find((c) => c.messageId === e), a = i?.turnTrace?.actionExecution;
    i && a?.pendingActions && Ke(a) && !this.isConvergedBatchSettled(n, this.collectConvergedBatchKeys(n.id, a.batchKey), i) && await this.applyChatActions(i, a, a.pendingActions, t, o);
  }
  async applySinglePendingMedia(e, t, o, n, i, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((ee) => ee.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((ee) => ee.requestId === t);
    if (!d || !m || !u) return { succeeded: !1 };
    const { filePath: g, targetTrack: C, startFrame: f, startSec: v, title: M, replaceTrack: _, parentDir: P } = u, O = {
      type: "import_local_media",
      filePath: g,
      targetTrack: C,
      startFrame: f,
      startSec: v,
      title: M,
      ..._ !== void 0 ? { replaceTrack: _ } : {}
    }, E = async (ee, ke) => {
      const ye = this.getAuthoritativeProject(), N = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? ye.collaborationRoom?.messages.find((y) => y.messageId === e) ?? d, k = N.turnTrace?.actionExecution ?? m, Q = ke ? await kn([O], i, k.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const Pe = this.getAuthoritativeProject(), Te = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Pe.collaborationRoom?.messages.find((y) => y.messageId === e) ?? N, Ie = Te.turnTrace?.actionExecution ?? k;
      if (!Ie.pendingMediaAuthorizations?.some((y) => y.requestId === t))
        return { succeeded: !1 };
      const xe = Q ? (Ie.pendingMediaAuthorizations ?? []).filter((y) => y.requestId !== t).concat(Q.pending) : Ie.pendingMediaAuthorizations, Ae = [...Ie.pendingActions ?? [], ...Q?.ready ?? []], Le = Ae.length + (xe?.length ?? 0);
      return this.commitChatActions(Pe, Te, {
        ...Ie,
        pendingMediaAuthorizations: xe,
        pendingActions: Ae,
        proposalCount: Le,
        status: Ie.appliedCount > 0 ? "applied" : Le ? "proposed" : "skipped",
        skippedCount: Ie.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...Ie.warnings ?? [], ee, ...Q?.warnings ?? []])]
      }), { succeeded: !1 };
    }, U = mc(l, u);
    if (U) return await E(U);
    const $ = await a({ requestId: t }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!$.ok) return await E($.error, $.refresh);
    const p = this.getAuthoritativeProject(), V = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? p.collaborationRoom?.messages.find((ee) => ee.messageId === e) ?? d, B = V.turnTrace?.actionExecution ?? m;
    if (!B.pendingMediaAuthorizations?.some((ee) => ee.requestId === t))
      return { succeeded: !1 };
    const L = ts(p, [{ action: O, media: $.media }], t), F = Xe(L.project);
    if (!L.appliedCount || !F.valid)
      return await E(L.warnings[0] ?? F.issues[0]?.message ?? "无法插入目标轨道。");
    const re = (B.pendingMediaAuthorizations ?? []).filter((ee) => ee.requestId !== t), ue = (B.pendingActions?.length ?? 0) + re.length;
    let de;
    return this.commitChatActions(L.project, V, {
      ...B,
      pendingMediaAuthorizations: re,
      proposalCount: ue,
      appliedCount: B.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const ee = n({ requestId: t, authorizeDirectory: o });
      return ee.ok ? !0 : (de = ee, !1);
    }), de ? await E(de.error, de.refresh) : { succeeded: !0, parentDir: P };
  }
  async confirmChatMedia(e, t, o, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((f) => f.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((f) => f.requestId === t);
    if (!n || !a || !d || !m || !u) return;
    const g = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(g)) return;
    const C = () => this.isCurrentChatSession(c.id, l);
    try {
      const f = await this.applySinglePendingMedia(e, t, o, n, i, a, C);
      if (!f.succeeded || !o || !f.parentDir || !C()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], _ = (E) => {
        const U = E.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return U.length > 1 ? U.replace(/\/+$/, "") : U;
      }, P = _(f.parentDir), O = M.filter((E) => E.requestId !== t && _(E.parentDir) === P).map((E) => E.requestId);
      for (const E of O) {
        if (!C()) break;
        const U = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(U, E, !1, n, i, a, C);
      }
    } finally {
      this.releaseBatchLocks(g);
    }
  }
  async confirmAllChatMedia(e, t, o, n, i, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((v) => v.messageId === e), m = d?.turnTrace?.actionExecution;
    if (!d || !m) return;
    const u = (m.pendingMediaAuthorizations?.length ?? 0) > 0, g = Ke(m);
    if (!u && !g || u && (!o || !i)) return;
    const C = this.collectMessageBatchLockKeys(c.id, d, m.batchKey);
    if (!this.tryAcquireBatchLocks(C)) return;
    const f = () => this.isCurrentChatSession(c.id, l);
    try {
      const v = (m.pendingMediaAuthorizations ?? []).map((P) => P.requestId);
      for (const P of v) {
        if (!f()) break;
        const O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(O, P, t, o, n, i, f);
      }
      if (!f()) return;
      const M = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), _ = M?.turnTrace?.actionExecution;
      M && _ && _.pendingActions && Ke(_) && await this.applyChatActionsUnlocked(M, _, _.pendingActions, a, n, !1, f);
    } finally {
      this.releaseBatchLocks(C);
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
      At(t.turnTrace?.turnId ?? t.messageId, t.messageId),
      n ? Ze(n) : void 0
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
      At(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      n ? Ze(n) : void 0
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
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: u, warnings: g } = await kn(o, i, t.batchKey);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, t).settled) return !0;
    const { edits: f, warnings: v } = a ? { edits: [], warnings: [] } : await pc(m, n);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const M = this.resolvePostAwaitChatActionTarget(e, t);
    if (M.settled) return !0;
    const { current: _, canonical: P } = M;
    if (!P && this.convergedMessageTargets.get(_.id)?.has(e.messageId))
      return !0;
    const O = !!(P && P.messageId !== e.messageId), E = P?.turnTrace?.actionExecution ?? t, U = P ? O ? {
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
        actionExecution: E
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: E
      } : void 0
    } : {
      ...P,
      ...e,
      turnTrace: e.turnTrace ? {
        ...P.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: P.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : P.turnTrace
    } : e, $ = ts(_, f, E.batchKey), p = a ? m : m.filter((F) => F.type === "propose_ai_generation"), V = [...E.pendingMediaAuthorizations ?? [], ...u], B = p.length + V.length, L = E.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, U, {
      ...E,
      appliedCount: L,
      proposalCount: B,
      pendingActions: p,
      pendingMediaAuthorizations: V,
      skippedCount: E.skippedCount + g.length + v.length + $.skippedCount,
      warnings: [...E.warnings ?? [], ...g, ...v, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : L ? E.summaryZh : B ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : B ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, t, o, n) {
    const i = this.getAuthoritativeProject();
    if (o.status === "applied") {
      const v = Xe(e);
      v.valid || (o = {
        ...o,
        appliedCount: 0,
        skippedCount: o.skippedCount + o.appliedCount,
        status: o.proposalCount ? "proposed" : "skipped",
        summaryZh: o.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...o.warnings ?? [], ...v.issues.map(({ code: M, message: _ }) => `${M}: ${_}`)]
      }, e = i);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), m = !Ke(o) && !o.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      o.batchKey,
      At(t.turnTrace?.turnId ?? t.messageId, t.messageId)
    ) : [o.batchKey], u = (v, M) => {
      if (v.id !== e.id) return v;
      const _ = v.collaborationRoom ?? { ...a, messages: [] }, P = { ...t, turnTrace: { ...t.turnTrace, actionExecution: M } };
      return {
        ...v,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ..._,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([..._.executedActionBatchKeys ?? [], ...m])],
          messages: _.messages.some((O) => O.messageId === t.messageId) ? _.messages.map((O) => O.messageId === t.messageId ? P : O) : [..._.messages, P]
        }
      };
    }, g = o.status === "applied" ? { ...o, status: "undone", summaryZh: "已撤销时间轴编辑" } : o, C = u(i, g), f = Rt.parse(u(e, o));
    if (!(n && !n())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((v) => u(v, g)), o.status === "applied" && this.history.execute({ id: `chat:${o.batchKey}`, label: o.summaryZh, apply: () => f }, C), this.publishedRevision = c, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, o.status === "applied") {
        const v = Xo(i, f);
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
    const c = mt.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), m = (u) => {
      const g = u.collaborationRoom;
      return u.id !== n.id || !g?.messages.some((C) => C.messageId === e) ? u : {
        ...u,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...g, messages: g.messages.map((C) => C.messageId === e ? c : C) }
      };
    };
    o?.recordHistory === !1 ? this.history.patchSnapshots(m) : this.history.execute({ label: `更新协作轮次状态 (${t})`, apply: m }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, t = []) {
    const o = t.length > 0 ? t : gt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), n = ls(e.content), i = yo(n), a = i ? nt() : this.getCollaborationRoom(o), c = !i && a.roomMode === "local_builtin_studio", l = Ga(a, o, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${rs(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, g = mt.parse({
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
      const B = c ? Ha : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: B,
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
        summaryZh: B
      };
    }
    const C = l.routedToBotIds[0], v = o.find((B) => B.botId === C)?.displayName ?? "分镜导演", M = Date.now();
    let _, P = "", O = "ovs.timeline.inspect", E = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const B = this.runDemoCostApprovalScenario();
      O = "ovs_plan_execution", E = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}`, P = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const B = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? B || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? B || "副歌重拍再卡紧一点" : B || "优化当前片段节奏与画面表现", F = this.dispatchNaturalLanguageInstruction(L);
      _ = F.patch?.patchId, O = F.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", E = F.summaryZh, P = F.summaryZh;
    }
    const U = Math.max(4, Date.now() - M), $ = `msg_b_${rs(`${u}:${C}:${d}`).slice(0, 10)}`, p = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, V = mt.parse({
      messageId: $,
      senderType: "bot",
      senderId: C,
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
            toolName: O,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: p,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: U,
            status: "succeeded",
            outputSummary: E
          }
        ]
      },
      createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
    });
    return this.appendCollaborationMessages([g, V], o), {
      ok: !0,
      statusCode: 200,
      userMessage: g,
      replyMessage: V,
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
    return or(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return sr(e, this.getAuthoritativeProject());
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
function Rn(h, e) {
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
async function xn(h, e, t) {
  const o = e?.turnTrace?.actionExecution;
  e && o && Ke(o) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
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
      statusMessage: Co(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Co(l)
    };
  }
}
const vo = 10 * 6e4, Ec = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, as = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Ka,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function _n({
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
  initialProvisioningMode: C = "safe_bridge_guided",
  initialExistingGroups: f,
  initialPluginProposalsPopoverOpen: v = !1,
  initialOrcaHostProbe: M = null,
  initialDiscoveredBots: _ = null,
  initialRoomMessages: P,
  initialVirtualGroupRelayStatus: O = null,
  initialTheme: E = "dark",
  botClockNowMs: U
} = {}) {
  const $ = T.useMemo(
    () => Za(t),
    [t]
  ), p = T.useMemo(
    () => h ?? new Ac(),
    [h]
  ), V = T.useRef(null), [B, L] = T.useState(
    () => p.getSnapshot()
  ), [F, re] = T.useState(o), [ue, de] = T.useState(E), [ee, ke] = T.useState(
    a
  ), [ye, N] = T.useState(0), k = qr(V, {
    leftHubActive: $.embedBotChat,
    rightDrawerOpen: ee
  }), [Q, Pe] = T.useState(
    c
  ), [Te, Ie] = T.useState(
    l
  ), [xe, Ae] = T.useState(!1), [Le, y] = T.useState(
    v
  ), [D, j] = T.useState(
    m
  ), [Z, H] = T.useState(null), [X, te] = T.useState("info"), [Ce, ae] = T.useState(null), [ie, W] = T.useState(
    u
  ), [le, Ye] = T.useState(g), [pe, je] = T.useState(C), [wt, Ee] = T.useState(() => f ?? []), [Qt, vs] = T.useState(!1), [Wn, ft] = T.useState(!1), [So, qn] = T.useState(null), Nt = T.useRef(0), ze = T.useRef(/* @__PURE__ */ new Set()), [ys, Jt] = T.useState(
    () => /* @__PURE__ */ new Set()
  ), ko = e?.onProviderNeedsMeCard;
  T.useEffect(() => {
    if (!ko) return;
    const s = ko((r) => {
      p.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [ko, p]);
  const Qn = T.useCallback(
    (s) => {
      p.upsertPendingNeedsMeCard(s);
    },
    [p]
  ), Jn = T.useCallback(
    (s) => {
      p.removePendingNeedsMeCard(s);
    },
    [p]
  ), Xt = (s) => {
    Nt.current++, qn(s);
  }, [Xn, Fe] = T.useState(null), [Yn, Ve] = T.useState("info"), [ei, Po] = T.useState(!1), [ti, To] = T.useState(!1), [oi, Ue] = T.useState(null), [bs, Mo] = T.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Is, Cs] = T.useState(), vt = T.useRef(), [si, ni] = T.useState(
    null
  );
  T.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && ni(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [ii, ai] = T.useState(null), [Ro, Ss] = T.useState({}), [ri, ci] = T.useState([]), [we, li] = T.useState("local"), [xo, _o] = T.useState([]), [di, ks] = T.useState(!1), [Ao, Yt] = T.useState([]), [ui, Ps] = T.useState(!1), [We, Bo] = T.useState(null), [it, yt] = T.useState(null), [Ot, bt] = T.useState(null), [pi, It] = T.useState(!1), [hi, eo] = T.useState([]), [mi, to] = T.useState({}), [gi, Ts] = T.useState(!1), [oo, fi] = T.useState(!1), [vi, Eo] = T.useState(!1), [yi, Ms] = T.useState("soul"), [bi, Rs] = T.useState(null), [wo, so] = T.useState(O), Ge = T.useRef(0), xs = T.useRef(null), Ne = T.useRef(/* @__PURE__ */ new Map()), no = T.useRef(() => {
  });
  T.useEffect(() => {
    const s = xs.current;
    s !== null && (s.projectId !== B.project.id || s.epoch !== B.projectChatEpoch || s.store !== p) && (Ge.current += 1, so(null)), xs.current = {
      projectId: B.project.id,
      epoch: B.projectChatEpoch,
      store: p
    };
    const r = Ne.current;
    return () => {
      r.clear(), Ne.current = /* @__PURE__ */ new Map();
    };
  }, [B.project.id, B.projectChatEpoch, p]);
  const [Ii, Ci] = T.useState([]), [he, io] = T.useState(
    () => _ && _.length > 0 ? _ : gt(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [Si, _s] = T.useState(
    void 0
  ), [No, Oo] = T.useState(
    n
  ), [Dt, ao] = T.useState(
    i
  ), [ki, Pi] = T.useState(null), [Ti, As] = T.useState("otio"), [Ct, Mi] = T.useState(!1), [He, Oe] = T.useState(
    d
  ), [Ri, xi] = T.useState(50), [at, qe] = T.useState(null), [$t, rt] = T.useState(null), [Do, ro] = T.useState(!1), [$o, Bs] = T.useState(!1), [Es, ws] = T.useState(!1), [_i, Lo] = T.useState({}), [Ns, Os] = T.useState(), St = T.useRef(!1);
  T.useEffect(() => {
    if (Dt) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && Bs(r);
    }).catch(() => {
      s && Bs(!1);
    }), () => {
      s = !1;
    };
  }, [e, Dt]);
  const [Ai, Ds] = T.useState(!1), [Bi, J] = T.useState(null), [Ei, ce] = T.useState(null), [De, ct] = T.useState(
    M
  ), [$s, et] = T.useState(!1), [fe, lt] = T.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [wi, Ni] = T.useState(null), [Oi, kt] = T.useState(null), [Di, co] = T.useState(!1), [$i, dt] = T.useState(
    null
  );
  T.useEffect(() => (L(p.getSnapshot()), p.subscribe(() => {
    const s = p.getSnapshot();
    L(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && lt((b) => b === r ? b : r);
  })), [p]), T.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((I) => {
      p.mergeExternalProjectDocument(I);
    }), b = e.subscribeProjectFileChanges?.((I) => {
      I.filePath && lt(I.filePath), I.project ? (I.liveSession ? p.applyLiveProjectDocument(I.project) : p.mergeExternalProjectDocument(I.project), kt(`已同步外部更新：${I.filePath.split(/[/\\]/).pop()}`)) : I.error && p.setOrcaConnection({
        liveSyncPhase: I.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: I.error
      }, !1);
    }), S = e.onThemeChange((I) => {
      de(I);
    });
    return e.discoverStudioBots && !_ ? (et(!0), e.discoverStudioBots({ activeProjectPath: fe }).then((I) => {
      if (!s) return;
      vt.current = I.groupBindingSignature;
      const R = Array.isArray(I?.discoveredBots) ? I.discoveredBots : [];
      ct(I), io(R), _s(I?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!I?.runtimeReachable,
        connectedBotNames: R.filter(dn).map((x) => x.botId)
      }, !1), p.syncDiscoveredStudioBots(R);
    }).catch(() => {
      s && ct(as);
    }).finally(() => {
      s && et(!1);
    })) : e.probeOrcaHost && !M && (et(!0), e.probeOrcaHost().then((I) => {
      s && (ct(I), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: I.runtimeReachable
      }, !1));
    }).catch(() => {
      s && ct(as);
    }).finally(() => {
      s && et(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((I) => {
      s && (Ni(I), I.boundProjectPath && lt(I.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), b?.(), S();
    };
  }, [e, p, M]), T.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && De?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && ci(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && De?.runtimeReachable ? (ks(!0), e.listInstalledAgentEngines({ environmentId: we }).then((r) => {
      !s || !Array.isArray(r) || (_o(r), r.length > 0 && Bo(
        (b) => b && r.some((S) => S.agentId === b) ? b : r.find((S) => S.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && _o([]);
    }).finally(() => {
      s && ks(!1);
    })) : De?.runtimeReachable || (_o([]), Yt([])), () => {
      s = !1;
    };
  }, [e, De?.runtimeReachable, we]), T.useEffect(() => {
    if (!e?.listAgentEngineModels || !De?.runtimeReachable || !We) {
      Yt([]);
      return;
    }
    let s = !0;
    return Ps(!0), e.listAgentEngineModels({
      environmentId: we,
      agentId: We
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      Yt(r);
      const b = r.find((S) => S.modelId === it) ?? r.find((S) => S.isDefault) ?? r[0];
      b ? (yt(b.modelId), bt(
        (S) => S && b.efforts.includes(S) ? S : b.defaultEffort ?? b.efforts[0] ?? null
      )) : (yt(null), bt(null));
    }).catch(() => {
      s && Yt([]);
    }).finally(() => {
      s && Ps(!1);
    }), () => {
      s = !1;
    };
  }, [e, De?.runtimeReachable, we, We]), T.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const b = r.target;
      b && (b.tagName === "INPUT" || b.tagName === "TEXTAREA" || b.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? p.redo() : p.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), p.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [p]), T.useEffect(() => {
    if (typeof window > "u" || k.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', b = (x) => {
      if (!x || typeof HTMLElement > "u" || !(x instanceof HTMLElement)) return !1;
      const G = x.tagName;
      return G === "INPUT" || G === "TEXTAREA" || G === "SELECT" || x.isContentEditable ? !0 : !!x.closest?.('[contenteditable="true"]');
    }, S = (x) => {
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
      const x = V.current ? [V.current, document] : [document];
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
      x.key === "Escape" && (x.defaultPrevented || No || Dt || D || ie || Q || Te || xe || Le || b(x.target) || S(x.target) || typeof document < "u" && (b(document.activeElement) || S(document.activeElement)) || I() || (x.preventDefault(), k.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", R, !1), () => window.removeEventListener("keydown", R, !1);
  }, [
    k.expandedZone,
    k.restoreExpandedZone,
    No,
    Dt,
    D,
    ie,
    Q,
    Te,
    xe,
    Le
  ]), T.useEffect(() => {
    if (!Do) return;
    const s = B.project.settings.fps, r = Qr(B.project, 15), b = setInterval(() => {
      const S = p.getSnapshot().project.playhead.value, I = S + 2 >= r ? 0 : S + 2;
      p.scrubPlayhead(ne(I, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(b);
  }, [Do, B.project.settings.fps, p]);
  const { project: w } = B, tt = Vt(w), jo = tt?.id === Ns?.clipId ? tt?.takes.find((s) => s.id === Ns?.takeId) : void 0, Li = tt && jo ? { ...tt, mediaRef: jo.mediaRef } : tt, Ls = w.nodeGraphs.find((s) => s.id === tt?.nodeGraphId) ?? w.nodeGraphs[0] ?? null, Lt = w.pendingBotPatches ?? [], js = async (s) => {
    if (!(Es || !e?.importMediaFiles)) {
      ws(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== w.id) return;
        if (p.importMediaFiles(r)) {
          Lo((S) => ({ ...S, ...Object.fromEntries(r.map((I) => [I.filePath, I.playbackUrl])) }));
          const b = Vt(p.getSnapshot().project);
          b && p.scrubPlayhead(b.timelineStart), J(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        ce(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        ws(!1);
      }
    }
  }, Fs = (s, r) => {
    const b = s.takeCandidates ?? [];
    p.addFalTakeCandidates(b, r), Lo((S) => ({
      ...S,
      ...Object.fromEntries(b.flatMap((I) => {
        const R = s.playbackUrls?.[I.id];
        return R ? [[I.mediaRef.uri, R]] : [];
      }))
    }));
  }, ji = async (s) => {
    if (!$o || !e?.falRunQueue || St.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    St.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), Fs(r, s.durationSec ?? 5)), r;
    } finally {
      St.current = !1;
    }
  }, Fi = async () => {
    if (St.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((x) => x.enabledByUser && !x.cacheHit && x.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !$o || !r) {
      const x = await p.executeActivePlanDemo();
      x && J(`离线演示 · ${x.messageZh}`);
      return;
    }
    const b = w.modelPoolConfig ?? cs, S = Xa(b.customFalEndpoints).filter((x) => x.modality === "video" && b.enabledModelIds.includes(x.modelId));
    St.current = !0;
    const I = [];
    let R = "";
    try {
      J("正在生成真实候选镜头…");
      const x = await p.executeActivePlanWithFal(async (G, A) => {
        const K = S.find((q) => q.modelId === G.providerId) ?? S.find((q) => q.category === "text-to-video");
        if (!K)
          return R = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: R } };
        const se = Math.min(45, Math.max(2, A?.clipDurationSec ?? 5)), z = A?.params, oe = await e.falRunQueue({
          projectId: w.id,
          clipId: G.targetClipIds[0] ?? "new-shot",
          prompt: A?.prompt || G.labelZh,
          endpointIds: [K.modelId],
          durationSec: se,
          resolution: "480p",
          confirmedMaxCostUsd: G.estimatedCostUsd,
          startImageUrl: typeof z?.startImageUrl == "string" ? z.startImageUrl : void 0,
          videoUrl: typeof z?.videoUrl == "string" ? z.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return oe.ok ? I.push({ result: oe, durationSec: se }) : R = oe.messageZh, {
          ledger: oe.ledgerEntry,
          result: {
            ok: oe.ok,
            actualCostUsd: oe.settledCostUsd,
            outputUri: oe.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: oe.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== w.id) return;
      for (const G of I) Fs(G.result, G.durationSec);
      J(R || x?.messageZh || "生成任务未完成。");
    } catch (x) {
      ce(x instanceof Error ? x.message : "无法执行生成计划。");
    } finally {
      St.current = !1;
    }
  }, ut = w.pendingNeedsMeCards ?? [], Us = w.conflictSessions ?? [], Gs = w.conflictAuditLog ?? [], jt = T.useMemo(
    () => Jr(
      w.botPresence,
      B.ephemeralBotPresence
    ),
    [w.botPresence, B.ephemeralBotPresence]
  ), Ui = w.botActions ?? [];
  T.useEffect(() => (p.setCursorsPaused(Ct), () => {
    p.setCursorsPaused(!0);
  }), [p, Ct]);
  const [Gi, Hs] = T.useState(
    () => U ?? Date.now()
  ), Fo = U ?? Gi;
  T.useEffect(() => {
    if (U !== void 0 || Ct || jt.length === 0) return;
    Hs(Date.now());
    const s = setInterval(() => {
      Hs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [U, Ct, jt]);
  const Hi = jt.filter(
    (s) => Xr(s, Fo)
  ).length, Uo = $t?.patch ?? (at ? Lt.find((s) => s.patchId === at) : Lt.find((s) => !!s.gradeParams)) ?? null;
  T.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ut)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ut]);
  const Go = T.useMemo(() => {
    const s = w.collaborationRoom ?? nt(
      he,
      P ?? [],
      w.defaultResponderBotId
    );
    return s.messages.length === 0 && P && P.length > 0 ? { ...s, messages: [...P] } : s;
  }, [
    w.collaborationRoom,
    w.defaultResponderBotId,
    he,
    P
  ]), Me = Go.defaultResponderBotId ?? w.defaultResponderBotId ?? he.find((s) => s.isDefaultLead)?.botId ?? he[0]?.botId ?? null, Zi = he.find((s) => s.botId === Me) ?? null, be = T.useMemo(
    () => he.filter(dn),
    [he]
  ), Qe = Me ?? be[0]?.botId ?? null, Pt = Qe ? mi[Qe] ?? null : null;
  T.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = w.id;
    return Cs(void 0), Rn(async (b) => {
      const S = p.getSnapshot().projectLoadEpoch, I = vt.current, R = Nt.current, x = await s({ projectId: r }), G = () => b() && p.isCurrentProject(r, S) && R === Nt.current;
      if (G() && !x.stale && !x.error && I === vt.current) {
        vt.current = x.bindingSignature, Cs(x.groupTitle);
        const A = Ne.current, K = /* @__PURE__ */ new Map();
        for (const [z, oe] of A)
          p.getCollaborationRoom().messages.some((q) => q.messageId === z && q.turnTrace?.state === "working") && K.set(z, oe);
        if (await p.mergeOrcaGroupHistory(x.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => G() && x.bindingSignature === vt.current
        }), !G()) return;
        const se = p.getCollaborationRoom().messages;
        for (const [z, oe] of K)
          if (!se.some((q) => q.messageId === z && q.turnTrace?.state === "working")) {
            const q = p.findConvergedCollaborationMessage(z, oe.target.turnTag) ?? se.find((ve) => ve.messageId === z);
            if (await xn(p, q, e), !G()) return;
            A.delete(z);
          }
      }
    }, 3e3);
  }, [e, p, w.id, B.projectChatEpoch, So]);
  const Zs = be.length > 0;
  T.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Zs))
      return Rn(async (r) => {
        const b = p.getSnapshot().projectLoadEpoch, S = Nt.current, I = await s({ projectId: w.id });
        r() && !I.stale && S === Nt.current && p.isCurrentProject(w.id, b) && p.setTeamLiveStatus(I.members);
      }, 2e3);
  }, [e, p, w.id, B.projectChatEpoch, Zs, So]), T.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = Ne.current;
    let b = !1, S = !1, I, R = 1 / 0;
    const x = () => !b && p.isCurrentChatSession(w.id, B.projectChatEpoch), G = async (se, z, oe = !1, q) => {
      if (!x() || q !== void 0 && Ge.current !== q)
        return;
      const { turnTag: ve, botName: me } = se.target, Y = z.status === "working";
      if (z.interimText?.trim() && (se.interimText = z.interimText), z.status === "failed") {
        if (!oe && !Ec.test(z.error ?? "") && ++se.failures < 3) return;
        se.blocked = !0;
      } else
        se.failures = 0, Y && (se.expiresAt = Math.min(se.maxWallClockAt, Date.now() + vo));
      const Be = z.activitySteps?.length ? z.activitySteps : void 0, Se = Be?.map((Re) => Re.kind === "tool" && Re.state === "running").lastIndexOf(!0) ?? -1, Ht = z.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Se >= 0 ? `正在运行：${Be?.[Se]?.label}（第 ${Se + 1} 步）` : `正在思考下一步…${Be?.length ? `（已记录 ${Be.length} 步）` : ""}`, ot = `msg_orca_${ve}`, lo = {
        recordHistory: !1,
        content: Y ? se.interimText : z.status === "done" ? z.replyText || `「${me}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [se.interimText, `无法获取「${me}」的回复：${z.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Be ? { activitySteps: Be } : {},
          thinkingSummary: Y ? Ht : void 0,
          agentStatusDetail: z.agentStatusDetail ?? (Y ? "thinking" : z.status),
          completedAtMs: Y ? void 0 : Date.now()
        },
        toolCalls: z.toolCalls.length ? z.toolCalls.map(({ name: Re, state: pt }, ht) => ({
          callId: `${ve}_${ht}`,
          toolName: Re,
          argsPreview: "",
          outputSummary: pt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(pt) ? "failed" : /done|success|complete|finish/i.test(pt) ? "succeeded" : Y ? "running" : "interrupted"
        })) : void 0
      };
      if (z.status === "done") {
        const Re = p.getCollaborationRoom().messages.find((sa) => sa.messageId === ot), pt = Re ? void 0 : p.findConvergedCollaborationMessage(ot, ve), ht = Re ?? pt, oa = pt && !z.replyText?.trim() ? pt.content : lo.content ?? ht?.content, an = ht?.turnTrace ?? { turnId: ve, state: "done", toolCalls: [] };
        (!ht || !!Re && !Re?.turnTrace || await p.receiveChatActionReply({
          ...ht,
          messageId: ot,
          content: oa ?? ht.content,
          turnTrace: {
            ...an,
            ...lo.trace,
            turnId: ve,
            state: "done",
            toolCalls: lo.toolCalls ?? an.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && x() && (q === void 0 || Ge.current === q) && r.delete(ot);
      } else if (p.getCollaborationRoom().messages.some((Re) => Re.messageId === ot))
        p.updateCollaborationMessageTurnState(ot, Y ? "working" : "blocked", lo);
      else {
        const Re = p.findConvergedCollaborationMessage(ot, ve);
        Re && Re.turnTrace?.state !== "working" && r.delete(ot);
      }
    }, A = (se) => {
      if (!x() || S || ![...r.values()].some((oe) => !oe.blocked)) return;
      const z = Date.now() + se;
      z >= R || (clearTimeout(I), R = z, I = setTimeout(() => {
        R = 1 / 0, K();
      }, se));
    }, K = async () => {
      if (!(S || !x())) {
        S = !0;
        try {
          const se = [...r.values()].filter((oe) => oe.blocked ? !1 : Date.now() < oe.expiresAt ? !0 : (G(oe, { ...oe.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), z = (oe) => r.has(`msg_orca_${oe.turnTag}`);
          for (let oe = 0; oe < se.length && x(); oe += 5) {
            const q = se.slice(oe, oe + 5).filter(({ target: Y }) => z(Y));
            if (!q.length) continue;
            const ve = Ge.current, me = await s.call(e, { targets: q.map(({ target: Y }) => Y) }).catch((Y) => ({
              ok: !1,
              error: Y instanceof Error ? Y.message : String(Y)
            }));
            if (!x() || Ge.current !== ve) return;
            for (const Y of q) {
              if (!z(Y.target) || Ge.current !== ve) continue;
              const Be = me.ok ? me.replies.find((Se) => Se.requestId === Y.target.requestId && Se.botId === Y.target.botId) : void 0;
              await G(
                Y,
                Be ?? {
                  ...Y.target,
                  status: "failed",
                  toolCalls: [],
                  error: me.ok ? "Orca 未返回对应回执。" : me.error
                },
                !me.ok && "stale" in me && me.stale,
                ve
              );
            }
            if (me.ok && x() && Ge.current === ve && (me.relayStatus && so(me.relayStatus), me.relayedTargets?.length)) {
              const Y = Date.now(), Be = [];
              for (const Se of me.relayedTargets) {
                const Ht = `msg_orca_${Se.turnTag}`;
                r.has(Ht) || (r.set(Ht, {
                  target: Se,
                  expiresAt: Y + vo,
                  maxWallClockAt: Y + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Be.push({
                  messageId: Ht,
                  senderType: "bot",
                  senderId: Se.botId,
                  senderName: Se.botName,
                  content: `已接力发送给「${Se.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [Se.botId],
                  sourceCarrier: t,
                  turnTrace: {
                    turnId: Se.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: Se.chatId,
                    startedAtMs: Y,
                    ...Se.environment ? { orcaChatEnvironment: Se.environment } : {}
                  },
                  createdAtIso: new Date(Y).toISOString()
                }));
              }
              Be.length > 0 && (p.appendCollaborationMessages(Be, he, !1), A(500));
            }
          }
        } finally {
          S = !1, A(1e3);
        }
      }
    };
    return no.current = A, A(500), () => {
      b = !0, clearTimeout(I), no.current = () => {
      };
    };
  }, [e, w.id, B.projectChatEpoch, p]);
  const Ki = T.useMemo(
    () => za({
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!De?.runtimeReachable,
      linkedBotCount: be.length
    }),
    [be.length, De?.runtimeReachable]
  );
  T.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: fe,
      activeProjectRevision: w.revision,
      carrier: t === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Me,
      linkedStudioBots: be.map((s) => s.botId),
      permissionMode: w.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: ut.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    fe,
    w.revision,
    t,
    Me,
    be,
    w.permissionMode,
    ut
  ]);
  const Tt = () => {
    if (e?.discoverStudioBots) {
      et(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: fe
      }).then((s) => {
        vt.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        ct(s), io(r), _s(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), H(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        et(!1);
      });
      return;
    }
    Ko();
  }, zi = (s, r, b) => {
    const I = he.find((R) => R.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: I,
        projectPath: fe,
        action: r,
        attachVideoStudioMcp: b
      }).then((R) => {
        ae(null), te(R.ok ? "success" : "error"), H(R.messageZh), R.ok && Tt();
      });
      return;
    }
    io(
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
    ), ae(null), te("success"), H(
      r === "bind" ? `已将「${I}」加入当前工程协作绑定。` : `已将「${I}」移出当前工程协作绑定。`
    );
  }, Ks = () => {
    const s = he.filter(
      (R) => R.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((R) => R.linkState !== "unrelated_hidden"), b = s.filter((R) => R.linkState === "unrelated_hidden"), S = (R) => ({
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
      sourceMode: pe,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(S)
    }), b.length > 0 && I.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: pe,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(S)
    }), I;
  }, zs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      vs(!0), Ue(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(pe),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        je(s), Ee(
          r.length > 0 ? r : Ks()
        );
      }).catch((s) => {
        Ue(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        vs(!1);
      });
      return;
    }
    f || Ee(Ks());
  }, Ho = (s) => {
    Ye(s), Ue(null), Fe(null), W(!0), zs();
  }, Vi = (s) => {
    if (Ue(null), e?.importOrcaGroupToProject) {
      ft(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: fe
      }).then((A) => {
        Xt(A), Mo(A.groupName), Ve("success"), Fe(
          A.messageZh ?? `已成功接入并绑定团队「${A.groupName}」。`
        ), A.defaultResponderBotId && p.setDefaultResponderBotId(A.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: A.linkedBotIds
        }), Tt();
      }).catch((A) => {
        Ue(
          A instanceof Error ? A.message : "接入团队失败"
        );
      }).finally(() => {
        ft(!1);
      });
      return;
    }
    const r = wt.find((A) => A.groupId === s.groupId), b = [
      ...r?.members ?? [],
      ...he.filter((A) => A.origin === "orca_real_bot").map((A) => ({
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
    ], S = new Map(b.map((A) => [A.botId, A])), I = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((A) => S.get(A)).filter((A) => !!A) : r?.members ?? [];
    if (I.length === 0) {
      Ue("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const R = I.find((A) => A.botId === s.defaultResponderBotId) ?? I[0], x = s.groupName ?? r?.name ?? "Orca 协作群", G = I.map((A) => A.displayName);
    Mo(x), R && p.setDefaultResponderBotId(R.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: I.map((A) => A.botId)
    }), Xt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: pe,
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
      ...pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: un(
          x,
          G,
          fe
        )
      } : {},
      messageZh: `已接入团队「${x}」（共 ${I.length} 位成员：${G.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    }), Ve("success"), Fe(
      `已接入团队「${x}」（共 ${I.length} 位成员：${G.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    );
  }, Vs = async (s) => {
    Xt(s), je(s.modeUsed), Mo(s.groupName);
    const r = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      Po(!1), Ve("success"), Fe(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && Tt();
      return;
    }
    const S = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (S ? await Mt(S) : !1) ? (Po(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Ve("info"), Fe(
      s.targetHintZh ?? s.messageZh ?? ho
    )) : (Ve("warning"), Fe(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Ve("info"), Fe(
      s.targetHintZh ?? s.messageZh ?? ho
    ))) : (Po(!0), Ve("warning"), Fe(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && Tt();
  }, Wi = (s) => {
    if (Ue(null), e?.provisionTeamFromTemplate) {
      ft(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: fe
      }).then((K) => Vs(K)).catch((K) => {
        Ue(
          K instanceof Error ? K.message : "生成建队指令失败"
        );
      }).finally(() => {
        ft(!1);
      });
      return;
    }
    const r = qa(s.templateId);
    if (!r) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((K) => s.selectedRoleKeys.includes(K.roleKey)) : r.members, S = s.groupName?.trim() || r.defaultGroupName, I = b.map((K, se) => {
      const z = s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName;
      return {
        roleKey: K.roleKey,
        requestedName: z,
        displayName: z,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : se === 0,
        hasVideoStudioMcp: !1
      };
    }), R = b.map((K, se) => ({
      name: s.memberNameOverrides?.[K.roleKey]?.trim() || K.defaultName,
      purpose: K.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? K.roleKey === s.defaultLeadRoleKey : se === 0
    })), x = Qa({
      groupName: S,
      members: R,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = R.map(
      (K) => Ja({
        name: K.name,
        purpose: K.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), A = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: x,
      targetHintZh: ho,
      offerCommands: G,
      modeUsed: pe,
      groupName: S,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: I,
      ...pe === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: un(
          S,
          I.map((K) => K.displayName),
          fe
        )
      } : {},
      messageZh: ho
    };
    Vs(A);
  }, qi = (s) => {
    if (Ue(null), e?.refreshTemplateProvisioningStatus) {
      ft(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: fe
      }).then((r) => {
        Xt(r), je(r.modeUsed);
        const b = r.memberStatuses.filter(
          (S) => S.state === "ready_linked"
        ).length;
        Ve(b > 0 ? "success" : "info"), Fe(
          r.messageZh ?? `已刷新：当前已就绪 ${b} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && Tt();
      }).catch((r) => {
        Ue(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        ft(!1);
      });
      return;
    }
    Ve("info"), Fe(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Qi = (s, r) => {
    const b = async (S) => {
      if (!S.ok) {
        ae(S.botPromptText || null), te("error"), H(S.messageZh);
        return;
      }
      if (S.cardPoppedInOrca === !0) {
        To(!1), ae(null), te("success"), H(S.messageZh);
        return;
      }
      if (ae(S.botPromptText), !await Mt(S.botPromptText)) {
        To(!0), te("warning"), H(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (To(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        te("warning"), H(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      te("info"), H(S.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((S) => b(S)).catch((S) => {
        ae(null), te("error"), H(
          S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const S = Va({ name: s, purpose: r }), I = Wa(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: S,
        targetHintZh: I,
        messageZh: I
      });
    } catch (S) {
      ae(null), te("error"), H(
        S instanceof Error ? S.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Ws = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: be.map((b) => b.botId)
    }), io(
      (b) => b.map((S) => ({ ...S, isDefaultLead: S.botId === s }))
    );
    const r = he.find((b) => b.botId === s);
    J(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Zo = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: fe ?? w.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        r = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      r = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return ai(r), r;
  }, qs = (s, r) => {
    if (!oo || ls(s) || r && r.length > 0) return !1;
    const b = [
      ...he,
      ...gt(Me)
    ].flatMap(
      (S) => [S.botId, S.displayName, S.displayName.replace(/\s+/g, ""), S.alias, S.mentionHandle].filter((I) => !!I).map((I) => I.trim().replace(/^@/, "").toLowerCase())
    );
    return Ya(s, b).length === 0;
  }, Qs = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Ft = async (s, r) => {
    if (qs(r.content, r.explicitMentions)) {
      ce(Qs);
      return;
    }
    const b = Ne.current, S = () => Ne.current === b && p.isCurrentChatSession(w.id, B.projectChatEpoch);
    if (!S()) return;
    Ss(({ [s]: R, ...x }) => x);
    let I;
    try {
      const R = Date.now(), x = w.tracks.flatMap((K) => K.clips), G = r.rotateOnModelChange ?? pi, A = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: t,
        requireOrca: !0,
        ...we && !r.environmentId ? { environmentId: we } : {},
        ...Pt && !G && !r.preferredSessionId && Qe ? {
          preferredSessionId: Pt,
          preferredSessionBotId: Qe
        } : {},
        ...We && !r.agentId ? { agentId: We } : {},
        ...it && !r.modelId ? { modelId: it } : {},
        ...Ot && !r.effort ? { effort: Ot } : {},
        ...G ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: w.name.slice(0, 256),
          width: w.settings.width,
          height: w.settings.height,
          fps: w.settings.fps,
          clipCount: x.length,
          durationSec: x.reduce((K, se) => Math.max(
            K,
            Et(se.timelineStart) + Et(se.sourceRange.duration)
          ), 0),
          defaultResponderBotId: oo ? void 0 : Me ?? void 0,
          liveProject: w
        }
      });
      if (!S()) return;
      if (G && A?.ok && It(!1), A?.dispatchedTargets?.length) {
        const K = Date.now();
        to((q) => {
          const ve = { ...q };
          for (const me of A.dispatchedTargets)
            me.botId && me.chatId && (ve[me.botId] = me.chatId);
          return ve;
        }), p.appendCollaborationMessages(A.dispatchedTargets.map((q) => ({
          messageId: `msg_orca_${q.turnTag}`,
          senderType: "bot",
          senderId: q.botId,
          senderName: q.botName,
          content: `已发送给「${q.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [q.botId],
          sourceCarrier: t,
          turnTrace: {
            turnId: q.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: q.chatId,
            startedAtMs: R,
            orcaChatEnvironment: q.environment
          },
          createdAtIso: new Date(R).toISOString()
        })), he, !1);
        const se = p.getCollaborationRoom().messages, z = [];
        let oe = !1;
        for (const q of A.dispatchedTargets) {
          const ve = `msg_orca_${q.turnTag}`;
          if (se.some(
            (Y) => Y.messageId === ve && Y.turnTrace?.state === "working"
          ))
            b.set(ve, {
              target: q,
              expiresAt: K + vo,
              maxWallClockAt: K + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), oe = !0;
          else {
            const Y = p.findConvergedCollaborationMessage(ve, q.turnTag);
            Y && z.push(Y);
          }
        }
        oe && no.current(500);
        for (const q of z)
          if (await xn(p, q, e), !S()) return;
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
    if (I && S()) {
      const R = I;
      Ss((x) => ({ ...x, [s]: R }));
    }
  }, Ji = async () => {
    Ge.current += 1;
    const s = Ge.current;
    for (const [r] of Ne.current)
      p.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (Ne.current.clear(), so(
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
        projectId: w.id,
        ...wo?.activeChainId ? { rootUserMessageId: wo.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ge.current === s && p.isCurrentChatSession(w.id, B.projectChatEpoch) && so(r.relayStatus);
    }
    J("已停止团队协作，后续接力已取消。");
  }, Js = T.useRef(/* @__PURE__ */ new Set()), Xs = w.name && w.name.trim() && w.name.trim() !== "未命名工程" ? w.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Ut = async (s) => {
    ce(null);
    const r = ls(s.content);
    if (r === "/handoff-orca") {
      await Zo();
      return;
    }
    if (qs(s.content)) {
      ce(Qs);
      return;
    }
    const b = `${w.id}:${B.projectChatEpoch}`, S = w.tracks.every((G) => G.clips.length === 0), I = Go.messages.length > 0;
    let R = s.content;
    if (!yo(r) && S && !I && !Js.current.has(b) && (Js.current.add(b), e?.manageAestheticSim))
      try {
        const G = await e.manageAestheticSim({
          action: "query",
          scopeTag: Xs,
          limit: 5
        });
        if (!p.isCurrentChatSession(w.id, B.projectChatEpoch))
          return;
        if (G.ok && G.rules.length > 0) {
          const A = mr(G.rules);
          A && !R.includes("[OVS-Aesthetic-SIM]") && (R = `${A}

${R}`);
        }
      } catch {
      }
    if (!yo(r) && be.length > 0) {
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
      }], he, !1), await Ft(G, { ...s, content: R });
      return;
    }
    const x = p.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: t
      },
      gt(Me)
    );
    if (!x.ok) {
      ce(x.messageZh);
      return;
    }
    yo(r) && J(x.summaryZh), x.linkedPatchId && qe(x.linkedPatchId);
  }, Ko = () => {
    if (!e?.probeOrcaHost) {
      ct(as);
      return;
    }
    et(!0), e.probeOrcaHost().then((s) => {
      ct(s), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      et(!1);
    });
  }, Ys = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Ko();
    });
  }, zo = async () => {
    const s = fe ?? p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        p.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (lt(r.filePath), p.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), kt(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((b) => {
        p.setGitHubBinding(b);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, Xi = async () => {
    co(!0), dt(null);
    try {
      const s = await zo();
      if (!s)
        return dt(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return dt(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return dt(Co(s)), null;
    } finally {
      co(!1);
    }
  }, en = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), lt(s.filePath), kt(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, tn = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, fe, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== fe && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), lt(r.filePath), kt(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, Yi = (s) => {
    Ds(!0), ce(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), S = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: $e["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: t,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: b
      };
      p.appendCollaborationMessages([S], he), J(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && qe(r.patchIds[0]);
    }).finally(() => {
      Ds(!1);
    });
  }, ea = (s, r) => {
    co(!0), dt(null), Bc({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: fe,
      bindProject: zo
    }).then((b) => {
      dt(b.statusMessage);
    }).catch((b) => {
      dt(Co(b));
    }).finally(() => {
      co(!1);
    });
  }, on = (s) => {
    ce(null);
    const r = p.acceptBotPatch(s);
    if (!r.ok) {
      ce(r.error ?? "采纳提案失败");
      return;
    }
    at === s && qe(null), J("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Gt = async (s, r, b) => {
    if (!ze.current.has(s.decisionId)) {
      if (ce(null), s.providerBudgetRequest) {
        const S = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const I = e?.rejectUniversalProviderBudget;
          ze.current.add(s.decisionId), Jt(new Set(ze.current));
          try {
            I && await Promise.resolve(I({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            ze.current.delete(s.decisionId), Jt(new Set(ze.current)), p.removePendingNeedsMeCard(s.decisionId), J(
              F === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const I = r.payload?.maxBudgetCeilingUsd, R = typeof I == "number" && Number.isFinite(I) && I > 0 ? I : S.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            ce(
              F === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          ze.current.add(s.decisionId), Jt(new Set(ze.current));
          try {
            const x = await e.approveUniversalProviderBudget({
              projectId: S.projectId,
              providerId: S.providerId,
              modelId: S.modelId,
              inputSha256: S.inputSha256,
              maxBudgetCeilingUsd: R,
              decisionId: s.decisionId
            });
            if (!x.ok) {
              ce(x.messageZh);
              return;
            }
            p.removePendingNeedsMeCard(s.decisionId), J(
              F === "zh-CN" ? `已授权 ${S.modelId} 单次上限 $${x.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${S.modelId} up to $${x.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const G = be.find((K) => K.botId === Me) ?? be[0], A = oo && G ? `@${G.displayName} ` : "";
            Ut({
              content: `${A}已批准 ${S.modelId} 单次预算上限 $${x.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${x.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (x) {
            ce(
              x instanceof Error ? x.message : F === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            ze.current.delete(s.decisionId), Jt(new Set(ze.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
        const S = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, I = p.resolveConflict({
          conflictId: s.conflictId,
          executionMode: "manual_apply",
          expectedRevision: p.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: S
        });
        I.ok ? (rt(null), J(
          `已采纳冲突方案（${I.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : ce(I.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const S = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (S) {
          if (r.actionType === "cancel")
            p.rejectTimelineEditProposal(S), J("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const R = p.applyTimelineEditProposal(S, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            R.ok ? J("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(R.messageZh);
          } else {
            const R = p.applyTimelineEditProposal(S, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            R.ok ? J("已应用时间线提案，可随时按 Cmd+Z 撤销。") : ce(R.messageZh);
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
            ce(x.messageZh);
            return;
          }
          if (x.cancelled) {
            J(x.messageZh);
            return;
          }
          Fi();
          return;
        }
        if (r.payload?.redoBots) {
          p.dismissNeedsMeCard(s.decisionId), J("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        p.dismissNeedsMeCard(s.decisionId), J("已按你的选择处理待决策项。");
      }
    }
  }, sn = (s, r) => {
    const b = r.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const I = s.options.find((R) => R.actionType === "downgrade_local");
      if (I) {
        Gt(s, I);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const I = s.options.find((R) => R.actionType === "cancel");
      if (I) {
        Gt(s, I);
        return;
      }
    }
    const S = s.options.find((I) => I.recommended) ?? s.options[0];
    S && (Gt(s, S), J(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, nn = (s) => {
    const r = p.rollbackConflictResolution({
      auditId: s,
      expectedRevision: p.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      ce(r.messageZh);
      return;
    }
    ce(null), J(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, ta = async (s, r) => {
    let b = r?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const I = p.getSnapshot().project, R = p.exportProvider.createDefaultLocalRenderSpec(I, r?.localRender);
      b = await e.captureOverlayAssets(I, R, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: b });
    const S = p.getSnapshot().lastExportPreview;
    if (e && S) {
      const I = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${S.fileName}.txt` : S.fileName,
        mimeType: S.mimeType,
        ...I ? { bytes: I.encode(S.content) } : {}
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
  return /* @__PURE__ */ ge.jsxs(
    "div",
    {
      ref: V,
      className: `workbench-root aio-workbench-root ${$.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: k.layoutStyle,
      "data-theme": ue,
      "data-locale": F,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": t,
      "data-embed-bot-chat": String($.embedBotChat),
      "data-resizing": String(k.isResizing),
      "data-expanded-zone": k.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ ge.jsx(
          Yr,
          {
            projectName: w.name,
            locale: F,
            carrierMode: t,
            linkedGroupLabel: bs ?? (be.length > 0 ? `Orca 协作群 · ${be.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Zi?.displayName ?? null,
            splitCompareOpen: He,
            pluginProposalsOpen: Le,
            orcaConnection: w.orcaConnection,
            orcaHostProbe: De,
            activeBotCount: Hi,
            pendingProposalCount: Lt.length,
            pendingNeedsMeCount: ut.length,
            githubBinding: w.githubBinding,
            orcaPopoverOpen: Q,
            githubPopoverOpen: Te,
            systemPopoverOpen: xe,
            onRenameProject: (s) => p.renameProject(s),
            onToggleOrcaPopover: () => {
              Ae(!1), y(!1), Pe((s) => !s);
            },
            onToggleGitHubPopover: () => {
              Ae(!1), y(!1), Ie((s) => !s);
            },
            onToggleSplitCompare: () => Oe((s) => !s),
            onTogglePluginProposals: () => {
              Ae(!1), y((s) => !s);
            },
            onOpenExportModal: () => {
              As("otio"), Oo(!0);
            },
            onToggleLocale: () => re((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              Pe(!1), Ie(!1), y(!1), Ae((s) => !s);
            }
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ ge.jsx(
          nr,
          {
            open: Le,
            locale: F,
            pendingPatches: Lt,
            pendingNeedsMeCards: ut,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: Us,
            autoApprovePolicy: w.autoApprovePolicy,
            conflictAuditLog: Gs,
            rolledBackAuditIds: w.rolledBackAuditIds ?? [],
            activeComparePatchId: He ? Uo?.patchId ?? null : null,
            activeCompareCandidateId: He ? $t?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: ys,
            onClose: () => y(!1),
            onAcceptPatch: on,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), at === s && qe(null);
            },
            onToggleComparePatch: (s) => {
              rt(null), He && at === s ? Oe(!1) : (qe(s), Oe(!0));
            },
            onSelectNeedsMeOption: Gt,
            onFreeformNeedsMeReply: sn,
            onToggleSplitCompareCandidate: (s, r) => {
              He && $t?.candidateId === s ? (Oe(!1), rt(null)) : (qe(null), rt({ candidateId: s, patch: r }), Oe(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: nn
          }
        ),
        /* @__PURE__ */ ge.jsx(
          ir,
          {
            open: Q,
            locale: F,
            projectName: w.name,
            orcaHostProbe: De,
            orcaConnection: w.orcaConnection,
            orcaGroupTitle: Is,
            discoveredBots: he,
            boundProjectPath: fe,
            probing: $s,
            onClose: () => Pe(!1),
            onRecheckHost: Ko,
            onOpenOrcaApp: Zo,
            onImportTeam: () => {
              Pe(!1), Ho("import-group");
            },
            onBindAndWatchProject: zo,
            onCopyText: Mt
          }
        ),
        /* @__PURE__ */ ge.jsx(
          ar,
          {
            open: Te,
            locale: F,
            githubBinding: w.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(fe) ? null : fe,
            busy: Di,
            statusMessage: $i,
            onClose: () => Ie(!1),
            onBindProject: e?.bindAndWatchProjectFile ? Xi : void 0,
            onRunAction: ea
          }
        ),
        /* @__PURE__ */ ge.jsx(
          rr,
          {
            open: xe,
            locale: F,
            revision: w.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: fe,
            diagnostics: wi,
            statusNote: Oi,
            onClose: () => Ae(!1),
            onOpenProjectFile: e?.openProjectFile ? en : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                ro(!1), Os(void 0), Lo({}), Oe(!1), J(null), ce(null), lt(s.orcaConnection?.boundProjectPath ?? null), kt("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                kt(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => tn() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => tn(!0) : void 0,
            onOpenModelSettings: () => ao(!0)
          }
        ),
        /* @__PURE__ */ ge.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ ge.jsx(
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
                  teamLiveStatus: B.teamLiveStatus,
                  locale: F,
                  demoBusy: Ai,
                  demoStatusMessage: Bi,
                  pendingPatches: Lt,
                  takeProposals: B.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: He ? Uo?.patchId ?? null : null,
                  activeCompareCandidateId: He ? $t?.candidateId ?? null : null,
                  guardrailMessage: Ei,
                  permissionMode: w.permissionMode,
                  budgetGuard: w.budgetGuard,
                  costLedger: w.costLedger,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: ut,
                  conflictSessions: Us,
                  autoApprovePolicy: w.autoApprovePolicy,
                  conflictAuditLog: Gs,
                  rolledBackAuditIds: w.rolledBackAuditIds,
                  roomTitle: bs,
                  orcaGroupTitle: Is,
                  roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!De?.runtimeReachable,
                  discoveredBots: he,
                  defaultResponderBotId: Me,
                  roomMessages: Go.messages,
                  harnessManifest: Ki,
                  continueInOrcaNote: ii,
                  orcaDispatchFeedback: Ro,
                  projectName: w.name,
                  environments: ri,
                  activeEnvironmentId: we,
                  onSelectEnvironment: (s) => {
                    li(s), yt(null), bt(null);
                  },
                  installedEngines: xo,
                  loadingEngines: di,
                  engineModels: Ao,
                  loadingModels: ui,
                  selectedAgentId: We,
                  selectedModelId: it,
                  selectedEffort: Ot,
                  onSelectEngine: (s) => {
                    Bo(s), yt(null), bt(null), Pt && It(!0);
                  },
                  onSelectModel: (s, r) => {
                    yt(s), r && bt(r), Pt && It(!0);
                  },
                  onSelectEffort: (s) => {
                    bt(s), Pt && It(!0);
                  },
                  memberSessions: hi,
                  activeSessionId: Pt,
                  loadingSessions: gi,
                  onOpenSessionsPopover: () => {
                    const s = Me ?? be[0]?.botId;
                    !s || !e?.listMemberSessions || (Ts(!0), e.listMemberSessions({ environmentId: we, memberId: s }).then((r) => eo(r)).catch(() => eo([])).finally(() => Ts(!1)));
                  },
                  onSelectSession: (s) => {
                    Qe && to((r) => ({
                      ...r,
                      [Qe]: s
                    })), It(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Qe;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: we,
                      memberId: s,
                      ...We ? { agentId: We } : {},
                      ...it ? { modelId: it } : {},
                      ...Ot ? { effort: Ot } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (to((b) => ({
                        ...b,
                        [s]: r.session.sessionId
                      })), eo((b) => [r.session, ...b]), It(!1), J(`已为成员开启新对话：${r.session.title}`)) : ce(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: we,
                      sessionId: s,
                      title: r
                    }).then((b) => {
                      b.ok && eo(
                        (S) => S.map((I) => I.sessionId === s ? { ...I, title: b.title } : I)
                      );
                    });
                  },
                  mentionOnlyMode: oo,
                  onToggleMentionOnlyMode: (s) => fi(s),
                  onSteerNowMessage: (s) => {
                    Ut({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return J(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const b = Ro[s.messageId], S = b && "error" in b ? b.botIds : void 0;
                    if (r.kind === "cold_launch")
                      to((I) => {
                        const R = { ...I };
                        for (const x of S ?? (Qe ? [Qe] : []))
                          delete R[x];
                        return R;
                      }), Ft(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const I = Ao.find((x) => x.modelId !== it) ?? Ao[0], R = xo.find((x) => x.agentId !== We) ?? xo[0];
                      I && yt(I.modelId), R && Bo(R.agentId), Ft(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S,
                        agentId: r.agentId ?? R?.agentId,
                        modelId: r.modelId ?? I?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      Ft(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: S
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    Rs(s ?? Me ?? null), Ms(r ?? "soul"), Eo(!0);
                  },
                  queuedFollowUps: Ii,
                  nativeFollowUp: be.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Ws,
                  onOpenManageBotsDrawer: () => j(!0),
                  onOpenImportOrcaGroupWizard: () => Ho("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Ho("create-template"),
                  onContinueInOrca: Zo,
                  canRetryOrcaReply: (s) => !!Ne.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = Ne.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const b = Date.now();
                    r.expiresAt = b + vo, r.maxWallClockAt = Math.max(r.maxWallClockAt, b + 30 * 6e4), p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), no.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = Ro[s.messageId];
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
                  pendingNeedsMeDecisionIds: ys,
                  onUpsertNeedsMeCard: Qn,
                  onDismissNeedsMeCard: Jn,
                  onInterruptTurn: (s) => {
                    const r = Ne.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), J(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ci((r) => [...r, s]), J(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Yi,
                  onSendInstruction: (s) => void Ut({ content: s }),
                  defaultAestheticScopeTag: Xs,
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
                    As("local-render"), Oo(!0);
                  },
                  onAcceptPatch: on,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), at === s && qe(null);
                  },
                  onToggleComparePatch: (s) => {
                    rt(null), He && at === s ? Oe(!1) : (qe(s), Oe(!0));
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
                    }), J({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const b = w.budgetGuard?.cycleCostCapUsd ?? 20, S = Math.max(b, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: S
                    }), J(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${S.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    ce(null);
                    const s = p.runDemoCostApprovalScenario();
                    J(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    ce(null);
                    const s = p.runDemoMultiBotConflictScenario();
                    J(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    ce(null), p.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && J(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Gt,
                  onFreeformNeedsMeReply: sn,
                  onToggleSplitCompareCandidate: (s, r) => {
                    He && $t?.candidateId === s ? (Oe(!1), rt(null)) : (qe(null), rt({ candidateId: s, patch: r }), Oe(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: nn,
                  shotRoutingPreview: ki,
                  onOpenModelSettings: () => ao(!0),
                  virtualGroupRelayStatus: wo,
                  onStopTeamCollaboration: () => {
                    Ji();
                  },
                  onTriggerShotRoutingPreview: () => {
                    ce(null);
                    const s = p.previewShotModelRouting(!0);
                    Pi(s);
                    const r = s.filter(
                      (S) => S.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (S, I) => S + I.estimatedCostUsd,
                      0
                    );
                    J(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((S) => S.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              $.embedBotChat && k.expandedZone === "none" && /* @__PURE__ */ ge.jsx(
                es,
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
              /* @__PURE__ */ ge.jsx(
                tc,
                {
                  locale: F,
                  embedBotChat: $.embedBotChat,
                  project: w,
                  activeClip: Li,
                  auditioning: !!jo,
                  activeGraph: Ls,
                  playbackUrls: _i,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: fe,
                  luts: w.luts,
                  playhead: w.playhead,
                  isPlaying: Do,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: Ct,
                  splitCompareOpen: He,
                  splitPositionPct: Ri,
                  comparePatch: Uo,
                  isExpanded: k.expandedZone === "preview",
                  onToggleExpand: k.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void js(s) : void 0,
                  onOpenProject: e?.openProjectFile ? en : void 0,
                  onGenerateFirstShot: () => {
                    k.restoreExpandedZone(), ke(!0), N((s) => s + 1);
                  },
                  onTogglePlay: () => ro((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Mi((s) => !s),
                  onToggleSplitCompare: () => Oe((s) => !s),
                  onChangeSplitPosition: xi
                }
              ),
              ee && k.expandedZone === "none" && /* @__PURE__ */ ge.jsx(
                es,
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
              /* @__PURE__ */ ge.jsx(
                cr,
                {
                  generationCard: /* @__PURE__ */ ge.jsx(
                    oc,
                    {
                      project: w,
                      clip: tt,
                      focusPrompt: ye,
                      queueAvailable: !!e?.falRunQueue,
                      ready: $o,
                      quote: e?.falQuote,
                      run: ji,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && ro(!1), r;
                      },
                      audition: (s, r) => {
                        ro(!1), Os({ clipId: s, takeId: r }), p.selectClip(s);
                        const b = Vt(p.getSnapshot().project);
                        b && p.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => ao(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: be.filter((s) => !s.paused).length,
                  open: ee,
                  project: w,
                  activeClip: tt,
                  activeGraph: Ls,
                  luts: w.luts,
                  onToggleOpen: () => ke((s) => !s),
                  onUpdateColorGrade: (s, r, b) => p.updateColorGrade(s, r, b),
                  onUpdateLut3d: (s, r, b, S) => p.updateLut3d(s, r, b, S),
                  onUpdateAudioMix: (s, r, b) => {
                    const S = w.tracks.filter((I) => I.kind === "audio").map((I) => I.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: b,
                        bgmTrackIds: S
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
                  manimProbe: si,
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
        k.expandedZone === "none" && /* @__PURE__ */ ge.jsx(
          es,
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
        /* @__PURE__ */ ge.jsx(
          sc,
          {
            onImportMedia: e?.importMediaFiles ? () => void js() : void 0,
            importingMedia: Es,
            locale: F,
            project: w,
            tracks: w.tracks,
            playhead: w.playhead,
            selectedClipId: w.selectedClipId ?? null,
            botPresence: jt,
            botActions: Ui,
            choreoEnteringTargets: B.choreoEnteringTargets,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: Fo,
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
        /* @__PURE__ */ ge.jsx(
          nc,
          {
            presence: jt,
            containerRef: V,
            hidden: Ct,
            nowMs: Fo
          }
        ),
        /* @__PURE__ */ ge.jsx(
          lr,
          {
            hostAdapter: e,
            project: w,
            open: No,
            initialFormat: Ti,
            manifests: w.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => Oo(!1),
            onPlanExport: ta
          }
        ),
        /* @__PURE__ */ ge.jsx(
          dr,
          {
            open: Dt,
            locale: F,
            modelPoolConfig: w.modelPoolConfig,
            budgetGuard: w.budgetGuard,
            costLedger: w.costLedger,
            cycleSpentUsd: w.cycleSpentUsd,
            onClose: () => ao(!1),
            onUpdateModelPool: (s) => {
              const r = p.updateModelPoolConfig(s);
              J(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = p.updateBudgetGuard(s);
              J(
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
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Ys : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ ge.jsx(
          ur,
          {
            open: D,
            locale: F,
            discoveredBots: he,
            defaultResponderBotId: Me,
            probeDurationMs: Si,
            refreshing: $s,
            statusMessage: Z,
            statusTone: X,
            handoffPromptText: Ce,
            autoExpandPrompt: ti,
            onClose: () => j(!1),
            onRefresh: Tt,
            onAuthorizeBot: zi,
            onSetDefaultLead: Ws,
            onProposeNewBot: Qi,
            onCopyPrompt: Mt,
            onOpenRoleSoulEditor: (s, r) => {
              j(!1), Rs(s ?? Me ?? null), Ms(r ?? "soul"), Eo(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ ge.jsx(
          pr,
          {
            open: vi,
            locale: F,
            initialTab: yi,
            bots: he.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: bi ?? Me,
            environmentId: we,
            onClose: () => Eo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ ge.jsx(
          hr,
          {
            open: ie,
            initialTab: le,
            locale: F,
            provisioningMode: pe,
            existingGroups: wt,
            discoveredBots: he,
            loadingGroups: Qt,
            busy: Wn,
            provisioningResult: So,
            statusMessage: Xn,
            statusTone: Yn,
            errorMessage: oi,
            autoExpandPrompt: ei,
            onClose: () => W(!1),
            onRefreshGroups: zs,
            onImportGroup: Vi,
            onProvisionTemplate: Wi,
            onRefreshTemplateStatus: qi,
            onCopyGuidedSetup: Mt,
            onOpenOrcaApp: Ys
          }
        )
      ]
    }
  );
}
const jc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "974c734a9b88a88f5f5737f66548a8c5a9fb4c23",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: er
});
function Fc(h, e) {
  const t = na.createRoot(h);
  return t.render(rn.createElement(_n, e)), {
    rerender(o) {
      t.render(rn.createElement(_n, o));
    },
    unmount() {
      t.unmount();
    }
  };
}
export {
  Hc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Zc as ActiveStudioSessionPointerSchema,
  Ql as AestheticScoreBadge,
  Fl as AestheticTasteFeedbackPopover,
  Kc as BANNED_TEAM_JARGON_TOKENS,
  $e as BOT_ROLE_DEFAULTS,
  zc as BUILTIN_DIRECTOR_SKILL_IDS,
  Vc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ia as BotActionEventSchema,
  Wc as BotDrivenParameterPatchSchema,
  ba as BotPresenceStateSchema,
  qc as BuiltinDirectorSkillIdSchema,
  Qc as CLIP_TRANSITION_PRESET_IDS,
  Gl as COMMERCIAL_MOTION_TEMPLATES,
  Hl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Jc as ClipTransitionPresetIdSchema,
  En as ClipTransitionSchema,
  Xc as CollaborationRoomStateSchema,
  Ln as CommercialMotionBaseParamsSchema,
  $n as CommercialMotionTemplateIdSchema,
  Yc as DEFAULT_FAL_MODEL_CATALOG,
  cs as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  el as DEFAULT_POSTPROCESSING_STACK,
  tl as DIRECTOR_SKILLS_CATALOG,
  ol as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  sl as DirectorSkillCatalogEntrySchema,
  nl as DirectorSkillUpstreamSourceSchema,
  Sa as GitHubBindingStateSchema,
  il as GitHubBotActionRequestSchema,
  al as MATH_EXPLAINER_TEMPLATES,
  rl as MATH_EXPLAINER_TEMPLATE_IDS,
  cl as MIT_GL_TRANSITION_MANIFEST,
  Zl as MOTION_3D_PRESETS,
  ll as MOTION_3D_PRESET_IDS,
  ma as MathExplainerSceneSchema,
  aa as Motion3DPresetIdSchema,
  An as Motion3DSceneSchema,
  nc as MultiBotCursorLayer,
  Fa as NeedsMeDecisionCardSchema,
  Ka as ORCA_PLUGIN_INSTALL_COMMAND,
  er as OVS_CORE_SCHEMA_VERSION,
  dl as OrcaBotServerInfoSchema,
  ul as OrcaHostProbeResultSchema,
  pl as OrcaHostProbeResultV2Schema,
  hl as PRESET_VIDEO_TEAM_TEMPLATES,
  Kl as PROGRAMMATIC_MOTION_TEMPLATES,
  ml as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  gl as PluginSidebarCockpitStateSchema,
  fl as PostprocessingStackSchema,
  fa as ProgrammaticMotionParamsSchema,
  vl as ProgrammaticMotionSceneSchema,
  ga as ProgrammaticMotionTemplateIdSchema,
  Rt as ProjectDocumentSchema,
  yl as ProposeNewStudioBotResultSchema,
  bl as StudioBotCapabilityRecordSchema,
  Il as StudioCarrierModeSchema,
  Cl as StudioHostCapabilitiesSchema,
  ho as TEAM_CREATION_HANDOFF_HINT_ZH,
  Sl as TeamProvisioningError,
  kl as TeamProvisioningResultSchema,
  jc as VENDOR_PROVENANCE,
  Jl as VisualTreatmentCard,
  _n as WorkbenchApp,
  Ac as WorkbenchStore,
  ya as applyConfirmedBotPatchToProject,
  Ma as applyTimelineEditProposalInProject,
  Pl as assertSafeCliBotRef,
  un as buildGuidedGroupSetupPayload,
  Tl as buildMultiBotCollabPrompt,
  Ja as buildSanitizedOfferCommand,
  Va as buildSingleBotCreationPromptZh,
  Wa as buildSingleBotCreationTargetHintZh,
  Qa as buildTeamCreationBotPromptZh,
  Ml as classifyStudioBotLinkState,
  gt as createBuiltinLocalPerspectiveBots,
  nt as createDefaultCollaborationRoomState,
  za as createDefaultHarnessManifest,
  Rl as createDefaultPostprocessingStack,
  xl as createInitialProject,
  ne as createRationalTime,
  Za as createStudioHostCapabilities,
  _e as createTimeRange,
  va as fromBridgeV1ApplyBotPatch,
  _l as fromBridgeV1GitHubSyncAction,
  Al as getDirectorSkillById,
  Bl as getDirectorSkillsForRole,
  El as getMitTransitionManifestEntry,
  _r as getMotion3DPreset,
  Hr as getProgrammaticMotionTemplate,
  Pa as inspectTimelineForProject,
  Xr as isBotPresenceActive,
  wl as isBuiltinDirectorSkillId,
  zl as listCommercialMotionTemplates,
  Nl as listMitTransitionPresets,
  Vl as listMotion3DPresets,
  Wl as listProgrammaticMotionTemplates,
  Ol as matchExplicitDirectorSkillIdInText,
  Fc as mountWorkbenchUi,
  Ta as proposeTimelineEditInProject,
  Xl as resolveActiveClipTransitionAtPlayhead,
  Yl as resolveClipCommercialMotion,
  Ga as routeRoomMessage,
  Dl as sanitizeSafeCliBotRef,
  $l as searchOfflineFalModels,
  Ba as selectModelForShot,
  Ll as toBridgeV1Snapshot,
  Xe as validateProjectInvariants
};
