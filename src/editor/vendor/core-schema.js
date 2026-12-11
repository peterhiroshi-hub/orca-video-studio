/* Bundled offline from IcestoneTech/video-studio-core@505db1f2df2362e809a532ab435d36825d5f1134 (@ovs/workbench-ui) */
import { s as o, e as k, o as I, n as f, a as v, b as A, c as en, Z as Y, r as te, u as ge, t as tn, l as P, d as qe, f as Ne } from "./zod-vendor.js";
const an = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), on = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function wt(e, t = "$", a = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || a.has(e))
    return null;
  if (a.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = wt(e[n], `${t}[${n}]`, a);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (on.has(n))
      return `${t}.${n}`;
    const r = e[n], s = wt(r, `${t}.${n}`, a);
    if (s) return s;
  }
  return null;
}
const nn = Object.freeze([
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
function sn(e) {
  for (const t of nn)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function De(e, t) {
  return o().trim().min(e).max(t).superRefine((a, n) => {
    const r = sn(a);
    r && n.addIssue({
      code: Y.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const Dt = o().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), rn = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], Ua = k(rn), dn = I({
  id: Dt,
  label: De(1, 48),
  layer: f().int().min(0).max(5).optional()
}).strict(), cn = I({
  from: Dt,
  to: Dt,
  label: De(0, 32).optional()
}).strict(), ln = v(f().finite().min(-1e6).max(1e6)).min(1).max(6), un = I({
  templateId: Ua,
  title: De(1, 120).default("公式与架构推导"),
  subtitle: De(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: v(De(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: v(De(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: v(dn).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: v(cn).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: v(ln).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: an.default("#38BDF8"),
  durationSec: f().finite().min(0.5).max(30).default(4),
  preferManim: A().optional()
}).strict(), Fe = en().superRefine((e, t) => {
  const a = wt(e);
  a && t.addIssue({
    code: Y.custom,
    message: `Forbidden prototype pollution key at ${a}`
  });
}).pipe(un), Kd = I({
  available: A(),
  healthy: A(),
  version: o().max(120).nullable(),
  binaryPath: o().max(512).nullable(),
  reason: o().max(400),
  checkedAt: o().min(1).max(64)
}).strict();
function lt(e) {
  return Object.freeze(Fe.parse(e));
}
const mn = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: lt({
      templateId: "formula_derivation",
      title: "导数与梯度推导",
      subtitle: "BUILT-IN OFFLINE ENGINE · OPTIONAL MANIM UPGRADE",
      equations: [
        "f(x) = x^2 + 2x + 1",
        "f(x) = (x + 1)^2",
        "f'(x) = 2(x + 1)"
      ],
      steps: ["原始二次函数", "配方化简结构", "求导得到斜率"],
      accentColor: "#38BDF8",
      durationSec: 4,
      preferManim: !0
    }),
    sceneSchema: Fe
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: lt({
      templateId: "vector_coordinate_transform",
      title: "线性变换与基向量",
      subtitle: "T(v) = A · v  |  2D BASIS TRANSFORM",
      equations: ["v' = A v", "det(A) = 3.0"],
      steps: ["标准正交基", "矩阵线性映射", "面积缩放比例"],
      matrixValues: [
        [2, 0.8],
        [0.2, 1.5]
      ],
      accentColor: "#34D399",
      durationSec: 4,
      preferManim: !0
    }),
    sceneSchema: Fe
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: lt({
      templateId: "architecture_data_flow",
      title: "视频制片渐进式架构",
      subtitle: "LOCAL $0.00 BASELINE -> OPTIONAL MANIM ENHANCED",
      nodes: [
        { id: "ingest", label: "素材接入", layer: 0 },
        { id: "router", label: "渐进路由", layer: 1 },
        { id: "render", label: "透明渲染", layer: 2 },
        { id: "mux", label: "FFmpeg 合成", layer: 3 }
      ],
      edges: [
        { from: "ingest", to: "router", label: "Schema" },
        { from: "router", to: "render", label: "Alpha" },
        { from: "render", to: "mux", label: "ProRes/MP4" }
      ],
      accentColor: "#A78BFA",
      durationSec: 4,
      preferManim: !0
    }),
    sceneSchema: Fe
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: lt({
      templateId: "algorithm_matrix_steps",
      title: "注意力矩阵计算步进",
      subtitle: "Attention(Q, K, V) = softmax(QK^T / sqrt(d)) V",
      steps: ["计算内积 QK^T", "缩放与归一化", "加权汇聚输出"],
      matrixValues: [
        [0.82, 0.14, 0.04],
        [0.19, 0.71, 0.1],
        [0.08, 0.24, 0.68]
      ],
      accentColor: "#FBBF24",
      durationSec: 4,
      preferManim: !0
    }),
    sceneSchema: Fe
  })
]), pn = new Map(
  mn.map((e) => [e.id, e])
);
function zd(e) {
  const t = Ua.parse(e), a = pn.get(t);
  if (!a)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return a;
}
const fn = new Uint32Array([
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
function Ft(e) {
  const t = [];
  for (let a = 0; a < e.length; a += 1) {
    let n = e.charCodeAt(a);
    if (n < 128)
      t.push(n);
    else if (n < 2048)
      t.push(192 | n >> 6, 128 | n & 63);
    else if (n >= 55296 && n <= 56319 && a + 1 < e.length && e.charCodeAt(a + 1) >= 56320 && e.charCodeAt(a + 1) <= 57343) {
      const r = e.charCodeAt(a + 1);
      a += 1, n = 65536 + (n - 55296 << 10 | r - 56320), t.push(
        240 | n >> 18,
        128 | n >> 12 & 63,
        128 | n >> 6 & 63,
        128 | n & 63
      );
    } else
      t.push(
        224 | n >> 12,
        128 | n >> 6 & 63,
        128 | n & 63
      );
  }
  return new Uint8Array(t);
}
function le(e, t) {
  return e >>> t | e << 32 - t;
}
function gt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), a = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, a, !1);
  let d = 1779033703, i = 3144134277, c = 1013904242, l = 2773480762, m = 1359893119, p = 2600822924, u = 528734635, h = 1541459225;
  const _ = new Uint32Array(64);
  for (let R = 0; R < n; R += 64) {
    for (let D = 0; D < 16; D += 1)
      _[D] = s.getUint32(R + D * 4, !1);
    for (let D = 16; D < 64; D += 1) {
      const F = le(_[D - 15], 7) ^ le(_[D - 15], 18) ^ _[D - 15] >>> 3, L = le(_[D - 2], 17) ^ le(_[D - 2], 19) ^ _[D - 2] >>> 10;
      _[D] = _[D - 16] + F + _[D - 7] + L >>> 0;
    }
    let g = d, N = i, y = c, x = l, O = m, E = p, b = u, w = h;
    for (let D = 0; D < 64; D += 1) {
      const F = le(O, 6) ^ le(O, 11) ^ le(O, 25), L = O & E ^ ~O & b, ce = w + F + L + fn[D] + _[D] >>> 0, Ie = le(g, 2) ^ le(g, 13) ^ le(g, 22), _e = g & N ^ g & y ^ N & y, Pe = Ie + _e >>> 0;
      w = b, b = E, E = O, O = x + ce >>> 0, x = y, y = N, N = g, g = ce + Pe >>> 0;
    }
    d = d + g >>> 0, i = i + N >>> 0, c = c + y >>> 0, l = l + x >>> 0, m = m + O >>> 0, p = p + E >>> 0, u = u + b >>> 0, h = h + w >>> 0;
  }
  const T = new Uint8Array(32), S = new DataView(T.buffer), C = [d, i, c, l, m, p, u, h];
  for (let R = 0; R < 8; R += 1)
    S.setUint32(R * 4, C[R], !1);
  return T;
}
function La(e) {
  let t = "";
  for (let a = 0; a < e.length; a += 1)
    t += e[a].toString(16).padStart(2, "0");
  return t;
}
function oe(e) {
  return La(gt(Ft(e)));
}
function hn(e, t) {
  let n = Ft(e);
  n.length > 64 && (n = gt(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), d = new Uint8Array(64);
  for (let p = 0; p < 64; p += 1)
    s[p] = r[p] ^ 54, d[p] = r[p] ^ 92;
  const i = Ft(t), c = new Uint8Array(64 + i.length);
  c.set(s, 0), c.set(i, 64);
  const l = gt(c), m = new Uint8Array(64 + l.length);
  return m.set(d, 0), m.set(l, 64), La(gt(m));
}
function St(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : St(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${St(t[n])}`).join(",")}}`;
}
const _a = Object.freeze({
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
  const a = t.startsWith("clip:") ? t.slice(5) : t, n = _a[a] ?? _a[a.toLowerCase()];
  if (n)
    return n;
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
const Ge = 1e-6, at = Number.MAX_SAFE_INTEGER, z = I({
  value: f().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: f().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(Ge, {
    message: `RationalTime.rate must be >= ${Ge}`
  }).max(at, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), ne = I({
  startTime: z,
  duration: z.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), gn = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function He(e) {
  return e < 0n ? -e : e;
}
function Ba(e, t) {
  let a = He(e), n = He(t);
  for (; n !== 0n; ) {
    const r = a % n;
    a = n, n = r;
  }
  return a === 0n ? 1n : a;
}
function In(e, t) {
  return e === 0n || t === 0n ? 0n : He(e / Ba(e, t) * t);
}
function Ke(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = t < 0n ? -1n : 1n, n = e * a, r = He(t), s = Ba(n, r);
  return { num: n / s, den: r / s };
}
function se(e) {
  if (!Number.isFinite(e) || e < Ge || e > at)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${Ge}, ${at}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of gn)
    if (Math.abs(e - l.approx) < 1e-6)
      return Ke(l.num, l.den);
  const t = e.toString().toLowerCase(), [a = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", d = ""] = a.split("."), i = BigInt(s + d);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const c = r - d.length;
  return c >= 0 ? { num: i * 10n ** BigInt(c), den: 1n } : Ke(i, 10n ** BigInt(-c));
}
function Ue(e, t) {
  const a = Number(e);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return a;
}
function fe(e) {
  z.parse(e);
  const t = se(e.rate);
  return Ke(BigInt(e.value) * t.den, t.num);
}
function M(e, t) {
  return z.parse({ value: e, rate: t });
}
function U(e, t) {
  return ne.parse({ startTime: e, duration: t });
}
function qt(e, t, a) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return a === "floor" ? e < 0n ? n - 1n : n : a === "ceil" ? e > 0n ? n + 1n : n : He(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function Za(e, t, a = "nearest") {
  z.parse(e);
  const n = se(t), r = se(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, d = n.den * r.num, i = qt(s, d, a);
  return {
    value: Ue(i, "rescaleRationalTime"),
    rate: t
  };
}
function _n(e, t) {
  const a = fe(e), n = fe(t), r = a.num * n.den, s = n.num * a.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function Va(e, t, a, n) {
  z.parse(e), z.parse(t);
  const r = se(e.rate), s = se(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + a * BigInt(t.value), h = {
      value: Ue(u, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? h : Za(h, n, "nearest");
  }
  const d = fe(e), i = fe(t), c = Ke(
    d.num * i.den + a * i.num * d.den,
    d.den * i.den
  );
  if (n !== void 0) {
    const u = se(n), h = c.num * u.num, _ = c.den * u.den, T = qt(h, _, "nearest");
    return {
      value: Ue(T, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = In(r.num, s.num), m = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(m) && c.num * l % c.den === 0n) {
    const u = c.num * l / c.den;
    return {
      value: Ue(u, "combineRationalTimes(commonRate)"),
      rate: m
    };
  }
  const p = Number(c.den);
  if (Number.isSafeInteger(p) && p > 0)
    return {
      value: Ue(c.num, "combineRationalTimes(exactDen)"),
      rate: p
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${c.den.toString()}`
  );
}
function Wt(e, t, a) {
  return Va(e, t, 1n, a);
}
function jd(e, t, a) {
  return Va(e, t, -1n, a);
}
function ze(e) {
  const t = fe(e);
  return Number(t.num) / Number(t.den);
}
function he(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const a = se(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), p = BigInt(i.replace(".", "")) * s;
    return Ke(p, m);
  })(), r = qt(n.num * a.num, n.den * a.den, "nearest");
  return {
    value: Ue(r, "secondsToRationalTime"),
    rate: t
  };
}
function It(e) {
  return ne.parse(e), Wt(e.startTime, e.duration);
}
function ba(e, t) {
  return Ke(e.num * t.den + t.num * e.den, e.den * t.den);
}
function Sa(e, t) {
  const a = e.num * t.den, n = t.num * e.den;
  return a < n ? -1 : a > n ? 1 : 0;
}
function Yt(e, t) {
  if (ne.parse(e), ne.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const a = fe(e.startTime), n = ba(a, fe(e.duration)), r = fe(t.startTime), s = ba(r, fe(t.duration));
  return Sa(a, s) < 0 && Sa(r, n) < 0;
}
function ut(e) {
  return e.toString().padStart(2, "0");
}
function qd(e) {
  z.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), a = e.value < 0, n = He(BigInt(e.value)), r = n % t, s = n / t, d = s % 60n, i = s / 60n, c = i % 60n, l = i / 60n;
  return `${a ? "-" : ""}${ut(l)}:${ut(c)}:${ut(d)}:${ut(r)}`;
}
const bn = [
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
], Sn = k(bn), vn = k([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), kn = I({
  smoothness: f().finite().min(0).max(1).optional(),
  strength: f().finite().min(0).max(1).optional(),
  squaresX: f().int().min(2).max(64).optional(),
  squaresY: f().int().min(2).max(64).optional(),
  colorHex: o().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), va = I({
  id: o().trim().min(1),
  presetId: Sn,
  durationSec: f().finite().gt(0).max(30),
  durationFrames: f().int().positive().max(1800).optional(),
  easing: vn.default("easeInOut"),
  params: kn.optional()
}).strict(), Xt = Object.freeze([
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
]), Cn = new Map(Xt.map((e) => [e.presetId, e]));
function Wd() {
  return Xt;
}
function Yd(e) {
  return Cn.get(e) ?? Xt[0];
}
const _t = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), yn = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], An = k(yn), Tn = I({
  enabled: A().default(!1),
  intensity: f().finite().min(0).max(5).default(1.2),
  luminanceThreshold: f().finite().min(0).max(1).default(0.35),
  radius: f().finite().min(0).max(2).default(0.65)
}).strict(), xn = I({
  enabled: A().default(!1),
  intensity: f().finite().min(0).max(1).default(0.35),
  delayMinSec: f().finite().min(0).max(10).default(0.4),
  delayMaxSec: f().finite().min(0).max(10).default(1.2)
}).strict(), En = I({
  enabled: A().default(!1),
  opacity: f().finite().min(0).max(1).default(0.18),
  premultiply: A().default(!0)
}).strict(), Rn = I({
  enabled: A().default(!1),
  focusDistance: f().finite().min(0).max(1).default(0.02),
  focalLength: f().finite().min(1e-3).max(1).default(0.045),
  bokehScale: f().finite().min(0).max(12).default(2.4)
}).strict(), Nn = I({
  enabled: A().default(!1),
  offset: f().finite().min(0).max(1).default(0.32),
  darkness: f().finite().min(0).max(1).default(0.55)
}).strict(), Mn = I({
  enabled: A().default(!1),
  density: f().finite().min(0).max(1).default(0.92),
  decay: f().finite().min(0).max(1).default(0.9),
  weight: f().finite().min(0).max(1).default(0.38),
  exposure: f().finite().min(0).max(2).default(0.55)
}).strict(), yt = I({
  bloom: Tn.default({}),
  glitch: xn.default({}),
  noise: En.default({}),
  depthOfField: Rn.default({}),
  vignette: Nn.default({}),
  godRays: Mn.default({})
}).strict(), Xd = Object.freeze(
  yt.parse({})
);
function Qd(e) {
  return yt.parse(e ?? {});
}
const On = I({
  presetId: An,
  headline: o().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: o().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: _t.default("#38BDF8"),
  cameraOrbitDeg: f().finite().min(-180).max(180).default(24),
  fov: f().finite().min(20).max(110).default(45),
  fontScale: f().finite().min(0.4).max(3).default(1),
  postprocessing: yt.default({}),
  durationSec: f().finite().min(0.5).max(30).default(3)
}).strict(), Pn = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], $n = k(
  Pn
), wn = I({
  label: o().trim().min(1).max(24),
  value: f().finite().min(0).max(1e6)
}).strict(), Dn = I({
  title: o().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: o().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: _t.default("#38BDF8"),
  secondaryColor: _t.default("#A78BFA"),
  textColor: _t.default("#F8FAFC"),
  bpm: f().finite().min(40).max(240).default(120),
  beatTimesSec: v(f().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: v(o().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: v(wn).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: v(o().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: k(["bar", "line"]).default("bar"),
  durationSec: f().finite().min(0.5).max(30).default(3),
  transparentBg: A().default(!0)
}).strict(), Jd = I({
  templateId: $n,
  params: Dn.default({})
}).strict(), it = k([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Fn = k([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), Un = k([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Ln = k([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), Ga = I({
  uri: o().min(1),
  kind: k(["video", "audio", "image", "generated", "missing"]),
  availableRange: ne.optional(),
  mimeType: o().min(1).optional(),
  metadata: te(o(), ge()).optional()
}), Bn = I({
  id: o().min(1),
  clipId: o().min(1),
  batchId: o().min(1).optional(),
  variantId: o().min(1).optional(),
  providerId: it,
  label: o().min(1),
  status: Un,
  mediaRef: Ga,
  prompt: o().optional(),
  seed: f().int().optional(),
  score: f().min(0).max(1).optional(),
  createdAt: o().min(1)
}), Ha = I({
  id: o().min(1).default("beat_0"),
  time: z,
  strength: f().finite().min(0).max(1),
  barIndex: f().int().nonnegative().default(0),
  beatIndex: f().int().nonnegative().default(0),
  isDownbeat: A(),
  bpmEstimate: f().finite().positive().optional()
}), Zn = I({
  id: o().min(1),
  range: ne,
  text: o().min(1),
  speaker: o().min(1).optional(),
  style: I({
    position: k(["bottom", "top", "center"]).default("bottom"),
    color: o().default("#FFFFFF"),
    fontSize: f().positive().default(24)
  }).optional()
}), Ka = I({
  id: o().min(1),
  name: o().min(1),
  kind: Ln,
  time: z,
  duration: z.optional(),
  color: o().optional(),
  note: o().optional(),
  beat: Ha.optional()
}), Vn = I({
  id: o().min(1),
  name: o().min(1),
  sourceRange: ne,
  timelineStart: z,
  mediaRef: Ga,
  activeTakeId: o().min(1).nullable().optional(),
  takes: v(Bn).default([]),
  nodeGraphId: o().min(1).nullable().optional(),
  markers: v(Ka).default([]),
  subtitleCues: v(Zn).default([]),
  beatMarkers: v(Ha).default([]),
  transitionIn: va.optional(),
  transitionOut: va.optional(),
  motion3D: On.optional(),
  mathExplainer: Fe.optional(),
  postprocessing: yt.optional(),
  enabled: A().default(!0),
  metadata: te(o(), ge()).optional()
}), za = I({
  id: o().min(1),
  name: o().min(1),
  kind: Fn,
  clips: v(Vn).default([]),
  markers: v(Ka).default([]),
  muted: A().default(!1),
  solo: A().default(!1),
  locked: A().default(!1),
  metadata: te(o(), ge()).optional()
}), Gn = k([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Hn = k([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Kn = I({
  id: o().min(1),
  batchId: o().min(1),
  providerId: it,
  modelName: o().min(1),
  status: Gn,
  seed: f().int().optional(),
  costEstimateUsd: f().nonnegative().optional(),
  latencyMs: f().nonnegative().optional(),
  assetUri: o().min(1).optional(),
  thumbnailUri: o().min(1).optional(),
  error: o().optional(),
  createdAt: o().min(1),
  completedAt: o().min(1).optional()
}), ec = I({
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: k(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  fps: f().positive().default(24),
  seed: f().int().optional(),
  referenceImageUri: o().min(1).optional(),
  providerOptions: te(o(), ge()).optional()
}), zn = I({
  id: o().min(1),
  projectId: o().min(1),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: k(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  providers: v(it).min(1),
  variants: v(Kn).default([]),
  status: Hn,
  createdAt: o().min(1)
});
I({
  maxDurationSeconds: f().positive(),
  supportsImageToVideo: A(),
  supportsNegativePrompt: A(),
  supportsSeed: A(),
  maxConcurrentJobs: f().int().positive()
});
const Je = tn([f(), f(), f()]), Qt = I({
  lift: Je.default([0, 0, 0]),
  gamma: Je.default([1, 1, 1]),
  gain: Je.default([1, 1, 1]),
  exposure: f().min(-6).max(6).default(0),
  contrast: f().min(0).max(3).default(1),
  saturation: f().min(0).max(3).default(1),
  temperature: f().min(-100).max(100).default(0),
  tint: f().min(-100).max(100).default(0),
  highlights: f().min(-1).max(1).default(0),
  shadows: f().min(-1).max(1).default(0),
  lutIntensity: f().min(0).max(1).default(1)
}), jn = Qt.parse({}), Jt = I({
  id: o().min(1),
  title: o().min(1),
  size: f().int().min(2).max(65),
  domainMin: Je.default([0, 0, 0]),
  domainMax: Je.default([1, 1, 1]),
  data: v(f().finite())
}).superRefine((e, t) => {
  const a = e.size * e.size * e.size * 3;
  e.data.length !== a && t.addIssue({
    code: Y.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${a}), received ${e.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const r = e.domainMin[n], s = e.domainMax[n];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: Y.custom,
      path: ["domainMax", n],
      message: `CubeLut3D.domainMax[${n}] must be greater than domainMin[${n}]`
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
const qn = k([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Wn = I({
  x: f().finite(),
  y: f().finite()
}), Me = I({
  id: o().min(1),
  label: o().min(1),
  position: Wn,
  enabled: A().default(!0)
}), Yn = Me.extend({
  kind: P("input"),
  params: I({
    sourceSlot: o().min(1).default("primary")
  })
}), Xn = Me.extend({
  kind: P("color_grade"),
  params: Qt
}), Qn = Me.extend({
  kind: P("lut_3d"),
  params: I({
    lutId: o().min(1).nullable(),
    intensity: f().min(0).max(1).default(1)
  })
}), Jn = Me.extend({
  kind: P("transform"),
  params: I({
    translateX: f().finite().default(0),
    translateY: f().finite().default(0),
    scaleX: f().finite().default(1),
    scaleY: f().finite().default(1),
    rotationDeg: f().finite().default(0),
    opacity: f().min(0).max(1).default(1)
  })
}), ei = Me.extend({
  kind: P("blend"),
  params: I({
    mode: qn.default("normal"),
    opacity: f().min(0).max(1).default(1)
  })
}), ti = Me.extend({
  kind: P("blur"),
  params: I({
    radius: f().min(0).max(256).default(0),
    direction: k(["both", "horizontal", "vertical"]).default("both")
  })
}), ai = Me.extend({
  kind: P("output"),
  params: I({
    colorspace: k(["rec709", "srgb", "p3"]).default("rec709")
  })
}), oi = qe("kind", [
  Yn,
  Xn,
  Qn,
  Jn,
  ei,
  ti,
  ai
]), ni = I({
  id: o().min(1),
  fromNodeId: o().min(1),
  fromPort: o().min(1).default("out"),
  toNodeId: o().min(1),
  toPort: o().min(1).default("in")
}), ja = I({
  id: o().min(1),
  name: o().min(1),
  nodes: v(oi),
  edges: v(ni)
});
function qa(e, t, a = 2) {
  const n = [], r = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let d = 0; d < a; d++)
      for (let i = 0; i < a; i++)
        n.push(i / r, d / r, s / r);
  return Jt.parse({
    id: e,
    title: t,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const B = f().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), tc = k([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Wa = k([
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
const ii = k([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), si = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, ea = I({
  id: o().min(1),
  displayName: o().min(1),
  tier: Wa,
  connectorId: o().min(1),
  externalVoiceId: o().min(1),
  referenceSampleUri: o().min(1).optional(),
  language: o().regex(
    si,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: f().finite().min(0.5).max(2),
  emotion: ii,
  pitchSemitones: f().finite().min(-6).max(6),
  locked: A()
}), ri = I({
  enabled: A(),
  dialogueTrackIds: v(o().min(1)),
  bgmTrackIds: v(o().min(1)),
  attenuationDb: f().finite().max(0),
  attackMs: f().finite().nonnegative(),
  releaseMs: f().finite().nonnegative(),
  thresholdDb: f().finite().max(0)
}), Ya = Ne([
  P(48e3),
  P(44100)
]), ta = I({
  sampleRateHz: Ya,
  targetLufs: f().finite(),
  truePeakDbtp: f().finite().max(0),
  loudnessRangeLu: f().finite().positive(),
  ducking: ri
});
I({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  loudnessRangeLu: f().finite().nonnegative(),
  withinTolerance: A()
});
const di = k([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), ac = I({
  word: o().min(1),
  startTime: z,
  endTime: z,
  confidence: f().finite().min(0).max(1)
}).superRefine((e, t) => {
  ze(e.endTime) < ze(e.startTime) && t.addIssue({
    code: Y.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), ci = I({
  tier: Wa,
  connectorId: o().min(1),
  measuredDriftMs: f().finite().nonnegative().optional()
}), Xa = I({
  id: o().min(1),
  kind: di,
  videoTrackId: o().min(1),
  videoClipId: o().min(1),
  audioTrackId: o().min(1),
  audioClipId: o().min(1),
  videoTime: z,
  audioTime: z,
  toleranceMs: f().finite().positive().default(42),
  provenance: ci.optional()
}), oc = I({
  videoDurationMs: f().finite().nonnegative(),
  audioDurationMs: f().finite().nonnegative(),
  driftMs: f().finite().nonnegative(),
  fps: f().finite().positive(),
  sampleRateHz: Ya,
  maxAllowedDriftMs: f().finite().positive(),
  withinOneFrame: A(),
  measuredAt: o().min(1).optional()
}), At = k([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), li = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], ui = /^clip:[A-Za-z0-9._:-]+$/, mi = /^track:[VAST][1-9]\d*$/, st = Ne([
  k(li),
  o().regex(
    mi,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  o().regex(
    ui,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), pi = k([
  "working",
  "waiting_approval",
  "idle"
]), fi = I({
  x: f().finite().min(0).max(1),
  y: f().finite().min(0).max(1)
}), hi = I({
  botId: o().min(1),
  role: At,
  displayNameZh: o().min(1),
  colorHex: o().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: pi,
  targetAnchor: st,
  relativeOffset: fi.optional(),
  actionBubbleZh: o().min(1),
  progressPct: f().finite().min(0).max(100).optional(),
  updatedAtIso: o().min(1),
  ttlMs: f().int().positive().default(8e3)
}), gi = I({
  id: o().min(1),
  botId: o().min(1),
  role: At,
  targetAnchor: st,
  summaryZh: o().min(1),
  timestampIso: o().min(1),
  proposalId: o().min(1).optional()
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
}), Ii = k([
  "propose_only",
  "human_confirmed_apply"
]), _i = I({
  lutId: o().min(1).nullable().optional(),
  lutStrength: f().finite().min(0).max(1).optional(),
  exposure: f().finite().min(-2).max(2).optional(),
  contrast: f().finite().min(0.5).max(1.5).optional(),
  saturation: f().finite().min(0).max(2).optional(),
  temperature: f().finite().min(-1).max(1).optional(),
  tint: f().finite().min(-1).max(1).optional(),
  lift: f().finite().min(-0.5).max(0.5).optional(),
  gamma: f().finite().min(0.5).max(2).optional(),
  gain: f().finite().min(0.5).max(2).optional()
}), bi = I({
  targetLufs: Ne([P(-14), P(-16)]).optional(),
  duckingEnabled: A().optional(),
  duckingAttenuationDb: f().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: f().finite().min(0.5).max(2).optional()
}), Si = k([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), vi = I({
  action: Si,
  trackId: o().min(1),
  clipId: o().min(1).optional(),
  payload: te(o(), ge())
}), re = I({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mode: Ii,
  expectedRevision: B,
  gradeParams: _i.optional(),
  audioMixParams: bi.optional(),
  timelineEdits: v(vi).optional(),
  summaryZh: o().min(1).optional(),
  targetAnchor: st.optional()
}), ki = k([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Ci = k([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), yi = I({
  hostMode: Ci,
  orcaRuntimeDetected: A(),
  connectedBotNames: v(o()),
  boundProjectPath: o().nullable(),
  liveSyncPhase: ki,
  lastSyncAtIso: o().min(1).optional(),
  errorMessage: o().optional()
}), nc = "orca plugin install peterhiroshi-hub/orca-video-studio", Qa = k([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), ic = I({
  status: Qa,
  orcaAppInstalled: A(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1)
}), Ai = k([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), Ti = I({
  status: Ai,
  repoFullName: o().min(1).optional(),
  branch: o().min(1).optional(),
  lastCommitSha: o().min(1).optional(),
  lastCommitSummary: o().optional(),
  pendingChangeSummary: v(o()).optional(),
  openPrUrl: o().min(1).optional(),
  authGuidanceText: o().optional(),
  managedByBot: A(),
  lastSyncedAtIso: o().min(1).optional()
}), xi = k([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Ei = k(["private", "public"]), Ri = I({
  action: xi,
  projectFilePath: o().min(1),
  repoFullName: o().min(1).optional(),
  visibility: Ei.optional(),
  branchName: o().min(1).optional(),
  commitMessage: o().min(1).optional(),
  prTitle: o().min(1).optional(),
  prBody: o().optional(),
  includeExports: A().default(!0)
}).strict(), sc = [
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
], Ni = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function rc(e) {
  const t = e.projectFilePath.trim(), a = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : Ni).map((i, c) => {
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
const Mi = k([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), Ja = k([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Oi = /^[0-9a-fA-F]{64}$/, Pi = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, eo = I({
  id: o().min(1),
  kind: Mi,
  name: o().min(1),
  description: o(),
  canonicalTraitTokens: v(o().min(1)).default([]),
  referenceUris: v(o().min(1)).default([]),
  contentSha256: o().regex(
    Oi,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: v(
    o().regex(
      Pi,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: o().min(1).optional(),
  seedAnchor: f().int().optional(),
  framingAnchor: Ja.optional(),
  metadata: te(o(), ge()).optional()
}), $i = k(["project", "track", "clip"]), wi = k(["strict", "guided"]), to = I({
  id: o().min(1),
  assetId: o().min(1),
  scope: $i,
  targetId: o().min(1).optional(),
  strength: wi,
  weight: f().finite().min(0).max(1),
  enabled: A()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: Y.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
k([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
k(["error", "warning"]);
const ka = {
  project: 1,
  track: 2,
  clip: 3
}, Di = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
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
  const n = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, n);
  const r = e, s = Object.keys(r);
  for (let d = 0; d < s.length; d += 1) {
    const i = s[d], c = we(r[i], t);
    i === "__proto__" ? Object.defineProperty(n, i, {
      value: c,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[i] = c;
  }
  return Object.freeze(n);
}
function Ot(e) {
  return we(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Fi(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function dc(e, t, a = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const m of e)
    n.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!Fi(m, a))
      continue;
    const p = r.get(m.assetId);
    p ? p.push(m) : r.set(m.assetId, [m]);
  }
  const s = [...r.keys()].sort(
    (m, p) => m.localeCompare(p)
  ), d = [], i = [], c = [];
  for (const m of s) {
    const p = r.get(m) ?? [];
    if (p.length === 0)
      continue;
    let u = p[0], h = ka[u.scope];
    const _ = [];
    for (let C = 1; C < p.length; C += 1) {
      const R = p[C], g = ka[R.scope];
      g > h ? (u = R, h = g, _.length = 0) : g === h && (_.push(u), u = R);
    }
    _.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Multiple enabled '${u.scope}' locks target asset '${m}'; '${u.id}' overrides [${_.map((C) => C.id).join(", ")}].`
      })
    );
    const T = p.filter((C) => C.id !== u.id).map((C) => C.id), S = n.get(m) ?? null;
    if (!S)
      i.push(
        Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: "error",
          lockId: u.id,
          assetId: m,
          scope: u.scope,
          message: `ConsistencyLock '${u.id}' references missing assetId '${m}'.`
        })
      );
    else if (Di.has(S.kind)) {
      if (S.referenceUris.filter(
        (R) => typeof R == "string" && R.trim().length > 0
      ).length === 0) {
        const R = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: u.strength === "strict" ? "error" : "warning",
          lockId: u.id,
          assetId: m,
          scope: u.scope,
          message: `Asset '${S.id}' (${S.kind}) has no valid referenceUris required by ${u.strength} ConsistencyLock '${u.id}'.`
        });
        R.severity === "error" ? i.push(R) : c.push(R);
      }
    } else if (S.kind === "brand_palette" && (!S.brandHexColors || S.brandHexColors.length === 0)) {
      const C = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Brand palette asset '${S.id}' has no brandHexColors defined for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      C.severity === "error" ? i.push(C) : c.push(C);
    } else if (S.kind === "lut_preset" && !S.lutId) {
      const C = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `LUT preset asset '${S.id}' is missing lutId for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      C.severity === "error" ? i.push(C) : c.push(C);
    }
    d.push(
      Object.freeze({
        assetId: m,
        lock: Ot(u),
        asset: S ? Ot(S) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...T])
      })
    );
  }
  const l = Object.freeze([...i, ...c]);
  return Object.freeze({
    target: Ot(a),
    effectiveLocks: Object.freeze(d),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(c),
    issues: l
  });
}
const Re = "1.0.0", Ut = "1.0.0", X = "ovs.bridge.v1";
k([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const de = k(["human-workbench", "orca-plugin"]), me = k(["propose_only", "commit"]), ao = I({
  anchorKind: P("committed_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: ne
}), oo = I({
  anchorKind: P("committed_range"),
  trackId: o().min(1),
  timelineRange: ne
}), no = I({
  anchorKind: P("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1)
});
qe("anchorKind", [
  ao,
  oo,
  no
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
const Ui = qe("anchorKind", [
  ao,
  oo
]), Ca = I({
  bridgeProtocolVersion: P(Ut),
  coreSchemaVersion: P(Re),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedProjectRevision: B,
  targetAnchor: Ui,
  candidateRef: no,
  reason: o().optional()
}), aa = k([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Lt(e) {
  return e === "mock" ? "comfyui" : e;
}
const io = k([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Li = k(["Video", "Audio", "Subtitle"]), Bi = k([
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
const oa = I({
  anchorKind: P("saved_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: ne
}), so = I({
  anchorKind: P("saved_range"),
  trackId: o().min(1),
  timelineRange: ne
}), ro = I({
  anchorKind: P("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1),
  trackId: o().min(1).optional(),
  clipId: o().min(1).optional()
}), Zi = qe("anchorKind", [
  oa,
  so,
  ro
]), Vi = I({
  entityKind: P("saved_clip"),
  clipId: o().min(1),
  trackId: o().min(1),
  name: o().min(1),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  sourceBatchId: o().min(1).nullable(),
  sourceTakeId: o().min(1).nullable(),
  model: aa.nullable(),
  modelName: o().min(1).nullable().optional(),
  gradePreset: io,
  lutIntensity: f().min(0).max(1)
}), Gi = I({
  id: o().min(1),
  trackId: o().min(1),
  coreTrackId: o().min(1),
  name: o().min(1),
  kind: Li,
  clipIds: v(o().min(1)),
  clips: v(Vi)
}), co = I({
  entityKind: P("candidate_take"),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1),
  providerId: it,
  model: aa,
  modelName: o().min(1).optional(),
  prompt: o().min(1),
  status: Bi,
  durationSec: f().finite().positive(),
  score: f().min(0).max(1),
  latencyMs: f().nonnegative(),
  seed: f().int(),
  previewSummary: o().min(1),
  promotedClipId: o().min(1).nullable(),
  assetUri: o().min(1).optional()
}), Hi = I({
  batchId: o().min(1),
  prompt: o().min(1),
  status: o().min(1),
  mode: k(["core-linked", "standalone"]),
  createdAt: f().int().nonnegative(),
  models: v(aa),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  providers: v(it),
  takes: v(co)
}), Ki = I({
  mode: k(["core-linked", "standalone"]),
  workbenchUrl: o().min(1),
  reachable: A(),
  lastCheckedAt: f().int().nonnegative(),
  note: o()
}), zi = I({
  schemaVersion: P(X),
  coreSchemaVersion: P(Re),
  projectId: o().min(1),
  projectEpoch: o().min(1),
  projectName: o().min(1),
  fps: f().finite().positive(),
  revision: B,
  activeGradePreset: io,
  bridge: Ki,
  playhead: z,
  selectionAnchor: Zi.nullable(),
  tracks: v(Gi),
  batches: v(Hi),
  activeTakes: te(o(), o().nullable()),
  updatedAt: f().int().nonnegative()
}), ji = qe("anchorKind", [
  oa,
  so
]), lo = I({
  schemaVersion: P(X),
  operation: k(["studio.promote_take", "ovs_promote_take"]),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedRevision: B,
  targetAnchor: ji,
  candidateRef: ro,
  reason: o().optional()
}), uo = I({
  schemaVersion: P(X).optional(),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1).optional(),
  targetTrackId: o().min(1).optional(),
  expectedRevision: B,
  expectedProjectId: o().min(1).optional(),
  clipName: o().min(1).optional(),
  actor: de.optional(),
  applyMode: me.optional(),
  reason: o().optional()
});
Ne([
  lo,
  uo
]);
I({
  schemaVersion: P(X),
  operation: k(["studio.update_grade", "ovs_update_grade"]),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedRevision: B,
  targetAnchor: oa,
  graphId: o().min(1),
  nodeId: o().min(1),
  gradeParams: Qt.partial(),
  reason: o().optional()
});
const qi = I({
  schemaVersion: P(X),
  operation: k(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedRevision: B,
  assetReference: eo.optional(),
  lock: to,
  reason: o().optional()
}), Wi = I({
  schemaVersion: P(X),
  operation: k(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedRevision: B,
  voiceProfile: ea,
  audioMixSpec: ta.optional(),
  reason: o().optional()
}), Yi = I({
  schemaVersion: P(X),
  operation: k(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedRevision: B,
  syncAnchor: Xa,
  reason: o().optional()
});
I({
  schemaVersion: P(X),
  operation: k([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: de.optional(),
  projectId: o().min(1).optional(),
  capability: o().min(1).optional()
});
const Xi = I({
  schemaVersion: P(X),
  operation: k([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedRevision: B,
  connectorId: o().min(1).optional(),
  capability: o().min(1),
  toolName: o().min(1).optional(),
  args: te(o(), ge()),
  reason: o().optional()
}), mo = I({
  schemaVersion: P(X),
  operation: k(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: de,
  applyMode: me,
  projectId: o().min(1),
  expectedRevision: B,
  patch: re,
  reason: o().optional()
}).strict(), po = I({
  schemaVersion: P(X),
  operation: k(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: de,
  applyMode: me.default("propose_only"),
  projectId: o().min(1),
  expectedRevision: B,
  request: Ri,
  reason: o().optional()
}).strict();
Ne([
  qi,
  Wi,
  Yi,
  Xi,
  mo,
  po
]);
function ya(e, t) {
  const a = (t ? e.nodeGraphs.find((d) => d.id === t) : void 0) ?? e.nodeGraphs[0];
  let n = 0, r = a?.name ?? "";
  if (a) {
    const d = a.nodes.find((i) => i.kind === "lut_3d");
    if (d && d.kind === "lut_3d") {
      n = d.params.intensity;
      const i = d.params.lutId ? e.luts.find((c) => c.id === d.params.lutId) : void 0;
      i && (r = `${r} ${i.title}`);
    } else {
      const i = a.nodes.find((c) => c.kind === "color_grade");
      i && i.kind === "color_grade" && (n = i.params.lutIntensity);
    }
  }
  const s = r.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: n } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: n } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: n } : { preset: "rec709", lutIntensity: n };
}
function Qi(e) {
  const t = /* @__PURE__ */ new Map(), a = [];
  let n = 0, r = 0, s = 0;
  for (const d of e.tracks)
    if (d.kind !== "take-candidates") {
      if (d.kind === "video") {
        n += 1;
        const i = `V${n}`;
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
function Aa(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function fo(e) {
  const t = [];
  for (const s of e.tracks)
    for (const d of s.clips)
      for (const i of d.takes)
        t.push({ take: i, clip: d, track: s });
  const a = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  for (const s of e.generationBatches) {
    const d = [];
    for (const i of s.variants) {
      const c = t.find(
        (h) => !r.has(h.take.id) && h.take.batchId === s.id && (h.take.variantId === i.id || h.take.variantId === void 0 && h.take.id === i.id)
      ), l = c?.take.id ?? i.id;
      c && r.add(c.take.id);
      const m = c ? Aa(c.take.status) : i.status === "succeeded" ? "ready" : "discarded", p = c && c.take.status === "active" ? c.clip.id : null, u = co.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Lt(i.providerId),
        modelName: i.modelName,
        prompt: c?.take.prompt ?? s.prompt,
        status: m,
        durationSec: s.durationSeconds,
        score: c?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: c?.take.seed ?? i.seed ?? 0,
        previewSummary: c?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: p,
        assetUri: c?.take.mediaRef.uri ?? i.assetUri
      });
      d.push(u), n.push({
        takeId: l,
        batchId: s.id,
        variantId: i.id,
        status: m,
        durationSec: s.durationSeconds,
        ownerClipId: c?.clip.id,
        ownerTrackKind: c?.track.kind,
        batchTargetClipId: s.targetClipId,
        candidateTake: u
      });
    }
    a.set(s.id, d);
  }
  for (const s of t)
    r.has(s.take.id) || n.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: Aa(s.take.status),
      durationSec: ze(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: n };
}
function Ji(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const a = t.clips.find((n) => n.id === e.selectedClipId);
    if (a) {
      if (t.kind === "take-candidates") {
        const n = a.takes.find((s) => s.status === "candidate") ?? a.takes[0];
        if (n?.batchId && n.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: n.batchId,
            variantId: n.variantId,
            takeId: n.id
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
        timelineRange: U(a.timelineStart, a.sourceRange.duration)
      };
    }
  }
  return null;
}
function es(e, t) {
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
function cc(e) {
  const t = {};
  for (const h of e.tracks)
    if (h.kind !== "take-candidates")
      for (const _ of h.clips)
        t[_.id] = _.activeTakeId ?? null;
  const a = Date.parse(e.updatedAt), n = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: r, companionTracks: s } = Qi(e), { byBatch: d } = fo(e), i = e.selectedClipId ? e.tracks.flatMap((h) => h.clips).find((h) => h.id === e.selectedClipId) : void 0, { preset: c } = ya(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const h of e.generationBatches)
    for (const _ of h.variants)
      l.set(_.id, _.modelName);
  const m = s.map(
    ({ coreTrack: h, companionTrackId: _, companionKind: T }) => ({
      id: _,
      trackId: _,
      coreTrackId: h.id,
      name: h.name,
      kind: T,
      clipIds: h.clips.map((S) => S.id),
      clips: h.clips.map((S) => {
        const C = S.activeTakeId ? S.takes.find((x) => x.id === S.activeTakeId) : void 0, { preset: R, lutIntensity: g } = ya(
          e,
          S.nodeGraphId
        ), N = C ? Lt(C.providerId) : null, y = C ? (C.variantId ? l.get(C.variantId) : void 0) ?? C.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: S.id,
          trackId: _,
          name: S.name,
          startSec: ze(S.timelineStart),
          durationSec: ze(S.sourceRange.duration),
          sourceBatchId: C?.batchId ?? null,
          sourceTakeId: S.activeTakeId ?? null,
          model: N,
          modelName: y,
          gradePreset: R,
          lutIntensity: g
        };
      })
    })
  ), p = e.generationBatches.map((h) => {
    const _ = Date.parse(h.createdAt), T = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, S = Array.from(
      new Set(h.providers.map(Lt))
    );
    return {
      batchId: h.id,
      prompt: h.prompt,
      status: h.status,
      mode: "core-linked",
      createdAt: T,
      models: S,
      targetTrackId: h.targetTrackId ? r.get(h.targetTrackId) ?? h.targetTrackId : void 0,
      targetClipId: h.targetClipId,
      providers: h.providers,
      takes: d.get(h.id) ?? []
    };
  }), u = Ji(e);
  return zi.parse({
    schemaVersion: X,
    coreSchemaVersion: Re,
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
      lastCheckedAt: n,
      note: "video-studio-core authoritative; plugin proposals use propose_only"
    },
    playhead: e.playhead,
    selectionAnchor: es(u, r),
    tracks: m,
    batches: p,
    activeTakes: t,
    updatedAt: n
  });
}
function Ta(e, t) {
  if (!t)
    return e.tracks.find((s) => s.kind === "video");
  const a = e.tracks.find((s) => s.id === t);
  if (a) return a;
  const n = t.toUpperCase(), r = /^([VAST])(\d+)$/.exec(n);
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
function xa(e, t, a, n) {
  if (!e)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Candidate take "${n}" was not found in project`
    };
  if (e.status === "promoted")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Take "${n}" is already promoted/active, not an unadopted candidate`
    };
  if (e.status !== "ready")
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${n}" has status "${e.status}" and cannot be promoted`
    };
  if (e.batchId !== t)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${n}" belongs to batch "${String(e.batchId ?? "none")}", not "${t}"`
    };
  if (a !== void 0 && e.variantId !== a)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${n}" has variantId "${String(e.variantId ?? "none")}", not "${a}"`
    };
  const r = a ?? e.variantId;
  return r ? { ok: !0, entry: e, variantId: r } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${n}" is missing variantId provenance`
  };
}
function lc(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const a = e;
  if ("schemaVersion" in a && a.schemaVersion !== void 0 && a.schemaVersion !== X)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const { entries: n } = fo(t);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const T = a.targetAnchor, S = typeof T == "object" && T !== null ? T.anchorKind : void 0;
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
    const R = lo.safeParse(e);
    if (!R.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: R.error.issues.map((b) => b.message).join("; ")
      };
    const g = R.data;
    if (g.projectId !== t.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${t.id}", received "${g.projectId}"`
      };
    if (g.expectedRevision !== t.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${g.expectedRevision} does not match current project revision ${t.revision}`,
        currentRevision: t.revision
      };
    if (g.actor === "orca-plugin" && g.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const N = Ta(t, g.targetAnchor.trackId);
    if (!N)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${g.targetAnchor.trackId}" not found`
      };
    if (N.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${N.id}" is a take-candidates track, not saved timeline content`
      };
    let y;
    if (g.targetAnchor.anchorKind === "saved_clip") {
      const b = g.targetAnchor.clipId, w = N.clips.find((D) => D.id === b);
      if (!w)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${b}" not found on track "${N.id}"`
        };
      y = {
        anchorKind: "committed_clip",
        trackId: N.id,
        clipId: w.id,
        timelineRange: g.targetAnchor.timelineRange
      };
    } else
      y = {
        anchorKind: "committed_range",
        trackId: N.id,
        timelineRange: g.targetAnchor.timelineRange
      };
    const x = n.find(
      (b) => b.takeId === g.candidateRef.takeId && b.batchId === g.candidateRef.batchId && b.variantId === g.candidateRef.variantId
    ) ?? n.find(
      (b) => b.takeId === g.candidateRef.takeId && b.batchId === g.candidateRef.batchId
    ) ?? n.find((b) => b.takeId === g.candidateRef.takeId), O = xa(
      x,
      g.candidateRef.batchId,
      g.candidateRef.variantId,
      g.candidateRef.takeId
    );
    return O.ok ? { ok: !0, proposal: Ca.parse({
      bridgeProtocolVersion: Ut,
      coreSchemaVersion: Re,
      actor: g.actor,
      applyMode: g.applyMode,
      projectId: g.projectId,
      expectedProjectRevision: g.expectedRevision,
      targetAnchor: y,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: g.candidateRef.batchId,
        variantId: O.variantId,
        takeId: g.candidateRef.takeId
      },
      reason: g.reason
    }), committed: !1 } : O;
  }
  const s = uo.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((T) => T.message).join("; ")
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
  const l = Ta(t, d.targetTrackId);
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
  const m = (d.variantId ? n.find(
    (T) => T.takeId === d.takeId && T.batchId === d.batchId && T.variantId === d.variantId
  ) : void 0) ?? n.find((T) => T.takeId === d.takeId && T.batchId === d.batchId) ?? n.find((T) => T.takeId === d.takeId), p = xa(
    m,
    d.batchId,
    d.variantId,
    d.takeId
  );
  if (!p.ok)
    return p;
  const u = (d.clipName ? l.clips.find((T) => T.name === d.clipName) : void 0) ?? (p.entry.ownerClipId ? l.clips.find((T) => T.id === p.entry.ownerClipId) : void 0) ?? (p.entry.batchTargetClipId ? l.clips.find((T) => T.id === p.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((T) => T.id === t.selectedClipId) : void 0) ?? l.clips[0], h = u ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: u.id,
    timelineRange: U(
      u.timelineStart,
      u.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: U(
      t.playhead,
      M(
        Math.max(
          1,
          he(
            p.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Ca.parse({
    bridgeProtocolVersion: Ut,
    coreSchemaVersion: Re,
    actor: i,
    applyMode: c,
    projectId: t.id,
    expectedProjectRevision: d.expectedRevision,
    targetAnchor: h,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: d.batchId,
      variantId: p.variantId,
      takeId: d.takeId
    },
    reason: d.reason
  }), committed: !1 };
}
function ts(e, t, a, n, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== X)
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
function uc(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const a = t;
  if (a.schemaVersion !== X)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const n = mo.safeParse(t);
  if (!n.success)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: n.error.issues.map((s) => s.message).join("; ")
    };
  const r = n.data;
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
function mc(e, t) {
  return ts(
    t,
    e,
    po,
    "ovs_github_sync_action"
  );
}
const as = I({
  schemaVersion: k(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: A().default(!0),
  includeMarkers: A().default(!0),
  prettyPrint: A().default(!0)
}), os = I({
  version: k(["1.10", "1.11"]).default("1.10"),
  targetApp: k(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: k(["relative", "absolute"]).default("relative"),
  includeSubtitles: A().default(!0)
}), ns = I({
  container: k(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: k(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: k(["aac", "pcm_s16le"]).default("aac"),
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive(),
  bitrateKbps: f().int().positive().default(18e3),
  pixelFormat: k(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: o().min(1)
}), is = k(["otio", "fcpxml", "local-render"]), ss = I({
  id: o().min(1),
  projectId: o().min(1),
  projectRevision: B,
  format: is,
  range: ne.optional(),
  otio: as.optional(),
  fcpxml: os.optional(),
  localRender: ns.optional(),
  createdAt: o().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: Y.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: Y.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: Y.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), rs = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, ds = k([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), cs = k(["16:9", "9:16", "1:1"]), ls = Ne([
  P(-14),
  P(-16)
]), us = k([
  "auto_progressive",
  "builtin_baseline_only"
]), ms = I({
  shotIndex: f().int().nonnegative(),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  framing: Ja,
  cameraMotion: ds,
  visualSummary: o().min(1),
  voiceoverLine: o().optional(),
  onScreenText: o().optional(),
  cutOnBeat: A()
}), ps = I({
  id: o().min(1),
  sourceVideoUri: o().min(1),
  durationSec: f().finite().positive(),
  fps: f().finite().positive().min(Ge).max(at),
  aspectRatio: cs,
  estimatedBpm: f().finite().positive(),
  dominantPaletteHex: v(
    o().regex(
      rs,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: o().min(1),
  shots: v(ms)
}), fs = I({
  breakdownId: o().min(1),
  targetBrandName: o().min(1),
  targetAssetIds: v(o().min(1)),
  targetVoiceProfileId: o().min(1),
  targetLufs: ls,
  executionMode: us
}), pc = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", fc = [
  {
    engineId: "hyperframes",
    displayName: "HyperFrames",
    licenseKind: "apache-2.0",
    recommended: !0,
    licenseSummaryZh: "Apache-2.0 开源协议，个人与商用均可免费使用（推荐优先）",
    installHintCommand: "npx skills add heygen-com/hyperframes"
  },
  {
    engineId: "remotion",
    displayName: "Remotion (BYO)",
    licenseKind: "byo-source-available",
    recommended: !1,
    licenseSummaryZh: "BYO 源码可用许可：<= 3 人团队或个人免费，>= 4 人团队或商用自动化需官方商业授权",
    installHintCommand: "npx skills add remotion-dev/skills"
  }
], We = k([
  "ask_before_generating",
  "generate_without_asking"
]), hs = k([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), gs = k([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), Is = k([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), _s = I({
  optionId: o().min(1),
  labelZh: o().min(1),
  recommended: A().optional(),
  actionType: Is,
  payload: te(o(), ge()).optional()
}), J = I({
  decisionId: o().min(1),
  triggerKind: gs,
  pausedNodeId: o().min(1),
  contextSummaryZh: o().min(1),
  questionZh: o().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: v(_s).min(1),
  allowFreeformReply: A(),
  orcaNativeNeedsYouSync: A(),
  planId: o().min(1).optional(),
  conflictId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}), bs = k(["daily", "weekly", "monthly"]), Ss = I({
  runCostCapUsd: f().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: f().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: f().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: bs.default("monthly"),
  maxRetriesPerStep: f().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: P(!0).default(!0)
}).strict(), ve = Ss.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: Y.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: Y.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), rt = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), vs = k([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Se = I({
  stepId: o().min(1),
  labelZh: o().min(1),
  targetClipIds: v(o().min(1)),
  routeTier: hs,
  providerId: o().min(1),
  cacheHit: A(),
  inputFingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: f().finite().min(0),
  estimatedDurationSec: f().finite().min(0),
  reversible: A(),
  enabledByUser: A(),
  priceUnknown: A().optional(),
  offlineUnavailable: A().optional(),
  unitPriceLabelZh: o().min(1).optional(),
  assetLockIds: v(o().min(1)).optional(),
  seedAnchor: f().int().optional()
}), et = I({
  planId: o().min(1),
  projectPath: o().min(1),
  baseRevision: B,
  permissionMode: We,
  steps: v(Se),
  totalEstimatedCostUsd: f().finite().min(0),
  savedByCacheAndLocalUsd: f().finite().min(0),
  projectSpentSoFarUsd: f().finite().min(0),
  requiresManualApproval: A(),
  pauseReason: vs.optional()
}), ho = k([
  "human_manual",
  "auto_within_budget_cap"
]), go = I({
  entryId: o().min(1),
  planId: o().min(1),
  stepId: o().min(1),
  providerId: o().min(1),
  estimatedCostUsd: f().finite().min(0),
  actualCostUsd: f().finite().min(0).nullable(),
  approvedBy: ho,
  createdAtIso: o().min(1)
}), Io = I({
  stepId: o().min(1),
  targetClipIds: v(o().min(1)),
  fingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: o().min(1),
  outputUri: o().min(1),
  assetLockIds: v(o().min(1)),
  seedAnchor: f().int().nullable(),
  savedBaselineCostUsd: f().finite().min(0),
  cachedAtIso: o().min(1)
}), _o = I({
  tokenId: o().min(1),
  planId: o().min(1),
  projectId: o().min(1),
  baseRevision: B,
  approvedStepIds: v(o().min(1)),
  approvedStepLimits: te(o().min(1), f().finite().min(0)),
  maxApprovedCostUsd: f().finite().min(0),
  approvedBy: ho,
  issuedAtIso: o().min(1),
  expiresAt: o().min(1),
  signature: o().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), ks = 900 * 1e3, Cs = 5e3, ys = 1e-12;
function As() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  }
  return oe(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const Ts = As();
let Ea = 0;
const Le = /* @__PURE__ */ new Map();
function bo(e) {
  return hn(
    Ts,
    St(e)
  );
}
function xs(e) {
  if (Le.size >= Cs) {
    const t = Le.keys().next().value;
    t !== void 0 && Le.delete(t);
  }
  Le.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function Es(e, t) {
  if (!e) return;
  const a = Le.get(e);
  if (a)
    for (const [n, r] of a.activeRetryLeases.entries())
      r === t && a.activeRetryLeases.delete(n);
}
function Bt(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Bt(t);
  else
    for (const t of Object.keys(e))
      Bt(e[t]);
  return e;
}
function Te(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function xe(e, t = "usd") {
  if (!Te(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function V(e, t = "usd") {
  const a = xe(e, t);
  return Number(a.toFixed(6));
}
function ee(e, t) {
  return !Te(e) || !Te(t) ? !0 : e > t + ys;
}
function Rs(e) {
  if (typeof e.clipDurationSec != "number" || !Number.isFinite(e.clipDurationSec) || e.clipDurationSec < 0)
    throw new RangeError(
      `computeStepDependencyFingerprint requires finite non-negative clipDurationSec (received ${String(e.clipDurationSec)})`
    );
  const t = e.normalizedPrompt.trim().replace(/\s+/g, " ").toLowerCase(), a = [...new Set(e.assetLockIds)].sort(), n = {
    normalizedPrompt: t,
    assetLockIds: a,
    seedAnchor: e.seedAnchor ?? null,
    clipDurationSec: Number(e.clipDurationSec.toFixed(4)),
    upstreamAudioHash: e.upstreamAudioHash ?? "",
    params: e.params ?? {}
  };
  return oe(St(n));
}
function ot(e) {
  const t = xe(e, "usd");
  return Math.round(t * 100) / 100;
}
function vt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const a of e) {
    const n = a.actualCostUsd ?? a.estimatedCostUsd;
    t += xe(n, `costLedger[${a.entryId}]`);
  }
  return V(t, "projectSpentUsd");
}
const Ns = k([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), So = I({
  stepId: o().min(1),
  kind: Ns,
  labelZh: o().min(1),
  targetClipIds: v(o().min(1)).default([]),
  prompt: o().default(""),
  assetLockIds: v(o().min(1)).default([]),
  seedAnchor: f().int().nullable().optional(),
  clipDurationSec: f().finite().min(0).default(5),
  upstreamAudioHash: o().optional(),
  params: te(o(), ge()).optional(),
  externalProviderId: o().min(1).optional(),
  externalUnitPriceUsd: f().finite().min(0).nullable().optional(),
  externalHealthy: A().optional(),
  baselinePaidCostUsd: f().finite().min(0).optional(),
  estimatedDurationSec: f().finite().min(0).optional(),
  reversible: A().optional(),
  enabledByUser: A().optional()
}), Ms = I({
  planId: o().min(1).optional(),
  projectPath: o().min(1).default("project.ovs.json"),
  steps: v(So).min(1),
  offlineMode: A().optional(),
  permissionMode: We.optional(),
  budgetGuard: ve.optional(),
  pausedNodeId: o().min(1).optional(),
  orcaNativeNeedsYouSync: A().optional(),
  timestampIso: o().min(1).optional()
}), Os = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function bt(e, t = {}) {
  const a = t.budgetGuard ?? rt, n = t.pausedNodeId ?? e.steps.find((h) => h.routeTier === "external_paid_hero" || !h.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((h) => h.priceUnknown), s = e.steps.some((h) => h.offlineUnavailable), d = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return J.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: n,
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
    const h = ot(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = ot(
      Math.max(a.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return J.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: n,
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
  ).length, m = [
    `共 ${e.steps.length} 步`,
    ...i > 0 ? [`缓存复用 ${i} 步 ($0.00)`] : [],
    ...c > 0 ? [`本地零成本 ${c} 步 ($0.00)`] : [],
    ...l > 0 ? [
      r ? `外部按量计费 ${l} 步（单价未知，禁止静默自动执行）` : s ? `外部精修 ${l} 步当前离线不可用` : `外部精修 ${l} 步预估 $${e.totalEstimatedCostUsd.toFixed(2)}`
    ] : [],
    ...e.savedByCacheAndLocalUsd > 0 ? [`本次已省 $${e.savedByCacheAndLocalUsd.toFixed(2)}`] : []
  ], p = s ? "全部降级本地 $0.00（推荐）" : r ? "确认按外部单价执行（推荐）" : `确认生成 $${e.totalEstimatedCostUsd.toFixed(2)}（推荐）`, u = s ? [
    {
      optionId: "opt_downgrade_local",
      labelZh: p,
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
      labelZh: p,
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
  return J.parse({
    decisionId: `needs_${e.planId}`,
    triggerKind: "pre_generation_cost_approval",
    pausedNodeId: n,
    contextSummaryZh: m.join(" · "),
    questionZh: s ? "当前处于离线模式，是否一键降级为本地 $0.00 通道继续？" : r ? "外部按量计费单价未知，确认继续执行或改走本地 $0.00 通道？" : `本次精修预计花费 $${e.totalEstimatedCostUsd.toFixed(2)}，确认开始生成吗？`,
    options: u,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    planId: e.planId,
    createdAtIso: d
  });
}
function Ps(e, t) {
  const a = Date.now(), n = Ms.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = ve.parse(
    n.budgetGuard ?? e.budgetGuard ?? rt
  ), d = vt(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const b of c)
    l.set(b.fingerprintSha256, b);
  const m = Date.now(), p = [];
  let u = 0, h = 0;
  for (const b of n.steps) {
    const w = Rs({
      normalizedPrompt: b.prompt,
      assetLockIds: b.assetLockIds,
      seedAnchor: b.seedAnchor ?? null,
      clipDurationSec: b.clipDurationSec,
      upstreamAudioHash: b.upstreamAudioHash,
      params: b.params
    }), D = l.get(w), F = b.reversible ?? b.kind !== "destructive_edit", L = b.enabledByUser ?? !0, ce = b.estimatedDurationSec ?? Math.max(1, b.clipDurationSec * 0.6);
    if (D && b.kind !== "destructive_edit") {
      const Ye = D.savedBaselineCostUsd > 0 ? D.savedBaselineCostUsd : b.baselinePaidCostUsd ?? b.externalUnitPriceUsd ?? 0.35;
      h += Ye, p.push(
        Se.parse({
          stepId: b.stepId,
          labelZh: b.labelZh,
          targetClipIds: b.targetClipIds.length > 0 ? b.targetClipIds : D.targetClipIds,
          routeTier: "cached_reuse",
          providerId: D.providerId,
          cacheHit: !0,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: L,
          assetLockIds: b.assetLockIds.length > 0 ? b.assetLockIds : D.assetLockIds,
          ...b.seedAnchor !== void 0 && b.seedAnchor !== null ? { seedAnchor: b.seedAnchor } : D.seedAnchor !== null ? { seedAnchor: D.seedAnchor } : {}
        })
      );
      continue;
    }
    if (Os.has(b.kind)) {
      const Ye = b.baselinePaidCostUsd ?? 0.15;
      h += Ye, p.push(
        Se.parse({
          stepId: b.stepId,
          labelZh: b.labelZh,
          targetClipIds: b.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: ce,
          reversible: F,
          enabledByUser: L,
          ...b.assetLockIds.length > 0 ? { assetLockIds: b.assetLockIds } : {},
          ...b.seedAnchor !== void 0 && b.seedAnchor !== null ? { seedAnchor: b.seedAnchor } : {}
        })
      );
      continue;
    }
    if (b.kind === "destructive_edit") {
      p.push(
        Se.parse({
          stepId: b.stepId,
          labelZh: b.labelZh,
          targetClipIds: b.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: L
        })
      );
      continue;
    }
    const Ie = b.externalProviderId ?? "mcp.external.hero-video", _e = !!n.offlineMode || b.externalHealthy === !1, Pe = !_e && (b.externalUnitPriceUsd === void 0 || b.externalUnitPriceUsd === null), ct = _e || Pe ? 0 : V(b.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    L && !_e && (u = V(
      u + ct,
      "totalEstimatedCostUsd"
    )), p.push(
      Se.parse({
        stepId: b.stepId,
        labelZh: b.labelZh,
        targetClipIds: b.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: Ie,
        cacheHit: !1,
        inputFingerprintSha256: w,
        estimatedCostUsd: ct,
        estimatedDurationSec: ce,
        reversible: F,
        enabledByUser: L,
        ...Pe ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ..._e ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...b.assetLockIds.length > 0 ? { assetLockIds: b.assetLockIds } : {},
        ...b.seedAnchor !== void 0 && b.seedAnchor !== null ? { seedAnchor: b.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - m;
  u = V(
    u,
    "totalEstimatedCostUsd"
  ), h = ot(h);
  const T = p.some((b) => b.enabledByUser && !b.reversible), S = p.some(
    (b) => b.enabledByUser && !!b.priceUnknown
  ), C = p.some(
    (b) => b.enabledByUser && !!b.offlineUnavailable
  ), R = p.some(
    (b) => b.enabledByUser && b.routeTier === "external_paid_hero"
  ), g = ee(u, s.runCostCapUsd) || ee(
    d + u,
    s.projectCostCapUsd
  ) || ee(
    i + u,
    s.cycleCostCapUsd
  );
  let N = !1, y;
  T ? (N = !0, y = "DESTRUCTIVE_STEP") : g ? (N = !0, y = "BUDGET_CAP_EXCEEDED") : S || C ? (N = !0, y = "ASK_MODE_DEFAULT") : !R && u === 0 ? (N = !1, y = void 0) : r === "ask_before_generating" ? (N = !0, y = "ASK_MODE_DEFAULT") : (N = !1, y = void 0);
  const x = n.planId ?? `plan_${oe(`${e.id}:${e.revision}:${p.map((b) => b.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, O = et.parse({
    planId: x,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: p,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: h,
    projectSpentSoFarUsd: d,
    requiresManualApproval: N,
    ...y ? { pauseReason: y } : {}
  }), E = N ? bt(O, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: O,
    needsMeCard: E,
    elapsedMs: Date.now() - a,
    fingerprintDiffMs: _
  };
}
const $s = I({
  plan: et,
  action: k(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: te(
    o().min(1),
    I({
      enabledByUser: A().optional(),
      downgradeToLocal: A().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: f().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  replanSteps: v(So).optional(),
  tokenTtlMs: f().int().min(1).max(36e5).optional(),
  timestampIso: o().min(1).optional()
});
function hc(e, t) {
  const a = $s.parse(t), n = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== a.plan.baseRevision) {
    let b, w;
    if (a.replanSteps && a.replanSteps.length > 0) {
      const D = Ps(e, {
        projectPath: a.plan.projectPath,
        steps: a.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      b = D.proposal, w = D.needsMeCard ?? bt(b, { createdAtIso: n });
    } else
      b = et.parse({
        ...a.plan,
        planId: `${a.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: vt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), w = bt(b, {
        createdAtIso: n
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${a.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: b,
      needsMeCard: w
    };
  }
  const r = ve.parse(
    e.budgetGuard ?? rt
  );
  let s;
  if (a.action === "raise_cap") {
    const b = a.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, a.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, w = a.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      b,
      Math.ceil((a.plan.projectSpentSoFarUsd + b) * 100) / 100
    ), D = a.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      w,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, a.plan.projectSpentSoFarUsd) + b) * 100
      ) / 100
    );
    s = ve.parse({
      ...r,
      runCostCapUsd: b,
      projectCostCapUsd: w,
      cycleCostCapUsd: D,
      autoFallbackToAskOnCap: !0
    });
  }
  const d = s ?? r;
  let i = 0, c = 0;
  const l = a.plan.steps.map((b) => {
    const w = a.stepOverrides?.[b.stepId], D = a.action === "downgrade_local" || !!w?.downgradeToLocal, F = w?.enabledByUser ?? b.enabledByUser, L = xe(
      b.estimatedCostUsd,
      `step[${b.stepId}].estimatedCostUsd`
    );
    return D && b.routeTier === "external_paid_hero" ? (c += L, Se.parse({
      ...b,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: F
    })) : (F && b.routeTier === "external_paid_hero" && (i = V(i + L, "totalCost")), Se.parse({
      ...b,
      estimatedCostUsd: V(L, "stepEstimated"),
      enabledByUser: F
    }));
  });
  if (l.some((b) => b.enabledByUser && b.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = vt(e.costLedger), p = V(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = V(
    m + i,
    "projectedTotal"
  ), h = V(
    p + i,
    "projectedCycleTotal"
  );
  if (ee(i, d.runCostCapUsd) || ee(u, d.projectCostCapUsd) || ee(h, d.cycleCostCapUsd)) {
    const b = et.parse({
      ...a.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: ot(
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
      needsMeCard: bt(b, {
        budgetGuard: d,
        createdAtIso: n
      })
    };
  }
  const _ = et.parse({
    ...a.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: ot(
      a.plan.savedByCacheAndLocalUsd + c
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), T = _.steps.filter((b) => b.enabledByUser), S = T.map((b) => b.stepId), C = {};
  for (const b of T)
    C[b.stepId] = b.routeTier === "external_paid_hero" ? b.estimatedCostUsd : 0;
  Ea += 1;
  const R = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), g = a.tokenTtlMs ?? ks, N = new Date(R + g).toISOString(), x = {
    tokenId: `apv_${oe(`${e.id}:${_.planId}:${_.baseRevision}:${S.join(",")}:${n}:${Ea}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: S,
    approvedStepLimits: C,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: N
  }, O = bo(x), E = Bt(
    _o.parse({
      ...x,
      signature: O
    })
  );
  return xs(E), {
    ok: !0,
    approvedPlan: _,
    approvalToken: E,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function mt(e, t, a, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${a}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: J.parse({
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
      createdAtIso: n
    })
  };
}
function ws(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const a = _o.safeParse(e);
  if (!a.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = a.data, r = Le.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...d } = n, i = bo(d);
  if (s !== i || s !== r.token.signature)
    return { valid: !1, reasonZh: "审批令牌签名校验失败（疑似被篡改）" };
  if (n.approvedBy !== "human_manual")
    return { valid: !1, reasonZh: "审批令牌签发者非人工确认" };
  if (n.planId !== t.planId || r.token.planId !== t.planId)
    return { valid: !1, reasonZh: "审批令牌与当前执行计划不匹配" };
  if (t.projectId !== void 0 && (n.projectId !== t.projectId || r.token.projectId !== t.projectId))
    return { valid: !1, reasonZh: "审批令牌与当前工程 ID 不匹配" };
  if (t.currentRevision !== void 0 && (n.baseRevision !== t.currentRevision || r.token.baseRevision !== t.currentRevision))
    return { valid: !1, reasonZh: "工程版本已变更，原审批令牌已失效" };
  const c = Date.parse(t.nowIso), l = Date.parse(n.expiresAt);
  if (!Number.isFinite(c) || !Number.isFinite(l) || c > l)
    return { valid: !1, reasonZh: "审批令牌已过期，请重新确认费用" };
  if (!n.approvedStepIds.includes(t.stepId) || !Object.prototype.hasOwnProperty.call(n.approvedStepLimits, t.stepId))
    return { valid: !1, reasonZh: "审批令牌未覆盖当前步骤" };
  const m = r.token.approvedStepLimits[t.stepId];
  if (m === void 0 || ee(t.stepEstimatedCostUsd, m))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(m ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (ee(
    t.runSpentSoFarUsd + t.stepEstimatedCostUsd,
    r.token.maxApprovedCostUsd
  ))
    return {
      valid: !1,
      reasonZh: `累计费用超出令牌总授权上限 $${r.token.maxApprovedCostUsd.toFixed(2)}`
    };
  if (r.consumedSteps.has(t.stepId)) {
    const p = r.activeRetryLeases.get(t.stepId);
    if (!t.retryLeaseId || p !== t.retryLeaseId)
      return {
        valid: !1,
        reasonZh: "审批令牌已被消费使用，禁止重放（ANTI_REPLAY）"
      };
  }
  return { valid: !0, record: r };
}
function Ds(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), a = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = ve.safeParse(e.budgetGuard);
  if (!r.success)
    return mt(
      a,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, d = Se.safeParse(e.step);
  if (!d.success)
    return mt(
      a,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = d.data;
  if (!Te(e.runSpentSoFarUsd) || !Te(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Te(e.cycleSpentSoFarUsd))
    return mt(
      a,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return mt(
      a,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const c = We.safeParse(
    e.permissionMode
  ), l = c.success ? c.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const m = ws(e.approvalToken, {
    planId: a,
    projectId: e.projectId,
    currentRevision: e.currentRevision,
    stepId: i.stepId,
    stepEstimatedCostUsd: i.estimatedCostUsd,
    runSpentSoFarUsd: e.runSpentSoFarUsd,
    nowIso: t,
    retryLeaseId: e.retryLeaseId
  });
  if (i.priceUnknown && !m.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `步骤「${i.labelZh}」为外部按量计费（单价未知），严禁静默自动扣费，需人工确认（${m.reasonZh ?? "需人工审批"}）。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: J.parse({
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
  if (l === "ask_before_generating" && !m.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `当前处于「生成前先询问」默认模式，已拦截外部付费步骤「${i.labelZh}」（预估 $${i.estimatedCostUsd.toFixed(2)}）：${m.reasonZh ?? "未经人工确认"}。`,
      needsMeCard: J.parse({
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
      needsMeCard: J.parse({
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
  const p = e.runSpentSoFarUsd + i.estimatedCostUsd, u = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (ee(p, s.runCostCapUsd) || ee(u, s.projectCostCapUsd) || ee(_, s.cycleCostCapUsd)) {
    const T = Math.ceil(
      Math.max(s.runCostCapUsd + 1, p + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${p.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: J.parse({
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
            labelZh: `提高本次上限至 $${T.toFixed(2)} 并继续`,
            actionType: "raise_cap",
            payload: { runCostCapUsd: T }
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
  return m.valid && m.record && (m.record.consumedSteps.add(i.stepId), e.retryLeaseId && m.record.activeRetryLeases.set(i.stepId, e.retryLeaseId)), {
    allowed: !0,
    approvedBy: m.valid ? m.record.token.approvedBy : "auto_within_budget_cap"
  };
}
async function gc(e, t, a) {
  const n = a.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = ve.parse(
    e.budgetGuard ?? rt
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const d = vt(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = [], l = [], m = [], p = [];
  let u = 0;
  const h = `lease_${oe(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), c.push(_.stepId);
        continue;
      }
      let T = 0;
      for (; ; ) {
        const S = Ds({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: u,
          projectSpentSoFarUsd: d,
          cycleSpentSoFarUsd: i,
          stepRetryCount: T,
          approvalToken: a.approvalToken,
          nowIso: n(),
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
            newLedgerEntries: m,
            newCacheEntries: p,
            nextPermissionMode: s,
            needsMeCard: S.needsMeCard,
            totalRunSpentUsd: V(u, "totalRunSpentUsd")
          };
        const C = await a.executeStep(_, T);
        if (C.ok) {
          const R = n(), g = C.actualCostUsd !== void 0 ? C.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Te(g))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(g)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: p,
              nextPermissionMode: s,
              needsMeCard: J.parse({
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
                createdAtIso: R
              }),
              totalRunSpentUsd: V(u, "totalRunSpentUsd")
            };
          const N = _.routeTier === "external_paid_hero" ? V(g, "actualCostUsd") : 0, y = V(
            u + N,
            "runSpentUsd"
          ), x = V(
            d + y,
            "projectSpentUsd"
          );
          m.push(
            go.parse({
              entryId: `led_${oe(`${t.planId}:${_.stepId}:${R}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: N,
              approvedBy: S.approvedBy,
              createdAtIso: R
            })
          ), p.push(
            Io.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: C.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: N > 0 ? N : 0.35,
              cachedAtIso: R
            })
          ), c.push(_.stepId), u = y;
          const O = V(
            i + u,
            "cycleSpentUsd"
          );
          if (ee(u, r.runCostCapUsd) || ee(x, r.projectCostCapUsd) || ee(O, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const E = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${N.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${x.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: p,
              nextPermissionMode: s,
              needsMeCard: J.parse({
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
                    labelZh: `提高本次上限至 $${E.toFixed(2)} 并继续`,
                    actionType: "raise_cap",
                    payload: { runCostCapUsd: E }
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
                createdAtIso: R
              }),
              totalRunSpentUsd: u
            };
          }
          break;
        }
        if (T += 1, _.routeTier !== "external_paid_hero" && T > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const R = n();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${_.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: c,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: p,
            nextPermissionMode: s,
            needsMeCard: J.parse({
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
              createdAtIso: R
            }),
            totalRunSpentUsd: V(u, "totalRunSpentUsd")
          };
        }
      }
    }
    return {
      ok: !0,
      messageZh: `执行完成：共完成 ${c.length} 步（缓存复用 ${l.length} 步），本次实际花费 $${u.toFixed(2)}。`,
      completedStepIds: c,
      skippedCachedStepIds: l,
      newLedgerEntries: m,
      newCacheEntries: p,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: V(u, "totalRunSpentUsd")
    };
  } finally {
    Es(
      a.approvalToken?.tokenId,
      h
    );
  }
}
function Fs(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function Pt(e, t, a, n) {
  const r = xe(t, `${e}.capUsd`), s = xe(a, `${e}.spentUsd`), d = xe(n, `${e}.reservedUsd`), i = V(
    s + d,
    `${e}.effectiveUsedUsd`
  ), c = V(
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
    tone: Fs(l)
  });
}
function Ic(e) {
  const t = ve.parse(
    e.budgetGuard ?? rt
  ), a = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: Pt("run", t.runCostCapUsd, a, s),
    project: Pt(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: Pt("cycle", t.cycleCostCapUsd, r, s)
  });
}
const Us = k([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Ls = k([
  "manual_only",
  "authorized_bot_auto"
]), Bs = k([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Zs = I({
  trackId: o().min(1),
  clipId: o().min(1),
  paramGroup: Bs
}), vo = I({
  avSyncAndBeatScore: f().finite().min(0).max(100),
  assetConsistencyScore: f().finite().min(0).max(100),
  broadcastAudioScore: f().finite().min(0).max(100),
  narrativeIntegrityScore: f().finite().min(0).max(100),
  weightedTotal: f().finite().min(0).max(100),
  hardViolations: v(o().min(1))
}), Vs = k([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), kt = I({
  candidateId: o().min(1),
  origin: Vs,
  authorBotIds: v(o().min(1)).min(1),
  hasDestructiveDelete: A(),
  hasNarrativeRewrite: A().optional(),
  score: vo,
  summaryZh: o().min(1),
  patchPayload: re
}), Tt = I({
  mode: Ls.default("manual_only"),
  allowedArbiterBotIds: v(o().min(1)).default([]),
  minOutcomeScore: f().finite().min(0).max(100).default(85),
  minLeadMargin: f().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: P(!0).default(!0),
  requireZeroHardViolations: P(!0).default(!0)
}), Zt = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Gs = Ne([
  P("human_manual"),
  o().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), ko = I({
  auditId: o().min(1),
  conflictId: o().min(1),
  resolvedBy: Gs,
  conflictingActors: v(o().min(1)),
  chosenCandidateId: o().min(1),
  scoreDeltaSummary: o().min(1),
  rationaleZh: o().min(1),
  preMergeSnapshotId: o().min(1),
  resolvedAtIso: o().min(1),
  appliedRevision: B.optional(),
  policySnapshot: Tt.optional()
}), Co = I({
  snapshotId: o().min(1),
  conflictId: o().min(1),
  auditId: o().min(1),
  capturedAtIso: o().min(1),
  baseRevision: B,
  tracks: v(za),
  nodeGraphs: v(ja),
  luts: v(Jt),
  audioMixSpec: ta.optional(),
  voiceProfiles: v(ea).optional(),
  pendingBotPatches: v(re),
  rolledBackProposals: v(re)
}), Hs = k([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Ks = I({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mergedAtIso: o().min(1),
  reasonCode: P("CASCADING_CONFLICT")
}), Ze = I({
  conflictId: o().min(1),
  domains: v(Us).min(1),
  baseRevision: B,
  status: Hs,
  touchedKeys: v(Zs),
  sourcePatches: v(re).min(1),
  candidates: v(kt).min(1),
  recommendedCandidateId: o().min(1).nullable(),
  leadMargin: f().finite(),
  rationaleZh: o().min(1),
  failingQcItemsZh: v(o().min(1)).optional(),
  cascadingConflict: A().optional(),
  cascadingEvents: v(Ks).optional(),
  createdAtIso: o().min(1),
  updatedAtIso: o().min(1),
  resolvedAuditId: o().min(1).optional()
});
function Vt(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((a) => Vt(a));
  const t = {};
  for (const [a, n] of Object.entries(e))
    t[a] = Vt(n);
  return t;
}
function zs(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : Vt(e);
}
function ie(e) {
  return zs(e);
}
class _c {
  _current;
  _undoStack = [];
  _redoStack = [];
  _maxDepth;
  _now;
  constructor(t, a = {}) {
    const n = a.maxDepth ?? 100;
    if (!Number.isInteger(n) || n < 1)
      throw new RangeError(
        `CommandHistory maxDepth must be an integer >= 1, received ${n}`
      );
    this._current = ie(t), this._maxDepth = n, this._now = a.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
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
    const a = ie(this._current), n = ie(this._current), r = ie(t.apply(n));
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
const q = f().finite().int().nonnegative(), ke = f().finite().int().positive(), js = k(["select", "blade"]), qs = k([
  "video",
  "take",
  "audio",
  "subtitle"
]);
I({
  activeTool: js,
  snappingEnabled: A(),
  snapTolerancePx: f().finite().positive(),
  zoomPxPerSec: f().finite().positive(),
  playheadFrame: q,
  selectedClipIds: v(o().min(1)),
  hoveredBladeFrame: q.nullable(),
  activeSnapGuideFrame: q.nullable(),
  inlineEditingSubtitleId: o().min(1).nullable()
}).strict();
const Ws = I({
  op: P("split_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  atFrame: q
}).strict(), Ys = I({
  op: P("move_clip"),
  clipId: o().min(1),
  targetTrackId: o().min(1),
  newStartFrame: q
}).strict(), Xs = I({
  op: P("trim_clip"),
  clipId: o().min(1),
  edge: k(["in", "out"]),
  newFrame: q
}).strict(), Qs = I({
  op: P("ripple_delete_clip"),
  trackId: o().min(1),
  clipId: o().min(1)
}).strict(), Js = I({
  op: P("insert_clip"),
  trackId: o().min(1),
  mediaAssetId: o().min(1),
  atFrame: q,
  durationFrames: ke,
  mode: k(["insert", "append"])
}).strict(), er = I({
  op: P("close_gaps"),
  trackId: o().min(1)
}).strict(), tr = I({
  op: P("snap_to_beats"),
  trackId: o().min(1),
  clipIds: v(o().min(1)).optional(),
  beatKind: k(["downbeat", "all"]).optional()
}).strict(), ar = I({
  op: P("upsert_subtitle_cue"),
  cueId: o().min(1).optional(),
  startFrame: q,
  endFrame: ke,
  text: o().trim().min(1)
}).strict(), or = I({
  op: P("toggle_track"),
  trackId: o().min(1),
  flag: k(["solo", "mute", "locked"]),
  value: A()
}).strict(), nr = qe("op", [
  Ws,
  Ys,
  Xs,
  Qs,
  Js,
  er,
  tr,
  ar,
  or
]), yo = nr.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: Y.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), ir = I({
  clipId: o().min(1),
  label: o().min(1),
  mediaAssetId: o().min(1),
  startFrame: q,
  endFrame: ke,
  sourceInFrame: q,
  sourceOutFrame: ke
}).strict(), sr = I({
  trackId: o().min(1),
  kind: qs,
  name: o().min(1),
  solo: A(),
  mute: A(),
  locked: A(),
  clips: v(ir)
}).strict(), rr = I({
  cueId: o().min(1),
  startFrame: q,
  endFrame: ke,
  text: o().min(1)
}).strict(), dr = I({
  frame: q,
  kind: k(["downbeat", "beat"]),
  strength: f().finite().min(0).max(1)
}).strict(), cr = I({
  mediaAssetId: o().min(1),
  label: o().min(1),
  kind: k(["video", "image", "audio"]),
  durationFrames: ke
}).strict(), lr = I({
  trackId: o().min(1),
  startFrame: q,
  endFrame: ke
}).strict(), ur = I({
  projectPath: o().min(1).nullable(),
  revision: B,
  fps: f().finite().positive(),
  durationFrames: ke,
  playheadFrame: q,
  selectedClipIds: v(o().min(1)),
  tracks: v(sr),
  subtitles: v(rr),
  beatMarkers: v(dr),
  availableMedia: v(cr),
  gapsDetected: v(lr)
}).strict();
I({
  projectPath: o().min(1).nullable().optional()
}).strict();
const mr = I({
  projectPath: o().min(1).optional(),
  expectedRevision: B,
  botId: o().min(1),
  role: At,
  mode: P("propose_only"),
  targetAnchor: st,
  actionBubbleZh: o().trim().min(1),
  operations: v(yo).min(1),
  nowIso: o().min(1).optional()
}).strict(), pr = I({
  valid: A(),
  gapCount: q,
  overlapCount: q,
  outOfBoundsCount: q
}).strict(), Ao = I({
  proposalId: o().min(1),
  expectedRevision: B,
  botId: o().min(1),
  role: At,
  mode: P("propose_only"),
  targetAnchor: st,
  actionBubbleZh: o().min(1),
  operations: v(yo).min(1),
  requiresNeedsMe: A(),
  needsMeDecisionId: o().min(1).optional(),
  appliedToMainTrack: P(!1),
  selfQc: pr,
  createdAtIso: o().min(1)
}).strict(), To = k([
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
const na = k(["image", "video", "audio", "3d"]), xo = k(["single", "multi_model"]), Eo = k([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), Ro = k([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
I({
  providerId: To,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: Eo,
  encryptedBlobBase64: o().min(1),
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: Ro
}).strict();
I({
  providerId: To,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: Eo,
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: Ro
}).strict();
const No = k([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), fr = /^[a-z0-9-]+\/[a-z0-9._/-]+$/;
function hr(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || !fr.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const a of t)
    if (a.length === 0 || a === "." || a === ".." || a.startsWith(".") || a.endsWith("."))
      return !1;
  return !0;
}
const dt = o().refine(
  hr,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), ia = k([
  "text-to-video",
  "image-to-video",
  "video-to-video",
  "text-to-image",
  "image-to-image",
  "text-to-audio",
  "text-to-speech",
  "audio-to-audio",
  "speech-to-text",
  "image-to-3d",
  "vision",
  "llm"
]), gr = I({
  q: o().trim().max(256).optional(),
  modality: na.optional(),
  category: ia.optional(),
  limit: f().int().min(1).max(100).optional(),
  cursor: o().min(1).max(2048).optional(),
  includePricing: A().optional()
}).strict(), Mo = k(["fal_platform_api", "offline_preset_catalog"]), Ir = I({
  endpointId: dt,
  displayName: o().trim().min(1).max(120),
  category: ia,
  modality: na,
  description: o(),
  status: o(),
  tags: v(o()),
  thumbnailUrl: o().url().optional(),
  modelUrl: o().url().optional(),
  licenseType: o().optional(),
  kind: o().optional(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  source: Mo
}).strict();
I({
  models: v(Ir),
  nextCursor: o().nullable(),
  hasMore: A(),
  source: Mo,
  pricingAvailable: A(),
  notice: o().optional()
}).strict();
const xt = I({
  modelId: dt,
  displayName: o().trim().min(1).max(120),
  modality: na,
  category: ia.optional(),
  isCustomEndpoint: A(),
  supportsImageToVideo: A(),
  estimatedUnitCostUsd: f().finite().min(0).max(100).nullable(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  typicalLatencySec: f().finite().positive().max(600),
  strengthTags: v(No).min(1)
}).strict(), sa = I({
  localMotionGraphicAlwaysOn: P(!0).default(!0),
  preferMotionGraphicForGraphics: A().default(!0),
  enabledModelIds: v(dt).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: v(xt).default([]),
  defaultDispatchMode: xo.default("single"),
  maxConcurrentCompareModels: f().int().min(1).max(3).default(2)
}).strict(), Oo = k([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), _r = k([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Ce = I({
  shotId: o().min(1),
  shotSemanticClass: Oo,
  chosenChannel: _r,
  selectedModelIds: v(dt),
  estimatedCostUsd: f().finite().min(0),
  pricingUnknown: P(!0).optional(),
  rationaleZh: o().min(1)
}).strict(), br = k([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
I({
  jobId: o().min(1),
  endpointId: dt,
  requestId: o().min(1),
  status: br,
  queuePosition: f().int().min(0).optional(),
  statusUrl: o().min(1),
  responseUrl: o().min(1),
  cancelUrl: o().min(1),
  downloadedLocalPath: o().min(1).optional()
}).strict();
const ra = "alibaba/happy-wan/", da = k([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), Sr = k(["480p", "720p", "1080p"]), bc = k(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), Po = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), $o = "1080p", Gt = 5, vr = 45;
function ca(e) {
  return e.startsWith(ra);
}
function la(e) {
  if (!ca(e)) return;
  const t = e.slice(ra.length).replace(/^prime\//, ""), a = da.safeParse(t);
  return a.success ? a.data : void 0;
}
function kr(e) {
  return Math.min(vr, Math.max(2, e));
}
const Cr = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, Et = Object.freeze(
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
    },
    ...da.options.map((e) => ({
      modelId: `${ra}${e}`,
      displayName: `HappyWan 4.0 · ${Cr[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: Gt * Po[$o],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      xt.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
);
function yr(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const a = t?.trim().toLowerCase();
  return a === "generation" || a === "video" || a === "image" || a === "second" ? e : null;
}
function Ar(e, {
  durationSec: t,
  actualDurationSec: a,
  resolution: n = $o,
  catalogEntry: r
} = {}) {
  if (la(e)) {
    const l = a ?? kr(
      t === void 0 || Number.isNaN(t) ? Gt : t
    ), m = Po[n] * 100;
    return Math.round(l * m) / 100;
  }
  const s = r?.modelId === e ? r : Et.find((l) => l.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const d = yr(s.unitPriceUsd, s.pricingUnit);
  if (d === null || s.pricingUnit?.trim().toLowerCase() !== "second") return d;
  const i = a ?? t ?? Gt;
  if (!Number.isFinite(i) || i <= 0) return null;
  const c = d * i;
  return Number.isFinite(c) ? c : null;
}
function Tr(e) {
  const t = la(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function Sc(e) {
  const t = gr.parse(e), a = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", d = Et.map((c) => ({
    endpointId: c.modelId,
    displayName: c.displayName,
    category: Tr(c),
    modality: c.modality,
    description: "",
    status: "active",
    tags: [...c.strengthTags],
    ...c.estimatedUnitCostUsd !== null && !ca(c.modelId) ? {
      unitPriceUsd: c.estimatedUnitCostUsd,
      pricingUnit: "generation"
    } : {},
    source: s
  })).filter(
    (c) => (!t.modality || t.modality === c.modality) && (!t.category || t.category === c.category) && `${c.endpointId} ${c.displayName} ${c.tags.join(" ")}`.toLowerCase().includes(a)
  ), i = r + n < d.length;
  return {
    models: d.slice(r, r + n),
    hasMore: i,
    nextCursor: i ? `preset:${r + n}` : null,
    source: s,
    pricingAvailable: !1,
    notice: "当前仅搜索内置模型。在桌面版保存 fal 密钥后可搜索全部模型。"
  };
}
const xr = Object.freeze(
  sa.parse({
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
function Er(e = [], t = Et) {
  const a = /* @__PURE__ */ new Map();
  for (const n of t)
    a.set(n.modelId, n);
  for (const n of e)
    a.set(n.modelId, xt.parse(n));
  return Array.from(a.values());
}
const Rt = k([
  "orca-plugin",
  "desktop-standalone"
]), Ra = I({
  carrierMode: Rt,
  embedBotChat: A(),
  showPluginConfigSidebar: A(),
  canJumpToOrcaGroup: A()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: Y.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: Y.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function vc(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? Ra.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : Ra.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const Rr = k([
  "orca_real_bot",
  "builtin_local_perspective"
]), wo = k([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), Nr = I({
  hasVideoStudioMcp: A(),
  installedOvsSkills: v(o().min(1)),
  soulCapabilityTag: A(),
  explicitProjectBinding: A()
}).strict(), Do = I({
  name: o().min(1).optional(),
  on: o().min(1).optional(),
  serverTargetKind: k(["server", "client"]).optional()
}).strict(), Fo = I({
  botId: o().min(1),
  displayName: o().min(1),
  agent: o().min(1),
  origin: Rr,
  linkState: wo,
  paused: A(),
  isDefaultLead: A(),
  specialtySummary: o().min(1),
  signals: Nr,
  hostLabel: o().min(1).optional(),
  isRemoteHost: A().optional(),
  server: Do.optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict(), Mr = I({
  proposalId: o().min(1),
  titleZh: o().min(1),
  authorBotName: o().min(1),
  status: k(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: o().min(1)
}).strict(), kc = I({
  activeProjectPath: o().min(1).nullable(),
  editorOpen: A(),
  mcpServerStatus: k(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: o().min(1).nullable(),
  defaultResponderBotId: o().min(1).nullable(),
  discoveredBots: v(Fo),
  defaultPermissionMode: We,
  defaultCostCapUsd: f().finite().min(0.1).max(100),
  recentProposals: v(Mr)
}).strict(), Or = I({
  command: o().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  available: A(),
  unavailableReasonZh: o().min(1).optional()
}).strict(), Pr = I({
  skillId: o().min(1),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  triggerPromptZh: o().min(1)
}).strict(), $r = I({
  serverId: o().min(1),
  labelZh: o().min(1),
  status: k(["ready", "offline", "setup_required"]),
  toolCount: f().int().min(0)
}).strict(), wr = I({
  harnessId: o().min(1),
  supportsMultimodalFiles: A(),
  slashCommands: v(Or),
  installedSkills: v(Pr),
  mcpServers: v($r),
  supportsThinkingStream: A(),
  supportsToolCallInspection: A(),
  supportsInterruptAndQueue: A(),
  supportsNativeSessionHandoff: A()
}).strict(), Dr = k([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), Fr = I({
  callId: o().min(1),
  toolName: o().min(1),
  argsPreview: o(),
  durationMs: f().finite().min(0),
  status: k(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: o()
}).strict(), Ur = I({
  workerId: o().min(1),
  labelZh: o().min(1),
  status: k(["running", "done", "blocked"]),
  targetAnchor: o().min(1).optional()
}).strict(), Lr = I({
  artifactId: o().min(1),
  kind: k(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: o().min(1),
  uriOrPath: o().min(1)
}).strict(), Uo = I({
  turnId: o().min(1),
  state: Dr,
  thinkingSummary: o().optional(),
  toolCalls: v(Fr),
  workerLinks: v(Ur).optional(),
  artifactLinks: v(Lr).optional(),
  orcaChatId: o().min(1).optional(),
  orcaChatEnvironment: o().min(1).optional()
}).strict(), ua = I({
  attachmentId: o().min(1),
  kind: k(["image", "video", "audio", "project", "file"]),
  filePath: o().min(1),
  displayName: o().min(1),
  mimeType: o().min(1).optional(),
  sizeBytes: f().int().min(0).optional()
}).strict();
function Cc(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const Lo = k([
  "user",
  "bot",
  "system"
]), Br = I({
  messageId: o().min(1),
  senderType: Lo,
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: v(ua).optional(),
  slashCommand: o().min(1).optional(),
  mentions: v(o().min(1)),
  routedToBotIds: v(o().min(1)),
  sourceCarrier: Rt,
  turnTrace: Uo.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1)
}).strict(), Zr = k([
  "orca_linked_group",
  "local_builtin_studio"
]), Vr = I({
  roomMode: Zr,
  defaultResponderBotId: o().min(1).nullable(),
  linkedBotIds: v(o().min(1)),
  messages: v(Br)
}).strict(), Gr = Object.freeze([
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
function Bo(e) {
  for (const t of Gr)
    if (t.test(e))
      return !0;
  return !1;
}
const Hr = k([
  "orca_custom_editor",
  "desktop_app"
]), yc = I({
  schemaVersion: P(1),
  activeProjectPath: o().min(1).nullable(),
  activeProjectRevision: B,
  carrier: Hr,
  defaultResponderBotId: o().min(1).nullable(),
  linkedStudioBots: v(o().min(1)),
  permissionMode: We,
  pendingNeedsMeIds: v(o().min(1)),
  updatedAtIso: o().min(1)
}).strict().superRefine((e, t) => {
  const a = (n, r) => {
    typeof n == "string" && Bo(n) && t.addIssue({
      code: Y.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  a(e.activeProjectPath, ["activeProjectPath"]), a(e.defaultResponderBotId, ["defaultResponderBotId"]), a(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (n, r) => a(n, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (n, r) => a(n, ["pendingNeedsMeIds", r])
  );
}), Ac = I({
  status: Qa,
  orcaAppInstalled: A(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1),
  discoveredBots: v(Fo),
  linkedCount: f().int().min(0),
  capableUnboundCount: f().int().min(0),
  unrelatedHiddenCount: f().int().min(0),
  probeDurationMs: f().finite().min(0)
}).strict(), Ht = Object.freeze([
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
function Na(e) {
  const t = e && Ht.some((a) => a.botId === e) ? e : "director-bot";
  return Ht.map((a) => ({
    ...a,
    isDefaultLead: a.botId === t,
    signals: {
      ...a.signals,
      installedOvsSkills: [...a.signals.installedOvsSkills]
    }
  }));
}
function Tc(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Kt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const xc = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function Ec(e = [], t = [], a) {
  const n = e.filter(Kt);
  if (n.length > 0) {
    const s = n.filter((i) => !i.paused);
    return {
      roomMode: "orca_linked_group",
      defaultResponderBotId: (s.find((i) => i.botId === a) ?? s.find((i) => i.linkState === "linked_ready") ?? s[0])?.botId ?? null,
      linkedBotIds: n.map((i) => i.botId),
      messages: [...t]
    };
  }
  return {
    roomMode: "local_builtin_studio",
    defaultResponderBotId: a && Ht.some((s) => s.botId === a) ? a : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function Rc(e) {
  const { roomMode: t, orcaConnected: a } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && a && n > 0;
  return wr.parse({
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
function Kr(e) {
  const t = [], a = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = a.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function zr(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Nc(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
function jr(e) {
  const t = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), a = [], n = /(?:^|[\s,，;；(（])@([A-Za-z0-9_\u4e00-\u9fff][A-Za-z0-9._\-\u4e00-\u9fff]*)/g;
  let r;
  for (; (r = n.exec(t)) !== null; ) {
    const s = r[1]?.trim();
    s && !a.includes(s) && a.push(s);
  }
  return a;
}
function qr(e, t) {
  const a = e.trim().toLowerCase();
  if (a)
    return t.find(
      (n) => n.botId.toLowerCase() === a || n.displayName.replace(/\s+/g, "").toLowerCase() === a
    );
}
function Mc(e, t, a) {
  const n = a.content.trim(), r = Kr(n), s = zr(n);
  if (n.length === 0 && (!a.attachments || a.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const d = t.filter((p) => p.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? d.length > 0 ? d : Na(e.defaultResponderBotId) : t, c = a.explicitMentions && a.explicitMentions.length > 0 ? Array.from(
    new Set(
      a.explicitMentions.map((p) => p.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : jr(n);
  if (c.length > 0) {
    const p = [], u = [], h = [], _ = [];
    for (const T of c) {
      const S = qr(T, i);
      if (!S) {
        u.push(T);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Kt(S)) {
          h.push(S.botId);
          continue;
        }
        if (S.paused) {
          _.push(S.botId);
          continue;
        }
      } else if (S.paused) {
        _.push(S.botId);
        continue;
      }
      p.includes(S.botId) || p.push(S.botId);
    }
    if (u.length > 0)
      return {
        ok: !1,
        statusCode: 400,
        code: "INVALID_MENTION_HANDLE",
        invalidHandles: u,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `未找到 @${u.join("、@")} 对应的成员，请从成员列表中点选有效对象。`
      };
    if (h.length > 0) {
      const T = h.map((S) => {
        const C = i.find((R) => R.botId === S);
        return C ? C.displayName : S;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_UNBOUND",
        unboundBotIds: h,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${T.join("、")}」尚未绑定本工程，请先在「管理可联动 Bots」中一键加入后再 @ 派单。`
      };
    }
    if (_.length > 0) {
      const T = _.map((S) => {
        const C = i.find((R) => R.botId === S);
        return C ? C.displayName : S;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: _,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${T.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
      };
    }
    return {
      ok: !0,
      statusCode: 200,
      roomMode: e.roomMode,
      mentions: p,
      routedToBotIds: p,
      // Explicitly preserve defaultResponderBotId unchanged!
      defaultResponderBotId: e.defaultResponderBotId,
      routingKind: "explicit_mention",
      isOfflineBuiltin: e.roomMode === "local_builtin_studio",
      ...s ? { slashCommand: s } : {},
      extractedFilePaths: r
    };
  }
  if (e.roomMode === "orca_linked_group") {
    const p = e.defaultResponderBotId;
    if (!p)
      return {
        ok: !1,
        statusCode: 409,
        code: "DEFAULT_LEAD_UNAVAILABLE",
        defaultResponderBotId: null,
        messageZh: "当前未指定默认负责人，消息未发送。请点击任意已绑定成员旁的皇冠图标设为「默认负责人」，或使用 @成员 直接点名。"
      };
    const u = i.find((h) => h.botId === p);
    return u ? u.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: p,
      messageZh: `默认负责人「${u.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : Kt(u) ? {
      ok: !0,
      statusCode: 200,
      roomMode: "orca_linked_group",
      mentions: [],
      routedToBotIds: [u.botId],
      defaultResponderBotId: u.botId,
      routingKind: "default_lead",
      isOfflineBuiltin: !1,
      ...s ? { slashCommand: s } : {},
      extractedFilePaths: r
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: p,
      messageZh: `默认负责人「${u.displayName}」尚未绑定，请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: p,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const l = i.filter((p) => p.origin === "builtin_local_perspective").length > 0 ? i.filter((p) => p.origin === "builtin_local_perspective") : Na(e.defaultResponderBotId), m = l.find((p) => p.botId === e.defaultResponderBotId) ?? l[0];
  return {
    ok: !0,
    statusCode: 200,
    roomMode: "local_builtin_studio",
    mentions: [],
    routedToBotIds: [m.botId],
    defaultResponderBotId: m.botId,
    routingKind: "offline_builtin",
    isOfflineBuiltin: !0,
    ...s ? { slashCommand: s } : {},
    extractedFilePaths: r
  };
}
const Qe = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: Qe.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: Qe.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: Qe.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: Qe.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: Qe.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
I({
  messageId: o().min(1).optional(),
  senderType: Lo.default("bot"),
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: v(ua).optional(),
  mentions: v(o().min(1)).default([]),
  routedToBotIds: v(o().min(1)).default([]),
  sourceCarrier: Rt.default("orca-plugin"),
  turnTrace: Uo.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}).strict();
I({
  content: o(),
  senderId: o().min(1).default("creator-local"),
  senderName: o().min(1).default("创作者"),
  explicitMentions: v(o().min(1)).optional(),
  attachments: v(ua).optional(),
  sourceCarrier: Rt.default("desktop-standalone"),
  createdAtIso: o().min(1).optional()
}).strict();
const Wr = I({
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive().min(Ge).max(at),
  sampleRate: f().int().positive().default(48e3),
  colorSpace: k(["rec709", "srgb", "p3"]).default("rec709")
}), Oe = I({
  schemaVersion: P(Re),
  id: o().min(1),
  name: o().min(1),
  revision: B,
  settings: Wr,
  tracks: v(za),
  nodeGraphs: v(ja),
  luts: v(Jt),
  generationBatches: v(zn),
  exportManifests: v(ss),
  playhead: z,
  selectedClipId: o().min(1).nullable().optional(),
  createdAt: o().min(1),
  updatedAt: o().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: v(eo).optional(),
  consistencyLocks: v(to).optional(),
  voiceProfiles: v(ea).optional(),
  audioMixSpec: ta.optional(),
  avSyncAnchors: v(Xa).optional(),
  referenceBreakdown: ps.optional(),
  brandReplicationBrief: fs.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: v(hi).optional(),
  botActions: v(gi).optional(),
  pendingBotPatches: v(re).optional(),
  orcaConnection: yi.optional(),
  githubBinding: Ti.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: Tt.optional(),
  conflictSessions: v(Ze).optional(),
  conflictAuditLog: v(ko).optional(),
  conflictSnapshots: v(Co).optional(),
  rolledBackAuditIds: v(o().min(1)).optional(),
  permissionMode: We.optional(),
  budgetGuard: ve.optional(),
  costLedger: v(go).optional(),
  stepFingerprintCache: v(Io).optional(),
  pendingNeedsMeCards: v(J).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: v(Ao).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: sa.optional(),
  cycleSpentUsd: f().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: v(o().min(1)).optional(),
  defaultResponderBotId: o().min(1).nullable().optional(),
  collaborationRoom: Vr.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: o().min(1).nullable().optional()
});
function Oc(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", a = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, d = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), c = i * 4, l = i * 6, m = i * 5, p = c + l + m, u = qa(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), h = "graph_hero_grade", _ = {
    schemaVersion: Re,
    id: t,
    name: a,
    revision: 1,
    settings: {
      width: r,
      height: s,
      fps: n,
      sampleRate: 48e3,
      colorSpace: "rec709"
    },
    luts: [u],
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
              ...jn,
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
              lutId: u.id,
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
            sourceRange: U(
              M(0, n),
              M(c, n)
            ),
            timelineStart: M(0, n),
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
            sourceRange: U(
              M(0, n),
              M(l, n)
            ),
            timelineStart: M(c, n),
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
                time: M(c + i * 2, n),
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
            sourceRange: U(
              M(0, n),
              M(m, n)
            ),
            timelineStart: M(c + l, n),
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
            sourceRange: U(
              M(0, n),
              M(l, n)
            ),
            timelineStart: M(c, n),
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
            sourceRange: U(
              M(0, n),
              M(p, n)
            ),
            timelineStart: M(0, n),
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
                time: M(0, n),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: M(i * 2, n),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: M(c, n),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: M(c + l, n),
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
            sourceRange: U(
              M(0, n),
              M(p, n)
            ),
            timelineStart: M(0, n),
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
                range: U(
                  M(0, n),
                  M(c, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: U(
                  M(c, n),
                  M(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: U(
                  M(c + l, n),
                  M(m, n)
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
    playhead: M(c, n),
    selectedClipId: "clip_hero",
    createdAt: d,
    updatedAt: d
  };
  return Oe.parse(_);
}
class $t extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, a, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = a, r !== void 0 && (this.trackId = r);
  }
}
function Yr(e, t) {
  const a = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), a.push(i));
  }, s = Zo(e, t.trackId);
  r(s);
  const d = t.clipId ?? G(t.payload.clipId);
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
function ma(e) {
  return JSON.parse(JSON.stringify(e));
}
function Zo(e, t) {
  const a = e.find((i) => i.id === t);
  if (a) return a;
  const n = t.toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(n);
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
function H(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function G(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function Vo(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, a) => t.timelineStart.value - a.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const a = e.clips[t - 1], n = e.clips[t], r = a.timelineStart.value + a.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = M(r, n.timelineStart.rate));
    }
  }
}
function Xr(e, t, a) {
  const n = t.payload, r = t.clipId ?? G(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const d = G(n.name);
  d && (s.name = d);
  const i = G(n.activeTakeId) ?? G(n.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = ma(l.mediaRef);
    }
  }
  const c = n.mediaRef;
  if (c && typeof c == "object") {
    const l = c, m = G(l.uri), p = l.kind;
    if (m && (p === "video" || p === "audio" || p === "image" || p === "generated" || p === "missing")) {
      const u = {
        uri: m,
        kind: p,
        ...G(l.mimeType) ? { mimeType: G(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = G(n.mediaUri) ?? G(n.uri);
    if (l) {
      const m = n.mediaKind, p = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: p,
        ...G(n.mimeType) ? { mimeType: G(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: a.authorBotId,
    lastBotPatchId: a.patchId
  };
}
function Qr(e, t, a) {
  const n = t.payload, r = t.clipId ?? G(n.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const d = H(n.durationFrames), i = H(n.durationSec) ?? H(n.newDurationSec), c = H(n.sourceStartFrames), l = H(n.sourceStartSec), m = H(n.timelineStartFrames), p = H(n.timelineStartSec);
  if (d !== void 0) {
    const u = Math.max(1, Math.round(d));
    s.sourceRange = U(
      s.sourceRange.startTime,
      M(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = he(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = U(
      s.sourceRange.startTime,
      M(
        Math.max(1, u.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (c !== void 0) {
    const u = Math.max(0, Math.round(c));
    s.sourceRange = U(
      M(u, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const u = he(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = U(
      M(
        Math.max(0, u.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (m !== void 0)
    s.timelineStart = M(
      Math.max(0, Math.round(m)),
      a
    );
  else if (p !== void 0 && p >= 0) {
    const u = he(p, a);
    s.timelineStart = M(Math.max(0, u.value), a);
  }
  Vo(e);
}
function Jr(e, t) {
  const a = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.round(c));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.max(0, he(c, a).value));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const d = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const c of i.clips)
        for (const l of c.beatMarkers) {
          const m = ze(l.time);
          d.push(Math.max(0, he(m, a).value));
        }
  return [...new Set(d)].sort((i, c) => i - c);
}
function ed(e, t, a, n) {
  const r = e.settings.fps, s = Jr(e, a), d = H(a.payload.toleranceSec), i = H(a.payload.maxSnapFrames) ?? (d !== void 0 ? Math.max(1, Math.round(d * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((c, l) => c.timelineStart.value - l.timelineStart.value);
    for (let c = 1; c < t.clips.length; c += 1) {
      const l = t.clips[c - 1], m = t.clips[c];
      if (a.clipId && m.id !== a.clipId && l.id !== a.clipId)
        continue;
      const p = m.timelineStart.value;
      let u, h = Number.POSITIVE_INFINITY;
      for (const N of s) {
        const y = Math.abs(N - p);
        y < h && y <= i && (h = y, u = N);
      }
      if (u === void 0 || u === p)
        continue;
      const _ = l.timelineStart.value + 1, T = m.timelineStart.value + m.sourceRange.duration.value, S = T - 1, C = Math.max(_, Math.min(S, u));
      if (C < _ || C > S)
        continue;
      const R = C - l.timelineStart.value, g = T - C;
      R >= 1 && g >= 1 && (l.sourceRange = U(
        l.sourceRange.startTime,
        M(R, l.sourceRange.duration.rate)
      ), m.timelineStart = M(C, r), m.sourceRange = U(
        m.sourceRange.startTime,
        M(g, m.sourceRange.duration.rate)
      ));
    }
    Vo(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function td(e, t, a) {
  const n = e.settings.fps, r = a.payload, s = t.kind === "subtitle" ? t : e.tracks.find((y) => y.kind === "subtitle") ?? t, d = a.clipId ?? G(r.clipId), i = d ? s.clips.find((y) => y.id === d) : s.clips[0];
  if (!i)
    return;
  const c = G(r.cueId) ?? G(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = G(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, p = i.sourceRange.duration.value, u = m + p, h = H(r.startFrames) ?? (H(r.startSec) !== void 0 ? he(H(r.startSec), n).value : m), _ = H(r.durationFrames) ?? (H(r.durationSec) !== void 0 ? he(H(r.durationSec), n).value : H(r.endFrames) !== void 0 ? H(r.endFrames) - h : H(r.endSec) !== void 0 ? he(H(r.endSec), n).value - h : Math.min(p, Math.max(1, Math.round(n * 2)))), T = Math.max(
    m,
    Math.min(u - 1, Math.round(h))
  ), S = Math.max(1, u - T), C = Math.max(1, Math.min(S, Math.round(_))), R = G(r.speaker), g = {
    id: c,
    range: U(
      M(T, n),
      M(C, n)
    ),
    text: l,
    ...R ? { speaker: R } : {}
  }, N = i.subtitleCues.findIndex((y) => y.id === c);
  N >= 0 ? i.subtitleCues[N] = g : i.subtitleCues.push(g);
}
function ad(e, t, a, n) {
  const r = t.payload, s = t.clipId ?? G(r.clipId), d = s ? e.clips.find((c) => c.id === s) : e.clips[0], i = {
    ...ma(r),
    appliedByBotId: a.authorBotId,
    patchId: a.patchId,
    appliedAt: n
  };
  d ? d.metadata = {
    ...d.metadata ?? {},
    aeTemplate: i
  } : e.metadata = {
    ...e.metadata ?? {},
    aeTemplate: i
  };
}
function pa(e, t, a = {}) {
  const n = re.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new $t(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new $t(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const c = Yr(
        e.tracks,
        i
      );
      for (const l of c)
        if (l.locked)
          throw new $t(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = B.parse(e.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), d = ma(e);
  if (n.gradeParams) {
    const i = n.gradeParams, c = d.selectedClipId ? d.tracks.flatMap((m) => m.clips).find((m) => m.id === d.selectedClipId) : void 0, l = (c?.nodeGraphId ? d.nodeGraphs.find((m) => m.id === c.nodeGraphId) : void 0) ?? d.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const p = l.nodes.find((u) => u.kind === "lut_3d");
      p && p.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? p.params.lutId = null : (d.luts.some((u) => u.id === i.lutId) || d.luts.push(qa(i.lutId, i.lutId, 2)), p.params.lutId = i.lutId)), i.lutStrength !== void 0 && (p.params.intensity = i.lutStrength));
    }
  }
  if (n.audioMixParams) {
    const i = n.audioMixParams;
    if (i.targetLufs !== void 0 || i.duckingEnabled !== void 0 || i.duckingAttenuationDb !== void 0) {
      const c = d.tracks.filter((m) => m.kind === "audio").map((m) => m.id), l = d.audioMixSpec ?? {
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
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const c = Zo(d.tracks, i.trackId);
      if (c)
        switch (i.action) {
          case "replace_clip":
            Xr(c, i, n);
            break;
          case "trim_clip":
            Qr(c, i, d.settings.fps);
            break;
          case "snap_to_beats":
            ed(d, c, i, s);
            break;
          case "upsert_subtitle":
            td(d, c, i);
            break;
          case "apply_ae_template":
            ad(c, i, n, s);
            break;
        }
    }
  return d.pendingBotPatches && (d.pendingBotPatches = d.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), d.revision = r, d.updatedAt = s, Oe.parse(d);
}
function Ve(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Ve(t);
  else
    for (const t of Object.keys(e))
      Ve(e[t]);
  return e;
}
function od(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), a = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), d = [...new Set(e.hardViolations ?? [])], i = d.length > 0 ? 25 : 0, c = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * a + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return vo.parse({
    avSyncAndBeatScore: a,
    assetConsistencyScore: n,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: c,
    hardViolations: d
  });
}
function K(e) {
  return JSON.parse(JSON.stringify(e));
}
function nd(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const a = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return a || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function id(e) {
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
function nt(e, t) {
  const a = [], n = nd(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
  t.gradeParams && Object.keys(t.gradeParams).length > 0 && a.push({
    trackId: r,
    clipId: n,
    paramGroup: "grade"
  }), t.audioMixParams && Object.keys(t.audioMixParams).length > 0 && a.push({
    trackId: s,
    clipId: n,
    paramGroup: "audio"
  });
  for (const i of t.timelineEdits ?? []) {
    const c = id(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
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
function sd(e, t) {
  const a = /* @__PURE__ */ new Set();
  t && a.add("revision_stale");
  for (const n of e)
    switch (n.paramGroup) {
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
function rd(e, t) {
  let a = !1, n = !1;
  for (const r of t.timelineEdits ?? []) {
    const s = r.payload;
    if ((s.destructiveDelete === !0 || s.deleteTrack === !0 || s.deleteClips === !0 || s.actionKind === "delete_clip") && (a = !0), (s.narrativeRewrite === !0 || s.rewriteMainStory === !0) && (n = !0), r.action === "trim_clip") {
      const d = e.tracks.flatMap((c) => c.clips).find((c) => c.id === (r.clipId ?? s.clipId)), i = typeof s.durationSec == "number" ? s.durationSec : typeof s.newDurationSec == "number" ? s.newDurationSec : void 0;
      if (d && i !== void 0) {
        const c = d.sourceRange.duration.value / Math.max(1, d.sourceRange.duration.rate);
        c > 0 && i < c * 0.35 && (a = !0);
      }
    }
  }
  return { hasDestructiveDelete: a, hasNarrativeRewrite: n };
}
function dd(e, t) {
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
function zt(e, t, a, n, r) {
  const s = rd(e, t), d = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, c = [...n?.hardViolations ?? []];
  let l = 76, m = 78, p = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const y = t.gradeParams.exposure ?? 0, x = t.gradeParams.saturation ?? 1;
    (Math.abs(y) > 1.5 || x > 1.8) && (m -= 14);
  }
  t.audioMixParams && (p += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (p += 4), t.audioMixParams.duckingEnabled && (p += 4));
  let h = !1, _ = !1;
  for (const y of t.timelineEdits ?? []) {
    const x = y.payload;
    if (x.avDriftFrames !== void 0 && Number(x.avDriftFrames) > 1 && c.push("AV_DRIFT_EXCEEDED"), (x.createsGap === !0 || Number(x.gapFrames ?? 0) > 0) && c.push("TIMELINE_GAP_DETECTED"), x.breaksAssetLock === !0 && c.push("ASSET_LOCK_BROKEN"), x.truePeakDbtp !== void 0 && Number(x.truePeakDbtp) > -1 && c.push("TRUE_PEAK_EXCEEDED"), y.action === "snap_to_beats" && (h = !0, l += 16), y.action === "trim_clip") {
      const O = typeof x.durationSec == "number" ? x.durationSec : typeof x.durationFrames == "number" ? x.durationFrames / Math.max(1, e.settings.fps) : void 0;
      O !== void 0 && O > 0 ? (_ = !0, l += 10) : O !== void 0 && O <= 0 && c.push("TIMELINE_GAP_DETECTED");
    }
    y.action === "upsert_subtitle" && (u += 10), y.action === "replace_clip" && (m += 6);
  }
  try {
    const x = pa(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((O) => O.kind === "video");
    if (x && x.clips.length >= 2) {
      const O = [...x.clips].sort(
        (E, b) => E.timelineStart.value - b.timelineStart.value
      );
      for (let E = 1; E < O.length; E += 1) {
        const b = O[E - 1].timelineStart.value + O[E - 1].sourceRange.duration.value;
        O[E].timelineStart.value > b + Math.max(1, Math.round(e.settings.fps * 0.1)) && c.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    c.push("TIMELINE_GAP_DETECTED");
  }
  const T = r?.allowHybridSynergy ?? !0;
  a === "hybrid_merged" && T && c.length === 0 && !d && !i && t.gradeParams && (h || _ || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), p = Math.max(p, 92), u = Math.max(u, 91));
  const S = n?.avSyncAndBeatScore ?? l, C = n?.assetConsistencyScore ?? m, R = n?.broadcastAudioScore ?? p;
  let g = n?.narrativeIntegrityScore ?? u;
  return d && (g = Math.min(g, 52)), i && (g = Math.min(g, 55)), { score: od({
    avSyncAndBeatScore: S,
    assetConsistencyScore: C,
    broadcastAudioScore: R,
    narrativeIntegrityScore: g,
    hardViolations: c
  }), hasDestructiveDelete: d, hasNarrativeRewrite: i };
}
function Ma(e, t, a) {
  const n = nt(e, t), r = nt(e, a);
  if (!dd(n, r))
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
    return pa(e, {
      ...c,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), c;
  } catch {
    return null;
  }
}
function Go(e, t, a, n) {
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
  } : s && a < n.minLeadMargin ? {
    rationaleZh: `前两项方案得分非常接近（${r.score.weightedTotal} vs ${s.score.weightedTotal}，分差仅 +${a} < +${n.minLeadMargin}），已转交创作者分屏对比拍板。`
  } : {
    rationaleZh: `推荐「${r.summaryZh}」（${r.score.weightedTotal} 分${s ? `，领先次优 +${a} 分` : ""}）：音画卡点 ${r.score.avSyncAndBeatScore}、一致性 ${r.score.assetConsistencyScore}、混音 ${r.score.broadcastAudioScore}、叙事 ${r.score.narrativeIntegrityScore}。`
  };
}
function Q(e, t = {}) {
  const a = t.pausedNodeId ?? e.touchedKeys[0]?.clipId ?? e.conflictId, n = t.createdAtIso ?? e.updatedAtIso, r = e.status === "all_fail_qc", s = t.extraWarningZh ? `${t.extraWarningZh} ${e.rationaleZh}` : e.rationaleZh;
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
        labelZh: `采用 ${l.authorBotIds.map((m) => Ee(m)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return J.parse({
    decisionId: `needs_conflict_${e.conflictId}`,
    triggerKind: "multi_bot_conflict_decision",
    pausedNodeId: a,
    contextSummaryZh: s,
    questionZh: r ? "所有候选方案均未通过质检，是否让 Bots 按要求重做？" : e.cascadingConflict ? "检测到新 Bot 级联冲突并已重算评分，确认采纳哪个方案？" : "多位 Bot 同时修改同一片段，希望采纳哪个最优方案？",
    options: d,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    conflictId: e.conflictId,
    createdAtIso: n
  });
}
function cd(e, t, a = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((y) => re.parse(y)), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = Tt.parse(
    e.autoApprovePolicy ?? Zt
  ), i = [];
  let c = !1;
  for (const y of r)
    i.push(...nt(e, y)), y.expectedRevision !== e.revision && (c = !0);
  const l = sd(i, c), m = [];
  if (r.forEach((y, x) => {
    const O = x === 0 ? "bot_a" : "bot_b", E = a.scoreHintsByPatchId?.[y.patchId], b = zt(e, y, O, E);
    m.push(
      kt.parse({
        candidateId: `cand_${y.patchId}`,
        origin: O,
        authorBotIds: [y.authorBotId],
        hasDestructiveDelete: b.hasDestructiveDelete,
        hasNarrativeRewrite: b.hasNarrativeRewrite,
        score: b.score,
        summaryZh: y.summaryZh ?? `${Ee(y.authorBotId)} 提案`,
        patchPayload: y
      })
    );
  }), r.length >= 2) {
    let y = Ma(e, r[0], r[1]);
    if (y && r.length > 2)
      for (let x = 2; x < r.length; x += 1) {
        const O = Ma(e, y, r[x]);
        O && (y = O);
      }
    if (y) {
      const x = zt(
        e,
        y,
        "hybrid_merged",
        a.hybridScoreHint
      );
      m.push(
        kt.parse({
          candidateId: `cand_${y.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((O) => O.authorBotId))],
          hasDestructiveDelete: x.hasDestructiveDelete,
          hasNarrativeRewrite: x.hasNarrativeRewrite,
          score: x.score,
          summaryZh: y.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: y
        })
      );
    }
  }
  m.sort((y, x) => x.score.weightedTotal !== y.score.weightedTotal ? x.score.weightedTotal - y.score.weightedTotal : y.origin === "hybrid_merged" && x.origin !== "hybrid_merged" ? -1 : x.origin === "hybrid_merged" && y.origin !== "hybrid_merged" ? 1 : y.candidateId.localeCompare(x.candidateId));
  const p = m.every(
    (y) => y.score.weightedTotal < 70 || y.score.hardViolations.length > 0
  ), u = m[0], h = m[1], _ = h ? u.score.weightedTotal - h.score.weightedTotal : u.score.weightedTotal, { rationaleZh: T, failingQcItemsZh: S } = Go(
    m,
    p,
    _,
    d
  ), C = a.conflictId ?? `conf_${oe(`${e.id}:${e.revision}:${r.map((y) => y.patchId).join("|")}`).slice(0, 10)}`, R = p ? "all_fail_qc" : _ < d.minLeadMargin ? "escalated_manual" : "open", g = Ze.parse({
    conflictId: C,
    domains: l,
    baseRevision: e.revision,
    status: R,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: p ? null : u.candidateId,
    leadMargin: _,
    rationaleZh: T,
    ...S ? { failingQcItemsZh: S } : {},
    ...a.cascadingEvents && a.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...a.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), N = Q(g, {
    createdAtIso: s
  });
  return {
    session: g,
    needsMeCard: N,
    elapsedMs: Date.now() - n
  };
}
function Pc(e, t, a, n = {}) {
  const r = re.parse(a), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = /* @__PURE__ */ new Map();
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
  return cd(e, Array.from(d.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const ld = I({
  conflictId: o().min(1),
  executionMode: k([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: B,
  actor: o().min(1).optional(),
  chosenCandidateId: o().min(1).optional(),
  arbiterActor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function ud(e, t) {
  return t.some((a) => e.has(a.clipId));
}
function $c(e, t) {
  const a = ld.safeParse(t);
  if (!a.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${a.error.issues.map(($) => $.message).join("；")}`
    };
  const n = a.data, r = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), s = n.executionMode === "auto_if_authorized" || n.executionMode === "auto_with_guardrails";
  if (n.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `工程版本已变更为 r${e.revision}（请求预期 r${n.expectedRevision}），请重新拉取冲突评分后再确认。`
    };
  if (!s && n.actor !== "human-workbench")
    return {
      ok: !1,
      statusCode: 403,
      code: "UNAUTHORIZED_APPLY",
      messageZh: `仅创作者工作台（human-workbench）可执行人工冲突采纳，已拦截未授权角色「${n.actor ?? "未知"}」（UNAUTHORIZED_APPLY）。`
    };
  const d = e.conflictSessions ?? [], i = d.find(($) => $.conflictId === n.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${n.conflictId}」，工程未做任何修改。`
    };
  const c = Ze.safeParse(i);
  if (!c.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突会话结构无效：${c.error.issues.map(($) => $.message).join("；")}`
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
  const m = Tt.safeParse(
    e.autoApprovePolicy ?? Zt
  );
  if (s && !m.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: Q(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const p = m.success ? m.data : Zt, u = l.candidates.map(
    ($) => {
      const W = re.parse($.patchPayload), Nt = $.origin === "hybrid_merged" && $.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, Mt = zt(
        e,
        W,
        $.origin,
        void 0,
        { allowHybridSynergy: Nt }
      );
      return kt.parse({
        ...$,
        hasDestructiveDelete: Mt.hasDestructiveDelete,
        hasNarrativeRewrite: Mt.hasNarrativeRewrite,
        score: Mt.score,
        patchPayload: W
      });
    }
  );
  u.sort(($, W) => W.score.weightedTotal !== $.score.weightedTotal ? W.score.weightedTotal - $.score.weightedTotal : $.origin === "hybrid_merged" && W.origin !== "hybrid_merged" ? -1 : W.origin === "hybrid_merged" && $.origin !== "hybrid_merged" ? 1 : $.candidateId.localeCompare(W.candidateId));
  const h = u.every(
    ($) => $.score.weightedTotal < 70 || $.score.hardViolations.length > 0
  ), _ = u[0], T = u[1], S = T ? _.score.weightedTotal - T.score.weightedTotal : _.score.weightedTotal, { rationaleZh: C, failingQcItemsZh: R } = Go(
    u,
    h,
    S,
    p
  ), g = Ze.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: h ? null : _.candidateId,
    leadMargin: S,
    rationaleZh: C,
    ...R ? { failingQcItemsZh: R } : {},
    status: h ? "all_fail_qc" : l.status
  }), N = new Set(l.sourcePatches.map(($) => $.patchId)), y = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map(($) => $.clipId) : l.sourcePatches.flatMap(
      ($) => nt(e, $).map((W) => W.clipId)
    )
  ), x = (e.pendingBotPatches ?? []).find(($) => {
    if (N.has($.patchId)) return !1;
    const W = nt(e, $);
    return ud(y, W);
  }), O = d.find(($) => $.conflictId === l.conflictId || !$.touchedKeys.some(
    (Nt) => y.has(Nt.clipId)
  ) ? !1 : $.status === "open" || $.status === "pending_decision" || $.status === "resolved" && $.baseRevision >= l.baseRevision);
  if (x || O)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: Q(
        { ...g, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let E, b;
  if (s) {
    if (p.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: Q(g, {
          extraWarningZh: "自动合入已关闭（默认保护），需你亲自选择方案。",
          createdAtIso: r
        })
      };
    if (!n.arbiterActor || !p.allowedArbiterBotIds.includes(n.arbiterActor) || n.actor !== void 0 && n.actor !== "human-workbench" && n.actor !== n.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${n.arbiterActor ?? n.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
        needsMeCard: Q(g, {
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
        needsMeCard: Q(
          { ...g, status: "escalated_manual" },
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
        needsMeCard: Q(
          { ...g, status: "all_fail_qc" },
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
        needsMeCard: Q(g, {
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
        needsMeCard: Q(
          { ...g, status: "escalated_manual" },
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
        needsMeCard: Q(g, {
          extraWarningZh: "存在硬性质检违规，需人工确认。",
          createdAtIso: r
        })
      };
    if (_.score.weightedTotal < p.minOutcomeScore)
      return {
        ok: !1,
        statusCode: 409,
        code: "OUTCOME_SCORE_BELOW_THRESHOLD",
        messageZh: `最优候选得分 ${_.score.weightedTotal} 低于自动审批门槛 ${p.minOutcomeScore}，已转交人工确认。`,
        needsMeCard: Q(
          { ...g, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (T && S < p.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${S}（低于门槛 +${p.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: Q(
          { ...g, status: "escalated_manual" },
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
        needsMeCard: Q(g, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    E = _, b = `bot_auto:${n.arbiterActor}`;
  } else {
    const $ = n.chosenCandidateId ?? g.recommendedCandidateId;
    if (E = u.find(
      (W) => W.candidateId === $
    ), !E)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String($)}」。`
      };
    b = "human_manual";
  }
  if (E.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${E.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const w = `aud_${oe(`${l.conflictId}:${E.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, D = `snap_${oe(`${w}:${e.revision}`).slice(0, 12)}`, F = Co.parse({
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
  }), L = pa(
    e,
    {
      ...E.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), ce = (L.pendingBotPatches ?? []).filter(
    ($) => !N.has($.patchId)
  ), Ie = u.find(
    ($) => $.candidateId !== E.candidateId
  ), _e = Ie ? `${E.score.weightedTotal} vs ${Ie.score.weightedTotal} (delta ${E.score.weightedTotal - Ie.score.weightedTotal >= 0 ? "+" : ""}${E.score.weightedTotal - Ie.score.weightedTotal})` : `${E.score.weightedTotal}/100`, Pe = ko.parse({
    auditId: w,
    conflictId: l.conflictId,
    resolvedBy: b,
    conflictingActors: [...new Set(l.sourcePatches.map(($) => $.authorBotId))],
    chosenCandidateId: E.candidateId,
    scoreDeltaSummary: _e,
    rationaleZh: g.rationaleZh,
    preMergeSnapshotId: D,
    resolvedAtIso: r,
    appliedRevision: L.revision,
    policySnapshot: K(p)
  }), ct = d.map(
    ($) => $.conflictId === l.conflictId ? Ze.parse({
      ...g,
      status: "resolved",
      resolvedAuditId: w,
      updatedAtIso: r
    }) : $
  ), Ye = (L.pendingNeedsMeCards ?? []).filter(
    ($) => $.conflictId !== l.conflictId
  ), Xe = Oe.parse({
    ...L,
    pendingBotPatches: ce,
    conflictSessions: ct,
    conflictAuditLog: [...L.conflictAuditLog ?? [], Pe],
    conflictSnapshots: [...(L.conflictSnapshots ?? []).slice(-19), F],
    pendingNeedsMeCards: Ye
  }), Jo = Ve(
    Xe.conflictAuditLog[Xe.conflictAuditLog.length - 1]
  );
  for (const $ of Xe.conflictAuditLog ?? [])
    Ve($);
  for (const $ of Xe.conflictSnapshots ?? [])
    Ve($);
  return {
    ok: !0,
    resolvedBy: b,
    auditRecord: Jo,
    chosenCandidate: E,
    project: Xe
  };
}
const md = I({
  auditId: o().min(1),
  expectedRevision: B,
  actor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function wc(e, t) {
  const a = Date.now(), n = md.safeParse(t);
  if (!n.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_AUDIT_ID",
      messageZh: "请提供有效的审计记录 ID（auditId）与工程版本号（expectedRevision）以执行冲突回滚。"
    };
  const { auditId: r, expectedRevision: s, actor: d } = n.data, i = n.data.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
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
  const c = e.conflictAuditLog ?? [], l = c.findIndex((E) => E.auditId === r), m = l >= 0 ? c[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const p = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (E) => E.conflictId === m.conflictId
  );
  if (p.has(r) || u?.resolvedAuditId === r && u.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const h = (e.conflictSnapshots ?? []).find(
    (E) => E.snapshotId === m.preMergeSnapshotId
  );
  if (!h)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const _ = m.appliedRevision ?? h.baseRevision + 1, T = c.slice(l + 1).some((E) => !p.has(E.auditId));
  if (e.revision !== _ || T)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const S = B.parse(e.revision + 1), C = /* @__PURE__ */ new Map();
  for (const E of h.pendingBotPatches)
    C.set(E.patchId, {
      ...K(E),
      expectedRevision: S,
      mode: "propose_only"
    });
  for (const E of h.rolledBackProposals)
    C.set(E.patchId, {
      ...K(E),
      expectedRevision: S,
      mode: "propose_only"
    });
  const R = Array.from(C.values()), g = (e.conflictSessions ?? []).map(
    (E) => E.conflictId === m.conflictId ? Ze.parse({
      ...E,
      status: "rolled_back",
      baseRevision: S,
      sourcePatches: E.sourcePatches.map((b) => ({
        ...K(b),
        expectedRevision: S,
        mode: "propose_only"
      })),
      candidates: E.candidates.map((b) => ({
        ...K(b),
        patchPayload: {
          ...K(b.patchPayload),
          expectedRevision: S,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : E
  ), N = g.find(
    (E) => E.conflictId === m.conflictId
  ), y = (e.pendingNeedsMeCards ?? []).filter(
    (E) => E.conflictId !== m.conflictId
  ), x = N ? [
    ...y,
    Q(N, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : y, O = Oe.parse({
    ...e,
    revision: S,
    updatedAt: i,
    tracks: K(h.tracks),
    nodeGraphs: K(h.nodeGraphs),
    luts: K(h.luts),
    audioMixSpec: h.audioMixSpec ? K(h.audioMixSpec) : void 0,
    voiceProfiles: h.voiceProfiles ? K(h.voiceProfiles) : void 0,
    pendingBotPatches: R,
    conflictSessions: g,
    pendingNeedsMeCards: x,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const E of O.conflictAuditLog ?? [])
    Ve(E);
  return {
    ok: !0,
    restoredSnapshotId: h.snapshotId,
    restoredProposalIds: h.rolledBackProposals.map((E) => E.patchId),
    elapsedMs: Date.now() - a,
    project: O
  };
}
function $e(e, t, a, n) {
  try {
    const r = se(e), s = se(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: a,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function pd(e) {
  const t = new Set(e.nodes.map((d) => d.id)), a = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const d of e.nodes)
    a.set(d.id, 0), n.set(d.id, []);
  for (const d of e.edges) {
    if (!t.has(d.fromNodeId) || !t.has(d.toNodeId))
      continue;
    const i = n.get(d.fromNodeId);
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
    const i = n.get(d) ?? [];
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
function fd(e) {
  const t = [], a = Oe.safeParse(e);
  if (!a.success) {
    for (const S of a.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: S.path.join(".") || "project",
        message: S.message
      });
    return { valid: !1, issues: t };
  }
  const n = (S, C, R, g) => {
    S.has(C) ? t.push({
      code: "DUPLICATE_ID",
      path: R,
      message: `Duplicate ${g} id "${C}"`
    }) : S.add(C);
  }, r = e.settings.fps;
  e.playhead.value < 0 && t.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${e.playhead.value})`
  }), $e(e.playhead.rate, r, "playhead.rate", t) || t.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${e.playhead.rate}) does not match project.settings.fps (${r})`
  });
  const s = /* @__PURE__ */ new Set();
  e.luts.forEach((S, C) => {
    n(s, S.id, `luts[${C}].id`, "CubeLut3D");
  });
  const d = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((S, C) => {
    n(d, S.id, `nodeGraphs[${C}].id`, "NodeGraph");
    const R = /* @__PURE__ */ new Set();
    let g = !1;
    S.nodes.forEach((x, O) => {
      n(
        R,
        x.id,
        `nodeGraphs[${C}].nodes[${O}].id`,
        "CompositorNode"
      ), x.kind === "output" && (g = !0), x.kind === "lut_3d" && x.params.lutId !== null && (s.has(x.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${C}].nodes[${O}].params.lutId`,
        message: `LUT node "${x.id}" references missing CubeLut3D "${x.params.lutId}"`
      }));
    }), g || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${C}].nodes`,
      message: `NodeGraph "${S.id}" must contain at least one output node`
    });
    const N = /* @__PURE__ */ new Set();
    S.edges.forEach((x, O) => {
      n(
        N,
        x.id,
        `nodeGraphs[${C}].edges[${O}].id`,
        "CompositorEdge"
      ), R.has(x.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${C}].edges[${O}].fromNodeId`,
        message: `Edge "${x.id}" references missing fromNodeId "${x.fromNodeId}"`
      }), R.has(x.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${C}].edges[${O}].toNodeId`,
        message: `Edge "${x.id}" references missing toNodeId "${x.toNodeId}"`
      }), x.fromNodeId === x.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${C}].edges[${O}]`,
        message: `Edge "${x.id}" forms a self-loop on node "${x.fromNodeId}"`
      });
    });
    const y = pd(S);
    y.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${C}].edges`,
      message: `NodeGraph "${S.id}" contains a cycle involving nodes: ${y.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  e.tracks.forEach((S, C) => {
    n(i, S.id, `tracks[${C}].id`, "Track"), S.markers.forEach((g, N) => {
      n(
        m,
        g.id,
        `tracks[${C}].markers[${N}].id`,
        "Marker"
      );
    });
    const R = [];
    if (S.clips.forEach((g, N) => {
      const y = `tracks[${C}].clips[${N}]`;
      if (n(c, g.id, `${y}.id`, "Clip"), g.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${y}.timelineStart.value`,
        message: `Clip "${g.id}" has negative timelineStart (${g.timelineStart.value})`
      }), $e(
        g.timelineStart.rate,
        r,
        `${y}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${y}.timelineStart.rate`,
        message: `Clip "${g.id}" timelineStart.rate (${g.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), $e(
        g.sourceRange.startTime.rate,
        g.sourceRange.duration.rate,
        `${y}.sourceRange.duration.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${y}.sourceRange.duration.rate`,
        message: `Clip "${g.id}" sourceRange startTime.rate (${g.sourceRange.startTime.rate}) differs from duration.rate (${g.sourceRange.duration.rate})`
      }), g.sourceRange.duration.value <= 0)
        t.push({
          code: "NON_POSITIVE_DURATION",
          path: `${y}.sourceRange.duration.value`,
          message: `Clip "${g.id}" must have positive duration (received ${g.sourceRange.duration.value})`
        });
      else
        try {
          const E = U(
            g.timelineStart,
            g.sourceRange.duration
          );
          It(E), It(g.sourceRange), R.push({
            clipId: g.id,
            index: N,
            range: E
          });
        } catch (E) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${y}.timelineStart`,
            message: E instanceof Error ? E.message : String(E)
          });
        }
      g.nodeGraphId && !d.has(g.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${y}.nodeGraphId`,
        message: `Clip "${g.id}" references unknown nodeGraphId "${g.nodeGraphId}"`
      });
      const x = [], O = /* @__PURE__ */ new Set();
      g.takes.forEach((E, b) => {
        const w = `${y}.takes[${b}]`;
        n(l, E.id, `${w}.id`, "TakeCandidate"), O.add(E.id), E.clipId !== g.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${w}.clipId`,
          message: `Take "${E.id}" has clipId "${E.clipId}" but belongs to clip "${g.id}"`
        }), E.status === "active" && x.push(E.id);
      }), x.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${y}.takes`,
        message: `Clip "${g.id}" has multiple active takes: ${x.join(", ")}`
      }), g.activeTakeId ? O.has(g.activeTakeId) ? x.includes(g.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${y}.activeTakeId`,
        message: `Clip "${g.id}" activeTakeId "${g.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${y}.activeTakeId`,
        message: `Clip "${g.id}" activeTakeId "${g.activeTakeId}" does not exist in clip.takes`
      }) : x.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${y}.activeTakeId`,
        message: `Clip "${g.id}" has active take "${x[0]}" but activeTakeId is unset`
      }), g.markers.forEach((E, b) => {
        n(
          m,
          E.id,
          `${y}.markers[${b}].id`,
          "Marker"
        );
      }), g.beatMarkers.forEach((E, b) => {
        const w = `${y}.beatMarkers[${b}]`;
        n(u, E.id, `${w}.id`, "AudioBeatMarker"), $e(E.time.rate, r, `${w}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${w}.time.rate`,
          message: `AudioBeatMarker "${E.id}" time.rate (${E.time.rate}) does not match project.settings.fps (${r})`
        });
      }), g.subtitleCues.forEach((E, b) => {
        const w = `${y}.subtitleCues[${b}]`;
        if (n(p, E.id, `${w}.id`, "SubtitleCue"), E.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${w}.range.startTime.value`,
          message: `SubtitleCue "${E.id}" has negative start time`
        }), E.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${w}.range.duration.value`,
            message: `SubtitleCue "${E.id}" must have positive duration`
          });
        else
          try {
            It(E.range);
          } catch (D) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${w}.range`,
              message: D instanceof Error ? D.message : String(D)
            });
          }
        (!$e(
          E.range.startTime.rate,
          r,
          `${w}.range.startTime.rate`,
          t
        ) || !$e(
          E.range.duration.rate,
          r,
          `${w}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${w}.range`,
          message: `SubtitleCue "${E.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), S.kind === "video" || S.kind === "subtitle")
      for (let g = 0; g < R.length; g++)
        for (let N = g + 1; N < R.length; N++) {
          const y = R[g], x = R[N];
          if (y && x)
            try {
              Yt(y.range, x.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${C}].clips[${x.index}]`,
                message: `Clip "${x.clipId}" overlaps clip "${y.clipId}" on ${S.kind} track "${S.id}"`
              });
            } catch (O) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${C}].clips[${x.index}]`,
                message: O instanceof Error ? O.message : String(O)
              });
            }
        }
  });
  const h = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((S, C) => {
    n(
      h,
      S.id,
      `generationBatches[${C}].id`,
      "GenerationBatch"
    ), S.variants.forEach((R, g) => {
      n(
        _,
        R.id,
        `generationBatches[${C}].variants[${g}].id`,
        "TakeVariant"
      );
    });
  });
  const T = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((S, C) => {
    n(
      T,
      S.id,
      `exportManifests[${C}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function Ho(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function hd(e, t, a) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(a) && a > 0 ? a : 24;
  return Math.max(1, Math.round(n / r * s));
}
const pt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function Dc(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), a = hd(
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
  const n = /* @__PURE__ */ new Map(), r = (u, h) => {
    if (!Number.isFinite(u) || u < 0) return;
    const _ = Math.round(u), T = n.get(_);
    (T === void 0 || pt[h] < pt[T]) && n.set(_, h);
  };
  r(e.playheadFrame, "playhead");
  for (const u of e.clipEdgeFrames) r(u, "clip_edge");
  for (const u of e.downbeatFrames) r(u, "downbeat");
  const s = Array.from(n.keys()).sort((u, h) => u - h);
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
    const u = d + i >>> 1;
    s[u] < t ? d = u + 1 : i = u;
  }
  const c = [d - 1, d, d + 1];
  let l = null, m = 1 / 0, p = null;
  for (const u of c) {
    if (u < 0 || u >= s.length) continue;
    const h = s[u], _ = Math.abs(h - t);
    if (_ > a) continue;
    const T = n.get(h);
    (l === null || _ < m || _ === m && p !== null && pt[T] < pt[p]) && (l = h, m = _, p = T);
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
    source: p,
    toleranceFrames: a
  };
}
function Fc(e) {
  const t = Ho(e.fps), a = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const h = e.currentStartFrame - e.currentSourceInFrame, _ = 0, T = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, S = Math.max(
      _,
      h,
      T
    ), C = Math.max(S, e.currentEndFrame - t);
    let R = n, g = null;
    n < S ? (R = S, S === T && T > _ && T >= h ? g = "neighbor_bound" : S === h && h > 0 ? g = "source_in_bound" : n < 0 ? g = "timeline_zero" : g = "source_in_bound") : n > C && (R = C, g = "min_duration");
    const N = R - e.currentStartFrame, y = Math.max(0, e.currentSourceInFrame + N);
    return {
      clampedFrame: R,
      nextStartFrame: R,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: y,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: R !== n,
      clampReason: g
    };
  }
  const r = e.currentStartFrame + t, s = Math.max(
    0,
    a - e.currentSourceOutFrame
  ), d = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, c = Math.max(
    r,
    Math.min(d, i)
  );
  let l = n, m = null;
  n < r ? (l = r, m = "min_duration") : n > c && (l = c, m = i < d ? "neighbor_bound" : "source_out_bound");
  const p = l - e.currentEndFrame, u = Math.min(
    a,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + p)
  );
  return {
    clampedFrame: l,
    nextStartFrame: e.currentStartFrame,
    nextEndFrame: l,
    nextSourceInFrame: e.currentSourceInFrame,
    nextSourceOutFrame: u,
    clamped: l !== n,
    clampReason: m
  };
}
function tt(e) {
  return JSON.parse(JSON.stringify(e));
}
function gd(e, t) {
  const a = se(e), n = se(t);
  return a.num === n.num && a.den === n.den;
}
function j(e, t) {
  return gd(e.rate, t) ? { value: e.value, rate: t } : Za(e, t, "nearest");
}
function ae(e, t) {
  return Math.max(1, j(e.sourceRange.duration, t).value);
}
function Be(e, t) {
  return Math.max(0, j(e.sourceRange.startTime, t).value);
}
function Ct(e, t) {
  const a = Be(e, t) + ae(e, t);
  if (e.mediaRef.availableRange) {
    const r = j(It(e.mediaRef.availableRange), t).value;
    return Math.max(a, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(a, Math.round(n)) : a;
}
function Id(e) {
  return e === "take-candidates" ? "take" : e;
}
function ye(e, t) {
  const a = e.find((i) => i.id === t);
  if (a) return a;
  const n = t.trim().toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(n);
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
function Ko(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const a = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return a && a.length > 0 ? `media_${a}` : `media_${e.id}`;
}
function Oa(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function be(e) {
  e.sort((t, a) => t.timelineStart.value !== a.timelineStart.value ? t.timelineStart.value - a.timelineStart.value : t.id.localeCompare(a.id));
}
function ft(e, t, a) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = j(n.time, a);
    return {
      ...n,
      time: M(Math.max(0, r.value + t), a)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: U(
      M(
        Math.max(0, j(n.range.startTime, a).value + t),
        a
      ),
      n.range.duration
    )
  })));
}
function zo(e) {
  const t = e.settings.fps, a = [];
  for (const n of e.tracks) {
    if (n.kind !== "video" || n.clips.length === 0) continue;
    const r = [...n.clips].sort(
      (i, c) => i.timelineStart.value - c.timelineStart.value
    ), s = r[0];
    s.timelineStart.value > 0 && a.push({
      trackId: n.id,
      startFrame: 0,
      endFrame: s.timelineStart.value
    });
    let d = s.timelineStart.value + ae(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const c = r[i], l = c.timelineStart.value;
      l > d && a.push({
        trackId: n.id,
        startFrame: d,
        endFrame: l
      }), d = Math.max(d, l + ae(c, t));
    }
  }
  return a;
}
function jo(e) {
  const t = e.settings.fps, a = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const d = Ko(s);
        n.has(d) || n.set(d, {
          mediaAssetId: d,
          label: s.name,
          kind: Oa(s.mediaRef.kind),
          durationFrames: Ct(s, t)
        });
        for (const i of s.takes) {
          const c = `media_${i.id}`;
          n.has(c) || n.set(c, {
            mediaAssetId: c,
            label: i.label,
            kind: Oa(i.mediaRef.kind),
            durationFrames: Ct(s, t)
          });
        }
      }
  for (const r of e.generationBatches)
    for (const s of r.variants) {
      if (s.status !== "succeeded" || !s.assetUri) continue;
      const d = `media_${s.id}`;
      n.has(d) || n.set(d, {
        mediaAssetId: d,
        label: `${s.modelName} 候选镜头`,
        kind: s.assetUri.endsWith(".png") ? "image" : "video",
        durationFrames: Math.max(1, Math.round(r.durationSeconds * a))
      });
    }
  return Array.from(n.values());
}
function qo(e, t = {}) {
  const a = e.settings.fps;
  let r = Math.max(1, Math.round(a)) * 15;
  const s = [], d = [], i = [];
  for (const p of e.tracks) {
    const u = [];
    for (const h of p.clips) {
      const _ = Math.max(0, j(h.timelineStart, a).value), T = ae(h, a), S = _ + T, C = Be(h, a), R = C + T;
      S > r && (r = S), u.push({
        clipId: h.id,
        label: h.name,
        mediaAssetId: Ko(h),
        startFrame: _,
        endFrame: S,
        sourceInFrame: C,
        sourceOutFrame: R
      });
      for (const g of h.subtitleCues) {
        const N = Math.max(0, j(g.range.startTime, a).value), y = Math.max(1, j(g.range.duration, a).value), x = N + y;
        x > r && (r = x), d.push({
          cueId: g.id,
          startFrame: N,
          endFrame: x,
          text: g.text
        });
      }
      if (p.kind === "audio" && h.enabled)
        for (const g of h.beatMarkers) {
          const N = Wt(h.timelineStart, g.time, a), y = Math.max(0, j(N, a).value);
          i.push({
            frame: y,
            kind: g.isDownbeat ? "downbeat" : "beat",
            strength: g.strength
          });
        }
    }
    if (p.kind === "audio") {
      for (const h of p.markers)
        if (h.kind === "beat" && h.beat) {
          const _ = Math.max(0, j(h.time, a).value);
          i.push({
            frame: _,
            kind: h.beat.isDownbeat ? "downbeat" : "beat",
            strength: h.beat.strength
          });
        }
    }
    s.push({
      trackId: p.id,
      kind: Id(p.kind),
      name: p.name,
      solo: p.solo,
      mute: p.muted,
      locked: p.locked,
      clips: u
    });
  }
  d.sort(
    (p, u) => p.startFrame !== u.startFrame ? p.startFrame - u.startFrame : p.cueId.localeCompare(u.cueId)
  ), i.sort(
    (p, u) => p.frame !== u.frame ? p.frame - u.frame : p.kind === u.kind ? u.strength - p.strength : p.kind === "downbeat" ? -1 : 1
  );
  const c = e.selectedClipId ? [e.selectedClipId] : [], l = zo(e), m = jo(e);
  return ur.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: a,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, j(e.playhead, a).value),
    selectedClipIds: c,
    tracks: s,
    subtitles: d,
    beatMarkers: i,
    availableMedia: m,
    gapsDetected: l
  });
}
class Z extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function jt(e, t) {
  for (const a of e) {
    const n = a.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: a, clip: a.clips[n], clipIndex: n };
  }
  return null;
}
function pe(e, t) {
  if (e.locked)
    throw new Z({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function Pa(e, t, a, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const d = U(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Yt(d, t))
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: a,
          operationIndex: n,
          messageZh: `片段 ${Ee(a)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function $a(e) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.tracks)
    for (const n of a.clips) t.add(n.id);
  return t;
}
function wa(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let a = 2;
  for (; t.has(`${e}_part${a}`); )
    a += 1;
  const n = `${e}_part${a}`;
  return t.add(n), n;
}
function _d(e, t, a, n, r) {
  const s = e.settings.fps, d = Ho(s);
  switch (t.op) {
    case "split_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      pe(i, a);
      const c = i.clips.findIndex((x) => x.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
      if (!l)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const m = j(l.timelineStart, s).value, p = ae(l, s), u = m + p, h = t.atFrame - m, _ = u - t.atFrame;
      if (h < d || _ < d)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: a,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${d} 帧），整批修改已原子回滚。`
        });
      const T = $a(e), S = wa(`${l.id}_part2`, T), C = Be(l, s), R = {
        ...tt(l),
        sourceRange: U(
          M(C, s),
          M(h, s)
        ),
        timelineStart: M(m, s),
        markers: l.markers.filter(
          (x) => j(x.time, s).value < t.atFrame
        )
      }, g = l.takes.map((x) => ({
        ...tt(x),
        id: `${x.id}_${S}`,
        clipId: S
      })), N = l.activeTakeId ? `${l.activeTakeId}_${S}` : null, y = {
        ...tt(l),
        id: S,
        name: `${l.name} (2)`,
        sourceRange: U(
          M(C + h, s),
          M(_, s)
        ),
        timelineStart: M(t.atFrame, s),
        activeTakeId: N,
        takes: g,
        markers: l.markers.filter(
          (x) => j(x.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(c, 1, R, y), be(i.clips);
      return;
    }
    case "move_clip": {
      const i = jt(e.tracks, t.clipId);
      if (!i)
        throw new Z({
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
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (pe(i.track, a), c.id !== i.track.id && (pe(c, a), c.kind !== i.track.kind))
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: c.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${c.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: c.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = M(t.newStartFrame, s), m = U(
        l,
        i.clip.sourceRange.duration
      );
      Pa(
        c,
        m,
        i.clip.id,
        a,
        c.id === i.track.id ? i.clip.id : void 0
      );
      const p = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, ft(i.clip, p, s), c.id === i.track.id ? be(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), c.clips.push(i.clip), be(c.clips));
      return;
    }
    case "trim_clip": {
      const i = jt(e.tracks, t.clipId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      pe(i.track, a);
      const c = i.clip, l = j(c.timelineStart, s).value, m = ae(c, s), p = l + m, u = Be(c, s), h = u + m, _ = Ct(c, s);
      let T = l, S = p, C = u, R = h;
      if (t.edge === "in") {
        const y = t.newFrame - l;
        T = t.newFrame, C = u + y;
      } else {
        const y = t.newFrame - p;
        S = t.newFrame, R = h + y;
      }
      const g = S - T;
      if (T < 0 || C < 0 || R > _ || g < d)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: c.id,
          operationIndex: a,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${d} 帧），整批修改已原子回滚。`
        });
      const N = U(
        M(T, s),
        M(g, s)
      );
      Pa(
        i.track,
        N,
        c.id,
        a,
        c.id
      ), c.timelineStart = M(T, s), c.sourceRange = U(
        M(C, s),
        M(g, s)
      ), be(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      pe(i, a);
      const c = i.clips.findIndex((u) => u.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
      if (!l)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const m = ae(l, s), p = j(l.timelineStart, s).value + m;
      i.clips.splice(c, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= p) {
          const h = Math.max(0, u.timelineStart.value - m), _ = h - u.timelineStart.value;
          u.timelineStart = M(h, s), ft(u, _, s);
        }
      be(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (pe(i, a), t.durationFrames < d || t.atFrame < 0)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: `插入片段的帧位置或时长无效（至少 ${d} 帧），整批修改已原子回滚。`
        });
      const c = n.find(
        (T) => T.mediaAssetId === t.mediaAssetId
      );
      if (c) {
        if (i.kind === "audio" && c.kind !== "audio")
          throw new Z({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: a,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && c.kind === "audio")
          throw new Z({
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
        let T = 0;
        for (const S of i.clips)
          T = Math.max(
            T,
            S.timelineStart.value + ae(S, s)
          );
        l = T;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const T = U(
          M(l, s),
          M(t.durationFrames, s)
        );
        if (i.clips.some(
          (C) => Yt(
            U(C.timelineStart, C.sourceRange.duration),
            T
          )
        )) {
          for (const C of i.clips)
            if (C.timelineStart.value + ae(C, s) > l) {
              const g = C.timelineStart.value + t.durationFrames;
              C.timelineStart = M(g, s), ft(C, t.durationFrames, s);
            }
        }
      }
      const m = $a(e), p = wa(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = c?.kind ?? (i.kind === "audio" ? "audio" : "video"), h = Math.max(
        t.durationFrames,
        c?.durationFrames ?? t.durationFrames
      ), _ = {
        id: p,
        name: c?.label ?? "新增镜头",
        sourceRange: U(
          M(0, s),
          M(t.durationFrames, s)
        ),
        timelineStart: M(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: u,
          availableRange: U(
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
      i.clips.push(_), be(i.clips);
      return;
    }
    case "close_gaps": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      pe(i, a), be(i.clips);
      let c = 0;
      for (const l of i.clips) {
        const m = ae(l, s), p = c - l.timelineStart.value;
        p !== 0 && (l.timelineStart = M(c, s), ft(l, p, s)), c += m;
      }
      return;
    }
    case "snap_to_beats": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      pe(i, a);
      const c = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const h of u.clips)
            for (const _ of h.beatMarkers)
              c === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, j(Wt(h.timelineStart, _.time, s), s).value)
              );
      if (l.sort((u, h) => u - h), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      be(i.clips);
      const p = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const h = i.clips[u];
        if (m && !m.has(h.id)) continue;
        const _ = h.timelineStart.value, T = ae(h, s), S = _ + T;
        let C = null, R = 1 / 0;
        for (const g of l) {
          const N = Math.abs(g - S);
          N <= p && N < R && (R = N, C = g);
        }
        if (C !== null && C !== S) {
          const g = i.clips[u + 1], N = C - _, y = Ct(h, s), x = Be(h, s);
          if (N >= d && x + N <= y)
            if (g) {
              const E = g.timelineStart.value + ae(g, s) - C, b = C - g.timelineStart.value, w = Be(g, s) + b;
              E >= d && w >= 0 && (h.sourceRange = U(
                M(x, s),
                M(N, s)
              ), g.timelineStart = M(C, s), g.sourceRange = U(
                M(w, s),
                M(E, s)
              ));
            } else
              h.sourceRange = U(
                M(x, s),
                M(N, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((u) => u.kind === "subtitle");
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: a,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (pe(i, a), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: "字幕起止帧区间无效，整批修改已原子回滚。"
        });
      let c = i.clips[0];
      if (!c) {
        const u = Math.max(t.endFrame, Math.round(s * 15));
        c = {
          id: "clip_sub_01",
          name: "主字幕",
          sourceRange: U(
            M(0, s),
            M(u, s)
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
      const l = t.cueId ?? `cue_${oe(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: U(
          M(t.startFrame, s),
          M(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, p = c.subtitleCues.findIndex(
        (u) => u.id === l
      );
      p >= 0 ? c.subtitleCues.splice(p, 1, m) : c.subtitleCues.push(m), c.subtitleCues.sort(
        (u, h) => _n(u.range.startTime, h.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = ye(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new Z({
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
function Wo(e, t, a) {
  const n = tt(e), r = jo(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      _d(
        n,
        t[l],
        l,
        r,
        a
      );
  } catch (l) {
    if (l instanceof Z)
      return l.failure;
    throw l;
  }
  const s = fd(n), d = zo(n), i = s.issues.filter(
    (l) => l.code.includes("OVERLAP")
  ).length, c = s.issues.filter(
    (l) => l.code.includes("NEGATIVE") || l.code.includes("BOUNDS") || l.code.includes("DURATION")
  ).length;
  return s.valid ? {
    ok: !0,
    simulatedProject: n,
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
function bd(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function Uc(e, t) {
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
  const r = mr.safeParse(t);
  if (!r.success) {
    const g = r.error.issues.some(
      (N) => bd(N.path)
    );
    return {
      ok: !1,
      statusCode: 400,
      code: g ? "INVALID_FRAME_RANGE" : "INVALID_REQUEST",
      messageZh: g ? "时间线帧范围参数无效（帧号必须为非负整数且结束帧大于起始帧），整批提案已拦截。" : `时间线编辑提案格式校验失败：${r.error.issues[0]?.message ?? "非法字段"}`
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
  const d = Wo(e, s.operations, "bot");
  if (!d.ok)
    return d;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = oe(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${c}`, m = s.operations.filter(
    (g) => g.op === "ripple_delete_clip"
  ), p = m.length > 0;
  let u = null;
  if (p) {
    const g = m.map((y) => {
      const x = jt(e.tracks, y.clipId);
      return x ? x.clip.name : Ee(y.clipId);
    }), N = Ae[s.role];
    u = J.parse({
      decisionId: `needsme_tl_${c}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${N.displayNameZh} 请求波纹删除 ${g.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const h = Ao.parse({
    proposalId: l,
    expectedRevision: s.expectedRevision,
    botId: s.botId,
    role: s.role,
    mode: "propose_only",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    operations: s.operations,
    requiresNeedsMe: p,
    ...u ? { needsMeDecisionId: u.decisionId } : {},
    appliedToMainTrack: !1,
    selfQc: d.selfQc,
    createdAtIso: i
  }), _ = Ae[s.role], T = {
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
  }, C = Oe.parse({
    ...tt(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((g) => g.botId !== s.botId),
      T
    ],
    botActions: [...e.botActions ?? [], S].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (g) => g.proposalId !== l
      ),
      h
    ],
    ...u ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (g) => g.decisionId !== u.decisionId
        ),
        u
      ]
    } : {},
    updatedAt: i
  }), R = qo(
    d.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: h,
    appliedToMainTrack: !1,
    requiresNeedsMe: p,
    needsMeCard: u,
    simulatedSnapshot: R,
    project: C,
    elapsedMs: Date.now() - a
  };
}
function Lc(e, t) {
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
  const n = a.operations.some(
    (l) => l.op === "ripple_delete_clip"
  );
  if (a.requiresNeedsMe || n) {
    const l = a.needsMeDecisionId === void 0 || t.approvedDecisionId === void 0 || t.approvedDecisionId === a.needsMeDecisionId;
    if (t.needsMeApproved !== !0 || !l)
      return {
        ok: !1,
        statusCode: 403,
        code: "NEEDS_ME_APPROVAL_REQUIRED",
        messageZh: "不可逆操作保护拦截：该提案包含波纹删除等破坏性操作，必须由创作者在待决策卡片显式点击确认后方可应用。"
      };
  }
  const r = Wo(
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
  }), c = qo(i);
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
const Sd = I({
  shotId: o().trim().min(1),
  shotTitle: o().default(""),
  prompt: o().default(""),
  shotSemanticClass: Oo.optional(),
  requiresImageToVideo: A().optional(),
  videoIntent: da.optional(),
  startImageUrl: o().trim().min(1).optional(),
  endImageUrl: o().trim().min(1).optional(),
  referenceImageUrls: v(o().trim().min(1)).optional(),
  referenceVideoUrls: v(o().trim().min(1)).optional(),
  referenceAudioUrls: v(o().trim().min(1)).optional(),
  durationSec: f().finite().optional(),
  resolution: Sr.optional(),
  preferredStrengthTags: v(No).optional(),
  dispatchMode: xo.optional(),
  modelPool: sa.optional(),
  catalog: v(xt).optional(),
  hasConfiguredFalKey: A().default(!0),
  offlineMode: A().default(!1),
  remainingBudgetUsd: f().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: A().default(!1)
}).strict(), vd = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), kd = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], Cd = [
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
], yd = [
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
], Ad = [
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
function Td(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? kd.some((a) => a.test(t)) ? "brand_endcard" : Cd.some((a) => a.test(t)) ? "infographic_motion" : yd.some((a) => a.test(t)) ? "title_typography" : Ad.some((a) => a.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function xd(e, t, a) {
  if (a && a.length > 0)
    return a;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function Da(e, t, a, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return a && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function ht(e) {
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
function Bc(e) {
  const t = Sd.parse(e), a = t.modelPool ?? xr, n = Td({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (vd.has(n) && a.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${ht(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${ht(n)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(a.enabledModelIds);
  if (r.size === 0)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const s = Er(
    a.customFalEndpoints,
    t.catalog ?? Et
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), i = !!(t.startImageUrl || t.endImageUrl), c = n === "still_reference" ? "image" : "video", l = t.videoIntent ?? (d ? "reference-to-video" : i || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), m = l === "image-to-video";
  let p = s.filter((F) => !r.has(F.modelId) || F.modality !== c || F.category === "vision" || F.category === "llm" ? !1 : ca(F.modelId) ? c === "video" && la(F.modelId) === l : l === "text-to-video" || l === "image-to-video");
  if (m) {
    const F = p.filter((L) => L.supportsImageToVideo);
    F.length > 0 && (p = F);
  }
  if (p.length === 0)
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${c === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const u = p.flatMap((F) => {
    const L = Ar(F.modelId, { ...t, catalogEntry: F });
    return L === null ? [] : [{ entry: F, cost: L }];
  }), h = u.length < p.length, _ = h ? "报价未知的 fal 模型已跳过。" : "", T = t.remainingBudgetUsd ?? 1 / 0, S = u.filter(({ cost: F }) => F <= T + 1e-12);
  if (S.length === 0) {
    const F = u.length > 0 ? `当前剩余额度（$${T.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Ce.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...h ? { pricingUnknown: h } : {},
      rationaleZh: `${F}${_}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const C = `${t.shotTitle} ${t.prompt}`, R = xd(
    n,
    C,
    t.preferredStrengthTags
  ), g = S.sort((F, L) => {
    const ce = Da(L.entry, R, m, L.cost) - Da(F.entry, R, m, F.cost);
    return ce !== 0 ? ce : F.entry.modelId.localeCompare(L.entry.modelId);
  }), N = t.dispatchMode ?? a.defaultDispatchMode, y = Math.min(3, Math.max(1, a.maxConcurrentCompareModels)), x = N === "multi_model" ? y : 1, O = [];
  let E = 0;
  for (const { entry: F, cost: L } of g) {
    if (O.length >= x) break;
    E + L > T + 1e-12 || (O.push(F), E += L);
  }
  const b = Number(E.toFixed(6)), w = O.length >= 2 ? "fal_multi_model_compare" : "fal_single", D = O.map((F) => F.displayName).join("、");
  return Ce.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: w,
    selectedModelIds: O.map((F) => F.modelId),
    estimatedCostUsd: b,
    ...h ? { pricingUnknown: h } : {},
    rationaleZh: (w === "fal_multi_model_compare" ? `识别为「${ht(n)}」，从用户已勾选模型池中并发选择 ${O.length} 路模型对比（${D}），合计预估 $${b.toFixed(2)}。` : `识别为「${ht(n)}」，从用户已勾选模型池中按需选用「${D}」，预估 $${b.toFixed(2)}。`) + _
  });
}
const Zc = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), Ed = k([
  "bot_chat_handoff",
  "native_host_card"
]), Rd = k([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), Yo = k([
  "native_host_cli",
  "safe_bridge_guided"
]), Nd = k([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), Md = k(["orca_group", "custom_bots"]), Od = I({
  botId: o().min(1),
  displayName: o().min(1),
  agent: o().min(1),
  specialtySummary: o().min(1),
  hasVideoStudioMcp: A(),
  installedOvsSkills: v(o().min(1)),
  soulCapabilityTag: A().optional(),
  paused: A().optional(),
  linkState: wo.optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: A().optional(),
  server: Do.optional(),
  groupMemberChatId: o().min(1).optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict();
I({
  groupId: o().min(1),
  name: o().min(1),
  groupKind: Md.optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: A().optional(),
  serverOn: o().min(1).optional(),
  sourceMode: Yo,
  replyMode: o().min(1).optional(),
  members: v(Od),
  isVideoStudioCapable: A().optional()
}).strict();
const fa = k([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Pd = I({
  roleKey: o().min(1),
  defaultName: o().min(1),
  isDefaultLead: A(),
  purposeOneLine: o().min(1),
  doesSummary: o().min(1),
  reportsSummary: o().min(1),
  requiredSkills: v(o().min(1)),
  recommendedAgent: o().min(1).optional()
}).strict(), $d = I({
  perTask: f().finite().positive(),
  project: f().finite().positive()
}).strict(), wd = I({
  templateId: fa,
  titleZh: o().min(1),
  summaryZh: o().min(1),
  defaultGroupName: o().min(1),
  recommendedBudgetCapUsd: $d,
  members: v(Pd).min(1)
}).strict(), Dd = I({
  roleKey: o().min(1),
  requestedName: o().min(1),
  displayName: o().min(1),
  botId: o().min(1).optional(),
  state: Nd,
  isDefaultLead: A(),
  hasVideoStudioMcp: A(),
  offerCommandPreview: o().min(1).optional(),
  errorMessageZh: o().min(1).optional(),
  retryable: A().optional()
}).strict(), Xo = I({
  suggestedGroupName: o().min(1),
  memberDisplayNames: v(o().min(1)),
  starterPromptZh: o().min(1)
}).strict(), Vc = I({
  ok: A(),
  mode: Ed,
  cardPoppedInOrca: A(),
  invokedOfferCli: A(),
  botPromptText: o().min(1),
  targetHintZh: o().min(1),
  offerCommands: v(o().min(1)),
  offerCommandPreview: o().min(1),
  messageZh: o().min(1)
}).strict(), Gc = I({
  ok: A().optional(),
  mode: Rd.optional(),
  cardPoppedInOrca: A().optional(),
  botPromptText: o().min(1).optional(),
  targetHintZh: o().min(1).optional(),
  offerCommands: v(o().min(1)).optional(),
  modeUsed: Yo,
  groupName: o().min(1),
  linkedBotIds: v(o().min(1)),
  defaultResponderBotId: o().min(1).nullable(),
  memberStatuses: v(Dd),
  guidedGroupSetupPayload: Xo.optional(),
  messageZh: o().min(1).optional()
}).strict();
I({
  groupId: o().min(1).max(160),
  groupName: o().trim().min(1).max(128).optional(),
  memberBotIds: v(o().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: o().min(1).max(128).nullable().optional(),
  attachMissingMcp: A().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict();
I({
  templateId: fa,
  groupName: o().trim().min(1).max(128).optional(),
  selectedRoleKeys: v(o().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: te(o().min(1).max(80), o().min(1).max(128)).optional(),
  defaultLeadRoleKey: o().min(1).max(80).optional(),
  worktreeSelector: o().max(240).optional(),
  attachMissingMcp: A().optional(),
  projectPath: o().min(1).nullable().optional(),
  retryRoleKeys: v(o().min(1).max(80)).max(16).optional()
}).strict();
const Fd = I({
  roleKey: o().min(1).max(80),
  requestedName: o().min(1).max(128),
  isDefaultLead: A().optional()
}).strict();
I({
  templateId: fa,
  groupName: o().trim().min(1).max(128).optional(),
  memberRequests: v(Fd).min(1).max(16).optional(),
  attachMissingMcp: A().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict();
class ue extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const ha = /[\u0000-\u001f\u007f]/, Qo = /[;|&$`<>(){}[\]!*?~"']/, Ud = /[/\\]|\.\./, Fa = 128, Ld = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function Bd(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (ha.test(e))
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
  } : t.length > Fa ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Fa} 个字符。`
  } : Ud.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Ld
  } : t.startsWith("-") ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头。"
  } : Qo.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function je(e) {
  const t = Bd(e);
  if (!t.ok)
    throw new ue({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function ga(e) {
  if (typeof e != "string")
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (ha.test(e))
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Qo.test(t))
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const Zd = [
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
], Vd = Object.freeze(
  Zd.map((e) => {
    const t = wd.parse(e);
    for (const a of t.members)
      je(a.defaultName);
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
function Hc(e) {
  return Vd.find((t) => t.templateId === e);
}
function Kc(e, t, a) {
  const n = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, m) => `${m + 1}. ${l}`).join(`
`) : "1. 制片导演", d = r[0] ?? "制片导演", i = a && a.trim().length > 0 ? `当前绑定工程：${a.trim()}
` : "", c = [
    "【Orca 建群与团队启动引导】",
    `建议群名称：${n}`,
    i ? i.trimEnd() : "当前工程：已通过 active-session.json 实时同步",
    `拉入成员（共 ${r.length} 位）：`,
    s,
    `默认负责人（★ Lead）：${d}`,
    "",
    "建群后可发送开场指令：",
    `@${d} 请先读取当前 Video Studio 工程（ovs_get_active_session），与群内成员协同规划镜头分工并提交首批 propose_only 提案。`
  ].join(`
`);
  return Xo.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: c
  });
}
const zc = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function jc(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${je(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function Ia(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || ha.test(t))
    throw new ue({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (Bo(t))
    throw new ue({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function qc(e) {
  const t = je(e.name), a = Ia(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? ga(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(a)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function Wc(e) {
  const t = je(e.name), a = Ia(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? ga(e.worktreeSelector) : void 0;
  return [
    "请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建以下 Video Studio 专属 Bot（弹出确认卡由我点击同意后再创建）：",
    `- 名称：${t}`,
    `- 职责：${a}`,
    ...n ? [`- 绑定工作区：${n}`] : [],
    "- 协作能力：具备 Video Studio 视频工作台协作能力，创建完成后将在工作台中一键绑定。",
    "请直接弹出原生创建确认卡，不要跳过确认。"
  ].join(`
`);
}
function Yc(e) {
  const t = je(e.groupName), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? ga(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new ue({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, d) => {
    const i = je(s.name), c = Ia(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
    return `${d + 1}. ${i}${l} — 职责：${c}`;
  });
  return [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${t}」依次提议创建以下 ${n.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...n,
    ...a ? [`绑定工作区：${a}`] : [],
    "请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。"
  ].join(`
`);
}
const Gd = 65536;
I({
  text: o().min(1).max(Gd)
}).strict();
I({
  ok: A(),
  error: o().optional()
}).strict();
export {
  bn as $,
  Ya as A,
  Wt as B,
  tc as C,
  se as D,
  Xt as E,
  ia as F,
  ec as G,
  Sr as H,
  ze as I,
  Yd as J,
  Za as K,
  ns as L,
  On as M,
  mn as MATH_EXPLAINER_TEMPLATES,
  rn as MATH_EXPLAINER_TEMPLATE_IDS,
  Kd as ManimConnectorProbeResultSchema,
  cn as MathExplainerEdgeSchema,
  dn as MathExplainerNodeSchema,
  Fe as MathExplainerSceneSchema,
  Ua as MathExplainerTemplateIdSchema,
  Ha as N,
  Re as O,
  it as P,
  Xa as Q,
  z as R,
  Zn as S,
  Bn as T,
  oc as U,
  ea as V,
  ac as W,
  Vn as X,
  Yt as Y,
  Jt as Z,
  pd as _,
  X as a,
  wc as a$,
  ss as a0,
  qd as a1,
  cc as a2,
  lc as a3,
  jo as a4,
  Dc as a5,
  Ae as a6,
  Ee as a7,
  Ho as a8,
  Fc as a9,
  Vd as aA,
  za as aB,
  _c as aC,
  Oc as aD,
  ps as aE,
  fs as aF,
  Qt as aG,
  va as aH,
  uc as aI,
  hi as aJ,
  gi as aK,
  yi as aL,
  Ti as aM,
  qo as aN,
  Uc as aO,
  Lc as aP,
  We as aQ,
  sa as aR,
  Bc as aS,
  Tt as aT,
  Ps as aU,
  hc as aV,
  gc as aW,
  Rs as aX,
  Pc as aY,
  cd as aZ,
  $c as a_,
  Zt as aa,
  vt as ab,
  Kt as ac,
  Na as ad,
  Rc as ae,
  rt as af,
  xc as ag,
  Cc as ah,
  pa as ai,
  jn as aj,
  nc as ak,
  rc as al,
  Po as am,
  la as an,
  vr as ao,
  Sc as ap,
  Et as aq,
  yr as ar,
  fc as as,
  pc as at,
  Er as au,
  xr as av,
  Ic as aw,
  hr as ax,
  xt as ay,
  ve as az,
  Qe as b,
  Ec as b0,
  Br as b1,
  zr as b2,
  Mc as b3,
  oe as b4,
  Nc as b5,
  vc as b6,
  Wc as b7,
  jc as b8,
  Hc as b9,
  ue as bA,
  Gc as bB,
  je as bC,
  Tc as bD,
  Qd as bE,
  mc as bF,
  Wd as bG,
  Bd as bH,
  Yc as ba,
  qc as bb,
  Kc as bc,
  zc as bd,
  sc as be,
  yc as bf,
  Zc as bg,
  Ht as bh,
  re as bi,
  Sn as bj,
  Vr as bk,
  Xd as bl,
  Ri as bm,
  yn as bn,
  An as bo,
  J as bp,
  Do as bq,
  ic as br,
  Ac as bs,
  Pn as bt,
  kc as bu,
  Jd as bv,
  Vc as bw,
  Fo as bx,
  Rt as by,
  Ra as bz,
  yt as c,
  Dn as d,
  sn as detectMathExplainerInjection,
  $n as e,
  zs as f,
  wt as findForbiddenPrototypeKey,
  zn as g,
  zd as getMathExplainerTemplate,
  U as h,
  M as i,
  kr as j,
  bc as k,
  Wa as l,
  ta as m,
  eo as n,
  to as o,
  Ot as p,
  Ja as q,
  dc as r,
  he as s,
  Oe as t,
  as as u,
  fd as v,
  _n as w,
  jd as x,
  It as y,
  os as z
};
