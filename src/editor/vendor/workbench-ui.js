/* Bundled offline from IcestoneTech/video-studio-core@3560cb859a26153008ef17add40cd503b8b97f7b (@ovs/workbench-ui) */
import { r as T, j as me, c as ua, R as hn } from "./react-vendor.js";
import { aG as ms, D as Is, createTimeRange as _e, ClipSchema as Lt, S as pa, B as jt, aH as ha, M as $n, createRationalTime as ae, aI as Ln, aJ as jn, v as ot, aK as ct, o as Fn, t as ma, aL as ga, createBlankStudioProject as fa, ProjectDocumentSchema as Dt, AssetReferenceSchema as ts, l as va, aM as ya, aN as ba, aO as Ia, MathExplainerSceneSchema as Ca, e as Sa, d as ka, aP as Pa, _ as Fe, af as Ta, aQ as Ma, aR as Ra, aS as xa, aT as _a, a as Aa, aU as Ba, aV as Ea, aW as wa, aX as Na, a7 as mn, aE as Da, ab as Oa, aY as $a, ah as gs, aZ as La, a_ as ja, a4 as Fa, a$ as Ua, b0 as gn, b1 as Ha, b2 as os, b3 as Ga, b4 as Ka, b5 as Za, b6 as Va, b7 as za, a9 as Ct, parseOvsActionsFromReply as vo, orcaHistoryFingerprint as yo, b8 as bt, b9 as ss, extractFallbackLocalMediaActionsFromReply as ns, ba as Wa, bb as fs, routeRoomMessage as qa, ac as Qa, bc as Po, bd as Ja, a8 as fn, ar as Xa, aa as Ya, be as er, bf as tr, bg as or, bh as sr, bi as nr, bj as vn, ai as ir, extractRawMentionHandles as ar, bk as bo, O as rr } from "./core-schema.js";
import { bl as Qc, bm as Jc, bn as Xc, BUILTIN_DIRECTOR_SKILL_IDS as Yc, bo as el, bp as tl, BuiltinDirectorSkillIdSchema as ol, X as sl, bq as nl, br as il, ax as al, bs as rl, DIRECTOR_SKILLS_CATALOG as cl, DIRECTOR_SKILLS_UPSTREAM_SOURCE as ll, DirectorSkillCatalogEntrySchema as dl, DirectorSkillUpstreamSourceSchema as ul, bt as pl, MATH_EXPLAINER_TEMPLATES as hl, MATH_EXPLAINER_TEMPLATE_IDS as ml, x as gl, bu as fl, bv as vl, bw as yl, bx as bl, aF as Il, by as Cl, bz as Sl, c as kl, bA as Pl, bB as Tl, bC as Ml, bD as Rl, bE as xl, bF as _l, bG as Al, bH as Bl, as as El, bI as wl, bJ as Nl, createInitialProject as Dl, bK as Ol, getDirectorSkillById as $l, getDirectorSkillsForRole as Ll, E as jl, isBuiltinDirectorSkillId as Fl, bL as Ul, matchExplicitDirectorSkillIdInText as Hl, bM as Gl, aw as Kl, am as Zl } from "./core-schema.js";
import { I as cr, W as Un, D as Io, d as yn, e as lr, f as dr, P as ur, O as pr, G as hr, S as mr, g as gr, E as fr, h as vr, i as yr, T as br, j as Ir, k as Ro, l as Cr } from "./workbench-modals.js";
import { A as zl } from "./workbench-modals.js";
import { D as Sr, q as kr, s as Pr, v as Tr, t as Mr, u as Rr, w as xr, x as _r, y as Ar, A as Br, B as Er, z as wr, E as Nr, F as Dr, G as Hn, H as eo, I as vs, J as Gn, K as To, m as Or, d as Kn, f as Zn, g as Vn, T as Ot, L as zn, O as $r, Q as bn, R as In, S as Lr, U as Mo, V as Cn, X as Sn, Y as kn, Z as Pn, _ as jr, $ as Fr, a0 as Ur, a1 as Hr, a2 as Gr, a3 as Kr, a4 as Zr, a5 as is, a6 as Vr, a7 as zr, a8 as Wr, a9 as qr, n as Qr } from "./ovs-engines.js";
import { o as ql, aa as Ql, M as Jl, P as Xl, ab as Yl, ac as ed, ad as td } from "./ovs-engines.js";
import { r as Jr, p as Xr, b as ys, g as Yr, B as ec, d as as, c as rs, f as Xt, e as tc, h as oc, m as sc, i as nc, A as ic, j as ac, k as cs, P as rc, F as cc, l as lc, M as dc, n as uc } from "./workbench-components.js";
import { o as sd, V as nd, q as id, s as ad } from "./workbench-components.js";
const Tn = "ovs.webgpu-compositor", Mn = "ovs.export-interop", Rn = Sr.id, Cs = {
  serializeProjectToOtio: xr,
  validateOtioDocument: Rr,
  exportProjectToFcpxml: Mr,
  validateFcpxmlDocument: Tr,
  createDefaultLocalRenderSpec: Pr,
  planFfmpegRender: kr
}, pc = [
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
function xn(h) {
  const e = h.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = pc.filter(
    (d) => e.some(
      (m) => !m.isMock && m.capabilities.includes(d)
    )
  ), n = o.length, a = n > 0 ? "external_enhanced" : "builtin_ready", c = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : Dr;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: i
  };
}
function hc() {
  return {
    manifest: {
      id: Tn,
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
      const h = Date.now(), e = await Xr(), o = Math.max(0, Date.now() - h);
      return {
        connectorId: Tn,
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
      return Jr(h);
    }
  };
}
function mc(h = Cs) {
  return {
    manifest: {
      id: Mn,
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
        connectorId: Mn,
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
      return ys(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function gc(h = {}, e = {}) {
  const o = e.exportProvider ?? Cs, t = new _r(h);
  return t.register(hc()), t.register(mc(o)), Ar(t, e.aiProviders), t.register(new Br(e.aeBridge)), t.register(new Er()), t.register(new wr()), t.register(Nr()), t;
}
function fc(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new Hn(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function vc(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new Hn(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function $t(h, e) {
  return JSON.stringify([h, e]);
}
function We(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function _n(h, e, o) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: m, title: u } = c, g = (R) => JSON.stringify([
      R.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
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
class yc {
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
async function bc(h, e) {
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
function qt(h, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function An(h, e, o) {
  return jn.parse({ id: o, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function Wn(h, e) {
  const o = (c) => Is(c, e), t = (c, l) => {
    const d = Math.round((jt(c) + jt(l)) * e);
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
function Bn(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function qn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function Ic(h, e) {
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
function Qn(h, e, o, t = !1) {
  const i = o ? h.tracks.find((n) => n.id === o) : h.tracks.find((n) => n.kind === e);
  if (o) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = qn(o);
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
function Cc(h, e) {
  try {
    if (Qn(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function Sc(h, { action: e, media: o }, t) {
  const i = h.settings.fps, n = (v) => ae(v, i), a = (v) => Math.round(jt(v) * i), c = (v, R, _ = 0) => v ?? (R === void 0 ? _ : Math.round(R * i)), l = (v, R, _ = !1) => {
    const k = Qn(h, v, R, _);
    if (k) return { track: k, project: h };
    const O = R ?? (v === "subtitle" ? "trk_s1" : v === "audio" ? "trk_a1" : v === "video" ? "trk_v1" : `${t}_track`), E = Ln.parse({ kind: v, id: O, name: Ic(v, O) });
    return { track: E, project: { ...h, tracks: [...h.tracks, E] } };
  };
  if (e.type === "set_project_meta") {
    const { title: v, width: R = h.settings.width, height: _ = h.settings.height, fps: k = i } = e, O = k === i ? h : Wn(h, k);
    return { project: { ...O, name: v ?? h.name, settings: { ...O.settings, width: R, height: _, fps: k } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const v = e.type === "add_shot_clip" ? e : void 0, R = v?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), _ = v?.trackKind ?? (R && v ? h.tracks.find((p) => p.id === R)?.kind ?? qn(R) : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), k = l(_, R, !!v?.trackKind);
    if (k.track.locked) throw new Error("轨道已锁定。");
    const O = o ? Math.floor(o.durationSeconds * i + 1e-6) : c(v?.durationFrames, v?.durationSec, 3 * i), E = _e(n(0), n(Math.max(1, Math.round(O))));
    if (e.type === "import_local_media" && o) {
      const p = {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: E,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      };
      if (e.replaceTrack) {
        const W = Lt.parse({
          id: t,
          name: e.title ?? o.name ?? "素材",
          timelineStart: n(c(e.startFrame, e.startSec, 0)),
          sourceRange: E,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: p
        }), N = qt(k.project, k.track, []);
        return { project: eo(N, k.track.id, W), primary: W };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const W = Bn(o.filePath), N = k.track.clips.find(
          (L) => Bn(L.mediaRef.uri) === W
        );
        if (N) {
          const L = {
            ...N,
            name: e.title ?? o.name ?? N.name,
            sourceRange: E,
            mediaRef: { ...N.mediaRef, ...p }
          };
          return {
            project: qt(
              k.project,
              k.track,
              k.track.clips.map((F) => F.id === N.id ? L : F)
            ),
            primary: L,
            warning: `目标轨道 ${k.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${o.filePath}`
          };
        }
      }
    }
    const H = k.track.clips.reduce((p, W) => Math.max(p, a(W.timelineStart) + a(W.sourceRange.duration)), 0), $ = Lt.parse({
      id: t,
      name: e.title ?? v?.label ?? o?.name ?? "分镜",
      timelineStart: n(c(e.startFrame, e.startSec, H)),
      sourceRange: E,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: E,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: v ? { storyboard: !0, label: v.label, notes: v.notes, prompt: v.prompt, colorTag: v.colorTag } : void 0,
      transitionIn: v?.transitionIn ? An(v.transitionIn, Math.min(0.5, O / i), `${t}_in`) : void 0
    });
    return { project: eo(k.project, k.track.id, $), primary: $ };
  }
  if (e.type === "upsert_subtitle") {
    const v = l("subtitle");
    let R = e.subtitleId ?? `${t}_cue`, _ = e.subtitleId ? v.track.clips.find((L) => L.subtitleCues.some((F) => F.id === R)) : void 0, k = _?.subtitleCues.find((L) => L.id === R);
    const O = c(e.startFrame, e.startSec, a(k ? k.range.startTime : h.playhead)), E = c(e.endFrame, e.endSec, k ? O + a(k.range.duration) : O + Math.round(2 * i));
    if (E <= O) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const L = e.text.trim(), F = E - O;
      for (const re of v.track.clips) {
        const de = re.subtitleCues.find(
          (ge) => ge.text.trim() === L && a(ge.range.startTime) === O && a(ge.range.duration) === F
        );
        if (de) {
          _ = re, k = de, R = de.id;
          break;
        }
      }
    }
    const H = pa.parse({ id: R, text: e.text, range: _e(n(O), n(E - O)), style: e.style ?? k?.style }), $ = _ ?? v.track.clips.find((L) => L.metadata?.chatSubtitleCarrier === !0) ?? v.track.clips.find((L) => L.mediaRef.uri.startsWith("ovs://subtitles/")), p = $ ?? Lt.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: _e(n(0), n(E)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), W = p.subtitleCues.some((L) => L.id === R) ? p.subtitleCues.map((L) => L.id === R ? H : L) : [...p.subtitleCues, H], N = {
      ...p,
      subtitleCues: W,
      sourceRange: { ...p.sourceRange, duration: n(Math.max(E, a(p.sourceRange.duration))) }
    };
    return { project: qt(v.project, v.track, $ ? v.track.clips.map((L) => L.id === p.id ? N : L) : [...v.track.clips, N]), primary: { ...N, timelineStart: n(O) } };
  }
  if (e.type === "update_color_grade") {
    const v = h.nodeGraphs.find((D) => D.nodes.some((P) => P.kind === "color_grade"));
    if (!v) throw new Error("未找到调色节点。");
    const R = Yr(h.luts), _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, k = _ && R.find((D) => D.id === _ || D.title === _), O = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, E = (D) => typeof D == "number" && Number.isFinite(D) ? D : void 0, H = (D, P, q) => Math.max(P, Math.min(q, D)), $ = E(e.exposure), p = E(e.contrast), W = E(e.saturation), N = E(e.temperature), L = E(e.warmth), F = $ !== void 0 || p !== void 0 || W !== void 0 || N !== void 0 || L !== void 0, re = !!(e.lutPreset && !k && O === void 0);
    if (re && !F) {
      const D = R.map((P) => P.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${D}。`);
    }
    let de = N;
    de === void 0 && L !== void 0 && (de = Math.abs(L) <= 1 ? L * 100 : L);
    const ge = de === void 0 ? O : H(de, -100, 100), X = v.nodes.map((D) => {
      if (D.kind === "lut_3d" && k) return { ...D, params: { ...D.params, lutId: k.id } };
      if (D.kind !== "color_grade") return D;
      const P = $ !== void 0 ? H($, -6, 6) : D.params.exposure, q = p !== void 0 ? H(p, 0, 3) : D.params.contrast, Te = W !== void 0 ? H(W, 0, 3) : D.params.saturation, Me = ge ?? D.params.temperature;
      return { ...D, params: { ...D.params, exposure: P, contrast: q, saturation: Te, temperature: Me } };
    }), ke = k && X.some((D) => D.kind === "lut_3d") && !h.luts.some((D) => D.id === k.id), Ie = re ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: ke ? [...h.luts, k] : h.luts,
        nodeGraphs: h.nodeGraphs.map((D) => D.id === v.id ? { ...v, nodes: X } : D)
      },
      ...Ie ? { warning: Ie } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, m = "clipIndex" in e ? e.clipIndex : void 0, u = e.clipId ?? (m === void 0 ? h.selectedClipId : void 0), g = h.tracks.find((v) => d ? v.id === d : u ? v.clips.some((R) => R.id === u) : v.kind === "video"), S = u ? g?.clips.find((v) => v.id === u) : g?.clips[m ?? -1];
  if (!g || !S) throw new Error("未找到目标片段。");
  if (g.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: qt(h, g, g.clips.filter((v) => v.id !== S.id)) };
  if (e.type === "split_clip") {
    const v = n(c(e.atFrame, e.atSec, a(h.playhead))), R = vs(h, S.id, v), _ = R.tracks.find((k) => k.id === g.id)?.clips.find((k) => a(k.timelineStart) === v.value);
    return { project: R, primary: _ };
  }
  if (e.type === "move_clip") {
    const v = n(c(e.startFrame, e.startSec, a(S.timelineStart)));
    return { project: Gn(h, S.id, e.targetTrackId ?? g.id, v), primary: { ...S, timelineStart: v } };
  }
  if (e.type === "trim_clip") {
    const v = a(S.sourceRange.startTime), R = e.inFrame ?? v, _ = v + a(S.sourceRange.duration), k = e.outFrame ?? c(e.durationFrames, e.durationSec, _ - R) + R;
    if (k <= R) throw new Error("修剪后的片段必须大于零帧。");
    let O = h;
    return k > _ && (O = To(O, S.id, "out", n(k - _))), R !== v && (O = To(O, S.id, "in", n(R - v))), k < _ && (O = To(O, S.id, "out", n(k - _))), { project: O, primary: O.tracks.find((E) => E.id === g.id)?.clips.find((E) => E.id === S.id) };
  }
  let f;
  if (e.type === "set_transition") {
    const v = Math.min(30, jt(S.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    f = { ...S, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: An(e.transitionType ?? e.typeName ?? "fade", v, t) };
  } else if (e.type === "apply_motion_3d") {
    const v = ha.parse(e.preset), R = $n.parse({ ...Or(v).defaultScene, ...e.params, presetId: v });
    f = { ...S, motion3D: R, postprocessing: R.postprocessing };
  } else {
    const v = Kn.parse(e.preset), R = Zn.parse({ ...Vn(v).defaultParams, ...e.params });
    f = { ...S, metadata: { ...S.metadata, commercialMotion: { templateId: v, params: R, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: qt(h, g, g.clips.map((v) => v.id === S.id ? f : v)), primary: f };
}
function ls(h, e, o) {
  let t = h, i;
  const n = [], a = [];
  let c = 0;
  e.forEach((g, S) => {
    try {
      const f = Sc(t, g, `chat_${ms(o).slice(0, 14)}_${S}`);
      if (f.warning && n.push(f.warning), f.project === t) return;
      t = f.project, i ??= f.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: Is(i.timelineStart, t.settings.fps) }), a.push(g.action.type);
    } catch (f) {
      c += 1, n.push(`${g.action.type}：${f instanceof Error ? f.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((g) => g.clips.some((S) => S.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((g) => g.clips.some((S) => S.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const l = a.filter((g) => g === "add_shot_clip").length, d = a.filter((g) => g === "upsert_subtitle").length, m = a.includes("update_color_grade"), u = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", m ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: c, warnings: n, summaryZh: `已同步时间轴：${u || `${a.length} 项编辑`}` };
}
const Yt = (h) => h !== null && typeof h == "object" && !Array.isArray(h), Jt = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), ds = (h) => Yt(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function kc(h, e) {
  const o = ({ revision: t, updatedAt: i, ...n }) => n;
  return !Jt(o(h), o(e));
}
function us(h) {
  const e = /* @__PURE__ */ new Map();
  for (const o of h) {
    const t = Yt(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function bs(h, e, o, t) {
  if (Jt(e, h) || Jt(e, o)) return o;
  if (Jt(o, h)) return e;
  if (t && ds(h) && ds(e) && ds(o) && (h.rate !== e.rate || h.rate !== o.rate))
    return Jt(Is(h, o.rate), o) ? e : o;
  if (Yt(e) && Yt(o) && (h === void 0 || Yt(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, bs(h?.[n], e[n], o[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (h === void 0 || Array.isArray(h))) {
    const i = us(h ?? []), n = us(e), a = us(o);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((l) => bs(i.get(l), n.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Co(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function Jn(h, e, o, t = !1) {
  const i = e.collaborationRoom, n = o.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), c = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !i?.messages.length) return h;
  const l = new Map(a?.messages.map((m) => [m.messageId, m])), d = new Map(n?.messages.map((m) => [m.messageId, m]));
  for (const m of i?.messages ?? []) {
    const u = d.get(m.messageId), g = m.turnTrace?.actionExecution, S = u?.turnTrace?.actionExecution;
    g && (!S || !t || S.status === "proposed" && g.status !== "proposed" || S.status === "applied" && g.status === "undone") || !u && (t || m.turnTrace) || Co(m) && !Co(u) && (!t || !S) ? l.set(m.messageId, m) : u && Co(u) && !Co(m) && l.set(m.messageId, u);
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
function Xn(h, e) {
  const o = Jn(e, h, e, !0);
  return ot(o).valid ? o : e;
}
function Pc(h, e, o) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== o.settings.fps;
  try {
    const i = Jn(bs(h, e, o, t), e, o), n = t ? Wn(i, i.settings.fps) : i;
    if (ot(n).valid) return n;
  } catch {
  }
  return Xn(e, o);
}
function Ss(h, e, o, t) {
  const i = h.tracks.find((a) => a.id === o && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = Ln.parse({ id: h.tracks.some((a) => a.id === o) ? `${o}_${h.revision}` : o, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function ks(h, e) {
  return h.clips.reduce((o, t) => {
    const i = ma(_e(t.timelineStart, t.sourceRange.duration));
    return Fn(i, o) > 0 ? i : o;
  }, ae(0, e));
}
function Yn(h, e) {
  return ae(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function Tc(h, e) {
  let o = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const c = a.kind === "audio", l = Ss(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, m = Yn(a.durationSeconds, t), u = _e(ae(0, t), m);
    o = eo(l.project, l.track.id, Lt.parse({
      id: d,
      name: a.name,
      timelineStart: ks(l.track, t),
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
function ei(h, e, o) {
  const t = h.mediaRef.metadata?.duration;
  return Yn(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function Mc(h, e, o) {
  const t = h.settings.fps, i = Ss(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === n.clipId);
  return eo(i.project, i.track.id, Lt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? ks(i.track, t),
    sourceRange: _e(ae(0, t), ei(n, o, t)),
    mediaRef: n.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function Rc(h, e) {
  const o = h.tracks.find((f) => f.kind === "take-candidates"), t = o?.clips.find((f) => f.takes.some((v) => v.id === e)), i = t?.takes.find((f) => f.id === e);
  if (!t || !i || !o) return h;
  const { track: n, project: a } = Ss(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || o.locked)
    throw new Ot("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = n.clips.find((f) => f.id === t.metadata?.generationTargetClipId), d = ei(i, t.sourceRange.duration.value / c, c), m = _e(
    ae(0, c),
    l && Fn(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), u = {
    ...l ?? t,
    id: l?.id ?? `main_${i.id}`,
    name: l?.name ?? i.label,
    timelineStart: l?.timelineStart ?? ks(n, c),
    sourceRange: m,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...i, clipId: l?.id ?? `main_${i.id}` }]
  }, g = t.takes.filter((f) => f.id !== e), S = {
    ...a,
    selectedClipId: u.id,
    tracks: a.tracks.map((f) => f.id === n.id ? { ...f, clips: l ? f.clips.map((v) => v.id === u.id ? u : v) : [...f.clips, u] } : f.id !== o.id ? f : { ...f, clips: f.clips.flatMap((v) => v.id !== t.id ? [v] : g.length ? [{ ...v, takes: g, mediaRef: g[0].mediaRef }] : []) })
  };
  return zn(S, u.id, e);
}
const xc = "ovs.ae.v1";
function _c(h) {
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
function Ac(h, e) {
  const o = Un.find(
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
function Bc(h, e) {
  const o = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (o[n] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Ec(h) {
  const e = h.audioMixSpec ?? Mo(-14), o = h.voiceProfiles?.[0] ?? null;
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
function wc(h) {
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
function Nc(h) {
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
const It = 2500, En = 3e4, Dc = "bot-group-member-";
function wn(h) {
  return h.toLowerCase().startsWith(Dc);
}
function So(h) {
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
function Ve(h) {
  return !rt(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function ps(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function at(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function Qt(h, e, o) {
  return !h || !e || h === e ? !0 : wn(h) || wn(e);
}
function ze(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? $t(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class Oc {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new yc();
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
  aeHostDiagnostics = cr;
  aeSelectedTemplateId = Un[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = fa(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new ga(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Cs, this.connectorRegistry = o.connectorRegistry ?? gc(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new $r({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new ec(() => this.emit(!0));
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
    return xn(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = Dt.parse(e), i = t.id !== this.history.current.id, n = o && !i;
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
    const t = Dt.safeParse(e);
    if (!t.success || !ot(t.data).valid) return;
    const i = t.data, n = Pc(this.liveProjectBaseline, o, i), a = ot(n).valid ? n : Xn(o, i), c = this.adoptedExternalProposalIds.get(i.id), l = c?.size && a.pendingTimelineProposals?.length ? {
      ...a,
      pendingTimelineProposals: a.pendingTimelineProposals.filter(
        (u) => !c.has(u.proposalId)
      )
    } : a;
    if (this.liveProjectBaseline = i, !this.hasMeaningfulExternalSyncDiff(o, l)) {
      this.autoAdoptEligibleTimelineProposals();
      return;
    }
    const d = this.hasTimelineStructureDiff(o, l), m = as(o, l);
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
    return kc(e, this.liveProjectBaseline);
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
      progressiveEngineStatus: xn(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Bc(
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
      audioQc: Ec(e),
      syncQc: wc(e),
      botProposals: Nc(e),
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
    const t = ts.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === t.id);
    a < 0 && o.matchByContentSha256 && t.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = a < 0 ? [...n, t] : n.map(
      (d, m) => m !== a ? d : o.replaceExisting ? t : ts.parse({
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
    const t = ts.parse(e), i = va.parse(o), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((u) => u.id !== t.id),
      t
    ], c = [
      ...(n.consistencyLocks ?? []).filter((u) => u.id !== i.id),
      i
    ], l = bn(a, c, {
      clipId: n.selectedClipId ?? void 0
    }), d = l.valid ? In(l, { tier: "builtin_baseline" }) : null, m = this.allocateNextRevision();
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
    const o = Lr(e), i = [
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
    const t = Mo(e, o), i = this.allocateNextRevision();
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
    const t = ya.parse(e), i = ba.parse(o), n = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = n.nodeGraphs[0]?.id ?? null, d = rs.find(
      (P) => P.id === t.recommendedLutId
    ), m = d && !n.luts.some((P) => P.id === d.id) ? [...n.luts, d] : [...n.luts], u = m.some(
      (P) => P.id === t.recommendedLutId
    ) ? t.recommendedLutId : m[0]?.id ?? null, g = n.nodeGraphs.map((P) => ({
      ...P,
      nodes: P.nodes.map(
        (q) => q.kind === "lut_3d" ? { ...q, params: { ...q.params, lutId: u } } : q
      )
    })), S = Io[0], f = /* @__PURE__ */ new Map();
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
    const R = [...f.values()], _ = /* @__PURE__ */ new Map();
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
    const k = [..._.values()], O = Cn({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), E = [
      ...(n.voiceProfiles ?? []).filter((P) => P.id !== O.id),
      O
    ], H = Mo(i.targetLufs, {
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
    ), N = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), L = [];
    let F = 0;
    for (let P = 0; P < W; P += N)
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
          Lt.parse({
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
    }), X = bn(R, k, {
      clipId: p[0]?.id
    }), ke = X.valid ? In(X, { tier: "builtin_baseline" }) : null, Ie = this.allocateNextRevision(), D = {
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
      assetReferences: R,
      consistencyLocks: k,
      voiceProfiles: E,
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
      apply: () => D
    }), this.publishedRevision = Ie, this.playhead = D.playhead, this.selectedClipId = D.selectedClipId ?? null, this.lastCompiledReferencePack = ke, this.lastTimelineError = null, this.emit(), {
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
    const o = this.getAuthoritativeProject(), t = Io.find((D) => D.id === e.assetPackId) ?? Io[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const D of [...t.assets, ...o.assetReferences ?? []])
      c.set(D.id, D);
    const l = /* @__PURE__ */ new Map();
    for (const D of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(D.id, D);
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
    }), g = Cn({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), S = [
      ...(o.voiceProfiles ?? []).filter((D) => D.id !== g.id),
      g
    ], f = Mo(i, {
      sampleRateHz: 48e3
    }), v = e.lutId ?? o.luts[0]?.id ?? null, R = v !== null ? rs.find((D) => D.id === v) : void 0, _ = R && !o.luts.some((D) => D.id === R.id) ? [...o.luts, R] : [...o.luts], k = v !== null && _.some((D) => D.id === v) ? o.nodeGraphs.map((D) => ({
      ...D,
      nodes: D.nodes.map(
        (P) => P.kind === "lut_3d" ? { ...P, params: { ...P.params, lutId: v } } : P
      )
    })) : o.nodeGraphs, O = o.settings.fps, E = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), H = yn(E, a, 48e3), $ = Sn({
      samples: H,
      sampleRateHz: 48e3,
      fps: O
    }), p = o.tracks.map((D) => {
      if (D.kind !== "audio" || D.locked || D.clips.length === 0)
        return D;
      const P = D.clips[0];
      return {
        ...D,
        clips: [
          {
            ...P,
            beatMarkers: [...$.markers]
          },
          ...D.clips.slice(1)
        ]
      };
    }), W = e.creativeBrief.trim() || o.name;
    let N = {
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
    const L = N.tracks.find((D) => D.kind === "video");
    let F = 0;
    L && !L.locked && L.clips.length > 0 && (F = kn(N, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O))
    }).cuts.length, N = Pn(N, {
      trackId: L.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(O)),
      tier: u.tier
    }));
    const re = N.tracks.find((D) => D.kind === "subtitle"), de = N.tracks.find((D) => D.kind === "audio");
    if (re && !re.locked && re.clips[0] && de?.clips[0]) {
      const D = W.split(/[.!?。\n]+/).map((q) => q.trim()).filter((q) => q.length > 0), P = jr({
        scriptLines: D.length > 0 ? D : [W],
        audioDurationSec: E,
        fps: O,
        videoTrackId: L?.id ?? "trk_v1",
        videoClipId: L?.clips[0]?.id ?? "clip_hook",
        audioTrackId: de.id,
        audioClipId: de.clips[0].id
      });
      P.ok && (N = Fr(N, {
        trackId: re.id,
        clipId: re.clips[0].id,
        alignment: P
      }));
    }
    const ge = this.allocateNextRevision(), X = {
      ...N,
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
    const o = this.getAuthoritativeProject(), t = o.settings.fps, i = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, n = o.tracks.find((E) => E.kind === "video"), a = o.tracks.filter((E) => E.kind === "audio"), c = a[0], l = a.find((E) => E.locked), d = a.reduce(
      (E, H) => E + H.clips.reduce(($, p) => $ + p.beatMarkers.length, 0),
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
    const m = !!c?.clips.some((E) => E.beatMarkers.length > 0);
    let u = o, g = d, S = i, f = 0;
    if (!m || e.redetect) {
      const E = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), H = yn(E, i, 48e3), $ = Sn({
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
    const v = u.tracks.find((E) => E.kind === "video");
    let R = 0;
    v && !v.locked && v.clips.length > 0 && (R = kn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, u = Pn(u, {
      trackId: v.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const _ = this.allocateNextRevision(), k = {
      ...u,
      revision: _
    };
    this.history.execute({
      label: `Snap ${R} cuts to ${S} BPM beats`,
      apply: () => k
    }), this.publishedRevision = _;
    const O = {
      detectedBeats: g,
      estimatedBpm: S,
      snappedCuts: R,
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
    const o = this.getAuthoritativeProject(), t = Xt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = Io[0], n = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...i.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...i.locks], c = await this.consistencyEngine.compile({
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
    const o = fc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = vc(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[Rn];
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
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((g) => g.clips.some((S) => S.id === n))?.id ?? i.tracks.find((g) => g.kind === "video")?.id, l = await new Ur({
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
        const f = Hr(g, l.batch, {
          takeId: S
        });
        d.push(
          Gr({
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
    return Kr({
      template: e,
      hostDiscovery: _c(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof o == "string" ? Ac(o, i) : o;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        Rn,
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
    const o = this.getAuthoritativeProject(), t = Zr({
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
                aeBridgeSchemaVersion: xc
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
      if (c instanceof Ot)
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
      (o) => is(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => is(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => is(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => zn(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => Tc(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => Mc(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => Rc(t, e));
    if (o) {
      const t = Xt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => vs(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => vs(n, e, ae(i, t))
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
          throw new Ot(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new Ot(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && o.kind !== "audio")
          throw new Ot(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && o.kind === "audio")
          throw new Ot(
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
          const R = v.timelineStart.value, _ = R + v.sourceRange.duration.value;
          return R < c + a && _ > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (v) => v.id !== e ? v : {
              ...v,
              clips: v.clips.map((R) => R.timelineStart.value + R.sourceRange.duration.value > c ? {
                ...R,
                timelineStart: ae(
                  R.timelineStart.value + a,
                  i
                )
              } : R)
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
        return eo(l, e, S);
      }
    );
  }
  moveClip(e, o, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (n) => Gn(n, e, o, t, i)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (i) => To(i, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Vr(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => zr(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (i) => Wr(i, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (i) => qr(i, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const i = Ia.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
    const a = t ? jn.parse(t) : void 0, c = this.allocateNextRevision();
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
    const a = Kn.parse(o), c = Vn(a), l = Zn.parse({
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
    const n = $n.parse(o), a = this.allocateNextRevision();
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
    const n = Ca.parse(o), a = this.allocateNextRevision();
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
    const a = Sa.parse(o), c = Qr(a), l = ka.parse({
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
    const d = t !== null && !a.luts.some((u) => u.id === t) ? rs.find((u) => u.id === t) : void 0;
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
    return ys(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = tc(
      { ...t, revision: i },
      e,
      {
        ...o,
        id: n,
        provider: this.exportProvider
      }
    ), c = ys(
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
    const o = this.getAuthoritativeProject(), t = Pa(o, e);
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
          (R) => R.patchId !== n.patchId
        ), f = (g.botPresence ?? []).filter(
          (R) => R.botId !== m.botId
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
      a = Ta(o, n, {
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
      (c) => Ma.parse(c)
    ), i = o ? Ra.parse(o) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = xa.parse({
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
    const o = _a.parse(e), t = this.allocateNextRevision();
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
      schemaVersion: Aa,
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
    const o = Dt.parse(e);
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
      const R = new Set(f.clips.map((k) => k.id)), _ = v.clips.filter(
        (k) => !R.has(k.id)
      );
      return _.length === 0 ? f : {
        ...f,
        clips: [...f.clips, ..._]
      };
    }), u = Math.max(e.revision, this.publishedRevision) + 1, g = Dt.parse({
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
    const S = as(t, g);
    S && this.choreographer.startChoreography(S, void 0, !1), this.syncChoreographerLiveState(g), this.emit(), this.autoAdoptEligibleTimelineProposals();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return Ba(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Ea(o, e);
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
    }, n = wa(t, {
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
    const t = Na.parse(e), i = this.allocateNextRevision(), n = (/* @__PURE__ */ new Date()).toISOString();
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
        const R = this.getCollaborationRoom().messages.find(
          (k) => k.messageId === g.messageId
        ), _ = R?.turnTrace?.actionExecution;
        if (R && _?.pendingActions && We(_) && !this.isConvergedBatchSettled(
          this.getAuthoritativeProject(),
          this.collectConvergedBatchKeys(c, _.batchKey),
          R
        ) && (!_.pendingActions.some(
          (O) => O.type === "import_local_media"
        ) || o?.importMedia || o?.prepareMedia))
          try {
            await this.applyChatActions(
              R,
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
            const R = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((H) => H.messageId === m.messageId) ?? m, k = _.turnTrace?.actionExecution ?? u, O = v ? (k.pendingMediaAuthorizations ?? []).filter((H) => H.requestId !== d.requestId) : k.pendingMediaAuthorizations ?? [], E = (k.pendingActions?.length ?? 0) + O.length;
            this.commitChatActions(R, _, {
              ...k,
              pendingMediaAuthorizations: O,
              proposalCount: E,
              skippedCount: k.skippedCount + 1,
              warnings: [.../* @__PURE__ */ new Set([...k.warnings ?? [], f])],
              status: k.appliedCount > 0 ? "applied" : E > 0 ? "proposed" : "skipped"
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
              const R = this.getAuthoritativeProject(), _ = this.findConvergedCollaborationMessage(m.messageId, m.turnTrace?.turnId) ?? R.collaborationRoom?.messages.find((p) => p.messageId === m.messageId) ?? m, k = _.turnTrace?.actionExecution ?? u;
              if (!k.pendingMediaAuthorizations?.some((p) => p.requestId === d.requestId))
                continue;
              const O = ls(
                R,
                [{ action: { ...g, filePath: f.filePath }, media: v.media }],
                d.requestId
              ), E = ot(O.project);
              if (!O.appliedCount || !E.valid) {
                S(
                  O.warnings[0] ?? E.issues[0]?.message ?? "无法插入目标轨道。",
                  !0
                );
                continue;
              }
              const H = (k.pendingMediaAuthorizations ?? []).filter(
                (p) => p.requestId !== d.requestId
              ), $ = (k.pendingActions?.length ?? 0) + H.length;
              this.commitChatActions(O.project, _, {
                ...k,
                pendingMediaAuthorizations: H,
                proposalCount: $,
                appliedCount: k.appliedCount + O.appliedCount,
                summaryZh: O.summaryZh,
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, mn(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = Da.parse({
      ...o.budgetGuard ?? Oa,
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
    const o = this.getAuthoritativeProject(), t = $a.parse({
      ...o.modelPoolConfig ?? gs,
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
    const t = this.getAuthoritativeProject().modelPoolConfig ?? gs;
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
      (n) => La({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = ja.parse({
      ...o.autoApprovePolicy ?? Fa,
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
    const o = this.getAuthoritativeProject(), t = Ua(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = Dt.parse({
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
    const o = this.getAuthoritativeProject(), t = gn(o, e), i = (/* @__PURE__ */ new Date()).toISOString();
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
    }, l = gn(a, {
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
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Ha(i, t, {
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
            mn(u.costLedger)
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
        fingerprintSha256: os({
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
        fingerprintSha256: os({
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
        fingerprintSha256: os({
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
    ), n = i && e.length === 1 ? Ga(t, i, e[0], o) : Ka(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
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
    const o = this.getAuthoritativeProject(), t = Za(o, e);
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
    const o = this.getAuthoritativeProject(), t = Va(o, e);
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
    const o = za.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((m) => m.decisionId === o.decisionId), a = n >= 0 ? i.map((m, u) => u === n ? o : m) : [...i, o], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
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
    const a = So(o.turnTrace?.actionExecution?.pendingActions);
    if (a) return a;
    if (o.senderType === "bot")
      return So(vo(o.content).actions);
  }
  findMatchingTerminalHistoryForOptimistic(e, o, t, i = !1) {
    if (!Ve(t) || t.senderType !== "bot")
      return;
    const n = t.turnTrace?.startedAtMs ?? (Date.parse(t.createdAtIso) || 0), a = at(t), c = t.turnTrace?.turnId, l = this.pairedTerminalHistoryIds.get(e), d = i ? yo(
      t.senderType,
      t.senderId,
      vo(t.content).displayText || t.content
    ) : void 0, m = o.filter((u) => {
      if (u.messageId === t.messageId || l?.has(u.messageId) || u.senderType !== "bot" || u.senderId !== t.senderId || rt(u) || Ve(u) || !ps(u)) return !1;
      const g = u.turnTrace?.turnId;
      if (!!(g && !g.startsWith("side_") && !g.startsWith("msg_orca_history_"))) {
        if (g !== c) return !1;
      } else if (!Qt(a, at(u)) || i && d && yo(
        u.senderType,
        u.senderId,
        vo(u.content).displayText || u.content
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
      if (Ve(u) && u.turnTrace?.state === "working") {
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
            fromBatchKey: ze(u),
            toBatchKey: ze(g)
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
      (y) => y.clips.map((w) => w.mediaRef.uri)
    ), a = (y) => y.messageId.startsWith("msg_orca_history_") || !!y.turnTrace?.turnId?.startsWith("msg_orca_history_"), c = (y) => {
      if (this.pairedTerminalHistoryIds.get(t.id)?.has(y.messageId))
        return !0;
      if (y.senderType !== "bot" || !y.content.trim()) return !1;
      const w = y.turnTrace?.state;
      if (!(w === void 0 || w === "done" || w === "blocked" || w === "interrupted")) return !1;
      const U = at(y), Q = Date.parse(y.createdAtIso) || 0, V = y.turnTrace?.turnId, ce = !!(V && !V.startsWith("side_") && !V.startsWith("msg_orca_history_"));
      return i.messages.some((Y) => {
        if (Y.senderType !== "bot" || Y.senderId !== y.senderId || !Ve(Y)) return !1;
        const ue = at(Y), se = Y.turnTrace?.startedAtMs ?? (Date.parse(Y.createdAtIso) || 0);
        if (Y.turnTrace?.state === "working")
          return ce ? V === Y.turnTrace?.turnId : Qt(ue, U) && se <= Q + It;
        if (Y.turnTrace?.state === "done") {
          const K = Y.turnTrace.completedAtMs ?? (Date.parse(Y.createdAtIso) || se);
          return Qt(ue, U) && se <= Q + It && Q <= K + En;
        }
        return !1;
      });
    }, l = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (const y of e) {
      y.turnTrace?.turnId && l.set(y.messageId, y.turnTrace.turnId);
      const w = y.senderType === "bot" ? "assistant" : y.senderType, j = w === "assistant" ? ss(w, y.content) : null, U = !!(y.readOnlySideChat || y.turnTrace?.turnId?.startsWith("side_")), Q = !a(y) || c(y), V = !U && Q && j && j.actions.length === 0 && j.warnings.length === 0 ? ns(j.content, {
        permissionMode: t.permissionMode,
        existingUris: n
      }) : [], ce = y.turnTrace?.actionExecution?.pendingActions?.length ? y.turnTrace.actionExecution.pendingActions : j?.actions.length ? j.actions : V, Y = So(ce);
      Y && d.set(y.messageId, Y);
    }
    const m = e.flatMap(({ turnTrace: y, ...w }) => {
      const j = w.senderType === "bot" ? "assistant" : w.senderType, U = w.orcaChatId ?? y?.orcaChatId, Q = U ? { orcaChatId: U } : {}, V = {
        ...U ? { orcaChatId: U } : {},
        ...y?.orcaChatEnvironment ? { orcaChatEnvironment: y.orcaChatEnvironment } : {}
      };
      if (!!(w.readOnlySideChat || y?.turnId?.startsWith("side_"))) {
        const K = ss(j, w.content)?.content?.trim();
        if (!K) return [];
        const ie = y ? {
          turnId: y.turnId,
          state: y.state,
          toolCalls: y.toolCalls,
          ...V
        } : void 0;
        return [bt.parse({
          ...w,
          ...Q,
          readOnlySideChat: !0,
          content: K,
          ...ie ? { turnTrace: ie } : {}
        })];
      }
      if (j === "assistant" && o?.proposeActions) {
        const se = ss(j, w.content), K = y?.actionExecution?.pendingActions ?? se?.actions ?? [], ie = y?.actionExecution?.warnings ?? se?.warnings ?? [], Se = { ...w, turnTrace: y }, we = !a(Se) || c(Se), qe = se && we && K.length === 0 && ie.length === 0 ? ns(se.content, {
          permissionMode: t.permissionMode,
          existingUris: n
        }) : [], Qe = K.length > 0 ? K : qe;
        if (se && (Qe.length || ie.length)) {
          const De = {
            batchKey: $t(w.messageId, w.messageId),
            appliedCount: 0,
            skippedCount: ie.length,
            proposalCount: Qe.length,
            summaryZh: Qe.length ? "待确认提案" : "未应用时间轴动作",
            status: Qe.length ? "proposed" : "skipped",
            warnings: ie,
            pendingActions: Qe
          };
          return [bt.parse({
            ...w,
            ...Q,
            roomMessageId: se.roomMessageId ?? w.roomMessageId,
            content: se.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: y?.turnId ?? w.messageId,
              state: y?.state ?? "done",
              toolCalls: y?.toolCalls ?? [],
              ...V,
              actionExecution: De
            }
          })];
        }
      }
      const Y = Wa(j, w.content);
      if (!Y) return [];
      const ue = !!(y && (U || y.state === "working"));
      return [bt.parse({
        ...w,
        ...Q,
        ...Y,
        ...ue ? { turnTrace: { ...y, ...V } } : {}
      })];
    });
    if (m.length === 0) return;
    const u = this.getAuthoritativeProject(), g = u.id, S = this.projectLoadEpoch, f = this.getCollaborationRoom(), v = (y) => {
      const w = this.getMessageActionPayload(g, y, d);
      return yo(
        y.senderType,
        y.senderId,
        w ? JSON.stringify([y.content, w]) : y.content
      );
    }, R = ({ senderType: y, senderId: w, content: j }) => yo(y, w, j), _ = ({ senderType: y, senderId: w, roomMessageId: j }) => j && `${y}:${w}:${j.toLowerCase()}`, k = new Map(m.map((y) => [y.messageId, y])), O = new Map(f.messages.map((y) => [y.messageId, y])), E = f.messages.filter((y) => y.turnTrace?.state !== "working"), H = new Set(E.map(_)), $ = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), L = (y, w, j) => {
      const U = y.get(w);
      U ? U.push(j) : y.set(w, [j]);
    };
    for (const y of E) {
      const w = v(y), j = R(y);
      if (L($, w, y), L(p, j, y), !y.roomMessageId || y.readOnlySideChat) {
        const U = !!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, y, d));
        U || L(W, w, y), (y.readOnlySideChat || !U) && L(N, j, y);
      }
    }
    const F = (y, w) => {
      if (w.senderType !== "bot" || !w.content.trim() || w.senderId !== y.senderId) return !1;
      const j = at(y), U = at(w), Q = y.turnTrace?.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), V = Date.parse(w.createdAtIso) || 0, ce = rt(w), Y = ps(w);
      if (Ve(y)) {
        if (!Y || ce && (!j || U !== j)) return !1;
        const se = w.messageId.startsWith("vg_bot_") ? w.messageId.slice(7) : void 0, K = w.turnTrace?.turnId ?? l.get(w.messageId) ?? se;
        return K && !K.startsWith("side_") && !K.startsWith("msg_orca_history_") ? K === y.turnTrace?.turnId : Qt(j, U) && Q <= V + It;
      }
      if (ce) {
        if (!Y && w.turnTrace?.state !== "working") return !1;
        const se = !!(w.turnTrace?.turnId && w.turnTrace.turnId === y.turnTrace?.turnId);
        return (j && U ? j === U : !j && !U || se) && Q <= V + It;
      }
      return Y ? (!!(j && U) && j === U || R(w) === R(y)) && Q <= V + It : !1;
    }, re = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Set(), ge = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set(), Ie = [], D = [];
    for (const y of m) {
      const w = O.get(y.messageId);
      if (w && w.turnTrace?.state !== "working") {
        X.add(y.messageId);
        continue;
      }
      const j = _(y);
      if (j && H.has(j)) {
        X.add(y.messageId);
        continue;
      }
      const U = Date.parse(y.createdAtIso) || 0, Q = v(y), V = R(y), ce = this.getMessageActionPayload(g, y, d), Y = j ? [
        ...W.get(Q) ?? [],
        ...ce ? [] : N.get(V) ?? []
      ] : [
        ...$.get(Q) ?? [],
        ...y.readOnlySideChat ? p.get(V) ?? [] : []
      ];
      if (Y.length > 0) {
        const K = f.messages.find((ie) => {
          if (ie.senderType !== "bot" || ie.turnTrace?.state !== "working" || k.has(ie.messageId) || ke.has(ie.messageId) || !Ve(ie) && !rt(ie) || !F(ie, y)) return !1;
          const Se = ie.turnTrace.startedAtMs ?? (Date.parse(ie.createdAtIso) || 0);
          return U < Se ? !1 : Y.every((we) => {
            const qe = we.turnTrace?.completedAtMs ?? (Date.parse(we.createdAtIso) || 0);
            return qe < Se && U > qe || this.isTerminalHistoryMessagePaired(g, we.messageId);
          });
        });
        if (!K) {
          X.add(y.messageId);
          continue;
        }
        ke.add(K.messageId);
      }
      if (!ps(y) || rt(y)) continue;
      const ue = at(y), se = E.find((K) => {
        if (K.senderType !== "bot" || K.senderId !== y.senderId || rt(K) || K.turnTrace?.state !== "done" || !Ve(K) || K.roomMessageId && y.roomMessageId && K.roomMessageId.toLowerCase() !== y.roomMessageId.toLowerCase() || this.getMessageActionPayload(g, K, d) !== ce) return !1;
        const Se = at(K), we = K.turnTrace.startedAtMs ?? (Date.parse(K.createdAtIso) || 0), qe = K.turnTrace.completedAtMs ?? (Date.parse(K.createdAtIso) || we);
        return R(K) !== V || !Qt(Se, ue) || we > U + It || U > qe + En ? !1 : !f.messages.some((Ne) => {
          if (Ne.senderType !== "bot" || Ne.turnTrace?.state !== "working" || k.has(Ne.messageId) || !Ve(Ne) && !rt(Ne)) return !1;
          const De = Ne.turnTrace.startedAtMs ?? (Date.parse(Ne.createdAtIso) || 0);
          return De > qe && U >= De && F(Ne, y);
        });
      });
      if (se) {
        ge.add(y.messageId), X.add(y.messageId), this.markTerminalHistoryPaired(g, y.messageId);
        const K = ze(se), ie = ze(y);
        D.push({
          fromId: y.messageId,
          fromTurnId: y.turnTrace?.turnId,
          toId: se.messageId,
          toTurnId: se.turnTrace?.turnId,
          fromBatchKey: ie,
          toBatchKey: K
        }), this.isConvergedBatchSettled(u, [K], se) && Ie.push(ie);
      }
    }
    const P = /* @__PURE__ */ new Set();
    for (const y of f.messages) {
      if (y.senderType !== "bot" || y.turnTrace?.state !== "working" || k.has(y.messageId)) continue;
      const w = Ve(y);
      if (!rt(y) && !w) continue;
      const j = y.turnTrace.startedAtMs ?? (Date.parse(y.createdAtIso) || 0), U = m.filter((V) => {
        if (X.has(V.messageId)) return !1;
        if (w) {
          const ce = V.turnTrace?.turnId ?? l.get(V.messageId);
          if (!!!(ce && !ce.startsWith("side_") && !ce.startsWith("msg_orca_history_")) && P.has(V.messageId))
            return !1;
        }
        return F(y, V);
      }), Q = U.find((V) => (Date.parse(V.createdAtIso) || 0) >= j) ?? U[0];
      Q && (re.add(y.messageId), de.add(Q.messageId), this.markTerminalHistoryPaired(g, Q.messageId), w && P.add(Q.messageId), D.push({
        fromId: y.messageId,
        fromTurnId: y.turnTrace?.turnId,
        toId: Q.messageId,
        toTurnId: Q.turnTrace?.turnId,
        fromBatchKey: ze(y),
        toBatchKey: ze(Q)
      }));
    }
    this.recordConvergedLinks(g, D);
    const q = re.size > 0 ? f.messages.filter((y) => !re.has(y.messageId)) : f.messages, Te = new Map(q.map((y) => [y.messageId, y])), Me = new Set(q.map(({ messageId: y }) => y)), Pe = new Set(q.map(_)), Ue = new Set(q.map(v)), Ee = new Set(q.map(R)), Ae = new Set(
      q.flatMap((y) => {
        if (y.roomMessageId && !y.readOnlySideChat) return [];
        if (!!(y.turnTrace?.actionExecution?.appliedCount && !this.getMessageActionPayload(g, y, d)) && !y.readOnlySideChat) return [];
        const j = [v(y)];
        return y.readOnlySideChat && j.push(R(y)), j;
      })
    ), ye = /* @__PURE__ */ new Map(), lt = m.filter((y) => {
      if (ge.has(y.messageId)) return !1;
      const w = Te.get(y.messageId);
      if (w)
        return (w.turnTrace?.state !== y.turnTrace?.state || w.content !== y.content || w.orcaChatId !== y.orcaChatId) && ye.set(y.messageId, y), !1;
      const j = _(y), U = v(y), Q = R(y), V = !!this.getMessageActionPayload(g, y, d), ce = de.has(y.messageId);
      return Me.has(y.messageId) || j && Pe.has(j) || !ce && (j ? Ae.has(U) || !V && Ae.has(Q) : Ue.has(U) || y.readOnlySideChat && Ee.has(Q)) ? !1 : (Me.add(y.messageId), Pe.add(j), Ue.add(U), Ee.add(Q), (!j || y.readOnlySideChat) && (Ae.add(U), y.readOnlySideChat && Ae.add(Q)), !0);
    });
    for (const y of [...lt, ...ye.values()])
      this.recordMessageActionPayload(
        g,
        y.messageId,
        this.getMessageActionPayload(g, y, d)
      );
    if (lt.length || ye.size > 0 || re.size > 0 || Ie.length > 0) {
      const y = this.allocateNextRevision(), w = (/* @__PURE__ */ new Date()).toISOString();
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
          updatedAt: w,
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
    for (const { messageId: y, turnTrace: w, readOnlySideChat: j } of m) {
      if (!St()) break;
      if (j || w?.turnId?.startsWith("side_") || !We(w?.actionExecution)) continue;
      const Q = this.getCollaborationRoom().messages.find((Se) => Se.messageId === y);
      if (!Q) continue;
      const V = Q.turnTrace?.actionExecution;
      if (!We(V) || this.isConvergedBatchSettled(
        this.getAuthoritativeProject(),
        this.collectConvergedBatchKeys(g, V?.batchKey ?? "", ze(Q)),
        Q
      )) continue;
      const ce = !!V?.pendingActions?.some(({ type: Se }) => Se === "import_local_media"), Y = y.startsWith("msg_orca_history_") || !!w?.turnId?.startsWith("msg_orca_history_"), ue = de.has(y) || !!this.pairedTerminalHistoryIds.get(g)?.has(y), se = Y && !ue;
      if (se && !ce)
        continue;
      const K = se ? V.pendingActions.filter(({ type: Se }) => Se === "import_local_media") : V.pendingActions, ie = !se && (ce ? !!o.importMedia : !0) && (o.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        Q,
        V,
        K,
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
    !n && Ve(e) && !i.collaborationRoom?.messages.some(($) => $.messageId === e.messageId) && (n = this.findMatchingTerminalHistoryForOptimistic(
      i.id,
      i.collaborationRoom?.messages ?? [],
      e,
      !0
    ), n && this.markTerminalHistoryPaired(i.id, n.messageId));
    const a = !!(n && n.messageId !== e.messageId), c = $t(e.turnTrace.turnId, e.messageId), l = n ? ze(n) : void 0;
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
    const { displayText: m, actions: u, warnings: g } = vo(e.content), S = u.length === 0 && g.length === 0 ? ns(m, {
      permissionMode: i.permissionMode,
      existingUris: i.tracks.flatMap(($) => $.clips.map((p) => p.mediaRef.uri))
    }) : u, f = So(S);
    if (!S.length && !g.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = a && l ? l : c, R = i.permissionMode === "plan_only", _ = R ? S : S.filter(($) => $.type === "propose_ai_generation"), k = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: g.length,
      proposalCount: _.length,
      summaryZh: _.length ? "待确认提案" : "未应用时间轴动作",
      status: _.length ? "proposed" : "skipped",
      warnings: g,
      pendingActions: _
    }, O = a && n ? n : e, E = O.turnTrace ?? e.turnTrace, H = {
      ...O,
      content: m || (a ? O.content : "已收到时间轴动作。"),
      turnTrace: {
        ...E,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : E.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: k
      }
    };
    return this.recordMessageActionPayload(i.id, H.messageId, f), a && this.recordMessageActionPayload(i.id, e.messageId, f), !R || t ? this.applyChatActions(H, k, S, o, t, R) : (this.commitChatActions(i, H, k), !0);
  }
  async adoptChatActions(e, o, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && We(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, o, t);
  }
  async applySinglePendingMedia(e, o, t, i, n, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((X) => X.messageId === e), m = d?.turnTrace?.actionExecution, u = m?.pendingMediaAuthorizations?.find((X) => X.requestId === o);
    if (!d || !m || !u) return { succeeded: !1 };
    const { filePath: g, targetTrack: S, startFrame: f, startSec: v, title: R, replaceTrack: _, parentDir: k } = u, O = {
      type: "import_local_media",
      filePath: g,
      targetTrack: S,
      startFrame: f,
      startSec: v,
      title: R,
      ..._ !== void 0 ? { replaceTrack: _ } : {}
    }, E = async (X, ke) => {
      const Ie = this.getAuthoritativeProject(), D = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Ie.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? d, P = D.turnTrace?.actionExecution ?? m, q = ke ? await _n([O], n, P.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const Te = this.getAuthoritativeProject(), Me = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? Te.collaborationRoom?.messages.find((ye) => ye.messageId === e) ?? D, Pe = Me.turnTrace?.actionExecution ?? P;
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
    }, H = Cc(l, u);
    if (H) return await E(H);
    const $ = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!$.ok) return await E($.error, $.refresh);
    const p = this.getAuthoritativeProject(), W = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId) ?? p.collaborationRoom?.messages.find((X) => X.messageId === e) ?? d, N = W.turnTrace?.actionExecution ?? m;
    if (!N.pendingMediaAuthorizations?.some((X) => X.requestId === o))
      return { succeeded: !1 };
    const L = ls(p, [{ action: O, media: $.media }], o), F = ot(L.project);
    if (!L.appliedCount || !F.valid)
      return await E(L.warnings[0] ?? F.issues[0]?.message ?? "无法插入目标轨道。");
    const re = (N.pendingMediaAuthorizations ?? []).filter((X) => X.requestId !== o), de = (N.pendingActions?.length ?? 0) + re.length;
    let ge;
    return this.commitChatActions(L.project, W, {
      ...N,
      pendingMediaAuthorizations: re,
      proposalCount: de,
      appliedCount: N.appliedCount + L.appliedCount,
      summaryZh: L.summaryZh,
      status: "applied"
    }, () => {
      const X = i({ requestId: o, authorizeDirectory: t });
      return X.ok ? !0 : (ge = X, !1);
    }), ge ? await E(ge.error, ge.refresh) : { succeeded: !0, parentDir: k };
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
      const R = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], _ = (E) => {
        const H = E.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return H.length > 1 ? H.replace(/\/+$/, "") : H;
      }, k = _(f.parentDir), O = R.filter((E) => E.requestId !== o && _(E.parentDir) === k).map((E) => E.requestId);
      for (const E of O) {
        if (!S()) break;
        const H = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(H, E, !1, i, n, a, S);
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
        const O = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId)?.messageId ?? e;
        await this.applySinglePendingMedia(O, k, o, t, i, n, f);
      }
      if (!f()) return;
      const R = this.findConvergedCollaborationMessage(e, d.turnTrace?.turnId), _ = R?.turnTrace?.actionExecution;
      R && _ && _.pendingActions && We(_) && await this.applyChatActionsUnlocked(R, _, _.pendingActions, a, i, !1, f);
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
      $t(o.turnTrace?.turnId ?? o.messageId, o.messageId),
      i ? ze(i) : void 0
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
      $t(e.turnTrace?.turnId ?? e.messageId, e.messageId),
      i ? ze(i) : void 0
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
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: m, pending: u, warnings: g } = await _n(t, n, o.batchKey);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    if (this.resolvePostAwaitChatActionTarget(e, o).settled) return !0;
    const { edits: f, warnings: v } = a ? { edits: [], warnings: [] } : await bc(m, i);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const R = this.resolvePostAwaitChatActionTarget(e, o);
    if (R.settled) return !0;
    const { current: _, canonical: k } = R;
    if (!k && this.convergedMessageTargets.get(_.id)?.has(e.messageId))
      return !0;
    const O = !!(k && k.messageId !== e.messageId), E = k?.turnTrace?.actionExecution ?? o, H = k ? O ? {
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
        actionExecution: E
      } : e.turnTrace ? {
        ...e.turnTrace,
        state: "done",
        actionExecution: E
      } : void 0
    } : {
      ...k,
      ...e,
      turnTrace: e.turnTrace ? {
        ...k.turnTrace ?? {},
        ...e.turnTrace,
        actionExecution: k.turnTrace?.actionExecution ?? e.turnTrace.actionExecution
      } : k.turnTrace
    } : e, $ = ls(_, f, E.batchKey), p = a ? m : m.filter((F) => F.type === "propose_ai_generation"), W = [...E.pendingMediaAuthorizations ?? [], ...u], N = p.length + W.length, L = E.appliedCount + $.appliedCount;
    return this.commitChatActions($.project, H, {
      ...E,
      appliedCount: L,
      proposalCount: N,
      pendingActions: p,
      pendingMediaAuthorizations: W,
      skippedCount: E.skippedCount + g.length + v.length + $.skippedCount,
      warnings: [...E.warnings ?? [], ...g, ...v, ...$.warnings],
      summaryZh: $.appliedCount ? $.summaryZh : L ? E.summaryZh : N ? "待确认提案" : "未应用时间轴动作",
      status: L ? "applied" : N ? "proposed" : "skipped"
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
        warnings: [...t.warnings ?? [], ...v.issues.map(({ code: R, message: _ }) => `${R}: ${_}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), m = !We(t) && !t.pendingMediaAuthorizations?.length ? this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      $t(o.turnTrace?.turnId ?? o.messageId, o.messageId)
    ) : [t.batchKey], u = (v, R) => {
      if (v.id !== e.id) return v;
      const _ = v.collaborationRoom ?? { ...a, messages: [] }, k = { ...o, turnTrace: { ...o.turnTrace, actionExecution: R } };
      return {
        ...v,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ..._,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([..._.executedActionBatchKeys ?? [], ...m])],
          messages: _.messages.some((O) => O.messageId === o.messageId) ? _.messages.map((O) => O.messageId === o.messageId ? k : O) : [..._.messages, k]
        }
      };
    }, g = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, S = u(n, g), f = Dt.parse(u(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(f), this.history.patchSnapshots((v) => u(v, g)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => f }, S), this.publishedRevision = c, this.selectedClipId = f.selectedClipId ?? null, this.playhead = { ...f.playhead }, t.status === "applied") {
        const v = as(n, f);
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
    ), i = fs(e.content), n = Po(i), a = n ? ct() : this.getCollaborationRoom(t), c = !n && a.roomMode === "local_builtin_studio", l = qa(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), m = e.sourceCarrier ?? "desktop-standalone", u = `msg_u_${ms(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, g = bt.parse({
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
      const N = c ? Qa : "消息未发送，请通过 Orca 对话连接发送。", L = {
        messageId: `${u}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: N,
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
        summaryZh: N
      };
    }
    const S = l.routedToBotIds[0], v = t.find((N) => N.botId === S)?.displayName ?? "分镜导演", R = Date.now();
    let _, k = "", O = "ovs.timeline.inspect", E = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const N = this.runDemoCostApprovalScenario();
      O = "ovs_plan_execution", E = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}`, k = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${N.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const N = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), L = l.slashCommand === "/grade" ? N || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? N || "副歌重拍再卡紧一点" : N || "优化当前片段节奏与画面表现", F = this.dispatchNaturalLanguageInstruction(L);
      _ = F.patch?.patchId, O = F.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", E = F.summaryZh, k = F.summaryZh;
    }
    const H = Math.max(4, Date.now() - R), $ = `msg_b_${ms(`${u}:${S}:${d}`).slice(0, 10)}`, p = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, W = bt.parse({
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
            toolName: O,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: p,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: H,
            status: "succeeded",
            outputSummary: E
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
    return lr(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return dr(e, this.getAuthoritativeProject());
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
function Nn(h, e) {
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
async function Dn(h, e, o) {
  const t = e?.turnTrace?.actionExecution;
  e && t && We(t) && h.getSnapshot().project.permissionMode !== "plan_only" && await h.adoptChatActions(
    e.messageId,
    o?.importActionLocalMedia,
    o?.prepareChatMedia
  );
}
function $c(h, e, o, t) {
  const i = Math.max(1, o), n = Math.max(1, Math.floor(t)), a = Math.max(0, Math.floor(h)) % n, c = Math.max(0, Math.floor(Math.max(0, e) / 1e3 * i));
  return (a + c) % n;
}
async function Lc(h) {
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
      statusMessage: Ro(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: Ro(l)
    };
  }
}
const ko = 10 * 6e4, jc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, hs = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Xa,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function On({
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
  initialOrcaHostProbe: R = null,
  initialDiscoveredBots: _ = null,
  initialRoomMessages: k,
  initialVirtualGroupRelayStatus: O = null,
  initialTheme: E = "dark",
  botClockNowMs: H
} = {}) {
  const $ = T.useMemo(
    () => Ja(o),
    [o]
  ), p = T.useMemo(
    () => h ?? new Oc(),
    [h]
  ), W = T.useRef(null), [N, L] = T.useState(
    () => p.getSnapshot()
  ), [F, re] = T.useState(t), [de, ge] = T.useState(E), [X, ke] = T.useState(
    a
  ), [Ie, D] = T.useState(0), P = oc(W, {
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
  ), [y, w] = T.useState(null), [j, U] = T.useState("info"), [Q, V] = T.useState(null), [ce, Y] = T.useState(
    u
  ), [ue, se] = T.useState(g), [K, ie] = T.useState(S), [Se, we] = T.useState(() => f ?? []), [qe, Qe] = T.useState(!1), [Ne, De] = T.useState(!1), [xo, ti] = T.useState(null), Ft = T.useRef(0), Je = T.useRef(/* @__PURE__ */ new Set()), [Ps, to] = T.useState(
    () => /* @__PURE__ */ new Set()
  ), _o = e?.onProviderNeedsMeCard;
  T.useEffect(() => {
    if (!_o) return;
    const s = _o((r) => {
      p.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [_o, p]);
  const Ao = e?.onVaultBalanceUpdated;
  T.useEffect(() => {
    if (!Ao) return;
    const s = Ao((r) => {
      ho((b) => {
        const I = b.find((M) => M.providerId === r.providerId);
        if (I?.lastBalance && Date.parse(I.lastBalance.checkedAtIso) > Date.parse(r.balance.checkedAtIso))
          return b;
        const C = r.record ?? (I ? { ...I, lastBalance: r.balance } : null);
        return C ? [...b.filter((M) => M.providerId !== r.providerId), C] : b;
      });
    });
    return () => {
      s?.();
    };
  }, [Ao]);
  const oi = T.useCallback(
    (s) => {
      p.upsertPendingNeedsMeCard(s);
    },
    [p]
  ), si = T.useCallback(
    (s) => {
      p.removePendingNeedsMeCard(s);
    },
    [p]
  ), oo = (s) => {
    Ft.current++, ti(s);
  }, [ni, He] = T.useState(null), [ii, Xe] = T.useState("info"), [ai, Bo] = T.useState(!1), [ri, Eo] = T.useState(!1), [ci, Ge] = T.useState(null), [Ts, wo] = T.useState(() => p.getSnapshot().project.linkedGroupLabel ?? null), [Ms, Rs] = T.useState(), kt = T.useRef(), [li, di] = T.useState(
    null
  );
  T.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && di(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [ui, pi] = T.useState(null), [No, xs] = T.useState({}), [hi, mi] = T.useState([]), [Oe, gi] = T.useState("local"), [Do, Oo] = T.useState([]), [fi, _s] = T.useState(!1), [$o, so] = T.useState([]), [vi, As] = T.useState(!1), [Ye, Lo] = T.useState(null), [dt, Pt] = T.useState(null), [Ut, Tt] = T.useState(null), [yi, Mt] = T.useState(!1), [bi, no] = T.useState([]), [Ii, io] = T.useState({}), [Ci, Bs] = T.useState(!1), [ao, Si] = T.useState(!1), [ki, jo] = T.useState(!1), [Pi, Es] = T.useState("soul"), [Ti, ws] = T.useState(null), [Fo, ro] = T.useState(O), Ke = T.useRef(0), Ns = T.useRef(null), $e = T.useRef(/* @__PURE__ */ new Map()), co = T.useRef(() => {
  });
  T.useEffect(() => {
    const s = Ns.current;
    s !== null && (s.projectId !== N.project.id || s.epoch !== N.projectChatEpoch || s.store !== p) && (Ke.current += 1, ro(null)), Ns.current = {
      projectId: N.project.id,
      epoch: N.projectChatEpoch,
      store: p
    };
    const r = $e.current;
    return () => {
      r.clear(), $e.current = /* @__PURE__ */ new Map();
    };
  }, [N.project.id, N.projectChatEpoch, p]);
  const [Mi, Ri] = T.useState([]), [pe, lo] = T.useState(
    () => _ && _.length > 0 ? _ : Ct(
      p.getSnapshot().project.defaultResponderBotId
    )
  ), [xi, Ds] = T.useState(
    void 0
  ), [Uo, Ho] = T.useState(
    i
  ), [Rt, uo] = T.useState(
    n
  ), [_i, Ai] = T.useState(null), [Bi, Os] = T.useState("otio"), [xt, Ei] = T.useState(!1), [Ze, Le] = T.useState(
    d
  ), [wi, Ni] = T.useState(50), [ut, et] = T.useState(null), [Ht, pt] = T.useState(null), [Go, po] = T.useState(!1), [Ko, $s] = T.useState(!1), [Di, ho] = T.useState([]), [Ls, js] = T.useState(!1), [Oi, Zo] = T.useState({}), [Fs, Us] = T.useState(), _t = T.useRef(!1);
  T.useEffect(() => {
    if (Rt) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && $s(r);
    }).catch(() => {
      s && $s(!1);
    }), () => {
      s = !1;
    };
  }, [e, Rt]);
  const Vo = T.useCallback(
    async (s) => {
      if (!e?.fetchVaultProviderBalance) return;
      const r = await e.fetchVaultProviderBalance(s), b = r.lastBalance ?? r.balance;
      ho((I) => {
        const C = I.find((x) => x.providerId === s), M = r.record ?? (C ? { ...C, lastBalance: b } : null);
        return M ? [...I.filter((x) => x.providerId !== s), M] : I;
      });
    },
    [e]
  ), [$i, Hs] = T.useState(!1), [Li, ee] = T.useState(null), [ji, le] = T.useState(null), [je, ht] = T.useState(
    R
  ), [Gs, st] = T.useState(!1), [fe, mt] = T.useState(
    () => p.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Fi, Ui] = T.useState(null), [Hi, At] = T.useState(null), [Gi, mo] = T.useState(!1), [Ki, gt] = T.useState(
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
    const r = e.subscribeProjectSync((C) => {
      p.mergeExternalProjectDocument(C);
    }), b = e.subscribeProjectFileChanges?.((C) => {
      C.filePath && mt(C.filePath), C.project ? (C.liveSession ? p.applyLiveProjectDocument(C.project) : p.mergeExternalProjectDocument(C.project), At(`已同步外部更新：${C.filePath.split(/[/\\]/).pop()}`)) : C.error && p.setOrcaConnection({
        liveSyncPhase: C.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: C.error
      }, !1);
    }), I = e.onThemeChange((C) => {
      ge(C);
    });
    return e.discoverStudioBots && !_ ? (st(!0), e.discoverStudioBots({ activeProjectPath: fe }).then((C) => {
      if (!s) return;
      kt.current = C.groupBindingSignature;
      const M = Array.isArray(C?.discoveredBots) ? C.discoveredBots : [];
      ht(C), lo(M), Ds(C?.probeDurationMs), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!C?.runtimeReachable,
        connectedBotNames: M.filter(fn).map((x) => x.botId)
      }, !1), p.syncDiscoveredStudioBots(M);
    }).catch(() => {
      s && ht(hs);
    }).finally(() => {
      s && st(!1);
    })) : e.probeOrcaHost && !R && (st(!0), e.probeOrcaHost().then((C) => {
      s && (ht(C), p.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: C.runtimeReachable
      }, !1));
    }).catch(() => {
      s && ht(hs);
    }).finally(() => {
      s && st(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((C) => {
      s && (Ui(C), C.boundProjectPath && mt(C.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), b?.(), I();
    };
  }, [e, p, R]), T.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && je?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && mi(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && je?.runtimeReachable ? (_s(!0), e.listInstalledAgentEngines({ environmentId: Oe }).then((r) => {
      !s || !Array.isArray(r) || (Oo(r), r.length > 0 && Lo(
        (b) => b && r.some((I) => I.agentId === b) ? b : r.find((I) => I.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && Oo([]);
    }).finally(() => {
      s && _s(!1);
    })) : je?.runtimeReachable || (Oo([]), so([])), () => {
      s = !1;
    };
  }, [e, je?.runtimeReachable, Oe]), T.useEffect(() => {
    if (!e?.listAgentEngineModels || !je?.runtimeReachable || !Ye) {
      so([]);
      return;
    }
    let s = !0;
    return As(!0), e.listAgentEngineModels({
      environmentId: Oe,
      agentId: Ye
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      so(r);
      const b = r.find((I) => I.modelId === dt) ?? r.find((I) => I.isDefault) ?? r[0];
      b ? (Pt(b.modelId), Tt(
        (I) => I && b.efforts.includes(I) ? I : b.defaultEffort ?? b.efforts[0] ?? null
      )) : (Pt(null), Tt(null));
    }).catch(() => {
      s && so([]);
    }).finally(() => {
      s && As(!1);
    }), () => {
      s = !1;
    };
  }, [e, je?.runtimeReachable, Oe, Ye]), T.useEffect(() => {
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
    }, I = (x) => {
      if (!x || typeof Element > "u" || !(x instanceof Element)) return !1;
      if (x.closest?.(s))
        return !0;
      try {
        if (x.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, C = () => {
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
    }, M = (x) => {
      x.key === "Escape" && (x.defaultPrevented || Uo || Rt || lt || ce || q || Me || Ue || Ae || b(x.target) || I(x.target) || typeof document < "u" && (b(document.activeElement) || I(document.activeElement)) || C() || (x.preventDefault(), P.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", M, !1), () => window.removeEventListener("keydown", M, !1);
  }, [
    P.expandedZone,
    P.restoreExpandedZone,
    Uo,
    Rt,
    lt,
    ce,
    q,
    Me,
    Ue,
    Ae
  ]), T.useEffect(() => {
    if (!Go) return;
    const s = Math.max(1, N.project.settings.fps), r = p.getSnapshot().project.playhead.value, b = () => typeof performance < "u" ? performance.now() : Date.now(), I = b();
    let C = r, M = 0, x = !1;
    const G = () => {
      if (x) return;
      const A = Math.max(1, uc(p.getSnapshot().project, 15)), Z = $c(r, b() - I, s, A);
      Z !== C && (C = Z, p.scrubPlayhead(ae(Z, s))), M = requestAnimationFrame(G);
    };
    return M = requestAnimationFrame(G), () => {
      x = !0, cancelAnimationFrame(M);
    };
  }, [Go, N.project.settings.fps, p]);
  const { project: B } = N, Bt = B.costLedger?.length ?? 0, go = T.useRef({
    projectId: B.id,
    count: Bt
  });
  T.useEffect(() => {
    if (e?.hostKind !== "desktop-electron" || !e.listVaultSecrets)
      return;
    let s = !0;
    return e.listVaultSecrets().then((r) => {
      s && ho(
        (b) => r.records.map((I) => {
          const C = b.find((M) => M.providerId === I.providerId);
          return C?.lastBalance && C.maskedPreview === I.maskedPreview && (!I.lastBalance || Date.parse(C.lastBalance.checkedAtIso) > Date.parse(I.lastBalance.checkedAtIso)) ? { ...I, lastBalance: C.lastBalance } : I;
        })
      );
    }).catch(() => {
    }), () => {
      s = !1;
    };
  }, [e, Rt]), T.useEffect(() => {
    const s = go.current;
    if (s.projectId !== B.id) {
      go.current = { projectId: B.id, count: Bt };
      return;
    }
    if (Bt <= s.count) {
      go.current = { projectId: B.id, count: Bt };
      return;
    }
    const r = (B.costLedger ?? []).slice(s.count);
    go.current = { projectId: B.id, count: Bt }, !(e?.hostKind !== "desktop-electron" || e.onVaultBalanceUpdated || !e.fetchVaultProviderBalance) && r.some(
      (b) => b.providerId === "fal" && (b.actualCostUsd ?? 0) > 0
    ) && Vo("fal").catch(() => {
    });
  }, [
    B.id,
    B.costLedger,
    Bt,
    e,
    Vo
  ]);
  const nt = Xt(B), zo = nt?.id === Fs?.clipId ? nt?.takes.find((s) => s.id === Fs?.takeId) : void 0, Zi = nt && zo ? { ...nt, mediaRef: zo.mediaRef } : nt, Ks = B.nodeGraphs.find((s) => s.id === nt?.nodeGraphId) ?? B.nodeGraphs[0] ?? null, Gt = B.pendingBotPatches ?? [], Zs = async (s) => {
    if (!(Ls || !e?.importMediaFiles)) {
      js(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || p.getSnapshot().project.id !== B.id) return;
        if (p.importMediaFiles(r)) {
          Zo((I) => ({ ...I, ...Object.fromEntries(r.map((C) => [C.filePath, C.playbackUrl])) }));
          const b = Xt(p.getSnapshot().project);
          b && p.scrubPlayhead(b.timelineStart), ee(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        le(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        js(!1);
      }
    }
  }, Vs = (s, r) => {
    const b = s.takeCandidates ?? [];
    p.addFalTakeCandidates(b, r), Zo((I) => ({
      ...I,
      ...Object.fromEntries(b.flatMap((C) => {
        const M = s.playbackUrls?.[C.id];
        return M ? [[C.mediaRef.uri, M]] : [];
      }))
    }));
  }, Vi = async (s) => {
    if (!Ko || !e?.falRunQueue || _t.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    _t.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && p.getSnapshot().project.id === s.projectId && (r.ledgerEntry && p.recordExternalGenerationCost(r.ledgerEntry), Vs(r, s.durationSec ?? 5)), r;
    } finally {
      _t.current = !1;
    }
  }, zi = async () => {
    if (_t.current) return;
    const r = p.getSnapshot().activeExecutionPlan?.steps.some((x) => x.enabledByUser && !x.cacheHit && x.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !Ko || !r) {
      const x = await p.executeActivePlanDemo();
      x && ee(`离线演示 · ${x.messageZh}`);
      return;
    }
    const b = B.modelPoolConfig ?? gs, I = ir(b.customFalEndpoints).filter((x) => x.modality === "video" && b.enabledModelIds.includes(x.modelId));
    _t.current = !0;
    const C = [];
    let M = "";
    try {
      ee("正在生成真实候选镜头…");
      const x = await p.executeActivePlanWithFal(async (G, A) => {
        const Z = I.find((J) => J.modelId === G.providerId) ?? I.find((J) => J.category === "text-to-video");
        if (!Z)
          return M = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: M } };
        const ne = Math.min(45, Math.max(2, A?.clipDurationSec ?? 5)), z = A?.params, oe = await e.falRunQueue({
          projectId: B.id,
          clipId: G.targetClipIds[0] ?? "new-shot",
          prompt: A?.prompt || G.labelZh,
          endpointIds: [Z.modelId],
          durationSec: ne,
          resolution: "480p",
          confirmedMaxCostUsd: G.estimatedCostUsd,
          startImageUrl: typeof z?.startImageUrl == "string" ? z.startImageUrl : void 0,
          videoUrl: typeof z?.videoUrl == "string" ? z.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return oe.ok ? C.push({ result: oe, durationSec: ne }) : M = oe.messageZh, {
          ledger: oe.ledgerEntry,
          result: {
            ok: oe.ok,
            actualCostUsd: oe.settledCostUsd,
            outputUri: oe.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: oe.messageZh
          }
        };
      });
      if (p.getSnapshot().project.id !== B.id) return;
      for (const G of C) Vs(G.result, G.durationSec);
      ee(M || x?.messageZh || "生成任务未完成。");
    } catch (x) {
      le(x instanceof Error ? x.message : "无法执行生成计划。");
    } finally {
      _t.current = !1;
    }
  }, ft = B.pendingNeedsMeCards ?? [], zs = B.conflictSessions ?? [], Ws = B.conflictAuditLog ?? [], Kt = T.useMemo(
    () => sc(
      B.botPresence,
      N.ephemeralBotPresence
    ),
    [B.botPresence, N.ephemeralBotPresence]
  ), Wi = B.botActions ?? [];
  T.useEffect(() => (p.setCursorsPaused(xt), () => {
    p.setCursorsPaused(!0);
  }), [p, xt]);
  const [qi, qs] = T.useState(
    () => H ?? Date.now()
  ), Wo = H ?? qi;
  T.useEffect(() => {
    if (H !== void 0 || xt || Kt.length === 0) return;
    qs(Date.now());
    const s = setInterval(() => {
      qs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [H, xt, Kt]);
  const Qi = Kt.filter(
    (s) => nc(s, Wo)
  ).length, qo = Ht?.patch ?? (ut ? Gt.find((s) => s.patchId === ut) : Gt.find((s) => !!s.gradeParams)) ?? null;
  T.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of ft)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, ft]);
  const Qo = T.useMemo(() => {
    const s = B.collaborationRoom ?? ct(
      pe,
      k ?? [],
      B.defaultResponderBotId
    );
    return s.messages.length === 0 && k && k.length > 0 ? { ...s, messages: [...k] } : s;
  }, [
    B.collaborationRoom,
    B.defaultResponderBotId,
    pe,
    k
  ]), Re = Qo.defaultResponderBotId ?? B.defaultResponderBotId ?? pe.find((s) => s.isDefaultLead)?.botId ?? pe[0]?.botId ?? null, Ji = pe.find((s) => s.botId === Re) ?? null, be = T.useMemo(
    () => pe.filter(fn),
    [pe]
  ), tt = Re ?? be[0]?.botId ?? null, Et = tt ? Ii[tt] ?? null : null;
  T.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = B.id;
    return Rs(void 0), Nn(async (b) => {
      const I = p.getSnapshot().projectLoadEpoch, C = kt.current, M = Ft.current, x = await s({ projectId: r }), G = () => b() && p.isCurrentProject(r, I) && M === Ft.current;
      if (G() && !x.stale && !x.error && C === kt.current) {
        kt.current = x.bindingSignature, Rs(x.groupTitle);
        const A = $e.current, Z = /* @__PURE__ */ new Map();
        for (const [z, oe] of A)
          p.getCollaborationRoom().messages.some((J) => J.messageId === z && J.turnTrace?.state === "working") && Z.set(z, oe);
        if (await p.mergeOrcaGroupHistory(x.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => G() && x.bindingSignature === kt.current
        }), !G()) return;
        const ne = p.getCollaborationRoom().messages;
        for (const [z, oe] of Z)
          if (!ne.some((J) => J.messageId === z && J.turnTrace?.state === "working")) {
            const J = p.findConvergedCollaborationMessage(z, oe.target.turnTag) ?? ne.find((ve) => ve.messageId === z);
            if (await Dn(p, J, e), !G()) return;
            A.delete(z);
          }
      }
    }, 3e3);
  }, [e, p, B.id, N.projectChatEpoch, xo]);
  const Qs = be.length > 0;
  T.useEffect(() => {
    p.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !Qs))
      return Nn(async (r) => {
        const b = p.getSnapshot().projectLoadEpoch, I = Ft.current, C = await s({ projectId: B.id });
        r() && !C.stale && I === Ft.current && p.isCurrentProject(B.id, b) && p.setTeamLiveStatus(C.members);
      }, 2e3);
  }, [e, p, B.id, N.projectChatEpoch, Qs, xo]), T.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = $e.current;
    let b = !1, I = !1, C, M = 1 / 0;
    const x = () => !b && p.isCurrentChatSession(B.id, N.projectChatEpoch), G = async (ne, z, oe = !1, J) => {
      if (!x() || J !== void 0 && Ke.current !== J)
        return;
      const { turnTag: ve, botName: he } = ne.target, te = z.status === "working";
      if (z.interimText?.trim() && (ne.interimText = z.interimText), z.status === "failed") {
        if (!oe && !jc.test(z.error ?? "") && ++ne.failures < 3) return;
        ne.blocked = !0;
      } else
        ne.failures = 0, te && (ne.expiresAt = Math.min(ne.maxWallClockAt, Date.now() + ko));
      const Be = z.activitySteps?.length ? z.activitySteps : void 0, Ce = Be?.map((xe) => xe.kind === "tool" && xe.state === "running").lastIndexOf(!0) ?? -1, Wt = z.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : Ce >= 0 ? `正在运行：${Be?.[Ce]?.label}（第 ${Ce + 1} 步）` : `正在思考下一步…${Be?.length ? `（已记录 ${Be.length} 步）` : ""}`, it = `msg_orca_${ve}`, fo = {
        recordHistory: !1,
        content: te ? ne.interimText : z.status === "done" ? z.replyText || `「${he}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [ne.interimText, `无法获取「${he}」的回复：${z.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...Be ? { activitySteps: Be } : {},
          thinkingSummary: te ? Wt : void 0,
          agentStatusDetail: z.agentStatusDetail ?? (te ? "thinking" : z.status),
          completedAtMs: te ? void 0 : Date.now()
        },
        toolCalls: z.toolCalls.length ? z.toolCalls.map(({ name: xe, state: vt }, yt) => ({
          callId: `${ve}_${yt}`,
          toolName: xe,
          argsPreview: "",
          outputSummary: vt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(vt) ? "failed" : /done|success|complete|finish/i.test(vt) ? "succeeded" : te ? "running" : "interrupted"
        })) : void 0
      };
      if (z.status === "done") {
        const xe = p.getCollaborationRoom().messages.find((da) => da.messageId === it), vt = xe ? void 0 : p.findConvergedCollaborationMessage(it, ve), yt = xe ?? vt, la = vt && !z.replyText?.trim() ? vt.content : fo.content ?? yt?.content, pn = yt?.turnTrace ?? { turnId: ve, state: "done", toolCalls: [] };
        (!yt || !!xe && !xe?.turnTrace || await p.receiveChatActionReply({
          ...yt,
          messageId: it,
          content: la ?? yt.content,
          turnTrace: {
            ...pn,
            ...fo.trace,
            turnId: ve,
            state: "done",
            toolCalls: fo.toolCalls ?? pn.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && x() && (J === void 0 || Ke.current === J) && r.delete(it);
      } else if (p.getCollaborationRoom().messages.some((xe) => xe.messageId === it))
        p.updateCollaborationMessageTurnState(it, te ? "working" : "blocked", fo);
      else {
        const xe = p.findConvergedCollaborationMessage(it, ve);
        xe && xe.turnTrace?.state !== "working" && r.delete(it);
      }
    }, A = (ne) => {
      if (!x() || I || ![...r.values()].some((oe) => !oe.blocked)) return;
      const z = Date.now() + ne;
      z >= M || (clearTimeout(C), M = z, C = setTimeout(() => {
        M = 1 / 0, Z();
      }, ne));
    }, Z = async () => {
      if (!(I || !x())) {
        I = !0;
        try {
          const ne = [...r.values()].filter((oe) => oe.blocked ? !1 : Date.now() < oe.expiresAt ? !0 : (G(oe, { ...oe.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), z = (oe) => r.has(`msg_orca_${oe.turnTag}`);
          for (let oe = 0; oe < ne.length && x(); oe += 5) {
            const J = ne.slice(oe, oe + 5).filter(({ target: te }) => z(te));
            if (!J.length) continue;
            const ve = Ke.current, he = await s.call(e, { targets: J.map(({ target: te }) => te) }).catch((te) => ({
              ok: !1,
              error: te instanceof Error ? te.message : String(te)
            }));
            if (!x() || Ke.current !== ve) return;
            for (const te of J) {
              if (!z(te.target) || Ke.current !== ve) continue;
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
            if (he.ok && x() && Ke.current === ve && (he.relayStatus && ro(he.relayStatus), he.relayedTargets?.length)) {
              const te = Date.now(), Be = [];
              for (const Ce of he.relayedTargets) {
                const Wt = `msg_orca_${Ce.turnTag}`;
                r.has(Wt) || (r.set(Wt, {
                  target: Ce,
                  expiresAt: te + ko,
                  maxWallClockAt: te + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), Be.push({
                  messageId: Wt,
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
          I = !1, A(1e3);
        }
      }
    };
    return co.current = A, A(500), () => {
      b = !0, clearTimeout(C), co.current = () => {
      };
    };
  }, [e, B.id, N.projectChatEpoch, p]);
  const Xi = T.useMemo(
    () => Ya({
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
      activeProjectRevision: B.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: Re,
      linkedStudioBots: be.map((s) => s.botId),
      permissionMode: B.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: ft.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    fe,
    B.revision,
    o,
    Re,
    be,
    B.permissionMode,
    ft
  ]);
  const wt = () => {
    if (e?.discoverStudioBots) {
      st(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: fe
      }).then((s) => {
        kt.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        ht(s), lo(r), Ds(s?.probeDurationMs), p.syncDiscoveredStudioBots(r), w(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        st(!1);
      });
      return;
    }
    Yo();
  }, Yi = (s, r, b) => {
    const C = pe.find((M) => M.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: C,
        projectPath: fe,
        action: r,
        attachVideoStudioMcp: b
      }).then((M) => {
        V(null), U(M.ok ? "success" : "error"), w(M.messageZh), M.ok && wt();
      });
      return;
    }
    lo(
      (M) => M.map((x) => {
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
    ), V(null), U("success"), w(
      r === "bind" ? `已将「${C}」加入当前工程协作绑定。` : `已将「${C}」移出当前工程协作绑定。`
    );
  }, Js = () => {
    const s = pe.filter(
      (M) => M.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((M) => M.linkState !== "unrelated_hidden"), b = s.filter((M) => M.linkState === "unrelated_hidden"), I = (M) => ({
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
    }), C = [];
    return r.length > 0 && C.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: K,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(I)
    }), b.length > 0 && C.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: K,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: b.map(I)
    }), C;
  }, Xs = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      Qe(!0), Ge(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(K),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        ie(s), we(
          r.length > 0 ? r : Js()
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
    f || we(Js());
  }, Jo = (s) => {
    se(s), Ge(null), He(null), Y(!0), Xs();
  }, ea = (s) => {
    if (Ge(null), e?.importOrcaGroupToProject) {
      De(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: fe
      }).then((A) => {
        oo(A), wo(A.groupName), Xe("success"), He(
          A.messageZh ?? `已成功接入并绑定团队「${A.groupName}」。`
        ), A.defaultResponderBotId && p.setDefaultResponderBotId(A.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: A.linkedBotIds
        }), wt();
      }).catch((A) => {
        Ge(
          A instanceof Error ? A.message : "接入团队失败"
        );
      }).finally(() => {
        De(!1);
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
    ], I = new Map(b.map((A) => [A.botId, A])), C = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((A) => I.get(A)).filter((A) => !!A) : r?.members ?? [];
    if (C.length === 0) {
      Ge("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const M = C.find((A) => A.botId === s.defaultResponderBotId) ?? C[0], x = s.groupName ?? r?.name ?? "Orca 协作群", G = C.map((A) => A.displayName);
    wo(x), M && p.setDefaultResponderBotId(M.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: C.map((A) => A.botId)
    }), oo({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: K,
      groupName: x,
      linkedBotIds: C.map((A) => A.botId),
      defaultResponderBotId: M?.botId ?? null,
      memberStatuses: C.map((A, Z) => ({
        roleKey: `group-member-${Z + 1}`,
        requestedName: A.displayName,
        displayName: A.displayName,
        botId: A.botId,
        state: A.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: A.botId === M?.botId,
        hasVideoStudioMcp: A.hasVideoStudioMcp
      })),
      ...K === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: vn(
          x,
          G,
          fe
        )
      } : {},
      messageZh: `已接入团队「${x}」（共 ${C.length} 位成员：${G.join("、")}），默认负责人已设为「${M?.displayName ?? "默认负责人"}」。`
    }), Xe("success"), He(
      `已接入团队「${x}」（共 ${C.length} 位成员：${G.join("、")}），默认负责人已设为「${M?.displayName ?? "默认负责人"}」。`
    );
  }, Ys = async (s) => {
    oo(s), ie(s.modeUsed), wo(s.groupName);
    const r = s.linkedBotIds.length, b = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || b) {
      Bo(!1), Xe("success"), He(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && wt();
      return;
    }
    const I = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (I ? await Nt(I) : !1) ? (Bo(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (Xe("info"), He(
      s.targetHintZh ?? s.messageZh ?? bo
    )) : (Xe("warning"), He(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (Xe("info"), He(
      s.targetHintZh ?? s.messageZh ?? bo
    ))) : (Bo(!0), Xe("warning"), He(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && wt();
  }, ta = (s) => {
    if (Ge(null), e?.provisionTeamFromTemplate) {
      De(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: fe
      }).then((Z) => Ys(Z)).catch((Z) => {
        Ge(
          Z instanceof Error ? Z.message : "生成建队指令失败"
        );
      }).finally(() => {
        De(!1);
      });
      return;
    }
    const r = or(s.templateId);
    if (!r) return;
    const b = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((Z) => s.selectedRoleKeys.includes(Z.roleKey)) : r.members, I = s.groupName?.trim() || r.defaultGroupName, C = b.map((Z, ne) => {
      const z = s.memberNameOverrides?.[Z.roleKey]?.trim() || Z.defaultName;
      return {
        roleKey: Z.roleKey,
        requestedName: z,
        displayName: z,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? Z.roleKey === s.defaultLeadRoleKey : ne === 0,
        hasVideoStudioMcp: !1
      };
    }), M = b.map((Z, ne) => ({
      name: s.memberNameOverrides?.[Z.roleKey]?.trim() || Z.defaultName,
      purpose: Z.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? Z.roleKey === s.defaultLeadRoleKey : ne === 0
    })), x = sr({
      groupName: I,
      members: M,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), G = M.map(
      (Z) => nr({
        name: Z.name,
        purpose: Z.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), A = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: x,
      targetHintZh: bo,
      offerCommands: G,
      modeUsed: K,
      groupName: I,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: C,
      ...K === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: vn(
          I,
          C.map((Z) => Z.displayName),
          fe
        )
      } : {},
      messageZh: bo
    };
    Ys(A);
  }, oa = (s) => {
    if (Ge(null), e?.refreshTemplateProvisioningStatus) {
      De(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: fe
      }).then((r) => {
        oo(r), ie(r.modeUsed);
        const b = r.memberStatuses.filter(
          (I) => I.state === "ready_linked"
        ).length;
        Xe(b > 0 ? "success" : "info"), He(
          r.messageZh ?? `已刷新：当前已就绪 ${b} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && wt();
      }).catch((r) => {
        Ge(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        De(!1);
      });
      return;
    }
    Xe("info"), He(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, sa = (s, r) => {
    const b = async (I) => {
      if (!I.ok) {
        V(I.botPromptText || null), U("error"), w(I.messageZh);
        return;
      }
      if (I.cardPoppedInOrca === !0) {
        Eo(!1), V(null), U("success"), w(I.messageZh);
        return;
      }
      if (V(I.botPromptText), !await Nt(I.botPromptText)) {
        Eo(!0), U("warning"), w(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (Eo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        U("warning"), w(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      U("info"), w(I.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((I) => b(I)).catch((I) => {
        V(null), U("error"), w(
          I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const I = er({ name: s, purpose: r }), C = tr(s);
      b({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: I,
        targetHintZh: C,
        messageZh: C
      });
    } catch (I) {
      V(null), U("error"), w(
        I instanceof Error ? I.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, en = (s) => {
    p.setDefaultResponderBotId(s, {
      roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: be.map((b) => b.botId)
    }), lo(
      (b) => b.map((I) => ({ ...I, isDefaultLead: I.botId === s }))
    );
    const r = pe.find((b) => b.botId === s);
    ee(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, Xo = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: fe ?? B.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const b = await e.openOrcaApp();
        r = b.ok ? "已打开 Orca 桌面端。" : b.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (b) {
      r = `无法打开 Orca：${b instanceof Error ? b.message : String(b)}`;
    }
    return pi(r), r;
  }, tn = (s, r) => {
    if (!ao || fs(s) || r && r.length > 0) return !1;
    const b = [
      ...pe,
      ...Ct(Re)
    ].flatMap(
      (I) => [I.botId, I.displayName, I.displayName.replace(/\s+/g, ""), I.alias, I.mentionHandle].filter((C) => !!C).map((C) => C.trim().replace(/^@/, "").toLowerCase())
    );
    return ar(s, b).length === 0;
  }, on = F === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", Zt = async (s, r) => {
    if (tn(r.content, r.explicitMentions)) {
      le(on);
      return;
    }
    const b = $e.current, I = () => $e.current === b && p.isCurrentChatSession(B.id, N.projectChatEpoch);
    if (!I()) return;
    xs(({ [s]: M, ...x }) => x);
    let C;
    try {
      const M = Date.now(), x = B.tracks.flatMap((Z) => Z.clips), G = r.rotateOnModelChange ?? yi, A = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...Oe && !r.environmentId ? { environmentId: Oe } : {},
        ...Et && !G && !r.preferredSessionId && tt ? {
          preferredSessionId: Et,
          preferredSessionBotId: tt
        } : {},
        ...Ye && !r.agentId ? { agentId: Ye } : {},
        ...dt && !r.modelId ? { modelId: dt } : {},
        ...Ut && !r.effort ? { effort: Ut } : {},
        ...G ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: B.name.slice(0, 256),
          width: B.settings.width,
          height: B.settings.height,
          fps: B.settings.fps,
          clipCount: x.length,
          durationSec: x.reduce((Z, ne) => Math.max(
            Z,
            jt(ne.timelineStart) + jt(ne.sourceRange.duration)
          ), 0),
          defaultResponderBotId: ao ? void 0 : Re ?? void 0,
          liveProject: B
        }
      });
      if (!I()) return;
      if (G && A?.ok && Mt(!1), A?.dispatchedTargets?.length) {
        const Z = Date.now();
        io((J) => {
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
            startedAtMs: M,
            orcaChatEnvironment: J.environment
          },
          createdAtIso: new Date(M).toISOString()
        })), pe, !1);
        const ne = p.getCollaborationRoom().messages, z = [];
        let oe = !1;
        for (const J of A.dispatchedTargets) {
          const ve = `msg_orca_${J.turnTag}`;
          if (ne.some(
            (te) => te.messageId === ve && te.turnTrace?.state === "working"
          ))
            b.set(ve, {
              target: J,
              expiresAt: Z + ko,
              maxWallClockAt: Z + 60 * 6e4,
              failures: 0,
              blocked: !1
            }), oe = !0;
          else {
            const te = p.findConvergedCollaborationMessage(ve, J.turnTag);
            te && z.push(te);
          }
        }
        oe && co.current(500);
        for (const J of z)
          if (await Dn(p, J, e), !I()) return;
      }
      A?.failedTargets?.length ? C = {
        error: A.error || A.messageZh,
        errorCode: A.errorCode,
        recoverableActions: A.recoverableActions,
        botIds: A.failedTargets.map(({ botId: Z }) => Z)
      } : !A?.ok || !A.messageId ? C = {
        error: A?.error ?? A?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: A?.errorCode,
        recoverableActions: A?.recoverableActions
      } : A.dispatchedTargets?.length || (C = { messageId: A.messageId });
    } catch (M) {
      C = { error: M instanceof Error ? M.message : String(M), botIds: r.explicitMentions };
    }
    if (C && I()) {
      const M = C;
      xs((x) => ({ ...x, [s]: M }));
    }
  }, na = async () => {
    Ke.current += 1;
    const s = Ke.current;
    for (const [r] of $e.current)
      p.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if ($e.current.clear(), ro(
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
        projectId: B.id,
        ...Fo?.activeChainId ? { rootUserMessageId: Fo.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ke.current === s && p.isCurrentChatSession(B.id, N.projectChatEpoch) && ro(r.relayStatus);
    }
    ee("已停止团队协作，后续接力已取消。");
  }, sn = T.useRef(/* @__PURE__ */ new Set()), nn = B.name && B.name.trim() && B.name.trim() !== "未命名工程" ? B.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Vt = async (s) => {
    le(null);
    const r = fs(s.content);
    if (r === "/handoff-orca") {
      await Xo();
      return;
    }
    if (tn(s.content)) {
      le(on);
      return;
    }
    const b = `${B.id}:${N.projectChatEpoch}`, I = B.tracks.every((G) => G.clips.length === 0), C = Qo.messages.length > 0;
    let M = s.content;
    if (!Po(r) && I && !C && !sn.current.has(b) && (sn.current.add(b), e?.manageAestheticSim))
      try {
        const G = await e.manageAestheticSim({
          action: "query",
          scopeTag: nn,
          limit: 5
        });
        if (!p.isCurrentChatSession(B.id, N.projectChatEpoch))
          return;
        if (G.ok && G.rules.length > 0) {
          const A = Cr(G.rules);
          A && !M.includes("[OVS-Aesthetic-SIM]") && (M = `${A}

${M}`);
        }
      } catch {
      }
    if (!Po(r) && be.length > 0) {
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
      }], pe, !1), await Zt(G, { ...s, content: M });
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
    Po(r) && ee(x.summaryZh), x.linkedPatchId && et(x.linkedPatchId);
  }, Yo = () => {
    if (!e?.probeOrcaHost) {
      ht(hs);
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
  }, an = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && Yo();
    });
  }, es = async () => {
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
      }), At(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((b) => {
        p.setGitHubBinding(b);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, ia = async () => {
    mo(!0), gt(null);
    try {
      const s = await es();
      if (!s)
        return gt(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return gt(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return gt(Ro(s)), null;
    } finally {
      mo(!1);
    }
  }, rn = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (p.applyExternalProjectDocument(s.project), p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), mt(s.filePath), At(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        p.setGitHubBinding(r);
      }));
    });
  }, cn = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(p.getSnapshot().project, fe, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== fe && p.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), mt(r.filePath), At(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, aa = (s) => {
    Hs(!0), le(null), p.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const b = (/* @__PURE__ */ new Date()).toISOString(), I = {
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
      p.appendCollaborationMessages([I], pe), ee(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && et(r.patchIds[0]);
    }).finally(() => {
      Hs(!1);
    });
  }, ra = (s, r) => {
    mo(!0), gt(null), Lc({
      action: s,
      options: r,
      store: p,
      hostAdapter: e,
      boundProjectPath: fe,
      bindProject: es
    }).then((b) => {
      gt(b.statusMessage);
    }).catch((b) => {
      gt(Ro(b));
    }).finally(() => {
      mo(!1);
    });
  }, ln = (s) => {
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
        const I = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const C = e?.rejectUniversalProviderBudget;
          Je.current.add(s.decisionId), to(new Set(Je.current));
          try {
            C && await Promise.resolve(C({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            Je.current.delete(s.decisionId), to(new Set(Je.current)), p.removePendingNeedsMeCard(s.decisionId), ee(
              F === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const C = r.payload?.maxBudgetCeilingUsd, M = typeof C == "number" && Number.isFinite(C) && C > 0 ? C : I.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            le(
              F === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          Je.current.add(s.decisionId), to(new Set(Je.current));
          try {
            const x = await e.approveUniversalProviderBudget({
              projectId: I.projectId,
              providerId: I.providerId,
              modelId: I.modelId,
              inputSha256: I.inputSha256,
              maxBudgetCeilingUsd: M,
              decisionId: s.decisionId
            });
            if (!x.ok) {
              le(x.messageZh);
              return;
            }
            p.removePendingNeedsMeCard(s.decisionId), ee(
              F === "zh-CN" ? `已授权 ${I.modelId} 单次上限 $${x.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${I.modelId} up to $${x.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const G = be.find((Z) => Z.botId === Re) ?? be[0], A = ao && G ? `@${G.displayName} ` : "";
            Vt({
              content: `${A}已批准 ${I.modelId} 单次预算上限 $${x.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${x.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (x) {
            le(
              x instanceof Error ? x.message : F === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            Je.current.delete(s.decisionId), to(new Set(Je.current));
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
        C.ok ? (pt(null), ee(
          `已采纳冲突方案（${C.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : le(C.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const I = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (I) {
          if (r.actionType === "cancel")
            p.rejectTimelineEditProposal(I), ee("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const M = p.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            M.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(M.messageZh);
          } else {
            const M = p.applyTimelineEditProposal(I, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            M.ok ? ee("已应用时间线提案，可随时按 Cmd+Z 撤销。") : le(M.messageZh);
          }
          return;
        }
        const C = p.getSnapshot().activeExecutionPlan;
        if (C && (!s.planId || C.planId === s.planId)) {
          const M = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, x = p.approveExecutionPlan({
            plan: C,
            action: r.actionType,
            ...b ? { stepOverrides: b } : {},
            ...M !== void 0 ? { raisedRunCostCapUsd: M } : {}
          });
          if (!x.ok) {
            le(x.messageZh);
            return;
          }
          if (x.cancelled) {
            ee(x.messageZh);
            return;
          }
          zi();
          return;
        }
        if (r.payload?.redoBots) {
          p.dismissNeedsMeCard(s.decisionId), ee("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        p.dismissNeedsMeCard(s.decisionId), ee("已按你的选择处理待决策项。");
      }
    }
  }, dn = (s, r) => {
    const b = r.trim();
    if (!b) return;
    if (b.includes("本地") || b.includes("免费") || b.includes("0")) {
      const C = s.options.find((M) => M.actionType === "downgrade_local");
      if (C) {
        zt(s, C);
        return;
      }
    }
    if (b.includes("取消") || b.includes("停止") || b.includes("保留")) {
      const C = s.options.find((M) => M.actionType === "cancel");
      if (C) {
        zt(s, C);
        return;
      }
    }
    const I = s.options.find((C) => C.recommended) ?? s.options[0];
    I && (zt(s, I), ee(`已收到自由回复「${b}」，按推荐路径继续执行。`));
  }, un = (s) => {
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
  }, ca = async (s, r) => {
    let b = r?.overlayAssets;
    if (s === "local-render" && !b && e?.captureOverlayAssets) {
      const C = p.getSnapshot().project, M = p.exportProvider.createDefaultLocalRenderSpec(C, r?.localRender);
      b = await e.captureOverlayAssets(C, M, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    p.planExport(s, { ...r, overlayAssets: b });
    const I = p.getSnapshot().lastExportPreview;
    if (e && I) {
      const C = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${I.fileName}.txt` : I.fileName,
        mimeType: I.mimeType,
        ...C ? { bytes: C.encode(I.content) } : {}
      });
    }
  }, Nt = async (s) => {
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
          ic,
          {
            projectName: B.name,
            locale: F,
            carrierMode: o,
            linkedGroupLabel: Ts ?? (be.length > 0 ? `Orca 协作群 · ${be.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Ji?.displayName ?? null,
            splitCompareOpen: Ze,
            pluginProposalsOpen: Ae,
            orcaConnection: B.orcaConnection,
            orcaHostProbe: je,
            activeBotCount: Qi,
            pendingProposalCount: Gt.length,
            pendingNeedsMeCount: ft.length,
            githubBinding: B.githubBinding,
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
              Os("otio"), Ho(!0);
            },
            onToggleLocale: () => re((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              Te(!1), Pe(!1), ye(!1), Ee((s) => !s);
            }
          }
        ),
        !$.embedBotChat && /* @__PURE__ */ me.jsx(
          ur,
          {
            open: Ae,
            locale: F,
            pendingPatches: Gt,
            pendingNeedsMeCards: ft,
            activeExecutionPlan: N.activeExecutionPlan,
            conflictSessions: zs,
            autoApprovePolicy: B.autoApprovePolicy,
            conflictAuditLog: Ws,
            rolledBackAuditIds: B.rolledBackAuditIds ?? [],
            activeComparePatchId: Ze ? qo?.patchId ?? null : null,
            activeCompareCandidateId: Ze ? Ht?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: Ps,
            onClose: () => ye(!1),
            onAcceptPatch: ln,
            onRejectPatch: (s) => {
              p.rejectBotPatch(s), ut === s && et(null);
            },
            onToggleComparePatch: (s) => {
              pt(null), Ze && ut === s ? Le(!1) : (et(s), Le(!0));
            },
            onSelectNeedsMeOption: zt,
            onFreeformNeedsMeReply: dn,
            onToggleSplitCompareCandidate: (s, r) => {
              Ze && Ht?.candidateId === s ? (Le(!1), pt(null)) : (et(null), pt({ candidateId: s, patch: r }), Le(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              p.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: un
          }
        ),
        /* @__PURE__ */ me.jsx(
          pr,
          {
            open: q,
            locale: F,
            projectName: B.name,
            orcaHostProbe: je,
            orcaConnection: B.orcaConnection,
            orcaGroupTitle: Ms,
            discoveredBots: pe,
            boundProjectPath: fe,
            probing: Gs,
            onClose: () => Te(!1),
            onRecheckHost: Yo,
            onOpenOrcaApp: Xo,
            onImportTeam: () => {
              Te(!1), Jo("import-group");
            },
            onBindAndWatchProject: es,
            onCopyText: Nt
          }
        ),
        /* @__PURE__ */ me.jsx(
          hr,
          {
            open: Me,
            locale: F,
            githubBinding: B.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(fe) ? null : fe,
            busy: Gi,
            statusMessage: Ki,
            onClose: () => Pe(!1),
            onBindProject: e?.bindAndWatchProjectFile ? ia : void 0,
            onRunAction: ra
          }
        ),
        /* @__PURE__ */ me.jsx(
          mr,
          {
            open: Ue,
            locale: F,
            revision: B.revision,
            invariantsValid: N.invariants.valid,
            boundProjectPath: fe,
            diagnostics: Fi,
            statusNote: Hi,
            onClose: () => Ee(!1),
            onOpenProjectFile: e?.openProjectFile ? rn : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                po(!1), Us(void 0), Zo({}), Le(!1), ee(null), le(null), mt(s.orcaConnection?.boundProjectPath ?? null), At("已新建工程"), p.applyExternalProjectDocument(s);
              }).catch((s) => {
                At(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => cn() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => cn(!0) : void 0,
            onOpenModelSettings: () => uo(!0)
          }
        ),
        /* @__PURE__ */ me.jsxs(
          "div",
          {
            className: `aio-main-stage ${$.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              $.embedBotChat && /* @__PURE__ */ me.jsx(
                ac,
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
                  teamLiveStatus: N.teamLiveStatus,
                  locale: F,
                  demoBusy: $i,
                  demoStatusMessage: Li,
                  pendingPatches: Gt,
                  takeProposals: N.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Ze ? qo?.patchId ?? null : null,
                  activeCompareCandidateId: Ze ? Ht?.candidateId ?? null : null,
                  guardrailMessage: ji,
                  permissionMode: B.permissionMode,
                  budgetGuard: B.budgetGuard,
                  costLedger: B.costLedger,
                  vaultRecords: Di,
                  onRefreshProviderBalance: e?.hostKind === "desktop-electron" && e.fetchVaultProviderBalance ? Vo : void 0,
                  activeExecutionPlan: N.activeExecutionPlan,
                  pendingNeedsMeCards: ft,
                  conflictSessions: zs,
                  autoApprovePolicy: B.autoApprovePolicy,
                  conflictAuditLog: Ws,
                  rolledBackAuditIds: B.rolledBackAuditIds,
                  roomTitle: Ts,
                  orcaGroupTitle: Ms,
                  roomMode: be.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!je?.runtimeReachable,
                  discoveredBots: pe,
                  defaultResponderBotId: Re,
                  roomMessages: Qo.messages,
                  harnessManifest: Xi,
                  continueInOrcaNote: ui,
                  orcaDispatchFeedback: No,
                  projectName: B.name,
                  environments: hi,
                  activeEnvironmentId: Oe,
                  onSelectEnvironment: (s) => {
                    gi(s), Pt(null), Tt(null);
                  },
                  installedEngines: Do,
                  loadingEngines: fi,
                  engineModels: $o,
                  loadingModels: vi,
                  selectedAgentId: Ye,
                  selectedModelId: dt,
                  selectedEffort: Ut,
                  onSelectEngine: (s) => {
                    Lo(s), Pt(null), Tt(null), Et && Mt(!0);
                  },
                  onSelectModel: (s, r) => {
                    Pt(s), r && Tt(r), Et && Mt(!0);
                  },
                  onSelectEffort: (s) => {
                    Tt(s), Et && Mt(!0);
                  },
                  memberSessions: bi,
                  activeSessionId: Et,
                  loadingSessions: Ci,
                  onOpenSessionsPopover: () => {
                    const s = Re ?? be[0]?.botId;
                    !s || !e?.listMemberSessions || (Bs(!0), e.listMemberSessions({ environmentId: Oe, memberId: s }).then((r) => no(r)).catch(() => no([])).finally(() => Bs(!1)));
                  },
                  onSelectSession: (s) => {
                    tt && io((r) => ({
                      ...r,
                      [tt]: s
                    })), Mt(!1);
                  },
                  onCreateNewSession: () => {
                    const s = tt;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: Oe,
                      memberId: s,
                      ...Ye ? { agentId: Ye } : {},
                      ...dt ? { modelId: dt } : {},
                      ...Ut ? { effort: Ut } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (io((b) => ({
                        ...b,
                        [s]: r.session.sessionId
                      })), no((b) => [r.session, ...b]), Mt(!1), ee(`已为成员开启新对话：${r.session.title}`)) : le(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: Oe,
                      sessionId: s,
                      title: r
                    }).then((b) => {
                      b.ok && no(
                        (I) => I.map((C) => C.sessionId === s ? { ...C, title: b.title } : C)
                      );
                    });
                  },
                  mentionOnlyMode: ao,
                  onToggleMentionOnlyMode: (s) => Si(s),
                  onSteerNowMessage: (s) => {
                    Vt({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return ee(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const b = No[s.messageId], I = b && "error" in b ? b.botIds : void 0;
                    if (r.kind === "cold_launch")
                      io((C) => {
                        const M = { ...C };
                        for (const x of I ?? (tt ? [tt] : []))
                          delete M[x];
                        return M;
                      }), Zt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const C = $o.find((x) => x.modelId !== dt) ?? $o[0], M = Do.find((x) => x.agentId !== Ye) ?? Do[0];
                      C && Pt(C.modelId), M && Lo(M.agentId), Zt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I,
                        agentId: r.agentId ?? M?.agentId,
                        modelId: r.modelId ?? C?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      Zt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: I
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    ws(s ?? Re ?? null), Es(r ?? "soul"), jo(!0);
                  },
                  queuedFollowUps: Mi,
                  nativeFollowUp: be.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: en,
                  onOpenManageBotsDrawer: () => St(!0),
                  onOpenImportOrcaGroupWizard: () => Jo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Jo("create-template"),
                  onContinueInOrca: Xo,
                  canRetryOrcaReply: (s) => !!$e.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = $e.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const b = Date.now();
                    r.expiresAt = b + ko, r.maxWallClockAt = Math.max(r.maxWallClockAt, b + 30 * 6e4), p.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), co.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = No[s.messageId];
                    r && "error" in r && Zt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Vt,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: Ps,
                  onUpsertNeedsMeCard: oi,
                  onDismissNeedsMeCard: si,
                  onInterruptTurn: (s) => {
                    const r = $e.current.delete(s);
                    p.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), ee(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    Ri((r) => [...r, s]), ee(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: aa,
                  onSendInstruction: (s) => void Vt({ content: s }),
                  defaultAestheticScopeTag: nn,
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
                    }), !r.ok) || await Vt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    Os("local-render"), Ho(!0);
                  },
                  onAcceptPatch: ln,
                  onRetryPatch: (s) => {
                    p.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    p.rejectBotPatch(s), ut === s && et(null);
                  },
                  onToggleComparePatch: (s) => {
                    pt(null), Ze && ut === s ? Le(!1) : (et(s), Le(!0));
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
                    const b = B.budgetGuard?.cycleCostCapUsd ?? 20, I = Math.max(b, r);
                    p.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: I
                    }), ee(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${I.toFixed(2)}。`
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
                  onFreeformNeedsMeReply: dn,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Ze && Ht?.candidateId === s ? (Le(!1), pt(null)) : (et(null), pt({ candidateId: s, patch: r }), Le(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    p.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: un,
                  shotRoutingPreview: _i,
                  onOpenModelSettings: () => uo(!0),
                  virtualGroupRelayStatus: Fo,
                  onStopTeamCollaboration: () => {
                    na();
                  },
                  onTriggerShotRoutingPreview: () => {
                    le(null);
                    const s = p.previewShotModelRouting(!0);
                    Ai(s);
                    const r = s.filter(
                      (I) => I.chosenChannel === "local_motion_graphic_ae"
                    ).length, b = s.reduce(
                      (I, C) => I + C.estimatedCostUsd,
                      0
                    );
                    ee(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${b.toFixed(2)}）。${s.some((I) => I.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              $.embedBotChat && P.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                cs,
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
                rc,
                {
                  locale: F,
                  embedBotChat: $.embedBotChat,
                  project: B,
                  activeClip: Zi,
                  auditioning: !!zo,
                  activeGraph: Ks,
                  playbackUrls: Oi,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: fe,
                  luts: B.luts,
                  playhead: B.playhead,
                  isPlaying: Go,
                  canUndo: N.canUndo,
                  canRedo: N.canRedo,
                  cursorsHidden: xt,
                  splitCompareOpen: Ze,
                  splitPositionPct: wi,
                  comparePatch: qo,
                  isExpanded: P.expandedZone === "preview",
                  onToggleExpand: P.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void Zs(s) : void 0,
                  onOpenProject: e?.openProjectFile ? rn : void 0,
                  onGenerateFirstShot: () => {
                    P.restoreExpandedZone(), ke(!0), D((s) => s + 1);
                  },
                  onTogglePlay: () => po((s) => !s),
                  onUndo: () => p.undo(),
                  onRedo: () => p.redo(),
                  onToggleCursorsHidden: () => Ei((s) => !s),
                  onToggleSplitCompare: () => Le((s) => !s),
                  onChangeSplitPosition: Ni
                }
              ),
              X && P.expandedZone === "none" && /* @__PURE__ */ me.jsx(
                cs,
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
                gr,
                {
                  generationCard: /* @__PURE__ */ me.jsx(
                    cc,
                    {
                      project: B,
                      clip: nt,
                      focusPrompt: Ie,
                      queueAvailable: !!e?.falRunQueue,
                      ready: Ko,
                      quote: e?.falQuote,
                      run: Vi,
                      adopt: (s) => {
                        const r = p.adoptFalTake(s);
                        return r && po(!1), r;
                      },
                      audition: (s, r) => {
                        po(!1), Us({ clipId: s, takeId: r }), p.selectClip(s);
                        const b = Xt(p.getSnapshot().project);
                        b && p.scrubPlayhead(b.timelineStart);
                      },
                      openSettings: () => uo(!0)
                    }
                  ),
                  locale: F,
                  connectedMemberCount: be.filter((s) => !s.paused).length,
                  open: X,
                  project: B,
                  activeClip: nt,
                  activeGraph: Ks,
                  luts: B.luts,
                  onToggleOpen: () => ke((s) => !s),
                  onUpdateColorGrade: (s, r, b) => p.updateColorGrade(s, r, b),
                  onUpdateLut3d: (s, r, b, I) => p.updateLut3d(s, r, b, I),
                  onUpdateAudioMix: (s, r, b) => {
                    const I = B.tracks.filter((C) => C.kind === "audio").map((C) => C.id);
                    p.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: b,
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
                  manimProbe: li,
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
          cs,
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
          lc,
          {
            onImportMedia: e?.importMediaFiles ? () => void Zs() : void 0,
            importingMedia: Ls,
            locale: F,
            project: B,
            tracks: B.tracks,
            playhead: B.playhead,
            selectedClipId: B.selectedClipId ?? null,
            botPresence: Kt,
            botActions: Wi,
            choreoEnteringTargets: N.choreoEnteringTargets,
            canUndo: N.canUndo,
            canRedo: N.canRedo,
            lastTimelineError: N.lastTimelineError,
            nowMs: Wo,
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
          dc,
          {
            presence: Kt,
            containerRef: W,
            hidden: xt,
            nowMs: Wo
          }
        ),
        /* @__PURE__ */ me.jsx(
          fr,
          {
            hostAdapter: e,
            project: B,
            open: Uo,
            initialFormat: Bi,
            manifests: B.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: p.exportProvider,
            onClose: () => Ho(!1),
            onPlanExport: ca
          }
        ),
        /* @__PURE__ */ me.jsx(
          vr,
          {
            open: Rt,
            locale: F,
            modelPoolConfig: B.modelPoolConfig,
            budgetGuard: B.budgetGuard,
            costLedger: B.costLedger,
            cycleSpentUsd: B.cycleSpentUsd,
            onClose: () => uo(!1),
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
            onCopyText: Nt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onFetchVaultProviderBalance: e?.hostKind === "desktop-electron" ? e.fetchVaultProviderBalance : void 0,
            onVaultRecordsChange: ho,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? an : void 0
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          yr,
          {
            open: lt,
            locale: F,
            discoveredBots: pe,
            defaultResponderBotId: Re,
            probeDurationMs: xi,
            refreshing: Gs,
            statusMessage: y,
            statusTone: j,
            handoffPromptText: Q,
            autoExpandPrompt: ri,
            onClose: () => St(!1),
            onRefresh: wt,
            onAuthorizeBot: Yi,
            onSetDefaultLead: en,
            onProposeNewBot: sa,
            onCopyPrompt: Nt,
            onOpenRoleSoulEditor: (s, r) => {
              St(!1), ws(s ?? Re ?? null), Es(r ?? "soul"), jo(!0);
            }
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          br,
          {
            open: ki,
            locale: F,
            initialTab: Pi,
            bots: pe.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: Ti ?? Re,
            environmentId: Oe,
            onClose: () => jo(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        $.embedBotChat && /* @__PURE__ */ me.jsx(
          Ir,
          {
            open: ce,
            initialTab: ue,
            locale: F,
            provisioningMode: K,
            existingGroups: Se,
            discoveredBots: pe,
            loadingGroups: qe,
            busy: Ne,
            provisioningResult: xo,
            statusMessage: ni,
            statusTone: ii,
            errorMessage: ci,
            autoExpandPrompt: ai,
            onClose: () => Y(!1),
            onRefreshGroups: Xs,
            onImportGroup: ea,
            onProvisionTemplate: ta,
            onRefreshTemplateStatus: oa,
            onCopyGuidedSetup: Nt,
            onOpenOrcaApp: an
          }
        )
      ]
    }
  );
}
const Vc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "3560cb859a26153008ef17add40cd503b8b97f7b",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: rr
});
function zc(h, e) {
  const o = ua.createRoot(h);
  return o.render(hn.createElement(On, e)), {
    rerender(t) {
      o.render(hn.createElement(On, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Qc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  Jc as ActiveStudioSessionPointerSchema,
  sd as AestheticScoreBadge,
  zl as AestheticTasteFeedbackPopover,
  Xc as BANNED_TEAM_JARGON_TOKENS,
  Fe as BOT_ROLE_DEFAULTS,
  Yc as BUILTIN_DIRECTOR_SKILL_IDS,
  el as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  Ra as BotActionEventSchema,
  tl as BotDrivenParameterPatchSchema,
  Ma as BotPresenceStateSchema,
  ol as BuiltinDirectorSkillIdSchema,
  sl as CLIP_TRANSITION_PRESET_IDS,
  ql as COMMERCIAL_MOTION_TEMPLATES,
  Ql as COMMERCIAL_MOTION_TEMPLATE_IDS,
  nl as ClipTransitionPresetIdSchema,
  jn as ClipTransitionSchema,
  il as CollaborationRoomStateSchema,
  Zn as CommercialMotionBaseParamsSchema,
  Kn as CommercialMotionTemplateIdSchema,
  al as DEFAULT_FAL_MODEL_CATALOG,
  gs as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  rl as DEFAULT_POSTPROCESSING_STACK,
  cl as DIRECTOR_SKILLS_CATALOG,
  ll as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  dl as DirectorSkillCatalogEntrySchema,
  ul as DirectorSkillUpstreamSourceSchema,
  _a as GitHubBindingStateSchema,
  pl as GitHubBotActionRequestSchema,
  hl as MATH_EXPLAINER_TEMPLATES,
  ml as MATH_EXPLAINER_TEMPLATE_IDS,
  gl as MIT_GL_TRANSITION_MANIFEST,
  Jl as MOTION_3D_PRESETS,
  fl as MOTION_3D_PRESET_IDS,
  Ca as MathExplainerSceneSchema,
  ha as Motion3DPresetIdSchema,
  $n as Motion3DSceneSchema,
  dc as MultiBotCursorLayer,
  za as NeedsMeDecisionCardSchema,
  Xa as ORCA_PLUGIN_INSTALL_COMMAND,
  rr as OVS_CORE_SCHEMA_VERSION,
  vl as OrcaBotServerInfoSchema,
  yl as OrcaHostProbeResultSchema,
  bl as OrcaHostProbeResultV2Schema,
  Il as PRESET_VIDEO_TEAM_TEMPLATES,
  Xl as PROGRAMMATIC_MOTION_TEMPLATES,
  Cl as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  Sl as PluginSidebarCockpitStateSchema,
  kl as PostprocessingStackSchema,
  ka as ProgrammaticMotionParamsSchema,
  Pl as ProgrammaticMotionSceneSchema,
  Sa as ProgrammaticMotionTemplateIdSchema,
  Dt as ProjectDocumentSchema,
  Tl as ProposeNewStudioBotResultSchema,
  Ml as StudioBotCapabilityRecordSchema,
  Rl as StudioCarrierModeSchema,
  xl as StudioHostCapabilitiesSchema,
  bo as TEAM_CREATION_HANDOFF_HINT_ZH,
  _l as TeamProvisioningError,
  Al as TeamProvisioningResultSchema,
  Vc as VENDOR_PROVENANCE,
  nd as VisualTreatmentCard,
  On as WorkbenchApp,
  Oc as WorkbenchStore,
  Ta as applyConfirmedBotPatchToProject,
  wa as applyTimelineEditProposalInProject,
  Bl as assertSafeCliBotRef,
  vn as buildGuidedGroupSetupPayload,
  El as buildMultiBotCollabPrompt,
  nr as buildSanitizedOfferCommand,
  er as buildSingleBotCreationPromptZh,
  tr as buildSingleBotCreationTargetHintZh,
  sr as buildTeamCreationBotPromptZh,
  wl as classifyStudioBotLinkState,
  Ct as createBuiltinLocalPerspectiveBots,
  ct as createDefaultCollaborationRoomState,
  Ya as createDefaultHarnessManifest,
  Nl as createDefaultPostprocessingStack,
  Dl as createInitialProject,
  ae as createRationalTime,
  Ja as createStudioHostCapabilities,
  _e as createTimeRange,
  Pa as fromBridgeV1ApplyBotPatch,
  Ol as fromBridgeV1GitHubSyncAction,
  $l as getDirectorSkillById,
  Ll as getDirectorSkillsForRole,
  jl as getMitTransitionManifestEntry,
  Or as getMotion3DPreset,
  Qr as getProgrammaticMotionTemplate,
  Ba as inspectTimelineForProject,
  nc as isBotPresenceActive,
  Fl as isBuiltinDirectorSkillId,
  Yl as listCommercialMotionTemplates,
  Ul as listMitTransitionPresets,
  ed as listMotion3DPresets,
  td as listProgrammaticMotionTemplates,
  Hl as matchExplicitDirectorSkillIdInText,
  zc as mountWorkbenchUi,
  Ea as proposeTimelineEditInProject,
  id as resolveActiveClipTransitionAtPlayhead,
  ad as resolveClipCommercialMotion,
  qa as routeRoomMessage,
  Gl as sanitizeSafeCliBotRef,
  Kl as searchOfflineFalModels,
  La as selectModelForShot,
  Zl as toBridgeV1Snapshot,
  ot as validateProjectInvariants
};
