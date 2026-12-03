/* Bundled offline from IcestoneTech/video-studio-core@eb211af5d9947ff3c0dde619d7c34da786564b94 (@ovs/workbench-ui) */
import { o as g, n as I, e as A, r as ee, s as n, u as fe, b as x, a as y, t as Ao, Z as J, l as O, d as Ke, c as xe } from "./zod-vendor.js";
const To = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
function Rt(e) {
  const t = [];
  for (let a = 0; a < e.length; a += 1) {
    let o = e.charCodeAt(a);
    if (o < 128)
      t.push(o);
    else if (o < 2048)
      t.push(192 | o >> 6, 128 | o & 63);
    else if (o >= 55296 && o <= 56319 && a + 1 < e.length && e.charCodeAt(a + 1) >= 56320 && e.charCodeAt(a + 1) <= 57343) {
      const r = e.charCodeAt(a + 1);
      a += 1, o = 65536 + (o - 55296 << 10 | r - 56320), t.push(
        240 | o >> 18,
        128 | o >> 12 & 63,
        128 | o >> 6 & 63,
        128 | o & 63
      );
    } else
      t.push(
        224 | o >> 12,
        128 | o >> 6 & 63,
        128 | o & 63
      );
  }
  return new Uint8Array(t);
}
function ce(e, t) {
  return e >>> t | e << 32 - t;
}
function lt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), a = e.length * 8 >>> 0, o = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(o);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(o - 8, t, !1), s.setUint32(o - 4, a, !1);
  let d = 1779033703, i = 3144134277, c = 1013904242, l = 2773480762, u = 1359893119, f = 2600822924, m = 528734635, h = 1541459225;
  const _ = new Uint32Array(64);
  for (let N = 0; N < o; N += 64) {
    for (let w = 0; w < 16; w += 1)
      _[w] = s.getUint32(N + w * 4, !1);
    for (let w = 16; w < 64; w += 1) {
      const te = ce(_[w - 15], 7) ^ ce(_[w - 15], 18) ^ _[w - 15] >>> 3, Z = ce(_[w - 2], 17) ^ ce(_[w - 2], 19) ^ _[w - 2] >>> 10;
      _[w] = _[w - 16] + te + _[w - 7] + Z >>> 0;
    }
    let p = d, E = i, b = c, T = l, $ = u, R = f, v = m, U = h;
    for (let w = 0; w < 64; w += 1) {
      const te = ce($, 6) ^ ce($, 11) ^ ce($, 25), Z = $ & R ^ ~$ & v, be = U + te + Z + To[w] + _[w] >>> 0, he = ce(p, 2) ^ ce(p, 13) ^ ce(p, 22), Ie = p & E ^ p & b ^ E & b, $e = he + Ie >>> 0;
      U = v, v = R, R = $, $ = T + be >>> 0, T = b, b = E, E = p, p = be + $e >>> 0;
    }
    d = d + p >>> 0, i = i + E >>> 0, c = c + b >>> 0, l = l + T >>> 0, u = u + $ >>> 0, f = f + R >>> 0, m = m + v >>> 0, h = h + U >>> 0;
  }
  const k = new Uint8Array(32), S = new DataView(k.buffer), C = [d, i, c, l, u, f, m, h];
  for (let N = 0; N < 8; N += 1)
    S.setUint32(N * 4, C[N], !1);
  return k;
}
function ha(e) {
  let t = "";
  for (let a = 0; a < e.length; a += 1)
    t += e[a].toString(16).padStart(2, "0");
  return t;
}
function oe(e) {
  return ha(lt(Rt(e)));
}
function Ro(e, t) {
  let o = Rt(e);
  o.length > 64 && (o = lt(o));
  const r = new Uint8Array(64);
  r.set(o);
  const s = new Uint8Array(64), d = new Uint8Array(64);
  for (let f = 0; f < 64; f += 1)
    s[f] = r[f] ^ 54, d[f] = r[f] ^ 92;
  const i = Rt(t), c = new Uint8Array(64 + i.length);
  c.set(s, 0), c.set(i, 64);
  const l = lt(c), u = new Uint8Array(64 + l.length);
  return u.set(d, 0), u.set(l, 64), ha(lt(u));
}
function pt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (o) => o === void 0 ? "null" : pt(o)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((o) => t[o] !== void 0).sort().map((o) => `${JSON.stringify(o)}:${pt(t[o])}`).join(",")}}`;
}
const Wt = Object.freeze({
  // Clips
  clip_hero: "主画面镜头",
  clip_hook: "开场特写镜头",
  clip_cta: "片尾品牌镜头",
  clip_bgm_01: "背景音乐轨",
  clip_sub_01: "主字幕轨",
  // Steps
  step_clip_01: "第 1 镜生成",
  step_clip_02: "第 2 镜生成",
  step_clip_03_hero: "第 3 镜主画面生成",
  step_audio_bgm: "背景音乐与混音",
  step_local_grade: "本地风格调色",
  step_auto_hero_1: "自动精修主画面（第 1 步）",
  step_auto_hero_2: "自动精修主画面（第 2 步）",
  node_execution_plan: "当前生成计划",
  // Bots
  "audio-beat-bot": "音频节拍 Bot",
  "visual-grade-bot": "视觉调色 Bot",
  "director-bot": "分镜导演 Bot",
  "edit-export-bot": "字幕导出 Bot",
  // Providers
  "kling-pro-hero": "Kling 2.0 电影级生成",
  "mcp:kling-2.0": "Kling 2.0 电影级生成",
  "kling-pro": "Kling 2.0 电影级生成",
  kling: "Kling 2.0 电影级生成",
  "veo-pro-hero": "Veo 电影级生成",
  "veo-pro": "Veo 电影级生成",
  veo: "Veo 电影级生成",
  runway: "Runway 视频生成",
  "ovs.local.zero-cost": "本地零成本引擎",
  "ovs.local.timeline": "本地零成本引擎",
  local_motion_graphic_ae: "本地动效 / AE 引擎 ($0.00)",
  fal: "fal 多模型云端引擎",
  builtin_baseline: "本地零成本引擎",
  "mcp.external.hero-video": "外部电影级生成引擎"
});
function Re(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => Re(i)).join(" + ");
  const a = t.startsWith("clip:") ? t.slice(5) : t, o = Wt[a] ?? Wt[a.toLowerCase()];
  if (o)
    return o;
  const r = /^clip_0*(\d+)$/i.exec(a);
  if (r)
    return `第 ${Number(r[1])} 镜`;
  const s = /^step_auto_hero_0*(\d+)$/i.exec(a);
  if (s)
    return `自动精修主画面（第 ${Number(s[1])} 步）`;
  const d = /^step_clip_0*(\d+)(?:_hero)?$/i.exec(a);
  if (d)
    return `第 ${Number(d[1])} 镜主画面生成`;
  if (/^mcp[:.]/i.test(a))
    return a.toLowerCase().includes("kling") ? "Kling 2.0 电影级生成" : a.toLowerCase().includes("veo") ? "Veo 电影级生成" : "外部精修引擎";
  if (/^ovs\.local\./i.test(a))
    return "本地零成本引擎";
  if (/^fal-ai\//i.test(a))
    return a.toLowerCase().includes("kling") ? "fal · Kling 2.0 电影级视频" : a.toLowerCase().includes("veo") ? "fal · Veo 3 商业主镜视频" : a.toLowerCase().includes("flux") ? "fal · FLUX 写实静帧" : "fal 云端模型";
  if (/^conf_/i.test(a))
    return "多 Bot 冲突片段";
  if (/^step_/i.test(a))
    return "精修生成步骤";
  if (/^clip_/i.test(a))
    return "时间线镜头";
  if (/^s_auto_(\d+)$/i.test(a)) {
    const i = /^s_auto_(\d+)$/i.exec(a);
    return `自动精修（第 ${Number(i[1])} 步）`;
  }
  if (/^s_hero_(\d+)$/i.test(a)) {
    const i = /^s_hero_(\d+)$/i.exec(a);
    return `主镜精修（第 ${Number(i[1])} 步）`;
  }
  return a;
}
const Be = 1e-6, Qe = Number.MAX_SAFE_INTEGER, H = g({
  value: I().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: I().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(Be, {
    message: `RationalTime.rate must be >= ${Be}`
  }).max(Qe, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), ne = g({
  startTime: H,
  duration: H.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), Eo = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function Ze(e) {
  return e < 0n ? -e : e;
}
function Ia(e, t) {
  let a = Ze(e), o = Ze(t);
  for (; o !== 0n; ) {
    const r = a % o;
    a = o, o = r;
  }
  return a === 0n ? 1n : a;
}
function xo(e, t) {
  return e === 0n || t === 0n ? 0n : Ze(e / Ia(e, t) * t);
}
function Ve(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = t < 0n ? -1n : 1n, o = e * a, r = Ze(t), s = Ia(o, r);
  return { num: o / s, den: r / s };
}
function se(e) {
  if (!Number.isFinite(e) || e < Be || e > Qe)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${Be}, ${Qe}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of Eo)
    if (Math.abs(e - l.approx) < 1e-6)
      return Ve(l.num, l.den);
  const t = e.toString().toLowerCase(), [a = "0", o = "0"] = t.split("e"), r = Number.parseInt(o, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", d = ""] = a.split("."), i = BigInt(s + d);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const c = r - d.length;
  return c >= 0 ? { num: i * 10n ** BigInt(c), den: 1n } : Ve(i, 10n ** BigInt(-c));
}
function Ue(e, t) {
  const a = Number(e);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return a;
}
function me(e) {
  H.parse(e);
  const t = se(e.rate);
  return Ve(BigInt(e.value) * t.den, t.num);
}
function M(e, t) {
  return H.parse({ value: e, rate: t });
}
function F(e, t) {
  return ne.parse({ startTime: e, duration: t });
}
function wt(e, t, a) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const o = e / t, r = e % t;
  if (r === 0n)
    return o;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return a === "floor" ? e < 0n ? o - 1n : o : a === "ceil" ? e > 0n ? o + 1n : o : Ze(r) * 2n >= t ? e >= 0n ? o + 1n : o - 1n : o;
}
function ga(e, t, a = "nearest") {
  H.parse(e);
  const o = se(t), r = se(e.rate);
  if (r.num === o.num && r.den === o.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * o.num * r.den, d = o.den * r.num, i = wt(s, d, a);
  return {
    value: Ue(i, "rescaleRationalTime"),
    rate: t
  };
}
function No(e, t) {
  const a = me(e), o = me(t), r = a.num * o.den, s = o.num * a.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function _a(e, t, a, o) {
  H.parse(e), H.parse(t);
  const r = se(e.rate), s = se(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const m = BigInt(e.value) + a * BigInt(t.value), h = {
      value: Ue(m, "combineRationalTimes"),
      rate: e.rate
    };
    return o === void 0 ? h : ga(h, o, "nearest");
  }
  const d = me(e), i = me(t), c = Ve(
    d.num * i.den + a * i.num * d.den,
    d.den * i.den
  );
  if (o !== void 0) {
    const m = se(o), h = c.num * m.num, _ = c.den * m.den, k = wt(h, _, "nearest");
    return {
      value: Ue(k, "combineRationalTimes(targetRate)"),
      rate: o
    };
  }
  const l = xo(r.num, s.num), u = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(u) && c.num * l % c.den === 0n) {
    const m = c.num * l / c.den;
    return {
      value: Ue(m, "combineRationalTimes(commonRate)"),
      rate: u
    };
  }
  const f = Number(c.den);
  if (Number.isSafeInteger(f) && f > 0)
    return {
      value: Ue(c.num, "combineRationalTimes(exactDen)"),
      rate: f
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${c.den.toString()}`
  );
}
function Ft(e, t, a) {
  return _a(e, t, 1n, a);
}
function Or(e, t, a) {
  return _a(e, t, -1n, a);
}
function Ge(e) {
  const t = me(e);
  return Number(t.num) / Number(t.den);
}
function pe(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const a = se(t), o = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, u = 10n ** BigInt(l), f = BigInt(i.replace(".", "")) * s;
    return Ve(f, u);
  })(), r = wt(o.num * a.num, o.den * a.den, "nearest");
  return {
    value: Ue(r, "secondsToRationalTime"),
    rate: t
  };
}
function ut(e) {
  return ne.parse(e), Ft(e.startTime, e.duration);
}
function Xt(e, t) {
  return Ve(e.num * t.den + t.num * e.den, e.den * t.den);
}
function Qt(e, t) {
  const a = e.num * t.den, o = t.num * e.den;
  return a < o ? -1 : a > o ? 1 : 0;
}
function Dt(e, t) {
  if (ne.parse(e), ne.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const a = me(e.startTime), o = Xt(a, me(e.duration)), r = me(t.startTime), s = Xt(r, me(t.duration));
  return Qt(a, s) < 0 && Qt(r, o) < 0;
}
function it(e) {
  return e.toString().padStart(2, "0");
}
function Pr(e) {
  H.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), a = e.value < 0, o = Ze(BigInt(e.value)), r = o % t, s = o / t, d = s % 60n, i = s / 60n, c = i % 60n, l = i / 60n;
  return `${a ? "-" : ""}${it(l)}:${it(c)}:${it(d)}:${it(r)}`;
}
const tt = A([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Mo = A([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), $o = A([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Oo = A([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), va = g({
  uri: n().min(1),
  kind: A(["video", "audio", "image", "generated", "missing"]),
  availableRange: ne.optional(),
  mimeType: n().min(1).optional(),
  metadata: ee(n(), fe()).optional()
}), Po = g({
  id: n().min(1),
  clipId: n().min(1),
  batchId: n().min(1).optional(),
  variantId: n().min(1).optional(),
  providerId: tt,
  label: n().min(1),
  status: $o,
  mediaRef: va,
  prompt: n().optional(),
  seed: I().int().optional(),
  score: I().min(0).max(1).optional(),
  createdAt: n().min(1)
}), Sa = g({
  id: n().min(1).default("beat_0"),
  time: H,
  strength: I().finite().min(0).max(1),
  barIndex: I().int().nonnegative().default(0),
  beatIndex: I().int().nonnegative().default(0),
  isDownbeat: x(),
  bpmEstimate: I().finite().positive().optional()
}), Uo = g({
  id: n().min(1),
  range: ne,
  text: n().min(1),
  speaker: n().min(1).optional(),
  style: g({
    position: A(["bottom", "top", "center"]).default("bottom"),
    color: n().default("#FFFFFF"),
    fontSize: I().positive().default(24)
  }).optional()
}), ba = g({
  id: n().min(1),
  name: n().min(1),
  kind: Oo,
  time: H,
  duration: H.optional(),
  color: n().optional(),
  note: n().optional(),
  beat: Sa.optional()
}), wo = g({
  id: n().min(1),
  name: n().min(1),
  sourceRange: ne,
  timelineStart: H,
  mediaRef: va,
  activeTakeId: n().min(1).nullable().optional(),
  takes: y(Po).default([]),
  nodeGraphId: n().min(1).nullable().optional(),
  markers: y(ba).default([]),
  subtitleCues: y(Uo).default([]),
  beatMarkers: y(Sa).default([]),
  enabled: x().default(!0),
  metadata: ee(n(), fe()).optional()
}), ka = g({
  id: n().min(1),
  name: n().min(1),
  kind: Mo,
  clips: y(wo).default([]),
  markers: y(ba).default([]),
  muted: x().default(!1),
  solo: x().default(!1),
  locked: x().default(!1),
  metadata: ee(n(), fe()).optional()
}), Fo = A([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Do = A([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Lo = g({
  id: n().min(1),
  batchId: n().min(1),
  providerId: tt,
  modelName: n().min(1),
  status: Fo,
  seed: I().int().optional(),
  costEstimateUsd: I().nonnegative().optional(),
  latencyMs: I().nonnegative().optional(),
  assetUri: n().min(1).optional(),
  thumbnailUri: n().min(1).optional(),
  error: n().optional(),
  createdAt: n().min(1),
  completedAt: n().min(1).optional()
}), Ur = g({
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: A(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: I().positive(),
  fps: I().positive().default(24),
  seed: I().int().optional(),
  referenceImageUri: n().min(1).optional(),
  providerOptions: ee(n(), fe()).optional()
}), Bo = g({
  id: n().min(1),
  projectId: n().min(1),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: A(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: I().positive(),
  providers: y(tt).min(1),
  variants: y(Lo).default([]),
  status: Do,
  createdAt: n().min(1)
});
g({
  maxDurationSeconds: I().positive(),
  supportsImageToVideo: x(),
  supportsNegativePrompt: x(),
  supportsSeed: x(),
  maxConcurrentJobs: I().int().positive()
});
const Ye = Ao([I(), I(), I()]), Lt = g({
  lift: Ye.default([0, 0, 0]),
  gamma: Ye.default([1, 1, 1]),
  gain: Ye.default([1, 1, 1]),
  exposure: I().min(-6).max(6).default(0),
  contrast: I().min(0).max(3).default(1),
  saturation: I().min(0).max(3).default(1),
  temperature: I().min(-100).max(100).default(0),
  tint: I().min(-100).max(100).default(0),
  highlights: I().min(-1).max(1).default(0),
  shadows: I().min(-1).max(1).default(0),
  lutIntensity: I().min(0).max(1).default(1)
}), Zo = Lt.parse({}), Bt = g({
  id: n().min(1),
  title: n().min(1),
  size: I().int().min(2).max(65),
  domainMin: Ye.default([0, 0, 0]),
  domainMax: Ye.default([1, 1, 1]),
  data: y(I().finite())
}).superRefine((e, t) => {
  const a = e.size * e.size * e.size * 3;
  e.data.length !== a && t.addIssue({
    code: J.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${a}), received ${e.data.length}`
  });
  for (let o = 0; o < 3; o++) {
    const r = e.domainMin[o], s = e.domainMax[o];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: J.custom,
      path: ["domainMax", o],
      message: `CubeLut3D.domainMax[${o}] must be greater than domainMin[${o}]`
    });
  }
});
A([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const Vo = A([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Go = g({
  x: I().finite(),
  y: I().finite()
}), Ne = g({
  id: n().min(1),
  label: n().min(1),
  position: Go,
  enabled: x().default(!0)
}), Ko = Ne.extend({
  kind: O("input"),
  params: g({
    sourceSlot: n().min(1).default("primary")
  })
}), Ho = Ne.extend({
  kind: O("color_grade"),
  params: Lt
}), zo = Ne.extend({
  kind: O("lut_3d"),
  params: g({
    lutId: n().min(1).nullable(),
    intensity: I().min(0).max(1).default(1)
  })
}), jo = Ne.extend({
  kind: O("transform"),
  params: g({
    translateX: I().finite().default(0),
    translateY: I().finite().default(0),
    scaleX: I().finite().default(1),
    scaleY: I().finite().default(1),
    rotationDeg: I().finite().default(0),
    opacity: I().min(0).max(1).default(1)
  })
}), qo = Ne.extend({
  kind: O("blend"),
  params: g({
    mode: Vo.default("normal"),
    opacity: I().min(0).max(1).default(1)
  })
}), Yo = Ne.extend({
  kind: O("blur"),
  params: g({
    radius: I().min(0).max(256).default(0),
    direction: A(["both", "horizontal", "vertical"]).default("both")
  })
}), Wo = Ne.extend({
  kind: O("output"),
  params: g({
    colorspace: A(["rec709", "srgb", "p3"]).default("rec709")
  })
}), Xo = Ke("kind", [
  Ko,
  Ho,
  zo,
  jo,
  qo,
  Yo,
  Wo
]), Qo = g({
  id: n().min(1),
  fromNodeId: n().min(1),
  fromPort: n().min(1).default("out"),
  toNodeId: n().min(1),
  toPort: n().min(1).default("in")
}), Ca = g({
  id: n().min(1),
  name: n().min(1),
  nodes: y(Xo),
  edges: y(Qo)
});
function ya(e, t, a = 2) {
  const o = [], r = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let d = 0; d < a; d++)
      for (let i = 0; i < a; i++)
        o.push(i / r, d / r, s / r);
  return Bt.parse({
    id: e,
    title: t,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: o
  });
}
const D = I().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), wr = A([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Aa = A([
  "builtin_baseline",
  "external_enhanced"
]);
A([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock",
  "audio:voice-clone",
  "audio:tts",
  "audio:auto-ducking",
  "audio:loudness-norm",
  "audio:beat-detection",
  "subtitle:alignment",
  "video:lip-sync",
  "av:frame-locked-mux",
  "mcp:tool-proxy",
  "vcs:github"
]);
const Jo = A([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), en = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Zt = g({
  id: n().min(1),
  displayName: n().min(1),
  tier: Aa,
  connectorId: n().min(1),
  externalVoiceId: n().min(1),
  referenceSampleUri: n().min(1).optional(),
  language: n().regex(
    en,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: I().finite().min(0.5).max(2),
  emotion: Jo,
  pitchSemitones: I().finite().min(-6).max(6),
  locked: x()
}), tn = g({
  enabled: x(),
  dialogueTrackIds: y(n().min(1)),
  bgmTrackIds: y(n().min(1)),
  attenuationDb: I().finite().max(0),
  attackMs: I().finite().nonnegative(),
  releaseMs: I().finite().nonnegative(),
  thresholdDb: I().finite().max(0)
}), Ta = xe([
  O(48e3),
  O(44100)
]), Vt = g({
  sampleRateHz: Ta,
  targetLufs: I().finite(),
  truePeakDbtp: I().finite().max(0),
  loudnessRangeLu: I().finite().positive(),
  ducking: tn
});
g({
  integratedLufs: I().finite(),
  truePeakDbtp: I().finite(),
  loudnessRangeLu: I().finite().nonnegative(),
  withinTolerance: x()
});
const an = A([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Fr = g({
  word: n().min(1),
  startTime: H,
  endTime: H,
  confidence: I().finite().min(0).max(1)
}).superRefine((e, t) => {
  Ge(e.endTime) < Ge(e.startTime) && t.addIssue({
    code: J.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), on = g({
  tier: Aa,
  connectorId: n().min(1),
  measuredDriftMs: I().finite().nonnegative().optional()
}), Ra = g({
  id: n().min(1),
  kind: an,
  videoTrackId: n().min(1),
  videoClipId: n().min(1),
  audioTrackId: n().min(1),
  audioClipId: n().min(1),
  videoTime: H,
  audioTime: H,
  toleranceMs: I().finite().positive().default(42),
  provenance: on.optional()
}), Dr = g({
  videoDurationMs: I().finite().nonnegative(),
  audioDurationMs: I().finite().nonnegative(),
  driftMs: I().finite().nonnegative(),
  fps: I().finite().positive(),
  sampleRateHz: Ta,
  maxAllowedDriftMs: I().finite().positive(),
  withinOneFrame: x(),
  measuredAt: n().min(1).optional()
}), gt = A([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), nn = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], sn = /^clip:[A-Za-z0-9._:-]+$/, rn = /^track:[VAST][1-9]\d*$/, at = xe([
  A(nn),
  n().regex(
    rn,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  n().regex(
    sn,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), dn = A([
  "working",
  "waiting_approval",
  "idle"
]), cn = g({
  x: I().finite().min(0).max(1),
  y: I().finite().min(0).max(1)
}), ln = g({
  botId: n().min(1),
  role: gt,
  displayNameZh: n().min(1),
  colorHex: n().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: dn,
  targetAnchor: at,
  relativeOffset: cn.optional(),
  actionBubbleZh: n().min(1),
  progressPct: I().finite().min(0).max(100).optional(),
  updatedAtIso: n().min(1),
  ttlMs: I().int().positive().default(8e3)
}), un = g({
  id: n().min(1),
  botId: n().min(1),
  role: gt,
  targetAnchor: at,
  summaryZh: n().min(1),
  timestampIso: n().min(1),
  proposalId: n().min(1).optional()
}), ye = Object.freeze({
  "director-bot": Object.freeze({
    role: "director-bot",
    displayNameZh: "🎬 分镜导演 Bot",
    colorHex: "#4F46E5",
    defaultAnchor: "track:V1",
    responsibilityZh: "规划镜头分镜、替换主轨画面并整理候选镜头版本"
  }),
  "visual-grade-bot": Object.freeze({
    role: "visual-grade-bot",
    displayNameZh: "🎨 视觉调色 Bot",
    colorHex: "#E11D48",
    defaultAnchor: "zone:pro_inspector",
    responsibilityZh: "调整画面明暗、对比、饱和、冷暖、色轮和风格滤镜强度"
  }),
  "audio-beat-bot": Object.freeze({
    role: "audio-beat-bot",
    displayNameZh: "🎵 音频节拍 Bot",
    colorHex: "#059669",
    defaultAnchor: "track:A1",
    responsibilityZh: "优化配音语速、响度均衡、人声自动压低背景乐以及画面卡点对齐"
  }),
  "edit-export-bot": Object.freeze({
    role: "edit-export-bot",
    displayNameZh: "✂️ 字幕导出 Bot",
    colorHex: "#D97706",
    defaultAnchor: "track:S1",
    responsibilityZh: "更新字幕内容、套用片头片尾动态模板并准备成片导出与版本备份"
  })
}), mn = A([
  "propose_only",
  "human_confirmed_apply"
]), pn = g({
  lutId: n().min(1).nullable().optional(),
  lutStrength: I().finite().min(0).max(1).optional(),
  exposure: I().finite().min(-2).max(2).optional(),
  contrast: I().finite().min(0.5).max(1.5).optional(),
  saturation: I().finite().min(0).max(2).optional(),
  temperature: I().finite().min(-1).max(1).optional(),
  tint: I().finite().min(-1).max(1).optional(),
  lift: I().finite().min(-0.5).max(0.5).optional(),
  gamma: I().finite().min(0.5).max(2).optional(),
  gain: I().finite().min(0.5).max(2).optional()
}), fn = g({
  targetLufs: xe([O(-14), O(-16)]).optional(),
  duckingEnabled: x().optional(),
  duckingAttenuationDb: I().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: I().finite().min(0.5).max(2).optional()
}), hn = A([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), In = g({
  action: hn,
  trackId: n().min(1),
  clipId: n().min(1).optional(),
  payload: ee(n(), fe())
}), re = g({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mode: mn,
  expectedRevision: D,
  gradeParams: pn.optional(),
  audioMixParams: fn.optional(),
  timelineEdits: y(In).optional(),
  summaryZh: n().min(1).optional(),
  targetAnchor: at.optional()
}), gn = A([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), _n = A([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), vn = g({
  hostMode: _n,
  orcaRuntimeDetected: x(),
  connectedBotNames: y(n()),
  boundProjectPath: n().nullable(),
  liveSyncPhase: gn,
  lastSyncAtIso: n().min(1).optional(),
  errorMessage: n().optional()
}), Lr = "orca plugin install peterhiroshi-hub/orca-video-studio", Ea = A([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), Br = g({
  status: Ea,
  orcaAppInstalled: x(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: x(),
  pluginInstalled: x(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1)
}), Sn = A([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), bn = g({
  status: Sn,
  repoFullName: n().min(1).optional(),
  branch: n().min(1).optional(),
  lastCommitSha: n().min(1).optional(),
  lastCommitSummary: n().optional(),
  pendingChangeSummary: y(n()).optional(),
  openPrUrl: n().min(1).optional(),
  authGuidanceText: n().optional(),
  managedByBot: x(),
  lastSyncedAtIso: n().min(1).optional()
}), kn = A([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Cn = A(["private", "public"]), yn = g({
  action: kn,
  projectFilePath: n().min(1),
  repoFullName: n().min(1).optional(),
  visibility: Cn.optional(),
  branchName: n().min(1).optional(),
  commitMessage: n().min(1).optional(),
  prTitle: n().min(1).optional(),
  prBody: n().optional(),
  includeExports: x().default(!0)
}).strict(), Zr = [
  "arm64",
  "REC709",
  "Schema OK",
  "Connectors",
  "AE Tier",
  "FFmpeg Ready",
  "macOS say",
  "External MCP",
  "Paste Reference JSON",
  "Asset Consistency Pack",
  "Auto-Duck",
  "LUFS",
  "WebGPU 3D LUT",
  "48 kHz",
  "Exposure",
  "Contrast",
  "Lift",
  "Gamma"
], An = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Vr(e) {
  const t = e.projectFilePath.trim(), a = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : An).map((i, c) => {
    const l = ye[i];
    return `${c + 1}. ${l.displayNameZh}（\`${l.role}\`，锚点 \`${l.defaultAnchor}\`）：${l.responsibilityZh}`;
  }), s = [
    "【Orca Video Studio 多 Bot 协同剪辑任务】",
    ...e.projectName?.trim() ? [`项目名称：${e.projectName.trim()}`] : [],
    `工程文件绝对路径：${t}`,
    `创作意图：${a}`
  ], d = [
    "【强制协作与安全约束】",
    "1. 全程仅使用 `propose_only` 模式提交 `ovs_apply_bot_patch` 提案；严禁 `orca-plugin` 直接执行 `commit` 或 `human_confirmed_apply`，所有修改必须等待创作者在工作台人工确认后应用。",
    "2. 执行过程中必须实时更新 `botPresence`（包含 `botId`、`role`、`displayNameZh`、`colorHex`、`status`、`targetAnchor`、`actionBubbleZh`、`progressPct`、`updatedAtIso`、`ttlMs`），让创作者实时看到各位 Bot 的工作位置与进展。",
    "3. 每次提交补丁前必须先读取当前工程版本号，并在请求与补丁内携带精确的 `expectedRevision`，避免多人/多 Bot 并发覆盖。",
    "4. 涉及 GitHub 版本备份或分支评审时，仅通过受控 `ovs_github_sync_action` 发起请求，严禁在任何参数或日志中传入明文 Token。"
  ];
  return [
    ...s,
    "",
    "【四角色分工协作】",
    ...r,
    "",
    ...d
  ].join(`
`);
}
const Tn = A([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), xa = A([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Rn = /^[0-9a-fA-F]{64}$/, En = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Na = g({
  id: n().min(1),
  kind: Tn,
  name: n().min(1),
  description: n(),
  canonicalTraitTokens: y(n().min(1)).default([]),
  referenceUris: y(n().min(1)).default([]),
  contentSha256: n().regex(
    Rn,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: y(
    n().regex(
      En,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: n().min(1).optional(),
  seedAnchor: I().int().optional(),
  framingAnchor: xa.optional(),
  metadata: ee(n(), fe()).optional()
}), xn = A(["project", "track", "clip"]), Nn = A(["strict", "guided"]), Ma = g({
  id: n().min(1),
  assetId: n().min(1),
  scope: xn,
  targetId: n().min(1).optional(),
  strength: Nn,
  weight: I().finite().min(0).max(1),
  enabled: x()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: J.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
A([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
A(["error", "warning"]);
const Jt = {
  project: 1,
  track: 2,
  clip: 3
}, Mn = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function Pe(e, t) {
  if (e === null || typeof e != "object")
    return e;
  if (t.has(e))
    return t.get(e);
  if (e instanceof Date) {
    const d = new Date(e.getTime());
    return t.set(e, d), Object.freeze(d);
  }
  if (e instanceof RegExp) {
    const d = new RegExp(e.source, e.flags);
    return d.lastIndex = e.lastIndex, t.set(e, d), Object.freeze(d);
  }
  if (ArrayBuffer.isView(e)) {
    const d = new Uint8Array(
      e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength)
    );
    return t.set(e, d), d;
  }
  if (Array.isArray(e)) {
    const d = new Array(e.length);
    t.set(e, d);
    for (let i = 0; i < e.length; i += 1)
      d[i] = Pe(e[i], t);
    return Object.freeze(d);
  }
  if (e instanceof Map) {
    const d = /* @__PURE__ */ new Map();
    t.set(e, d);
    for (const [i, c] of e.entries())
      d.set(
        Pe(i, t),
        Pe(c, t)
      );
    return Object.freeze(d);
  }
  if (e instanceof Set) {
    const d = /* @__PURE__ */ new Set();
    t.set(e, d);
    for (const i of e.values())
      d.add(Pe(i, t));
    return Object.freeze(d);
  }
  const o = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, o);
  const r = e, s = Object.keys(r);
  for (let d = 0; d < s.length; d += 1) {
    const i = s[d], c = Pe(r[i], t);
    i === "__proto__" ? Object.defineProperty(o, i, {
      value: c,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : o[i] = c;
  }
  return Object.freeze(o);
}
function yt(e) {
  return Pe(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function $n(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function Gr(e, t, a = {}) {
  const o = /* @__PURE__ */ new Map();
  for (const u of e)
    o.set(u.id, u);
  const r = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!$n(u, a))
      continue;
    const f = r.get(u.assetId);
    f ? f.push(u) : r.set(u.assetId, [u]);
  }
  const s = [...r.keys()].sort(
    (u, f) => u.localeCompare(f)
  ), d = [], i = [], c = [];
  for (const u of s) {
    const f = r.get(u) ?? [];
    if (f.length === 0)
      continue;
    let m = f[0], h = Jt[m.scope];
    const _ = [];
    for (let C = 1; C < f.length; C += 1) {
      const N = f[C], p = Jt[N.scope];
      p > h ? (m = N, h = p, _.length = 0) : p === h && (_.push(m), m = N);
    }
    _.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Multiple enabled '${m.scope}' locks target asset '${u}'; '${m.id}' overrides [${_.map((C) => C.id).join(", ")}].`
      })
    );
    const k = f.filter((C) => C.id !== m.id).map((C) => C.id), S = o.get(u) ?? null;
    if (!S)
      i.push(
        Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: "error",
          lockId: m.id,
          assetId: u,
          scope: m.scope,
          message: `ConsistencyLock '${m.id}' references missing assetId '${u}'.`
        })
      );
    else if (Mn.has(S.kind)) {
      if (S.referenceUris.filter(
        (N) => typeof N == "string" && N.trim().length > 0
      ).length === 0) {
        const N = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: m.strength === "strict" ? "error" : "warning",
          lockId: m.id,
          assetId: u,
          scope: m.scope,
          message: `Asset '${S.id}' (${S.kind}) has no valid referenceUris required by ${m.strength} ConsistencyLock '${m.id}'.`
        });
        N.severity === "error" ? i.push(N) : c.push(N);
      }
    } else if (S.kind === "brand_palette" && (!S.brandHexColors || S.brandHexColors.length === 0)) {
      const C = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Brand palette asset '${S.id}' has no brandHexColors defined for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      C.severity === "error" ? i.push(C) : c.push(C);
    } else if (S.kind === "lut_preset" && !S.lutId) {
      const C = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `LUT preset asset '${S.id}' is missing lutId for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      C.severity === "error" ? i.push(C) : c.push(C);
    }
    d.push(
      Object.freeze({
        assetId: u,
        lock: yt(m),
        asset: S ? yt(S) : null,
        effectiveScope: m.scope,
        overriddenLockIds: Object.freeze([...k])
      })
    );
  }
  const l = Object.freeze([...i, ...c]);
  return Object.freeze({
    target: yt(a),
    effectiveLocks: Object.freeze(d),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(c),
    issues: l
  });
}
const Ee = "1.0.0", Et = "1.0.0", Y = "ovs.bridge.v1";
A([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const de = A(["human-workbench", "orca-plugin"]), le = A(["propose_only", "commit"]), $a = g({
  anchorKind: O("committed_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: ne
}), Oa = g({
  anchorKind: O("committed_range"),
  trackId: n().min(1),
  timelineRange: ne
}), Pa = g({
  anchorKind: O("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1)
});
Ke("anchorKind", [
  $a,
  Oa,
  Pa
]);
A([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
A([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const On = Ke("anchorKind", [
  $a,
  Oa
]), ea = g({
  bridgeProtocolVersion: O(Et),
  coreSchemaVersion: O(Ee),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedProjectRevision: D,
  targetAnchor: On,
  candidateRef: Pa,
  reason: n().optional()
}), Gt = A([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function xt(e) {
  return e === "mock" ? "comfyui" : e;
}
const Ua = A([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Pn = A(["Video", "Audio", "Subtitle"]), Un = A([
  "ready",
  "promoted",
  "discarded"
]);
A([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
A([
  "studio.upsert_asset_lock",
  "studio.upsert_voice_profile",
  "studio.propose_av_sync",
  "studio.list_external_connectors",
  "studio.invoke_external_connector",
  "ovs_upsert_asset_lock",
  "ovs_upsert_voice_profile",
  "ovs_propose_av_sync",
  "ovs_list_external_connectors",
  "ovs_invoke_external_connector"
]);
A([
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
A([
  "studio.get_state",
  "studio.get_selection",
  "studio.propose_generation",
  "studio.promote_take",
  "studio.update_grade",
  "studio.export_plan",
  "ovs_get_state",
  "ovs_get_selection",
  "ovs_propose_generation",
  "ovs_promote_take",
  "ovs_update_grade",
  "ovs_export_plan",
  // Phase 2 v1.1 additive operations
  "studio.upsert_asset_lock",
  "studio.upsert_voice_profile",
  "studio.propose_av_sync",
  "studio.list_external_connectors",
  "studio.invoke_external_connector",
  "ovs_upsert_asset_lock",
  "ovs_upsert_voice_profile",
  "ovs_propose_av_sync",
  "ovs_list_external_connectors",
  "ovs_invoke_external_connector",
  // Phase 2.1 v1.2 additive operations (OVS-20)
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
const Kt = g({
  anchorKind: O("saved_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: ne
}), wa = g({
  anchorKind: O("saved_range"),
  trackId: n().min(1),
  timelineRange: ne
}), Fa = g({
  anchorKind: O("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1),
  trackId: n().min(1).optional(),
  clipId: n().min(1).optional()
}), wn = Ke("anchorKind", [
  Kt,
  wa,
  Fa
]), Fn = g({
  entityKind: O("saved_clip"),
  clipId: n().min(1),
  trackId: n().min(1),
  name: n().min(1),
  startSec: I().finite().nonnegative(),
  durationSec: I().finite().positive(),
  sourceBatchId: n().min(1).nullable(),
  sourceTakeId: n().min(1).nullable(),
  model: Gt.nullable(),
  modelName: n().min(1).nullable().optional(),
  gradePreset: Ua,
  lutIntensity: I().min(0).max(1)
}), Dn = g({
  id: n().min(1),
  trackId: n().min(1),
  coreTrackId: n().min(1),
  name: n().min(1),
  kind: Pn,
  clipIds: y(n().min(1)),
  clips: y(Fn)
}), Da = g({
  entityKind: O("candidate_take"),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1),
  providerId: tt,
  model: Gt,
  modelName: n().min(1).optional(),
  prompt: n().min(1),
  status: Un,
  durationSec: I().finite().positive(),
  score: I().min(0).max(1),
  latencyMs: I().nonnegative(),
  seed: I().int(),
  previewSummary: n().min(1),
  promotedClipId: n().min(1).nullable(),
  assetUri: n().min(1).optional()
}), Ln = g({
  batchId: n().min(1),
  prompt: n().min(1),
  status: n().min(1),
  mode: A(["core-linked", "standalone"]),
  createdAt: I().int().nonnegative(),
  models: y(Gt),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  providers: y(tt),
  takes: y(Da)
}), Bn = g({
  mode: A(["core-linked", "standalone"]),
  workbenchUrl: n().min(1),
  reachable: x(),
  lastCheckedAt: I().int().nonnegative(),
  note: n()
}), Zn = g({
  schemaVersion: O(Y),
  coreSchemaVersion: O(Ee),
  projectId: n().min(1),
  projectEpoch: n().min(1),
  projectName: n().min(1),
  fps: I().finite().positive(),
  revision: D,
  activeGradePreset: Ua,
  bridge: Bn,
  playhead: H,
  selectionAnchor: wn.nullable(),
  tracks: y(Dn),
  batches: y(Ln),
  activeTakes: ee(n(), n().nullable()),
  updatedAt: I().int().nonnegative()
}), Vn = Ke("anchorKind", [
  Kt,
  wa
]), La = g({
  schemaVersion: O(Y),
  operation: A(["studio.promote_take", "ovs_promote_take"]),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedRevision: D,
  targetAnchor: Vn,
  candidateRef: Fa,
  reason: n().optional()
}), Ba = g({
  schemaVersion: O(Y).optional(),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1).optional(),
  targetTrackId: n().min(1).optional(),
  expectedRevision: D,
  expectedProjectId: n().min(1).optional(),
  clipName: n().min(1).optional(),
  actor: de.optional(),
  applyMode: le.optional(),
  reason: n().optional()
});
xe([
  La,
  Ba
]);
g({
  schemaVersion: O(Y),
  operation: A(["studio.update_grade", "ovs_update_grade"]),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedRevision: D,
  targetAnchor: Kt,
  graphId: n().min(1),
  nodeId: n().min(1),
  gradeParams: Lt.partial(),
  reason: n().optional()
});
const Gn = g({
  schemaVersion: O(Y),
  operation: A(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedRevision: D,
  assetReference: Na.optional(),
  lock: Ma,
  reason: n().optional()
}), Kn = g({
  schemaVersion: O(Y),
  operation: A(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedRevision: D,
  voiceProfile: Zt,
  audioMixSpec: Vt.optional(),
  reason: n().optional()
}), Hn = g({
  schemaVersion: O(Y),
  operation: A(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedRevision: D,
  syncAnchor: Ra,
  reason: n().optional()
});
g({
  schemaVersion: O(Y),
  operation: A([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: de.optional(),
  projectId: n().min(1).optional(),
  capability: n().min(1).optional()
});
const zn = g({
  schemaVersion: O(Y),
  operation: A([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedRevision: D,
  connectorId: n().min(1).optional(),
  capability: n().min(1),
  toolName: n().min(1).optional(),
  args: ee(n(), fe()),
  reason: n().optional()
}), Za = g({
  schemaVersion: O(Y),
  operation: A(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: de,
  applyMode: le,
  projectId: n().min(1),
  expectedRevision: D,
  patch: re,
  reason: n().optional()
}).strict(), Va = g({
  schemaVersion: O(Y),
  operation: A(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: de,
  applyMode: le.default("propose_only"),
  projectId: n().min(1),
  expectedRevision: D,
  request: yn,
  reason: n().optional()
}).strict();
xe([
  Gn,
  Kn,
  Hn,
  zn,
  Za,
  Va
]);
function ta(e, t) {
  const a = (t ? e.nodeGraphs.find((d) => d.id === t) : void 0) ?? e.nodeGraphs[0];
  let o = 0, r = a?.name ?? "";
  if (a) {
    const d = a.nodes.find((i) => i.kind === "lut_3d");
    if (d && d.kind === "lut_3d") {
      o = d.params.intensity;
      const i = d.params.lutId ? e.luts.find((c) => c.id === d.params.lutId) : void 0;
      i && (r = `${r} ${i.title}`);
    } else {
      const i = a.nodes.find((c) => c.kind === "color_grade");
      i && i.kind === "color_grade" && (o = i.params.lutIntensity);
    }
  }
  const s = r.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: o } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: o } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: o } : { preset: "rec709", lutIntensity: o };
}
function jn(e) {
  const t = /* @__PURE__ */ new Map(), a = [];
  let o = 0, r = 0, s = 0;
  for (const d of e.tracks)
    if (d.kind !== "take-candidates") {
      if (d.kind === "video") {
        o += 1;
        const i = `V${o}`;
        t.set(d.id, i), a.push({
          coreTrack: d,
          companionTrackId: i,
          companionKind: "Video"
        });
      } else if (d.kind === "audio") {
        r += 1;
        const i = `A${r}`;
        t.set(d.id, i), a.push({
          coreTrack: d,
          companionTrackId: i,
          companionKind: "Audio"
        });
      } else if (d.kind === "subtitle") {
        s += 1;
        const i = `S${s}`;
        t.set(d.id, i), a.push({
          coreTrack: d,
          companionTrackId: i,
          companionKind: "Subtitle"
        });
      }
    }
  return { coreToCompanion: t, companionTracks: a };
}
function aa(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function Ga(e) {
  const t = [];
  for (const s of e.tracks)
    for (const d of s.clips)
      for (const i of d.takes)
        t.push({ take: i, clip: d, track: s });
  const a = /* @__PURE__ */ new Map(), o = [], r = /* @__PURE__ */ new Set();
  for (const s of e.generationBatches) {
    const d = [];
    for (const i of s.variants) {
      const c = t.find(
        (h) => !r.has(h.take.id) && h.take.batchId === s.id && (h.take.variantId === i.id || h.take.variantId === void 0 && h.take.id === i.id)
      ), l = c?.take.id ?? i.id;
      c && r.add(c.take.id);
      const u = c ? aa(c.take.status) : i.status === "succeeded" ? "ready" : "discarded", f = c && c.take.status === "active" ? c.clip.id : null, m = Da.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: xt(i.providerId),
        modelName: i.modelName,
        prompt: c?.take.prompt ?? s.prompt,
        status: u,
        durationSec: s.durationSeconds,
        score: c?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: c?.take.seed ?? i.seed ?? 0,
        previewSummary: c?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: f,
        assetUri: c?.take.mediaRef.uri ?? i.assetUri
      });
      d.push(m), o.push({
        takeId: l,
        batchId: s.id,
        variantId: i.id,
        status: u,
        durationSec: s.durationSeconds,
        ownerClipId: c?.clip.id,
        ownerTrackKind: c?.track.kind,
        batchTargetClipId: s.targetClipId,
        candidateTake: m
      });
    }
    a.set(s.id, d);
  }
  for (const s of t)
    r.has(s.take.id) || o.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: aa(s.take.status),
      durationSec: Ge(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: o };
}
function qn(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const a = t.clips.find((o) => o.id === e.selectedClipId);
    if (a) {
      if (t.kind === "take-candidates") {
        const o = a.takes.find((s) => s.status === "candidate") ?? a.takes[0];
        if (o?.batchId && o.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: o.batchId,
            variantId: o.variantId,
            takeId: o.id
          };
        const r = a.metadata;
        return r && typeof r.batchId == "string" && r.batchId.length > 0 && typeof r.variantId == "string" && r.variantId.length > 0 && typeof r.takeId == "string" && r.takeId.length > 0 ? {
          anchorKind: "candidate_take",
          batchId: r.batchId,
          variantId: r.variantId,
          takeId: r.takeId
        } : null;
      }
      return {
        anchorKind: "committed_clip",
        trackId: t.id,
        clipId: a.id,
        timelineRange: F(a.timelineStart, a.sourceRange.duration)
      };
    }
  }
  return null;
}
function Yn(e, t) {
  return e ? e.anchorKind === "committed_clip" ? {
    anchorKind: "saved_clip",
    trackId: t?.get(e.trackId) ?? e.trackId,
    clipId: e.clipId,
    timelineRange: e.timelineRange
  } : e.anchorKind === "committed_range" ? {
    anchorKind: "saved_range",
    trackId: t?.get(e.trackId) ?? e.trackId,
    timelineRange: e.timelineRange
  } : {
    anchorKind: "candidate_take",
    batchId: e.batchId,
    variantId: e.variantId,
    takeId: e.takeId
  } : null;
}
function Kr(e) {
  const t = {};
  for (const h of e.tracks)
    if (h.kind !== "take-candidates")
      for (const _ of h.clips)
        t[_.id] = _.activeTakeId ?? null;
  const a = Date.parse(e.updatedAt), o = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: r, companionTracks: s } = jn(e), { byBatch: d } = Ga(e), i = e.selectedClipId ? e.tracks.flatMap((h) => h.clips).find((h) => h.id === e.selectedClipId) : void 0, { preset: c } = ta(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const h of e.generationBatches)
    for (const _ of h.variants)
      l.set(_.id, _.modelName);
  const u = s.map(
    ({ coreTrack: h, companionTrackId: _, companionKind: k }) => ({
      id: _,
      trackId: _,
      coreTrackId: h.id,
      name: h.name,
      kind: k,
      clipIds: h.clips.map((S) => S.id),
      clips: h.clips.map((S) => {
        const C = S.activeTakeId ? S.takes.find((T) => T.id === S.activeTakeId) : void 0, { preset: N, lutIntensity: p } = ta(
          e,
          S.nodeGraphId
        ), E = C ? xt(C.providerId) : null, b = C ? (C.variantId ? l.get(C.variantId) : void 0) ?? C.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: S.id,
          trackId: _,
          name: S.name,
          startSec: Ge(S.timelineStart),
          durationSec: Ge(S.sourceRange.duration),
          sourceBatchId: C?.batchId ?? null,
          sourceTakeId: S.activeTakeId ?? null,
          model: E,
          modelName: b,
          gradePreset: N,
          lutIntensity: p
        };
      })
    })
  ), f = e.generationBatches.map((h) => {
    const _ = Date.parse(h.createdAt), k = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, S = Array.from(
      new Set(h.providers.map(xt))
    );
    return {
      batchId: h.id,
      prompt: h.prompt,
      status: h.status,
      mode: "core-linked",
      createdAt: k,
      models: S,
      targetTrackId: h.targetTrackId ? r.get(h.targetTrackId) ?? h.targetTrackId : void 0,
      targetClipId: h.targetClipId,
      providers: h.providers,
      takes: d.get(h.id) ?? []
    };
  }), m = qn(e);
  return Zn.parse({
    schemaVersion: Y,
    coreSchemaVersion: Ee,
    projectId: e.id,
    projectEpoch: `${e.id}:ep1`,
    projectName: e.name,
    fps: e.settings.fps,
    revision: e.revision,
    activeGradePreset: c,
    bridge: {
      mode: "core-linked",
      workbenchUrl: "http://127.0.0.1:5178",
      reachable: !0,
      lastCheckedAt: o,
      note: "video-studio-core authoritative; plugin proposals use propose_only"
    },
    playhead: e.playhead,
    selectionAnchor: Yn(m, r),
    tracks: u,
    batches: f,
    activeTakes: t,
    updatedAt: o
  });
}
function oa(e, t) {
  if (!t)
    return e.tracks.find((s) => s.kind === "video");
  const a = e.tracks.find((s) => s.id === t);
  if (a) return a;
  const o = t.toUpperCase(), r = /^([VAST])(\d+)$/.exec(o);
  if (r) {
    const s = r[1], d = Number.parseInt(r[2] ?? "1", 10);
    if (d >= 1) {
      if (s === "V") {
        const i = e.tracks.filter((c) => c.kind === "video");
        return i[d - 1] ? i[d - 1] : d === 2 ? e.tracks.find((c) => c.kind === "take-candidates") : void 0;
      }
      if (s === "T")
        return e.tracks.filter((i) => i.kind === "take-candidates")[d - 1];
      if (s === "A")
        return e.tracks.filter((i) => i.kind === "audio")[d - 1];
      if (s === "S")
        return e.tracks.filter((i) => i.kind === "subtitle")[d - 1];
    }
  }
}
function na(e, t, a, o) {
  if (!e)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Candidate take "${o}" was not found in project`
    };
  if (e.status === "promoted")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Take "${o}" is already promoted/active, not an unadopted candidate`
    };
  if (e.status !== "ready")
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${o}" has status "${e.status}" and cannot be promoted`
    };
  if (e.batchId !== t)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${o}" belongs to batch "${String(e.batchId ?? "none")}", not "${t}"`
    };
  if (a !== void 0 && e.variantId !== a)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${o}" has variantId "${String(e.variantId ?? "none")}", not "${a}"`
    };
  const r = a ?? e.variantId;
  return r ? { ok: !0, entry: e, variantId: r } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${o}" is missing variantId provenance`
  };
}
function Hr(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const a = e;
  if ("schemaVersion" in a && a.schemaVersion !== void 0 && a.schemaVersion !== Y)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const { entries: o } = Ga(t);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const k = a.targetAnchor, S = typeof k == "object" && k !== null ? k.anchorKind : void 0;
    if (S !== "saved_clip" && S !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(S)}"`
      };
    const C = a.candidateRef;
    if (typeof C == "object" && C !== null && C.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(C.anchorKind)}"`
      };
    const N = La.safeParse(e);
    if (!N.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: N.error.issues.map((v) => v.message).join("; ")
      };
    const p = N.data;
    if (p.projectId !== t.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${t.id}", received "${p.projectId}"`
      };
    if (p.expectedRevision !== t.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${p.expectedRevision} does not match current project revision ${t.revision}`,
        currentRevision: t.revision
      };
    if (p.actor === "orca-plugin" && p.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const E = oa(t, p.targetAnchor.trackId);
    if (!E)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${p.targetAnchor.trackId}" not found`
      };
    if (E.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${E.id}" is a take-candidates track, not saved timeline content`
      };
    let b;
    if (p.targetAnchor.anchorKind === "saved_clip") {
      const v = p.targetAnchor.clipId, U = E.clips.find((w) => w.id === v);
      if (!U)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${v}" not found on track "${E.id}"`
        };
      b = {
        anchorKind: "committed_clip",
        trackId: E.id,
        clipId: U.id,
        timelineRange: p.targetAnchor.timelineRange
      };
    } else
      b = {
        anchorKind: "committed_range",
        trackId: E.id,
        timelineRange: p.targetAnchor.timelineRange
      };
    const T = o.find(
      (v) => v.takeId === p.candidateRef.takeId && v.batchId === p.candidateRef.batchId && v.variantId === p.candidateRef.variantId
    ) ?? o.find(
      (v) => v.takeId === p.candidateRef.takeId && v.batchId === p.candidateRef.batchId
    ) ?? o.find((v) => v.takeId === p.candidateRef.takeId), $ = na(
      T,
      p.candidateRef.batchId,
      p.candidateRef.variantId,
      p.candidateRef.takeId
    );
    return $.ok ? { ok: !0, proposal: ea.parse({
      bridgeProtocolVersion: Et,
      coreSchemaVersion: Ee,
      actor: p.actor,
      applyMode: p.applyMode,
      projectId: p.projectId,
      expectedProjectRevision: p.expectedRevision,
      targetAnchor: b,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: p.candidateRef.batchId,
        variantId: $.variantId,
        takeId: p.candidateRef.takeId
      },
      reason: p.reason
    }), committed: !1 } : $;
  }
  const s = Ba.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((k) => k.message).join("; ")
    };
  const d = s.data, i = d.actor ?? "orca-plugin", c = d.applyMode ?? "propose_only";
  if (d.expectedProjectId && d.expectedProjectId !== t.id)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Project ID mismatch: expected "${t.id}", received "${d.expectedProjectId}"`
    };
  if (d.expectedRevision !== t.revision)
    return {
      ok: !1,
      code: "REVISION_CONFLICT",
      message: `Expected revision ${d.expectedRevision} does not match current project revision ${t.revision}`,
      currentRevision: t.revision
    };
  if (i === "orca-plugin" && c === "commit")
    return {
      ok: !1,
      code: "UNAUTHORIZED_APPLY",
      message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
    };
  const l = oa(t, d.targetTrackId);
  if (!l)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Target track "${String(d.targetTrackId ?? "V1")}" not found`
    };
  if (l.kind === "take-candidates")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Target track "${l.id}" is a take-candidates track, not saved timeline content`
    };
  const u = (d.variantId ? o.find(
    (k) => k.takeId === d.takeId && k.batchId === d.batchId && k.variantId === d.variantId
  ) : void 0) ?? o.find((k) => k.takeId === d.takeId && k.batchId === d.batchId) ?? o.find((k) => k.takeId === d.takeId), f = na(
    u,
    d.batchId,
    d.variantId,
    d.takeId
  );
  if (!f.ok)
    return f;
  const m = (d.clipName ? l.clips.find((k) => k.name === d.clipName) : void 0) ?? (f.entry.ownerClipId ? l.clips.find((k) => k.id === f.entry.ownerClipId) : void 0) ?? (f.entry.batchTargetClipId ? l.clips.find((k) => k.id === f.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((k) => k.id === t.selectedClipId) : void 0) ?? l.clips[0], h = m ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: m.id,
    timelineRange: F(
      m.timelineStart,
      m.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: F(
      t.playhead,
      M(
        Math.max(
          1,
          pe(
            f.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: ea.parse({
    bridgeProtocolVersion: Et,
    coreSchemaVersion: Ee,
    actor: i,
    applyMode: c,
    projectId: t.id,
    expectedProjectRevision: d.expectedRevision,
    targetAnchor: h,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: d.batchId,
      variantId: f.variantId,
      takeId: d.takeId
    },
    reason: d.reason
  }), committed: !1 };
}
function Wn(e, t, a, o, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${o} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== Y)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(s.schemaVersion)}`
    };
  const d = a.safeParse(e);
  if (!d.success)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: d.error.issues.map((c) => c.message).join("; ")
    };
  const i = d.data;
  return i.projectId !== t.id ? {
    ok: !1,
    committed: !1,
    code: "INVARIANT_VIOLATION",
    message: `Project ID mismatch: expected "${t.id}", received "${i.projectId}"`
  } : i.expectedRevision !== t.revision ? {
    ok: !1,
    committed: !1,
    code: "REVISION_CONFLICT",
    currentRevision: t.revision,
    message: `Expected revision ${i.expectedRevision} does not match current project revision ${t.revision}`
  } : i.actor === "orca-plugin" && i.applyMode === "commit" ? {
    ok: !1,
    committed: !1,
    code: "UNAUTHORIZED_APPLY",
    message: `Actor "orca-plugin" cannot directly commit "${i.operation}"; use applyMode="propose_only"`
  } : {
    ok: !0,
    committed: !1,
    proposal: i
  };
}
function zr(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const a = t;
  if (a.schemaVersion !== Y)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const o = Za.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: o.error.issues.map((s) => s.message).join("; ")
    };
  const r = o.data;
  if (r.projectId !== e.id)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `Project ID mismatch: expected "${e.id}", received "${r.projectId}"`
    };
  if (r.expectedRevision !== e.revision || r.patch.expectedRevision !== e.revision) {
    const s = r.expectedRevision !== e.revision ? r.expectedRevision : r.patch.expectedRevision;
    return {
      ok: !1,
      committed: !1,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      message: `Expected revision ${s} does not match current project revision ${e.revision}`
    };
  }
  return r.actor === "orca-plugin" && (r.applyMode === "commit" || r.patch.mode === "human_confirmed_apply") ? {
    ok: !1,
    committed: !1,
    code: "UNAUTHORIZED_APPLY",
    message: 'Actor "orca-plugin" cannot commit or send human_confirmed_apply for "ovs_apply_bot_patch"; use applyMode="propose_only" and patch.mode="propose_only"'
  } : {
    ok: !0,
    committed: !1,
    proposal: r
  };
}
function jr(e, t) {
  return Wn(
    t,
    e,
    Va,
    "ovs_github_sync_action"
  );
}
const Xn = g({
  schemaVersion: A(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: x().default(!0),
  includeMarkers: x().default(!0),
  prettyPrint: x().default(!0)
}), Qn = g({
  version: A(["1.10", "1.11"]).default("1.10"),
  targetApp: A(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: A(["relative", "absolute"]).default("relative"),
  includeSubtitles: x().default(!0)
}), Jn = g({
  container: A(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: A(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: A(["aac", "pcm_s16le"]).default("aac"),
  width: I().int().positive(),
  height: I().int().positive(),
  fps: I().finite().positive(),
  bitrateKbps: I().int().positive().default(18e3),
  pixelFormat: A(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: n().min(1)
}), ei = A(["otio", "fcpxml", "local-render"]), ti = g({
  id: n().min(1),
  projectId: n().min(1),
  projectRevision: D,
  format: ei,
  range: ne.optional(),
  otio: Xn.optional(),
  fcpxml: Qn.optional(),
  localRender: Jn.optional(),
  createdAt: n().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: J.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: J.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: J.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), ai = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, oi = A([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), ni = A(["16:9", "9:16", "1:1"]), ii = xe([
  O(-14),
  O(-16)
]), si = A([
  "auto_progressive",
  "builtin_baseline_only"
]), ri = g({
  shotIndex: I().int().nonnegative(),
  startSec: I().finite().nonnegative(),
  durationSec: I().finite().positive(),
  framing: xa,
  cameraMotion: oi,
  visualSummary: n().min(1),
  voiceoverLine: n().optional(),
  onScreenText: n().optional(),
  cutOnBeat: x()
}), di = g({
  id: n().min(1),
  sourceVideoUri: n().min(1),
  durationSec: I().finite().positive(),
  fps: I().finite().positive().min(Be).max(Qe),
  aspectRatio: ni,
  estimatedBpm: I().finite().positive(),
  dominantPaletteHex: y(
    n().regex(
      ai,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: n().min(1),
  shots: y(ri)
}), ci = g({
  breakdownId: n().min(1),
  targetBrandName: n().min(1),
  targetAssetIds: y(n().min(1)),
  targetVoiceProfileId: n().min(1),
  targetLufs: ii,
  executionMode: si
}), He = A([
  "ask_before_generating",
  "generate_without_asking"
]), li = A([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), ui = A([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), mi = A([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), pi = g({
  optionId: n().min(1),
  labelZh: n().min(1),
  recommended: x().optional(),
  actionType: mi,
  payload: ee(n(), fe()).optional()
}), X = g({
  decisionId: n().min(1),
  triggerKind: ui,
  pausedNodeId: n().min(1),
  contextSummaryZh: n().min(1),
  questionZh: n().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: y(pi).min(1),
  allowFreeformReply: x(),
  orcaNativeNeedsYouSync: x(),
  planId: n().min(1).optional(),
  conflictId: n().min(1).optional(),
  createdAtIso: n().min(1).optional()
}), fi = A(["daily", "weekly", "monthly"]), hi = g({
  runCostCapUsd: I().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: I().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: I().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: fi.default("monthly"),
  maxRetriesPerStep: I().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: O(!0).default(!0)
}).strict(), ve = hi.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: J.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: J.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), ot = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), Ii = A([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), _e = g({
  stepId: n().min(1),
  labelZh: n().min(1),
  targetClipIds: y(n().min(1)),
  routeTier: li,
  providerId: n().min(1),
  cacheHit: x(),
  inputFingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: I().finite().min(0),
  estimatedDurationSec: I().finite().min(0),
  reversible: x(),
  enabledByUser: x(),
  priceUnknown: x().optional(),
  offlineUnavailable: x().optional(),
  unitPriceLabelZh: n().min(1).optional(),
  assetLockIds: y(n().min(1)).optional(),
  seedAnchor: I().int().optional()
}), We = g({
  planId: n().min(1),
  projectPath: n().min(1),
  baseRevision: D,
  permissionMode: He,
  steps: y(_e),
  totalEstimatedCostUsd: I().finite().min(0),
  savedByCacheAndLocalUsd: I().finite().min(0),
  projectSpentSoFarUsd: I().finite().min(0),
  requiresManualApproval: x(),
  pauseReason: Ii.optional()
}), Ka = A([
  "human_manual",
  "auto_within_budget_cap"
]), Ha = g({
  entryId: n().min(1),
  planId: n().min(1),
  stepId: n().min(1),
  providerId: n().min(1),
  estimatedCostUsd: I().finite().min(0),
  actualCostUsd: I().finite().min(0).nullable(),
  approvedBy: Ka,
  createdAtIso: n().min(1)
}), za = g({
  stepId: n().min(1),
  targetClipIds: y(n().min(1)),
  fingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: n().min(1),
  outputUri: n().min(1),
  assetLockIds: y(n().min(1)),
  seedAnchor: I().int().nullable(),
  savedBaselineCostUsd: I().finite().min(0),
  cachedAtIso: n().min(1)
}), ja = g({
  tokenId: n().min(1),
  planId: n().min(1),
  projectId: n().min(1),
  baseRevision: D,
  approvedStepIds: y(n().min(1)),
  approvedStepLimits: ee(n().min(1), I().finite().min(0)),
  maxApprovedCostUsd: I().finite().min(0),
  approvedBy: Ka,
  issuedAtIso: n().min(1),
  expiresAt: n().min(1),
  signature: n().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), gi = 900 * 1e3, _i = 5e3, vi = 1e-12;
function Si() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  }
  return oe(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const bi = Si();
let ia = 0;
const we = /* @__PURE__ */ new Map();
function qa(e) {
  return Ro(
    bi,
    pt(e)
  );
}
function ki(e) {
  if (we.size >= _i) {
    const t = we.keys().next().value;
    t !== void 0 && we.delete(t);
  }
  we.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function Ci(e, t) {
  if (!e) return;
  const a = we.get(e);
  if (a)
    for (const [o, r] of a.activeRetryLeases.entries())
      r === t && a.activeRetryLeases.delete(o);
}
function Nt(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Nt(t);
  else
    for (const t of Object.keys(e))
      Nt(e[t]);
  return e;
}
function Ae(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Te(e, t = "usd") {
  if (!Ae(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function B(e, t = "usd") {
  const a = Te(e, t);
  return Number(a.toFixed(6));
}
function Q(e, t) {
  return !Ae(e) || !Ae(t) ? !0 : e > t + vi;
}
function yi(e) {
  if (typeof e.clipDurationSec != "number" || !Number.isFinite(e.clipDurationSec) || e.clipDurationSec < 0)
    throw new RangeError(
      `computeStepDependencyFingerprint requires finite non-negative clipDurationSec (received ${String(e.clipDurationSec)})`
    );
  const t = e.normalizedPrompt.trim().replace(/\s+/g, " ").toLowerCase(), a = [...new Set(e.assetLockIds)].sort(), o = {
    normalizedPrompt: t,
    assetLockIds: a,
    seedAnchor: e.seedAnchor ?? null,
    clipDurationSec: Number(e.clipDurationSec.toFixed(4)),
    upstreamAudioHash: e.upstreamAudioHash ?? "",
    params: e.params ?? {}
  };
  return oe(pt(o));
}
function Je(e) {
  const t = Te(e, "usd");
  return Math.round(t * 100) / 100;
}
function ft(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const a of e) {
    const o = a.actualCostUsd ?? a.estimatedCostUsd;
    t += Te(o, `costLedger[${a.entryId}]`);
  }
  return B(t, "projectSpentUsd");
}
const Ai = A([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), Ya = g({
  stepId: n().min(1),
  kind: Ai,
  labelZh: n().min(1),
  targetClipIds: y(n().min(1)).default([]),
  prompt: n().default(""),
  assetLockIds: y(n().min(1)).default([]),
  seedAnchor: I().int().nullable().optional(),
  clipDurationSec: I().finite().min(0).default(5),
  upstreamAudioHash: n().optional(),
  params: ee(n(), fe()).optional(),
  externalProviderId: n().min(1).optional(),
  externalUnitPriceUsd: I().finite().min(0).nullable().optional(),
  externalHealthy: x().optional(),
  baselinePaidCostUsd: I().finite().min(0).optional(),
  estimatedDurationSec: I().finite().min(0).optional(),
  reversible: x().optional(),
  enabledByUser: x().optional()
}), Ti = g({
  planId: n().min(1).optional(),
  projectPath: n().min(1).default("project.ovs.json"),
  steps: y(Ya).min(1),
  offlineMode: x().optional(),
  permissionMode: He.optional(),
  budgetGuard: ve.optional(),
  pausedNodeId: n().min(1).optional(),
  orcaNativeNeedsYouSync: x().optional(),
  timestampIso: n().min(1).optional()
}), Ri = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function mt(e, t = {}) {
  const a = t.budgetGuard ?? ot, o = t.pausedNodeId ?? e.steps.find((h) => h.routeTier === "external_paid_hero" || !h.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((h) => h.priceUnknown), s = e.steps.some((h) => h.offlineUnavailable), d = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return X.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: o,
      contextSummaryZh: `检测到不可逆编辑步骤（涉及 ${e.steps.filter((h) => !h.reversible).length} 项操作），执行前需你确认以防误删。`,
      questionZh: "确认执行本次不可逆操作吗？",
      options: [
        {
          optionId: "opt_confirm_destructive",
          labelZh: "确认执行（推荐）",
          recommended: !0,
          actionType: "approve_plan"
        },
        {
          optionId: "opt_cancel_destructive",
          labelZh: "取消保留原样",
          actionType: "cancel"
        }
      ],
      allowFreeformReply: !0,
      orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
      planId: e.planId,
      createdAtIso: d
    });
  if (e.pauseReason === "BUDGET_CAP_EXCEEDED") {
    const h = Je(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = Je(
      Math.max(a.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return X.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: o,
      contextSummaryZh: `本次预估 $${e.totalEstimatedCostUsd.toFixed(2)}（项目累计 $${h.toFixed(2)}）超出上限（单次 $${a.runCostCapUsd.toFixed(2)} / 项目 $${a.projectCostCapUsd.toFixed(2)}），已自动切回“生成前先询问”并保留已完成步骤。`,
      questionZh: "已触发预算熔断，接下来希望如何继续？",
      options: [
        {
          optionId: "opt_downgrade_local",
          labelZh: "改走本地 $0.00 通道（推荐）",
          recommended: !0,
          actionType: "downgrade_local"
        },
        {
          optionId: "opt_raise_cap",
          labelZh: `提高本次上限至 $${_.toFixed(2)} 并继续`,
          actionType: "raise_cap",
          payload: { runCostCapUsd: _ }
        },
        {
          optionId: "opt_cancel_keep",
          labelZh: "停止保留现有成片",
          actionType: "cancel"
        }
      ],
      allowFreeformReply: !0,
      orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
      planId: e.planId,
      createdAtIso: d
    });
  }
  const i = e.steps.filter((h) => h.cacheHit).length, c = e.steps.filter(
    (h) => h.routeTier === "local_zero_cost" && !h.cacheHit
  ).length, l = e.steps.filter(
    (h) => h.routeTier === "external_paid_hero" && h.enabledByUser
  ).length, u = [
    `共 ${e.steps.length} 步`,
    ...i > 0 ? [`缓存复用 ${i} 步 ($0.00)`] : [],
    ...c > 0 ? [`本地零成本 ${c} 步 ($0.00)`] : [],
    ...l > 0 ? [
      r ? `外部按量计费 ${l} 步（单价未知，禁止静默自动执行）` : s ? `外部精修 ${l} 步当前离线不可用` : `外部精修 ${l} 步预估 $${e.totalEstimatedCostUsd.toFixed(2)}`
    ] : [],
    ...e.savedByCacheAndLocalUsd > 0 ? [`本次已省 $${e.savedByCacheAndLocalUsd.toFixed(2)}`] : []
  ], f = s ? "全部降级本地 $0.00（推荐）" : r ? "确认按外部单价执行（推荐）" : `确认生成 $${e.totalEstimatedCostUsd.toFixed(2)}（推荐）`, m = s ? [
    {
      optionId: "opt_downgrade_local",
      labelZh: f,
      recommended: !0,
      actionType: "downgrade_local"
    },
    {
      optionId: "opt_cancel_plan",
      labelZh: "取消",
      actionType: "cancel"
    }
  ] : [
    {
      optionId: "opt_approve_plan",
      labelZh: f,
      recommended: !0,
      actionType: "approve_plan"
    },
    {
      optionId: "opt_downgrade_local",
      labelZh: "全部降级本地 $0.00",
      actionType: "downgrade_local"
    },
    {
      optionId: "opt_cancel_plan",
      labelZh: "取消",
      actionType: "cancel"
    }
  ];
  return X.parse({
    decisionId: `needs_${e.planId}`,
    triggerKind: "pre_generation_cost_approval",
    pausedNodeId: o,
    contextSummaryZh: u.join(" · "),
    questionZh: s ? "当前处于离线模式，是否一键降级为本地 $0.00 通道继续？" : r ? "外部按量计费单价未知，确认继续执行或改走本地 $0.00 通道？" : `本次精修预计花费 $${e.totalEstimatedCostUsd.toFixed(2)}，确认开始生成吗？`,
    options: m,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    planId: e.planId,
    createdAtIso: d
  });
}
function Ei(e, t) {
  const a = Date.now(), o = Ti.parse(t), r = o.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = ve.parse(
    o.budgetGuard ?? e.budgetGuard ?? ot
  ), d = ft(e.costLedger), i = B(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const v of c)
    l.set(v.fingerprintSha256, v);
  const u = Date.now(), f = [];
  let m = 0, h = 0;
  for (const v of o.steps) {
    const U = yi({
      normalizedPrompt: v.prompt,
      assetLockIds: v.assetLockIds,
      seedAnchor: v.seedAnchor ?? null,
      clipDurationSec: v.clipDurationSec,
      upstreamAudioHash: v.upstreamAudioHash,
      params: v.params
    }), w = l.get(U), te = v.reversible ?? v.kind !== "destructive_edit", Z = v.enabledByUser ?? !0, be = v.estimatedDurationSec ?? Math.max(1, v.clipDurationSec * 0.6);
    if (w && v.kind !== "destructive_edit") {
      const ze = w.savedBaselineCostUsd > 0 ? w.savedBaselineCostUsd : v.baselinePaidCostUsd ?? v.externalUnitPriceUsd ?? 0.35;
      h += ze, f.push(
        _e.parse({
          stepId: v.stepId,
          labelZh: v.labelZh,
          targetClipIds: v.targetClipIds.length > 0 ? v.targetClipIds : w.targetClipIds,
          routeTier: "cached_reuse",
          providerId: w.providerId,
          cacheHit: !0,
          inputFingerprintSha256: U,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: Z,
          assetLockIds: v.assetLockIds.length > 0 ? v.assetLockIds : w.assetLockIds,
          ...v.seedAnchor !== void 0 && v.seedAnchor !== null ? { seedAnchor: v.seedAnchor } : w.seedAnchor !== null ? { seedAnchor: w.seedAnchor } : {}
        })
      );
      continue;
    }
    if (Ri.has(v.kind)) {
      const ze = v.baselinePaidCostUsd ?? 0.15;
      h += ze, f.push(
        _e.parse({
          stepId: v.stepId,
          labelZh: v.labelZh,
          targetClipIds: v.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: U,
          estimatedCostUsd: 0,
          estimatedDurationSec: be,
          reversible: te,
          enabledByUser: Z,
          ...v.assetLockIds.length > 0 ? { assetLockIds: v.assetLockIds } : {},
          ...v.seedAnchor !== void 0 && v.seedAnchor !== null ? { seedAnchor: v.seedAnchor } : {}
        })
      );
      continue;
    }
    if (v.kind === "destructive_edit") {
      f.push(
        _e.parse({
          stepId: v.stepId,
          labelZh: v.labelZh,
          targetClipIds: v.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: U,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: Z
        })
      );
      continue;
    }
    const he = v.externalProviderId ?? "mcp.external.hero-video", Ie = !!o.offlineMode || v.externalHealthy === !1, $e = !Ie && (v.externalUnitPriceUsd === void 0 || v.externalUnitPriceUsd === null), nt = Ie || $e ? 0 : B(v.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    Z && !Ie && (m = B(
      m + nt,
      "totalEstimatedCostUsd"
    )), f.push(
      _e.parse({
        stepId: v.stepId,
        labelZh: v.labelZh,
        targetClipIds: v.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: he,
        cacheHit: !1,
        inputFingerprintSha256: U,
        estimatedCostUsd: nt,
        estimatedDurationSec: be,
        reversible: te,
        enabledByUser: Z,
        ...$e ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...Ie ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...v.assetLockIds.length > 0 ? { assetLockIds: v.assetLockIds } : {},
        ...v.seedAnchor !== void 0 && v.seedAnchor !== null ? { seedAnchor: v.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - u;
  m = B(
    m,
    "totalEstimatedCostUsd"
  ), h = Je(h);
  const k = f.some((v) => v.enabledByUser && !v.reversible), S = f.some(
    (v) => v.enabledByUser && !!v.priceUnknown
  ), C = f.some(
    (v) => v.enabledByUser && !!v.offlineUnavailable
  ), N = f.some(
    (v) => v.enabledByUser && v.routeTier === "external_paid_hero"
  ), p = Q(m, s.runCostCapUsd) || Q(
    d + m,
    s.projectCostCapUsd
  ) || Q(
    i + m,
    s.cycleCostCapUsd
  );
  let E = !1, b;
  k ? (E = !0, b = "DESTRUCTIVE_STEP") : p ? (E = !0, b = "BUDGET_CAP_EXCEEDED") : S || C ? (E = !0, b = "ASK_MODE_DEFAULT") : !N && m === 0 ? (E = !1, b = void 0) : r === "ask_before_generating" ? (E = !0, b = "ASK_MODE_DEFAULT") : (E = !1, b = void 0);
  const T = o.planId ?? `plan_${oe(`${e.id}:${e.revision}:${f.map((v) => v.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, $ = We.parse({
    planId: T,
    projectPath: o.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: f,
    totalEstimatedCostUsd: m,
    savedByCacheAndLocalUsd: h,
    projectSpentSoFarUsd: d,
    requiresManualApproval: E,
    ...b ? { pauseReason: b } : {}
  }), R = E ? mt($, {
    pausedNodeId: o.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: o.orcaNativeNeedsYouSync,
    createdAtIso: o.timestampIso
  }) : null;
  return {
    proposal: $,
    needsMeCard: R,
    elapsedMs: Date.now() - a,
    fingerprintDiffMs: _
  };
}
const xi = g({
  plan: We,
  action: A(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: ee(
    n().min(1),
    g({
      enabledByUser: x().optional(),
      downgradeToLocal: x().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: I().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: I().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: I().finite().min(0.1).max(1e5).optional(),
  replanSteps: y(Ya).optional(),
  tokenTtlMs: I().int().min(1).max(36e5).optional(),
  timestampIso: n().min(1).optional()
});
function qr(e, t) {
  const a = xi.parse(t), o = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== a.plan.baseRevision) {
    let v, U;
    if (a.replanSteps && a.replanSteps.length > 0) {
      const w = Ei(e, {
        projectPath: a.plan.projectPath,
        steps: a.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: o
      });
      v = w.proposal, U = w.needsMeCard ?? mt(v, { createdAtIso: o });
    } else
      v = We.parse({
        ...a.plan,
        planId: `${a.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: ft(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), U = mt(v, {
        createdAtIso: o
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${a.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: v,
      needsMeCard: U
    };
  }
  const r = ve.parse(
    e.budgetGuard ?? ot
  );
  let s;
  if (a.action === "raise_cap") {
    const v = a.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, a.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, U = a.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      v,
      Math.ceil((a.plan.projectSpentSoFarUsd + v) * 100) / 100
    ), w = a.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      U,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, a.plan.projectSpentSoFarUsd) + v) * 100
      ) / 100
    );
    s = ve.parse({
      ...r,
      runCostCapUsd: v,
      projectCostCapUsd: U,
      cycleCostCapUsd: w,
      autoFallbackToAskOnCap: !0
    });
  }
  const d = s ?? r;
  let i = 0, c = 0;
  const l = a.plan.steps.map((v) => {
    const U = a.stepOverrides?.[v.stepId], w = a.action === "downgrade_local" || !!U?.downgradeToLocal, te = U?.enabledByUser ?? v.enabledByUser, Z = Te(
      v.estimatedCostUsd,
      `step[${v.stepId}].estimatedCostUsd`
    );
    return w && v.routeTier === "external_paid_hero" ? (c += Z, _e.parse({
      ...v,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: te
    })) : (te && v.routeTier === "external_paid_hero" && (i = B(i + Z, "totalCost")), _e.parse({
      ...v,
      estimatedCostUsd: B(Z, "stepEstimated"),
      enabledByUser: te
    }));
  });
  if (l.some((v) => v.enabledByUser && v.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const u = ft(e.costLedger), f = B(
    Math.max(e.cycleSpentUsd ?? 0, u),
    "cycleSpentUsd"
  ), m = B(
    u + i,
    "projectedTotal"
  ), h = B(
    f + i,
    "projectedCycleTotal"
  );
  if (Q(i, d.runCostCapUsd) || Q(m, d.projectCostCapUsd) || Q(h, d.cycleCostCapUsd)) {
    const v = We.parse({
      ...a.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: Je(
        a.plan.savedByCacheAndLocalUsd + c
      ),
      requiresManualApproval: !0,
      pauseReason: "BUDGET_CAP_EXCEEDED"
    });
    return {
      ok: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `当前所选步骤预估 $${i.toFixed(2)} 超出预算上限（单次 $${d.runCostCapUsd.toFixed(2)} / 项目 $${d.projectCostCapUsd.toFixed(2)} / 周期 $${d.cycleCostCapUsd.toFixed(2)}）。`,
      needsMeCard: mt(v, {
        budgetGuard: d,
        createdAtIso: o
      })
    };
  }
  const _ = We.parse({
    ...a.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: Je(
      a.plan.savedByCacheAndLocalUsd + c
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), k = _.steps.filter((v) => v.enabledByUser), S = k.map((v) => v.stepId), C = {};
  for (const v of k)
    C[v.stepId] = v.routeTier === "external_paid_hero" ? v.estimatedCostUsd : 0;
  ia += 1;
  const N = Number.isFinite(Date.parse(o)) ? Date.parse(o) : Date.now(), p = a.tokenTtlMs ?? gi, E = new Date(N + p).toISOString(), T = {
    tokenId: `apv_${oe(`${e.id}:${_.planId}:${_.baseRevision}:${S.join(",")}:${o}:${ia}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: S,
    approvedStepLimits: C,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: o,
    expiresAt: E
  }, $ = qa(T), R = Nt(
    ja.parse({
      ...T,
      signature: $
    })
  );
  return ki(R), {
    ok: !0,
    approvedPlan: _,
    approvalToken: R,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function st(e, t, a, o) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${a}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: X.parse({
      decisionId: `needs_invalid_cost_${e}_${t}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: t || "node_execution_plan",
      contextSummaryZh: `${a}，系统已拦截扣费并自动切回人工确认。`,
      questionZh: "检测到异常费用参数，是否改走本地 $0.00 通道或取消？",
      options: [
        {
          optionId: "opt_downgrade_local",
          labelZh: "改走本地 $0.00 通道（推荐）",
          recommended: !0,
          actionType: "downgrade_local"
        },
        {
          optionId: "opt_cancel_keep",
          labelZh: "停止保留现有成片",
          actionType: "cancel"
        }
      ],
      allowFreeformReply: !0,
      orcaNativeNeedsYouSync: !0,
      planId: e || "plan_invalid",
      createdAtIso: o
    })
  };
}
function Ni(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const a = ja.safeParse(e);
  if (!a.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const o = a.data, r = we.get(o.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...d } = o, i = qa(d);
  if (s !== i || s !== r.token.signature)
    return { valid: !1, reasonZh: "审批令牌签名校验失败（疑似被篡改）" };
  if (o.approvedBy !== "human_manual")
    return { valid: !1, reasonZh: "审批令牌签发者非人工确认" };
  if (o.planId !== t.planId || r.token.planId !== t.planId)
    return { valid: !1, reasonZh: "审批令牌与当前执行计划不匹配" };
  if (t.projectId !== void 0 && (o.projectId !== t.projectId || r.token.projectId !== t.projectId))
    return { valid: !1, reasonZh: "审批令牌与当前工程 ID 不匹配" };
  if (t.currentRevision !== void 0 && (o.baseRevision !== t.currentRevision || r.token.baseRevision !== t.currentRevision))
    return { valid: !1, reasonZh: "工程版本已变更，原审批令牌已失效" };
  const c = Date.parse(t.nowIso), l = Date.parse(o.expiresAt);
  if (!Number.isFinite(c) || !Number.isFinite(l) || c > l)
    return { valid: !1, reasonZh: "审批令牌已过期，请重新确认费用" };
  if (!o.approvedStepIds.includes(t.stepId) || !Object.prototype.hasOwnProperty.call(o.approvedStepLimits, t.stepId))
    return { valid: !1, reasonZh: "审批令牌未覆盖当前步骤" };
  const u = r.token.approvedStepLimits[t.stepId];
  if (u === void 0 || Q(t.stepEstimatedCostUsd, u))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(u ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (Q(
    t.runSpentSoFarUsd + t.stepEstimatedCostUsd,
    r.token.maxApprovedCostUsd
  ))
    return {
      valid: !1,
      reasonZh: `累计费用超出令牌总授权上限 $${r.token.maxApprovedCostUsd.toFixed(2)}`
    };
  if (r.consumedSteps.has(t.stepId)) {
    const f = r.activeRetryLeases.get(t.stepId);
    if (!t.retryLeaseId || f !== t.retryLeaseId)
      return {
        valid: !1,
        reasonZh: "审批令牌已被消费使用，禁止重放（ANTI_REPLAY）"
      };
  }
  return { valid: !0, record: r };
}
function Mi(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), a = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", o = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = ve.safeParse(e.budgetGuard);
  if (!r.success)
    return st(
      a,
      o,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, d = _e.safeParse(e.step);
  if (!d.success)
    return st(
      a,
      o,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = d.data;
  if (!Ae(e.runSpentSoFarUsd) || !Ae(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Ae(e.cycleSpentSoFarUsd))
    return st(
      a,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return st(
      a,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const c = He.safeParse(
    e.permissionMode
  ), l = c.success ? c.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const u = Ni(e.approvalToken, {
    planId: a,
    projectId: e.projectId,
    currentRevision: e.currentRevision,
    stepId: i.stepId,
    stepEstimatedCostUsd: i.estimatedCostUsd,
    runSpentSoFarUsd: e.runSpentSoFarUsd,
    nowIso: t,
    retryLeaseId: e.retryLeaseId
  });
  if (i.priceUnknown && !u.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `步骤「${i.labelZh}」为外部按量计费（单价未知），严禁静默自动扣费，需人工确认（${u.reasonZh ?? "需人工审批"}）。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: X.parse({
        decisionId: `needs_price_${a}_${i.stepId}`,
        triggerKind: "pre_generation_cost_approval",
        pausedNodeId: i.stepId,
        contextSummaryZh: `步骤「${i.labelZh}」外部按量计费（单价未知），系统已暂停等待确认。`,
        questionZh: "该外部步骤单价未知，是否确认执行或降级本地 $0.00？",
        options: [
          {
            optionId: "opt_downgrade_local",
            labelZh: "降级本地 $0.00（推荐）",
            recommended: !0,
            actionType: "downgrade_local"
          },
          {
            optionId: "opt_approve_unknown",
            labelZh: "确认继续外部调用",
            actionType: "approve_plan"
          },
          {
            optionId: "opt_cancel",
            labelZh: "取消",
            actionType: "cancel"
          }
        ],
        allowFreeformReply: !0,
        orcaNativeNeedsYouSync: !0,
        planId: a,
        createdAtIso: t
      })
    };
  if (l === "ask_before_generating" && !u.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `当前处于「生成前先询问」默认模式，已拦截外部付费步骤「${i.labelZh}」（预估 $${i.estimatedCostUsd.toFixed(2)}）：${u.reasonZh ?? "未经人工确认"}。`,
      needsMeCard: X.parse({
        decisionId: `needs_gate_${a}_${i.stepId}`,
        triggerKind: "pre_generation_cost_approval",
        pausedNodeId: i.stepId,
        contextSummaryZh: `已拦截未审批或令牌无效的外部付费调用「${i.labelZh}」（预估 $${i.estimatedCostUsd.toFixed(2)}），等待你确认。`,
        questionZh: `确认花费 $${i.estimatedCostUsd.toFixed(2)} 执行「${i.labelZh}」吗？`,
        options: [
          {
            optionId: "opt_approve_plan",
            labelZh: `确认生成 $${i.estimatedCostUsd.toFixed(2)}（推荐）`,
            recommended: !0,
            actionType: "approve_plan"
          },
          {
            optionId: "opt_downgrade_local",
            labelZh: "改走本地 $0.00 通道",
            actionType: "downgrade_local"
          },
          {
            optionId: "opt_cancel",
            labelZh: "取消",
            actionType: "cancel"
          }
        ],
        allowFreeformReply: !0,
        orcaNativeNeedsYouSync: !0,
        planId: a,
        createdAtIso: t
      })
    };
  if (e.stepRetryCount > s.maxRetriesPerStep)
    return {
      allowed: !1,
      statusCode: 429,
      code: "RETRY_LIMIT_REACHED",
      messageZh: `步骤「${i.labelZh}」连续重试已达上限（${s.maxRetriesPerStep} 次），已熔断停止、保留已完成步骤并自动切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: X.parse({
        decisionId: `needs_retry_${a}_${i.stepId}`,
        triggerKind: "budget_cap_exceeded",
        pausedNodeId: i.stepId,
        contextSummaryZh: `步骤「${i.labelZh}」重试次数超过上限（${s.maxRetriesPerStep} 次），已完成步骤已安全缓存，不会重复扣费。`,
        questionZh: "已触发连续重试熔断，请选择下一步处理方式？",
        options: [
          {
            optionId: "opt_downgrade_local",
            labelZh: "改走本地 $0.00 通道（推荐）",
            recommended: !0,
            actionType: "downgrade_local"
          },
          {
            optionId: "opt_cancel_keep",
            labelZh: "停止保留现有成片",
            actionType: "cancel"
          }
        ],
        allowFreeformReply: !0,
        orcaNativeNeedsYouSync: !0,
        planId: a,
        createdAtIso: t
      })
    };
  const f = e.runSpentSoFarUsd + i.estimatedCostUsd, m = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (Q(f, s.runCostCapUsd) || Q(m, s.projectCostCapUsd) || Q(_, s.cycleCostCapUsd)) {
    const k = Math.ceil(
      Math.max(s.runCostCapUsd + 1, f + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${f.toFixed(2)}（项目累计 $${m.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: X.parse({
        decisionId: `needs_cap_${a}_${i.stepId}`,
        triggerKind: "budget_cap_exceeded",
        pausedNodeId: i.stepId,
        contextSummaryZh: `本次已花 $${e.runSpentSoFarUsd.toFixed(2)}，继续「${i.labelZh}」(+$${i.estimatedCostUsd.toFixed(2)}) 将超出 $${s.runCostCapUsd.toFixed(2)} 单次 / $${s.projectCostCapUsd.toFixed(2)} 项目 / $${s.cycleCostCapUsd.toFixed(2)} 周期上限；已完成步骤已缓存。`,
        questionZh: "已触发预算熔断，接下来希望如何处理？",
        options: [
          {
            optionId: "opt_downgrade_local",
            labelZh: "改走本地 $0.00 通道（推荐）",
            recommended: !0,
            actionType: "downgrade_local"
          },
          {
            optionId: "opt_raise_cap",
            labelZh: `提高本次上限至 $${k.toFixed(2)} 并继续`,
            actionType: "raise_cap",
            payload: { runCostCapUsd: k }
          },
          {
            optionId: "opt_cancel_keep",
            labelZh: "停止保留现有成片",
            actionType: "cancel"
          }
        ],
        allowFreeformReply: !0,
        orcaNativeNeedsYouSync: !0,
        planId: a,
        createdAtIso: t
      })
    };
  }
  return u.valid && u.record && (u.record.consumedSteps.add(i.stepId), e.retryLeaseId && u.record.activeRetryLeases.set(i.stepId, e.retryLeaseId)), {
    allowed: !0,
    approvedBy: u.valid ? u.record.token.approvedBy : "auto_within_budget_cap"
  };
}
async function Yr(e, t, a) {
  const o = a.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = ve.parse(
    e.budgetGuard ?? ot
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const d = ft(e.costLedger), i = B(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = [], l = [], u = [], f = [];
  let m = 0;
  const h = `lease_${oe(`${e.id}:${t.planId}:${o()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), c.push(_.stepId);
        continue;
      }
      let k = 0;
      for (; ; ) {
        const S = Mi({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: m,
          projectSpentSoFarUsd: d,
          cycleSpentSoFarUsd: i,
          stepRetryCount: k,
          approvalToken: a.approvalToken,
          nowIso: o(),
          retryLeaseId: h
        });
        if (!S.allowed)
          return S.fallbackPermissionMode && (s = S.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: S.code,
            statusCode: S.statusCode,
            messageZh: S.messageZh,
            completedStepIds: c,
            skippedCachedStepIds: l,
            newLedgerEntries: u,
            newCacheEntries: f,
            nextPermissionMode: s,
            needsMeCard: S.needsMeCard,
            totalRunSpentUsd: B(m, "totalRunSpentUsd")
          };
        const C = await a.executeStep(_, k);
        if (C.ok) {
          const N = o(), p = C.actualCostUsd !== void 0 ? C.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Ae(p))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(p)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: f,
              nextPermissionMode: s,
              needsMeCard: X.parse({
                decisionId: `needs_bad_cost_${t.planId}_${_.stepId}`,
                triggerKind: "budget_cap_exceeded",
                pausedNodeId: _.stepId,
                contextSummaryZh: `外部服务返回非有限或负数实际费用，系统已安全拦截记账并保留此前已完成的 ${c.length} 个步骤。`,
                questionZh: "检测到外部服务费用异常，是否改走本地 $0.00 通道或停止保留成片？",
                options: [
                  {
                    optionId: "opt_downgrade_local",
                    labelZh: "改走本地 $0.00 通道（推荐）",
                    recommended: !0,
                    actionType: "downgrade_local"
                  },
                  {
                    optionId: "opt_cancel_keep",
                    labelZh: "停止保留现有成片",
                    actionType: "cancel"
                  }
                ],
                allowFreeformReply: !0,
                orcaNativeNeedsYouSync: !0,
                planId: t.planId,
                createdAtIso: N
              }),
              totalRunSpentUsd: B(m, "totalRunSpentUsd")
            };
          const E = _.routeTier === "external_paid_hero" ? B(p, "actualCostUsd") : 0, b = B(
            m + E,
            "runSpentUsd"
          ), T = B(
            d + b,
            "projectSpentUsd"
          );
          u.push(
            Ha.parse({
              entryId: `led_${oe(`${t.planId}:${_.stepId}:${N}:${u.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: E,
              approvedBy: S.approvedBy,
              createdAtIso: N
            })
          ), f.push(
            za.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: C.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: E > 0 ? E : 0.35,
              cachedAtIso: N
            })
          ), c.push(_.stepId), m = b;
          const $ = B(
            i + m,
            "cycleSpentUsd"
          );
          if (Q(m, r.runCostCapUsd) || Q(T, r.projectCostCapUsd) || Q($, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const R = Math.ceil(
              Math.max(r.runCostCapUsd + 1, m + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${E.toFixed(2)} 使本次累计达 $${m.toFixed(2)}（项目累计 $${T.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: f,
              nextPermissionMode: s,
              needsMeCard: X.parse({
                decisionId: `needs_reconcile_cap_${t.planId}_${_.stepId}`,
                triggerKind: "budget_cap_exceeded",
                pausedNodeId: _.stepId,
                contextSummaryZh: `外部实际结算费用使累计花费超出预算上限（单次 $${r.runCostCapUsd.toFixed(2)} / 项目 $${r.projectCostCapUsd.toFixed(2)}），已完成步骤已缓存并暂停后续步骤。`,
                questionZh: "实际费用已触发预算熔断，接下来希望如何处理？",
                options: [
                  {
                    optionId: "opt_downgrade_local",
                    labelZh: "改走本地 $0.00 通道（推荐）",
                    recommended: !0,
                    actionType: "downgrade_local"
                  },
                  {
                    optionId: "opt_raise_cap",
                    labelZh: `提高本次上限至 $${R.toFixed(2)} 并继续`,
                    actionType: "raise_cap",
                    payload: { runCostCapUsd: R }
                  },
                  {
                    optionId: "opt_cancel_keep",
                    labelZh: "停止保留现有成片",
                    actionType: "cancel"
                  }
                ],
                allowFreeformReply: !0,
                orcaNativeNeedsYouSync: !0,
                planId: t.planId,
                createdAtIso: N
              }),
              totalRunSpentUsd: m
            };
          }
          break;
        }
        if (k += 1, _.routeTier !== "external_paid_hero" && k > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const N = o();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${_.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: c,
            skippedCachedStepIds: l,
            newLedgerEntries: u,
            newCacheEntries: f,
            nextPermissionMode: s,
            needsMeCard: X.parse({
              decisionId: `needs_retry_${t.planId}_${_.stepId}`,
              triggerKind: "budget_cap_exceeded",
              pausedNodeId: _.stepId,
              contextSummaryZh: `步骤「${_.labelZh}」连续重试已达上限（${r.maxRetriesPerStep} 次），已完成步骤已缓存保留。`,
              questionZh: "已触发重试熔断，是否停止并保留已完成成片？",
              options: [
                {
                  optionId: "opt_cancel_keep",
                  labelZh: "停止保留现有成片（推荐）",
                  recommended: !0,
                  actionType: "cancel"
                }
              ],
              allowFreeformReply: !0,
              orcaNativeNeedsYouSync: !0,
              planId: t.planId,
              createdAtIso: N
            }),
            totalRunSpentUsd: B(m, "totalRunSpentUsd")
          };
        }
      }
    }
    return {
      ok: !0,
      messageZh: `执行完成：共完成 ${c.length} 步（缓存复用 ${l.length} 步），本次实际花费 $${m.toFixed(2)}。`,
      completedStepIds: c,
      skippedCachedStepIds: l,
      newLedgerEntries: u,
      newCacheEntries: f,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: B(m, "totalRunSpentUsd")
    };
  } finally {
    Ci(
      a.approvalToken?.tokenId,
      h
    );
  }
}
function $i(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function At(e, t, a, o) {
  const r = Te(t, `${e}.capUsd`), s = Te(a, `${e}.spentUsd`), d = Te(o, `${e}.reservedUsd`), i = B(
    s + d,
    `${e}.effectiveUsedUsd`
  ), c = B(
    Math.max(0, r - i),
    `${e}.remainingUsd`
  ), l = r > 0 ? i / r : 1;
  return Object.freeze({
    tier: e,
    capUsd: r,
    spentUsd: s,
    reservedUsd: d,
    effectiveUsedUsd: i,
    remainingUsd: c,
    ratio: l,
    tone: $i(l)
  });
}
function Wr(e) {
  const t = ve.parse(
    e.budgetGuard ?? ot
  ), a = e.runSpentUsd ?? 0, o = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, o), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: At("run", t.runCostCapUsd, a, s),
    project: At(
      "project",
      t.projectCostCapUsd,
      o,
      s
    ),
    cycle: At("cycle", t.cycleCostCapUsd, r, s)
  });
}
const Oi = A([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Pi = A([
  "manual_only",
  "authorized_bot_auto"
]), Ui = A([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), wi = g({
  trackId: n().min(1),
  clipId: n().min(1),
  paramGroup: Ui
}), Wa = g({
  avSyncAndBeatScore: I().finite().min(0).max(100),
  assetConsistencyScore: I().finite().min(0).max(100),
  broadcastAudioScore: I().finite().min(0).max(100),
  narrativeIntegrityScore: I().finite().min(0).max(100),
  weightedTotal: I().finite().min(0).max(100),
  hardViolations: y(n().min(1))
}), Fi = A([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), ht = g({
  candidateId: n().min(1),
  origin: Fi,
  authorBotIds: y(n().min(1)).min(1),
  hasDestructiveDelete: x(),
  hasNarrativeRewrite: x().optional(),
  score: Wa,
  summaryZh: n().min(1),
  patchPayload: re
}), _t = g({
  mode: Pi.default("manual_only"),
  allowedArbiterBotIds: y(n().min(1)).default([]),
  minOutcomeScore: I().finite().min(0).max(100).default(85),
  minLeadMargin: I().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: O(!0).default(!0),
  requireZeroHardViolations: O(!0).default(!0)
}), Mt = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Di = xe([
  O("human_manual"),
  n().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Xa = g({
  auditId: n().min(1),
  conflictId: n().min(1),
  resolvedBy: Di,
  conflictingActors: y(n().min(1)),
  chosenCandidateId: n().min(1),
  scoreDeltaSummary: n().min(1),
  rationaleZh: n().min(1),
  preMergeSnapshotId: n().min(1),
  resolvedAtIso: n().min(1),
  appliedRevision: D.optional(),
  policySnapshot: _t.optional()
}), Qa = g({
  snapshotId: n().min(1),
  conflictId: n().min(1),
  auditId: n().min(1),
  capturedAtIso: n().min(1),
  baseRevision: D,
  tracks: y(ka),
  nodeGraphs: y(Ca),
  luts: y(Bt),
  audioMixSpec: Vt.optional(),
  voiceProfiles: y(Zt).optional(),
  pendingBotPatches: y(re),
  rolledBackProposals: y(re)
}), Li = A([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Bi = g({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mergedAtIso: n().min(1),
  reasonCode: O("CASCADING_CONFLICT")
}), De = g({
  conflictId: n().min(1),
  domains: y(Oi).min(1),
  baseRevision: D,
  status: Li,
  touchedKeys: y(wi),
  sourcePatches: y(re).min(1),
  candidates: y(ht).min(1),
  recommendedCandidateId: n().min(1).nullable(),
  leadMargin: I().finite(),
  rationaleZh: n().min(1),
  failingQcItemsZh: y(n().min(1)).optional(),
  cascadingConflict: x().optional(),
  cascadingEvents: y(Bi).optional(),
  createdAtIso: n().min(1),
  updatedAtIso: n().min(1),
  resolvedAuditId: n().min(1).optional()
});
function $t(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((a) => $t(a));
  const t = {};
  for (const [a, o] of Object.entries(e))
    t[a] = $t(o);
  return t;
}
function Zi(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : $t(e);
}
function ie(e) {
  return Zi(e);
}
class Xr {
  _current;
  _undoStack = [];
  _redoStack = [];
  _maxDepth;
  _now;
  constructor(t, a = {}) {
    const o = a.maxDepth ?? 100;
    if (!Number.isInteger(o) || o < 1)
      throw new RangeError(
        `CommandHistory maxDepth must be an integer >= 1, received ${o}`
      );
    this._current = ie(t), this._maxDepth = o, this._now = a.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return ie(this._current);
  }
  get canUndo() {
    return this._undoStack.length > 0;
  }
  get canRedo() {
    return this._redoStack.length > 0;
  }
  get undoStackSize() {
    return this._undoStack.length;
  }
  get redoStackSize() {
    return this._redoStack.length;
  }
  get maxDepth() {
    return this._maxDepth;
  }
  getUndoLabels() {
    return this._undoStack.map((t) => t.label);
  }
  getRedoLabels() {
    return this._redoStack.map((t) => t.label);
  }
  execute(t) {
    const a = ie(this._current), o = ie(this._current), r = ie(t.apply(o));
    return this._undoStack.push({
      label: t.label,
      before: a,
      after: r,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = r, ie(this._current);
  }
  push(t, a) {
    return this.execute({
      label: t,
      apply: () => a
    });
  }
  undo() {
    const t = this._undoStack.pop();
    return t ? (this._redoStack.push(t), this._current = ie(t.before), ie(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = ie(t.after), ie(this._current)) : null;
  }
  reset(t) {
    this._current = ie(t), this._undoStack = [], this._redoStack = [];
  }
}
const j = I().finite().int().nonnegative(), Se = I().finite().int().positive(), Vi = A(["select", "blade"]), Gi = A([
  "video",
  "take",
  "audio",
  "subtitle"
]);
g({
  activeTool: Vi,
  snappingEnabled: x(),
  snapTolerancePx: I().finite().positive(),
  zoomPxPerSec: I().finite().positive(),
  playheadFrame: j,
  selectedClipIds: y(n().min(1)),
  hoveredBladeFrame: j.nullable(),
  activeSnapGuideFrame: j.nullable(),
  inlineEditingSubtitleId: n().min(1).nullable()
}).strict();
const Ki = g({
  op: O("split_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  atFrame: j
}).strict(), Hi = g({
  op: O("move_clip"),
  clipId: n().min(1),
  targetTrackId: n().min(1),
  newStartFrame: j
}).strict(), zi = g({
  op: O("trim_clip"),
  clipId: n().min(1),
  edge: A(["in", "out"]),
  newFrame: j
}).strict(), ji = g({
  op: O("ripple_delete_clip"),
  trackId: n().min(1),
  clipId: n().min(1)
}).strict(), qi = g({
  op: O("insert_clip"),
  trackId: n().min(1),
  mediaAssetId: n().min(1),
  atFrame: j,
  durationFrames: Se,
  mode: A(["insert", "append"])
}).strict(), Yi = g({
  op: O("close_gaps"),
  trackId: n().min(1)
}).strict(), Wi = g({
  op: O("snap_to_beats"),
  trackId: n().min(1),
  clipIds: y(n().min(1)).optional(),
  beatKind: A(["downbeat", "all"]).optional()
}).strict(), Xi = g({
  op: O("upsert_subtitle_cue"),
  cueId: n().min(1).optional(),
  startFrame: j,
  endFrame: Se,
  text: n().trim().min(1)
}).strict(), Qi = g({
  op: O("toggle_track"),
  trackId: n().min(1),
  flag: A(["solo", "mute", "locked"]),
  value: x()
}).strict(), Ji = Ke("op", [
  Ki,
  Hi,
  zi,
  ji,
  qi,
  Yi,
  Wi,
  Xi,
  Qi
]), Ja = Ji.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: J.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), es = g({
  clipId: n().min(1),
  label: n().min(1),
  mediaAssetId: n().min(1),
  startFrame: j,
  endFrame: Se,
  sourceInFrame: j,
  sourceOutFrame: Se
}).strict(), ts = g({
  trackId: n().min(1),
  kind: Gi,
  name: n().min(1),
  solo: x(),
  mute: x(),
  locked: x(),
  clips: y(es)
}).strict(), as = g({
  cueId: n().min(1),
  startFrame: j,
  endFrame: Se,
  text: n().min(1)
}).strict(), os = g({
  frame: j,
  kind: A(["downbeat", "beat"]),
  strength: I().finite().min(0).max(1)
}).strict(), ns = g({
  mediaAssetId: n().min(1),
  label: n().min(1),
  kind: A(["video", "image", "audio"]),
  durationFrames: Se
}).strict(), is = g({
  trackId: n().min(1),
  startFrame: j,
  endFrame: Se
}).strict(), ss = g({
  projectPath: n().min(1).nullable(),
  revision: D,
  fps: I().finite().positive(),
  durationFrames: Se,
  playheadFrame: j,
  selectedClipIds: y(n().min(1)),
  tracks: y(ts),
  subtitles: y(as),
  beatMarkers: y(os),
  availableMedia: y(ns),
  gapsDetected: y(is)
}).strict();
g({
  projectPath: n().min(1).nullable().optional()
}).strict();
const rs = g({
  projectPath: n().min(1).optional(),
  expectedRevision: D,
  botId: n().min(1),
  role: gt,
  mode: O("propose_only"),
  targetAnchor: at,
  actionBubbleZh: n().trim().min(1),
  operations: y(Ja).min(1),
  nowIso: n().min(1).optional()
}).strict(), ds = g({
  valid: x(),
  gapCount: j,
  overlapCount: j,
  outOfBoundsCount: j
}).strict(), eo = g({
  proposalId: n().min(1),
  expectedRevision: D,
  botId: n().min(1),
  role: gt,
  mode: O("propose_only"),
  targetAnchor: at,
  actionBubbleZh: n().min(1),
  operations: y(Ja).min(1),
  requiresNeedsMe: x(),
  needsMeDecisionId: n().min(1).optional(),
  appliedToMainTrack: O(!1),
  selfQc: ds,
  createdAtIso: n().min(1)
}).strict(), to = A([
  "fal",
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
A([
  "image",
  "video",
  "motion_graphic"
]);
const cs = A(["image", "video"]), ao = A(["single", "multi_model"]), oo = A([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), no = A([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
g({
  providerId: to,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: oo,
  encryptedBlobBase64: n().min(1),
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: no
}).strict();
g({
  providerId: to,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: oo,
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: no
}).strict();
const io = A([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), ls = /^[a-z0-9-]+\/[a-z0-9._/-]+$/;
function us(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || !ls.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const a of t)
    if (a.length === 0 || a === "." || a === ".." || a.startsWith(".") || a.endsWith("."))
      return !1;
  return !0;
}
const vt = n().refine(
  us,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), St = g({
  modelId: vt,
  displayName: n().trim().min(1).max(120),
  modality: cs,
  isCustomEndpoint: x(),
  supportsImageToVideo: x(),
  estimatedUnitCostUsd: I().finite().min(0).max(100).nullable(),
  typicalLatencySec: I().finite().positive().max(600),
  strengthTags: y(io).min(1)
}).strict(), Ht = g({
  localMotionGraphicAlwaysOn: O(!0).default(!0),
  preferMotionGraphicForGraphics: x().default(!0),
  enabledModelIds: y(vt).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: y(St).default([]),
  defaultDispatchMode: ao.default("single"),
  maxConcurrentCompareModels: I().int().min(1).max(3).default(2)
}).strict(), so = A([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), ms = A([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), ke = g({
  shotId: n().min(1),
  shotSemanticClass: so,
  chosenChannel: ms,
  selectedModelIds: y(vt),
  estimatedCostUsd: I().finite().min(0),
  rationaleZh: n().min(1)
}).strict(), ps = A([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
g({
  jobId: n().min(1),
  endpointId: vt,
  requestId: n().min(1),
  status: ps,
  queuePosition: I().int().min(0).optional(),
  statusUrl: n().min(1),
  responseUrl: n().min(1),
  cancelUrl: n().min(1),
  downloadedLocalPath: n().min(1).optional()
}).strict();
const ro = Object.freeze(
  [
    {
      modelId: "fal-ai/flux-pro/v1.1",
      displayName: "FLUX 1.1 Pro（写实商业静帧）",
      modality: "image",
      isCustomEndpoint: !1,
      supportsImageToVideo: !1,
      estimatedUnitCostUsd: 0.04,
      typicalLatencySec: 5,
      strengthTags: ["photoreal", "product_sku", "typography"]
    },
    {
      modelId: "fal-ai/flux/dev",
      displayName: "FLUX Dev（快速分镜草图）",
      modality: "image",
      isCustomEndpoint: !1,
      supportsImageToVideo: !1,
      estimatedUnitCostUsd: 0.025,
      typicalLatencySec: 3,
      strengthTags: ["fast_draft", "product_sku"]
    },
    {
      modelId: "fal-ai/flux-pro/kontext",
      displayName: "FLUX Kontext Pro（主体一致性静帧）",
      modality: "image",
      isCustomEndpoint: !1,
      supportsImageToVideo: !1,
      estimatedUnitCostUsd: 0.05,
      typicalLatencySec: 6,
      strengthTags: ["photoreal", "product_sku"]
    },
    {
      modelId: "fal-ai/kling-video/v2/master/image-to-video",
      displayName: "Kling 2.0 Master（电影级图生视频）",
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: !0,
      estimatedUnitCostUsd: 0.35,
      typicalLatencySec: 38,
      strengthTags: ["cinematic_motion", "product_sku"]
    },
    {
      modelId: "fal-ai/veo3",
      displayName: "Veo 3（写实商业大片主镜）",
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: !0,
      estimatedUnitCostUsd: 0.45,
      typicalLatencySec: 42,
      strengthTags: ["cinematic_motion", "photoreal"]
    },
    {
      modelId: "fal-ai/minimax/video-01",
      displayName: "MiniMax Video-01（轻量动态预览）",
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: !0,
      estimatedUnitCostUsd: 0.22,
      typicalLatencySec: 26,
      strengthTags: ["fast_draft", "cinematic_motion"]
    },
    {
      modelId: "fal-ai/wan-pro/image-to-video",
      displayName: "Wan Pro I2V（高速商品动效）",
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: !0,
      estimatedUnitCostUsd: 0.25,
      typicalLatencySec: 28,
      strengthTags: ["fast_draft", "product_sku"]
    },
    {
      modelId: "fal-ai/bytedance/seedance/v1/pro/image-to-video",
      displayName: "Seedance v1 Pro（高质感运镜）",
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: !0,
      estimatedUnitCostUsd: 0.32,
      typicalLatencySec: 34,
      strengthTags: ["cinematic_motion", "photoreal"]
    }
  ].map(
    (e) => Object.freeze(
      St.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), fs = Object.freeze(
  Ht.parse({
    localMotionGraphicAlwaysOn: !0,
    preferMotionGraphicForGraphics: !0,
    enabledModelIds: [
      "fal-ai/flux-pro/v1.1",
      "fal-ai/kling-video/v2/master/image-to-video"
    ],
    customFalEndpoints: [],
    defaultDispatchMode: "single",
    maxConcurrentCompareModels: 2
  })
);
function hs(e = [], t = ro) {
  const a = /* @__PURE__ */ new Map();
  for (const o of t)
    a.set(o.modelId, o);
  for (const o of e)
    a.set(o.modelId, St.parse(o));
  return Array.from(a.values());
}
const bt = A([
  "orca-plugin",
  "desktop-standalone"
]), sa = g({
  carrierMode: bt,
  embedBotChat: x(),
  showPluginConfigSidebar: x(),
  canJumpToOrcaGroup: x()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: J.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: J.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function Qr(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? sa.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : sa.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const Is = A([
  "orca_real_bot",
  "builtin_local_perspective"
]), co = A([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), gs = g({
  hasVideoStudioMcp: x(),
  installedOvsSkills: y(n().min(1)),
  soulCapabilityTag: x(),
  explicitProjectBinding: x()
}).strict(), lo = g({
  botId: n().min(1),
  displayName: n().min(1),
  agent: n().min(1),
  origin: Is,
  linkState: co,
  paused: x(),
  isDefaultLead: x(),
  specialtySummary: n().min(1),
  signals: gs
}).strict(), _s = g({
  proposalId: n().min(1),
  titleZh: n().min(1),
  authorBotName: n().min(1),
  status: A(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: n().min(1)
}).strict(), Jr = g({
  activeProjectPath: n().min(1).nullable(),
  editorOpen: x(),
  mcpServerStatus: A(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: n().min(1).nullable(),
  defaultResponderBotId: n().min(1).nullable(),
  discoveredBots: y(lo),
  defaultPermissionMode: He,
  defaultCostCapUsd: I().finite().min(0.1).max(100),
  recentProposals: y(_s)
}).strict(), vs = g({
  command: n().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  available: x(),
  unavailableReasonZh: n().min(1).optional()
}).strict(), Ss = g({
  skillId: n().min(1),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  triggerPromptZh: n().min(1)
}).strict(), bs = g({
  serverId: n().min(1),
  labelZh: n().min(1),
  status: A(["ready", "offline", "setup_required"]),
  toolCount: I().int().min(0)
}).strict(), ks = g({
  harnessId: n().min(1),
  supportsMultimodalFiles: x(),
  slashCommands: y(vs),
  installedSkills: y(Ss),
  mcpServers: y(bs),
  supportsThinkingStream: x(),
  supportsToolCallInspection: x(),
  supportsInterruptAndQueue: x(),
  supportsNativeSessionHandoff: x()
}).strict(), Cs = A([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), ys = g({
  callId: n().min(1),
  toolName: n().min(1),
  argsPreview: n(),
  durationMs: I().finite().min(0),
  status: A(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: n()
}).strict(), As = g({
  workerId: n().min(1),
  labelZh: n().min(1),
  status: A(["running", "done", "blocked"]),
  targetAnchor: n().min(1).optional()
}).strict(), Ts = g({
  artifactId: n().min(1),
  kind: A(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: n().min(1),
  uriOrPath: n().min(1)
}).strict(), uo = g({
  turnId: n().min(1),
  state: Cs,
  thinkingSummary: n().optional(),
  toolCalls: y(ys),
  workerLinks: y(As).optional(),
  artifactLinks: y(Ts).optional(),
  orcaChatId: n().min(1).optional()
}).strict(), zt = g({
  attachmentId: n().min(1),
  kind: A(["image", "video", "audio", "project", "file"]),
  filePath: n().min(1),
  displayName: n().min(1),
  mimeType: n().min(1).optional(),
  sizeBytes: I().int().min(0).optional()
}).strict(), mo = A([
  "user",
  "bot",
  "system"
]), Rs = g({
  messageId: n().min(1),
  senderType: mo,
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: y(zt).optional(),
  slashCommand: n().min(1).optional(),
  mentions: y(n().min(1)),
  routedToBotIds: y(n().min(1)),
  sourceCarrier: bt,
  turnTrace: uo.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1)
}).strict(), Es = A([
  "orca_linked_group",
  "local_builtin_studio"
]), xs = g({
  roomMode: Es,
  defaultResponderBotId: n().min(1).nullable(),
  linkedBotIds: y(n().min(1)),
  messages: y(Rs)
}).strict(), Ns = Object.freeze([
  /(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{6,}/,
  /github_pat_[A-Za-z0-9_]{6,}/,
  /\bfal_[A-Za-z0-9._:-]{4,}/i,
  /\bKey\s+[A-Za-z0-9._~+/:=-]{4,}/,
  /\bBearer\s+[A-Za-z0-9._~+/:=-]{4,}/i,
  /\bsk-[A-Za-z0-9_-]{6,}/,
  /\bxox[baprs]-[A-Za-z0-9-]{6,}/,
  /\bAIza[0-9A-Za-z_-]{8,}/,
  /\bya29\.[0-9A-Za-z._-]{8,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|credential|authorization)\s*[:=]\s*[^\s,;'"}\]]+/i
]);
function Ms(e) {
  for (const t of Ns)
    if (t.test(e))
      return !0;
  return !1;
}
const $s = A([
  "orca_custom_editor",
  "desktop_app"
]), ed = g({
  schemaVersion: O(1),
  activeProjectPath: n().min(1).nullable(),
  activeProjectRevision: D,
  carrier: $s,
  defaultResponderBotId: n().min(1).nullable(),
  linkedStudioBots: y(n().min(1)),
  permissionMode: He,
  pendingNeedsMeIds: y(n().min(1)),
  updatedAtIso: n().min(1)
}).strict().superRefine((e, t) => {
  const a = (o, r) => {
    typeof o == "string" && Ms(o) && t.addIssue({
      code: J.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  a(e.activeProjectPath, ["activeProjectPath"]), a(e.defaultResponderBotId, ["defaultResponderBotId"]), a(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (o, r) => a(o, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (o, r) => a(o, ["pendingNeedsMeIds", r])
  );
}), td = g({
  status: Ea,
  orcaAppInstalled: x(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: x(),
  pluginInstalled: x(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1),
  discoveredBots: y(lo),
  linkedCount: I().int().min(0),
  capableUnboundCount: I().int().min(0),
  unrelatedHiddenCount: I().int().min(0),
  probeDurationMs: I().finite().min(0)
}).strict(), Ot = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: ye["director-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-storyboard-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  }),
  Object.freeze({
    botId: "visual-grade-bot",
    displayName: "视觉调色",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !1,
    specialtySummary: ye["visual-grade-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-color-grade-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  }),
  Object.freeze({
    botId: "audio-beat-bot",
    displayName: "音频节拍",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !1,
    specialtySummary: ye["audio-beat-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-beat-sync-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  }),
  Object.freeze({
    botId: "edit-export-bot",
    displayName: "字幕导出",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !1,
    specialtySummary: ye["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function ra(e) {
  const t = e && Ot.some((a) => a.botId === e) ? e : "director-bot";
  return Ot.map((a) => ({
    ...a,
    isDefaultLead: a.botId === t,
    signals: {
      ...a.signals,
      installedOvsSkills: [...a.signals.installedOvsSkills]
    }
  }));
}
function ad(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function od(e = [], t = [], a) {
  const o = e.filter(
    (s) => s.origin === "orca_real_bot" && s.linkState === "linked_ready"
  );
  return o.length > 0 ? {
    roomMode: "orca_linked_group",
    defaultResponderBotId: a && o.some((d) => d.botId === a) ? a : o.find((d) => d.isDefaultLead)?.botId ?? o[0].botId,
    linkedBotIds: o.map((d) => d.botId),
    messages: [...t]
  } : {
    roomMode: "local_builtin_studio",
    defaultResponderBotId: a && Ot.some((s) => s.botId === a) ? a : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function nd(e) {
  const { roomMode: t, orcaConnected: a } = e, o = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && a && o > 0;
  return ks.parse({
    harnessId: r ? "orca-native-harness-v1" : "ovs-local-builtin-harness-v1",
    supportsMultimodalFiles: !0,
    slashCommands: [
      {
        command: "/plan",
        labelZh: "生成预估与执行计划",
        descriptionZh: "按当前工程估算费用并展示缓存复用与付费步骤",
        available: !0
      },
      {
        command: "/grade",
        labelZh: "画面调色提案",
        descriptionZh: "生成暖调/电影感风格滤镜提案并开启分屏对比",
        available: !0
      },
      {
        command: "/beat-snap",
        labelZh: "节拍卡点对齐",
        descriptionZh: "按背景乐重拍自动对齐主轨剪辑点",
        available: !0
      },
      {
        command: "/route-models",
        labelZh: "智能镜头选模",
        descriptionZh: "预览文字动效 $0.00 本地与实拍主镜云端路由",
        available: !0
      },
      {
        command: "/handoff-orca",
        labelZh: "在 Orca 中续接",
        descriptionZh: "将当前工程会话无缝切换至 Orca 桌面端群聊",
        available: a,
        ...a ? {} : {
          unavailableReasonZh: "本机未连接 Orca 运行时（可点击上方查看安装指引）"
        }
      },
      {
        command: "/dispatch-group",
        labelZh: "派发真实多 Bot 群聊",
        descriptionZh: "通过 Orca 编排通道同步派发至已绑定的真实 Bot",
        available: r,
        ...r ? {} : {
          unavailableReasonZh: "需先在「管理可联动 Bots」中绑定至少 1 位真实 Orca Bot"
        }
      }
    ],
    installedSkills: [
      {
        skillId: "ovs-brand-15s",
        labelZh: "15s 品牌大片分镜",
        descriptionZh: "一键编排开场、主镜与落版节奏",
        triggerPromptZh: "帮我把当前 15 秒短片按品牌大片节奏优化分镜和暖色调色"
      },
      {
        skillId: "ovs-beat-tighten",
        labelZh: "副歌重拍卡点",
        descriptionZh: "收紧音乐重拍与镜头切换点",
        triggerPromptZh: "副歌重拍再卡紧一点，同时保持人声清晰"
      },
      {
        skillId: "ovs-caption-polish",
        labelZh: "片尾品牌字幕精修",
        descriptionZh: "统一中文主字幕风格与落版文案",
        triggerPromptZh: "更新片尾中文品牌字幕，突出核心卖点"
      }
    ],
    mcpServers: [
      {
        serverId: "video-studio",
        labelZh: r ? "视频工具服务（已连接）" : "本地视频引擎（离线可用）",
        status: r ? "ready" : "offline",
        toolCount: 11
      }
    ],
    supportsThinkingStream: !0,
    supportsToolCallInspection: !0,
    supportsInterruptAndQueue: !0,
    supportsNativeSessionHandoff: a
  });
}
function Os(e) {
  const t = [], a = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let o;
  for (; (o = a.exec(e)) !== null; ) {
    const r = (o[1] ?? o[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function Ps(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Us(e) {
  const t = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), a = [], o = /(?:^|[\s,，;；(（])@([A-Za-z0-9_\u4e00-\u9fff][A-Za-z0-9._\-\u4e00-\u9fff]*)/g;
  let r;
  for (; (r = o.exec(t)) !== null; ) {
    const s = r[1]?.trim();
    s && !a.includes(s) && a.push(s);
  }
  return a;
}
function ws(e, t) {
  const a = e.trim().toLowerCase();
  if (a)
    return t.find(
      (o) => o.botId.toLowerCase() === a || o.displayName.replace(/\s+/g, "").toLowerCase() === a
    );
}
function id(e, t, a) {
  const o = a.content.trim(), r = Os(o), s = Ps(o);
  if (o.length === 0 && (!a.attachments || a.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const d = e.roomMode === "local_builtin_studio" && t.length === 0 ? ra(e.defaultResponderBotId) : t, i = a.explicitMentions && a.explicitMentions.length > 0 ? Array.from(
    new Set(
      a.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Us(o);
  if (i.length > 0) {
    const u = [], f = [], m = [], h = [];
    for (const _ of i) {
      const k = ws(_, d);
      if (!k) {
        f.push(_);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (k.origin !== "orca_real_bot" || k.linkState !== "linked_ready" || !k.signals.hasVideoStudioMcp) {
          m.push(k.botId);
          continue;
        }
        if (k.paused) {
          h.push(k.botId);
          continue;
        }
      } else if (k.paused) {
        h.push(k.botId);
        continue;
      }
      u.includes(k.botId) || u.push(k.botId);
    }
    if (f.length > 0)
      return {
        ok: !1,
        statusCode: 400,
        code: "INVALID_MENTION_HANDLE",
        invalidHandles: f,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `未找到 @${f.join("、@")} 对应的成员，请从成员列表中点选有效对象。`
      };
    if (m.length > 0) {
      const _ = m.map((k) => {
        const S = d.find((C) => C.botId === k);
        return S ? S.displayName : k;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_UNBOUND",
        unboundBotIds: m,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${_.join("、")}」尚未绑定本工程或缺少视频工具连接，请先在「管理可联动 Bots」中一键加入后再 @ 派单。`
      };
    }
    if (h.length > 0) {
      const _ = h.map((k) => {
        const S = d.find((C) => C.botId === k);
        return S ? S.displayName : k;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: h,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${_.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
      };
    }
    return {
      ok: !0,
      statusCode: 200,
      roomMode: e.roomMode,
      mentions: u,
      routedToBotIds: u,
      // Explicitly preserve defaultResponderBotId unchanged!
      defaultResponderBotId: e.defaultResponderBotId,
      routingKind: "explicit_mention",
      isOfflineBuiltin: e.roomMode === "local_builtin_studio",
      ...s ? { slashCommand: s } : {},
      extractedFilePaths: r
    };
  }
  if (e.roomMode === "orca_linked_group") {
    const u = e.defaultResponderBotId;
    if (!u)
      return {
        ok: !1,
        statusCode: 409,
        code: "DEFAULT_LEAD_UNAVAILABLE",
        defaultResponderBotId: null,
        messageZh: "当前未指定默认负责人，消息未发送。请点击任意已绑定成员旁的皇冠图标设为「默认负责人」，或使用 @成员 直接点名。"
      };
    const f = d.find((m) => m.botId === u);
    return f ? f.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${f.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : f.origin !== "orca_real_bot" || f.linkState !== "linked_ready" || !f.signals.hasVideoStudioMcp ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${f.displayName}」缺少视频工具连接（video-studio MCP 未就绪），请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !0,
      statusCode: 200,
      roomMode: "orca_linked_group",
      mentions: [],
      routedToBotIds: [f.botId],
      defaultResponderBotId: f.botId,
      routingKind: "default_lead",
      isOfflineBuiltin: !1,
      ...s ? { slashCommand: s } : {},
      extractedFilePaths: r
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const c = d.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? d.filter((u) => u.origin === "builtin_local_perspective") : ra(e.defaultResponderBotId), l = c.find((u) => u.botId === e.defaultResponderBotId) ?? c[0];
  return {
    ok: !0,
    statusCode: 200,
    roomMode: "local_builtin_studio",
    mentions: [],
    routedToBotIds: [l.botId],
    defaultResponderBotId: l.botId,
    routingKind: "offline_builtin",
    isOfflineBuiltin: !0,
    ...s ? { slashCommand: s } : {},
    extractedFilePaths: r
  };
}
const qe = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: qe.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: qe.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: qe.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: qe.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: qe.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
g({
  messageId: n().min(1).optional(),
  senderType: mo.default("bot"),
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: y(zt).optional(),
  mentions: y(n().min(1)).default([]),
  routedToBotIds: y(n().min(1)).default([]),
  sourceCarrier: bt.default("orca-plugin"),
  turnTrace: uo.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1).optional()
}).strict();
g({
  content: n(),
  senderId: n().min(1).default("creator-local"),
  senderName: n().min(1).default("创作者"),
  explicitMentions: y(n().min(1)).optional(),
  attachments: y(zt).optional(),
  sourceCarrier: bt.default("desktop-standalone"),
  createdAtIso: n().min(1).optional()
}).strict();
const Fs = g({
  width: I().int().positive(),
  height: I().int().positive(),
  fps: I().finite().positive().min(Be).max(Qe),
  sampleRate: I().int().positive().default(48e3),
  colorSpace: A(["rec709", "srgb", "p3"]).default("rec709")
}), Me = g({
  schemaVersion: O(Ee),
  id: n().min(1),
  name: n().min(1),
  revision: D,
  settings: Fs,
  tracks: y(ka),
  nodeGraphs: y(Ca),
  luts: y(Bt),
  generationBatches: y(Bo),
  exportManifests: y(ti),
  playhead: H,
  selectedClipId: n().min(1).nullable().optional(),
  createdAt: n().min(1),
  updatedAt: n().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: y(Na).optional(),
  consistencyLocks: y(Ma).optional(),
  voiceProfiles: y(Zt).optional(),
  audioMixSpec: Vt.optional(),
  avSyncAnchors: y(Ra).optional(),
  referenceBreakdown: di.optional(),
  brandReplicationBrief: ci.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: y(ln).optional(),
  botActions: y(un).optional(),
  pendingBotPatches: y(re).optional(),
  orcaConnection: vn.optional(),
  githubBinding: bn.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: _t.optional(),
  conflictSessions: y(De).optional(),
  conflictAuditLog: y(Xa).optional(),
  conflictSnapshots: y(Qa).optional(),
  rolledBackAuditIds: y(n().min(1)).optional(),
  permissionMode: He.optional(),
  budgetGuard: ve.optional(),
  costLedger: y(Ha).optional(),
  stepFingerprintCache: y(za).optional(),
  pendingNeedsMeCards: y(X).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: y(eo).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Ht.optional(),
  cycleSpentUsd: I().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: y(n().min(1)).optional(),
  defaultResponderBotId: n().min(1).nullable().optional(),
  collaborationRoom: xs.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: n().min(1).nullable().optional()
});
function sd(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", a = e.name ?? "Orca Product Launch — 15s Promo", o = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, d = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(o)), c = i * 4, l = i * 6, u = i * 5, f = c + l + u, m = ya(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), h = "graph_hero_grade", _ = {
    schemaVersion: Ee,
    id: t,
    name: a,
    revision: 1,
    settings: {
      width: r,
      height: s,
      fps: o,
      sampleRate: 48e3,
      colorSpace: "rec709"
    },
    luts: [m],
    nodeGraphs: [
      {
        id: h,
        name: "Hero Shot Primary Grade + 3D LUT",
        nodes: [
          {
            id: "node_in",
            kind: "input",
            label: "Clip Input",
            position: { x: 40, y: 120 },
            enabled: !0,
            params: { sourceSlot: "primary" }
          },
          {
            id: "node_grade",
            kind: "color_grade",
            label: "Primary Wheels",
            position: { x: 240, y: 120 },
            enabled: !0,
            params: {
              ...Zo,
              contrast: 1.08,
              saturation: 1.05,
              temperature: 4
            }
          },
          {
            id: "node_lut",
            kind: "lut_3d",
            label: "3D LUT Look",
            position: { x: 440, y: 120 },
            enabled: !0,
            params: {
              lutId: m.id,
              intensity: 0.85
            }
          },
          {
            id: "node_out",
            kind: "output",
            label: "Display Output",
            position: { x: 640, y: 120 },
            enabled: !0,
            params: { colorspace: "rec709" }
          }
        ],
        edges: [
          {
            id: "edge_in_grade",
            fromNodeId: "node_in",
            fromPort: "out",
            toNodeId: "node_grade",
            toPort: "in"
          },
          {
            id: "edge_grade_lut",
            fromNodeId: "node_grade",
            fromPort: "out",
            toNodeId: "node_lut",
            toPort: "in"
          },
          {
            id: "edge_lut_out",
            fromNodeId: "node_lut",
            fromPort: "out",
            toNodeId: "node_out",
            toPort: "in"
          }
        ]
      }
    ],
    tracks: [
      {
        id: "trk_v1",
        name: "V1 Main Edit",
        kind: "video",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_hook",
            name: "01 Hook — Macro Reveal",
            sourceRange: F(
              M(0, o),
              M(c, o)
            ),
            timelineStart: M(0, o),
            mediaRef: {
              uri: "ovs://media/hook-macro-reveal.mov",
              kind: "generated",
              mimeType: "video/quicktime"
            },
            activeTakeId: "take_hook_veo_01",
            takes: [
              {
                id: "take_hook_veo_01",
                clipId: "clip_hook",
                batchId: "batch_promo_01",
                variantId: "var_veo_01",
                providerId: "veo",
                label: "Veo 3 — Macro Studio Sweep",
                status: "active",
                mediaRef: {
                  uri: "ovs://media/hook-macro-reveal.mov",
                  kind: "generated"
                },
                prompt: "Macro studio dolly reveal of anodized aluminum chassis, rim light",
                seed: 4201,
                score: 0.94,
                createdAt: d
              }
            ],
            nodeGraphId: h,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          },
          {
            id: "clip_hero",
            name: "02 Hero — Product Orbit",
            sourceRange: F(
              M(0, o),
              M(l, o)
            ),
            timelineStart: M(c, o),
            mediaRef: {
              uri: "ovs://media/hero-orbit-kling.mov",
              kind: "generated",
              mimeType: "video/quicktime"
            },
            activeTakeId: "take_hero_kling_01",
            takes: [
              {
                id: "take_hero_kling_01",
                clipId: "clip_hero",
                batchId: "batch_promo_01",
                variantId: "var_kling_01",
                providerId: "kling",
                label: "Kling 2.0 — Specular Orbit (Active)",
                status: "active",
                mediaRef: {
                  uri: "ovs://media/hero-orbit-kling.mov",
                  kind: "generated"
                },
                prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
                seed: 8821,
                score: 0.96,
                createdAt: d
              },
              {
                id: "take_hero_runway_02",
                clipId: "clip_hero",
                batchId: "batch_promo_01",
                variantId: "var_runway_01",
                providerId: "runway",
                label: "Runway Gen-4 — Slow Push-In",
                status: "candidate",
                mediaRef: {
                  uri: "ovs://media/hero-push-runway.mov",
                  kind: "generated"
                },
                prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
                seed: 8822,
                score: 0.89,
                createdAt: d
              }
            ],
            nodeGraphId: h,
            markers: [
              {
                id: "mrk_hero_peak",
                name: "Specular Peak",
                kind: "chapter",
                time: M(c + i * 2, o),
                color: "#38BDF8"
              }
            ],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          },
          {
            id: "clip_cta",
            name: "03 Endcard — Logo Lockup",
            sourceRange: F(
              M(0, o),
              M(u, o)
            ),
            timelineStart: M(c + l, o),
            mediaRef: {
              uri: "ovs://media/cta-endcard.mov",
              kind: "video",
              mimeType: "video/quicktime"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: h,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          }
        ]
      },
      {
        id: "trk_takes",
        name: "T1 Take Candidates",
        kind: "take-candidates",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_hero_alt_flux",
            name: "Alt Candidate — Flux Keyframe",
            sourceRange: F(
              M(0, o),
              M(l, o)
            ),
            timelineStart: M(c, o),
            mediaRef: {
              uri: "ovs://media/hero-alt-flux.png",
              kind: "image",
              mimeType: "image/png"
            },
            activeTakeId: null,
            takes: [
              {
                id: "take_hero_flux_03",
                clipId: "clip_hero_alt_flux",
                batchId: "batch_promo_01",
                variantId: "var_flux_01",
                providerId: "flux",
                label: "Flux Pro — Keyframe Candidate",
                status: "candidate",
                mediaRef: {
                  uri: "ovs://media/hero-alt-flux.png",
                  kind: "image",
                  mimeType: "image/png"
                },
                prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
                seed: 8823,
                score: 0.87,
                createdAt: d
              }
            ],
            nodeGraphId: null,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          }
        ]
      },
      {
        id: "trk_a1",
        name: "A1 Synth Pulse (120 BPM)",
        kind: "audio",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_bgm_01",
            name: "Upbeat Commercial Bed 120BPM",
            sourceRange: F(
              M(0, o),
              M(f, o)
            ),
            timelineStart: M(0, o),
            mediaRef: {
              uri: "ovs://media/bgm-120bpm.wav",
              kind: "audio",
              mimeType: "audio/wav"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: null,
            markers: [],
            subtitleCues: [],
            beatMarkers: [
              {
                id: "beat_01",
                time: M(0, o),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: M(i * 2, o),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: M(c, o),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: M(c + l, o),
                strength: 0.95,
                barIndex: 5,
                beatIndex: 0,
                isDownbeat: !0
              }
            ],
            enabled: !0
          }
        ]
      },
      {
        id: "trk_s1",
        name: "S1 Captions (EN)",
        kind: "subtitle",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_sub_01",
            name: "Promo Captions",
            sourceRange: F(
              M(0, o),
              M(f, o)
            ),
            timelineStart: M(0, o),
            mediaRef: {
              uri: "ovs://subtitles/promo-en.srt",
              kind: "missing"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: null,
            markers: [],
            beatMarkers: [],
            subtitleCues: [
              {
                id: "cue_01",
                range: F(
                  M(0, o),
                  M(c, o)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: F(
                  M(c, o),
                  M(l, o)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: F(
                  M(c + l, o),
                  M(u, o)
                ),
                text: "Orca Video Studio — Cut faster, finish in Resolve."
              }
            ],
            enabled: !0
          }
        ]
      }
    ],
    generationBatches: [
      {
        id: "batch_promo_01",
        projectId: t,
        targetTrackId: "trk_v1",
        targetClipId: "clip_hero",
        prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
        negativePrompt: "motion blur, jitter, watermark, text artifacts",
        aspectRatio: "16:9",
        durationSeconds: 6,
        providers: ["veo", "kling", "runway", "flux"],
        status: "completed",
        createdAt: d,
        variants: [
          {
            id: "var_veo_01",
            batchId: "batch_promo_01",
            providerId: "veo",
            modelName: "veo-3-pro",
            status: "succeeded",
            seed: 4201,
            costEstimateUsd: 0.45,
            latencyMs: 18400,
            assetUri: "ovs://media/hook-macro-reveal.mov",
            createdAt: d,
            completedAt: d
          },
          {
            id: "var_kling_01",
            batchId: "batch_promo_01",
            providerId: "kling",
            modelName: "kling-2.0-master",
            status: "succeeded",
            seed: 8821,
            costEstimateUsd: 0.32,
            latencyMs: 14200,
            assetUri: "ovs://media/hero-orbit-kling.mov",
            createdAt: d,
            completedAt: d
          },
          {
            id: "var_runway_01",
            batchId: "batch_promo_01",
            providerId: "runway",
            modelName: "gen-4-turbo",
            status: "succeeded",
            seed: 8822,
            costEstimateUsd: 0.28,
            latencyMs: 11900,
            assetUri: "ovs://media/hero-push-runway.mov",
            createdAt: d,
            completedAt: d
          },
          {
            id: "var_flux_01",
            batchId: "batch_promo_01",
            providerId: "flux",
            modelName: "flux-1.1-pro",
            status: "succeeded",
            seed: 8823,
            costEstimateUsd: 0.06,
            latencyMs: 3200,
            assetUri: "ovs://media/hero-alt-flux.png",
            createdAt: d,
            completedAt: d
          }
        ]
      }
    ],
    exportManifests: [
      {
        id: "exp_otio_01",
        projectId: t,
        projectRevision: 1,
        format: "otio",
        otio: {
          schemaVersion: "0.16",
          includeTakeCandidates: !0,
          includeMarkers: !0,
          prettyPrint: !0
        },
        createdAt: d
      }
    ],
    playhead: M(c, o),
    selectedClipId: "clip_hero",
    createdAt: d,
    updatedAt: d
  };
  return Me.parse(_);
}
class Tt extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, a, o, r) {
    super(o), this.name = "BotPatchApplyError", this.statusCode = t, this.code = a, r !== void 0 && (this.trackId = r);
  }
}
function Ds(e, t) {
  const a = [], o = /* @__PURE__ */ new Set(), r = (i) => {
    !i || o.has(i.id) || (o.add(i.id), a.push(i));
  }, s = po(e, t.trackId);
  r(s);
  const d = t.clipId ?? V(t.payload.clipId);
  if (d) {
    const i = e.find(
      (c) => c.clips.some((l) => l.id === d)
    );
    r(i);
  }
  if (t.action === "upsert_subtitle") {
    const i = s && s.kind === "subtitle" ? s : e.find((c) => c.kind === "subtitle") ?? s;
    r(i);
  }
  return a;
}
function jt(e) {
  return JSON.parse(JSON.stringify(e));
}
function po(e, t) {
  const a = e.find((i) => i.id === t);
  if (a) return a;
  const o = t.toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(o);
  if (!r) return;
  const s = r[1], d = Number.parseInt(r[2] ?? "1", 10);
  if (!(d < 1)) {
    if (s === "V")
      return e.filter((i) => i.kind === "video")[d - 1];
    if (s === "T")
      return e.filter((i) => i.kind === "take-candidates")[d - 1];
    if (s === "A")
      return e.filter((i) => i.kind === "audio")[d - 1];
    if (s === "S")
      return e.filter((i) => i.kind === "subtitle")[d - 1];
  }
}
function G(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function V(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function fo(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, a) => t.timelineStart.value - a.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const a = e.clips[t - 1], o = e.clips[t], r = a.timelineStart.value + a.sourceRange.duration.value;
      o.timelineStart.value < r && (o.timelineStart = M(r, o.timelineStart.rate));
    }
  }
}
function Ls(e, t, a) {
  const o = t.payload, r = t.clipId ?? V(o.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const d = V(o.name);
  d && (s.name = d);
  const i = V(o.activeTakeId) ?? V(o.takeId);
  if (i) {
    const l = s.takes.find((u) => u.id === i);
    if (l) {
      for (const u of s.takes)
        u.id === l.id ? u.status = "active" : u.status === "active" && (u.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = jt(l.mediaRef);
    }
  }
  const c = o.mediaRef;
  if (c && typeof c == "object") {
    const l = c, u = V(l.uri), f = l.kind;
    if (u && (f === "video" || f === "audio" || f === "image" || f === "generated" || f === "missing")) {
      const m = {
        uri: u,
        kind: f,
        ...V(l.mimeType) ? { mimeType: V(l.mimeType) } : {}
      };
      s.mediaRef = m;
    }
  } else {
    const l = V(o.mediaUri) ?? V(o.uri);
    if (l) {
      const u = o.mediaKind, f = u === "video" || u === "audio" || u === "image" || u === "generated" || u === "missing" ? u : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: f,
        ...V(o.mimeType) ? { mimeType: V(o.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: a.authorBotId,
    lastBotPatchId: a.patchId
  };
}
function Bs(e, t, a) {
  const o = t.payload, r = t.clipId ?? V(o.clipId), s = r ? e.clips.find((m) => m.id === r) : e.clips[0];
  if (!s)
    return;
  const d = G(o.durationFrames), i = G(o.durationSec) ?? G(o.newDurationSec), c = G(o.sourceStartFrames), l = G(o.sourceStartSec), u = G(o.timelineStartFrames), f = G(o.timelineStartSec);
  if (d !== void 0) {
    const m = Math.max(1, Math.round(d));
    s.sourceRange = F(
      s.sourceRange.startTime,
      M(m, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const m = pe(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = F(
      s.sourceRange.startTime,
      M(
        Math.max(1, m.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (c !== void 0) {
    const m = Math.max(0, Math.round(c));
    s.sourceRange = F(
      M(m, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const m = pe(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = F(
      M(
        Math.max(0, m.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (u !== void 0)
    s.timelineStart = M(
      Math.max(0, Math.round(u)),
      a
    );
  else if (f !== void 0 && f >= 0) {
    const m = pe(f, a);
    s.timelineStart = M(Math.max(0, m.value), a);
  }
  fo(e);
}
function Zs(e, t) {
  const a = e.settings.fps, o = t.payload, r = o.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.round(c));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const s = o.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.max(0, pe(c, a).value));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const d = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const c of i.clips)
        for (const l of c.beatMarkers) {
          const u = Ge(l.time);
          d.push(Math.max(0, pe(u, a).value));
        }
  return [...new Set(d)].sort((i, c) => i - c);
}
function Vs(e, t, a, o) {
  const r = e.settings.fps, s = Zs(e, a), d = G(a.payload.toleranceSec), i = G(a.payload.maxSnapFrames) ?? (d !== void 0 ? Math.max(1, Math.round(d * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((c, l) => c.timelineStart.value - l.timelineStart.value);
    for (let c = 1; c < t.clips.length; c += 1) {
      const l = t.clips[c - 1], u = t.clips[c];
      if (a.clipId && u.id !== a.clipId && l.id !== a.clipId)
        continue;
      const f = u.timelineStart.value;
      let m, h = Number.POSITIVE_INFINITY;
      for (const E of s) {
        const b = Math.abs(E - f);
        b < h && b <= i && (h = b, m = E);
      }
      if (m === void 0 || m === f)
        continue;
      const _ = l.timelineStart.value + 1, k = u.timelineStart.value + u.sourceRange.duration.value, S = k - 1, C = Math.max(_, Math.min(S, m));
      if (C < _ || C > S)
        continue;
      const N = C - l.timelineStart.value, p = k - C;
      N >= 1 && p >= 1 && (l.sourceRange = F(
        l.sourceRange.startTime,
        M(N, l.sourceRange.duration.rate)
      ), u.timelineStart = M(C, r), u.sourceRange = F(
        u.sourceRange.startTime,
        M(p, u.sourceRange.duration.rate)
      ));
    }
    fo(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: o,
    beatSnapCount: s.length
  };
}
function Gs(e, t, a) {
  const o = e.settings.fps, r = a.payload, s = t.kind === "subtitle" ? t : e.tracks.find((b) => b.kind === "subtitle") ?? t, d = a.clipId ?? V(r.clipId), i = d ? s.clips.find((b) => b.id === d) : s.clips[0];
  if (!i)
    return;
  const c = V(r.cueId) ?? V(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = V(r.text);
  if (!l)
    return;
  const u = i.timelineStart.value, f = i.sourceRange.duration.value, m = u + f, h = G(r.startFrames) ?? (G(r.startSec) !== void 0 ? pe(G(r.startSec), o).value : u), _ = G(r.durationFrames) ?? (G(r.durationSec) !== void 0 ? pe(G(r.durationSec), o).value : G(r.endFrames) !== void 0 ? G(r.endFrames) - h : G(r.endSec) !== void 0 ? pe(G(r.endSec), o).value - h : Math.min(f, Math.max(1, Math.round(o * 2)))), k = Math.max(
    u,
    Math.min(m - 1, Math.round(h))
  ), S = Math.max(1, m - k), C = Math.max(1, Math.min(S, Math.round(_))), N = V(r.speaker), p = {
    id: c,
    range: F(
      M(k, o),
      M(C, o)
    ),
    text: l,
    ...N ? { speaker: N } : {}
  }, E = i.subtitleCues.findIndex((b) => b.id === c);
  E >= 0 ? i.subtitleCues[E] = p : i.subtitleCues.push(p);
}
function Ks(e, t, a, o) {
  const r = t.payload, s = t.clipId ?? V(r.clipId), d = s ? e.clips.find((c) => c.id === s) : e.clips[0], i = {
    ...jt(r),
    appliedByBotId: a.authorBotId,
    patchId: a.patchId,
    appliedAt: o
  };
  d ? d.metadata = {
    ...d.metadata ?? {},
    aeTemplate: i
  } : e.metadata = {
    ...e.metadata ?? {},
    aeTemplate: i
  };
}
function qt(e, t, a = {}) {
  const o = re.parse(t);
  if (o.mode !== "human_confirmed_apply")
    throw new Tt(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${o.patchId}' has mode '${o.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (o.expectedRevision !== e.revision)
    throw new Tt(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${o.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (o.timelineEdits && o.timelineEdits.length > 0)
    for (const i of o.timelineEdits) {
      const c = Ds(
        e.tracks,
        i
      );
      for (const l of c)
        if (l.locked)
          throw new Tt(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = D.parse(e.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), d = jt(e);
  if (o.gradeParams) {
    const i = o.gradeParams, c = d.selectedClipId ? d.tracks.flatMap((u) => u.clips).find((u) => u.id === d.selectedClipId) : void 0, l = (c?.nodeGraphId ? d.nodeGraphs.find((u) => u.id === c.nodeGraphId) : void 0) ?? d.nodeGraphs[0];
    if (l) {
      const u = l.nodes.find((m) => m.kind === "color_grade");
      u && u.kind === "color_grade" && (i.exposure !== void 0 && (u.params.exposure = i.exposure), i.contrast !== void 0 && (u.params.contrast = i.contrast), i.saturation !== void 0 && (u.params.saturation = i.saturation), i.temperature !== void 0 && (u.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (u.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (u.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (u.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (u.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (u.params.lutIntensity = i.lutStrength));
      const f = l.nodes.find((m) => m.kind === "lut_3d");
      f && f.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? f.params.lutId = null : (d.luts.some((m) => m.id === i.lutId) || d.luts.push(ya(i.lutId, i.lutId, 2)), f.params.lutId = i.lutId)), i.lutStrength !== void 0 && (f.params.intensity = i.lutStrength));
    }
  }
  if (o.audioMixParams) {
    const i = o.audioMixParams;
    if (i.targetLufs !== void 0 || i.duckingEnabled !== void 0 || i.duckingAttenuationDb !== void 0) {
      const c = d.tracks.filter((u) => u.kind === "audio").map((u) => u.id), l = d.audioMixSpec ?? {
        sampleRateHz: 48e3,
        targetLufs: -14,
        truePeakDbtp: -1,
        loudnessRangeLu: 7,
        ducking: {
          enabled: !0,
          dialogueTrackIds: [],
          bgmTrackIds: c,
          attenuationDb: -8,
          attackMs: 25,
          releaseMs: 180,
          thresholdDb: -24
        }
      };
      d.audioMixSpec = {
        ...l,
        ...i.targetLufs !== void 0 ? { targetLufs: i.targetLufs } : {},
        ducking: {
          ...l.ducking,
          ...i.duckingEnabled !== void 0 ? { enabled: i.duckingEnabled } : {},
          ...i.duckingAttenuationDb !== void 0 ? { attenuationDb: i.duckingAttenuationDb } : {}
        }
      };
    }
    i.voiceSpeakingRate !== void 0 && (d.voiceProfiles && d.voiceProfiles.length > 0 ? d.voiceProfiles[0] = {
      ...d.voiceProfiles[0],
      speakingRate: i.voiceSpeakingRate
    } : d.voiceProfiles = [
      {
        id: "voice_builtin_default",
        displayName: "默认旁白配音",
        tier: "builtin_baseline",
        connectorId: "audio.builtin.tts",
        externalVoiceId: "builtin-default",
        language: "zh-CN",
        speakingRate: i.voiceSpeakingRate,
        emotion: "neutral",
        pitchSemitones: 0,
        locked: !1
      }
    ]);
  }
  if (o.timelineEdits && o.timelineEdits.length > 0)
    for (const i of o.timelineEdits) {
      const c = po(d.tracks, i.trackId);
      if (c)
        switch (i.action) {
          case "replace_clip":
            Ls(c, i, o);
            break;
          case "trim_clip":
            Bs(c, i, d.settings.fps);
            break;
          case "snap_to_beats":
            Vs(d, c, i, s);
            break;
          case "upsert_subtitle":
            Gs(d, c, i);
            break;
          case "apply_ae_template":
            Ks(c, i, o, s);
            break;
        }
    }
  return d.pendingBotPatches && (d.pendingBotPatches = d.pendingBotPatches.filter(
    (i) => i.patchId !== o.patchId
  )), d.revision = r, d.updatedAt = s, Me.parse(d);
}
function Le(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Le(t);
  else
    for (const t of Object.keys(e))
      Le(e[t]);
  return e;
}
function Hs(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), a = t(e.avSyncAndBeatScore), o = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), d = [...new Set(e.hardViolations ?? [])], i = d.length > 0 ? 25 : 0, c = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * a + 0.25 * o + 0.25 * r + 0.2 * s - i)
    )
  );
  return Wa.parse({
    avSyncAndBeatScore: a,
    assetConsistencyScore: o,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: c,
    hardViolations: d
  });
}
function K(e) {
  return JSON.parse(JSON.stringify(e));
}
function zs(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const a = t.timelineEdits?.find((o) => o.clipId)?.clipId;
  return a || (e.selectedClipId ?? e.tracks.find((o) => o.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function js(e) {
  switch (e) {
    case "trim_clip":
    case "snap_to_beats":
      return "timing";
    case "replace_clip":
    case "apply_ae_template":
      return "asset";
    case "upsert_subtitle":
      return "subtitle";
  }
}
function et(e, t) {
  const a = [], o = zs(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
  t.gradeParams && Object.keys(t.gradeParams).length > 0 && a.push({
    trackId: r,
    clipId: o,
    paramGroup: "grade"
  }), t.audioMixParams && Object.keys(t.audioMixParams).length > 0 && a.push({
    trackId: s,
    clipId: o,
    paramGroup: "audio"
  });
  for (const i of t.timelineEdits ?? []) {
    const c = js(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : o);
    a.push({
      trackId: i.trackId,
      clipId: l,
      paramGroup: c
    });
  }
  const d = /* @__PURE__ */ new Map();
  for (const i of a)
    d.set(`${i.trackId}:${i.clipId}:${i.paramGroup}`, i);
  return Array.from(d.values());
}
function qs(e, t) {
  const a = /* @__PURE__ */ new Set();
  t && a.add("revision_stale");
  for (const o of e)
    switch (o.paramGroup) {
      case "grade":
        a.add("color_grade");
        break;
      case "audio":
        a.add("audio_mix");
        break;
      case "timing":
        a.add("timeline_trim");
        break;
      case "asset":
        a.add("clip_replace");
        break;
      case "subtitle":
        a.add("subtitle_timing");
        break;
    }
  return a.size === 0 && a.add("timeline_trim"), Array.from(a);
}
function Ys(e, t) {
  let a = !1, o = !1;
  for (const r of t.timelineEdits ?? []) {
    const s = r.payload;
    if ((s.destructiveDelete === !0 || s.deleteTrack === !0 || s.deleteClips === !0 || s.actionKind === "delete_clip") && (a = !0), (s.narrativeRewrite === !0 || s.rewriteMainStory === !0) && (o = !0), r.action === "trim_clip") {
      const d = e.tracks.flatMap((c) => c.clips).find((c) => c.id === (r.clipId ?? s.clipId)), i = typeof s.durationSec == "number" ? s.durationSec : typeof s.newDurationSec == "number" ? s.newDurationSec : void 0;
      if (d && i !== void 0) {
        const c = d.sourceRange.duration.value / Math.max(1, d.sourceRange.duration.rate);
        c > 0 && i < c * 0.35 && (a = !0);
      }
    }
  }
  return { hasDestructiveDelete: a, hasNarrativeRewrite: o };
}
function Ws(e, t) {
  const a = new Set(e.map((s) => s.clipId));
  if (new Set(
    t.map((s) => s.clipId).filter((s) => a.has(s))
  ).size === 0)
    return !1;
  const r = new Set(e.map((s) => `${s.clipId}:${s.paramGroup}`));
  for (const s of t)
    if (r.has(`${s.clipId}:${s.paramGroup}`))
      return !1;
  return !0;
}
function Pt(e, t, a, o, r) {
  const s = Ys(e, t), d = s.hasDestructiveDelete || o?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || o?.hasNarrativeRewrite === !0, c = [...o?.hardViolations ?? []];
  let l = 76, u = 78, f = 76, m = 80;
  if (t.gradeParams) {
    u += 12;
    const b = t.gradeParams.exposure ?? 0, T = t.gradeParams.saturation ?? 1;
    (Math.abs(b) > 1.5 || T > 1.8) && (u -= 14);
  }
  t.audioMixParams && (f += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (f += 4), t.audioMixParams.duckingEnabled && (f += 4));
  let h = !1, _ = !1;
  for (const b of t.timelineEdits ?? []) {
    const T = b.payload;
    if (T.avDriftFrames !== void 0 && Number(T.avDriftFrames) > 1 && c.push("AV_DRIFT_EXCEEDED"), (T.createsGap === !0 || Number(T.gapFrames ?? 0) > 0) && c.push("TIMELINE_GAP_DETECTED"), T.breaksAssetLock === !0 && c.push("ASSET_LOCK_BROKEN"), T.truePeakDbtp !== void 0 && Number(T.truePeakDbtp) > -1 && c.push("TRUE_PEAK_EXCEEDED"), b.action === "snap_to_beats" && (h = !0, l += 16), b.action === "trim_clip") {
      const $ = typeof T.durationSec == "number" ? T.durationSec : typeof T.durationFrames == "number" ? T.durationFrames / Math.max(1, e.settings.fps) : void 0;
      $ !== void 0 && $ > 0 ? (_ = !0, l += 10) : $ !== void 0 && $ <= 0 && c.push("TIMELINE_GAP_DETECTED");
    }
    b.action === "upsert_subtitle" && (m += 10), b.action === "replace_clip" && (u += 6);
  }
  try {
    const T = qt(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find(($) => $.kind === "video");
    if (T && T.clips.length >= 2) {
      const $ = [...T.clips].sort(
        (R, v) => R.timelineStart.value - v.timelineStart.value
      );
      for (let R = 1; R < $.length; R += 1) {
        const v = $[R - 1].timelineStart.value + $[R - 1].sourceRange.duration.value;
        $[R].timelineStart.value > v + Math.max(1, Math.round(e.settings.fps * 0.1)) && c.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    c.push("TIMELINE_GAP_DETECTED");
  }
  const k = r?.allowHybridSynergy ?? !0;
  a === "hybrid_merged" && k && c.length === 0 && !d && !i && t.gradeParams && (h || _ || t.audioMixParams) && (l = Math.max(l, 94), u = Math.max(u, 94), f = Math.max(f, 92), m = Math.max(m, 91));
  const S = o?.avSyncAndBeatScore ?? l, C = o?.assetConsistencyScore ?? u, N = o?.broadcastAudioScore ?? f;
  let p = o?.narrativeIntegrityScore ?? m;
  return d && (p = Math.min(p, 52)), i && (p = Math.min(p, 55)), { score: Hs({
    avSyncAndBeatScore: S,
    assetConsistencyScore: C,
    broadcastAudioScore: N,
    narrativeIntegrityScore: p,
    hardViolations: c
  }), hasDestructiveDelete: d, hasNarrativeRewrite: i };
}
function da(e, t, a) {
  const o = et(e, t), r = et(e, a);
  if (!Ws(o, r))
    return null;
  const s = t.gradeParams || a.gradeParams ? {
    ...t.gradeParams ?? {},
    ...a.gradeParams ?? {}
  } : void 0, d = t.audioMixParams || a.audioMixParams ? {
    ...t.audioMixParams ?? {},
    ...a.audioMixParams ?? {}
  } : void 0, i = [
    ...t.timelineEdits ?? [],
    ...a.timelineEdits ?? []
  ], c = re.parse({
    patchId: `hybrid_${oe(`${t.patchId}:${a.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${a.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...d ? { audioMixParams: d } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? Re(t.authorBotId)} 与 ${a.summaryZh ?? Re(a.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? a.targetAnchor
  });
  try {
    return qt(e, {
      ...c,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), c;
  } catch {
    return null;
  }
}
function ho(e, t, a, o) {
  if (t) {
    const d = /* @__PURE__ */ new Set();
    for (const c of e) {
      for (const l of c.score.hardViolations)
        d.add(l);
      c.score.weightedTotal < 70 && d.add(`候选方案「${c.summaryZh}」综合质检分仅 ${c.score.weightedTotal}（低于 70 及格线）`);
    }
    const i = Array.from(d).map((c) => c === "AV_DRIFT_EXCEEDED" ? "音画漂移超过 1 帧红线" : c === "TIMELINE_GAP_DETECTED" ? "时间线出现黑屏空隙或帧边界异常" : c === "ASSET_LOCK_BROKEN" ? "破坏了角色/商品一致性参考锁" : c === "TRUE_PEAK_EXCEEDED" ? "音频真峰值超过 -1.0 dBTP 广电安全上限" : c);
    return {
      rationaleZh: `所有候选方案均未通过质检红线（${i.join("；")}），已拒绝自动推荐并建议让 Bots 按质检要求重做。`,
      failingQcItemsZh: i
    };
  }
  const r = e[0], s = e[1];
  return r.origin === "hybrid_merged" ? {
    rationaleZh: `融合方案综合质量最高（${r.score.weightedTotal} 分，领先次优 +${a} 分）：同时保留双 Bot 的非冲突优化，音画卡点 ${r.score.avSyncAndBeatScore} / 视觉一致 ${r.score.assetConsistencyScore} / 音频混音 ${r.score.broadcastAudioScore} / 叙事完整 ${r.score.narrativeIntegrityScore}，且 0 项硬性违规。`
  } : s && a < o.minLeadMargin ? {
    rationaleZh: `前两项方案得分非常接近（${r.score.weightedTotal} vs ${s.score.weightedTotal}，分差仅 +${a} < +${o.minLeadMargin}），已转交创作者分屏对比拍板。`
  } : {
    rationaleZh: `推荐「${r.summaryZh}」（${r.score.weightedTotal} 分${s ? `，领先次优 +${a} 分` : ""}）：音画卡点 ${r.score.avSyncAndBeatScore}、一致性 ${r.score.assetConsistencyScore}、混音 ${r.score.broadcastAudioScore}、叙事 ${r.score.narrativeIntegrityScore}。`
  };
}
function W(e, t = {}) {
  const a = t.pausedNodeId ?? e.touchedKeys[0]?.clipId ?? e.conflictId, o = t.createdAtIso ?? e.updatedAtIso, r = e.status === "all_fail_qc", s = t.extraWarningZh ? `${t.extraWarningZh} ${e.rationaleZh}` : e.rationaleZh;
  let d;
  if (r)
    d = [
      {
        optionId: "opt_redo_bots",
        labelZh: "让 Bots 按质检要求重做（推荐）",
        recommended: !0,
        actionType: "cancel",
        payload: { redoBots: !0, conflictId: e.conflictId }
      },
      {
        optionId: "opt_cancel_conflict",
        labelZh: "暂不修改保留现状",
        actionType: "cancel",
        payload: { conflictId: e.conflictId }
      }
    ];
  else {
    const i = e.candidates[0], c = e.candidates.slice(1, 3);
    d = [
      {
        optionId: `opt_apply_${i.candidateId}`,
        labelZh: i.origin === "hybrid_merged" ? `采纳融合最优建议 ${i.score.weightedTotal}分（推荐）` : `采纳最优建议 ${i.score.weightedTotal}分（推荐）`,
        recommended: !0,
        actionType: "apply_conflict_candidate",
        payload: {
          conflictId: e.conflictId,
          candidateId: i.candidateId
        }
      },
      ...c.map((l) => ({
        optionId: `opt_apply_${l.candidateId}`,
        labelZh: `采用 ${l.authorBotIds.map((u) => Re(u)).join(" + ")}（${l.score.weightedTotal}分）`,
        actionType: "apply_conflict_candidate",
        payload: {
          conflictId: e.conflictId,
          candidateId: l.candidateId
        }
      })),
      {
        optionId: "opt_cancel_conflict",
        labelZh: "暂缓保持原样",
        actionType: "cancel",
        payload: { conflictId: e.conflictId }
      }
    ];
  }
  return X.parse({
    decisionId: `needs_conflict_${e.conflictId}`,
    triggerKind: "multi_bot_conflict_decision",
    pausedNodeId: a,
    contextSummaryZh: s,
    questionZh: r ? "所有候选方案均未通过质检，是否让 Bots 按要求重做？" : e.cascadingConflict ? "检测到新 Bot 级联冲突并已重算评分，确认采纳哪个方案？" : "多位 Bot 同时修改同一片段，希望采纳哪个最优方案？",
    options: d,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    conflictId: e.conflictId,
    createdAtIso: o
  });
}
function Xs(e, t, a = {}) {
  const o = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((b) => re.parse(b)), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = _t.parse(
    e.autoApprovePolicy ?? Mt
  ), i = [];
  let c = !1;
  for (const b of r)
    i.push(...et(e, b)), b.expectedRevision !== e.revision && (c = !0);
  const l = qs(i, c), u = [];
  if (r.forEach((b, T) => {
    const $ = T === 0 ? "bot_a" : "bot_b", R = a.scoreHintsByPatchId?.[b.patchId], v = Pt(e, b, $, R);
    u.push(
      ht.parse({
        candidateId: `cand_${b.patchId}`,
        origin: $,
        authorBotIds: [b.authorBotId],
        hasDestructiveDelete: v.hasDestructiveDelete,
        hasNarrativeRewrite: v.hasNarrativeRewrite,
        score: v.score,
        summaryZh: b.summaryZh ?? `${Re(b.authorBotId)} 提案`,
        patchPayload: b
      })
    );
  }), r.length >= 2) {
    let b = da(e, r[0], r[1]);
    if (b && r.length > 2)
      for (let T = 2; T < r.length; T += 1) {
        const $ = da(e, b, r[T]);
        $ && (b = $);
      }
    if (b) {
      const T = Pt(
        e,
        b,
        "hybrid_merged",
        a.hybridScoreHint
      );
      u.push(
        ht.parse({
          candidateId: `cand_${b.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map(($) => $.authorBotId))],
          hasDestructiveDelete: T.hasDestructiveDelete,
          hasNarrativeRewrite: T.hasNarrativeRewrite,
          score: T.score,
          summaryZh: b.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: b
        })
      );
    }
  }
  u.sort((b, T) => T.score.weightedTotal !== b.score.weightedTotal ? T.score.weightedTotal - b.score.weightedTotal : b.origin === "hybrid_merged" && T.origin !== "hybrid_merged" ? -1 : T.origin === "hybrid_merged" && b.origin !== "hybrid_merged" ? 1 : b.candidateId.localeCompare(T.candidateId));
  const f = u.every(
    (b) => b.score.weightedTotal < 70 || b.score.hardViolations.length > 0
  ), m = u[0], h = u[1], _ = h ? m.score.weightedTotal - h.score.weightedTotal : m.score.weightedTotal, { rationaleZh: k, failingQcItemsZh: S } = ho(
    u,
    f,
    _,
    d
  ), C = a.conflictId ?? `conf_${oe(`${e.id}:${e.revision}:${r.map((b) => b.patchId).join("|")}`).slice(0, 10)}`, N = f ? "all_fail_qc" : _ < d.minLeadMargin ? "escalated_manual" : "open", p = De.parse({
    conflictId: C,
    domains: l,
    baseRevision: e.revision,
    status: N,
    touchedKeys: i,
    sourcePatches: r,
    candidates: u,
    recommendedCandidateId: f ? null : m.candidateId,
    leadMargin: _,
    rationaleZh: k,
    ...S ? { failingQcItemsZh: S } : {},
    ...a.cascadingEvents && a.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...a.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), E = W(p, {
    createdAtIso: s
  });
  return {
    session: p,
    needsMeCard: E,
    elapsedMs: Date.now() - o
  };
}
function rd(e, t, a, o = {}) {
  const r = re.parse(a), s = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = /* @__PURE__ */ new Map();
  for (const c of t.sourcePatches)
    d.set(c.patchId, c);
  d.set(r.patchId, r);
  const i = [
    ...t.cascadingEvents ?? [],
    {
      patchId: r.patchId,
      authorBotId: r.authorBotId,
      mergedAtIso: s,
      reasonCode: "CASCADING_CONFLICT"
    }
  ];
  return Xs(e, Array.from(d.values()), {
    ...o,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const Qs = g({
  conflictId: n().min(1),
  executionMode: A([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: D,
  actor: n().min(1).optional(),
  chosenCandidateId: n().min(1).optional(),
  arbiterActor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function Js(e, t) {
  return t.some((a) => e.has(a.clipId));
}
function dd(e, t) {
  const a = Qs.safeParse(t);
  if (!a.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${a.error.issues.map((P) => P.message).join("；")}`
    };
  const o = a.data, r = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), s = o.executionMode === "auto_if_authorized" || o.executionMode === "auto_with_guardrails";
  if (o.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `工程版本已变更为 r${e.revision}（请求预期 r${o.expectedRevision}），请重新拉取冲突评分后再确认。`
    };
  if (!s && o.actor !== "human-workbench")
    return {
      ok: !1,
      statusCode: 403,
      code: "UNAUTHORIZED_APPLY",
      messageZh: `仅创作者工作台（human-workbench）可执行人工冲突采纳，已拦截未授权角色「${o.actor ?? "未知"}」（UNAUTHORIZED_APPLY）。`
    };
  const d = e.conflictSessions ?? [], i = d.find((P) => P.conflictId === o.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${o.conflictId}」，工程未做任何修改。`
    };
  const c = De.safeParse(i);
  if (!c.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突会话结构无效：${c.error.issues.map((P) => P.message).join("；")}`
    };
  const l = c.data;
  if (l.status === "resolved")
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `冲突会话「${l.conflictId}」已完成裁决，禁止重复应用（工程保持不变）。`
    };
  if (l.baseRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `冲突会话基线版本 r${l.baseRevision} 已落后于当前工程版本 r${e.revision}，请重新评估冲突后再决策。`
    };
  const u = _t.safeParse(
    e.autoApprovePolicy ?? Mt
  );
  if (s && !u.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: W(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const f = u.success ? u.data : Mt, m = l.candidates.map(
    (P) => {
      const q = re.parse(P.patchPayload), kt = P.origin === "hybrid_merged" && P.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, Ct = Pt(
        e,
        q,
        P.origin,
        void 0,
        { allowHybridSynergy: kt }
      );
      return ht.parse({
        ...P,
        hasDestructiveDelete: Ct.hasDestructiveDelete,
        hasNarrativeRewrite: Ct.hasNarrativeRewrite,
        score: Ct.score,
        patchPayload: q
      });
    }
  );
  m.sort((P, q) => q.score.weightedTotal !== P.score.weightedTotal ? q.score.weightedTotal - P.score.weightedTotal : P.origin === "hybrid_merged" && q.origin !== "hybrid_merged" ? -1 : q.origin === "hybrid_merged" && P.origin !== "hybrid_merged" ? 1 : P.candidateId.localeCompare(q.candidateId));
  const h = m.every(
    (P) => P.score.weightedTotal < 70 || P.score.hardViolations.length > 0
  ), _ = m[0], k = m[1], S = k ? _.score.weightedTotal - k.score.weightedTotal : _.score.weightedTotal, { rationaleZh: C, failingQcItemsZh: N } = ho(
    m,
    h,
    S,
    f
  ), p = De.parse({
    ...l,
    candidates: m,
    recommendedCandidateId: h ? null : _.candidateId,
    leadMargin: S,
    rationaleZh: C,
    ...N ? { failingQcItemsZh: N } : {},
    status: h ? "all_fail_qc" : l.status
  }), E = new Set(l.sourcePatches.map((P) => P.patchId)), b = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((P) => P.clipId) : l.sourcePatches.flatMap(
      (P) => et(e, P).map((q) => q.clipId)
    )
  ), T = (e.pendingBotPatches ?? []).find((P) => {
    if (E.has(P.patchId)) return !1;
    const q = et(e, P);
    return Js(b, q);
  }), $ = d.find((P) => P.conflictId === l.conflictId || !P.touchedKeys.some(
    (kt) => b.has(kt.clipId)
  ) ? !1 : P.status === "open" || P.status === "pending_decision" || P.status === "resolved" && P.baseRevision >= l.baseRevision);
  if (T || $)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: W(
        { ...p, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let R, v;
  if (s) {
    if (f.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: W(p, {
          extraWarningZh: "自动合入已关闭（默认保护），需你亲自选择方案。",
          createdAtIso: r
        })
      };
    if (!o.arbiterActor || !f.allowedArbiterBotIds.includes(o.arbiterActor) || o.actor !== void 0 && o.actor !== "human-workbench" && o.actor !== o.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${o.arbiterActor ?? o.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
        needsMeCard: W(p, {
          extraWarningZh: "未授权仲裁 Bot 尝试自动合入，已拦截并转交人工。",
          createdAtIso: r
        })
      };
    if (l.cascadingConflict === !0)
      return {
        ok: !1,
        statusCode: 409,
        code: "CASCADING_CONFLICT",
        currentRevision: e.revision,
        messageZh: "当前会话包含多 Bot 级联冲突（CASCADING_CONFLICT），已禁止自动合入并转交创作者确认。",
        needsMeCard: W(
          { ...p, status: "escalated_manual" },
          {
            extraWarningZh: "检测到多 Bot 级联冲突，需创作者亲自拍板。",
            createdAtIso: r
          }
        )
      };
    if (h)
      return {
        ok: !1,
        statusCode: 409,
        code: "ALL_CANDIDATES_FAILED_QC",
        messageZh: "所有候选方案均未通过质检红线（<70 分或存在硬性违规），拒绝自动合入，建议让 Bots 按质检要求重做。",
        needsMeCard: W(
          { ...p, status: "all_fail_qc" },
          { createdAtIso: r }
        )
      };
    if (l.status === "rolled_back")
      return {
        ok: !1,
        statusCode: 409,
        code: "REVISION_CONFLICT",
        currentRevision: e.revision,
        messageZh: `冲突会话状态为「${l.status}」，已回滚会话禁止自动合入，请由创作者手动确认。`,
        needsMeCard: W(p, {
          extraWarningZh: "当前冲突会话已回滚，禁止自动合入。",
          createdAtIso: r
        })
      };
    if (_.hasDestructiveDelete || _.hasNarrativeRewrite === !0)
      return {
        ok: !1,
        statusCode: 409,
        code: "ESCALATED_DESTRUCTIVE_CHANGE",
        messageZh: "最优候选包含破坏性删轨/大幅裁切或主线叙事重写，强制升级为人工确认（ESCALATED_DESTRUCTIVE_CHANGE）。",
        needsMeCard: W(
          { ...p, status: "escalated_manual" },
          {
            extraWarningZh: "涉及破坏性修改或主线叙事变动，已暂停自动合入。",
            createdAtIso: r
          }
        )
      };
    if (_.score.hardViolations.length > 0)
      return {
        ok: !1,
        statusCode: 409,
        code: "HARD_QC_VIOLATION_BLOCKED",
        messageZh: `最优候选存在硬性质检违规（${_.score.hardViolations.join(", ")}），禁止自动合入。`,
        needsMeCard: W(p, {
          extraWarningZh: "存在硬性质检违规，需人工确认。",
          createdAtIso: r
        })
      };
    if (_.score.weightedTotal < f.minOutcomeScore)
      return {
        ok: !1,
        statusCode: 409,
        code: "OUTCOME_SCORE_BELOW_THRESHOLD",
        messageZh: `最优候选得分 ${_.score.weightedTotal} 低于自动审批门槛 ${f.minOutcomeScore}，已转交人工确认。`,
        needsMeCard: W(
          { ...p, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (k && S < f.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${S}（低于门槛 +${f.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: W(
          { ...p, status: "escalated_manual" },
          {
            extraWarningZh: "双方案评分接近（平局/低分差），请分屏对比拍板。",
            createdAtIso: r
          }
        )
      };
    if (l.status !== "open" && l.status !== "pending_decision")
      return {
        ok: !1,
        statusCode: 409,
        code: "REVISION_CONFLICT",
        currentRevision: e.revision,
        messageZh: `冲突会话状态为「${l.status}」，仅待决策（open/pending_decision）会话允许自动合入，请由创作者手动确认。`,
        needsMeCard: W(p, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    R = _, v = `bot_auto:${o.arbiterActor}`;
  } else {
    const P = o.chosenCandidateId ?? p.recommendedCandidateId;
    if (R = m.find(
      (q) => q.candidateId === P
    ), !R)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${o.conflictId}」中找到候选方案「${String(P)}」。`
      };
    v = "human_manual";
  }
  if (R.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${R.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const U = `aud_${oe(`${l.conflictId}:${R.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, w = `snap_${oe(`${U}:${e.revision}`).slice(0, 12)}`, te = Qa.parse({
    snapshotId: w,
    conflictId: l.conflictId,
    auditId: U,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: K(e.tracks),
    nodeGraphs: K(e.nodeGraphs),
    luts: K(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: K(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: K(e.voiceProfiles) } : {},
    pendingBotPatches: K(e.pendingBotPatches ?? []),
    rolledBackProposals: K(l.sourcePatches)
  }), Z = qt(
    e,
    {
      ...R.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), be = (Z.pendingBotPatches ?? []).filter(
    (P) => !E.has(P.patchId)
  ), he = m.find(
    (P) => P.candidateId !== R.candidateId
  ), Ie = he ? `${R.score.weightedTotal} vs ${he.score.weightedTotal} (delta ${R.score.weightedTotal - he.score.weightedTotal >= 0 ? "+" : ""}${R.score.weightedTotal - he.score.weightedTotal})` : `${R.score.weightedTotal}/100`, $e = Xa.parse({
    auditId: U,
    conflictId: l.conflictId,
    resolvedBy: v,
    conflictingActors: [...new Set(l.sourcePatches.map((P) => P.authorBotId))],
    chosenCandidateId: R.candidateId,
    scoreDeltaSummary: Ie,
    rationaleZh: p.rationaleZh,
    preMergeSnapshotId: w,
    resolvedAtIso: r,
    appliedRevision: Z.revision,
    policySnapshot: K(f)
  }), nt = d.map(
    (P) => P.conflictId === l.conflictId ? De.parse({
      ...p,
      status: "resolved",
      resolvedAuditId: U,
      updatedAtIso: r
    }) : P
  ), ze = (Z.pendingNeedsMeCards ?? []).filter(
    (P) => P.conflictId !== l.conflictId
  ), je = Me.parse({
    ...Z,
    pendingBotPatches: be,
    conflictSessions: nt,
    conflictAuditLog: [...Z.conflictAuditLog ?? [], $e],
    conflictSnapshots: [...(Z.conflictSnapshots ?? []).slice(-19), te],
    pendingNeedsMeCards: ze
  }), yo = Le(
    je.conflictAuditLog[je.conflictAuditLog.length - 1]
  );
  for (const P of je.conflictAuditLog ?? [])
    Le(P);
  for (const P of je.conflictSnapshots ?? [])
    Le(P);
  return {
    ok: !0,
    resolvedBy: v,
    auditRecord: yo,
    chosenCandidate: R,
    project: je
  };
}
const er = g({
  auditId: n().min(1),
  expectedRevision: D,
  actor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function cd(e, t) {
  const a = Date.now(), o = er.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_AUDIT_ID",
      messageZh: "请提供有效的审计记录 ID（auditId）与工程版本号（expectedRevision）以执行冲突回滚。"
    };
  const { auditId: r, expectedRevision: s, actor: d } = o.data, i = o.data.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (d !== "human-workbench")
    return {
      ok: !1,
      statusCode: 403,
      code: "UNAUTHORIZED_APPLY",
      messageZh: `仅创作者工作台（human-workbench）可执行冲突回滚，已拦截未授权角色「${d ?? "未知"}」（UNAUTHORIZED_APPLY）。`
    };
  if (s !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `工程版本已变更为 r${e.revision}（请求预期 r${s}），无法执行过期回滚（REVISION_CONFLICT）。`
    };
  const c = e.conflictAuditLog ?? [], l = c.findIndex((R) => R.auditId === r), u = l >= 0 ? c[l] : void 0;
  if (!u)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const f = new Set(e.rolledBackAuditIds ?? []), m = (e.conflictSessions ?? []).find(
    (R) => R.conflictId === u.conflictId
  );
  if (f.has(r) || m?.resolvedAuditId === r && m.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const h = (e.conflictSnapshots ?? []).find(
    (R) => R.snapshotId === u.preMergeSnapshotId
  );
  if (!h)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${u.preMergeSnapshotId}」。`
    };
  const _ = u.appliedRevision ?? h.baseRevision + 1, k = c.slice(l + 1).some((R) => !f.has(R.auditId));
  if (e.revision !== _ || k)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const S = D.parse(e.revision + 1), C = /* @__PURE__ */ new Map();
  for (const R of h.pendingBotPatches)
    C.set(R.patchId, {
      ...K(R),
      expectedRevision: S,
      mode: "propose_only"
    });
  for (const R of h.rolledBackProposals)
    C.set(R.patchId, {
      ...K(R),
      expectedRevision: S,
      mode: "propose_only"
    });
  const N = Array.from(C.values()), p = (e.conflictSessions ?? []).map(
    (R) => R.conflictId === u.conflictId ? De.parse({
      ...R,
      status: "rolled_back",
      baseRevision: S,
      sourcePatches: R.sourcePatches.map((v) => ({
        ...K(v),
        expectedRevision: S,
        mode: "propose_only"
      })),
      candidates: R.candidates.map((v) => ({
        ...K(v),
        patchPayload: {
          ...K(v.patchPayload),
          expectedRevision: S,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : R
  ), E = p.find(
    (R) => R.conflictId === u.conflictId
  ), b = (e.pendingNeedsMeCards ?? []).filter(
    (R) => R.conflictId !== u.conflictId
  ), T = E ? [
    ...b,
    W(E, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : b, $ = Me.parse({
    ...e,
    revision: S,
    updatedAt: i,
    tracks: K(h.tracks),
    nodeGraphs: K(h.nodeGraphs),
    luts: K(h.luts),
    audioMixSpec: h.audioMixSpec ? K(h.audioMixSpec) : void 0,
    voiceProfiles: h.voiceProfiles ? K(h.voiceProfiles) : void 0,
    pendingBotPatches: N,
    conflictSessions: p,
    pendingNeedsMeCards: T,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const R of $.conflictAuditLog ?? [])
    Le(R);
  return {
    ok: !0,
    restoredSnapshotId: h.snapshotId,
    restoredProposalIds: h.rolledBackProposals.map((R) => R.patchId),
    elapsedMs: Date.now() - a,
    project: $
  };
}
function Oe(e, t, a, o) {
  try {
    const r = se(e), s = se(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return o.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: a,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function tr(e) {
  const t = new Set(e.nodes.map((d) => d.id)), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const d of e.nodes)
    a.set(d.id, 0), o.set(d.id, []);
  for (const d of e.edges) {
    if (!t.has(d.fromNodeId) || !t.has(d.toNodeId))
      continue;
    const i = o.get(d.fromNodeId);
    i && i.push(d.toNodeId), a.set(d.toNodeId, (a.get(d.toNodeId) ?? 0) + 1);
  }
  const r = [];
  for (const [d, i] of a.entries())
    i === 0 && r.push(d);
  const s = [];
  for (; r.length > 0; ) {
    const d = r.shift();
    if (d === void 0) break;
    s.push(d);
    const i = o.get(d) ?? [];
    for (const c of i) {
      const l = (a.get(c) ?? 0) - 1;
      a.set(c, l), l === 0 && r.push(c);
    }
  }
  if (s.length !== t.size) {
    const d = new Set(s);
    return {
      hasCycle: !0,
      cycleNodeIds: [...t].filter((c) => !d.has(c)),
      topologicalOrder: s
    };
  }
  return {
    hasCycle: !1,
    cycleNodeIds: [],
    topologicalOrder: s
  };
}
function ar(e) {
  const t = [], a = Me.safeParse(e);
  if (!a.success) {
    for (const S of a.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: S.path.join(".") || "project",
        message: S.message
      });
    return { valid: !1, issues: t };
  }
  const o = (S, C, N, p) => {
    S.has(C) ? t.push({
      code: "DUPLICATE_ID",
      path: N,
      message: `Duplicate ${p} id "${C}"`
    }) : S.add(C);
  }, r = e.settings.fps;
  e.playhead.value < 0 && t.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${e.playhead.value})`
  }), Oe(e.playhead.rate, r, "playhead.rate", t) || t.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${e.playhead.rate}) does not match project.settings.fps (${r})`
  });
  const s = /* @__PURE__ */ new Set();
  e.luts.forEach((S, C) => {
    o(s, S.id, `luts[${C}].id`, "CubeLut3D");
  });
  const d = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((S, C) => {
    o(d, S.id, `nodeGraphs[${C}].id`, "NodeGraph");
    const N = /* @__PURE__ */ new Set();
    let p = !1;
    S.nodes.forEach((T, $) => {
      o(
        N,
        T.id,
        `nodeGraphs[${C}].nodes[${$}].id`,
        "CompositorNode"
      ), T.kind === "output" && (p = !0), T.kind === "lut_3d" && T.params.lutId !== null && (s.has(T.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${C}].nodes[${$}].params.lutId`,
        message: `LUT node "${T.id}" references missing CubeLut3D "${T.params.lutId}"`
      }));
    }), p || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${C}].nodes`,
      message: `NodeGraph "${S.id}" must contain at least one output node`
    });
    const E = /* @__PURE__ */ new Set();
    S.edges.forEach((T, $) => {
      o(
        E,
        T.id,
        `nodeGraphs[${C}].edges[${$}].id`,
        "CompositorEdge"
      ), N.has(T.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${C}].edges[${$}].fromNodeId`,
        message: `Edge "${T.id}" references missing fromNodeId "${T.fromNodeId}"`
      }), N.has(T.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${C}].edges[${$}].toNodeId`,
        message: `Edge "${T.id}" references missing toNodeId "${T.toNodeId}"`
      }), T.fromNodeId === T.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${C}].edges[${$}]`,
        message: `Edge "${T.id}" forms a self-loop on node "${T.fromNodeId}"`
      });
    });
    const b = tr(S);
    b.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${C}].edges`,
      message: `NodeGraph "${S.id}" contains a cycle involving nodes: ${b.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  e.tracks.forEach((S, C) => {
    o(i, S.id, `tracks[${C}].id`, "Track"), S.markers.forEach((p, E) => {
      o(
        u,
        p.id,
        `tracks[${C}].markers[${E}].id`,
        "Marker"
      );
    });
    const N = [];
    if (S.clips.forEach((p, E) => {
      const b = `tracks[${C}].clips[${E}]`;
      if (o(c, p.id, `${b}.id`, "Clip"), p.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${b}.timelineStart.value`,
        message: `Clip "${p.id}" has negative timelineStart (${p.timelineStart.value})`
      }), Oe(
        p.timelineStart.rate,
        r,
        `${b}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${b}.timelineStart.rate`,
        message: `Clip "${p.id}" timelineStart.rate (${p.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), Oe(
        p.sourceRange.startTime.rate,
        p.sourceRange.duration.rate,
        `${b}.sourceRange.duration.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${b}.sourceRange.duration.rate`,
        message: `Clip "${p.id}" sourceRange startTime.rate (${p.sourceRange.startTime.rate}) differs from duration.rate (${p.sourceRange.duration.rate})`
      }), p.sourceRange.duration.value <= 0)
        t.push({
          code: "NON_POSITIVE_DURATION",
          path: `${b}.sourceRange.duration.value`,
          message: `Clip "${p.id}" must have positive duration (received ${p.sourceRange.duration.value})`
        });
      else
        try {
          const R = F(
            p.timelineStart,
            p.sourceRange.duration
          );
          ut(R), ut(p.sourceRange), N.push({
            clipId: p.id,
            index: E,
            range: R
          });
        } catch (R) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${b}.timelineStart`,
            message: R instanceof Error ? R.message : String(R)
          });
        }
      p.nodeGraphId && !d.has(p.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${b}.nodeGraphId`,
        message: `Clip "${p.id}" references unknown nodeGraphId "${p.nodeGraphId}"`
      });
      const T = [], $ = /* @__PURE__ */ new Set();
      p.takes.forEach((R, v) => {
        const U = `${b}.takes[${v}]`;
        o(l, R.id, `${U}.id`, "TakeCandidate"), $.add(R.id), R.clipId !== p.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${U}.clipId`,
          message: `Take "${R.id}" has clipId "${R.clipId}" but belongs to clip "${p.id}"`
        }), R.status === "active" && T.push(R.id);
      }), T.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${b}.takes`,
        message: `Clip "${p.id}" has multiple active takes: ${T.join(", ")}`
      }), p.activeTakeId ? $.has(p.activeTakeId) ? T.includes(p.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${b}.activeTakeId`,
        message: `Clip "${p.id}" activeTakeId "${p.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${b}.activeTakeId`,
        message: `Clip "${p.id}" activeTakeId "${p.activeTakeId}" does not exist in clip.takes`
      }) : T.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${b}.activeTakeId`,
        message: `Clip "${p.id}" has active take "${T[0]}" but activeTakeId is unset`
      }), p.markers.forEach((R, v) => {
        o(
          u,
          R.id,
          `${b}.markers[${v}].id`,
          "Marker"
        );
      }), p.beatMarkers.forEach((R, v) => {
        const U = `${b}.beatMarkers[${v}]`;
        o(m, R.id, `${U}.id`, "AudioBeatMarker"), Oe(R.time.rate, r, `${U}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${U}.time.rate`,
          message: `AudioBeatMarker "${R.id}" time.rate (${R.time.rate}) does not match project.settings.fps (${r})`
        });
      }), p.subtitleCues.forEach((R, v) => {
        const U = `${b}.subtitleCues[${v}]`;
        if (o(f, R.id, `${U}.id`, "SubtitleCue"), R.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${U}.range.startTime.value`,
          message: `SubtitleCue "${R.id}" has negative start time`
        }), R.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${U}.range.duration.value`,
            message: `SubtitleCue "${R.id}" must have positive duration`
          });
        else
          try {
            ut(R.range);
          } catch (w) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${U}.range`,
              message: w instanceof Error ? w.message : String(w)
            });
          }
        (!Oe(
          R.range.startTime.rate,
          r,
          `${U}.range.startTime.rate`,
          t
        ) || !Oe(
          R.range.duration.rate,
          r,
          `${U}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${U}.range`,
          message: `SubtitleCue "${R.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), S.kind === "video" || S.kind === "subtitle")
      for (let p = 0; p < N.length; p++)
        for (let E = p + 1; E < N.length; E++) {
          const b = N[p], T = N[E];
          if (b && T)
            try {
              Dt(b.range, T.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${C}].clips[${T.index}]`,
                message: `Clip "${T.clipId}" overlaps clip "${b.clipId}" on ${S.kind} track "${S.id}"`
              });
            } catch ($) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${C}].clips[${T.index}]`,
                message: $ instanceof Error ? $.message : String($)
              });
            }
        }
  });
  const h = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((S, C) => {
    o(
      h,
      S.id,
      `generationBatches[${C}].id`,
      "GenerationBatch"
    ), S.variants.forEach((N, p) => {
      o(
        _,
        N.id,
        `generationBatches[${C}].variants[${p}].id`,
        "TakeVariant"
      );
    });
  });
  const k = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((S, C) => {
    o(
      k,
      S.id,
      `exportManifests[${C}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function Io(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function or(e, t, a) {
  const o = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(a) && a > 0 ? a : 24;
  return Math.max(1, Math.round(o / r * s));
}
const rt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function ld(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), a = or(
    e.snapTolerancePx,
    e.zoomPxPerSec,
    e.fps
  );
  if (!e.snappingEnabled)
    return {
      frame: t,
      snapped: !1,
      guideFrame: null,
      source: null,
      toleranceFrames: a
    };
  const o = /* @__PURE__ */ new Map(), r = (m, h) => {
    if (!Number.isFinite(m) || m < 0) return;
    const _ = Math.round(m), k = o.get(_);
    (k === void 0 || rt[h] < rt[k]) && o.set(_, h);
  };
  r(e.playheadFrame, "playhead");
  for (const m of e.clipEdgeFrames) r(m, "clip_edge");
  for (const m of e.downbeatFrames) r(m, "downbeat");
  const s = Array.from(o.keys()).sort((m, h) => m - h);
  if (s.length === 0)
    return {
      frame: t,
      snapped: !1,
      guideFrame: null,
      source: null,
      toleranceFrames: a
    };
  let d = 0, i = s.length;
  for (; d < i; ) {
    const m = d + i >>> 1;
    s[m] < t ? d = m + 1 : i = m;
  }
  const c = [d - 1, d, d + 1];
  let l = null, u = 1 / 0, f = null;
  for (const m of c) {
    if (m < 0 || m >= s.length) continue;
    const h = s[m], _ = Math.abs(h - t);
    if (_ > a) continue;
    const k = o.get(h);
    (l === null || _ < u || _ === u && f !== null && rt[k] < rt[f]) && (l = h, u = _, f = k);
  }
  return l === null ? {
    frame: t,
    snapped: !1,
    guideFrame: null,
    source: null,
    toleranceFrames: a
  } : {
    frame: l,
    snapped: !0,
    guideFrame: l,
    source: f,
    toleranceFrames: a
  };
}
function ud(e) {
  const t = Io(e.fps), a = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), o = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const h = e.currentStartFrame - e.currentSourceInFrame, _ = 0, k = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, S = Math.max(
      _,
      h,
      k
    ), C = Math.max(S, e.currentEndFrame - t);
    let N = o, p = null;
    o < S ? (N = S, S === k && k > _ && k >= h ? p = "neighbor_bound" : S === h && h > 0 ? p = "source_in_bound" : o < 0 ? p = "timeline_zero" : p = "source_in_bound") : o > C && (N = C, p = "min_duration");
    const E = N - e.currentStartFrame, b = Math.max(0, e.currentSourceInFrame + E);
    return {
      clampedFrame: N,
      nextStartFrame: N,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: b,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: N !== o,
      clampReason: p
    };
  }
  const r = e.currentStartFrame + t, s = Math.max(
    0,
    a - e.currentSourceOutFrame
  ), d = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, c = Math.max(
    r,
    Math.min(d, i)
  );
  let l = o, u = null;
  o < r ? (l = r, u = "min_duration") : o > c && (l = c, u = i < d ? "neighbor_bound" : "source_out_bound");
  const f = l - e.currentEndFrame, m = Math.min(
    a,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + f)
  );
  return {
    clampedFrame: l,
    nextStartFrame: e.currentStartFrame,
    nextEndFrame: l,
    nextSourceInFrame: e.currentSourceInFrame,
    nextSourceOutFrame: m,
    clamped: l !== o,
    clampReason: u
  };
}
function Xe(e) {
  return JSON.parse(JSON.stringify(e));
}
function nr(e, t) {
  const a = se(e), o = se(t);
  return a.num === o.num && a.den === o.den;
}
function z(e, t) {
  return nr(e.rate, t) ? { value: e.value, rate: t } : ga(e, t, "nearest");
}
function ae(e, t) {
  return Math.max(1, z(e.sourceRange.duration, t).value);
}
function Fe(e, t) {
  return Math.max(0, z(e.sourceRange.startTime, t).value);
}
function It(e, t) {
  const a = Fe(e, t) + ae(e, t);
  if (e.mediaRef.availableRange) {
    const r = z(ut(e.mediaRef.availableRange), t).value;
    return Math.max(a, r);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(a, Math.round(o)) : a;
}
function ir(e) {
  return e === "take-candidates" ? "take" : e;
}
function Ce(e, t) {
  const a = e.find((i) => i.id === t);
  if (a) return a;
  const o = t.trim().toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(o);
  if (!r) return;
  const s = r[1], d = Number.parseInt(r[2] ?? "1", 10);
  if (!(d < 1)) {
    if (s === "V")
      return e.filter((i) => i.kind === "video")[d - 1];
    if (s === "T")
      return e.filter((i) => i.kind === "take-candidates")[d - 1];
    if (s === "A")
      return e.filter((i) => i.kind === "audio")[d - 1];
    if (s === "S")
      return e.filter((i) => i.kind === "subtitle")[d - 1];
  }
}
function go(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const a = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return a && a.length > 0 ? `media_${a}` : `media_${e.id}`;
}
function ca(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function ge(e) {
  e.sort((t, a) => t.timelineStart.value !== a.timelineStart.value ? t.timelineStart.value - a.timelineStart.value : t.id.localeCompare(a.id));
}
function dt(e, t, a) {
  t !== 0 && (e.markers = e.markers.map((o) => {
    const r = z(o.time, a);
    return {
      ...o,
      time: M(Math.max(0, r.value + t), a)
    };
  }), e.subtitleCues = e.subtitleCues.map((o) => ({
    ...o,
    range: F(
      M(
        Math.max(0, z(o.range.startTime, a).value + t),
        a
      ),
      o.range.duration
    )
  })));
}
function _o(e) {
  const t = e.settings.fps, a = [];
  for (const o of e.tracks) {
    if (o.kind !== "video" || o.clips.length === 0) continue;
    const r = [...o.clips].sort(
      (i, c) => i.timelineStart.value - c.timelineStart.value
    ), s = r[0];
    s.timelineStart.value > 0 && a.push({
      trackId: o.id,
      startFrame: 0,
      endFrame: s.timelineStart.value
    });
    let d = s.timelineStart.value + ae(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const c = r[i], l = c.timelineStart.value;
      l > d && a.push({
        trackId: o.id,
        startFrame: d,
        endFrame: l
      }), d = Math.max(d, l + ae(c, t));
    }
  }
  return a;
}
function vo(e) {
  const t = e.settings.fps, a = Math.max(1, Math.round(t)), o = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const d = go(s);
        o.has(d) || o.set(d, {
          mediaAssetId: d,
          label: s.name,
          kind: ca(s.mediaRef.kind),
          durationFrames: It(s, t)
        });
        for (const i of s.takes) {
          const c = `media_${i.id}`;
          o.has(c) || o.set(c, {
            mediaAssetId: c,
            label: i.label,
            kind: ca(i.mediaRef.kind),
            durationFrames: It(s, t)
          });
        }
      }
  for (const r of e.generationBatches)
    for (const s of r.variants) {
      if (s.status !== "succeeded" || !s.assetUri) continue;
      const d = `media_${s.id}`;
      o.has(d) || o.set(d, {
        mediaAssetId: d,
        label: `${s.modelName} 候选镜头`,
        kind: s.assetUri.endsWith(".png") ? "image" : "video",
        durationFrames: Math.max(1, Math.round(r.durationSeconds * a))
      });
    }
  return Array.from(o.values());
}
function So(e, t = {}) {
  const a = e.settings.fps;
  let r = Math.max(1, Math.round(a)) * 15;
  const s = [], d = [], i = [];
  for (const f of e.tracks) {
    const m = [];
    for (const h of f.clips) {
      const _ = Math.max(0, z(h.timelineStart, a).value), k = ae(h, a), S = _ + k, C = Fe(h, a), N = C + k;
      S > r && (r = S), m.push({
        clipId: h.id,
        label: h.name,
        mediaAssetId: go(h),
        startFrame: _,
        endFrame: S,
        sourceInFrame: C,
        sourceOutFrame: N
      });
      for (const p of h.subtitleCues) {
        const E = Math.max(0, z(p.range.startTime, a).value), b = Math.max(1, z(p.range.duration, a).value), T = E + b;
        T > r && (r = T), d.push({
          cueId: p.id,
          startFrame: E,
          endFrame: T,
          text: p.text
        });
      }
      if (f.kind === "audio" && h.enabled)
        for (const p of h.beatMarkers) {
          const E = Ft(h.timelineStart, p.time, a), b = Math.max(0, z(E, a).value);
          i.push({
            frame: b,
            kind: p.isDownbeat ? "downbeat" : "beat",
            strength: p.strength
          });
        }
    }
    if (f.kind === "audio") {
      for (const h of f.markers)
        if (h.kind === "beat" && h.beat) {
          const _ = Math.max(0, z(h.time, a).value);
          i.push({
            frame: _,
            kind: h.beat.isDownbeat ? "downbeat" : "beat",
            strength: h.beat.strength
          });
        }
    }
    s.push({
      trackId: f.id,
      kind: ir(f.kind),
      name: f.name,
      solo: f.solo,
      mute: f.muted,
      locked: f.locked,
      clips: m
    });
  }
  d.sort(
    (f, m) => f.startFrame !== m.startFrame ? f.startFrame - m.startFrame : f.cueId.localeCompare(m.cueId)
  ), i.sort(
    (f, m) => f.frame !== m.frame ? f.frame - m.frame : f.kind === m.kind ? m.strength - f.strength : f.kind === "downbeat" ? -1 : 1
  );
  const c = e.selectedClipId ? [e.selectedClipId] : [], l = _o(e), u = vo(e);
  return ss.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: a,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, z(e.playhead, a).value),
    selectedClipIds: c,
    tracks: s,
    subtitles: d,
    beatMarkers: i,
    availableMedia: u,
    gapsDetected: l
  });
}
class L extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function Ut(e, t) {
  for (const a of e) {
    const o = a.clips.findIndex((r) => r.id === t);
    if (o >= 0)
      return { track: a, clip: a.clips[o], clipIndex: o };
  }
  return null;
}
function ue(e, t) {
  if (e.locked)
    throw new L({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function la(e, t, a, o, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const d = F(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Dt(d, t))
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: a,
          operationIndex: o,
          messageZh: `片段 ${Re(a)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function ua(e) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.tracks)
    for (const o of a.clips) t.add(o.id);
  return t;
}
function ma(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let a = 2;
  for (; t.has(`${e}_part${a}`); )
    a += 1;
  const o = `${e}_part${a}`;
  return t.add(o), o;
}
function sr(e, t, a, o, r) {
  const s = e.settings.fps, d = Io(s);
  switch (t.op) {
    case "split_clip": {
      const i = Ce(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      ue(i, a);
      const c = i.clips.findIndex((T) => T.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
      if (!l)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const u = z(l.timelineStart, s).value, f = ae(l, s), m = u + f, h = t.atFrame - u, _ = m - t.atFrame;
      if (h < d || _ < d)
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: a,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${d} 帧），整批修改已原子回滚。`
        });
      const k = ua(e), S = ma(`${l.id}_part2`, k), C = Fe(l, s), N = {
        ...Xe(l),
        sourceRange: F(
          M(C, s),
          M(h, s)
        ),
        timelineStart: M(u, s),
        markers: l.markers.filter(
          (T) => z(T.time, s).value < t.atFrame
        )
      }, p = l.takes.map((T) => ({
        ...Xe(T),
        id: `${T.id}_${S}`,
        clipId: S
      })), E = l.activeTakeId ? `${l.activeTakeId}_${S}` : null, b = {
        ...Xe(l),
        id: S,
        name: `${l.name} (2)`,
        sourceRange: F(
          M(C + h, s),
          M(_, s)
        ),
        timelineStart: M(t.atFrame, s),
        activeTakeId: E,
        takes: p,
        markers: l.markers.filter(
          (T) => z(T.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(c, 1, N, b), ge(i.clips);
      return;
    }
    case "move_clip": {
      const i = Ut(e.tracks, t.clipId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const c = Ce(
        e.tracks,
        t.targetTrackId
      );
      if (!c)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (ue(i.track, a), c.id !== i.track.id && (ue(c, a), c.kind !== i.track.kind))
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: c.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${c.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: c.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = M(t.newStartFrame, s), u = F(
        l,
        i.clip.sourceRange.duration
      );
      la(
        c,
        u,
        i.clip.id,
        a,
        c.id === i.track.id ? i.clip.id : void 0
      );
      const f = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, dt(i.clip, f, s), c.id === i.track.id ? ge(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), c.clips.push(i.clip), ge(c.clips));
      return;
    }
    case "trim_clip": {
      const i = Ut(e.tracks, t.clipId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      ue(i.track, a);
      const c = i.clip, l = z(c.timelineStart, s).value, u = ae(c, s), f = l + u, m = Fe(c, s), h = m + u, _ = It(c, s);
      let k = l, S = f, C = m, N = h;
      if (t.edge === "in") {
        const b = t.newFrame - l;
        k = t.newFrame, C = m + b;
      } else {
        const b = t.newFrame - f;
        S = t.newFrame, N = h + b;
      }
      const p = S - k;
      if (k < 0 || C < 0 || N > _ || p < d)
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: c.id,
          operationIndex: a,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${d} 帧），整批修改已原子回滚。`
        });
      const E = F(
        M(k, s),
        M(p, s)
      );
      la(
        i.track,
        E,
        c.id,
        a,
        c.id
      ), c.timelineStart = M(k, s), c.sourceRange = F(
        M(C, s),
        M(p, s)
      ), ge(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = Ce(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      ue(i, a);
      const c = i.clips.findIndex((m) => m.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
      if (!l)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const u = ae(l, s), f = z(l.timelineStart, s).value + u;
      i.clips.splice(c, 1);
      for (const m of i.clips)
        if (m.timelineStart.value >= f) {
          const h = Math.max(0, m.timelineStart.value - u), _ = h - m.timelineStart.value;
          m.timelineStart = M(h, s), dt(m, _, s);
        }
      ge(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = Ce(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (ue(i, a), t.durationFrames < d || t.atFrame < 0)
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: `插入片段的帧位置或时长无效（至少 ${d} 帧），整批修改已原子回滚。`
        });
      const c = o.find(
        (k) => k.mediaAssetId === t.mediaAssetId
      );
      if (c) {
        if (i.kind === "audio" && c.kind !== "audio")
          throw new L({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: a,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && c.kind === "audio")
          throw new L({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: a,
            messageZh: "视频轨仅支持插入画面或图片素材，整批修改已原子回滚。"
          });
      }
      let l = t.atFrame;
      if (t.mode === "append") {
        let k = 0;
        for (const S of i.clips)
          k = Math.max(
            k,
            S.timelineStart.value + ae(S, s)
          );
        l = k;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const k = F(
          M(l, s),
          M(t.durationFrames, s)
        );
        if (i.clips.some(
          (C) => Dt(
            F(C.timelineStart, C.sourceRange.duration),
            k
          )
        )) {
          for (const C of i.clips)
            if (C.timelineStart.value + ae(C, s) > l) {
              const p = C.timelineStart.value + t.durationFrames;
              C.timelineStart = M(p, s), dt(C, t.durationFrames, s);
            }
        }
      }
      const u = ua(e), f = ma(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        u
      ), m = c?.kind ?? (i.kind === "audio" ? "audio" : "video"), h = Math.max(
        t.durationFrames,
        c?.durationFrames ?? t.durationFrames
      ), _ = {
        id: f,
        name: c?.label ?? "新增镜头",
        sourceRange: F(
          M(0, s),
          M(t.durationFrames, s)
        ),
        timelineStart: M(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: m,
          availableRange: F(
            M(0, s),
            M(h, s)
          )
        },
        activeTakeId: null,
        takes: [],
        nodeGraphId: e.nodeGraphs[0]?.id ?? null,
        markers: [],
        subtitleCues: [],
        beatMarkers: [],
        enabled: !0,
        metadata: {
          mediaAssetId: t.mediaAssetId,
          mediaDurationFrames: h
        }
      };
      i.clips.push(_), ge(i.clips);
      return;
    }
    case "close_gaps": {
      const i = Ce(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      ue(i, a), ge(i.clips);
      let c = 0;
      for (const l of i.clips) {
        const u = ae(l, s), f = c - l.timelineStart.value;
        f !== 0 && (l.timelineStart = M(c, s), dt(l, f, s)), c += u;
      }
      return;
    }
    case "snap_to_beats": {
      const i = Ce(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      ue(i, a);
      const c = t.beatKind ?? "downbeat", l = [];
      for (const m of e.tracks)
        if (m.kind === "audio")
          for (const h of m.clips)
            for (const _ of h.beatMarkers)
              c === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, z(Ft(h.timelineStart, _.time, s), s).value)
              );
      if (l.sort((m, h) => m - h), l.length === 0) return;
      const u = t.clipIds ? new Set(t.clipIds) : null;
      ge(i.clips);
      const f = Math.max(4, Math.round(0.5 * s));
      for (let m = 0; m < i.clips.length; m += 1) {
        const h = i.clips[m];
        if (u && !u.has(h.id)) continue;
        const _ = h.timelineStart.value, k = ae(h, s), S = _ + k;
        let C = null, N = 1 / 0;
        for (const p of l) {
          const E = Math.abs(p - S);
          E <= f && E < N && (N = E, C = p);
        }
        if (C !== null && C !== S) {
          const p = i.clips[m + 1], E = C - _, b = It(h, s), T = Fe(h, s);
          if (E >= d && T + E <= b)
            if (p) {
              const R = p.timelineStart.value + ae(p, s) - C, v = C - p.timelineStart.value, U = Fe(p, s) + v;
              R >= d && U >= 0 && (h.sourceRange = F(
                M(T, s),
                M(E, s)
              ), p.timelineStart = M(C, s), p.sourceRange = F(
                M(U, s),
                M(R, s)
              ));
            } else
              h.sourceRange = F(
                M(T, s),
                M(E, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((m) => m.kind === "subtitle");
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: a,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (ue(i, a), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: "字幕起止帧区间无效，整批修改已原子回滚。"
        });
      let c = i.clips[0];
      if (!c) {
        const m = Math.max(t.endFrame, Math.round(s * 15));
        c = {
          id: "clip_sub_01",
          name: "主字幕",
          sourceRange: F(
            M(0, s),
            M(m, s)
          ),
          timelineStart: M(0, s),
          mediaRef: { uri: "ovs://subtitles/captions.srt", kind: "missing" },
          activeTakeId: null,
          takes: [],
          nodeGraphId: null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: !0
        }, i.clips.push(c);
      }
      const l = t.cueId ?? `cue_${oe(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, u = {
        id: l,
        range: F(
          M(t.startFrame, s),
          M(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, f = c.subtitleCues.findIndex(
        (m) => m.id === l
      );
      f >= 0 ? c.subtitleCues.splice(f, 1, u) : c.subtitleCues.push(u), c.subtitleCues.sort(
        (m, h) => No(m.range.startTime, h.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = Ce(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new L({
          ok: !1,
          statusCode: 423,
          code: "TRACK_LOCKED",
          trackId: i.id,
          operationIndex: a,
          messageZh: `目标轨道 ${i.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
        });
      t.flag === "solo" ? i.solo = t.value : t.flag === "mute" ? i.muted = t.value : i.locked = t.value;
      return;
    }
  }
}
function bo(e, t, a) {
  const o = Xe(e), r = vo(o);
  try {
    for (let l = 0; l < t.length; l += 1)
      sr(
        o,
        t[l],
        l,
        r,
        a
      );
  } catch (l) {
    if (l instanceof L)
      return l.failure;
    throw l;
  }
  const s = ar(o), d = _o(o), i = s.issues.filter(
    (l) => l.code.includes("OVERLAP")
  ).length, c = s.issues.filter(
    (l) => l.code.includes("NEGATIVE") || l.code.includes("BOUNDS") || l.code.includes("DURATION")
  ).length;
  return s.valid ? {
    ok: !0,
    simulatedProject: o,
    selfQc: {
      valid: s.valid && i === 0 && c === 0,
      gapCount: d.length,
      overlapCount: i,
      outOfBoundsCount: c
    }
  } : {
    ok: !1,
    statusCode: 400,
    code: "INVALID_FRAME_RANGE",
    messageZh: `时间线自检未通过（${s.issues[0]?.message ?? "边界异常"}），整批修改已原子回滚。`
  };
}
function rr(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function md(e, t) {
  const a = Date.now();
  if (!t || typeof t != "object" || Array.isArray(t))
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_REQUEST",
      messageZh: "时间线编辑提案参数无效，请求体必须为对象。"
    };
  if (t.mode !== "propose_only")
    return {
      ok: !1,
      statusCode: 403,
      code: "UNAUTHORIZED_APPLY",
      messageZh: "安全护栏拦截：Bots 仅允许以 propose_only 模式提交时间线提案，严禁绕过人工确认直接写入主轨。"
    };
  const r = rs.safeParse(t);
  if (!r.success) {
    const p = r.error.issues.some(
      (E) => rr(E.path)
    );
    return {
      ok: !1,
      statusCode: 400,
      code: p ? "INVALID_FRAME_RANGE" : "INVALID_REQUEST",
      messageZh: p ? "时间线帧范围参数无效（帧号必须为非负整数且结束帧大于起始帧），整批提案已拦截。" : `时间线编辑提案格式校验失败：${r.error.issues[0]?.message ?? "非法字段"}`
    };
  }
  const s = r.data;
  if (s.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      messageZh: `工程版本已更新（期望修订 v${s.expectedRevision}，当前 v${e.revision}），请先读取最新时间线或交由冲突仲裁模块处理。`,
      conflictMetadata: {
        domain: "revision_stale",
        expectedRevision: s.expectedRevision,
        actualRevision: e.revision,
        routingModule: "4.6"
      }
    };
  const d = bo(e, s.operations, "bot");
  if (!d.ok)
    return d;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = oe(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${c}`, u = s.operations.filter(
    (p) => p.op === "ripple_delete_clip"
  ), f = u.length > 0;
  let m = null;
  if (f) {
    const p = u.map((b) => {
      const T = Ut(e.tracks, b.clipId);
      return T ? T.clip.name : Re(b.clipId);
    }), E = ye[s.role];
    m = X.parse({
      decisionId: `needsme_tl_${c}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${E.displayNameZh} 请求波纹删除 ${p.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
      questionZh: "是否确认执行本次删除并自动闭合时间线空隙？",
      options: [
        {
          optionId: `opt_apply_${c}`,
          labelZh: "确认应用并支持 Cmd+Z 撤销",
          recommended: !0,
          actionType: "approve_plan",
          payload: { timelineProposalId: l }
        },
        {
          optionId: `opt_cancel_${c}`,
          labelZh: "取消，保留当前镜头",
          actionType: "cancel",
          payload: { timelineProposalId: l }
        }
      ],
      allowFreeformReply: !0,
      orcaNativeNeedsYouSync: !0,
      createdAtIso: i
    });
  }
  const h = eo.parse({
    proposalId: l,
    expectedRevision: s.expectedRevision,
    botId: s.botId,
    role: s.role,
    mode: "propose_only",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    operations: s.operations,
    requiresNeedsMe: f,
    ...m ? { needsMeDecisionId: m.decisionId } : {},
    appliedToMainTrack: !1,
    selfQc: d.selfQc,
    createdAtIso: i
  }), _ = ye[s.role], k = {
    botId: s.botId,
    role: s.role,
    displayNameZh: _.displayNameZh,
    colorHex: _.colorHex,
    status: "waiting_approval",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    progressPct: 100,
    updatedAtIso: i,
    ttlMs: 1e4
  }, S = {
    id: `act_tl_${c}`,
    botId: s.botId,
    role: s.role,
    targetAnchor: s.targetAnchor,
    summaryZh: s.actionBubbleZh,
    timestampIso: i,
    proposalId: l
  }, C = Me.parse({
    ...Xe(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((p) => p.botId !== s.botId),
      k
    ],
    botActions: [...e.botActions ?? [], S].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (p) => p.proposalId !== l
      ),
      h
    ],
    ...m ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (p) => p.decisionId !== m.decisionId
        ),
        m
      ]
    } : {},
    updatedAt: i
  }), N = So(
    d.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: h,
    appliedToMainTrack: !1,
    requiresNeedsMe: f,
    needsMeCard: m,
    simulatedSnapshot: N,
    project: C,
    elapsedMs: Date.now() - a
  };
}
function pd(e, t) {
  if (t.actor !== "human-workbench")
    return {
      ok: !1,
      statusCode: 403,
      code: "UNAUTHORIZED_APPLY",
      messageZh: "安全护栏拦截：仅允许人类工作台（human-workbench）应用时间线提案，严禁 Bot 或外部进程直接写入主轨。"
    };
  if (t.expectedRevision !== void 0 && t.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      messageZh: `工程版本已变更（期望 v${t.expectedRevision}，当前 v${e.revision}），无法应用过期提案。`,
      conflictMetadata: {
        domain: "revision_stale",
        expectedRevision: t.expectedRevision,
        actualRevision: e.revision,
        routingModule: "4.6"
      }
    };
  const a = (e.pendingTimelineProposals ?? []).find(
    (l) => l.proposalId === t.proposalId
  );
  if (!a)
    return {
      ok: !1,
      statusCode: 404,
      code: "PROPOSAL_NOT_FOUND",
      messageZh: "未找到待应用的时间线提案。"
    };
  const o = a.operations.some(
    (l) => l.op === "ripple_delete_clip"
  );
  if (a.requiresNeedsMe || o) {
    const l = a.needsMeDecisionId === void 0 || t.approvedDecisionId === void 0 || t.approvedDecisionId === a.needsMeDecisionId;
    if (t.needsMeApproved !== !0 || !l)
      return {
        ok: !1,
        statusCode: 403,
        code: "NEEDS_ME_APPROVAL_REQUIRED",
        messageZh: "不可逆操作保护拦截：该提案包含波纹删除等破坏性操作，必须由创作者在待决策卡片显式点击确认后方可应用。"
      };
  }
  const r = bo(
    e,
    a.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = e.revision + 1, i = Me.parse({
    ...r.simulatedProject,
    revision: d,
    pendingTimelineProposals: (e.pendingTimelineProposals ?? []).filter(
      (l) => l.proposalId !== a.proposalId
    ),
    pendingNeedsMeCards: (e.pendingNeedsMeCards ?? []).filter(
      (l) => l.decisionId !== a.needsMeDecisionId && l.pausedNodeId !== a.proposalId
    ),
    botPresence: (e.botPresence ?? []).map(
      (l) => l.botId === a.botId ? {
        ...l,
        status: "idle",
        actionBubbleZh: `已应用：${a.actionBubbleZh}`,
        updatedAtIso: s
      } : l
    ),
    updatedAt: s
  }), c = So(i);
  return {
    ok: !0,
    statusCode: 200,
    proposalId: a.proposalId,
    appliedRevision: d,
    project: i,
    snapshot: c,
    selfQc: r.selfQc
  };
}
const dr = g({
  shotId: n().trim().min(1),
  shotTitle: n().default(""),
  prompt: n().default(""),
  shotSemanticClass: so.optional(),
  requiresImageToVideo: x().optional(),
  preferredStrengthTags: y(io).optional(),
  dispatchMode: ao.optional(),
  modelPool: Ht.optional(),
  catalog: y(St).optional(),
  hasConfiguredFalKey: x().default(!0),
  offlineMode: x().default(!1),
  remainingBudgetUsd: I().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: x().default(!1)
}).strict(), cr = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), lr = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], ur = [
  /infographic/i,
  /data\s*(?:viz|motion|chart|bar|graph|counter)/i,
  /kpi/i,
  /hud\b/i,
  /callout/i,
  /spec\s*(?:sheet|card|comparison|table)/i,
  /信息图/,
  /数据动效/,
  /数据图表/,
  /参数卡片/,
  /动态遮罩/,
  /转场包装/,
  /包装动效/,
  /图表动画/
], mr = [
  /title\s*(?:card|sequence|intro|opener|slate)/i,
  /kinetic\s*typography/i,
  /typography/i,
  /lower\s*third/i,
  /subtitle\s*animation/i,
  /caption\s*card/i,
  /headline\s*card/i,
  /标题/,
  /字卡/,
  /动态文字/,
  /片头字幕/,
  /花字/,
  /人名条/
], pr = [
  /keyframe/i,
  /still\s*(?:frame|image|reference|photo|poster)/i,
  /storyboard\s*frame/i,
  /product\s*(?:still|photo|poster|packshot)/i,
  /静帧/,
  /参考图/,
  /分镜静帧/,
  /海报图/,
  /商品静图/
];
function fr(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? lr.some((a) => a.test(t)) ? "brand_endcard" : ur.some((a) => a.test(t)) ? "infographic_motion" : mr.some((a) => a.test(t)) ? "title_typography" : pr.some((a) => a.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function hr(e, t, a) {
  if (a && a.length > 0)
    return a;
  const o = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && o.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && o.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && o.push("fast_draft"), e === "live_video_hero" ? o.push("cinematic_motion") : e === "still_reference" && o.push("photoreal"), o;
}
function pa(e, t, a) {
  let o = 0;
  for (const r of t)
    e.strengthTags.includes(r) && (o += 20);
  return a && e.supportsImageToVideo && (o += 15), o -= Math.min(10, e.typicalLatencySec / 10), e.estimatedUnitCostUsd !== null && (o -= Math.min(5, e.estimatedUnitCostUsd * 2)), o;
}
function ct(e) {
  switch (e) {
    case "title_typography":
      return "标题字卡 / 动态文字";
    case "infographic_motion":
      return "数据图表 / 信息动效";
    case "brand_endcard":
      return "品牌落版 / Logo 定版";
    case "still_reference":
      return "写实静帧参考";
    case "live_video_hero":
      return "实拍感商业主镜视频";
  }
}
function fd(e) {
  const t = dr.parse(e), a = t.modelPool ?? fs, o = fr({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (cr.has(o) && a.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return ke.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${ct(o)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return ke.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${ct(o)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return ke.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(a.enabledModelIds);
  if (r.size === 0)
    return ke.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const s = hs(
    a.customFalEndpoints,
    t.catalog ?? ro
  ), d = o === "still_reference" ? "image" : "video", i = !!t.requiresImageToVideo;
  let l = s.filter(
    (p) => r.has(p.modelId)
  ).filter(
    (p) => p.modality === d
  );
  if (i) {
    const p = l.filter((E) => E.supportsImageToVideo);
    p.length > 0 && (l = p);
  }
  if (l.length === 0)
    return ke.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${d === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  if (t.remainingBudgetUsd !== void 0) {
    const p = l.filter(
      (E) => E.estimatedUnitCostUsd === null || E.estimatedUnitCostUsd <= t.remainingBudgetUsd + 1e-12
    );
    if (p.length === 0)
      return ke.parse({
        shotId: t.shotId,
        shotSemanticClass: o,
        chosenChannel: "local_motion_graphic_ae",
        selectedModelIds: [],
        estimatedCostUsd: 0,
        rationaleZh: `当前剩余额度（$${t.remainingBudgetUsd.toFixed(2)}）不足以调用已勾选的外部 fal 模型，已自动降级为本地动效 / AE 引擎（$0.00）。`
      });
    l = p;
  }
  const u = `${t.shotTitle} ${t.prompt}`, f = hr(
    o,
    u,
    t.preferredStrengthTags
  ), m = [...l].sort((p, E) => {
    const b = pa(E, f, i) - pa(p, f, i);
    return b !== 0 ? b : p.modelId.localeCompare(E.modelId);
  }), h = t.dispatchMode ?? a.defaultDispatchMode, _ = Math.min(3, Math.max(1, a.maxConcurrentCompareModels));
  let k;
  if (h === "multi_model" && m.length >= 2 && _ >= 2) {
    k = [];
    let p = 0;
    for (const E of m) {
      if (k.length >= _) break;
      const b = E.estimatedUnitCostUsd ?? 0;
      t.remainingBudgetUsd !== void 0 && k.length >= 1 && p + b > t.remainingBudgetUsd + 1e-12 || (k.push(E), p += b);
    }
  } else
    k = [m[0]];
  const S = Number(
    k.reduce((p, E) => p + (E.estimatedUnitCostUsd ?? 0), 0).toFixed(6)
  ), C = k.length >= 2 ? "fal_multi_model_compare" : "fal_single", N = k.map((p) => p.displayName).join("、");
  return ke.parse({
    shotId: t.shotId,
    shotSemanticClass: o,
    chosenChannel: C,
    selectedModelIds: k.map((p) => p.modelId),
    estimatedCostUsd: S,
    rationaleZh: C === "fal_multi_model_compare" ? `识别为「${ct(o)}」，从用户已勾选模型池中并发选择 ${k.length} 路模型对比（${N}），合计预估 $${S.toFixed(2)}。` : `识别为「${ct(o)}」，从用户已勾选模型池中按需选用「${N}」，预估 $${S.toFixed(2)}。`
  });
}
const ko = A([
  "native_host_cli",
  "safe_bridge_guided"
]), Ir = A([
  "queued",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), gr = g({
  botId: n().min(1),
  displayName: n().min(1),
  agent: n().min(1),
  specialtySummary: n().min(1),
  hasVideoStudioMcp: x(),
  installedOvsSkills: y(n().min(1)),
  soulCapabilityTag: x().optional(),
  paused: x().optional(),
  linkState: co.optional()
}).strict();
g({
  groupId: n().min(1),
  name: n().min(1),
  sourceMode: ko,
  replyMode: n().min(1).optional(),
  members: y(gr),
  isVideoStudioCapable: x().optional()
}).strict();
const Yt = A([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), _r = g({
  roleKey: n().min(1),
  defaultName: n().min(1),
  isDefaultLead: x(),
  purposeOneLine: n().min(1),
  doesSummary: n().min(1),
  reportsSummary: n().min(1),
  requiredSkills: y(n().min(1)),
  recommendedAgent: n().min(1).optional()
}).strict(), vr = g({
  perTask: I().finite().positive(),
  project: I().finite().positive()
}).strict(), Sr = g({
  templateId: Yt,
  titleZh: n().min(1),
  summaryZh: n().min(1),
  defaultGroupName: n().min(1),
  recommendedBudgetCapUsd: vr,
  members: y(_r).min(1)
}).strict(), br = g({
  roleKey: n().min(1),
  requestedName: n().min(1),
  displayName: n().min(1),
  botId: n().min(1).optional(),
  state: Ir,
  isDefaultLead: x(),
  hasVideoStudioMcp: x(),
  offerCommandPreview: n().min(1).optional(),
  errorMessageZh: n().min(1).optional(),
  retryable: x().optional()
}).strict(), Co = g({
  suggestedGroupName: n().min(1),
  memberDisplayNames: y(n().min(1)),
  starterPromptZh: n().min(1)
}).strict();
g({
  modeUsed: ko,
  groupName: n().min(1),
  linkedBotIds: y(n().min(1)),
  defaultResponderBotId: n().min(1).nullable(),
  memberStatuses: y(br),
  guidedGroupSetupPayload: Co.optional(),
  messageZh: n().min(1).optional()
}).strict();
g({
  groupId: n().min(1).max(160),
  groupName: n().trim().min(1).max(128).optional(),
  memberBotIds: y(n().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: n().min(1).max(128).nullable().optional(),
  attachMissingMcp: x().optional(),
  projectPath: n().min(1).nullable().optional()
}).strict();
g({
  templateId: Yt,
  groupName: n().trim().min(1).max(128).optional(),
  selectedRoleKeys: y(n().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: ee(n().min(1).max(80), n().min(1).max(128)).optional(),
  defaultLeadRoleKey: n().min(1).max(80).optional(),
  worktreeSelector: n().max(240).optional(),
  attachMissingMcp: x().optional(),
  projectPath: n().min(1).nullable().optional(),
  retryRoleKeys: y(n().min(1).max(80)).max(16).optional()
}).strict();
const kr = g({
  roleKey: n().min(1).max(80),
  requestedName: n().min(1).max(128),
  isDefaultLead: x().optional()
}).strict();
g({
  templateId: Yt,
  groupName: n().trim().min(1).max(128).optional(),
  memberRequests: y(kr).min(1).max(16).optional(),
  attachMissingMcp: x().optional(),
  projectPath: n().min(1).nullable().optional()
}).strict();
class Cr extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const yr = /[\u0000-\u001f\u007f]/, Ar = /[;|&$`<>(){}[\]!*?~"']/, Tr = /[/\\]|\.\./, fa = 128, Rr = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function Er(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (yr.test(e))
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：不允许包含控制字符或换行符。"
    };
  const t = e.trim();
  return t.length === 0 ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许为空或仅包含空白字符。"
  } : t.length > fa ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${fa} 个字符。`
  } : Tr.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Rr
  } : t.startsWith("-") ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头。"
  } : Ar.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function xr(e) {
  const t = Er(e);
  if (!t.ok)
    throw new Cr({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
const Nr = [
  {
    templateId: "ai-ad-4bot-crew",
    titleZh: "AI 营销广告 4 人成片组",
    summaryZh: "覆盖制片统筹、分镜与视觉生成、卡点剪辑及调色合成质检的 4 人完整商业广告成片编队。",
    defaultGroupName: "AI 营销广告 4 人成片组",
    recommendedBudgetCapUsd: {
      perTask: 1.5,
      project: 5
    },
    members: [
      {
        roleKey: "producer-director",
        defaultName: "制片导演",
        isDefaultLead: !0,
        purposeOneLine: "统筹商业广告脚本拆解、分镜派单、预算控制与最终成片汇总。",
        doesSummary: "作为默认负责人读取当前 Video Studio 工程上下文，按镜头分配视觉生成、剪辑节奏与调色质检任务，并以 propose_only 模式汇总提案。<!-- ovs-capable -->",
        reportsSummary: "向创作者汇报分镜进度、预估费用与待确认 Needs Me 事项，确保成片贴合品牌卖点。",
        requiredSkills: ["ovs-storyboard", "ovs-pacing"],
        recommendedAgent: "claude"
      },
      {
        roleKey: "storyboard-visual",
        defaultName: "分镜与视觉生成师",
        isDefaultLead: !1,
        purposeOneLine: "负责分镜脚本、多模型镜头选模与高一致性主画面视觉生成。",
        doesSummary: "根据制片导演拆解的镜头清单执行智能选模与参考帧锁定，输出多候选 Take 供创作者分屏对比。<!-- ovs-capable -->",
        reportsSummary: "提交镜头候选版本、成本对比与一致性锁定摘要至群聊及时间线候选轨。",
        requiredSkills: ["ovs-visual-gen", "ovs-shot-routing"],
        recommendedAgent: "claude"
      },
      {
        roleKey: "editor-rhythm",
        defaultName: "剪辑与节奏师",
        isDefaultLead: !1,
        purposeOneLine: "负责多轨粗精剪、音乐重拍卡点对齐与片尾品牌字幕节奏编排。",
        doesSummary: "调用 Video Studio 时间线工具完成切点微调、重拍对齐、字幕时间轴整理与多轨冲突融合提案。<!-- ovs-capable -->",
        reportsSummary: "输出剪辑节奏调整摘要、卡点对齐报告与可一键回滚的时间线提案。",
        requiredSkills: ["ovs-timeline", "ovs-beat-sync"],
        recommendedAgent: "codex"
      },
      {
        roleKey: "color-qa",
        defaultName: "调色与合成质检师",
        isDefaultLead: !1,
        purposeOneLine: "负责电影感风格调色、人声压低混音及导出前声画同步质检。",
        doesSummary: "执行分屏对比调色提案、音频响度平衡与合成导出前质检，拦截穿帮与音画漂移。<!-- ovs-capable -->",
        reportsSummary: "汇报调色前后对比、音画质检结果与最终交付导出清单。",
        requiredSkills: ["ovs-color-grade", "ovs-av-qc"],
        recommendedAgent: "gemini"
      }
    ]
  },
  {
    templateId: "short-form-2bot-duo",
    titleZh: "自媒体短片极速 2 人组",
    summaryZh: "轻量高性价比 2 人极速出片编队，适合口播、产品种草与高频短视频日更。",
    defaultGroupName: "自媒体短片极速 2 人组",
    recommendedBudgetCapUsd: {
      perTask: 0.8,
      project: 2.5
    },
    members: [
      {
        roleKey: "script-edit-lead",
        defaultName: "口播脚本剪辑主创",
        isDefaultLead: !0,
        purposeOneLine: "担任口播/脚本剪辑主创，负责脚本文案拆解、口播精剪、字幕与导出节奏统筹。",
        doesSummary: "作为默认负责人主导短视频脚本结构、口播气口剪辑、字幕精修与极速成片导出提案。<!-- ovs-capable -->",
        reportsSummary: "向创作者汇报成片时长、字幕校对结果与低成本出片方案。",
        requiredSkills: ["ovs-script-edit", "ovs-caption-export"],
        recommendedAgent: "claude"
      },
      {
        roleKey: "visual-pack-partner",
        defaultName: "视觉生成与包装搭档",
        isDefaultLead: !1,
        purposeOneLine: "负责短视频 B-Roll 画面生成、本地零成本动态字卡与封面视觉包装。",
        doesSummary: "优先使用本地零成本动态字卡与轻量云端主镜生成补齐视觉画面，严格遵循单次预算上限。<!-- ovs-capable -->",
        reportsSummary: "提交 B-Roll 候选画面、包装字卡提案与单镜成本明细。",
        requiredSkills: ["ovs-visual-gen", "ovs-motion-title"],
        recommendedAgent: "codex"
      }
    ]
  },
  {
    templateId: "brand-polish-3bot-trio",
    titleZh: "品牌片精修 3 人组",
    summaryZh: "面向商业品牌片与新品发布会的 3 人精修编队，专攻动态图形包装与电影级精剪调色。",
    defaultGroupName: "品牌片精修 3 人组",
    recommendedBudgetCapUsd: {
      perTask: 1.2,
      project: 4
    },
    members: [
      {
        roleKey: "creative-director",
        defaultName: "创意总监",
        isDefaultLead: !0,
        purposeOneLine: "把控品牌视觉识别、叙事节奏、资产一致性锁定与最终审片。",
        doesSummary: "作为默认负责人维护品牌色板、标志规范与核心镜头审美标准，协调动效与精剪调色提案。<!-- ovs-capable -->",
        reportsSummary: "向创作者输出品牌一致性审片意见、修改优先级与终版交付确认。",
        requiredSkills: ["ovs-storyboard", "ovs-brand-lock"],
        recommendedAgent: "claude"
      },
      {
        roleKey: "motion-ae-specialist",
        defaultName: "Motion Graphic 与 AE 专家",
        isDefaultLead: !1,
        purposeOneLine: "担任 Motion Graphic / AE 专家，负责品牌片头片尾动态图形、排版字卡与本地零成本动效。",
        doesSummary: "通过本地动效与 AE 桥接制作高质感品牌标题、数据标注与转场包装，确保 0 额外云端浪费。<!-- ovs-capable -->",
        reportsSummary: "提交动态图形叠加层提案、模板参数说明与预览对比结果。",
        requiredSkills: ["ovs-motion-title", "ovs-ae-bridge"],
        recommendedAgent: "codex"
      },
      {
        roleKey: "davinci-lut-colorist",
        defaultName: "达芬奇精剪与 LUT 调色师",
        isDefaultLead: !1,
        purposeOneLine: "负责达芬奇多轨精剪、电影级 LUT 色彩风格统一与母版级成片交付。",
        doesSummary: "在多轨时间线上精细打磨剪辑节奏、应用电影感 LUT 调色提案并支持 OTIO/FCPXML 无损交接。<!-- ovs-capable -->",
        reportsSummary: "提交精剪时间线提案、分屏调色对比与达芬奇工程导出报告。",
        requiredSkills: ["ovs-timeline", "ovs-color-grade"],
        recommendedAgent: "gemini"
      }
    ]
  }
], Mr = Object.freeze(
  Nr.map((e) => {
    const t = Sr.parse(e);
    for (const a of t.members)
      xr(a.defaultName);
    return Object.freeze({
      ...t,
      recommendedBudgetCapUsd: Object.freeze({
        ...t.recommendedBudgetCapUsd
      }),
      members: Object.freeze(
        t.members.map(
          (a) => Object.freeze({
            ...a,
            requiredSkills: Object.freeze([...a.requiredSkills])
          })
        )
      )
    });
  })
);
function hd(e) {
  return Mr.find((t) => t.templateId === e);
}
function Id(e, t, a) {
  const o = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, u) => `${u + 1}. ${l}`).join(`
`) : "1. 制片导演", d = r[0] ?? "制片导演", i = a && a.trim().length > 0 ? `当前绑定工程：${a.trim()}
` : "", c = [
    "【Orca 建群与团队启动引导】",
    `建议群名称：${o}`,
    i ? i.trimEnd() : "当前工程：已通过 active-session.json 实时同步",
    `拉入成员（共 ${r.length} 位）：`,
    s,
    `默认负责人（★ Lead）：${d}`,
    "",
    "建群后可发送开场指令：",
    `@${d} 请先读取当前 Video Studio 工程（ovs_get_active_session），与群内成员协同规划镜头分工并提交首批 propose_only 提案。`
  ].join(`
`);
  return Co.parse({
    suggestedGroupName: o,
    memberDisplayNames: r,
    starterPromptZh: c
  });
}
export {
  Mt as $,
  Ta as A,
  Dr as B,
  wr as C,
  wo as D,
  Dt as E,
  xa as F,
  Ur as G,
  Bt as H,
  tr as I,
  ti as J,
  Pr as K,
  Jn as L,
  Kr as M,
  Hr as N,
  Ee as O,
  tt as P,
  vo as Q,
  H as R,
  Uo as S,
  Po as T,
  ld as U,
  Zt as V,
  Fr as W,
  ye as X,
  Re as Y,
  Io as Z,
  ud as _,
  Y as a,
  ad as a$,
  ft as a0,
  ra as a1,
  nd as a2,
  ot as a3,
  qt as a4,
  Zo as a5,
  Lr as a6,
  Vr as a7,
  hs as a8,
  fs as a9,
  yi as aA,
  rd as aB,
  Xs as aC,
  dd as aD,
  cd as aE,
  od as aF,
  Rs as aG,
  id as aH,
  oe as aI,
  Qr as aJ,
  hd as aK,
  Id as aL,
  Zr as aM,
  ed as aN,
  Ot as aO,
  re as aP,
  xs as aQ,
  yn as aR,
  X as aS,
  Br as aT,
  td as aU,
  Jr as aV,
  lo as aW,
  bt as aX,
  sa as aY,
  Cr as aZ,
  xr as a_,
  Wr as aa,
  ro as ab,
  us as ac,
  St as ad,
  ve as ae,
  Mr as af,
  Xr as ag,
  sd as ah,
  di as ai,
  ci as aj,
  Lt as ak,
  zr as al,
  ln as am,
  un as an,
  vn as ao,
  bn as ap,
  So as aq,
  md as ar,
  pd as as,
  He as at,
  Ht as au,
  fd as av,
  _t as aw,
  Ei as ax,
  qr as ay,
  Yr as az,
  qe as b,
  jr as b0,
  Er as b1,
  Bo as c,
  Zi as d,
  F as e,
  M as f,
  Aa as g,
  Vt as h,
  Na as i,
  Ma as j,
  yt as k,
  Me as l,
  Xn as m,
  No as n,
  Or as o,
  Qn as p,
  Ft as q,
  Gr as r,
  pe as s,
  ut as t,
  se as u,
  ar as v,
  Ge as w,
  ga as x,
  Sa as y,
  Ra as z
};
