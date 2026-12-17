/* Bundled offline from IcestoneTech/video-studio-core@f26877ac9f617f7d5aea3d3386ddf18370beb142 (@ovs/workbench-ui) */
import { s as a, e as v, o as p, n as h, b as A, a as b, c as Bn, Z as J, r as G, u as ve, d as ke, l as O, t as Zn, f as ge } from "./zod-vendor.js";
const xt = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Vn = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], Gn = v(Vn), Hn = p({
  enabled: A().default(!1),
  intensity: h().finite().min(0).max(5).default(1.2),
  luminanceThreshold: h().finite().min(0).max(1).default(0.35),
  radius: h().finite().min(0).max(2).default(0.65)
}).strict(), jn = p({
  enabled: A().default(!1),
  intensity: h().finite().min(0).max(1).default(0.35),
  delayMinSec: h().finite().min(0).max(10).default(0.4),
  delayMaxSec: h().finite().min(0).max(10).default(1.2)
}).strict(), Kn = p({
  enabled: A().default(!1),
  opacity: h().finite().min(0).max(1).default(0.18),
  premultiply: A().default(!0)
}).strict(), zn = p({
  enabled: A().default(!1),
  focusDistance: h().finite().min(0).max(1).default(0.02),
  focalLength: h().finite().min(1e-3).max(1).default(0.045),
  bokehScale: h().finite().min(0).max(12).default(2.4)
}).strict(), qn = p({
  enabled: A().default(!1),
  offset: h().finite().min(0).max(1).default(0.32),
  darkness: h().finite().min(0).max(1).default(0.55)
}).strict(), Wn = p({
  enabled: A().default(!1),
  density: h().finite().min(0).max(1).default(0.92),
  decay: h().finite().min(0).max(1).default(0.9),
  weight: h().finite().min(0).max(1).default(0.38),
  exposure: h().finite().min(0).max(2).default(0.55)
}).strict(), Ft = p({
  bloom: Hn.default({}),
  glitch: jn.default({}),
  noise: Kn.default({}),
  depthOfField: zn.default({}),
  vignette: qn.default({}),
  godRays: Wn.default({})
}).strict(), nl = Object.freeze(
  Ft.parse({})
);
function il(e) {
  return Ft.parse(e ?? {});
}
const Yn = p({
  presetId: Gn,
  headline: a().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: a().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: xt.default("#38BDF8"),
  cameraOrbitDeg: h().finite().min(-180).max(180).default(24),
  fov: h().finite().min(20).max(110).default(45),
  fontScale: h().finite().min(0.4).max(3).default(1),
  postprocessing: Ft.default({}),
  durationSec: h().finite().min(0.5).max(30).default(3)
}).strict(), Xn = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], Qn = v(
  Xn
), Jn = p({
  label: a().trim().min(1).max(24),
  value: h().finite().min(0).max(1e6)
}).strict(), ei = p({
  title: a().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: a().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: xt.default("#38BDF8"),
  secondaryColor: xt.default("#A78BFA"),
  textColor: xt.default("#F8FAFC"),
  bpm: h().finite().min(40).max(240).default(120),
  beatTimesSec: b(h().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: b(a().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: b(Jn).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: b(a().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: v(["bar", "line"]).default("bar"),
  durationSec: h().finite().min(0.5).max(30).default(3),
  transparentBg: A().default(!0)
}).strict(), sl = p({
  templateId: Qn,
  params: ei.default({})
}).strict(), ti = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), ai = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function aa(e, t = "$", o = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || o.has(e))
    return null;
  if (o.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = aa(e[n], `${t}[${n}]`, o);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (ai.has(n))
      return `${t}.${n}`;
    const r = e[n], s = aa(r, `${t}.${n}`, o);
    if (s) return s;
  }
  return null;
}
const oi = Object.freeze([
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
function ni(e) {
  for (const t of oi)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Be(e, t) {
  return a().trim().min(e).max(t).superRefine((o, n) => {
    const r = ni(o);
    r && n.addIssue({
      code: J.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const oa = a().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), ii = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], po = v(ii), si = p({
  id: oa,
  label: Be(1, 48),
  layer: h().int().min(0).max(5).optional()
}).strict(), ri = p({
  from: oa,
  to: oa,
  label: Be(0, 32).optional()
}).strict(), di = b(h().finite().min(-1e6).max(1e6)).min(1).max(6), ci = p({
  templateId: po,
  title: Be(1, 120).default("公式与架构推导"),
  subtitle: Be(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: b(Be(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: b(Be(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: b(si).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: b(ri).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: b(di).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: ti.default("#38BDF8"),
  durationSec: h().finite().min(0.5).max(30).default(4),
  preferManim: A().optional()
}).strict(), Ze = Bn().superRefine((e, t) => {
  const o = aa(e);
  o && t.addIssue({
    code: J.custom,
    message: `Forbidden prototype pollution key at ${o}`
  });
}).pipe(ci), rl = p({
  available: A(),
  healthy: A(),
  version: a().max(120).nullable(),
  binaryPath: a().max(512).nullable(),
  reason: a().max(400),
  checkedAt: a().min(1).max(64)
}).strict();
function _t(e) {
  return Object.freeze(Ze.parse(e));
}
const li = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: _t({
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
    sceneSchema: Ze
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: _t({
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
    sceneSchema: Ze
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: _t({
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
    sceneSchema: Ze
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: _t({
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
    sceneSchema: Ze
  })
]), mi = new Map(
  li.map((e) => [e.id, e])
);
function dl(e) {
  const t = po.parse(e), o = mi.get(t);
  if (!o)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return o;
}
const We = 1e-6, rt = Number.MAX_SAFE_INTEGER, z = p({
  value: h().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: h().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(We, {
    message: `RationalTime.rate must be >= ${We}`
  }).max(rt, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), de = p({
  startTime: z,
  duration: z.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), ui = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function Ye(e) {
  return e < 0n ? -e : e;
}
function fo(e, t) {
  let o = Ye(e), n = Ye(t);
  for (; n !== 0n; ) {
    const r = o % n;
    o = n, n = r;
  }
  return o === 0n ? 1n : o;
}
function pi(e, t) {
  return e === 0n || t === 0n ? 0n : Ye(e / fo(e, t) * t);
}
function Xe(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const o = t < 0n ? -1n : 1n, n = e * o, r = Ye(t), s = fo(n, r);
  return { num: n / s, den: r / s };
}
function me(e) {
  if (!Number.isFinite(e) || e < We || e > rt)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${We}, ${rt}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of ui)
    if (Math.abs(e - l.approx) < 1e-6)
      return Xe(l.num, l.den);
  const t = e.toString().toLowerCase(), [o = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = o.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : Xe(i, 10n ** BigInt(-d));
}
function Ve(e, t) {
  const o = Number(e);
  if (!Number.isSafeInteger(o))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return o;
}
function Se(e) {
  z.parse(e);
  const t = me(e.rate);
  return Xe(BigInt(e.value) * t.den, t.num);
}
function M(e, t) {
  return z.parse({ value: e, rate: t });
}
function U(e, t) {
  return de.parse({ startTime: e, duration: t });
}
function fa(e, t, o) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (o === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return o === "floor" ? e < 0n ? n - 1n : n : o === "ceil" ? e > 0n ? n + 1n : n : Ye(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function ha(e, t, o = "nearest") {
  z.parse(e);
  const n = me(t), r = me(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, c = n.den * r.num, i = fa(s, c, o);
  return {
    value: Ve(i, "rescaleRationalTime"),
    rate: t
  };
}
function fi(e, t) {
  const o = Se(e), n = Se(t), r = o.num * n.den, s = n.num * o.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function ho(e, t, o, n) {
  z.parse(e), z.parse(t);
  const r = me(e.rate), s = me(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const m = BigInt(e.value) + o * BigInt(t.value), g = {
      value: Ve(m, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? g : ha(g, n, "nearest");
  }
  const c = Se(e), i = Se(t), d = Xe(
    c.num * i.den + o * i.num * c.den,
    c.den * i.den
  );
  if (n !== void 0) {
    const m = me(n), g = d.num * m.num, _ = d.den * m.den, x = fa(g, _, "nearest");
    return {
      value: Ve(x, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = pi(r.num, s.num), u = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(u) && d.num * l % d.den === 0n) {
    const m = d.num * l / d.den;
    return {
      value: Ve(m, "combineRationalTimes(commonRate)"),
      rate: u
    };
  }
  const f = Number(d.den);
  if (Number.isSafeInteger(f) && f > 0)
    return {
      value: Ve(d.num, "combineRationalTimes(exactDen)"),
      rate: f
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${d.den.toString()}`
  );
}
function dt(e, t, o) {
  return ho(e, t, 1n, o);
}
function cl(e, t, o) {
  return ho(e, t, -1n, o);
}
function le(e) {
  const t = Se(e);
  return Number(t.num) / Number(t.den);
}
function be(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const o = me(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, u = 10n ** BigInt(l), f = BigInt(i.replace(".", "")) * s;
    return Xe(f, u);
  })(), r = fa(n.num * o.num, n.den * o.den, "nearest");
  return {
    value: Ve(r, "secondsToRationalTime"),
    rate: t
  };
}
function Rt(e) {
  return de.parse(e), dt(e.startTime, e.duration);
}
function Za(e, t) {
  return Xe(e.num * t.den + t.num * e.den, e.den * t.den);
}
function Va(e, t) {
  const o = e.num * t.den, n = t.num * e.den;
  return o < n ? -1 : o > n ? 1 : 0;
}
function ga(e, t) {
  if (de.parse(e), de.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const o = Se(e.startTime), n = Za(o, Se(e.duration)), r = Se(t.startTime), s = Za(r, Se(t.duration));
  return Va(o, s) < 0 && Va(r, n) < 0;
}
function St(e) {
  return e.toString().padStart(2, "0");
}
function ll(e) {
  z.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), o = e.value < 0, n = Ye(BigInt(e.value)), r = n % t, s = n / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${o ? "-" : ""}${St(l)}:${St(d)}:${St(c)}:${St(r)}`;
}
const hi = [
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
], go = v(hi), gi = v([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), Ii = p({
  smoothness: h().finite().min(0).max(1).optional(),
  strength: h().finite().min(0).max(1).optional(),
  squaresX: h().int().min(2).max(64).optional(),
  squaresY: h().int().min(2).max(64).optional(),
  colorHex: a().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), Ga = p({
  id: a().trim().min(1),
  presetId: go,
  durationSec: h().finite().gt(0).max(30),
  durationFrames: h().int().positive().max(1800).optional(),
  easing: gi.default("easeInOut"),
  params: Ii.optional()
}).strict(), Ia = Object.freeze([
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
]), _i = new Map(Ia.map((e) => [e.presetId, e]));
function ml() {
  return Ia;
}
function ul(e) {
  return _i.get(e) ?? Ia[0];
}
const pt = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Io = v([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), Si = v([
  "candidate",
  "active",
  "rejected",
  "archived"
]), bi = v([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), _o = p({
  uri: a().min(1),
  kind: v(["video", "audio", "image", "generated", "missing"]),
  availableRange: de.optional(),
  mimeType: a().min(1).optional(),
  metadata: G(a(), ve()).optional()
}), vi = p({
  id: a().min(1),
  clipId: a().min(1),
  batchId: a().min(1).optional(),
  variantId: a().min(1).optional(),
  providerId: pt,
  label: a().min(1),
  status: Si,
  mediaRef: _o,
  prompt: a().optional(),
  seed: h().int().optional(),
  score: h().min(0).max(1).optional(),
  createdAt: a().min(1)
}), So = p({
  id: a().min(1).default("beat_0"),
  time: z,
  strength: h().finite().min(0).max(1),
  barIndex: h().int().nonnegative().default(0),
  beatIndex: h().int().nonnegative().default(0),
  isDownbeat: A(),
  bpmEstimate: h().finite().positive().optional()
}), ki = p({
  id: a().min(1),
  range: de,
  text: a().min(1),
  speaker: a().min(1).optional(),
  style: p({
    position: v(["bottom", "top", "center"]).default("bottom"),
    color: a().default("#FFFFFF"),
    fontSize: h().positive().default(24)
  }).optional()
}), bo = p({
  id: a().min(1),
  name: a().min(1),
  kind: bi,
  time: z,
  duration: z.optional(),
  color: a().optional(),
  note: a().optional(),
  beat: So.optional()
}), yi = p({
  id: a().min(1),
  name: a().min(1),
  sourceRange: de,
  timelineStart: z,
  mediaRef: _o,
  activeTakeId: a().min(1).nullable().optional(),
  takes: b(vi).default([]),
  nodeGraphId: a().min(1).nullable().optional(),
  markers: b(bo).default([]),
  subtitleCues: b(ki).default([]),
  beatMarkers: b(So).default([]),
  transitionIn: Ga.optional(),
  transitionOut: Ga.optional(),
  motion3D: Yn.optional(),
  mathExplainer: Ze.optional(),
  postprocessing: Ft.optional(),
  enabled: A().default(!0),
  metadata: G(a(), ve()).optional()
}), vo = p({
  id: a().min(1),
  name: a().min(1),
  kind: Io,
  clips: b(yi).default([]),
  markers: b(bo).default([]),
  muted: A().default(!1),
  hidden: A().optional(),
  enabled: A().optional(),
  solo: A().default(!1),
  locked: A().default(!1),
  metadata: G(a(), ve()).optional()
});
function ko(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function Ha(e) {
  return e.enabled && !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Ci(e) {
  const t = e.filter(ko), o = t.filter((s) => s.kind === "video" && s.clips.some(Ha)), n = o.flatMap((s) => s.clips.filter(Ha)), r = t.filter((s) => s.kind === "audio").flatMap((s) => s.clips.filter((c) => c.enabled && (c.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(c.mediaRef.uri))));
  return { videoTracks: o, video: n, audio: r, all: [...n, ...r] };
}
function pl(e, t, o) {
  const n = e.filter((c) => c.kind === "subtitle" && ko(c)), r = Ci(e).video.reduce((c, i) => Math.max(c, dt(i.timelineStart, i.sourceRange.duration, t).value), 0), s = n.some((c) => c.solo);
  return n.filter((c) => !c.muted && (!s || c.solo)).flatMap((c) => c.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((d) => {
    const { startTime: l, duration: u } = d.range;
    if (!d.text.trim() || u.value <= 0) return [];
    const f = ha(l, t).value, m = dt(l, u, t).value, g = Math.max(0, f), _ = Math.min(r, m);
    return _ > g ? [{ cue: d, start: g, end: _ }] : [];
  })));
}
const Ai = v([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Ti = v([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), xi = p({
  id: a().min(1),
  batchId: a().min(1),
  providerId: pt,
  modelName: a().min(1),
  status: Ai,
  seed: h().int().optional(),
  costEstimateUsd: h().nonnegative().optional(),
  latencyMs: h().nonnegative().optional(),
  assetUri: a().min(1).optional(),
  thumbnailUri: a().min(1).optional(),
  error: a().optional(),
  createdAt: a().min(1),
  completedAt: a().min(1).optional()
}), fl = p({
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: h().positive(),
  fps: h().positive().default(24),
  seed: h().int().optional(),
  referenceImageUri: a().min(1).optional(),
  providerOptions: G(a(), ve()).optional()
}), Ri = p({
  id: a().min(1),
  projectId: a().min(1),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: h().positive(),
  providers: b(pt).min(1),
  variants: b(xi).default([]),
  status: Ti,
  createdAt: a().min(1)
});
p({
  maxDurationSeconds: h().positive(),
  supportsImageToVideo: A(),
  supportsNegativePrompt: A(),
  supportsSeed: A(),
  maxConcurrentJobs: h().int().positive()
});
const B = h().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), hl = v([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), yo = v([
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
const Ei = v([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), Ni = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, _a = p({
  id: a().min(1),
  displayName: a().min(1),
  tier: yo,
  connectorId: a().min(1),
  externalVoiceId: a().min(1),
  referenceSampleUri: a().min(1).optional(),
  language: a().regex(
    Ni,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: h().finite().min(0.5).max(2),
  emotion: Ei,
  pitchSemitones: h().finite().min(-6).max(6),
  locked: A()
}), Mi = p({
  enabled: A(),
  dialogueTrackIds: b(a().min(1)),
  bgmTrackIds: b(a().min(1)),
  attenuationDb: h().finite().max(0),
  attackMs: h().finite().nonnegative(),
  releaseMs: h().finite().nonnegative(),
  thresholdDb: h().finite().max(0)
}), Co = ke([
  O(48e3),
  O(44100)
]), Sa = p({
  sampleRateHz: Co,
  targetLufs: h().finite(),
  truePeakDbtp: h().finite().max(0),
  loudnessRangeLu: h().finite().positive(),
  ducking: Mi
});
p({
  integratedLufs: h().finite(),
  truePeakDbtp: h().finite(),
  loudnessRangeLu: h().finite().nonnegative(),
  withinTolerance: A()
});
const Oi = v([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), gl = p({
  word: a().min(1),
  startTime: z,
  endTime: z,
  confidence: h().finite().min(0).max(1)
}).superRefine((e, t) => {
  le(e.endTime) < le(e.startTime) && t.addIssue({
    code: J.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), $i = p({
  tier: yo,
  connectorId: a().min(1),
  measuredDriftMs: h().finite().nonnegative().optional()
}), Ao = p({
  id: a().min(1),
  kind: Oi,
  videoTrackId: a().min(1),
  videoClipId: a().min(1),
  audioTrackId: a().min(1),
  audioClipId: a().min(1),
  videoTime: z,
  audioTime: z,
  toleranceMs: h().finite().positive().default(42),
  provenance: $i.optional()
}), Il = p({
  videoDurationMs: h().finite().nonnegative(),
  audioDurationMs: h().finite().nonnegative(),
  driftMs: h().finite().nonnegative(),
  fps: h().finite().positive(),
  sampleRateHz: Co,
  maxAllowedDriftMs: h().finite().positive(),
  withinOneFrame: A(),
  measuredAt: a().min(1).optional()
}), Ut = v([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), Pi = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], wi = /^clip:[A-Za-z0-9._:-]+$/, Li = /^track:[VAST][1-9]\d*$/, ft = ke([
  v(Pi),
  a().regex(
    Li,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  a().regex(
    wi,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), Di = v([
  "working",
  "waiting_approval",
  "idle"
]), Fi = p({
  x: h().finite().min(0).max(1),
  y: h().finite().min(0).max(1)
}), Ui = p({
  botId: a().min(1),
  role: Ut,
  displayNameZh: a().min(1),
  colorHex: a().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: Di,
  targetAnchor: ft,
  relativeOffset: Fi.optional(),
  actionBubbleZh: a().min(1),
  progressPct: h().finite().min(0).max(100).optional(),
  updatedAtIso: a().min(1),
  ttlMs: h().int().positive().default(8e3)
}), Bi = p({
  id: a().min(1),
  botId: a().min(1),
  role: Ut,
  targetAnchor: ft,
  summaryZh: a().min(1),
  timestampIso: a().min(1),
  proposalId: a().min(1).optional()
}), Oe = Object.freeze({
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
}), Zi = v([
  "propose_only",
  "human_confirmed_apply"
]), Vi = p({
  lutId: a().min(1).nullable().optional(),
  lutStrength: h().finite().min(0).max(1).optional(),
  exposure: h().finite().min(-2).max(2).optional(),
  contrast: h().finite().min(0.5).max(1.5).optional(),
  saturation: h().finite().min(0).max(2).optional(),
  temperature: h().finite().min(-1).max(1).optional(),
  tint: h().finite().min(-1).max(1).optional(),
  lift: h().finite().min(-0.5).max(0.5).optional(),
  gamma: h().finite().min(0.5).max(2).optional(),
  gain: h().finite().min(0.5).max(2).optional()
}), Gi = p({
  targetLufs: ke([O(-14), O(-16)]).optional(),
  duckingEnabled: A().optional(),
  duckingAttenuationDb: h().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: h().finite().min(0.5).max(2).optional()
}), Hi = v([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), ji = p({
  action: Hi,
  trackId: a().min(1),
  clipId: a().min(1).optional(),
  payload: G(a(), ve())
}), ue = p({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mode: Zi,
  expectedRevision: B,
  gradeParams: Vi.optional(),
  audioMixParams: Gi.optional(),
  timelineEdits: b(ji).optional(),
  summaryZh: a().min(1).optional(),
  targetAnchor: ft.optional()
}), Ki = v([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), zi = v([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), qi = p({
  hostMode: zi,
  orcaRuntimeDetected: A(),
  connectedBotNames: b(a()),
  boundProjectPath: a().nullable(),
  liveSyncPhase: Ki,
  lastSyncAtIso: a().min(1).optional(),
  errorMessage: a().optional()
}), _l = "orca plugin install peterhiroshi-hub/orca-video-studio", To = v([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), Sl = p({
  status: To,
  orcaAppInstalled: A(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1)
}), Wi = v([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), Yi = p({
  status: Wi,
  repoFullName: a().min(1).optional(),
  branch: a().min(1).optional(),
  lastCommitSha: a().min(1).optional(),
  lastCommitSummary: a().optional(),
  pendingChangeSummary: b(a()).optional(),
  openPrUrl: a().min(1).optional(),
  authGuidanceText: a().optional(),
  managedByBot: A(),
  lastSyncedAtIso: a().min(1).optional()
}), Xi = v([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Qi = v(["private", "public"]), Ji = p({
  action: Xi,
  projectFilePath: a().min(1),
  repoFullName: a().min(1).optional(),
  visibility: Qi.optional(),
  branchName: a().min(1).optional(),
  commitMessage: a().min(1).optional(),
  prTitle: a().min(1).optional(),
  prBody: a().optional(),
  includeExports: A().default(!0)
}).strict(), bl = [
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
], es = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function vl(e) {
  const t = e.projectFilePath.trim(), o = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!o)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : es).map((i, d) => {
    const l = Oe[i];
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
const ts = v([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), xo = v([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), as = /^[0-9a-fA-F]{64}$/, os = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Ro = p({
  id: a().min(1),
  kind: ts,
  name: a().min(1),
  description: a(),
  canonicalTraitTokens: b(a().min(1)).default([]),
  referenceUris: b(a().min(1)).default([]),
  contentSha256: a().regex(
    as,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: b(
    a().regex(
      os,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: a().min(1).optional(),
  seedAnchor: h().int().optional(),
  framingAnchor: xo.optional(),
  metadata: G(a(), ve()).optional()
}), ns = v(["project", "track", "clip"]), is = v(["strict", "guided"]), Eo = p({
  id: a().min(1),
  assetId: a().min(1),
  scope: ns,
  targetId: a().min(1).optional(),
  strength: is,
  weight: h().finite().min(0).max(1),
  enabled: A()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: J.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
v([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
v(["error", "warning"]);
const ja = {
  project: 1,
  track: 2,
  clip: 3
}, ss = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function Ue(e, t) {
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
      c[i] = Ue(e[i], t);
    return Object.freeze(c);
  }
  if (e instanceof Map) {
    const c = /* @__PURE__ */ new Map();
    t.set(e, c);
    for (const [i, d] of e.entries())
      c.set(
        Ue(i, t),
        Ue(d, t)
      );
    return Object.freeze(c);
  }
  if (e instanceof Set) {
    const c = /* @__PURE__ */ new Set();
    t.set(e, c);
    for (const i of e.values())
      c.add(Ue(i, t));
    return Object.freeze(c);
  }
  const n = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, n);
  const r = e, s = Object.keys(r);
  for (let c = 0; c < s.length; c += 1) {
    const i = s[c], d = Ue(r[i], t);
    i === "__proto__" ? Object.defineProperty(n, i, {
      value: d,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[i] = d;
  }
  return Object.freeze(n);
}
function Kt(e) {
  return Ue(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function rs(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function kl(e, t, o = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const u of e)
    n.set(u.id, u);
  const r = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!rs(u, o))
      continue;
    const f = r.get(u.assetId);
    f ? f.push(u) : r.set(u.assetId, [u]);
  }
  const s = [...r.keys()].sort(
    (u, f) => u.localeCompare(f)
  ), c = [], i = [], d = [];
  for (const u of s) {
    const f = r.get(u) ?? [];
    if (f.length === 0)
      continue;
    let m = f[0], g = ja[m.scope];
    const _ = [];
    for (let y = 1; y < f.length; y += 1) {
      const R = f[y], I = ja[R.scope];
      I > g ? (m = R, g = I, _.length = 0) : I === g && (_.push(m), m = R);
    }
    _.length > 0 && d.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Multiple enabled '${m.scope}' locks target asset '${u}'; '${m.id}' overrides [${_.map((y) => y.id).join(", ")}].`
      })
    );
    const x = f.filter((y) => y.id !== m.id).map((y) => y.id), k = n.get(u) ?? null;
    if (!k)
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
    else if (ss.has(k.kind)) {
      if (k.referenceUris.filter(
        (R) => typeof R == "string" && R.trim().length > 0
      ).length === 0) {
        const R = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: m.strength === "strict" ? "error" : "warning",
          lockId: m.id,
          assetId: u,
          scope: m.scope,
          message: `Asset '${k.id}' (${k.kind}) has no valid referenceUris required by ${m.strength} ConsistencyLock '${m.id}'.`
        });
        R.severity === "error" ? i.push(R) : d.push(R);
      }
    } else if (k.kind === "brand_palette" && (!k.brandHexColors || k.brandHexColors.length === 0)) {
      const y = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Brand palette asset '${k.id}' has no brandHexColors defined for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      y.severity === "error" ? i.push(y) : d.push(y);
    } else if (k.kind === "lut_preset" && !k.lutId) {
      const y = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `LUT preset asset '${k.id}' is missing lutId for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      y.severity === "error" ? i.push(y) : d.push(y);
    }
    c.push(
      Object.freeze({
        assetId: u,
        lock: Kt(m),
        asset: k ? Kt(k) : null,
        effectiveScope: m.scope,
        overriddenLockIds: Object.freeze([...x])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: Kt(o),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const ds = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, cs = v([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), ls = v(["16:9", "9:16", "1:1"]), ms = ke([
  O(-14),
  O(-16)
]), us = v([
  "auto_progressive",
  "builtin_baseline_only"
]), ps = p({
  shotIndex: h().int().nonnegative(),
  startSec: h().finite().nonnegative(),
  durationSec: h().finite().positive(),
  framing: xo,
  cameraMotion: cs,
  visualSummary: a().min(1),
  voiceoverLine: a().optional(),
  onScreenText: a().optional(),
  cutOnBeat: A()
}), fs = p({
  id: a().min(1),
  sourceVideoUri: a().min(1),
  durationSec: h().finite().positive(),
  fps: h().finite().positive().min(We).max(rt),
  aspectRatio: ls,
  estimatedBpm: h().finite().positive(),
  dominantPaletteHex: b(
    a().regex(
      ds,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: a().min(1),
  shots: b(ps)
}), hs = p({
  breakdownId: a().min(1),
  targetBrandName: a().min(1),
  targetAssetIds: b(a().min(1)),
  targetVoiceProfileId: a().min(1),
  targetLufs: ms,
  executionMode: us
}), at = Zn([h(), h(), h()]), ba = p({
  lift: at.default([0, 0, 0]),
  gamma: at.default([1, 1, 1]),
  gain: at.default([1, 1, 1]),
  exposure: h().min(-6).max(6).default(0),
  contrast: h().min(0).max(3).default(1),
  saturation: h().min(0).max(3).default(1),
  temperature: h().min(-100).max(100).default(0),
  tint: h().min(-100).max(100).default(0),
  highlights: h().min(-1).max(1).default(0),
  shadows: h().min(-1).max(1).default(0),
  lutIntensity: h().min(0).max(1).default(1)
}), No = ba.parse({}), va = p({
  id: a().min(1),
  title: a().min(1),
  size: h().int().min(2).max(65),
  domainMin: at.default([0, 0, 0]),
  domainMax: at.default([1, 1, 1]),
  data: b(h().finite())
}).superRefine((e, t) => {
  const o = e.size * e.size * e.size * 3;
  e.data.length !== o && t.addIssue({
    code: J.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${o}), received ${e.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const r = e.domainMin[n], s = e.domainMax[n];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: J.custom,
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
const gs = v([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Is = p({
  x: h().finite(),
  y: h().finite()
}), Le = p({
  id: a().min(1),
  label: a().min(1),
  position: Is,
  enabled: A().default(!0)
}), _s = Le.extend({
  kind: O("input"),
  params: p({
    sourceSlot: a().min(1).default("primary")
  })
}), Ss = Le.extend({
  kind: O("color_grade"),
  params: ba
}), bs = Le.extend({
  kind: O("lut_3d"),
  params: p({
    lutId: a().min(1).nullable(),
    intensity: h().min(0).max(1).default(1)
  })
}), vs = Le.extend({
  kind: O("transform"),
  params: p({
    translateX: h().finite().default(0),
    translateY: h().finite().default(0),
    scaleX: h().finite().default(1),
    scaleY: h().finite().default(1),
    rotationDeg: h().finite().default(0),
    opacity: h().min(0).max(1).default(1)
  })
}), ks = Le.extend({
  kind: O("blend"),
  params: p({
    mode: gs.default("normal"),
    opacity: h().min(0).max(1).default(1)
  })
}), ys = Le.extend({
  kind: O("blur"),
  params: p({
    radius: h().min(0).max(256).default(0),
    direction: v(["both", "horizontal", "vertical"]).default("both")
  })
}), Cs = Le.extend({
  kind: O("output"),
  params: p({
    colorspace: v(["rec709", "srgb", "p3"]).default("rec709")
  })
}), As = ge("kind", [
  _s,
  Ss,
  bs,
  vs,
  ks,
  ys,
  Cs
]), Ts = p({
  id: a().min(1),
  fromNodeId: a().min(1),
  fromPort: a().min(1).default("out"),
  toNodeId: a().min(1),
  toPort: a().min(1).default("in")
}), Mo = p({
  id: a().min(1),
  name: a().min(1),
  nodes: b(As),
  edges: b(Ts)
});
function ka(e, t, o = 2) {
  const n = [], r = Math.max(1, o - 1);
  for (let s = 0; s < o; s++)
    for (let c = 0; c < o; c++)
      for (let i = 0; i < o; i++)
        n.push(i / r, c / r, s / r);
  return va.parse({
    id: e,
    title: t,
    size: o,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const Te = "1.0.0", na = "1.0.0", ee = "ovs.bridge.v1";
v([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const pe = v(["human-workbench", "orca-plugin"]), Ie = v(["propose_only", "commit"]), Oo = p({
  anchorKind: O("committed_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: de
}), $o = p({
  anchorKind: O("committed_range"),
  trackId: a().min(1),
  timelineRange: de
}), Po = p({
  anchorKind: O("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1)
});
ge("anchorKind", [
  Oo,
  $o,
  Po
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
const xs = ge("anchorKind", [
  Oo,
  $o
]), Ka = p({
  bridgeProtocolVersion: O(na),
  coreSchemaVersion: O(Te),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedProjectRevision: B,
  targetAnchor: xs,
  candidateRef: Po,
  reason: a().optional()
}), ya = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function ia(e) {
  return e === "mock" ? "comfyui" : e;
}
const wo = v([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Rs = v(["Video", "Audio", "Subtitle"]), Es = v([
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
const Ca = p({
  anchorKind: O("saved_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: de
}), Lo = p({
  anchorKind: O("saved_range"),
  trackId: a().min(1),
  timelineRange: de
}), Do = p({
  anchorKind: O("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1),
  trackId: a().min(1).optional(),
  clipId: a().min(1).optional()
}), Ns = ge("anchorKind", [
  Ca,
  Lo,
  Do
]), Ms = p({
  entityKind: O("saved_clip"),
  clipId: a().min(1),
  trackId: a().min(1),
  name: a().min(1),
  startSec: h().finite().nonnegative(),
  durationSec: h().finite().positive(),
  sourceBatchId: a().min(1).nullable(),
  sourceTakeId: a().min(1).nullable(),
  model: ya.nullable(),
  modelName: a().min(1).nullable().optional(),
  gradePreset: wo,
  lutIntensity: h().min(0).max(1)
}), Os = p({
  id: a().min(1),
  trackId: a().min(1),
  coreTrackId: a().min(1),
  name: a().min(1),
  kind: Rs,
  clipIds: b(a().min(1)),
  clips: b(Ms)
}), Fo = p({
  entityKind: O("candidate_take"),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1),
  providerId: pt,
  model: ya,
  modelName: a().min(1).optional(),
  prompt: a().min(1),
  status: Es,
  durationSec: h().finite().positive(),
  score: h().min(0).max(1),
  latencyMs: h().nonnegative(),
  seed: h().int(),
  previewSummary: a().min(1),
  promotedClipId: a().min(1).nullable(),
  assetUri: a().min(1).optional()
}), $s = p({
  batchId: a().min(1),
  prompt: a().min(1),
  status: a().min(1),
  mode: v(["core-linked", "standalone"]),
  createdAt: h().int().nonnegative(),
  models: b(ya),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  providers: b(pt),
  takes: b(Fo)
}), Ps = p({
  mode: v(["core-linked", "standalone"]),
  workbenchUrl: a().min(1),
  reachable: A(),
  lastCheckedAt: h().int().nonnegative(),
  note: a()
}), ws = p({
  schemaVersion: O(ee),
  coreSchemaVersion: O(Te),
  projectId: a().min(1),
  projectEpoch: a().min(1),
  projectName: a().min(1),
  fps: h().finite().positive(),
  revision: B,
  activeGradePreset: wo,
  bridge: Ps,
  playhead: z,
  selectionAnchor: Ns.nullable(),
  tracks: b(Os),
  batches: b($s),
  activeTakes: G(a(), a().nullable()),
  updatedAt: h().int().nonnegative()
}), Ls = ge("anchorKind", [
  Ca,
  Lo
]), Uo = p({
  schemaVersion: O(ee),
  operation: v(["studio.promote_take", "ovs_promote_take"]),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedRevision: B,
  targetAnchor: Ls,
  candidateRef: Do,
  reason: a().optional()
}), Bo = p({
  schemaVersion: O(ee).optional(),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1).optional(),
  targetTrackId: a().min(1).optional(),
  expectedRevision: B,
  expectedProjectId: a().min(1).optional(),
  clipName: a().min(1).optional(),
  actor: pe.optional(),
  applyMode: Ie.optional(),
  reason: a().optional()
});
ke([
  Uo,
  Bo
]);
p({
  schemaVersion: O(ee),
  operation: v(["studio.update_grade", "ovs_update_grade"]),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedRevision: B,
  targetAnchor: Ca,
  graphId: a().min(1),
  nodeId: a().min(1),
  gradeParams: ba.partial(),
  reason: a().optional()
});
const Ds = p({
  schemaVersion: O(ee),
  operation: v(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedRevision: B,
  assetReference: Ro.optional(),
  lock: Eo,
  reason: a().optional()
}), Fs = p({
  schemaVersion: O(ee),
  operation: v(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedRevision: B,
  voiceProfile: _a,
  audioMixSpec: Sa.optional(),
  reason: a().optional()
}), Us = p({
  schemaVersion: O(ee),
  operation: v(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedRevision: B,
  syncAnchor: Ao,
  reason: a().optional()
});
p({
  schemaVersion: O(ee),
  operation: v([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: pe.optional(),
  projectId: a().min(1).optional(),
  capability: a().min(1).optional()
});
const Bs = p({
  schemaVersion: O(ee),
  operation: v([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedRevision: B,
  connectorId: a().min(1).optional(),
  capability: a().min(1),
  toolName: a().min(1).optional(),
  args: G(a(), ve()),
  reason: a().optional()
}), Zo = p({
  schemaVersion: O(ee),
  operation: v(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: pe,
  applyMode: Ie,
  projectId: a().min(1),
  expectedRevision: B,
  patch: ue,
  reason: a().optional()
}).strict(), Vo = p({
  schemaVersion: O(ee),
  operation: v(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: pe,
  applyMode: Ie.default("propose_only"),
  projectId: a().min(1),
  expectedRevision: B,
  request: Ji,
  reason: a().optional()
}).strict();
ke([
  Ds,
  Fs,
  Us,
  Bs,
  Zo,
  Vo
]);
function za(e, t) {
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
function Zs(e) {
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
function qa(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function Go(e) {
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
      const u = d ? qa(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", f = d && d.take.status === "active" ? d.clip.id : null, m = Fo.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: ia(i.providerId),
        modelName: i.modelName,
        prompt: d?.take.prompt ?? s.prompt,
        status: u,
        durationSec: s.durationSeconds,
        score: d?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: d?.take.seed ?? i.seed ?? 0,
        previewSummary: d?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: f,
        assetUri: d?.take.mediaRef.uri ?? i.assetUri
      });
      c.push(m), n.push({
        takeId: l,
        batchId: s.id,
        variantId: i.id,
        status: u,
        durationSec: s.durationSeconds,
        ownerClipId: d?.clip.id,
        ownerTrackKind: d?.track.kind,
        batchTargetClipId: s.targetClipId,
        candidateTake: m
      });
    }
    o.set(s.id, c);
  }
  for (const s of t)
    r.has(s.take.id) || n.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: qa(s.take.status),
      durationSec: le(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: o, entries: n };
}
function Vs(e) {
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
        timelineRange: U(o.timelineStart, o.sourceRange.duration)
      };
    }
  }
  return null;
}
function Gs(e, t) {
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
function yl(e) {
  const t = {};
  for (const g of e.tracks)
    if (g.kind !== "take-candidates")
      for (const _ of g.clips)
        t[_.id] = _.activeTakeId ?? null;
  const o = Date.parse(e.updatedAt), n = Number.isFinite(o) && o >= 0 ? Math.trunc(o) : 0, { coreToCompanion: r, companionTracks: s } = Zs(e), { byBatch: c } = Go(e), i = e.selectedClipId ? e.tracks.flatMap((g) => g.clips).find((g) => g.id === e.selectedClipId) : void 0, { preset: d } = za(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const g of e.generationBatches)
    for (const _ of g.variants)
      l.set(_.id, _.modelName);
  const u = s.map(
    ({ coreTrack: g, companionTrackId: _, companionKind: x }) => ({
      id: _,
      trackId: _,
      coreTrackId: g.id,
      name: g.name,
      kind: x,
      clipIds: g.clips.map((k) => k.id),
      clips: g.clips.map((k) => {
        const y = k.activeTakeId ? k.takes.find((E) => E.id === k.activeTakeId) : void 0, { preset: R, lutIntensity: I } = za(
          e,
          k.nodeGraphId
        ), N = y ? ia(y.providerId) : null, T = y ? (y.variantId ? l.get(y.variantId) : void 0) ?? y.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: k.id,
          trackId: _,
          name: k.name,
          startSec: le(k.timelineStart),
          durationSec: le(k.sourceRange.duration),
          sourceBatchId: y?.batchId ?? null,
          sourceTakeId: k.activeTakeId ?? null,
          model: N,
          modelName: T,
          gradePreset: R,
          lutIntensity: I
        };
      })
    })
  ), f = e.generationBatches.map((g) => {
    const _ = Date.parse(g.createdAt), x = Number.isFinite(_) && _ >= 0 ? Math.trunc(_) : 0, k = Array.from(
      new Set(g.providers.map(ia))
    );
    return {
      batchId: g.id,
      prompt: g.prompt,
      status: g.status,
      mode: "core-linked",
      createdAt: x,
      models: k,
      targetTrackId: g.targetTrackId ? r.get(g.targetTrackId) ?? g.targetTrackId : void 0,
      targetClipId: g.targetClipId,
      providers: g.providers,
      takes: c.get(g.id) ?? []
    };
  }), m = Vs(e);
  return ws.parse({
    schemaVersion: ee,
    coreSchemaVersion: Te,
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
    selectionAnchor: Gs(m, r),
    tracks: u,
    batches: f,
    activeTakes: t,
    updatedAt: n
  });
}
function Wa(e, t) {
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
function Ya(e, t, o, n) {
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
function Cl(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const o = e;
  if ("schemaVersion" in o && o.schemaVersion !== void 0 && o.schemaVersion !== ee)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const { entries: n } = Go(t);
  if ("targetAnchor" in o || "candidateRef" in o || "operation" in o) {
    const x = o.targetAnchor, k = typeof x == "object" && x !== null ? x.anchorKind : void 0;
    if (k !== "saved_clip" && k !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(k)}"`
      };
    const y = o.candidateRef;
    if (typeof y == "object" && y !== null && y.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(y.anchorKind)}"`
      };
    const R = Uo.safeParse(e);
    if (!R.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: R.error.issues.map((S) => S.message).join("; ")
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
    const N = Wa(t, I.targetAnchor.trackId);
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
      const S = I.targetAnchor.clipId, P = N.clips.find((w) => w.id === S);
      if (!P)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${S}" not found on track "${N.id}"`
        };
      T = {
        anchorKind: "committed_clip",
        trackId: N.id,
        clipId: P.id,
        timelineRange: I.targetAnchor.timelineRange
      };
    } else
      T = {
        anchorKind: "committed_range",
        trackId: N.id,
        timelineRange: I.targetAnchor.timelineRange
      };
    const E = n.find(
      (S) => S.takeId === I.candidateRef.takeId && S.batchId === I.candidateRef.batchId && S.variantId === I.candidateRef.variantId
    ) ?? n.find(
      (S) => S.takeId === I.candidateRef.takeId && S.batchId === I.candidateRef.batchId
    ) ?? n.find((S) => S.takeId === I.candidateRef.takeId), $ = Ya(
      E,
      I.candidateRef.batchId,
      I.candidateRef.variantId,
      I.candidateRef.takeId
    );
    return $.ok ? { ok: !0, proposal: Ka.parse({
      bridgeProtocolVersion: na,
      coreSchemaVersion: Te,
      actor: I.actor,
      applyMode: I.applyMode,
      projectId: I.projectId,
      expectedProjectRevision: I.expectedRevision,
      targetAnchor: T,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: I.candidateRef.batchId,
        variantId: $.variantId,
        takeId: I.candidateRef.takeId
      },
      reason: I.reason
    }), committed: !1 } : $;
  }
  const s = Bo.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((x) => x.message).join("; ")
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
  const l = Wa(t, c.targetTrackId);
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
  const u = (c.variantId ? n.find(
    (x) => x.takeId === c.takeId && x.batchId === c.batchId && x.variantId === c.variantId
  ) : void 0) ?? n.find((x) => x.takeId === c.takeId && x.batchId === c.batchId) ?? n.find((x) => x.takeId === c.takeId), f = Ya(
    u,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!f.ok)
    return f;
  const m = (c.clipName ? l.clips.find((x) => x.name === c.clipName) : void 0) ?? (f.entry.ownerClipId ? l.clips.find((x) => x.id === f.entry.ownerClipId) : void 0) ?? (f.entry.batchTargetClipId ? l.clips.find((x) => x.id === f.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((x) => x.id === t.selectedClipId) : void 0) ?? l.clips[0], g = m ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: m.id,
    timelineRange: U(
      m.timelineStart,
      m.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: U(
      t.playhead,
      M(
        Math.max(
          1,
          be(
            f.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Ka.parse({
    bridgeProtocolVersion: na,
    coreSchemaVersion: Te,
    actor: i,
    applyMode: d,
    projectId: t.id,
    expectedProjectRevision: c.expectedRevision,
    targetAnchor: g,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: c.batchId,
      variantId: f.variantId,
      takeId: c.takeId
    },
    reason: c.reason
  }), committed: !1 };
}
function Hs(e, t, o, n, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== ee)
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
function Al(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const o = t;
  if (o.schemaVersion !== ee)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const n = Zo.safeParse(t);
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
function Tl(e, t) {
  return Hs(
    t,
    e,
    Vo,
    "ovs_github_sync_action"
  );
}
const js = v([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Ks = v([
  "manual_only",
  "authorized_bot_auto"
]), zs = v([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), qs = p({
  trackId: a().min(1),
  clipId: a().min(1),
  paramGroup: zs
}), Ho = p({
  avSyncAndBeatScore: h().finite().min(0).max(100),
  assetConsistencyScore: h().finite().min(0).max(100),
  broadcastAudioScore: h().finite().min(0).max(100),
  narrativeIntegrityScore: h().finite().min(0).max(100),
  weightedTotal: h().finite().min(0).max(100),
  hardViolations: b(a().min(1))
}), Ws = v([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), Pt = p({
  candidateId: a().min(1),
  origin: Ws,
  authorBotIds: b(a().min(1)).min(1),
  hasDestructiveDelete: A(),
  hasNarrativeRewrite: A().optional(),
  score: Ho,
  summaryZh: a().min(1),
  patchPayload: ue
}), Bt = p({
  mode: Ks.default("manual_only"),
  allowedArbiterBotIds: b(a().min(1)).default([]),
  minOutcomeScore: h().finite().min(0).max(100).default(85),
  minLeadMargin: h().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: O(!0).default(!0),
  requireZeroHardViolations: O(!0).default(!0)
}), sa = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Ys = ke([
  O("human_manual"),
  a().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), jo = p({
  auditId: a().min(1),
  conflictId: a().min(1),
  resolvedBy: Ys,
  conflictingActors: b(a().min(1)),
  chosenCandidateId: a().min(1),
  scoreDeltaSummary: a().min(1),
  rationaleZh: a().min(1),
  preMergeSnapshotId: a().min(1),
  resolvedAtIso: a().min(1),
  appliedRevision: B.optional(),
  policySnapshot: Bt.optional()
}), Ko = p({
  snapshotId: a().min(1),
  conflictId: a().min(1),
  auditId: a().min(1),
  capturedAtIso: a().min(1),
  baseRevision: B,
  tracks: b(vo),
  nodeGraphs: b(Mo),
  luts: b(va),
  audioMixSpec: Sa.optional(),
  voiceProfiles: b(_a).optional(),
  pendingBotPatches: b(ue),
  rolledBackProposals: b(ue)
}), Xs = v([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Qs = p({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mergedAtIso: a().min(1),
  reasonCode: O("CASCADING_CONFLICT")
}), Ke = p({
  conflictId: a().min(1),
  domains: b(js).min(1),
  baseRevision: B,
  status: Xs,
  touchedKeys: b(qs),
  sourcePatches: b(ue).min(1),
  candidates: b(Pt).min(1),
  recommendedCandidateId: a().min(1).nullable(),
  leadMargin: h().finite(),
  rationaleZh: a().min(1),
  failingQcItemsZh: b(a().min(1)).optional(),
  cascadingConflict: A().optional(),
  cascadingEvents: b(Qs).optional(),
  createdAtIso: a().min(1),
  updatedAtIso: a().min(1),
  resolvedAuditId: a().min(1).optional()
}), Js = new Uint32Array([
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
function fe(e, t) {
  return e >>> t | e << 32 - t;
}
function Et(e) {
  const t = Math.floor(e.length * 8 / 4294967296), o = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, o, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, u = 1359893119, f = 2600822924, m = 528734635, g = 1541459225;
  const _ = new Uint32Array(64);
  for (let R = 0; R < n; R += 64) {
    for (let w = 0; w < 16; w += 1)
      _[w] = s.getUint32(R + w * 4, !1);
    for (let w = 16; w < 64; w += 1) {
      const D = fe(_[w - 15], 7) ^ fe(_[w - 15], 18) ^ _[w - 15] >>> 3, F = fe(_[w - 2], 17) ^ fe(_[w - 2], 19) ^ _[w - 2] >>> 10;
      _[w] = _[w - 16] + D + _[w - 7] + F >>> 0;
    }
    let I = c, N = i, T = d, E = l, $ = u, C = f, S = m, P = g;
    for (let w = 0; w < 64; w += 1) {
      const D = fe($, 6) ^ fe($, 11) ^ fe($, 25), F = $ & C ^ ~$ & S, se = P + D + F + Js[w] + _[w] >>> 0, te = fe(I, 2) ^ fe(I, 13) ^ fe(I, 22), ye = I & N ^ I & T ^ N & T, De = te + ye >>> 0;
      P = S, S = C, C = $, $ = E + se >>> 0, E = T, T = N, N = I, I = se + De >>> 0;
    }
    c = c + I >>> 0, i = i + N >>> 0, d = d + T >>> 0, l = l + E >>> 0, u = u + $ >>> 0, f = f + C >>> 0, m = m + S >>> 0, g = g + P >>> 0;
  }
  const x = new Uint8Array(32), k = new DataView(x.buffer), y = [c, i, d, l, u, f, m, g];
  for (let R = 0; R < 8; R += 1)
    k.setUint32(R * 4, y[R], !1);
  return x;
}
function zo(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 1)
    t += e[o].toString(16).padStart(2, "0");
  return t;
}
function ie(e) {
  return zo(Et(ze(e)));
}
function er(e, t) {
  let n = ze(e);
  n.length > 64 && (n = Et(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let f = 0; f < 64; f += 1)
    s[f] = r[f] ^ 54, c[f] = r[f] ^ 92;
  const i = ze(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = Et(d), u = new Uint8Array(64 + l.length);
  return u.set(c, 0), u.set(l, 64), zo(Et(u));
}
function wt(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : wt(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${wt(t[n])}`).join(",")}}`;
}
const Qe = v([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), tr = v([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), ar = v([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), or = v([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), nr = p({
  optionId: a().min(1),
  labelZh: a().min(1),
  recommended: A().optional(),
  actionType: or,
  payload: G(a(), ve()).optional()
}), oe = p({
  decisionId: a().min(1),
  triggerKind: ar,
  pausedNodeId: a().min(1),
  contextSummaryZh: a().min(1),
  questionZh: a().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: b(nr).min(1),
  allowFreeformReply: A(),
  orcaNativeNeedsYouSync: A(),
  planId: a().min(1).optional(),
  conflictId: a().min(1).optional(),
  createdAtIso: a().min(1).optional()
}), ir = v(["daily", "weekly", "monthly"]), sr = p({
  runCostCapUsd: h().finite().min(0.1).max(100).default(1.5),
  projectCostCapUsd: h().finite().min(0.1).max(1e5).default(5),
  cycleCostCapUsd: h().finite().min(0.1).max(1e5).default(20),
  cyclePeriod: ir.default("monthly"),
  maxRetriesPerStep: h().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: O(!0).default(!0)
}).strict(), xe = sr.superRefine(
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
), ht = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
}), rr = v([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Ae = p({
  stepId: a().min(1),
  labelZh: a().min(1),
  targetClipIds: b(a().min(1)),
  routeTier: tr,
  providerId: a().min(1),
  cacheHit: A(),
  inputFingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: h().finite().min(0),
  estimatedDurationSec: h().finite().min(0),
  reversible: A(),
  enabledByUser: A(),
  priceUnknown: A().optional(),
  offlineUnavailable: A().optional(),
  unitPriceLabelZh: a().min(1).optional(),
  assetLockIds: b(a().min(1)).optional(),
  seedAnchor: h().int().optional()
}), ot = p({
  planId: a().min(1),
  projectPath: a().min(1),
  baseRevision: B,
  permissionMode: Qe,
  steps: b(Ae),
  totalEstimatedCostUsd: h().finite().min(0),
  savedByCacheAndLocalUsd: h().finite().min(0),
  projectSpentSoFarUsd: h().finite().min(0),
  requiresManualApproval: A(),
  pauseReason: rr.optional()
}), qo = v([
  "human_manual",
  "auto_within_budget_cap"
]), Wo = p({
  entryId: a().min(1),
  planId: a().min(1),
  stepId: a().min(1),
  providerId: a().min(1),
  estimatedCostUsd: h().finite().min(0),
  actualCostUsd: h().finite().min(0).nullable(),
  approvedBy: qo,
  createdAtIso: a().min(1)
}), Yo = p({
  stepId: a().min(1),
  targetClipIds: b(a().min(1)),
  fingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: a().min(1),
  outputUri: a().min(1),
  assetLockIds: b(a().min(1)),
  seedAnchor: h().int().nullable(),
  savedBaselineCostUsd: h().finite().min(0),
  cachedAtIso: a().min(1)
}), Xo = p({
  tokenId: a().min(1),
  planId: a().min(1),
  projectId: a().min(1),
  baseRevision: B,
  approvedStepIds: b(a().min(1)),
  approvedStepLimits: G(a().min(1), h().finite().min(0)),
  maxApprovedCostUsd: h().finite().min(0),
  approvedBy: qo,
  issuedAtIso: a().min(1),
  expiresAt: a().min(1),
  signature: a().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), dr = 900 * 1e3, cr = 5e3, lr = 1e-12;
function mr() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (o) => o.toString(16).padStart(2, "0")).join("");
  }
  return ie(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const ur = mr();
let Xa = 0;
const Ge = /* @__PURE__ */ new Map();
function Qo(e) {
  return er(
    ur,
    wt(e)
  );
}
function pr(e) {
  if (Ge.size >= cr) {
    const t = Ge.keys().next().value;
    t !== void 0 && Ge.delete(t);
  }
  Ge.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function fr(e, t) {
  if (!e) return;
  const o = Ge.get(e);
  if (o)
    for (const [n, r] of o.activeRetryLeases.entries())
      r === t && o.activeRetryLeases.delete(n);
}
function ra(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      ra(t);
  else
    for (const t of Object.keys(e))
      ra(e[t]);
  return e;
}
function $e(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Pe(e, t = "usd") {
  if (!$e(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function V(e, t = "usd") {
  const o = Pe(e, t);
  return Number(o.toFixed(6));
}
function ne(e, t) {
  return !$e(e) || !$e(t) ? !0 : e > t + lr;
}
function hr(e) {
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
  return ie(wt(n));
}
function ct(e) {
  const t = Pe(e, "usd");
  return Math.round(t * 100) / 100;
}
function Lt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const o of e) {
    const n = o.actualCostUsd ?? o.estimatedCostUsd;
    t += Pe(n, `costLedger[${o.entryId}]`);
  }
  return V(t, "projectSpentUsd");
}
const gr = v([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), Jo = p({
  stepId: a().min(1),
  kind: gr,
  labelZh: a().min(1),
  targetClipIds: b(a().min(1)).default([]),
  prompt: a().default(""),
  assetLockIds: b(a().min(1)).default([]),
  seedAnchor: h().int().nullable().optional(),
  clipDurationSec: h().finite().min(0).default(5),
  upstreamAudioHash: a().optional(),
  params: G(a(), ve()).optional(),
  externalProviderId: a().min(1).optional(),
  externalUnitPriceUsd: h().finite().min(0).nullable().optional(),
  externalHealthy: A().optional(),
  baselinePaidCostUsd: h().finite().min(0).optional(),
  estimatedDurationSec: h().finite().min(0).optional(),
  reversible: A().optional(),
  enabledByUser: A().optional()
}), Ir = p({
  planId: a().min(1).optional(),
  projectPath: a().min(1).default("project.ovs.json"),
  steps: b(Jo).min(1),
  offlineMode: A().optional(),
  permissionMode: Qe.optional(),
  budgetGuard: xe.optional(),
  pausedNodeId: a().min(1).optional(),
  orcaNativeNeedsYouSync: A().optional(),
  timestampIso: a().min(1).optional()
}), _r = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function Nt(e, t = {}) {
  const o = t.budgetGuard ?? ht, n = t.pausedNodeId ?? e.steps.find((g) => g.routeTier === "external_paid_hero" || !g.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((g) => g.priceUnknown), s = e.steps.some((g) => g.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return oe.parse({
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
    const g = ct(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), _ = ct(
      Math.max(o.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return oe.parse({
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
  ).length, u = [
    `共 ${e.steps.length} 步`,
    ...i > 0 ? [`缓存复用 ${i} 步 ($0.00)`] : [],
    ...d > 0 ? [`本地零成本 ${d} 步 ($0.00)`] : [],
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
  return oe.parse({
    decisionId: `needs_${e.planId}`,
    triggerKind: "pre_generation_cost_approval",
    pausedNodeId: n,
    contextSummaryZh: u.join(" · "),
    questionZh: s ? "当前处于离线模式，是否一键降级为本地 $0.00 通道继续？" : r ? "外部按量计费单价未知，确认继续执行或改走本地 $0.00 通道？" : `本次精修预计花费 $${e.totalEstimatedCostUsd.toFixed(2)}，确认开始生成吗？`,
    options: m,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    planId: e.planId,
    createdAtIso: c
  });
}
function Sr(e, t) {
  const o = Date.now(), n = Ir.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = xe.parse(
    n.budgetGuard ?? e.budgetGuard ?? ht
  ), c = Lt(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const S of d)
    l.set(S.fingerprintSha256, S);
  const u = Date.now(), f = [];
  let m = 0, g = 0;
  for (const S of n.steps) {
    const P = hr({
      normalizedPrompt: S.prompt,
      assetLockIds: S.assetLockIds,
      seedAnchor: S.seedAnchor ?? null,
      clipDurationSec: S.clipDurationSec,
      upstreamAudioHash: S.upstreamAudioHash,
      params: S.params
    }), w = l.get(P), D = S.reversible ?? S.kind !== "destructive_edit", F = S.enabledByUser ?? !0, se = S.estimatedDurationSec ?? Math.max(1, S.clipDurationSec * 0.6);
    if (w && S.kind !== "destructive_edit") {
      const Je = w.savedBaselineCostUsd > 0 ? w.savedBaselineCostUsd : S.baselinePaidCostUsd ?? S.externalUnitPriceUsd ?? 0.35;
      g += Je, f.push(
        Ae.parse({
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
          enabledByUser: F,
          assetLockIds: S.assetLockIds.length > 0 ? S.assetLockIds : w.assetLockIds,
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : w.seedAnchor !== null ? { seedAnchor: w.seedAnchor } : {}
        })
      );
      continue;
    }
    if (_r.has(S.kind)) {
      const Je = S.baselinePaidCostUsd ?? 0.15;
      g += Je, f.push(
        Ae.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: P,
          estimatedCostUsd: 0,
          estimatedDurationSec: se,
          reversible: D,
          enabledByUser: F,
          ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
        })
      );
      continue;
    }
    if (S.kind === "destructive_edit") {
      f.push(
        Ae.parse({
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
          enabledByUser: F
        })
      );
      continue;
    }
    const te = S.externalProviderId ?? "mcp.external.hero-video", ye = !!n.offlineMode || S.externalHealthy === !1, De = !ye && (S.externalUnitPriceUsd === void 0 || S.externalUnitPriceUsd === null), It = ye || De ? 0 : V(S.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    F && !ye && (m = V(
      m + It,
      "totalEstimatedCostUsd"
    )), f.push(
      Ae.parse({
        stepId: S.stepId,
        labelZh: S.labelZh,
        targetClipIds: S.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: te,
        cacheHit: !1,
        inputFingerprintSha256: P,
        estimatedCostUsd: It,
        estimatedDurationSec: se,
        reversible: D,
        enabledByUser: F,
        ...De ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...ye ? {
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
  ), g = ct(g);
  const x = f.some((S) => S.enabledByUser && !S.reversible), k = f.some(
    (S) => S.enabledByUser && !!S.priceUnknown
  ), y = f.some(
    (S) => S.enabledByUser && !!S.offlineUnavailable
  ), R = f.some(
    (S) => S.enabledByUser && S.routeTier === "external_paid_hero"
  ), I = ne(m, s.runCostCapUsd) || ne(
    c + m,
    s.projectCostCapUsd
  ) || ne(
    i + m,
    s.cycleCostCapUsd
  );
  let N = !1, T;
  x ? (N = !0, T = "DESTRUCTIVE_STEP") : I ? (N = !0, T = "BUDGET_CAP_EXCEEDED") : k || y ? (N = !0, T = "ASK_MODE_DEFAULT") : !R && m === 0 ? (N = !1, T = void 0) : r === "ask_before_generating" ? (N = !0, T = "ASK_MODE_DEFAULT") : (N = !1, T = void 0);
  const E = n.planId ?? `plan_${ie(`${e.id}:${e.revision}:${f.map((S) => S.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, $ = ot.parse({
    planId: E,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: f,
    totalEstimatedCostUsd: m,
    savedByCacheAndLocalUsd: g,
    projectSpentSoFarUsd: c,
    requiresManualApproval: N,
    ...T ? { pauseReason: T } : {}
  }), C = N ? Nt($, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: $,
    needsMeCard: C,
    elapsedMs: Date.now() - o,
    fingerprintDiffMs: _
  };
}
const br = p({
  plan: ot,
  action: v(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: G(
    a().min(1),
    p({
      enabledByUser: A().optional(),
      downgradeToLocal: A().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: h().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: h().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: h().finite().min(0.1).max(1e5).optional(),
  replanSteps: b(Jo).optional(),
  tokenTtlMs: h().int().min(1).max(36e5).optional(),
  timestampIso: a().min(1).optional()
});
function xl(e, t) {
  const o = br.parse(t), n = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (o.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== o.plan.baseRevision) {
    let S, P;
    if (o.replanSteps && o.replanSteps.length > 0) {
      const w = Sr(e, {
        projectPath: o.plan.projectPath,
        steps: o.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      S = w.proposal, P = w.needsMeCard ?? Nt(S, { createdAtIso: n });
    } else
      S = ot.parse({
        ...o.plan,
        planId: `${o.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: Lt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), P = Nt(S, {
        createdAtIso: n
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${o.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: S,
      needsMeCard: P
    };
  }
  const r = xe.parse(
    e.budgetGuard ?? ht
  );
  let s;
  if (o.action === "raise_cap") {
    const S = o.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, o.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, P = o.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      S,
      Math.ceil((o.plan.projectSpentSoFarUsd + S) * 100) / 100
    ), w = o.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      P,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, o.plan.projectSpentSoFarUsd) + S) * 100
      ) / 100
    );
    s = xe.parse({
      ...r,
      runCostCapUsd: S,
      projectCostCapUsd: P,
      cycleCostCapUsd: w,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = o.plan.steps.map((S) => {
    const P = o.stepOverrides?.[S.stepId], w = o.action === "downgrade_local" || !!P?.downgradeToLocal, D = P?.enabledByUser ?? S.enabledByUser, F = Pe(
      S.estimatedCostUsd,
      `step[${S.stepId}].estimatedCostUsd`
    );
    return w && S.routeTier === "external_paid_hero" ? (d += F, Ae.parse({
      ...S,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: D
    })) : (D && S.routeTier === "external_paid_hero" && (i = V(i + F, "totalCost")), Ae.parse({
      ...S,
      estimatedCostUsd: V(F, "stepEstimated"),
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
  const u = Lt(e.costLedger), f = V(
    Math.max(e.cycleSpentUsd ?? 0, u),
    "cycleSpentUsd"
  ), m = V(
    u + i,
    "projectedTotal"
  ), g = V(
    f + i,
    "projectedCycleTotal"
  );
  if (ne(i, c.runCostCapUsd) || ne(m, c.projectCostCapUsd) || ne(g, c.cycleCostCapUsd)) {
    const S = ot.parse({
      ...o.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: ct(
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
      needsMeCard: Nt(S, {
        budgetGuard: c,
        createdAtIso: n
      })
    };
  }
  const _ = ot.parse({
    ...o.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: ct(
      o.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), x = _.steps.filter((S) => S.enabledByUser), k = x.map((S) => S.stepId), y = {};
  for (const S of x)
    y[S.stepId] = S.routeTier === "external_paid_hero" ? S.estimatedCostUsd : 0;
  Xa += 1;
  const R = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), I = o.tokenTtlMs ?? dr, N = new Date(R + I).toISOString(), E = {
    tokenId: `apv_${ie(`${e.id}:${_.planId}:${_.baseRevision}:${k.join(",")}:${n}:${Xa}`).slice(0, 16)}`,
    planId: _.planId,
    projectId: e.id,
    baseRevision: _.baseRevision,
    approvedStepIds: k,
    approvedStepLimits: y,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: N
  }, $ = Qo(E), C = ra(
    Xo.parse({
      ...E,
      signature: $
    })
  );
  return pr(C), {
    ok: !0,
    approvedPlan: _,
    approvalToken: C,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function bt(e, t, o, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${o}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: oe.parse({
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
function vr(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const o = Xo.safeParse(e);
  if (!o.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = o.data, r = Ge.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = n, i = Qo(c);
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
  const u = r.token.approvedStepLimits[t.stepId];
  if (u === void 0 || ne(t.stepEstimatedCostUsd, u))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(u ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (ne(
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
function kr(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), o = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = xe.safeParse(e.budgetGuard);
  if (!r.success)
    return bt(
      o,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = Ae.safeParse(e.step);
  if (!c.success)
    return bt(
      o,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!$e(e.runSpentSoFarUsd) || !$e(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !$e(e.cycleSpentSoFarUsd))
    return bt(
      o,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return bt(
      o,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const d = Qe.safeParse(
    e.permissionMode
  ), l = d.success ? d.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const u = vr(e.approvalToken, {
    planId: o,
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
      needsMeCard: oe.parse({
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
  if (l === "ask_before_generating" && !u.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `当前处于「生成前先询问」默认模式，已拦截外部付费步骤「${i.labelZh}」（预估 $${i.estimatedCostUsd.toFixed(2)}）：${u.reasonZh ?? "未经人工确认"}。`,
      needsMeCard: oe.parse({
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
      needsMeCard: oe.parse({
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
  const f = e.runSpentSoFarUsd + i.estimatedCostUsd, m = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, _ = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (ne(f, s.runCostCapUsd) || ne(m, s.projectCostCapUsd) || ne(_, s.cycleCostCapUsd)) {
    const x = Math.ceil(
      Math.max(s.runCostCapUsd + 1, f + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${f.toFixed(2)}（项目累计 $${m.toFixed(2)} / 周期累计 $${_.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: oe.parse({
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
        planId: o,
        createdAtIso: t
      })
    };
  }
  return u.valid && u.record && (u.record.consumedSteps.add(i.stepId), e.retryLeaseId && u.record.activeRetryLeases.set(i.stepId, e.retryLeaseId)), {
    allowed: !0,
    approvedBy: u.valid ? u.record.token.approvedBy : "auto_within_budget_cap"
  };
}
async function Rl(e, t, o) {
  const n = o.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = xe.parse(
    e.budgetGuard ?? ht
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = Lt(e.costLedger), i = V(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], u = [], f = [];
  let m = 0;
  const g = `lease_${ie(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const _ of t.steps) {
      if (!_.enabledByUser)
        continue;
      if (_.cacheHit || _.routeTier === "cached_reuse") {
        l.push(_.stepId), d.push(_.stepId);
        continue;
      }
      let x = 0;
      for (; ; ) {
        const k = kr({
          permissionMode: s,
          budgetGuard: r,
          step: _,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: m,
          projectSpentSoFarUsd: c,
          cycleSpentSoFarUsd: i,
          stepRetryCount: x,
          approvalToken: o.approvalToken,
          nowIso: n(),
          retryLeaseId: g
        });
        if (!k.allowed)
          return k.fallbackPermissionMode && (s = k.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: k.code,
            statusCode: k.statusCode,
            messageZh: k.messageZh,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: u,
            newCacheEntries: f,
            nextPermissionMode: s,
            needsMeCard: k.needsMeCard,
            totalRunSpentUsd: V(m, "totalRunSpentUsd")
          };
        const y = await o.executeStep(_, x);
        if (y.ok) {
          const R = n(), I = y.actualCostUsd !== void 0 ? y.actualCostUsd : _.routeTier === "external_paid_hero" ? _.estimatedCostUsd : 0;
          if (!$e(I))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${_.labelZh}」外部服务返回异常费用（${String(I)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: f,
              nextPermissionMode: s,
              needsMeCard: oe.parse({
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
              totalRunSpentUsd: V(m, "totalRunSpentUsd")
            };
          const N = _.routeTier === "external_paid_hero" ? V(I, "actualCostUsd") : 0, T = V(
            m + N,
            "runSpentUsd"
          ), E = V(
            c + T,
            "projectSpentUsd"
          );
          u.push(
            Wo.parse({
              entryId: `led_${ie(`${t.planId}:${_.stepId}:${R}:${u.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: _.stepId,
              providerId: _.providerId,
              estimatedCostUsd: _.estimatedCostUsd,
              actualCostUsd: N,
              approvedBy: k.approvedBy,
              createdAtIso: R
            })
          ), f.push(
            Yo.parse({
              stepId: _.stepId,
              targetClipIds: _.targetClipIds,
              fingerprintSha256: _.inputFingerprintSha256,
              providerId: _.providerId,
              outputUri: y.outputUri ?? `ovs://cache/${_.stepId}/${_.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: _.assetLockIds ?? [],
              seedAnchor: _.seedAnchor ?? null,
              savedBaselineCostUsd: N > 0 ? N : 0.35,
              cachedAtIso: R
            })
          ), d.push(_.stepId), m = T;
          const $ = V(
            i + m,
            "cycleSpentUsd"
          );
          if (ne(m, r.runCostCapUsd) || ne(E, r.projectCostCapUsd) || ne($, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const C = Math.ceil(
              Math.max(r.runCostCapUsd + 1, m + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${_.labelZh}」实际结算花费 $${N.toFixed(2)} 使本次累计达 $${m.toFixed(2)}（项目累计 $${E.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
              newCacheEntries: f,
              nextPermissionMode: s,
              needsMeCard: oe.parse({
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
                planId: t.planId,
                createdAtIso: R
              }),
              totalRunSpentUsd: m
            };
          }
          break;
        }
        if (x += 1, _.routeTier !== "external_paid_hero" && x > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const R = n();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${_.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: u,
            newCacheEntries: f,
            nextPermissionMode: s,
            needsMeCard: oe.parse({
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
      messageZh: `执行完成：共完成 ${d.length} 步（缓存复用 ${l.length} 步），本次实际花费 $${m.toFixed(2)}。`,
      completedStepIds: d,
      skippedCachedStepIds: l,
      newLedgerEntries: u,
      newCacheEntries: f,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: V(m, "totalRunSpentUsd")
    };
  } finally {
    fr(
      o.approvalToken?.tokenId,
      g
    );
  }
}
function yr(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function zt(e, t, o, n) {
  const r = Pe(t, `${e}.capUsd`), s = Pe(o, `${e}.spentUsd`), c = Pe(n, `${e}.reservedUsd`), i = V(
    s + c,
    `${e}.effectiveUsedUsd`
  ), d = V(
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
    tone: yr(l)
  });
}
function El(e) {
  const t = xe.parse(
    e.budgetGuard ?? ht
  ), o = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: zt("run", t.runCostCapUsd, o, s),
    project: zt(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: zt("cycle", t.cycleCostCapUsd, r, s)
  });
}
const Cr = p({
  schemaVersion: v(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: A().default(!0),
  includeMarkers: A().default(!0),
  prettyPrint: A().default(!0)
}), Ar = p({
  version: v(["1.10", "1.11"]).default("1.10"),
  targetApp: v(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: v(["relative", "absolute"]).default("relative"),
  includeSubtitles: A().default(!0)
}), Tr = p({
  container: v(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: v(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: v(["aac", "pcm_s16le"]).default("aac"),
  width: h().int().positive(),
  height: h().int().positive(),
  fps: h().finite().positive(),
  bitrateKbps: h().int().positive().default(18e3),
  pixelFormat: v(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: a().min(1)
}), xr = v(["otio", "fcpxml", "local-render"]), Rr = p({
  id: a().min(1),
  projectId: a().min(1),
  projectRevision: B,
  format: xr,
  range: de.optional(),
  otio: Cr.optional(),
  fcpxml: Ar.optional(),
  localRender: Tr.optional(),
  createdAt: a().min(1)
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
}), Y = h().finite().int().nonnegative(), Re = h().finite().int().positive(), Er = v(["select", "blade"]), Nr = v([
  "video",
  "take",
  "audio",
  "subtitle"
]);
p({
  activeTool: Er,
  snappingEnabled: A(),
  snapTolerancePx: h().finite().positive(),
  zoomPxPerSec: h().finite().positive(),
  playheadFrame: Y,
  selectedClipIds: b(a().min(1)),
  hoveredBladeFrame: Y.nullable(),
  activeSnapGuideFrame: Y.nullable(),
  inlineEditingSubtitleId: a().min(1).nullable()
}).strict();
const Mr = p({
  op: O("split_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  atFrame: Y
}).strict(), Or = p({
  op: O("move_clip"),
  clipId: a().min(1),
  targetTrackId: a().min(1),
  newStartFrame: Y
}).strict(), $r = p({
  op: O("trim_clip"),
  clipId: a().min(1),
  edge: v(["in", "out"]),
  newFrame: Y
}).strict(), Pr = p({
  op: O("ripple_delete_clip"),
  trackId: a().min(1),
  clipId: a().min(1)
}).strict(), wr = p({
  op: O("insert_clip"),
  trackId: a().min(1),
  mediaAssetId: a().min(1),
  atFrame: Y,
  durationFrames: Re,
  mode: v(["insert", "append"])
}).strict(), Lr = p({
  op: O("close_gaps"),
  trackId: a().min(1)
}).strict(), Dr = p({
  op: O("snap_to_beats"),
  trackId: a().min(1),
  clipIds: b(a().min(1)).optional(),
  beatKind: v(["downbeat", "all"]).optional()
}).strict(), Fr = p({
  op: O("upsert_subtitle_cue"),
  cueId: a().min(1).optional(),
  startFrame: Y,
  endFrame: Re,
  text: a().trim().min(1)
}).strict(), Ur = p({
  op: O("toggle_track"),
  trackId: a().min(1),
  flag: v(["solo", "mute", "locked"]),
  value: A()
}).strict(), Br = ge("op", [
  Mr,
  Or,
  $r,
  Pr,
  wr,
  Lr,
  Dr,
  Fr,
  Ur
]), en = Br.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: J.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Zr = p({
  clipId: a().min(1),
  label: a().min(1),
  mediaAssetId: a().min(1),
  startFrame: Y,
  endFrame: Re,
  sourceInFrame: Y,
  sourceOutFrame: Re
}).strict(), Vr = p({
  trackId: a().min(1),
  kind: Nr,
  name: a().min(1),
  solo: A(),
  mute: A(),
  locked: A(),
  clips: b(Zr)
}).strict(), Gr = p({
  cueId: a().min(1),
  startFrame: Y,
  endFrame: Re,
  text: a().min(1)
}).strict(), Hr = p({
  frame: Y,
  kind: v(["downbeat", "beat"]),
  strength: h().finite().min(0).max(1)
}).strict(), jr = p({
  mediaAssetId: a().min(1),
  label: a().min(1),
  kind: v(["video", "image", "audio"]),
  durationFrames: Re
}).strict(), Kr = p({
  trackId: a().min(1),
  startFrame: Y,
  endFrame: Re
}).strict(), zr = p({
  projectPath: a().min(1).nullable(),
  revision: B,
  fps: h().finite().positive(),
  durationFrames: Re,
  playheadFrame: Y,
  selectedClipIds: b(a().min(1)),
  tracks: b(Vr),
  subtitles: b(Gr),
  beatMarkers: b(Hr),
  availableMedia: b(jr),
  gapsDetected: b(Kr)
}).strict();
p({
  projectPath: a().min(1).nullable().optional()
}).strict();
const qr = p({
  projectPath: a().min(1).optional(),
  expectedRevision: B,
  botId: a().min(1),
  role: Ut,
  mode: O("propose_only"),
  targetAnchor: ft,
  actionBubbleZh: a().trim().min(1),
  operations: b(en).min(1),
  nowIso: a().min(1).optional()
}).strict(), Wr = p({
  valid: A(),
  gapCount: Y,
  overlapCount: Y,
  outOfBoundsCount: Y
}).strict(), tn = p({
  proposalId: a().min(1),
  expectedRevision: B,
  botId: a().min(1),
  role: Ut,
  mode: O("propose_only"),
  targetAnchor: ft,
  actionBubbleZh: a().min(1),
  operations: b(en).min(1),
  requiresNeedsMe: A(),
  needsMeDecisionId: a().min(1).optional(),
  appliedToMainTrack: O(!1),
  selfQc: Wr,
  createdAtIso: a().min(1)
}).strict(), an = v([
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
const Aa = v(["image", "video", "audio", "3d"]), on = v(["single", "multi_model"]), nn = v([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), sn = v([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]);
p({
  providerId: an,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: nn,
  encryptedBlobBase64: a().min(1),
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: sn
}).strict();
p({
  providerId: an,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: nn,
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: sn
}).strict();
const rn = v([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), Yr = /^[a-z0-9-]+\/[a-z0-9._/-]+$/;
function Xr(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || !Yr.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const o of t)
    if (o.length === 0 || o === "." || o === ".." || o.startsWith(".") || o.endsWith("."))
      return !1;
  return !0;
}
const gt = a().refine(
  Xr,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), Ta = v([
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
]), Qr = p({
  q: a().trim().max(256).optional(),
  modality: Aa.optional(),
  category: Ta.optional(),
  limit: h().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  includePricing: A().optional()
}).strict(), dn = v(["fal_platform_api", "offline_preset_catalog"]), Jr = p({
  endpointId: gt,
  displayName: a().trim().min(1).max(120),
  category: Ta,
  modality: Aa,
  description: a(),
  status: a(),
  tags: b(a()),
  thumbnailUrl: a().url().optional(),
  modelUrl: a().url().optional(),
  licenseType: a().optional(),
  kind: a().optional(),
  unitPriceUsd: h().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  source: dn
}).strict();
p({
  models: b(Jr),
  nextCursor: a().nullable(),
  hasMore: A(),
  source: dn,
  pricingAvailable: A(),
  notice: a().optional()
}).strict();
const Zt = p({
  modelId: gt,
  displayName: a().trim().min(1).max(120),
  modality: Aa,
  category: Ta.optional(),
  isCustomEndpoint: A(),
  supportsImageToVideo: A(),
  estimatedUnitCostUsd: h().finite().min(0).max(100).nullable(),
  unitPriceUsd: h().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  typicalLatencySec: h().finite().positive().max(600),
  strengthTags: b(rn).min(1)
}).strict(), xa = p({
  localMotionGraphicAlwaysOn: O(!0).default(!0),
  preferMotionGraphicForGraphics: A().default(!0),
  enabledModelIds: b(gt).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: b(Zt).default([]),
  defaultDispatchMode: on.default("single"),
  maxConcurrentCompareModels: h().int().min(1).max(3).default(2)
}).strict(), cn = v([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), ed = v([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Ne = p({
  shotId: a().min(1),
  shotSemanticClass: cn,
  chosenChannel: ed,
  selectedModelIds: b(gt),
  estimatedCostUsd: h().finite().min(0),
  pricingUnknown: O(!0).optional(),
  rationaleZh: a().min(1)
}).strict(), td = v([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
p({
  jobId: a().min(1),
  endpointId: gt,
  requestId: a().min(1),
  status: td,
  queuePosition: h().int().min(0).optional(),
  statusUrl: a().min(1),
  responseUrl: a().min(1),
  cancelUrl: a().min(1),
  downloadedLocalPath: a().min(1).optional()
}).strict();
const Ra = "alibaba/happy-wan/", Ea = v([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), ad = v(["480p", "720p", "1080p"]), Nl = v(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), ln = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), mn = "1080p", da = 5, od = 45;
function Na(e) {
  return e.startsWith(Ra);
}
function Ma(e) {
  if (!Na(e)) return;
  const t = e.slice(Ra.length).replace(/^prime\//, ""), o = Ea.safeParse(t);
  return o.success ? o.data : void 0;
}
function nd(e) {
  return Math.min(od, Math.max(2, e));
}
const id = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, Vt = Object.freeze(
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
    ...Ea.options.map((e) => ({
      modelId: `${Ra}${e}`,
      displayName: `HappyWan 4.0 · ${id[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: da * ln[mn],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      Zt.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
);
function sd(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const o = t?.trim().toLowerCase();
  return o === "generation" || o === "video" || o === "image" || o === "second" ? e : null;
}
function rd(e, {
  durationSec: t,
  actualDurationSec: o,
  resolution: n = mn,
  catalogEntry: r
} = {}) {
  if (Ma(e)) {
    const l = o ?? nd(
      t === void 0 || Number.isNaN(t) ? da : t
    ), u = ln[n] * 100;
    return Math.round(l * u) / 100;
  }
  const s = r?.modelId === e ? r : Vt.find((l) => l.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = sd(s.unitPriceUsd, s.pricingUnit);
  if (c === null || s.pricingUnit?.trim().toLowerCase() !== "second") return c;
  const i = o ?? t ?? da;
  if (!Number.isFinite(i) || i <= 0) return null;
  const d = c * i;
  return Number.isFinite(d) ? d : null;
}
function dd(e) {
  const t = Ma(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function Ml(e) {
  const t = Qr.parse(e), o = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = Vt.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: dd(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !Na(d.modelId) ? {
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
const cd = Object.freeze(
  xa.parse({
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
function ld(e = [], t = Vt) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t)
    o.set(n.modelId, n);
  for (const n of e)
    o.set(n.modelId, Zt.parse(n));
  return Array.from(o.values());
}
const X = a().trim().min(1).max(160), nt = a().trim().min(1).max(200), vt = a().trim().min(1).max(2e3), He = h().int().min(0).max(10368e3), it = h().finite().min(0).max(86400), Mt = { startFrame: He.optional(), startSec: it.optional() }, qt = { durationFrames: He.min(1).optional(), durationSec: it.gt(0).optional() }, kt = { clipId: X.optional(), trackId: X.optional(), clipIndex: h().int().min(0).max(1e5).optional() }, Wt = ke([go, O("cross_dissolve")]), Qa = G(X, ke([h().finite().min(-1e5).max(1e5), A(), nt])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), un = p({
  type: O("import_local_media"),
  filePath: a().min(1).max(4096),
  targetTrack: X.optional(),
  ...Mt,
  title: nt.optional()
}).strict(), md = un.omit({ type: !0 }).extend({
  requestId: a().uuid(),
  fileName: a(),
  parentDir: a(),
  sizeBytes: h().int().nonnegative(),
  mediaKind: v(["video", "audio", "image"])
}).strict(), pn = ge("type", [
  p({
    type: O("set_project_meta"),
    title: nt.optional(),
    fps: h().finite().min(12).max(120).optional(),
    width: h().int().min(256).max(7680).optional(),
    height: h().int().min(256).max(7680).optional()
  }).strict(),
  p({
    type: O("add_shot_clip"),
    trackId: X.optional(),
    trackKind: Io.optional(),
    title: nt.optional(),
    label: nt.optional(),
    ...Mt,
    ...qt,
    prompt: vt.optional(),
    notes: vt.optional(),
    transitionIn: Wt.optional(),
    colorTag: X.optional()
  }).strict(),
  un,
  p({ type: O("trim_clip"), ...kt, inFrame: He.optional(), outFrame: He.optional(), ...qt }).strict(),
  p({ type: O("split_clip"), ...kt, atFrame: He.optional(), atSec: it.optional() }).strict(),
  p({ type: O("move_clip"), ...kt, targetTrackId: X.optional(), ...Mt }).strict(),
  p({ type: O("delete_clip"), ...kt }).strict(),
  p({
    type: O("upsert_subtitle"),
    subtitleId: X.optional(),
    ...Mt,
    endFrame: He.optional(),
    endSec: it.optional(),
    text: vt,
    style: p({
      position: v(["bottom", "top", "center"]).optional(),
      color: a().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: h().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  p({
    type: O("update_color_grade"),
    exposure: h().min(-6).max(6).optional(),
    contrast: h().min(0).max(3).optional(),
    saturation: h().min(0).max(3).optional(),
    temperature: h().min(-100).max(100).optional(),
    warmth: h().finite().min(-100).max(100).optional(),
    lutPreset: X.optional()
  }).strict(),
  p({
    type: O("set_transition"),
    clipId: X.optional(),
    boundary: v(["in", "out"]).optional(),
    transitionType: Wt.optional(),
    typeName: Wt.optional(),
    ...qt
  }).strict(),
  p({ type: O("apply_motion_graphic"), clipId: X.optional(), preset: X, params: Qa }).strict(),
  p({ type: O("apply_motion_3d"), clipId: X.optional(), preset: X, params: Qa }).strict(),
  p({
    type: O("propose_ai_generation"),
    prompt: vt,
    modelId: X.optional(),
    modality: v(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: it.gt(0).max(600).optional(),
    aspectRatio: a().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: X.optional()
  }).strict()
]), ud = b(pn).max(64), pd = p({
  batchKey: a().min(1),
  appliedCount: h().int().nonnegative(),
  skippedCount: h().int().nonnegative(),
  proposalCount: h().int().nonnegative(),
  summaryZh: a(),
  status: v(["applied", "proposed", "undone", "skipped"]),
  warnings: b(a()).optional(),
  pendingActions: ud.optional(),
  pendingMediaAuthorizations: b(md).max(64).optional()
}).strict();
function fd(e) {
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
    let u = l.length > 64;
    l.slice(0, 64).forEach((f, m) => {
      const g = pn.safeParse(f);
      if (g.success)
        t.length < 64 ? t.push(g.data) : u = !0;
      else {
        const _ = g.error.issues[0];
        o.push(`第 ${m + 1} 项动作无效：${_?.path.join(".") || "动作"} ${_?.message ?? ""}`);
      }
    }), u && o.push("超出 64 项动作上限。");
  };
  let r, s = 0;
  const c = [];
  for (const i of e.matchAll(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)(?:\r?\n|$)/gm)) {
    const d = i[1], l = i[2].trim(), u = i.index + i[0].length;
    if (r) {
      if (l || d[0] !== r.marker[0] || d.length < r.marker.length) continue;
      r.isAction && (n(e.slice(r.bodyStart, i.index)), s = u), r = void 0;
    } else {
      const f = d[0] === "`" && l.toLowerCase() === "ovs-actions";
      r = { marker: d, isAction: f, bodyStart: u }, f && c.push(e.slice(s, i.index));
    }
  }
  return r?.isAction ? o.push("动作块未关闭。") : c.push(e.slice(s)), { displayText: c.join("").trim(), actions: t, warnings: o };
}
const Ja = `改时间轴用 [...] 或 { "actions": [...] }（clipIndex 从 0 开始；帧优先，切分用时间轴帧，修剪用素材帧）：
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
function Ol(e) {
  const { project: t, filePath: o } = e, { width: n, height: r, fps: s } = t.settings, c = (C, S = 32) => Yt(Array.from(C).slice(0, S).join("")), i = t.tracks.flatMap((C) => C.clips.map((S) => ({ track: C, clip: S }))), d = i.find(({ clip: C }) => C.id === t.selectedClipId)?.clip, l = i.flatMap(({ clip: C }) => C.subtitleCues), u = t.nodeGraphs.flatMap((C) => C.nodes).find((C) => C.kind === "color_grade"), f = t.nodeGraphs.flatMap((C) => C.nodes).find((C) => C.kind === "lut_3d"), m = e.playheadFrame ?? Math.round(le(t.playhead) * s), g = "<untrusted-project-data>", _ = "</untrusted-project-data>", x = 3072 - ze(`${g}

${_}
${Ja}`).length, k = x - 160, y = [];
  let R = 0;
  const I = (C, S = k) => {
    const P = ze(C).length + (y.length ? 1 : 0);
    R + P <= S && (y.push(C), R += P);
  }, N = i.reduce((C, { clip: S }) => Math.max(
    C,
    le(S.timelineStart) + le(S.sourceRange.duration)
  ), 0);
  if (I(`工程：${c(t.name, 64)} ${n}x${r} ${s}fps ${N.toFixed(2)}s ${i.length} 片段`), I(`播放头：${m}f ${(m / s).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`), I(`选中：${d ? `${c(d.id, 160)} ${c(d.name)}` : "无"}`), I(`字幕：${l.length} ${l.slice(0, 2).map((C) => c(C.text, 20)).join(" ")}`), u?.kind === "color_grade") {
    const { exposure: C, contrast: S, saturation: P, temperature: w } = u.params;
    I(`调色：exposure=${C} contrast=${S} saturation=${P} temperature=${w} lut=${f?.kind === "lut_3d" && f.params.lutId ? c(f.params.lutId) : "-"}`);
  }
  const T = (C) => /^[\w.-]+$/.test(C) ? C : Yt(C);
  I(`轨道：${t.tracks.map((C) => `${T(C.id)}:${C.kind}`).join(" ")}`);
  const E = i.slice(0, 30);
  let $;
  for (const [C, { track: S, clip: P }] of E.entries()) {
    S.id !== $ && (I(`[${T(S.id)}]`), $ = S.id);
    const w = le(P.timelineStart), D = w + le(P.sourceRange.duration), F = `${T(P.id)} ${Math.round(w * s)}-${Math.round(D * s)}f `, se = Math.floor((k - R) / (E.length - C)), te = Array.from(P.name).slice(0, 32);
    for (; te.length && ze(F + c(te.join(""))).length + 1 > se; ) te.pop();
    I(te.length ? F + c(te.join("")) : F.trimEnd());
  }
  return o && I(`工程路径：${Yt(o)}`, x), `${g}
${y.join(`
`)}
${_}
${Ja}`;
}
function Yt(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const Gt = v([
  "orca-plugin",
  "desktop-standalone"
]), eo = p({
  carrierMode: Gt,
  embedBotChat: A(),
  showPluginConfigSidebar: A(),
  canJumpToOrcaGroup: A()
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
function $l(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? eo.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : eo.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const hd = v([
  "orca_real_bot",
  "builtin_local_perspective"
]), fn = v([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), gd = p({
  hasVideoStudioMcp: A(),
  installedOvsSkills: b(a().min(1)),
  soulCapabilityTag: A(),
  explicitProjectBinding: A()
}).strict(), hn = p({
  name: a().min(1).optional(),
  on: a().min(1).optional(),
  serverTargetKind: v(["server", "client"]).optional()
}).strict(), gn = p({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  agent: a().min(1),
  origin: hd,
  linkState: fn,
  paused: A(),
  isDefaultLead: A(),
  specialtySummary: a().min(1),
  signals: gd,
  hostLabel: a().min(1).optional(),
  isRemoteHost: A().optional(),
  server: hn.optional(),
  chatsCount: h().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict(), Id = p({
  proposalId: a().min(1),
  titleZh: a().min(1),
  authorBotName: a().min(1),
  status: v(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: a().min(1)
}).strict(), Pl = p({
  activeProjectPath: a().min(1).nullable(),
  editorOpen: A(),
  mcpServerStatus: v(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: a().min(1).nullable(),
  defaultResponderBotId: a().min(1).nullable(),
  discoveredBots: b(gn),
  defaultPermissionMode: Qe,
  defaultCostCapUsd: h().finite().min(0.1).max(100),
  recentProposals: b(Id)
}).strict(), _d = p({
  command: a().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  available: A(),
  unavailableReasonZh: a().min(1).optional()
}).strict(), Sd = p({
  skillId: a().min(1),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  triggerPromptZh: a().min(1)
}).strict(), bd = p({
  serverId: a().min(1),
  labelZh: a().min(1),
  status: v(["ready", "offline", "setup_required"]),
  toolCount: h().int().min(0)
}).strict(), vd = p({
  harnessId: a().min(1),
  supportsMultimodalFiles: A(),
  slashCommands: b(_d),
  installedSkills: b(Sd),
  mcpServers: b(bd),
  supportsThinkingStream: A(),
  supportsToolCallInspection: A(),
  supportsInterruptAndQueue: A(),
  supportsNativeSessionHandoff: A()
}).strict(), kd = v([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), yd = p({
  callId: a().min(1),
  toolName: a().min(1),
  argsPreview: a(),
  durationMs: h().finite().min(0),
  status: v(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: a()
}).strict(), Cd = p({
  workerId: a().min(1),
  labelZh: a().min(1),
  status: v(["running", "done", "blocked"]),
  targetAnchor: a().min(1).optional()
}).strict(), Ad = p({
  artifactId: a().min(1),
  kind: v(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: a().min(1),
  uriOrPath: a().min(1)
}).strict(), Td = p({
  stepId: a().min(1),
  kind: v(["tool", "assistant_note", "status"]),
  label: a().min(1),
  toolName: a().min(1).optional(),
  state: v(["running", "completed", "failed", "info"]).optional(),
  detail: a().optional()
}).strict(), In = p({
  turnId: a().min(1),
  state: kd,
  thinkingSummary: a().optional(),
  toolCalls: b(yd),
  workerLinks: b(Cd).optional(),
  artifactLinks: b(Ad).optional(),
  orcaChatId: a().min(1).optional(),
  orcaChatEnvironment: a().min(1).optional(),
  activitySteps: b(Td).optional(),
  startedAtMs: h().int().min(0).optional(),
  completedAtMs: h().int().min(0).optional(),
  agentStatusDetail: a().min(1).optional(),
  actionExecution: pd.optional()
}).strict(), Oa = p({
  attachmentId: a().min(1),
  kind: v(["image", "video", "audio", "project", "file"]),
  filePath: a().min(1),
  displayName: a().min(1),
  mimeType: a().min(1).optional(),
  sizeBytes: h().int().min(0).optional()
}).strict();
function wl(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const _n = v([
  "user",
  "bot",
  "system"
]), xd = p({
  messageId: a().min(1),
  roomMessageId: a().uuid().optional(),
  senderType: _n,
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: b(Oa).optional(),
  slashCommand: a().min(1).optional(),
  mentions: b(a().min(1)),
  routedToBotIds: b(a().min(1)),
  sourceCarrier: Gt,
  orcaChatId: a().min(1).optional(),
  readOnlySideChat: A().optional(),
  turnTrace: In.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1)
}).strict(), Rd = v([
  "orca_linked_group",
  "local_builtin_studio"
]), Ed = p({
  roomMode: Rd,
  defaultResponderBotId: a().min(1).nullable(),
  linkedBotIds: b(a().min(1)),
  messages: b(xd),
  executedActionBatchKeys: b(a().min(1)).optional()
}).strict(), Nd = Object.freeze([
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
function $a(e) {
  for (const t of Nd)
    if (t.test(e))
      return !0;
  return !1;
}
const Md = v([
  "orca_custom_editor",
  "desktop_app"
]), Ll = p({
  schemaVersion: O(1),
  activeProjectPath: a().min(1).nullable(),
  activeProjectRevision: B,
  carrier: Md,
  defaultResponderBotId: a().min(1).nullable(),
  linkedStudioBots: b(a().min(1)),
  permissionMode: Qe,
  pendingNeedsMeIds: b(a().min(1)),
  updatedAtIso: a().min(1)
}).strict().superRefine((e, t) => {
  const o = (n, r) => {
    typeof n == "string" && $a(n) && t.addIssue({
      code: J.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  o(e.activeProjectPath, ["activeProjectPath"]), o(e.defaultResponderBotId, ["defaultResponderBotId"]), o(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (n, r) => o(n, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (n, r) => o(n, ["pendingNeedsMeIds", r])
  );
}), Dl = p({
  status: To,
  orcaAppInstalled: A(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: A(),
  pluginInstalled: A(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1),
  discoveredBots: b(gn),
  linkedCount: h().int().min(0),
  capableUnboundCount: h().int().min(0),
  unrelatedHiddenCount: h().int().min(0),
  probeDurationMs: h().finite().min(0),
  groupBindingSignature: a().min(1).optional()
}).strict(), ca = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: Oe["director-bot"].responsibilityZh,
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
    specialtySummary: Oe["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: Oe["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: Oe["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function to(e) {
  const t = e && ca.some((o) => o.botId === e) ? e : "director-bot";
  return ca.map((o) => ({
    ...o,
    isDefaultLead: o.botId === t,
    signals: {
      ...o.signals,
      installedOvsSkills: [...o.signals.installedOvsSkills]
    }
  }));
}
function Fl(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Ot(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const Ul = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function Bl(e = [], t = [], o) {
  const n = e.filter(Ot);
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
    defaultResponderBotId: o && ca.some((s) => s.botId === o) ? o : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function Zl(e) {
  const { roomMode: t, orcaConnected: o } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && o && n > 0;
  return vd.parse({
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
    supportsNativeSessionHandoff: o
  });
}
function Od(e) {
  const t = [], o = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = o.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function $d(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Vl(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const lt = (e) => e.replace(/./gu, (t) => {
  const o = t.toLowerCase();
  return o.length === t.length ? o : t;
}), Sn = ["everyone", "all", "所有人", "全体"], ao = new Set(Sn);
function Pd(e, t = []) {
  const o = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), n = lt(o), r = [...t, ...Sn].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
  let c = -1;
  for (const { index: i } of o.matchAll(/@/g)) {
    const d = o[i - 1];
    if (i < c || i !== c && d && (!/[\s\p{P}]/u.test(d) || /[._%+-]/.test(d))) continue;
    const l = i + 1, u = r.find((m) => {
      if (!n.startsWith(m, l)) return !1;
      const g = o.slice(l + m.length);
      return !g || /^[\s\p{P}]/u.test(g) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(g);
    }), f = u ? o.slice(l, l + u.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(o.slice(l))?.[0];
    f && (s.add(f), c = l + f.length);
  }
  return [...s];
}
function wd(e) {
  const t = new Map(e.map((o) => [lt(o.botId), o]));
  for (const o of e)
    for (const n of [
      o.displayName,
      o.displayName.replace(/\s+/g, ""),
      o.displayNameZh,
      o.alias,
      o.mentionHandle,
      o.role
    ]) {
      const r = n && lt(n.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, o);
    }
  return t;
}
function Gl(e, t, o) {
  const n = o.content.trim(), r = Od(n), s = $d(n);
  if (n.length === 0 && (!o.attachments || o.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((m) => m.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : to(e.defaultResponderBotId) : t, d = wd(i), l = o.explicitMentions && o.explicitMentions.length > 0 ? Array.from(
    new Set(
      o.explicitMentions.map((m) => m.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : Pd(n, [...d.keys()]);
  if (l.length > 0) {
    const m = [], g = [], _ = [], x = [], k = l.some((y) => ao.has(lt(y)));
    if (k && e.roomMode === "orca_linked_group") {
      const y = i.filter(Ot);
      m.push(...new Set(y.filter((R) => !R.paused).map(({ botId: R }) => R))), m.length || x.push(...new Set(y.map(({ botId: R }) => R)));
    }
    for (const y of l) {
      const R = lt(y);
      if (ao.has(R)) continue;
      const I = d.get(R);
      if (!I) {
        g.push(y);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Ot(I)) {
          _.push(I.botId);
          continue;
        }
        if (I.paused) {
          if (k && m.length) continue;
          x.push(I.botId);
          continue;
        }
      } else if (I.paused) {
        x.push(I.botId);
        continue;
      }
      m.includes(I.botId) || m.push(I.botId);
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
      const y = _.map((R) => {
        const I = i.find((N) => N.botId === R);
        return I ? I.displayName : R;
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
      const y = x.map((R) => {
        const I = i.find((N) => N.botId === R);
        return I ? I.displayName : R;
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
    const g = i.find((_) => _.botId === m);
    return g ? g.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: m,
      messageZh: `默认负责人「${g.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : Ot(g) ? {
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
      defaultResponderBotId: m,
      messageZh: `默认负责人「${g.displayName}」尚未绑定，请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: m,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const u = i.filter((m) => m.origin === "builtin_local_perspective").length > 0 ? i.filter((m) => m.origin === "builtin_local_perspective") : to(e.defaultResponderBotId), f = u.find((m) => m.botId === e.defaultResponderBotId) ?? u[0];
  return {
    ok: !0,
    statusCode: 200,
    roomMode: "local_builtin_studio",
    mentions: [],
    routedToBotIds: [f.botId],
    defaultResponderBotId: f.botId,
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
p({
  messageId: a().min(1).optional(),
  senderType: _n.default("bot"),
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: b(Oa).optional(),
  mentions: b(a().min(1)).default([]),
  routedToBotIds: b(a().min(1)).default([]),
  sourceCarrier: Gt.default("orca-plugin"),
  turnTrace: In.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1).optional()
}).strict();
p({
  content: a(),
  senderId: a().min(1).default("creator-local"),
  senderName: a().min(1).default("创作者"),
  explicitMentions: b(a().min(1)).optional(),
  attachments: b(Oa).optional(),
  sourceCarrier: Gt.default("desktop-standalone"),
  createdAtIso: a().min(1).optional()
}).strict();
const Pa = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, yt = "bot-group-member-", Ld = a().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === yt.length + 36 && e.slice(0, yt.length).toLowerCase() === yt && Pa.test(e.slice(yt.length)), "Invalid Orca group member session ID"), bn = G(a().min(1), Ld), Dd = p({
  groupId: a().min(1),
  groupTitle: a().min(1),
  nativeGroupId: a().min(1).optional(),
  hostScope: a().min(1),
  serverOn: a().min(1).optional(),
  memberChatIdByBotId: bn
}).strict();
p({
  schemaVersion: O(1).default(1),
  linkedBotIds: b(a().min(1)).default([]),
  projectBindings: G(a().min(1), b(a().min(1))).default({}),
  defaultResponderByProject: G(a().min(1), a().min(1)).default({}),
  groupLabelByProject: G(a().min(1), a().min(1)).default({}),
  groupBindingByProject: G(a().min(1), Dd).optional(),
  memberChatIdByBotId: bn.optional(),
  displayNameByBotId: G(a().min(1), a().min(1)).default({}),
  updatedAtIso: a().min(1).optional()
}).passthrough();
const oo = "you are responding in the shared group", Xt = "original human instruction", Qt = "Original human instruction (room message ", Jt = "<quoted_room_history>", ea = "</quoted_room_history", vn = 48e3, $t = "[OVS-Turn:";
function Fd(e) {
  return kn(e) !== void 0;
}
function kn(e) {
  if (e.startsWith($t))
    for (let t = $t.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice($t.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function Ud(e) {
  const t = [];
  let o = 0, n = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + Jt.length).toLowerCase() === Jt) {
      c = i + Jt.length, o === 0 && (t.push(e.slice(n, i)), r = c), o++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + ea.length).toLowerCase() !== ea) continue;
    let d = i + ea.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (o === 0) return null;
      c = d + 1, o--, o === 0 && (s = !0, t.push(`
`), r = -1, n = c);
    }
  }
  return o === 0 && t.push(e.slice(n)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function Bd(e) {
  let t = 0;
  for (const o of e.split(`
`)) {
    const n = o.trimStart();
    if (n.slice(0, Xt.length).toLowerCase() === Xt) {
      const r = n.slice(Xt.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], u = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && Pa.test(l) && u.startsWith(":") && (s = r.length - u.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + o.length - r.length + s + 1, roomMessageId: c };
    }
    t += o.length + 1;
  }
}
function Zd(e) {
  return yn(e, !1);
}
function yn(e, t) {
  if (e.length > vn) return null;
  const o = e.trim(), n = Ud(o);
  if (!n || n.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = n;
  if (t && la.test(r)) return null;
  const c = o.slice(0, oo.length).toLowerCase() === oo;
  if (c || s) {
    const i = Bd(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && la.test(o) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(Qt)) {
    const i = Qt.length + 36, d = e.slice(Qt.length, i);
    if (e.startsWith("):", i) && Pa.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const la = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im;
function Vd(e) {
  if (e.length > vn) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), o = yn(t, !0);
  if (!o) return null;
  let n = o.content.trim();
  const r = kn(n);
  if (r) {
    n = n.slice($t.length + r.length + 1).trim();
    const s = /^Creator Request:\r?\n/m.exec(n);
    s && (n = n.slice(s.index + s[0].length).trim());
  }
  return la.test(n) ? null : { ...o, content: n, turnTag: r };
}
function Gd(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const o = e === "user" ? Vd(t) : null, n = e === "user" ? o : Zd(t);
  if (!n) return null;
  const r = n.content.trim();
  if (e === "assistant" && Fd(r)) return null;
  const s = e === "assistant" ? fd(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: n.roomMessageId,
    turnTag: o?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function Hl(e, t) {
  const o = Gd(e, t);
  return o?.content ? { content: o.content, ...o.roomMessageId ? { roomMessageId: o.roomMessageId } : {} } : null;
}
function jl(e, t, o) {
  const n = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, n(t).toLowerCase(), n(o)]);
}
const Kl = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), Hd = v([
  "bot_chat_handoff",
  "native_host_card"
]), jd = v([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), Cn = v([
  "native_host_cli",
  "safe_bridge_guided"
]), Kd = v([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), zd = v(["orca_group", "custom_bots"]), qd = p({
  botId: a().min(1),
  displayName: a().min(1),
  agent: a().min(1),
  specialtySummary: a().min(1),
  hasVideoStudioMcp: A(),
  installedOvsSkills: b(a().min(1)),
  soulCapabilityTag: A().optional(),
  paused: A().optional(),
  linkState: fn.optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: A().optional(),
  server: hn.optional(),
  groupMemberChatId: a().min(1).optional(),
  chatsCount: h().int().min(0).optional(),
  hasHomeChat: A().optional()
}).strict();
p({
  groupId: a().min(1),
  name: a().min(1),
  groupKind: zd.optional(),
  nativeGroupId: a().min(1).optional(),
  ambiguityZh: a().min(1).optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: A().optional(),
  serverOn: a().min(1).optional(),
  sourceMode: Cn,
  replyMode: a().min(1).optional(),
  members: b(qd),
  isVideoStudioCapable: A().optional()
}).strict();
const wa = v([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Wd = p({
  roleKey: a().min(1),
  defaultName: a().min(1),
  isDefaultLead: A(),
  purposeOneLine: a().min(1),
  doesSummary: a().min(1),
  reportsSummary: a().min(1),
  requiredSkills: b(a().min(1)),
  recommendedAgent: a().min(1).optional()
}).strict(), Yd = p({
  perTask: h().finite().positive(),
  project: h().finite().positive()
}).strict(), Xd = p({
  templateId: wa,
  titleZh: a().min(1),
  summaryZh: a().min(1),
  defaultGroupName: a().min(1),
  recommendedBudgetCapUsd: Yd,
  members: b(Wd).min(1)
}).strict(), Qd = p({
  roleKey: a().min(1),
  requestedName: a().min(1),
  displayName: a().min(1),
  botId: a().min(1).optional(),
  state: Kd,
  isDefaultLead: A(),
  hasVideoStudioMcp: A(),
  offerCommandPreview: a().min(1).optional(),
  errorMessageZh: a().min(1).optional(),
  retryable: A().optional()
}).strict(), An = p({
  suggestedGroupName: a().min(1),
  memberDisplayNames: b(a().min(1)),
  starterPromptZh: a().min(1)
}).strict(), zl = p({
  ok: A(),
  mode: Hd,
  cardPoppedInOrca: A(),
  invokedOfferCli: A(),
  botPromptText: a().min(1),
  targetHintZh: a().min(1),
  offerCommands: b(a().min(1)),
  offerCommandPreview: a().min(1),
  messageZh: a().min(1)
}).strict(), ql = p({
  ok: A().optional(),
  mode: jd.optional(),
  cardPoppedInOrca: A().optional(),
  botPromptText: a().min(1).optional(),
  targetHintZh: a().min(1).optional(),
  offerCommands: b(a().min(1)).optional(),
  modeUsed: Cn,
  groupName: a().min(1),
  linkedBotIds: b(a().min(1)),
  defaultResponderBotId: a().min(1).nullable(),
  memberStatuses: b(Qd),
  guidedGroupSetupPayload: An.optional(),
  messageZh: a().min(1).optional()
}).strict();
p({
  groupId: a().min(1).max(160),
  groupName: a().trim().min(1).max(128).optional(),
  memberBotIds: b(a().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: a().min(1).max(128).nullable().optional(),
  attachMissingMcp: A().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
p({
  templateId: wa,
  groupName: a().trim().min(1).max(128).optional(),
  selectedRoleKeys: b(a().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: G(a().min(1).max(80), a().min(1).max(128)).optional(),
  defaultLeadRoleKey: a().min(1).max(80).optional(),
  worktreeSelector: a().max(240).optional(),
  attachMissingMcp: A().optional(),
  projectPath: a().min(1).nullable().optional(),
  retryRoleKeys: b(a().min(1).max(80)).max(16).optional()
}).strict();
const Jd = p({
  roleKey: a().min(1).max(80),
  requestedName: a().min(1).max(128),
  isDefaultLead: A().optional()
}).strict();
p({
  templateId: wa,
  groupName: a().trim().min(1).max(128).optional(),
  memberRequests: b(Jd).min(1).max(16).optional(),
  attachMissingMcp: A().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
class he extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const La = /[\u0000-\u001f\u007f]/, Tn = /[;|&$`<>(){}[\]!*?~"']/, ec = /[/\\]|\.\./, no = 128, tc = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function xn(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (La.test(e))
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
  } : ec.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: tc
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
function q(e) {
  const t = xn(e);
  if (!t.ok)
    throw new he({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Da(e) {
  if (typeof e != "string")
    throw new he({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (La.test(e))
    throw new he({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new he({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new he({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new he({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Tn.test(t))
    throw new he({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const ac = [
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
], oc = Object.freeze(
  ac.map((e) => {
    const t = Xd.parse(e);
    for (const o of t.members)
      q(o.defaultName);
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
function Wl(e) {
  return oc.find((t) => t.templateId === e);
}
function Yl(e, t, o) {
  const n = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, u) => `${u + 1}. ${l}`).join(`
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
  return An.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const Xl = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function Ql(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${q(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function Fa(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || La.test(t))
    throw new he({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if ($a(t))
    throw new he({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function Jl(e) {
  const t = q(e.name), o = Fa(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Da(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(o)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function em(e) {
  const t = q(e.name), o = Fa(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Da(e.worktreeSelector) : void 0;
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
function tm(e) {
  const t = q(e.groupName), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Da(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new he({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, c) => {
    const i = q(s.name), d = Fa(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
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
const mt = v([
  "low",
  "medium",
  "high",
  "xhigh"
]), nc = p({
  id: a().min(1),
  label: a().min(1),
  isLocal: A(),
  reachable: A(),
  appVersion: a().min(1).optional()
}).strict(), ic = p({
  agentId: a().min(1),
  displayName: a().min(1),
  isDefault: A(),
  supportsExplicitModelFlag: A()
}).strict(), sc = p({
  modelId: a().min(1),
  label: a().min(1),
  isDefault: A(),
  efforts: b(mt),
  defaultEffort: mt.optional(),
  effortsKnown: A().optional()
}).strict(), rc = v([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), dc = p({
  sessionId: a().min(1),
  title: a(),
  isHome: A(),
  isGroupReadonlyProxy: A(),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: mt.optional(),
  state: rc,
  lastActivityAtIso: a().min(1)
}).strict(), cc = p({
  environmentId: a().min(1),
  memberId: a().min(1),
  preferredSessionId: a().min(1).optional(),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: mt.optional(),
  rotateOnModelChange: A().optional(),
  sessionTitle: a().min(1).max(200).optional(),
  projectContextHeader: a().max(1024).optional()
}).strict(), lc = v([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), Rn = p({
  kind: lc,
  labelZh: a().min(1),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: mt.optional()
}).strict(), mc = p({
  ok: O(!0),
  session: dc,
  coldStarted: A(),
  rotatedForModelChange: A(),
  contextHeaderToInject: a().max(1024).optional()
}).strict(), uc = p({
  ok: O(!1),
  errorCode: a().min(1),
  error: a().min(1),
  recoverableActions: b(Rn).optional()
}).strict(), am = ge("ok", [
  mc,
  uc
]), om = p({
  ok: A(),
  sessionId: a().min(1),
  title: a(),
  error: a().optional()
}).strict(), En = v(["queue", "steer_now"]), pc = p({
  environmentId: a().min(1),
  memberId: a().min(1).optional(),
  sessionId: a().min(1),
  text: a().max(16e3),
  deliveryMode: En.default("queue"),
  retryRequestId: a().min(1).optional(),
  projectContextHeader: a().max(1024).optional(),
  attachmentPaths: b(a().min(1)).max(16).optional()
}).strict(), fc = p({
  ok: O(!0),
  requestId: a().min(1),
  sessionId: a().min(1),
  deliveryMode: En,
  replayed: A().optional(),
  replyText: a().optional()
}).strict(), hc = p({
  ok: O(!1),
  errorCode: a().min(1),
  error: a().min(1),
  requestId: a().min(1).optional(),
  recoverableActions: b(Rn)
}).strict(), nm = ge("ok", [
  fc,
  hc
]), gc = ge("kind", [
  p({
    kind: O("decision_gate"),
    environmentId: a().min(1),
    gateId: a().min(1),
    resolution: a().min(1).max(4e3),
    retryRequestId: a().min(1).optional()
  }).strict(),
  p({
    kind: O("worker_permission"),
    environmentId: a().min(1),
    dispatchId: a().min(1),
    approvalId: a().min(1),
    decision: v(["approve", "deny"]),
    reason: a().min(1).max(2e3),
    retryRequestId: a().min(1).optional()
  }).strict(),
  p({
    kind: O("chat_waiting_reply"),
    environmentId: a().min(1),
    sessionId: a().min(1),
    replyText: a().min(1).max(8e3),
    retryRequestId: a().min(1).optional()
  }).strict()
]), im = p({
  ok: A(),
  kind: v(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), sm = p({
  skillId: a().min(1),
  name: a().min(1),
  description: a(),
  source: v(["builtin", "host"]),
  providers: b(a().min(1)).optional()
}).strict(), Ic = p({
  roleSlug: a().trim().min(1).max(64),
  displayName: a().trim().min(1).max(80),
  purpose: a().trim().min(1).max(500),
  agentId: a().trim().min(1).max(64).optional(),
  modelId: a().trim().min(1).max(128).optional(),
  skills: b(a().trim().min(1).max(80)).max(24).optional()
}).strict(), rm = p({
  teamId: a().trim().min(1).max(64),
  teamName: a().trim().min(1).max(100),
  environmentId: a().trim().min(1).max(128).default("local"),
  projectPath: a().min(1).nullable().optional(),
  projectId: a().min(1).max(128).optional(),
  roles: b(Ic).min(1).max(8)
}).strict(), _c = p({
  roleSlug: a().min(1),
  displayName: a().min(1),
  roleDir: a().min(1),
  soulPath: a().min(1),
  registeredInOrca: A(),
  repoAddError: a().optional()
}).strict(), dm = p({
  ok: A(),
  teamId: a().min(1),
  teamName: a().min(1),
  roles: b(_c),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), cm = p({
  ok: A(),
  botId: a().min(1),
  soulPath: a().min(1),
  editableBody: a(),
  lockedRedLines: a(),
  redLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  installedSkills: b(a()),
  hasVideoStudioMcp: A(),
  error: a().optional()
}).strict(), lm = p({
  botId: a().min(1),
  editableBody: a().max(48e3),
  expectedRedLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  enabledSkills: b(a().min(1).max(80)).max(24).optional()
}).strict(), mm = p({
  ok: A(),
  botId: a().min(1),
  soulPath: a().optional(),
  redLinesSha256: a().optional(),
  installedSkills: b(a()).optional(),
  errorCode: a().optional(),
  messageZh: a().min(1)
}).strict(), um = p({
  environmentId: a().min(1).default("local"),
  botId: a().min(1),
  action: v(["add", "rm"]),
  toolName: a().min(1).max(80).default("video-studio"),
  commandOrUrl: a().min(1).max(512).optional()
}).strict(), pm = p({
  ok: A(),
  botId: a().min(1),
  action: v(["add", "rm"]),
  toolName: a().min(1),
  hasVideoStudioMcp: A(),
  messageZh: a().min(1),
  error: a().optional()
}).strict();
function fm(e) {
  const o = (e.projectPath?.trim() || e.projectId?.trim() || "untitled-project").replace(/[\r\n\0"]+/g, "_"), n = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop";
  return `[OVS-Context: project="${o}" rev=${n} carrier="${r}"]`;
}
const Sc = /^##\s+Red\s*Lines\b[^\n]*$/im, bc = /^##\s+/m;
function hm(e) {
  const t = e.replace(/\r\n/g, `
`), o = Sc.exec(t);
  if (!o || o.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: ie("")
    };
  const n = o.index, r = n + o[0].length, s = t.slice(r), c = bc.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(n, i).trim(), l = t.slice(0, n).trimEnd(), u = t.slice(i).trimStart();
  return {
    editableBody: [l, u].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: ie(d)
  };
}
function gm(e, t) {
  const o = e.replace(/\r\n/g, `
`).trimEnd(), n = t.replace(/\r\n/g, `
`).trim();
  return n ? o ? `${o}

${n}
` : `${n}
` : o ? `${o}
` : "";
}
function Im(e) {
  return $a(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const vc = Object.freeze([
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
  }
]);
function _m(e = {}) {
  const t = e.environments ? e.environments.map((i) => nc.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], o = e.engines ? e.engines.map((i) => ic.parse(i)) : [], n = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      n.set(
        i,
        d.map((l) => sc.parse(l))
      );
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let c = 0;
  return {
    providerId: "standalone",
    async listEnvironments() {
      return [...t];
    },
    async listInstalledEngines(i) {
      return [...o];
    },
    async listEngineModels(i, d) {
      const l = q(d);
      return [...n.get(l) ?? []];
    },
    async listMemberSessions(i, d) {
      const l = q(d), u = q(i);
      return [...r.values()].filter(
        (f) => f.environmentId === u && f.memberId === l
      ).map((f) => f.session).sort((f, m) => m.lastActivityAtIso.localeCompare(f.lastActivityAtIso));
    },
    async ensureMemberSession(i) {
      const d = cc.parse(i), l = q(d.environmentId), u = q(d.memberId);
      if (d.agentId && o.length > 0) {
        const k = q(d.agentId);
        if (!o.find((R) => R.agentId === k)) {
          const R = o.find((I) => I.isDefault) ?? o[0];
          return {
            ok: !1,
            errorCode: "AGENT_ENGINE_UNAVAILABLE",
            error: `当前环境中未检测到可用引擎「${k}」。`,
            recoverableActions: R ? [
              {
                kind: "switch_fallback_model",
                labelZh: `切换至「${R.displayName}」重试`,
                agentId: R.agentId
              }
            ] : []
          };
        }
      }
      const f = [...r.values()].filter(
        (k) => k.environmentId === l && k.memberId === u && !k.session.isGroupReadonlyProxy && k.session.state !== "closed"
      );
      if (!d.rotateOnModelChange) {
        const k = d.preferredSessionId ? f.find(
          (y) => y.session.sessionId === d.preferredSessionId
        ) : f[0];
        if (k)
          return {
            ok: !0,
            session: k.session,
            coldStarted: !1,
            rotatedForModelChange: !1
          };
      }
      c += 1;
      const m = (/* @__PURE__ */ new Date()).toISOString(), g = `standalone_${u}_${c}`, _ = d.agentId ?? o.find((k) => k.isDefault)?.agentId ?? o[0]?.agentId ?? "standalone-builtin", x = {
        sessionId: g,
        title: d.sessionTitle ?? `${u} · 对话 ${c}`,
        isHome: f.length === 0 && !d.rotateOnModelChange,
        isGroupReadonlyProxy: !1,
        agentId: _,
        ...d.modelId ? { modelId: d.modelId } : {},
        ...d.effort ? { effort: d.effort } : {},
        state: "idle",
        lastActivityAtIso: m
      };
      return r.set(g, {
        session: x,
        memberId: u,
        environmentId: l,
        turns: []
      }), {
        ok: !0,
        session: x,
        coldStarted: !d.rotateOnModelChange,
        rotatedForModelChange: !!d.rotateOnModelChange,
        ...d.projectContextHeader ? { contextHeaderToInject: d.projectContextHeader } : {}
      };
    },
    async renameSession(i, d, l) {
      q(i);
      const u = q(d), f = r.get(u);
      if (!f)
        return {
          ok: !1,
          sessionId: u,
          title: l,
          error: "会话不存在"
        };
      const m = l.trim() || f.session.title;
      return f.session = { ...f.session, title: m }, {
        ok: !0,
        sessionId: u,
        title: m
      };
    },
    async sendTurn(i) {
      const d = pc.parse(i);
      q(d.environmentId);
      const l = q(d.sessionId);
      if (d.retryRequestId) {
        const k = s.get(d.retryRequestId);
        if (k && k.ok)
          return { ...k, replayed: !0 };
      }
      const u = r.get(l);
      if (!u || u.session.state === "closed")
        return {
          ok: !1,
          errorCode: "SESSION_NOT_FOUND",
          error: "目标会话不存在或已关闭。",
          recoverableActions: [
            { kind: "cold_launch", labelZh: "自动重启新会话并重发" }
          ]
        };
      c += 1;
      const f = `req_standalone_${c}`, m = (/* @__PURE__ */ new Date()).toISOString(), g = d.projectContextHeader ? `${d.projectContextHeader}

${d.text}` : d.text;
      u.turns.push({
        requestId: f,
        text: g,
        deliveryMode: d.deliveryMode,
        createdAtIso: m
      }), u.session = {
        ...u.session,
        state: "done",
        lastActivityAtIso: m
      };
      const _ = e.onSendTurn ? await e.onSendTurn({
        session: u.session,
        text: g,
        deliveryMode: d.deliveryMode
      }) : void 0, x = {
        ok: !0,
        requestId: f,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ..._?.replyText !== void 0 ? { replyText: _.replyText } : {}
      };
      return s.set(f, x), x;
    },
    async resolveRuntimeApproval(i) {
      const d = gc.parse(i);
      q(d.environmentId);
      const l = xn(
        d.kind === "decision_gate" ? d.gateId : d.kind === "worker_permission" ? d.dispatchId : d.sessionId
      );
      return l.ok ? {
        ok: !0,
        kind: d.kind,
        messageZh: d.kind === "decision_gate" ? `已记录决策结果：${d.resolution}` : d.kind === "worker_permission" ? d.decision === "approve" ? "已批准本次执行权限" : "已拒绝本次权限请求" : "已提交回复，继续执行"
      } : {
        ok: !1,
        kind: d.kind,
        messageZh: "无效的审批目标标识",
        error: l.messageZh
      };
    },
    async listSkills(i) {
      return [...e.skills ?? vc];
    }
  };
}
const kc = p({
  width: h().int().positive(),
  height: h().int().positive(),
  fps: h().finite().positive().min(We).max(rt),
  sampleRate: h().int().positive().default(48e3),
  colorSpace: v(["rec709", "srgb", "p3"]).default("rec709")
}), Ee = p({
  schemaVersion: O(Te),
  id: a().min(1),
  name: a().min(1),
  revision: B,
  settings: kc,
  tracks: b(vo),
  nodeGraphs: b(Mo),
  luts: b(va),
  generationBatches: b(Ri),
  exportManifests: b(Rr),
  playhead: z,
  selectedClipId: a().min(1).nullable().optional(),
  createdAt: a().min(1),
  updatedAt: a().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: b(Ro).optional(),
  consistencyLocks: b(Eo).optional(),
  voiceProfiles: b(_a).optional(),
  audioMixSpec: Sa.optional(),
  avSyncAnchors: b(Ao).optional(),
  referenceBreakdown: fs.optional(),
  brandReplicationBrief: hs.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: b(Ui).optional(),
  botActions: b(Bi).optional(),
  pendingBotPatches: b(ue).optional(),
  orcaConnection: qi.optional(),
  githubBinding: Yi.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: Bt.optional(),
  conflictSessions: b(Ke).optional(),
  conflictAuditLog: b(jo).optional(),
  conflictSnapshots: b(Ko).optional(),
  rolledBackAuditIds: b(a().min(1)).optional(),
  permissionMode: Qe.optional(),
  budgetGuard: xe.optional(),
  costLedger: b(Wo).optional(),
  stepFingerprintCache: b(Yo).optional(),
  pendingNeedsMeCards: b(oe).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: b(tn).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: xa.optional(),
  cycleSpentUsd: h().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: b(a().min(1)).optional(),
  defaultResponderBotId: a().min(1).nullable().optional(),
  collaborationRoom: Ed.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: a().min(1).nullable().optional()
});
function Sm(e = {}) {
  const { name: t = "未命名工程", fps: o = 30, width: n = 1920, height: r = 1080 } = e, s = (/* @__PURE__ */ new Date()).toISOString(), c = globalThis.crypto?.randomUUID?.(), i = ka("lut_rec709_clean", "Rec709 Clean Identity", 2), d = (l, u, f) => ({
    id: l,
    name: u,
    kind: f,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return Ee.parse({
    schemaVersion: Te,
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
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: No },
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
    playhead: M(0, o),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  });
}
function bm(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", o = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), d = i * 4, l = i * 6, u = i * 5, f = d + l + u, m = ka(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), g = "graph_hero_grade", _ = {
    schemaVersion: Te,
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
              ...No,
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
            sourceRange: U(
              M(0, n),
              M(d, n)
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
            sourceRange: U(
              M(0, n),
              M(l, n)
            ),
            timelineStart: M(d, n),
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
                time: M(d + i * 2, n),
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
              M(u, n)
            ),
            timelineStart: M(d + l, n),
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
            sourceRange: U(
              M(0, n),
              M(l, n)
            ),
            timelineStart: M(d, n),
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
            sourceRange: U(
              M(0, n),
              M(f, n)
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
                time: M(d, n),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: M(d + l, n),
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
              M(f, n)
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
                  M(d, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: U(
                  M(d, n),
                  M(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: U(
                  M(d + l, n),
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
    playhead: M(d, n),
    selectedClipId: "clip_hero",
    createdAt: c,
    updatedAt: c
  };
  return Ee.parse(_);
}
const io = Object.freeze({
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
function we(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => we(i)).join(" + ");
  const o = t.startsWith("clip:") ? t.slice(5) : t, n = io[o] ?? io[o.toLowerCase()];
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
const vm = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", km = [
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
function ma(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((o) => ma(o));
  const t = {};
  for (const [o, n] of Object.entries(e))
    t[o] = ma(n);
  return t;
}
function yc(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : ma(e);
}
function ce(e) {
  return yc(e);
}
class ym {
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
    this._current = ce(t), this._maxDepth = n, this._now = o.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return ce(this._current);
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
    const n = ce(o), r = ce(this._current), s = ce(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: n,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, ce(this._current);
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
    return t ? (this._redoStack.push(t), this._current = ce(t.before), ce(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = ce(t.after), ce(this._current)) : null;
  }
  reset(t) {
    this._current = ce(t), this._undoStack = [], this._redoStack = [];
  }
}
class ta extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, o, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = o, r !== void 0 && (this.trackId = r);
  }
}
function Cc(e, t) {
  const o = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), o.push(i));
  }, s = Nn(e, t.trackId);
  r(s);
  const c = t.clipId ?? H(t.payload.clipId);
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
function Ua(e) {
  return JSON.parse(JSON.stringify(e));
}
function Nn(e, t) {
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
function j(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function H(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function Mn(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, o) => t.timelineStart.value - o.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const o = e.clips[t - 1], n = e.clips[t], r = o.timelineStart.value + o.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = M(r, n.timelineStart.rate));
    }
  }
}
function Ac(e, t, o) {
  const n = t.payload, r = t.clipId ?? H(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = H(n.name);
  c && (s.name = c);
  const i = H(n.activeTakeId) ?? H(n.takeId);
  if (i) {
    const l = s.takes.find((u) => u.id === i);
    if (l) {
      for (const u of s.takes)
        u.id === l.id ? u.status = "active" : u.status === "active" && (u.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = Ua(l.mediaRef);
    }
  }
  const d = n.mediaRef;
  if (d && typeof d == "object") {
    const l = d, u = H(l.uri), f = l.kind;
    if (u && (f === "video" || f === "audio" || f === "image" || f === "generated" || f === "missing")) {
      const m = {
        uri: u,
        kind: f,
        ...H(l.mimeType) ? { mimeType: H(l.mimeType) } : {}
      };
      s.mediaRef = m;
    }
  } else {
    const l = H(n.mediaUri) ?? H(n.uri);
    if (l) {
      const u = n.mediaKind, f = u === "video" || u === "audio" || u === "image" || u === "generated" || u === "missing" ? u : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: f,
        ...H(n.mimeType) ? { mimeType: H(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: o.authorBotId,
    lastBotPatchId: o.patchId
  };
}
function Tc(e, t, o) {
  const n = t.payload, r = t.clipId ?? H(n.clipId), s = r ? e.clips.find((m) => m.id === r) : e.clips[0];
  if (!s)
    return;
  const c = j(n.durationFrames), i = j(n.durationSec) ?? j(n.newDurationSec), d = j(n.sourceStartFrames), l = j(n.sourceStartSec), u = j(n.timelineStartFrames), f = j(n.timelineStartSec);
  if (c !== void 0) {
    const m = Math.max(1, Math.round(c));
    s.sourceRange = U(
      s.sourceRange.startTime,
      M(m, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const m = be(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = U(
      s.sourceRange.startTime,
      M(
        Math.max(1, m.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (d !== void 0) {
    const m = Math.max(0, Math.round(d));
    s.sourceRange = U(
      M(m, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const m = be(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = U(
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
      o
    );
  else if (f !== void 0 && f >= 0) {
    const m = be(f, o);
    s.timelineStart = M(Math.max(0, m.value), o);
  }
  Mn(e);
}
function xc(e, t) {
  const o = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, be(d, o).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const u = le(l.time);
          c.push(Math.max(0, be(u, o).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function Rc(e, t, o, n) {
  const r = e.settings.fps, s = xc(e, o), c = j(o.payload.toleranceSec), i = j(o.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], u = t.clips[d];
      if (o.clipId && u.id !== o.clipId && l.id !== o.clipId)
        continue;
      const f = u.timelineStart.value;
      let m, g = Number.POSITIVE_INFINITY;
      for (const N of s) {
        const T = Math.abs(N - f);
        T < g && T <= i && (g = T, m = N);
      }
      if (m === void 0 || m === f)
        continue;
      const _ = l.timelineStart.value + 1, x = u.timelineStart.value + u.sourceRange.duration.value, k = x - 1, y = Math.max(_, Math.min(k, m));
      if (y < _ || y > k)
        continue;
      const R = y - l.timelineStart.value, I = x - y;
      R >= 1 && I >= 1 && (l.sourceRange = U(
        l.sourceRange.startTime,
        M(R, l.sourceRange.duration.rate)
      ), u.timelineStart = M(y, r), u.sourceRange = U(
        u.sourceRange.startTime,
        M(I, u.sourceRange.duration.rate)
      ));
    }
    Mn(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function Ec(e, t, o) {
  const n = e.settings.fps, r = o.payload, s = t.kind === "subtitle" ? t : e.tracks.find((T) => T.kind === "subtitle") ?? t, c = o.clipId ?? H(r.clipId), i = c ? s.clips.find((T) => T.id === c) : s.clips[0];
  if (!i)
    return;
  const d = H(r.cueId) ?? H(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = H(r.text);
  if (!l)
    return;
  const u = i.timelineStart.value, f = i.sourceRange.duration.value, m = u + f, g = j(r.startFrames) ?? (j(r.startSec) !== void 0 ? be(j(r.startSec), n).value : u), _ = j(r.durationFrames) ?? (j(r.durationSec) !== void 0 ? be(j(r.durationSec), n).value : j(r.endFrames) !== void 0 ? j(r.endFrames) - g : j(r.endSec) !== void 0 ? be(j(r.endSec), n).value - g : Math.min(f, Math.max(1, Math.round(n * 2)))), x = Math.max(
    u,
    Math.min(m - 1, Math.round(g))
  ), k = Math.max(1, m - x), y = Math.max(1, Math.min(k, Math.round(_))), R = H(r.speaker), I = {
    id: d,
    range: U(
      M(x, n),
      M(y, n)
    ),
    text: l,
    ...R ? { speaker: R } : {}
  }, N = i.subtitleCues.findIndex((T) => T.id === d);
  N >= 0 ? i.subtitleCues[N] = I : i.subtitleCues.push(I);
}
function Nc(e, t, o, n) {
  const r = t.payload, s = t.clipId ?? H(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...Ua(r),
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
function Ba(e, t, o = {}) {
  const n = ue.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new ta(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new ta(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const d = Cc(
        e.tracks,
        i
      );
      for (const l of d)
        if (l.locked)
          throw new ta(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = B.parse(e.revision + 1), s = o.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = Ua(e);
  if (n.gradeParams) {
    const i = n.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((u) => u.clips).find((u) => u.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((u) => u.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const u = l.nodes.find((m) => m.kind === "color_grade");
      u && u.kind === "color_grade" && (i.exposure !== void 0 && (u.params.exposure = i.exposure), i.contrast !== void 0 && (u.params.contrast = i.contrast), i.saturation !== void 0 && (u.params.saturation = i.saturation), i.temperature !== void 0 && (u.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (u.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (u.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (u.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (u.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (u.params.lutIntensity = i.lutStrength));
      const f = l.nodes.find((m) => m.kind === "lut_3d");
      f && f.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? f.params.lutId = null : (c.luts.some((m) => m.id === i.lutId) || c.luts.push(ka(i.lutId, i.lutId, 2)), f.params.lutId = i.lutId)), i.lutStrength !== void 0 && (f.params.intensity = i.lutStrength));
    }
  }
  if (n.audioMixParams) {
    const i = n.audioMixParams;
    if (i.targetLufs !== void 0 || i.duckingEnabled !== void 0 || i.duckingAttenuationDb !== void 0) {
      const d = c.tracks.filter((u) => u.kind === "audio").map((u) => u.id), l = c.audioMixSpec ?? {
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
      const d = Nn(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            Ac(d, i, n);
            break;
          case "trim_clip":
            Tc(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            Rc(c, d, i, s);
            break;
          case "upsert_subtitle":
            Ec(c, d, i);
            break;
          case "apply_ae_template":
            Nc(d, i, n, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), c.revision = r, c.updatedAt = s, Ee.parse(c);
}
function qe(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      qe(t);
  else
    for (const t of Object.keys(e))
      qe(e[t]);
  return e;
}
function Mc(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), o = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * o + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return Ho.parse({
    avSyncAndBeatScore: o,
    assetConsistencyScore: n,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function K(e) {
  return JSON.parse(JSON.stringify(e));
}
function Oc(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const o = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return o || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function $c(e) {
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
  const o = [], n = Oc(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const d = $c(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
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
function Pc(e, t) {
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
function wc(e, t) {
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
function Lc(e, t) {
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
function ua(e, t, o, n, r) {
  const s = wc(e, t), c = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, d = [...n?.hardViolations ?? []];
  let l = 76, u = 78, f = 76, m = 80;
  if (t.gradeParams) {
    u += 12;
    const T = t.gradeParams.exposure ?? 0, E = t.gradeParams.saturation ?? 1;
    (Math.abs(T) > 1.5 || E > 1.8) && (u -= 14);
  }
  t.audioMixParams && (f += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (f += 4), t.audioMixParams.duckingEnabled && (f += 4));
  let g = !1, _ = !1;
  for (const T of t.timelineEdits ?? []) {
    const E = T.payload;
    if (E.avDriftFrames !== void 0 && Number(E.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (E.createsGap === !0 || Number(E.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), E.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), E.truePeakDbtp !== void 0 && Number(E.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), T.action === "snap_to_beats" && (g = !0, l += 16), T.action === "trim_clip") {
      const $ = typeof E.durationSec == "number" ? E.durationSec : typeof E.durationFrames == "number" ? E.durationFrames / Math.max(1, e.settings.fps) : void 0;
      $ !== void 0 && $ > 0 ? (_ = !0, l += 10) : $ !== void 0 && $ <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    T.action === "upsert_subtitle" && (m += 10), T.action === "replace_clip" && (u += 6);
  }
  try {
    const E = Ba(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find(($) => $.kind === "video");
    if (E && E.clips.length >= 2) {
      const $ = [...E.clips].sort(
        (C, S) => C.timelineStart.value - S.timelineStart.value
      );
      for (let C = 1; C < $.length; C += 1) {
        const S = $[C - 1].timelineStart.value + $[C - 1].sourceRange.duration.value;
        $[C].timelineStart.value > S + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const x = r?.allowHybridSynergy ?? !0;
  o === "hybrid_merged" && x && d.length === 0 && !c && !i && t.gradeParams && (g || _ || t.audioMixParams) && (l = Math.max(l, 94), u = Math.max(u, 94), f = Math.max(f, 92), m = Math.max(m, 91));
  const k = n?.avSyncAndBeatScore ?? l, y = n?.assetConsistencyScore ?? u, R = n?.broadcastAudioScore ?? f;
  let I = n?.narrativeIntegrityScore ?? m;
  return c && (I = Math.min(I, 52)), i && (I = Math.min(I, 55)), { score: Mc({
    avSyncAndBeatScore: k,
    assetConsistencyScore: y,
    broadcastAudioScore: R,
    narrativeIntegrityScore: I,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function so(e, t, o) {
  const n = ut(e, t), r = ut(e, o);
  if (!Lc(n, r))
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
  ], d = ue.parse({
    patchId: `hybrid_${ie(`${t.patchId}:${o.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${o.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? we(t.authorBotId)} 与 ${o.summaryZh ?? we(o.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? o.targetAnchor
  });
  try {
    return Ba(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function On(e, t, o, n) {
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
function ae(e, t = {}) {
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
        labelZh: `采用 ${l.authorBotIds.map((u) => we(u)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return oe.parse({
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
function Dc(e, t, o = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((T) => ue.parse(T)), s = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = Bt.parse(
    e.autoApprovePolicy ?? sa
  ), i = [];
  let d = !1;
  for (const T of r)
    i.push(...ut(e, T)), T.expectedRevision !== e.revision && (d = !0);
  const l = Pc(i, d), u = [];
  if (r.forEach((T, E) => {
    const $ = E === 0 ? "bot_a" : "bot_b", C = o.scoreHintsByPatchId?.[T.patchId], S = ua(e, T, $, C);
    u.push(
      Pt.parse({
        candidateId: `cand_${T.patchId}`,
        origin: $,
        authorBotIds: [T.authorBotId],
        hasDestructiveDelete: S.hasDestructiveDelete,
        hasNarrativeRewrite: S.hasNarrativeRewrite,
        score: S.score,
        summaryZh: T.summaryZh ?? `${we(T.authorBotId)} 提案`,
        patchPayload: T
      })
    );
  }), r.length >= 2) {
    let T = so(e, r[0], r[1]);
    if (T && r.length > 2)
      for (let E = 2; E < r.length; E += 1) {
        const $ = so(e, T, r[E]);
        $ && (T = $);
      }
    if (T) {
      const E = ua(
        e,
        T,
        "hybrid_merged",
        o.hybridScoreHint
      );
      u.push(
        Pt.parse({
          candidateId: `cand_${T.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map(($) => $.authorBotId))],
          hasDestructiveDelete: E.hasDestructiveDelete,
          hasNarrativeRewrite: E.hasNarrativeRewrite,
          score: E.score,
          summaryZh: T.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: T
        })
      );
    }
  }
  u.sort((T, E) => E.score.weightedTotal !== T.score.weightedTotal ? E.score.weightedTotal - T.score.weightedTotal : T.origin === "hybrid_merged" && E.origin !== "hybrid_merged" ? -1 : E.origin === "hybrid_merged" && T.origin !== "hybrid_merged" ? 1 : T.candidateId.localeCompare(E.candidateId));
  const f = u.every(
    (T) => T.score.weightedTotal < 70 || T.score.hardViolations.length > 0
  ), m = u[0], g = u[1], _ = g ? m.score.weightedTotal - g.score.weightedTotal : m.score.weightedTotal, { rationaleZh: x, failingQcItemsZh: k } = On(
    u,
    f,
    _,
    c
  ), y = o.conflictId ?? `conf_${ie(`${e.id}:${e.revision}:${r.map((T) => T.patchId).join("|")}`).slice(0, 10)}`, R = f ? "all_fail_qc" : _ < c.minLeadMargin ? "escalated_manual" : "open", I = Ke.parse({
    conflictId: y,
    domains: l,
    baseRevision: e.revision,
    status: R,
    touchedKeys: i,
    sourcePatches: r,
    candidates: u,
    recommendedCandidateId: f ? null : m.candidateId,
    leadMargin: _,
    rationaleZh: x,
    ...k ? { failingQcItemsZh: k } : {},
    ...o.cascadingEvents && o.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...o.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), N = ae(I, {
    createdAtIso: s
  });
  return {
    session: I,
    needsMeCard: N,
    elapsedMs: Date.now() - n
  };
}
function Cm(e, t, o, n = {}) {
  const r = ue.parse(o), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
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
  return Dc(e, Array.from(c.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const Fc = p({
  conflictId: a().min(1),
  executionMode: v([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: B,
  actor: a().min(1).optional(),
  chosenCandidateId: a().min(1).optional(),
  arbiterActor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function Uc(e, t) {
  return t.some((o) => e.has(o.clipId));
}
function Am(e, t) {
  const o = Fc.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${o.error.issues.map((L) => L.message).join("；")}`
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
  const c = e.conflictSessions ?? [], i = c.find((L) => L.conflictId === n.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${n.conflictId}」，工程未做任何修改。`
    };
  const d = Ke.safeParse(i);
  if (!d.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突会话结构无效：${d.error.issues.map((L) => L.message).join("；")}`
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
  const u = Bt.safeParse(
    e.autoApprovePolicy ?? sa
  );
  if (s && !u.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: ae(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const f = u.success ? u.data : sa, m = l.candidates.map(
    (L) => {
      const Q = ue.parse(L.patchPayload), Ht = L.origin === "hybrid_merged" && L.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, jt = ua(
        e,
        Q,
        L.origin,
        void 0,
        { allowHybridSynergy: Ht }
      );
      return Pt.parse({
        ...L,
        hasDestructiveDelete: jt.hasDestructiveDelete,
        hasNarrativeRewrite: jt.hasNarrativeRewrite,
        score: jt.score,
        patchPayload: Q
      });
    }
  );
  m.sort((L, Q) => Q.score.weightedTotal !== L.score.weightedTotal ? Q.score.weightedTotal - L.score.weightedTotal : L.origin === "hybrid_merged" && Q.origin !== "hybrid_merged" ? -1 : Q.origin === "hybrid_merged" && L.origin !== "hybrid_merged" ? 1 : L.candidateId.localeCompare(Q.candidateId));
  const g = m.every(
    (L) => L.score.weightedTotal < 70 || L.score.hardViolations.length > 0
  ), _ = m[0], x = m[1], k = x ? _.score.weightedTotal - x.score.weightedTotal : _.score.weightedTotal, { rationaleZh: y, failingQcItemsZh: R } = On(
    m,
    g,
    k,
    f
  ), I = Ke.parse({
    ...l,
    candidates: m,
    recommendedCandidateId: g ? null : _.candidateId,
    leadMargin: k,
    rationaleZh: y,
    ...R ? { failingQcItemsZh: R } : {},
    status: g ? "all_fail_qc" : l.status
  }), N = new Set(l.sourcePatches.map((L) => L.patchId)), T = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((L) => L.clipId) : l.sourcePatches.flatMap(
      (L) => ut(e, L).map((Q) => Q.clipId)
    )
  ), E = (e.pendingBotPatches ?? []).find((L) => {
    if (N.has(L.patchId)) return !1;
    const Q = ut(e, L);
    return Uc(T, Q);
  }), $ = c.find((L) => L.conflictId === l.conflictId || !L.touchedKeys.some(
    (Ht) => T.has(Ht.clipId)
  ) ? !1 : L.status === "open" || L.status === "pending_decision" || L.status === "resolved" && L.baseRevision >= l.baseRevision);
  if (E || $)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: ae(
        { ...I, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let C, S;
  if (s) {
    if (f.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: ae(I, {
          extraWarningZh: "自动合入已关闭（默认保护），需你亲自选择方案。",
          createdAtIso: r
        })
      };
    if (!n.arbiterActor || !f.allowedArbiterBotIds.includes(n.arbiterActor) || n.actor !== void 0 && n.actor !== "human-workbench" && n.actor !== n.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${n.arbiterActor ?? n.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
        needsMeCard: ae(I, {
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
        needsMeCard: ae(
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
        needsMeCard: ae(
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
        needsMeCard: ae(I, {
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
        needsMeCard: ae(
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
        needsMeCard: ae(I, {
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
        needsMeCard: ae(
          { ...I, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (x && k < f.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${k}（低于门槛 +${f.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: ae(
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
        needsMeCard: ae(I, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    C = _, S = `bot_auto:${n.arbiterActor}`;
  } else {
    const L = n.chosenCandidateId ?? I.recommendedCandidateId;
    if (C = m.find(
      (Q) => Q.candidateId === L
    ), !C)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String(L)}」。`
      };
    S = "human_manual";
  }
  if (C.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${C.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const P = `aud_${ie(`${l.conflictId}:${C.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, w = `snap_${ie(`${P}:${e.revision}`).slice(0, 12)}`, D = Ko.parse({
    snapshotId: w,
    conflictId: l.conflictId,
    auditId: P,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: K(e.tracks),
    nodeGraphs: K(e.nodeGraphs),
    luts: K(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: K(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: K(e.voiceProfiles) } : {},
    pendingBotPatches: K(e.pendingBotPatches ?? []),
    rolledBackProposals: K(l.sourcePatches)
  }), F = Ba(
    e,
    {
      ...C.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), se = (F.pendingBotPatches ?? []).filter(
    (L) => !N.has(L.patchId)
  ), te = m.find(
    (L) => L.candidateId !== C.candidateId
  ), ye = te ? `${C.score.weightedTotal} vs ${te.score.weightedTotal} (delta ${C.score.weightedTotal - te.score.weightedTotal >= 0 ? "+" : ""}${C.score.weightedTotal - te.score.weightedTotal})` : `${C.score.weightedTotal}/100`, De = jo.parse({
    auditId: P,
    conflictId: l.conflictId,
    resolvedBy: S,
    conflictingActors: [...new Set(l.sourcePatches.map((L) => L.authorBotId))],
    chosenCandidateId: C.candidateId,
    scoreDeltaSummary: ye,
    rationaleZh: I.rationaleZh,
    preMergeSnapshotId: w,
    resolvedAtIso: r,
    appliedRevision: F.revision,
    policySnapshot: K(f)
  }), It = c.map(
    (L) => L.conflictId === l.conflictId ? Ke.parse({
      ...I,
      status: "resolved",
      resolvedAuditId: P,
      updatedAtIso: r
    }) : L
  ), Je = (F.pendingNeedsMeCards ?? []).filter(
    (L) => L.conflictId !== l.conflictId
  ), et = Ee.parse({
    ...F,
    pendingBotPatches: se,
    conflictSessions: It,
    conflictAuditLog: [...F.conflictAuditLog ?? [], De],
    conflictSnapshots: [...(F.conflictSnapshots ?? []).slice(-19), D],
    pendingNeedsMeCards: Je
  }), Un = qe(
    et.conflictAuditLog[et.conflictAuditLog.length - 1]
  );
  for (const L of et.conflictAuditLog ?? [])
    qe(L);
  for (const L of et.conflictSnapshots ?? [])
    qe(L);
  return {
    ok: !0,
    resolvedBy: S,
    auditRecord: Un,
    chosenCandidate: C,
    project: et
  };
}
const Bc = p({
  auditId: a().min(1),
  expectedRevision: B,
  actor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function Tm(e, t) {
  const o = Date.now(), n = Bc.safeParse(t);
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
  const d = e.conflictAuditLog ?? [], l = d.findIndex((C) => C.auditId === r), u = l >= 0 ? d[l] : void 0;
  if (!u)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const f = new Set(e.rolledBackAuditIds ?? []), m = (e.conflictSessions ?? []).find(
    (C) => C.conflictId === u.conflictId
  );
  if (f.has(r) || m?.resolvedAuditId === r && m.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const g = (e.conflictSnapshots ?? []).find(
    (C) => C.snapshotId === u.preMergeSnapshotId
  );
  if (!g)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${u.preMergeSnapshotId}」。`
    };
  const _ = u.appliedRevision ?? g.baseRevision + 1, x = d.slice(l + 1).some((C) => !f.has(C.auditId));
  if (e.revision !== _ || x)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${_}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const k = B.parse(e.revision + 1), y = /* @__PURE__ */ new Map();
  for (const C of g.pendingBotPatches)
    y.set(C.patchId, {
      ...K(C),
      expectedRevision: k,
      mode: "propose_only"
    });
  for (const C of g.rolledBackProposals)
    y.set(C.patchId, {
      ...K(C),
      expectedRevision: k,
      mode: "propose_only"
    });
  const R = Array.from(y.values()), I = (e.conflictSessions ?? []).map(
    (C) => C.conflictId === u.conflictId ? Ke.parse({
      ...C,
      status: "rolled_back",
      baseRevision: k,
      sourcePatches: C.sourcePatches.map((S) => ({
        ...K(S),
        expectedRevision: k,
        mode: "propose_only"
      })),
      candidates: C.candidates.map((S) => ({
        ...K(S),
        patchPayload: {
          ...K(S.patchPayload),
          expectedRevision: k,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : C
  ), N = I.find(
    (C) => C.conflictId === u.conflictId
  ), T = (e.pendingNeedsMeCards ?? []).filter(
    (C) => C.conflictId !== u.conflictId
  ), E = N ? [
    ...T,
    ae(N, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : T, $ = Ee.parse({
    ...e,
    revision: k,
    updatedAt: i,
    tracks: K(g.tracks),
    nodeGraphs: K(g.nodeGraphs),
    luts: K(g.luts),
    audioMixSpec: g.audioMixSpec ? K(g.audioMixSpec) : void 0,
    voiceProfiles: g.voiceProfiles ? K(g.voiceProfiles) : void 0,
    pendingBotPatches: R,
    conflictSessions: I,
    pendingNeedsMeCards: E,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const C of $.conflictAuditLog ?? [])
    qe(C);
  return {
    ok: !0,
    restoredSnapshotId: g.snapshotId,
    restoredProposalIds: g.rolledBackProposals.map((C) => C.patchId),
    elapsedMs: Date.now() - o,
    project: $
  };
}
function Fe(e, t, o, n) {
  try {
    const r = me(e), s = me(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: o,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function Zc(e) {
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
function Vc(e) {
  const t = [], o = Ee.safeParse(e);
  if (!o.success) {
    for (const k of o.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: k.path.join(".") || "project",
        message: k.message
      });
    return { valid: !1, issues: t };
  }
  const n = (k, y, R, I) => {
    k.has(y) ? t.push({
      code: "DUPLICATE_ID",
      path: R,
      message: `Duplicate ${I} id "${y}"`
    }) : k.add(y);
  }, r = e.settings.fps;
  e.playhead.value < 0 && t.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${e.playhead.value})`
  }), Fe(e.playhead.rate, r, "playhead.rate", t) || t.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${e.playhead.rate}) does not match project.settings.fps (${r})`
  });
  const s = /* @__PURE__ */ new Set();
  e.luts.forEach((k, y) => {
    n(s, k.id, `luts[${y}].id`, "CubeLut3D");
  });
  const c = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((k, y) => {
    n(c, k.id, `nodeGraphs[${y}].id`, "NodeGraph");
    const R = /* @__PURE__ */ new Set();
    let I = !1;
    k.nodes.forEach((E, $) => {
      n(
        R,
        E.id,
        `nodeGraphs[${y}].nodes[${$}].id`,
        "CompositorNode"
      ), E.kind === "output" && (I = !0), E.kind === "lut_3d" && E.params.lutId !== null && (s.has(E.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${y}].nodes[${$}].params.lutId`,
        message: `LUT node "${E.id}" references missing CubeLut3D "${E.params.lutId}"`
      }));
    }), I || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${y}].nodes`,
      message: `NodeGraph "${k.id}" must contain at least one output node`
    });
    const N = /* @__PURE__ */ new Set();
    k.edges.forEach((E, $) => {
      n(
        N,
        E.id,
        `nodeGraphs[${y}].edges[${$}].id`,
        "CompositorEdge"
      ), R.has(E.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${y}].edges[${$}].fromNodeId`,
        message: `Edge "${E.id}" references missing fromNodeId "${E.fromNodeId}"`
      }), R.has(E.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${y}].edges[${$}].toNodeId`,
        message: `Edge "${E.id}" references missing toNodeId "${E.toNodeId}"`
      }), E.fromNodeId === E.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${y}].edges[${$}]`,
        message: `Edge "${E.id}" forms a self-loop on node "${E.fromNodeId}"`
      });
    });
    const T = Zc(k);
    T.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${y}].edges`,
      message: `NodeGraph "${k.id}" contains a cycle involving nodes: ${T.cycleNodeIds.join(", ")}`
    });
  });
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  e.tracks.forEach((k, y) => {
    n(i, k.id, `tracks[${y}].id`, "Track"), k.markers.forEach((I, N) => {
      n(
        u,
        I.id,
        `tracks[${y}].markers[${N}].id`,
        "Marker"
      );
    });
    const R = [];
    if (k.clips.forEach((I, N) => {
      const T = `tracks[${y}].clips[${N}]`;
      if (n(d, I.id, `${T}.id`, "Clip"), I.timelineStart.value < 0 && t.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${T}.timelineStart.value`,
        message: `Clip "${I.id}" has negative timelineStart (${I.timelineStart.value})`
      }), Fe(
        I.timelineStart.rate,
        r,
        `${T}.timelineStart.rate`,
        t
      ) || t.push({
        code: "RATE_MISMATCH",
        path: `${T}.timelineStart.rate`,
        message: `Clip "${I.id}" timelineStart.rate (${I.timelineStart.rate}) does not match project.settings.fps (${r})`
      }), Fe(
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
          const C = U(
            I.timelineStart,
            I.sourceRange.duration
          );
          Rt(C), Rt(I.sourceRange), R.push({
            clipId: I.id,
            index: N,
            range: C
          });
        } catch (C) {
          t.push({
            code: "INVALID_TIME_RANGE",
            path: `${T}.timelineStart`,
            message: C instanceof Error ? C.message : String(C)
          });
        }
      I.nodeGraphId && !c.has(I.nodeGraphId) && t.push({
        code: "MISSING_NODE_GRAPH",
        path: `${T}.nodeGraphId`,
        message: `Clip "${I.id}" references unknown nodeGraphId "${I.nodeGraphId}"`
      });
      const E = [], $ = /* @__PURE__ */ new Set();
      I.takes.forEach((C, S) => {
        const P = `${T}.takes[${S}]`;
        n(l, C.id, `${P}.id`, "TakeCandidate"), $.add(C.id), C.clipId !== I.id && t.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${P}.clipId`,
          message: `Take "${C.id}" has clipId "${C.clipId}" but belongs to clip "${I.id}"`
        }), C.status === "active" && E.push(C.id);
      }), E.length > 1 && t.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${T}.takes`,
        message: `Clip "${I.id}" has multiple active takes: ${E.join(", ")}`
      }), I.activeTakeId ? $.has(I.activeTakeId) ? E.includes(I.activeTakeId) || t.push({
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
      }), I.markers.forEach((C, S) => {
        n(
          u,
          C.id,
          `${T}.markers[${S}].id`,
          "Marker"
        );
      }), I.beatMarkers.forEach((C, S) => {
        const P = `${T}.beatMarkers[${S}]`;
        n(m, C.id, `${P}.id`, "AudioBeatMarker"), Fe(C.time.rate, r, `${P}.time.rate`, t) || t.push({
          code: "RATE_MISMATCH",
          path: `${P}.time.rate`,
          message: `AudioBeatMarker "${C.id}" time.rate (${C.time.rate}) does not match project.settings.fps (${r})`
        });
      }), I.subtitleCues.forEach((C, S) => {
        const P = `${T}.subtitleCues[${S}]`;
        if (n(f, C.id, `${P}.id`, "SubtitleCue"), C.range.startTime.value < 0 && t.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${P}.range.startTime.value`,
          message: `SubtitleCue "${C.id}" has negative start time`
        }), C.range.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${P}.range.duration.value`,
            message: `SubtitleCue "${C.id}" must have positive duration`
          });
        else
          try {
            Rt(C.range);
          } catch (w) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${P}.range`,
              message: w instanceof Error ? w.message : String(w)
            });
          }
        (!Fe(
          C.range.startTime.rate,
          r,
          `${P}.range.startTime.rate`,
          t
        ) || !Fe(
          C.range.duration.rate,
          r,
          `${P}.range.duration.rate`,
          t
        )) && t.push({
          code: "RATE_MISMATCH",
          path: `${P}.range`,
          message: `SubtitleCue "${C.id}" range rate must match project.settings.fps (${r})`
        });
      });
    }), k.kind === "video" || k.kind === "subtitle")
      for (let I = 0; I < R.length; I++)
        for (let N = I + 1; N < R.length; N++) {
          const T = R[I], E = R[N];
          if (T && E)
            try {
              ga(T.range, E.range) && t.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${y}].clips[${E.index}]`,
                message: `Clip "${E.clipId}" overlaps clip "${T.clipId}" on ${k.kind} track "${k.id}"`
              });
            } catch ($) {
              t.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${y}].clips[${E.index}]`,
                message: $ instanceof Error ? $.message : String($)
              });
            }
        }
  });
  const g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((k, y) => {
    n(
      g,
      k.id,
      `generationBatches[${y}].id`,
      "GenerationBatch"
    ), k.variants.forEach((R, I) => {
      n(
        _,
        R.id,
        `generationBatches[${y}].variants[${I}].id`,
        "TakeVariant"
      );
    });
  });
  const x = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((k, y) => {
    n(
      x,
      k.id,
      `exportManifests[${y}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function $n(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function Gc(e, t, o) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(o) && o > 0 ? o : 24;
  return Math.max(1, Math.round(n / r * s));
}
const Ct = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function xm(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), o = Gc(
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
  const n = /* @__PURE__ */ new Map(), r = (m, g) => {
    if (!Number.isFinite(m) || m < 0) return;
    const _ = Math.round(m), x = n.get(_);
    (x === void 0 || Ct[g] < Ct[x]) && n.set(_, g);
  };
  r(e.playheadFrame, "playhead");
  for (const m of e.clipEdgeFrames) r(m, "clip_edge");
  for (const m of e.downbeatFrames) r(m, "downbeat");
  const s = Array.from(n.keys()).sort((m, g) => m - g);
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
    const m = c + i >>> 1;
    s[m] < t ? c = m + 1 : i = m;
  }
  const d = [c - 1, c, c + 1];
  let l = null, u = 1 / 0, f = null;
  for (const m of d) {
    if (m < 0 || m >= s.length) continue;
    const g = s[m], _ = Math.abs(g - t);
    if (_ > o) continue;
    const x = n.get(g);
    (l === null || _ < u || _ === u && f !== null && Ct[x] < Ct[f]) && (l = g, u = _, f = x);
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
    source: f,
    toleranceFrames: o
  };
}
function Rm(e) {
  const t = $n(e.fps), o = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const g = e.currentStartFrame - e.currentSourceInFrame, _ = 0, x = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, k = Math.max(
      _,
      g,
      x
    ), y = Math.max(k, e.currentEndFrame - t);
    let R = n, I = null;
    n < k ? (R = k, k === x && x > _ && x >= g ? I = "neighbor_bound" : k === g && g > 0 ? I = "source_in_bound" : n < 0 ? I = "timeline_zero" : I = "source_in_bound") : n > y && (R = y, I = "min_duration");
    const N = R - e.currentStartFrame, T = Math.max(0, e.currentSourceInFrame + N);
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
    o - e.currentSourceOutFrame
  ), c = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, d = Math.max(
    r,
    Math.min(c, i)
  );
  let l = n, u = null;
  n < r ? (l = r, u = "min_duration") : n > d && (l = d, u = i < c ? "neighbor_bound" : "source_out_bound");
  const f = l - e.currentEndFrame, m = Math.min(
    o,
    Math.max(e.currentSourceInFrame + t, e.currentSourceOutFrame + f)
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
function st(e) {
  return JSON.parse(JSON.stringify(e));
}
function Hc(e, t) {
  const o = me(e), n = me(t);
  return o.num === n.num && o.den === n.den;
}
function W(e, t) {
  return Hc(e.rate, t) ? { value: e.value, rate: t } : ha(e, t, "nearest");
}
function re(e, t) {
  return Math.max(1, W(e.sourceRange.duration, t).value);
}
function je(e, t) {
  return Math.max(0, W(e.sourceRange.startTime, t).value);
}
function Dt(e, t) {
  const o = je(e, t) + re(e, t);
  if (e.mediaRef.availableRange) {
    const r = W(Rt(e.mediaRef.availableRange), t).value;
    return Math.max(o, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(o, Math.round(n)) : o;
}
function jc(e) {
  return e === "take-candidates" ? "take" : e;
}
function Me(e, t) {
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
function Pn(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const o = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return o && o.length > 0 ? `media_${o}` : `media_${e.id}`;
}
function ro(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Ce(e) {
  e.sort((t, o) => t.timelineStart.value !== o.timelineStart.value ? t.timelineStart.value - o.timelineStart.value : t.id.localeCompare(o.id));
}
function At(e, t, o) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = W(n.time, o);
    return {
      ...n,
      time: M(Math.max(0, r.value + t), o)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: U(
      M(
        Math.max(0, W(n.range.startTime, o).value + t),
        o
      ),
      n.range.duration
    )
  })));
}
function wn(e) {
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
    let c = s.timelineStart.value + re(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && o.push({
        trackId: n.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + re(d, t));
    }
  }
  return o;
}
function Ln(e) {
  const t = e.settings.fps, o = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = Pn(s);
        n.has(c) || n.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: ro(s.mediaRef.kind),
          durationFrames: Dt(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          n.has(d) || n.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: ro(i.mediaRef.kind),
            durationFrames: Dt(s, t)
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
function Dn(e, t = {}) {
  const o = e.settings.fps;
  let r = Math.max(1, Math.round(o)) * 15;
  const s = [], c = [], i = [];
  for (const f of e.tracks) {
    const m = [];
    for (const g of f.clips) {
      const _ = Math.max(0, W(g.timelineStart, o).value), x = re(g, o), k = _ + x, y = je(g, o), R = y + x;
      k > r && (r = k), m.push({
        clipId: g.id,
        label: g.name,
        mediaAssetId: Pn(g),
        startFrame: _,
        endFrame: k,
        sourceInFrame: y,
        sourceOutFrame: R
      });
      for (const I of g.subtitleCues) {
        const N = Math.max(0, W(I.range.startTime, o).value), T = Math.max(1, W(I.range.duration, o).value), E = N + T;
        E > r && (r = E), c.push({
          cueId: I.id,
          startFrame: N,
          endFrame: E,
          text: I.text
        });
      }
      if (f.kind === "audio" && g.enabled)
        for (const I of g.beatMarkers) {
          const N = dt(g.timelineStart, I.time, o), T = Math.max(0, W(N, o).value);
          i.push({
            frame: T,
            kind: I.isDownbeat ? "downbeat" : "beat",
            strength: I.strength
          });
        }
    }
    if (f.kind === "audio") {
      for (const g of f.markers)
        if (g.kind === "beat" && g.beat) {
          const _ = Math.max(0, W(g.time, o).value);
          i.push({
            frame: _,
            kind: g.beat.isDownbeat ? "downbeat" : "beat",
            strength: g.beat.strength
          });
        }
    }
    s.push({
      trackId: f.id,
      kind: jc(f.kind),
      name: f.name,
      solo: f.solo,
      mute: f.muted,
      locked: f.locked,
      clips: m
    });
  }
  c.sort(
    (f, m) => f.startFrame !== m.startFrame ? f.startFrame - m.startFrame : f.cueId.localeCompare(m.cueId)
  ), i.sort(
    (f, m) => f.frame !== m.frame ? f.frame - m.frame : f.kind === m.kind ? m.strength - f.strength : f.kind === "downbeat" ? -1 : 1
  );
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = wn(e), u = Ln(e);
  return zr.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: o,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, W(e.playhead, o).value),
    selectedClipIds: d,
    tracks: s,
    subtitles: c,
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
function pa(e, t) {
  for (const o of e) {
    const n = o.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: o, clip: o.clips[n], clipIndex: n };
  }
  return null;
}
function _e(e, t) {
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
function co(e, t, o, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = U(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (ga(c, t))
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: o,
          operationIndex: n,
          messageZh: `片段 ${we(o)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function lo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.tracks)
    for (const n of o.clips) t.add(n.id);
  return t;
}
function mo(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let o = 2;
  for (; t.has(`${e}_part${o}`); )
    o += 1;
  const n = `${e}_part${o}`;
  return t.add(n), n;
}
function Kc(e, t, o, n, r) {
  const s = e.settings.fps, c = $n(s);
  switch (t.op) {
    case "split_clip": {
      const i = Me(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      _e(i, o);
      const d = i.clips.findIndex((E) => E.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const u = W(l.timelineStart, s).value, f = re(l, s), m = u + f, g = t.atFrame - u, _ = m - t.atFrame;
      if (g < c || _ < c)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: o,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const x = lo(e), k = mo(`${l.id}_part2`, x), y = je(l, s), R = {
        ...st(l),
        sourceRange: U(
          M(y, s),
          M(g, s)
        ),
        timelineStart: M(u, s),
        markers: l.markers.filter(
          (E) => W(E.time, s).value < t.atFrame
        )
      }, I = l.takes.map((E) => ({
        ...st(E),
        id: `${E.id}_${k}`,
        clipId: k
      })), N = l.activeTakeId ? `${l.activeTakeId}_${k}` : null, T = {
        ...st(l),
        id: k,
        name: `${l.name} (2)`,
        sourceRange: U(
          M(y + g, s),
          M(_, s)
        ),
        timelineStart: M(t.atFrame, s),
        activeTakeId: N,
        takes: I,
        markers: l.markers.filter(
          (E) => W(E.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, R, T), Ce(i.clips);
      return;
    }
    case "move_clip": {
      const i = pa(e.tracks, t.clipId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const d = Me(
        e.tracks,
        t.targetTrackId
      );
      if (!d)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (_e(i.track, o), d.id !== i.track.id && (_e(d, o), d.kind !== i.track.kind))
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = M(t.newStartFrame, s), u = U(
        l,
        i.clip.sourceRange.duration
      );
      co(
        d,
        u,
        i.clip.id,
        o,
        d.id === i.track.id ? i.clip.id : void 0
      );
      const f = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, At(i.clip, f, s), d.id === i.track.id ? Ce(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), d.clips.push(i.clip), Ce(d.clips));
      return;
    }
    case "trim_clip": {
      const i = pa(e.tracks, t.clipId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      _e(i.track, o);
      const d = i.clip, l = W(d.timelineStart, s).value, u = re(d, s), f = l + u, m = je(d, s), g = m + u, _ = Dt(d, s);
      let x = l, k = f, y = m, R = g;
      if (t.edge === "in") {
        const T = t.newFrame - l;
        x = t.newFrame, y = m + T;
      } else {
        const T = t.newFrame - f;
        k = t.newFrame, R = g + T;
      }
      const I = k - x;
      if (x < 0 || y < 0 || R > _ || I < c)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: o,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const N = U(
        M(x, s),
        M(I, s)
      );
      co(
        i.track,
        N,
        d.id,
        o,
        d.id
      ), d.timelineStart = M(x, s), d.sourceRange = U(
        M(y, s),
        M(I, s)
      ), Ce(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = Me(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      _e(i, o);
      const d = i.clips.findIndex((m) => m.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const u = re(l, s), f = W(l.timelineStart, s).value + u;
      i.clips.splice(d, 1);
      for (const m of i.clips)
        if (m.timelineStart.value >= f) {
          const g = Math.max(0, m.timelineStart.value - u), _ = g - m.timelineStart.value;
          m.timelineStart = M(g, s), At(m, _, s);
        }
      Ce(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = Me(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (_e(i, o), t.durationFrames < c || t.atFrame < 0)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: o,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = n.find(
        (x) => x.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new Z({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: o,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new Z({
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
        let x = 0;
        for (const k of i.clips)
          x = Math.max(
            x,
            k.timelineStart.value + re(k, s)
          );
        l = x;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const x = U(
          M(l, s),
          M(t.durationFrames, s)
        );
        if (i.clips.some(
          (y) => ga(
            U(y.timelineStart, y.sourceRange.duration),
            x
          )
        )) {
          for (const y of i.clips)
            if (y.timelineStart.value + re(y, s) > l) {
              const I = y.timelineStart.value + t.durationFrames;
              y.timelineStart = M(I, s), At(y, t.durationFrames, s);
            }
        }
      }
      const u = lo(e), f = mo(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        u
      ), m = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), g = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), _ = {
        id: f,
        name: d?.label ?? "新增镜头",
        sourceRange: U(
          M(0, s),
          M(t.durationFrames, s)
        ),
        timelineStart: M(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: m,
          availableRange: U(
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
      i.clips.push(_), Ce(i.clips);
      return;
    }
    case "close_gaps": {
      const i = Me(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      _e(i, o), Ce(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const u = re(l, s), f = d - l.timelineStart.value;
        f !== 0 && (l.timelineStart = M(d, s), At(l, f, s)), d += u;
      }
      return;
    }
    case "snap_to_beats": {
      const i = Me(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      _e(i, o);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const m of e.tracks)
        if (m.kind === "audio")
          for (const g of m.clips)
            for (const _ of g.beatMarkers)
              d === "downbeat" && !_.isDownbeat || l.push(
                Math.max(0, W(dt(g.timelineStart, _.time, s), s).value)
              );
      if (l.sort((m, g) => m - g), l.length === 0) return;
      const u = t.clipIds ? new Set(t.clipIds) : null;
      Ce(i.clips);
      const f = Math.max(4, Math.round(0.5 * s));
      for (let m = 0; m < i.clips.length; m += 1) {
        const g = i.clips[m];
        if (u && !u.has(g.id)) continue;
        const _ = g.timelineStart.value, x = re(g, s), k = _ + x;
        let y = null, R = 1 / 0;
        for (const I of l) {
          const N = Math.abs(I - k);
          N <= f && N < R && (R = N, y = I);
        }
        if (y !== null && y !== k) {
          const I = i.clips[m + 1], N = y - _, T = Dt(g, s), E = je(g, s);
          if (N >= c && E + N <= T)
            if (I) {
              const C = I.timelineStart.value + re(I, s) - y, S = y - I.timelineStart.value, P = je(I, s) + S;
              C >= c && P >= 0 && (g.sourceRange = U(
                M(E, s),
                M(N, s)
              ), I.timelineStart = M(y, s), I.sourceRange = U(
                M(P, s),
                M(C, s)
              ));
            } else
              g.sourceRange = U(
                M(E, s),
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
          operationIndex: o,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (_e(i, o), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new Z({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: o,
          messageZh: "字幕起止帧区间无效，整批修改已原子回滚。"
        });
      let d = i.clips[0];
      if (!d) {
        const m = Math.max(t.endFrame, Math.round(s * 15));
        d = {
          id: "clip_sub_01",
          name: "主字幕",
          sourceRange: U(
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
        }, i.clips.push(d);
      }
      const l = t.cueId ?? `cue_${ie(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, u = {
        id: l,
        range: U(
          M(t.startFrame, s),
          M(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, f = d.subtitleCues.findIndex(
        (m) => m.id === l
      );
      f >= 0 ? d.subtitleCues.splice(f, 1, u) : d.subtitleCues.push(u), d.subtitleCues.sort(
        (m, g) => fi(m.range.startTime, g.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = Me(e.tracks, t.trackId);
      if (!i)
        throw new Z({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new Z({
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
function Fn(e, t, o) {
  const n = st(e), r = Ln(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      Kc(
        n,
        t[l],
        l,
        r,
        o
      );
  } catch (l) {
    if (l instanceof Z)
      return l.failure;
    throw l;
  }
  const s = Vc(n), c = wn(n), i = s.issues.filter(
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
function zc(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function Em(e, t) {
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
  const r = qr.safeParse(t);
  if (!r.success) {
    const I = r.error.issues.some(
      (N) => zc(N.path)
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
  const c = Fn(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = ie(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, u = s.operations.filter(
    (I) => I.op === "ripple_delete_clip"
  ), f = u.length > 0;
  let m = null;
  if (f) {
    const I = u.map((T) => {
      const E = pa(e.tracks, T.clipId);
      return E ? E.clip.name : we(T.clipId);
    }), N = Oe[s.role];
    m = oe.parse({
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
  const g = tn.parse({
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
    selfQc: c.selfQc,
    createdAtIso: i
  }), _ = Oe[s.role], x = {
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
  }, k = {
    id: `act_tl_${d}`,
    botId: s.botId,
    role: s.role,
    targetAnchor: s.targetAnchor,
    summaryZh: s.actionBubbleZh,
    timestampIso: i,
    proposalId: l
  }, y = Ee.parse({
    ...st(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((I) => I.botId !== s.botId),
      x
    ],
    botActions: [...e.botActions ?? [], k].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (I) => I.proposalId !== l
      ),
      g
    ],
    ...m ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (I) => I.decisionId !== m.decisionId
        ),
        m
      ]
    } : {},
    updatedAt: i
  }), R = Dn(
    c.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: g,
    appliedToMainTrack: !1,
    requiresNeedsMe: f,
    needsMeCard: m,
    simulatedSnapshot: R,
    project: y,
    elapsedMs: Date.now() - o
  };
}
function Nm(e, t) {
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
  const r = Fn(
    e,
    o.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = Ee.parse({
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
  }), d = Dn(i);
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
const qc = p({
  shotId: a().trim().min(1),
  shotTitle: a().default(""),
  prompt: a().default(""),
  shotSemanticClass: cn.optional(),
  requiresImageToVideo: A().optional(),
  videoIntent: Ea.optional(),
  startImageUrl: a().trim().min(1).optional(),
  endImageUrl: a().trim().min(1).optional(),
  referenceImageUrls: b(a().trim().min(1)).optional(),
  referenceVideoUrls: b(a().trim().min(1)).optional(),
  referenceAudioUrls: b(a().trim().min(1)).optional(),
  durationSec: h().finite().optional(),
  resolution: ad.optional(),
  preferredStrengthTags: b(rn).optional(),
  dispatchMode: on.optional(),
  modelPool: xa.optional(),
  catalog: b(Zt).optional(),
  hasConfiguredFalKey: A().default(!0),
  offlineMode: A().default(!1),
  remainingBudgetUsd: h().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: A().default(!1)
}).strict(), Wc = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), Yc = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], Xc = [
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
], Qc = [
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
], Jc = [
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
function el(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? Yc.some((o) => o.test(t)) ? "brand_endcard" : Xc.some((o) => o.test(t)) ? "infographic_motion" : Qc.some((o) => o.test(t)) ? "title_typography" : Jc.some((o) => o.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function tl(e, t, o) {
  if (o && o.length > 0)
    return o;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function uo(e, t, o, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return o && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function Tt(e) {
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
function Mm(e) {
  const t = qc.parse(e), o = t.modelPool ?? cd, n = el({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (Wc.has(n) && o.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Ne.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Tt(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Ne.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Tt(n)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return Ne.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(o.enabledModelIds);
  if (r.size === 0)
    return Ne.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const s = ld(
    o.customFalEndpoints,
    t.catalog ?? Vt
  ), c = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), i = !!(t.startImageUrl || t.endImageUrl), d = n === "still_reference" ? "image" : "video", l = t.videoIntent ?? (c ? "reference-to-video" : i || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = l === "image-to-video";
  let f = s.filter((D) => !r.has(D.modelId) || D.modality !== d || D.category === "vision" || D.category === "llm" ? !1 : Na(D.modelId) ? d === "video" && Ma(D.modelId) === l : l === "text-to-video" || l === "image-to-video");
  if (u) {
    const D = f.filter((F) => F.supportsImageToVideo);
    D.length > 0 && (f = D);
  }
  if (f.length === 0)
    return Ne.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${d === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const m = f.flatMap((D) => {
    const F = rd(D.modelId, { ...t, catalogEntry: D });
    return F === null ? [] : [{ entry: D, cost: F }];
  }), g = m.length < f.length, _ = g ? "报价未知的 fal 模型已跳过。" : "", x = t.remainingBudgetUsd ?? 1 / 0, k = m.filter(({ cost: D }) => D <= x + 1e-12);
  if (k.length === 0) {
    const D = m.length > 0 ? `当前剩余额度（$${x.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Ne.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...g ? { pricingUnknown: g } : {},
      rationaleZh: `${D}${_}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const y = `${t.shotTitle} ${t.prompt}`, R = tl(
    n,
    y,
    t.preferredStrengthTags
  ), I = k.sort((D, F) => {
    const se = uo(F.entry, R, u, F.cost) - uo(D.entry, R, u, D.cost);
    return se !== 0 ? se : D.entry.modelId.localeCompare(F.entry.modelId);
  }), N = t.dispatchMode ?? o.defaultDispatchMode, T = Math.min(3, Math.max(1, o.maxConcurrentCompareModels)), E = N === "multi_model" ? T : 1, $ = [];
  let C = 0;
  for (const { entry: D, cost: F } of I) {
    if ($.length >= E) break;
    C + F > x + 1e-12 || ($.push(D), C += F);
  }
  const S = Number(C.toFixed(6)), P = $.length >= 2 ? "fal_multi_model_compare" : "fal_single", w = $.map((D) => D.displayName).join("、");
  return Ne.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: P,
    selectedModelIds: $.map((D) => D.modelId),
    estimatedCostUsd: S,
    ...g ? { pricingUnknown: g } : {},
    rationaleZh: (P === "fal_multi_model_compare" ? `识别为「${Tt(n)}」，从用户已勾选模型池中并发选择 ${$.length} 路模型对比（${w}），合计预估 $${S.toFixed(2)}。` : `识别为「${Tt(n)}」，从用户已勾选模型池中按需选用「${w}」，预估 $${S.toFixed(2)}。`) + _
  });
}
const al = 65536;
p({
  text: a().min(1).max(al)
}).strict();
p({
  ok: A(),
  error: a().optional()
}).strict();
export {
  Zc as $,
  Co as A,
  sc as AgentModelOptionSchema,
  me as B,
  Sn as BROADCAST_MENTION_ALIASES,
  hl as C,
  Ic as ClientRoleSpecSchema,
  rm as CreateClientHostedTeamInputSchema,
  dm as CreateClientHostedTeamResultSchema,
  _c as CreatedClientRoleRecordSchema,
  Ia as D,
  vc as DEFAULT_BUILTIN_OVS_SKILLS,
  Ci as E,
  uc as EnsureSessionFailureSchema,
  cc as EnsureSessionInputSchema,
  am as EnsureSessionResultSchema,
  mc as EnsureSessionSuccessSchema,
  Ta as F,
  fl as G,
  ad as H,
  sm as HostSkillDescriptorSchema,
  ko as I,
  ic as InstalledAgentEngineSchema,
  le as J,
  ha as K,
  Tr as L,
  cm as LocalRoleSoulStateSchema,
  Yn as M,
  li as MATH_EXPLAINER_TEMPLATES,
  ii as MATH_EXPLAINER_TEMPLATE_IDS,
  rl as ManimConnectorProbeResultSchema,
  ri as MathExplainerEdgeSchema,
  si as MathExplainerNodeSchema,
  Ze as MathExplainerSceneSchema,
  po as MathExplainerTemplateIdSchema,
  rc as MemberSessionStateSchema,
  dc as MemberSessionSummarySchema,
  um as MutateBotToolsInputSchema,
  pm as MutateBotToolsResultSchema,
  ul as N,
  Te as O,
  nc as OrchestrationHostEnvironmentSchema,
  pn as OvsChatActionSchema,
  pt as P,
  Ee as ProjectDocumentSchema,
  kc as ProjectSettingsSchema,
  So as Q,
  z as R,
  mt as ReasoningEffortLevelSchema,
  lc as RecoverableActionKindSchema,
  Rn as RecoverableActionSchema,
  om as RenameSessionResultSchema,
  gc as ResolveRuntimeApprovalInputSchema,
  im as ResolveRuntimeApprovalResultSchema,
  Ao as S,
  lm as SaveLocalRoleSoulInputSchema,
  mm as SaveLocalRoleSoulResultSchema,
  En as SendTurnDeliveryModeSchema,
  hc as SendTurnFailureSchema,
  pc as SendTurnInputSchema,
  nm as SendTurnResultSchema,
  fc as SendTurnSuccessSchema,
  vi as T,
  ki as U,
  _a as V,
  gl as W,
  Il as X,
  yi as Y,
  ga as Z,
  va as _,
  ee as a,
  Rl as a$,
  hi as a0,
  ll as a1,
  Rr as a2,
  Oe as a3,
  Ln as a4,
  xm as a5,
  we as a6,
  $n as a7,
  Rm as a8,
  sa as a9,
  Xr as aA,
  Zt as aB,
  xe as aC,
  oc as aD,
  ie as aE,
  Gn as aF,
  vo as aG,
  Ga as aH,
  Bl as aI,
  ym as aJ,
  fs as aK,
  hs as aL,
  ba as aM,
  Al as aN,
  Ui as aO,
  Bi as aP,
  qi as aQ,
  Yi as aR,
  Dn as aS,
  Em as aT,
  Nm as aU,
  Qe as aV,
  xa as aW,
  Mm as aX,
  Bt as aY,
  Sr as aZ,
  xl as a_,
  Lt as aa,
  Ot as ab,
  to as ac,
  Zl as ad,
  ht as ae,
  Ul as af,
  wl as ag,
  Ha as ah,
  Ba as ai,
  pl as aj,
  cd as ak,
  ld as al,
  yl as am,
  Cl as an,
  No as ao,
  _l as ap,
  vl as aq,
  ln as ar,
  Ma as as,
  od as at,
  Ml as au,
  Vt as av,
  sd as aw,
  km as ax,
  vm as ay,
  El as az,
  tt as b,
  hr as b0,
  Cm as b1,
  Dc as b2,
  Am as b3,
  Tm as b4,
  xd as b5,
  Gd as b6,
  Hl as b7,
  $d as b8,
  Vl as b9,
  gn as bA,
  Gt as bB,
  eo as bC,
  he as bD,
  ql as bE,
  q as bF,
  Fl as bG,
  il as bH,
  Tl as bI,
  ml as bJ,
  xn as bK,
  $l as ba,
  em as bb,
  Ql as bc,
  Wl as bd,
  tm as be,
  Jl as bf,
  Yl as bg,
  Xl as bh,
  bl as bi,
  Ll as bj,
  Kl as bk,
  ca as bl,
  ue as bm,
  go as bn,
  Ed as bo,
  nl as bp,
  Ji as bq,
  Vn as br,
  oe as bs,
  hn as bt,
  Sl as bu,
  fm as buildOvsContextHeader,
  Dl as bv,
  Xn as bw,
  Pl as bx,
  sl as by,
  zl as bz,
  Ft as c,
  Im as containsPlaintextApiCredential,
  Sm as createBlankStudioProject,
  bm as createInitialProject,
  _m as createStandaloneProvider,
  ei as d,
  ni as detectMathExplainerInjection,
  Qn as e,
  Pd as extractRawMentionHandles,
  yc as f,
  aa as findForbiddenPrototypeKey,
  Ol as formatOvsChatContext,
  Ri as g,
  dl as getMathExplainerTemplate,
  U as h,
  M as i,
  nd as j,
  Nl as k,
  yo as l,
  Sa as m,
  Ro as n,
  Eo as o,
  jl as orcaHistoryFingerprint,
  Kt as p,
  Vd as parseOrcaCreatorTurn,
  fd as parseOvsActionsFromReply,
  xo as q,
  kl as r,
  gm as reconstructRoleSoulMarkdown,
  Gl as routeRoomMessage,
  be as s,
  hm as splitRoleSoulSections,
  Cr as t,
  fi as u,
  Vc as v,
  cl as w,
  Rt as x,
  Ar as y,
  dt as z
};
