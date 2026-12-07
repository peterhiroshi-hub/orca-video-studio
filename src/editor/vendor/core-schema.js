/* Bundled offline from IcestoneTech/video-studio-core@e1739859643e8ddbdc0895930682454496a82c3a (@ovs/workbench-ui) */
import { o as g, n as I, e as A, r as ee, s as n, u as he, b as E, a as k, t as Oo, Z as J, l as O, d as ze, c as Ne } from "./zod-vendor.js";
const Po = new Uint32Array([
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
function xt(e) {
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
function mt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), a = e.length * 8 >>> 0, o = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(o);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(o - 8, t, !1), s.setUint32(o - 4, a, !1);
  let d = 1779033703, i = 3144134277, c = 1013904242, l = 2773480762, u = 1359893119, f = 2600822924, m = 528734635, h = 1541459225;
  const _ = new Uint32Array(64);
  for (let N = 0; N < o; N += 64) {
    for (let U = 0; U < 16; U += 1)
      _[U] = s.getUint32(N + U * 4, !1);
    for (let U = 16; U < 64; U += 1) {
      const te = ce(_[U - 15], 7) ^ ce(_[U - 15], 18) ^ _[U - 15] >>> 3, Z = ce(_[U - 2], 17) ^ ce(_[U - 2], 19) ^ _[U - 2] >>> 10;
      _[U] = _[U - 16] + te + _[U - 7] + Z >>> 0;
    }
    let p = d, x = i, b = c, T = l, $ = u, R = f, S = m, w = h;
    for (let U = 0; U < 64; U += 1) {
      const te = ce($, 6) ^ ce($, 11) ^ ce($, 25), Z = $ & R ^ ~$ & S, ke = w + te + Z + Po[U] + _[U] >>> 0, ge = ce(p, 2) ^ ce(p, 13) ^ ce(p, 22), Ie = p & x ^ p & b ^ x & b, Oe = ge + Ie >>> 0;
      w = S, S = R, R = $, $ = T + ke >>> 0, T = b, b = x, x = p, p = ke + Oe >>> 0;
    }
    d = d + p >>> 0, i = i + x >>> 0, c = c + b >>> 0, l = l + T >>> 0, u = u + $ >>> 0, f = f + R >>> 0, m = m + S >>> 0, h = h + w >>> 0;
  }
  const C = new Uint8Array(32), v = new DataView(C.buffer), y = [d, i, c, l, u, f, m, h];
  for (let N = 0; N < 8; N += 1)
    v.setUint32(N * 4, y[N], !1);
  return C;
}
function va(e) {
  let t = "";
  for (let a = 0; a < e.length; a += 1)
    t += e[a].toString(16).padStart(2, "0");
  return t;
}
function oe(e) {
  return va(mt(xt(e)));
}
function wo(e, t) {
  let o = xt(e);
  o.length > 64 && (o = mt(o));
  const r = new Uint8Array(64);
  r.set(o);
  const s = new Uint8Array(64), d = new Uint8Array(64);
  for (let f = 0; f < 64; f += 1)
    s[f] = r[f] ^ 54, d[f] = r[f] ^ 92;
  const i = xt(t), c = new Uint8Array(64 + i.length);
  c.set(s, 0), c.set(i, 64);
  const l = mt(c), u = new Uint8Array(64 + l.length);
  return u.set(d, 0), u.set(l, 64), va(mt(u));
}
function ht(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (o) => o === void 0 ? "null" : ht(o)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((o) => t[o] !== void 0).sort().map((o) => `${JSON.stringify(o)}:${ht(t[o])}`).join(",")}}`;
}
const ta = Object.freeze({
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
function Ee(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => Ee(i)).join(" + ");
  const a = t.startsWith("clip:") ? t.slice(5) : t, o = ta[a] ?? ta[a.toLowerCase()];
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
const Ze = 1e-6, et = Number.MAX_SAFE_INTEGER, H = g({
  value: I().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: I().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(Ze, {
    message: `RationalTime.rate must be >= ${Ze}`
  }).max(et, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), ne = g({
  startTime: H,
  duration: H.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), Uo = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function Ve(e) {
  return e < 0n ? -e : e;
}
function ba(e, t) {
  let a = Ve(e), o = Ve(t);
  for (; o !== 0n; ) {
    const r = a % o;
    a = o, o = r;
  }
  return a === 0n ? 1n : a;
}
function Lo(e, t) {
  return e === 0n || t === 0n ? 0n : Ve(e / ba(e, t) * t);
}
function Ge(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = t < 0n ? -1n : 1n, o = e * a, r = Ve(t), s = ba(o, r);
  return { num: o / s, den: r / s };
}
function se(e) {
  if (!Number.isFinite(e) || e < Ze || e > et)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${Ze}, ${et}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of Uo)
    if (Math.abs(e - l.approx) < 1e-6)
      return Ge(l.num, l.den);
  const t = e.toString().toLowerCase(), [a = "0", o = "0"] = t.split("e"), r = Number.parseInt(o, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", d = ""] = a.split("."), i = BigInt(s + d);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const c = r - d.length;
  return c >= 0 ? { num: i * 10n ** BigInt(c), den: 1n } : Ge(i, 10n ** BigInt(-c));
}
function Ue(e, t) {
  const a = Number(e);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return a;
}
function pe(e) {
  H.parse(e);
  const t = se(e.rate);
  return Ge(BigInt(e.value) * t.den, t.num);
}
function M(e, t) {
  return H.parse({ value: e, rate: t });
}
function L(e, t) {
  return ne.parse({ startTime: e, duration: t });
}
function Ft(e, t, a) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const o = e / t, r = e % t;
  if (r === 0n)
    return o;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return a === "floor" ? e < 0n ? o - 1n : o : a === "ceil" ? e > 0n ? o + 1n : o : Ve(r) * 2n >= t ? e >= 0n ? o + 1n : o - 1n : o;
}
function ka(e, t, a = "nearest") {
  H.parse(e);
  const o = se(t), r = se(e.rate);
  if (r.num === o.num && r.den === o.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * o.num * r.den, d = o.den * r.num, i = Ft(s, d, a);
  return {
    value: Ue(i, "rescaleRationalTime"),
    rate: t
  };
}
function Fo(e, t) {
  const a = pe(e), o = pe(t), r = a.num * o.den, s = o.num * a.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function Ca(e, t, a, o) {
  H.parse(e), H.parse(t);
  const r = se(e.rate), s = se(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const m = BigInt(e.value) + a * BigInt(t.value), h = {
      value: Ue(m, "combineRationalTimes"),
      rate: e.rate
    };
    return o === void 0 ? h : ka(h, o, "nearest");
  }
  const d = pe(e), i = pe(t), c = Ge(
    d.num * i.den + a * i.num * d.den,
    d.den * i.den
  );
  if (o !== void 0) {
    const m = se(o), h = c.num * m.num, _ = c.den * m.den, C = Ft(h, _, "nearest");
    return {
      value: Ue(C, "combineRationalTimes(targetRate)"),
      rate: o
    };
  }
  const l = Lo(r.num, s.num), u = Number(l);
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
function Dt(e, t, a) {
  return Ca(e, t, 1n, a);
}
function Br(e, t, a) {
  return Ca(e, t, -1n, a);
}
function Ke(e) {
  const t = pe(e);
  return Number(t.num) / Number(t.den);
}
function fe(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const a = se(t), o = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, u = 10n ** BigInt(l), f = BigInt(i.replace(".", "")) * s;
    return Ge(f, u);
  })(), r = Ft(o.num * a.num, o.den * a.den, "nearest");
  return {
    value: Ue(r, "secondsToRationalTime"),
    rate: t
  };
}
function pt(e) {
  return ne.parse(e), Dt(e.startTime, e.duration);
}
function aa(e, t) {
  return Ge(e.num * t.den + t.num * e.den, e.den * t.den);
}
function oa(e, t) {
  const a = e.num * t.den, o = t.num * e.den;
  return a < o ? -1 : a > o ? 1 : 0;
}
function Bt(e, t) {
  if (ne.parse(e), ne.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const a = pe(e.startTime), o = aa(a, pe(e.duration)), r = pe(t.startTime), s = aa(r, pe(t.duration));
  return oa(a, s) < 0 && oa(r, o) < 0;
}
function rt(e) {
  return e.toString().padStart(2, "0");
}
function Zr(e) {
  H.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), a = e.value < 0, o = Ve(BigInt(e.value)), r = o % t, s = o / t, d = s % 60n, i = s / 60n, c = i % 60n, l = i / 60n;
  return `${a ? "-" : ""}${rt(l)}:${rt(c)}:${rt(d)}:${rt(r)}`;
}
const ot = A([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Do = A([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), Bo = A([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Zo = A([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), ya = g({
  uri: n().min(1),
  kind: A(["video", "audio", "image", "generated", "missing"]),
  availableRange: ne.optional(),
  mimeType: n().min(1).optional(),
  metadata: ee(n(), he()).optional()
}), Vo = g({
  id: n().min(1),
  clipId: n().min(1),
  batchId: n().min(1).optional(),
  variantId: n().min(1).optional(),
  providerId: ot,
  label: n().min(1),
  status: Bo,
  mediaRef: ya,
  prompt: n().optional(),
  seed: I().int().optional(),
  score: I().min(0).max(1).optional(),
  createdAt: n().min(1)
}), Aa = g({
  id: n().min(1).default("beat_0"),
  time: H,
  strength: I().finite().min(0).max(1),
  barIndex: I().int().nonnegative().default(0),
  beatIndex: I().int().nonnegative().default(0),
  isDownbeat: E(),
  bpmEstimate: I().finite().positive().optional()
}), Go = g({
  id: n().min(1),
  range: ne,
  text: n().min(1),
  speaker: n().min(1).optional(),
  style: g({
    position: A(["bottom", "top", "center"]).default("bottom"),
    color: n().default("#FFFFFF"),
    fontSize: I().positive().default(24)
  }).optional()
}), Ta = g({
  id: n().min(1),
  name: n().min(1),
  kind: Zo,
  time: H,
  duration: H.optional(),
  color: n().optional(),
  note: n().optional(),
  beat: Aa.optional()
}), Ko = g({
  id: n().min(1),
  name: n().min(1),
  sourceRange: ne,
  timelineStart: H,
  mediaRef: ya,
  activeTakeId: n().min(1).nullable().optional(),
  takes: k(Vo).default([]),
  nodeGraphId: n().min(1).nullable().optional(),
  markers: k(Ta).default([]),
  subtitleCues: k(Go).default([]),
  beatMarkers: k(Aa).default([]),
  enabled: E().default(!0),
  metadata: ee(n(), he()).optional()
}), Ra = g({
  id: n().min(1),
  name: n().min(1),
  kind: Do,
  clips: k(Ko).default([]),
  markers: k(Ta).default([]),
  muted: E().default(!1),
  solo: E().default(!1),
  locked: E().default(!1),
  metadata: ee(n(), he()).optional()
}), Ho = A([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), zo = A([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), jo = g({
  id: n().min(1),
  batchId: n().min(1),
  providerId: ot,
  modelName: n().min(1),
  status: Ho,
  seed: I().int().optional(),
  costEstimateUsd: I().nonnegative().optional(),
  latencyMs: I().nonnegative().optional(),
  assetUri: n().min(1).optional(),
  thumbnailUri: n().min(1).optional(),
  error: n().optional(),
  createdAt: n().min(1),
  completedAt: n().min(1).optional()
}), Vr = g({
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: A(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: I().positive(),
  fps: I().positive().default(24),
  seed: I().int().optional(),
  referenceImageUri: n().min(1).optional(),
  providerOptions: ee(n(), he()).optional()
}), qo = g({
  id: n().min(1),
  projectId: n().min(1),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: A(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: I().positive(),
  providers: k(ot).min(1),
  variants: k(jo).default([]),
  status: zo,
  createdAt: n().min(1)
});
g({
  maxDurationSeconds: I().positive(),
  supportsImageToVideo: E(),
  supportsNegativePrompt: E(),
  supportsSeed: E(),
  maxConcurrentJobs: I().int().positive()
});
const Xe = Oo([I(), I(), I()]), Zt = g({
  lift: Xe.default([0, 0, 0]),
  gamma: Xe.default([1, 1, 1]),
  gain: Xe.default([1, 1, 1]),
  exposure: I().min(-6).max(6).default(0),
  contrast: I().min(0).max(3).default(1),
  saturation: I().min(0).max(3).default(1),
  temperature: I().min(-100).max(100).default(0),
  tint: I().min(-100).max(100).default(0),
  highlights: I().min(-1).max(1).default(0),
  shadows: I().min(-1).max(1).default(0),
  lutIntensity: I().min(0).max(1).default(1)
}), Wo = Zt.parse({}), Vt = g({
  id: n().min(1),
  title: n().min(1),
  size: I().int().min(2).max(65),
  domainMin: Xe.default([0, 0, 0]),
  domainMax: Xe.default([1, 1, 1]),
  data: k(I().finite())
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
const Yo = A([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Xo = g({
  x: I().finite(),
  y: I().finite()
}), Me = g({
  id: n().min(1),
  label: n().min(1),
  position: Xo,
  enabled: E().default(!0)
}), Qo = Me.extend({
  kind: O("input"),
  params: g({
    sourceSlot: n().min(1).default("primary")
  })
}), Jo = Me.extend({
  kind: O("color_grade"),
  params: Zt
}), en = Me.extend({
  kind: O("lut_3d"),
  params: g({
    lutId: n().min(1).nullable(),
    intensity: I().min(0).max(1).default(1)
  })
}), tn = Me.extend({
  kind: O("transform"),
  params: g({
    translateX: I().finite().default(0),
    translateY: I().finite().default(0),
    scaleX: I().finite().default(1),
    scaleY: I().finite().default(1),
    rotationDeg: I().finite().default(0),
    opacity: I().min(0).max(1).default(1)
  })
}), an = Me.extend({
  kind: O("blend"),
  params: g({
    mode: Yo.default("normal"),
    opacity: I().min(0).max(1).default(1)
  })
}), on = Me.extend({
  kind: O("blur"),
  params: g({
    radius: I().min(0).max(256).default(0),
    direction: A(["both", "horizontal", "vertical"]).default("both")
  })
}), nn = Me.extend({
  kind: O("output"),
  params: g({
    colorspace: A(["rec709", "srgb", "p3"]).default("rec709")
  })
}), sn = ze("kind", [
  Qo,
  Jo,
  en,
  tn,
  an,
  on,
  nn
]), rn = g({
  id: n().min(1),
  fromNodeId: n().min(1),
  fromPort: n().min(1).default("out"),
  toNodeId: n().min(1),
  toPort: n().min(1).default("in")
}), Ea = g({
  id: n().min(1),
  name: n().min(1),
  nodes: k(sn),
  edges: k(rn)
});
function xa(e, t, a = 2) {
  const o = [], r = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let d = 0; d < a; d++)
      for (let i = 0; i < a; i++)
        o.push(i / r, d / r, s / r);
  return Vt.parse({
    id: e,
    title: t,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: o
  });
}
const F = I().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), Gr = A([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Na = A([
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
const dn = A([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), cn = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Gt = g({
  id: n().min(1),
  displayName: n().min(1),
  tier: Na,
  connectorId: n().min(1),
  externalVoiceId: n().min(1),
  referenceSampleUri: n().min(1).optional(),
  language: n().regex(
    cn,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: I().finite().min(0.5).max(2),
  emotion: dn,
  pitchSemitones: I().finite().min(-6).max(6),
  locked: E()
}), ln = g({
  enabled: E(),
  dialogueTrackIds: k(n().min(1)),
  bgmTrackIds: k(n().min(1)),
  attenuationDb: I().finite().max(0),
  attackMs: I().finite().nonnegative(),
  releaseMs: I().finite().nonnegative(),
  thresholdDb: I().finite().max(0)
}), Ma = Ne([
  O(48e3),
  O(44100)
]), Kt = g({
  sampleRateHz: Ma,
  targetLufs: I().finite(),
  truePeakDbtp: I().finite().max(0),
  loudnessRangeLu: I().finite().positive(),
  ducking: ln
});
g({
  integratedLufs: I().finite(),
  truePeakDbtp: I().finite(),
  loudnessRangeLu: I().finite().nonnegative(),
  withinTolerance: E()
});
const un = A([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Kr = g({
  word: n().min(1),
  startTime: H,
  endTime: H,
  confidence: I().finite().min(0).max(1)
}).superRefine((e, t) => {
  Ke(e.endTime) < Ke(e.startTime) && t.addIssue({
    code: J.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), mn = g({
  tier: Na,
  connectorId: n().min(1),
  measuredDriftMs: I().finite().nonnegative().optional()
}), $a = g({
  id: n().min(1),
  kind: un,
  videoTrackId: n().min(1),
  videoClipId: n().min(1),
  audioTrackId: n().min(1),
  audioClipId: n().min(1),
  videoTime: H,
  audioTime: H,
  toleranceMs: I().finite().positive().default(42),
  provenance: mn.optional()
}), Hr = g({
  videoDurationMs: I().finite().nonnegative(),
  audioDurationMs: I().finite().nonnegative(),
  driftMs: I().finite().nonnegative(),
  fps: I().finite().positive(),
  sampleRateHz: Ma,
  maxAllowedDriftMs: I().finite().positive(),
  withinOneFrame: E(),
  measuredAt: n().min(1).optional()
}), St = A([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), pn = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], fn = /^clip:[A-Za-z0-9._:-]+$/, hn = /^track:[VAST][1-9]\d*$/, nt = Ne([
  A(pn),
  n().regex(
    hn,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  n().regex(
    fn,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), gn = A([
  "working",
  "waiting_approval",
  "idle"
]), In = g({
  x: I().finite().min(0).max(1),
  y: I().finite().min(0).max(1)
}), _n = g({
  botId: n().min(1),
  role: St,
  displayNameZh: n().min(1),
  colorHex: n().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: gn,
  targetAnchor: nt,
  relativeOffset: In.optional(),
  actionBubbleZh: n().min(1),
  progressPct: I().finite().min(0).max(100).optional(),
  updatedAtIso: n().min(1),
  ttlMs: I().int().positive().default(8e3)
}), Sn = g({
  id: n().min(1),
  botId: n().min(1),
  role: St,
  targetAnchor: nt,
  summaryZh: n().min(1),
  timestampIso: n().min(1),
  proposalId: n().min(1).optional()
}), Ae = Object.freeze({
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
}), vn = A([
  "propose_only",
  "human_confirmed_apply"
]), bn = g({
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
}), kn = g({
  targetLufs: Ne([O(-14), O(-16)]).optional(),
  duckingEnabled: E().optional(),
  duckingAttenuationDb: I().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: I().finite().min(0.5).max(2).optional()
}), Cn = A([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), yn = g({
  action: Cn,
  trackId: n().min(1),
  clipId: n().min(1).optional(),
  payload: ee(n(), he())
}), re = g({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mode: vn,
  expectedRevision: F,
  gradeParams: bn.optional(),
  audioMixParams: kn.optional(),
  timelineEdits: k(yn).optional(),
  summaryZh: n().min(1).optional(),
  targetAnchor: nt.optional()
}), An = A([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Tn = A([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), Rn = g({
  hostMode: Tn,
  orcaRuntimeDetected: E(),
  connectedBotNames: k(n()),
  boundProjectPath: n().nullable(),
  liveSyncPhase: An,
  lastSyncAtIso: n().min(1).optional(),
  errorMessage: n().optional()
}), zr = "orca plugin install peterhiroshi-hub/orca-video-studio", Oa = A([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), jr = g({
  status: Oa,
  orcaAppInstalled: E(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: E(),
  pluginInstalled: E(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1)
}), En = A([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), xn = g({
  status: En,
  repoFullName: n().min(1).optional(),
  branch: n().min(1).optional(),
  lastCommitSha: n().min(1).optional(),
  lastCommitSummary: n().optional(),
  pendingChangeSummary: k(n()).optional(),
  openPrUrl: n().min(1).optional(),
  authGuidanceText: n().optional(),
  managedByBot: E(),
  lastSyncedAtIso: n().min(1).optional()
}), Nn = A([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Mn = A(["private", "public"]), $n = g({
  action: Nn,
  projectFilePath: n().min(1),
  repoFullName: n().min(1).optional(),
  visibility: Mn.optional(),
  branchName: n().min(1).optional(),
  commitMessage: n().min(1).optional(),
  prTitle: n().min(1).optional(),
  prBody: n().optional(),
  includeExports: E().default(!0)
}).strict(), qr = [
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
], On = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Wr(e) {
  const t = e.projectFilePath.trim(), a = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : On).map((i, c) => {
    const l = Ae[i];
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
const Pn = A([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), Pa = A([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), wn = /^[0-9a-fA-F]{64}$/, Un = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, wa = g({
  id: n().min(1),
  kind: Pn,
  name: n().min(1),
  description: n(),
  canonicalTraitTokens: k(n().min(1)).default([]),
  referenceUris: k(n().min(1)).default([]),
  contentSha256: n().regex(
    wn,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: k(
    n().regex(
      Un,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: n().min(1).optional(),
  seedAnchor: I().int().optional(),
  framingAnchor: Pa.optional(),
  metadata: ee(n(), he()).optional()
}), Ln = A(["project", "track", "clip"]), Fn = A(["strict", "guided"]), Ua = g({
  id: n().min(1),
  assetId: n().min(1),
  scope: Ln,
  targetId: n().min(1).optional(),
  strength: Fn,
  weight: I().finite().min(0).max(1),
  enabled: E()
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
const na = {
  project: 1,
  track: 2,
  clip: 3
}, Dn = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function we(e, t) {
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
      d[i] = we(e[i], t);
    return Object.freeze(d);
  }
  if (e instanceof Map) {
    const d = /* @__PURE__ */ new Map();
    t.set(e, d);
    for (const [i, c] of e.entries())
      d.set(
        we(i, t),
        we(c, t)
      );
    return Object.freeze(d);
  }
  if (e instanceof Set) {
    const d = /* @__PURE__ */ new Set();
    t.set(e, d);
    for (const i of e.values())
      d.add(we(i, t));
    return Object.freeze(d);
  }
  const o = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, o);
  const r = e, s = Object.keys(r);
  for (let d = 0; d < s.length; d += 1) {
    const i = s[d], c = we(r[i], t);
    i === "__proto__" ? Object.defineProperty(o, i, {
      value: c,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : o[i] = c;
  }
  return Object.freeze(o);
}
function Tt(e) {
  return we(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Bn(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function Yr(e, t, a = {}) {
  const o = /* @__PURE__ */ new Map();
  for (const u of e)
    o.set(u.id, u);
  const r = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!Bn(u, a))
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
    let m = f[0], h = na[m.scope];
    const _ = [];
    for (let y = 1; y < f.length; y += 1) {
      const N = f[y], p = na[N.scope];
      p > h ? (m = N, h = p, _.length = 0) : p === h && (_.push(m), m = N);
    }
    _.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Multiple enabled '${m.scope}' locks target asset '${u}'; '${m.id}' overrides [${_.map((y) => y.id).join(", ")}].`
      })
    );
    const C = f.filter((y) => y.id !== m.id).map((y) => y.id), v = o.get(u) ?? null;
    if (!v)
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
    else if (Dn.has(v.kind)) {
      if (v.referenceUris.filter(
        (N) => typeof N == "string" && N.trim().length > 0
      ).length === 0) {
        const N = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: m.strength === "strict" ? "error" : "warning",
          lockId: m.id,
          assetId: u,
          scope: m.scope,
          message: `Asset '${v.id}' (${v.kind}) has no valid referenceUris required by ${m.strength} ConsistencyLock '${m.id}'.`
        });
        N.severity === "error" ? i.push(N) : c.push(N);
      }
    } else if (v.kind === "brand_palette" && (!v.brandHexColors || v.brandHexColors.length === 0)) {
      const y = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Brand palette asset '${v.id}' has no brandHexColors defined for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      y.severity === "error" ? i.push(y) : c.push(y);
    } else if (v.kind === "lut_preset" && !v.lutId) {
      const y = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `LUT preset asset '${v.id}' is missing lutId for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      y.severity === "error" ? i.push(y) : c.push(y);
    }
    d.push(
      Object.freeze({
        assetId: u,
        lock: Tt(m),
        asset: v ? Tt(v) : null,
        effectiveScope: m.scope,
        overriddenLockIds: Object.freeze([...C])
      })
    );
  }
  const l = Object.freeze([...i, ...c]);
  return Object.freeze({
    target: Tt(a),
    effectiveLocks: Object.freeze(d),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(c),
    issues: l
  });
}
const xe = "1.0.0", Nt = "1.0.0", W = "ovs.bridge.v1";
A([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const de = A(["human-workbench", "orca-plugin"]), ue = A(["propose_only", "commit"]), La = g({
  anchorKind: O("committed_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: ne
}), Fa = g({
  anchorKind: O("committed_range"),
  trackId: n().min(1),
  timelineRange: ne
}), Da = g({
  anchorKind: O("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1)
});
ze("anchorKind", [
  La,
  Fa,
  Da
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
const Zn = ze("anchorKind", [
  La,
  Fa
]), ia = g({
  bridgeProtocolVersion: O(Nt),
  coreSchemaVersion: O(xe),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedProjectRevision: F,
  targetAnchor: Zn,
  candidateRef: Da,
  reason: n().optional()
}), Ht = A([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Mt(e) {
  return e === "mock" ? "comfyui" : e;
}
const Ba = A([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Vn = A(["Video", "Audio", "Subtitle"]), Gn = A([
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
const zt = g({
  anchorKind: O("saved_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: ne
}), Za = g({
  anchorKind: O("saved_range"),
  trackId: n().min(1),
  timelineRange: ne
}), Va = g({
  anchorKind: O("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1),
  trackId: n().min(1).optional(),
  clipId: n().min(1).optional()
}), Kn = ze("anchorKind", [
  zt,
  Za,
  Va
]), Hn = g({
  entityKind: O("saved_clip"),
  clipId: n().min(1),
  trackId: n().min(1),
  name: n().min(1),
  startSec: I().finite().nonnegative(),
  durationSec: I().finite().positive(),
  sourceBatchId: n().min(1).nullable(),
  sourceTakeId: n().min(1).nullable(),
  model: Ht.nullable(),
  modelName: n().min(1).nullable().optional(),
  gradePreset: Ba,
  lutIntensity: I().min(0).max(1)
}), zn = g({
  id: n().min(1),
  trackId: n().min(1),
  coreTrackId: n().min(1),
  name: n().min(1),
  kind: Vn,
  clipIds: k(n().min(1)),
  clips: k(Hn)
}), Ga = g({
  entityKind: O("candidate_take"),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1),
  providerId: ot,
  model: Ht,
  modelName: n().min(1).optional(),
  prompt: n().min(1),
  status: Gn,
  durationSec: I().finite().positive(),
  score: I().min(0).max(1),
  latencyMs: I().nonnegative(),
  seed: I().int(),
  previewSummary: n().min(1),
  promotedClipId: n().min(1).nullable(),
  assetUri: n().min(1).optional()
}), jn = g({
  batchId: n().min(1),
  prompt: n().min(1),
  status: n().min(1),
  mode: A(["core-linked", "standalone"]),
  createdAt: I().int().nonnegative(),
  models: k(Ht),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  providers: k(ot),
  takes: k(Ga)
}), qn = g({
  mode: A(["core-linked", "standalone"]),
  workbenchUrl: n().min(1),
  reachable: E(),
  lastCheckedAt: I().int().nonnegative(),
  note: n()
}), Wn = g({
  schemaVersion: O(W),
  coreSchemaVersion: O(xe),
  projectId: n().min(1),
  projectEpoch: n().min(1),
  projectName: n().min(1),
  fps: I().finite().positive(),
  revision: F,
  activeGradePreset: Ba,
  bridge: qn,
  playhead: H,
  selectionAnchor: Kn.nullable(),
  tracks: k(zn),
  batches: k(jn),
  activeTakes: ee(n(), n().nullable()),
  updatedAt: I().int().nonnegative()
}), Yn = ze("anchorKind", [
  zt,
  Za
]), Ka = g({
  schemaVersion: O(W),
  operation: A(["studio.promote_take", "ovs_promote_take"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: F,
  targetAnchor: Yn,
  candidateRef: Va,
  reason: n().optional()
}), Ha = g({
  schemaVersion: O(W).optional(),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1).optional(),
  targetTrackId: n().min(1).optional(),
  expectedRevision: F,
  expectedProjectId: n().min(1).optional(),
  clipName: n().min(1).optional(),
  actor: de.optional(),
  applyMode: ue.optional(),
  reason: n().optional()
});
Ne([
  Ka,
  Ha
]);
g({
  schemaVersion: O(W),
  operation: A(["studio.update_grade", "ovs_update_grade"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: F,
  targetAnchor: zt,
  graphId: n().min(1),
  nodeId: n().min(1),
  gradeParams: Zt.partial(),
  reason: n().optional()
});
const Xn = g({
  schemaVersion: O(W),
  operation: A(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: F,
  assetReference: wa.optional(),
  lock: Ua,
  reason: n().optional()
}), Qn = g({
  schemaVersion: O(W),
  operation: A(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: F,
  voiceProfile: Gt,
  audioMixSpec: Kt.optional(),
  reason: n().optional()
}), Jn = g({
  schemaVersion: O(W),
  operation: A(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: F,
  syncAnchor: $a,
  reason: n().optional()
});
g({
  schemaVersion: O(W),
  operation: A([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: de.optional(),
  projectId: n().min(1).optional(),
  capability: n().min(1).optional()
});
const ei = g({
  schemaVersion: O(W),
  operation: A([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: F,
  connectorId: n().min(1).optional(),
  capability: n().min(1),
  toolName: n().min(1).optional(),
  args: ee(n(), he()),
  reason: n().optional()
}), za = g({
  schemaVersion: O(W),
  operation: A(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: F,
  patch: re,
  reason: n().optional()
}).strict(), ja = g({
  schemaVersion: O(W),
  operation: A(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: de,
  applyMode: ue.default("propose_only"),
  projectId: n().min(1),
  expectedRevision: F,
  request: $n,
  reason: n().optional()
}).strict();
Ne([
  Xn,
  Qn,
  Jn,
  ei,
  za,
  ja
]);
function sa(e, t) {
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
function ti(e) {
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
function ra(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function qa(e) {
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
      const u = c ? ra(c.take.status) : i.status === "succeeded" ? "ready" : "discarded", f = c && c.take.status === "active" ? c.clip.id : null, m = Ga.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Mt(i.providerId),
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
      status: ra(s.take.status),
      durationSec: Ke(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: o };
}
function ai(e) {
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
        timelineRange: L(a.timelineStart, a.sourceRange.duration)
      };
    }
  }
  return null;
}
function oi(e, t) {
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
function Xr(e) {
  const t = {};
  for (const h of e.tracks)
    if (h.kind !== "take-candidates")
      for (const _ of h.clips)
        t[_.id] = _.activeTakeId ?? null;
  const a = Date.parse(e.updatedAt), o = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: r, companionTracks: s } = ti(e), { byBatch: d } = qa(e), i = e.selectedClipId ? e.tracks.flatMap((h) => h.clips).find((h) => h.id === e.selectedClipId) : void 0, { preset: c } = sa(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const h of e.generationBatches)
    for (const _ of h.variants)
      l.set(_.id, _.modelName);
  const u = s.map(
    ({ coreTrack: h, companionTrackId: _, companionKind: C }) => ({
      id: _,
      trackId: _,
      coreTrackId: h.id,
      name: h.name,
      kind: C,
      clipIds: h.clips.map((v) => v.id),
      clips: h.clips.map((v) => {
        const y = v.activeTakeId ? v.takes.find((T) => T.id === v.activeTakeId) : void 0, { preset: N, lutIntensity: p } = sa(
          e,
          v.nodeGraphId
        ), x = y ? Mt(y.providerId) : null, b = y ? (y.variantId ? l.get(y.variantId) : void 0) ?? y.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: v.id,
          trackId: _,
          name: v.name,
          startSec: Ke(v.timelineStart),
          durationSec: Ke(v.sourceRange.duration),
          sourceBatchId: y?.batchId ?? null,
          sourceTakeId: v.activeTakeId ?? null,
          model: x,
          modelName: b,
          gradePreset: N,
          lutIntensity: p
        };
      })
    })
  ), f = e.generationBatches.map((h) => {
    const _ = Date.parse(h.createdAt), C = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, v = Array.from(
      new Set(h.providers.map(Mt))
    );
    return {
      batchId: h.id,
      prompt: h.prompt,
      status: h.status,
      mode: "core-linked",
      createdAt: C,
      models: v,
      targetTrackId: h.targetTrackId ? r.get(h.targetTrackId) ?? h.targetTrackId : void 0,
      targetClipId: h.targetClipId,
      providers: h.providers,
      takes: d.get(h.id) ?? []
    };
  }), m = ai(e);
  return Wn.parse({
    schemaVersion: W,
    coreSchemaVersion: xe,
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
    selectionAnchor: oi(m, r),
    tracks: u,
    batches: f,
    activeTakes: t,
    updatedAt: o
  });
}
function da(e, t) {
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
function ca(e, t, a, o) {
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
function Qr(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const a = e;
  if ("schemaVersion" in a && a.schemaVersion !== void 0 && a.schemaVersion !== W)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const { entries: o } = qa(t);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const C = a.targetAnchor, v = typeof C == "object" && C !== null ? C.anchorKind : void 0;
    if (v !== "saved_clip" && v !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(v)}"`
      };
    const y = a.candidateRef;
    if (typeof y == "object" && y !== null && y.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(y.anchorKind)}"`
      };
    const N = Ka.safeParse(e);
    if (!N.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: N.error.issues.map((S) => S.message).join("; ")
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
    const x = da(t, p.targetAnchor.trackId);
    if (!x)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${p.targetAnchor.trackId}" not found`
      };
    if (x.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${x.id}" is a take-candidates track, not saved timeline content`
      };
    let b;
    if (p.targetAnchor.anchorKind === "saved_clip") {
      const S = p.targetAnchor.clipId, w = x.clips.find((U) => U.id === S);
      if (!w)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${S}" not found on track "${x.id}"`
        };
      b = {
        anchorKind: "committed_clip",
        trackId: x.id,
        clipId: w.id,
        timelineRange: p.targetAnchor.timelineRange
      };
    } else
      b = {
        anchorKind: "committed_range",
        trackId: x.id,
        timelineRange: p.targetAnchor.timelineRange
      };
    const T = o.find(
      (S) => S.takeId === p.candidateRef.takeId && S.batchId === p.candidateRef.batchId && S.variantId === p.candidateRef.variantId
    ) ?? o.find(
      (S) => S.takeId === p.candidateRef.takeId && S.batchId === p.candidateRef.batchId
    ) ?? o.find((S) => S.takeId === p.candidateRef.takeId), $ = ca(
      T,
      p.candidateRef.batchId,
      p.candidateRef.variantId,
      p.candidateRef.takeId
    );
    return $.ok ? { ok: !0, proposal: ia.parse({
      bridgeProtocolVersion: Nt,
      coreSchemaVersion: xe,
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
  const s = Ha.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((C) => C.message).join("; ")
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
  const l = da(t, d.targetTrackId);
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
    (C) => C.takeId === d.takeId && C.batchId === d.batchId && C.variantId === d.variantId
  ) : void 0) ?? o.find((C) => C.takeId === d.takeId && C.batchId === d.batchId) ?? o.find((C) => C.takeId === d.takeId), f = ca(
    u,
    d.batchId,
    d.variantId,
    d.takeId
  );
  if (!f.ok)
    return f;
  const m = (d.clipName ? l.clips.find((C) => C.name === d.clipName) : void 0) ?? (f.entry.ownerClipId ? l.clips.find((C) => C.id === f.entry.ownerClipId) : void 0) ?? (f.entry.batchTargetClipId ? l.clips.find((C) => C.id === f.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((C) => C.id === t.selectedClipId) : void 0) ?? l.clips[0], h = m ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: m.id,
    timelineRange: L(
      m.timelineStart,
      m.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: L(
      t.playhead,
      M(
        Math.max(
          1,
          fe(
            f.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: ia.parse({
    bridgeProtocolVersion: Nt,
    coreSchemaVersion: xe,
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
function ni(e, t, a, o, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${o} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== W)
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
function Jr(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const a = t;
  if (a.schemaVersion !== W)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const o = za.safeParse(t);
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
function ed(e, t) {
  return ni(
    t,
    e,
    ja,
    "ovs_github_sync_action"
  );
}
const ii = g({
  schemaVersion: A(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: E().default(!0),
  includeMarkers: E().default(!0),
  prettyPrint: E().default(!0)
}), si = g({
  version: A(["1.10", "1.11"]).default("1.10"),
  targetApp: A(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: A(["relative", "absolute"]).default("relative"),
  includeSubtitles: E().default(!0)
}), ri = g({
  container: A(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: A(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: A(["aac", "pcm_s16le"]).default("aac"),
  width: I().int().positive(),
  height: I().int().positive(),
  fps: I().finite().positive(),
  bitrateKbps: I().int().positive().default(18e3),
  pixelFormat: A(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: n().min(1)
}), di = A(["otio", "fcpxml", "local-render"]), ci = g({
  id: n().min(1),
  projectId: n().min(1),
  projectRevision: F,
  format: di,
  range: ne.optional(),
  otio: ii.optional(),
  fcpxml: si.optional(),
  localRender: ri.optional(),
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
}), li = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, ui = A([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), mi = A(["16:9", "9:16", "1:1"]), pi = Ne([
  O(-14),
  O(-16)
]), fi = A([
  "auto_progressive",
  "builtin_baseline_only"
]), hi = g({
  shotIndex: I().int().nonnegative(),
  startSec: I().finite().nonnegative(),
  durationSec: I().finite().positive(),
  framing: Pa,
  cameraMotion: ui,
  visualSummary: n().min(1),
  voiceoverLine: n().optional(),
  onScreenText: n().optional(),
  cutOnBeat: E()
}), gi = g({
  id: n().min(1),
  sourceVideoUri: n().min(1),
  durationSec: I().finite().positive(),
  fps: I().finite().positive().min(Ze).max(et),
  aspectRatio: mi,
  estimatedBpm: I().finite().positive(),
  dominantPaletteHex: k(
    n().regex(
      li,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: n().min(1),
  shots: k(hi)
}), Ii = g({
  breakdownId: n().min(1),
  targetBrandName: n().min(1),
  targetAssetIds: k(n().min(1)),
  targetVoiceProfileId: n().min(1),
  targetLufs: pi,
  executionMode: fi
}), je = A([
  "ask_before_generating",
  "generate_without_asking"
]), _i = A([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), Si = A([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), vi = A([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), bi = g({
  optionId: n().min(1),
  labelZh: n().min(1),
  recommended: E().optional(),
  actionType: vi,
  payload: ee(n(), he()).optional()
}), X = g({
  decisionId: n().min(1),
  triggerKind: Si,
  pausedNodeId: n().min(1),
  contextSummaryZh: n().min(1),
  questionZh: n().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: k(bi).min(1),
  allowFreeformReply: E(),
  orcaNativeNeedsYouSync: E(),
  planId: n().min(1).optional(),
  conflictId: n().min(1).optional(),
  createdAtIso: n().min(1).optional()
}), ki = A(["daily", "weekly", "monthly"]), Ci = g({
  runCostCapUsd: I().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: I().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: I().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: ki.default("monthly"),
  maxRetriesPerStep: I().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: O(!0).default(!0)
}).strict(), ve = Ci.superRefine(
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
), it = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), yi = A([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Se = g({
  stepId: n().min(1),
  labelZh: n().min(1),
  targetClipIds: k(n().min(1)),
  routeTier: _i,
  providerId: n().min(1),
  cacheHit: E(),
  inputFingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: I().finite().min(0),
  estimatedDurationSec: I().finite().min(0),
  reversible: E(),
  enabledByUser: E(),
  priceUnknown: E().optional(),
  offlineUnavailable: E().optional(),
  unitPriceLabelZh: n().min(1).optional(),
  assetLockIds: k(n().min(1)).optional(),
  seedAnchor: I().int().optional()
}), Qe = g({
  planId: n().min(1),
  projectPath: n().min(1),
  baseRevision: F,
  permissionMode: je,
  steps: k(Se),
  totalEstimatedCostUsd: I().finite().min(0),
  savedByCacheAndLocalUsd: I().finite().min(0),
  projectSpentSoFarUsd: I().finite().min(0),
  requiresManualApproval: E(),
  pauseReason: yi.optional()
}), Wa = A([
  "human_manual",
  "auto_within_budget_cap"
]), Ya = g({
  entryId: n().min(1),
  planId: n().min(1),
  stepId: n().min(1),
  providerId: n().min(1),
  estimatedCostUsd: I().finite().min(0),
  actualCostUsd: I().finite().min(0).nullable(),
  approvedBy: Wa,
  createdAtIso: n().min(1)
}), Xa = g({
  stepId: n().min(1),
  targetClipIds: k(n().min(1)),
  fingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: n().min(1),
  outputUri: n().min(1),
  assetLockIds: k(n().min(1)),
  seedAnchor: I().int().nullable(),
  savedBaselineCostUsd: I().finite().min(0),
  cachedAtIso: n().min(1)
}), Qa = g({
  tokenId: n().min(1),
  planId: n().min(1),
  projectId: n().min(1),
  baseRevision: F,
  approvedStepIds: k(n().min(1)),
  approvedStepLimits: ee(n().min(1), I().finite().min(0)),
  maxApprovedCostUsd: I().finite().min(0),
  approvedBy: Wa,
  issuedAtIso: n().min(1),
  expiresAt: n().min(1),
  signature: n().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), Ai = 900 * 1e3, Ti = 5e3, Ri = 1e-12;
function Ei() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  }
  return oe(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const xi = Ei();
let la = 0;
const Le = /* @__PURE__ */ new Map();
function Ja(e) {
  return wo(
    xi,
    ht(e)
  );
}
function Ni(e) {
  if (Le.size >= Ti) {
    const t = Le.keys().next().value;
    t !== void 0 && Le.delete(t);
  }
  Le.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function Mi(e, t) {
  if (!e) return;
  const a = Le.get(e);
  if (a)
    for (const [o, r] of a.activeRetryLeases.entries())
      r === t && a.activeRetryLeases.delete(o);
}
function $t(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      $t(t);
  else
    for (const t of Object.keys(e))
      $t(e[t]);
  return e;
}
function Te(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Re(e, t = "usd") {
  if (!Te(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function B(e, t = "usd") {
  const a = Re(e, t);
  return Number(a.toFixed(6));
}
function Q(e, t) {
  return !Te(e) || !Te(t) ? !0 : e > t + Ri;
}
function $i(e) {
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
  return oe(ht(o));
}
function tt(e) {
  const t = Re(e, "usd");
  return Math.round(t * 100) / 100;
}
function gt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const a of e) {
    const o = a.actualCostUsd ?? a.estimatedCostUsd;
    t += Re(o, `costLedger[${a.entryId}]`);
  }
  return B(t, "projectSpentUsd");
}
const Oi = A([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), eo = g({
  stepId: n().min(1),
  kind: Oi,
  labelZh: n().min(1),
  targetClipIds: k(n().min(1)).default([]),
  prompt: n().default(""),
  assetLockIds: k(n().min(1)).default([]),
  seedAnchor: I().int().nullable().optional(),
  clipDurationSec: I().finite().min(0).default(5),
  upstreamAudioHash: n().optional(),
  params: ee(n(), he()).optional(),
  externalProviderId: n().min(1).optional(),
  externalUnitPriceUsd: I().finite().min(0).nullable().optional(),
  externalHealthy: E().optional(),
  baselinePaidCostUsd: I().finite().min(0).optional(),
  estimatedDurationSec: I().finite().min(0).optional(),
  reversible: E().optional(),
  enabledByUser: E().optional()
}), Pi = g({
  planId: n().min(1).optional(),
  projectPath: n().min(1).default("project.ovs.json"),
  steps: k(eo).min(1),
  offlineMode: E().optional(),
  permissionMode: je.optional(),
  budgetGuard: ve.optional(),
  pausedNodeId: n().min(1).optional(),
  orcaNativeNeedsYouSync: E().optional(),
  timestampIso: n().min(1).optional()
}), wi = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function ft(e, t = {}) {
  const a = t.budgetGuard ?? it, o = t.pausedNodeId ?? e.steps.find((h) => h.routeTier === "external_paid_hero" || !h.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((h) => h.priceUnknown), s = e.steps.some((h) => h.offlineUnavailable), d = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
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
    const h = tt(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = tt(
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
function Ui(e, t) {
  const a = Date.now(), o = Pi.parse(t), r = o.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = ve.parse(
    o.budgetGuard ?? e.budgetGuard ?? it
  ), d = gt(e.costLedger), i = B(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const S of c)
    l.set(S.fingerprintSha256, S);
  const u = Date.now(), f = [];
  let m = 0, h = 0;
  for (const S of o.steps) {
    const w = $i({
      normalizedPrompt: S.prompt,
      assetLockIds: S.assetLockIds,
      seedAnchor: S.seedAnchor ?? null,
      clipDurationSec: S.clipDurationSec,
      upstreamAudioHash: S.upstreamAudioHash,
      params: S.params
    }), U = l.get(w), te = S.reversible ?? S.kind !== "destructive_edit", Z = S.enabledByUser ?? !0, ke = S.estimatedDurationSec ?? Math.max(1, S.clipDurationSec * 0.6);
    if (U && S.kind !== "destructive_edit") {
      const qe = U.savedBaselineCostUsd > 0 ? U.savedBaselineCostUsd : S.baselinePaidCostUsd ?? S.externalUnitPriceUsd ?? 0.35;
      h += qe, f.push(
        Se.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds.length > 0 ? S.targetClipIds : U.targetClipIds,
          routeTier: "cached_reuse",
          providerId: U.providerId,
          cacheHit: !0,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: Z,
          assetLockIds: S.assetLockIds.length > 0 ? S.assetLockIds : U.assetLockIds,
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : U.seedAnchor !== null ? { seedAnchor: U.seedAnchor } : {}
        })
      );
      continue;
    }
    if (wi.has(S.kind)) {
      const qe = S.baselinePaidCostUsd ?? 0.15;
      h += qe, f.push(
        Se.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: ke,
          reversible: te,
          enabledByUser: Z,
          ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
        })
      );
      continue;
    }
    if (S.kind === "destructive_edit") {
      f.push(
        Se.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: Z
        })
      );
      continue;
    }
    const ge = S.externalProviderId ?? "mcp.external.hero-video", Ie = !!o.offlineMode || S.externalHealthy === !1, Oe = !Ie && (S.externalUnitPriceUsd === void 0 || S.externalUnitPriceUsd === null), st = Ie || Oe ? 0 : B(S.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    Z && !Ie && (m = B(
      m + st,
      "totalEstimatedCostUsd"
    )), f.push(
      Se.parse({
        stepId: S.stepId,
        labelZh: S.labelZh,
        targetClipIds: S.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: ge,
        cacheHit: !1,
        inputFingerprintSha256: w,
        estimatedCostUsd: st,
        estimatedDurationSec: ke,
        reversible: te,
        enabledByUser: Z,
        ...Oe ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...Ie ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
        ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - u;
  m = B(
    m,
    "totalEstimatedCostUsd"
  ), h = tt(h);
  const C = f.some((S) => S.enabledByUser && !S.reversible), v = f.some(
    (S) => S.enabledByUser && !!S.priceUnknown
  ), y = f.some(
    (S) => S.enabledByUser && !!S.offlineUnavailable
  ), N = f.some(
    (S) => S.enabledByUser && S.routeTier === "external_paid_hero"
  ), p = Q(m, s.runCostCapUsd) || Q(
    d + m,
    s.projectCostCapUsd
  ) || Q(
    i + m,
    s.cycleCostCapUsd
  );
  let x = !1, b;
  C ? (x = !0, b = "DESTRUCTIVE_STEP") : p ? (x = !0, b = "BUDGET_CAP_EXCEEDED") : v || y ? (x = !0, b = "ASK_MODE_DEFAULT") : !N && m === 0 ? (x = !1, b = void 0) : r === "ask_before_generating" ? (x = !0, b = "ASK_MODE_DEFAULT") : (x = !1, b = void 0);
  const T = o.planId ?? `plan_${oe(`${e.id}:${e.revision}:${f.map((S) => S.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, $ = Qe.parse({
    planId: T,
    projectPath: o.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: f,
    totalEstimatedCostUsd: m,
    savedByCacheAndLocalUsd: h,
    projectSpentSoFarUsd: d,
    requiresManualApproval: x,
    ...b ? { pauseReason: b } : {}
  }), R = x ? ft($, {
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
const Li = g({
  plan: Qe,
  action: A(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: ee(
    n().min(1),
    g({
      enabledByUser: E().optional(),
      downgradeToLocal: E().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: I().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: I().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: I().finite().min(0.1).max(1e5).optional(),
  replanSteps: k(eo).optional(),
  tokenTtlMs: I().int().min(1).max(36e5).optional(),
  timestampIso: n().min(1).optional()
});
function td(e, t) {
  const a = Li.parse(t), o = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== a.plan.baseRevision) {
    let S, w;
    if (a.replanSteps && a.replanSteps.length > 0) {
      const U = Ui(e, {
        projectPath: a.plan.projectPath,
        steps: a.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: o
      });
      S = U.proposal, w = U.needsMeCard ?? ft(S, { createdAtIso: o });
    } else
      S = Qe.parse({
        ...a.plan,
        planId: `${a.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: gt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), w = ft(S, {
        createdAtIso: o
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${a.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: S,
      needsMeCard: w
    };
  }
  const r = ve.parse(
    e.budgetGuard ?? it
  );
  let s;
  if (a.action === "raise_cap") {
    const S = a.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, a.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, w = a.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      S,
      Math.ceil((a.plan.projectSpentSoFarUsd + S) * 100) / 100
    ), U = a.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      w,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, a.plan.projectSpentSoFarUsd) + S) * 100
      ) / 100
    );
    s = ve.parse({
      ...r,
      runCostCapUsd: S,
      projectCostCapUsd: w,
      cycleCostCapUsd: U,
      autoFallbackToAskOnCap: !0
    });
  }
  const d = s ?? r;
  let i = 0, c = 0;
  const l = a.plan.steps.map((S) => {
    const w = a.stepOverrides?.[S.stepId], U = a.action === "downgrade_local" || !!w?.downgradeToLocal, te = w?.enabledByUser ?? S.enabledByUser, Z = Re(
      S.estimatedCostUsd,
      `step[${S.stepId}].estimatedCostUsd`
    );
    return U && S.routeTier === "external_paid_hero" ? (c += Z, Se.parse({
      ...S,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: te
    })) : (te && S.routeTier === "external_paid_hero" && (i = B(i + Z, "totalCost")), Se.parse({
      ...S,
      estimatedCostUsd: B(Z, "stepEstimated"),
      enabledByUser: te
    }));
  });
  if (l.some((S) => S.enabledByUser && S.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const u = gt(e.costLedger), f = B(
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
    const S = Qe.parse({
      ...a.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: tt(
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
      needsMeCard: ft(S, {
        budgetGuard: d,
        createdAtIso: o
      })
    };
  }
  const _ = Qe.parse({
    ...a.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: tt(
      a.plan.savedByCacheAndLocalUsd + c
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), C = _.steps.filter((S) => S.enabledByUser), v = C.map((S) => S.stepId), y = {};
  for (const S of C)
    y[S.stepId] = S.routeTier === "external_paid_hero" ? S.estimatedCostUsd : 0;
  la += 1;
  const N = Number.isFinite(Date.parse(o)) ? Date.parse(o) : Date.now(), p = a.tokenTtlMs ?? Ai, x = new Date(N + p).toISOString(), T = {
    tokenId: `apv_${oe(`${e.id}:${_.planId}:${_.baseRevision}:${v.join(",")}:${o}:${la}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: v,
    approvedStepLimits: y,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: o,
    expiresAt: x
  }, $ = Ja(T), R = $t(
    Qa.parse({
      ...T,
      signature: $
    })
  );
  return Ni(R), {
    ok: !0,
    approvedPlan: _,
    approvalToken: R,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function dt(e, t, a, o) {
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
function Fi(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const a = Qa.safeParse(e);
  if (!a.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const o = a.data, r = Le.get(o.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...d } = o, i = Ja(d);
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
function Di(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), a = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", o = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = ve.safeParse(e.budgetGuard);
  if (!r.success)
    return dt(
      a,
      o,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, d = Se.safeParse(e.step);
  if (!d.success)
    return dt(
      a,
      o,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = d.data;
  if (!Te(e.runSpentSoFarUsd) || !Te(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Te(e.cycleSpentSoFarUsd))
    return dt(
      a,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return dt(
      a,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const c = je.safeParse(
    e.permissionMode
  ), l = c.success ? c.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const u = Fi(e.approvalToken, {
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
    const C = Math.ceil(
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
            labelZh: `提高本次上限至 $${C.toFixed(2)} 并继续`,
            actionType: "raise_cap",
            payload: { runCostCapUsd: C }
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
async function ad(e, t, a) {
  const o = a.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = ve.parse(
    e.budgetGuard ?? it
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const d = gt(e.costLedger), i = B(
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
      let C = 0;
      for (; ; ) {
        const v = Di({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: m,
          projectSpentSoFarUsd: d,
          cycleSpentSoFarUsd: i,
          stepRetryCount: C,
          approvalToken: a.approvalToken,
          nowIso: o(),
          retryLeaseId: h
        });
        if (!v.allowed)
          return v.fallbackPermissionMode && (s = v.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: v.code,
            statusCode: v.statusCode,
            messageZh: v.messageZh,
            completedStepIds: c,
            skippedCachedStepIds: l,
            newLedgerEntries: u,
            newCacheEntries: f,
            nextPermissionMode: s,
            needsMeCard: v.needsMeCard,
            totalRunSpentUsd: B(m, "totalRunSpentUsd")
          };
        const y = await a.executeStep(_, C);
        if (y.ok) {
          const N = o(), p = y.actualCostUsd !== void 0 ? y.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Te(p))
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
          const x = _.routeTier === "external_paid_hero" ? B(p, "actualCostUsd") : 0, b = B(
            m + x,
            "runSpentUsd"
          ), T = B(
            d + b,
            "projectSpentUsd"
          );
          u.push(
            Ya.parse({
              entryId: `led_${oe(`${t.planId}:${_.stepId}:${N}:${u.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: x,
              approvedBy: v.approvedBy,
              createdAtIso: N
            })
          ), f.push(
            Xa.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: y.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: x > 0 ? x : 0.35,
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
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${x.toFixed(2)} 使本次累计达 $${m.toFixed(2)}（项目累计 $${T.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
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
        if (C += 1, _.routeTier !== "external_paid_hero" && C > r.maxRetriesPerStep) {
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
    Mi(
      a.approvalToken?.tokenId,
      h
    );
  }
}
function Bi(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function Rt(e, t, a, o) {
  const r = Re(t, `${e}.capUsd`), s = Re(a, `${e}.spentUsd`), d = Re(o, `${e}.reservedUsd`), i = B(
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
    tone: Bi(l)
  });
}
function od(e) {
  const t = ve.parse(
    e.budgetGuard ?? it
  ), a = e.runSpentUsd ?? 0, o = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, o), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: Rt("run", t.runCostCapUsd, a, s),
    project: Rt(
      "project",
      t.projectCostCapUsd,
      o,
      s
    ),
    cycle: Rt("cycle", t.cycleCostCapUsd, r, s)
  });
}
const Zi = A([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Vi = A([
  "manual_only",
  "authorized_bot_auto"
]), Gi = A([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Ki = g({
  trackId: n().min(1),
  clipId: n().min(1),
  paramGroup: Gi
}), to = g({
  avSyncAndBeatScore: I().finite().min(0).max(100),
  assetConsistencyScore: I().finite().min(0).max(100),
  broadcastAudioScore: I().finite().min(0).max(100),
  narrativeIntegrityScore: I().finite().min(0).max(100),
  weightedTotal: I().finite().min(0).max(100),
  hardViolations: k(n().min(1))
}), Hi = A([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), It = g({
  candidateId: n().min(1),
  origin: Hi,
  authorBotIds: k(n().min(1)).min(1),
  hasDestructiveDelete: E(),
  hasNarrativeRewrite: E().optional(),
  score: to,
  summaryZh: n().min(1),
  patchPayload: re
}), vt = g({
  mode: Vi.default("manual_only"),
  allowedArbiterBotIds: k(n().min(1)).default([]),
  minOutcomeScore: I().finite().min(0).max(100).default(85),
  minLeadMargin: I().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: O(!0).default(!0),
  requireZeroHardViolations: O(!0).default(!0)
}), Ot = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), zi = Ne([
  O("human_manual"),
  n().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), ao = g({
  auditId: n().min(1),
  conflictId: n().min(1),
  resolvedBy: zi,
  conflictingActors: k(n().min(1)),
  chosenCandidateId: n().min(1),
  scoreDeltaSummary: n().min(1),
  rationaleZh: n().min(1),
  preMergeSnapshotId: n().min(1),
  resolvedAtIso: n().min(1),
  appliedRevision: F.optional(),
  policySnapshot: vt.optional()
}), oo = g({
  snapshotId: n().min(1),
  conflictId: n().min(1),
  auditId: n().min(1),
  capturedAtIso: n().min(1),
  baseRevision: F,
  tracks: k(Ra),
  nodeGraphs: k(Ea),
  luts: k(Vt),
  audioMixSpec: Kt.optional(),
  voiceProfiles: k(Gt).optional(),
  pendingBotPatches: k(re),
  rolledBackProposals: k(re)
}), ji = A([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), qi = g({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mergedAtIso: n().min(1),
  reasonCode: O("CASCADING_CONFLICT")
}), De = g({
  conflictId: n().min(1),
  domains: k(Zi).min(1),
  baseRevision: F,
  status: ji,
  touchedKeys: k(Ki),
  sourcePatches: k(re).min(1),
  candidates: k(It).min(1),
  recommendedCandidateId: n().min(1).nullable(),
  leadMargin: I().finite(),
  rationaleZh: n().min(1),
  failingQcItemsZh: k(n().min(1)).optional(),
  cascadingConflict: E().optional(),
  cascadingEvents: k(qi).optional(),
  createdAtIso: n().min(1),
  updatedAtIso: n().min(1),
  resolvedAuditId: n().min(1).optional()
});
function Pt(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((a) => Pt(a));
  const t = {};
  for (const [a, o] of Object.entries(e))
    t[a] = Pt(o);
  return t;
}
function Wi(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : Pt(e);
}
function ie(e) {
  return Wi(e);
}
class nd {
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
const j = I().finite().int().nonnegative(), be = I().finite().int().positive(), Yi = A(["select", "blade"]), Xi = A([
  "video",
  "take",
  "audio",
  "subtitle"
]);
g({
  activeTool: Yi,
  snappingEnabled: E(),
  snapTolerancePx: I().finite().positive(),
  zoomPxPerSec: I().finite().positive(),
  playheadFrame: j,
  selectedClipIds: k(n().min(1)),
  hoveredBladeFrame: j.nullable(),
  activeSnapGuideFrame: j.nullable(),
  inlineEditingSubtitleId: n().min(1).nullable()
}).strict();
const Qi = g({
  op: O("split_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  atFrame: j
}).strict(), Ji = g({
  op: O("move_clip"),
  clipId: n().min(1),
  targetTrackId: n().min(1),
  newStartFrame: j
}).strict(), es = g({
  op: O("trim_clip"),
  clipId: n().min(1),
  edge: A(["in", "out"]),
  newFrame: j
}).strict(), ts = g({
  op: O("ripple_delete_clip"),
  trackId: n().min(1),
  clipId: n().min(1)
}).strict(), as = g({
  op: O("insert_clip"),
  trackId: n().min(1),
  mediaAssetId: n().min(1),
  atFrame: j,
  durationFrames: be,
  mode: A(["insert", "append"])
}).strict(), os = g({
  op: O("close_gaps"),
  trackId: n().min(1)
}).strict(), ns = g({
  op: O("snap_to_beats"),
  trackId: n().min(1),
  clipIds: k(n().min(1)).optional(),
  beatKind: A(["downbeat", "all"]).optional()
}).strict(), is = g({
  op: O("upsert_subtitle_cue"),
  cueId: n().min(1).optional(),
  startFrame: j,
  endFrame: be,
  text: n().trim().min(1)
}).strict(), ss = g({
  op: O("toggle_track"),
  trackId: n().min(1),
  flag: A(["solo", "mute", "locked"]),
  value: E()
}).strict(), rs = ze("op", [
  Qi,
  Ji,
  es,
  ts,
  as,
  os,
  ns,
  is,
  ss
]), no = rs.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: J.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), ds = g({
  clipId: n().min(1),
  label: n().min(1),
  mediaAssetId: n().min(1),
  startFrame: j,
  endFrame: be,
  sourceInFrame: j,
  sourceOutFrame: be
}).strict(), cs = g({
  trackId: n().min(1),
  kind: Xi,
  name: n().min(1),
  solo: E(),
  mute: E(),
  locked: E(),
  clips: k(ds)
}).strict(), ls = g({
  cueId: n().min(1),
  startFrame: j,
  endFrame: be,
  text: n().min(1)
}).strict(), us = g({
  frame: j,
  kind: A(["downbeat", "beat"]),
  strength: I().finite().min(0).max(1)
}).strict(), ms = g({
  mediaAssetId: n().min(1),
  label: n().min(1),
  kind: A(["video", "image", "audio"]),
  durationFrames: be
}).strict(), ps = g({
  trackId: n().min(1),
  startFrame: j,
  endFrame: be
}).strict(), fs = g({
  projectPath: n().min(1).nullable(),
  revision: F,
  fps: I().finite().positive(),
  durationFrames: be,
  playheadFrame: j,
  selectedClipIds: k(n().min(1)),
  tracks: k(cs),
  subtitles: k(ls),
  beatMarkers: k(us),
  availableMedia: k(ms),
  gapsDetected: k(ps)
}).strict();
g({
  projectPath: n().min(1).nullable().optional()
}).strict();
const hs = g({
  projectPath: n().min(1).optional(),
  expectedRevision: F,
  botId: n().min(1),
  role: St,
  mode: O("propose_only"),
  targetAnchor: nt,
  actionBubbleZh: n().trim().min(1),
  operations: k(no).min(1),
  nowIso: n().min(1).optional()
}).strict(), gs = g({
  valid: E(),
  gapCount: j,
  overlapCount: j,
  outOfBoundsCount: j
}).strict(), io = g({
  proposalId: n().min(1),
  expectedRevision: F,
  botId: n().min(1),
  role: St,
  mode: O("propose_only"),
  targetAnchor: nt,
  actionBubbleZh: n().min(1),
  operations: k(no).min(1),
  requiresNeedsMe: E(),
  needsMeDecisionId: n().min(1).optional(),
  appliedToMainTrack: O(!1),
  selfQc: gs,
  createdAtIso: n().min(1)
}).strict(), so = A([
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
const Is = A(["image", "video"]), ro = A(["single", "multi_model"]), co = A([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), lo = A([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
g({
  providerId: so,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: co,
  encryptedBlobBase64: n().min(1),
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: lo
}).strict();
g({
  providerId: so,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: co,
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: lo
}).strict();
const uo = A([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), _s = /^[a-z0-9-]+\/[a-z0-9._/-]+$/;
function Ss(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || !_s.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const a of t)
    if (a.length === 0 || a === "." || a === ".." || a.startsWith(".") || a.endsWith("."))
      return !1;
  return !0;
}
const bt = n().refine(
  Ss,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), kt = g({
  modelId: bt,
  displayName: n().trim().min(1).max(120),
  modality: Is,
  isCustomEndpoint: E(),
  supportsImageToVideo: E(),
  estimatedUnitCostUsd: I().finite().min(0).max(100).nullable(),
  typicalLatencySec: I().finite().positive().max(600),
  strengthTags: k(uo).min(1)
}).strict(), jt = g({
  localMotionGraphicAlwaysOn: O(!0).default(!0),
  preferMotionGraphicForGraphics: E().default(!0),
  enabledModelIds: k(bt).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: k(kt).default([]),
  defaultDispatchMode: ro.default("single"),
  maxConcurrentCompareModels: I().int().min(1).max(3).default(2)
}).strict(), mo = A([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), vs = A([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Ce = g({
  shotId: n().min(1),
  shotSemanticClass: mo,
  chosenChannel: vs,
  selectedModelIds: k(bt),
  estimatedCostUsd: I().finite().min(0),
  rationaleZh: n().min(1)
}).strict(), bs = A([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
g({
  jobId: n().min(1),
  endpointId: bt,
  requestId: n().min(1),
  status: bs,
  queuePosition: I().int().min(0).optional(),
  statusUrl: n().min(1),
  responseUrl: n().min(1),
  cancelUrl: n().min(1),
  downloadedLocalPath: n().min(1).optional()
}).strict();
const po = Object.freeze(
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
      kt.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), ks = Object.freeze(
  jt.parse({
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
function Cs(e = [], t = po) {
  const a = /* @__PURE__ */ new Map();
  for (const o of t)
    a.set(o.modelId, o);
  for (const o of e)
    a.set(o.modelId, kt.parse(o));
  return Array.from(a.values());
}
const Ct = A([
  "orca-plugin",
  "desktop-standalone"
]), ua = g({
  carrierMode: Ct,
  embedBotChat: E(),
  showPluginConfigSidebar: E(),
  canJumpToOrcaGroup: E()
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
function id(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? ua.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : ua.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const ys = A([
  "orca_real_bot",
  "builtin_local_perspective"
]), fo = A([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), As = g({
  hasVideoStudioMcp: E(),
  installedOvsSkills: k(n().min(1)),
  soulCapabilityTag: E(),
  explicitProjectBinding: E()
}).strict(), ho = g({
  name: n().min(1).optional(),
  on: n().min(1).optional()
}).strict(), go = g({
  botId: n().min(1),
  displayName: n().min(1),
  agent: n().min(1),
  origin: ys,
  linkState: fo,
  paused: E(),
  isDefaultLead: E(),
  specialtySummary: n().min(1),
  signals: As,
  hostLabel: n().min(1).optional(),
  isRemoteHost: E().optional(),
  server: ho.optional(),
  chatsCount: I().int().min(0).optional(),
  hasHomeChat: E().optional()
}).strict(), Ts = g({
  proposalId: n().min(1),
  titleZh: n().min(1),
  authorBotName: n().min(1),
  status: A(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: n().min(1)
}).strict(), sd = g({
  activeProjectPath: n().min(1).nullable(),
  editorOpen: E(),
  mcpServerStatus: A(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: n().min(1).nullable(),
  defaultResponderBotId: n().min(1).nullable(),
  discoveredBots: k(go),
  defaultPermissionMode: je,
  defaultCostCapUsd: I().finite().min(0.1).max(100),
  recentProposals: k(Ts)
}).strict(), Rs = g({
  command: n().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  available: E(),
  unavailableReasonZh: n().min(1).optional()
}).strict(), Es = g({
  skillId: n().min(1),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  triggerPromptZh: n().min(1)
}).strict(), xs = g({
  serverId: n().min(1),
  labelZh: n().min(1),
  status: A(["ready", "offline", "setup_required"]),
  toolCount: I().int().min(0)
}).strict(), Ns = g({
  harnessId: n().min(1),
  supportsMultimodalFiles: E(),
  slashCommands: k(Rs),
  installedSkills: k(Es),
  mcpServers: k(xs),
  supportsThinkingStream: E(),
  supportsToolCallInspection: E(),
  supportsInterruptAndQueue: E(),
  supportsNativeSessionHandoff: E()
}).strict(), Ms = A([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), $s = g({
  callId: n().min(1),
  toolName: n().min(1),
  argsPreview: n(),
  durationMs: I().finite().min(0),
  status: A(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: n()
}).strict(), Os = g({
  workerId: n().min(1),
  labelZh: n().min(1),
  status: A(["running", "done", "blocked"]),
  targetAnchor: n().min(1).optional()
}).strict(), Ps = g({
  artifactId: n().min(1),
  kind: A(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: n().min(1),
  uriOrPath: n().min(1)
}).strict(), Io = g({
  turnId: n().min(1),
  state: Ms,
  thinkingSummary: n().optional(),
  toolCalls: k($s),
  workerLinks: k(Os).optional(),
  artifactLinks: k(Ps).optional(),
  orcaChatId: n().min(1).optional()
}).strict(), qt = g({
  attachmentId: n().min(1),
  kind: A(["image", "video", "audio", "project", "file"]),
  filePath: n().min(1),
  displayName: n().min(1),
  mimeType: n().min(1).optional(),
  sizeBytes: I().int().min(0).optional()
}).strict(), _o = A([
  "user",
  "bot",
  "system"
]), ws = g({
  messageId: n().min(1),
  senderType: _o,
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: k(qt).optional(),
  slashCommand: n().min(1).optional(),
  mentions: k(n().min(1)),
  routedToBotIds: k(n().min(1)),
  sourceCarrier: Ct,
  turnTrace: Io.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1)
}).strict(), Us = A([
  "orca_linked_group",
  "local_builtin_studio"
]), Ls = g({
  roomMode: Us,
  defaultResponderBotId: n().min(1).nullable(),
  linkedBotIds: k(n().min(1)),
  messages: k(ws)
}).strict(), Fs = Object.freeze([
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
function So(e) {
  for (const t of Fs)
    if (t.test(e))
      return !0;
  return !1;
}
const Ds = A([
  "orca_custom_editor",
  "desktop_app"
]), rd = g({
  schemaVersion: O(1),
  activeProjectPath: n().min(1).nullable(),
  activeProjectRevision: F,
  carrier: Ds,
  defaultResponderBotId: n().min(1).nullable(),
  linkedStudioBots: k(n().min(1)),
  permissionMode: je,
  pendingNeedsMeIds: k(n().min(1)),
  updatedAtIso: n().min(1)
}).strict().superRefine((e, t) => {
  const a = (o, r) => {
    typeof o == "string" && So(o) && t.addIssue({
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
}), dd = g({
  status: Oa,
  orcaAppInstalled: E(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: E(),
  pluginInstalled: E(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1),
  discoveredBots: k(go),
  linkedCount: I().int().min(0),
  capableUnboundCount: I().int().min(0),
  unrelatedHiddenCount: I().int().min(0),
  probeDurationMs: I().finite().min(0)
}).strict(), wt = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: Ae["director-bot"].responsibilityZh,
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
    specialtySummary: Ae["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: Ae["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: Ae["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function ma(e) {
  const t = e && wt.some((a) => a.botId === e) ? e : "director-bot";
  return wt.map((a) => ({
    ...a,
    isDefaultLead: a.botId === t,
    signals: {
      ...a.signals,
      installedOvsSkills: [...a.signals.installedOvsSkills]
    }
  }));
}
function cd(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function ld(e = [], t = [], a) {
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
    defaultResponderBotId: a && wt.some((s) => s.botId === a) ? a : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function ud(e) {
  const { roomMode: t, orcaConnected: a } = e, o = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && a && o > 0;
  return Ns.parse({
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
function Bs(e) {
  const t = [], a = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let o;
  for (; (o = a.exec(e)) !== null; ) {
    const r = (o[1] ?? o[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function Zs(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Vs(e) {
  const t = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), a = [], o = /(?:^|[\s,，;；(（])@([A-Za-z0-9_\u4e00-\u9fff][A-Za-z0-9._\-\u4e00-\u9fff]*)/g;
  let r;
  for (; (r = o.exec(t)) !== null; ) {
    const s = r[1]?.trim();
    s && !a.includes(s) && a.push(s);
  }
  return a;
}
function Gs(e, t) {
  const a = e.trim().toLowerCase();
  if (a)
    return t.find(
      (o) => o.botId.toLowerCase() === a || o.displayName.replace(/\s+/g, "").toLowerCase() === a
    );
}
function md(e, t, a) {
  const o = a.content.trim(), r = Bs(o), s = Zs(o);
  if (o.length === 0 && (!a.attachments || a.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const d = e.roomMode === "local_builtin_studio" && t.length === 0 ? ma(e.defaultResponderBotId) : t, i = a.explicitMentions && a.explicitMentions.length > 0 ? Array.from(
    new Set(
      a.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Vs(o);
  if (i.length > 0) {
    const u = [], f = [], m = [], h = [];
    for (const _ of i) {
      const C = Gs(_, d);
      if (!C) {
        f.push(_);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (C.origin !== "orca_real_bot" || C.linkState !== "linked_ready" || !C.signals.hasVideoStudioMcp) {
          m.push(C.botId);
          continue;
        }
        if (C.paused) {
          h.push(C.botId);
          continue;
        }
      } else if (C.paused) {
        h.push(C.botId);
        continue;
      }
      u.includes(C.botId) || u.push(C.botId);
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
      const _ = m.map((C) => {
        const v = d.find((y) => y.botId === C);
        return v ? v.displayName : C;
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
      const _ = h.map((C) => {
        const v = d.find((y) => y.botId === C);
        return v ? v.displayName : C;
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
  const c = d.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? d.filter((u) => u.origin === "builtin_local_perspective") : ma(e.defaultResponderBotId), l = c.find((u) => u.botId === e.defaultResponderBotId) ?? c[0];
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
const Ye = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: Ye.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: Ye.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: Ye.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: Ye.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: Ye.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
g({
  messageId: n().min(1).optional(),
  senderType: _o.default("bot"),
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: k(qt).optional(),
  mentions: k(n().min(1)).default([]),
  routedToBotIds: k(n().min(1)).default([]),
  sourceCarrier: Ct.default("orca-plugin"),
  turnTrace: Io.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1).optional()
}).strict();
g({
  content: n(),
  senderId: n().min(1).default("creator-local"),
  senderName: n().min(1).default("创作者"),
  explicitMentions: k(n().min(1)).optional(),
  attachments: k(qt).optional(),
  sourceCarrier: Ct.default("desktop-standalone"),
  createdAtIso: n().min(1).optional()
}).strict();
const Ks = g({
  width: I().int().positive(),
  height: I().int().positive(),
  fps: I().finite().positive().min(Ze).max(et),
  sampleRate: I().int().positive().default(48e3),
  colorSpace: A(["rec709", "srgb", "p3"]).default("rec709")
}), $e = g({
  schemaVersion: O(xe),
  id: n().min(1),
  name: n().min(1),
  revision: F,
  settings: Ks,
  tracks: k(Ra),
  nodeGraphs: k(Ea),
  luts: k(Vt),
  generationBatches: k(qo),
  exportManifests: k(ci),
  playhead: H,
  selectedClipId: n().min(1).nullable().optional(),
  createdAt: n().min(1),
  updatedAt: n().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: k(wa).optional(),
  consistencyLocks: k(Ua).optional(),
  voiceProfiles: k(Gt).optional(),
  audioMixSpec: Kt.optional(),
  avSyncAnchors: k($a).optional(),
  referenceBreakdown: gi.optional(),
  brandReplicationBrief: Ii.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: k(_n).optional(),
  botActions: k(Sn).optional(),
  pendingBotPatches: k(re).optional(),
  orcaConnection: Rn.optional(),
  githubBinding: xn.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: vt.optional(),
  conflictSessions: k(De).optional(),
  conflictAuditLog: k(ao).optional(),
  conflictSnapshots: k(oo).optional(),
  rolledBackAuditIds: k(n().min(1)).optional(),
  permissionMode: je.optional(),
  budgetGuard: ve.optional(),
  costLedger: k(Ya).optional(),
  stepFingerprintCache: k(Xa).optional(),
  pendingNeedsMeCards: k(X).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: k(io).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: jt.optional(),
  cycleSpentUsd: I().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: k(n().min(1)).optional(),
  defaultResponderBotId: n().min(1).nullable().optional(),
  collaborationRoom: Ls.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: n().min(1).nullable().optional()
});
function pd(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", a = e.name ?? "Orca Product Launch — 15s Promo", o = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, d = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(o)), c = i * 4, l = i * 6, u = i * 5, f = c + l + u, m = xa(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), h = "graph_hero_grade", _ = {
    schemaVersion: xe,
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
              ...Wo,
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
            sourceRange: L(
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
            sourceRange: L(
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
            sourceRange: L(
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
            sourceRange: L(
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
            sourceRange: L(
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
            sourceRange: L(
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
                range: L(
                  M(0, o),
                  M(c, o)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: L(
                  M(c, o),
                  M(l, o)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: L(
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
  return $e.parse(_);
}
class Et extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, a, o, r) {
    super(o), this.name = "BotPatchApplyError", this.statusCode = t, this.code = a, r !== void 0 && (this.trackId = r);
  }
}
function Hs(e, t) {
  const a = [], o = /* @__PURE__ */ new Set(), r = (i) => {
    !i || o.has(i.id) || (o.add(i.id), a.push(i));
  }, s = vo(e, t.trackId);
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
function Wt(e) {
  return JSON.parse(JSON.stringify(e));
}
function vo(e, t) {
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
function bo(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, a) => t.timelineStart.value - a.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const a = e.clips[t - 1], o = e.clips[t], r = a.timelineStart.value + a.sourceRange.duration.value;
      o.timelineStart.value < r && (o.timelineStart = M(r, o.timelineStart.rate));
    }
  }
}
function zs(e, t, a) {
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
      s.activeTakeId = l.id, s.mediaRef = Wt(l.mediaRef);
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
function js(e, t, a) {
  const o = t.payload, r = t.clipId ?? V(o.clipId), s = r ? e.clips.find((m) => m.id === r) : e.clips[0];
  if (!s)
    return;
  const d = G(o.durationFrames), i = G(o.durationSec) ?? G(o.newDurationSec), c = G(o.sourceStartFrames), l = G(o.sourceStartSec), u = G(o.timelineStartFrames), f = G(o.timelineStartSec);
  if (d !== void 0) {
    const m = Math.max(1, Math.round(d));
    s.sourceRange = L(
      s.sourceRange.startTime,
      M(m, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const m = fe(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = L(
      s.sourceRange.startTime,
      M(
        Math.max(1, m.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (c !== void 0) {
    const m = Math.max(0, Math.round(c));
    s.sourceRange = L(
      M(m, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const m = fe(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = L(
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
    const m = fe(f, a);
    s.timelineStart = M(Math.max(0, m.value), a);
  }
  bo(e);
}
function qs(e, t) {
  const a = e.settings.fps, o = t.payload, r = o.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.round(c));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const s = o.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.max(0, fe(c, a).value));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const d = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const c of i.clips)
        for (const l of c.beatMarkers) {
          const u = Ke(l.time);
          d.push(Math.max(0, fe(u, a).value));
        }
  return [...new Set(d)].sort((i, c) => i - c);
}
function Ws(e, t, a, o) {
  const r = e.settings.fps, s = qs(e, a), d = G(a.payload.toleranceSec), i = G(a.payload.maxSnapFrames) ?? (d !== void 0 ? Math.max(1, Math.round(d * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((c, l) => c.timelineStart.value - l.timelineStart.value);
    for (let c = 1; c < t.clips.length; c += 1) {
      const l = t.clips[c - 1], u = t.clips[c];
      if (a.clipId && u.id !== a.clipId && l.id !== a.clipId)
        continue;
      const f = u.timelineStart.value;
      let m, h = Number.POSITIVE_INFINITY;
      for (const x of s) {
        const b = Math.abs(x - f);
        b < h && b <= i && (h = b, m = x);
      }
      if (m === void 0 || m === f)
        continue;
      const _ = l.timelineStart.value + 1, C = u.timelineStart.value + u.sourceRange.duration.value, v = C - 1, y = Math.max(_, Math.min(v, m));
      if (y < _ || y > v)
        continue;
      const N = y - l.timelineStart.value, p = C - y;
      N >= 1 && p >= 1 && (l.sourceRange = L(
        l.sourceRange.startTime,
        M(N, l.sourceRange.duration.rate)
      ), u.timelineStart = M(y, r), u.sourceRange = L(
        u.sourceRange.startTime,
        M(p, u.sourceRange.duration.rate)
      ));
    }
    bo(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: o,
    beatSnapCount: s.length
  };
}
function Ys(e, t, a) {
  const o = e.settings.fps, r = a.payload, s = t.kind === "subtitle" ? t : e.tracks.find((b) => b.kind === "subtitle") ?? t, d = a.clipId ?? V(r.clipId), i = d ? s.clips.find((b) => b.id === d) : s.clips[0];
  if (!i)
    return;
  const c = V(r.cueId) ?? V(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = V(r.text);
  if (!l)
    return;
  const u = i.timelineStart.value, f = i.sourceRange.duration.value, m = u + f, h = G(r.startFrames) ?? (G(r.startSec) !== void 0 ? fe(G(r.startSec), o).value : u), _ = G(r.durationFrames) ?? (G(r.durationSec) !== void 0 ? fe(G(r.durationSec), o).value : G(r.endFrames) !== void 0 ? G(r.endFrames) - h : G(r.endSec) !== void 0 ? fe(G(r.endSec), o).value - h : Math.min(f, Math.max(1, Math.round(o * 2)))), C = Math.max(
    u,
    Math.min(m - 1, Math.round(h))
  ), v = Math.max(1, m - C), y = Math.max(1, Math.min(v, Math.round(_))), N = V(r.speaker), p = {
    id: c,
    range: L(
      M(C, o),
      M(y, o)
    ),
    text: l,
    ...N ? { speaker: N } : {}
  }, x = i.subtitleCues.findIndex((b) => b.id === c);
  x >= 0 ? i.subtitleCues[x] = p : i.subtitleCues.push(p);
}
function Xs(e, t, a, o) {
  const r = t.payload, s = t.clipId ?? V(r.clipId), d = s ? e.clips.find((c) => c.id === s) : e.clips[0], i = {
    ...Wt(r),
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
function Yt(e, t, a = {}) {
  const o = re.parse(t);
  if (o.mode !== "human_confirmed_apply")
    throw new Et(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${o.patchId}' has mode '${o.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (o.expectedRevision !== e.revision)
    throw new Et(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${o.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (o.timelineEdits && o.timelineEdits.length > 0)
    for (const i of o.timelineEdits) {
      const c = Hs(
        e.tracks,
        i
      );
      for (const l of c)
        if (l.locked)
          throw new Et(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = F.parse(e.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), d = Wt(e);
  if (o.gradeParams) {
    const i = o.gradeParams, c = d.selectedClipId ? d.tracks.flatMap((u) => u.clips).find((u) => u.id === d.selectedClipId) : void 0, l = (c?.nodeGraphId ? d.nodeGraphs.find((u) => u.id === c.nodeGraphId) : void 0) ?? d.nodeGraphs[0];
    if (l) {
      const u = l.nodes.find((m) => m.kind === "color_grade");
      u && u.kind === "color_grade" && (i.exposure !== void 0 && (u.params.exposure = i.exposure), i.contrast !== void 0 && (u.params.contrast = i.contrast), i.saturation !== void 0 && (u.params.saturation = i.saturation), i.temperature !== void 0 && (u.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (u.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (u.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (u.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (u.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (u.params.lutIntensity = i.lutStrength));
      const f = l.nodes.find((m) => m.kind === "lut_3d");
      f && f.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? f.params.lutId = null : (d.luts.some((m) => m.id === i.lutId) || d.luts.push(xa(i.lutId, i.lutId, 2)), f.params.lutId = i.lutId)), i.lutStrength !== void 0 && (f.params.intensity = i.lutStrength));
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
      const c = vo(d.tracks, i.trackId);
      if (c)
        switch (i.action) {
          case "replace_clip":
            zs(c, i, o);
            break;
          case "trim_clip":
            js(c, i, d.settings.fps);
            break;
          case "snap_to_beats":
            Ws(d, c, i, s);
            break;
          case "upsert_subtitle":
            Ys(d, c, i);
            break;
          case "apply_ae_template":
            Xs(c, i, o, s);
            break;
        }
    }
  return d.pendingBotPatches && (d.pendingBotPatches = d.pendingBotPatches.filter(
    (i) => i.patchId !== o.patchId
  )), d.revision = r, d.updatedAt = s, $e.parse(d);
}
function Be(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Be(t);
  else
    for (const t of Object.keys(e))
      Be(e[t]);
  return e;
}
function Qs(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), a = t(e.avSyncAndBeatScore), o = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), d = [...new Set(e.hardViolations ?? [])], i = d.length > 0 ? 25 : 0, c = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * a + 0.25 * o + 0.25 * r + 0.2 * s - i)
    )
  );
  return to.parse({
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
function Js(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const a = t.timelineEdits?.find((o) => o.clipId)?.clipId;
  return a || (e.selectedClipId ?? e.tracks.find((o) => o.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function er(e) {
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
function at(e, t) {
  const a = [], o = Js(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const c = er(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : o);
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
function tr(e, t) {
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
function ar(e, t) {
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
function or(e, t) {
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
function Ut(e, t, a, o, r) {
  const s = ar(e, t), d = s.hasDestructiveDelete || o?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || o?.hasNarrativeRewrite === !0, c = [...o?.hardViolations ?? []];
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
    const T = Yt(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find(($) => $.kind === "video");
    if (T && T.clips.length >= 2) {
      const $ = [...T.clips].sort(
        (R, S) => R.timelineStart.value - S.timelineStart.value
      );
      for (let R = 1; R < $.length; R += 1) {
        const S = $[R - 1].timelineStart.value + $[R - 1].sourceRange.duration.value;
        $[R].timelineStart.value > S + Math.max(1, Math.round(e.settings.fps * 0.1)) && c.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    c.push("TIMELINE_GAP_DETECTED");
  }
  const C = r?.allowHybridSynergy ?? !0;
  a === "hybrid_merged" && C && c.length === 0 && !d && !i && t.gradeParams && (h || _ || t.audioMixParams) && (l = Math.max(l, 94), u = Math.max(u, 94), f = Math.max(f, 92), m = Math.max(m, 91));
  const v = o?.avSyncAndBeatScore ?? l, y = o?.assetConsistencyScore ?? u, N = o?.broadcastAudioScore ?? f;
  let p = o?.narrativeIntegrityScore ?? m;
  return d && (p = Math.min(p, 52)), i && (p = Math.min(p, 55)), { score: Qs({
    avSyncAndBeatScore: v,
    assetConsistencyScore: y,
    broadcastAudioScore: N,
    narrativeIntegrityScore: p,
    hardViolations: c
  }), hasDestructiveDelete: d, hasNarrativeRewrite: i };
}
function pa(e, t, a) {
  const o = at(e, t), r = at(e, a);
  if (!or(o, r))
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
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? Ee(t.authorBotId)} 与 ${a.summaryZh ?? Ee(a.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? a.targetAnchor
  });
  try {
    return Yt(e, {
      ...c,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), c;
  } catch {
    return null;
  }
}
function ko(e, t, a, o) {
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
function Y(e, t = {}) {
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
        labelZh: `采用 ${l.authorBotIds.map((u) => Ee(u)).join(" + ")}（${l.score.weightedTotal}分）`,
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
function nr(e, t, a = {}) {
  const o = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((b) => re.parse(b)), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = vt.parse(
    e.autoApprovePolicy ?? Ot
  ), i = [];
  let c = !1;
  for (const b of r)
    i.push(...at(e, b)), b.expectedRevision !== e.revision && (c = !0);
  const l = tr(i, c), u = [];
  if (r.forEach((b, T) => {
    const $ = T === 0 ? "bot_a" : "bot_b", R = a.scoreHintsByPatchId?.[b.patchId], S = Ut(e, b, $, R);
    u.push(
      It.parse({
        candidateId: `cand_${b.patchId}`,
        origin: $,
        authorBotIds: [b.authorBotId],
        hasDestructiveDelete: S.hasDestructiveDelete,
        hasNarrativeRewrite: S.hasNarrativeRewrite,
        score: S.score,
        summaryZh: b.summaryZh ?? `${Ee(b.authorBotId)} 提案`,
        patchPayload: b
      })
    );
  }), r.length >= 2) {
    let b = pa(e, r[0], r[1]);
    if (b && r.length > 2)
      for (let T = 2; T < r.length; T += 1) {
        const $ = pa(e, b, r[T]);
        $ && (b = $);
      }
    if (b) {
      const T = Ut(
        e,
        b,
        "hybrid_merged",
        a.hybridScoreHint
      );
      u.push(
        It.parse({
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
  ), m = u[0], h = u[1], _ = h ? m.score.weightedTotal - h.score.weightedTotal : m.score.weightedTotal, { rationaleZh: C, failingQcItemsZh: v } = ko(
    u,
    f,
    _,
    d
  ), y = a.conflictId ?? `conf_${oe(`${e.id}:${e.revision}:${r.map((b) => b.patchId).join("|")}`).slice(0, 10)}`, N = f ? "all_fail_qc" : _ < d.minLeadMargin ? "escalated_manual" : "open", p = De.parse({
    conflictId: y,
    domains: l,
    baseRevision: e.revision,
    status: N,
    touchedKeys: i,
    sourcePatches: r,
    candidates: u,
    recommendedCandidateId: f ? null : m.candidateId,
    leadMargin: _,
    rationaleZh: C,
    ...v ? { failingQcItemsZh: v } : {},
    ...a.cascadingEvents && a.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...a.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), x = Y(p, {
    createdAtIso: s
  });
  return {
    session: p,
    needsMeCard: x,
    elapsedMs: Date.now() - o
  };
}
function fd(e, t, a, o = {}) {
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
  return nr(e, Array.from(d.values()), {
    ...o,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const ir = g({
  conflictId: n().min(1),
  executionMode: A([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: F,
  actor: n().min(1).optional(),
  chosenCandidateId: n().min(1).optional(),
  arbiterActor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function sr(e, t) {
  return t.some((a) => e.has(a.clipId));
}
function hd(e, t) {
  const a = ir.safeParse(t);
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
  const u = vt.safeParse(
    e.autoApprovePolicy ?? Ot
  );
  if (s && !u.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: Y(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const f = u.success ? u.data : Ot, m = l.candidates.map(
    (P) => {
      const q = re.parse(P.patchPayload), yt = P.origin === "hybrid_merged" && P.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, At = Ut(
        e,
        q,
        P.origin,
        void 0,
        { allowHybridSynergy: yt }
      );
      return It.parse({
        ...P,
        hasDestructiveDelete: At.hasDestructiveDelete,
        hasNarrativeRewrite: At.hasNarrativeRewrite,
        score: At.score,
        patchPayload: q
      });
    }
  );
  m.sort((P, q) => q.score.weightedTotal !== P.score.weightedTotal ? q.score.weightedTotal - P.score.weightedTotal : P.origin === "hybrid_merged" && q.origin !== "hybrid_merged" ? -1 : q.origin === "hybrid_merged" && P.origin !== "hybrid_merged" ? 1 : P.candidateId.localeCompare(q.candidateId));
  const h = m.every(
    (P) => P.score.weightedTotal < 70 || P.score.hardViolations.length > 0
  ), _ = m[0], C = m[1], v = C ? _.score.weightedTotal - C.score.weightedTotal : _.score.weightedTotal, { rationaleZh: y, failingQcItemsZh: N } = ko(
    m,
    h,
    v,
    f
  ), p = De.parse({
    ...l,
    candidates: m,
    recommendedCandidateId: h ? null : _.candidateId,
    leadMargin: v,
    rationaleZh: y,
    ...N ? { failingQcItemsZh: N } : {},
    status: h ? "all_fail_qc" : l.status
  }), x = new Set(l.sourcePatches.map((P) => P.patchId)), b = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((P) => P.clipId) : l.sourcePatches.flatMap(
      (P) => at(e, P).map((q) => q.clipId)
    )
  ), T = (e.pendingBotPatches ?? []).find((P) => {
    if (x.has(P.patchId)) return !1;
    const q = at(e, P);
    return sr(b, q);
  }), $ = d.find((P) => P.conflictId === l.conflictId || !P.touchedKeys.some(
    (yt) => b.has(yt.clipId)
  ) ? !1 : P.status === "open" || P.status === "pending_decision" || P.status === "resolved" && P.baseRevision >= l.baseRevision);
  if (T || $)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: Y(
        { ...p, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let R, S;
  if (s) {
    if (f.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: Y(p, {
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
        needsMeCard: Y(p, {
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
        needsMeCard: Y(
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
        needsMeCard: Y(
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
        needsMeCard: Y(p, {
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
        needsMeCard: Y(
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
        needsMeCard: Y(p, {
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
        needsMeCard: Y(
          { ...p, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (C && v < f.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${v}（低于门槛 +${f.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: Y(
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
        needsMeCard: Y(p, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    R = _, S = `bot_auto:${o.arbiterActor}`;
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
    S = "human_manual";
  }
  if (R.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${R.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const w = `aud_${oe(`${l.conflictId}:${R.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, U = `snap_${oe(`${w}:${e.revision}`).slice(0, 12)}`, te = oo.parse({
    snapshotId: U,
    conflictId: l.conflictId,
    auditId: w,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: K(e.tracks),
    nodeGraphs: K(e.nodeGraphs),
    luts: K(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: K(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: K(e.voiceProfiles) } : {},
    pendingBotPatches: K(e.pendingBotPatches ?? []),
    rolledBackProposals: K(l.sourcePatches)
  }), Z = Yt(
    e,
    {
      ...R.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), ke = (Z.pendingBotPatches ?? []).filter(
    (P) => !x.has(P.patchId)
  ), ge = m.find(
    (P) => P.candidateId !== R.candidateId
  ), Ie = ge ? `${R.score.weightedTotal} vs ${ge.score.weightedTotal} (delta ${R.score.weightedTotal - ge.score.weightedTotal >= 0 ? "+" : ""}${R.score.weightedTotal - ge.score.weightedTotal})` : `${R.score.weightedTotal}/100`, Oe = ao.parse({
    auditId: w,
    conflictId: l.conflictId,
    resolvedBy: S,
    conflictingActors: [...new Set(l.sourcePatches.map((P) => P.authorBotId))],
    chosenCandidateId: R.candidateId,
    scoreDeltaSummary: Ie,
    rationaleZh: p.rationaleZh,
    preMergeSnapshotId: U,
    resolvedAtIso: r,
    appliedRevision: Z.revision,
    policySnapshot: K(f)
  }), st = d.map(
    (P) => P.conflictId === l.conflictId ? De.parse({
      ...p,
      status: "resolved",
      resolvedAuditId: w,
      updatedAtIso: r
    }) : P
  ), qe = (Z.pendingNeedsMeCards ?? []).filter(
    (P) => P.conflictId !== l.conflictId
  ), We = $e.parse({
    ...Z,
    pendingBotPatches: ke,
    conflictSessions: st,
    conflictAuditLog: [...Z.conflictAuditLog ?? [], Oe],
    conflictSnapshots: [...(Z.conflictSnapshots ?? []).slice(-19), te],
    pendingNeedsMeCards: qe
  }), $o = Be(
    We.conflictAuditLog[We.conflictAuditLog.length - 1]
  );
  for (const P of We.conflictAuditLog ?? [])
    Be(P);
  for (const P of We.conflictSnapshots ?? [])
    Be(P);
  return {
    ok: !0,
    resolvedBy: S,
    auditRecord: $o,
    chosenCandidate: R,
    project: We
  };
}
const rr = g({
  auditId: n().min(1),
  expectedRevision: F,
  actor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function gd(e, t) {
  const a = Date.now(), o = rr.safeParse(t);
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
  const _ = u.appliedRevision ?? h.baseRevision + 1, C = c.slice(l + 1).some((R) => !f.has(R.auditId));
  if (e.revision !== _ || C)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const v = F.parse(e.revision + 1), y = /* @__PURE__ */ new Map();
  for (const R of h.pendingBotPatches)
    y.set(R.patchId, {
      ...K(R),
      expectedRevision: v,
      mode: "propose_only"
    });
  for (const R of h.rolledBackProposals)
    y.set(R.patchId, {
      ...K(R),
      expectedRevision: v,
      mode: "propose_only"
    });
  const N = Array.from(y.values()), p = (e.conflictSessions ?? []).map(
    (R) => R.conflictId === u.conflictId ? De.parse({
      ...R,
      status: "rolled_back",
      baseRevision: v,
      sourcePatches: R.sourcePatches.map((S) => ({
        ...K(S),
        expectedRevision: v,
        mode: "propose_only"
      })),
      candidates: R.candidates.map((S) => ({
        ...K(S),
        patchPayload: {
          ...K(S.patchPayload),
          expectedRevision: v,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : R
  ), x = p.find(
    (R) => R.conflictId === u.conflictId
  ), b = (e.pendingNeedsMeCards ?? []).filter(
    (R) => R.conflictId !== u.conflictId
  ), T = x ? [
    ...b,
    Y(x, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : b, $ = $e.parse({
    ...e,
    revision: v,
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
    Be(R);
  return {
    ok: !0,
    restoredSnapshotId: h.snapshotId,
    restoredProposalIds: h.rolledBackProposals.map((R) => R.patchId),
    elapsedMs: Date.now() - a,
    project: $
  };
}
function Pe(e, t, a, o) {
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
function dr(e) {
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
function cr(e) {
  const t = [], a = $e.safeParse(e);
  if (!a.success) {
    for (const v of a.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: v.path.join(".") || "project",
        message: v.message
      });
    return { valid: !1, issues: t };
  }
  const o = (v, y, N, p) => {
    v.has(y) ? t.push({
      code: "DUPLICATE_ID",
      path: N,
      message: `Duplicate ${p} id "${y}"`
    }) : v.add(y);
  }, r = e.settings.fps;
  e.playhead.value < 0 && t.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${e.playhead.value})`
  }), Pe(e.playhead.rate, r, "playhead.rate", t) || t.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${e.playhead.rate}) does not match project.settings.fps (${r})`
  });
  const s = /* @__PURE__ */ new Set();
  e.luts.forEach((v, y) => {
    o(s, v.id, `luts[${y}].id`, "CubeLut3D");
  });
  const d = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((v, y) => {
    o(d, v.id, `nodeGraphs[${y}].id`, "NodeGraph");
    const N = /* @__PURE__ */ new Set();
    let p = !1;
    v.nodes.forEach((T, $) => {
      o(
        N,
        T.id,
        `nodeGraphs[${y}].nodes[${$}].id`,
        "CompositorNode"
      ), T.kind === "output" && (p = !0), T.kind === "lut_3d" && T.params.lutId !== null && (s.has(T.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${y}].nodes[${$}].params.lutId`,
        message: `LUT node "${T.id}" references missing CubeLut3D "${T.params.lutId}"`
      }));
    }), p || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${y}].nodes`,
      message: `NodeGraph "${v.id}" must contain at least one output node`
    });
    const x = /* @__PURE__ */ new Set();
    v.edges.forEach((T, $) => {
      o(
        x,
        T.id,
        `nodeGraphs[${y}].edges[${$}].id`,
        "CompositorEdge"
      ), N.has(T.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${y}].edges[${$}].fromNodeId`,
        message: `Edge "${T.id}" references missing fromNodeId "${T.fromNodeId}"`
      }), N.has(T.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${y}].edges[${$}].toNodeId`,
        message: `Edge "${T.id}" references missing toNodeId "${T.toNodeId}"`
      }), T.fromNodeId === T.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${y}].edges[${$}]`,
        message: `Edge "${T.id}" forms a self-loop on node "${T.fromNodeId}"`
      });
    });
    const b = dr(v);
    b.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${y}].edges`,
      message: `NodeGraph "${v.id}" contains a cycle involving nodes: ${b.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  e.tracks.forEach((v, y) => {
    o(i, v.id, `tracks[${y}].id`, "Track"), v.markers.forEach((p, x) => {
      o(
        u,
        p.id,
        `tracks[${y}].markers[${x}].id`,
        "Marker"
      );
    });
    const N = [];
    if (v.clips.forEach((p, x) => {
      const b = `tracks[${y}].clips[${x}]`;
      if (o(c, p.id, `${b}.id`, "Clip"), p.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${b}.timelineStart.value`,
        message: `Clip "${p.id}" has negative timelineStart (${p.timelineStart.value})`
      }), Pe(
        p.timelineStart.rate,
        r,
        `${b}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${b}.timelineStart.rate`,
        message: `Clip "${p.id}" timelineStart.rate (${p.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), Pe(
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
          const R = L(
            p.timelineStart,
            p.sourceRange.duration
          );
          pt(R), pt(p.sourceRange), N.push({
            clipId: p.id,
            index: x,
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
      p.takes.forEach((R, S) => {
        const w = `${b}.takes[${S}]`;
        o(l, R.id, `${w}.id`, "TakeCandidate"), $.add(R.id), R.clipId !== p.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${w}.clipId`,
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
      }), p.markers.forEach((R, S) => {
        o(
          u,
          R.id,
          `${b}.markers[${S}].id`,
          "Marker"
        );
      }), p.beatMarkers.forEach((R, S) => {
        const w = `${b}.beatMarkers[${S}]`;
        o(m, R.id, `${w}.id`, "AudioBeatMarker"), Pe(R.time.rate, r, `${w}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${w}.time.rate`,
          message: `AudioBeatMarker "${R.id}" time.rate (${R.time.rate}) does not match project.settings.fps (${r})`
        });
      }), p.subtitleCues.forEach((R, S) => {
        const w = `${b}.subtitleCues[${S}]`;
        if (o(f, R.id, `${w}.id`, "SubtitleCue"), R.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${w}.range.startTime.value`,
          message: `SubtitleCue "${R.id}" has negative start time`
        }), R.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${w}.range.duration.value`,
            message: `SubtitleCue "${R.id}" must have positive duration`
          });
        else
          try {
            pt(R.range);
          } catch (U) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${w}.range`,
              message: U instanceof Error ? U.message : String(U)
            });
          }
        (!Pe(
          R.range.startTime.rate,
          r,
          `${w}.range.startTime.rate`,
          t
        ) || !Pe(
          R.range.duration.rate,
          r,
          `${w}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${w}.range`,
          message: `SubtitleCue "${R.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), v.kind === "video" || v.kind === "subtitle")
      for (let p = 0; p < N.length; p++)
        for (let x = p + 1; x < N.length; x++) {
          const b = N[p], T = N[x];
          if (b && T)
            try {
              Bt(b.range, T.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${y}].clips[${T.index}]`,
                message: `Clip "${T.clipId}" overlaps clip "${b.clipId}" on ${v.kind} track "${v.id}"`
              });
            } catch ($) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${y}].clips[${T.index}]`,
                message: $ instanceof Error ? $.message : String($)
              });
            }
        }
  });
  const h = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((v, y) => {
    o(
      h,
      v.id,
      `generationBatches[${y}].id`,
      "GenerationBatch"
    ), v.variants.forEach((N, p) => {
      o(
        _,
        N.id,
        `generationBatches[${y}].variants[${p}].id`,
        "TakeVariant"
      );
    });
  });
  const C = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((v, y) => {
    o(
      C,
      v.id,
      `exportManifests[${y}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function Co(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function lr(e, t, a) {
  const o = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(a) && a > 0 ? a : 24;
  return Math.max(1, Math.round(o / r * s));
}
const ct = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function Id(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), a = lr(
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
    const _ = Math.round(m), C = o.get(_);
    (C === void 0 || ct[h] < ct[C]) && o.set(_, h);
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
    const C = o.get(h);
    (l === null || _ < u || _ === u && f !== null && ct[C] < ct[f]) && (l = h, u = _, f = C);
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
function _d(e) {
  const t = Co(e.fps), a = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), o = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const h = e.currentStartFrame - e.currentSourceInFrame, _ = 0, C = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, v = Math.max(
      _,
      h,
      C
    ), y = Math.max(v, e.currentEndFrame - t);
    let N = o, p = null;
    o < v ? (N = v, v === C && C > _ && C >= h ? p = "neighbor_bound" : v === h && h > 0 ? p = "source_in_bound" : o < 0 ? p = "timeline_zero" : p = "source_in_bound") : o > y && (N = y, p = "min_duration");
    const x = N - e.currentStartFrame, b = Math.max(0, e.currentSourceInFrame + x);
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
function Je(e) {
  return JSON.parse(JSON.stringify(e));
}
function ur(e, t) {
  const a = se(e), o = se(t);
  return a.num === o.num && a.den === o.den;
}
function z(e, t) {
  return ur(e.rate, t) ? { value: e.value, rate: t } : ka(e, t, "nearest");
}
function ae(e, t) {
  return Math.max(1, z(e.sourceRange.duration, t).value);
}
function Fe(e, t) {
  return Math.max(0, z(e.sourceRange.startTime, t).value);
}
function _t(e, t) {
  const a = Fe(e, t) + ae(e, t);
  if (e.mediaRef.availableRange) {
    const r = z(pt(e.mediaRef.availableRange), t).value;
    return Math.max(a, r);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(a, Math.round(o)) : a;
}
function mr(e) {
  return e === "take-candidates" ? "take" : e;
}
function ye(e, t) {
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
function yo(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const a = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return a && a.length > 0 ? `media_${a}` : `media_${e.id}`;
}
function fa(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function _e(e) {
  e.sort((t, a) => t.timelineStart.value !== a.timelineStart.value ? t.timelineStart.value - a.timelineStart.value : t.id.localeCompare(a.id));
}
function lt(e, t, a) {
  t !== 0 && (e.markers = e.markers.map((o) => {
    const r = z(o.time, a);
    return {
      ...o,
      time: M(Math.max(0, r.value + t), a)
    };
  }), e.subtitleCues = e.subtitleCues.map((o) => ({
    ...o,
    range: L(
      M(
        Math.max(0, z(o.range.startTime, a).value + t),
        a
      ),
      o.range.duration
    )
  })));
}
function Ao(e) {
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
function To(e) {
  const t = e.settings.fps, a = Math.max(1, Math.round(t)), o = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const d = yo(s);
        o.has(d) || o.set(d, {
          mediaAssetId: d,
          label: s.name,
          kind: fa(s.mediaRef.kind),
          durationFrames: _t(s, t)
        });
        for (const i of s.takes) {
          const c = `media_${i.id}`;
          o.has(c) || o.set(c, {
            mediaAssetId: c,
            label: i.label,
            kind: fa(i.mediaRef.kind),
            durationFrames: _t(s, t)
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
function Ro(e, t = {}) {
  const a = e.settings.fps;
  let r = Math.max(1, Math.round(a)) * 15;
  const s = [], d = [], i = [];
  for (const f of e.tracks) {
    const m = [];
    for (const h of f.clips) {
      const _ = Math.max(0, z(h.timelineStart, a).value), C = ae(h, a), v = _ + C, y = Fe(h, a), N = y + C;
      v > r && (r = v), m.push({
        clipId: h.id,
        label: h.name,
        mediaAssetId: yo(h),
        startFrame: _,
        endFrame: v,
        sourceInFrame: y,
        sourceOutFrame: N
      });
      for (const p of h.subtitleCues) {
        const x = Math.max(0, z(p.range.startTime, a).value), b = Math.max(1, z(p.range.duration, a).value), T = x + b;
        T > r && (r = T), d.push({
          cueId: p.id,
          startFrame: x,
          endFrame: T,
          text: p.text
        });
      }
      if (f.kind === "audio" && h.enabled)
        for (const p of h.beatMarkers) {
          const x = Dt(h.timelineStart, p.time, a), b = Math.max(0, z(x, a).value);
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
      kind: mr(f.kind),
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
  const c = e.selectedClipId ? [e.selectedClipId] : [], l = Ao(e), u = To(e);
  return fs.parse({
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
class D extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function Lt(e, t) {
  for (const a of e) {
    const o = a.clips.findIndex((r) => r.id === t);
    if (o >= 0)
      return { track: a, clip: a.clips[o], clipIndex: o };
  }
  return null;
}
function me(e, t) {
  if (e.locked)
    throw new D({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function ha(e, t, a, o, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const d = L(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Bt(d, t))
        throw new D({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: a,
          operationIndex: o,
          messageZh: `片段 ${Ee(a)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function ga(e) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.tracks)
    for (const o of a.clips) t.add(o.id);
  return t;
}
function Ia(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let a = 2;
  for (; t.has(`${e}_part${a}`); )
    a += 1;
  const o = `${e}_part${a}`;
  return t.add(o), o;
}
function pr(e, t, a, o, r) {
  const s = e.settings.fps, d = Co(s);
  switch (t.op) {
    case "split_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      me(i, a);
      const c = i.clips.findIndex((T) => T.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
      if (!l)
        throw new D({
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
        throw new D({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: a,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${d} 帧），整批修改已原子回滚。`
        });
      const C = ga(e), v = Ia(`${l.id}_part2`, C), y = Fe(l, s), N = {
        ...Je(l),
        sourceRange: L(
          M(y, s),
          M(h, s)
        ),
        timelineStart: M(u, s),
        markers: l.markers.filter(
          (T) => z(T.time, s).value < t.atFrame
        )
      }, p = l.takes.map((T) => ({
        ...Je(T),
        id: `${T.id}_${v}`,
        clipId: v
      })), x = l.activeTakeId ? `${l.activeTakeId}_${v}` : null, b = {
        ...Je(l),
        id: v,
        name: `${l.name} (2)`,
        sourceRange: L(
          M(y + h, s),
          M(_, s)
        ),
        timelineStart: M(t.atFrame, s),
        activeTakeId: x,
        takes: p,
        markers: l.markers.filter(
          (T) => z(T.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(c, 1, N, b), _e(i.clips);
      return;
    }
    case "move_clip": {
      const i = Lt(e.tracks, t.clipId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const c = ye(
        e.tracks,
        t.targetTrackId
      );
      if (!c)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (me(i.track, a), c.id !== i.track.id && (me(c, a), c.kind !== i.track.kind))
        throw new D({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: c.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${c.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new D({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: c.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = M(t.newStartFrame, s), u = L(
        l,
        i.clip.sourceRange.duration
      );
      ha(
        c,
        u,
        i.clip.id,
        a,
        c.id === i.track.id ? i.clip.id : void 0
      );
      const f = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, lt(i.clip, f, s), c.id === i.track.id ? _e(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), c.clips.push(i.clip), _e(c.clips));
      return;
    }
    case "trim_clip": {
      const i = Lt(e.tracks, t.clipId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      me(i.track, a);
      const c = i.clip, l = z(c.timelineStart, s).value, u = ae(c, s), f = l + u, m = Fe(c, s), h = m + u, _ = _t(c, s);
      let C = l, v = f, y = m, N = h;
      if (t.edge === "in") {
        const b = t.newFrame - l;
        C = t.newFrame, y = m + b;
      } else {
        const b = t.newFrame - f;
        v = t.newFrame, N = h + b;
      }
      const p = v - C;
      if (C < 0 || y < 0 || N > _ || p < d)
        throw new D({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: c.id,
          operationIndex: a,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${d} 帧），整批修改已原子回滚。`
        });
      const x = L(
        M(C, s),
        M(p, s)
      );
      ha(
        i.track,
        x,
        c.id,
        a,
        c.id
      ), c.timelineStart = M(C, s), c.sourceRange = L(
        M(y, s),
        M(p, s)
      ), _e(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      me(i, a);
      const c = i.clips.findIndex((m) => m.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
      if (!l)
        throw new D({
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
          m.timelineStart = M(h, s), lt(m, _, s);
        }
      _e(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (me(i, a), t.durationFrames < d || t.atFrame < 0)
        throw new D({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: `插入片段的帧位置或时长无效（至少 ${d} 帧），整批修改已原子回滚。`
        });
      const c = o.find(
        (C) => C.mediaAssetId === t.mediaAssetId
      );
      if (c) {
        if (i.kind === "audio" && c.kind !== "audio")
          throw new D({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: a,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && c.kind === "audio")
          throw new D({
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
        let C = 0;
        for (const v of i.clips)
          C = Math.max(
            C,
            v.timelineStart.value + ae(v, s)
          );
        l = C;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const C = L(
          M(l, s),
          M(t.durationFrames, s)
        );
        if (i.clips.some(
          (y) => Bt(
            L(y.timelineStart, y.sourceRange.duration),
            C
          )
        )) {
          for (const y of i.clips)
            if (y.timelineStart.value + ae(y, s) > l) {
              const p = y.timelineStart.value + t.durationFrames;
              y.timelineStart = M(p, s), lt(y, t.durationFrames, s);
            }
        }
      }
      const u = ga(e), f = Ia(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        u
      ), m = c?.kind ?? (i.kind === "audio" ? "audio" : "video"), h = Math.max(
        t.durationFrames,
        c?.durationFrames ?? t.durationFrames
      ), _ = {
        id: f,
        name: c?.label ?? "新增镜头",
        sourceRange: L(
          M(0, s),
          M(t.durationFrames, s)
        ),
        timelineStart: M(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: m,
          availableRange: L(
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
      i.clips.push(_), _e(i.clips);
      return;
    }
    case "close_gaps": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      me(i, a), _e(i.clips);
      let c = 0;
      for (const l of i.clips) {
        const u = ae(l, s), f = c - l.timelineStart.value;
        f !== 0 && (l.timelineStart = M(c, s), lt(l, f, s)), c += u;
      }
      return;
    }
    case "snap_to_beats": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      me(i, a);
      const c = t.beatKind ?? "downbeat", l = [];
      for (const m of e.tracks)
        if (m.kind === "audio")
          for (const h of m.clips)
            for (const _ of h.beatMarkers)
              c === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, z(Dt(h.timelineStart, _.time, s), s).value)
              );
      if (l.sort((m, h) => m - h), l.length === 0) return;
      const u = t.clipIds ? new Set(t.clipIds) : null;
      _e(i.clips);
      const f = Math.max(4, Math.round(0.5 * s));
      for (let m = 0; m < i.clips.length; m += 1) {
        const h = i.clips[m];
        if (u && !u.has(h.id)) continue;
        const _ = h.timelineStart.value, C = ae(h, s), v = _ + C;
        let y = null, N = 1 / 0;
        for (const p of l) {
          const x = Math.abs(p - v);
          x <= f && x < N && (N = x, y = p);
        }
        if (y !== null && y !== v) {
          const p = i.clips[m + 1], x = y - _, b = _t(h, s), T = Fe(h, s);
          if (x >= d && T + x <= b)
            if (p) {
              const R = p.timelineStart.value + ae(p, s) - y, S = y - p.timelineStart.value, w = Fe(p, s) + S;
              R >= d && w >= 0 && (h.sourceRange = L(
                M(T, s),
                M(x, s)
              ), p.timelineStart = M(y, s), p.sourceRange = L(
                M(w, s),
                M(R, s)
              ));
            } else
              h.sourceRange = L(
                M(T, s),
                M(x, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((m) => m.kind === "subtitle");
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: a,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (me(i, a), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new D({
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
          sourceRange: L(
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
        range: L(
          M(t.startFrame, s),
          M(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, f = c.subtitleCues.findIndex(
        (m) => m.id === l
      );
      f >= 0 ? c.subtitleCues.splice(f, 1, u) : c.subtitleCues.push(u), c.subtitleCues.sort(
        (m, h) => Fo(m.range.startTime, h.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new D({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new D({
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
function Eo(e, t, a) {
  const o = Je(e), r = To(o);
  try {
    for (let l = 0; l < t.length; l += 1)
      pr(
        o,
        t[l],
        l,
        r,
        a
      );
  } catch (l) {
    if (l instanceof D)
      return l.failure;
    throw l;
  }
  const s = cr(o), d = Ao(o), i = s.issues.filter(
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
function fr(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function Sd(e, t) {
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
  const r = hs.safeParse(t);
  if (!r.success) {
    const p = r.error.issues.some(
      (x) => fr(x.path)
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
  const d = Eo(e, s.operations, "bot");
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
      const T = Lt(e.tracks, b.clipId);
      return T ? T.clip.name : Ee(b.clipId);
    }), x = Ae[s.role];
    m = X.parse({
      decisionId: `needsme_tl_${c}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${x.displayNameZh} 请求波纹删除 ${p.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const h = io.parse({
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
  }), _ = Ae[s.role], C = {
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
  }, v = {
    id: `act_tl_${c}`,
    botId: s.botId,
    role: s.role,
    targetAnchor: s.targetAnchor,
    summaryZh: s.actionBubbleZh,
    timestampIso: i,
    proposalId: l
  }, y = $e.parse({
    ...Je(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((p) => p.botId !== s.botId),
      C
    ],
    botActions: [...e.botActions ?? [], v].slice(-50),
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
  }), N = Ro(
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
    project: y,
    elapsedMs: Date.now() - a
  };
}
function vd(e, t) {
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
  const r = Eo(
    e,
    a.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = e.revision + 1, i = $e.parse({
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
  }), c = Ro(i);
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
const hr = g({
  shotId: n().trim().min(1),
  shotTitle: n().default(""),
  prompt: n().default(""),
  shotSemanticClass: mo.optional(),
  requiresImageToVideo: E().optional(),
  preferredStrengthTags: k(uo).optional(),
  dispatchMode: ro.optional(),
  modelPool: jt.optional(),
  catalog: k(kt).optional(),
  hasConfiguredFalKey: E().default(!0),
  offlineMode: E().default(!1),
  remainingBudgetUsd: I().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: E().default(!1)
}).strict(), gr = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), Ir = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], _r = [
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
], Sr = [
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
], vr = [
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
function br(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? Ir.some((a) => a.test(t)) ? "brand_endcard" : _r.some((a) => a.test(t)) ? "infographic_motion" : Sr.some((a) => a.test(t)) ? "title_typography" : vr.some((a) => a.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function kr(e, t, a) {
  if (a && a.length > 0)
    return a;
  const o = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && o.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && o.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && o.push("fast_draft"), e === "live_video_hero" ? o.push("cinematic_motion") : e === "still_reference" && o.push("photoreal"), o;
}
function _a(e, t, a) {
  let o = 0;
  for (const r of t)
    e.strengthTags.includes(r) && (o += 20);
  return a && e.supportsImageToVideo && (o += 15), o -= Math.min(10, e.typicalLatencySec / 10), e.estimatedUnitCostUsd !== null && (o -= Math.min(5, e.estimatedUnitCostUsd * 2)), o;
}
function ut(e) {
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
function bd(e) {
  const t = hr.parse(e), a = t.modelPool ?? ks, o = br({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (gr.has(o) && a.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${ut(o)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${ut(o)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(a.enabledModelIds);
  if (r.size === 0)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const s = Cs(
    a.customFalEndpoints,
    t.catalog ?? po
  ), d = o === "still_reference" ? "image" : "video", i = !!t.requiresImageToVideo;
  let l = s.filter(
    (p) => r.has(p.modelId)
  ).filter(
    (p) => p.modality === d
  );
  if (i) {
    const p = l.filter((x) => x.supportsImageToVideo);
    p.length > 0 && (l = p);
  }
  if (l.length === 0)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${d === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  if (t.remainingBudgetUsd !== void 0) {
    const p = l.filter(
      (x) => x.estimatedUnitCostUsd === null || x.estimatedUnitCostUsd <= t.remainingBudgetUsd + 1e-12
    );
    if (p.length === 0)
      return Ce.parse({
        shotId: t.shotId,
        shotSemanticClass: o,
        chosenChannel: "local_motion_graphic_ae",
        selectedModelIds: [],
        estimatedCostUsd: 0,
        rationaleZh: `当前剩余额度（$${t.remainingBudgetUsd.toFixed(2)}）不足以调用已勾选的外部 fal 模型，已自动降级为本地动效 / AE 引擎（$0.00）。`
      });
    l = p;
  }
  const u = `${t.shotTitle} ${t.prompt}`, f = kr(
    o,
    u,
    t.preferredStrengthTags
  ), m = [...l].sort((p, x) => {
    const b = _a(x, f, i) - _a(p, f, i);
    return b !== 0 ? b : p.modelId.localeCompare(x.modelId);
  }), h = t.dispatchMode ?? a.defaultDispatchMode, _ = Math.min(3, Math.max(1, a.maxConcurrentCompareModels));
  let C;
  if (h === "multi_model" && m.length >= 2 && _ >= 2) {
    C = [];
    let p = 0;
    for (const x of m) {
      if (C.length >= _) break;
      const b = x.estimatedUnitCostUsd ?? 0;
      t.remainingBudgetUsd !== void 0 && C.length >= 1 && p + b > t.remainingBudgetUsd + 1e-12 || (C.push(x), p += b);
    }
  } else
    C = [m[0]];
  const v = Number(
    C.reduce((p, x) => p + (x.estimatedUnitCostUsd ?? 0), 0).toFixed(6)
  ), y = C.length >= 2 ? "fal_multi_model_compare" : "fal_single", N = C.map((p) => p.displayName).join("、");
  return Ce.parse({
    shotId: t.shotId,
    shotSemanticClass: o,
    chosenChannel: y,
    selectedModelIds: C.map((p) => p.modelId),
    estimatedCostUsd: v,
    rationaleZh: y === "fal_multi_model_compare" ? `识别为「${ut(o)}」，从用户已勾选模型池中并发选择 ${C.length} 路模型对比（${N}），合计预估 $${v.toFixed(2)}。` : `识别为「${ut(o)}」，从用户已勾选模型池中按需选用「${N}」，预估 $${v.toFixed(2)}。`
  });
}
const kd = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), Cr = A([
  "bot_chat_handoff",
  "native_host_card"
]), yr = A([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), xo = A([
  "native_host_cli",
  "safe_bridge_guided"
]), Ar = A([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), Tr = A(["orca_group", "custom_bots"]), Rr = g({
  botId: n().min(1),
  displayName: n().min(1),
  agent: n().min(1),
  specialtySummary: n().min(1),
  hasVideoStudioMcp: E(),
  installedOvsSkills: k(n().min(1)),
  soulCapabilityTag: E().optional(),
  paused: E().optional(),
  linkState: fo.optional(),
  hostLabel: n().min(1).optional(),
  isRemoteHost: E().optional(),
  server: ho.optional(),
  groupMemberChatId: n().min(1).optional(),
  chatsCount: I().int().min(0).optional(),
  hasHomeChat: E().optional()
}).strict();
g({
  groupId: n().min(1),
  name: n().min(1),
  groupKind: Tr.optional(),
  hostLabel: n().min(1).optional(),
  isRemoteHost: E().optional(),
  serverOn: n().min(1).optional(),
  sourceMode: xo,
  replyMode: n().min(1).optional(),
  members: k(Rr),
  isVideoStudioCapable: E().optional()
}).strict();
const Xt = A([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Er = g({
  roleKey: n().min(1),
  defaultName: n().min(1),
  isDefaultLead: E(),
  purposeOneLine: n().min(1),
  doesSummary: n().min(1),
  reportsSummary: n().min(1),
  requiredSkills: k(n().min(1)),
  recommendedAgent: n().min(1).optional()
}).strict(), xr = g({
  perTask: I().finite().positive(),
  project: I().finite().positive()
}).strict(), Nr = g({
  templateId: Xt,
  titleZh: n().min(1),
  summaryZh: n().min(1),
  defaultGroupName: n().min(1),
  recommendedBudgetCapUsd: xr,
  members: k(Er).min(1)
}).strict(), Mr = g({
  roleKey: n().min(1),
  requestedName: n().min(1),
  displayName: n().min(1),
  botId: n().min(1).optional(),
  state: Ar,
  isDefaultLead: E(),
  hasVideoStudioMcp: E(),
  offerCommandPreview: n().min(1).optional(),
  errorMessageZh: n().min(1).optional(),
  retryable: E().optional()
}).strict(), No = g({
  suggestedGroupName: n().min(1),
  memberDisplayNames: k(n().min(1)),
  starterPromptZh: n().min(1)
}).strict(), Cd = g({
  ok: E(),
  mode: Cr,
  cardPoppedInOrca: E(),
  invokedOfferCli: E(),
  botPromptText: n().min(1),
  targetHintZh: n().min(1),
  offerCommands: k(n().min(1)),
  offerCommandPreview: n().min(1),
  messageZh: n().min(1)
}).strict(), yd = g({
  ok: E().optional(),
  mode: yr.optional(),
  cardPoppedInOrca: E().optional(),
  botPromptText: n().min(1).optional(),
  targetHintZh: n().min(1).optional(),
  offerCommands: k(n().min(1)).optional(),
  modeUsed: xo,
  groupName: n().min(1),
  linkedBotIds: k(n().min(1)),
  defaultResponderBotId: n().min(1).nullable(),
  memberStatuses: k(Mr),
  guidedGroupSetupPayload: No.optional(),
  messageZh: n().min(1).optional()
}).strict();
g({
  groupId: n().min(1).max(160),
  groupName: n().trim().min(1).max(128).optional(),
  memberBotIds: k(n().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: n().min(1).max(128).nullable().optional(),
  attachMissingMcp: E().optional(),
  projectPath: n().min(1).nullable().optional()
}).strict();
g({
  templateId: Xt,
  groupName: n().trim().min(1).max(128).optional(),
  selectedRoleKeys: k(n().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: ee(n().min(1).max(80), n().min(1).max(128)).optional(),
  defaultLeadRoleKey: n().min(1).max(80).optional(),
  worktreeSelector: n().max(240).optional(),
  attachMissingMcp: E().optional(),
  projectPath: n().min(1).nullable().optional(),
  retryRoleKeys: k(n().min(1).max(80)).max(16).optional()
}).strict();
const $r = g({
  roleKey: n().min(1).max(80),
  requestedName: n().min(1).max(128),
  isDefaultLead: E().optional()
}).strict();
g({
  templateId: Xt,
  groupName: n().trim().min(1).max(128).optional(),
  memberRequests: k($r).min(1).max(16).optional(),
  attachMissingMcp: E().optional(),
  projectPath: n().min(1).nullable().optional()
}).strict();
class le extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const Qt = /[\u0000-\u001f\u007f]/, Mo = /[;|&$`<>(){}[\]!*?~"']/, Or = /[/\\]|\.\./, Sa = 128, Pr = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function wr(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (Qt.test(e))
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
  } : t.length > Sa ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Sa} 个字符。`
  } : Or.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Pr
  } : t.startsWith("-") ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头。"
  } : Mo.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function He(e) {
  const t = wr(e);
  if (!t.ok)
    throw new le({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Jt(e) {
  if (typeof e != "string")
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (Qt.test(e))
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Mo.test(t))
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const Ur = [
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
], Lr = Object.freeze(
  Ur.map((e) => {
    const t = Nr.parse(e);
    for (const a of t.members)
      He(a.defaultName);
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
function Ad(e) {
  return Lr.find((t) => t.templateId === e);
}
function Td(e, t, a) {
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
  return No.parse({
    suggestedGroupName: o,
    memberDisplayNames: r,
    starterPromptZh: c
  });
}
const Rd = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function Ed(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${He(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function ea(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || Qt.test(t))
    throw new le({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (So(t))
    throw new le({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function xd(e) {
  const t = He(e.name), a = ea(e.purpose), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Jt(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(a)}${o ? ` --worktree ${JSON.stringify(o)}` : ""}`;
}
function Nd(e) {
  const t = He(e.name), a = ea(e.purpose), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Jt(e.worktreeSelector) : void 0;
  return [
    "请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建以下 Video Studio 专属 Bot（弹出确认卡由我点击同意后再创建）：",
    `- 名称：${t}`,
    `- 职责：${a}`,
    ...o ? [`- 绑定工作区：${o}`] : [],
    "- 协作能力：具备 Video Studio 视频工作台协作能力，创建完成后将在工作台中一键绑定。",
    "请直接弹出原生创建确认卡，不要跳过确认。"
  ].join(`
`);
}
function Md(e) {
  const t = He(e.groupName), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Jt(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new le({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const o = e.members.map((s, d) => {
    const i = He(s.name), c = ea(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
    return `${d + 1}. ${i}${l} — 职责：${c}`;
  });
  return [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${t}」依次提议创建以下 ${o.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...o,
    ...a ? [`绑定工作区：${a}`] : [],
    "请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。"
  ].join(`
`);
}
const Fr = 65536;
g({
  text: n().min(1).max(Fr)
}).strict();
g({
  ok: E(),
  error: n().optional()
}).strict();
export {
  Ot as $,
  Ma as A,
  Hr as B,
  Gr as C,
  Ko as D,
  Bt as E,
  Pa as F,
  Vr as G,
  Vt as H,
  dr as I,
  ci as J,
  Zr as K,
  ri as L,
  Xr as M,
  Qr as N,
  xe as O,
  ot as P,
  To as Q,
  H as R,
  Go as S,
  Vo as T,
  Id as U,
  Gt as V,
  Kr as W,
  Ae as X,
  Ee as Y,
  Co as Z,
  _d as _,
  W as a,
  dd as a$,
  gt as a0,
  ma as a1,
  ud as a2,
  it as a3,
  Yt as a4,
  Wo as a5,
  zr as a6,
  Wr as a7,
  Cs as a8,
  ks as a9,
  $i as aA,
  fd as aB,
  nr as aC,
  hd as aD,
  gd as aE,
  ld as aF,
  ws as aG,
  md as aH,
  oe as aI,
  id as aJ,
  Nd as aK,
  Ed as aL,
  Ad as aM,
  Md as aN,
  xd as aO,
  Td as aP,
  Rd as aQ,
  qr as aR,
  rd as aS,
  kd as aT,
  wt as aU,
  re as aV,
  Ls as aW,
  $n as aX,
  X as aY,
  ho as aZ,
  jr as a_,
  od as aa,
  po as ab,
  Ss as ac,
  kt as ad,
  ve as ae,
  Lr as af,
  nd as ag,
  pd as ah,
  gi as ai,
  Ii as aj,
  Zt as ak,
  Jr as al,
  _n as am,
  Sn as an,
  Rn as ao,
  xn as ap,
  Ro as aq,
  Sd as ar,
  vd as as,
  je as at,
  jt as au,
  bd as av,
  vt as aw,
  Ui as ax,
  td as ay,
  ad as az,
  Ye as b,
  sd as b0,
  Cd as b1,
  go as b2,
  Ct as b3,
  ua as b4,
  le as b5,
  yd as b6,
  He as b7,
  cd as b8,
  ed as b9,
  wr as ba,
  qo as c,
  Wi as d,
  L as e,
  M as f,
  Na as g,
  Kt as h,
  wa as i,
  Ua as j,
  Tt as k,
  $e as l,
  ii as m,
  Fo as n,
  Br as o,
  si as p,
  Dt as q,
  Yr as r,
  fe as s,
  pt as t,
  se as u,
  cr as v,
  Ke as w,
  ka as x,
  Aa as y,
  $a as z
};
