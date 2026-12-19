/* Bundled offline from IcestoneTech/video-studio-core@c50292efeb93e34d5105b4b655342c8b395a8903 (@ovs/workbench-ui) */
import { r as k, j as re, c as Yi, R as zs } from "./react-vendor.js";
import { aG as Vo, D as Jo, createTimeRange as Ie, ClipSchema as bt, S as ea, B as yt, aH as ta, M as Sn, createRationalTime as X, aI as Cn, aJ as kn, v as Ve, aK as Ke, o as Pn, t as oa, aL as sa, createBlankStudioProject as na, ProjectDocumentSchema as ft, AssetReferenceSchema as $o, l as ia, aM as aa, aN as ra, aO as ca, MathExplainerSceneSchema as la, e as da, d as ua, aP as pa, _ as Be, af as ha, aQ as ma, aR as ga, aS as fa, aT as va, a as ba, aU as ya, aV as Ia, aW as Sa, aX as Ca, a7 as Ws, aE as ka, ab as Pa, aY as Ra, ah as Ko, aZ as xa, a_ as Ta, a4 as Ma, a$ as _a, b0 as qs, b1 as Ba, b2 as Do, b3 as Aa, b4 as Ea, b5 as wa, b6 as Na, b7 as Oa, a9 as nt, b8 as st, b9 as Qs, ba as $a, parseOvsActionsFromReply as Da, bb as zo, routeRoomMessage as ja, ac as La, orcaHistoryFingerprint as Js, bc as oo, bd as Fa, a8 as Xs, ar as Ua, aa as Ga, be as Ha, bf as Za, bg as Va, bh as Ka, bi as za, bj as Ys, ai as Wa, extractRawMentionHandles as qa, bk as Qt, O as Qa } from "./core-schema.js";
import { bl as Dc, bm as jc, bn as Lc, BUILTIN_DIRECTOR_SKILL_IDS as Fc, bo as Uc, bp as Gc, BuiltinDirectorSkillIdSchema as Hc, X as Zc, bq as Vc, br as Kc, ax as zc, bs as Wc, DIRECTOR_SKILLS_CATALOG as qc, DIRECTOR_SKILLS_UPSTREAM_SOURCE as Qc, DirectorSkillCatalogEntrySchema as Jc, DirectorSkillUpstreamSourceSchema as Xc, bt as Yc, MATH_EXPLAINER_TEMPLATES as el, MATH_EXPLAINER_TEMPLATE_IDS as tl, x as ol, bu as sl, bv as nl, bw as il, bx as al, aF as rl, by as cl, bz as ll, c as dl, bA as ul, bB as pl, bC as hl, bD as ml, bE as gl, bF as fl, bG as vl, bH as bl, as as yl, bI as Il, bJ as Sl, createInitialProject as Cl, bK as kl, getDirectorSkillById as Pl, getDirectorSkillsForRole as Rl, E as xl, isBuiltinDirectorSkillId as Tl, bL as Ml, matchExplicitDirectorSkillIdInText as _l, bM as Bl, aw as Al, am as El } from "./core-schema.js";
import { I as Ja, W as Rn, D as Jt, d as en, e as Xa, f as Ya, P as er, O as tr, G as or, S as sr, g as nr, E as ir, h as ar, i as rr, T as cr, j as lr, k as ro, l as dr } from "./workbench-modals.js";
import { A as Nl } from "./workbench-modals.js";
import { D as ur, q as pr, s as hr, v as mr, t as gr, u as fr, w as vr, x as br, y as yr, A as Ir, B as Sr, z as Cr, E as kr, F as Pr, G as xn, H as $t, I as Wo, J as Tn, K as so, m as Rr, d as Mn, f as _n, g as Bn, T as vt, L as An, O as xr, Q as tn, R as on, S as Tr, U as no, V as sn, X as nn, Y as an, Z as rn, _ as Mr, $ as _r, a0 as Br, a1 as Ar, a2 as Er, a3 as wr, a4 as Nr, a5 as jo, a6 as Or, a7 as $r, a8 as Dr, a9 as jr, n as Lr } from "./ovs-engines.js";
import { o as $l, aa as Dl, M as jl, P as Ll, ab as Fl, ac as Ul, ad as Gl } from "./ovs-engines.js";
import { r as Fr, p as Ur, b as qo, g as Gr, B as Hr, d as Lo, c as Fo, f as Nt, e as Zr, h as Vr, i as Kr, m as zr, j as Wr, A as qr, k as Qr, l as Uo, P as Jr, F as Xr, n as Yr, M as ec } from "./workbench-components.js";
import { o as Zl, V as Vl, q as Kl, s as zl } from "./workbench-components.js";
const cn = "ovs.webgpu-compositor", ln = "ovs.export-interop", dn = ur.id, Xo = {
  serializeProjectToOtio: vr,
  validateOtioDocument: fr,
  exportProjectToFcpxml: gr,
  validateFcpxmlDocument: mr,
  createDefaultLocalRenderSpec: hr,
  planFfmpegRender: pr
}, tc = [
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
function un(h) {
  const e = h.list(), o = e.filter(
    (d) => d.kind === "mcp-external" || d.tier === "external_enhanced"
  ), t = e.filter(
    (d) => d.tier === "builtin_baseline" && !d.isMock
  ), i = tc.filter(
    (d) => e.some(
      (g) => !g.isMock && g.capabilities.includes(d)
    )
  ), n = o.length, a = n > 0 ? "external_enhanced" : "builtin_ready", c = n > 0 ? `Engine: External Enhanced (${n} MCP${n === 1 ? "" : "s"})` : "Engine: Built-in Ready (0 External MCPs)", l = n > 0 ? `${n} headless external MCP enhancement${n === 1 ? "" : "s"} connected with built-in fallback active.` : Pr;
  return {
    mode: a,
    externalMcpCount: n,
    builtinPhase2Count: t.length,
    badgeLabel: c,
    notice: l,
    coveredCapabilities: i
  };
}
function oc() {
  return {
    manifest: {
      id: cn,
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
      const h = Date.now(), e = await Ur(), o = Math.max(0, Date.now() - h);
      return {
        connectorId: cn,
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
      return Fr(h);
    }
  };
}
function sc(h = Xo) {
  return {
    manifest: {
      id: ln,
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
        connectorId: ln,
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
      return qo(e.project, e.format, {
        ...e.options,
        provider: h
      });
    }
  };
}
function nc(h = {}, e = {}) {
  const o = e.exportProvider ?? Xo, t = new br(h);
  return t.register(oc()), t.register(sc(o)), yr(t, e.aiProviders), t.register(new Ir(e.aeBridge)), t.register(new Sr()), t.register(new Cr()), t.register(kr()), t;
}
function ic(h, e) {
  if (e.manifest.kind !== "ai-provider")
    throw new xn(
      "INVALID_MANIFEST",
      `OVS-4 AI provider slot requires connector kind "ai-provider" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function ac(h, e) {
  if (e.manifest.kind !== "dcc-bridge")
    throw new xn(
      "INVALID_MANIFEST",
      `OVS-10 DCC bridge slot requires connector kind "dcc-bridge" (received "${e.manifest.kind}")`,
      { connectorId: e.manifest.id, retryable: !1 }
    );
  return h.register(e);
}
function io(h, e) {
  return JSON.stringify([h, e]);
}
function ao(h) {
  return h?.pendingActions?.some((e) => e.type !== "propose_ai_generation") === !0;
}
async function pn(h, e, o) {
  const t = [], i = [], n = [], a = /* @__PURE__ */ new Set();
  for (const c of h) {
    if (c.type !== "import_local_media") {
      t.push(c);
      continue;
    }
    const { targetTrack: l, startFrame: d, startSec: g, title: m } = c, b = (x) => JSON.stringify([
      x.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/"),
      l,
      d,
      d === void 0 ? g : void 0,
      m
    ]), v = b(c.filePath);
    if (a.has(v)) continue;
    const I = e ? await e(c, o).catch(() => ({ error: "无法核验本机素材。" })) : { filePath: c.filePath };
    if ("error" in I) {
      n.push(I.error);
      continue;
    }
    const f = b("pending" in I ? I.pending.filePath : I.filePath);
    a.has(f) || ("pending" in I ? i.push(I.pending) : t.push({ ...c, filePath: I.filePath })), a.add(v), a.add(f);
  }
  return { ready: t, pending: i, warnings: n };
}
class rc {
  projects = /* @__PURE__ */ new Map();
  remember(e) {
    const o = e.collaborationRoom;
    if (!o?.executedActionBatchKeys?.length) return;
    const t = new Set(o.messages.flatMap((n) => {
      const a = n.turnTrace?.actionExecution;
      return a && (ao(a) || a.pendingMediaAuthorizations?.length) ? [a.batchKey] : [];
    })), i = this.projects.get(e.id) ?? /* @__PURE__ */ new Map();
    for (const n of o.executedActionBatchKeys)
      i.get(n) !== "settled" && i.set(n, t.has(n) ? "proposed" : "settled");
    this.projects.set(e.id, i);
  }
  get(e, o) {
    return this.projects.get(e)?.get(o);
  }
}
async function cc(h, e) {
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
function Bt(h, e, o) {
  if (e.locked) throw new Error("轨道已锁定。");
  return { ...h, tracks: h.tracks.map((t) => t.id === e.id ? { ...e, clips: o } : t) };
}
function hn(h, e, o) {
  return kn.parse({ id: o, presetId: h === "cross_dissolve" ? "fade" : h, durationSec: e });
}
function En(h, e) {
  const o = (c) => Jo(c, e), t = (c, l) => {
    const d = Math.round((yt(c) + yt(l)) * e);
    return X(Math.max(l.value > 0 ? 1 : 0, d - o(c).value), e);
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
function mn(h) {
  return h.replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function wn(h) {
  const e = h.trim().toLowerCase();
  if (/^(?:trk_v(?:[1-9]\d*|_[a-z0-9_-]+)|v[1-9]\d*)$/.test(e)) return "video";
  if (/^(?:trk_a(?:[1-9]\d*|_[a-z0-9_-]+)|a[1-9]\d*)$/.test(e)) return "audio";
  if (/^(?:trk_s(?:[1-9]\d*|_[a-z0-9_-]+)|s[1-9]\d*)$/.test(e)) return "subtitle";
}
function lc(h, e) {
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
function Nn(h, e, o, t = !1) {
  const i = o ? h.tracks.find((n) => n.id === o) : h.tracks.find((n) => n.kind === e);
  if (o) {
    if (i) {
      if (i.kind !== e)
        throw new Error(`目标轨道类型不符：${o} 为 ${i.kind} 轨，不能导入 ${e} 素材。`);
      return i;
    }
    const n = wn(o);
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
function dc(h, e) {
  try {
    if (Nn(h, e.mediaKind === "audio" ? "audio" : "video", e.targetTrack)?.locked) return "目标轨道已锁定。";
  } catch (o) {
    return o.message;
  }
}
function uc(h, { action: e, media: o }, t) {
  const i = h.settings.fps, n = (f) => X(f, i), a = (f) => Math.round(yt(f) * i), c = (f, x, _ = 0) => f ?? (x === void 0 ? _ : Math.round(x * i)), l = (f, x, _ = !1) => {
    const T = Nn(h, f, x, _);
    if (T) return { track: T, project: h };
    const N = x ?? (f === "subtitle" ? "trk_s1" : f === "audio" ? "trk_a1" : f === "video" ? "trk_v1" : `${t}_track`), O = Cn.parse({ kind: f, id: N, name: lc(f, N) });
    return { track: O, project: { ...h, tracks: [...h.tracks, O] } };
  };
  if (e.type === "set_project_meta") {
    const { title: f, width: x = h.settings.width, height: _ = h.settings.height, fps: T = i } = e, N = T === i ? h : En(h, T);
    return { project: { ...N, name: f ?? h.name, settings: { ...N.settings, width: x, height: _, fps: T } } };
  }
  if (e.type === "add_shot_clip" || e.type === "import_local_media" && o) {
    const f = e.type === "add_shot_clip" ? e : void 0, x = f?.trackId ?? (e.type === "import_local_media" ? e.targetTrack : void 0), _ = f?.trackKind ?? (x && f ? h.tracks.find((u) => u.id === x)?.kind ?? wn(x) : void 0) ?? (o?.kind === "audio" ? "audio" : "video"), T = l(_, x, !!f?.trackKind);
    if (T.track.locked) throw new Error("轨道已锁定。");
    const N = o ? Math.floor(o.durationSeconds * i + 1e-6) : c(f?.durationFrames, f?.durationSec, 3 * i), O = Ie(n(0), n(Math.max(1, Math.round(N))));
    if (e.type === "import_local_media" && o) {
      const u = {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: O,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      };
      if (e.replaceTrack) {
        const z = bt.parse({
          id: t,
          name: e.title ?? o.name ?? "素材",
          timelineStart: n(c(e.startFrame, e.startSec, 0)),
          sourceRange: O,
          nodeGraphId: h.nodeGraphs[0]?.id,
          mediaRef: u
        }), B = Bt(T.project, T.track, []);
        return { project: $t(B, T.track.id, z), primary: z };
      }
      if (e.startFrame === void 0 && e.startSec === void 0) {
        const z = mn(o.filePath), B = T.track.clips.find(
          (j) => mn(j.mediaRef.uri) === z
        );
        if (B) {
          const j = {
            ...B,
            name: e.title ?? o.name ?? B.name,
            sourceRange: O,
            mediaRef: { ...B.mediaRef, ...u }
          };
          return {
            project: Bt(
              T.project,
              T.track,
              T.track.clips.map((L) => L.id === B.id ? j : L)
            ),
            primary: j,
            warning: `目标轨道 ${T.track.id} 已包含同路径素材，已幂等更新（跳过重复并排粘贴）：${o.filePath}`
          };
        }
      }
    }
    const K = T.track.clips.reduce((u, z) => Math.max(u, a(z.timelineStart) + a(z.sourceRange.duration)), 0), D = bt.parse({
      id: t,
      name: e.title ?? f?.label ?? o?.name ?? "分镜",
      timelineStart: n(c(e.startFrame, e.startSec, K)),
      sourceRange: O,
      nodeGraphId: h.nodeGraphs[0]?.id,
      mediaRef: o ? {
        uri: o.filePath,
        kind: o.kind,
        mimeType: o.mimeType,
        availableRange: O,
        metadata: { width: o.width, height: o.height, fps: o.fps, codec: o.codec, hasAudio: o.hasAudio }
      } : { uri: `ovs://storyboard/${t}`, kind: "missing" },
      metadata: f ? { storyboard: !0, label: f.label, notes: f.notes, prompt: f.prompt, colorTag: f.colorTag } : void 0,
      transitionIn: f?.transitionIn ? hn(f.transitionIn, Math.min(0.5, N / i), `${t}_in`) : void 0
    });
    return { project: $t(T.project, T.track.id, D), primary: D };
  }
  if (e.type === "upsert_subtitle") {
    const f = l("subtitle");
    let x = e.subtitleId ?? `${t}_cue`, _ = e.subtitleId ? f.track.clips.find((j) => j.subtitleCues.some((L) => L.id === x)) : void 0, T = _?.subtitleCues.find((j) => j.id === x);
    const N = c(e.startFrame, e.startSec, a(T ? T.range.startTime : h.playhead)), O = c(e.endFrame, e.endSec, T ? N + a(T.range.duration) : N + Math.round(2 * i));
    if (O <= N) throw new Error("字幕结束时间必须晚于开始时间。");
    if (!e.subtitleId) {
      const j = e.text.trim(), L = O - N;
      for (const se of f.track.clips) {
        const ne = se.subtitleCues.find(
          (ce) => ce.text.trim() === j && a(ce.range.startTime) === N && a(ce.range.duration) === L
        );
        if (ne) {
          _ = se, T = ne, x = ne.id;
          break;
        }
      }
    }
    const K = ea.parse({ id: x, text: e.text, range: Ie(n(N), n(O - N)), style: e.style ?? T?.style }), D = _ ?? f.track.clips.find((j) => j.metadata?.chatSubtitleCarrier === !0), u = D ?? bt.parse({
      id: t,
      name: "字幕",
      timelineStart: n(0),
      sourceRange: Ie(n(0), n(O)),
      mediaRef: { kind: "missing", uri: `ovs://subtitles/${t}` },
      metadata: { chatSubtitleCarrier: !0 }
    }), z = u.subtitleCues.some((j) => j.id === x) ? u.subtitleCues.map((j) => j.id === x ? K : j) : [...u.subtitleCues, K], B = {
      ...u,
      subtitleCues: z,
      sourceRange: { ...u.sourceRange, duration: n(Math.max(O, a(u.sourceRange.duration))) }
    };
    return { project: Bt(f.project, f.track, D ? f.track.clips.map((j) => j.id === u.id ? B : j) : [...f.track.clips, B]), primary: { ...B, timelineStart: n(N) } };
  }
  if (e.type === "update_color_grade") {
    const f = h.nodeGraphs.find((A) => A.nodes.some((p) => p.kind === "color_grade"));
    if (!f) throw new Error("未找到调色节点。");
    const x = Gr(h.luts), _ = e.lutPreset === "warm" ? "lut_preset_film_matte" : e.lutPreset, T = _ && x.find((A) => A.id === _ || A.title === _), N = e.lutPreset === "warm" ? 35 : e.lutPreset === "cool" ? -35 : void 0, O = (A) => typeof A == "number" && Number.isFinite(A) ? A : void 0, K = (A, p, w) => Math.max(p, Math.min(w, A)), D = O(e.exposure), u = O(e.contrast), z = O(e.saturation), B = O(e.temperature), j = O(e.warmth), L = D !== void 0 || u !== void 0 || z !== void 0 || B !== void 0 || j !== void 0, se = !!(e.lutPreset && !T && N === void 0);
    if (se && !L) {
      const A = x.map((p) => p.id).join(", ");
      throw new Error(`未找到调色预设「${e.lutPreset}」，可用预设：${A}。`);
    }
    let ne = B;
    ne === void 0 && j !== void 0 && (ne = Math.abs(j) <= 1 ? j * 100 : j);
    const ce = ne === void 0 ? N : K(ne, -100, 100), J = f.nodes.map((A) => {
      if (A.kind === "lut_3d" && T) return { ...A, params: { ...A.params, lutId: T.id } };
      if (A.kind !== "color_grade") return A;
      const p = D !== void 0 ? K(D, -6, 6) : A.params.exposure, w = u !== void 0 ? K(u, 0, 3) : A.params.contrast, H = z !== void 0 ? K(z, 0, 3) : A.params.saturation, Z = ce ?? A.params.temperature;
      return { ...A, params: { ...A.params, exposure: p, contrast: w, saturation: H, temperature: Z } };
    }), he = T && J.some((A) => A.kind === "lut_3d") && !h.luts.some((A) => A.id === T.id), ye = se ? `调色预设「${e.lutPreset}」未匹配，已保留并应用其余有效数值调色参数。` : void 0;
    return {
      project: {
        ...h,
        luts: he ? [...h.luts, T] : h.luts,
        nodeGraphs: h.nodeGraphs.map((A) => A.id === f.id ? { ...f, nodes: J } : A)
      },
      ...ye ? { warning: ye } : {}
    };
  }
  if (e.type === "propose_ai_generation" || e.type === "import_local_media") return { project: h };
  const d = "trackId" in e ? e.trackId : void 0, g = "clipIndex" in e ? e.clipIndex : void 0, m = e.clipId ?? (g === void 0 ? h.selectedClipId : void 0), b = h.tracks.find((f) => d ? f.id === d : m ? f.clips.some((x) => x.id === m) : f.kind === "video"), v = m ? b?.clips.find((f) => f.id === m) : b?.clips[g ?? -1];
  if (!b || !v) throw new Error("未找到目标片段。");
  if (b.locked) throw new Error("轨道已锁定。");
  if (e.type === "delete_clip") return { project: Bt(h, b, b.clips.filter((f) => f.id !== v.id)) };
  if (e.type === "split_clip") {
    const f = n(c(e.atFrame, e.atSec, a(h.playhead))), x = Wo(h, v.id, f), _ = x.tracks.find((T) => T.id === b.id)?.clips.find((T) => a(T.timelineStart) === f.value);
    return { project: x, primary: _ };
  }
  if (e.type === "move_clip") {
    const f = n(c(e.startFrame, e.startSec, a(v.timelineStart)));
    return { project: Tn(h, v.id, e.targetTrackId ?? b.id, f), primary: { ...v, timelineStart: f } };
  }
  if (e.type === "trim_clip") {
    const f = a(v.sourceRange.startTime), x = e.inFrame ?? f, _ = f + a(v.sourceRange.duration), T = e.outFrame ?? c(e.durationFrames, e.durationSec, _ - x) + x;
    if (T <= x) throw new Error("修剪后的片段必须大于零帧。");
    let N = h;
    return T > _ && (N = so(N, v.id, "out", n(T - _))), x !== f && (N = so(N, v.id, "in", n(x - f))), T < _ && (N = so(N, v.id, "out", n(T - _))), { project: N, primary: N.tracks.find((O) => O.id === b.id)?.clips.find((O) => O.id === v.id) };
  }
  let I;
  if (e.type === "set_transition") {
    const f = Math.min(30, yt(v.sourceRange.duration), c(e.durationFrames, e.durationSec, Math.round(i / 2)) / i);
    I = { ...v, [e.boundary === "out" ? "transitionOut" : "transitionIn"]: hn(e.transitionType ?? e.typeName ?? "fade", f, t) };
  } else if (e.type === "apply_motion_3d") {
    const f = ta.parse(e.preset), x = Sn.parse({ ...Rr(f).defaultScene, ...e.params, presetId: f });
    I = { ...v, motion3D: x, postprocessing: x.postprocessing };
  } else {
    const f = Mn.parse(e.preset), x = _n.parse({ ...Bn(f).defaultParams, ...e.params });
    I = { ...v, metadata: { ...v.metadata, commercialMotion: { templateId: f, params: x, engine: "animejs-v4", updatedAt: (/* @__PURE__ */ new Date()).toISOString() } } };
  }
  return { project: Bt(h, b, b.clips.map((f) => f.id === v.id ? I : f)), primary: I };
}
function gn(h, e, o) {
  let t = h, i;
  const n = [], a = [];
  let c = 0;
  e.forEach((b, v) => {
    try {
      const I = uc(t, b, `chat_${Vo(o).slice(0, 14)}_${v}`);
      if (I.warning && n.push(I.warning), I.project === t) return;
      t = I.project, i ??= I.primary, i && i.timelineStart.rate !== t.settings.fps && (i = { ...i, timelineStart: Jo(i.timelineStart, t.settings.fps) }), a.push(b.action.type);
    } catch (I) {
      c += 1, n.push(`${b.action.type}：${I instanceof Error ? I.message.split(`
`)[0] : "未能应用。"}`);
    }
  }), i && t.tracks.some((b) => b.clips.some((v) => v.id === i?.id)) ? t = { ...t, selectedClipId: i.id, playhead: i.timelineStart } : t.selectedClipId && !t.tracks.some((b) => b.clips.some((v) => v.id === t.selectedClipId)) && (t = { ...t, selectedClipId: null });
  const l = a.filter((b) => b === "add_shot_clip").length, d = a.filter((b) => b === "upsert_subtitle").length, g = a.includes("update_color_grade"), m = [l ? `+${l} 分镜` : "", d ? `+${d} 字幕` : "", g ? "调色已更新" : ""].filter(Boolean).join(" / ");
  return { project: t, appliedCount: a.length, skippedCount: c, warnings: n, summaryZh: `已同步时间轴：${m || `${a.length} 项编辑`}` };
}
const Ot = (h) => h !== null && typeof h == "object" && !Array.isArray(h), Et = (h, e) => h === e || JSON.stringify(h) === JSON.stringify(e), Go = (h) => Ot(h) && Object.keys(h).length === 2 && typeof h.value == "number" && typeof h.rate == "number";
function pc(h, e) {
  const o = ({ revision: t, updatedAt: i, ...n }) => n;
  return !Et(o(h), o(e));
}
function Ho(h) {
  const e = /* @__PURE__ */ new Map();
  for (const o of h) {
    const t = Ot(o) ? o.messageId ?? o.id : void 0;
    if (typeof t != "string" || e.has(t)) return;
    e.set(t, o);
  }
  return e;
}
function Qo(h, e, o, t) {
  if (Et(e, h) || Et(e, o)) return o;
  if (Et(o, h)) return e;
  if (t && Go(h) && Go(e) && Go(o) && (h.rate !== e.rate || h.rate !== o.rate))
    return Et(Jo(h, o.rate), o) ? e : o;
  if (Ot(e) && Ot(o) && (h === void 0 || Ot(h))) {
    const i = /* @__PURE__ */ new Set([...Object.keys(o), ...Object.keys(e)]);
    return Object.fromEntries([...i].map((n) => [n, Qo(h?.[n], e[n], o[n], t)]));
  }
  if (Array.isArray(e) && Array.isArray(o) && (h === void 0 || Array.isArray(h))) {
    const i = Ho(h ?? []), n = Ho(e), a = Ho(o);
    if (i && n && a)
      return [.../* @__PURE__ */ new Set([...a.keys(), ...n.keys()])].map((l) => Qo(i.get(l), n.get(l), a.get(l), t)).filter((l) => l !== void 0);
  }
  return o;
}
function Xt(h) {
  const e = h?.turnTrace;
  return e?.state === "done" || e?.state === "interrupted" || e?.state === "blocked" && e.completedAtMs !== void 0;
}
function On(h, e, o, t = !1) {
  const i = e.collaborationRoom, n = o.collaborationRoom, a = h.collaborationRoom ?? (t ? void 0 : i), c = [.../* @__PURE__ */ new Set([...n?.executedActionBatchKeys ?? [], ...i?.executedActionBatchKeys ?? []])];
  if (!a && !c.length && !i?.messages.length) return h;
  const l = new Map(a?.messages.map((g) => [g.messageId, g])), d = new Map(n?.messages.map((g) => [g.messageId, g]));
  for (const g of i?.messages ?? []) {
    const m = d.get(g.messageId), b = g.turnTrace?.actionExecution, v = m?.turnTrace?.actionExecution;
    b && (!v || !t || v.status === "proposed" && b.status !== "proposed" || v.status === "applied" && b.status === "undone") || !m && (t || g.turnTrace) || Xt(g) && !Xt(m) && (!t || !v) ? l.set(g.messageId, g) : m && Xt(m) && !Xt(g) && l.set(g.messageId, m);
  }
  return {
    ...h,
    collaborationRoom: {
      ...a ?? Ke(),
      messages: [...l.values()],
      ...c.length ? { executedActionBatchKeys: c } : {}
    }
  };
}
function $n(h, e) {
  const o = On(e, h, e, !0);
  return Ve(o).valid ? o : e;
}
function hc(h, e, o) {
  const t = h.settings.fps !== e.settings.fps || h.settings.fps !== o.settings.fps;
  try {
    const i = On(Qo(h, e, o, t), e, o), n = t ? En(i, i.settings.fps) : i;
    if (Ve(n).valid) return n;
  } catch {
  }
  return $n(e, o);
}
function Yo(h, e, o, t) {
  const i = h.tracks.find((a) => a.id === o && a.kind === e) ?? h.tracks.find((a) => a.kind === e);
  if (i) return { project: h, track: i };
  const n = Cn.parse({ id: h.tracks.some((a) => a.id === o) ? `${o}_${h.revision}` : o, name: t, kind: e });
  return { project: { ...h, tracks: [...h.tracks, n] }, track: n };
}
function es(h, e) {
  return h.clips.reduce((o, t) => {
    const i = oa(Ie(t.timelineStart, t.sourceRange.duration));
    return Pn(i, o) > 0 ? i : o;
  }, X(0, e));
}
function Dn(h, e) {
  return X(Math.max(1, Math.floor(h * e + 1e-6)), e);
}
function mc(h, e) {
  let o = h;
  const t = h.settings.fps;
  let i;
  for (const [n, a] of e.entries()) {
    const c = a.kind === "audio", l = Yo(o, c ? "audio" : "video", c ? "trk_a1" : "trk_v1", c ? "A1 音频" : "V1 主轨"), d = `clip_import_${h.revision}_${n}`, g = Dn(a.durationSeconds, t), m = Ie(X(0, t), g);
    o = $t(l.project, l.track.id, bt.parse({
      id: d,
      name: a.name,
      timelineStart: es(l.track, t),
      sourceRange: m,
      nodeGraphId: c ? void 0 : h.nodeGraphs[0]?.id,
      mediaRef: {
        uri: a.filePath,
        kind: a.kind,
        mimeType: a.mimeType,
        availableRange: m,
        metadata: { hasAudio: a.hasAudio, width: a.width, height: a.height, fps: a.fps }
      }
    })), i ??= d;
  }
  return i ? { ...o, selectedClipId: i } : o;
}
function jn(h, e, o) {
  const t = h.mediaRef.metadata?.duration;
  return Dn(h.mediaRef.kind === "image" ? 5 : typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e, o);
}
function gc(h, e, o) {
  const t = h.settings.fps, i = Yo(h, "take-candidates", "trk_takes", "T1 候选"), n = e[0];
  if (!n) return h;
  const a = `clip_${n.id}`;
  if (i.track.clips.some((l) => l.id === a)) return h;
  const c = h.tracks.find((l) => l.kind === "video")?.clips.find((l) => l.id === n.clipId);
  return $t(i.project, i.track.id, bt.parse({
    id: a,
    name: "AI 生成候选",
    timelineStart: c?.timelineStart ?? es(i.track, t),
    sourceRange: Ie(X(0, t), jn(n, o, t)),
    mediaRef: n.mediaRef,
    takes: e.map((l) => ({ ...l, clipId: a })),
    metadata: { generationTargetClipId: c?.id }
  }));
}
function fc(h, e) {
  const o = h.tracks.find((I) => I.kind === "take-candidates"), t = o?.clips.find((I) => I.takes.some((f) => f.id === e)), i = t?.takes.find((I) => I.id === e);
  if (!t || !i || !o) return h;
  const { track: n, project: a } = Yo(h, "video", "trk_v1", "V1 主轨");
  if (n.locked || o.locked)
    throw new vt("TRACK_LOCKED", "请先解锁主轨和候选轨。");
  const c = h.settings.fps, l = n.clips.find((I) => I.id === t.metadata?.generationTargetClipId), d = jn(i, t.sourceRange.duration.value / c, c), g = Ie(
    X(0, c),
    l && Pn(l.sourceRange.duration, d) < 0 ? l.sourceRange.duration : d
  ), m = {
    ...l ?? t,
    id: l?.id ?? `main_${i.id}`,
    name: l?.name ?? i.label,
    timelineStart: l?.timelineStart ?? es(n, c),
    sourceRange: g,
    nodeGraphId: l?.nodeGraphId ?? h.nodeGraphs[0]?.id,
    takes: [...l?.takes ?? [], { ...i, clipId: l?.id ?? `main_${i.id}` }]
  }, b = t.takes.filter((I) => I.id !== e), v = {
    ...a,
    selectedClipId: m.id,
    tracks: a.tracks.map((I) => I.id === n.id ? { ...I, clips: l ? I.clips.map((f) => f.id === m.id ? m : f) : [...I.clips, m] } : I.id !== o.id ? I : { ...I, clips: I.clips.flatMap((f) => f.id !== t.id ? [f] : b.length ? [{ ...f, takes: b, mediaRef: b[0].mediaRef }] : []) })
  };
  return An(v, m.id, e);
}
const vc = "ovs.ae.v1";
function bc(h) {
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
function yc(h, e) {
  const o = Rn.find(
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
function Ic(h, e) {
  const o = {};
  for (const t of h.connectors) {
    if (t.kind !== "ai-provider") continue;
    const n = e.get(t.id)?.manifest?.providerId;
    n && (o[n] = t.health ? t.health.status : "unchecked");
  }
  return o;
}
function Sc(h) {
  const e = h.audioMixSpec ?? no(-14), o = h.voiceProfiles?.[0] ?? null;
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
function Cc(h) {
  const e = h.settings.fps, o = h.settings.sampleRate === 44100 ? 44100 : 48e3, t = Number((1e3 / e).toFixed(2)), i = h.avSyncAnchors ?? [], n = i.filter((l) => l.kind === "beat_cut"), a = h.tracks.filter((l) => l.kind === "subtitle").flatMap((l) => l.clips.flatMap((d) => d.subtitleCues)), c = i.reduce((l, d) => {
    const g = d.provenance?.measuredDriftMs ?? 0;
    return g > l ? g : l;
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
function kc(h) {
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
const Yt = 1e4;
function wt(h) {
  return !!(h.readOnlySideChat || h.turnTrace?.turnId?.startsWith("side_") || h.messageId.startsWith("msg_orca_side_"));
}
function fn(h) {
  return !wt(h) && h.messageId.startsWith("msg_orca_") && !h.messageId.startsWith("msg_orca_history_");
}
function vn(h) {
  if (h.senderType !== "bot" || !h.content.trim()) return !1;
  const e = h.turnTrace?.state;
  return e === void 0 || e === "done" || e === "blocked" || e === "interrupted";
}
function eo(h) {
  return h.orcaChatId ?? h.turnTrace?.orcaChatId;
}
function bn(h, e, o) {
  return !h || !e || h === e ? !0 : o && e.startsWith("bot-group-member-");
}
function At(h) {
  return h.turnTrace?.actionExecution?.batchKey ?? io(h.turnTrace?.turnId ?? h.messageId, h.messageId);
}
class Pc {
  chatBatchesInFlight = /* @__PURE__ */ new Set();
  chatBatchReceipts = new rc();
  convergedMessageTargets = /* @__PURE__ */ new Map();
  convergedBatchAliases = /* @__PURE__ */ new Map();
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
  aeHostDiagnostics = Ja;
  aeSelectedTemplateId = Rn[0]?.id ?? "ovs_tpl_kinetic_title";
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
  constructor(e = na(), o = {}) {
    if (!Number.isSafeInteger(e.revision) || e.revision < 0 || e.revision >= Number.MAX_SAFE_INTEGER)
      throw new RangeError(
        `Initial project revision must be a non-negative safe integer < Number.MAX_SAFE_INTEGER, received ${e.revision}`
      );
    this.publishedRevision = e.revision, this.liveProjectBaseline = e, this.chatBatchReceipts.remember(e), this.selectedClipId = e.selectedClipId ?? null, this.playhead = { ...e.playhead }, this.activeStage = o.initialStage ?? "one_click", this.history = new sa(e, {
      maxDepth: 100
    }), this.exportProvider = o.exportProvider ?? Xo, this.connectorRegistry = o.connectorRegistry ?? nc(o.connectorEnv, {
      exportProvider: this.exportProvider,
      aiProviders: o.aiProviders,
      aeBridge: o.aeBridge
    }), this.consistencyEngine = new xr({
      registry: this.connectorRegistry,
      autoRegisterBuiltin: !0
    }), this.choreographer = new Hr(() => this.emit(!0));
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
    return un(this.connectorRegistry);
  }
  setStage(e) {
    this.activeStage !== e && (this.activeStage = e, this.emit());
  }
  applyExternalProjectDocument(e, o = !1) {
    const t = ft.parse(e), i = t.id !== this.history.current.id, n = o && !i;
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
    const t = ft.safeParse(e);
    if (!t.success || !Ve(t.data).valid) return;
    const i = t.data, n = hc(this.liveProjectBaseline, o, i), a = Ve(n).valid ? n : $n(o, i);
    this.liveProjectBaseline = i;
    const c = Lo(o, a);
    c && this.choreographer.startChoreography(c, void 0, !1), this.replaceProjectDocument(a, !0);
  }
  needsLiveProjectSave(e) {
    return pc(e, this.liveProjectBaseline);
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
      invariants: Ve(e),
      exportStatusMessage: this.exportStatusMessage,
      lastExportPreview: this.lastExportPreview,
      lastTimelineError: this.lastTimelineError,
      connectorDiagnostics: t,
      progressiveEngineStatus: un(
        this.connectorRegistry
      ),
      aiVariantTelemetry: { ...this.aiVariantTelemetry },
      aiProviderHealth: Ic(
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
      audioQc: Sc(e),
      syncQc: Cc(e),
      botProposals: kc(e),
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
    const t = $o.parse(e), n = this.getAuthoritativeProject().assetReferences ?? [];
    let a = n.findIndex((d) => d.id === t.id);
    a < 0 && o.matchByContentSha256 && t.contentSha256 && (a = n.findIndex(
      (d) => d.contentSha256 === t.contentSha256 && d.kind === t.kind
    ));
    const c = a < 0 ? [...n, t] : n.map(
      (d, g) => g !== a ? d : o.replaceExisting ? t : $o.parse({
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
    const t = $o.parse(e), i = ia.parse(o), n = this.getAuthoritativeProject(), a = [
      ...(n.assetReferences ?? []).filter((m) => m.id !== t.id),
      t
    ], c = [
      ...(n.consistencyLocks ?? []).filter((m) => m.id !== i.id),
      i
    ], l = tn(a, c, {
      clipId: n.selectedClipId ?? void 0
    }), d = l.valid ? on(l, { tier: "builtin_baseline" }) : null, g = this.allocateNextRevision();
    return this.history.execute({
      label: `Lock asset ${t.name} (${i.scope})`,
      apply: (m) => ({
        ...m,
        revision: g,
        assetReferences: a,
        consistencyLocks: c
      })
    }), this.publishedRevision = g, this.lastCompiledReferencePack = d, this.lastTimelineError = null, this.emit(), { ok: l.valid, referencePack: d };
  }
  upsertVoiceProfile(e) {
    const o = Tr(e), i = [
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
    const t = no(e, o), i = this.allocateNextRevision();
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
    const t = aa.parse(e), i = ra.parse(o), n = this.getAuthoritativeProject(), a = t.fps, c = Math.max(1, Math.round(a)), l = n.nodeGraphs[0]?.id ?? null, d = Fo.find(
      (p) => p.id === t.recommendedLutId
    ), g = d && !n.luts.some((p) => p.id === d.id) ? [...n.luts, d] : [...n.luts], m = g.some(
      (p) => p.id === t.recommendedLutId
    ) ? t.recommendedLutId : g[0]?.id ?? null, b = n.nodeGraphs.map((p) => ({
      ...p,
      nodes: p.nodes.map(
        (w) => w.kind === "lut_3d" ? { ...w, params: { ...w.params, lutId: m } } : w
      )
    })), v = Jt[0], I = /* @__PURE__ */ new Map();
    for (const p of [...v.assets, ...n.assetReferences ?? []])
      I.set(p.id, p);
    const f = `asset_${t.id}_palette`;
    t.dominantPaletteHex.length > 0 && I.set(f, {
      id: f,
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
    for (const p of i.targetAssetIds)
      I.has(p) || I.set(p, {
        id: p,
        kind: "product_sku",
        name: `${i.targetBrandName} Asset (${p})`,
        description: `Locked target brand asset for ${i.targetBrandName}`,
        canonicalTraitTokens: [i.targetBrandName],
        referenceUris: [`ovs://assets/${p}.png`],
        framingAnchor: "product_hero"
      });
    const x = [...I.values()], _ = /* @__PURE__ */ new Map();
    for (const p of n.consistencyLocks ?? [])
      _.set(p.id, p);
    for (const p of i.targetAssetIds) {
      const w = `lock_brand_${p}`;
      _.set(w, {
        id: w,
        assetId: p,
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      });
    }
    t.dominantPaletteHex.length > 0 && _.set(`lock_${f}`, {
      id: `lock_${f}`,
      assetId: f,
      scope: "project",
      strength: "guided",
      weight: 0.85,
      enabled: !0
    });
    const T = [..._.values()], N = sn({
      id: i.targetVoiceProfileId,
      displayName: `${i.targetBrandName} Voice (Built-in)`,
      locked: !0
    }), O = [
      ...(n.voiceProfiles ?? []).filter((p) => p.id !== N.id),
      N
    ], K = no(i.targetLufs, {
      sampleRateHz: 48e3
    });
    let D = 0;
    const u = t.shots.map((p) => {
      const w = Math.max(1, Math.round(p.durationSec * c)), Z = {
        id: `clip_rep_${p.shotIndex + 1}`,
        name: `${String(p.shotIndex + 1).padStart(2, "0")} ${i.targetBrandName} — ${p.framing} (${p.cameraMotion})`,
        sourceRange: Ie(
          X(0, a),
          X(w, a)
        ),
        timelineStart: X(D, a),
        mediaRef: {
          uri: `ovs://replication/${t.id}/shot-${p.shotIndex + 1}.mov`,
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
          framing: p.framing,
          cameraMotion: p.cameraMotion,
          visualSummary: p.visualSummary,
          cutOnBeat: p.cutOnBeat,
          breakdownId: t.id
        }
      };
      return D += w, Z;
    }), z = Math.max(
      c,
      D > 0 ? D : Math.round(t.durationSec * c)
    ), B = Math.max(
      1,
      Math.round(60 / t.estimatedBpm * c)
    ), j = [];
    let L = 0;
    for (let p = 0; p < z; p += B)
      j.push({
        id: `beat_rep_${L + 1}`,
        time: X(p, a),
        strength: L % 4 === 0 ? 0.98 : 0.72,
        barIndex: Math.floor(L / 4),
        beatIndex: L % 4,
        isDownbeat: L % 4 === 0
      }), L += 1;
    let se = 0;
    const ne = t.shots.map((p) => {
      const w = Math.max(1, Math.round(p.durationSec * c)), H = {
        id: `cue_rep_${p.shotIndex + 1}`,
        range: Ie(
          X(se, a),
          X(w, a)
        ),
        text: p.onScreenText ?? p.voiceoverLine ?? p.visualSummary
      };
      return se += w, H;
    }), ce = n.tracks.map((p) => {
      if (p.id === "trk_v1" && u.length > 0)
        return { ...p, clips: u };
      if (p.kind === "audio" && p.clips.length > 0) {
        const w = p.clips[0];
        return {
          ...p,
          name: `A1 Brand Bed (${Math.round(t.estimatedBpm)} BPM)`,
          clips: [
            {
              ...w,
              timelineStart: X(0, a),
              sourceRange: Ie(
                X(0, a),
                X(z, a)
              ),
              beatMarkers: j
            }
          ]
        };
      }
      return p.kind === "subtitle" && ne.length > 0 ? {
        ...p,
        clips: [
          bt.parse({
            ...p.clips[0] ?? {
              id: `clip_captions_${p.id}`,
              name: "字幕",
              mediaRef: { uri: `ovs://replication/${t.id}/captions`, kind: "missing" }
            },
            timelineStart: X(0, a),
            sourceRange: Ie(
              X(0, a),
              X(z, a)
            ),
            subtitleCues: ne
          })
        ]
      } : p;
    }), J = tn(x, T, {
      clipId: u[0]?.id
    }), he = J.valid ? on(J, { tier: "builtin_baseline" }) : null, ye = this.allocateNextRevision(), A = {
      ...n,
      name: `${i.targetBrandName} — Replication (${t.aspectRatio})`,
      revision: ye,
      settings: {
        ...n.settings,
        fps: a
      },
      luts: g,
      nodeGraphs: b,
      tracks: ce,
      selectedClipId: u[0]?.id ?? n.selectedClipId,
      playhead: X(0, a),
      assetReferences: x,
      consistencyLocks: T,
      voiceProfiles: O,
      audioMixSpec: {
        ...K,
        ducking: {
          ...K.ducking,
          dialogueTrackIds: [...K.ducking.dialogueTrackIds],
          bgmTrackIds: [...K.ducking.bgmTrackIds]
        }
      },
      referenceBreakdown: t,
      brandReplicationBrief: i
    };
    return this.history.execute({
      label: `Load brand replication breakdown (${i.targetBrandName})`,
      apply: () => A
    }), this.publishedRevision = ye, this.playhead = A.playhead, this.selectedClipId = A.selectedClipId ?? null, this.lastCompiledReferencePack = he, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      referencePack: he,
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
    const o = this.getAuthoritativeProject(), t = Jt.find((A) => A.id === e.assetPackId) ?? Jt[0], i = e.targetLufs ?? -14, n = e.voiceLanguage ?? "en-US", a = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, c = /* @__PURE__ */ new Map();
    for (const A of [...t.assets, ...o.assetReferences ?? []])
      c.set(A.id, A);
    const l = /* @__PURE__ */ new Map();
    for (const A of [...t.locks, ...o.consistencyLocks ?? []])
      l.set(A.id, A);
    const d = [...c.values()], g = [...l.values()], m = await this.consistencyEngine.compile({
      assets: d,
      locks: g,
      target: { clipId: o.selectedClipId ?? void 0 },
      policy: {
        preferExternalEnhanced: !0,
        silentBuiltinFallback: !0,
        forbidMockForProductionOutput: !0
      },
      checkHealth: !1
    }), b = sn({
      id: `voice_builtin_${n.toLowerCase().replace("-", "_")}`,
      language: n,
      locked: !0
    }), v = [
      ...(o.voiceProfiles ?? []).filter((A) => A.id !== b.id),
      b
    ], I = no(i, {
      sampleRateHz: 48e3
    }), f = e.lutId ?? o.luts[0]?.id ?? null, x = f !== null ? Fo.find((A) => A.id === f) : void 0, _ = x && !o.luts.some((A) => A.id === x.id) ? [...o.luts, x] : [...o.luts], T = f !== null && _.some((A) => A.id === f) ? o.nodeGraphs.map((A) => ({
      ...A,
      nodes: A.nodes.map(
        (p) => p.kind === "lut_3d" ? { ...p, params: { ...p.params, lutId: f } } : p
      )
    })) : o.nodeGraphs, N = o.settings.fps, O = Math.max(
      4,
      o.referenceBreakdown?.durationSec ?? 15
    ), K = en(O, a, 48e3), D = nn({
      samples: K,
      sampleRateHz: 48e3,
      fps: N
    }), u = o.tracks.map((A) => {
      if (A.kind !== "audio" || A.locked || A.clips.length === 0)
        return A;
      const p = A.clips[0];
      return {
        ...A,
        clips: [
          {
            ...p,
            beatMarkers: [...D.markers]
          },
          ...A.clips.slice(1)
        ]
      };
    }), z = e.creativeBrief.trim() || o.name;
    let B = {
      ...o,
      luts: _,
      nodeGraphs: T,
      tracks: u,
      assetReferences: d,
      consistencyLocks: g,
      voiceProfiles: v,
      audioMixSpec: {
        ...I,
        ducking: {
          ...I.ducking,
          dialogueTrackIds: [...I.ducking.dialogueTrackIds],
          bgmTrackIds: [...I.ducking.bgmTrackIds]
        }
      }
    };
    const j = B.tracks.find((A) => A.kind === "video");
    let L = 0;
    j && !j.locked && j.clips.length > 0 && (L = an(B, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(N))
    }).cuts.length, B = rn(B, {
      trackId: j.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(N)),
      tier: m.tier
    }));
    const se = B.tracks.find((A) => A.kind === "subtitle"), ne = B.tracks.find((A) => A.kind === "audio");
    if (se && !se.locked && se.clips[0] && ne?.clips[0]) {
      const A = z.split(/[.!?。\n]+/).map((w) => w.trim()).filter((w) => w.length > 0), p = Mr({
        scriptLines: A.length > 0 ? A : [z],
        audioDurationSec: O,
        fps: N,
        videoTrackId: j?.id ?? "trk_v1",
        videoClipId: j?.clips[0]?.id ?? "clip_hook",
        audioTrackId: ne.id,
        audioClipId: ne.clips[0].id
      });
      p.ok && (B = _r(B, {
        trackId: se.id,
        clipId: se.clips[0].id,
        alignment: p
      }));
    }
    const ce = this.allocateNextRevision(), J = {
      ...B,
      revision: ce
    };
    this.history.execute({
      label: `One-Click rough-cut (${m.tier}, ${i} LUFS)`,
      apply: () => J
    }), this.publishedRevision = ce, this.lastCompiledReferencePack = m.pack;
    const he = {
      detectedBeats: D.markers.length,
      estimatedBpm: Math.round(D.estimatedBpm || a),
      snappedCuts: L,
      elapsedMs: Number(D.elapsedMs.toFixed(2)),
      tier: m.tier
    };
    this.lastBeatSnapReport = he, this.activeStage = "rough_cut", this.lastTimelineError = null, this.emit();
    const ye = Ve(J);
    return {
      ok: !0,
      tier: m.tier,
      referencePack: m.pack,
      beatReport: he,
      targetLufs: i,
      voiceProfileId: b.id,
      invariantsValid: ye.valid,
      message: `Rough-cut ready via ${m.tier} (${D.markers.length} beats, ${L} snapped cuts, ${i} LUFS).`
    };
  }
  /**
   * Stage 2 quick action: snaps V1 cut boundaries to audio beats using
   * `@ovs/timeline-engine` `detectBeatsFromPcm` + `snapTrackCutsToBeats` inside
   * a single Undo/Redo transaction.
   */
  snapCutsToBeats(e = {}) {
    const o = this.getAuthoritativeProject(), t = o.settings.fps, i = e.bpm ?? o.referenceBreakdown?.estimatedBpm ?? 120, n = o.tracks.find((O) => O.kind === "video"), a = o.tracks.filter((O) => O.kind === "audio"), c = a[0], l = a.find((O) => O.locked), d = a.reduce(
      (O, K) => O + K.clips.reduce((D, u) => D + u.beatMarkers.length, 0),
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
    const g = !!c?.clips.some((O) => O.beatMarkers.length > 0);
    let m = o, b = d, v = i, I = 0;
    if (!g || e.redetect) {
      const O = Math.max(4, o.referenceBreakdown?.durationSec ?? 15), K = en(O, i, 48e3), D = nn({
        samples: K,
        sampleRateHz: 48e3,
        fps: t
      });
      b = D.markers.length, v = Math.round(D.estimatedBpm || i), I = Number(D.elapsedMs.toFixed(2)), m = {
        ...m,
        tracks: m.tracks.map((u) => {
          if (u.kind !== "audio" || u.locked || u.clips.length === 0)
            return u;
          const z = u.clips[0];
          return {
            ...u,
            clips: [
              { ...z, beatMarkers: [...D.markers] },
              ...u.clips.slice(1)
            ]
          };
        })
      };
    }
    const f = m.tracks.find((O) => O.kind === "video");
    let x = 0;
    f && !f.locked && f.clips.length > 0 && (x = an(m, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t))
    }).cuts.length, m = rn(m, {
      trackId: f.id,
      maxSnapDistanceFrames: Math.max(6, Math.round(t)),
      tier: "builtin_baseline"
    }));
    const _ = this.allocateNextRevision(), T = {
      ...m,
      revision: _
    };
    this.history.execute({
      label: `Snap ${x} cuts to ${v} BPM beats`,
      apply: () => T
    }), this.publishedRevision = _;
    const N = {
      detectedBeats: b,
      estimatedBpm: v,
      snappedCuts: x,
      elapsedMs: I,
      tier: "builtin_baseline"
    };
    return this.lastBeatSnapReport = N, this.lastTimelineError = null, this.emit(), N;
  }
  /**
   * Stage 2 quick action: regenerates the selected shot while preserving active
   * `ConsistencyLock`s via `ConsistencyEngine`, attaching the result strictly as
   * an unadopted `"candidate"` take until human promotion.
   */
  async regenerateSelectedShotWithLocks(e) {
    const o = this.getAuthoritativeProject(), t = Nt(o);
    if (!t)
      return {
        ok: !1,
        clipId: "",
        tier: "builtin_baseline",
        referencePack: null,
        promptInjected: "",
        error: "No clip selected for locked regeneration."
      };
    const i = Jt[0], n = o.assetReferences && o.assetReferences.length > 0 ? o.assetReferences : [...i.assets], a = o.consistencyLocks && o.consistencyLocks.length > 0 ? o.consistencyLocks : [...i.locks], c = await this.consistencyEngine.compile({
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
${c.pack.promptConstraintBlock}` : l, g = `take_locked_${t.id}_${this.publishedRevision + 1}`, m = {
      id: g,
      clipId: t.id,
      batchId: o.generationBatches[0]?.id ?? "batch_promo_01",
      variantId: `var_locked_${this.publishedRevision + 1}`,
      providerId: "veo",
      label: `Locked Regen (${c.tier}) — ${t.name}`,
      status: "candidate",
      mediaRef: {
        uri: `ovs://media/locked-regen/${g}.mov`,
        kind: "generated",
        mimeType: "video/quicktime"
      },
      prompt: d,
      seed: c.pack.seedAnchor ?? 4201,
      score: 0.95,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }, b = this.allocateNextRevision();
    return this.history.execute({
      label: `Regenerate locked candidate on ${t.id}`,
      apply: (v) => ({
        ...v,
        revision: b,
        assetReferences: n,
        consistencyLocks: a,
        tracks: v.tracks.map((I) => ({
          ...I,
          clips: I.clips.map(
            (f) => f.id !== t.id ? f : {
              ...f,
              takes: [...f.takes, m]
            }
          )
        }))
      })
    }), this.publishedRevision = b, this.lastCompiledReferencePack = c.pack, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      clipId: t.id,
      takeId: g,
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
    const o = ic(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  registerDccBridgeConnector(e) {
    const o = ac(
      this.connectorRegistry,
      e
    );
    return this.emit(), o;
  }
  async checkConnectorHealth(e) {
    const o = await this.connectorRegistry.healthCheckAll(e), t = o.reports[dn];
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
    const i = this.getAuthoritativeProject(), n = t.targetClipId !== void 0 ? t.targetClipId : i.selectedClipId ?? null, a = t.targetTrackId ?? i.tracks.find((b) => b.clips.some((v) => v.id === n))?.id ?? i.tracks.find((b) => b.kind === "video")?.id, l = await new Br({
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
    }), d = [], g = {
      ...this.aiVariantTelemetry
    };
    for (const b of l.results) {
      const v = `take_${b.variant.id}`;
      if (g[b.variant.id] = {
        isMock: b.isMock,
        takeId: v,
        ...b.resolution ? {
          resolution: `${b.resolution.width}x${b.resolution.height}`
        } : {},
        durationSeconds: l.batch.durationSeconds,
        fallbackUsed: b.fallbackUsed
      }, b.variant.status === "succeeded" && n) {
        const I = Ar(b, l.batch, {
          takeId: v
        });
        d.push(
          Er({
            take: I,
            targetClipId: n,
            status: "candidate"
          })
        );
      }
    }
    const m = this.allocateNextRevision();
    return this.history.execute({
      label: `Generate AI batch ${l.batch.id} (${o.join(", ")})`,
      apply: (b) => ({
        ...b,
        revision: m,
        generationBatches: [l.batch, ...b.generationBatches],
        tracks: n && d.length > 0 ? b.tracks.map((v) => ({
          ...v,
          clips: v.clips.map(
            (I) => I.id !== n ? I : {
              ...I,
              takes: [...I.takes, ...d]
            }
          )
        })) : b.tracks
      })
    }), this.publishedRevision = m, this.aiVariantTelemetry = g, this.lastTimelineError = null, this.emit(), l;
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
    return wr({
      template: e,
      hostDiscovery: bc(this.aeHostDiagnostics),
      preferredMode: o.preferredMode,
      allowAiVfxFallback: o.allowAiVfxFallback,
      hasNativeFallbackMapping: o.hasNativeFallbackMapping
    });
  }
  async renderAeMotionLayer(e, o, t = {}) {
    const i = this.getAuthoritativeProject(), n = typeof o == "string" ? yc(o, i) : o;
    if (!n)
      return {
        ok: !1,
        error: `Unknown AE/Motion template "${String(o)}"`
      };
    this.aeIsRendering = !0, this.aeRenderProgress = 0.25, this.emit();
    try {
      const c = (await this.connectorRegistry.invokeWithPolicy(
        dn,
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
          onProgress: (g) => {
            this.aeRenderProgress = g.progress;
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
        const g = c.route.diagnosticCode === "AE_PROPRIETARY_PLUGIN_REQUIRED" || c.route.diagnosticCode === "AEP_BINARY_REQUIRES_AE_HOST" ? c.route.diagnosticCode : null;
        return this.aePluginGuard = {
          blocked: !0,
          diagnosticCode: g,
          message: c.route.reason,
          missingPlugins: [...c.route.missingPlugins],
          remediationOptions: c.route.remediationOptions.map((m) => ({
            tier: m.tier,
            action: m.action,
            label: m.label,
            description: m.description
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
    const o = this.getAuthoritativeProject(), t = Nr({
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
                aeBridgeSchemaVersion: vc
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
      if (c instanceof vt)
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
    const o = X(Math.max(0, e.value), e.rate);
    if (this.playhead.value === o.value && this.playhead.rate === o.rate)
      return;
    const t = this.allocateNextRevision();
    this.playhead = o, this.publishedRevision = t, this.lastTimelineError = null, this.emit();
  }
  toggleTrackMute(e) {
    return this.runTimelineMutation(
      `Toggle mute on ${e}`,
      (o) => jo(o, e, "muted")
    );
  }
  toggleTrackSolo(e) {
    return this.runTimelineMutation(
      `Toggle solo on ${e}`,
      (o) => jo(o, e, "solo")
    );
  }
  toggleTrackLock(e) {
    return this.runTimelineMutation(
      `Toggle lock on ${e}`,
      (o) => jo(o, e, "locked")
    );
  }
  promoteTake(e, o) {
    return this.runTimelineMutation(
      `Promote take ${o} on ${e}`,
      (t) => An(t, e, o)
    );
  }
  importMediaFiles(e) {
    return this.runTimelineMutation("导入素材", (o) => mc(o, e));
  }
  addFalTakeCandidates(e, o) {
    return this.runTimelineMutation("添加生成候选", (t) => gc(t, e, o));
  }
  adoptFalTake(e) {
    const o = this.runTimelineMutation("采用到主轨 V1", (t) => fc(t, e));
    if (o) {
      const t = Nt(this.getAuthoritativeProject());
      t && this.scrubPlayhead(t.timelineStart);
    }
    return o;
  }
  splitClipAtPlayhead(e) {
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${this.playhead.value}`,
      (o) => Wo(o, e, o.playhead)
    );
  }
  splitClipAtFrame(e, o) {
    const t = this.history.current.settings.fps, i = Math.max(0, Math.round(o));
    return this.runTimelineMutation(
      `Split clip ${e} at frame ${i}`,
      (n) => Wo(n, e, X(i, t))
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
        const g = [...d.tracks];
        return g.splice(c, 0, a), {
          ...d,
          revision: l,
          tracks: g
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
        const g = [...d.tracks];
        return g.splice(c, 0, a), {
          ...d,
          revision: l,
          tracks: g
        };
      }
    }), this.publishedRevision = l, this.lastTimelineError = null, this.emit(), a;
  }
  insertMediaClip(e, o) {
    return this.runTimelineMutation(
      `Insert media ${o.label} onto ${e}`,
      (t) => {
        const i = t.settings.fps, n = t.tracks.find((I) => I.id === e);
        if (!n)
          throw new vt(
            "TRACK_NOT_FOUND",
            `Track "${e}" not found`
          );
        if (n.locked)
          throw new vt(
            "TRACK_LOCKED",
            `Track "${n.name}" is locked`
          );
        if (n.kind === "audio" && o.kind !== "audio")
          throw new vt(
            "INVALID_ARGUMENT",
            "音频轨仅支持插入音频素材"
          );
        if (n.kind === "video" && o.kind === "audio")
          throw new vt(
            "INVALID_ARGUMENT",
            "视频轨仅支持插入视频或图片素材"
          );
        const a = Math.max(
          Math.max(1, Math.round(0.25 * i)),
          Math.round(o.durationFrames)
        );
        let c = Math.max(0, Math.round(o.atFrame)), l = t;
        if (o.mode === "append") {
          let I = 0;
          for (const f of n.clips)
            I = Math.max(
              I,
              f.timelineStart.value + f.sourceRange.duration.value
            );
          c = I;
        } else (n.kind === "video" || n.kind === "subtitle") && n.clips.some((f) => {
          const x = f.timelineStart.value, _ = x + f.sourceRange.duration.value;
          return x < c + a && _ > c;
        }) && (l = {
          ...t,
          tracks: t.tracks.map(
            (f) => f.id !== e ? f : {
              ...f,
              clips: f.clips.map((x) => x.timelineStart.value + x.sourceRange.duration.value > c ? {
                ...x,
                timelineStart: X(
                  x.timelineStart.value + a,
                  i
                )
              } : x)
            }
          )
        });
        const d = /* @__PURE__ */ new Set();
        for (const I of l.tracks)
          for (const f of I.clips) d.add(f.id);
        const g = `clip_bin_${o.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 16)}`;
        let m = g, b = 2;
        for (; d.has(m); )
          m = `${g}_${b}`, b += 1;
        const v = {
          id: m,
          name: o.label,
          sourceRange: Ie(
            X(0, i),
            X(a, i)
          ),
          timelineStart: X(c, i),
          mediaRef: {
            uri: `ovs://media/${o.mediaAssetId}`,
            kind: o.kind,
            availableRange: Ie(
              X(0, i),
              X(a, i)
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
        return $t(l, e, v);
      }
    );
  }
  moveClip(e, o, t, i) {
    return this.runTimelineMutation(
      `Move clip ${e} to ${o}@${t.value}`,
      (n) => Tn(n, e, o, t, i)
    );
  }
  trimClip(e, o, t) {
    return this.runTimelineMutation(
      `Trim ${o} of ${e} by ${t.value}`,
      (i) => so(i, e, o, t)
    );
  }
  rippleDeleteClip(e) {
    return this.runTimelineMutation(
      `Ripple delete clip ${e}`,
      (o) => Or(o, e)
    );
  }
  closeTrackGaps(e) {
    return this.runTimelineMutation(
      `Close gaps on track ${e}`,
      (o) => $r(o, e)
    );
  }
  upsertSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Upsert subtitle cue ${t.id} on ${o}`,
      (i) => Dr(i, e, o, t)
    );
  }
  deleteSubtitleCue(e, o, t) {
    return this.runTimelineMutation(
      `Delete subtitle cue ${t} on ${o}`,
      (i) => jr(i, e, o, t)
    );
  }
  // ---------------------------------------------------------------------------
  // Compositor & Color Grade Mutations (OVS-5)
  // ---------------------------------------------------------------------------
  updateColorGrade(e, o, t) {
    const i = ca.parse(t), a = this.history.current.nodeGraphs.find((d) => d.id === e), c = a?.nodes.find(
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
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (m) => m.id === o && m.kind === "color_grade" ? { ...m, params: i } : m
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
    const a = t ? kn.parse(t) : void 0, c = this.allocateNextRevision();
    return this.history.execute({
      label: a ? `Set ${o} transition (${a.presetId}) on ${e}` : `Clear ${o} transition on ${e}`,
      apply: (l) => ({
        ...l,
        revision: c,
        tracks: l.tracks.map((d) => ({
          ...d,
          clips: d.clips.map((g) => {
            if (g.id !== e) return g;
            const m = { ...g };
            return o === "in" ? a ? m.transitionIn = a : delete m.transitionIn : a ? m.transitionOut = a : delete m.transitionOut, m;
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
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const a = Mn.parse(o), c = Bn(a), l = _n.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply commercial motion template ${a} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((b) => b.id !== e ? b : {
            ...b,
            metadata: {
              ...b.metadata ?? {},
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
    const n = Sn.parse(o), a = this.allocateNextRevision();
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
    const n = la.parse(o), a = this.allocateNextRevision();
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
    if (!this.history.current.tracks.flatMap((g) => g.clips).find((g) => g.id === e)) return !1;
    const a = da.parse(o), c = Lr(a), l = ua.parse({
      ...c.defaultParams,
      ...t ?? {}
    }), d = this.allocateNextRevision();
    return this.history.execute({
      label: `Apply programmatic motion template ${a} on ${e}`,
      apply: (g) => ({
        ...g,
        revision: d,
        tracks: g.tracks.map((m) => ({
          ...m,
          clips: m.clips.map((b) => b.id !== e ? b : {
            ...b,
            metadata: {
              ...b.metadata ?? {},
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
    ), a = this.history.current, c = a.nodeGraphs.find((m) => m.id === e), l = c?.nodes.find((m) => m.id === o && m.kind === "lut_3d");
    if (!c || !l || l.kind !== "lut_3d")
      return !1;
    const d = t !== null && !a.luts.some((m) => m.id === t) ? Fo.find((m) => m.id === t) : void 0;
    if (t !== null && !a.luts.some((m) => m.id === t) && !d)
      return !1;
    const g = this.allocateNextRevision();
    return this.history.execute({
      label: `Update 3D LUT on ${o}`,
      apply: (m) => ({
        ...m,
        revision: g,
        luts: d && !m.luts.some((b) => b.id === d.id) ? [...m.luts, d] : m.luts,
        nodeGraphs: m.nodeGraphs.map(
          (b) => b.id !== e ? b : {
            ...b,
            nodes: b.nodes.map(
              (v) => v.id === o && v.kind === "lut_3d" ? {
                ...v,
                params: { lutId: t, intensity: n }
              } : v
            )
          }
        )
      })
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), !0;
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
          (g) => g.id !== e ? g : {
            ...g,
            nodes: g.nodes.map(
              (m) => m.id === o ? { ...m, enabled: c } : m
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
    return qo(this.getAuthoritativeProject(), e, {
      ...o,
      provider: this.exportProvider
    });
  }
  planExport(e, o = {}) {
    const t = this.getAuthoritativeProject(), i = this.allocateNextRevision(), n = `exp_${e}_${t.exportManifests.length + 1}`, a = Zr(
      { ...t, revision: i },
      e,
      {
        ...o,
        id: n,
        provider: this.exportProvider
      }
    ), c = qo(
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
    const o = this.getAuthoritativeProject(), t = pa(o, e);
    if (!t.ok)
      return this.lastTimelineError = t.message, this.emit(), t;
    const n = t.proposal.patch, a = (/* @__PURE__ */ new Date()).toISOString(), c = n.authorBotId === "director-bot" || n.authorBotId === "visual-grade-bot" || n.authorBotId === "audio-beat-bot" || n.authorBotId === "edit-export-bot" ? n.authorBotId : "director-bot", l = Be[c], d = {
      id: `act_${n.patchId}_${Date.now()}`,
      botId: n.authorBotId,
      role: c,
      targetAnchor: n.targetAnchor ?? l.defaultAnchor,
      summaryZh: n.summaryZh ?? `${l.displayNameZh} 提交了新调整提案`,
      timestampIso: a,
      proposalId: n.patchId
    }, g = {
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
    }, m = this.allocateNextRevision();
    return this.history.execute({
      label: `Bot 提案：${d.summaryZh}`,
      apply: (b) => {
        const v = (b.pendingBotPatches ?? []).filter(
          (x) => x.patchId !== n.patchId
        ), I = (b.botPresence ?? []).filter(
          (x) => x.botId !== g.botId
        ), f = (b.botActions ?? []).slice(-49);
        return {
          ...b,
          revision: m,
          updatedAt: a,
          pendingBotPatches: [...v, n],
          botPresence: [...I, g],
          botActions: [...f, d],
          ...b.orcaConnection ? {
            orcaConnection: {
              ...b.orcaConnection,
              liveSyncPhase: "proposals_pending",
              lastSyncAtIso: a
            }
          } : {}
        };
      }
    }), this.publishedRevision = m, this.lastTimelineError = null, this.emit(), t;
  }
  acceptBotPatch(e) {
    const o = this.getAuthoritativeProject(), t = (o.pendingBotPatches ?? []).find(
      (v) => v.patchId === e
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
      a = ha(o, n, {
        timestamp: i
      });
    } catch (v) {
      const I = v instanceof Error ? v.message : String(v);
      return this.lastTimelineError = I, this.emit(), { ok: !1, error: I };
    }
    const c = t.authorBotId === "director-bot" || t.authorBotId === "visual-grade-bot" || t.authorBotId === "audio-beat-bot" || t.authorBotId === "edit-export-bot" ? t.authorBotId : "director-bot", l = Be[c], d = {
      id: `act_accept_${e}_${Date.now()}`,
      botId: t.authorBotId,
      role: c,
      targetAnchor: t.targetAnchor ?? l.defaultAnchor,
      summaryZh: `已采纳：${t.summaryZh ?? l.displayNameZh}`,
      timestampIso: i,
      proposalId: e
    }, g = this.allocateNextRevision(), m = a.pendingBotPatches ?? [], b = {
      ...a,
      revision: g,
      updatedAt: i,
      botPresence: (a.botPresence ?? []).map(
        (v) => v.botId === t.authorBotId ? {
          ...v,
          status: "idle",
          actionBubbleZh: "已采纳并写入工程",
          updatedAtIso: i
        } : v
      ),
      botActions: [...(a.botActions ?? []).slice(-49), d],
      ...a.orcaConnection ? {
        orcaConnection: {
          ...a.orcaConnection,
          liveSyncPhase: m.length > 0 ? "proposals_pending" : "watching",
          lastSyncAtIso: i
        }
      } : {}
    };
    return this.history.execute({
      label: `采纳 Bot 提案：${t.summaryZh ?? e}`,
      apply: () => b
    }), this.publishedRevision = g, this.lastTimelineError = null, this.emit(), { ok: !0 };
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
      (c) => ma.parse(c)
    ), i = o ? ga.parse(o) : void 0, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString();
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
    }, n = fa.parse({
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
    const o = va.parse(e), t = this.allocateNextRevision();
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
    const n = this.getAuthoritativeProject(), a = (/* @__PURE__ */ new Date()).toISOString(), c = n.tracks.find((I) => I.kind === "video")?.clips ?? [], l = c[1]?.id ?? c[0]?.id ?? "clip_hero", d = c[0]?.id ?? "clip_hook", g = [
      {
        botId: "director-bot",
        role: "director-bot",
        displayNameZh: Be["director-bot"].displayNameZh,
        colorHex: Be["director-bot"].colorHex,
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
        displayNameZh: Be["visual-grade-bot"].displayNameZh,
        colorHex: Be["visual-grade-bot"].colorHex,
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
        displayNameZh: Be["audio-beat-bot"].displayNameZh,
        colorHex: Be["audio-beat-bot"].colorHex,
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
        displayNameZh: Be["edit-export-bot"].displayNameZh,
        colorHex: Be["edit-export-bot"].colorHex,
        status: "waiting_approval",
        targetAnchor: "track:S1",
        relativeOffset: { x: 0.68, y: 0.35 },
        actionBubbleZh: "已生成中文双行品牌字幕与片尾动态标题提案",
        progressPct: 100,
        updatedAtIso: a,
        ttlMs: 8e3
      }
    ], m = [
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
    ], b = this.allocateNextRevision(), v = [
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
      apply: (I) => ({
        ...I,
        name: t === "tech-unboxing-15s" ? "科技新品开箱快剪 — 15s" : t === "mood-color-demo" ? "情绪氛围短片调色 — 15s" : "极光品牌旗舰大片 — 15s",
        revision: b,
        updatedAt: a,
        botPresence: g,
        botActions: [...(I.botActions ?? []).slice(-46), ...m],
        pendingBotPatches: v
      })
    }), this.publishedRevision = b, this.lastTimelineError = null, this.emit(), {
      ok: !0,
      elapsedMs: Date.now() - o,
      patchIds: v.map((I) => I.patchId),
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
      schemaVersion: ba,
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
    const o = ft.parse(e);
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
    for (const v of t.pendingBotPatches ?? [])
      i.set(v.patchId, v);
    for (const v of e.pendingBotPatches ?? [])
      i.set(v.patchId, v);
    const n = /* @__PURE__ */ new Map();
    for (const v of t.botPresence ?? [])
      n.set(v.botId, v);
    for (const v of e.botPresence ?? [])
      n.set(v.botId, v);
    const a = /* @__PURE__ */ new Map();
    for (const v of t.botActions ?? [])
      a.set(v.id, v);
    for (const v of e.botActions ?? [])
      a.set(v.id, v);
    const c = new Map(
      (t.pendingTimelineProposals ?? []).map((v) => [v.proposalId, v])
    );
    for (const v of e.pendingTimelineProposals ?? [])
      c.set(v.proposalId, v);
    const l = new Map(
      (t.pendingNeedsMeCards ?? []).map((v) => [v.decisionId, v])
    );
    for (const v of e.pendingNeedsMeCards ?? [])
      l.set(v.decisionId, v);
    const d = o.preserveLocalTracks ? t.tracks : e.tracks.map((v) => {
      const I = t.tracks.find((_) => _.id === v.id);
      if (!I) return v;
      const f = new Set(v.clips.map((_) => _.id)), x = I.clips.filter(
        (_) => !f.has(_.id)
      );
      return x.length === 0 ? v : {
        ...v,
        clips: [...v.clips, ...x]
      };
    }), g = Math.max(e.revision, this.publishedRevision) + 1, m = ft.parse({
      ...o.preserveLocalTracks ? t : e,
      revision: g,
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
      label: `Live Sync 合并外部修订 #${g}`,
      apply: () => m
    }), this.publishedRevision = g, this.lastTimelineError = null, o.preserveLocalTracks || (this.liveProjectBaseline = m, this.projectLoadEpoch++, this.projectChatEpoch++);
    const b = Lo(t, m);
    b && this.choreographer.startChoreography(b, void 0, !1), this.syncChoreographerLiveState(m), this.emit();
  }
  // ---------------------------------------------------------------------------
  // Phase 2.3 Timeline Bridge Tools (`ovs_timeline_inspect` / `ovs_propose_timeline_edit`)
  // ---------------------------------------------------------------------------
  inspectTimeline(e) {
    return ya(this.getAuthoritativeProject(), e);
  }
  proposeTimelineEdit(e) {
    const o = this.getAuthoritativeProject(), t = Ia(o, e);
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
    }, n = Sa(t, {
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
    const o = Ca.parse(e), t = this.allocateNextRevision(), i = (/* @__PURE__ */ new Date()).toISOString();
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
        cycleSpentUsd: Number((Math.max(t.cycleSpentUsd ?? 0, Ws(t.costLedger)) + (e.actualCostUsd ?? e.estimatedCostUsd)).toFixed(6))
      })
    }), this.publishedRevision = o, this.emit();
  }
  updateBudgetGuard(e) {
    const o = this.getAuthoritativeProject(), t = ka.parse({
      ...o.budgetGuard ?? Pa,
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
    const o = this.getAuthoritativeProject(), t = Ra.parse({
      ...o.modelPoolConfig ?? Ko,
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
      (n) => xa({
        ...n,
        modelPool: t,
        hasConfiguredFalKey: e
      })
    );
  }
  updateAutoApprovePolicy(e) {
    const o = this.getAuthoritativeProject(), t = Ta.parse({
      ...o.autoApprovePolicy ?? Ma,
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
    const o = this.getAuthoritativeProject(), t = _a(o, e);
    if (this.activeExecutionPlan = t.proposal, this.executionRequests = e.steps, t.needsMeCard) {
      const i = t.needsMeCard, n = this.allocateNextRevision(), a = (/* @__PURE__ */ new Date()).toISOString(), c = ft.parse({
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
    const o = this.getAuthoritativeProject(), t = qs(o, e), i = (/* @__PURE__ */ new Date()).toISOString();
    if (!t.ok) {
      if (t.replannedProposal && (this.activeExecutionPlan = t.replannedProposal), t.needsMeCard) {
        const m = this.allocateNextRevision();
        this.history.execute({
          label: `刷新执行计划确认 (${t.code})`,
          apply: (b) => ({
            ...b,
            revision: m,
            updatedAt: i,
            pendingNeedsMeCards: [
              ...(b.pendingNeedsMeCards ?? []).filter(
                (v) => v.planId !== e.plan.planId
              ),
              t.needsMeCard
            ]
          })
        }), this.publishedRevision = m;
      }
      return this.emit(), t;
    }
    if (t.cancelled) {
      this.activeExecutionPlan = null;
      const m = this.allocateNextRevision();
      return this.history.execute({
        label: "取消付费生成计划",
        apply: (b) => ({
          ...b,
          revision: m,
          updatedAt: i,
          pendingNeedsMeCards: (b.pendingNeedsMeCards ?? []).filter(
            (v) => v.planId !== e.plan.planId
          )
        })
      }), this.publishedRevision = m, this.emit(), t;
    }
    const n = this.allocateNextRevision(), a = {
      ...o,
      revision: n,
      updatedAt: i,
      ...t.updatedBudgetGuard ? { budgetGuard: t.updatedBudgetGuard } : {},
      pendingNeedsMeCards: (o.pendingNeedsMeCards ?? []).filter(
        (m) => m.planId !== e.plan.planId
      )
    }, c = {
      ...t.approvedPlan,
      baseRevision: n
    }, l = qs(a, {
      plan: c,
      action: "approve_plan",
      timestampIso: i
    }), d = l.ok && !l.cancelled ? l.approvedPlan : c, g = l.ok && !l.cancelled ? l.approvalToken : t.approvalToken;
    return this.activeExecutionPlan = d, this.lastApprovalToken = g, this.history.execute({
      label: `确认执行计划 ($${d.totalEstimatedCostUsd.toFixed(2)})`,
      apply: () => a
    }), this.publishedRevision = n, this.emit(), {
      ...t,
      approvedPlan: d,
      approvalToken: g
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
    const t = this.activeExecutionPlan, i = this.getAuthoritativeProject(), n = await Ba(i, t, {
      approvalToken: this.lastApprovalToken,
      executeStep: e
    });
    if (this.getAuthoritativeProject().id !== i.id) return n;
    const a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = /* @__PURE__ */ new Map();
    for (const m of i.stepFingerprintCache ?? [])
      l.set(m.fingerprintSha256, m);
    for (const m of n.newCacheEntries)
      l.set(m.fingerprintSha256, m);
    const d = (i.pendingNeedsMeCards ?? []).filter(
      (m) => m.planId !== t.planId
    ), g = n.needsMeCard ? [...d, n.needsMeCard] : d;
    return this.history.execute({
      label: n.ok ? `完成生成执行（花费 $${n.totalRunSpentUsd.toFixed(2)}）` : `执行已熔断暂停 (${n.haltedReasonCode ?? "PAUSED"})`,
      apply: (m) => ({
        ...m,
        revision: a,
        updatedAt: c,
        permissionMode: n.nextPermissionMode,
        costLedger: [...m.costLedger ?? [], ...n.newLedgerEntries.map((b) => o?.get(b.stepId) ?? b)],
        cycleSpentUsd: Number(
          (Math.max(
            m.cycleSpentUsd ?? 0,
            Ws(m.costLedger)
          ) + n.totalRunSpentUsd).toFixed(6)
        ),
        stepFingerprintCache: Array.from(l.values()),
        pendingNeedsMeCards: g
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
        fingerprintSha256: Do({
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
        fingerprintSha256: Do({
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
        fingerprintSha256: Do({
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
      (m) => m.status === "open" || m.status === "escalated_manual"
    ), n = i && e.length === 1 ? Aa(t, i, e[0], o) : Ea(t, e, o), a = this.allocateNextRevision(), c = (/* @__PURE__ */ new Date()).toISOString(), l = {
      ...n.session,
      baseRevision: a,
      sourcePatches: n.session.sourcePatches.map((m) => ({
        ...m,
        expectedRevision: a
      })),
      candidates: n.session.candidates.map((m) => ({
        ...m,
        patchPayload: {
          ...m.patchPayload,
          expectedRevision: a
        }
      }))
    }, d = [
      ...(t.conflictSessions ?? []).filter(
        (m) => m.conflictId !== l.conflictId
      ),
      l
    ], g = [
      ...(t.pendingNeedsMeCards ?? []).filter(
        (m) => m.conflictId !== l.conflictId
      ),
      n.needsMeCard
    ];
    return this.history.execute({
      label: `多 Bot 冲突评估 (${l.conflictId})`,
      apply: (m) => ({
        ...m,
        revision: a,
        updatedAt: c,
        conflictSessions: d,
        pendingNeedsMeCards: g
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
    const o = this.getAuthoritativeProject(), t = wa(o, e);
    if (!t.ok) {
      if (t.needsMeCard) {
        const l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
        this.history.execute({
          label: `冲突升级人工确认 (${t.code})`,
          apply: (g) => ({
            ...g,
            revision: l,
            updatedAt: d,
            conflictSessions: (g.conflictSessions ?? []).map(
              (m) => m.conflictId === e.conflictId && m.status !== "resolved" ? {
                ...m,
                baseRevision: l,
                sourcePatches: m.sourcePatches.map((b) => ({
                  ...b,
                  expectedRevision: l
                })),
                candidates: m.candidates.map((b) => ({
                  ...b,
                  patchPayload: {
                    ...b.patchPayload,
                    expectedRevision: l
                  }
                }))
              } : m
            ),
            pendingNeedsMeCards: [
              ...(g.pendingNeedsMeCards ?? []).filter(
                (m) => m.conflictId !== e.conflictId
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
    const o = this.getAuthoritativeProject(), t = Na(o, e);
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
    const o = Oa.parse(e), t = this.getAuthoritativeProject(), i = t.pendingNeedsMeCards ?? [], n = i.findIndex((g) => g.decisionId === o.decisionId), a = n >= 0 ? i.map((g, m) => m === n ? o : g) : [...i, o], c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = t.id;
    this.history.patchSnapshots((g) => g.id !== d ? g : {
      ...g,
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
    return o.collaborationRoom ? o.collaborationRoom : Ke(
      e.length > 0 ? e : nt(o.defaultResponderBotId),
      [],
      o.defaultResponderBotId
    );
  }
  setDefaultResponderBotId(e, o) {
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom ?? Ke(
      nt(t.defaultResponderBotId),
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
    const t = this.getAuthoritativeProject(), i = t.collaborationRoom, n = { ...Ke(
      o,
      i?.messages,
      i?.defaultResponderBotId ?? t.defaultResponderBotId
    ), executedActionBatchKeys: i?.executedActionBatchKeys }, { linkedBotIds: a, defaultResponderBotId: c } = n, l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString();
    return this.history.patchSnapshots((g) => g.id === t.id ? {
      ...g,
      revision: l,
      updatedAt: d,
      linkedBotIds: a,
      defaultResponderBotId: c,
      collaborationRoom: {
        ...n,
        messages: g.collaborationRoom?.messages ?? [],
        executedActionBatchKeys: g.collaborationRoom?.executedActionBatchKeys
      }
    } : g), this.publishedRevision = l, this.emit(), n;
  }
  appendCollaborationMessages(e, o = [], t = !0) {
    if (e.length === 0)
      return this.getCollaborationRoom(o);
    const i = e.map((d) => st.parse(d)), n = this.getCollaborationRoom(o), a = {
      ...n,
      messages: [...n.messages, ...i]
    }, c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString();
    if (t)
      this.history.execute({
        label: "追加协作消息",
        apply: (d) => ({
          ...d,
          revision: c,
          updatedAt: l,
          collaborationRoom: a
        })
      });
    else {
      const d = this.getAuthoritativeProject().id;
      this.history.patchSnapshots((g) => {
        if (g.id !== d) return g;
        const m = g.collaborationRoom ?? Ke(o, [], g.defaultResponderBotId);
        return {
          ...g,
          updatedAt: l,
          revision: c,
          collaborationRoom: { ...m, messages: [...m.messages, ...i] }
        };
      });
    }
    return this.publishedRevision = c, this.syncChoreographerLiveState(this.getAuthoritativeProject(), o), this.emit(), a;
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
      const d = t.messages.find((g) => g.messageId === c);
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
    if (o.some((a) => this.chatBatchReceipts.get(e.id, a) === "settled"))
      return !0;
    const i = t?.turnTrace?.actionExecution?.status;
    if (i === "applied" || i === "skipped" || i === "undone")
      return !0;
    const n = e.collaborationRoom?.executedActionBatchKeys;
    return !!(n?.length && i !== "proposed" && o.some((a) => n.includes(a)));
  }
  async mergeOrcaGroupHistory(e, o) {
    const t = /* @__PURE__ */ new Map();
    for (const p of e)
      p.turnTrace?.turnId && t.set(p.messageId, p.turnTrace.turnId);
    const i = e.flatMap(({ turnTrace: p, ...w }) => {
      const H = w.senderType === "bot" ? "assistant" : w.senderType, Z = w.orcaChatId ?? p?.orcaChatId, W = Z ? { orcaChatId: Z } : {}, ie = {
        ...Z ? { orcaChatId: Z } : {},
        ...p?.orcaChatEnvironment ? { orcaChatEnvironment: p.orcaChatEnvironment } : {}
      };
      if (!!(w.readOnlySideChat || p?.turnId?.startsWith("side_"))) {
        const ue = Qs(H, w.content)?.content?.trim();
        if (!ue) return [];
        const Se = p ? {
          turnId: p.turnId,
          state: p.state,
          toolCalls: p.toolCalls,
          ...ie
        } : void 0;
        return [st.parse({
          ...w,
          ...W,
          readOnlySideChat: !0,
          content: ue,
          ...Se ? { turnTrace: Se } : {}
        })];
      }
      if (H === "assistant" && o?.proposeActions) {
        const le = Qs(H, w.content), ue = p?.actionExecution?.pendingActions ?? le?.actions ?? [], Se = p?.actionExecution?.warnings ?? le?.warnings ?? [];
        if (le && (ue.length || Se.length)) {
          const Ae = {
            batchKey: io(w.messageId, w.messageId),
            appliedCount: 0,
            skippedCount: Se.length,
            proposalCount: ue.length,
            summaryZh: ue.length ? "待确认提案" : "未应用时间轴动作",
            status: ue.length ? "proposed" : "skipped",
            warnings: Se,
            pendingActions: ue
          };
          return [st.parse({
            ...w,
            ...W,
            roomMessageId: le.roomMessageId ?? w.roomMessageId,
            content: le.content || "已收到时间轴动作。",
            turnTrace: {
              turnId: p?.turnId ?? w.messageId,
              state: p?.state ?? "done",
              toolCalls: p?.toolCalls ?? [],
              ...ie,
              actionExecution: Ae
            }
          })];
        }
      }
      const V = $a(H, w.content);
      if (!V) return [];
      const G = !!(p && (Z || p.state === "working"));
      return [st.parse({
        ...w,
        ...W,
        ...V,
        ...G ? { turnTrace: { ...p, ...ie } } : {}
      })];
    });
    if (i.length === 0) return;
    const n = ({ senderType: p, senderId: w, content: H, turnTrace: Z }) => Js(p, w, Z?.actionExecution?.pendingActions?.length ? JSON.stringify([H, Z.actionExecution.pendingActions]) : H), a = ({ senderType: p, senderId: w, content: H }) => Js(p, w, H), c = ({ senderType: p, senderId: w, roomMessageId: H }) => H && `${p}:${w}:${H.toLowerCase()}`, l = this.getAuthoritativeProject(), d = l.id, g = this.projectLoadEpoch, m = this.getCollaborationRoom(), b = new Map(i.map((p) => [p.messageId, p])), v = new Map(m.messages.map((p) => [p.messageId, p])), I = m.messages.filter((p) => p.turnTrace?.state !== "working"), f = new Set(I.map(c)), x = new Set(I.map(n)), _ = new Set(I.map(a)), T = new Set(
      I.flatMap((p) => {
        if (p.roomMessageId && !p.readOnlySideChat) return [];
        const w = [n(p)];
        return p.readOnlySideChat && w.push(a(p)), w;
      })
    ), N = /* @__PURE__ */ new Set(), O = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Set(), D = [], u = [];
    for (const p of i) {
      const w = v.get(p.messageId);
      if (w && w.turnTrace?.state !== "working") {
        K.add(p.messageId);
        continue;
      }
      const H = c(p), Z = n(p), W = a(p);
      if (H ? f.has(H) || T.has(Z) || T.has(W) : x.has(Z) || p.readOnlySideChat && _.has(W)) {
        K.add(p.messageId);
        continue;
      }
      if (!vn(p) || wt(p)) continue;
      const ie = eo(p), oe = Date.parse(p.createdAtIso) || 0, V = I.find((G) => {
        if (G.senderType !== "bot" || G.senderId !== p.senderId || wt(G) || G.turnTrace?.state !== "done" || !fn(G) && !G.turnTrace.actionExecution) return !1;
        const le = eo(G), ue = G.turnTrace.startedAtMs ?? (Date.parse(G.createdAtIso) || 0);
        return a(G) === W && bn(le, ie, !0) && ue <= oe + Yt;
      });
      if (V) {
        O.add(p.messageId), K.add(p.messageId);
        const G = At(V), le = At(p);
        u.push({
          fromId: p.messageId,
          fromTurnId: p.turnTrace?.turnId,
          toId: V.messageId,
          toTurnId: V.turnTrace?.turnId,
          fromBatchKey: le,
          toBatchKey: G
        }), this.isConvergedBatchSettled(l, [G], V) && D.push(le);
      }
    }
    const z = /* @__PURE__ */ new Set();
    for (const p of m.messages) {
      if (p.senderType !== "bot" || p.turnTrace?.state !== "working" || b.has(p.messageId)) continue;
      const w = wt(p), H = fn(p);
      if (!w && !H) continue;
      const Z = eo(p), W = p.turnTrace.startedAtMs ?? (Date.parse(p.createdAtIso) || 0), ie = a(p), oe = i.find((V) => {
        if (K.has(V.messageId) || V.senderType !== "bot" || !V.content.trim() || V.senderId !== p.senderId) return !1;
        const G = eo(V), le = wt(V), ue = Date.parse(V.createdAtIso) || 0, Se = vn(V);
        if (H) {
          if (!Se || le && (!Z || G !== Z)) return !1;
          const Ae = V.turnTrace?.turnId ?? t.get(V.messageId);
          return Ae && !Ae.startsWith("side_") && !Ae.startsWith("msg_orca_history_") ? Ae === p.turnTrace?.turnId : z.has(V.messageId) ? !1 : bn(Z, G, !0) && W <= ue + Yt;
        }
        if (le) {
          if (!Se && V.turnTrace?.state !== "working") return !1;
          const Ae = !!(V.turnTrace?.turnId && V.turnTrace.turnId === p.turnTrace?.turnId);
          return (Z && G ? Z === G : !Z && !G || Ae) && W <= ue + Yt;
        }
        return Se ? (!!(Z && G) && Z === G || a(V) === ie) && W <= ue + Yt : !1;
      });
      oe && (N.add(p.messageId), H && z.add(oe.messageId), u.push({
        fromId: p.messageId,
        fromTurnId: p.turnTrace?.turnId,
        toId: oe.messageId,
        toTurnId: oe.turnTrace?.turnId,
        fromBatchKey: At(p),
        toBatchKey: At(oe)
      }));
    }
    this.recordConvergedLinks(d, u);
    const B = N.size > 0 ? m.messages.filter((p) => !N.has(p.messageId)) : m.messages, j = new Map(B.map((p) => [p.messageId, p])), L = new Set(B.map(({ messageId: p }) => p)), se = new Set(B.map(c)), ne = new Set(B.map(n)), ce = new Set(B.map(a)), J = new Set(
      B.flatMap((p) => {
        if (p.roomMessageId && !p.readOnlySideChat) return [];
        const w = [n(p)];
        return p.readOnlySideChat && w.push(a(p)), w;
      })
    ), he = /* @__PURE__ */ new Map(), ye = i.filter((p) => {
      if (O.has(p.messageId)) return !1;
      const w = j.get(p.messageId);
      if (w)
        return (w.turnTrace?.state !== p.turnTrace?.state || w.content !== p.content || w.orcaChatId !== p.orcaChatId) && he.set(p.messageId, p), !1;
      const H = c(p), Z = n(p), W = a(p);
      return L.has(p.messageId) || (H ? se.has(H) || J.has(Z) || J.has(W) : ne.has(Z) || p.readOnlySideChat && ce.has(W)) ? !1 : (L.add(p.messageId), se.add(H), ne.add(Z), ce.add(W), (!H || p.readOnlySideChat) && (J.add(Z), p.readOnlySideChat && J.add(W)), !0);
    });
    if (ye.length || he.size > 0 || N.size > 0 || D.length > 0) {
      const p = this.allocateNextRevision(), w = (/* @__PURE__ */ new Date()).toISOString();
      this.history.patchSnapshots((H) => {
        if (H.id !== d) return H;
        const Z = H.collaborationRoom ?? Ke(
          nt(H.defaultResponderBotId),
          [],
          H.defaultResponderBotId
        ), W = N.size > 0 ? Z.messages.filter((G) => !N.has(G.messageId)) : Z.messages, oe = [...he.size > 0 ? W.map((G) => he.get(G.messageId) ?? G) : W, ...ye].map((G) => ({
          message: G,
          timestamp: Date.parse(G.createdAtIso) || 0
        }));
        oe.sort((G, le) => G.timestamp - le.timestamp);
        const V = D.length > 0 ? [.../* @__PURE__ */ new Set([...Z.executedActionBatchKeys ?? [], ...D])] : Z.executedActionBatchKeys;
        return {
          ...H,
          revision: p,
          updatedAt: w,
          collaborationRoom: {
            ...Z,
            ...V ? { executedActionBatchKeys: V } : {},
            messages: oe.map(({ message: G }) => G)
          }
        };
      }), D.length > 0 && this.chatBatchReceipts.remember(this.getAuthoritativeProject()), this.publishedRevision = p, this.syncChoreographerLiveState(), this.emit();
    }
    if (!o?.prepareMedia) return;
    const A = () => this.isCurrentProject(d, g) && (o.isCurrent?.() ?? !0);
    for (const { messageId: p, turnTrace: w, readOnlySideChat: H } of i) {
      if (!A()) break;
      if (H || w?.turnId?.startsWith("side_") || !w?.actionExecution?.pendingActions?.some(({ type: V }) => V === "import_local_media")) continue;
      const Z = this.getCollaborationRoom(), W = Z.messages.find((V) => V.messageId === p);
      if (!W) continue;
      const ie = W.turnTrace?.actionExecution;
      if (!ie?.pendingActions?.some(({ type: V }) => V === "import_local_media") || Z.executedActionBatchKeys?.includes(ie.batchKey)) continue;
      const oe = !!o.importMedia && (o.autoIngestReadyMedia ?? !0) && this.getAuthoritativeProject().permissionMode !== "plan_only";
      await this.applyChatActions(
        W,
        ie,
        ie.pendingActions,
        oe ? o.importMedia : void 0,
        o.prepareMedia,
        !oe,
        A
      );
    }
  }
  async receiveChatActionReply(e, o, t) {
    if (!e.turnTrace || e.senderType !== "bot") return !1;
    const i = this.getAuthoritativeProject(), n = this.findConvergedCollaborationMessage(e.messageId, e.turnTrace.turnId), a = !!(n && n.messageId !== e.messageId), c = io(e.turnTrace.turnId, e.messageId), l = n ? At(n) : void 0;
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
    const { displayText: g, actions: m, warnings: b } = Da(e.content);
    if (!m.length && !b.length)
      return a || this.updateCollaborationMessageTurnState(e.messageId, "done", {
        content: e.content,
        trace: e.turnTrace,
        toolCalls: e.turnTrace.toolCalls,
        recordHistory: !1
      }), !0;
    const v = a && l ? l : c, I = i.permissionMode === "plan_only", f = I ? m : m.filter((O) => O.type === "propose_ai_generation"), x = {
      batchKey: v,
      appliedCount: 0,
      skippedCount: b.length,
      proposalCount: f.length,
      summaryZh: f.length ? "待确认提案" : "未应用时间轴动作",
      status: f.length ? "proposed" : "skipped",
      warnings: b,
      pendingActions: f
    }, _ = a && n ? n : e, T = _.turnTrace ?? e.turnTrace, N = {
      ..._,
      content: g || (a ? _.content : "已收到时间轴动作。"),
      turnTrace: {
        ...T,
        state: "done",
        toolCalls: e.turnTrace.toolCalls.length ? e.turnTrace.toolCalls : T.toolCalls,
        ...e.turnTrace.activitySteps ? { activitySteps: e.turnTrace.activitySteps } : {},
        ...e.turnTrace.completedAtMs !== void 0 ? { completedAtMs: e.turnTrace.completedAtMs } : {},
        ...e.turnTrace.agentStatusDetail ? { agentStatusDetail: e.turnTrace.agentStatusDetail } : {},
        actionExecution: x
      }
    };
    return !I || t ? this.applyChatActions(N, x, m, o, t, I) : (this.commitChatActions(i, N, x), !0);
  }
  async adoptChatActions(e, o, t) {
    const i = this.history.current, n = i.collaborationRoom?.messages.find((c) => c.messageId === e), a = n?.turnTrace?.actionExecution;
    n && a?.pendingActions && ao(a) && !this.isConvergedBatchSettled(i, this.collectConvergedBatchKeys(i.id, a.batchKey), n) && await this.applyChatActions(n, a, a.pendingActions, o, t);
  }
  async applySinglePendingMedia(e, o, t, i, n, a, c) {
    const l = this.getAuthoritativeProject(), d = l.collaborationRoom?.messages.find((J) => J.messageId === e), g = d?.turnTrace?.actionExecution, m = g?.pendingMediaAuthorizations?.find((J) => J.requestId === o);
    if (!d || !g || !m) return { succeeded: !1 };
    const { filePath: b, targetTrack: v, startFrame: I, startSec: f, title: x, replaceTrack: _, parentDir: T } = m, N = {
      type: "import_local_media",
      filePath: b,
      targetTrack: v,
      startFrame: I,
      startSec: f,
      title: x,
      ..._ !== void 0 ? { replaceTrack: _ } : {}
    }, O = async (J, he) => {
      const A = this.getAuthoritativeProject().collaborationRoom?.messages.find((G) => G.messageId === e) ?? d, p = A.turnTrace?.actionExecution ?? g, w = he ? await pn([N], n, p.batchKey) : void 0;
      if (!c()) return { succeeded: !1 };
      const H = this.getAuthoritativeProject(), Z = H.collaborationRoom?.messages.find((G) => G.messageId === e) ?? A, W = Z.turnTrace?.actionExecution ?? p, ie = w ? (W.pendingMediaAuthorizations ?? []).filter((G) => G.requestId !== o).concat(w.pending) : W.pendingMediaAuthorizations, oe = [...W.pendingActions ?? [], ...w?.ready ?? []], V = oe.length + (ie?.length ?? 0);
      return this.commitChatActions(H, Z, {
        ...W,
        pendingMediaAuthorizations: ie,
        pendingActions: oe,
        proposalCount: V,
        status: W.appliedCount > 0 ? "applied" : V ? "proposed" : "skipped",
        skippedCount: W.skippedCount + 1,
        warnings: [.../* @__PURE__ */ new Set([...W.warnings ?? [], J, ...w?.warnings ?? []])]
      }), { succeeded: !1 };
    }, K = dc(l, m);
    if (K) return await O(K);
    const D = await a({ requestId: o }).catch(() => ({ ok: !1, error: "无法读取本机素材。", refresh: !1 }));
    if (!c()) return { succeeded: !1 };
    if (!D.ok) return await O(D.error, D.refresh);
    const u = this.getAuthoritativeProject(), z = u.collaborationRoom?.messages.find((J) => J.messageId === e) ?? d, B = z.turnTrace?.actionExecution ?? g, j = gn(u, [{ action: N, media: D.media }], o), L = Ve(j.project);
    if (!j.appliedCount || !L.valid)
      return await O(j.warnings[0] ?? L.issues[0]?.message ?? "无法插入目标轨道。");
    const se = (B.pendingMediaAuthorizations ?? []).filter((J) => J.requestId !== o), ne = (B.pendingActions?.length ?? 0) + se.length;
    let ce;
    return this.commitChatActions(j.project, z, {
      ...B,
      pendingMediaAuthorizations: se,
      proposalCount: ne,
      appliedCount: B.appliedCount + j.appliedCount,
      summaryZh: j.summaryZh,
      status: "applied"
    }, () => {
      const J = i({ requestId: o, authorizeDirectory: t });
      return J.ok ? !0 : (ce = J, !1);
    }), ce ? await O(ce.error, ce.refresh) : { succeeded: !0, parentDir: T };
  }
  async confirmChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((I) => I.messageId === e), g = d?.turnTrace?.actionExecution, m = g?.pendingMediaAuthorizations?.find((I) => I.requestId === o);
    if (!i || !a || !d || !g || !m) return;
    const b = JSON.stringify([c.id, g.batchKey]);
    if (this.chatBatchesInFlight.has(b)) return;
    this.chatBatchesInFlight.add(b);
    const v = () => this.isCurrentChatSession(c.id, l);
    try {
      const I = await this.applySinglePendingMedia(e, o, t, i, n, a, v);
      if (!I.succeeded || !t || !I.parentDir || !v()) return;
      const f = this.getAuthoritativeProject().collaborationRoom?.messages.find((N) => N.messageId === e)?.turnTrace?.actionExecution?.pendingMediaAuthorizations ?? [], x = (N) => {
        const O = N.replace(/\\+/g, "/").replace(/\/+/g, "/");
        return O.length > 1 ? O.replace(/\/+$/, "") : O;
      }, _ = x(I.parentDir), T = f.filter((N) => N.requestId !== o && x(N.parentDir) === _).map((N) => N.requestId);
      for (const N of T) {
        if (!v()) break;
        await this.applySinglePendingMedia(e, N, !1, i, n, a, v);
      }
    } finally {
      this.chatBatchesInFlight.delete(b);
    }
  }
  async confirmAllChatMedia(e, o, t, i, n, a) {
    const c = this.getAuthoritativeProject(), l = this.projectChatEpoch, d = c.collaborationRoom?.messages.find((f) => f.messageId === e), g = d?.turnTrace?.actionExecution;
    if (!d || !g) return;
    const m = (g.pendingMediaAuthorizations?.length ?? 0) > 0, b = ao(g);
    if (!m && !b || m && (!t || !n)) return;
    const v = JSON.stringify([c.id, g.batchKey]);
    if (this.chatBatchesInFlight.has(v)) return;
    this.chatBatchesInFlight.add(v);
    const I = () => this.isCurrentChatSession(c.id, l);
    try {
      const f = (g.pendingMediaAuthorizations ?? []).map((T) => T.requestId);
      for (const T of f) {
        if (!I()) break;
        await this.applySinglePendingMedia(e, T, o, t, i, n, I);
      }
      if (!I()) return;
      const x = this.getAuthoritativeProject().collaborationRoom?.messages.find((T) => T.messageId === e), _ = x?.turnTrace?.actionExecution;
      x && _ && _.pendingActions && ao(_) && await this.applyChatActionsUnlocked(x, _, _.pendingActions, a, i, !1, I);
    } finally {
      this.chatBatchesInFlight.delete(v);
    }
  }
  canUndoChatActions(e) {
    return this.history.nextUndoId === `chat:${e}`;
  }
  undoChatActions(e) {
    const o = this.history.current.collaborationRoom?.messages.find((t) => t.messageId === e)?.turnTrace?.actionExecution?.batchKey;
    return o !== void 0 && this.canUndoChatActions(o) && this.undo();
  }
  async applyChatActions(e, o, t, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = JSON.stringify([l.id, o.batchKey]);
    if (this.chatBatchesInFlight.has(d)) return !1;
    this.chatBatchesInFlight.add(d);
    try {
      return await this.applyChatActionsUnlocked(e, o, t, i, n, a, c);
    } finally {
      this.chatBatchesInFlight.delete(d);
    }
  }
  async applyChatActionsUnlocked(e, o, t, i, n, a = !1, c = () => !0) {
    const l = this.getAuthoritativeProject(), d = this.projectChatEpoch, { ready: g, pending: m, warnings: b } = await pn(t, n, o.batchKey);
    if (!c()) return !1;
    const { edits: v, warnings: I } = a ? { edits: [], warnings: [] } : await cc(g, i);
    if (!c() || !this.isCurrentChatSession(l.id, d)) return !1;
    const f = this.getAuthoritativeProject(), x = f.collaborationRoom?.messages.find((u) => u.messageId === e.messageId) ?? e, _ = x.turnTrace?.actionExecution ?? o, T = gn(f, v, _.batchKey), N = a ? g : g.filter((u) => u.type === "propose_ai_generation"), O = [..._.pendingMediaAuthorizations ?? [], ...m], K = N.length + O.length, D = _.appliedCount + T.appliedCount;
    return this.commitChatActions(T.project, x, {
      ..._,
      appliedCount: D,
      proposalCount: K,
      pendingActions: N,
      pendingMediaAuthorizations: O,
      skippedCount: _.skippedCount + b.length + I.length + T.skippedCount,
      warnings: [..._.warnings ?? [], ...b, ...I, ...T.warnings],
      summaryZh: T.appliedCount ? T.summaryZh : D ? _.summaryZh : K ? "待确认提案" : "未应用时间轴动作",
      status: D ? "applied" : K ? "proposed" : "skipped"
    }), !0;
  }
  commitChatActions(e, o, t, i) {
    const n = this.getAuthoritativeProject();
    if (t.status === "applied") {
      const I = Ve(e);
      I.valid || (t = {
        ...t,
        appliedCount: 0,
        skippedCount: t.skippedCount + t.appliedCount,
        status: t.proposalCount ? "proposed" : "skipped",
        summaryZh: t.proposalCount ? "待确认提案" : "未应用时间轴动作",
        warnings: [...t.warnings ?? [], ...I.issues.map(({ code: f, message: x }) => `${f}: ${x}`)]
      }, e = n);
    }
    const a = this.getCollaborationRoom(), c = this.allocateNextRevision(), l = (/* @__PURE__ */ new Date()).toISOString(), d = this.collectConvergedBatchKeys(
      e.id,
      t.batchKey,
      io(o.turnTrace?.turnId ?? o.messageId, o.messageId)
    ), g = (I, f) => {
      if (I.id !== e.id) return I;
      const x = I.collaborationRoom ?? { ...a, messages: [] }, _ = { ...o, turnTrace: { ...o.turnTrace, actionExecution: f } };
      return {
        ...I,
        revision: c,
        updatedAt: l,
        collaborationRoom: {
          ...x,
          executedActionBatchKeys: [.../* @__PURE__ */ new Set([...x.executedActionBatchKeys ?? [], ...d])],
          messages: x.messages.some((T) => T.messageId === o.messageId) ? x.messages.map((T) => T.messageId === o.messageId ? _ : T) : [...x.messages, _]
        }
      };
    }, m = t.status === "applied" ? { ...t, status: "undone", summaryZh: "已撤销时间轴编辑" } : t, b = g(n, m), v = ft.parse(g(e, t));
    if (!(i && !i())) {
      if (this.chatBatchReceipts.remember(v), this.history.patchSnapshots((I) => g(I, m)), t.status === "applied" && this.history.execute({ id: `chat:${t.batchKey}`, label: t.summaryZh, apply: () => v }, b), this.publishedRevision = c, this.selectedClipId = v.selectedClipId ?? null, this.playhead = { ...v.playhead }, t.status === "applied") {
        const I = Lo(n, v);
        I && this.choreographer.startChoreography(
          I,
          {
            botId: o.senderId,
            displayName: o.senderName,
            bots: this.discoveredBots
          },
          !1
        );
      }
      this.syncChoreographerLiveState(v), this.emit();
    }
  }
  updateCollaborationMessageTurnState(e, o, t) {
    const i = this.getAuthoritativeProject(), n = i.collaborationRoom?.messages.find((m) => m.messageId === e);
    if (!n?.turnTrace) return;
    const a = {
      ...n,
      content: t?.content ?? n.content,
      turnTrace: {
        ...n.turnTrace,
        ...t?.trace,
        state: o,
        toolCalls: t?.toolCalls ?? n.turnTrace.toolCalls.map(
          (m) => o === "interrupted" && m.status === "running" ? { ...m, status: "interrupted" } : m
        )
      }
    };
    if (a.content === n.content && JSON.stringify(a.turnTrace) === JSON.stringify(n.turnTrace)) return;
    const c = st.parse(a), l = this.allocateNextRevision(), d = (/* @__PURE__ */ new Date()).toISOString(), g = (m) => {
      const b = m.collaborationRoom;
      return m.id !== i.id || !b?.messages.some((v) => v.messageId === e) ? m : {
        ...m,
        revision: l,
        updatedAt: d,
        collaborationRoom: { ...b, messages: b.messages.map((v) => v.messageId === e ? c : v) }
      };
    };
    t?.recordHistory === !1 ? this.history.patchSnapshots(g) : this.history.execute({ label: `更新协作轮次状态 (${o})`, apply: g }), this.publishedRevision = l, this.syncChoreographerLiveState(), this.emit();
  }
  dispatchCollaborationRoomTurn(e, o = []) {
    const t = o.length > 0 ? o : nt(
      this.getAuthoritativeProject().defaultResponderBotId
    ), i = zo(e.content), n = oo(i), a = n ? Ke() : this.getCollaborationRoom(t), c = !n && a.roomMode === "local_builtin_studio", l = ja(a, t, {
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
    const d = (/* @__PURE__ */ new Date()).toISOString(), g = e.sourceCarrier ?? "desktop-standalone", m = `msg_u_${Vo(`${a.messages.length}:${e.content}:${d}`).slice(0, 10)}`, b = st.parse({
      messageId: m,
      senderType: "user",
      senderId: "creator-local",
      senderName: "创作者",
      content: e.content.trim() || "（已附加素材文件）",
      ...e.attachments && e.attachments.length > 0 ? { attachments: [...e.attachments] } : {},
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      mentions: [...l.mentions],
      routedToBotIds: c ? [] : [...l.routedToBotIds],
      sourceCarrier: g,
      createdAtIso: d
    });
    if (!n) {
      const B = c ? La : "消息未发送，请通过 Orca 对话连接发送。", j = {
        messageId: `${m}_notice`,
        senderType: "system",
        senderId: "studio",
        senderName: "Video Studio",
        content: B,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: g,
        createdAtIso: d
      };
      return this.appendCollaborationMessages([b, j], t), {
        ok: !0,
        statusCode: 200,
        userMessage: b,
        replyMessage: j,
        routedToBotIds: b.routedToBotIds,
        summaryZh: B
      };
    }
    const v = l.routedToBotIds[0], f = t.find((B) => B.botId === v)?.displayName ?? "分镜导演", x = Date.now();
    let _, T = "", N = "ovs.timeline.inspect", O = "已完成当前工程时间线与参数检查";
    if (l.slashCommand === "/plan") {
      const B = this.runDemoCostApprovalScenario();
      N = "ovs_plan_execution", O = `缓存复用 3 步 ($0.00)，精修 1 步预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}`, T = `已生成预估执行计划：3 步命中缓存 $0.00，仅 1 步精修预估 $${B.proposal.totalEstimatedCostUsd.toFixed(2)}，等待你的确认。`;
    } else {
      const B = e.content.replace(/^\/(grade|beat-snap)\s*/i, "").trim(), j = l.slashCommand === "/grade" ? B || "把画面调暖一点" : l.slashCommand === "/beat-snap" ? B || "副歌重拍再卡紧一点" : B || "优化当前片段节奏与画面表现", L = this.dispatchNaturalLanguageInstruction(j);
      _ = L.patch?.patchId, N = L.kind === "github_action" ? "ovs_github_sync_action" : "ovs_apply_bot_patch", O = L.summaryZh, T = L.summaryZh;
    }
    const K = Math.max(4, Date.now() - x), D = `msg_b_${Vo(`${m}:${v}:${d}`).slice(0, 10)}`, u = (e.attachments?.length ?? 0) + l.extractedFilePaths.length, z = st.parse({
      messageId: D,
      senderType: "bot",
      senderId: v,
      senderName: f,
      content: l.isOfflineBuiltin ? `本地预览：${T}` : T,
      mentions: [],
      routedToBotIds: [...l.routedToBotIds],
      sourceCarrier: g,
      ..._ ? { linkedProposalId: _ } : {},
      turnTrace: {
        turnId: `turn_${D}`,
        state: "done",
        thinkingSummary: l.routingKind === "explicit_mention" ? `已按 @点名路由至「${f}」（默认负责人保持不变）${u > 0 ? `，读取 ${u} 个附加素材` : ""}。` : l.isOfflineBuiltin ? `由「${f}」生成本地预览供你确认${u > 0 ? `，已关联 ${u} 个本地文件` : ""}。` : `已路由至默认负责人「${f}」汇总拆解任务并生成提案。`,
        toolCalls: [
          {
            callId: `tc_${D}`,
            toolName: N,
            argsPreview: JSON.stringify({
              routing: l.routingKind,
              attachments: u,
              slashCommand: l.slashCommand ?? null
            }),
            durationMs: K,
            status: "succeeded",
            outputSummary: O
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
      routedToBotIds: l.routedToBotIds,
      ...l.slashCommand ? { slashCommand: l.slashCommand } : {},
      summaryZh: T,
      ..._ ? { linkedPatchId: _ } : {}
    };
  }
  // ---------------------------------------------------------------------------
  // Phase 2 Companion Bridge Contract (`ovs.bridge.v1`)
  // ---------------------------------------------------------------------------
  getBridgeV1Snapshot() {
    return Xa(this.getAuthoritativeProject());
  }
  evaluateBridgeV1PromoteTake(e) {
    return Ya(e, this.getAuthoritativeProject());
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
function yn(h, e) {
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
async function Rc(h) {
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
      const g = [];
      return d.repoUrl && g.push(d.repoUrl), d.commitSha && g.push(`提交 ${d.commitSha.slice(0, 8)}`), d.prUrl && g.push(`PR ${d.prUrl}`), {
        invokedIpc: !0,
        cancelled: !1,
        statusMessage: d.message && /[\u4e00-\u9fff]/.test(d.message) ? g.length > 0 && !g.every((b) => d.message.includes(b)) ? `${d.message}（${g.join(" · ")}）` : d.message : g.length > 0 ? `GitHub 版本同步成功（${g.join(" · ")}）` : "GitHub 版本同步成功。"
      };
    }
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ro(d.message ?? "", d.errorCode)
    };
  } catch (l) {
    return {
      invokedIpc: !0,
      cancelled: !1,
      statusMessage: ro(l)
    };
  }
}
const to = 10 * 6e4, xc = /绑定已变更|会话已(?:关闭|更换)|协作群拒绝|非法的 Bot 引用|没有该 Orca 对话回执|没有可用的 Orca 对话|Orca 对话异常结束|session.?gone|(?:session|chat|agent).{0,40}(?:closed|not.found|missing)|invalid.?route|binding.?changed|belongs to a bot group|group.?refusal/i, Zo = {
  status: "not_installed",
  orcaAppInstalled: !1,
  orcaCliPath: null,
  runtimeReachable: !1,
  pluginInstalled: !1,
  recommendedActionZh: "安装 Orca 桌面端，解锁真实多 Bots 协同",
  installPluginCommand: Ua,
  checkedAtIso: "2026-12-02T00:00:00.000Z"
};
function In({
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
  initialManageBotsDrawerOpen: g = !1,
  initialTeamWizardOpen: m = !1,
  initialTeamWizardTab: b = "import-group",
  initialProvisioningMode: v = "safe_bridge_guided",
  initialExistingGroups: I,
  initialPluginProposalsPopoverOpen: f = !1,
  initialOrcaHostProbe: x = null,
  initialDiscoveredBots: _ = null,
  initialRoomMessages: T,
  initialVirtualGroupRelayStatus: N = null,
  initialTheme: O = "dark",
  botClockNowMs: K
} = {}) {
  const D = k.useMemo(
    () => Fa(o),
    [o]
  ), u = k.useMemo(
    () => h ?? new Pc(),
    [h]
  ), z = k.useRef(null), [B, j] = k.useState(
    () => u.getSnapshot()
  ), [L, se] = k.useState(t), [ne, ce] = k.useState(O), [J, he] = k.useState(
    a
  ), [ye, A] = k.useState(0), p = Vr(z, {
    leftHubActive: D.embedBotChat,
    rightDrawerOpen: J
  }), [w, H] = k.useState(
    c
  ), [Z, W] = k.useState(
    l
  ), [ie, oe] = k.useState(!1), [V, G] = k.useState(
    f
  ), [le, ue] = k.useState(
    g
  ), [Se, Ce] = k.useState(null), [Ae, Pe] = k.useState("info"), [Ln, ze] = k.useState(null), [co, ts] = k.useState(
    m
  ), [Fn, Un] = k.useState(b), [Ue, lo] = k.useState(v), [os, ss] = k.useState(() => I ?? []), [Gn, ns] = k.useState(!1), [Hn, it] = k.useState(!1), [uo, Zn] = k.useState(null), It = k.useRef(0), $e = k.useRef(/* @__PURE__ */ new Set()), [is, Dt] = k.useState(
    () => /* @__PURE__ */ new Set()
  ), po = e?.onProviderNeedsMeCard;
  k.useEffect(() => {
    if (!po) return;
    const s = po((r) => {
      u.upsertPendingNeedsMeCard(r);
    });
    return () => {
      s?.();
    };
  }, [po, u]);
  const Vn = k.useCallback(
    (s) => {
      u.upsertPendingNeedsMeCard(s);
    },
    [u]
  ), Kn = k.useCallback(
    (s) => {
      u.removePendingNeedsMeCard(s);
    },
    [u]
  ), jt = (s) => {
    It.current++, Zn(s);
  }, [zn, Ee] = k.useState(null), [Wn, De] = k.useState("info"), [qn, ho] = k.useState(!1), [Qn, mo] = k.useState(!1), [Jn, we] = k.useState(null), [as, go] = k.useState(() => u.getSnapshot().project.linkedGroupLabel ?? null), [rs, cs] = k.useState(), at = k.useRef(), [Xn, Yn] = k.useState(
    null
  );
  k.useEffect(() => {
    let s = !1;
    if (e?.probeManimConnector)
      return e.probeManimConnector().then((r) => {
        !s && r && typeof r.healthy == "boolean" && Yn(r);
      }).catch(() => {
      }), () => {
        s = !0;
      };
  }, [e]);
  const [ei, ti] = k.useState(null), [fo, ls] = k.useState({}), [oi, si] = k.useState([]), [Re, ni] = k.useState("local"), [vo, bo] = k.useState([]), [ii, ds] = k.useState(!1), [yo, Lt] = k.useState([]), [ai, us] = k.useState(!1), [je, Io] = k.useState(null), [We, rt] = k.useState(null), [St, ct] = k.useState(null), [ri, lt] = k.useState(!1), [ci, Ft] = k.useState([]), [li, Ut] = k.useState({}), [di, ps] = k.useState(!1), [Gt, ui] = k.useState(!1), [pi, So] = k.useState(!1), [hi, hs] = k.useState("soul"), [mi, ms] = k.useState(null), [Co, Ht] = k.useState(N), Ne = k.useRef(0), gs = k.useRef(null), xe = k.useRef(/* @__PURE__ */ new Map()), Zt = k.useRef(() => {
  });
  k.useEffect(() => {
    const s = gs.current;
    s !== null && (s.projectId !== B.project.id || s.epoch !== B.projectChatEpoch || s.store !== u) && (Ne.current += 1, Ht(null)), gs.current = {
      projectId: B.project.id,
      epoch: B.projectChatEpoch,
      store: u
    };
    const r = xe.current;
    return () => {
      r.clear(), xe.current = /* @__PURE__ */ new Map();
    };
  }, [B.project.id, B.projectChatEpoch, u]);
  const [gi, fi] = k.useState([]), [ae, Vt] = k.useState(
    () => _ && _.length > 0 ? _ : nt(
      u.getSnapshot().project.defaultResponderBotId
    )
  ), [vi, fs] = k.useState(
    void 0
  ), [ko, Po] = k.useState(
    i
  ), [Ct, Kt] = k.useState(
    n
  ), [bi, yi] = k.useState(null), [Ii, vs] = k.useState("otio"), [dt, Si] = k.useState(!1), [Oe, Te] = k.useState(
    d
  ), [Ci, ki] = k.useState(50), [qe, Le] = k.useState(null), [kt, Qe] = k.useState(null), [Ro, zt] = k.useState(!1), [xo, bs] = k.useState(!1), [ys, Is] = k.useState(!1), [Pi, To] = k.useState({}), [Ss, Cs] = k.useState(), ut = k.useRef(!1);
  k.useEffect(() => {
    if (Ct) return;
    let s = !0;
    return e?.hasConfiguredFalKey?.().then((r) => {
      s && bs(r);
    }).catch(() => {
      s && bs(!1);
    }), () => {
      s = !1;
    };
  }, [e, Ct]);
  const [Ri, ks] = k.useState(!1), [xi, Q] = k.useState(null), [Ti, te] = k.useState(null), [Me, Je] = k.useState(
    x
  ), [Ps, Ge] = k.useState(!1), [de, Xe] = k.useState(
    () => u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null
  ), [Mi, _i] = k.useState(null), [Bi, pt] = k.useState(null), [Ai, Wt] = k.useState(!1), [Ei, Ye] = k.useState(
    null
  );
  k.useEffect(() => (j(u.getSnapshot()), u.subscribe(() => {
    const s = u.getSnapshot();
    j(s);
    const r = s.project.orcaConnection?.boundProjectPath ?? null;
    r && Xe((y) => y === r ? y : r);
  })), [u]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    const r = e.subscribeProjectSync((S) => {
      u.mergeExternalProjectDocument(S);
    }), y = e.subscribeProjectFileChanges?.((S) => {
      S.filePath && Xe(S.filePath), S.project ? (S.liveSession ? u.applyLiveProjectDocument(S.project) : u.mergeExternalProjectDocument(S.project), pt(`已同步外部更新：${S.filePath.split(/[/\\]/).pop()}`)) : S.error && u.setOrcaConnection({
        liveSyncPhase: S.retriesExhausted ? "sync_error" : "sync_retrying",
        errorMessage: S.error
      }, !1);
    }), C = e.onThemeChange((S) => {
      ce(S);
    });
    return e.discoverStudioBots && !_ ? (Ge(!0), e.discoverStudioBots({ activeProjectPath: de }).then((S) => {
      if (!s) return;
      at.current = S.groupBindingSignature;
      const R = Array.isArray(S?.discoveredBots) ? S.discoveredBots : [];
      Je(S), Vt(R), fs(S?.probeDurationMs), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: !!S?.runtimeReachable,
        connectedBotNames: R.filter(Xs).map((P) => P.botId)
      }, !1), u.syncDiscoveredStudioBots(R);
    }).catch(() => {
      s && Je(Zo);
    }).finally(() => {
      s && Ge(!1);
    })) : e.probeOrcaHost && !x && (Ge(!0), e.probeOrcaHost().then((S) => {
      s && (Je(S), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: S.runtimeReachable
      }, !1));
    }).catch(() => {
      s && Je(Zo);
    }).finally(() => {
      s && Ge(!1);
    })), e.getSystemDiagnostics && e.getSystemDiagnostics().then((S) => {
      s && (_i(S), S.boundProjectPath && Xe(S.boundProjectPath));
    }).catch(() => {
    }), () => {
      s = !1, r(), y?.(), C();
    };
  }, [e, u, x]), k.useEffect(() => {
    if (!e) return;
    let s = !0;
    return e.listOrchestrationEnvironments && Me?.runtimeReachable && e.listOrchestrationEnvironments().then((r) => {
      s && Array.isArray(r) && si(r);
    }).catch(() => {
    }), e.listInstalledAgentEngines && Me?.runtimeReachable ? (ds(!0), e.listInstalledAgentEngines({ environmentId: Re }).then((r) => {
      !s || !Array.isArray(r) || (bo(r), r.length > 0 && Io(
        (y) => y && r.some((C) => C.agentId === y) ? y : r.find((C) => C.isDefault)?.agentId ?? r[0].agentId
      ));
    }).catch(() => {
      s && bo([]);
    }).finally(() => {
      s && ds(!1);
    })) : Me?.runtimeReachable || (bo([]), Lt([])), () => {
      s = !1;
    };
  }, [e, Me?.runtimeReachable, Re]), k.useEffect(() => {
    if (!e?.listAgentEngineModels || !Me?.runtimeReachable || !je) {
      Lt([]);
      return;
    }
    let s = !0;
    return us(!0), e.listAgentEngineModels({
      environmentId: Re,
      agentId: je
    }).then((r) => {
      if (!s || !Array.isArray(r)) return;
      Lt(r);
      const y = r.find((C) => C.modelId === We) ?? r.find((C) => C.isDefault) ?? r[0];
      y ? (rt(y.modelId), ct(
        (C) => C && y.efforts.includes(C) ? C : y.defaultEffort ?? y.efforts[0] ?? null
      )) : (rt(null), ct(null));
    }).catch(() => {
      s && Lt([]);
    }).finally(() => {
      s && us(!1);
    }), () => {
      s = !1;
    };
  }, [e, Me?.runtimeReachable, Re, je]), k.useEffect(() => {
    if (typeof window > "u") return;
    const s = (r) => {
      const y = r.target;
      y && (y.tagName === "INPUT" || y.tagName === "TEXTAREA" || y.isContentEditable) || ((r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "z" ? (r.preventDefault(), r.shiftKey ? u.redo() : u.undo()) : (r.metaKey || r.ctrlKey) && r.key.toLowerCase() === "y" && (r.preventDefault(), u.redo()));
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [u]), k.useEffect(() => {
    if (typeof window > "u" || p.expandedZone === "none") return;
    const s = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="menuitem"], [role="listbox"], [role="option"], [role="combobox"], [aria-modal="true"], [data-overlay-open="true"]', r = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"], [data-overlay-open="true"]', y = (P) => {
      if (!P || typeof HTMLElement > "u" || !(P instanceof HTMLElement)) return !1;
      const $ = P.tagName;
      return $ === "INPUT" || $ === "TEXTAREA" || $ === "SELECT" || P.isContentEditable ? !0 : !!P.closest?.('[contenteditable="true"]');
    }, C = (P) => {
      if (!P || typeof Element > "u" || !(P instanceof Element)) return !1;
      if (P.closest?.(s))
        return !0;
      try {
        if (P.closest?.("[popover]:popover-open"))
          return !0;
      } catch {
      }
      return !1;
    }, S = () => {
      if (typeof document > "u") return !1;
      const P = z.current ? [z.current, document] : [document];
      for (const $ of P) {
        if ($.querySelector(r))
          return !0;
        try {
          if ($.querySelector("[popover]:popover-open"))
            return !0;
        } catch {
        }
      }
      return !1;
    }, R = (P) => {
      P.key === "Escape" && (P.defaultPrevented || ko || Ct || le || co || w || Z || ie || V || y(P.target) || C(P.target) || typeof document < "u" && (y(document.activeElement) || C(document.activeElement)) || S() || (P.preventDefault(), p.restoreExpandedZone()));
    };
    return window.addEventListener("keydown", R, !1), () => window.removeEventListener("keydown", R, !1);
  }, [
    p.expandedZone,
    p.restoreExpandedZone,
    ko,
    Ct,
    le,
    co,
    w,
    Z,
    ie,
    V
  ]), k.useEffect(() => {
    if (!Ro) return;
    const s = B.project.settings.fps, r = Kr(B.project, 15), y = setInterval(() => {
      const C = u.getSnapshot().project.playhead.value, S = C + 2 >= r ? 0 : C + 2;
      u.scrubPlayhead(X(S, s));
    }, Math.max(40, Math.round(2e3 / Math.max(1, s))));
    return () => clearInterval(y);
  }, [Ro, B.project.settings.fps, u]);
  const { project: E } = B, He = Nt(E), Mo = He?.id === Ss?.clipId ? He?.takes.find((s) => s.id === Ss?.takeId) : void 0, wi = He && Mo ? { ...He, mediaRef: Mo.mediaRef } : He, Rs = E.nodeGraphs.find((s) => s.id === He?.nodeGraphId) ?? E.nodeGraphs[0] ?? null, Pt = E.pendingBotPatches ?? [], xs = async (s) => {
    if (!(ys || !e?.importMediaFiles)) {
      Is(!0);
      try {
        const r = await e.importMediaFiles(s);
        if (!r.length || u.getSnapshot().project.id !== E.id) return;
        if (u.importMediaFiles(r)) {
          To((C) => ({ ...C, ...Object.fromEntries(r.map((S) => [S.filePath, S.playbackUrl])) }));
          const y = Nt(u.getSnapshot().project);
          y && u.scrubPlayhead(y.timelineStart), Q(`已导入 ${r.length} 个素材。`);
        }
      } catch (r) {
        te(r instanceof Error ? r.message : "无法导入素材。");
      } finally {
        Is(!1);
      }
    }
  }, Ts = (s, r) => {
    const y = s.takeCandidates ?? [];
    u.addFalTakeCandidates(y, r), To((C) => ({
      ...C,
      ...Object.fromEntries(y.flatMap((S) => {
        const R = s.playbackUrls?.[S.id];
        return R ? [[S.mediaRef.uri, R]] : [];
      }))
    }));
  }, Ni = async (s) => {
    if (!xo || !e?.falRunQueue || ut.current)
      return { ok: !1, messageZh: "请配置生成密钥，或等待当前生成完成。" };
    ut.current = !0;
    try {
      const r = await e.falRunQueue(s);
      return r.ok && u.getSnapshot().project.id === s.projectId && (r.ledgerEntry && u.recordExternalGenerationCost(r.ledgerEntry), Ts(r, s.durationSec ?? 5)), r;
    } finally {
      ut.current = !1;
    }
  }, Oi = async () => {
    if (ut.current) return;
    const r = u.getSnapshot().activeExecutionPlan?.steps.some((P) => P.enabledByUser && !P.cacheHit && P.routeTier === "external_paid_hero");
    if (!e?.falRunQueue || !xo || !r) {
      const P = await u.executeActivePlanDemo();
      P && Q(`离线演示 · ${P.messageZh}`);
      return;
    }
    const y = E.modelPoolConfig ?? Ko, C = Wa(y.customFalEndpoints).filter((P) => P.modality === "video" && y.enabledModelIds.includes(P.modelId));
    ut.current = !0;
    const S = [];
    let R = "";
    try {
      Q("正在生成真实候选镜头…");
      const P = await u.executeActivePlanWithFal(async ($, M) => {
        const U = C.find((ge) => ge.modelId === $.providerId) ?? C.find((ge) => ge.category === "text-to-video");
        if (!U)
          return R = "请先启用一个支持当前镜头的视频模型。", { result: { ok: !1, errorMessage: R } };
        const Y = Math.min(45, Math.max(2, M?.clipDurationSec ?? 5)), F = M?.params, q = await e.falRunQueue({
          projectId: E.id,
          clipId: $.targetClipIds[0] ?? "new-shot",
          prompt: M?.prompt || $.labelZh,
          endpointIds: [U.modelId],
          durationSec: Y,
          resolution: "480p",
          confirmedMaxCostUsd: $.estimatedCostUsd,
          startImageUrl: typeof F?.startImageUrl == "string" ? F.startImageUrl : void 0,
          videoUrl: typeof F?.videoUrl == "string" ? F.videoUrl : void 0
        }).catch(() => ({ ok: !1, messageZh: "生成任务未完成。" }));
        return q.ok ? S.push({ result: q, durationSec: Y }) : R = q.messageZh, {
          ledger: q.ledgerEntry,
          result: {
            ok: q.ok,
            actualCostUsd: q.settledCostUsd,
            outputUri: q.takeCandidates?.[0]?.mediaRef.uri,
            errorMessage: q.messageZh
          }
        };
      });
      if (u.getSnapshot().project.id !== E.id) return;
      for (const $ of S) Ts($.result, $.durationSec);
      Q(R || P?.messageZh || "生成任务未完成。");
    } catch (P) {
      te(P instanceof Error ? P.message : "无法执行生成计划。");
    } finally {
      ut.current = !1;
    }
  }, et = E.pendingNeedsMeCards ?? [], Ms = E.conflictSessions ?? [], _s = E.conflictAuditLog ?? [], Rt = k.useMemo(
    () => zr(
      E.botPresence,
      B.ephemeralBotPresence
    ),
    [E.botPresence, B.ephemeralBotPresence]
  ), $i = E.botActions ?? [];
  k.useEffect(() => (u.setCursorsPaused(dt), () => {
    u.setCursorsPaused(!0);
  }), [u, dt]);
  const [Di, Bs] = k.useState(
    () => K ?? Date.now()
  ), _o = K ?? Di;
  k.useEffect(() => {
    if (K !== void 0 || dt || Rt.length === 0) return;
    Bs(Date.now());
    const s = setInterval(() => {
      Bs(Date.now());
    }, 1e3);
    return () => clearInterval(s);
  }, [K, dt, Rt]);
  const ji = Rt.filter(
    (s) => Wr(s, _o)
  ).length, Bo = kt?.patch ?? (qe ? Pt.find((s) => s.patchId === qe) : Pt.find((s) => !!s.gradeParams)) ?? null;
  k.useEffect(() => {
    if (e?.syncNeedsMeDecision)
      for (const s of et)
        s.orcaNativeNeedsYouSync && e.syncNeedsMeDecision(s);
  }, [e, et]);
  const Ao = k.useMemo(() => {
    const s = E.collaborationRoom ?? Ke(
      ae,
      T ?? [],
      E.defaultResponderBotId
    );
    return s.messages.length === 0 && T && T.length > 0 ? { ...s, messages: [...T] } : s;
  }, [
    E.collaborationRoom,
    E.defaultResponderBotId,
    ae,
    T
  ]), ve = Ao.defaultResponderBotId ?? E.defaultResponderBotId ?? ae.find((s) => s.isDefaultLead)?.botId ?? ae[0]?.botId ?? null, Li = ae.find((s) => s.botId === ve) ?? null, pe = k.useMemo(
    () => ae.filter(Xs),
    [ae]
  ), Fe = ve ?? pe[0]?.botId ?? null, ht = Fe ? li[Fe] ?? null : null;
  k.useEffect(() => {
    if (!e?.syncGroupHistory) return;
    const s = e.syncGroupHistory, r = E.id;
    return cs(void 0), yn(async (y) => {
      const C = u.getSnapshot().projectLoadEpoch, S = at.current, R = It.current, P = await s({ projectId: r }), $ = () => y() && u.isCurrentProject(r, C) && R === It.current;
      if ($() && !P.stale && !P.error && S === at.current) {
        at.current = P.bindingSignature, cs(P.groupTitle);
        const M = xe.current, U = new Set(
          [...M.keys()].filter(
            (F) => u.getCollaborationRoom().messages.some((q) => q.messageId === F && q.turnTrace?.state === "working")
          )
        );
        for (const F of P.messages) {
          if (F.senderType !== "bot" || !F.content.trim() || F.turnTrace && F.turnTrace.state !== "done") continue;
          const q = F.turnTrace ? `msg_orca_${F.turnTrace.turnId}` : F.messageId, ge = M.get(q);
          !ge || ge.target.botId !== F.senderId || (M.delete(q), u.updateCollaborationMessageTurnState(q, "done", {
            recordHistory: !1,
            content: F.messageId === q ? F.content : `「${ge.target.botName}」已在群聊中回复。`,
            trace: { completedAtMs: Date.now(), thinkingSummary: void 0, agentStatusDetail: "done" }
          }));
        }
        await u.mergeOrcaGroupHistory(P.messages, {
          proposeActions: !0,
          prepareMedia: e.prepareChatMedia,
          importMedia: e.importActionLocalMedia,
          isCurrent: () => $() && P.bindingSignature === at.current
        });
        const Y = u.getCollaborationRoom().messages;
        for (const F of U)
          Y.some((q) => q.messageId === F && q.turnTrace?.state === "working") || M.delete(F);
      }
    }, 3e3);
  }, [e, u, E.id, B.projectChatEpoch, uo]);
  const As = pe.length > 0;
  k.useEffect(() => {
    u.setTeamLiveStatus([]);
    const s = e?.getTeamLiveStatus;
    if (!(!s || !As))
      return yn(async (r) => {
        const y = u.getSnapshot().projectLoadEpoch, C = It.current, S = await s({ projectId: E.id });
        r() && !S.stale && C === It.current && u.isCurrentProject(E.id, y) && u.setTeamLiveStatus(S.members);
      }, 2e3);
  }, [e, u, E.id, B.projectChatEpoch, As, uo]), k.useEffect(() => {
    if (!e?.pollRoomReplies) return;
    const s = e.pollRoomReplies, r = xe.current;
    let y = !1, C = !1, S, R = 1 / 0;
    const P = () => !y && u.isCurrentChatSession(E.id, B.projectChatEpoch), $ = async (Y, F, q = !1, ge) => {
      if (!P() || ge !== void 0 && Ne.current !== ge)
        return;
      const { turnTag: _e, botName: fe } = Y.target, ee = F.status === "working";
      if (F.interimText?.trim() && (Y.interimText = F.interimText), F.status === "failed") {
        if (!q && !xc.test(F.error ?? "") && ++Y.failures < 3) return;
        Y.blocked = !0;
      } else
        Y.failures = 0, ee && (Y.expiresAt = Math.min(Y.maxWallClockAt, Date.now() + to));
      const ke = F.activitySteps?.length ? F.activitySteps : void 0, me = ke?.map((be) => be.kind === "tool" && be.state === "running").lastIndexOf(!0) ?? -1, _t = F.agentStatusDetail === "waiting_approval" ? "等待在 Orca 中确认…" : me >= 0 ? `正在运行：${ke?.[me]?.label}（第 ${me + 1} 步）` : `正在思考下一步…${ke?.length ? `（已记录 ${ke.length} 步）` : ""}`, Ze = `msg_orca_${_e}`, qt = {
        recordHistory: !1,
        content: ee ? Y.interimText : F.status === "done" ? F.replyText || `「${fe}」已完成处理（未返回文本回复，可直接追问或重发本轮指令）` : [Y.interimText, `无法获取「${fe}」的回复：${F.error ?? "Orca 对话未完成。"}`].filter(Boolean).join(`

`),
        trace: {
          ...ke ? { activitySteps: ke } : {},
          thinkingSummary: ee ? _t : void 0,
          agentStatusDetail: F.agentStatusDetail ?? (ee ? "thinking" : F.status),
          completedAtMs: ee ? void 0 : Date.now()
        },
        toolCalls: F.toolCalls.length ? F.toolCalls.map(({ name: be, state: tt }, ot) => ({
          callId: `${_e}_${ot}`,
          toolName: be,
          argsPreview: "",
          outputSummary: tt,
          durationMs: 0,
          status: /fail|err|cancel|interrupt|reject|denied/i.test(tt) ? "failed" : /done|success|complete|finish/i.test(tt) ? "succeeded" : ee ? "running" : "interrupted"
        })) : void 0
      };
      if (F.status === "done") {
        const be = u.getCollaborationRoom().messages.find((Xi) => Xi.messageId === Ze), tt = be ? void 0 : u.findConvergedCollaborationMessage(Ze, _e), ot = be ?? tt, Ji = tt && !F.replyText?.trim() ? tt.content : qt.content ?? ot?.content, Ks = ot?.turnTrace ?? { turnId: _e, state: "done", toolCalls: [] };
        (!ot || !!be && !be?.turnTrace || await u.receiveChatActionReply({
          ...ot,
          messageId: Ze,
          content: Ji ?? ot.content,
          turnTrace: {
            ...Ks,
            ...qt.trace,
            turnId: _e,
            state: "done",
            toolCalls: qt.toolCalls ?? Ks.toolCalls
          }
        }, e.importActionLocalMedia, e.prepareChatMedia)) && P() && (ge === void 0 || Ne.current === ge) && r.delete(Ze);
      } else if (u.getCollaborationRoom().messages.some((be) => be.messageId === Ze))
        u.updateCollaborationMessageTurnState(Ze, ee ? "working" : "blocked", qt);
      else {
        const be = u.findConvergedCollaborationMessage(Ze, _e);
        be && be.turnTrace?.state !== "working" && r.delete(Ze);
      }
    }, M = (Y) => {
      if (!P() || C || ![...r.values()].some((q) => !q.blocked)) return;
      const F = Date.now() + Y;
      F >= R || (clearTimeout(S), R = F, S = setTimeout(() => {
        R = 1 / 0, U();
      }, Y));
    }, U = async () => {
      if (!(C || !P())) {
        C = !0;
        try {
          const Y = [...r.values()].filter((q) => q.blocked ? !1 : Date.now() < q.expiresAt ? !0 : ($(q, { ...q.target, status: "failed", error: "等待成员回复超时，请点击「重试」或开启新会话继续。", toolCalls: [] }, !0), !1)), F = (q) => r.has(`msg_orca_${q.turnTag}`);
          for (let q = 0; q < Y.length && P(); q += 5) {
            const ge = Y.slice(q, q + 5).filter(({ target: ee }) => F(ee));
            if (!ge.length) continue;
            const _e = Ne.current, fe = await s.call(e, { targets: ge.map(({ target: ee }) => ee) }).catch((ee) => ({
              ok: !1,
              error: ee instanceof Error ? ee.message : String(ee)
            }));
            if (!P() || Ne.current !== _e) return;
            for (const ee of ge) {
              if (!F(ee.target) || Ne.current !== _e) continue;
              const ke = fe.ok ? fe.replies.find((me) => me.requestId === ee.target.requestId && me.botId === ee.target.botId) : void 0;
              await $(
                ee,
                ke ?? {
                  ...ee.target,
                  status: "failed",
                  toolCalls: [],
                  error: fe.ok ? "Orca 未返回对应回执。" : fe.error
                },
                !fe.ok && "stale" in fe && fe.stale,
                _e
              );
            }
            if (fe.ok && P() && Ne.current === _e && (fe.relayStatus && Ht(fe.relayStatus), fe.relayedTargets?.length)) {
              const ee = Date.now(), ke = [];
              for (const me of fe.relayedTargets) {
                const _t = `msg_orca_${me.turnTag}`;
                r.has(_t) || (r.set(_t, {
                  target: me,
                  expiresAt: ee + to,
                  maxWallClockAt: ee + 60 * 6e4,
                  failures: 0,
                  blocked: !1
                }), ke.push({
                  messageId: _t,
                  senderType: "bot",
                  senderId: me.botId,
                  senderName: me.botName,
                  content: `已接力发送给「${me.botName}」，正在等待回复…`,
                  mentions: [],
                  routedToBotIds: [me.botId],
                  sourceCarrier: o,
                  turnTrace: {
                    turnId: me.turnTag,
                    state: "working",
                    toolCalls: [],
                    orcaChatId: me.chatId,
                    startedAtMs: ee,
                    ...me.environment ? { orcaChatEnvironment: me.environment } : {}
                  },
                  createdAtIso: new Date(ee).toISOString()
                }));
              }
              ke.length > 0 && (u.appendCollaborationMessages(ke, ae, !1), M(500));
            }
          }
        } finally {
          C = !1, M(1e3);
        }
      }
    };
    return Zt.current = M, M(500), () => {
      y = !0, clearTimeout(S), Zt.current = () => {
      };
    };
  }, [e, E.id, B.projectChatEpoch, u]);
  const Fi = k.useMemo(
    () => Ga({
      roomMode: pe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      orcaConnected: !!Me?.runtimeReachable,
      linkedBotCount: pe.length
    }),
    [pe.length, Me?.runtimeReachable]
  );
  k.useEffect(() => {
    e?.syncActiveSession && e.syncActiveSession({
      schemaVersion: 1,
      activeProjectPath: de,
      activeProjectRevision: E.revision,
      carrier: o === "orca-plugin" ? "orca_custom_editor" : "desktop_app",
      defaultResponderBotId: ve,
      linkedStudioBots: pe.map((s) => s.botId),
      permissionMode: E.permissionMode ?? "ask_before_generating",
      pendingNeedsMeIds: et.map((s) => s.decisionId),
      updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
    }).catch(() => {
    });
  }, [
    e,
    de,
    E.revision,
    o,
    ve,
    pe,
    E.permissionMode,
    et
  ]);
  const mt = () => {
    if (e?.discoverStudioBots) {
      Ge(!0), e.discoverStudioBots({
        forceRefresh: !0,
        activeProjectPath: de
      }).then((s) => {
        at.current = s.groupBindingSignature;
        const r = Array.isArray(s?.discoveredBots) ? s.discoveredBots : [];
        Je(s), Vt(r), fs(s?.probeDurationMs), u.syncDiscoveredStudioBots(r), Ce(
          `已完成三信号探测（${Math.round(s?.probeDurationMs ?? 0)}ms）：已绑定 ${s?.linkedCount ?? 0}，可加入 ${s?.capableUnboundCount ?? 0}，无关已折叠 ${s?.unrelatedHiddenCount ?? 0}。`
        );
      }).finally(() => {
        Ge(!1);
      });
      return;
    }
    No();
  }, Ui = (s, r, y) => {
    const S = ae.find((R) => R.botId === s)?.displayName ?? s;
    if (e?.authorizeStudioBot) {
      e.authorizeStudioBot({
        botId: s,
        displayName: S,
        projectPath: de,
        action: r,
        attachVideoStudioMcp: y
      }).then((R) => {
        ze(null), Pe(R.ok ? "success" : "error"), Ce(R.messageZh), R.ok && mt();
      });
      return;
    }
    Vt(
      (R) => R.map((P) => {
        if (P.botId !== s) return P;
        const $ = r === "bind", M = $ && (P.signals.hasVideoStudioMcp || !!y);
        return {
          ...P,
          linkState: $ ? M ? "linked_ready" : "needs_mcp_setup" : P.signals.hasVideoStudioMcp || P.signals.installedOvsSkills.length > 0 || P.signals.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden",
          signals: {
            ...P.signals,
            hasVideoStudioMcp: M,
            explicitProjectBinding: $
          }
        };
      })
    ), ze(null), Pe("success"), Ce(
      r === "bind" ? `已将「${S}」加入当前工程协作绑定。` : `已将「${S}」移出当前工程协作绑定。`
    );
  }, Es = () => {
    const s = ae.filter(
      (R) => R.origin === "orca_real_bot"
    );
    if (s.length === 0) return [];
    const r = s.filter((R) => R.linkState !== "unrelated_hidden"), y = s.filter((R) => R.linkState === "unrelated_hidden"), C = (R) => ({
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
    }), S = [];
    return r.length > 0 && S.push({
      groupId: "orca-studio-capable-bundle",
      name: "VideoStudio 协作编队（已发现真实 Bots）",
      groupKind: "custom_bots",
      sourceMode: Ue,
      replyMode: "default_lead",
      isVideoStudioCapable: !0,
      members: r.map(C)
    }), y.length > 0 && S.push({
      groupId: "orca-other-bots-bundle",
      name: "其他项目 Orca Bots（默认折叠）",
      groupKind: "custom_bots",
      sourceMode: Ue,
      replyMode: "mentions_only",
      isVideoStudioCapable: !1,
      members: y.map(C)
    }), S;
  }, ws = () => {
    if (e?.detectTeamProvisioningMode || e?.listExistingOrcaGroups) {
      ns(!0), we(null), Promise.all([
        e.detectTeamProvisioningMode ? e.detectTeamProvisioningMode() : Promise.resolve(Ue),
        e.listExistingOrcaGroups ? e.listExistingOrcaGroups() : Promise.resolve([])
      ]).then(([s, r]) => {
        lo(s), ss(
          r.length > 0 ? r : Es()
        );
      }).catch((s) => {
        we(
          s instanceof Error ? s.message : "探测 Orca 群列表失败"
        );
      }).finally(() => {
        ns(!1);
      });
      return;
    }
    I || ss(Es());
  }, Eo = (s) => {
    Un(s), we(null), Ee(null), ts(!0), ws();
  }, Gi = (s) => {
    if (we(null), e?.importOrcaGroupToProject) {
      it(!0), e.importOrcaGroupToProject({
        ...s,
        projectPath: de
      }).then((M) => {
        jt(M), go(M.groupName), De("success"), Ee(
          M.messageZh ?? `已成功接入并绑定团队「${M.groupName}」。`
        ), M.defaultResponderBotId && u.setDefaultResponderBotId(M.defaultResponderBotId, {
          roomMode: "orca_linked_group",
          linkedBotIds: M.linkedBotIds
        }), mt();
      }).catch((M) => {
        we(
          M instanceof Error ? M.message : "接入团队失败"
        );
      }).finally(() => {
        it(!1);
      });
      return;
    }
    const r = os.find((M) => M.groupId === s.groupId), y = [
      ...r?.members ?? [],
      ...ae.filter((M) => M.origin === "orca_real_bot").map((M) => ({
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
    ], C = new Map(y.map((M) => [M.botId, M])), S = s.memberBotIds && s.memberBotIds.length > 0 ? s.memberBotIds.map((M) => C.get(M)).filter((M) => !!M) : r?.members ?? [];
    if (S.length === 0) {
      we("请至少勾选一位 Bot 成员后再接入本工程。");
      return;
    }
    const R = S.find((M) => M.botId === s.defaultResponderBotId) ?? S[0], P = s.groupName ?? r?.name ?? "Orca 协作群", $ = S.map((M) => M.displayName);
    go(P), R && u.setDefaultResponderBotId(R.botId, {
      roomMode: "orca_linked_group",
      linkedBotIds: S.map((M) => M.botId)
    }), jt({
      ok: !0,
      mode: "direct_bind",
      cardPoppedInOrca: !1,
      modeUsed: Ue,
      groupName: P,
      linkedBotIds: S.map((M) => M.botId),
      defaultResponderBotId: R?.botId ?? null,
      memberStatuses: S.map((M, U) => ({
        roleKey: `group-member-${U + 1}`,
        requestedName: M.displayName,
        displayName: M.displayName,
        botId: M.botId,
        state: M.hasVideoStudioMcp ? "ready_linked" : "created_missing_mcp",
        isDefaultLead: M.botId === R?.botId,
        hasVideoStudioMcp: M.hasVideoStudioMcp
      })),
      ...Ue === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ys(
          P,
          $,
          de
        )
      } : {},
      messageZh: `已接入团队「${P}」（共 ${S.length} 位成员：${$.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    }), De("success"), Ee(
      `已接入团队「${P}」（共 ${S.length} 位成员：${$.join("、")}），默认负责人已设为「${R?.displayName ?? "默认负责人"}」。`
    );
  }, Ns = async (s) => {
    jt(s), lo(s.modeUsed), go(s.groupName);
    const r = s.linkedBotIds.length, y = s.memberStatuses.length > 0 && r === s.memberStatuses.length;
    if (s.cardPoppedInOrca === !0 || y) {
      ho(!1), De("success"), Ee(
        s.messageZh ?? `团队「${s.groupName}」全部 ${r} 位成员已创建并绑定当前工程。`
      ), s.linkedBotIds.length > 0 && mt();
      return;
    }
    const C = s.botPromptText ?? s.guidedGroupSetupPayload?.starterPromptZh ?? null;
    (C ? await gt(C) : !1) ? (ho(!1), e?.openOrcaApp ? (await e.openOrcaApp()).ok ? (De("info"), Ee(
      s.targetHintZh ?? s.messageZh ?? Qt
    )) : (De("warning"), Ee(
      "已复制建队指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡"
    )) : (De("info"), Ee(
      s.targetHintZh ?? s.messageZh ?? Qt
    ))) : (ho(!0), De("warning"), Ee(
      "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
    )), s.linkedBotIds.length > 0 && mt();
  }, Hi = (s) => {
    if (we(null), e?.provisionTeamFromTemplate) {
      it(!0), e.provisionTeamFromTemplate({
        ...s,
        projectPath: de
      }).then((U) => Ns(U)).catch((U) => {
        we(
          U instanceof Error ? U.message : "生成建队指令失败"
        );
      }).finally(() => {
        it(!1);
      });
      return;
    }
    const r = Va(s.templateId);
    if (!r) return;
    const y = s.selectedRoleKeys && s.selectedRoleKeys.length > 0 ? r.members.filter((U) => s.selectedRoleKeys.includes(U.roleKey)) : r.members, C = s.groupName?.trim() || r.defaultGroupName, S = y.map((U, Y) => {
      const F = s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName;
      return {
        roleKey: U.roleKey,
        requestedName: F,
        displayName: F,
        state: "awaiting_bot_chat_handoff",
        isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : Y === 0,
        hasVideoStudioMcp: !1
      };
    }), R = y.map((U, Y) => ({
      name: s.memberNameOverrides?.[U.roleKey]?.trim() || U.defaultName,
      purpose: U.purposeOneLine,
      isDefaultLead: s.defaultLeadRoleKey ? U.roleKey === s.defaultLeadRoleKey : Y === 0
    })), P = Ka({
      groupName: C,
      members: R,
      ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
    }), $ = R.map(
      (U) => za({
        name: U.name,
        purpose: U.purpose,
        ...s.worktreeSelector ? { worktreeSelector: s.worktreeSelector } : {}
      })
    ), M = {
      ok: !0,
      mode: "bot_chat_handoff",
      cardPoppedInOrca: !1,
      botPromptText: P,
      targetHintZh: Qt,
      offerCommands: $,
      modeUsed: Ue,
      groupName: C,
      linkedBotIds: [],
      defaultResponderBotId: null,
      memberStatuses: S,
      ...Ue === "safe_bridge_guided" ? {
        guidedGroupSetupPayload: Ys(
          C,
          S.map((U) => U.displayName),
          de
        )
      } : {},
      messageZh: Qt
    };
    Ns(M);
  }, Zi = (s) => {
    if (we(null), e?.refreshTemplateProvisioningStatus) {
      it(!0), e.refreshTemplateProvisioningStatus({
        ...s,
        projectPath: de
      }).then((r) => {
        jt(r), lo(r.modeUsed);
        const y = r.memberStatuses.filter(
          (C) => C.state === "ready_linked"
        ).length;
        De(y > 0 ? "success" : "info"), Ee(
          r.messageZh ?? `已刷新：当前已就绪 ${y} / ${r.memberStatuses.length}。`
        ), r.linkedBotIds.length > 0 && mt();
      }).catch((r) => {
        we(
          r instanceof Error ? r.message : "刷新绑定状态失败"
        );
      }).finally(() => {
        it(!1);
      });
      return;
    }
    De("info"), Ee(
      "已刷新：请先在 Orca 中完成原生创建确认卡，再点击「已完成创建 · 刷新并绑定」。"
    );
  }, Vi = (s, r) => {
    const y = async (C) => {
      if (!C.ok) {
        ze(C.botPromptText || null), Pe("error"), Ce(C.messageZh);
        return;
      }
      if (C.cardPoppedInOrca === !0) {
        mo(!1), ze(null), Pe("success"), Ce(C.messageZh);
        return;
      }
      if (ze(C.botPromptText), !await gt(C.botPromptText)) {
        mo(!0), Pe("warning"), Ce(
          "自动复制未能写入系统剪贴板，已为你展开下方指令，请选中后按 Cmd+C 手动复制"
        );
        return;
      }
      if (mo(!1), e?.openOrcaApp && !(await e.openOrcaApp()).ok) {
        Pe("warning"), Ce(
          `已复制创建指令（未能自动唤起 Orca，请手动切换到 Orca）：请粘贴发送给任意 Orca Bot，Orca 将弹出「${s}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`
        );
        return;
      }
      Pe("info"), Ce(C.targetHintZh);
    };
    if (e?.proposeNewStudioBot) {
      e.proposeNewStudioBot({ name: s, purpose: r }).then((C) => y(C)).catch((C) => {
        ze(null), Pe("error"), Ce(
          C instanceof Error ? C.message : "生成创建指令失败，请检查名称和职责内容。"
        );
      });
      return;
    }
    try {
      const C = Ha({ name: s, purpose: r }), S = Za(s);
      y({
        ok: !0,
        cardPoppedInOrca: !1,
        botPromptText: C,
        targetHintZh: S,
        messageZh: S
      });
    } catch (C) {
      ze(null), Pe("error"), Ce(
        C instanceof Error ? C.message : "生成创建指令失败，请检查名称和职责内容。"
      );
    }
  }, Os = (s) => {
    u.setDefaultResponderBotId(s, {
      roomMode: pe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
      linkedBotIds: pe.map((y) => y.botId)
    }), Vt(
      (y) => y.map((C) => ({ ...C, isDefaultLead: C.botId === s }))
    );
    const r = ae.find((y) => y.botId === s);
    Q(
      `已将「${r?.displayName ?? s}」设为默认负责人，未 @ 点名时将自动由其接单汇总。`
    );
  }, wo = async (s) => {
    let r = "请安装本机 Orca 桌面端和视频协同插件。";
    try {
      if (e?.continueInOrca)
        r = (await e.continueInOrca({
          projectPath: de ?? E.orcaConnection?.boundProjectPath ?? null,
          ...s
        })).messageZh;
      else if (e?.openOrcaApp) {
        const y = await e.openOrcaApp();
        r = y.ok ? "已打开 Orca 桌面端。" : y.error ?? "无法打开 Orca 桌面端。";
      }
    } catch (y) {
      r = `无法打开 Orca：${y instanceof Error ? y.message : String(y)}`;
    }
    return ti(r), r;
  }, $s = (s, r) => {
    if (!Gt || zo(s) || r && r.length > 0) return !1;
    const y = [
      ...ae,
      ...nt(ve)
    ].flatMap(
      (C) => [C.botId, C.displayName, C.displayName.replace(/\s+/g, ""), C.alias, C.mentionHandle].filter((S) => !!S).map((S) => S.trim().replace(/^@/, "").toLowerCase())
    );
    return qa(s, y).length === 0;
  }, Ds = L === "zh-CN" ? "当前已开启「仅 @ 点名触发」模式：请使用 @ 点名成员，或点击左下角「回复」切换默认接单成员。" : "Mentions-only mode is active: please @ mention a member or switch the Replies picker.", xt = async (s, r) => {
    if ($s(r.content, r.explicitMentions)) {
      te(Ds);
      return;
    }
    const y = xe.current, C = () => xe.current === y && u.isCurrentChatSession(E.id, B.projectChatEpoch);
    if (!C()) return;
    ls(({ [s]: R, ...P }) => P);
    let S;
    try {
      const R = E.tracks.flatMap((M) => M.clips), P = r.rotateOnModelChange ?? ri, $ = await e?.sendRoomMessage?.({
        ...r,
        sourceCarrier: o,
        requireOrca: !0,
        ...Re && !r.environmentId ? { environmentId: Re } : {},
        ...ht && !P && !r.preferredSessionId && Fe ? {
          preferredSessionId: ht,
          preferredSessionBotId: Fe
        } : {},
        ...je && !r.agentId ? { agentId: je } : {},
        ...We && !r.modelId ? { modelId: We } : {},
        ...St && !r.effort ? { effort: St } : {},
        ...P ? { rotateOnModelChange: !0 } : {},
        projectContext: {
          name: E.name.slice(0, 256),
          width: E.settings.width,
          height: E.settings.height,
          fps: E.settings.fps,
          clipCount: R.length,
          durationSec: R.reduce((M, U) => Math.max(
            M,
            yt(U.timelineStart) + yt(U.sourceRange.duration)
          ), 0),
          defaultResponderBotId: Gt ? void 0 : ve ?? void 0,
          liveProject: E
        }
      });
      if (!C()) return;
      if (P && $?.ok && lt(!1), $?.dispatchedTargets?.length) {
        const M = Date.now();
        Ut((U) => {
          const Y = { ...U };
          for (const F of $.dispatchedTargets)
            F.botId && F.chatId && (Y[F.botId] = F.chatId);
          return Y;
        });
        for (const U of $.dispatchedTargets)
          y.set(`msg_orca_${U.turnTag}`, {
            target: U,
            expiresAt: M + to,
            maxWallClockAt: M + 60 * 6e4,
            failures: 0,
            blocked: !1
          });
        u.appendCollaborationMessages($.dispatchedTargets.map((U) => ({
          messageId: `msg_orca_${U.turnTag}`,
          senderType: "bot",
          senderId: U.botId,
          senderName: U.botName,
          content: `已发送给「${U.botName}」，正在等待真实回复…`,
          mentions: [],
          routedToBotIds: [U.botId],
          sourceCarrier: o,
          turnTrace: {
            turnId: U.turnTag,
            state: "working",
            toolCalls: [],
            orcaChatId: U.chatId,
            startedAtMs: Date.now(),
            orcaChatEnvironment: U.environment
          },
          createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
        })), ae, !1), Zt.current(500);
      }
      $?.failedTargets?.length ? S = {
        error: $.error || $.messageZh,
        errorCode: $.errorCode,
        recoverableActions: $.recoverableActions,
        botIds: $.failedTargets.map(({ botId: M }) => M)
      } : !$?.ok || !$.messageId ? S = {
        error: $?.error ?? $?.messageZh ?? "当前工作台无法发送 Orca 消息。",
        errorCode: $?.errorCode,
        recoverableActions: $?.recoverableActions
      } : $.dispatchedTargets?.length || (S = { messageId: $.messageId });
    } catch (R) {
      S = { error: R instanceof Error ? R.message : String(R), botIds: r.explicitMentions };
    }
    if (S && C()) {
      const R = S;
      ls((P) => ({ ...P, [s]: R }));
    }
  }, Ki = async () => {
    Ne.current += 1;
    const s = Ne.current;
    for (const [r] of xe.current)
      u.updateCollaborationMessageTurnState(r, "interrupted", {
        recordHistory: !1
      });
    if (xe.current.clear(), Ht(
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
        ...Co?.activeChainId ? { rootUserMessageId: Co.activeChainId } : {}
      }).catch(() => {
      });
      r?.relayStatus && Ne.current === s && u.isCurrentChatSession(E.id, B.projectChatEpoch) && Ht(r.relayStatus);
    }
    Q("已停止团队协作，后续接力已取消。");
  }, js = k.useRef(/* @__PURE__ */ new Set()), Ls = E.name && E.name.trim() && E.name.trim() !== "未命名工程" ? E.name.trim().toLowerCase().slice(0, 48) : "commercial-video", Tt = async (s) => {
    te(null);
    const r = zo(s.content);
    if (r === "/handoff-orca") {
      await wo();
      return;
    }
    if ($s(s.content)) {
      te(Ds);
      return;
    }
    const y = `${E.id}:${B.projectChatEpoch}`, C = E.tracks.every(($) => $.clips.length === 0), S = Ao.messages.length > 0;
    let R = s.content;
    if (!oo(r) && C && !S && !js.current.has(y) && (js.current.add(y), e?.manageAestheticSim))
      try {
        const $ = await e.manageAestheticSim({
          action: "query",
          scopeTag: Ls,
          limit: 5
        });
        if (!u.isCurrentChatSession(E.id, B.projectChatEpoch))
          return;
        if ($.ok && $.rules.length > 0) {
          const M = dr($.rules);
          M && !R.includes("[OVS-Aesthetic-SIM]") && (R = `${M}

${R}`);
        }
      } catch {
      }
    if (!oo(r) && pe.length > 0) {
      const $ = `msg_u_${crypto.randomUUID()}`;
      u.appendCollaborationMessages([{
        messageId: $,
        senderType: "user",
        senderId: "creator-local",
        senderName: "创作者",
        content: s.content.trim() || "（已附加素材文件）",
        attachments: s.attachments ? [...s.attachments] : void 0,
        mentions: [],
        routedToBotIds: [],
        sourceCarrier: o,
        createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
      }], ae, !1), await xt($, { ...s, content: R });
      return;
    }
    const P = u.dispatchCollaborationRoomTurn(
      {
        content: s.content,
        attachments: s.attachments,
        sourceCarrier: o
      },
      nt(ve)
    );
    if (!P.ok) {
      te(P.messageZh);
      return;
    }
    oo(r) && Q(P.summaryZh), P.linkedPatchId && Le(P.linkedPatchId);
  }, No = () => {
    if (!e?.probeOrcaHost) {
      Je(Zo);
      return;
    }
    Ge(!0), e.probeOrcaHost().then((s) => {
      Je(s), u.setOrcaConnection({
        hostMode: e.hostKind,
        orcaRuntimeDetected: s.runtimeReachable
      });
    }).finally(() => {
      Ge(!1);
    });
  }, Fs = () => {
    e?.openOrcaApp && e.openOrcaApp().then((s) => {
      s.ok && No();
    });
  }, Oo = async () => {
    const s = de ?? u.getSnapshot().project.orcaConnection?.boundProjectPath ?? null;
    if (e?.bindAndWatchProjectFile) {
      const r = await e.bindAndWatchProjectFile(
        u.getSnapshot().project,
        s
      );
      return r.ok && r.filePath ? (Xe(r.filePath), u.setOrcaConnection({
        hostMode: e.hostKind,
        boundProjectPath: r.filePath,
        liveSyncPhase: "watching"
      }), pt(`已绑定 Live Sync：${r.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(r.filePath).then((y) => {
        u.setGitHubBinding(y);
      }).catch(() => {
      }), r.filePath) : null;
    }
    return s;
  }, zi = async () => {
    Wt(!0), Ye(null);
    try {
      const s = await Oo();
      if (!s)
        return Ye(
          "已取消保存。请先选择一个独立工程文件夹保存工程，再进行 GitHub 版本同步。"
        ), null;
      const r = s.split(/[/\\]/).pop() ?? s;
      return Ye(
        `已保存到独立工程目录（${r}），现在可以初始化备份或绑定/创建 GitHub 仓库。`
      ), s;
    } catch (s) {
      return Ye(ro(s)), null;
    } finally {
      Wt(!1);
    }
  }, Us = () => {
    e?.openProjectFile && e.openProjectFile().then((s) => {
      s && (u.applyExternalProjectDocument(s.project), u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: s.filePath, liveSyncPhase: "watching" }), Xe(s.filePath), pt(`已打开：${s.filePath.split(/[/\\]/).pop()}`), e.inspectGitHubBinding && e.inspectGitHubBinding(s.filePath).then((r) => {
        u.setGitHubBinding(r);
      }));
    });
  }, Gs = (s = !1) => {
    e?.saveProjectFile && e.saveProjectFile(u.getSnapshot().project, de, s).then((r) => {
      r.ok && r.filePath && (r.filePath !== de && u.setOrcaConnection({ hostMode: "desktop-electron", boundProjectPath: r.filePath, liveSyncPhase: "watching" }), Xe(r.filePath), pt(`已保存：${r.filePath.split(/[/\\]/).pop()}`));
    });
  }, Wi = (s) => {
    ks(!0), te(null), u.runFourBotDemoPipeline({ templateId: s }).then((r) => {
      const y = (/* @__PURE__ */ new Date()).toISOString(), C = {
        messageId: `msg_demo_${Date.now()}`,
        senderType: "bot",
        senderId: "director-bot",
        senderName: Be["director-bot"].displayNameZh,
        content: r.messageZh,
        mentions: [],
        routedToBotIds: [...r.activeBotRoles],
        sourceCarrier: o,
        ...r.patchIds[0] ? { linkedProposalId: r.patchIds[0] } : {},
        createdAtIso: y
      };
      u.appendCollaborationMessages([C], ae), Q(
        `${r.messageZh}（耗时 ${(r.elapsedMs / 1e3).toFixed(2)}s）`
      ), r.patchIds[0] && Le(r.patchIds[0]);
    }).finally(() => {
      ks(!1);
    });
  }, qi = (s, r) => {
    Wt(!0), Ye(null), Rc({
      action: s,
      options: r,
      store: u,
      hostAdapter: e,
      boundProjectPath: de,
      bindProject: Oo
    }).then((y) => {
      Ye(y.statusMessage);
    }).catch((y) => {
      Ye(ro(y));
    }).finally(() => {
      Wt(!1);
    });
  }, Hs = (s) => {
    te(null);
    const r = u.acceptBotPatch(s);
    if (!r.ok) {
      te(r.error ?? "采纳提案失败");
      return;
    }
    qe === s && Le(null), Q("已采纳 Bot 提案，可随时按 Cmd+Z 撤销。");
  }, Mt = async (s, r, y) => {
    if (!$e.current.has(s.decisionId)) {
      if (te(null), s.providerBudgetRequest) {
        const C = s.providerBudgetRequest;
        if (r.actionType === "cancel") {
          const S = e?.rejectUniversalProviderBudget;
          $e.current.add(s.decisionId), Dt(new Set($e.current));
          try {
            S && await Promise.resolve(S({ decisionId: s.decisionId })).catch(
              () => {
              }
            );
          } finally {
            $e.current.delete(s.decisionId), Dt(new Set($e.current)), u.removePendingNeedsMeCard(s.decisionId), Q(
              L === "zh-CN" ? "已取消本次外部模型调用。" : "Cancelled external model invocation."
            );
          }
          return;
        }
        if (r.actionType === "approve_plan" || r.actionType === "raise_cap") {
          const S = r.payload?.maxBudgetCeilingUsd, R = typeof S == "number" && Number.isFinite(S) && S > 0 ? S : C.recommendedCeilingUsd;
          if (!e?.approveUniversalProviderBudget) {
            te(
              L === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
            );
            return;
          }
          $e.current.add(s.decisionId), Dt(new Set($e.current));
          try {
            const P = await e.approveUniversalProviderBudget({
              projectId: C.projectId,
              providerId: C.providerId,
              modelId: C.modelId,
              inputSha256: C.inputSha256,
              maxBudgetCeilingUsd: R,
              decisionId: s.decisionId
            });
            if (!P.ok) {
              te(P.messageZh);
              return;
            }
            u.removePendingNeedsMeCard(s.decisionId), Q(
              L === "zh-CN" ? `已授权 ${C.modelId} 单次上限 $${P.maxBudgetCeilingUsd.toFixed(2)}（授权凭证已签发）。` : `Approved ${C.modelId} up to $${P.maxBudgetCeilingUsd.toFixed(2)} (token issued).`
            );
            const $ = pe.find((U) => U.botId === ve) ?? pe[0], M = Gt && $ ? `@${$.displayName} ` : "";
            Tt({
              content: `${M}已批准 ${C.modelId} 单次预算上限 $${P.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${P.approvalToken} 继续执行。`,
              deliveryMode: "steer_now"
            });
          } catch (P) {
            te(
              P instanceof Error ? P.message : L === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
            );
          } finally {
            $e.current.delete(s.decisionId), Dt(new Set($e.current));
          }
          return;
        }
        return;
      }
      if (r.actionType === "apply_conflict_candidate" && s.conflictId) {
        const C = typeof r.payload?.candidateId == "string" ? r.payload.candidateId : void 0, S = u.resolveConflict({
          conflictId: s.conflictId,
          executionMode: "manual_apply",
          expectedRevision: u.getSnapshot().project.revision,
          actor: "human-workbench",
          chosenCandidateId: C
        });
        S.ok ? (Qe(null), Q(
          `已采纳冲突方案（${S.auditRecord.scoreDeltaSummary}），可随时点「一键撤销」或 Cmd+Z 恢复。`
        )) : te(S.messageZh);
        return;
      }
      if (r.actionType === "approve_plan" || r.actionType === "downgrade_local" || r.actionType === "raise_cap" || r.actionType === "cancel") {
        const C = typeof r.payload?.timelineProposalId == "string" ? r.payload.timelineProposalId : null;
        if (C) {
          if (r.actionType === "cancel")
            u.rejectTimelineEditProposal(C), Q("已取消本次时间线提案，原镜头保持不变。");
          else if (r.actionType === "approve_plan") {
            const R = u.applyTimelineEditProposal(C, {
              actor: "human-workbench",
              needsMeApproved: !0,
              approvedDecisionId: s.decisionId
            });
            R.ok ? Q("已应用时间线提案，可随时按 Cmd+Z 撤销。") : te(R.messageZh);
          } else {
            const R = u.applyTimelineEditProposal(C, {
              actor: "human-workbench",
              needsMeApproved: !1
            });
            R.ok ? Q("已应用时间线提案，可随时按 Cmd+Z 撤销。") : te(R.messageZh);
          }
          return;
        }
        const S = u.getSnapshot().activeExecutionPlan;
        if (S && (!s.planId || S.planId === s.planId)) {
          const R = typeof r.payload?.runCostCapUsd == "number" ? r.payload.runCostCapUsd : void 0, P = u.approveExecutionPlan({
            plan: S,
            action: r.actionType,
            ...y ? { stepOverrides: y } : {},
            ...R !== void 0 ? { raisedRunCostCapUsd: R } : {}
          });
          if (!P.ok) {
            te(P.messageZh);
            return;
          }
          if (P.cancelled) {
            Q(P.messageZh);
            return;
          }
          Oi();
          return;
        }
        if (r.payload?.redoBots) {
          u.dismissNeedsMeCard(s.decisionId), Q("已通知 Bots 按质检要求重新生成候选方案。");
          return;
        }
        u.dismissNeedsMeCard(s.decisionId), Q("已按你的选择处理待决策项。");
      }
    }
  }, Zs = (s, r) => {
    const y = r.trim();
    if (!y) return;
    if (y.includes("本地") || y.includes("免费") || y.includes("0")) {
      const S = s.options.find((R) => R.actionType === "downgrade_local");
      if (S) {
        Mt(s, S);
        return;
      }
    }
    if (y.includes("取消") || y.includes("停止") || y.includes("保留")) {
      const S = s.options.find((R) => R.actionType === "cancel");
      if (S) {
        Mt(s, S);
        return;
      }
    }
    const C = s.options.find((S) => S.recommended) ?? s.options[0];
    C && (Mt(s, C), Q(`已收到自由回复「${y}」，按推荐路径继续执行。`));
  }, Vs = (s) => {
    const r = u.rollbackConflictResolution({
      auditId: s,
      expectedRevision: u.getSnapshot().project.revision,
      actor: "human-workbench"
    });
    if (!r.ok) {
      te(r.messageZh);
      return;
    }
    te(null), Q(
      `已一键撤销合并（耗时 ${r.elapsedMs}ms），原有时间线与 ${r.restoredProposalIds.length} 条 Bot 提案已完整恢复。`
    );
  }, Qi = async (s, r) => {
    let y = r?.overlayAssets;
    if (s === "local-render" && !y && e?.captureOverlayAssets) {
      const S = u.getSnapshot().project, R = u.exportProvider.createDefaultLocalRenderSpec(S, r?.localRender);
      y = await e.captureOverlayAssets(S, R, {
        outputDir: r?.outputDir ?? ".work/renders"
      }).catch(() => ({}));
    }
    u.planExport(s, { ...r, overlayAssets: y });
    const C = u.getSnapshot().lastExportPreview;
    if (e && C) {
      const S = typeof TextEncoder < "u" ? new TextEncoder() : null;
      await e.saveExportArtifact({
        suggestedName: s === "local-render" ? `${C.fileName}.txt` : C.fileName,
        mimeType: C.mimeType,
        ...S ? { bytes: S.encode(C.content) } : {}
      });
    }
  }, gt = async (s) => {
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
  return /* @__PURE__ */ re.jsxs(
    "div",
    {
      ref: z,
      className: `workbench-root aio-workbench-root ${D.embedBotChat ? "" : "ovs-carrier-orca-plugin"}`,
      style: p.layoutStyle,
      "data-theme": ne,
      "data-locale": L,
      "data-host-kind": e?.hostKind ?? "web-standalone",
      "data-carrier-mode": o,
      "data-embed-bot-chat": String(D.embedBotChat),
      "data-resizing": String(p.isResizing),
      "data-expanded-zone": p.expandedZone,
      "data-testid": "workbench-app-root",
      children: [
        /* @__PURE__ */ re.jsx(
          qr,
          {
            projectName: E.name,
            locale: L,
            carrierMode: o,
            linkedGroupLabel: as ?? (pe.length > 0 ? `Orca 协作群 · ${pe.length} 位 Bot` : "Orca 原生协作群"),
            defaultResponderName: Li?.displayName ?? null,
            splitCompareOpen: Oe,
            pluginProposalsOpen: V,
            orcaConnection: E.orcaConnection,
            orcaHostProbe: Me,
            activeBotCount: ji,
            pendingProposalCount: Pt.length,
            pendingNeedsMeCount: et.length,
            githubBinding: E.githubBinding,
            orcaPopoverOpen: w,
            githubPopoverOpen: Z,
            systemPopoverOpen: ie,
            onRenameProject: (s) => u.renameProject(s),
            onToggleOrcaPopover: () => {
              oe(!1), G(!1), H((s) => !s);
            },
            onToggleGitHubPopover: () => {
              oe(!1), G(!1), W((s) => !s);
            },
            onToggleSplitCompare: () => Te((s) => !s),
            onTogglePluginProposals: () => {
              oe(!1), G((s) => !s);
            },
            onOpenExportModal: () => {
              vs("otio"), Po(!0);
            },
            onToggleLocale: () => se((s) => s === "zh-CN" ? "en-US" : "zh-CN"),
            onToggleSystemPopover: () => {
              H(!1), W(!1), G(!1), oe((s) => !s);
            }
          }
        ),
        !D.embedBotChat && /* @__PURE__ */ re.jsx(
          er,
          {
            open: V,
            locale: L,
            pendingPatches: Pt,
            pendingNeedsMeCards: et,
            activeExecutionPlan: B.activeExecutionPlan,
            conflictSessions: Ms,
            autoApprovePolicy: E.autoApprovePolicy,
            conflictAuditLog: _s,
            rolledBackAuditIds: E.rolledBackAuditIds ?? [],
            activeComparePatchId: Oe ? Bo?.patchId ?? null : null,
            activeCompareCandidateId: Oe ? kt?.candidateId ?? null : null,
            pendingNeedsMeDecisionIds: is,
            onClose: () => G(!1),
            onAcceptPatch: Hs,
            onRejectPatch: (s) => {
              u.rejectBotPatch(s), qe === s && Le(null);
            },
            onToggleComparePatch: (s) => {
              Qe(null), Oe && qe === s ? Te(!1) : (Le(s), Te(!0));
            },
            onSelectNeedsMeOption: Mt,
            onFreeformNeedsMeReply: Zs,
            onToggleSplitCompareCandidate: (s, r) => {
              Oe && kt?.candidateId === s ? (Te(!1), Qe(null)) : (Le(null), Qe({ candidateId: s, patch: r }), Te(!0));
            },
            onToggleAutoApprovePolicy: (s) => {
              u.updateAutoApprovePolicy({
                mode: s ? "authorized_bot_auto" : "manual_only",
                allowedArbiterBotIds: s ? ["director-bot"] : []
              });
            },
            onRollbackConflictAudit: Vs
          }
        ),
        /* @__PURE__ */ re.jsx(
          tr,
          {
            open: w,
            locale: L,
            projectName: E.name,
            orcaHostProbe: Me,
            orcaConnection: E.orcaConnection,
            orcaGroupTitle: rs,
            discoveredBots: ae,
            boundProjectPath: de,
            probing: Ps,
            onClose: () => H(!1),
            onRecheckHost: No,
            onOpenOrcaApp: wo,
            onImportTeam: () => {
              H(!1), Eo("import-group");
            },
            onBindAndWatchProject: Oo,
            onCopyText: gt
          }
        ),
        /* @__PURE__ */ re.jsx(
          or,
          {
            open: Z,
            locale: L,
            githubBinding: E.githubBinding,
            boundProjectPath: e?.isAutomaticLiveProjectPath?.(de) ? null : de,
            busy: Ai,
            statusMessage: Ei,
            onClose: () => W(!1),
            onBindProject: e?.bindAndWatchProjectFile ? zi : void 0,
            onRunAction: qi
          }
        ),
        /* @__PURE__ */ re.jsx(
          sr,
          {
            open: ie,
            locale: L,
            revision: E.revision,
            invariantsValid: B.invariants.valid,
            boundProjectPath: de,
            diagnostics: Mi,
            statusNote: Bi,
            onClose: () => oe(!1),
            onOpenProjectFile: e?.openProjectFile ? Us : void 0,
            onNewProject: e?.newProject ? () => {
              e.newProject().then((s) => {
                zt(!1), Cs(void 0), To({}), Te(!1), Q(null), te(null), Xe(s.orcaConnection?.boundProjectPath ?? null), pt("已新建工程"), u.applyExternalProjectDocument(s);
              }).catch((s) => {
                pt(s instanceof Error ? s.message : String(s));
              });
            } : void 0,
            onSaveProjectFile: e?.saveProjectFile ? () => Gs() : void 0,
            onSaveProjectFileAs: e?.saveProjectFile ? () => Gs(!0) : void 0,
            onOpenModelSettings: () => Kt(!0)
          }
        ),
        /* @__PURE__ */ re.jsxs(
          "div",
          {
            className: `aio-main-stage ${D.embedBotChat ? "" : "aio-main-stage-full-canvas"}`,
            "data-testid": "aio-main-stage",
            children: [
              D.embedBotChat && /* @__PURE__ */ re.jsx(
                Qr,
                {
                  canUndoChatActions: (s) => u.canUndoChatActions(s),
                  onUndoChatActions: (s) => {
                    u.undoChatActions(s);
                  },
                  onAdoptChatActions: (s) => {
                    u.adoptChatActions(s, e?.importActionLocalMedia, e?.prepareChatMedia);
                  },
                  onConfirmChatMedia: (s, r, y) => {
                    u.confirmChatMedia(
                      s,
                      r,
                      y,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia
                    );
                  },
                  onConfirmAllChatMedia: (s, r) => {
                    u.confirmAllChatMedia(
                      s,
                      r,
                      e?.confirmChatMedia,
                      e?.prepareChatMedia,
                      e?.probeChatMedia,
                      e?.importActionLocalMedia
                    );
                  },
                  teamLiveStatus: B.teamLiveStatus,
                  locale: L,
                  demoBusy: Ri,
                  demoStatusMessage: xi,
                  pendingPatches: Pt,
                  takeProposals: B.botProposals.filter((s) => s.takeId !== "take_hero_runway_02"),
                  activeComparePatchId: Oe ? Bo?.patchId ?? null : null,
                  activeCompareCandidateId: Oe ? kt?.candidateId ?? null : null,
                  guardrailMessage: Ti,
                  permissionMode: E.permissionMode,
                  budgetGuard: E.budgetGuard,
                  costLedger: E.costLedger,
                  activeExecutionPlan: B.activeExecutionPlan,
                  pendingNeedsMeCards: et,
                  conflictSessions: Ms,
                  autoApprovePolicy: E.autoApprovePolicy,
                  conflictAuditLog: _s,
                  rolledBackAuditIds: E.rolledBackAuditIds,
                  roomTitle: as,
                  orcaGroupTitle: rs,
                  roomMode: pe.length > 0 ? "orca_linked_group" : "local_builtin_studio",
                  orcaConnected: !!Me?.runtimeReachable,
                  discoveredBots: ae,
                  defaultResponderBotId: ve,
                  roomMessages: Ao.messages,
                  harnessManifest: Fi,
                  continueInOrcaNote: ei,
                  orcaDispatchFeedback: fo,
                  projectName: E.name,
                  environments: oi,
                  activeEnvironmentId: Re,
                  onSelectEnvironment: (s) => {
                    ni(s), rt(null), ct(null);
                  },
                  installedEngines: vo,
                  loadingEngines: ii,
                  engineModels: yo,
                  loadingModels: ai,
                  selectedAgentId: je,
                  selectedModelId: We,
                  selectedEffort: St,
                  onSelectEngine: (s) => {
                    Io(s), rt(null), ct(null), ht && lt(!0);
                  },
                  onSelectModel: (s, r) => {
                    rt(s), r && ct(r), ht && lt(!0);
                  },
                  onSelectEffort: (s) => {
                    ct(s), ht && lt(!0);
                  },
                  memberSessions: ci,
                  activeSessionId: ht,
                  loadingSessions: di,
                  onOpenSessionsPopover: () => {
                    const s = ve ?? pe[0]?.botId;
                    !s || !e?.listMemberSessions || (ps(!0), e.listMemberSessions({ environmentId: Re, memberId: s }).then((r) => Ft(r)).catch(() => Ft([])).finally(() => ps(!1)));
                  },
                  onSelectSession: (s) => {
                    Fe && Ut((r) => ({
                      ...r,
                      [Fe]: s
                    })), lt(!1);
                  },
                  onCreateNewSession: () => {
                    const s = Fe;
                    !s || !e?.ensureMemberSession || e.ensureMemberSession({
                      environmentId: Re,
                      memberId: s,
                      ...je ? { agentId: je } : {},
                      ...We ? { modelId: We } : {},
                      ...St ? { effort: St } : {},
                      rotateOnModelChange: !0,
                      forceNewSession: !0
                    }).then((r) => {
                      r.ok ? (Ut((y) => ({
                        ...y,
                        [s]: r.session.sessionId
                      })), Ft((y) => [r.session, ...y]), lt(!1), Q(`已为成员开启新对话：${r.session.title}`)) : te(r.error);
                    });
                  },
                  onRenameSession: (s, r) => {
                    e?.renameMemberSession && e.renameMemberSession({
                      environmentId: Re,
                      sessionId: s,
                      title: r
                    }).then((y) => {
                      y.ok && Ft(
                        (C) => C.map((S) => S.sessionId === s ? { ...S, title: y.title } : S)
                      );
                    });
                  },
                  mentionOnlyMode: Gt,
                  onToggleMentionOnlyMode: (s) => ui(s),
                  onSteerNowMessage: (s) => {
                    Tt({ ...s, deliveryMode: "steer_now" });
                  },
                  onResolveRuntimeApproval: async (s) => {
                    if (!e?.resolveRuntimeApproval) return;
                    const r = await e.resolveRuntimeApproval(s);
                    return Q(r.messageZh), r;
                  },
                  onRecoverFailedMessage: (s, r) => {
                    const y = fo[s.messageId], C = y && "error" in y ? y.botIds : void 0;
                    if (r.kind === "cold_launch")
                      Ut((S) => {
                        const R = { ...S };
                        for (const P of C ?? (Fe ? [Fe] : []))
                          delete R[P];
                        return R;
                      }), xt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: C,
                        rotateOnModelChange: !0
                      });
                    else if (r.kind === "switch_fallback_model") {
                      const S = yo.find((P) => P.modelId !== We) ?? yo[0], R = vo.find((P) => P.agentId !== je) ?? vo[0];
                      S && rt(S.modelId), R && Io(R.agentId), xt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: C,
                        agentId: r.agentId ?? R?.agentId,
                        modelId: r.modelId ?? S?.modelId,
                        rotateOnModelChange: !0
                      });
                    } else
                      xt(s.messageId, {
                        content: s.content,
                        attachments: s.attachments,
                        explicitMentions: C
                      });
                  },
                  onOpenRoleSoulEditor: (s, r) => {
                    ms(s ?? ve ?? null), hs(r ?? "soul"), So(!0);
                  },
                  queuedFollowUps: gi,
                  nativeFollowUp: pe.length > 0 && !!e?.sendRoomMessage,
                  onSetDefaultResponderBotId: Os,
                  onOpenManageBotsDrawer: () => ue(!0),
                  onOpenImportOrcaGroupWizard: () => Eo("import-group"),
                  onOpenCreateTeamTemplateWizard: () => Eo("create-template"),
                  onContinueInOrca: wo,
                  canRetryOrcaReply: (s) => !!xe.current.get(s)?.blocked,
                  onRetryOrcaReply: (s) => {
                    const r = xe.current.get(s);
                    if (!r?.blocked) return;
                    r.blocked = !1, r.failures = 0;
                    const y = Date.now();
                    r.expiresAt = y + to, r.maxWallClockAt = Math.max(r.maxWallClockAt, y + 30 * 6e4), u.updateCollaborationMessageTurnState(s, "working", {
                      recordHistory: !1,
                      content: r.interimText ?? `正在重新获取「${r.target.botName}」的回复…`,
                      trace: { agentStatusDetail: "thinking", completedAtMs: void 0 }
                    }), Zt.current(0);
                  },
                  onRetryOrcaDispatch: (s) => {
                    const r = fo[s.messageId];
                    r && "error" in r && xt(s.messageId, {
                      content: s.content,
                      attachments: s.attachments,
                      explicitMentions: r.botIds
                    });
                  },
                  onPickAttachments: e?.pickChatAttachments,
                  onDropAttachments: e?.dropChatAttachments,
                  onSendRoomMessage: Tt,
                  hostAdapter: e,
                  disableProviderNeedsMeSubscription: !0,
                  pendingNeedsMeDecisionIds: is,
                  onUpsertNeedsMeCard: Vn,
                  onDismissNeedsMeCard: Kn,
                  onInterruptTurn: (s) => {
                    const r = xe.current.delete(s);
                    u.updateCollaborationMessageTurnState(s, "interrupted", { recordHistory: !r }), Q(r ? "已停止获取此轮回复，可修改指令后重新发送或开启新会话。" : "已中断当前轮次执行，可修改指令或派发新任务。");
                  },
                  onQueueFollowUp: (s) => {
                    fi((r) => [...r, s]), Q(`已加入追问队列：${s}`);
                  },
                  onRunFourBotDemo: Wi,
                  onSendInstruction: (s) => void Tt({ content: s }),
                  defaultAestheticScopeTag: Ls,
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
                    }), !r.ok) || await Tt({
                      content: `[品味纠偏] ${s.directive}（已沉淀团队经验，请按此标准局部返修）`
                    }), r;
                  },
                  onDirectExportFromAesthetic: () => {
                    vs("local-render"), Po(!0);
                  },
                  onAcceptPatch: Hs,
                  onRetryPatch: (s) => {
                    u.retryBotPatch(s);
                  },
                  onRejectPatch: (s) => {
                    u.rejectBotPatch(s), qe === s && Le(null);
                  },
                  onToggleComparePatch: (s) => {
                    Qe(null), Oe && qe === s ? Te(!1) : (Le(s), Te(!0));
                  },
                  onPromoteTakeProposal: (s, r) => {
                    u.promoteTake(s, r);
                  },
                  onChangePermissionMode: (s) => {
                    u.setExecutionPermissionMode(s), Q({
                      plan_only: "已切换为「仅计划」",
                      ask_before_generating: "已切换为「生成前先询问（默认）」：付费步骤将先展示预估成本。",
                      auto_execute: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。",
                      generate_without_asking: "已切换为「全自动连续执行」：预算上限与重试熔断实时守护中。"
                    }[s]);
                  },
                  onUpdateBudgetCap: (s, r) => {
                    const y = E.budgetGuard?.cycleCostCapUsd ?? 20, C = Math.max(y, r);
                    u.updateBudgetGuard({
                      runCostCapUsd: s,
                      projectCostCapUsd: r,
                      cycleCostCapUsd: C
                    }), Q(
                      `已更新预算护栏：单次上限 $${s.toFixed(2)} / 工程总上限 $${r.toFixed(2)} / 周期上限 $${C.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoCostApproval: () => {
                    te(null);
                    const s = u.runDemoCostApprovalScenario();
                    Q(
                      `已完成增量内容指纹对比（${s.fingerprintDiffMs}ms）：3 步复用缓存 $0.00，仅 1 步精修预估 $${s.proposal.totalEstimatedCostUsd.toFixed(2)}。`
                    );
                  },
                  onTriggerDemoConflict: () => {
                    te(null);
                    const s = u.runDemoMultiBotConflictScenario();
                    Q(
                      `多 Bot 冲突已自动合成融合方案并完成 4 维评分（${s.elapsedMs}ms），可点击「分屏对比」或一键采纳。`
                    );
                  },
                  onTriggerDemoBudgetCap: () => {
                    te(null), u.runDemoBudgetCapCircuitBreakerScenario().then((s) => {
                      s && Q(s.messageZh);
                    });
                  },
                  onSelectNeedsMeOption: Mt,
                  onFreeformNeedsMeReply: Zs,
                  onToggleSplitCompareCandidate: (s, r) => {
                    Oe && kt?.candidateId === s ? (Te(!1), Qe(null)) : (Le(null), Qe({ candidateId: s, patch: r }), Te(!0));
                  },
                  onToggleAutoApprovePolicy: (s) => {
                    u.updateAutoApprovePolicy({
                      mode: s ? "authorized_bot_auto" : "manual_only",
                      allowedArbiterBotIds: s ? ["director-bot"] : []
                    });
                  },
                  onRollbackConflictAudit: Vs,
                  shotRoutingPreview: bi,
                  onOpenModelSettings: () => Kt(!0),
                  virtualGroupRelayStatus: Co,
                  onStopTeamCollaboration: () => {
                    Ki();
                  },
                  onTriggerShotRoutingPreview: () => {
                    te(null);
                    const s = u.previewShotModelRouting(!0);
                    yi(s);
                    const r = s.filter(
                      (C) => C.chosenChannel === "local_motion_graphic_ae"
                    ).length, y = s.reduce(
                      (C, S) => C + S.estimatedCostUsd,
                      0
                    );
                    Q(
                      `智能选模完成：${r} 个镜头使用本地动效 $0.00，${s.length - r} 个镜头选用已勾选的 fal 模型（预估 $${y.toFixed(2)}）。${s.some((C) => C.pricingUnknown) ? "报价未知的模型已跳过。" : ""}`
                    );
                  }
                }
              ),
              D.embedBotChat && p.expandedZone === "none" && /* @__PURE__ */ re.jsx(
                Uo,
                {
                  testId: "splitter-left-hub",
                  orientation: "vertical",
                  ariaLabel: L === "zh-CN" ? "拖动调整左侧协作区宽度（双击还原默认）" : "Resize left Bots hub width (double-click to reset)",
                  value: p.leftHubWidth,
                  min: p.bounds.leftMin,
                  max: p.bounds.leftMax,
                  onResizeStart: () => p.setIsResizing(!0),
                  onResize: p.setLeftHubWidth,
                  onResizeEnd: () => p.setIsResizing(!1),
                  onReset: p.resetLeftHubWidth
                }
              ),
              /* @__PURE__ */ re.jsx(
                Jr,
                {
                  locale: L,
                  embedBotChat: D.embedBotChat,
                  project: E,
                  activeClip: wi,
                  auditioning: !!Mo,
                  activeGraph: Rs,
                  playbackUrls: Pi,
                  resolveMediaPlaybackUrl: e?.resolveMediaPlaybackUrl,
                  projectFilePath: de,
                  luts: E.luts,
                  playhead: E.playhead,
                  isPlaying: Ro,
                  canUndo: B.canUndo,
                  canRedo: B.canRedo,
                  cursorsHidden: dt,
                  splitCompareOpen: Oe,
                  splitPositionPct: Ci,
                  comparePatch: Bo,
                  isExpanded: p.expandedZone === "preview",
                  onToggleExpand: p.toggleExpandPreview,
                  onImportMedia: e?.importMediaFiles ? (s) => void xs(s) : void 0,
                  onOpenProject: e?.openProjectFile ? Us : void 0,
                  onGenerateFirstShot: () => {
                    p.restoreExpandedZone(), he(!0), A((s) => s + 1);
                  },
                  onTogglePlay: () => zt((s) => !s),
                  onUndo: () => u.undo(),
                  onRedo: () => u.redo(),
                  onToggleCursorsHidden: () => Si((s) => !s),
                  onToggleSplitCompare: () => Te((s) => !s),
                  onChangeSplitPosition: ki
                }
              ),
              J && p.expandedZone === "none" && /* @__PURE__ */ re.jsx(
                Uo,
                {
                  testId: "splitter-right-drawer",
                  orientation: "vertical",
                  reverseDelta: !0,
                  ariaLabel: L === "zh-CN" ? "拖动调整右侧检查器宽度（双击还原默认）" : "Resize right inspector width (double-click to reset)",
                  value: p.rightDrawerWidth,
                  min: p.bounds.rightMin,
                  max: p.bounds.rightMax,
                  onResizeStart: () => p.setIsResizing(!0),
                  onResize: p.setRightDrawerWidth,
                  onResizeEnd: () => p.setIsResizing(!1),
                  onReset: p.resetRightDrawerWidth
                }
              ),
              /* @__PURE__ */ re.jsx(
                nr,
                {
                  generationCard: /* @__PURE__ */ re.jsx(
                    Xr,
                    {
                      project: E,
                      clip: He,
                      focusPrompt: ye,
                      queueAvailable: !!e?.falRunQueue,
                      ready: xo,
                      quote: e?.falQuote,
                      run: Ni,
                      adopt: (s) => {
                        const r = u.adoptFalTake(s);
                        return r && zt(!1), r;
                      },
                      audition: (s, r) => {
                        zt(!1), Cs({ clipId: s, takeId: r }), u.selectClip(s);
                        const y = Nt(u.getSnapshot().project);
                        y && u.scrubPlayhead(y.timelineStart);
                      },
                      openSettings: () => Kt(!0)
                    }
                  ),
                  locale: L,
                  connectedMemberCount: pe.filter((s) => !s.paused).length,
                  open: J,
                  project: E,
                  activeClip: He,
                  activeGraph: Rs,
                  luts: E.luts,
                  onToggleOpen: () => he((s) => !s),
                  onUpdateColorGrade: (s, r, y) => u.updateColorGrade(s, r, y),
                  onUpdateLut3d: (s, r, y, C) => u.updateLut3d(s, r, y, C),
                  onUpdateAudioMix: (s, r, y) => {
                    const C = E.tracks.filter((S) => S.kind === "audio").map((S) => S.id);
                    u.updateAudioMixSpec(s, {
                      ducking: {
                        enabled: r,
                        attenuationDb: y,
                        bgmTrackIds: C
                      }
                    });
                  },
                  onSnapCutsToBeats: () => {
                    u.snapCutsToBeats({ redetect: !0 });
                  },
                  onApplyMotionTemplate: (s, r) => {
                    u.renderAeMotionLayer(s, r);
                  },
                  onSetClipTransition: (s, r, y) => {
                    u.setClipTransition(s, r, y);
                  },
                  onApplyCommercialMotion: (s, r, y) => {
                    u.applyCommercialMotionTemplate(s, r, y);
                  },
                  onClearCommercialMotion: (s) => {
                    u.clearCommercialMotionTemplate(s);
                  },
                  onApplyMotion3D: (s, r) => {
                    u.applyMotion3DScene(s, r);
                  },
                  onClearMotion3D: (s) => {
                    u.clearMotion3DScene(s);
                  },
                  onApplyProgrammaticMotion: (s, r, y) => {
                    u.applyProgrammaticMotionTemplate(s, r, y);
                  },
                  onClearProgrammaticMotion: (s) => {
                    u.clearProgrammaticMotionTemplate(s);
                  },
                  manimProbe: Xn,
                  onApplyMathExplainer: (s, r) => {
                    u.applyMathExplainerScene(s, r);
                  },
                  onClearMathExplainer: (s) => {
                    u.clearMathExplainerScene(s);
                  },
                  onUpdateSubtitleCue: (s, r, y) => {
                    u.upsertSubtitleCue(s, r, y);
                  }
                }
              )
            ]
          }
        ),
        p.expandedZone === "none" && /* @__PURE__ */ re.jsx(
          Uo,
          {
            testId: "splitter-timeline-height",
            orientation: "horizontal",
            reverseDelta: !0,
            ariaLabel: L === "zh-CN" ? "拖动调整底部时间轴高度（双击还原默认）" : "Resize bottom timeline height (double-click to reset)",
            value: p.timelineHeight,
            min: p.bounds.timelineMin,
            max: p.bounds.timelineMax,
            onResizeStart: () => p.setIsResizing(!0),
            onResize: p.setTimelineHeight,
            onResizeEnd: () => p.setIsResizing(!1),
            onReset: p.resetTimelineHeight
          }
        ),
        /* @__PURE__ */ re.jsx(
          Yr,
          {
            onImportMedia: e?.importMediaFiles ? () => void xs() : void 0,
            importingMedia: ys,
            locale: L,
            project: E,
            tracks: E.tracks,
            playhead: E.playhead,
            selectedClipId: E.selectedClipId ?? null,
            botPresence: Rt,
            botActions: $i,
            choreoEnteringTargets: B.choreoEnteringTargets,
            canUndo: B.canUndo,
            canRedo: B.canRedo,
            lastTimelineError: B.lastTimelineError,
            nowMs: _o,
            trackDensity: p.trackDensity,
            onChangeTrackDensity: p.setTrackDensity,
            isExpanded: p.expandedZone === "timeline",
            onToggleExpand: p.toggleExpandTimeline,
            onSelectClip: (s) => u.selectClip(s),
            onScrubPlayhead: (s) => u.scrubPlayhead(s),
            onSplitAtPlayhead: (s) => u.splitClipAtPlayhead(s),
            onSplitClipAtFrame: (s, r) => u.splitClipAtFrame(s, r),
            onMoveClip: (s, r, y) => u.moveClip(s, r, y),
            onTrimClip: (s, r, y) => u.trimClip(s, r, y),
            onRippleDeleteClip: (s) => u.rippleDeleteClip(s),
            onCloseTrackGaps: (s) => u.closeTrackGaps(s),
            onSnapCutsToBeats: () => {
              u.snapCutsToBeats({ redetect: !0 });
            },
            onToggleTrackSolo: (s) => u.toggleTrackSolo(s),
            onToggleTrackMute: (s) => u.toggleTrackMute(s),
            onToggleTrackLock: (s) => u.toggleTrackLock(s),
            onAddVideoTrack: () => {
              u.addVideoTrack();
            },
            onAddAudioTrack: () => {
              u.addAudioTrack();
            },
            onInsertMediaClip: (s, r) => {
              u.insertMediaClip(s, r);
            },
            onUpsertSubtitleCue: (s, r, y) => {
              u.upsertSubtitleCue(s, r, y);
            },
            onUndo: () => u.undo(),
            onRedo: () => u.redo(),
            onBeginTimelineTransaction: () => u.beginHumanTimelineTransaction(),
            onEndTimelineTransaction: () => {
              u.endHumanTimelineTransaction();
            }
          }
        ),
        /* @__PURE__ */ re.jsx(
          ec,
          {
            presence: Rt,
            containerRef: z,
            hidden: dt,
            nowMs: _o
          }
        ),
        /* @__PURE__ */ re.jsx(
          ir,
          {
            hostAdapter: e,
            project: E,
            open: ko,
            initialFormat: Ii,
            manifests: E.exportManifests,
            captureOverlayAssets: e?.captureOverlayAssets,
            provider: u.exportProvider,
            onClose: () => Po(!1),
            onPlanExport: Qi
          }
        ),
        /* @__PURE__ */ re.jsx(
          ar,
          {
            open: Ct,
            locale: L,
            modelPoolConfig: E.modelPoolConfig,
            budgetGuard: E.budgetGuard,
            costLedger: E.costLedger,
            cycleSpentUsd: E.cycleSpentUsd,
            onClose: () => Kt(!1),
            onUpdateModelPool: (s) => {
              const r = u.updateModelPoolConfig(s);
              Q(
                `已更新模型池配置：共勾选 ${r.enabledModelIds.length} 个云端模型（本地动效 / AE $0.00 锁定常开）。`
              );
            },
            onUpdateBudgetGuard: (s) => {
              const r = u.updateBudgetGuard(s);
              Q(
                `已保存三档额度上限：单次 $${r.runCostCapUsd.toFixed(2)} / 工程 $${r.projectCostCapUsd.toFixed(2)} / 周期 $${r.cycleCostCapUsd.toFixed(2)}。`
              );
            },
            onListVaultSecrets: e?.hostKind === "desktop-electron" ? e.listVaultSecrets : void 0,
            onSearchFalModels: e?.searchFalModels,
            onProbeExternalCodeVideoEngines: e?.probeExternalCodeVideoEngines,
            onCopyText: gt,
            onUpsertVaultSecret: e?.hostKind === "desktop-electron" ? e.upsertVaultSecret : void 0,
            onDeleteVaultSecret: e?.deleteVaultSecret,
            onVerifyVaultSecret: e?.verifyVaultSecret,
            onOpenOrcaDiagnostics: e?.openOrcaApp ? Fs : void 0
          }
        ),
        D.embedBotChat && /* @__PURE__ */ re.jsx(
          rr,
          {
            open: le,
            locale: L,
            discoveredBots: ae,
            defaultResponderBotId: ve,
            probeDurationMs: vi,
            refreshing: Ps,
            statusMessage: Se,
            statusTone: Ae,
            handoffPromptText: Ln,
            autoExpandPrompt: Qn,
            onClose: () => ue(!1),
            onRefresh: mt,
            onAuthorizeBot: Ui,
            onSetDefaultLead: Os,
            onProposeNewBot: Vi,
            onCopyPrompt: gt,
            onOpenRoleSoulEditor: (s, r) => {
              ue(!1), ms(s ?? ve ?? null), hs(r ?? "soul"), So(!0);
            }
          }
        ),
        D.embedBotChat && /* @__PURE__ */ re.jsx(
          cr,
          {
            open: pi,
            locale: L,
            initialTab: hi,
            bots: ae.filter((s) => s.origin === "orca_real_bot"),
            activeBotId: mi ?? ve,
            environmentId: Re,
            onClose: () => So(!1),
            onReadLocalBotSoul: e?.readLocalBotSoul,
            onSaveLocalBotSoul: e?.saveLocalBotSoul,
            onMutateBotTools: e?.mutateBotTools,
            onCreateClientHostedTeam: e?.createClientHostedTeam
          }
        ),
        D.embedBotChat && /* @__PURE__ */ re.jsx(
          lr,
          {
            open: co,
            initialTab: Fn,
            locale: L,
            provisioningMode: Ue,
            existingGroups: os,
            discoveredBots: ae,
            loadingGroups: Gn,
            busy: Hn,
            provisioningResult: uo,
            statusMessage: zn,
            statusTone: Wn,
            errorMessage: Jn,
            autoExpandPrompt: qn,
            onClose: () => ts(!1),
            onRefreshGroups: ws,
            onImportGroup: Gi,
            onProvisionTemplate: Hi,
            onRefreshTemplateStatus: Zi,
            onCopyGuidedSetup: gt,
            onOpenOrcaApp: Fs
          }
        )
      ]
    }
  );
}
const wc = Object.freeze({
  coreRepo: "IcestoneTech/video-studio-core",
  coreCommit: "c50292efeb93e34d5105b4b655342c8b395a8903",
  packageName: "@ovs/workbench-ui",
  coreSchemaVersion: Qa
});
function Nc(h, e) {
  const o = Yi.createRoot(h);
  return o.render(zs.createElement(In, e)), {
    rerender(t) {
      o.render(zs.createElement(In, t));
    },
    unmount() {
      o.unmount();
    }
  };
}
export {
  Dc as ALL_IN_ONE_BANNED_JARGON_TOKENS,
  jc as ActiveStudioSessionPointerSchema,
  Zl as AestheticScoreBadge,
  Nl as AestheticTasteFeedbackPopover,
  Lc as BANNED_TEAM_JARGON_TOKENS,
  Be as BOT_ROLE_DEFAULTS,
  Fc as BUILTIN_DIRECTOR_SKILL_IDS,
  Uc as BUILTIN_LOCAL_PERSPECTIVE_BOTS,
  ga as BotActionEventSchema,
  Gc as BotDrivenParameterPatchSchema,
  ma as BotPresenceStateSchema,
  Hc as BuiltinDirectorSkillIdSchema,
  Zc as CLIP_TRANSITION_PRESET_IDS,
  $l as COMMERCIAL_MOTION_TEMPLATES,
  Dl as COMMERCIAL_MOTION_TEMPLATE_IDS,
  Vc as ClipTransitionPresetIdSchema,
  kn as ClipTransitionSchema,
  Kc as CollaborationRoomStateSchema,
  _n as CommercialMotionBaseParamsSchema,
  Mn as CommercialMotionTemplateIdSchema,
  zc as DEFAULT_FAL_MODEL_CATALOG,
  Ko as DEFAULT_MODEL_POOL_SELECTION_CONFIG,
  Wc as DEFAULT_POSTPROCESSING_STACK,
  qc as DIRECTOR_SKILLS_CATALOG,
  Qc as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Jc as DirectorSkillCatalogEntrySchema,
  Xc as DirectorSkillUpstreamSourceSchema,
  va as GitHubBindingStateSchema,
  Yc as GitHubBotActionRequestSchema,
  el as MATH_EXPLAINER_TEMPLATES,
  tl as MATH_EXPLAINER_TEMPLATE_IDS,
  ol as MIT_GL_TRANSITION_MANIFEST,
  jl as MOTION_3D_PRESETS,
  sl as MOTION_3D_PRESET_IDS,
  la as MathExplainerSceneSchema,
  ta as Motion3DPresetIdSchema,
  Sn as Motion3DSceneSchema,
  ec as MultiBotCursorLayer,
  Oa as NeedsMeDecisionCardSchema,
  Ua as ORCA_PLUGIN_INSTALL_COMMAND,
  Qa as OVS_CORE_SCHEMA_VERSION,
  nl as OrcaBotServerInfoSchema,
  il as OrcaHostProbeResultSchema,
  al as OrcaHostProbeResultV2Schema,
  rl as PRESET_VIDEO_TEAM_TEMPLATES,
  Ll as PROGRAMMATIC_MOTION_TEMPLATES,
  cl as PROGRAMMATIC_MOTION_TEMPLATE_IDS,
  ll as PluginSidebarCockpitStateSchema,
  dl as PostprocessingStackSchema,
  ua as ProgrammaticMotionParamsSchema,
  ul as ProgrammaticMotionSceneSchema,
  da as ProgrammaticMotionTemplateIdSchema,
  ft as ProjectDocumentSchema,
  pl as ProposeNewStudioBotResultSchema,
  hl as StudioBotCapabilityRecordSchema,
  ml as StudioCarrierModeSchema,
  gl as StudioHostCapabilitiesSchema,
  Qt as TEAM_CREATION_HANDOFF_HINT_ZH,
  fl as TeamProvisioningError,
  vl as TeamProvisioningResultSchema,
  wc as VENDOR_PROVENANCE,
  Vl as VisualTreatmentCard,
  In as WorkbenchApp,
  Pc as WorkbenchStore,
  ha as applyConfirmedBotPatchToProject,
  Sa as applyTimelineEditProposalInProject,
  bl as assertSafeCliBotRef,
  Ys as buildGuidedGroupSetupPayload,
  yl as buildMultiBotCollabPrompt,
  za as buildSanitizedOfferCommand,
  Ha as buildSingleBotCreationPromptZh,
  Za as buildSingleBotCreationTargetHintZh,
  Ka as buildTeamCreationBotPromptZh,
  Il as classifyStudioBotLinkState,
  nt as createBuiltinLocalPerspectiveBots,
  Ke as createDefaultCollaborationRoomState,
  Ga as createDefaultHarnessManifest,
  Sl as createDefaultPostprocessingStack,
  Cl as createInitialProject,
  X as createRationalTime,
  Fa as createStudioHostCapabilities,
  Ie as createTimeRange,
  pa as fromBridgeV1ApplyBotPatch,
  kl as fromBridgeV1GitHubSyncAction,
  Pl as getDirectorSkillById,
  Rl as getDirectorSkillsForRole,
  xl as getMitTransitionManifestEntry,
  Rr as getMotion3DPreset,
  Lr as getProgrammaticMotionTemplate,
  ya as inspectTimelineForProject,
  Wr as isBotPresenceActive,
  Tl as isBuiltinDirectorSkillId,
  Fl as listCommercialMotionTemplates,
  Ml as listMitTransitionPresets,
  Ul as listMotion3DPresets,
  Gl as listProgrammaticMotionTemplates,
  _l as matchExplicitDirectorSkillIdInText,
  Nc as mountWorkbenchUi,
  Ia as proposeTimelineEditInProject,
  Kl as resolveActiveClipTransitionAtPlayhead,
  zl as resolveClipCommercialMotion,
  ja as routeRoomMessage,
  Bl as sanitizeSafeCliBotRef,
  Al as searchOfflineFalModels,
  xa as selectModelForShot,
  El as toBridgeV1Snapshot,
  Ve as validateProjectInvariants
};
