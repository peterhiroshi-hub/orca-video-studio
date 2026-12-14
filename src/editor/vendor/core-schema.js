/* Bundled offline from IcestoneTech/video-studio-core@60627ccf001a7e5f176e3e93ad3652fc53a3a5f0 (@ovs/workbench-ui) */
import { s as o, e as v, o as g, n as p, b as A, a as b, c as En, Z as Q, r as G, u as Ie, d as _e, l as O, t as Rn, f as Pe } from "./zod-vendor.js";
const yt = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Nn = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], Mn = v(Nn), On = g({
  enabled: A().default(!1),
  intensity: p().finite().min(0).max(5).default(1.2),
  luminanceThreshold: p().finite().min(0).max(1).default(0.35),
  radius: p().finite().min(0).max(2).default(0.65)
}).strict(), Pn = g({
  enabled: A().default(!1),
  intensity: p().finite().min(0).max(1).default(0.35),
  delayMinSec: p().finite().min(0).max(10).default(0.4),
  delayMaxSec: p().finite().min(0).max(10).default(1.2)
}).strict(), $n = g({
  enabled: A().default(!1),
  opacity: p().finite().min(0).max(1).default(0.18),
  premultiply: A().default(!0)
}).strict(), wn = g({
  enabled: A().default(!1),
  focusDistance: p().finite().min(0).max(1).default(0.02),
  focalLength: p().finite().min(1e-3).max(1).default(0.045),
  bokehScale: p().finite().min(0).max(12).default(2.4)
}).strict(), Dn = g({
  enabled: A().default(!1),
  offset: p().finite().min(0).max(1).default(0.32),
  darkness: p().finite().min(0).max(1).default(0.55)
}).strict(), Fn = g({
  enabled: A().default(!1),
  density: p().finite().min(0).max(1).default(0.92),
  decay: p().finite().min(0).max(1).default(0.9),
  weight: p().finite().min(0).max(1).default(0.38),
  exposure: p().finite().min(0).max(2).default(0.55)
}).strict(), $t = g({
  bloom: On.default({}),
  glitch: Pn.default({}),
  noise: $n.default({}),
  depthOfField: wn.default({}),
  vignette: Dn.default({}),
  godRays: Fn.default({})
}).strict(), Rc = Object.freeze(
  $t.parse({})
);
function Nc(e) {
  return $t.parse(e ?? {});
}
const Ln = g({
  presetId: Mn,
  headline: o().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: o().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: yt.default("#38BDF8"),
  cameraOrbitDeg: p().finite().min(-180).max(180).default(24),
  fov: p().finite().min(20).max(110).default(45),
  fontScale: p().finite().min(0.4).max(3).default(1),
  postprocessing: $t.default({}),
  durationSec: p().finite().min(0.5).max(30).default(3)
}).strict(), Un = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], Bn = v(
  Un
), Zn = g({
  label: o().trim().min(1).max(24),
  value: p().finite().min(0).max(1e6)
}).strict(), Vn = g({
  title: o().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: o().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: yt.default("#38BDF8"),
  secondaryColor: yt.default("#A78BFA"),
  textColor: yt.default("#F8FAFC"),
  bpm: p().finite().min(40).max(240).default(120),
  beatTimesSec: b(p().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: b(o().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: b(Zn).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: b(o().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: v(["bar", "line"]).default("bar"),
  durationSec: p().finite().min(0.5).max(30).default(3),
  transparentBg: A().default(!0)
}).strict(), Mc = g({
  templateId: Bn,
  params: Vn.default({})
}).strict(), Gn = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Hn = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function Qt(e, t = "$", a = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || a.has(e))
    return null;
  if (a.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = Qt(e[n], `${t}[${n}]`, a);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (Hn.has(n))
      return `${t}.${n}`;
    const r = e[n], s = Qt(r, `${t}.${n}`, a);
    if (s) return s;
  }
  return null;
}
const Kn = Object.freeze([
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
function zn(e) {
  for (const t of Kn)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Le(e, t) {
  return o().trim().min(e).max(t).superRefine((a, n) => {
    const r = zn(a);
    r && n.addIssue({
      code: Q.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const Jt = o().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), jn = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], io = v(jn), qn = g({
  id: Jt,
  label: Le(1, 48),
  layer: p().int().min(0).max(5).optional()
}).strict(), Wn = g({
  from: Jt,
  to: Jt,
  label: Le(0, 32).optional()
}).strict(), Yn = b(p().finite().min(-1e6).max(1e6)).min(1).max(6), Xn = g({
  templateId: io,
  title: Le(1, 120).default("公式与架构推导"),
  subtitle: Le(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: b(Le(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: b(Le(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: b(qn).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: b(Wn).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: b(Yn).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: Gn.default("#38BDF8"),
  durationSec: p().finite().min(0.5).max(30).default(4),
  preferManim: A().optional()
}).strict(), Ue = En().superRefine((e, t) => {
  const a = Qt(e);
  a && t.addIssue({
    code: Q.custom,
    message: `Forbidden prototype pollution key at ${a}`
  });
}).pipe(Xn), Oc = g({
  available: A(),
  healthy: A(),
  version: o().max(120).nullable(),
  binaryPath: o().max(512).nullable(),
  reason: o().max(400),
  checkedAt: o().min(1).max(64)
}).strict();
function ht(e) {
  return Object.freeze(Ue.parse(e));
}
const Qn = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: ht({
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
    sceneSchema: Ue
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: ht({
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
    sceneSchema: Ue
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: ht({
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
    sceneSchema: Ue
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: ht({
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
    sceneSchema: Ue
  })
]), Jn = new Map(
  Qn.map((e) => [e.id, e])
);
function Pc(e) {
  const t = io.parse(e), a = Jn.get(t);
  if (!a)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return a;
}
const ze = 1e-6, st = Number.MAX_SAFE_INTEGER, j = g({
  value: p().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: p().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(ze, {
    message: `RationalTime.rate must be >= ${ze}`
  }).max(st, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), ne = g({
  startTime: j,
  duration: j.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), ei = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function je(e) {
  return e < 0n ? -e : e;
}
function so(e, t) {
  let a = je(e), n = je(t);
  for (; n !== 0n; ) {
    const r = a % n;
    a = n, n = r;
  }
  return a === 0n ? 1n : a;
}
function ti(e, t) {
  return e === 0n || t === 0n ? 0n : je(e / so(e, t) * t);
}
function qe(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = t < 0n ? -1n : 1n, n = e * a, r = je(t), s = so(n, r);
  return { num: n / s, den: r / s };
}
function re(e) {
  if (!Number.isFinite(e) || e < ze || e > st)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${ze}, ${st}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of ei)
    if (Math.abs(e - l.approx) < 1e-6)
      return qe(l.num, l.den);
  const t = e.toString().toLowerCase(), [a = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", d = ""] = a.split("."), i = BigInt(s + d);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const c = r - d.length;
  return c >= 0 ? { num: i * 10n ** BigInt(c), den: 1n } : qe(i, 10n ** BigInt(-c));
}
function Be(e, t) {
  const a = Number(e);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return a;
}
function he(e) {
  j.parse(e);
  const t = re(e.rate);
  return qe(BigInt(e.value) * t.den, t.num);
}
function M(e, t) {
  return j.parse({ value: e, rate: t });
}
function L(e, t) {
  return ne.parse({ startTime: e, duration: t });
}
function la(e, t, a) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return a === "floor" ? e < 0n ? n - 1n : n : a === "ceil" ? e > 0n ? n + 1n : n : je(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function ro(e, t, a = "nearest") {
  j.parse(e);
  const n = re(t), r = re(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, d = n.den * r.num, i = la(s, d, a);
  return {
    value: Be(i, "rescaleRationalTime"),
    rate: t
  };
}
function ai(e, t) {
  const a = he(e), n = he(t), r = a.num * n.den, s = n.num * a.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function co(e, t, a, n) {
  j.parse(e), j.parse(t);
  const r = re(e.rate), s = re(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const m = BigInt(e.value) + a * BigInt(t.value), f = {
      value: Be(m, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? f : ro(f, n, "nearest");
  }
  const d = he(e), i = he(t), c = qe(
    d.num * i.den + a * i.num * d.den,
    d.den * i.den
  );
  if (n !== void 0) {
    const m = re(n), f = c.num * m.num, _ = c.den * m.den, T = la(f, _, "nearest");
    return {
      value: Be(T, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = ti(r.num, s.num), u = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(u) && c.num * l % c.den === 0n) {
    const m = c.num * l / c.den;
    return {
      value: Be(m, "combineRationalTimes(commonRate)"),
      rate: u
    };
  }
  const I = Number(c.den);
  if (Number.isSafeInteger(I) && I > 0)
    return {
      value: Be(c.num, "combineRationalTimes(exactDen)"),
      rate: I
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${c.den.toString()}`
  );
}
function ma(e, t, a) {
  return co(e, t, 1n, a);
}
function $c(e, t, a) {
  return co(e, t, -1n, a);
}
function We(e) {
  const t = he(e);
  return Number(t.num) / Number(t.den);
}
function ge(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const a = re(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, u = 10n ** BigInt(l), I = BigInt(i.replace(".", "")) * s;
    return qe(I, u);
  })(), r = la(n.num * a.num, n.den * a.den, "nearest");
  return {
    value: Be(r, "secondsToRationalTime"),
    rate: t
  };
}
function At(e) {
  return ne.parse(e), ma(e.startTime, e.duration);
}
function Da(e, t) {
  return qe(e.num * t.den + t.num * e.den, e.den * t.den);
}
function Fa(e, t) {
  const a = e.num * t.den, n = t.num * e.den;
  return a < n ? -1 : a > n ? 1 : 0;
}
function ua(e, t) {
  if (ne.parse(e), ne.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const a = he(e.startTime), n = Da(a, he(e.duration)), r = he(t.startTime), s = Da(r, he(t.duration));
  return Fa(a, s) < 0 && Fa(r, n) < 0;
}
function gt(e) {
  return e.toString().padStart(2, "0");
}
function wc(e) {
  j.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), a = e.value < 0, n = je(BigInt(e.value)), r = n % t, s = n / t, d = s % 60n, i = s / 60n, c = i % 60n, l = i / 60n;
  return `${a ? "-" : ""}${gt(l)}:${gt(c)}:${gt(d)}:${gt(r)}`;
}
const oi = [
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
], lo = v(oi), ni = v([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), ii = g({
  smoothness: p().finite().min(0).max(1).optional(),
  strength: p().finite().min(0).max(1).optional(),
  squaresX: p().int().min(2).max(64).optional(),
  squaresY: p().int().min(2).max(64).optional(),
  colorHex: o().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), La = g({
  id: o().trim().min(1),
  presetId: lo,
  durationSec: p().finite().gt(0).max(30),
  durationFrames: p().int().positive().max(1800).optional(),
  easing: ni.default("easeInOut"),
  params: ii.optional()
}).strict(), pa = Object.freeze([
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
]), si = new Map(pa.map((e) => [e.presetId, e]));
function Dc() {
  return pa;
}
function Fc(e) {
  return si.get(e) ?? pa[0];
}
const lt = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), mo = v([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), ri = v([
  "candidate",
  "active",
  "rejected",
  "archived"
]), di = v([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), uo = g({
  uri: o().min(1),
  kind: v(["video", "audio", "image", "generated", "missing"]),
  availableRange: ne.optional(),
  mimeType: o().min(1).optional(),
  metadata: G(o(), Ie()).optional()
}), ci = g({
  id: o().min(1),
  clipId: o().min(1),
  batchId: o().min(1).optional(),
  variantId: o().min(1).optional(),
  providerId: lt,
  label: o().min(1),
  status: ri,
  mediaRef: uo,
  prompt: o().optional(),
  seed: p().int().optional(),
  score: p().min(0).max(1).optional(),
  createdAt: o().min(1)
}), po = g({
  id: o().min(1).default("beat_0"),
  time: j,
  strength: p().finite().min(0).max(1),
  barIndex: p().int().nonnegative().default(0),
  beatIndex: p().int().nonnegative().default(0),
  isDownbeat: A(),
  bpmEstimate: p().finite().positive().optional()
}), li = g({
  id: o().min(1),
  range: ne,
  text: o().min(1),
  speaker: o().min(1).optional(),
  style: g({
    position: v(["bottom", "top", "center"]).default("bottom"),
    color: o().default("#FFFFFF"),
    fontSize: p().positive().default(24)
  }).optional()
}), fo = g({
  id: o().min(1),
  name: o().min(1),
  kind: di,
  time: j,
  duration: j.optional(),
  color: o().optional(),
  note: o().optional(),
  beat: po.optional()
}), mi = g({
  id: o().min(1),
  name: o().min(1),
  sourceRange: ne,
  timelineStart: j,
  mediaRef: uo,
  activeTakeId: o().min(1).nullable().optional(),
  takes: b(ci).default([]),
  nodeGraphId: o().min(1).nullable().optional(),
  markers: b(fo).default([]),
  subtitleCues: b(li).default([]),
  beatMarkers: b(po).default([]),
  transitionIn: La.optional(),
  transitionOut: La.optional(),
  motion3D: Ln.optional(),
  mathExplainer: Ue.optional(),
  postprocessing: $t.optional(),
  enabled: A().default(!0),
  metadata: G(o(), Ie()).optional()
}), ho = g({
  id: o().min(1),
  name: o().min(1),
  kind: mo,
  clips: b(mi).default([]),
  markers: b(fo).default([]),
  muted: A().default(!1),
  solo: A().default(!1),
  locked: A().default(!1),
  metadata: G(o(), Ie()).optional()
}), ui = v([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), pi = v([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), fi = g({
  id: o().min(1),
  batchId: o().min(1),
  providerId: lt,
  modelName: o().min(1),
  status: ui,
  seed: p().int().optional(),
  costEstimateUsd: p().nonnegative().optional(),
  latencyMs: p().nonnegative().optional(),
  assetUri: o().min(1).optional(),
  thumbnailUri: o().min(1).optional(),
  error: o().optional(),
  createdAt: o().min(1),
  completedAt: o().min(1).optional()
}), Lc = g({
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  fps: p().positive().default(24),
  seed: p().int().optional(),
  referenceImageUri: o().min(1).optional(),
  providerOptions: G(o(), Ie()).optional()
}), hi = g({
  id: o().min(1),
  projectId: o().min(1),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  providers: b(lt).min(1),
  variants: b(fi).default([]),
  status: pi,
  createdAt: o().min(1)
});
g({
  maxDurationSeconds: p().positive(),
  supportsImageToVideo: A(),
  supportsNegativePrompt: A(),
  supportsSeed: A(),
  maxConcurrentJobs: p().int().positive()
});
const B = p().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), Uc = v([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), go = v([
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
const gi = v([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), Ii = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, fa = g({
  id: o().min(1),
  displayName: o().min(1),
  tier: go,
  connectorId: o().min(1),
  externalVoiceId: o().min(1),
  referenceSampleUri: o().min(1).optional(),
  language: o().regex(
    Ii,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: p().finite().min(0.5).max(2),
  emotion: gi,
  pitchSemitones: p().finite().min(-6).max(6),
  locked: A()
}), _i = g({
  enabled: A(),
  dialogueTrackIds: b(o().min(1)),
  bgmTrackIds: b(o().min(1)),
  attenuationDb: p().finite().max(0),
  attackMs: p().finite().nonnegative(),
  releaseMs: p().finite().nonnegative(),
  thresholdDb: p().finite().max(0)
}), Io = _e([
  O(48e3),
  O(44100)
]), ha = g({
  sampleRateHz: Io,
  targetLufs: p().finite(),
  truePeakDbtp: p().finite().max(0),
  loudnessRangeLu: p().finite().positive(),
  ducking: _i
});
g({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  loudnessRangeLu: p().finite().nonnegative(),
  withinTolerance: A()
});
const Si = v([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Bc = g({
  word: o().min(1),
  startTime: j,
  endTime: j,
  confidence: p().finite().min(0).max(1)
}).superRefine((e, t) => {
  We(e.endTime) < We(e.startTime) && t.addIssue({
    code: Q.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), bi = g({
  tier: go,
  connectorId: o().min(1),
  measuredDriftMs: p().finite().nonnegative().optional()
}), _o = g({
  id: o().min(1),
  kind: Si,
  videoTrackId: o().min(1),
  videoClipId: o().min(1),
  audioTrackId: o().min(1),
  audioClipId: o().min(1),
  videoTime: j,
  audioTime: j,
  toleranceMs: p().finite().positive().default(42),
  provenance: bi.optional()
}), Zc = g({
  videoDurationMs: p().finite().nonnegative(),
  audioDurationMs: p().finite().nonnegative(),
  driftMs: p().finite().nonnegative(),
  fps: p().finite().positive(),
  sampleRateHz: Io,
  maxAllowedDriftMs: p().finite().positive(),
  withinOneFrame: A(),
  measuredAt: o().min(1).optional()
}), wt = v([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), vi = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], ki = /^clip:[A-Za-z0-9._:-]+$/, Ci = /^track:[VAST][1-9]\d*$/, mt = _e([
  v(vi),
  o().regex(
    Ci,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  o().regex(
    ki,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), yi = v([
  "working",
  "waiting_approval",
  "idle"
]), Ai = g({
  x: p().finite().min(0).max(1),
  y: p().finite().min(0).max(1)
}), Ti = g({
  botId: o().min(1),
  role: wt,
  displayNameZh: o().min(1),
  colorHex: o().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: yi,
  targetAnchor: mt,
  relativeOffset: Ai.optional(),
  actionBubbleZh: o().min(1),
  progressPct: p().finite().min(0).max(100).optional(),
  updatedAtIso: o().min(1),
  ttlMs: p().int().positive().default(8e3)
}), xi = g({
  id: o().min(1),
  botId: o().min(1),
  role: wt,
  targetAnchor: mt,
  summaryZh: o().min(1),
  timestampIso: o().min(1),
  proposalId: o().min(1).optional()
}), Re = Object.freeze({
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
}), Ei = v([
  "propose_only",
  "human_confirmed_apply"
]), Ri = g({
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
}), Ni = g({
  targetLufs: _e([O(-14), O(-16)]).optional(),
  duckingEnabled: A().optional(),
  duckingAttenuationDb: p().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: p().finite().min(0.5).max(2).optional()
}), Mi = v([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), Oi = g({
  action: Mi,
  trackId: o().min(1),
  clipId: o().min(1).optional(),
  payload: G(o(), Ie())
}), de = g({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mode: Ei,
  expectedRevision: B,
  gradeParams: Ri.optional(),
  audioMixParams: Ni.optional(),
  timelineEdits: b(Oi).optional(),
  summaryZh: o().min(1).optional(),
  targetAnchor: mt.optional()
}), Pi = v([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), $i = v([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), wi = g({
  hostMode: $i,
  orcaRuntimeDetected: A(),
  connectedBotNames: b(o()),
  boundProjectPath: o().nullable(),
  liveSyncPhase: Pi,
  lastSyncAtIso: o().min(1).optional(),
  errorMessage: o().optional()
}), Vc = "orca plugin install peterhiroshi-hub/orca-video-studio", So = v([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), Gc = g({
  status: So,
  orcaAppInstalled: A(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1)
}), Di = v([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), Fi = g({
  status: Di,
  repoFullName: o().min(1).optional(),
  branch: o().min(1).optional(),
  lastCommitSha: o().min(1).optional(),
  lastCommitSummary: o().optional(),
  pendingChangeSummary: b(o()).optional(),
  openPrUrl: o().min(1).optional(),
  authGuidanceText: o().optional(),
  managedByBot: A(),
  lastSyncedAtIso: o().min(1).optional()
}), Li = v([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Ui = v(["private", "public"]), Bi = g({
  action: Li,
  projectFilePath: o().min(1),
  repoFullName: o().min(1).optional(),
  visibility: Ui.optional(),
  branchName: o().min(1).optional(),
  commitMessage: o().min(1).optional(),
  prTitle: o().min(1).optional(),
  prBody: o().optional(),
  includeExports: A().default(!0)
}).strict(), Hc = [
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
], Zi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Kc(e) {
  const t = e.projectFilePath.trim(), a = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : Zi).map((i, c) => {
    const l = Re[i];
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
const Vi = v([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), bo = v([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Gi = /^[0-9a-fA-F]{64}$/, Hi = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, vo = g({
  id: o().min(1),
  kind: Vi,
  name: o().min(1),
  description: o(),
  canonicalTraitTokens: b(o().min(1)).default([]),
  referenceUris: b(o().min(1)).default([]),
  contentSha256: o().regex(
    Gi,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: b(
    o().regex(
      Hi,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: o().min(1).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: bo.optional(),
  metadata: G(o(), Ie()).optional()
}), Ki = v(["project", "track", "clip"]), zi = v(["strict", "guided"]), ko = g({
  id: o().min(1),
  assetId: o().min(1),
  scope: Ki,
  targetId: o().min(1).optional(),
  strength: zi,
  weight: p().finite().min(0).max(1),
  enabled: A()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: Q.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
v([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
v(["error", "warning"]);
const Ua = {
  project: 1,
  track: 2,
  clip: 3
}, ji = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function Fe(e, t) {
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
      d[i] = Fe(e[i], t);
    return Object.freeze(d);
  }
  if (e instanceof Map) {
    const d = /* @__PURE__ */ new Map();
    t.set(e, d);
    for (const [i, c] of e.entries())
      d.set(
        Fe(i, t),
        Fe(c, t)
      );
    return Object.freeze(d);
  }
  if (e instanceof Set) {
    const d = /* @__PURE__ */ new Set();
    t.set(e, d);
    for (const i of e.values())
      d.add(Fe(i, t));
    return Object.freeze(d);
  }
  const n = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, n);
  const r = e, s = Object.keys(r);
  for (let d = 0; d < s.length; d += 1) {
    const i = s[d], c = Fe(r[i], t);
    i === "__proto__" ? Object.defineProperty(n, i, {
      value: c,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[i] = c;
  }
  return Object.freeze(n);
}
function Vt(e) {
  return Fe(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function qi(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function zc(e, t, a = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const u of e)
    n.set(u.id, u);
  const r = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!qi(u, a))
      continue;
    const I = r.get(u.assetId);
    I ? I.push(u) : r.set(u.assetId, [u]);
  }
  const s = [...r.keys()].sort(
    (u, I) => u.localeCompare(I)
  ), d = [], i = [], c = [];
  for (const u of s) {
    const I = r.get(u) ?? [];
    if (I.length === 0)
      continue;
    let m = I[0], f = Ua[m.scope];
    const _ = [];
    for (let k = 1; k < I.length; k += 1) {
      const R = I[k], h = Ua[R.scope];
      h > f ? (m = R, f = h, _.length = 0) : h === f && (_.push(m), m = R);
    }
    _.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Multiple enabled '${m.scope}' locks target asset '${u}'; '${m.id}' overrides [${_.map((k) => k.id).join(", ")}].`
      })
    );
    const T = I.filter((k) => k.id !== m.id).map((k) => k.id), C = n.get(u) ?? null;
    if (!C)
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
    else if (ji.has(C.kind)) {
      if (C.referenceUris.filter(
        (R) => typeof R == "string" && R.trim().length > 0
      ).length === 0) {
        const R = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: m.strength === "strict" ? "error" : "warning",
          lockId: m.id,
          assetId: u,
          scope: m.scope,
          message: `Asset '${C.id}' (${C.kind}) has no valid referenceUris required by ${m.strength} ConsistencyLock '${m.id}'.`
        });
        R.severity === "error" ? i.push(R) : c.push(R);
      }
    } else if (C.kind === "brand_palette" && (!C.brandHexColors || C.brandHexColors.length === 0)) {
      const k = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Brand palette asset '${C.id}' has no brandHexColors defined for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      k.severity === "error" ? i.push(k) : c.push(k);
    } else if (C.kind === "lut_preset" && !C.lutId) {
      const k = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `LUT preset asset '${C.id}' is missing lutId for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      k.severity === "error" ? i.push(k) : c.push(k);
    }
    d.push(
      Object.freeze({
        assetId: u,
        lock: Vt(m),
        asset: C ? Vt(C) : null,
        effectiveScope: m.scope,
        overriddenLockIds: Object.freeze([...T])
      })
    );
  }
  const l = Object.freeze([...i, ...c]);
  return Object.freeze({
    target: Vt(a),
    effectiveLocks: Object.freeze(d),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(c),
    issues: l
  });
}
const Wi = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Yi = v([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), Xi = v(["16:9", "9:16", "1:1"]), Qi = _e([
  O(-14),
  O(-16)
]), Ji = v([
  "auto_progressive",
  "builtin_baseline_only"
]), es = g({
  shotIndex: p().int().nonnegative(),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  framing: bo,
  cameraMotion: Yi,
  visualSummary: o().min(1),
  voiceoverLine: o().optional(),
  onScreenText: o().optional(),
  cutOnBeat: A()
}), ts = g({
  id: o().min(1),
  sourceVideoUri: o().min(1),
  durationSec: p().finite().positive(),
  fps: p().finite().positive().min(ze).max(st),
  aspectRatio: Xi,
  estimatedBpm: p().finite().positive(),
  dominantPaletteHex: b(
    o().regex(
      Wi,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: o().min(1),
  shots: b(es)
}), as = g({
  breakdownId: o().min(1),
  targetBrandName: o().min(1),
  targetAssetIds: b(o().min(1)),
  targetVoiceProfileId: o().min(1),
  targetLufs: Qi,
  executionMode: Ji
}), tt = Rn([p(), p(), p()]), ga = g({
  lift: tt.default([0, 0, 0]),
  gamma: tt.default([1, 1, 1]),
  gain: tt.default([1, 1, 1]),
  exposure: p().min(-6).max(6).default(0),
  contrast: p().min(0).max(3).default(1),
  saturation: p().min(0).max(3).default(1),
  temperature: p().min(-100).max(100).default(0),
  tint: p().min(-100).max(100).default(0),
  highlights: p().min(-1).max(1).default(0),
  shadows: p().min(-1).max(1).default(0),
  lutIntensity: p().min(0).max(1).default(1)
}), Co = ga.parse({}), Ia = g({
  id: o().min(1),
  title: o().min(1),
  size: p().int().min(2).max(65),
  domainMin: tt.default([0, 0, 0]),
  domainMax: tt.default([1, 1, 1]),
  data: b(p().finite())
}).superRefine((e, t) => {
  const a = e.size * e.size * e.size * 3;
  e.data.length !== a && t.addIssue({
    code: Q.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${a}), received ${e.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const r = e.domainMin[n], s = e.domainMax[n];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: Q.custom,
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
const os = v([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), ns = g({
  x: p().finite(),
  y: p().finite()
}), $e = g({
  id: o().min(1),
  label: o().min(1),
  position: ns,
  enabled: A().default(!0)
}), is = $e.extend({
  kind: O("input"),
  params: g({
    sourceSlot: o().min(1).default("primary")
  })
}), ss = $e.extend({
  kind: O("color_grade"),
  params: ga
}), rs = $e.extend({
  kind: O("lut_3d"),
  params: g({
    lutId: o().min(1).nullable(),
    intensity: p().min(0).max(1).default(1)
  })
}), ds = $e.extend({
  kind: O("transform"),
  params: g({
    translateX: p().finite().default(0),
    translateY: p().finite().default(0),
    scaleX: p().finite().default(1),
    scaleY: p().finite().default(1),
    rotationDeg: p().finite().default(0),
    opacity: p().min(0).max(1).default(1)
  })
}), cs = $e.extend({
  kind: O("blend"),
  params: g({
    mode: os.default("normal"),
    opacity: p().min(0).max(1).default(1)
  })
}), ls = $e.extend({
  kind: O("blur"),
  params: g({
    radius: p().min(0).max(256).default(0),
    direction: v(["both", "horizontal", "vertical"]).default("both")
  })
}), ms = $e.extend({
  kind: O("output"),
  params: g({
    colorspace: v(["rec709", "srgb", "p3"]).default("rec709")
  })
}), us = Pe("kind", [
  is,
  ss,
  rs,
  ds,
  cs,
  ls,
  ms
]), ps = g({
  id: o().min(1),
  fromNodeId: o().min(1),
  fromPort: o().min(1).default("out"),
  toNodeId: o().min(1),
  toPort: o().min(1).default("in")
}), yo = g({
  id: o().min(1),
  name: o().min(1),
  nodes: b(us),
  edges: b(ps)
});
function _a(e, t, a = 2) {
  const n = [], r = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let d = 0; d < a; d++)
      for (let i = 0; i < a; i++)
        n.push(i / r, d / r, s / r);
  return Ia.parse({
    id: e,
    title: t,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const Ce = "1.0.0", ea = "1.0.0", J = "ovs.bridge.v1";
v([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const ce = v(["human-workbench", "orca-plugin"]), pe = v(["propose_only", "commit"]), Ao = g({
  anchorKind: O("committed_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: ne
}), To = g({
  anchorKind: O("committed_range"),
  trackId: o().min(1),
  timelineRange: ne
}), xo = g({
  anchorKind: O("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1)
});
Pe("anchorKind", [
  Ao,
  To,
  xo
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
const fs = Pe("anchorKind", [
  Ao,
  To
]), Ba = g({
  bridgeProtocolVersion: O(ea),
  coreSchemaVersion: O(Ce),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedProjectRevision: B,
  targetAnchor: fs,
  candidateRef: xo,
  reason: o().optional()
}), Sa = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function ta(e) {
  return e === "mock" ? "comfyui" : e;
}
const Eo = v([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), hs = v(["Video", "Audio", "Subtitle"]), gs = v([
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
const ba = g({
  anchorKind: O("saved_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: ne
}), Ro = g({
  anchorKind: O("saved_range"),
  trackId: o().min(1),
  timelineRange: ne
}), No = g({
  anchorKind: O("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1),
  trackId: o().min(1).optional(),
  clipId: o().min(1).optional()
}), Is = Pe("anchorKind", [
  ba,
  Ro,
  No
]), _s = g({
  entityKind: O("saved_clip"),
  clipId: o().min(1),
  trackId: o().min(1),
  name: o().min(1),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  sourceBatchId: o().min(1).nullable(),
  sourceTakeId: o().min(1).nullable(),
  model: Sa.nullable(),
  modelName: o().min(1).nullable().optional(),
  gradePreset: Eo,
  lutIntensity: p().min(0).max(1)
}), Ss = g({
  id: o().min(1),
  trackId: o().min(1),
  coreTrackId: o().min(1),
  name: o().min(1),
  kind: hs,
  clipIds: b(o().min(1)),
  clips: b(_s)
}), Mo = g({
  entityKind: O("candidate_take"),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1),
  providerId: lt,
  model: Sa,
  modelName: o().min(1).optional(),
  prompt: o().min(1),
  status: gs,
  durationSec: p().finite().positive(),
  score: p().min(0).max(1),
  latencyMs: p().nonnegative(),
  seed: p().int(),
  previewSummary: o().min(1),
  promotedClipId: o().min(1).nullable(),
  assetUri: o().min(1).optional()
}), bs = g({
  batchId: o().min(1),
  prompt: o().min(1),
  status: o().min(1),
  mode: v(["core-linked", "standalone"]),
  createdAt: p().int().nonnegative(),
  models: b(Sa),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  providers: b(lt),
  takes: b(Mo)
}), vs = g({
  mode: v(["core-linked", "standalone"]),
  workbenchUrl: o().min(1),
  reachable: A(),
  lastCheckedAt: p().int().nonnegative(),
  note: o()
}), ks = g({
  schemaVersion: O(J),
  coreSchemaVersion: O(Ce),
  projectId: o().min(1),
  projectEpoch: o().min(1),
  projectName: o().min(1),
  fps: p().finite().positive(),
  revision: B,
  activeGradePreset: Eo,
  bridge: vs,
  playhead: j,
  selectionAnchor: Is.nullable(),
  tracks: b(Ss),
  batches: b(bs),
  activeTakes: G(o(), o().nullable()),
  updatedAt: p().int().nonnegative()
}), Cs = Pe("anchorKind", [
  ba,
  Ro
]), Oo = g({
  schemaVersion: O(J),
  operation: v(["studio.promote_take", "ovs_promote_take"]),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedRevision: B,
  targetAnchor: Cs,
  candidateRef: No,
  reason: o().optional()
}), Po = g({
  schemaVersion: O(J).optional(),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1).optional(),
  targetTrackId: o().min(1).optional(),
  expectedRevision: B,
  expectedProjectId: o().min(1).optional(),
  clipName: o().min(1).optional(),
  actor: ce.optional(),
  applyMode: pe.optional(),
  reason: o().optional()
});
_e([
  Oo,
  Po
]);
g({
  schemaVersion: O(J),
  operation: v(["studio.update_grade", "ovs_update_grade"]),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedRevision: B,
  targetAnchor: ba,
  graphId: o().min(1),
  nodeId: o().min(1),
  gradeParams: ga.partial(),
  reason: o().optional()
});
const ys = g({
  schemaVersion: O(J),
  operation: v(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedRevision: B,
  assetReference: vo.optional(),
  lock: ko,
  reason: o().optional()
}), As = g({
  schemaVersion: O(J),
  operation: v(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedRevision: B,
  voiceProfile: fa,
  audioMixSpec: ha.optional(),
  reason: o().optional()
}), Ts = g({
  schemaVersion: O(J),
  operation: v(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedRevision: B,
  syncAnchor: _o,
  reason: o().optional()
});
g({
  schemaVersion: O(J),
  operation: v([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: ce.optional(),
  projectId: o().min(1).optional(),
  capability: o().min(1).optional()
});
const xs = g({
  schemaVersion: O(J),
  operation: v([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedRevision: B,
  connectorId: o().min(1).optional(),
  capability: o().min(1),
  toolName: o().min(1).optional(),
  args: G(o(), Ie()),
  reason: o().optional()
}), $o = g({
  schemaVersion: O(J),
  operation: v(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: ce,
  applyMode: pe,
  projectId: o().min(1),
  expectedRevision: B,
  patch: de,
  reason: o().optional()
}).strict(), wo = g({
  schemaVersion: O(J),
  operation: v(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: ce,
  applyMode: pe.default("propose_only"),
  projectId: o().min(1),
  expectedRevision: B,
  request: Bi,
  reason: o().optional()
}).strict();
_e([
  ys,
  As,
  Ts,
  xs,
  $o,
  wo
]);
function Za(e, t) {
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
function Es(e) {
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
function Va(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function Do(e) {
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
        (f) => !r.has(f.take.id) && f.take.batchId === s.id && (f.take.variantId === i.id || f.take.variantId === void 0 && f.take.id === i.id)
      ), l = c?.take.id ?? i.id;
      c && r.add(c.take.id);
      const u = c ? Va(c.take.status) : i.status === "succeeded" ? "ready" : "discarded", I = c && c.take.status === "active" ? c.clip.id : null, m = Mo.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: ta(i.providerId),
        modelName: i.modelName,
        prompt: c?.take.prompt ?? s.prompt,
        status: u,
        durationSec: s.durationSeconds,
        score: c?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: c?.take.seed ?? i.seed ?? 0,
        previewSummary: c?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: I,
        assetUri: c?.take.mediaRef.uri ?? i.assetUri
      });
      d.push(m), n.push({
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
    r.has(s.take.id) || n.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: Va(s.take.status),
      durationSec: We(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: n };
}
function Rs(e) {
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
        timelineRange: L(a.timelineStart, a.sourceRange.duration)
      };
    }
  }
  return null;
}
function Ns(e, t) {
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
function jc(e) {
  const t = {};
  for (const f of e.tracks)
    if (f.kind !== "take-candidates")
      for (const _ of f.clips)
        t[_.id] = _.activeTakeId ?? null;
  const a = Date.parse(e.updatedAt), n = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: r, companionTracks: s } = Es(e), { byBatch: d } = Do(e), i = e.selectedClipId ? e.tracks.flatMap((f) => f.clips).find((f) => f.id === e.selectedClipId) : void 0, { preset: c } = Za(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const f of e.generationBatches)
    for (const _ of f.variants)
      l.set(_.id, _.modelName);
  const u = s.map(
    ({ coreTrack: f, companionTrackId: _, companionKind: T }) => ({
      id: _,
      trackId: _,
      coreTrackId: f.id,
      name: f.name,
      kind: T,
      clipIds: f.clips.map((C) => C.id),
      clips: f.clips.map((C) => {
        const k = C.activeTakeId ? C.takes.find((x) => x.id === C.activeTakeId) : void 0, { preset: R, lutIntensity: h } = Za(
          e,
          C.nodeGraphId
        ), N = k ? ta(k.providerId) : null, y = k ? (k.variantId ? l.get(k.variantId) : void 0) ?? k.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: C.id,
          trackId: _,
          name: C.name,
          startSec: We(C.timelineStart),
          durationSec: We(C.sourceRange.duration),
          sourceBatchId: k?.batchId ?? null,
          sourceTakeId: C.activeTakeId ?? null,
          model: N,
          modelName: y,
          gradePreset: R,
          lutIntensity: h
        };
      })
    })
  ), I = e.generationBatches.map((f) => {
    const _ = Date.parse(f.createdAt), T = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, C = Array.from(
      new Set(f.providers.map(ta))
    );
    return {
      batchId: f.id,
      prompt: f.prompt,
      status: f.status,
      mode: "core-linked",
      createdAt: T,
      models: C,
      targetTrackId: f.targetTrackId ? r.get(f.targetTrackId) ?? f.targetTrackId : void 0,
      targetClipId: f.targetClipId,
      providers: f.providers,
      takes: d.get(f.id) ?? []
    };
  }), m = Rs(e);
  return ks.parse({
    schemaVersion: J,
    coreSchemaVersion: Ce,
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
    selectionAnchor: Ns(m, r),
    tracks: u,
    batches: I,
    activeTakes: t,
    updatedAt: n
  });
}
function Ga(e, t) {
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
function Ha(e, t, a, n) {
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
function qc(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const a = e;
  if ("schemaVersion" in a && a.schemaVersion !== void 0 && a.schemaVersion !== J)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const { entries: n } = Do(t);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const T = a.targetAnchor, C = typeof T == "object" && T !== null ? T.anchorKind : void 0;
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
    const R = Oo.safeParse(e);
    if (!R.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: R.error.issues.map((S) => S.message).join("; ")
      };
    const h = R.data;
    if (h.projectId !== t.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${t.id}", received "${h.projectId}"`
      };
    if (h.expectedRevision !== t.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${h.expectedRevision} does not match current project revision ${t.revision}`,
        currentRevision: t.revision
      };
    if (h.actor === "orca-plugin" && h.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const N = Ga(t, h.targetAnchor.trackId);
    if (!N)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${h.targetAnchor.trackId}" not found`
      };
    if (N.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${N.id}" is a take-candidates track, not saved timeline content`
      };
    let y;
    if (h.targetAnchor.anchorKind === "saved_clip") {
      const S = h.targetAnchor.clipId, w = N.clips.find((D) => D.id === S);
      if (!w)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${S}" not found on track "${N.id}"`
        };
      y = {
        anchorKind: "committed_clip",
        trackId: N.id,
        clipId: w.id,
        timelineRange: h.targetAnchor.timelineRange
      };
    } else
      y = {
        anchorKind: "committed_range",
        trackId: N.id,
        timelineRange: h.targetAnchor.timelineRange
      };
    const x = n.find(
      (S) => S.takeId === h.candidateRef.takeId && S.batchId === h.candidateRef.batchId && S.variantId === h.candidateRef.variantId
    ) ?? n.find(
      (S) => S.takeId === h.candidateRef.takeId && S.batchId === h.candidateRef.batchId
    ) ?? n.find((S) => S.takeId === h.candidateRef.takeId), P = Ha(
      x,
      h.candidateRef.batchId,
      h.candidateRef.variantId,
      h.candidateRef.takeId
    );
    return P.ok ? { ok: !0, proposal: Ba.parse({
      bridgeProtocolVersion: ea,
      coreSchemaVersion: Ce,
      actor: h.actor,
      applyMode: h.applyMode,
      projectId: h.projectId,
      expectedProjectRevision: h.expectedRevision,
      targetAnchor: y,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: h.candidateRef.batchId,
        variantId: P.variantId,
        takeId: h.candidateRef.takeId
      },
      reason: h.reason
    }), committed: !1 } : P;
  }
  const s = Po.safeParse(e);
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
  const l = Ga(t, d.targetTrackId);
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
  const u = (d.variantId ? n.find(
    (T) => T.takeId === d.takeId && T.batchId === d.batchId && T.variantId === d.variantId
  ) : void 0) ?? n.find((T) => T.takeId === d.takeId && T.batchId === d.batchId) ?? n.find((T) => T.takeId === d.takeId), I = Ha(
    u,
    d.batchId,
    d.variantId,
    d.takeId
  );
  if (!I.ok)
    return I;
  const m = (d.clipName ? l.clips.find((T) => T.name === d.clipName) : void 0) ?? (I.entry.ownerClipId ? l.clips.find((T) => T.id === I.entry.ownerClipId) : void 0) ?? (I.entry.batchTargetClipId ? l.clips.find((T) => T.id === I.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((T) => T.id === t.selectedClipId) : void 0) ?? l.clips[0], f = m ? {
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
          ge(
            I.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Ba.parse({
    bridgeProtocolVersion: ea,
    coreSchemaVersion: Ce,
    actor: i,
    applyMode: c,
    projectId: t.id,
    expectedProjectRevision: d.expectedRevision,
    targetAnchor: f,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: d.batchId,
      variantId: I.variantId,
      takeId: d.takeId
    },
    reason: d.reason
  }), committed: !1 };
}
function Ms(e, t, a, n, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== J)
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
function Wc(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const a = t;
  if (a.schemaVersion !== J)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const n = $o.safeParse(t);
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
function Yc(e, t) {
  return Ms(
    t,
    e,
    wo,
    "ovs_github_sync_action"
  );
}
const Os = v([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Ps = v([
  "manual_only",
  "authorized_bot_auto"
]), $s = v([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), ws = g({
  trackId: o().min(1),
  clipId: o().min(1),
  paramGroup: $s
}), Fo = g({
  avSyncAndBeatScore: p().finite().min(0).max(100),
  assetConsistencyScore: p().finite().min(0).max(100),
  broadcastAudioScore: p().finite().min(0).max(100),
  narrativeIntegrityScore: p().finite().min(0).max(100),
  weightedTotal: p().finite().min(0).max(100),
  hardViolations: b(o().min(1))
}), Ds = v([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), Nt = g({
  candidateId: o().min(1),
  origin: Ds,
  authorBotIds: b(o().min(1)).min(1),
  hasDestructiveDelete: A(),
  hasNarrativeRewrite: A().optional(),
  score: Fo,
  summaryZh: o().min(1),
  patchPayload: de
}), Dt = g({
  mode: Ps.default("manual_only"),
  allowedArbiterBotIds: b(o().min(1)).default([]),
  minOutcomeScore: p().finite().min(0).max(100).default(85),
  minLeadMargin: p().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: O(!0).default(!0),
  requireZeroHardViolations: O(!0).default(!0)
}), aa = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Fs = _e([
  O("human_manual"),
  o().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Lo = g({
  auditId: o().min(1),
  conflictId: o().min(1),
  resolvedBy: Fs,
  conflictingActors: b(o().min(1)),
  chosenCandidateId: o().min(1),
  scoreDeltaSummary: o().min(1),
  rationaleZh: o().min(1),
  preMergeSnapshotId: o().min(1),
  resolvedAtIso: o().min(1),
  appliedRevision: B.optional(),
  policySnapshot: Dt.optional()
}), Uo = g({
  snapshotId: o().min(1),
  conflictId: o().min(1),
  auditId: o().min(1),
  capturedAtIso: o().min(1),
  baseRevision: B,
  tracks: b(ho),
  nodeGraphs: b(yo),
  luts: b(Ia),
  audioMixSpec: ha.optional(),
  voiceProfiles: b(fa).optional(),
  pendingBotPatches: b(de),
  rolledBackProposals: b(de)
}), Ls = v([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Us = g({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mergedAtIso: o().min(1),
  reasonCode: O("CASCADING_CONFLICT")
}), He = g({
  conflictId: o().min(1),
  domains: b(Os).min(1),
  baseRevision: B,
  status: Ls,
  touchedKeys: b(ws),
  sourcePatches: b(de).min(1),
  candidates: b(Nt).min(1),
  recommendedCandidateId: o().min(1).nullable(),
  leadMargin: p().finite(),
  rationaleZh: o().min(1),
  failingQcItemsZh: b(o().min(1)).optional(),
  cascadingConflict: A().optional(),
  cascadingEvents: b(Us).optional(),
  createdAtIso: o().min(1),
  updatedAtIso: o().min(1),
  resolvedAuditId: o().min(1).optional()
}), Bs = new Uint32Array([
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
function oa(e) {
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
function me(e, t) {
  return e >>> t | e << 32 - t;
}
function Tt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), a = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, a, !1);
  let d = 1779033703, i = 3144134277, c = 1013904242, l = 2773480762, u = 1359893119, I = 2600822924, m = 528734635, f = 1541459225;
  const _ = new Uint32Array(64);
  for (let R = 0; R < n; R += 64) {
    for (let D = 0; D < 16; D += 1)
      _[D] = s.getUint32(R + D * 4, !1);
    for (let D = 16; D < 64; D += 1) {
      const F = me(_[D - 15], 7) ^ me(_[D - 15], 18) ^ _[D - 15] >>> 3, U = me(_[D - 2], 17) ^ me(_[D - 2], 19) ^ _[D - 2] >>> 10;
      _[D] = _[D - 16] + F + _[D - 7] + U >>> 0;
    }
    let h = d, N = i, y = c, x = l, P = u, E = I, S = m, w = f;
    for (let D = 0; D < 64; D += 1) {
      const F = me(P, 6) ^ me(P, 11) ^ me(P, 25), U = P & E ^ ~P & S, le = w + F + U + Bs[D] + _[D] >>> 0, Se = me(h, 2) ^ me(h, 13) ^ me(h, 22), be = h & N ^ h & y ^ N & y, we = Se + be >>> 0;
      w = S, S = E, E = P, P = x + le >>> 0, x = y, y = N, N = h, h = le + we >>> 0;
    }
    d = d + h >>> 0, i = i + N >>> 0, c = c + y >>> 0, l = l + x >>> 0, u = u + P >>> 0, I = I + E >>> 0, m = m + S >>> 0, f = f + w >>> 0;
  }
  const T = new Uint8Array(32), C = new DataView(T.buffer), k = [d, i, c, l, u, I, m, f];
  for (let R = 0; R < 8; R += 1)
    C.setUint32(R * 4, k[R], !1);
  return T;
}
function Bo(e) {
  let t = "";
  for (let a = 0; a < e.length; a += 1)
    t += e[a].toString(16).padStart(2, "0");
  return t;
}
function ie(e) {
  return Bo(Tt(oa(e)));
}
function Zs(e, t) {
  let n = oa(e);
  n.length > 64 && (n = Tt(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), d = new Uint8Array(64);
  for (let I = 0; I < 64; I += 1)
    s[I] = r[I] ^ 54, d[I] = r[I] ^ 92;
  const i = oa(t), c = new Uint8Array(64 + i.length);
  c.set(s, 0), c.set(i, 64);
  const l = Tt(c), u = new Uint8Array(64 + l.length);
  return u.set(d, 0), u.set(l, 64), Bo(Tt(u));
}
function Mt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : Mt(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${Mt(t[n])}`).join(",")}}`;
}
const Xe = v([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), Vs = v([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), Gs = v([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), Hs = v([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), Ks = g({
  optionId: o().min(1),
  labelZh: o().min(1),
  recommended: A().optional(),
  actionType: Hs,
  payload: G(o(), Ie()).optional()
}), te = g({
  decisionId: o().min(1),
  triggerKind: Gs,
  pausedNodeId: o().min(1),
  contextSummaryZh: o().min(1),
  questionZh: o().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: b(Ks).min(1),
  allowFreeformReply: A(),
  orcaNativeNeedsYouSync: A(),
  planId: o().min(1).optional(),
  conflictId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}), zs = v(["daily", "weekly", "monthly"]), js = g({
  runCostCapUsd: p().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: p().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: p().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: zs.default("monthly"),
  maxRetriesPerStep: p().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: O(!0).default(!0)
}).strict(), ye = js.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: Q.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: Q.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), ut = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), qs = v([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), ke = g({
  stepId: o().min(1),
  labelZh: o().min(1),
  targetClipIds: b(o().min(1)),
  routeTier: Vs,
  providerId: o().min(1),
  cacheHit: A(),
  inputFingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: p().finite().min(0),
  estimatedDurationSec: p().finite().min(0),
  reversible: A(),
  enabledByUser: A(),
  priceUnknown: A().optional(),
  offlineUnavailable: A().optional(),
  unitPriceLabelZh: o().min(1).optional(),
  assetLockIds: b(o().min(1)).optional(),
  seedAnchor: p().int().optional()
}), at = g({
  planId: o().min(1),
  projectPath: o().min(1),
  baseRevision: B,
  permissionMode: Xe,
  steps: b(ke),
  totalEstimatedCostUsd: p().finite().min(0),
  savedByCacheAndLocalUsd: p().finite().min(0),
  projectSpentSoFarUsd: p().finite().min(0),
  requiresManualApproval: A(),
  pauseReason: qs.optional()
}), Zo = v([
  "human_manual",
  "auto_within_budget_cap"
]), Vo = g({
  entryId: o().min(1),
  planId: o().min(1),
  stepId: o().min(1),
  providerId: o().min(1),
  estimatedCostUsd: p().finite().min(0),
  actualCostUsd: p().finite().min(0).nullable(),
  approvedBy: Zo,
  createdAtIso: o().min(1)
}), Go = g({
  stepId: o().min(1),
  targetClipIds: b(o().min(1)),
  fingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: o().min(1),
  outputUri: o().min(1),
  assetLockIds: b(o().min(1)),
  seedAnchor: p().int().nullable(),
  savedBaselineCostUsd: p().finite().min(0),
  cachedAtIso: o().min(1)
}), Ho = g({
  tokenId: o().min(1),
  planId: o().min(1),
  projectId: o().min(1),
  baseRevision: B,
  approvedStepIds: b(o().min(1)),
  approvedStepLimits: G(o().min(1), p().finite().min(0)),
  maxApprovedCostUsd: p().finite().min(0),
  approvedBy: Zo,
  issuedAtIso: o().min(1),
  expiresAt: o().min(1),
  signature: o().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), Ws = 900 * 1e3, Ys = 5e3, Xs = 1e-12;
function Qs() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  }
  return ie(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const Js = Qs();
let Ka = 0;
const Ze = /* @__PURE__ */ new Map();
function Ko(e) {
  return Zs(
    Js,
    Mt(e)
  );
}
function er(e) {
  if (Ze.size >= Ys) {
    const t = Ze.keys().next().value;
    t !== void 0 && Ze.delete(t);
  }
  Ze.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function tr(e, t) {
  if (!e) return;
  const a = Ze.get(e);
  if (a)
    for (const [n, r] of a.activeRetryLeases.entries())
      r === t && a.activeRetryLeases.delete(n);
}
function na(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      na(t);
  else
    for (const t of Object.keys(e))
      na(e[t]);
  return e;
}
function Ne(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Me(e, t = "usd") {
  if (!Ne(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function V(e, t = "usd") {
  const a = Me(e, t);
  return Number(a.toFixed(6));
}
function ae(e, t) {
  return !Ne(e) || !Ne(t) ? !0 : e > t + Xs;
}
function ar(e) {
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
  return ie(Mt(n));
}
function rt(e) {
  const t = Me(e, "usd");
  return Math.round(t * 100) / 100;
}
function Ot(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const a of e) {
    const n = a.actualCostUsd ?? a.estimatedCostUsd;
    t += Me(n, `costLedger[${a.entryId}]`);
  }
  return V(t, "projectSpentUsd");
}
const or = v([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), zo = g({
  stepId: o().min(1),
  kind: or,
  labelZh: o().min(1),
  targetClipIds: b(o().min(1)).default([]),
  prompt: o().default(""),
  assetLockIds: b(o().min(1)).default([]),
  seedAnchor: p().int().nullable().optional(),
  clipDurationSec: p().finite().min(0).default(5),
  upstreamAudioHash: o().optional(),
  params: G(o(), Ie()).optional(),
  externalProviderId: o().min(1).optional(),
  externalUnitPriceUsd: p().finite().min(0).nullable().optional(),
  externalHealthy: A().optional(),
  baselinePaidCostUsd: p().finite().min(0).optional(),
  estimatedDurationSec: p().finite().min(0).optional(),
  reversible: A().optional(),
  enabledByUser: A().optional()
}), nr = g({
  planId: o().min(1).optional(),
  projectPath: o().min(1).default("project.ovs.json"),
  steps: b(zo).min(1),
  offlineMode: A().optional(),
  permissionMode: Xe.optional(),
  budgetGuard: ye.optional(),
  pausedNodeId: o().min(1).optional(),
  orcaNativeNeedsYouSync: A().optional(),
  timestampIso: o().min(1).optional()
}), ir = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function xt(e, t = {}) {
  const a = t.budgetGuard ?? ut, n = t.pausedNodeId ?? e.steps.find((f) => f.routeTier === "external_paid_hero" || !f.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((f) => f.priceUnknown), s = e.steps.some((f) => f.offlineUnavailable), d = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return te.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: n,
      contextSummaryZh: `检测到不可逆编辑步骤（涉及 ${e.steps.filter((f) => !f.reversible).length} 项操作），执行前需你确认以防误删。`,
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
    const f = rt(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = rt(
      Math.max(a.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return te.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: n,
      contextSummaryZh: `本次预估 $${e.totalEstimatedCostUsd.toFixed(2)}（项目累计 $${f.toFixed(2)}）超出上限（单次 $${a.runCostCapUsd.toFixed(2)} / 项目 $${a.projectCostCapUsd.toFixed(2)}），已自动切回“生成前先询问”并保留已完成步骤。`,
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
  const i = e.steps.filter((f) => f.cacheHit).length, c = e.steps.filter(
    (f) => f.routeTier === "local_zero_cost" && !f.cacheHit
  ).length, l = e.steps.filter(
    (f) => f.routeTier === "external_paid_hero" && f.enabledByUser
  ).length, u = [
    `共 ${e.steps.length} 步`,
    ...i > 0 ? [`缓存复用 ${i} 步 ($0.00)`] : [],
    ...c > 0 ? [`本地零成本 ${c} 步 ($0.00)`] : [],
    ...l > 0 ? [
      r ? `外部按量计费 ${l} 步（单价未知，禁止静默自动执行）` : s ? `外部精修 ${l} 步当前离线不可用` : `外部精修 ${l} 步预估 $${e.totalEstimatedCostUsd.toFixed(2)}`
    ] : [],
    ...e.savedByCacheAndLocalUsd > 0 ? [`本次已省 $${e.savedByCacheAndLocalUsd.toFixed(2)}`] : []
  ], I = s ? "全部降级本地 $0.00（推荐）" : r ? "确认按外部单价执行（推荐）" : `确认生成 $${e.totalEstimatedCostUsd.toFixed(2)}（推荐）`, m = s ? [
    {
      optionId: "opt_downgrade_local",
      labelZh: I,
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
      labelZh: I,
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
  return te.parse({
    decisionId: `needs_${e.planId}`,
    triggerKind: "pre_generation_cost_approval",
    pausedNodeId: n,
    contextSummaryZh: u.join(" · "),
    questionZh: s ? "当前处于离线模式，是否一键降级为本地 $0.00 通道继续？" : r ? "外部按量计费单价未知，确认继续执行或改走本地 $0.00 通道？" : `本次精修预计花费 $${e.totalEstimatedCostUsd.toFixed(2)}，确认开始生成吗？`,
    options: m,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    planId: e.planId,
    createdAtIso: d
  });
}
function sr(e, t) {
  const a = Date.now(), n = nr.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = ye.parse(
    n.budgetGuard ?? e.budgetGuard ?? ut
  ), d = Ot(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const S of c)
    l.set(S.fingerprintSha256, S);
  const u = Date.now(), I = [];
  let m = 0, f = 0;
  for (const S of n.steps) {
    const w = ar({
      normalizedPrompt: S.prompt,
      assetLockIds: S.assetLockIds,
      seedAnchor: S.seedAnchor ?? null,
      clipDurationSec: S.clipDurationSec,
      upstreamAudioHash: S.upstreamAudioHash,
      params: S.params
    }), D = l.get(w), F = S.reversible ?? S.kind !== "destructive_edit", U = S.enabledByUser ?? !0, le = S.estimatedDurationSec ?? Math.max(1, S.clipDurationSec * 0.6);
    if (D && S.kind !== "destructive_edit") {
      const Qe = D.savedBaselineCostUsd > 0 ? D.savedBaselineCostUsd : S.baselinePaidCostUsd ?? S.externalUnitPriceUsd ?? 0.35;
      f += Qe, I.push(
        ke.parse({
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
          enabledByUser: U,
          assetLockIds: S.assetLockIds.length > 0 ? S.assetLockIds : D.assetLockIds,
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : D.seedAnchor !== null ? { seedAnchor: D.seedAnchor } : {}
        })
      );
      continue;
    }
    if (ir.has(S.kind)) {
      const Qe = S.baselinePaidCostUsd ?? 0.15;
      f += Qe, I.push(
        ke.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: w,
          estimatedCostUsd: 0,
          estimatedDurationSec: le,
          reversible: F,
          enabledByUser: U,
          ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
        })
      );
      continue;
    }
    if (S.kind === "destructive_edit") {
      I.push(
        ke.parse({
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
          enabledByUser: U
        })
      );
      continue;
    }
    const Se = S.externalProviderId ?? "mcp.external.hero-video", be = !!n.offlineMode || S.externalHealthy === !1, we = !be && (S.externalUnitPriceUsd === void 0 || S.externalUnitPriceUsd === null), ft = be || we ? 0 : V(S.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    U && !be && (m = V(
      m + ft,
      "totalEstimatedCostUsd"
    )), I.push(
      ke.parse({
        stepId: S.stepId,
        labelZh: S.labelZh,
        targetClipIds: S.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: Se,
        cacheHit: !1,
        inputFingerprintSha256: w,
        estimatedCostUsd: ft,
        estimatedDurationSec: le,
        reversible: F,
        enabledByUser: U,
        ...we ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...be ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
        ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - u;
  m = V(
    m,
    "totalEstimatedCostUsd"
  ), f = rt(f);
  const T = I.some((S) => S.enabledByUser && !S.reversible), C = I.some(
    (S) => S.enabledByUser && !!S.priceUnknown
  ), k = I.some(
    (S) => S.enabledByUser && !!S.offlineUnavailable
  ), R = I.some(
    (S) => S.enabledByUser && S.routeTier === "external_paid_hero"
  ), h = ae(m, s.runCostCapUsd) || ae(
    d + m,
    s.projectCostCapUsd
  ) || ae(
    i + m,
    s.cycleCostCapUsd
  );
  let N = !1, y;
  T ? (N = !0, y = "DESTRUCTIVE_STEP") : h ? (N = !0, y = "BUDGET_CAP_EXCEEDED") : C || k ? (N = !0, y = "ASK_MODE_DEFAULT") : !R && m === 0 ? (N = !1, y = void 0) : r === "ask_before_generating" ? (N = !0, y = "ASK_MODE_DEFAULT") : (N = !1, y = void 0);
  const x = n.planId ?? `plan_${ie(`${e.id}:${e.revision}:${I.map((S) => S.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, P = at.parse({
    planId: x,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: I,
    totalEstimatedCostUsd: m,
    savedByCacheAndLocalUsd: f,
    projectSpentSoFarUsd: d,
    requiresManualApproval: N,
    ...y ? { pauseReason: y } : {}
  }), E = N ? xt(P, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: P,
    needsMeCard: E,
    elapsedMs: Date.now() - a,
    fingerprintDiffMs: _
  };
}
const rr = g({
  plan: at,
  action: v(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: G(
    o().min(1),
    g({
      enabledByUser: A().optional(),
      downgradeToLocal: A().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: p().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  replanSteps: b(zo).optional(),
  tokenTtlMs: p().int().min(1).max(36e5).optional(),
  timestampIso: o().min(1).optional()
});
function Xc(e, t) {
  const a = rr.parse(t), n = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== a.plan.baseRevision) {
    let S, w;
    if (a.replanSteps && a.replanSteps.length > 0) {
      const D = sr(e, {
        projectPath: a.plan.projectPath,
        steps: a.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      S = D.proposal, w = D.needsMeCard ?? xt(S, { createdAtIso: n });
    } else
      S = at.parse({
        ...a.plan,
        planId: `${a.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: Ot(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), w = xt(S, {
        createdAtIso: n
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
  const r = ye.parse(
    e.budgetGuard ?? ut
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
    s = ye.parse({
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
    const w = a.stepOverrides?.[S.stepId], D = a.action === "downgrade_local" || !!w?.downgradeToLocal, F = w?.enabledByUser ?? S.enabledByUser, U = Me(
      S.estimatedCostUsd,
      `step[${S.stepId}].estimatedCostUsd`
    );
    return D && S.routeTier === "external_paid_hero" ? (c += U, ke.parse({
      ...S,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: F
    })) : (F && S.routeTier === "external_paid_hero" && (i = V(i + U, "totalCost")), ke.parse({
      ...S,
      estimatedCostUsd: V(U, "stepEstimated"),
      enabledByUser: F
    }));
  });
  if (l.some((S) => S.enabledByUser && S.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const u = Ot(e.costLedger), I = V(
    Math.max(e.cycleSpentUsd ?? 0, u),
    "cycleSpentUsd"
  ), m = V(
    u + i,
    "projectedTotal"
  ), f = V(
    I + i,
    "projectedCycleTotal"
  );
  if (ae(i, d.runCostCapUsd) || ae(m, d.projectCostCapUsd) || ae(f, d.cycleCostCapUsd)) {
    const S = at.parse({
      ...a.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: rt(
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
      needsMeCard: xt(S, {
        budgetGuard: d,
        createdAtIso: n
      })
    };
  }
  const _ = at.parse({
    ...a.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: rt(
      a.plan.savedByCacheAndLocalUsd + c
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), T = _.steps.filter((S) => S.enabledByUser), C = T.map((S) => S.stepId), k = {};
  for (const S of T)
    k[S.stepId] = S.routeTier === "external_paid_hero" ? S.estimatedCostUsd : 0;
  Ka += 1;
  const R = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), h = a.tokenTtlMs ?? Ws, N = new Date(R + h).toISOString(), x = {
    tokenId: `apv_${ie(`${e.id}:${_.planId}:${_.baseRevision}:${C.join(",")}:${n}:${Ka}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: C,
    approvedStepLimits: k,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: N
  }, P = Ko(x), E = na(
    Ho.parse({
      ...x,
      signature: P
    })
  );
  return er(E), {
    ok: !0,
    approvedPlan: _,
    approvalToken: E,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function It(e, t, a, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${a}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: te.parse({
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
function dr(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const a = Ho.safeParse(e);
  if (!a.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = a.data, r = Ze.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...d } = n, i = Ko(d);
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
  const u = r.token.approvedStepLimits[t.stepId];
  if (u === void 0 || ae(t.stepEstimatedCostUsd, u))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(u ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (ae(
    t.runSpentSoFarUsd + t.stepEstimatedCostUsd,
    r.token.maxApprovedCostUsd
  ))
    return {
      valid: !1,
      reasonZh: `累计费用超出令牌总授权上限 $${r.token.maxApprovedCostUsd.toFixed(2)}`
    };
  if (r.consumedSteps.has(t.stepId)) {
    const I = r.activeRetryLeases.get(t.stepId);
    if (!t.retryLeaseId || I !== t.retryLeaseId)
      return {
        valid: !1,
        reasonZh: "审批令牌已被消费使用，禁止重放（ANTI_REPLAY）"
      };
  }
  return { valid: !0, record: r };
}
function cr(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), a = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = ye.safeParse(e.budgetGuard);
  if (!r.success)
    return It(
      a,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, d = ke.safeParse(e.step);
  if (!d.success)
    return It(
      a,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = d.data;
  if (!Ne(e.runSpentSoFarUsd) || !Ne(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Ne(e.cycleSpentSoFarUsd))
    return It(
      a,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return It(
      a,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const c = Xe.safeParse(
    e.permissionMode
  ), l = c.success ? c.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const u = dr(e.approvalToken, {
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
      needsMeCard: te.parse({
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
      needsMeCard: te.parse({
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
      needsMeCard: te.parse({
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
  const I = e.runSpentSoFarUsd + i.estimatedCostUsd, m = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (ae(I, s.runCostCapUsd) || ae(m, s.projectCostCapUsd) || ae(_, s.cycleCostCapUsd)) {
    const T = Math.ceil(
      Math.max(s.runCostCapUsd + 1, I + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${I.toFixed(2)}（项目累计 $${m.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: te.parse({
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
  return u.valid && u.record && (u.record.consumedSteps.add(i.stepId), e.retryLeaseId && u.record.activeRetryLeases.set(i.stepId, e.retryLeaseId)), {
    allowed: !0,
    approvedBy: u.valid ? u.record.token.approvedBy : "auto_within_budget_cap"
  };
}
async function Qc(e, t, a) {
  const n = a.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = ye.parse(
    e.budgetGuard ?? ut
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const d = Ot(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = [], l = [], u = [], I = [];
  let m = 0;
  const f = `lease_${ie(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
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
        const C = cr({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: m,
          projectSpentSoFarUsd: d,
          cycleSpentSoFarUsd: i,
          stepRetryCount: T,
          approvalToken: a.approvalToken,
          nowIso: n(),
          retryLeaseId: f
        });
        if (!C.allowed)
          return C.fallbackPermissionMode && (s = C.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: C.code,
            statusCode: C.statusCode,
            messageZh: C.messageZh,
            completedStepIds: c,
            skippedCachedStepIds: l,
            newLedgerEntries: u,
            newCacheEntries: I,
            nextPermissionMode: s,
            needsMeCard: C.needsMeCard,
            totalRunSpentUsd: V(m, "totalRunSpentUsd")
          };
        const k = await a.executeStep(_, T);
        if (k.ok) {
          const R = n(), h = k.actualCostUsd !== void 0 ? k.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Ne(h))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(h)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: I,
              nextPermissionMode: s,
              needsMeCard: te.parse({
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
              totalRunSpentUsd: V(m, "totalRunSpentUsd")
            };
          const N = _.routeTier === "external_paid_hero" ? V(h, "actualCostUsd") : 0, y = V(
            m + N,
            "runSpentUsd"
          ), x = V(
            d + y,
            "projectSpentUsd"
          );
          u.push(
            Vo.parse({
              entryId: `led_${ie(`${t.planId}:${_.stepId}:${R}:${u.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: N,
              approvedBy: C.approvedBy,
              createdAtIso: R
            })
          ), I.push(
            Go.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: k.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: N > 0 ? N : 0.35,
              cachedAtIso: R
            })
          ), c.push(_.stepId), m = y;
          const P = V(
            i + m,
            "cycleSpentUsd"
          );
          if (ae(m, r.runCostCapUsd) || ae(x, r.projectCostCapUsd) || ae(P, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const E = Math.ceil(
              Math.max(r.runCostCapUsd + 1, m + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${N.toFixed(2)} 使本次累计达 $${m.toFixed(2)}（项目累计 $${x.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: I,
              nextPermissionMode: s,
              needsMeCard: te.parse({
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
              totalRunSpentUsd: m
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
            newLedgerEntries: u,
            newCacheEntries: I,
            nextPermissionMode: s,
            needsMeCard: te.parse({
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
            totalRunSpentUsd: V(m, "totalRunSpentUsd")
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
      newCacheEntries: I,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: V(m, "totalRunSpentUsd")
    };
  } finally {
    tr(
      a.approvalToken?.tokenId,
      f
    );
  }
}
function lr(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function Gt(e, t, a, n) {
  const r = Me(t, `${e}.capUsd`), s = Me(a, `${e}.spentUsd`), d = Me(n, `${e}.reservedUsd`), i = V(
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
    tone: lr(l)
  });
}
function Jc(e) {
  const t = ye.parse(
    e.budgetGuard ?? ut
  ), a = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: Gt("run", t.runCostCapUsd, a, s),
    project: Gt(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: Gt("cycle", t.cycleCostCapUsd, r, s)
  });
}
const mr = g({
  schemaVersion: v(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: A().default(!0),
  includeMarkers: A().default(!0),
  prettyPrint: A().default(!0)
}), ur = g({
  version: v(["1.10", "1.11"]).default("1.10"),
  targetApp: v(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: v(["relative", "absolute"]).default("relative"),
  includeSubtitles: A().default(!0)
}), pr = g({
  container: v(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: v(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: v(["aac", "pcm_s16le"]).default("aac"),
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive(),
  bitrateKbps: p().int().positive().default(18e3),
  pixelFormat: v(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: o().min(1)
}), fr = v(["otio", "fcpxml", "local-render"]), hr = g({
  id: o().min(1),
  projectId: o().min(1),
  projectRevision: B,
  format: fr,
  range: ne.optional(),
  otio: mr.optional(),
  fcpxml: ur.optional(),
  localRender: pr.optional(),
  createdAt: o().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: Q.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: Q.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: Q.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), W = p().finite().int().nonnegative(), Ae = p().finite().int().positive(), gr = v(["select", "blade"]), Ir = v([
  "video",
  "take",
  "audio",
  "subtitle"
]);
g({
  activeTool: gr,
  snappingEnabled: A(),
  snapTolerancePx: p().finite().positive(),
  zoomPxPerSec: p().finite().positive(),
  playheadFrame: W,
  selectedClipIds: b(o().min(1)),
  hoveredBladeFrame: W.nullable(),
  activeSnapGuideFrame: W.nullable(),
  inlineEditingSubtitleId: o().min(1).nullable()
}).strict();
const _r = g({
  op: O("split_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  atFrame: W
}).strict(), Sr = g({
  op: O("move_clip"),
  clipId: o().min(1),
  targetTrackId: o().min(1),
  newStartFrame: W
}).strict(), br = g({
  op: O("trim_clip"),
  clipId: o().min(1),
  edge: v(["in", "out"]),
  newFrame: W
}).strict(), vr = g({
  op: O("ripple_delete_clip"),
  trackId: o().min(1),
  clipId: o().min(1)
}).strict(), kr = g({
  op: O("insert_clip"),
  trackId: o().min(1),
  mediaAssetId: o().min(1),
  atFrame: W,
  durationFrames: Ae,
  mode: v(["insert", "append"])
}).strict(), Cr = g({
  op: O("close_gaps"),
  trackId: o().min(1)
}).strict(), yr = g({
  op: O("snap_to_beats"),
  trackId: o().min(1),
  clipIds: b(o().min(1)).optional(),
  beatKind: v(["downbeat", "all"]).optional()
}).strict(), Ar = g({
  op: O("upsert_subtitle_cue"),
  cueId: o().min(1).optional(),
  startFrame: W,
  endFrame: Ae,
  text: o().trim().min(1)
}).strict(), Tr = g({
  op: O("toggle_track"),
  trackId: o().min(1),
  flag: v(["solo", "mute", "locked"]),
  value: A()
}).strict(), xr = Pe("op", [
  _r,
  Sr,
  br,
  vr,
  kr,
  Cr,
  yr,
  Ar,
  Tr
]), jo = xr.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: Q.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Er = g({
  clipId: o().min(1),
  label: o().min(1),
  mediaAssetId: o().min(1),
  startFrame: W,
  endFrame: Ae,
  sourceInFrame: W,
  sourceOutFrame: Ae
}).strict(), Rr = g({
  trackId: o().min(1),
  kind: Ir,
  name: o().min(1),
  solo: A(),
  mute: A(),
  locked: A(),
  clips: b(Er)
}).strict(), Nr = g({
  cueId: o().min(1),
  startFrame: W,
  endFrame: Ae,
  text: o().min(1)
}).strict(), Mr = g({
  frame: W,
  kind: v(["downbeat", "beat"]),
  strength: p().finite().min(0).max(1)
}).strict(), Or = g({
  mediaAssetId: o().min(1),
  label: o().min(1),
  kind: v(["video", "image", "audio"]),
  durationFrames: Ae
}).strict(), Pr = g({
  trackId: o().min(1),
  startFrame: W,
  endFrame: Ae
}).strict(), $r = g({
  projectPath: o().min(1).nullable(),
  revision: B,
  fps: p().finite().positive(),
  durationFrames: Ae,
  playheadFrame: W,
  selectedClipIds: b(o().min(1)),
  tracks: b(Rr),
  subtitles: b(Nr),
  beatMarkers: b(Mr),
  availableMedia: b(Or),
  gapsDetected: b(Pr)
}).strict();
g({
  projectPath: o().min(1).nullable().optional()
}).strict();
const wr = g({
  projectPath: o().min(1).optional(),
  expectedRevision: B,
  botId: o().min(1),
  role: wt,
  mode: O("propose_only"),
  targetAnchor: mt,
  actionBubbleZh: o().trim().min(1),
  operations: b(jo).min(1),
  nowIso: o().min(1).optional()
}).strict(), Dr = g({
  valid: A(),
  gapCount: W,
  overlapCount: W,
  outOfBoundsCount: W
}).strict(), qo = g({
  proposalId: o().min(1),
  expectedRevision: B,
  botId: o().min(1),
  role: wt,
  mode: O("propose_only"),
  targetAnchor: mt,
  actionBubbleZh: o().min(1),
  operations: b(jo).min(1),
  requiresNeedsMe: A(),
  needsMeDecisionId: o().min(1).optional(),
  appliedToMainTrack: O(!1),
  selfQc: Dr,
  createdAtIso: o().min(1)
}).strict(), Wo = v([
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
const va = v(["image", "video", "audio", "3d"]), Yo = v(["single", "multi_model"]), Xo = v([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), Qo = v([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
g({
  providerId: Wo,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: Xo,
  encryptedBlobBase64: o().min(1),
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: Qo
}).strict();
g({
  providerId: Wo,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: Xo,
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: Qo
}).strict();
const Jo = v([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), Fr = /^[a-z0-9-]+\/[a-z0-9._/-]+$/;
function Lr(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || !Fr.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const a of t)
    if (a.length === 0 || a === "." || a === ".." || a.startsWith(".") || a.endsWith("."))
      return !1;
  return !0;
}
const pt = o().refine(
  Lr,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), ka = v([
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
]), Ur = g({
  q: o().trim().max(256).optional(),
  modality: va.optional(),
  category: ka.optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: o().min(1).max(2048).optional(),
  includePricing: A().optional()
}).strict(), en = v(["fal_platform_api", "offline_preset_catalog"]), Br = g({
  endpointId: pt,
  displayName: o().trim().min(1).max(120),
  category: ka,
  modality: va,
  description: o(),
  status: o(),
  tags: b(o()),
  thumbnailUrl: o().url().optional(),
  modelUrl: o().url().optional(),
  licenseType: o().optional(),
  kind: o().optional(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  source: en
}).strict();
g({
  models: b(Br),
  nextCursor: o().nullable(),
  hasMore: A(),
  source: en,
  pricingAvailable: A(),
  notice: o().optional()
}).strict();
const Ft = g({
  modelId: pt,
  displayName: o().trim().min(1).max(120),
  modality: va,
  category: ka.optional(),
  isCustomEndpoint: A(),
  supportsImageToVideo: A(),
  estimatedUnitCostUsd: p().finite().min(0).max(100).nullable(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  typicalLatencySec: p().finite().positive().max(600),
  strengthTags: b(Jo).min(1)
}).strict(), Ca = g({
  localMotionGraphicAlwaysOn: O(!0).default(!0),
  preferMotionGraphicForGraphics: A().default(!0),
  enabledModelIds: b(pt).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: b(Ft).default([]),
  defaultDispatchMode: Yo.default("single"),
  maxConcurrentCompareModels: p().int().min(1).max(3).default(2)
}).strict(), tn = v([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), Zr = v([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), xe = g({
  shotId: o().min(1),
  shotSemanticClass: tn,
  chosenChannel: Zr,
  selectedModelIds: b(pt),
  estimatedCostUsd: p().finite().min(0),
  pricingUnknown: O(!0).optional(),
  rationaleZh: o().min(1)
}).strict(), Vr = v([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
g({
  jobId: o().min(1),
  endpointId: pt,
  requestId: o().min(1),
  status: Vr,
  queuePosition: p().int().min(0).optional(),
  statusUrl: o().min(1),
  responseUrl: o().min(1),
  cancelUrl: o().min(1),
  downloadedLocalPath: o().min(1).optional()
}).strict();
const ya = "alibaba/happy-wan/", Aa = v([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), Gr = v(["480p", "720p", "1080p"]), el = v(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), an = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), on = "1080p", ia = 5, Hr = 45;
function Ta(e) {
  return e.startsWith(ya);
}
function xa(e) {
  if (!Ta(e)) return;
  const t = e.slice(ya.length).replace(/^prime\//, ""), a = Aa.safeParse(t);
  return a.success ? a.data : void 0;
}
function Kr(e) {
  return Math.min(Hr, Math.max(2, e));
}
const zr = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, Lt = Object.freeze(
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
    ...Aa.options.map((e) => ({
      modelId: `${ya}${e}`,
      displayName: `HappyWan 4.0 · ${zr[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: ia * an[on],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      Ft.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
);
function jr(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const a = t?.trim().toLowerCase();
  return a === "generation" || a === "video" || a === "image" || a === "second" ? e : null;
}
function qr(e, {
  durationSec: t,
  actualDurationSec: a,
  resolution: n = on,
  catalogEntry: r
} = {}) {
  if (xa(e)) {
    const l = a ?? Kr(
      t === void 0 || Number.isNaN(t) ? ia : t
    ), u = an[n] * 100;
    return Math.round(l * u) / 100;
  }
  const s = r?.modelId === e ? r : Lt.find((l) => l.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const d = jr(s.unitPriceUsd, s.pricingUnit);
  if (d === null || s.pricingUnit?.trim().toLowerCase() !== "second") return d;
  const i = a ?? t ?? ia;
  if (!Number.isFinite(i) || i <= 0) return null;
  const c = d * i;
  return Number.isFinite(c) ? c : null;
}
function Wr(e) {
  const t = xa(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function tl(e) {
  const t = Ur.parse(e), a = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", d = Lt.map((c) => ({
    endpointId: c.modelId,
    displayName: c.displayName,
    category: Wr(c),
    modality: c.modality,
    description: "",
    status: "active",
    tags: [...c.strengthTags],
    ...c.estimatedUnitCostUsd !== null && !Ta(c.modelId) ? {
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
const Yr = Object.freeze(
  Ca.parse({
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
function Xr(e = [], t = Lt) {
  const a = /* @__PURE__ */ new Map();
  for (const n of t)
    a.set(n.modelId, n);
  for (const n of e)
    a.set(n.modelId, Ft.parse(n));
  return Array.from(a.values());
}
const Y = o().trim().min(1).max(160), ot = o().trim().min(1).max(200), _t = o().trim().min(1).max(2e3), Ve = p().int().min(0).max(10368e3), nt = p().finite().min(0).max(86400), Et = { startFrame: Ve.optional(), startSec: nt.optional() }, Ht = { durationFrames: Ve.min(1).optional(), durationSec: nt.gt(0).optional() }, St = { clipId: Y.optional(), trackId: Y.optional(), clipIndex: p().int().min(0).max(1e5).optional() }, Kt = _e([lo, O("cross_dissolve")]), za = G(Y, _e([p().finite().min(-1e5).max(1e5), A(), ot])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), nn = g({
  type: O("import_local_media"),
  filePath: o().min(1).max(4096),
  targetTrack: Y.optional(),
  ...Et,
  title: ot.optional()
}).strict(), Qr = nn.omit({ type: !0 }).extend({
  requestId: o().uuid(),
  fileName: o(),
  parentDir: o(),
  sizeBytes: p().int().nonnegative(),
  mediaKind: v(["video", "audio", "image"])
}).strict(), sn = Pe("type", [
  g({
    type: O("set_project_meta"),
    title: ot.optional(),
    fps: p().finite().min(12).max(120).optional(),
    width: p().int().min(256).max(7680).optional(),
    height: p().int().min(256).max(7680).optional()
  }).strict(),
  g({
    type: O("add_shot_clip"),
    trackId: Y.optional(),
    trackKind: mo.optional(),
    title: ot.optional(),
    label: ot.optional(),
    ...Et,
    ...Ht,
    prompt: _t.optional(),
    notes: _t.optional(),
    transitionIn: Kt.optional(),
    colorTag: Y.optional()
  }).strict(),
  nn,
  g({ type: O("trim_clip"), ...St, inFrame: Ve.optional(), outFrame: Ve.optional(), ...Ht }).strict(),
  g({ type: O("split_clip"), ...St, atFrame: Ve.optional(), atSec: nt.optional() }).strict(),
  g({ type: O("move_clip"), ...St, targetTrackId: Y.optional(), ...Et }).strict(),
  g({ type: O("delete_clip"), ...St }).strict(),
  g({
    type: O("upsert_subtitle"),
    subtitleId: Y.optional(),
    ...Et,
    endFrame: Ve.optional(),
    endSec: nt.optional(),
    text: _t,
    style: g({
      position: v(["bottom", "top", "center"]).optional(),
      color: o().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: p().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  g({
    type: O("update_color_grade"),
    exposure: p().min(-6).max(6).optional(),
    contrast: p().min(0).max(3).optional(),
    saturation: p().min(0).max(3).optional(),
    temperature: p().min(-100).max(100).optional(),
    warmth: p().finite().min(-100).max(100).optional(),
    lutPreset: Y.optional()
  }).strict(),
  g({
    type: O("set_transition"),
    clipId: Y.optional(),
    boundary: v(["in", "out"]).optional(),
    transitionType: Kt.optional(),
    typeName: Kt.optional(),
    ...Ht
  }).strict(),
  g({ type: O("apply_motion_graphic"), clipId: Y.optional(), preset: Y, params: za }).strict(),
  g({ type: O("apply_motion_3d"), clipId: Y.optional(), preset: Y, params: za }).strict(),
  g({
    type: O("propose_ai_generation"),
    prompt: _t,
    modelId: Y.optional(),
    modality: v(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: nt.gt(0).max(600).optional(),
    aspectRatio: o().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: Y.optional()
  }).strict()
]), Jr = b(sn).max(64), ed = g({
  batchKey: o().min(1),
  appliedCount: p().int().nonnegative(),
  skippedCount: p().int().nonnegative(),
  proposalCount: p().int().nonnegative(),
  summaryZh: o(),
  status: v(["applied", "proposed", "undone", "skipped"]),
  warnings: b(o()).optional(),
  pendingActions: Jr.optional(),
  pendingMediaAuthorizations: b(Qr).max(64).optional()
}).strict();
function td(e) {
  const t = [], a = [], n = (i) => {
    let c;
    try {
      c = JSON.parse(i.length <= 131072 ? i : "");
    } catch {
      a.push("动作块不是有效的 JSON。");
      return;
    }
    const l = c && typeof c == "object" && "actions" in c ? c.actions : c;
    if (!Array.isArray(l)) {
      a.push("动作块必须是 JSON 数组或包含 actions 数组的对象。");
      return;
    }
    let u = l.length > 64;
    l.slice(0, 64).forEach((I, m) => {
      const f = sn.safeParse(I);
      if (f.success)
        t.length < 64 ? t.push(f.data) : u = !0;
      else {
        const _ = f.error.issues[0];
        a.push(`第 ${m + 1} 项动作无效：${_?.path.join(".") || "动作"} ${_?.message ?? ""}`);
      }
    }), u && a.push("超出 64 项动作上限。");
  };
  let r, s = 0;
  const d = [];
  for (const i of e.matchAll(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)(?:\r?\n|$)/gm)) {
    const c = i[1], l = i[2].trim(), u = i.index + i[0].length;
    if (r) {
      if (l || c[0] !== r.marker[0] || c.length < r.marker.length) continue;
      r.isAction && (n(e.slice(r.bodyStart, i.index)), s = u), r = void 0;
    } else {
      const I = c[0] === "`" && l.toLowerCase() === "ovs-actions";
      r = { marker: c, isAction: I, bodyStart: u }, I && d.push(e.slice(s, i.index));
    }
  }
  return r?.isAction ? a.push("动作块未关闭。") : d.push(e.slice(s)), { displayText: d.join("").trim(), actions: t, warnings: a };
}
const Ut = v([
  "orca-plugin",
  "desktop-standalone"
]), ja = g({
  carrierMode: Ut,
  embedBotChat: A(),
  showPluginConfigSidebar: A(),
  canJumpToOrcaGroup: A()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: Q.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: Q.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function al(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? ja.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : ja.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const ad = v([
  "orca_real_bot",
  "builtin_local_perspective"
]), rn = v([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), od = g({
  hasVideoStudioMcp: A(),
  installedOvsSkills: b(o().min(1)),
  soulCapabilityTag: A(),
  explicitProjectBinding: A()
}).strict(), dn = g({
  name: o().min(1).optional(),
  on: o().min(1).optional(),
  serverTargetKind: v(["server", "client"]).optional()
}).strict(), cn = g({
  botId: o().min(1),
  displayName: o().min(1),
  displayNameZh: o().min(1).optional(),
  alias: o().min(1).optional(),
  mentionHandle: o().min(1).optional(),
  role: o().min(1).optional(),
  agent: o().min(1),
  origin: ad,
  linkState: rn,
  paused: A(),
  isDefaultLead: A(),
  specialtySummary: o().min(1),
  signals: od,
  hostLabel: o().min(1).optional(),
  isRemoteHost: A().optional(),
  server: dn.optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict(), nd = g({
  proposalId: o().min(1),
  titleZh: o().min(1),
  authorBotName: o().min(1),
  status: v(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: o().min(1)
}).strict(), ol = g({
  activeProjectPath: o().min(1).nullable(),
  editorOpen: A(),
  mcpServerStatus: v(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: o().min(1).nullable(),
  defaultResponderBotId: o().min(1).nullable(),
  discoveredBots: b(cn),
  defaultPermissionMode: Xe,
  defaultCostCapUsd: p().finite().min(0.1).max(100),
  recentProposals: b(nd)
}).strict(), id = g({
  command: o().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  available: A(),
  unavailableReasonZh: o().min(1).optional()
}).strict(), sd = g({
  skillId: o().min(1),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  triggerPromptZh: o().min(1)
}).strict(), rd = g({
  serverId: o().min(1),
  labelZh: o().min(1),
  status: v(["ready", "offline", "setup_required"]),
  toolCount: p().int().min(0)
}).strict(), dd = g({
  harnessId: o().min(1),
  supportsMultimodalFiles: A(),
  slashCommands: b(id),
  installedSkills: b(sd),
  mcpServers: b(rd),
  supportsThinkingStream: A(),
  supportsToolCallInspection: A(),
  supportsInterruptAndQueue: A(),
  supportsNativeSessionHandoff: A()
}).strict(), cd = v([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), ld = g({
  callId: o().min(1),
  toolName: o().min(1),
  argsPreview: o(),
  durationMs: p().finite().min(0),
  status: v(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: o()
}).strict(), md = g({
  workerId: o().min(1),
  labelZh: o().min(1),
  status: v(["running", "done", "blocked"]),
  targetAnchor: o().min(1).optional()
}).strict(), ud = g({
  artifactId: o().min(1),
  kind: v(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: o().min(1),
  uriOrPath: o().min(1)
}).strict(), pd = g({
  stepId: o().min(1),
  kind: v(["tool", "assistant_note", "status"]),
  label: o().min(1),
  toolName: o().min(1).optional(),
  state: v(["running", "completed", "failed", "info"]).optional(),
  detail: o().optional()
}).strict(), ln = g({
  turnId: o().min(1),
  state: cd,
  thinkingSummary: o().optional(),
  toolCalls: b(ld),
  workerLinks: b(md).optional(),
  artifactLinks: b(ud).optional(),
  orcaChatId: o().min(1).optional(),
  orcaChatEnvironment: o().min(1).optional(),
  activitySteps: b(pd).optional(),
  startedAtMs: p().int().min(0).optional(),
  completedAtMs: p().int().min(0).optional(),
  agentStatusDetail: o().min(1).optional(),
  actionExecution: ed.optional()
}).strict(), Ea = g({
  attachmentId: o().min(1),
  kind: v(["image", "video", "audio", "project", "file"]),
  filePath: o().min(1),
  displayName: o().min(1),
  mimeType: o().min(1).optional(),
  sizeBytes: p().int().min(0).optional()
}).strict();
function nl(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const mn = v([
  "user",
  "bot",
  "system"
]), fd = g({
  messageId: o().min(1),
  roomMessageId: o().uuid().optional(),
  senderType: mn,
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: b(Ea).optional(),
  slashCommand: o().min(1).optional(),
  mentions: b(o().min(1)),
  routedToBotIds: b(o().min(1)),
  sourceCarrier: Ut,
  turnTrace: ln.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1)
}).strict(), hd = v([
  "orca_linked_group",
  "local_builtin_studio"
]), gd = g({
  roomMode: hd,
  defaultResponderBotId: o().min(1).nullable(),
  linkedBotIds: b(o().min(1)),
  messages: b(fd),
  executedActionBatchKeys: b(o().min(1)).optional()
}).strict(), Id = Object.freeze([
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
function un(e) {
  for (const t of Id)
    if (t.test(e))
      return !0;
  return !1;
}
const _d = v([
  "orca_custom_editor",
  "desktop_app"
]), il = g({
  schemaVersion: O(1),
  activeProjectPath: o().min(1).nullable(),
  activeProjectRevision: B,
  carrier: _d,
  defaultResponderBotId: o().min(1).nullable(),
  linkedStudioBots: b(o().min(1)),
  permissionMode: Xe,
  pendingNeedsMeIds: b(o().min(1)),
  updatedAtIso: o().min(1)
}).strict().superRefine((e, t) => {
  const a = (n, r) => {
    typeof n == "string" && un(n) && t.addIssue({
      code: Q.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  a(e.activeProjectPath, ["activeProjectPath"]), a(e.defaultResponderBotId, ["defaultResponderBotId"]), a(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (n, r) => a(n, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (n, r) => a(n, ["pendingNeedsMeIds", r])
  );
}), sl = g({
  status: So,
  orcaAppInstalled: A(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1),
  discoveredBots: b(cn),
  linkedCount: p().int().min(0),
  capableUnboundCount: p().int().min(0),
  unrelatedHiddenCount: p().int().min(0),
  probeDurationMs: p().finite().min(0),
  groupBindingSignature: o().min(1).optional()
}).strict(), sa = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: Re["director-bot"].responsibilityZh,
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
    specialtySummary: Re["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: Re["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: Re["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function qa(e) {
  const t = e && sa.some((a) => a.botId === e) ? e : "director-bot";
  return sa.map((a) => ({
    ...a,
    isDefaultLead: a.botId === t,
    signals: {
      ...a.signals,
      installedOvsSkills: [...a.signals.installedOvsSkills]
    }
  }));
}
function rl(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Rt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const dl = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function cl(e = [], t = [], a) {
  const n = e.filter(Rt);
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
    defaultResponderBotId: a && sa.some((s) => s.botId === a) ? a : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function ll(e) {
  const { roomMode: t, orcaConnected: a } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && a && n > 0;
  return dd.parse({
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
function Sd(e) {
  const t = [], a = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = a.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function bd(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function ml(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const dt = (e) => e.replace(/./gu, (t) => {
  const a = t.toLowerCase();
  return a.length === t.length ? a : t;
}), pn = ["everyone", "all", "所有人", "全体"], Wa = new Set(pn);
function vd(e, t = []) {
  const a = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), n = dt(a), r = [...t, ...pn].sort((i, c) => c.length - i.length), s = /* @__PURE__ */ new Set();
  let d = -1;
  for (const { index: i } of a.matchAll(/@/g)) {
    const c = a[i - 1];
    if (i < d || i !== d && c && (!/[\s\p{P}]/u.test(c) || /[._%+-]/.test(c))) continue;
    const l = i + 1, u = r.find((m) => {
      if (!n.startsWith(m, l)) return !1;
      const f = a.slice(l + m.length);
      return !f || /^[\s\p{P}]/u.test(f) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(f);
    }), I = u ? a.slice(l, l + u.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(a.slice(l))?.[0];
    I && (s.add(I), d = l + I.length);
  }
  return [...s];
}
function kd(e) {
  const t = new Map(e.map((a) => [dt(a.botId), a]));
  for (const a of e)
    for (const n of [
      a.displayName,
      a.displayName.replace(/\s+/g, ""),
      a.displayNameZh,
      a.alias,
      a.mentionHandle,
      a.role
    ]) {
      const r = n && dt(n.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, a);
    }
  return t;
}
function ul(e, t, a) {
  const n = a.content.trim(), r = Sd(n), s = bd(n);
  if (n.length === 0 && (!a.attachments || a.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const d = t.filter((m) => m.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? d.length > 0 ? d : qa(e.defaultResponderBotId) : t, c = kd(i), l = a.explicitMentions && a.explicitMentions.length > 0 ? Array.from(
    new Set(
      a.explicitMentions.map((m) => m.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : vd(n, [...c.keys()]);
  if (l.length > 0) {
    const m = [], f = [], _ = [], T = [], C = l.some((k) => Wa.has(dt(k)));
    if (C && e.roomMode === "orca_linked_group") {
      const k = i.filter(Rt);
      m.push(...new Set(k.filter((R) => !R.paused).map(({ botId: R }) => R))), m.length || T.push(...new Set(k.map(({ botId: R }) => R)));
    }
    for (const k of l) {
      const R = dt(k);
      if (Wa.has(R)) continue;
      const h = c.get(R);
      if (!h) {
        f.push(k);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Rt(h)) {
          _.push(h.botId);
          continue;
        }
        if (h.paused) {
          if (C && m.length) continue;
          T.push(h.botId);
          continue;
        }
      } else if (h.paused) {
        T.push(h.botId);
        continue;
      }
      m.includes(h.botId) || m.push(h.botId);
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
    if (_.length > 0) {
      const k = _.map((R) => {
        const h = i.find((N) => N.botId === R);
        return h ? h.displayName : R;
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
    if (T.length > 0) {
      const k = T.map((R) => {
        const h = i.find((N) => N.botId === R);
        return h ? h.displayName : R;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: T,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${k.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
      };
    }
    return {
      ok: !0,
      statusCode: 200,
      roomMode: e.roomMode,
      mentions: m,
      routedToBotIds: m,
      // Explicitly preserve defaultResponderBotId unchanged!
      defaultResponderBotId: e.defaultResponderBotId,
      routingKind: "explicit_mention",
      isOfflineBuiltin: e.roomMode === "local_builtin_studio",
      ...s ? { slashCommand: s } : {},
      extractedFilePaths: r
    };
  }
  if (e.roomMode === "orca_linked_group") {
    const m = e.defaultResponderBotId;
    if (!m)
      return {
        ok: !1,
        statusCode: 409,
        code: "DEFAULT_LEAD_UNAVAILABLE",
        defaultResponderBotId: null,
        messageZh: "当前未指定默认负责人，消息未发送。请点击任意已绑定成员旁的皇冠图标设为「默认负责人」，或使用 @成员 直接点名。"
      };
    const f = i.find((_) => _.botId === m);
    return f ? f.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: m,
      messageZh: `默认负责人「${f.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : Rt(f) ? {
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
      defaultResponderBotId: m,
      messageZh: `默认负责人「${f.displayName}」尚未绑定，请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: m,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const u = i.filter((m) => m.origin === "builtin_local_perspective").length > 0 ? i.filter((m) => m.origin === "builtin_local_perspective") : qa(e.defaultResponderBotId), I = u.find((m) => m.botId === e.defaultResponderBotId) ?? u[0];
  return {
    ok: !0,
    statusCode: 200,
    roomMode: "local_builtin_studio",
    mentions: [],
    routedToBotIds: [I.botId],
    defaultResponderBotId: I.botId,
    routingKind: "offline_builtin",
    isOfflineBuiltin: !0,
    ...s ? { slashCommand: s } : {},
    extractedFilePaths: r
  };
}
const et = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: et.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: et.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: et.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: et.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: et.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
g({
  messageId: o().min(1).optional(),
  senderType: mn.default("bot"),
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: b(Ea).optional(),
  mentions: b(o().min(1)).default([]),
  routedToBotIds: b(o().min(1)).default([]),
  sourceCarrier: Ut.default("orca-plugin"),
  turnTrace: ln.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}).strict();
g({
  content: o(),
  senderId: o().min(1).default("creator-local"),
  senderName: o().min(1).default("创作者"),
  explicitMentions: b(o().min(1)).optional(),
  attachments: b(Ea).optional(),
  sourceCarrier: Ut.default("desktop-standalone"),
  createdAtIso: o().min(1).optional()
}).strict();
const Ra = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, bt = "bot-group-member-", Cd = o().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === bt.length + 36 && e.slice(0, bt.length).toLowerCase() === bt && Ra.test(e.slice(bt.length)), "Invalid Orca group member session ID"), fn = G(o().min(1), Cd), yd = g({
  groupId: o().min(1),
  groupTitle: o().min(1),
  nativeGroupId: o().min(1).optional(),
  hostScope: o().min(1),
  serverOn: o().min(1).optional(),
  memberChatIdByBotId: fn
}).strict();
g({
  schemaVersion: O(1).default(1),
  linkedBotIds: b(o().min(1)).default([]),
  projectBindings: G(o().min(1), b(o().min(1))).default({}),
  defaultResponderByProject: G(o().min(1), o().min(1)).default({}),
  groupLabelByProject: G(o().min(1), o().min(1)).default({}),
  groupBindingByProject: G(o().min(1), yd).optional(),
  memberChatIdByBotId: fn.optional(),
  displayNameByBotId: G(o().min(1), o().min(1)).default({}),
  updatedAtIso: o().min(1).optional()
}).passthrough();
const Ya = "you are responding in the shared group", zt = "original human instruction", jt = "Original human instruction (room message ", qt = "<quoted_room_history>", Wt = "</quoted_room_history", Ad = 48e3, Yt = "[OVS-Turn:";
function Td(e) {
  return xd(e) !== void 0;
}
function xd(e) {
  if (e.startsWith(Yt))
    for (let t = Yt.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(Yt.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function Ed(e) {
  const t = [];
  let a = 0, n = 0, r = -1, s = !1, d = 0;
  for (; d < e.length; ) {
    const i = e.indexOf("<", d);
    if (i < 0) break;
    if (e.slice(i, i + qt.length).toLowerCase() === qt) {
      d = i + qt.length, a === 0 && (t.push(e.slice(n, i)), r = d), a++;
      continue;
    }
    if (d = i + 1, e.slice(i, i + Wt.length).toLowerCase() !== Wt) continue;
    let c = i + Wt.length;
    for (; c < e.length && e[c].trim() === ""; ) c++;
    e[c] === ">" && (d = c + 1, a === 0 ? t.push(e.slice(n, i)) : (a--, a === 0 && (s = !0, t.push(`
`))), a === 0 && (r = -1, n = d));
  }
  return a === 0 && t.push(e.slice(n)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function Rd(e) {
  let t = 0;
  for (const a of e.split(`
`)) {
    const n = a.trimStart();
    if (n.slice(0, zt.length).toLowerCase() === zt) {
      const r = n.slice(zt.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, d;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), c = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = c[2], u = i < 0 ? "" : r.slice(i + 1).trimStart();
        c.length === 3 && c[0]?.toLowerCase() === "room" && c[1]?.toLowerCase() === "message" && l?.length === 36 && Ra.test(l) && u.startsWith(":") && (s = r.length - u.length, d = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + a.length - r.length + s + 1, roomMessageId: d };
    }
    t += a.length + 1;
  }
}
function Nd(e) {
  if (e.length > Ad) return null;
  const t = e.trim(), { visible: a, unfinishedAt: n, hadClosedQuote: r } = Ed(t);
  if (n >= 0) return null;
  const s = t.slice(0, Ya.length).toLowerCase() === Ya;
  if (s || r) {
    const d = Rd(a);
    return d ? {
      content: a.slice(d.offset).trim(),
      ...d.roomMessageId ? { roomMessageId: d.roomMessageId } : {}
    } : s ? null : { content: a.trim() };
  }
  if (e.startsWith(jt)) {
    const d = jt.length + 36, i = e.slice(jt.length, d);
    if (e.startsWith("):", d) && Ra.test(i))
      return { content: e.slice(d + 2).trim(), roomMessageId: i.toLowerCase() };
  }
  return { content: e };
}
function Md(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const a = Nd(t);
  if (!a || Td(a.content.trimStart())) return null;
  const n = e === "assistant" ? td(a.content) : void 0, r = (n?.displayText ?? a.content).trim();
  return r === "NO_REPLY" || !r && !n?.actions.length && !n?.warnings.length ? null : { content: r, roomMessageId: a.roomMessageId, actions: n?.actions ?? [], warnings: n?.warnings ?? [] };
}
function pl(e, t) {
  const a = Md(e, t);
  return a?.content ? { content: a.content, ...a.roomMessageId ? { roomMessageId: a.roomMessageId } : {} } : null;
}
function fl(e, t, a) {
  const n = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, n(t).toLowerCase(), n(a)]);
}
const Od = g({
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive().min(ze).max(st),
  sampleRate: p().int().positive().default(48e3),
  colorSpace: v(["rec709", "srgb", "p3"]).default("rec709")
}), Te = g({
  schemaVersion: O(Ce),
  id: o().min(1),
  name: o().min(1),
  revision: B,
  settings: Od,
  tracks: b(ho),
  nodeGraphs: b(yo),
  luts: b(Ia),
  generationBatches: b(hi),
  exportManifests: b(hr),
  playhead: j,
  selectedClipId: o().min(1).nullable().optional(),
  createdAt: o().min(1),
  updatedAt: o().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: b(vo).optional(),
  consistencyLocks: b(ko).optional(),
  voiceProfiles: b(fa).optional(),
  audioMixSpec: ha.optional(),
  avSyncAnchors: b(_o).optional(),
  referenceBreakdown: ts.optional(),
  brandReplicationBrief: as.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: b(Ti).optional(),
  botActions: b(xi).optional(),
  pendingBotPatches: b(de).optional(),
  orcaConnection: wi.optional(),
  githubBinding: Fi.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: Dt.optional(),
  conflictSessions: b(He).optional(),
  conflictAuditLog: b(Lo).optional(),
  conflictSnapshots: b(Uo).optional(),
  rolledBackAuditIds: b(o().min(1)).optional(),
  permissionMode: Xe.optional(),
  budgetGuard: ye.optional(),
  costLedger: b(Vo).optional(),
  stepFingerprintCache: b(Go).optional(),
  pendingNeedsMeCards: b(te).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: b(qo).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Ca.optional(),
  cycleSpentUsd: p().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: b(o().min(1)).optional(),
  defaultResponderBotId: o().min(1).nullable().optional(),
  collaborationRoom: gd.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: o().min(1).nullable().optional()
});
function hl(e = {}) {
  const { name: t = "未命名工程", fps: a = 30, width: n = 1920, height: r = 1080 } = e, s = (/* @__PURE__ */ new Date()).toISOString(), d = globalThis.crypto?.randomUUID?.(), i = _a("lut_rec709_clean", "Rec709 Clean Identity", 2), c = (l, u, I) => ({
    id: l,
    name: u,
    kind: I,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return Te.parse({
    schemaVersion: Ce,
    id: `proj_${d ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`,
    name: t,
    revision: 1,
    settings: { width: n, height: r, fps: a, sampleRate: 48e3, colorSpace: "rec709" },
    tracks: [c("trk_v1", "V1 主画面", "video"), c("trk_a1", "A1 音频", "audio"), c("trk_s1", "S1 字幕", "subtitle")],
    luts: [i],
    nodeGraphs: [{
      id: "graph_primary_grade",
      name: "Primary Grade + Clean Identity",
      nodes: [
        { id: "node_in", kind: "input", label: "Clip Input", position: { x: 40, y: 120 }, enabled: !0, params: { sourceSlot: "primary" } },
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: Co },
        { id: "node_lut", kind: "lut_3d", label: "3D LUT", position: { x: 440, y: 120 }, enabled: !0, params: { lutId: i.id, intensity: 1 } },
        { id: "node_out", kind: "output", label: "Display Output", position: { x: 640, y: 120 }, enabled: !0, params: { colorspace: "rec709" } }
      ],
      edges: [["node_in", "node_grade"], ["node_grade", "node_lut"], ["node_lut", "node_out"]].map(([l, u]) => ({
        id: `edge_${l}_${u}`,
        fromNodeId: l,
        fromPort: "out",
        toNodeId: u,
        toPort: "in"
      }))
    }],
    generationBatches: [],
    exportManifests: [],
    pendingBotPatches: [],
    pendingTimelineProposals: [],
    playhead: M(0, a),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  });
}
function gl(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", a = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, d = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), c = i * 4, l = i * 6, u = i * 5, I = c + l + u, m = _a(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), f = "graph_hero_grade", _ = {
    schemaVersion: Ce,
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
    luts: [m],
    nodeGraphs: [
      {
        id: f,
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
              ...Co,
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
            nodeGraphId: f,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          },
          {
            id: "clip_hero",
            name: "02 Hero — Product Orbit",
            sourceRange: L(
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
            nodeGraphId: f,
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
            sourceRange: L(
              M(0, n),
              M(u, n)
            ),
            timelineStart: M(c + l, n),
            mediaRef: {
              uri: "ovs://media/cta-endcard.mov",
              kind: "video",
              mimeType: "video/quicktime"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: f,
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
            sourceRange: L(
              M(0, n),
              M(I, n)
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
            sourceRange: L(
              M(0, n),
              M(I, n)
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
                range: L(
                  M(0, n),
                  M(c, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: L(
                  M(c, n),
                  M(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: L(
                  M(c + l, n),
                  M(u, n)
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
  return Te.parse(_);
}
const Xa = Object.freeze({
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
function Oe(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => Oe(i)).join(" + ");
  const a = t.startsWith("clip:") ? t.slice(5) : t, n = Xa[a] ?? Xa[a.toLowerCase()];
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
const Il = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", _l = [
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
function ra(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((a) => ra(a));
  const t = {};
  for (const [a, n] of Object.entries(e))
    t[a] = ra(n);
  return t;
}
function Pd(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : ra(e);
}
function se(e) {
  return Pd(e);
}
class Sl {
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
    this._current = se(t), this._maxDepth = n, this._now = a.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return se(this._current);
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
    const n = se(a), r = se(this._current), s = se(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: n,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, se(this._current);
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
    return t ? (this._redoStack.push(t), this._current = se(t.before), se(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = se(t.after), se(this._current)) : null;
  }
  reset(t) {
    this._current = se(t), this._undoStack = [], this._redoStack = [];
  }
}
class Xt extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, a, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = a, r !== void 0 && (this.trackId = r);
  }
}
function $d(e, t) {
  const a = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), a.push(i));
  }, s = hn(e, t.trackId);
  r(s);
  const d = t.clipId ?? H(t.payload.clipId);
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
function Na(e) {
  return JSON.parse(JSON.stringify(e));
}
function hn(e, t) {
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
function K(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function H(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function gn(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, a) => t.timelineStart.value - a.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const a = e.clips[t - 1], n = e.clips[t], r = a.timelineStart.value + a.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = M(r, n.timelineStart.rate));
    }
  }
}
function wd(e, t, a) {
  const n = t.payload, r = t.clipId ?? H(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const d = H(n.name);
  d && (s.name = d);
  const i = H(n.activeTakeId) ?? H(n.takeId);
  if (i) {
    const l = s.takes.find((u) => u.id === i);
    if (l) {
      for (const u of s.takes)
        u.id === l.id ? u.status = "active" : u.status === "active" && (u.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = Na(l.mediaRef);
    }
  }
  const c = n.mediaRef;
  if (c && typeof c == "object") {
    const l = c, u = H(l.uri), I = l.kind;
    if (u && (I === "video" || I === "audio" || I === "image" || I === "generated" || I === "missing")) {
      const m = {
        uri: u,
        kind: I,
        ...H(l.mimeType) ? { mimeType: H(l.mimeType) } : {}
      };
      s.mediaRef = m;
    }
  } else {
    const l = H(n.mediaUri) ?? H(n.uri);
    if (l) {
      const u = n.mediaKind, I = u === "video" || u === "audio" || u === "image" || u === "generated" || u === "missing" ? u : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: I,
        ...H(n.mimeType) ? { mimeType: H(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: a.authorBotId,
    lastBotPatchId: a.patchId
  };
}
function Dd(e, t, a) {
  const n = t.payload, r = t.clipId ?? H(n.clipId), s = r ? e.clips.find((m) => m.id === r) : e.clips[0];
  if (!s)
    return;
  const d = K(n.durationFrames), i = K(n.durationSec) ?? K(n.newDurationSec), c = K(n.sourceStartFrames), l = K(n.sourceStartSec), u = K(n.timelineStartFrames), I = K(n.timelineStartSec);
  if (d !== void 0) {
    const m = Math.max(1, Math.round(d));
    s.sourceRange = L(
      s.sourceRange.startTime,
      M(m, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const m = ge(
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
    const m = ge(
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
  else if (I !== void 0 && I >= 0) {
    const m = ge(I, a);
    s.timelineStart = M(Math.max(0, m.value), a);
  }
  gn(e);
}
function Fd(e, t) {
  const a = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.round(c));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.max(0, ge(c, a).value));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const d = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const c of i.clips)
        for (const l of c.beatMarkers) {
          const u = We(l.time);
          d.push(Math.max(0, ge(u, a).value));
        }
  return [...new Set(d)].sort((i, c) => i - c);
}
function Ld(e, t, a, n) {
  const r = e.settings.fps, s = Fd(e, a), d = K(a.payload.toleranceSec), i = K(a.payload.maxSnapFrames) ?? (d !== void 0 ? Math.max(1, Math.round(d * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((c, l) => c.timelineStart.value - l.timelineStart.value);
    for (let c = 1; c < t.clips.length; c += 1) {
      const l = t.clips[c - 1], u = t.clips[c];
      if (a.clipId && u.id !== a.clipId && l.id !== a.clipId)
        continue;
      const I = u.timelineStart.value;
      let m, f = Number.POSITIVE_INFINITY;
      for (const N of s) {
        const y = Math.abs(N - I);
        y < f && y <= i && (f = y, m = N);
      }
      if (m === void 0 || m === I)
        continue;
      const _ = l.timelineStart.value + 1, T = u.timelineStart.value + u.sourceRange.duration.value, C = T - 1, k = Math.max(_, Math.min(C, m));
      if (k < _ || k > C)
        continue;
      const R = k - l.timelineStart.value, h = T - k;
      R >= 1 && h >= 1 && (l.sourceRange = L(
        l.sourceRange.startTime,
        M(R, l.sourceRange.duration.rate)
      ), u.timelineStart = M(k, r), u.sourceRange = L(
        u.sourceRange.startTime,
        M(h, u.sourceRange.duration.rate)
      ));
    }
    gn(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function Ud(e, t, a) {
  const n = e.settings.fps, r = a.payload, s = t.kind === "subtitle" ? t : e.tracks.find((y) => y.kind === "subtitle") ?? t, d = a.clipId ?? H(r.clipId), i = d ? s.clips.find((y) => y.id === d) : s.clips[0];
  if (!i)
    return;
  const c = H(r.cueId) ?? H(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = H(r.text);
  if (!l)
    return;
  const u = i.timelineStart.value, I = i.sourceRange.duration.value, m = u + I, f = K(r.startFrames) ?? (K(r.startSec) !== void 0 ? ge(K(r.startSec), n).value : u), _ = K(r.durationFrames) ?? (K(r.durationSec) !== void 0 ? ge(K(r.durationSec), n).value : K(r.endFrames) !== void 0 ? K(r.endFrames) - f : K(r.endSec) !== void 0 ? ge(K(r.endSec), n).value - f : Math.min(I, Math.max(1, Math.round(n * 2)))), T = Math.max(
    u,
    Math.min(m - 1, Math.round(f))
  ), C = Math.max(1, m - T), k = Math.max(1, Math.min(C, Math.round(_))), R = H(r.speaker), h = {
    id: c,
    range: L(
      M(T, n),
      M(k, n)
    ),
    text: l,
    ...R ? { speaker: R } : {}
  }, N = i.subtitleCues.findIndex((y) => y.id === c);
  N >= 0 ? i.subtitleCues[N] = h : i.subtitleCues.push(h);
}
function Bd(e, t, a, n) {
  const r = t.payload, s = t.clipId ?? H(r.clipId), d = s ? e.clips.find((c) => c.id === s) : e.clips[0], i = {
    ...Na(r),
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
function Ma(e, t, a = {}) {
  const n = de.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new Xt(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new Xt(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const c = $d(
        e.tracks,
        i
      );
      for (const l of c)
        if (l.locked)
          throw new Xt(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = B.parse(e.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), d = Na(e);
  if (n.gradeParams) {
    const i = n.gradeParams, c = d.selectedClipId ? d.tracks.flatMap((u) => u.clips).find((u) => u.id === d.selectedClipId) : void 0, l = (c?.nodeGraphId ? d.nodeGraphs.find((u) => u.id === c.nodeGraphId) : void 0) ?? d.nodeGraphs[0];
    if (l) {
      const u = l.nodes.find((m) => m.kind === "color_grade");
      u && u.kind === "color_grade" && (i.exposure !== void 0 && (u.params.exposure = i.exposure), i.contrast !== void 0 && (u.params.contrast = i.contrast), i.saturation !== void 0 && (u.params.saturation = i.saturation), i.temperature !== void 0 && (u.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (u.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (u.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (u.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (u.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (u.params.lutIntensity = i.lutStrength));
      const I = l.nodes.find((m) => m.kind === "lut_3d");
      I && I.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? I.params.lutId = null : (d.luts.some((m) => m.id === i.lutId) || d.luts.push(_a(i.lutId, i.lutId, 2)), I.params.lutId = i.lutId)), i.lutStrength !== void 0 && (I.params.intensity = i.lutStrength));
    }
  }
  if (n.audioMixParams) {
    const i = n.audioMixParams;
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
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const c = hn(d.tracks, i.trackId);
      if (c)
        switch (i.action) {
          case "replace_clip":
            wd(c, i, n);
            break;
          case "trim_clip":
            Dd(c, i, d.settings.fps);
            break;
          case "snap_to_beats":
            Ld(d, c, i, s);
            break;
          case "upsert_subtitle":
            Ud(d, c, i);
            break;
          case "apply_ae_template":
            Bd(c, i, n, s);
            break;
        }
    }
  return d.pendingBotPatches && (d.pendingBotPatches = d.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), d.revision = r, d.updatedAt = s, Te.parse(d);
}
function Ke(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Ke(t);
  else
    for (const t of Object.keys(e))
      Ke(e[t]);
  return e;
}
function Zd(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), a = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), d = [...new Set(e.hardViolations ?? [])], i = d.length > 0 ? 25 : 0, c = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * a + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return Fo.parse({
    avSyncAndBeatScore: a,
    assetConsistencyScore: n,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: c,
    hardViolations: d
  });
}
function z(e) {
  return JSON.parse(JSON.stringify(e));
}
function Vd(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const a = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return a || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function Gd(e) {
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
function ct(e, t) {
  const a = [], n = Vd(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const c = Gd(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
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
function Hd(e, t) {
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
function Kd(e, t) {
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
function zd(e, t) {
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
function da(e, t, a, n, r) {
  const s = Kd(e, t), d = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, c = [...n?.hardViolations ?? []];
  let l = 76, u = 78, I = 76, m = 80;
  if (t.gradeParams) {
    u += 12;
    const y = t.gradeParams.exposure ?? 0, x = t.gradeParams.saturation ?? 1;
    (Math.abs(y) > 1.5 || x > 1.8) && (u -= 14);
  }
  t.audioMixParams && (I += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (I += 4), t.audioMixParams.duckingEnabled && (I += 4));
  let f = !1, _ = !1;
  for (const y of t.timelineEdits ?? []) {
    const x = y.payload;
    if (x.avDriftFrames !== void 0 && Number(x.avDriftFrames) > 1 && c.push("AV_DRIFT_EXCEEDED"), (x.createsGap === !0 || Number(x.gapFrames ?? 0) > 0) && c.push("TIMELINE_GAP_DETECTED"), x.breaksAssetLock === !0 && c.push("ASSET_LOCK_BROKEN"), x.truePeakDbtp !== void 0 && Number(x.truePeakDbtp) > -1 && c.push("TRUE_PEAK_EXCEEDED"), y.action === "snap_to_beats" && (f = !0, l += 16), y.action === "trim_clip") {
      const P = typeof x.durationSec == "number" ? x.durationSec : typeof x.durationFrames == "number" ? x.durationFrames / Math.max(1, e.settings.fps) : void 0;
      P !== void 0 && P > 0 ? (_ = !0, l += 10) : P !== void 0 && P <= 0 && c.push("TIMELINE_GAP_DETECTED");
    }
    y.action === "upsert_subtitle" && (m += 10), y.action === "replace_clip" && (u += 6);
  }
  try {
    const x = Ma(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((P) => P.kind === "video");
    if (x && x.clips.length >= 2) {
      const P = [...x.clips].sort(
        (E, S) => E.timelineStart.value - S.timelineStart.value
      );
      for (let E = 1; E < P.length; E += 1) {
        const S = P[E - 1].timelineStart.value + P[E - 1].sourceRange.duration.value;
        P[E].timelineStart.value > S + Math.max(1, Math.round(e.settings.fps * 0.1)) && c.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    c.push("TIMELINE_GAP_DETECTED");
  }
  const T = r?.allowHybridSynergy ?? !0;
  a === "hybrid_merged" && T && c.length === 0 && !d && !i && t.gradeParams && (f || _ || t.audioMixParams) && (l = Math.max(l, 94), u = Math.max(u, 94), I = Math.max(I, 92), m = Math.max(m, 91));
  const C = n?.avSyncAndBeatScore ?? l, k = n?.assetConsistencyScore ?? u, R = n?.broadcastAudioScore ?? I;
  let h = n?.narrativeIntegrityScore ?? m;
  return d && (h = Math.min(h, 52)), i && (h = Math.min(h, 55)), { score: Zd({
    avSyncAndBeatScore: C,
    assetConsistencyScore: k,
    broadcastAudioScore: R,
    narrativeIntegrityScore: h,
    hardViolations: c
  }), hasDestructiveDelete: d, hasNarrativeRewrite: i };
}
function Qa(e, t, a) {
  const n = ct(e, t), r = ct(e, a);
  if (!zd(n, r))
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
  ], c = de.parse({
    patchId: `hybrid_${ie(`${t.patchId}:${a.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${a.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...d ? { audioMixParams: d } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? Oe(t.authorBotId)} 与 ${a.summaryZh ?? Oe(a.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? a.targetAnchor
  });
  try {
    return Ma(e, {
      ...c,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), c;
  } catch {
    return null;
  }
}
function In(e, t, a, n) {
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
function ee(e, t = {}) {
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
        labelZh: `采用 ${l.authorBotIds.map((u) => Oe(u)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return te.parse({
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
function jd(e, t, a = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((y) => de.parse(y)), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = Dt.parse(
    e.autoApprovePolicy ?? aa
  ), i = [];
  let c = !1;
  for (const y of r)
    i.push(...ct(e, y)), y.expectedRevision !== e.revision && (c = !0);
  const l = Hd(i, c), u = [];
  if (r.forEach((y, x) => {
    const P = x === 0 ? "bot_a" : "bot_b", E = a.scoreHintsByPatchId?.[y.patchId], S = da(e, y, P, E);
    u.push(
      Nt.parse({
        candidateId: `cand_${y.patchId}`,
        origin: P,
        authorBotIds: [y.authorBotId],
        hasDestructiveDelete: S.hasDestructiveDelete,
        hasNarrativeRewrite: S.hasNarrativeRewrite,
        score: S.score,
        summaryZh: y.summaryZh ?? `${Oe(y.authorBotId)} 提案`,
        patchPayload: y
      })
    );
  }), r.length >= 2) {
    let y = Qa(e, r[0], r[1]);
    if (y && r.length > 2)
      for (let x = 2; x < r.length; x += 1) {
        const P = Qa(e, y, r[x]);
        P && (y = P);
      }
    if (y) {
      const x = da(
        e,
        y,
        "hybrid_merged",
        a.hybridScoreHint
      );
      u.push(
        Nt.parse({
          candidateId: `cand_${y.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((P) => P.authorBotId))],
          hasDestructiveDelete: x.hasDestructiveDelete,
          hasNarrativeRewrite: x.hasNarrativeRewrite,
          score: x.score,
          summaryZh: y.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: y
        })
      );
    }
  }
  u.sort((y, x) => x.score.weightedTotal !== y.score.weightedTotal ? x.score.weightedTotal - y.score.weightedTotal : y.origin === "hybrid_merged" && x.origin !== "hybrid_merged" ? -1 : x.origin === "hybrid_merged" && y.origin !== "hybrid_merged" ? 1 : y.candidateId.localeCompare(x.candidateId));
  const I = u.every(
    (y) => y.score.weightedTotal < 70 || y.score.hardViolations.length > 0
  ), m = u[0], f = u[1], _ = f ? m.score.weightedTotal - f.score.weightedTotal : m.score.weightedTotal, { rationaleZh: T, failingQcItemsZh: C } = In(
    u,
    I,
    _,
    d
  ), k = a.conflictId ?? `conf_${ie(`${e.id}:${e.revision}:${r.map((y) => y.patchId).join("|")}`).slice(0, 10)}`, R = I ? "all_fail_qc" : _ < d.minLeadMargin ? "escalated_manual" : "open", h = He.parse({
    conflictId: k,
    domains: l,
    baseRevision: e.revision,
    status: R,
    touchedKeys: i,
    sourcePatches: r,
    candidates: u,
    recommendedCandidateId: I ? null : m.candidateId,
    leadMargin: _,
    rationaleZh: T,
    ...C ? { failingQcItemsZh: C } : {},
    ...a.cascadingEvents && a.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...a.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), N = ee(h, {
    createdAtIso: s
  });
  return {
    session: h,
    needsMeCard: N,
    elapsedMs: Date.now() - n
  };
}
function bl(e, t, a, n = {}) {
  const r = de.parse(a), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = /* @__PURE__ */ new Map();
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
  return jd(e, Array.from(d.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const qd = g({
  conflictId: o().min(1),
  executionMode: v([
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
function Wd(e, t) {
  return t.some((a) => e.has(a.clipId));
}
function vl(e, t) {
  const a = qd.safeParse(t);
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
  const c = He.safeParse(i);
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
  const u = Dt.safeParse(
    e.autoApprovePolicy ?? aa
  );
  if (s && !u.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: ee(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const I = u.success ? u.data : aa, m = l.candidates.map(
    ($) => {
      const X = de.parse($.patchPayload), Bt = $.origin === "hybrid_merged" && $.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, Zt = da(
        e,
        X,
        $.origin,
        void 0,
        { allowHybridSynergy: Bt }
      );
      return Nt.parse({
        ...$,
        hasDestructiveDelete: Zt.hasDestructiveDelete,
        hasNarrativeRewrite: Zt.hasNarrativeRewrite,
        score: Zt.score,
        patchPayload: X
      });
    }
  );
  m.sort(($, X) => X.score.weightedTotal !== $.score.weightedTotal ? X.score.weightedTotal - $.score.weightedTotal : $.origin === "hybrid_merged" && X.origin !== "hybrid_merged" ? -1 : X.origin === "hybrid_merged" && $.origin !== "hybrid_merged" ? 1 : $.candidateId.localeCompare(X.candidateId));
  const f = m.every(
    ($) => $.score.weightedTotal < 70 || $.score.hardViolations.length > 0
  ), _ = m[0], T = m[1], C = T ? _.score.weightedTotal - T.score.weightedTotal : _.score.weightedTotal, { rationaleZh: k, failingQcItemsZh: R } = In(
    m,
    f,
    C,
    I
  ), h = He.parse({
    ...l,
    candidates: m,
    recommendedCandidateId: f ? null : _.candidateId,
    leadMargin: C,
    rationaleZh: k,
    ...R ? { failingQcItemsZh: R } : {},
    status: f ? "all_fail_qc" : l.status
  }), N = new Set(l.sourcePatches.map(($) => $.patchId)), y = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map(($) => $.clipId) : l.sourcePatches.flatMap(
      ($) => ct(e, $).map((X) => X.clipId)
    )
  ), x = (e.pendingBotPatches ?? []).find(($) => {
    if (N.has($.patchId)) return !1;
    const X = ct(e, $);
    return Wd(y, X);
  }), P = d.find(($) => $.conflictId === l.conflictId || !$.touchedKeys.some(
    (Bt) => y.has(Bt.clipId)
  ) ? !1 : $.status === "open" || $.status === "pending_decision" || $.status === "resolved" && $.baseRevision >= l.baseRevision);
  if (x || P)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: ee(
        { ...h, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let E, S;
  if (s) {
    if (I.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: ee(h, {
          extraWarningZh: "自动合入已关闭（默认保护），需你亲自选择方案。",
          createdAtIso: r
        })
      };
    if (!n.arbiterActor || !I.allowedArbiterBotIds.includes(n.arbiterActor) || n.actor !== void 0 && n.actor !== "human-workbench" && n.actor !== n.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${n.arbiterActor ?? n.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
        needsMeCard: ee(h, {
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
        needsMeCard: ee(
          { ...h, status: "escalated_manual" },
          {
            extraWarningZh: "检测到多 Bot 级联冲突，需创作者亲自拍板。",
            createdAtIso: r
          }
        )
      };
    if (f)
      return {
        ok: !1,
        statusCode: 409,
        code: "ALL_CANDIDATES_FAILED_QC",
        messageZh: "所有候选方案均未通过质检红线（<70 分或存在硬性违规），拒绝自动合入，建议让 Bots 按质检要求重做。",
        needsMeCard: ee(
          { ...h, status: "all_fail_qc" },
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
        needsMeCard: ee(h, {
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
        needsMeCard: ee(
          { ...h, status: "escalated_manual" },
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
        needsMeCard: ee(h, {
          extraWarningZh: "存在硬性质检违规，需人工确认。",
          createdAtIso: r
        })
      };
    if (_.score.weightedTotal < I.minOutcomeScore)
      return {
        ok: !1,
        statusCode: 409,
        code: "OUTCOME_SCORE_BELOW_THRESHOLD",
        messageZh: `最优候选得分 ${_.score.weightedTotal} 低于自动审批门槛 ${I.minOutcomeScore}，已转交人工确认。`,
        needsMeCard: ee(
          { ...h, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (T && C < I.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${C}（低于门槛 +${I.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: ee(
          { ...h, status: "escalated_manual" },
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
        needsMeCard: ee(h, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    E = _, S = `bot_auto:${n.arbiterActor}`;
  } else {
    const $ = n.chosenCandidateId ?? h.recommendedCandidateId;
    if (E = m.find(
      (X) => X.candidateId === $
    ), !E)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String($)}」。`
      };
    S = "human_manual";
  }
  if (E.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${E.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const w = `aud_${ie(`${l.conflictId}:${E.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, D = `snap_${ie(`${w}:${e.revision}`).slice(0, 12)}`, F = Uo.parse({
    snapshotId: D,
    conflictId: l.conflictId,
    auditId: w,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: z(e.tracks),
    nodeGraphs: z(e.nodeGraphs),
    luts: z(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: z(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: z(e.voiceProfiles) } : {},
    pendingBotPatches: z(e.pendingBotPatches ?? []),
    rolledBackProposals: z(l.sourcePatches)
  }), U = Ma(
    e,
    {
      ...E.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), le = (U.pendingBotPatches ?? []).filter(
    ($) => !N.has($.patchId)
  ), Se = m.find(
    ($) => $.candidateId !== E.candidateId
  ), be = Se ? `${E.score.weightedTotal} vs ${Se.score.weightedTotal} (delta ${E.score.weightedTotal - Se.score.weightedTotal >= 0 ? "+" : ""}${E.score.weightedTotal - Se.score.weightedTotal})` : `${E.score.weightedTotal}/100`, we = Lo.parse({
    auditId: w,
    conflictId: l.conflictId,
    resolvedBy: S,
    conflictingActors: [...new Set(l.sourcePatches.map(($) => $.authorBotId))],
    chosenCandidateId: E.candidateId,
    scoreDeltaSummary: be,
    rationaleZh: h.rationaleZh,
    preMergeSnapshotId: D,
    resolvedAtIso: r,
    appliedRevision: U.revision,
    policySnapshot: z(I)
  }), ft = d.map(
    ($) => $.conflictId === l.conflictId ? He.parse({
      ...h,
      status: "resolved",
      resolvedAuditId: w,
      updatedAtIso: r
    }) : $
  ), Qe = (U.pendingNeedsMeCards ?? []).filter(
    ($) => $.conflictId !== l.conflictId
  ), Je = Te.parse({
    ...U,
    pendingBotPatches: le,
    conflictSessions: ft,
    conflictAuditLog: [...U.conflictAuditLog ?? [], we],
    conflictSnapshots: [...(U.conflictSnapshots ?? []).slice(-19), F],
    pendingNeedsMeCards: Qe
  }), xn = Ke(
    Je.conflictAuditLog[Je.conflictAuditLog.length - 1]
  );
  for (const $ of Je.conflictAuditLog ?? [])
    Ke($);
  for (const $ of Je.conflictSnapshots ?? [])
    Ke($);
  return {
    ok: !0,
    resolvedBy: S,
    auditRecord: xn,
    chosenCandidate: E,
    project: Je
  };
}
const Yd = g({
  auditId: o().min(1),
  expectedRevision: B,
  actor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function kl(e, t) {
  const a = Date.now(), n = Yd.safeParse(t);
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
  const c = e.conflictAuditLog ?? [], l = c.findIndex((E) => E.auditId === r), u = l >= 0 ? c[l] : void 0;
  if (!u)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const I = new Set(e.rolledBackAuditIds ?? []), m = (e.conflictSessions ?? []).find(
    (E) => E.conflictId === u.conflictId
  );
  if (I.has(r) || m?.resolvedAuditId === r && m.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const f = (e.conflictSnapshots ?? []).find(
    (E) => E.snapshotId === u.preMergeSnapshotId
  );
  if (!f)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${u.preMergeSnapshotId}」。`
    };
  const _ = u.appliedRevision ?? f.baseRevision + 1, T = c.slice(l + 1).some((E) => !I.has(E.auditId));
  if (e.revision !== _ || T)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const C = B.parse(e.revision + 1), k = /* @__PURE__ */ new Map();
  for (const E of f.pendingBotPatches)
    k.set(E.patchId, {
      ...z(E),
      expectedRevision: C,
      mode: "propose_only"
    });
  for (const E of f.rolledBackProposals)
    k.set(E.patchId, {
      ...z(E),
      expectedRevision: C,
      mode: "propose_only"
    });
  const R = Array.from(k.values()), h = (e.conflictSessions ?? []).map(
    (E) => E.conflictId === u.conflictId ? He.parse({
      ...E,
      status: "rolled_back",
      baseRevision: C,
      sourcePatches: E.sourcePatches.map((S) => ({
        ...z(S),
        expectedRevision: C,
        mode: "propose_only"
      })),
      candidates: E.candidates.map((S) => ({
        ...z(S),
        patchPayload: {
          ...z(S.patchPayload),
          expectedRevision: C,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : E
  ), N = h.find(
    (E) => E.conflictId === u.conflictId
  ), y = (e.pendingNeedsMeCards ?? []).filter(
    (E) => E.conflictId !== u.conflictId
  ), x = N ? [
    ...y,
    ee(N, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : y, P = Te.parse({
    ...e,
    revision: C,
    updatedAt: i,
    tracks: z(f.tracks),
    nodeGraphs: z(f.nodeGraphs),
    luts: z(f.luts),
    audioMixSpec: f.audioMixSpec ? z(f.audioMixSpec) : void 0,
    voiceProfiles: f.voiceProfiles ? z(f.voiceProfiles) : void 0,
    pendingBotPatches: R,
    conflictSessions: h,
    pendingNeedsMeCards: x,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const E of P.conflictAuditLog ?? [])
    Ke(E);
  return {
    ok: !0,
    restoredSnapshotId: f.snapshotId,
    restoredProposalIds: f.rolledBackProposals.map((E) => E.patchId),
    elapsedMs: Date.now() - a,
    project: P
  };
}
function De(e, t, a, n) {
  try {
    const r = re(e), s = re(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: a,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function Xd(e) {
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
function Qd(e) {
  const t = [], a = Te.safeParse(e);
  if (!a.success) {
    for (const C of a.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: C.path.join(".") || "project",
        message: C.message
      });
    return { valid: !1, issues: t };
  }
  const n = (C, k, R, h) => {
    C.has(k) ? t.push({
      code: "DUPLICATE_ID",
      path: R,
      message: `Duplicate ${h} id "${k}"`
    }) : C.add(k);
  }, r = e.settings.fps;
  e.playhead.value < 0 && t.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${e.playhead.value})`
  }), De(e.playhead.rate, r, "playhead.rate", t) || t.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${e.playhead.rate}) does not match project.settings.fps (${r})`
  });
  const s = /* @__PURE__ */ new Set();
  e.luts.forEach((C, k) => {
    n(s, C.id, `luts[${k}].id`, "CubeLut3D");
  });
  const d = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((C, k) => {
    n(d, C.id, `nodeGraphs[${k}].id`, "NodeGraph");
    const R = /* @__PURE__ */ new Set();
    let h = !1;
    C.nodes.forEach((x, P) => {
      n(
        R,
        x.id,
        `nodeGraphs[${k}].nodes[${P}].id`,
        "CompositorNode"
      ), x.kind === "output" && (h = !0), x.kind === "lut_3d" && x.params.lutId !== null && (s.has(x.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${k}].nodes[${P}].params.lutId`,
        message: `LUT node "${x.id}" references missing CubeLut3D "${x.params.lutId}"`
      }));
    }), h || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${k}].nodes`,
      message: `NodeGraph "${C.id}" must contain at least one output node`
    });
    const N = /* @__PURE__ */ new Set();
    C.edges.forEach((x, P) => {
      n(
        N,
        x.id,
        `nodeGraphs[${k}].edges[${P}].id`,
        "CompositorEdge"
      ), R.has(x.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${P}].fromNodeId`,
        message: `Edge "${x.id}" references missing fromNodeId "${x.fromNodeId}"`
      }), R.has(x.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${P}].toNodeId`,
        message: `Edge "${x.id}" references missing toNodeId "${x.toNodeId}"`
      }), x.fromNodeId === x.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${k}].edges[${P}]`,
        message: `Edge "${x.id}" forms a self-loop on node "${x.fromNodeId}"`
      });
    });
    const y = Xd(C);
    y.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${k}].edges`,
      message: `NodeGraph "${C.id}" contains a cycle involving nodes: ${y.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  e.tracks.forEach((C, k) => {
    n(i, C.id, `tracks[${k}].id`, "Track"), C.markers.forEach((h, N) => {
      n(
        u,
        h.id,
        `tracks[${k}].markers[${N}].id`,
        "Marker"
      );
    });
    const R = [];
    if (C.clips.forEach((h, N) => {
      const y = `tracks[${k}].clips[${N}]`;
      if (n(c, h.id, `${y}.id`, "Clip"), h.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${y}.timelineStart.value`,
        message: `Clip "${h.id}" has negative timelineStart (${h.timelineStart.value})`
      }), De(
        h.timelineStart.rate,
        r,
        `${y}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${y}.timelineStart.rate`,
        message: `Clip "${h.id}" timelineStart.rate (${h.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), De(
        h.sourceRange.startTime.rate,
        h.sourceRange.duration.rate,
        `${y}.sourceRange.duration.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${y}.sourceRange.duration.rate`,
        message: `Clip "${h.id}" sourceRange startTime.rate (${h.sourceRange.startTime.rate}) differs from duration.rate (${h.sourceRange.duration.rate})`
      }), h.sourceRange.duration.value <= 0)
        t.push({
          code: "NON_POSITIVE_DURATION",
          path: `${y}.sourceRange.duration.value`,
          message: `Clip "${h.id}" must have positive duration (received ${h.sourceRange.duration.value})`
        });
      else
        try {
          const E = L(
            h.timelineStart,
            h.sourceRange.duration
          );
          At(E), At(h.sourceRange), R.push({
            clipId: h.id,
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
      h.nodeGraphId && !d.has(h.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${y}.nodeGraphId`,
        message: `Clip "${h.id}" references unknown nodeGraphId "${h.nodeGraphId}"`
      });
      const x = [], P = /* @__PURE__ */ new Set();
      h.takes.forEach((E, S) => {
        const w = `${y}.takes[${S}]`;
        n(l, E.id, `${w}.id`, "TakeCandidate"), P.add(E.id), E.clipId !== h.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${w}.clipId`,
          message: `Take "${E.id}" has clipId "${E.clipId}" but belongs to clip "${h.id}"`
        }), E.status === "active" && x.push(E.id);
      }), x.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${y}.takes`,
        message: `Clip "${h.id}" has multiple active takes: ${x.join(", ")}`
      }), h.activeTakeId ? P.has(h.activeTakeId) ? x.includes(h.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${y}.activeTakeId`,
        message: `Clip "${h.id}" activeTakeId "${h.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${y}.activeTakeId`,
        message: `Clip "${h.id}" activeTakeId "${h.activeTakeId}" does not exist in clip.takes`
      }) : x.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${y}.activeTakeId`,
        message: `Clip "${h.id}" has active take "${x[0]}" but activeTakeId is unset`
      }), h.markers.forEach((E, S) => {
        n(
          u,
          E.id,
          `${y}.markers[${S}].id`,
          "Marker"
        );
      }), h.beatMarkers.forEach((E, S) => {
        const w = `${y}.beatMarkers[${S}]`;
        n(m, E.id, `${w}.id`, "AudioBeatMarker"), De(E.time.rate, r, `${w}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${w}.time.rate`,
          message: `AudioBeatMarker "${E.id}" time.rate (${E.time.rate}) does not match project.settings.fps (${r})`
        });
      }), h.subtitleCues.forEach((E, S) => {
        const w = `${y}.subtitleCues[${S}]`;
        if (n(I, E.id, `${w}.id`, "SubtitleCue"), E.range.startTime.value < 0 && t.push({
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
            At(E.range);
          } catch (D) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${w}.range`,
              message: D instanceof Error ? D.message : String(D)
            });
          }
        (!De(
          E.range.startTime.rate,
          r,
          `${w}.range.startTime.rate`,
          t
        ) || !De(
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
    }), C.kind === "video" || C.kind === "subtitle")
      for (let h = 0; h < R.length; h++)
        for (let N = h + 1; N < R.length; N++) {
          const y = R[h], x = R[N];
          if (y && x)
            try {
              ua(y.range, x.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${k}].clips[${x.index}]`,
                message: `Clip "${x.clipId}" overlaps clip "${y.clipId}" on ${C.kind} track "${C.id}"`
              });
            } catch (P) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${k}].clips[${x.index}]`,
                message: P instanceof Error ? P.message : String(P)
              });
            }
        }
  });
  const f = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((C, k) => {
    n(
      f,
      C.id,
      `generationBatches[${k}].id`,
      "GenerationBatch"
    ), C.variants.forEach((R, h) => {
      n(
        _,
        R.id,
        `generationBatches[${k}].variants[${h}].id`,
        "TakeVariant"
      );
    });
  });
  const T = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((C, k) => {
    n(
      T,
      C.id,
      `exportManifests[${k}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function _n(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function Jd(e, t, a) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(a) && a > 0 ? a : 24;
  return Math.max(1, Math.round(n / r * s));
}
const vt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function Cl(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), a = Jd(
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
  const n = /* @__PURE__ */ new Map(), r = (m, f) => {
    if (!Number.isFinite(m) || m < 0) return;
    const _ = Math.round(m), T = n.get(_);
    (T === void 0 || vt[f] < vt[T]) && n.set(_, f);
  };
  r(e.playheadFrame, "playhead");
  for (const m of e.clipEdgeFrames) r(m, "clip_edge");
  for (const m of e.downbeatFrames) r(m, "downbeat");
  const s = Array.from(n.keys()).sort((m, f) => m - f);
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
  let l = null, u = 1 / 0, I = null;
  for (const m of c) {
    if (m < 0 || m >= s.length) continue;
    const f = s[m], _ = Math.abs(f - t);
    if (_ > a) continue;
    const T = n.get(f);
    (l === null || _ < u || _ === u && I !== null && vt[T] < vt[I]) && (l = f, u = _, I = T);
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
    source: I,
    toleranceFrames: a
  };
}
function yl(e) {
  const t = _n(e.fps), a = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const f = e.currentStartFrame - e.currentSourceInFrame, _ = 0, T = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, C = Math.max(
      _,
      f,
      T
    ), k = Math.max(C, e.currentEndFrame - t);
    let R = n, h = null;
    n < C ? (R = C, C === T && T > _ && T >= f ? h = "neighbor_bound" : C === f && f > 0 ? h = "source_in_bound" : n < 0 ? h = "timeline_zero" : h = "source_in_bound") : n > k && (R = k, h = "min_duration");
    const N = R - e.currentStartFrame, y = Math.max(0, e.currentSourceInFrame + N);
    return {
      clampedFrame: R,
      nextStartFrame: R,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: y,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: R !== n,
      clampReason: h
    };
  }
  const r = e.currentStartFrame + t, s = Math.max(
    0,
    a - e.currentSourceOutFrame
  ), d = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, c = Math.max(
    r,
    Math.min(d, i)
  );
  let l = n, u = null;
  n < r ? (l = r, u = "min_duration") : n > c && (l = c, u = i < d ? "neighbor_bound" : "source_out_bound");
  const I = l - e.currentEndFrame, m = Math.min(
    a,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + I)
  );
  return {
    clampedFrame: l,
    nextStartFrame: e.currentStartFrame,
    nextEndFrame: l,
    nextSourceInFrame: e.currentSourceInFrame,
    nextSourceOutFrame: m,
    clamped: l !== n,
    clampReason: u
  };
}
function it(e) {
  return JSON.parse(JSON.stringify(e));
}
function ec(e, t) {
  const a = re(e), n = re(t);
  return a.num === n.num && a.den === n.den;
}
function q(e, t) {
  return ec(e.rate, t) ? { value: e.value, rate: t } : ro(e, t, "nearest");
}
function oe(e, t) {
  return Math.max(1, q(e.sourceRange.duration, t).value);
}
function Ge(e, t) {
  return Math.max(0, q(e.sourceRange.startTime, t).value);
}
function Pt(e, t) {
  const a = Ge(e, t) + oe(e, t);
  if (e.mediaRef.availableRange) {
    const r = q(At(e.mediaRef.availableRange), t).value;
    return Math.max(a, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(a, Math.round(n)) : a;
}
function tc(e) {
  return e === "take-candidates" ? "take" : e;
}
function Ee(e, t) {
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
function Sn(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const a = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return a && a.length > 0 ? `media_${a}` : `media_${e.id}`;
}
function Ja(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function ve(e) {
  e.sort((t, a) => t.timelineStart.value !== a.timelineStart.value ? t.timelineStart.value - a.timelineStart.value : t.id.localeCompare(a.id));
}
function kt(e, t, a) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = q(n.time, a);
    return {
      ...n,
      time: M(Math.max(0, r.value + t), a)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: L(
      M(
        Math.max(0, q(n.range.startTime, a).value + t),
        a
      ),
      n.range.duration
    )
  })));
}
function bn(e) {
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
    let d = s.timelineStart.value + oe(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const c = r[i], l = c.timelineStart.value;
      l > d && a.push({
        trackId: n.id,
        startFrame: d,
        endFrame: l
      }), d = Math.max(d, l + oe(c, t));
    }
  }
  return a;
}
function vn(e) {
  const t = e.settings.fps, a = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const d = Sn(s);
        n.has(d) || n.set(d, {
          mediaAssetId: d,
          label: s.name,
          kind: Ja(s.mediaRef.kind),
          durationFrames: Pt(s, t)
        });
        for (const i of s.takes) {
          const c = `media_${i.id}`;
          n.has(c) || n.set(c, {
            mediaAssetId: c,
            label: i.label,
            kind: Ja(i.mediaRef.kind),
            durationFrames: Pt(s, t)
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
function kn(e, t = {}) {
  const a = e.settings.fps;
  let r = Math.max(1, Math.round(a)) * 15;
  const s = [], d = [], i = [];
  for (const I of e.tracks) {
    const m = [];
    for (const f of I.clips) {
      const _ = Math.max(0, q(f.timelineStart, a).value), T = oe(f, a), C = _ + T, k = Ge(f, a), R = k + T;
      C > r && (r = C), m.push({
        clipId: f.id,
        label: f.name,
        mediaAssetId: Sn(f),
        startFrame: _,
        endFrame: C,
        sourceInFrame: k,
        sourceOutFrame: R
      });
      for (const h of f.subtitleCues) {
        const N = Math.max(0, q(h.range.startTime, a).value), y = Math.max(1, q(h.range.duration, a).value), x = N + y;
        x > r && (r = x), d.push({
          cueId: h.id,
          startFrame: N,
          endFrame: x,
          text: h.text
        });
      }
      if (I.kind === "audio" && f.enabled)
        for (const h of f.beatMarkers) {
          const N = ma(f.timelineStart, h.time, a), y = Math.max(0, q(N, a).value);
          i.push({
            frame: y,
            kind: h.isDownbeat ? "downbeat" : "beat",
            strength: h.strength
          });
        }
    }
    if (I.kind === "audio") {
      for (const f of I.markers)
        if (f.kind === "beat" && f.beat) {
          const _ = Math.max(0, q(f.time, a).value);
          i.push({
            frame: _,
            kind: f.beat.isDownbeat ? "downbeat" : "beat",
            strength: f.beat.strength
          });
        }
    }
    s.push({
      trackId: I.id,
      kind: tc(I.kind),
      name: I.name,
      solo: I.solo,
      mute: I.muted,
      locked: I.locked,
      clips: m
    });
  }
  d.sort(
    (I, m) => I.startFrame !== m.startFrame ? I.startFrame - m.startFrame : I.cueId.localeCompare(m.cueId)
  ), i.sort(
    (I, m) => I.frame !== m.frame ? I.frame - m.frame : I.kind === m.kind ? m.strength - I.strength : I.kind === "downbeat" ? -1 : 1
  );
  const c = e.selectedClipId ? [e.selectedClipId] : [], l = bn(e), u = vn(e);
  return $r.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: a,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, q(e.playhead, a).value),
    selectedClipIds: c,
    tracks: s,
    subtitles: d,
    beatMarkers: i,
    availableMedia: u,
    gapsDetected: l
  });
}
class Z extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function ca(e, t) {
  for (const a of e) {
    const n = a.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: a, clip: a.clips[n], clipIndex: n };
  }
  return null;
}
function fe(e, t) {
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
function eo(e, t, a, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const d = L(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (ua(d, t))
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: a,
          operationIndex: n,
          messageZh: `片段 ${Oe(a)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function to(e) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.tracks)
    for (const n of a.clips) t.add(n.id);
  return t;
}
function ao(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let a = 2;
  for (; t.has(`${e}_part${a}`); )
    a += 1;
  const n = `${e}_part${a}`;
  return t.add(n), n;
}
function ac(e, t, a, n, r) {
  const s = e.settings.fps, d = _n(s);
  switch (t.op) {
    case "split_clip": {
      const i = Ee(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      fe(i, a);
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
      const u = q(l.timelineStart, s).value, I = oe(l, s), m = u + I, f = t.atFrame - u, _ = m - t.atFrame;
      if (f < d || _ < d)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: a,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${d} 帧），整批修改已原子回滚。`
        });
      const T = to(e), C = ao(`${l.id}_part2`, T), k = Ge(l, s), R = {
        ...it(l),
        sourceRange: L(
          M(k, s),
          M(f, s)
        ),
        timelineStart: M(u, s),
        markers: l.markers.filter(
          (x) => q(x.time, s).value < t.atFrame
        )
      }, h = l.takes.map((x) => ({
        ...it(x),
        id: `${x.id}_${C}`,
        clipId: C
      })), N = l.activeTakeId ? `${l.activeTakeId}_${C}` : null, y = {
        ...it(l),
        id: C,
        name: `${l.name} (2)`,
        sourceRange: L(
          M(k + f, s),
          M(_, s)
        ),
        timelineStart: M(t.atFrame, s),
        activeTakeId: N,
        takes: h,
        markers: l.markers.filter(
          (x) => q(x.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(c, 1, R, y), ve(i.clips);
      return;
    }
    case "move_clip": {
      const i = ca(e.tracks, t.clipId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const c = Ee(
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
      if (fe(i.track, a), c.id !== i.track.id && (fe(c, a), c.kind !== i.track.kind))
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
      const l = M(t.newStartFrame, s), u = L(
        l,
        i.clip.sourceRange.duration
      );
      eo(
        c,
        u,
        i.clip.id,
        a,
        c.id === i.track.id ? i.clip.id : void 0
      );
      const I = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, kt(i.clip, I, s), c.id === i.track.id ? ve(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), c.clips.push(i.clip), ve(c.clips));
      return;
    }
    case "trim_clip": {
      const i = ca(e.tracks, t.clipId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      fe(i.track, a);
      const c = i.clip, l = q(c.timelineStart, s).value, u = oe(c, s), I = l + u, m = Ge(c, s), f = m + u, _ = Pt(c, s);
      let T = l, C = I, k = m, R = f;
      if (t.edge === "in") {
        const y = t.newFrame - l;
        T = t.newFrame, k = m + y;
      } else {
        const y = t.newFrame - I;
        C = t.newFrame, R = f + y;
      }
      const h = C - T;
      if (T < 0 || k < 0 || R > _ || h < d)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: c.id,
          operationIndex: a,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${d} 帧），整批修改已原子回滚。`
        });
      const N = L(
        M(T, s),
        M(h, s)
      );
      eo(
        i.track,
        N,
        c.id,
        a,
        c.id
      ), c.timelineStart = M(T, s), c.sourceRange = L(
        M(k, s),
        M(h, s)
      ), ve(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = Ee(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      fe(i, a);
      const c = i.clips.findIndex((m) => m.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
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
      const u = oe(l, s), I = q(l.timelineStart, s).value + u;
      i.clips.splice(c, 1);
      for (const m of i.clips)
        if (m.timelineStart.value >= I) {
          const f = Math.max(0, m.timelineStart.value - u), _ = f - m.timelineStart.value;
          m.timelineStart = M(f, s), kt(m, _, s);
        }
      ve(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = Ee(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (fe(i, a), t.durationFrames < d || t.atFrame < 0)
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
        for (const C of i.clips)
          T = Math.max(
            T,
            C.timelineStart.value + oe(C, s)
          );
        l = T;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const T = L(
          M(l, s),
          M(t.durationFrames, s)
        );
        if (i.clips.some(
          (k) => ua(
            L(k.timelineStart, k.sourceRange.duration),
            T
          )
        )) {
          for (const k of i.clips)
            if (k.timelineStart.value + oe(k, s) > l) {
              const h = k.timelineStart.value + t.durationFrames;
              k.timelineStart = M(h, s), kt(k, t.durationFrames, s);
            }
        }
      }
      const u = to(e), I = ao(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        u
      ), m = c?.kind ?? (i.kind === "audio" ? "audio" : "video"), f = Math.max(
        t.durationFrames,
        c?.durationFrames ?? t.durationFrames
      ), _ = {
        id: I,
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
            M(f, s)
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
          mediaDurationFrames: f
        }
      };
      i.clips.push(_), ve(i.clips);
      return;
    }
    case "close_gaps": {
      const i = Ee(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      fe(i, a), ve(i.clips);
      let c = 0;
      for (const l of i.clips) {
        const u = oe(l, s), I = c - l.timelineStart.value;
        I !== 0 && (l.timelineStart = M(c, s), kt(l, I, s)), c += u;
      }
      return;
    }
    case "snap_to_beats": {
      const i = Ee(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: a,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      fe(i, a);
      const c = t.beatKind ?? "downbeat", l = [];
      for (const m of e.tracks)
        if (m.kind === "audio")
          for (const f of m.clips)
            for (const _ of f.beatMarkers)
              c === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, q(ma(f.timelineStart, _.time, s), s).value)
              );
      if (l.sort((m, f) => m - f), l.length === 0) return;
      const u = t.clipIds ? new Set(t.clipIds) : null;
      ve(i.clips);
      const I = Math.max(4, Math.round(0.5 * s));
      for (let m = 0; m < i.clips.length; m += 1) {
        const f = i.clips[m];
        if (u && !u.has(f.id)) continue;
        const _ = f.timelineStart.value, T = oe(f, s), C = _ + T;
        let k = null, R = 1 / 0;
        for (const h of l) {
          const N = Math.abs(h - C);
          N <= I && N < R && (R = N, k = h);
        }
        if (k !== null && k !== C) {
          const h = i.clips[m + 1], N = k - _, y = Pt(f, s), x = Ge(f, s);
          if (N >= d && x + N <= y)
            if (h) {
              const E = h.timelineStart.value + oe(h, s) - k, S = k - h.timelineStart.value, w = Ge(h, s) + S;
              E >= d && w >= 0 && (f.sourceRange = L(
                M(x, s),
                M(N, s)
              ), h.timelineStart = M(k, s), h.sourceRange = L(
                M(w, s),
                M(E, s)
              ));
            } else
              f.sourceRange = L(
                M(x, s),
                M(N, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((m) => m.kind === "subtitle");
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: a,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (fe(i, a), t.endFrame <= t.startFrame || t.startFrame < 0)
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
      const l = t.cueId ?? `cue_${ie(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, u = {
        id: l,
        range: L(
          M(t.startFrame, s),
          M(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, I = c.subtitleCues.findIndex(
        (m) => m.id === l
      );
      I >= 0 ? c.subtitleCues.splice(I, 1, u) : c.subtitleCues.push(u), c.subtitleCues.sort(
        (m, f) => ai(m.range.startTime, f.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = Ee(e.tracks, t.trackId);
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
function Cn(e, t, a) {
  const n = it(e), r = vn(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      ac(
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
  const s = Qd(n), d = bn(n), i = s.issues.filter(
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
function oc(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function Al(e, t) {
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
  const r = wr.safeParse(t);
  if (!r.success) {
    const h = r.error.issues.some(
      (N) => oc(N.path)
    );
    return {
      ok: !1,
      statusCode: 400,
      code: h ? "INVALID_FRAME_RANGE" : "INVALID_REQUEST",
      messageZh: h ? "时间线帧范围参数无效（帧号必须为非负整数且结束帧大于起始帧），整批提案已拦截。" : `时间线编辑提案格式校验失败：${r.error.issues[0]?.message ?? "非法字段"}`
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
  const d = Cn(e, s.operations, "bot");
  if (!d.ok)
    return d;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = ie(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${c}`, u = s.operations.filter(
    (h) => h.op === "ripple_delete_clip"
  ), I = u.length > 0;
  let m = null;
  if (I) {
    const h = u.map((y) => {
      const x = ca(e.tracks, y.clipId);
      return x ? x.clip.name : Oe(y.clipId);
    }), N = Re[s.role];
    m = te.parse({
      decisionId: `needsme_tl_${c}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${N.displayNameZh} 请求波纹删除 ${h.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const f = qo.parse({
    proposalId: l,
    expectedRevision: s.expectedRevision,
    botId: s.botId,
    role: s.role,
    mode: "propose_only",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    operations: s.operations,
    requiresNeedsMe: I,
    ...m ? { needsMeDecisionId: m.decisionId } : {},
    appliedToMainTrack: !1,
    selfQc: d.selfQc,
    createdAtIso: i
  }), _ = Re[s.role], T = {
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
    id: `act_tl_${c}`,
    botId: s.botId,
    role: s.role,
    targetAnchor: s.targetAnchor,
    summaryZh: s.actionBubbleZh,
    timestampIso: i,
    proposalId: l
  }, k = Te.parse({
    ...it(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((h) => h.botId !== s.botId),
      T
    ],
    botActions: [...e.botActions ?? [], C].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (h) => h.proposalId !== l
      ),
      f
    ],
    ...m ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (h) => h.decisionId !== m.decisionId
        ),
        m
      ]
    } : {},
    updatedAt: i
  }), R = kn(
    d.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: f,
    appliedToMainTrack: !1,
    requiresNeedsMe: I,
    needsMeCard: m,
    simulatedSnapshot: R,
    project: k,
    elapsedMs: Date.now() - a
  };
}
function Tl(e, t) {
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
  const r = Cn(
    e,
    a.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = e.revision + 1, i = Te.parse({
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
  }), c = kn(i);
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
const nc = g({
  shotId: o().trim().min(1),
  shotTitle: o().default(""),
  prompt: o().default(""),
  shotSemanticClass: tn.optional(),
  requiresImageToVideo: A().optional(),
  videoIntent: Aa.optional(),
  startImageUrl: o().trim().min(1).optional(),
  endImageUrl: o().trim().min(1).optional(),
  referenceImageUrls: b(o().trim().min(1)).optional(),
  referenceVideoUrls: b(o().trim().min(1)).optional(),
  referenceAudioUrls: b(o().trim().min(1)).optional(),
  durationSec: p().finite().optional(),
  resolution: Gr.optional(),
  preferredStrengthTags: b(Jo).optional(),
  dispatchMode: Yo.optional(),
  modelPool: Ca.optional(),
  catalog: b(Ft).optional(),
  hasConfiguredFalKey: A().default(!0),
  offlineMode: A().default(!1),
  remainingBudgetUsd: p().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: A().default(!1)
}).strict(), ic = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), sc = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], rc = [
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
], dc = [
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
], cc = [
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
function lc(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? sc.some((a) => a.test(t)) ? "brand_endcard" : rc.some((a) => a.test(t)) ? "infographic_motion" : dc.some((a) => a.test(t)) ? "title_typography" : cc.some((a) => a.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function mc(e, t, a) {
  if (a && a.length > 0)
    return a;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function oo(e, t, a, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return a && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function Ct(e) {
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
function xl(e) {
  const t = nc.parse(e), a = t.modelPool ?? Yr, n = lc({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (ic.has(n) && a.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return xe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Ct(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return xe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Ct(n)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return xe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(a.enabledModelIds);
  if (r.size === 0)
    return xe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const s = Xr(
    a.customFalEndpoints,
    t.catalog ?? Lt
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), i = !!(t.startImageUrl || t.endImageUrl), c = n === "still_reference" ? "image" : "video", l = t.videoIntent ?? (d ? "reference-to-video" : i || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = l === "image-to-video";
  let I = s.filter((F) => !r.has(F.modelId) || F.modality !== c || F.category === "vision" || F.category === "llm" ? !1 : Ta(F.modelId) ? c === "video" && xa(F.modelId) === l : l === "text-to-video" || l === "image-to-video");
  if (u) {
    const F = I.filter((U) => U.supportsImageToVideo);
    F.length > 0 && (I = F);
  }
  if (I.length === 0)
    return xe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${c === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const m = I.flatMap((F) => {
    const U = qr(F.modelId, { ...t, catalogEntry: F });
    return U === null ? [] : [{ entry: F, cost: U }];
  }), f = m.length < I.length, _ = f ? "报价未知的 fal 模型已跳过。" : "", T = t.remainingBudgetUsd ?? 1 / 0, C = m.filter(({ cost: F }) => F <= T + 1e-12);
  if (C.length === 0) {
    const F = m.length > 0 ? `当前剩余额度（$${T.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return xe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...f ? { pricingUnknown: f } : {},
      rationaleZh: `${F}${_}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const k = `${t.shotTitle} ${t.prompt}`, R = mc(
    n,
    k,
    t.preferredStrengthTags
  ), h = C.sort((F, U) => {
    const le = oo(U.entry, R, u, U.cost) - oo(F.entry, R, u, F.cost);
    return le !== 0 ? le : F.entry.modelId.localeCompare(U.entry.modelId);
  }), N = t.dispatchMode ?? a.defaultDispatchMode, y = Math.min(3, Math.max(1, a.maxConcurrentCompareModels)), x = N === "multi_model" ? y : 1, P = [];
  let E = 0;
  for (const { entry: F, cost: U } of h) {
    if (P.length >= x) break;
    E + U > T + 1e-12 || (P.push(F), E += U);
  }
  const S = Number(E.toFixed(6)), w = P.length >= 2 ? "fal_multi_model_compare" : "fal_single", D = P.map((F) => F.displayName).join("、");
  return xe.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: w,
    selectedModelIds: P.map((F) => F.modelId),
    estimatedCostUsd: S,
    ...f ? { pricingUnknown: f } : {},
    rationaleZh: (w === "fal_multi_model_compare" ? `识别为「${Ct(n)}」，从用户已勾选模型池中并发选择 ${P.length} 路模型对比（${D}），合计预估 $${S.toFixed(2)}。` : `识别为「${Ct(n)}」，从用户已勾选模型池中按需选用「${D}」，预估 $${S.toFixed(2)}。`) + _
  });
}
const El = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), uc = v([
  "bot_chat_handoff",
  "native_host_card"
]), pc = v([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), yn = v([
  "native_host_cli",
  "safe_bridge_guided"
]), fc = v([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), hc = v(["orca_group", "custom_bots"]), gc = g({
  botId: o().min(1),
  displayName: o().min(1),
  agent: o().min(1),
  specialtySummary: o().min(1),
  hasVideoStudioMcp: A(),
  installedOvsSkills: b(o().min(1)),
  soulCapabilityTag: A().optional(),
  paused: A().optional(),
  linkState: rn.optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: A().optional(),
  server: dn.optional(),
  groupMemberChatId: o().min(1).optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict();
g({
  groupId: o().min(1),
  name: o().min(1),
  groupKind: hc.optional(),
  nativeGroupId: o().min(1).optional(),
  ambiguityZh: o().min(1).optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: A().optional(),
  serverOn: o().min(1).optional(),
  sourceMode: yn,
  replyMode: o().min(1).optional(),
  members: b(gc),
  isVideoStudioCapable: A().optional()
}).strict();
const Oa = v([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Ic = g({
  roleKey: o().min(1),
  defaultName: o().min(1),
  isDefaultLead: A(),
  purposeOneLine: o().min(1),
  doesSummary: o().min(1),
  reportsSummary: o().min(1),
  requiredSkills: b(o().min(1)),
  recommendedAgent: o().min(1).optional()
}).strict(), _c = g({
  perTask: p().finite().positive(),
  project: p().finite().positive()
}).strict(), Sc = g({
  templateId: Oa,
  titleZh: o().min(1),
  summaryZh: o().min(1),
  defaultGroupName: o().min(1),
  recommendedBudgetCapUsd: _c,
  members: b(Ic).min(1)
}).strict(), bc = g({
  roleKey: o().min(1),
  requestedName: o().min(1),
  displayName: o().min(1),
  botId: o().min(1).optional(),
  state: fc,
  isDefaultLead: A(),
  hasVideoStudioMcp: A(),
  offerCommandPreview: o().min(1).optional(),
  errorMessageZh: o().min(1).optional(),
  retryable: A().optional()
}).strict(), An = g({
  suggestedGroupName: o().min(1),
  memberDisplayNames: b(o().min(1)),
  starterPromptZh: o().min(1)
}).strict(), Rl = g({
  ok: A(),
  mode: uc,
  cardPoppedInOrca: A(),
  invokedOfferCli: A(),
  botPromptText: o().min(1),
  targetHintZh: o().min(1),
  offerCommands: b(o().min(1)),
  offerCommandPreview: o().min(1),
  messageZh: o().min(1)
}).strict(), Nl = g({
  ok: A().optional(),
  mode: pc.optional(),
  cardPoppedInOrca: A().optional(),
  botPromptText: o().min(1).optional(),
  targetHintZh: o().min(1).optional(),
  offerCommands: b(o().min(1)).optional(),
  modeUsed: yn,
  groupName: o().min(1),
  linkedBotIds: b(o().min(1)),
  defaultResponderBotId: o().min(1).nullable(),
  memberStatuses: b(bc),
  guidedGroupSetupPayload: An.optional(),
  messageZh: o().min(1).optional()
}).strict();
g({
  groupId: o().min(1).max(160),
  groupName: o().trim().min(1).max(128).optional(),
  memberBotIds: b(o().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: o().min(1).max(128).nullable().optional(),
  attachMissingMcp: A().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict();
g({
  templateId: Oa,
  groupName: o().trim().min(1).max(128).optional(),
  selectedRoleKeys: b(o().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: G(o().min(1).max(80), o().min(1).max(128)).optional(),
  defaultLeadRoleKey: o().min(1).max(80).optional(),
  worktreeSelector: o().max(240).optional(),
  attachMissingMcp: A().optional(),
  projectPath: o().min(1).nullable().optional(),
  retryRoleKeys: b(o().min(1).max(80)).max(16).optional()
}).strict();
const vc = g({
  roleKey: o().min(1).max(80),
  requestedName: o().min(1).max(128),
  isDefaultLead: A().optional()
}).strict();
g({
  templateId: Oa,
  groupName: o().trim().min(1).max(128).optional(),
  memberRequests: b(vc).min(1).max(16).optional(),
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
const Pa = /[\u0000-\u001f\u007f]/, Tn = /[;|&$`<>(){}[\]!*?~"']/, kc = /[/\\]|\.\./, no = 128, Cc = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function yc(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (Pa.test(e))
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
  } : t.length > no ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${no} 个字符。`
  } : kc.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Cc
  } : t.startsWith("-") ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头。"
  } : Tn.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function Ye(e) {
  const t = yc(e);
  if (!t.ok)
    throw new ue({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function $a(e) {
  if (typeof e != "string")
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (Pa.test(e))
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
  if (Tn.test(t))
    throw new ue({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const Ac = [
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
], Tc = Object.freeze(
  Ac.map((e) => {
    const t = Sc.parse(e);
    for (const a of t.members)
      Ye(a.defaultName);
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
function Ml(e) {
  return Tc.find((t) => t.templateId === e);
}
function Ol(e, t, a) {
  const n = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, u) => `${u + 1}. ${l}`).join(`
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
  return An.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: c
  });
}
const Pl = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function $l(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${Ye(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function wa(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || Pa.test(t))
    throw new ue({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (un(t))
    throw new ue({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function wl(e) {
  const t = Ye(e.name), a = wa(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? $a(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(a)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function Dl(e) {
  const t = Ye(e.name), a = wa(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? $a(e.worktreeSelector) : void 0;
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
function Fl(e) {
  const t = Ye(e.groupName), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? $a(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new ue({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, d) => {
    const i = Ye(s.name), c = wa(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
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
const xc = 65536;
g({
  text: o().min(1).max(xc)
}).strict();
g({
  ok: A(),
  error: o().optional()
}).strict();
export {
  wc as $,
  Io as A,
  re as B,
  pn as BROADCAST_MENTION_ALIASES,
  Uc as C,
  pa as D,
  We as E,
  ka as F,
  Lc as G,
  Gr as H,
  Fc as I,
  ro as J,
  po as K,
  pr as L,
  Ln as M,
  Qn as MATH_EXPLAINER_TEMPLATES,
  jn as MATH_EXPLAINER_TEMPLATE_IDS,
  Oc as ManimConnectorProbeResultSchema,
  Wn as MathExplainerEdgeSchema,
  qn as MathExplainerNodeSchema,
  Ue as MathExplainerSceneSchema,
  io as MathExplainerTemplateIdSchema,
  _o as N,
  Ce as O,
  sn as OvsChatActionSchema,
  lt as P,
  Te as ProjectDocumentSchema,
  Od as ProjectSettingsSchema,
  Zc as Q,
  j as R,
  li as S,
  ci as T,
  mi as U,
  fa as V,
  Bc as W,
  ua as X,
  Ia as Y,
  Xd as Z,
  oi as _,
  J as a,
  vl as a$,
  hr as a0,
  jc as a1,
  qc as a2,
  vn as a3,
  Cl as a4,
  Re as a5,
  Oe as a6,
  _n as a7,
  yl as a8,
  aa as a9,
  ie as aA,
  Mn as aB,
  ho as aC,
  La as aD,
  cl as aE,
  Sl as aF,
  ts as aG,
  as as aH,
  ga as aI,
  Wc as aJ,
  Ti as aK,
  xi as aL,
  wi as aM,
  Fi as aN,
  kn as aO,
  Al as aP,
  Tl as aQ,
  Xe as aR,
  Ca as aS,
  xl as aT,
  Dt as aU,
  sr as aV,
  Xc as aW,
  Qc as aX,
  ar as aY,
  bl as aZ,
  jd as a_,
  Ot as aa,
  Rt as ab,
  qa as ac,
  ll as ad,
  ut as ae,
  dl as af,
  nl as ag,
  Ma as ah,
  Co as ai,
  Vc as aj,
  Kc as ak,
  an as al,
  xa as am,
  Hr as an,
  tl as ao,
  Lt as ap,
  jr as aq,
  _l as ar,
  Il as as,
  Xr as at,
  Yr as au,
  Jc as av,
  Lr as aw,
  Ft as ax,
  ye as ay,
  Tc as az,
  et as b,
  kl as b0,
  fd as b1,
  Md as b2,
  pl as b3,
  bd as b4,
  ml as b5,
  al as b6,
  Dl as b7,
  $l as b8,
  Ml as b9,
  Nl as bA,
  Ye as bB,
  rl as bC,
  Nc as bD,
  Yc as bE,
  Dc as bF,
  yc as bG,
  Fl as ba,
  wl as bb,
  Ol as bc,
  Pl as bd,
  Hc as be,
  il as bf,
  El as bg,
  sa as bh,
  de as bi,
  lo as bj,
  gd as bk,
  Rc as bl,
  Bi as bm,
  Nn as bn,
  te as bo,
  dn as bp,
  Gc as bq,
  sl as br,
  Un as bs,
  ol as bt,
  Mc as bu,
  Rl as bv,
  cn as bw,
  Ut as bx,
  ja as by,
  ue as bz,
  $t as c,
  hl as createBlankStudioProject,
  gl as createInitialProject,
  Vn as d,
  zn as detectMathExplainerInjection,
  Bn as e,
  vd as extractRawMentionHandles,
  Pd as f,
  Qt as findForbiddenPrototypeKey,
  hi as g,
  Pc as getMathExplainerTemplate,
  L as h,
  M as i,
  Kr as j,
  el as k,
  go as l,
  ha as m,
  vo as n,
  ko as o,
  fl as orcaHistoryFingerprint,
  Vt as p,
  td as parseOvsActionsFromReply,
  bo as q,
  zc as r,
  ul as routeRoomMessage,
  ge as s,
  mr as t,
  ai as u,
  Qd as v,
  $c as w,
  At as x,
  ur as y,
  ma as z
};
