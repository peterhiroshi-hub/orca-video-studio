/* Bundled offline from IcestoneTech/video-studio-core@ff08e96c2deb314442afdaed37b5a057918f505c (@ovs/workbench-ui) */
import { o as I, n as f, e as k, s as n, b as A, a as b, c as Bo, Z as W, r as ee, u as he, t as Zo, l as $, d as je, f as Ne } from "./zod-vendor.js";
const Vo = new Uint32Array([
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
function Ot(e) {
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
function pt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), a = e.length * 8 >>> 0, o = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(o);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(o - 8, t, !1), s.setUint32(o - 4, a, !1);
  let d = 1779033703, i = 3144134277, c = 1013904242, l = 2773480762, u = 1359893119, h = 2600822924, m = 528734635, g = 1541459225;
  const _ = new Uint32Array(64);
  for (let N = 0; N < o; N += 64) {
    for (let D = 0; D < 16; D += 1)
      _[D] = s.getUint32(N + D * 4, !1);
    for (let D = 16; D < 64; D += 1) {
      const te = ce(_[D - 15], 7) ^ ce(_[D - 15], 18) ^ _[D - 15] >>> 3, Z = ce(_[D - 2], 17) ^ ce(_[D - 2], 19) ^ _[D - 2] >>> 10;
      _[D] = _[D - 16] + te + _[D - 7] + Z >>> 0;
    }
    let p = d, E = i, C = c, R = l, O = u, x = h, S = m, w = g;
    for (let D = 0; D < 64; D += 1) {
      const te = ce(O, 6) ^ ce(O, 11) ^ ce(O, 25), Z = O & x ^ ~O & S, ke = w + te + Z + Vo[D] + _[D] >>> 0, ge = ce(p, 2) ^ ce(p, 13) ^ ce(p, 22), Ie = p & E ^ p & C ^ E & C, $e = ge + Ie >>> 0;
      w = S, S = x, x = O, O = R + ke >>> 0, R = C, C = E, E = p, p = ke + $e >>> 0;
    }
    d = d + p >>> 0, i = i + E >>> 0, c = c + C >>> 0, l = l + R >>> 0, u = u + O >>> 0, h = h + x >>> 0, m = m + S >>> 0, g = g + w >>> 0;
  }
  const y = new Uint8Array(32), v = new DataView(y.buffer), T = [d, i, c, l, u, h, m, g];
  for (let N = 0; N < 8; N += 1)
    v.setUint32(N * 4, T[N], !1);
  return y;
}
function Ra(e) {
  let t = "";
  for (let a = 0; a < e.length; a += 1)
    t += e[a].toString(16).padStart(2, "0");
  return t;
}
function oe(e) {
  return Ra(pt(Ot(e)));
}
function Go(e, t) {
  let o = Ot(e);
  o.length > 64 && (o = pt(o));
  const r = new Uint8Array(64);
  r.set(o);
  const s = new Uint8Array(64), d = new Uint8Array(64);
  for (let h = 0; h < 64; h += 1)
    s[h] = r[h] ^ 54, d[h] = r[h] ^ 92;
  const i = Ot(t), c = new Uint8Array(64 + i.length);
  c.set(s, 0), c.set(i, 64);
  const l = pt(c), u = new Uint8Array(64 + l.length);
  return u.set(d, 0), u.set(l, 64), Ra(pt(u));
}
function It(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (o) => o === void 0 ? "null" : It(o)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((o) => t[o] !== void 0).sort().map((o) => `${JSON.stringify(o)}:${It(t[o])}`).join(",")}}`;
}
const ra = Object.freeze({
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
function xe(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => xe(i)).join(" + ");
  const a = t.startsWith("clip:") ? t.slice(5) : t, o = ra[a] ?? ra[a.toLowerCase()];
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
const Ve = 1e-6, tt = Number.MAX_SAFE_INTEGER, H = I({
  value: f().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: f().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(Ve, {
    message: `RationalTime.rate must be >= ${Ve}`
  }).max(tt, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), ne = I({
  startTime: H,
  duration: H.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), Ko = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function Ge(e) {
  return e < 0n ? -e : e;
}
function xa(e, t) {
  let a = Ge(e), o = Ge(t);
  for (; o !== 0n; ) {
    const r = a % o;
    a = o, o = r;
  }
  return a === 0n ? 1n : a;
}
function Ho(e, t) {
  return e === 0n || t === 0n ? 0n : Ge(e / xa(e, t) * t);
}
function Ke(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = t < 0n ? -1n : 1n, o = e * a, r = Ge(t), s = xa(o, r);
  return { num: o / s, den: r / s };
}
function se(e) {
  if (!Number.isFinite(e) || e < Ve || e > tt)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${Ve}, ${tt}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of Ko)
    if (Math.abs(e - l.approx) < 1e-6)
      return Ke(l.num, l.den);
  const t = e.toString().toLowerCase(), [a = "0", o = "0"] = t.split("e"), r = Number.parseInt(o, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", d = ""] = a.split("."), i = BigInt(s + d);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const c = r - d.length;
  return c >= 0 ? { num: i * 10n ** BigInt(c), den: 1n } : Ke(i, 10n ** BigInt(-c));
}
function De(e, t) {
  const a = Number(e);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return a;
}
function pe(e) {
  H.parse(e);
  const t = se(e.rate);
  return Ke(BigInt(e.value) * t.den, t.num);
}
function M(e, t) {
  return H.parse({ value: e, rate: t });
}
function F(e, t) {
  return ne.parse({ startTime: e, duration: t });
}
function Gt(e, t, a) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const o = e / t, r = e % t;
  if (r === 0n)
    return o;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return a === "floor" ? e < 0n ? o - 1n : o : a === "ceil" ? e > 0n ? o + 1n : o : Ge(r) * 2n >= t ? e >= 0n ? o + 1n : o - 1n : o;
}
function Ea(e, t, a = "nearest") {
  H.parse(e);
  const o = se(t), r = se(e.rate);
  if (r.num === o.num && r.den === o.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * o.num * r.den, d = o.den * r.num, i = Gt(s, d, a);
  return {
    value: De(i, "rescaleRationalTime"),
    rate: t
  };
}
function zo(e, t) {
  const a = pe(e), o = pe(t), r = a.num * o.den, s = o.num * a.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function Na(e, t, a, o) {
  H.parse(e), H.parse(t);
  const r = se(e.rate), s = se(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const m = BigInt(e.value) + a * BigInt(t.value), g = {
      value: De(m, "combineRationalTimes"),
      rate: e.rate
    };
    return o === void 0 ? g : Ea(g, o, "nearest");
  }
  const d = pe(e), i = pe(t), c = Ke(
    d.num * i.den + a * i.num * d.den,
    d.den * i.den
  );
  if (o !== void 0) {
    const m = se(o), g = c.num * m.num, _ = c.den * m.den, y = Gt(g, _, "nearest");
    return {
      value: De(y, "combineRationalTimes(targetRate)"),
      rate: o
    };
  }
  const l = Ho(r.num, s.num), u = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(u) && c.num * l % c.den === 0n) {
    const m = c.num * l / c.den;
    return {
      value: De(m, "combineRationalTimes(commonRate)"),
      rate: u
    };
  }
  const h = Number(c.den);
  if (Number.isSafeInteger(h) && h > 0)
    return {
      value: De(c.num, "combineRationalTimes(exactDen)"),
      rate: h
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${c.den.toString()}`
  );
}
function Kt(e, t, a) {
  return Na(e, t, 1n, a);
}
function Cd(e, t, a) {
  return Na(e, t, -1n, a);
}
function He(e) {
  const t = pe(e);
  return Number(t.num) / Number(t.den);
}
function fe(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const a = se(t), o = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, u = 10n ** BigInt(l), h = BigInt(i.replace(".", "")) * s;
    return Ke(h, u);
  })(), r = Gt(o.num * a.num, o.den * a.den, "nearest");
  return {
    value: De(r, "secondsToRationalTime"),
    rate: t
  };
}
function ft(e) {
  return ne.parse(e), Kt(e.startTime, e.duration);
}
function da(e, t) {
  return Ke(e.num * t.den + t.num * e.den, e.den * t.den);
}
function ca(e, t) {
  const a = e.num * t.den, o = t.num * e.den;
  return a < o ? -1 : a > o ? 1 : 0;
}
function Ht(e, t) {
  if (ne.parse(e), ne.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const a = pe(e.startTime), o = da(a, pe(e.duration)), r = pe(t.startTime), s = da(r, pe(t.duration));
  return ca(a, s) < 0 && ca(r, o) < 0;
}
function dt(e) {
  return e.toString().padStart(2, "0");
}
function yd(e) {
  H.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), a = e.value < 0, o = Ge(BigInt(e.value)), r = o % t, s = o / t, d = s % 60n, i = s / 60n, c = i % 60n, l = i / 60n;
  return `${a ? "-" : ""}${dt(l)}:${dt(c)}:${dt(d)}:${dt(r)}`;
}
const jo = [
  "fade",
  "fadeblack",
  "fadewhite",
  "wipeleft",
  "wiperight",
  "wipeup",
  "wipedown",
  "slideleft",
  "slideright",
  "circleopen",
  "circleclose",
  "pixelize",
  "radial",
  "crosszoom"
], qo = k(jo), Wo = k([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), Yo = I({
  smoothness: f().finite().min(0).max(1).optional(),
  strength: f().finite().min(0).max(1).optional(),
  squaresX: f().int().min(2).max(64).optional(),
  squaresY: f().int().min(2).max(64).optional(),
  colorHex: n().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), la = I({
  id: n().trim().min(1),
  presetId: qo,
  durationSec: f().finite().gt(0).max(30),
  durationFrames: f().int().positive().max(1800).optional(),
  easing: Wo.default("easeInOut"),
  params: Yo.optional()
}).strict(), zt = Object.freeze([
  Object.freeze({
    presetId: "fade",
    wgslIndex: 0,
    displayNameZh: "柔和叠化",
    displayNameEn: "Crossfade",
    glTransitionsSource: "gl-transitions/transitions/fade.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "fade",
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: "fadeblack",
    wgslIndex: 1,
    displayNameZh: "渐黑转场",
    displayNameEn: "Fade Black",
    glTransitionsSource: "gl-transitions/transitions/FadeColor.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "fadeblack",
    defaultDurationSec: 0.75
  }),
  Object.freeze({
    presetId: "fadewhite",
    wgslIndex: 2,
    displayNameZh: "渐白闪光",
    displayNameEn: "Fade White",
    glTransitionsSource: "gl-transitions/transitions/FadeColor.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "fadewhite",
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: "wipeleft",
    wgslIndex: 3,
    displayNameZh: "向左擦除",
    displayNameEn: "Wipe Left",
    glTransitionsSource: "gl-transitions/transitions/wipeLeft.glsl",
    author: "Jake Nelson",
    license: "MIT",
    ffmpegXfadeName: "wipeleft",
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: "wiperight",
    wgslIndex: 4,
    displayNameZh: "向右擦除",
    displayNameEn: "Wipe Right",
    glTransitionsSource: "gl-transitions/transitions/wipeRight.glsl",
    author: "Jake Nelson",
    license: "MIT",
    ffmpegXfadeName: "wiperight",
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: "wipeup",
    wgslIndex: 5,
    displayNameZh: "向上擦除",
    displayNameEn: "Wipe Up",
    glTransitionsSource: "gl-transitions/transitions/wipeUp.glsl",
    author: "Jake Nelson",
    license: "MIT",
    ffmpegXfadeName: "wipeup",
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: "wipedown",
    wgslIndex: 6,
    displayNameZh: "向下擦除",
    displayNameEn: "Wipe Down",
    glTransitionsSource: "gl-transitions/transitions/wipeDown.glsl",
    author: "Jake Nelson",
    license: "MIT",
    ffmpegXfadeName: "wipedown",
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: "slideleft",
    wgslIndex: 7,
    displayNameZh: "向左滑入",
    displayNameEn: "Slide Left",
    glTransitionsSource: "gl-transitions/transitions/Directional.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "slideleft",
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: "slideright",
    wgslIndex: 8,
    displayNameZh: "向右滑入",
    displayNameEn: "Slide Right",
    glTransitionsSource: "gl-transitions/transitions/Directional.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "slideright",
    defaultDurationSec: 0.5
  }),
  Object.freeze({
    presetId: "circleopen",
    wgslIndex: 9,
    displayNameZh: "圆形展开",
    displayNameEn: "Circle Open",
    glTransitionsSource: "gl-transitions/transitions/circleopen.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "circleopen",
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: "circleclose",
    wgslIndex: 10,
    displayNameZh: "圆形收拢",
    displayNameEn: "Circle Close",
    glTransitionsSource: "gl-transitions/transitions/circleopen.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "circleclose",
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: "pixelize",
    wgslIndex: 11,
    displayNameZh: "像素化切换",
    displayNameEn: "Pixelize",
    glTransitionsSource: "gl-transitions/transitions/pixelize.glsl",
    author: "gre (Gaetan Renaudeau)",
    license: "MIT",
    ffmpegXfadeName: "pixelize",
    defaultDurationSec: 0.6
  }),
  Object.freeze({
    presetId: "radial",
    wgslIndex: 12,
    displayNameZh: "时钟扫掠",
    displayNameEn: "Radial Wipe",
    glTransitionsSource: "gl-transitions/transitions/Radial.glsl",
    author: "Xaychru",
    license: "MIT",
    ffmpegXfadeName: "radial",
    defaultDurationSec: 0.65
  }),
  Object.freeze({
    presetId: "crosszoom",
    wgslIndex: 13,
    displayNameZh: "缩放穿镜",
    displayNameEn: "Cross Zoom",
    glTransitionsSource: "gl-transitions/transitions/CrossZoom.glsl",
    author: "rectalogic",
    license: "MIT",
    ffmpegXfadeName: "zoomin",
    defaultDurationSec: 0.55
  })
]), Xo = new Map(zt.map((e) => [e.presetId, e]));
function Td() {
  return zt;
}
function Ad(e) {
  return Xo.get(e) ?? zt[0];
}
const ht = n().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Qo = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], Jo = k(Qo), en = I({
  enabled: A().default(!1),
  intensity: f().finite().min(0).max(5).default(1.2),
  luminanceThreshold: f().finite().min(0).max(1).default(0.35),
  radius: f().finite().min(0).max(2).default(0.65)
}).strict(), tn = I({
  enabled: A().default(!1),
  intensity: f().finite().min(0).max(1).default(0.35),
  delayMinSec: f().finite().min(0).max(10).default(0.4),
  delayMaxSec: f().finite().min(0).max(10).default(1.2)
}).strict(), an = I({
  enabled: A().default(!1),
  opacity: f().finite().min(0).max(1).default(0.18),
  premultiply: A().default(!0)
}).strict(), on = I({
  enabled: A().default(!1),
  focusDistance: f().finite().min(0).max(1).default(0.02),
  focalLength: f().finite().min(1e-3).max(1).default(0.045),
  bokehScale: f().finite().min(0).max(12).default(2.4)
}).strict(), nn = I({
  enabled: A().default(!1),
  offset: f().finite().min(0).max(1).default(0.32),
  darkness: f().finite().min(0).max(1).default(0.55)
}).strict(), sn = I({
  enabled: A().default(!1),
  density: f().finite().min(0).max(1).default(0.92),
  decay: f().finite().min(0).max(1).default(0.9),
  weight: f().finite().min(0).max(1).default(0.38),
  exposure: f().finite().min(0).max(2).default(0.55)
}).strict(), vt = I({
  bloom: en.default({}),
  glitch: tn.default({}),
  noise: an.default({}),
  depthOfField: on.default({}),
  vignette: nn.default({}),
  godRays: sn.default({})
}).strict(), Rd = Object.freeze(
  vt.parse({})
);
function xd(e) {
  return vt.parse(e ?? {});
}
const rn = I({
  presetId: Jo,
  headline: n().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: n().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: ht.default("#38BDF8"),
  cameraOrbitDeg: f().finite().min(-180).max(180).default(24),
  fov: f().finite().min(20).max(110).default(45),
  fontScale: f().finite().min(0.4).max(3).default(1),
  postprocessing: vt.default({}),
  durationSec: f().finite().min(0.5).max(30).default(3)
}).strict(), dn = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], cn = k(
  dn
), ln = I({
  label: n().trim().min(1).max(24),
  value: f().finite().min(0).max(1e6)
}).strict(), un = I({
  title: n().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: n().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: ht.default("#38BDF8"),
  secondaryColor: ht.default("#A78BFA"),
  textColor: ht.default("#F8FAFC"),
  bpm: f().finite().min(40).max(240).default(120),
  beatTimesSec: b(f().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: b(n().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: b(ln).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: b(n().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: k(["bar", "line"]).default("bar"),
  durationSec: f().finite().min(0.5).max(30).default(3),
  transparentBg: A().default(!0)
}).strict(), Ed = I({
  templateId: cn,
  params: un.default({})
}).strict(), mn = n().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), pn = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function $t(e, t = "$", a = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || a.has(e))
    return null;
  if (a.add(e), Array.isArray(e)) {
    for (let o = 0; o < e.length; o++) {
      const r = $t(e[o], `${t}[${o}]`, a);
      if (r) return r;
    }
    return null;
  }
  for (const o of Object.getOwnPropertyNames(e)) {
    if (pn.has(o))
      return `${t}.${o}`;
    const r = e[o], s = $t(r, `${t}.${o}`, a);
    if (s) return s;
  }
  return null;
}
const fn = Object.freeze([
  {
    reason: "control characters or null bytes are forbidden",
    pattern: /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/
  },
  {
    reason: "Python dunder / reflection token is forbidden",
    pattern: /__(?:import|builtins|subclasses|globals|locals|class|bases|mro|dict|code|closure|getattribute|getattr|setattr|delattr|reduce|reduce_ex)__/i
  },
  {
    reason: "Python dynamic execution call is forbidden",
    pattern: /\b(?:exec|eval|compile|open|getattr|setattr|delattr|breakpoint|__import__)\s*\(/i
  },
  {
    reason: "Python OS/process execution reference is forbidden",
    pattern: /\bos\s*\.\s*(?:system|popen|exec\w*|spawn\w*|remove|unlink|rmdir|environ|fork|kill|chmod|chown|symlink)\b/i
  },
  {
    reason: "Python system module reference is forbidden",
    pattern: /\b(?:subprocess|shutil|importlib|ctypes|pickle|marshal|pty|fcntl|socket)\b/i
  },
  {
    reason: "Python sys runtime access is forbidden",
    pattern: /\bsys\s*\.\s*(?:modules|exit|path|argv|stdin|stdout|stderr)\b/i
  },
  {
    reason: "Python import statement is forbidden",
    pattern: /\b(?:import\s+(?:os|sys|subprocess|shutil|socket|urllib|http|pathlib|ctypes|importlib|pickle|pty|re)\b|from\s+(?:os|sys|subprocess|shutil|socket|urllib|http|pathlib|ctypes|importlib|pickle|pty)\s+import\b)/i
  },
  {
    reason: "Python function/lambda/class definition is forbidden",
    pattern: /(?:\bdef\s+[A-Za-z_]\w*\s*\(|\blambda\b[^:]*:|\bclass\s+[A-Za-z_]\w*)/
  },
  {
    reason: "Shell command substitution token is forbidden",
    pattern: /`|\$\(/
  },
  {
    reason: "LaTeX shell/file/macro injection command is forbidden",
    pattern: /\\(?:write\s*\d+|write\b|immediate\b|input\b|include\b|includeonly\b|openin\d*\b|openout\d*\b|closein\d*\b|closeout\d*\b|read\d*\b|readline\b|catcode\b|csname\b|endcsname\b|expandafter\b|noexpand\b|def\b|edef\b|gdef\b|xdef\b|let\b|futurelet\b|newcommand\b|renewcommand\b|providecommand\b|DeclareRobustCommand\b|usepackage\b|RequirePackage\b|documentclass\b|special\b|pdffilemoddate\b|pdfshellescape\b|pdfoutput\b|directlua\b|luaexec\b|latelua\b|luadirect\b|verbatiminput\b|lstinputlisting\b|url\b|href\b|hyperref\b|newwrite\b|newread\b|ifeof\b|loop\b|repeat\b|everypar\b|output\b|shipout\b|batchmode\b|nonstopmode\b|scrollmode\b|errorstopmode\b|makeatletter\b|makeatother\b|ExplSyntaxOn\b|sys_shell_now\b)/i
  },
  {
    reason: "TeX hex character escape sequence is forbidden",
    pattern: /\^\^[0-9a-f]{2}/i
  }
]);
function hn(e) {
  for (const t of fn)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Fe(e, t) {
  return n().trim().min(e).max(t).superRefine((a, o) => {
    const r = hn(a);
    r && o.addIssue({
      code: W.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const Pt = n().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), gn = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], In = k(gn), _n = I({
  id: Pt,
  label: Fe(1, 48),
  layer: f().int().min(0).max(5).optional()
}).strict(), Sn = I({
  from: Pt,
  to: Pt,
  label: Fe(0, 32).optional()
}).strict(), bn = b(f().finite().min(-1e6).max(1e6)).min(1).max(6), vn = I({
  templateId: In,
  title: Fe(1, 120).default("公式与架构推导"),
  subtitle: Fe(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: b(Fe(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: b(Fe(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: b(_n).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: b(Sn).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: b(bn).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: mn.default("#38BDF8"),
  durationSec: f().finite().min(0.5).max(30).default(4),
  preferManim: A().optional()
}).strict(), kn = Bo().superRefine((e, t) => {
  const a = $t(e);
  a && t.addIssue({
    code: W.custom,
    message: `Forbidden prototype pollution key at ${a}`
  });
}).pipe(vn);
I({
  available: A(),
  healthy: A(),
  version: n().max(120).nullable(),
  binaryPath: n().max(512).nullable(),
  reason: n().max(400),
  checkedAt: n().min(1).max(64)
}).strict();
const nt = k([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Cn = k([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), yn = k([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Tn = k([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), Ma = I({
  uri: n().min(1),
  kind: k(["video", "audio", "image", "generated", "missing"]),
  availableRange: ne.optional(),
  mimeType: n().min(1).optional(),
  metadata: ee(n(), he()).optional()
}), An = I({
  id: n().min(1),
  clipId: n().min(1),
  batchId: n().min(1).optional(),
  variantId: n().min(1).optional(),
  providerId: nt,
  label: n().min(1),
  status: yn,
  mediaRef: Ma,
  prompt: n().optional(),
  seed: f().int().optional(),
  score: f().min(0).max(1).optional(),
  createdAt: n().min(1)
}), Oa = I({
  id: n().min(1).default("beat_0"),
  time: H,
  strength: f().finite().min(0).max(1),
  barIndex: f().int().nonnegative().default(0),
  beatIndex: f().int().nonnegative().default(0),
  isDownbeat: A(),
  bpmEstimate: f().finite().positive().optional()
}), Rn = I({
  id: n().min(1),
  range: ne,
  text: n().min(1),
  speaker: n().min(1).optional(),
  style: I({
    position: k(["bottom", "top", "center"]).default("bottom"),
    color: n().default("#FFFFFF"),
    fontSize: f().positive().default(24)
  }).optional()
}), $a = I({
  id: n().min(1),
  name: n().min(1),
  kind: Tn,
  time: H,
  duration: H.optional(),
  color: n().optional(),
  note: n().optional(),
  beat: Oa.optional()
}), xn = I({
  id: n().min(1),
  name: n().min(1),
  sourceRange: ne,
  timelineStart: H,
  mediaRef: Ma,
  activeTakeId: n().min(1).nullable().optional(),
  takes: b(An).default([]),
  nodeGraphId: n().min(1).nullable().optional(),
  markers: b($a).default([]),
  subtitleCues: b(Rn).default([]),
  beatMarkers: b(Oa).default([]),
  transitionIn: la.optional(),
  transitionOut: la.optional(),
  motion3D: rn.optional(),
  mathExplainer: kn.optional(),
  postprocessing: vt.optional(),
  enabled: A().default(!0),
  metadata: ee(n(), he()).optional()
}), Pa = I({
  id: n().min(1),
  name: n().min(1),
  kind: Cn,
  clips: b(xn).default([]),
  markers: b($a).default([]),
  muted: A().default(!1),
  solo: A().default(!1),
  locked: A().default(!1),
  metadata: ee(n(), he()).optional()
}), En = k([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Nn = k([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Mn = I({
  id: n().min(1),
  batchId: n().min(1),
  providerId: nt,
  modelName: n().min(1),
  status: En,
  seed: f().int().optional(),
  costEstimateUsd: f().nonnegative().optional(),
  latencyMs: f().nonnegative().optional(),
  assetUri: n().min(1).optional(),
  thumbnailUri: n().min(1).optional(),
  error: n().optional(),
  createdAt: n().min(1),
  completedAt: n().min(1).optional()
}), Nd = I({
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: k(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  fps: f().positive().default(24),
  seed: f().int().optional(),
  referenceImageUri: n().min(1).optional(),
  providerOptions: ee(n(), he()).optional()
}), On = I({
  id: n().min(1),
  projectId: n().min(1),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: k(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  providers: b(nt).min(1),
  variants: b(Mn).default([]),
  status: Nn,
  createdAt: n().min(1)
});
I({
  maxDurationSeconds: f().positive(),
  supportsImageToVideo: A(),
  supportsNegativePrompt: A(),
  supportsSeed: A(),
  maxConcurrentJobs: f().int().positive()
});
const Qe = Zo([f(), f(), f()]), jt = I({
  lift: Qe.default([0, 0, 0]),
  gamma: Qe.default([1, 1, 1]),
  gain: Qe.default([1, 1, 1]),
  exposure: f().min(-6).max(6).default(0),
  contrast: f().min(0).max(3).default(1),
  saturation: f().min(0).max(3).default(1),
  temperature: f().min(-100).max(100).default(0),
  tint: f().min(-100).max(100).default(0),
  highlights: f().min(-1).max(1).default(0),
  shadows: f().min(-1).max(1).default(0),
  lutIntensity: f().min(0).max(1).default(1)
}), $n = jt.parse({}), qt = I({
  id: n().min(1),
  title: n().min(1),
  size: f().int().min(2).max(65),
  domainMin: Qe.default([0, 0, 0]),
  domainMax: Qe.default([1, 1, 1]),
  data: b(f().finite())
}).superRefine((e, t) => {
  const a = e.size * e.size * e.size * 3;
  e.data.length !== a && t.addIssue({
    code: W.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${a}), received ${e.data.length}`
  });
  for (let o = 0; o < 3; o++) {
    const r = e.domainMin[o], s = e.domainMax[o];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: W.custom,
      path: ["domainMax", o],
      message: `CubeLut3D.domainMax[${o}] must be greater than domainMin[${o}]`
    });
  }
});
k([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const Pn = k([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), wn = I({
  x: f().finite(),
  y: f().finite()
}), Me = I({
  id: n().min(1),
  label: n().min(1),
  position: wn,
  enabled: A().default(!0)
}), Dn = Me.extend({
  kind: $("input"),
  params: I({
    sourceSlot: n().min(1).default("primary")
  })
}), Fn = Me.extend({
  kind: $("color_grade"),
  params: jt
}), Un = Me.extend({
  kind: $("lut_3d"),
  params: I({
    lutId: n().min(1).nullable(),
    intensity: f().min(0).max(1).default(1)
  })
}), Ln = Me.extend({
  kind: $("transform"),
  params: I({
    translateX: f().finite().default(0),
    translateY: f().finite().default(0),
    scaleX: f().finite().default(1),
    scaleY: f().finite().default(1),
    rotationDeg: f().finite().default(0),
    opacity: f().min(0).max(1).default(1)
  })
}), Bn = Me.extend({
  kind: $("blend"),
  params: I({
    mode: Pn.default("normal"),
    opacity: f().min(0).max(1).default(1)
  })
}), Zn = Me.extend({
  kind: $("blur"),
  params: I({
    radius: f().min(0).max(256).default(0),
    direction: k(["both", "horizontal", "vertical"]).default("both")
  })
}), Vn = Me.extend({
  kind: $("output"),
  params: I({
    colorspace: k(["rec709", "srgb", "p3"]).default("rec709")
  })
}), Gn = je("kind", [
  Dn,
  Fn,
  Un,
  Ln,
  Bn,
  Zn,
  Vn
]), Kn = I({
  id: n().min(1),
  fromNodeId: n().min(1),
  fromPort: n().min(1).default("out"),
  toNodeId: n().min(1),
  toPort: n().min(1).default("in")
}), wa = I({
  id: n().min(1),
  name: n().min(1),
  nodes: b(Gn),
  edges: b(Kn)
});
function Da(e, t, a = 2) {
  const o = [], r = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let d = 0; d < a; d++)
      for (let i = 0; i < a; i++)
        o.push(i / r, d / r, s / r);
  return qt.parse({
    id: e,
    title: t,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: o
  });
}
const U = f().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), Md = k([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Fa = k([
  "builtin_baseline",
  "external_enhanced"
]);
k([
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
const Hn = k([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), zn = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Wt = I({
  id: n().min(1),
  displayName: n().min(1),
  tier: Fa,
  connectorId: n().min(1),
  externalVoiceId: n().min(1),
  referenceSampleUri: n().min(1).optional(),
  language: n().regex(
    zn,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: f().finite().min(0.5).max(2),
  emotion: Hn,
  pitchSemitones: f().finite().min(-6).max(6),
  locked: A()
}), jn = I({
  enabled: A(),
  dialogueTrackIds: b(n().min(1)),
  bgmTrackIds: b(n().min(1)),
  attenuationDb: f().finite().max(0),
  attackMs: f().finite().nonnegative(),
  releaseMs: f().finite().nonnegative(),
  thresholdDb: f().finite().max(0)
}), Ua = Ne([
  $(48e3),
  $(44100)
]), Yt = I({
  sampleRateHz: Ua,
  targetLufs: f().finite(),
  truePeakDbtp: f().finite().max(0),
  loudnessRangeLu: f().finite().positive(),
  ducking: jn
});
I({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  loudnessRangeLu: f().finite().nonnegative(),
  withinTolerance: A()
});
const qn = k([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Od = I({
  word: n().min(1),
  startTime: H,
  endTime: H,
  confidence: f().finite().min(0).max(1)
}).superRefine((e, t) => {
  He(e.endTime) < He(e.startTime) && t.addIssue({
    code: W.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), Wn = I({
  tier: Fa,
  connectorId: n().min(1),
  measuredDriftMs: f().finite().nonnegative().optional()
}), La = I({
  id: n().min(1),
  kind: qn,
  videoTrackId: n().min(1),
  videoClipId: n().min(1),
  audioTrackId: n().min(1),
  audioClipId: n().min(1),
  videoTime: H,
  audioTime: H,
  toleranceMs: f().finite().positive().default(42),
  provenance: Wn.optional()
}), $d = I({
  videoDurationMs: f().finite().nonnegative(),
  audioDurationMs: f().finite().nonnegative(),
  driftMs: f().finite().nonnegative(),
  fps: f().finite().positive(),
  sampleRateHz: Ua,
  maxAllowedDriftMs: f().finite().positive(),
  withinOneFrame: A(),
  measuredAt: n().min(1).optional()
}), kt = k([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), Yn = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], Xn = /^clip:[A-Za-z0-9._:-]+$/, Qn = /^track:[VAST][1-9]\d*$/, it = Ne([
  k(Yn),
  n().regex(
    Qn,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  n().regex(
    Xn,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), Jn = k([
  "working",
  "waiting_approval",
  "idle"
]), ei = I({
  x: f().finite().min(0).max(1),
  y: f().finite().min(0).max(1)
}), ti = I({
  botId: n().min(1),
  role: kt,
  displayNameZh: n().min(1),
  colorHex: n().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: Jn,
  targetAnchor: it,
  relativeOffset: ei.optional(),
  actionBubbleZh: n().min(1),
  progressPct: f().finite().min(0).max(100).optional(),
  updatedAtIso: n().min(1),
  ttlMs: f().int().positive().default(8e3)
}), ai = I({
  id: n().min(1),
  botId: n().min(1),
  role: kt,
  targetAnchor: it,
  summaryZh: n().min(1),
  timestampIso: n().min(1),
  proposalId: n().min(1).optional()
}), Te = Object.freeze({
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
}), oi = k([
  "propose_only",
  "human_confirmed_apply"
]), ni = I({
  lutId: n().min(1).nullable().optional(),
  lutStrength: f().finite().min(0).max(1).optional(),
  exposure: f().finite().min(-2).max(2).optional(),
  contrast: f().finite().min(0.5).max(1.5).optional(),
  saturation: f().finite().min(0).max(2).optional(),
  temperature: f().finite().min(-1).max(1).optional(),
  tint: f().finite().min(-1).max(1).optional(),
  lift: f().finite().min(-0.5).max(0.5).optional(),
  gamma: f().finite().min(0.5).max(2).optional(),
  gain: f().finite().min(0.5).max(2).optional()
}), ii = I({
  targetLufs: Ne([$(-14), $(-16)]).optional(),
  duckingEnabled: A().optional(),
  duckingAttenuationDb: f().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: f().finite().min(0.5).max(2).optional()
}), si = k([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), ri = I({
  action: si,
  trackId: n().min(1),
  clipId: n().min(1).optional(),
  payload: ee(n(), he())
}), re = I({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mode: oi,
  expectedRevision: U,
  gradeParams: ni.optional(),
  audioMixParams: ii.optional(),
  timelineEdits: b(ri).optional(),
  summaryZh: n().min(1).optional(),
  targetAnchor: it.optional()
}), di = k([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), ci = k([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), li = I({
  hostMode: ci,
  orcaRuntimeDetected: A(),
  connectedBotNames: b(n()),
  boundProjectPath: n().nullable(),
  liveSyncPhase: di,
  lastSyncAtIso: n().min(1).optional(),
  errorMessage: n().optional()
}), Pd = "orca plugin install peterhiroshi-hub/orca-video-studio", Ba = k([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), wd = I({
  status: Ba,
  orcaAppInstalled: A(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1)
}), ui = k([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), mi = I({
  status: ui,
  repoFullName: n().min(1).optional(),
  branch: n().min(1).optional(),
  lastCommitSha: n().min(1).optional(),
  lastCommitSummary: n().optional(),
  pendingChangeSummary: b(n()).optional(),
  openPrUrl: n().min(1).optional(),
  authGuidanceText: n().optional(),
  managedByBot: A(),
  lastSyncedAtIso: n().min(1).optional()
}), pi = k([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), fi = k(["private", "public"]), hi = I({
  action: pi,
  projectFilePath: n().min(1),
  repoFullName: n().min(1).optional(),
  visibility: fi.optional(),
  branchName: n().min(1).optional(),
  commitMessage: n().min(1).optional(),
  prTitle: n().min(1).optional(),
  prBody: n().optional(),
  includeExports: A().default(!0)
}).strict(), Dd = [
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
], gi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Fd(e) {
  const t = e.projectFilePath.trim(), a = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : gi).map((i, c) => {
    const l = Te[i];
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
const Ii = k([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), Za = k([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), _i = /^[0-9a-fA-F]{64}$/, Si = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Va = I({
  id: n().min(1),
  kind: Ii,
  name: n().min(1),
  description: n(),
  canonicalTraitTokens: b(n().min(1)).default([]),
  referenceUris: b(n().min(1)).default([]),
  contentSha256: n().regex(
    _i,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: b(
    n().regex(
      Si,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: n().min(1).optional(),
  seedAnchor: f().int().optional(),
  framingAnchor: Za.optional(),
  metadata: ee(n(), he()).optional()
}), bi = k(["project", "track", "clip"]), vi = k(["strict", "guided"]), Ga = I({
  id: n().min(1),
  assetId: n().min(1),
  scope: bi,
  targetId: n().min(1).optional(),
  strength: vi,
  weight: f().finite().min(0).max(1),
  enabled: A()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: W.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
k([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
k(["error", "warning"]);
const ua = {
  project: 1,
  track: 2,
  clip: 3
}, ki = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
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
function Et(e) {
  return we(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Ci(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function Ud(e, t, a = {}) {
  const o = /* @__PURE__ */ new Map();
  for (const u of e)
    o.set(u.id, u);
  const r = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!Ci(u, a))
      continue;
    const h = r.get(u.assetId);
    h ? h.push(u) : r.set(u.assetId, [u]);
  }
  const s = [...r.keys()].sort(
    (u, h) => u.localeCompare(h)
  ), d = [], i = [], c = [];
  for (const u of s) {
    const h = r.get(u) ?? [];
    if (h.length === 0)
      continue;
    let m = h[0], g = ua[m.scope];
    const _ = [];
    for (let T = 1; T < h.length; T += 1) {
      const N = h[T], p = ua[N.scope];
      p > g ? (m = N, g = p, _.length = 0) : p === g && (_.push(m), m = N);
    }
    _.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Multiple enabled '${m.scope}' locks target asset '${u}'; '${m.id}' overrides [${_.map((T) => T.id).join(", ")}].`
      })
    );
    const y = h.filter((T) => T.id !== m.id).map((T) => T.id), v = o.get(u) ?? null;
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
    else if (ki.has(v.kind)) {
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
      const T = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Brand palette asset '${v.id}' has no brandHexColors defined for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      T.severity === "error" ? i.push(T) : c.push(T);
    } else if (v.kind === "lut_preset" && !v.lutId) {
      const T = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `LUT preset asset '${v.id}' is missing lutId for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      T.severity === "error" ? i.push(T) : c.push(T);
    }
    d.push(
      Object.freeze({
        assetId: u,
        lock: Et(m),
        asset: v ? Et(v) : null,
        effectiveScope: m.scope,
        overriddenLockIds: Object.freeze([...y])
      })
    );
  }
  const l = Object.freeze([...i, ...c]);
  return Object.freeze({
    target: Et(a),
    effectiveLocks: Object.freeze(d),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(c),
    issues: l
  });
}
const Ee = "1.0.0", wt = "1.0.0", Y = "ovs.bridge.v1";
k([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const de = k(["human-workbench", "orca-plugin"]), ue = k(["propose_only", "commit"]), Ka = I({
  anchorKind: $("committed_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: ne
}), Ha = I({
  anchorKind: $("committed_range"),
  trackId: n().min(1),
  timelineRange: ne
}), za = I({
  anchorKind: $("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1)
});
je("anchorKind", [
  Ka,
  Ha,
  za
]);
k([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
k([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const yi = je("anchorKind", [
  Ka,
  Ha
]), ma = I({
  bridgeProtocolVersion: $(wt),
  coreSchemaVersion: $(Ee),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedProjectRevision: U,
  targetAnchor: yi,
  candidateRef: za,
  reason: n().optional()
}), Xt = k([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Dt(e) {
  return e === "mock" ? "comfyui" : e;
}
const ja = k([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Ti = k(["Video", "Audio", "Subtitle"]), Ai = k([
  "ready",
  "promoted",
  "discarded"
]);
k([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
k([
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
k([
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
k([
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
const Qt = I({
  anchorKind: $("saved_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: ne
}), qa = I({
  anchorKind: $("saved_range"),
  trackId: n().min(1),
  timelineRange: ne
}), Wa = I({
  anchorKind: $("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1),
  trackId: n().min(1).optional(),
  clipId: n().min(1).optional()
}), Ri = je("anchorKind", [
  Qt,
  qa,
  Wa
]), xi = I({
  entityKind: $("saved_clip"),
  clipId: n().min(1),
  trackId: n().min(1),
  name: n().min(1),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  sourceBatchId: n().min(1).nullable(),
  sourceTakeId: n().min(1).nullable(),
  model: Xt.nullable(),
  modelName: n().min(1).nullable().optional(),
  gradePreset: ja,
  lutIntensity: f().min(0).max(1)
}), Ei = I({
  id: n().min(1),
  trackId: n().min(1),
  coreTrackId: n().min(1),
  name: n().min(1),
  kind: Ti,
  clipIds: b(n().min(1)),
  clips: b(xi)
}), Ya = I({
  entityKind: $("candidate_take"),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1),
  providerId: nt,
  model: Xt,
  modelName: n().min(1).optional(),
  prompt: n().min(1),
  status: Ai,
  durationSec: f().finite().positive(),
  score: f().min(0).max(1),
  latencyMs: f().nonnegative(),
  seed: f().int(),
  previewSummary: n().min(1),
  promotedClipId: n().min(1).nullable(),
  assetUri: n().min(1).optional()
}), Ni = I({
  batchId: n().min(1),
  prompt: n().min(1),
  status: n().min(1),
  mode: k(["core-linked", "standalone"]),
  createdAt: f().int().nonnegative(),
  models: b(Xt),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  providers: b(nt),
  takes: b(Ya)
}), Mi = I({
  mode: k(["core-linked", "standalone"]),
  workbenchUrl: n().min(1),
  reachable: A(),
  lastCheckedAt: f().int().nonnegative(),
  note: n()
}), Oi = I({
  schemaVersion: $(Y),
  coreSchemaVersion: $(Ee),
  projectId: n().min(1),
  projectEpoch: n().min(1),
  projectName: n().min(1),
  fps: f().finite().positive(),
  revision: U,
  activeGradePreset: ja,
  bridge: Mi,
  playhead: H,
  selectionAnchor: Ri.nullable(),
  tracks: b(Ei),
  batches: b(Ni),
  activeTakes: ee(n(), n().nullable()),
  updatedAt: f().int().nonnegative()
}), $i = je("anchorKind", [
  Qt,
  qa
]), Xa = I({
  schemaVersion: $(Y),
  operation: k(["studio.promote_take", "ovs_promote_take"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: U,
  targetAnchor: $i,
  candidateRef: Wa,
  reason: n().optional()
}), Qa = I({
  schemaVersion: $(Y).optional(),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1).optional(),
  targetTrackId: n().min(1).optional(),
  expectedRevision: U,
  expectedProjectId: n().min(1).optional(),
  clipName: n().min(1).optional(),
  actor: de.optional(),
  applyMode: ue.optional(),
  reason: n().optional()
});
Ne([
  Xa,
  Qa
]);
I({
  schemaVersion: $(Y),
  operation: k(["studio.update_grade", "ovs_update_grade"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: U,
  targetAnchor: Qt,
  graphId: n().min(1),
  nodeId: n().min(1),
  gradeParams: jt.partial(),
  reason: n().optional()
});
const Pi = I({
  schemaVersion: $(Y),
  operation: k(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: U,
  assetReference: Va.optional(),
  lock: Ga,
  reason: n().optional()
}), wi = I({
  schemaVersion: $(Y),
  operation: k(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: U,
  voiceProfile: Wt,
  audioMixSpec: Yt.optional(),
  reason: n().optional()
}), Di = I({
  schemaVersion: $(Y),
  operation: k(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: U,
  syncAnchor: La,
  reason: n().optional()
});
I({
  schemaVersion: $(Y),
  operation: k([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: de.optional(),
  projectId: n().min(1).optional(),
  capability: n().min(1).optional()
});
const Fi = I({
  schemaVersion: $(Y),
  operation: k([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: U,
  connectorId: n().min(1).optional(),
  capability: n().min(1),
  toolName: n().min(1).optional(),
  args: ee(n(), he()),
  reason: n().optional()
}), Ja = I({
  schemaVersion: $(Y),
  operation: k(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: de,
  applyMode: ue,
  projectId: n().min(1),
  expectedRevision: U,
  patch: re,
  reason: n().optional()
}).strict(), eo = I({
  schemaVersion: $(Y),
  operation: k(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: de,
  applyMode: ue.default("propose_only"),
  projectId: n().min(1),
  expectedRevision: U,
  request: hi,
  reason: n().optional()
}).strict();
Ne([
  Pi,
  wi,
  Di,
  Fi,
  Ja,
  eo
]);
function pa(e, t) {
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
function Ui(e) {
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
function fa(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function to(e) {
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
        (g) => !r.has(g.take.id) && g.take.batchId === s.id && (g.take.variantId === i.id || g.take.variantId === void 0 && g.take.id === i.id)
      ), l = c?.take.id ?? i.id;
      c && r.add(c.take.id);
      const u = c ? fa(c.take.status) : i.status === "succeeded" ? "ready" : "discarded", h = c && c.take.status === "active" ? c.clip.id : null, m = Ya.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Dt(i.providerId),
        modelName: i.modelName,
        prompt: c?.take.prompt ?? s.prompt,
        status: u,
        durationSec: s.durationSeconds,
        score: c?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: c?.take.seed ?? i.seed ?? 0,
        previewSummary: c?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: h,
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
      status: fa(s.take.status),
      durationSec: He(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: o };
}
function Li(e) {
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
function Bi(e, t) {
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
function Ld(e) {
  const t = {};
  for (const g of e.tracks)
    if (g.kind !== "take-candidates")
      for (const _ of g.clips)
        t[_.id] = _.activeTakeId ?? null;
  const a = Date.parse(e.updatedAt), o = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: r, companionTracks: s } = Ui(e), { byBatch: d } = to(e), i = e.selectedClipId ? e.tracks.flatMap((g) => g.clips).find((g) => g.id === e.selectedClipId) : void 0, { preset: c } = pa(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const g of e.generationBatches)
    for (const _ of g.variants)
      l.set(_.id, _.modelName);
  const u = s.map(
    ({ coreTrack: g, companionTrackId: _, companionKind: y }) => ({
      id: _,
      trackId: _,
      coreTrackId: g.id,
      name: g.name,
      kind: y,
      clipIds: g.clips.map((v) => v.id),
      clips: g.clips.map((v) => {
        const T = v.activeTakeId ? v.takes.find((R) => R.id === v.activeTakeId) : void 0, { preset: N, lutIntensity: p } = pa(
          e,
          v.nodeGraphId
        ), E = T ? Dt(T.providerId) : null, C = T ? (T.variantId ? l.get(T.variantId) : void 0) ?? T.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: v.id,
          trackId: _,
          name: v.name,
          startSec: He(v.timelineStart),
          durationSec: He(v.sourceRange.duration),
          sourceBatchId: T?.batchId ?? null,
          sourceTakeId: v.activeTakeId ?? null,
          model: E,
          modelName: C,
          gradePreset: N,
          lutIntensity: p
        };
      })
    })
  ), h = e.generationBatches.map((g) => {
    const _ = Date.parse(g.createdAt), y = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, v = Array.from(
      new Set(g.providers.map(Dt))
    );
    return {
      batchId: g.id,
      prompt: g.prompt,
      status: g.status,
      mode: "core-linked",
      createdAt: y,
      models: v,
      targetTrackId: g.targetTrackId ? r.get(g.targetTrackId) ?? g.targetTrackId : void 0,
      targetClipId: g.targetClipId,
      providers: g.providers,
      takes: d.get(g.id) ?? []
    };
  }), m = Li(e);
  return Oi.parse({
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
    selectionAnchor: Bi(m, r),
    tracks: u,
    batches: h,
    activeTakes: t,
    updatedAt: o
  });
}
function ha(e, t) {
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
function ga(e, t, a, o) {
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
function Bd(e, t) {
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
  const { entries: o } = to(t);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const y = a.targetAnchor, v = typeof y == "object" && y !== null ? y.anchorKind : void 0;
    if (v !== "saved_clip" && v !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(v)}"`
      };
    const T = a.candidateRef;
    if (typeof T == "object" && T !== null && T.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(T.anchorKind)}"`
      };
    const N = Xa.safeParse(e);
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
    const E = ha(t, p.targetAnchor.trackId);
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
    let C;
    if (p.targetAnchor.anchorKind === "saved_clip") {
      const S = p.targetAnchor.clipId, w = E.clips.find((D) => D.id === S);
      if (!w)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${S}" not found on track "${E.id}"`
        };
      C = {
        anchorKind: "committed_clip",
        trackId: E.id,
        clipId: w.id,
        timelineRange: p.targetAnchor.timelineRange
      };
    } else
      C = {
        anchorKind: "committed_range",
        trackId: E.id,
        timelineRange: p.targetAnchor.timelineRange
      };
    const R = o.find(
      (S) => S.takeId === p.candidateRef.takeId && S.batchId === p.candidateRef.batchId && S.variantId === p.candidateRef.variantId
    ) ?? o.find(
      (S) => S.takeId === p.candidateRef.takeId && S.batchId === p.candidateRef.batchId
    ) ?? o.find((S) => S.takeId === p.candidateRef.takeId), O = ga(
      R,
      p.candidateRef.batchId,
      p.candidateRef.variantId,
      p.candidateRef.takeId
    );
    return O.ok ? { ok: !0, proposal: ma.parse({
      bridgeProtocolVersion: wt,
      coreSchemaVersion: Ee,
      actor: p.actor,
      applyMode: p.applyMode,
      projectId: p.projectId,
      expectedProjectRevision: p.expectedRevision,
      targetAnchor: C,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: p.candidateRef.batchId,
        variantId: O.variantId,
        takeId: p.candidateRef.takeId
      },
      reason: p.reason
    }), committed: !1 } : O;
  }
  const s = Qa.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((y) => y.message).join("; ")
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
  const l = ha(t, d.targetTrackId);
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
    (y) => y.takeId === d.takeId && y.batchId === d.batchId && y.variantId === d.variantId
  ) : void 0) ?? o.find((y) => y.takeId === d.takeId && y.batchId === d.batchId) ?? o.find((y) => y.takeId === d.takeId), h = ga(
    u,
    d.batchId,
    d.variantId,
    d.takeId
  );
  if (!h.ok)
    return h;
  const m = (d.clipName ? l.clips.find((y) => y.name === d.clipName) : void 0) ?? (h.entry.ownerClipId ? l.clips.find((y) => y.id === h.entry.ownerClipId) : void 0) ?? (h.entry.batchTargetClipId ? l.clips.find((y) => y.id === h.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((y) => y.id === t.selectedClipId) : void 0) ?? l.clips[0], g = m ? {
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
          fe(
            h.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: ma.parse({
    bridgeProtocolVersion: wt,
    coreSchemaVersion: Ee,
    actor: i,
    applyMode: c,
    projectId: t.id,
    expectedProjectRevision: d.expectedRevision,
    targetAnchor: g,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: d.batchId,
      variantId: h.variantId,
      takeId: d.takeId
    },
    reason: d.reason
  }), committed: !1 };
}
function Zi(e, t, a, o, r) {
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
function Zd(e, t) {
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
  const o = Ja.safeParse(t);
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
function Vd(e, t) {
  return Zi(
    t,
    e,
    eo,
    "ovs_github_sync_action"
  );
}
const Vi = I({
  schemaVersion: k(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: A().default(!0),
  includeMarkers: A().default(!0),
  prettyPrint: A().default(!0)
}), Gi = I({
  version: k(["1.10", "1.11"]).default("1.10"),
  targetApp: k(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: k(["relative", "absolute"]).default("relative"),
  includeSubtitles: A().default(!0)
}), Ki = I({
  container: k(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: k(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: k(["aac", "pcm_s16le"]).default("aac"),
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive(),
  bitrateKbps: f().int().positive().default(18e3),
  pixelFormat: k(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: n().min(1)
}), Hi = k(["otio", "fcpxml", "local-render"]), zi = I({
  id: n().min(1),
  projectId: n().min(1),
  projectRevision: U,
  format: Hi,
  range: ne.optional(),
  otio: Vi.optional(),
  fcpxml: Gi.optional(),
  localRender: Ki.optional(),
  createdAt: n().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: W.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: W.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: W.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), ji = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, qi = k([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), Wi = k(["16:9", "9:16", "1:1"]), Yi = Ne([
  $(-14),
  $(-16)
]), Xi = k([
  "auto_progressive",
  "builtin_baseline_only"
]), Qi = I({
  shotIndex: f().int().nonnegative(),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  framing: Za,
  cameraMotion: qi,
  visualSummary: n().min(1),
  voiceoverLine: n().optional(),
  onScreenText: n().optional(),
  cutOnBeat: A()
}), Ji = I({
  id: n().min(1),
  sourceVideoUri: n().min(1),
  durationSec: f().finite().positive(),
  fps: f().finite().positive().min(Ve).max(tt),
  aspectRatio: Wi,
  estimatedBpm: f().finite().positive(),
  dominantPaletteHex: b(
    n().regex(
      ji,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: n().min(1),
  shots: b(Qi)
}), es = I({
  breakdownId: n().min(1),
  targetBrandName: n().min(1),
  targetAssetIds: b(n().min(1)),
  targetVoiceProfileId: n().min(1),
  targetLufs: Yi,
  executionMode: Xi
}), qe = k([
  "ask_before_generating",
  "generate_without_asking"
]), ts = k([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), as = k([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), os = k([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), ns = I({
  optionId: n().min(1),
  labelZh: n().min(1),
  recommended: A().optional(),
  actionType: os,
  payload: ee(n(), he()).optional()
}), Q = I({
  decisionId: n().min(1),
  triggerKind: as,
  pausedNodeId: n().min(1),
  contextSummaryZh: n().min(1),
  questionZh: n().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: b(ns).min(1),
  allowFreeformReply: A(),
  orcaNativeNeedsYouSync: A(),
  planId: n().min(1).optional(),
  conflictId: n().min(1).optional(),
  createdAtIso: n().min(1).optional()
}), is = k(["daily", "weekly", "monthly"]), ss = I({
  runCostCapUsd: f().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: f().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: f().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: is.default("monthly"),
  maxRetriesPerStep: f().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: $(!0).default(!0)
}).strict(), be = ss.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: W.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: W.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), st = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), rs = k([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Se = I({
  stepId: n().min(1),
  labelZh: n().min(1),
  targetClipIds: b(n().min(1)),
  routeTier: ts,
  providerId: n().min(1),
  cacheHit: A(),
  inputFingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: f().finite().min(0),
  estimatedDurationSec: f().finite().min(0),
  reversible: A(),
  enabledByUser: A(),
  priceUnknown: A().optional(),
  offlineUnavailable: A().optional(),
  unitPriceLabelZh: n().min(1).optional(),
  assetLockIds: b(n().min(1)).optional(),
  seedAnchor: f().int().optional()
}), Je = I({
  planId: n().min(1),
  projectPath: n().min(1),
  baseRevision: U,
  permissionMode: qe,
  steps: b(Se),
  totalEstimatedCostUsd: f().finite().min(0),
  savedByCacheAndLocalUsd: f().finite().min(0),
  projectSpentSoFarUsd: f().finite().min(0),
  requiresManualApproval: A(),
  pauseReason: rs.optional()
}), ao = k([
  "human_manual",
  "auto_within_budget_cap"
]), oo = I({
  entryId: n().min(1),
  planId: n().min(1),
  stepId: n().min(1),
  providerId: n().min(1),
  estimatedCostUsd: f().finite().min(0),
  actualCostUsd: f().finite().min(0).nullable(),
  approvedBy: ao,
  createdAtIso: n().min(1)
}), no = I({
  stepId: n().min(1),
  targetClipIds: b(n().min(1)),
  fingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: n().min(1),
  outputUri: n().min(1),
  assetLockIds: b(n().min(1)),
  seedAnchor: f().int().nullable(),
  savedBaselineCostUsd: f().finite().min(0),
  cachedAtIso: n().min(1)
}), io = I({
  tokenId: n().min(1),
  planId: n().min(1),
  projectId: n().min(1),
  baseRevision: U,
  approvedStepIds: b(n().min(1)),
  approvedStepLimits: ee(n().min(1), f().finite().min(0)),
  maxApprovedCostUsd: f().finite().min(0),
  approvedBy: ao,
  issuedAtIso: n().min(1),
  expiresAt: n().min(1),
  signature: n().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), ds = 900 * 1e3, cs = 5e3, ls = 1e-12;
function us() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  }
  return oe(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const ms = us();
let Ia = 0;
const Ue = /* @__PURE__ */ new Map();
function so(e) {
  return Go(
    ms,
    It(e)
  );
}
function ps(e) {
  if (Ue.size >= cs) {
    const t = Ue.keys().next().value;
    t !== void 0 && Ue.delete(t);
  }
  Ue.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function fs(e, t) {
  if (!e) return;
  const a = Ue.get(e);
  if (a)
    for (const [o, r] of a.activeRetryLeases.entries())
      r === t && a.activeRetryLeases.delete(o);
}
function Ft(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Ft(t);
  else
    for (const t of Object.keys(e))
      Ft(e[t]);
  return e;
}
function Ae(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Re(e, t = "usd") {
  if (!Ae(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function B(e, t = "usd") {
  const a = Re(e, t);
  return Number(a.toFixed(6));
}
function J(e, t) {
  return !Ae(e) || !Ae(t) ? !0 : e > t + ls;
}
function hs(e) {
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
  return oe(It(o));
}
function at(e) {
  const t = Re(e, "usd");
  return Math.round(t * 100) / 100;
}
function _t(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const a of e) {
    const o = a.actualCostUsd ?? a.estimatedCostUsd;
    t += Re(o, `costLedger[${a.entryId}]`);
  }
  return B(t, "projectSpentUsd");
}
const gs = k([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), ro = I({
  stepId: n().min(1),
  kind: gs,
  labelZh: n().min(1),
  targetClipIds: b(n().min(1)).default([]),
  prompt: n().default(""),
  assetLockIds: b(n().min(1)).default([]),
  seedAnchor: f().int().nullable().optional(),
  clipDurationSec: f().finite().min(0).default(5),
  upstreamAudioHash: n().optional(),
  params: ee(n(), he()).optional(),
  externalProviderId: n().min(1).optional(),
  externalUnitPriceUsd: f().finite().min(0).nullable().optional(),
  externalHealthy: A().optional(),
  baselinePaidCostUsd: f().finite().min(0).optional(),
  estimatedDurationSec: f().finite().min(0).optional(),
  reversible: A().optional(),
  enabledByUser: A().optional()
}), Is = I({
  planId: n().min(1).optional(),
  projectPath: n().min(1).default("project.ovs.json"),
  steps: b(ro).min(1),
  offlineMode: A().optional(),
  permissionMode: qe.optional(),
  budgetGuard: be.optional(),
  pausedNodeId: n().min(1).optional(),
  orcaNativeNeedsYouSync: A().optional(),
  timestampIso: n().min(1).optional()
}), _s = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function gt(e, t = {}) {
  const a = t.budgetGuard ?? st, o = t.pausedNodeId ?? e.steps.find((g) => g.routeTier === "external_paid_hero" || !g.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((g) => g.priceUnknown), s = e.steps.some((g) => g.offlineUnavailable), d = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return Q.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: o,
      contextSummaryZh: `检测到不可逆编辑步骤（涉及 ${e.steps.filter((g) => !g.reversible).length} 项操作），执行前需你确认以防误删。`,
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
    const g = at(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = at(
      Math.max(a.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return Q.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: o,
      contextSummaryZh: `本次预估 $${e.totalEstimatedCostUsd.toFixed(2)}（项目累计 $${g.toFixed(2)}）超出上限（单次 $${a.runCostCapUsd.toFixed(2)} / 项目 $${a.projectCostCapUsd.toFixed(2)}），已自动切回“生成前先询问”并保留已完成步骤。`,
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
  const i = e.steps.filter((g) => g.cacheHit).length, c = e.steps.filter(
    (g) => g.routeTier === "local_zero_cost" && !g.cacheHit
  ).length, l = e.steps.filter(
    (g) => g.routeTier === "external_paid_hero" && g.enabledByUser
  ).length, u = [
    `共 ${e.steps.length} 步`,
    ...i > 0 ? [`缓存复用 ${i} 步 ($0.00)`] : [],
    ...c > 0 ? [`本地零成本 ${c} 步 ($0.00)`] : [],
    ...l > 0 ? [
      r ? `外部按量计费 ${l} 步（单价未知，禁止静默自动执行）` : s ? `外部精修 ${l} 步当前离线不可用` : `外部精修 ${l} 步预估 $${e.totalEstimatedCostUsd.toFixed(2)}`
    ] : [],
    ...e.savedByCacheAndLocalUsd > 0 ? [`本次已省 $${e.savedByCacheAndLocalUsd.toFixed(2)}`] : []
  ], h = s ? "全部降级本地 $0.00（推荐）" : r ? "确认按外部单价执行（推荐）" : `确认生成 $${e.totalEstimatedCostUsd.toFixed(2)}（推荐）`, m = s ? [
    {
      optionId: "opt_downgrade_local",
      labelZh: h,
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
      labelZh: h,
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
  return Q.parse({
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
function Ss(e, t) {
  const a = Date.now(), o = Is.parse(t), r = o.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = be.parse(
    o.budgetGuard ?? e.budgetGuard ?? st
  ), d = _t(e.costLedger), i = B(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const S of c)
    l.set(S.fingerprintSha256, S);
  const u = Date.now(), h = [];
  let m = 0, g = 0;
  for (const S of o.steps) {
    const w = hs({
      normalizedPrompt: S.prompt,
      assetLockIds: S.assetLockIds,
      seedAnchor: S.seedAnchor ?? null,
      clipDurationSec: S.clipDurationSec,
      upstreamAudioHash: S.upstreamAudioHash,
      params: S.params
    }), D = l.get(w), te = S.reversible ?? S.kind !== "destructive_edit", Z = S.enabledByUser ?? !0, ke = S.estimatedDurationSec ?? Math.max(1, S.clipDurationSec * 0.6);
    if (D && S.kind !== "destructive_edit") {
      const We = D.savedBaselineCostUsd > 0 ? D.savedBaselineCostUsd : S.baselinePaidCostUsd ?? S.externalUnitPriceUsd ?? 0.35;
      g += We, h.push(
        Se.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds.length > 0 ? S.targetClipIds : D.targetClipIds,
          routeTier: "cached_reuse",
          providerId: D.providerId,
          cacheHit: !0,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: Z,
          assetLockIds: S.assetLockIds.length > 0 ? S.assetLockIds : D.assetLockIds,
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : D.seedAnchor !== null ? { seedAnchor: D.seedAnchor } : {}
        })
      );
      continue;
    }
    if (_s.has(S.kind)) {
      const We = S.baselinePaidCostUsd ?? 0.15;
      g += We, h.push(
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
      h.push(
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
    const ge = S.externalProviderId ?? "mcp.external.hero-video", Ie = !!o.offlineMode || S.externalHealthy === !1, $e = !Ie && (S.externalUnitPriceUsd === void 0 || S.externalUnitPriceUsd === null), rt = Ie || $e ? 0 : B(S.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    Z && !Ie && (m = B(
      m + rt,
      "totalEstimatedCostUsd"
    )), h.push(
      Se.parse({
        stepId: S.stepId,
        labelZh: S.labelZh,
        targetClipIds: S.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: ge,
        cacheHit: !1,
        inputFingerprintSha256: w,
        estimatedCostUsd: rt,
        estimatedDurationSec: ke,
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
        ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
        ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - u;
  m = B(
    m,
    "totalEstimatedCostUsd"
  ), g = at(g);
  const y = h.some((S) => S.enabledByUser && !S.reversible), v = h.some(
    (S) => S.enabledByUser && !!S.priceUnknown
  ), T = h.some(
    (S) => S.enabledByUser && !!S.offlineUnavailable
  ), N = h.some(
    (S) => S.enabledByUser && S.routeTier === "external_paid_hero"
  ), p = J(m, s.runCostCapUsd) || J(
    d + m,
    s.projectCostCapUsd
  ) || J(
    i + m,
    s.cycleCostCapUsd
  );
  let E = !1, C;
  y ? (E = !0, C = "DESTRUCTIVE_STEP") : p ? (E = !0, C = "BUDGET_CAP_EXCEEDED") : v || T ? (E = !0, C = "ASK_MODE_DEFAULT") : !N && m === 0 ? (E = !1, C = void 0) : r === "ask_before_generating" ? (E = !0, C = "ASK_MODE_DEFAULT") : (E = !1, C = void 0);
  const R = o.planId ?? `plan_${oe(`${e.id}:${e.revision}:${h.map((S) => S.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, O = Je.parse({
    planId: R,
    projectPath: o.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: h,
    totalEstimatedCostUsd: m,
    savedByCacheAndLocalUsd: g,
    projectSpentSoFarUsd: d,
    requiresManualApproval: E,
    ...C ? { pauseReason: C } : {}
  }), x = E ? gt(O, {
    pausedNodeId: o.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: o.orcaNativeNeedsYouSync,
    createdAtIso: o.timestampIso
  }) : null;
  return {
    proposal: O,
    needsMeCard: x,
    elapsedMs: Date.now() - a,
    fingerprintDiffMs: _
  };
}
const bs = I({
  plan: Je,
  action: k(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: ee(
    n().min(1),
    I({
      enabledByUser: A().optional(),
      downgradeToLocal: A().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: f().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  replanSteps: b(ro).optional(),
  tokenTtlMs: f().int().min(1).max(36e5).optional(),
  timestampIso: n().min(1).optional()
});
function Gd(e, t) {
  const a = bs.parse(t), o = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== a.plan.baseRevision) {
    let S, w;
    if (a.replanSteps && a.replanSteps.length > 0) {
      const D = Ss(e, {
        projectPath: a.plan.projectPath,
        steps: a.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: o
      });
      S = D.proposal, w = D.needsMeCard ?? gt(S, { createdAtIso: o });
    } else
      S = Je.parse({
        ...a.plan,
        planId: `${a.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: _t(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), w = gt(S, {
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
  const r = be.parse(
    e.budgetGuard ?? st
  );
  let s;
  if (a.action === "raise_cap") {
    const S = a.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, a.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, w = a.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      S,
      Math.ceil((a.plan.projectSpentSoFarUsd + S) * 100) / 100
    ), D = a.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      w,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, a.plan.projectSpentSoFarUsd) + S) * 100
      ) / 100
    );
    s = be.parse({
      ...r,
      runCostCapUsd: S,
      projectCostCapUsd: w,
      cycleCostCapUsd: D,
      autoFallbackToAskOnCap: !0
    });
  }
  const d = s ?? r;
  let i = 0, c = 0;
  const l = a.plan.steps.map((S) => {
    const w = a.stepOverrides?.[S.stepId], D = a.action === "downgrade_local" || !!w?.downgradeToLocal, te = w?.enabledByUser ?? S.enabledByUser, Z = Re(
      S.estimatedCostUsd,
      `step[${S.stepId}].estimatedCostUsd`
    );
    return D && S.routeTier === "external_paid_hero" ? (c += Z, Se.parse({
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
  const u = _t(e.costLedger), h = B(
    Math.max(e.cycleSpentUsd ?? 0, u),
    "cycleSpentUsd"
  ), m = B(
    u + i,
    "projectedTotal"
  ), g = B(
    h + i,
    "projectedCycleTotal"
  );
  if (J(i, d.runCostCapUsd) || J(m, d.projectCostCapUsd) || J(g, d.cycleCostCapUsd)) {
    const S = Je.parse({
      ...a.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: at(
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
      needsMeCard: gt(S, {
        budgetGuard: d,
        createdAtIso: o
      })
    };
  }
  const _ = Je.parse({
    ...a.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: at(
      a.plan.savedByCacheAndLocalUsd + c
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), y = _.steps.filter((S) => S.enabledByUser), v = y.map((S) => S.stepId), T = {};
  for (const S of y)
    T[S.stepId] = S.routeTier === "external_paid_hero" ? S.estimatedCostUsd : 0;
  Ia += 1;
  const N = Number.isFinite(Date.parse(o)) ? Date.parse(o) : Date.now(), p = a.tokenTtlMs ?? ds, E = new Date(N + p).toISOString(), R = {
    tokenId: `apv_${oe(`${e.id}:${_.planId}:${_.baseRevision}:${v.join(",")}:${o}:${Ia}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: v,
    approvedStepLimits: T,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: o,
    expiresAt: E
  }, O = so(R), x = Ft(
    io.parse({
      ...R,
      signature: O
    })
  );
  return ps(x), {
    ok: !0,
    approvedPlan: _,
    approvalToken: x,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function ct(e, t, a, o) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${a}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: Q.parse({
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
function vs(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const a = io.safeParse(e);
  if (!a.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const o = a.data, r = Ue.get(o.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...d } = o, i = so(d);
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
  if (u === void 0 || J(t.stepEstimatedCostUsd, u))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(u ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (J(
    t.runSpentSoFarUsd + t.stepEstimatedCostUsd,
    r.token.maxApprovedCostUsd
  ))
    return {
      valid: !1,
      reasonZh: `累计费用超出令牌总授权上限 $${r.token.maxApprovedCostUsd.toFixed(2)}`
    };
  if (r.consumedSteps.has(t.stepId)) {
    const h = r.activeRetryLeases.get(t.stepId);
    if (!t.retryLeaseId || h !== t.retryLeaseId)
      return {
        valid: !1,
        reasonZh: "审批令牌已被消费使用，禁止重放（ANTI_REPLAY）"
      };
  }
  return { valid: !0, record: r };
}
function ks(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), a = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", o = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = be.safeParse(e.budgetGuard);
  if (!r.success)
    return ct(
      a,
      o,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, d = Se.safeParse(e.step);
  if (!d.success)
    return ct(
      a,
      o,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = d.data;
  if (!Ae(e.runSpentSoFarUsd) || !Ae(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Ae(e.cycleSpentSoFarUsd))
    return ct(
      a,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return ct(
      a,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const c = qe.safeParse(
    e.permissionMode
  ), l = c.success ? c.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const u = vs(e.approvalToken, {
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
      needsMeCard: Q.parse({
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
      needsMeCard: Q.parse({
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
      needsMeCard: Q.parse({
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
  const h = e.runSpentSoFarUsd + i.estimatedCostUsd, m = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (J(h, s.runCostCapUsd) || J(m, s.projectCostCapUsd) || J(_, s.cycleCostCapUsd)) {
    const y = Math.ceil(
      Math.max(s.runCostCapUsd + 1, h + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${h.toFixed(2)}（项目累计 $${m.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: Q.parse({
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
            labelZh: `提高本次上限至 $${y.toFixed(2)} 并继续`,
            actionType: "raise_cap",
            payload: { runCostCapUsd: y }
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
async function Kd(e, t, a) {
  const o = a.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = be.parse(
    e.budgetGuard ?? st
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const d = _t(e.costLedger), i = B(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = [], l = [], u = [], h = [];
  let m = 0;
  const g = `lease_${oe(`${e.id}:${t.planId}:${o()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), c.push(_.stepId);
        continue;
      }
      let y = 0;
      for (; ; ) {
        const v = ks({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: m,
          projectSpentSoFarUsd: d,
          cycleSpentSoFarUsd: i,
          stepRetryCount: y,
          approvalToken: a.approvalToken,
          nowIso: o(),
          retryLeaseId: g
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
            newCacheEntries: h,
            nextPermissionMode: s,
            needsMeCard: v.needsMeCard,
            totalRunSpentUsd: B(m, "totalRunSpentUsd")
          };
        const T = await a.executeStep(_, y);
        if (T.ok) {
          const N = o(), p = T.actualCostUsd !== void 0 ? T.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Ae(p))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(p)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: h,
              nextPermissionMode: s,
              needsMeCard: Q.parse({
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
          const E = _.routeTier === "external_paid_hero" ? B(p, "actualCostUsd") : 0, C = B(
            m + E,
            "runSpentUsd"
          ), R = B(
            d + C,
            "projectSpentUsd"
          );
          u.push(
            oo.parse({
              entryId: `led_${oe(`${t.planId}:${_.stepId}:${N}:${u.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: E,
              approvedBy: v.approvedBy,
              createdAtIso: N
            })
          ), h.push(
            no.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: T.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: E > 0 ? E : 0.35,
              cachedAtIso: N
            })
          ), c.push(_.stepId), m = C;
          const O = B(
            i + m,
            "cycleSpentUsd"
          );
          if (J(m, r.runCostCapUsd) || J(R, r.projectCostCapUsd) || J(O, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const x = Math.ceil(
              Math.max(r.runCostCapUsd + 1, m + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${E.toFixed(2)} 使本次累计达 $${m.toFixed(2)}（项目累计 $${R.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: h,
              nextPermissionMode: s,
              needsMeCard: Q.parse({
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
                    labelZh: `提高本次上限至 $${x.toFixed(2)} 并继续`,
                    actionType: "raise_cap",
                    payload: { runCostCapUsd: x }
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
        if (y += 1, _.routeTier !== "external_paid_hero" && y > r.maxRetriesPerStep) {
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
            newCacheEntries: h,
            nextPermissionMode: s,
            needsMeCard: Q.parse({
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
      newCacheEntries: h,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: B(m, "totalRunSpentUsd")
    };
  } finally {
    fs(
      a.approvalToken?.tokenId,
      g
    );
  }
}
function Cs(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function Nt(e, t, a, o) {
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
    tone: Cs(l)
  });
}
function Hd(e) {
  const t = be.parse(
    e.budgetGuard ?? st
  ), a = e.runSpentUsd ?? 0, o = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, o), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: Nt("run", t.runCostCapUsd, a, s),
    project: Nt(
      "project",
      t.projectCostCapUsd,
      o,
      s
    ),
    cycle: Nt("cycle", t.cycleCostCapUsd, r, s)
  });
}
const ys = k([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Ts = k([
  "manual_only",
  "authorized_bot_auto"
]), As = k([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Rs = I({
  trackId: n().min(1),
  clipId: n().min(1),
  paramGroup: As
}), co = I({
  avSyncAndBeatScore: f().finite().min(0).max(100),
  assetConsistencyScore: f().finite().min(0).max(100),
  broadcastAudioScore: f().finite().min(0).max(100),
  narrativeIntegrityScore: f().finite().min(0).max(100),
  weightedTotal: f().finite().min(0).max(100),
  hardViolations: b(n().min(1))
}), xs = k([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), St = I({
  candidateId: n().min(1),
  origin: xs,
  authorBotIds: b(n().min(1)).min(1),
  hasDestructiveDelete: A(),
  hasNarrativeRewrite: A().optional(),
  score: co,
  summaryZh: n().min(1),
  patchPayload: re
}), Ct = I({
  mode: Ts.default("manual_only"),
  allowedArbiterBotIds: b(n().min(1)).default([]),
  minOutcomeScore: f().finite().min(0).max(100).default(85),
  minLeadMargin: f().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: $(!0).default(!0),
  requireZeroHardViolations: $(!0).default(!0)
}), Ut = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Es = Ne([
  $("human_manual"),
  n().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), lo = I({
  auditId: n().min(1),
  conflictId: n().min(1),
  resolvedBy: Es,
  conflictingActors: b(n().min(1)),
  chosenCandidateId: n().min(1),
  scoreDeltaSummary: n().min(1),
  rationaleZh: n().min(1),
  preMergeSnapshotId: n().min(1),
  resolvedAtIso: n().min(1),
  appliedRevision: U.optional(),
  policySnapshot: Ct.optional()
}), uo = I({
  snapshotId: n().min(1),
  conflictId: n().min(1),
  auditId: n().min(1),
  capturedAtIso: n().min(1),
  baseRevision: U,
  tracks: b(Pa),
  nodeGraphs: b(wa),
  luts: b(qt),
  audioMixSpec: Yt.optional(),
  voiceProfiles: b(Wt).optional(),
  pendingBotPatches: b(re),
  rolledBackProposals: b(re)
}), Ns = k([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Ms = I({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mergedAtIso: n().min(1),
  reasonCode: $("CASCADING_CONFLICT")
}), Be = I({
  conflictId: n().min(1),
  domains: b(ys).min(1),
  baseRevision: U,
  status: Ns,
  touchedKeys: b(Rs),
  sourcePatches: b(re).min(1),
  candidates: b(St).min(1),
  recommendedCandidateId: n().min(1).nullable(),
  leadMargin: f().finite(),
  rationaleZh: n().min(1),
  failingQcItemsZh: b(n().min(1)).optional(),
  cascadingConflict: A().optional(),
  cascadingEvents: b(Ms).optional(),
  createdAtIso: n().min(1),
  updatedAtIso: n().min(1),
  resolvedAuditId: n().min(1).optional()
});
function Lt(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((a) => Lt(a));
  const t = {};
  for (const [a, o] of Object.entries(e))
    t[a] = Lt(o);
  return t;
}
function Os(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : Lt(e);
}
function ie(e) {
  return Os(e);
}
class zd {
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
const j = f().finite().int().nonnegative(), ve = f().finite().int().positive(), $s = k(["select", "blade"]), Ps = k([
  "video",
  "take",
  "audio",
  "subtitle"
]);
I({
  activeTool: $s,
  snappingEnabled: A(),
  snapTolerancePx: f().finite().positive(),
  zoomPxPerSec: f().finite().positive(),
  playheadFrame: j,
  selectedClipIds: b(n().min(1)),
  hoveredBladeFrame: j.nullable(),
  activeSnapGuideFrame: j.nullable(),
  inlineEditingSubtitleId: n().min(1).nullable()
}).strict();
const ws = I({
  op: $("split_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  atFrame: j
}).strict(), Ds = I({
  op: $("move_clip"),
  clipId: n().min(1),
  targetTrackId: n().min(1),
  newStartFrame: j
}).strict(), Fs = I({
  op: $("trim_clip"),
  clipId: n().min(1),
  edge: k(["in", "out"]),
  newFrame: j
}).strict(), Us = I({
  op: $("ripple_delete_clip"),
  trackId: n().min(1),
  clipId: n().min(1)
}).strict(), Ls = I({
  op: $("insert_clip"),
  trackId: n().min(1),
  mediaAssetId: n().min(1),
  atFrame: j,
  durationFrames: ve,
  mode: k(["insert", "append"])
}).strict(), Bs = I({
  op: $("close_gaps"),
  trackId: n().min(1)
}).strict(), Zs = I({
  op: $("snap_to_beats"),
  trackId: n().min(1),
  clipIds: b(n().min(1)).optional(),
  beatKind: k(["downbeat", "all"]).optional()
}).strict(), Vs = I({
  op: $("upsert_subtitle_cue"),
  cueId: n().min(1).optional(),
  startFrame: j,
  endFrame: ve,
  text: n().trim().min(1)
}).strict(), Gs = I({
  op: $("toggle_track"),
  trackId: n().min(1),
  flag: k(["solo", "mute", "locked"]),
  value: A()
}).strict(), Ks = je("op", [
  ws,
  Ds,
  Fs,
  Us,
  Ls,
  Bs,
  Zs,
  Vs,
  Gs
]), mo = Ks.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: W.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Hs = I({
  clipId: n().min(1),
  label: n().min(1),
  mediaAssetId: n().min(1),
  startFrame: j,
  endFrame: ve,
  sourceInFrame: j,
  sourceOutFrame: ve
}).strict(), zs = I({
  trackId: n().min(1),
  kind: Ps,
  name: n().min(1),
  solo: A(),
  mute: A(),
  locked: A(),
  clips: b(Hs)
}).strict(), js = I({
  cueId: n().min(1),
  startFrame: j,
  endFrame: ve,
  text: n().min(1)
}).strict(), qs = I({
  frame: j,
  kind: k(["downbeat", "beat"]),
  strength: f().finite().min(0).max(1)
}).strict(), Ws = I({
  mediaAssetId: n().min(1),
  label: n().min(1),
  kind: k(["video", "image", "audio"]),
  durationFrames: ve
}).strict(), Ys = I({
  trackId: n().min(1),
  startFrame: j,
  endFrame: ve
}).strict(), Xs = I({
  projectPath: n().min(1).nullable(),
  revision: U,
  fps: f().finite().positive(),
  durationFrames: ve,
  playheadFrame: j,
  selectedClipIds: b(n().min(1)),
  tracks: b(zs),
  subtitles: b(js),
  beatMarkers: b(qs),
  availableMedia: b(Ws),
  gapsDetected: b(Ys)
}).strict();
I({
  projectPath: n().min(1).nullable().optional()
}).strict();
const Qs = I({
  projectPath: n().min(1).optional(),
  expectedRevision: U,
  botId: n().min(1),
  role: kt,
  mode: $("propose_only"),
  targetAnchor: it,
  actionBubbleZh: n().trim().min(1),
  operations: b(mo).min(1),
  nowIso: n().min(1).optional()
}).strict(), Js = I({
  valid: A(),
  gapCount: j,
  overlapCount: j,
  outOfBoundsCount: j
}).strict(), po = I({
  proposalId: n().min(1),
  expectedRevision: U,
  botId: n().min(1),
  role: kt,
  mode: $("propose_only"),
  targetAnchor: it,
  actionBubbleZh: n().min(1),
  operations: b(mo).min(1),
  requiresNeedsMe: A(),
  needsMeDecisionId: n().min(1).optional(),
  appliedToMainTrack: $(!1),
  selfQc: Js,
  createdAtIso: n().min(1)
}).strict(), fo = k([
  "fal",
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
k([
  "image",
  "video",
  "motion_graphic"
]);
const er = k(["image", "video"]), ho = k(["single", "multi_model"]), go = k([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), Io = k([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
I({
  providerId: fo,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: go,
  encryptedBlobBase64: n().min(1),
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: Io
}).strict();
I({
  providerId: fo,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: go,
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: Io
}).strict();
const _o = k([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), tr = /^[a-z0-9-]+\/[a-z0-9._/-]+$/;
function ar(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || !tr.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const a of t)
    if (a.length === 0 || a === "." || a === ".." || a.startsWith(".") || a.endsWith("."))
      return !1;
  return !0;
}
const yt = n().refine(
  ar,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), Tt = I({
  modelId: yt,
  displayName: n().trim().min(1).max(120),
  modality: er,
  isCustomEndpoint: A(),
  supportsImageToVideo: A(),
  estimatedUnitCostUsd: f().finite().min(0).max(100).nullable(),
  typicalLatencySec: f().finite().positive().max(600),
  strengthTags: b(_o).min(1)
}).strict(), Jt = I({
  localMotionGraphicAlwaysOn: $(!0).default(!0),
  preferMotionGraphicForGraphics: A().default(!0),
  enabledModelIds: b(yt).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: b(Tt).default([]),
  defaultDispatchMode: ho.default("single"),
  maxConcurrentCompareModels: f().int().min(1).max(3).default(2)
}).strict(), So = k([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), or = k([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Ce = I({
  shotId: n().min(1),
  shotSemanticClass: So,
  chosenChannel: or,
  selectedModelIds: b(yt),
  estimatedCostUsd: f().finite().min(0),
  rationaleZh: n().min(1)
}).strict(), nr = k([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
I({
  jobId: n().min(1),
  endpointId: yt,
  requestId: n().min(1),
  status: nr,
  queuePosition: f().int().min(0).optional(),
  statusUrl: n().min(1),
  responseUrl: n().min(1),
  cancelUrl: n().min(1),
  downloadedLocalPath: n().min(1).optional()
}).strict();
const bo = Object.freeze(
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
      Tt.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), ir = Object.freeze(
  Jt.parse({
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
function sr(e = [], t = bo) {
  const a = /* @__PURE__ */ new Map();
  for (const o of t)
    a.set(o.modelId, o);
  for (const o of e)
    a.set(o.modelId, Tt.parse(o));
  return Array.from(a.values());
}
const At = k([
  "orca-plugin",
  "desktop-standalone"
]), _a = I({
  carrierMode: At,
  embedBotChat: A(),
  showPluginConfigSidebar: A(),
  canJumpToOrcaGroup: A()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: W.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: W.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function jd(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? _a.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : _a.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const rr = k([
  "orca_real_bot",
  "builtin_local_perspective"
]), vo = k([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), dr = I({
  hasVideoStudioMcp: A(),
  installedOvsSkills: b(n().min(1)),
  soulCapabilityTag: A(),
  explicitProjectBinding: A()
}).strict(), ko = I({
  name: n().min(1).optional(),
  on: n().min(1).optional()
}).strict(), Co = I({
  botId: n().min(1),
  displayName: n().min(1),
  agent: n().min(1),
  origin: rr,
  linkState: vo,
  paused: A(),
  isDefaultLead: A(),
  specialtySummary: n().min(1),
  signals: dr,
  hostLabel: n().min(1).optional(),
  isRemoteHost: A().optional(),
  server: ko.optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict(), cr = I({
  proposalId: n().min(1),
  titleZh: n().min(1),
  authorBotName: n().min(1),
  status: k(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: n().min(1)
}).strict(), qd = I({
  activeProjectPath: n().min(1).nullable(),
  editorOpen: A(),
  mcpServerStatus: k(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: n().min(1).nullable(),
  defaultResponderBotId: n().min(1).nullable(),
  discoveredBots: b(Co),
  defaultPermissionMode: qe,
  defaultCostCapUsd: f().finite().min(0.1).max(100),
  recentProposals: b(cr)
}).strict(), lr = I({
  command: n().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  available: A(),
  unavailableReasonZh: n().min(1).optional()
}).strict(), ur = I({
  skillId: n().min(1),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  triggerPromptZh: n().min(1)
}).strict(), mr = I({
  serverId: n().min(1),
  labelZh: n().min(1),
  status: k(["ready", "offline", "setup_required"]),
  toolCount: f().int().min(0)
}).strict(), pr = I({
  harnessId: n().min(1),
  supportsMultimodalFiles: A(),
  slashCommands: b(lr),
  installedSkills: b(ur),
  mcpServers: b(mr),
  supportsThinkingStream: A(),
  supportsToolCallInspection: A(),
  supportsInterruptAndQueue: A(),
  supportsNativeSessionHandoff: A()
}).strict(), fr = k([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), hr = I({
  callId: n().min(1),
  toolName: n().min(1),
  argsPreview: n(),
  durationMs: f().finite().min(0),
  status: k(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: n()
}).strict(), gr = I({
  workerId: n().min(1),
  labelZh: n().min(1),
  status: k(["running", "done", "blocked"]),
  targetAnchor: n().min(1).optional()
}).strict(), Ir = I({
  artifactId: n().min(1),
  kind: k(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: n().min(1),
  uriOrPath: n().min(1)
}).strict(), yo = I({
  turnId: n().min(1),
  state: fr,
  thinkingSummary: n().optional(),
  toolCalls: b(hr),
  workerLinks: b(gr).optional(),
  artifactLinks: b(Ir).optional(),
  orcaChatId: n().min(1).optional()
}).strict(), ea = I({
  attachmentId: n().min(1),
  kind: k(["image", "video", "audio", "project", "file"]),
  filePath: n().min(1),
  displayName: n().min(1),
  mimeType: n().min(1).optional(),
  sizeBytes: f().int().min(0).optional()
}).strict(), To = k([
  "user",
  "bot",
  "system"
]), _r = I({
  messageId: n().min(1),
  senderType: To,
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: b(ea).optional(),
  slashCommand: n().min(1).optional(),
  mentions: b(n().min(1)),
  routedToBotIds: b(n().min(1)),
  sourceCarrier: At,
  turnTrace: yo.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1)
}).strict(), Sr = k([
  "orca_linked_group",
  "local_builtin_studio"
]), br = I({
  roomMode: Sr,
  defaultResponderBotId: n().min(1).nullable(),
  linkedBotIds: b(n().min(1)),
  messages: b(_r)
}).strict(), vr = Object.freeze([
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
function Ao(e) {
  for (const t of vr)
    if (t.test(e))
      return !0;
  return !1;
}
const kr = k([
  "orca_custom_editor",
  "desktop_app"
]), Wd = I({
  schemaVersion: $(1),
  activeProjectPath: n().min(1).nullable(),
  activeProjectRevision: U,
  carrier: kr,
  defaultResponderBotId: n().min(1).nullable(),
  linkedStudioBots: b(n().min(1)),
  permissionMode: qe,
  pendingNeedsMeIds: b(n().min(1)),
  updatedAtIso: n().min(1)
}).strict().superRefine((e, t) => {
  const a = (o, r) => {
    typeof o == "string" && Ao(o) && t.addIssue({
      code: W.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  a(e.activeProjectPath, ["activeProjectPath"]), a(e.defaultResponderBotId, ["defaultResponderBotId"]), a(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (o, r) => a(o, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (o, r) => a(o, ["pendingNeedsMeIds", r])
  );
}), Yd = I({
  status: Ba,
  orcaAppInstalled: A(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1),
  discoveredBots: b(Co),
  linkedCount: f().int().min(0),
  capableUnboundCount: f().int().min(0),
  unrelatedHiddenCount: f().int().min(0),
  probeDurationMs: f().finite().min(0)
}).strict(), Bt = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: Te["director-bot"].responsibilityZh,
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
    specialtySummary: Te["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: Te["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: Te["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function Sa(e) {
  const t = e && Bt.some((a) => a.botId === e) ? e : "director-bot";
  return Bt.map((a) => ({
    ...a,
    isDefaultLead: a.botId === t,
    signals: {
      ...a.signals,
      installedOvsSkills: [...a.signals.installedOvsSkills]
    }
  }));
}
function Xd(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Qd(e = [], t = [], a) {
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
    defaultResponderBotId: a && Bt.some((s) => s.botId === a) ? a : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function Jd(e) {
  const { roomMode: t, orcaConnected: a } = e, o = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && a && o > 0;
  return pr.parse({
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
function Cr(e) {
  const t = [], a = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let o;
  for (; (o = a.exec(e)) !== null; ) {
    const r = (o[1] ?? o[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function yr(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Tr(e) {
  const t = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), a = [], o = /(?:^|[\s,，;；(（])@([A-Za-z0-9_\u4e00-\u9fff][A-Za-z0-9._\-\u4e00-\u9fff]*)/g;
  let r;
  for (; (r = o.exec(t)) !== null; ) {
    const s = r[1]?.trim();
    s && !a.includes(s) && a.push(s);
  }
  return a;
}
function Ar(e, t) {
  const a = e.trim().toLowerCase();
  if (a)
    return t.find(
      (o) => o.botId.toLowerCase() === a || o.displayName.replace(/\s+/g, "").toLowerCase() === a
    );
}
function ec(e, t, a) {
  const o = a.content.trim(), r = Cr(o), s = yr(o);
  if (o.length === 0 && (!a.attachments || a.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const d = e.roomMode === "local_builtin_studio" && t.length === 0 ? Sa(e.defaultResponderBotId) : t, i = a.explicitMentions && a.explicitMentions.length > 0 ? Array.from(
    new Set(
      a.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Tr(o);
  if (i.length > 0) {
    const u = [], h = [], m = [], g = [];
    for (const _ of i) {
      const y = Ar(_, d);
      if (!y) {
        h.push(_);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (y.origin !== "orca_real_bot" || y.linkState !== "linked_ready" || !y.signals.hasVideoStudioMcp) {
          m.push(y.botId);
          continue;
        }
        if (y.paused) {
          g.push(y.botId);
          continue;
        }
      } else if (y.paused) {
        g.push(y.botId);
        continue;
      }
      u.includes(y.botId) || u.push(y.botId);
    }
    if (h.length > 0)
      return {
        ok: !1,
        statusCode: 400,
        code: "INVALID_MENTION_HANDLE",
        invalidHandles: h,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `未找到 @${h.join("、@")} 对应的成员，请从成员列表中点选有效对象。`
      };
    if (m.length > 0) {
      const _ = m.map((y) => {
        const v = d.find((T) => T.botId === y);
        return v ? v.displayName : y;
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
    if (g.length > 0) {
      const _ = g.map((y) => {
        const v = d.find((T) => T.botId === y);
        return v ? v.displayName : y;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: g,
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
    const h = d.find((m) => m.botId === u);
    return h ? h.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${h.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : h.origin !== "orca_real_bot" || h.linkState !== "linked_ready" || !h.signals.hasVideoStudioMcp ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${h.displayName}」缺少视频工具连接（video-studio MCP 未就绪），请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !0,
      statusCode: 200,
      roomMode: "orca_linked_group",
      mentions: [],
      routedToBotIds: [h.botId],
      defaultResponderBotId: h.botId,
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
  const c = d.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? d.filter((u) => u.origin === "builtin_local_perspective") : Sa(e.defaultResponderBotId), l = c.find((u) => u.botId === e.defaultResponderBotId) ?? c[0];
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
const Xe = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: Xe.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: Xe.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: Xe.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: Xe.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: Xe.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
I({
  messageId: n().min(1).optional(),
  senderType: To.default("bot"),
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: b(ea).optional(),
  mentions: b(n().min(1)).default([]),
  routedToBotIds: b(n().min(1)).default([]),
  sourceCarrier: At.default("orca-plugin"),
  turnTrace: yo.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1).optional()
}).strict();
I({
  content: n(),
  senderId: n().min(1).default("creator-local"),
  senderName: n().min(1).default("创作者"),
  explicitMentions: b(n().min(1)).optional(),
  attachments: b(ea).optional(),
  sourceCarrier: At.default("desktop-standalone"),
  createdAtIso: n().min(1).optional()
}).strict();
const Rr = I({
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive().min(Ve).max(tt),
  sampleRate: f().int().positive().default(48e3),
  colorSpace: k(["rec709", "srgb", "p3"]).default("rec709")
}), Oe = I({
  schemaVersion: $(Ee),
  id: n().min(1),
  name: n().min(1),
  revision: U,
  settings: Rr,
  tracks: b(Pa),
  nodeGraphs: b(wa),
  luts: b(qt),
  generationBatches: b(On),
  exportManifests: b(zi),
  playhead: H,
  selectedClipId: n().min(1).nullable().optional(),
  createdAt: n().min(1),
  updatedAt: n().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: b(Va).optional(),
  consistencyLocks: b(Ga).optional(),
  voiceProfiles: b(Wt).optional(),
  audioMixSpec: Yt.optional(),
  avSyncAnchors: b(La).optional(),
  referenceBreakdown: Ji.optional(),
  brandReplicationBrief: es.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: b(ti).optional(),
  botActions: b(ai).optional(),
  pendingBotPatches: b(re).optional(),
  orcaConnection: li.optional(),
  githubBinding: mi.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: Ct.optional(),
  conflictSessions: b(Be).optional(),
  conflictAuditLog: b(lo).optional(),
  conflictSnapshots: b(uo).optional(),
  rolledBackAuditIds: b(n().min(1)).optional(),
  permissionMode: qe.optional(),
  budgetGuard: be.optional(),
  costLedger: b(oo).optional(),
  stepFingerprintCache: b(no).optional(),
  pendingNeedsMeCards: b(Q).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: b(po).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Jt.optional(),
  cycleSpentUsd: f().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: b(n().min(1)).optional(),
  defaultResponderBotId: n().min(1).nullable().optional(),
  collaborationRoom: br.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: n().min(1).nullable().optional()
});
function tc(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", a = e.name ?? "Orca Product Launch — 15s Promo", o = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, d = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(o)), c = i * 4, l = i * 6, u = i * 5, h = c + l + u, m = Da(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), g = "graph_hero_grade", _ = {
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
        id: g,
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
              ...$n,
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
            nodeGraphId: g,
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
            nodeGraphId: g,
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
            nodeGraphId: g,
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
              M(h, o)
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
              M(h, o)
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
  return Oe.parse(_);
}
class Mt extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, a, o, r) {
    super(o), this.name = "BotPatchApplyError", this.statusCode = t, this.code = a, r !== void 0 && (this.trackId = r);
  }
}
function xr(e, t) {
  const a = [], o = /* @__PURE__ */ new Set(), r = (i) => {
    !i || o.has(i.id) || (o.add(i.id), a.push(i));
  }, s = Ro(e, t.trackId);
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
function ta(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ro(e, t) {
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
function xo(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, a) => t.timelineStart.value - a.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const a = e.clips[t - 1], o = e.clips[t], r = a.timelineStart.value + a.sourceRange.duration.value;
      o.timelineStart.value < r && (o.timelineStart = M(r, o.timelineStart.rate));
    }
  }
}
function Er(e, t, a) {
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
      s.activeTakeId = l.id, s.mediaRef = ta(l.mediaRef);
    }
  }
  const c = o.mediaRef;
  if (c && typeof c == "object") {
    const l = c, u = V(l.uri), h = l.kind;
    if (u && (h === "video" || h === "audio" || h === "image" || h === "generated" || h === "missing")) {
      const m = {
        uri: u,
        kind: h,
        ...V(l.mimeType) ? { mimeType: V(l.mimeType) } : {}
      };
      s.mediaRef = m;
    }
  } else {
    const l = V(o.mediaUri) ?? V(o.uri);
    if (l) {
      const u = o.mediaKind, h = u === "video" || u === "audio" || u === "image" || u === "generated" || u === "missing" ? u : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: h,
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
function Nr(e, t, a) {
  const o = t.payload, r = t.clipId ?? V(o.clipId), s = r ? e.clips.find((m) => m.id === r) : e.clips[0];
  if (!s)
    return;
  const d = G(o.durationFrames), i = G(o.durationSec) ?? G(o.newDurationSec), c = G(o.sourceStartFrames), l = G(o.sourceStartSec), u = G(o.timelineStartFrames), h = G(o.timelineStartSec);
  if (d !== void 0) {
    const m = Math.max(1, Math.round(d));
    s.sourceRange = F(
      s.sourceRange.startTime,
      M(m, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const m = fe(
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
    const m = fe(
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
  else if (h !== void 0 && h >= 0) {
    const m = fe(h, a);
    s.timelineStart = M(Math.max(0, m.value), a);
  }
  xo(e);
}
function Mr(e, t) {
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
          const u = He(l.time);
          d.push(Math.max(0, fe(u, a).value));
        }
  return [...new Set(d)].sort((i, c) => i - c);
}
function Or(e, t, a, o) {
  const r = e.settings.fps, s = Mr(e, a), d = G(a.payload.toleranceSec), i = G(a.payload.maxSnapFrames) ?? (d !== void 0 ? Math.max(1, Math.round(d * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((c, l) => c.timelineStart.value - l.timelineStart.value);
    for (let c = 1; c < t.clips.length; c += 1) {
      const l = t.clips[c - 1], u = t.clips[c];
      if (a.clipId && u.id !== a.clipId && l.id !== a.clipId)
        continue;
      const h = u.timelineStart.value;
      let m, g = Number.POSITIVE_INFINITY;
      for (const E of s) {
        const C = Math.abs(E - h);
        C < g && C <= i && (g = C, m = E);
      }
      if (m === void 0 || m === h)
        continue;
      const _ = l.timelineStart.value + 1, y = u.timelineStart.value + u.sourceRange.duration.value, v = y - 1, T = Math.max(_, Math.min(v, m));
      if (T < _ || T > v)
        continue;
      const N = T - l.timelineStart.value, p = y - T;
      N >= 1 && p >= 1 && (l.sourceRange = F(
        l.sourceRange.startTime,
        M(N, l.sourceRange.duration.rate)
      ), u.timelineStart = M(T, r), u.sourceRange = F(
        u.sourceRange.startTime,
        M(p, u.sourceRange.duration.rate)
      ));
    }
    xo(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: o,
    beatSnapCount: s.length
  };
}
function $r(e, t, a) {
  const o = e.settings.fps, r = a.payload, s = t.kind === "subtitle" ? t : e.tracks.find((C) => C.kind === "subtitle") ?? t, d = a.clipId ?? V(r.clipId), i = d ? s.clips.find((C) => C.id === d) : s.clips[0];
  if (!i)
    return;
  const c = V(r.cueId) ?? V(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = V(r.text);
  if (!l)
    return;
  const u = i.timelineStart.value, h = i.sourceRange.duration.value, m = u + h, g = G(r.startFrames) ?? (G(r.startSec) !== void 0 ? fe(G(r.startSec), o).value : u), _ = G(r.durationFrames) ?? (G(r.durationSec) !== void 0 ? fe(G(r.durationSec), o).value : G(r.endFrames) !== void 0 ? G(r.endFrames) - g : G(r.endSec) !== void 0 ? fe(G(r.endSec), o).value - g : Math.min(h, Math.max(1, Math.round(o * 2)))), y = Math.max(
    u,
    Math.min(m - 1, Math.round(g))
  ), v = Math.max(1, m - y), T = Math.max(1, Math.min(v, Math.round(_))), N = V(r.speaker), p = {
    id: c,
    range: F(
      M(y, o),
      M(T, o)
    ),
    text: l,
    ...N ? { speaker: N } : {}
  }, E = i.subtitleCues.findIndex((C) => C.id === c);
  E >= 0 ? i.subtitleCues[E] = p : i.subtitleCues.push(p);
}
function Pr(e, t, a, o) {
  const r = t.payload, s = t.clipId ?? V(r.clipId), d = s ? e.clips.find((c) => c.id === s) : e.clips[0], i = {
    ...ta(r),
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
function aa(e, t, a = {}) {
  const o = re.parse(t);
  if (o.mode !== "human_confirmed_apply")
    throw new Mt(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${o.patchId}' has mode '${o.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (o.expectedRevision !== e.revision)
    throw new Mt(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${o.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (o.timelineEdits && o.timelineEdits.length > 0)
    for (const i of o.timelineEdits) {
      const c = xr(
        e.tracks,
        i
      );
      for (const l of c)
        if (l.locked)
          throw new Mt(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = U.parse(e.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), d = ta(e);
  if (o.gradeParams) {
    const i = o.gradeParams, c = d.selectedClipId ? d.tracks.flatMap((u) => u.clips).find((u) => u.id === d.selectedClipId) : void 0, l = (c?.nodeGraphId ? d.nodeGraphs.find((u) => u.id === c.nodeGraphId) : void 0) ?? d.nodeGraphs[0];
    if (l) {
      const u = l.nodes.find((m) => m.kind === "color_grade");
      u && u.kind === "color_grade" && (i.exposure !== void 0 && (u.params.exposure = i.exposure), i.contrast !== void 0 && (u.params.contrast = i.contrast), i.saturation !== void 0 && (u.params.saturation = i.saturation), i.temperature !== void 0 && (u.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (u.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (u.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (u.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (u.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (u.params.lutIntensity = i.lutStrength));
      const h = l.nodes.find((m) => m.kind === "lut_3d");
      h && h.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? h.params.lutId = null : (d.luts.some((m) => m.id === i.lutId) || d.luts.push(Da(i.lutId, i.lutId, 2)), h.params.lutId = i.lutId)), i.lutStrength !== void 0 && (h.params.intensity = i.lutStrength));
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
      const c = Ro(d.tracks, i.trackId);
      if (c)
        switch (i.action) {
          case "replace_clip":
            Er(c, i, o);
            break;
          case "trim_clip":
            Nr(c, i, d.settings.fps);
            break;
          case "snap_to_beats":
            Or(d, c, i, s);
            break;
          case "upsert_subtitle":
            $r(d, c, i);
            break;
          case "apply_ae_template":
            Pr(c, i, o, s);
            break;
        }
    }
  return d.pendingBotPatches && (d.pendingBotPatches = d.pendingBotPatches.filter(
    (i) => i.patchId !== o.patchId
  )), d.revision = r, d.updatedAt = s, Oe.parse(d);
}
function Ze(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Ze(t);
  else
    for (const t of Object.keys(e))
      Ze(e[t]);
  return e;
}
function wr(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), a = t(e.avSyncAndBeatScore), o = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), d = [...new Set(e.hardViolations ?? [])], i = d.length > 0 ? 25 : 0, c = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * a + 0.25 * o + 0.25 * r + 0.2 * s - i)
    )
  );
  return co.parse({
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
function Dr(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const a = t.timelineEdits?.find((o) => o.clipId)?.clipId;
  return a || (e.selectedClipId ?? e.tracks.find((o) => o.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function Fr(e) {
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
function ot(e, t) {
  const a = [], o = Dr(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const c = Fr(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : o);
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
function Ur(e, t) {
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
function Lr(e, t) {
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
function Br(e, t) {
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
function Zt(e, t, a, o, r) {
  const s = Lr(e, t), d = s.hasDestructiveDelete || o?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || o?.hasNarrativeRewrite === !0, c = [...o?.hardViolations ?? []];
  let l = 76, u = 78, h = 76, m = 80;
  if (t.gradeParams) {
    u += 12;
    const C = t.gradeParams.exposure ?? 0, R = t.gradeParams.saturation ?? 1;
    (Math.abs(C) > 1.5 || R > 1.8) && (u -= 14);
  }
  t.audioMixParams && (h += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (h += 4), t.audioMixParams.duckingEnabled && (h += 4));
  let g = !1, _ = !1;
  for (const C of t.timelineEdits ?? []) {
    const R = C.payload;
    if (R.avDriftFrames !== void 0 && Number(R.avDriftFrames) > 1 && c.push("AV_DRIFT_EXCEEDED"), (R.createsGap === !0 || Number(R.gapFrames ?? 0) > 0) && c.push("TIMELINE_GAP_DETECTED"), R.breaksAssetLock === !0 && c.push("ASSET_LOCK_BROKEN"), R.truePeakDbtp !== void 0 && Number(R.truePeakDbtp) > -1 && c.push("TRUE_PEAK_EXCEEDED"), C.action === "snap_to_beats" && (g = !0, l += 16), C.action === "trim_clip") {
      const O = typeof R.durationSec == "number" ? R.durationSec : typeof R.durationFrames == "number" ? R.durationFrames / Math.max(1, e.settings.fps) : void 0;
      O !== void 0 && O > 0 ? (_ = !0, l += 10) : O !== void 0 && O <= 0 && c.push("TIMELINE_GAP_DETECTED");
    }
    C.action === "upsert_subtitle" && (m += 10), C.action === "replace_clip" && (u += 6);
  }
  try {
    const R = aa(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((O) => O.kind === "video");
    if (R && R.clips.length >= 2) {
      const O = [...R.clips].sort(
        (x, S) => x.timelineStart.value - S.timelineStart.value
      );
      for (let x = 1; x < O.length; x += 1) {
        const S = O[x - 1].timelineStart.value + O[x - 1].sourceRange.duration.value;
        O[x].timelineStart.value > S + Math.max(1, Math.round(e.settings.fps * 0.1)) && c.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    c.push("TIMELINE_GAP_DETECTED");
  }
  const y = r?.allowHybridSynergy ?? !0;
  a === "hybrid_merged" && y && c.length === 0 && !d && !i && t.gradeParams && (g || _ || t.audioMixParams) && (l = Math.max(l, 94), u = Math.max(u, 94), h = Math.max(h, 92), m = Math.max(m, 91));
  const v = o?.avSyncAndBeatScore ?? l, T = o?.assetConsistencyScore ?? u, N = o?.broadcastAudioScore ?? h;
  let p = o?.narrativeIntegrityScore ?? m;
  return d && (p = Math.min(p, 52)), i && (p = Math.min(p, 55)), { score: wr({
    avSyncAndBeatScore: v,
    assetConsistencyScore: T,
    broadcastAudioScore: N,
    narrativeIntegrityScore: p,
    hardViolations: c
  }), hasDestructiveDelete: d, hasNarrativeRewrite: i };
}
function ba(e, t, a) {
  const o = ot(e, t), r = ot(e, a);
  if (!Br(o, r))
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
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? xe(t.authorBotId)} 与 ${a.summaryZh ?? xe(a.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? a.targetAnchor
  });
  try {
    return aa(e, {
      ...c,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), c;
  } catch {
    return null;
  }
}
function Eo(e, t, a, o) {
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
function X(e, t = {}) {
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
        labelZh: `采用 ${l.authorBotIds.map((u) => xe(u)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return Q.parse({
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
function Zr(e, t, a = {}) {
  const o = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((C) => re.parse(C)), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = Ct.parse(
    e.autoApprovePolicy ?? Ut
  ), i = [];
  let c = !1;
  for (const C of r)
    i.push(...ot(e, C)), C.expectedRevision !== e.revision && (c = !0);
  const l = Ur(i, c), u = [];
  if (r.forEach((C, R) => {
    const O = R === 0 ? "bot_a" : "bot_b", x = a.scoreHintsByPatchId?.[C.patchId], S = Zt(e, C, O, x);
    u.push(
      St.parse({
        candidateId: `cand_${C.patchId}`,
        origin: O,
        authorBotIds: [C.authorBotId],
        hasDestructiveDelete: S.hasDestructiveDelete,
        hasNarrativeRewrite: S.hasNarrativeRewrite,
        score: S.score,
        summaryZh: C.summaryZh ?? `${xe(C.authorBotId)} 提案`,
        patchPayload: C
      })
    );
  }), r.length >= 2) {
    let C = ba(e, r[0], r[1]);
    if (C && r.length > 2)
      for (let R = 2; R < r.length; R += 1) {
        const O = ba(e, C, r[R]);
        O && (C = O);
      }
    if (C) {
      const R = Zt(
        e,
        C,
        "hybrid_merged",
        a.hybridScoreHint
      );
      u.push(
        St.parse({
          candidateId: `cand_${C.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((O) => O.authorBotId))],
          hasDestructiveDelete: R.hasDestructiveDelete,
          hasNarrativeRewrite: R.hasNarrativeRewrite,
          score: R.score,
          summaryZh: C.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: C
        })
      );
    }
  }
  u.sort((C, R) => R.score.weightedTotal !== C.score.weightedTotal ? R.score.weightedTotal - C.score.weightedTotal : C.origin === "hybrid_merged" && R.origin !== "hybrid_merged" ? -1 : R.origin === "hybrid_merged" && C.origin !== "hybrid_merged" ? 1 : C.candidateId.localeCompare(R.candidateId));
  const h = u.every(
    (C) => C.score.weightedTotal < 70 || C.score.hardViolations.length > 0
  ), m = u[0], g = u[1], _ = g ? m.score.weightedTotal - g.score.weightedTotal : m.score.weightedTotal, { rationaleZh: y, failingQcItemsZh: v } = Eo(
    u,
    h,
    _,
    d
  ), T = a.conflictId ?? `conf_${oe(`${e.id}:${e.revision}:${r.map((C) => C.patchId).join("|")}`).slice(0, 10)}`, N = h ? "all_fail_qc" : _ < d.minLeadMargin ? "escalated_manual" : "open", p = Be.parse({
    conflictId: T,
    domains: l,
    baseRevision: e.revision,
    status: N,
    touchedKeys: i,
    sourcePatches: r,
    candidates: u,
    recommendedCandidateId: h ? null : m.candidateId,
    leadMargin: _,
    rationaleZh: y,
    ...v ? { failingQcItemsZh: v } : {},
    ...a.cascadingEvents && a.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...a.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), E = X(p, {
    createdAtIso: s
  });
  return {
    session: p,
    needsMeCard: E,
    elapsedMs: Date.now() - o
  };
}
function ac(e, t, a, o = {}) {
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
  return Zr(e, Array.from(d.values()), {
    ...o,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const Vr = I({
  conflictId: n().min(1),
  executionMode: k([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: U,
  actor: n().min(1).optional(),
  chosenCandidateId: n().min(1).optional(),
  arbiterActor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function Gr(e, t) {
  return t.some((a) => e.has(a.clipId));
}
function oc(e, t) {
  const a = Vr.safeParse(t);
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
  const c = Be.safeParse(i);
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
  const u = Ct.safeParse(
    e.autoApprovePolicy ?? Ut
  );
  if (s && !u.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: X(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const h = u.success ? u.data : Ut, m = l.candidates.map(
    (P) => {
      const q = re.parse(P.patchPayload), Rt = P.origin === "hybrid_merged" && P.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, xt = Zt(
        e,
        q,
        P.origin,
        void 0,
        { allowHybridSynergy: Rt }
      );
      return St.parse({
        ...P,
        hasDestructiveDelete: xt.hasDestructiveDelete,
        hasNarrativeRewrite: xt.hasNarrativeRewrite,
        score: xt.score,
        patchPayload: q
      });
    }
  );
  m.sort((P, q) => q.score.weightedTotal !== P.score.weightedTotal ? q.score.weightedTotal - P.score.weightedTotal : P.origin === "hybrid_merged" && q.origin !== "hybrid_merged" ? -1 : q.origin === "hybrid_merged" && P.origin !== "hybrid_merged" ? 1 : P.candidateId.localeCompare(q.candidateId));
  const g = m.every(
    (P) => P.score.weightedTotal < 70 || P.score.hardViolations.length > 0
  ), _ = m[0], y = m[1], v = y ? _.score.weightedTotal - y.score.weightedTotal : _.score.weightedTotal, { rationaleZh: T, failingQcItemsZh: N } = Eo(
    m,
    g,
    v,
    h
  ), p = Be.parse({
    ...l,
    candidates: m,
    recommendedCandidateId: g ? null : _.candidateId,
    leadMargin: v,
    rationaleZh: T,
    ...N ? { failingQcItemsZh: N } : {},
    status: g ? "all_fail_qc" : l.status
  }), E = new Set(l.sourcePatches.map((P) => P.patchId)), C = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((P) => P.clipId) : l.sourcePatches.flatMap(
      (P) => ot(e, P).map((q) => q.clipId)
    )
  ), R = (e.pendingBotPatches ?? []).find((P) => {
    if (E.has(P.patchId)) return !1;
    const q = ot(e, P);
    return Gr(C, q);
  }), O = d.find((P) => P.conflictId === l.conflictId || !P.touchedKeys.some(
    (Rt) => C.has(Rt.clipId)
  ) ? !1 : P.status === "open" || P.status === "pending_decision" || P.status === "resolved" && P.baseRevision >= l.baseRevision);
  if (R || O)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: X(
        { ...p, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let x, S;
  if (s) {
    if (h.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: X(p, {
          extraWarningZh: "自动合入已关闭（默认保护），需你亲自选择方案。",
          createdAtIso: r
        })
      };
    if (!o.arbiterActor || !h.allowedArbiterBotIds.includes(o.arbiterActor) || o.actor !== void 0 && o.actor !== "human-workbench" && o.actor !== o.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${o.arbiterActor ?? o.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
        needsMeCard: X(p, {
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
        needsMeCard: X(
          { ...p, status: "escalated_manual" },
          {
            extraWarningZh: "检测到多 Bot 级联冲突，需创作者亲自拍板。",
            createdAtIso: r
          }
        )
      };
    if (g)
      return {
        ok: !1,
        statusCode: 409,
        code: "ALL_CANDIDATES_FAILED_QC",
        messageZh: "所有候选方案均未通过质检红线（<70 分或存在硬性违规），拒绝自动合入，建议让 Bots 按质检要求重做。",
        needsMeCard: X(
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
        needsMeCard: X(p, {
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
        needsMeCard: X(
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
        needsMeCard: X(p, {
          extraWarningZh: "存在硬性质检违规，需人工确认。",
          createdAtIso: r
        })
      };
    if (_.score.weightedTotal < h.minOutcomeScore)
      return {
        ok: !1,
        statusCode: 409,
        code: "OUTCOME_SCORE_BELOW_THRESHOLD",
        messageZh: `最优候选得分 ${_.score.weightedTotal} 低于自动审批门槛 ${h.minOutcomeScore}，已转交人工确认。`,
        needsMeCard: X(
          { ...p, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (y && v < h.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${v}（低于门槛 +${h.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: X(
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
        needsMeCard: X(p, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    x = _, S = `bot_auto:${o.arbiterActor}`;
  } else {
    const P = o.chosenCandidateId ?? p.recommendedCandidateId;
    if (x = m.find(
      (q) => q.candidateId === P
    ), !x)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${o.conflictId}」中找到候选方案「${String(P)}」。`
      };
    S = "human_manual";
  }
  if (x.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${x.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const w = `aud_${oe(`${l.conflictId}:${x.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, D = `snap_${oe(`${w}:${e.revision}`).slice(0, 12)}`, te = uo.parse({
    snapshotId: D,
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
  }), Z = aa(
    e,
    {
      ...x.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), ke = (Z.pendingBotPatches ?? []).filter(
    (P) => !E.has(P.patchId)
  ), ge = m.find(
    (P) => P.candidateId !== x.candidateId
  ), Ie = ge ? `${x.score.weightedTotal} vs ${ge.score.weightedTotal} (delta ${x.score.weightedTotal - ge.score.weightedTotal >= 0 ? "+" : ""}${x.score.weightedTotal - ge.score.weightedTotal})` : `${x.score.weightedTotal}/100`, $e = lo.parse({
    auditId: w,
    conflictId: l.conflictId,
    resolvedBy: S,
    conflictingActors: [...new Set(l.sourcePatches.map((P) => P.authorBotId))],
    chosenCandidateId: x.candidateId,
    scoreDeltaSummary: Ie,
    rationaleZh: p.rationaleZh,
    preMergeSnapshotId: D,
    resolvedAtIso: r,
    appliedRevision: Z.revision,
    policySnapshot: K(h)
  }), rt = d.map(
    (P) => P.conflictId === l.conflictId ? Be.parse({
      ...p,
      status: "resolved",
      resolvedAuditId: w,
      updatedAtIso: r
    }) : P
  ), We = (Z.pendingNeedsMeCards ?? []).filter(
    (P) => P.conflictId !== l.conflictId
  ), Ye = Oe.parse({
    ...Z,
    pendingBotPatches: ke,
    conflictSessions: rt,
    conflictAuditLog: [...Z.conflictAuditLog ?? [], $e],
    conflictSnapshots: [...(Z.conflictSnapshots ?? []).slice(-19), te],
    pendingNeedsMeCards: We
  }), Lo = Ze(
    Ye.conflictAuditLog[Ye.conflictAuditLog.length - 1]
  );
  for (const P of Ye.conflictAuditLog ?? [])
    Ze(P);
  for (const P of Ye.conflictSnapshots ?? [])
    Ze(P);
  return {
    ok: !0,
    resolvedBy: S,
    auditRecord: Lo,
    chosenCandidate: x,
    project: Ye
  };
}
const Kr = I({
  auditId: n().min(1),
  expectedRevision: U,
  actor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function nc(e, t) {
  const a = Date.now(), o = Kr.safeParse(t);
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
  const c = e.conflictAuditLog ?? [], l = c.findIndex((x) => x.auditId === r), u = l >= 0 ? c[l] : void 0;
  if (!u)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const h = new Set(e.rolledBackAuditIds ?? []), m = (e.conflictSessions ?? []).find(
    (x) => x.conflictId === u.conflictId
  );
  if (h.has(r) || m?.resolvedAuditId === r && m.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const g = (e.conflictSnapshots ?? []).find(
    (x) => x.snapshotId === u.preMergeSnapshotId
  );
  if (!g)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${u.preMergeSnapshotId}」。`
    };
  const _ = u.appliedRevision ?? g.baseRevision + 1, y = c.slice(l + 1).some((x) => !h.has(x.auditId));
  if (e.revision !== _ || y)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const v = U.parse(e.revision + 1), T = /* @__PURE__ */ new Map();
  for (const x of g.pendingBotPatches)
    T.set(x.patchId, {
      ...K(x),
      expectedRevision: v,
      mode: "propose_only"
    });
  for (const x of g.rolledBackProposals)
    T.set(x.patchId, {
      ...K(x),
      expectedRevision: v,
      mode: "propose_only"
    });
  const N = Array.from(T.values()), p = (e.conflictSessions ?? []).map(
    (x) => x.conflictId === u.conflictId ? Be.parse({
      ...x,
      status: "rolled_back",
      baseRevision: v,
      sourcePatches: x.sourcePatches.map((S) => ({
        ...K(S),
        expectedRevision: v,
        mode: "propose_only"
      })),
      candidates: x.candidates.map((S) => ({
        ...K(S),
        patchPayload: {
          ...K(S.patchPayload),
          expectedRevision: v,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : x
  ), E = p.find(
    (x) => x.conflictId === u.conflictId
  ), C = (e.pendingNeedsMeCards ?? []).filter(
    (x) => x.conflictId !== u.conflictId
  ), R = E ? [
    ...C,
    X(E, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : C, O = Oe.parse({
    ...e,
    revision: v,
    updatedAt: i,
    tracks: K(g.tracks),
    nodeGraphs: K(g.nodeGraphs),
    luts: K(g.luts),
    audioMixSpec: g.audioMixSpec ? K(g.audioMixSpec) : void 0,
    voiceProfiles: g.voiceProfiles ? K(g.voiceProfiles) : void 0,
    pendingBotPatches: N,
    conflictSessions: p,
    pendingNeedsMeCards: R,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const x of O.conflictAuditLog ?? [])
    Ze(x);
  return {
    ok: !0,
    restoredSnapshotId: g.snapshotId,
    restoredProposalIds: g.rolledBackProposals.map((x) => x.patchId),
    elapsedMs: Date.now() - a,
    project: O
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
function Hr(e) {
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
function zr(e) {
  const t = [], a = Oe.safeParse(e);
  if (!a.success) {
    for (const v of a.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: v.path.join(".") || "project",
        message: v.message
      });
    return { valid: !1, issues: t };
  }
  const o = (v, T, N, p) => {
    v.has(T) ? t.push({
      code: "DUPLICATE_ID",
      path: N,
      message: `Duplicate ${p} id "${T}"`
    }) : v.add(T);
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
  e.luts.forEach((v, T) => {
    o(s, v.id, `luts[${T}].id`, "CubeLut3D");
  });
  const d = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((v, T) => {
    o(d, v.id, `nodeGraphs[${T}].id`, "NodeGraph");
    const N = /* @__PURE__ */ new Set();
    let p = !1;
    v.nodes.forEach((R, O) => {
      o(
        N,
        R.id,
        `nodeGraphs[${T}].nodes[${O}].id`,
        "CompositorNode"
      ), R.kind === "output" && (p = !0), R.kind === "lut_3d" && R.params.lutId !== null && (s.has(R.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${T}].nodes[${O}].params.lutId`,
        message: `LUT node "${R.id}" references missing CubeLut3D "${R.params.lutId}"`
      }));
    }), p || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${T}].nodes`,
      message: `NodeGraph "${v.id}" must contain at least one output node`
    });
    const E = /* @__PURE__ */ new Set();
    v.edges.forEach((R, O) => {
      o(
        E,
        R.id,
        `nodeGraphs[${T}].edges[${O}].id`,
        "CompositorEdge"
      ), N.has(R.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${T}].edges[${O}].fromNodeId`,
        message: `Edge "${R.id}" references missing fromNodeId "${R.fromNodeId}"`
      }), N.has(R.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${T}].edges[${O}].toNodeId`,
        message: `Edge "${R.id}" references missing toNodeId "${R.toNodeId}"`
      }), R.fromNodeId === R.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${T}].edges[${O}]`,
        message: `Edge "${R.id}" forms a self-loop on node "${R.fromNodeId}"`
      });
    });
    const C = Hr(v);
    C.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${T}].edges`,
      message: `NodeGraph "${v.id}" contains a cycle involving nodes: ${C.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  e.tracks.forEach((v, T) => {
    o(i, v.id, `tracks[${T}].id`, "Track"), v.markers.forEach((p, E) => {
      o(
        u,
        p.id,
        `tracks[${T}].markers[${E}].id`,
        "Marker"
      );
    });
    const N = [];
    if (v.clips.forEach((p, E) => {
      const C = `tracks[${T}].clips[${E}]`;
      if (o(c, p.id, `${C}.id`, "Clip"), p.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${C}.timelineStart.value`,
        message: `Clip "${p.id}" has negative timelineStart (${p.timelineStart.value})`
      }), Pe(
        p.timelineStart.rate,
        r,
        `${C}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${C}.timelineStart.rate`,
        message: `Clip "${p.id}" timelineStart.rate (${p.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), Pe(
        p.sourceRange.startTime.rate,
        p.sourceRange.duration.rate,
        `${C}.sourceRange.duration.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${C}.sourceRange.duration.rate`,
        message: `Clip "${p.id}" sourceRange startTime.rate (${p.sourceRange.startTime.rate}) differs from duration.rate (${p.sourceRange.duration.rate})`
      }), p.sourceRange.duration.value <= 0)
        t.push({
          code: "NON_POSITIVE_DURATION",
          path: `${C}.sourceRange.duration.value`,
          message: `Clip "${p.id}" must have positive duration (received ${p.sourceRange.duration.value})`
        });
      else
        try {
          const x = F(
            p.timelineStart,
            p.sourceRange.duration
          );
          ft(x), ft(p.sourceRange), N.push({
            clipId: p.id,
            index: E,
            range: x
          });
        } catch (x) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${C}.timelineStart`,
            message: x instanceof Error ? x.message : String(x)
          });
        }
      p.nodeGraphId && !d.has(p.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${C}.nodeGraphId`,
        message: `Clip "${p.id}" references unknown nodeGraphId "${p.nodeGraphId}"`
      });
      const R = [], O = /* @__PURE__ */ new Set();
      p.takes.forEach((x, S) => {
        const w = `${C}.takes[${S}]`;
        o(l, x.id, `${w}.id`, "TakeCandidate"), O.add(x.id), x.clipId !== p.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${w}.clipId`,
          message: `Take "${x.id}" has clipId "${x.clipId}" but belongs to clip "${p.id}"`
        }), x.status === "active" && R.push(x.id);
      }), R.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${C}.takes`,
        message: `Clip "${p.id}" has multiple active takes: ${R.join(", ")}`
      }), p.activeTakeId ? O.has(p.activeTakeId) ? R.includes(p.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${C}.activeTakeId`,
        message: `Clip "${p.id}" activeTakeId "${p.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${C}.activeTakeId`,
        message: `Clip "${p.id}" activeTakeId "${p.activeTakeId}" does not exist in clip.takes`
      }) : R.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${C}.activeTakeId`,
        message: `Clip "${p.id}" has active take "${R[0]}" but activeTakeId is unset`
      }), p.markers.forEach((x, S) => {
        o(
          u,
          x.id,
          `${C}.markers[${S}].id`,
          "Marker"
        );
      }), p.beatMarkers.forEach((x, S) => {
        const w = `${C}.beatMarkers[${S}]`;
        o(m, x.id, `${w}.id`, "AudioBeatMarker"), Pe(x.time.rate, r, `${w}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${w}.time.rate`,
          message: `AudioBeatMarker "${x.id}" time.rate (${x.time.rate}) does not match project.settings.fps (${r})`
        });
      }), p.subtitleCues.forEach((x, S) => {
        const w = `${C}.subtitleCues[${S}]`;
        if (o(h, x.id, `${w}.id`, "SubtitleCue"), x.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${w}.range.startTime.value`,
          message: `SubtitleCue "${x.id}" has negative start time`
        }), x.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${w}.range.duration.value`,
            message: `SubtitleCue "${x.id}" must have positive duration`
          });
        else
          try {
            ft(x.range);
          } catch (D) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${w}.range`,
              message: D instanceof Error ? D.message : String(D)
            });
          }
        (!Pe(
          x.range.startTime.rate,
          r,
          `${w}.range.startTime.rate`,
          t
        ) || !Pe(
          x.range.duration.rate,
          r,
          `${w}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${w}.range`,
          message: `SubtitleCue "${x.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), v.kind === "video" || v.kind === "subtitle")
      for (let p = 0; p < N.length; p++)
        for (let E = p + 1; E < N.length; E++) {
          const C = N[p], R = N[E];
          if (C && R)
            try {
              Ht(C.range, R.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${T}].clips[${R.index}]`,
                message: `Clip "${R.clipId}" overlaps clip "${C.clipId}" on ${v.kind} track "${v.id}"`
              });
            } catch (O) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${T}].clips[${R.index}]`,
                message: O instanceof Error ? O.message : String(O)
              });
            }
        }
  });
  const g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((v, T) => {
    o(
      g,
      v.id,
      `generationBatches[${T}].id`,
      "GenerationBatch"
    ), v.variants.forEach((N, p) => {
      o(
        _,
        N.id,
        `generationBatches[${T}].variants[${p}].id`,
        "TakeVariant"
      );
    });
  });
  const y = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((v, T) => {
    o(
      y,
      v.id,
      `exportManifests[${T}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function No(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function jr(e, t, a) {
  const o = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(a) && a > 0 ? a : 24;
  return Math.max(1, Math.round(o / r * s));
}
const lt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function ic(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), a = jr(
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
  const o = /* @__PURE__ */ new Map(), r = (m, g) => {
    if (!Number.isFinite(m) || m < 0) return;
    const _ = Math.round(m), y = o.get(_);
    (y === void 0 || lt[g] < lt[y]) && o.set(_, g);
  };
  r(e.playheadFrame, "playhead");
  for (const m of e.clipEdgeFrames) r(m, "clip_edge");
  for (const m of e.downbeatFrames) r(m, "downbeat");
  const s = Array.from(o.keys()).sort((m, g) => m - g);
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
  let l = null, u = 1 / 0, h = null;
  for (const m of c) {
    if (m < 0 || m >= s.length) continue;
    const g = s[m], _ = Math.abs(g - t);
    if (_ > a) continue;
    const y = o.get(g);
    (l === null || _ < u || _ === u && h !== null && lt[y] < lt[h]) && (l = g, u = _, h = y);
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
    source: h,
    toleranceFrames: a
  };
}
function sc(e) {
  const t = No(e.fps), a = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), o = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const g = e.currentStartFrame - e.currentSourceInFrame, _ = 0, y = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, v = Math.max(
      _,
      g,
      y
    ), T = Math.max(v, e.currentEndFrame - t);
    let N = o, p = null;
    o < v ? (N = v, v === y && y > _ && y >= g ? p = "neighbor_bound" : v === g && g > 0 ? p = "source_in_bound" : o < 0 ? p = "timeline_zero" : p = "source_in_bound") : o > T && (N = T, p = "min_duration");
    const E = N - e.currentStartFrame, C = Math.max(0, e.currentSourceInFrame + E);
    return {
      clampedFrame: N,
      nextStartFrame: N,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: C,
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
  const h = l - e.currentEndFrame, m = Math.min(
    a,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + h)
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
function et(e) {
  return JSON.parse(JSON.stringify(e));
}
function qr(e, t) {
  const a = se(e), o = se(t);
  return a.num === o.num && a.den === o.den;
}
function z(e, t) {
  return qr(e.rate, t) ? { value: e.value, rate: t } : Ea(e, t, "nearest");
}
function ae(e, t) {
  return Math.max(1, z(e.sourceRange.duration, t).value);
}
function Le(e, t) {
  return Math.max(0, z(e.sourceRange.startTime, t).value);
}
function bt(e, t) {
  const a = Le(e, t) + ae(e, t);
  if (e.mediaRef.availableRange) {
    const r = z(ft(e.mediaRef.availableRange), t).value;
    return Math.max(a, r);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(a, Math.round(o)) : a;
}
function Wr(e) {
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
function Mo(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const a = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return a && a.length > 0 ? `media_${a}` : `media_${e.id}`;
}
function va(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function _e(e) {
  e.sort((t, a) => t.timelineStart.value !== a.timelineStart.value ? t.timelineStart.value - a.timelineStart.value : t.id.localeCompare(a.id));
}
function ut(e, t, a) {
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
function Oo(e) {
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
function $o(e) {
  const t = e.settings.fps, a = Math.max(1, Math.round(t)), o = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const d = Mo(s);
        o.has(d) || o.set(d, {
          mediaAssetId: d,
          label: s.name,
          kind: va(s.mediaRef.kind),
          durationFrames: bt(s, t)
        });
        for (const i of s.takes) {
          const c = `media_${i.id}`;
          o.has(c) || o.set(c, {
            mediaAssetId: c,
            label: i.label,
            kind: va(i.mediaRef.kind),
            durationFrames: bt(s, t)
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
function Po(e, t = {}) {
  const a = e.settings.fps;
  let r = Math.max(1, Math.round(a)) * 15;
  const s = [], d = [], i = [];
  for (const h of e.tracks) {
    const m = [];
    for (const g of h.clips) {
      const _ = Math.max(0, z(g.timelineStart, a).value), y = ae(g, a), v = _ + y, T = Le(g, a), N = T + y;
      v > r && (r = v), m.push({
        clipId: g.id,
        label: g.name,
        mediaAssetId: Mo(g),
        startFrame: _,
        endFrame: v,
        sourceInFrame: T,
        sourceOutFrame: N
      });
      for (const p of g.subtitleCues) {
        const E = Math.max(0, z(p.range.startTime, a).value), C = Math.max(1, z(p.range.duration, a).value), R = E + C;
        R > r && (r = R), d.push({
          cueId: p.id,
          startFrame: E,
          endFrame: R,
          text: p.text
        });
      }
      if (h.kind === "audio" && g.enabled)
        for (const p of g.beatMarkers) {
          const E = Kt(g.timelineStart, p.time, a), C = Math.max(0, z(E, a).value);
          i.push({
            frame: C,
            kind: p.isDownbeat ? "downbeat" : "beat",
            strength: p.strength
          });
        }
    }
    if (h.kind === "audio") {
      for (const g of h.markers)
        if (g.kind === "beat" && g.beat) {
          const _ = Math.max(0, z(g.time, a).value);
          i.push({
            frame: _,
            kind: g.beat.isDownbeat ? "downbeat" : "beat",
            strength: g.beat.strength
          });
        }
    }
    s.push({
      trackId: h.id,
      kind: Wr(h.kind),
      name: h.name,
      solo: h.solo,
      mute: h.muted,
      locked: h.locked,
      clips: m
    });
  }
  d.sort(
    (h, m) => h.startFrame !== m.startFrame ? h.startFrame - m.startFrame : h.cueId.localeCompare(m.cueId)
  ), i.sort(
    (h, m) => h.frame !== m.frame ? h.frame - m.frame : h.kind === m.kind ? m.strength - h.strength : h.kind === "downbeat" ? -1 : 1
  );
  const c = e.selectedClipId ? [e.selectedClipId] : [], l = Oo(e), u = $o(e);
  return Xs.parse({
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
function Vt(e, t) {
  for (const a of e) {
    const o = a.clips.findIndex((r) => r.id === t);
    if (o >= 0)
      return { track: a, clip: a.clips[o], clipIndex: o };
  }
  return null;
}
function me(e, t) {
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
function ka(e, t, a, o, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const d = F(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Ht(d, t))
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: a,
          operationIndex: o,
          messageZh: `片段 ${xe(a)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function Ca(e) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.tracks)
    for (const o of a.clips) t.add(o.id);
  return t;
}
function ya(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let a = 2;
  for (; t.has(`${e}_part${a}`); )
    a += 1;
  const o = `${e}_part${a}`;
  return t.add(o), o;
}
function Yr(e, t, a, o, r) {
  const s = e.settings.fps, d = No(s);
  switch (t.op) {
    case "split_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      me(i, a);
      const c = i.clips.findIndex((R) => R.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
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
      const u = z(l.timelineStart, s).value, h = ae(l, s), m = u + h, g = t.atFrame - u, _ = m - t.atFrame;
      if (g < d || _ < d)
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: a,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${d} 帧），整批修改已原子回滚。`
        });
      const y = Ca(e), v = ya(`${l.id}_part2`, y), T = Le(l, s), N = {
        ...et(l),
        sourceRange: F(
          M(T, s),
          M(g, s)
        ),
        timelineStart: M(u, s),
        markers: l.markers.filter(
          (R) => z(R.time, s).value < t.atFrame
        )
      }, p = l.takes.map((R) => ({
        ...et(R),
        id: `${R.id}_${v}`,
        clipId: v
      })), E = l.activeTakeId ? `${l.activeTakeId}_${v}` : null, C = {
        ...et(l),
        id: v,
        name: `${l.name} (2)`,
        sourceRange: F(
          M(T + g, s),
          M(_, s)
        ),
        timelineStart: M(t.atFrame, s),
        activeTakeId: E,
        takes: p,
        markers: l.markers.filter(
          (R) => z(R.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(c, 1, N, C), _e(i.clips);
      return;
    }
    case "move_clip": {
      const i = Vt(e.tracks, t.clipId);
      if (!i)
        throw new L({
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
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (me(i.track, a), c.id !== i.track.id && (me(c, a), c.kind !== i.track.kind))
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
      ka(
        c,
        u,
        i.clip.id,
        a,
        c.id === i.track.id ? i.clip.id : void 0
      );
      const h = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, ut(i.clip, h, s), c.id === i.track.id ? _e(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), c.clips.push(i.clip), _e(c.clips));
      return;
    }
    case "trim_clip": {
      const i = Vt(e.tracks, t.clipId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      me(i.track, a);
      const c = i.clip, l = z(c.timelineStart, s).value, u = ae(c, s), h = l + u, m = Le(c, s), g = m + u, _ = bt(c, s);
      let y = l, v = h, T = m, N = g;
      if (t.edge === "in") {
        const C = t.newFrame - l;
        y = t.newFrame, T = m + C;
      } else {
        const C = t.newFrame - h;
        v = t.newFrame, N = g + C;
      }
      const p = v - y;
      if (y < 0 || T < 0 || N > _ || p < d)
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
        M(y, s),
        M(p, s)
      );
      ka(
        i.track,
        E,
        c.id,
        a,
        c.id
      ), c.timelineStart = M(y, s), c.sourceRange = F(
        M(T, s),
        M(p, s)
      ), _e(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new L({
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
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const u = ae(l, s), h = z(l.timelineStart, s).value + u;
      i.clips.splice(c, 1);
      for (const m of i.clips)
        if (m.timelineStart.value >= h) {
          const g = Math.max(0, m.timelineStart.value - u), _ = g - m.timelineStart.value;
          m.timelineStart = M(g, s), ut(m, _, s);
        }
      _e(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new L({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (me(i, a), t.durationFrames < d || t.atFrame < 0)
        throw new L({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: `插入片段的帧位置或时长无效（至少 ${d} 帧），整批修改已原子回滚。`
        });
      const c = o.find(
        (y) => y.mediaAssetId === t.mediaAssetId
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
        let y = 0;
        for (const v of i.clips)
          y = Math.max(
            y,
            v.timelineStart.value + ae(v, s)
          );
        l = y;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const y = F(
          M(l, s),
          M(t.durationFrames, s)
        );
        if (i.clips.some(
          (T) => Ht(
            F(T.timelineStart, T.sourceRange.duration),
            y
          )
        )) {
          for (const T of i.clips)
            if (T.timelineStart.value + ae(T, s) > l) {
              const p = T.timelineStart.value + t.durationFrames;
              T.timelineStart = M(p, s), ut(T, t.durationFrames, s);
            }
        }
      }
      const u = Ca(e), h = ya(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        u
      ), m = c?.kind ?? (i.kind === "audio" ? "audio" : "video"), g = Math.max(
        t.durationFrames,
        c?.durationFrames ?? t.durationFrames
      ), _ = {
        id: h,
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
            M(g, s)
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
          mediaDurationFrames: g
        }
      };
      i.clips.push(_), _e(i.clips);
      return;
    }
    case "close_gaps": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new L({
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
        const u = ae(l, s), h = c - l.timelineStart.value;
        h !== 0 && (l.timelineStart = M(c, s), ut(l, h, s)), c += u;
      }
      return;
    }
    case "snap_to_beats": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new L({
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
          for (const g of m.clips)
            for (const _ of g.beatMarkers)
              c === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, z(Kt(g.timelineStart, _.time, s), s).value)
              );
      if (l.sort((m, g) => m - g), l.length === 0) return;
      const u = t.clipIds ? new Set(t.clipIds) : null;
      _e(i.clips);
      const h = Math.max(4, Math.round(0.5 * s));
      for (let m = 0; m < i.clips.length; m += 1) {
        const g = i.clips[m];
        if (u && !u.has(g.id)) continue;
        const _ = g.timelineStart.value, y = ae(g, s), v = _ + y;
        let T = null, N = 1 / 0;
        for (const p of l) {
          const E = Math.abs(p - v);
          E <= h && E < N && (N = E, T = p);
        }
        if (T !== null && T !== v) {
          const p = i.clips[m + 1], E = T - _, C = bt(g, s), R = Le(g, s);
          if (E >= d && R + E <= C)
            if (p) {
              const x = p.timelineStart.value + ae(p, s) - T, S = T - p.timelineStart.value, w = Le(p, s) + S;
              x >= d && w >= 0 && (g.sourceRange = F(
                M(R, s),
                M(E, s)
              ), p.timelineStart = M(T, s), p.sourceRange = F(
                M(w, s),
                M(x, s)
              ));
            } else
              g.sourceRange = F(
                M(R, s),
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
      if (me(i, a), t.endFrame <= t.startFrame || t.startFrame < 0)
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
      }, h = c.subtitleCues.findIndex(
        (m) => m.id === l
      );
      h >= 0 ? c.subtitleCues.splice(h, 1, u) : c.subtitleCues.push(u), c.subtitleCues.sort(
        (m, g) => zo(m.range.startTime, g.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = ye(e.tracks, t.trackId);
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
function wo(e, t, a) {
  const o = et(e), r = $o(o);
  try {
    for (let l = 0; l < t.length; l += 1)
      Yr(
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
  const s = zr(o), d = Oo(o), i = s.issues.filter(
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
function Xr(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function rc(e, t) {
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
  const r = Qs.safeParse(t);
  if (!r.success) {
    const p = r.error.issues.some(
      (E) => Xr(E.path)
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
  const d = wo(e, s.operations, "bot");
  if (!d.ok)
    return d;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = oe(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${c}`, u = s.operations.filter(
    (p) => p.op === "ripple_delete_clip"
  ), h = u.length > 0;
  let m = null;
  if (h) {
    const p = u.map((C) => {
      const R = Vt(e.tracks, C.clipId);
      return R ? R.clip.name : xe(C.clipId);
    }), E = Te[s.role];
    m = Q.parse({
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
  const g = po.parse({
    proposalId: l,
    expectedRevision: s.expectedRevision,
    botId: s.botId,
    role: s.role,
    mode: "propose_only",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    operations: s.operations,
    requiresNeedsMe: h,
    ...m ? { needsMeDecisionId: m.decisionId } : {},
    appliedToMainTrack: !1,
    selfQc: d.selfQc,
    createdAtIso: i
  }), _ = Te[s.role], y = {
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
  }, T = Oe.parse({
    ...et(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((p) => p.botId !== s.botId),
      y
    ],
    botActions: [...e.botActions ?? [], v].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (p) => p.proposalId !== l
      ),
      g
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
  }), N = Po(
    d.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: g,
    appliedToMainTrack: !1,
    requiresNeedsMe: h,
    needsMeCard: m,
    simulatedSnapshot: N,
    project: T,
    elapsedMs: Date.now() - a
  };
}
function dc(e, t) {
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
  const r = wo(
    e,
    a.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = e.revision + 1, i = Oe.parse({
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
  }), c = Po(i);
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
const Qr = I({
  shotId: n().trim().min(1),
  shotTitle: n().default(""),
  prompt: n().default(""),
  shotSemanticClass: So.optional(),
  requiresImageToVideo: A().optional(),
  preferredStrengthTags: b(_o).optional(),
  dispatchMode: ho.optional(),
  modelPool: Jt.optional(),
  catalog: b(Tt).optional(),
  hasConfiguredFalKey: A().default(!0),
  offlineMode: A().default(!1),
  remainingBudgetUsd: f().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: A().default(!1)
}).strict(), Jr = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), ed = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], td = [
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
  /图表动画/,
  /motion\s*graphic/i,
  /\blottie\b/i,
  /dotlottie/i,
  /anime\.?js/i,
  /\bxfade\b/i,
  /gl-?transitions?/i,
  /transition\s*(?:effect|preset|wipe|fade|zoom|overlay|pack)/i,
  /转场(?:特效|预设|模板|动效|包装)/,
  /动效/,
  /ae\s*模板/i,
  /three\.?js/i,
  /\btroika\b/i,
  /motion\s*canvas/i,
  /pmndrs\/postprocessing/i,
  /postprocessing\s*(?:bloom|glitch|god\s*rays?|effect\s*composer|stack|pass)/i,
  /(?:bloom|glitch|god\s*rays?)\s*postprocessing/i,
  /(?:3d|webgl)\s*(?:bloom|glitch|postprocessing)/i,
  /3d\s*(?:title|typography|motion|bumper|text|logo|showcase|metric|overlay)/i,
  /3d\s*动效/i,
  /三维(?:标题|文字|动效|包装)/,
  /编程动效/,
  /程序化动效/,
  /workflow\s*(?:step|flow|diagram)/i,
  /terminal\s*reveal/i
], ad = [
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
], od = [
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
function nd(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? ed.some((a) => a.test(t)) ? "brand_endcard" : td.some((a) => a.test(t)) ? "infographic_motion" : ad.some((a) => a.test(t)) ? "title_typography" : od.some((a) => a.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function id(e, t, a) {
  if (a && a.length > 0)
    return a;
  const o = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && o.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && o.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && o.push("fast_draft"), e === "live_video_hero" ? o.push("cinematic_motion") : e === "still_reference" && o.push("photoreal"), o;
}
function Ta(e, t, a) {
  let o = 0;
  for (const r of t)
    e.strengthTags.includes(r) && (o += 20);
  return a && e.supportsImageToVideo && (o += 15), o -= Math.min(10, e.typicalLatencySec / 10), e.estimatedUnitCostUsd !== null && (o -= Math.min(5, e.estimatedUnitCostUsd * 2)), o;
}
function mt(e) {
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
function cc(e) {
  const t = Qr.parse(e), a = t.modelPool ?? ir, o = nd({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (Jr.has(o) && a.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${mt(o)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${mt(o)}」占位与包装画面。`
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
  const s = sr(
    a.customFalEndpoints,
    t.catalog ?? bo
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
      (E) => E.estimatedUnitCostUsd === null || E.estimatedUnitCostUsd <= t.remainingBudgetUsd + 1e-12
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
  const u = `${t.shotTitle} ${t.prompt}`, h = id(
    o,
    u,
    t.preferredStrengthTags
  ), m = [...l].sort((p, E) => {
    const C = Ta(E, h, i) - Ta(p, h, i);
    return C !== 0 ? C : p.modelId.localeCompare(E.modelId);
  }), g = t.dispatchMode ?? a.defaultDispatchMode, _ = Math.min(3, Math.max(1, a.maxConcurrentCompareModels));
  let y;
  if (g === "multi_model" && m.length >= 2 && _ >= 2) {
    y = [];
    let p = 0;
    for (const E of m) {
      if (y.length >= _) break;
      const C = E.estimatedUnitCostUsd ?? 0;
      t.remainingBudgetUsd !== void 0 && y.length >= 1 && p + C > t.remainingBudgetUsd + 1e-12 || (y.push(E), p += C);
    }
  } else
    y = [m[0]];
  const v = Number(
    y.reduce((p, E) => p + (E.estimatedUnitCostUsd ?? 0), 0).toFixed(6)
  ), T = y.length >= 2 ? "fal_multi_model_compare" : "fal_single", N = y.map((p) => p.displayName).join("、");
  return Ce.parse({
    shotId: t.shotId,
    shotSemanticClass: o,
    chosenChannel: T,
    selectedModelIds: y.map((p) => p.modelId),
    estimatedCostUsd: v,
    rationaleZh: T === "fal_multi_model_compare" ? `识别为「${mt(o)}」，从用户已勾选模型池中并发选择 ${y.length} 路模型对比（${N}），合计预估 $${v.toFixed(2)}。` : `识别为「${mt(o)}」，从用户已勾选模型池中按需选用「${N}」，预估 $${v.toFixed(2)}。`
  });
}
const lc = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), sd = k([
  "bot_chat_handoff",
  "native_host_card"
]), rd = k([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), Do = k([
  "native_host_cli",
  "safe_bridge_guided"
]), dd = k([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), cd = k(["orca_group", "custom_bots"]), ld = I({
  botId: n().min(1),
  displayName: n().min(1),
  agent: n().min(1),
  specialtySummary: n().min(1),
  hasVideoStudioMcp: A(),
  installedOvsSkills: b(n().min(1)),
  soulCapabilityTag: A().optional(),
  paused: A().optional(),
  linkState: vo.optional(),
  hostLabel: n().min(1).optional(),
  isRemoteHost: A().optional(),
  server: ko.optional(),
  groupMemberChatId: n().min(1).optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict();
I({
  groupId: n().min(1),
  name: n().min(1),
  groupKind: cd.optional(),
  hostLabel: n().min(1).optional(),
  isRemoteHost: A().optional(),
  serverOn: n().min(1).optional(),
  sourceMode: Do,
  replyMode: n().min(1).optional(),
  members: b(ld),
  isVideoStudioCapable: A().optional()
}).strict();
const oa = k([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), ud = I({
  roleKey: n().min(1),
  defaultName: n().min(1),
  isDefaultLead: A(),
  purposeOneLine: n().min(1),
  doesSummary: n().min(1),
  reportsSummary: n().min(1),
  requiredSkills: b(n().min(1)),
  recommendedAgent: n().min(1).optional()
}).strict(), md = I({
  perTask: f().finite().positive(),
  project: f().finite().positive()
}).strict(), pd = I({
  templateId: oa,
  titleZh: n().min(1),
  summaryZh: n().min(1),
  defaultGroupName: n().min(1),
  recommendedBudgetCapUsd: md,
  members: b(ud).min(1)
}).strict(), fd = I({
  roleKey: n().min(1),
  requestedName: n().min(1),
  displayName: n().min(1),
  botId: n().min(1).optional(),
  state: dd,
  isDefaultLead: A(),
  hasVideoStudioMcp: A(),
  offerCommandPreview: n().min(1).optional(),
  errorMessageZh: n().min(1).optional(),
  retryable: A().optional()
}).strict(), Fo = I({
  suggestedGroupName: n().min(1),
  memberDisplayNames: b(n().min(1)),
  starterPromptZh: n().min(1)
}).strict(), uc = I({
  ok: A(),
  mode: sd,
  cardPoppedInOrca: A(),
  invokedOfferCli: A(),
  botPromptText: n().min(1),
  targetHintZh: n().min(1),
  offerCommands: b(n().min(1)),
  offerCommandPreview: n().min(1),
  messageZh: n().min(1)
}).strict(), mc = I({
  ok: A().optional(),
  mode: rd.optional(),
  cardPoppedInOrca: A().optional(),
  botPromptText: n().min(1).optional(),
  targetHintZh: n().min(1).optional(),
  offerCommands: b(n().min(1)).optional(),
  modeUsed: Do,
  groupName: n().min(1),
  linkedBotIds: b(n().min(1)),
  defaultResponderBotId: n().min(1).nullable(),
  memberStatuses: b(fd),
  guidedGroupSetupPayload: Fo.optional(),
  messageZh: n().min(1).optional()
}).strict();
I({
  groupId: n().min(1).max(160),
  groupName: n().trim().min(1).max(128).optional(),
  memberBotIds: b(n().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: n().min(1).max(128).nullable().optional(),
  attachMissingMcp: A().optional(),
  projectPath: n().min(1).nullable().optional()
}).strict();
I({
  templateId: oa,
  groupName: n().trim().min(1).max(128).optional(),
  selectedRoleKeys: b(n().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: ee(n().min(1).max(80), n().min(1).max(128)).optional(),
  defaultLeadRoleKey: n().min(1).max(80).optional(),
  worktreeSelector: n().max(240).optional(),
  attachMissingMcp: A().optional(),
  projectPath: n().min(1).nullable().optional(),
  retryRoleKeys: b(n().min(1).max(80)).max(16).optional()
}).strict();
const hd = I({
  roleKey: n().min(1).max(80),
  requestedName: n().min(1).max(128),
  isDefaultLead: A().optional()
}).strict();
I({
  templateId: oa,
  groupName: n().trim().min(1).max(128).optional(),
  memberRequests: b(hd).min(1).max(16).optional(),
  attachMissingMcp: A().optional(),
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
const na = /[\u0000-\u001f\u007f]/, Uo = /[;|&$`<>(){}[\]!*?~"']/, gd = /[/\\]|\.\./, Aa = 128, Id = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function _d(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (na.test(e))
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
  } : t.length > Aa ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Aa} 个字符。`
  } : gd.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Id
  } : t.startsWith("-") ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头。"
  } : Uo.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function ze(e) {
  const t = _d(e);
  if (!t.ok)
    throw new le({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function ia(e) {
  if (typeof e != "string")
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (na.test(e))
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
  if (Uo.test(t))
    throw new le({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const Sd = [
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
], bd = Object.freeze(
  Sd.map((e) => {
    const t = pd.parse(e);
    for (const a of t.members)
      ze(a.defaultName);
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
function pc(e) {
  return bd.find((t) => t.templateId === e);
}
function fc(e, t, a) {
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
  return Fo.parse({
    suggestedGroupName: o,
    memberDisplayNames: r,
    starterPromptZh: c
  });
}
const hc = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function gc(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${ze(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function sa(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || na.test(t))
    throw new le({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (Ao(t))
    throw new le({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function Ic(e) {
  const t = ze(e.name), a = sa(e.purpose), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? ia(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(a)}${o ? ` --worktree ${JSON.stringify(o)}` : ""}`;
}
function _c(e) {
  const t = ze(e.name), a = sa(e.purpose), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? ia(e.worktreeSelector) : void 0;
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
function Sc(e) {
  const t = ze(e.groupName), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? ia(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new le({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const o = e.members.map((s, d) => {
    const i = ze(s.name), c = sa(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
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
const vd = 65536;
I({
  text: n().min(1).max(vd)
}).strict();
I({
  ok: A(),
  error: n().optional()
}).strict();
export {
  yd as $,
  Ua as A,
  se as B,
  Md as C,
  zt as D,
  He as E,
  Za as F,
  Nd as G,
  Ad as H,
  Ea as I,
  Oa as J,
  La as K,
  Ki as L,
  rn as M,
  $d as N,
  Ee as O,
  nt as P,
  xn as Q,
  H as R,
  Rn as S,
  An as T,
  Ht as U,
  Wt as V,
  Od as W,
  qt as X,
  Hr as Y,
  jo as Z,
  zi as _,
  Y as a,
  Dd as a$,
  Ld as a0,
  Bd as a1,
  $o as a2,
  ic as a3,
  Te as a4,
  xe as a5,
  No as a6,
  sc as a7,
  Ut as a8,
  _t as a9,
  Po as aA,
  rc as aB,
  dc as aC,
  qe as aD,
  Jt as aE,
  cc as aF,
  Ct as aG,
  Ss as aH,
  Gd as aI,
  Kd as aJ,
  hs as aK,
  ac as aL,
  Zr as aM,
  oc as aN,
  nc as aO,
  Qd as aP,
  _r as aQ,
  ec as aR,
  oe as aS,
  jd as aT,
  _c as aU,
  gc as aV,
  pc as aW,
  Sc as aX,
  Ic as aY,
  fc as aZ,
  hc as a_,
  Sa as aa,
  Jd as ab,
  st as ac,
  aa as ad,
  $n as ae,
  Pd as af,
  Fd as ag,
  sr as ah,
  ir as ai,
  Hd as aj,
  bo as ak,
  ar as al,
  Tt as am,
  be as an,
  bd as ao,
  zd as ap,
  tc as aq,
  Ji as ar,
  es as as,
  jt as at,
  la as au,
  Zd as av,
  ti as aw,
  ai as ax,
  li as ay,
  mi as az,
  Xe as b,
  Wd as b0,
  lc as b1,
  Bt as b2,
  re as b3,
  qo as b4,
  br as b5,
  Rd as b6,
  hi as b7,
  gn as b8,
  Qo as b9,
  Jo as ba,
  Q as bb,
  ko as bc,
  wd as bd,
  Yd as be,
  dn as bf,
  qd as bg,
  Ed as bh,
  uc as bi,
  Co as bj,
  At as bk,
  _a as bl,
  le as bm,
  mc as bn,
  ze as bo,
  Xd as bp,
  xd as bq,
  Vd as br,
  Td as bs,
  _d as bt,
  vt as c,
  un as d,
  cn as e,
  kn as f,
  In as g,
  Os as h,
  On as i,
  F as j,
  M as k,
  Fa as l,
  Yt as m,
  Va as n,
  Ga as o,
  Et as p,
  Oe as q,
  Ud as r,
  fe as s,
  Vi as t,
  zo as u,
  zr as v,
  Cd as w,
  ft as x,
  Gi as y,
  Kt as z
};
