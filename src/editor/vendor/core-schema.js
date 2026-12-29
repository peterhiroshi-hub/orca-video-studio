/* Bundled offline from IcestoneTech/video-studio-core@4c15ad3a9ac752adeb5ab9759ef9276ac8dbaa50 (@ovs/workbench-ui) */
import { s as o, e as b, o as h, n as f, b as v, a as _, c as ms, Z as V, r as G, u as re, d as ge, l as x, t as us, f as Ae } from "./zod-vendor.js";
const eo = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), ps = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], fs = b(ps), hs = h({
  enabled: v().default(!1),
  intensity: f().finite().min(0).max(5).default(1.2),
  luminanceThreshold: f().finite().min(0).max(1).default(0.35),
  radius: f().finite().min(0).max(2).default(0.65)
}).strict(), gs = h({
  enabled: v().default(!1),
  intensity: f().finite().min(0).max(1).default(0.35),
  delayMinSec: f().finite().min(0).max(10).default(0.4),
  delayMaxSec: f().finite().min(0).max(10).default(1.2)
}).strict(), Is = h({
  enabled: v().default(!1),
  opacity: f().finite().min(0).max(1).default(0.18),
  premultiply: v().default(!0)
}).strict(), _s = h({
  enabled: v().default(!1),
  focusDistance: f().finite().min(0).max(1).default(0.02),
  focalLength: f().finite().min(1e-3).max(1).default(0.045),
  bokehScale: f().finite().min(0).max(12).default(2.4)
}).strict(), Ss = h({
  enabled: v().default(!1),
  offset: f().finite().min(0).max(1).default(0.32),
  darkness: f().finite().min(0).max(1).default(0.55)
}).strict(), vs = h({
  enabled: v().default(!1),
  density: f().finite().min(0).max(1).default(0.92),
  decay: f().finite().min(0).max(1).default(0.9),
  weight: f().finite().min(0).max(1).default(0.38),
  exposure: f().finite().min(0).max(2).default(0.55)
}).strict(), po = h({
  bloom: hs.default({}),
  glitch: gs.default({}),
  noise: Is.default({}),
  depthOfField: _s.default({}),
  vignette: Ss.default({}),
  godRays: vs.default({})
}).strict(), ju = Object.freeze(
  po.parse({})
);
function Ku(e) {
  return po.parse(e ?? {});
}
const bs = h({
  presetId: fs,
  headline: o().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: o().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: eo.default("#38BDF8"),
  cameraOrbitDeg: f().finite().min(-180).max(180).default(24),
  fov: f().finite().min(20).max(110).default(45),
  fontScale: f().finite().min(0.4).max(3).default(1),
  postprocessing: po.default({}),
  durationSec: f().finite().min(0.5).max(30).default(3)
}).strict(), ys = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], ks = b(
  ys
), Cs = h({
  label: o().trim().min(1).max(24),
  value: f().finite().min(0).max(1e6)
}).strict(), As = h({
  title: o().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: o().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: eo.default("#38BDF8"),
  secondaryColor: eo.default("#A78BFA"),
  textColor: eo.default("#F8FAFC"),
  bpm: f().finite().min(40).max(240).default(120),
  beatTimesSec: _(f().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: _(o().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: _(Cs).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: _(o().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: b(["bar", "line"]).default("bar"),
  durationSec: f().finite().min(0.5).max(30).default(3),
  transparentBg: v().default(!0)
}).strict(), zu = h({
  templateId: ks,
  params: As.default({})
}).strict(), Ts = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Es = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function Lo(e, t = "$", n = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || n.has(e))
    return null;
  if (n.add(e), Array.isArray(e)) {
    for (let a = 0; a < e.length; a++) {
      const r = Lo(e[a], `${t}[${a}]`, n);
      if (r) return r;
    }
    return null;
  }
  for (const a of Object.getOwnPropertyNames(e)) {
    if (Es.has(a))
      return `${t}.${a}`;
    const r = e[a], s = Lo(r, `${t}.${a}`, n);
    if (s) return s;
  }
  return null;
}
const Rs = Object.freeze([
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
function xs(e) {
  for (const t of Rs)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function tt(e, t) {
  return o().trim().min(e).max(t).superRefine((n, a) => {
    const r = xs(n);
    r && a.addIssue({
      code: V.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const Fo = o().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), Ns = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], ba = b(Ns), Os = h({
  id: Fo,
  label: tt(1, 48),
  layer: f().int().min(0).max(5).optional()
}).strict(), Ms = h({
  from: Fo,
  to: Fo,
  label: tt(0, 32).optional()
}).strict(), Ps = _(f().finite().min(-1e6).max(1e6)).min(1).max(6), $s = h({
  templateId: ba,
  title: tt(1, 120).default("公式与架构推导"),
  subtitle: tt(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: _(tt(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: _(tt(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: _(Os).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: _(Ms).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: _(Ps).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: Ts.default("#38BDF8"),
  durationSec: f().finite().min(0.5).max(30).default(4),
  preferManim: v().optional()
}).strict(), ot = ms().superRefine((e, t) => {
  const n = Lo(e);
  n && t.addIssue({
    code: V.custom,
    message: `Forbidden prototype pollution key at ${n}`
  });
}).pipe($s), qu = h({
  available: v(),
  healthy: v(),
  version: o().max(120).nullable(),
  binaryPath: o().max(512).nullable(),
  reason: o().max(400),
  checkedAt: o().min(1).max(64)
}).strict();
function Gt(e) {
  return Object.freeze(ot.parse(e));
}
const Ds = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: Gt({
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
    sceneSchema: ot
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: Gt({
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
    sceneSchema: ot
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: Gt({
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
    sceneSchema: ot
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: Gt({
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
    sceneSchema: ot
  })
]), ws = new Map(
  Ds.map((e) => [e.id, e])
);
function Wu(e) {
  const t = ba.parse(e), n = ws.get(t);
  if (!n)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return n;
}
const pt = 1e-6, Pt = Number.MAX_SAFE_INTEGER, oe = h({
  value: f().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: f().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(pt, {
    message: `RationalTime.rate must be >= ${pt}`
  }).max(Pt, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), Ie = h({
  startTime: oe,
  duration: oe.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), Ls = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function ft(e) {
  return e < 0n ? -e : e;
}
function ya(e, t) {
  let n = ft(e), a = ft(t);
  for (; a !== 0n; ) {
    const r = n % a;
    n = a, a = r;
  }
  return n === 0n ? 1n : n;
}
function Fs(e, t) {
  return e === 0n || t === 0n ? 0n : ft(e / ya(e, t) * t);
}
function ht(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const n = t < 0n ? -1n : 1n, a = e * n, r = ft(t), s = ya(a, r);
  return { num: a / s, den: r / s };
}
function be(e) {
  if (!Number.isFinite(e) || e < pt || e > Pt)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${pt}, ${Pt}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of Ls)
    if (Math.abs(e - l.approx) < 1e-6)
      return ht(l.num, l.den);
  const t = e.toString().toLowerCase(), [n = "0", a = "0"] = t.split("e"), r = Number.parseInt(a, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = n.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : ht(i, 10n ** BigInt(-d));
}
function nt(e, t) {
  const n = Number(e);
  if (!Number.isSafeInteger(n))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return n;
}
function Ne(e) {
  oe.parse(e);
  const t = be(e.rate);
  return ht(BigInt(e.value) * t.den, t.num);
}
function $(e, t) {
  return oe.parse({ value: e, rate: t });
}
function B(e, t) {
  return Ie.parse({ startTime: e, duration: t });
}
function Yo(e, t, n) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const a = e / t, r = e % t;
  if (r === 0n)
    return a;
  if (n === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return n === "floor" ? e < 0n ? a - 1n : a : n === "ceil" ? e > 0n ? a + 1n : a : ft(r) * 2n >= t ? e >= 0n ? a + 1n : a - 1n : a;
}
function Xo(e, t, n = "nearest") {
  oe.parse(e);
  const a = be(t), r = be(e.rate);
  if (r.num === a.num && r.den === a.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * a.num * r.den, c = a.den * r.num, i = Yo(s, c, n);
  return {
    value: nt(i, "rescaleRationalTime"),
    rate: t
  };
}
function Us(e, t) {
  const n = Ne(e), a = Ne(t), r = n.num * a.den, s = a.num * n.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function ka(e, t, n, a) {
  oe.parse(e), oe.parse(t);
  const r = be(e.rate), s = be(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + n * BigInt(t.value), g = {
      value: nt(u, "combineRationalTimes"),
      rate: e.rate
    };
    return a === void 0 ? g : Xo(g, a, "nearest");
  }
  const c = Ne(e), i = Ne(t), d = ht(
    c.num * i.den + n * i.num * c.den,
    c.den * i.den
  );
  if (a !== void 0) {
    const u = be(a), g = d.num * u.num, I = d.den * u.den, y = Yo(g, I, "nearest");
    return {
      value: nt(y, "combineRationalTimes(targetRate)"),
      rate: a
    };
  }
  const l = Fs(r.num, s.num), m = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(m) && d.num * l % d.den === 0n) {
    const u = d.num * l / d.den;
    return {
      value: nt(u, "combineRationalTimes(commonRate)"),
      rate: m
    };
  }
  const p = Number(d.den);
  if (Number.isSafeInteger(p) && p > 0)
    return {
      value: nt(d.num, "combineRationalTimes(exactDen)"),
      rate: p
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${d.den.toString()}`
  );
}
function $t(e, t, n) {
  return ka(e, t, 1n, n);
}
function Yu(e, t, n) {
  return ka(e, t, -1n, n);
}
function fe(e) {
  const t = Ne(e);
  return Number(t.num) / Number(t.den);
}
function Oe(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const n = be(t), a = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), p = BigInt(i.replace(".", "")) * s;
    return ht(p, m);
  })(), r = Yo(a.num * n.num, a.den * n.den, "nearest");
  return {
    value: nt(r, "secondsToRationalTime"),
    rate: t
  };
}
function to(e) {
  return Ie.parse(e), $t(e.startTime, e.duration);
}
function Ln(e, t) {
  return ht(e.num * t.den + t.num * e.den, e.den * t.den);
}
function Fn(e, t) {
  const n = e.num * t.den, a = t.num * e.den;
  return n < a ? -1 : n > a ? 1 : 0;
}
function Jo(e, t) {
  if (Ie.parse(e), Ie.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const n = Ne(e.startTime), a = Ln(n, Ne(e.duration)), r = Ne(t.startTime), s = Ln(r, Ne(t.duration));
  return Fn(n, s) < 0 && Fn(r, a) < 0;
}
function Ht(e) {
  return e.toString().padStart(2, "0");
}
function Xu(e) {
  oe.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), n = e.value < 0, a = ft(BigInt(e.value)), r = a % t, s = a / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${n ? "-" : ""}${Ht(l)}:${Ht(d)}:${Ht(c)}:${Ht(r)}`;
}
const Bs = [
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
], Ca = b(Bs), Zs = b([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), Vs = h({
  smoothness: f().finite().min(0).max(1).optional(),
  strength: f().finite().min(0).max(1).optional(),
  squaresX: f().int().min(2).max(64).optional(),
  squaresY: f().int().min(2).max(64).optional(),
  colorHex: o().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), Un = h({
  id: o().trim().min(1),
  presetId: Ca,
  durationSec: f().finite().gt(0).max(30),
  durationFrames: f().int().positive().max(1800).optional(),
  easing: Zs.default("easeInOut"),
  params: Vs.optional()
}).strict(), Qo = Object.freeze([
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
]), Gs = new Map(Qo.map((e) => [e.presetId, e]));
function Ju() {
  return Qo;
}
function Qu(e) {
  return Gs.get(e) ?? Qo[0];
}
const Zt = b([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Aa = b([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), Hs = b([
  "candidate",
  "active",
  "rejected",
  "archived"
]), js = b([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), Ta = h({
  uri: o().min(1),
  kind: b(["video", "audio", "image", "generated", "missing"]),
  availableRange: Ie.optional(),
  mimeType: o().min(1).optional(),
  metadata: G(o(), re()).optional()
}), Ks = h({
  id: o().min(1),
  clipId: o().min(1),
  batchId: o().min(1).optional(),
  variantId: o().min(1).optional(),
  providerId: Zt,
  label: o().min(1),
  status: Hs,
  mediaRef: Ta,
  prompt: o().optional(),
  mode: o().optional(),
  timestampSec: f().finite().min(0).optional(),
  outputPath: o().min(1).optional(),
  createdAtIso: o().min(1).optional(),
  seed: f().int().optional(),
  score: f().min(0).max(1).optional(),
  createdAt: o().min(1)
}), Ea = h({
  id: o().min(1).default("beat_0"),
  time: oe,
  strength: f().finite().min(0).max(1),
  barIndex: f().int().nonnegative().default(0),
  beatIndex: f().int().nonnegative().default(0),
  isDownbeat: v(),
  bpmEstimate: f().finite().positive().optional()
}), zs = h({
  id: o().min(1),
  range: Ie,
  text: o().min(1),
  speaker: o().min(1).optional(),
  style: h({
    position: b(["bottom", "top", "center"]).default("bottom"),
    color: o().default("#FFFFFF"),
    fontSize: f().positive().default(24)
  }).optional()
}), Ra = h({
  id: o().min(1),
  name: o().min(1),
  kind: js,
  time: oe,
  duration: oe.optional(),
  color: o().optional(),
  note: o().optional(),
  beat: Ea.optional()
}), qs = h({
  id: o().min(1),
  name: o().min(1),
  sourceRange: Ie,
  timelineStart: oe,
  mediaRef: Ta,
  activeTakeId: o().min(1).nullable().optional(),
  takes: _(Ks).default([]),
  nodeGraphId: o().min(1).nullable().optional(),
  markers: _(Ra).default([]),
  subtitleCues: _(zs).default([]),
  beatMarkers: _(Ea).default([]),
  transitionIn: Un.optional(),
  transitionOut: Un.optional(),
  motion3D: bs.optional(),
  mathExplainer: ot.optional(),
  postprocessing: po.optional(),
  enabled: v().default(!0),
  metadata: G(o(), re()).optional()
}), en = h({
  id: o().min(1),
  name: o().min(1),
  kind: Aa,
  clips: _(qs).default([]),
  markers: _(Ra).default([]),
  muted: v().default(!1),
  hidden: v().optional(),
  enabled: v().optional(),
  solo: v().default(!1),
  locked: v().default(!1),
  volumeDb: f().finite().min(-120).max(24).optional(),
  metadata: G(o(), re()).optional()
});
function xa(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function Bn(e) {
  return !e.enabled || e.metadata?.transparentAlpha === !0 || e.metadata?.alphaHudOverlay && typeof e.metadata.alphaHudOverlay == "object" ? !1 : !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Ws(e) {
  const t = typeof e.volumeDb == "number" ? e.volumeDb : typeof e.metadata?.volumeDb == "number" ? e.metadata.volumeDb : void 0;
  return t !== void 0 && Number.isFinite(t) ? t : void 0;
}
function Ys(e) {
  const t = e.filter(xa), n = t.filter((l) => l.kind === "video" && l.clips.some(Bn)), a = n.flatMap((l) => l.clips.filter(Bn)), r = t.filter((l) => l.kind === "audio"), s = r.some((l) => l.solo), c = s ? r.filter((l) => l.solo) : r, i = c.flatMap((l) => l.clips.filter((m) => m.enabled && (m.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(m.mediaRef.uri)))), d = {};
  for (const l of [...n, ...c]) {
    const m = Ws(l);
    if (m !== void 0) for (const p of l.clips) d[p.id] = m;
  }
  return { videoTracks: n, video: a, audio: i, all: [...a, ...i], anyAudioSolo: s, clipVolumeDb: d };
}
function ep(e, t, n) {
  const a = e.filter((c) => c.kind === "subtitle" && xa(c)), r = Ys(e).video.reduce((c, i) => Math.max(c, $t(i.timelineStart, i.sourceRange.duration, t).value), 0), s = a.some((c) => c.solo);
  return a.filter((c) => !c.muted && (!s || c.solo)).flatMap((c) => c.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((d) => {
    const { startTime: l, duration: m } = d.range;
    if (!d.text.trim() || m.value <= 0) return [];
    const p = Xo(l, t).value, u = $t(l, m, t).value, g = Math.max(0, p), I = Math.min(r, u);
    return I > g ? [{ cue: d, start: g, end: I }] : [];
  })));
}
const Xs = b([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Js = b([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Qs = h({
  id: o().min(1),
  batchId: o().min(1),
  providerId: Zt,
  modelName: o().min(1),
  status: Xs,
  seed: f().int().optional(),
  costEstimateUsd: f().nonnegative().optional(),
  latencyMs: f().nonnegative().optional(),
  assetUri: o().min(1).optional(),
  thumbnailUri: o().min(1).optional(),
  error: o().optional(),
  createdAt: o().min(1),
  completedAt: o().min(1).optional()
}), tp = h({
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: b(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  fps: f().positive().default(24),
  seed: f().int().optional(),
  referenceImageUri: o().min(1).optional(),
  providerOptions: G(o(), re()).optional()
}), er = h({
  id: o().min(1),
  projectId: o().min(1),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: b(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  providers: _(Zt).min(1),
  variants: _(Qs).default([]),
  status: Js,
  createdAt: o().min(1)
});
h({
  maxDurationSeconds: f().positive(),
  supportsImageToVideo: v(),
  supportsNegativePrompt: v(),
  supportsSeed: v(),
  maxConcurrentJobs: f().int().positive()
});
const H = f().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), op = b([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Na = b([
  "builtin_baseline",
  "external_enhanced"
]);
b([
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
const tr = b([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), or = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, tn = h({
  id: o().min(1),
  displayName: o().min(1),
  tier: Na,
  connectorId: o().min(1),
  externalVoiceId: o().min(1),
  referenceSampleUri: o().min(1).optional(),
  language: o().regex(
    or,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: f().finite().min(0.5).max(2),
  emotion: tr,
  pitchSemitones: f().finite().min(-6).max(6),
  locked: v()
}), nr = h({
  enabled: v(),
  dialogueTrackIds: _(o().min(1)),
  bgmTrackIds: _(o().min(1)),
  attenuationDb: f().finite().max(0),
  attackMs: f().finite().nonnegative(),
  releaseMs: f().finite().nonnegative(),
  thresholdDb: f().finite().max(0)
}), Oa = ge([
  x(48e3),
  x(44100)
]), on = h({
  sampleRateHz: Oa,
  targetLufs: f().finite(),
  truePeakDbtp: f().finite().max(0),
  loudnessRangeLu: f().finite().positive(),
  ducking: nr
});
h({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  loudnessRangeLu: f().finite().nonnegative(),
  withinTolerance: v()
});
const ar = b([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), np = h({
  word: o().min(1),
  startTime: oe,
  endTime: oe,
  confidence: f().finite().min(0).max(1)
}).superRefine((e, t) => {
  fe(e.endTime) < fe(e.startTime) && t.addIssue({
    code: V.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), ir = h({
  tier: Na,
  connectorId: o().min(1),
  measuredDriftMs: f().finite().nonnegative().optional()
}), Ma = h({
  id: o().min(1),
  kind: ar,
  videoTrackId: o().min(1),
  videoClipId: o().min(1),
  audioTrackId: o().min(1),
  audioClipId: o().min(1),
  videoTime: oe,
  audioTime: oe,
  toleranceMs: f().finite().positive().default(42),
  provenance: ir.optional()
}), ap = h({
  videoDurationMs: f().finite().nonnegative(),
  audioDurationMs: f().finite().nonnegative(),
  driftMs: f().finite().nonnegative(),
  fps: f().finite().positive(),
  sampleRateHz: Oa,
  maxAllowedDriftMs: f().finite().positive(),
  withinOneFrame: v(),
  measuredAt: o().min(1).optional()
}), fo = b([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), sr = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], rr = /^clip:[A-Za-z0-9._:-]+$/, dr = /^track:[VAST][1-9]\d*$/, Vt = ge([
  b(sr),
  o().regex(
    dr,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  o().regex(
    rr,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), cr = b([
  "working",
  "waiting_approval",
  "idle"
]), lr = h({
  x: f().finite().min(0).max(1),
  y: f().finite().min(0).max(1)
}), mr = h({
  botId: o().min(1),
  role: fo,
  displayNameZh: o().min(1),
  colorHex: o().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: cr,
  targetAnchor: Vt,
  relativeOffset: lr.optional(),
  actionBubbleZh: o().min(1),
  progressPct: f().finite().min(0).max(100).optional(),
  updatedAtIso: o().min(1),
  ttlMs: f().int().positive().default(8e3)
}), ur = h({
  id: o().min(1),
  botId: o().min(1),
  role: fo,
  targetAnchor: Vt,
  summaryZh: o().min(1),
  timestampIso: o().min(1),
  proposalId: o().min(1).optional()
}), He = Object.freeze({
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
}), pr = b([
  "propose_only",
  "human_confirmed_apply"
]), fr = h({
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
}), hr = h({
  targetLufs: ge([x(-14), x(-16)]).optional(),
  duckingEnabled: v().optional(),
  duckingAttenuationDb: f().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: f().finite().min(0.5).max(2).optional()
}), gr = b([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), Ir = h({
  action: gr,
  trackId: o().min(1),
  clipId: o().min(1).optional(),
  payload: G(o(), re())
}), ye = h({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mode: pr,
  expectedRevision: H,
  gradeParams: fr.optional(),
  audioMixParams: hr.optional(),
  timelineEdits: _(Ir).optional(),
  summaryZh: o().min(1).optional(),
  targetAnchor: Vt.optional()
}), _r = b([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Sr = b([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), vr = h({
  hostMode: Sr,
  orcaRuntimeDetected: v(),
  connectedBotNames: _(o()),
  boundProjectPath: o().nullable(),
  liveSyncPhase: _r,
  lastSyncAtIso: o().min(1).optional(),
  errorMessage: o().optional()
}), ip = "orca plugin install peterhiroshi-hub/orca-video-studio", Pa = b([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), sp = h({
  status: Pa,
  orcaAppInstalled: v(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: v(),
  pluginInstalled: v(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1)
}), br = b([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), yr = h({
  status: br,
  repoFullName: o().min(1).optional(),
  branch: o().min(1).optional(),
  lastCommitSha: o().min(1).optional(),
  lastCommitSummary: o().optional(),
  pendingChangeSummary: _(o()).optional(),
  openPrUrl: o().min(1).optional(),
  authGuidanceText: o().optional(),
  managedByBot: v(),
  lastSyncedAtIso: o().min(1).optional()
}), kr = b([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Cr = b(["private", "public"]), Ar = h({
  action: kr,
  projectFilePath: o().min(1),
  repoFullName: o().min(1).optional(),
  visibility: Cr.optional(),
  branchName: o().min(1).optional(),
  commitMessage: o().min(1).optional(),
  prTitle: o().min(1).optional(),
  prBody: o().optional(),
  includeExports: v().default(!0)
}).strict(), rp = [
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
], Tr = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function dp(e) {
  const t = e.projectFilePath.trim(), n = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!n)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : Tr).map((i, d) => {
    const l = He[i];
    return `${d + 1}. ${l.displayNameZh}（\`${l.role}\`，锚点 \`${l.defaultAnchor}\`）：${l.responsibilityZh}`;
  }), s = [
    "【Orca Video Studio 多 Bot 协同剪辑任务】",
    ...e.projectName?.trim() ? [`项目名称：${e.projectName.trim()}`] : [],
    `工程文件绝对路径：${t}`,
    `创作意图：${n}`
  ], c = [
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
    ...c
  ].join(`
`);
}
const $a = b([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset",
  "3d_model",
  "3d",
  "audio"
]), Zn = {
  character: "assets/characters",
  product_sku: "assets/products",
  scene: "assets/scenes",
  "3d_model": "assets/3d",
  "3d": "assets/3d",
  audio: "assets/audio",
  brand_palette: "assets/palettes",
  lut_preset: "assets/luts"
};
function cp(e) {
  if (!Object.prototype.hasOwnProperty.call(Zn, e))
    throw new Error(`Unsupported asset reference kind: "${String(e)}"`);
  return Zn[e];
}
const nn = b([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Er = /^[0-9a-fA-F]{64}$/, Rr = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, an = h({
  id: o().min(1),
  kind: $a,
  name: o().min(1),
  description: o(),
  canonicalTraitTokens: _(o().min(1)).default([]),
  referenceUris: _(o().min(1)).default([]),
  contentSha256: o().regex(
    Er,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: _(
    o().regex(
      Rr,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: o().min(1).optional(),
  seedAnchor: f().int().optional(),
  framingAnchor: nn.optional(),
  metadata: G(o(), re()).optional()
}), xr = b(["project", "track", "clip"]), Nr = b(["strict", "guided"]), Da = h({
  id: o().min(1),
  assetId: o().min(1),
  scope: xr,
  targetId: o().min(1).optional(),
  strength: Nr,
  weight: f().finite().min(0).max(1),
  enabled: v()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: V.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
b([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
b(["error", "warning"]);
const Vn = {
  project: 1,
  track: 2,
  clip: 3
}, Or = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function et(e, t) {
  if (e === null || typeof e != "object")
    return e;
  if (t.has(e))
    return t.get(e);
  if (e instanceof Date) {
    const c = new Date(e.getTime());
    return t.set(e, c), Object.freeze(c);
  }
  if (e instanceof RegExp) {
    const c = new RegExp(e.source, e.flags);
    return c.lastIndex = e.lastIndex, t.set(e, c), Object.freeze(c);
  }
  if (ArrayBuffer.isView(e)) {
    const c = new Uint8Array(
      e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength)
    );
    return t.set(e, c), c;
  }
  if (Array.isArray(e)) {
    const c = new Array(e.length);
    t.set(e, c);
    for (let i = 0; i < e.length; i += 1)
      c[i] = et(e[i], t);
    return Object.freeze(c);
  }
  if (e instanceof Map) {
    const c = /* @__PURE__ */ new Map();
    t.set(e, c);
    for (const [i, d] of e.entries())
      c.set(
        et(i, t),
        et(d, t)
      );
    return Object.freeze(c);
  }
  if (e instanceof Set) {
    const c = /* @__PURE__ */ new Set();
    t.set(e, c);
    for (const i of e.values())
      c.add(et(i, t));
    return Object.freeze(c);
  }
  const a = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, a);
  const r = e, s = Object.keys(r);
  for (let c = 0; c < s.length; c += 1) {
    const i = s[c], d = et(r[i], t);
    i === "__proto__" ? Object.defineProperty(a, i, {
      value: d,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : a[i] = d;
  }
  return Object.freeze(a);
}
function Co(e) {
  return et(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Mr(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function lp(e, t, n = {}) {
  const a = /* @__PURE__ */ new Map();
  for (const m of e)
    a.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!Mr(m, n))
      continue;
    const p = r.get(m.assetId);
    p ? p.push(m) : r.set(m.assetId, [m]);
  }
  const s = [...r.keys()].sort(
    (m, p) => m.localeCompare(p)
  ), c = [], i = [], d = [];
  for (const m of s) {
    const p = r.get(m) ?? [];
    if (p.length === 0)
      continue;
    let u = p[0], g = Vn[u.scope];
    const I = [];
    for (let C = 1; C < p.length; C += 1) {
      const N = p[C], S = Vn[N.scope];
      S > g ? (u = N, g = S, I.length = 0) : S === g && (I.push(u), u = N);
    }
    I.length > 0 && d.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Multiple enabled '${u.scope}' locks target asset '${m}'; '${u.id}' overrides [${I.map((C) => C.id).join(", ")}].`
      })
    );
    const y = p.filter((C) => C.id !== u.id).map((C) => C.id), A = a.get(m) ?? null;
    if (!A)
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
    else if (Or.has(A.kind)) {
      if (A.referenceUris.filter(
        (N) => typeof N == "string" && N.trim().length > 0
      ).length === 0) {
        const N = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: u.strength === "strict" ? "error" : "warning",
          lockId: u.id,
          assetId: m,
          scope: u.scope,
          message: `Asset '${A.id}' (${A.kind}) has no valid referenceUris required by ${u.strength} ConsistencyLock '${u.id}'.`
        });
        N.severity === "error" ? i.push(N) : d.push(N);
      }
    } else if (A.kind === "brand_palette" && (!A.brandHexColors || A.brandHexColors.length === 0)) {
      const C = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Brand palette asset '${A.id}' has no brandHexColors defined for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      C.severity === "error" ? i.push(C) : d.push(C);
    } else if (A.kind === "lut_preset" && !A.lutId) {
      const C = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `LUT preset asset '${A.id}' is missing lutId for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      C.severity === "error" ? i.push(C) : d.push(C);
    }
    c.push(
      Object.freeze({
        assetId: m,
        lock: Co(u),
        asset: A ? Co(A) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...y])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: Co(n),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const Pr = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, $r = b([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), Dr = b(["16:9", "9:16", "1:1"]), wr = ge([
  x(-14),
  x(-16)
]), Lr = b([
  "auto_progressive",
  "builtin_baseline_only"
]), Fr = h({
  shotIndex: f().int().nonnegative(),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  framing: nn,
  cameraMotion: $r,
  visualSummary: o().min(1),
  voiceoverLine: o().optional(),
  onScreenText: o().optional(),
  cutOnBeat: v()
}), Ur = h({
  id: o().min(1),
  sourceVideoUri: o().min(1),
  durationSec: f().finite().positive(),
  fps: f().finite().positive().min(pt).max(Pt),
  aspectRatio: Dr,
  estimatedBpm: f().finite().positive(),
  dominantPaletteHex: _(
    o().regex(
      Pr,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: o().min(1),
  shots: _(Fr)
}), Br = h({
  breakdownId: o().min(1),
  targetBrandName: o().min(1),
  targetAssetIds: _(o().min(1)),
  targetVoiceProfileId: o().min(1),
  targetLufs: wr,
  executionMode: Lr
}), Et = us([f(), f(), f()]), sn = h({
  lift: Et.default([0, 0, 0]),
  gamma: Et.default([1, 1, 1]),
  gain: Et.default([1, 1, 1]),
  exposure: f().min(-6).max(6).default(0),
  contrast: f().min(0).max(3).default(1),
  saturation: f().min(0).max(3).default(1),
  temperature: f().min(-100).max(100).default(0),
  tint: f().min(-100).max(100).default(0),
  highlights: f().min(-1).max(1).default(0),
  shadows: f().min(-1).max(1).default(0),
  lutIntensity: f().min(0).max(1).default(1)
}), wa = sn.parse({}), rn = h({
  id: o().min(1),
  title: o().min(1),
  size: f().int().min(2).max(65),
  domainMin: Et.default([0, 0, 0]),
  domainMax: Et.default([1, 1, 1]),
  data: _(f().finite())
}).superRefine((e, t) => {
  const n = e.size * e.size * e.size * 3;
  e.data.length !== n && t.addIssue({
    code: V.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${n}), received ${e.data.length}`
  });
  for (let a = 0; a < 3; a++) {
    const r = e.domainMin[a], s = e.domainMax[a];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: V.custom,
      path: ["domainMax", a],
      message: `CubeLut3D.domainMax[${a}] must be greater than domainMin[${a}]`
    });
  }
});
b([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const Zr = b([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Vr = h({
  x: f().finite(),
  y: f().finite()
}), Ye = h({
  id: o().min(1),
  label: o().min(1),
  position: Vr,
  enabled: v().default(!0)
}), Gr = Ye.extend({
  kind: x("input"),
  params: h({
    sourceSlot: o().min(1).default("primary")
  })
}), Hr = Ye.extend({
  kind: x("color_grade"),
  params: sn
}), jr = Ye.extend({
  kind: x("lut_3d"),
  params: h({
    lutId: o().min(1).nullable(),
    intensity: f().min(0).max(1).default(1)
  })
}), Kr = Ye.extend({
  kind: x("transform"),
  params: h({
    translateX: f().finite().default(0),
    translateY: f().finite().default(0),
    scaleX: f().finite().default(1),
    scaleY: f().finite().default(1),
    rotationDeg: f().finite().default(0),
    opacity: f().min(0).max(1).default(1)
  })
}), zr = Ye.extend({
  kind: x("blend"),
  params: h({
    mode: Zr.default("normal"),
    opacity: f().min(0).max(1).default(1)
  })
}), qr = Ye.extend({
  kind: x("blur"),
  params: h({
    radius: f().min(0).max(256).default(0),
    direction: b(["both", "horizontal", "vertical"]).default("both")
  })
}), Wr = Ye.extend({
  kind: x("output"),
  params: h({
    colorspace: b(["rec709", "srgb", "p3"]).default("rec709")
  })
}), Yr = Ae("kind", [
  Gr,
  Hr,
  jr,
  Kr,
  zr,
  qr,
  Wr
]), Xr = h({
  id: o().min(1),
  fromNodeId: o().min(1),
  fromPort: o().min(1).default("out"),
  toNodeId: o().min(1),
  toPort: o().min(1).default("in")
}), La = h({
  id: o().min(1),
  name: o().min(1),
  nodes: _(Yr),
  edges: _(Xr)
});
function dn(e, t, n = 2) {
  const a = [], r = Math.max(1, n - 1);
  for (let s = 0; s < n; s++)
    for (let c = 0; c < n; c++)
      for (let i = 0; i < n; i++)
        a.push(i / r, c / r, s / r);
  return rn.parse({
    id: e,
    title: t,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: a
  });
}
const we = "1.0.0", Uo = "1.0.0", ce = "ovs.bridge.v1";
b([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const ke = b(["human-workbench", "orca-plugin"]), Te = b(["propose_only", "commit"]), Fa = h({
  anchorKind: x("committed_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: Ie
}), Ua = h({
  anchorKind: x("committed_range"),
  trackId: o().min(1),
  timelineRange: Ie
}), Ba = h({
  anchorKind: x("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1)
});
Ae("anchorKind", [
  Fa,
  Ua,
  Ba
]);
b([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
b([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const Jr = Ae("anchorKind", [
  Fa,
  Ua
]), Gn = h({
  bridgeProtocolVersion: x(Uo),
  coreSchemaVersion: x(we),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedProjectRevision: H,
  targetAnchor: Jr,
  candidateRef: Ba,
  reason: o().optional()
}), cn = b([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Bo(e) {
  return e === "mock" ? "comfyui" : e;
}
const Za = b([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Qr = b(["Video", "Audio", "Subtitle"]), ed = b([
  "ready",
  "promoted",
  "discarded"
]);
b([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
b([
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
b([
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
b([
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
const ln = h({
  anchorKind: x("saved_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: Ie
}), Va = h({
  anchorKind: x("saved_range"),
  trackId: o().min(1),
  timelineRange: Ie
}), Ga = h({
  anchorKind: x("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1),
  trackId: o().min(1).optional(),
  clipId: o().min(1).optional()
}), td = Ae("anchorKind", [
  ln,
  Va,
  Ga
]), od = h({
  entityKind: x("saved_clip"),
  clipId: o().min(1),
  trackId: o().min(1),
  name: o().min(1),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  sourceBatchId: o().min(1).nullable(),
  sourceTakeId: o().min(1).nullable(),
  model: cn.nullable(),
  modelName: o().min(1).nullable().optional(),
  gradePreset: Za,
  lutIntensity: f().min(0).max(1)
}), nd = h({
  id: o().min(1),
  trackId: o().min(1),
  coreTrackId: o().min(1),
  name: o().min(1),
  kind: Qr,
  clipIds: _(o().min(1)),
  clips: _(od)
}), Ha = h({
  entityKind: x("candidate_take"),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1),
  providerId: Zt,
  model: cn,
  modelName: o().min(1).optional(),
  prompt: o().min(1),
  status: ed,
  durationSec: f().finite().positive(),
  score: f().min(0).max(1),
  latencyMs: f().nonnegative(),
  seed: f().int(),
  previewSummary: o().min(1),
  promotedClipId: o().min(1).nullable(),
  assetUri: o().min(1).optional()
}), ad = h({
  batchId: o().min(1),
  prompt: o().min(1),
  status: o().min(1),
  mode: b(["core-linked", "standalone"]),
  createdAt: f().int().nonnegative(),
  models: _(cn),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  providers: _(Zt),
  takes: _(Ha)
}), id = h({
  mode: b(["core-linked", "standalone"]),
  workbenchUrl: o().min(1),
  reachable: v(),
  lastCheckedAt: f().int().nonnegative(),
  note: o()
}), sd = h({
  schemaVersion: x(ce),
  coreSchemaVersion: x(we),
  projectId: o().min(1),
  projectEpoch: o().min(1),
  projectName: o().min(1),
  fps: f().finite().positive(),
  revision: H,
  activeGradePreset: Za,
  bridge: id,
  playhead: oe,
  selectionAnchor: td.nullable(),
  tracks: _(nd),
  batches: _(ad),
  activeTakes: G(o(), o().nullable()),
  updatedAt: f().int().nonnegative()
}), rd = Ae("anchorKind", [
  ln,
  Va
]), ja = h({
  schemaVersion: x(ce),
  operation: b(["studio.promote_take", "ovs_promote_take"]),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedRevision: H,
  targetAnchor: rd,
  candidateRef: Ga,
  reason: o().optional()
}), Ka = h({
  schemaVersion: x(ce).optional(),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1).optional(),
  targetTrackId: o().min(1).optional(),
  expectedRevision: H,
  expectedProjectId: o().min(1).optional(),
  clipName: o().min(1).optional(),
  actor: ke.optional(),
  applyMode: Te.optional(),
  reason: o().optional()
});
ge([
  ja,
  Ka
]);
h({
  schemaVersion: x(ce),
  operation: b(["studio.update_grade", "ovs_update_grade"]),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedRevision: H,
  targetAnchor: ln,
  graphId: o().min(1),
  nodeId: o().min(1),
  gradeParams: sn.partial(),
  reason: o().optional()
});
const dd = h({
  schemaVersion: x(ce),
  operation: b(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedRevision: H,
  assetReference: an.optional(),
  lock: Da,
  reason: o().optional()
}), cd = h({
  schemaVersion: x(ce),
  operation: b(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedRevision: H,
  voiceProfile: tn,
  audioMixSpec: on.optional(),
  reason: o().optional()
}), ld = h({
  schemaVersion: x(ce),
  operation: b(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedRevision: H,
  syncAnchor: Ma,
  reason: o().optional()
});
h({
  schemaVersion: x(ce),
  operation: b([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: ke.optional(),
  projectId: o().min(1).optional(),
  capability: o().min(1).optional()
});
const md = h({
  schemaVersion: x(ce),
  operation: b([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedRevision: H,
  connectorId: o().min(1).optional(),
  capability: o().min(1),
  toolName: o().min(1).optional(),
  args: G(o(), re()),
  reason: o().optional()
}), za = h({
  schemaVersion: x(ce),
  operation: b(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: ke,
  applyMode: Te,
  projectId: o().min(1),
  expectedRevision: H,
  patch: ye,
  reason: o().optional()
}).strict(), qa = h({
  schemaVersion: x(ce),
  operation: b(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: ke,
  applyMode: Te.default("propose_only"),
  projectId: o().min(1),
  expectedRevision: H,
  request: Ar,
  reason: o().optional()
}).strict();
ge([
  dd,
  cd,
  ld,
  md,
  za,
  qa
]);
function Hn(e, t) {
  const n = (t ? e.nodeGraphs.find((c) => c.id === t) : void 0) ?? e.nodeGraphs[0];
  let a = 0, r = n?.name ?? "";
  if (n) {
    const c = n.nodes.find((i) => i.kind === "lut_3d");
    if (c && c.kind === "lut_3d") {
      a = c.params.intensity;
      const i = c.params.lutId ? e.luts.find((d) => d.id === c.params.lutId) : void 0;
      i && (r = `${r} ${i.title}`);
    } else {
      const i = n.nodes.find((d) => d.kind === "color_grade");
      i && i.kind === "color_grade" && (a = i.params.lutIntensity);
    }
  }
  const s = r.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: a } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: a } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: a } : { preset: "rec709", lutIntensity: a };
}
function ud(e) {
  const t = /* @__PURE__ */ new Map(), n = [];
  let a = 0, r = 0, s = 0;
  for (const c of e.tracks)
    if (c.kind !== "take-candidates") {
      if (c.kind === "video") {
        a += 1;
        const i = `V${a}`;
        t.set(c.id, i), n.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Video"
        });
      } else if (c.kind === "audio") {
        r += 1;
        const i = `A${r}`;
        t.set(c.id, i), n.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Audio"
        });
      } else if (c.kind === "subtitle") {
        s += 1;
        const i = `S${s}`;
        t.set(c.id, i), n.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Subtitle"
        });
      }
    }
  return { coreToCompanion: t, companionTracks: n };
}
function jn(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function Wa(e) {
  const t = [];
  for (const s of e.tracks)
    for (const c of s.clips)
      for (const i of c.takes)
        t.push({ take: i, clip: c, track: s });
  const n = /* @__PURE__ */ new Map(), a = [], r = /* @__PURE__ */ new Set();
  for (const s of e.generationBatches) {
    const c = [];
    for (const i of s.variants) {
      const d = t.find(
        (g) => !r.has(g.take.id) && g.take.batchId === s.id && (g.take.variantId === i.id || g.take.variantId === void 0 && g.take.id === i.id)
      ), l = d?.take.id ?? i.id;
      d && r.add(d.take.id);
      const m = d ? jn(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", p = d && d.take.status === "active" ? d.clip.id : null, u = Ha.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Bo(i.providerId),
        modelName: i.modelName,
        prompt: d?.take.prompt ?? s.prompt,
        status: m,
        durationSec: s.durationSeconds,
        score: d?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: d?.take.seed ?? i.seed ?? 0,
        previewSummary: d?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: p,
        assetUri: d?.take.mediaRef.uri ?? i.assetUri
      });
      c.push(u), a.push({
        takeId: l,
        batchId: s.id,
        variantId: i.id,
        status: m,
        durationSec: s.durationSeconds,
        ownerClipId: d?.clip.id,
        ownerTrackKind: d?.track.kind,
        batchTargetClipId: s.targetClipId,
        candidateTake: u
      });
    }
    n.set(s.id, c);
  }
  for (const s of t)
    r.has(s.take.id) || a.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: jn(s.take.status),
      durationSec: fe(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: n, entries: a };
}
function pd(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const n = t.clips.find((a) => a.id === e.selectedClipId);
    if (n) {
      if (t.kind === "take-candidates") {
        const a = n.takes.find((s) => s.status === "candidate") ?? n.takes[0];
        if (a?.batchId && a.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: a.batchId,
            variantId: a.variantId,
            takeId: a.id
          };
        const r = n.metadata;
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
        clipId: n.id,
        timelineRange: B(n.timelineStart, n.sourceRange.duration)
      };
    }
  }
  return null;
}
function fd(e, t) {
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
function mp(e) {
  const t = {};
  for (const g of e.tracks)
    if (g.kind !== "take-candidates")
      for (const I of g.clips)
        t[I.id] = I.activeTakeId ?? null;
  const n = Date.parse(e.updatedAt), a = Number.isFinite(n) && n >= 0 ? Math.trunc(n) : 0, { coreToCompanion: r, companionTracks: s } = ud(e), { byBatch: c } = Wa(e), i = e.selectedClipId ? e.tracks.flatMap((g) => g.clips).find((g) => g.id === e.selectedClipId) : void 0, { preset: d } = Hn(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const g of e.generationBatches)
    for (const I of g.variants)
      l.set(I.id, I.modelName);
  const m = s.map(
    ({ coreTrack: g, companionTrackId: I, companionKind: y }) => ({
      id: I,
      trackId: I,
      coreTrackId: g.id,
      name: g.name,
      kind: y,
      clipIds: g.clips.map((A) => A.id),
      clips: g.clips.map((A) => {
        const C = A.activeTakeId ? A.takes.find((T) => T.id === A.activeTakeId) : void 0, { preset: N, lutIntensity: S } = Hn(
          e,
          A.nodeGraphId
        ), E = C ? Bo(C.providerId) : null, R = C ? (C.variantId ? l.get(C.variantId) : void 0) ?? C.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: A.id,
          trackId: I,
          name: A.name,
          startSec: fe(A.timelineStart),
          durationSec: fe(A.sourceRange.duration),
          sourceBatchId: C?.batchId ?? null,
          sourceTakeId: A.activeTakeId ?? null,
          model: E,
          modelName: R,
          gradePreset: N,
          lutIntensity: S
        };
      })
    })
  ), p = e.generationBatches.map((g) => {
    const I = Date.parse(g.createdAt), y = Number.isFinite(I) && I >= 0 ? Math.trunc(I) : 0, A = Array.from(
      new Set(g.providers.map(Bo))
    );
    return {
      batchId: g.id,
      prompt: g.prompt,
      status: g.status,
      mode: "core-linked",
      createdAt: y,
      models: A,
      targetTrackId: g.targetTrackId ? r.get(g.targetTrackId) ?? g.targetTrackId : void 0,
      targetClipId: g.targetClipId,
      providers: g.providers,
      takes: c.get(g.id) ?? []
    };
  }), u = pd(e);
  return sd.parse({
    schemaVersion: ce,
    coreSchemaVersion: we,
    projectId: e.id,
    projectEpoch: `${e.id}:ep1`,
    projectName: e.name,
    fps: e.settings.fps,
    revision: e.revision,
    activeGradePreset: d,
    bridge: {
      mode: "core-linked",
      workbenchUrl: "http://127.0.0.1:5178",
      reachable: !0,
      lastCheckedAt: a,
      note: "video-studio-core authoritative; plugin proposals use propose_only"
    },
    playhead: e.playhead,
    selectionAnchor: fd(u, r),
    tracks: m,
    batches: p,
    activeTakes: t,
    updatedAt: a
  });
}
function Kn(e, t) {
  if (!t)
    return e.tracks.find((s) => s.kind === "video");
  const n = e.tracks.find((s) => s.id === t);
  if (n) return n;
  const a = t.toUpperCase(), r = /^([VAST])(\d+)$/.exec(a);
  if (r) {
    const s = r[1], c = Number.parseInt(r[2] ?? "1", 10);
    if (c >= 1) {
      if (s === "V") {
        const i = e.tracks.filter((d) => d.kind === "video");
        return i[c - 1] ? i[c - 1] : c === 2 ? e.tracks.find((d) => d.kind === "take-candidates") : void 0;
      }
      if (s === "T")
        return e.tracks.filter((i) => i.kind === "take-candidates")[c - 1];
      if (s === "A")
        return e.tracks.filter((i) => i.kind === "audio")[c - 1];
      if (s === "S")
        return e.tracks.filter((i) => i.kind === "subtitle")[c - 1];
    }
  }
}
function zn(e, t, n, a) {
  if (!e)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Candidate take "${a}" was not found in project`
    };
  if (e.status === "promoted")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Take "${a}" is already promoted/active, not an unadopted candidate`
    };
  if (e.status !== "ready")
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${a}" has status "${e.status}" and cannot be promoted`
    };
  if (e.batchId !== t)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${a}" belongs to batch "${String(e.batchId ?? "none")}", not "${t}"`
    };
  if (n !== void 0 && e.variantId !== n)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${a}" has variantId "${String(e.variantId ?? "none")}", not "${n}"`
    };
  const r = n ?? e.variantId;
  return r ? { ok: !0, entry: e, variantId: r } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${a}" is missing variantId provenance`
  };
}
function up(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const n = e;
  if ("schemaVersion" in n && n.schemaVersion !== void 0 && n.schemaVersion !== ce)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(n.schemaVersion)}`
    };
  const { entries: a } = Wa(t);
  if ("targetAnchor" in n || "candidateRef" in n || "operation" in n) {
    const y = n.targetAnchor, A = typeof y == "object" && y !== null ? y.anchorKind : void 0;
    if (A !== "saved_clip" && A !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(A)}"`
      };
    const C = n.candidateRef;
    if (typeof C == "object" && C !== null && C.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(C.anchorKind)}"`
      };
    const N = ja.safeParse(e);
    if (!N.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: N.error.issues.map((k) => k.message).join("; ")
      };
    const S = N.data;
    if (S.projectId !== t.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${t.id}", received "${S.projectId}"`
      };
    if (S.expectedRevision !== t.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${S.expectedRevision} does not match current project revision ${t.revision}`,
        currentRevision: t.revision
      };
    if (S.actor === "orca-plugin" && S.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const E = Kn(t, S.targetAnchor.trackId);
    if (!E)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${S.targetAnchor.trackId}" not found`
      };
    if (E.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${E.id}" is a take-candidates track, not saved timeline content`
      };
    let R;
    if (S.targetAnchor.anchorKind === "saved_clip") {
      const k = S.targetAnchor.clipId, L = E.clips.find((P) => P.id === k);
      if (!L)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${k}" not found on track "${E.id}"`
        };
      R = {
        anchorKind: "committed_clip",
        trackId: E.id,
        clipId: L.id,
        timelineRange: S.targetAnchor.timelineRange
      };
    } else
      R = {
        anchorKind: "committed_range",
        trackId: E.id,
        timelineRange: S.targetAnchor.timelineRange
      };
    const T = a.find(
      (k) => k.takeId === S.candidateRef.takeId && k.batchId === S.candidateRef.batchId && k.variantId === S.candidateRef.variantId
    ) ?? a.find(
      (k) => k.takeId === S.candidateRef.takeId && k.batchId === S.candidateRef.batchId
    ) ?? a.find((k) => k.takeId === S.candidateRef.takeId), D = zn(
      T,
      S.candidateRef.batchId,
      S.candidateRef.variantId,
      S.candidateRef.takeId
    );
    return D.ok ? { ok: !0, proposal: Gn.parse({
      bridgeProtocolVersion: Uo,
      coreSchemaVersion: we,
      actor: S.actor,
      applyMode: S.applyMode,
      projectId: S.projectId,
      expectedProjectRevision: S.expectedRevision,
      targetAnchor: R,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: S.candidateRef.batchId,
        variantId: D.variantId,
        takeId: S.candidateRef.takeId
      },
      reason: S.reason
    }), committed: !1 } : D;
  }
  const s = Ka.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((y) => y.message).join("; ")
    };
  const c = s.data, i = c.actor ?? "orca-plugin", d = c.applyMode ?? "propose_only";
  if (c.expectedProjectId && c.expectedProjectId !== t.id)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Project ID mismatch: expected "${t.id}", received "${c.expectedProjectId}"`
    };
  if (c.expectedRevision !== t.revision)
    return {
      ok: !1,
      code: "REVISION_CONFLICT",
      message: `Expected revision ${c.expectedRevision} does not match current project revision ${t.revision}`,
      currentRevision: t.revision
    };
  if (i === "orca-plugin" && d === "commit")
    return {
      ok: !1,
      code: "UNAUTHORIZED_APPLY",
      message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
    };
  const l = Kn(t, c.targetTrackId);
  if (!l)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Target track "${String(c.targetTrackId ?? "V1")}" not found`
    };
  if (l.kind === "take-candidates")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Target track "${l.id}" is a take-candidates track, not saved timeline content`
    };
  const m = (c.variantId ? a.find(
    (y) => y.takeId === c.takeId && y.batchId === c.batchId && y.variantId === c.variantId
  ) : void 0) ?? a.find((y) => y.takeId === c.takeId && y.batchId === c.batchId) ?? a.find((y) => y.takeId === c.takeId), p = zn(
    m,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!p.ok)
    return p;
  const u = (c.clipName ? l.clips.find((y) => y.name === c.clipName) : void 0) ?? (p.entry.ownerClipId ? l.clips.find((y) => y.id === p.entry.ownerClipId) : void 0) ?? (p.entry.batchTargetClipId ? l.clips.find((y) => y.id === p.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((y) => y.id === t.selectedClipId) : void 0) ?? l.clips[0], g = u ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: u.id,
    timelineRange: B(
      u.timelineStart,
      u.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: B(
      t.playhead,
      $(
        Math.max(
          1,
          Oe(
            p.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Gn.parse({
    bridgeProtocolVersion: Uo,
    coreSchemaVersion: we,
    actor: i,
    applyMode: d,
    projectId: t.id,
    expectedProjectRevision: c.expectedRevision,
    targetAnchor: g,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: c.batchId,
      variantId: p.variantId,
      takeId: c.takeId
    },
    reason: c.reason
  }), committed: !1 };
}
function hd(e, t, n, a, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${a} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== ce)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(s.schemaVersion)}`
    };
  const c = n.safeParse(e);
  if (!c.success)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: c.error.issues.map((d) => d.message).join("; ")
    };
  const i = c.data;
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
function pp(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const n = t;
  if (n.schemaVersion !== ce)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(n.schemaVersion)}`
    };
  const a = za.safeParse(t);
  if (!a.success)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: a.error.issues.map((s) => s.message).join("; ")
    };
  const r = a.data;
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
function fp(e, t) {
  return hd(
    t,
    e,
    qa,
    "ovs_github_sync_action"
  );
}
const gd = b([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Id = b([
  "manual_only",
  "authorized_bot_auto"
]), _d = b([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Sd = h({
  trackId: o().min(1),
  clipId: o().min(1),
  paramGroup: _d
}), Ya = h({
  avSyncAndBeatScore: f().finite().min(0).max(100),
  assetConsistencyScore: f().finite().min(0).max(100),
  broadcastAudioScore: f().finite().min(0).max(100),
  narrativeIntegrityScore: f().finite().min(0).max(100),
  weightedTotal: f().finite().min(0).max(100),
  hardViolations: _(o().min(1))
}), vd = b([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), co = h({
  candidateId: o().min(1),
  origin: vd,
  authorBotIds: _(o().min(1)).min(1),
  hasDestructiveDelete: v(),
  hasNarrativeRewrite: v().optional(),
  score: Ya,
  summaryZh: o().min(1),
  patchPayload: ye
}), ho = h({
  mode: Id.default("manual_only"),
  allowedArbiterBotIds: _(o().min(1)).default([]),
  minOutcomeScore: f().finite().min(0).max(100).default(85),
  minLeadMargin: f().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: x(!0).default(!0),
  requireZeroHardViolations: x(!0).default(!0)
}), Zo = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), bd = ge([
  x("human_manual"),
  o().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Xa = h({
  auditId: o().min(1),
  conflictId: o().min(1),
  resolvedBy: bd,
  conflictingActors: _(o().min(1)),
  chosenCandidateId: o().min(1),
  scoreDeltaSummary: o().min(1),
  rationaleZh: o().min(1),
  preMergeSnapshotId: o().min(1),
  resolvedAtIso: o().min(1),
  appliedRevision: H.optional(),
  policySnapshot: ho.optional()
}), Ja = h({
  snapshotId: o().min(1),
  conflictId: o().min(1),
  auditId: o().min(1),
  capturedAtIso: o().min(1),
  baseRevision: H,
  tracks: _(en),
  nodeGraphs: _(La),
  luts: _(rn),
  audioMixSpec: on.optional(),
  voiceProfiles: _(tn).optional(),
  pendingBotPatches: _(ye),
  rolledBackProposals: _(ye)
}), yd = b([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), kd = h({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mergedAtIso: o().min(1),
  reasonCode: x("CASCADING_CONFLICT")
}), lt = h({
  conflictId: o().min(1),
  domains: _(gd).min(1),
  baseRevision: H,
  status: yd,
  touchedKeys: _(Sd),
  sourcePatches: _(ye).min(1),
  candidates: _(co).min(1),
  recommendedCandidateId: o().min(1).nullable(),
  leadMargin: f().finite(),
  rationaleZh: o().min(1),
  failingQcItemsZh: _(o().min(1)).optional(),
  cascadingConflict: v().optional(),
  cascadingEvents: _(kd).optional(),
  createdAtIso: o().min(1),
  updatedAtIso: o().min(1),
  resolvedAuditId: o().min(1).optional()
}), Cd = new Uint32Array([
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
function Re(e) {
  const t = [];
  for (let n = 0; n < e.length; n += 1) {
    let a = e.charCodeAt(n);
    if (a < 128)
      t.push(a);
    else if (a < 2048)
      t.push(192 | a >> 6, 128 | a & 63);
    else if (a >= 55296 && a <= 56319 && n + 1 < e.length && e.charCodeAt(n + 1) >= 56320 && e.charCodeAt(n + 1) <= 57343) {
      const r = e.charCodeAt(n + 1);
      n += 1, a = 65536 + (a - 55296 << 10 | r - 56320), t.push(
        240 | a >> 18,
        128 | a >> 12 & 63,
        128 | a >> 6 & 63,
        128 | a & 63
      );
    } else
      t.push(
        224 | a >> 12,
        128 | a >> 6 & 63,
        128 | a & 63
      );
  }
  return new Uint8Array(t);
}
function Ce(e, t) {
  return e >>> t | e << 32 - t;
}
function oo(e) {
  const t = Math.floor(e.length * 8 / 4294967296), n = e.length * 8 >>> 0, a = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(a);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(a - 8, t, !1), s.setUint32(a - 4, n, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, m = 1359893119, p = 2600822924, u = 528734635, g = 1541459225;
  const I = new Uint32Array(64);
  for (let N = 0; N < a; N += 64) {
    for (let P = 0; P < 16; P += 1)
      I[P] = s.getUint32(N + P * 4, !1);
    for (let P = 16; P < 64; P += 1) {
      const j = Ce(I[P - 15], 7) ^ Ce(I[P - 15], 18) ^ I[P - 15] >>> 3, U = Ce(I[P - 2], 17) ^ Ce(I[P - 2], 19) ^ I[P - 2] >>> 10;
      I[P] = I[P - 16] + j + I[P - 7] + U >>> 0;
    }
    let S = c, E = i, R = d, T = l, D = m, O = p, k = u, L = g;
    for (let P = 0; P < 64; P += 1) {
      const j = Ce(D, 6) ^ Ce(D, 11) ^ Ce(D, 25), U = D & O ^ ~D & k, M = L + j + U + Cd[P] + I[P] >>> 0, F = Ce(S, 2) ^ Ce(S, 13) ^ Ce(S, 22), Z = S & E ^ S & R ^ E & R, q = F + Z >>> 0;
      L = k, k = O, O = D, D = T + M >>> 0, T = R, R = E, E = S, S = M + q >>> 0;
    }
    c = c + S >>> 0, i = i + E >>> 0, d = d + R >>> 0, l = l + T >>> 0, m = m + D >>> 0, p = p + O >>> 0, u = u + k >>> 0, g = g + L >>> 0;
  }
  const y = new Uint8Array(32), A = new DataView(y.buffer), C = [c, i, d, l, m, p, u, g];
  for (let N = 0; N < 8; N += 1)
    A.setUint32(N * 4, C[N], !1);
  return y;
}
function Qa(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 1)
    t += e[n].toString(16).padStart(2, "0");
  return t;
}
function de(e) {
  return Qa(oo(Re(e)));
}
function Ad(e, t) {
  let a = Re(e);
  a.length > 64 && (a = oo(a));
  const r = new Uint8Array(64);
  r.set(a);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let p = 0; p < 64; p += 1)
    s[p] = r[p] ^ 54, c[p] = r[p] ^ 92;
  const i = Re(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = oo(d), m = new Uint8Array(64 + l.length);
  return m.set(c, 0), m.set(l, 64), Qa(oo(m));
}
function Dt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (a) => a === void 0 ? "null" : Dt(a)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((a) => t[a] !== void 0).sort().map((a) => `${JSON.stringify(a)}:${Dt(t[a])}`).join(",")}}`;
}
const hp = 0.5, mn = b([
  "image",
  "video",
  "3d",
  "audio",
  "upscale",
  "relight",
  "segmentation",
  "any"
]), ei = b([
  "live_provider_catalog",
  "local_runtime_introspection",
  "offline_featured_hint"
]), Td = b([
  "ok",
  "invalid_key",
  "network_error",
  "missing_key"
]), gp = h({
  ok: v(),
  status: Td,
  messageZh: o(),
  checkedAtIso: o().optional()
}).strict(), ti = h({
  runCostCapUsd: f().finite().nonnegative(),
  projectCostCapUsd: f().finite().nonnegative(),
  projectSpentUsd: f().finite().nonnegative(),
  remainingProjectUsd: f().finite().nonnegative(),
  effectivePerCallCapUsd: f().finite().nonnegative(),
  localOnlyMode: v()
}).strict();
function yt(e) {
  return Number.isFinite(e) && e > 0 ? Number(e.toFixed(6)) : 0;
}
function Ip(e) {
  const t = yt(e.budgetGuard?.runCostCapUsd ?? 1.5), n = yt(e.budgetGuard?.projectCostCapUsd ?? 5), a = yt(e.projectSpentUsd ?? 0), r = yt(Math.max(0, n - a)), s = n <= 0 || t <= 0, c = s ? 0 : yt(Math.max(0, Math.min(t, r)));
  return {
    runCostCapUsd: t,
    projectCostCapUsd: n,
    projectSpentUsd: a,
    remainingProjectUsd: r,
    effectivePerCallCapUsd: c,
    localOnlyMode: s
  };
}
function _p(e, t) {
  return e === null || !Number.isFinite(e) || e < 0 ? t.localOnlyMode ? !1 : null : e <= t.effectivePerCallCapUsd + 1e-12;
}
const Ed = h({
  providerId: o().trim().min(1).max(64),
  modelId: o().trim().min(1).max(200),
  displayName: o().trim().min(1).max(160),
  modality: mn,
  category: o().trim().min(1).max(80).optional(),
  description: o(),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: o().trim().min(1).max(64).nullable(),
  source: ei,
  fitsRemainingBudget: v().nullable().optional()
}).strict(), Sp = h({
  providerId: o().trim().min(1).max(64),
  modelId: o().trim().min(1).max(200),
  inputJsonSchema: G(o(), re()),
  outputJsonSchema: G(o(), re()).optional(),
  requiredFields: _(o()),
  localFileFields: _(o()),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: o().trim().min(1).max(64).nullable(),
  pricingUnknown: v(),
  fitsRemainingBudget: v().nullable().optional(),
  budgetSnapshot: ti.optional()
}).strict(), vp = h({
  providerId: o().trim().min(1).max(64).optional(),
  q: o().trim().max(256).optional(),
  modality: mn.optional(),
  category: o().trim().max(80).optional(),
  limit: f().int().min(1).max(100).optional(),
  cursor: o().min(1).max(2048).optional(),
  durationSeconds: f().finite().positive().max(3600).optional()
}).strict(), bp = h({
  models: _(Ed),
  nextCursor: o().nullable(),
  hasMore: v(),
  source: ei,
  notice: o().optional(),
  budgetSnapshot: ti.optional()
}).strict(), Rd = b(["image", "video", "3d_glb", "audio"]), qn = h({
  kind: Rd,
  localPath: o().min(1),
  mimeType: o().min(1),
  sizeBytes: f().int().nonnegative(),
  sha256: o().regex(/^[0-9a-f]{64}$/),
  sourceUrl: o().optional()
}).strict(), xd = h({
  path: o(),
  message: o(),
  hint: o()
}).strict(), oi = h({
  providerId: o().min(1),
  modelId: o().min(1),
  modality: mn,
  projectId: o().min(1),
  inputSha256: o().regex(/^[0-9a-f]{64}$/),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: o().nullable(),
  pricingUnknown: v(),
  estimatedCostUsd: f().finite().nonnegative().nullable(),
  recommendedCeilingUsd: f().finite().positive(),
  reasonCode: b(["PRICING_UNKNOWN_CONFIRMATION", "EXTERNAL_PAID_CONFIRMATION"]),
  questionZh: o().min(1),
  contextSummaryZh: o().min(1)
}).strict(), ni = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), lo = o().trim().min(1).max(128).refine(
  (e) => !ni.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e) && !e.startsWith(".") && !e.startsWith("-"),
  "Invalid assetId: must not be a reserved prototype key or contain '..', path separators, control characters, or leading '.'/'-'"
), Nd = _(lo).max(32), Od = h({
  assetId: lo.optional(),
  kind: $a,
  name: o().trim().min(1).max(160),
  description: o().max(1e3).optional(),
  canonicalTraitTokens: _(o().trim().min(1).max(120)).max(32).optional(),
  seedAnchor: f().int().optional(),
  framingAnchor: nn.optional(),
  replaceExisting: v().optional()
}).strict(), Md = h({
  enabled: v().optional(),
  targetTrack: o().trim().min(1).max(160).refine(
    (e) => !ni.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e),
    "Invalid targetTrack: forbidden prototype key or unsafe characters"
  ).optional(),
  startSec: f().finite().min(0).max(86400).optional(),
  title: o().trim().min(1).max(200).optional(),
  replaceTrack: v().optional()
}).strict(), yp = h({
  providerId: o().trim().min(1).max(64).default("fal"),
  modelId: o().trim().min(1).max(200),
  input: G(o(), re()),
  outputDir: o().min(1).max(8192).optional(),
  projectId: o().trim().min(1).max(256).optional(),
  approvalToken: o().trim().min(1).max(512).optional(),
  maxBudgetCeilingUsd: f().finite().positive().max(1e3).optional(),
  dryRunQuoteOnly: v().optional(),
  requirePerCallApproval: v().optional(),
  permissionMode: o().trim().min(1).max(64).optional(),
  assetIds: Nd.optional(),
  registerAsAsset: Od.optional(),
  placeOnTrack: Md.optional()
}).strict(), Pd = h({
  assetIds: _(lo),
  injectedFields: _(
    h({
      field: o().min(1),
      assetId: lo,
      uri: o().min(1)
    }).strict()
  )
}).strict(), kp = ge([
  h({
    ok: x(!0),
    statusCode: x(200),
    dryRunQuoteOnly: x(!1).optional(),
    providerId: o().min(1),
    modelId: o().min(1),
    cacheHit: v(),
    assets: _(qn),
    primaryAsset: qn,
    estimatedCostUsd: f().finite().nonnegative(),
    actualCostUsd: f().finite().nonnegative(),
    requestId: o().optional(),
    outputPayload: G(o(), re()).optional(),
    registeredAsset: an.optional(),
    assetInjection: Pd.optional(),
    placedClipId: o().min(1).optional(),
    placedTrackId: o().min(1).optional()
  }).strict(),
  h({
    ok: x(!0),
    statusCode: x(200),
    dryRunQuoteOnly: x(!0),
    providerId: o().min(1),
    modelId: o().min(1),
    estimatedCostUsd: f().finite().nonnegative().nullable(),
    pricingUnknown: v(),
    unitPriceUsd: f().finite().nonnegative().nullable(),
    pricingUnit: o().nullable(),
    recommendedCeilingUsd: f().finite().positive(),
    budgetRemainingUsd: f().finite().nonnegative(),
    cacheHit: v()
  }).strict(),
  h({
    ok: x(!1),
    statusCode: x(400),
    code: x("SCHEMA_VALIDATION_FAILED"),
    issues: _(xd),
    hintZh: o(),
    messageZh: o()
  }).strict(),
  h({
    ok: x(!1),
    statusCode: x(402),
    code: x("BUDGET_CAP_EXCEEDED"),
    messageZh: o(),
    estimatedCostUsd: f().finite().nonnegative().nullable().optional(),
    budgetRemainingUsd: f().finite().nonnegative()
  }).strict(),
  h({
    ok: x(!1),
    statusCode: x(402),
    code: x("NEEDS_APPROVAL"),
    messageZh: o(),
    approvalRequest: oi,
    needsMeCard: G(o(), re())
  }).strict(),
  h({
    ok: x(!1),
    statusCode: ge([
      x(400),
      x(403),
      x(404),
      x(422),
      x(500),
      x(502)
    ]),
    code: o(),
    messageZh: o(),
    missingAssetIds: _(o()).optional(),
    hintZh: o().optional()
  }).strict()
]), Ao = Object.freeze({
  SEARCH_PROVIDER_MODELS: "ovs_search_provider_models",
  GET_PROVIDER_MODEL_SCHEMA: "ovs_get_provider_model_schema",
  INVOKE_PROVIDER_MODEL: "ovs_invoke_provider_model"
}), Cp = Object.freeze([
  Object.freeze({
    name: Ao.SEARCH_PROVIDER_MODELS,
    description: "Dynamically searches live AI media provider catalogs (fal.ai full open catalog, local ComfyUI /object_info nodes, or offline featured hints) by keyword/modality without static allowlist blocking.",
    readOnly: !0
  }),
  Object.freeze({
    name: Ao.GET_PROVIDER_MODEL_SCHEMA,
    description: "ALWAYS call this ($0.00, 15m cached) BEFORE invoking any unfamiliar modelId to inspect its live OpenAPI 3.0 / node inputJsonSchema, requiredFields, localFileFields, and real-time unit pricing.",
    readOnly: !0
  }),
  Object.freeze({
    name: Ao.INVOKE_PROVIDER_MODEL,
    description: "Invokes a media provider model after $0.00 JSON Schema preflight, budget cap check, SHA-256 cache reuse, and bound single-use approvalToken verification (supports dryRunQuoteOnly: true).",
    readOnly: !1
  })
]), It = b([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), $d = b([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), Dd = b([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), wd = b([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), Ld = h({
  optionId: o().min(1),
  labelZh: o().min(1),
  recommended: v().optional(),
  actionType: wd,
  payload: G(o(), re()).optional()
}), me = h({
  decisionId: o().min(1),
  triggerKind: Dd,
  pausedNodeId: o().min(1),
  contextSummaryZh: o().min(1),
  questionZh: o().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: _(Ld).min(1),
  allowFreeformReply: v(),
  orcaNativeNeedsYouSync: v(),
  planId: o().min(1).optional(),
  conflictId: o().min(1).optional(),
  providerBudgetRequest: oi.optional(),
  createdAtIso: o().min(1).optional()
}), Fd = b(["daily", "weekly", "monthly"]), Ud = h({
  runCostCapUsd: f().finite().min(0).max(100).default(1.5),
  projectCostCapUsd: f().finite().min(0).max(1e5).default(5),
  cycleCostCapUsd: f().finite().min(0).max(1e5).default(20),
  cyclePeriod: Fd.default("monthly"),
  maxRetriesPerStep: f().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: x(!0).default(!0),
  requirePerCallApproval: v().optional()
}).strict(), Le = Ud.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: V.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: V.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), _t = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
});
function Bd(e) {
  return e.projectCostCapUsd <= 0 || e.runCostCapUsd <= 0;
}
const Zd = b([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), $e = h({
  stepId: o().min(1),
  labelZh: o().min(1),
  targetClipIds: _(o().min(1)),
  routeTier: $d,
  providerId: o().min(1),
  cacheHit: v(),
  inputFingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: f().finite().min(0),
  estimatedDurationSec: f().finite().min(0),
  reversible: v(),
  enabledByUser: v(),
  priceUnknown: v().optional(),
  offlineUnavailable: v().optional(),
  unitPriceLabelZh: o().min(1).optional(),
  assetLockIds: _(o().min(1)).optional(),
  seedAnchor: f().int().optional()
}), Rt = h({
  planId: o().min(1),
  projectPath: o().min(1),
  baseRevision: H,
  permissionMode: It,
  steps: _($e),
  totalEstimatedCostUsd: f().finite().min(0),
  savedByCacheAndLocalUsd: f().finite().min(0),
  projectSpentSoFarUsd: f().finite().min(0),
  requiresManualApproval: v(),
  pauseReason: Zd.optional()
}), ai = b([
  "human_manual",
  "auto_within_budget_cap"
]), ii = h({
  entryId: o().min(1),
  planId: o().min(1),
  stepId: o().min(1),
  providerId: o().min(1),
  estimatedCostUsd: f().finite().min(0),
  actualCostUsd: f().finite().min(0).nullable(),
  approvedBy: ai,
  createdAtIso: o().min(1)
}), si = h({
  stepId: o().min(1),
  targetClipIds: _(o().min(1)),
  fingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: o().min(1),
  outputUri: o().min(1),
  assetLockIds: _(o().min(1)),
  seedAnchor: f().int().nullable(),
  savedBaselineCostUsd: f().finite().min(0),
  cachedAtIso: o().min(1)
}), ri = h({
  tokenId: o().min(1),
  planId: o().min(1),
  projectId: o().min(1),
  baseRevision: H,
  approvedStepIds: _(o().min(1)),
  approvedStepLimits: G(o().min(1), f().finite().min(0)),
  maxApprovedCostUsd: f().finite().min(0),
  approvedBy: ai,
  issuedAtIso: o().min(1),
  expiresAt: o().min(1),
  signature: o().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), Vd = 900 * 1e3, Gd = 5e3, Hd = 1e-12;
function jd() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (n) => n.toString(16).padStart(2, "0")).join("");
  }
  return de(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const Kd = jd();
let Wn = 0;
const at = /* @__PURE__ */ new Map();
function di(e) {
  return Ad(
    Kd,
    Dt(e)
  );
}
function zd(e) {
  if (at.size >= Gd) {
    const t = at.keys().next().value;
    t !== void 0 && at.delete(t);
  }
  at.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function qd(e, t) {
  if (!e) return;
  const n = at.get(e);
  if (n)
    for (const [a, r] of n.activeRetryLeases.entries())
      r === t && n.activeRetryLeases.delete(a);
}
function Vo(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Vo(t);
  else
    for (const t of Object.keys(e))
      Vo(e[t]);
  return e;
}
function je(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Ke(e, t = "usd") {
  if (!je(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function Y(e, t = "usd") {
  const n = Ke(e, t);
  return Number(n.toFixed(6));
}
function ue(e, t) {
  return !je(e) || !je(t) ? !0 : e > t + Hd;
}
function Wd(e) {
  if (typeof e.clipDurationSec != "number" || !Number.isFinite(e.clipDurationSec) || e.clipDurationSec < 0)
    throw new RangeError(
      `computeStepDependencyFingerprint requires finite non-negative clipDurationSec (received ${String(e.clipDurationSec)})`
    );
  const t = e.normalizedPrompt.trim().replace(/\s+/g, " ").toLowerCase(), n = [...new Set(e.assetLockIds)].sort(), a = {
    normalizedPrompt: t,
    assetLockIds: n,
    seedAnchor: e.seedAnchor ?? null,
    clipDurationSec: Number(e.clipDurationSec.toFixed(4)),
    upstreamAudioHash: e.upstreamAudioHash ?? "",
    params: e.params ?? {}
  };
  return de(Dt(a));
}
function wt(e) {
  const t = Ke(e, "usd");
  return Math.round(t * 100) / 100;
}
function Lt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const n of e) {
    const a = n.actualCostUsd ?? n.estimatedCostUsd;
    t += Ke(a, `costLedger[${n.entryId}]`);
  }
  return Y(t, "projectSpentUsd");
}
const Yd = b([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), ci = h({
  stepId: o().min(1),
  kind: Yd,
  labelZh: o().min(1),
  targetClipIds: _(o().min(1)).default([]),
  prompt: o().default(""),
  assetLockIds: _(o().min(1)).default([]),
  seedAnchor: f().int().nullable().optional(),
  clipDurationSec: f().finite().min(0).default(5),
  upstreamAudioHash: o().optional(),
  params: G(o(), re()).optional(),
  externalProviderId: o().min(1).optional(),
  externalUnitPriceUsd: f().finite().min(0).nullable().optional(),
  externalHealthy: v().optional(),
  baselinePaidCostUsd: f().finite().min(0).optional(),
  estimatedDurationSec: f().finite().min(0).optional(),
  reversible: v().optional(),
  enabledByUser: v().optional()
}), Xd = h({
  planId: o().min(1).optional(),
  projectPath: o().min(1).default("project.ovs.json"),
  steps: _(ci).min(1),
  offlineMode: v().optional(),
  permissionMode: It.optional(),
  budgetGuard: Le.optional(),
  pausedNodeId: o().min(1).optional(),
  orcaNativeNeedsYouSync: v().optional(),
  timestampIso: o().min(1).optional()
}), Jd = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function no(e, t = {}) {
  const n = t.budgetGuard ?? _t, a = t.pausedNodeId ?? e.steps.find((g) => g.routeTier === "external_paid_hero" || !g.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((g) => g.priceUnknown), s = e.steps.some((g) => g.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return me.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: a,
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
      createdAtIso: c
    });
  if (e.pauseReason === "BUDGET_CAP_EXCEEDED") {
    const g = wt(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), I = wt(
      Math.max(n.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return me.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: a,
      contextSummaryZh: `本次预估 $${e.totalEstimatedCostUsd.toFixed(2)}（项目累计 $${g.toFixed(2)}）超出上限（单次 $${n.runCostCapUsd.toFixed(2)} / 项目 $${n.projectCostCapUsd.toFixed(2)}），已自动切回“生成前先询问”并保留已完成步骤。`,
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
          labelZh: `提高本次上限至 $${I.toFixed(2)} 并继续`,
          actionType: "raise_cap",
          payload: { runCostCapUsd: I }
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
      createdAtIso: c
    });
  }
  const i = e.steps.filter((g) => g.cacheHit).length, d = e.steps.filter(
    (g) => g.routeTier === "local_zero_cost" && !g.cacheHit
  ).length, l = e.steps.filter(
    (g) => g.routeTier === "external_paid_hero" && g.enabledByUser
  ).length, m = [
    `共 ${e.steps.length} 步`,
    ...i > 0 ? [`缓存复用 ${i} 步 ($0.00)`] : [],
    ...d > 0 ? [`本地零成本 ${d} 步 ($0.00)`] : [],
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
  return me.parse({
    decisionId: `needs_${e.planId}`,
    triggerKind: "pre_generation_cost_approval",
    pausedNodeId: a,
    contextSummaryZh: m.join(" · "),
    questionZh: s ? "当前处于离线模式，是否一键降级为本地 $0.00 通道继续？" : r ? "外部按量计费单价未知，确认继续执行或改走本地 $0.00 通道？" : `本次精修预计花费 $${e.totalEstimatedCostUsd.toFixed(2)}，确认开始生成吗？`,
    options: u,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    planId: e.planId,
    createdAtIso: c
  });
}
function Qd(e, t) {
  const n = Date.now(), a = Xd.parse(t), r = a.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = Le.parse(
    a.budgetGuard ?? e.budgetGuard ?? _t
  ), c = Lt(e.costLedger), i = Y(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const k of d)
    l.set(k.fingerprintSha256, k);
  const m = Date.now(), p = [];
  let u = 0, g = 0;
  for (const k of a.steps) {
    const L = Wd({
      normalizedPrompt: k.prompt,
      assetLockIds: k.assetLockIds,
      seedAnchor: k.seedAnchor ?? null,
      clipDurationSec: k.clipDurationSec,
      upstreamAudioHash: k.upstreamAudioHash,
      params: k.params
    }), P = l.get(L), j = k.reversible ?? k.kind !== "destructive_edit", U = k.enabledByUser ?? !0, M = k.estimatedDurationSec ?? Math.max(1, k.clipDurationSec * 0.6);
    if (P && k.kind !== "destructive_edit") {
      const ie = P.savedBaselineCostUsd > 0 ? P.savedBaselineCostUsd : k.baselinePaidCostUsd ?? k.externalUnitPriceUsd ?? 0.35;
      g += ie, p.push(
        $e.parse({
          stepId: k.stepId,
          labelZh: k.labelZh,
          targetClipIds: k.targetClipIds.length > 0 ? k.targetClipIds : P.targetClipIds,
          routeTier: "cached_reuse",
          providerId: P.providerId,
          cacheHit: !0,
          inputFingerprintSha256: L,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: U,
          assetLockIds: k.assetLockIds.length > 0 ? k.assetLockIds : P.assetLockIds,
          ...k.seedAnchor !== void 0 && k.seedAnchor !== null ? { seedAnchor: k.seedAnchor } : P.seedAnchor !== null ? { seedAnchor: P.seedAnchor } : {}
        })
      );
      continue;
    }
    if (Jd.has(k.kind)) {
      const ie = k.baselinePaidCostUsd ?? 0.15;
      g += ie, p.push(
        $e.parse({
          stepId: k.stepId,
          labelZh: k.labelZh,
          targetClipIds: k.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: L,
          estimatedCostUsd: 0,
          estimatedDurationSec: M,
          reversible: j,
          enabledByUser: U,
          ...k.assetLockIds.length > 0 ? { assetLockIds: k.assetLockIds } : {},
          ...k.seedAnchor !== void 0 && k.seedAnchor !== null ? { seedAnchor: k.seedAnchor } : {}
        })
      );
      continue;
    }
    if (k.kind === "destructive_edit") {
      p.push(
        $e.parse({
          stepId: k.stepId,
          labelZh: k.labelZh,
          targetClipIds: k.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: L,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: U
        })
      );
      continue;
    }
    const F = k.externalProviderId ?? "mcp.external.hero-video", Z = !!a.offlineMode || k.externalHealthy === !1, q = !Z && (k.externalUnitPriceUsd === void 0 || k.externalUnitPriceUsd === null), pe = Z || q ? 0 : Y(k.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    U && !Z && (u = Y(
      u + pe,
      "totalEstimatedCostUsd"
    )), p.push(
      $e.parse({
        stepId: k.stepId,
        labelZh: k.labelZh,
        targetClipIds: k.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: F,
        cacheHit: !1,
        inputFingerprintSha256: L,
        estimatedCostUsd: pe,
        estimatedDurationSec: M,
        reversible: j,
        enabledByUser: U,
        ...q ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...Z ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...k.assetLockIds.length > 0 ? { assetLockIds: k.assetLockIds } : {},
        ...k.seedAnchor !== void 0 && k.seedAnchor !== null ? { seedAnchor: k.seedAnchor } : {}
      })
    );
  }
  const I = Date.now() - m;
  u = Y(
    u,
    "totalEstimatedCostUsd"
  ), g = wt(g);
  const y = p.some((k) => k.enabledByUser && !k.reversible), A = p.some(
    (k) => k.enabledByUser && !!k.priceUnknown
  ), C = p.some(
    (k) => k.enabledByUser && !!k.offlineUnavailable
  ), N = p.some(
    (k) => k.enabledByUser && k.routeTier === "external_paid_hero"
  ), S = ue(u, s.runCostCapUsd) || ue(
    c + u,
    s.projectCostCapUsd
  ) || ue(
    i + u,
    s.cycleCostCapUsd
  );
  let E = !1, R;
  y ? (E = !0, R = "DESTRUCTIVE_STEP") : S ? (E = !0, R = "BUDGET_CAP_EXCEEDED") : A || C ? (E = !0, R = "ASK_MODE_DEFAULT") : !N && u === 0 ? (E = !1, R = void 0) : r === "ask_before_generating" ? (E = !0, R = "ASK_MODE_DEFAULT") : (E = !1, R = void 0);
  const T = a.planId ?? `plan_${de(`${e.id}:${e.revision}:${p.map((k) => k.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, D = Rt.parse({
    planId: T,
    projectPath: a.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: p,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: g,
    projectSpentSoFarUsd: c,
    requiresManualApproval: E,
    ...R ? { pauseReason: R } : {}
  }), O = E ? no(D, {
    pausedNodeId: a.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: a.orcaNativeNeedsYouSync,
    createdAtIso: a.timestampIso
  }) : null;
  return {
    proposal: D,
    needsMeCard: O,
    elapsedMs: Date.now() - n,
    fingerprintDiffMs: I
  };
}
const ec = h({
  plan: Rt,
  action: b(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: G(
    o().min(1),
    h({
      enabledByUser: v().optional(),
      downgradeToLocal: v().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: f().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  replanSteps: _(ci).optional(),
  tokenTtlMs: f().int().min(1).max(36e5).optional(),
  timestampIso: o().min(1).optional()
});
function Ap(e, t) {
  const n = ec.parse(t), a = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== n.plan.baseRevision) {
    let k, L;
    if (n.replanSteps && n.replanSteps.length > 0) {
      const P = Qd(e, {
        projectPath: n.plan.projectPath,
        steps: n.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: a
      });
      k = P.proposal, L = P.needsMeCard ?? no(k, { createdAtIso: a });
    } else
      k = Rt.parse({
        ...n.plan,
        planId: `${n.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: Lt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), L = no(k, {
        createdAtIso: a
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${n.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: k,
      needsMeCard: L
    };
  }
  const r = Le.parse(
    e.budgetGuard ?? _t
  );
  let s;
  if (n.action === "raise_cap") {
    const k = n.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, n.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, L = n.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      k,
      Math.ceil((n.plan.projectSpentSoFarUsd + k) * 100) / 100
    ), P = n.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      L,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, n.plan.projectSpentSoFarUsd) + k) * 100
      ) / 100
    );
    s = Le.parse({
      ...r,
      runCostCapUsd: k,
      projectCostCapUsd: L,
      cycleCostCapUsd: P,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = n.plan.steps.map((k) => {
    const L = n.stepOverrides?.[k.stepId], P = n.action === "downgrade_local" || !!L?.downgradeToLocal, j = L?.enabledByUser ?? k.enabledByUser, U = Ke(
      k.estimatedCostUsd,
      `step[${k.stepId}].estimatedCostUsd`
    );
    return P && k.routeTier === "external_paid_hero" ? (d += U, $e.parse({
      ...k,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: j
    })) : (j && k.routeTier === "external_paid_hero" && (i = Y(i + U, "totalCost")), $e.parse({
      ...k,
      estimatedCostUsd: Y(U, "stepEstimated"),
      enabledByUser: j
    }));
  });
  if (l.some((k) => k.enabledByUser && k.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = Lt(e.costLedger), p = Y(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = Y(
    m + i,
    "projectedTotal"
  ), g = Y(
    p + i,
    "projectedCycleTotal"
  );
  if (ue(i, c.runCostCapUsd) || ue(u, c.projectCostCapUsd) || ue(g, c.cycleCostCapUsd)) {
    const k = Rt.parse({
      ...n.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: wt(
        n.plan.savedByCacheAndLocalUsd + d
      ),
      requiresManualApproval: !0,
      pauseReason: "BUDGET_CAP_EXCEEDED"
    });
    return {
      ok: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `当前所选步骤预估 $${i.toFixed(2)} 超出预算上限（单次 $${c.runCostCapUsd.toFixed(2)} / 项目 $${c.projectCostCapUsd.toFixed(2)} / 周期 $${c.cycleCostCapUsd.toFixed(2)}）。`,
      needsMeCard: no(k, {
        budgetGuard: c,
        createdAtIso: a
      })
    };
  }
  const I = Rt.parse({
    ...n.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: wt(
      n.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), y = I.steps.filter((k) => k.enabledByUser), A = y.map((k) => k.stepId), C = {};
  for (const k of y)
    C[k.stepId] = k.routeTier === "external_paid_hero" ? k.estimatedCostUsd : 0;
  Wn += 1;
  const N = Number.isFinite(Date.parse(a)) ? Date.parse(a) : Date.now(), S = n.tokenTtlMs ?? Vd, E = new Date(N + S).toISOString(), T = {
    tokenId: `apv_${de(`${e.id}:${I.planId}:${I.baseRevision}:${A.join(",")}:${a}:${Wn}`).slice(0, 16)}`,
    planId: I.planId,
    projectId: e.id,
    baseRevision: I.baseRevision,
    approvedStepIds: A,
    approvedStepLimits: C,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: a,
    expiresAt: E
  }, D = di(T), O = Vo(
    ri.parse({
      ...T,
      signature: D
    })
  );
  return zd(O), {
    ok: !0,
    approvedPlan: I,
    approvalToken: O,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function jt(e, t, n, a) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${n}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: me.parse({
      decisionId: `needs_invalid_cost_${e}_${t}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: t || "node_execution_plan",
      contextSummaryZh: `${n}，系统已拦截扣费并自动切回人工确认。`,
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
      createdAtIso: a
    })
  };
}
function tc(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const n = ri.safeParse(e);
  if (!n.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const a = n.data, r = at.get(a.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = a, i = di(c);
  if (s !== i || s !== r.token.signature)
    return { valid: !1, reasonZh: "审批令牌签名校验失败（疑似被篡改）" };
  if (a.approvedBy !== "human_manual")
    return { valid: !1, reasonZh: "审批令牌签发者非人工确认" };
  if (a.planId !== t.planId || r.token.planId !== t.planId)
    return { valid: !1, reasonZh: "审批令牌与当前执行计划不匹配" };
  if (t.projectId !== void 0 && (a.projectId !== t.projectId || r.token.projectId !== t.projectId))
    return { valid: !1, reasonZh: "审批令牌与当前工程 ID 不匹配" };
  if (t.currentRevision !== void 0 && (a.baseRevision !== t.currentRevision || r.token.baseRevision !== t.currentRevision))
    return { valid: !1, reasonZh: "工程版本已变更，原审批令牌已失效" };
  const d = Date.parse(t.nowIso), l = Date.parse(a.expiresAt);
  if (!Number.isFinite(d) || !Number.isFinite(l) || d > l)
    return { valid: !1, reasonZh: "审批令牌已过期，请重新确认费用" };
  if (!a.approvedStepIds.includes(t.stepId) || !Object.prototype.hasOwnProperty.call(a.approvedStepLimits, t.stepId))
    return { valid: !1, reasonZh: "审批令牌未覆盖当前步骤" };
  const m = r.token.approvedStepLimits[t.stepId];
  if (m === void 0 || ue(t.stepEstimatedCostUsd, m))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(m ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (ue(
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
function oc(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), n = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", a = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = Le.safeParse(e.budgetGuard);
  if (!r.success)
    return jt(
      n,
      a,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = $e.safeParse(e.step);
  if (!c.success)
    return jt(
      n,
      a,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!je(e.runSpentSoFarUsd) || !je(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !je(e.cycleSpentSoFarUsd))
    return jt(
      n,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return jt(
      n,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const d = It.safeParse(
    e.permissionMode
  ), l = d.success ? d.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const m = tc(e.approvalToken, {
    planId: n,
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
      needsMeCard: me.parse({
        decisionId: `needs_price_${n}_${i.stepId}`,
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
        planId: n,
        createdAtIso: t
      })
    };
  if (l === "ask_before_generating" && !m.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `当前处于「生成前先询问」默认模式，已拦截外部付费步骤「${i.labelZh}」（预估 $${i.estimatedCostUsd.toFixed(2)}）：${m.reasonZh ?? "未经人工确认"}。`,
      needsMeCard: me.parse({
        decisionId: `needs_gate_${n}_${i.stepId}`,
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
        planId: n,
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
      needsMeCard: me.parse({
        decisionId: `needs_retry_${n}_${i.stepId}`,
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
        planId: n,
        createdAtIso: t
      })
    };
  const p = e.runSpentSoFarUsd + i.estimatedCostUsd, u = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, I = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (ue(p, s.runCostCapUsd) || ue(u, s.projectCostCapUsd) || ue(I, s.cycleCostCapUsd)) {
    const y = Math.ceil(
      Math.max(s.runCostCapUsd + 1, p + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${p.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${I.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: me.parse({
        decisionId: `needs_cap_${n}_${i.stepId}`,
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
        planId: n,
        createdAtIso: t
      })
    };
  }
  return m.valid && m.record && (m.record.consumedSteps.add(i.stepId), e.retryLeaseId && m.record.activeRetryLeases.set(i.stepId, e.retryLeaseId)), {
    allowed: !0,
    approvedBy: m.valid ? m.record.token.approvedBy : "auto_within_budget_cap"
  };
}
async function Tp(e, t, n) {
  const a = n.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = Le.parse(
    e.budgetGuard ?? _t
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = Lt(e.costLedger), i = Y(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], m = [], p = [];
  let u = 0;
  const g = `lease_${de(`${e.id}:${t.planId}:${a()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const I of t.steps) {
      if (!I.enabledByUser)
        continue;
      if (I.cacheHit || I.routeTier === "cached_reuse") {
        l.push(I.stepId), d.push(I.stepId);
        continue;
      }
      let y = 0;
      for (; ; ) {
        const A = oc({
          permissionMode: s,
          budgetGuard: r,
          step: I,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: u,
          projectSpentSoFarUsd: c,
          cycleSpentSoFarUsd: i,
          stepRetryCount: y,
          approvalToken: n.approvalToken,
          nowIso: a(),
          retryLeaseId: g
        });
        if (!A.allowed)
          return A.fallbackPermissionMode && (s = A.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: A.code,
            statusCode: A.statusCode,
            messageZh: A.messageZh,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: p,
            nextPermissionMode: s,
            needsMeCard: A.needsMeCard,
            totalRunSpentUsd: Y(u, "totalRunSpentUsd")
          };
        const C = await n.executeStep(I, y);
        if (C.ok) {
          const N = a(), S = C.actualCostUsd !== void 0 ? C.actualCostUsd : I.routeTier === "external_paid_hero" ? I.estimatedCostUsd : 0;
          if (!je(S))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${I.labelZh}」外部服务返回异常费用（${String(S)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: p,
              nextPermissionMode: s,
              needsMeCard: me.parse({
                decisionId: `needs_bad_cost_${t.planId}_${I.stepId}`,
                triggerKind: "budget_cap_exceeded",
                pausedNodeId: I.stepId,
                contextSummaryZh: `外部服务返回非有限或负数实际费用，系统已安全拦截记账并保留此前已完成的 ${d.length} 个步骤。`,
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
              totalRunSpentUsd: Y(u, "totalRunSpentUsd")
            };
          const E = I.routeTier === "external_paid_hero" ? Y(S, "actualCostUsd") : 0, R = Y(
            u + E,
            "runSpentUsd"
          ), T = Y(
            c + R,
            "projectSpentUsd"
          );
          m.push(
            ii.parse({
              entryId: `led_${de(`${t.planId}:${I.stepId}:${N}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: I.stepId,
              providerId: I.providerId,
              estimatedCostUsd: I.estimatedCostUsd,
              actualCostUsd: E,
              approvedBy: A.approvedBy,
              createdAtIso: N
            })
          ), p.push(
            si.parse({
              stepId: I.stepId,
              targetClipIds: I.targetClipIds,
              fingerprintSha256: I.inputFingerprintSha256,
              providerId: I.providerId,
              outputUri: C.outputUri ?? `ovs://cache/${I.stepId}/${I.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: I.assetLockIds ?? [],
              seedAnchor: I.seedAnchor ?? null,
              savedBaselineCostUsd: E > 0 ? E : 0.35,
              cachedAtIso: N
            })
          ), d.push(I.stepId), u = R;
          const D = Y(
            i + u,
            "cycleSpentUsd"
          );
          if (ue(u, r.runCostCapUsd) || ue(T, r.projectCostCapUsd) || ue(D, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const O = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${I.labelZh}」实际结算花费 $${E.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${T.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: p,
              nextPermissionMode: s,
              needsMeCard: me.parse({
                decisionId: `needs_reconcile_cap_${t.planId}_${I.stepId}`,
                triggerKind: "budget_cap_exceeded",
                pausedNodeId: I.stepId,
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
                    labelZh: `提高本次上限至 $${O.toFixed(2)} 并继续`,
                    actionType: "raise_cap",
                    payload: { runCostCapUsd: O }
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
              totalRunSpentUsd: u
            };
          }
          break;
        }
        if (y += 1, I.routeTier !== "external_paid_hero" && y > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const N = a();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${I.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: p,
            nextPermissionMode: s,
            needsMeCard: me.parse({
              decisionId: `needs_retry_${t.planId}_${I.stepId}`,
              triggerKind: "budget_cap_exceeded",
              pausedNodeId: I.stepId,
              contextSummaryZh: `步骤「${I.labelZh}」连续重试已达上限（${r.maxRetriesPerStep} 次），已完成步骤已缓存保留。`,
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
            totalRunSpentUsd: Y(u, "totalRunSpentUsd")
          };
        }
      }
    }
    return {
      ok: !0,
      messageZh: `执行完成：共完成 ${d.length} 步（缓存复用 ${l.length} 步），本次实际花费 $${u.toFixed(2)}。`,
      completedStepIds: d,
      skippedCachedStepIds: l,
      newLedgerEntries: m,
      newCacheEntries: p,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: Y(u, "totalRunSpentUsd")
    };
  } finally {
    qd(
      n.approvalToken?.tokenId,
      g
    );
  }
}
function nc(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function To(e, t, n, a) {
  const r = Ke(t, `${e}.capUsd`), s = Ke(n, `${e}.spentUsd`), c = Ke(a, `${e}.reservedUsd`), i = Y(
    s + c,
    `${e}.effectiveUsedUsd`
  ), d = Y(
    Math.max(0, r - i),
    `${e}.remainingUsd`
  ), l = r > 0 ? i / r : i === 0 ? 0 : 1;
  return Object.freeze({
    tier: e,
    capUsd: r,
    spentUsd: s,
    reservedUsd: c,
    effectiveUsedUsd: i,
    remainingUsd: d,
    ratio: l,
    tone: nc(l)
  });
}
function Ep(e) {
  const t = Le.parse(
    e.budgetGuard ?? _t
  ), n = e.runSpentUsd ?? 0, a = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, a), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: To("run", t.runCostCapUsd, n, s),
    project: To(
      "project",
      t.projectCostCapUsd,
      a,
      s
    ),
    cycle: To("cycle", t.cycleCostCapUsd, r, s)
  });
}
const ac = h({
  schemaVersion: b(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: v().default(!0),
  includeMarkers: v().default(!0),
  prettyPrint: v().default(!0)
}), ic = h({
  version: b(["1.10", "1.11"]).default("1.10"),
  targetApp: b(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: b(["relative", "absolute"]).default("relative"),
  includeSubtitles: v().default(!0)
}), sc = h({
  container: b(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: b(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: b(["aac", "pcm_s16le"]).default("aac"),
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive(),
  bitrateKbps: f().int().positive().default(18e3),
  pixelFormat: b(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: o().min(1)
}), rc = b(["otio", "fcpxml", "local-render"]), dc = h({
  id: o().min(1),
  projectId: o().min(1),
  projectRevision: H,
  format: rc,
  range: Ie.optional(),
  otio: ac.optional(),
  fcpxml: ic.optional(),
  localRender: sc.optional(),
  createdAt: o().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: V.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: V.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: V.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), te = f().finite().int().nonnegative(), Fe = f().finite().int().positive(), cc = b(["select", "blade"]), lc = b([
  "video",
  "take",
  "audio",
  "subtitle"
]);
h({
  activeTool: cc,
  snappingEnabled: v(),
  snapTolerancePx: f().finite().positive(),
  zoomPxPerSec: f().finite().positive(),
  playheadFrame: te,
  selectedClipIds: _(o().min(1)),
  hoveredBladeFrame: te.nullable(),
  activeSnapGuideFrame: te.nullable(),
  inlineEditingSubtitleId: o().min(1).nullable()
}).strict();
const mc = h({
  op: x("split_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  atFrame: te
}).strict(), uc = h({
  op: x("move_clip"),
  clipId: o().min(1),
  targetTrackId: o().min(1),
  newStartFrame: te
}).strict(), pc = h({
  op: x("trim_clip"),
  clipId: o().min(1),
  edge: b(["in", "out"]),
  newFrame: te
}).strict(), fc = h({
  op: x("ripple_delete_clip"),
  trackId: o().min(1),
  clipId: o().min(1)
}).strict(), hc = h({
  op: x("insert_clip"),
  trackId: o().min(1),
  mediaAssetId: o().min(1),
  atFrame: te,
  durationFrames: Fe,
  mode: b(["insert", "append"])
}).strict(), gc = h({
  op: x("close_gaps"),
  trackId: o().min(1)
}).strict(), Ic = h({
  op: x("snap_to_beats"),
  trackId: o().min(1),
  clipIds: _(o().min(1)).optional(),
  beatKind: b(["downbeat", "all"]).optional()
}).strict(), _c = h({
  op: x("upsert_subtitle_cue"),
  cueId: o().min(1).optional(),
  startFrame: te,
  endFrame: Fe,
  text: o().trim().min(1)
}).strict(), Sc = h({
  op: x("toggle_track"),
  trackId: o().min(1),
  flag: b(["solo", "mute", "locked"]),
  value: v()
}).strict(), vc = Ae("op", [
  mc,
  uc,
  pc,
  fc,
  hc,
  gc,
  Ic,
  _c,
  Sc
]), li = vc.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: V.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), bc = h({
  clipId: o().min(1),
  label: o().min(1),
  mediaAssetId: o().min(1),
  startFrame: te,
  endFrame: Fe,
  sourceInFrame: te,
  sourceOutFrame: Fe
}).strict(), yc = h({
  trackId: o().min(1),
  kind: lc,
  name: o().min(1),
  solo: v(),
  mute: v(),
  locked: v(),
  clips: _(bc)
}).strict(), kc = h({
  cueId: o().min(1),
  startFrame: te,
  endFrame: Fe,
  text: o().min(1)
}).strict(), Cc = h({
  frame: te,
  kind: b(["downbeat", "beat"]),
  strength: f().finite().min(0).max(1)
}).strict(), Ac = h({
  mediaAssetId: o().min(1),
  label: o().min(1),
  kind: b(["video", "image", "audio"]),
  durationFrames: Fe
}).strict(), Tc = h({
  trackId: o().min(1),
  startFrame: te,
  endFrame: Fe
}).strict(), Ec = h({
  id: o().min(1),
  name: o().min(1),
  trackCount: te,
  clipCount: te,
  durationSeconds: f().finite().min(0)
}).strict(), Rc = h({
  projectPath: o().min(1).nullable(),
  revision: H,
  fps: f().finite().positive(),
  durationFrames: Fe,
  playheadFrame: te,
  selectedClipIds: _(o().min(1)),
  tracks: _(yc),
  subtitles: _(kc),
  beatMarkers: _(Cc),
  availableMedia: _(Ac),
  gapsDetected: _(Tc),
  activeTimelineId: o().min(1).optional(),
  activeTimelineName: o().min(1).optional(),
  timelines: _(Ec).optional()
}).strict();
h({
  projectPath: o().min(1).nullable().optional()
}).strict();
const xc = h({
  projectPath: o().min(1).optional(),
  expectedRevision: H,
  botId: o().min(1),
  role: fo,
  mode: x("propose_only"),
  targetAnchor: Vt,
  actionBubbleZh: o().trim().min(1),
  operations: _(li).min(1),
  nowIso: o().min(1).optional()
}).strict(), Nc = h({
  valid: v(),
  gapCount: te,
  overlapCount: te,
  outOfBoundsCount: te
}).strict(), mi = h({
  proposalId: o().min(1),
  expectedRevision: H,
  botId: o().min(1),
  role: fo,
  mode: x("propose_only"),
  targetAnchor: Vt,
  actionBubbleZh: o().min(1),
  operations: _(li).min(1),
  requiresNeedsMe: v(),
  needsMeDecisionId: o().min(1).optional(),
  appliedToMainTrack: x(!1),
  selfQc: Nc,
  createdAtIso: o().min(1)
}).strict(), un = b([
  "fal",
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
b([
  "image",
  "video",
  "motion_graphic"
]);
const pn = b(["image", "video", "audio", "3d"]), ui = b(["single", "multi_model"]), pi = b([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), fi = b([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]), Oc = b([
  "available",
  "permission_required",
  "unsupported",
  "invalid_key",
  "network_error",
  "unavailable"
]), hi = h({
  providerId: un,
  status: Oc,
  amount: f().finite().optional(),
  unit: b(["usd", "credits"]).optional(),
  currency: o().max(16).optional(),
  approxUsd: f().finite().optional(),
  formattedLabel: o().min(1).max(120),
  hintZh: o().max(300).optional(),
  checkedAtIso: o().min(1).max(64)
}).strict();
h({
  providerId: un,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: pi,
  encryptedBlobBase64: o().min(1),
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: fi,
  lastBalance: hi.optional()
}).strict();
h({
  providerId: un,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: pi,
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: fi,
  lastBalance: hi.optional()
}).strict();
const gi = b([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), Mc = /^[a-z0-9-]+\/[a-z0-9._/-]+$/, Yn = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Pc(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || Yn.has(e) || !Mc.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const n of t)
    if (n.length === 0 || n === "." || n === ".." || n.startsWith(".") || n.endsWith(".") || Yn.has(n))
      return !1;
  return !0;
}
const ze = o().refine(
  Pc,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), fn = b([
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
]), $c = h({
  q: o().trim().max(256).optional(),
  modality: pn.optional(),
  category: fn.optional(),
  limit: f().int().min(1).max(100).optional(),
  cursor: o().min(1).max(2048).optional(),
  includePricing: v().optional()
}).strict(), Ii = b(["fal_platform_api", "offline_preset_catalog"]), Dc = h({
  endpointId: ze,
  displayName: o().trim().min(1).max(120),
  category: fn,
  modality: pn,
  description: o(),
  status: o(),
  tags: _(o()),
  thumbnailUrl: o().url().optional(),
  modelUrl: o().url().optional(),
  licenseType: o().optional(),
  kind: o().optional(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  source: Ii
}).strict();
h({
  models: _(Dc),
  nextCursor: o().nullable(),
  hasMore: v(),
  source: Ii,
  pricingAvailable: v(),
  notice: o().optional()
}).strict();
const go = h({
  modelId: ze,
  displayName: o().trim().min(1).max(120),
  modality: pn,
  category: fn.optional(),
  isCustomEndpoint: v(),
  supportsImageToVideo: v(),
  estimatedUnitCostUsd: f().finite().min(0).max(100).nullable(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  typicalLatencySec: f().finite().positive().max(600),
  strengthTags: _(gi).min(1)
}).strict(), hn = h({
  localMotionGraphicAlwaysOn: x(!0).default(!0),
  preferMotionGraphicForGraphics: v().default(!0),
  allowAllProviderModels: v().default(!0),
  pinnedFavoriteModelIds: _(ze).default([]),
  blockedModelIds: _(ze).default([]),
  enabledModelIds: _(ze).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: _(go).default([]),
  defaultDispatchMode: ui.default("single"),
  maxConcurrentCompareModels: f().int().min(1).max(3).default(2)
}).strict(), _i = b([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), wc = b([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Be = h({
  shotId: o().min(1),
  shotSemanticClass: _i,
  chosenChannel: wc,
  selectedModelIds: _(ze),
  estimatedCostUsd: f().finite().min(0),
  pricingUnknown: x(!0).optional(),
  rationaleZh: o().min(1)
}).strict(), Lc = b([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
h({
  jobId: o().min(1),
  endpointId: ze,
  requestId: o().min(1),
  status: Lc,
  queuePosition: f().int().min(0).optional(),
  statusUrl: o().min(1),
  responseUrl: o().min(1),
  cancelUrl: o().min(1),
  downloadedLocalPath: o().min(1).optional()
}).strict();
const gn = "alibaba/happy-wan/", In = b([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), Fc = b(["480p", "720p", "1080p"]), Rp = b(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), Si = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), vi = "1080p", Go = 5, Uc = 45;
function _n(e) {
  return e.startsWith(gn);
}
function Sn(e) {
  if (!_n(e)) return;
  const t = e.slice(gn.length).replace(/^prime\//, ""), n = In.safeParse(t);
  return n.success ? n.data : void 0;
}
function Bc(e) {
  return Math.min(Uc, Math.max(2, e));
}
const Zc = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, Io = Object.freeze(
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
    ...In.options.map((e) => ({
      modelId: `${gn}${e}`,
      displayName: `HappyWan 4.0 · ${Zc[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: Go * Si[vi],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      go.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), bi = /* @__PURE__ */ new Set([
  "second",
  "seconds",
  "sec",
  "secs",
  "per_second",
  "per-second",
  "video_second",
  "video-second",
  "audio_second",
  "audio-second",
  "/s",
  "s"
]);
function Vc(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const n = t?.trim().toLowerCase() ?? "";
  return n === "generation" || n === "video" || n === "image" || bi.has(n) ? e : null;
}
function Gc(e, {
  durationSec: t,
  actualDurationSec: n,
  resolution: a = vi,
  catalogEntry: r
} = {}) {
  if (Sn(e)) {
    const m = n ?? Bc(
      t === void 0 || Number.isNaN(t) ? Go : t
    ), p = Si[a] * 100;
    return Math.round(m * p) / 100;
  }
  const s = r?.modelId === e ? r : Io.find((m) => m.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = Vc(s.unitPriceUsd, s.pricingUnit), i = s.pricingUnit?.trim().toLowerCase() ?? "";
  if (c === null || !bi.has(i)) return c;
  const d = n ?? t ?? Go;
  if (!Number.isFinite(d) || d <= 0) return null;
  const l = c * d;
  return Number.isFinite(l) ? l : null;
}
function Hc(e) {
  const t = Sn(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function xp(e) {
  const t = $c.parse(e), n = t.q?.toLowerCase() ?? "", a = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = Io.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: Hc(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !_n(d.modelId) ? {
      unitPriceUsd: d.estimatedUnitCostUsd,
      pricingUnit: "generation"
    } : {},
    source: s
  })).filter(
    (d) => (!t.modality || t.modality === d.modality) && (!t.category || t.category === d.category) && `${d.endpointId} ${d.displayName} ${d.tags.join(" ")}`.toLowerCase().includes(n)
  ), i = r + a < c.length;
  return {
    models: c.slice(r, r + a),
    hasMore: i,
    nextCursor: i ? `preset:${r + a}` : null,
    source: s,
    pricingAvailable: !1,
    notice: "当前仅搜索内置模型。在桌面版保存 fal 密钥后可搜索全部模型。"
  };
}
const jc = Object.freeze(
  hn.parse({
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
function Kc(e = [], t = Io) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.set(a.modelId, a);
  for (const a of e)
    n.set(a.modelId, go.parse(a));
  return Array.from(n.values());
}
const xe = Object.freeze({
  repo: "ovs-offline://github.com/kangarooking/director-skills",
  commit: "301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5",
  license: "MIT"
}), vn = [
  "seedance-motion-studio",
  "cinematic-asset-prompts",
  "action-fight-prompt",
  "emotion-performance-director",
  "travel-skill",
  "travel-photo-to-video"
], zc = b(vn), qc = [
  ...vn,
  "ovs-studio-operator",
  "ovs-cinematic-taste",
  "ovs-brand-15s",
  "ovs-beat-tighten",
  "ovs-caption-polish"
], Xn = b(qc), Wc = h({
  repo: x(xe.repo),
  commit: x(xe.commit),
  license: x(xe.license)
}).strict(), Yc = h({
  skillId: zc,
  labelZh: o().min(1).max(64),
  descriptionZh: o().min(1).max(200),
  category: x("director"),
  triggerPromptZh: o().min(1).max(320),
  recommendedRoles: _(o().min(1)).min(1),
  upstreamSource: Wc
}).strict(), Xc = [
  {
    skillId: "seedance-motion-studio",
    labelZh: "商业短片全流程制片",
    descriptionZh: "从创意简报、分镜设计、参考映射、提示词编译到质检返修的完整成片工作流",
    category: "director",
    triggerPromptZh: "请使用 seedance-motion-studio 导演工作流，先梳理创意简报与分镜节奏，再设计逐镜提示词与连续性方案",
    recommendedRoles: [
      "producer-director",
      "creative-director",
      "storyboard-visual",
      "script-edit-lead"
    ],
    upstreamSource: xe
  },
  {
    skillId: "cinematic-asset-prompts",
    labelZh: "角色与场景视觉资产设定",
    descriptionZh: "从剧本提取角色定妆、场景空镜与道具载具提示词，含影调与色彩科学方案",
    category: "director",
    triggerPromptZh: "请使用 cinematic-asset-prompts 拆解当前剧本的角色定妆照、场景空镜与核心道具视觉资产提示词",
    recommendedRoles: [
      "storyboard-visual",
      "visual-pack-partner",
      "creative-director"
    ],
    upstreamSource: xe
  },
  {
    skillId: "action-fight-prompt",
    labelZh: "动作打戏分时序提示词",
    descriptionZh: "按 2–3 秒因果链、环境反馈与资产锁定设计电影级打斗与追逐提示词",
    category: "director",
    triggerPromptZh: "请使用 action-fight-prompt 为当前动作片段设计 2–3 秒分时序因果链与环境反馈提示词",
    recommendedRoles: ["storyboard-visual", "producer-director"],
    upstreamSource: xe
  },
  {
    skillId: "emotion-performance-director",
    labelZh: "微表情与情绪表演执导",
    descriptionZh: "将抽象情绪转化为说前、说中、说后可观察的眼神、呼吸、微表情与声线调度",
    category: "director",
    triggerPromptZh: "请使用 emotion-performance-director 为当前人物对白细化说前、说中、说后的微表情、眼神与呼吸表演提示词",
    recommendedRoles: [
      "producer-director",
      "creative-director",
      "script-edit-lead"
    ],
    upstreamSource: xe
  },
  {
    skillId: "travel-skill",
    labelZh: "文旅实拍与 AI 混编导演",
    descriptionZh: "规划真实旅拍与 AI 镜头混编文旅片，含首帧空间审计、运镜调度与脚本校验",
    category: "director",
    triggerPromptZh: "请使用 travel-skill 规划本条文旅宣传片的真实素材与 AI 镜头分工，并完成首帧空间审计与运镜设计",
    recommendedRoles: [
      "producer-director",
      "storyboard-visual",
      "creative-director"
    ],
    upstreamSource: xe
  },
  {
    skillId: "travel-photo-to-video",
    labelZh: "旅拍照片首帧图生视频",
    descriptionZh: "将 1–10 张真实旅拍照片智能排序并生成统一视觉母版与逐镜克制运镜提示词",
    category: "director",
    triggerPromptZh: "请使用 travel-photo-to-video 为上传的旅拍照片规划推荐分镜顺序、统一视觉母版与逐镜首帧图生视频提示词",
    recommendedRoles: ["storyboard-visual", "visual-pack-partner"],
    upstreamSource: xe
  }
], _o = Object.freeze(
  Xc.map((e) => {
    const t = Yc.parse(e);
    return Object.freeze({
      ...t,
      recommendedRoles: Object.freeze([
        ...t.recommendedRoles
      ]),
      upstreamSource: Object.freeze({ ...t.upstreamSource })
    });
  })
), yi = new Map(_o.map((e) => [e.skillId, e]));
function Jc(e) {
  return yi.has(e);
}
function Np(e) {
  return yi.get(e);
}
function Op(e) {
  return _o.filter(
    (t) => t.recommendedRoles.includes(e)
  );
}
const Qc = [...vn].sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), el = new RegExp(
  `(?:^|[\\s/])(${Qc})(?=$|[\\s,，。.:：;；!?！？)）\\]】])`
);
function Mp(e) {
  if (!e) return;
  const n = el.exec(e)?.[1];
  return n && Jc(n) ? n : void 0;
}
const ki = Object.freeze([
  /(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{6,}/,
  /github_pat_[A-Za-z0-9_]{6,}/,
  /\bfal_[A-Za-z0-9._:-]{4,}/i,
  /(?:\bAuthorization\s*:\s*Key\s+[A-Za-z0-9._~+/:=-]{4,}|\bKey\s+(?=[A-Za-z0-9._~+/:=-]*[0-9._~+/:=-])[A-Za-z0-9._~+/:=-]{4,})/,
  /\bBearer\s+[A-Za-z0-9._~+/:=-]{4,}/i,
  /\bsk-[A-Za-z0-9_-]{6,}/,
  /\bxox[baprs]-[A-Za-z0-9-]{6,}/,
  /\bAIza[0-9A-Za-z_-]{8,}/,
  /\bya29\.[0-9A-Za-z._-]{8,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|credential|authorization)\s*[:=]\s*[^\s,;'"}\]]+/i
]);
function Me(e) {
  for (const t of ki)
    if (t.test(e))
      return !0;
  return !1;
}
const tl = /-----BEGIN\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----(?:(?!-----BEGIN)[\s\S]){0,16384}?-----END\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----/gi, ol = /-----BEGIN\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----[ \t]{0,64}(?:[\r\n]{1,8}[A-Za-z0-9+/=:-]{16,}){0,64}/gi, nl = /-----END\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----/gi, al = /(?<![A-Za-z0-9_.-])(["']?[A-Za-z0-9_.-]{0,64}(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]{0,64}["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi, il = Object.freeze([
  ...ki.map(
    (e) => new RegExp(
      e.source,
      e.flags.includes("g") ? e.flags : `${e.flags}g`
    )
  ),
  al
]);
function De(e) {
  if (!e) return e;
  let t = e.replace(tl, "[REDACTED]").replace(ol, "[REDACTED]").replace(nl, "[REDACTED]");
  for (const n of il)
    n.lastIndex = 0, t = t.replace(n, "[REDACTED]");
  return t;
}
const X = o().trim().min(1).max(160), xt = o().trim().min(1).max(200), Kt = o().trim().min(1).max(2e3), it = f().int().min(0).max(10368e3), Nt = f().finite().min(0).max(86400), ao = { startFrame: it.optional(), startSec: Nt.optional() }, Eo = { durationFrames: it.min(1).optional(), durationSec: Nt.gt(0).optional() }, zt = { clipId: X.optional(), trackId: X.optional(), clipIndex: f().int().min(0).max(1e5).optional() }, Ro = ge([Ca, x("cross_dissolve")]), Jn = G(X, ge([f().finite().min(-1e5).max(1e5), v(), xt])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), bn = h({
  type: x("import_local_media"),
  filePath: o().min(1).max(4096),
  targetTrack: X.optional(),
  ...ao,
  title: xt.optional(),
  replaceTrack: v().optional()
}).strict(), sl = bn.omit({ type: !0 }).extend({
  requestId: o().uuid(),
  fileName: o(),
  parentDir: o(),
  sizeBytes: f().int().nonnegative(),
  mediaKind: b(["video", "audio", "image"])
}).strict(), Ho = Ae("type", [
  h({
    type: x("set_project_meta"),
    title: xt.optional(),
    fps: f().finite().min(12).max(120).optional(),
    width: f().int().min(256).max(7680).optional(),
    height: f().int().min(256).max(7680).optional()
  }).strict(),
  h({
    type: x("add_shot_clip"),
    trackId: X.optional(),
    trackKind: Aa.optional(),
    title: xt.optional(),
    label: xt.optional(),
    ...ao,
    ...Eo,
    prompt: Kt.optional(),
    notes: Kt.optional(),
    transitionIn: Ro.optional(),
    colorTag: X.optional()
  }).strict(),
  bn,
  h({ type: x("trim_clip"), ...zt, inFrame: it.optional(), outFrame: it.optional(), ...Eo }).strict(),
  h({ type: x("split_clip"), ...zt, atFrame: it.optional(), atSec: Nt.optional() }).strict(),
  h({ type: x("move_clip"), ...zt, targetTrackId: X.optional(), ...ao }).strict(),
  h({ type: x("delete_clip"), ...zt }).strict(),
  h({
    type: x("upsert_subtitle"),
    subtitleId: X.optional(),
    ...ao,
    endFrame: it.optional(),
    endSec: Nt.optional(),
    text: Kt,
    style: h({
      position: b(["bottom", "top", "center"]).optional(),
      color: o().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: f().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  h({
    type: x("update_color_grade"),
    exposure: f().min(-6).max(6).optional(),
    contrast: f().min(0).max(3).optional(),
    saturation: f().min(0).max(3).optional(),
    temperature: f().min(-100).max(100).optional(),
    warmth: f().finite().min(-100).max(100).optional(),
    lutPreset: X.optional()
  }).strict(),
  h({
    type: x("set_transition"),
    clipId: X.optional(),
    boundary: b(["in", "out"]).optional(),
    transitionType: Ro.optional(),
    typeName: Ro.optional(),
    ...Eo
  }).strict(),
  h({ type: x("apply_motion_graphic"), clipId: X.optional(), preset: X, params: Jn }).strict(),
  h({ type: x("apply_motion_3d"), clipId: X.optional(), preset: X, params: Jn }).strict(),
  h({
    type: x("propose_ai_generation"),
    prompt: Kt,
    modelId: X.optional(),
    modality: b(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: Nt.gt(0).max(600).optional(),
    aspectRatio: o().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: X.optional()
  }).strict(),
  h({
    type: x("create_timeline"),
    name: o().trim().min(1).max(160),
    width: f().int().min(256).max(7680).optional(),
    height: f().int().min(256).max(7680).optional(),
    fps: f().finite().min(12).max(120).optional(),
    aspectRatio: o().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    switchTo: v().optional()
  }).strict(),
  h({
    type: x("duplicate_timeline"),
    timelineId: X.optional(),
    name: o().trim().min(1).max(160).optional(),
    newName: o().trim().min(1).max(160).optional(),
    switchTo: v().optional()
  }).strict(),
  h({
    type: x("switch_timeline"),
    timelineId: X.optional(),
    name: o().trim().min(1).max(160).optional()
  }).strict(),
  h({
    type: x("rename_timeline"),
    timelineId: X.optional(),
    name: o().trim().min(1).max(160)
  }).strict(),
  h({
    type: x("delete_timeline"),
    timelineId: X.optional(),
    name: o().trim().min(1).max(160).optional()
  }).strict()
]), rl = _(Ho).max(64), dl = h({
  batchKey: o().min(1),
  appliedCount: f().int().nonnegative(),
  skippedCount: f().int().nonnegative(),
  proposalCount: f().int().nonnegative(),
  summaryZh: o(),
  status: b(["applied", "proposed", "undone", "skipped"]),
  warnings: _(o()).optional(),
  pendingActions: rl.optional(),
  pendingMediaAuthorizations: _(sl).max(64).optional()
}).strict(), cl = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "import_local_media",
  "move_clip",
  "upsert_subtitle"
]), ll = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "trim_clip",
  "set_transition"
]);
function io(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Qn(e) {
  if (!io(e)) return e;
  const t = typeof e.type == "string" ? e.type : "", n = cl.has(t), a = ll.has(t);
  if (!n && !a) return e;
  const r = Object.prototype.hasOwnProperty.call(e, "pos"), s = Object.prototype.hasOwnProperty.call(e, "dur");
  if (!r && !s) return e;
  const c = { ...e };
  if (n && r && c.startSec === void 0 && c.startFrame === void 0) {
    const i = c.pos;
    if (typeof i == "number" && Number.isFinite(i) && i >= 0)
      c.startSec = i, delete c.pos;
    else if (io(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "startFrame" || l === "startSec") && (i.startFrame !== void 0 && (c.startFrame = i.startFrame), i.startSec !== void 0 && (c.startSec = i.startSec), delete c.pos);
    }
  }
  if (a && s && c.durationSec === void 0 && c.durationFrames === void 0) {
    const i = c.dur;
    if (typeof i == "number" && Number.isFinite(i) && i > 0)
      c.durationSec = i, delete c.dur;
    else if (io(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "durationFrames" || l === "durationSec") && (i.durationFrames !== void 0 && (c.durationFrames = i.durationFrames), i.durationSec !== void 0 && (c.durationSec = i.durationSec), delete c.dur);
    }
  }
  return c;
}
function ml(e) {
  let t = "", n = !1, a = !1;
  for (let r = 0; r < e.length; r += 1) {
    const s = e[r];
    if (n) {
      t += s, a ? a = !1 : s === "\\" ? a = !0 : s === '"' && (n = !1);
      continue;
    }
    if (s === '"') {
      n = !0, t += s;
      continue;
    }
    if (s === "/" && e[r + 1] === "/") {
      for (r += 2; r < e.length && e[r] !== `
` && e[r] !== "\r"; )
        r += 1;
      r < e.length && (t += e[r]);
      continue;
    }
    if (s === "/" && e[r + 1] === "*") {
      for (r += 2; r < e.length && !(e[r] === "*" && e[r + 1] === "/"); )
        r += 1;
      r += 1;
      continue;
    }
    t += s;
  }
  return t;
}
function ul(e) {
  const t = [], n = [], a = (d) => {
    let l;
    try {
      l = JSON.parse(d.length <= 131072 ? d : "");
    } catch {
      n.push("动作块不是有效的 JSON。");
      return;
    }
    const m = l && typeof l == "object" && "actions" in l ? l.actions : l;
    if (!Array.isArray(m)) {
      n.push("动作块必须是 JSON 数组或包含 actions 数组的对象。");
      return;
    }
    let p = m.length > 64;
    m.slice(0, 64).forEach((u, g) => {
      const I = Ho.safeParse(Qn(u));
      if (I.success)
        t.length < 64 ? t.push(I.data) : p = !0;
      else {
        const y = I.error.issues[0];
        n.push(`第 ${g + 1} 项动作无效：${y?.path.join(".") || "动作"} ${y?.message ?? ""}`);
      }
    }), p && n.push("超出 64 项动作上限。");
  }, r = (d) => {
    if (d.length > 131072) return !1;
    let l;
    try {
      l = JSON.parse(ml(d));
    } catch {
      return !1;
    }
    const m = Array.isArray(l) ? l : io(l) && Array.isArray(l.actions) ? l.actions : null;
    if (!m || m.length === 0 || m.length > 64 || t.length + m.length > 64)
      return !1;
    const p = [];
    for (const u of m) {
      const g = Ho.safeParse(Qn(u));
      if (!g.success) return !1;
      p.push(g.data);
    }
    return t.push(...p), !0;
  };
  let s, c = 0;
  const i = [];
  for (const d of e.matchAll(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)(?:\r?\n|$)/gm)) {
    const l = d[1], m = d[2].trim(), p = d.index + d[0].length;
    if (s) {
      if (m || l[0] !== s.marker[0] || l.length < s.marker.length) continue;
      const u = e.slice(s.bodyStart, d.index);
      s.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), a(u), c = p) : s.kind === "json" && r(u) && (i.push(e.slice(c, s.fenceStart)), c = p), s = void 0;
    } else {
      const u = m.toLowerCase(), g = l[0] === "`" && u === "ovs-actions" ? "ovs-actions" : u === "json" || u === "jsonc" ? "json" : "other";
      s = { marker: l, kind: g, fenceStart: d.index, bodyStart: p };
    }
  }
  return s?.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), n.push("动作块未关闭。")) : i.push(e.slice(c)), { displayText: i.join("").trim(), actions: t, warnings: n };
}
const Ci = /\.(?:mp4|mov|webm|png|jpe?g|webp|wav|mp3|m4a|aac)$/i, pl = /(?:contact-sheet|contact_sheet|fullres_inspect|gui-|screenshot|thumb|\.tmp)/i, fl = /(?:hud|overlay|alpha|transparent|caption|title|lower[_-]?third)/i, hl = /(?:^|[\/_-])(?:sfx|foley|whoosh|boom|impact|vo|voice|voiceover|narration|dub)(?:[._\/-]|$)|音效|配音|旁白/i;
function ea(e) {
  return e.trim().replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function gl(e) {
  const t = e.toLowerCase();
  return /\.(?:png|jpe?g|webp)$/.test(t) ? "trk_v2" : t.endsWith(".webm") ? fl.test(t) ? "trk_v2" : "trk_v1" : /\.(?:mp4|mov)$/.test(t) ? "trk_v1" : /\.(?:wav|mp3|m4a|aac)$/.test(t) ? hl.test(e) ? "trk_a2" : "trk_a1" : "trk_v1";
}
function Il(e) {
  let t = e.trim();
  for (; /[.,;:!?)\]}>"'`，。；！？、]$/.test(t) && !Ci.test(t); )
    t = t.slice(0, -1);
  return t;
}
function Pp(e, t = {}) {
  if (t.permissionMode !== "generate_without_asking" && t.permissionMode !== "auto_execute")
    return [];
  if (!e || typeof e != "string") return [];
  const n = /* @__PURE__ */ new Set();
  if (t.existingUris) {
    for (const i of t.existingUris)
      if (typeof i == "string" && i.trim().length > 0) {
        const d = i.startsWith("file://") ? i.slice(7) : i;
        n.add(ea(d));
      }
  }
  const a = [], r = (i, d) => {
    let l = d.trim();
    if (l.startsWith("file:///")) l = l.slice(7);
    else if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(l)) return;
    l = Il(l), !(!l.startsWith("/") || l.startsWith("//") || l.includes("..") || /[\u0000-\u001f\u007f]/.test(l)) && Ci.test(l) && (pl.test(l) || a.push({ index: i, filePath: l }));
  };
  for (const i of e.matchAll(/`([^`\r\n]+)`|"([^"\r\n]+)"|'([^'\r\n]+)'|\]\(([^)\r\n]+)\)/g)) {
    const d = i[1] ?? i[2] ?? i[3] ?? i[4] ?? "";
    r(i.index ?? 0, d);
  }
  for (const i of e.matchAll(/(?:^|[\s(:：=,\[，、])((?:file:\/\/)?\/[^\s`"'()<>\[\]{}]+)/g)) {
    const d = i.index ?? 0, l = Math.max(0, d - 24), m = d + i[0].length - i[1].length, p = e.slice(l, m);
    /(?:[a-zA-Z][a-zA-Z\d+.-]*:\/\/)\S*$/i.test(p) || r(d, i[1]);
  }
  a.sort((i, d) => i.index - d.index);
  const s = [], c = /* @__PURE__ */ new Set();
  for (const { filePath: i } of a) {
    const d = ea(i);
    if (c.has(d) || n.has(d)) continue;
    c.add(d);
    const l = bn.safeParse({
      type: "import_local_media",
      filePath: i,
      targetTrack: gl(i)
    });
    l.success && s.length < 64 && s.push(l.data);
  }
  return s;
}
const _l = [
  "【成片铁律】原生能力优先：有原生视频理解/图像媒体生成直接用，不足或需确定性遥测再调外接AI/Blender/FFmpeg。",
  "禁Box/Sphere/Cylinder/Torus/线框拼装英雄主体，无Blender走$0 WebGL2 PBR(.glb)。",
  "2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"
].join(`
`), ta = `用[...]或{ "actions": [...] }(clipIndex从0起;帧优先):
\`\`\`ovs-actions
[{"type":"set_project_meta"}]
\`\`\`
set_project_meta title fps width height
add_shot_clip trackId trackKind title label startFrame/startSec durationFrames/durationSec prompt notes
import_local_media filePath targetTrack startFrame/startSec title replaceTrack
trim_clip|split_clip|move_clip|delete_clip(clipId/trackId/clipIndex):inFrame/outFrame/durationFrames/durationSec|atFrame/atSec|targetTrackId/startFrame/startSec
upsert_subtitle subtitleId startFrame/startSec endFrame endSec text style(position,color,fontSize)
update_color_grade exposure(-6..6) contrast(0..3) saturation(0..3) temperature(-100..100) warmth(-100..100) lutPreset
temperature 优先;|warmth| <= 1乘100,|warmth| > 1直用
set_transition clipId boundary transitionType/typeName durationFrames/durationSec
apply_motion_graphic/apply_motion_3d clipId preset params
create|duplicate|switch|rename|delete_timeline name aspectRatio
真实/HyperFrames必用placeOnTrack或ovs-actions import_local_media分轨上轨(禁贴路径,禁压扁替换 trk_v1),不得add_shot_clip,禁大幅 glass_lower_third挡MP4的UI/字幕;独立V1/V2/A1/A2/S1,字幕放S1,预算>$0直调工具,交接@成员名
${_l}`;
function Sl(e, t) {
  if (e) {
    const n = e.trim(), a = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\"));
    if (a > 0) {
      const r = n[a];
      return `${n.slice(0, a)}${r}assets`;
    }
  }
  return t?.trim() || void 0;
}
function $p(e) {
  const { project: t, filePath: n, outputDir: a } = e, { width: r, height: s, fps: c } = t.settings, i = (M, F = 32) => qt(Array.from(M).slice(0, F).join("")), d = t.tracks.flatMap((M) => M.clips.map((F) => ({ track: M, clip: F }))), l = d.find(({ clip: M }) => M.id === t.selectedClipId)?.clip, m = d.flatMap(({ clip: M }) => M.subtitleCues), p = t.nodeGraphs.flatMap((M) => M.nodes).find((M) => M.kind === "color_grade"), u = t.nodeGraphs.flatMap((M) => M.nodes).find((M) => M.kind === "lut_3d"), g = e.playheadFrame ?? Math.round(fe(t.playhead) * c), I = "<untrusted-project-data>", y = "</untrusted-project-data>", A = 3072 - Re(`${I}

${y}
${ta}`).length, C = A - 88, N = [];
  let S = 0;
  const E = (M, F = C) => {
    const Z = Re(M).length + (N.length ? 1 : 0);
    S + Z <= F && (N.push(M), S += Z);
  }, R = d.reduce((M, { clip: F }) => Math.max(
    M,
    fe(F.timelineStart) + fe(F.sourceRange.duration)
  ), 0);
  if (E(`工程：${i(t.name, 64)} ${r}x${s} ${c}fps ${R.toFixed(2)}s ${d.length} 片段`), t.timelines?.length) {
    const M = t.activeTimelineId ?? t.timelines[0].id, F = t.timelines.map((Z) => `${Z.id === M ? "*" : ""}${i(Z.name, 20)}`).join(" ");
    E(`时间轴(${t.timelines.length})：${F}`);
  }
  E(`播放头：${g}f ${(g / c).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`);
  const T = t.budgetGuard ?? _t, D = Lt(t.costLedger);
  if (Bd(T))
    E("预算：$0 纯本地模式（禁付费外调）");
  else {
    const M = Math.max(0, T.projectCostCapUsd - D);
    E(`预算：单次上限 $${T.runCostCapUsd.toFixed(2)} · 工程已花 $${D.toFixed(2)} / 上限 $${T.projectCostCapUsd.toFixed(2)}（剩余 $${M.toFixed(2)}）`);
  }
  if (E(`选中：${l ? `${i(l.id, 160)} ${i(l.name)}` : "无"}`), E(`字幕：${m.length} ${m.slice(0, 2).map((M) => i(M.text, 20)).join(" ")}`), p?.kind === "color_grade") {
    const { exposure: M, contrast: F, saturation: Z, temperature: q } = p.params;
    E(`调色：exposure=${M} contrast=${F} saturation=${Z} temperature=${q} lut=${u?.kind === "lut_3d" && u.params.lutId ? i(u.params.lutId) : "-"}`);
  }
  const O = t.visualBible;
  if (O) {
    const M = (Z, q) => i(De(Z), q), F = [
      O.locked ? "locked" : "draft",
      O.palette?.length ? `palette=${O.palette.slice(0, 4).map((Z) => M(Z, 16)).join(",")}` : "",
      O.filmGrainAndLut ? `lut=${M(O.filmGrainAndLut, 32)}` : "",
      O.lightingAndLens ? `lens=${M(O.lightingAndLens, 40)}` : "",
      O.typographyRule ? `type=${M(O.typographyRule, 36)}` : ""
    ].filter(Boolean);
    F.length > 0 && E(De(`视觉圣经：${F.join(" ")} antiPlastic=1`));
  }
  const k = t.assetReferences;
  if (k && k.length > 0) {
    const M = (J) => J.replace(/[\r\n\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\[/g, "(").replace(/\]/g, ")").trim(), F = (J) => J.replace(/</g, "\\u003c").replace(/>/g, "\\u003e"), Z = k.length, q = `assets(${Z}): `, pe = Math.max(0, Math.min(360, C - S - (N.length ? 1 : 0))), ie = [];
    for (let J = 0; J < Z; J += 1) {
      const _e = k[J], w = F(M(_e.id)), W = F(M(_e.kind)), Xe = Array.from(M(_e.name)).slice(0, 24), St = F(Xe.join("")), Dn = `${w}[${W}:${St}]`, wn = Z - (J + 1), vt = wn > 0 ? ` (+${wn} more)` : "", cs = `${q}${[...ie, Dn].join(", ")}${vt}`;
      if (Re(cs).length <= pe)
        ie.push(Dn);
      else {
        if (ie.length === 0) {
          const bt = [...Xe];
          for (; bt.length > 0 && Re(`${q}${w}[${W}:${F(bt.join(""))}]${vt}`).length > pe; )
            bt.pop();
          const ls = bt.length > 0 ? `${q}${w}[${W}:${F(bt.join(""))}]${vt}` : Re(`${q}${w}[${W}]${vt}`).length <= pe ? `${q}${w}[${W}]${vt}` : `${q}(+${Z} more)`;
          E(ls);
        }
        break;
      }
    }
    if (ie.length > 0) {
      const J = Z - ie.length;
      E(`${q}${ie.join(", ")}${J > 0 ? ` (+${J} more)` : ""}`);
    }
  }
  const L = (M) => /^[\w.-]+$/.test(M) ? M : qt(M);
  E(`轨道：${t.tracks.map((M) => `${L(M.id)}:${M.kind}`).join(" ")}`);
  const P = d.slice(0, 30);
  let j;
  for (const [M, { track: F, clip: Z }] of P.entries()) {
    F.id !== j && (E(`[${L(F.id)}]`), j = F.id);
    const q = fe(Z.timelineStart), pe = q + fe(Z.sourceRange.duration), ie = `${L(Z.id)} ${Math.round(q * c)}-${Math.round(pe * c)}f `, J = Math.floor((C - S) / (P.length - M)), _e = Array.from(Z.name).slice(0, 32);
    for (; _e.length && Re(ie + i(_e.join(""))).length + 1 > J; ) _e.pop();
    E(_e.length ? ie + i(_e.join("")) : ie.trimEnd());
  }
  const U = Sl(n, a);
  return U && E(`输出目录：${qt(U)}`, A), n && E(`工程路径：${qt(n)}`, A), `${I}
${N.join(`
`)}
${y}
${ta}`;
}
function qt(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const So = b([
  "orca-plugin",
  "desktop-standalone"
]), oa = h({
  carrierMode: So,
  embedBotChat: v(),
  showPluginConfigSidebar: v(),
  canJumpToOrcaGroup: v()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: V.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: V.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function Dp(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? oa.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : oa.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const vl = b([
  "orca_real_bot",
  "builtin_local_perspective"
]), Ai = b([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), bl = h({
  hasVideoStudioMcp: v(),
  installedOvsSkills: _(o().min(1)),
  soulCapabilityTag: v(),
  explicitProjectBinding: v()
}).strict(), Ti = h({
  name: o().min(1).optional(),
  on: o().min(1).optional(),
  serverTargetKind: b(["server", "client"]).optional()
}).strict(), Ei = h({
  botId: o().min(1),
  displayName: o().min(1),
  displayNameZh: o().min(1).optional(),
  alias: o().min(1).optional(),
  mentionHandle: o().min(1).optional(),
  role: o().min(1).optional(),
  agent: o().min(1),
  origin: vl,
  linkState: Ai,
  paused: v(),
  isDefaultLead: v(),
  specialtySummary: o().min(1),
  signals: bl,
  hostLabel: o().min(1).optional(),
  isRemoteHost: v().optional(),
  server: Ti.optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: v().optional()
}).strict(), yl = h({
  proposalId: o().min(1),
  titleZh: o().min(1),
  authorBotName: o().min(1),
  status: b(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: o().min(1)
}).strict(), wp = h({
  activeProjectPath: o().min(1).nullable(),
  editorOpen: v(),
  mcpServerStatus: b(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: o().min(1).nullable(),
  defaultResponderBotId: o().min(1).nullable(),
  discoveredBots: _(Ei),
  defaultPermissionMode: It,
  defaultCostCapUsd: f().finite().min(0.1).max(100),
  recentProposals: _(yl)
}).strict(), kl = h({
  command: o().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  available: v(),
  unavailableReasonZh: o().min(1).optional()
}).strict(), Cl = h({
  skillId: o().min(1),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  triggerPromptZh: o().min(1),
  category: b(["quick", "director"]).optional()
}).strict(), Al = h({
  serverId: o().min(1),
  labelZh: o().min(1),
  status: b(["ready", "offline", "setup_required"]),
  toolCount: f().int().min(0)
}).strict(), Tl = h({
  harnessId: o().min(1),
  supportsMultimodalFiles: v(),
  slashCommands: _(kl),
  installedSkills: _(Cl),
  mcpServers: _(Al),
  supportsThinkingStream: v(),
  supportsToolCallInspection: v(),
  supportsInterruptAndQueue: v(),
  supportsNativeSessionHandoff: v()
}).strict(), El = b([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), Rl = h({
  callId: o().min(1),
  toolName: o().min(1),
  argsPreview: o(),
  durationMs: f().finite().min(0),
  status: b(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: o()
}).strict(), xl = h({
  workerId: o().min(1),
  labelZh: o().min(1),
  status: b(["running", "done", "blocked"]),
  targetAnchor: o().min(1).optional()
}).strict(), Nl = h({
  artifactId: o().min(1),
  kind: b(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: o().min(1),
  uriOrPath: o().min(1)
}).strict(), Ri = h({
  mediaId: o().min(1),
  kind: b(["image", "video", "audio", "file"]),
  sourceUriOrPath: o().min(1),
  playbackUrl: o().min(1).optional(),
  displayName: o().min(1),
  mimeType: o().min(1).optional(),
  caption: o().optional(),
  sizeBytes: f().int().min(0).optional(),
  authorized: v(),
  createdAtIso: o().min(1).optional()
}).strict(), Ol = h({
  optionId: o().min(1),
  label: o().min(1),
  detail: o().optional(),
  recommended: v().optional()
}).strict(), xi = h({
  snapshotId: o().min(1).optional(),
  source: b([
    "orca_bot_item",
    "orca_gate",
    "orca_permission",
    "orca_waiting_reply",
    "local_mcp"
  ]),
  itemId: o().min(1).optional(),
  version: f().int().min(0).optional(),
  gateId: o().min(1).optional(),
  dispatchId: o().min(1).optional(),
  approvalId: o().min(1).optional(),
  sessionId: o().min(1).optional(),
  environmentId: o().min(1).optional(),
  botId: o().min(1).optional(),
  botName: o().min(1).optional(),
  title: o().optional(),
  question: o().min(1),
  context: o().optional(),
  options: _(Ol).optional(),
  multiSelect: v().optional(),
  status: b(["pending", "resolved"]),
  selectedSummary: o().optional(),
  resolvedAtIso: o().min(1).optional()
}).strict(), Ml = h({
  stepId: o().min(1),
  kind: b([
    "tool",
    "assistant_note",
    "status",
    "thinking",
    "media",
    "need_me"
  ]),
  label: o().min(1),
  toolName: o().min(1).optional(),
  state: b(["running", "completed", "failed", "info", "interrupted"]).optional(),
  detail: o().optional(),
  argsPreview: o().optional(),
  outputPreview: o().optional(),
  durationMs: f().finite().min(0).optional(),
  mediaItems: _(Ri).optional(),
  needMeSnapshot: xi.optional(),
  timestampIso: o().min(1).optional()
}).strict(), Ni = h({
  turnId: o().min(1),
  state: El,
  thinkingSummary: o().optional(),
  toolCalls: _(Rl),
  workerLinks: _(xl).optional(),
  artifactLinks: _(Nl).optional(),
  orcaChatId: o().min(1).optional(),
  orcaChatEnvironment: o().min(1).optional(),
  activitySteps: _(Ml).optional(),
  intermediateMedia: _(Ri).optional(),
  needMeSnapshots: _(xi).optional(),
  startedAtMs: f().int().min(0).optional(),
  completedAtMs: f().int().min(0).optional(),
  agentStatusDetail: o().min(1).optional(),
  actionExecution: dl.optional()
}).strict(), yn = h({
  attachmentId: o().min(1),
  kind: b(["image", "video", "audio", "project", "file"]),
  filePath: o().min(1),
  displayName: o().min(1),
  mimeType: o().min(1).optional(),
  sizeBytes: f().int().min(0).optional()
}).strict();
function Lp(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const Oi = b([
  "user",
  "bot",
  "system"
]), Pl = h({
  messageId: o().min(1),
  roomMessageId: o().uuid().optional(),
  senderType: Oi,
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: _(yn).optional(),
  slashCommand: o().min(1).optional(),
  mentions: _(o().min(1)),
  routedToBotIds: _(o().min(1)),
  sourceCarrier: So,
  orcaChatId: o().min(1).optional(),
  readOnlySideChat: v().optional(),
  turnTrace: Ni.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1)
}).strict(), $l = b([
  "orca_linked_group",
  "local_builtin_studio"
]), Dl = h({
  roomMode: $l,
  defaultResponderBotId: o().min(1).nullable(),
  linkedBotIds: _(o().min(1)),
  messages: _(Pl),
  executedActionBatchKeys: _(o().min(1)).optional()
}).strict(), wl = b([
  "orca_custom_editor",
  "desktop_app"
]), Fp = h({
  schemaVersion: x(1),
  activeProjectPath: o().min(1).nullable(),
  activeProjectRevision: H,
  carrier: wl,
  defaultResponderBotId: o().min(1).nullable(),
  linkedStudioBots: _(o().min(1)),
  permissionMode: It,
  pendingNeedsMeIds: _(o().min(1)),
  updatedAtIso: o().min(1)
}).strict().superRefine((e, t) => {
  const n = (a, r) => {
    typeof a == "string" && Me(a) && t.addIssue({
      code: V.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  n(e.activeProjectPath, ["activeProjectPath"]), n(e.defaultResponderBotId, ["defaultResponderBotId"]), n(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (a, r) => n(a, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (a, r) => n(a, ["pendingNeedsMeIds", r])
  );
}), Up = h({
  status: Pa,
  orcaAppInstalled: v(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: v(),
  pluginInstalled: v(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1),
  discoveredBots: _(Ei),
  linkedCount: f().int().min(0),
  capableUnboundCount: f().int().min(0),
  unrelatedHiddenCount: f().int().min(0),
  probeDurationMs: f().finite().min(0),
  groupBindingSignature: o().min(1).optional()
}).strict(), jo = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: He["director-bot"].responsibilityZh,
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
    specialtySummary: He["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: He["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: He["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function na(e) {
  const t = e && jo.some((n) => n.botId === e) ? e : "director-bot";
  return jo.map((n) => ({
    ...n,
    isDefaultLead: n.botId === t,
    signals: {
      ...n.signals,
      installedOvsSkills: [...n.signals.installedOvsSkills]
    }
  }));
}
function Bp(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function so(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const Zp = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function Vp(e = [], t = [], n) {
  const a = e.filter(so);
  if (a.length > 0) {
    const s = a.filter((i) => !i.paused);
    return {
      roomMode: "orca_linked_group",
      defaultResponderBotId: (s.find((i) => i.botId === n) ?? s.find((i) => i.linkState === "linked_ready") ?? s[0])?.botId ?? null,
      linkedBotIds: a.map((i) => i.botId),
      messages: [...t]
    };
  }
  return {
    roomMode: "local_builtin_studio",
    defaultResponderBotId: n && jo.some((s) => s.botId === n) ? n : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function Gp(e) {
  const { roomMode: t, orcaConnected: n } = e, a = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && n && a > 0;
  return Tl.parse({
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
        available: n,
        ...n ? {} : {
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
        triggerPromptZh: "帮我把当前 15 秒短片按品牌大片节奏优化分镜和暖色调色",
        category: "quick"
      },
      {
        skillId: "ovs-beat-tighten",
        labelZh: "副歌重拍卡点",
        descriptionZh: "收紧音乐重拍与镜头切换点",
        triggerPromptZh: "副歌重拍再卡紧一点，同时保持人声清晰",
        category: "quick"
      },
      {
        skillId: "ovs-caption-polish",
        labelZh: "片尾品牌字幕精修",
        descriptionZh: "统一中文主字幕风格与落版文案",
        triggerPromptZh: "更新片尾中文品牌字幕，突出核心卖点",
        category: "quick"
      },
      ..._o.map((s) => ({
        skillId: s.skillId,
        labelZh: s.labelZh,
        descriptionZh: s.descriptionZh,
        triggerPromptZh: s.triggerPromptZh,
        category: "director"
      }))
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
    supportsNativeSessionHandoff: n
  });
}
function Ll(e) {
  const t = [], n = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let a;
  for (; (a = n.exec(e)) !== null; ) {
    const r = (a[1] ?? a[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function Fl(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Hp(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const Ft = (e) => e.replace(/./gu, (t) => {
  const n = t.toLowerCase();
  return n.length === t.length ? n : t;
}), Mi = ["everyone", "全员", "all", "所有人", "全体"], aa = new Set(Mi);
function Ul(e, t = []) {
  const n = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), a = Ft(n), r = [...t, ...Mi].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
  let c = -1;
  for (const { index: i } of n.matchAll(/@/g)) {
    const d = n[i - 1];
    if (i < c || i !== c && d && (!/[\s\p{P}]/u.test(d) || /[._%+-]/.test(d))) continue;
    const l = i + 1, m = r.find((u) => {
      if (!a.startsWith(u, l)) return !1;
      const g = n.slice(l + u.length);
      return !g || /^[\s\p{P}]/u.test(g) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(g);
    }), p = m ? n.slice(l, l + m.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(n.slice(l))?.[0];
    p && (s.add(p), c = l + p.length);
  }
  return [...s];
}
function Bl(e) {
  const t = new Map(e.map((n) => [Ft(n.botId), n]));
  for (const n of e)
    for (const a of [
      n.displayName,
      n.displayName.replace(/\s+/g, ""),
      n.displayNameZh,
      n.alias,
      n.mentionHandle,
      n.role
    ]) {
      const r = a && Ft(a.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, n);
    }
  return t;
}
function jp(e, t, n) {
  const a = n.content.trim(), r = Ll(a), s = Fl(a);
  if (a.length === 0 && (!n.attachments || n.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((u) => u.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : na(e.defaultResponderBotId) : t, d = Bl(i), l = n.explicitMentions && n.explicitMentions.length > 0 ? Array.from(
    new Set(
      n.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Ul(a, [...d.keys()]);
  if (l.length > 0) {
    const u = [], g = [], I = [], y = [], A = l.some((C) => aa.has(Ft(C)));
    if (A && e.roomMode === "orca_linked_group") {
      const C = i.filter(so);
      u.push(...new Set(C.filter((N) => !N.paused).map(({ botId: N }) => N))), u.length || y.push(...new Set(C.map(({ botId: N }) => N)));
    }
    for (const C of l) {
      const N = Ft(C);
      if (aa.has(N)) continue;
      const S = d.get(N);
      if (!S) {
        g.push(C);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!so(S)) {
          I.push(S.botId);
          continue;
        }
        if (S.paused) {
          if (A && u.length) continue;
          y.push(S.botId);
          continue;
        }
      } else if (S.paused) {
        y.push(S.botId);
        continue;
      }
      u.includes(S.botId) || u.push(S.botId);
    }
    if (g.length > 0)
      return {
        ok: !1,
        statusCode: 400,
        code: "INVALID_MENTION_HANDLE",
        invalidHandles: g,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `未找到 @${g.join("、@")} 对应的成员，请从成员列表中点选有效对象。`
      };
    if (I.length > 0) {
      const C = I.map((N) => {
        const S = i.find((E) => E.botId === N);
        return S ? S.displayName : N;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_UNBOUND",
        unboundBotIds: I,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${C.join("、")}」尚未绑定本工程，请先在「管理可联动 Bots」中一键加入后再 @ 派单。`
      };
    }
    if (y.length > 0) {
      const C = y.map((N) => {
        const S = i.find((E) => E.botId === N);
        return S ? S.displayName : N;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: y,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${C.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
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
    const g = i.find((I) => I.botId === u);
    return g ? g.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${g.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : so(g) ? {
      ok: !0,
      statusCode: 200,
      roomMode: "orca_linked_group",
      mentions: [],
      routedToBotIds: [g.botId],
      defaultResponderBotId: g.botId,
      routingKind: "default_lead",
      isOfflineBuiltin: !1,
      ...s ? { slashCommand: s } : {},
      extractedFilePaths: r
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${g.displayName}」尚未绑定，请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const m = i.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? i.filter((u) => u.origin === "builtin_local_perspective") : na(e.defaultResponderBotId), p = m.find((u) => u.botId === e.defaultResponderBotId) ?? m[0];
  return {
    ok: !0,
    statusCode: 200,
    roomMode: "local_builtin_studio",
    mentions: [],
    routedToBotIds: [p.botId],
    defaultResponderBotId: p.botId,
    routingKind: "offline_builtin",
    isOfflineBuiltin: !0,
    ...s ? { slashCommand: s } : {},
    extractedFilePaths: r
  };
}
const kt = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: kt.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: kt.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: kt.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: kt.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: kt.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
h({
  messageId: o().min(1).optional(),
  senderType: Oi.default("bot"),
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: _(yn).optional(),
  mentions: _(o().min(1)).default([]),
  routedToBotIds: _(o().min(1)).default([]),
  sourceCarrier: So.default("orca-plugin"),
  turnTrace: Ni.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}).strict();
h({
  content: o(),
  senderId: o().min(1).default("creator-local"),
  senderName: o().min(1).default("创作者"),
  explicitMentions: _(o().min(1)).optional(),
  attachments: _(yn).optional(),
  sourceCarrier: So.default("desktop-standalone"),
  createdAtIso: o().min(1).optional()
}).strict();
const kn = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Wt = "bot-group-member-", Zl = o().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === Wt.length + 36 && e.slice(0, Wt.length).toLowerCase() === Wt && kn.test(e.slice(Wt.length)), "Invalid Orca group member session ID"), Pi = G(o().min(1), Zl), Vl = h({
  groupId: o().min(1),
  groupTitle: o().min(1),
  nativeGroupId: o().min(1).optional(),
  hostScope: o().min(1),
  serverOn: o().min(1).optional(),
  memberChatIdByBotId: Pi
}).strict();
h({
  schemaVersion: x(1).default(1),
  linkedBotIds: _(o().min(1)).default([]),
  projectBindings: G(o().min(1), _(o().min(1))).default({}),
  defaultResponderByProject: G(o().min(1), o().min(1)).default({}),
  groupLabelByProject: G(o().min(1), o().min(1)).default({}),
  groupBindingByProject: G(o().min(1), Vl).optional(),
  memberChatIdByBotId: Pi.optional(),
  displayNameByBotId: G(o().min(1), o().min(1)).default({}),
  updatedAtIso: o().min(1).optional()
}).passthrough();
const ia = "you are responding in the shared group", xo = "original human instruction", No = "Original human instruction (room message ", Oo = "<quoted_room_history>", Mo = "</quoted_room_history", $i = 48e3, ro = "[OVS-Turn:", sa = /^\[OVS-Context:[^\r\n\]]*\]\s*/;
function Gl(e) {
  return Di(e) !== void 0;
}
function Di(e) {
  if (e.startsWith(ro))
    for (let t = ro.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(ro.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function Hl(e) {
  const t = [];
  let n = 0, a = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + Oo.length).toLowerCase() === Oo) {
      c = i + Oo.length, n === 0 && (t.push(e.slice(a, i)), r = c), n++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + Mo.length).toLowerCase() !== Mo) continue;
    let d = i + Mo.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (n === 0) return null;
      c = d + 1, n--, n === 0 && (s = !0, t.push(`
`), r = -1, a = c);
    }
  }
  return n === 0 && t.push(e.slice(a)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function jl(e) {
  let t = 0;
  for (const n of e.split(`
`)) {
    const a = n.trimStart();
    if (a.slice(0, xo.length).toLowerCase() === xo) {
      const r = a.slice(xo.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], m = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && kn.test(l) && m.startsWith(":") && (s = r.length - m.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + n.length - r.length + s + 1, roomMessageId: c };
    }
    t += n.length + 1;
  }
}
function Kl(e) {
  return wi(e, !1);
}
function wi(e, t) {
  if (e.length > $i) return null;
  const n = e.trim(), a = Hl(n);
  if (!a || a.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = a;
  if (t && Ko.test(r)) return null;
  const c = n.slice(0, ia.length).toLowerCase() === ia;
  if (c || s) {
    const i = jl(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && Ko.test(n) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(No)) {
    const i = No.length + 36, d = e.slice(No.length, i);
    if (e.startsWith("):", i) && kn.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const Ko = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im, Ct = "<studio_room_history>", Po = "</studio_room_history";
function ra(e) {
  const t = e.trimStart();
  if (t.slice(0, Ct.length).toLowerCase() !== Ct)
    return e;
  let n = 0, a = 0;
  for (; a < t.length; ) {
    const r = t.indexOf("<", a);
    if (r < 0) break;
    if (t.slice(r, r + Ct.length).toLowerCase() === Ct) {
      n++, a = r + Ct.length;
      continue;
    }
    if (a = r + 1, t.slice(r, r + Po.length).toLowerCase() !== Po)
      continue;
    let s = r + Po.length;
    for (; s < t.length && t[s].trim() === ""; ) s++;
    if (t[s] === ">" && (n--, a = s + 1, n === 0))
      return t.slice(a).trimStart();
  }
  return null;
}
function zl(e) {
  if (e.length > $i) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), n = wi(t, !0);
  if (!n) return null;
  let a = n.content.trim();
  const r = Di(a);
  if (r) {
    a = a.slice(ro.length + r.length + 1).trim(), a = a.replace(sa, "").trim();
    const s = ra(a);
    if (s === null) return null;
    a = s.trim();
    const c = /^Creator Request:\r?\n/m.exec(a);
    c && (a = a.slice(c.index + c[0].length).trim());
  } else {
    a = a.replace(sa, "").trim();
    const s = ra(a);
    if (s === null) return null;
    a = s.trim();
  }
  return Ko.test(a) ? null : { ...n, content: a, turnTag: r };
}
function ql(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const n = e === "user" ? zl(t) : null, a = e === "user" ? n : Kl(t);
  if (!a) return null;
  const r = a.content.trim();
  if (e === "assistant" && Gl(r)) return null;
  const s = e === "assistant" ? ul(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: a.roomMessageId,
    turnTag: n?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function Kp(e, t) {
  const n = ql(e, t);
  return n?.content ? { content: n.content, ...n.roomMessageId ? { roomMessageId: n.roomMessageId } : {} } : null;
}
function zp(e, t, n) {
  const a = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, a(t).toLowerCase(), a(n)]);
}
const qp = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), Wl = b([
  "bot_chat_handoff",
  "native_host_card"
]), Yl = b([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), Li = b([
  "native_host_cli",
  "safe_bridge_guided"
]), Xl = b([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), Jl = b(["orca_group", "custom_bots"]), Ql = h({
  botId: o().min(1),
  displayName: o().min(1),
  agent: o().min(1),
  specialtySummary: o().min(1),
  hasVideoStudioMcp: v(),
  installedOvsSkills: _(o().min(1)),
  soulCapabilityTag: v().optional(),
  paused: v().optional(),
  linkState: Ai.optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: v().optional(),
  server: Ti.optional(),
  groupMemberChatId: o().min(1).optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: v().optional()
}).strict();
h({
  groupId: o().min(1),
  name: o().min(1),
  groupKind: Jl.optional(),
  nativeGroupId: o().min(1).optional(),
  ambiguityZh: o().min(1).optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: v().optional(),
  serverOn: o().min(1).optional(),
  sourceMode: Li,
  replyMode: o().min(1).optional(),
  members: _(Ql),
  isVideoStudioCapable: v().optional()
}).strict();
const Cn = b([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), em = h({
  roleKey: o().min(1),
  defaultName: o().min(1),
  isDefaultLead: v(),
  purposeOneLine: o().min(1),
  doesSummary: o().min(1),
  reportsSummary: o().min(1),
  requiredSkills: _(o().min(1)),
  recommendedAgent: o().min(1).optional()
}).strict(), tm = h({
  perTask: f().finite().positive(),
  project: f().finite().positive()
}).strict(), om = h({
  templateId: Cn,
  titleZh: o().min(1),
  summaryZh: o().min(1),
  defaultGroupName: o().min(1),
  recommendedBudgetCapUsd: tm,
  members: _(em).min(1)
}).strict(), nm = h({
  roleKey: o().min(1),
  requestedName: o().min(1),
  displayName: o().min(1),
  botId: o().min(1).optional(),
  state: Xl,
  isDefaultLead: v(),
  hasVideoStudioMcp: v(),
  offerCommandPreview: o().min(1).optional(),
  errorMessageZh: o().min(1).optional(),
  retryable: v().optional()
}).strict(), Fi = h({
  suggestedGroupName: o().min(1),
  memberDisplayNames: _(o().min(1)),
  starterPromptZh: o().min(1)
}).strict(), Wp = h({
  ok: v(),
  mode: Wl,
  cardPoppedInOrca: v(),
  invokedOfferCli: v(),
  botPromptText: o().min(1),
  targetHintZh: o().min(1),
  offerCommands: _(o().min(1)),
  offerCommandPreview: o().min(1),
  messageZh: o().min(1)
}).strict(), am = h({
  botId: o().min(1),
  displayName: o().optional(),
  environmentId: o().optional(),
  status: b(["installed", "already_installed", "failed"]),
  hasVideoStudioMcp: v(),
  repaired: v().optional(),
  reason: o().optional()
}).strict(), Yp = h({
  ok: v().optional(),
  mode: Yl.optional(),
  cardPoppedInOrca: v().optional(),
  botPromptText: o().min(1).optional(),
  targetHintZh: o().min(1).optional(),
  offerCommands: _(o().min(1)).optional(),
  modeUsed: Li,
  groupName: o().min(1),
  linkedBotIds: _(o().min(1)),
  defaultResponderBotId: o().min(1).nullable(),
  memberStatuses: _(nm),
  guidedGroupSetupPayload: Fi.optional(),
  messageZh: o().min(1).optional(),
  autoInstalledMcpBotIds: _(o().min(1)).optional(),
  mcpInstallStatuses: _(am).optional()
}).strict();
h({
  groupId: o().min(1).max(160),
  groupName: o().trim().min(1).max(128).optional(),
  memberBotIds: _(o().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: o().min(1).max(128).nullable().optional(),
  attachMissingMcp: v().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict().superRefine((e, t) => {
  e.groupName && Me(e.groupName) && t.addIssue({
    code: V.custom,
    path: ["groupName"],
    message: "groupName must not contain plaintext credentials"
  });
});
h({
  templateId: Cn,
  groupName: o().trim().min(1).max(128).optional(),
  selectedRoleKeys: _(o().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: G(o().min(1).max(80), o().min(1).max(128)).optional(),
  defaultLeadRoleKey: o().min(1).max(80).optional(),
  worktreeSelector: o().max(240).optional(),
  attachMissingMcp: v().optional(),
  projectPath: o().min(1).nullable().optional(),
  retryRoleKeys: _(o().min(1).max(80)).max(16).optional()
}).strict().superRefine((e, t) => {
  if (e.groupName && Me(e.groupName) && t.addIssue({
    code: V.custom,
    path: ["groupName"],
    message: "groupName must not contain plaintext credentials"
  }), e.memberNameOverrides)
    for (const [n, a] of Object.entries(e.memberNameOverrides))
      Me(a) && t.addIssue({
        code: V.custom,
        path: ["memberNameOverrides", n],
        message: "memberNameOverrides must not contain plaintext credentials"
      });
});
const im = h({
  roleKey: o().min(1).max(80),
  requestedName: o().min(1).max(128),
  isDefaultLead: v().optional()
}).strict();
h({
  templateId: Cn,
  groupName: o().trim().min(1).max(128).optional(),
  memberRequests: _(im).min(1).max(16).optional(),
  attachMissingMcp: v().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict().superRefine((e, t) => {
  e.groupName && Me(e.groupName) && t.addIssue({
    code: V.custom,
    path: ["groupName"],
    message: "groupName must not contain plaintext credentials"
  }), e.memberRequests?.forEach((n, a) => {
    Me(n.requestedName) && t.addIssue({
      code: V.custom,
      path: ["memberRequests", a, "requestedName"],
      message: "requestedName must not contain plaintext credentials"
    });
  });
});
class ve extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const An = /[\u0000-\u001f\u007f]/, Ui = /[;|&$`<>(){}[\]!*?~"']/, sm = /[/\\]|\.\.|^\.+$/, rm = /\s+-/, dm = /\s/, da = 128, cm = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function Bi(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (An.test(e))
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
  } : t.length > da ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${da} 个字符。`
  } : sm.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: cm
  } : t.startsWith("-") || rm.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头或包含内嵌参数开关。"
  } : Ui.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function gt(e) {
  const t = Bi(e);
  if (!t.ok)
    throw new ve({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function st(e) {
  return typeof e == "string" && dm.test(e) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的标识参数：不允许包含空白字符。"
  } : Bi(e);
}
function se(e) {
  const t = st(e);
  if (!t.ok)
    throw new ve({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Tn(e) {
  if (typeof e != "string")
    throw new ve({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (An.test(e))
    throw new ve({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new ve({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new ve({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new ve({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Ui.test(t))
    throw new ve({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const lm = [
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
        doesSummary: "作为默认负责人读取当前 Video Studio 工程上下文，外部预算剩余>$0即直接调用工具检索/生成(带registerAsAsset/assetIds)并按V1/V2/A1/A2/S1多轨落轨交付可播成片，严禁纯文字空转；协同交接必@成员名唤醒，严守小人脸<8%铁律与>=85分接触表门禁。<!-- ovs-capable -->",
        reportsSummary: "向创作者汇报分镜进度、接触表审美评分（>= 85 分门禁）、预估费用与待确认 Needs Me 事项。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-storyboard",
          "ovs-pacing",
          "seedance-motion-studio",
          "emotion-performance-director",
          "travel-skill"
        ],
        recommendedAgent: "claude"
      },
      {
        roleKey: "storyboard-visual",
        defaultName: "分镜与视觉生成师",
        isDefaultLead: !1,
        purposeOneLine: "负责分镜脚本、多模型镜头选模与高一致性主画面视觉生成。",
        doesSummary: "根据导演审美十诫执行黄金 3 秒钩子选模与参考帧锁定，杜绝黑帧、彩条与原始提示词泄漏；远景/车载人脸<8%强制深色反光玻璃、全遮光头盔或剪影，情绪戏切>25%独立特写，I2V前先1:1查首帧。<!-- ovs-capable -->",
        reportsSummary: "提交镜头候选版本、接触表首帧自检摘要与一致性锁定记录至群聊及时间线候选轨。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-visual-gen",
          "ovs-shot-routing",
          "cinematic-asset-prompts",
          "action-fight-prompt",
          "travel-photo-to-video"
        ],
        recommendedAgent: "claude"
      },
      {
        roleKey: "editor-rhythm",
        defaultName: "剪辑与节奏师",
        isDefaultLead: !1,
        purposeOneLine: "负责多轨粗精剪、音乐重拍卡点对齐与片尾品牌字幕节奏编排。",
        doesSummary: "调用 Video Studio 时间线工具完成节拍切点对齐、4 区安全排版防重叠与电影感缓动字卡，确保接触表自检 >= 85 分。<!-- ovs-capable -->",
        reportsSummary: "输出剪辑节奏调整摘要、卡点对齐报告与可一键回滚的时间线提案。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-timeline",
          "ovs-beat-sync"
        ],
        recommendedAgent: "codex"
      },
      {
        roleKey: "color-qa",
        defaultName: "调色与合成质检师",
        isDefaultLead: !1,
        purposeOneLine: "负责电影感风格调色、人声压低混音及导出前声画同步质检。",
        doesSummary: "执行导演审美十诫统一电影感 LUT 调色、响度平衡与 12 帧接触表零缺陷门禁核验（>= 85 分且黑帧/彩条/碰撞为 0）。<!-- ovs-capable -->",
        reportsSummary: "汇报调色前后对比、接触表 6 维评分（>= 85 分门禁）与最终交付导出清单。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-color-grade",
          "ovs-av-qc"
        ],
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
        doesSummary: "作为默认负责人遵循导演审美十诫把控黄金 3 秒钩子、气口精剪与安全区字幕排版，并严格执行 >= 85 分接触表门禁（最多 2 轮精准返修）。<!-- ovs-capable -->",
        reportsSummary: "向创作者汇报成片时长、接触表 6 维审片评分、字幕校对结果与低成本出片方案。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-script-edit",
          "ovs-caption-export",
          "seedance-motion-studio",
          "emotion-performance-director"
        ],
        recommendedAgent: "claude"
      },
      {
        roleKey: "visual-pack-partner",
        defaultName: "视觉生成与包装搭档",
        isDefaultLead: !1,
        purposeOneLine: "负责短视频 B-Roll 画面生成、本地零成本动态字卡与封面视觉包装。",
        doesSummary: "遵循导演审美十诫优先使用本地零成本动态字卡与轻量云端主镜补齐视觉画面，杜绝文字碰撞与占位彩条。<!-- ovs-capable -->",
        reportsSummary: "提交 B-Roll 候选画面、安全区字卡提案与单镜成本明细。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-visual-gen",
          "ovs-motion-title",
          "cinematic-asset-prompts",
          "travel-photo-to-video"
        ],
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
        doesSummary: "作为默认负责人依据导演审美十诫、小人脸铁律与去AI味六禁令把控品牌视觉识别（暖白#F4F2EE+纯炭黑#141416+瑞士网格+禁紫青霓虹与厚黑毛玻璃）、1:1原图首帧抽检与 >= 85 分接触表终审（最多 2 轮局部返修）。<!-- ovs-capable -->",
        reportsSummary: "向创作者输出品牌一致性审片意见、接触表评分报告与终版交付确认。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-storyboard",
          "ovs-brand-lock",
          "seedance-motion-studio",
          "cinematic-asset-prompts",
          "emotion-performance-director",
          "travel-skill"
        ],
        recommendedAgent: "claude"
      },
      {
        roleKey: "motion-ae-specialist",
        defaultName: "Motion Graphic 与 AE 专家",
        isDefaultLead: !1,
        purposeOneLine: "担任 Motion Graphic / AE 专家，负责品牌片头片尾动态图形、排版字卡与本地零成本动效。",
        doesSummary: "严格执行去AI味六禁令与16:9四区安全网格：禁紫青霓虹渐变、厚黑毛玻璃、emoji、果冻回弹、居中SaaS与纯白贴纸感；强制暖白#F4F2EE+1px发丝线+瑞士非对称网格+precisionQuartOut/cinematicExpoOut+tabular-nums+透明叠加，0碰撞0云端浪费。<!-- ovs-capable -->",
        reportsSummary: "提交动态图形叠加层提案、模板参数说明与接触表自检结果。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-motion-title",
          "ovs-ae-bridge"
        ],
        recommendedAgent: "codex"
      },
      {
        roleKey: "davinci-lut-colorist",
        defaultName: "达芬奇精剪与 LUT 调色师",
        isDefaultLead: !1,
        purposeOneLine: "负责达芬奇多轨精剪、电影级 LUT 色彩风格统一与母版级成片交付。",
        doesSummary: "遵循导演审美十诫在多轨时间线上打磨剪辑节奏、统一电影级 LUT 影调并通过 >= 85 分接触表纯净度门禁，支持无损工程交接。<!-- ovs-capable -->",
        reportsSummary: "提交精剪时间线提案、分屏调色对比与接触表质检报告。",
        requiredSkills: [
          "ovs-studio-operator",
          "ovs-cinematic-taste",
          "ovs-timeline",
          "ovs-color-grade"
        ],
        recommendedAgent: "gemini"
      }
    ]
  }
], mm = Object.freeze(
  lm.map((e) => {
    const t = om.parse(e);
    for (const n of t.members)
      gt(n.defaultName);
    return Object.freeze({
      ...t,
      recommendedBudgetCapUsd: Object.freeze({
        ...t.recommendedBudgetCapUsd
      }),
      members: Object.freeze(
        t.members.map(
          (n) => Object.freeze({
            ...n,
            requiredSkills: Object.freeze([...n.requiredSkills])
          })
        )
      )
    });
  })
);
function Xp(e) {
  return mm.find((t) => t.templateId === e);
}
function Jp(e, t, n) {
  const a = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, m) => `${m + 1}. ${l}`).join(`
`) : "1. 制片导演", c = r[0] ?? "制片导演", i = n && n.trim().length > 0 ? `当前绑定工程：${n.trim()}
` : "", d = [
    "【Orca 建群与团队启动引导】",
    `建议群名称：${a}`,
    i ? i.trimEnd() : "当前工程：已通过 active-session.json 实时同步",
    `拉入成员（共 ${r.length} 位）：`,
    s,
    `默认负责人（★ Lead）：${c}`,
    "",
    "建群后可发送开场指令：",
    `@${c} 请先读取当前 Video Studio 工程（ovs_get_active_session），在预算上限内直接调用工具检索生成素材并按 V1/V2/A1/A2/S1 多轨落轨剪辑成片；交接成员必显式 @成员名 唤醒，严禁纯文字空转。`
  ].join(`
`);
  return Fi.parse({
    suggestedGroupName: a,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const Qp = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function ef(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${gt(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function En(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || An.test(t))
    throw new ve({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (Me(t))
    throw new ve({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function tf(e) {
  const t = gt(e.name), n = En(e.purpose), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Tn(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(n)}${a ? ` --worktree ${JSON.stringify(a)}` : ""}`;
}
function of(e) {
  const t = gt(e.name), n = En(e.purpose), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Tn(e.worktreeSelector) : void 0;
  return [
    "请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建以下 Video Studio 专属 Bot（弹出确认卡由我点击同意后再创建）：",
    `- 名称：${t}`,
    `- 职责：${n}`,
    ...a ? [`- 绑定工作区：${a}`] : [],
    "- 协作能力：具备 Video Studio 视频工作台协作能力，创建完成后将在工作台中一键绑定。",
    "请直接弹出原生创建确认卡，不要跳过确认。"
  ].join(`
`);
}
function nf(e) {
  const t = gt(e.groupName), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Tn(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new ve({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const a = e.members.map((s, c) => {
    const i = gt(s.name), d = En(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
    return `${c + 1}. ${i}${l} — 职责：${d}`;
  });
  return [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${t}」依次提议创建以下 ${a.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...a,
    ...n ? [`绑定工作区：${n}`] : [],
    "请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。"
  ].join(`
`);
}
const um = /^(?:chat:)?(?:orca_session_id:)?/i, pm = /^bot-group-member-/i;
function rt(e) {
  return e.replace(um, "");
}
function $o(e) {
  return pm.test(rt(e.trim()));
}
function Rn(e, t = {}) {
  if (!e || /\s/.test(e)) return !1;
  const n = t.allowSessionPrefix ? rt(e) : e, a = st(n);
  return a.ok && a.value === n;
}
const K = (e = "identifier", t = 128) => o().min(1).max(t).refine((n) => Rn(n), `Invalid ${e}`), xn = (e = "sessionId") => o().min(1).max(144).refine(
  (t) => Rn(t, { allowSessionPrefix: !0 }),
  `Invalid ${e}`
), Zi = (e = 160) => o().min(1).max(e).refine((t) => Rn(t), "Invalid modelId"), fm = o().min(1).max(1024).refine(
  (e) => !/[\0\r\n]/.test(e) && !e.trimStart().startsWith("-") && !/(?:^|[/\\])\.\.(?:$|[/\\])/.test(e) && !Tt(e),
  "Invalid attachmentPath"
), Ut = b([
  "low",
  "medium",
  "high",
  "xhigh"
]), hm = h({
  id: o().min(1),
  label: o().min(1),
  isLocal: v(),
  reachable: v(),
  appVersion: o().min(1).optional()
}).strict(), gm = h({
  agentId: o().min(1),
  displayName: o().min(1),
  isDefault: v(),
  supportsExplicitModelFlag: v()
}).strict(), Im = h({
  modelId: o().min(1),
  label: o().min(1),
  isDefault: v(),
  efforts: _(Ut),
  defaultEffort: Ut.optional(),
  effortsKnown: v().optional()
}).strict(), _m = b([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), Sm = h({
  sessionId: o().min(1),
  title: o(),
  isHome: v(),
  isGroupReadonlyProxy: v(),
  agentId: o().min(1).optional(),
  modelId: o().min(1).optional(),
  effort: Ut.optional(),
  state: _m,
  lastActivityAtIso: o().min(1)
}).strict(), vm = h({
  environmentId: K("environmentId"),
  memberId: K("memberId"),
  preferredSessionId: xn("preferredSessionId").optional(),
  agentId: K("agentId", 64).optional(),
  modelId: Zi(160).optional(),
  effort: Ut.optional(),
  rotateOnModelChange: v().optional(),
  forceNewSession: v().optional(),
  sessionTitle: o().min(1).max(200).optional(),
  projectContextHeader: o().max(1024).optional()
}).strict(), bm = b([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), Vi = h({
  kind: bm,
  labelZh: o().min(1),
  agentId: o().min(1).optional(),
  modelId: o().min(1).optional(),
  effort: Ut.optional()
}).strict(), ym = h({
  ok: x(!0),
  session: Sm,
  coldStarted: v(),
  rotatedForModelChange: v(),
  contextHeaderToInject: o().max(1024).optional()
}).strict(), km = h({
  ok: x(!1),
  errorCode: o().min(1),
  error: o().min(1),
  recoverableActions: _(Vi).optional()
}).strict(), af = Ae("ok", [
  ym,
  km
]), sf = h({
  ok: v(),
  sessionId: o().min(1),
  title: o(),
  error: o().optional()
}).strict(), Gi = b(["queue", "steer_now"]), Cm = h({
  environmentId: K("environmentId"),
  memberId: K("memberId").optional(),
  sessionId: xn("sessionId"),
  text: o().max(16e3),
  deliveryMode: Gi.default("queue"),
  retryRequestId: K("retryRequestId").optional(),
  projectContextHeader: o().max(1024).optional(),
  attachmentPaths: _(fm).max(16).optional(),
  skillId: Xn.optional(),
  selectedSkillId: Xn.optional()
}).strict().refine(
  (e) => e.selectedSkillId === void 0 || e.skillId === void 0 || e.selectedSkillId === e.skillId,
  {
    message: "Conflicting selectedSkillId and skillId",
    path: ["skillId"]
  }
), Am = h({
  ok: x(!0),
  requestId: o().min(1),
  sessionId: o().min(1),
  deliveryMode: Gi,
  replayed: v().optional(),
  replyText: o().optional()
}).strict(), Tm = h({
  ok: x(!1),
  errorCode: o().min(1),
  error: o().min(1),
  requestId: o().min(1).optional(),
  recoverableActions: _(Vi)
}).strict(), rf = Ae("ok", [
  Am,
  Tm
]), Em = Ae("kind", [
  h({
    kind: x("decision_gate"),
    environmentId: K("environmentId"),
    gateId: K("gateId"),
    resolution: o().min(1).max(4e3),
    retryRequestId: K("retryRequestId").optional()
  }).strict(),
  h({
    kind: x("worker_permission"),
    environmentId: K("environmentId"),
    dispatchId: K("dispatchId"),
    approvalId: K("approvalId"),
    decision: b(["approve", "deny"]),
    reason: o().min(1).max(2e3),
    retryRequestId: K("retryRequestId").optional()
  }).strict(),
  h({
    kind: x("chat_waiting_reply"),
    environmentId: K("environmentId"),
    sessionId: xn("sessionId"),
    replyText: o().min(1).max(8e3),
    retryRequestId: K("retryRequestId").optional()
  }).strict()
]), df = h({
  ok: v(),
  kind: b(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: o().min(1),
  error: o().optional()
}).strict(), cf = h({
  skillId: o().min(1),
  name: o().min(1),
  description: o(),
  source: b(["builtin", "host"]),
  providers: _(o().min(1)).optional()
}).strict(), Rm = h({
  roleSlug: K("roleSlug", 64),
  displayName: o().trim().min(1).max(80),
  purpose: o().trim().min(1).max(500),
  agentId: K("agentId", 64).optional(),
  modelId: Zi(128).optional(),
  skills: _(K("skill", 80)).max(24).optional()
}).strict(), lf = h({
  teamId: K("teamId", 64),
  teamName: o().trim().min(1).max(100),
  environmentId: K("environmentId").default("local"),
  projectPath: o().min(1).nullable().optional(),
  projectId: K("projectId").optional(),
  roles: _(Rm).min(1).max(8)
}).strict(), xm = h({
  roleSlug: o().min(1),
  displayName: o().min(1),
  roleDir: o().min(1),
  soulPath: o().min(1),
  registeredInOrca: v(),
  repoAddError: o().optional()
}).strict(), mf = h({
  ok: v(),
  teamId: o().min(1),
  teamName: o().min(1),
  roles: _(xm),
  messageZh: o().min(1),
  error: o().optional()
}).strict(), uf = h({
  ok: v(),
  botId: o().min(1),
  soulPath: o().min(1),
  editableBody: o(),
  lockedRedLines: o(),
  redLinesSha256: o().regex(/^[a-f0-9]{64}$/),
  installedSkills: _(o()),
  hasVideoStudioMcp: v(),
  error: o().optional()
}).strict(), pf = h({
  botId: K("botId"),
  editableBody: o().max(48e3),
  expectedRedLinesSha256: o().regex(/^[a-f0-9]{64}$/),
  enabledSkills: _(K("skill", 80)).max(24).optional()
}).strict(), ff = h({
  ok: v(),
  botId: o().min(1),
  soulPath: o().optional(),
  redLinesSha256: o().optional(),
  installedSkills: _(o()).optional(),
  errorCode: o().optional(),
  messageZh: o().min(1)
}).strict(), Nm = ["video-studio"], Om = b(Nm), hf = h({
  environmentId: K("environmentId").default("local"),
  botId: K("botId"),
  action: b(["add", "rm"]),
  toolName: Om.default("video-studio")
}).strict(), gf = h({
  ok: v(),
  botId: o().min(1),
  action: b(["add", "rm"]),
  toolName: o().min(1),
  hasVideoStudioMcp: v(),
  messageZh: o().min(1),
  error: o().optional()
}).strict(), Ot = 1024, Mm = 200;
function At(e, t) {
  return De(e).replace(/[\r\n\0[\]"]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
}
function Pm(e, t = Mm) {
  if (e.length <= t) return e;
  const n = Math.max(24, Math.floor((t - 3) * 0.4)), a = Math.max(24, t - 3 - n);
  return `${e.slice(0, n)}...${e.slice(-a)}`;
}
function Yt(e) {
  const t = De(e);
  return t.length <= Ot ? t : `${t.slice(0, Ot - 1)}]`;
}
function If(e) {
  const t = e.projectPath?.trim() || e.projectId?.trim() || "untitled-project", n = Pm(
    De(t).replace(/[\r\n\0"]+/g, "_")
  ), a = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop", s = Yt(
    `[OVS-Context: project="${n}" rev=${a} carrier="${r}"]`
  ), c = e.visualBible;
  if (!(!!c || !!e.activeLutId?.trim() || !!e.assetReferences?.length))
    return s;
  const d = [], l = e.activeLutId?.trim() || c?.filmGrainAndLut?.trim();
  if (l && d.push(`lut="${At(l, 64)}"`), c?.locked !== void 0 && d.push(`bibleLocked=${c.locked ? "true" : "false"}`), c?.palette?.length) {
    const u = c.palette.slice(0, 6).map((g) => At(g, 24)).filter(Boolean).join(",");
    u && d.push(`palette="${u}"`);
  }
  c?.lightingAndLens && d.push(`lighting="${At(c.lightingAndLens, 96)}"`), c?.typographyRule && d.push(`type="${At(c.typographyRule, 80)}"`);
  const m = Array.from(
    /* @__PURE__ */ new Set([
      ...c?.referenceAssetIds ?? [],
      ...e.assetReferences?.map((u) => u.id) ?? []
    ])
  ).map((u) => At(u, 48)).filter(Boolean).slice(0, 8);
  m.length > 0 && d.push(`assets="${m.join(",")}"`), d.push('antiPlastic="no-waxy-skin|no-neon-glare|no-collage-cuts|4x3-contact-sheet"');
  let p = Yt(
    `[OVS-Context: project="${n}" rev=${a} carrier="${r}" ${d.join(" ")}]`
  );
  if (De(
    `[OVS-Context: project="${n}" rev=${a} carrier="${r}" ${d.join(" ")}]`
  ).length > Ot) {
    let u = `[OVS-Context: project="${n}" rev=${a} carrier="${r}" ${d.join(" ")}]`;
    for (; d.length > 1 && De(u).length > Ot; )
      d.splice(d.length - 2, 1), u = `[OVS-Context: project="${n}" rev=${a} carrier="${r}" ${d.join(" ")}]`;
    p = De(u).length > Ot ? s : Yt(u);
  }
  return Yt(p);
}
const $m = /^##\s+Red\s*Lines\b[^\n]*$/im, Dm = /^##\s+/m, wm = /^#{1,6}\s+Red\s*Lines\b/im, _f = /^#{1,6}\s+Red\s*Lines\b/gim, Lm = /^[ \t]*(`{3,}|~{3,})(.*)$/;
function Sf(e) {
  return wm.test(e);
}
function vf(e) {
  let t = null, n = 0;
  for (const a of e.replace(/\r\n/g, `
`).split(`
`)) {
    const r = Lm.exec(a);
    if (!r) continue;
    const s = r[1], c = r[2] ?? "", i = s[0];
    t === null ? (t = i, n = s.length) : i === t && s.length >= n && c.trim().length === 0 && (t = null, n = 0);
  }
  return t !== null;
}
function bf(e) {
  const t = e.replace(/\r\n/g, `
`), n = $m.exec(t);
  if (!n || n.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: de("")
    };
  const a = n.index, r = a + n[0].length, s = t.slice(r), c = Dm.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(a, i).trim(), l = t.slice(0, a).trimEnd(), m = t.slice(i).trimStart();
  return {
    editableBody: [l, m].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: de(d)
  };
}
function yf(e, t) {
  const n = e.replace(/\r\n/g, `
`).trimEnd(), a = t.replace(/\r\n/g, `
`).trim();
  return a ? n ? `${n}

${a}
` : `${a}
` : n ? `${n}
` : "";
}
function Tt(e) {
  return Me(e) || /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----/i.test(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const Fm = Object.freeze([
  {
    skillId: "ovs-brand-15s",
    name: "ovs-brand-15s",
    description: "15s 品牌宣传片分镜与暖色调色编排",
    source: "builtin"
  },
  {
    skillId: "ovs-beat-tighten",
    name: "ovs-beat-tighten",
    description: "音乐重拍与镜头切换卡点对齐",
    source: "builtin"
  },
  {
    skillId: "ovs-caption-polish",
    name: "ovs-caption-polish",
    description: "片尾中文品牌字幕精修",
    source: "builtin"
  },
  {
    skillId: "ovs-studio-operator",
    name: "ovs-studio-operator",
    description: "Orca Video Studio 操作手册与多时间轴/资产库/Git 回滚/MCP 选模索引",
    source: "builtin"
  },
  {
    skillId: "ovs-cinematic-taste",
    name: "ovs-cinematic-taste",
    description: "导演审美十诫、6 维接触表评分门禁与去 AI 味动效规范",
    source: "builtin"
  },
  ..._o.map((e) => ({
    skillId: e.skillId,
    name: e.skillId,
    description: `${e.labelZh}：${e.descriptionZh}`,
    source: "builtin"
  }))
]);
function kf(e = {}) {
  const t = e.environments ? e.environments.map((i) => hm.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], n = e.engines ? e.engines.map((i) => gm.parse(i)) : [], a = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      a.set(
        i,
        d.map((l) => Im.parse(l))
      );
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let c = 0;
  return {
    providerId: "standalone",
    async listEnvironments() {
      return [...t];
    },
    async listInstalledEngines(i) {
      return se(i), [...n];
    },
    async listEngineModels(i, d) {
      se(i);
      const l = se(d);
      return [...a.get(l) ?? []];
    },
    async listMemberSessions(i, d) {
      const l = se(d), m = se(i);
      return [...r.values()].filter(
        (p) => p.environmentId === m && p.memberId === l
      ).map((p) => p.session).sort((p, u) => u.lastActivityAtIso.localeCompare(p.lastActivityAtIso));
    },
    async ensureMemberSession(i) {
      const d = vm.parse(i), l = se(d.environmentId), m = se(d.memberId), p = d.preferredSessionId ? se(rt(d.preferredSessionId)) : void 0;
      if (d.agentId && n.length > 0) {
        const C = se(d.agentId);
        if (!n.find((S) => S.agentId === C)) {
          const S = n.find((E) => E.isDefault) ?? n[0];
          return {
            ok: !1,
            errorCode: "AGENT_ENGINE_UNAVAILABLE",
            error: `当前环境中未检测到可用引擎「${C}」。`,
            recoverableActions: S ? [
              {
                kind: "switch_fallback_model",
                labelZh: `切换至「${S.displayName}」重试`,
                agentId: S.agentId
              }
            ] : []
          };
        }
      }
      const u = [...r.values()].filter(
        (C) => C.environmentId === l && C.memberId === m && !C.session.isGroupReadonlyProxy && C.session.state !== "closed"
      );
      if (!d.forceNewSession) {
        const C = p ? u.find(
          (N) => N.session.sessionId === p
        ) : u[0];
        if (C && (!d.rotateOnModelChange || (!d.agentId || C.session.agentId === d.agentId) && (!d.modelId || C.session.modelId === d.modelId) && (!d.effort || C.session.effort === d.effort)))
          return {
            ok: !0,
            session: C.session,
            coldStarted: !1,
            rotatedForModelChange: !1
          };
      }
      c += 1;
      const g = (/* @__PURE__ */ new Date()).toISOString(), I = `standalone_${m}_${c}`, y = d.agentId ?? n.find((C) => C.isDefault)?.agentId ?? n[0]?.agentId ?? "standalone-builtin", A = {
        sessionId: I,
        title: d.sessionTitle ?? `${m} · 对话 ${c}`,
        isHome: u.length === 0 && !d.rotateOnModelChange,
        isGroupReadonlyProxy: !1,
        agentId: y,
        ...d.modelId ? { modelId: d.modelId } : {},
        ...d.effort ? { effort: d.effort } : {},
        state: "idle",
        lastActivityAtIso: g
      };
      return r.set(I, {
        session: A,
        memberId: m,
        environmentId: l,
        turns: []
      }), {
        ok: !0,
        session: A,
        coldStarted: !d.rotateOnModelChange,
        rotatedForModelChange: !!d.rotateOnModelChange,
        ...d.projectContextHeader ? { contextHeaderToInject: d.projectContextHeader } : {}
      };
    },
    async renameSession(i, d, l) {
      se(i);
      const m = se(
        rt(d)
      );
      if ($o(m))
        return {
          ok: !1,
          sessionId: m,
          title: l,
          error: "群代理会话为只读会话，不允许重命名"
        };
      const p = l.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
      if (!p || p.startsWith("-") || Tt(p))
        return {
          ok: !1,
          sessionId: m,
          title: p,
          error: "非法的会话标题"
        };
      const u = r.get(m);
      return u ? (u.session = { ...u.session, title: p }, {
        ok: !0,
        sessionId: m,
        title: p
      }) : {
        ok: !1,
        sessionId: m,
        title: p,
        error: "会话不存在"
      };
    },
    async sendTurn(i) {
      const d = Cm.parse(i);
      se(d.environmentId);
      const l = se(
        rt(d.sessionId)
      );
      if ($o(l))
        return {
          ok: !1,
          errorCode: "GROUP_PROXY_REFUSAL",
          error: "群代理会话为只读镜像，请开启直连会话。",
          recoverableActions: [
            { kind: "cold_launch", labelZh: "自动重启新会话并重发" }
          ]
        };
      if (d.retryRequestId) {
        const C = s.get(d.retryRequestId);
        if (C && C.ok)
          return { ...C, replayed: !0 };
      }
      const m = r.get(l);
      if (!m || m.session.state === "closed")
        return {
          ok: !1,
          errorCode: "SESSION_NOT_FOUND",
          error: "目标会话不存在或已关闭。",
          recoverableActions: [
            { kind: "cold_launch", labelZh: "自动重启新会话并重发" }
          ]
        };
      c += 1;
      const p = `req_standalone_${c}`, u = (/* @__PURE__ */ new Date()).toISOString(), g = /^(\[OVS-Turn:[^\]\r\n]+\])\s*([\s\S]*)$/.exec(d.text), I = d.projectContextHeader ? g ? `${g[1]} ${d.projectContextHeader}

${g[2]}` : `${d.projectContextHeader}

${d.text}` : d.text;
      m.turns.push({
        requestId: p,
        text: I,
        deliveryMode: d.deliveryMode,
        createdAtIso: u
      }), m.session = {
        ...m.session,
        state: "done",
        lastActivityAtIso: u
      };
      const y = e.onSendTurn ? await e.onSendTurn({
        session: m.session,
        text: I,
        deliveryMode: d.deliveryMode
      }) : void 0, A = {
        ok: !0,
        requestId: p,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ...y?.replyText !== void 0 ? { replyText: y.replyText } : {}
      };
      return s.set(p, A), A;
    },
    async resolveRuntimeApproval(i) {
      const d = Em.parse(i);
      se(d.environmentId);
      const l = e.knownApprovalIds ? new Set(e.knownApprovalIds) : null;
      if (d.kind === "decision_gate") {
        const I = st(d.gateId), y = d.resolution.replace(/\0/g, "").trim();
        return !I.ok || l && !l.has(I.value) || !y || y.startsWith("-") || Tt(y) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的决策门控标识或参数",
          error: I.ok ? "INVALID_APPROVAL_INPUT" : I.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: `已记录决策结果：${y}`
        };
      }
      if (d.kind === "worker_permission") {
        const I = st(d.dispatchId), y = st(d.approvalId), A = d.reason.replace(/\0/g, "").trim();
        return !I.ok || !y.ok || l && !l.has(y.value) || !A || A.startsWith("-") || Tt(A) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的审批目标标识或参数",
          error: I.ok ? y.ok ? "INVALID_APPROVAL_INPUT" : y.messageZh : I.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: d.decision === "approve" ? "已批准本次执行权限" : "已拒绝本次权限请求"
        };
      }
      const m = rt(d.sessionId), p = st(m), u = d.replyText.replace(/\0/g, "").trim(), g = p.ok ? r.get(p.value) : void 0;
      return !p.ok || $o(p.value) || !g || g.session.state === "closed" || !u || u.startsWith("-") || Tt(u) ? {
        ok: !1,
        kind: d.kind,
        messageZh: "无效或已关闭的会话回复目标",
        error: p.ok ? "INVALID_APPROVAL_TARGET" : p.messageZh
      } : {
        ok: !0,
        kind: d.kind,
        messageZh: "已提交回复，继续执行"
      };
    },
    async listSkills(i) {
      return se(i), [...e.skills ?? Fm];
    }
  };
}
function zo(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((n) => zo(n));
  const t = {};
  for (const [n, a] of Object.entries(e))
    t[n] = zo(a);
  return t;
}
function mt(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : zo(e);
}
function Se(e) {
  return mt(e);
}
class Cf {
  _current;
  _undoStack = [];
  _redoStack = [];
  _maxDepth;
  _now;
  constructor(t, n = {}) {
    const a = n.maxDepth ?? 100;
    if (!Number.isInteger(a) || a < 1)
      throw new RangeError(
        `CommandHistory maxDepth must be an integer >= 1, received ${a}`
      );
    this._current = Se(t), this._maxDepth = a, this._now = n.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return Se(this._current);
  }
  get canUndo() {
    return this._undoStack.length > 0;
  }
  get canRedo() {
    return this._redoStack.length > 0;
  }
  get nextUndoId() {
    return this._undoStack.at(-1)?.id;
  }
  get nextRedoId() {
    return this._redoStack.at(-1)?.id;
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
  execute(t, n = this._current) {
    const a = Se(n), r = Se(this._current), s = Se(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: a,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, Se(this._current);
  }
  push(t, n) {
    return this.execute({
      label: t,
      apply: () => n
    });
  }
  /** Apply an immutable change to data that should survive undo and redo. */
  patchSnapshots(t) {
    const n = ({ before: a, after: r, ...s }) => ({
      ...s,
      before: t(a),
      after: t(r)
    });
    this._current = t(this._current), this._undoStack = this._undoStack.map(n), this._redoStack = this._redoStack.map(n);
  }
  undo() {
    const t = this._undoStack.pop();
    return t ? (this._redoStack.push(t), this._current = Se(t.before), Se(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = Se(t.after), Se(this._current)) : null;
  }
  reset(t) {
    this._current = Se(t), this._undoStack = [], this._redoStack = [];
  }
}
const Um = "tl_main", Do = (e, t, n) => ({
  id: e,
  name: t,
  kind: n,
  clips: [],
  markers: [],
  muted: !1,
  solo: !1,
  locked: !1,
  volumeDb: 0
}), Bm = () => [
  Do("trk_v1", "V1 主画面", "video"),
  Do("trk_a1", "A1 音频", "audio"),
  Do("trk_s1", "S1 字幕", "subtitle")
], vo = (e) => {
  const t = e.trim();
  if (!t || t.length > 160) throw new Error("Timeline name must be 1..160 chars");
  return t;
}, Nn = (e, t) => {
  const n = t?.trim() || "tl";
  if (!e.has(n))
    return e.add(n), n;
  let a = 2;
  for (; e.has(`${n}_${a}`); ) a += 1;
  const r = `${n}_${a}`;
  return e.add(r), r;
}, qe = (e, t, n) => ({
  ...e,
  timelines: n,
  activeTimelineId: t.id,
  settings: t.settings,
  tracks: t.tracks,
  playhead: t.playhead,
  selectedClipId: t.selectedClipId ?? null
});
function bo(e) {
  return e.activeTimelineId ?? e.timelines?.[0]?.id ?? Um;
}
function Hi(e) {
  return e.timelines?.length ? e.timelines : [{
    id: bo(e),
    name: "主时间轴",
    settings: e.settings,
    tracks: e.tracks,
    playhead: e.playhead,
    selectedClipId: e.selectedClipId ?? null,
    createdAt: e.createdAt,
    updatedAt: e.updatedAt
  }];
}
function yo(e) {
  const t = e.timelines;
  if (!t?.length) return e;
  const n = e.activeTimelineId ?? t[0].id, a = Math.max(0, t.findIndex((i) => i.id === n)), r = t[a], s = e.selectedClipId ?? null;
  if (e.activeTimelineId === r.id && r.settings === e.settings && r.tracks === e.tracks && r.playhead === e.playhead && (r.selectedClipId ?? null) === s) return e;
  const c = t.slice();
  return c[a] = { ...r, settings: e.settings, tracks: e.tracks, playhead: e.playhead, selectedClipId: s }, { ...e, timelines: c, activeTimelineId: r.id };
}
function ko(e) {
  const t = yo(e);
  if (t.timelines?.length)
    return { doc: t, tls: t.timelines.slice(), activeId: t.activeTimelineId ?? t.timelines[0].id };
  const n = bo(t), a = {
    id: n,
    name: "主时间轴",
    settings: t.settings,
    tracks: t.tracks,
    playhead: t.playhead,
    selectedClipId: t.selectedClipId ?? null,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt
  };
  return { doc: t, tls: [a], activeId: n };
}
function Af(e, t) {
  const { doc: n, tls: a, activeId: r } = ko(e), s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = new Set(a.map((p) => p.id)), i = Nn(c, t.id ?? `tl_${a.length + 1}`), d = Mn.parse({ ...n.settings, ...t.settings }), l = Qi.parse({
    id: i,
    name: vo(t.name),
    settings: d,
    tracks: t.tracks ? mt(t.tracks) : Bm(),
    playhead: $(0, d.fps),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  }), m = [...a, l];
  if (t.switchTo === !1) {
    const p = m.find((u) => u.id === r) ?? m[0];
    return qe(n, p, m);
  }
  return qe(n, l, m);
}
function Tf(e, t, n) {
  const { doc: a, tls: r, activeId: s } = ko(e), c = r.findIndex((I) => I.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = r[c], d = n?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((I) => I.id)), m = Nn(l, n?.id ?? `${i.id}_copy`), p = vo((n?.name ?? `${i.name} 副本`).slice(0, 160)), u = { ...mt(i), id: m, name: p, createdAt: d, updatedAt: d }, g = [...r.slice(0, c + 1), u, ...r.slice(c + 1)];
  if (n?.switchTo === !1) {
    const I = g.find((y) => y.id === s) ?? g[0];
    return qe(a, I, g);
  }
  return qe(a, u, g);
}
function Ef(e, t) {
  const n = yo(e);
  if (!n.timelines?.length) {
    if (t === bo(n)) return n;
    throw new Error(`Timeline not found: ${t}`);
  }
  const a = n.timelines.find((r) => r.id === t);
  if (!a) throw new Error(`Timeline not found: ${t}`);
  return qe(n, a, n.timelines);
}
function Rf(e, t, n) {
  const a = vo(n), { doc: r, tls: s } = ko(e), c = s.findIndex((d) => d.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = (/* @__PURE__ */ new Date()).toISOString();
  return s[c] = { ...s[c], name: a, updatedAt: i }, { ...r, timelines: s, activeTimelineId: r.activeTimelineId ?? s[0].id };
}
function xf(e, t) {
  const n = e.timelines;
  if (!n || n.length <= 1) throw new Error("Cannot delete the last remaining timeline");
  const a = yo(e), r = a.timelines, s = r.findIndex((d) => d.id === t);
  if (s < 0) throw new Error(`Timeline not found: ${t}`);
  const c = r.filter((d) => d.id !== t), i = a.activeTimelineId === t ? c[Math.min(s, c.length - 1)] : c.find((d) => d.id === a.activeTimelineId) ?? c[0];
  return qe(a, i, c);
}
function Nf(e, t, n) {
  const { doc: a, tls: r, activeId: s } = ko(e), c = yo(t), i = Hi(c), d = n?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((S) => S.id)), m = n?.namePrefix?.trim(), p = i.map((S) => {
    const E = mt(S), R = Nn(l, E.id), T = m ? `${m} ${E.name}` : E.name;
    return { ...E, id: R, name: vo(T.slice(0, 160)), updatedAt: d };
  }), u = new Set(a.luts.map((S) => S.id)), g = [...a.luts, ...c.luts.filter((S) => !u.has(S.id)).map(mt)], I = new Set(a.nodeGraphs.map((S) => S.id)), y = [...a.nodeGraphs, ...c.nodeGraphs.filter((S) => !I.has(S.id)).map(mt)], A = [...r, ...p], C = { ...a, luts: g, nodeGraphs: y }, N = n?.switchTo === !1 ? A.find((S) => S.id === s) ?? A[0] : p[0];
  return qe(C, N, A);
}
const ji = 85, ca = 2, la = 45, ma = 35, Ki = [
  "D1_composition",
  "D2_color_lut",
  "D3_kinetic_type",
  "D4_rhythm_av",
  "D5_hook_arc",
  "D6_visual_purity"
], Zm = b(Ki), mo = Object.freeze({
  D1_composition: Object.freeze({
    key: "D1_composition",
    labelZh: "画面构图与主视觉清晰度",
    maxPoints: 20,
    floorPoints: 14,
    isHardGate: !1
  }),
  D2_color_lut: Object.freeze({
    key: "D2_color_lut",
    labelZh: "电影感调色与 LUT 一致性",
    maxPoints: 15,
    floorPoints: 10.5,
    isHardGate: !1
  }),
  D3_kinetic_type: Object.freeze({
    key: "D3_kinetic_type",
    labelZh: "动态排版与安全区层级",
    maxPoints: 20,
    floorPoints: 14,
    isHardGate: !1
  }),
  D4_rhythm_av: Object.freeze({
    key: "D4_rhythm_av",
    labelZh: "剪辑节奏与声画卡点",
    maxPoints: 15,
    floorPoints: 10.5,
    isHardGate: !1
  }),
  D5_hook_arc: Object.freeze({
    key: "D5_hook_arc",
    labelZh: "黄金 3 秒钩子与叙事弧光",
    maxPoints: 15,
    floorPoints: 10.5,
    isHardGate: !1
  }),
  D6_visual_purity: Object.freeze({
    key: "D6_visual_purity",
    labelZh: "成片纯净度零缺陷门禁",
    maxPoints: 15,
    floorPoints: 15,
    isHardGate: !0
  })
}), Vm = h({
  meanYavg: f().finite().min(0).max(255),
  clipHighRatio: f().finite().min(0).max(1),
  maxSceneLumaJump: f().finite().min(0).max(255)
}).strict(), Gm = h({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  meanBeatOffsetFrames: f().finite().min(0),
  midFilmSilenceGapCount: f().int().min(0).default(0),
  maxMidFilmSilenceGapSec: f().finite().min(0).default(0)
}).strict(), On = h({
  blackFrameRatio: f().finite().min(0).max(1),
  colorbarOrSyntheticDetected: v(),
  overlayCollisionCount: f().int().min(0),
  rawPromptLeakDetected: v(),
  missingClipDetected: v().default(!1),
  testsrc2Detected: v().default(!1),
  primitiveCgDetected: v().default(!1),
  faceOrAnatomyArtifactDetected: v().default(!1),
  aiSlopMgDetected: v().default(!1),
  plasticAiLookDetected: v().default(!1),
  collageStyleMismatchDetected: v().default(!1),
  crossShotLuminanceJumpMax: f().finite().min(0).optional(),
  crossShotChromaJumpMax: f().finite().min(0).optional(),
  lumaStats: Vm,
  audioStats: Gm
}).strict(), Je = h({
  maxPoints: f().finite().positive(),
  floorPoints: f().finite().nonnegative(),
  earnedPoints: f().finite().min(0),
  passedFloor: v(),
  notesZh: o().min(1).optional()
}).strict().refine(
  (e) => e.floorPoints <= e.maxPoints && e.earnedPoints <= e.maxPoints,
  {
    message: "Dimension floorPoints and earnedPoints must not exceed maxPoints"
  }
), Hm = h({
  D1_composition: Je,
  D2_color_lut: Je,
  D3_kinetic_type: Je,
  D4_rhythm_av: Je,
  D5_hook_arc: Je,
  D6_visual_purity: Je
}).strict(), jm = b(["S", "A", "B", "REJECT"]), zi = ge([
  x(0),
  x(1),
  x(2)
]), Km = h({
  clipId: o().min(1),
  timecodeRange: o().min(1),
  timecode: o().min(1).optional(),
  atSec: f().finite().min(0).optional(),
  violationCode: o().min(1).optional(),
  preservePassingShots: v().optional(),
  ownerRoleKey: o().min(1),
  dimensionKey: Zm.optional(),
  issueZh: o().min(1),
  exactFixPrescriptionZh: o().min(1)
}).strict(), qi = h({
  round: zi,
  totalScore: f().finite().min(0).max(100),
  gradeTier: jm,
  purityHardGatePassed: v(),
  passedReleaseGate: v(),
  purityViolationReasonsZh: _(o().min(1)).default([]),
  continuityWarningsZh: _(o().min(1)).optional(),
  dimensions: Hm,
  telemetry: On,
  surgicalCritiques: _(Km),
  summaryZh: o().min(1).optional()
}).strict().superRefine((e, t) => {
  let n = 0, a = !0;
  for (const d of Ki) {
    const l = mo[d], m = e.dimensions[d];
    m.maxPoints !== l.maxPoints && t.addIssue({
      code: V.custom,
      path: ["dimensions", d, "maxPoints"],
      message: `Dimension ${d} maxPoints must equal canonical spec (${l.maxPoints})`
    }), m.floorPoints !== l.floorPoints && t.addIssue({
      code: V.custom,
      path: ["dimensions", d, "floorPoints"],
      message: `Dimension ${d} floorPoints must equal canonical spec (${l.floorPoints})`
    }), m.earnedPoints > l.maxPoints && t.addIssue({
      code: V.custom,
      path: ["dimensions", d, "earnedPoints"],
      message: `Dimension ${d} earnedPoints (${m.earnedPoints}) exceeds maxPoints (${l.maxPoints})`
    });
    const p = m.earnedPoints >= l.floorPoints;
    m.passedFloor !== p && t.addIssue({
      code: V.custom,
      path: ["dimensions", d, "passedFloor"],
      message: `Dimension ${d} passedFloor must match earnedPoints >= ${l.floorPoints}`
    }), p || (a = !1), n += m.earnedPoints;
  }
  const r = Math.round(n * 100) / 100;
  Math.abs(e.totalScore - r) > 0.01 && t.addIssue({
    code: V.custom,
    path: ["totalScore"],
    message: `totalScore (${e.totalScore}) does not match dimension sum (${r})`
  });
  const s = Wi(e.telemetry);
  e.purityHardGatePassed !== s.passed && t.addIssue({
    code: V.custom,
    path: ["purityHardGatePassed"],
    message: `purityHardGatePassed (${String(e.purityHardGatePassed)}) does not match telemetry purity evaluation (${String(s.passed)})`
  }), !e.purityHardGatePassed && e.purityViolationReasonsZh.length === 0 && t.addIssue({
    code: V.custom,
    path: ["purityViolationReasonsZh"],
    message: "purityViolationReasonsZh must not be empty when purityHardGatePassed is false"
  }), !s.passed && e.dimensions.D6_visual_purity.earnedPoints !== 0 && t.addIssue({
    code: V.custom,
    path: ["dimensions", "D6_visual_purity", "earnedPoints"],
    message: "D6_visual_purity earnedPoints must be 0 when purity hard-gate fails"
  });
  const c = s.passed && e.purityHardGatePassed && e.totalScore >= ji && a;
  e.passedReleaseGate !== c && t.addIssue({
    code: V.custom,
    path: ["passedReleaseGate"],
    message: `passedReleaseGate (${String(e.passedReleaseGate)}) violates purity/score/floor invariants`
  });
  let i;
  !s.passed || e.totalScore < 75 ? i = "REJECT" : a ? e.totalScore >= 90 ? i = "S" : e.totalScore >= 85 ? i = "A" : i = "B" : i = "B", e.gradeTier !== i && t.addIssue({
    code: V.custom,
    path: ["gradeTier"],
    message: `gradeTier ("${e.gradeTier}") does not match expected tier ("${i}")`
  });
});
function Wi(e) {
  const t = On.parse(e), n = [], a = [];
  return t.testsrc2Detected && (n.push("TESTSRC2_DETECTED"), a.push("检测到测试信号画面（testsrc2），严禁作为成片交付。")), t.colorbarOrSyntheticDetected && (n.push("COLORBAR_OR_SYNTHETIC_DETECTED"), a.push("检测到彩条或占位合成图（colorbar/synthetic），必须替换为真实媒体镜头。")), t.missingClipDetected && (n.push("MISSING_CLIP_DETECTED"), a.push("存在未绑定实拍或生成素材的缺失镜头（missing）。")), t.blackFrameRatio > 0 && (n.push("BLACK_FRAME_DETECTED"), a.push(
    `检测到黑帧占比 ${(t.blackFrameRatio * 100).toFixed(2)}% > 0%，必须裁剪或补帧。`
  )), t.overlayCollisionCount > 0 && (n.push("OVERLAY_COLLISION_DETECTED"), a.push(
    `检测到 ${t.overlayCollisionCount} 处字幕/标题/标签安全区重叠碰撞。`
  )), t.rawPromptLeakDetected && (n.push("RAW_PROMPT_LEAK_DETECTED"), a.push("检测到原始提示词文本泄漏到成片画面或字幕层。")), t.primitiveCgDetected && (n.push("PRIMITIVE_TOY_CG_VETO"), a.push(
    "检测到基础几何体或黑底线框拼装英雄主体（Primitive Toy-CG），必须替换为 AI 实拍/生成素材或 Studio PBR .glb 模型。"
  )), t.faceOrAnatomyArtifactDetected && (n.push("FACE_OR_ANATOMY_ARTIFACT_VETO"), a.push(
    "检测到远景小人脸或人体解剖畸变伪影（Small-Face/Anatomy Artifact），必须改用深色反光玻璃、全遮光头盔、剪影或独立大特写镜头。"
  )), t.aiSlopMgDetected && (n.push("AI_SLOP_MG_VETO"), a.push(
    "检测到 AI 味动效/字卡（紫青霓虹渐变、厚黑毛玻璃发光卡片、果冻回弹或表情符号堆砌），必须改用瑞士网格无框暖白 #F4F2EE + 1px 发丝线 + Alpha=0 电影感排版。"
  )), t.plasticAiLookDetected && (n.push("PLASTIC_AI_LOOK_VETO"), a.push(
    "检测到塑料 AI 质感（蜡质皮肤、廉价青紫霓虹反光、无阴影塑料材质、过曝高光或机械线性缓动），触发 PLASTIC_AI_LOOK_VETO 否决，必须改为自然光学对比与真实胶片质感。"
  )), t.collageStyleMismatchDetected && (n.push("COLLAGE_STYLE_MISMATCH_VETO"), a.push(
    "检测到跨镜头拼贴割裂（影调/色温/动势/视线跳变或 PPT 式硬切静音断层），触发 COLLAGE_STYLE_MISMATCH_VETO 否决，必须对齐 Visual Bible 与 J/L-cut 声画缝合。"
  )), t.audioStats.midFilmSilenceGapCount > 0 && (n.push("AUDIO_MIDFILM_SILENCE_GAP"), a.push(
    `检测到 ${t.audioStats.midFilmSilenceGapCount} 处片中异常静音断层（最长 ${t.audioStats.maxMidFilmSilenceGapSec.toFixed(2)}s），严禁无声 3D/AI 片段直接打断主音轨。`
  )), {
    passed: n.length === 0,
    violationCodes: n,
    reasonsZh: a
  };
}
const zm = [
  ["BoxGeometry", /\bBoxGeometry\b/],
  ["TorusGeometry", /\bTorusGeometry\b/],
  ["ConeGeometry", /\bConeGeometry\b/],
  ["CylinderGeometry", /\bCylinderGeometry\b/],
  ["SphereGeometry", /\bSphereGeometry\b/],
  ["ExtrudeGeometry", /\bExtrudeGeometry\b/],
  ["WireframeGeometry", /\bWireframeGeometry\b/],
  ["wireframe:true", /\bwireframe\s*:\s*true\b/],
  ["wireframe=true", /\.wireframe\s*=\s*true\b/]
], qm = /\bGLTFLoader\b|\.gl(?:b|tf)\b/i, Wm = /\b(?:car|vehicle|gt-?r|sports?\s*car|turbo|engine|piston|wheel|tire|chassis|watch|timepiece|product|bottle|phone|laptop|shoe|sneaker|human|character|face|portrait|hero|photoreal(?:istic)?)\b|汽车|跑车|涡轮|发动机|引擎|手表|腕表|产品|人物|主角|写实|实拍/i, Ym = /setClearColor\(\s*0x0{6}\s*,\s*1\s*\)|background\s*:\s*["']#0{3,6}["']/i, Xm = /\balpha\s*:\s*(?:true|0)\b|setClearColor\(\s*0x[0-9a-f]{3,6}\s*,\s*0\s*\)|transparentAlpha\s*:\s*true|background\s*:\s*["']transparent["']/i;
function Yi(e) {
  return e.replace(
    /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g,
    (t) => t.startsWith("/*") || t.startsWith("//") ? " " : t
  );
}
function Of(e, t = "") {
  const n = Yi(e), a = [];
  for (const [l, m] of zm)
    m.test(n) && a.push(l);
  if (a.length === 0)
    return {
      abused: !1,
      matchedPrimitives: [],
      reasonZh: "未检测到基础几何体拼装英雄主体。"
    };
  if (qm.test(n))
    return {
      abused: !1,
      matchedPrimitives: a,
      reasonZh: "已使用 GLTFLoader / .glb(.gltf) 真实 PBR 模型资产，放行。"
    };
  const r = `${t}
${n}`, s = Wm.test(r), i = (a.includes("WireframeGeometry") || a.includes("wireframe:true") || a.includes("wireframe=true")) && (Ym.test(n) || !Xm.test(n)), d = a.filter(
    (l) => l !== "WireframeGeometry" && l !== "wireframe:true" && l !== "wireframe=true"
  ).length;
  return s || i || d >= 3 ? {
    abused: !0,
    matchedPrimitives: a,
    violationCode: "PRIMITIVE_TOY_CG_VETO",
    reasonZh: `检测到无 .glb/.gltf 与无实拍底片支撑的基础几何体英雄拼装（${a.join(", ")}），触发 PRIMITIVE_TOY_CG_VETO 否决。`
  } : {
    abused: !1,
    matchedPrimitives: a,
    reasonZh: "未达到 Toy-CG 英雄拼装阈值。"
  };
}
const Jm = [
  [
    "neon_palette",
    /#(?:38bdf8|a78bfa|8b5cf6|c084fc|22d3ee|00ffcc|818cf8|f472b6)\b|rgba?\(\s*(?:56\s*,\s*189\s*,\s*248|167\s*,\s*139\s*,\s*250|139\s*,\s*92\s*,\s*246)\b/i
  ],
  [
    "neon_gradient",
    /(?:linear|radial)-gradient\([^)]*(?:#(?:38bdf8|a78bfa|8b5cf6|c084fc|22d3ee|00ffcc|818cf8|f472b6)|cyan|magenta|purple|violet|rgba?\(\s*(?:56\s*,\s*189\s*,\s*248|167\s*,\s*139\s*,\s*250))/i
  ],
  [
    "heavy_glass_card",
    /(?:(?:-webkit-)?backdrop-filter|backdropFilter)\s*:\s*["']?\s*blur\(/i
  ],
  [
    "neon_glow_stack",
    /(?:box-shadow|boxShadow|drop-shadow|text-shadow|textShadow)[^;\n}]*(?:0\s+0\s+(?:1\d|[2-9]\d)px|#(?:38bdf8|a78bfa|8b5cf6|22d3ee|00ffcc)|rgba?\(\s*(?:56\s*,\s*189\s*,\s*248|167\s*,\s*139\s*,\s*250))/i
  ],
  [
    "jelly_bounce_easing",
    /\b(?:easeOutElastic|easeInOutElastic|easeOutBounce|easeInBounce)\b/
  ],
  ["emoji_clutter", /[🚀🔥✨💥⚡🎯💡🎉🏆📈💯]/u]
];
function Mf(e) {
  const t = Yi(e), n = [];
  for (const [a, r] of Jm)
    r.test(t) && n.push(a);
  return n.length >= 2 ? {
    abused: !0,
    matchedPatterns: n,
    violationCode: "AI_SLOP_MG_VETO",
    reasonZh: `检测到 AI 味动效组合（${n.join(", ")}），触发 AI_SLOP_MG_VETO 否决。`
  } : {
    abused: !1,
    matchedPatterns: n,
    reasonZh: "符合瑞士电影感极简 Alpha HUD 规范。"
  };
}
function Xi(e) {
  return Math.round(e * 100) / 100;
}
function Ze(e, t, n) {
  const a = mo[e];
  if (typeof t != "number" || !Number.isFinite(t) || t < 0 || t > a.maxPoints)
    throw new RangeError(
      `Invalid aesthetic score for ${e}: expected finite number in [0, ${a.maxPoints}], received ${String(t)}`
    );
  const r = Xi(t);
  return {
    maxPoints: a.maxPoints,
    floorPoints: a.floorPoints,
    earnedPoints: r,
    passedFloor: r >= a.floorPoints,
    ...n ? { notesZh: n } : {}
  };
}
function Qm(e) {
  const t = zi.parse(e.round), n = On.parse(e.telemetry), a = Wi(n), r = Ze(
    "D1_composition",
    e.dimensionScores.D1_composition,
    e.dimensionNotesZh?.D1_composition
  ), s = [];
  n.crossShotLuminanceJumpMax !== void 0 && n.crossShotLuminanceJumpMax > la && s.push(
    `跨镜头亮度跳变 ${n.crossShotLuminanceJumpMax.toFixed(1)} 超过电影连续性阈值 ${la}。`
  ), n.crossShotChromaJumpMax !== void 0 && n.crossShotChromaJumpMax > ma && s.push(
    `跨镜头色度跳变 ${n.crossShotChromaJumpMax.toFixed(1)} 超过电影连续性阈值 ${ma}。`
  );
  const c = e.dimensionScores.D2_color_lut, i = s.length > 0 ? Math.max(
    0,
    Math.min(
      c - 4.5,
      mo.D2_color_lut.floorPoints - 0.5
    )
  ) : c, d = [
    e.dimensionNotesZh?.D2_color_lut,
    ...s
  ].filter(Boolean).join(" "), l = Ze(
    "D2_color_lut",
    i,
    d || void 0
  ), m = Ze(
    "D3_kinetic_type",
    e.dimensionScores.D3_kinetic_type,
    e.dimensionNotesZh?.D3_kinetic_type
  ), p = Ze(
    "D4_rhythm_av",
    e.dimensionScores.D4_rhythm_av,
    e.dimensionNotesZh?.D4_rhythm_av
  ), u = Ze(
    "D5_hook_arc",
    e.dimensionScores.D5_hook_arc,
    e.dimensionNotesZh?.D5_hook_arc
  );
  e.dimensionScores.D6_visual_purity !== void 0 && Ze(
    "D6_visual_purity",
    e.dimensionScores.D6_visual_purity
  );
  const g = a.passed ? e.dimensionScores.D6_visual_purity ?? mo.D6_visual_purity.maxPoints : 0, I = Ze(
    "D6_visual_purity",
    a.passed ? g : 0,
    a.passed ? e.dimensionNotesZh?.D6_visual_purity : a.reasonsZh.join(" ")
  ), y = {
    D1_composition: r,
    D2_color_lut: l,
    D3_kinetic_type: m,
    D4_rhythm_av: p,
    D5_hook_arc: u,
    D6_visual_purity: I
  }, A = Xi(
    r.earnedPoints + l.earnedPoints + m.earnedPoints + p.earnedPoints + u.earnedPoints + I.earnedPoints
  ), C = Object.values(y).every((T) => T.passedFloor), N = a.passed && A >= ji && C;
  let S;
  !a.passed || A < 75 ? S = "REJECT" : C ? A >= 90 ? S = "S" : A >= 85 ? S = "A" : S = "B" : S = "B";
  const E = [
    ...e.surgicalCritiques ?? []
  ];
  if (!a.passed && E.length === 0)
    if (e.violatingShots && e.violatingShots.length > 0)
      for (const T of e.violatingShots) {
        const D = T.timecode ?? (T.atSec !== void 0 ? `${T.atSec.toFixed(2)}s` : "00:00:00:00");
        E.push({
          clipId: T.clipId,
          timecodeRange: T.timecodeRange ?? `${D}-end`,
          timecode: D,
          ...T.atSec !== void 0 ? { atSec: T.atSec } : {},
          ...T.violationCode ? { violationCode: T.violationCode } : {},
          preservePassingShots: !0,
          ownerRoleKey: T.ownerRoleKey ?? "visual-grade-bot",
          dimensionKey: "D6_visual_purity",
          issueZh: T.issueZh ?? a.reasonsZh.join(" "),
          exactFixPrescriptionZh: T.exactFixPrescriptionZh ?? `仅局部重做镜头 ${T.clipId}（@${D}），保留其余已通过镜头（preserve passing shots），对齐 Visual Bible 与自然光学影调后重新抽检接触表。`
        });
      }
    else {
      const T = a.violationCodes[0], D = T === "PLASTIC_AI_LOOK_VETO" ? "shot_plastic_01" : T === "COLLAGE_STYLE_MISMATCH_VETO" ? "shot_collage_01" : "timeline_master";
      E.push({
        clipId: D,
        timecodeRange: "00:00:00:00-end",
        timecode: "00:00:00:00",
        atSec: 0,
        ...T ? { violationCode: T } : {},
        preservePassingShots: !0,
        ownerRoleKey: "color-qa",
        dimensionKey: "D6_visual_purity",
        issueZh: a.reasonsZh.join(" "),
        exactFixPrescriptionZh: "仅局部重做并替换触发零缺陷门禁的异常片段，保留其余已通过镜头，消除塑料 AI 质感/拼贴割裂/黑帧/彩条/安全区文字碰撞后重新抽检接触表。"
      });
    }
  else s.length > 0 && E.length === 0 && E.push({
    clipId: e.violatingShots?.[0]?.clipId ?? "shot_continuity_01",
    timecodeRange: e.violatingShots?.[0]?.timecodeRange ?? "00:00:00:00-end",
    timecode: e.violatingShots?.[0]?.timecode ?? "00:00:00:00",
    atSec: e.violatingShots?.[0]?.atSec ?? 0,
    preservePassingShots: !0,
    ownerRoleKey: "color-qa",
    dimensionKey: "D2_color_lut",
    issueZh: s.join(" "),
    exactFixPrescriptionZh: "按 Visual Bible 主 LUT 与曝光锚点局部微调跳变镜头的色温与亮度衔接，保留其余已通过镜头。"
  });
  const R = [e.summaryZh, ...s].filter(Boolean).join(" ");
  return qi.parse({
    round: t,
    totalScore: A,
    gradeTier: S,
    purityHardGatePassed: a.passed,
    passedReleaseGate: N,
    purityViolationReasonsZh: [...a.reasonsZh],
    ...s.length > 0 ? { continuityWarningsZh: s } : {},
    dimensions: y,
    telemetry: n,
    surgicalCritiques: E,
    ...R ? { summaryZh: R } : {}
  });
}
function Pf(e) {
  return Qm({
    ...e,
    round: e.round ?? 0,
    dimensionScores: e.dimensionScores ?? {
      D1_composition: 18,
      D2_color_lut: 14,
      D3_kinetic_type: 18,
      D4_rhythm_av: 14,
      D5_hook_arc: 14
    }
  });
}
function $f(e) {
  const t = qi.parse(e);
  if (t.passedReleaseGate)
    return {
      shouldAutoRefine: !1,
      nextRound: null,
      decision: "PASS_RELEASE_GATE",
      targetClipIds: [],
      reasonZh: `成片评分 ${t.totalScore} 分（${t.gradeTier} 级），通过 85 分与零缺陷门禁，允许交付。`
    };
  const n = Array.from(
    new Set(t.surgicalCritiques.map((a) => a.clipId))
  );
  return t.round >= ca ? {
    shouldAutoRefine: !1,
    nextRound: null,
    decision: "CIRCUIT_BREAKER_HUMAN_HANDOFF",
    targetClipIds: n,
    reasonZh: `已触发最大返修熔断上限（round=${t.round}/${ca}），停止自动循环并呈递当前最佳版本（${t.totalScore} 分）交由人工裁决。`
  } : {
    shouldAutoRefine: !0,
    nextRound: t.round + 1,
    decision: "AUTO_REFINE_TARGETED_CLIPS",
    targetClipIds: n,
    reasonZh: `第 ${t.round} 轮评估 ${t.totalScore} 分未达 85 分或门禁条件，进入第 ${t.round + 1} 轮局部精准返修（${n.length} 个镜头）。`
  };
}
const eu = 3, tu = 20, ua = 50, pa = 5, ou = b(["ADOPTED", "ROLLED_BACK"]), Ji = h({
  ruleId: o().min(1),
  createdAtIso: o().min(1),
  scopeTag: o().min(1),
  problemClass: o().min(1),
  hypothesisZh: o().min(1),
  actionableDirectiveZh: o().trim().min(1).max(140),
  beforeScore: f().finite().min(0).max(100),
  afterScore: f().finite().min(0).max(100),
  rollbackSnapshotHash: o().min(1),
  status: ou
}).strict(), Df = h({
  schemaVersion: x(1),
  updatedAtIso: o().min(1),
  snapshotHash: o().min(1),
  rules: _(Ji)
}).strict();
function nu(e) {
  return e.trim().toLowerCase().replace(/[\s\u3000]+/g, " ").replace(/[，。！？、；：""''（）【】,.!?;:"'()[\]]/g, "");
}
function au(e) {
  return [
    e.scopeTag.trim().toLowerCase(),
    e.problemClass.trim().toLowerCase(),
    nu(e.actionableDirectiveZh)
  ].join("::");
}
function dt(e) {
  return (e.afterScore - e.beforeScore) * 2 + e.afterScore * 0.05;
}
function wf(e) {
  return de(Dt(e));
}
function Lf(e, t = eu) {
  if (e.length > t)
    throw new Error(
      `RRSI single-cycle mutation cap exceeded: received ${e.length}, max allowed is ${t}`
    );
}
function Ff(e, t = {}) {
  const n = Math.max(
    1,
    Math.min(
      t.hardCap ?? ua,
      t.softThreshold ?? tu
    )
  ), a = Math.max(
    n,
    t.hardCap ?? ua
  ), r = [], s = /* @__PURE__ */ new Map(), c = [];
  let i = 0;
  for (const l of e) {
    const m = Ji.parse(l);
    if (m.status !== "ADOPTED") {
      r.push(m);
      continue;
    }
    const p = au(m), u = s.get(p);
    if (!u) {
      s.set(p, m);
      continue;
    }
    i += 1;
    const g = dt(m), I = dt(u);
    g > I || g === I && m.createdAtIso > u.createdAtIso ? (c.push(u.ruleId), s.set(p, m)) : c.push(m.ruleId);
  }
  let d = Array.from(s.values());
  if (d.length > n || d.length > a) {
    const l = Math.min(n, a);
    d.sort((p, u) => {
      const g = dt(u) - dt(p);
      return g !== 0 ? g : u.createdAtIso !== p.createdAtIso ? u.createdAtIso.localeCompare(p.createdAtIso) : p.ruleId.localeCompare(u.ruleId);
    });
    const m = d.slice(l);
    for (const p of m)
      c.push(p.ruleId);
    d = d.slice(0, l);
  }
  return {
    rules: [...d, ...r],
    activeCount: d.length,
    prunedRuleIds: c,
    mergedDuplicateCount: i
  };
}
function Uf(e, t, n = pa) {
  const a = Math.max(0, Math.min(pa, Math.floor(n)));
  if (a === 0) return [];
  const r = t.trim().toLowerCase(), s = e.filter((c) => {
    if (c.status !== "ADOPTED") return !1;
    const i = c.scopeTag.trim().toLowerCase();
    return i === r || i === "global";
  });
  return s.sort((c, i) => {
    const d = c.scopeTag.trim().toLowerCase() === r ? 1 : 0, l = i.scopeTag.trim().toLowerCase() === r ? 1 : 0, m = dt(c) + d * 10, p = dt(i) + l * 10;
    return p !== m ? p - m : i.afterScore !== c.afterScore ? i.afterScore - c.afterScore : i.createdAtIso !== c.createdAtIso ? i.createdAtIso.localeCompare(c.createdAtIso) : c.ruleId.localeCompare(i.ruleId);
  }), s.slice(0, a);
}
const Mn = h({
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive().min(pt).max(Pt),
  sampleRate: f().int().positive().default(48e3),
  colorSpace: b(["rec709", "srgb", "p3"]).default("rec709")
}), iu = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY(?:\s+BLOCK)?-----/i, Ve = (e) => o().trim().min(1).max(e).refine(
  (t) => !Me(t) && !iu.test(t),
  "visualBible fields must not contain plaintext credentials or API keys"
), su = h({
  locked: v().optional(),
  palette: _(Ve(64)).max(12).optional(),
  lightingAndLens: Ve(300).optional(),
  filmGrainAndLut: Ve(160).optional(),
  typographyRule: Ve(200).optional(),
  referenceAssetIds: _(Ve(128)).max(32).optional(),
  antiPlasticNotes: Ve(300).optional(),
  updatedAtIso: Ve(64).optional()
}), Qi = h({
  id: o().min(1),
  name: o().trim().min(1).max(160),
  settings: Mn,
  tracks: _(en),
  playhead: oe,
  selectedClipId: o().min(1).nullable().optional(),
  createdAt: o().min(1),
  updatedAt: o().min(1),
  metadata: G(o(), re()).optional()
}), Ue = h({
  schemaVersion: x(we),
  id: o().min(1),
  name: o().min(1),
  revision: H,
  settings: Mn,
  tracks: _(en),
  timelines: _(Qi).min(1).optional(),
  activeTimelineId: o().min(1).optional(),
  nodeGraphs: _(La),
  luts: _(rn),
  generationBatches: _(er),
  exportManifests: _(dc),
  playhead: oe,
  selectedClipId: o().min(1).nullable().optional(),
  createdAt: o().min(1),
  updatedAt: o().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: _(an).optional(),
  consistencyLocks: _(Da).optional(),
  voiceProfiles: _(tn).optional(),
  audioMixSpec: on.optional(),
  avSyncAnchors: _(Ma).optional(),
  referenceBreakdown: Ur.optional(),
  brandReplicationBrief: Br.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: _(mr).optional(),
  botActions: _(ur).optional(),
  pendingBotPatches: _(ye).optional(),
  orcaConnection: vr.optional(),
  githubBinding: yr.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: ho.optional(),
  conflictSessions: _(lt).optional(),
  conflictAuditLog: _(Xa).optional(),
  conflictSnapshots: _(Ja).optional(),
  rolledBackAuditIds: _(o().min(1)).optional(),
  permissionMode: It.optional(),
  budgetGuard: Le.optional(),
  costLedger: _(ii).optional(),
  stepFingerprintCache: _(si).optional(),
  pendingNeedsMeCards: _(me).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: _(mi).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: hn.optional(),
  cycleSpentUsd: f().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: _(o().min(1)).optional(),
  defaultResponderBotId: o().min(1).nullable().optional(),
  collaborationRoom: Dl.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: o().min(1).nullable().optional(),
  // Phase 3 additive optional contract (Item #1261 Project Visual Bible Lock)
  visualBible: su.optional()
});
function Bf(e = {}) {
  const { name: t = "未命名工程", fps: n = 30, width: a = 1920, height: r = 1080, permissionMode: s } = e, c = (/* @__PURE__ */ new Date()).toISOString(), i = globalThis.crypto?.randomUUID?.(), d = dn("lut_rec709_clean", "Rec709 Clean Identity", 2), l = (m, p, u) => ({
    id: m,
    name: p,
    kind: u,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return Ue.parse({
    schemaVersion: we,
    id: `proj_${i ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`,
    name: t,
    revision: 1,
    settings: { width: a, height: r, fps: n, sampleRate: 48e3, colorSpace: "rec709" },
    tracks: [l("trk_v1", "V1 主画面", "video"), l("trk_a1", "A1 音频", "audio"), l("trk_s1", "S1 字幕", "subtitle")],
    luts: [d],
    nodeGraphs: [{
      id: "graph_primary_grade",
      name: "Primary Grade + Clean Identity",
      nodes: [
        { id: "node_in", kind: "input", label: "Clip Input", position: { x: 40, y: 120 }, enabled: !0, params: { sourceSlot: "primary" } },
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: wa },
        { id: "node_lut", kind: "lut_3d", label: "3D LUT", position: { x: 440, y: 120 }, enabled: !0, params: { lutId: d.id, intensity: 1 } },
        { id: "node_out", kind: "output", label: "Display Output", position: { x: 640, y: 120 }, enabled: !0, params: { colorspace: "rec709" } }
      ],
      edges: [["node_in", "node_grade"], ["node_grade", "node_lut"], ["node_lut", "node_out"]].map(([m, p]) => ({
        id: `edge_${m}_${p}`,
        fromNodeId: m,
        fromPort: "out",
        toNodeId: p,
        toPort: "in"
      }))
    }],
    ...s !== void 0 ? { permissionMode: s } : {},
    generationBatches: [],
    exportManifests: [],
    pendingBotPatches: [],
    pendingTimelineProposals: [],
    playhead: $(0, n),
    selectedClipId: null,
    createdAt: c,
    updatedAt: c
  });
}
function Zf(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", n = e.name ?? "Orca Product Launch — 15s Promo", a = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(a)), d = i * 4, l = i * 6, m = i * 5, p = d + l + m, u = dn(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), g = "graph_hero_grade", I = {
    schemaVersion: we,
    id: t,
    name: n,
    revision: 1,
    settings: {
      width: r,
      height: s,
      fps: a,
      sampleRate: 48e3,
      colorSpace: "rec709"
    },
    luts: [u],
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
              ...wa,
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
            sourceRange: B(
              $(0, a),
              $(d, a)
            ),
            timelineStart: $(0, a),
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
                createdAt: c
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
            sourceRange: B(
              $(0, a),
              $(l, a)
            ),
            timelineStart: $(d, a),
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
                createdAt: c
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
                createdAt: c
              }
            ],
            nodeGraphId: g,
            markers: [
              {
                id: "mrk_hero_peak",
                name: "Specular Peak",
                kind: "chapter",
                time: $(d + i * 2, a),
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
            sourceRange: B(
              $(0, a),
              $(m, a)
            ),
            timelineStart: $(d + l, a),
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
            sourceRange: B(
              $(0, a),
              $(l, a)
            ),
            timelineStart: $(d, a),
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
                createdAt: c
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
            sourceRange: B(
              $(0, a),
              $(p, a)
            ),
            timelineStart: $(0, a),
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
                time: $(0, a),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: $(i * 2, a),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: $(d, a),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: $(d + l, a),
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
            sourceRange: B(
              $(0, a),
              $(p, a)
            ),
            timelineStart: $(0, a),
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
                range: B(
                  $(0, a),
                  $(d, a)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: B(
                  $(d, a),
                  $(l, a)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: B(
                  $(d + l, a),
                  $(m, a)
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
        createdAt: c,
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
            createdAt: c,
            completedAt: c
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
            createdAt: c,
            completedAt: c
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
            createdAt: c,
            completedAt: c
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
            createdAt: c,
            completedAt: c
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
        createdAt: c
      }
    ],
    playhead: $(d, a),
    selectedClipId: "clip_hero",
    createdAt: c,
    updatedAt: c
  };
  return Ue.parse(I);
}
const fa = Object.freeze({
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
function We(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => We(i)).join(" + ");
  const n = t.startsWith("clip:") ? t.slice(5) : t, a = fa[n] ?? fa[n.toLowerCase()];
  if (a)
    return a;
  const r = /^clip_0*(\d+)$/i.exec(n);
  if (r)
    return `第 ${Number(r[1])} 镜`;
  const s = /^step_auto_hero_0*(\d+)$/i.exec(n);
  if (s)
    return `自动精修主画面（第 ${Number(s[1])} 步）`;
  const c = /^step_clip_0*(\d+)(?:_hero)?$/i.exec(n);
  if (c)
    return `第 ${Number(c[1])} 镜主画面生成`;
  if (/^mcp[:.]/i.test(n))
    return n.toLowerCase().includes("kling") ? "Kling 2.0 电影级生成" : n.toLowerCase().includes("veo") ? "Veo 电影级生成" : "外部精修引擎";
  if (/^ovs\.local\./i.test(n))
    return "本地零成本引擎";
  if (/^fal-ai\//i.test(n))
    return n.toLowerCase().includes("kling") ? "fal · Kling 2.0 电影级视频" : n.toLowerCase().includes("veo") ? "fal · Veo 3 商业主镜视频" : n.toLowerCase().includes("flux") ? "fal · FLUX 写实静帧" : "fal 云端模型";
  if (/^conf_/i.test(n))
    return "多 Bot 冲突片段";
  if (/^step_/i.test(n))
    return "精修生成步骤";
  if (/^clip_/i.test(n))
    return "时间线镜头";
  if (/^s_auto_(\d+)$/i.test(n)) {
    const i = /^s_auto_(\d+)$/i.exec(n);
    return `自动精修（第 ${Number(i[1])} 步）`;
  }
  if (/^s_hero_(\d+)$/i.test(n)) {
    const i = /^s_hero_(\d+)$/i.exec(n);
    return `主镜精修（第 ${Number(i[1])} 步）`;
  }
  return n;
}
const Vf = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", Gf = [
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
];
class wo extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, n, a, r) {
    super(a), this.name = "BotPatchApplyError", this.statusCode = t, this.code = n, r !== void 0 && (this.trackId = r);
  }
}
function ru(e, t) {
  const n = [], a = /* @__PURE__ */ new Set(), r = (i) => {
    !i || a.has(i.id) || (a.add(i.id), n.push(i));
  }, s = es(e, t.trackId);
  r(s);
  const c = t.clipId ?? Q(t.payload.clipId);
  if (c) {
    const i = e.find(
      (d) => d.clips.some((l) => l.id === c)
    );
    r(i);
  }
  if (t.action === "upsert_subtitle") {
    const i = s && s.kind === "subtitle" ? s : e.find((d) => d.kind === "subtitle") ?? s;
    r(i);
  }
  return n;
}
function Pn(e) {
  return JSON.parse(JSON.stringify(e));
}
function es(e, t) {
  const n = e.find((i) => i.id === t);
  if (n) return n;
  const a = t.toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(a);
  if (!r) return;
  const s = r[1], c = Number.parseInt(r[2] ?? "1", 10);
  if (!(c < 1)) {
    if (s === "V")
      return e.filter((i) => i.kind === "video")[c - 1];
    if (s === "T")
      return e.filter((i) => i.kind === "take-candidates")[c - 1];
    if (s === "A")
      return e.filter((i) => i.kind === "audio")[c - 1];
    if (s === "S")
      return e.filter((i) => i.kind === "subtitle")[c - 1];
  }
}
function ee(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Q(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function ts(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, n) => t.timelineStart.value - n.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const n = e.clips[t - 1], a = e.clips[t], r = n.timelineStart.value + n.sourceRange.duration.value;
      a.timelineStart.value < r && (a.timelineStart = $(r, a.timelineStart.rate));
    }
  }
}
function du(e, t, n) {
  const a = t.payload, r = t.clipId ?? Q(a.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = Q(a.name);
  c && (s.name = c);
  const i = Q(a.activeTakeId) ?? Q(a.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = Pn(l.mediaRef);
    }
  }
  const d = a.mediaRef;
  if (d && typeof d == "object") {
    const l = d, m = Q(l.uri), p = l.kind;
    if (m && (p === "video" || p === "audio" || p === "image" || p === "generated" || p === "missing")) {
      const u = {
        uri: m,
        kind: p,
        ...Q(l.mimeType) ? { mimeType: Q(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = Q(a.mediaUri) ?? Q(a.uri);
    if (l) {
      const m = a.mediaKind, p = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: p,
        ...Q(a.mimeType) ? { mimeType: Q(a.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: n.authorBotId,
    lastBotPatchId: n.patchId
  };
}
function cu(e, t, n) {
  const a = t.payload, r = t.clipId ?? Q(a.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const c = ee(a.durationFrames), i = ee(a.durationSec) ?? ee(a.newDurationSec), d = ee(a.sourceStartFrames), l = ee(a.sourceStartSec), m = ee(a.timelineStartFrames), p = ee(a.timelineStartSec);
  if (c !== void 0) {
    const u = Math.max(1, Math.round(c));
    s.sourceRange = B(
      s.sourceRange.startTime,
      $(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = Oe(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = B(
      s.sourceRange.startTime,
      $(
        Math.max(1, u.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (d !== void 0) {
    const u = Math.max(0, Math.round(d));
    s.sourceRange = B(
      $(u, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const u = Oe(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = B(
      $(
        Math.max(0, u.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (m !== void 0)
    s.timelineStart = $(
      Math.max(0, Math.round(m)),
      n
    );
  else if (p !== void 0 && p >= 0) {
    const u = Oe(p, n);
    s.timelineStart = $(Math.max(0, u.value), n);
  }
  ts(e);
}
function lu(e, t) {
  const n = e.settings.fps, a = t.payload, r = a.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = a.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, Oe(d, n).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const m = fe(l.time);
          c.push(Math.max(0, Oe(m, n).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function mu(e, t, n, a) {
  const r = e.settings.fps, s = lu(e, n), c = ee(n.payload.toleranceSec), i = ee(n.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], m = t.clips[d];
      if (n.clipId && m.id !== n.clipId && l.id !== n.clipId)
        continue;
      const p = m.timelineStart.value;
      let u, g = Number.POSITIVE_INFINITY;
      for (const E of s) {
        const R = Math.abs(E - p);
        R < g && R <= i && (g = R, u = E);
      }
      if (u === void 0 || u === p)
        continue;
      const I = l.timelineStart.value + 1, y = m.timelineStart.value + m.sourceRange.duration.value, A = y - 1, C = Math.max(I, Math.min(A, u));
      if (C < I || C > A)
        continue;
      const N = C - l.timelineStart.value, S = y - C;
      N >= 1 && S >= 1 && (l.sourceRange = B(
        l.sourceRange.startTime,
        $(N, l.sourceRange.duration.rate)
      ), m.timelineStart = $(C, r), m.sourceRange = B(
        m.sourceRange.startTime,
        $(S, m.sourceRange.duration.rate)
      ));
    }
    ts(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: a,
    beatSnapCount: s.length
  };
}
function uu(e, t, n) {
  const a = e.settings.fps, r = n.payload, s = t.kind === "subtitle" ? t : e.tracks.find((R) => R.kind === "subtitle") ?? t, c = n.clipId ?? Q(r.clipId), i = c ? s.clips.find((R) => R.id === c) : s.clips[0];
  if (!i)
    return;
  const d = Q(r.cueId) ?? Q(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = Q(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, p = i.sourceRange.duration.value, u = m + p, g = ee(r.startFrames) ?? (ee(r.startSec) !== void 0 ? Oe(ee(r.startSec), a).value : m), I = ee(r.durationFrames) ?? (ee(r.durationSec) !== void 0 ? Oe(ee(r.durationSec), a).value : ee(r.endFrames) !== void 0 ? ee(r.endFrames) - g : ee(r.endSec) !== void 0 ? Oe(ee(r.endSec), a).value - g : Math.min(p, Math.max(1, Math.round(a * 2)))), y = Math.max(
    m,
    Math.min(u - 1, Math.round(g))
  ), A = Math.max(1, u - y), C = Math.max(1, Math.min(A, Math.round(I))), N = Q(r.speaker), S = {
    id: d,
    range: B(
      $(y, a),
      $(C, a)
    ),
    text: l,
    ...N ? { speaker: N } : {}
  }, E = i.subtitleCues.findIndex((R) => R.id === d);
  E >= 0 ? i.subtitleCues[E] = S : i.subtitleCues.push(S);
}
function pu(e, t, n, a) {
  const r = t.payload, s = t.clipId ?? Q(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...Pn(r),
    appliedByBotId: n.authorBotId,
    patchId: n.patchId,
    appliedAt: a
  };
  c ? c.metadata = {
    ...c.metadata ?? {},
    aeTemplate: i
  } : e.metadata = {
    ...e.metadata ?? {},
    aeTemplate: i
  };
}
function $n(e, t, n = {}) {
  const a = ye.parse(t);
  if (a.mode !== "human_confirmed_apply")
    throw new wo(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${a.patchId}' has mode '${a.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (a.expectedRevision !== e.revision)
    throw new wo(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${a.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (a.timelineEdits && a.timelineEdits.length > 0)
    for (const i of a.timelineEdits) {
      const d = ru(
        e.tracks,
        i
      );
      for (const l of d)
        if (l.locked)
          throw new wo(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = H.parse(e.revision + 1), s = n.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = Pn(e);
  if (a.gradeParams) {
    const i = a.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((m) => m.clips).find((m) => m.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((m) => m.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const p = l.nodes.find((u) => u.kind === "lut_3d");
      p && p.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? p.params.lutId = null : (c.luts.some((u) => u.id === i.lutId) || c.luts.push(dn(i.lutId, i.lutId, 2)), p.params.lutId = i.lutId)), i.lutStrength !== void 0 && (p.params.intensity = i.lutStrength));
    }
  }
  if (a.audioMixParams) {
    const i = a.audioMixParams;
    if (i.targetLufs !== void 0 || i.duckingEnabled !== void 0 || i.duckingAttenuationDb !== void 0) {
      const d = c.tracks.filter((m) => m.kind === "audio").map((m) => m.id), l = c.audioMixSpec ?? {
        sampleRateHz: 48e3,
        targetLufs: -14,
        truePeakDbtp: -1,
        loudnessRangeLu: 7,
        ducking: {
          enabled: !0,
          dialogueTrackIds: [],
          bgmTrackIds: d,
          attenuationDb: -8,
          attackMs: 25,
          releaseMs: 180,
          thresholdDb: -24
        }
      };
      c.audioMixSpec = {
        ...l,
        ...i.targetLufs !== void 0 ? { targetLufs: i.targetLufs } : {},
        ducking: {
          ...l.ducking,
          ...i.duckingEnabled !== void 0 ? { enabled: i.duckingEnabled } : {},
          ...i.duckingAttenuationDb !== void 0 ? { attenuationDb: i.duckingAttenuationDb } : {}
        }
      };
    }
    i.voiceSpeakingRate !== void 0 && (c.voiceProfiles && c.voiceProfiles.length > 0 ? c.voiceProfiles[0] = {
      ...c.voiceProfiles[0],
      speakingRate: i.voiceSpeakingRate
    } : c.voiceProfiles = [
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
  if (a.timelineEdits && a.timelineEdits.length > 0)
    for (const i of a.timelineEdits) {
      const d = es(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            du(d, i, a);
            break;
          case "trim_clip":
            cu(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            mu(c, d, i, s);
            break;
          case "upsert_subtitle":
            uu(c, d, i);
            break;
          case "apply_ae_template":
            pu(d, i, a, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== a.patchId
  )), c.revision = r, c.updatedAt = s, Ue.parse(c);
}
function ut(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      ut(t);
  else
    for (const t of Object.keys(e))
      ut(e[t]);
  return e;
}
function fu(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), n = t(e.avSyncAndBeatScore), a = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * n + 0.25 * a + 0.25 * r + 0.2 * s - i)
    )
  );
  return Ya.parse({
    avSyncAndBeatScore: n,
    assetConsistencyScore: a,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function ne(e) {
  return JSON.parse(JSON.stringify(e));
}
function hu(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const n = t.timelineEdits?.find((a) => a.clipId)?.clipId;
  return n || (e.selectedClipId ?? e.tracks.find((a) => a.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function gu(e) {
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
function Bt(e, t) {
  const n = [], a = hu(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
  t.gradeParams && Object.keys(t.gradeParams).length > 0 && n.push({
    trackId: r,
    clipId: a,
    paramGroup: "grade"
  }), t.audioMixParams && Object.keys(t.audioMixParams).length > 0 && n.push({
    trackId: s,
    clipId: a,
    paramGroup: "audio"
  });
  for (const i of t.timelineEdits ?? []) {
    const d = gu(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : a);
    n.push({
      trackId: i.trackId,
      clipId: l,
      paramGroup: d
    });
  }
  const c = /* @__PURE__ */ new Map();
  for (const i of n)
    c.set(`${i.trackId}:${i.clipId}:${i.paramGroup}`, i);
  return Array.from(c.values());
}
function Iu(e, t) {
  const n = /* @__PURE__ */ new Set();
  t && n.add("revision_stale");
  for (const a of e)
    switch (a.paramGroup) {
      case "grade":
        n.add("color_grade");
        break;
      case "audio":
        n.add("audio_mix");
        break;
      case "timing":
        n.add("timeline_trim");
        break;
      case "asset":
        n.add("clip_replace");
        break;
      case "subtitle":
        n.add("subtitle_timing");
        break;
    }
  return n.size === 0 && n.add("timeline_trim"), Array.from(n);
}
function _u(e, t) {
  let n = !1, a = !1;
  for (const r of t.timelineEdits ?? []) {
    const s = r.payload;
    if ((s.destructiveDelete === !0 || s.deleteTrack === !0 || s.deleteClips === !0 || s.actionKind === "delete_clip") && (n = !0), (s.narrativeRewrite === !0 || s.rewriteMainStory === !0) && (a = !0), r.action === "trim_clip") {
      const c = e.tracks.flatMap((d) => d.clips).find((d) => d.id === (r.clipId ?? s.clipId)), i = typeof s.durationSec == "number" ? s.durationSec : typeof s.newDurationSec == "number" ? s.newDurationSec : void 0;
      if (c && i !== void 0) {
        const d = c.sourceRange.duration.value / Math.max(1, c.sourceRange.duration.rate);
        d > 0 && i < d * 0.35 && (n = !0);
      }
    }
  }
  return { hasDestructiveDelete: n, hasNarrativeRewrite: a };
}
function Su(e, t) {
  const n = new Set(e.map((s) => s.clipId));
  if (new Set(
    t.map((s) => s.clipId).filter((s) => n.has(s))
  ).size === 0)
    return !1;
  const r = new Set(e.map((s) => `${s.clipId}:${s.paramGroup}`));
  for (const s of t)
    if (r.has(`${s.clipId}:${s.paramGroup}`))
      return !1;
  return !0;
}
function qo(e, t, n, a, r) {
  const s = _u(e, t), c = s.hasDestructiveDelete || a?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || a?.hasNarrativeRewrite === !0, d = [...a?.hardViolations ?? []];
  let l = 76, m = 78, p = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const R = t.gradeParams.exposure ?? 0, T = t.gradeParams.saturation ?? 1;
    (Math.abs(R) > 1.5 || T > 1.8) && (m -= 14);
  }
  t.audioMixParams && (p += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (p += 4), t.audioMixParams.duckingEnabled && (p += 4));
  let g = !1, I = !1;
  for (const R of t.timelineEdits ?? []) {
    const T = R.payload;
    if (T.avDriftFrames !== void 0 && Number(T.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (T.createsGap === !0 || Number(T.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), T.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), T.truePeakDbtp !== void 0 && Number(T.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), R.action === "snap_to_beats" && (g = !0, l += 16), R.action === "trim_clip") {
      const D = typeof T.durationSec == "number" ? T.durationSec : typeof T.durationFrames == "number" ? T.durationFrames / Math.max(1, e.settings.fps) : void 0;
      D !== void 0 && D > 0 ? (I = !0, l += 10) : D !== void 0 && D <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    R.action === "upsert_subtitle" && (u += 10), R.action === "replace_clip" && (m += 6);
  }
  try {
    const T = $n(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((D) => D.kind === "video");
    if (T && T.clips.length >= 2) {
      const D = [...T.clips].sort(
        (O, k) => O.timelineStart.value - k.timelineStart.value
      );
      for (let O = 1; O < D.length; O += 1) {
        const k = D[O - 1].timelineStart.value + D[O - 1].sourceRange.duration.value;
        D[O].timelineStart.value > k + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const y = r?.allowHybridSynergy ?? !0;
  n === "hybrid_merged" && y && d.length === 0 && !c && !i && t.gradeParams && (g || I || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), p = Math.max(p, 92), u = Math.max(u, 91));
  const A = a?.avSyncAndBeatScore ?? l, C = a?.assetConsistencyScore ?? m, N = a?.broadcastAudioScore ?? p;
  let S = a?.narrativeIntegrityScore ?? u;
  return c && (S = Math.min(S, 52)), i && (S = Math.min(S, 55)), { score: fu({
    avSyncAndBeatScore: A,
    assetConsistencyScore: C,
    broadcastAudioScore: N,
    narrativeIntegrityScore: S,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function ha(e, t, n) {
  const a = Bt(e, t), r = Bt(e, n);
  if (!Su(a, r))
    return null;
  const s = t.gradeParams || n.gradeParams ? {
    ...t.gradeParams ?? {},
    ...n.gradeParams ?? {}
  } : void 0, c = t.audioMixParams || n.audioMixParams ? {
    ...t.audioMixParams ?? {},
    ...n.audioMixParams ?? {}
  } : void 0, i = [
    ...t.timelineEdits ?? [],
    ...n.timelineEdits ?? []
  ], d = ye.parse({
    patchId: `hybrid_${de(`${t.patchId}:${n.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${n.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? We(t.authorBotId)} 与 ${n.summaryZh ?? We(n.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? n.targetAnchor
  });
  try {
    return $n(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function os(e, t, n, a) {
  if (t) {
    const c = /* @__PURE__ */ new Set();
    for (const d of e) {
      for (const l of d.score.hardViolations)
        c.add(l);
      d.score.weightedTotal < 70 && c.add(`候选方案「${d.summaryZh}」综合质检分仅 ${d.score.weightedTotal}（低于 70 及格线）`);
    }
    const i = Array.from(c).map((d) => d === "AV_DRIFT_EXCEEDED" ? "音画漂移超过 1 帧红线" : d === "TIMELINE_GAP_DETECTED" ? "时间线出现黑屏空隙或帧边界异常" : d === "ASSET_LOCK_BROKEN" ? "破坏了角色/商品一致性参考锁" : d === "TRUE_PEAK_EXCEEDED" ? "音频真峰值超过 -1.0 dBTP 广电安全上限" : d);
    return {
      rationaleZh: `所有候选方案均未通过质检红线（${i.join("；")}），已拒绝自动推荐并建议让 Bots 按质检要求重做。`,
      failingQcItemsZh: i
    };
  }
  const r = e[0], s = e[1];
  return r.origin === "hybrid_merged" ? {
    rationaleZh: `融合方案综合质量最高（${r.score.weightedTotal} 分，领先次优 +${n} 分）：同时保留双 Bot 的非冲突优化，音画卡点 ${r.score.avSyncAndBeatScore} / 视觉一致 ${r.score.assetConsistencyScore} / 音频混音 ${r.score.broadcastAudioScore} / 叙事完整 ${r.score.narrativeIntegrityScore}，且 0 项硬性违规。`
  } : s && n < a.minLeadMargin ? {
    rationaleZh: `前两项方案得分非常接近（${r.score.weightedTotal} vs ${s.score.weightedTotal}，分差仅 +${n} < +${a.minLeadMargin}），已转交创作者分屏对比拍板。`
  } : {
    rationaleZh: `推荐「${r.summaryZh}」（${r.score.weightedTotal} 分${s ? `，领先次优 +${n} 分` : ""}）：音画卡点 ${r.score.avSyncAndBeatScore}、一致性 ${r.score.assetConsistencyScore}、混音 ${r.score.broadcastAudioScore}、叙事 ${r.score.narrativeIntegrityScore}。`
  };
}
function le(e, t = {}) {
  const n = t.pausedNodeId ?? e.touchedKeys[0]?.clipId ?? e.conflictId, a = t.createdAtIso ?? e.updatedAtIso, r = e.status === "all_fail_qc", s = t.extraWarningZh ? `${t.extraWarningZh} ${e.rationaleZh}` : e.rationaleZh;
  let c;
  if (r)
    c = [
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
    const i = e.candidates[0], d = e.candidates.slice(1, 3);
    c = [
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
      ...d.map((l) => ({
        optionId: `opt_apply_${l.candidateId}`,
        labelZh: `采用 ${l.authorBotIds.map((m) => We(m)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return me.parse({
    decisionId: `needs_conflict_${e.conflictId}`,
    triggerKind: "multi_bot_conflict_decision",
    pausedNodeId: n,
    contextSummaryZh: s,
    questionZh: r ? "所有候选方案均未通过质检，是否让 Bots 按要求重做？" : e.cascadingConflict ? "检测到新 Bot 级联冲突并已重算评分，确认采纳哪个方案？" : "多位 Bot 同时修改同一片段，希望采纳哪个最优方案？",
    options: c,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    conflictId: e.conflictId,
    createdAtIso: a
  });
}
function vu(e, t, n = {}) {
  const a = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((R) => ye.parse(R)), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = ho.parse(
    e.autoApprovePolicy ?? Zo
  ), i = [];
  let d = !1;
  for (const R of r)
    i.push(...Bt(e, R)), R.expectedRevision !== e.revision && (d = !0);
  const l = Iu(i, d), m = [];
  if (r.forEach((R, T) => {
    const D = T === 0 ? "bot_a" : "bot_b", O = n.scoreHintsByPatchId?.[R.patchId], k = qo(e, R, D, O);
    m.push(
      co.parse({
        candidateId: `cand_${R.patchId}`,
        origin: D,
        authorBotIds: [R.authorBotId],
        hasDestructiveDelete: k.hasDestructiveDelete,
        hasNarrativeRewrite: k.hasNarrativeRewrite,
        score: k.score,
        summaryZh: R.summaryZh ?? `${We(R.authorBotId)} 提案`,
        patchPayload: R
      })
    );
  }), r.length >= 2) {
    let R = ha(e, r[0], r[1]);
    if (R && r.length > 2)
      for (let T = 2; T < r.length; T += 1) {
        const D = ha(e, R, r[T]);
        D && (R = D);
      }
    if (R) {
      const T = qo(
        e,
        R,
        "hybrid_merged",
        n.hybridScoreHint
      );
      m.push(
        co.parse({
          candidateId: `cand_${R.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((D) => D.authorBotId))],
          hasDestructiveDelete: T.hasDestructiveDelete,
          hasNarrativeRewrite: T.hasNarrativeRewrite,
          score: T.score,
          summaryZh: R.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: R
        })
      );
    }
  }
  m.sort((R, T) => T.score.weightedTotal !== R.score.weightedTotal ? T.score.weightedTotal - R.score.weightedTotal : R.origin === "hybrid_merged" && T.origin !== "hybrid_merged" ? -1 : T.origin === "hybrid_merged" && R.origin !== "hybrid_merged" ? 1 : R.candidateId.localeCompare(T.candidateId));
  const p = m.every(
    (R) => R.score.weightedTotal < 70 || R.score.hardViolations.length > 0
  ), u = m[0], g = m[1], I = g ? u.score.weightedTotal - g.score.weightedTotal : u.score.weightedTotal, { rationaleZh: y, failingQcItemsZh: A } = os(
    m,
    p,
    I,
    c
  ), C = n.conflictId ?? `conf_${de(`${e.id}:${e.revision}:${r.map((R) => R.patchId).join("|")}`).slice(0, 10)}`, N = p ? "all_fail_qc" : I < c.minLeadMargin ? "escalated_manual" : "open", S = lt.parse({
    conflictId: C,
    domains: l,
    baseRevision: e.revision,
    status: N,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: p ? null : u.candidateId,
    leadMargin: I,
    rationaleZh: y,
    ...A ? { failingQcItemsZh: A } : {},
    ...n.cascadingEvents && n.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...n.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), E = le(S, {
    createdAtIso: s
  });
  return {
    session: S,
    needsMeCard: E,
    elapsedMs: Date.now() - a
  };
}
function Hf(e, t, n, a = {}) {
  const r = ye.parse(n), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
  for (const d of t.sourcePatches)
    c.set(d.patchId, d);
  c.set(r.patchId, r);
  const i = [
    ...t.cascadingEvents ?? [],
    {
      patchId: r.patchId,
      authorBotId: r.authorBotId,
      mergedAtIso: s,
      reasonCode: "CASCADING_CONFLICT"
    }
  ];
  return vu(e, Array.from(c.values()), {
    ...a,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const bu = h({
  conflictId: o().min(1),
  executionMode: b([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: H,
  actor: o().min(1).optional(),
  chosenCandidateId: o().min(1).optional(),
  arbiterActor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function yu(e, t) {
  return t.some((n) => e.has(n.clipId));
}
function jf(e, t) {
  const n = bu.safeParse(t);
  if (!n.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${n.error.issues.map((w) => w.message).join("；")}`
    };
  const a = n.data, r = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), s = a.executionMode === "auto_if_authorized" || a.executionMode === "auto_with_guardrails";
  if (a.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `工程版本已变更为 r${e.revision}（请求预期 r${a.expectedRevision}），请重新拉取冲突评分后再确认。`
    };
  if (!s && a.actor !== "human-workbench")
    return {
      ok: !1,
      statusCode: 403,
      code: "UNAUTHORIZED_APPLY",
      messageZh: `仅创作者工作台（human-workbench）可执行人工冲突采纳，已拦截未授权角色「${a.actor ?? "未知"}」（UNAUTHORIZED_APPLY）。`
    };
  const c = e.conflictSessions ?? [], i = c.find((w) => w.conflictId === a.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${a.conflictId}」，工程未做任何修改。`
    };
  const d = lt.safeParse(i);
  if (!d.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突会话结构无效：${d.error.issues.map((w) => w.message).join("；")}`
    };
  const l = d.data;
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
  const m = ho.safeParse(
    e.autoApprovePolicy ?? Zo
  );
  if (s && !m.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: le(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const p = m.success ? m.data : Zo, u = l.candidates.map(
    (w) => {
      const W = ye.parse(w.patchPayload), Xe = w.origin === "hybrid_merged" && w.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, St = qo(
        e,
        W,
        w.origin,
        void 0,
        { allowHybridSynergy: Xe }
      );
      return co.parse({
        ...w,
        hasDestructiveDelete: St.hasDestructiveDelete,
        hasNarrativeRewrite: St.hasNarrativeRewrite,
        score: St.score,
        patchPayload: W
      });
    }
  );
  u.sort((w, W) => W.score.weightedTotal !== w.score.weightedTotal ? W.score.weightedTotal - w.score.weightedTotal : w.origin === "hybrid_merged" && W.origin !== "hybrid_merged" ? -1 : W.origin === "hybrid_merged" && w.origin !== "hybrid_merged" ? 1 : w.candidateId.localeCompare(W.candidateId));
  const g = u.every(
    (w) => w.score.weightedTotal < 70 || w.score.hardViolations.length > 0
  ), I = u[0], y = u[1], A = y ? I.score.weightedTotal - y.score.weightedTotal : I.score.weightedTotal, { rationaleZh: C, failingQcItemsZh: N } = os(
    u,
    g,
    A,
    p
  ), S = lt.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: g ? null : I.candidateId,
    leadMargin: A,
    rationaleZh: C,
    ...N ? { failingQcItemsZh: N } : {},
    status: g ? "all_fail_qc" : l.status
  }), E = new Set(l.sourcePatches.map((w) => w.patchId)), R = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((w) => w.clipId) : l.sourcePatches.flatMap(
      (w) => Bt(e, w).map((W) => W.clipId)
    )
  ), T = (e.pendingBotPatches ?? []).find((w) => {
    if (E.has(w.patchId)) return !1;
    const W = Bt(e, w);
    return yu(R, W);
  }), D = c.find((w) => w.conflictId === l.conflictId || !w.touchedKeys.some(
    (Xe) => R.has(Xe.clipId)
  ) ? !1 : w.status === "open" || w.status === "pending_decision" || w.status === "resolved" && w.baseRevision >= l.baseRevision);
  if (T || D)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: le(
        { ...S, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let O, k;
  if (s) {
    if (p.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: le(S, {
          extraWarningZh: "自动合入已关闭（默认保护），需你亲自选择方案。",
          createdAtIso: r
        })
      };
    if (!a.arbiterActor || !p.allowedArbiterBotIds.includes(a.arbiterActor) || a.actor !== void 0 && a.actor !== "human-workbench" && a.actor !== a.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${a.arbiterActor ?? a.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
        needsMeCard: le(S, {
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
        needsMeCard: le(
          { ...S, status: "escalated_manual" },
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
        needsMeCard: le(
          { ...S, status: "all_fail_qc" },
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
        needsMeCard: le(S, {
          extraWarningZh: "当前冲突会话已回滚，禁止自动合入。",
          createdAtIso: r
        })
      };
    if (I.hasDestructiveDelete || I.hasNarrativeRewrite === !0)
      return {
        ok: !1,
        statusCode: 409,
        code: "ESCALATED_DESTRUCTIVE_CHANGE",
        messageZh: "最优候选包含破坏性删轨/大幅裁切或主线叙事重写，强制升级为人工确认（ESCALATED_DESTRUCTIVE_CHANGE）。",
        needsMeCard: le(
          { ...S, status: "escalated_manual" },
          {
            extraWarningZh: "涉及破坏性修改或主线叙事变动，已暂停自动合入。",
            createdAtIso: r
          }
        )
      };
    if (I.score.hardViolations.length > 0)
      return {
        ok: !1,
        statusCode: 409,
        code: "HARD_QC_VIOLATION_BLOCKED",
        messageZh: `最优候选存在硬性质检违规（${I.score.hardViolations.join(", ")}），禁止自动合入。`,
        needsMeCard: le(S, {
          extraWarningZh: "存在硬性质检违规，需人工确认。",
          createdAtIso: r
        })
      };
    if (I.score.weightedTotal < p.minOutcomeScore)
      return {
        ok: !1,
        statusCode: 409,
        code: "OUTCOME_SCORE_BELOW_THRESHOLD",
        messageZh: `最优候选得分 ${I.score.weightedTotal} 低于自动审批门槛 ${p.minOutcomeScore}，已转交人工确认。`,
        needsMeCard: le(
          { ...S, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (y && A < p.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${A}（低于门槛 +${p.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: le(
          { ...S, status: "escalated_manual" },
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
        needsMeCard: le(S, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    O = I, k = `bot_auto:${a.arbiterActor}`;
  } else {
    const w = a.chosenCandidateId ?? S.recommendedCandidateId;
    if (O = u.find(
      (W) => W.candidateId === w
    ), !O)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${a.conflictId}」中找到候选方案「${String(w)}」。`
      };
    k = "human_manual";
  }
  if (O.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${O.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const L = `aud_${de(`${l.conflictId}:${O.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, P = `snap_${de(`${L}:${e.revision}`).slice(0, 12)}`, j = Ja.parse({
    snapshotId: P,
    conflictId: l.conflictId,
    auditId: L,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: ne(e.tracks),
    nodeGraphs: ne(e.nodeGraphs),
    luts: ne(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: ne(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: ne(e.voiceProfiles) } : {},
    pendingBotPatches: ne(e.pendingBotPatches ?? []),
    rolledBackProposals: ne(l.sourcePatches)
  }), U = $n(
    e,
    {
      ...O.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), M = (U.pendingBotPatches ?? []).filter(
    (w) => !E.has(w.patchId)
  ), F = u.find(
    (w) => w.candidateId !== O.candidateId
  ), Z = F ? `${O.score.weightedTotal} vs ${F.score.weightedTotal} (delta ${O.score.weightedTotal - F.score.weightedTotal >= 0 ? "+" : ""}${O.score.weightedTotal - F.score.weightedTotal})` : `${O.score.weightedTotal}/100`, q = Xa.parse({
    auditId: L,
    conflictId: l.conflictId,
    resolvedBy: k,
    conflictingActors: [...new Set(l.sourcePatches.map((w) => w.authorBotId))],
    chosenCandidateId: O.candidateId,
    scoreDeltaSummary: Z,
    rationaleZh: S.rationaleZh,
    preMergeSnapshotId: P,
    resolvedAtIso: r,
    appliedRevision: U.revision,
    policySnapshot: ne(p)
  }), pe = c.map(
    (w) => w.conflictId === l.conflictId ? lt.parse({
      ...S,
      status: "resolved",
      resolvedAuditId: L,
      updatedAtIso: r
    }) : w
  ), ie = (U.pendingNeedsMeCards ?? []).filter(
    (w) => w.conflictId !== l.conflictId
  ), J = Ue.parse({
    ...U,
    pendingBotPatches: M,
    conflictSessions: pe,
    conflictAuditLog: [...U.conflictAuditLog ?? [], q],
    conflictSnapshots: [...(U.conflictSnapshots ?? []).slice(-19), j],
    pendingNeedsMeCards: ie
  }), _e = ut(
    J.conflictAuditLog[J.conflictAuditLog.length - 1]
  );
  for (const w of J.conflictAuditLog ?? [])
    ut(w);
  for (const w of J.conflictSnapshots ?? [])
    ut(w);
  return {
    ok: !0,
    resolvedBy: k,
    auditRecord: _e,
    chosenCandidate: O,
    project: J
  };
}
const ku = h({
  auditId: o().min(1),
  expectedRevision: H,
  actor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function Kf(e, t) {
  const n = Date.now(), a = ku.safeParse(t);
  if (!a.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_AUDIT_ID",
      messageZh: "请提供有效的审计记录 ID（auditId）与工程版本号（expectedRevision）以执行冲突回滚。"
    };
  const { auditId: r, expectedRevision: s, actor: c } = a.data, i = a.data.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (c !== "human-workbench")
    return {
      ok: !1,
      statusCode: 403,
      code: "UNAUTHORIZED_APPLY",
      messageZh: `仅创作者工作台（human-workbench）可执行冲突回滚，已拦截未授权角色「${c ?? "未知"}」（UNAUTHORIZED_APPLY）。`
    };
  if (s !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `工程版本已变更为 r${e.revision}（请求预期 r${s}），无法执行过期回滚（REVISION_CONFLICT）。`
    };
  const d = e.conflictAuditLog ?? [], l = d.findIndex((O) => O.auditId === r), m = l >= 0 ? d[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const p = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (O) => O.conflictId === m.conflictId
  );
  if (p.has(r) || u?.resolvedAuditId === r && u.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const g = (e.conflictSnapshots ?? []).find(
    (O) => O.snapshotId === m.preMergeSnapshotId
  );
  if (!g)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const I = m.appliedRevision ?? g.baseRevision + 1, y = d.slice(l + 1).some((O) => !p.has(O.auditId));
  if (e.revision !== I || y)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${I}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const A = H.parse(e.revision + 1), C = /* @__PURE__ */ new Map();
  for (const O of g.pendingBotPatches)
    C.set(O.patchId, {
      ...ne(O),
      expectedRevision: A,
      mode: "propose_only"
    });
  for (const O of g.rolledBackProposals)
    C.set(O.patchId, {
      ...ne(O),
      expectedRevision: A,
      mode: "propose_only"
    });
  const N = Array.from(C.values()), S = (e.conflictSessions ?? []).map(
    (O) => O.conflictId === m.conflictId ? lt.parse({
      ...O,
      status: "rolled_back",
      baseRevision: A,
      sourcePatches: O.sourcePatches.map((k) => ({
        ...ne(k),
        expectedRevision: A,
        mode: "propose_only"
      })),
      candidates: O.candidates.map((k) => ({
        ...ne(k),
        patchPayload: {
          ...ne(k.patchPayload),
          expectedRevision: A,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : O
  ), E = S.find(
    (O) => O.conflictId === m.conflictId
  ), R = (e.pendingNeedsMeCards ?? []).filter(
    (O) => O.conflictId !== m.conflictId
  ), T = E ? [
    ...R,
    le(E, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : R, D = Ue.parse({
    ...e,
    revision: A,
    updatedAt: i,
    tracks: ne(g.tracks),
    nodeGraphs: ne(g.nodeGraphs),
    luts: ne(g.luts),
    audioMixSpec: g.audioMixSpec ? ne(g.audioMixSpec) : void 0,
    voiceProfiles: g.voiceProfiles ? ne(g.voiceProfiles) : void 0,
    pendingBotPatches: N,
    conflictSessions: S,
    pendingNeedsMeCards: T,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const O of D.conflictAuditLog ?? [])
    ut(O);
  return {
    ok: !0,
    restoredSnapshotId: g.snapshotId,
    restoredProposalIds: g.rolledBackProposals.map((O) => O.patchId),
    elapsedMs: Date.now() - n,
    project: D
  };
}
function Qe(e, t, n, a) {
  try {
    const r = be(e), s = be(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return a.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: n,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function Cu(e) {
  const t = new Set(e.nodes.map((c) => c.id)), n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const c of e.nodes)
    n.set(c.id, 0), a.set(c.id, []);
  for (const c of e.edges) {
    if (!t.has(c.fromNodeId) || !t.has(c.toNodeId))
      continue;
    const i = a.get(c.fromNodeId);
    i && i.push(c.toNodeId), n.set(c.toNodeId, (n.get(c.toNodeId) ?? 0) + 1);
  }
  const r = [];
  for (const [c, i] of n.entries())
    i === 0 && r.push(c);
  const s = [];
  for (; r.length > 0; ) {
    const c = r.shift();
    if (c === void 0) break;
    s.push(c);
    const i = a.get(c) ?? [];
    for (const d of i) {
      const l = (n.get(d) ?? 0) - 1;
      n.set(d, l), l === 0 && r.push(d);
    }
  }
  if (s.length !== t.size) {
    const c = new Set(s);
    return {
      hasCycle: !0,
      cycleNodeIds: [...t].filter((d) => !c.has(d)),
      topologicalOrder: s
    };
  }
  return {
    hasCycle: !1,
    cycleNodeIds: [],
    topologicalOrder: s
  };
}
function Au(e) {
  const t = [], n = Ue.safeParse(e);
  if (!n.success) {
    for (const m of n.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: m.path.join(".") || "project",
        message: m.message
      });
    return { valid: !1, issues: t };
  }
  const a = (m, p, u, g) => {
    m.has(p) ? t.push({
      code: "DUPLICATE_ID",
      path: u,
      message: `Duplicate ${g} id "${p}"`
    }) : m.add(p);
  }, r = /* @__PURE__ */ new Set();
  e.luts.forEach((m, p) => {
    a(r, m.id, `luts[${p}].id`, "CubeLut3D");
  });
  const s = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((m, p) => {
    a(s, m.id, `nodeGraphs[${p}].id`, "NodeGraph");
    const u = /* @__PURE__ */ new Set();
    let g = !1;
    m.nodes.forEach((A, C) => {
      a(
        u,
        A.id,
        `nodeGraphs[${p}].nodes[${C}].id`,
        "CompositorNode"
      ), A.kind === "output" && (g = !0), A.kind === "lut_3d" && A.params.lutId !== null && (r.has(A.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${p}].nodes[${C}].params.lutId`,
        message: `LUT node "${A.id}" references missing CubeLut3D "${A.params.lutId}"`
      }));
    }), g || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${p}].nodes`,
      message: `NodeGraph "${m.id}" must contain at least one output node`
    });
    const I = /* @__PURE__ */ new Set();
    m.edges.forEach((A, C) => {
      a(
        I,
        A.id,
        `nodeGraphs[${p}].edges[${C}].id`,
        "CompositorEdge"
      ), u.has(A.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${p}].edges[${C}].fromNodeId`,
        message: `Edge "${A.id}" references missing fromNodeId "${A.fromNodeId}"`
      }), u.has(A.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${p}].edges[${C}].toNodeId`,
        message: `Edge "${A.id}" references missing toNodeId "${A.toNodeId}"`
      }), A.fromNodeId === A.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${p}].edges[${C}]`,
        message: `Edge "${A.id}" forms a self-loop on node "${A.fromNodeId}"`
      });
    });
    const y = Cu(m);
    y.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${p}].edges`,
      message: `NodeGraph "${m.id}" contains a cycle involving nodes: ${y.cycleNodeIds.join(", ")}`
    });
  });
  const c = (m, p) => {
    const u = m.settings.fps;
    m.playhead.value < 0 && t.push({
      code: "NEGATIVE_TIMELINE_START",
      path: `${p}playhead.value`,
      message: `Project playhead cannot be negative (${m.playhead.value})`
    }), Qe(m.playhead.rate, u, `${p}playhead.rate`, t) || t.push({
      code: "RATE_MISMATCH",
      path: `${p}playhead.rate`,
      message: `Project playhead rate (${m.playhead.rate}) does not match project.settings.fps (${u})`
    });
    const g = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), N = /* @__PURE__ */ new Set();
    m.tracks.forEach((S, E) => {
      a(g, S.id, `${p}tracks[${E}].id`, "Track"), S.markers.forEach((T, D) => {
        a(
          A,
          T.id,
          `${p}tracks[${E}].markers[${D}].id`,
          "Marker"
        );
      });
      const R = [];
      if (S.clips.forEach((T, D) => {
        const O = `${p}tracks[${E}].clips[${D}]`;
        if (a(I, T.id, `${O}.id`, "Clip"), T.timelineStart.value < 0 && t.push({
          code: "NEGATIVE_TIMELINE_START",
          path: `${O}.timelineStart.value`,
          message: `Clip "${T.id}" has negative timelineStart (${T.timelineStart.value})`
        }), Qe(
          T.timelineStart.rate,
          u,
          `${O}.timelineStart.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${O}.timelineStart.rate`,
          message: `Clip "${T.id}" timelineStart.rate (${T.timelineStart.rate}) does not match project.settings.fps (${u})`
        }), Qe(
          T.sourceRange.startTime.rate,
          T.sourceRange.duration.rate,
          `${O}.sourceRange.duration.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${O}.sourceRange.duration.rate`,
          message: `Clip "${T.id}" sourceRange startTime.rate (${T.sourceRange.startTime.rate}) differs from duration.rate (${T.sourceRange.duration.rate})`
        }), T.sourceRange.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${O}.sourceRange.duration.value`,
            message: `Clip "${T.id}" must have positive duration (received ${T.sourceRange.duration.value})`
          });
        else
          try {
            const P = B(
              T.timelineStart,
              T.sourceRange.duration
            );
            to(P), to(T.sourceRange), R.push({
              clipId: T.id,
              index: D,
              range: P
            });
          } catch (P) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${O}.timelineStart`,
              message: P instanceof Error ? P.message : String(P)
            });
          }
        T.nodeGraphId && !s.has(T.nodeGraphId) && t.push({
          code: "MISSING_NODE_GRAPH",
          path: `${O}.nodeGraphId`,
          message: `Clip "${T.id}" references unknown nodeGraphId "${T.nodeGraphId}"`
        });
        const k = [], L = /* @__PURE__ */ new Set();
        T.takes.forEach((P, j) => {
          const U = `${O}.takes[${j}]`;
          a(y, P.id, `${U}.id`, "TakeCandidate"), L.add(P.id), P.clipId !== T.id && t.push({
            code: "TAKE_CLIP_MISMATCH",
            path: `${U}.clipId`,
            message: `Take "${P.id}" has clipId "${P.clipId}" but belongs to clip "${T.id}"`
          }), P.status === "active" && k.push(P.id);
        }), k.length > 1 && t.push({
          code: "MULTIPLE_ACTIVE_TAKES",
          path: `${O}.takes`,
          message: `Clip "${T.id}" has multiple active takes: ${k.join(", ")}`
        }), T.activeTakeId ? L.has(T.activeTakeId) ? k.includes(T.activeTakeId) || t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${O}.activeTakeId`,
          message: `Clip "${T.id}" activeTakeId "${T.activeTakeId}" does not have status="active"`
        }) : t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${O}.activeTakeId`,
          message: `Clip "${T.id}" activeTakeId "${T.activeTakeId}" does not exist in clip.takes`
        }) : k.length > 0 && t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${O}.activeTakeId`,
          message: `Clip "${T.id}" has active take "${k[0]}" but activeTakeId is unset`
        }), T.markers.forEach((P, j) => {
          a(
            A,
            P.id,
            `${O}.markers[${j}].id`,
            "Marker"
          );
        }), T.beatMarkers.forEach((P, j) => {
          const U = `${O}.beatMarkers[${j}]`;
          a(N, P.id, `${U}.id`, "AudioBeatMarker"), Qe(P.time.rate, u, `${U}.time.rate`, t) || t.push({
            code: "RATE_MISMATCH",
            path: `${U}.time.rate`,
            message: `AudioBeatMarker "${P.id}" time.rate (${P.time.rate}) does not match project.settings.fps (${u})`
          });
        }), T.subtitleCues.forEach((P, j) => {
          const U = `${O}.subtitleCues[${j}]`;
          if (a(C, P.id, `${U}.id`, "SubtitleCue"), P.range.startTime.value < 0 && t.push({
            code: "SUBTITLE_CUE_OUT_OF_RANGE",
            path: `${U}.range.startTime.value`,
            message: `SubtitleCue "${P.id}" has negative start time`
          }), P.range.duration.value <= 0)
            t.push({
              code: "NON_POSITIVE_DURATION",
              path: `${U}.range.duration.value`,
              message: `SubtitleCue "${P.id}" must have positive duration`
            });
          else
            try {
              to(P.range);
            } catch (M) {
              t.push({
                code: "INVALID_TIME_RANGE",
                path: `${U}.range`,
                message: M instanceof Error ? M.message : String(M)
              });
            }
          (!Qe(
            P.range.startTime.rate,
            u,
            `${U}.range.startTime.rate`,
            t
          ) || !Qe(
            P.range.duration.rate,
            u,
            `${U}.range.duration.rate`,
            t
          )) && t.push({
            code: "RATE_MISMATCH",
            path: `${U}.range`,
            message: `SubtitleCue "${P.id}" range rate must match project.settings.fps (${u})`
          });
        });
      }), S.kind === "video" || S.kind === "subtitle")
        for (let T = 0; T < R.length; T++)
          for (let D = T + 1; D < R.length; D++) {
            const O = R[T], k = R[D];
            if (O && k)
              try {
                Jo(O.range, k.range) && t.push({
                  code: "OVERLAPPING_CLIPS",
                  path: `${p}tracks[${E}].clips[${k.index}]`,
                  message: `Clip "${k.clipId}" overlaps clip "${O.clipId}" on ${S.kind} track "${S.id}"`
                });
              } catch (L) {
                t.push({
                  code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                  path: `${p}tracks[${E}].clips[${k.index}]`,
                  message: L instanceof Error ? L.message : String(L)
                });
              }
          }
    });
  };
  if (c({ settings: e.settings, playhead: e.playhead, tracks: e.tracks }, ""), e.timelines?.length) {
    const m = /* @__PURE__ */ new Set();
    e.timelines.forEach((p, u) => {
      a(m, p.id, `timelines[${u}].id`, "TimelineSequence"), c(p, `timelines[${u}].`);
    }), (!e.activeTimelineId || !m.has(e.activeTimelineId)) && t.push({
      code: "INVALID_ACTIVE_TIMELINE",
      path: "activeTimelineId",
      message: `activeTimelineId "${e.activeTimelineId ?? ""}" does not match any timeline in project.timelines`
    });
  }
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((m, p) => {
    a(
      i,
      m.id,
      `generationBatches[${p}].id`,
      "GenerationBatch"
    ), m.variants.forEach((u, g) => {
      a(
        d,
        u.id,
        `generationBatches[${p}].variants[${g}].id`,
        "TakeVariant"
      );
    });
  });
  const l = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((m, p) => {
    a(
      l,
      m.id,
      `exportManifests[${p}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function ns(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function Tu(e, t, n) {
  const a = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(n) && n > 0 ? n : 24;
  return Math.max(1, Math.round(a / r * s));
}
const Xt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function zf(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), n = Tu(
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
      toleranceFrames: n
    };
  const a = /* @__PURE__ */ new Map(), r = (u, g) => {
    if (!Number.isFinite(u) || u < 0) return;
    const I = Math.round(u), y = a.get(I);
    (y === void 0 || Xt[g] < Xt[y]) && a.set(I, g);
  };
  r(e.playheadFrame, "playhead");
  for (const u of e.clipEdgeFrames) r(u, "clip_edge");
  for (const u of e.downbeatFrames) r(u, "downbeat");
  const s = Array.from(a.keys()).sort((u, g) => u - g);
  if (s.length === 0)
    return {
      frame: t,
      snapped: !1,
      guideFrame: null,
      source: null,
      toleranceFrames: n
    };
  let c = 0, i = s.length;
  for (; c < i; ) {
    const u = c + i >>> 1;
    s[u] < t ? c = u + 1 : i = u;
  }
  const d = [c - 1, c, c + 1];
  let l = null, m = 1 / 0, p = null;
  for (const u of d) {
    if (u < 0 || u >= s.length) continue;
    const g = s[u], I = Math.abs(g - t);
    if (I > n) continue;
    const y = a.get(g);
    (l === null || I < m || I === m && p !== null && Xt[y] < Xt[p]) && (l = g, m = I, p = y);
  }
  return l === null ? {
    frame: t,
    snapped: !1,
    guideFrame: null,
    source: null,
    toleranceFrames: n
  } : {
    frame: l,
    snapped: !0,
    guideFrame: l,
    source: p,
    toleranceFrames: n
  };
}
function qf(e) {
  const t = ns(e.fps), n = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), a = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const g = e.currentStartFrame - e.currentSourceInFrame, I = 0, y = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, A = Math.max(
      I,
      g,
      y
    ), C = Math.max(A, e.currentEndFrame - t);
    let N = a, S = null;
    a < A ? (N = A, A === y && y > I && y >= g ? S = "neighbor_bound" : A === g && g > 0 ? S = "source_in_bound" : a < 0 ? S = "timeline_zero" : S = "source_in_bound") : a > C && (N = C, S = "min_duration");
    const E = N - e.currentStartFrame, R = Math.max(0, e.currentSourceInFrame + E);
    return {
      clampedFrame: N,
      nextStartFrame: N,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: R,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: N !== a,
      clampReason: S
    };
  }
  const r = e.currentStartFrame + t, s = Math.max(
    0,
    n - e.currentSourceOutFrame
  ), c = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, d = Math.max(
    r,
    Math.min(c, i)
  );
  let l = a, m = null;
  a < r ? (l = r, m = "min_duration") : a > d && (l = d, m = i < c ? "neighbor_bound" : "source_out_bound");
  const p = l - e.currentEndFrame, u = Math.min(
    n,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + p)
  );
  return {
    clampedFrame: l,
    nextStartFrame: e.currentStartFrame,
    nextEndFrame: l,
    nextSourceInFrame: e.currentSourceInFrame,
    nextSourceOutFrame: u,
    clamped: l !== a,
    clampReason: m
  };
}
function Mt(e) {
  return JSON.parse(JSON.stringify(e));
}
function Eu(e, t) {
  const n = be(e), a = be(t);
  return n.num === a.num && n.den === a.den;
}
function ae(e, t) {
  return Eu(e.rate, t) ? { value: e.value, rate: t } : Xo(e, t, "nearest");
}
function he(e, t) {
  return Math.max(1, ae(e.sourceRange.duration, t).value);
}
function ct(e, t) {
  return Math.max(0, ae(e.sourceRange.startTime, t).value);
}
function uo(e, t) {
  const n = ct(e, t) + he(e, t);
  if (e.mediaRef.availableRange) {
    const r = ae(to(e.mediaRef.availableRange), t).value;
    return Math.max(n, r);
  }
  const a = e.metadata?.mediaDurationFrames;
  return typeof a == "number" && Number.isFinite(a) && a > 0 ? Math.max(n, Math.round(a)) : n;
}
function Ru(e) {
  return e === "take-candidates" ? "take" : e;
}
function Ge(e, t) {
  const n = e.find((i) => i.id === t);
  if (n) return n;
  const a = t.trim().toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(a);
  if (!r) return;
  const s = r[1], c = Number.parseInt(r[2] ?? "1", 10);
  if (!(c < 1)) {
    if (s === "V")
      return e.filter((i) => i.kind === "video")[c - 1];
    if (s === "T")
      return e.filter((i) => i.kind === "take-candidates")[c - 1];
    if (s === "A")
      return e.filter((i) => i.kind === "audio")[c - 1];
    if (s === "S")
      return e.filter((i) => i.kind === "subtitle")[c - 1];
  }
}
function as(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const n = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return n && n.length > 0 ? `media_${n}` : `media_${e.id}`;
}
function ga(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Pe(e) {
  e.sort((t, n) => t.timelineStart.value !== n.timelineStart.value ? t.timelineStart.value - n.timelineStart.value : t.id.localeCompare(n.id));
}
function Jt(e, t, n) {
  t !== 0 && (e.markers = e.markers.map((a) => {
    const r = ae(a.time, n);
    return {
      ...a,
      time: $(Math.max(0, r.value + t), n)
    };
  }), e.subtitleCues = e.subtitleCues.map((a) => ({
    ...a,
    range: B(
      $(
        Math.max(0, ae(a.range.startTime, n).value + t),
        n
      ),
      a.range.duration
    )
  })));
}
function is(e) {
  const t = e.settings.fps, n = [];
  for (const a of e.tracks) {
    if (a.kind !== "video" || a.clips.length === 0) continue;
    const r = [...a.clips].sort(
      (i, d) => i.timelineStart.value - d.timelineStart.value
    ), s = r[0];
    s.timelineStart.value > 0 && n.push({
      trackId: a.id,
      startFrame: 0,
      endFrame: s.timelineStart.value
    });
    let c = s.timelineStart.value + he(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && n.push({
        trackId: a.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + he(d, t));
    }
  }
  return n;
}
function ss(e) {
  const t = e.settings.fps, n = Math.max(1, Math.round(t)), a = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = as(s);
        a.has(c) || a.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: ga(s.mediaRef.kind),
          durationFrames: uo(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          a.has(d) || a.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: ga(i.mediaRef.kind),
            durationFrames: uo(s, t)
          });
        }
      }
  for (const r of e.generationBatches)
    for (const s of r.variants) {
      if (s.status !== "succeeded" || !s.assetUri) continue;
      const c = `media_${s.id}`;
      a.has(c) || a.set(c, {
        mediaAssetId: c,
        label: `${s.modelName} 候选镜头`,
        kind: s.assetUri.endsWith(".png") ? "image" : "video",
        durationFrames: Math.max(1, Math.round(r.durationSeconds * n))
      });
    }
  return Array.from(a.values());
}
function rs(e, t = {}) {
  const n = e.settings.fps;
  let r = Math.max(1, Math.round(n)) * 15;
  const s = [], c = [], i = [];
  for (const y of e.tracks) {
    const A = [];
    for (const C of y.clips) {
      const N = Math.max(0, ae(C.timelineStart, n).value), S = he(C, n), E = N + S, R = ct(C, n), T = R + S;
      E > r && (r = E), A.push({
        clipId: C.id,
        label: C.name,
        mediaAssetId: as(C),
        startFrame: N,
        endFrame: E,
        sourceInFrame: R,
        sourceOutFrame: T
      });
      for (const D of C.subtitleCues) {
        const O = Math.max(0, ae(D.range.startTime, n).value), k = Math.max(1, ae(D.range.duration, n).value), L = O + k;
        L > r && (r = L), c.push({
          cueId: D.id,
          startFrame: O,
          endFrame: L,
          text: D.text
        });
      }
      if (y.kind === "audio" && C.enabled)
        for (const D of C.beatMarkers) {
          const O = $t(C.timelineStart, D.time, n), k = Math.max(0, ae(O, n).value);
          i.push({
            frame: k,
            kind: D.isDownbeat ? "downbeat" : "beat",
            strength: D.strength
          });
        }
    }
    if (y.kind === "audio") {
      for (const C of y.markers)
        if (C.kind === "beat" && C.beat) {
          const N = Math.max(0, ae(C.time, n).value);
          i.push({
            frame: N,
            kind: C.beat.isDownbeat ? "downbeat" : "beat",
            strength: C.beat.strength
          });
        }
    }
    s.push({
      trackId: y.id,
      kind: Ru(y.kind),
      name: y.name,
      solo: y.solo,
      mute: y.muted,
      locked: y.locked,
      clips: A
    });
  }
  c.sort(
    (y, A) => y.startFrame !== A.startFrame ? y.startFrame - A.startFrame : y.cueId.localeCompare(A.cueId)
  ), i.sort(
    (y, A) => y.frame !== A.frame ? y.frame - A.frame : y.kind === A.kind ? A.strength - y.strength : y.kind === "downbeat" ? -1 : 1
  );
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = is(e), m = ss(e), p = Hi(e), u = bo(e), g = p.find((y) => y.id === u) ?? p[0], I = p.map((y) => {
    const A = y.tracks.reduce((N, S) => N + S.clips.length, 0), C = y.tracks.reduce(
      (N, S) => S.clips.reduce(
        (E, R) => Math.max(E, fe(R.timelineStart) + fe(R.sourceRange.duration)),
        N
      ),
      0
    );
    return {
      id: y.id,
      name: y.name,
      trackCount: y.tracks.length,
      clipCount: A,
      durationSeconds: Number(C.toFixed(3))
    };
  });
  return Rc.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: n,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, ae(e.playhead, n).value),
    selectedClipIds: d,
    tracks: s,
    subtitles: c,
    beatMarkers: i,
    availableMedia: m,
    gapsDetected: l,
    activeTimelineId: u,
    activeTimelineName: g?.name ?? "主时间轴",
    timelines: I
  });
}
class z extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function Wo(e, t) {
  for (const n of e) {
    const a = n.clips.findIndex((r) => r.id === t);
    if (a >= 0)
      return { track: n, clip: n.clips[a], clipIndex: a };
  }
  return null;
}
function Ee(e, t) {
  if (e.locked)
    throw new z({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function Ia(e, t, n, a, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = B(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Jo(c, t))
        throw new z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: n,
          operationIndex: a,
          messageZh: `片段 ${We(n)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function _a(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.tracks)
    for (const a of n.clips) t.add(a.id);
  return t;
}
function Sa(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_part${n}`); )
    n += 1;
  const a = `${e}_part${n}`;
  return t.add(a), a;
}
function xu(e, t, n, a, r) {
  const s = e.settings.fps, c = ns(s);
  switch (t.op) {
    case "split_clip": {
      const i = Ge(e.tracks, t.trackId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Ee(i, n);
      const d = i.clips.findIndex((T) => T.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: n,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const m = ae(l.timelineStart, s).value, p = he(l, s), u = m + p, g = t.atFrame - m, I = u - t.atFrame;
      if (g < c || I < c)
        throw new z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: n,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const y = _a(e), A = Sa(`${l.id}_part2`, y), C = ct(l, s), N = {
        ...Mt(l),
        sourceRange: B(
          $(C, s),
          $(g, s)
        ),
        timelineStart: $(m, s),
        markers: l.markers.filter(
          (T) => ae(T.time, s).value < t.atFrame
        )
      }, S = l.takes.map((T) => ({
        ...Mt(T),
        id: `${T.id}_${A}`,
        clipId: A
      })), E = l.activeTakeId ? `${l.activeTakeId}_${A}` : null, R = {
        ...Mt(l),
        id: A,
        name: `${l.name} (2)`,
        sourceRange: B(
          $(C + g, s),
          $(I, s)
        ),
        timelineStart: $(t.atFrame, s),
        activeTakeId: E,
        takes: S,
        markers: l.markers.filter(
          (T) => ae(T.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, N, R), Pe(i.clips);
      return;
    }
    case "move_clip": {
      const i = Wo(e.tracks, t.clipId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: n,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const d = Ge(
        e.tracks,
        t.targetTrackId
      );
      if (!d)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (Ee(i.track, n), d.id !== i.track.id && (Ee(d, n), d.kind !== i.track.kind))
        throw new z({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: n,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: n,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = $(t.newStartFrame, s), m = B(
        l,
        i.clip.sourceRange.duration
      );
      Ia(
        d,
        m,
        i.clip.id,
        n,
        d.id === i.track.id ? i.clip.id : void 0
      );
      const p = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, Jt(i.clip, p, s), d.id === i.track.id ? Pe(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), d.clips.push(i.clip), Pe(d.clips));
      return;
    }
    case "trim_clip": {
      const i = Wo(e.tracks, t.clipId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: n,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      Ee(i.track, n);
      const d = i.clip, l = ae(d.timelineStart, s).value, m = he(d, s), p = l + m, u = ct(d, s), g = u + m, I = uo(d, s);
      let y = l, A = p, C = u, N = g;
      if (t.edge === "in") {
        const R = t.newFrame - l;
        y = t.newFrame, C = u + R;
      } else {
        const R = t.newFrame - p;
        A = t.newFrame, N = g + R;
      }
      const S = A - y;
      if (y < 0 || C < 0 || N > I || S < c)
        throw new z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: n,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const E = B(
        $(y, s),
        $(S, s)
      );
      Ia(
        i.track,
        E,
        d.id,
        n,
        d.id
      ), d.timelineStart = $(y, s), d.sourceRange = B(
        $(C, s),
        $(S, s)
      ), Pe(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = Ge(e.tracks, t.trackId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Ee(i, n);
      const d = i.clips.findIndex((u) => u.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: n,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const m = he(l, s), p = ae(l.timelineStart, s).value + m;
      i.clips.splice(d, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= p) {
          const g = Math.max(0, u.timelineStart.value - m), I = g - u.timelineStart.value;
          u.timelineStart = $(g, s), Jt(u, I, s);
        }
      Pe(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = Ge(e.tracks, t.trackId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (Ee(i, n), t.durationFrames < c || t.atFrame < 0)
        throw new z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: n,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = a.find(
        (y) => y.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new z({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: n,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new z({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: n,
            messageZh: "视频轨仅支持插入画面或图片素材，整批修改已原子回滚。"
          });
      }
      let l = t.atFrame;
      if (t.mode === "append") {
        let y = 0;
        for (const A of i.clips)
          y = Math.max(
            y,
            A.timelineStart.value + he(A, s)
          );
        l = y;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const y = B(
          $(l, s),
          $(t.durationFrames, s)
        );
        if (i.clips.some(
          (C) => Jo(
            B(C.timelineStart, C.sourceRange.duration),
            y
          )
        )) {
          for (const C of i.clips)
            if (C.timelineStart.value + he(C, s) > l) {
              const S = C.timelineStart.value + t.durationFrames;
              C.timelineStart = $(S, s), Jt(C, t.durationFrames, s);
            }
        }
      }
      const m = _a(e), p = Sa(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), g = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), I = {
        id: p,
        name: d?.label ?? "新增镜头",
        sourceRange: B(
          $(0, s),
          $(t.durationFrames, s)
        ),
        timelineStart: $(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: u,
          availableRange: B(
            $(0, s),
            $(g, s)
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
      i.clips.push(I), Pe(i.clips);
      return;
    }
    case "close_gaps": {
      const i = Ge(e.tracks, t.trackId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      Ee(i, n), Pe(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const m = he(l, s), p = d - l.timelineStart.value;
        p !== 0 && (l.timelineStart = $(d, s), Jt(l, p, s)), d += m;
      }
      return;
    }
    case "snap_to_beats": {
      const i = Ge(e.tracks, t.trackId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      Ee(i, n);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const g of u.clips)
            for (const I of g.beatMarkers)
              d === "downbeat" && !I.isDownbeat || l.push(
                Math.max(0, ae($t(g.timelineStart, I.time, s), s).value)
              );
      if (l.sort((u, g) => u - g), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      Pe(i.clips);
      const p = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const g = i.clips[u];
        if (m && !m.has(g.id)) continue;
        const I = g.timelineStart.value, y = he(g, s), A = I + y;
        let C = null, N = 1 / 0;
        for (const S of l) {
          const E = Math.abs(S - A);
          E <= p && E < N && (N = E, C = S);
        }
        if (C !== null && C !== A) {
          const S = i.clips[u + 1], E = C - I, R = uo(g, s), T = ct(g, s);
          if (E >= c && T + E <= R)
            if (S) {
              const O = S.timelineStart.value + he(S, s) - C, k = C - S.timelineStart.value, L = ct(S, s) + k;
              O >= c && L >= 0 && (g.sourceRange = B(
                $(T, s),
                $(E, s)
              ), S.timelineStart = $(C, s), S.sourceRange = B(
                $(L, s),
                $(O, s)
              ));
            } else
              g.sourceRange = B(
                $(T, s),
                $(E, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((u) => u.kind === "subtitle");
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: n,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (Ee(i, n), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: n,
          messageZh: "字幕起止帧区间无效，整批修改已原子回滚。"
        });
      let d = i.clips[0];
      if (!d) {
        const u = Math.max(t.endFrame, Math.round(s * 15));
        d = {
          id: "clip_sub_01",
          name: "主字幕",
          sourceRange: B(
            $(0, s),
            $(u, s)
          ),
          timelineStart: $(0, s),
          mediaRef: { uri: "ovs://subtitles/captions.srt", kind: "missing" },
          activeTakeId: null,
          takes: [],
          nodeGraphId: null,
          markers: [],
          subtitleCues: [],
          beatMarkers: [],
          enabled: !0
        }, i.clips.push(d);
      }
      const l = t.cueId ?? `cue_${de(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: B(
          $(t.startFrame, s),
          $(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, p = d.subtitleCues.findIndex(
        (u) => u.id === l
      );
      p >= 0 ? d.subtitleCues.splice(p, 1, m) : d.subtitleCues.push(m), d.subtitleCues.sort(
        (u, g) => Us(u.range.startTime, g.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = Ge(e.tracks, t.trackId);
      if (!i)
        throw new z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new z({
          ok: !1,
          statusCode: 423,
          code: "TRACK_LOCKED",
          trackId: i.id,
          operationIndex: n,
          messageZh: `目标轨道 ${i.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
        });
      t.flag === "solo" ? i.solo = t.value : t.flag === "mute" ? i.muted = t.value : i.locked = t.value;
      return;
    }
  }
}
function ds(e, t, n) {
  const a = Mt(e), r = ss(a);
  try {
    for (let l = 0; l < t.length; l += 1)
      xu(
        a,
        t[l],
        l,
        r,
        n
      );
  } catch (l) {
    if (l instanceof z)
      return l.failure;
    throw l;
  }
  const s = Au(a), c = is(a), i = s.issues.filter(
    (l) => l.code.includes("OVERLAP")
  ).length, d = s.issues.filter(
    (l) => l.code.includes("NEGATIVE") || l.code.includes("BOUNDS") || l.code.includes("DURATION")
  ).length;
  return s.valid ? {
    ok: !0,
    simulatedProject: a,
    selfQc: {
      valid: s.valid && i === 0 && d === 0,
      gapCount: c.length,
      overlapCount: i,
      outOfBoundsCount: d
    }
  } : {
    ok: !1,
    statusCode: 400,
    code: "INVALID_FRAME_RANGE",
    messageZh: `时间线自检未通过（${s.issues[0]?.message ?? "边界异常"}），整批修改已原子回滚。`
  };
}
function Nu(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function Wf(e, t) {
  const n = Date.now();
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
  const r = xc.safeParse(t);
  if (!r.success) {
    const S = r.error.issues.some(
      (E) => Nu(E.path)
    );
    return {
      ok: !1,
      statusCode: 400,
      code: S ? "INVALID_FRAME_RANGE" : "INVALID_REQUEST",
      messageZh: S ? "时间线帧范围参数无效（帧号必须为非负整数且结束帧大于起始帧），整批提案已拦截。" : `时间线编辑提案格式校验失败：${r.error.issues[0]?.message ?? "非法字段"}`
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
  const c = ds(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = de(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, m = s.operations.filter(
    (S) => S.op === "ripple_delete_clip"
  ), p = m.length > 0;
  let u = null;
  if (p) {
    const S = m.map((R) => {
      const T = Wo(e.tracks, R.clipId);
      return T ? T.clip.name : We(R.clipId);
    }), E = He[s.role];
    u = me.parse({
      decisionId: `needsme_tl_${d}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${E.displayNameZh} 请求波纹删除 ${S.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
      questionZh: "是否确认执行本次删除并自动闭合时间线空隙？",
      options: [
        {
          optionId: `opt_apply_${d}`,
          labelZh: "确认应用并支持 Cmd+Z 撤销",
          recommended: !0,
          actionType: "approve_plan",
          payload: { timelineProposalId: l }
        },
        {
          optionId: `opt_cancel_${d}`,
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
  const g = mi.parse({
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
    selfQc: c.selfQc,
    createdAtIso: i
  }), I = He[s.role], y = {
    botId: s.botId,
    role: s.role,
    displayNameZh: I.displayNameZh,
    colorHex: I.colorHex,
    status: "waiting_approval",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    progressPct: 100,
    updatedAtIso: i,
    ttlMs: 1e4
  }, A = {
    id: `act_tl_${d}`,
    botId: s.botId,
    role: s.role,
    targetAnchor: s.targetAnchor,
    summaryZh: s.actionBubbleZh,
    timestampIso: i,
    proposalId: l
  }, C = Ue.parse({
    ...Mt(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((S) => S.botId !== s.botId),
      y
    ],
    botActions: [...e.botActions ?? [], A].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (S) => S.proposalId !== l
      ),
      g
    ],
    ...u ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (S) => S.decisionId !== u.decisionId
        ),
        u
      ]
    } : {},
    updatedAt: i
  }), N = rs(
    c.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: g,
    appliedToMainTrack: !1,
    requiresNeedsMe: p,
    needsMeCard: u,
    simulatedSnapshot: N,
    project: C,
    elapsedMs: Date.now() - n
  };
}
function Yf(e, t) {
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
  const n = (e.pendingTimelineProposals ?? []).find(
    (l) => l.proposalId === t.proposalId
  );
  if (!n)
    return {
      ok: !1,
      statusCode: 404,
      code: "PROPOSAL_NOT_FOUND",
      messageZh: "未找到待应用的时间线提案。"
    };
  const a = n.operations.some(
    (l) => l.op === "ripple_delete_clip"
  );
  if (n.requiresNeedsMe || a) {
    const l = n.needsMeDecisionId === void 0 || t.approvedDecisionId === void 0 || t.approvedDecisionId === n.needsMeDecisionId;
    if (t.needsMeApproved !== !0 || !l)
      return {
        ok: !1,
        statusCode: 403,
        code: "NEEDS_ME_APPROVAL_REQUIRED",
        messageZh: "不可逆操作保护拦截：该提案包含波纹删除等破坏性操作，必须由创作者在待决策卡片显式点击确认后方可应用。"
      };
  }
  const r = ds(
    e,
    n.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = Ue.parse({
    ...r.simulatedProject,
    revision: c,
    pendingTimelineProposals: (e.pendingTimelineProposals ?? []).filter(
      (l) => l.proposalId !== n.proposalId
    ),
    pendingNeedsMeCards: (e.pendingNeedsMeCards ?? []).filter(
      (l) => l.decisionId !== n.needsMeDecisionId && l.pausedNodeId !== n.proposalId
    ),
    botPresence: (e.botPresence ?? []).map(
      (l) => l.botId === n.botId ? {
        ...l,
        status: "idle",
        actionBubbleZh: `已应用：${n.actionBubbleZh}`,
        updatedAtIso: s
      } : l
    ),
    updatedAt: s
  }), d = rs(i);
  return {
    ok: !0,
    statusCode: 200,
    proposalId: n.proposalId,
    appliedRevision: c,
    project: i,
    snapshot: d,
    selfQc: r.selfQc
  };
}
const Ou = h({
  shotId: o().trim().min(1),
  shotTitle: o().default(""),
  prompt: o().default(""),
  shotSemanticClass: _i.optional(),
  requiresImageToVideo: v().optional(),
  videoIntent: In.optional(),
  startImageUrl: o().trim().min(1).optional(),
  endImageUrl: o().trim().min(1).optional(),
  referenceImageUrls: _(o().trim().min(1)).optional(),
  referenceVideoUrls: _(o().trim().min(1)).optional(),
  referenceAudioUrls: _(o().trim().min(1)).optional(),
  durationSec: f().finite().optional(),
  resolution: Fc.optional(),
  preferredStrengthTags: _(gi).optional(),
  dispatchMode: ui.optional(),
  modelPool: hn.optional(),
  catalog: _(go).optional(),
  hasConfiguredFalKey: v().default(!0),
  offlineMode: v().default(!1),
  remainingBudgetUsd: f().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: v().default(!1)
}).strict(), Mu = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), Pu = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], $u = [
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
], Du = [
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
], wu = [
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
function Lu(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? Pu.some((n) => n.test(t)) ? "brand_endcard" : $u.some((n) => n.test(t)) ? "infographic_motion" : Du.some((n) => n.test(t)) ? "title_typography" : wu.some((n) => n.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function Fu(e, t, n) {
  if (n && n.length > 0)
    return n;
  const a = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && a.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && a.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && a.push("fast_draft"), e === "live_video_hero" ? a.push("cinematic_motion") : e === "still_reference" && a.push("photoreal"), a;
}
function va(e, t, n, a) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return n && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, a * 2), r;
}
function Qt(e) {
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
function Xf(e) {
  const t = Ou.parse(e), n = t.modelPool ?? jc, a = Lu({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (Mu.has(a) && n.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Be.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Qt(a)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Be.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Qt(a)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return Be.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(n.blockedModelIds ?? []), s = new Set(n.pinnedFavoriteModelIds ?? []), c = new Set(
    n.enabledModelIds.filter((M) => !r.has(M))
  );
  if (c.size === 0)
    return Be.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const i = Kc(
    n.customFalEndpoints,
    t.catalog ?? Io
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), l = !!(t.startImageUrl || t.endImageUrl), m = a === "still_reference" ? "image" : "video", p = t.videoIntent ?? (d ? "reference-to-video" : l || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = p === "image-to-video";
  let g = i.filter((M) => !c.has(M.modelId) || M.modality !== m || M.category === "vision" || M.category === "llm" ? !1 : _n(M.modelId) ? m === "video" && Sn(M.modelId) === p : p === "text-to-video" || p === "image-to-video");
  if (u) {
    const M = g.filter((F) => F.supportsImageToVideo);
    M.length > 0 && (g = M);
  }
  if (g.length === 0)
    return Be.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${m === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const I = g.flatMap((M) => {
    const F = Gc(M.modelId, { ...t, catalogEntry: M });
    return F === null ? [] : [{ entry: M, cost: F }];
  }), y = I.length < g.length, A = y ? "报价未知的 fal 模型已跳过。" : "", C = t.remainingBudgetUsd ?? 1 / 0, N = I.filter(({ cost: M }) => M <= C + 1e-12);
  if (N.length === 0) {
    const M = I.length > 0 ? `当前剩余额度（$${C.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Be.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...y ? { pricingUnknown: y } : {},
      rationaleZh: `${M}${A}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const S = `${t.shotTitle} ${t.prompt}`, E = Fu(
    a,
    S,
    t.preferredStrengthTags
  ), R = N.sort((M, F) => {
    const Z = s.has(M.entry.modelId) ? 12 : 0, q = s.has(F.entry.modelId) ? 12 : 0, pe = va(F.entry, E, u, F.cost) + q - (va(M.entry, E, u, M.cost) + Z);
    return pe !== 0 ? pe : M.entry.modelId.localeCompare(F.entry.modelId);
  }), T = t.dispatchMode ?? n.defaultDispatchMode, D = Math.min(3, Math.max(1, n.maxConcurrentCompareModels)), O = T === "multi_model" ? D : 1, k = [];
  let L = 0;
  for (const { entry: M, cost: F } of R) {
    if (k.length >= O) break;
    L + F > C + 1e-12 || (k.push(M), L += F);
  }
  const P = Number(L.toFixed(6)), j = k.length >= 2 ? "fal_multi_model_compare" : "fal_single", U = k.map((M) => M.displayName).join("、");
  return Be.parse({
    shotId: t.shotId,
    shotSemanticClass: a,
    chosenChannel: j,
    selectedModelIds: k.map((M) => M.modelId),
    estimatedCostUsd: P,
    ...y ? { pricingUnknown: y } : {},
    rationaleZh: (j === "fal_multi_model_compare" ? `识别为「${Qt(a)}」，从用户已勾选模型池中并发选择 ${k.length} 路模型对比（${U}），合计预估 $${P.toFixed(2)}。` : `识别为「${Qt(a)}」，从用户已勾选模型池中按需选用「${U}」，预估 $${P.toFixed(2)}。`) + A
  });
}
const Uu = 65536;
h({
  text: o().min(1).max(Uu)
}).strict();
h({
  ok: v(),
  error: o().optional()
}).strict();
const Bu = b([
  "user",
  "virtual_group",
  "side_chat",
  "group_member_mirror"
]), Zu = b([
  "user",
  "assistant",
  "bot",
  "system"
]), Vu = h({
  seq: f().int().min(0),
  entryId: o().min(1),
  source: Bu,
  senderId: o().min(1),
  senderName: o().min(1),
  role: Zu,
  content: o(),
  createdAtIso: o().min(1),
  rootUserMessageId: o().min(1).optional(),
  hopIndex: f().int().min(0).optional(),
  fingerprint: o().min(1),
  roomMessageId: o().min(1).optional(),
  orcaChatId: o().min(1).optional()
}).strict();
h({
  schemaVersion: x(1).default(1),
  projectId: o().min(1),
  nextSeq: f().int().min(0),
  entries: _(Vu),
  memberCursors: G(o().min(1), f().int().min(0)).default({}),
  updatedAtIso: o().min(1).optional()
}).strict();
h({
  botId: o().min(1),
  displayName: o().min(1),
  displayNameZh: o().min(1).optional(),
  alias: o().min(1).optional(),
  mentionHandle: o().min(1).optional(),
  role: o().min(1).optional(),
  paused: v().default(!1),
  isDefaultLead: v().optional()
}).strict();
const Gu = h({
  memberId: o().min(1),
  memberName: o().min(1),
  hopIndex: f().int().min(0),
  turnTag: o().min(1).optional(),
  chainId: o().min(1).optional(),
  startedAtMs: f().int().nonnegative().optional()
}).strict();
h({
  projectId: o().min(1),
  activeChainId: o().min(1).nullable(),
  hopCount: f().int().min(0),
  maxHops: f().int().min(1),
  queuedTargets: _(o().min(1)),
  activeRelays: _(Gu),
  cancelled: v(),
  stoppedReason: o().min(1).optional(),
  updatedAtIso: o().min(1)
}).strict();
export {
  ss as $,
  Oa as A,
  Ki as AESTHETIC_DIMENSION_KEYS,
  mo as AESTHETIC_DIMENSION_SPECS,
  ji as AESTHETIC_RELEASE_GATE_SCORE,
  Nm as ALLOWED_MUTATE_BOT_TOOLS,
  Zn as ASSET_KIND_SUBDIR_MAP,
  Zm as AestheticDimensionKeySchema,
  Je as AestheticDimensionScoreSchema,
  Hm as AestheticDimensionsMapSchema,
  qi as AestheticEvaluationReportSchema,
  jm as AestheticGradeTierSchema,
  zi as AestheticRefinementRoundSchema,
  Im as AgentModelOptionSchema,
  Om as AllowedMutateBotToolSchema,
  Pd as AssetInjectionSummarySchema,
  $a as AssetReferenceKindSchema,
  an as AssetReferenceSchema,
  fe as B,
  Mi as BROADCAST_MENTION_ALIASES,
  vn as BUILTIN_DIRECTOR_SKILL_IDS,
  zc as BuiltinDirectorSkillIdSchema,
  op as C,
  ma as CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD,
  la as CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD,
  Rm as ClientRoleSpecSchema,
  qs as ClipSchema,
  lf as CreateClientHostedTeamInputSchema,
  mf as CreateClientHostedTeamResultSchema,
  xm as CreatedClientRoleRecordSchema,
  Ji as CreativeSimRuleSchema,
  ou as CreativeSimRuleStatusSchema,
  Df as CreativeSimStoreSnapshotSchema,
  Xo as D,
  Fm as DEFAULT_BUILTIN_OVS_SKILLS,
  hp as DEFAULT_UNKNOWN_PRICING_CEILING_USD,
  _o as DIRECTOR_SKILLS_CATALOG,
  xe as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Yc as DirectorSkillCatalogEntrySchema,
  Wc as DirectorSkillUpstreamSourceSchema,
  Qu as E,
  km as EnsureSessionFailureSchema,
  vm as EnsureSessionInputSchema,
  af as EnsureSessionResultSchema,
  ym as EnsureSessionSuccessSchema,
  fn as F,
  nn as FramingAnchorSchema,
  tp as G,
  Fc as H,
  cf as HostSkillDescriptorSchema,
  Ea as I,
  bn as ImportLocalMediaActionSchema,
  gm as InstalledAgentEngineSchema,
  Ma as J,
  ap as K,
  qc as KNOWN_SELECTABLE_SKILL_IDS,
  Xn as KnownSelectableSkillIdSchema,
  sc as L,
  uf as LocalRoleSoulStateSchema,
  bs as M,
  Ds as MATH_EXPLAINER_TEMPLATES,
  Ns as MATH_EXPLAINER_TEMPLATE_IDS,
  ca as MAX_AESTHETIC_REFINEMENT_ROUNDS,
  eu as MAX_SIM_MUTATIONS_PER_CYCLE,
  qu as ManimConnectorProbeResultSchema,
  Ms as MathExplainerEdgeSchema,
  Os as MathExplainerNodeSchema,
  ot as MathExplainerSceneSchema,
  ba as MathExplainerTemplateIdSchema,
  _m as MemberSessionStateSchema,
  Sm as MemberSessionSummarySchema,
  hf as MutateBotToolsInputSchema,
  gf as MutateBotToolsResultSchema,
  Jo as N,
  we as O,
  _l as OVS_CINEMA_QUALITY_INVARIANT_ZH,
  Cp as OVS_UNIVERSAL_PROVIDER_TOOL_DEFINITIONS,
  Ao as OVS_UNIVERSAL_PROVIDER_TOOL_NAMES,
  Gm as ObjectiveAudioStatsSchema,
  On as ObjectiveFrameTelemetrySchema,
  Vm as ObjectiveLumaStatsSchema,
  hm as OrchestrationHostEnvironmentSchema,
  Ho as OvsChatActionSchema,
  Zt as P,
  Md as PlaceOnTrackInputSchema,
  Ue as ProjectDocumentSchema,
  Mn as ProjectSettingsSchema,
  su as ProjectVisualBibleSchema,
  Rd as ProviderAssetKindSchema,
  Td as ProviderAuthStatusSchema,
  gp as ProviderAuthVerifyResultSchema,
  hi as ProviderBalanceSnapshotSchema,
  Oc as ProviderBalanceStatusSchema,
  qn as ProviderInvokeOutputAssetSchema,
  Ed as ProviderModelDescriptorSchema,
  Sp as ProviderModelSchemaResultSchema,
  ei as ProviderModelSourceSchema,
  rn as Q,
  oe as R,
  _f as RED_LINES_ANY_LEVEL_GLOBAL_RE,
  wm as RED_LINES_ANY_LEVEL_RE,
  Ut as ReasoningEffortLevelSchema,
  bm as RecoverableActionKindSchema,
  Vi as RecoverableActionSchema,
  Od as RegisterAsAssetInputSchema,
  sf as RenameSessionResultSchema,
  Em as ResolveRuntimeApprovalInputSchema,
  df as ResolveRuntimeApprovalResultSchema,
  zs as S,
  ua as SIM_ACTIVE_RULE_HARD_CAP,
  tu as SIM_ACTIVE_RULE_SOFT_PRUNE_THRESHOLD,
  pa as SIM_RETRIEVAL_TOP_K,
  lo as SafeAssetIdSchema,
  Nd as SafeAssetIdsSchema,
  pf as SaveLocalRoleSoulInputSchema,
  ff as SaveLocalRoleSoulResultSchema,
  xd as SchemaValidationIssueSchema,
  Gi as SendTurnDeliveryModeSchema,
  Tm as SendTurnFailureSchema,
  Cm as SendTurnInputSchema,
  rf as SendTurnResultSchema,
  Am as SendTurnSuccessSchema,
  Km as SurgicalCritiqueSchema,
  Ks as T,
  Qi as TimelineSequenceSchema,
  Cu as U,
  oi as UniversalApprovalRequestSchema,
  mn as UniversalAssetModalitySchema,
  ti as UniversalProviderBudgetSnapshotSchema,
  yp as UniversalProviderInvokeRequestSchema,
  kp as UniversalProviderInvokeResponseSchema,
  vp as UniversalProviderSearchQuerySchema,
  bp as UniversalProviderSearchResultSchema,
  tn as V,
  np as W,
  Bs as X,
  Xu as Y,
  dc as Z,
  He as _,
  ce as a,
  Hf as a$,
  zf as a0,
  We as a1,
  ns as a2,
  qf as a3,
  Zo as a4,
  Lt as a5,
  so as a6,
  na as a7,
  Gp as a8,
  _t as a9,
  Le as aA,
  mm as aB,
  de as aC,
  fs as aD,
  en as aE,
  Un as aF,
  Vp as aG,
  Cf as aH,
  Ur as aI,
  Br as aJ,
  sn as aK,
  pp as aL,
  mr as aM,
  ur as aN,
  vr as aO,
  yr as aP,
  rs as aQ,
  Wf as aR,
  Yf as aS,
  It as aT,
  hn as aU,
  Xf as aV,
  ho as aW,
  Qd as aX,
  Ap as aY,
  Tp as aZ,
  Wd as a_,
  Zp as aa,
  Lp as ab,
  Bn as ac,
  $n as ad,
  ep as ae,
  jc as af,
  Kc as ag,
  Me as ah,
  mp as ai,
  up as aj,
  Bd as ak,
  Y as al,
  wa as am,
  ip as an,
  dp as ao,
  Si as ap,
  Sn as aq,
  Uc as ar,
  xp as as,
  Lf as assertSimCycleMutationBudget,
  Io as at,
  Vc as au,
  Gf as av,
  Vf as aw,
  Ep as ax,
  Pc as ay,
  go as az,
  kt as b,
  vu as b0,
  jf as b1,
  Kf as b2,
  me as b3,
  Pl as b4,
  ql as b5,
  Kp as b6,
  Fl as b7,
  Hp as b8,
  Dp as b9,
  oa as bA,
  ve as bB,
  Yp as bC,
  gt as bD,
  Bp as bE,
  Ku as bF,
  fp as bG,
  Ju as bH,
  Bi as bI,
  of as ba,
  ef as bb,
  Xp as bc,
  nf as bd,
  tf as be,
  Jp as bf,
  Qp as bg,
  rp as bh,
  Fp as bi,
  qp as bj,
  jo as bk,
  ye as bl,
  Ca as bm,
  Dl as bn,
  ju as bo,
  Ar as bp,
  ps as bq,
  Ti as br,
  sp as bs,
  Up as bt,
  ys as bu,
  If as buildOvsContextHeader,
  Ip as buildUniversalProviderBudgetSnapshot,
  wp as bv,
  zu as bw,
  Wp as bx,
  Ei as by,
  So as bz,
  po as c,
  _p as computeFitsRemainingBudget,
  au as computeSimRuleDedupKey,
  dt as computeSimRuleWeight,
  wf as computeSimSnapshotHash,
  Tt as containsPlaintextApiCredential,
  Bf as createBlankStudioProject,
  Zf as createInitialProject,
  $ as createRationalTime,
  kf as createStandaloneProvider,
  B as createTimeRange,
  Af as createTimelineInProject,
  As as d,
  $f as decideAestheticRefinement,
  xf as deleteTimelineInProject,
  Mf as detectAiSlopMotionGraphic,
  xs as detectMathExplainerInjection,
  Of as detectPrimitiveHeroAbuse,
  Tf as duplicateTimelineInProject,
  ks as e,
  Qm as evaluateAestheticReport,
  Pf as evaluateAestheticRubric,
  Wi as evaluatePurityHardGate,
  Pp as extractFallbackLocalMediaActionsFromReply,
  Ul as extractRawMentionHandles,
  mt as f,
  Lo as findForbiddenPrototypeKey,
  $p as formatOvsChatContext,
  er as g,
  bo as getActiveTimelineId,
  cp as getAssetSubdirForKind,
  Np as getDirectorSkillById,
  Op as getDirectorSkillsForRole,
  Wu as getMathExplainerTemplate,
  Hi as getProjectTimelines,
  Bc as h,
  Sf as hasRedLinesHeading,
  vf as hasUnclosedCodeFence,
  Rp as i,
  Nf as importTimelinesIntoProject,
  Jc as isBuiltinDirectorSkillId,
  $o as isGroupProxySessionId,
  Rn as isStrictCliIdentifier,
  Na as j,
  on as k,
  Da as l,
  Co as m,
  Mp as matchExplicitDirectorSkillIdInText,
  ac as n,
  nu as normalizeSimDirective,
  Us as o,
  zp as orcaHistoryFingerprint,
  Yu as p,
  zl as parseOrcaCreatorTurn,
  ul as parseOvsActionsFromReply,
  Ff as pruneActiveCreativeSimRules,
  ic as q,
  lp as r,
  yf as reconstructRoleSoulMarkdown,
  Rf as renameTimelineInProject,
  Uf as retrieveTopCreativeSimRules,
  jp as routeRoomMessage,
  Oe as s,
  bf as splitRoleSoulSections,
  rt as stripOrcaSessionPrefix,
  Ef as switchTimelineInProject,
  yo as syncActiveTimelineSnapshot,
  to as t,
  $t as u,
  Au as v,
  be as w,
  Qo as x,
  Ys as y,
  xa as z
};
