/* Bundled offline from IcestoneTech/video-studio-core@7cd0ca76a766ca00620e43d3e755e8b4564d388c (@ovs/workbench-ui) */
import { s as o, e as v, o as f, n as p, b, a as S, c as Ni, Z as G, r as V, u as ue, d as he, l as x, t as Mi, f as Ce } from "./zod-vendor.js";
const Gt = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Oi = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], Pi = v(Oi), $i = f({
  enabled: b().default(!1),
  intensity: p().finite().min(0).max(5).default(1.2),
  luminanceThreshold: p().finite().min(0).max(1).default(0.35),
  radius: p().finite().min(0).max(2).default(0.65)
}).strict(), Di = f({
  enabled: b().default(!1),
  intensity: p().finite().min(0).max(1).default(0.35),
  delayMinSec: p().finite().min(0).max(10).default(0.4),
  delayMaxSec: p().finite().min(0).max(10).default(1.2)
}).strict(), wi = f({
  enabled: b().default(!1),
  opacity: p().finite().min(0).max(1).default(0.18),
  premultiply: b().default(!0)
}).strict(), Li = f({
  enabled: b().default(!1),
  focusDistance: p().finite().min(0).max(1).default(0.02),
  focalLength: p().finite().min(1e-3).max(1).default(0.045),
  bokehScale: p().finite().min(0).max(12).default(2.4)
}).strict(), Fi = f({
  enabled: b().default(!1),
  offset: p().finite().min(0).max(1).default(0.32),
  darkness: p().finite().min(0).max(1).default(0.55)
}).strict(), Ui = f({
  enabled: b().default(!1),
  density: p().finite().min(0).max(1).default(0.92),
  decay: p().finite().min(0).max(1).default(0.9),
  weight: p().finite().min(0).max(1).default(0.38),
  exposure: p().finite().min(0).max(2).default(0.55)
}).strict(), to = f({
  bloom: $i.default({}),
  glitch: Di.default({}),
  noise: wi.default({}),
  depthOfField: Li.default({}),
  vignette: Fi.default({}),
  godRays: Ui.default({})
}).strict(), Km = Object.freeze(
  to.parse({})
);
function zm(e) {
  return to.parse(e ?? {});
}
const Bi = f({
  presetId: Pi,
  headline: o().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: o().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: Gt.default("#38BDF8"),
  cameraOrbitDeg: p().finite().min(-180).max(180).default(24),
  fov: p().finite().min(20).max(110).default(45),
  fontScale: p().finite().min(0.4).max(3).default(1),
  postprocessing: to.default({}),
  durationSec: p().finite().min(0.5).max(30).default(3)
}).strict(), Zi = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], Vi = v(
  Zi
), Gi = f({
  label: o().trim().min(1).max(24),
  value: p().finite().min(0).max(1e6)
}).strict(), Hi = f({
  title: o().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: o().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: Gt.default("#38BDF8"),
  secondaryColor: Gt.default("#A78BFA"),
  textColor: Gt.default("#F8FAFC"),
  bpm: p().finite().min(40).max(240).default(120),
  beatTimesSec: S(p().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: S(o().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: S(Gi).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: S(o().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: v(["bar", "line"]).default("bar"),
  durationSec: p().finite().min(0.5).max(30).default(3),
  transparentBg: b().default(!0)
}).strict(), qm = f({
  templateId: Vi,
  params: Hi.default({})
}).strict(), ji = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Ki = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function vo(e, t = "$", a = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || a.has(e))
    return null;
  if (a.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = vo(e[n], `${t}[${n}]`, a);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (Ki.has(n))
      return `${t}.${n}`;
    const r = e[n], s = vo(r, `${t}.${n}`, a);
    if (s) return s;
  }
  return null;
}
const zi = Object.freeze([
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
function qi(e) {
  for (const t of zi)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Ye(e, t) {
  return o().trim().min(e).max(t).superRefine((a, n) => {
    const r = qi(a);
    r && n.addIssue({
      code: G.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const ko = o().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), Wi = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], qa = v(Wi), Yi = f({
  id: ko,
  label: Ye(1, 48),
  layer: p().int().min(0).max(5).optional()
}).strict(), Xi = f({
  from: ko,
  to: ko,
  label: Ye(0, 32).optional()
}).strict(), Qi = S(p().finite().min(-1e6).max(1e6)).min(1).max(6), Ji = f({
  templateId: qa,
  title: Ye(1, 120).default("公式与架构推导"),
  subtitle: Ye(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: S(Ye(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: S(Ye(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: S(Yi).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: S(Xi).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: S(Qi).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: ji.default("#38BDF8"),
  durationSec: p().finite().min(0.5).max(30).default(4),
  preferManim: b().optional()
}).strict(), Xe = Ni().superRefine((e, t) => {
  const a = vo(e);
  a && t.addIssue({
    code: G.custom,
    message: `Forbidden prototype pollution key at ${a}`
  });
}).pipe(Ji), Wm = f({
  available: b(),
  healthy: b(),
  version: o().max(120).nullable(),
  binaryPath: o().max(512).nullable(),
  reason: o().max(400),
  checkedAt: o().min(1).max(64)
}).strict();
function Pt(e) {
  return Object.freeze(Xe.parse(e));
}
const es = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: Pt({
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
    sceneSchema: Xe
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: Pt({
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
    sceneSchema: Xe
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: Pt({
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
    sceneSchema: Xe
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: Pt({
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
    sceneSchema: Xe
  })
]), ts = new Map(
  es.map((e) => [e.id, e])
);
function Ym(e) {
  const t = qa.parse(e), a = ts.get(t);
  if (!a)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return a;
}
const st = 1e-6, Ct = Number.MAX_SAFE_INTEGER, te = f({
  value: p().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: p().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(st, {
    message: `RationalTime.rate must be >= ${st}`
  }).max(Ct, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), ge = f({
  startTime: te,
  duration: te.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), os = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function rt(e) {
  return e < 0n ? -e : e;
}
function Wa(e, t) {
  let a = rt(e), n = rt(t);
  for (; n !== 0n; ) {
    const r = a % n;
    a = n, n = r;
  }
  return a === 0n ? 1n : a;
}
function as(e, t) {
  return e === 0n || t === 0n ? 0n : rt(e / Wa(e, t) * t);
}
function dt(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = t < 0n ? -1n : 1n, n = e * a, r = rt(t), s = Wa(n, r);
  return { num: n / s, den: r / s };
}
function be(e) {
  if (!Number.isFinite(e) || e < st || e > Ct)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${st}, ${Ct}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of os)
    if (Math.abs(e - l.approx) < 1e-6)
      return dt(l.num, l.den);
  const t = e.toString().toLowerCase(), [a = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = a.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : dt(i, 10n ** BigInt(-d));
}
function Qe(e, t) {
  const a = Number(e);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return a;
}
function xe(e) {
  te.parse(e);
  const t = be(e.rate);
  return dt(BigInt(e.value) * t.den, t.num);
}
function O(e, t) {
  return te.parse({ value: e, rate: t });
}
function B(e, t) {
  return ge.parse({ startTime: e, duration: t });
}
function $o(e, t, a) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return a === "floor" ? e < 0n ? n - 1n : n : a === "ceil" ? e > 0n ? n + 1n : n : rt(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function Do(e, t, a = "nearest") {
  te.parse(e);
  const n = be(t), r = be(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, c = n.den * r.num, i = $o(s, c, a);
  return {
    value: Qe(i, "rescaleRationalTime"),
    rate: t
  };
}
function ns(e, t) {
  const a = xe(e), n = xe(t), r = a.num * n.den, s = n.num * a.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function Ya(e, t, a, n) {
  te.parse(e), te.parse(t);
  const r = be(e.rate), s = be(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + a * BigInt(t.value), g = {
      value: Qe(u, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? g : Do(g, n, "nearest");
  }
  const c = xe(e), i = xe(t), d = dt(
    c.num * i.den + a * i.num * c.den,
    c.den * i.den
  );
  if (n !== void 0) {
    const u = be(n), g = d.num * u.num, _ = d.den * u.den, A = $o(g, _, "nearest");
    return {
      value: Qe(A, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = as(r.num, s.num), m = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(m) && d.num * l % d.den === 0n) {
    const u = d.num * l / d.den;
    return {
      value: Qe(u, "combineRationalTimes(commonRate)"),
      rate: m
    };
  }
  const h = Number(d.den);
  if (Number.isSafeInteger(h) && h > 0)
    return {
      value: Qe(d.num, "combineRationalTimes(exactDen)"),
      rate: h
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${d.den.toString()}`
  );
}
function At(e, t, a) {
  return Ya(e, t, 1n, a);
}
function Xm(e, t, a) {
  return Ya(e, t, -1n, a);
}
function Se(e) {
  const t = xe(e);
  return Number(t.num) / Number(t.den);
}
function Ne(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const a = be(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), h = BigInt(i.replace(".", "")) * s;
    return dt(h, m);
  })(), r = $o(n.num * a.num, n.den * a.den, "nearest");
  return {
    value: Qe(r, "secondsToRationalTime"),
    rate: t
  };
}
function Ht(e) {
  return ge.parse(e), At(e.startTime, e.duration);
}
function ha(e, t) {
  return dt(e.num * t.den + t.num * e.den, e.den * t.den);
}
function ga(e, t) {
  const a = e.num * t.den, n = t.num * e.den;
  return a < n ? -1 : a > n ? 1 : 0;
}
function wo(e, t) {
  if (ge.parse(e), ge.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const a = xe(e.startTime), n = ha(a, xe(e.duration)), r = xe(t.startTime), s = ha(r, xe(t.duration));
  return ga(a, s) < 0 && ga(r, n) < 0;
}
function $t(e) {
  return e.toString().padStart(2, "0");
}
function Qm(e) {
  te.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), a = e.value < 0, n = rt(BigInt(e.value)), r = n % t, s = n / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${a ? "-" : ""}${$t(l)}:${$t(d)}:${$t(c)}:${$t(r)}`;
}
const is = [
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
], Xa = v(is), ss = v([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), rs = f({
  smoothness: p().finite().min(0).max(1).optional(),
  strength: p().finite().min(0).max(1).optional(),
  squaresX: p().int().min(2).max(64).optional(),
  squaresY: p().int().min(2).max(64).optional(),
  colorHex: o().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), Ia = f({
  id: o().trim().min(1),
  presetId: Xa,
  durationSec: p().finite().gt(0).max(30),
  durationFrames: p().int().positive().max(1800).optional(),
  easing: ss.default("easeInOut"),
  params: rs.optional()
}).strict(), Lo = Object.freeze([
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
]), ds = new Map(Lo.map((e) => [e.presetId, e]));
function Jm() {
  return Lo;
}
function eu(e) {
  return ds.get(e) ?? Lo[0];
}
const Mt = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Qa = v([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), cs = v([
  "candidate",
  "active",
  "rejected",
  "archived"
]), ls = v([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), Ja = f({
  uri: o().min(1),
  kind: v(["video", "audio", "image", "generated", "missing"]),
  availableRange: ge.optional(),
  mimeType: o().min(1).optional(),
  metadata: V(o(), ue()).optional()
}), ms = f({
  id: o().min(1),
  clipId: o().min(1),
  batchId: o().min(1).optional(),
  variantId: o().min(1).optional(),
  providerId: Mt,
  label: o().min(1),
  status: cs,
  mediaRef: Ja,
  prompt: o().optional(),
  seed: p().int().optional(),
  score: p().min(0).max(1).optional(),
  createdAt: o().min(1)
}), en = f({
  id: o().min(1).default("beat_0"),
  time: te,
  strength: p().finite().min(0).max(1),
  barIndex: p().int().nonnegative().default(0),
  beatIndex: p().int().nonnegative().default(0),
  isDownbeat: b(),
  bpmEstimate: p().finite().positive().optional()
}), us = f({
  id: o().min(1),
  range: ge,
  text: o().min(1),
  speaker: o().min(1).optional(),
  style: f({
    position: v(["bottom", "top", "center"]).default("bottom"),
    color: o().default("#FFFFFF"),
    fontSize: p().positive().default(24)
  }).optional()
}), tn = f({
  id: o().min(1),
  name: o().min(1),
  kind: ls,
  time: te,
  duration: te.optional(),
  color: o().optional(),
  note: o().optional(),
  beat: en.optional()
}), ps = f({
  id: o().min(1),
  name: o().min(1),
  sourceRange: ge,
  timelineStart: te,
  mediaRef: Ja,
  activeTakeId: o().min(1).nullable().optional(),
  takes: S(ms).default([]),
  nodeGraphId: o().min(1).nullable().optional(),
  markers: S(tn).default([]),
  subtitleCues: S(us).default([]),
  beatMarkers: S(en).default([]),
  transitionIn: Ia.optional(),
  transitionOut: Ia.optional(),
  motion3D: Bi.optional(),
  mathExplainer: Xe.optional(),
  postprocessing: to.optional(),
  enabled: b().default(!0),
  metadata: V(o(), ue()).optional()
}), on = f({
  id: o().min(1),
  name: o().min(1),
  kind: Qa,
  clips: S(ps).default([]),
  markers: S(tn).default([]),
  muted: b().default(!1),
  hidden: b().optional(),
  enabled: b().optional(),
  solo: b().default(!1),
  locked: b().default(!1),
  volumeDb: p().finite().min(-120).max(24).optional(),
  metadata: V(o(), ue()).optional()
});
function an(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function _a(e) {
  return !e.enabled || e.metadata?.transparentAlpha === !0 || e.metadata?.alphaHudOverlay && typeof e.metadata.alphaHudOverlay == "object" ? !1 : !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function fs(e) {
  const t = typeof e.volumeDb == "number" ? e.volumeDb : typeof e.metadata?.volumeDb == "number" ? e.metadata.volumeDb : void 0;
  return t !== void 0 && Number.isFinite(t) ? t : void 0;
}
function hs(e) {
  const t = e.filter(an), a = t.filter((l) => l.kind === "video" && l.clips.some(_a)), n = a.flatMap((l) => l.clips.filter(_a)), r = t.filter((l) => l.kind === "audio"), s = r.some((l) => l.solo), c = s ? r.filter((l) => l.solo) : r, i = c.flatMap((l) => l.clips.filter((m) => m.enabled && (m.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(m.mediaRef.uri)))), d = {};
  for (const l of [...a, ...c]) {
    const m = fs(l);
    if (m !== void 0) for (const h of l.clips) d[h.id] = m;
  }
  return { videoTracks: a, video: n, audio: i, all: [...n, ...i], anyAudioSolo: s, clipVolumeDb: d };
}
function tu(e, t, a) {
  const n = e.filter((c) => c.kind === "subtitle" && an(c)), r = hs(e).video.reduce((c, i) => Math.max(c, At(i.timelineStart, i.sourceRange.duration, t).value), 0), s = n.some((c) => c.solo);
  return n.filter((c) => !c.muted && (!s || c.solo)).flatMap((c) => c.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((d) => {
    const { startTime: l, duration: m } = d.range;
    if (!d.text.trim() || m.value <= 0) return [];
    const h = Do(l, t).value, u = At(l, m, t).value, g = Math.max(0, h), _ = Math.min(r, u);
    return _ > g ? [{ cue: d, start: g, end: _ }] : [];
  })));
}
const gs = v([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Is = v([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), _s = f({
  id: o().min(1),
  batchId: o().min(1),
  providerId: Mt,
  modelName: o().min(1),
  status: gs,
  seed: p().int().optional(),
  costEstimateUsd: p().nonnegative().optional(),
  latencyMs: p().nonnegative().optional(),
  assetUri: o().min(1).optional(),
  thumbnailUri: o().min(1).optional(),
  error: o().optional(),
  createdAt: o().min(1),
  completedAt: o().min(1).optional()
}), ou = f({
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  fps: p().positive().default(24),
  seed: p().int().optional(),
  referenceImageUri: o().min(1).optional(),
  providerOptions: V(o(), ue()).optional()
}), Ss = f({
  id: o().min(1),
  projectId: o().min(1),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  providers: S(Mt).min(1),
  variants: S(_s).default([]),
  status: Is,
  createdAt: o().min(1)
});
f({
  maxDurationSeconds: p().positive(),
  supportsImageToVideo: b(),
  supportsNegativePrompt: b(),
  supportsSeed: b(),
  maxConcurrentJobs: p().int().positive()
});
const Z = p().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), au = v([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), nn = v([
  "builtin_baseline",
  "external_enhanced"
]);
v([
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
const bs = v([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), vs = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Fo = f({
  id: o().min(1),
  displayName: o().min(1),
  tier: nn,
  connectorId: o().min(1),
  externalVoiceId: o().min(1),
  referenceSampleUri: o().min(1).optional(),
  language: o().regex(
    vs,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: p().finite().min(0.5).max(2),
  emotion: bs,
  pitchSemitones: p().finite().min(-6).max(6),
  locked: b()
}), ks = f({
  enabled: b(),
  dialogueTrackIds: S(o().min(1)),
  bgmTrackIds: S(o().min(1)),
  attenuationDb: p().finite().max(0),
  attackMs: p().finite().nonnegative(),
  releaseMs: p().finite().nonnegative(),
  thresholdDb: p().finite().max(0)
}), sn = he([
  x(48e3),
  x(44100)
]), Uo = f({
  sampleRateHz: sn,
  targetLufs: p().finite(),
  truePeakDbtp: p().finite().max(0),
  loudnessRangeLu: p().finite().positive(),
  ducking: ks
});
f({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  loudnessRangeLu: p().finite().nonnegative(),
  withinTolerance: b()
});
const ys = v([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), nu = f({
  word: o().min(1),
  startTime: te,
  endTime: te,
  confidence: p().finite().min(0).max(1)
}).superRefine((e, t) => {
  Se(e.endTime) < Se(e.startTime) && t.addIssue({
    code: G.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), Cs = f({
  tier: nn,
  connectorId: o().min(1),
  measuredDriftMs: p().finite().nonnegative().optional()
}), rn = f({
  id: o().min(1),
  kind: ys,
  videoTrackId: o().min(1),
  videoClipId: o().min(1),
  audioTrackId: o().min(1),
  audioClipId: o().min(1),
  videoTime: te,
  audioTime: te,
  toleranceMs: p().finite().positive().default(42),
  provenance: Cs.optional()
}), iu = f({
  videoDurationMs: p().finite().nonnegative(),
  audioDurationMs: p().finite().nonnegative(),
  driftMs: p().finite().nonnegative(),
  fps: p().finite().positive(),
  sampleRateHz: sn,
  maxAllowedDriftMs: p().finite().positive(),
  withinOneFrame: b(),
  measuredAt: o().min(1).optional()
}), oo = v([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), As = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], Ts = /^clip:[A-Za-z0-9._:-]+$/, Rs = /^track:[VAST][1-9]\d*$/, Ot = he([
  v(As),
  o().regex(
    Rs,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  o().regex(
    Ts,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), Es = v([
  "working",
  "waiting_approval",
  "idle"
]), xs = f({
  x: p().finite().min(0).max(1),
  y: p().finite().min(0).max(1)
}), Ns = f({
  botId: o().min(1),
  role: oo,
  displayNameZh: o().min(1),
  colorHex: o().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: Es,
  targetAnchor: Ot,
  relativeOffset: xs.optional(),
  actionBubbleZh: o().min(1),
  progressPct: p().finite().min(0).max(100).optional(),
  updatedAtIso: o().min(1),
  ttlMs: p().int().positive().default(8e3)
}), Ms = f({
  id: o().min(1),
  botId: o().min(1),
  role: oo,
  targetAnchor: Ot,
  summaryZh: o().min(1),
  timestampIso: o().min(1),
  proposalId: o().min(1).optional()
}), Be = Object.freeze({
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
}), Os = v([
  "propose_only",
  "human_confirmed_apply"
]), Ps = f({
  lutId: o().min(1).nullable().optional(),
  lutStrength: p().finite().min(0).max(1).optional(),
  exposure: p().finite().min(-2).max(2).optional(),
  contrast: p().finite().min(0.5).max(1.5).optional(),
  saturation: p().finite().min(0).max(2).optional(),
  temperature: p().finite().min(-1).max(1).optional(),
  tint: p().finite().min(-1).max(1).optional(),
  lift: p().finite().min(-0.5).max(0.5).optional(),
  gamma: p().finite().min(0.5).max(2).optional(),
  gain: p().finite().min(0.5).max(2).optional()
}), $s = f({
  targetLufs: he([x(-14), x(-16)]).optional(),
  duckingEnabled: b().optional(),
  duckingAttenuationDb: p().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: p().finite().min(0.5).max(2).optional()
}), Ds = v([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), ws = f({
  action: Ds,
  trackId: o().min(1),
  clipId: o().min(1).optional(),
  payload: V(o(), ue())
}), ve = f({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mode: Os,
  expectedRevision: Z,
  gradeParams: Ps.optional(),
  audioMixParams: $s.optional(),
  timelineEdits: S(ws).optional(),
  summaryZh: o().min(1).optional(),
  targetAnchor: Ot.optional()
}), Ls = v([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Fs = v([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), Us = f({
  hostMode: Fs,
  orcaRuntimeDetected: b(),
  connectedBotNames: S(o()),
  boundProjectPath: o().nullable(),
  liveSyncPhase: Ls,
  lastSyncAtIso: o().min(1).optional(),
  errorMessage: o().optional()
}), su = "orca plugin install peterhiroshi-hub/orca-video-studio", dn = v([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), ru = f({
  status: dn,
  orcaAppInstalled: b(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: b(),
  pluginInstalled: b(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1)
}), Bs = v([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), Zs = f({
  status: Bs,
  repoFullName: o().min(1).optional(),
  branch: o().min(1).optional(),
  lastCommitSha: o().min(1).optional(),
  lastCommitSummary: o().optional(),
  pendingChangeSummary: S(o()).optional(),
  openPrUrl: o().min(1).optional(),
  authGuidanceText: o().optional(),
  managedByBot: b(),
  lastSyncedAtIso: o().min(1).optional()
}), Vs = v([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Gs = v(["private", "public"]), Hs = f({
  action: Vs,
  projectFilePath: o().min(1),
  repoFullName: o().min(1).optional(),
  visibility: Gs.optional(),
  branchName: o().min(1).optional(),
  commitMessage: o().min(1).optional(),
  prTitle: o().min(1).optional(),
  prBody: o().optional(),
  includeExports: b().default(!0)
}).strict(), du = [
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
], js = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function cu(e) {
  const t = e.projectFilePath.trim(), a = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : js).map((i, d) => {
    const l = Be[i];
    return `${d + 1}. ${l.displayNameZh}（\`${l.role}\`，锚点 \`${l.defaultAnchor}\`）：${l.responsibilityZh}`;
  }), s = [
    "【Orca Video Studio 多 Bot 协同剪辑任务】",
    ...e.projectName?.trim() ? [`项目名称：${e.projectName.trim()}`] : [],
    `工程文件绝对路径：${t}`,
    `创作意图：${a}`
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
const cn = v([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset",
  "3d_model",
  "3d",
  "audio"
]), Sa = {
  character: "assets/characters",
  product_sku: "assets/products",
  scene: "assets/scenes",
  "3d_model": "assets/3d",
  "3d": "assets/3d",
  audio: "assets/audio",
  brand_palette: "assets/palettes",
  lut_preset: "assets/luts"
};
function lu(e) {
  if (!Object.prototype.hasOwnProperty.call(Sa, e))
    throw new Error(`Unsupported asset reference kind: "${String(e)}"`);
  return Sa[e];
}
const Bo = v([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Ks = /^[0-9a-fA-F]{64}$/, zs = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Zo = f({
  id: o().min(1),
  kind: cn,
  name: o().min(1),
  description: o(),
  canonicalTraitTokens: S(o().min(1)).default([]),
  referenceUris: S(o().min(1)).default([]),
  contentSha256: o().regex(
    Ks,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: S(
    o().regex(
      zs,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: o().min(1).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: Bo.optional(),
  metadata: V(o(), ue()).optional()
}), qs = v(["project", "track", "clip"]), Ws = v(["strict", "guided"]), ln = f({
  id: o().min(1),
  assetId: o().min(1),
  scope: qs,
  targetId: o().min(1).optional(),
  strength: Ws,
  weight: p().finite().min(0).max(1),
  enabled: b()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: G.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
v([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
v(["error", "warning"]);
const ba = {
  project: 1,
  track: 2,
  clip: 3
}, Ys = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function We(e, t) {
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
      c[i] = We(e[i], t);
    return Object.freeze(c);
  }
  if (e instanceof Map) {
    const c = /* @__PURE__ */ new Map();
    t.set(e, c);
    for (const [i, d] of e.entries())
      c.set(
        We(i, t),
        We(d, t)
      );
    return Object.freeze(c);
  }
  if (e instanceof Set) {
    const c = /* @__PURE__ */ new Set();
    t.set(e, c);
    for (const i of e.values())
      c.add(We(i, t));
    return Object.freeze(c);
  }
  const n = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, n);
  const r = e, s = Object.keys(r);
  for (let c = 0; c < s.length; c += 1) {
    const i = s[c], d = We(r[i], t);
    i === "__proto__" ? Object.defineProperty(n, i, {
      value: d,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[i] = d;
  }
  return Object.freeze(n);
}
function co(e) {
  return We(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Xs(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function mu(e, t, a = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const m of e)
    n.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!Xs(m, a))
      continue;
    const h = r.get(m.assetId);
    h ? h.push(m) : r.set(m.assetId, [m]);
  }
  const s = [...r.keys()].sort(
    (m, h) => m.localeCompare(h)
  ), c = [], i = [], d = [];
  for (const m of s) {
    const h = r.get(m) ?? [];
    if (h.length === 0)
      continue;
    let u = h[0], g = ba[u.scope];
    const _ = [];
    for (let k = 1; k < h.length; k += 1) {
      const R = h[k], I = ba[R.scope];
      I > g ? (u = R, g = I, _.length = 0) : I === g && (_.push(u), u = R);
    }
    _.length > 0 && d.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Multiple enabled '${u.scope}' locks target asset '${m}'; '${u.id}' overrides [${_.map((k) => k.id).join(", ")}].`
      })
    );
    const A = h.filter((k) => k.id !== u.id).map((k) => k.id), C = n.get(m) ?? null;
    if (!C)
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
    else if (Ys.has(C.kind)) {
      if (C.referenceUris.filter(
        (R) => typeof R == "string" && R.trim().length > 0
      ).length === 0) {
        const R = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: u.strength === "strict" ? "error" : "warning",
          lockId: u.id,
          assetId: m,
          scope: u.scope,
          message: `Asset '${C.id}' (${C.kind}) has no valid referenceUris required by ${u.strength} ConsistencyLock '${u.id}'.`
        });
        R.severity === "error" ? i.push(R) : d.push(R);
      }
    } else if (C.kind === "brand_palette" && (!C.brandHexColors || C.brandHexColors.length === 0)) {
      const k = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Brand palette asset '${C.id}' has no brandHexColors defined for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      k.severity === "error" ? i.push(k) : d.push(k);
    } else if (C.kind === "lut_preset" && !C.lutId) {
      const k = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `LUT preset asset '${C.id}' is missing lutId for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      k.severity === "error" ? i.push(k) : d.push(k);
    }
    c.push(
      Object.freeze({
        assetId: m,
        lock: co(u),
        asset: C ? co(C) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...A])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: co(a),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const Qs = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Js = v([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), er = v(["16:9", "9:16", "1:1"]), tr = he([
  x(-14),
  x(-16)
]), or = v([
  "auto_progressive",
  "builtin_baseline_only"
]), ar = f({
  shotIndex: p().int().nonnegative(),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  framing: Bo,
  cameraMotion: Js,
  visualSummary: o().min(1),
  voiceoverLine: o().optional(),
  onScreenText: o().optional(),
  cutOnBeat: b()
}), nr = f({
  id: o().min(1),
  sourceVideoUri: o().min(1),
  durationSec: p().finite().positive(),
  fps: p().finite().positive().min(st).max(Ct),
  aspectRatio: er,
  estimatedBpm: p().finite().positive(),
  dominantPaletteHex: S(
    o().regex(
      Qs,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: o().min(1),
  shots: S(ar)
}), ir = f({
  breakdownId: o().min(1),
  targetBrandName: o().min(1),
  targetAssetIds: S(o().min(1)),
  targetVoiceProfileId: o().min(1),
  targetLufs: tr,
  executionMode: or
}), St = Mi([p(), p(), p()]), Vo = f({
  lift: St.default([0, 0, 0]),
  gamma: St.default([1, 1, 1]),
  gain: St.default([1, 1, 1]),
  exposure: p().min(-6).max(6).default(0),
  contrast: p().min(0).max(3).default(1),
  saturation: p().min(0).max(3).default(1),
  temperature: p().min(-100).max(100).default(0),
  tint: p().min(-100).max(100).default(0),
  highlights: p().min(-1).max(1).default(0),
  shadows: p().min(-1).max(1).default(0),
  lutIntensity: p().min(0).max(1).default(1)
}), mn = Vo.parse({}), Go = f({
  id: o().min(1),
  title: o().min(1),
  size: p().int().min(2).max(65),
  domainMin: St.default([0, 0, 0]),
  domainMax: St.default([1, 1, 1]),
  data: S(p().finite())
}).superRefine((e, t) => {
  const a = e.size * e.size * e.size * 3;
  e.data.length !== a && t.addIssue({
    code: G.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${a}), received ${e.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const r = e.domainMin[n], s = e.domainMax[n];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: G.custom,
      path: ["domainMax", n],
      message: `CubeLut3D.domainMax[${n}] must be greater than domainMin[${n}]`
    });
  }
});
v([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const sr = v([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), rr = f({
  x: p().finite(),
  y: p().finite()
}), je = f({
  id: o().min(1),
  label: o().min(1),
  position: rr,
  enabled: b().default(!0)
}), dr = je.extend({
  kind: x("input"),
  params: f({
    sourceSlot: o().min(1).default("primary")
  })
}), cr = je.extend({
  kind: x("color_grade"),
  params: Vo
}), lr = je.extend({
  kind: x("lut_3d"),
  params: f({
    lutId: o().min(1).nullable(),
    intensity: p().min(0).max(1).default(1)
  })
}), mr = je.extend({
  kind: x("transform"),
  params: f({
    translateX: p().finite().default(0),
    translateY: p().finite().default(0),
    scaleX: p().finite().default(1),
    scaleY: p().finite().default(1),
    rotationDeg: p().finite().default(0),
    opacity: p().min(0).max(1).default(1)
  })
}), ur = je.extend({
  kind: x("blend"),
  params: f({
    mode: sr.default("normal"),
    opacity: p().min(0).max(1).default(1)
  })
}), pr = je.extend({
  kind: x("blur"),
  params: f({
    radius: p().min(0).max(256).default(0),
    direction: v(["both", "horizontal", "vertical"]).default("both")
  })
}), fr = je.extend({
  kind: x("output"),
  params: f({
    colorspace: v(["rec709", "srgb", "p3"]).default("rec709")
  })
}), hr = Ce("kind", [
  dr,
  cr,
  lr,
  mr,
  ur,
  pr,
  fr
]), gr = f({
  id: o().min(1),
  fromNodeId: o().min(1),
  fromPort: o().min(1).default("out"),
  toNodeId: o().min(1),
  toPort: o().min(1).default("in")
}), un = f({
  id: o().min(1),
  name: o().min(1),
  nodes: S(hr),
  edges: S(gr)
});
function Ho(e, t, a = 2) {
  const n = [], r = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let c = 0; c < a; c++)
      for (let i = 0; i < a; i++)
        n.push(i / r, c / r, s / r);
  return Go.parse({
    id: e,
    title: t,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const Pe = "1.0.0", yo = "1.0.0", re = "ovs.bridge.v1";
v([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const ke = v(["human-workbench", "orca-plugin"]), Ae = v(["propose_only", "commit"]), pn = f({
  anchorKind: x("committed_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: ge
}), fn = f({
  anchorKind: x("committed_range"),
  trackId: o().min(1),
  timelineRange: ge
}), hn = f({
  anchorKind: x("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1)
});
Ce("anchorKind", [
  pn,
  fn,
  hn
]);
v([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
v([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const Ir = Ce("anchorKind", [
  pn,
  fn
]), va = f({
  bridgeProtocolVersion: x(yo),
  coreSchemaVersion: x(Pe),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedProjectRevision: Z,
  targetAnchor: Ir,
  candidateRef: hn,
  reason: o().optional()
}), jo = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Co(e) {
  return e === "mock" ? "comfyui" : e;
}
const gn = v([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), _r = v(["Video", "Audio", "Subtitle"]), Sr = v([
  "ready",
  "promoted",
  "discarded"
]);
v([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
v([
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
v([
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
v([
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
const Ko = f({
  anchorKind: x("saved_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: ge
}), In = f({
  anchorKind: x("saved_range"),
  trackId: o().min(1),
  timelineRange: ge
}), _n = f({
  anchorKind: x("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1),
  trackId: o().min(1).optional(),
  clipId: o().min(1).optional()
}), br = Ce("anchorKind", [
  Ko,
  In,
  _n
]), vr = f({
  entityKind: x("saved_clip"),
  clipId: o().min(1),
  trackId: o().min(1),
  name: o().min(1),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  sourceBatchId: o().min(1).nullable(),
  sourceTakeId: o().min(1).nullable(),
  model: jo.nullable(),
  modelName: o().min(1).nullable().optional(),
  gradePreset: gn,
  lutIntensity: p().min(0).max(1)
}), kr = f({
  id: o().min(1),
  trackId: o().min(1),
  coreTrackId: o().min(1),
  name: o().min(1),
  kind: _r,
  clipIds: S(o().min(1)),
  clips: S(vr)
}), Sn = f({
  entityKind: x("candidate_take"),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1),
  providerId: Mt,
  model: jo,
  modelName: o().min(1).optional(),
  prompt: o().min(1),
  status: Sr,
  durationSec: p().finite().positive(),
  score: p().min(0).max(1),
  latencyMs: p().nonnegative(),
  seed: p().int(),
  previewSummary: o().min(1),
  promotedClipId: o().min(1).nullable(),
  assetUri: o().min(1).optional()
}), yr = f({
  batchId: o().min(1),
  prompt: o().min(1),
  status: o().min(1),
  mode: v(["core-linked", "standalone"]),
  createdAt: p().int().nonnegative(),
  models: S(jo),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  providers: S(Mt),
  takes: S(Sn)
}), Cr = f({
  mode: v(["core-linked", "standalone"]),
  workbenchUrl: o().min(1),
  reachable: b(),
  lastCheckedAt: p().int().nonnegative(),
  note: o()
}), Ar = f({
  schemaVersion: x(re),
  coreSchemaVersion: x(Pe),
  projectId: o().min(1),
  projectEpoch: o().min(1),
  projectName: o().min(1),
  fps: p().finite().positive(),
  revision: Z,
  activeGradePreset: gn,
  bridge: Cr,
  playhead: te,
  selectionAnchor: br.nullable(),
  tracks: S(kr),
  batches: S(yr),
  activeTakes: V(o(), o().nullable()),
  updatedAt: p().int().nonnegative()
}), Tr = Ce("anchorKind", [
  Ko,
  In
]), bn = f({
  schemaVersion: x(re),
  operation: v(["studio.promote_take", "ovs_promote_take"]),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedRevision: Z,
  targetAnchor: Tr,
  candidateRef: _n,
  reason: o().optional()
}), vn = f({
  schemaVersion: x(re).optional(),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1).optional(),
  targetTrackId: o().min(1).optional(),
  expectedRevision: Z,
  expectedProjectId: o().min(1).optional(),
  clipName: o().min(1).optional(),
  actor: ke.optional(),
  applyMode: Ae.optional(),
  reason: o().optional()
});
he([
  bn,
  vn
]);
f({
  schemaVersion: x(re),
  operation: v(["studio.update_grade", "ovs_update_grade"]),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedRevision: Z,
  targetAnchor: Ko,
  graphId: o().min(1),
  nodeId: o().min(1),
  gradeParams: Vo.partial(),
  reason: o().optional()
});
const Rr = f({
  schemaVersion: x(re),
  operation: v(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedRevision: Z,
  assetReference: Zo.optional(),
  lock: ln,
  reason: o().optional()
}), Er = f({
  schemaVersion: x(re),
  operation: v(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedRevision: Z,
  voiceProfile: Fo,
  audioMixSpec: Uo.optional(),
  reason: o().optional()
}), xr = f({
  schemaVersion: x(re),
  operation: v(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedRevision: Z,
  syncAnchor: rn,
  reason: o().optional()
});
f({
  schemaVersion: x(re),
  operation: v([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: ke.optional(),
  projectId: o().min(1).optional(),
  capability: o().min(1).optional()
});
const Nr = f({
  schemaVersion: x(re),
  operation: v([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedRevision: Z,
  connectorId: o().min(1).optional(),
  capability: o().min(1),
  toolName: o().min(1).optional(),
  args: V(o(), ue()),
  reason: o().optional()
}), kn = f({
  schemaVersion: x(re),
  operation: v(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: ke,
  applyMode: Ae,
  projectId: o().min(1),
  expectedRevision: Z,
  patch: ve,
  reason: o().optional()
}).strict(), yn = f({
  schemaVersion: x(re),
  operation: v(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: ke,
  applyMode: Ae.default("propose_only"),
  projectId: o().min(1),
  expectedRevision: Z,
  request: Hs,
  reason: o().optional()
}).strict();
he([
  Rr,
  Er,
  xr,
  Nr,
  kn,
  yn
]);
function ka(e, t) {
  const a = (t ? e.nodeGraphs.find((c) => c.id === t) : void 0) ?? e.nodeGraphs[0];
  let n = 0, r = a?.name ?? "";
  if (a) {
    const c = a.nodes.find((i) => i.kind === "lut_3d");
    if (c && c.kind === "lut_3d") {
      n = c.params.intensity;
      const i = c.params.lutId ? e.luts.find((d) => d.id === c.params.lutId) : void 0;
      i && (r = `${r} ${i.title}`);
    } else {
      const i = a.nodes.find((d) => d.kind === "color_grade");
      i && i.kind === "color_grade" && (n = i.params.lutIntensity);
    }
  }
  const s = r.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: n } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: n } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: n } : { preset: "rec709", lutIntensity: n };
}
function Mr(e) {
  const t = /* @__PURE__ */ new Map(), a = [];
  let n = 0, r = 0, s = 0;
  for (const c of e.tracks)
    if (c.kind !== "take-candidates") {
      if (c.kind === "video") {
        n += 1;
        const i = `V${n}`;
        t.set(c.id, i), a.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Video"
        });
      } else if (c.kind === "audio") {
        r += 1;
        const i = `A${r}`;
        t.set(c.id, i), a.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Audio"
        });
      } else if (c.kind === "subtitle") {
        s += 1;
        const i = `S${s}`;
        t.set(c.id, i), a.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Subtitle"
        });
      }
    }
  return { coreToCompanion: t, companionTracks: a };
}
function ya(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function Cn(e) {
  const t = [];
  for (const s of e.tracks)
    for (const c of s.clips)
      for (const i of c.takes)
        t.push({ take: i, clip: c, track: s });
  const a = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  for (const s of e.generationBatches) {
    const c = [];
    for (const i of s.variants) {
      const d = t.find(
        (g) => !r.has(g.take.id) && g.take.batchId === s.id && (g.take.variantId === i.id || g.take.variantId === void 0 && g.take.id === i.id)
      ), l = d?.take.id ?? i.id;
      d && r.add(d.take.id);
      const m = d ? ya(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", h = d && d.take.status === "active" ? d.clip.id : null, u = Sn.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Co(i.providerId),
        modelName: i.modelName,
        prompt: d?.take.prompt ?? s.prompt,
        status: m,
        durationSec: s.durationSeconds,
        score: d?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: d?.take.seed ?? i.seed ?? 0,
        previewSummary: d?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: h,
        assetUri: d?.take.mediaRef.uri ?? i.assetUri
      });
      c.push(u), n.push({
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
    a.set(s.id, c);
  }
  for (const s of t)
    r.has(s.take.id) || n.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: ya(s.take.status),
      durationSec: Se(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: n };
}
function Or(e) {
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
        timelineRange: B(a.timelineStart, a.sourceRange.duration)
      };
    }
  }
  return null;
}
function Pr(e, t) {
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
function uu(e) {
  const t = {};
  for (const g of e.tracks)
    if (g.kind !== "take-candidates")
      for (const _ of g.clips)
        t[_.id] = _.activeTakeId ?? null;
  const a = Date.parse(e.updatedAt), n = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: r, companionTracks: s } = Mr(e), { byBatch: c } = Cn(e), i = e.selectedClipId ? e.tracks.flatMap((g) => g.clips).find((g) => g.id === e.selectedClipId) : void 0, { preset: d } = ka(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const g of e.generationBatches)
    for (const _ of g.variants)
      l.set(_.id, _.modelName);
  const m = s.map(
    ({ coreTrack: g, companionTrackId: _, companionKind: A }) => ({
      id: _,
      trackId: _,
      coreTrackId: g.id,
      name: g.name,
      kind: A,
      clipIds: g.clips.map((C) => C.id),
      clips: g.clips.map((C) => {
        const k = C.activeTakeId ? C.takes.find((E) => E.id === C.activeTakeId) : void 0, { preset: R, lutIntensity: I } = ka(
          e,
          C.nodeGraphId
        ), M = k ? Co(k.providerId) : null, T = k ? (k.variantId ? l.get(k.variantId) : void 0) ?? k.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: C.id,
          trackId: _,
          name: C.name,
          startSec: Se(C.timelineStart),
          durationSec: Se(C.sourceRange.duration),
          sourceBatchId: k?.batchId ?? null,
          sourceTakeId: C.activeTakeId ?? null,
          model: M,
          modelName: T,
          gradePreset: R,
          lutIntensity: I
        };
      })
    })
  ), h = e.generationBatches.map((g) => {
    const _ = Date.parse(g.createdAt), A = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, C = Array.from(
      new Set(g.providers.map(Co))
    );
    return {
      batchId: g.id,
      prompt: g.prompt,
      status: g.status,
      mode: "core-linked",
      createdAt: A,
      models: C,
      targetTrackId: g.targetTrackId ? r.get(g.targetTrackId) ?? g.targetTrackId : void 0,
      targetClipId: g.targetClipId,
      providers: g.providers,
      takes: c.get(g.id) ?? []
    };
  }), u = Or(e);
  return Ar.parse({
    schemaVersion: re,
    coreSchemaVersion: Pe,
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
      lastCheckedAt: n,
      note: "video-studio-core authoritative; plugin proposals use propose_only"
    },
    playhead: e.playhead,
    selectionAnchor: Pr(u, r),
    tracks: m,
    batches: h,
    activeTakes: t,
    updatedAt: n
  });
}
function Ca(e, t) {
  if (!t)
    return e.tracks.find((s) => s.kind === "video");
  const a = e.tracks.find((s) => s.id === t);
  if (a) return a;
  const n = t.toUpperCase(), r = /^([VAST])(\d+)$/.exec(n);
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
function Aa(e, t, a, n) {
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
function pu(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const a = e;
  if ("schemaVersion" in a && a.schemaVersion !== void 0 && a.schemaVersion !== re)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const { entries: n } = Cn(t);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const A = a.targetAnchor, C = typeof A == "object" && A !== null ? A.anchorKind : void 0;
    if (C !== "saved_clip" && C !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(C)}"`
      };
    const k = a.candidateRef;
    if (typeof k == "object" && k !== null && k.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(k.anchorKind)}"`
      };
    const R = bn.safeParse(e);
    if (!R.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: R.error.issues.map((y) => y.message).join("; ")
      };
    const I = R.data;
    if (I.projectId !== t.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${t.id}", received "${I.projectId}"`
      };
    if (I.expectedRevision !== t.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${I.expectedRevision} does not match current project revision ${t.revision}`,
        currentRevision: t.revision
      };
    if (I.actor === "orca-plugin" && I.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const M = Ca(t, I.targetAnchor.trackId);
    if (!M)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${I.targetAnchor.trackId}" not found`
      };
    if (M.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${M.id}" is a take-candidates track, not saved timeline content`
      };
    let T;
    if (I.targetAnchor.anchorKind === "saved_clip") {
      const y = I.targetAnchor.clipId, L = M.clips.find((F) => F.id === y);
      if (!L)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${y}" not found on track "${M.id}"`
        };
      T = {
        anchorKind: "committed_clip",
        trackId: M.id,
        clipId: L.id,
        timelineRange: I.targetAnchor.timelineRange
      };
    } else
      T = {
        anchorKind: "committed_range",
        trackId: M.id,
        timelineRange: I.targetAnchor.timelineRange
      };
    const E = n.find(
      (y) => y.takeId === I.candidateRef.takeId && y.batchId === I.candidateRef.batchId && y.variantId === I.candidateRef.variantId
    ) ?? n.find(
      (y) => y.takeId === I.candidateRef.takeId && y.batchId === I.candidateRef.batchId
    ) ?? n.find((y) => y.takeId === I.candidateRef.takeId), P = Aa(
      E,
      I.candidateRef.batchId,
      I.candidateRef.variantId,
      I.candidateRef.takeId
    );
    return P.ok ? { ok: !0, proposal: va.parse({
      bridgeProtocolVersion: yo,
      coreSchemaVersion: Pe,
      actor: I.actor,
      applyMode: I.applyMode,
      projectId: I.projectId,
      expectedProjectRevision: I.expectedRevision,
      targetAnchor: T,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: I.candidateRef.batchId,
        variantId: P.variantId,
        takeId: I.candidateRef.takeId
      },
      reason: I.reason
    }), committed: !1 } : P;
  }
  const s = vn.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((A) => A.message).join("; ")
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
  const l = Ca(t, c.targetTrackId);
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
  const m = (c.variantId ? n.find(
    (A) => A.takeId === c.takeId && A.batchId === c.batchId && A.variantId === c.variantId
  ) : void 0) ?? n.find((A) => A.takeId === c.takeId && A.batchId === c.batchId) ?? n.find((A) => A.takeId === c.takeId), h = Aa(
    m,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!h.ok)
    return h;
  const u = (c.clipName ? l.clips.find((A) => A.name === c.clipName) : void 0) ?? (h.entry.ownerClipId ? l.clips.find((A) => A.id === h.entry.ownerClipId) : void 0) ?? (h.entry.batchTargetClipId ? l.clips.find((A) => A.id === h.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((A) => A.id === t.selectedClipId) : void 0) ?? l.clips[0], g = u ? {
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
      O(
        Math.max(
          1,
          Ne(
            h.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: va.parse({
    bridgeProtocolVersion: yo,
    coreSchemaVersion: Pe,
    actor: i,
    applyMode: d,
    projectId: t.id,
    expectedProjectRevision: c.expectedRevision,
    targetAnchor: g,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: c.batchId,
      variantId: h.variantId,
      takeId: c.takeId
    },
    reason: c.reason
  }), committed: !1 };
}
function $r(e, t, a, n, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== re)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(s.schemaVersion)}`
    };
  const c = a.safeParse(e);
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
function fu(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const a = t;
  if (a.schemaVersion !== re)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const n = kn.safeParse(t);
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
function hu(e, t) {
  return $r(
    t,
    e,
    yn,
    "ovs_github_sync_action"
  );
}
const Dr = v([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), wr = v([
  "manual_only",
  "authorized_bot_auto"
]), Lr = v([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Fr = f({
  trackId: o().min(1),
  clipId: o().min(1),
  paramGroup: Lr
}), An = f({
  avSyncAndBeatScore: p().finite().min(0).max(100),
  assetConsistencyScore: p().finite().min(0).max(100),
  broadcastAudioScore: p().finite().min(0).max(100),
  narrativeIntegrityScore: p().finite().min(0).max(100),
  weightedTotal: p().finite().min(0).max(100),
  hardViolations: S(o().min(1))
}), Ur = v([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), Xt = f({
  candidateId: o().min(1),
  origin: Ur,
  authorBotIds: S(o().min(1)).min(1),
  hasDestructiveDelete: b(),
  hasNarrativeRewrite: b().optional(),
  score: An,
  summaryZh: o().min(1),
  patchPayload: ve
}), ao = f({
  mode: wr.default("manual_only"),
  allowedArbiterBotIds: S(o().min(1)).default([]),
  minOutcomeScore: p().finite().min(0).max(100).default(85),
  minLeadMargin: p().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: x(!0).default(!0),
  requireZeroHardViolations: x(!0).default(!0)
}), Ao = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Br = he([
  x("human_manual"),
  o().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Tn = f({
  auditId: o().min(1),
  conflictId: o().min(1),
  resolvedBy: Br,
  conflictingActors: S(o().min(1)),
  chosenCandidateId: o().min(1),
  scoreDeltaSummary: o().min(1),
  rationaleZh: o().min(1),
  preMergeSnapshotId: o().min(1),
  resolvedAtIso: o().min(1),
  appliedRevision: Z.optional(),
  policySnapshot: ao.optional()
}), Rn = f({
  snapshotId: o().min(1),
  conflictId: o().min(1),
  auditId: o().min(1),
  capturedAtIso: o().min(1),
  baseRevision: Z,
  tracks: S(on),
  nodeGraphs: S(un),
  luts: S(Go),
  audioMixSpec: Uo.optional(),
  voiceProfiles: S(Fo).optional(),
  pendingBotPatches: S(ve),
  rolledBackProposals: S(ve)
}), Zr = v([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Vr = f({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mergedAtIso: o().min(1),
  reasonCode: x("CASCADING_CONFLICT")
}), nt = f({
  conflictId: o().min(1),
  domains: S(Dr).min(1),
  baseRevision: Z,
  status: Zr,
  touchedKeys: S(Fr),
  sourcePatches: S(ve).min(1),
  candidates: S(Xt).min(1),
  recommendedCandidateId: o().min(1).nullable(),
  leadMargin: p().finite(),
  rationaleZh: o().min(1),
  failingQcItemsZh: S(o().min(1)).optional(),
  cascadingConflict: b().optional(),
  cascadingEvents: S(Vr).optional(),
  createdAtIso: o().min(1),
  updatedAtIso: o().min(1),
  resolvedAuditId: o().min(1).optional()
}), Gr = new Uint32Array([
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
function ye(e, t) {
  return e >>> t | e << 32 - t;
}
function jt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), a = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, a, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, m = 1359893119, h = 2600822924, u = 528734635, g = 1541459225;
  const _ = new Uint32Array(64);
  for (let R = 0; R < n; R += 64) {
    for (let F = 0; F < 16; F += 1)
      _[F] = s.getUint32(R + F * 4, !1);
    for (let F = 16; F < 64; F += 1) {
      const X = ye(_[F - 15], 7) ^ ye(_[F - 15], 18) ^ _[F - 15] >>> 3, $ = ye(_[F - 2], 17) ^ ye(_[F - 2], 19) ^ _[F - 2] >>> 10;
      _[F] = _[F - 16] + X + _[F - 7] + $ >>> 0;
    }
    let I = c, M = i, T = d, E = l, P = m, N = h, y = u, L = g;
    for (let F = 0; F < 64; F += 1) {
      const X = ye(P, 6) ^ ye(P, 11) ^ ye(P, 25), $ = P & N ^ ~P & y, w = L + X + $ + Gr[F] + _[F] >>> 0, U = ye(I, 2) ^ ye(I, 13) ^ ye(I, 22), K = I & M ^ I & T ^ M & T, de = U + K >>> 0;
      L = y, y = N, N = P, P = E + w >>> 0, E = T, T = M, M = I, I = w + de >>> 0;
    }
    c = c + I >>> 0, i = i + M >>> 0, d = d + T >>> 0, l = l + E >>> 0, m = m + P >>> 0, h = h + N >>> 0, u = u + y >>> 0, g = g + L >>> 0;
  }
  const A = new Uint8Array(32), C = new DataView(A.buffer), k = [c, i, d, l, m, h, u, g];
  for (let R = 0; R < 8; R += 1)
    C.setUint32(R * 4, k[R], !1);
  return A;
}
function En(e) {
  let t = "";
  for (let a = 0; a < e.length; a += 1)
    t += e[a].toString(16).padStart(2, "0");
  return t;
}
function pe(e) {
  return En(jt(Re(e)));
}
function Hr(e, t) {
  let n = Re(e);
  n.length > 64 && (n = jt(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let h = 0; h < 64; h += 1)
    s[h] = r[h] ^ 54, c[h] = r[h] ^ 92;
  const i = Re(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = jt(d), m = new Uint8Array(64 + l.length);
  return m.set(c, 0), m.set(l, 64), En(jt(m));
}
function Qt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : Qt(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${Qt(t[n])}`).join(",")}}`;
}
const gu = 0.5, zo = v([
  "image",
  "video",
  "3d",
  "audio",
  "upscale",
  "relight",
  "segmentation",
  "any"
]), xn = v([
  "live_provider_catalog",
  "local_runtime_introspection",
  "offline_featured_hint"
]), jr = v([
  "ok",
  "invalid_key",
  "network_error",
  "missing_key"
]), Iu = f({
  ok: b(),
  status: jr,
  messageZh: o(),
  checkedAtIso: o().optional()
}).strict(), Nn = f({
  runCostCapUsd: p().finite().nonnegative(),
  projectCostCapUsd: p().finite().nonnegative(),
  projectSpentUsd: p().finite().nonnegative(),
  remainingProjectUsd: p().finite().nonnegative(),
  effectivePerCallCapUsd: p().finite().nonnegative(),
  localOnlyMode: b()
}).strict();
function ht(e) {
  return Number.isFinite(e) && e > 0 ? Number(e.toFixed(6)) : 0;
}
function _u(e) {
  const t = ht(e.budgetGuard?.runCostCapUsd ?? 1.5), a = ht(e.budgetGuard?.projectCostCapUsd ?? 5), n = ht(e.projectSpentUsd ?? 0), r = ht(Math.max(0, a - n)), s = a <= 0 || t <= 0, c = s ? 0 : ht(Math.max(0, Math.min(t, r)));
  return {
    runCostCapUsd: t,
    projectCostCapUsd: a,
    projectSpentUsd: n,
    remainingProjectUsd: r,
    effectivePerCallCapUsd: c,
    localOnlyMode: s
  };
}
function Su(e, t) {
  return e === null || !Number.isFinite(e) || e < 0 ? t.localOnlyMode ? !1 : null : e <= t.effectivePerCallCapUsd + 1e-12;
}
const Kr = f({
  providerId: o().trim().min(1).max(64),
  modelId: o().trim().min(1).max(200),
  displayName: o().trim().min(1).max(160),
  modality: zo,
  category: o().trim().min(1).max(80).optional(),
  description: o(),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: o().trim().min(1).max(64).nullable(),
  source: xn,
  fitsRemainingBudget: b().nullable().optional()
}).strict(), bu = f({
  providerId: o().trim().min(1).max(64),
  modelId: o().trim().min(1).max(200),
  inputJsonSchema: V(o(), ue()),
  outputJsonSchema: V(o(), ue()).optional(),
  requiredFields: S(o()),
  localFileFields: S(o()),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: o().trim().min(1).max(64).nullable(),
  pricingUnknown: b(),
  fitsRemainingBudget: b().nullable().optional(),
  budgetSnapshot: Nn.optional()
}).strict(), vu = f({
  providerId: o().trim().min(1).max(64).optional(),
  q: o().trim().max(256).optional(),
  modality: zo.optional(),
  category: o().trim().max(80).optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: o().min(1).max(2048).optional(),
  durationSeconds: p().finite().positive().max(3600).optional()
}).strict(), ku = f({
  models: S(Kr),
  nextCursor: o().nullable(),
  hasMore: b(),
  source: xn,
  notice: o().optional(),
  budgetSnapshot: Nn.optional()
}).strict(), zr = v(["image", "video", "3d_glb", "audio"]), Ta = f({
  kind: zr,
  localPath: o().min(1),
  mimeType: o().min(1),
  sizeBytes: p().int().nonnegative(),
  sha256: o().regex(/^[0-9a-f]{64}$/),
  sourceUrl: o().optional()
}).strict(), qr = f({
  path: o(),
  message: o(),
  hint: o()
}).strict(), Mn = f({
  providerId: o().min(1),
  modelId: o().min(1),
  modality: zo,
  projectId: o().min(1),
  inputSha256: o().regex(/^[0-9a-f]{64}$/),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: o().nullable(),
  pricingUnknown: b(),
  estimatedCostUsd: p().finite().nonnegative().nullable(),
  recommendedCeilingUsd: p().finite().positive(),
  reasonCode: v(["PRICING_UNKNOWN_CONFIRMATION", "EXTERNAL_PAID_CONFIRMATION"]),
  questionZh: o().min(1),
  contextSummaryZh: o().min(1)
}).strict(), On = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), Jt = o().trim().min(1).max(128).refine(
  (e) => !On.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e) && !e.startsWith(".") && !e.startsWith("-"),
  "Invalid assetId: must not be a reserved prototype key or contain '..', path separators, control characters, or leading '.'/'-'"
), Wr = S(Jt).max(32), Yr = f({
  assetId: Jt.optional(),
  kind: cn,
  name: o().trim().min(1).max(160),
  description: o().max(1e3).optional(),
  canonicalTraitTokens: S(o().trim().min(1).max(120)).max(32).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: Bo.optional(),
  replaceExisting: b().optional()
}).strict(), Xr = f({
  enabled: b().optional(),
  targetTrack: o().trim().min(1).max(160).refine(
    (e) => !On.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e),
    "Invalid targetTrack: forbidden prototype key or unsafe characters"
  ).optional(),
  startSec: p().finite().min(0).max(86400).optional(),
  title: o().trim().min(1).max(200).optional(),
  replaceTrack: b().optional()
}).strict(), yu = f({
  providerId: o().trim().min(1).max(64).default("fal"),
  modelId: o().trim().min(1).max(200),
  input: V(o(), ue()),
  outputDir: o().min(1).max(8192).optional(),
  projectId: o().trim().min(1).max(256).optional(),
  approvalToken: o().trim().min(1).max(512).optional(),
  maxBudgetCeilingUsd: p().finite().positive().max(1e3).optional(),
  dryRunQuoteOnly: b().optional(),
  requirePerCallApproval: b().optional(),
  permissionMode: o().trim().min(1).max(64).optional(),
  assetIds: Wr.optional(),
  registerAsAsset: Yr.optional(),
  placeOnTrack: Xr.optional()
}).strict(), Qr = f({
  assetIds: S(Jt),
  injectedFields: S(
    f({
      field: o().min(1),
      assetId: Jt,
      uri: o().min(1)
    }).strict()
  )
}).strict(), Cu = he([
  f({
    ok: x(!0),
    statusCode: x(200),
    dryRunQuoteOnly: x(!1).optional(),
    providerId: o().min(1),
    modelId: o().min(1),
    cacheHit: b(),
    assets: S(Ta),
    primaryAsset: Ta,
    estimatedCostUsd: p().finite().nonnegative(),
    actualCostUsd: p().finite().nonnegative(),
    requestId: o().optional(),
    outputPayload: V(o(), ue()).optional(),
    registeredAsset: Zo.optional(),
    assetInjection: Qr.optional(),
    placedClipId: o().min(1).optional(),
    placedTrackId: o().min(1).optional()
  }).strict(),
  f({
    ok: x(!0),
    statusCode: x(200),
    dryRunQuoteOnly: x(!0),
    providerId: o().min(1),
    modelId: o().min(1),
    estimatedCostUsd: p().finite().nonnegative().nullable(),
    pricingUnknown: b(),
    unitPriceUsd: p().finite().nonnegative().nullable(),
    pricingUnit: o().nullable(),
    recommendedCeilingUsd: p().finite().positive(),
    budgetRemainingUsd: p().finite().nonnegative(),
    cacheHit: b()
  }).strict(),
  f({
    ok: x(!1),
    statusCode: x(400),
    code: x("SCHEMA_VALIDATION_FAILED"),
    issues: S(qr),
    hintZh: o(),
    messageZh: o()
  }).strict(),
  f({
    ok: x(!1),
    statusCode: x(402),
    code: x("BUDGET_CAP_EXCEEDED"),
    messageZh: o(),
    estimatedCostUsd: p().finite().nonnegative().nullable().optional(),
    budgetRemainingUsd: p().finite().nonnegative()
  }).strict(),
  f({
    ok: x(!1),
    statusCode: x(402),
    code: x("NEEDS_APPROVAL"),
    messageZh: o(),
    approvalRequest: Mn,
    needsMeCard: V(o(), ue())
  }).strict(),
  f({
    ok: x(!1),
    statusCode: he([
      x(400),
      x(403),
      x(404),
      x(422),
      x(500),
      x(502)
    ]),
    code: o(),
    messageZh: o(),
    missingAssetIds: S(o()).optional(),
    hintZh: o().optional()
  }).strict()
]), lo = Object.freeze({
  SEARCH_PROVIDER_MODELS: "ovs_search_provider_models",
  GET_PROVIDER_MODEL_SCHEMA: "ovs_get_provider_model_schema",
  INVOKE_PROVIDER_MODEL: "ovs_invoke_provider_model"
}), Au = Object.freeze([
  Object.freeze({
    name: lo.SEARCH_PROVIDER_MODELS,
    description: "Dynamically searches live AI media provider catalogs (fal.ai full open catalog, local ComfyUI /object_info nodes, or offline featured hints) by keyword/modality without static allowlist blocking.",
    readOnly: !0
  }),
  Object.freeze({
    name: lo.GET_PROVIDER_MODEL_SCHEMA,
    description: "ALWAYS call this ($0.00, 15m cached) BEFORE invoking any unfamiliar modelId to inspect its live OpenAPI 3.0 / node inputJsonSchema, requiredFields, localFileFields, and real-time unit pricing.",
    readOnly: !0
  }),
  Object.freeze({
    name: lo.INVOKE_PROVIDER_MODEL,
    description: "Invokes a media provider model after $0.00 JSON Schema preflight, budget cap check, SHA-256 cache reuse, and bound single-use approvalToken verification (supports dryRunQuoteOnly: true).",
    readOnly: !1
  })
]), lt = v([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), Jr = v([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), ed = v([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), td = v([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), od = f({
  optionId: o().min(1),
  labelZh: o().min(1),
  recommended: b().optional(),
  actionType: td,
  payload: V(o(), ue()).optional()
}), le = f({
  decisionId: o().min(1),
  triggerKind: ed,
  pausedNodeId: o().min(1),
  contextSummaryZh: o().min(1),
  questionZh: o().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: S(od).min(1),
  allowFreeformReply: b(),
  orcaNativeNeedsYouSync: b(),
  planId: o().min(1).optional(),
  conflictId: o().min(1).optional(),
  providerBudgetRequest: Mn.optional(),
  createdAtIso: o().min(1).optional()
}), ad = v(["daily", "weekly", "monthly"]), nd = f({
  runCostCapUsd: p().finite().min(0).max(100).default(1.5),
  projectCostCapUsd: p().finite().min(0).max(1e5).default(5),
  cycleCostCapUsd: p().finite().min(0).max(1e5).default(20),
  cyclePeriod: ad.default("monthly"),
  maxRetriesPerStep: p().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: x(!0).default(!0),
  requirePerCallApproval: b().optional()
}).strict(), $e = nd.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: G.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: G.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), mt = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
});
function id(e) {
  return e.projectCostCapUsd <= 0 || e.runCostCapUsd <= 0;
}
const sd = v([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Oe = f({
  stepId: o().min(1),
  labelZh: o().min(1),
  targetClipIds: S(o().min(1)),
  routeTier: Jr,
  providerId: o().min(1),
  cacheHit: b(),
  inputFingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: p().finite().min(0),
  estimatedDurationSec: p().finite().min(0),
  reversible: b(),
  enabledByUser: b(),
  priceUnknown: b().optional(),
  offlineUnavailable: b().optional(),
  unitPriceLabelZh: o().min(1).optional(),
  assetLockIds: S(o().min(1)).optional(),
  seedAnchor: p().int().optional()
}), bt = f({
  planId: o().min(1),
  projectPath: o().min(1),
  baseRevision: Z,
  permissionMode: lt,
  steps: S(Oe),
  totalEstimatedCostUsd: p().finite().min(0),
  savedByCacheAndLocalUsd: p().finite().min(0),
  projectSpentSoFarUsd: p().finite().min(0),
  requiresManualApproval: b(),
  pauseReason: sd.optional()
}), Pn = v([
  "human_manual",
  "auto_within_budget_cap"
]), $n = f({
  entryId: o().min(1),
  planId: o().min(1),
  stepId: o().min(1),
  providerId: o().min(1),
  estimatedCostUsd: p().finite().min(0),
  actualCostUsd: p().finite().min(0).nullable(),
  approvedBy: Pn,
  createdAtIso: o().min(1)
}), Dn = f({
  stepId: o().min(1),
  targetClipIds: S(o().min(1)),
  fingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: o().min(1),
  outputUri: o().min(1),
  assetLockIds: S(o().min(1)),
  seedAnchor: p().int().nullable(),
  savedBaselineCostUsd: p().finite().min(0),
  cachedAtIso: o().min(1)
}), wn = f({
  tokenId: o().min(1),
  planId: o().min(1),
  projectId: o().min(1),
  baseRevision: Z,
  approvedStepIds: S(o().min(1)),
  approvedStepLimits: V(o().min(1), p().finite().min(0)),
  maxApprovedCostUsd: p().finite().min(0),
  approvedBy: Pn,
  issuedAtIso: o().min(1),
  expiresAt: o().min(1),
  signature: o().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), rd = 900 * 1e3, dd = 5e3, cd = 1e-12;
function ld() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  }
  return pe(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const md = ld();
let Ra = 0;
const Je = /* @__PURE__ */ new Map();
function Ln(e) {
  return Hr(
    md,
    Qt(e)
  );
}
function ud(e) {
  if (Je.size >= dd) {
    const t = Je.keys().next().value;
    t !== void 0 && Je.delete(t);
  }
  Je.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function pd(e, t) {
  if (!e) return;
  const a = Je.get(e);
  if (a)
    for (const [n, r] of a.activeRetryLeases.entries())
      r === t && a.activeRetryLeases.delete(n);
}
function To(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      To(t);
  else
    for (const t of Object.keys(e))
      To(e[t]);
  return e;
}
function Ze(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Ve(e, t = "usd") {
  if (!Ze(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function z(e, t = "usd") {
  const a = Ve(e, t);
  return Number(a.toFixed(6));
}
function me(e, t) {
  return !Ze(e) || !Ze(t) ? !0 : e > t + cd;
}
function fd(e) {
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
  return pe(Qt(n));
}
function Tt(e) {
  const t = Ve(e, "usd");
  return Math.round(t * 100) / 100;
}
function Rt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const a of e) {
    const n = a.actualCostUsd ?? a.estimatedCostUsd;
    t += Ve(n, `costLedger[${a.entryId}]`);
  }
  return z(t, "projectSpentUsd");
}
const hd = v([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), Fn = f({
  stepId: o().min(1),
  kind: hd,
  labelZh: o().min(1),
  targetClipIds: S(o().min(1)).default([]),
  prompt: o().default(""),
  assetLockIds: S(o().min(1)).default([]),
  seedAnchor: p().int().nullable().optional(),
  clipDurationSec: p().finite().min(0).default(5),
  upstreamAudioHash: o().optional(),
  params: V(o(), ue()).optional(),
  externalProviderId: o().min(1).optional(),
  externalUnitPriceUsd: p().finite().min(0).nullable().optional(),
  externalHealthy: b().optional(),
  baselinePaidCostUsd: p().finite().min(0).optional(),
  estimatedDurationSec: p().finite().min(0).optional(),
  reversible: b().optional(),
  enabledByUser: b().optional()
}), gd = f({
  planId: o().min(1).optional(),
  projectPath: o().min(1).default("project.ovs.json"),
  steps: S(Fn).min(1),
  offlineMode: b().optional(),
  permissionMode: lt.optional(),
  budgetGuard: $e.optional(),
  pausedNodeId: o().min(1).optional(),
  orcaNativeNeedsYouSync: b().optional(),
  timestampIso: o().min(1).optional()
}), Id = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function Kt(e, t = {}) {
  const a = t.budgetGuard ?? mt, n = t.pausedNodeId ?? e.steps.find((g) => g.routeTier === "external_paid_hero" || !g.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((g) => g.priceUnknown), s = e.steps.some((g) => g.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return le.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: n,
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
    const g = Tt(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = Tt(
      Math.max(a.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return le.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: n,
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
  ], h = s ? "全部降级本地 $0.00（推荐）" : r ? "确认按外部单价执行（推荐）" : `确认生成 $${e.totalEstimatedCostUsd.toFixed(2)}（推荐）`, u = s ? [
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
  return le.parse({
    decisionId: `needs_${e.planId}`,
    triggerKind: "pre_generation_cost_approval",
    pausedNodeId: n,
    contextSummaryZh: m.join(" · "),
    questionZh: s ? "当前处于离线模式，是否一键降级为本地 $0.00 通道继续？" : r ? "外部按量计费单价未知，确认继续执行或改走本地 $0.00 通道？" : `本次精修预计花费 $${e.totalEstimatedCostUsd.toFixed(2)}，确认开始生成吗？`,
    options: u,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    planId: e.planId,
    createdAtIso: c
  });
}
function _d(e, t) {
  const a = Date.now(), n = gd.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = $e.parse(
    n.budgetGuard ?? e.budgetGuard ?? mt
  ), c = Rt(e.costLedger), i = z(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const y of d)
    l.set(y.fingerprintSha256, y);
  const m = Date.now(), h = [];
  let u = 0, g = 0;
  for (const y of n.steps) {
    const L = fd({
      normalizedPrompt: y.prompt,
      assetLockIds: y.assetLockIds,
      seedAnchor: y.seedAnchor ?? null,
      clipDurationSec: y.clipDurationSec,
      upstreamAudioHash: y.upstreamAudioHash,
      params: y.params
    }), F = l.get(L), X = y.reversible ?? y.kind !== "destructive_edit", $ = y.enabledByUser ?? !0, w = y.estimatedDurationSec ?? Math.max(1, y.clipDurationSec * 0.6);
    if (F && y.kind !== "destructive_edit") {
      const q = F.savedBaselineCostUsd > 0 ? F.savedBaselineCostUsd : y.baselinePaidCostUsd ?? y.externalUnitPriceUsd ?? 0.35;
      g += q, h.push(
        Oe.parse({
          stepId: y.stepId,
          labelZh: y.labelZh,
          targetClipIds: y.targetClipIds.length > 0 ? y.targetClipIds : F.targetClipIds,
          routeTier: "cached_reuse",
          providerId: F.providerId,
          cacheHit: !0,
          inputFingerprintSha256: L,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: $,
          assetLockIds: y.assetLockIds.length > 0 ? y.assetLockIds : F.assetLockIds,
          ...y.seedAnchor !== void 0 && y.seedAnchor !== null ? { seedAnchor: y.seedAnchor } : F.seedAnchor !== null ? { seedAnchor: F.seedAnchor } : {}
        })
      );
      continue;
    }
    if (Id.has(y.kind)) {
      const q = y.baselinePaidCostUsd ?? 0.15;
      g += q, h.push(
        Oe.parse({
          stepId: y.stepId,
          labelZh: y.labelZh,
          targetClipIds: y.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: L,
          estimatedCostUsd: 0,
          estimatedDurationSec: w,
          reversible: X,
          enabledByUser: $,
          ...y.assetLockIds.length > 0 ? { assetLockIds: y.assetLockIds } : {},
          ...y.seedAnchor !== void 0 && y.seedAnchor !== null ? { seedAnchor: y.seedAnchor } : {}
        })
      );
      continue;
    }
    if (y.kind === "destructive_edit") {
      h.push(
        Oe.parse({
          stepId: y.stepId,
          labelZh: y.labelZh,
          targetClipIds: y.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: L,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: $
        })
      );
      continue;
    }
    const U = y.externalProviderId ?? "mcp.external.hero-video", K = !!n.offlineMode || y.externalHealthy === !1, de = !K && (y.externalUnitPriceUsd === void 0 || y.externalUnitPriceUsd === null), Q = K || de ? 0 : z(y.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    $ && !K && (u = z(
      u + Q,
      "totalEstimatedCostUsd"
    )), h.push(
      Oe.parse({
        stepId: y.stepId,
        labelZh: y.labelZh,
        targetClipIds: y.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: U,
        cacheHit: !1,
        inputFingerprintSha256: L,
        estimatedCostUsd: Q,
        estimatedDurationSec: w,
        reversible: X,
        enabledByUser: $,
        ...de ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...K ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...y.assetLockIds.length > 0 ? { assetLockIds: y.assetLockIds } : {},
        ...y.seedAnchor !== void 0 && y.seedAnchor !== null ? { seedAnchor: y.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - m;
  u = z(
    u,
    "totalEstimatedCostUsd"
  ), g = Tt(g);
  const A = h.some((y) => y.enabledByUser && !y.reversible), C = h.some(
    (y) => y.enabledByUser && !!y.priceUnknown
  ), k = h.some(
    (y) => y.enabledByUser && !!y.offlineUnavailable
  ), R = h.some(
    (y) => y.enabledByUser && y.routeTier === "external_paid_hero"
  ), I = me(u, s.runCostCapUsd) || me(
    c + u,
    s.projectCostCapUsd
  ) || me(
    i + u,
    s.cycleCostCapUsd
  );
  let M = !1, T;
  A ? (M = !0, T = "DESTRUCTIVE_STEP") : I ? (M = !0, T = "BUDGET_CAP_EXCEEDED") : C || k ? (M = !0, T = "ASK_MODE_DEFAULT") : !R && u === 0 ? (M = !1, T = void 0) : r === "ask_before_generating" ? (M = !0, T = "ASK_MODE_DEFAULT") : (M = !1, T = void 0);
  const E = n.planId ?? `plan_${pe(`${e.id}:${e.revision}:${h.map((y) => y.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, P = bt.parse({
    planId: E,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: h,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: g,
    projectSpentSoFarUsd: c,
    requiresManualApproval: M,
    ...T ? { pauseReason: T } : {}
  }), N = M ? Kt(P, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: P,
    needsMeCard: N,
    elapsedMs: Date.now() - a,
    fingerprintDiffMs: _
  };
}
const Sd = f({
  plan: bt,
  action: v(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: V(
    o().min(1),
    f({
      enabledByUser: b().optional(),
      downgradeToLocal: b().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: p().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  replanSteps: S(Fn).optional(),
  tokenTtlMs: p().int().min(1).max(36e5).optional(),
  timestampIso: o().min(1).optional()
});
function Tu(e, t) {
  const a = Sd.parse(t), n = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== a.plan.baseRevision) {
    let y, L;
    if (a.replanSteps && a.replanSteps.length > 0) {
      const F = _d(e, {
        projectPath: a.plan.projectPath,
        steps: a.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      y = F.proposal, L = F.needsMeCard ?? Kt(y, { createdAtIso: n });
    } else
      y = bt.parse({
        ...a.plan,
        planId: `${a.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: Rt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), L = Kt(y, {
        createdAtIso: n
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${a.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: y,
      needsMeCard: L
    };
  }
  const r = $e.parse(
    e.budgetGuard ?? mt
  );
  let s;
  if (a.action === "raise_cap") {
    const y = a.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, a.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, L = a.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      y,
      Math.ceil((a.plan.projectSpentSoFarUsd + y) * 100) / 100
    ), F = a.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      L,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, a.plan.projectSpentSoFarUsd) + y) * 100
      ) / 100
    );
    s = $e.parse({
      ...r,
      runCostCapUsd: y,
      projectCostCapUsd: L,
      cycleCostCapUsd: F,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = a.plan.steps.map((y) => {
    const L = a.stepOverrides?.[y.stepId], F = a.action === "downgrade_local" || !!L?.downgradeToLocal, X = L?.enabledByUser ?? y.enabledByUser, $ = Ve(
      y.estimatedCostUsd,
      `step[${y.stepId}].estimatedCostUsd`
    );
    return F && y.routeTier === "external_paid_hero" ? (d += $, Oe.parse({
      ...y,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: X
    })) : (X && y.routeTier === "external_paid_hero" && (i = z(i + $, "totalCost")), Oe.parse({
      ...y,
      estimatedCostUsd: z($, "stepEstimated"),
      enabledByUser: X
    }));
  });
  if (l.some((y) => y.enabledByUser && y.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = Rt(e.costLedger), h = z(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = z(
    m + i,
    "projectedTotal"
  ), g = z(
    h + i,
    "projectedCycleTotal"
  );
  if (me(i, c.runCostCapUsd) || me(u, c.projectCostCapUsd) || me(g, c.cycleCostCapUsd)) {
    const y = bt.parse({
      ...a.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: Tt(
        a.plan.savedByCacheAndLocalUsd + d
      ),
      requiresManualApproval: !0,
      pauseReason: "BUDGET_CAP_EXCEEDED"
    });
    return {
      ok: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `当前所选步骤预估 $${i.toFixed(2)} 超出预算上限（单次 $${c.runCostCapUsd.toFixed(2)} / 项目 $${c.projectCostCapUsd.toFixed(2)} / 周期 $${c.cycleCostCapUsd.toFixed(2)}）。`,
      needsMeCard: Kt(y, {
        budgetGuard: c,
        createdAtIso: n
      })
    };
  }
  const _ = bt.parse({
    ...a.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: Tt(
      a.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), A = _.steps.filter((y) => y.enabledByUser), C = A.map((y) => y.stepId), k = {};
  for (const y of A)
    k[y.stepId] = y.routeTier === "external_paid_hero" ? y.estimatedCostUsd : 0;
  Ra += 1;
  const R = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), I = a.tokenTtlMs ?? rd, M = new Date(R + I).toISOString(), E = {
    tokenId: `apv_${pe(`${e.id}:${_.planId}:${_.baseRevision}:${C.join(",")}:${n}:${Ra}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: C,
    approvedStepLimits: k,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: M
  }, P = Ln(E), N = To(
    wn.parse({
      ...E,
      signature: P
    })
  );
  return ud(N), {
    ok: !0,
    approvedPlan: _,
    approvalToken: N,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function Dt(e, t, a, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${a}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: le.parse({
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
function bd(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const a = wn.safeParse(e);
  if (!a.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = a.data, r = Je.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = n, i = Ln(c);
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
  const d = Date.parse(t.nowIso), l = Date.parse(n.expiresAt);
  if (!Number.isFinite(d) || !Number.isFinite(l) || d > l)
    return { valid: !1, reasonZh: "审批令牌已过期，请重新确认费用" };
  if (!n.approvedStepIds.includes(t.stepId) || !Object.prototype.hasOwnProperty.call(n.approvedStepLimits, t.stepId))
    return { valid: !1, reasonZh: "审批令牌未覆盖当前步骤" };
  const m = r.token.approvedStepLimits[t.stepId];
  if (m === void 0 || me(t.stepEstimatedCostUsd, m))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(m ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (me(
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
function vd(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), a = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = $e.safeParse(e.budgetGuard);
  if (!r.success)
    return Dt(
      a,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = Oe.safeParse(e.step);
  if (!c.success)
    return Dt(
      a,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!Ze(e.runSpentSoFarUsd) || !Ze(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Ze(e.cycleSpentSoFarUsd))
    return Dt(
      a,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return Dt(
      a,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const d = lt.safeParse(
    e.permissionMode
  ), l = d.success ? d.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const m = bd(e.approvalToken, {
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
      needsMeCard: le.parse({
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
      needsMeCard: le.parse({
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
      needsMeCard: le.parse({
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
  const h = e.runSpentSoFarUsd + i.estimatedCostUsd, u = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (me(h, s.runCostCapUsd) || me(u, s.projectCostCapUsd) || me(_, s.cycleCostCapUsd)) {
    const A = Math.ceil(
      Math.max(s.runCostCapUsd + 1, h + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${h.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: le.parse({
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
            labelZh: `提高本次上限至 $${A.toFixed(2)} 并继续`,
            actionType: "raise_cap",
            payload: { runCostCapUsd: A }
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
async function Ru(e, t, a) {
  const n = a.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = $e.parse(
    e.budgetGuard ?? mt
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = Rt(e.costLedger), i = z(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], m = [], h = [];
  let u = 0;
  const g = `lease_${pe(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), d.push(_.stepId);
        continue;
      }
      let A = 0;
      for (; ; ) {
        const C = vd({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: u,
          projectSpentSoFarUsd: c,
          cycleSpentSoFarUsd: i,
          stepRetryCount: A,
          approvalToken: a.approvalToken,
          nowIso: n(),
          retryLeaseId: g
        });
        if (!C.allowed)
          return C.fallbackPermissionMode && (s = C.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: C.code,
            statusCode: C.statusCode,
            messageZh: C.messageZh,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: h,
            nextPermissionMode: s,
            needsMeCard: C.needsMeCard,
            totalRunSpentUsd: z(u, "totalRunSpentUsd")
          };
        const k = await a.executeStep(_, A);
        if (k.ok) {
          const R = n(), I = k.actualCostUsd !== void 0 ? k.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Ze(I))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(I)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: h,
              nextPermissionMode: s,
              needsMeCard: le.parse({
                decisionId: `needs_bad_cost_${t.planId}_${_.stepId}`,
                triggerKind: "budget_cap_exceeded",
                pausedNodeId: _.stepId,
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
                createdAtIso: R
              }),
              totalRunSpentUsd: z(u, "totalRunSpentUsd")
            };
          const M = _.routeTier === "external_paid_hero" ? z(I, "actualCostUsd") : 0, T = z(
            u + M,
            "runSpentUsd"
          ), E = z(
            c + T,
            "projectSpentUsd"
          );
          m.push(
            $n.parse({
              entryId: `led_${pe(`${t.planId}:${_.stepId}:${R}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: M,
              approvedBy: C.approvedBy,
              createdAtIso: R
            })
          ), h.push(
            Dn.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: k.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: M > 0 ? M : 0.35,
              cachedAtIso: R
            })
          ), d.push(_.stepId), u = T;
          const P = z(
            i + u,
            "cycleSpentUsd"
          );
          if (me(u, r.runCostCapUsd) || me(E, r.projectCostCapUsd) || me(P, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const N = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${M.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${E.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: h,
              nextPermissionMode: s,
              needsMeCard: le.parse({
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
                    labelZh: `提高本次上限至 $${N.toFixed(2)} 并继续`,
                    actionType: "raise_cap",
                    payload: { runCostCapUsd: N }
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
        if (A += 1, _.routeTier !== "external_paid_hero" && A > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const R = n();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${_.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: h,
            nextPermissionMode: s,
            needsMeCard: le.parse({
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
            totalRunSpentUsd: z(u, "totalRunSpentUsd")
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
      newCacheEntries: h,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: z(u, "totalRunSpentUsd")
    };
  } finally {
    pd(
      a.approvalToken?.tokenId,
      g
    );
  }
}
function kd(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function mo(e, t, a, n) {
  const r = Ve(t, `${e}.capUsd`), s = Ve(a, `${e}.spentUsd`), c = Ve(n, `${e}.reservedUsd`), i = z(
    s + c,
    `${e}.effectiveUsedUsd`
  ), d = z(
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
    tone: kd(l)
  });
}
function Eu(e) {
  const t = $e.parse(
    e.budgetGuard ?? mt
  ), a = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: mo("run", t.runCostCapUsd, a, s),
    project: mo(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: mo("cycle", t.cycleCostCapUsd, r, s)
  });
}
const yd = f({
  schemaVersion: v(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: b().default(!0),
  includeMarkers: b().default(!0),
  prettyPrint: b().default(!0)
}), Cd = f({
  version: v(["1.10", "1.11"]).default("1.10"),
  targetApp: v(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: v(["relative", "absolute"]).default("relative"),
  includeSubtitles: b().default(!0)
}), Ad = f({
  container: v(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: v(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: v(["aac", "pcm_s16le"]).default("aac"),
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive(),
  bitrateKbps: p().int().positive().default(18e3),
  pixelFormat: v(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: o().min(1)
}), Td = v(["otio", "fcpxml", "local-render"]), Rd = f({
  id: o().min(1),
  projectId: o().min(1),
  projectRevision: Z,
  format: Td,
  range: ge.optional(),
  otio: yd.optional(),
  fcpxml: Cd.optional(),
  localRender: Ad.optional(),
  createdAt: o().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: G.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: G.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: G.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), ae = p().finite().int().nonnegative(), De = p().finite().int().positive(), Ed = v(["select", "blade"]), xd = v([
  "video",
  "take",
  "audio",
  "subtitle"
]);
f({
  activeTool: Ed,
  snappingEnabled: b(),
  snapTolerancePx: p().finite().positive(),
  zoomPxPerSec: p().finite().positive(),
  playheadFrame: ae,
  selectedClipIds: S(o().min(1)),
  hoveredBladeFrame: ae.nullable(),
  activeSnapGuideFrame: ae.nullable(),
  inlineEditingSubtitleId: o().min(1).nullable()
}).strict();
const Nd = f({
  op: x("split_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  atFrame: ae
}).strict(), Md = f({
  op: x("move_clip"),
  clipId: o().min(1),
  targetTrackId: o().min(1),
  newStartFrame: ae
}).strict(), Od = f({
  op: x("trim_clip"),
  clipId: o().min(1),
  edge: v(["in", "out"]),
  newFrame: ae
}).strict(), Pd = f({
  op: x("ripple_delete_clip"),
  trackId: o().min(1),
  clipId: o().min(1)
}).strict(), $d = f({
  op: x("insert_clip"),
  trackId: o().min(1),
  mediaAssetId: o().min(1),
  atFrame: ae,
  durationFrames: De,
  mode: v(["insert", "append"])
}).strict(), Dd = f({
  op: x("close_gaps"),
  trackId: o().min(1)
}).strict(), wd = f({
  op: x("snap_to_beats"),
  trackId: o().min(1),
  clipIds: S(o().min(1)).optional(),
  beatKind: v(["downbeat", "all"]).optional()
}).strict(), Ld = f({
  op: x("upsert_subtitle_cue"),
  cueId: o().min(1).optional(),
  startFrame: ae,
  endFrame: De,
  text: o().trim().min(1)
}).strict(), Fd = f({
  op: x("toggle_track"),
  trackId: o().min(1),
  flag: v(["solo", "mute", "locked"]),
  value: b()
}).strict(), Ud = Ce("op", [
  Nd,
  Md,
  Od,
  Pd,
  $d,
  Dd,
  wd,
  Ld,
  Fd
]), Un = Ud.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: G.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Bd = f({
  clipId: o().min(1),
  label: o().min(1),
  mediaAssetId: o().min(1),
  startFrame: ae,
  endFrame: De,
  sourceInFrame: ae,
  sourceOutFrame: De
}).strict(), Zd = f({
  trackId: o().min(1),
  kind: xd,
  name: o().min(1),
  solo: b(),
  mute: b(),
  locked: b(),
  clips: S(Bd)
}).strict(), Vd = f({
  cueId: o().min(1),
  startFrame: ae,
  endFrame: De,
  text: o().min(1)
}).strict(), Gd = f({
  frame: ae,
  kind: v(["downbeat", "beat"]),
  strength: p().finite().min(0).max(1)
}).strict(), Hd = f({
  mediaAssetId: o().min(1),
  label: o().min(1),
  kind: v(["video", "image", "audio"]),
  durationFrames: De
}).strict(), jd = f({
  trackId: o().min(1),
  startFrame: ae,
  endFrame: De
}).strict(), Kd = f({
  projectPath: o().min(1).nullable(),
  revision: Z,
  fps: p().finite().positive(),
  durationFrames: De,
  playheadFrame: ae,
  selectedClipIds: S(o().min(1)),
  tracks: S(Zd),
  subtitles: S(Vd),
  beatMarkers: S(Gd),
  availableMedia: S(Hd),
  gapsDetected: S(jd)
}).strict();
f({
  projectPath: o().min(1).nullable().optional()
}).strict();
const zd = f({
  projectPath: o().min(1).optional(),
  expectedRevision: Z,
  botId: o().min(1),
  role: oo,
  mode: x("propose_only"),
  targetAnchor: Ot,
  actionBubbleZh: o().trim().min(1),
  operations: S(Un).min(1),
  nowIso: o().min(1).optional()
}).strict(), qd = f({
  valid: b(),
  gapCount: ae,
  overlapCount: ae,
  outOfBoundsCount: ae
}).strict(), Bn = f({
  proposalId: o().min(1),
  expectedRevision: Z,
  botId: o().min(1),
  role: oo,
  mode: x("propose_only"),
  targetAnchor: Ot,
  actionBubbleZh: o().min(1),
  operations: S(Un).min(1),
  requiresNeedsMe: b(),
  needsMeDecisionId: o().min(1).optional(),
  appliedToMainTrack: x(!1),
  selfQc: qd,
  createdAtIso: o().min(1)
}).strict(), Zn = v([
  "fal",
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
v([
  "image",
  "video",
  "motion_graphic"
]);
const qo = v(["image", "video", "audio", "3d"]), Vn = v(["single", "multi_model"]), Gn = v([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), Hn = v([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
f({
  providerId: Zn,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: Gn,
  encryptedBlobBase64: o().min(1),
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: Hn
}).strict();
f({
  providerId: Zn,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: Gn,
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: Hn
}).strict();
const jn = v([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), Wd = /^[a-z0-9-]+\/[a-z0-9._/-]+$/, Ea = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Yd(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || Ea.has(e) || !Wd.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const a of t)
    if (a.length === 0 || a === "." || a === ".." || a.startsWith(".") || a.endsWith(".") || Ea.has(a))
      return !1;
  return !0;
}
const Ge = o().refine(
  Yd,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), Wo = v([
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
]), Xd = f({
  q: o().trim().max(256).optional(),
  modality: qo.optional(),
  category: Wo.optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: o().min(1).max(2048).optional(),
  includePricing: b().optional()
}).strict(), Kn = v(["fal_platform_api", "offline_preset_catalog"]), Qd = f({
  endpointId: Ge,
  displayName: o().trim().min(1).max(120),
  category: Wo,
  modality: qo,
  description: o(),
  status: o(),
  tags: S(o()),
  thumbnailUrl: o().url().optional(),
  modelUrl: o().url().optional(),
  licenseType: o().optional(),
  kind: o().optional(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  source: Kn
}).strict();
f({
  models: S(Qd),
  nextCursor: o().nullable(),
  hasMore: b(),
  source: Kn,
  pricingAvailable: b(),
  notice: o().optional()
}).strict();
const no = f({
  modelId: Ge,
  displayName: o().trim().min(1).max(120),
  modality: qo,
  category: Wo.optional(),
  isCustomEndpoint: b(),
  supportsImageToVideo: b(),
  estimatedUnitCostUsd: p().finite().min(0).max(100).nullable(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  typicalLatencySec: p().finite().positive().max(600),
  strengthTags: S(jn).min(1)
}).strict(), Yo = f({
  localMotionGraphicAlwaysOn: x(!0).default(!0),
  preferMotionGraphicForGraphics: b().default(!0),
  allowAllProviderModels: b().default(!0),
  pinnedFavoriteModelIds: S(Ge).default([]),
  blockedModelIds: S(Ge).default([]),
  enabledModelIds: S(Ge).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: S(no).default([]),
  defaultDispatchMode: Vn.default("single"),
  maxConcurrentCompareModels: p().int().min(1).max(3).default(2)
}).strict(), zn = v([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), Jd = v([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Fe = f({
  shotId: o().min(1),
  shotSemanticClass: zn,
  chosenChannel: Jd,
  selectedModelIds: S(Ge),
  estimatedCostUsd: p().finite().min(0),
  pricingUnknown: x(!0).optional(),
  rationaleZh: o().min(1)
}).strict(), ec = v([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
f({
  jobId: o().min(1),
  endpointId: Ge,
  requestId: o().min(1),
  status: ec,
  queuePosition: p().int().min(0).optional(),
  statusUrl: o().min(1),
  responseUrl: o().min(1),
  cancelUrl: o().min(1),
  downloadedLocalPath: o().min(1).optional()
}).strict();
const Xo = "alibaba/happy-wan/", Qo = v([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), tc = v(["480p", "720p", "1080p"]), xu = v(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), qn = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), Wn = "1080p", Ro = 5, oc = 45;
function Jo(e) {
  return e.startsWith(Xo);
}
function ea(e) {
  if (!Jo(e)) return;
  const t = e.slice(Xo.length).replace(/^prime\//, ""), a = Qo.safeParse(t);
  return a.success ? a.data : void 0;
}
function ac(e) {
  return Math.min(oc, Math.max(2, e));
}
const nc = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, io = Object.freeze(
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
    ...Qo.options.map((e) => ({
      modelId: `${Xo}${e}`,
      displayName: `HappyWan 4.0 · ${nc[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: Ro * qn[Wn],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      no.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), Yn = /* @__PURE__ */ new Set([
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
function ic(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const a = t?.trim().toLowerCase() ?? "";
  return a === "generation" || a === "video" || a === "image" || Yn.has(a) ? e : null;
}
function sc(e, {
  durationSec: t,
  actualDurationSec: a,
  resolution: n = Wn,
  catalogEntry: r
} = {}) {
  if (ea(e)) {
    const m = a ?? ac(
      t === void 0 || Number.isNaN(t) ? Ro : t
    ), h = qn[n] * 100;
    return Math.round(m * h) / 100;
  }
  const s = r?.modelId === e ? r : io.find((m) => m.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = ic(s.unitPriceUsd, s.pricingUnit), i = s.pricingUnit?.trim().toLowerCase() ?? "";
  if (c === null || !Yn.has(i)) return c;
  const d = a ?? t ?? Ro;
  if (!Number.isFinite(d) || d <= 0) return null;
  const l = c * d;
  return Number.isFinite(l) ? l : null;
}
function rc(e) {
  const t = ea(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function Nu(e) {
  const t = Xd.parse(e), a = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = io.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: rc(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !Jo(d.modelId) ? {
      unitPriceUsd: d.estimatedUnitCostUsd,
      pricingUnit: "generation"
    } : {},
    source: s
  })).filter(
    (d) => (!t.modality || t.modality === d.modality) && (!t.category || t.category === d.category) && `${d.endpointId} ${d.displayName} ${d.tags.join(" ")}`.toLowerCase().includes(a)
  ), i = r + n < c.length;
  return {
    models: c.slice(r, r + n),
    hasMore: i,
    nextCursor: i ? `preset:${r + n}` : null,
    source: s,
    pricingAvailable: !1,
    notice: "当前仅搜索内置模型。在桌面版保存 fal 密钥后可搜索全部模型。"
  };
}
const dc = Object.freeze(
  Yo.parse({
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
function cc(e = [], t = io) {
  const a = /* @__PURE__ */ new Map();
  for (const n of t)
    a.set(n.modelId, n);
  for (const n of e)
    a.set(n.modelId, no.parse(n));
  return Array.from(a.values());
}
const Ee = Object.freeze({
  repo: "ovs-offline://github.com/kangarooking/director-skills",
  commit: "301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5",
  license: "MIT"
}), ta = [
  "seedance-motion-studio",
  "cinematic-asset-prompts",
  "action-fight-prompt",
  "emotion-performance-director",
  "travel-skill",
  "travel-photo-to-video"
], lc = v(ta), mc = [
  ...ta,
  "ovs-cinematic-taste",
  "ovs-brand-15s",
  "ovs-beat-tighten",
  "ovs-caption-polish"
], xa = v(mc), uc = f({
  repo: x(Ee.repo),
  commit: x(Ee.commit),
  license: x(Ee.license)
}).strict(), pc = f({
  skillId: lc,
  labelZh: o().min(1).max(64),
  descriptionZh: o().min(1).max(200),
  category: x("director"),
  triggerPromptZh: o().min(1).max(320),
  recommendedRoles: S(o().min(1)).min(1),
  upstreamSource: uc
}).strict(), fc = [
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
    upstreamSource: Ee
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
    upstreamSource: Ee
  },
  {
    skillId: "action-fight-prompt",
    labelZh: "动作打戏分时序提示词",
    descriptionZh: "按 2–3 秒因果链、环境反馈与资产锁定设计电影级打斗与追逐提示词",
    category: "director",
    triggerPromptZh: "请使用 action-fight-prompt 为当前动作片段设计 2–3 秒分时序因果链与环境反馈提示词",
    recommendedRoles: ["storyboard-visual", "producer-director"],
    upstreamSource: Ee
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
    upstreamSource: Ee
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
    upstreamSource: Ee
  },
  {
    skillId: "travel-photo-to-video",
    labelZh: "旅拍照片首帧图生视频",
    descriptionZh: "将 1–10 张真实旅拍照片智能排序并生成统一视觉母版与逐镜克制运镜提示词",
    category: "director",
    triggerPromptZh: "请使用 travel-photo-to-video 为上传的旅拍照片规划推荐分镜顺序、统一视觉母版与逐镜首帧图生视频提示词",
    recommendedRoles: ["storyboard-visual", "visual-pack-partner"],
    upstreamSource: Ee
  }
], so = Object.freeze(
  fc.map((e) => {
    const t = pc.parse(e);
    return Object.freeze({
      ...t,
      recommendedRoles: Object.freeze([
        ...t.recommendedRoles
      ]),
      upstreamSource: Object.freeze({ ...t.upstreamSource })
    });
  })
), Xn = new Map(so.map((e) => [e.skillId, e]));
function hc(e) {
  return Xn.has(e);
}
function Mu(e) {
  return Xn.get(e);
}
function Ou(e) {
  return so.filter(
    (t) => t.recommendedRoles.includes(e)
  );
}
const gc = [...ta].sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), Ic = new RegExp(
  `(?:^|[\\s/])(${gc})(?=$|[\\s,，。.:：;；!?！？)）\\]】])`
);
function Pu(e) {
  if (!e) return;
  const a = Ic.exec(e)?.[1];
  return a && hc(a) ? a : void 0;
}
const ne = o().trim().min(1).max(160), vt = o().trim().min(1).max(200), wt = o().trim().min(1).max(2e3), et = p().int().min(0).max(10368e3), kt = p().finite().min(0).max(86400), zt = { startFrame: et.optional(), startSec: kt.optional() }, uo = { durationFrames: et.min(1).optional(), durationSec: kt.gt(0).optional() }, Lt = { clipId: ne.optional(), trackId: ne.optional(), clipIndex: p().int().min(0).max(1e5).optional() }, po = he([Xa, x("cross_dissolve")]), Na = V(ne, he([p().finite().min(-1e5).max(1e5), b(), vt])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), oa = f({
  type: x("import_local_media"),
  filePath: o().min(1).max(4096),
  targetTrack: ne.optional(),
  ...zt,
  title: vt.optional(),
  replaceTrack: b().optional()
}).strict(), _c = oa.omit({ type: !0 }).extend({
  requestId: o().uuid(),
  fileName: o(),
  parentDir: o(),
  sizeBytes: p().int().nonnegative(),
  mediaKind: v(["video", "audio", "image"])
}).strict(), Eo = Ce("type", [
  f({
    type: x("set_project_meta"),
    title: vt.optional(),
    fps: p().finite().min(12).max(120).optional(),
    width: p().int().min(256).max(7680).optional(),
    height: p().int().min(256).max(7680).optional()
  }).strict(),
  f({
    type: x("add_shot_clip"),
    trackId: ne.optional(),
    trackKind: Qa.optional(),
    title: vt.optional(),
    label: vt.optional(),
    ...zt,
    ...uo,
    prompt: wt.optional(),
    notes: wt.optional(),
    transitionIn: po.optional(),
    colorTag: ne.optional()
  }).strict(),
  oa,
  f({ type: x("trim_clip"), ...Lt, inFrame: et.optional(), outFrame: et.optional(), ...uo }).strict(),
  f({ type: x("split_clip"), ...Lt, atFrame: et.optional(), atSec: kt.optional() }).strict(),
  f({ type: x("move_clip"), ...Lt, targetTrackId: ne.optional(), ...zt }).strict(),
  f({ type: x("delete_clip"), ...Lt }).strict(),
  f({
    type: x("upsert_subtitle"),
    subtitleId: ne.optional(),
    ...zt,
    endFrame: et.optional(),
    endSec: kt.optional(),
    text: wt,
    style: f({
      position: v(["bottom", "top", "center"]).optional(),
      color: o().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: p().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  f({
    type: x("update_color_grade"),
    exposure: p().min(-6).max(6).optional(),
    contrast: p().min(0).max(3).optional(),
    saturation: p().min(0).max(3).optional(),
    temperature: p().min(-100).max(100).optional(),
    warmth: p().finite().min(-100).max(100).optional(),
    lutPreset: ne.optional()
  }).strict(),
  f({
    type: x("set_transition"),
    clipId: ne.optional(),
    boundary: v(["in", "out"]).optional(),
    transitionType: po.optional(),
    typeName: po.optional(),
    ...uo
  }).strict(),
  f({ type: x("apply_motion_graphic"), clipId: ne.optional(), preset: ne, params: Na }).strict(),
  f({ type: x("apply_motion_3d"), clipId: ne.optional(), preset: ne, params: Na }).strict(),
  f({
    type: x("propose_ai_generation"),
    prompt: wt,
    modelId: ne.optional(),
    modality: v(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: kt.gt(0).max(600).optional(),
    aspectRatio: o().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: ne.optional()
  }).strict()
]), Sc = S(Eo).max(64), bc = f({
  batchKey: o().min(1),
  appliedCount: p().int().nonnegative(),
  skippedCount: p().int().nonnegative(),
  proposalCount: p().int().nonnegative(),
  summaryZh: o(),
  status: v(["applied", "proposed", "undone", "skipped"]),
  warnings: S(o()).optional(),
  pendingActions: Sc.optional(),
  pendingMediaAuthorizations: S(_c).max(64).optional()
}).strict(), vc = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "import_local_media",
  "move_clip",
  "upsert_subtitle"
]), kc = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "trim_clip",
  "set_transition"
]);
function qt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Ma(e) {
  if (!qt(e)) return e;
  const t = typeof e.type == "string" ? e.type : "", a = vc.has(t), n = kc.has(t);
  if (!a && !n) return e;
  const r = Object.prototype.hasOwnProperty.call(e, "pos"), s = Object.prototype.hasOwnProperty.call(e, "dur");
  if (!r && !s) return e;
  const c = { ...e };
  if (a && r && c.startSec === void 0 && c.startFrame === void 0) {
    const i = c.pos;
    if (typeof i == "number" && Number.isFinite(i) && i >= 0)
      c.startSec = i, delete c.pos;
    else if (qt(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "startFrame" || l === "startSec") && (i.startFrame !== void 0 && (c.startFrame = i.startFrame), i.startSec !== void 0 && (c.startSec = i.startSec), delete c.pos);
    }
  }
  if (n && s && c.durationSec === void 0 && c.durationFrames === void 0) {
    const i = c.dur;
    if (typeof i == "number" && Number.isFinite(i) && i > 0)
      c.durationSec = i, delete c.dur;
    else if (qt(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "durationFrames" || l === "durationSec") && (i.durationFrames !== void 0 && (c.durationFrames = i.durationFrames), i.durationSec !== void 0 && (c.durationSec = i.durationSec), delete c.dur);
    }
  }
  return c;
}
function yc(e) {
  let t = "", a = !1, n = !1;
  for (let r = 0; r < e.length; r += 1) {
    const s = e[r];
    if (a) {
      t += s, n ? n = !1 : s === "\\" ? n = !0 : s === '"' && (a = !1);
      continue;
    }
    if (s === '"') {
      a = !0, t += s;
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
function Cc(e) {
  const t = [], a = [], n = (d) => {
    let l;
    try {
      l = JSON.parse(d.length <= 131072 ? d : "");
    } catch {
      a.push("动作块不是有效的 JSON。");
      return;
    }
    const m = l && typeof l == "object" && "actions" in l ? l.actions : l;
    if (!Array.isArray(m)) {
      a.push("动作块必须是 JSON 数组或包含 actions 数组的对象。");
      return;
    }
    let h = m.length > 64;
    m.slice(0, 64).forEach((u, g) => {
      const _ = Eo.safeParse(Ma(u));
      if (_.success)
        t.length < 64 ? t.push(_.data) : h = !0;
      else {
        const A = _.error.issues[0];
        a.push(`第 ${g + 1} 项动作无效：${A?.path.join(".") || "动作"} ${A?.message ?? ""}`);
      }
    }), h && a.push("超出 64 项动作上限。");
  }, r = (d) => {
    if (d.length > 131072) return !1;
    let l;
    try {
      l = JSON.parse(yc(d));
    } catch {
      return !1;
    }
    const m = Array.isArray(l) ? l : qt(l) && Array.isArray(l.actions) ? l.actions : null;
    if (!m || m.length === 0 || m.length > 64 || t.length + m.length > 64)
      return !1;
    const h = [];
    for (const u of m) {
      const g = Eo.safeParse(Ma(u));
      if (!g.success) return !1;
      h.push(g.data);
    }
    return t.push(...h), !0;
  };
  let s, c = 0;
  const i = [];
  for (const d of e.matchAll(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)(?:\r?\n|$)/gm)) {
    const l = d[1], m = d[2].trim(), h = d.index + d[0].length;
    if (s) {
      if (m || l[0] !== s.marker[0] || l.length < s.marker.length) continue;
      const u = e.slice(s.bodyStart, d.index);
      s.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), n(u), c = h) : s.kind === "json" && r(u) && (i.push(e.slice(c, s.fenceStart)), c = h), s = void 0;
    } else {
      const u = m.toLowerCase(), g = l[0] === "`" && u === "ovs-actions" ? "ovs-actions" : u === "json" || u === "jsonc" ? "json" : "other";
      s = { marker: l, kind: g, fenceStart: d.index, bodyStart: h };
    }
  }
  return s?.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), a.push("动作块未关闭。")) : i.push(e.slice(c)), { displayText: i.join("").trim(), actions: t, warnings: a };
}
const Qn = /\.(?:mp4|mov|webm|png|jpe?g|webp|wav|mp3|m4a|aac)$/i, Ac = /(?:contact-sheet|contact_sheet|fullres_inspect|gui-|screenshot|thumb|\.tmp)/i, Tc = /(?:hud|overlay|alpha|transparent|caption|title|lower[_-]?third)/i, Rc = /(?:^|[\/_-])(?:sfx|foley|whoosh|boom|impact|vo|voice|voiceover|narration|dub)(?:[._\/-]|$)|音效|配音|旁白/i;
function Oa(e) {
  return e.trim().replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Ec(e) {
  const t = e.toLowerCase();
  return /\.(?:png|jpe?g|webp)$/.test(t) ? "trk_v2" : t.endsWith(".webm") ? Tc.test(t) ? "trk_v2" : "trk_v1" : /\.(?:mp4|mov)$/.test(t) ? "trk_v1" : /\.(?:wav|mp3|m4a|aac)$/.test(t) ? Rc.test(e) ? "trk_a2" : "trk_a1" : "trk_v1";
}
function xc(e) {
  let t = e.trim();
  for (; /[.,;:!?)\]}>"'`，。；！？、]$/.test(t) && !Qn.test(t); )
    t = t.slice(0, -1);
  return t;
}
function $u(e, t = {}) {
  if (t.permissionMode !== "generate_without_asking" && t.permissionMode !== "auto_execute")
    return [];
  if (!e || typeof e != "string") return [];
  const a = /* @__PURE__ */ new Set();
  if (t.existingUris) {
    for (const i of t.existingUris)
      if (typeof i == "string" && i.trim().length > 0) {
        const d = i.startsWith("file://") ? i.slice(7) : i;
        a.add(Oa(d));
      }
  }
  const n = [], r = (i, d) => {
    let l = d.trim();
    if (l.startsWith("file:///")) l = l.slice(7);
    else if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(l)) return;
    l = xc(l), !(!l.startsWith("/") || l.startsWith("//") || l.includes("..") || /[\u0000-\u001f\u007f]/.test(l)) && Qn.test(l) && (Ac.test(l) || n.push({ index: i, filePath: l }));
  };
  for (const i of e.matchAll(/`([^`\r\n]+)`|"([^"\r\n]+)"|'([^'\r\n]+)'|\]\(([^)\r\n]+)\)/g)) {
    const d = i[1] ?? i[2] ?? i[3] ?? i[4] ?? "";
    r(i.index ?? 0, d);
  }
  for (const i of e.matchAll(/(?:^|[\s(:：=,\[，、])((?:file:\/\/)?\/[^\s`"'()<>\[\]{}]+)/g)) {
    const d = i.index ?? 0, l = Math.max(0, d - 24), m = d + i[0].length - i[1].length, h = e.slice(l, m);
    /(?:[a-zA-Z][a-zA-Z\d+.-]*:\/\/)\S*$/i.test(h) || r(d, i[1]);
  }
  n.sort((i, d) => i.index - d.index);
  const s = [], c = /* @__PURE__ */ new Set();
  for (const { filePath: i } of n) {
    const d = Oa(i);
    if (c.has(d) || a.has(d)) continue;
    c.add(d);
    const l = oa.safeParse({
      type: "import_local_media",
      filePath: i,
      targetTrack: Ec(i)
    });
    l.success && s.length < 64 && s.push(l.data);
  }
  return s;
}
const Nc = [
  "【成片铁律】原生能力优先：有原生视频理解/图像媒体生成直接用，不足或需确定性遥测再调外接AI/Blender/FFmpeg。",
  "禁Box/Sphere/Cylinder/Torus/线框拼装英雄主体，无Blender走$0 WebGL2 PBR(.glb)。",
  "2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"
].join(`
`), Pa = `用[...]或{ "actions": [...] }(clipIndex从0起;帧优先):
\`\`\`ovs-actions
[{"type":"set_project_meta"}]
\`\`\`
set_project_meta title fps width height
add_shot_clip trackId trackKind title label startFrame/startSec durationFrames/durationSec prompt notes
import_local_media filePath targetTrack startFrame/startSec title replaceTrack
trim_clip|split_clip|move_clip|delete_clip(clipId/trackId/clipIndex): trim inFrame outFrame durationFrames/durationSec | split atFrame atSec | move targetTrackId startFrame/startSec
upsert_subtitle subtitleId startFrame/startSec endFrame endSec text style(position,color,fontSize)
update_color_grade exposure(-6..6) contrast(0..3) saturation(0..3) temperature(-100..100) warmth(-100..100) lutPreset
temperature 优先;|warmth| <= 1乘100,|warmth| > 1直用
set_transition clipId boundary transitionType/typeName durationFrames/durationSec
apply_motion_graphic/apply_motion_3d clipId preset params
真实/HyperFrames产媒必用placeOnTrack或末尾ovs-actions import_local_media分轨上轨（禁仅贴路径，禁压扁替换 trk_v1），不得add_shot_clip冒充，禁大幅 glass_lower_third挡MP4的UI/字幕；独立V1/V2/A1/A2/S1非单MP4，字幕放S1，预算>$0直调工具，交接@成员名。
${Nc}`;
function Mc(e, t) {
  if (e) {
    const a = e.trim(), n = Math.max(a.lastIndexOf("/"), a.lastIndexOf("\\"));
    if (n > 0) {
      const r = a[n];
      return `${a.slice(0, n)}${r}assets`;
    }
  }
  return t?.trim() || void 0;
}
function Du(e) {
  const { project: t, filePath: a, outputDir: n } = e, { width: r, height: s, fps: c } = t.settings, i = ($, w = 32) => Ft(Array.from($).slice(0, w).join("")), d = t.tracks.flatMap(($) => $.clips.map((w) => ({ track: $, clip: w }))), l = d.find(({ clip: $ }) => $.id === t.selectedClipId)?.clip, m = d.flatMap(({ clip: $ }) => $.subtitleCues), h = t.nodeGraphs.flatMap(($) => $.nodes).find(($) => $.kind === "color_grade"), u = t.nodeGraphs.flatMap(($) => $.nodes).find(($) => $.kind === "lut_3d"), g = e.playheadFrame ?? Math.round(Se(t.playhead) * c), _ = "<untrusted-project-data>", A = "</untrusted-project-data>", C = 3072 - Re(`${_}

${A}
${Pa}`).length, k = C - 88, R = [];
  let I = 0;
  const M = ($, w = k) => {
    const U = Re($).length + (R.length ? 1 : 0);
    I + U <= w && (R.push($), I += U);
  }, T = d.reduce(($, { clip: w }) => Math.max(
    $,
    Se(w.timelineStart) + Se(w.sourceRange.duration)
  ), 0);
  M(`工程：${i(t.name, 64)} ${r}x${s} ${c}fps ${T.toFixed(2)}s ${d.length} 片段`), M(`播放头：${g}f ${(g / c).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`);
  const E = t.budgetGuard ?? mt, P = Rt(t.costLedger);
  if (id(E))
    M("预算：$0 纯本地模式（禁付费外调）");
  else {
    const $ = Math.max(0, E.projectCostCapUsd - P);
    M(`预算：单次上限 $${E.runCostCapUsd.toFixed(2)} · 工程已花 $${P.toFixed(2)} / 上限 $${E.projectCostCapUsd.toFixed(2)}（剩余 $${$.toFixed(2)}）`);
  }
  if (M(`选中：${l ? `${i(l.id, 160)} ${i(l.name)}` : "无"}`), M(`字幕：${m.length} ${m.slice(0, 2).map(($) => i($.text, 20)).join(" ")}`), h?.kind === "color_grade") {
    const { exposure: $, contrast: w, saturation: U, temperature: K } = h.params;
    M(`调色：exposure=${$} contrast=${w} saturation=${U} temperature=${K} lut=${u?.kind === "lut_3d" && u.params.lutId ? i(u.params.lutId) : "-"}`);
  }
  const N = t.assetReferences;
  if (N && N.length > 0) {
    const $ = (q) => q.replace(/[\r\n\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\[/g, "(").replace(/\]/g, ")").trim(), w = (q) => q.replace(/</g, "\\u003c").replace(/>/g, "\\u003e"), U = N.length, K = `assets(${U}): `, de = Math.max(0, Math.min(360, k - I - (R.length ? 1 : 0))), Q = [];
    for (let q = 0; q < U; q += 1) {
      const ie = N[q], Le = w($(ie.id)), D = w($(ie.kind)), J = Array.from($(ie.name)).slice(0, 24), ut = w(J.join("")), Ke = `${Le}[${D}:${ut}]`, fa = U - (q + 1), pt = fa > 0 ? ` (+${fa} more)` : "", Ei = `${K}${[...Q, Ke].join(", ")}${pt}`;
      if (Re(Ei).length <= de)
        Q.push(Ke);
      else {
        if (Q.length === 0) {
          const ft = [...J];
          for (; ft.length > 0 && Re(`${K}${Le}[${D}:${w(ft.join(""))}]${pt}`).length > de; )
            ft.pop();
          const xi = ft.length > 0 ? `${K}${Le}[${D}:${w(ft.join(""))}]${pt}` : Re(`${K}${Le}[${D}]${pt}`).length <= de ? `${K}${Le}[${D}]${pt}` : `${K}(+${U} more)`;
          M(xi);
        }
        break;
      }
    }
    if (Q.length > 0) {
      const q = U - Q.length;
      M(`${K}${Q.join(", ")}${q > 0 ? ` (+${q} more)` : ""}`);
    }
  }
  const y = ($) => /^[\w.-]+$/.test($) ? $ : Ft($);
  M(`轨道：${t.tracks.map(($) => `${y($.id)}:${$.kind}`).join(" ")}`);
  const L = d.slice(0, 30);
  let F;
  for (const [$, { track: w, clip: U }] of L.entries()) {
    w.id !== F && (M(`[${y(w.id)}]`), F = w.id);
    const K = Se(U.timelineStart), de = K + Se(U.sourceRange.duration), Q = `${y(U.id)} ${Math.round(K * c)}-${Math.round(de * c)}f `, q = Math.floor((k - I) / (L.length - $)), ie = Array.from(U.name).slice(0, 32);
    for (; ie.length && Re(Q + i(ie.join(""))).length + 1 > q; ) ie.pop();
    M(ie.length ? Q + i(ie.join("")) : Q.trimEnd());
  }
  const X = Mc(a, n);
  return X && M(`输出目录：${Ft(X)}`, C), a && M(`工程路径：${Ft(a)}`, C), `${_}
${R.join(`
`)}
${A}
${Pa}`;
}
function Ft(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const ro = v([
  "orca-plugin",
  "desktop-standalone"
]), $a = f({
  carrierMode: ro,
  embedBotChat: b(),
  showPluginConfigSidebar: b(),
  canJumpToOrcaGroup: b()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: G.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: G.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function wu(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? $a.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : $a.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const Oc = v([
  "orca_real_bot",
  "builtin_local_perspective"
]), Jn = v([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), Pc = f({
  hasVideoStudioMcp: b(),
  installedOvsSkills: S(o().min(1)),
  soulCapabilityTag: b(),
  explicitProjectBinding: b()
}).strict(), ei = f({
  name: o().min(1).optional(),
  on: o().min(1).optional(),
  serverTargetKind: v(["server", "client"]).optional()
}).strict(), ti = f({
  botId: o().min(1),
  displayName: o().min(1),
  displayNameZh: o().min(1).optional(),
  alias: o().min(1).optional(),
  mentionHandle: o().min(1).optional(),
  role: o().min(1).optional(),
  agent: o().min(1),
  origin: Oc,
  linkState: Jn,
  paused: b(),
  isDefaultLead: b(),
  specialtySummary: o().min(1),
  signals: Pc,
  hostLabel: o().min(1).optional(),
  isRemoteHost: b().optional(),
  server: ei.optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: b().optional()
}).strict(), $c = f({
  proposalId: o().min(1),
  titleZh: o().min(1),
  authorBotName: o().min(1),
  status: v(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: o().min(1)
}).strict(), Lu = f({
  activeProjectPath: o().min(1).nullable(),
  editorOpen: b(),
  mcpServerStatus: v(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: o().min(1).nullable(),
  defaultResponderBotId: o().min(1).nullable(),
  discoveredBots: S(ti),
  defaultPermissionMode: lt,
  defaultCostCapUsd: p().finite().min(0.1).max(100),
  recentProposals: S($c)
}).strict(), Dc = f({
  command: o().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  available: b(),
  unavailableReasonZh: o().min(1).optional()
}).strict(), wc = f({
  skillId: o().min(1),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  triggerPromptZh: o().min(1),
  category: v(["quick", "director"]).optional()
}).strict(), Lc = f({
  serverId: o().min(1),
  labelZh: o().min(1),
  status: v(["ready", "offline", "setup_required"]),
  toolCount: p().int().min(0)
}).strict(), Fc = f({
  harnessId: o().min(1),
  supportsMultimodalFiles: b(),
  slashCommands: S(Dc),
  installedSkills: S(wc),
  mcpServers: S(Lc),
  supportsThinkingStream: b(),
  supportsToolCallInspection: b(),
  supportsInterruptAndQueue: b(),
  supportsNativeSessionHandoff: b()
}).strict(), Uc = v([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), Bc = f({
  callId: o().min(1),
  toolName: o().min(1),
  argsPreview: o(),
  durationMs: p().finite().min(0),
  status: v(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: o()
}).strict(), Zc = f({
  workerId: o().min(1),
  labelZh: o().min(1),
  status: v(["running", "done", "blocked"]),
  targetAnchor: o().min(1).optional()
}).strict(), Vc = f({
  artifactId: o().min(1),
  kind: v(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: o().min(1),
  uriOrPath: o().min(1)
}).strict(), Gc = f({
  stepId: o().min(1),
  kind: v(["tool", "assistant_note", "status"]),
  label: o().min(1),
  toolName: o().min(1).optional(),
  state: v(["running", "completed", "failed", "info"]).optional(),
  detail: o().optional()
}).strict(), oi = f({
  turnId: o().min(1),
  state: Uc,
  thinkingSummary: o().optional(),
  toolCalls: S(Bc),
  workerLinks: S(Zc).optional(),
  artifactLinks: S(Vc).optional(),
  orcaChatId: o().min(1).optional(),
  orcaChatEnvironment: o().min(1).optional(),
  activitySteps: S(Gc).optional(),
  startedAtMs: p().int().min(0).optional(),
  completedAtMs: p().int().min(0).optional(),
  agentStatusDetail: o().min(1).optional(),
  actionExecution: bc.optional()
}).strict(), aa = f({
  attachmentId: o().min(1),
  kind: v(["image", "video", "audio", "project", "file"]),
  filePath: o().min(1),
  displayName: o().min(1),
  mimeType: o().min(1).optional(),
  sizeBytes: p().int().min(0).optional()
}).strict();
function Fu(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const ai = v([
  "user",
  "bot",
  "system"
]), Hc = f({
  messageId: o().min(1),
  roomMessageId: o().uuid().optional(),
  senderType: ai,
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: S(aa).optional(),
  slashCommand: o().min(1).optional(),
  mentions: S(o().min(1)),
  routedToBotIds: S(o().min(1)),
  sourceCarrier: ro,
  orcaChatId: o().min(1).optional(),
  readOnlySideChat: b().optional(),
  turnTrace: oi.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1)
}).strict(), jc = v([
  "orca_linked_group",
  "local_builtin_studio"
]), Kc = f({
  roomMode: jc,
  defaultResponderBotId: o().min(1).nullable(),
  linkedBotIds: S(o().min(1)),
  messages: S(Hc),
  executedActionBatchKeys: S(o().min(1)).optional()
}).strict(), ni = Object.freeze([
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
function na(e) {
  for (const t of ni)
    if (t.test(e))
      return !0;
  return !1;
}
const zc = v([
  "orca_custom_editor",
  "desktop_app"
]), Uu = f({
  schemaVersion: x(1),
  activeProjectPath: o().min(1).nullable(),
  activeProjectRevision: Z,
  carrier: zc,
  defaultResponderBotId: o().min(1).nullable(),
  linkedStudioBots: S(o().min(1)),
  permissionMode: lt,
  pendingNeedsMeIds: S(o().min(1)),
  updatedAtIso: o().min(1)
}).strict().superRefine((e, t) => {
  const a = (n, r) => {
    typeof n == "string" && na(n) && t.addIssue({
      code: G.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  a(e.activeProjectPath, ["activeProjectPath"]), a(e.defaultResponderBotId, ["defaultResponderBotId"]), a(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (n, r) => a(n, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (n, r) => a(n, ["pendingNeedsMeIds", r])
  );
}), Bu = f({
  status: dn,
  orcaAppInstalled: b(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: b(),
  pluginInstalled: b(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1),
  discoveredBots: S(ti),
  linkedCount: p().int().min(0),
  capableUnboundCount: p().int().min(0),
  unrelatedHiddenCount: p().int().min(0),
  probeDurationMs: p().finite().min(0),
  groupBindingSignature: o().min(1).optional()
}).strict(), xo = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: Be["director-bot"].responsibilityZh,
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
    specialtySummary: Be["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: Be["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: Be["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function Da(e) {
  const t = e && xo.some((a) => a.botId === e) ? e : "director-bot";
  return xo.map((a) => ({
    ...a,
    isDefaultLead: a.botId === t,
    signals: {
      ...a.signals,
      installedOvsSkills: [...a.signals.installedOvsSkills]
    }
  }));
}
function Zu(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Wt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const Vu = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function Gu(e = [], t = [], a) {
  const n = e.filter(Wt);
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
    defaultResponderBotId: a && xo.some((s) => s.botId === a) ? a : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function Hu(e) {
  const { roomMode: t, orcaConnected: a } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && a && n > 0;
  return Fc.parse({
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
      ...so.map((s) => ({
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
    supportsNativeSessionHandoff: a
  });
}
function qc(e) {
  const t = [], a = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = a.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function Wc(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function ju(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const Et = (e) => e.replace(/./gu, (t) => {
  const a = t.toLowerCase();
  return a.length === t.length ? a : t;
}), ii = ["everyone", "全员", "all", "所有人", "全体"], wa = new Set(ii);
function Yc(e, t = []) {
  const a = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), n = Et(a), r = [...t, ...ii].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
  let c = -1;
  for (const { index: i } of a.matchAll(/@/g)) {
    const d = a[i - 1];
    if (i < c || i !== c && d && (!/[\s\p{P}]/u.test(d) || /[._%+-]/.test(d))) continue;
    const l = i + 1, m = r.find((u) => {
      if (!n.startsWith(u, l)) return !1;
      const g = a.slice(l + u.length);
      return !g || /^[\s\p{P}]/u.test(g) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(g);
    }), h = m ? a.slice(l, l + m.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(a.slice(l))?.[0];
    h && (s.add(h), c = l + h.length);
  }
  return [...s];
}
function Xc(e) {
  const t = new Map(e.map((a) => [Et(a.botId), a]));
  for (const a of e)
    for (const n of [
      a.displayName,
      a.displayName.replace(/\s+/g, ""),
      a.displayNameZh,
      a.alias,
      a.mentionHandle,
      a.role
    ]) {
      const r = n && Et(n.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, a);
    }
  return t;
}
function Ku(e, t, a) {
  const n = a.content.trim(), r = qc(n), s = Wc(n);
  if (n.length === 0 && (!a.attachments || a.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((u) => u.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : Da(e.defaultResponderBotId) : t, d = Xc(i), l = a.explicitMentions && a.explicitMentions.length > 0 ? Array.from(
    new Set(
      a.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Yc(n, [...d.keys()]);
  if (l.length > 0) {
    const u = [], g = [], _ = [], A = [], C = l.some((k) => wa.has(Et(k)));
    if (C && e.roomMode === "orca_linked_group") {
      const k = i.filter(Wt);
      u.push(...new Set(k.filter((R) => !R.paused).map(({ botId: R }) => R))), u.length || A.push(...new Set(k.map(({ botId: R }) => R)));
    }
    for (const k of l) {
      const R = Et(k);
      if (wa.has(R)) continue;
      const I = d.get(R);
      if (!I) {
        g.push(k);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Wt(I)) {
          _.push(I.botId);
          continue;
        }
        if (I.paused) {
          if (C && u.length) continue;
          A.push(I.botId);
          continue;
        }
      } else if (I.paused) {
        A.push(I.botId);
        continue;
      }
      u.includes(I.botId) || u.push(I.botId);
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
    if (_.length > 0) {
      const k = _.map((R) => {
        const I = i.find((M) => M.botId === R);
        return I ? I.displayName : R;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_UNBOUND",
        unboundBotIds: _,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${k.join("、")}」尚未绑定本工程，请先在「管理可联动 Bots」中一键加入后再 @ 派单。`
      };
    }
    if (A.length > 0) {
      const k = A.map((R) => {
        const I = i.find((M) => M.botId === R);
        return I ? I.displayName : R;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: A,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${k.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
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
    const g = i.find((_) => _.botId === u);
    return g ? g.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${g.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : Wt(g) ? {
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
  const m = i.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? i.filter((u) => u.origin === "builtin_local_perspective") : Da(e.defaultResponderBotId), h = m.find((u) => u.botId === e.defaultResponderBotId) ?? m[0];
  return {
    ok: !0,
    statusCode: 200,
    roomMode: "local_builtin_studio",
    mentions: [],
    routedToBotIds: [h.botId],
    defaultResponderBotId: h.botId,
    routingKind: "offline_builtin",
    isOfflineBuiltin: !0,
    ...s ? { slashCommand: s } : {},
    extractedFilePaths: r
  };
}
const gt = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: gt.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: gt.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: gt.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: gt.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: gt.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
f({
  messageId: o().min(1).optional(),
  senderType: ai.default("bot"),
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: S(aa).optional(),
  mentions: S(o().min(1)).default([]),
  routedToBotIds: S(o().min(1)).default([]),
  sourceCarrier: ro.default("orca-plugin"),
  turnTrace: oi.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}).strict();
f({
  content: o(),
  senderId: o().min(1).default("creator-local"),
  senderName: o().min(1).default("创作者"),
  explicitMentions: S(o().min(1)).optional(),
  attachments: S(aa).optional(),
  sourceCarrier: ro.default("desktop-standalone"),
  createdAtIso: o().min(1).optional()
}).strict();
const ia = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Ut = "bot-group-member-", Qc = o().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === Ut.length + 36 && e.slice(0, Ut.length).toLowerCase() === Ut && ia.test(e.slice(Ut.length)), "Invalid Orca group member session ID"), si = V(o().min(1), Qc), Jc = f({
  groupId: o().min(1),
  groupTitle: o().min(1),
  nativeGroupId: o().min(1).optional(),
  hostScope: o().min(1),
  serverOn: o().min(1).optional(),
  memberChatIdByBotId: si
}).strict();
f({
  schemaVersion: x(1).default(1),
  linkedBotIds: S(o().min(1)).default([]),
  projectBindings: V(o().min(1), S(o().min(1))).default({}),
  defaultResponderByProject: V(o().min(1), o().min(1)).default({}),
  groupLabelByProject: V(o().min(1), o().min(1)).default({}),
  groupBindingByProject: V(o().min(1), Jc).optional(),
  memberChatIdByBotId: si.optional(),
  displayNameByBotId: V(o().min(1), o().min(1)).default({}),
  updatedAtIso: o().min(1).optional()
}).passthrough();
const La = "you are responding in the shared group", fo = "original human instruction", ho = "Original human instruction (room message ", go = "<quoted_room_history>", Io = "</quoted_room_history", ri = 48e3, Yt = "[OVS-Turn:", Fa = /^\[OVS-Context:[^\r\n\]]*\]\s*/;
function el(e) {
  return di(e) !== void 0;
}
function di(e) {
  if (e.startsWith(Yt))
    for (let t = Yt.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(Yt.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function tl(e) {
  const t = [];
  let a = 0, n = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + go.length).toLowerCase() === go) {
      c = i + go.length, a === 0 && (t.push(e.slice(n, i)), r = c), a++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + Io.length).toLowerCase() !== Io) continue;
    let d = i + Io.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (a === 0) return null;
      c = d + 1, a--, a === 0 && (s = !0, t.push(`
`), r = -1, n = c);
    }
  }
  return a === 0 && t.push(e.slice(n)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function ol(e) {
  let t = 0;
  for (const a of e.split(`
`)) {
    const n = a.trimStart();
    if (n.slice(0, fo.length).toLowerCase() === fo) {
      const r = n.slice(fo.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], m = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && ia.test(l) && m.startsWith(":") && (s = r.length - m.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + a.length - r.length + s + 1, roomMessageId: c };
    }
    t += a.length + 1;
  }
}
function al(e) {
  return ci(e, !1);
}
function ci(e, t) {
  if (e.length > ri) return null;
  const a = e.trim(), n = tl(a);
  if (!n || n.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = n;
  if (t && No.test(r)) return null;
  const c = a.slice(0, La.length).toLowerCase() === La;
  if (c || s) {
    const i = ol(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && No.test(a) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(ho)) {
    const i = ho.length + 36, d = e.slice(ho.length, i);
    if (e.startsWith("):", i) && ia.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const No = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im, It = "<studio_room_history>", _o = "</studio_room_history";
function Ua(e) {
  const t = e.trimStart();
  if (t.slice(0, It.length).toLowerCase() !== It)
    return e;
  let a = 0, n = 0;
  for (; n < t.length; ) {
    const r = t.indexOf("<", n);
    if (r < 0) break;
    if (t.slice(r, r + It.length).toLowerCase() === It) {
      a++, n = r + It.length;
      continue;
    }
    if (n = r + 1, t.slice(r, r + _o.length).toLowerCase() !== _o)
      continue;
    let s = r + _o.length;
    for (; s < t.length && t[s].trim() === ""; ) s++;
    if (t[s] === ">" && (a--, n = s + 1, a === 0))
      return t.slice(n).trimStart();
  }
  return null;
}
function nl(e) {
  if (e.length > ri) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), a = ci(t, !0);
  if (!a) return null;
  let n = a.content.trim();
  const r = di(n);
  if (r) {
    n = n.slice(Yt.length + r.length + 1).trim(), n = n.replace(Fa, "").trim();
    const s = Ua(n);
    if (s === null) return null;
    n = s.trim();
    const c = /^Creator Request:\r?\n/m.exec(n);
    c && (n = n.slice(c.index + c[0].length).trim());
  } else {
    n = n.replace(Fa, "").trim();
    const s = Ua(n);
    if (s === null) return null;
    n = s.trim();
  }
  return No.test(n) ? null : { ...a, content: n, turnTag: r };
}
function il(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const a = e === "user" ? nl(t) : null, n = e === "user" ? a : al(t);
  if (!n) return null;
  const r = n.content.trim();
  if (e === "assistant" && el(r)) return null;
  const s = e === "assistant" ? Cc(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: n.roomMessageId,
    turnTag: a?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function zu(e, t) {
  const a = il(e, t);
  return a?.content ? { content: a.content, ...a.roomMessageId ? { roomMessageId: a.roomMessageId } : {} } : null;
}
function qu(e, t, a) {
  const n = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, n(t).toLowerCase(), n(a)]);
}
const Wu = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), sl = v([
  "bot_chat_handoff",
  "native_host_card"
]), rl = v([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), li = v([
  "native_host_cli",
  "safe_bridge_guided"
]), dl = v([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), cl = v(["orca_group", "custom_bots"]), ll = f({
  botId: o().min(1),
  displayName: o().min(1),
  agent: o().min(1),
  specialtySummary: o().min(1),
  hasVideoStudioMcp: b(),
  installedOvsSkills: S(o().min(1)),
  soulCapabilityTag: b().optional(),
  paused: b().optional(),
  linkState: Jn.optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: b().optional(),
  server: ei.optional(),
  groupMemberChatId: o().min(1).optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: b().optional()
}).strict();
f({
  groupId: o().min(1),
  name: o().min(1),
  groupKind: cl.optional(),
  nativeGroupId: o().min(1).optional(),
  ambiguityZh: o().min(1).optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: b().optional(),
  serverOn: o().min(1).optional(),
  sourceMode: li,
  replyMode: o().min(1).optional(),
  members: S(ll),
  isVideoStudioCapable: b().optional()
}).strict();
const sa = v([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), ml = f({
  roleKey: o().min(1),
  defaultName: o().min(1),
  isDefaultLead: b(),
  purposeOneLine: o().min(1),
  doesSummary: o().min(1),
  reportsSummary: o().min(1),
  requiredSkills: S(o().min(1)),
  recommendedAgent: o().min(1).optional()
}).strict(), ul = f({
  perTask: p().finite().positive(),
  project: p().finite().positive()
}).strict(), pl = f({
  templateId: sa,
  titleZh: o().min(1),
  summaryZh: o().min(1),
  defaultGroupName: o().min(1),
  recommendedBudgetCapUsd: ul,
  members: S(ml).min(1)
}).strict(), fl = f({
  roleKey: o().min(1),
  requestedName: o().min(1),
  displayName: o().min(1),
  botId: o().min(1).optional(),
  state: dl,
  isDefaultLead: b(),
  hasVideoStudioMcp: b(),
  offerCommandPreview: o().min(1).optional(),
  errorMessageZh: o().min(1).optional(),
  retryable: b().optional()
}).strict(), mi = f({
  suggestedGroupName: o().min(1),
  memberDisplayNames: S(o().min(1)),
  starterPromptZh: o().min(1)
}).strict(), Yu = f({
  ok: b(),
  mode: sl,
  cardPoppedInOrca: b(),
  invokedOfferCli: b(),
  botPromptText: o().min(1),
  targetHintZh: o().min(1),
  offerCommands: S(o().min(1)),
  offerCommandPreview: o().min(1),
  messageZh: o().min(1)
}).strict(), Xu = f({
  ok: b().optional(),
  mode: rl.optional(),
  cardPoppedInOrca: b().optional(),
  botPromptText: o().min(1).optional(),
  targetHintZh: o().min(1).optional(),
  offerCommands: S(o().min(1)).optional(),
  modeUsed: li,
  groupName: o().min(1),
  linkedBotIds: S(o().min(1)),
  defaultResponderBotId: o().min(1).nullable(),
  memberStatuses: S(fl),
  guidedGroupSetupPayload: mi.optional(),
  messageZh: o().min(1).optional()
}).strict();
f({
  groupId: o().min(1).max(160),
  groupName: o().trim().min(1).max(128).optional(),
  memberBotIds: S(o().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: o().min(1).max(128).nullable().optional(),
  attachMissingMcp: b().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict();
f({
  templateId: sa,
  groupName: o().trim().min(1).max(128).optional(),
  selectedRoleKeys: S(o().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: V(o().min(1).max(80), o().min(1).max(128)).optional(),
  defaultLeadRoleKey: o().min(1).max(80).optional(),
  worktreeSelector: o().max(240).optional(),
  attachMissingMcp: b().optional(),
  projectPath: o().min(1).nullable().optional(),
  retryRoleKeys: S(o().min(1).max(80)).max(16).optional()
}).strict();
const hl = f({
  roleKey: o().min(1).max(80),
  requestedName: o().min(1).max(128),
  isDefaultLead: b().optional()
}).strict();
f({
  templateId: sa,
  groupName: o().trim().min(1).max(128).optional(),
  memberRequests: S(hl).min(1).max(16).optional(),
  attachMissingMcp: b().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict();
class _e extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const ra = /[\u0000-\u001f\u007f]/, ui = /[;|&$`<>(){}[\]!*?~"']/, gl = /[/\\]|\.\.|^\.+$/, Il = /\s+-/, _l = /\s/, Ba = 128, Sl = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function pi(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (ra.test(e))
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
  } : t.length > Ba ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Ba} 个字符。`
  } : gl.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Sl
  } : t.startsWith("-") || Il.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头或包含内嵌参数开关。"
  } : ui.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function ct(e) {
  const t = pi(e);
  if (!t.ok)
    throw new _e({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function tt(e) {
  return typeof e == "string" && _l.test(e) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的标识参数：不允许包含空白字符。"
  } : pi(e);
}
function se(e) {
  const t = tt(e);
  if (!t.ok)
    throw new _e({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function da(e) {
  if (typeof e != "string")
    throw new _e({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (ra.test(e))
    throw new _e({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new _e({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new _e({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new _e({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (ui.test(t))
    throw new _e({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const bl = [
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
        requiredSkills: ["ovs-cinematic-taste", "ovs-timeline", "ovs-beat-sync"],
        recommendedAgent: "codex"
      },
      {
        roleKey: "color-qa",
        defaultName: "调色与合成质检师",
        isDefaultLead: !1,
        purposeOneLine: "负责电影感风格调色、人声压低混音及导出前声画同步质检。",
        doesSummary: "执行导演审美十诫统一电影感 LUT 调色、响度平衡与 12 帧接触表零缺陷门禁核验（>= 85 分且黑帧/彩条/碰撞为 0）。<!-- ovs-capable -->",
        reportsSummary: "汇报调色前后对比、接触表 6 维评分（>= 85 分门禁）与最终交付导出清单。",
        requiredSkills: ["ovs-cinematic-taste", "ovs-color-grade", "ovs-av-qc"],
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
        requiredSkills: ["ovs-cinematic-taste", "ovs-motion-title", "ovs-ae-bridge"],
        recommendedAgent: "codex"
      },
      {
        roleKey: "davinci-lut-colorist",
        defaultName: "达芬奇精剪与 LUT 调色师",
        isDefaultLead: !1,
        purposeOneLine: "负责达芬奇多轨精剪、电影级 LUT 色彩风格统一与母版级成片交付。",
        doesSummary: "遵循导演审美十诫在多轨时间线上打磨剪辑节奏、统一电影级 LUT 影调并通过 >= 85 分接触表纯净度门禁，支持无损工程交接。<!-- ovs-capable -->",
        reportsSummary: "提交精剪时间线提案、分屏调色对比与接触表质检报告。",
        requiredSkills: ["ovs-cinematic-taste", "ovs-timeline", "ovs-color-grade"],
        recommendedAgent: "gemini"
      }
    ]
  }
], vl = Object.freeze(
  bl.map((e) => {
    const t = pl.parse(e);
    for (const a of t.members)
      ct(a.defaultName);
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
function Qu(e) {
  return vl.find((t) => t.templateId === e);
}
function Ju(e, t, a) {
  const n = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, m) => `${m + 1}. ${l}`).join(`
`) : "1. 制片导演", c = r[0] ?? "制片导演", i = a && a.trim().length > 0 ? `当前绑定工程：${a.trim()}
` : "", d = [
    "【Orca 建群与团队启动引导】",
    `建议群名称：${n}`,
    i ? i.trimEnd() : "当前工程：已通过 active-session.json 实时同步",
    `拉入成员（共 ${r.length} 位）：`,
    s,
    `默认负责人（★ Lead）：${c}`,
    "",
    "建群后可发送开场指令：",
    `@${c} 请先读取当前 Video Studio 工程（ovs_get_active_session），在预算上限内直接调用工具检索生成素材并按 V1/V2/A1/A2/S1 多轨落轨剪辑成片；交接成员必显式 @成员名 唤醒，严禁纯文字空转。`
  ].join(`
`);
  return mi.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const ep = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function tp(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${ct(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function ca(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || ra.test(t))
    throw new _e({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (na(t))
    throw new _e({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function op(e) {
  const t = ct(e.name), a = ca(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? da(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(a)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function ap(e) {
  const t = ct(e.name), a = ca(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? da(e.worktreeSelector) : void 0;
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
function np(e) {
  const t = ct(e.groupName), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? da(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new _e({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, c) => {
    const i = ct(s.name), d = ca(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
    return `${c + 1}. ${i}${l} — 职责：${d}`;
  });
  return [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${t}」依次提议创建以下 ${n.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...n,
    ...a ? [`绑定工作区：${a}`] : [],
    "请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。"
  ].join(`
`);
}
const kl = /^(?:chat:)?(?:orca_session_id:)?/i, yl = /^bot-group-member-/i;
function ot(e) {
  return e.replace(kl, "");
}
function So(e) {
  return yl.test(ot(e.trim()));
}
function la(e, t = {}) {
  if (!e || /\s/.test(e)) return !1;
  const a = t.allowSessionPrefix ? ot(e) : e, n = tt(a);
  return n.ok && n.value === a;
}
const H = (e = "identifier", t = 128) => o().min(1).max(t).refine((a) => la(a), `Invalid ${e}`), ma = (e = "sessionId") => o().min(1).max(144).refine(
  (t) => la(t, { allowSessionPrefix: !0 }),
  `Invalid ${e}`
), fi = (e = 160) => o().min(1).max(e).refine((t) => la(t), "Invalid modelId"), Cl = o().min(1).max(1024).refine(
  (e) => !/[\0\r\n]/.test(e) && !e.trimStart().startsWith("-") && !/(?:^|[/\\])\.\.(?:$|[/\\])/.test(e) && !_t(e),
  "Invalid attachmentPath"
), xt = v([
  "low",
  "medium",
  "high",
  "xhigh"
]), Al = f({
  id: o().min(1),
  label: o().min(1),
  isLocal: b(),
  reachable: b(),
  appVersion: o().min(1).optional()
}).strict(), Tl = f({
  agentId: o().min(1),
  displayName: o().min(1),
  isDefault: b(),
  supportsExplicitModelFlag: b()
}).strict(), Rl = f({
  modelId: o().min(1),
  label: o().min(1),
  isDefault: b(),
  efforts: S(xt),
  defaultEffort: xt.optional(),
  effortsKnown: b().optional()
}).strict(), El = v([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), xl = f({
  sessionId: o().min(1),
  title: o(),
  isHome: b(),
  isGroupReadonlyProxy: b(),
  agentId: o().min(1).optional(),
  modelId: o().min(1).optional(),
  effort: xt.optional(),
  state: El,
  lastActivityAtIso: o().min(1)
}).strict(), Nl = f({
  environmentId: H("environmentId"),
  memberId: H("memberId"),
  preferredSessionId: ma("preferredSessionId").optional(),
  agentId: H("agentId", 64).optional(),
  modelId: fi(160).optional(),
  effort: xt.optional(),
  rotateOnModelChange: b().optional(),
  forceNewSession: b().optional(),
  sessionTitle: o().min(1).max(200).optional(),
  projectContextHeader: o().max(1024).optional()
}).strict(), Ml = v([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), hi = f({
  kind: Ml,
  labelZh: o().min(1),
  agentId: o().min(1).optional(),
  modelId: o().min(1).optional(),
  effort: xt.optional()
}).strict(), Ol = f({
  ok: x(!0),
  session: xl,
  coldStarted: b(),
  rotatedForModelChange: b(),
  contextHeaderToInject: o().max(1024).optional()
}).strict(), Pl = f({
  ok: x(!1),
  errorCode: o().min(1),
  error: o().min(1),
  recoverableActions: S(hi).optional()
}).strict(), ip = Ce("ok", [
  Ol,
  Pl
]), sp = f({
  ok: b(),
  sessionId: o().min(1),
  title: o(),
  error: o().optional()
}).strict(), gi = v(["queue", "steer_now"]), $l = f({
  environmentId: H("environmentId"),
  memberId: H("memberId").optional(),
  sessionId: ma("sessionId"),
  text: o().max(16e3),
  deliveryMode: gi.default("queue"),
  retryRequestId: H("retryRequestId").optional(),
  projectContextHeader: o().max(1024).optional(),
  attachmentPaths: S(Cl).max(16).optional(),
  skillId: xa.optional(),
  selectedSkillId: xa.optional()
}).strict().refine(
  (e) => e.selectedSkillId === void 0 || e.skillId === void 0 || e.selectedSkillId === e.skillId,
  {
    message: "Conflicting selectedSkillId and skillId",
    path: ["skillId"]
  }
), Dl = f({
  ok: x(!0),
  requestId: o().min(1),
  sessionId: o().min(1),
  deliveryMode: gi,
  replayed: b().optional(),
  replyText: o().optional()
}).strict(), wl = f({
  ok: x(!1),
  errorCode: o().min(1),
  error: o().min(1),
  requestId: o().min(1).optional(),
  recoverableActions: S(hi)
}).strict(), rp = Ce("ok", [
  Dl,
  wl
]), Ll = Ce("kind", [
  f({
    kind: x("decision_gate"),
    environmentId: H("environmentId"),
    gateId: H("gateId"),
    resolution: o().min(1).max(4e3),
    retryRequestId: H("retryRequestId").optional()
  }).strict(),
  f({
    kind: x("worker_permission"),
    environmentId: H("environmentId"),
    dispatchId: H("dispatchId"),
    approvalId: H("approvalId"),
    decision: v(["approve", "deny"]),
    reason: o().min(1).max(2e3),
    retryRequestId: H("retryRequestId").optional()
  }).strict(),
  f({
    kind: x("chat_waiting_reply"),
    environmentId: H("environmentId"),
    sessionId: ma("sessionId"),
    replyText: o().min(1).max(8e3),
    retryRequestId: H("retryRequestId").optional()
  }).strict()
]), dp = f({
  ok: b(),
  kind: v(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: o().min(1),
  error: o().optional()
}).strict(), cp = f({
  skillId: o().min(1),
  name: o().min(1),
  description: o(),
  source: v(["builtin", "host"]),
  providers: S(o().min(1)).optional()
}).strict(), Fl = f({
  roleSlug: H("roleSlug", 64),
  displayName: o().trim().min(1).max(80),
  purpose: o().trim().min(1).max(500),
  agentId: H("agentId", 64).optional(),
  modelId: fi(128).optional(),
  skills: S(H("skill", 80)).max(24).optional()
}).strict(), lp = f({
  teamId: H("teamId", 64),
  teamName: o().trim().min(1).max(100),
  environmentId: H("environmentId").default("local"),
  projectPath: o().min(1).nullable().optional(),
  projectId: H("projectId").optional(),
  roles: S(Fl).min(1).max(8)
}).strict(), Ul = f({
  roleSlug: o().min(1),
  displayName: o().min(1),
  roleDir: o().min(1),
  soulPath: o().min(1),
  registeredInOrca: b(),
  repoAddError: o().optional()
}).strict(), mp = f({
  ok: b(),
  teamId: o().min(1),
  teamName: o().min(1),
  roles: S(Ul),
  messageZh: o().min(1),
  error: o().optional()
}).strict(), up = f({
  ok: b(),
  botId: o().min(1),
  soulPath: o().min(1),
  editableBody: o(),
  lockedRedLines: o(),
  redLinesSha256: o().regex(/^[a-f0-9]{64}$/),
  installedSkills: S(o()),
  hasVideoStudioMcp: b(),
  error: o().optional()
}).strict(), pp = f({
  botId: H("botId"),
  editableBody: o().max(48e3),
  expectedRedLinesSha256: o().regex(/^[a-f0-9]{64}$/),
  enabledSkills: S(H("skill", 80)).max(24).optional()
}).strict(), fp = f({
  ok: b(),
  botId: o().min(1),
  soulPath: o().optional(),
  redLinesSha256: o().optional(),
  installedSkills: S(o()).optional(),
  errorCode: o().optional(),
  messageZh: o().min(1)
}).strict(), Bl = ["video-studio"], Zl = v(Bl), hp = f({
  environmentId: H("environmentId").default("local"),
  botId: H("botId"),
  action: v(["add", "rm"]),
  toolName: Zl.default("video-studio")
}).strict(), gp = f({
  ok: b(),
  botId: o().min(1),
  action: v(["add", "rm"]),
  toolName: o().min(1),
  hasVideoStudioMcp: b(),
  messageZh: o().min(1),
  error: o().optional()
}).strict();
function Ip(e) {
  const a = (e.projectPath?.trim() || e.projectId?.trim() || "untitled-project").replace(/[\r\n\0"]+/g, "_"), n = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop";
  return `[OVS-Context: project="${a}" rev=${n} carrier="${r}"]`;
}
const Vl = /^##\s+Red\s*Lines\b[^\n]*$/im, Gl = /^##\s+/m, Hl = /^#{1,6}\s+Red\s*Lines\b/im, _p = /^#{1,6}\s+Red\s*Lines\b/gim, jl = /^[ \t]*(`{3,}|~{3,})(.*)$/;
function Sp(e) {
  return Hl.test(e);
}
function bp(e) {
  let t = null, a = 0;
  for (const n of e.replace(/\r\n/g, `
`).split(`
`)) {
    const r = jl.exec(n);
    if (!r) continue;
    const s = r[1], c = r[2] ?? "", i = s[0];
    t === null ? (t = i, a = s.length) : i === t && s.length >= a && c.trim().length === 0 && (t = null, a = 0);
  }
  return t !== null;
}
function vp(e) {
  const t = e.replace(/\r\n/g, `
`), a = Vl.exec(t);
  if (!a || a.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: pe("")
    };
  const n = a.index, r = n + a[0].length, s = t.slice(r), c = Gl.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(n, i).trim(), l = t.slice(0, n).trimEnd(), m = t.slice(i).trimStart();
  return {
    editableBody: [l, m].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: pe(d)
  };
}
function kp(e, t) {
  const a = e.replace(/\r\n/g, `
`).trimEnd(), n = t.replace(/\r\n/g, `
`).trim();
  return n ? a ? `${a}

${n}
` : `${n}
` : a ? `${a}
` : "";
}
function _t(e) {
  return na(e) || /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----/i.test(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const Kl = Object.freeze([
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
  ...so.map((e) => ({
    skillId: e.skillId,
    name: e.skillId,
    description: `${e.labelZh}：${e.descriptionZh}`,
    source: "builtin"
  }))
]);
function yp(e = {}) {
  const t = e.environments ? e.environments.map((i) => Al.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], a = e.engines ? e.engines.map((i) => Tl.parse(i)) : [], n = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      n.set(
        i,
        d.map((l) => Rl.parse(l))
      );
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let c = 0;
  return {
    providerId: "standalone",
    async listEnvironments() {
      return [...t];
    },
    async listInstalledEngines(i) {
      return se(i), [...a];
    },
    async listEngineModels(i, d) {
      se(i);
      const l = se(d);
      return [...n.get(l) ?? []];
    },
    async listMemberSessions(i, d) {
      const l = se(d), m = se(i);
      return [...r.values()].filter(
        (h) => h.environmentId === m && h.memberId === l
      ).map((h) => h.session).sort((h, u) => u.lastActivityAtIso.localeCompare(h.lastActivityAtIso));
    },
    async ensureMemberSession(i) {
      const d = Nl.parse(i), l = se(d.environmentId), m = se(d.memberId), h = d.preferredSessionId ? se(ot(d.preferredSessionId)) : void 0;
      if (d.agentId && a.length > 0) {
        const k = se(d.agentId);
        if (!a.find((I) => I.agentId === k)) {
          const I = a.find((M) => M.isDefault) ?? a[0];
          return {
            ok: !1,
            errorCode: "AGENT_ENGINE_UNAVAILABLE",
            error: `当前环境中未检测到可用引擎「${k}」。`,
            recoverableActions: I ? [
              {
                kind: "switch_fallback_model",
                labelZh: `切换至「${I.displayName}」重试`,
                agentId: I.agentId
              }
            ] : []
          };
        }
      }
      const u = [...r.values()].filter(
        (k) => k.environmentId === l && k.memberId === m && !k.session.isGroupReadonlyProxy && k.session.state !== "closed"
      );
      if (!d.forceNewSession) {
        const k = h ? u.find(
          (R) => R.session.sessionId === h
        ) : u[0];
        if (k && (!d.rotateOnModelChange || (!d.agentId || k.session.agentId === d.agentId) && (!d.modelId || k.session.modelId === d.modelId) && (!d.effort || k.session.effort === d.effort)))
          return {
            ok: !0,
            session: k.session,
            coldStarted: !1,
            rotatedForModelChange: !1
          };
      }
      c += 1;
      const g = (/* @__PURE__ */ new Date()).toISOString(), _ = `standalone_${m}_${c}`, A = d.agentId ?? a.find((k) => k.isDefault)?.agentId ?? a[0]?.agentId ?? "standalone-builtin", C = {
        sessionId: _,
        title: d.sessionTitle ?? `${m} · 对话 ${c}`,
        isHome: u.length === 0 && !d.rotateOnModelChange,
        isGroupReadonlyProxy: !1,
        agentId: A,
        ...d.modelId ? { modelId: d.modelId } : {},
        ...d.effort ? { effort: d.effort } : {},
        state: "idle",
        lastActivityAtIso: g
      };
      return r.set(_, {
        session: C,
        memberId: m,
        environmentId: l,
        turns: []
      }), {
        ok: !0,
        session: C,
        coldStarted: !d.rotateOnModelChange,
        rotatedForModelChange: !!d.rotateOnModelChange,
        ...d.projectContextHeader ? { contextHeaderToInject: d.projectContextHeader } : {}
      };
    },
    async renameSession(i, d, l) {
      se(i);
      const m = se(
        ot(d)
      );
      if (So(m))
        return {
          ok: !1,
          sessionId: m,
          title: l,
          error: "群代理会话为只读会话，不允许重命名"
        };
      const h = l.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
      if (!h || h.startsWith("-") || _t(h))
        return {
          ok: !1,
          sessionId: m,
          title: h,
          error: "非法的会话标题"
        };
      const u = r.get(m);
      return u ? (u.session = { ...u.session, title: h }, {
        ok: !0,
        sessionId: m,
        title: h
      }) : {
        ok: !1,
        sessionId: m,
        title: h,
        error: "会话不存在"
      };
    },
    async sendTurn(i) {
      const d = $l.parse(i);
      se(d.environmentId);
      const l = se(
        ot(d.sessionId)
      );
      if (So(l))
        return {
          ok: !1,
          errorCode: "GROUP_PROXY_REFUSAL",
          error: "群代理会话为只读镜像，请开启直连会话。",
          recoverableActions: [
            { kind: "cold_launch", labelZh: "自动重启新会话并重发" }
          ]
        };
      if (d.retryRequestId) {
        const k = s.get(d.retryRequestId);
        if (k && k.ok)
          return { ...k, replayed: !0 };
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
      const h = `req_standalone_${c}`, u = (/* @__PURE__ */ new Date()).toISOString(), g = /^(\[OVS-Turn:[^\]\r\n]+\])\s*([\s\S]*)$/.exec(d.text), _ = d.projectContextHeader ? g ? `${g[1]} ${d.projectContextHeader}

${g[2]}` : `${d.projectContextHeader}

${d.text}` : d.text;
      m.turns.push({
        requestId: h,
        text: _,
        deliveryMode: d.deliveryMode,
        createdAtIso: u
      }), m.session = {
        ...m.session,
        state: "done",
        lastActivityAtIso: u
      };
      const A = e.onSendTurn ? await e.onSendTurn({
        session: m.session,
        text: _,
        deliveryMode: d.deliveryMode
      }) : void 0, C = {
        ok: !0,
        requestId: h,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ...A?.replyText !== void 0 ? { replyText: A.replyText } : {}
      };
      return s.set(h, C), C;
    },
    async resolveRuntimeApproval(i) {
      const d = Ll.parse(i);
      se(d.environmentId);
      const l = e.knownApprovalIds ? new Set(e.knownApprovalIds) : null;
      if (d.kind === "decision_gate") {
        const _ = tt(d.gateId), A = d.resolution.replace(/\0/g, "").trim();
        return !_.ok || l && !l.has(_.value) || !A || A.startsWith("-") || _t(A) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的决策门控标识或参数",
          error: _.ok ? "INVALID_APPROVAL_INPUT" : _.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: `已记录决策结果：${A}`
        };
      }
      if (d.kind === "worker_permission") {
        const _ = tt(d.dispatchId), A = tt(d.approvalId), C = d.reason.replace(/\0/g, "").trim();
        return !_.ok || !A.ok || l && !l.has(A.value) || !C || C.startsWith("-") || _t(C) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的审批目标标识或参数",
          error: _.ok ? A.ok ? "INVALID_APPROVAL_INPUT" : A.messageZh : _.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: d.decision === "approve" ? "已批准本次执行权限" : "已拒绝本次权限请求"
        };
      }
      const m = ot(d.sessionId), h = tt(m), u = d.replyText.replace(/\0/g, "").trim(), g = h.ok ? r.get(h.value) : void 0;
      return !h.ok || So(h.value) || !g || g.session.state === "closed" || !u || u.startsWith("-") || _t(u) ? {
        ok: !1,
        kind: d.kind,
        messageZh: "无效或已关闭的会话回复目标",
        error: h.ok ? "INVALID_APPROVAL_TARGET" : h.messageZh
      } : {
        ok: !0,
        kind: d.kind,
        messageZh: "已提交回复，继续执行"
      };
    },
    async listSkills(i) {
      return se(i), [...e.skills ?? Kl];
    }
  };
}
const zl = f({
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive().min(st).max(Ct),
  sampleRate: p().int().positive().default(48e3),
  colorSpace: v(["rec709", "srgb", "p3"]).default("rec709")
}), we = f({
  schemaVersion: x(Pe),
  id: o().min(1),
  name: o().min(1),
  revision: Z,
  settings: zl,
  tracks: S(on),
  nodeGraphs: S(un),
  luts: S(Go),
  generationBatches: S(Ss),
  exportManifests: S(Rd),
  playhead: te,
  selectedClipId: o().min(1).nullable().optional(),
  createdAt: o().min(1),
  updatedAt: o().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: S(Zo).optional(),
  consistencyLocks: S(ln).optional(),
  voiceProfiles: S(Fo).optional(),
  audioMixSpec: Uo.optional(),
  avSyncAnchors: S(rn).optional(),
  referenceBreakdown: nr.optional(),
  brandReplicationBrief: ir.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: S(Ns).optional(),
  botActions: S(Ms).optional(),
  pendingBotPatches: S(ve).optional(),
  orcaConnection: Us.optional(),
  githubBinding: Zs.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: ao.optional(),
  conflictSessions: S(nt).optional(),
  conflictAuditLog: S(Tn).optional(),
  conflictSnapshots: S(Rn).optional(),
  rolledBackAuditIds: S(o().min(1)).optional(),
  permissionMode: lt.optional(),
  budgetGuard: $e.optional(),
  costLedger: S($n).optional(),
  stepFingerprintCache: S(Dn).optional(),
  pendingNeedsMeCards: S(le).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: S(Bn).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Yo.optional(),
  cycleSpentUsd: p().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: S(o().min(1)).optional(),
  defaultResponderBotId: o().min(1).nullable().optional(),
  collaborationRoom: Kc.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: o().min(1).nullable().optional()
});
function Cp(e = {}) {
  const { name: t = "未命名工程", fps: a = 30, width: n = 1920, height: r = 1080, permissionMode: s } = e, c = (/* @__PURE__ */ new Date()).toISOString(), i = globalThis.crypto?.randomUUID?.(), d = Ho("lut_rec709_clean", "Rec709 Clean Identity", 2), l = (m, h, u) => ({
    id: m,
    name: h,
    kind: u,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return we.parse({
    schemaVersion: Pe,
    id: `proj_${i ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`,
    name: t,
    revision: 1,
    settings: { width: n, height: r, fps: a, sampleRate: 48e3, colorSpace: "rec709" },
    tracks: [l("trk_v1", "V1 主画面", "video"), l("trk_a1", "A1 音频", "audio"), l("trk_s1", "S1 字幕", "subtitle")],
    luts: [d],
    nodeGraphs: [{
      id: "graph_primary_grade",
      name: "Primary Grade + Clean Identity",
      nodes: [
        { id: "node_in", kind: "input", label: "Clip Input", position: { x: 40, y: 120 }, enabled: !0, params: { sourceSlot: "primary" } },
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: mn },
        { id: "node_lut", kind: "lut_3d", label: "3D LUT", position: { x: 440, y: 120 }, enabled: !0, params: { lutId: d.id, intensity: 1 } },
        { id: "node_out", kind: "output", label: "Display Output", position: { x: 640, y: 120 }, enabled: !0, params: { colorspace: "rec709" } }
      ],
      edges: [["node_in", "node_grade"], ["node_grade", "node_lut"], ["node_lut", "node_out"]].map(([m, h]) => ({
        id: `edge_${m}_${h}`,
        fromNodeId: m,
        fromPort: "out",
        toNodeId: h,
        toPort: "in"
      }))
    }],
    ...s !== void 0 ? { permissionMode: s } : {},
    generationBatches: [],
    exportManifests: [],
    pendingBotPatches: [],
    pendingTimelineProposals: [],
    playhead: O(0, a),
    selectedClipId: null,
    createdAt: c,
    updatedAt: c
  });
}
function Ap(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", a = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), d = i * 4, l = i * 6, m = i * 5, h = d + l + m, u = Ho(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), g = "graph_hero_grade", _ = {
    schemaVersion: Pe,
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
              ...mn,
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
              O(0, n),
              O(d, n)
            ),
            timelineStart: O(0, n),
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
              O(0, n),
              O(l, n)
            ),
            timelineStart: O(d, n),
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
                time: O(d + i * 2, n),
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
              O(0, n),
              O(m, n)
            ),
            timelineStart: O(d + l, n),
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
              O(0, n),
              O(l, n)
            ),
            timelineStart: O(d, n),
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
              O(0, n),
              O(h, n)
            ),
            timelineStart: O(0, n),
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
                time: O(0, n),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: O(i * 2, n),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: O(d, n),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: O(d + l, n),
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
              O(0, n),
              O(h, n)
            ),
            timelineStart: O(0, n),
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
                  O(0, n),
                  O(d, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: B(
                  O(d, n),
                  O(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: B(
                  O(d + l, n),
                  O(m, n)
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
    playhead: O(d, n),
    selectedClipId: "clip_hero",
    createdAt: c,
    updatedAt: c
  };
  return we.parse(_);
}
const Za = Object.freeze({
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
function He(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => He(i)).join(" + ");
  const a = t.startsWith("clip:") ? t.slice(5) : t, n = Za[a] ?? Za[a.toLowerCase()];
  if (n)
    return n;
  const r = /^clip_0*(\d+)$/i.exec(a);
  if (r)
    return `第 ${Number(r[1])} 镜`;
  const s = /^step_auto_hero_0*(\d+)$/i.exec(a);
  if (s)
    return `自动精修主画面（第 ${Number(s[1])} 步）`;
  const c = /^step_clip_0*(\d+)(?:_hero)?$/i.exec(a);
  if (c)
    return `第 ${Number(c[1])} 镜主画面生成`;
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
const Tp = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", Rp = [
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
function Mo(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((a) => Mo(a));
  const t = {};
  for (const [a, n] of Object.entries(e))
    t[a] = Mo(n);
  return t;
}
function ql(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : Mo(e);
}
function Ie(e) {
  return ql(e);
}
class Ep {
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
    this._current = Ie(t), this._maxDepth = n, this._now = a.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return Ie(this._current);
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
  execute(t, a = this._current) {
    const n = Ie(a), r = Ie(this._current), s = Ie(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: n,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, Ie(this._current);
  }
  push(t, a) {
    return this.execute({
      label: t,
      apply: () => a
    });
  }
  /** Apply an immutable change to data that should survive undo and redo. */
  patchSnapshots(t) {
    const a = ({ before: n, after: r, ...s }) => ({
      ...s,
      before: t(n),
      after: t(r)
    });
    this._current = t(this._current), this._undoStack = this._undoStack.map(a), this._redoStack = this._redoStack.map(a);
  }
  undo() {
    const t = this._undoStack.pop();
    return t ? (this._redoStack.push(t), this._current = Ie(t.before), Ie(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = Ie(t.after), Ie(this._current)) : null;
  }
  reset(t) {
    this._current = Ie(t), this._undoStack = [], this._redoStack = [];
  }
}
class bo extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, a, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = a, r !== void 0 && (this.trackId = r);
  }
}
function Wl(e, t) {
  const a = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), a.push(i));
  }, s = Ii(e, t.trackId);
  r(s);
  const c = t.clipId ?? W(t.payload.clipId);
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
  return a;
}
function ua(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ii(e, t) {
  const a = e.find((i) => i.id === t);
  if (a) return a;
  const n = t.toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(n);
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
function Y(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function W(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function _i(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, a) => t.timelineStart.value - a.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const a = e.clips[t - 1], n = e.clips[t], r = a.timelineStart.value + a.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = O(r, n.timelineStart.rate));
    }
  }
}
function Yl(e, t, a) {
  const n = t.payload, r = t.clipId ?? W(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = W(n.name);
  c && (s.name = c);
  const i = W(n.activeTakeId) ?? W(n.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = ua(l.mediaRef);
    }
  }
  const d = n.mediaRef;
  if (d && typeof d == "object") {
    const l = d, m = W(l.uri), h = l.kind;
    if (m && (h === "video" || h === "audio" || h === "image" || h === "generated" || h === "missing")) {
      const u = {
        uri: m,
        kind: h,
        ...W(l.mimeType) ? { mimeType: W(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = W(n.mediaUri) ?? W(n.uri);
    if (l) {
      const m = n.mediaKind, h = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: h,
        ...W(n.mimeType) ? { mimeType: W(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: a.authorBotId,
    lastBotPatchId: a.patchId
  };
}
function Xl(e, t, a) {
  const n = t.payload, r = t.clipId ?? W(n.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const c = Y(n.durationFrames), i = Y(n.durationSec) ?? Y(n.newDurationSec), d = Y(n.sourceStartFrames), l = Y(n.sourceStartSec), m = Y(n.timelineStartFrames), h = Y(n.timelineStartSec);
  if (c !== void 0) {
    const u = Math.max(1, Math.round(c));
    s.sourceRange = B(
      s.sourceRange.startTime,
      O(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = Ne(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = B(
      s.sourceRange.startTime,
      O(
        Math.max(1, u.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (d !== void 0) {
    const u = Math.max(0, Math.round(d));
    s.sourceRange = B(
      O(u, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const u = Ne(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = B(
      O(
        Math.max(0, u.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (m !== void 0)
    s.timelineStart = O(
      Math.max(0, Math.round(m)),
      a
    );
  else if (h !== void 0 && h >= 0) {
    const u = Ne(h, a);
    s.timelineStart = O(Math.max(0, u.value), a);
  }
  _i(e);
}
function Ql(e, t) {
  const a = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, Ne(d, a).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const m = Se(l.time);
          c.push(Math.max(0, Ne(m, a).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function Jl(e, t, a, n) {
  const r = e.settings.fps, s = Ql(e, a), c = Y(a.payload.toleranceSec), i = Y(a.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], m = t.clips[d];
      if (a.clipId && m.id !== a.clipId && l.id !== a.clipId)
        continue;
      const h = m.timelineStart.value;
      let u, g = Number.POSITIVE_INFINITY;
      for (const M of s) {
        const T = Math.abs(M - h);
        T < g && T <= i && (g = T, u = M);
      }
      if (u === void 0 || u === h)
        continue;
      const _ = l.timelineStart.value + 1, A = m.timelineStart.value + m.sourceRange.duration.value, C = A - 1, k = Math.max(_, Math.min(C, u));
      if (k < _ || k > C)
        continue;
      const R = k - l.timelineStart.value, I = A - k;
      R >= 1 && I >= 1 && (l.sourceRange = B(
        l.sourceRange.startTime,
        O(R, l.sourceRange.duration.rate)
      ), m.timelineStart = O(k, r), m.sourceRange = B(
        m.sourceRange.startTime,
        O(I, m.sourceRange.duration.rate)
      ));
    }
    _i(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function em(e, t, a) {
  const n = e.settings.fps, r = a.payload, s = t.kind === "subtitle" ? t : e.tracks.find((T) => T.kind === "subtitle") ?? t, c = a.clipId ?? W(r.clipId), i = c ? s.clips.find((T) => T.id === c) : s.clips[0];
  if (!i)
    return;
  const d = W(r.cueId) ?? W(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = W(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, h = i.sourceRange.duration.value, u = m + h, g = Y(r.startFrames) ?? (Y(r.startSec) !== void 0 ? Ne(Y(r.startSec), n).value : m), _ = Y(r.durationFrames) ?? (Y(r.durationSec) !== void 0 ? Ne(Y(r.durationSec), n).value : Y(r.endFrames) !== void 0 ? Y(r.endFrames) - g : Y(r.endSec) !== void 0 ? Ne(Y(r.endSec), n).value - g : Math.min(h, Math.max(1, Math.round(n * 2)))), A = Math.max(
    m,
    Math.min(u - 1, Math.round(g))
  ), C = Math.max(1, u - A), k = Math.max(1, Math.min(C, Math.round(_))), R = W(r.speaker), I = {
    id: d,
    range: B(
      O(A, n),
      O(k, n)
    ),
    text: l,
    ...R ? { speaker: R } : {}
  }, M = i.subtitleCues.findIndex((T) => T.id === d);
  M >= 0 ? i.subtitleCues[M] = I : i.subtitleCues.push(I);
}
function tm(e, t, a, n) {
  const r = t.payload, s = t.clipId ?? W(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...ua(r),
    appliedByBotId: a.authorBotId,
    patchId: a.patchId,
    appliedAt: n
  };
  c ? c.metadata = {
    ...c.metadata ?? {},
    aeTemplate: i
  } : e.metadata = {
    ...e.metadata ?? {},
    aeTemplate: i
  };
}
function pa(e, t, a = {}) {
  const n = ve.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new bo(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new bo(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const d = Wl(
        e.tracks,
        i
      );
      for (const l of d)
        if (l.locked)
          throw new bo(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = Z.parse(e.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = ua(e);
  if (n.gradeParams) {
    const i = n.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((m) => m.clips).find((m) => m.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((m) => m.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const h = l.nodes.find((u) => u.kind === "lut_3d");
      h && h.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? h.params.lutId = null : (c.luts.some((u) => u.id === i.lutId) || c.luts.push(Ho(i.lutId, i.lutId, 2)), h.params.lutId = i.lutId)), i.lutStrength !== void 0 && (h.params.intensity = i.lutStrength));
    }
  }
  if (n.audioMixParams) {
    const i = n.audioMixParams;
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
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const d = Ii(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            Yl(d, i, n);
            break;
          case "trim_clip":
            Xl(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            Jl(c, d, i, s);
            break;
          case "upsert_subtitle":
            em(c, d, i);
            break;
          case "apply_ae_template":
            tm(d, i, n, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), c.revision = r, c.updatedAt = s, we.parse(c);
}
function it(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      it(t);
  else
    for (const t of Object.keys(e))
      it(e[t]);
  return e;
}
function om(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), a = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * a + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return An.parse({
    avSyncAndBeatScore: a,
    assetConsistencyScore: n,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function ee(e) {
  return JSON.parse(JSON.stringify(e));
}
function am(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const a = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return a || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function nm(e) {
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
function Nt(e, t) {
  const a = [], n = am(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const d = nm(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
    a.push({
      trackId: i.trackId,
      clipId: l,
      paramGroup: d
    });
  }
  const c = /* @__PURE__ */ new Map();
  for (const i of a)
    c.set(`${i.trackId}:${i.clipId}:${i.paramGroup}`, i);
  return Array.from(c.values());
}
function im(e, t) {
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
function sm(e, t) {
  let a = !1, n = !1;
  for (const r of t.timelineEdits ?? []) {
    const s = r.payload;
    if ((s.destructiveDelete === !0 || s.deleteTrack === !0 || s.deleteClips === !0 || s.actionKind === "delete_clip") && (a = !0), (s.narrativeRewrite === !0 || s.rewriteMainStory === !0) && (n = !0), r.action === "trim_clip") {
      const c = e.tracks.flatMap((d) => d.clips).find((d) => d.id === (r.clipId ?? s.clipId)), i = typeof s.durationSec == "number" ? s.durationSec : typeof s.newDurationSec == "number" ? s.newDurationSec : void 0;
      if (c && i !== void 0) {
        const d = c.sourceRange.duration.value / Math.max(1, c.sourceRange.duration.rate);
        d > 0 && i < d * 0.35 && (a = !0);
      }
    }
  }
  return { hasDestructiveDelete: a, hasNarrativeRewrite: n };
}
function rm(e, t) {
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
function Oo(e, t, a, n, r) {
  const s = sm(e, t), c = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, d = [...n?.hardViolations ?? []];
  let l = 76, m = 78, h = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const T = t.gradeParams.exposure ?? 0, E = t.gradeParams.saturation ?? 1;
    (Math.abs(T) > 1.5 || E > 1.8) && (m -= 14);
  }
  t.audioMixParams && (h += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (h += 4), t.audioMixParams.duckingEnabled && (h += 4));
  let g = !1, _ = !1;
  for (const T of t.timelineEdits ?? []) {
    const E = T.payload;
    if (E.avDriftFrames !== void 0 && Number(E.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (E.createsGap === !0 || Number(E.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), E.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), E.truePeakDbtp !== void 0 && Number(E.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), T.action === "snap_to_beats" && (g = !0, l += 16), T.action === "trim_clip") {
      const P = typeof E.durationSec == "number" ? E.durationSec : typeof E.durationFrames == "number" ? E.durationFrames / Math.max(1, e.settings.fps) : void 0;
      P !== void 0 && P > 0 ? (_ = !0, l += 10) : P !== void 0 && P <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    T.action === "upsert_subtitle" && (u += 10), T.action === "replace_clip" && (m += 6);
  }
  try {
    const E = pa(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((P) => P.kind === "video");
    if (E && E.clips.length >= 2) {
      const P = [...E.clips].sort(
        (N, y) => N.timelineStart.value - y.timelineStart.value
      );
      for (let N = 1; N < P.length; N += 1) {
        const y = P[N - 1].timelineStart.value + P[N - 1].sourceRange.duration.value;
        P[N].timelineStart.value > y + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const A = r?.allowHybridSynergy ?? !0;
  a === "hybrid_merged" && A && d.length === 0 && !c && !i && t.gradeParams && (g || _ || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), h = Math.max(h, 92), u = Math.max(u, 91));
  const C = n?.avSyncAndBeatScore ?? l, k = n?.assetConsistencyScore ?? m, R = n?.broadcastAudioScore ?? h;
  let I = n?.narrativeIntegrityScore ?? u;
  return c && (I = Math.min(I, 52)), i && (I = Math.min(I, 55)), { score: om({
    avSyncAndBeatScore: C,
    assetConsistencyScore: k,
    broadcastAudioScore: R,
    narrativeIntegrityScore: I,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function Va(e, t, a) {
  const n = Nt(e, t), r = Nt(e, a);
  if (!rm(n, r))
    return null;
  const s = t.gradeParams || a.gradeParams ? {
    ...t.gradeParams ?? {},
    ...a.gradeParams ?? {}
  } : void 0, c = t.audioMixParams || a.audioMixParams ? {
    ...t.audioMixParams ?? {},
    ...a.audioMixParams ?? {}
  } : void 0, i = [
    ...t.timelineEdits ?? [],
    ...a.timelineEdits ?? []
  ], d = ve.parse({
    patchId: `hybrid_${pe(`${t.patchId}:${a.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${a.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? He(t.authorBotId)} 与 ${a.summaryZh ?? He(a.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? a.targetAnchor
  });
  try {
    return pa(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function Si(e, t, a, n) {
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
    rationaleZh: `融合方案综合质量最高（${r.score.weightedTotal} 分，领先次优 +${a} 分）：同时保留双 Bot 的非冲突优化，音画卡点 ${r.score.avSyncAndBeatScore} / 视觉一致 ${r.score.assetConsistencyScore} / 音频混音 ${r.score.broadcastAudioScore} / 叙事完整 ${r.score.narrativeIntegrityScore}，且 0 项硬性违规。`
  } : s && a < n.minLeadMargin ? {
    rationaleZh: `前两项方案得分非常接近（${r.score.weightedTotal} vs ${s.score.weightedTotal}，分差仅 +${a} < +${n.minLeadMargin}），已转交创作者分屏对比拍板。`
  } : {
    rationaleZh: `推荐「${r.summaryZh}」（${r.score.weightedTotal} 分${s ? `，领先次优 +${a} 分` : ""}）：音画卡点 ${r.score.avSyncAndBeatScore}、一致性 ${r.score.assetConsistencyScore}、混音 ${r.score.broadcastAudioScore}、叙事 ${r.score.narrativeIntegrityScore}。`
  };
}
function ce(e, t = {}) {
  const a = t.pausedNodeId ?? e.touchedKeys[0]?.clipId ?? e.conflictId, n = t.createdAtIso ?? e.updatedAtIso, r = e.status === "all_fail_qc", s = t.extraWarningZh ? `${t.extraWarningZh} ${e.rationaleZh}` : e.rationaleZh;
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
        labelZh: `采用 ${l.authorBotIds.map((m) => He(m)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return le.parse({
    decisionId: `needs_conflict_${e.conflictId}`,
    triggerKind: "multi_bot_conflict_decision",
    pausedNodeId: a,
    contextSummaryZh: s,
    questionZh: r ? "所有候选方案均未通过质检，是否让 Bots 按要求重做？" : e.cascadingConflict ? "检测到新 Bot 级联冲突并已重算评分，确认采纳哪个方案？" : "多位 Bot 同时修改同一片段，希望采纳哪个最优方案？",
    options: c,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    conflictId: e.conflictId,
    createdAtIso: n
  });
}
function dm(e, t, a = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((T) => ve.parse(T)), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = ao.parse(
    e.autoApprovePolicy ?? Ao
  ), i = [];
  let d = !1;
  for (const T of r)
    i.push(...Nt(e, T)), T.expectedRevision !== e.revision && (d = !0);
  const l = im(i, d), m = [];
  if (r.forEach((T, E) => {
    const P = E === 0 ? "bot_a" : "bot_b", N = a.scoreHintsByPatchId?.[T.patchId], y = Oo(e, T, P, N);
    m.push(
      Xt.parse({
        candidateId: `cand_${T.patchId}`,
        origin: P,
        authorBotIds: [T.authorBotId],
        hasDestructiveDelete: y.hasDestructiveDelete,
        hasNarrativeRewrite: y.hasNarrativeRewrite,
        score: y.score,
        summaryZh: T.summaryZh ?? `${He(T.authorBotId)} 提案`,
        patchPayload: T
      })
    );
  }), r.length >= 2) {
    let T = Va(e, r[0], r[1]);
    if (T && r.length > 2)
      for (let E = 2; E < r.length; E += 1) {
        const P = Va(e, T, r[E]);
        P && (T = P);
      }
    if (T) {
      const E = Oo(
        e,
        T,
        "hybrid_merged",
        a.hybridScoreHint
      );
      m.push(
        Xt.parse({
          candidateId: `cand_${T.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((P) => P.authorBotId))],
          hasDestructiveDelete: E.hasDestructiveDelete,
          hasNarrativeRewrite: E.hasNarrativeRewrite,
          score: E.score,
          summaryZh: T.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: T
        })
      );
    }
  }
  m.sort((T, E) => E.score.weightedTotal !== T.score.weightedTotal ? E.score.weightedTotal - T.score.weightedTotal : T.origin === "hybrid_merged" && E.origin !== "hybrid_merged" ? -1 : E.origin === "hybrid_merged" && T.origin !== "hybrid_merged" ? 1 : T.candidateId.localeCompare(E.candidateId));
  const h = m.every(
    (T) => T.score.weightedTotal < 70 || T.score.hardViolations.length > 0
  ), u = m[0], g = m[1], _ = g ? u.score.weightedTotal - g.score.weightedTotal : u.score.weightedTotal, { rationaleZh: A, failingQcItemsZh: C } = Si(
    m,
    h,
    _,
    c
  ), k = a.conflictId ?? `conf_${pe(`${e.id}:${e.revision}:${r.map((T) => T.patchId).join("|")}`).slice(0, 10)}`, R = h ? "all_fail_qc" : _ < c.minLeadMargin ? "escalated_manual" : "open", I = nt.parse({
    conflictId: k,
    domains: l,
    baseRevision: e.revision,
    status: R,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: h ? null : u.candidateId,
    leadMargin: _,
    rationaleZh: A,
    ...C ? { failingQcItemsZh: C } : {},
    ...a.cascadingEvents && a.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...a.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), M = ce(I, {
    createdAtIso: s
  });
  return {
    session: I,
    needsMeCard: M,
    elapsedMs: Date.now() - n
  };
}
function xp(e, t, a, n = {}) {
  const r = ve.parse(a), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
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
  return dm(e, Array.from(c.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const cm = f({
  conflictId: o().min(1),
  executionMode: v([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: Z,
  actor: o().min(1).optional(),
  chosenCandidateId: o().min(1).optional(),
  arbiterActor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function lm(e, t) {
  return t.some((a) => e.has(a.clipId));
}
function Np(e, t) {
  const a = cm.safeParse(t);
  if (!a.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${a.error.issues.map((D) => D.message).join("；")}`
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
  const c = e.conflictSessions ?? [], i = c.find((D) => D.conflictId === n.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${n.conflictId}」，工程未做任何修改。`
    };
  const d = nt.safeParse(i);
  if (!d.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突会话结构无效：${d.error.issues.map((D) => D.message).join("；")}`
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
  const m = ao.safeParse(
    e.autoApprovePolicy ?? Ao
  );
  if (s && !m.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: ce(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const h = m.success ? m.data : Ao, u = l.candidates.map(
    (D) => {
      const J = ve.parse(D.patchPayload), ut = D.origin === "hybrid_merged" && D.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, Ke = Oo(
        e,
        J,
        D.origin,
        void 0,
        { allowHybridSynergy: ut }
      );
      return Xt.parse({
        ...D,
        hasDestructiveDelete: Ke.hasDestructiveDelete,
        hasNarrativeRewrite: Ke.hasNarrativeRewrite,
        score: Ke.score,
        patchPayload: J
      });
    }
  );
  u.sort((D, J) => J.score.weightedTotal !== D.score.weightedTotal ? J.score.weightedTotal - D.score.weightedTotal : D.origin === "hybrid_merged" && J.origin !== "hybrid_merged" ? -1 : J.origin === "hybrid_merged" && D.origin !== "hybrid_merged" ? 1 : D.candidateId.localeCompare(J.candidateId));
  const g = u.every(
    (D) => D.score.weightedTotal < 70 || D.score.hardViolations.length > 0
  ), _ = u[0], A = u[1], C = A ? _.score.weightedTotal - A.score.weightedTotal : _.score.weightedTotal, { rationaleZh: k, failingQcItemsZh: R } = Si(
    u,
    g,
    C,
    h
  ), I = nt.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: g ? null : _.candidateId,
    leadMargin: C,
    rationaleZh: k,
    ...R ? { failingQcItemsZh: R } : {},
    status: g ? "all_fail_qc" : l.status
  }), M = new Set(l.sourcePatches.map((D) => D.patchId)), T = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((D) => D.clipId) : l.sourcePatches.flatMap(
      (D) => Nt(e, D).map((J) => J.clipId)
    )
  ), E = (e.pendingBotPatches ?? []).find((D) => {
    if (M.has(D.patchId)) return !1;
    const J = Nt(e, D);
    return lm(T, J);
  }), P = c.find((D) => D.conflictId === l.conflictId || !D.touchedKeys.some(
    (ut) => T.has(ut.clipId)
  ) ? !1 : D.status === "open" || D.status === "pending_decision" || D.status === "resolved" && D.baseRevision >= l.baseRevision);
  if (E || P)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: ce(
        { ...I, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let N, y;
  if (s) {
    if (h.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: ce(I, {
          extraWarningZh: "自动合入已关闭（默认保护），需你亲自选择方案。",
          createdAtIso: r
        })
      };
    if (!n.arbiterActor || !h.allowedArbiterBotIds.includes(n.arbiterActor) || n.actor !== void 0 && n.actor !== "human-workbench" && n.actor !== n.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${n.arbiterActor ?? n.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
        needsMeCard: ce(I, {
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
        needsMeCard: ce(
          { ...I, status: "escalated_manual" },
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
        needsMeCard: ce(
          { ...I, status: "all_fail_qc" },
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
        needsMeCard: ce(I, {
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
        needsMeCard: ce(
          { ...I, status: "escalated_manual" },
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
        needsMeCard: ce(I, {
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
        needsMeCard: ce(
          { ...I, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (A && C < h.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${C}（低于门槛 +${h.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: ce(
          { ...I, status: "escalated_manual" },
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
        needsMeCard: ce(I, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    N = _, y = `bot_auto:${n.arbiterActor}`;
  } else {
    const D = n.chosenCandidateId ?? I.recommendedCandidateId;
    if (N = u.find(
      (J) => J.candidateId === D
    ), !N)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String(D)}」。`
      };
    y = "human_manual";
  }
  if (N.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${N.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const L = `aud_${pe(`${l.conflictId}:${N.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, F = `snap_${pe(`${L}:${e.revision}`).slice(0, 12)}`, X = Rn.parse({
    snapshotId: F,
    conflictId: l.conflictId,
    auditId: L,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: ee(e.tracks),
    nodeGraphs: ee(e.nodeGraphs),
    luts: ee(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: ee(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: ee(e.voiceProfiles) } : {},
    pendingBotPatches: ee(e.pendingBotPatches ?? []),
    rolledBackProposals: ee(l.sourcePatches)
  }), $ = pa(
    e,
    {
      ...N.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), w = ($.pendingBotPatches ?? []).filter(
    (D) => !M.has(D.patchId)
  ), U = u.find(
    (D) => D.candidateId !== N.candidateId
  ), K = U ? `${N.score.weightedTotal} vs ${U.score.weightedTotal} (delta ${N.score.weightedTotal - U.score.weightedTotal >= 0 ? "+" : ""}${N.score.weightedTotal - U.score.weightedTotal})` : `${N.score.weightedTotal}/100`, de = Tn.parse({
    auditId: L,
    conflictId: l.conflictId,
    resolvedBy: y,
    conflictingActors: [...new Set(l.sourcePatches.map((D) => D.authorBotId))],
    chosenCandidateId: N.candidateId,
    scoreDeltaSummary: K,
    rationaleZh: I.rationaleZh,
    preMergeSnapshotId: F,
    resolvedAtIso: r,
    appliedRevision: $.revision,
    policySnapshot: ee(h)
  }), Q = c.map(
    (D) => D.conflictId === l.conflictId ? nt.parse({
      ...I,
      status: "resolved",
      resolvedAuditId: L,
      updatedAtIso: r
    }) : D
  ), q = ($.pendingNeedsMeCards ?? []).filter(
    (D) => D.conflictId !== l.conflictId
  ), ie = we.parse({
    ...$,
    pendingBotPatches: w,
    conflictSessions: Q,
    conflictAuditLog: [...$.conflictAuditLog ?? [], de],
    conflictSnapshots: [...($.conflictSnapshots ?? []).slice(-19), X],
    pendingNeedsMeCards: q
  }), Le = it(
    ie.conflictAuditLog[ie.conflictAuditLog.length - 1]
  );
  for (const D of ie.conflictAuditLog ?? [])
    it(D);
  for (const D of ie.conflictSnapshots ?? [])
    it(D);
  return {
    ok: !0,
    resolvedBy: y,
    auditRecord: Le,
    chosenCandidate: N,
    project: ie
  };
}
const mm = f({
  auditId: o().min(1),
  expectedRevision: Z,
  actor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function Mp(e, t) {
  const a = Date.now(), n = mm.safeParse(t);
  if (!n.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_AUDIT_ID",
      messageZh: "请提供有效的审计记录 ID（auditId）与工程版本号（expectedRevision）以执行冲突回滚。"
    };
  const { auditId: r, expectedRevision: s, actor: c } = n.data, i = n.data.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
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
  const d = e.conflictAuditLog ?? [], l = d.findIndex((N) => N.auditId === r), m = l >= 0 ? d[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const h = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (N) => N.conflictId === m.conflictId
  );
  if (h.has(r) || u?.resolvedAuditId === r && u.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const g = (e.conflictSnapshots ?? []).find(
    (N) => N.snapshotId === m.preMergeSnapshotId
  );
  if (!g)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const _ = m.appliedRevision ?? g.baseRevision + 1, A = d.slice(l + 1).some((N) => !h.has(N.auditId));
  if (e.revision !== _ || A)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const C = Z.parse(e.revision + 1), k = /* @__PURE__ */ new Map();
  for (const N of g.pendingBotPatches)
    k.set(N.patchId, {
      ...ee(N),
      expectedRevision: C,
      mode: "propose_only"
    });
  for (const N of g.rolledBackProposals)
    k.set(N.patchId, {
      ...ee(N),
      expectedRevision: C,
      mode: "propose_only"
    });
  const R = Array.from(k.values()), I = (e.conflictSessions ?? []).map(
    (N) => N.conflictId === m.conflictId ? nt.parse({
      ...N,
      status: "rolled_back",
      baseRevision: C,
      sourcePatches: N.sourcePatches.map((y) => ({
        ...ee(y),
        expectedRevision: C,
        mode: "propose_only"
      })),
      candidates: N.candidates.map((y) => ({
        ...ee(y),
        patchPayload: {
          ...ee(y.patchPayload),
          expectedRevision: C,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : N
  ), M = I.find(
    (N) => N.conflictId === m.conflictId
  ), T = (e.pendingNeedsMeCards ?? []).filter(
    (N) => N.conflictId !== m.conflictId
  ), E = M ? [
    ...T,
    ce(M, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : T, P = we.parse({
    ...e,
    revision: C,
    updatedAt: i,
    tracks: ee(g.tracks),
    nodeGraphs: ee(g.nodeGraphs),
    luts: ee(g.luts),
    audioMixSpec: g.audioMixSpec ? ee(g.audioMixSpec) : void 0,
    voiceProfiles: g.voiceProfiles ? ee(g.voiceProfiles) : void 0,
    pendingBotPatches: R,
    conflictSessions: I,
    pendingNeedsMeCards: E,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const N of P.conflictAuditLog ?? [])
    it(N);
  return {
    ok: !0,
    restoredSnapshotId: g.snapshotId,
    restoredProposalIds: g.rolledBackProposals.map((N) => N.patchId),
    elapsedMs: Date.now() - a,
    project: P
  };
}
function ze(e, t, a, n) {
  try {
    const r = be(e), s = be(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: a,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function um(e) {
  const t = new Set(e.nodes.map((c) => c.id)), a = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const c of e.nodes)
    a.set(c.id, 0), n.set(c.id, []);
  for (const c of e.edges) {
    if (!t.has(c.fromNodeId) || !t.has(c.toNodeId))
      continue;
    const i = n.get(c.fromNodeId);
    i && i.push(c.toNodeId), a.set(c.toNodeId, (a.get(c.toNodeId) ?? 0) + 1);
  }
  const r = [];
  for (const [c, i] of a.entries())
    i === 0 && r.push(c);
  const s = [];
  for (; r.length > 0; ) {
    const c = r.shift();
    if (c === void 0) break;
    s.push(c);
    const i = n.get(c) ?? [];
    for (const d of i) {
      const l = (a.get(d) ?? 0) - 1;
      a.set(d, l), l === 0 && r.push(d);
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
function pm(e) {
  const t = [], a = we.safeParse(e);
  if (!a.success) {
    for (const C of a.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: C.path.join(".") || "project",
        message: C.message
      });
    return { valid: !1, issues: t };
  }
  const n = (C, k, R, I) => {
    C.has(k) ? t.push({
      code: "DUPLICATE_ID",
      path: R,
      message: `Duplicate ${I} id "${k}"`
    }) : C.add(k);
  }, r = e.settings.fps;
  e.playhead.value < 0 && t.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${e.playhead.value})`
  }), ze(e.playhead.rate, r, "playhead.rate", t) || t.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${e.playhead.rate}) does not match project.settings.fps (${r})`
  });
  const s = /* @__PURE__ */ new Set();
  e.luts.forEach((C, k) => {
    n(s, C.id, `luts[${k}].id`, "CubeLut3D");
  });
  const c = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((C, k) => {
    n(c, C.id, `nodeGraphs[${k}].id`, "NodeGraph");
    const R = /* @__PURE__ */ new Set();
    let I = !1;
    C.nodes.forEach((E, P) => {
      n(
        R,
        E.id,
        `nodeGraphs[${k}].nodes[${P}].id`,
        "CompositorNode"
      ), E.kind === "output" && (I = !0), E.kind === "lut_3d" && E.params.lutId !== null && (s.has(E.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${k}].nodes[${P}].params.lutId`,
        message: `LUT node "${E.id}" references missing CubeLut3D "${E.params.lutId}"`
      }));
    }), I || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${k}].nodes`,
      message: `NodeGraph "${C.id}" must contain at least one output node`
    });
    const M = /* @__PURE__ */ new Set();
    C.edges.forEach((E, P) => {
      n(
        M,
        E.id,
        `nodeGraphs[${k}].edges[${P}].id`,
        "CompositorEdge"
      ), R.has(E.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${P}].fromNodeId`,
        message: `Edge "${E.id}" references missing fromNodeId "${E.fromNodeId}"`
      }), R.has(E.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${P}].toNodeId`,
        message: `Edge "${E.id}" references missing toNodeId "${E.toNodeId}"`
      }), E.fromNodeId === E.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${k}].edges[${P}]`,
        message: `Edge "${E.id}" forms a self-loop on node "${E.fromNodeId}"`
      });
    });
    const T = um(C);
    T.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${k}].edges`,
      message: `NodeGraph "${C.id}" contains a cycle involving nodes: ${T.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  e.tracks.forEach((C, k) => {
    n(i, C.id, `tracks[${k}].id`, "Track"), C.markers.forEach((I, M) => {
      n(
        m,
        I.id,
        `tracks[${k}].markers[${M}].id`,
        "Marker"
      );
    });
    const R = [];
    if (C.clips.forEach((I, M) => {
      const T = `tracks[${k}].clips[${M}]`;
      if (n(d, I.id, `${T}.id`, "Clip"), I.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${T}.timelineStart.value`,
        message: `Clip "${I.id}" has negative timelineStart (${I.timelineStart.value})`
      }), ze(
        I.timelineStart.rate,
        r,
        `${T}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${T}.timelineStart.rate`,
        message: `Clip "${I.id}" timelineStart.rate (${I.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), ze(
        I.sourceRange.startTime.rate,
        I.sourceRange.duration.rate,
        `${T}.sourceRange.duration.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${T}.sourceRange.duration.rate`,
        message: `Clip "${I.id}" sourceRange startTime.rate (${I.sourceRange.startTime.rate}) differs from duration.rate (${I.sourceRange.duration.rate})`
      }), I.sourceRange.duration.value <= 0)
        t.push({
          code: "NON_POSITIVE_DURATION",
          path: `${T}.sourceRange.duration.value`,
          message: `Clip "${I.id}" must have positive duration (received ${I.sourceRange.duration.value})`
        });
      else
        try {
          const N = B(
            I.timelineStart,
            I.sourceRange.duration
          );
          Ht(N), Ht(I.sourceRange), R.push({
            clipId: I.id,
            index: M,
            range: N
          });
        } catch (N) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${T}.timelineStart`,
            message: N instanceof Error ? N.message : String(N)
          });
        }
      I.nodeGraphId && !c.has(I.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${T}.nodeGraphId`,
        message: `Clip "${I.id}" references unknown nodeGraphId "${I.nodeGraphId}"`
      });
      const E = [], P = /* @__PURE__ */ new Set();
      I.takes.forEach((N, y) => {
        const L = `${T}.takes[${y}]`;
        n(l, N.id, `${L}.id`, "TakeCandidate"), P.add(N.id), N.clipId !== I.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${L}.clipId`,
          message: `Take "${N.id}" has clipId "${N.clipId}" but belongs to clip "${I.id}"`
        }), N.status === "active" && E.push(N.id);
      }), E.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${T}.takes`,
        message: `Clip "${I.id}" has multiple active takes: ${E.join(", ")}`
      }), I.activeTakeId ? P.has(I.activeTakeId) ? E.includes(I.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${T}.activeTakeId`,
        message: `Clip "${I.id}" activeTakeId "${I.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${T}.activeTakeId`,
        message: `Clip "${I.id}" activeTakeId "${I.activeTakeId}" does not exist in clip.takes`
      }) : E.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${T}.activeTakeId`,
        message: `Clip "${I.id}" has active take "${E[0]}" but activeTakeId is unset`
      }), I.markers.forEach((N, y) => {
        n(
          m,
          N.id,
          `${T}.markers[${y}].id`,
          "Marker"
        );
      }), I.beatMarkers.forEach((N, y) => {
        const L = `${T}.beatMarkers[${y}]`;
        n(u, N.id, `${L}.id`, "AudioBeatMarker"), ze(N.time.rate, r, `${L}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${L}.time.rate`,
          message: `AudioBeatMarker "${N.id}" time.rate (${N.time.rate}) does not match project.settings.fps (${r})`
        });
      }), I.subtitleCues.forEach((N, y) => {
        const L = `${T}.subtitleCues[${y}]`;
        if (n(h, N.id, `${L}.id`, "SubtitleCue"), N.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${L}.range.startTime.value`,
          message: `SubtitleCue "${N.id}" has negative start time`
        }), N.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${L}.range.duration.value`,
            message: `SubtitleCue "${N.id}" must have positive duration`
          });
        else
          try {
            Ht(N.range);
          } catch (F) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${L}.range`,
              message: F instanceof Error ? F.message : String(F)
            });
          }
        (!ze(
          N.range.startTime.rate,
          r,
          `${L}.range.startTime.rate`,
          t
        ) || !ze(
          N.range.duration.rate,
          r,
          `${L}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${L}.range`,
          message: `SubtitleCue "${N.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), C.kind === "video" || C.kind === "subtitle")
      for (let I = 0; I < R.length; I++)
        for (let M = I + 1; M < R.length; M++) {
          const T = R[I], E = R[M];
          if (T && E)
            try {
              wo(T.range, E.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${k}].clips[${E.index}]`,
                message: `Clip "${E.clipId}" overlaps clip "${T.clipId}" on ${C.kind} track "${C.id}"`
              });
            } catch (P) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${k}].clips[${E.index}]`,
                message: P instanceof Error ? P.message : String(P)
              });
            }
        }
  });
  const g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((C, k) => {
    n(
      g,
      C.id,
      `generationBatches[${k}].id`,
      "GenerationBatch"
    ), C.variants.forEach((R, I) => {
      n(
        _,
        R.id,
        `generationBatches[${k}].variants[${I}].id`,
        "TakeVariant"
      );
    });
  });
  const A = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((C, k) => {
    n(
      A,
      C.id,
      `exportManifests[${k}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function bi(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function fm(e, t, a) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(a) && a > 0 ? a : 24;
  return Math.max(1, Math.round(n / r * s));
}
const Bt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function Op(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), a = fm(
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
  const n = /* @__PURE__ */ new Map(), r = (u, g) => {
    if (!Number.isFinite(u) || u < 0) return;
    const _ = Math.round(u), A = n.get(_);
    (A === void 0 || Bt[g] < Bt[A]) && n.set(_, g);
  };
  r(e.playheadFrame, "playhead");
  for (const u of e.clipEdgeFrames) r(u, "clip_edge");
  for (const u of e.downbeatFrames) r(u, "downbeat");
  const s = Array.from(n.keys()).sort((u, g) => u - g);
  if (s.length === 0)
    return {
      frame: t,
      snapped: !1,
      guideFrame: null,
      source: null,
      toleranceFrames: a
    };
  let c = 0, i = s.length;
  for (; c < i; ) {
    const u = c + i >>> 1;
    s[u] < t ? c = u + 1 : i = u;
  }
  const d = [c - 1, c, c + 1];
  let l = null, m = 1 / 0, h = null;
  for (const u of d) {
    if (u < 0 || u >= s.length) continue;
    const g = s[u], _ = Math.abs(g - t);
    if (_ > a) continue;
    const A = n.get(g);
    (l === null || _ < m || _ === m && h !== null && Bt[A] < Bt[h]) && (l = g, m = _, h = A);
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
function Pp(e) {
  const t = bi(e.fps), a = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const g = e.currentStartFrame - e.currentSourceInFrame, _ = 0, A = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, C = Math.max(
      _,
      g,
      A
    ), k = Math.max(C, e.currentEndFrame - t);
    let R = n, I = null;
    n < C ? (R = C, C === A && A > _ && A >= g ? I = "neighbor_bound" : C === g && g > 0 ? I = "source_in_bound" : n < 0 ? I = "timeline_zero" : I = "source_in_bound") : n > k && (R = k, I = "min_duration");
    const M = R - e.currentStartFrame, T = Math.max(0, e.currentSourceInFrame + M);
    return {
      clampedFrame: R,
      nextStartFrame: R,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: T,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: R !== n,
      clampReason: I
    };
  }
  const r = e.currentStartFrame + t, s = Math.max(
    0,
    a - e.currentSourceOutFrame
  ), c = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, d = Math.max(
    r,
    Math.min(c, i)
  );
  let l = n, m = null;
  n < r ? (l = r, m = "min_duration") : n > d && (l = d, m = i < c ? "neighbor_bound" : "source_out_bound");
  const h = l - e.currentEndFrame, u = Math.min(
    a,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + h)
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
function yt(e) {
  return JSON.parse(JSON.stringify(e));
}
function hm(e, t) {
  const a = be(e), n = be(t);
  return a.num === n.num && a.den === n.den;
}
function oe(e, t) {
  return hm(e.rate, t) ? { value: e.value, rate: t } : Do(e, t, "nearest");
}
function fe(e, t) {
  return Math.max(1, oe(e.sourceRange.duration, t).value);
}
function at(e, t) {
  return Math.max(0, oe(e.sourceRange.startTime, t).value);
}
function eo(e, t) {
  const a = at(e, t) + fe(e, t);
  if (e.mediaRef.availableRange) {
    const r = oe(Ht(e.mediaRef.availableRange), t).value;
    return Math.max(a, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(a, Math.round(n)) : a;
}
function gm(e) {
  return e === "take-candidates" ? "take" : e;
}
function Ue(e, t) {
  const a = e.find((i) => i.id === t);
  if (a) return a;
  const n = t.trim().toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(n);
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
function vi(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const a = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return a && a.length > 0 ? `media_${a}` : `media_${e.id}`;
}
function Ga(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Me(e) {
  e.sort((t, a) => t.timelineStart.value !== a.timelineStart.value ? t.timelineStart.value - a.timelineStart.value : t.id.localeCompare(a.id));
}
function Zt(e, t, a) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = oe(n.time, a);
    return {
      ...n,
      time: O(Math.max(0, r.value + t), a)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: B(
      O(
        Math.max(0, oe(n.range.startTime, a).value + t),
        a
      ),
      n.range.duration
    )
  })));
}
function ki(e) {
  const t = e.settings.fps, a = [];
  for (const n of e.tracks) {
    if (n.kind !== "video" || n.clips.length === 0) continue;
    const r = [...n.clips].sort(
      (i, d) => i.timelineStart.value - d.timelineStart.value
    ), s = r[0];
    s.timelineStart.value > 0 && a.push({
      trackId: n.id,
      startFrame: 0,
      endFrame: s.timelineStart.value
    });
    let c = s.timelineStart.value + fe(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && a.push({
        trackId: n.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + fe(d, t));
    }
  }
  return a;
}
function yi(e) {
  const t = e.settings.fps, a = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = vi(s);
        n.has(c) || n.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: Ga(s.mediaRef.kind),
          durationFrames: eo(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          n.has(d) || n.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: Ga(i.mediaRef.kind),
            durationFrames: eo(s, t)
          });
        }
      }
  for (const r of e.generationBatches)
    for (const s of r.variants) {
      if (s.status !== "succeeded" || !s.assetUri) continue;
      const c = `media_${s.id}`;
      n.has(c) || n.set(c, {
        mediaAssetId: c,
        label: `${s.modelName} 候选镜头`,
        kind: s.assetUri.endsWith(".png") ? "image" : "video",
        durationFrames: Math.max(1, Math.round(r.durationSeconds * a))
      });
    }
  return Array.from(n.values());
}
function Ci(e, t = {}) {
  const a = e.settings.fps;
  let r = Math.max(1, Math.round(a)) * 15;
  const s = [], c = [], i = [];
  for (const h of e.tracks) {
    const u = [];
    for (const g of h.clips) {
      const _ = Math.max(0, oe(g.timelineStart, a).value), A = fe(g, a), C = _ + A, k = at(g, a), R = k + A;
      C > r && (r = C), u.push({
        clipId: g.id,
        label: g.name,
        mediaAssetId: vi(g),
        startFrame: _,
        endFrame: C,
        sourceInFrame: k,
        sourceOutFrame: R
      });
      for (const I of g.subtitleCues) {
        const M = Math.max(0, oe(I.range.startTime, a).value), T = Math.max(1, oe(I.range.duration, a).value), E = M + T;
        E > r && (r = E), c.push({
          cueId: I.id,
          startFrame: M,
          endFrame: E,
          text: I.text
        });
      }
      if (h.kind === "audio" && g.enabled)
        for (const I of g.beatMarkers) {
          const M = At(g.timelineStart, I.time, a), T = Math.max(0, oe(M, a).value);
          i.push({
            frame: T,
            kind: I.isDownbeat ? "downbeat" : "beat",
            strength: I.strength
          });
        }
    }
    if (h.kind === "audio") {
      for (const g of h.markers)
        if (g.kind === "beat" && g.beat) {
          const _ = Math.max(0, oe(g.time, a).value);
          i.push({
            frame: _,
            kind: g.beat.isDownbeat ? "downbeat" : "beat",
            strength: g.beat.strength
          });
        }
    }
    s.push({
      trackId: h.id,
      kind: gm(h.kind),
      name: h.name,
      solo: h.solo,
      mute: h.muted,
      locked: h.locked,
      clips: u
    });
  }
  c.sort(
    (h, u) => h.startFrame !== u.startFrame ? h.startFrame - u.startFrame : h.cueId.localeCompare(u.cueId)
  ), i.sort(
    (h, u) => h.frame !== u.frame ? h.frame - u.frame : h.kind === u.kind ? u.strength - h.strength : h.kind === "downbeat" ? -1 : 1
  );
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = ki(e), m = yi(e);
  return Kd.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: a,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, oe(e.playhead, a).value),
    selectedClipIds: d,
    tracks: s,
    subtitles: c,
    beatMarkers: i,
    availableMedia: m,
    gapsDetected: l
  });
}
class j extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function Po(e, t) {
  for (const a of e) {
    const n = a.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: a, clip: a.clips[n], clipIndex: n };
  }
  return null;
}
function Te(e, t) {
  if (e.locked)
    throw new j({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function Ha(e, t, a, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = B(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (wo(c, t))
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: a,
          operationIndex: n,
          messageZh: `片段 ${He(a)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function ja(e) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.tracks)
    for (const n of a.clips) t.add(n.id);
  return t;
}
function Ka(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let a = 2;
  for (; t.has(`${e}_part${a}`); )
    a += 1;
  const n = `${e}_part${a}`;
  return t.add(n), n;
}
function Im(e, t, a, n, r) {
  const s = e.settings.fps, c = bi(s);
  switch (t.op) {
    case "split_clip": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Te(i, a);
      const d = i.clips.findIndex((E) => E.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const m = oe(l.timelineStart, s).value, h = fe(l, s), u = m + h, g = t.atFrame - m, _ = u - t.atFrame;
      if (g < c || _ < c)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: a,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const A = ja(e), C = Ka(`${l.id}_part2`, A), k = at(l, s), R = {
        ...yt(l),
        sourceRange: B(
          O(k, s),
          O(g, s)
        ),
        timelineStart: O(m, s),
        markers: l.markers.filter(
          (E) => oe(E.time, s).value < t.atFrame
        )
      }, I = l.takes.map((E) => ({
        ...yt(E),
        id: `${E.id}_${C}`,
        clipId: C
      })), M = l.activeTakeId ? `${l.activeTakeId}_${C}` : null, T = {
        ...yt(l),
        id: C,
        name: `${l.name} (2)`,
        sourceRange: B(
          O(k + g, s),
          O(_, s)
        ),
        timelineStart: O(t.atFrame, s),
        activeTakeId: M,
        takes: I,
        markers: l.markers.filter(
          (E) => oe(E.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, R, T), Me(i.clips);
      return;
    }
    case "move_clip": {
      const i = Po(e.tracks, t.clipId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const d = Ue(
        e.tracks,
        t.targetTrackId
      );
      if (!d)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (Te(i.track, a), d.id !== i.track.id && (Te(d, a), d.kind !== i.track.kind))
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: a,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = O(t.newStartFrame, s), m = B(
        l,
        i.clip.sourceRange.duration
      );
      Ha(
        d,
        m,
        i.clip.id,
        a,
        d.id === i.track.id ? i.clip.id : void 0
      );
      const h = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, Zt(i.clip, h, s), d.id === i.track.id ? Me(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), d.clips.push(i.clip), Me(d.clips));
      return;
    }
    case "trim_clip": {
      const i = Po(e.tracks, t.clipId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      Te(i.track, a);
      const d = i.clip, l = oe(d.timelineStart, s).value, m = fe(d, s), h = l + m, u = at(d, s), g = u + m, _ = eo(d, s);
      let A = l, C = h, k = u, R = g;
      if (t.edge === "in") {
        const T = t.newFrame - l;
        A = t.newFrame, k = u + T;
      } else {
        const T = t.newFrame - h;
        C = t.newFrame, R = g + T;
      }
      const I = C - A;
      if (A < 0 || k < 0 || R > _ || I < c)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: a,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const M = B(
        O(A, s),
        O(I, s)
      );
      Ha(
        i.track,
        M,
        d.id,
        a,
        d.id
      ), d.timelineStart = O(A, s), d.sourceRange = B(
        O(k, s),
        O(I, s)
      ), Me(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Te(i, a);
      const d = i.clips.findIndex((u) => u.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const m = fe(l, s), h = oe(l.timelineStart, s).value + m;
      i.clips.splice(d, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= h) {
          const g = Math.max(0, u.timelineStart.value - m), _ = g - u.timelineStart.value;
          u.timelineStart = O(g, s), Zt(u, _, s);
        }
      Me(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (Te(i, a), t.durationFrames < c || t.atFrame < 0)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = n.find(
        (A) => A.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new j({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: a,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new j({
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
        let A = 0;
        for (const C of i.clips)
          A = Math.max(
            A,
            C.timelineStart.value + fe(C, s)
          );
        l = A;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const A = B(
          O(l, s),
          O(t.durationFrames, s)
        );
        if (i.clips.some(
          (k) => wo(
            B(k.timelineStart, k.sourceRange.duration),
            A
          )
        )) {
          for (const k of i.clips)
            if (k.timelineStart.value + fe(k, s) > l) {
              const I = k.timelineStart.value + t.durationFrames;
              k.timelineStart = O(I, s), Zt(k, t.durationFrames, s);
            }
        }
      }
      const m = ja(e), h = Ka(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), g = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), _ = {
        id: h,
        name: d?.label ?? "新增镜头",
        sourceRange: B(
          O(0, s),
          O(t.durationFrames, s)
        ),
        timelineStart: O(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: u,
          availableRange: B(
            O(0, s),
            O(g, s)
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
      i.clips.push(_), Me(i.clips);
      return;
    }
    case "close_gaps": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      Te(i, a), Me(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const m = fe(l, s), h = d - l.timelineStart.value;
        h !== 0 && (l.timelineStart = O(d, s), Zt(l, h, s)), d += m;
      }
      return;
    }
    case "snap_to_beats": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      Te(i, a);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const g of u.clips)
            for (const _ of g.beatMarkers)
              d === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, oe(At(g.timelineStart, _.time, s), s).value)
              );
      if (l.sort((u, g) => u - g), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      Me(i.clips);
      const h = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const g = i.clips[u];
        if (m && !m.has(g.id)) continue;
        const _ = g.timelineStart.value, A = fe(g, s), C = _ + A;
        let k = null, R = 1 / 0;
        for (const I of l) {
          const M = Math.abs(I - C);
          M <= h && M < R && (R = M, k = I);
        }
        if (k !== null && k !== C) {
          const I = i.clips[u + 1], M = k - _, T = eo(g, s), E = at(g, s);
          if (M >= c && E + M <= T)
            if (I) {
              const N = I.timelineStart.value + fe(I, s) - k, y = k - I.timelineStart.value, L = at(I, s) + y;
              N >= c && L >= 0 && (g.sourceRange = B(
                O(E, s),
                O(M, s)
              ), I.timelineStart = O(k, s), I.sourceRange = B(
                O(L, s),
                O(N, s)
              ));
            } else
              g.sourceRange = B(
                O(E, s),
                O(M, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((u) => u.kind === "subtitle");
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: a,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (Te(i, a), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: "字幕起止帧区间无效，整批修改已原子回滚。"
        });
      let d = i.clips[0];
      if (!d) {
        const u = Math.max(t.endFrame, Math.round(s * 15));
        d = {
          id: "clip_sub_01",
          name: "主字幕",
          sourceRange: B(
            O(0, s),
            O(u, s)
          ),
          timelineStart: O(0, s),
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
      const l = t.cueId ?? `cue_${pe(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: B(
          O(t.startFrame, s),
          O(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, h = d.subtitleCues.findIndex(
        (u) => u.id === l
      );
      h >= 0 ? d.subtitleCues.splice(h, 1, m) : d.subtitleCues.push(m), d.subtitleCues.sort(
        (u, g) => ns(u.range.startTime, g.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new j({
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
function Ai(e, t, a) {
  const n = yt(e), r = yi(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      Im(
        n,
        t[l],
        l,
        r,
        a
      );
  } catch (l) {
    if (l instanceof j)
      return l.failure;
    throw l;
  }
  const s = pm(n), c = ki(n), i = s.issues.filter(
    (l) => l.code.includes("OVERLAP")
  ).length, d = s.issues.filter(
    (l) => l.code.includes("NEGATIVE") || l.code.includes("BOUNDS") || l.code.includes("DURATION")
  ).length;
  return s.valid ? {
    ok: !0,
    simulatedProject: n,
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
function _m(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function $p(e, t) {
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
  const r = zd.safeParse(t);
  if (!r.success) {
    const I = r.error.issues.some(
      (M) => _m(M.path)
    );
    return {
      ok: !1,
      statusCode: 400,
      code: I ? "INVALID_FRAME_RANGE" : "INVALID_REQUEST",
      messageZh: I ? "时间线帧范围参数无效（帧号必须为非负整数且结束帧大于起始帧），整批提案已拦截。" : `时间线编辑提案格式校验失败：${r.error.issues[0]?.message ?? "非法字段"}`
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
  const c = Ai(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = pe(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, m = s.operations.filter(
    (I) => I.op === "ripple_delete_clip"
  ), h = m.length > 0;
  let u = null;
  if (h) {
    const I = m.map((T) => {
      const E = Po(e.tracks, T.clipId);
      return E ? E.clip.name : He(T.clipId);
    }), M = Be[s.role];
    u = le.parse({
      decisionId: `needsme_tl_${d}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${M.displayNameZh} 请求波纹删除 ${I.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const g = Bn.parse({
    proposalId: l,
    expectedRevision: s.expectedRevision,
    botId: s.botId,
    role: s.role,
    mode: "propose_only",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    operations: s.operations,
    requiresNeedsMe: h,
    ...u ? { needsMeDecisionId: u.decisionId } : {},
    appliedToMainTrack: !1,
    selfQc: c.selfQc,
    createdAtIso: i
  }), _ = Be[s.role], A = {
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
  }, C = {
    id: `act_tl_${d}`,
    botId: s.botId,
    role: s.role,
    targetAnchor: s.targetAnchor,
    summaryZh: s.actionBubbleZh,
    timestampIso: i,
    proposalId: l
  }, k = we.parse({
    ...yt(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((I) => I.botId !== s.botId),
      A
    ],
    botActions: [...e.botActions ?? [], C].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (I) => I.proposalId !== l
      ),
      g
    ],
    ...u ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (I) => I.decisionId !== u.decisionId
        ),
        u
      ]
    } : {},
    updatedAt: i
  }), R = Ci(
    c.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: g,
    appliedToMainTrack: !1,
    requiresNeedsMe: h,
    needsMeCard: u,
    simulatedSnapshot: R,
    project: k,
    elapsedMs: Date.now() - a
  };
}
function Dp(e, t) {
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
  const r = Ai(
    e,
    a.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = we.parse({
    ...r.simulatedProject,
    revision: c,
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
  }), d = Ci(i);
  return {
    ok: !0,
    statusCode: 200,
    proposalId: a.proposalId,
    appliedRevision: c,
    project: i,
    snapshot: d,
    selfQc: r.selfQc
  };
}
const Sm = f({
  shotId: o().trim().min(1),
  shotTitle: o().default(""),
  prompt: o().default(""),
  shotSemanticClass: zn.optional(),
  requiresImageToVideo: b().optional(),
  videoIntent: Qo.optional(),
  startImageUrl: o().trim().min(1).optional(),
  endImageUrl: o().trim().min(1).optional(),
  referenceImageUrls: S(o().trim().min(1)).optional(),
  referenceVideoUrls: S(o().trim().min(1)).optional(),
  referenceAudioUrls: S(o().trim().min(1)).optional(),
  durationSec: p().finite().optional(),
  resolution: tc.optional(),
  preferredStrengthTags: S(jn).optional(),
  dispatchMode: Vn.optional(),
  modelPool: Yo.optional(),
  catalog: S(no).optional(),
  hasConfiguredFalKey: b().default(!0),
  offlineMode: b().default(!1),
  remainingBudgetUsd: p().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: b().default(!1)
}).strict(), bm = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), vm = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], km = [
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
], ym = [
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
], Cm = [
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
function Am(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? vm.some((a) => a.test(t)) ? "brand_endcard" : km.some((a) => a.test(t)) ? "infographic_motion" : ym.some((a) => a.test(t)) ? "title_typography" : Cm.some((a) => a.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function Tm(e, t, a) {
  if (a && a.length > 0)
    return a;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function za(e, t, a, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return a && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function Vt(e) {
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
function wp(e) {
  const t = Sm.parse(e), a = t.modelPool ?? dc, n = Am({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (bm.has(n) && a.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Vt(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Vt(n)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(a.blockedModelIds ?? []), s = new Set(a.pinnedFavoriteModelIds ?? []), c = new Set(
    a.enabledModelIds.filter((w) => !r.has(w))
  );
  if (c.size === 0)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const i = cc(
    a.customFalEndpoints,
    t.catalog ?? io
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), l = !!(t.startImageUrl || t.endImageUrl), m = n === "still_reference" ? "image" : "video", h = t.videoIntent ?? (d ? "reference-to-video" : l || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = h === "image-to-video";
  let g = i.filter((w) => !c.has(w.modelId) || w.modality !== m || w.category === "vision" || w.category === "llm" ? !1 : Jo(w.modelId) ? m === "video" && ea(w.modelId) === h : h === "text-to-video" || h === "image-to-video");
  if (u) {
    const w = g.filter((U) => U.supportsImageToVideo);
    w.length > 0 && (g = w);
  }
  if (g.length === 0)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${m === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const _ = g.flatMap((w) => {
    const U = sc(w.modelId, { ...t, catalogEntry: w });
    return U === null ? [] : [{ entry: w, cost: U }];
  }), A = _.length < g.length, C = A ? "报价未知的 fal 模型已跳过。" : "", k = t.remainingBudgetUsd ?? 1 / 0, R = _.filter(({ cost: w }) => w <= k + 1e-12);
  if (R.length === 0) {
    const w = _.length > 0 ? `当前剩余额度（$${k.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...A ? { pricingUnknown: A } : {},
      rationaleZh: `${w}${C}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const I = `${t.shotTitle} ${t.prompt}`, M = Tm(
    n,
    I,
    t.preferredStrengthTags
  ), T = R.sort((w, U) => {
    const K = s.has(w.entry.modelId) ? 12 : 0, de = s.has(U.entry.modelId) ? 12 : 0, Q = za(U.entry, M, u, U.cost) + de - (za(w.entry, M, u, w.cost) + K);
    return Q !== 0 ? Q : w.entry.modelId.localeCompare(U.entry.modelId);
  }), E = t.dispatchMode ?? a.defaultDispatchMode, P = Math.min(3, Math.max(1, a.maxConcurrentCompareModels)), N = E === "multi_model" ? P : 1, y = [];
  let L = 0;
  for (const { entry: w, cost: U } of T) {
    if (y.length >= N) break;
    L + U > k + 1e-12 || (y.push(w), L += U);
  }
  const F = Number(L.toFixed(6)), X = y.length >= 2 ? "fal_multi_model_compare" : "fal_single", $ = y.map((w) => w.displayName).join("、");
  return Fe.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: X,
    selectedModelIds: y.map((w) => w.modelId),
    estimatedCostUsd: F,
    ...A ? { pricingUnknown: A } : {},
    rationaleZh: (X === "fal_multi_model_compare" ? `识别为「${Vt(n)}」，从用户已勾选模型池中并发选择 ${y.length} 路模型对比（${$}），合计预估 $${F.toFixed(2)}。` : `识别为「${Vt(n)}」，从用户已勾选模型池中按需选用「${$}」，预估 $${F.toFixed(2)}。`) + C
  });
}
const Rm = 65536;
f({
  text: o().min(1).max(Rm)
}).strict();
f({
  ok: b(),
  error: o().optional()
}).strict();
const Em = v([
  "user",
  "virtual_group",
  "side_chat",
  "group_member_mirror"
]), xm = v([
  "user",
  "assistant",
  "bot",
  "system"
]), Nm = f({
  seq: p().int().min(0),
  entryId: o().min(1),
  source: Em,
  senderId: o().min(1),
  senderName: o().min(1),
  role: xm,
  content: o(),
  createdAtIso: o().min(1),
  rootUserMessageId: o().min(1).optional(),
  hopIndex: p().int().min(0).optional(),
  fingerprint: o().min(1),
  roomMessageId: o().min(1).optional(),
  orcaChatId: o().min(1).optional()
}).strict();
f({
  schemaVersion: x(1).default(1),
  projectId: o().min(1),
  nextSeq: p().int().min(0),
  entries: S(Nm),
  memberCursors: V(o().min(1), p().int().min(0)).default({}),
  updatedAtIso: o().min(1).optional()
}).strict();
f({
  botId: o().min(1),
  displayName: o().min(1),
  displayNameZh: o().min(1).optional(),
  alias: o().min(1).optional(),
  mentionHandle: o().min(1).optional(),
  role: o().min(1).optional(),
  paused: b().default(!1),
  isDefaultLead: b().optional()
}).strict();
const Mm = f({
  memberId: o().min(1),
  memberName: o().min(1),
  hopIndex: p().int().min(0),
  turnTag: o().min(1).optional(),
  chainId: o().min(1).optional(),
  startedAtMs: p().int().nonnegative().optional()
}).strict();
f({
  projectId: o().min(1),
  activeChainId: o().min(1).nullable(),
  hopCount: p().int().min(0),
  maxHops: p().int().min(1),
  queuedTargets: S(o().min(1)),
  activeRelays: S(Mm),
  cancelled: b(),
  stoppedReason: o().min(1).optional(),
  updatedAtIso: o().min(1)
}).strict();
const Om = /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi;
Object.freeze([
  ...ni.map(
    (e) => new RegExp(
      e.source,
      e.flags.includes("g") ? e.flags : `${e.flags}g`
    )
  ),
  Om
]);
const Pm = 85, Ti = [
  "D1_composition",
  "D2_color_lut",
  "D3_kinetic_type",
  "D4_rhythm_av",
  "D5_hook_arc",
  "D6_visual_purity"
], $m = v(Ti), Dm = Object.freeze({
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
}), wm = f({
  meanYavg: p().finite().min(0).max(255),
  clipHighRatio: p().finite().min(0).max(1),
  maxSceneLumaJump: p().finite().min(0).max(255)
}).strict(), Lm = f({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  meanBeatOffsetFrames: p().finite().min(0),
  midFilmSilenceGapCount: p().int().min(0).default(0),
  maxMidFilmSilenceGapSec: p().finite().min(0).default(0)
}).strict(), Ri = f({
  blackFrameRatio: p().finite().min(0).max(1),
  colorbarOrSyntheticDetected: b(),
  overlayCollisionCount: p().int().min(0),
  rawPromptLeakDetected: b(),
  missingClipDetected: b().default(!1),
  testsrc2Detected: b().default(!1),
  primitiveCgDetected: b().default(!1),
  faceOrAnatomyArtifactDetected: b().default(!1),
  aiSlopMgDetected: b().default(!1),
  lumaStats: wm,
  audioStats: Lm
}).strict(), qe = f({
  maxPoints: p().finite().positive(),
  floorPoints: p().finite().nonnegative(),
  earnedPoints: p().finite().min(0),
  passedFloor: b(),
  notesZh: o().min(1).optional()
}).strict().refine(
  (e) => e.floorPoints <= e.maxPoints && e.earnedPoints <= e.maxPoints,
  {
    message: "Dimension floorPoints and earnedPoints must not exceed maxPoints"
  }
), Fm = f({
  D1_composition: qe,
  D2_color_lut: qe,
  D3_kinetic_type: qe,
  D4_rhythm_av: qe,
  D5_hook_arc: qe,
  D6_visual_purity: qe
}).strict(), Um = v(["S", "A", "B", "REJECT"]), Bm = he([
  x(0),
  x(1),
  x(2)
]), Zm = f({
  clipId: o().min(1),
  timecodeRange: o().min(1),
  ownerRoleKey: o().min(1),
  dimensionKey: $m.optional(),
  issueZh: o().min(1),
  exactFixPrescriptionZh: o().min(1)
}).strict(), Lp = f({
  round: Bm,
  totalScore: p().finite().min(0).max(100),
  gradeTier: Um,
  purityHardGatePassed: b(),
  passedReleaseGate: b(),
  purityViolationReasonsZh: S(o().min(1)).default([]),
  dimensions: Fm,
  telemetry: Ri,
  surgicalCritiques: S(Zm),
  summaryZh: o().min(1).optional()
}).strict().superRefine((e, t) => {
  let a = 0, n = !0;
  for (const d of Ti) {
    const l = Dm[d], m = e.dimensions[d];
    m.maxPoints !== l.maxPoints && t.addIssue({
      code: G.custom,
      path: ["dimensions", d, "maxPoints"],
      message: `Dimension ${d} maxPoints must equal canonical spec (${l.maxPoints})`
    }), m.floorPoints !== l.floorPoints && t.addIssue({
      code: G.custom,
      path: ["dimensions", d, "floorPoints"],
      message: `Dimension ${d} floorPoints must equal canonical spec (${l.floorPoints})`
    }), m.earnedPoints > l.maxPoints && t.addIssue({
      code: G.custom,
      path: ["dimensions", d, "earnedPoints"],
      message: `Dimension ${d} earnedPoints (${m.earnedPoints}) exceeds maxPoints (${l.maxPoints})`
    });
    const h = m.earnedPoints >= l.floorPoints;
    m.passedFloor !== h && t.addIssue({
      code: G.custom,
      path: ["dimensions", d, "passedFloor"],
      message: `Dimension ${d} passedFloor must match earnedPoints >= ${l.floorPoints}`
    }), h || (n = !1), a += m.earnedPoints;
  }
  const r = Math.round(a * 100) / 100;
  Math.abs(e.totalScore - r) > 0.01 && t.addIssue({
    code: G.custom,
    path: ["totalScore"],
    message: `totalScore (${e.totalScore}) does not match dimension sum (${r})`
  });
  const s = Vm(e.telemetry);
  e.purityHardGatePassed !== s.passed && t.addIssue({
    code: G.custom,
    path: ["purityHardGatePassed"],
    message: `purityHardGatePassed (${String(e.purityHardGatePassed)}) does not match telemetry purity evaluation (${String(s.passed)})`
  }), !e.purityHardGatePassed && e.purityViolationReasonsZh.length === 0 && t.addIssue({
    code: G.custom,
    path: ["purityViolationReasonsZh"],
    message: "purityViolationReasonsZh must not be empty when purityHardGatePassed is false"
  }), !s.passed && e.dimensions.D6_visual_purity.earnedPoints !== 0 && t.addIssue({
    code: G.custom,
    path: ["dimensions", "D6_visual_purity", "earnedPoints"],
    message: "D6_visual_purity earnedPoints must be 0 when purity hard-gate fails"
  });
  const c = s.passed && e.purityHardGatePassed && e.totalScore >= Pm && n;
  e.passedReleaseGate !== c && t.addIssue({
    code: G.custom,
    path: ["passedReleaseGate"],
    message: `passedReleaseGate (${String(e.passedReleaseGate)}) violates purity/score/floor invariants`
  });
  let i;
  !s.passed || e.totalScore < 75 ? i = "REJECT" : n ? e.totalScore >= 90 ? i = "S" : e.totalScore >= 85 ? i = "A" : i = "B" : i = "B", e.gradeTier !== i && t.addIssue({
    code: G.custom,
    path: ["gradeTier"],
    message: `gradeTier ("${e.gradeTier}") does not match expected tier ("${i}")`
  });
});
function Vm(e) {
  const t = Ri.parse(e), a = [], n = [];
  return t.testsrc2Detected && (a.push("TESTSRC2_DETECTED"), n.push("检测到测试信号画面（testsrc2），严禁作为成片交付。")), t.colorbarOrSyntheticDetected && (a.push("COLORBAR_OR_SYNTHETIC_DETECTED"), n.push("检测到彩条或占位合成图（colorbar/synthetic），必须替换为真实媒体镜头。")), t.missingClipDetected && (a.push("MISSING_CLIP_DETECTED"), n.push("存在未绑定实拍或生成素材的缺失镜头（missing）。")), t.blackFrameRatio > 0 && (a.push("BLACK_FRAME_DETECTED"), n.push(
    `检测到黑帧占比 ${(t.blackFrameRatio * 100).toFixed(2)}% > 0%，必须裁剪或补帧。`
  )), t.overlayCollisionCount > 0 && (a.push("OVERLAY_COLLISION_DETECTED"), n.push(
    `检测到 ${t.overlayCollisionCount} 处字幕/标题/标签安全区重叠碰撞。`
  )), t.rawPromptLeakDetected && (a.push("RAW_PROMPT_LEAK_DETECTED"), n.push("检测到原始提示词文本泄漏到成片画面或字幕层。")), t.primitiveCgDetected && (a.push("PRIMITIVE_TOY_CG_VETO"), n.push(
    "检测到基础几何体或黑底线框拼装英雄主体（Primitive Toy-CG），必须替换为 AI 实拍/生成素材或 Studio PBR .glb 模型。"
  )), t.faceOrAnatomyArtifactDetected && (a.push("FACE_OR_ANATOMY_ARTIFACT_VETO"), n.push(
    "检测到远景小人脸或人体解剖畸变伪影（Small-Face/Anatomy Artifact），必须改用深色反光玻璃、全遮光头盔、剪影或独立大特写镜头。"
  )), t.aiSlopMgDetected && (a.push("AI_SLOP_MG_VETO"), n.push(
    "检测到 AI 味动效/字卡（紫青霓虹渐变、厚黑毛玻璃发光卡片、果冻回弹或表情符号堆砌），必须改用瑞士网格无框暖白 #F4F2EE + 1px 发丝线 + Alpha=0 电影感排版。"
  )), t.audioStats.midFilmSilenceGapCount > 0 && (a.push("AUDIO_MIDFILM_SILENCE_GAP"), n.push(
    `检测到 ${t.audioStats.midFilmSilenceGapCount} 处片中异常静音断层（最长 ${t.audioStats.maxMidFilmSilenceGapSec.toFixed(2)}s），严禁无声 3D/AI 片段直接打断主音轨。`
  )), {
    passed: a.length === 0,
    violationCodes: a,
    reasonsZh: n
  };
}
const Fp = 5, Gm = v(["ADOPTED", "ROLLED_BACK"]), Hm = f({
  ruleId: o().min(1),
  createdAtIso: o().min(1),
  scopeTag: o().min(1),
  problemClass: o().min(1),
  hypothesisZh: o().min(1),
  actionableDirectiveZh: o().trim().min(1).max(140),
  beforeScore: p().finite().min(0).max(100),
  afterScore: p().finite().min(0).max(100),
  rollbackSnapshotHash: o().min(1),
  status: Gm
}).strict();
f({
  schemaVersion: x(1),
  updatedAtIso: o().min(1),
  snapshotHash: o().min(1),
  rules: S(Hm)
}).strict();
export {
  yi as $,
  sn as A,
  Bl as ALLOWED_MUTATE_BOT_TOOLS,
  Sa as ASSET_KIND_SUBDIR_MAP,
  Rl as AgentModelOptionSchema,
  Zl as AllowedMutateBotToolSchema,
  Qr as AssetInjectionSummarySchema,
  cn as AssetReferenceKindSchema,
  Zo as AssetReferenceSchema,
  Se as B,
  ii as BROADCAST_MENTION_ALIASES,
  ta as BUILTIN_DIRECTOR_SKILL_IDS,
  lc as BuiltinDirectorSkillIdSchema,
  au as C,
  Fl as ClientRoleSpecSchema,
  ps as ClipSchema,
  lp as CreateClientHostedTeamInputSchema,
  mp as CreateClientHostedTeamResultSchema,
  Ul as CreatedClientRoleRecordSchema,
  Do as D,
  Kl as DEFAULT_BUILTIN_OVS_SKILLS,
  gu as DEFAULT_UNKNOWN_PRICING_CEILING_USD,
  so as DIRECTOR_SKILLS_CATALOG,
  Ee as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  pc as DirectorSkillCatalogEntrySchema,
  uc as DirectorSkillUpstreamSourceSchema,
  eu as E,
  Pl as EnsureSessionFailureSchema,
  Nl as EnsureSessionInputSchema,
  ip as EnsureSessionResultSchema,
  Ol as EnsureSessionSuccessSchema,
  Wo as F,
  Bo as FramingAnchorSchema,
  ou as G,
  tc as H,
  cp as HostSkillDescriptorSchema,
  en as I,
  oa as ImportLocalMediaActionSchema,
  Tl as InstalledAgentEngineSchema,
  rn as J,
  iu as K,
  mc as KNOWN_SELECTABLE_SKILL_IDS,
  xa as KnownSelectableSkillIdSchema,
  Ad as L,
  up as LocalRoleSoulStateSchema,
  Bi as M,
  es as MATH_EXPLAINER_TEMPLATES,
  Wi as MATH_EXPLAINER_TEMPLATE_IDS,
  Wm as ManimConnectorProbeResultSchema,
  Xi as MathExplainerEdgeSchema,
  Yi as MathExplainerNodeSchema,
  Xe as MathExplainerSceneSchema,
  qa as MathExplainerTemplateIdSchema,
  El as MemberSessionStateSchema,
  xl as MemberSessionSummarySchema,
  hp as MutateBotToolsInputSchema,
  gp as MutateBotToolsResultSchema,
  wo as N,
  Pe as O,
  Nc as OVS_CINEMA_QUALITY_INVARIANT_ZH,
  Au as OVS_UNIVERSAL_PROVIDER_TOOL_DEFINITIONS,
  lo as OVS_UNIVERSAL_PROVIDER_TOOL_NAMES,
  Al as OrchestrationHostEnvironmentSchema,
  Eo as OvsChatActionSchema,
  Mt as P,
  Xr as PlaceOnTrackInputSchema,
  we as ProjectDocumentSchema,
  zl as ProjectSettingsSchema,
  zr as ProviderAssetKindSchema,
  jr as ProviderAuthStatusSchema,
  Iu as ProviderAuthVerifyResultSchema,
  Ta as ProviderInvokeOutputAssetSchema,
  Kr as ProviderModelDescriptorSchema,
  bu as ProviderModelSchemaResultSchema,
  xn as ProviderModelSourceSchema,
  Go as Q,
  te as R,
  _p as RED_LINES_ANY_LEVEL_GLOBAL_RE,
  Hl as RED_LINES_ANY_LEVEL_RE,
  xt as ReasoningEffortLevelSchema,
  Ml as RecoverableActionKindSchema,
  hi as RecoverableActionSchema,
  Yr as RegisterAsAssetInputSchema,
  sp as RenameSessionResultSchema,
  Ll as ResolveRuntimeApprovalInputSchema,
  dp as ResolveRuntimeApprovalResultSchema,
  us as S,
  Jt as SafeAssetIdSchema,
  Wr as SafeAssetIdsSchema,
  pp as SaveLocalRoleSoulInputSchema,
  fp as SaveLocalRoleSoulResultSchema,
  qr as SchemaValidationIssueSchema,
  gi as SendTurnDeliveryModeSchema,
  wl as SendTurnFailureSchema,
  $l as SendTurnInputSchema,
  rp as SendTurnResultSchema,
  Dl as SendTurnSuccessSchema,
  ms as T,
  um as U,
  Mn as UniversalApprovalRequestSchema,
  zo as UniversalAssetModalitySchema,
  Nn as UniversalProviderBudgetSnapshotSchema,
  yu as UniversalProviderInvokeRequestSchema,
  Cu as UniversalProviderInvokeResponseSchema,
  vu as UniversalProviderSearchQuerySchema,
  ku as UniversalProviderSearchResultSchema,
  Fo as V,
  nu as W,
  is as X,
  Qm as Y,
  Rd as Z,
  Be as _,
  re as a,
  _d as a$,
  Op as a0,
  He as a1,
  bi as a2,
  Pp as a3,
  Ao as a4,
  Ti as a5,
  Dm as a6,
  Rt as a7,
  Wt as a8,
  Da as a9,
  Tp as aA,
  Eu as aB,
  Yd as aC,
  no as aD,
  $e as aE,
  vl as aF,
  pe as aG,
  Pi as aH,
  on as aI,
  Ia as aJ,
  Gu as aK,
  Ep as aL,
  nr as aM,
  ir as aN,
  Vo as aO,
  fu as aP,
  Ns as aQ,
  Ms as aR,
  Us as aS,
  Zs as aT,
  Ci as aU,
  $p as aV,
  Dp as aW,
  lt as aX,
  Yo as aY,
  wp as aZ,
  ao as a_,
  Hu as aa,
  mt as ab,
  Vu as ac,
  Fu as ad,
  _a as ae,
  pa as af,
  tu as ag,
  dc as ah,
  cc as ai,
  na as aj,
  Fp as ak,
  Lp as al,
  uu as am,
  pu as an,
  id as ao,
  z as ap,
  mn as aq,
  su as ar,
  cu as as,
  qn as at,
  ea as au,
  oc as av,
  Nu as aw,
  io as ax,
  ic as ay,
  Rp as az,
  gt as b,
  Tu as b0,
  Ru as b1,
  fd as b2,
  xp as b3,
  dm as b4,
  Np as b5,
  Mp as b6,
  le as b7,
  Hc as b8,
  il as b9,
  qm as bA,
  Yu as bB,
  ti as bC,
  ro as bD,
  $a as bE,
  _e as bF,
  Xu as bG,
  ct as bH,
  Zu as bI,
  zm as bJ,
  hu as bK,
  Jm as bL,
  pi as bM,
  zu as ba,
  Wc as bb,
  ju as bc,
  wu as bd,
  ap as be,
  tp as bf,
  Qu as bg,
  np as bh,
  op as bi,
  Ju as bj,
  ep as bk,
  du as bl,
  Uu as bm,
  Wu as bn,
  xo as bo,
  ve as bp,
  Xa as bq,
  Kc as br,
  Km as bs,
  Hs as bt,
  Oi as bu,
  Ip as buildOvsContextHeader,
  _u as buildUniversalProviderBudgetSnapshot,
  ei as bv,
  ru as bw,
  Bu as bx,
  Zi as by,
  Lu as bz,
  to as c,
  Su as computeFitsRemainingBudget,
  _t as containsPlaintextApiCredential,
  Cp as createBlankStudioProject,
  Ap as createInitialProject,
  O as createRationalTime,
  yp as createStandaloneProvider,
  B as createTimeRange,
  Hi as d,
  qi as detectMathExplainerInjection,
  Vi as e,
  $u as extractFallbackLocalMediaActionsFromReply,
  Yc as extractRawMentionHandles,
  ql as f,
  vo as findForbiddenPrototypeKey,
  Du as formatOvsChatContext,
  Ss as g,
  lu as getAssetSubdirForKind,
  Mu as getDirectorSkillById,
  Ou as getDirectorSkillsForRole,
  Ym as getMathExplainerTemplate,
  ac as h,
  Sp as hasRedLinesHeading,
  bp as hasUnclosedCodeFence,
  xu as i,
  hc as isBuiltinDirectorSkillId,
  So as isGroupProxySessionId,
  la as isStrictCliIdentifier,
  nn as j,
  Uo as k,
  ln as l,
  co as m,
  Pu as matchExplicitDirectorSkillIdInText,
  yd as n,
  ns as o,
  qu as orcaHistoryFingerprint,
  Xm as p,
  nl as parseOrcaCreatorTurn,
  Cc as parseOvsActionsFromReply,
  Cd as q,
  mu as r,
  kp as reconstructRoleSoulMarkdown,
  Ku as routeRoomMessage,
  Ne as s,
  vp as splitRoleSoulSections,
  ot as stripOrcaSessionPrefix,
  Ht as t,
  At as u,
  pm as v,
  be as w,
  Lo as x,
  hs as y,
  an as z
};
