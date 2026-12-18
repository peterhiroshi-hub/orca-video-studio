/* Bundled offline from IcestoneTech/video-studio-core@2b63e009d951abbba756c12be739a3e3306931fa (@ovs/workbench-ui) */
import { s as a, e as b, o as f, n as p, b as v, a as S, c as vi, Z as G, r as K, u as ue, d as ye, l as O, t as ki, f as Ce } from "./zod-vendor.js";
const Zt = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), yi = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], Ci = b(yi), Ai = f({
  enabled: v().default(!1),
  intensity: p().finite().min(0).max(5).default(1.2),
  luminanceThreshold: p().finite().min(0).max(1).default(0.35),
  radius: p().finite().min(0).max(2).default(0.65)
}).strict(), Ti = f({
  enabled: v().default(!1),
  intensity: p().finite().min(0).max(1).default(0.35),
  delayMinSec: p().finite().min(0).max(10).default(0.4),
  delayMaxSec: p().finite().min(0).max(10).default(1.2)
}).strict(), Ri = f({
  enabled: v().default(!1),
  opacity: p().finite().min(0).max(1).default(0.18),
  premultiply: v().default(!0)
}).strict(), Ei = f({
  enabled: v().default(!1),
  focusDistance: p().finite().min(0).max(1).default(0.02),
  focalLength: p().finite().min(1e-3).max(1).default(0.045),
  bokehScale: p().finite().min(0).max(12).default(2.4)
}).strict(), xi = f({
  enabled: v().default(!1),
  offset: p().finite().min(0).max(1).default(0.32),
  darkness: p().finite().min(0).max(1).default(0.55)
}).strict(), Ni = f({
  enabled: v().default(!1),
  density: p().finite().min(0).max(1).default(0.92),
  decay: p().finite().min(0).max(1).default(0.9),
  weight: p().finite().min(0).max(1).default(0.38),
  exposure: p().finite().min(0).max(2).default(0.55)
}).strict(), Xt = f({
  bloom: Ai.default({}),
  glitch: Ti.default({}),
  noise: Ri.default({}),
  depthOfField: Ei.default({}),
  vignette: xi.default({}),
  godRays: Ni.default({})
}).strict(), Tm = Object.freeze(
  Xt.parse({})
);
function Rm(e) {
  return Xt.parse(e ?? {});
}
const Mi = f({
  presetId: Ci,
  headline: a().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: a().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: Zt.default("#38BDF8"),
  cameraOrbitDeg: p().finite().min(-180).max(180).default(24),
  fov: p().finite().min(20).max(110).default(45),
  fontScale: p().finite().min(0.4).max(3).default(1),
  postprocessing: Xt.default({}),
  durationSec: p().finite().min(0.5).max(30).default(3)
}).strict(), Oi = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], Pi = b(
  Oi
), $i = f({
  label: a().trim().min(1).max(24),
  value: p().finite().min(0).max(1e6)
}).strict(), wi = f({
  title: a().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: a().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: Zt.default("#38BDF8"),
  secondaryColor: Zt.default("#A78BFA"),
  textColor: Zt.default("#F8FAFC"),
  bpm: p().finite().min(40).max(240).default(120),
  beatTimesSec: S(p().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: S(a().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: S($i).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: S(a().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: b(["bar", "line"]).default("bar"),
  durationSec: p().finite().min(0.5).max(30).default(3),
  transparentBg: v().default(!0)
}).strict(), Em = f({
  templateId: Pi,
  params: wi.default({})
}).strict(), Di = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Li = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function Ia(e, t = "$", o = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || o.has(e))
    return null;
  if (o.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = Ia(e[n], `${t}[${n}]`, o);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (Li.has(n))
      return `${t}.${n}`;
    const r = e[n], s = Ia(r, `${t}.${n}`, o);
    if (s) return s;
  }
  return null;
}
const Fi = Object.freeze([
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
function Ui(e) {
  for (const t of Fi)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Ye(e, t) {
  return a().trim().min(e).max(t).superRefine((o, n) => {
    const r = Ui(o);
    r && n.addIssue({
      code: G.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const _a = a().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), Bi = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], Fo = b(Bi), Zi = f({
  id: _a,
  label: Ye(1, 48),
  layer: p().int().min(0).max(5).optional()
}).strict(), Vi = f({
  from: _a,
  to: _a,
  label: Ye(0, 32).optional()
}).strict(), Gi = S(p().finite().min(-1e6).max(1e6)).min(1).max(6), Hi = f({
  templateId: Fo,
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
  nodes: S(Zi).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: S(Vi).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: S(Gi).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: Di.default("#38BDF8"),
  durationSec: p().finite().min(0.5).max(30).default(4),
  preferManim: v().optional()
}).strict(), Xe = vi().superRefine((e, t) => {
  const o = Ia(e);
  o && t.addIssue({
    code: G.custom,
    message: `Forbidden prototype pollution key at ${o}`
  });
}).pipe(Hi), xm = f({
  available: v(),
  healthy: v(),
  version: a().max(120).nullable(),
  binaryPath: a().max(512).nullable(),
  reason: a().max(400),
  checkedAt: a().min(1).max(64)
}).strict();
function Ot(e) {
  return Object.freeze(Xe.parse(e));
}
const ji = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: Ot({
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
    defaultScene: Ot({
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
    defaultScene: Ot({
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
    defaultScene: Ot({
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
]), Ki = new Map(
  ji.map((e) => [e.id, e])
);
function Nm(e) {
  const t = Fo.parse(e), o = Ki.get(t);
  if (!o)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return o;
}
const st = 1e-6, kt = Number.MAX_SAFE_INTEGER, ee = f({
  value: p().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: p().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(st, {
    message: `RationalTime.rate must be >= ${st}`
  }).max(kt, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), pe = f({
  startTime: ee,
  duration: ee.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), zi = [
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
function Uo(e, t) {
  let o = rt(e), n = rt(t);
  for (; n !== 0n; ) {
    const r = o % n;
    o = n, n = r;
  }
  return o === 0n ? 1n : o;
}
function qi(e, t) {
  return e === 0n || t === 0n ? 0n : rt(e / Uo(e, t) * t);
}
function dt(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const o = t < 0n ? -1n : 1n, n = e * o, r = rt(t), s = Uo(n, r);
  return { num: n / s, den: r / s };
}
function Se(e) {
  if (!Number.isFinite(e) || e < st || e > kt)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${st}, ${kt}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of zi)
    if (Math.abs(e - l.approx) < 1e-6)
      return dt(l.num, l.den);
  const t = e.toString().toLowerCase(), [o = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = o.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : dt(i, 10n ** BigInt(-d));
}
function Qe(e, t) {
  const o = Number(e);
  if (!Number.isSafeInteger(o))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return o;
}
function Ne(e) {
  ee.parse(e);
  const t = Se(e.rate);
  return dt(BigInt(e.value) * t.den, t.num);
}
function P(e, t) {
  return ee.parse({ value: e, rate: t });
}
function B(e, t) {
  return pe.parse({ startTime: e, duration: t });
}
function xa(e, t, o) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (o === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return o === "floor" ? e < 0n ? n - 1n : n : o === "ceil" ? e > 0n ? n + 1n : n : rt(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function Na(e, t, o = "nearest") {
  ee.parse(e);
  const n = Se(t), r = Se(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, c = n.den * r.num, i = xa(s, c, o);
  return {
    value: Qe(i, "rescaleRationalTime"),
    rate: t
  };
}
function Wi(e, t) {
  const o = Ne(e), n = Ne(t), r = o.num * n.den, s = n.num * o.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function Bo(e, t, o, n) {
  ee.parse(e), ee.parse(t);
  const r = Se(e.rate), s = Se(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + o * BigInt(t.value), I = {
      value: Qe(u, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? I : Na(I, n, "nearest");
  }
  const c = Ne(e), i = Ne(t), d = dt(
    c.num * i.den + o * i.num * c.den,
    c.den * i.den
  );
  if (n !== void 0) {
    const u = Se(n), I = d.num * u.num, _ = d.den * u.den, T = xa(I, _, "nearest");
    return {
      value: Qe(T, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = qi(r.num, s.num), m = Number(l);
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
function yt(e, t, o) {
  return Bo(e, t, 1n, o);
}
function Mm(e, t, o) {
  return Bo(e, t, -1n, o);
}
function _e(e) {
  const t = Ne(e);
  return Number(t.num) / Number(t.den);
}
function Me(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const o = Se(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), h = BigInt(i.replace(".", "")) * s;
    return dt(h, m);
  })(), r = xa(n.num * o.num, n.den * o.den, "nearest");
  return {
    value: Qe(r, "secondsToRationalTime"),
    rate: t
  };
}
function Vt(e) {
  return pe.parse(e), yt(e.startTime, e.duration);
}
function ro(e, t) {
  return dt(e.num * t.den + t.num * e.den, e.den * t.den);
}
function co(e, t) {
  const o = e.num * t.den, n = t.num * e.den;
  return o < n ? -1 : o > n ? 1 : 0;
}
function Ma(e, t) {
  if (pe.parse(e), pe.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const o = Ne(e.startTime), n = ro(o, Ne(e.duration)), r = Ne(t.startTime), s = ro(r, Ne(t.duration));
  return co(o, s) < 0 && co(r, n) < 0;
}
function Pt(e) {
  return e.toString().padStart(2, "0");
}
function Om(e) {
  ee.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), o = e.value < 0, n = rt(BigInt(e.value)), r = n % t, s = n / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${o ? "-" : ""}${Pt(l)}:${Pt(d)}:${Pt(c)}:${Pt(r)}`;
}
const Yi = [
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
], Zo = b(Yi), Xi = b([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), Qi = f({
  smoothness: p().finite().min(0).max(1).optional(),
  strength: p().finite().min(0).max(1).optional(),
  squaresX: p().int().min(2).max(64).optional(),
  squaresY: p().int().min(2).max(64).optional(),
  colorHex: a().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), lo = f({
  id: a().trim().min(1),
  presetId: Zo,
  durationSec: p().finite().gt(0).max(30),
  durationFrames: p().int().positive().max(1800).optional(),
  easing: Xi.default("easeInOut"),
  params: Qi.optional()
}).strict(), Oa = Object.freeze([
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
]), Ji = new Map(Oa.map((e) => [e.presetId, e]));
function Pm() {
  return Oa;
}
function $m(e) {
  return Ji.get(e) ?? Oa[0];
}
const xt = b([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Vo = b([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), es = b([
  "candidate",
  "active",
  "rejected",
  "archived"
]), ts = b([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), Go = f({
  uri: a().min(1),
  kind: b(["video", "audio", "image", "generated", "missing"]),
  availableRange: pe.optional(),
  mimeType: a().min(1).optional(),
  metadata: K(a(), ue()).optional()
}), as = f({
  id: a().min(1),
  clipId: a().min(1),
  batchId: a().min(1).optional(),
  variantId: a().min(1).optional(),
  providerId: xt,
  label: a().min(1),
  status: es,
  mediaRef: Go,
  prompt: a().optional(),
  seed: p().int().optional(),
  score: p().min(0).max(1).optional(),
  createdAt: a().min(1)
}), Ho = f({
  id: a().min(1).default("beat_0"),
  time: ee,
  strength: p().finite().min(0).max(1),
  barIndex: p().int().nonnegative().default(0),
  beatIndex: p().int().nonnegative().default(0),
  isDownbeat: v(),
  bpmEstimate: p().finite().positive().optional()
}), os = f({
  id: a().min(1),
  range: pe,
  text: a().min(1),
  speaker: a().min(1).optional(),
  style: f({
    position: b(["bottom", "top", "center"]).default("bottom"),
    color: a().default("#FFFFFF"),
    fontSize: p().positive().default(24)
  }).optional()
}), jo = f({
  id: a().min(1),
  name: a().min(1),
  kind: ts,
  time: ee,
  duration: ee.optional(),
  color: a().optional(),
  note: a().optional(),
  beat: Ho.optional()
}), ns = f({
  id: a().min(1),
  name: a().min(1),
  sourceRange: pe,
  timelineStart: ee,
  mediaRef: Go,
  activeTakeId: a().min(1).nullable().optional(),
  takes: S(as).default([]),
  nodeGraphId: a().min(1).nullable().optional(),
  markers: S(jo).default([]),
  subtitleCues: S(os).default([]),
  beatMarkers: S(Ho).default([]),
  transitionIn: lo.optional(),
  transitionOut: lo.optional(),
  motion3D: Mi.optional(),
  mathExplainer: Xe.optional(),
  postprocessing: Xt.optional(),
  enabled: v().default(!0),
  metadata: K(a(), ue()).optional()
}), Ko = f({
  id: a().min(1),
  name: a().min(1),
  kind: Vo,
  clips: S(ns).default([]),
  markers: S(jo).default([]),
  muted: v().default(!1),
  hidden: v().optional(),
  enabled: v().optional(),
  solo: v().default(!1),
  locked: v().default(!1),
  metadata: K(a(), ue()).optional()
});
function zo(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function mo(e) {
  return !e.enabled || e.metadata?.transparentAlpha === !0 || e.metadata?.alphaHudOverlay && typeof e.metadata.alphaHudOverlay == "object" ? !1 : !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function is(e) {
  const t = e.filter(zo), o = t.filter((s) => s.kind === "video" && s.clips.some(mo)), n = o.flatMap((s) => s.clips.filter(mo)), r = t.filter((s) => s.kind === "audio").flatMap((s) => s.clips.filter((c) => c.enabled && (c.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(c.mediaRef.uri))));
  return { videoTracks: o, video: n, audio: r, all: [...n, ...r] };
}
function wm(e, t, o) {
  const n = e.filter((c) => c.kind === "subtitle" && zo(c)), r = is(e).video.reduce((c, i) => Math.max(c, yt(i.timelineStart, i.sourceRange.duration, t).value), 0), s = n.some((c) => c.solo);
  return n.filter((c) => !c.muted && (!s || c.solo)).flatMap((c) => c.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((d) => {
    const { startTime: l, duration: m } = d.range;
    if (!d.text.trim() || m.value <= 0) return [];
    const h = Na(l, t).value, u = yt(l, m, t).value, I = Math.max(0, h), _ = Math.min(r, u);
    return _ > I ? [{ cue: d, start: I, end: _ }] : [];
  })));
}
const ss = b([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), rs = b([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), ds = f({
  id: a().min(1),
  batchId: a().min(1),
  providerId: xt,
  modelName: a().min(1),
  status: ss,
  seed: p().int().optional(),
  costEstimateUsd: p().nonnegative().optional(),
  latencyMs: p().nonnegative().optional(),
  assetUri: a().min(1).optional(),
  thumbnailUri: a().min(1).optional(),
  error: a().optional(),
  createdAt: a().min(1),
  completedAt: a().min(1).optional()
}), Dm = f({
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: b(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  fps: p().positive().default(24),
  seed: p().int().optional(),
  referenceImageUri: a().min(1).optional(),
  providerOptions: K(a(), ue()).optional()
}), cs = f({
  id: a().min(1),
  projectId: a().min(1),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: b(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  providers: S(xt).min(1),
  variants: S(ds).default([]),
  status: rs,
  createdAt: a().min(1)
});
f({
  maxDurationSeconds: p().positive(),
  supportsImageToVideo: v(),
  supportsNegativePrompt: v(),
  supportsSeed: v(),
  maxConcurrentJobs: p().int().positive()
});
const V = p().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), Lm = b([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), qo = b([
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
const ls = b([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), ms = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Pa = f({
  id: a().min(1),
  displayName: a().min(1),
  tier: qo,
  connectorId: a().min(1),
  externalVoiceId: a().min(1),
  referenceSampleUri: a().min(1).optional(),
  language: a().regex(
    ms,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: p().finite().min(0.5).max(2),
  emotion: ls,
  pitchSemitones: p().finite().min(-6).max(6),
  locked: v()
}), us = f({
  enabled: v(),
  dialogueTrackIds: S(a().min(1)),
  bgmTrackIds: S(a().min(1)),
  attenuationDb: p().finite().max(0),
  attackMs: p().finite().nonnegative(),
  releaseMs: p().finite().nonnegative(),
  thresholdDb: p().finite().max(0)
}), Wo = ye([
  O(48e3),
  O(44100)
]), $a = f({
  sampleRateHz: Wo,
  targetLufs: p().finite(),
  truePeakDbtp: p().finite().max(0),
  loudnessRangeLu: p().finite().positive(),
  ducking: us
});
f({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  loudnessRangeLu: p().finite().nonnegative(),
  withinTolerance: v()
});
const ps = b([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Fm = f({
  word: a().min(1),
  startTime: ee,
  endTime: ee,
  confidence: p().finite().min(0).max(1)
}).superRefine((e, t) => {
  _e(e.endTime) < _e(e.startTime) && t.addIssue({
    code: G.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), fs = f({
  tier: qo,
  connectorId: a().min(1),
  measuredDriftMs: p().finite().nonnegative().optional()
}), Yo = f({
  id: a().min(1),
  kind: ps,
  videoTrackId: a().min(1),
  videoClipId: a().min(1),
  audioTrackId: a().min(1),
  audioClipId: a().min(1),
  videoTime: ee,
  audioTime: ee,
  toleranceMs: p().finite().positive().default(42),
  provenance: fs.optional()
}), Um = f({
  videoDurationMs: p().finite().nonnegative(),
  audioDurationMs: p().finite().nonnegative(),
  driftMs: p().finite().nonnegative(),
  fps: p().finite().positive(),
  sampleRateHz: Wo,
  maxAllowedDriftMs: p().finite().positive(),
  withinOneFrame: v(),
  measuredAt: a().min(1).optional()
}), Qt = b([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), hs = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], gs = /^clip:[A-Za-z0-9._:-]+$/, Is = /^track:[VAST][1-9]\d*$/, Nt = ye([
  b(hs),
  a().regex(
    Is,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  a().regex(
    gs,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), _s = b([
  "working",
  "waiting_approval",
  "idle"
]), Ss = f({
  x: p().finite().min(0).max(1),
  y: p().finite().min(0).max(1)
}), bs = f({
  botId: a().min(1),
  role: Qt,
  displayNameZh: a().min(1),
  colorHex: a().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: _s,
  targetAnchor: Nt,
  relativeOffset: Ss.optional(),
  actionBubbleZh: a().min(1),
  progressPct: p().finite().min(0).max(100).optional(),
  updatedAtIso: a().min(1),
  ttlMs: p().int().positive().default(8e3)
}), vs = f({
  id: a().min(1),
  botId: a().min(1),
  role: Qt,
  targetAnchor: Nt,
  summaryZh: a().min(1),
  timestampIso: a().min(1),
  proposalId: a().min(1).optional()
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
}), ks = b([
  "propose_only",
  "human_confirmed_apply"
]), ys = f({
  lutId: a().min(1).nullable().optional(),
  lutStrength: p().finite().min(0).max(1).optional(),
  exposure: p().finite().min(-2).max(2).optional(),
  contrast: p().finite().min(0.5).max(1.5).optional(),
  saturation: p().finite().min(0).max(2).optional(),
  temperature: p().finite().min(-1).max(1).optional(),
  tint: p().finite().min(-1).max(1).optional(),
  lift: p().finite().min(-0.5).max(0.5).optional(),
  gamma: p().finite().min(0.5).max(2).optional(),
  gain: p().finite().min(0.5).max(2).optional()
}), Cs = f({
  targetLufs: ye([O(-14), O(-16)]).optional(),
  duckingEnabled: v().optional(),
  duckingAttenuationDb: p().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: p().finite().min(0.5).max(2).optional()
}), As = b([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), Ts = f({
  action: As,
  trackId: a().min(1),
  clipId: a().min(1).optional(),
  payload: K(a(), ue())
}), be = f({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mode: ks,
  expectedRevision: V,
  gradeParams: ys.optional(),
  audioMixParams: Cs.optional(),
  timelineEdits: S(Ts).optional(),
  summaryZh: a().min(1).optional(),
  targetAnchor: Nt.optional()
}), Rs = b([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Es = b([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), xs = f({
  hostMode: Es,
  orcaRuntimeDetected: v(),
  connectedBotNames: S(a()),
  boundProjectPath: a().nullable(),
  liveSyncPhase: Rs,
  lastSyncAtIso: a().min(1).optional(),
  errorMessage: a().optional()
}), Bm = "orca plugin install peterhiroshi-hub/orca-video-studio", Xo = b([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), Zm = f({
  status: Xo,
  orcaAppInstalled: v(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: v(),
  pluginInstalled: v(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1)
}), Ns = b([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), Ms = f({
  status: Ns,
  repoFullName: a().min(1).optional(),
  branch: a().min(1).optional(),
  lastCommitSha: a().min(1).optional(),
  lastCommitSummary: a().optional(),
  pendingChangeSummary: S(a()).optional(),
  openPrUrl: a().min(1).optional(),
  authGuidanceText: a().optional(),
  managedByBot: v(),
  lastSyncedAtIso: a().min(1).optional()
}), Os = b([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Ps = b(["private", "public"]), $s = f({
  action: Os,
  projectFilePath: a().min(1),
  repoFullName: a().min(1).optional(),
  visibility: Ps.optional(),
  branchName: a().min(1).optional(),
  commitMessage: a().min(1).optional(),
  prTitle: a().min(1).optional(),
  prBody: a().optional(),
  includeExports: v().default(!0)
}).strict(), Vm = [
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
], ws = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Gm(e) {
  const t = e.projectFilePath.trim(), o = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!o)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : ws).map((i, d) => {
    const l = Be[i];
    return `${d + 1}. ${l.displayNameZh}（\`${l.role}\`，锚点 \`${l.defaultAnchor}\`）：${l.responsibilityZh}`;
  }), s = [
    "【Orca Video Studio 多 Bot 协同剪辑任务】",
    ...e.projectName?.trim() ? [`项目名称：${e.projectName.trim()}`] : [],
    `工程文件绝对路径：${t}`,
    `创作意图：${o}`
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
const Qo = b([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset",
  "3d_model",
  "3d",
  "audio"
]), uo = {
  character: "assets/characters",
  product_sku: "assets/products",
  scene: "assets/scenes",
  "3d_model": "assets/3d",
  "3d": "assets/3d",
  audio: "assets/audio",
  brand_palette: "assets/palettes",
  lut_preset: "assets/luts"
};
function Hm(e) {
  if (!Object.prototype.hasOwnProperty.call(uo, e))
    throw new Error(`Unsupported asset reference kind: "${String(e)}"`);
  return uo[e];
}
const wa = b([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Ds = /^[0-9a-fA-F]{64}$/, Ls = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Jo = f({
  id: a().min(1),
  kind: Qo,
  name: a().min(1),
  description: a(),
  canonicalTraitTokens: S(a().min(1)).default([]),
  referenceUris: S(a().min(1)).default([]),
  contentSha256: a().regex(
    Ds,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: S(
    a().regex(
      Ls,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: a().min(1).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: wa.optional(),
  metadata: K(a(), ue()).optional()
}), Fs = b(["project", "track", "clip"]), Us = b(["strict", "guided"]), en = f({
  id: a().min(1),
  assetId: a().min(1),
  scope: Fs,
  targetId: a().min(1).optional(),
  strength: Us,
  weight: p().finite().min(0).max(1),
  enabled: v()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: G.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
b([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
b(["error", "warning"]);
const po = {
  project: 1,
  track: 2,
  clip: 3
}, Bs = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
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
function na(e) {
  return We(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Zs(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function jm(e, t, o = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const m of e)
    n.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!Zs(m, o))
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
    let u = h[0], I = po[u.scope];
    const _ = [];
    for (let k = 1; k < h.length; k += 1) {
      const R = h[k], g = po[R.scope];
      g > I ? (u = R, I = g, _.length = 0) : g === I && (_.push(u), u = R);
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
    const T = h.filter((k) => k.id !== u.id).map((k) => k.id), C = n.get(m) ?? null;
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
    else if (Bs.has(C.kind)) {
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
        lock: na(u),
        asset: C ? na(C) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...T])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: na(o),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const Vs = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Gs = b([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), Hs = b(["16:9", "9:16", "1:1"]), js = ye([
  O(-14),
  O(-16)
]), Ks = b([
  "auto_progressive",
  "builtin_baseline_only"
]), zs = f({
  shotIndex: p().int().nonnegative(),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  framing: wa,
  cameraMotion: Gs,
  visualSummary: a().min(1),
  voiceoverLine: a().optional(),
  onScreenText: a().optional(),
  cutOnBeat: v()
}), qs = f({
  id: a().min(1),
  sourceVideoUri: a().min(1),
  durationSec: p().finite().positive(),
  fps: p().finite().positive().min(st).max(kt),
  aspectRatio: Hs,
  estimatedBpm: p().finite().positive(),
  dominantPaletteHex: S(
    a().regex(
      Vs,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: a().min(1),
  shots: S(zs)
}), Ws = f({
  breakdownId: a().min(1),
  targetBrandName: a().min(1),
  targetAssetIds: S(a().min(1)),
  targetVoiceProfileId: a().min(1),
  targetLufs: js,
  executionMode: Ks
}), It = ki([p(), p(), p()]), Da = f({
  lift: It.default([0, 0, 0]),
  gamma: It.default([1, 1, 1]),
  gain: It.default([1, 1, 1]),
  exposure: p().min(-6).max(6).default(0),
  contrast: p().min(0).max(3).default(1),
  saturation: p().min(0).max(3).default(1),
  temperature: p().min(-100).max(100).default(0),
  tint: p().min(-100).max(100).default(0),
  highlights: p().min(-1).max(1).default(0),
  shadows: p().min(-1).max(1).default(0),
  lutIntensity: p().min(0).max(1).default(1)
}), tn = Da.parse({}), La = f({
  id: a().min(1),
  title: a().min(1),
  size: p().int().min(2).max(65),
  domainMin: It.default([0, 0, 0]),
  domainMax: It.default([1, 1, 1]),
  data: S(p().finite())
}).superRefine((e, t) => {
  const o = e.size * e.size * e.size * 3;
  e.data.length !== o && t.addIssue({
    code: G.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${o}), received ${e.data.length}`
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
b([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const Ys = b([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Xs = f({
  x: p().finite(),
  y: p().finite()
}), je = f({
  id: a().min(1),
  label: a().min(1),
  position: Xs,
  enabled: v().default(!0)
}), Qs = je.extend({
  kind: O("input"),
  params: f({
    sourceSlot: a().min(1).default("primary")
  })
}), Js = je.extend({
  kind: O("color_grade"),
  params: Da
}), er = je.extend({
  kind: O("lut_3d"),
  params: f({
    lutId: a().min(1).nullable(),
    intensity: p().min(0).max(1).default(1)
  })
}), tr = je.extend({
  kind: O("transform"),
  params: f({
    translateX: p().finite().default(0),
    translateY: p().finite().default(0),
    scaleX: p().finite().default(1),
    scaleY: p().finite().default(1),
    rotationDeg: p().finite().default(0),
    opacity: p().min(0).max(1).default(1)
  })
}), ar = je.extend({
  kind: O("blend"),
  params: f({
    mode: Ys.default("normal"),
    opacity: p().min(0).max(1).default(1)
  })
}), or = je.extend({
  kind: O("blur"),
  params: f({
    radius: p().min(0).max(256).default(0),
    direction: b(["both", "horizontal", "vertical"]).default("both")
  })
}), nr = je.extend({
  kind: O("output"),
  params: f({
    colorspace: b(["rec709", "srgb", "p3"]).default("rec709")
  })
}), ir = Ce("kind", [
  Qs,
  Js,
  er,
  tr,
  ar,
  or,
  nr
]), sr = f({
  id: a().min(1),
  fromNodeId: a().min(1),
  fromPort: a().min(1).default("out"),
  toNodeId: a().min(1),
  toPort: a().min(1).default("in")
}), an = f({
  id: a().min(1),
  name: a().min(1),
  nodes: S(ir),
  edges: S(sr)
});
function Fa(e, t, o = 2) {
  const n = [], r = Math.max(1, o - 1);
  for (let s = 0; s < o; s++)
    for (let c = 0; c < o; c++)
      for (let i = 0; i < o; i++)
        n.push(i / r, c / r, s / r);
  return La.parse({
    id: e,
    title: t,
    size: o,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const $e = "1.0.0", Sa = "1.0.0", se = "ovs.bridge.v1";
b([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const ve = b(["human-workbench", "orca-plugin"]), Ae = b(["propose_only", "commit"]), on = f({
  anchorKind: O("committed_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: pe
}), nn = f({
  anchorKind: O("committed_range"),
  trackId: a().min(1),
  timelineRange: pe
}), sn = f({
  anchorKind: O("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1)
});
Ce("anchorKind", [
  on,
  nn,
  sn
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
const rr = Ce("anchorKind", [
  on,
  nn
]), fo = f({
  bridgeProtocolVersion: O(Sa),
  coreSchemaVersion: O($e),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedProjectRevision: V,
  targetAnchor: rr,
  candidateRef: sn,
  reason: a().optional()
}), Ua = b([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function ba(e) {
  return e === "mock" ? "comfyui" : e;
}
const rn = b([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), dr = b(["Video", "Audio", "Subtitle"]), cr = b([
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
const Ba = f({
  anchorKind: O("saved_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: pe
}), dn = f({
  anchorKind: O("saved_range"),
  trackId: a().min(1),
  timelineRange: pe
}), cn = f({
  anchorKind: O("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1),
  trackId: a().min(1).optional(),
  clipId: a().min(1).optional()
}), lr = Ce("anchorKind", [
  Ba,
  dn,
  cn
]), mr = f({
  entityKind: O("saved_clip"),
  clipId: a().min(1),
  trackId: a().min(1),
  name: a().min(1),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  sourceBatchId: a().min(1).nullable(),
  sourceTakeId: a().min(1).nullable(),
  model: Ua.nullable(),
  modelName: a().min(1).nullable().optional(),
  gradePreset: rn,
  lutIntensity: p().min(0).max(1)
}), ur = f({
  id: a().min(1),
  trackId: a().min(1),
  coreTrackId: a().min(1),
  name: a().min(1),
  kind: dr,
  clipIds: S(a().min(1)),
  clips: S(mr)
}), ln = f({
  entityKind: O("candidate_take"),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1),
  providerId: xt,
  model: Ua,
  modelName: a().min(1).optional(),
  prompt: a().min(1),
  status: cr,
  durationSec: p().finite().positive(),
  score: p().min(0).max(1),
  latencyMs: p().nonnegative(),
  seed: p().int(),
  previewSummary: a().min(1),
  promotedClipId: a().min(1).nullable(),
  assetUri: a().min(1).optional()
}), pr = f({
  batchId: a().min(1),
  prompt: a().min(1),
  status: a().min(1),
  mode: b(["core-linked", "standalone"]),
  createdAt: p().int().nonnegative(),
  models: S(Ua),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  providers: S(xt),
  takes: S(ln)
}), fr = f({
  mode: b(["core-linked", "standalone"]),
  workbenchUrl: a().min(1),
  reachable: v(),
  lastCheckedAt: p().int().nonnegative(),
  note: a()
}), hr = f({
  schemaVersion: O(se),
  coreSchemaVersion: O($e),
  projectId: a().min(1),
  projectEpoch: a().min(1),
  projectName: a().min(1),
  fps: p().finite().positive(),
  revision: V,
  activeGradePreset: rn,
  bridge: fr,
  playhead: ee,
  selectionAnchor: lr.nullable(),
  tracks: S(ur),
  batches: S(pr),
  activeTakes: K(a(), a().nullable()),
  updatedAt: p().int().nonnegative()
}), gr = Ce("anchorKind", [
  Ba,
  dn
]), mn = f({
  schemaVersion: O(se),
  operation: b(["studio.promote_take", "ovs_promote_take"]),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  targetAnchor: gr,
  candidateRef: cn,
  reason: a().optional()
}), un = f({
  schemaVersion: O(se).optional(),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1).optional(),
  targetTrackId: a().min(1).optional(),
  expectedRevision: V,
  expectedProjectId: a().min(1).optional(),
  clipName: a().min(1).optional(),
  actor: ve.optional(),
  applyMode: Ae.optional(),
  reason: a().optional()
});
ye([
  mn,
  un
]);
f({
  schemaVersion: O(se),
  operation: b(["studio.update_grade", "ovs_update_grade"]),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  targetAnchor: Ba,
  graphId: a().min(1),
  nodeId: a().min(1),
  gradeParams: Da.partial(),
  reason: a().optional()
});
const Ir = f({
  schemaVersion: O(se),
  operation: b(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  assetReference: Jo.optional(),
  lock: en,
  reason: a().optional()
}), _r = f({
  schemaVersion: O(se),
  operation: b(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  voiceProfile: Pa,
  audioMixSpec: $a.optional(),
  reason: a().optional()
}), Sr = f({
  schemaVersion: O(se),
  operation: b(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  syncAnchor: Yo,
  reason: a().optional()
});
f({
  schemaVersion: O(se),
  operation: b([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: ve.optional(),
  projectId: a().min(1).optional(),
  capability: a().min(1).optional()
});
const br = f({
  schemaVersion: O(se),
  operation: b([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  connectorId: a().min(1).optional(),
  capability: a().min(1),
  toolName: a().min(1).optional(),
  args: K(a(), ue()),
  reason: a().optional()
}), pn = f({
  schemaVersion: O(se),
  operation: b(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: ve,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  patch: be,
  reason: a().optional()
}).strict(), fn = f({
  schemaVersion: O(se),
  operation: b(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: ve,
  applyMode: Ae.default("propose_only"),
  projectId: a().min(1),
  expectedRevision: V,
  request: $s,
  reason: a().optional()
}).strict();
ye([
  Ir,
  _r,
  Sr,
  br,
  pn,
  fn
]);
function ho(e, t) {
  const o = (t ? e.nodeGraphs.find((c) => c.id === t) : void 0) ?? e.nodeGraphs[0];
  let n = 0, r = o?.name ?? "";
  if (o) {
    const c = o.nodes.find((i) => i.kind === "lut_3d");
    if (c && c.kind === "lut_3d") {
      n = c.params.intensity;
      const i = c.params.lutId ? e.luts.find((d) => d.id === c.params.lutId) : void 0;
      i && (r = `${r} ${i.title}`);
    } else {
      const i = o.nodes.find((d) => d.kind === "color_grade");
      i && i.kind === "color_grade" && (n = i.params.lutIntensity);
    }
  }
  const s = r.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: n } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: n } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: n } : { preset: "rec709", lutIntensity: n };
}
function vr(e) {
  const t = /* @__PURE__ */ new Map(), o = [];
  let n = 0, r = 0, s = 0;
  for (const c of e.tracks)
    if (c.kind !== "take-candidates") {
      if (c.kind === "video") {
        n += 1;
        const i = `V${n}`;
        t.set(c.id, i), o.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Video"
        });
      } else if (c.kind === "audio") {
        r += 1;
        const i = `A${r}`;
        t.set(c.id, i), o.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Audio"
        });
      } else if (c.kind === "subtitle") {
        s += 1;
        const i = `S${s}`;
        t.set(c.id, i), o.push({
          coreTrack: c,
          companionTrackId: i,
          companionKind: "Subtitle"
        });
      }
    }
  return { coreToCompanion: t, companionTracks: o };
}
function go(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function hn(e) {
  const t = [];
  for (const s of e.tracks)
    for (const c of s.clips)
      for (const i of c.takes)
        t.push({ take: i, clip: c, track: s });
  const o = /* @__PURE__ */ new Map(), n = [], r = /* @__PURE__ */ new Set();
  for (const s of e.generationBatches) {
    const c = [];
    for (const i of s.variants) {
      const d = t.find(
        (I) => !r.has(I.take.id) && I.take.batchId === s.id && (I.take.variantId === i.id || I.take.variantId === void 0 && I.take.id === i.id)
      ), l = d?.take.id ?? i.id;
      d && r.add(d.take.id);
      const m = d ? go(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", h = d && d.take.status === "active" ? d.clip.id : null, u = ln.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: ba(i.providerId),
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
    o.set(s.id, c);
  }
  for (const s of t)
    r.has(s.take.id) || n.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: go(s.take.status),
      durationSec: _e(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: o, entries: n };
}
function kr(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const o = t.clips.find((n) => n.id === e.selectedClipId);
    if (o) {
      if (t.kind === "take-candidates") {
        const n = o.takes.find((s) => s.status === "candidate") ?? o.takes[0];
        if (n?.batchId && n.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: n.batchId,
            variantId: n.variantId,
            takeId: n.id
          };
        const r = o.metadata;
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
        clipId: o.id,
        timelineRange: B(o.timelineStart, o.sourceRange.duration)
      };
    }
  }
  return null;
}
function yr(e, t) {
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
function Km(e) {
  const t = {};
  for (const I of e.tracks)
    if (I.kind !== "take-candidates")
      for (const _ of I.clips)
        t[_.id] = _.activeTakeId ?? null;
  const o = Date.parse(e.updatedAt), n = Number.isFinite(o) && o >= 0 ? Math.trunc(o) : 0, { coreToCompanion: r, companionTracks: s } = vr(e), { byBatch: c } = hn(e), i = e.selectedClipId ? e.tracks.flatMap((I) => I.clips).find((I) => I.id === e.selectedClipId) : void 0, { preset: d } = ho(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const I of e.generationBatches)
    for (const _ of I.variants)
      l.set(_.id, _.modelName);
  const m = s.map(
    ({ coreTrack: I, companionTrackId: _, companionKind: T }) => ({
      id: _,
      trackId: _,
      coreTrackId: I.id,
      name: I.name,
      kind: T,
      clipIds: I.clips.map((C) => C.id),
      clips: I.clips.map((C) => {
        const k = C.activeTakeId ? C.takes.find((E) => E.id === C.activeTakeId) : void 0, { preset: R, lutIntensity: g } = ho(
          e,
          C.nodeGraphId
        ), N = k ? ba(k.providerId) : null, A = k ? (k.variantId ? l.get(k.variantId) : void 0) ?? k.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: C.id,
          trackId: _,
          name: C.name,
          startSec: _e(C.timelineStart),
          durationSec: _e(C.sourceRange.duration),
          sourceBatchId: k?.batchId ?? null,
          sourceTakeId: C.activeTakeId ?? null,
          model: N,
          modelName: A,
          gradePreset: R,
          lutIntensity: g
        };
      })
    })
  ), h = e.generationBatches.map((I) => {
    const _ = Date.parse(I.createdAt), T = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, C = Array.from(
      new Set(I.providers.map(ba))
    );
    return {
      batchId: I.id,
      prompt: I.prompt,
      status: I.status,
      mode: "core-linked",
      createdAt: T,
      models: C,
      targetTrackId: I.targetTrackId ? r.get(I.targetTrackId) ?? I.targetTrackId : void 0,
      targetClipId: I.targetClipId,
      providers: I.providers,
      takes: c.get(I.id) ?? []
    };
  }), u = kr(e);
  return hr.parse({
    schemaVersion: se,
    coreSchemaVersion: $e,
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
    selectionAnchor: yr(u, r),
    tracks: m,
    batches: h,
    activeTakes: t,
    updatedAt: n
  });
}
function Io(e, t) {
  if (!t)
    return e.tracks.find((s) => s.kind === "video");
  const o = e.tracks.find((s) => s.id === t);
  if (o) return o;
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
function _o(e, t, o, n) {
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
  if (o !== void 0 && e.variantId !== o)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${n}" has variantId "${String(e.variantId ?? "none")}", not "${o}"`
    };
  const r = o ?? e.variantId;
  return r ? { ok: !0, entry: e, variantId: r } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${n}" is missing variantId provenance`
  };
}
function zm(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const o = e;
  if ("schemaVersion" in o && o.schemaVersion !== void 0 && o.schemaVersion !== se)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const { entries: n } = hn(t);
  if ("targetAnchor" in o || "candidateRef" in o || "operation" in o) {
    const T = o.targetAnchor, C = typeof T == "object" && T !== null ? T.anchorKind : void 0;
    if (C !== "saved_clip" && C !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(C)}"`
      };
    const k = o.candidateRef;
    if (typeof k == "object" && k !== null && k.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(k.anchorKind)}"`
      };
    const R = mn.safeParse(e);
    if (!R.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: R.error.issues.map((y) => y.message).join("; ")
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
    const N = Io(t, g.targetAnchor.trackId);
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
    let A;
    if (g.targetAnchor.anchorKind === "saved_clip") {
      const y = g.targetAnchor.clipId, D = N.clips.find((M) => M.id === y);
      if (!D)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${y}" not found on track "${N.id}"`
        };
      A = {
        anchorKind: "committed_clip",
        trackId: N.id,
        clipId: D.id,
        timelineRange: g.targetAnchor.timelineRange
      };
    } else
      A = {
        anchorKind: "committed_range",
        trackId: N.id,
        timelineRange: g.targetAnchor.timelineRange
      };
    const E = n.find(
      (y) => y.takeId === g.candidateRef.takeId && y.batchId === g.candidateRef.batchId && y.variantId === g.candidateRef.variantId
    ) ?? n.find(
      (y) => y.takeId === g.candidateRef.takeId && y.batchId === g.candidateRef.batchId
    ) ?? n.find((y) => y.takeId === g.candidateRef.takeId), $ = _o(
      E,
      g.candidateRef.batchId,
      g.candidateRef.variantId,
      g.candidateRef.takeId
    );
    return $.ok ? { ok: !0, proposal: fo.parse({
      bridgeProtocolVersion: Sa,
      coreSchemaVersion: $e,
      actor: g.actor,
      applyMode: g.applyMode,
      projectId: g.projectId,
      expectedProjectRevision: g.expectedRevision,
      targetAnchor: A,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: g.candidateRef.batchId,
        variantId: $.variantId,
        takeId: g.candidateRef.takeId
      },
      reason: g.reason
    }), committed: !1 } : $;
  }
  const s = un.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((T) => T.message).join("; ")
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
  const l = Io(t, c.targetTrackId);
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
    (T) => T.takeId === c.takeId && T.batchId === c.batchId && T.variantId === c.variantId
  ) : void 0) ?? n.find((T) => T.takeId === c.takeId && T.batchId === c.batchId) ?? n.find((T) => T.takeId === c.takeId), h = _o(
    m,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!h.ok)
    return h;
  const u = (c.clipName ? l.clips.find((T) => T.name === c.clipName) : void 0) ?? (h.entry.ownerClipId ? l.clips.find((T) => T.id === h.entry.ownerClipId) : void 0) ?? (h.entry.batchTargetClipId ? l.clips.find((T) => T.id === h.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((T) => T.id === t.selectedClipId) : void 0) ?? l.clips[0], I = u ? {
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
      P(
        Math.max(
          1,
          Me(
            h.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: fo.parse({
    bridgeProtocolVersion: Sa,
    coreSchemaVersion: $e,
    actor: i,
    applyMode: d,
    projectId: t.id,
    expectedProjectRevision: c.expectedRevision,
    targetAnchor: I,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: c.batchId,
      variantId: h.variantId,
      takeId: c.takeId
    },
    reason: c.reason
  }), committed: !1 };
}
function Cr(e, t, o, n, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== se)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(s.schemaVersion)}`
    };
  const c = o.safeParse(e);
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
function qm(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const o = t;
  if (o.schemaVersion !== se)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const n = pn.safeParse(t);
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
function Wm(e, t) {
  return Cr(
    t,
    e,
    fn,
    "ovs_github_sync_action"
  );
}
const Ar = b([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Tr = b([
  "manual_only",
  "authorized_bot_auto"
]), Rr = b([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Er = f({
  trackId: a().min(1),
  clipId: a().min(1),
  paramGroup: Rr
}), gn = f({
  avSyncAndBeatScore: p().finite().min(0).max(100),
  assetConsistencyScore: p().finite().min(0).max(100),
  broadcastAudioScore: p().finite().min(0).max(100),
  narrativeIntegrityScore: p().finite().min(0).max(100),
  weightedTotal: p().finite().min(0).max(100),
  hardViolations: S(a().min(1))
}), xr = b([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), qt = f({
  candidateId: a().min(1),
  origin: xr,
  authorBotIds: S(a().min(1)).min(1),
  hasDestructiveDelete: v(),
  hasNarrativeRewrite: v().optional(),
  score: gn,
  summaryZh: a().min(1),
  patchPayload: be
}), Jt = f({
  mode: Tr.default("manual_only"),
  allowedArbiterBotIds: S(a().min(1)).default([]),
  minOutcomeScore: p().finite().min(0).max(100).default(85),
  minLeadMargin: p().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: O(!0).default(!0),
  requireZeroHardViolations: O(!0).default(!0)
}), va = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Nr = ye([
  O("human_manual"),
  a().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), In = f({
  auditId: a().min(1),
  conflictId: a().min(1),
  resolvedBy: Nr,
  conflictingActors: S(a().min(1)),
  chosenCandidateId: a().min(1),
  scoreDeltaSummary: a().min(1),
  rationaleZh: a().min(1),
  preMergeSnapshotId: a().min(1),
  resolvedAtIso: a().min(1),
  appliedRevision: V.optional(),
  policySnapshot: Jt.optional()
}), _n = f({
  snapshotId: a().min(1),
  conflictId: a().min(1),
  auditId: a().min(1),
  capturedAtIso: a().min(1),
  baseRevision: V,
  tracks: S(Ko),
  nodeGraphs: S(an),
  luts: S(La),
  audioMixSpec: $a.optional(),
  voiceProfiles: S(Pa).optional(),
  pendingBotPatches: S(be),
  rolledBackProposals: S(be)
}), Mr = b([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Or = f({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mergedAtIso: a().min(1),
  reasonCode: O("CASCADING_CONFLICT")
}), nt = f({
  conflictId: a().min(1),
  domains: S(Ar).min(1),
  baseRevision: V,
  status: Mr,
  touchedKeys: S(Er),
  sourcePatches: S(be).min(1),
  candidates: S(qt).min(1),
  recommendedCandidateId: a().min(1).nullable(),
  leadMargin: p().finite(),
  rationaleZh: a().min(1),
  failingQcItemsZh: S(a().min(1)).optional(),
  cascadingConflict: v().optional(),
  cascadingEvents: S(Or).optional(),
  createdAtIso: a().min(1),
  updatedAtIso: a().min(1),
  resolvedAuditId: a().min(1).optional()
}), Pr = new Uint32Array([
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
function Ee(e) {
  const t = [];
  for (let o = 0; o < e.length; o += 1) {
    let n = e.charCodeAt(o);
    if (n < 128)
      t.push(n);
    else if (n < 2048)
      t.push(192 | n >> 6, 128 | n & 63);
    else if (n >= 55296 && n <= 56319 && o + 1 < e.length && e.charCodeAt(o + 1) >= 56320 && e.charCodeAt(o + 1) <= 57343) {
      const r = e.charCodeAt(o + 1);
      o += 1, n = 65536 + (n - 55296 << 10 | r - 56320), t.push(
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
function ke(e, t) {
  return e >>> t | e << 32 - t;
}
function Gt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), o = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, o, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, m = 1359893119, h = 2600822924, u = 528734635, I = 1541459225;
  const _ = new Uint32Array(64);
  for (let R = 0; R < n; R += 64) {
    for (let M = 0; M < 16; M += 1)
      _[M] = s.getUint32(R + M * 4, !1);
    for (let M = 16; M < 64; M += 1) {
      const U = ke(_[M - 15], 7) ^ ke(_[M - 15], 18) ^ _[M - 15] >>> 3, F = ke(_[M - 2], 17) ^ ke(_[M - 2], 19) ^ _[M - 2] >>> 10;
      _[M] = _[M - 16] + U + _[M - 7] + F >>> 0;
    }
    let g = c, N = i, A = d, E = l, $ = m, x = h, y = u, D = I;
    for (let M = 0; M < 64; M += 1) {
      const U = ke($, 6) ^ ke($, 11) ^ ke($, 25), F = $ & x ^ ~$ & y, L = D + U + F + Pr[M] + _[M] >>> 0, Z = ke(g, 2) ^ ke(g, 13) ^ ke(g, 22), q = g & N ^ g & A ^ N & A, z = Z + q >>> 0;
      D = y, y = x, x = $, $ = E + L >>> 0, E = A, A = N, N = g, g = L + z >>> 0;
    }
    c = c + g >>> 0, i = i + N >>> 0, d = d + A >>> 0, l = l + E >>> 0, m = m + $ >>> 0, h = h + x >>> 0, u = u + y >>> 0, I = I + D >>> 0;
  }
  const T = new Uint8Array(32), C = new DataView(T.buffer), k = [c, i, d, l, m, h, u, I];
  for (let R = 0; R < 8; R += 1)
    C.setUint32(R * 4, k[R], !1);
  return T;
}
function Sn(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 1)
    t += e[o].toString(16).padStart(2, "0");
  return t;
}
function le(e) {
  return Sn(Gt(Ee(e)));
}
function $r(e, t) {
  let n = Ee(e);
  n.length > 64 && (n = Gt(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let h = 0; h < 64; h += 1)
    s[h] = r[h] ^ 54, c[h] = r[h] ^ 92;
  const i = Ee(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = Gt(d), m = new Uint8Array(64 + l.length);
  return m.set(c, 0), m.set(l, 64), Sn(Gt(m));
}
function Wt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : Wt(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${Wt(t[n])}`).join(",")}}`;
}
const Ym = 0.5, Za = b([
  "image",
  "video",
  "3d",
  "audio",
  "upscale",
  "relight",
  "segmentation",
  "any"
]), bn = b([
  "live_provider_catalog",
  "local_runtime_introspection",
  "offline_featured_hint"
]), wr = b([
  "ok",
  "invalid_key",
  "network_error",
  "missing_key"
]), Xm = f({
  ok: v(),
  status: wr,
  messageZh: a(),
  checkedAtIso: a().optional()
}).strict(), vn = f({
  runCostCapUsd: p().finite().nonnegative(),
  projectCostCapUsd: p().finite().nonnegative(),
  projectSpentUsd: p().finite().nonnegative(),
  remainingProjectUsd: p().finite().nonnegative(),
  effectivePerCallCapUsd: p().finite().nonnegative(),
  localOnlyMode: v()
}).strict();
function pt(e) {
  return Number.isFinite(e) && e > 0 ? Number(e.toFixed(6)) : 0;
}
function Qm(e) {
  const t = pt(e.budgetGuard?.runCostCapUsd ?? 1.5), o = pt(e.budgetGuard?.projectCostCapUsd ?? 5), n = pt(e.projectSpentUsd ?? 0), r = pt(Math.max(0, o - n)), s = o <= 0 || t <= 0, c = s ? 0 : pt(Math.max(0, Math.min(t, r)));
  return {
    runCostCapUsd: t,
    projectCostCapUsd: o,
    projectSpentUsd: n,
    remainingProjectUsd: r,
    effectivePerCallCapUsd: c,
    localOnlyMode: s
  };
}
function Jm(e, t) {
  return e === null || !Number.isFinite(e) || e < 0 ? t.localOnlyMode ? !1 : null : e <= t.effectivePerCallCapUsd + 1e-12;
}
const Dr = f({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  displayName: a().trim().min(1).max(160),
  modality: Za,
  category: a().trim().min(1).max(80).optional(),
  description: a(),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  source: bn,
  fitsRemainingBudget: v().nullable().optional()
}).strict(), eu = f({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  inputJsonSchema: K(a(), ue()),
  outputJsonSchema: K(a(), ue()).optional(),
  requiredFields: S(a()),
  localFileFields: S(a()),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  pricingUnknown: v(),
  fitsRemainingBudget: v().nullable().optional(),
  budgetSnapshot: vn.optional()
}).strict(), tu = f({
  providerId: a().trim().min(1).max(64).optional(),
  q: a().trim().max(256).optional(),
  modality: Za.optional(),
  category: a().trim().max(80).optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  durationSeconds: p().finite().positive().max(3600).optional()
}).strict(), au = f({
  models: S(Dr),
  nextCursor: a().nullable(),
  hasMore: v(),
  source: bn,
  notice: a().optional(),
  budgetSnapshot: vn.optional()
}).strict(), Lr = b(["image", "video", "3d_glb", "audio"]), ou = f({
  kind: Lr,
  localPath: a().min(1),
  mimeType: a().min(1),
  sizeBytes: p().int().nonnegative(),
  sha256: a().regex(/^[0-9a-f]{64}$/),
  sourceUrl: a().optional()
}).strict(), nu = f({
  path: a(),
  message: a(),
  hint: a()
}).strict(), Fr = f({
  providerId: a().min(1),
  modelId: a().min(1),
  modality: Za,
  projectId: a().min(1),
  inputSha256: a().regex(/^[0-9a-f]{64}$/),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: a().nullable(),
  pricingUnknown: v(),
  estimatedCostUsd: p().finite().nonnegative().nullable(),
  recommendedCeilingUsd: p().finite().positive(),
  reasonCode: b(["PRICING_UNKNOWN_CONFIRMATION", "EXTERNAL_PAID_CONFIRMATION"]),
  questionZh: a().min(1),
  contextSummaryZh: a().min(1)
}).strict(), Ur = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), kn = a().trim().min(1).max(128).refine(
  (e) => !Ur.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e) && !e.startsWith(".") && !e.startsWith("-"),
  "Invalid assetId: must not be a reserved prototype key or contain '..', path separators, control characters, or leading '.'/'-'"
), Br = S(kn).max(32), Zr = f({
  assetId: kn.optional(),
  kind: Qo,
  name: a().trim().min(1).max(160),
  description: a().max(1e3).optional(),
  canonicalTraitTokens: S(a().trim().min(1).max(120)).max(32).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: wa.optional(),
  replaceExisting: v().optional()
}).strict(), iu = f({
  providerId: a().trim().min(1).max(64).default("fal"),
  modelId: a().trim().min(1).max(200),
  input: K(a(), ue()),
  outputDir: a().min(1).max(8192).optional(),
  projectId: a().trim().min(1).max(256).optional(),
  approvalToken: a().trim().min(1).max(512).optional(),
  maxBudgetCeilingUsd: p().finite().positive().max(1e3).optional(),
  dryRunQuoteOnly: v().optional(),
  permissionMode: a().trim().min(1).max(64).optional(),
  assetIds: Br.optional(),
  registerAsAsset: Zr.optional()
}).strict(), ia = Object.freeze({
  SEARCH_PROVIDER_MODELS: "ovs_search_provider_models",
  GET_PROVIDER_MODEL_SCHEMA: "ovs_get_provider_model_schema",
  INVOKE_PROVIDER_MODEL: "ovs_invoke_provider_model"
}), su = Object.freeze([
  Object.freeze({
    name: ia.SEARCH_PROVIDER_MODELS,
    description: "Dynamically searches live AI media provider catalogs (fal.ai full open catalog, local ComfyUI /object_info nodes, or offline featured hints) by keyword/modality without static allowlist blocking.",
    readOnly: !0
  }),
  Object.freeze({
    name: ia.GET_PROVIDER_MODEL_SCHEMA,
    description: "ALWAYS call this ($0.00, 15m cached) BEFORE invoking any unfamiliar modelId to inspect its live OpenAPI 3.0 / node inputJsonSchema, requiredFields, localFileFields, and real-time unit pricing.",
    readOnly: !0
  }),
  Object.freeze({
    name: ia.INVOKE_PROVIDER_MODEL,
    description: "Invokes a media provider model after $0.00 JSON Schema preflight, budget cap check, SHA-256 cache reuse, and bound single-use approvalToken verification (supports dryRunQuoteOnly: true).",
    readOnly: !1
  })
]), lt = b([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), Vr = b([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), Gr = b([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), Hr = b([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), jr = f({
  optionId: a().min(1),
  labelZh: a().min(1),
  recommended: v().optional(),
  actionType: Hr,
  payload: K(a(), ue()).optional()
}), de = f({
  decisionId: a().min(1),
  triggerKind: Gr,
  pausedNodeId: a().min(1),
  contextSummaryZh: a().min(1),
  questionZh: a().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: S(jr).min(1),
  allowFreeformReply: v(),
  orcaNativeNeedsYouSync: v(),
  planId: a().min(1).optional(),
  conflictId: a().min(1).optional(),
  providerBudgetRequest: Fr.optional(),
  createdAtIso: a().min(1).optional()
}), Kr = b(["daily", "weekly", "monthly"]), zr = f({
  runCostCapUsd: p().finite().min(0).max(100).default(1.5),
  projectCostCapUsd: p().finite().min(0).max(1e5).default(5),
  cycleCostCapUsd: p().finite().min(0).max(1e5).default(20),
  cyclePeriod: Kr.default("monthly"),
  maxRetriesPerStep: p().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: O(!0).default(!0)
}).strict(), we = zr.superRefine(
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
function qr(e) {
  return e.projectCostCapUsd <= 0 || e.runCostCapUsd <= 0;
}
const Wr = b([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Pe = f({
  stepId: a().min(1),
  labelZh: a().min(1),
  targetClipIds: S(a().min(1)),
  routeTier: Vr,
  providerId: a().min(1),
  cacheHit: v(),
  inputFingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: p().finite().min(0),
  estimatedDurationSec: p().finite().min(0),
  reversible: v(),
  enabledByUser: v(),
  priceUnknown: v().optional(),
  offlineUnavailable: v().optional(),
  unitPriceLabelZh: a().min(1).optional(),
  assetLockIds: S(a().min(1)).optional(),
  seedAnchor: p().int().optional()
}), _t = f({
  planId: a().min(1),
  projectPath: a().min(1),
  baseRevision: V,
  permissionMode: lt,
  steps: S(Pe),
  totalEstimatedCostUsd: p().finite().min(0),
  savedByCacheAndLocalUsd: p().finite().min(0),
  projectSpentSoFarUsd: p().finite().min(0),
  requiresManualApproval: v(),
  pauseReason: Wr.optional()
}), yn = b([
  "human_manual",
  "auto_within_budget_cap"
]), Cn = f({
  entryId: a().min(1),
  planId: a().min(1),
  stepId: a().min(1),
  providerId: a().min(1),
  estimatedCostUsd: p().finite().min(0),
  actualCostUsd: p().finite().min(0).nullable(),
  approvedBy: yn,
  createdAtIso: a().min(1)
}), An = f({
  stepId: a().min(1),
  targetClipIds: S(a().min(1)),
  fingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: a().min(1),
  outputUri: a().min(1),
  assetLockIds: S(a().min(1)),
  seedAnchor: p().int().nullable(),
  savedBaselineCostUsd: p().finite().min(0),
  cachedAtIso: a().min(1)
}), Tn = f({
  tokenId: a().min(1),
  planId: a().min(1),
  projectId: a().min(1),
  baseRevision: V,
  approvedStepIds: S(a().min(1)),
  approvedStepLimits: K(a().min(1), p().finite().min(0)),
  maxApprovedCostUsd: p().finite().min(0),
  approvedBy: yn,
  issuedAtIso: a().min(1),
  expiresAt: a().min(1),
  signature: a().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), Yr = 900 * 1e3, Xr = 5e3, Qr = 1e-12;
function Jr() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (o) => o.toString(16).padStart(2, "0")).join("");
  }
  return le(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const ed = Jr();
let So = 0;
const Je = /* @__PURE__ */ new Map();
function Rn(e) {
  return $r(
    ed,
    Wt(e)
  );
}
function td(e) {
  if (Je.size >= Xr) {
    const t = Je.keys().next().value;
    t !== void 0 && Je.delete(t);
  }
  Je.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function ad(e, t) {
  if (!e) return;
  const o = Je.get(e);
  if (o)
    for (const [n, r] of o.activeRetryLeases.entries())
      r === t && o.activeRetryLeases.delete(n);
}
function ka(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      ka(t);
  else
    for (const t of Object.keys(e))
      ka(e[t]);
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
function W(e, t = "usd") {
  const o = Ve(e, t);
  return Number(o.toFixed(6));
}
function ce(e, t) {
  return !Ze(e) || !Ze(t) ? !0 : e > t + Qr;
}
function od(e) {
  if (typeof e.clipDurationSec != "number" || !Number.isFinite(e.clipDurationSec) || e.clipDurationSec < 0)
    throw new RangeError(
      `computeStepDependencyFingerprint requires finite non-negative clipDurationSec (received ${String(e.clipDurationSec)})`
    );
  const t = e.normalizedPrompt.trim().replace(/\s+/g, " ").toLowerCase(), o = [...new Set(e.assetLockIds)].sort(), n = {
    normalizedPrompt: t,
    assetLockIds: o,
    seedAnchor: e.seedAnchor ?? null,
    clipDurationSec: Number(e.clipDurationSec.toFixed(4)),
    upstreamAudioHash: e.upstreamAudioHash ?? "",
    params: e.params ?? {}
  };
  return le(Wt(n));
}
function Ct(e) {
  const t = Ve(e, "usd");
  return Math.round(t * 100) / 100;
}
function At(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const o of e) {
    const n = o.actualCostUsd ?? o.estimatedCostUsd;
    t += Ve(n, `costLedger[${o.entryId}]`);
  }
  return W(t, "projectSpentUsd");
}
const nd = b([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), En = f({
  stepId: a().min(1),
  kind: nd,
  labelZh: a().min(1),
  targetClipIds: S(a().min(1)).default([]),
  prompt: a().default(""),
  assetLockIds: S(a().min(1)).default([]),
  seedAnchor: p().int().nullable().optional(),
  clipDurationSec: p().finite().min(0).default(5),
  upstreamAudioHash: a().optional(),
  params: K(a(), ue()).optional(),
  externalProviderId: a().min(1).optional(),
  externalUnitPriceUsd: p().finite().min(0).nullable().optional(),
  externalHealthy: v().optional(),
  baselinePaidCostUsd: p().finite().min(0).optional(),
  estimatedDurationSec: p().finite().min(0).optional(),
  reversible: v().optional(),
  enabledByUser: v().optional()
}), id = f({
  planId: a().min(1).optional(),
  projectPath: a().min(1).default("project.ovs.json"),
  steps: S(En).min(1),
  offlineMode: v().optional(),
  permissionMode: lt.optional(),
  budgetGuard: we.optional(),
  pausedNodeId: a().min(1).optional(),
  orcaNativeNeedsYouSync: v().optional(),
  timestampIso: a().min(1).optional()
}), sd = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function Ht(e, t = {}) {
  const o = t.budgetGuard ?? mt, n = t.pausedNodeId ?? e.steps.find((I) => I.routeTier === "external_paid_hero" || !I.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((I) => I.priceUnknown), s = e.steps.some((I) => I.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return de.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: n,
      contextSummaryZh: `检测到不可逆编辑步骤（涉及 ${e.steps.filter((I) => !I.reversible).length} 项操作），执行前需你确认以防误删。`,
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
    const I = Ct(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = Ct(
      Math.max(o.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return de.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: n,
      contextSummaryZh: `本次预估 $${e.totalEstimatedCostUsd.toFixed(2)}（项目累计 $${I.toFixed(2)}）超出上限（单次 $${o.runCostCapUsd.toFixed(2)} / 项目 $${o.projectCostCapUsd.toFixed(2)}），已自动切回“生成前先询问”并保留已完成步骤。`,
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
  const i = e.steps.filter((I) => I.cacheHit).length, d = e.steps.filter(
    (I) => I.routeTier === "local_zero_cost" && !I.cacheHit
  ).length, l = e.steps.filter(
    (I) => I.routeTier === "external_paid_hero" && I.enabledByUser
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
  return de.parse({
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
function rd(e, t) {
  const o = Date.now(), n = id.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = we.parse(
    n.budgetGuard ?? e.budgetGuard ?? mt
  ), c = At(e.costLedger), i = W(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const y of d)
    l.set(y.fingerprintSha256, y);
  const m = Date.now(), h = [];
  let u = 0, I = 0;
  for (const y of n.steps) {
    const D = od({
      normalizedPrompt: y.prompt,
      assetLockIds: y.assetLockIds,
      seedAnchor: y.seedAnchor ?? null,
      clipDurationSec: y.clipDurationSec,
      upstreamAudioHash: y.upstreamAudioHash,
      params: y.params
    }), M = l.get(D), U = y.reversible ?? y.kind !== "destructive_edit", F = y.enabledByUser ?? !0, L = y.estimatedDurationSec ?? Math.max(1, y.clipDurationSec * 0.6);
    if (M && y.kind !== "destructive_edit") {
      const fe = M.savedBaselineCostUsd > 0 ? M.savedBaselineCostUsd : y.baselinePaidCostUsd ?? y.externalUnitPriceUsd ?? 0.35;
      I += fe, h.push(
        Pe.parse({
          stepId: y.stepId,
          labelZh: y.labelZh,
          targetClipIds: y.targetClipIds.length > 0 ? y.targetClipIds : M.targetClipIds,
          routeTier: "cached_reuse",
          providerId: M.providerId,
          cacheHit: !0,
          inputFingerprintSha256: D,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: F,
          assetLockIds: y.assetLockIds.length > 0 ? y.assetLockIds : M.assetLockIds,
          ...y.seedAnchor !== void 0 && y.seedAnchor !== null ? { seedAnchor: y.seedAnchor } : M.seedAnchor !== null ? { seedAnchor: M.seedAnchor } : {}
        })
      );
      continue;
    }
    if (sd.has(y.kind)) {
      const fe = y.baselinePaidCostUsd ?? 0.15;
      I += fe, h.push(
        Pe.parse({
          stepId: y.stepId,
          labelZh: y.labelZh,
          targetClipIds: y.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: D,
          estimatedCostUsd: 0,
          estimatedDurationSec: L,
          reversible: U,
          enabledByUser: F,
          ...y.assetLockIds.length > 0 ? { assetLockIds: y.assetLockIds } : {},
          ...y.seedAnchor !== void 0 && y.seedAnchor !== null ? { seedAnchor: y.seedAnchor } : {}
        })
      );
      continue;
    }
    if (y.kind === "destructive_edit") {
      h.push(
        Pe.parse({
          stepId: y.stepId,
          labelZh: y.labelZh,
          targetClipIds: y.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: D,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: F
        })
      );
      continue;
    }
    const Z = y.externalProviderId ?? "mcp.external.hero-video", q = !!n.offlineMode || y.externalHealthy === !1, z = !q && (y.externalUnitPriceUsd === void 0 || y.externalUnitPriceUsd === null), te = q || z ? 0 : W(y.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    F && !q && (u = W(
      u + te,
      "totalEstimatedCostUsd"
    )), h.push(
      Pe.parse({
        stepId: y.stepId,
        labelZh: y.labelZh,
        targetClipIds: y.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: Z,
        cacheHit: !1,
        inputFingerprintSha256: D,
        estimatedCostUsd: te,
        estimatedDurationSec: L,
        reversible: U,
        enabledByUser: F,
        ...z ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...q ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...y.assetLockIds.length > 0 ? { assetLockIds: y.assetLockIds } : {},
        ...y.seedAnchor !== void 0 && y.seedAnchor !== null ? { seedAnchor: y.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - m;
  u = W(
    u,
    "totalEstimatedCostUsd"
  ), I = Ct(I);
  const T = h.some((y) => y.enabledByUser && !y.reversible), C = h.some(
    (y) => y.enabledByUser && !!y.priceUnknown
  ), k = h.some(
    (y) => y.enabledByUser && !!y.offlineUnavailable
  ), R = h.some(
    (y) => y.enabledByUser && y.routeTier === "external_paid_hero"
  ), g = ce(u, s.runCostCapUsd) || ce(
    c + u,
    s.projectCostCapUsd
  ) || ce(
    i + u,
    s.cycleCostCapUsd
  );
  let N = !1, A;
  T ? (N = !0, A = "DESTRUCTIVE_STEP") : g ? (N = !0, A = "BUDGET_CAP_EXCEEDED") : C || k ? (N = !0, A = "ASK_MODE_DEFAULT") : !R && u === 0 ? (N = !1, A = void 0) : r === "ask_before_generating" ? (N = !0, A = "ASK_MODE_DEFAULT") : (N = !1, A = void 0);
  const E = n.planId ?? `plan_${le(`${e.id}:${e.revision}:${h.map((y) => y.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, $ = _t.parse({
    planId: E,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: h,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: I,
    projectSpentSoFarUsd: c,
    requiresManualApproval: N,
    ...A ? { pauseReason: A } : {}
  }), x = N ? Ht($, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: $,
    needsMeCard: x,
    elapsedMs: Date.now() - o,
    fingerprintDiffMs: _
  };
}
const dd = f({
  plan: _t,
  action: b(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: K(
    a().min(1),
    f({
      enabledByUser: v().optional(),
      downgradeToLocal: v().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: p().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  replanSteps: S(En).optional(),
  tokenTtlMs: p().int().min(1).max(36e5).optional(),
  timestampIso: a().min(1).optional()
});
function ru(e, t) {
  const o = dd.parse(t), n = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (o.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== o.plan.baseRevision) {
    let y, D;
    if (o.replanSteps && o.replanSteps.length > 0) {
      const M = rd(e, {
        projectPath: o.plan.projectPath,
        steps: o.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      y = M.proposal, D = M.needsMeCard ?? Ht(y, { createdAtIso: n });
    } else
      y = _t.parse({
        ...o.plan,
        planId: `${o.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: At(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), D = Ht(y, {
        createdAtIso: n
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${o.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: y,
      needsMeCard: D
    };
  }
  const r = we.parse(
    e.budgetGuard ?? mt
  );
  let s;
  if (o.action === "raise_cap") {
    const y = o.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, o.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, D = o.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      y,
      Math.ceil((o.plan.projectSpentSoFarUsd + y) * 100) / 100
    ), M = o.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      D,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, o.plan.projectSpentSoFarUsd) + y) * 100
      ) / 100
    );
    s = we.parse({
      ...r,
      runCostCapUsd: y,
      projectCostCapUsd: D,
      cycleCostCapUsd: M,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = o.plan.steps.map((y) => {
    const D = o.stepOverrides?.[y.stepId], M = o.action === "downgrade_local" || !!D?.downgradeToLocal, U = D?.enabledByUser ?? y.enabledByUser, F = Ve(
      y.estimatedCostUsd,
      `step[${y.stepId}].estimatedCostUsd`
    );
    return M && y.routeTier === "external_paid_hero" ? (d += F, Pe.parse({
      ...y,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: U
    })) : (U && y.routeTier === "external_paid_hero" && (i = W(i + F, "totalCost")), Pe.parse({
      ...y,
      estimatedCostUsd: W(F, "stepEstimated"),
      enabledByUser: U
    }));
  });
  if (l.some((y) => y.enabledByUser && y.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = At(e.costLedger), h = W(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = W(
    m + i,
    "projectedTotal"
  ), I = W(
    h + i,
    "projectedCycleTotal"
  );
  if (ce(i, c.runCostCapUsd) || ce(u, c.projectCostCapUsd) || ce(I, c.cycleCostCapUsd)) {
    const y = _t.parse({
      ...o.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: Ct(
        o.plan.savedByCacheAndLocalUsd + d
      ),
      requiresManualApproval: !0,
      pauseReason: "BUDGET_CAP_EXCEEDED"
    });
    return {
      ok: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `当前所选步骤预估 $${i.toFixed(2)} 超出预算上限（单次 $${c.runCostCapUsd.toFixed(2)} / 项目 $${c.projectCostCapUsd.toFixed(2)} / 周期 $${c.cycleCostCapUsd.toFixed(2)}）。`,
      needsMeCard: Ht(y, {
        budgetGuard: c,
        createdAtIso: n
      })
    };
  }
  const _ = _t.parse({
    ...o.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: Ct(
      o.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), T = _.steps.filter((y) => y.enabledByUser), C = T.map((y) => y.stepId), k = {};
  for (const y of T)
    k[y.stepId] = y.routeTier === "external_paid_hero" ? y.estimatedCostUsd : 0;
  So += 1;
  const R = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), g = o.tokenTtlMs ?? Yr, N = new Date(R + g).toISOString(), E = {
    tokenId: `apv_${le(`${e.id}:${_.planId}:${_.baseRevision}:${C.join(",")}:${n}:${So}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: C,
    approvedStepLimits: k,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: N
  }, $ = Rn(E), x = ka(
    Tn.parse({
      ...E,
      signature: $
    })
  );
  return td(x), {
    ok: !0,
    approvedPlan: _,
    approvalToken: x,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function $t(e, t, o, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${o}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: de.parse({
      decisionId: `needs_invalid_cost_${e}_${t}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: t || "node_execution_plan",
      contextSummaryZh: `${o}，系统已拦截扣费并自动切回人工确认。`,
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
function cd(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const o = Tn.safeParse(e);
  if (!o.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = o.data, r = Je.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = n, i = Rn(c);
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
  if (m === void 0 || ce(t.stepEstimatedCostUsd, m))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(m ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (ce(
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
function ld(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), o = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = we.safeParse(e.budgetGuard);
  if (!r.success)
    return $t(
      o,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = Pe.safeParse(e.step);
  if (!c.success)
    return $t(
      o,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!Ze(e.runSpentSoFarUsd) || !Ze(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Ze(e.cycleSpentSoFarUsd))
    return $t(
      o,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return $t(
      o,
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
  const m = cd(e.approvalToken, {
    planId: o,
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
      needsMeCard: de.parse({
        decisionId: `needs_price_${o}_${i.stepId}`,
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
        planId: o,
        createdAtIso: t
      })
    };
  if (l === "ask_before_generating" && !m.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `当前处于「生成前先询问」默认模式，已拦截外部付费步骤「${i.labelZh}」（预估 $${i.estimatedCostUsd.toFixed(2)}）：${m.reasonZh ?? "未经人工确认"}。`,
      needsMeCard: de.parse({
        decisionId: `needs_gate_${o}_${i.stepId}`,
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
        planId: o,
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
      needsMeCard: de.parse({
        decisionId: `needs_retry_${o}_${i.stepId}`,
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
        planId: o,
        createdAtIso: t
      })
    };
  const h = e.runSpentSoFarUsd + i.estimatedCostUsd, u = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (ce(h, s.runCostCapUsd) || ce(u, s.projectCostCapUsd) || ce(_, s.cycleCostCapUsd)) {
    const T = Math.ceil(
      Math.max(s.runCostCapUsd + 1, h + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${h.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: de.parse({
        decisionId: `needs_cap_${o}_${i.stepId}`,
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
        planId: o,
        createdAtIso: t
      })
    };
  }
  return m.valid && m.record && (m.record.consumedSteps.add(i.stepId), e.retryLeaseId && m.record.activeRetryLeases.set(i.stepId, e.retryLeaseId)), {
    allowed: !0,
    approvedBy: m.valid ? m.record.token.approvedBy : "auto_within_budget_cap"
  };
}
async function du(e, t, o) {
  const n = o.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = we.parse(
    e.budgetGuard ?? mt
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = At(e.costLedger), i = W(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], m = [], h = [];
  let u = 0;
  const I = `lease_${le(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), d.push(_.stepId);
        continue;
      }
      let T = 0;
      for (; ; ) {
        const C = ld({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: u,
          projectSpentSoFarUsd: c,
          cycleSpentSoFarUsd: i,
          stepRetryCount: T,
          approvalToken: o.approvalToken,
          nowIso: n(),
          retryLeaseId: I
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
            totalRunSpentUsd: W(u, "totalRunSpentUsd")
          };
        const k = await o.executeStep(_, T);
        if (k.ok) {
          const R = n(), g = k.actualCostUsd !== void 0 ? k.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Ze(g))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(g)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: h,
              nextPermissionMode: s,
              needsMeCard: de.parse({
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
              totalRunSpentUsd: W(u, "totalRunSpentUsd")
            };
          const N = _.routeTier === "external_paid_hero" ? W(g, "actualCostUsd") : 0, A = W(
            u + N,
            "runSpentUsd"
          ), E = W(
            c + A,
            "projectSpentUsd"
          );
          m.push(
            Cn.parse({
              entryId: `led_${le(`${t.planId}:${_.stepId}:${R}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: N,
              approvedBy: C.approvedBy,
              createdAtIso: R
            })
          ), h.push(
            An.parse({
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
          ), d.push(_.stepId), u = A;
          const $ = W(
            i + u,
            "cycleSpentUsd"
          );
          if (ce(u, r.runCostCapUsd) || ce(E, r.projectCostCapUsd) || ce($, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const x = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${N.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${E.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: h,
              nextPermissionMode: s,
              needsMeCard: de.parse({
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
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: h,
            nextPermissionMode: s,
            needsMeCard: de.parse({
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
            totalRunSpentUsd: W(u, "totalRunSpentUsd")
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
      totalRunSpentUsd: W(u, "totalRunSpentUsd")
    };
  } finally {
    ad(
      o.approvalToken?.tokenId,
      I
    );
  }
}
function md(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function sa(e, t, o, n) {
  const r = Ve(t, `${e}.capUsd`), s = Ve(o, `${e}.spentUsd`), c = Ve(n, `${e}.reservedUsd`), i = W(
    s + c,
    `${e}.effectiveUsedUsd`
  ), d = W(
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
    tone: md(l)
  });
}
function cu(e) {
  const t = we.parse(
    e.budgetGuard ?? mt
  ), o = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: sa("run", t.runCostCapUsd, o, s),
    project: sa(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: sa("cycle", t.cycleCostCapUsd, r, s)
  });
}
const ud = f({
  schemaVersion: b(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: v().default(!0),
  includeMarkers: v().default(!0),
  prettyPrint: v().default(!0)
}), pd = f({
  version: b(["1.10", "1.11"]).default("1.10"),
  targetApp: b(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: b(["relative", "absolute"]).default("relative"),
  includeSubtitles: v().default(!0)
}), fd = f({
  container: b(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: b(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: b(["aac", "pcm_s16le"]).default("aac"),
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive(),
  bitrateKbps: p().int().positive().default(18e3),
  pixelFormat: b(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: a().min(1)
}), hd = b(["otio", "fcpxml", "local-render"]), gd = f({
  id: a().min(1),
  projectId: a().min(1),
  projectRevision: V,
  format: hd,
  range: pe.optional(),
  otio: ud.optional(),
  fcpxml: pd.optional(),
  localRender: fd.optional(),
  createdAt: a().min(1)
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
}), oe = p().finite().int().nonnegative(), De = p().finite().int().positive(), Id = b(["select", "blade"]), _d = b([
  "video",
  "take",
  "audio",
  "subtitle"
]);
f({
  activeTool: Id,
  snappingEnabled: v(),
  snapTolerancePx: p().finite().positive(),
  zoomPxPerSec: p().finite().positive(),
  playheadFrame: oe,
  selectedClipIds: S(a().min(1)),
  hoveredBladeFrame: oe.nullable(),
  activeSnapGuideFrame: oe.nullable(),
  inlineEditingSubtitleId: a().min(1).nullable()
}).strict();
const Sd = f({
  op: O("split_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  atFrame: oe
}).strict(), bd = f({
  op: O("move_clip"),
  clipId: a().min(1),
  targetTrackId: a().min(1),
  newStartFrame: oe
}).strict(), vd = f({
  op: O("trim_clip"),
  clipId: a().min(1),
  edge: b(["in", "out"]),
  newFrame: oe
}).strict(), kd = f({
  op: O("ripple_delete_clip"),
  trackId: a().min(1),
  clipId: a().min(1)
}).strict(), yd = f({
  op: O("insert_clip"),
  trackId: a().min(1),
  mediaAssetId: a().min(1),
  atFrame: oe,
  durationFrames: De,
  mode: b(["insert", "append"])
}).strict(), Cd = f({
  op: O("close_gaps"),
  trackId: a().min(1)
}).strict(), Ad = f({
  op: O("snap_to_beats"),
  trackId: a().min(1),
  clipIds: S(a().min(1)).optional(),
  beatKind: b(["downbeat", "all"]).optional()
}).strict(), Td = f({
  op: O("upsert_subtitle_cue"),
  cueId: a().min(1).optional(),
  startFrame: oe,
  endFrame: De,
  text: a().trim().min(1)
}).strict(), Rd = f({
  op: O("toggle_track"),
  trackId: a().min(1),
  flag: b(["solo", "mute", "locked"]),
  value: v()
}).strict(), Ed = Ce("op", [
  Sd,
  bd,
  vd,
  kd,
  yd,
  Cd,
  Ad,
  Td,
  Rd
]), xn = Ed.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: G.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), xd = f({
  clipId: a().min(1),
  label: a().min(1),
  mediaAssetId: a().min(1),
  startFrame: oe,
  endFrame: De,
  sourceInFrame: oe,
  sourceOutFrame: De
}).strict(), Nd = f({
  trackId: a().min(1),
  kind: _d,
  name: a().min(1),
  solo: v(),
  mute: v(),
  locked: v(),
  clips: S(xd)
}).strict(), Md = f({
  cueId: a().min(1),
  startFrame: oe,
  endFrame: De,
  text: a().min(1)
}).strict(), Od = f({
  frame: oe,
  kind: b(["downbeat", "beat"]),
  strength: p().finite().min(0).max(1)
}).strict(), Pd = f({
  mediaAssetId: a().min(1),
  label: a().min(1),
  kind: b(["video", "image", "audio"]),
  durationFrames: De
}).strict(), $d = f({
  trackId: a().min(1),
  startFrame: oe,
  endFrame: De
}).strict(), wd = f({
  projectPath: a().min(1).nullable(),
  revision: V,
  fps: p().finite().positive(),
  durationFrames: De,
  playheadFrame: oe,
  selectedClipIds: S(a().min(1)),
  tracks: S(Nd),
  subtitles: S(Md),
  beatMarkers: S(Od),
  availableMedia: S(Pd),
  gapsDetected: S($d)
}).strict();
f({
  projectPath: a().min(1).nullable().optional()
}).strict();
const Dd = f({
  projectPath: a().min(1).optional(),
  expectedRevision: V,
  botId: a().min(1),
  role: Qt,
  mode: O("propose_only"),
  targetAnchor: Nt,
  actionBubbleZh: a().trim().min(1),
  operations: S(xn).min(1),
  nowIso: a().min(1).optional()
}).strict(), Ld = f({
  valid: v(),
  gapCount: oe,
  overlapCount: oe,
  outOfBoundsCount: oe
}).strict(), Nn = f({
  proposalId: a().min(1),
  expectedRevision: V,
  botId: a().min(1),
  role: Qt,
  mode: O("propose_only"),
  targetAnchor: Nt,
  actionBubbleZh: a().min(1),
  operations: S(xn).min(1),
  requiresNeedsMe: v(),
  needsMeDecisionId: a().min(1).optional(),
  appliedToMainTrack: O(!1),
  selfQc: Ld,
  createdAtIso: a().min(1)
}).strict(), Mn = b([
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
const Va = b(["image", "video", "audio", "3d"]), On = b(["single", "multi_model"]), Pn = b([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), $n = b([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
f({
  providerId: Mn,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Pn,
  encryptedBlobBase64: a().min(1),
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: $n
}).strict();
f({
  providerId: Mn,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Pn,
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: $n
}).strict();
const wn = b([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), Fd = /^[a-z0-9-]+\/[a-z0-9._/-]+$/, bo = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Ud(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || bo.has(e) || !Fd.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const o of t)
    if (o.length === 0 || o === "." || o === ".." || o.startsWith(".") || o.endsWith(".") || bo.has(o))
      return !1;
  return !0;
}
const Ge = a().refine(
  Ud,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), Ga = b([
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
]), Bd = f({
  q: a().trim().max(256).optional(),
  modality: Va.optional(),
  category: Ga.optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  includePricing: v().optional()
}).strict(), Dn = b(["fal_platform_api", "offline_preset_catalog"]), Zd = f({
  endpointId: Ge,
  displayName: a().trim().min(1).max(120),
  category: Ga,
  modality: Va,
  description: a(),
  status: a(),
  tags: S(a()),
  thumbnailUrl: a().url().optional(),
  modelUrl: a().url().optional(),
  licenseType: a().optional(),
  kind: a().optional(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  source: Dn
}).strict();
f({
  models: S(Zd),
  nextCursor: a().nullable(),
  hasMore: v(),
  source: Dn,
  pricingAvailable: v(),
  notice: a().optional()
}).strict();
const ea = f({
  modelId: Ge,
  displayName: a().trim().min(1).max(120),
  modality: Va,
  category: Ga.optional(),
  isCustomEndpoint: v(),
  supportsImageToVideo: v(),
  estimatedUnitCostUsd: p().finite().min(0).max(100).nullable(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  typicalLatencySec: p().finite().positive().max(600),
  strengthTags: S(wn).min(1)
}).strict(), Ha = f({
  localMotionGraphicAlwaysOn: O(!0).default(!0),
  preferMotionGraphicForGraphics: v().default(!0),
  allowAllProviderModels: v().default(!0),
  pinnedFavoriteModelIds: S(Ge).default([]),
  blockedModelIds: S(Ge).default([]),
  enabledModelIds: S(Ge).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: S(ea).default([]),
  defaultDispatchMode: On.default("single"),
  maxConcurrentCompareModels: p().int().min(1).max(3).default(2)
}).strict(), Ln = b([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), Vd = b([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Fe = f({
  shotId: a().min(1),
  shotSemanticClass: Ln,
  chosenChannel: Vd,
  selectedModelIds: S(Ge),
  estimatedCostUsd: p().finite().min(0),
  pricingUnknown: O(!0).optional(),
  rationaleZh: a().min(1)
}).strict(), Gd = b([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
f({
  jobId: a().min(1),
  endpointId: Ge,
  requestId: a().min(1),
  status: Gd,
  queuePosition: p().int().min(0).optional(),
  statusUrl: a().min(1),
  responseUrl: a().min(1),
  cancelUrl: a().min(1),
  downloadedLocalPath: a().min(1).optional()
}).strict();
const ja = "alibaba/happy-wan/", Ka = b([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), Hd = b(["480p", "720p", "1080p"]), lu = b(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), Fn = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), Un = "1080p", ya = 5, jd = 45;
function za(e) {
  return e.startsWith(ja);
}
function qa(e) {
  if (!za(e)) return;
  const t = e.slice(ja.length).replace(/^prime\//, ""), o = Ka.safeParse(t);
  return o.success ? o.data : void 0;
}
function Kd(e) {
  return Math.min(jd, Math.max(2, e));
}
const zd = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, ta = Object.freeze(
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
    ...Ka.options.map((e) => ({
      modelId: `${ja}${e}`,
      displayName: `HappyWan 4.0 · ${zd[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: ya * Fn[Un],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      ea.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), Bn = /* @__PURE__ */ new Set([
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
function qd(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const o = t?.trim().toLowerCase() ?? "";
  return o === "generation" || o === "video" || o === "image" || Bn.has(o) ? e : null;
}
function Wd(e, {
  durationSec: t,
  actualDurationSec: o,
  resolution: n = Un,
  catalogEntry: r
} = {}) {
  if (qa(e)) {
    const m = o ?? Kd(
      t === void 0 || Number.isNaN(t) ? ya : t
    ), h = Fn[n] * 100;
    return Math.round(m * h) / 100;
  }
  const s = r?.modelId === e ? r : ta.find((m) => m.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = qd(s.unitPriceUsd, s.pricingUnit), i = s.pricingUnit?.trim().toLowerCase() ?? "";
  if (c === null || !Bn.has(i)) return c;
  const d = o ?? t ?? ya;
  if (!Number.isFinite(d) || d <= 0) return null;
  const l = c * d;
  return Number.isFinite(l) ? l : null;
}
function Yd(e) {
  const t = qa(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function mu(e) {
  const t = Bd.parse(e), o = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = ta.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: Yd(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !za(d.modelId) ? {
      unitPriceUsd: d.estimatedUnitCostUsd,
      pricingUnit: "generation"
    } : {},
    source: s
  })).filter(
    (d) => (!t.modality || t.modality === d.modality) && (!t.category || t.category === d.category) && `${d.endpointId} ${d.displayName} ${d.tags.join(" ")}`.toLowerCase().includes(o)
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
const Xd = Object.freeze(
  Ha.parse({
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
function Qd(e = [], t = ta) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t)
    o.set(n.modelId, n);
  for (const n of e)
    o.set(n.modelId, ea.parse(n));
  return Array.from(o.values());
}
const xe = Object.freeze({
  repo: "ovs-offline://github.com/kangarooking/director-skills",
  commit: "301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5",
  license: "MIT"
}), Wa = [
  "seedance-motion-studio",
  "cinematic-asset-prompts",
  "action-fight-prompt",
  "emotion-performance-director",
  "travel-skill",
  "travel-photo-to-video"
], Jd = b(Wa), ec = [
  ...Wa,
  "ovs-cinematic-taste",
  "ovs-brand-15s",
  "ovs-beat-tighten",
  "ovs-caption-polish"
], vo = b(ec), tc = f({
  repo: O(xe.repo),
  commit: O(xe.commit),
  license: O(xe.license)
}).strict(), ac = f({
  skillId: Jd,
  labelZh: a().min(1).max(64),
  descriptionZh: a().min(1).max(200),
  category: O("director"),
  triggerPromptZh: a().min(1).max(320),
  recommendedRoles: S(a().min(1)).min(1),
  upstreamSource: tc
}).strict(), oc = [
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
], aa = Object.freeze(
  oc.map((e) => {
    const t = ac.parse(e);
    return Object.freeze({
      ...t,
      recommendedRoles: Object.freeze([
        ...t.recommendedRoles
      ]),
      upstreamSource: Object.freeze({ ...t.upstreamSource })
    });
  })
), Zn = new Map(aa.map((e) => [e.skillId, e]));
function nc(e) {
  return Zn.has(e);
}
function uu(e) {
  return Zn.get(e);
}
function pu(e) {
  return aa.filter(
    (t) => t.recommendedRoles.includes(e)
  );
}
const ic = [...Wa].sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), sc = new RegExp(
  `(?:^|[\\s/])(${ic})(?=$|[\\s,，。.:：;；!?！？)）\\]】])`
);
function fu(e) {
  if (!e) return;
  const o = sc.exec(e)?.[1];
  return o && nc(o) ? o : void 0;
}
const ne = a().trim().min(1).max(160), St = a().trim().min(1).max(200), wt = a().trim().min(1).max(2e3), et = p().int().min(0).max(10368e3), bt = p().finite().min(0).max(86400), jt = { startFrame: et.optional(), startSec: bt.optional() }, ra = { durationFrames: et.min(1).optional(), durationSec: bt.gt(0).optional() }, Dt = { clipId: ne.optional(), trackId: ne.optional(), clipIndex: p().int().min(0).max(1e5).optional() }, da = ye([Zo, O("cross_dissolve")]), ko = K(ne, ye([p().finite().min(-1e5).max(1e5), v(), St])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), Vn = f({
  type: O("import_local_media"),
  filePath: a().min(1).max(4096),
  targetTrack: ne.optional(),
  ...jt,
  title: St.optional()
}).strict(), rc = Vn.omit({ type: !0 }).extend({
  requestId: a().uuid(),
  fileName: a(),
  parentDir: a(),
  sizeBytes: p().int().nonnegative(),
  mediaKind: b(["video", "audio", "image"])
}).strict(), Gn = Ce("type", [
  f({
    type: O("set_project_meta"),
    title: St.optional(),
    fps: p().finite().min(12).max(120).optional(),
    width: p().int().min(256).max(7680).optional(),
    height: p().int().min(256).max(7680).optional()
  }).strict(),
  f({
    type: O("add_shot_clip"),
    trackId: ne.optional(),
    trackKind: Vo.optional(),
    title: St.optional(),
    label: St.optional(),
    ...jt,
    ...ra,
    prompt: wt.optional(),
    notes: wt.optional(),
    transitionIn: da.optional(),
    colorTag: ne.optional()
  }).strict(),
  Vn,
  f({ type: O("trim_clip"), ...Dt, inFrame: et.optional(), outFrame: et.optional(), ...ra }).strict(),
  f({ type: O("split_clip"), ...Dt, atFrame: et.optional(), atSec: bt.optional() }).strict(),
  f({ type: O("move_clip"), ...Dt, targetTrackId: ne.optional(), ...jt }).strict(),
  f({ type: O("delete_clip"), ...Dt }).strict(),
  f({
    type: O("upsert_subtitle"),
    subtitleId: ne.optional(),
    ...jt,
    endFrame: et.optional(),
    endSec: bt.optional(),
    text: wt,
    style: f({
      position: b(["bottom", "top", "center"]).optional(),
      color: a().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: p().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  f({
    type: O("update_color_grade"),
    exposure: p().min(-6).max(6).optional(),
    contrast: p().min(0).max(3).optional(),
    saturation: p().min(0).max(3).optional(),
    temperature: p().min(-100).max(100).optional(),
    warmth: p().finite().min(-100).max(100).optional(),
    lutPreset: ne.optional()
  }).strict(),
  f({
    type: O("set_transition"),
    clipId: ne.optional(),
    boundary: b(["in", "out"]).optional(),
    transitionType: da.optional(),
    typeName: da.optional(),
    ...ra
  }).strict(),
  f({ type: O("apply_motion_graphic"), clipId: ne.optional(), preset: ne, params: ko }).strict(),
  f({ type: O("apply_motion_3d"), clipId: ne.optional(), preset: ne, params: ko }).strict(),
  f({
    type: O("propose_ai_generation"),
    prompt: wt,
    modelId: ne.optional(),
    modality: b(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: bt.gt(0).max(600).optional(),
    aspectRatio: a().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: ne.optional()
  }).strict()
]), dc = S(Gn).max(64), cc = f({
  batchKey: a().min(1),
  appliedCount: p().int().nonnegative(),
  skippedCount: p().int().nonnegative(),
  proposalCount: p().int().nonnegative(),
  summaryZh: a(),
  status: b(["applied", "proposed", "undone", "skipped"]),
  warnings: S(a()).optional(),
  pendingActions: dc.optional(),
  pendingMediaAuthorizations: S(rc).max(64).optional()
}).strict();
function lc(e) {
  const t = [], o = [], n = (i) => {
    let d;
    try {
      d = JSON.parse(i.length <= 131072 ? i : "");
    } catch {
      o.push("动作块不是有效的 JSON。");
      return;
    }
    const l = d && typeof d == "object" && "actions" in d ? d.actions : d;
    if (!Array.isArray(l)) {
      o.push("动作块必须是 JSON 数组或包含 actions 数组的对象。");
      return;
    }
    let m = l.length > 64;
    l.slice(0, 64).forEach((h, u) => {
      const I = Gn.safeParse(h);
      if (I.success)
        t.length < 64 ? t.push(I.data) : m = !0;
      else {
        const _ = I.error.issues[0];
        o.push(`第 ${u + 1} 项动作无效：${_?.path.join(".") || "动作"} ${_?.message ?? ""}`);
      }
    }), m && o.push("超出 64 项动作上限。");
  };
  let r, s = 0;
  const c = [];
  for (const i of e.matchAll(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)(?:\r?\n|$)/gm)) {
    const d = i[1], l = i[2].trim(), m = i.index + i[0].length;
    if (r) {
      if (l || d[0] !== r.marker[0] || d.length < r.marker.length) continue;
      r.isAction && (n(e.slice(r.bodyStart, i.index)), s = m), r = void 0;
    } else {
      const h = d[0] === "`" && l.toLowerCase() === "ovs-actions";
      r = { marker: d, isAction: h, bodyStart: m }, h && c.push(e.slice(s, i.index));
    }
  }
  return r?.isAction ? o.push("动作块未关闭。") : c.push(e.slice(s)), { displayText: c.join("").trim(), actions: t, warnings: o };
}
const mc = [
  "【成片铁律】原生能力优先：有原生视频理解/图像媒体生成直接用，不足或需确定性遥测再调外接AI/Blender/FFmpeg。",
  "禁Box/Sphere/Cylinder/Torus/线框拼装英雄主体，无Blender走$0 WebGL2 PBR(.glb)。",
  "2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"
].join(`
`), yo = `用[...]或{ "actions": [...] }(clipIndex从0起；帧优先，切分轴帧，修剪素材帧):
\`\`\`ovs-actions
[{"type":"set_project_meta"}]
\`\`\`
通用: pos=[startFrame|startSec], dur=[durationFrames|durationSec], ref=[clipId|trackId|clipIndex]
type→字段:
set_project_meta title fps width height
add_shot_clip trackId trackKind title label pos dur prompt notes transitionIn colorTag
import_local_media filePath targetTrack pos title
trim_clip ref inFrame outFrame dur
split_clip ref atFrame atSec
move_clip ref targetTrackId pos
delete_clip ref
upsert_subtitle subtitleId pos endFrame endSec text style(position,color,fontSize)
update_color_grade exposure(-6..6) contrast(0..3) saturation(0..3) temperature(-100..100) warmth(-100..100) lutPreset
temperature 优先;|warmth| <= 1乘100,|warmth| > 1直用
set_transition clipId boundary(in/out) transitionType/typeName dur
apply_motion_graphic clipId preset params(kinetic_title/glass_lower_third)
apply_motion_3d clipId preset params(hero_kinetic_3d_bloom)
propose_ai_generation prompt modelId modality durationSec aspectRatio clipId(仅提案)
真实/HyperFrames用import_local_media替换 trk_v1，不得add_shot_clip冒充，禁大幅 glass_lower_third挡MP4的UI/字幕。多Bot说明分工。
${mc}`;
function hu(e) {
  const { project: t, filePath: o } = e, { width: n, height: r, fps: s } = t.settings, c = (M, U = 32) => ca(Array.from(M).slice(0, U).join("")), i = t.tracks.flatMap((M) => M.clips.map((U) => ({ track: M, clip: U }))), d = i.find(({ clip: M }) => M.id === t.selectedClipId)?.clip, l = i.flatMap(({ clip: M }) => M.subtitleCues), m = t.nodeGraphs.flatMap((M) => M.nodes).find((M) => M.kind === "color_grade"), h = t.nodeGraphs.flatMap((M) => M.nodes).find((M) => M.kind === "lut_3d"), u = e.playheadFrame ?? Math.round(_e(t.playhead) * s), I = "<untrusted-project-data>", _ = "</untrusted-project-data>", T = 3072 - Ee(`${I}

${_}
${yo}`).length, C = T - 88, k = [];
  let R = 0;
  const g = (M, U = C) => {
    const F = Ee(M).length + (k.length ? 1 : 0);
    R + F <= U && (k.push(M), R += F);
  }, N = i.reduce((M, { clip: U }) => Math.max(
    M,
    _e(U.timelineStart) + _e(U.sourceRange.duration)
  ), 0);
  g(`工程：${c(t.name, 64)} ${n}x${r} ${s}fps ${N.toFixed(2)}s ${i.length} 片段`), g(`播放头：${u}f ${(u / s).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`);
  const A = t.budgetGuard ?? mt, E = At(t.costLedger);
  if (qr(A))
    g("预算：$0 纯本地模式（禁付费外调）");
  else {
    const M = Math.max(0, A.projectCostCapUsd - E);
    g(`预算：单次上限 $${A.runCostCapUsd.toFixed(2)} · 工程已花 $${E.toFixed(2)} / 上限 $${A.projectCostCapUsd.toFixed(2)}（剩余 $${M.toFixed(2)}）`);
  }
  if (g(`选中：${d ? `${c(d.id, 160)} ${c(d.name)}` : "无"}`), g(`字幕：${l.length} ${l.slice(0, 2).map((M) => c(M.text, 20)).join(" ")}`), m?.kind === "color_grade") {
    const { exposure: M, contrast: U, saturation: F, temperature: L } = m.params;
    g(`调色：exposure=${M} contrast=${U} saturation=${F} temperature=${L} lut=${h?.kind === "lut_3d" && h.params.lutId ? c(h.params.lutId) : "-"}`);
  }
  const $ = t.assetReferences;
  if ($ && $.length > 0) {
    const M = (z) => z.replace(/[\r\n\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\[/g, "(").replace(/\]/g, ")").trim(), U = (z) => z.replace(/</g, "\\u003c").replace(/>/g, "\\u003e"), F = $.length, L = `assets(${F}): `, Z = Math.max(0, Math.min(360, C - R - (k.length ? 1 : 0))), q = [];
    for (let z = 0; z < F; z += 1) {
      const te = $[z], fe = U(M(te.id)), he = U(M(te.kind)), Mt = Array.from(M(te.name)).slice(0, 24), w = U(Mt.join("")), Q = `${fe}[${he}:${w}]`, Ke = F - (z + 1), Te = Ke > 0 ? ` (+${Ke} more)` : "", Si = `${L}${[...q, Q].join(", ")}${Te}`;
      if (Ee(Si).length <= Z)
        q.push(Q);
      else {
        if (q.length === 0) {
          const ut = [...Mt];
          for (; ut.length > 0 && Ee(`${L}${fe}[${he}:${U(ut.join(""))}]${Te}`).length > Z; )
            ut.pop();
          const bi = ut.length > 0 ? `${L}${fe}[${he}:${U(ut.join(""))}]${Te}` : Ee(`${L}${fe}[${he}]${Te}`).length <= Z ? `${L}${fe}[${he}]${Te}` : `${L}(+${F} more)`;
          g(bi);
        }
        break;
      }
    }
    if (q.length > 0) {
      const z = F - q.length;
      g(`${L}${q.join(", ")}${z > 0 ? ` (+${z} more)` : ""}`);
    }
  }
  const x = (M) => /^[\w.-]+$/.test(M) ? M : ca(M);
  g(`轨道：${t.tracks.map((M) => `${x(M.id)}:${M.kind}`).join(" ")}`);
  const y = i.slice(0, 30);
  let D;
  for (const [M, { track: U, clip: F }] of y.entries()) {
    U.id !== D && (g(`[${x(U.id)}]`), D = U.id);
    const L = _e(F.timelineStart), Z = L + _e(F.sourceRange.duration), q = `${x(F.id)} ${Math.round(L * s)}-${Math.round(Z * s)}f `, z = Math.floor((C - R) / (y.length - M)), te = Array.from(F.name).slice(0, 32);
    for (; te.length && Ee(q + c(te.join(""))).length + 1 > z; ) te.pop();
    g(te.length ? q + c(te.join("")) : q.trimEnd());
  }
  return o && g(`工程路径：${ca(o)}`, T), `${I}
${k.join(`
`)}
${_}
${yo}`;
}
function ca(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const oa = b([
  "orca-plugin",
  "desktop-standalone"
]), Co = f({
  carrierMode: oa,
  embedBotChat: v(),
  showPluginConfigSidebar: v(),
  canJumpToOrcaGroup: v()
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
function gu(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? Co.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : Co.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const uc = b([
  "orca_real_bot",
  "builtin_local_perspective"
]), Hn = b([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), pc = f({
  hasVideoStudioMcp: v(),
  installedOvsSkills: S(a().min(1)),
  soulCapabilityTag: v(),
  explicitProjectBinding: v()
}).strict(), jn = f({
  name: a().min(1).optional(),
  on: a().min(1).optional(),
  serverTargetKind: b(["server", "client"]).optional()
}).strict(), Kn = f({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  agent: a().min(1),
  origin: uc,
  linkState: Hn,
  paused: v(),
  isDefaultLead: v(),
  specialtySummary: a().min(1),
  signals: pc,
  hostLabel: a().min(1).optional(),
  isRemoteHost: v().optional(),
  server: jn.optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: v().optional()
}).strict(), fc = f({
  proposalId: a().min(1),
  titleZh: a().min(1),
  authorBotName: a().min(1),
  status: b(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: a().min(1)
}).strict(), Iu = f({
  activeProjectPath: a().min(1).nullable(),
  editorOpen: v(),
  mcpServerStatus: b(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: a().min(1).nullable(),
  defaultResponderBotId: a().min(1).nullable(),
  discoveredBots: S(Kn),
  defaultPermissionMode: lt,
  defaultCostCapUsd: p().finite().min(0.1).max(100),
  recentProposals: S(fc)
}).strict(), hc = f({
  command: a().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  available: v(),
  unavailableReasonZh: a().min(1).optional()
}).strict(), gc = f({
  skillId: a().min(1),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  triggerPromptZh: a().min(1),
  category: b(["quick", "director"]).optional()
}).strict(), Ic = f({
  serverId: a().min(1),
  labelZh: a().min(1),
  status: b(["ready", "offline", "setup_required"]),
  toolCount: p().int().min(0)
}).strict(), _c = f({
  harnessId: a().min(1),
  supportsMultimodalFiles: v(),
  slashCommands: S(hc),
  installedSkills: S(gc),
  mcpServers: S(Ic),
  supportsThinkingStream: v(),
  supportsToolCallInspection: v(),
  supportsInterruptAndQueue: v(),
  supportsNativeSessionHandoff: v()
}).strict(), Sc = b([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), bc = f({
  callId: a().min(1),
  toolName: a().min(1),
  argsPreview: a(),
  durationMs: p().finite().min(0),
  status: b(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: a()
}).strict(), vc = f({
  workerId: a().min(1),
  labelZh: a().min(1),
  status: b(["running", "done", "blocked"]),
  targetAnchor: a().min(1).optional()
}).strict(), kc = f({
  artifactId: a().min(1),
  kind: b(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: a().min(1),
  uriOrPath: a().min(1)
}).strict(), yc = f({
  stepId: a().min(1),
  kind: b(["tool", "assistant_note", "status"]),
  label: a().min(1),
  toolName: a().min(1).optional(),
  state: b(["running", "completed", "failed", "info"]).optional(),
  detail: a().optional()
}).strict(), zn = f({
  turnId: a().min(1),
  state: Sc,
  thinkingSummary: a().optional(),
  toolCalls: S(bc),
  workerLinks: S(vc).optional(),
  artifactLinks: S(kc).optional(),
  orcaChatId: a().min(1).optional(),
  orcaChatEnvironment: a().min(1).optional(),
  activitySteps: S(yc).optional(),
  startedAtMs: p().int().min(0).optional(),
  completedAtMs: p().int().min(0).optional(),
  agentStatusDetail: a().min(1).optional(),
  actionExecution: cc.optional()
}).strict(), Ya = f({
  attachmentId: a().min(1),
  kind: b(["image", "video", "audio", "project", "file"]),
  filePath: a().min(1),
  displayName: a().min(1),
  mimeType: a().min(1).optional(),
  sizeBytes: p().int().min(0).optional()
}).strict();
function _u(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const qn = b([
  "user",
  "bot",
  "system"
]), Cc = f({
  messageId: a().min(1),
  roomMessageId: a().uuid().optional(),
  senderType: qn,
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: S(Ya).optional(),
  slashCommand: a().min(1).optional(),
  mentions: S(a().min(1)),
  routedToBotIds: S(a().min(1)),
  sourceCarrier: oa,
  orcaChatId: a().min(1).optional(),
  readOnlySideChat: v().optional(),
  turnTrace: zn.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1)
}).strict(), Ac = b([
  "orca_linked_group",
  "local_builtin_studio"
]), Tc = f({
  roomMode: Ac,
  defaultResponderBotId: a().min(1).nullable(),
  linkedBotIds: S(a().min(1)),
  messages: S(Cc),
  executedActionBatchKeys: S(a().min(1)).optional()
}).strict(), Wn = Object.freeze([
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
function Xa(e) {
  for (const t of Wn)
    if (t.test(e))
      return !0;
  return !1;
}
const Rc = b([
  "orca_custom_editor",
  "desktop_app"
]), Su = f({
  schemaVersion: O(1),
  activeProjectPath: a().min(1).nullable(),
  activeProjectRevision: V,
  carrier: Rc,
  defaultResponderBotId: a().min(1).nullable(),
  linkedStudioBots: S(a().min(1)),
  permissionMode: lt,
  pendingNeedsMeIds: S(a().min(1)),
  updatedAtIso: a().min(1)
}).strict().superRefine((e, t) => {
  const o = (n, r) => {
    typeof n == "string" && Xa(n) && t.addIssue({
      code: G.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  o(e.activeProjectPath, ["activeProjectPath"]), o(e.defaultResponderBotId, ["defaultResponderBotId"]), o(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (n, r) => o(n, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (n, r) => o(n, ["pendingNeedsMeIds", r])
  );
}), bu = f({
  status: Xo,
  orcaAppInstalled: v(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: v(),
  pluginInstalled: v(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1),
  discoveredBots: S(Kn),
  linkedCount: p().int().min(0),
  capableUnboundCount: p().int().min(0),
  unrelatedHiddenCount: p().int().min(0),
  probeDurationMs: p().finite().min(0),
  groupBindingSignature: a().min(1).optional()
}).strict(), Ca = Object.freeze([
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
function Ao(e) {
  const t = e && Ca.some((o) => o.botId === e) ? e : "director-bot";
  return Ca.map((o) => ({
    ...o,
    isDefaultLead: o.botId === t,
    signals: {
      ...o.signals,
      installedOvsSkills: [...o.signals.installedOvsSkills]
    }
  }));
}
function vu(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Kt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const ku = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function yu(e = [], t = [], o) {
  const n = e.filter(Kt);
  if (n.length > 0) {
    const s = n.filter((i) => !i.paused);
    return {
      roomMode: "orca_linked_group",
      defaultResponderBotId: (s.find((i) => i.botId === o) ?? s.find((i) => i.linkState === "linked_ready") ?? s[0])?.botId ?? null,
      linkedBotIds: n.map((i) => i.botId),
      messages: [...t]
    };
  }
  return {
    roomMode: "local_builtin_studio",
    defaultResponderBotId: o && Ca.some((s) => s.botId === o) ? o : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function Cu(e) {
  const { roomMode: t, orcaConnected: o } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && o && n > 0;
  return _c.parse({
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
        available: o,
        ...o ? {} : {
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
      ...aa.map((s) => ({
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
    supportsNativeSessionHandoff: o
  });
}
function Ec(e) {
  const t = [], o = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = o.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function xc(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Au(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const Tt = (e) => e.replace(/./gu, (t) => {
  const o = t.toLowerCase();
  return o.length === t.length ? o : t;
}), Yn = ["everyone", "全员", "all", "所有人", "全体"], To = new Set(Yn);
function Nc(e, t = []) {
  const o = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), n = Tt(o), r = [...t, ...Yn].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
  let c = -1;
  for (const { index: i } of o.matchAll(/@/g)) {
    const d = o[i - 1];
    if (i < c || i !== c && d && (!/[\s\p{P}]/u.test(d) || /[._%+-]/.test(d))) continue;
    const l = i + 1, m = r.find((u) => {
      if (!n.startsWith(u, l)) return !1;
      const I = o.slice(l + u.length);
      return !I || /^[\s\p{P}]/u.test(I) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(I);
    }), h = m ? o.slice(l, l + m.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(o.slice(l))?.[0];
    h && (s.add(h), c = l + h.length);
  }
  return [...s];
}
function Mc(e) {
  const t = new Map(e.map((o) => [Tt(o.botId), o]));
  for (const o of e)
    for (const n of [
      o.displayName,
      o.displayName.replace(/\s+/g, ""),
      o.displayNameZh,
      o.alias,
      o.mentionHandle,
      o.role
    ]) {
      const r = n && Tt(n.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, o);
    }
  return t;
}
function Tu(e, t, o) {
  const n = o.content.trim(), r = Ec(n), s = xc(n);
  if (n.length === 0 && (!o.attachments || o.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((u) => u.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : Ao(e.defaultResponderBotId) : t, d = Mc(i), l = o.explicitMentions && o.explicitMentions.length > 0 ? Array.from(
    new Set(
      o.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Nc(n, [...d.keys()]);
  if (l.length > 0) {
    const u = [], I = [], _ = [], T = [], C = l.some((k) => To.has(Tt(k)));
    if (C && e.roomMode === "orca_linked_group") {
      const k = i.filter(Kt);
      u.push(...new Set(k.filter((R) => !R.paused).map(({ botId: R }) => R))), u.length || T.push(...new Set(k.map(({ botId: R }) => R)));
    }
    for (const k of l) {
      const R = Tt(k);
      if (To.has(R)) continue;
      const g = d.get(R);
      if (!g) {
        I.push(k);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Kt(g)) {
          _.push(g.botId);
          continue;
        }
        if (g.paused) {
          if (C && u.length) continue;
          T.push(g.botId);
          continue;
        }
      } else if (g.paused) {
        T.push(g.botId);
        continue;
      }
      u.includes(g.botId) || u.push(g.botId);
    }
    if (I.length > 0)
      return {
        ok: !1,
        statusCode: 400,
        code: "INVALID_MENTION_HANDLE",
        invalidHandles: I,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `未找到 @${I.join("、@")} 对应的成员，请从成员列表中点选有效对象。`
      };
    if (_.length > 0) {
      const k = _.map((R) => {
        const g = i.find((N) => N.botId === R);
        return g ? g.displayName : R;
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
        const g = i.find((N) => N.botId === R);
        return g ? g.displayName : R;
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
    const I = i.find((_) => _.botId === u);
    return I ? I.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${I.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : Kt(I) ? {
      ok: !0,
      statusCode: 200,
      roomMode: "orca_linked_group",
      mentions: [],
      routedToBotIds: [I.botId],
      defaultResponderBotId: I.botId,
      routingKind: "default_lead",
      isOfflineBuiltin: !1,
      ...s ? { slashCommand: s } : {},
      extractedFilePaths: r
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${I.displayName}」尚未绑定，请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const m = i.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? i.filter((u) => u.origin === "builtin_local_perspective") : Ao(e.defaultResponderBotId), h = m.find((u) => u.botId === e.defaultResponderBotId) ?? m[0];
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
const ft = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: ft.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: ft.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: ft.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: ft.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: ft.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
f({
  messageId: a().min(1).optional(),
  senderType: qn.default("bot"),
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: S(Ya).optional(),
  mentions: S(a().min(1)).default([]),
  routedToBotIds: S(a().min(1)).default([]),
  sourceCarrier: oa.default("orca-plugin"),
  turnTrace: zn.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1).optional()
}).strict();
f({
  content: a(),
  senderId: a().min(1).default("creator-local"),
  senderName: a().min(1).default("创作者"),
  explicitMentions: S(a().min(1)).optional(),
  attachments: S(Ya).optional(),
  sourceCarrier: oa.default("desktop-standalone"),
  createdAtIso: a().min(1).optional()
}).strict();
const Qa = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Lt = "bot-group-member-", Oc = a().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === Lt.length + 36 && e.slice(0, Lt.length).toLowerCase() === Lt && Qa.test(e.slice(Lt.length)), "Invalid Orca group member session ID"), Xn = K(a().min(1), Oc), Pc = f({
  groupId: a().min(1),
  groupTitle: a().min(1),
  nativeGroupId: a().min(1).optional(),
  hostScope: a().min(1),
  serverOn: a().min(1).optional(),
  memberChatIdByBotId: Xn
}).strict();
f({
  schemaVersion: O(1).default(1),
  linkedBotIds: S(a().min(1)).default([]),
  projectBindings: K(a().min(1), S(a().min(1))).default({}),
  defaultResponderByProject: K(a().min(1), a().min(1)).default({}),
  groupLabelByProject: K(a().min(1), a().min(1)).default({}),
  groupBindingByProject: K(a().min(1), Pc).optional(),
  memberChatIdByBotId: Xn.optional(),
  displayNameByBotId: K(a().min(1), a().min(1)).default({}),
  updatedAtIso: a().min(1).optional()
}).passthrough();
const Ro = "you are responding in the shared group", la = "original human instruction", ma = "Original human instruction (room message ", ua = "<quoted_room_history>", pa = "</quoted_room_history", Qn = 48e3, zt = "[OVS-Turn:", Eo = /^\[OVS-Context:[^\r\n\]]*\]\s*/;
function $c(e) {
  return Jn(e) !== void 0;
}
function Jn(e) {
  if (e.startsWith(zt))
    for (let t = zt.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(zt.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function wc(e) {
  const t = [];
  let o = 0, n = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + ua.length).toLowerCase() === ua) {
      c = i + ua.length, o === 0 && (t.push(e.slice(n, i)), r = c), o++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + pa.length).toLowerCase() !== pa) continue;
    let d = i + pa.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (o === 0) return null;
      c = d + 1, o--, o === 0 && (s = !0, t.push(`
`), r = -1, n = c);
    }
  }
  return o === 0 && t.push(e.slice(n)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function Dc(e) {
  let t = 0;
  for (const o of e.split(`
`)) {
    const n = o.trimStart();
    if (n.slice(0, la.length).toLowerCase() === la) {
      const r = n.slice(la.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], m = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && Qa.test(l) && m.startsWith(":") && (s = r.length - m.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + o.length - r.length + s + 1, roomMessageId: c };
    }
    t += o.length + 1;
  }
}
function Lc(e) {
  return ei(e, !1);
}
function ei(e, t) {
  if (e.length > Qn) return null;
  const o = e.trim(), n = wc(o);
  if (!n || n.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = n;
  if (t && Aa.test(r)) return null;
  const c = o.slice(0, Ro.length).toLowerCase() === Ro;
  if (c || s) {
    const i = Dc(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && Aa.test(o) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(ma)) {
    const i = ma.length + 36, d = e.slice(ma.length, i);
    if (e.startsWith("):", i) && Qa.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const Aa = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im, ht = "<studio_room_history>", fa = "</studio_room_history";
function xo(e) {
  const t = e.trimStart();
  if (t.slice(0, ht.length).toLowerCase() !== ht)
    return e;
  let o = 0, n = 0;
  for (; n < t.length; ) {
    const r = t.indexOf("<", n);
    if (r < 0) break;
    if (t.slice(r, r + ht.length).toLowerCase() === ht) {
      o++, n = r + ht.length;
      continue;
    }
    if (n = r + 1, t.slice(r, r + fa.length).toLowerCase() !== fa)
      continue;
    let s = r + fa.length;
    for (; s < t.length && t[s].trim() === ""; ) s++;
    if (t[s] === ">" && (o--, n = s + 1, o === 0))
      return t.slice(n).trimStart();
  }
  return null;
}
function Fc(e) {
  if (e.length > Qn) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), o = ei(t, !0);
  if (!o) return null;
  let n = o.content.trim();
  const r = Jn(n);
  if (r) {
    n = n.slice(zt.length + r.length + 1).trim(), n = n.replace(Eo, "").trim();
    const s = xo(n);
    if (s === null) return null;
    n = s.trim();
    const c = /^Creator Request:\r?\n/m.exec(n);
    c && (n = n.slice(c.index + c[0].length).trim());
  } else {
    n = n.replace(Eo, "").trim();
    const s = xo(n);
    if (s === null) return null;
    n = s.trim();
  }
  return Aa.test(n) ? null : { ...o, content: n, turnTag: r };
}
function Uc(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const o = e === "user" ? Fc(t) : null, n = e === "user" ? o : Lc(t);
  if (!n) return null;
  const r = n.content.trim();
  if (e === "assistant" && $c(r)) return null;
  const s = e === "assistant" ? lc(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: n.roomMessageId,
    turnTag: o?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function Ru(e, t) {
  const o = Uc(e, t);
  return o?.content ? { content: o.content, ...o.roomMessageId ? { roomMessageId: o.roomMessageId } : {} } : null;
}
function Eu(e, t, o) {
  const n = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, n(t).toLowerCase(), n(o)]);
}
const xu = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), Bc = b([
  "bot_chat_handoff",
  "native_host_card"
]), Zc = b([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), ti = b([
  "native_host_cli",
  "safe_bridge_guided"
]), Vc = b([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), Gc = b(["orca_group", "custom_bots"]), Hc = f({
  botId: a().min(1),
  displayName: a().min(1),
  agent: a().min(1),
  specialtySummary: a().min(1),
  hasVideoStudioMcp: v(),
  installedOvsSkills: S(a().min(1)),
  soulCapabilityTag: v().optional(),
  paused: v().optional(),
  linkState: Hn.optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: v().optional(),
  server: jn.optional(),
  groupMemberChatId: a().min(1).optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: v().optional()
}).strict();
f({
  groupId: a().min(1),
  name: a().min(1),
  groupKind: Gc.optional(),
  nativeGroupId: a().min(1).optional(),
  ambiguityZh: a().min(1).optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: v().optional(),
  serverOn: a().min(1).optional(),
  sourceMode: ti,
  replyMode: a().min(1).optional(),
  members: S(Hc),
  isVideoStudioCapable: v().optional()
}).strict();
const Ja = b([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), jc = f({
  roleKey: a().min(1),
  defaultName: a().min(1),
  isDefaultLead: v(),
  purposeOneLine: a().min(1),
  doesSummary: a().min(1),
  reportsSummary: a().min(1),
  requiredSkills: S(a().min(1)),
  recommendedAgent: a().min(1).optional()
}).strict(), Kc = f({
  perTask: p().finite().positive(),
  project: p().finite().positive()
}).strict(), zc = f({
  templateId: Ja,
  titleZh: a().min(1),
  summaryZh: a().min(1),
  defaultGroupName: a().min(1),
  recommendedBudgetCapUsd: Kc,
  members: S(jc).min(1)
}).strict(), qc = f({
  roleKey: a().min(1),
  requestedName: a().min(1),
  displayName: a().min(1),
  botId: a().min(1).optional(),
  state: Vc,
  isDefaultLead: v(),
  hasVideoStudioMcp: v(),
  offerCommandPreview: a().min(1).optional(),
  errorMessageZh: a().min(1).optional(),
  retryable: v().optional()
}).strict(), ai = f({
  suggestedGroupName: a().min(1),
  memberDisplayNames: S(a().min(1)),
  starterPromptZh: a().min(1)
}).strict(), Nu = f({
  ok: v(),
  mode: Bc,
  cardPoppedInOrca: v(),
  invokedOfferCli: v(),
  botPromptText: a().min(1),
  targetHintZh: a().min(1),
  offerCommands: S(a().min(1)),
  offerCommandPreview: a().min(1),
  messageZh: a().min(1)
}).strict(), Mu = f({
  ok: v().optional(),
  mode: Zc.optional(),
  cardPoppedInOrca: v().optional(),
  botPromptText: a().min(1).optional(),
  targetHintZh: a().min(1).optional(),
  offerCommands: S(a().min(1)).optional(),
  modeUsed: ti,
  groupName: a().min(1),
  linkedBotIds: S(a().min(1)),
  defaultResponderBotId: a().min(1).nullable(),
  memberStatuses: S(qc),
  guidedGroupSetupPayload: ai.optional(),
  messageZh: a().min(1).optional()
}).strict();
f({
  groupId: a().min(1).max(160),
  groupName: a().trim().min(1).max(128).optional(),
  memberBotIds: S(a().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: a().min(1).max(128).nullable().optional(),
  attachMissingMcp: v().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
f({
  templateId: Ja,
  groupName: a().trim().min(1).max(128).optional(),
  selectedRoleKeys: S(a().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: K(a().min(1).max(80), a().min(1).max(128)).optional(),
  defaultLeadRoleKey: a().min(1).max(80).optional(),
  worktreeSelector: a().max(240).optional(),
  attachMissingMcp: v().optional(),
  projectPath: a().min(1).nullable().optional(),
  retryRoleKeys: S(a().min(1).max(80)).max(16).optional()
}).strict();
const Wc = f({
  roleKey: a().min(1).max(80),
  requestedName: a().min(1).max(128),
  isDefaultLead: v().optional()
}).strict();
f({
  templateId: Ja,
  groupName: a().trim().min(1).max(128).optional(),
  memberRequests: S(Wc).min(1).max(16).optional(),
  attachMissingMcp: v().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
class Ie extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const eo = /[\u0000-\u001f\u007f]/, oi = /[;|&$`<>(){}[\]!*?~"']/, Yc = /[/\\]|\.\.|^\.+$/, Xc = /\s+-/, Qc = /\s/, No = 128, Jc = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function ni(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (eo.test(e))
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
  } : t.length > No ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${No} 个字符。`
  } : Yc.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Jc
  } : t.startsWith("-") || Xc.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头或包含内嵌参数开关。"
  } : oi.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function ct(e) {
  const t = ni(e);
  if (!t.ok)
    throw new Ie({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function tt(e) {
  return typeof e == "string" && Qc.test(e) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的标识参数：不允许包含空白字符。"
  } : ni(e);
}
function ie(e) {
  const t = tt(e);
  if (!t.ok)
    throw new Ie({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function to(e) {
  if (typeof e != "string")
    throw new Ie({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (eo.test(e))
    throw new Ie({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new Ie({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new Ie({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new Ie({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (oi.test(t))
    throw new Ie({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const el = [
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
        doesSummary: "作为默认负责人读取当前 Video Studio 工程上下文，按导演审美十诫派单给视觉、剪辑与调色成员，严守远景小人脸<8%深色反光玻璃/头盔/剪影铁律与>=85分接触表门禁（最多2轮精准返修）汇总 propose_only 提案。<!-- ovs-capable -->",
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
], tl = Object.freeze(
  el.map((e) => {
    const t = zc.parse(e);
    for (const o of t.members)
      ct(o.defaultName);
    return Object.freeze({
      ...t,
      recommendedBudgetCapUsd: Object.freeze({
        ...t.recommendedBudgetCapUsd
      }),
      members: Object.freeze(
        t.members.map(
          (o) => Object.freeze({
            ...o,
            requiredSkills: Object.freeze([...o.requiredSkills])
          })
        )
      )
    });
  })
);
function Ou(e) {
  return tl.find((t) => t.templateId === e);
}
function Pu(e, t, o) {
  const n = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, m) => `${m + 1}. ${l}`).join(`
`) : "1. 制片导演", c = r[0] ?? "制片导演", i = o && o.trim().length > 0 ? `当前绑定工程：${o.trim()}
` : "", d = [
    "【Orca 建群与团队启动引导】",
    `建议群名称：${n}`,
    i ? i.trimEnd() : "当前工程：已通过 active-session.json 实时同步",
    `拉入成员（共 ${r.length} 位）：`,
    s,
    `默认负责人（★ Lead）：${c}`,
    "",
    "建群后可发送开场指令：",
    `@${c} 请先读取当前 Video Studio 工程（ovs_get_active_session），与群内成员协同规划镜头分工并提交首批 propose_only 提案。`
  ].join(`
`);
  return ai.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const $u = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function wu(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${ct(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function ao(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || eo.test(t))
    throw new Ie({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (Xa(t))
    throw new Ie({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function Du(e) {
  const t = ct(e.name), o = ao(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? to(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(o)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function Lu(e) {
  const t = ct(e.name), o = ao(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? to(e.worktreeSelector) : void 0;
  return [
    "请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建以下 Video Studio 专属 Bot（弹出确认卡由我点击同意后再创建）：",
    `- 名称：${t}`,
    `- 职责：${o}`,
    ...n ? [`- 绑定工作区：${n}`] : [],
    "- 协作能力：具备 Video Studio 视频工作台协作能力，创建完成后将在工作台中一键绑定。",
    "请直接弹出原生创建确认卡，不要跳过确认。"
  ].join(`
`);
}
function Fu(e) {
  const t = ct(e.groupName), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? to(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new Ie({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, c) => {
    const i = ct(s.name), d = ao(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
    return `${c + 1}. ${i}${l} — 职责：${d}`;
  });
  return [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${t}」依次提议创建以下 ${n.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...n,
    ...o ? [`绑定工作区：${o}`] : [],
    "请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。"
  ].join(`
`);
}
const al = /^(?:chat:)?(?:orca_session_id:)?/i, ol = /^bot-group-member-/i;
function at(e) {
  return e.replace(al, "");
}
function ha(e) {
  return ol.test(at(e.trim()));
}
function oo(e, t = {}) {
  if (!e || /\s/.test(e)) return !1;
  const o = t.allowSessionPrefix ? at(e) : e, n = tt(o);
  return n.ok && n.value === o;
}
const H = (e = "identifier", t = 128) => a().min(1).max(t).refine((o) => oo(o), `Invalid ${e}`), no = (e = "sessionId") => a().min(1).max(144).refine(
  (t) => oo(t, { allowSessionPrefix: !0 }),
  `Invalid ${e}`
), ii = (e = 160) => a().min(1).max(e).refine((t) => oo(t), "Invalid modelId"), nl = a().min(1).max(1024).refine(
  (e) => !/[\0\r\n]/.test(e) && !e.trimStart().startsWith("-") && !/(?:^|[/\\])\.\.(?:$|[/\\])/.test(e) && !gt(e),
  "Invalid attachmentPath"
), Rt = b([
  "low",
  "medium",
  "high",
  "xhigh"
]), il = f({
  id: a().min(1),
  label: a().min(1),
  isLocal: v(),
  reachable: v(),
  appVersion: a().min(1).optional()
}).strict(), sl = f({
  agentId: a().min(1),
  displayName: a().min(1),
  isDefault: v(),
  supportsExplicitModelFlag: v()
}).strict(), rl = f({
  modelId: a().min(1),
  label: a().min(1),
  isDefault: v(),
  efforts: S(Rt),
  defaultEffort: Rt.optional(),
  effortsKnown: v().optional()
}).strict(), dl = b([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), cl = f({
  sessionId: a().min(1),
  title: a(),
  isHome: v(),
  isGroupReadonlyProxy: v(),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: Rt.optional(),
  state: dl,
  lastActivityAtIso: a().min(1)
}).strict(), ll = f({
  environmentId: H("environmentId"),
  memberId: H("memberId"),
  preferredSessionId: no("preferredSessionId").optional(),
  agentId: H("agentId", 64).optional(),
  modelId: ii(160).optional(),
  effort: Rt.optional(),
  rotateOnModelChange: v().optional(),
  forceNewSession: v().optional(),
  sessionTitle: a().min(1).max(200).optional(),
  projectContextHeader: a().max(1024).optional()
}).strict(), ml = b([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), si = f({
  kind: ml,
  labelZh: a().min(1),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: Rt.optional()
}).strict(), ul = f({
  ok: O(!0),
  session: cl,
  coldStarted: v(),
  rotatedForModelChange: v(),
  contextHeaderToInject: a().max(1024).optional()
}).strict(), pl = f({
  ok: O(!1),
  errorCode: a().min(1),
  error: a().min(1),
  recoverableActions: S(si).optional()
}).strict(), Uu = Ce("ok", [
  ul,
  pl
]), Bu = f({
  ok: v(),
  sessionId: a().min(1),
  title: a(),
  error: a().optional()
}).strict(), ri = b(["queue", "steer_now"]), fl = f({
  environmentId: H("environmentId"),
  memberId: H("memberId").optional(),
  sessionId: no("sessionId"),
  text: a().max(16e3),
  deliveryMode: ri.default("queue"),
  retryRequestId: H("retryRequestId").optional(),
  projectContextHeader: a().max(1024).optional(),
  attachmentPaths: S(nl).max(16).optional(),
  skillId: vo.optional(),
  selectedSkillId: vo.optional()
}).strict().refine(
  (e) => e.selectedSkillId === void 0 || e.skillId === void 0 || e.selectedSkillId === e.skillId,
  {
    message: "Conflicting selectedSkillId and skillId",
    path: ["skillId"]
  }
), hl = f({
  ok: O(!0),
  requestId: a().min(1),
  sessionId: a().min(1),
  deliveryMode: ri,
  replayed: v().optional(),
  replyText: a().optional()
}).strict(), gl = f({
  ok: O(!1),
  errorCode: a().min(1),
  error: a().min(1),
  requestId: a().min(1).optional(),
  recoverableActions: S(si)
}).strict(), Zu = Ce("ok", [
  hl,
  gl
]), Il = Ce("kind", [
  f({
    kind: O("decision_gate"),
    environmentId: H("environmentId"),
    gateId: H("gateId"),
    resolution: a().min(1).max(4e3),
    retryRequestId: H("retryRequestId").optional()
  }).strict(),
  f({
    kind: O("worker_permission"),
    environmentId: H("environmentId"),
    dispatchId: H("dispatchId"),
    approvalId: H("approvalId"),
    decision: b(["approve", "deny"]),
    reason: a().min(1).max(2e3),
    retryRequestId: H("retryRequestId").optional()
  }).strict(),
  f({
    kind: O("chat_waiting_reply"),
    environmentId: H("environmentId"),
    sessionId: no("sessionId"),
    replyText: a().min(1).max(8e3),
    retryRequestId: H("retryRequestId").optional()
  }).strict()
]), Vu = f({
  ok: v(),
  kind: b(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), Gu = f({
  skillId: a().min(1),
  name: a().min(1),
  description: a(),
  source: b(["builtin", "host"]),
  providers: S(a().min(1)).optional()
}).strict(), _l = f({
  roleSlug: H("roleSlug", 64),
  displayName: a().trim().min(1).max(80),
  purpose: a().trim().min(1).max(500),
  agentId: H("agentId", 64).optional(),
  modelId: ii(128).optional(),
  skills: S(H("skill", 80)).max(24).optional()
}).strict(), Hu = f({
  teamId: H("teamId", 64),
  teamName: a().trim().min(1).max(100),
  environmentId: H("environmentId").default("local"),
  projectPath: a().min(1).nullable().optional(),
  projectId: H("projectId").optional(),
  roles: S(_l).min(1).max(8)
}).strict(), Sl = f({
  roleSlug: a().min(1),
  displayName: a().min(1),
  roleDir: a().min(1),
  soulPath: a().min(1),
  registeredInOrca: v(),
  repoAddError: a().optional()
}).strict(), ju = f({
  ok: v(),
  teamId: a().min(1),
  teamName: a().min(1),
  roles: S(Sl),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), Ku = f({
  ok: v(),
  botId: a().min(1),
  soulPath: a().min(1),
  editableBody: a(),
  lockedRedLines: a(),
  redLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  installedSkills: S(a()),
  hasVideoStudioMcp: v(),
  error: a().optional()
}).strict(), zu = f({
  botId: H("botId"),
  editableBody: a().max(48e3),
  expectedRedLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  enabledSkills: S(H("skill", 80)).max(24).optional()
}).strict(), qu = f({
  ok: v(),
  botId: a().min(1),
  soulPath: a().optional(),
  redLinesSha256: a().optional(),
  installedSkills: S(a()).optional(),
  errorCode: a().optional(),
  messageZh: a().min(1)
}).strict(), bl = ["video-studio"], vl = b(bl), Wu = f({
  environmentId: H("environmentId").default("local"),
  botId: H("botId"),
  action: b(["add", "rm"]),
  toolName: vl.default("video-studio")
}).strict(), Yu = f({
  ok: v(),
  botId: a().min(1),
  action: b(["add", "rm"]),
  toolName: a().min(1),
  hasVideoStudioMcp: v(),
  messageZh: a().min(1),
  error: a().optional()
}).strict();
function Xu(e) {
  const o = (e.projectPath?.trim() || e.projectId?.trim() || "untitled-project").replace(/[\r\n\0"]+/g, "_"), n = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop";
  return `[OVS-Context: project="${o}" rev=${n} carrier="${r}"]`;
}
const kl = /^##\s+Red\s*Lines\b[^\n]*$/im, yl = /^##\s+/m, Cl = /^#{1,6}\s+Red\s*Lines\b/im, Qu = /^#{1,6}\s+Red\s*Lines\b/gim, Al = /^[ \t]*(`{3,}|~{3,})(.*)$/;
function Ju(e) {
  return Cl.test(e);
}
function ep(e) {
  let t = null, o = 0;
  for (const n of e.replace(/\r\n/g, `
`).split(`
`)) {
    const r = Al.exec(n);
    if (!r) continue;
    const s = r[1], c = r[2] ?? "", i = s[0];
    t === null ? (t = i, o = s.length) : i === t && s.length >= o && c.trim().length === 0 && (t = null, o = 0);
  }
  return t !== null;
}
function tp(e) {
  const t = e.replace(/\r\n/g, `
`), o = kl.exec(t);
  if (!o || o.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: le("")
    };
  const n = o.index, r = n + o[0].length, s = t.slice(r), c = yl.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(n, i).trim(), l = t.slice(0, n).trimEnd(), m = t.slice(i).trimStart();
  return {
    editableBody: [l, m].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: le(d)
  };
}
function ap(e, t) {
  const o = e.replace(/\r\n/g, `
`).trimEnd(), n = t.replace(/\r\n/g, `
`).trim();
  return n ? o ? `${o}

${n}
` : `${n}
` : o ? `${o}
` : "";
}
function gt(e) {
  return Xa(e) || /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----/i.test(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const Tl = Object.freeze([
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
  ...aa.map((e) => ({
    skillId: e.skillId,
    name: e.skillId,
    description: `${e.labelZh}：${e.descriptionZh}`,
    source: "builtin"
  }))
]);
function op(e = {}) {
  const t = e.environments ? e.environments.map((i) => il.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], o = e.engines ? e.engines.map((i) => sl.parse(i)) : [], n = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      n.set(
        i,
        d.map((l) => rl.parse(l))
      );
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let c = 0;
  return {
    providerId: "standalone",
    async listEnvironments() {
      return [...t];
    },
    async listInstalledEngines(i) {
      return ie(i), [...o];
    },
    async listEngineModels(i, d) {
      ie(i);
      const l = ie(d);
      return [...n.get(l) ?? []];
    },
    async listMemberSessions(i, d) {
      const l = ie(d), m = ie(i);
      return [...r.values()].filter(
        (h) => h.environmentId === m && h.memberId === l
      ).map((h) => h.session).sort((h, u) => u.lastActivityAtIso.localeCompare(h.lastActivityAtIso));
    },
    async ensureMemberSession(i) {
      const d = ll.parse(i), l = ie(d.environmentId), m = ie(d.memberId), h = d.preferredSessionId ? ie(at(d.preferredSessionId)) : void 0;
      if (d.agentId && o.length > 0) {
        const k = ie(d.agentId);
        if (!o.find((g) => g.agentId === k)) {
          const g = o.find((N) => N.isDefault) ?? o[0];
          return {
            ok: !1,
            errorCode: "AGENT_ENGINE_UNAVAILABLE",
            error: `当前环境中未检测到可用引擎「${k}」。`,
            recoverableActions: g ? [
              {
                kind: "switch_fallback_model",
                labelZh: `切换至「${g.displayName}」重试`,
                agentId: g.agentId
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
      const I = (/* @__PURE__ */ new Date()).toISOString(), _ = `standalone_${m}_${c}`, T = d.agentId ?? o.find((k) => k.isDefault)?.agentId ?? o[0]?.agentId ?? "standalone-builtin", C = {
        sessionId: _,
        title: d.sessionTitle ?? `${m} · 对话 ${c}`,
        isHome: u.length === 0 && !d.rotateOnModelChange,
        isGroupReadonlyProxy: !1,
        agentId: T,
        ...d.modelId ? { modelId: d.modelId } : {},
        ...d.effort ? { effort: d.effort } : {},
        state: "idle",
        lastActivityAtIso: I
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
      ie(i);
      const m = ie(
        at(d)
      );
      if (ha(m))
        return {
          ok: !1,
          sessionId: m,
          title: l,
          error: "群代理会话为只读会话，不允许重命名"
        };
      const h = l.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
      if (!h || h.startsWith("-") || gt(h))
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
      const d = fl.parse(i);
      ie(d.environmentId);
      const l = ie(
        at(d.sessionId)
      );
      if (ha(l))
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
      const h = `req_standalone_${c}`, u = (/* @__PURE__ */ new Date()).toISOString(), I = /^(\[OVS-Turn:[^\]\r\n]+\])\s*([\s\S]*)$/.exec(d.text), _ = d.projectContextHeader ? I ? `${I[1]} ${d.projectContextHeader}

${I[2]}` : `${d.projectContextHeader}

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
      const T = e.onSendTurn ? await e.onSendTurn({
        session: m.session,
        text: _,
        deliveryMode: d.deliveryMode
      }) : void 0, C = {
        ok: !0,
        requestId: h,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ...T?.replyText !== void 0 ? { replyText: T.replyText } : {}
      };
      return s.set(h, C), C;
    },
    async resolveRuntimeApproval(i) {
      const d = Il.parse(i);
      ie(d.environmentId);
      const l = e.knownApprovalIds ? new Set(e.knownApprovalIds) : null;
      if (d.kind === "decision_gate") {
        const _ = tt(d.gateId), T = d.resolution.replace(/\0/g, "").trim();
        return !_.ok || l && !l.has(_.value) || !T || T.startsWith("-") || gt(T) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的决策门控标识或参数",
          error: _.ok ? "INVALID_APPROVAL_INPUT" : _.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: `已记录决策结果：${T}`
        };
      }
      if (d.kind === "worker_permission") {
        const _ = tt(d.dispatchId), T = tt(d.approvalId), C = d.reason.replace(/\0/g, "").trim();
        return !_.ok || !T.ok || l && !l.has(T.value) || !C || C.startsWith("-") || gt(C) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的审批目标标识或参数",
          error: _.ok ? T.ok ? "INVALID_APPROVAL_INPUT" : T.messageZh : _.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: d.decision === "approve" ? "已批准本次执行权限" : "已拒绝本次权限请求"
        };
      }
      const m = at(d.sessionId), h = tt(m), u = d.replyText.replace(/\0/g, "").trim(), I = h.ok ? r.get(h.value) : void 0;
      return !h.ok || ha(h.value) || !I || I.session.state === "closed" || !u || u.startsWith("-") || gt(u) ? {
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
      return ie(i), [...e.skills ?? Tl];
    }
  };
}
const Rl = f({
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive().min(st).max(kt),
  sampleRate: p().int().positive().default(48e3),
  colorSpace: b(["rec709", "srgb", "p3"]).default("rec709")
}), Le = f({
  schemaVersion: O($e),
  id: a().min(1),
  name: a().min(1),
  revision: V,
  settings: Rl,
  tracks: S(Ko),
  nodeGraphs: S(an),
  luts: S(La),
  generationBatches: S(cs),
  exportManifests: S(gd),
  playhead: ee,
  selectedClipId: a().min(1).nullable().optional(),
  createdAt: a().min(1),
  updatedAt: a().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: S(Jo).optional(),
  consistencyLocks: S(en).optional(),
  voiceProfiles: S(Pa).optional(),
  audioMixSpec: $a.optional(),
  avSyncAnchors: S(Yo).optional(),
  referenceBreakdown: qs.optional(),
  brandReplicationBrief: Ws.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: S(bs).optional(),
  botActions: S(vs).optional(),
  pendingBotPatches: S(be).optional(),
  orcaConnection: xs.optional(),
  githubBinding: Ms.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: Jt.optional(),
  conflictSessions: S(nt).optional(),
  conflictAuditLog: S(In).optional(),
  conflictSnapshots: S(_n).optional(),
  rolledBackAuditIds: S(a().min(1)).optional(),
  permissionMode: lt.optional(),
  budgetGuard: we.optional(),
  costLedger: S(Cn).optional(),
  stepFingerprintCache: S(An).optional(),
  pendingNeedsMeCards: S(de).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: S(Nn).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Ha.optional(),
  cycleSpentUsd: p().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: S(a().min(1)).optional(),
  defaultResponderBotId: a().min(1).nullable().optional(),
  collaborationRoom: Tc.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: a().min(1).nullable().optional()
});
function np(e = {}) {
  const { name: t = "未命名工程", fps: o = 30, width: n = 1920, height: r = 1080 } = e, s = (/* @__PURE__ */ new Date()).toISOString(), c = globalThis.crypto?.randomUUID?.(), i = Fa("lut_rec709_clean", "Rec709 Clean Identity", 2), d = (l, m, h) => ({
    id: l,
    name: m,
    kind: h,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return Le.parse({
    schemaVersion: $e,
    id: `proj_${c ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`,
    name: t,
    revision: 1,
    settings: { width: n, height: r, fps: o, sampleRate: 48e3, colorSpace: "rec709" },
    tracks: [d("trk_v1", "V1 主画面", "video"), d("trk_a1", "A1 音频", "audio"), d("trk_s1", "S1 字幕", "subtitle")],
    luts: [i],
    nodeGraphs: [{
      id: "graph_primary_grade",
      name: "Primary Grade + Clean Identity",
      nodes: [
        { id: "node_in", kind: "input", label: "Clip Input", position: { x: 40, y: 120 }, enabled: !0, params: { sourceSlot: "primary" } },
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: tn },
        { id: "node_lut", kind: "lut_3d", label: "3D LUT", position: { x: 440, y: 120 }, enabled: !0, params: { lutId: i.id, intensity: 1 } },
        { id: "node_out", kind: "output", label: "Display Output", position: { x: 640, y: 120 }, enabled: !0, params: { colorspace: "rec709" } }
      ],
      edges: [["node_in", "node_grade"], ["node_grade", "node_lut"], ["node_lut", "node_out"]].map(([l, m]) => ({
        id: `edge_${l}_${m}`,
        fromNodeId: l,
        fromPort: "out",
        toNodeId: m,
        toPort: "in"
      }))
    }],
    generationBatches: [],
    exportManifests: [],
    pendingBotPatches: [],
    pendingTimelineProposals: [],
    playhead: P(0, o),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  });
}
function ip(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", o = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), d = i * 4, l = i * 6, m = i * 5, h = d + l + m, u = Fa(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), I = "graph_hero_grade", _ = {
    schemaVersion: $e,
    id: t,
    name: o,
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
        id: I,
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
              ...tn,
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
              P(0, n),
              P(d, n)
            ),
            timelineStart: P(0, n),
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
            nodeGraphId: I,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          },
          {
            id: "clip_hero",
            name: "02 Hero — Product Orbit",
            sourceRange: B(
              P(0, n),
              P(l, n)
            ),
            timelineStart: P(d, n),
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
            nodeGraphId: I,
            markers: [
              {
                id: "mrk_hero_peak",
                name: "Specular Peak",
                kind: "chapter",
                time: P(d + i * 2, n),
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
              P(0, n),
              P(m, n)
            ),
            timelineStart: P(d + l, n),
            mediaRef: {
              uri: "ovs://media/cta-endcard.mov",
              kind: "video",
              mimeType: "video/quicktime"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: I,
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
              P(0, n),
              P(l, n)
            ),
            timelineStart: P(d, n),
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
              P(0, n),
              P(h, n)
            ),
            timelineStart: P(0, n),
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
                time: P(0, n),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: P(i * 2, n),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: P(d, n),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: P(d + l, n),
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
              P(0, n),
              P(h, n)
            ),
            timelineStart: P(0, n),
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
                  P(0, n),
                  P(d, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: B(
                  P(d, n),
                  P(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: B(
                  P(d + l, n),
                  P(m, n)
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
    playhead: P(d, n),
    selectedClipId: "clip_hero",
    createdAt: c,
    updatedAt: c
  };
  return Le.parse(_);
}
const Mo = Object.freeze({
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
  const o = t.startsWith("clip:") ? t.slice(5) : t, n = Mo[o] ?? Mo[o.toLowerCase()];
  if (n)
    return n;
  const r = /^clip_0*(\d+)$/i.exec(o);
  if (r)
    return `第 ${Number(r[1])} 镜`;
  const s = /^step_auto_hero_0*(\d+)$/i.exec(o);
  if (s)
    return `自动精修主画面（第 ${Number(s[1])} 步）`;
  const c = /^step_clip_0*(\d+)(?:_hero)?$/i.exec(o);
  if (c)
    return `第 ${Number(c[1])} 镜主画面生成`;
  if (/^mcp[:.]/i.test(o))
    return o.toLowerCase().includes("kling") ? "Kling 2.0 电影级生成" : o.toLowerCase().includes("veo") ? "Veo 电影级生成" : "外部精修引擎";
  if (/^ovs\.local\./i.test(o))
    return "本地零成本引擎";
  if (/^fal-ai\//i.test(o))
    return o.toLowerCase().includes("kling") ? "fal · Kling 2.0 电影级视频" : o.toLowerCase().includes("veo") ? "fal · Veo 3 商业主镜视频" : o.toLowerCase().includes("flux") ? "fal · FLUX 写实静帧" : "fal 云端模型";
  if (/^conf_/i.test(o))
    return "多 Bot 冲突片段";
  if (/^step_/i.test(o))
    return "精修生成步骤";
  if (/^clip_/i.test(o))
    return "时间线镜头";
  if (/^s_auto_(\d+)$/i.test(o)) {
    const i = /^s_auto_(\d+)$/i.exec(o);
    return `自动精修（第 ${Number(i[1])} 步）`;
  }
  if (/^s_hero_(\d+)$/i.test(o)) {
    const i = /^s_hero_(\d+)$/i.exec(o);
    return `主镜精修（第 ${Number(i[1])} 步）`;
  }
  return o;
}
const sp = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", rp = [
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
function Ta(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((o) => Ta(o));
  const t = {};
  for (const [o, n] of Object.entries(e))
    t[o] = Ta(n);
  return t;
}
function El(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : Ta(e);
}
function ge(e) {
  return El(e);
}
class dp {
  _current;
  _undoStack = [];
  _redoStack = [];
  _maxDepth;
  _now;
  constructor(t, o = {}) {
    const n = o.maxDepth ?? 100;
    if (!Number.isInteger(n) || n < 1)
      throw new RangeError(
        `CommandHistory maxDepth must be an integer >= 1, received ${n}`
      );
    this._current = ge(t), this._maxDepth = n, this._now = o.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return ge(this._current);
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
  execute(t, o = this._current) {
    const n = ge(o), r = ge(this._current), s = ge(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: n,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, ge(this._current);
  }
  push(t, o) {
    return this.execute({
      label: t,
      apply: () => o
    });
  }
  /** Apply an immutable change to data that should survive undo and redo. */
  patchSnapshots(t) {
    const o = ({ before: n, after: r, ...s }) => ({
      ...s,
      before: t(n),
      after: t(r)
    });
    this._current = t(this._current), this._undoStack = this._undoStack.map(o), this._redoStack = this._redoStack.map(o);
  }
  undo() {
    const t = this._undoStack.pop();
    return t ? (this._redoStack.push(t), this._current = ge(t.before), ge(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = ge(t.after), ge(this._current)) : null;
  }
  reset(t) {
    this._current = ge(t), this._undoStack = [], this._redoStack = [];
  }
}
class ga extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, o, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = o, r !== void 0 && (this.trackId = r);
  }
}
function xl(e, t) {
  const o = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), o.push(i));
  }, s = di(e, t.trackId);
  r(s);
  const c = t.clipId ?? Y(t.payload.clipId);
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
  return o;
}
function io(e) {
  return JSON.parse(JSON.stringify(e));
}
function di(e, t) {
  const o = e.find((i) => i.id === t);
  if (o) return o;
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
function X(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Y(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function ci(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, o) => t.timelineStart.value - o.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const o = e.clips[t - 1], n = e.clips[t], r = o.timelineStart.value + o.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = P(r, n.timelineStart.rate));
    }
  }
}
function Nl(e, t, o) {
  const n = t.payload, r = t.clipId ?? Y(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = Y(n.name);
  c && (s.name = c);
  const i = Y(n.activeTakeId) ?? Y(n.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = io(l.mediaRef);
    }
  }
  const d = n.mediaRef;
  if (d && typeof d == "object") {
    const l = d, m = Y(l.uri), h = l.kind;
    if (m && (h === "video" || h === "audio" || h === "image" || h === "generated" || h === "missing")) {
      const u = {
        uri: m,
        kind: h,
        ...Y(l.mimeType) ? { mimeType: Y(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = Y(n.mediaUri) ?? Y(n.uri);
    if (l) {
      const m = n.mediaKind, h = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: h,
        ...Y(n.mimeType) ? { mimeType: Y(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: o.authorBotId,
    lastBotPatchId: o.patchId
  };
}
function Ml(e, t, o) {
  const n = t.payload, r = t.clipId ?? Y(n.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const c = X(n.durationFrames), i = X(n.durationSec) ?? X(n.newDurationSec), d = X(n.sourceStartFrames), l = X(n.sourceStartSec), m = X(n.timelineStartFrames), h = X(n.timelineStartSec);
  if (c !== void 0) {
    const u = Math.max(1, Math.round(c));
    s.sourceRange = B(
      s.sourceRange.startTime,
      P(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = Me(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = B(
      s.sourceRange.startTime,
      P(
        Math.max(1, u.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (d !== void 0) {
    const u = Math.max(0, Math.round(d));
    s.sourceRange = B(
      P(u, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const u = Me(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = B(
      P(
        Math.max(0, u.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (m !== void 0)
    s.timelineStart = P(
      Math.max(0, Math.round(m)),
      o
    );
  else if (h !== void 0 && h >= 0) {
    const u = Me(h, o);
    s.timelineStart = P(Math.max(0, u.value), o);
  }
  ci(e);
}
function Ol(e, t) {
  const o = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, Me(d, o).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const m = _e(l.time);
          c.push(Math.max(0, Me(m, o).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function Pl(e, t, o, n) {
  const r = e.settings.fps, s = Ol(e, o), c = X(o.payload.toleranceSec), i = X(o.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], m = t.clips[d];
      if (o.clipId && m.id !== o.clipId && l.id !== o.clipId)
        continue;
      const h = m.timelineStart.value;
      let u, I = Number.POSITIVE_INFINITY;
      for (const N of s) {
        const A = Math.abs(N - h);
        A < I && A <= i && (I = A, u = N);
      }
      if (u === void 0 || u === h)
        continue;
      const _ = l.timelineStart.value + 1, T = m.timelineStart.value + m.sourceRange.duration.value, C = T - 1, k = Math.max(_, Math.min(C, u));
      if (k < _ || k > C)
        continue;
      const R = k - l.timelineStart.value, g = T - k;
      R >= 1 && g >= 1 && (l.sourceRange = B(
        l.sourceRange.startTime,
        P(R, l.sourceRange.duration.rate)
      ), m.timelineStart = P(k, r), m.sourceRange = B(
        m.sourceRange.startTime,
        P(g, m.sourceRange.duration.rate)
      ));
    }
    ci(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function $l(e, t, o) {
  const n = e.settings.fps, r = o.payload, s = t.kind === "subtitle" ? t : e.tracks.find((A) => A.kind === "subtitle") ?? t, c = o.clipId ?? Y(r.clipId), i = c ? s.clips.find((A) => A.id === c) : s.clips[0];
  if (!i)
    return;
  const d = Y(r.cueId) ?? Y(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = Y(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, h = i.sourceRange.duration.value, u = m + h, I = X(r.startFrames) ?? (X(r.startSec) !== void 0 ? Me(X(r.startSec), n).value : m), _ = X(r.durationFrames) ?? (X(r.durationSec) !== void 0 ? Me(X(r.durationSec), n).value : X(r.endFrames) !== void 0 ? X(r.endFrames) - I : X(r.endSec) !== void 0 ? Me(X(r.endSec), n).value - I : Math.min(h, Math.max(1, Math.round(n * 2)))), T = Math.max(
    m,
    Math.min(u - 1, Math.round(I))
  ), C = Math.max(1, u - T), k = Math.max(1, Math.min(C, Math.round(_))), R = Y(r.speaker), g = {
    id: d,
    range: B(
      P(T, n),
      P(k, n)
    ),
    text: l,
    ...R ? { speaker: R } : {}
  }, N = i.subtitleCues.findIndex((A) => A.id === d);
  N >= 0 ? i.subtitleCues[N] = g : i.subtitleCues.push(g);
}
function wl(e, t, o, n) {
  const r = t.payload, s = t.clipId ?? Y(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...io(r),
    appliedByBotId: o.authorBotId,
    patchId: o.patchId,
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
function so(e, t, o = {}) {
  const n = be.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new ga(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new ga(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const d = xl(
        e.tracks,
        i
      );
      for (const l of d)
        if (l.locked)
          throw new ga(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = V.parse(e.revision + 1), s = o.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = io(e);
  if (n.gradeParams) {
    const i = n.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((m) => m.clips).find((m) => m.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((m) => m.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const h = l.nodes.find((u) => u.kind === "lut_3d");
      h && h.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? h.params.lutId = null : (c.luts.some((u) => u.id === i.lutId) || c.luts.push(Fa(i.lutId, i.lutId, 2)), h.params.lutId = i.lutId)), i.lutStrength !== void 0 && (h.params.intensity = i.lutStrength));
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
      const d = di(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            Nl(d, i, n);
            break;
          case "trim_clip":
            Ml(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            Pl(c, d, i, s);
            break;
          case "upsert_subtitle":
            $l(c, d, i);
            break;
          case "apply_ae_template":
            wl(d, i, n, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), c.revision = r, c.updatedAt = s, Le.parse(c);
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
function Dl(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), o = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * o + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return gn.parse({
    avSyncAndBeatScore: o,
    assetConsistencyScore: n,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function J(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ll(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const o = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return o || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function Fl(e) {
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
function Et(e, t) {
  const o = [], n = Ll(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
  t.gradeParams && Object.keys(t.gradeParams).length > 0 && o.push({
    trackId: r,
    clipId: n,
    paramGroup: "grade"
  }), t.audioMixParams && Object.keys(t.audioMixParams).length > 0 && o.push({
    trackId: s,
    clipId: n,
    paramGroup: "audio"
  });
  for (const i of t.timelineEdits ?? []) {
    const d = Fl(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
    o.push({
      trackId: i.trackId,
      clipId: l,
      paramGroup: d
    });
  }
  const c = /* @__PURE__ */ new Map();
  for (const i of o)
    c.set(`${i.trackId}:${i.clipId}:${i.paramGroup}`, i);
  return Array.from(c.values());
}
function Ul(e, t) {
  const o = /* @__PURE__ */ new Set();
  t && o.add("revision_stale");
  for (const n of e)
    switch (n.paramGroup) {
      case "grade":
        o.add("color_grade");
        break;
      case "audio":
        o.add("audio_mix");
        break;
      case "timing":
        o.add("timeline_trim");
        break;
      case "asset":
        o.add("clip_replace");
        break;
      case "subtitle":
        o.add("subtitle_timing");
        break;
    }
  return o.size === 0 && o.add("timeline_trim"), Array.from(o);
}
function Bl(e, t) {
  let o = !1, n = !1;
  for (const r of t.timelineEdits ?? []) {
    const s = r.payload;
    if ((s.destructiveDelete === !0 || s.deleteTrack === !0 || s.deleteClips === !0 || s.actionKind === "delete_clip") && (o = !0), (s.narrativeRewrite === !0 || s.rewriteMainStory === !0) && (n = !0), r.action === "trim_clip") {
      const c = e.tracks.flatMap((d) => d.clips).find((d) => d.id === (r.clipId ?? s.clipId)), i = typeof s.durationSec == "number" ? s.durationSec : typeof s.newDurationSec == "number" ? s.newDurationSec : void 0;
      if (c && i !== void 0) {
        const d = c.sourceRange.duration.value / Math.max(1, c.sourceRange.duration.rate);
        d > 0 && i < d * 0.35 && (o = !0);
      }
    }
  }
  return { hasDestructiveDelete: o, hasNarrativeRewrite: n };
}
function Zl(e, t) {
  const o = new Set(e.map((s) => s.clipId));
  if (new Set(
    t.map((s) => s.clipId).filter((s) => o.has(s))
  ).size === 0)
    return !1;
  const r = new Set(e.map((s) => `${s.clipId}:${s.paramGroup}`));
  for (const s of t)
    if (r.has(`${s.clipId}:${s.paramGroup}`))
      return !1;
  return !0;
}
function Ra(e, t, o, n, r) {
  const s = Bl(e, t), c = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, d = [...n?.hardViolations ?? []];
  let l = 76, m = 78, h = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const A = t.gradeParams.exposure ?? 0, E = t.gradeParams.saturation ?? 1;
    (Math.abs(A) > 1.5 || E > 1.8) && (m -= 14);
  }
  t.audioMixParams && (h += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (h += 4), t.audioMixParams.duckingEnabled && (h += 4));
  let I = !1, _ = !1;
  for (const A of t.timelineEdits ?? []) {
    const E = A.payload;
    if (E.avDriftFrames !== void 0 && Number(E.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (E.createsGap === !0 || Number(E.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), E.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), E.truePeakDbtp !== void 0 && Number(E.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), A.action === "snap_to_beats" && (I = !0, l += 16), A.action === "trim_clip") {
      const $ = typeof E.durationSec == "number" ? E.durationSec : typeof E.durationFrames == "number" ? E.durationFrames / Math.max(1, e.settings.fps) : void 0;
      $ !== void 0 && $ > 0 ? (_ = !0, l += 10) : $ !== void 0 && $ <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    A.action === "upsert_subtitle" && (u += 10), A.action === "replace_clip" && (m += 6);
  }
  try {
    const E = so(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find(($) => $.kind === "video");
    if (E && E.clips.length >= 2) {
      const $ = [...E.clips].sort(
        (x, y) => x.timelineStart.value - y.timelineStart.value
      );
      for (let x = 1; x < $.length; x += 1) {
        const y = $[x - 1].timelineStart.value + $[x - 1].sourceRange.duration.value;
        $[x].timelineStart.value > y + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const T = r?.allowHybridSynergy ?? !0;
  o === "hybrid_merged" && T && d.length === 0 && !c && !i && t.gradeParams && (I || _ || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), h = Math.max(h, 92), u = Math.max(u, 91));
  const C = n?.avSyncAndBeatScore ?? l, k = n?.assetConsistencyScore ?? m, R = n?.broadcastAudioScore ?? h;
  let g = n?.narrativeIntegrityScore ?? u;
  return c && (g = Math.min(g, 52)), i && (g = Math.min(g, 55)), { score: Dl({
    avSyncAndBeatScore: C,
    assetConsistencyScore: k,
    broadcastAudioScore: R,
    narrativeIntegrityScore: g,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function Oo(e, t, o) {
  const n = Et(e, t), r = Et(e, o);
  if (!Zl(n, r))
    return null;
  const s = t.gradeParams || o.gradeParams ? {
    ...t.gradeParams ?? {},
    ...o.gradeParams ?? {}
  } : void 0, c = t.audioMixParams || o.audioMixParams ? {
    ...t.audioMixParams ?? {},
    ...o.audioMixParams ?? {}
  } : void 0, i = [
    ...t.timelineEdits ?? [],
    ...o.timelineEdits ?? []
  ], d = be.parse({
    patchId: `hybrid_${le(`${t.patchId}:${o.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${o.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? He(t.authorBotId)} 与 ${o.summaryZh ?? He(o.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? o.targetAnchor
  });
  try {
    return so(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function li(e, t, o, n) {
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
    rationaleZh: `融合方案综合质量最高（${r.score.weightedTotal} 分，领先次优 +${o} 分）：同时保留双 Bot 的非冲突优化，音画卡点 ${r.score.avSyncAndBeatScore} / 视觉一致 ${r.score.assetConsistencyScore} / 音频混音 ${r.score.broadcastAudioScore} / 叙事完整 ${r.score.narrativeIntegrityScore}，且 0 项硬性违规。`
  } : s && o < n.minLeadMargin ? {
    rationaleZh: `前两项方案得分非常接近（${r.score.weightedTotal} vs ${s.score.weightedTotal}，分差仅 +${o} < +${n.minLeadMargin}），已转交创作者分屏对比拍板。`
  } : {
    rationaleZh: `推荐「${r.summaryZh}」（${r.score.weightedTotal} 分${s ? `，领先次优 +${o} 分` : ""}）：音画卡点 ${r.score.avSyncAndBeatScore}、一致性 ${r.score.assetConsistencyScore}、混音 ${r.score.broadcastAudioScore}、叙事 ${r.score.narrativeIntegrityScore}。`
  };
}
function re(e, t = {}) {
  const o = t.pausedNodeId ?? e.touchedKeys[0]?.clipId ?? e.conflictId, n = t.createdAtIso ?? e.updatedAtIso, r = e.status === "all_fail_qc", s = t.extraWarningZh ? `${t.extraWarningZh} ${e.rationaleZh}` : e.rationaleZh;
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
  return de.parse({
    decisionId: `needs_conflict_${e.conflictId}`,
    triggerKind: "multi_bot_conflict_decision",
    pausedNodeId: o,
    contextSummaryZh: s,
    questionZh: r ? "所有候选方案均未通过质检，是否让 Bots 按要求重做？" : e.cascadingConflict ? "检测到新 Bot 级联冲突并已重算评分，确认采纳哪个方案？" : "多位 Bot 同时修改同一片段，希望采纳哪个最优方案？",
    options: c,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    conflictId: e.conflictId,
    createdAtIso: n
  });
}
function Vl(e, t, o = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((A) => be.parse(A)), s = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = Jt.parse(
    e.autoApprovePolicy ?? va
  ), i = [];
  let d = !1;
  for (const A of r)
    i.push(...Et(e, A)), A.expectedRevision !== e.revision && (d = !0);
  const l = Ul(i, d), m = [];
  if (r.forEach((A, E) => {
    const $ = E === 0 ? "bot_a" : "bot_b", x = o.scoreHintsByPatchId?.[A.patchId], y = Ra(e, A, $, x);
    m.push(
      qt.parse({
        candidateId: `cand_${A.patchId}`,
        origin: $,
        authorBotIds: [A.authorBotId],
        hasDestructiveDelete: y.hasDestructiveDelete,
        hasNarrativeRewrite: y.hasNarrativeRewrite,
        score: y.score,
        summaryZh: A.summaryZh ?? `${He(A.authorBotId)} 提案`,
        patchPayload: A
      })
    );
  }), r.length >= 2) {
    let A = Oo(e, r[0], r[1]);
    if (A && r.length > 2)
      for (let E = 2; E < r.length; E += 1) {
        const $ = Oo(e, A, r[E]);
        $ && (A = $);
      }
    if (A) {
      const E = Ra(
        e,
        A,
        "hybrid_merged",
        o.hybridScoreHint
      );
      m.push(
        qt.parse({
          candidateId: `cand_${A.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map(($) => $.authorBotId))],
          hasDestructiveDelete: E.hasDestructiveDelete,
          hasNarrativeRewrite: E.hasNarrativeRewrite,
          score: E.score,
          summaryZh: A.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: A
        })
      );
    }
  }
  m.sort((A, E) => E.score.weightedTotal !== A.score.weightedTotal ? E.score.weightedTotal - A.score.weightedTotal : A.origin === "hybrid_merged" && E.origin !== "hybrid_merged" ? -1 : E.origin === "hybrid_merged" && A.origin !== "hybrid_merged" ? 1 : A.candidateId.localeCompare(E.candidateId));
  const h = m.every(
    (A) => A.score.weightedTotal < 70 || A.score.hardViolations.length > 0
  ), u = m[0], I = m[1], _ = I ? u.score.weightedTotal - I.score.weightedTotal : u.score.weightedTotal, { rationaleZh: T, failingQcItemsZh: C } = li(
    m,
    h,
    _,
    c
  ), k = o.conflictId ?? `conf_${le(`${e.id}:${e.revision}:${r.map((A) => A.patchId).join("|")}`).slice(0, 10)}`, R = h ? "all_fail_qc" : _ < c.minLeadMargin ? "escalated_manual" : "open", g = nt.parse({
    conflictId: k,
    domains: l,
    baseRevision: e.revision,
    status: R,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: h ? null : u.candidateId,
    leadMargin: _,
    rationaleZh: T,
    ...C ? { failingQcItemsZh: C } : {},
    ...o.cascadingEvents && o.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...o.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), N = re(g, {
    createdAtIso: s
  });
  return {
    session: g,
    needsMeCard: N,
    elapsedMs: Date.now() - n
  };
}
function cp(e, t, o, n = {}) {
  const r = be.parse(o), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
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
  return Vl(e, Array.from(c.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const Gl = f({
  conflictId: a().min(1),
  executionMode: b([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: V,
  actor: a().min(1).optional(),
  chosenCandidateId: a().min(1).optional(),
  arbiterActor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function Hl(e, t) {
  return t.some((o) => e.has(o.clipId));
}
function lp(e, t) {
  const o = Gl.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${o.error.issues.map((w) => w.message).join("；")}`
    };
  const n = o.data, r = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), s = n.executionMode === "auto_if_authorized" || n.executionMode === "auto_with_guardrails";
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
  const c = e.conflictSessions ?? [], i = c.find((w) => w.conflictId === n.conflictId);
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
  const m = Jt.safeParse(
    e.autoApprovePolicy ?? va
  );
  if (s && !m.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: re(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const h = m.success ? m.data : va, u = l.candidates.map(
    (w) => {
      const Q = be.parse(w.patchPayload), Ke = w.origin === "hybrid_merged" && w.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, Te = Ra(
        e,
        Q,
        w.origin,
        void 0,
        { allowHybridSynergy: Ke }
      );
      return qt.parse({
        ...w,
        hasDestructiveDelete: Te.hasDestructiveDelete,
        hasNarrativeRewrite: Te.hasNarrativeRewrite,
        score: Te.score,
        patchPayload: Q
      });
    }
  );
  u.sort((w, Q) => Q.score.weightedTotal !== w.score.weightedTotal ? Q.score.weightedTotal - w.score.weightedTotal : w.origin === "hybrid_merged" && Q.origin !== "hybrid_merged" ? -1 : Q.origin === "hybrid_merged" && w.origin !== "hybrid_merged" ? 1 : w.candidateId.localeCompare(Q.candidateId));
  const I = u.every(
    (w) => w.score.weightedTotal < 70 || w.score.hardViolations.length > 0
  ), _ = u[0], T = u[1], C = T ? _.score.weightedTotal - T.score.weightedTotal : _.score.weightedTotal, { rationaleZh: k, failingQcItemsZh: R } = li(
    u,
    I,
    C,
    h
  ), g = nt.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: I ? null : _.candidateId,
    leadMargin: C,
    rationaleZh: k,
    ...R ? { failingQcItemsZh: R } : {},
    status: I ? "all_fail_qc" : l.status
  }), N = new Set(l.sourcePatches.map((w) => w.patchId)), A = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((w) => w.clipId) : l.sourcePatches.flatMap(
      (w) => Et(e, w).map((Q) => Q.clipId)
    )
  ), E = (e.pendingBotPatches ?? []).find((w) => {
    if (N.has(w.patchId)) return !1;
    const Q = Et(e, w);
    return Hl(A, Q);
  }), $ = c.find((w) => w.conflictId === l.conflictId || !w.touchedKeys.some(
    (Ke) => A.has(Ke.clipId)
  ) ? !1 : w.status === "open" || w.status === "pending_decision" || w.status === "resolved" && w.baseRevision >= l.baseRevision);
  if (E || $)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: re(
        { ...g, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let x, y;
  if (s) {
    if (h.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: re(g, {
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
        needsMeCard: re(g, {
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
        needsMeCard: re(
          { ...g, status: "escalated_manual" },
          {
            extraWarningZh: "检测到多 Bot 级联冲突，需创作者亲自拍板。",
            createdAtIso: r
          }
        )
      };
    if (I)
      return {
        ok: !1,
        statusCode: 409,
        code: "ALL_CANDIDATES_FAILED_QC",
        messageZh: "所有候选方案均未通过质检红线（<70 分或存在硬性违规），拒绝自动合入，建议让 Bots 按质检要求重做。",
        needsMeCard: re(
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
        needsMeCard: re(g, {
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
        needsMeCard: re(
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
        needsMeCard: re(g, {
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
        needsMeCard: re(
          { ...g, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (T && C < h.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${C}（低于门槛 +${h.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: re(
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
        needsMeCard: re(g, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    x = _, y = `bot_auto:${n.arbiterActor}`;
  } else {
    const w = n.chosenCandidateId ?? g.recommendedCandidateId;
    if (x = u.find(
      (Q) => Q.candidateId === w
    ), !x)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String(w)}」。`
      };
    y = "human_manual";
  }
  if (x.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${x.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const D = `aud_${le(`${l.conflictId}:${x.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, M = `snap_${le(`${D}:${e.revision}`).slice(0, 12)}`, U = _n.parse({
    snapshotId: M,
    conflictId: l.conflictId,
    auditId: D,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: J(e.tracks),
    nodeGraphs: J(e.nodeGraphs),
    luts: J(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: J(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: J(e.voiceProfiles) } : {},
    pendingBotPatches: J(e.pendingBotPatches ?? []),
    rolledBackProposals: J(l.sourcePatches)
  }), F = so(
    e,
    {
      ...x.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), L = (F.pendingBotPatches ?? []).filter(
    (w) => !N.has(w.patchId)
  ), Z = u.find(
    (w) => w.candidateId !== x.candidateId
  ), q = Z ? `${x.score.weightedTotal} vs ${Z.score.weightedTotal} (delta ${x.score.weightedTotal - Z.score.weightedTotal >= 0 ? "+" : ""}${x.score.weightedTotal - Z.score.weightedTotal})` : `${x.score.weightedTotal}/100`, z = In.parse({
    auditId: D,
    conflictId: l.conflictId,
    resolvedBy: y,
    conflictingActors: [...new Set(l.sourcePatches.map((w) => w.authorBotId))],
    chosenCandidateId: x.candidateId,
    scoreDeltaSummary: q,
    rationaleZh: g.rationaleZh,
    preMergeSnapshotId: M,
    resolvedAtIso: r,
    appliedRevision: F.revision,
    policySnapshot: J(h)
  }), te = c.map(
    (w) => w.conflictId === l.conflictId ? nt.parse({
      ...g,
      status: "resolved",
      resolvedAuditId: D,
      updatedAtIso: r
    }) : w
  ), fe = (F.pendingNeedsMeCards ?? []).filter(
    (w) => w.conflictId !== l.conflictId
  ), he = Le.parse({
    ...F,
    pendingBotPatches: L,
    conflictSessions: te,
    conflictAuditLog: [...F.conflictAuditLog ?? [], z],
    conflictSnapshots: [...(F.conflictSnapshots ?? []).slice(-19), U],
    pendingNeedsMeCards: fe
  }), Mt = it(
    he.conflictAuditLog[he.conflictAuditLog.length - 1]
  );
  for (const w of he.conflictAuditLog ?? [])
    it(w);
  for (const w of he.conflictSnapshots ?? [])
    it(w);
  return {
    ok: !0,
    resolvedBy: y,
    auditRecord: Mt,
    chosenCandidate: x,
    project: he
  };
}
const jl = f({
  auditId: a().min(1),
  expectedRevision: V,
  actor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function mp(e, t) {
  const o = Date.now(), n = jl.safeParse(t);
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
  const d = e.conflictAuditLog ?? [], l = d.findIndex((x) => x.auditId === r), m = l >= 0 ? d[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const h = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (x) => x.conflictId === m.conflictId
  );
  if (h.has(r) || u?.resolvedAuditId === r && u.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const I = (e.conflictSnapshots ?? []).find(
    (x) => x.snapshotId === m.preMergeSnapshotId
  );
  if (!I)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const _ = m.appliedRevision ?? I.baseRevision + 1, T = d.slice(l + 1).some((x) => !h.has(x.auditId));
  if (e.revision !== _ || T)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const C = V.parse(e.revision + 1), k = /* @__PURE__ */ new Map();
  for (const x of I.pendingBotPatches)
    k.set(x.patchId, {
      ...J(x),
      expectedRevision: C,
      mode: "propose_only"
    });
  for (const x of I.rolledBackProposals)
    k.set(x.patchId, {
      ...J(x),
      expectedRevision: C,
      mode: "propose_only"
    });
  const R = Array.from(k.values()), g = (e.conflictSessions ?? []).map(
    (x) => x.conflictId === m.conflictId ? nt.parse({
      ...x,
      status: "rolled_back",
      baseRevision: C,
      sourcePatches: x.sourcePatches.map((y) => ({
        ...J(y),
        expectedRevision: C,
        mode: "propose_only"
      })),
      candidates: x.candidates.map((y) => ({
        ...J(y),
        patchPayload: {
          ...J(y.patchPayload),
          expectedRevision: C,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : x
  ), N = g.find(
    (x) => x.conflictId === m.conflictId
  ), A = (e.pendingNeedsMeCards ?? []).filter(
    (x) => x.conflictId !== m.conflictId
  ), E = N ? [
    ...A,
    re(N, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : A, $ = Le.parse({
    ...e,
    revision: C,
    updatedAt: i,
    tracks: J(I.tracks),
    nodeGraphs: J(I.nodeGraphs),
    luts: J(I.luts),
    audioMixSpec: I.audioMixSpec ? J(I.audioMixSpec) : void 0,
    voiceProfiles: I.voiceProfiles ? J(I.voiceProfiles) : void 0,
    pendingBotPatches: R,
    conflictSessions: g,
    pendingNeedsMeCards: E,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const x of $.conflictAuditLog ?? [])
    it(x);
  return {
    ok: !0,
    restoredSnapshotId: I.snapshotId,
    restoredProposalIds: I.rolledBackProposals.map((x) => x.patchId),
    elapsedMs: Date.now() - o,
    project: $
  };
}
function ze(e, t, o, n) {
  try {
    const r = Se(e), s = Se(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: o,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function Kl(e) {
  const t = new Set(e.nodes.map((c) => c.id)), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const c of e.nodes)
    o.set(c.id, 0), n.set(c.id, []);
  for (const c of e.edges) {
    if (!t.has(c.fromNodeId) || !t.has(c.toNodeId))
      continue;
    const i = n.get(c.fromNodeId);
    i && i.push(c.toNodeId), o.set(c.toNodeId, (o.get(c.toNodeId) ?? 0) + 1);
  }
  const r = [];
  for (const [c, i] of o.entries())
    i === 0 && r.push(c);
  const s = [];
  for (; r.length > 0; ) {
    const c = r.shift();
    if (c === void 0) break;
    s.push(c);
    const i = n.get(c) ?? [];
    for (const d of i) {
      const l = (o.get(d) ?? 0) - 1;
      o.set(d, l), l === 0 && r.push(d);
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
function zl(e) {
  const t = [], o = Le.safeParse(e);
  if (!o.success) {
    for (const C of o.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: C.path.join(".") || "project",
        message: C.message
      });
    return { valid: !1, issues: t };
  }
  const n = (C, k, R, g) => {
    C.has(k) ? t.push({
      code: "DUPLICATE_ID",
      path: R,
      message: `Duplicate ${g} id "${k}"`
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
    let g = !1;
    C.nodes.forEach((E, $) => {
      n(
        R,
        E.id,
        `nodeGraphs[${k}].nodes[${$}].id`,
        "CompositorNode"
      ), E.kind === "output" && (g = !0), E.kind === "lut_3d" && E.params.lutId !== null && (s.has(E.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${k}].nodes[${$}].params.lutId`,
        message: `LUT node "${E.id}" references missing CubeLut3D "${E.params.lutId}"`
      }));
    }), g || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${k}].nodes`,
      message: `NodeGraph "${C.id}" must contain at least one output node`
    });
    const N = /* @__PURE__ */ new Set();
    C.edges.forEach((E, $) => {
      n(
        N,
        E.id,
        `nodeGraphs[${k}].edges[${$}].id`,
        "CompositorEdge"
      ), R.has(E.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${$}].fromNodeId`,
        message: `Edge "${E.id}" references missing fromNodeId "${E.fromNodeId}"`
      }), R.has(E.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${$}].toNodeId`,
        message: `Edge "${E.id}" references missing toNodeId "${E.toNodeId}"`
      }), E.fromNodeId === E.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${k}].edges[${$}]`,
        message: `Edge "${E.id}" forms a self-loop on node "${E.fromNodeId}"`
      });
    });
    const A = Kl(C);
    A.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${k}].edges`,
      message: `NodeGraph "${C.id}" contains a cycle involving nodes: ${A.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  e.tracks.forEach((C, k) => {
    n(i, C.id, `tracks[${k}].id`, "Track"), C.markers.forEach((g, N) => {
      n(
        m,
        g.id,
        `tracks[${k}].markers[${N}].id`,
        "Marker"
      );
    });
    const R = [];
    if (C.clips.forEach((g, N) => {
      const A = `tracks[${k}].clips[${N}]`;
      if (n(d, g.id, `${A}.id`, "Clip"), g.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${A}.timelineStart.value`,
        message: `Clip "${g.id}" has negative timelineStart (${g.timelineStart.value})`
      }), ze(
        g.timelineStart.rate,
        r,
        `${A}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${A}.timelineStart.rate`,
        message: `Clip "${g.id}" timelineStart.rate (${g.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), ze(
        g.sourceRange.startTime.rate,
        g.sourceRange.duration.rate,
        `${A}.sourceRange.duration.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${A}.sourceRange.duration.rate`,
        message: `Clip "${g.id}" sourceRange startTime.rate (${g.sourceRange.startTime.rate}) differs from duration.rate (${g.sourceRange.duration.rate})`
      }), g.sourceRange.duration.value <= 0)
        t.push({
          code: "NON_POSITIVE_DURATION",
          path: `${A}.sourceRange.duration.value`,
          message: `Clip "${g.id}" must have positive duration (received ${g.sourceRange.duration.value})`
        });
      else
        try {
          const x = B(
            g.timelineStart,
            g.sourceRange.duration
          );
          Vt(x), Vt(g.sourceRange), R.push({
            clipId: g.id,
            index: N,
            range: x
          });
        } catch (x) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${A}.timelineStart`,
            message: x instanceof Error ? x.message : String(x)
          });
        }
      g.nodeGraphId && !c.has(g.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${A}.nodeGraphId`,
        message: `Clip "${g.id}" references unknown nodeGraphId "${g.nodeGraphId}"`
      });
      const E = [], $ = /* @__PURE__ */ new Set();
      g.takes.forEach((x, y) => {
        const D = `${A}.takes[${y}]`;
        n(l, x.id, `${D}.id`, "TakeCandidate"), $.add(x.id), x.clipId !== g.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${D}.clipId`,
          message: `Take "${x.id}" has clipId "${x.clipId}" but belongs to clip "${g.id}"`
        }), x.status === "active" && E.push(x.id);
      }), E.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${A}.takes`,
        message: `Clip "${g.id}" has multiple active takes: ${E.join(", ")}`
      }), g.activeTakeId ? $.has(g.activeTakeId) ? E.includes(g.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${A}.activeTakeId`,
        message: `Clip "${g.id}" activeTakeId "${g.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${A}.activeTakeId`,
        message: `Clip "${g.id}" activeTakeId "${g.activeTakeId}" does not exist in clip.takes`
      }) : E.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${A}.activeTakeId`,
        message: `Clip "${g.id}" has active take "${E[0]}" but activeTakeId is unset`
      }), g.markers.forEach((x, y) => {
        n(
          m,
          x.id,
          `${A}.markers[${y}].id`,
          "Marker"
        );
      }), g.beatMarkers.forEach((x, y) => {
        const D = `${A}.beatMarkers[${y}]`;
        n(u, x.id, `${D}.id`, "AudioBeatMarker"), ze(x.time.rate, r, `${D}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${D}.time.rate`,
          message: `AudioBeatMarker "${x.id}" time.rate (${x.time.rate}) does not match project.settings.fps (${r})`
        });
      }), g.subtitleCues.forEach((x, y) => {
        const D = `${A}.subtitleCues[${y}]`;
        if (n(h, x.id, `${D}.id`, "SubtitleCue"), x.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${D}.range.startTime.value`,
          message: `SubtitleCue "${x.id}" has negative start time`
        }), x.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${D}.range.duration.value`,
            message: `SubtitleCue "${x.id}" must have positive duration`
          });
        else
          try {
            Vt(x.range);
          } catch (M) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${D}.range`,
              message: M instanceof Error ? M.message : String(M)
            });
          }
        (!ze(
          x.range.startTime.rate,
          r,
          `${D}.range.startTime.rate`,
          t
        ) || !ze(
          x.range.duration.rate,
          r,
          `${D}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${D}.range`,
          message: `SubtitleCue "${x.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), C.kind === "video" || C.kind === "subtitle")
      for (let g = 0; g < R.length; g++)
        for (let N = g + 1; N < R.length; N++) {
          const A = R[g], E = R[N];
          if (A && E)
            try {
              Ma(A.range, E.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${k}].clips[${E.index}]`,
                message: `Clip "${E.clipId}" overlaps clip "${A.clipId}" on ${C.kind} track "${C.id}"`
              });
            } catch ($) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${k}].clips[${E.index}]`,
                message: $ instanceof Error ? $.message : String($)
              });
            }
        }
  });
  const I = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((C, k) => {
    n(
      I,
      C.id,
      `generationBatches[${k}].id`,
      "GenerationBatch"
    ), C.variants.forEach((R, g) => {
      n(
        _,
        R.id,
        `generationBatches[${k}].variants[${g}].id`,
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
function mi(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function ql(e, t, o) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(o) && o > 0 ? o : 24;
  return Math.max(1, Math.round(n / r * s));
}
const Ft = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function up(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), o = ql(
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
      toleranceFrames: o
    };
  const n = /* @__PURE__ */ new Map(), r = (u, I) => {
    if (!Number.isFinite(u) || u < 0) return;
    const _ = Math.round(u), T = n.get(_);
    (T === void 0 || Ft[I] < Ft[T]) && n.set(_, I);
  };
  r(e.playheadFrame, "playhead");
  for (const u of e.clipEdgeFrames) r(u, "clip_edge");
  for (const u of e.downbeatFrames) r(u, "downbeat");
  const s = Array.from(n.keys()).sort((u, I) => u - I);
  if (s.length === 0)
    return {
      frame: t,
      snapped: !1,
      guideFrame: null,
      source: null,
      toleranceFrames: o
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
    const I = s[u], _ = Math.abs(I - t);
    if (_ > o) continue;
    const T = n.get(I);
    (l === null || _ < m || _ === m && h !== null && Ft[T] < Ft[h]) && (l = I, m = _, h = T);
  }
  return l === null ? {
    frame: t,
    snapped: !1,
    guideFrame: null,
    source: null,
    toleranceFrames: o
  } : {
    frame: l,
    snapped: !0,
    guideFrame: l,
    source: h,
    toleranceFrames: o
  };
}
function pp(e) {
  const t = mi(e.fps), o = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const I = e.currentStartFrame - e.currentSourceInFrame, _ = 0, T = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, C = Math.max(
      _,
      I,
      T
    ), k = Math.max(C, e.currentEndFrame - t);
    let R = n, g = null;
    n < C ? (R = C, C === T && T > _ && T >= I ? g = "neighbor_bound" : C === I && I > 0 ? g = "source_in_bound" : n < 0 ? g = "timeline_zero" : g = "source_in_bound") : n > k && (R = k, g = "min_duration");
    const N = R - e.currentStartFrame, A = Math.max(0, e.currentSourceInFrame + N);
    return {
      clampedFrame: R,
      nextStartFrame: R,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: A,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: R !== n,
      clampReason: g
    };
  }
  const r = e.currentStartFrame + t, s = Math.max(
    0,
    o - e.currentSourceOutFrame
  ), c = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, d = Math.max(
    r,
    Math.min(c, i)
  );
  let l = n, m = null;
  n < r ? (l = r, m = "min_duration") : n > d && (l = d, m = i < c ? "neighbor_bound" : "source_out_bound");
  const h = l - e.currentEndFrame, u = Math.min(
    o,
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
function vt(e) {
  return JSON.parse(JSON.stringify(e));
}
function Wl(e, t) {
  const o = Se(e), n = Se(t);
  return o.num === n.num && o.den === n.den;
}
function ae(e, t) {
  return Wl(e.rate, t) ? { value: e.value, rate: t } : Na(e, t, "nearest");
}
function me(e, t) {
  return Math.max(1, ae(e.sourceRange.duration, t).value);
}
function ot(e, t) {
  return Math.max(0, ae(e.sourceRange.startTime, t).value);
}
function Yt(e, t) {
  const o = ot(e, t) + me(e, t);
  if (e.mediaRef.availableRange) {
    const r = ae(Vt(e.mediaRef.availableRange), t).value;
    return Math.max(o, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(o, Math.round(n)) : o;
}
function Yl(e) {
  return e === "take-candidates" ? "take" : e;
}
function Ue(e, t) {
  const o = e.find((i) => i.id === t);
  if (o) return o;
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
function ui(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const o = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return o && o.length > 0 ? `media_${o}` : `media_${e.id}`;
}
function Po(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Oe(e) {
  e.sort((t, o) => t.timelineStart.value !== o.timelineStart.value ? t.timelineStart.value - o.timelineStart.value : t.id.localeCompare(o.id));
}
function Ut(e, t, o) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = ae(n.time, o);
    return {
      ...n,
      time: P(Math.max(0, r.value + t), o)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: B(
      P(
        Math.max(0, ae(n.range.startTime, o).value + t),
        o
      ),
      n.range.duration
    )
  })));
}
function pi(e) {
  const t = e.settings.fps, o = [];
  for (const n of e.tracks) {
    if (n.kind !== "video" || n.clips.length === 0) continue;
    const r = [...n.clips].sort(
      (i, d) => i.timelineStart.value - d.timelineStart.value
    ), s = r[0];
    s.timelineStart.value > 0 && o.push({
      trackId: n.id,
      startFrame: 0,
      endFrame: s.timelineStart.value
    });
    let c = s.timelineStart.value + me(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && o.push({
        trackId: n.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + me(d, t));
    }
  }
  return o;
}
function fi(e) {
  const t = e.settings.fps, o = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = ui(s);
        n.has(c) || n.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: Po(s.mediaRef.kind),
          durationFrames: Yt(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          n.has(d) || n.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: Po(i.mediaRef.kind),
            durationFrames: Yt(s, t)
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
        durationFrames: Math.max(1, Math.round(r.durationSeconds * o))
      });
    }
  return Array.from(n.values());
}
function hi(e, t = {}) {
  const o = e.settings.fps;
  let r = Math.max(1, Math.round(o)) * 15;
  const s = [], c = [], i = [];
  for (const h of e.tracks) {
    const u = [];
    for (const I of h.clips) {
      const _ = Math.max(0, ae(I.timelineStart, o).value), T = me(I, o), C = _ + T, k = ot(I, o), R = k + T;
      C > r && (r = C), u.push({
        clipId: I.id,
        label: I.name,
        mediaAssetId: ui(I),
        startFrame: _,
        endFrame: C,
        sourceInFrame: k,
        sourceOutFrame: R
      });
      for (const g of I.subtitleCues) {
        const N = Math.max(0, ae(g.range.startTime, o).value), A = Math.max(1, ae(g.range.duration, o).value), E = N + A;
        E > r && (r = E), c.push({
          cueId: g.id,
          startFrame: N,
          endFrame: E,
          text: g.text
        });
      }
      if (h.kind === "audio" && I.enabled)
        for (const g of I.beatMarkers) {
          const N = yt(I.timelineStart, g.time, o), A = Math.max(0, ae(N, o).value);
          i.push({
            frame: A,
            kind: g.isDownbeat ? "downbeat" : "beat",
            strength: g.strength
          });
        }
    }
    if (h.kind === "audio") {
      for (const I of h.markers)
        if (I.kind === "beat" && I.beat) {
          const _ = Math.max(0, ae(I.time, o).value);
          i.push({
            frame: _,
            kind: I.beat.isDownbeat ? "downbeat" : "beat",
            strength: I.beat.strength
          });
        }
    }
    s.push({
      trackId: h.id,
      kind: Yl(h.kind),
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
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = pi(e), m = fi(e);
  return wd.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: o,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, ae(e.playhead, o).value),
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
function Ea(e, t) {
  for (const o of e) {
    const n = o.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: o, clip: o.clips[n], clipIndex: n };
  }
  return null;
}
function Re(e, t) {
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
function $o(e, t, o, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = B(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Ma(c, t))
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: o,
          operationIndex: n,
          messageZh: `片段 ${He(o)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function wo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.tracks)
    for (const n of o.clips) t.add(n.id);
  return t;
}
function Do(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let o = 2;
  for (; t.has(`${e}_part${o}`); )
    o += 1;
  const n = `${e}_part${o}`;
  return t.add(n), n;
}
function Xl(e, t, o, n, r) {
  const s = e.settings.fps, c = mi(s);
  switch (t.op) {
    case "split_clip": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Re(i, o);
      const d = i.clips.findIndex((E) => E.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const m = ae(l.timelineStart, s).value, h = me(l, s), u = m + h, I = t.atFrame - m, _ = u - t.atFrame;
      if (I < c || _ < c)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: o,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const T = wo(e), C = Do(`${l.id}_part2`, T), k = ot(l, s), R = {
        ...vt(l),
        sourceRange: B(
          P(k, s),
          P(I, s)
        ),
        timelineStart: P(m, s),
        markers: l.markers.filter(
          (E) => ae(E.time, s).value < t.atFrame
        )
      }, g = l.takes.map((E) => ({
        ...vt(E),
        id: `${E.id}_${C}`,
        clipId: C
      })), N = l.activeTakeId ? `${l.activeTakeId}_${C}` : null, A = {
        ...vt(l),
        id: C,
        name: `${l.name} (2)`,
        sourceRange: B(
          P(k + I, s),
          P(_, s)
        ),
        timelineStart: P(t.atFrame, s),
        activeTakeId: N,
        takes: g,
        markers: l.markers.filter(
          (E) => ae(E.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, R, A), Oe(i.clips);
      return;
    }
    case "move_clip": {
      const i = Ea(e.tracks, t.clipId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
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
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (Re(i.track, o), d.id !== i.track.id && (Re(d, o), d.kind !== i.track.kind))
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = P(t.newStartFrame, s), m = B(
        l,
        i.clip.sourceRange.duration
      );
      $o(
        d,
        m,
        i.clip.id,
        o,
        d.id === i.track.id ? i.clip.id : void 0
      );
      const h = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, Ut(i.clip, h, s), d.id === i.track.id ? Oe(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), d.clips.push(i.clip), Oe(d.clips));
      return;
    }
    case "trim_clip": {
      const i = Ea(e.tracks, t.clipId);
      if (!i)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      Re(i.track, o);
      const d = i.clip, l = ae(d.timelineStart, s).value, m = me(d, s), h = l + m, u = ot(d, s), I = u + m, _ = Yt(d, s);
      let T = l, C = h, k = u, R = I;
      if (t.edge === "in") {
        const A = t.newFrame - l;
        T = t.newFrame, k = u + A;
      } else {
        const A = t.newFrame - h;
        C = t.newFrame, R = I + A;
      }
      const g = C - T;
      if (T < 0 || k < 0 || R > _ || g < c)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: o,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const N = B(
        P(T, s),
        P(g, s)
      );
      $o(
        i.track,
        N,
        d.id,
        o,
        d.id
      ), d.timelineStart = P(T, s), d.sourceRange = B(
        P(k, s),
        P(g, s)
      ), Oe(i.track.clips);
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
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Re(i, o);
      const d = i.clips.findIndex((u) => u.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new j({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const m = me(l, s), h = ae(l.timelineStart, s).value + m;
      i.clips.splice(d, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= h) {
          const I = Math.max(0, u.timelineStart.value - m), _ = I - u.timelineStart.value;
          u.timelineStart = P(I, s), Ut(u, _, s);
        }
      Oe(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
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
          operationIndex: o,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (Re(i, o), t.durationFrames < c || t.atFrame < 0)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: o,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = n.find(
        (T) => T.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new j({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: o,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new j({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: o,
            messageZh: "视频轨仅支持插入画面或图片素材，整批修改已原子回滚。"
          });
      }
      let l = t.atFrame;
      if (t.mode === "append") {
        let T = 0;
        for (const C of i.clips)
          T = Math.max(
            T,
            C.timelineStart.value + me(C, s)
          );
        l = T;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const T = B(
          P(l, s),
          P(t.durationFrames, s)
        );
        if (i.clips.some(
          (k) => Ma(
            B(k.timelineStart, k.sourceRange.duration),
            T
          )
        )) {
          for (const k of i.clips)
            if (k.timelineStart.value + me(k, s) > l) {
              const g = k.timelineStart.value + t.durationFrames;
              k.timelineStart = P(g, s), Ut(k, t.durationFrames, s);
            }
        }
      }
      const m = wo(e), h = Do(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), I = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), _ = {
        id: h,
        name: d?.label ?? "新增镜头",
        sourceRange: B(
          P(0, s),
          P(t.durationFrames, s)
        ),
        timelineStart: P(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: u,
          availableRange: B(
            P(0, s),
            P(I, s)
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
          mediaDurationFrames: I
        }
      };
      i.clips.push(_), Oe(i.clips);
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
          operationIndex: o,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      Re(i, o), Oe(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const m = me(l, s), h = d - l.timelineStart.value;
        h !== 0 && (l.timelineStart = P(d, s), Ut(l, h, s)), d += m;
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
          operationIndex: o,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      Re(i, o);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const I of u.clips)
            for (const _ of I.beatMarkers)
              d === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, ae(yt(I.timelineStart, _.time, s), s).value)
              );
      if (l.sort((u, I) => u - I), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      Oe(i.clips);
      const h = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const I = i.clips[u];
        if (m && !m.has(I.id)) continue;
        const _ = I.timelineStart.value, T = me(I, s), C = _ + T;
        let k = null, R = 1 / 0;
        for (const g of l) {
          const N = Math.abs(g - C);
          N <= h && N < R && (R = N, k = g);
        }
        if (k !== null && k !== C) {
          const g = i.clips[u + 1], N = k - _, A = Yt(I, s), E = ot(I, s);
          if (N >= c && E + N <= A)
            if (g) {
              const x = g.timelineStart.value + me(g, s) - k, y = k - g.timelineStart.value, D = ot(g, s) + y;
              x >= c && D >= 0 && (I.sourceRange = B(
                P(E, s),
                P(N, s)
              ), g.timelineStart = P(k, s), g.sourceRange = B(
                P(D, s),
                P(x, s)
              ));
            } else
              I.sourceRange = B(
                P(E, s),
                P(N, s)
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
          operationIndex: o,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (Re(i, o), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new j({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: o,
          messageZh: "字幕起止帧区间无效，整批修改已原子回滚。"
        });
      let d = i.clips[0];
      if (!d) {
        const u = Math.max(t.endFrame, Math.round(s * 15));
        d = {
          id: "clip_sub_01",
          name: "主字幕",
          sourceRange: B(
            P(0, s),
            P(u, s)
          ),
          timelineStart: P(0, s),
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
      const l = t.cueId ?? `cue_${le(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: B(
          P(t.startFrame, s),
          P(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, h = d.subtitleCues.findIndex(
        (u) => u.id === l
      );
      h >= 0 ? d.subtitleCues.splice(h, 1, m) : d.subtitleCues.push(m), d.subtitleCues.sort(
        (u, I) => Wi(u.range.startTime, I.range.startTime)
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
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new j({
          ok: !1,
          statusCode: 423,
          code: "TRACK_LOCKED",
          trackId: i.id,
          operationIndex: o,
          messageZh: `目标轨道 ${i.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
        });
      t.flag === "solo" ? i.solo = t.value : t.flag === "mute" ? i.muted = t.value : i.locked = t.value;
      return;
    }
  }
}
function gi(e, t, o) {
  const n = vt(e), r = fi(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      Xl(
        n,
        t[l],
        l,
        r,
        o
      );
  } catch (l) {
    if (l instanceof j)
      return l.failure;
    throw l;
  }
  const s = zl(n), c = pi(n), i = s.issues.filter(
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
function Ql(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function fp(e, t) {
  const o = Date.now();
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
  const r = Dd.safeParse(t);
  if (!r.success) {
    const g = r.error.issues.some(
      (N) => Ql(N.path)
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
  const c = gi(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = le(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, m = s.operations.filter(
    (g) => g.op === "ripple_delete_clip"
  ), h = m.length > 0;
  let u = null;
  if (h) {
    const g = m.map((A) => {
      const E = Ea(e.tracks, A.clipId);
      return E ? E.clip.name : He(A.clipId);
    }), N = Be[s.role];
    u = de.parse({
      decisionId: `needsme_tl_${d}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${N.displayNameZh} 请求波纹删除 ${g.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const I = Nn.parse({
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
  }), _ = Be[s.role], T = {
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
  }, k = Le.parse({
    ...vt(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((g) => g.botId !== s.botId),
      T
    ],
    botActions: [...e.botActions ?? [], C].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (g) => g.proposalId !== l
      ),
      I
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
  }), R = hi(
    c.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: I,
    appliedToMainTrack: !1,
    requiresNeedsMe: h,
    needsMeCard: u,
    simulatedSnapshot: R,
    project: k,
    elapsedMs: Date.now() - o
  };
}
function hp(e, t) {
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
  const o = (e.pendingTimelineProposals ?? []).find(
    (l) => l.proposalId === t.proposalId
  );
  if (!o)
    return {
      ok: !1,
      statusCode: 404,
      code: "PROPOSAL_NOT_FOUND",
      messageZh: "未找到待应用的时间线提案。"
    };
  const n = o.operations.some(
    (l) => l.op === "ripple_delete_clip"
  );
  if (o.requiresNeedsMe || n) {
    const l = o.needsMeDecisionId === void 0 || t.approvedDecisionId === void 0 || t.approvedDecisionId === o.needsMeDecisionId;
    if (t.needsMeApproved !== !0 || !l)
      return {
        ok: !1,
        statusCode: 403,
        code: "NEEDS_ME_APPROVAL_REQUIRED",
        messageZh: "不可逆操作保护拦截：该提案包含波纹删除等破坏性操作，必须由创作者在待决策卡片显式点击确认后方可应用。"
      };
  }
  const r = gi(
    e,
    o.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = Le.parse({
    ...r.simulatedProject,
    revision: c,
    pendingTimelineProposals: (e.pendingTimelineProposals ?? []).filter(
      (l) => l.proposalId !== o.proposalId
    ),
    pendingNeedsMeCards: (e.pendingNeedsMeCards ?? []).filter(
      (l) => l.decisionId !== o.needsMeDecisionId && l.pausedNodeId !== o.proposalId
    ),
    botPresence: (e.botPresence ?? []).map(
      (l) => l.botId === o.botId ? {
        ...l,
        status: "idle",
        actionBubbleZh: `已应用：${o.actionBubbleZh}`,
        updatedAtIso: s
      } : l
    ),
    updatedAt: s
  }), d = hi(i);
  return {
    ok: !0,
    statusCode: 200,
    proposalId: o.proposalId,
    appliedRevision: c,
    project: i,
    snapshot: d,
    selfQc: r.selfQc
  };
}
const Jl = f({
  shotId: a().trim().min(1),
  shotTitle: a().default(""),
  prompt: a().default(""),
  shotSemanticClass: Ln.optional(),
  requiresImageToVideo: v().optional(),
  videoIntent: Ka.optional(),
  startImageUrl: a().trim().min(1).optional(),
  endImageUrl: a().trim().min(1).optional(),
  referenceImageUrls: S(a().trim().min(1)).optional(),
  referenceVideoUrls: S(a().trim().min(1)).optional(),
  referenceAudioUrls: S(a().trim().min(1)).optional(),
  durationSec: p().finite().optional(),
  resolution: Hd.optional(),
  preferredStrengthTags: S(wn).optional(),
  dispatchMode: On.optional(),
  modelPool: Ha.optional(),
  catalog: S(ea).optional(),
  hasConfiguredFalKey: v().default(!0),
  offlineMode: v().default(!1),
  remainingBudgetUsd: p().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: v().default(!1)
}).strict(), em = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), tm = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], am = [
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
], om = [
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
], nm = [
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
function im(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? tm.some((o) => o.test(t)) ? "brand_endcard" : am.some((o) => o.test(t)) ? "infographic_motion" : om.some((o) => o.test(t)) ? "title_typography" : nm.some((o) => o.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function sm(e, t, o) {
  if (o && o.length > 0)
    return o;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function Lo(e, t, o, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return o && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function Bt(e) {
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
function gp(e) {
  const t = Jl.parse(e), o = t.modelPool ?? Xd, n = im({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (em.has(n) && o.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Bt(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Bt(n)}」占位与包装画面。`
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
  const r = new Set(o.blockedModelIds ?? []), s = new Set(o.pinnedFavoriteModelIds ?? []), c = new Set(
    o.enabledModelIds.filter((L) => !r.has(L))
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
  const i = Qd(
    o.customFalEndpoints,
    t.catalog ?? ta
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), l = !!(t.startImageUrl || t.endImageUrl), m = n === "still_reference" ? "image" : "video", h = t.videoIntent ?? (d ? "reference-to-video" : l || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = h === "image-to-video";
  let I = i.filter((L) => !c.has(L.modelId) || L.modality !== m || L.category === "vision" || L.category === "llm" ? !1 : za(L.modelId) ? m === "video" && qa(L.modelId) === h : h === "text-to-video" || h === "image-to-video");
  if (u) {
    const L = I.filter((Z) => Z.supportsImageToVideo);
    L.length > 0 && (I = L);
  }
  if (I.length === 0)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${m === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const _ = I.flatMap((L) => {
    const Z = Wd(L.modelId, { ...t, catalogEntry: L });
    return Z === null ? [] : [{ entry: L, cost: Z }];
  }), T = _.length < I.length, C = T ? "报价未知的 fal 模型已跳过。" : "", k = t.remainingBudgetUsd ?? 1 / 0, R = _.filter(({ cost: L }) => L <= k + 1e-12);
  if (R.length === 0) {
    const L = _.length > 0 ? `当前剩余额度（$${k.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...T ? { pricingUnknown: T } : {},
      rationaleZh: `${L}${C}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const g = `${t.shotTitle} ${t.prompt}`, N = sm(
    n,
    g,
    t.preferredStrengthTags
  ), A = R.sort((L, Z) => {
    const q = s.has(L.entry.modelId) ? 12 : 0, z = s.has(Z.entry.modelId) ? 12 : 0, te = Lo(Z.entry, N, u, Z.cost) + z - (Lo(L.entry, N, u, L.cost) + q);
    return te !== 0 ? te : L.entry.modelId.localeCompare(Z.entry.modelId);
  }), E = t.dispatchMode ?? o.defaultDispatchMode, $ = Math.min(3, Math.max(1, o.maxConcurrentCompareModels)), x = E === "multi_model" ? $ : 1, y = [];
  let D = 0;
  for (const { entry: L, cost: Z } of A) {
    if (y.length >= x) break;
    D + Z > k + 1e-12 || (y.push(L), D += Z);
  }
  const M = Number(D.toFixed(6)), U = y.length >= 2 ? "fal_multi_model_compare" : "fal_single", F = y.map((L) => L.displayName).join("、");
  return Fe.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: U,
    selectedModelIds: y.map((L) => L.modelId),
    estimatedCostUsd: M,
    ...T ? { pricingUnknown: T } : {},
    rationaleZh: (U === "fal_multi_model_compare" ? `识别为「${Bt(n)}」，从用户已勾选模型池中并发选择 ${y.length} 路模型对比（${F}），合计预估 $${M.toFixed(2)}。` : `识别为「${Bt(n)}」，从用户已勾选模型池中按需选用「${F}」，预估 $${M.toFixed(2)}。`) + C
  });
}
const rm = 65536;
f({
  text: a().min(1).max(rm)
}).strict();
f({
  ok: v(),
  error: a().optional()
}).strict();
const dm = b([
  "user",
  "virtual_group",
  "side_chat",
  "group_member_mirror"
]), cm = b([
  "user",
  "assistant",
  "bot",
  "system"
]), lm = f({
  seq: p().int().min(0),
  entryId: a().min(1),
  source: dm,
  senderId: a().min(1),
  senderName: a().min(1),
  role: cm,
  content: a(),
  createdAtIso: a().min(1),
  rootUserMessageId: a().min(1).optional(),
  hopIndex: p().int().min(0).optional(),
  fingerprint: a().min(1),
  roomMessageId: a().min(1).optional(),
  orcaChatId: a().min(1).optional()
}).strict();
f({
  schemaVersion: O(1).default(1),
  projectId: a().min(1),
  nextSeq: p().int().min(0),
  entries: S(lm),
  memberCursors: K(a().min(1), p().int().min(0)).default({}),
  updatedAtIso: a().min(1).optional()
}).strict();
f({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  paused: v().default(!1),
  isDefaultLead: v().optional()
}).strict();
const mm = f({
  memberId: a().min(1),
  memberName: a().min(1),
  hopIndex: p().int().min(0),
  turnTag: a().min(1).optional(),
  chainId: a().min(1).optional(),
  startedAtMs: p().int().nonnegative().optional()
}).strict();
f({
  projectId: a().min(1),
  activeChainId: a().min(1).nullable(),
  hopCount: p().int().min(0),
  maxHops: p().int().min(1),
  queuedTargets: S(a().min(1)),
  activeRelays: S(mm),
  cancelled: v(),
  stoppedReason: a().min(1).optional(),
  updatedAtIso: a().min(1)
}).strict();
const um = /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi;
Object.freeze([
  ...Wn.map(
    (e) => new RegExp(
      e.source,
      e.flags.includes("g") ? e.flags : `${e.flags}g`
    )
  ),
  um
]);
const pm = 85, Ii = [
  "D1_composition",
  "D2_color_lut",
  "D3_kinetic_type",
  "D4_rhythm_av",
  "D5_hook_arc",
  "D6_visual_purity"
], fm = b(Ii), hm = Object.freeze({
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
}), gm = f({
  meanYavg: p().finite().min(0).max(255),
  clipHighRatio: p().finite().min(0).max(1),
  maxSceneLumaJump: p().finite().min(0).max(255)
}).strict(), Im = f({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  meanBeatOffsetFrames: p().finite().min(0),
  midFilmSilenceGapCount: p().int().min(0).default(0),
  maxMidFilmSilenceGapSec: p().finite().min(0).default(0)
}).strict(), _i = f({
  blackFrameRatio: p().finite().min(0).max(1),
  colorbarOrSyntheticDetected: v(),
  overlayCollisionCount: p().int().min(0),
  rawPromptLeakDetected: v(),
  missingClipDetected: v().default(!1),
  testsrc2Detected: v().default(!1),
  primitiveCgDetected: v().default(!1),
  faceOrAnatomyArtifactDetected: v().default(!1),
  aiSlopMgDetected: v().default(!1),
  lumaStats: gm,
  audioStats: Im
}).strict(), qe = f({
  maxPoints: p().finite().positive(),
  floorPoints: p().finite().nonnegative(),
  earnedPoints: p().finite().min(0),
  passedFloor: v(),
  notesZh: a().min(1).optional()
}).strict().refine(
  (e) => e.floorPoints <= e.maxPoints && e.earnedPoints <= e.maxPoints,
  {
    message: "Dimension floorPoints and earnedPoints must not exceed maxPoints"
  }
), _m = f({
  D1_composition: qe,
  D2_color_lut: qe,
  D3_kinetic_type: qe,
  D4_rhythm_av: qe,
  D5_hook_arc: qe,
  D6_visual_purity: qe
}).strict(), Sm = b(["S", "A", "B", "REJECT"]), bm = ye([
  O(0),
  O(1),
  O(2)
]), vm = f({
  clipId: a().min(1),
  timecodeRange: a().min(1),
  ownerRoleKey: a().min(1),
  dimensionKey: fm.optional(),
  issueZh: a().min(1),
  exactFixPrescriptionZh: a().min(1)
}).strict(), Ip = f({
  round: bm,
  totalScore: p().finite().min(0).max(100),
  gradeTier: Sm,
  purityHardGatePassed: v(),
  passedReleaseGate: v(),
  purityViolationReasonsZh: S(a().min(1)).default([]),
  dimensions: _m,
  telemetry: _i,
  surgicalCritiques: S(vm),
  summaryZh: a().min(1).optional()
}).strict().superRefine((e, t) => {
  let o = 0, n = !0;
  for (const d of Ii) {
    const l = hm[d], m = e.dimensions[d];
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
    }), h || (n = !1), o += m.earnedPoints;
  }
  const r = Math.round(o * 100) / 100;
  Math.abs(e.totalScore - r) > 0.01 && t.addIssue({
    code: G.custom,
    path: ["totalScore"],
    message: `totalScore (${e.totalScore}) does not match dimension sum (${r})`
  });
  const s = km(e.telemetry);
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
  const c = s.passed && e.purityHardGatePassed && e.totalScore >= pm && n;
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
function km(e) {
  const t = _i.parse(e), o = [], n = [];
  return t.testsrc2Detected && (o.push("TESTSRC2_DETECTED"), n.push("检测到测试信号画面（testsrc2），严禁作为成片交付。")), t.colorbarOrSyntheticDetected && (o.push("COLORBAR_OR_SYNTHETIC_DETECTED"), n.push("检测到彩条或占位合成图（colorbar/synthetic），必须替换为真实媒体镜头。")), t.missingClipDetected && (o.push("MISSING_CLIP_DETECTED"), n.push("存在未绑定实拍或生成素材的缺失镜头（missing）。")), t.blackFrameRatio > 0 && (o.push("BLACK_FRAME_DETECTED"), n.push(
    `检测到黑帧占比 ${(t.blackFrameRatio * 100).toFixed(2)}% > 0%，必须裁剪或补帧。`
  )), t.overlayCollisionCount > 0 && (o.push("OVERLAY_COLLISION_DETECTED"), n.push(
    `检测到 ${t.overlayCollisionCount} 处字幕/标题/标签安全区重叠碰撞。`
  )), t.rawPromptLeakDetected && (o.push("RAW_PROMPT_LEAK_DETECTED"), n.push("检测到原始提示词文本泄漏到成片画面或字幕层。")), t.primitiveCgDetected && (o.push("PRIMITIVE_TOY_CG_VETO"), n.push(
    "检测到基础几何体或黑底线框拼装英雄主体（Primitive Toy-CG），必须替换为 AI 实拍/生成素材或 Studio PBR .glb 模型。"
  )), t.faceOrAnatomyArtifactDetected && (o.push("FACE_OR_ANATOMY_ARTIFACT_VETO"), n.push(
    "检测到远景小人脸或人体解剖畸变伪影（Small-Face/Anatomy Artifact），必须改用深色反光玻璃、全遮光头盔、剪影或独立大特写镜头。"
  )), t.aiSlopMgDetected && (o.push("AI_SLOP_MG_VETO"), n.push(
    "检测到 AI 味动效/字卡（紫青霓虹渐变、厚黑毛玻璃发光卡片、果冻回弹或表情符号堆砌），必须改用瑞士网格无框暖白 #F4F2EE + 1px 发丝线 + Alpha=0 电影感排版。"
  )), t.audioStats.midFilmSilenceGapCount > 0 && (o.push("AUDIO_MIDFILM_SILENCE_GAP"), n.push(
    `检测到 ${t.audioStats.midFilmSilenceGapCount} 处片中异常静音断层（最长 ${t.audioStats.maxMidFilmSilenceGapSec.toFixed(2)}s），严禁无声 3D/AI 片段直接打断主音轨。`
  )), {
    passed: o.length === 0,
    violationCodes: o,
    reasonsZh: n
  };
}
const _p = 5, ym = b(["ADOPTED", "ROLLED_BACK"]), Cm = f({
  ruleId: a().min(1),
  createdAtIso: a().min(1),
  scopeTag: a().min(1),
  problemClass: a().min(1),
  hypothesisZh: a().min(1),
  actionableDirectiveZh: a().trim().min(1).max(140),
  beforeScore: p().finite().min(0).max(100),
  afterScore: p().finite().min(0).max(100),
  rollbackSnapshotHash: a().min(1),
  status: ym
}).strict();
f({
  schemaVersion: O(1),
  updatedAtIso: a().min(1),
  snapshotHash: a().min(1),
  rules: S(Cm)
}).strict();
export {
  fi as $,
  Wo as A,
  bl as ALLOWED_MUTATE_BOT_TOOLS,
  uo as ASSET_KIND_SUBDIR_MAP,
  rl as AgentModelOptionSchema,
  vl as AllowedMutateBotToolSchema,
  Qo as AssetReferenceKindSchema,
  Jo as AssetReferenceSchema,
  _e as B,
  Yn as BROADCAST_MENTION_ALIASES,
  Wa as BUILTIN_DIRECTOR_SKILL_IDS,
  Jd as BuiltinDirectorSkillIdSchema,
  Lm as C,
  _l as ClientRoleSpecSchema,
  ns as ClipSchema,
  Hu as CreateClientHostedTeamInputSchema,
  ju as CreateClientHostedTeamResultSchema,
  Sl as CreatedClientRoleRecordSchema,
  Na as D,
  Tl as DEFAULT_BUILTIN_OVS_SKILLS,
  Ym as DEFAULT_UNKNOWN_PRICING_CEILING_USD,
  aa as DIRECTOR_SKILLS_CATALOG,
  xe as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  ac as DirectorSkillCatalogEntrySchema,
  tc as DirectorSkillUpstreamSourceSchema,
  $m as E,
  pl as EnsureSessionFailureSchema,
  ll as EnsureSessionInputSchema,
  Uu as EnsureSessionResultSchema,
  ul as EnsureSessionSuccessSchema,
  Ga as F,
  wa as FramingAnchorSchema,
  Dm as G,
  Hd as H,
  Gu as HostSkillDescriptorSchema,
  Ho as I,
  sl as InstalledAgentEngineSchema,
  Yo as J,
  Um as K,
  ec as KNOWN_SELECTABLE_SKILL_IDS,
  vo as KnownSelectableSkillIdSchema,
  fd as L,
  Ku as LocalRoleSoulStateSchema,
  Mi as M,
  ji as MATH_EXPLAINER_TEMPLATES,
  Bi as MATH_EXPLAINER_TEMPLATE_IDS,
  xm as ManimConnectorProbeResultSchema,
  Vi as MathExplainerEdgeSchema,
  Zi as MathExplainerNodeSchema,
  Xe as MathExplainerSceneSchema,
  Fo as MathExplainerTemplateIdSchema,
  dl as MemberSessionStateSchema,
  cl as MemberSessionSummarySchema,
  Wu as MutateBotToolsInputSchema,
  Yu as MutateBotToolsResultSchema,
  Ma as N,
  $e as O,
  mc as OVS_CINEMA_QUALITY_INVARIANT_ZH,
  su as OVS_UNIVERSAL_PROVIDER_TOOL_DEFINITIONS,
  ia as OVS_UNIVERSAL_PROVIDER_TOOL_NAMES,
  il as OrchestrationHostEnvironmentSchema,
  Gn as OvsChatActionSchema,
  xt as P,
  Le as ProjectDocumentSchema,
  Rl as ProjectSettingsSchema,
  Lr as ProviderAssetKindSchema,
  wr as ProviderAuthStatusSchema,
  Xm as ProviderAuthVerifyResultSchema,
  ou as ProviderInvokeOutputAssetSchema,
  Dr as ProviderModelDescriptorSchema,
  eu as ProviderModelSchemaResultSchema,
  bn as ProviderModelSourceSchema,
  La as Q,
  ee as R,
  Qu as RED_LINES_ANY_LEVEL_GLOBAL_RE,
  Cl as RED_LINES_ANY_LEVEL_RE,
  Rt as ReasoningEffortLevelSchema,
  ml as RecoverableActionKindSchema,
  si as RecoverableActionSchema,
  Zr as RegisterAsAssetInputSchema,
  Bu as RenameSessionResultSchema,
  Il as ResolveRuntimeApprovalInputSchema,
  Vu as ResolveRuntimeApprovalResultSchema,
  os as S,
  kn as SafeAssetIdSchema,
  Br as SafeAssetIdsSchema,
  zu as SaveLocalRoleSoulInputSchema,
  qu as SaveLocalRoleSoulResultSchema,
  nu as SchemaValidationIssueSchema,
  ri as SendTurnDeliveryModeSchema,
  gl as SendTurnFailureSchema,
  fl as SendTurnInputSchema,
  Zu as SendTurnResultSchema,
  hl as SendTurnSuccessSchema,
  as as T,
  Kl as U,
  Fr as UniversalApprovalRequestSchema,
  Za as UniversalAssetModalitySchema,
  vn as UniversalProviderBudgetSnapshotSchema,
  iu as UniversalProviderInvokeRequestSchema,
  tu as UniversalProviderSearchQuerySchema,
  au as UniversalProviderSearchResultSchema,
  Pa as V,
  Fm as W,
  Yi as X,
  Om as Y,
  gd as Z,
  Be as _,
  se as a,
  rd as a$,
  up as a0,
  He as a1,
  mi as a2,
  pp as a3,
  va as a4,
  Ii as a5,
  hm as a6,
  At as a7,
  Kt as a8,
  Ao as a9,
  sp as aA,
  cu as aB,
  Ud as aC,
  ea as aD,
  we as aE,
  tl as aF,
  le as aG,
  Ci as aH,
  Ko as aI,
  lo as aJ,
  yu as aK,
  dp as aL,
  qs as aM,
  Ws as aN,
  Da as aO,
  qm as aP,
  bs as aQ,
  vs as aR,
  xs as aS,
  Ms as aT,
  hi as aU,
  fp as aV,
  hp as aW,
  lt as aX,
  Ha as aY,
  gp as aZ,
  Jt as a_,
  Cu as aa,
  mt as ab,
  ku as ac,
  _u as ad,
  mo as ae,
  so as af,
  wm as ag,
  Xd as ah,
  Qd as ai,
  Xa as aj,
  _p as ak,
  Ip as al,
  Km as am,
  zm as an,
  qr as ao,
  W as ap,
  tn as aq,
  Bm as ar,
  Gm as as,
  Fn as at,
  qa as au,
  jd as av,
  mu as aw,
  ta as ax,
  qd as ay,
  rp as az,
  ft as b,
  ru as b0,
  du as b1,
  od as b2,
  cp as b3,
  Vl as b4,
  lp as b5,
  mp as b6,
  Cc as b7,
  Uc as b8,
  Ru as b9,
  Em as bA,
  Nu as bB,
  Kn as bC,
  oa as bD,
  Co as bE,
  Ie as bF,
  Mu as bG,
  ct as bH,
  vu as bI,
  Rm as bJ,
  Wm as bK,
  Pm as bL,
  ni as bM,
  xc as ba,
  Au as bb,
  gu as bc,
  Lu as bd,
  wu as be,
  Ou as bf,
  Fu as bg,
  Du as bh,
  Pu as bi,
  $u as bj,
  Vm as bk,
  Su as bl,
  xu as bm,
  Ca as bn,
  be as bo,
  Zo as bp,
  Tc as bq,
  Tm as br,
  $s as bs,
  yi as bt,
  de as bu,
  Xu as buildOvsContextHeader,
  Qm as buildUniversalProviderBudgetSnapshot,
  jn as bv,
  Zm as bw,
  bu as bx,
  Oi as by,
  Iu as bz,
  Xt as c,
  Jm as computeFitsRemainingBudget,
  gt as containsPlaintextApiCredential,
  np as createBlankStudioProject,
  ip as createInitialProject,
  P as createRationalTime,
  op as createStandaloneProvider,
  B as createTimeRange,
  wi as d,
  Ui as detectMathExplainerInjection,
  Pi as e,
  Nc as extractRawMentionHandles,
  El as f,
  Ia as findForbiddenPrototypeKey,
  hu as formatOvsChatContext,
  cs as g,
  Hm as getAssetSubdirForKind,
  uu as getDirectorSkillById,
  pu as getDirectorSkillsForRole,
  Nm as getMathExplainerTemplate,
  Kd as h,
  Ju as hasRedLinesHeading,
  ep as hasUnclosedCodeFence,
  lu as i,
  nc as isBuiltinDirectorSkillId,
  ha as isGroupProxySessionId,
  oo as isStrictCliIdentifier,
  qo as j,
  $a as k,
  en as l,
  na as m,
  fu as matchExplicitDirectorSkillIdInText,
  ud as n,
  Wi as o,
  Eu as orcaHistoryFingerprint,
  Mm as p,
  Fc as parseOrcaCreatorTurn,
  lc as parseOvsActionsFromReply,
  pd as q,
  jm as r,
  ap as reconstructRoleSoulMarkdown,
  Tu as routeRoomMessage,
  Me as s,
  tp as splitRoleSoulSections,
  at as stripOrcaSessionPrefix,
  Vt as t,
  yt as u,
  zl as v,
  Se as w,
  Oa as x,
  is as y,
  zo as z
};
