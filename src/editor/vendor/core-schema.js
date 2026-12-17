/* Bundled offline from IcestoneTech/video-studio-core@c40f20e52d73e9434c3722e76c3987d998444e8d (@ovs/workbench-ui) */
import { s as o, e as v, o as g, n as p, b as T, a as b, c as Fn, Z as Q, r as G, u as Se, d as be, l as O, t as Dn, f as Pe } from "./zod-vendor.js";
const Tt = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Ln = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], Un = v(Ln), Bn = g({
  enabled: T().default(!1),
  intensity: p().finite().min(0).max(5).default(1.2),
  luminanceThreshold: p().finite().min(0).max(1).default(0.35),
  radius: p().finite().min(0).max(2).default(0.65)
}).strict(), Zn = g({
  enabled: T().default(!1),
  intensity: p().finite().min(0).max(1).default(0.35),
  delayMinSec: p().finite().min(0).max(10).default(0.4),
  delayMaxSec: p().finite().min(0).max(10).default(1.2)
}).strict(), Vn = g({
  enabled: T().default(!1),
  opacity: p().finite().min(0).max(1).default(0.18),
  premultiply: T().default(!0)
}).strict(), Gn = g({
  enabled: T().default(!1),
  focusDistance: p().finite().min(0).max(1).default(0.02),
  focalLength: p().finite().min(1e-3).max(1).default(0.045),
  bokehScale: p().finite().min(0).max(12).default(2.4)
}).strict(), Hn = g({
  enabled: T().default(!1),
  offset: p().finite().min(0).max(1).default(0.32),
  darkness: p().finite().min(0).max(1).default(0.55)
}).strict(), Kn = g({
  enabled: T().default(!1),
  density: p().finite().min(0).max(1).default(0.92),
  decay: p().finite().min(0).max(1).default(0.9),
  weight: p().finite().min(0).max(1).default(0.38),
  exposure: p().finite().min(0).max(2).default(0.55)
}).strict(), Dt = g({
  bloom: Bn.default({}),
  glitch: Zn.default({}),
  noise: Vn.default({}),
  depthOfField: Gn.default({}),
  vignette: Hn.default({}),
  godRays: Kn.default({})
}).strict(), Dc = Object.freeze(
  Dt.parse({})
);
function Lc(e) {
  return Dt.parse(e ?? {});
}
const zn = g({
  presetId: Un,
  headline: o().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: o().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: Tt.default("#38BDF8"),
  cameraOrbitDeg: p().finite().min(-180).max(180).default(24),
  fov: p().finite().min(20).max(110).default(45),
  fontScale: p().finite().min(0.4).max(3).default(1),
  postprocessing: Dt.default({}),
  durationSec: p().finite().min(0.5).max(30).default(3)
}).strict(), jn = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], qn = v(
  jn
), Wn = g({
  label: o().trim().min(1).max(24),
  value: p().finite().min(0).max(1e6)
}).strict(), Yn = g({
  title: o().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: o().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: Tt.default("#38BDF8"),
  secondaryColor: Tt.default("#A78BFA"),
  textColor: Tt.default("#F8FAFC"),
  bpm: p().finite().min(40).max(240).default(120),
  beatTimesSec: b(p().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: b(o().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: b(Wn).min(1).max(8).default([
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
  transparentBg: T().default(!0)
}).strict(), Uc = g({
  templateId: qn,
  params: Yn.default({})
}).strict(), Xn = o().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Qn = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function ta(e, t = "$", a = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || a.has(e))
    return null;
  if (a.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = ta(e[n], `${t}[${n}]`, a);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (Qn.has(n))
      return `${t}.${n}`;
    const r = e[n], s = ta(r, `${t}.${n}`, a);
    if (s) return s;
  }
  return null;
}
const Jn = Object.freeze([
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
function ei(e) {
  for (const t of Jn)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Ue(e, t) {
  return o().trim().min(e).max(t).superRefine((a, n) => {
    const r = ei(a);
    r && n.addIssue({
      code: Q.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const aa = o().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), ti = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], uo = v(ti), ai = g({
  id: aa,
  label: Ue(1, 48),
  layer: p().int().min(0).max(5).optional()
}).strict(), oi = g({
  from: aa,
  to: aa,
  label: Ue(0, 32).optional()
}).strict(), ni = b(p().finite().min(-1e6).max(1e6)).min(1).max(6), ii = g({
  templateId: uo,
  title: Ue(1, 120).default("公式与架构推导"),
  subtitle: Ue(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: b(Ue(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: b(Ue(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: b(ai).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: b(oi).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: b(ni).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: Xn.default("#38BDF8"),
  durationSec: p().finite().min(0.5).max(30).default(4),
  preferManim: T().optional()
}).strict(), Be = Fn().superRefine((e, t) => {
  const a = ta(e);
  a && t.addIssue({
    code: Q.custom,
    message: `Forbidden prototype pollution key at ${a}`
  });
}).pipe(ii), Bc = g({
  available: T(),
  healthy: T(),
  version: o().max(120).nullable(),
  binaryPath: o().max(512).nullable(),
  reason: o().max(400),
  checkedAt: o().min(1).max(64)
}).strict();
function It(e) {
  return Object.freeze(Be.parse(e));
}
const si = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: It({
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
    sceneSchema: Be
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: It({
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
    sceneSchema: Be
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: It({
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
    sceneSchema: Be
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: It({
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
    sceneSchema: Be
  })
]), ri = new Map(
  si.map((e) => [e.id, e])
);
function Zc(e) {
  const t = uo.parse(e), a = ri.get(t);
  if (!a)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return a;
}
const qe = 1e-6, rt = Number.MAX_SAFE_INTEGER, j = g({
  value: p().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: p().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(qe, {
    message: `RationalTime.rate must be >= ${qe}`
  }).max(rt, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), se = g({
  startTime: j,
  duration: j.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), di = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function We(e) {
  return e < 0n ? -e : e;
}
function mo(e, t) {
  let a = We(e), n = We(t);
  for (; n !== 0n; ) {
    const r = a % n;
    a = n, n = r;
  }
  return a === 0n ? 1n : a;
}
function ci(e, t) {
  return e === 0n || t === 0n ? 0n : We(e / mo(e, t) * t);
}
function Ye(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = t < 0n ? -1n : 1n, n = e * a, r = We(t), s = mo(n, r);
  return { num: n / s, den: r / s };
}
function le(e) {
  if (!Number.isFinite(e) || e < qe || e > rt)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${qe}, ${rt}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of di)
    if (Math.abs(e - l.approx) < 1e-6)
      return Ye(l.num, l.den);
  const t = e.toString().toLowerCase(), [a = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", d = ""] = a.split("."), i = BigInt(s + d);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const c = r - d.length;
  return c >= 0 ? { num: i * 10n ** BigInt(c), den: 1n } : Ye(i, 10n ** BigInt(-c));
}
function Ze(e, t) {
  const a = Number(e);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return a;
}
function Ie(e) {
  j.parse(e);
  const t = le(e.rate);
  return Ye(BigInt(e.value) * t.den, t.num);
}
function M(e, t) {
  return j.parse({ value: e, rate: t });
}
function U(e, t) {
  return se.parse({ startTime: e, duration: t });
}
function pa(e, t, a) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return a === "floor" ? e < 0n ? n - 1n : n : a === "ceil" ? e > 0n ? n + 1n : n : We(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function fa(e, t, a = "nearest") {
  j.parse(e);
  const n = le(t), r = le(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, d = n.den * r.num, i = pa(s, d, a);
  return {
    value: Ze(i, "rescaleRationalTime"),
    rate: t
  };
}
function li(e, t) {
  const a = Ie(e), n = Ie(t), r = a.num * n.den, s = n.num * a.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function po(e, t, a, n) {
  j.parse(e), j.parse(t);
  const r = le(e.rate), s = le(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + a * BigInt(t.value), h = {
      value: Ze(u, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? h : fa(h, n, "nearest");
  }
  const d = Ie(e), i = Ie(t), c = Ye(
    d.num * i.den + a * i.num * d.den,
    d.den * i.den
  );
  if (n !== void 0) {
    const u = le(n), h = c.num * u.num, _ = c.den * u.den, x = pa(h, _, "nearest");
    return {
      value: Ze(x, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = ci(r.num, s.num), m = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(m) && c.num * l % c.den === 0n) {
    const u = c.num * l / c.den;
    return {
      value: Ze(u, "combineRationalTimes(commonRate)"),
      rate: m
    };
  }
  const I = Number(c.den);
  if (Number.isSafeInteger(I) && I > 0)
    return {
      value: Ze(c.num, "combineRationalTimes(exactDen)"),
      rate: I
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${c.den.toString()}`
  );
}
function dt(e, t, a) {
  return po(e, t, 1n, a);
}
function Vc(e, t, a) {
  return po(e, t, -1n, a);
}
function ce(e) {
  const t = Ie(e);
  return Number(t.num) / Number(t.den);
}
function _e(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const a = le(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), I = BigInt(i.replace(".", "")) * s;
    return Ye(I, m);
  })(), r = pa(n.num * a.num, n.den * a.den, "nearest");
  return {
    value: Ze(r, "secondsToRationalTime"),
    rate: t
  };
}
function xt(e) {
  return se.parse(e), dt(e.startTime, e.duration);
}
function Ua(e, t) {
  return Ye(e.num * t.den + t.num * e.den, e.den * t.den);
}
function Ba(e, t) {
  const a = e.num * t.den, n = t.num * e.den;
  return a < n ? -1 : a > n ? 1 : 0;
}
function ha(e, t) {
  if (se.parse(e), se.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const a = Ie(e.startTime), n = Ua(a, Ie(e.duration)), r = Ie(t.startTime), s = Ua(r, Ie(t.duration));
  return Ba(a, s) < 0 && Ba(r, n) < 0;
}
function _t(e) {
  return e.toString().padStart(2, "0");
}
function Gc(e) {
  j.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), a = e.value < 0, n = We(BigInt(e.value)), r = n % t, s = n / t, d = s % 60n, i = s / 60n, c = i % 60n, l = i / 60n;
  return `${a ? "-" : ""}${_t(l)}:${_t(c)}:${_t(d)}:${_t(r)}`;
}
const ui = [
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
], fo = v(ui), mi = v([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), pi = g({
  smoothness: p().finite().min(0).max(1).optional(),
  strength: p().finite().min(0).max(1).optional(),
  squaresX: p().int().min(2).max(64).optional(),
  squaresY: p().int().min(2).max(64).optional(),
  colorHex: o().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), Za = g({
  id: o().trim().min(1),
  presetId: fo,
  durationSec: p().finite().gt(0).max(30),
  durationFrames: p().int().positive().max(1800).optional(),
  easing: mi.default("easeInOut"),
  params: pi.optional()
}).strict(), ga = Object.freeze([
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
]), fi = new Map(ga.map((e) => [e.presetId, e]));
function Hc() {
  return ga;
}
function Kc(e) {
  return fi.get(e) ?? ga[0];
}
const mt = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), ho = v([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), hi = v([
  "candidate",
  "active",
  "rejected",
  "archived"
]), gi = v([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), go = g({
  uri: o().min(1),
  kind: v(["video", "audio", "image", "generated", "missing"]),
  availableRange: se.optional(),
  mimeType: o().min(1).optional(),
  metadata: G(o(), Se()).optional()
}), Ii = g({
  id: o().min(1),
  clipId: o().min(1),
  batchId: o().min(1).optional(),
  variantId: o().min(1).optional(),
  providerId: mt,
  label: o().min(1),
  status: hi,
  mediaRef: go,
  prompt: o().optional(),
  seed: p().int().optional(),
  score: p().min(0).max(1).optional(),
  createdAt: o().min(1)
}), Io = g({
  id: o().min(1).default("beat_0"),
  time: j,
  strength: p().finite().min(0).max(1),
  barIndex: p().int().nonnegative().default(0),
  beatIndex: p().int().nonnegative().default(0),
  isDownbeat: T(),
  bpmEstimate: p().finite().positive().optional()
}), _i = g({
  id: o().min(1),
  range: se,
  text: o().min(1),
  speaker: o().min(1).optional(),
  style: g({
    position: v(["bottom", "top", "center"]).default("bottom"),
    color: o().default("#FFFFFF"),
    fontSize: p().positive().default(24)
  }).optional()
}), _o = g({
  id: o().min(1),
  name: o().min(1),
  kind: gi,
  time: j,
  duration: j.optional(),
  color: o().optional(),
  note: o().optional(),
  beat: Io.optional()
}), Si = g({
  id: o().min(1),
  name: o().min(1),
  sourceRange: se,
  timelineStart: j,
  mediaRef: go,
  activeTakeId: o().min(1).nullable().optional(),
  takes: b(Ii).default([]),
  nodeGraphId: o().min(1).nullable().optional(),
  markers: b(_o).default([]),
  subtitleCues: b(_i).default([]),
  beatMarkers: b(Io).default([]),
  transitionIn: Za.optional(),
  transitionOut: Za.optional(),
  motion3D: zn.optional(),
  mathExplainer: Be.optional(),
  postprocessing: Dt.optional(),
  enabled: T().default(!0),
  metadata: G(o(), Se()).optional()
}), So = g({
  id: o().min(1),
  name: o().min(1),
  kind: ho,
  clips: b(Si).default([]),
  markers: b(_o).default([]),
  muted: T().default(!1),
  hidden: T().optional(),
  enabled: T().optional(),
  solo: T().default(!1),
  locked: T().default(!1),
  metadata: G(o(), Se()).optional()
});
function bo(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function Va(e) {
  return e.enabled && !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function bi(e) {
  const t = e.filter(bo), a = t.filter((s) => s.kind === "video" && s.clips.some(Va)), n = a.flatMap((s) => s.clips.filter(Va)), r = t.filter((s) => s.kind === "audio").flatMap((s) => s.clips.filter((d) => d.enabled && (d.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(d.mediaRef.uri))));
  return { videoTracks: a, video: n, audio: r, all: [...n, ...r] };
}
function zc(e, t, a) {
  const n = e.filter((d) => d.kind === "subtitle" && bo(d)), r = bi(e).video.reduce((d, i) => Math.max(d, dt(i.timelineStart, i.sourceRange.duration, t).value), 0), s = n.some((d) => d.solo);
  return n.filter((d) => !d.muted && (!s || d.solo)).flatMap((d) => d.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((c) => {
    const { startTime: l, duration: m } = c.range;
    if (!c.text.trim() || m.value <= 0) return [];
    const I = fa(l, t).value, u = dt(l, m, t).value, h = Math.max(0, I), _ = Math.min(r, u);
    return _ > h ? [{ cue: c, start: h, end: _ }] : [];
  })));
}
const vi = v([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), ki = v([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), yi = g({
  id: o().min(1),
  batchId: o().min(1),
  providerId: mt,
  modelName: o().min(1),
  status: vi,
  seed: p().int().optional(),
  costEstimateUsd: p().nonnegative().optional(),
  latencyMs: p().nonnegative().optional(),
  assetUri: o().min(1).optional(),
  thumbnailUri: o().min(1).optional(),
  error: o().optional(),
  createdAt: o().min(1),
  completedAt: o().min(1).optional()
}), jc = g({
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  fps: p().positive().default(24),
  seed: p().int().optional(),
  referenceImageUri: o().min(1).optional(),
  providerOptions: G(o(), Se()).optional()
}), Ci = g({
  id: o().min(1),
  projectId: o().min(1),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  prompt: o().min(1),
  negativePrompt: o().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  providers: b(mt).min(1),
  variants: b(yi).default([]),
  status: ki,
  createdAt: o().min(1)
});
g({
  maxDurationSeconds: p().positive(),
  supportsImageToVideo: T(),
  supportsNegativePrompt: T(),
  supportsSeed: T(),
  maxConcurrentJobs: p().int().positive()
});
const B = p().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), qc = v([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), vo = v([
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
const Ai = v([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), Ti = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Ia = g({
  id: o().min(1),
  displayName: o().min(1),
  tier: vo,
  connectorId: o().min(1),
  externalVoiceId: o().min(1),
  referenceSampleUri: o().min(1).optional(),
  language: o().regex(
    Ti,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: p().finite().min(0.5).max(2),
  emotion: Ai,
  pitchSemitones: p().finite().min(-6).max(6),
  locked: T()
}), xi = g({
  enabled: T(),
  dialogueTrackIds: b(o().min(1)),
  bgmTrackIds: b(o().min(1)),
  attenuationDb: p().finite().max(0),
  attackMs: p().finite().nonnegative(),
  releaseMs: p().finite().nonnegative(),
  thresholdDb: p().finite().max(0)
}), ko = be([
  O(48e3),
  O(44100)
]), _a = g({
  sampleRateHz: ko,
  targetLufs: p().finite(),
  truePeakDbtp: p().finite().max(0),
  loudnessRangeLu: p().finite().positive(),
  ducking: xi
});
g({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  loudnessRangeLu: p().finite().nonnegative(),
  withinTolerance: T()
});
const Ri = v([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Wc = g({
  word: o().min(1),
  startTime: j,
  endTime: j,
  confidence: p().finite().min(0).max(1)
}).superRefine((e, t) => {
  ce(e.endTime) < ce(e.startTime) && t.addIssue({
    code: Q.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), Ei = g({
  tier: vo,
  connectorId: o().min(1),
  measuredDriftMs: p().finite().nonnegative().optional()
}), yo = g({
  id: o().min(1),
  kind: Ri,
  videoTrackId: o().min(1),
  videoClipId: o().min(1),
  audioTrackId: o().min(1),
  audioClipId: o().min(1),
  videoTime: j,
  audioTime: j,
  toleranceMs: p().finite().positive().default(42),
  provenance: Ei.optional()
}), Yc = g({
  videoDurationMs: p().finite().nonnegative(),
  audioDurationMs: p().finite().nonnegative(),
  driftMs: p().finite().nonnegative(),
  fps: p().finite().positive(),
  sampleRateHz: ko,
  maxAllowedDriftMs: p().finite().positive(),
  withinOneFrame: T(),
  measuredAt: o().min(1).optional()
}), Lt = v([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), Ni = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], Mi = /^clip:[A-Za-z0-9._:-]+$/, Oi = /^track:[VAST][1-9]\d*$/, pt = be([
  v(Ni),
  o().regex(
    Oi,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  o().regex(
    Mi,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), $i = v([
  "working",
  "waiting_approval",
  "idle"
]), Pi = g({
  x: p().finite().min(0).max(1),
  y: p().finite().min(0).max(1)
}), wi = g({
  botId: o().min(1),
  role: Lt,
  displayNameZh: o().min(1),
  colorHex: o().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: $i,
  targetAnchor: pt,
  relativeOffset: Pi.optional(),
  actionBubbleZh: o().min(1),
  progressPct: p().finite().min(0).max(100).optional(),
  updatedAtIso: o().min(1),
  ttlMs: p().int().positive().default(8e3)
}), Fi = g({
  id: o().min(1),
  botId: o().min(1),
  role: Lt,
  targetAnchor: pt,
  summaryZh: o().min(1),
  timestampIso: o().min(1),
  proposalId: o().min(1).optional()
}), Ne = Object.freeze({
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
}), Di = v([
  "propose_only",
  "human_confirmed_apply"
]), Li = g({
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
}), Ui = g({
  targetLufs: be([O(-14), O(-16)]).optional(),
  duckingEnabled: T().optional(),
  duckingAttenuationDb: p().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: p().finite().min(0.5).max(2).optional()
}), Bi = v([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), Zi = g({
  action: Bi,
  trackId: o().min(1),
  clipId: o().min(1).optional(),
  payload: G(o(), Se())
}), ue = g({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mode: Di,
  expectedRevision: B,
  gradeParams: Li.optional(),
  audioMixParams: Ui.optional(),
  timelineEdits: b(Zi).optional(),
  summaryZh: o().min(1).optional(),
  targetAnchor: pt.optional()
}), Vi = v([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Gi = v([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), Hi = g({
  hostMode: Gi,
  orcaRuntimeDetected: T(),
  connectedBotNames: b(o()),
  boundProjectPath: o().nullable(),
  liveSyncPhase: Vi,
  lastSyncAtIso: o().min(1).optional(),
  errorMessage: o().optional()
}), Xc = "orca plugin install peterhiroshi-hub/orca-video-studio", Co = v([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), Qc = g({
  status: Co,
  orcaAppInstalled: T(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: T(),
  pluginInstalled: T(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1)
}), Ki = v([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), zi = g({
  status: Ki,
  repoFullName: o().min(1).optional(),
  branch: o().min(1).optional(),
  lastCommitSha: o().min(1).optional(),
  lastCommitSummary: o().optional(),
  pendingChangeSummary: b(o()).optional(),
  openPrUrl: o().min(1).optional(),
  authGuidanceText: o().optional(),
  managedByBot: T(),
  lastSyncedAtIso: o().min(1).optional()
}), ji = v([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), qi = v(["private", "public"]), Wi = g({
  action: ji,
  projectFilePath: o().min(1),
  repoFullName: o().min(1).optional(),
  visibility: qi.optional(),
  branchName: o().min(1).optional(),
  commitMessage: o().min(1).optional(),
  prTitle: o().min(1).optional(),
  prBody: o().optional(),
  includeExports: T().default(!0)
}).strict(), Jc = [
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
], Yi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function el(e) {
  const t = e.projectFilePath.trim(), a = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : Yi).map((i, c) => {
    const l = Ne[i];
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
const Xi = v([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), Ao = v([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Qi = /^[0-9a-fA-F]{64}$/, Ji = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, To = g({
  id: o().min(1),
  kind: Xi,
  name: o().min(1),
  description: o(),
  canonicalTraitTokens: b(o().min(1)).default([]),
  referenceUris: b(o().min(1)).default([]),
  contentSha256: o().regex(
    Qi,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: b(
    o().regex(
      Ji,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: o().min(1).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: Ao.optional(),
  metadata: G(o(), Se()).optional()
}), es = v(["project", "track", "clip"]), ts = v(["strict", "guided"]), xo = g({
  id: o().min(1),
  assetId: o().min(1),
  scope: es,
  targetId: o().min(1).optional(),
  strength: ts,
  weight: p().finite().min(0).max(1),
  enabled: T()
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
const Ga = {
  project: 1,
  track: 2,
  clip: 3
}, as = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function Le(e, t) {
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
      d[i] = Le(e[i], t);
    return Object.freeze(d);
  }
  if (e instanceof Map) {
    const d = /* @__PURE__ */ new Map();
    t.set(e, d);
    for (const [i, c] of e.entries())
      d.set(
        Le(i, t),
        Le(c, t)
      );
    return Object.freeze(d);
  }
  if (e instanceof Set) {
    const d = /* @__PURE__ */ new Set();
    t.set(e, d);
    for (const i of e.values())
      d.add(Le(i, t));
    return Object.freeze(d);
  }
  const n = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, n);
  const r = e, s = Object.keys(r);
  for (let d = 0; d < s.length; d += 1) {
    const i = s[d], c = Le(r[i], t);
    i === "__proto__" ? Object.defineProperty(n, i, {
      value: c,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[i] = c;
  }
  return Object.freeze(n);
}
function Kt(e) {
  return Le(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function os(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function tl(e, t, a = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const m of e)
    n.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!os(m, a))
      continue;
    const I = r.get(m.assetId);
    I ? I.push(m) : r.set(m.assetId, [m]);
  }
  const s = [...r.keys()].sort(
    (m, I) => m.localeCompare(I)
  ), d = [], i = [], c = [];
  for (const m of s) {
    const I = r.get(m) ?? [];
    if (I.length === 0)
      continue;
    let u = I[0], h = Ga[u.scope];
    const _ = [];
    for (let y = 1; y < I.length; y += 1) {
      const E = I[y], f = Ga[E.scope];
      f > h ? (u = E, h = f, _.length = 0) : f === h && (_.push(u), u = E);
    }
    _.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Multiple enabled '${u.scope}' locks target asset '${m}'; '${u.id}' overrides [${_.map((y) => y.id).join(", ")}].`
      })
    );
    const x = I.filter((y) => y.id !== u.id).map((y) => y.id), C = n.get(m) ?? null;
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
    else if (as.has(C.kind)) {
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
        E.severity === "error" ? i.push(E) : c.push(E);
      }
    } else if (C.kind === "brand_palette" && (!C.brandHexColors || C.brandHexColors.length === 0)) {
      const y = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Brand palette asset '${C.id}' has no brandHexColors defined for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      y.severity === "error" ? i.push(y) : c.push(y);
    } else if (C.kind === "lut_preset" && !C.lutId) {
      const y = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `LUT preset asset '${C.id}' is missing lutId for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      y.severity === "error" ? i.push(y) : c.push(y);
    }
    d.push(
      Object.freeze({
        assetId: m,
        lock: Kt(u),
        asset: C ? Kt(C) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...x])
      })
    );
  }
  const l = Object.freeze([...i, ...c]);
  return Object.freeze({
    target: Kt(a),
    effectiveLocks: Object.freeze(d),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(c),
    issues: l
  });
}
const ns = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, is = v([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), ss = v(["16:9", "9:16", "1:1"]), rs = be([
  O(-14),
  O(-16)
]), ds = v([
  "auto_progressive",
  "builtin_baseline_only"
]), cs = g({
  shotIndex: p().int().nonnegative(),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  framing: Ao,
  cameraMotion: is,
  visualSummary: o().min(1),
  voiceoverLine: o().optional(),
  onScreenText: o().optional(),
  cutOnBeat: T()
}), ls = g({
  id: o().min(1),
  sourceVideoUri: o().min(1),
  durationSec: p().finite().positive(),
  fps: p().finite().positive().min(qe).max(rt),
  aspectRatio: ss,
  estimatedBpm: p().finite().positive(),
  dominantPaletteHex: b(
    o().regex(
      ns,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: o().min(1),
  shots: b(cs)
}), us = g({
  breakdownId: o().min(1),
  targetBrandName: o().min(1),
  targetAssetIds: b(o().min(1)),
  targetVoiceProfileId: o().min(1),
  targetLufs: rs,
  executionMode: ds
}), at = Dn([p(), p(), p()]), Sa = g({
  lift: at.default([0, 0, 0]),
  gamma: at.default([1, 1, 1]),
  gain: at.default([1, 1, 1]),
  exposure: p().min(-6).max(6).default(0),
  contrast: p().min(0).max(3).default(1),
  saturation: p().min(0).max(3).default(1),
  temperature: p().min(-100).max(100).default(0),
  tint: p().min(-100).max(100).default(0),
  highlights: p().min(-1).max(1).default(0),
  shadows: p().min(-1).max(1).default(0),
  lutIntensity: p().min(0).max(1).default(1)
}), Ro = Sa.parse({}), ba = g({
  id: o().min(1),
  title: o().min(1),
  size: p().int().min(2).max(65),
  domainMin: at.default([0, 0, 0]),
  domainMax: at.default([1, 1, 1]),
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
const ms = v([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), ps = g({
  x: p().finite(),
  y: p().finite()
}), we = g({
  id: o().min(1),
  label: o().min(1),
  position: ps,
  enabled: T().default(!0)
}), fs = we.extend({
  kind: O("input"),
  params: g({
    sourceSlot: o().min(1).default("primary")
  })
}), hs = we.extend({
  kind: O("color_grade"),
  params: Sa
}), gs = we.extend({
  kind: O("lut_3d"),
  params: g({
    lutId: o().min(1).nullable(),
    intensity: p().min(0).max(1).default(1)
  })
}), Is = we.extend({
  kind: O("transform"),
  params: g({
    translateX: p().finite().default(0),
    translateY: p().finite().default(0),
    scaleX: p().finite().default(1),
    scaleY: p().finite().default(1),
    rotationDeg: p().finite().default(0),
    opacity: p().min(0).max(1).default(1)
  })
}), _s = we.extend({
  kind: O("blend"),
  params: g({
    mode: ms.default("normal"),
    opacity: p().min(0).max(1).default(1)
  })
}), Ss = we.extend({
  kind: O("blur"),
  params: g({
    radius: p().min(0).max(256).default(0),
    direction: v(["both", "horizontal", "vertical"]).default("both")
  })
}), bs = we.extend({
  kind: O("output"),
  params: g({
    colorspace: v(["rec709", "srgb", "p3"]).default("rec709")
  })
}), vs = Pe("kind", [
  fs,
  hs,
  gs,
  Is,
  _s,
  Ss,
  bs
]), ks = g({
  id: o().min(1),
  fromNodeId: o().min(1),
  fromPort: o().min(1).default("out"),
  toNodeId: o().min(1),
  toPort: o().min(1).default("in")
}), Eo = g({
  id: o().min(1),
  name: o().min(1),
  nodes: b(vs),
  edges: b(ks)
});
function va(e, t, a = 2) {
  const n = [], r = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let d = 0; d < a; d++)
      for (let i = 0; i < a; i++)
        n.push(i / r, d / r, s / r);
  return ba.parse({
    id: e,
    title: t,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const Ce = "1.0.0", oa = "1.0.0", J = "ovs.bridge.v1";
v([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const me = v(["human-workbench", "orca-plugin"]), he = v(["propose_only", "commit"]), No = g({
  anchorKind: O("committed_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: se
}), Mo = g({
  anchorKind: O("committed_range"),
  trackId: o().min(1),
  timelineRange: se
}), Oo = g({
  anchorKind: O("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1)
});
Pe("anchorKind", [
  No,
  Mo,
  Oo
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
const ys = Pe("anchorKind", [
  No,
  Mo
]), Ha = g({
  bridgeProtocolVersion: O(oa),
  coreSchemaVersion: O(Ce),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedProjectRevision: B,
  targetAnchor: ys,
  candidateRef: Oo,
  reason: o().optional()
}), ka = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function na(e) {
  return e === "mock" ? "comfyui" : e;
}
const $o = v([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Cs = v(["Video", "Audio", "Subtitle"]), As = v([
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
const ya = g({
  anchorKind: O("saved_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  timelineRange: se
}), Po = g({
  anchorKind: O("saved_range"),
  trackId: o().min(1),
  timelineRange: se
}), wo = g({
  anchorKind: O("candidate_take"),
  batchId: o().min(1),
  variantId: o().min(1),
  takeId: o().min(1),
  trackId: o().min(1).optional(),
  clipId: o().min(1).optional()
}), Ts = Pe("anchorKind", [
  ya,
  Po,
  wo
]), xs = g({
  entityKind: O("saved_clip"),
  clipId: o().min(1),
  trackId: o().min(1),
  name: o().min(1),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  sourceBatchId: o().min(1).nullable(),
  sourceTakeId: o().min(1).nullable(),
  model: ka.nullable(),
  modelName: o().min(1).nullable().optional(),
  gradePreset: $o,
  lutIntensity: p().min(0).max(1)
}), Rs = g({
  id: o().min(1),
  trackId: o().min(1),
  coreTrackId: o().min(1),
  name: o().min(1),
  kind: Cs,
  clipIds: b(o().min(1)),
  clips: b(xs)
}), Fo = g({
  entityKind: O("candidate_take"),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1),
  providerId: mt,
  model: ka,
  modelName: o().min(1).optional(),
  prompt: o().min(1),
  status: As,
  durationSec: p().finite().positive(),
  score: p().min(0).max(1),
  latencyMs: p().nonnegative(),
  seed: p().int(),
  previewSummary: o().min(1),
  promotedClipId: o().min(1).nullable(),
  assetUri: o().min(1).optional()
}), Es = g({
  batchId: o().min(1),
  prompt: o().min(1),
  status: o().min(1),
  mode: v(["core-linked", "standalone"]),
  createdAt: p().int().nonnegative(),
  models: b(ka),
  targetTrackId: o().min(1).optional(),
  targetClipId: o().min(1).optional(),
  providers: b(mt),
  takes: b(Fo)
}), Ns = g({
  mode: v(["core-linked", "standalone"]),
  workbenchUrl: o().min(1),
  reachable: T(),
  lastCheckedAt: p().int().nonnegative(),
  note: o()
}), Ms = g({
  schemaVersion: O(J),
  coreSchemaVersion: O(Ce),
  projectId: o().min(1),
  projectEpoch: o().min(1),
  projectName: o().min(1),
  fps: p().finite().positive(),
  revision: B,
  activeGradePreset: $o,
  bridge: Ns,
  playhead: j,
  selectionAnchor: Ts.nullable(),
  tracks: b(Rs),
  batches: b(Es),
  activeTakes: G(o(), o().nullable()),
  updatedAt: p().int().nonnegative()
}), Os = Pe("anchorKind", [
  ya,
  Po
]), Do = g({
  schemaVersion: O(J),
  operation: v(["studio.promote_take", "ovs_promote_take"]),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedRevision: B,
  targetAnchor: Os,
  candidateRef: wo,
  reason: o().optional()
}), Lo = g({
  schemaVersion: O(J).optional(),
  batchId: o().min(1),
  takeId: o().min(1),
  variantId: o().min(1).optional(),
  targetTrackId: o().min(1).optional(),
  expectedRevision: B,
  expectedProjectId: o().min(1).optional(),
  clipName: o().min(1).optional(),
  actor: me.optional(),
  applyMode: he.optional(),
  reason: o().optional()
});
be([
  Do,
  Lo
]);
g({
  schemaVersion: O(J),
  operation: v(["studio.update_grade", "ovs_update_grade"]),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedRevision: B,
  targetAnchor: ya,
  graphId: o().min(1),
  nodeId: o().min(1),
  gradeParams: Sa.partial(),
  reason: o().optional()
});
const $s = g({
  schemaVersion: O(J),
  operation: v(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedRevision: B,
  assetReference: To.optional(),
  lock: xo,
  reason: o().optional()
}), Ps = g({
  schemaVersion: O(J),
  operation: v(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedRevision: B,
  voiceProfile: Ia,
  audioMixSpec: _a.optional(),
  reason: o().optional()
}), ws = g({
  schemaVersion: O(J),
  operation: v(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedRevision: B,
  syncAnchor: yo,
  reason: o().optional()
});
g({
  schemaVersion: O(J),
  operation: v([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: me.optional(),
  projectId: o().min(1).optional(),
  capability: o().min(1).optional()
});
const Fs = g({
  schemaVersion: O(J),
  operation: v([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedRevision: B,
  connectorId: o().min(1).optional(),
  capability: o().min(1),
  toolName: o().min(1).optional(),
  args: G(o(), Se()),
  reason: o().optional()
}), Uo = g({
  schemaVersion: O(J),
  operation: v(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: me,
  applyMode: he,
  projectId: o().min(1),
  expectedRevision: B,
  patch: ue,
  reason: o().optional()
}).strict(), Bo = g({
  schemaVersion: O(J),
  operation: v(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: me,
  applyMode: he.default("propose_only"),
  projectId: o().min(1),
  expectedRevision: B,
  request: Wi,
  reason: o().optional()
}).strict();
be([
  $s,
  Ps,
  ws,
  Fs,
  Uo,
  Bo
]);
function Ka(e, t) {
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
function Ds(e) {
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
function za(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function Zo(e) {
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
      const m = c ? za(c.take.status) : i.status === "succeeded" ? "ready" : "discarded", I = c && c.take.status === "active" ? c.clip.id : null, u = Fo.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: na(i.providerId),
        modelName: i.modelName,
        prompt: c?.take.prompt ?? s.prompt,
        status: m,
        durationSec: s.durationSeconds,
        score: c?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: c?.take.seed ?? i.seed ?? 0,
        previewSummary: c?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: I,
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
      status: za(s.take.status),
      durationSec: ce(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: n };
}
function Ls(e) {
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
function Us(e, t) {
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
function al(e) {
  const t = {};
  for (const h of e.tracks)
    if (h.kind !== "take-candidates")
      for (const _ of h.clips)
        t[_.id] = _.activeTakeId ?? null;
  const a = Date.parse(e.updatedAt), n = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: r, companionTracks: s } = Ds(e), { byBatch: d } = Zo(e), i = e.selectedClipId ? e.tracks.flatMap((h) => h.clips).find((h) => h.id === e.selectedClipId) : void 0, { preset: c } = Ka(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const h of e.generationBatches)
    for (const _ of h.variants)
      l.set(_.id, _.modelName);
  const m = s.map(
    ({ coreTrack: h, companionTrackId: _, companionKind: x }) => ({
      id: _,
      trackId: _,
      coreTrackId: h.id,
      name: h.name,
      kind: x,
      clipIds: h.clips.map((C) => C.id),
      clips: h.clips.map((C) => {
        const y = C.activeTakeId ? C.takes.find((R) => R.id === C.activeTakeId) : void 0, { preset: E, lutIntensity: f } = Ka(
          e,
          C.nodeGraphId
        ), N = y ? na(y.providerId) : null, A = y ? (y.variantId ? l.get(y.variantId) : void 0) ?? y.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: C.id,
          trackId: _,
          name: C.name,
          startSec: ce(C.timelineStart),
          durationSec: ce(C.sourceRange.duration),
          sourceBatchId: y?.batchId ?? null,
          sourceTakeId: C.activeTakeId ?? null,
          model: N,
          modelName: A,
          gradePreset: E,
          lutIntensity: f
        };
      })
    })
  ), I = e.generationBatches.map((h) => {
    const _ = Date.parse(h.createdAt), x = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, C = Array.from(
      new Set(h.providers.map(na))
    );
    return {
      batchId: h.id,
      prompt: h.prompt,
      status: h.status,
      mode: "core-linked",
      createdAt: x,
      models: C,
      targetTrackId: h.targetTrackId ? r.get(h.targetTrackId) ?? h.targetTrackId : void 0,
      targetClipId: h.targetClipId,
      providers: h.providers,
      takes: d.get(h.id) ?? []
    };
  }), u = Ls(e);
  return Ms.parse({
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
    selectionAnchor: Us(u, r),
    tracks: m,
    batches: I,
    activeTakes: t,
    updatedAt: n
  });
}
function ja(e, t) {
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
function qa(e, t, a, n) {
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
function ol(e, t) {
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
  const { entries: n } = Zo(t);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const x = a.targetAnchor, C = typeof x == "object" && x !== null ? x.anchorKind : void 0;
    if (C !== "saved_clip" && C !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(C)}"`
      };
    const y = a.candidateRef;
    if (typeof y == "object" && y !== null && y.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(y.anchorKind)}"`
      };
    const E = Do.safeParse(e);
    if (!E.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: E.error.issues.map((S) => S.message).join("; ")
      };
    const f = E.data;
    if (f.projectId !== t.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${t.id}", received "${f.projectId}"`
      };
    if (f.expectedRevision !== t.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${f.expectedRevision} does not match current project revision ${t.revision}`,
        currentRevision: t.revision
      };
    if (f.actor === "orca-plugin" && f.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const N = ja(t, f.targetAnchor.trackId);
    if (!N)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${f.targetAnchor.trackId}" not found`
      };
    if (N.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${N.id}" is a take-candidates track, not saved timeline content`
      };
    let A;
    if (f.targetAnchor.anchorKind === "saved_clip") {
      const S = f.targetAnchor.clipId, P = N.clips.find((w) => w.id === S);
      if (!P)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${S}" not found on track "${N.id}"`
        };
      A = {
        anchorKind: "committed_clip",
        trackId: N.id,
        clipId: P.id,
        timelineRange: f.targetAnchor.timelineRange
      };
    } else
      A = {
        anchorKind: "committed_range",
        trackId: N.id,
        timelineRange: f.targetAnchor.timelineRange
      };
    const R = n.find(
      (S) => S.takeId === f.candidateRef.takeId && S.batchId === f.candidateRef.batchId && S.variantId === f.candidateRef.variantId
    ) ?? n.find(
      (S) => S.takeId === f.candidateRef.takeId && S.batchId === f.candidateRef.batchId
    ) ?? n.find((S) => S.takeId === f.candidateRef.takeId), $ = qa(
      R,
      f.candidateRef.batchId,
      f.candidateRef.variantId,
      f.candidateRef.takeId
    );
    return $.ok ? { ok: !0, proposal: Ha.parse({
      bridgeProtocolVersion: oa,
      coreSchemaVersion: Ce,
      actor: f.actor,
      applyMode: f.applyMode,
      projectId: f.projectId,
      expectedProjectRevision: f.expectedRevision,
      targetAnchor: A,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: f.candidateRef.batchId,
        variantId: $.variantId,
        takeId: f.candidateRef.takeId
      },
      reason: f.reason
    }), committed: !1 } : $;
  }
  const s = Lo.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((x) => x.message).join("; ")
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
  const l = ja(t, d.targetTrackId);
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
    (x) => x.takeId === d.takeId && x.batchId === d.batchId && x.variantId === d.variantId
  ) : void 0) ?? n.find((x) => x.takeId === d.takeId && x.batchId === d.batchId) ?? n.find((x) => x.takeId === d.takeId), I = qa(
    m,
    d.batchId,
    d.variantId,
    d.takeId
  );
  if (!I.ok)
    return I;
  const u = (d.clipName ? l.clips.find((x) => x.name === d.clipName) : void 0) ?? (I.entry.ownerClipId ? l.clips.find((x) => x.id === I.entry.ownerClipId) : void 0) ?? (I.entry.batchTargetClipId ? l.clips.find((x) => x.id === I.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((x) => x.id === t.selectedClipId) : void 0) ?? l.clips[0], h = u ? {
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
          _e(
            I.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Ha.parse({
    bridgeProtocolVersion: oa,
    coreSchemaVersion: Ce,
    actor: i,
    applyMode: c,
    projectId: t.id,
    expectedProjectRevision: d.expectedRevision,
    targetAnchor: h,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: d.batchId,
      variantId: I.variantId,
      takeId: d.takeId
    },
    reason: d.reason
  }), committed: !1 };
}
function Bs(e, t, a, n, r) {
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
function nl(e, t) {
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
  const n = Uo.safeParse(t);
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
function il(e, t) {
  return Bs(
    t,
    e,
    Bo,
    "ovs_github_sync_action"
  );
}
const Zs = v([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Vs = v([
  "manual_only",
  "authorized_bot_auto"
]), Gs = v([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Hs = g({
  trackId: o().min(1),
  clipId: o().min(1),
  paramGroup: Gs
}), Vo = g({
  avSyncAndBeatScore: p().finite().min(0).max(100),
  assetConsistencyScore: p().finite().min(0).max(100),
  broadcastAudioScore: p().finite().min(0).max(100),
  narrativeIntegrityScore: p().finite().min(0).max(100),
  weightedTotal: p().finite().min(0).max(100),
  hardViolations: b(o().min(1))
}), Ks = v([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), $t = g({
  candidateId: o().min(1),
  origin: Ks,
  authorBotIds: b(o().min(1)).min(1),
  hasDestructiveDelete: T(),
  hasNarrativeRewrite: T().optional(),
  score: Vo,
  summaryZh: o().min(1),
  patchPayload: ue
}), Ut = g({
  mode: Vs.default("manual_only"),
  allowedArbiterBotIds: b(o().min(1)).default([]),
  minOutcomeScore: p().finite().min(0).max(100).default(85),
  minLeadMargin: p().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: O(!0).default(!0),
  requireZeroHardViolations: O(!0).default(!0)
}), ia = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), zs = be([
  O("human_manual"),
  o().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Go = g({
  auditId: o().min(1),
  conflictId: o().min(1),
  resolvedBy: zs,
  conflictingActors: b(o().min(1)),
  chosenCandidateId: o().min(1),
  scoreDeltaSummary: o().min(1),
  rationaleZh: o().min(1),
  preMergeSnapshotId: o().min(1),
  resolvedAtIso: o().min(1),
  appliedRevision: B.optional(),
  policySnapshot: Ut.optional()
}), Ho = g({
  snapshotId: o().min(1),
  conflictId: o().min(1),
  auditId: o().min(1),
  capturedAtIso: o().min(1),
  baseRevision: B,
  tracks: b(So),
  nodeGraphs: b(Eo),
  luts: b(ba),
  audioMixSpec: _a.optional(),
  voiceProfiles: b(Ia).optional(),
  pendingBotPatches: b(ue),
  rolledBackProposals: b(ue)
}), js = v([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), qs = g({
  patchId: o().min(1),
  authorBotId: o().min(1),
  mergedAtIso: o().min(1),
  reasonCode: O("CASCADING_CONFLICT")
}), Ke = g({
  conflictId: o().min(1),
  domains: b(Zs).min(1),
  baseRevision: B,
  status: js,
  touchedKeys: b(Hs),
  sourcePatches: b(ue).min(1),
  candidates: b($t).min(1),
  recommendedCandidateId: o().min(1).nullable(),
  leadMargin: p().finite(),
  rationaleZh: o().min(1),
  failingQcItemsZh: b(o().min(1)).optional(),
  cascadingConflict: T().optional(),
  cascadingEvents: b(qs).optional(),
  createdAtIso: o().min(1),
  updatedAtIso: o().min(1),
  resolvedAuditId: o().min(1).optional()
}), Ws = new Uint32Array([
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
function ze(e) {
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
function pe(e, t) {
  return e >>> t | e << 32 - t;
}
function Rt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), a = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, a, !1);
  let d = 1779033703, i = 3144134277, c = 1013904242, l = 2773480762, m = 1359893119, I = 2600822924, u = 528734635, h = 1541459225;
  const _ = new Uint32Array(64);
  for (let E = 0; E < n; E += 64) {
    for (let w = 0; w < 16; w += 1)
      _[w] = s.getUint32(E + w * 4, !1);
    for (let w = 16; w < 64; w += 1) {
      const D = pe(_[w - 15], 7) ^ pe(_[w - 15], 18) ^ _[w - 15] >>> 3, L = pe(_[w - 2], 17) ^ pe(_[w - 2], 19) ^ _[w - 2] >>> 10;
      _[w] = _[w - 16] + D + _[w - 7] + L >>> 0;
    }
    let f = d, N = i, A = c, R = l, $ = m, k = I, S = u, P = h;
    for (let w = 0; w < 64; w += 1) {
      const D = pe($, 6) ^ pe($, 11) ^ pe($, 25), L = $ & k ^ ~$ & S, ne = P + D + L + Ws[w] + _[w] >>> 0, ee = pe(f, 2) ^ pe(f, 13) ^ pe(f, 22), ve = f & N ^ f & A ^ N & A, Fe = ee + ve >>> 0;
      P = S, S = k, k = $, $ = R + ne >>> 0, R = A, A = N, N = f, f = ne + Fe >>> 0;
    }
    d = d + f >>> 0, i = i + N >>> 0, c = c + A >>> 0, l = l + R >>> 0, m = m + $ >>> 0, I = I + k >>> 0, u = u + S >>> 0, h = h + P >>> 0;
  }
  const x = new Uint8Array(32), C = new DataView(x.buffer), y = [d, i, c, l, m, I, u, h];
  for (let E = 0; E < 8; E += 1)
    C.setUint32(E * 4, y[E], !1);
  return x;
}
function Ko(e) {
  let t = "";
  for (let a = 0; a < e.length; a += 1)
    t += e[a].toString(16).padStart(2, "0");
  return t;
}
function re(e) {
  return Ko(Rt(ze(e)));
}
function Ys(e, t) {
  let n = ze(e);
  n.length > 64 && (n = Rt(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), d = new Uint8Array(64);
  for (let I = 0; I < 64; I += 1)
    s[I] = r[I] ^ 54, d[I] = r[I] ^ 92;
  const i = ze(t), c = new Uint8Array(64 + i.length);
  c.set(s, 0), c.set(i, 64);
  const l = Rt(c), m = new Uint8Array(64 + l.length);
  return m.set(d, 0), m.set(l, 64), Ko(Rt(m));
}
function Pt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : Pt(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${Pt(t[n])}`).join(",")}}`;
}
const Qe = v([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), Xs = v([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), Qs = v([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), Js = v([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), er = g({
  optionId: o().min(1),
  labelZh: o().min(1),
  recommended: T().optional(),
  actionType: Js,
  payload: G(o(), Se()).optional()
}), ae = g({
  decisionId: o().min(1),
  triggerKind: Qs,
  pausedNodeId: o().min(1),
  contextSummaryZh: o().min(1),
  questionZh: o().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: b(er).min(1),
  allowFreeformReply: T(),
  orcaNativeNeedsYouSync: T(),
  planId: o().min(1).optional(),
  conflictId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}), tr = v(["daily", "weekly", "monthly"]), ar = g({
  runCostCapUsd: p().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: p().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: p().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: tr.default("monthly"),
  maxRetriesPerStep: p().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: O(!0).default(!0)
}).strict(), Ae = ar.superRefine(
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
), ft = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), or = v([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), ye = g({
  stepId: o().min(1),
  labelZh: o().min(1),
  targetClipIds: b(o().min(1)),
  routeTier: Xs,
  providerId: o().min(1),
  cacheHit: T(),
  inputFingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: p().finite().min(0),
  estimatedDurationSec: p().finite().min(0),
  reversible: T(),
  enabledByUser: T(),
  priceUnknown: T().optional(),
  offlineUnavailable: T().optional(),
  unitPriceLabelZh: o().min(1).optional(),
  assetLockIds: b(o().min(1)).optional(),
  seedAnchor: p().int().optional()
}), ot = g({
  planId: o().min(1),
  projectPath: o().min(1),
  baseRevision: B,
  permissionMode: Qe,
  steps: b(ye),
  totalEstimatedCostUsd: p().finite().min(0),
  savedByCacheAndLocalUsd: p().finite().min(0),
  projectSpentSoFarUsd: p().finite().min(0),
  requiresManualApproval: T(),
  pauseReason: or.optional()
}), zo = v([
  "human_manual",
  "auto_within_budget_cap"
]), jo = g({
  entryId: o().min(1),
  planId: o().min(1),
  stepId: o().min(1),
  providerId: o().min(1),
  estimatedCostUsd: p().finite().min(0),
  actualCostUsd: p().finite().min(0).nullable(),
  approvedBy: zo,
  createdAtIso: o().min(1)
}), qo = g({
  stepId: o().min(1),
  targetClipIds: b(o().min(1)),
  fingerprintSha256: o().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: o().min(1),
  outputUri: o().min(1),
  assetLockIds: b(o().min(1)),
  seedAnchor: p().int().nullable(),
  savedBaselineCostUsd: p().finite().min(0),
  cachedAtIso: o().min(1)
}), Wo = g({
  tokenId: o().min(1),
  planId: o().min(1),
  projectId: o().min(1),
  baseRevision: B,
  approvedStepIds: b(o().min(1)),
  approvedStepLimits: G(o().min(1), p().finite().min(0)),
  maxApprovedCostUsd: p().finite().min(0),
  approvedBy: zo,
  issuedAtIso: o().min(1),
  expiresAt: o().min(1),
  signature: o().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), nr = 900 * 1e3, ir = 5e3, sr = 1e-12;
function rr() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (a) => a.toString(16).padStart(2, "0")).join("");
  }
  return re(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const dr = rr();
let Wa = 0;
const Ve = /* @__PURE__ */ new Map();
function Yo(e) {
  return Ys(
    dr,
    Pt(e)
  );
}
function cr(e) {
  if (Ve.size >= ir) {
    const t = Ve.keys().next().value;
    t !== void 0 && Ve.delete(t);
  }
  Ve.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function lr(e, t) {
  if (!e) return;
  const a = Ve.get(e);
  if (a)
    for (const [n, r] of a.activeRetryLeases.entries())
      r === t && a.activeRetryLeases.delete(n);
}
function sa(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      sa(t);
  else
    for (const t of Object.keys(e))
      sa(e[t]);
  return e;
}
function Me(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Oe(e, t = "usd") {
  if (!Me(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function V(e, t = "usd") {
  const a = Oe(e, t);
  return Number(a.toFixed(6));
}
function oe(e, t) {
  return !Me(e) || !Me(t) ? !0 : e > t + sr;
}
function ur(e) {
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
  return re(Pt(n));
}
function ct(e) {
  const t = Oe(e, "usd");
  return Math.round(t * 100) / 100;
}
function wt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const a of e) {
    const n = a.actualCostUsd ?? a.estimatedCostUsd;
    t += Oe(n, `costLedger[${a.entryId}]`);
  }
  return V(t, "projectSpentUsd");
}
const mr = v([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), Xo = g({
  stepId: o().min(1),
  kind: mr,
  labelZh: o().min(1),
  targetClipIds: b(o().min(1)).default([]),
  prompt: o().default(""),
  assetLockIds: b(o().min(1)).default([]),
  seedAnchor: p().int().nullable().optional(),
  clipDurationSec: p().finite().min(0).default(5),
  upstreamAudioHash: o().optional(),
  params: G(o(), Se()).optional(),
  externalProviderId: o().min(1).optional(),
  externalUnitPriceUsd: p().finite().min(0).nullable().optional(),
  externalHealthy: T().optional(),
  baselinePaidCostUsd: p().finite().min(0).optional(),
  estimatedDurationSec: p().finite().min(0).optional(),
  reversible: T().optional(),
  enabledByUser: T().optional()
}), pr = g({
  planId: o().min(1).optional(),
  projectPath: o().min(1).default("project.ovs.json"),
  steps: b(Xo).min(1),
  offlineMode: T().optional(),
  permissionMode: Qe.optional(),
  budgetGuard: Ae.optional(),
  pausedNodeId: o().min(1).optional(),
  orcaNativeNeedsYouSync: T().optional(),
  timestampIso: o().min(1).optional()
}), fr = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function Et(e, t = {}) {
  const a = t.budgetGuard ?? ft, n = t.pausedNodeId ?? e.steps.find((h) => h.routeTier === "external_paid_hero" || !h.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((h) => h.priceUnknown), s = e.steps.some((h) => h.offlineUnavailable), d = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return ae.parse({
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
    const h = ct(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = ct(
      Math.max(a.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return ae.parse({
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
  ], I = s ? "全部降级本地 $0.00（推荐）" : r ? "确认按外部单价执行（推荐）" : `确认生成 $${e.totalEstimatedCostUsd.toFixed(2)}（推荐）`, u = s ? [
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
  return ae.parse({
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
function hr(e, t) {
  const a = Date.now(), n = pr.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = Ae.parse(
    n.budgetGuard ?? e.budgetGuard ?? ft
  ), d = wt(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const S of c)
    l.set(S.fingerprintSha256, S);
  const m = Date.now(), I = [];
  let u = 0, h = 0;
  for (const S of n.steps) {
    const P = ur({
      normalizedPrompt: S.prompt,
      assetLockIds: S.assetLockIds,
      seedAnchor: S.seedAnchor ?? null,
      clipDurationSec: S.clipDurationSec,
      upstreamAudioHash: S.upstreamAudioHash,
      params: S.params
    }), w = l.get(P), D = S.reversible ?? S.kind !== "destructive_edit", L = S.enabledByUser ?? !0, ne = S.estimatedDurationSec ?? Math.max(1, S.clipDurationSec * 0.6);
    if (w && S.kind !== "destructive_edit") {
      const Je = w.savedBaselineCostUsd > 0 ? w.savedBaselineCostUsd : S.baselinePaidCostUsd ?? S.externalUnitPriceUsd ?? 0.35;
      h += Je, I.push(
        ye.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds.length > 0 ? S.targetClipIds : w.targetClipIds,
          routeTier: "cached_reuse",
          providerId: w.providerId,
          cacheHit: !0,
          inputFingerprintSha256: P,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: L,
          assetLockIds: S.assetLockIds.length > 0 ? S.assetLockIds : w.assetLockIds,
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : w.seedAnchor !== null ? { seedAnchor: w.seedAnchor } : {}
        })
      );
      continue;
    }
    if (fr.has(S.kind)) {
      const Je = S.baselinePaidCostUsd ?? 0.15;
      h += Je, I.push(
        ye.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: P,
          estimatedCostUsd: 0,
          estimatedDurationSec: ne,
          reversible: D,
          enabledByUser: L,
          ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
        })
      );
      continue;
    }
    if (S.kind === "destructive_edit") {
      I.push(
        ye.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: P,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: L
        })
      );
      continue;
    }
    const ee = S.externalProviderId ?? "mcp.external.hero-video", ve = !!n.offlineMode || S.externalHealthy === !1, Fe = !ve && (S.externalUnitPriceUsd === void 0 || S.externalUnitPriceUsd === null), gt = ve || Fe ? 0 : V(S.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    L && !ve && (u = V(
      u + gt,
      "totalEstimatedCostUsd"
    )), I.push(
      ye.parse({
        stepId: S.stepId,
        labelZh: S.labelZh,
        targetClipIds: S.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: ee,
        cacheHit: !1,
        inputFingerprintSha256: P,
        estimatedCostUsd: gt,
        estimatedDurationSec: ne,
        reversible: D,
        enabledByUser: L,
        ...Fe ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...ve ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
        ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
      })
    );
  }
  const _ = Date.now() - m;
  u = V(
    u,
    "totalEstimatedCostUsd"
  ), h = ct(h);
  const x = I.some((S) => S.enabledByUser && !S.reversible), C = I.some(
    (S) => S.enabledByUser && !!S.priceUnknown
  ), y = I.some(
    (S) => S.enabledByUser && !!S.offlineUnavailable
  ), E = I.some(
    (S) => S.enabledByUser && S.routeTier === "external_paid_hero"
  ), f = oe(u, s.runCostCapUsd) || oe(
    d + u,
    s.projectCostCapUsd
  ) || oe(
    i + u,
    s.cycleCostCapUsd
  );
  let N = !1, A;
  x ? (N = !0, A = "DESTRUCTIVE_STEP") : f ? (N = !0, A = "BUDGET_CAP_EXCEEDED") : C || y ? (N = !0, A = "ASK_MODE_DEFAULT") : !E && u === 0 ? (N = !1, A = void 0) : r === "ask_before_generating" ? (N = !0, A = "ASK_MODE_DEFAULT") : (N = !1, A = void 0);
  const R = n.planId ?? `plan_${re(`${e.id}:${e.revision}:${I.map((S) => S.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, $ = ot.parse({
    planId: R,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: I,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: h,
    projectSpentSoFarUsd: d,
    requiresManualApproval: N,
    ...A ? { pauseReason: A } : {}
  }), k = N ? Et($, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: $,
    needsMeCard: k,
    elapsedMs: Date.now() - a,
    fingerprintDiffMs: _
  };
}
const gr = g({
  plan: ot,
  action: v(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: G(
    o().min(1),
    g({
      enabledByUser: T().optional(),
      downgradeToLocal: T().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: p().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  replanSteps: b(Xo).optional(),
  tokenTtlMs: p().int().min(1).max(36e5).optional(),
  timestampIso: o().min(1).optional()
});
function sl(e, t) {
  const a = gr.parse(t), n = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== a.plan.baseRevision) {
    let S, P;
    if (a.replanSteps && a.replanSteps.length > 0) {
      const w = hr(e, {
        projectPath: a.plan.projectPath,
        steps: a.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      S = w.proposal, P = w.needsMeCard ?? Et(S, { createdAtIso: n });
    } else
      S = ot.parse({
        ...a.plan,
        planId: `${a.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: wt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), P = Et(S, {
        createdAtIso: n
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${a.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: S,
      needsMeCard: P
    };
  }
  const r = Ae.parse(
    e.budgetGuard ?? ft
  );
  let s;
  if (a.action === "raise_cap") {
    const S = a.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, a.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, P = a.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      S,
      Math.ceil((a.plan.projectSpentSoFarUsd + S) * 100) / 100
    ), w = a.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      P,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, a.plan.projectSpentSoFarUsd) + S) * 100
      ) / 100
    );
    s = Ae.parse({
      ...r,
      runCostCapUsd: S,
      projectCostCapUsd: P,
      cycleCostCapUsd: w,
      autoFallbackToAskOnCap: !0
    });
  }
  const d = s ?? r;
  let i = 0, c = 0;
  const l = a.plan.steps.map((S) => {
    const P = a.stepOverrides?.[S.stepId], w = a.action === "downgrade_local" || !!P?.downgradeToLocal, D = P?.enabledByUser ?? S.enabledByUser, L = Oe(
      S.estimatedCostUsd,
      `step[${S.stepId}].estimatedCostUsd`
    );
    return w && S.routeTier === "external_paid_hero" ? (c += L, ye.parse({
      ...S,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: D
    })) : (D && S.routeTier === "external_paid_hero" && (i = V(i + L, "totalCost")), ye.parse({
      ...S,
      estimatedCostUsd: V(L, "stepEstimated"),
      enabledByUser: D
    }));
  });
  if (l.some((S) => S.enabledByUser && S.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = wt(e.costLedger), I = V(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = V(
    m + i,
    "projectedTotal"
  ), h = V(
    I + i,
    "projectedCycleTotal"
  );
  if (oe(i, d.runCostCapUsd) || oe(u, d.projectCostCapUsd) || oe(h, d.cycleCostCapUsd)) {
    const S = ot.parse({
      ...a.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: ct(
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
      needsMeCard: Et(S, {
        budgetGuard: d,
        createdAtIso: n
      })
    };
  }
  const _ = ot.parse({
    ...a.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: ct(
      a.plan.savedByCacheAndLocalUsd + c
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), x = _.steps.filter((S) => S.enabledByUser), C = x.map((S) => S.stepId), y = {};
  for (const S of x)
    y[S.stepId] = S.routeTier === "external_paid_hero" ? S.estimatedCostUsd : 0;
  Wa += 1;
  const E = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), f = a.tokenTtlMs ?? nr, N = new Date(E + f).toISOString(), R = {
    tokenId: `apv_${re(`${e.id}:${_.planId}:${_.baseRevision}:${C.join(",")}:${n}:${Wa}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: C,
    approvedStepLimits: y,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: N
  }, $ = Yo(R), k = sa(
    Wo.parse({
      ...R,
      signature: $
    })
  );
  return cr(k), {
    ok: !0,
    approvedPlan: _,
    approvalToken: k,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function St(e, t, a, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${a}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: ae.parse({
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
function Ir(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const a = Wo.safeParse(e);
  if (!a.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = a.data, r = Ve.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...d } = n, i = Yo(d);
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
  if (m === void 0 || oe(t.stepEstimatedCostUsd, m))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(m ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (oe(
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
function _r(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), a = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = Ae.safeParse(e.budgetGuard);
  if (!r.success)
    return St(
      a,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, d = ye.safeParse(e.step);
  if (!d.success)
    return St(
      a,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = d.data;
  if (!Me(e.runSpentSoFarUsd) || !Me(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Me(e.cycleSpentSoFarUsd))
    return St(
      a,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return St(
      a,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const c = Qe.safeParse(
    e.permissionMode
  ), l = c.success ? c.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const m = Ir(e.approvalToken, {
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
      needsMeCard: ae.parse({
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
      needsMeCard: ae.parse({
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
      needsMeCard: ae.parse({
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
  const I = e.runSpentSoFarUsd + i.estimatedCostUsd, u = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (oe(I, s.runCostCapUsd) || oe(u, s.projectCostCapUsd) || oe(_, s.cycleCostCapUsd)) {
    const x = Math.ceil(
      Math.max(s.runCostCapUsd + 1, I + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${I.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: ae.parse({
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
async function rl(e, t, a) {
  const n = a.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = Ae.parse(
    e.budgetGuard ?? ft
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const d = wt(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, d),
    "cycleSpentSoFarUsd"
  ), c = [], l = [], m = [], I = [];
  let u = 0;
  const h = `lease_${re(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), c.push(_.stepId);
        continue;
      }
      let x = 0;
      for (; ; ) {
        const C = _r({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: u,
          projectSpentSoFarUsd: d,
          cycleSpentSoFarUsd: i,
          stepRetryCount: x,
          approvalToken: a.approvalToken,
          nowIso: n(),
          retryLeaseId: h
        });
        if (!C.allowed)
          return C.fallbackPermissionMode && (s = C.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: C.code,
            statusCode: C.statusCode,
            messageZh: C.messageZh,
            completedStepIds: c,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: I,
            nextPermissionMode: s,
            needsMeCard: C.needsMeCard,
            totalRunSpentUsd: V(u, "totalRunSpentUsd")
          };
        const y = await a.executeStep(_, x);
        if (y.ok) {
          const E = n(), f = y.actualCostUsd !== void 0 ? y.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!Me(f))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(f)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: I,
              nextPermissionMode: s,
              needsMeCard: ae.parse({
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
                createdAtIso: E
              }),
              totalRunSpentUsd: V(u, "totalRunSpentUsd")
            };
          const N = _.routeTier === "external_paid_hero" ? V(f, "actualCostUsd") : 0, A = V(
            u + N,
            "runSpentUsd"
          ), R = V(
            d + A,
            "projectSpentUsd"
          );
          m.push(
            jo.parse({
              entryId: `led_${re(`${t.planId}:${_.stepId}:${E}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: N,
              approvedBy: C.approvedBy,
              createdAtIso: E
            })
          ), I.push(
            qo.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: y.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: N > 0 ? N : 0.35,
              cachedAtIso: E
            })
          ), c.push(_.stepId), u = A;
          const $ = V(
            i + u,
            "cycleSpentUsd"
          );
          if (oe(u, r.runCostCapUsd) || oe(R, r.projectCostCapUsd) || oe($, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const k = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${N.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${R.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: c,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: I,
              nextPermissionMode: s,
              needsMeCard: ae.parse({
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
                planId: t.planId,
                createdAtIso: E
              }),
              totalRunSpentUsd: u
            };
          }
          break;
        }
        if (x += 1, _.routeTier !== "external_paid_hero" && x > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const E = n();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${_.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: c,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: I,
            nextPermissionMode: s,
            needsMeCard: ae.parse({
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
      newCacheEntries: I,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: V(u, "totalRunSpentUsd")
    };
  } finally {
    lr(
      a.approvalToken?.tokenId,
      h
    );
  }
}
function Sr(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function zt(e, t, a, n) {
  const r = Oe(t, `${e}.capUsd`), s = Oe(a, `${e}.spentUsd`), d = Oe(n, `${e}.reservedUsd`), i = V(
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
    tone: Sr(l)
  });
}
function dl(e) {
  const t = Ae.parse(
    e.budgetGuard ?? ft
  ), a = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: zt("run", t.runCostCapUsd, a, s),
    project: zt(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: zt("cycle", t.cycleCostCapUsd, r, s)
  });
}
const br = g({
  schemaVersion: v(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: T().default(!0),
  includeMarkers: T().default(!0),
  prettyPrint: T().default(!0)
}), vr = g({
  version: v(["1.10", "1.11"]).default("1.10"),
  targetApp: v(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: v(["relative", "absolute"]).default("relative"),
  includeSubtitles: T().default(!0)
}), kr = g({
  container: v(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: v(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: v(["aac", "pcm_s16le"]).default("aac"),
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive(),
  bitrateKbps: p().int().positive().default(18e3),
  pixelFormat: v(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: o().min(1)
}), yr = v(["otio", "fcpxml", "local-render"]), Cr = g({
  id: o().min(1),
  projectId: o().min(1),
  projectRevision: B,
  format: yr,
  range: se.optional(),
  otio: br.optional(),
  fcpxml: vr.optional(),
  localRender: kr.optional(),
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
}), W = p().finite().int().nonnegative(), Te = p().finite().int().positive(), Ar = v(["select", "blade"]), Tr = v([
  "video",
  "take",
  "audio",
  "subtitle"
]);
g({
  activeTool: Ar,
  snappingEnabled: T(),
  snapTolerancePx: p().finite().positive(),
  zoomPxPerSec: p().finite().positive(),
  playheadFrame: W,
  selectedClipIds: b(o().min(1)),
  hoveredBladeFrame: W.nullable(),
  activeSnapGuideFrame: W.nullable(),
  inlineEditingSubtitleId: o().min(1).nullable()
}).strict();
const xr = g({
  op: O("split_clip"),
  trackId: o().min(1),
  clipId: o().min(1),
  atFrame: W
}).strict(), Rr = g({
  op: O("move_clip"),
  clipId: o().min(1),
  targetTrackId: o().min(1),
  newStartFrame: W
}).strict(), Er = g({
  op: O("trim_clip"),
  clipId: o().min(1),
  edge: v(["in", "out"]),
  newFrame: W
}).strict(), Nr = g({
  op: O("ripple_delete_clip"),
  trackId: o().min(1),
  clipId: o().min(1)
}).strict(), Mr = g({
  op: O("insert_clip"),
  trackId: o().min(1),
  mediaAssetId: o().min(1),
  atFrame: W,
  durationFrames: Te,
  mode: v(["insert", "append"])
}).strict(), Or = g({
  op: O("close_gaps"),
  trackId: o().min(1)
}).strict(), $r = g({
  op: O("snap_to_beats"),
  trackId: o().min(1),
  clipIds: b(o().min(1)).optional(),
  beatKind: v(["downbeat", "all"]).optional()
}).strict(), Pr = g({
  op: O("upsert_subtitle_cue"),
  cueId: o().min(1).optional(),
  startFrame: W,
  endFrame: Te,
  text: o().trim().min(1)
}).strict(), wr = g({
  op: O("toggle_track"),
  trackId: o().min(1),
  flag: v(["solo", "mute", "locked"]),
  value: T()
}).strict(), Fr = Pe("op", [
  xr,
  Rr,
  Er,
  Nr,
  Mr,
  Or,
  $r,
  Pr,
  wr
]), Qo = Fr.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: Q.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Dr = g({
  clipId: o().min(1),
  label: o().min(1),
  mediaAssetId: o().min(1),
  startFrame: W,
  endFrame: Te,
  sourceInFrame: W,
  sourceOutFrame: Te
}).strict(), Lr = g({
  trackId: o().min(1),
  kind: Tr,
  name: o().min(1),
  solo: T(),
  mute: T(),
  locked: T(),
  clips: b(Dr)
}).strict(), Ur = g({
  cueId: o().min(1),
  startFrame: W,
  endFrame: Te,
  text: o().min(1)
}).strict(), Br = g({
  frame: W,
  kind: v(["downbeat", "beat"]),
  strength: p().finite().min(0).max(1)
}).strict(), Zr = g({
  mediaAssetId: o().min(1),
  label: o().min(1),
  kind: v(["video", "image", "audio"]),
  durationFrames: Te
}).strict(), Vr = g({
  trackId: o().min(1),
  startFrame: W,
  endFrame: Te
}).strict(), Gr = g({
  projectPath: o().min(1).nullable(),
  revision: B,
  fps: p().finite().positive(),
  durationFrames: Te,
  playheadFrame: W,
  selectedClipIds: b(o().min(1)),
  tracks: b(Lr),
  subtitles: b(Ur),
  beatMarkers: b(Br),
  availableMedia: b(Zr),
  gapsDetected: b(Vr)
}).strict();
g({
  projectPath: o().min(1).nullable().optional()
}).strict();
const Hr = g({
  projectPath: o().min(1).optional(),
  expectedRevision: B,
  botId: o().min(1),
  role: Lt,
  mode: O("propose_only"),
  targetAnchor: pt,
  actionBubbleZh: o().trim().min(1),
  operations: b(Qo).min(1),
  nowIso: o().min(1).optional()
}).strict(), Kr = g({
  valid: T(),
  gapCount: W,
  overlapCount: W,
  outOfBoundsCount: W
}).strict(), Jo = g({
  proposalId: o().min(1),
  expectedRevision: B,
  botId: o().min(1),
  role: Lt,
  mode: O("propose_only"),
  targetAnchor: pt,
  actionBubbleZh: o().min(1),
  operations: b(Qo).min(1),
  requiresNeedsMe: T(),
  needsMeDecisionId: o().min(1).optional(),
  appliedToMainTrack: O(!1),
  selfQc: Kr,
  createdAtIso: o().min(1)
}).strict(), en = v([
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
const Ca = v(["image", "video", "audio", "3d"]), tn = v(["single", "multi_model"]), an = v([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), on = v([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
g({
  providerId: en,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: an,
  encryptedBlobBase64: o().min(1),
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: on
}).strict();
g({
  providerId: en,
  keyAlias: o().trim().min(1).max(80),
  maskedPreview: o().min(1).max(64),
  storageBackend: an,
  lastVerifiedAtIso: o().min(1).optional(),
  verifyStatus: on
}).strict();
const nn = v([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), zr = /^[a-z0-9-]+\/[a-z0-9._/-]+$/;
function jr(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || !zr.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const a of t)
    if (a.length === 0 || a === "." || a === ".." || a.startsWith(".") || a.endsWith("."))
      return !1;
  return !0;
}
const ht = o().refine(
  jr,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), Aa = v([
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
]), qr = g({
  q: o().trim().max(256).optional(),
  modality: Ca.optional(),
  category: Aa.optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: o().min(1).max(2048).optional(),
  includePricing: T().optional()
}).strict(), sn = v(["fal_platform_api", "offline_preset_catalog"]), Wr = g({
  endpointId: ht,
  displayName: o().trim().min(1).max(120),
  category: Aa,
  modality: Ca,
  description: o(),
  status: o(),
  tags: b(o()),
  thumbnailUrl: o().url().optional(),
  modelUrl: o().url().optional(),
  licenseType: o().optional(),
  kind: o().optional(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  source: sn
}).strict();
g({
  models: b(Wr),
  nextCursor: o().nullable(),
  hasMore: T(),
  source: sn,
  pricingAvailable: T(),
  notice: o().optional()
}).strict();
const Bt = g({
  modelId: ht,
  displayName: o().trim().min(1).max(120),
  modality: Ca,
  category: Aa.optional(),
  isCustomEndpoint: T(),
  supportsImageToVideo: T(),
  estimatedUnitCostUsd: p().finite().min(0).max(100).nullable(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: o().optional(),
  typicalLatencySec: p().finite().positive().max(600),
  strengthTags: b(nn).min(1)
}).strict(), Ta = g({
  localMotionGraphicAlwaysOn: O(!0).default(!0),
  preferMotionGraphicForGraphics: T().default(!0),
  enabledModelIds: b(ht).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: b(Bt).default([]),
  defaultDispatchMode: tn.default("single"),
  maxConcurrentCompareModels: p().int().min(1).max(3).default(2)
}).strict(), rn = v([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), Yr = v([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Re = g({
  shotId: o().min(1),
  shotSemanticClass: rn,
  chosenChannel: Yr,
  selectedModelIds: b(ht),
  estimatedCostUsd: p().finite().min(0),
  pricingUnknown: O(!0).optional(),
  rationaleZh: o().min(1)
}).strict(), Xr = v([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
g({
  jobId: o().min(1),
  endpointId: ht,
  requestId: o().min(1),
  status: Xr,
  queuePosition: p().int().min(0).optional(),
  statusUrl: o().min(1),
  responseUrl: o().min(1),
  cancelUrl: o().min(1),
  downloadedLocalPath: o().min(1).optional()
}).strict();
const xa = "alibaba/happy-wan/", Ra = v([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), Qr = v(["480p", "720p", "1080p"]), cl = v(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), dn = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), cn = "1080p", ra = 5, Jr = 45;
function Ea(e) {
  return e.startsWith(xa);
}
function Na(e) {
  if (!Ea(e)) return;
  const t = e.slice(xa.length).replace(/^prime\//, ""), a = Ra.safeParse(t);
  return a.success ? a.data : void 0;
}
function ed(e) {
  return Math.min(Jr, Math.max(2, e));
}
const td = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, Zt = Object.freeze(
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
    ...Ra.options.map((e) => ({
      modelId: `${xa}${e}`,
      displayName: `HappyWan 4.0 · ${td[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: ra * dn[cn],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      Bt.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
);
function ad(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const a = t?.trim().toLowerCase();
  return a === "generation" || a === "video" || a === "image" || a === "second" ? e : null;
}
function od(e, {
  durationSec: t,
  actualDurationSec: a,
  resolution: n = cn,
  catalogEntry: r
} = {}) {
  if (Na(e)) {
    const l = a ?? ed(
      t === void 0 || Number.isNaN(t) ? ra : t
    ), m = dn[n] * 100;
    return Math.round(l * m) / 100;
  }
  const s = r?.modelId === e ? r : Zt.find((l) => l.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const d = ad(s.unitPriceUsd, s.pricingUnit);
  if (d === null || s.pricingUnit?.trim().toLowerCase() !== "second") return d;
  const i = a ?? t ?? ra;
  if (!Number.isFinite(i) || i <= 0) return null;
  const c = d * i;
  return Number.isFinite(c) ? c : null;
}
function nd(e) {
  const t = Na(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function ll(e) {
  const t = qr.parse(e), a = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", d = Zt.map((c) => ({
    endpointId: c.modelId,
    displayName: c.displayName,
    category: nd(c),
    modality: c.modality,
    description: "",
    status: "active",
    tags: [...c.strengthTags],
    ...c.estimatedUnitCostUsd !== null && !Ea(c.modelId) ? {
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
const id = Object.freeze(
  Ta.parse({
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
function sd(e = [], t = Zt) {
  const a = /* @__PURE__ */ new Map();
  for (const n of t)
    a.set(n.modelId, n);
  for (const n of e)
    a.set(n.modelId, Bt.parse(n));
  return Array.from(a.values());
}
const Y = o().trim().min(1).max(160), nt = o().trim().min(1).max(200), bt = o().trim().min(1).max(2e3), Ge = p().int().min(0).max(10368e3), it = p().finite().min(0).max(86400), Nt = { startFrame: Ge.optional(), startSec: it.optional() }, jt = { durationFrames: Ge.min(1).optional(), durationSec: it.gt(0).optional() }, vt = { clipId: Y.optional(), trackId: Y.optional(), clipIndex: p().int().min(0).max(1e5).optional() }, qt = be([fo, O("cross_dissolve")]), Ya = G(Y, be([p().finite().min(-1e5).max(1e5), T(), nt])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), ln = g({
  type: O("import_local_media"),
  filePath: o().min(1).max(4096),
  targetTrack: Y.optional(),
  ...Nt,
  title: nt.optional()
}).strict(), rd = ln.omit({ type: !0 }).extend({
  requestId: o().uuid(),
  fileName: o(),
  parentDir: o(),
  sizeBytes: p().int().nonnegative(),
  mediaKind: v(["video", "audio", "image"])
}).strict(), un = Pe("type", [
  g({
    type: O("set_project_meta"),
    title: nt.optional(),
    fps: p().finite().min(12).max(120).optional(),
    width: p().int().min(256).max(7680).optional(),
    height: p().int().min(256).max(7680).optional()
  }).strict(),
  g({
    type: O("add_shot_clip"),
    trackId: Y.optional(),
    trackKind: ho.optional(),
    title: nt.optional(),
    label: nt.optional(),
    ...Nt,
    ...jt,
    prompt: bt.optional(),
    notes: bt.optional(),
    transitionIn: qt.optional(),
    colorTag: Y.optional()
  }).strict(),
  ln,
  g({ type: O("trim_clip"), ...vt, inFrame: Ge.optional(), outFrame: Ge.optional(), ...jt }).strict(),
  g({ type: O("split_clip"), ...vt, atFrame: Ge.optional(), atSec: it.optional() }).strict(),
  g({ type: O("move_clip"), ...vt, targetTrackId: Y.optional(), ...Nt }).strict(),
  g({ type: O("delete_clip"), ...vt }).strict(),
  g({
    type: O("upsert_subtitle"),
    subtitleId: Y.optional(),
    ...Nt,
    endFrame: Ge.optional(),
    endSec: it.optional(),
    text: bt,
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
    transitionType: qt.optional(),
    typeName: qt.optional(),
    ...jt
  }).strict(),
  g({ type: O("apply_motion_graphic"), clipId: Y.optional(), preset: Y, params: Ya }).strict(),
  g({ type: O("apply_motion_3d"), clipId: Y.optional(), preset: Y, params: Ya }).strict(),
  g({
    type: O("propose_ai_generation"),
    prompt: bt,
    modelId: Y.optional(),
    modality: v(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: it.gt(0).max(600).optional(),
    aspectRatio: o().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: Y.optional()
  }).strict()
]), dd = b(un).max(64), cd = g({
  batchKey: o().min(1),
  appliedCount: p().int().nonnegative(),
  skippedCount: p().int().nonnegative(),
  proposalCount: p().int().nonnegative(),
  summaryZh: o(),
  status: v(["applied", "proposed", "undone", "skipped"]),
  warnings: b(o()).optional(),
  pendingActions: dd.optional(),
  pendingMediaAuthorizations: b(rd).max(64).optional()
}).strict();
function ld(e) {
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
    let m = l.length > 64;
    l.slice(0, 64).forEach((I, u) => {
      const h = un.safeParse(I);
      if (h.success)
        t.length < 64 ? t.push(h.data) : m = !0;
      else {
        const _ = h.error.issues[0];
        a.push(`第 ${u + 1} 项动作无效：${_?.path.join(".") || "动作"} ${_?.message ?? ""}`);
      }
    }), m && a.push("超出 64 项动作上限。");
  };
  let r, s = 0;
  const d = [];
  for (const i of e.matchAll(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)(?:\r?\n|$)/gm)) {
    const c = i[1], l = i[2].trim(), m = i.index + i[0].length;
    if (r) {
      if (l || c[0] !== r.marker[0] || c.length < r.marker.length) continue;
      r.isAction && (n(e.slice(r.bodyStart, i.index)), s = m), r = void 0;
    } else {
      const I = c[0] === "`" && l.toLowerCase() === "ovs-actions";
      r = { marker: c, isAction: I, bodyStart: m }, I && d.push(e.slice(s, i.index));
    }
  }
  return r?.isAction ? a.push("动作块未关闭。") : d.push(e.slice(s)), { displayText: d.join("").trim(), actions: t, warnings: a };
}
const Xa = `改时间轴用 [...] 或 { "actions": [...] }（clipIndex 从 0 开始；帧优先，切分用时间轴帧，修剪用素材帧）：
\`\`\`ovs-actions
[{"type":"set_project_meta","fps":30}]
\`\`\`
type → 可用字段:
set_project_meta title fps width height
add_shot_clip trackId trackKind title label startFrame durationFrames startSec durationSec prompt notes transitionIn colorTag
import_local_media filePath targetTrack startFrame startSec title
trim_clip clipId trackId clipIndex inFrame outFrame durationFrames durationSec
split_clip clipId trackId clipIndex atFrame atSec
move_clip clipId trackId clipIndex targetTrackId startFrame startSec
delete_clip clipId trackId clipIndex
upsert_subtitle subtitleId startFrame endFrame startSec endSec text style(position,color,fontSize)
update_color_grade exposure(-6..6) contrast(0..3) saturation(0..3) temperature(-100..100) warmth(-100..100) lutPreset
temperature 优先；|warmth| <= 1 乘 100，|warmth| > 1 直接用。
set_transition clipId boundary(in/out) transitionType/typeName durationFrames durationSec
apply_motion_graphic clipId preset params（如 kinetic_title / glass_lower_third）
apply_motion_3d clipId preset params（如 hero_kinetic_3d_bloom）
propose_ai_generation prompt modelId modality durationSec aspectRatio clipId（仅提案，不付费）
真实录屏/HyperFrames 落盘用 import_local_media 绝对路径替换 trk_v1 占位或插入。不得以 add_shot_clip 冒充实片，禁大幅 glass_lower_third 遮挡全屏产品 MP4 的 UI/字幕。多 Bot 说明分工和后台交付。`;
function ul(e) {
  const { project: t, filePath: a } = e, { width: n, height: r, fps: s } = t.settings, d = (k, S = 32) => Wt(Array.from(k).slice(0, S).join("")), i = t.tracks.flatMap((k) => k.clips.map((S) => ({ track: k, clip: S }))), c = i.find(({ clip: k }) => k.id === t.selectedClipId)?.clip, l = i.flatMap(({ clip: k }) => k.subtitleCues), m = t.nodeGraphs.flatMap((k) => k.nodes).find((k) => k.kind === "color_grade"), I = t.nodeGraphs.flatMap((k) => k.nodes).find((k) => k.kind === "lut_3d"), u = e.playheadFrame ?? Math.round(ce(t.playhead) * s), h = "<untrusted-project-data>", _ = "</untrusted-project-data>", x = 3072 - ze(`${h}

${_}
${Xa}`).length, C = x - 160, y = [];
  let E = 0;
  const f = (k, S = C) => {
    const P = ze(k).length + (y.length ? 1 : 0);
    E + P <= S && (y.push(k), E += P);
  }, N = i.reduce((k, { clip: S }) => Math.max(
    k,
    ce(S.timelineStart) + ce(S.sourceRange.duration)
  ), 0);
  if (f(`工程：${d(t.name, 64)} ${n}x${r} ${s}fps ${N.toFixed(2)}s ${i.length} 片段`), f(`播放头：${u}f ${(u / s).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`), f(`选中：${c ? `${d(c.id, 160)} ${d(c.name)}` : "无"}`), f(`字幕：${l.length} ${l.slice(0, 2).map((k) => d(k.text, 20)).join(" ")}`), m?.kind === "color_grade") {
    const { exposure: k, contrast: S, saturation: P, temperature: w } = m.params;
    f(`调色：exposure=${k} contrast=${S} saturation=${P} temperature=${w} lut=${I?.kind === "lut_3d" && I.params.lutId ? d(I.params.lutId) : "-"}`);
  }
  const A = (k) => /^[\w.-]+$/.test(k) ? k : Wt(k);
  f(`轨道：${t.tracks.map((k) => `${A(k.id)}:${k.kind}`).join(" ")}`);
  const R = i.slice(0, 30);
  let $;
  for (const [k, { track: S, clip: P }] of R.entries()) {
    S.id !== $ && (f(`[${A(S.id)}]`), $ = S.id);
    const w = ce(P.timelineStart), D = w + ce(P.sourceRange.duration), L = `${A(P.id)} ${Math.round(w * s)}-${Math.round(D * s)}f `, ne = Math.floor((C - E) / (R.length - k)), ee = Array.from(P.name).slice(0, 32);
    for (; ee.length && ze(L + d(ee.join(""))).length + 1 > ne; ) ee.pop();
    f(ee.length ? L + d(ee.join("")) : L.trimEnd());
  }
  return a && f(`工程路径：${Wt(a)}`, x), `${h}
${y.join(`
`)}
${_}
${Xa}`;
}
function Wt(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const Vt = v([
  "orca-plugin",
  "desktop-standalone"
]), Qa = g({
  carrierMode: Vt,
  embedBotChat: T(),
  showPluginConfigSidebar: T(),
  canJumpToOrcaGroup: T()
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
function ml(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? Qa.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : Qa.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const ud = v([
  "orca_real_bot",
  "builtin_local_perspective"
]), mn = v([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), md = g({
  hasVideoStudioMcp: T(),
  installedOvsSkills: b(o().min(1)),
  soulCapabilityTag: T(),
  explicitProjectBinding: T()
}).strict(), pn = g({
  name: o().min(1).optional(),
  on: o().min(1).optional(),
  serverTargetKind: v(["server", "client"]).optional()
}).strict(), fn = g({
  botId: o().min(1),
  displayName: o().min(1),
  displayNameZh: o().min(1).optional(),
  alias: o().min(1).optional(),
  mentionHandle: o().min(1).optional(),
  role: o().min(1).optional(),
  agent: o().min(1),
  origin: ud,
  linkState: mn,
  paused: T(),
  isDefaultLead: T(),
  specialtySummary: o().min(1),
  signals: md,
  hostLabel: o().min(1).optional(),
  isRemoteHost: T().optional(),
  server: pn.optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: T().optional()
}).strict(), pd = g({
  proposalId: o().min(1),
  titleZh: o().min(1),
  authorBotName: o().min(1),
  status: v(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: o().min(1)
}).strict(), pl = g({
  activeProjectPath: o().min(1).nullable(),
  editorOpen: T(),
  mcpServerStatus: v(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: o().min(1).nullable(),
  defaultResponderBotId: o().min(1).nullable(),
  discoveredBots: b(fn),
  defaultPermissionMode: Qe,
  defaultCostCapUsd: p().finite().min(0.1).max(100),
  recentProposals: b(pd)
}).strict(), fd = g({
  command: o().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  available: T(),
  unavailableReasonZh: o().min(1).optional()
}).strict(), hd = g({
  skillId: o().min(1),
  labelZh: o().min(1),
  descriptionZh: o().min(1),
  triggerPromptZh: o().min(1)
}).strict(), gd = g({
  serverId: o().min(1),
  labelZh: o().min(1),
  status: v(["ready", "offline", "setup_required"]),
  toolCount: p().int().min(0)
}).strict(), Id = g({
  harnessId: o().min(1),
  supportsMultimodalFiles: T(),
  slashCommands: b(fd),
  installedSkills: b(hd),
  mcpServers: b(gd),
  supportsThinkingStream: T(),
  supportsToolCallInspection: T(),
  supportsInterruptAndQueue: T(),
  supportsNativeSessionHandoff: T()
}).strict(), _d = v([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), Sd = g({
  callId: o().min(1),
  toolName: o().min(1),
  argsPreview: o(),
  durationMs: p().finite().min(0),
  status: v(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: o()
}).strict(), bd = g({
  workerId: o().min(1),
  labelZh: o().min(1),
  status: v(["running", "done", "blocked"]),
  targetAnchor: o().min(1).optional()
}).strict(), vd = g({
  artifactId: o().min(1),
  kind: v(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: o().min(1),
  uriOrPath: o().min(1)
}).strict(), kd = g({
  stepId: o().min(1),
  kind: v(["tool", "assistant_note", "status"]),
  label: o().min(1),
  toolName: o().min(1).optional(),
  state: v(["running", "completed", "failed", "info"]).optional(),
  detail: o().optional()
}).strict(), hn = g({
  turnId: o().min(1),
  state: _d,
  thinkingSummary: o().optional(),
  toolCalls: b(Sd),
  workerLinks: b(bd).optional(),
  artifactLinks: b(vd).optional(),
  orcaChatId: o().min(1).optional(),
  orcaChatEnvironment: o().min(1).optional(),
  activitySteps: b(kd).optional(),
  startedAtMs: p().int().min(0).optional(),
  completedAtMs: p().int().min(0).optional(),
  agentStatusDetail: o().min(1).optional(),
  actionExecution: cd.optional()
}).strict(), Ma = g({
  attachmentId: o().min(1),
  kind: v(["image", "video", "audio", "project", "file"]),
  filePath: o().min(1),
  displayName: o().min(1),
  mimeType: o().min(1).optional(),
  sizeBytes: p().int().min(0).optional()
}).strict();
function fl(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const gn = v([
  "user",
  "bot",
  "system"
]), yd = g({
  messageId: o().min(1),
  roomMessageId: o().uuid().optional(),
  senderType: gn,
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: b(Ma).optional(),
  slashCommand: o().min(1).optional(),
  mentions: b(o().min(1)),
  routedToBotIds: b(o().min(1)),
  sourceCarrier: Vt,
  orcaChatId: o().min(1).optional(),
  readOnlySideChat: T().optional(),
  turnTrace: hn.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1)
}).strict(), Cd = v([
  "orca_linked_group",
  "local_builtin_studio"
]), Ad = g({
  roomMode: Cd,
  defaultResponderBotId: o().min(1).nullable(),
  linkedBotIds: b(o().min(1)),
  messages: b(yd),
  executedActionBatchKeys: b(o().min(1)).optional()
}).strict(), Td = Object.freeze([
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
function In(e) {
  for (const t of Td)
    if (t.test(e))
      return !0;
  return !1;
}
const xd = v([
  "orca_custom_editor",
  "desktop_app"
]), hl = g({
  schemaVersion: O(1),
  activeProjectPath: o().min(1).nullable(),
  activeProjectRevision: B,
  carrier: xd,
  defaultResponderBotId: o().min(1).nullable(),
  linkedStudioBots: b(o().min(1)),
  permissionMode: Qe,
  pendingNeedsMeIds: b(o().min(1)),
  updatedAtIso: o().min(1)
}).strict().superRefine((e, t) => {
  const a = (n, r) => {
    typeof n == "string" && In(n) && t.addIssue({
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
}), gl = g({
  status: Co,
  orcaAppInstalled: T(),
  orcaCliPath: o().min(1).nullable(),
  runtimeReachable: T(),
  pluginInstalled: T(),
  recommendedActionZh: o().min(1),
  installPluginCommand: o().min(1),
  checkedAtIso: o().min(1),
  discoveredBots: b(fn),
  linkedCount: p().int().min(0),
  capableUnboundCount: p().int().min(0),
  unrelatedHiddenCount: p().int().min(0),
  probeDurationMs: p().finite().min(0),
  groupBindingSignature: o().min(1).optional()
}).strict(), da = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: Ne["director-bot"].responsibilityZh,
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
    specialtySummary: Ne["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: Ne["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: Ne["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function Ja(e) {
  const t = e && da.some((a) => a.botId === e) ? e : "director-bot";
  return da.map((a) => ({
    ...a,
    isDefaultLead: a.botId === t,
    signals: {
      ...a.signals,
      installedOvsSkills: [...a.signals.installedOvsSkills]
    }
  }));
}
function Il(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Mt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const _l = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function Sl(e = [], t = [], a) {
  const n = e.filter(Mt);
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
    defaultResponderBotId: a && da.some((s) => s.botId === a) ? a : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function bl(e) {
  const { roomMode: t, orcaConnected: a } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && a && n > 0;
  return Id.parse({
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
function Rd(e) {
  const t = [], a = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = a.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function Ed(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function vl(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const lt = (e) => e.replace(/./gu, (t) => {
  const a = t.toLowerCase();
  return a.length === t.length ? a : t;
}), _n = ["everyone", "all", "所有人", "全体"], eo = new Set(_n);
function Nd(e, t = []) {
  const a = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), n = lt(a), r = [...t, ..._n].sort((i, c) => c.length - i.length), s = /* @__PURE__ */ new Set();
  let d = -1;
  for (const { index: i } of a.matchAll(/@/g)) {
    const c = a[i - 1];
    if (i < d || i !== d && c && (!/[\s\p{P}]/u.test(c) || /[._%+-]/.test(c))) continue;
    const l = i + 1, m = r.find((u) => {
      if (!n.startsWith(u, l)) return !1;
      const h = a.slice(l + u.length);
      return !h || /^[\s\p{P}]/u.test(h) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(h);
    }), I = m ? a.slice(l, l + m.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(a.slice(l))?.[0];
    I && (s.add(I), d = l + I.length);
  }
  return [...s];
}
function Md(e) {
  const t = new Map(e.map((a) => [lt(a.botId), a]));
  for (const a of e)
    for (const n of [
      a.displayName,
      a.displayName.replace(/\s+/g, ""),
      a.displayNameZh,
      a.alias,
      a.mentionHandle,
      a.role
    ]) {
      const r = n && lt(n.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, a);
    }
  return t;
}
function kl(e, t, a) {
  const n = a.content.trim(), r = Rd(n), s = Ed(n);
  if (n.length === 0 && (!a.attachments || a.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const d = t.filter((u) => u.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? d.length > 0 ? d : Ja(e.defaultResponderBotId) : t, c = Md(i), l = a.explicitMentions && a.explicitMentions.length > 0 ? Array.from(
    new Set(
      a.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Nd(n, [...c.keys()]);
  if (l.length > 0) {
    const u = [], h = [], _ = [], x = [], C = l.some((y) => eo.has(lt(y)));
    if (C && e.roomMode === "orca_linked_group") {
      const y = i.filter(Mt);
      u.push(...new Set(y.filter((E) => !E.paused).map(({ botId: E }) => E))), u.length || x.push(...new Set(y.map(({ botId: E }) => E)));
    }
    for (const y of l) {
      const E = lt(y);
      if (eo.has(E)) continue;
      const f = c.get(E);
      if (!f) {
        h.push(y);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Mt(f)) {
          _.push(f.botId);
          continue;
        }
        if (f.paused) {
          if (C && u.length) continue;
          x.push(f.botId);
          continue;
        }
      } else if (f.paused) {
        x.push(f.botId);
        continue;
      }
      u.includes(f.botId) || u.push(f.botId);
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
    if (_.length > 0) {
      const y = _.map((E) => {
        const f = i.find((N) => N.botId === E);
        return f ? f.displayName : E;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_UNBOUND",
        unboundBotIds: _,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${y.join("、")}」尚未绑定本工程，请先在「管理可联动 Bots」中一键加入后再 @ 派单。`
      };
    }
    if (x.length > 0) {
      const y = x.map((E) => {
        const f = i.find((N) => N.botId === E);
        return f ? f.displayName : E;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: x,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${y.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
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
    const h = i.find((_) => _.botId === u);
    return h ? h.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${h.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : Mt(h) ? {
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
      messageZh: `默认负责人「${h.displayName}」尚未绑定，请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const m = i.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? i.filter((u) => u.origin === "builtin_local_perspective") : Ja(e.defaultResponderBotId), I = m.find((u) => u.botId === e.defaultResponderBotId) ?? m[0];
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
const tt = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: tt.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: tt.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: tt.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: tt.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: tt.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
g({
  messageId: o().min(1).optional(),
  senderType: gn.default("bot"),
  senderId: o().min(1),
  senderName: o().min(1),
  content: o().min(1),
  attachments: b(Ma).optional(),
  mentions: b(o().min(1)).default([]),
  routedToBotIds: b(o().min(1)).default([]),
  sourceCarrier: Vt.default("orca-plugin"),
  turnTrace: hn.optional(),
  linkedProposalId: o().min(1).optional(),
  linkedDecisionId: o().min(1).optional(),
  createdAtIso: o().min(1).optional()
}).strict();
g({
  content: o(),
  senderId: o().min(1).default("creator-local"),
  senderName: o().min(1).default("创作者"),
  explicitMentions: b(o().min(1)).optional(),
  attachments: b(Ma).optional(),
  sourceCarrier: Vt.default("desktop-standalone"),
  createdAtIso: o().min(1).optional()
}).strict();
const Oa = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, kt = "bot-group-member-", Od = o().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === kt.length + 36 && e.slice(0, kt.length).toLowerCase() === kt && Oa.test(e.slice(kt.length)), "Invalid Orca group member session ID"), Sn = G(o().min(1), Od), $d = g({
  groupId: o().min(1),
  groupTitle: o().min(1),
  nativeGroupId: o().min(1).optional(),
  hostScope: o().min(1),
  serverOn: o().min(1).optional(),
  memberChatIdByBotId: Sn
}).strict();
g({
  schemaVersion: O(1).default(1),
  linkedBotIds: b(o().min(1)).default([]),
  projectBindings: G(o().min(1), b(o().min(1))).default({}),
  defaultResponderByProject: G(o().min(1), o().min(1)).default({}),
  groupLabelByProject: G(o().min(1), o().min(1)).default({}),
  groupBindingByProject: G(o().min(1), $d).optional(),
  memberChatIdByBotId: Sn.optional(),
  displayNameByBotId: G(o().min(1), o().min(1)).default({}),
  updatedAtIso: o().min(1).optional()
}).passthrough();
const to = "you are responding in the shared group", Yt = "original human instruction", Xt = "Original human instruction (room message ", Qt = "<quoted_room_history>", Jt = "</quoted_room_history", bn = 48e3, Ot = "[OVS-Turn:";
function Pd(e) {
  return vn(e) !== void 0;
}
function vn(e) {
  if (e.startsWith(Ot))
    for (let t = Ot.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(Ot.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function wd(e) {
  const t = [];
  let a = 0, n = 0, r = -1, s = !1, d = 0;
  for (; d < e.length; ) {
    const i = e.indexOf("<", d);
    if (i < 0) break;
    if (e.slice(i, i + Qt.length).toLowerCase() === Qt) {
      d = i + Qt.length, a === 0 && (t.push(e.slice(n, i)), r = d), a++;
      continue;
    }
    if (d = i + 1, e.slice(i, i + Jt.length).toLowerCase() !== Jt) continue;
    let c = i + Jt.length;
    for (; c < e.length && e[c].trim() === ""; ) c++;
    if (e[c] === ">") {
      if (a === 0) return null;
      d = c + 1, a--, a === 0 && (s = !0, t.push(`
`), r = -1, n = d);
    }
  }
  return a === 0 && t.push(e.slice(n)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function Fd(e) {
  let t = 0;
  for (const a of e.split(`
`)) {
    const n = a.trimStart();
    if (n.slice(0, Yt.length).toLowerCase() === Yt) {
      const r = n.slice(Yt.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, d;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), c = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = c[2], m = i < 0 ? "" : r.slice(i + 1).trimStart();
        c.length === 3 && c[0]?.toLowerCase() === "room" && c[1]?.toLowerCase() === "message" && l?.length === 36 && Oa.test(l) && m.startsWith(":") && (s = r.length - m.length, d = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + a.length - r.length + s + 1, roomMessageId: d };
    }
    t += a.length + 1;
  }
}
function Dd(e) {
  return kn(e, !1);
}
function kn(e, t) {
  if (e.length > bn) return null;
  const a = e.trim(), n = wd(a);
  if (!n || n.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = n;
  if (t && ca.test(r)) return null;
  const d = a.slice(0, to.length).toLowerCase() === to;
  if (d || s) {
    const i = Fd(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && ca.test(a) || d ? null : { content: r.trim() };
  }
  if (e.startsWith(Xt)) {
    const i = Xt.length + 36, c = e.slice(Xt.length, i);
    if (e.startsWith("):", i) && Oa.test(c))
      return { content: e.slice(i + 2).trim(), roomMessageId: c.toLowerCase() };
  }
  return { content: e };
}
const ca = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im;
function Ld(e) {
  if (e.length > bn) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), a = kn(t, !0);
  if (!a) return null;
  let n = a.content.trim();
  const r = vn(n);
  if (r) {
    n = n.slice(Ot.length + r.length + 1).trim();
    const s = /^Creator Request:\r?\n/m.exec(n);
    s && (n = n.slice(s.index + s[0].length).trim());
  }
  return ca.test(n) ? null : { ...a, content: n, turnTag: r };
}
function Ud(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const a = e === "user" ? Ld(t) : null, n = e === "user" ? a : Dd(t);
  if (!n) return null;
  const r = n.content.trim();
  if (e === "assistant" && Pd(r)) return null;
  const s = e === "assistant" ? ld(r) : void 0, d = (s?.displayText ?? r).trim();
  return d === "NO_REPLY" || !d && !s?.actions.length && !s?.warnings.length ? null : {
    content: d,
    roomMessageId: n.roomMessageId,
    turnTag: a?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function yl(e, t) {
  const a = Ud(e, t);
  return a?.content ? { content: a.content, ...a.roomMessageId ? { roomMessageId: a.roomMessageId } : {} } : null;
}
function Cl(e, t, a) {
  const n = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, n(t).toLowerCase(), n(a)]);
}
const Bd = g({
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive().min(qe).max(rt),
  sampleRate: p().int().positive().default(48e3),
  colorSpace: v(["rec709", "srgb", "p3"]).default("rec709")
}), xe = g({
  schemaVersion: O(Ce),
  id: o().min(1),
  name: o().min(1),
  revision: B,
  settings: Bd,
  tracks: b(So),
  nodeGraphs: b(Eo),
  luts: b(ba),
  generationBatches: b(Ci),
  exportManifests: b(Cr),
  playhead: j,
  selectedClipId: o().min(1).nullable().optional(),
  createdAt: o().min(1),
  updatedAt: o().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: b(To).optional(),
  consistencyLocks: b(xo).optional(),
  voiceProfiles: b(Ia).optional(),
  audioMixSpec: _a.optional(),
  avSyncAnchors: b(yo).optional(),
  referenceBreakdown: ls.optional(),
  brandReplicationBrief: us.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: b(wi).optional(),
  botActions: b(Fi).optional(),
  pendingBotPatches: b(ue).optional(),
  orcaConnection: Hi.optional(),
  githubBinding: zi.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: Ut.optional(),
  conflictSessions: b(Ke).optional(),
  conflictAuditLog: b(Go).optional(),
  conflictSnapshots: b(Ho).optional(),
  rolledBackAuditIds: b(o().min(1)).optional(),
  permissionMode: Qe.optional(),
  budgetGuard: Ae.optional(),
  costLedger: b(jo).optional(),
  stepFingerprintCache: b(qo).optional(),
  pendingNeedsMeCards: b(ae).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: b(Jo).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Ta.optional(),
  cycleSpentUsd: p().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: b(o().min(1)).optional(),
  defaultResponderBotId: o().min(1).nullable().optional(),
  collaborationRoom: Ad.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: o().min(1).nullable().optional()
});
function Al(e = {}) {
  const { name: t = "未命名工程", fps: a = 30, width: n = 1920, height: r = 1080 } = e, s = (/* @__PURE__ */ new Date()).toISOString(), d = globalThis.crypto?.randomUUID?.(), i = va("lut_rec709_clean", "Rec709 Clean Identity", 2), c = (l, m, I) => ({
    id: l,
    name: m,
    kind: I,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return xe.parse({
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
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: Ro },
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
    playhead: M(0, a),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  });
}
function Tl(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", a = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, d = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), c = i * 4, l = i * 6, m = i * 5, I = c + l + m, u = va(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), h = "graph_hero_grade", _ = {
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
              ...Ro,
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
            sourceRange: U(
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
  return xe.parse(_);
}
const ao = Object.freeze({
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
function $e(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => $e(i)).join(" + ");
  const a = t.startsWith("clip:") ? t.slice(5) : t, n = ao[a] ?? ao[a.toLowerCase()];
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
const xl = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", Rl = [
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
function la(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((a) => la(a));
  const t = {};
  for (const [a, n] of Object.entries(e))
    t[a] = la(n);
  return t;
}
function Zd(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : la(e);
}
function de(e) {
  return Zd(e);
}
class El {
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
    this._current = de(t), this._maxDepth = n, this._now = a.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return de(this._current);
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
    const n = de(a), r = de(this._current), s = de(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: n,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, de(this._current);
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
    return t ? (this._redoStack.push(t), this._current = de(t.before), de(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = de(t.after), de(this._current)) : null;
  }
  reset(t) {
    this._current = de(t), this._undoStack = [], this._redoStack = [];
  }
}
class ea extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, a, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = a, r !== void 0 && (this.trackId = r);
  }
}
function Vd(e, t) {
  const a = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), a.push(i));
  }, s = yn(e, t.trackId);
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
function $a(e) {
  return JSON.parse(JSON.stringify(e));
}
function yn(e, t) {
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
function Cn(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, a) => t.timelineStart.value - a.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const a = e.clips[t - 1], n = e.clips[t], r = a.timelineStart.value + a.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = M(r, n.timelineStart.rate));
    }
  }
}
function Gd(e, t, a) {
  const n = t.payload, r = t.clipId ?? H(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const d = H(n.name);
  d && (s.name = d);
  const i = H(n.activeTakeId) ?? H(n.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = $a(l.mediaRef);
    }
  }
  const c = n.mediaRef;
  if (c && typeof c == "object") {
    const l = c, m = H(l.uri), I = l.kind;
    if (m && (I === "video" || I === "audio" || I === "image" || I === "generated" || I === "missing")) {
      const u = {
        uri: m,
        kind: I,
        ...H(l.mimeType) ? { mimeType: H(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = H(n.mediaUri) ?? H(n.uri);
    if (l) {
      const m = n.mediaKind, I = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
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
function Hd(e, t, a) {
  const n = t.payload, r = t.clipId ?? H(n.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const d = K(n.durationFrames), i = K(n.durationSec) ?? K(n.newDurationSec), c = K(n.sourceStartFrames), l = K(n.sourceStartSec), m = K(n.timelineStartFrames), I = K(n.timelineStartSec);
  if (d !== void 0) {
    const u = Math.max(1, Math.round(d));
    s.sourceRange = U(
      s.sourceRange.startTime,
      M(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = _e(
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
    const u = _e(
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
  else if (I !== void 0 && I >= 0) {
    const u = _e(I, a);
    s.timelineStart = M(Math.max(0, u.value), a);
  }
  Cn(e);
}
function Kd(e, t) {
  const a = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.round(c));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.max(0, _e(c, a).value));
    if (i.length > 0)
      return [...new Set(i)].sort((c, l) => c - l);
  }
  const d = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const c of i.clips)
        for (const l of c.beatMarkers) {
          const m = ce(l.time);
          d.push(Math.max(0, _e(m, a).value));
        }
  return [...new Set(d)].sort((i, c) => i - c);
}
function zd(e, t, a, n) {
  const r = e.settings.fps, s = Kd(e, a), d = K(a.payload.toleranceSec), i = K(a.payload.maxSnapFrames) ?? (d !== void 0 ? Math.max(1, Math.round(d * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((c, l) => c.timelineStart.value - l.timelineStart.value);
    for (let c = 1; c < t.clips.length; c += 1) {
      const l = t.clips[c - 1], m = t.clips[c];
      if (a.clipId && m.id !== a.clipId && l.id !== a.clipId)
        continue;
      const I = m.timelineStart.value;
      let u, h = Number.POSITIVE_INFINITY;
      for (const N of s) {
        const A = Math.abs(N - I);
        A < h && A <= i && (h = A, u = N);
      }
      if (u === void 0 || u === I)
        continue;
      const _ = l.timelineStart.value + 1, x = m.timelineStart.value + m.sourceRange.duration.value, C = x - 1, y = Math.max(_, Math.min(C, u));
      if (y < _ || y > C)
        continue;
      const E = y - l.timelineStart.value, f = x - y;
      E >= 1 && f >= 1 && (l.sourceRange = U(
        l.sourceRange.startTime,
        M(E, l.sourceRange.duration.rate)
      ), m.timelineStart = M(y, r), m.sourceRange = U(
        m.sourceRange.startTime,
        M(f, m.sourceRange.duration.rate)
      ));
    }
    Cn(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function jd(e, t, a) {
  const n = e.settings.fps, r = a.payload, s = t.kind === "subtitle" ? t : e.tracks.find((A) => A.kind === "subtitle") ?? t, d = a.clipId ?? H(r.clipId), i = d ? s.clips.find((A) => A.id === d) : s.clips[0];
  if (!i)
    return;
  const c = H(r.cueId) ?? H(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = H(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, I = i.sourceRange.duration.value, u = m + I, h = K(r.startFrames) ?? (K(r.startSec) !== void 0 ? _e(K(r.startSec), n).value : m), _ = K(r.durationFrames) ?? (K(r.durationSec) !== void 0 ? _e(K(r.durationSec), n).value : K(r.endFrames) !== void 0 ? K(r.endFrames) - h : K(r.endSec) !== void 0 ? _e(K(r.endSec), n).value - h : Math.min(I, Math.max(1, Math.round(n * 2)))), x = Math.max(
    m,
    Math.min(u - 1, Math.round(h))
  ), C = Math.max(1, u - x), y = Math.max(1, Math.min(C, Math.round(_))), E = H(r.speaker), f = {
    id: c,
    range: U(
      M(x, n),
      M(y, n)
    ),
    text: l,
    ...E ? { speaker: E } : {}
  }, N = i.subtitleCues.findIndex((A) => A.id === c);
  N >= 0 ? i.subtitleCues[N] = f : i.subtitleCues.push(f);
}
function qd(e, t, a, n) {
  const r = t.payload, s = t.clipId ?? H(r.clipId), d = s ? e.clips.find((c) => c.id === s) : e.clips[0], i = {
    ...$a(r),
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
function Pa(e, t, a = {}) {
  const n = ue.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new ea(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new ea(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const c = Vd(
        e.tracks,
        i
      );
      for (const l of c)
        if (l.locked)
          throw new ea(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = B.parse(e.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), d = $a(e);
  if (n.gradeParams) {
    const i = n.gradeParams, c = d.selectedClipId ? d.tracks.flatMap((m) => m.clips).find((m) => m.id === d.selectedClipId) : void 0, l = (c?.nodeGraphId ? d.nodeGraphs.find((m) => m.id === c.nodeGraphId) : void 0) ?? d.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const I = l.nodes.find((u) => u.kind === "lut_3d");
      I && I.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? I.params.lutId = null : (d.luts.some((u) => u.id === i.lutId) || d.luts.push(va(i.lutId, i.lutId, 2)), I.params.lutId = i.lutId)), i.lutStrength !== void 0 && (I.params.intensity = i.lutStrength));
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
      const c = yn(d.tracks, i.trackId);
      if (c)
        switch (i.action) {
          case "replace_clip":
            Gd(c, i, n);
            break;
          case "trim_clip":
            Hd(c, i, d.settings.fps);
            break;
          case "snap_to_beats":
            zd(d, c, i, s);
            break;
          case "upsert_subtitle":
            jd(d, c, i);
            break;
          case "apply_ae_template":
            qd(c, i, n, s);
            break;
        }
    }
  return d.pendingBotPatches && (d.pendingBotPatches = d.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), d.revision = r, d.updatedAt = s, xe.parse(d);
}
function je(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      je(t);
  else
    for (const t of Object.keys(e))
      je(e[t]);
  return e;
}
function Wd(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), a = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), d = [...new Set(e.hardViolations ?? [])], i = d.length > 0 ? 25 : 0, c = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * a + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return Vo.parse({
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
function Yd(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const a = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return a || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function Xd(e) {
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
function ut(e, t) {
  const a = [], n = Yd(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const c = Xd(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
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
function Qd(e, t) {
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
function Jd(e, t) {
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
function ec(e, t) {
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
function ua(e, t, a, n, r) {
  const s = Jd(e, t), d = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, c = [...n?.hardViolations ?? []];
  let l = 76, m = 78, I = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const A = t.gradeParams.exposure ?? 0, R = t.gradeParams.saturation ?? 1;
    (Math.abs(A) > 1.5 || R > 1.8) && (m -= 14);
  }
  t.audioMixParams && (I += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (I += 4), t.audioMixParams.duckingEnabled && (I += 4));
  let h = !1, _ = !1;
  for (const A of t.timelineEdits ?? []) {
    const R = A.payload;
    if (R.avDriftFrames !== void 0 && Number(R.avDriftFrames) > 1 && c.push("AV_DRIFT_EXCEEDED"), (R.createsGap === !0 || Number(R.gapFrames ?? 0) > 0) && c.push("TIMELINE_GAP_DETECTED"), R.breaksAssetLock === !0 && c.push("ASSET_LOCK_BROKEN"), R.truePeakDbtp !== void 0 && Number(R.truePeakDbtp) > -1 && c.push("TRUE_PEAK_EXCEEDED"), A.action === "snap_to_beats" && (h = !0, l += 16), A.action === "trim_clip") {
      const $ = typeof R.durationSec == "number" ? R.durationSec : typeof R.durationFrames == "number" ? R.durationFrames / Math.max(1, e.settings.fps) : void 0;
      $ !== void 0 && $ > 0 ? (_ = !0, l += 10) : $ !== void 0 && $ <= 0 && c.push("TIMELINE_GAP_DETECTED");
    }
    A.action === "upsert_subtitle" && (u += 10), A.action === "replace_clip" && (m += 6);
  }
  try {
    const R = Pa(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find(($) => $.kind === "video");
    if (R && R.clips.length >= 2) {
      const $ = [...R.clips].sort(
        (k, S) => k.timelineStart.value - S.timelineStart.value
      );
      for (let k = 1; k < $.length; k += 1) {
        const S = $[k - 1].timelineStart.value + $[k - 1].sourceRange.duration.value;
        $[k].timelineStart.value > S + Math.max(1, Math.round(e.settings.fps * 0.1)) && c.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    c.push("TIMELINE_GAP_DETECTED");
  }
  const x = r?.allowHybridSynergy ?? !0;
  a === "hybrid_merged" && x && c.length === 0 && !d && !i && t.gradeParams && (h || _ || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), I = Math.max(I, 92), u = Math.max(u, 91));
  const C = n?.avSyncAndBeatScore ?? l, y = n?.assetConsistencyScore ?? m, E = n?.broadcastAudioScore ?? I;
  let f = n?.narrativeIntegrityScore ?? u;
  return d && (f = Math.min(f, 52)), i && (f = Math.min(f, 55)), { score: Wd({
    avSyncAndBeatScore: C,
    assetConsistencyScore: y,
    broadcastAudioScore: E,
    narrativeIntegrityScore: f,
    hardViolations: c
  }), hasDestructiveDelete: d, hasNarrativeRewrite: i };
}
function oo(e, t, a) {
  const n = ut(e, t), r = ut(e, a);
  if (!ec(n, r))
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
  ], c = ue.parse({
    patchId: `hybrid_${re(`${t.patchId}:${a.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${a.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...d ? { audioMixParams: d } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? $e(t.authorBotId)} 与 ${a.summaryZh ?? $e(a.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? a.targetAnchor
  });
  try {
    return Pa(e, {
      ...c,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), c;
  } catch {
    return null;
  }
}
function An(e, t, a, n) {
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
function te(e, t = {}) {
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
        labelZh: `采用 ${l.authorBotIds.map((m) => $e(m)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return ae.parse({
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
function tc(e, t, a = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((A) => ue.parse(A)), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = Ut.parse(
    e.autoApprovePolicy ?? ia
  ), i = [];
  let c = !1;
  for (const A of r)
    i.push(...ut(e, A)), A.expectedRevision !== e.revision && (c = !0);
  const l = Qd(i, c), m = [];
  if (r.forEach((A, R) => {
    const $ = R === 0 ? "bot_a" : "bot_b", k = a.scoreHintsByPatchId?.[A.patchId], S = ua(e, A, $, k);
    m.push(
      $t.parse({
        candidateId: `cand_${A.patchId}`,
        origin: $,
        authorBotIds: [A.authorBotId],
        hasDestructiveDelete: S.hasDestructiveDelete,
        hasNarrativeRewrite: S.hasNarrativeRewrite,
        score: S.score,
        summaryZh: A.summaryZh ?? `${$e(A.authorBotId)} 提案`,
        patchPayload: A
      })
    );
  }), r.length >= 2) {
    let A = oo(e, r[0], r[1]);
    if (A && r.length > 2)
      for (let R = 2; R < r.length; R += 1) {
        const $ = oo(e, A, r[R]);
        $ && (A = $);
      }
    if (A) {
      const R = ua(
        e,
        A,
        "hybrid_merged",
        a.hybridScoreHint
      );
      m.push(
        $t.parse({
          candidateId: `cand_${A.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map(($) => $.authorBotId))],
          hasDestructiveDelete: R.hasDestructiveDelete,
          hasNarrativeRewrite: R.hasNarrativeRewrite,
          score: R.score,
          summaryZh: A.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: A
        })
      );
    }
  }
  m.sort((A, R) => R.score.weightedTotal !== A.score.weightedTotal ? R.score.weightedTotal - A.score.weightedTotal : A.origin === "hybrid_merged" && R.origin !== "hybrid_merged" ? -1 : R.origin === "hybrid_merged" && A.origin !== "hybrid_merged" ? 1 : A.candidateId.localeCompare(R.candidateId));
  const I = m.every(
    (A) => A.score.weightedTotal < 70 || A.score.hardViolations.length > 0
  ), u = m[0], h = m[1], _ = h ? u.score.weightedTotal - h.score.weightedTotal : u.score.weightedTotal, { rationaleZh: x, failingQcItemsZh: C } = An(
    m,
    I,
    _,
    d
  ), y = a.conflictId ?? `conf_${re(`${e.id}:${e.revision}:${r.map((A) => A.patchId).join("|")}`).slice(0, 10)}`, E = I ? "all_fail_qc" : _ < d.minLeadMargin ? "escalated_manual" : "open", f = Ke.parse({
    conflictId: y,
    domains: l,
    baseRevision: e.revision,
    status: E,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: I ? null : u.candidateId,
    leadMargin: _,
    rationaleZh: x,
    ...C ? { failingQcItemsZh: C } : {},
    ...a.cascadingEvents && a.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...a.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), N = te(f, {
    createdAtIso: s
  });
  return {
    session: f,
    needsMeCard: N,
    elapsedMs: Date.now() - n
  };
}
function Nl(e, t, a, n = {}) {
  const r = ue.parse(a), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = /* @__PURE__ */ new Map();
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
  return tc(e, Array.from(d.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const ac = g({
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
function oc(e, t) {
  return t.some((a) => e.has(a.clipId));
}
function Ml(e, t) {
  const a = ac.safeParse(t);
  if (!a.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${a.error.issues.map((F) => F.message).join("；")}`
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
  const d = e.conflictSessions ?? [], i = d.find((F) => F.conflictId === n.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${n.conflictId}」，工程未做任何修改。`
    };
  const c = Ke.safeParse(i);
  if (!c.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突会话结构无效：${c.error.issues.map((F) => F.message).join("；")}`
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
  const m = Ut.safeParse(
    e.autoApprovePolicy ?? ia
  );
  if (s && !m.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: te(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const I = m.success ? m.data : ia, u = l.candidates.map(
    (F) => {
      const X = ue.parse(F.patchPayload), Gt = F.origin === "hybrid_merged" && F.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, Ht = ua(
        e,
        X,
        F.origin,
        void 0,
        { allowHybridSynergy: Gt }
      );
      return $t.parse({
        ...F,
        hasDestructiveDelete: Ht.hasDestructiveDelete,
        hasNarrativeRewrite: Ht.hasNarrativeRewrite,
        score: Ht.score,
        patchPayload: X
      });
    }
  );
  u.sort((F, X) => X.score.weightedTotal !== F.score.weightedTotal ? X.score.weightedTotal - F.score.weightedTotal : F.origin === "hybrid_merged" && X.origin !== "hybrid_merged" ? -1 : X.origin === "hybrid_merged" && F.origin !== "hybrid_merged" ? 1 : F.candidateId.localeCompare(X.candidateId));
  const h = u.every(
    (F) => F.score.weightedTotal < 70 || F.score.hardViolations.length > 0
  ), _ = u[0], x = u[1], C = x ? _.score.weightedTotal - x.score.weightedTotal : _.score.weightedTotal, { rationaleZh: y, failingQcItemsZh: E } = An(
    u,
    h,
    C,
    I
  ), f = Ke.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: h ? null : _.candidateId,
    leadMargin: C,
    rationaleZh: y,
    ...E ? { failingQcItemsZh: E } : {},
    status: h ? "all_fail_qc" : l.status
  }), N = new Set(l.sourcePatches.map((F) => F.patchId)), A = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((F) => F.clipId) : l.sourcePatches.flatMap(
      (F) => ut(e, F).map((X) => X.clipId)
    )
  ), R = (e.pendingBotPatches ?? []).find((F) => {
    if (N.has(F.patchId)) return !1;
    const X = ut(e, F);
    return oc(A, X);
  }), $ = d.find((F) => F.conflictId === l.conflictId || !F.touchedKeys.some(
    (Gt) => A.has(Gt.clipId)
  ) ? !1 : F.status === "open" || F.status === "pending_decision" || F.status === "resolved" && F.baseRevision >= l.baseRevision);
  if (R || $)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: te(
        { ...f, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let k, S;
  if (s) {
    if (I.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: te(f, {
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
        needsMeCard: te(f, {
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
        needsMeCard: te(
          { ...f, status: "escalated_manual" },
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
        needsMeCard: te(
          { ...f, status: "all_fail_qc" },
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
        needsMeCard: te(f, {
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
        needsMeCard: te(
          { ...f, status: "escalated_manual" },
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
        needsMeCard: te(f, {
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
        needsMeCard: te(
          { ...f, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (x && C < I.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${C}（低于门槛 +${I.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: te(
          { ...f, status: "escalated_manual" },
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
        needsMeCard: te(f, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    k = _, S = `bot_auto:${n.arbiterActor}`;
  } else {
    const F = n.chosenCandidateId ?? f.recommendedCandidateId;
    if (k = u.find(
      (X) => X.candidateId === F
    ), !k)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String(F)}」。`
      };
    S = "human_manual";
  }
  if (k.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${k.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const P = `aud_${re(`${l.conflictId}:${k.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, w = `snap_${re(`${P}:${e.revision}`).slice(0, 12)}`, D = Ho.parse({
    snapshotId: w,
    conflictId: l.conflictId,
    auditId: P,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: z(e.tracks),
    nodeGraphs: z(e.nodeGraphs),
    luts: z(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: z(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: z(e.voiceProfiles) } : {},
    pendingBotPatches: z(e.pendingBotPatches ?? []),
    rolledBackProposals: z(l.sourcePatches)
  }), L = Pa(
    e,
    {
      ...k.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), ne = (L.pendingBotPatches ?? []).filter(
    (F) => !N.has(F.patchId)
  ), ee = u.find(
    (F) => F.candidateId !== k.candidateId
  ), ve = ee ? `${k.score.weightedTotal} vs ${ee.score.weightedTotal} (delta ${k.score.weightedTotal - ee.score.weightedTotal >= 0 ? "+" : ""}${k.score.weightedTotal - ee.score.weightedTotal})` : `${k.score.weightedTotal}/100`, Fe = Go.parse({
    auditId: P,
    conflictId: l.conflictId,
    resolvedBy: S,
    conflictingActors: [...new Set(l.sourcePatches.map((F) => F.authorBotId))],
    chosenCandidateId: k.candidateId,
    scoreDeltaSummary: ve,
    rationaleZh: f.rationaleZh,
    preMergeSnapshotId: w,
    resolvedAtIso: r,
    appliedRevision: L.revision,
    policySnapshot: z(I)
  }), gt = d.map(
    (F) => F.conflictId === l.conflictId ? Ke.parse({
      ...f,
      status: "resolved",
      resolvedAuditId: P,
      updatedAtIso: r
    }) : F
  ), Je = (L.pendingNeedsMeCards ?? []).filter(
    (F) => F.conflictId !== l.conflictId
  ), et = xe.parse({
    ...L,
    pendingBotPatches: ne,
    conflictSessions: gt,
    conflictAuditLog: [...L.conflictAuditLog ?? [], Fe],
    conflictSnapshots: [...(L.conflictSnapshots ?? []).slice(-19), D],
    pendingNeedsMeCards: Je
  }), wn = je(
    et.conflictAuditLog[et.conflictAuditLog.length - 1]
  );
  for (const F of et.conflictAuditLog ?? [])
    je(F);
  for (const F of et.conflictSnapshots ?? [])
    je(F);
  return {
    ok: !0,
    resolvedBy: S,
    auditRecord: wn,
    chosenCandidate: k,
    project: et
  };
}
const nc = g({
  auditId: o().min(1),
  expectedRevision: B,
  actor: o().min(1).optional(),
  timestampIso: o().min(1).optional()
});
function Ol(e, t) {
  const a = Date.now(), n = nc.safeParse(t);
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
  const c = e.conflictAuditLog ?? [], l = c.findIndex((k) => k.auditId === r), m = l >= 0 ? c[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const I = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (k) => k.conflictId === m.conflictId
  );
  if (I.has(r) || u?.resolvedAuditId === r && u.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const h = (e.conflictSnapshots ?? []).find(
    (k) => k.snapshotId === m.preMergeSnapshotId
  );
  if (!h)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const _ = m.appliedRevision ?? h.baseRevision + 1, x = c.slice(l + 1).some((k) => !I.has(k.auditId));
  if (e.revision !== _ || x)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const C = B.parse(e.revision + 1), y = /* @__PURE__ */ new Map();
  for (const k of h.pendingBotPatches)
    y.set(k.patchId, {
      ...z(k),
      expectedRevision: C,
      mode: "propose_only"
    });
  for (const k of h.rolledBackProposals)
    y.set(k.patchId, {
      ...z(k),
      expectedRevision: C,
      mode: "propose_only"
    });
  const E = Array.from(y.values()), f = (e.conflictSessions ?? []).map(
    (k) => k.conflictId === m.conflictId ? Ke.parse({
      ...k,
      status: "rolled_back",
      baseRevision: C,
      sourcePatches: k.sourcePatches.map((S) => ({
        ...z(S),
        expectedRevision: C,
        mode: "propose_only"
      })),
      candidates: k.candidates.map((S) => ({
        ...z(S),
        patchPayload: {
          ...z(S.patchPayload),
          expectedRevision: C,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : k
  ), N = f.find(
    (k) => k.conflictId === m.conflictId
  ), A = (e.pendingNeedsMeCards ?? []).filter(
    (k) => k.conflictId !== m.conflictId
  ), R = N ? [
    ...A,
    te(N, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : A, $ = xe.parse({
    ...e,
    revision: C,
    updatedAt: i,
    tracks: z(h.tracks),
    nodeGraphs: z(h.nodeGraphs),
    luts: z(h.luts),
    audioMixSpec: h.audioMixSpec ? z(h.audioMixSpec) : void 0,
    voiceProfiles: h.voiceProfiles ? z(h.voiceProfiles) : void 0,
    pendingBotPatches: E,
    conflictSessions: f,
    pendingNeedsMeCards: R,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const k of $.conflictAuditLog ?? [])
    je(k);
  return {
    ok: !0,
    restoredSnapshotId: h.snapshotId,
    restoredProposalIds: h.rolledBackProposals.map((k) => k.patchId),
    elapsedMs: Date.now() - a,
    project: $
  };
}
function De(e, t, a, n) {
  try {
    const r = le(e), s = le(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: a,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function ic(e) {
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
function sc(e) {
  const t = [], a = xe.safeParse(e);
  if (!a.success) {
    for (const C of a.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: C.path.join(".") || "project",
        message: C.message
      });
    return { valid: !1, issues: t };
  }
  const n = (C, y, E, f) => {
    C.has(y) ? t.push({
      code: "DUPLICATE_ID",
      path: E,
      message: `Duplicate ${f} id "${y}"`
    }) : C.add(y);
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
  e.luts.forEach((C, y) => {
    n(s, C.id, `luts[${y}].id`, "CubeLut3D");
  });
  const d = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((C, y) => {
    n(d, C.id, `nodeGraphs[${y}].id`, "NodeGraph");
    const E = /* @__PURE__ */ new Set();
    let f = !1;
    C.nodes.forEach((R, $) => {
      n(
        E,
        R.id,
        `nodeGraphs[${y}].nodes[${$}].id`,
        "CompositorNode"
      ), R.kind === "output" && (f = !0), R.kind === "lut_3d" && R.params.lutId !== null && (s.has(R.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${y}].nodes[${$}].params.lutId`,
        message: `LUT node "${R.id}" references missing CubeLut3D "${R.params.lutId}"`
      }));
    }), f || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${y}].nodes`,
      message: `NodeGraph "${C.id}" must contain at least one output node`
    });
    const N = /* @__PURE__ */ new Set();
    C.edges.forEach((R, $) => {
      n(
        N,
        R.id,
        `nodeGraphs[${y}].edges[${$}].id`,
        "CompositorEdge"
      ), E.has(R.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${y}].edges[${$}].fromNodeId`,
        message: `Edge "${R.id}" references missing fromNodeId "${R.fromNodeId}"`
      }), E.has(R.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${y}].edges[${$}].toNodeId`,
        message: `Edge "${R.id}" references missing toNodeId "${R.toNodeId}"`
      }), R.fromNodeId === R.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${y}].edges[${$}]`,
        message: `Edge "${R.id}" forms a self-loop on node "${R.fromNodeId}"`
      });
    });
    const A = ic(C);
    A.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${y}].edges`,
      message: `NodeGraph "${C.id}" contains a cycle involving nodes: ${A.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  e.tracks.forEach((C, y) => {
    n(i, C.id, `tracks[${y}].id`, "Track"), C.markers.forEach((f, N) => {
      n(
        m,
        f.id,
        `tracks[${y}].markers[${N}].id`,
        "Marker"
      );
    });
    const E = [];
    if (C.clips.forEach((f, N) => {
      const A = `tracks[${y}].clips[${N}]`;
      if (n(c, f.id, `${A}.id`, "Clip"), f.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${A}.timelineStart.value`,
        message: `Clip "${f.id}" has negative timelineStart (${f.timelineStart.value})`
      }), De(
        f.timelineStart.rate,
        r,
        `${A}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${A}.timelineStart.rate`,
        message: `Clip "${f.id}" timelineStart.rate (${f.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), De(
        f.sourceRange.startTime.rate,
        f.sourceRange.duration.rate,
        `${A}.sourceRange.duration.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${A}.sourceRange.duration.rate`,
        message: `Clip "${f.id}" sourceRange startTime.rate (${f.sourceRange.startTime.rate}) differs from duration.rate (${f.sourceRange.duration.rate})`
      }), f.sourceRange.duration.value <= 0)
        t.push({
          code: "NON_POSITIVE_DURATION",
          path: `${A}.sourceRange.duration.value`,
          message: `Clip "${f.id}" must have positive duration (received ${f.sourceRange.duration.value})`
        });
      else
        try {
          const k = U(
            f.timelineStart,
            f.sourceRange.duration
          );
          xt(k), xt(f.sourceRange), E.push({
            clipId: f.id,
            index: N,
            range: k
          });
        } catch (k) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${A}.timelineStart`,
            message: k instanceof Error ? k.message : String(k)
          });
        }
      f.nodeGraphId && !d.has(f.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${A}.nodeGraphId`,
        message: `Clip "${f.id}" references unknown nodeGraphId "${f.nodeGraphId}"`
      });
      const R = [], $ = /* @__PURE__ */ new Set();
      f.takes.forEach((k, S) => {
        const P = `${A}.takes[${S}]`;
        n(l, k.id, `${P}.id`, "TakeCandidate"), $.add(k.id), k.clipId !== f.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${P}.clipId`,
          message: `Take "${k.id}" has clipId "${k.clipId}" but belongs to clip "${f.id}"`
        }), k.status === "active" && R.push(k.id);
      }), R.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${A}.takes`,
        message: `Clip "${f.id}" has multiple active takes: ${R.join(", ")}`
      }), f.activeTakeId ? $.has(f.activeTakeId) ? R.includes(f.activeTakeId) || t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${A}.activeTakeId`,
        message: `Clip "${f.id}" activeTakeId "${f.activeTakeId}" does not have status="active"`
      }) : t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${A}.activeTakeId`,
        message: `Clip "${f.id}" activeTakeId "${f.activeTakeId}" does not exist in clip.takes`
      }) : R.length > 0 && t.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${A}.activeTakeId`,
        message: `Clip "${f.id}" has active take "${R[0]}" but activeTakeId is unset`
      }), f.markers.forEach((k, S) => {
        n(
          m,
          k.id,
          `${A}.markers[${S}].id`,
          "Marker"
        );
      }), f.beatMarkers.forEach((k, S) => {
        const P = `${A}.beatMarkers[${S}]`;
        n(u, k.id, `${P}.id`, "AudioBeatMarker"), De(k.time.rate, r, `${P}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${P}.time.rate`,
          message: `AudioBeatMarker "${k.id}" time.rate (${k.time.rate}) does not match project.settings.fps (${r})`
        });
      }), f.subtitleCues.forEach((k, S) => {
        const P = `${A}.subtitleCues[${S}]`;
        if (n(I, k.id, `${P}.id`, "SubtitleCue"), k.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${P}.range.startTime.value`,
          message: `SubtitleCue "${k.id}" has negative start time`
        }), k.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${P}.range.duration.value`,
            message: `SubtitleCue "${k.id}" must have positive duration`
          });
        else
          try {
            xt(k.range);
          } catch (w) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${P}.range`,
              message: w instanceof Error ? w.message : String(w)
            });
          }
        (!De(
          k.range.startTime.rate,
          r,
          `${P}.range.startTime.rate`,
          t
        ) || !De(
          k.range.duration.rate,
          r,
          `${P}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${P}.range`,
          message: `SubtitleCue "${k.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), C.kind === "video" || C.kind === "subtitle")
      for (let f = 0; f < E.length; f++)
        for (let N = f + 1; N < E.length; N++) {
          const A = E[f], R = E[N];
          if (A && R)
            try {
              ha(A.range, R.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${y}].clips[${R.index}]`,
                message: `Clip "${R.clipId}" overlaps clip "${A.clipId}" on ${C.kind} track "${C.id}"`
              });
            } catch ($) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${y}].clips[${R.index}]`,
                message: $ instanceof Error ? $.message : String($)
              });
            }
        }
  });
  const h = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((C, y) => {
    n(
      h,
      C.id,
      `generationBatches[${y}].id`,
      "GenerationBatch"
    ), C.variants.forEach((E, f) => {
      n(
        _,
        E.id,
        `generationBatches[${y}].variants[${f}].id`,
        "TakeVariant"
      );
    });
  });
  const x = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((C, y) => {
    n(
      x,
      C.id,
      `exportManifests[${y}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function Tn(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function rc(e, t, a) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(a) && a > 0 ? a : 24;
  return Math.max(1, Math.round(n / r * s));
}
const yt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function $l(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), a = rc(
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
    const _ = Math.round(u), x = n.get(_);
    (x === void 0 || yt[h] < yt[x]) && n.set(_, h);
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
  let l = null, m = 1 / 0, I = null;
  for (const u of c) {
    if (u < 0 || u >= s.length) continue;
    const h = s[u], _ = Math.abs(h - t);
    if (_ > a) continue;
    const x = n.get(h);
    (l === null || _ < m || _ === m && I !== null && yt[x] < yt[I]) && (l = h, m = _, I = x);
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
function Pl(e) {
  const t = Tn(e.fps), a = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const h = e.currentStartFrame - e.currentSourceInFrame, _ = 0, x = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, C = Math.max(
      _,
      h,
      x
    ), y = Math.max(C, e.currentEndFrame - t);
    let E = n, f = null;
    n < C ? (E = C, C === x && x > _ && x >= h ? f = "neighbor_bound" : C === h && h > 0 ? f = "source_in_bound" : n < 0 ? f = "timeline_zero" : f = "source_in_bound") : n > y && (E = y, f = "min_duration");
    const N = E - e.currentStartFrame, A = Math.max(0, e.currentSourceInFrame + N);
    return {
      clampedFrame: E,
      nextStartFrame: E,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: A,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: E !== n,
      clampReason: f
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
  const I = l - e.currentEndFrame, u = Math.min(
    a,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + I)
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
function st(e) {
  return JSON.parse(JSON.stringify(e));
}
function dc(e, t) {
  const a = le(e), n = le(t);
  return a.num === n.num && a.den === n.den;
}
function q(e, t) {
  return dc(e.rate, t) ? { value: e.value, rate: t } : fa(e, t, "nearest");
}
function ie(e, t) {
  return Math.max(1, q(e.sourceRange.duration, t).value);
}
function He(e, t) {
  return Math.max(0, q(e.sourceRange.startTime, t).value);
}
function Ft(e, t) {
  const a = He(e, t) + ie(e, t);
  if (e.mediaRef.availableRange) {
    const r = q(xt(e.mediaRef.availableRange), t).value;
    return Math.max(a, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(a, Math.round(n)) : a;
}
function cc(e) {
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
function xn(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const a = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return a && a.length > 0 ? `media_${a}` : `media_${e.id}`;
}
function no(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function ke(e) {
  e.sort((t, a) => t.timelineStart.value !== a.timelineStart.value ? t.timelineStart.value - a.timelineStart.value : t.id.localeCompare(a.id));
}
function Ct(e, t, a) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = q(n.time, a);
    return {
      ...n,
      time: M(Math.max(0, r.value + t), a)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: U(
      M(
        Math.max(0, q(n.range.startTime, a).value + t),
        a
      ),
      n.range.duration
    )
  })));
}
function Rn(e) {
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
    let d = s.timelineStart.value + ie(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const c = r[i], l = c.timelineStart.value;
      l > d && a.push({
        trackId: n.id,
        startFrame: d,
        endFrame: l
      }), d = Math.max(d, l + ie(c, t));
    }
  }
  return a;
}
function En(e) {
  const t = e.settings.fps, a = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const d = xn(s);
        n.has(d) || n.set(d, {
          mediaAssetId: d,
          label: s.name,
          kind: no(s.mediaRef.kind),
          durationFrames: Ft(s, t)
        });
        for (const i of s.takes) {
          const c = `media_${i.id}`;
          n.has(c) || n.set(c, {
            mediaAssetId: c,
            label: i.label,
            kind: no(i.mediaRef.kind),
            durationFrames: Ft(s, t)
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
function Nn(e, t = {}) {
  const a = e.settings.fps;
  let r = Math.max(1, Math.round(a)) * 15;
  const s = [], d = [], i = [];
  for (const I of e.tracks) {
    const u = [];
    for (const h of I.clips) {
      const _ = Math.max(0, q(h.timelineStart, a).value), x = ie(h, a), C = _ + x, y = He(h, a), E = y + x;
      C > r && (r = C), u.push({
        clipId: h.id,
        label: h.name,
        mediaAssetId: xn(h),
        startFrame: _,
        endFrame: C,
        sourceInFrame: y,
        sourceOutFrame: E
      });
      for (const f of h.subtitleCues) {
        const N = Math.max(0, q(f.range.startTime, a).value), A = Math.max(1, q(f.range.duration, a).value), R = N + A;
        R > r && (r = R), d.push({
          cueId: f.id,
          startFrame: N,
          endFrame: R,
          text: f.text
        });
      }
      if (I.kind === "audio" && h.enabled)
        for (const f of h.beatMarkers) {
          const N = dt(h.timelineStart, f.time, a), A = Math.max(0, q(N, a).value);
          i.push({
            frame: A,
            kind: f.isDownbeat ? "downbeat" : "beat",
            strength: f.strength
          });
        }
    }
    if (I.kind === "audio") {
      for (const h of I.markers)
        if (h.kind === "beat" && h.beat) {
          const _ = Math.max(0, q(h.time, a).value);
          i.push({
            frame: _,
            kind: h.beat.isDownbeat ? "downbeat" : "beat",
            strength: h.beat.strength
          });
        }
    }
    s.push({
      trackId: I.id,
      kind: cc(I.kind),
      name: I.name,
      solo: I.solo,
      mute: I.muted,
      locked: I.locked,
      clips: u
    });
  }
  d.sort(
    (I, u) => I.startFrame !== u.startFrame ? I.startFrame - u.startFrame : I.cueId.localeCompare(u.cueId)
  ), i.sort(
    (I, u) => I.frame !== u.frame ? I.frame - u.frame : I.kind === u.kind ? u.strength - I.strength : I.kind === "downbeat" ? -1 : 1
  );
  const c = e.selectedClipId ? [e.selectedClipId] : [], l = Rn(e), m = En(e);
  return Gr.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: a,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, q(e.playhead, a).value),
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
function ma(e, t) {
  for (const a of e) {
    const n = a.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: a, clip: a.clips[n], clipIndex: n };
  }
  return null;
}
function ge(e, t) {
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
function io(e, t, a, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const d = U(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (ha(d, t))
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: a,
          operationIndex: n,
          messageZh: `片段 ${$e(a)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function so(e) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.tracks)
    for (const n of a.clips) t.add(n.id);
  return t;
}
function ro(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let a = 2;
  for (; t.has(`${e}_part${a}`); )
    a += 1;
  const n = `${e}_part${a}`;
  return t.add(n), n;
}
function lc(e, t, a, n, r) {
  const s = e.settings.fps, d = Tn(s);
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
      ge(i, a);
      const c = i.clips.findIndex((R) => R.id === t.clipId), l = c >= 0 ? i.clips[c] : void 0;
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
      const m = q(l.timelineStart, s).value, I = ie(l, s), u = m + I, h = t.atFrame - m, _ = u - t.atFrame;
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
      const x = so(e), C = ro(`${l.id}_part2`, x), y = He(l, s), E = {
        ...st(l),
        sourceRange: U(
          M(y, s),
          M(h, s)
        ),
        timelineStart: M(m, s),
        markers: l.markers.filter(
          (R) => q(R.time, s).value < t.atFrame
        )
      }, f = l.takes.map((R) => ({
        ...st(R),
        id: `${R.id}_${C}`,
        clipId: C
      })), N = l.activeTakeId ? `${l.activeTakeId}_${C}` : null, A = {
        ...st(l),
        id: C,
        name: `${l.name} (2)`,
        sourceRange: U(
          M(y + h, s),
          M(_, s)
        ),
        timelineStart: M(t.atFrame, s),
        activeTakeId: N,
        takes: f,
        markers: l.markers.filter(
          (R) => q(R.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(c, 1, E, A), ke(i.clips);
      return;
    }
    case "move_clip": {
      const i = ma(e.tracks, t.clipId);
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
      if (ge(i.track, a), c.id !== i.track.id && (ge(c, a), c.kind !== i.track.kind))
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
      io(
        c,
        m,
        i.clip.id,
        a,
        c.id === i.track.id ? i.clip.id : void 0
      );
      const I = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, Ct(i.clip, I, s), c.id === i.track.id ? ke(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), c.clips.push(i.clip), ke(c.clips));
      return;
    }
    case "trim_clip": {
      const i = ma(e.tracks, t.clipId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: a,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      ge(i.track, a);
      const c = i.clip, l = q(c.timelineStart, s).value, m = ie(c, s), I = l + m, u = He(c, s), h = u + m, _ = Ft(c, s);
      let x = l, C = I, y = u, E = h;
      if (t.edge === "in") {
        const A = t.newFrame - l;
        x = t.newFrame, y = u + A;
      } else {
        const A = t.newFrame - I;
        C = t.newFrame, E = h + A;
      }
      const f = C - x;
      if (x < 0 || y < 0 || E > _ || f < d)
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
        M(x, s),
        M(f, s)
      );
      io(
        i.track,
        N,
        c.id,
        a,
        c.id
      ), c.timelineStart = M(x, s), c.sourceRange = U(
        M(y, s),
        M(f, s)
      ), ke(i.track.clips);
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
      ge(i, a);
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
      const m = ie(l, s), I = q(l.timelineStart, s).value + m;
      i.clips.splice(c, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= I) {
          const h = Math.max(0, u.timelineStart.value - m), _ = h - u.timelineStart.value;
          u.timelineStart = M(h, s), Ct(u, _, s);
        }
      ke(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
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
      if (ge(i, a), t.durationFrames < d || t.atFrame < 0)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: a,
          messageZh: `插入片段的帧位置或时长无效（至少 ${d} 帧），整批修改已原子回滚。`
        });
      const c = n.find(
        (x) => x.mediaAssetId === t.mediaAssetId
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
        let x = 0;
        for (const C of i.clips)
          x = Math.max(
            x,
            C.timelineStart.value + ie(C, s)
          );
        l = x;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const x = U(
          M(l, s),
          M(t.durationFrames, s)
        );
        if (i.clips.some(
          (y) => ha(
            U(y.timelineStart, y.sourceRange.duration),
            x
          )
        )) {
          for (const y of i.clips)
            if (y.timelineStart.value + ie(y, s) > l) {
              const f = y.timelineStart.value + t.durationFrames;
              y.timelineStart = M(f, s), Ct(y, t.durationFrames, s);
            }
        }
      }
      const m = so(e), I = ro(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = c?.kind ?? (i.kind === "audio" ? "audio" : "video"), h = Math.max(
        t.durationFrames,
        c?.durationFrames ?? t.durationFrames
      ), _ = {
        id: I,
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
      i.clips.push(_), ke(i.clips);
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
      ge(i, a), ke(i.clips);
      let c = 0;
      for (const l of i.clips) {
        const m = ie(l, s), I = c - l.timelineStart.value;
        I !== 0 && (l.timelineStart = M(c, s), Ct(l, I, s)), c += m;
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
      ge(i, a);
      const c = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const h of u.clips)
            for (const _ of h.beatMarkers)
              c === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, q(dt(h.timelineStart, _.time, s), s).value)
              );
      if (l.sort((u, h) => u - h), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      ke(i.clips);
      const I = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const h = i.clips[u];
        if (m && !m.has(h.id)) continue;
        const _ = h.timelineStart.value, x = ie(h, s), C = _ + x;
        let y = null, E = 1 / 0;
        for (const f of l) {
          const N = Math.abs(f - C);
          N <= I && N < E && (E = N, y = f);
        }
        if (y !== null && y !== C) {
          const f = i.clips[u + 1], N = y - _, A = Ft(h, s), R = He(h, s);
          if (N >= d && R + N <= A)
            if (f) {
              const k = f.timelineStart.value + ie(f, s) - y, S = y - f.timelineStart.value, P = He(f, s) + S;
              k >= d && P >= 0 && (h.sourceRange = U(
                M(R, s),
                M(N, s)
              ), f.timelineStart = M(y, s), f.sourceRange = U(
                M(P, s),
                M(k, s)
              ));
            } else
              h.sourceRange = U(
                M(R, s),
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
      if (ge(i, a), t.endFrame <= t.startFrame || t.startFrame < 0)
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
      const l = t.cueId ?? `cue_${re(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: U(
          M(t.startFrame, s),
          M(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, I = c.subtitleCues.findIndex(
        (u) => u.id === l
      );
      I >= 0 ? c.subtitleCues.splice(I, 1, m) : c.subtitleCues.push(m), c.subtitleCues.sort(
        (u, h) => li(u.range.startTime, h.range.startTime)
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
function Mn(e, t, a) {
  const n = st(e), r = En(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      lc(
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
  const s = sc(n), d = Rn(n), i = s.issues.filter(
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
function uc(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function wl(e, t) {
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
  const r = Hr.safeParse(t);
  if (!r.success) {
    const f = r.error.issues.some(
      (N) => uc(N.path)
    );
    return {
      ok: !1,
      statusCode: 400,
      code: f ? "INVALID_FRAME_RANGE" : "INVALID_REQUEST",
      messageZh: f ? "时间线帧范围参数无效（帧号必须为非负整数且结束帧大于起始帧），整批提案已拦截。" : `时间线编辑提案格式校验失败：${r.error.issues[0]?.message ?? "非法字段"}`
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
  const d = Mn(e, s.operations, "bot");
  if (!d.ok)
    return d;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = re(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${c}`, m = s.operations.filter(
    (f) => f.op === "ripple_delete_clip"
  ), I = m.length > 0;
  let u = null;
  if (I) {
    const f = m.map((A) => {
      const R = ma(e.tracks, A.clipId);
      return R ? R.clip.name : $e(A.clipId);
    }), N = Ne[s.role];
    u = ae.parse({
      decisionId: `needsme_tl_${c}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${N.displayNameZh} 请求波纹删除 ${f.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const h = Jo.parse({
    proposalId: l,
    expectedRevision: s.expectedRevision,
    botId: s.botId,
    role: s.role,
    mode: "propose_only",
    targetAnchor: s.targetAnchor,
    actionBubbleZh: s.actionBubbleZh,
    operations: s.operations,
    requiresNeedsMe: I,
    ...u ? { needsMeDecisionId: u.decisionId } : {},
    appliedToMainTrack: !1,
    selfQc: d.selfQc,
    createdAtIso: i
  }), _ = Ne[s.role], x = {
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
  }, y = xe.parse({
    ...st(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((f) => f.botId !== s.botId),
      x
    ],
    botActions: [...e.botActions ?? [], C].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (f) => f.proposalId !== l
      ),
      h
    ],
    ...u ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (f) => f.decisionId !== u.decisionId
        ),
        u
      ]
    } : {},
    updatedAt: i
  }), E = Nn(
    d.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: h,
    appliedToMainTrack: !1,
    requiresNeedsMe: I,
    needsMeCard: u,
    simulatedSnapshot: E,
    project: y,
    elapsedMs: Date.now() - a
  };
}
function Fl(e, t) {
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
  const r = Mn(
    e,
    a.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = e.revision + 1, i = xe.parse({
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
  }), c = Nn(i);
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
const mc = g({
  shotId: o().trim().min(1),
  shotTitle: o().default(""),
  prompt: o().default(""),
  shotSemanticClass: rn.optional(),
  requiresImageToVideo: T().optional(),
  videoIntent: Ra.optional(),
  startImageUrl: o().trim().min(1).optional(),
  endImageUrl: o().trim().min(1).optional(),
  referenceImageUrls: b(o().trim().min(1)).optional(),
  referenceVideoUrls: b(o().trim().min(1)).optional(),
  referenceAudioUrls: b(o().trim().min(1)).optional(),
  durationSec: p().finite().optional(),
  resolution: Qr.optional(),
  preferredStrengthTags: b(nn).optional(),
  dispatchMode: tn.optional(),
  modelPool: Ta.optional(),
  catalog: b(Bt).optional(),
  hasConfiguredFalKey: T().default(!0),
  offlineMode: T().default(!1),
  remainingBudgetUsd: p().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: T().default(!1)
}).strict(), pc = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), fc = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], hc = [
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
], gc = [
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
], Ic = [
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
function _c(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? fc.some((a) => a.test(t)) ? "brand_endcard" : hc.some((a) => a.test(t)) ? "infographic_motion" : gc.some((a) => a.test(t)) ? "title_typography" : Ic.some((a) => a.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function Sc(e, t, a) {
  if (a && a.length > 0)
    return a;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function co(e, t, a, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return a && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function At(e) {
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
function Dl(e) {
  const t = mc.parse(e), a = t.modelPool ?? id, n = _c({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (pc.has(n) && a.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Re.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${At(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Re.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${At(n)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return Re.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(a.enabledModelIds);
  if (r.size === 0)
    return Re.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const s = sd(
    a.customFalEndpoints,
    t.catalog ?? Zt
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), i = !!(t.startImageUrl || t.endImageUrl), c = n === "still_reference" ? "image" : "video", l = t.videoIntent ?? (d ? "reference-to-video" : i || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), m = l === "image-to-video";
  let I = s.filter((D) => !r.has(D.modelId) || D.modality !== c || D.category === "vision" || D.category === "llm" ? !1 : Ea(D.modelId) ? c === "video" && Na(D.modelId) === l : l === "text-to-video" || l === "image-to-video");
  if (m) {
    const D = I.filter((L) => L.supportsImageToVideo);
    D.length > 0 && (I = D);
  }
  if (I.length === 0)
    return Re.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${c === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const u = I.flatMap((D) => {
    const L = od(D.modelId, { ...t, catalogEntry: D });
    return L === null ? [] : [{ entry: D, cost: L }];
  }), h = u.length < I.length, _ = h ? "报价未知的 fal 模型已跳过。" : "", x = t.remainingBudgetUsd ?? 1 / 0, C = u.filter(({ cost: D }) => D <= x + 1e-12);
  if (C.length === 0) {
    const D = u.length > 0 ? `当前剩余额度（$${x.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Re.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...h ? { pricingUnknown: h } : {},
      rationaleZh: `${D}${_}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const y = `${t.shotTitle} ${t.prompt}`, E = Sc(
    n,
    y,
    t.preferredStrengthTags
  ), f = C.sort((D, L) => {
    const ne = co(L.entry, E, m, L.cost) - co(D.entry, E, m, D.cost);
    return ne !== 0 ? ne : D.entry.modelId.localeCompare(L.entry.modelId);
  }), N = t.dispatchMode ?? a.defaultDispatchMode, A = Math.min(3, Math.max(1, a.maxConcurrentCompareModels)), R = N === "multi_model" ? A : 1, $ = [];
  let k = 0;
  for (const { entry: D, cost: L } of f) {
    if ($.length >= R) break;
    k + L > x + 1e-12 || ($.push(D), k += L);
  }
  const S = Number(k.toFixed(6)), P = $.length >= 2 ? "fal_multi_model_compare" : "fal_single", w = $.map((D) => D.displayName).join("、");
  return Re.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: P,
    selectedModelIds: $.map((D) => D.modelId),
    estimatedCostUsd: S,
    ...h ? { pricingUnknown: h } : {},
    rationaleZh: (P === "fal_multi_model_compare" ? `识别为「${At(n)}」，从用户已勾选模型池中并发选择 ${$.length} 路模型对比（${w}），合计预估 $${S.toFixed(2)}。` : `识别为「${At(n)}」，从用户已勾选模型池中按需选用「${w}」，预估 $${S.toFixed(2)}。`) + _
  });
}
const Ll = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), bc = v([
  "bot_chat_handoff",
  "native_host_card"
]), vc = v([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), On = v([
  "native_host_cli",
  "safe_bridge_guided"
]), kc = v([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), yc = v(["orca_group", "custom_bots"]), Cc = g({
  botId: o().min(1),
  displayName: o().min(1),
  agent: o().min(1),
  specialtySummary: o().min(1),
  hasVideoStudioMcp: T(),
  installedOvsSkills: b(o().min(1)),
  soulCapabilityTag: T().optional(),
  paused: T().optional(),
  linkState: mn.optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: T().optional(),
  server: pn.optional(),
  groupMemberChatId: o().min(1).optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: T().optional()
}).strict();
g({
  groupId: o().min(1),
  name: o().min(1),
  groupKind: yc.optional(),
  nativeGroupId: o().min(1).optional(),
  ambiguityZh: o().min(1).optional(),
  hostLabel: o().min(1).optional(),
  isRemoteHost: T().optional(),
  serverOn: o().min(1).optional(),
  sourceMode: On,
  replyMode: o().min(1).optional(),
  members: b(Cc),
  isVideoStudioCapable: T().optional()
}).strict();
const wa = v([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Ac = g({
  roleKey: o().min(1),
  defaultName: o().min(1),
  isDefaultLead: T(),
  purposeOneLine: o().min(1),
  doesSummary: o().min(1),
  reportsSummary: o().min(1),
  requiredSkills: b(o().min(1)),
  recommendedAgent: o().min(1).optional()
}).strict(), Tc = g({
  perTask: p().finite().positive(),
  project: p().finite().positive()
}).strict(), xc = g({
  templateId: wa,
  titleZh: o().min(1),
  summaryZh: o().min(1),
  defaultGroupName: o().min(1),
  recommendedBudgetCapUsd: Tc,
  members: b(Ac).min(1)
}).strict(), Rc = g({
  roleKey: o().min(1),
  requestedName: o().min(1),
  displayName: o().min(1),
  botId: o().min(1).optional(),
  state: kc,
  isDefaultLead: T(),
  hasVideoStudioMcp: T(),
  offerCommandPreview: o().min(1).optional(),
  errorMessageZh: o().min(1).optional(),
  retryable: T().optional()
}).strict(), $n = g({
  suggestedGroupName: o().min(1),
  memberDisplayNames: b(o().min(1)),
  starterPromptZh: o().min(1)
}).strict(), Ul = g({
  ok: T(),
  mode: bc,
  cardPoppedInOrca: T(),
  invokedOfferCli: T(),
  botPromptText: o().min(1),
  targetHintZh: o().min(1),
  offerCommands: b(o().min(1)),
  offerCommandPreview: o().min(1),
  messageZh: o().min(1)
}).strict(), Bl = g({
  ok: T().optional(),
  mode: vc.optional(),
  cardPoppedInOrca: T().optional(),
  botPromptText: o().min(1).optional(),
  targetHintZh: o().min(1).optional(),
  offerCommands: b(o().min(1)).optional(),
  modeUsed: On,
  groupName: o().min(1),
  linkedBotIds: b(o().min(1)),
  defaultResponderBotId: o().min(1).nullable(),
  memberStatuses: b(Rc),
  guidedGroupSetupPayload: $n.optional(),
  messageZh: o().min(1).optional()
}).strict();
g({
  groupId: o().min(1).max(160),
  groupName: o().trim().min(1).max(128).optional(),
  memberBotIds: b(o().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: o().min(1).max(128).nullable().optional(),
  attachMissingMcp: T().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict();
g({
  templateId: wa,
  groupName: o().trim().min(1).max(128).optional(),
  selectedRoleKeys: b(o().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: G(o().min(1).max(80), o().min(1).max(128)).optional(),
  defaultLeadRoleKey: o().min(1).max(80).optional(),
  worktreeSelector: o().max(240).optional(),
  attachMissingMcp: T().optional(),
  projectPath: o().min(1).nullable().optional(),
  retryRoleKeys: b(o().min(1).max(80)).max(16).optional()
}).strict();
const Ec = g({
  roleKey: o().min(1).max(80),
  requestedName: o().min(1).max(128),
  isDefaultLead: T().optional()
}).strict();
g({
  templateId: wa,
  groupName: o().trim().min(1).max(128).optional(),
  memberRequests: b(Ec).min(1).max(16).optional(),
  attachMissingMcp: T().optional(),
  projectPath: o().min(1).nullable().optional()
}).strict();
class fe extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const Fa = /[\u0000-\u001f\u007f]/, Pn = /[;|&$`<>(){}[\]!*?~"']/, Nc = /[/\\]|\.\./, lo = 128, Mc = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function Oc(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (Fa.test(e))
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
  } : t.length > lo ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${lo} 个字符。`
  } : Nc.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Mc
  } : t.startsWith("-") ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头。"
  } : Pn.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function Xe(e) {
  const t = Oc(e);
  if (!t.ok)
    throw new fe({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Da(e) {
  if (typeof e != "string")
    throw new fe({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (Fa.test(e))
    throw new fe({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new fe({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new fe({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new fe({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Pn.test(t))
    throw new fe({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const $c = [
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
], Pc = Object.freeze(
  $c.map((e) => {
    const t = xc.parse(e);
    for (const a of t.members)
      Xe(a.defaultName);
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
function Zl(e) {
  return Pc.find((t) => t.templateId === e);
}
function Vl(e, t, a) {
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
  return $n.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: c
  });
}
const Gl = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function Hl(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${Xe(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function La(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || Fa.test(t))
    throw new fe({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (In(t))
    throw new fe({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function Kl(e) {
  const t = Xe(e.name), a = La(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Da(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(a)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function zl(e) {
  const t = Xe(e.name), a = La(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Da(e.worktreeSelector) : void 0;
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
function jl(e) {
  const t = Xe(e.groupName), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Da(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new fe({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, d) => {
    const i = Xe(s.name), c = La(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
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
const wc = 65536;
g({
  text: o().min(1).max(wc)
}).strict();
g({
  ok: T(),
  error: o().optional()
}).strict();
export {
  ic as $,
  ko as A,
  le as B,
  _n as BROADCAST_MENTION_ALIASES,
  qc as C,
  ga as D,
  bi as E,
  Aa as F,
  jc as G,
  Qr as H,
  bo as I,
  ce as J,
  fa as K,
  kr as L,
  zn as M,
  si as MATH_EXPLAINER_TEMPLATES,
  ti as MATH_EXPLAINER_TEMPLATE_IDS,
  Bc as ManimConnectorProbeResultSchema,
  oi as MathExplainerEdgeSchema,
  ai as MathExplainerNodeSchema,
  Be as MathExplainerSceneSchema,
  uo as MathExplainerTemplateIdSchema,
  Kc as N,
  Ce as O,
  un as OvsChatActionSchema,
  mt as P,
  xe as ProjectDocumentSchema,
  Bd as ProjectSettingsSchema,
  Io as Q,
  j as R,
  yo as S,
  Ii as T,
  _i as U,
  Ia as V,
  Wc as W,
  Yc as X,
  Si as Y,
  ha as Z,
  ba as _,
  J as a,
  rl as a$,
  ui as a0,
  Gc as a1,
  Cr as a2,
  al as a3,
  ol as a4,
  Ne as a5,
  En as a6,
  $l as a7,
  $e as a8,
  Tn as a9,
  jr as aA,
  Bt as aB,
  Ae as aC,
  Pc as aD,
  re as aE,
  Un as aF,
  So as aG,
  Za as aH,
  Sl as aI,
  El as aJ,
  ls as aK,
  us as aL,
  Sa as aM,
  nl as aN,
  wi as aO,
  Fi as aP,
  Hi as aQ,
  zi as aR,
  Nn as aS,
  wl as aT,
  Fl as aU,
  Qe as aV,
  Ta as aW,
  Dl as aX,
  Ut as aY,
  hr as aZ,
  sl as a_,
  Pl as aa,
  ia as ab,
  wt as ac,
  Mt as ad,
  Ja as ae,
  bl as af,
  ft as ag,
  _l as ah,
  fl as ai,
  Va as aj,
  Pa as ak,
  zc as al,
  Ro as am,
  id as an,
  sd as ao,
  Xc as ap,
  el as aq,
  dn as ar,
  Na as as,
  Jr as at,
  ll as au,
  Zt as av,
  ad as aw,
  Rl as ax,
  xl as ay,
  dl as az,
  tt as b,
  ur as b0,
  Nl as b1,
  tc as b2,
  Ml as b3,
  Ol as b4,
  yd as b5,
  Ud as b6,
  yl as b7,
  Ed as b8,
  vl as b9,
  fn as bA,
  Vt as bB,
  Qa as bC,
  fe as bD,
  Bl as bE,
  Xe as bF,
  Il as bG,
  Lc as bH,
  il as bI,
  Hc as bJ,
  Oc as bK,
  ml as ba,
  zl as bb,
  Hl as bc,
  Zl as bd,
  jl as be,
  Kl as bf,
  Vl as bg,
  Gl as bh,
  Jc as bi,
  hl as bj,
  Ll as bk,
  da as bl,
  ue as bm,
  fo as bn,
  Ad as bo,
  Dc as bp,
  Wi as bq,
  Ln as br,
  ae as bs,
  pn as bt,
  Qc as bu,
  gl as bv,
  jn as bw,
  pl as bx,
  Uc as by,
  Ul as bz,
  Dt as c,
  Al as createBlankStudioProject,
  Tl as createInitialProject,
  Yn as d,
  ei as detectMathExplainerInjection,
  qn as e,
  Nd as extractRawMentionHandles,
  Zd as f,
  ta as findForbiddenPrototypeKey,
  ul as formatOvsChatContext,
  Ci as g,
  Zc as getMathExplainerTemplate,
  U as h,
  M as i,
  ed as j,
  cl as k,
  vo as l,
  _a as m,
  To as n,
  xo as o,
  Cl as orcaHistoryFingerprint,
  Kt as p,
  Ld as parseOrcaCreatorTurn,
  ld as parseOvsActionsFromReply,
  Ao as q,
  tl as r,
  kl as routeRoomMessage,
  _e as s,
  br as t,
  li as u,
  sc as v,
  Vc as w,
  xt as x,
  vr as y,
  dt as z
};
