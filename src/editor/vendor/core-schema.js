/* Bundled offline from IcestoneTech/video-studio-core@8fed5c9cb8cbece4d5cfc84595b89a2c93aaeecc (@ovs/workbench-ui) */
import { s as a, e as v, o as p, n as f, b as y, a as S, c as ui, Z as V, r as j, u as fe, d as Se, l as M, t as pi, f as be } from "./zod-vendor.js";
const wt = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), fi = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], hi = v(fi), gi = p({
  enabled: y().default(!1),
  intensity: f().finite().min(0).max(5).default(1.2),
  luminanceThreshold: f().finite().min(0).max(1).default(0.35),
  radius: f().finite().min(0).max(2).default(0.65)
}).strict(), Ii = p({
  enabled: y().default(!1),
  intensity: f().finite().min(0).max(1).default(0.35),
  delayMinSec: f().finite().min(0).max(10).default(0.4),
  delayMaxSec: f().finite().min(0).max(10).default(1.2)
}).strict(), _i = p({
  enabled: y().default(!1),
  opacity: f().finite().min(0).max(1).default(0.18),
  premultiply: y().default(!0)
}).strict(), Si = p({
  enabled: y().default(!1),
  focusDistance: f().finite().min(0).max(1).default(0.02),
  focalLength: f().finite().min(1e-3).max(1).default(0.045),
  bokehScale: f().finite().min(0).max(12).default(2.4)
}).strict(), bi = p({
  enabled: y().default(!1),
  offset: f().finite().min(0).max(1).default(0.32),
  darkness: f().finite().min(0).max(1).default(0.55)
}).strict(), vi = p({
  enabled: y().default(!1),
  density: f().finite().min(0).max(1).default(0.92),
  decay: f().finite().min(0).max(1).default(0.9),
  weight: f().finite().min(0).max(1).default(0.38),
  exposure: f().finite().min(0).max(2).default(0.55)
}).strict(), Kt = p({
  bloom: gi.default({}),
  glitch: Ii.default({}),
  noise: _i.default({}),
  depthOfField: Si.default({}),
  vignette: bi.default({}),
  godRays: vi.default({})
}).strict(), fm = Object.freeze(
  Kt.parse({})
);
function hm(e) {
  return Kt.parse(e ?? {});
}
const ki = p({
  presetId: hi,
  headline: a().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: a().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: wt.default("#38BDF8"),
  cameraOrbitDeg: f().finite().min(-180).max(180).default(24),
  fov: f().finite().min(20).max(110).default(45),
  fontScale: f().finite().min(0.4).max(3).default(1),
  postprocessing: Kt.default({}),
  durationSec: f().finite().min(0.5).max(30).default(3)
}).strict(), yi = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], Ci = v(
  yi
), Ai = p({
  label: a().trim().min(1).max(24),
  value: f().finite().min(0).max(1e6)
}).strict(), Ti = p({
  title: a().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: a().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: wt.default("#38BDF8"),
  secondaryColor: wt.default("#A78BFA"),
  textColor: wt.default("#F8FAFC"),
  bpm: f().finite().min(40).max(240).default(120),
  beatTimesSec: S(f().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: S(a().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: S(Ai).min(1).max(8).default([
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
  chartStyle: v(["bar", "line"]).default("bar"),
  durationSec: f().finite().min(0.5).max(30).default(3),
  transparentBg: y().default(!0)
}).strict(), gm = p({
  templateId: Ci,
  params: Ti.default({})
}).strict(), Ri = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Ei = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function fa(e, t = "$", o = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || o.has(e))
    return null;
  if (o.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = fa(e[n], `${t}[${n}]`, o);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (Ei.has(n))
      return `${t}.${n}`;
    const r = e[n], s = fa(r, `${t}.${n}`, o);
    if (s) return s;
  }
  return null;
}
const xi = Object.freeze([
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
function Ni(e) {
  for (const t of xi)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function je(e, t) {
  return a().trim().min(e).max(t).superRefine((o, n) => {
    const r = Ni(o);
    r && n.addIssue({
      code: V.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const ha = a().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), Mi = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], Po = v(Mi), Oi = p({
  id: ha,
  label: je(1, 48),
  layer: f().int().min(0).max(5).optional()
}).strict(), Pi = p({
  from: ha,
  to: ha,
  label: je(0, 32).optional()
}).strict(), $i = S(f().finite().min(-1e6).max(1e6)).min(1).max(6), wi = p({
  templateId: Po,
  title: je(1, 120).default("公式与架构推导"),
  subtitle: je(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: S(je(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: S(je(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: S(Oi).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: S(Pi).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: S($i).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: Ri.default("#38BDF8"),
  durationSec: f().finite().min(0.5).max(30).default(4),
  preferManim: y().optional()
}).strict(), Ke = ui().superRefine((e, t) => {
  const o = fa(e);
  o && t.addIssue({
    code: V.custom,
    message: `Forbidden prototype pollution key at ${o}`
  });
}).pipe(wi), Im = p({
  available: y(),
  healthy: y(),
  version: a().max(120).nullable(),
  binaryPath: a().max(512).nullable(),
  reason: a().max(400),
  checkedAt: a().min(1).max(64)
}).strict();
function Tt(e) {
  return Object.freeze(Ke.parse(e));
}
const Di = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: Tt({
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
    sceneSchema: Ke
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: Tt({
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
    sceneSchema: Ke
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: Tt({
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
    sceneSchema: Ke
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: Tt({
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
    sceneSchema: Ke
  })
]), Li = new Map(
  Di.map((e) => [e.id, e])
);
function _m(e) {
  const t = Po.parse(e), o = Li.get(t);
  if (!o)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return o;
}
const at = 1e-6, It = Number.MAX_SAFE_INTEGER, Y = p({
  value: f().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: f().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(at, {
    message: `RationalTime.rate must be >= ${at}`
  }).max(It, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), ce = p({
  startTime: Y,
  duration: Y.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), Fi = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function ot(e) {
  return e < 0n ? -e : e;
}
function $o(e, t) {
  let o = ot(e), n = ot(t);
  for (; n !== 0n; ) {
    const r = o % n;
    o = n, n = r;
  }
  return o === 0n ? 1n : o;
}
function Ui(e, t) {
  return e === 0n || t === 0n ? 0n : ot(e / $o(e, t) * t);
}
function nt(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const o = t < 0n ? -1n : 1n, n = e * o, r = ot(t), s = $o(n, r);
  return { num: n / s, den: r / s };
}
function pe(e) {
  if (!Number.isFinite(e) || e < at || e > It)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${at}, ${It}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of Fi)
    if (Math.abs(e - l.approx) < 1e-6)
      return nt(l.num, l.den);
  const t = e.toString().toLowerCase(), [o = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = o.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : nt(i, 10n ** BigInt(-d));
}
function ze(e, t) {
  const o = Number(e);
  if (!Number.isSafeInteger(o))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return o;
}
function Ce(e) {
  Y.parse(e);
  const t = pe(e.rate);
  return nt(BigInt(e.value) * t.den, t.num);
}
function O(e, t) {
  return Y.parse({ value: e, rate: t });
}
function F(e, t) {
  return ce.parse({ startTime: e, duration: t });
}
function Ta(e, t, o) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (o === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return o === "floor" ? e < 0n ? n - 1n : n : o === "ceil" ? e > 0n ? n + 1n : n : ot(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function Ra(e, t, o = "nearest") {
  Y.parse(e);
  const n = pe(t), r = pe(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, c = n.den * r.num, i = Ta(s, c, o);
  return {
    value: ze(i, "rescaleRationalTime"),
    rate: t
  };
}
function Bi(e, t) {
  const o = Ce(e), n = Ce(t), r = o.num * n.den, s = n.num * o.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function wo(e, t, o, n) {
  Y.parse(e), Y.parse(t);
  const r = pe(e.rate), s = pe(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + o * BigInt(t.value), g = {
      value: ze(u, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? g : Ra(g, n, "nearest");
  }
  const c = Ce(e), i = Ce(t), d = nt(
    c.num * i.den + o * i.num * c.den,
    c.den * i.den
  );
  if (n !== void 0) {
    const u = pe(n), g = d.num * u.num, _ = d.den * u.den, R = Ta(g, _, "nearest");
    return {
      value: ze(R, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = Ui(r.num, s.num), m = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(m) && d.num * l % d.den === 0n) {
    const u = d.num * l / d.den;
    return {
      value: ze(u, "combineRationalTimes(commonRate)"),
      rate: m
    };
  }
  const h = Number(d.den);
  if (Number.isSafeInteger(h) && h > 0)
    return {
      value: ze(d.num, "combineRationalTimes(exactDen)"),
      rate: h
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${d.den.toString()}`
  );
}
function _t(e, t, o) {
  return wo(e, t, 1n, o);
}
function Sm(e, t, o) {
  return wo(e, t, -1n, o);
}
function ue(e) {
  const t = Ce(e);
  return Number(t.num) / Number(t.den);
}
function Ae(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const o = pe(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), h = BigInt(i.replace(".", "")) * s;
    return nt(h, m);
  })(), r = Ta(n.num * o.num, n.den * o.den, "nearest");
  return {
    value: ze(r, "secondsToRationalTime"),
    rate: t
  };
}
function Dt(e) {
  return ce.parse(e), _t(e.startTime, e.duration);
}
function oo(e, t) {
  return nt(e.num * t.den + t.num * e.den, e.den * t.den);
}
function no(e, t) {
  const o = e.num * t.den, n = t.num * e.den;
  return o < n ? -1 : o > n ? 1 : 0;
}
function Ea(e, t) {
  if (ce.parse(e), ce.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const o = Ce(e.startTime), n = oo(o, Ce(e.duration)), r = Ce(t.startTime), s = oo(r, Ce(t.duration));
  return no(o, s) < 0 && no(r, n) < 0;
}
function Rt(e) {
  return e.toString().padStart(2, "0");
}
function bm(e) {
  Y.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), o = e.value < 0, n = ot(BigInt(e.value)), r = n % t, s = n / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${o ? "-" : ""}${Rt(l)}:${Rt(d)}:${Rt(c)}:${Rt(r)}`;
}
const Zi = [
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
], Do = v(Zi), Vi = v([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), Gi = p({
  smoothness: f().finite().min(0).max(1).optional(),
  strength: f().finite().min(0).max(1).optional(),
  squaresX: f().int().min(2).max(64).optional(),
  squaresY: f().int().min(2).max(64).optional(),
  colorHex: a().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), io = p({
  id: a().trim().min(1),
  presetId: Do,
  durationSec: f().finite().gt(0).max(30),
  durationFrames: f().int().positive().max(1800).optional(),
  easing: Vi.default("easeInOut"),
  params: Gi.optional()
}).strict(), xa = Object.freeze([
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
]), Hi = new Map(xa.map((e) => [e.presetId, e]));
function vm() {
  return xa;
}
function km(e) {
  return Hi.get(e) ?? xa[0];
}
const yt = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Lo = v([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), ji = v([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Ki = v([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), Fo = p({
  uri: a().min(1),
  kind: v(["video", "audio", "image", "generated", "missing"]),
  availableRange: ce.optional(),
  mimeType: a().min(1).optional(),
  metadata: j(a(), fe()).optional()
}), zi = p({
  id: a().min(1),
  clipId: a().min(1),
  batchId: a().min(1).optional(),
  variantId: a().min(1).optional(),
  providerId: yt,
  label: a().min(1),
  status: ji,
  mediaRef: Fo,
  prompt: a().optional(),
  seed: f().int().optional(),
  score: f().min(0).max(1).optional(),
  createdAt: a().min(1)
}), Uo = p({
  id: a().min(1).default("beat_0"),
  time: Y,
  strength: f().finite().min(0).max(1),
  barIndex: f().int().nonnegative().default(0),
  beatIndex: f().int().nonnegative().default(0),
  isDownbeat: y(),
  bpmEstimate: f().finite().positive().optional()
}), qi = p({
  id: a().min(1),
  range: ce,
  text: a().min(1),
  speaker: a().min(1).optional(),
  style: p({
    position: v(["bottom", "top", "center"]).default("bottom"),
    color: a().default("#FFFFFF"),
    fontSize: f().positive().default(24)
  }).optional()
}), Bo = p({
  id: a().min(1),
  name: a().min(1),
  kind: Ki,
  time: Y,
  duration: Y.optional(),
  color: a().optional(),
  note: a().optional(),
  beat: Uo.optional()
}), Wi = p({
  id: a().min(1),
  name: a().min(1),
  sourceRange: ce,
  timelineStart: Y,
  mediaRef: Fo,
  activeTakeId: a().min(1).nullable().optional(),
  takes: S(zi).default([]),
  nodeGraphId: a().min(1).nullable().optional(),
  markers: S(Bo).default([]),
  subtitleCues: S(qi).default([]),
  beatMarkers: S(Uo).default([]),
  transitionIn: io.optional(),
  transitionOut: io.optional(),
  motion3D: ki.optional(),
  mathExplainer: Ke.optional(),
  postprocessing: Kt.optional(),
  enabled: y().default(!0),
  metadata: j(a(), fe()).optional()
}), Zo = p({
  id: a().min(1),
  name: a().min(1),
  kind: Lo,
  clips: S(Wi).default([]),
  markers: S(Bo).default([]),
  muted: y().default(!1),
  hidden: y().optional(),
  enabled: y().optional(),
  solo: y().default(!1),
  locked: y().default(!1),
  metadata: j(a(), fe()).optional()
});
function Vo(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function so(e) {
  return !e.enabled || e.metadata?.transparentAlpha === !0 || e.metadata?.alphaHudOverlay && typeof e.metadata.alphaHudOverlay == "object" ? !1 : !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Yi(e) {
  const t = e.filter(Vo), o = t.filter((s) => s.kind === "video" && s.clips.some(so)), n = o.flatMap((s) => s.clips.filter(so)), r = t.filter((s) => s.kind === "audio").flatMap((s) => s.clips.filter((c) => c.enabled && (c.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(c.mediaRef.uri))));
  return { videoTracks: o, video: n, audio: r, all: [...n, ...r] };
}
function ym(e, t, o) {
  const n = e.filter((c) => c.kind === "subtitle" && Vo(c)), r = Yi(e).video.reduce((c, i) => Math.max(c, _t(i.timelineStart, i.sourceRange.duration, t).value), 0), s = n.some((c) => c.solo);
  return n.filter((c) => !c.muted && (!s || c.solo)).flatMap((c) => c.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((d) => {
    const { startTime: l, duration: m } = d.range;
    if (!d.text.trim() || m.value <= 0) return [];
    const h = Ra(l, t).value, u = _t(l, m, t).value, g = Math.max(0, h), _ = Math.min(r, u);
    return _ > g ? [{ cue: d, start: g, end: _ }] : [];
  })));
}
const Xi = v([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Qi = v([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Ji = p({
  id: a().min(1),
  batchId: a().min(1),
  providerId: yt,
  modelName: a().min(1),
  status: Xi,
  seed: f().int().optional(),
  costEstimateUsd: f().nonnegative().optional(),
  latencyMs: f().nonnegative().optional(),
  assetUri: a().min(1).optional(),
  thumbnailUri: a().min(1).optional(),
  error: a().optional(),
  createdAt: a().min(1),
  completedAt: a().min(1).optional()
}), Cm = p({
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  fps: f().positive().default(24),
  seed: f().int().optional(),
  referenceImageUri: a().min(1).optional(),
  providerOptions: j(a(), fe()).optional()
}), es = p({
  id: a().min(1),
  projectId: a().min(1),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  providers: S(yt).min(1),
  variants: S(Ji).default([]),
  status: Qi,
  createdAt: a().min(1)
});
p({
  maxDurationSeconds: f().positive(),
  supportsImageToVideo: y(),
  supportsNegativePrompt: y(),
  supportsSeed: y(),
  maxConcurrentJobs: f().int().positive()
});
const Z = f().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), Am = v([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Go = v([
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
const ts = v([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), as = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Na = p({
  id: a().min(1),
  displayName: a().min(1),
  tier: Go,
  connectorId: a().min(1),
  externalVoiceId: a().min(1),
  referenceSampleUri: a().min(1).optional(),
  language: a().regex(
    as,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: f().finite().min(0.5).max(2),
  emotion: ts,
  pitchSemitones: f().finite().min(-6).max(6),
  locked: y()
}), os = p({
  enabled: y(),
  dialogueTrackIds: S(a().min(1)),
  bgmTrackIds: S(a().min(1)),
  attenuationDb: f().finite().max(0),
  attackMs: f().finite().nonnegative(),
  releaseMs: f().finite().nonnegative(),
  thresholdDb: f().finite().max(0)
}), Ho = Se([
  M(48e3),
  M(44100)
]), Ma = p({
  sampleRateHz: Ho,
  targetLufs: f().finite(),
  truePeakDbtp: f().finite().max(0),
  loudnessRangeLu: f().finite().positive(),
  ducking: os
});
p({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  loudnessRangeLu: f().finite().nonnegative(),
  withinTolerance: y()
});
const ns = v([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Tm = p({
  word: a().min(1),
  startTime: Y,
  endTime: Y,
  confidence: f().finite().min(0).max(1)
}).superRefine((e, t) => {
  ue(e.endTime) < ue(e.startTime) && t.addIssue({
    code: V.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), is = p({
  tier: Go,
  connectorId: a().min(1),
  measuredDriftMs: f().finite().nonnegative().optional()
}), jo = p({
  id: a().min(1),
  kind: ns,
  videoTrackId: a().min(1),
  videoClipId: a().min(1),
  audioTrackId: a().min(1),
  audioClipId: a().min(1),
  videoTime: Y,
  audioTime: Y,
  toleranceMs: f().finite().positive().default(42),
  provenance: is.optional()
}), Rm = p({
  videoDurationMs: f().finite().nonnegative(),
  audioDurationMs: f().finite().nonnegative(),
  driftMs: f().finite().nonnegative(),
  fps: f().finite().positive(),
  sampleRateHz: Ho,
  maxAllowedDriftMs: f().finite().positive(),
  withinOneFrame: y(),
  measuredAt: a().min(1).optional()
}), zt = v([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), ss = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], rs = /^clip:[A-Za-z0-9._:-]+$/, ds = /^track:[VAST][1-9]\d*$/, Ct = Se([
  v(ss),
  a().regex(
    ds,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  a().regex(
    rs,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), cs = v([
  "working",
  "waiting_approval",
  "idle"
]), ls = p({
  x: f().finite().min(0).max(1),
  y: f().finite().min(0).max(1)
}), ms = p({
  botId: a().min(1),
  role: zt,
  displayNameZh: a().min(1),
  colorHex: a().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: cs,
  targetAnchor: Ct,
  relativeOffset: ls.optional(),
  actionBubbleZh: a().min(1),
  progressPct: f().finite().min(0).max(100).optional(),
  updatedAtIso: a().min(1),
  ttlMs: f().int().positive().default(8e3)
}), us = p({
  id: a().min(1),
  botId: a().min(1),
  role: zt,
  targetAnchor: Ct,
  summaryZh: a().min(1),
  timestampIso: a().min(1),
  proposalId: a().min(1).optional()
}), De = Object.freeze({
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
}), ps = v([
  "propose_only",
  "human_confirmed_apply"
]), fs = p({
  lutId: a().min(1).nullable().optional(),
  lutStrength: f().finite().min(0).max(1).optional(),
  exposure: f().finite().min(-2).max(2).optional(),
  contrast: f().finite().min(0.5).max(1.5).optional(),
  saturation: f().finite().min(0).max(2).optional(),
  temperature: f().finite().min(-1).max(1).optional(),
  tint: f().finite().min(-1).max(1).optional(),
  lift: f().finite().min(-0.5).max(0.5).optional(),
  gamma: f().finite().min(0.5).max(2).optional(),
  gain: f().finite().min(0.5).max(2).optional()
}), hs = p({
  targetLufs: Se([M(-14), M(-16)]).optional(),
  duckingEnabled: y().optional(),
  duckingAttenuationDb: f().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: f().finite().min(0.5).max(2).optional()
}), gs = v([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), Is = p({
  action: gs,
  trackId: a().min(1),
  clipId: a().min(1).optional(),
  payload: j(a(), fe())
}), he = p({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mode: ps,
  expectedRevision: Z,
  gradeParams: fs.optional(),
  audioMixParams: hs.optional(),
  timelineEdits: S(Is).optional(),
  summaryZh: a().min(1).optional(),
  targetAnchor: Ct.optional()
}), _s = v([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Ss = v([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), bs = p({
  hostMode: Ss,
  orcaRuntimeDetected: y(),
  connectedBotNames: S(a()),
  boundProjectPath: a().nullable(),
  liveSyncPhase: _s,
  lastSyncAtIso: a().min(1).optional(),
  errorMessage: a().optional()
}), Em = "orca plugin install peterhiroshi-hub/orca-video-studio", Ko = v([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), xm = p({
  status: Ko,
  orcaAppInstalled: y(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: y(),
  pluginInstalled: y(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1)
}), vs = v([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), ks = p({
  status: vs,
  repoFullName: a().min(1).optional(),
  branch: a().min(1).optional(),
  lastCommitSha: a().min(1).optional(),
  lastCommitSummary: a().optional(),
  pendingChangeSummary: S(a()).optional(),
  openPrUrl: a().min(1).optional(),
  authGuidanceText: a().optional(),
  managedByBot: y(),
  lastSyncedAtIso: a().min(1).optional()
}), ys = v([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Cs = v(["private", "public"]), As = p({
  action: ys,
  projectFilePath: a().min(1),
  repoFullName: a().min(1).optional(),
  visibility: Cs.optional(),
  branchName: a().min(1).optional(),
  commitMessage: a().min(1).optional(),
  prTitle: a().min(1).optional(),
  prBody: a().optional(),
  includeExports: y().default(!0)
}).strict(), Nm = [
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
], Ts = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Mm(e) {
  const t = e.projectFilePath.trim(), o = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!o)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : Ts).map((i, d) => {
    const l = De[i];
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
const Rs = v([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), zo = v([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Es = /^[0-9a-fA-F]{64}$/, xs = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, qo = p({
  id: a().min(1),
  kind: Rs,
  name: a().min(1),
  description: a(),
  canonicalTraitTokens: S(a().min(1)).default([]),
  referenceUris: S(a().min(1)).default([]),
  contentSha256: a().regex(
    Es,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: S(
    a().regex(
      xs,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: a().min(1).optional(),
  seedAnchor: f().int().optional(),
  framingAnchor: zo.optional(),
  metadata: j(a(), fe()).optional()
}), Ns = v(["project", "track", "clip"]), Ms = v(["strict", "guided"]), Wo = p({
  id: a().min(1),
  assetId: a().min(1),
  scope: Ns,
  targetId: a().min(1).optional(),
  strength: Ms,
  weight: f().finite().min(0).max(1),
  enabled: y()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: V.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
v([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
v(["error", "warning"]);
const ro = {
  project: 1,
  track: 2,
  clip: 3
}, Os = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function He(e, t) {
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
      c[i] = He(e[i], t);
    return Object.freeze(c);
  }
  if (e instanceof Map) {
    const c = /* @__PURE__ */ new Map();
    t.set(e, c);
    for (const [i, d] of e.entries())
      c.set(
        He(i, t),
        He(d, t)
      );
    return Object.freeze(c);
  }
  if (e instanceof Set) {
    const c = /* @__PURE__ */ new Set();
    t.set(e, c);
    for (const i of e.values())
      c.add(He(i, t));
    return Object.freeze(c);
  }
  const n = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, n);
  const r = e, s = Object.keys(r);
  for (let c = 0; c < s.length; c += 1) {
    const i = s[c], d = He(r[i], t);
    i === "__proto__" ? Object.defineProperty(n, i, {
      value: d,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[i] = d;
  }
  return Object.freeze(n);
}
function ta(e) {
  return He(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Ps(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function Om(e, t, o = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const m of e)
    n.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!Ps(m, o))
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
    let u = h[0], g = ro[u.scope];
    const _ = [];
    for (let k = 1; k < h.length; k += 1) {
      const E = h[k], I = ro[E.scope];
      I > g ? (u = E, g = I, _.length = 0) : I === g && (_.push(u), u = E);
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
    const R = h.filter((k) => k.id !== u.id).map((k) => k.id), C = n.get(m) ?? null;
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
    else if (Os.has(C.kind)) {
      if (C.referenceUris.filter(
        (E) => typeof E == "string" && E.trim().length > 0
      ).length === 0) {
        const E = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: u.strength === "strict" ? "error" : "warning",
          lockId: u.id,
          assetId: m,
          scope: u.scope,
          message: `Asset '${C.id}' (${C.kind}) has no valid referenceUris required by ${u.strength} ConsistencyLock '${u.id}'.`
        });
        E.severity === "error" ? i.push(E) : d.push(E);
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
        lock: ta(u),
        asset: C ? ta(C) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...R])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: ta(o),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const $s = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, ws = v([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), Ds = v(["16:9", "9:16", "1:1"]), Ls = Se([
  M(-14),
  M(-16)
]), Fs = v([
  "auto_progressive",
  "builtin_baseline_only"
]), Us = p({
  shotIndex: f().int().nonnegative(),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  framing: zo,
  cameraMotion: ws,
  visualSummary: a().min(1),
  voiceoverLine: a().optional(),
  onScreenText: a().optional(),
  cutOnBeat: y()
}), Bs = p({
  id: a().min(1),
  sourceVideoUri: a().min(1),
  durationSec: f().finite().positive(),
  fps: f().finite().positive().min(at).max(It),
  aspectRatio: Ds,
  estimatedBpm: f().finite().positive(),
  dominantPaletteHex: S(
    a().regex(
      $s,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: a().min(1),
  shots: S(Us)
}), Zs = p({
  breakdownId: a().min(1),
  targetBrandName: a().min(1),
  targetAssetIds: S(a().min(1)),
  targetVoiceProfileId: a().min(1),
  targetLufs: Ls,
  executionMode: Fs
}), ut = pi([f(), f(), f()]), Oa = p({
  lift: ut.default([0, 0, 0]),
  gamma: ut.default([1, 1, 1]),
  gain: ut.default([1, 1, 1]),
  exposure: f().min(-6).max(6).default(0),
  contrast: f().min(0).max(3).default(1),
  saturation: f().min(0).max(3).default(1),
  temperature: f().min(-100).max(100).default(0),
  tint: f().min(-100).max(100).default(0),
  highlights: f().min(-1).max(1).default(0),
  shadows: f().min(-1).max(1).default(0),
  lutIntensity: f().min(0).max(1).default(1)
}), Yo = Oa.parse({}), Pa = p({
  id: a().min(1),
  title: a().min(1),
  size: f().int().min(2).max(65),
  domainMin: ut.default([0, 0, 0]),
  domainMax: ut.default([1, 1, 1]),
  data: S(f().finite())
}).superRefine((e, t) => {
  const o = e.size * e.size * e.size * 3;
  e.data.length !== o && t.addIssue({
    code: V.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${o}), received ${e.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const r = e.domainMin[n], s = e.domainMax[n];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: V.custom,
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
const Vs = v([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Gs = p({
  x: f().finite(),
  y: f().finite()
}), Ze = p({
  id: a().min(1),
  label: a().min(1),
  position: Gs,
  enabled: y().default(!0)
}), Hs = Ze.extend({
  kind: M("input"),
  params: p({
    sourceSlot: a().min(1).default("primary")
  })
}), js = Ze.extend({
  kind: M("color_grade"),
  params: Oa
}), Ks = Ze.extend({
  kind: M("lut_3d"),
  params: p({
    lutId: a().min(1).nullable(),
    intensity: f().min(0).max(1).default(1)
  })
}), zs = Ze.extend({
  kind: M("transform"),
  params: p({
    translateX: f().finite().default(0),
    translateY: f().finite().default(0),
    scaleX: f().finite().default(1),
    scaleY: f().finite().default(1),
    rotationDeg: f().finite().default(0),
    opacity: f().min(0).max(1).default(1)
  })
}), qs = Ze.extend({
  kind: M("blend"),
  params: p({
    mode: Vs.default("normal"),
    opacity: f().min(0).max(1).default(1)
  })
}), Ws = Ze.extend({
  kind: M("blur"),
  params: p({
    radius: f().min(0).max(256).default(0),
    direction: v(["both", "horizontal", "vertical"]).default("both")
  })
}), Ys = Ze.extend({
  kind: M("output"),
  params: p({
    colorspace: v(["rec709", "srgb", "p3"]).default("rec709")
  })
}), Xs = be("kind", [
  Hs,
  js,
  Ks,
  zs,
  qs,
  Ws,
  Ys
]), Qs = p({
  id: a().min(1),
  fromNodeId: a().min(1),
  fromPort: a().min(1).default("out"),
  toNodeId: a().min(1),
  toPort: a().min(1).default("in")
}), Xo = p({
  id: a().min(1),
  name: a().min(1),
  nodes: S(Xs),
  edges: S(Qs)
});
function $a(e, t, o = 2) {
  const n = [], r = Math.max(1, o - 1);
  for (let s = 0; s < o; s++)
    for (let c = 0; c < o; c++)
      for (let i = 0; i < o; i++)
        n.push(i / r, c / r, s / r);
  return Pa.parse({
    id: e,
    title: t,
    size: o,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const xe = "1.0.0", ga = "1.0.0", oe = "ovs.bridge.v1";
v([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const ge = v(["human-workbench", "orca-plugin"]), ve = v(["propose_only", "commit"]), Qo = p({
  anchorKind: M("committed_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: ce
}), Jo = p({
  anchorKind: M("committed_range"),
  trackId: a().min(1),
  timelineRange: ce
}), en = p({
  anchorKind: M("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1)
});
be("anchorKind", [
  Qo,
  Jo,
  en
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
const Js = be("anchorKind", [
  Qo,
  Jo
]), co = p({
  bridgeProtocolVersion: M(ga),
  coreSchemaVersion: M(xe),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedProjectRevision: Z,
  targetAnchor: Js,
  candidateRef: en,
  reason: a().optional()
}), wa = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Ia(e) {
  return e === "mock" ? "comfyui" : e;
}
const tn = v([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), er = v(["Video", "Audio", "Subtitle"]), tr = v([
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
const Da = p({
  anchorKind: M("saved_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: ce
}), an = p({
  anchorKind: M("saved_range"),
  trackId: a().min(1),
  timelineRange: ce
}), on = p({
  anchorKind: M("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1),
  trackId: a().min(1).optional(),
  clipId: a().min(1).optional()
}), ar = be("anchorKind", [
  Da,
  an,
  on
]), or = p({
  entityKind: M("saved_clip"),
  clipId: a().min(1),
  trackId: a().min(1),
  name: a().min(1),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  sourceBatchId: a().min(1).nullable(),
  sourceTakeId: a().min(1).nullable(),
  model: wa.nullable(),
  modelName: a().min(1).nullable().optional(),
  gradePreset: tn,
  lutIntensity: f().min(0).max(1)
}), nr = p({
  id: a().min(1),
  trackId: a().min(1),
  coreTrackId: a().min(1),
  name: a().min(1),
  kind: er,
  clipIds: S(a().min(1)),
  clips: S(or)
}), nn = p({
  entityKind: M("candidate_take"),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1),
  providerId: yt,
  model: wa,
  modelName: a().min(1).optional(),
  prompt: a().min(1),
  status: tr,
  durationSec: f().finite().positive(),
  score: f().min(0).max(1),
  latencyMs: f().nonnegative(),
  seed: f().int(),
  previewSummary: a().min(1),
  promotedClipId: a().min(1).nullable(),
  assetUri: a().min(1).optional()
}), ir = p({
  batchId: a().min(1),
  prompt: a().min(1),
  status: a().min(1),
  mode: v(["core-linked", "standalone"]),
  createdAt: f().int().nonnegative(),
  models: S(wa),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  providers: S(yt),
  takes: S(nn)
}), sr = p({
  mode: v(["core-linked", "standalone"]),
  workbenchUrl: a().min(1),
  reachable: y(),
  lastCheckedAt: f().int().nonnegative(),
  note: a()
}), rr = p({
  schemaVersion: M(oe),
  coreSchemaVersion: M(xe),
  projectId: a().min(1),
  projectEpoch: a().min(1),
  projectName: a().min(1),
  fps: f().finite().positive(),
  revision: Z,
  activeGradePreset: tn,
  bridge: sr,
  playhead: Y,
  selectionAnchor: ar.nullable(),
  tracks: S(nr),
  batches: S(ir),
  activeTakes: j(a(), a().nullable()),
  updatedAt: f().int().nonnegative()
}), dr = be("anchorKind", [
  Da,
  an
]), sn = p({
  schemaVersion: M(oe),
  operation: v(["studio.promote_take", "ovs_promote_take"]),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedRevision: Z,
  targetAnchor: dr,
  candidateRef: on,
  reason: a().optional()
}), rn = p({
  schemaVersion: M(oe).optional(),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1).optional(),
  targetTrackId: a().min(1).optional(),
  expectedRevision: Z,
  expectedProjectId: a().min(1).optional(),
  clipName: a().min(1).optional(),
  actor: ge.optional(),
  applyMode: ve.optional(),
  reason: a().optional()
});
Se([
  sn,
  rn
]);
p({
  schemaVersion: M(oe),
  operation: v(["studio.update_grade", "ovs_update_grade"]),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedRevision: Z,
  targetAnchor: Da,
  graphId: a().min(1),
  nodeId: a().min(1),
  gradeParams: Oa.partial(),
  reason: a().optional()
});
const cr = p({
  schemaVersion: M(oe),
  operation: v(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedRevision: Z,
  assetReference: qo.optional(),
  lock: Wo,
  reason: a().optional()
}), lr = p({
  schemaVersion: M(oe),
  operation: v(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedRevision: Z,
  voiceProfile: Na,
  audioMixSpec: Ma.optional(),
  reason: a().optional()
}), mr = p({
  schemaVersion: M(oe),
  operation: v(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedRevision: Z,
  syncAnchor: jo,
  reason: a().optional()
});
p({
  schemaVersion: M(oe),
  operation: v([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: ge.optional(),
  projectId: a().min(1).optional(),
  capability: a().min(1).optional()
});
const ur = p({
  schemaVersion: M(oe),
  operation: v([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedRevision: Z,
  connectorId: a().min(1).optional(),
  capability: a().min(1),
  toolName: a().min(1).optional(),
  args: j(a(), fe()),
  reason: a().optional()
}), dn = p({
  schemaVersion: M(oe),
  operation: v(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: ge,
  applyMode: ve,
  projectId: a().min(1),
  expectedRevision: Z,
  patch: he,
  reason: a().optional()
}).strict(), cn = p({
  schemaVersion: M(oe),
  operation: v(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: ge,
  applyMode: ve.default("propose_only"),
  projectId: a().min(1),
  expectedRevision: Z,
  request: As,
  reason: a().optional()
}).strict();
Se([
  cr,
  lr,
  mr,
  ur,
  dn,
  cn
]);
function lo(e, t) {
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
function pr(e) {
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
function mo(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function ln(e) {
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
        (g) => !r.has(g.take.id) && g.take.batchId === s.id && (g.take.variantId === i.id || g.take.variantId === void 0 && g.take.id === i.id)
      ), l = d?.take.id ?? i.id;
      d && r.add(d.take.id);
      const m = d ? mo(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", h = d && d.take.status === "active" ? d.clip.id : null, u = nn.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Ia(i.providerId),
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
      status: mo(s.take.status),
      durationSec: ue(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: o, entries: n };
}
function fr(e) {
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
        timelineRange: F(o.timelineStart, o.sourceRange.duration)
      };
    }
  }
  return null;
}
function hr(e, t) {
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
function Pm(e) {
  const t = {};
  for (const g of e.tracks)
    if (g.kind !== "take-candidates")
      for (const _ of g.clips)
        t[_.id] = _.activeTakeId ?? null;
  const o = Date.parse(e.updatedAt), n = Number.isFinite(o) && o >= 0 ? Math.trunc(o) : 0, { coreToCompanion: r, companionTracks: s } = pr(e), { byBatch: c } = ln(e), i = e.selectedClipId ? e.tracks.flatMap((g) => g.clips).find((g) => g.id === e.selectedClipId) : void 0, { preset: d } = lo(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const g of e.generationBatches)
    for (const _ of g.variants)
      l.set(_.id, _.modelName);
  const m = s.map(
    ({ coreTrack: g, companionTrackId: _, companionKind: R }) => ({
      id: _,
      trackId: _,
      coreTrackId: g.id,
      name: g.name,
      kind: R,
      clipIds: g.clips.map((C) => C.id),
      clips: g.clips.map((C) => {
        const k = C.activeTakeId ? C.takes.find((x) => x.id === C.activeTakeId) : void 0, { preset: E, lutIntensity: I } = lo(
          e,
          C.nodeGraphId
        ), N = k ? Ia(k.providerId) : null, T = k ? (k.variantId ? l.get(k.variantId) : void 0) ?? k.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: C.id,
          trackId: _,
          name: C.name,
          startSec: ue(C.timelineStart),
          durationSec: ue(C.sourceRange.duration),
          sourceBatchId: k?.batchId ?? null,
          sourceTakeId: C.activeTakeId ?? null,
          model: N,
          modelName: T,
          gradePreset: E,
          lutIntensity: I
        };
      })
    })
  ), h = e.generationBatches.map((g) => {
    const _ = Date.parse(g.createdAt), R = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, C = Array.from(
      new Set(g.providers.map(Ia))
    );
    return {
      batchId: g.id,
      prompt: g.prompt,
      status: g.status,
      mode: "core-linked",
      createdAt: R,
      models: C,
      targetTrackId: g.targetTrackId ? r.get(g.targetTrackId) ?? g.targetTrackId : void 0,
      targetClipId: g.targetClipId,
      providers: g.providers,
      takes: c.get(g.id) ?? []
    };
  }), u = fr(e);
  return rr.parse({
    schemaVersion: oe,
    coreSchemaVersion: xe,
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
    selectionAnchor: hr(u, r),
    tracks: m,
    batches: h,
    activeTakes: t,
    updatedAt: n
  });
}
function uo(e, t) {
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
function po(e, t, o, n) {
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
function $m(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const o = e;
  if ("schemaVersion" in o && o.schemaVersion !== void 0 && o.schemaVersion !== oe)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const { entries: n } = ln(t);
  if ("targetAnchor" in o || "candidateRef" in o || "operation" in o) {
    const R = o.targetAnchor, C = typeof R == "object" && R !== null ? R.anchorKind : void 0;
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
    const E = sn.safeParse(e);
    if (!E.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: E.error.issues.map((b) => b.message).join("; ")
      };
    const I = E.data;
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
    const N = uo(t, I.targetAnchor.trackId);
    if (!N)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${I.targetAnchor.trackId}" not found`
      };
    if (N.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${N.id}" is a take-candidates track, not saved timeline content`
      };
    let T;
    if (I.targetAnchor.anchorKind === "saved_clip") {
      const b = I.targetAnchor.clipId, $ = N.clips.find((w) => w.id === b);
      if (!$)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${b}" not found on track "${N.id}"`
        };
      T = {
        anchorKind: "committed_clip",
        trackId: N.id,
        clipId: $.id,
        timelineRange: I.targetAnchor.timelineRange
      };
    } else
      T = {
        anchorKind: "committed_range",
        trackId: N.id,
        timelineRange: I.targetAnchor.timelineRange
      };
    const x = n.find(
      (b) => b.takeId === I.candidateRef.takeId && b.batchId === I.candidateRef.batchId && b.variantId === I.candidateRef.variantId
    ) ?? n.find(
      (b) => b.takeId === I.candidateRef.takeId && b.batchId === I.candidateRef.batchId
    ) ?? n.find((b) => b.takeId === I.candidateRef.takeId), P = po(
      x,
      I.candidateRef.batchId,
      I.candidateRef.variantId,
      I.candidateRef.takeId
    );
    return P.ok ? { ok: !0, proposal: co.parse({
      bridgeProtocolVersion: ga,
      coreSchemaVersion: xe,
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
  const s = rn.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((R) => R.message).join("; ")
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
  const l = uo(t, c.targetTrackId);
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
    (R) => R.takeId === c.takeId && R.batchId === c.batchId && R.variantId === c.variantId
  ) : void 0) ?? n.find((R) => R.takeId === c.takeId && R.batchId === c.batchId) ?? n.find((R) => R.takeId === c.takeId), h = po(
    m,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!h.ok)
    return h;
  const u = (c.clipName ? l.clips.find((R) => R.name === c.clipName) : void 0) ?? (h.entry.ownerClipId ? l.clips.find((R) => R.id === h.entry.ownerClipId) : void 0) ?? (h.entry.batchTargetClipId ? l.clips.find((R) => R.id === h.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((R) => R.id === t.selectedClipId) : void 0) ?? l.clips[0], g = u ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: u.id,
    timelineRange: F(
      u.timelineStart,
      u.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: F(
      t.playhead,
      O(
        Math.max(
          1,
          Ae(
            h.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: co.parse({
    bridgeProtocolVersion: ga,
    coreSchemaVersion: xe,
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
function gr(e, t, o, n, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== oe)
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
function wm(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const o = t;
  if (o.schemaVersion !== oe)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const n = dn.safeParse(t);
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
function Dm(e, t) {
  return gr(
    t,
    e,
    cn,
    "ovs_github_sync_action"
  );
}
const Ir = v([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), _r = v([
  "manual_only",
  "authorized_bot_auto"
]), Sr = v([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), br = p({
  trackId: a().min(1),
  clipId: a().min(1),
  paramGroup: Sr
}), mn = p({
  avSyncAndBeatScore: f().finite().min(0).max(100),
  assetConsistencyScore: f().finite().min(0).max(100),
  broadcastAudioScore: f().finite().min(0).max(100),
  narrativeIntegrityScore: f().finite().min(0).max(100),
  weightedTotal: f().finite().min(0).max(100),
  hardViolations: S(a().min(1))
}), vr = v([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), Vt = p({
  candidateId: a().min(1),
  origin: vr,
  authorBotIds: S(a().min(1)).min(1),
  hasDestructiveDelete: y(),
  hasNarrativeRewrite: y().optional(),
  score: mn,
  summaryZh: a().min(1),
  patchPayload: he
}), qt = p({
  mode: _r.default("manual_only"),
  allowedArbiterBotIds: S(a().min(1)).default([]),
  minOutcomeScore: f().finite().min(0).max(100).default(85),
  minLeadMargin: f().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: M(!0).default(!0),
  requireZeroHardViolations: M(!0).default(!0)
}), _a = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), kr = Se([
  M("human_manual"),
  a().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), un = p({
  auditId: a().min(1),
  conflictId: a().min(1),
  resolvedBy: kr,
  conflictingActors: S(a().min(1)),
  chosenCandidateId: a().min(1),
  scoreDeltaSummary: a().min(1),
  rationaleZh: a().min(1),
  preMergeSnapshotId: a().min(1),
  resolvedAtIso: a().min(1),
  appliedRevision: Z.optional(),
  policySnapshot: qt.optional()
}), pn = p({
  snapshotId: a().min(1),
  conflictId: a().min(1),
  auditId: a().min(1),
  capturedAtIso: a().min(1),
  baseRevision: Z,
  tracks: S(Zo),
  nodeGraphs: S(Xo),
  luts: S(Pa),
  audioMixSpec: Ma.optional(),
  voiceProfiles: S(Na).optional(),
  pendingBotPatches: S(he),
  rolledBackProposals: S(he)
}), yr = v([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Cr = p({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mergedAtIso: a().min(1),
  reasonCode: M("CASCADING_CONFLICT")
}), Je = p({
  conflictId: a().min(1),
  domains: S(Ir).min(1),
  baseRevision: Z,
  status: yr,
  touchedKeys: S(br),
  sourcePatches: S(he).min(1),
  candidates: S(Vt).min(1),
  recommendedCandidateId: a().min(1).nullable(),
  leadMargin: f().finite(),
  rationaleZh: a().min(1),
  failingQcItemsZh: S(a().min(1)).optional(),
  cascadingConflict: y().optional(),
  cascadingEvents: S(Cr).optional(),
  createdAtIso: a().min(1),
  updatedAtIso: a().min(1),
  resolvedAuditId: a().min(1).optional()
}), Ar = new Uint32Array([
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
function et(e) {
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
function _e(e, t) {
  return e >>> t | e << 32 - t;
}
function Lt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), o = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, o, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, m = 1359893119, h = 2600822924, u = 528734635, g = 1541459225;
  const _ = new Uint32Array(64);
  for (let E = 0; E < n; E += 64) {
    for (let w = 0; w < 16; w += 1)
      _[w] = s.getUint32(E + w * 4, !1);
    for (let w = 16; w < 64; w += 1) {
      const X = _e(_[w - 15], 7) ^ _e(_[w - 15], 18) ^ _[w - 15] >>> 3, U = _e(_[w - 2], 17) ^ _e(_[w - 2], 19) ^ _[w - 2] >>> 10;
      _[w] = _[w - 16] + X + _[w - 7] + U >>> 0;
    }
    let I = c, N = i, T = d, x = l, P = m, A = h, b = u, $ = g;
    for (let w = 0; w < 64; w += 1) {
      const X = _e(P, 6) ^ _e(P, 11) ^ _e(P, 25), U = P & A ^ ~P & b, L = $ + X + U + Ar[w] + _[w] >>> 0, B = _e(I, 2) ^ _e(I, 13) ^ _e(I, 22), Ie = I & N ^ I & T ^ N & T, Te = B + Ie >>> 0;
      $ = b, b = A, A = P, P = x + L >>> 0, x = T, T = N, N = I, I = L + Te >>> 0;
    }
    c = c + I >>> 0, i = i + N >>> 0, d = d + T >>> 0, l = l + x >>> 0, m = m + P >>> 0, h = h + A >>> 0, u = u + b >>> 0, g = g + $ >>> 0;
  }
  const R = new Uint8Array(32), C = new DataView(R.buffer), k = [c, i, d, l, m, h, u, g];
  for (let E = 0; E < 8; E += 1)
    C.setUint32(E * 4, k[E], !1);
  return R;
}
function fn(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 1)
    t += e[o].toString(16).padStart(2, "0");
  return t;
}
function re(e) {
  return fn(Lt(et(e)));
}
function Tr(e, t) {
  let n = et(e);
  n.length > 64 && (n = Lt(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let h = 0; h < 64; h += 1)
    s[h] = r[h] ^ 54, c[h] = r[h] ^ 92;
  const i = et(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = Lt(d), m = new Uint8Array(64 + l.length);
  return m.set(c, 0), m.set(l, 64), fn(Lt(m));
}
function Gt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : Gt(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${Gt(t[n])}`).join(",")}}`;
}
const Lm = 0.5, La = v([
  "image",
  "video",
  "3d",
  "audio",
  "upscale",
  "relight",
  "segmentation",
  "any"
]), hn = v([
  "live_provider_catalog",
  "local_runtime_introspection",
  "offline_featured_hint"
]), Rr = v([
  "ok",
  "invalid_key",
  "network_error",
  "missing_key"
]), Fm = p({
  ok: y(),
  status: Rr,
  messageZh: a(),
  checkedAtIso: a().optional()
}).strict(), Er = p({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  displayName: a().trim().min(1).max(160),
  modality: La,
  category: a().trim().min(1).max(80).optional(),
  description: a(),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  source: hn
}).strict(), Um = p({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  inputJsonSchema: j(a(), fe()),
  outputJsonSchema: j(a(), fe()).optional(),
  requiredFields: S(a()),
  localFileFields: S(a()),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  pricingUnknown: y()
}).strict(), Bm = p({
  providerId: a().trim().min(1).max(64).optional(),
  q: a().trim().max(256).optional(),
  modality: La.optional(),
  category: a().trim().max(80).optional(),
  limit: f().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional()
}).strict(), Zm = p({
  models: S(Er),
  nextCursor: a().nullable(),
  hasMore: y(),
  source: hn,
  notice: a().optional()
}).strict(), xr = v(["image", "video", "3d_glb", "audio"]), Vm = p({
  kind: xr,
  localPath: a().min(1),
  mimeType: a().min(1),
  sizeBytes: f().int().nonnegative(),
  sha256: a().regex(/^[0-9a-f]{64}$/),
  sourceUrl: a().optional()
}).strict(), Gm = p({
  path: a(),
  message: a(),
  hint: a()
}).strict(), Nr = p({
  providerId: a().min(1),
  modelId: a().min(1),
  modality: La,
  projectId: a().min(1),
  inputSha256: a().regex(/^[0-9a-f]{64}$/),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: a().nullable(),
  pricingUnknown: y(),
  estimatedCostUsd: f().finite().nonnegative().nullable(),
  recommendedCeilingUsd: f().finite().positive(),
  reasonCode: v(["PRICING_UNKNOWN_CONFIRMATION", "EXTERNAL_PAID_CONFIRMATION"]),
  questionZh: a().min(1),
  contextSummaryZh: a().min(1)
}).strict(), aa = Object.freeze({
  SEARCH_PROVIDER_MODELS: "ovs_search_provider_models",
  GET_PROVIDER_MODEL_SCHEMA: "ovs_get_provider_model_schema",
  INVOKE_PROVIDER_MODEL: "ovs_invoke_provider_model"
}), Hm = Object.freeze([
  Object.freeze({
    name: aa.SEARCH_PROVIDER_MODELS,
    description: "Dynamically searches live AI media provider catalogs (fal.ai full open catalog, local ComfyUI /object_info nodes, or offline featured hints) by keyword/modality without static allowlist blocking.",
    readOnly: !0
  }),
  Object.freeze({
    name: aa.GET_PROVIDER_MODEL_SCHEMA,
    description: "ALWAYS call this ($0.00, 15m cached) BEFORE invoking any unfamiliar modelId to inspect its live OpenAPI 3.0 / node inputJsonSchema, requiredFields, localFileFields, and real-time unit pricing.",
    readOnly: !0
  }),
  Object.freeze({
    name: aa.INVOKE_PROVIDER_MODEL,
    description: "Invokes a media provider model after $0.00 JSON Schema preflight, budget cap check, SHA-256 cache reuse, and bound single-use approvalToken verification (supports dryRunQuoteOnly: true).",
    readOnly: !1
  })
]), st = v([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), Mr = v([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), Or = v([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), Pr = v([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), $r = p({
  optionId: a().min(1),
  labelZh: a().min(1),
  recommended: y().optional(),
  actionType: Pr,
  payload: j(a(), fe()).optional()
}), ie = p({
  decisionId: a().min(1),
  triggerKind: Or,
  pausedNodeId: a().min(1),
  contextSummaryZh: a().min(1),
  questionZh: a().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: S($r).min(1),
  allowFreeformReply: y(),
  orcaNativeNeedsYouSync: y(),
  planId: a().min(1).optional(),
  conflictId: a().min(1).optional(),
  providerBudgetRequest: Nr.optional(),
  createdAtIso: a().min(1).optional()
}), wr = v(["daily", "weekly", "monthly"]), Dr = p({
  runCostCapUsd: f().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: f().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: f().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: wr.default("monthly"),
  maxRetriesPerStep: f().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: M(!0).default(!0)
}).strict(), Ne = Dr.superRefine(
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
), At = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), Lr = v([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Ee = p({
  stepId: a().min(1),
  labelZh: a().min(1),
  targetClipIds: S(a().min(1)),
  routeTier: Mr,
  providerId: a().min(1),
  cacheHit: y(),
  inputFingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: f().finite().min(0),
  estimatedDurationSec: f().finite().min(0),
  reversible: y(),
  enabledByUser: y(),
  priceUnknown: y().optional(),
  offlineUnavailable: y().optional(),
  unitPriceLabelZh: a().min(1).optional(),
  assetLockIds: S(a().min(1)).optional(),
  seedAnchor: f().int().optional()
}), pt = p({
  planId: a().min(1),
  projectPath: a().min(1),
  baseRevision: Z,
  permissionMode: st,
  steps: S(Ee),
  totalEstimatedCostUsd: f().finite().min(0),
  savedByCacheAndLocalUsd: f().finite().min(0),
  projectSpentSoFarUsd: f().finite().min(0),
  requiresManualApproval: y(),
  pauseReason: Lr.optional()
}), gn = v([
  "human_manual",
  "auto_within_budget_cap"
]), In = p({
  entryId: a().min(1),
  planId: a().min(1),
  stepId: a().min(1),
  providerId: a().min(1),
  estimatedCostUsd: f().finite().min(0),
  actualCostUsd: f().finite().min(0).nullable(),
  approvedBy: gn,
  createdAtIso: a().min(1)
}), _n = p({
  stepId: a().min(1),
  targetClipIds: S(a().min(1)),
  fingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: a().min(1),
  outputUri: a().min(1),
  assetLockIds: S(a().min(1)),
  seedAnchor: f().int().nullable(),
  savedBaselineCostUsd: f().finite().min(0),
  cachedAtIso: a().min(1)
}), Sn = p({
  tokenId: a().min(1),
  planId: a().min(1),
  projectId: a().min(1),
  baseRevision: Z,
  approvedStepIds: S(a().min(1)),
  approvedStepLimits: j(a().min(1), f().finite().min(0)),
  maxApprovedCostUsd: f().finite().min(0),
  approvedBy: gn,
  issuedAtIso: a().min(1),
  expiresAt: a().min(1),
  signature: a().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), Fr = 900 * 1e3, Ur = 5e3, Br = 1e-12;
function Zr() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (o) => o.toString(16).padStart(2, "0")).join("");
  }
  return re(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const Vr = Zr();
let fo = 0;
const qe = /* @__PURE__ */ new Map();
function bn(e) {
  return Tr(
    Vr,
    Gt(e)
  );
}
function Gr(e) {
  if (qe.size >= Ur) {
    const t = qe.keys().next().value;
    t !== void 0 && qe.delete(t);
  }
  qe.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function Hr(e, t) {
  if (!e) return;
  const o = qe.get(e);
  if (o)
    for (const [n, r] of o.activeRetryLeases.entries())
      r === t && o.activeRetryLeases.delete(n);
}
function Sa(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Sa(t);
  else
    for (const t of Object.keys(e))
      Sa(e[t]);
  return e;
}
function Le(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Fe(e, t = "usd") {
  if (!Le(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function K(e, t = "usd") {
  const o = Fe(e, t);
  return Number(o.toFixed(6));
}
function se(e, t) {
  return !Le(e) || !Le(t) ? !0 : e > t + Br;
}
function jr(e) {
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
  return re(Gt(n));
}
function St(e) {
  const t = Fe(e, "usd");
  return Math.round(t * 100) / 100;
}
function Ht(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const o of e) {
    const n = o.actualCostUsd ?? o.estimatedCostUsd;
    t += Fe(n, `costLedger[${o.entryId}]`);
  }
  return K(t, "projectSpentUsd");
}
const Kr = v([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), vn = p({
  stepId: a().min(1),
  kind: Kr,
  labelZh: a().min(1),
  targetClipIds: S(a().min(1)).default([]),
  prompt: a().default(""),
  assetLockIds: S(a().min(1)).default([]),
  seedAnchor: f().int().nullable().optional(),
  clipDurationSec: f().finite().min(0).default(5),
  upstreamAudioHash: a().optional(),
  params: j(a(), fe()).optional(),
  externalProviderId: a().min(1).optional(),
  externalUnitPriceUsd: f().finite().min(0).nullable().optional(),
  externalHealthy: y().optional(),
  baselinePaidCostUsd: f().finite().min(0).optional(),
  estimatedDurationSec: f().finite().min(0).optional(),
  reversible: y().optional(),
  enabledByUser: y().optional()
}), zr = p({
  planId: a().min(1).optional(),
  projectPath: a().min(1).default("project.ovs.json"),
  steps: S(vn).min(1),
  offlineMode: y().optional(),
  permissionMode: st.optional(),
  budgetGuard: Ne.optional(),
  pausedNodeId: a().min(1).optional(),
  orcaNativeNeedsYouSync: y().optional(),
  timestampIso: a().min(1).optional()
}), qr = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function Ft(e, t = {}) {
  const o = t.budgetGuard ?? At, n = t.pausedNodeId ?? e.steps.find((g) => g.routeTier === "external_paid_hero" || !g.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((g) => g.priceUnknown), s = e.steps.some((g) => g.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return ie.parse({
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
    const g = St(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = St(
      Math.max(o.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return ie.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: n,
      contextSummaryZh: `本次预估 $${e.totalEstimatedCostUsd.toFixed(2)}（项目累计 $${g.toFixed(2)}）超出上限（单次 $${o.runCostCapUsd.toFixed(2)} / 项目 $${o.projectCostCapUsd.toFixed(2)}），已自动切回“生成前先询问”并保留已完成步骤。`,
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
  return ie.parse({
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
function Wr(e, t) {
  const o = Date.now(), n = zr.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = Ne.parse(
    n.budgetGuard ?? e.budgetGuard ?? At
  ), c = Ht(e.costLedger), i = K(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const b of d)
    l.set(b.fingerprintSha256, b);
  const m = Date.now(), h = [];
  let u = 0, g = 0;
  for (const b of n.steps) {
    const $ = jr({
      normalizedPrompt: b.prompt,
      assetLockIds: b.assetLockIds,
      seedAnchor: b.seedAnchor ?? null,
      clipDurationSec: b.clipDurationSec,
      upstreamAudioHash: b.upstreamAudioHash,
      params: b.params
    }), w = l.get($), X = b.reversible ?? b.kind !== "destructive_edit", U = b.enabledByUser ?? !0, L = b.estimatedDurationSec ?? Math.max(1, b.clipDurationSec * 0.6);
    if (w && b.kind !== "destructive_edit") {
      const rt = w.savedBaselineCostUsd > 0 ? w.savedBaselineCostUsd : b.baselinePaidCostUsd ?? b.externalUnitPriceUsd ?? 0.35;
      g += rt, h.push(
        Ee.parse({
          stepId: b.stepId,
          labelZh: b.labelZh,
          targetClipIds: b.targetClipIds.length > 0 ? b.targetClipIds : w.targetClipIds,
          routeTier: "cached_reuse",
          providerId: w.providerId,
          cacheHit: !0,
          inputFingerprintSha256: $,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: U,
          assetLockIds: b.assetLockIds.length > 0 ? b.assetLockIds : w.assetLockIds,
          ...b.seedAnchor !== void 0 && b.seedAnchor !== null ? { seedAnchor: b.seedAnchor } : w.seedAnchor !== null ? { seedAnchor: w.seedAnchor } : {}
        })
      );
      continue;
    }
    if (qr.has(b.kind)) {
      const rt = b.baselinePaidCostUsd ?? 0.15;
      g += rt, h.push(
        Ee.parse({
          stepId: b.stepId,
          labelZh: b.labelZh,
          targetClipIds: b.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: $,
          estimatedCostUsd: 0,
          estimatedDurationSec: L,
          reversible: X,
          enabledByUser: U,
          ...b.assetLockIds.length > 0 ? { assetLockIds: b.assetLockIds } : {},
          ...b.seedAnchor !== void 0 && b.seedAnchor !== null ? { seedAnchor: b.seedAnchor } : {}
        })
      );
      continue;
    }
    if (b.kind === "destructive_edit") {
      h.push(
        Ee.parse({
          stepId: b.stepId,
          labelZh: b.labelZh,
          targetClipIds: b.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: $,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: U
        })
      );
      continue;
    }
    const B = b.externalProviderId ?? "mcp.external.hero-video", Ie = !!n.offlineMode || b.externalHealthy === !1, Te = !Ie && (b.externalUnitPriceUsd === void 0 || b.externalUnitPriceUsd === null), Pe = Ie || Te ? 0 : K(b.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    U && !Ie && (u = K(
      u + Pe,
      "totalEstimatedCostUsd"
    )), h.push(
      Ee.parse({
        stepId: b.stepId,
        labelZh: b.labelZh,
        targetClipIds: b.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: B,
        cacheHit: !1,
        inputFingerprintSha256: $,
        estimatedCostUsd: Pe,
        estimatedDurationSec: L,
        reversible: X,
        enabledByUser: U,
        ...Te ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...Ie ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...b.assetLockIds.length > 0 ? { assetLockIds: b.assetLockIds } : {},
        ...b.seedAnchor !== void 0 && b.seedAnchor !== null ? { seedAnchor: b.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - m;
  u = K(
    u,
    "totalEstimatedCostUsd"
  ), g = St(g);
  const R = h.some((b) => b.enabledByUser && !b.reversible), C = h.some(
    (b) => b.enabledByUser && !!b.priceUnknown
  ), k = h.some(
    (b) => b.enabledByUser && !!b.offlineUnavailable
  ), E = h.some(
    (b) => b.enabledByUser && b.routeTier === "external_paid_hero"
  ), I = se(u, s.runCostCapUsd) || se(
    c + u,
    s.projectCostCapUsd
  ) || se(
    i + u,
    s.cycleCostCapUsd
  );
  let N = !1, T;
  R ? (N = !0, T = "DESTRUCTIVE_STEP") : I ? (N = !0, T = "BUDGET_CAP_EXCEEDED") : C || k ? (N = !0, T = "ASK_MODE_DEFAULT") : !E && u === 0 ? (N = !1, T = void 0) : r === "ask_before_generating" ? (N = !0, T = "ASK_MODE_DEFAULT") : (N = !1, T = void 0);
  const x = n.planId ?? `plan_${re(`${e.id}:${e.revision}:${h.map((b) => b.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, P = pt.parse({
    planId: x,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: h,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: g,
    projectSpentSoFarUsd: c,
    requiresManualApproval: N,
    ...T ? { pauseReason: T } : {}
  }), A = N ? Ft(P, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: P,
    needsMeCard: A,
    elapsedMs: Date.now() - o,
    fingerprintDiffMs: _
  };
}
const Yr = p({
  plan: pt,
  action: v(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: j(
    a().min(1),
    p({
      enabledByUser: y().optional(),
      downgradeToLocal: y().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: f().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  replanSteps: S(vn).optional(),
  tokenTtlMs: f().int().min(1).max(36e5).optional(),
  timestampIso: a().min(1).optional()
});
function jm(e, t) {
  const o = Yr.parse(t), n = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (o.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== o.plan.baseRevision) {
    let b, $;
    if (o.replanSteps && o.replanSteps.length > 0) {
      const w = Wr(e, {
        projectPath: o.plan.projectPath,
        steps: o.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      b = w.proposal, $ = w.needsMeCard ?? Ft(b, { createdAtIso: n });
    } else
      b = pt.parse({
        ...o.plan,
        planId: `${o.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: Ht(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), $ = Ft(b, {
        createdAtIso: n
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${o.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: b,
      needsMeCard: $
    };
  }
  const r = Ne.parse(
    e.budgetGuard ?? At
  );
  let s;
  if (o.action === "raise_cap") {
    const b = o.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, o.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, $ = o.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      b,
      Math.ceil((o.plan.projectSpentSoFarUsd + b) * 100) / 100
    ), w = o.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      $,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, o.plan.projectSpentSoFarUsd) + b) * 100
      ) / 100
    );
    s = Ne.parse({
      ...r,
      runCostCapUsd: b,
      projectCostCapUsd: $,
      cycleCostCapUsd: w,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = o.plan.steps.map((b) => {
    const $ = o.stepOverrides?.[b.stepId], w = o.action === "downgrade_local" || !!$?.downgradeToLocal, X = $?.enabledByUser ?? b.enabledByUser, U = Fe(
      b.estimatedCostUsd,
      `step[${b.stepId}].estimatedCostUsd`
    );
    return w && b.routeTier === "external_paid_hero" ? (d += U, Ee.parse({
      ...b,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: X
    })) : (X && b.routeTier === "external_paid_hero" && (i = K(i + U, "totalCost")), Ee.parse({
      ...b,
      estimatedCostUsd: K(U, "stepEstimated"),
      enabledByUser: X
    }));
  });
  if (l.some((b) => b.enabledByUser && b.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = Ht(e.costLedger), h = K(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = K(
    m + i,
    "projectedTotal"
  ), g = K(
    h + i,
    "projectedCycleTotal"
  );
  if (se(i, c.runCostCapUsd) || se(u, c.projectCostCapUsd) || se(g, c.cycleCostCapUsd)) {
    const b = pt.parse({
      ...o.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: St(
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
      needsMeCard: Ft(b, {
        budgetGuard: c,
        createdAtIso: n
      })
    };
  }
  const _ = pt.parse({
    ...o.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: St(
      o.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), R = _.steps.filter((b) => b.enabledByUser), C = R.map((b) => b.stepId), k = {};
  for (const b of R)
    k[b.stepId] = b.routeTier === "external_paid_hero" ? b.estimatedCostUsd : 0;
  fo += 1;
  const E = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), I = o.tokenTtlMs ?? Fr, N = new Date(E + I).toISOString(), x = {
    tokenId: `apv_${re(`${e.id}:${_.planId}:${_.baseRevision}:${C.join(",")}:${n}:${fo}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: C,
    approvedStepLimits: k,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: N
  }, P = bn(x), A = Sa(
    Sn.parse({
      ...x,
      signature: P
    })
  );
  return Gr(A), {
    ok: !0,
    approvedPlan: _,
    approvalToken: A,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function Et(e, t, o, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${o}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: ie.parse({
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
function Xr(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const o = Sn.safeParse(e);
  if (!o.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = o.data, r = qe.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = n, i = bn(c);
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
  if (m === void 0 || se(t.stepEstimatedCostUsd, m))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(m ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (se(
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
function Qr(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), o = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = Ne.safeParse(e.budgetGuard);
  if (!r.success)
    return Et(
      o,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = Ee.safeParse(e.step);
  if (!c.success)
    return Et(
      o,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!Le(e.runSpentSoFarUsd) || !Le(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Le(e.cycleSpentSoFarUsd))
    return Et(
      o,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return Et(
      o,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const d = st.safeParse(
    e.permissionMode
  ), l = d.success ? d.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const m = Xr(e.approvalToken, {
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
      needsMeCard: ie.parse({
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
      needsMeCard: ie.parse({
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
      needsMeCard: ie.parse({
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
  if (se(h, s.runCostCapUsd) || se(u, s.projectCostCapUsd) || se(_, s.cycleCostCapUsd)) {
    const R = Math.ceil(
      Math.max(s.runCostCapUsd + 1, h + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${h.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: ie.parse({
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
async function Km(e, t, o) {
  const n = o.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = Ne.parse(
    e.budgetGuard ?? At
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = Ht(e.costLedger), i = K(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], m = [], h = [];
  let u = 0;
  const g = `lease_${re(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), d.push(_.stepId);
        continue;
      }
      let R = 0;
      for (; ; ) {
        const C = Qr({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: u,
          projectSpentSoFarUsd: c,
          cycleSpentSoFarUsd: i,
          stepRetryCount: R,
          approvalToken: o.approvalToken,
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
            totalRunSpentUsd: K(u, "totalRunSpentUsd")
          };
        const k = await o.executeStep(_, R);
        if (k.ok) {
          const E = n(), I = k.actualCostUsd !== void 0 ? k.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Le(I))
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
              needsMeCard: ie.parse({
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
                createdAtIso: E
              }),
              totalRunSpentUsd: K(u, "totalRunSpentUsd")
            };
          const N = _.routeTier === "external_paid_hero" ? K(I, "actualCostUsd") : 0, T = K(
            u + N,
            "runSpentUsd"
          ), x = K(
            c + T,
            "projectSpentUsd"
          );
          m.push(
            In.parse({
              entryId: `led_${re(`${t.planId}:${_.stepId}:${E}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: N,
              approvedBy: C.approvedBy,
              createdAtIso: E
            })
          ), h.push(
            _n.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: k.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: N > 0 ? N : 0.35,
              cachedAtIso: E
            })
          ), d.push(_.stepId), u = T;
          const P = K(
            i + u,
            "cycleSpentUsd"
          );
          if (se(u, r.runCostCapUsd) || se(x, r.projectCostCapUsd) || se(P, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const A = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${N.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${x.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: h,
              nextPermissionMode: s,
              needsMeCard: ie.parse({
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
                planId: t.planId,
                createdAtIso: E
              }),
              totalRunSpentUsd: u
            };
          }
          break;
        }
        if (R += 1, _.routeTier !== "external_paid_hero" && R > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const E = n();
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
            needsMeCard: ie.parse({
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
              createdAtIso: E
            }),
            totalRunSpentUsd: K(u, "totalRunSpentUsd")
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
      totalRunSpentUsd: K(u, "totalRunSpentUsd")
    };
  } finally {
    Hr(
      o.approvalToken?.tokenId,
      g
    );
  }
}
function Jr(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function oa(e, t, o, n) {
  const r = Fe(t, `${e}.capUsd`), s = Fe(o, `${e}.spentUsd`), c = Fe(n, `${e}.reservedUsd`), i = K(
    s + c,
    `${e}.effectiveUsedUsd`
  ), d = K(
    Math.max(0, r - i),
    `${e}.remainingUsd`
  ), l = r > 0 ? i / r : 1;
  return Object.freeze({
    tier: e,
    capUsd: r,
    spentUsd: s,
    reservedUsd: c,
    effectiveUsedUsd: i,
    remainingUsd: d,
    ratio: l,
    tone: Jr(l)
  });
}
function zm(e) {
  const t = Ne.parse(
    e.budgetGuard ?? At
  ), o = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: oa("run", t.runCostCapUsd, o, s),
    project: oa(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: oa("cycle", t.cycleCostCapUsd, r, s)
  });
}
const ed = p({
  schemaVersion: v(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: y().default(!0),
  includeMarkers: y().default(!0),
  prettyPrint: y().default(!0)
}), td = p({
  version: v(["1.10", "1.11"]).default("1.10"),
  targetApp: v(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: v(["relative", "absolute"]).default("relative"),
  includeSubtitles: y().default(!0)
}), ad = p({
  container: v(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: v(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: v(["aac", "pcm_s16le"]).default("aac"),
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive(),
  bitrateKbps: f().int().positive().default(18e3),
  pixelFormat: v(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: a().min(1)
}), od = v(["otio", "fcpxml", "local-render"]), nd = p({
  id: a().min(1),
  projectId: a().min(1),
  projectRevision: Z,
  format: od,
  range: ce.optional(),
  otio: ed.optional(),
  fcpxml: td.optional(),
  localRender: ad.optional(),
  createdAt: a().min(1)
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
}), J = f().finite().int().nonnegative(), Me = f().finite().int().positive(), id = v(["select", "blade"]), sd = v([
  "video",
  "take",
  "audio",
  "subtitle"
]);
p({
  activeTool: id,
  snappingEnabled: y(),
  snapTolerancePx: f().finite().positive(),
  zoomPxPerSec: f().finite().positive(),
  playheadFrame: J,
  selectedClipIds: S(a().min(1)),
  hoveredBladeFrame: J.nullable(),
  activeSnapGuideFrame: J.nullable(),
  inlineEditingSubtitleId: a().min(1).nullable()
}).strict();
const rd = p({
  op: M("split_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  atFrame: J
}).strict(), dd = p({
  op: M("move_clip"),
  clipId: a().min(1),
  targetTrackId: a().min(1),
  newStartFrame: J
}).strict(), cd = p({
  op: M("trim_clip"),
  clipId: a().min(1),
  edge: v(["in", "out"]),
  newFrame: J
}).strict(), ld = p({
  op: M("ripple_delete_clip"),
  trackId: a().min(1),
  clipId: a().min(1)
}).strict(), md = p({
  op: M("insert_clip"),
  trackId: a().min(1),
  mediaAssetId: a().min(1),
  atFrame: J,
  durationFrames: Me,
  mode: v(["insert", "append"])
}).strict(), ud = p({
  op: M("close_gaps"),
  trackId: a().min(1)
}).strict(), pd = p({
  op: M("snap_to_beats"),
  trackId: a().min(1),
  clipIds: S(a().min(1)).optional(),
  beatKind: v(["downbeat", "all"]).optional()
}).strict(), fd = p({
  op: M("upsert_subtitle_cue"),
  cueId: a().min(1).optional(),
  startFrame: J,
  endFrame: Me,
  text: a().trim().min(1)
}).strict(), hd = p({
  op: M("toggle_track"),
  trackId: a().min(1),
  flag: v(["solo", "mute", "locked"]),
  value: y()
}).strict(), gd = be("op", [
  rd,
  dd,
  cd,
  ld,
  md,
  ud,
  pd,
  fd,
  hd
]), kn = gd.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: V.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Id = p({
  clipId: a().min(1),
  label: a().min(1),
  mediaAssetId: a().min(1),
  startFrame: J,
  endFrame: Me,
  sourceInFrame: J,
  sourceOutFrame: Me
}).strict(), _d = p({
  trackId: a().min(1),
  kind: sd,
  name: a().min(1),
  solo: y(),
  mute: y(),
  locked: y(),
  clips: S(Id)
}).strict(), Sd = p({
  cueId: a().min(1),
  startFrame: J,
  endFrame: Me,
  text: a().min(1)
}).strict(), bd = p({
  frame: J,
  kind: v(["downbeat", "beat"]),
  strength: f().finite().min(0).max(1)
}).strict(), vd = p({
  mediaAssetId: a().min(1),
  label: a().min(1),
  kind: v(["video", "image", "audio"]),
  durationFrames: Me
}).strict(), kd = p({
  trackId: a().min(1),
  startFrame: J,
  endFrame: Me
}).strict(), yd = p({
  projectPath: a().min(1).nullable(),
  revision: Z,
  fps: f().finite().positive(),
  durationFrames: Me,
  playheadFrame: J,
  selectedClipIds: S(a().min(1)),
  tracks: S(_d),
  subtitles: S(Sd),
  beatMarkers: S(bd),
  availableMedia: S(vd),
  gapsDetected: S(kd)
}).strict();
p({
  projectPath: a().min(1).nullable().optional()
}).strict();
const Cd = p({
  projectPath: a().min(1).optional(),
  expectedRevision: Z,
  botId: a().min(1),
  role: zt,
  mode: M("propose_only"),
  targetAnchor: Ct,
  actionBubbleZh: a().trim().min(1),
  operations: S(kn).min(1),
  nowIso: a().min(1).optional()
}).strict(), Ad = p({
  valid: y(),
  gapCount: J,
  overlapCount: J,
  outOfBoundsCount: J
}).strict(), yn = p({
  proposalId: a().min(1),
  expectedRevision: Z,
  botId: a().min(1),
  role: zt,
  mode: M("propose_only"),
  targetAnchor: Ct,
  actionBubbleZh: a().min(1),
  operations: S(kn).min(1),
  requiresNeedsMe: y(),
  needsMeDecisionId: a().min(1).optional(),
  appliedToMainTrack: M(!1),
  selfQc: Ad,
  createdAtIso: a().min(1)
}).strict(), Cn = v([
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
const Fa = v(["image", "video", "audio", "3d"]), An = v(["single", "multi_model"]), Tn = v([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), Rn = v([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
p({
  providerId: Cn,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Tn,
  encryptedBlobBase64: a().min(1),
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: Rn
}).strict();
p({
  providerId: Cn,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Tn,
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: Rn
}).strict();
const En = v([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), Td = /^[a-z0-9-]+\/[a-z0-9._/-]+$/, ho = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Rd(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || ho.has(e) || !Td.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const o of t)
    if (o.length === 0 || o === "." || o === ".." || o.startsWith(".") || o.endsWith(".") || ho.has(o))
      return !1;
  return !0;
}
const Ue = a().refine(
  Rd,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), Ua = v([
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
]), Ed = p({
  q: a().trim().max(256).optional(),
  modality: Fa.optional(),
  category: Ua.optional(),
  limit: f().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  includePricing: y().optional()
}).strict(), xn = v(["fal_platform_api", "offline_preset_catalog"]), xd = p({
  endpointId: Ue,
  displayName: a().trim().min(1).max(120),
  category: Ua,
  modality: Fa,
  description: a(),
  status: a(),
  tags: S(a()),
  thumbnailUrl: a().url().optional(),
  modelUrl: a().url().optional(),
  licenseType: a().optional(),
  kind: a().optional(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  source: xn
}).strict();
p({
  models: S(xd),
  nextCursor: a().nullable(),
  hasMore: y(),
  source: xn,
  pricingAvailable: y(),
  notice: a().optional()
}).strict();
const Wt = p({
  modelId: Ue,
  displayName: a().trim().min(1).max(120),
  modality: Fa,
  category: Ua.optional(),
  isCustomEndpoint: y(),
  supportsImageToVideo: y(),
  estimatedUnitCostUsd: f().finite().min(0).max(100).nullable(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  typicalLatencySec: f().finite().positive().max(600),
  strengthTags: S(En).min(1)
}).strict(), Ba = p({
  localMotionGraphicAlwaysOn: M(!0).default(!0),
  preferMotionGraphicForGraphics: y().default(!0),
  allowAllProviderModels: y().default(!0),
  pinnedFavoriteModelIds: S(Ue).default([]),
  blockedModelIds: S(Ue).default([]),
  enabledModelIds: S(Ue).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: S(Wt).default([]),
  defaultDispatchMode: An.default("single"),
  maxConcurrentCompareModels: f().int().min(1).max(3).default(2)
}).strict(), Nn = v([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), Nd = v([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), $e = p({
  shotId: a().min(1),
  shotSemanticClass: Nn,
  chosenChannel: Nd,
  selectedModelIds: S(Ue),
  estimatedCostUsd: f().finite().min(0),
  pricingUnknown: M(!0).optional(),
  rationaleZh: a().min(1)
}).strict(), Md = v([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
p({
  jobId: a().min(1),
  endpointId: Ue,
  requestId: a().min(1),
  status: Md,
  queuePosition: f().int().min(0).optional(),
  statusUrl: a().min(1),
  responseUrl: a().min(1),
  cancelUrl: a().min(1),
  downloadedLocalPath: a().min(1).optional()
}).strict();
const Za = "alibaba/happy-wan/", Va = v([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), Od = v(["480p", "720p", "1080p"]), qm = v(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), Mn = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), On = "1080p", ba = 5, Pd = 45;
function Ga(e) {
  return e.startsWith(Za);
}
function Ha(e) {
  if (!Ga(e)) return;
  const t = e.slice(Za.length).replace(/^prime\//, ""), o = Va.safeParse(t);
  return o.success ? o.data : void 0;
}
function $d(e) {
  return Math.min(Pd, Math.max(2, e));
}
const wd = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, Yt = Object.freeze(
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
    ...Va.options.map((e) => ({
      modelId: `${Za}${e}`,
      displayName: `HappyWan 4.0 · ${wd[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: ba * Mn[On],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      Wt.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
);
function Dd(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const o = t?.trim().toLowerCase();
  return o === "generation" || o === "video" || o === "image" || o === "second" ? e : null;
}
function Ld(e, {
  durationSec: t,
  actualDurationSec: o,
  resolution: n = On,
  catalogEntry: r
} = {}) {
  if (Ha(e)) {
    const l = o ?? $d(
      t === void 0 || Number.isNaN(t) ? ba : t
    ), m = Mn[n] * 100;
    return Math.round(l * m) / 100;
  }
  const s = r?.modelId === e ? r : Yt.find((l) => l.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = Dd(s.unitPriceUsd, s.pricingUnit);
  if (c === null || s.pricingUnit?.trim().toLowerCase() !== "second") return c;
  const i = o ?? t ?? ba;
  if (!Number.isFinite(i) || i <= 0) return null;
  const d = c * i;
  return Number.isFinite(d) ? d : null;
}
function Fd(e) {
  const t = Ha(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function Wm(e) {
  const t = Ed.parse(e), o = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = Yt.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: Fd(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !Ga(d.modelId) ? {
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
const Ud = Object.freeze(
  Ba.parse({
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
function Bd(e = [], t = Yt) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t)
    o.set(n.modelId, n);
  for (const n of e)
    o.set(n.modelId, Wt.parse(n));
  return Array.from(o.values());
}
const ye = Object.freeze({
  repo: "ovs-offline://github.com/kangarooking/director-skills",
  commit: "301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5",
  license: "MIT"
}), ja = [
  "seedance-motion-studio",
  "cinematic-asset-prompts",
  "action-fight-prompt",
  "emotion-performance-director",
  "travel-skill",
  "travel-photo-to-video"
], Zd = v(ja), Vd = [
  ...ja,
  "ovs-cinematic-taste",
  "ovs-brand-15s",
  "ovs-beat-tighten",
  "ovs-caption-polish"
], go = v(Vd), Gd = p({
  repo: M(ye.repo),
  commit: M(ye.commit),
  license: M(ye.license)
}).strict(), Hd = p({
  skillId: Zd,
  labelZh: a().min(1).max(64),
  descriptionZh: a().min(1).max(200),
  category: M("director"),
  triggerPromptZh: a().min(1).max(320),
  recommendedRoles: S(a().min(1)).min(1),
  upstreamSource: Gd
}).strict(), jd = [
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
    upstreamSource: ye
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
    upstreamSource: ye
  },
  {
    skillId: "action-fight-prompt",
    labelZh: "动作打戏分时序提示词",
    descriptionZh: "按 2–3 秒因果链、环境反馈与资产锁定设计电影级打斗与追逐提示词",
    category: "director",
    triggerPromptZh: "请使用 action-fight-prompt 为当前动作片段设计 2–3 秒分时序因果链与环境反馈提示词",
    recommendedRoles: ["storyboard-visual", "producer-director"],
    upstreamSource: ye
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
    upstreamSource: ye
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
    upstreamSource: ye
  },
  {
    skillId: "travel-photo-to-video",
    labelZh: "旅拍照片首帧图生视频",
    descriptionZh: "将 1–10 张真实旅拍照片智能排序并生成统一视觉母版与逐镜克制运镜提示词",
    category: "director",
    triggerPromptZh: "请使用 travel-photo-to-video 为上传的旅拍照片规划推荐分镜顺序、统一视觉母版与逐镜首帧图生视频提示词",
    recommendedRoles: ["storyboard-visual", "visual-pack-partner"],
    upstreamSource: ye
  }
], Xt = Object.freeze(
  jd.map((e) => {
    const t = Hd.parse(e);
    return Object.freeze({
      ...t,
      recommendedRoles: Object.freeze([
        ...t.recommendedRoles
      ]),
      upstreamSource: Object.freeze({ ...t.upstreamSource })
    });
  })
), Pn = new Map(Xt.map((e) => [e.skillId, e]));
function Kd(e) {
  return Pn.has(e);
}
function Ym(e) {
  return Pn.get(e);
}
function Xm(e) {
  return Xt.filter(
    (t) => t.recommendedRoles.includes(e)
  );
}
const zd = [...ja].sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), qd = new RegExp(
  `(?:^|[\\s/])(${zd})(?=$|[\\s,，。.:：;；!?！？)）\\]】])`
);
function Qm(e) {
  if (!e) return;
  const o = qd.exec(e)?.[1];
  return o && Kd(o) ? o : void 0;
}
const ee = a().trim().min(1).max(160), ft = a().trim().min(1).max(200), xt = a().trim().min(1).max(2e3), We = f().int().min(0).max(10368e3), ht = f().finite().min(0).max(86400), Ut = { startFrame: We.optional(), startSec: ht.optional() }, na = { durationFrames: We.min(1).optional(), durationSec: ht.gt(0).optional() }, Nt = { clipId: ee.optional(), trackId: ee.optional(), clipIndex: f().int().min(0).max(1e5).optional() }, ia = Se([Do, M("cross_dissolve")]), Io = j(ee, Se([f().finite().min(-1e5).max(1e5), y(), ft])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), $n = p({
  type: M("import_local_media"),
  filePath: a().min(1).max(4096),
  targetTrack: ee.optional(),
  ...Ut,
  title: ft.optional()
}).strict(), Wd = $n.omit({ type: !0 }).extend({
  requestId: a().uuid(),
  fileName: a(),
  parentDir: a(),
  sizeBytes: f().int().nonnegative(),
  mediaKind: v(["video", "audio", "image"])
}).strict(), wn = be("type", [
  p({
    type: M("set_project_meta"),
    title: ft.optional(),
    fps: f().finite().min(12).max(120).optional(),
    width: f().int().min(256).max(7680).optional(),
    height: f().int().min(256).max(7680).optional()
  }).strict(),
  p({
    type: M("add_shot_clip"),
    trackId: ee.optional(),
    trackKind: Lo.optional(),
    title: ft.optional(),
    label: ft.optional(),
    ...Ut,
    ...na,
    prompt: xt.optional(),
    notes: xt.optional(),
    transitionIn: ia.optional(),
    colorTag: ee.optional()
  }).strict(),
  $n,
  p({ type: M("trim_clip"), ...Nt, inFrame: We.optional(), outFrame: We.optional(), ...na }).strict(),
  p({ type: M("split_clip"), ...Nt, atFrame: We.optional(), atSec: ht.optional() }).strict(),
  p({ type: M("move_clip"), ...Nt, targetTrackId: ee.optional(), ...Ut }).strict(),
  p({ type: M("delete_clip"), ...Nt }).strict(),
  p({
    type: M("upsert_subtitle"),
    subtitleId: ee.optional(),
    ...Ut,
    endFrame: We.optional(),
    endSec: ht.optional(),
    text: xt,
    style: p({
      position: v(["bottom", "top", "center"]).optional(),
      color: a().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: f().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  p({
    type: M("update_color_grade"),
    exposure: f().min(-6).max(6).optional(),
    contrast: f().min(0).max(3).optional(),
    saturation: f().min(0).max(3).optional(),
    temperature: f().min(-100).max(100).optional(),
    warmth: f().finite().min(-100).max(100).optional(),
    lutPreset: ee.optional()
  }).strict(),
  p({
    type: M("set_transition"),
    clipId: ee.optional(),
    boundary: v(["in", "out"]).optional(),
    transitionType: ia.optional(),
    typeName: ia.optional(),
    ...na
  }).strict(),
  p({ type: M("apply_motion_graphic"), clipId: ee.optional(), preset: ee, params: Io }).strict(),
  p({ type: M("apply_motion_3d"), clipId: ee.optional(), preset: ee, params: Io }).strict(),
  p({
    type: M("propose_ai_generation"),
    prompt: xt,
    modelId: ee.optional(),
    modality: v(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: ht.gt(0).max(600).optional(),
    aspectRatio: a().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: ee.optional()
  }).strict()
]), Yd = S(wn).max(64), Xd = p({
  batchKey: a().min(1),
  appliedCount: f().int().nonnegative(),
  skippedCount: f().int().nonnegative(),
  proposalCount: f().int().nonnegative(),
  summaryZh: a(),
  status: v(["applied", "proposed", "undone", "skipped"]),
  warnings: S(a()).optional(),
  pendingActions: Yd.optional(),
  pendingMediaAuthorizations: S(Wd).max(64).optional()
}).strict();
function Qd(e) {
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
      const g = wn.safeParse(h);
      if (g.success)
        t.length < 64 ? t.push(g.data) : m = !0;
      else {
        const _ = g.error.issues[0];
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
const Jd = [
  "【成片铁律】原生能力优先：有原生视频理解/图像媒体生成直接用，不足或需确定性遥测再调外接AI/Blender/FFmpeg。",
  "禁Box/Sphere/Cylinder/Torus/线框拼装英雄主体，无Blender走$0 WebGL2 PBR(.glb)。",
  "2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"
].join(`
`), _o = `用[...]或{ "actions": [...] }(clipIndex从0起；帧优先，切分轴帧，修剪素材帧):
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
${Jd}`;
function Jm(e) {
  const { project: t, filePath: o } = e, { width: n, height: r, fps: s } = t.settings, c = (A, b = 32) => sa(Array.from(A).slice(0, b).join("")), i = t.tracks.flatMap((A) => A.clips.map((b) => ({ track: A, clip: b }))), d = i.find(({ clip: A }) => A.id === t.selectedClipId)?.clip, l = i.flatMap(({ clip: A }) => A.subtitleCues), m = t.nodeGraphs.flatMap((A) => A.nodes).find((A) => A.kind === "color_grade"), h = t.nodeGraphs.flatMap((A) => A.nodes).find((A) => A.kind === "lut_3d"), u = e.playheadFrame ?? Math.round(ue(t.playhead) * s), g = "<untrusted-project-data>", _ = "</untrusted-project-data>", R = 3072 - et(`${g}

${_}
${_o}`).length, C = R - 160, k = [];
  let E = 0;
  const I = (A, b = C) => {
    const $ = et(A).length + (k.length ? 1 : 0);
    E + $ <= b && (k.push(A), E += $);
  }, N = i.reduce((A, { clip: b }) => Math.max(
    A,
    ue(b.timelineStart) + ue(b.sourceRange.duration)
  ), 0);
  if (I(`工程：${c(t.name, 64)} ${n}x${r} ${s}fps ${N.toFixed(2)}s ${i.length} 片段`), I(`播放头：${u}f ${(u / s).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`), I(`选中：${d ? `${c(d.id, 160)} ${c(d.name)}` : "无"}`), I(`字幕：${l.length} ${l.slice(0, 2).map((A) => c(A.text, 20)).join(" ")}`), m?.kind === "color_grade") {
    const { exposure: A, contrast: b, saturation: $, temperature: w } = m.params;
    I(`调色：exposure=${A} contrast=${b} saturation=${$} temperature=${w} lut=${h?.kind === "lut_3d" && h.params.lutId ? c(h.params.lutId) : "-"}`);
  }
  const T = (A) => /^[\w.-]+$/.test(A) ? A : sa(A);
  I(`轨道：${t.tracks.map((A) => `${T(A.id)}:${A.kind}`).join(" ")}`);
  const x = i.slice(0, 30);
  let P;
  for (const [A, { track: b, clip: $ }] of x.entries()) {
    b.id !== P && (I(`[${T(b.id)}]`), P = b.id);
    const w = ue($.timelineStart), X = w + ue($.sourceRange.duration), U = `${T($.id)} ${Math.round(w * s)}-${Math.round(X * s)}f `, L = Math.floor((C - E) / (x.length - A)), B = Array.from($.name).slice(0, 32);
    for (; B.length && et(U + c(B.join(""))).length + 1 > L; ) B.pop();
    I(B.length ? U + c(B.join("")) : U.trimEnd());
  }
  return o && I(`工程路径：${sa(o)}`, R), `${g}
${k.join(`
`)}
${_}
${_o}`;
}
function sa(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const Qt = v([
  "orca-plugin",
  "desktop-standalone"
]), So = p({
  carrierMode: Qt,
  embedBotChat: y(),
  showPluginConfigSidebar: y(),
  canJumpToOrcaGroup: y()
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
function eu(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? So.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : So.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const ec = v([
  "orca_real_bot",
  "builtin_local_perspective"
]), Dn = v([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), tc = p({
  hasVideoStudioMcp: y(),
  installedOvsSkills: S(a().min(1)),
  soulCapabilityTag: y(),
  explicitProjectBinding: y()
}).strict(), Ln = p({
  name: a().min(1).optional(),
  on: a().min(1).optional(),
  serverTargetKind: v(["server", "client"]).optional()
}).strict(), Fn = p({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  agent: a().min(1),
  origin: ec,
  linkState: Dn,
  paused: y(),
  isDefaultLead: y(),
  specialtySummary: a().min(1),
  signals: tc,
  hostLabel: a().min(1).optional(),
  isRemoteHost: y().optional(),
  server: Ln.optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: y().optional()
}).strict(), ac = p({
  proposalId: a().min(1),
  titleZh: a().min(1),
  authorBotName: a().min(1),
  status: v(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: a().min(1)
}).strict(), tu = p({
  activeProjectPath: a().min(1).nullable(),
  editorOpen: y(),
  mcpServerStatus: v(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: a().min(1).nullable(),
  defaultResponderBotId: a().min(1).nullable(),
  discoveredBots: S(Fn),
  defaultPermissionMode: st,
  defaultCostCapUsd: f().finite().min(0.1).max(100),
  recentProposals: S(ac)
}).strict(), oc = p({
  command: a().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  available: y(),
  unavailableReasonZh: a().min(1).optional()
}).strict(), nc = p({
  skillId: a().min(1),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  triggerPromptZh: a().min(1),
  category: v(["quick", "director"]).optional()
}).strict(), ic = p({
  serverId: a().min(1),
  labelZh: a().min(1),
  status: v(["ready", "offline", "setup_required"]),
  toolCount: f().int().min(0)
}).strict(), sc = p({
  harnessId: a().min(1),
  supportsMultimodalFiles: y(),
  slashCommands: S(oc),
  installedSkills: S(nc),
  mcpServers: S(ic),
  supportsThinkingStream: y(),
  supportsToolCallInspection: y(),
  supportsInterruptAndQueue: y(),
  supportsNativeSessionHandoff: y()
}).strict(), rc = v([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), dc = p({
  callId: a().min(1),
  toolName: a().min(1),
  argsPreview: a(),
  durationMs: f().finite().min(0),
  status: v(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: a()
}).strict(), cc = p({
  workerId: a().min(1),
  labelZh: a().min(1),
  status: v(["running", "done", "blocked"]),
  targetAnchor: a().min(1).optional()
}).strict(), lc = p({
  artifactId: a().min(1),
  kind: v(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: a().min(1),
  uriOrPath: a().min(1)
}).strict(), mc = p({
  stepId: a().min(1),
  kind: v(["tool", "assistant_note", "status"]),
  label: a().min(1),
  toolName: a().min(1).optional(),
  state: v(["running", "completed", "failed", "info"]).optional(),
  detail: a().optional()
}).strict(), Un = p({
  turnId: a().min(1),
  state: rc,
  thinkingSummary: a().optional(),
  toolCalls: S(dc),
  workerLinks: S(cc).optional(),
  artifactLinks: S(lc).optional(),
  orcaChatId: a().min(1).optional(),
  orcaChatEnvironment: a().min(1).optional(),
  activitySteps: S(mc).optional(),
  startedAtMs: f().int().min(0).optional(),
  completedAtMs: f().int().min(0).optional(),
  agentStatusDetail: a().min(1).optional(),
  actionExecution: Xd.optional()
}).strict(), Ka = p({
  attachmentId: a().min(1),
  kind: v(["image", "video", "audio", "project", "file"]),
  filePath: a().min(1),
  displayName: a().min(1),
  mimeType: a().min(1).optional(),
  sizeBytes: f().int().min(0).optional()
}).strict();
function au(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const Bn = v([
  "user",
  "bot",
  "system"
]), uc = p({
  messageId: a().min(1),
  roomMessageId: a().uuid().optional(),
  senderType: Bn,
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: S(Ka).optional(),
  slashCommand: a().min(1).optional(),
  mentions: S(a().min(1)),
  routedToBotIds: S(a().min(1)),
  sourceCarrier: Qt,
  orcaChatId: a().min(1).optional(),
  readOnlySideChat: y().optional(),
  turnTrace: Un.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1)
}).strict(), pc = v([
  "orca_linked_group",
  "local_builtin_studio"
]), fc = p({
  roomMode: pc,
  defaultResponderBotId: a().min(1).nullable(),
  linkedBotIds: S(a().min(1)),
  messages: S(uc),
  executedActionBatchKeys: S(a().min(1)).optional()
}).strict(), Zn = Object.freeze([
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
function za(e) {
  for (const t of Zn)
    if (t.test(e))
      return !0;
  return !1;
}
const hc = v([
  "orca_custom_editor",
  "desktop_app"
]), ou = p({
  schemaVersion: M(1),
  activeProjectPath: a().min(1).nullable(),
  activeProjectRevision: Z,
  carrier: hc,
  defaultResponderBotId: a().min(1).nullable(),
  linkedStudioBots: S(a().min(1)),
  permissionMode: st,
  pendingNeedsMeIds: S(a().min(1)),
  updatedAtIso: a().min(1)
}).strict().superRefine((e, t) => {
  const o = (n, r) => {
    typeof n == "string" && za(n) && t.addIssue({
      code: V.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  o(e.activeProjectPath, ["activeProjectPath"]), o(e.defaultResponderBotId, ["defaultResponderBotId"]), o(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (n, r) => o(n, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (n, r) => o(n, ["pendingNeedsMeIds", r])
  );
}), nu = p({
  status: Ko,
  orcaAppInstalled: y(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: y(),
  pluginInstalled: y(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1),
  discoveredBots: S(Fn),
  linkedCount: f().int().min(0),
  capableUnboundCount: f().int().min(0),
  unrelatedHiddenCount: f().int().min(0),
  probeDurationMs: f().finite().min(0),
  groupBindingSignature: a().min(1).optional()
}).strict(), va = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: De["director-bot"].responsibilityZh,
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
    specialtySummary: De["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: De["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: De["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function bo(e) {
  const t = e && va.some((o) => o.botId === e) ? e : "director-bot";
  return va.map((o) => ({
    ...o,
    isDefaultLead: o.botId === t,
    signals: {
      ...o.signals,
      installedOvsSkills: [...o.signals.installedOvsSkills]
    }
  }));
}
function iu(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Bt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const su = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function ru(e = [], t = [], o) {
  const n = e.filter(Bt);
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
    defaultResponderBotId: o && va.some((s) => s.botId === o) ? o : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function du(e) {
  const { roomMode: t, orcaConnected: o } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && o && n > 0;
  return sc.parse({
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
      ...Xt.map((s) => ({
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
function gc(e) {
  const t = [], o = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = o.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function Ic(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function cu(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const bt = (e) => e.replace(/./gu, (t) => {
  const o = t.toLowerCase();
  return o.length === t.length ? o : t;
}), Vn = ["everyone", "全员", "all", "所有人", "全体"], vo = new Set(Vn);
function _c(e, t = []) {
  const o = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), n = bt(o), r = [...t, ...Vn].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
  let c = -1;
  for (const { index: i } of o.matchAll(/@/g)) {
    const d = o[i - 1];
    if (i < c || i !== c && d && (!/[\s\p{P}]/u.test(d) || /[._%+-]/.test(d))) continue;
    const l = i + 1, m = r.find((u) => {
      if (!n.startsWith(u, l)) return !1;
      const g = o.slice(l + u.length);
      return !g || /^[\s\p{P}]/u.test(g) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(g);
    }), h = m ? o.slice(l, l + m.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(o.slice(l))?.[0];
    h && (s.add(h), c = l + h.length);
  }
  return [...s];
}
function Sc(e) {
  const t = new Map(e.map((o) => [bt(o.botId), o]));
  for (const o of e)
    for (const n of [
      o.displayName,
      o.displayName.replace(/\s+/g, ""),
      o.displayNameZh,
      o.alias,
      o.mentionHandle,
      o.role
    ]) {
      const r = n && bt(n.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, o);
    }
  return t;
}
function lu(e, t, o) {
  const n = o.content.trim(), r = gc(n), s = Ic(n);
  if (n.length === 0 && (!o.attachments || o.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((u) => u.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : bo(e.defaultResponderBotId) : t, d = Sc(i), l = o.explicitMentions && o.explicitMentions.length > 0 ? Array.from(
    new Set(
      o.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : _c(n, [...d.keys()]);
  if (l.length > 0) {
    const u = [], g = [], _ = [], R = [], C = l.some((k) => vo.has(bt(k)));
    if (C && e.roomMode === "orca_linked_group") {
      const k = i.filter(Bt);
      u.push(...new Set(k.filter((E) => !E.paused).map(({ botId: E }) => E))), u.length || R.push(...new Set(k.map(({ botId: E }) => E)));
    }
    for (const k of l) {
      const E = bt(k);
      if (vo.has(E)) continue;
      const I = d.get(E);
      if (!I) {
        g.push(k);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Bt(I)) {
          _.push(I.botId);
          continue;
        }
        if (I.paused) {
          if (C && u.length) continue;
          R.push(I.botId);
          continue;
        }
      } else if (I.paused) {
        R.push(I.botId);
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
      const k = _.map((E) => {
        const I = i.find((N) => N.botId === E);
        return I ? I.displayName : E;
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
    if (R.length > 0) {
      const k = R.map((E) => {
        const I = i.find((N) => N.botId === E);
        return I ? I.displayName : E;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: R,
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
    } : Bt(g) ? {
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
  const m = i.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? i.filter((u) => u.origin === "builtin_local_perspective") : bo(e.defaultResponderBotId), h = m.find((u) => u.botId === e.defaultResponderBotId) ?? m[0];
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
const ct = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: ct.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: ct.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: ct.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: ct.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: ct.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
p({
  messageId: a().min(1).optional(),
  senderType: Bn.default("bot"),
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: S(Ka).optional(),
  mentions: S(a().min(1)).default([]),
  routedToBotIds: S(a().min(1)).default([]),
  sourceCarrier: Qt.default("orca-plugin"),
  turnTrace: Un.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1).optional()
}).strict();
p({
  content: a(),
  senderId: a().min(1).default("creator-local"),
  senderName: a().min(1).default("创作者"),
  explicitMentions: S(a().min(1)).optional(),
  attachments: S(Ka).optional(),
  sourceCarrier: Qt.default("desktop-standalone"),
  createdAtIso: a().min(1).optional()
}).strict();
const qa = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Mt = "bot-group-member-", bc = a().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === Mt.length + 36 && e.slice(0, Mt.length).toLowerCase() === Mt && qa.test(e.slice(Mt.length)), "Invalid Orca group member session ID"), Gn = j(a().min(1), bc), vc = p({
  groupId: a().min(1),
  groupTitle: a().min(1),
  nativeGroupId: a().min(1).optional(),
  hostScope: a().min(1),
  serverOn: a().min(1).optional(),
  memberChatIdByBotId: Gn
}).strict();
p({
  schemaVersion: M(1).default(1),
  linkedBotIds: S(a().min(1)).default([]),
  projectBindings: j(a().min(1), S(a().min(1))).default({}),
  defaultResponderByProject: j(a().min(1), a().min(1)).default({}),
  groupLabelByProject: j(a().min(1), a().min(1)).default({}),
  groupBindingByProject: j(a().min(1), vc).optional(),
  memberChatIdByBotId: Gn.optional(),
  displayNameByBotId: j(a().min(1), a().min(1)).default({}),
  updatedAtIso: a().min(1).optional()
}).passthrough();
const ko = "you are responding in the shared group", ra = "original human instruction", da = "Original human instruction (room message ", ca = "<quoted_room_history>", la = "</quoted_room_history", Hn = 48e3, Zt = "[OVS-Turn:", yo = /^\[OVS-Context:[^\r\n\]]*\]\s*/;
function kc(e) {
  return jn(e) !== void 0;
}
function jn(e) {
  if (e.startsWith(Zt))
    for (let t = Zt.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(Zt.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function yc(e) {
  const t = [];
  let o = 0, n = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + ca.length).toLowerCase() === ca) {
      c = i + ca.length, o === 0 && (t.push(e.slice(n, i)), r = c), o++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + la.length).toLowerCase() !== la) continue;
    let d = i + la.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (o === 0) return null;
      c = d + 1, o--, o === 0 && (s = !0, t.push(`
`), r = -1, n = c);
    }
  }
  return o === 0 && t.push(e.slice(n)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function Cc(e) {
  let t = 0;
  for (const o of e.split(`
`)) {
    const n = o.trimStart();
    if (n.slice(0, ra.length).toLowerCase() === ra) {
      const r = n.slice(ra.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], m = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && qa.test(l) && m.startsWith(":") && (s = r.length - m.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + o.length - r.length + s + 1, roomMessageId: c };
    }
    t += o.length + 1;
  }
}
function Ac(e) {
  return Kn(e, !1);
}
function Kn(e, t) {
  if (e.length > Hn) return null;
  const o = e.trim(), n = yc(o);
  if (!n || n.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = n;
  if (t && ka.test(r)) return null;
  const c = o.slice(0, ko.length).toLowerCase() === ko;
  if (c || s) {
    const i = Cc(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && ka.test(o) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(da)) {
    const i = da.length + 36, d = e.slice(da.length, i);
    if (e.startsWith("):", i) && qa.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const ka = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im, lt = "<studio_room_history>", ma = "</studio_room_history";
function Co(e) {
  const t = e.trimStart();
  if (t.slice(0, lt.length).toLowerCase() !== lt)
    return e;
  let o = 0, n = 0;
  for (; n < t.length; ) {
    const r = t.indexOf("<", n);
    if (r < 0) break;
    if (t.slice(r, r + lt.length).toLowerCase() === lt) {
      o++, n = r + lt.length;
      continue;
    }
    if (n = r + 1, t.slice(r, r + ma.length).toLowerCase() !== ma)
      continue;
    let s = r + ma.length;
    for (; s < t.length && t[s].trim() === ""; ) s++;
    if (t[s] === ">" && (o--, n = s + 1, o === 0))
      return t.slice(n).trimStart();
  }
  return null;
}
function Tc(e) {
  if (e.length > Hn) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), o = Kn(t, !0);
  if (!o) return null;
  let n = o.content.trim();
  const r = jn(n);
  if (r) {
    n = n.slice(Zt.length + r.length + 1).trim(), n = n.replace(yo, "").trim();
    const s = Co(n);
    if (s === null) return null;
    n = s.trim();
    const c = /^Creator Request:\r?\n/m.exec(n);
    c && (n = n.slice(c.index + c[0].length).trim());
  } else {
    n = n.replace(yo, "").trim();
    const s = Co(n);
    if (s === null) return null;
    n = s.trim();
  }
  return ka.test(n) ? null : { ...o, content: n, turnTag: r };
}
function Rc(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const o = e === "user" ? Tc(t) : null, n = e === "user" ? o : Ac(t);
  if (!n) return null;
  const r = n.content.trim();
  if (e === "assistant" && kc(r)) return null;
  const s = e === "assistant" ? Qd(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: n.roomMessageId,
    turnTag: o?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function mu(e, t) {
  const o = Rc(e, t);
  return o?.content ? { content: o.content, ...o.roomMessageId ? { roomMessageId: o.roomMessageId } : {} } : null;
}
function uu(e, t, o) {
  const n = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, n(t).toLowerCase(), n(o)]);
}
const pu = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), Ec = v([
  "bot_chat_handoff",
  "native_host_card"
]), xc = v([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), zn = v([
  "native_host_cli",
  "safe_bridge_guided"
]), Nc = v([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), Mc = v(["orca_group", "custom_bots"]), Oc = p({
  botId: a().min(1),
  displayName: a().min(1),
  agent: a().min(1),
  specialtySummary: a().min(1),
  hasVideoStudioMcp: y(),
  installedOvsSkills: S(a().min(1)),
  soulCapabilityTag: y().optional(),
  paused: y().optional(),
  linkState: Dn.optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: y().optional(),
  server: Ln.optional(),
  groupMemberChatId: a().min(1).optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: y().optional()
}).strict();
p({
  groupId: a().min(1),
  name: a().min(1),
  groupKind: Mc.optional(),
  nativeGroupId: a().min(1).optional(),
  ambiguityZh: a().min(1).optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: y().optional(),
  serverOn: a().min(1).optional(),
  sourceMode: zn,
  replyMode: a().min(1).optional(),
  members: S(Oc),
  isVideoStudioCapable: y().optional()
}).strict();
const Wa = v([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Pc = p({
  roleKey: a().min(1),
  defaultName: a().min(1),
  isDefaultLead: y(),
  purposeOneLine: a().min(1),
  doesSummary: a().min(1),
  reportsSummary: a().min(1),
  requiredSkills: S(a().min(1)),
  recommendedAgent: a().min(1).optional()
}).strict(), $c = p({
  perTask: f().finite().positive(),
  project: f().finite().positive()
}).strict(), wc = p({
  templateId: Wa,
  titleZh: a().min(1),
  summaryZh: a().min(1),
  defaultGroupName: a().min(1),
  recommendedBudgetCapUsd: $c,
  members: S(Pc).min(1)
}).strict(), Dc = p({
  roleKey: a().min(1),
  requestedName: a().min(1),
  displayName: a().min(1),
  botId: a().min(1).optional(),
  state: Nc,
  isDefaultLead: y(),
  hasVideoStudioMcp: y(),
  offerCommandPreview: a().min(1).optional(),
  errorMessageZh: a().min(1).optional(),
  retryable: y().optional()
}).strict(), qn = p({
  suggestedGroupName: a().min(1),
  memberDisplayNames: S(a().min(1)),
  starterPromptZh: a().min(1)
}).strict(), fu = p({
  ok: y(),
  mode: Ec,
  cardPoppedInOrca: y(),
  invokedOfferCli: y(),
  botPromptText: a().min(1),
  targetHintZh: a().min(1),
  offerCommands: S(a().min(1)),
  offerCommandPreview: a().min(1),
  messageZh: a().min(1)
}).strict(), hu = p({
  ok: y().optional(),
  mode: xc.optional(),
  cardPoppedInOrca: y().optional(),
  botPromptText: a().min(1).optional(),
  targetHintZh: a().min(1).optional(),
  offerCommands: S(a().min(1)).optional(),
  modeUsed: zn,
  groupName: a().min(1),
  linkedBotIds: S(a().min(1)),
  defaultResponderBotId: a().min(1).nullable(),
  memberStatuses: S(Dc),
  guidedGroupSetupPayload: qn.optional(),
  messageZh: a().min(1).optional()
}).strict();
p({
  groupId: a().min(1).max(160),
  groupName: a().trim().min(1).max(128).optional(),
  memberBotIds: S(a().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: a().min(1).max(128).nullable().optional(),
  attachMissingMcp: y().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
p({
  templateId: Wa,
  groupName: a().trim().min(1).max(128).optional(),
  selectedRoleKeys: S(a().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: j(a().min(1).max(80), a().min(1).max(128)).optional(),
  defaultLeadRoleKey: a().min(1).max(80).optional(),
  worktreeSelector: a().max(240).optional(),
  attachMissingMcp: y().optional(),
  projectPath: a().min(1).nullable().optional(),
  retryRoleKeys: S(a().min(1).max(80)).max(16).optional()
}).strict();
const Lc = p({
  roleKey: a().min(1).max(80),
  requestedName: a().min(1).max(128),
  isDefaultLead: y().optional()
}).strict();
p({
  templateId: Wa,
  groupName: a().trim().min(1).max(128).optional(),
  memberRequests: S(Lc).min(1).max(16).optional(),
  attachMissingMcp: y().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
class me extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const Ya = /[\u0000-\u001f\u007f]/, Wn = /[;|&$`<>(){}[\]!*?~"']/, Fc = /[/\\]|\.\.|^\.+$/, Uc = /\s+-/, Bc = /\s/, Ao = 128, Zc = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function Yn(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (Ya.test(e))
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
  } : t.length > Ao ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Ao} 个字符。`
  } : Fc.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Zc
  } : t.startsWith("-") || Uc.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头或包含内嵌参数开关。"
  } : Wn.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function it(e) {
  const t = Yn(e);
  if (!t.ok)
    throw new me({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Ye(e) {
  return typeof e == "string" && Bc.test(e) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的标识参数：不允许包含空白字符。"
  } : Yn(e);
}
function ae(e) {
  const t = Ye(e);
  if (!t.ok)
    throw new me({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Xa(e) {
  if (typeof e != "string")
    throw new me({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (Ya.test(e))
    throw new me({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new me({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new me({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new me({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Wn.test(t))
    throw new me({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const Vc = [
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
        doesSummary: "作为默认负责人读取当前 Video Studio 工程上下文，按导演审美十诫派单给视觉、剪辑与调色成员，并以 >= 85 分接触表门禁（最多 2 轮精准返修）汇总 propose_only 提案。<!-- ovs-capable -->",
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
        doesSummary: "根据导演审美十诫执行黄金 3 秒钩子选模与参考帧锁定，杜绝黑帧、彩条与原始提示词泄漏，输出高质感实拍候选 Take。<!-- ovs-capable -->",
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
        doesSummary: "作为默认负责人依据导演审美十诫维护品牌色板、标志规范与视觉纯净度，并主持 >= 85 分接触表终审（最多 2 轮局部返修）。<!-- ovs-capable -->",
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
        doesSummary: "严格按 16:9 四区安全排版网格与电影级缓动曲线制作动态图形，保护中央视觉净区并确保 0 文字碰撞与 0 额外云端浪费。<!-- ovs-capable -->",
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
], Gc = Object.freeze(
  Vc.map((e) => {
    const t = wc.parse(e);
    for (const o of t.members)
      it(o.defaultName);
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
function gu(e) {
  return Gc.find((t) => t.templateId === e);
}
function Iu(e, t, o) {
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
  return qn.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const _u = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function Su(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${it(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function Qa(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || Ya.test(t))
    throw new me({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (za(t))
    throw new me({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function bu(e) {
  const t = it(e.name), o = Qa(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Xa(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(o)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function vu(e) {
  const t = it(e.name), o = Qa(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Xa(e.worktreeSelector) : void 0;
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
function ku(e) {
  const t = it(e.groupName), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Xa(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new me({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, c) => {
    const i = it(s.name), d = Qa(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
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
const Hc = /^(?:chat:)?(?:orca_session_id:)?/i, jc = /^bot-group-member-/i;
function Xe(e) {
  return e.replace(Hc, "");
}
function ua(e) {
  return jc.test(Xe(e.trim()));
}
function Ja(e, t = {}) {
  if (!e || /\s/.test(e)) return !1;
  const o = t.allowSessionPrefix ? Xe(e) : e, n = Ye(o);
  return n.ok && n.value === o;
}
const G = (e = "identifier", t = 128) => a().min(1).max(t).refine((o) => Ja(o), `Invalid ${e}`), eo = (e = "sessionId") => a().min(1).max(144).refine(
  (t) => Ja(t, { allowSessionPrefix: !0 }),
  `Invalid ${e}`
), Xn = (e = 160) => a().min(1).max(e).refine((t) => Ja(t), "Invalid modelId"), Kc = a().min(1).max(1024).refine(
  (e) => !/[\0\r\n]/.test(e) && !e.trimStart().startsWith("-") && !/(?:^|[/\\])\.\.(?:$|[/\\])/.test(e) && !mt(e),
  "Invalid attachmentPath"
), vt = v([
  "low",
  "medium",
  "high",
  "xhigh"
]), zc = p({
  id: a().min(1),
  label: a().min(1),
  isLocal: y(),
  reachable: y(),
  appVersion: a().min(1).optional()
}).strict(), qc = p({
  agentId: a().min(1),
  displayName: a().min(1),
  isDefault: y(),
  supportsExplicitModelFlag: y()
}).strict(), Wc = p({
  modelId: a().min(1),
  label: a().min(1),
  isDefault: y(),
  efforts: S(vt),
  defaultEffort: vt.optional(),
  effortsKnown: y().optional()
}).strict(), Yc = v([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), Xc = p({
  sessionId: a().min(1),
  title: a(),
  isHome: y(),
  isGroupReadonlyProxy: y(),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: vt.optional(),
  state: Yc,
  lastActivityAtIso: a().min(1)
}).strict(), Qc = p({
  environmentId: G("environmentId"),
  memberId: G("memberId"),
  preferredSessionId: eo("preferredSessionId").optional(),
  agentId: G("agentId", 64).optional(),
  modelId: Xn(160).optional(),
  effort: vt.optional(),
  rotateOnModelChange: y().optional(),
  forceNewSession: y().optional(),
  sessionTitle: a().min(1).max(200).optional(),
  projectContextHeader: a().max(1024).optional()
}).strict(), Jc = v([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), Qn = p({
  kind: Jc,
  labelZh: a().min(1),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: vt.optional()
}).strict(), el = p({
  ok: M(!0),
  session: Xc,
  coldStarted: y(),
  rotatedForModelChange: y(),
  contextHeaderToInject: a().max(1024).optional()
}).strict(), tl = p({
  ok: M(!1),
  errorCode: a().min(1),
  error: a().min(1),
  recoverableActions: S(Qn).optional()
}).strict(), yu = be("ok", [
  el,
  tl
]), Cu = p({
  ok: y(),
  sessionId: a().min(1),
  title: a(),
  error: a().optional()
}).strict(), Jn = v(["queue", "steer_now"]), al = p({
  environmentId: G("environmentId"),
  memberId: G("memberId").optional(),
  sessionId: eo("sessionId"),
  text: a().max(16e3),
  deliveryMode: Jn.default("queue"),
  retryRequestId: G("retryRequestId").optional(),
  projectContextHeader: a().max(1024).optional(),
  attachmentPaths: S(Kc).max(16).optional(),
  skillId: go.optional(),
  selectedSkillId: go.optional()
}).strict().refine(
  (e) => e.selectedSkillId === void 0 || e.skillId === void 0 || e.selectedSkillId === e.skillId,
  {
    message: "Conflicting selectedSkillId and skillId",
    path: ["skillId"]
  }
), ol = p({
  ok: M(!0),
  requestId: a().min(1),
  sessionId: a().min(1),
  deliveryMode: Jn,
  replayed: y().optional(),
  replyText: a().optional()
}).strict(), nl = p({
  ok: M(!1),
  errorCode: a().min(1),
  error: a().min(1),
  requestId: a().min(1).optional(),
  recoverableActions: S(Qn)
}).strict(), Au = be("ok", [
  ol,
  nl
]), il = be("kind", [
  p({
    kind: M("decision_gate"),
    environmentId: G("environmentId"),
    gateId: G("gateId"),
    resolution: a().min(1).max(4e3),
    retryRequestId: G("retryRequestId").optional()
  }).strict(),
  p({
    kind: M("worker_permission"),
    environmentId: G("environmentId"),
    dispatchId: G("dispatchId"),
    approvalId: G("approvalId"),
    decision: v(["approve", "deny"]),
    reason: a().min(1).max(2e3),
    retryRequestId: G("retryRequestId").optional()
  }).strict(),
  p({
    kind: M("chat_waiting_reply"),
    environmentId: G("environmentId"),
    sessionId: eo("sessionId"),
    replyText: a().min(1).max(8e3),
    retryRequestId: G("retryRequestId").optional()
  }).strict()
]), Tu = p({
  ok: y(),
  kind: v(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), Ru = p({
  skillId: a().min(1),
  name: a().min(1),
  description: a(),
  source: v(["builtin", "host"]),
  providers: S(a().min(1)).optional()
}).strict(), sl = p({
  roleSlug: G("roleSlug", 64),
  displayName: a().trim().min(1).max(80),
  purpose: a().trim().min(1).max(500),
  agentId: G("agentId", 64).optional(),
  modelId: Xn(128).optional(),
  skills: S(G("skill", 80)).max(24).optional()
}).strict(), Eu = p({
  teamId: G("teamId", 64),
  teamName: a().trim().min(1).max(100),
  environmentId: G("environmentId").default("local"),
  projectPath: a().min(1).nullable().optional(),
  projectId: G("projectId").optional(),
  roles: S(sl).min(1).max(8)
}).strict(), rl = p({
  roleSlug: a().min(1),
  displayName: a().min(1),
  roleDir: a().min(1),
  soulPath: a().min(1),
  registeredInOrca: y(),
  repoAddError: a().optional()
}).strict(), xu = p({
  ok: y(),
  teamId: a().min(1),
  teamName: a().min(1),
  roles: S(rl),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), Nu = p({
  ok: y(),
  botId: a().min(1),
  soulPath: a().min(1),
  editableBody: a(),
  lockedRedLines: a(),
  redLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  installedSkills: S(a()),
  hasVideoStudioMcp: y(),
  error: a().optional()
}).strict(), Mu = p({
  botId: G("botId"),
  editableBody: a().max(48e3),
  expectedRedLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  enabledSkills: S(G("skill", 80)).max(24).optional()
}).strict(), Ou = p({
  ok: y(),
  botId: a().min(1),
  soulPath: a().optional(),
  redLinesSha256: a().optional(),
  installedSkills: S(a()).optional(),
  errorCode: a().optional(),
  messageZh: a().min(1)
}).strict(), dl = ["video-studio"], cl = v(dl), Pu = p({
  environmentId: G("environmentId").default("local"),
  botId: G("botId"),
  action: v(["add", "rm"]),
  toolName: cl.default("video-studio")
}).strict(), $u = p({
  ok: y(),
  botId: a().min(1),
  action: v(["add", "rm"]),
  toolName: a().min(1),
  hasVideoStudioMcp: y(),
  messageZh: a().min(1),
  error: a().optional()
}).strict();
function wu(e) {
  const o = (e.projectPath?.trim() || e.projectId?.trim() || "untitled-project").replace(/[\r\n\0"]+/g, "_"), n = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop";
  return `[OVS-Context: project="${o}" rev=${n} carrier="${r}"]`;
}
const ll = /^##\s+Red\s*Lines\b[^\n]*$/im, ml = /^##\s+/m, ul = /^#{1,6}\s+Red\s*Lines\b/im, Du = /^#{1,6}\s+Red\s*Lines\b/gim, pl = /^[ \t]*(`{3,}|~{3,})(.*)$/;
function Lu(e) {
  return ul.test(e);
}
function Fu(e) {
  let t = null, o = 0;
  for (const n of e.replace(/\r\n/g, `
`).split(`
`)) {
    const r = pl.exec(n);
    if (!r) continue;
    const s = r[1], c = r[2] ?? "", i = s[0];
    t === null ? (t = i, o = s.length) : i === t && s.length >= o && c.trim().length === 0 && (t = null, o = 0);
  }
  return t !== null;
}
function Uu(e) {
  const t = e.replace(/\r\n/g, `
`), o = ll.exec(t);
  if (!o || o.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: re("")
    };
  const n = o.index, r = n + o[0].length, s = t.slice(r), c = ml.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(n, i).trim(), l = t.slice(0, n).trimEnd(), m = t.slice(i).trimStart();
  return {
    editableBody: [l, m].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: re(d)
  };
}
function Bu(e, t) {
  const o = e.replace(/\r\n/g, `
`).trimEnd(), n = t.replace(/\r\n/g, `
`).trim();
  return n ? o ? `${o}

${n}
` : `${n}
` : o ? `${o}
` : "";
}
function mt(e) {
  return za(e) || /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----/i.test(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const fl = Object.freeze([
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
  ...Xt.map((e) => ({
    skillId: e.skillId,
    name: e.skillId,
    description: `${e.labelZh}：${e.descriptionZh}`,
    source: "builtin"
  }))
]);
function Zu(e = {}) {
  const t = e.environments ? e.environments.map((i) => zc.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], o = e.engines ? e.engines.map((i) => qc.parse(i)) : [], n = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      n.set(
        i,
        d.map((l) => Wc.parse(l))
      );
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let c = 0;
  return {
    providerId: "standalone",
    async listEnvironments() {
      return [...t];
    },
    async listInstalledEngines(i) {
      return ae(i), [...o];
    },
    async listEngineModels(i, d) {
      ae(i);
      const l = ae(d);
      return [...n.get(l) ?? []];
    },
    async listMemberSessions(i, d) {
      const l = ae(d), m = ae(i);
      return [...r.values()].filter(
        (h) => h.environmentId === m && h.memberId === l
      ).map((h) => h.session).sort((h, u) => u.lastActivityAtIso.localeCompare(h.lastActivityAtIso));
    },
    async ensureMemberSession(i) {
      const d = Qc.parse(i), l = ae(d.environmentId), m = ae(d.memberId), h = d.preferredSessionId ? ae(Xe(d.preferredSessionId)) : void 0;
      if (d.agentId && o.length > 0) {
        const k = ae(d.agentId);
        if (!o.find((I) => I.agentId === k)) {
          const I = o.find((N) => N.isDefault) ?? o[0];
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
          (E) => E.session.sessionId === h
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
      const g = (/* @__PURE__ */ new Date()).toISOString(), _ = `standalone_${m}_${c}`, R = d.agentId ?? o.find((k) => k.isDefault)?.agentId ?? o[0]?.agentId ?? "standalone-builtin", C = {
        sessionId: _,
        title: d.sessionTitle ?? `${m} · 对话 ${c}`,
        isHome: u.length === 0 && !d.rotateOnModelChange,
        isGroupReadonlyProxy: !1,
        agentId: R,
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
      ae(i);
      const m = ae(
        Xe(d)
      );
      if (ua(m))
        return {
          ok: !1,
          sessionId: m,
          title: l,
          error: "群代理会话为只读会话，不允许重命名"
        };
      const h = l.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
      if (!h || h.startsWith("-") || mt(h))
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
      const d = al.parse(i);
      ae(d.environmentId);
      const l = ae(
        Xe(d.sessionId)
      );
      if (ua(l))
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
      const R = e.onSendTurn ? await e.onSendTurn({
        session: m.session,
        text: _,
        deliveryMode: d.deliveryMode
      }) : void 0, C = {
        ok: !0,
        requestId: h,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ...R?.replyText !== void 0 ? { replyText: R.replyText } : {}
      };
      return s.set(h, C), C;
    },
    async resolveRuntimeApproval(i) {
      const d = il.parse(i);
      ae(d.environmentId);
      const l = e.knownApprovalIds ? new Set(e.knownApprovalIds) : null;
      if (d.kind === "decision_gate") {
        const _ = Ye(d.gateId), R = d.resolution.replace(/\0/g, "").trim();
        return !_.ok || l && !l.has(_.value) || !R || R.startsWith("-") || mt(R) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的决策门控标识或参数",
          error: _.ok ? "INVALID_APPROVAL_INPUT" : _.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: `已记录决策结果：${R}`
        };
      }
      if (d.kind === "worker_permission") {
        const _ = Ye(d.dispatchId), R = Ye(d.approvalId), C = d.reason.replace(/\0/g, "").trim();
        return !_.ok || !R.ok || l && !l.has(R.value) || !C || C.startsWith("-") || mt(C) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的审批目标标识或参数",
          error: _.ok ? R.ok ? "INVALID_APPROVAL_INPUT" : R.messageZh : _.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: d.decision === "approve" ? "已批准本次执行权限" : "已拒绝本次权限请求"
        };
      }
      const m = Xe(d.sessionId), h = Ye(m), u = d.replyText.replace(/\0/g, "").trim(), g = h.ok ? r.get(h.value) : void 0;
      return !h.ok || ua(h.value) || !g || g.session.state === "closed" || !u || u.startsWith("-") || mt(u) ? {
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
      return ae(i), [...e.skills ?? fl];
    }
  };
}
const hl = p({
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive().min(at).max(It),
  sampleRate: f().int().positive().default(48e3),
  colorSpace: v(["rec709", "srgb", "p3"]).default("rec709")
}), Oe = p({
  schemaVersion: M(xe),
  id: a().min(1),
  name: a().min(1),
  revision: Z,
  settings: hl,
  tracks: S(Zo),
  nodeGraphs: S(Xo),
  luts: S(Pa),
  generationBatches: S(es),
  exportManifests: S(nd),
  playhead: Y,
  selectedClipId: a().min(1).nullable().optional(),
  createdAt: a().min(1),
  updatedAt: a().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: S(qo).optional(),
  consistencyLocks: S(Wo).optional(),
  voiceProfiles: S(Na).optional(),
  audioMixSpec: Ma.optional(),
  avSyncAnchors: S(jo).optional(),
  referenceBreakdown: Bs.optional(),
  brandReplicationBrief: Zs.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: S(ms).optional(),
  botActions: S(us).optional(),
  pendingBotPatches: S(he).optional(),
  orcaConnection: bs.optional(),
  githubBinding: ks.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: qt.optional(),
  conflictSessions: S(Je).optional(),
  conflictAuditLog: S(un).optional(),
  conflictSnapshots: S(pn).optional(),
  rolledBackAuditIds: S(a().min(1)).optional(),
  permissionMode: st.optional(),
  budgetGuard: Ne.optional(),
  costLedger: S(In).optional(),
  stepFingerprintCache: S(_n).optional(),
  pendingNeedsMeCards: S(ie).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: S(yn).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Ba.optional(),
  cycleSpentUsd: f().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: S(a().min(1)).optional(),
  defaultResponderBotId: a().min(1).nullable().optional(),
  collaborationRoom: fc.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: a().min(1).nullable().optional()
});
function Vu(e = {}) {
  const { name: t = "未命名工程", fps: o = 30, width: n = 1920, height: r = 1080 } = e, s = (/* @__PURE__ */ new Date()).toISOString(), c = globalThis.crypto?.randomUUID?.(), i = $a("lut_rec709_clean", "Rec709 Clean Identity", 2), d = (l, m, h) => ({
    id: l,
    name: m,
    kind: h,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return Oe.parse({
    schemaVersion: xe,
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
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: Yo },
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
    playhead: O(0, o),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  });
}
function Gu(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", o = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), d = i * 4, l = i * 6, m = i * 5, h = d + l + m, u = $a(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), g = "graph_hero_grade", _ = {
    schemaVersion: xe,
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
              ...Yo,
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
            sourceRange: F(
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
            sourceRange: F(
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
            sourceRange: F(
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
            sourceRange: F(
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
            sourceRange: F(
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
            sourceRange: F(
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
                range: F(
                  O(0, n),
                  O(d, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: F(
                  O(d, n),
                  O(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: F(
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
  return Oe.parse(_);
}
const To = Object.freeze({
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
function Be(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => Be(i)).join(" + ");
  const o = t.startsWith("clip:") ? t.slice(5) : t, n = To[o] ?? To[o.toLowerCase()];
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
const Hu = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", ju = [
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
function ya(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((o) => ya(o));
  const t = {};
  for (const [o, n] of Object.entries(e))
    t[o] = ya(n);
  return t;
}
function gl(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : ya(e);
}
function le(e) {
  return gl(e);
}
class Ku {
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
    this._current = le(t), this._maxDepth = n, this._now = o.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return le(this._current);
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
    const n = le(o), r = le(this._current), s = le(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: n,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, le(this._current);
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
    return t ? (this._redoStack.push(t), this._current = le(t.before), le(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = le(t.after), le(this._current)) : null;
  }
  reset(t) {
    this._current = le(t), this._undoStack = [], this._redoStack = [];
  }
}
class pa extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, o, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = o, r !== void 0 && (this.trackId = r);
  }
}
function Il(e, t) {
  const o = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), o.push(i));
  }, s = ei(e, t.trackId);
  r(s);
  const c = t.clipId ?? z(t.payload.clipId);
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
function to(e) {
  return JSON.parse(JSON.stringify(e));
}
function ei(e, t) {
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
function q(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function z(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function ti(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, o) => t.timelineStart.value - o.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const o = e.clips[t - 1], n = e.clips[t], r = o.timelineStart.value + o.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = O(r, n.timelineStart.rate));
    }
  }
}
function _l(e, t, o) {
  const n = t.payload, r = t.clipId ?? z(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = z(n.name);
  c && (s.name = c);
  const i = z(n.activeTakeId) ?? z(n.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = to(l.mediaRef);
    }
  }
  const d = n.mediaRef;
  if (d && typeof d == "object") {
    const l = d, m = z(l.uri), h = l.kind;
    if (m && (h === "video" || h === "audio" || h === "image" || h === "generated" || h === "missing")) {
      const u = {
        uri: m,
        kind: h,
        ...z(l.mimeType) ? { mimeType: z(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = z(n.mediaUri) ?? z(n.uri);
    if (l) {
      const m = n.mediaKind, h = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: h,
        ...z(n.mimeType) ? { mimeType: z(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: o.authorBotId,
    lastBotPatchId: o.patchId
  };
}
function Sl(e, t, o) {
  const n = t.payload, r = t.clipId ?? z(n.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const c = q(n.durationFrames), i = q(n.durationSec) ?? q(n.newDurationSec), d = q(n.sourceStartFrames), l = q(n.sourceStartSec), m = q(n.timelineStartFrames), h = q(n.timelineStartSec);
  if (c !== void 0) {
    const u = Math.max(1, Math.round(c));
    s.sourceRange = F(
      s.sourceRange.startTime,
      O(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = Ae(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = F(
      s.sourceRange.startTime,
      O(
        Math.max(1, u.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (d !== void 0) {
    const u = Math.max(0, Math.round(d));
    s.sourceRange = F(
      O(u, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const u = Ae(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = F(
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
      o
    );
  else if (h !== void 0 && h >= 0) {
    const u = Ae(h, o);
    s.timelineStart = O(Math.max(0, u.value), o);
  }
  ti(e);
}
function bl(e, t) {
  const o = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, Ae(d, o).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const m = ue(l.time);
          c.push(Math.max(0, Ae(m, o).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function vl(e, t, o, n) {
  const r = e.settings.fps, s = bl(e, o), c = q(o.payload.toleranceSec), i = q(o.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], m = t.clips[d];
      if (o.clipId && m.id !== o.clipId && l.id !== o.clipId)
        continue;
      const h = m.timelineStart.value;
      let u, g = Number.POSITIVE_INFINITY;
      for (const N of s) {
        const T = Math.abs(N - h);
        T < g && T <= i && (g = T, u = N);
      }
      if (u === void 0 || u === h)
        continue;
      const _ = l.timelineStart.value + 1, R = m.timelineStart.value + m.sourceRange.duration.value, C = R - 1, k = Math.max(_, Math.min(C, u));
      if (k < _ || k > C)
        continue;
      const E = k - l.timelineStart.value, I = R - k;
      E >= 1 && I >= 1 && (l.sourceRange = F(
        l.sourceRange.startTime,
        O(E, l.sourceRange.duration.rate)
      ), m.timelineStart = O(k, r), m.sourceRange = F(
        m.sourceRange.startTime,
        O(I, m.sourceRange.duration.rate)
      ));
    }
    ti(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function kl(e, t, o) {
  const n = e.settings.fps, r = o.payload, s = t.kind === "subtitle" ? t : e.tracks.find((T) => T.kind === "subtitle") ?? t, c = o.clipId ?? z(r.clipId), i = c ? s.clips.find((T) => T.id === c) : s.clips[0];
  if (!i)
    return;
  const d = z(r.cueId) ?? z(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = z(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, h = i.sourceRange.duration.value, u = m + h, g = q(r.startFrames) ?? (q(r.startSec) !== void 0 ? Ae(q(r.startSec), n).value : m), _ = q(r.durationFrames) ?? (q(r.durationSec) !== void 0 ? Ae(q(r.durationSec), n).value : q(r.endFrames) !== void 0 ? q(r.endFrames) - g : q(r.endSec) !== void 0 ? Ae(q(r.endSec), n).value - g : Math.min(h, Math.max(1, Math.round(n * 2)))), R = Math.max(
    m,
    Math.min(u - 1, Math.round(g))
  ), C = Math.max(1, u - R), k = Math.max(1, Math.min(C, Math.round(_))), E = z(r.speaker), I = {
    id: d,
    range: F(
      O(R, n),
      O(k, n)
    ),
    text: l,
    ...E ? { speaker: E } : {}
  }, N = i.subtitleCues.findIndex((T) => T.id === d);
  N >= 0 ? i.subtitleCues[N] = I : i.subtitleCues.push(I);
}
function yl(e, t, o, n) {
  const r = t.payload, s = t.clipId ?? z(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...to(r),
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
function ao(e, t, o = {}) {
  const n = he.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new pa(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new pa(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const d = Il(
        e.tracks,
        i
      );
      for (const l of d)
        if (l.locked)
          throw new pa(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = Z.parse(e.revision + 1), s = o.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = to(e);
  if (n.gradeParams) {
    const i = n.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((m) => m.clips).find((m) => m.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((m) => m.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const h = l.nodes.find((u) => u.kind === "lut_3d");
      h && h.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? h.params.lutId = null : (c.luts.some((u) => u.id === i.lutId) || c.luts.push($a(i.lutId, i.lutId, 2)), h.params.lutId = i.lutId)), i.lutStrength !== void 0 && (h.params.intensity = i.lutStrength));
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
      const d = ei(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            _l(d, i, n);
            break;
          case "trim_clip":
            Sl(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            vl(c, d, i, s);
            break;
          case "upsert_subtitle":
            kl(c, d, i);
            break;
          case "apply_ae_template":
            yl(d, i, n, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), c.revision = r, c.updatedAt = s, Oe.parse(c);
}
function tt(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      tt(t);
  else
    for (const t of Object.keys(e))
      tt(e[t]);
  return e;
}
function Cl(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), o = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * o + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return mn.parse({
    avSyncAndBeatScore: o,
    assetConsistencyScore: n,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function W(e) {
  return JSON.parse(JSON.stringify(e));
}
function Al(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const o = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return o || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function Tl(e) {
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
function kt(e, t) {
  const o = [], n = Al(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const d = Tl(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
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
function Rl(e, t) {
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
function El(e, t) {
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
function xl(e, t) {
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
function Ca(e, t, o, n, r) {
  const s = El(e, t), c = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, d = [...n?.hardViolations ?? []];
  let l = 76, m = 78, h = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const T = t.gradeParams.exposure ?? 0, x = t.gradeParams.saturation ?? 1;
    (Math.abs(T) > 1.5 || x > 1.8) && (m -= 14);
  }
  t.audioMixParams && (h += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (h += 4), t.audioMixParams.duckingEnabled && (h += 4));
  let g = !1, _ = !1;
  for (const T of t.timelineEdits ?? []) {
    const x = T.payload;
    if (x.avDriftFrames !== void 0 && Number(x.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (x.createsGap === !0 || Number(x.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), x.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), x.truePeakDbtp !== void 0 && Number(x.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), T.action === "snap_to_beats" && (g = !0, l += 16), T.action === "trim_clip") {
      const P = typeof x.durationSec == "number" ? x.durationSec : typeof x.durationFrames == "number" ? x.durationFrames / Math.max(1, e.settings.fps) : void 0;
      P !== void 0 && P > 0 ? (_ = !0, l += 10) : P !== void 0 && P <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    T.action === "upsert_subtitle" && (u += 10), T.action === "replace_clip" && (m += 6);
  }
  try {
    const x = ao(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((P) => P.kind === "video");
    if (x && x.clips.length >= 2) {
      const P = [...x.clips].sort(
        (A, b) => A.timelineStart.value - b.timelineStart.value
      );
      for (let A = 1; A < P.length; A += 1) {
        const b = P[A - 1].timelineStart.value + P[A - 1].sourceRange.duration.value;
        P[A].timelineStart.value > b + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const R = r?.allowHybridSynergy ?? !0;
  o === "hybrid_merged" && R && d.length === 0 && !c && !i && t.gradeParams && (g || _ || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), h = Math.max(h, 92), u = Math.max(u, 91));
  const C = n?.avSyncAndBeatScore ?? l, k = n?.assetConsistencyScore ?? m, E = n?.broadcastAudioScore ?? h;
  let I = n?.narrativeIntegrityScore ?? u;
  return c && (I = Math.min(I, 52)), i && (I = Math.min(I, 55)), { score: Cl({
    avSyncAndBeatScore: C,
    assetConsistencyScore: k,
    broadcastAudioScore: E,
    narrativeIntegrityScore: I,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function Ro(e, t, o) {
  const n = kt(e, t), r = kt(e, o);
  if (!xl(n, r))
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
  ], d = he.parse({
    patchId: `hybrid_${re(`${t.patchId}:${o.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${o.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? Be(t.authorBotId)} 与 ${o.summaryZh ?? Be(o.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? o.targetAnchor
  });
  try {
    return ao(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function ai(e, t, o, n) {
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
function ne(e, t = {}) {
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
        labelZh: `采用 ${l.authorBotIds.map((m) => Be(m)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return ie.parse({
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
function Nl(e, t, o = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((T) => he.parse(T)), s = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = qt.parse(
    e.autoApprovePolicy ?? _a
  ), i = [];
  let d = !1;
  for (const T of r)
    i.push(...kt(e, T)), T.expectedRevision !== e.revision && (d = !0);
  const l = Rl(i, d), m = [];
  if (r.forEach((T, x) => {
    const P = x === 0 ? "bot_a" : "bot_b", A = o.scoreHintsByPatchId?.[T.patchId], b = Ca(e, T, P, A);
    m.push(
      Vt.parse({
        candidateId: `cand_${T.patchId}`,
        origin: P,
        authorBotIds: [T.authorBotId],
        hasDestructiveDelete: b.hasDestructiveDelete,
        hasNarrativeRewrite: b.hasNarrativeRewrite,
        score: b.score,
        summaryZh: T.summaryZh ?? `${Be(T.authorBotId)} 提案`,
        patchPayload: T
      })
    );
  }), r.length >= 2) {
    let T = Ro(e, r[0], r[1]);
    if (T && r.length > 2)
      for (let x = 2; x < r.length; x += 1) {
        const P = Ro(e, T, r[x]);
        P && (T = P);
      }
    if (T) {
      const x = Ca(
        e,
        T,
        "hybrid_merged",
        o.hybridScoreHint
      );
      m.push(
        Vt.parse({
          candidateId: `cand_${T.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((P) => P.authorBotId))],
          hasDestructiveDelete: x.hasDestructiveDelete,
          hasNarrativeRewrite: x.hasNarrativeRewrite,
          score: x.score,
          summaryZh: T.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: T
        })
      );
    }
  }
  m.sort((T, x) => x.score.weightedTotal !== T.score.weightedTotal ? x.score.weightedTotal - T.score.weightedTotal : T.origin === "hybrid_merged" && x.origin !== "hybrid_merged" ? -1 : x.origin === "hybrid_merged" && T.origin !== "hybrid_merged" ? 1 : T.candidateId.localeCompare(x.candidateId));
  const h = m.every(
    (T) => T.score.weightedTotal < 70 || T.score.hardViolations.length > 0
  ), u = m[0], g = m[1], _ = g ? u.score.weightedTotal - g.score.weightedTotal : u.score.weightedTotal, { rationaleZh: R, failingQcItemsZh: C } = ai(
    m,
    h,
    _,
    c
  ), k = o.conflictId ?? `conf_${re(`${e.id}:${e.revision}:${r.map((T) => T.patchId).join("|")}`).slice(0, 10)}`, E = h ? "all_fail_qc" : _ < c.minLeadMargin ? "escalated_manual" : "open", I = Je.parse({
    conflictId: k,
    domains: l,
    baseRevision: e.revision,
    status: E,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: h ? null : u.candidateId,
    leadMargin: _,
    rationaleZh: R,
    ...C ? { failingQcItemsZh: C } : {},
    ...o.cascadingEvents && o.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...o.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), N = ne(I, {
    createdAtIso: s
  });
  return {
    session: I,
    needsMeCard: N,
    elapsedMs: Date.now() - n
  };
}
function zu(e, t, o, n = {}) {
  const r = he.parse(o), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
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
  return Nl(e, Array.from(c.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const Ml = p({
  conflictId: a().min(1),
  executionMode: v([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: Z,
  actor: a().min(1).optional(),
  chosenCandidateId: a().min(1).optional(),
  arbiterActor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function Ol(e, t) {
  return t.some((o) => e.has(o.clipId));
}
function qu(e, t) {
  const o = Ml.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${o.error.issues.map((D) => D.message).join("；")}`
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
  const c = e.conflictSessions ?? [], i = c.find((D) => D.conflictId === n.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${n.conflictId}」，工程未做任何修改。`
    };
  const d = Je.safeParse(i);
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
  const m = qt.safeParse(
    e.autoApprovePolicy ?? _a
  );
  if (s && !m.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: ne(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const h = m.success ? m.data : _a, u = l.candidates.map(
    (D) => {
      const te = he.parse(D.patchPayload), Jt = D.origin === "hybrid_merged" && D.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, ea = Ca(
        e,
        te,
        D.origin,
        void 0,
        { allowHybridSynergy: Jt }
      );
      return Vt.parse({
        ...D,
        hasDestructiveDelete: ea.hasDestructiveDelete,
        hasNarrativeRewrite: ea.hasNarrativeRewrite,
        score: ea.score,
        patchPayload: te
      });
    }
  );
  u.sort((D, te) => te.score.weightedTotal !== D.score.weightedTotal ? te.score.weightedTotal - D.score.weightedTotal : D.origin === "hybrid_merged" && te.origin !== "hybrid_merged" ? -1 : te.origin === "hybrid_merged" && D.origin !== "hybrid_merged" ? 1 : D.candidateId.localeCompare(te.candidateId));
  const g = u.every(
    (D) => D.score.weightedTotal < 70 || D.score.hardViolations.length > 0
  ), _ = u[0], R = u[1], C = R ? _.score.weightedTotal - R.score.weightedTotal : _.score.weightedTotal, { rationaleZh: k, failingQcItemsZh: E } = ai(
    u,
    g,
    C,
    h
  ), I = Je.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: g ? null : _.candidateId,
    leadMargin: C,
    rationaleZh: k,
    ...E ? { failingQcItemsZh: E } : {},
    status: g ? "all_fail_qc" : l.status
  }), N = new Set(l.sourcePatches.map((D) => D.patchId)), T = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((D) => D.clipId) : l.sourcePatches.flatMap(
      (D) => kt(e, D).map((te) => te.clipId)
    )
  ), x = (e.pendingBotPatches ?? []).find((D) => {
    if (N.has(D.patchId)) return !1;
    const te = kt(e, D);
    return Ol(T, te);
  }), P = c.find((D) => D.conflictId === l.conflictId || !D.touchedKeys.some(
    (Jt) => T.has(Jt.clipId)
  ) ? !1 : D.status === "open" || D.status === "pending_decision" || D.status === "resolved" && D.baseRevision >= l.baseRevision);
  if (x || P)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: ne(
        { ...I, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let A, b;
  if (s) {
    if (h.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: ne(I, {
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
        needsMeCard: ne(I, {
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
        needsMeCard: ne(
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
        needsMeCard: ne(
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
        needsMeCard: ne(I, {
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
        needsMeCard: ne(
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
        needsMeCard: ne(I, {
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
        needsMeCard: ne(
          { ...I, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (R && C < h.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${C}（低于门槛 +${h.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: ne(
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
        needsMeCard: ne(I, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    A = _, b = `bot_auto:${n.arbiterActor}`;
  } else {
    const D = n.chosenCandidateId ?? I.recommendedCandidateId;
    if (A = u.find(
      (te) => te.candidateId === D
    ), !A)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String(D)}」。`
      };
    b = "human_manual";
  }
  if (A.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${A.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const $ = `aud_${re(`${l.conflictId}:${A.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, w = `snap_${re(`${$}:${e.revision}`).slice(0, 12)}`, X = pn.parse({
    snapshotId: w,
    conflictId: l.conflictId,
    auditId: $,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: W(e.tracks),
    nodeGraphs: W(e.nodeGraphs),
    luts: W(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: W(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: W(e.voiceProfiles) } : {},
    pendingBotPatches: W(e.pendingBotPatches ?? []),
    rolledBackProposals: W(l.sourcePatches)
  }), U = ao(
    e,
    {
      ...A.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), L = (U.pendingBotPatches ?? []).filter(
    (D) => !N.has(D.patchId)
  ), B = u.find(
    (D) => D.candidateId !== A.candidateId
  ), Ie = B ? `${A.score.weightedTotal} vs ${B.score.weightedTotal} (delta ${A.score.weightedTotal - B.score.weightedTotal >= 0 ? "+" : ""}${A.score.weightedTotal - B.score.weightedTotal})` : `${A.score.weightedTotal}/100`, Te = un.parse({
    auditId: $,
    conflictId: l.conflictId,
    resolvedBy: b,
    conflictingActors: [...new Set(l.sourcePatches.map((D) => D.authorBotId))],
    chosenCandidateId: A.candidateId,
    scoreDeltaSummary: Ie,
    rationaleZh: I.rationaleZh,
    preMergeSnapshotId: w,
    resolvedAtIso: r,
    appliedRevision: U.revision,
    policySnapshot: W(h)
  }), Pe = c.map(
    (D) => D.conflictId === l.conflictId ? Je.parse({
      ...I,
      status: "resolved",
      resolvedAuditId: $,
      updatedAtIso: r
    }) : D
  ), rt = (U.pendingNeedsMeCards ?? []).filter(
    (D) => D.conflictId !== l.conflictId
  ), dt = Oe.parse({
    ...U,
    pendingBotPatches: L,
    conflictSessions: Pe,
    conflictAuditLog: [...U.conflictAuditLog ?? [], Te],
    conflictSnapshots: [...(U.conflictSnapshots ?? []).slice(-19), X],
    pendingNeedsMeCards: rt
  }), mi = tt(
    dt.conflictAuditLog[dt.conflictAuditLog.length - 1]
  );
  for (const D of dt.conflictAuditLog ?? [])
    tt(D);
  for (const D of dt.conflictSnapshots ?? [])
    tt(D);
  return {
    ok: !0,
    resolvedBy: b,
    auditRecord: mi,
    chosenCandidate: A,
    project: dt
  };
}
const Pl = p({
  auditId: a().min(1),
  expectedRevision: Z,
  actor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function Wu(e, t) {
  const o = Date.now(), n = Pl.safeParse(t);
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
  const d = e.conflictAuditLog ?? [], l = d.findIndex((A) => A.auditId === r), m = l >= 0 ? d[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const h = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (A) => A.conflictId === m.conflictId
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
    (A) => A.snapshotId === m.preMergeSnapshotId
  );
  if (!g)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const _ = m.appliedRevision ?? g.baseRevision + 1, R = d.slice(l + 1).some((A) => !h.has(A.auditId));
  if (e.revision !== _ || R)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const C = Z.parse(e.revision + 1), k = /* @__PURE__ */ new Map();
  for (const A of g.pendingBotPatches)
    k.set(A.patchId, {
      ...W(A),
      expectedRevision: C,
      mode: "propose_only"
    });
  for (const A of g.rolledBackProposals)
    k.set(A.patchId, {
      ...W(A),
      expectedRevision: C,
      mode: "propose_only"
    });
  const E = Array.from(k.values()), I = (e.conflictSessions ?? []).map(
    (A) => A.conflictId === m.conflictId ? Je.parse({
      ...A,
      status: "rolled_back",
      baseRevision: C,
      sourcePatches: A.sourcePatches.map((b) => ({
        ...W(b),
        expectedRevision: C,
        mode: "propose_only"
      })),
      candidates: A.candidates.map((b) => ({
        ...W(b),
        patchPayload: {
          ...W(b.patchPayload),
          expectedRevision: C,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : A
  ), N = I.find(
    (A) => A.conflictId === m.conflictId
  ), T = (e.pendingNeedsMeCards ?? []).filter(
    (A) => A.conflictId !== m.conflictId
  ), x = N ? [
    ...T,
    ne(N, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : T, P = Oe.parse({
    ...e,
    revision: C,
    updatedAt: i,
    tracks: W(g.tracks),
    nodeGraphs: W(g.nodeGraphs),
    luts: W(g.luts),
    audioMixSpec: g.audioMixSpec ? W(g.audioMixSpec) : void 0,
    voiceProfiles: g.voiceProfiles ? W(g.voiceProfiles) : void 0,
    pendingBotPatches: E,
    conflictSessions: I,
    pendingNeedsMeCards: x,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const A of P.conflictAuditLog ?? [])
    tt(A);
  return {
    ok: !0,
    restoredSnapshotId: g.snapshotId,
    restoredProposalIds: g.rolledBackProposals.map((A) => A.patchId),
    elapsedMs: Date.now() - o,
    project: P
  };
}
function Ve(e, t, o, n) {
  try {
    const r = pe(e), s = pe(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: o,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function $l(e) {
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
function wl(e) {
  const t = [], o = Oe.safeParse(e);
  if (!o.success) {
    for (const C of o.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: C.path.join(".") || "project",
        message: C.message
      });
    return { valid: !1, issues: t };
  }
  const n = (C, k, E, I) => {
    C.has(k) ? t.push({
      code: "DUPLICATE_ID",
      path: E,
      message: `Duplicate ${I} id "${k}"`
    }) : C.add(k);
  }, r = e.settings.fps;
  e.playhead.value < 0 && t.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${e.playhead.value})`
  }), Ve(e.playhead.rate, r, "playhead.rate", t) || t.push({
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
    const E = /* @__PURE__ */ new Set();
    let I = !1;
    C.nodes.forEach((x, P) => {
      n(
        E,
        x.id,
        `nodeGraphs[${k}].nodes[${P}].id`,
        "CompositorNode"
      ), x.kind === "output" && (I = !0), x.kind === "lut_3d" && x.params.lutId !== null && (s.has(x.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${k}].nodes[${P}].params.lutId`,
        message: `LUT node "${x.id}" references missing CubeLut3D "${x.params.lutId}"`
      }));
    }), I || t.push({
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
      ), E.has(x.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${P}].fromNodeId`,
        message: `Edge "${x.id}" references missing fromNodeId "${x.fromNodeId}"`
      }), E.has(x.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${P}].toNodeId`,
        message: `Edge "${x.id}" references missing toNodeId "${x.toNodeId}"`
      }), x.fromNodeId === x.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${k}].edges[${P}]`,
        message: `Edge "${x.id}" forms a self-loop on node "${x.fromNodeId}"`
      });
    });
    const T = $l(C);
    T.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${k}].edges`,
      message: `NodeGraph "${C.id}" contains a cycle involving nodes: ${T.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  e.tracks.forEach((C, k) => {
    n(i, C.id, `tracks[${k}].id`, "Track"), C.markers.forEach((I, N) => {
      n(
        m,
        I.id,
        `tracks[${k}].markers[${N}].id`,
        "Marker"
      );
    });
    const E = [];
    if (C.clips.forEach((I, N) => {
      const T = `tracks[${k}].clips[${N}]`;
      if (n(d, I.id, `${T}.id`, "Clip"), I.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${T}.timelineStart.value`,
        message: `Clip "${I.id}" has negative timelineStart (${I.timelineStart.value})`
      }), Ve(
        I.timelineStart.rate,
        r,
        `${T}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${T}.timelineStart.rate`,
        message: `Clip "${I.id}" timelineStart.rate (${I.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), Ve(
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
          const A = F(
            I.timelineStart,
            I.sourceRange.duration
          );
          Dt(A), Dt(I.sourceRange), E.push({
            clipId: I.id,
            index: N,
            range: A
          });
        } catch (A) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${T}.timelineStart`,
            message: A instanceof Error ? A.message : String(A)
          });
        }
      I.nodeGraphId && !c.has(I.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${T}.nodeGraphId`,
        message: `Clip "${I.id}" references unknown nodeGraphId "${I.nodeGraphId}"`
      });
      const x = [], P = /* @__PURE__ */ new Set();
      I.takes.forEach((A, b) => {
        const $ = `${T}.takes[${b}]`;
        n(l, A.id, `${$}.id`, "TakeCandidate"), P.add(A.id), A.clipId !== I.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${$}.clipId`,
          message: `Take "${A.id}" has clipId "${A.clipId}" but belongs to clip "${I.id}"`
        }), A.status === "active" && x.push(A.id);
      }), x.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${T}.takes`,
        message: `Clip "${I.id}" has multiple active takes: ${x.join(", ")}`
      }), I.activeTakeId ? P.has(I.activeTakeId) ? x.includes(I.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${T}.activeTakeId`,
        message: `Clip "${I.id}" activeTakeId "${I.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${T}.activeTakeId`,
        message: `Clip "${I.id}" activeTakeId "${I.activeTakeId}" does not exist in clip.takes`
      }) : x.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${T}.activeTakeId`,
        message: `Clip "${I.id}" has active take "${x[0]}" but activeTakeId is unset`
      }), I.markers.forEach((A, b) => {
        n(
          m,
          A.id,
          `${T}.markers[${b}].id`,
          "Marker"
        );
      }), I.beatMarkers.forEach((A, b) => {
        const $ = `${T}.beatMarkers[${b}]`;
        n(u, A.id, `${$}.id`, "AudioBeatMarker"), Ve(A.time.rate, r, `${$}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${$}.time.rate`,
          message: `AudioBeatMarker "${A.id}" time.rate (${A.time.rate}) does not match project.settings.fps (${r})`
        });
      }), I.subtitleCues.forEach((A, b) => {
        const $ = `${T}.subtitleCues[${b}]`;
        if (n(h, A.id, `${$}.id`, "SubtitleCue"), A.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${$}.range.startTime.value`,
          message: `SubtitleCue "${A.id}" has negative start time`
        }), A.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${$}.range.duration.value`,
            message: `SubtitleCue "${A.id}" must have positive duration`
          });
        else
          try {
            Dt(A.range);
          } catch (w) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${$}.range`,
              message: w instanceof Error ? w.message : String(w)
            });
          }
        (!Ve(
          A.range.startTime.rate,
          r,
          `${$}.range.startTime.rate`,
          t
        ) || !Ve(
          A.range.duration.rate,
          r,
          `${$}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${$}.range`,
          message: `SubtitleCue "${A.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), C.kind === "video" || C.kind === "subtitle")
      for (let I = 0; I < E.length; I++)
        for (let N = I + 1; N < E.length; N++) {
          const T = E[I], x = E[N];
          if (T && x)
            try {
              Ea(T.range, x.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${k}].clips[${x.index}]`,
                message: `Clip "${x.clipId}" overlaps clip "${T.clipId}" on ${C.kind} track "${C.id}"`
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
  const g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((C, k) => {
    n(
      g,
      C.id,
      `generationBatches[${k}].id`,
      "GenerationBatch"
    ), C.variants.forEach((E, I) => {
      n(
        _,
        E.id,
        `generationBatches[${k}].variants[${I}].id`,
        "TakeVariant"
      );
    });
  });
  const R = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((C, k) => {
    n(
      R,
      C.id,
      `exportManifests[${k}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function oi(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function Dl(e, t, o) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(o) && o > 0 ? o : 24;
  return Math.max(1, Math.round(n / r * s));
}
const Ot = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function Yu(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), o = Dl(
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
  const n = /* @__PURE__ */ new Map(), r = (u, g) => {
    if (!Number.isFinite(u) || u < 0) return;
    const _ = Math.round(u), R = n.get(_);
    (R === void 0 || Ot[g] < Ot[R]) && n.set(_, g);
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
    const g = s[u], _ = Math.abs(g - t);
    if (_ > o) continue;
    const R = n.get(g);
    (l === null || _ < m || _ === m && h !== null && Ot[R] < Ot[h]) && (l = g, m = _, h = R);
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
function Xu(e) {
  const t = oi(e.fps), o = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const g = e.currentStartFrame - e.currentSourceInFrame, _ = 0, R = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, C = Math.max(
      _,
      g,
      R
    ), k = Math.max(C, e.currentEndFrame - t);
    let E = n, I = null;
    n < C ? (E = C, C === R && R > _ && R >= g ? I = "neighbor_bound" : C === g && g > 0 ? I = "source_in_bound" : n < 0 ? I = "timeline_zero" : I = "source_in_bound") : n > k && (E = k, I = "min_duration");
    const N = E - e.currentStartFrame, T = Math.max(0, e.currentSourceInFrame + N);
    return {
      clampedFrame: E,
      nextStartFrame: E,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: T,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: E !== n,
      clampReason: I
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
function gt(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ll(e, t) {
  const o = pe(e), n = pe(t);
  return o.num === n.num && o.den === n.den;
}
function Q(e, t) {
  return Ll(e.rate, t) ? { value: e.value, rate: t } : Ra(e, t, "nearest");
}
function de(e, t) {
  return Math.max(1, Q(e.sourceRange.duration, t).value);
}
function Qe(e, t) {
  return Math.max(0, Q(e.sourceRange.startTime, t).value);
}
function jt(e, t) {
  const o = Qe(e, t) + de(e, t);
  if (e.mediaRef.availableRange) {
    const r = Q(Dt(e.mediaRef.availableRange), t).value;
    return Math.max(o, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(o, Math.round(n)) : o;
}
function Fl(e) {
  return e === "take-candidates" ? "take" : e;
}
function we(e, t) {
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
function ni(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const o = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return o && o.length > 0 ? `media_${o}` : `media_${e.id}`;
}
function Eo(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Re(e) {
  e.sort((t, o) => t.timelineStart.value !== o.timelineStart.value ? t.timelineStart.value - o.timelineStart.value : t.id.localeCompare(o.id));
}
function Pt(e, t, o) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = Q(n.time, o);
    return {
      ...n,
      time: O(Math.max(0, r.value + t), o)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: F(
      O(
        Math.max(0, Q(n.range.startTime, o).value + t),
        o
      ),
      n.range.duration
    )
  })));
}
function ii(e) {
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
    let c = s.timelineStart.value + de(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && o.push({
        trackId: n.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + de(d, t));
    }
  }
  return o;
}
function si(e) {
  const t = e.settings.fps, o = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = ni(s);
        n.has(c) || n.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: Eo(s.mediaRef.kind),
          durationFrames: jt(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          n.has(d) || n.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: Eo(i.mediaRef.kind),
            durationFrames: jt(s, t)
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
function ri(e, t = {}) {
  const o = e.settings.fps;
  let r = Math.max(1, Math.round(o)) * 15;
  const s = [], c = [], i = [];
  for (const h of e.tracks) {
    const u = [];
    for (const g of h.clips) {
      const _ = Math.max(0, Q(g.timelineStart, o).value), R = de(g, o), C = _ + R, k = Qe(g, o), E = k + R;
      C > r && (r = C), u.push({
        clipId: g.id,
        label: g.name,
        mediaAssetId: ni(g),
        startFrame: _,
        endFrame: C,
        sourceInFrame: k,
        sourceOutFrame: E
      });
      for (const I of g.subtitleCues) {
        const N = Math.max(0, Q(I.range.startTime, o).value), T = Math.max(1, Q(I.range.duration, o).value), x = N + T;
        x > r && (r = x), c.push({
          cueId: I.id,
          startFrame: N,
          endFrame: x,
          text: I.text
        });
      }
      if (h.kind === "audio" && g.enabled)
        for (const I of g.beatMarkers) {
          const N = _t(g.timelineStart, I.time, o), T = Math.max(0, Q(N, o).value);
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
          const _ = Math.max(0, Q(g.time, o).value);
          i.push({
            frame: _,
            kind: g.beat.isDownbeat ? "downbeat" : "beat",
            strength: g.beat.strength
          });
        }
    }
    s.push({
      trackId: h.id,
      kind: Fl(h.kind),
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
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = ii(e), m = si(e);
  return yd.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: o,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, Q(e.playhead, o).value),
    selectedClipIds: d,
    tracks: s,
    subtitles: c,
    beatMarkers: i,
    availableMedia: m,
    gapsDetected: l
  });
}
class H extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function Aa(e, t) {
  for (const o of e) {
    const n = o.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: o, clip: o.clips[n], clipIndex: n };
  }
  return null;
}
function ke(e, t) {
  if (e.locked)
    throw new H({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function xo(e, t, o, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = F(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Ea(c, t))
        throw new H({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: o,
          operationIndex: n,
          messageZh: `片段 ${Be(o)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function No(e) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.tracks)
    for (const n of o.clips) t.add(n.id);
  return t;
}
function Mo(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let o = 2;
  for (; t.has(`${e}_part${o}`); )
    o += 1;
  const n = `${e}_part${o}`;
  return t.add(n), n;
}
function Ul(e, t, o, n, r) {
  const s = e.settings.fps, c = oi(s);
  switch (t.op) {
    case "split_clip": {
      const i = we(e.tracks, t.trackId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      ke(i, o);
      const d = i.clips.findIndex((x) => x.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const m = Q(l.timelineStart, s).value, h = de(l, s), u = m + h, g = t.atFrame - m, _ = u - t.atFrame;
      if (g < c || _ < c)
        throw new H({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: o,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const R = No(e), C = Mo(`${l.id}_part2`, R), k = Qe(l, s), E = {
        ...gt(l),
        sourceRange: F(
          O(k, s),
          O(g, s)
        ),
        timelineStart: O(m, s),
        markers: l.markers.filter(
          (x) => Q(x.time, s).value < t.atFrame
        )
      }, I = l.takes.map((x) => ({
        ...gt(x),
        id: `${x.id}_${C}`,
        clipId: C
      })), N = l.activeTakeId ? `${l.activeTakeId}_${C}` : null, T = {
        ...gt(l),
        id: C,
        name: `${l.name} (2)`,
        sourceRange: F(
          O(k + g, s),
          O(_, s)
        ),
        timelineStart: O(t.atFrame, s),
        activeTakeId: N,
        takes: I,
        markers: l.markers.filter(
          (x) => Q(x.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, E, T), Re(i.clips);
      return;
    }
    case "move_clip": {
      const i = Aa(e.tracks, t.clipId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const d = we(
        e.tracks,
        t.targetTrackId
      );
      if (!d)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (ke(i.track, o), d.id !== i.track.id && (ke(d, o), d.kind !== i.track.kind))
        throw new H({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new H({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = O(t.newStartFrame, s), m = F(
        l,
        i.clip.sourceRange.duration
      );
      xo(
        d,
        m,
        i.clip.id,
        o,
        d.id === i.track.id ? i.clip.id : void 0
      );
      const h = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, Pt(i.clip, h, s), d.id === i.track.id ? Re(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), d.clips.push(i.clip), Re(d.clips));
      return;
    }
    case "trim_clip": {
      const i = Aa(e.tracks, t.clipId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      ke(i.track, o);
      const d = i.clip, l = Q(d.timelineStart, s).value, m = de(d, s), h = l + m, u = Qe(d, s), g = u + m, _ = jt(d, s);
      let R = l, C = h, k = u, E = g;
      if (t.edge === "in") {
        const T = t.newFrame - l;
        R = t.newFrame, k = u + T;
      } else {
        const T = t.newFrame - h;
        C = t.newFrame, E = g + T;
      }
      const I = C - R;
      if (R < 0 || k < 0 || E > _ || I < c)
        throw new H({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: o,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const N = F(
        O(R, s),
        O(I, s)
      );
      xo(
        i.track,
        N,
        d.id,
        o,
        d.id
      ), d.timelineStart = O(R, s), d.sourceRange = F(
        O(k, s),
        O(I, s)
      ), Re(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = we(e.tracks, t.trackId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      ke(i, o);
      const d = i.clips.findIndex((u) => u.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const m = de(l, s), h = Q(l.timelineStart, s).value + m;
      i.clips.splice(d, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= h) {
          const g = Math.max(0, u.timelineStart.value - m), _ = g - u.timelineStart.value;
          u.timelineStart = O(g, s), Pt(u, _, s);
        }
      Re(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = we(e.tracks, t.trackId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (ke(i, o), t.durationFrames < c || t.atFrame < 0)
        throw new H({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: o,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = n.find(
        (R) => R.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new H({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: o,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new H({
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
        let R = 0;
        for (const C of i.clips)
          R = Math.max(
            R,
            C.timelineStart.value + de(C, s)
          );
        l = R;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const R = F(
          O(l, s),
          O(t.durationFrames, s)
        );
        if (i.clips.some(
          (k) => Ea(
            F(k.timelineStart, k.sourceRange.duration),
            R
          )
        )) {
          for (const k of i.clips)
            if (k.timelineStart.value + de(k, s) > l) {
              const I = k.timelineStart.value + t.durationFrames;
              k.timelineStart = O(I, s), Pt(k, t.durationFrames, s);
            }
        }
      }
      const m = No(e), h = Mo(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), g = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), _ = {
        id: h,
        name: d?.label ?? "新增镜头",
        sourceRange: F(
          O(0, s),
          O(t.durationFrames, s)
        ),
        timelineStart: O(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: u,
          availableRange: F(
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
      i.clips.push(_), Re(i.clips);
      return;
    }
    case "close_gaps": {
      const i = we(e.tracks, t.trackId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      ke(i, o), Re(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const m = de(l, s), h = d - l.timelineStart.value;
        h !== 0 && (l.timelineStart = O(d, s), Pt(l, h, s)), d += m;
      }
      return;
    }
    case "snap_to_beats": {
      const i = we(e.tracks, t.trackId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      ke(i, o);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const g of u.clips)
            for (const _ of g.beatMarkers)
              d === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, Q(_t(g.timelineStart, _.time, s), s).value)
              );
      if (l.sort((u, g) => u - g), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      Re(i.clips);
      const h = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const g = i.clips[u];
        if (m && !m.has(g.id)) continue;
        const _ = g.timelineStart.value, R = de(g, s), C = _ + R;
        let k = null, E = 1 / 0;
        for (const I of l) {
          const N = Math.abs(I - C);
          N <= h && N < E && (E = N, k = I);
        }
        if (k !== null && k !== C) {
          const I = i.clips[u + 1], N = k - _, T = jt(g, s), x = Qe(g, s);
          if (N >= c && x + N <= T)
            if (I) {
              const A = I.timelineStart.value + de(I, s) - k, b = k - I.timelineStart.value, $ = Qe(I, s) + b;
              A >= c && $ >= 0 && (g.sourceRange = F(
                O(x, s),
                O(N, s)
              ), I.timelineStart = O(k, s), I.sourceRange = F(
                O($, s),
                O(A, s)
              ));
            } else
              g.sourceRange = F(
                O(x, s),
                O(N, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((u) => u.kind === "subtitle");
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: o,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (ke(i, o), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new H({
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
          sourceRange: F(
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
      const l = t.cueId ?? `cue_${re(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: F(
          O(t.startFrame, s),
          O(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, h = d.subtitleCues.findIndex(
        (u) => u.id === l
      );
      h >= 0 ? d.subtitleCues.splice(h, 1, m) : d.subtitleCues.push(m), d.subtitleCues.sort(
        (u, g) => Bi(u.range.startTime, g.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = we(e.tracks, t.trackId);
      if (!i)
        throw new H({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new H({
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
function di(e, t, o) {
  const n = gt(e), r = si(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      Ul(
        n,
        t[l],
        l,
        r,
        o
      );
  } catch (l) {
    if (l instanceof H)
      return l.failure;
    throw l;
  }
  const s = wl(n), c = ii(n), i = s.issues.filter(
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
function Bl(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function Qu(e, t) {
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
  const r = Cd.safeParse(t);
  if (!r.success) {
    const I = r.error.issues.some(
      (N) => Bl(N.path)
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
  const c = di(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = re(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, m = s.operations.filter(
    (I) => I.op === "ripple_delete_clip"
  ), h = m.length > 0;
  let u = null;
  if (h) {
    const I = m.map((T) => {
      const x = Aa(e.tracks, T.clipId);
      return x ? x.clip.name : Be(T.clipId);
    }), N = De[s.role];
    u = ie.parse({
      decisionId: `needsme_tl_${d}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${N.displayNameZh} 请求波纹删除 ${I.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const g = yn.parse({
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
  }), _ = De[s.role], R = {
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
  }, k = Oe.parse({
    ...gt(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((I) => I.botId !== s.botId),
      R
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
  }), E = ri(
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
    simulatedSnapshot: E,
    project: k,
    elapsedMs: Date.now() - o
  };
}
function Ju(e, t) {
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
  const r = di(
    e,
    o.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = Oe.parse({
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
  }), d = ri(i);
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
const Zl = p({
  shotId: a().trim().min(1),
  shotTitle: a().default(""),
  prompt: a().default(""),
  shotSemanticClass: Nn.optional(),
  requiresImageToVideo: y().optional(),
  videoIntent: Va.optional(),
  startImageUrl: a().trim().min(1).optional(),
  endImageUrl: a().trim().min(1).optional(),
  referenceImageUrls: S(a().trim().min(1)).optional(),
  referenceVideoUrls: S(a().trim().min(1)).optional(),
  referenceAudioUrls: S(a().trim().min(1)).optional(),
  durationSec: f().finite().optional(),
  resolution: Od.optional(),
  preferredStrengthTags: S(En).optional(),
  dispatchMode: An.optional(),
  modelPool: Ba.optional(),
  catalog: S(Wt).optional(),
  hasConfiguredFalKey: y().default(!0),
  offlineMode: y().default(!1),
  remainingBudgetUsd: f().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: y().default(!1)
}).strict(), Vl = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), Gl = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], Hl = [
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
], jl = [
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
], Kl = [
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
function zl(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? Gl.some((o) => o.test(t)) ? "brand_endcard" : Hl.some((o) => o.test(t)) ? "infographic_motion" : jl.some((o) => o.test(t)) ? "title_typography" : Kl.some((o) => o.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function ql(e, t, o) {
  if (o && o.length > 0)
    return o;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function Oo(e, t, o, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return o && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function $t(e) {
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
function ep(e) {
  const t = Zl.parse(e), o = t.modelPool ?? Ud, n = zl({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (Vl.has(n) && o.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return $e.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${$t(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return $e.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${$t(n)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return $e.parse({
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
    return $e.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const i = Bd(
    o.customFalEndpoints,
    t.catalog ?? Yt
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), l = !!(t.startImageUrl || t.endImageUrl), m = n === "still_reference" ? "image" : "video", h = t.videoIntent ?? (d ? "reference-to-video" : l || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = h === "image-to-video";
  let g = i.filter((L) => !c.has(L.modelId) || L.modality !== m || L.category === "vision" || L.category === "llm" ? !1 : Ga(L.modelId) ? m === "video" && Ha(L.modelId) === h : h === "text-to-video" || h === "image-to-video");
  if (u) {
    const L = g.filter((B) => B.supportsImageToVideo);
    L.length > 0 && (g = L);
  }
  if (g.length === 0)
    return $e.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${m === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const _ = g.flatMap((L) => {
    const B = Ld(L.modelId, { ...t, catalogEntry: L });
    return B === null ? [] : [{ entry: L, cost: B }];
  }), R = _.length < g.length, C = R ? "报价未知的 fal 模型已跳过。" : "", k = t.remainingBudgetUsd ?? 1 / 0, E = _.filter(({ cost: L }) => L <= k + 1e-12);
  if (E.length === 0) {
    const L = _.length > 0 ? `当前剩余额度（$${k.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return $e.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...R ? { pricingUnknown: R } : {},
      rationaleZh: `${L}${C}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const I = `${t.shotTitle} ${t.prompt}`, N = ql(
    n,
    I,
    t.preferredStrengthTags
  ), T = E.sort((L, B) => {
    const Ie = s.has(L.entry.modelId) ? 12 : 0, Te = s.has(B.entry.modelId) ? 12 : 0, Pe = Oo(B.entry, N, u, B.cost) + Te - (Oo(L.entry, N, u, L.cost) + Ie);
    return Pe !== 0 ? Pe : L.entry.modelId.localeCompare(B.entry.modelId);
  }), x = t.dispatchMode ?? o.defaultDispatchMode, P = Math.min(3, Math.max(1, o.maxConcurrentCompareModels)), A = x === "multi_model" ? P : 1, b = [];
  let $ = 0;
  for (const { entry: L, cost: B } of T) {
    if (b.length >= A) break;
    $ + B > k + 1e-12 || (b.push(L), $ += B);
  }
  const w = Number($.toFixed(6)), X = b.length >= 2 ? "fal_multi_model_compare" : "fal_single", U = b.map((L) => L.displayName).join("、");
  return $e.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: X,
    selectedModelIds: b.map((L) => L.modelId),
    estimatedCostUsd: w,
    ...R ? { pricingUnknown: R } : {},
    rationaleZh: (X === "fal_multi_model_compare" ? `识别为「${$t(n)}」，从用户已勾选模型池中并发选择 ${b.length} 路模型对比（${U}），合计预估 $${w.toFixed(2)}。` : `识别为「${$t(n)}」，从用户已勾选模型池中按需选用「${U}」，预估 $${w.toFixed(2)}。`) + C
  });
}
const Wl = 65536;
p({
  text: a().min(1).max(Wl)
}).strict();
p({
  ok: y(),
  error: a().optional()
}).strict();
const Yl = v([
  "user",
  "virtual_group",
  "side_chat",
  "group_member_mirror"
]), Xl = v([
  "user",
  "assistant",
  "bot",
  "system"
]), Ql = p({
  seq: f().int().min(0),
  entryId: a().min(1),
  source: Yl,
  senderId: a().min(1),
  senderName: a().min(1),
  role: Xl,
  content: a(),
  createdAtIso: a().min(1),
  rootUserMessageId: a().min(1).optional(),
  hopIndex: f().int().min(0).optional(),
  fingerprint: a().min(1),
  roomMessageId: a().min(1).optional(),
  orcaChatId: a().min(1).optional()
}).strict();
p({
  schemaVersion: M(1).default(1),
  projectId: a().min(1),
  nextSeq: f().int().min(0),
  entries: S(Ql),
  memberCursors: j(a().min(1), f().int().min(0)).default({}),
  updatedAtIso: a().min(1).optional()
}).strict();
p({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  paused: y().default(!1),
  isDefaultLead: y().optional()
}).strict();
const Jl = p({
  memberId: a().min(1),
  memberName: a().min(1),
  hopIndex: f().int().min(0),
  turnTag: a().min(1).optional(),
  chainId: a().min(1).optional(),
  startedAtMs: f().int().nonnegative().optional()
}).strict();
p({
  projectId: a().min(1),
  activeChainId: a().min(1).nullable(),
  hopCount: f().int().min(0),
  maxHops: f().int().min(1),
  queuedTargets: S(a().min(1)),
  activeRelays: S(Jl),
  cancelled: y(),
  stoppedReason: a().min(1).optional(),
  updatedAtIso: a().min(1)
}).strict();
const em = /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi;
Object.freeze([
  ...Zn.map(
    (e) => new RegExp(
      e.source,
      e.flags.includes("g") ? e.flags : `${e.flags}g`
    )
  ),
  em
]);
const tm = 85, ci = [
  "D1_composition",
  "D2_color_lut",
  "D3_kinetic_type",
  "D4_rhythm_av",
  "D5_hook_arc",
  "D6_visual_purity"
], am = v(ci), om = Object.freeze({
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
}), nm = p({
  meanYavg: f().finite().min(0).max(255),
  clipHighRatio: f().finite().min(0).max(1),
  maxSceneLumaJump: f().finite().min(0).max(255)
}).strict(), im = p({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  meanBeatOffsetFrames: f().finite().min(0)
}).strict(), li = p({
  blackFrameRatio: f().finite().min(0).max(1),
  colorbarOrSyntheticDetected: y(),
  overlayCollisionCount: f().int().min(0),
  rawPromptLeakDetected: y(),
  missingClipDetected: y().default(!1),
  testsrc2Detected: y().default(!1),
  primitiveCgDetected: y().default(!1),
  lumaStats: nm,
  audioStats: im
}).strict(), Ge = p({
  maxPoints: f().finite().positive(),
  floorPoints: f().finite().nonnegative(),
  earnedPoints: f().finite().min(0),
  passedFloor: y(),
  notesZh: a().min(1).optional()
}).strict().refine(
  (e) => e.floorPoints <= e.maxPoints && e.earnedPoints <= e.maxPoints,
  {
    message: "Dimension floorPoints and earnedPoints must not exceed maxPoints"
  }
), sm = p({
  D1_composition: Ge,
  D2_color_lut: Ge,
  D3_kinetic_type: Ge,
  D4_rhythm_av: Ge,
  D5_hook_arc: Ge,
  D6_visual_purity: Ge
}).strict(), rm = v(["S", "A", "B", "REJECT"]), dm = Se([
  M(0),
  M(1),
  M(2)
]), cm = p({
  clipId: a().min(1),
  timecodeRange: a().min(1),
  ownerRoleKey: a().min(1),
  dimensionKey: am.optional(),
  issueZh: a().min(1),
  exactFixPrescriptionZh: a().min(1)
}).strict(), tp = p({
  round: dm,
  totalScore: f().finite().min(0).max(100),
  gradeTier: rm,
  purityHardGatePassed: y(),
  passedReleaseGate: y(),
  purityViolationReasonsZh: S(a().min(1)).default([]),
  dimensions: sm,
  telemetry: li,
  surgicalCritiques: S(cm),
  summaryZh: a().min(1).optional()
}).strict().superRefine((e, t) => {
  let o = 0, n = !0;
  for (const d of ci) {
    const l = om[d], m = e.dimensions[d];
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
    const h = m.earnedPoints >= l.floorPoints;
    m.passedFloor !== h && t.addIssue({
      code: V.custom,
      path: ["dimensions", d, "passedFloor"],
      message: `Dimension ${d} passedFloor must match earnedPoints >= ${l.floorPoints}`
    }), h || (n = !1), o += m.earnedPoints;
  }
  const r = Math.round(o * 100) / 100;
  Math.abs(e.totalScore - r) > 0.01 && t.addIssue({
    code: V.custom,
    path: ["totalScore"],
    message: `totalScore (${e.totalScore}) does not match dimension sum (${r})`
  });
  const s = lm(e.telemetry);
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
  const c = s.passed && e.purityHardGatePassed && e.totalScore >= tm && n;
  e.passedReleaseGate !== c && t.addIssue({
    code: V.custom,
    path: ["passedReleaseGate"],
    message: `passedReleaseGate (${String(e.passedReleaseGate)}) violates purity/score/floor invariants`
  });
  let i;
  !s.passed || e.totalScore < 75 ? i = "REJECT" : n ? e.totalScore >= 90 ? i = "S" : e.totalScore >= 85 ? i = "A" : i = "B" : i = "B", e.gradeTier !== i && t.addIssue({
    code: V.custom,
    path: ["gradeTier"],
    message: `gradeTier ("${e.gradeTier}") does not match expected tier ("${i}")`
  });
});
function lm(e) {
  const t = li.parse(e), o = [], n = [];
  return t.testsrc2Detected && (o.push("TESTSRC2_DETECTED"), n.push("检测到测试信号画面（testsrc2），严禁作为成片交付。")), t.colorbarOrSyntheticDetected && (o.push("COLORBAR_OR_SYNTHETIC_DETECTED"), n.push("检测到彩条或占位合成图（colorbar/synthetic），必须替换为真实媒体镜头。")), t.missingClipDetected && (o.push("MISSING_CLIP_DETECTED"), n.push("存在未绑定实拍或生成素材的缺失镜头（missing）。")), t.blackFrameRatio > 0 && (o.push("BLACK_FRAME_DETECTED"), n.push(
    `检测到黑帧占比 ${(t.blackFrameRatio * 100).toFixed(2)}% > 0%，必须裁剪或补帧。`
  )), t.overlayCollisionCount > 0 && (o.push("OVERLAY_COLLISION_DETECTED"), n.push(
    `检测到 ${t.overlayCollisionCount} 处字幕/标题/标签安全区重叠碰撞。`
  )), t.rawPromptLeakDetected && (o.push("RAW_PROMPT_LEAK_DETECTED"), n.push("检测到原始提示词文本泄漏到成片画面或字幕层。")), t.primitiveCgDetected && (o.push("PRIMITIVE_TOY_CG_VETO"), n.push(
    "检测到基础几何体或黑底线框拼装英雄主体（Primitive Toy-CG），必须替换为 AI 实拍/生成素材或 Studio PBR .glb 模型。"
  )), {
    passed: o.length === 0,
    violationCodes: o,
    reasonsZh: n
  };
}
const ap = 5, mm = v(["ADOPTED", "ROLLED_BACK"]), um = p({
  ruleId: a().min(1),
  createdAtIso: a().min(1),
  scopeTag: a().min(1),
  problemClass: a().min(1),
  hypothesisZh: a().min(1),
  actionableDirectiveZh: a().trim().min(1).max(140),
  beforeScore: f().finite().min(0).max(100),
  afterScore: f().finite().min(0).max(100),
  rollbackSnapshotHash: a().min(1),
  status: mm
}).strict();
p({
  schemaVersion: M(1),
  updatedAtIso: a().min(1),
  snapshotHash: a().min(1),
  rules: S(um)
}).strict();
export {
  $l as $,
  Ho as A,
  dl as ALLOWED_MUTATE_BOT_TOOLS,
  Wc as AgentModelOptionSchema,
  cl as AllowedMutateBotToolSchema,
  pe as B,
  Vn as BROADCAST_MENTION_ALIASES,
  ja as BUILTIN_DIRECTOR_SKILL_IDS,
  Zd as BuiltinDirectorSkillIdSchema,
  Am as C,
  sl as ClientRoleSpecSchema,
  Eu as CreateClientHostedTeamInputSchema,
  xu as CreateClientHostedTeamResultSchema,
  rl as CreatedClientRoleRecordSchema,
  xa as D,
  fl as DEFAULT_BUILTIN_OVS_SKILLS,
  Lm as DEFAULT_UNKNOWN_PRICING_CEILING_USD,
  Xt as DIRECTOR_SKILLS_CATALOG,
  ye as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Hd as DirectorSkillCatalogEntrySchema,
  Gd as DirectorSkillUpstreamSourceSchema,
  Yi as E,
  tl as EnsureSessionFailureSchema,
  Qc as EnsureSessionInputSchema,
  yu as EnsureSessionResultSchema,
  el as EnsureSessionSuccessSchema,
  Ua as F,
  Cm as G,
  Od as H,
  Ru as HostSkillDescriptorSchema,
  Vo as I,
  qc as InstalledAgentEngineSchema,
  ue as J,
  Ra as K,
  Vd as KNOWN_SELECTABLE_SKILL_IDS,
  go as KnownSelectableSkillIdSchema,
  ad as L,
  Nu as LocalRoleSoulStateSchema,
  ki as M,
  Di as MATH_EXPLAINER_TEMPLATES,
  Mi as MATH_EXPLAINER_TEMPLATE_IDS,
  Im as ManimConnectorProbeResultSchema,
  Pi as MathExplainerEdgeSchema,
  Oi as MathExplainerNodeSchema,
  Ke as MathExplainerSceneSchema,
  Po as MathExplainerTemplateIdSchema,
  Yc as MemberSessionStateSchema,
  Xc as MemberSessionSummarySchema,
  Pu as MutateBotToolsInputSchema,
  $u as MutateBotToolsResultSchema,
  km as N,
  xe as O,
  Hm as OVS_UNIVERSAL_PROVIDER_TOOL_DEFINITIONS,
  aa as OVS_UNIVERSAL_PROVIDER_TOOL_NAMES,
  zc as OrchestrationHostEnvironmentSchema,
  wn as OvsChatActionSchema,
  yt as P,
  Oe as ProjectDocumentSchema,
  hl as ProjectSettingsSchema,
  xr as ProviderAssetKindSchema,
  Rr as ProviderAuthStatusSchema,
  Fm as ProviderAuthVerifyResultSchema,
  Vm as ProviderInvokeOutputAssetSchema,
  Er as ProviderModelDescriptorSchema,
  Um as ProviderModelSchemaResultSchema,
  hn as ProviderModelSourceSchema,
  Uo as Q,
  Y as R,
  Du as RED_LINES_ANY_LEVEL_GLOBAL_RE,
  ul as RED_LINES_ANY_LEVEL_RE,
  vt as ReasoningEffortLevelSchema,
  Jc as RecoverableActionKindSchema,
  Qn as RecoverableActionSchema,
  Cu as RenameSessionResultSchema,
  il as ResolveRuntimeApprovalInputSchema,
  Tu as ResolveRuntimeApprovalResultSchema,
  jo as S,
  Mu as SaveLocalRoleSoulInputSchema,
  Ou as SaveLocalRoleSoulResultSchema,
  Gm as SchemaValidationIssueSchema,
  Jn as SendTurnDeliveryModeSchema,
  nl as SendTurnFailureSchema,
  al as SendTurnInputSchema,
  Au as SendTurnResultSchema,
  ol as SendTurnSuccessSchema,
  zi as T,
  qi as U,
  Nr as UniversalApprovalRequestSchema,
  La as UniversalAssetModalitySchema,
  Bm as UniversalProviderSearchQuerySchema,
  Zm as UniversalProviderSearchResultSchema,
  Na as V,
  Tm as W,
  Rm as X,
  Wi as Y,
  Ea as Z,
  Pa as _,
  oe as a,
  Ba as a$,
  Zi as a0,
  bm as a1,
  nd as a2,
  De as a3,
  si as a4,
  Yu as a5,
  Be as a6,
  oi as a7,
  Xu as a8,
  _a as a9,
  Yt as aA,
  Dd as aB,
  ju as aC,
  Hu as aD,
  zm as aE,
  Rd as aF,
  Wt as aG,
  Ne as aH,
  Gc as aI,
  re as aJ,
  hi as aK,
  Zo as aL,
  io as aM,
  ru as aN,
  Ku as aO,
  Bs as aP,
  Zs as aQ,
  Oa as aR,
  wm as aS,
  ms as aT,
  us as aU,
  bs as aV,
  ks as aW,
  ri as aX,
  Qu as aY,
  Ju as aZ,
  st as a_,
  ci as aa,
  om as ab,
  Ht as ac,
  Bt as ad,
  bo as ae,
  du as af,
  At as ag,
  su as ah,
  au as ai,
  so as aj,
  ao as ak,
  ym as al,
  Ud as am,
  Bd as an,
  za as ao,
  ap,
  tp as aq,
  Pm as ar,
  $m as as,
  Yo as at,
  Em as au,
  Mm as av,
  Mn as aw,
  Ha as ax,
  Pd as ay,
  Wm as az,
  ct as b,
  ep as b0,
  qt as b1,
  Wr as b2,
  jm as b3,
  Km as b4,
  jr as b5,
  zu as b6,
  Nl as b7,
  qu as b8,
  Wu as b9,
  nu as bA,
  yi as bB,
  tu as bC,
  gm as bD,
  fu as bE,
  Fn as bF,
  Qt as bG,
  So as bH,
  me as bI,
  hu as bJ,
  it as bK,
  iu as bL,
  hm as bM,
  Dm as bN,
  vm as bO,
  Yn as bP,
  uc as ba,
  Rc as bb,
  mu as bc,
  Ic as bd,
  cu as be,
  eu as bf,
  vu as bg,
  Su as bh,
  gu as bi,
  ku as bj,
  bu as bk,
  Iu as bl,
  _u as bm,
  Nm as bn,
  ou as bo,
  pu as bp,
  va as bq,
  he as br,
  Do as bs,
  fc as bt,
  fm as bu,
  wu as buildOvsContextHeader,
  As as bv,
  fi as bw,
  ie as bx,
  Ln as by,
  xm as bz,
  Kt as c,
  mt as containsPlaintextApiCredential,
  Vu as createBlankStudioProject,
  Gu as createInitialProject,
  Zu as createStandaloneProvider,
  Ti as d,
  Ni as detectMathExplainerInjection,
  Ci as e,
  _c as extractRawMentionHandles,
  gl as f,
  fa as findForbiddenPrototypeKey,
  Jm as formatOvsChatContext,
  es as g,
  Ym as getDirectorSkillById,
  Xm as getDirectorSkillsForRole,
  _m as getMathExplainerTemplate,
  F as h,
  Lu as hasRedLinesHeading,
  Fu as hasUnclosedCodeFence,
  O as i,
  Kd as isBuiltinDirectorSkillId,
  ua as isGroupProxySessionId,
  Ja as isStrictCliIdentifier,
  $d as j,
  qm as k,
  Go as l,
  Ma as m,
  Qm as matchExplicitDirectorSkillIdInText,
  qo as n,
  Wo as o,
  uu as orcaHistoryFingerprint,
  ta as p,
  Tc as parseOrcaCreatorTurn,
  Qd as parseOvsActionsFromReply,
  zo as q,
  Om as r,
  Bu as reconstructRoleSoulMarkdown,
  lu as routeRoomMessage,
  Ae as s,
  Uu as splitRoleSoulSections,
  Xe as stripOrcaSessionPrefix,
  ed as t,
  Bi as u,
  wl as v,
  Sm as w,
  Dt as x,
  td as y,
  _t as z
};
