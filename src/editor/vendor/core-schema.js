/* Bundled offline from IcestoneTech/video-studio-core@4c908aaddb4ceaee0e81f429979376b7cb7a5569 (@ovs/workbench-ui) */
import { s as a, e as b, o as p, n as f, b as v, a as _, c as Hi, Z as H, r as Z, u as re, d as ge, l as E, t as ji, f as Ce } from "./zod-vendor.js";
const jt = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Ki = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], zi = b(Ki), qi = p({
  enabled: v().default(!1),
  intensity: f().finite().min(0).max(5).default(1.2),
  luminanceThreshold: f().finite().min(0).max(1).default(0.35),
  radius: f().finite().min(0).max(2).default(0.65)
}).strict(), Wi = p({
  enabled: v().default(!1),
  intensity: f().finite().min(0).max(1).default(0.35),
  delayMinSec: f().finite().min(0).max(10).default(0.4),
  delayMaxSec: f().finite().min(0).max(10).default(1.2)
}).strict(), Yi = p({
  enabled: v().default(!1),
  opacity: f().finite().min(0).max(1).default(0.18),
  premultiply: v().default(!0)
}).strict(), Xi = p({
  enabled: v().default(!1),
  focusDistance: f().finite().min(0).max(1).default(0.02),
  focalLength: f().finite().min(1e-3).max(1).default(0.045),
  bokehScale: f().finite().min(0).max(12).default(2.4)
}).strict(), Qi = p({
  enabled: v().default(!1),
  offset: f().finite().min(0).max(1).default(0.32),
  darkness: f().finite().min(0).max(1).default(0.55)
}).strict(), Ji = p({
  enabled: v().default(!1),
  density: f().finite().min(0).max(1).default(0.92),
  decay: f().finite().min(0).max(1).default(0.9),
  weight: f().finite().min(0).max(1).default(0.38),
  exposure: f().finite().min(0).max(2).default(0.55)
}).strict(), oa = p({
  bloom: qi.default({}),
  glitch: Wi.default({}),
  noise: Yi.default({}),
  depthOfField: Xi.default({}),
  vignette: Qi.default({}),
  godRays: Ji.default({})
}).strict(), lu = Object.freeze(
  oa.parse({})
);
function mu(e) {
  return oa.parse(e ?? {});
}
const es = p({
  presetId: zi,
  headline: a().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: a().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: jt.default("#38BDF8"),
  cameraOrbitDeg: f().finite().min(-180).max(180).default(24),
  fov: f().finite().min(20).max(110).default(45),
  fontScale: f().finite().min(0.4).max(3).default(1),
  postprocessing: oa.default({}),
  durationSec: f().finite().min(0.5).max(30).default(3)
}).strict(), ts = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], as = b(
  ts
), os = p({
  label: a().trim().min(1).max(24),
  value: f().finite().min(0).max(1e6)
}).strict(), ns = p({
  title: a().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: a().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: jt.default("#38BDF8"),
  secondaryColor: jt.default("#A78BFA"),
  textColor: jt.default("#F8FAFC"),
  bpm: f().finite().min(40).max(240).default(120),
  beatTimesSec: _(f().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: _(a().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: _(os).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: _(a().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: b(["bar", "line"]).default("bar"),
  durationSec: f().finite().min(0.5).max(30).default(3),
  transparentBg: v().default(!0)
}).strict(), uu = p({
  templateId: as,
  params: ns.default({})
}).strict(), is = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), ss = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function Ea(e, t = "$", o = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || o.has(e))
    return null;
  if (o.add(e), Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      const r = Ea(e[n], `${t}[${n}]`, o);
      if (r) return r;
    }
    return null;
  }
  for (const n of Object.getOwnPropertyNames(e)) {
    if (ss.has(n))
      return `${t}.${n}`;
    const r = e[n], s = Ea(r, `${t}.${n}`, o);
    if (s) return s;
  }
  return null;
}
const rs = Object.freeze([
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
function ds(e) {
  for (const t of rs)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Xe(e, t) {
  return a().trim().min(e).max(t).superRefine((o, n) => {
    const r = ds(o);
    r && n.addIssue({
      code: H.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const xa = a().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), cs = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], sn = b(cs), ls = p({
  id: xa,
  label: Xe(1, 48),
  layer: f().int().min(0).max(5).optional()
}).strict(), ms = p({
  from: xa,
  to: xa,
  label: Xe(0, 32).optional()
}).strict(), us = _(f().finite().min(-1e6).max(1e6)).min(1).max(6), ps = p({
  templateId: sn,
  title: Xe(1, 120).default("公式与架构推导"),
  subtitle: Xe(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: _(Xe(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: _(Xe(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: _(ls).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: _(ms).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: _(us).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: is.default("#38BDF8"),
  durationSec: f().finite().min(0.5).max(30).default(4),
  preferManim: v().optional()
}).strict(), Qe = Hi().superRefine((e, t) => {
  const o = Ea(e);
  o && t.addIssue({
    code: H.custom,
    message: `Forbidden prototype pollution key at ${o}`
  });
}).pipe(ps), pu = p({
  available: v(),
  healthy: v(),
  version: a().max(120).nullable(),
  binaryPath: a().max(512).nullable(),
  reason: a().max(400),
  checkedAt: a().min(1).max(64)
}).strict();
function wt(e) {
  return Object.freeze(Qe.parse(e));
}
const fs = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: wt({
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
    sceneSchema: Qe
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: wt({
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
    sceneSchema: Qe
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: wt({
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
    sceneSchema: Qe
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: wt({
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
    sceneSchema: Qe
  })
]), hs = new Map(
  fs.map((e) => [e.id, e])
);
function fu(e) {
  const t = sn.parse(e), o = hs.get(t);
  if (!o)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return o;
}
const dt = 1e-6, Tt = Number.MAX_SAFE_INTEGER, ee = p({
  value: f().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: f().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(dt, {
    message: `RationalTime.rate must be >= ${dt}`
  }).max(Tt, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), Ie = p({
  startTime: ee,
  duration: ee.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), gs = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function ct(e) {
  return e < 0n ? -e : e;
}
function rn(e, t) {
  let o = ct(e), n = ct(t);
  for (; n !== 0n; ) {
    const r = o % n;
    o = n, n = r;
  }
  return o === 0n ? 1n : o;
}
function Is(e, t) {
  return e === 0n || t === 0n ? 0n : ct(e / rn(e, t) * t);
}
function lt(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const o = t < 0n ? -1n : 1n, n = e * o, r = ct(t), s = rn(n, r);
  return { num: n / s, den: r / s };
}
function ve(e) {
  if (!Number.isFinite(e) || e < dt || e > Tt)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${dt}, ${Tt}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of gs)
    if (Math.abs(e - l.approx) < 1e-6)
      return lt(l.num, l.den);
  const t = e.toString().toLowerCase(), [o = "0", n = "0"] = t.split("e"), r = Number.parseInt(n, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = o.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : lt(i, 10n ** BigInt(-d));
}
function Je(e, t) {
  const o = Number(e);
  if (!Number.isSafeInteger(o))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return o;
}
function Re(e) {
  ee.parse(e);
  const t = ve(e.rate);
  return lt(BigInt(e.value) * t.den, t.num);
}
function $(e, t) {
  return ee.parse({ value: e, rate: t });
}
function B(e, t) {
  return Ie.parse({ startTime: e, duration: t });
}
function Ba(e, t, o) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = e / t, r = e % t;
  if (r === 0n)
    return n;
  if (o === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return o === "floor" ? e < 0n ? n - 1n : n : o === "ceil" ? e > 0n ? n + 1n : n : ct(r) * 2n >= t ? e >= 0n ? n + 1n : n - 1n : n;
}
function Za(e, t, o = "nearest") {
  ee.parse(e);
  const n = ve(t), r = ve(e.rate);
  if (r.num === n.num && r.den === n.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * n.num * r.den, c = n.den * r.num, i = Ba(s, c, o);
  return {
    value: Je(i, "rescaleRationalTime"),
    rate: t
  };
}
function _s(e, t) {
  const o = Re(e), n = Re(t), r = o.num * n.den, s = n.num * o.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function dn(e, t, o, n) {
  ee.parse(e), ee.parse(t);
  const r = ve(e.rate), s = ve(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + o * BigInt(t.value), g = {
      value: Je(u, "combineRationalTimes"),
      rate: e.rate
    };
    return n === void 0 ? g : Za(g, n, "nearest");
  }
  const c = Re(e), i = Re(t), d = lt(
    c.num * i.den + o * i.num * c.den,
    c.den * i.den
  );
  if (n !== void 0) {
    const u = ve(n), g = d.num * u.num, I = d.den * u.den, y = Ba(g, I, "nearest");
    return {
      value: Je(y, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = Is(r.num, s.num), m = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(m) && d.num * l % d.den === 0n) {
    const u = d.num * l / d.den;
    return {
      value: Je(u, "combineRationalTimes(commonRate)"),
      rate: m
    };
  }
  const h = Number(d.den);
  if (Number.isSafeInteger(h) && h > 0)
    return {
      value: Je(d.num, "combineRationalTimes(exactDen)"),
      rate: h
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${d.den.toString()}`
  );
}
function Et(e, t, o) {
  return dn(e, t, 1n, o);
}
function hu(e, t, o) {
  return dn(e, t, -1n, o);
}
function fe(e) {
  const t = Re(e);
  return Number(t.num) / Number(t.den);
}
function Ne(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const o = ve(t), n = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), h = BigInt(i.replace(".", "")) * s;
    return lt(h, m);
  })(), r = Ba(n.num * o.num, n.den * o.den, "nearest");
  return {
    value: Je(r, "secondsToRationalTime"),
    rate: t
  };
}
function Kt(e) {
  return Ie.parse(e), Et(e.startTime, e.duration);
}
function To(e, t) {
  return lt(e.num * t.den + t.num * e.den, e.den * t.den);
}
function Eo(e, t) {
  const o = e.num * t.den, n = t.num * e.den;
  return o < n ? -1 : o > n ? 1 : 0;
}
function Va(e, t) {
  if (Ie.parse(e), Ie.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const o = Re(e.startTime), n = To(o, Re(e.duration)), r = Re(t.startTime), s = To(r, Re(t.duration));
  return Eo(o, s) < 0 && Eo(r, n) < 0;
}
function Dt(e) {
  return e.toString().padStart(2, "0");
}
function gu(e) {
  ee.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), o = e.value < 0, n = ct(BigInt(e.value)), r = n % t, s = n / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${o ? "-" : ""}${Dt(l)}:${Dt(d)}:${Dt(c)}:${Dt(r)}`;
}
const Ss = [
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
], cn = b(Ss), vs = b([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), bs = p({
  smoothness: f().finite().min(0).max(1).optional(),
  strength: f().finite().min(0).max(1).optional(),
  squaresX: f().int().min(2).max(64).optional(),
  squaresY: f().int().min(2).max(64).optional(),
  colorHex: a().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), xo = p({
  id: a().trim().min(1),
  presetId: cn,
  durationSec: f().finite().gt(0).max(30),
  durationFrames: f().int().positive().max(1800).optional(),
  easing: vs.default("easeInOut"),
  params: bs.optional()
}).strict(), Ga = Object.freeze([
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
]), ks = new Map(Ga.map((e) => [e.presetId, e]));
function Iu() {
  return Ga;
}
function _u(e) {
  return ks.get(e) ?? Ga[0];
}
const Pt = b([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), ln = b([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), ys = b([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Cs = b([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), mn = p({
  uri: a().min(1),
  kind: b(["video", "audio", "image", "generated", "missing"]),
  availableRange: Ie.optional(),
  mimeType: a().min(1).optional(),
  metadata: Z(a(), re()).optional()
}), As = p({
  id: a().min(1),
  clipId: a().min(1),
  batchId: a().min(1).optional(),
  variantId: a().min(1).optional(),
  providerId: Pt,
  label: a().min(1),
  status: ys,
  mediaRef: mn,
  prompt: a().optional(),
  seed: f().int().optional(),
  score: f().min(0).max(1).optional(),
  createdAt: a().min(1)
}), un = p({
  id: a().min(1).default("beat_0"),
  time: ee,
  strength: f().finite().min(0).max(1),
  barIndex: f().int().nonnegative().default(0),
  beatIndex: f().int().nonnegative().default(0),
  isDownbeat: v(),
  bpmEstimate: f().finite().positive().optional()
}), Ts = p({
  id: a().min(1),
  range: Ie,
  text: a().min(1),
  speaker: a().min(1).optional(),
  style: p({
    position: b(["bottom", "top", "center"]).default("bottom"),
    color: a().default("#FFFFFF"),
    fontSize: f().positive().default(24)
  }).optional()
}), pn = p({
  id: a().min(1),
  name: a().min(1),
  kind: Cs,
  time: ee,
  duration: ee.optional(),
  color: a().optional(),
  note: a().optional(),
  beat: un.optional()
}), Es = p({
  id: a().min(1),
  name: a().min(1),
  sourceRange: Ie,
  timelineStart: ee,
  mediaRef: mn,
  activeTakeId: a().min(1).nullable().optional(),
  takes: _(As).default([]),
  nodeGraphId: a().min(1).nullable().optional(),
  markers: _(pn).default([]),
  subtitleCues: _(Ts).default([]),
  beatMarkers: _(un).default([]),
  transitionIn: xo.optional(),
  transitionOut: xo.optional(),
  motion3D: es.optional(),
  mathExplainer: Qe.optional(),
  postprocessing: oa.optional(),
  enabled: v().default(!0),
  metadata: Z(a(), re()).optional()
}), Ha = p({
  id: a().min(1),
  name: a().min(1),
  kind: ln,
  clips: _(Es).default([]),
  markers: _(pn).default([]),
  muted: v().default(!1),
  hidden: v().optional(),
  enabled: v().optional(),
  solo: v().default(!1),
  locked: v().default(!1),
  volumeDb: f().finite().min(-120).max(24).optional(),
  metadata: Z(a(), re()).optional()
});
function fn(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function Ro(e) {
  return !e.enabled || e.metadata?.transparentAlpha === !0 || e.metadata?.alphaHudOverlay && typeof e.metadata.alphaHudOverlay == "object" ? !1 : !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function xs(e) {
  const t = typeof e.volumeDb == "number" ? e.volumeDb : typeof e.metadata?.volumeDb == "number" ? e.metadata.volumeDb : void 0;
  return t !== void 0 && Number.isFinite(t) ? t : void 0;
}
function Rs(e) {
  const t = e.filter(fn), o = t.filter((l) => l.kind === "video" && l.clips.some(Ro)), n = o.flatMap((l) => l.clips.filter(Ro)), r = t.filter((l) => l.kind === "audio"), s = r.some((l) => l.solo), c = s ? r.filter((l) => l.solo) : r, i = c.flatMap((l) => l.clips.filter((m) => m.enabled && (m.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(m.mediaRef.uri)))), d = {};
  for (const l of [...o, ...c]) {
    const m = xs(l);
    if (m !== void 0) for (const h of l.clips) d[h.id] = m;
  }
  return { videoTracks: o, video: n, audio: i, all: [...n, ...i], anyAudioSolo: s, clipVolumeDb: d };
}
function Su(e, t, o) {
  const n = e.filter((c) => c.kind === "subtitle" && fn(c)), r = Rs(e).video.reduce((c, i) => Math.max(c, Et(i.timelineStart, i.sourceRange.duration, t).value), 0), s = n.some((c) => c.solo);
  return n.filter((c) => !c.muted && (!s || c.solo)).flatMap((c) => c.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((d) => {
    const { startTime: l, duration: m } = d.range;
    if (!d.text.trim() || m.value <= 0) return [];
    const h = Za(l, t).value, u = Et(l, m, t).value, g = Math.max(0, h), I = Math.min(r, u);
    return I > g ? [{ cue: d, start: g, end: I }] : [];
  })));
}
const Ns = b([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), Ms = b([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Os = p({
  id: a().min(1),
  batchId: a().min(1),
  providerId: Pt,
  modelName: a().min(1),
  status: Ns,
  seed: f().int().optional(),
  costEstimateUsd: f().nonnegative().optional(),
  latencyMs: f().nonnegative().optional(),
  assetUri: a().min(1).optional(),
  thumbnailUri: a().min(1).optional(),
  error: a().optional(),
  createdAt: a().min(1),
  completedAt: a().min(1).optional()
}), vu = p({
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: b(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  fps: f().positive().default(24),
  seed: f().int().optional(),
  referenceImageUri: a().min(1).optional(),
  providerOptions: Z(a(), re()).optional()
}), Ps = p({
  id: a().min(1),
  projectId: a().min(1),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: b(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: f().positive(),
  providers: _(Pt).min(1),
  variants: _(Os).default([]),
  status: Ms,
  createdAt: a().min(1)
});
p({
  maxDurationSeconds: f().positive(),
  supportsImageToVideo: v(),
  supportsNegativePrompt: v(),
  supportsSeed: v(),
  maxConcurrentJobs: f().int().positive()
});
const V = f().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), bu = b([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), hn = b([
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
const $s = b([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), ws = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, ja = p({
  id: a().min(1),
  displayName: a().min(1),
  tier: hn,
  connectorId: a().min(1),
  externalVoiceId: a().min(1),
  referenceSampleUri: a().min(1).optional(),
  language: a().regex(
    ws,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: f().finite().min(0.5).max(2),
  emotion: $s,
  pitchSemitones: f().finite().min(-6).max(6),
  locked: v()
}), Ds = p({
  enabled: v(),
  dialogueTrackIds: _(a().min(1)),
  bgmTrackIds: _(a().min(1)),
  attenuationDb: f().finite().max(0),
  attackMs: f().finite().nonnegative(),
  releaseMs: f().finite().nonnegative(),
  thresholdDb: f().finite().max(0)
}), gn = ge([
  E(48e3),
  E(44100)
]), Ka = p({
  sampleRateHz: gn,
  targetLufs: f().finite(),
  truePeakDbtp: f().finite().max(0),
  loudnessRangeLu: f().finite().positive(),
  ducking: Ds
});
p({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  loudnessRangeLu: f().finite().nonnegative(),
  withinTolerance: v()
});
const Ls = b([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), ku = p({
  word: a().min(1),
  startTime: ee,
  endTime: ee,
  confidence: f().finite().min(0).max(1)
}).superRefine((e, t) => {
  fe(e.endTime) < fe(e.startTime) && t.addIssue({
    code: H.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), Fs = p({
  tier: hn,
  connectorId: a().min(1),
  measuredDriftMs: f().finite().nonnegative().optional()
}), In = p({
  id: a().min(1),
  kind: Ls,
  videoTrackId: a().min(1),
  videoClipId: a().min(1),
  audioTrackId: a().min(1),
  audioClipId: a().min(1),
  videoTime: ee,
  audioTime: ee,
  toleranceMs: f().finite().positive().default(42),
  provenance: Fs.optional()
}), yu = p({
  videoDurationMs: f().finite().nonnegative(),
  audioDurationMs: f().finite().nonnegative(),
  driftMs: f().finite().nonnegative(),
  fps: f().finite().positive(),
  sampleRateHz: gn,
  maxAllowedDriftMs: f().finite().positive(),
  withinOneFrame: v(),
  measuredAt: a().min(1).optional()
}), na = b([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), Us = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], Bs = /^clip:[A-Za-z0-9._:-]+$/, Zs = /^track:[VAST][1-9]\d*$/, $t = ge([
  b(Us),
  a().regex(
    Zs,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  a().regex(
    Bs,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), Vs = b([
  "working",
  "waiting_approval",
  "idle"
]), Gs = p({
  x: f().finite().min(0).max(1),
  y: f().finite().min(0).max(1)
}), Hs = p({
  botId: a().min(1),
  role: na,
  displayNameZh: a().min(1),
  colorHex: a().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: Vs,
  targetAnchor: $t,
  relativeOffset: Gs.optional(),
  actionBubbleZh: a().min(1),
  progressPct: f().finite().min(0).max(100).optional(),
  updatedAtIso: a().min(1),
  ttlMs: f().int().positive().default(8e3)
}), js = p({
  id: a().min(1),
  botId: a().min(1),
  role: na,
  targetAnchor: $t,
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
}), Ks = b([
  "propose_only",
  "human_confirmed_apply"
]), zs = p({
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
}), qs = p({
  targetLufs: ge([E(-14), E(-16)]).optional(),
  duckingEnabled: v().optional(),
  duckingAttenuationDb: f().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: f().finite().min(0.5).max(2).optional()
}), Ws = b([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), Ys = p({
  action: Ws,
  trackId: a().min(1),
  clipId: a().min(1).optional(),
  payload: Z(a(), re())
}), be = p({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mode: Ks,
  expectedRevision: V,
  gradeParams: zs.optional(),
  audioMixParams: qs.optional(),
  timelineEdits: _(Ys).optional(),
  summaryZh: a().min(1).optional(),
  targetAnchor: $t.optional()
}), Xs = b([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Qs = b([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), Js = p({
  hostMode: Qs,
  orcaRuntimeDetected: v(),
  connectedBotNames: _(a()),
  boundProjectPath: a().nullable(),
  liveSyncPhase: Xs,
  lastSyncAtIso: a().min(1).optional(),
  errorMessage: a().optional()
}), Cu = "orca plugin install peterhiroshi-hub/orca-video-studio", _n = b([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), Au = p({
  status: _n,
  orcaAppInstalled: v(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: v(),
  pluginInstalled: v(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1)
}), er = b([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), tr = p({
  status: er,
  repoFullName: a().min(1).optional(),
  branch: a().min(1).optional(),
  lastCommitSha: a().min(1).optional(),
  lastCommitSummary: a().optional(),
  pendingChangeSummary: _(a()).optional(),
  openPrUrl: a().min(1).optional(),
  authGuidanceText: a().optional(),
  managedByBot: v(),
  lastSyncedAtIso: a().min(1).optional()
}), ar = b([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), or = b(["private", "public"]), nr = p({
  action: ar,
  projectFilePath: a().min(1),
  repoFullName: a().min(1).optional(),
  visibility: or.optional(),
  branchName: a().min(1).optional(),
  commitMessage: a().min(1).optional(),
  prTitle: a().min(1).optional(),
  prBody: a().optional(),
  includeExports: v().default(!0)
}).strict(), Tu = [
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
], ir = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Eu(e) {
  const t = e.projectFilePath.trim(), o = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!o)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : ir).map((i, d) => {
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
const Sn = b([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset",
  "3d_model",
  "3d",
  "audio"
]), No = {
  character: "assets/characters",
  product_sku: "assets/products",
  scene: "assets/scenes",
  "3d_model": "assets/3d",
  "3d": "assets/3d",
  audio: "assets/audio",
  brand_palette: "assets/palettes",
  lut_preset: "assets/luts"
};
function xu(e) {
  if (!Object.prototype.hasOwnProperty.call(No, e))
    throw new Error(`Unsupported asset reference kind: "${String(e)}"`);
  return No[e];
}
const za = b([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), sr = /^[0-9a-fA-F]{64}$/, rr = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, qa = p({
  id: a().min(1),
  kind: Sn,
  name: a().min(1),
  description: a(),
  canonicalTraitTokens: _(a().min(1)).default([]),
  referenceUris: _(a().min(1)).default([]),
  contentSha256: a().regex(
    sr,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: _(
    a().regex(
      rr,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: a().min(1).optional(),
  seedAnchor: f().int().optional(),
  framingAnchor: za.optional(),
  metadata: Z(a(), re()).optional()
}), dr = b(["project", "track", "clip"]), cr = b(["strict", "guided"]), vn = p({
  id: a().min(1),
  assetId: a().min(1),
  scope: dr,
  targetId: a().min(1).optional(),
  strength: cr,
  weight: f().finite().min(0).max(1),
  enabled: v()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: H.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
b([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
b(["error", "warning"]);
const Mo = {
  project: 1,
  track: 2,
  clip: 3
}, lr = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function Ye(e, t) {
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
      c[i] = Ye(e[i], t);
    return Object.freeze(c);
  }
  if (e instanceof Map) {
    const c = /* @__PURE__ */ new Map();
    t.set(e, c);
    for (const [i, d] of e.entries())
      c.set(
        Ye(i, t),
        Ye(d, t)
      );
    return Object.freeze(c);
  }
  if (e instanceof Set) {
    const c = /* @__PURE__ */ new Set();
    t.set(e, c);
    for (const i of e.values())
      c.add(Ye(i, t));
    return Object.freeze(c);
  }
  const n = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, n);
  const r = e, s = Object.keys(r);
  for (let c = 0; c < s.length; c += 1) {
    const i = s[c], d = Ye(r[i], t);
    i === "__proto__" ? Object.defineProperty(n, i, {
      value: d,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[i] = d;
  }
  return Object.freeze(n);
}
function fa(e) {
  return Ye(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function mr(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function Ru(e, t, o = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const m of e)
    n.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!mr(m, o))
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
    let u = h[0], g = Mo[u.scope];
    const I = [];
    for (let C = 1; C < h.length; C += 1) {
      const R = h[C], S = Mo[R.scope];
      S > g ? (u = R, g = S, I.length = 0) : S === g && (I.push(u), u = R);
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
    const y = h.filter((C) => C.id !== u.id).map((C) => C.id), A = n.get(m) ?? null;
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
    else if (lr.has(A.kind)) {
      if (A.referenceUris.filter(
        (R) => typeof R == "string" && R.trim().length > 0
      ).length === 0) {
        const R = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: u.strength === "strict" ? "error" : "warning",
          lockId: u.id,
          assetId: m,
          scope: u.scope,
          message: `Asset '${A.id}' (${A.kind}) has no valid referenceUris required by ${u.strength} ConsistencyLock '${u.id}'.`
        });
        R.severity === "error" ? i.push(R) : d.push(R);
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
        lock: fa(u),
        asset: A ? fa(A) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...y])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: fa(o),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const ur = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, pr = b([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), fr = b(["16:9", "9:16", "1:1"]), hr = ge([
  E(-14),
  E(-16)
]), gr = b([
  "auto_progressive",
  "builtin_baseline_only"
]), Ir = p({
  shotIndex: f().int().nonnegative(),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  framing: za,
  cameraMotion: pr,
  visualSummary: a().min(1),
  voiceoverLine: a().optional(),
  onScreenText: a().optional(),
  cutOnBeat: v()
}), _r = p({
  id: a().min(1),
  sourceVideoUri: a().min(1),
  durationSec: f().finite().positive(),
  fps: f().finite().positive().min(dt).max(Tt),
  aspectRatio: fr,
  estimatedBpm: f().finite().positive(),
  dominantPaletteHex: _(
    a().regex(
      ur,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: a().min(1),
  shots: _(Ir)
}), Sr = p({
  breakdownId: a().min(1),
  targetBrandName: a().min(1),
  targetAssetIds: _(a().min(1)),
  targetVoiceProfileId: a().min(1),
  targetLufs: hr,
  executionMode: gr
}), bt = ji([f(), f(), f()]), Wa = p({
  lift: bt.default([0, 0, 0]),
  gamma: bt.default([1, 1, 1]),
  gain: bt.default([1, 1, 1]),
  exposure: f().min(-6).max(6).default(0),
  contrast: f().min(0).max(3).default(1),
  saturation: f().min(0).max(3).default(1),
  temperature: f().min(-100).max(100).default(0),
  tint: f().min(-100).max(100).default(0),
  highlights: f().min(-1).max(1).default(0),
  shadows: f().min(-1).max(1).default(0),
  lutIntensity: f().min(0).max(1).default(1)
}), bn = Wa.parse({}), Ya = p({
  id: a().min(1),
  title: a().min(1),
  size: f().int().min(2).max(65),
  domainMin: bt.default([0, 0, 0]),
  domainMax: bt.default([1, 1, 1]),
  data: _(f().finite())
}).superRefine((e, t) => {
  const o = e.size * e.size * e.size * 3;
  e.data.length !== o && t.addIssue({
    code: H.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${o}), received ${e.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const r = e.domainMin[n], s = e.domainMax[n];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: H.custom,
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
const vr = b([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), br = p({
  x: f().finite(),
  y: f().finite()
}), Ke = p({
  id: a().min(1),
  label: a().min(1),
  position: br,
  enabled: v().default(!0)
}), kr = Ke.extend({
  kind: E("input"),
  params: p({
    sourceSlot: a().min(1).default("primary")
  })
}), yr = Ke.extend({
  kind: E("color_grade"),
  params: Wa
}), Cr = Ke.extend({
  kind: E("lut_3d"),
  params: p({
    lutId: a().min(1).nullable(),
    intensity: f().min(0).max(1).default(1)
  })
}), Ar = Ke.extend({
  kind: E("transform"),
  params: p({
    translateX: f().finite().default(0),
    translateY: f().finite().default(0),
    scaleX: f().finite().default(1),
    scaleY: f().finite().default(1),
    rotationDeg: f().finite().default(0),
    opacity: f().min(0).max(1).default(1)
  })
}), Tr = Ke.extend({
  kind: E("blend"),
  params: p({
    mode: vr.default("normal"),
    opacity: f().min(0).max(1).default(1)
  })
}), Er = Ke.extend({
  kind: E("blur"),
  params: p({
    radius: f().min(0).max(256).default(0),
    direction: b(["both", "horizontal", "vertical"]).default("both")
  })
}), xr = Ke.extend({
  kind: E("output"),
  params: p({
    colorspace: b(["rec709", "srgb", "p3"]).default("rec709")
  })
}), Rr = Ce("kind", [
  kr,
  yr,
  Cr,
  Ar,
  Tr,
  Er,
  xr
]), Nr = p({
  id: a().min(1),
  fromNodeId: a().min(1),
  fromPort: a().min(1).default("out"),
  toNodeId: a().min(1),
  toPort: a().min(1).default("in")
}), kn = p({
  id: a().min(1),
  name: a().min(1),
  nodes: _(Rr),
  edges: _(Nr)
});
function Xa(e, t, o = 2) {
  const n = [], r = Math.max(1, o - 1);
  for (let s = 0; s < o; s++)
    for (let c = 0; c < o; c++)
      for (let i = 0; i < o; i++)
        n.push(i / r, c / r, s / r);
  return Ya.parse({
    id: e,
    title: t,
    size: o,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const Pe = "1.0.0", Ra = "1.0.0", de = "ovs.bridge.v1";
b([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const ke = b(["human-workbench", "orca-plugin"]), Ae = b(["propose_only", "commit"]), yn = p({
  anchorKind: E("committed_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: Ie
}), Cn = p({
  anchorKind: E("committed_range"),
  trackId: a().min(1),
  timelineRange: Ie
}), An = p({
  anchorKind: E("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1)
});
Ce("anchorKind", [
  yn,
  Cn,
  An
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
const Mr = Ce("anchorKind", [
  yn,
  Cn
]), Oo = p({
  bridgeProtocolVersion: E(Ra),
  coreSchemaVersion: E(Pe),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedProjectRevision: V,
  targetAnchor: Mr,
  candidateRef: An,
  reason: a().optional()
}), Qa = b([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Na(e) {
  return e === "mock" ? "comfyui" : e;
}
const Tn = b([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Or = b(["Video", "Audio", "Subtitle"]), Pr = b([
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
const Ja = p({
  anchorKind: E("saved_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: Ie
}), En = p({
  anchorKind: E("saved_range"),
  trackId: a().min(1),
  timelineRange: Ie
}), xn = p({
  anchorKind: E("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1),
  trackId: a().min(1).optional(),
  clipId: a().min(1).optional()
}), $r = Ce("anchorKind", [
  Ja,
  En,
  xn
]), wr = p({
  entityKind: E("saved_clip"),
  clipId: a().min(1),
  trackId: a().min(1),
  name: a().min(1),
  startSec: f().finite().nonnegative(),
  durationSec: f().finite().positive(),
  sourceBatchId: a().min(1).nullable(),
  sourceTakeId: a().min(1).nullable(),
  model: Qa.nullable(),
  modelName: a().min(1).nullable().optional(),
  gradePreset: Tn,
  lutIntensity: f().min(0).max(1)
}), Dr = p({
  id: a().min(1),
  trackId: a().min(1),
  coreTrackId: a().min(1),
  name: a().min(1),
  kind: Or,
  clipIds: _(a().min(1)),
  clips: _(wr)
}), Rn = p({
  entityKind: E("candidate_take"),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1),
  providerId: Pt,
  model: Qa,
  modelName: a().min(1).optional(),
  prompt: a().min(1),
  status: Pr,
  durationSec: f().finite().positive(),
  score: f().min(0).max(1),
  latencyMs: f().nonnegative(),
  seed: f().int(),
  previewSummary: a().min(1),
  promotedClipId: a().min(1).nullable(),
  assetUri: a().min(1).optional()
}), Lr = p({
  batchId: a().min(1),
  prompt: a().min(1),
  status: a().min(1),
  mode: b(["core-linked", "standalone"]),
  createdAt: f().int().nonnegative(),
  models: _(Qa),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  providers: _(Pt),
  takes: _(Rn)
}), Fr = p({
  mode: b(["core-linked", "standalone"]),
  workbenchUrl: a().min(1),
  reachable: v(),
  lastCheckedAt: f().int().nonnegative(),
  note: a()
}), Ur = p({
  schemaVersion: E(de),
  coreSchemaVersion: E(Pe),
  projectId: a().min(1),
  projectEpoch: a().min(1),
  projectName: a().min(1),
  fps: f().finite().positive(),
  revision: V,
  activeGradePreset: Tn,
  bridge: Fr,
  playhead: ee,
  selectionAnchor: $r.nullable(),
  tracks: _(Dr),
  batches: _(Lr),
  activeTakes: Z(a(), a().nullable()),
  updatedAt: f().int().nonnegative()
}), Br = Ce("anchorKind", [
  Ja,
  En
]), Nn = p({
  schemaVersion: E(de),
  operation: b(["studio.promote_take", "ovs_promote_take"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  targetAnchor: Br,
  candidateRef: xn,
  reason: a().optional()
}), Mn = p({
  schemaVersion: E(de).optional(),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1).optional(),
  targetTrackId: a().min(1).optional(),
  expectedRevision: V,
  expectedProjectId: a().min(1).optional(),
  clipName: a().min(1).optional(),
  actor: ke.optional(),
  applyMode: Ae.optional(),
  reason: a().optional()
});
ge([
  Nn,
  Mn
]);
p({
  schemaVersion: E(de),
  operation: b(["studio.update_grade", "ovs_update_grade"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  targetAnchor: Ja,
  graphId: a().min(1),
  nodeId: a().min(1),
  gradeParams: Wa.partial(),
  reason: a().optional()
});
const Zr = p({
  schemaVersion: E(de),
  operation: b(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  assetReference: qa.optional(),
  lock: vn,
  reason: a().optional()
}), Vr = p({
  schemaVersion: E(de),
  operation: b(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  voiceProfile: ja,
  audioMixSpec: Ka.optional(),
  reason: a().optional()
}), Gr = p({
  schemaVersion: E(de),
  operation: b(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  syncAnchor: In,
  reason: a().optional()
});
p({
  schemaVersion: E(de),
  operation: b([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: ke.optional(),
  projectId: a().min(1).optional(),
  capability: a().min(1).optional()
});
const Hr = p({
  schemaVersion: E(de),
  operation: b([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  connectorId: a().min(1).optional(),
  capability: a().min(1),
  toolName: a().min(1).optional(),
  args: Z(a(), re()),
  reason: a().optional()
}), On = p({
  schemaVersion: E(de),
  operation: b(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: V,
  patch: be,
  reason: a().optional()
}).strict(), Pn = p({
  schemaVersion: E(de),
  operation: b(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: ke,
  applyMode: Ae.default("propose_only"),
  projectId: a().min(1),
  expectedRevision: V,
  request: nr,
  reason: a().optional()
}).strict();
ge([
  Zr,
  Vr,
  Gr,
  Hr,
  On,
  Pn
]);
function Po(e, t) {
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
function jr(e) {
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
function $o(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function $n(e) {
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
      const m = d ? $o(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", h = d && d.take.status === "active" ? d.clip.id : null, u = Rn.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Na(i.providerId),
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
      status: $o(s.take.status),
      durationSec: fe(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: o, entries: n };
}
function Kr(e) {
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
function zr(e, t) {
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
function Nu(e) {
  const t = {};
  for (const g of e.tracks)
    if (g.kind !== "take-candidates")
      for (const I of g.clips)
        t[I.id] = I.activeTakeId ?? null;
  const o = Date.parse(e.updatedAt), n = Number.isFinite(o) && o >= 0 ? Math.trunc(o) : 0, { coreToCompanion: r, companionTracks: s } = jr(e), { byBatch: c } = $n(e), i = e.selectedClipId ? e.tracks.flatMap((g) => g.clips).find((g) => g.id === e.selectedClipId) : void 0, { preset: d } = Po(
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
        const C = A.activeTakeId ? A.takes.find((T) => T.id === A.activeTakeId) : void 0, { preset: R, lutIntensity: S } = Po(
          e,
          A.nodeGraphId
        ), N = C ? Na(C.providerId) : null, x = C ? (C.variantId ? l.get(C.variantId) : void 0) ?? C.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: A.id,
          trackId: I,
          name: A.name,
          startSec: fe(A.timelineStart),
          durationSec: fe(A.sourceRange.duration),
          sourceBatchId: C?.batchId ?? null,
          sourceTakeId: A.activeTakeId ?? null,
          model: N,
          modelName: x,
          gradePreset: R,
          lutIntensity: S
        };
      })
    })
  ), h = e.generationBatches.map((g) => {
    const I = Date.parse(g.createdAt), y = Number.isFinite(I) && I >= 0 ? Math.trunc(I) : 0, A = Array.from(
      new Set(g.providers.map(Na))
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
  }), u = Kr(e);
  return Ur.parse({
    schemaVersion: de,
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
    selectionAnchor: zr(u, r),
    tracks: m,
    batches: h,
    activeTakes: t,
    updatedAt: n
  });
}
function wo(e, t) {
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
function Do(e, t, o, n) {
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
function Mu(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const o = e;
  if ("schemaVersion" in o && o.schemaVersion !== void 0 && o.schemaVersion !== de)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const { entries: n } = $n(t);
  if ("targetAnchor" in o || "candidateRef" in o || "operation" in o) {
    const y = o.targetAnchor, A = typeof y == "object" && y !== null ? y.anchorKind : void 0;
    if (A !== "saved_clip" && A !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(A)}"`
      };
    const C = o.candidateRef;
    if (typeof C == "object" && C !== null && C.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(C.anchorKind)}"`
      };
    const R = Nn.safeParse(e);
    if (!R.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: R.error.issues.map((k) => k.message).join("; ")
      };
    const S = R.data;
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
    const N = wo(t, S.targetAnchor.trackId);
    if (!N)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${S.targetAnchor.trackId}" not found`
      };
    if (N.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${N.id}" is a take-candidates track, not saved timeline content`
      };
    let x;
    if (S.targetAnchor.anchorKind === "saved_clip") {
      const k = S.targetAnchor.clipId, F = N.clips.find((O) => O.id === k);
      if (!F)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${k}" not found on track "${N.id}"`
        };
      x = {
        anchorKind: "committed_clip",
        trackId: N.id,
        clipId: F.id,
        timelineRange: S.targetAnchor.timelineRange
      };
    } else
      x = {
        anchorKind: "committed_range",
        trackId: N.id,
        timelineRange: S.targetAnchor.timelineRange
      };
    const T = n.find(
      (k) => k.takeId === S.candidateRef.takeId && k.batchId === S.candidateRef.batchId && k.variantId === S.candidateRef.variantId
    ) ?? n.find(
      (k) => k.takeId === S.candidateRef.takeId && k.batchId === S.candidateRef.batchId
    ) ?? n.find((k) => k.takeId === S.candidateRef.takeId), w = Do(
      T,
      S.candidateRef.batchId,
      S.candidateRef.variantId,
      S.candidateRef.takeId
    );
    return w.ok ? { ok: !0, proposal: Oo.parse({
      bridgeProtocolVersion: Ra,
      coreSchemaVersion: Pe,
      actor: S.actor,
      applyMode: S.applyMode,
      projectId: S.projectId,
      expectedProjectRevision: S.expectedRevision,
      targetAnchor: x,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: S.candidateRef.batchId,
        variantId: w.variantId,
        takeId: S.candidateRef.takeId
      },
      reason: S.reason
    }), committed: !1 } : w;
  }
  const s = Mn.safeParse(e);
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
  const l = wo(t, c.targetTrackId);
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
    (y) => y.takeId === c.takeId && y.batchId === c.batchId && y.variantId === c.variantId
  ) : void 0) ?? n.find((y) => y.takeId === c.takeId && y.batchId === c.batchId) ?? n.find((y) => y.takeId === c.takeId), h = Do(
    m,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!h.ok)
    return h;
  const u = (c.clipName ? l.clips.find((y) => y.name === c.clipName) : void 0) ?? (h.entry.ownerClipId ? l.clips.find((y) => y.id === h.entry.ownerClipId) : void 0) ?? (h.entry.batchTargetClipId ? l.clips.find((y) => y.id === h.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((y) => y.id === t.selectedClipId) : void 0) ?? l.clips[0], g = u ? {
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
          Ne(
            h.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Oo.parse({
    bridgeProtocolVersion: Ra,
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
function qr(e, t, o, n, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== de)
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
function Ou(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const o = t;
  if (o.schemaVersion !== de)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const n = On.safeParse(t);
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
function Pu(e, t) {
  return qr(
    t,
    e,
    Pn,
    "ovs_github_sync_action"
  );
}
const Wr = b([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), Yr = b([
  "manual_only",
  "authorized_bot_auto"
]), Xr = b([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Qr = p({
  trackId: a().min(1),
  clipId: a().min(1),
  paramGroup: Xr
}), wn = p({
  avSyncAndBeatScore: f().finite().min(0).max(100),
  assetConsistencyScore: f().finite().min(0).max(100),
  broadcastAudioScore: f().finite().min(0).max(100),
  narrativeIntegrityScore: f().finite().min(0).max(100),
  weightedTotal: f().finite().min(0).max(100),
  hardViolations: _(a().min(1))
}), Jr = b([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), Jt = p({
  candidateId: a().min(1),
  origin: Jr,
  authorBotIds: _(a().min(1)).min(1),
  hasDestructiveDelete: v(),
  hasNarrativeRewrite: v().optional(),
  score: wn,
  summaryZh: a().min(1),
  patchPayload: be
}), ia = p({
  mode: Yr.default("manual_only"),
  allowedArbiterBotIds: _(a().min(1)).default([]),
  minOutcomeScore: f().finite().min(0).max(100).default(85),
  minLeadMargin: f().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: E(!0).default(!0),
  requireZeroHardViolations: E(!0).default(!0)
}), Ma = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), ed = ge([
  E("human_manual"),
  a().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Dn = p({
  auditId: a().min(1),
  conflictId: a().min(1),
  resolvedBy: ed,
  conflictingActors: _(a().min(1)),
  chosenCandidateId: a().min(1),
  scoreDeltaSummary: a().min(1),
  rationaleZh: a().min(1),
  preMergeSnapshotId: a().min(1),
  resolvedAtIso: a().min(1),
  appliedRevision: V.optional(),
  policySnapshot: ia.optional()
}), Ln = p({
  snapshotId: a().min(1),
  conflictId: a().min(1),
  auditId: a().min(1),
  capturedAtIso: a().min(1),
  baseRevision: V,
  tracks: _(Ha),
  nodeGraphs: _(kn),
  luts: _(Ya),
  audioMixSpec: Ka.optional(),
  voiceProfiles: _(ja).optional(),
  pendingBotPatches: _(be),
  rolledBackProposals: _(be)
}), td = b([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), ad = p({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mergedAtIso: a().min(1),
  reasonCode: E("CASCADING_CONFLICT")
}), it = p({
  conflictId: a().min(1),
  domains: _(Wr).min(1),
  baseRevision: V,
  status: td,
  touchedKeys: _(Qr),
  sourcePatches: _(be).min(1),
  candidates: _(Jt).min(1),
  recommendedCandidateId: a().min(1).nullable(),
  leadMargin: f().finite(),
  rationaleZh: a().min(1),
  failingQcItemsZh: _(a().min(1)).optional(),
  cascadingConflict: v().optional(),
  cascadingEvents: _(ad).optional(),
  createdAtIso: a().min(1),
  updatedAtIso: a().min(1),
  resolvedAuditId: a().min(1).optional()
}), od = new Uint32Array([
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
function ye(e, t) {
  return e >>> t | e << 32 - t;
}
function zt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), o = e.length * 8 >>> 0, n = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(n);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(n - 8, t, !1), s.setUint32(n - 4, o, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, m = 1359893119, h = 2600822924, u = 528734635, g = 1541459225;
  const I = new Uint32Array(64);
  for (let R = 0; R < n; R += 64) {
    for (let O = 0; O < 16; O += 1)
      I[O] = s.getUint32(R + O * 4, !1);
    for (let O = 16; O < 64; O += 1) {
      const G = ye(I[O - 15], 7) ^ ye(I[O - 15], 18) ^ I[O - 15] >>> 3, P = ye(I[O - 2], 17) ^ ye(I[O - 2], 19) ^ I[O - 2] >>> 10;
      I[O] = I[O - 16] + G + I[O - 7] + P >>> 0;
    }
    let S = c, N = i, x = d, T = l, w = m, M = h, k = u, F = g;
    for (let O = 0; O < 64; O += 1) {
      const G = ye(w, 6) ^ ye(w, 11) ^ ye(w, 25), P = w & M ^ ~w & k, D = F + G + P + od[O] + I[O] >>> 0, U = ye(S, 2) ^ ye(S, 13) ^ ye(S, 22), z = S & N ^ S & x ^ N & x, ce = U + z >>> 0;
      F = k, k = M, M = w, w = T + D >>> 0, T = x, x = N, N = S, S = D + ce >>> 0;
    }
    c = c + S >>> 0, i = i + N >>> 0, d = d + x >>> 0, l = l + T >>> 0, m = m + w >>> 0, h = h + M >>> 0, u = u + k >>> 0, g = g + F >>> 0;
  }
  const y = new Uint8Array(32), A = new DataView(y.buffer), C = [c, i, d, l, m, h, u, g];
  for (let R = 0; R < 8; R += 1)
    A.setUint32(R * 4, C[R], !1);
  return y;
}
function Fn(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 1)
    t += e[o].toString(16).padStart(2, "0");
  return t;
}
function pe(e) {
  return Fn(zt(Ee(e)));
}
function nd(e, t) {
  let n = Ee(e);
  n.length > 64 && (n = zt(n));
  const r = new Uint8Array(64);
  r.set(n);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let h = 0; h < 64; h += 1)
    s[h] = r[h] ^ 54, c[h] = r[h] ^ 92;
  const i = Ee(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = zt(d), m = new Uint8Array(64 + l.length);
  return m.set(c, 0), m.set(l, 64), Fn(zt(m));
}
function ea(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (n) => n === void 0 ? "null" : ea(n)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((n) => t[n] !== void 0).sort().map((n) => `${JSON.stringify(n)}:${ea(t[n])}`).join(",")}}`;
}
const $u = 0.5, eo = b([
  "image",
  "video",
  "3d",
  "audio",
  "upscale",
  "relight",
  "segmentation",
  "any"
]), Un = b([
  "live_provider_catalog",
  "local_runtime_introspection",
  "offline_featured_hint"
]), id = b([
  "ok",
  "invalid_key",
  "network_error",
  "missing_key"
]), wu = p({
  ok: v(),
  status: id,
  messageZh: a(),
  checkedAtIso: a().optional()
}).strict(), Bn = p({
  runCostCapUsd: f().finite().nonnegative(),
  projectCostCapUsd: f().finite().nonnegative(),
  projectSpentUsd: f().finite().nonnegative(),
  remainingProjectUsd: f().finite().nonnegative(),
  effectivePerCallCapUsd: f().finite().nonnegative(),
  localOnlyMode: v()
}).strict();
function It(e) {
  return Number.isFinite(e) && e > 0 ? Number(e.toFixed(6)) : 0;
}
function Du(e) {
  const t = It(e.budgetGuard?.runCostCapUsd ?? 1.5), o = It(e.budgetGuard?.projectCostCapUsd ?? 5), n = It(e.projectSpentUsd ?? 0), r = It(Math.max(0, o - n)), s = o <= 0 || t <= 0, c = s ? 0 : It(Math.max(0, Math.min(t, r)));
  return {
    runCostCapUsd: t,
    projectCostCapUsd: o,
    projectSpentUsd: n,
    remainingProjectUsd: r,
    effectivePerCallCapUsd: c,
    localOnlyMode: s
  };
}
function Lu(e, t) {
  return e === null || !Number.isFinite(e) || e < 0 ? t.localOnlyMode ? !1 : null : e <= t.effectivePerCallCapUsd + 1e-12;
}
const sd = p({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  displayName: a().trim().min(1).max(160),
  modality: eo,
  category: a().trim().min(1).max(80).optional(),
  description: a(),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  source: Un,
  fitsRemainingBudget: v().nullable().optional()
}).strict(), Fu = p({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  inputJsonSchema: Z(a(), re()),
  outputJsonSchema: Z(a(), re()).optional(),
  requiredFields: _(a()),
  localFileFields: _(a()),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  pricingUnknown: v(),
  fitsRemainingBudget: v().nullable().optional(),
  budgetSnapshot: Bn.optional()
}).strict(), Uu = p({
  providerId: a().trim().min(1).max(64).optional(),
  q: a().trim().max(256).optional(),
  modality: eo.optional(),
  category: a().trim().max(80).optional(),
  limit: f().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  durationSeconds: f().finite().positive().max(3600).optional()
}).strict(), Bu = p({
  models: _(sd),
  nextCursor: a().nullable(),
  hasMore: v(),
  source: Un,
  notice: a().optional(),
  budgetSnapshot: Bn.optional()
}).strict(), rd = b(["image", "video", "3d_glb", "audio"]), Lo = p({
  kind: rd,
  localPath: a().min(1),
  mimeType: a().min(1),
  sizeBytes: f().int().nonnegative(),
  sha256: a().regex(/^[0-9a-f]{64}$/),
  sourceUrl: a().optional()
}).strict(), dd = p({
  path: a(),
  message: a(),
  hint: a()
}).strict(), Zn = p({
  providerId: a().min(1),
  modelId: a().min(1),
  modality: eo,
  projectId: a().min(1),
  inputSha256: a().regex(/^[0-9a-f]{64}$/),
  unitPriceUsd: f().finite().nonnegative().nullable(),
  pricingUnit: a().nullable(),
  pricingUnknown: v(),
  estimatedCostUsd: f().finite().nonnegative().nullable(),
  recommendedCeilingUsd: f().finite().positive(),
  reasonCode: b(["PRICING_UNKNOWN_CONFIRMATION", "EXTERNAL_PAID_CONFIRMATION"]),
  questionZh: a().min(1),
  contextSummaryZh: a().min(1)
}).strict(), Vn = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), ta = a().trim().min(1).max(128).refine(
  (e) => !Vn.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e) && !e.startsWith(".") && !e.startsWith("-"),
  "Invalid assetId: must not be a reserved prototype key or contain '..', path separators, control characters, or leading '.'/'-'"
), cd = _(ta).max(32), ld = p({
  assetId: ta.optional(),
  kind: Sn,
  name: a().trim().min(1).max(160),
  description: a().max(1e3).optional(),
  canonicalTraitTokens: _(a().trim().min(1).max(120)).max(32).optional(),
  seedAnchor: f().int().optional(),
  framingAnchor: za.optional(),
  replaceExisting: v().optional()
}).strict(), md = p({
  enabled: v().optional(),
  targetTrack: a().trim().min(1).max(160).refine(
    (e) => !Vn.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e),
    "Invalid targetTrack: forbidden prototype key or unsafe characters"
  ).optional(),
  startSec: f().finite().min(0).max(86400).optional(),
  title: a().trim().min(1).max(200).optional(),
  replaceTrack: v().optional()
}).strict(), Zu = p({
  providerId: a().trim().min(1).max(64).default("fal"),
  modelId: a().trim().min(1).max(200),
  input: Z(a(), re()),
  outputDir: a().min(1).max(8192).optional(),
  projectId: a().trim().min(1).max(256).optional(),
  approvalToken: a().trim().min(1).max(512).optional(),
  maxBudgetCeilingUsd: f().finite().positive().max(1e3).optional(),
  dryRunQuoteOnly: v().optional(),
  requirePerCallApproval: v().optional(),
  permissionMode: a().trim().min(1).max(64).optional(),
  assetIds: cd.optional(),
  registerAsAsset: ld.optional(),
  placeOnTrack: md.optional()
}).strict(), ud = p({
  assetIds: _(ta),
  injectedFields: _(
    p({
      field: a().min(1),
      assetId: ta,
      uri: a().min(1)
    }).strict()
  )
}).strict(), Vu = ge([
  p({
    ok: E(!0),
    statusCode: E(200),
    dryRunQuoteOnly: E(!1).optional(),
    providerId: a().min(1),
    modelId: a().min(1),
    cacheHit: v(),
    assets: _(Lo),
    primaryAsset: Lo,
    estimatedCostUsd: f().finite().nonnegative(),
    actualCostUsd: f().finite().nonnegative(),
    requestId: a().optional(),
    outputPayload: Z(a(), re()).optional(),
    registeredAsset: qa.optional(),
    assetInjection: ud.optional(),
    placedClipId: a().min(1).optional(),
    placedTrackId: a().min(1).optional()
  }).strict(),
  p({
    ok: E(!0),
    statusCode: E(200),
    dryRunQuoteOnly: E(!0),
    providerId: a().min(1),
    modelId: a().min(1),
    estimatedCostUsd: f().finite().nonnegative().nullable(),
    pricingUnknown: v(),
    unitPriceUsd: f().finite().nonnegative().nullable(),
    pricingUnit: a().nullable(),
    recommendedCeilingUsd: f().finite().positive(),
    budgetRemainingUsd: f().finite().nonnegative(),
    cacheHit: v()
  }).strict(),
  p({
    ok: E(!1),
    statusCode: E(400),
    code: E("SCHEMA_VALIDATION_FAILED"),
    issues: _(dd),
    hintZh: a(),
    messageZh: a()
  }).strict(),
  p({
    ok: E(!1),
    statusCode: E(402),
    code: E("BUDGET_CAP_EXCEEDED"),
    messageZh: a(),
    estimatedCostUsd: f().finite().nonnegative().nullable().optional(),
    budgetRemainingUsd: f().finite().nonnegative()
  }).strict(),
  p({
    ok: E(!1),
    statusCode: E(402),
    code: E("NEEDS_APPROVAL"),
    messageZh: a(),
    approvalRequest: Zn,
    needsMeCard: Z(a(), re())
  }).strict(),
  p({
    ok: E(!1),
    statusCode: ge([
      E(400),
      E(403),
      E(404),
      E(422),
      E(500),
      E(502)
    ]),
    code: a(),
    messageZh: a(),
    missingAssetIds: _(a()).optional(),
    hintZh: a().optional()
  }).strict()
]), ha = Object.freeze({
  SEARCH_PROVIDER_MODELS: "ovs_search_provider_models",
  GET_PROVIDER_MODEL_SCHEMA: "ovs_get_provider_model_schema",
  INVOKE_PROVIDER_MODEL: "ovs_invoke_provider_model"
}), Gu = Object.freeze([
  Object.freeze({
    name: ha.SEARCH_PROVIDER_MODELS,
    description: "Dynamically searches live AI media provider catalogs (fal.ai full open catalog, local ComfyUI /object_info nodes, or offline featured hints) by keyword/modality without static allowlist blocking.",
    readOnly: !0
  }),
  Object.freeze({
    name: ha.GET_PROVIDER_MODEL_SCHEMA,
    description: "ALWAYS call this ($0.00, 15m cached) BEFORE invoking any unfamiliar modelId to inspect its live OpenAPI 3.0 / node inputJsonSchema, requiredFields, localFileFields, and real-time unit pricing.",
    readOnly: !0
  }),
  Object.freeze({
    name: ha.INVOKE_PROVIDER_MODEL,
    description: "Invokes a media provider model after $0.00 JSON Schema preflight, budget cap check, SHA-256 cache reuse, and bound single-use approvalToken verification (supports dryRunQuoteOnly: true).",
    readOnly: !1
  })
]), ut = b([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), pd = b([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), fd = b([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), hd = b([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), gd = p({
  optionId: a().min(1),
  labelZh: a().min(1),
  recommended: v().optional(),
  actionType: hd,
  payload: Z(a(), re()).optional()
}), me = p({
  decisionId: a().min(1),
  triggerKind: fd,
  pausedNodeId: a().min(1),
  contextSummaryZh: a().min(1),
  questionZh: a().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: _(gd).min(1),
  allowFreeformReply: v(),
  orcaNativeNeedsYouSync: v(),
  planId: a().min(1).optional(),
  conflictId: a().min(1).optional(),
  providerBudgetRequest: Zn.optional(),
  createdAtIso: a().min(1).optional()
}), Id = b(["daily", "weekly", "monthly"]), _d = p({
  runCostCapUsd: f().finite().min(0).max(100).default(1.5),
  projectCostCapUsd: f().finite().min(0).max(1e5).default(5),
  cycleCostCapUsd: f().finite().min(0).max(1e5).default(20),
  cyclePeriod: Id.default("monthly"),
  maxRetriesPerStep: f().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: E(!0).default(!0),
  requirePerCallApproval: v().optional()
}).strict(), $e = _d.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: H.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: H.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), pt = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
});
function Sd(e) {
  return e.projectCostCapUsd <= 0 || e.runCostCapUsd <= 0;
}
const vd = b([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Oe = p({
  stepId: a().min(1),
  labelZh: a().min(1),
  targetClipIds: _(a().min(1)),
  routeTier: pd,
  providerId: a().min(1),
  cacheHit: v(),
  inputFingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: f().finite().min(0),
  estimatedDurationSec: f().finite().min(0),
  reversible: v(),
  enabledByUser: v(),
  priceUnknown: v().optional(),
  offlineUnavailable: v().optional(),
  unitPriceLabelZh: a().min(1).optional(),
  assetLockIds: _(a().min(1)).optional(),
  seedAnchor: f().int().optional()
}), kt = p({
  planId: a().min(1),
  projectPath: a().min(1),
  baseRevision: V,
  permissionMode: ut,
  steps: _(Oe),
  totalEstimatedCostUsd: f().finite().min(0),
  savedByCacheAndLocalUsd: f().finite().min(0),
  projectSpentSoFarUsd: f().finite().min(0),
  requiresManualApproval: v(),
  pauseReason: vd.optional()
}), Gn = b([
  "human_manual",
  "auto_within_budget_cap"
]), Hn = p({
  entryId: a().min(1),
  planId: a().min(1),
  stepId: a().min(1),
  providerId: a().min(1),
  estimatedCostUsd: f().finite().min(0),
  actualCostUsd: f().finite().min(0).nullable(),
  approvedBy: Gn,
  createdAtIso: a().min(1)
}), jn = p({
  stepId: a().min(1),
  targetClipIds: _(a().min(1)),
  fingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: a().min(1),
  outputUri: a().min(1),
  assetLockIds: _(a().min(1)),
  seedAnchor: f().int().nullable(),
  savedBaselineCostUsd: f().finite().min(0),
  cachedAtIso: a().min(1)
}), Kn = p({
  tokenId: a().min(1),
  planId: a().min(1),
  projectId: a().min(1),
  baseRevision: V,
  approvedStepIds: _(a().min(1)),
  approvedStepLimits: Z(a().min(1), f().finite().min(0)),
  maxApprovedCostUsd: f().finite().min(0),
  approvedBy: Gn,
  issuedAtIso: a().min(1),
  expiresAt: a().min(1),
  signature: a().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), bd = 900 * 1e3, kd = 5e3, yd = 1e-12;
function Cd() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (o) => o.toString(16).padStart(2, "0")).join("");
  }
  return pe(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const Ad = Cd();
let Fo = 0;
const et = /* @__PURE__ */ new Map();
function zn(e) {
  return nd(
    Ad,
    ea(e)
  );
}
function Td(e) {
  if (et.size >= kd) {
    const t = et.keys().next().value;
    t !== void 0 && et.delete(t);
  }
  et.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function Ed(e, t) {
  if (!e) return;
  const o = et.get(e);
  if (o)
    for (const [n, r] of o.activeRetryLeases.entries())
      r === t && o.activeRetryLeases.delete(n);
}
function Oa(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      Oa(t);
  else
    for (const t of Object.keys(e))
      Oa(e[t]);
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
function q(e, t = "usd") {
  const o = Ve(e, t);
  return Number(o.toFixed(6));
}
function ue(e, t) {
  return !Ze(e) || !Ze(t) ? !0 : e > t + yd;
}
function xd(e) {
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
  return pe(ea(n));
}
function xt(e) {
  const t = Ve(e, "usd");
  return Math.round(t * 100) / 100;
}
function Rt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const o of e) {
    const n = o.actualCostUsd ?? o.estimatedCostUsd;
    t += Ve(n, `costLedger[${o.entryId}]`);
  }
  return q(t, "projectSpentUsd");
}
const Rd = b([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), qn = p({
  stepId: a().min(1),
  kind: Rd,
  labelZh: a().min(1),
  targetClipIds: _(a().min(1)).default([]),
  prompt: a().default(""),
  assetLockIds: _(a().min(1)).default([]),
  seedAnchor: f().int().nullable().optional(),
  clipDurationSec: f().finite().min(0).default(5),
  upstreamAudioHash: a().optional(),
  params: Z(a(), re()).optional(),
  externalProviderId: a().min(1).optional(),
  externalUnitPriceUsd: f().finite().min(0).nullable().optional(),
  externalHealthy: v().optional(),
  baselinePaidCostUsd: f().finite().min(0).optional(),
  estimatedDurationSec: f().finite().min(0).optional(),
  reversible: v().optional(),
  enabledByUser: v().optional()
}), Nd = p({
  planId: a().min(1).optional(),
  projectPath: a().min(1).default("project.ovs.json"),
  steps: _(qn).min(1),
  offlineMode: v().optional(),
  permissionMode: ut.optional(),
  budgetGuard: $e.optional(),
  pausedNodeId: a().min(1).optional(),
  orcaNativeNeedsYouSync: v().optional(),
  timestampIso: a().min(1).optional()
}), Md = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function qt(e, t = {}) {
  const o = t.budgetGuard ?? pt, n = t.pausedNodeId ?? e.steps.find((g) => g.routeTier === "external_paid_hero" || !g.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((g) => g.priceUnknown), s = e.steps.some((g) => g.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return me.parse({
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
    const g = xt(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), I = xt(
      Math.max(o.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return me.parse({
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
  return me.parse({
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
function Od(e, t) {
  const o = Date.now(), n = Nd.parse(t), r = n.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = $e.parse(
    n.budgetGuard ?? e.budgetGuard ?? pt
  ), c = Rt(e.costLedger), i = q(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const k of d)
    l.set(k.fingerprintSha256, k);
  const m = Date.now(), h = [];
  let u = 0, g = 0;
  for (const k of n.steps) {
    const F = xd({
      normalizedPrompt: k.prompt,
      assetLockIds: k.assetLockIds,
      seedAnchor: k.seedAnchor ?? null,
      clipDurationSec: k.clipDurationSec,
      upstreamAudioHash: k.upstreamAudioHash,
      params: k.params
    }), O = l.get(F), G = k.reversible ?? k.kind !== "destructive_edit", P = k.enabledByUser ?? !0, D = k.estimatedDurationSec ?? Math.max(1, k.clipDurationSec * 0.6);
    if (O && k.kind !== "destructive_edit") {
      const Y = O.savedBaselineCostUsd > 0 ? O.savedBaselineCostUsd : k.baselinePaidCostUsd ?? k.externalUnitPriceUsd ?? 0.35;
      g += Y, h.push(
        Oe.parse({
          stepId: k.stepId,
          labelZh: k.labelZh,
          targetClipIds: k.targetClipIds.length > 0 ? k.targetClipIds : O.targetClipIds,
          routeTier: "cached_reuse",
          providerId: O.providerId,
          cacheHit: !0,
          inputFingerprintSha256: F,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: P,
          assetLockIds: k.assetLockIds.length > 0 ? k.assetLockIds : O.assetLockIds,
          ...k.seedAnchor !== void 0 && k.seedAnchor !== null ? { seedAnchor: k.seedAnchor } : O.seedAnchor !== null ? { seedAnchor: O.seedAnchor } : {}
        })
      );
      continue;
    }
    if (Md.has(k.kind)) {
      const Y = k.baselinePaidCostUsd ?? 0.15;
      g += Y, h.push(
        Oe.parse({
          stepId: k.stepId,
          labelZh: k.labelZh,
          targetClipIds: k.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: F,
          estimatedCostUsd: 0,
          estimatedDurationSec: D,
          reversible: G,
          enabledByUser: P,
          ...k.assetLockIds.length > 0 ? { assetLockIds: k.assetLockIds } : {},
          ...k.seedAnchor !== void 0 && k.seedAnchor !== null ? { seedAnchor: k.seedAnchor } : {}
        })
      );
      continue;
    }
    if (k.kind === "destructive_edit") {
      h.push(
        Oe.parse({
          stepId: k.stepId,
          labelZh: k.labelZh,
          targetClipIds: k.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: F,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: P
        })
      );
      continue;
    }
    const U = k.externalProviderId ?? "mcp.external.hero-video", z = !!n.offlineMode || k.externalHealthy === !1, ce = !z && (k.externalUnitPriceUsd === void 0 || k.externalUnitPriceUsd === null), te = z || ce ? 0 : q(k.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    P && !z && (u = q(
      u + te,
      "totalEstimatedCostUsd"
    )), h.push(
      Oe.parse({
        stepId: k.stepId,
        labelZh: k.labelZh,
        targetClipIds: k.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: U,
        cacheHit: !1,
        inputFingerprintSha256: F,
        estimatedCostUsd: te,
        estimatedDurationSec: D,
        reversible: G,
        enabledByUser: P,
        ...ce ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...z ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...k.assetLockIds.length > 0 ? { assetLockIds: k.assetLockIds } : {},
        ...k.seedAnchor !== void 0 && k.seedAnchor !== null ? { seedAnchor: k.seedAnchor } : {}
      })
    );
  }
  const I = Date.now() - m;
  u = q(
    u,
    "totalEstimatedCostUsd"
  ), g = xt(g);
  const y = h.some((k) => k.enabledByUser && !k.reversible), A = h.some(
    (k) => k.enabledByUser && !!k.priceUnknown
  ), C = h.some(
    (k) => k.enabledByUser && !!k.offlineUnavailable
  ), R = h.some(
    (k) => k.enabledByUser && k.routeTier === "external_paid_hero"
  ), S = ue(u, s.runCostCapUsd) || ue(
    c + u,
    s.projectCostCapUsd
  ) || ue(
    i + u,
    s.cycleCostCapUsd
  );
  let N = !1, x;
  y ? (N = !0, x = "DESTRUCTIVE_STEP") : S ? (N = !0, x = "BUDGET_CAP_EXCEEDED") : A || C ? (N = !0, x = "ASK_MODE_DEFAULT") : !R && u === 0 ? (N = !1, x = void 0) : r === "ask_before_generating" ? (N = !0, x = "ASK_MODE_DEFAULT") : (N = !1, x = void 0);
  const T = n.planId ?? `plan_${pe(`${e.id}:${e.revision}:${h.map((k) => k.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, w = kt.parse({
    planId: T,
    projectPath: n.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: h,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: g,
    projectSpentSoFarUsd: c,
    requiresManualApproval: N,
    ...x ? { pauseReason: x } : {}
  }), M = N ? qt(w, {
    pausedNodeId: n.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: n.orcaNativeNeedsYouSync,
    createdAtIso: n.timestampIso
  }) : null;
  return {
    proposal: w,
    needsMeCard: M,
    elapsedMs: Date.now() - o,
    fingerprintDiffMs: I
  };
}
const Pd = p({
  plan: kt,
  action: b(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: Z(
    a().min(1),
    p({
      enabledByUser: v().optional(),
      downgradeToLocal: v().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: f().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: f().finite().min(0.1).max(1e5).optional(),
  replanSteps: _(qn).optional(),
  tokenTtlMs: f().int().min(1).max(36e5).optional(),
  timestampIso: a().min(1).optional()
});
function Hu(e, t) {
  const o = Pd.parse(t), n = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (o.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== o.plan.baseRevision) {
    let k, F;
    if (o.replanSteps && o.replanSteps.length > 0) {
      const O = Od(e, {
        projectPath: o.plan.projectPath,
        steps: o.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: n
      });
      k = O.proposal, F = O.needsMeCard ?? qt(k, { createdAtIso: n });
    } else
      k = kt.parse({
        ...o.plan,
        planId: `${o.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: Rt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), F = qt(k, {
        createdAtIso: n
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${o.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: k,
      needsMeCard: F
    };
  }
  const r = $e.parse(
    e.budgetGuard ?? pt
  );
  let s;
  if (o.action === "raise_cap") {
    const k = o.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, o.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, F = o.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      k,
      Math.ceil((o.plan.projectSpentSoFarUsd + k) * 100) / 100
    ), O = o.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      F,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, o.plan.projectSpentSoFarUsd) + k) * 100
      ) / 100
    );
    s = $e.parse({
      ...r,
      runCostCapUsd: k,
      projectCostCapUsd: F,
      cycleCostCapUsd: O,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = o.plan.steps.map((k) => {
    const F = o.stepOverrides?.[k.stepId], O = o.action === "downgrade_local" || !!F?.downgradeToLocal, G = F?.enabledByUser ?? k.enabledByUser, P = Ve(
      k.estimatedCostUsd,
      `step[${k.stepId}].estimatedCostUsd`
    );
    return O && k.routeTier === "external_paid_hero" ? (d += P, Oe.parse({
      ...k,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: G
    })) : (G && k.routeTier === "external_paid_hero" && (i = q(i + P, "totalCost")), Oe.parse({
      ...k,
      estimatedCostUsd: q(P, "stepEstimated"),
      enabledByUser: G
    }));
  });
  if (l.some((k) => k.enabledByUser && k.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = Rt(e.costLedger), h = q(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = q(
    m + i,
    "projectedTotal"
  ), g = q(
    h + i,
    "projectedCycleTotal"
  );
  if (ue(i, c.runCostCapUsd) || ue(u, c.projectCostCapUsd) || ue(g, c.cycleCostCapUsd)) {
    const k = kt.parse({
      ...o.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: xt(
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
      needsMeCard: qt(k, {
        budgetGuard: c,
        createdAtIso: n
      })
    };
  }
  const I = kt.parse({
    ...o.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: xt(
      o.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), y = I.steps.filter((k) => k.enabledByUser), A = y.map((k) => k.stepId), C = {};
  for (const k of y)
    C[k.stepId] = k.routeTier === "external_paid_hero" ? k.estimatedCostUsd : 0;
  Fo += 1;
  const R = Number.isFinite(Date.parse(n)) ? Date.parse(n) : Date.now(), S = o.tokenTtlMs ?? bd, N = new Date(R + S).toISOString(), T = {
    tokenId: `apv_${pe(`${e.id}:${I.planId}:${I.baseRevision}:${A.join(",")}:${n}:${Fo}`).slice(0, 16)}`,
    planId: I.planId,
    projectId: e.id,
    baseRevision: I.baseRevision,
    approvedStepIds: A,
    approvedStepLimits: C,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: n,
    expiresAt: N
  }, w = zn(T), M = Oa(
    Kn.parse({
      ...T,
      signature: w
    })
  );
  return Td(M), {
    ok: !0,
    approvedPlan: I,
    approvalToken: M,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function Lt(e, t, o, n) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${o}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: me.parse({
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
function $d(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const o = Kn.safeParse(e);
  if (!o.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const n = o.data, r = et.get(n.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = n, i = zn(c);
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
    const h = r.activeRetryLeases.get(t.stepId);
    if (!t.retryLeaseId || h !== t.retryLeaseId)
      return {
        valid: !1,
        reasonZh: "审批令牌已被消费使用，禁止重放（ANTI_REPLAY）"
      };
  }
  return { valid: !0, record: r };
}
function wd(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), o = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", n = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = $e.safeParse(e.budgetGuard);
  if (!r.success)
    return Lt(
      o,
      n,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = Oe.safeParse(e.step);
  if (!c.success)
    return Lt(
      o,
      n,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!Ze(e.runSpentSoFarUsd) || !Ze(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Ze(e.cycleSpentSoFarUsd))
    return Lt(
      o,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return Lt(
      o,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const d = ut.safeParse(
    e.permissionMode
  ), l = d.success ? d.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const m = $d(e.approvalToken, {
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
      needsMeCard: me.parse({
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
      needsMeCard: me.parse({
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
      needsMeCard: me.parse({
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
  const h = e.runSpentSoFarUsd + i.estimatedCostUsd, u = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, I = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (ue(h, s.runCostCapUsd) || ue(u, s.projectCostCapUsd) || ue(I, s.cycleCostCapUsd)) {
    const y = Math.ceil(
      Math.max(s.runCostCapUsd + 1, h + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${h.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${I.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: me.parse({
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
async function ju(e, t, o) {
  const n = o.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = $e.parse(
    e.budgetGuard ?? pt
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = Rt(e.costLedger), i = q(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], m = [], h = [];
  let u = 0;
  const g = `lease_${pe(`${e.id}:${t.planId}:${n()}:${Math.random()}`).slice(0, 12)}`;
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
        const A = wd({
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
          approvalToken: o.approvalToken,
          nowIso: n(),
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
            newCacheEntries: h,
            nextPermissionMode: s,
            needsMeCard: A.needsMeCard,
            totalRunSpentUsd: q(u, "totalRunSpentUsd")
          };
        const C = await o.executeStep(I, y);
        if (C.ok) {
          const R = n(), S = C.actualCostUsd !== void 0 ? C.actualCostUsd : I.routeTier === "external_paid_hero" ? I.estimatedCostUsd : 0;
          if (!Ze(S))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${I.labelZh}」外部服务返回异常费用（${String(S)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: h,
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
                createdAtIso: R
              }),
              totalRunSpentUsd: q(u, "totalRunSpentUsd")
            };
          const N = I.routeTier === "external_paid_hero" ? q(S, "actualCostUsd") : 0, x = q(
            u + N,
            "runSpentUsd"
          ), T = q(
            c + x,
            "projectSpentUsd"
          );
          m.push(
            Hn.parse({
              entryId: `led_${pe(`${t.planId}:${I.stepId}:${R}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: I.stepId,
              providerId: I.providerId,
              estimatedCostUsd: I.estimatedCostUsd,
              actualCostUsd: N,
              approvedBy: A.approvedBy,
              createdAtIso: R
            })
          ), h.push(
            jn.parse({
              stepId: I.stepId,
              targetClipIds: I.targetClipIds,
              fingerprintSha256: I.inputFingerprintSha256,
              providerId: I.providerId,
              outputUri: C.outputUri ?? `ovs://cache/${I.stepId}/${I.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: I.assetLockIds ?? [],
              seedAnchor: I.seedAnchor ?? null,
              savedBaselineCostUsd: N > 0 ? N : 0.35,
              cachedAtIso: R
            })
          ), d.push(I.stepId), u = x;
          const w = q(
            i + u,
            "cycleSpentUsd"
          );
          if (ue(u, r.runCostCapUsd) || ue(T, r.projectCostCapUsd) || ue(w, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const M = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${I.labelZh}」实际结算花费 $${N.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${T.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: h,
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
                    labelZh: `提高本次上限至 $${M.toFixed(2)} 并继续`,
                    actionType: "raise_cap",
                    payload: { runCostCapUsd: M }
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
        if (y += 1, I.routeTier !== "external_paid_hero" && y > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const R = n();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${I.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: h,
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
              createdAtIso: R
            }),
            totalRunSpentUsd: q(u, "totalRunSpentUsd")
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
      totalRunSpentUsd: q(u, "totalRunSpentUsd")
    };
  } finally {
    Ed(
      o.approvalToken?.tokenId,
      g
    );
  }
}
function Dd(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function ga(e, t, o, n) {
  const r = Ve(t, `${e}.capUsd`), s = Ve(o, `${e}.spentUsd`), c = Ve(n, `${e}.reservedUsd`), i = q(
    s + c,
    `${e}.effectiveUsedUsd`
  ), d = q(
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
    tone: Dd(l)
  });
}
function Ku(e) {
  const t = $e.parse(
    e.budgetGuard ?? pt
  ), o = e.runSpentUsd ?? 0, n = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, n), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: ga("run", t.runCostCapUsd, o, s),
    project: ga(
      "project",
      t.projectCostCapUsd,
      n,
      s
    ),
    cycle: ga("cycle", t.cycleCostCapUsd, r, s)
  });
}
const Ld = p({
  schemaVersion: b(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: v().default(!0),
  includeMarkers: v().default(!0),
  prettyPrint: v().default(!0)
}), Fd = p({
  version: b(["1.10", "1.11"]).default("1.10"),
  targetApp: b(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: b(["relative", "absolute"]).default("relative"),
  includeSubtitles: v().default(!0)
}), Ud = p({
  container: b(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: b(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: b(["aac", "pcm_s16le"]).default("aac"),
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive(),
  bitrateKbps: f().int().positive().default(18e3),
  pixelFormat: b(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: a().min(1)
}), Bd = b(["otio", "fcpxml", "local-render"]), Zd = p({
  id: a().min(1),
  projectId: a().min(1),
  projectRevision: V,
  format: Bd,
  range: Ie.optional(),
  otio: Ld.optional(),
  fcpxml: Fd.optional(),
  localRender: Ud.optional(),
  createdAt: a().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: H.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: H.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: H.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), J = f().finite().int().nonnegative(), we = f().finite().int().positive(), Vd = b(["select", "blade"]), Gd = b([
  "video",
  "take",
  "audio",
  "subtitle"
]);
p({
  activeTool: Vd,
  snappingEnabled: v(),
  snapTolerancePx: f().finite().positive(),
  zoomPxPerSec: f().finite().positive(),
  playheadFrame: J,
  selectedClipIds: _(a().min(1)),
  hoveredBladeFrame: J.nullable(),
  activeSnapGuideFrame: J.nullable(),
  inlineEditingSubtitleId: a().min(1).nullable()
}).strict();
const Hd = p({
  op: E("split_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  atFrame: J
}).strict(), jd = p({
  op: E("move_clip"),
  clipId: a().min(1),
  targetTrackId: a().min(1),
  newStartFrame: J
}).strict(), Kd = p({
  op: E("trim_clip"),
  clipId: a().min(1),
  edge: b(["in", "out"]),
  newFrame: J
}).strict(), zd = p({
  op: E("ripple_delete_clip"),
  trackId: a().min(1),
  clipId: a().min(1)
}).strict(), qd = p({
  op: E("insert_clip"),
  trackId: a().min(1),
  mediaAssetId: a().min(1),
  atFrame: J,
  durationFrames: we,
  mode: b(["insert", "append"])
}).strict(), Wd = p({
  op: E("close_gaps"),
  trackId: a().min(1)
}).strict(), Yd = p({
  op: E("snap_to_beats"),
  trackId: a().min(1),
  clipIds: _(a().min(1)).optional(),
  beatKind: b(["downbeat", "all"]).optional()
}).strict(), Xd = p({
  op: E("upsert_subtitle_cue"),
  cueId: a().min(1).optional(),
  startFrame: J,
  endFrame: we,
  text: a().trim().min(1)
}).strict(), Qd = p({
  op: E("toggle_track"),
  trackId: a().min(1),
  flag: b(["solo", "mute", "locked"]),
  value: v()
}).strict(), Jd = Ce("op", [
  Hd,
  jd,
  Kd,
  zd,
  qd,
  Wd,
  Yd,
  Xd,
  Qd
]), Wn = Jd.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: H.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), ec = p({
  clipId: a().min(1),
  label: a().min(1),
  mediaAssetId: a().min(1),
  startFrame: J,
  endFrame: we,
  sourceInFrame: J,
  sourceOutFrame: we
}).strict(), tc = p({
  trackId: a().min(1),
  kind: Gd,
  name: a().min(1),
  solo: v(),
  mute: v(),
  locked: v(),
  clips: _(ec)
}).strict(), ac = p({
  cueId: a().min(1),
  startFrame: J,
  endFrame: we,
  text: a().min(1)
}).strict(), oc = p({
  frame: J,
  kind: b(["downbeat", "beat"]),
  strength: f().finite().min(0).max(1)
}).strict(), nc = p({
  mediaAssetId: a().min(1),
  label: a().min(1),
  kind: b(["video", "image", "audio"]),
  durationFrames: we
}).strict(), ic = p({
  trackId: a().min(1),
  startFrame: J,
  endFrame: we
}).strict(), sc = p({
  id: a().min(1),
  name: a().min(1),
  trackCount: J,
  clipCount: J,
  durationSeconds: f().finite().min(0)
}).strict(), rc = p({
  projectPath: a().min(1).nullable(),
  revision: V,
  fps: f().finite().positive(),
  durationFrames: we,
  playheadFrame: J,
  selectedClipIds: _(a().min(1)),
  tracks: _(tc),
  subtitles: _(ac),
  beatMarkers: _(oc),
  availableMedia: _(nc),
  gapsDetected: _(ic),
  activeTimelineId: a().min(1).optional(),
  activeTimelineName: a().min(1).optional(),
  timelines: _(sc).optional()
}).strict();
p({
  projectPath: a().min(1).nullable().optional()
}).strict();
const dc = p({
  projectPath: a().min(1).optional(),
  expectedRevision: V,
  botId: a().min(1),
  role: na,
  mode: E("propose_only"),
  targetAnchor: $t,
  actionBubbleZh: a().trim().min(1),
  operations: _(Wn).min(1),
  nowIso: a().min(1).optional()
}).strict(), cc = p({
  valid: v(),
  gapCount: J,
  overlapCount: J,
  outOfBoundsCount: J
}).strict(), Yn = p({
  proposalId: a().min(1),
  expectedRevision: V,
  botId: a().min(1),
  role: na,
  mode: E("propose_only"),
  targetAnchor: $t,
  actionBubbleZh: a().min(1),
  operations: _(Wn).min(1),
  requiresNeedsMe: v(),
  needsMeDecisionId: a().min(1).optional(),
  appliedToMainTrack: E(!1),
  selfQc: cc,
  createdAtIso: a().min(1)
}).strict(), to = b([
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
const ao = b(["image", "video", "audio", "3d"]), Xn = b(["single", "multi_model"]), Qn = b([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), Jn = b([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]), lc = b([
  "available",
  "permission_required",
  "unsupported",
  "invalid_key",
  "network_error",
  "unavailable"
]), ei = p({
  providerId: to,
  status: lc,
  amount: f().finite().optional(),
  unit: b(["usd", "credits"]).optional(),
  currency: a().max(16).optional(),
  approxUsd: f().finite().optional(),
  formattedLabel: a().min(1).max(120),
  hintZh: a().max(300).optional(),
  checkedAtIso: a().min(1).max(64)
}).strict();
p({
  providerId: to,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Qn,
  encryptedBlobBase64: a().min(1),
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: Jn,
  lastBalance: ei.optional()
}).strict();
p({
  providerId: to,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Qn,
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: Jn,
  lastBalance: ei.optional()
}).strict();
const ti = b([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), mc = /^[a-z0-9-]+\/[a-z0-9._/-]+$/, Uo = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function uc(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || Uo.has(e) || !mc.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const o of t)
    if (o.length === 0 || o === "." || o === ".." || o.startsWith(".") || o.endsWith(".") || Uo.has(o))
      return !1;
  return !0;
}
const Ge = a().refine(
  uc,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), oo = b([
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
]), pc = p({
  q: a().trim().max(256).optional(),
  modality: ao.optional(),
  category: oo.optional(),
  limit: f().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  includePricing: v().optional()
}).strict(), ai = b(["fal_platform_api", "offline_preset_catalog"]), fc = p({
  endpointId: Ge,
  displayName: a().trim().min(1).max(120),
  category: oo,
  modality: ao,
  description: a(),
  status: a(),
  tags: _(a()),
  thumbnailUrl: a().url().optional(),
  modelUrl: a().url().optional(),
  licenseType: a().optional(),
  kind: a().optional(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  source: ai
}).strict();
p({
  models: _(fc),
  nextCursor: a().nullable(),
  hasMore: v(),
  source: ai,
  pricingAvailable: v(),
  notice: a().optional()
}).strict();
const sa = p({
  modelId: Ge,
  displayName: a().trim().min(1).max(120),
  modality: ao,
  category: oo.optional(),
  isCustomEndpoint: v(),
  supportsImageToVideo: v(),
  estimatedUnitCostUsd: f().finite().min(0).max(100).nullable(),
  unitPriceUsd: f().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  typicalLatencySec: f().finite().positive().max(600),
  strengthTags: _(ti).min(1)
}).strict(), no = p({
  localMotionGraphicAlwaysOn: E(!0).default(!0),
  preferMotionGraphicForGraphics: v().default(!0),
  allowAllProviderModels: v().default(!0),
  pinnedFavoriteModelIds: _(Ge).default([]),
  blockedModelIds: _(Ge).default([]),
  enabledModelIds: _(Ge).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: _(sa).default([]),
  defaultDispatchMode: Xn.default("single"),
  maxConcurrentCompareModels: f().int().min(1).max(3).default(2)
}).strict(), oi = b([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), hc = b([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Fe = p({
  shotId: a().min(1),
  shotSemanticClass: oi,
  chosenChannel: hc,
  selectedModelIds: _(Ge),
  estimatedCostUsd: f().finite().min(0),
  pricingUnknown: E(!0).optional(),
  rationaleZh: a().min(1)
}).strict(), gc = b([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
p({
  jobId: a().min(1),
  endpointId: Ge,
  requestId: a().min(1),
  status: gc,
  queuePosition: f().int().min(0).optional(),
  statusUrl: a().min(1),
  responseUrl: a().min(1),
  cancelUrl: a().min(1),
  downloadedLocalPath: a().min(1).optional()
}).strict();
const io = "alibaba/happy-wan/", so = b([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), Ic = b(["480p", "720p", "1080p"]), zu = b(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), ni = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), ii = "1080p", Pa = 5, _c = 45;
function ro(e) {
  return e.startsWith(io);
}
function co(e) {
  if (!ro(e)) return;
  const t = e.slice(io.length).replace(/^prime\//, ""), o = so.safeParse(t);
  return o.success ? o.data : void 0;
}
function Sc(e) {
  return Math.min(_c, Math.max(2, e));
}
const vc = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, ra = Object.freeze(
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
    ...so.options.map((e) => ({
      modelId: `${io}${e}`,
      displayName: `HappyWan 4.0 · ${vc[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: Pa * ni[ii],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      sa.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), si = /* @__PURE__ */ new Set([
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
function bc(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const o = t?.trim().toLowerCase() ?? "";
  return o === "generation" || o === "video" || o === "image" || si.has(o) ? e : null;
}
function kc(e, {
  durationSec: t,
  actualDurationSec: o,
  resolution: n = ii,
  catalogEntry: r
} = {}) {
  if (co(e)) {
    const m = o ?? Sc(
      t === void 0 || Number.isNaN(t) ? Pa : t
    ), h = ni[n] * 100;
    return Math.round(m * h) / 100;
  }
  const s = r?.modelId === e ? r : ra.find((m) => m.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = bc(s.unitPriceUsd, s.pricingUnit), i = s.pricingUnit?.trim().toLowerCase() ?? "";
  if (c === null || !si.has(i)) return c;
  const d = o ?? t ?? Pa;
  if (!Number.isFinite(d) || d <= 0) return null;
  const l = c * d;
  return Number.isFinite(l) ? l : null;
}
function yc(e) {
  const t = co(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function qu(e) {
  const t = pc.parse(e), o = t.q?.toLowerCase() ?? "", n = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = ra.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: yc(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !ro(d.modelId) ? {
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
const Cc = Object.freeze(
  no.parse({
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
function Ac(e = [], t = ra) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t)
    o.set(n.modelId, n);
  for (const n of e)
    o.set(n.modelId, sa.parse(n));
  return Array.from(o.values());
}
const xe = Object.freeze({
  repo: "ovs-offline://github.com/kangarooking/director-skills",
  commit: "301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5",
  license: "MIT"
}), lo = [
  "seedance-motion-studio",
  "cinematic-asset-prompts",
  "action-fight-prompt",
  "emotion-performance-director",
  "travel-skill",
  "travel-photo-to-video"
], Tc = b(lo), Ec = [
  ...lo,
  "ovs-studio-operator",
  "ovs-cinematic-taste",
  "ovs-brand-15s",
  "ovs-beat-tighten",
  "ovs-caption-polish"
], Bo = b(Ec), xc = p({
  repo: E(xe.repo),
  commit: E(xe.commit),
  license: E(xe.license)
}).strict(), Rc = p({
  skillId: Tc,
  labelZh: a().min(1).max(64),
  descriptionZh: a().min(1).max(200),
  category: E("director"),
  triggerPromptZh: a().min(1).max(320),
  recommendedRoles: _(a().min(1)).min(1),
  upstreamSource: xc
}).strict(), Nc = [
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
], da = Object.freeze(
  Nc.map((e) => {
    const t = Rc.parse(e);
    return Object.freeze({
      ...t,
      recommendedRoles: Object.freeze([
        ...t.recommendedRoles
      ]),
      upstreamSource: Object.freeze({ ...t.upstreamSource })
    });
  })
), ri = new Map(da.map((e) => [e.skillId, e]));
function Mc(e) {
  return ri.has(e);
}
function Wu(e) {
  return ri.get(e);
}
function Yu(e) {
  return da.filter(
    (t) => t.recommendedRoles.includes(e)
  );
}
const Oc = [...lo].sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), Pc = new RegExp(
  `(?:^|[\\s/])(${Oc})(?=$|[\\s,，。.:：;；!?！？)）\\]】])`
);
function Xu(e) {
  if (!e) return;
  const o = Pc.exec(e)?.[1];
  return o && Mc(o) ? o : void 0;
}
const W = a().trim().min(1).max(160), yt = a().trim().min(1).max(200), Ft = a().trim().min(1).max(2e3), tt = f().int().min(0).max(10368e3), Ct = f().finite().min(0).max(86400), Wt = { startFrame: tt.optional(), startSec: Ct.optional() }, Ia = { durationFrames: tt.min(1).optional(), durationSec: Ct.gt(0).optional() }, Ut = { clipId: W.optional(), trackId: W.optional(), clipIndex: f().int().min(0).max(1e5).optional() }, _a = ge([cn, E("cross_dissolve")]), Zo = Z(W, ge([f().finite().min(-1e5).max(1e5), v(), yt])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), mo = p({
  type: E("import_local_media"),
  filePath: a().min(1).max(4096),
  targetTrack: W.optional(),
  ...Wt,
  title: yt.optional(),
  replaceTrack: v().optional()
}).strict(), $c = mo.omit({ type: !0 }).extend({
  requestId: a().uuid(),
  fileName: a(),
  parentDir: a(),
  sizeBytes: f().int().nonnegative(),
  mediaKind: b(["video", "audio", "image"])
}).strict(), $a = Ce("type", [
  p({
    type: E("set_project_meta"),
    title: yt.optional(),
    fps: f().finite().min(12).max(120).optional(),
    width: f().int().min(256).max(7680).optional(),
    height: f().int().min(256).max(7680).optional()
  }).strict(),
  p({
    type: E("add_shot_clip"),
    trackId: W.optional(),
    trackKind: ln.optional(),
    title: yt.optional(),
    label: yt.optional(),
    ...Wt,
    ...Ia,
    prompt: Ft.optional(),
    notes: Ft.optional(),
    transitionIn: _a.optional(),
    colorTag: W.optional()
  }).strict(),
  mo,
  p({ type: E("trim_clip"), ...Ut, inFrame: tt.optional(), outFrame: tt.optional(), ...Ia }).strict(),
  p({ type: E("split_clip"), ...Ut, atFrame: tt.optional(), atSec: Ct.optional() }).strict(),
  p({ type: E("move_clip"), ...Ut, targetTrackId: W.optional(), ...Wt }).strict(),
  p({ type: E("delete_clip"), ...Ut }).strict(),
  p({
    type: E("upsert_subtitle"),
    subtitleId: W.optional(),
    ...Wt,
    endFrame: tt.optional(),
    endSec: Ct.optional(),
    text: Ft,
    style: p({
      position: b(["bottom", "top", "center"]).optional(),
      color: a().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: f().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  p({
    type: E("update_color_grade"),
    exposure: f().min(-6).max(6).optional(),
    contrast: f().min(0).max(3).optional(),
    saturation: f().min(0).max(3).optional(),
    temperature: f().min(-100).max(100).optional(),
    warmth: f().finite().min(-100).max(100).optional(),
    lutPreset: W.optional()
  }).strict(),
  p({
    type: E("set_transition"),
    clipId: W.optional(),
    boundary: b(["in", "out"]).optional(),
    transitionType: _a.optional(),
    typeName: _a.optional(),
    ...Ia
  }).strict(),
  p({ type: E("apply_motion_graphic"), clipId: W.optional(), preset: W, params: Zo }).strict(),
  p({ type: E("apply_motion_3d"), clipId: W.optional(), preset: W, params: Zo }).strict(),
  p({
    type: E("propose_ai_generation"),
    prompt: Ft,
    modelId: W.optional(),
    modality: b(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: Ct.gt(0).max(600).optional(),
    aspectRatio: a().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: W.optional()
  }).strict(),
  p({
    type: E("create_timeline"),
    name: a().trim().min(1).max(160),
    width: f().int().min(256).max(7680).optional(),
    height: f().int().min(256).max(7680).optional(),
    fps: f().finite().min(12).max(120).optional(),
    aspectRatio: a().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    switchTo: v().optional()
  }).strict(),
  p({
    type: E("duplicate_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160).optional(),
    newName: a().trim().min(1).max(160).optional(),
    switchTo: v().optional()
  }).strict(),
  p({
    type: E("switch_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160).optional()
  }).strict(),
  p({
    type: E("rename_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160)
  }).strict(),
  p({
    type: E("delete_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160).optional()
  }).strict()
]), wc = _($a).max(64), Dc = p({
  batchKey: a().min(1),
  appliedCount: f().int().nonnegative(),
  skippedCount: f().int().nonnegative(),
  proposalCount: f().int().nonnegative(),
  summaryZh: a(),
  status: b(["applied", "proposed", "undone", "skipped"]),
  warnings: _(a()).optional(),
  pendingActions: wc.optional(),
  pendingMediaAuthorizations: _($c).max(64).optional()
}).strict(), Lc = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "import_local_media",
  "move_clip",
  "upsert_subtitle"
]), Fc = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "trim_clip",
  "set_transition"
]);
function Yt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Vo(e) {
  if (!Yt(e)) return e;
  const t = typeof e.type == "string" ? e.type : "", o = Lc.has(t), n = Fc.has(t);
  if (!o && !n) return e;
  const r = Object.prototype.hasOwnProperty.call(e, "pos"), s = Object.prototype.hasOwnProperty.call(e, "dur");
  if (!r && !s) return e;
  const c = { ...e };
  if (o && r && c.startSec === void 0 && c.startFrame === void 0) {
    const i = c.pos;
    if (typeof i == "number" && Number.isFinite(i) && i >= 0)
      c.startSec = i, delete c.pos;
    else if (Yt(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "startFrame" || l === "startSec") && (i.startFrame !== void 0 && (c.startFrame = i.startFrame), i.startSec !== void 0 && (c.startSec = i.startSec), delete c.pos);
    }
  }
  if (n && s && c.durationSec === void 0 && c.durationFrames === void 0) {
    const i = c.dur;
    if (typeof i == "number" && Number.isFinite(i) && i > 0)
      c.durationSec = i, delete c.dur;
    else if (Yt(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "durationFrames" || l === "durationSec") && (i.durationFrames !== void 0 && (c.durationFrames = i.durationFrames), i.durationSec !== void 0 && (c.durationSec = i.durationSec), delete c.dur);
    }
  }
  return c;
}
function Uc(e) {
  let t = "", o = !1, n = !1;
  for (let r = 0; r < e.length; r += 1) {
    const s = e[r];
    if (o) {
      t += s, n ? n = !1 : s === "\\" ? n = !0 : s === '"' && (o = !1);
      continue;
    }
    if (s === '"') {
      o = !0, t += s;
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
function Bc(e) {
  const t = [], o = [], n = (d) => {
    let l;
    try {
      l = JSON.parse(d.length <= 131072 ? d : "");
    } catch {
      o.push("动作块不是有效的 JSON。");
      return;
    }
    const m = l && typeof l == "object" && "actions" in l ? l.actions : l;
    if (!Array.isArray(m)) {
      o.push("动作块必须是 JSON 数组或包含 actions 数组的对象。");
      return;
    }
    let h = m.length > 64;
    m.slice(0, 64).forEach((u, g) => {
      const I = $a.safeParse(Vo(u));
      if (I.success)
        t.length < 64 ? t.push(I.data) : h = !0;
      else {
        const y = I.error.issues[0];
        o.push(`第 ${g + 1} 项动作无效：${y?.path.join(".") || "动作"} ${y?.message ?? ""}`);
      }
    }), h && o.push("超出 64 项动作上限。");
  }, r = (d) => {
    if (d.length > 131072) return !1;
    let l;
    try {
      l = JSON.parse(Uc(d));
    } catch {
      return !1;
    }
    const m = Array.isArray(l) ? l : Yt(l) && Array.isArray(l.actions) ? l.actions : null;
    if (!m || m.length === 0 || m.length > 64 || t.length + m.length > 64)
      return !1;
    const h = [];
    for (const u of m) {
      const g = $a.safeParse(Vo(u));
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
  return s?.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), o.push("动作块未关闭。")) : i.push(e.slice(c)), { displayText: i.join("").trim(), actions: t, warnings: o };
}
const di = /\.(?:mp4|mov|webm|png|jpe?g|webp|wav|mp3|m4a|aac)$/i, Zc = /(?:contact-sheet|contact_sheet|fullres_inspect|gui-|screenshot|thumb|\.tmp)/i, Vc = /(?:hud|overlay|alpha|transparent|caption|title|lower[_-]?third)/i, Gc = /(?:^|[\/_-])(?:sfx|foley|whoosh|boom|impact|vo|voice|voiceover|narration|dub)(?:[._\/-]|$)|音效|配音|旁白/i;
function Go(e) {
  return e.trim().replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Hc(e) {
  const t = e.toLowerCase();
  return /\.(?:png|jpe?g|webp)$/.test(t) ? "trk_v2" : t.endsWith(".webm") ? Vc.test(t) ? "trk_v2" : "trk_v1" : /\.(?:mp4|mov)$/.test(t) ? "trk_v1" : /\.(?:wav|mp3|m4a|aac)$/.test(t) ? Gc.test(e) ? "trk_a2" : "trk_a1" : "trk_v1";
}
function jc(e) {
  let t = e.trim();
  for (; /[.,;:!?)\]}>"'`，。；！？、]$/.test(t) && !di.test(t); )
    t = t.slice(0, -1);
  return t;
}
function Qu(e, t = {}) {
  if (t.permissionMode !== "generate_without_asking" && t.permissionMode !== "auto_execute")
    return [];
  if (!e || typeof e != "string") return [];
  const o = /* @__PURE__ */ new Set();
  if (t.existingUris) {
    for (const i of t.existingUris)
      if (typeof i == "string" && i.trim().length > 0) {
        const d = i.startsWith("file://") ? i.slice(7) : i;
        o.add(Go(d));
      }
  }
  const n = [], r = (i, d) => {
    let l = d.trim();
    if (l.startsWith("file:///")) l = l.slice(7);
    else if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(l)) return;
    l = jc(l), !(!l.startsWith("/") || l.startsWith("//") || l.includes("..") || /[\u0000-\u001f\u007f]/.test(l)) && di.test(l) && (Zc.test(l) || n.push({ index: i, filePath: l }));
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
    const d = Go(i);
    if (c.has(d) || o.has(d)) continue;
    c.add(d);
    const l = mo.safeParse({
      type: "import_local_media",
      filePath: i,
      targetTrack: Hc(i)
    });
    l.success && s.length < 64 && s.push(l.data);
  }
  return s;
}
const Kc = [
  "【成片铁律】原生能力优先：有原生视频理解/图像媒体生成直接用，不足或需确定性遥测再调外接AI/Blender/FFmpeg。",
  "禁Box/Sphere/Cylinder/Torus/线框拼装英雄主体，无Blender走$0 WebGL2 PBR(.glb)。",
  "2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"
].join(`
`), Ho = `用[...]或{ "actions": [...] }(clipIndex从0起;帧优先):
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
${Kc}`;
function zc(e, t) {
  if (e) {
    const o = e.trim(), n = Math.max(o.lastIndexOf("/"), o.lastIndexOf("\\"));
    if (n > 0) {
      const r = o[n];
      return `${o.slice(0, n)}${r}assets`;
    }
  }
  return t?.trim() || void 0;
}
function Ju(e) {
  const { project: t, filePath: o, outputDir: n } = e, { width: r, height: s, fps: c } = t.settings, i = (P, D = 32) => Bt(Array.from(P).slice(0, D).join("")), d = t.tracks.flatMap((P) => P.clips.map((D) => ({ track: P, clip: D }))), l = d.find(({ clip: P }) => P.id === t.selectedClipId)?.clip, m = d.flatMap(({ clip: P }) => P.subtitleCues), h = t.nodeGraphs.flatMap((P) => P.nodes).find((P) => P.kind === "color_grade"), u = t.nodeGraphs.flatMap((P) => P.nodes).find((P) => P.kind === "lut_3d"), g = e.playheadFrame ?? Math.round(fe(t.playhead) * c), I = "<untrusted-project-data>", y = "</untrusted-project-data>", A = 3072 - Ee(`${I}

${y}
${Ho}`).length, C = A - 88, R = [];
  let S = 0;
  const N = (P, D = C) => {
    const U = Ee(P).length + (R.length ? 1 : 0);
    S + U <= D && (R.push(P), S += U);
  }, x = d.reduce((P, { clip: D }) => Math.max(
    P,
    fe(D.timelineStart) + fe(D.sourceRange.duration)
  ), 0);
  if (N(`工程：${i(t.name, 64)} ${r}x${s} ${c}fps ${x.toFixed(2)}s ${d.length} 片段`), t.timelines?.length) {
    const P = t.activeTimelineId ?? t.timelines[0].id, D = t.timelines.map((U) => `${U.id === P ? "*" : ""}${i(U.name, 20)}`).join(" ");
    N(`时间轴(${t.timelines.length})：${D}`);
  }
  N(`播放头：${g}f ${(g / c).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`);
  const T = t.budgetGuard ?? pt, w = Rt(t.costLedger);
  if (Sd(T))
    N("预算：$0 纯本地模式（禁付费外调）");
  else {
    const P = Math.max(0, T.projectCostCapUsd - w);
    N(`预算：单次上限 $${T.runCostCapUsd.toFixed(2)} · 工程已花 $${w.toFixed(2)} / 上限 $${T.projectCostCapUsd.toFixed(2)}（剩余 $${P.toFixed(2)}）`);
  }
  if (N(`选中：${l ? `${i(l.id, 160)} ${i(l.name)}` : "无"}`), N(`字幕：${m.length} ${m.slice(0, 2).map((P) => i(P.text, 20)).join(" ")}`), h?.kind === "color_grade") {
    const { exposure: P, contrast: D, saturation: U, temperature: z } = h.params;
    N(`调色：exposure=${P} contrast=${D} saturation=${U} temperature=${z} lut=${u?.kind === "lut_3d" && u.params.lutId ? i(u.params.lutId) : "-"}`);
  }
  const M = t.assetReferences;
  if (M && M.length > 0) {
    const P = (Y) => Y.replace(/[\r\n\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\[/g, "(").replace(/\]/g, ")").trim(), D = (Y) => Y.replace(/</g, "\\u003c").replace(/>/g, "\\u003e"), U = M.length, z = `assets(${U}): `, ce = Math.max(0, Math.min(360, C - S - (R.length ? 1 : 0))), te = [];
    for (let Y = 0; Y < U; Y += 1) {
      const ie = M[Y], Le = D(P(ie.id)), L = D(P(ie.kind)), ae = Array.from(P(ie.name)).slice(0, 24), ft = D(ae.join("")), ze = `${Le}[${L}:${ft}]`, Ao = U - (Y + 1), ht = Ao > 0 ? ` (+${Ao} more)` : "", Vi = `${z}${[...te, ze].join(", ")}${ht}`;
      if (Ee(Vi).length <= ce)
        te.push(ze);
      else {
        if (te.length === 0) {
          const gt = [...ae];
          for (; gt.length > 0 && Ee(`${z}${Le}[${L}:${D(gt.join(""))}]${ht}`).length > ce; )
            gt.pop();
          const Gi = gt.length > 0 ? `${z}${Le}[${L}:${D(gt.join(""))}]${ht}` : Ee(`${z}${Le}[${L}]${ht}`).length <= ce ? `${z}${Le}[${L}]${ht}` : `${z}(+${U} more)`;
          N(Gi);
        }
        break;
      }
    }
    if (te.length > 0) {
      const Y = U - te.length;
      N(`${z}${te.join(", ")}${Y > 0 ? ` (+${Y} more)` : ""}`);
    }
  }
  const k = (P) => /^[\w.-]+$/.test(P) ? P : Bt(P);
  N(`轨道：${t.tracks.map((P) => `${k(P.id)}:${P.kind}`).join(" ")}`);
  const F = d.slice(0, 30);
  let O;
  for (const [P, { track: D, clip: U }] of F.entries()) {
    D.id !== O && (N(`[${k(D.id)}]`), O = D.id);
    const z = fe(U.timelineStart), ce = z + fe(U.sourceRange.duration), te = `${k(U.id)} ${Math.round(z * c)}-${Math.round(ce * c)}f `, Y = Math.floor((C - S) / (F.length - P)), ie = Array.from(U.name).slice(0, 32);
    for (; ie.length && Ee(te + i(ie.join(""))).length + 1 > Y; ) ie.pop();
    N(ie.length ? te + i(ie.join("")) : te.trimEnd());
  }
  const G = zc(o, n);
  return G && N(`输出目录：${Bt(G)}`, A), o && N(`工程路径：${Bt(o)}`, A), `${I}
${R.join(`
`)}
${y}
${Ho}`;
}
function Bt(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const ca = b([
  "orca-plugin",
  "desktop-standalone"
]), jo = p({
  carrierMode: ca,
  embedBotChat: v(),
  showPluginConfigSidebar: v(),
  canJumpToOrcaGroup: v()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: H.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: H.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function ep(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? jo.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : jo.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const qc = b([
  "orca_real_bot",
  "builtin_local_perspective"
]), ci = b([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), Wc = p({
  hasVideoStudioMcp: v(),
  installedOvsSkills: _(a().min(1)),
  soulCapabilityTag: v(),
  explicitProjectBinding: v()
}).strict(), li = p({
  name: a().min(1).optional(),
  on: a().min(1).optional(),
  serverTargetKind: b(["server", "client"]).optional()
}).strict(), mi = p({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  agent: a().min(1),
  origin: qc,
  linkState: ci,
  paused: v(),
  isDefaultLead: v(),
  specialtySummary: a().min(1),
  signals: Wc,
  hostLabel: a().min(1).optional(),
  isRemoteHost: v().optional(),
  server: li.optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: v().optional()
}).strict(), Yc = p({
  proposalId: a().min(1),
  titleZh: a().min(1),
  authorBotName: a().min(1),
  status: b(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: a().min(1)
}).strict(), tp = p({
  activeProjectPath: a().min(1).nullable(),
  editorOpen: v(),
  mcpServerStatus: b(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: a().min(1).nullable(),
  defaultResponderBotId: a().min(1).nullable(),
  discoveredBots: _(mi),
  defaultPermissionMode: ut,
  defaultCostCapUsd: f().finite().min(0.1).max(100),
  recentProposals: _(Yc)
}).strict(), Xc = p({
  command: a().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  available: v(),
  unavailableReasonZh: a().min(1).optional()
}).strict(), Qc = p({
  skillId: a().min(1),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  triggerPromptZh: a().min(1),
  category: b(["quick", "director"]).optional()
}).strict(), Jc = p({
  serverId: a().min(1),
  labelZh: a().min(1),
  status: b(["ready", "offline", "setup_required"]),
  toolCount: f().int().min(0)
}).strict(), el = p({
  harnessId: a().min(1),
  supportsMultimodalFiles: v(),
  slashCommands: _(Xc),
  installedSkills: _(Qc),
  mcpServers: _(Jc),
  supportsThinkingStream: v(),
  supportsToolCallInspection: v(),
  supportsInterruptAndQueue: v(),
  supportsNativeSessionHandoff: v()
}).strict(), tl = b([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), al = p({
  callId: a().min(1),
  toolName: a().min(1),
  argsPreview: a(),
  durationMs: f().finite().min(0),
  status: b(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: a()
}).strict(), ol = p({
  workerId: a().min(1),
  labelZh: a().min(1),
  status: b(["running", "done", "blocked"]),
  targetAnchor: a().min(1).optional()
}).strict(), nl = p({
  artifactId: a().min(1),
  kind: b(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: a().min(1),
  uriOrPath: a().min(1)
}).strict(), ui = p({
  mediaId: a().min(1),
  kind: b(["image", "video", "audio", "file"]),
  sourceUriOrPath: a().min(1),
  playbackUrl: a().min(1).optional(),
  displayName: a().min(1),
  mimeType: a().min(1).optional(),
  caption: a().optional(),
  sizeBytes: f().int().min(0).optional(),
  authorized: v(),
  createdAtIso: a().min(1).optional()
}).strict(), il = p({
  optionId: a().min(1),
  label: a().min(1),
  detail: a().optional(),
  recommended: v().optional()
}).strict(), pi = p({
  snapshotId: a().min(1).optional(),
  source: b([
    "orca_bot_item",
    "orca_gate",
    "orca_permission",
    "orca_waiting_reply",
    "local_mcp"
  ]),
  itemId: a().min(1).optional(),
  version: f().int().min(0).optional(),
  gateId: a().min(1).optional(),
  dispatchId: a().min(1).optional(),
  approvalId: a().min(1).optional(),
  sessionId: a().min(1).optional(),
  environmentId: a().min(1).optional(),
  botId: a().min(1).optional(),
  botName: a().min(1).optional(),
  title: a().optional(),
  question: a().min(1),
  context: a().optional(),
  options: _(il).optional(),
  multiSelect: v().optional(),
  status: b(["pending", "resolved"]),
  selectedSummary: a().optional(),
  resolvedAtIso: a().min(1).optional()
}).strict(), sl = p({
  stepId: a().min(1),
  kind: b([
    "tool",
    "assistant_note",
    "status",
    "thinking",
    "media",
    "need_me"
  ]),
  label: a().min(1),
  toolName: a().min(1).optional(),
  state: b(["running", "completed", "failed", "info", "interrupted"]).optional(),
  detail: a().optional(),
  argsPreview: a().optional(),
  outputPreview: a().optional(),
  durationMs: f().finite().min(0).optional(),
  mediaItems: _(ui).optional(),
  needMeSnapshot: pi.optional(),
  timestampIso: a().min(1).optional()
}).strict(), fi = p({
  turnId: a().min(1),
  state: tl,
  thinkingSummary: a().optional(),
  toolCalls: _(al),
  workerLinks: _(ol).optional(),
  artifactLinks: _(nl).optional(),
  orcaChatId: a().min(1).optional(),
  orcaChatEnvironment: a().min(1).optional(),
  activitySteps: _(sl).optional(),
  intermediateMedia: _(ui).optional(),
  needMeSnapshots: _(pi).optional(),
  startedAtMs: f().int().min(0).optional(),
  completedAtMs: f().int().min(0).optional(),
  agentStatusDetail: a().min(1).optional(),
  actionExecution: Dc.optional()
}).strict(), uo = p({
  attachmentId: a().min(1),
  kind: b(["image", "video", "audio", "project", "file"]),
  filePath: a().min(1),
  displayName: a().min(1),
  mimeType: a().min(1).optional(),
  sizeBytes: f().int().min(0).optional()
}).strict();
function ap(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const hi = b([
  "user",
  "bot",
  "system"
]), rl = p({
  messageId: a().min(1),
  roomMessageId: a().uuid().optional(),
  senderType: hi,
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: _(uo).optional(),
  slashCommand: a().min(1).optional(),
  mentions: _(a().min(1)),
  routedToBotIds: _(a().min(1)),
  sourceCarrier: ca,
  orcaChatId: a().min(1).optional(),
  readOnlySideChat: v().optional(),
  turnTrace: fi.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1)
}).strict(), dl = b([
  "orca_linked_group",
  "local_builtin_studio"
]), cl = p({
  roomMode: dl,
  defaultResponderBotId: a().min(1).nullable(),
  linkedBotIds: _(a().min(1)),
  messages: _(rl),
  executedActionBatchKeys: _(a().min(1)).optional()
}).strict(), gi = Object.freeze([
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
function po(e) {
  for (const t of gi)
    if (t.test(e))
      return !0;
  return !1;
}
const ll = b([
  "orca_custom_editor",
  "desktop_app"
]), op = p({
  schemaVersion: E(1),
  activeProjectPath: a().min(1).nullable(),
  activeProjectRevision: V,
  carrier: ll,
  defaultResponderBotId: a().min(1).nullable(),
  linkedStudioBots: _(a().min(1)),
  permissionMode: ut,
  pendingNeedsMeIds: _(a().min(1)),
  updatedAtIso: a().min(1)
}).strict().superRefine((e, t) => {
  const o = (n, r) => {
    typeof n == "string" && po(n) && t.addIssue({
      code: H.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  o(e.activeProjectPath, ["activeProjectPath"]), o(e.defaultResponderBotId, ["defaultResponderBotId"]), o(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (n, r) => o(n, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (n, r) => o(n, ["pendingNeedsMeIds", r])
  );
}), np = p({
  status: _n,
  orcaAppInstalled: v(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: v(),
  pluginInstalled: v(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1),
  discoveredBots: _(mi),
  linkedCount: f().int().min(0),
  capableUnboundCount: f().int().min(0),
  unrelatedHiddenCount: f().int().min(0),
  probeDurationMs: f().finite().min(0),
  groupBindingSignature: a().min(1).optional()
}).strict(), wa = Object.freeze([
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
function Ko(e) {
  const t = e && wa.some((o) => o.botId === e) ? e : "director-bot";
  return wa.map((o) => ({
    ...o,
    isDefaultLead: o.botId === t,
    signals: {
      ...o.signals,
      installedOvsSkills: [...o.signals.installedOvsSkills]
    }
  }));
}
function ip(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Xt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const sp = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function rp(e = [], t = [], o) {
  const n = e.filter(Xt);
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
    defaultResponderBotId: o && wa.some((s) => s.botId === o) ? o : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function dp(e) {
  const { roomMode: t, orcaConnected: o } = e, n = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && o && n > 0;
  return el.parse({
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
      ...da.map((s) => ({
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
function ml(e) {
  const t = [], o = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let n;
  for (; (n = o.exec(e)) !== null; ) {
    const r = (n[1] ?? n[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function ul(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function cp(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const Nt = (e) => e.replace(/./gu, (t) => {
  const o = t.toLowerCase();
  return o.length === t.length ? o : t;
}), Ii = ["everyone", "全员", "all", "所有人", "全体"], zo = new Set(Ii);
function pl(e, t = []) {
  const o = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), n = Nt(o), r = [...t, ...Ii].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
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
function fl(e) {
  const t = new Map(e.map((o) => [Nt(o.botId), o]));
  for (const o of e)
    for (const n of [
      o.displayName,
      o.displayName.replace(/\s+/g, ""),
      o.displayNameZh,
      o.alias,
      o.mentionHandle,
      o.role
    ]) {
      const r = n && Nt(n.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, o);
    }
  return t;
}
function lp(e, t, o) {
  const n = o.content.trim(), r = ml(n), s = ul(n);
  if (n.length === 0 && (!o.attachments || o.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((u) => u.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : Ko(e.defaultResponderBotId) : t, d = fl(i), l = o.explicitMentions && o.explicitMentions.length > 0 ? Array.from(
    new Set(
      o.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : pl(n, [...d.keys()]);
  if (l.length > 0) {
    const u = [], g = [], I = [], y = [], A = l.some((C) => zo.has(Nt(C)));
    if (A && e.roomMode === "orca_linked_group") {
      const C = i.filter(Xt);
      u.push(...new Set(C.filter((R) => !R.paused).map(({ botId: R }) => R))), u.length || y.push(...new Set(C.map(({ botId: R }) => R)));
    }
    for (const C of l) {
      const R = Nt(C);
      if (zo.has(R)) continue;
      const S = d.get(R);
      if (!S) {
        g.push(C);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Xt(S)) {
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
      const C = I.map((R) => {
        const S = i.find((N) => N.botId === R);
        return S ? S.displayName : R;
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
      const C = y.map((R) => {
        const S = i.find((N) => N.botId === R);
        return S ? S.displayName : R;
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
    } : Xt(g) ? {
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
  const m = i.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? i.filter((u) => u.origin === "builtin_local_perspective") : Ko(e.defaultResponderBotId), h = m.find((u) => u.botId === e.defaultResponderBotId) ?? m[0];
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
const _t = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: _t.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: _t.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: _t.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: _t.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: _t.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
p({
  messageId: a().min(1).optional(),
  senderType: hi.default("bot"),
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: _(uo).optional(),
  mentions: _(a().min(1)).default([]),
  routedToBotIds: _(a().min(1)).default([]),
  sourceCarrier: ca.default("orca-plugin"),
  turnTrace: fi.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1).optional()
}).strict();
p({
  content: a(),
  senderId: a().min(1).default("creator-local"),
  senderName: a().min(1).default("创作者"),
  explicitMentions: _(a().min(1)).optional(),
  attachments: _(uo).optional(),
  sourceCarrier: ca.default("desktop-standalone"),
  createdAtIso: a().min(1).optional()
}).strict();
const fo = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Zt = "bot-group-member-", hl = a().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === Zt.length + 36 && e.slice(0, Zt.length).toLowerCase() === Zt && fo.test(e.slice(Zt.length)), "Invalid Orca group member session ID"), _i = Z(a().min(1), hl), gl = p({
  groupId: a().min(1),
  groupTitle: a().min(1),
  nativeGroupId: a().min(1).optional(),
  hostScope: a().min(1),
  serverOn: a().min(1).optional(),
  memberChatIdByBotId: _i
}).strict();
p({
  schemaVersion: E(1).default(1),
  linkedBotIds: _(a().min(1)).default([]),
  projectBindings: Z(a().min(1), _(a().min(1))).default({}),
  defaultResponderByProject: Z(a().min(1), a().min(1)).default({}),
  groupLabelByProject: Z(a().min(1), a().min(1)).default({}),
  groupBindingByProject: Z(a().min(1), gl).optional(),
  memberChatIdByBotId: _i.optional(),
  displayNameByBotId: Z(a().min(1), a().min(1)).default({}),
  updatedAtIso: a().min(1).optional()
}).passthrough();
const qo = "you are responding in the shared group", Sa = "original human instruction", va = "Original human instruction (room message ", ba = "<quoted_room_history>", ka = "</quoted_room_history", Si = 48e3, Qt = "[OVS-Turn:", Wo = /^\[OVS-Context:[^\r\n\]]*\]\s*/;
function Il(e) {
  return vi(e) !== void 0;
}
function vi(e) {
  if (e.startsWith(Qt))
    for (let t = Qt.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(Qt.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function _l(e) {
  const t = [];
  let o = 0, n = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + ba.length).toLowerCase() === ba) {
      c = i + ba.length, o === 0 && (t.push(e.slice(n, i)), r = c), o++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + ka.length).toLowerCase() !== ka) continue;
    let d = i + ka.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (o === 0) return null;
      c = d + 1, o--, o === 0 && (s = !0, t.push(`
`), r = -1, n = c);
    }
  }
  return o === 0 && t.push(e.slice(n)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function Sl(e) {
  let t = 0;
  for (const o of e.split(`
`)) {
    const n = o.trimStart();
    if (n.slice(0, Sa.length).toLowerCase() === Sa) {
      const r = n.slice(Sa.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], m = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && fo.test(l) && m.startsWith(":") && (s = r.length - m.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + o.length - r.length + s + 1, roomMessageId: c };
    }
    t += o.length + 1;
  }
}
function vl(e) {
  return bi(e, !1);
}
function bi(e, t) {
  if (e.length > Si) return null;
  const o = e.trim(), n = _l(o);
  if (!n || n.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = n;
  if (t && Da.test(r)) return null;
  const c = o.slice(0, qo.length).toLowerCase() === qo;
  if (c || s) {
    const i = Sl(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && Da.test(o) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(va)) {
    const i = va.length + 36, d = e.slice(va.length, i);
    if (e.startsWith("):", i) && fo.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const Da = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im, St = "<studio_room_history>", ya = "</studio_room_history";
function Yo(e) {
  const t = e.trimStart();
  if (t.slice(0, St.length).toLowerCase() !== St)
    return e;
  let o = 0, n = 0;
  for (; n < t.length; ) {
    const r = t.indexOf("<", n);
    if (r < 0) break;
    if (t.slice(r, r + St.length).toLowerCase() === St) {
      o++, n = r + St.length;
      continue;
    }
    if (n = r + 1, t.slice(r, r + ya.length).toLowerCase() !== ya)
      continue;
    let s = r + ya.length;
    for (; s < t.length && t[s].trim() === ""; ) s++;
    if (t[s] === ">" && (o--, n = s + 1, o === 0))
      return t.slice(n).trimStart();
  }
  return null;
}
function bl(e) {
  if (e.length > Si) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), o = bi(t, !0);
  if (!o) return null;
  let n = o.content.trim();
  const r = vi(n);
  if (r) {
    n = n.slice(Qt.length + r.length + 1).trim(), n = n.replace(Wo, "").trim();
    const s = Yo(n);
    if (s === null) return null;
    n = s.trim();
    const c = /^Creator Request:\r?\n/m.exec(n);
    c && (n = n.slice(c.index + c[0].length).trim());
  } else {
    n = n.replace(Wo, "").trim();
    const s = Yo(n);
    if (s === null) return null;
    n = s.trim();
  }
  return Da.test(n) ? null : { ...o, content: n, turnTag: r };
}
function kl(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const o = e === "user" ? bl(t) : null, n = e === "user" ? o : vl(t);
  if (!n) return null;
  const r = n.content.trim();
  if (e === "assistant" && Il(r)) return null;
  const s = e === "assistant" ? Bc(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: n.roomMessageId,
    turnTag: o?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function mp(e, t) {
  const o = kl(e, t);
  return o?.content ? { content: o.content, ...o.roomMessageId ? { roomMessageId: o.roomMessageId } : {} } : null;
}
function up(e, t, o) {
  const n = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, n(t).toLowerCase(), n(o)]);
}
const pp = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), yl = b([
  "bot_chat_handoff",
  "native_host_card"
]), Cl = b([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), ki = b([
  "native_host_cli",
  "safe_bridge_guided"
]), Al = b([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), Tl = b(["orca_group", "custom_bots"]), El = p({
  botId: a().min(1),
  displayName: a().min(1),
  agent: a().min(1),
  specialtySummary: a().min(1),
  hasVideoStudioMcp: v(),
  installedOvsSkills: _(a().min(1)),
  soulCapabilityTag: v().optional(),
  paused: v().optional(),
  linkState: ci.optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: v().optional(),
  server: li.optional(),
  groupMemberChatId: a().min(1).optional(),
  chatsCount: f().int().min(0).optional(),
  hasHomeChat: v().optional()
}).strict();
p({
  groupId: a().min(1),
  name: a().min(1),
  groupKind: Tl.optional(),
  nativeGroupId: a().min(1).optional(),
  ambiguityZh: a().min(1).optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: v().optional(),
  serverOn: a().min(1).optional(),
  sourceMode: ki,
  replyMode: a().min(1).optional(),
  members: _(El),
  isVideoStudioCapable: v().optional()
}).strict();
const ho = b([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), xl = p({
  roleKey: a().min(1),
  defaultName: a().min(1),
  isDefaultLead: v(),
  purposeOneLine: a().min(1),
  doesSummary: a().min(1),
  reportsSummary: a().min(1),
  requiredSkills: _(a().min(1)),
  recommendedAgent: a().min(1).optional()
}).strict(), Rl = p({
  perTask: f().finite().positive(),
  project: f().finite().positive()
}).strict(), Nl = p({
  templateId: ho,
  titleZh: a().min(1),
  summaryZh: a().min(1),
  defaultGroupName: a().min(1),
  recommendedBudgetCapUsd: Rl,
  members: _(xl).min(1)
}).strict(), Ml = p({
  roleKey: a().min(1),
  requestedName: a().min(1),
  displayName: a().min(1),
  botId: a().min(1).optional(),
  state: Al,
  isDefaultLead: v(),
  hasVideoStudioMcp: v(),
  offerCommandPreview: a().min(1).optional(),
  errorMessageZh: a().min(1).optional(),
  retryable: v().optional()
}).strict(), yi = p({
  suggestedGroupName: a().min(1),
  memberDisplayNames: _(a().min(1)),
  starterPromptZh: a().min(1)
}).strict(), fp = p({
  ok: v(),
  mode: yl,
  cardPoppedInOrca: v(),
  invokedOfferCli: v(),
  botPromptText: a().min(1),
  targetHintZh: a().min(1),
  offerCommands: _(a().min(1)),
  offerCommandPreview: a().min(1),
  messageZh: a().min(1)
}).strict(), Ol = p({
  botId: a().min(1),
  displayName: a().optional(),
  environmentId: a().optional(),
  status: b(["installed", "already_installed", "failed"]),
  hasVideoStudioMcp: v(),
  repaired: v().optional(),
  reason: a().optional()
}).strict(), hp = p({
  ok: v().optional(),
  mode: Cl.optional(),
  cardPoppedInOrca: v().optional(),
  botPromptText: a().min(1).optional(),
  targetHintZh: a().min(1).optional(),
  offerCommands: _(a().min(1)).optional(),
  modeUsed: ki,
  groupName: a().min(1),
  linkedBotIds: _(a().min(1)),
  defaultResponderBotId: a().min(1).nullable(),
  memberStatuses: _(Ml),
  guidedGroupSetupPayload: yi.optional(),
  messageZh: a().min(1).optional(),
  autoInstalledMcpBotIds: _(a().min(1)).optional(),
  mcpInstallStatuses: _(Ol).optional()
}).strict();
p({
  groupId: a().min(1).max(160),
  groupName: a().trim().min(1).max(128).optional(),
  memberBotIds: _(a().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: a().min(1).max(128).nullable().optional(),
  attachMissingMcp: v().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
p({
  templateId: ho,
  groupName: a().trim().min(1).max(128).optional(),
  selectedRoleKeys: _(a().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: Z(a().min(1).max(80), a().min(1).max(128)).optional(),
  defaultLeadRoleKey: a().min(1).max(80).optional(),
  worktreeSelector: a().max(240).optional(),
  attachMissingMcp: v().optional(),
  projectPath: a().min(1).nullable().optional(),
  retryRoleKeys: _(a().min(1).max(80)).max(16).optional()
}).strict();
const Pl = p({
  roleKey: a().min(1).max(80),
  requestedName: a().min(1).max(128),
  isDefaultLead: v().optional()
}).strict();
p({
  templateId: ho,
  groupName: a().trim().min(1).max(128).optional(),
  memberRequests: _(Pl).min(1).max(16).optional(),
  attachMissingMcp: v().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
class Se extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const go = /[\u0000-\u001f\u007f]/, Ci = /[;|&$`<>(){}[\]!*?~"']/, $l = /[/\\]|\.\.|^\.+$/, wl = /\s+-/, Dl = /\s/, Xo = 128, Ll = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function Ai(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (go.test(e))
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
  } : t.length > Xo ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Xo} 个字符。`
  } : $l.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Ll
  } : t.startsWith("-") || wl.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头或包含内嵌参数开关。"
  } : Ci.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function mt(e) {
  const t = Ai(e);
  if (!t.ok)
    throw new Se({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function at(e) {
  return typeof e == "string" && Dl.test(e) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的标识参数：不允许包含空白字符。"
  } : Ai(e);
}
function se(e) {
  const t = at(e);
  if (!t.ok)
    throw new Se({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Io(e) {
  if (typeof e != "string")
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (go.test(e))
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Ci.test(t))
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const Fl = [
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
], Ul = Object.freeze(
  Fl.map((e) => {
    const t = Nl.parse(e);
    for (const o of t.members)
      mt(o.defaultName);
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
function gp(e) {
  return Ul.find((t) => t.templateId === e);
}
function Ip(e, t, o) {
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
    `@${c} 请先读取当前 Video Studio 工程（ovs_get_active_session），在预算上限内直接调用工具检索生成素材并按 V1/V2/A1/A2/S1 多轨落轨剪辑成片；交接成员必显式 @成员名 唤醒，严禁纯文字空转。`
  ].join(`
`);
  return yi.parse({
    suggestedGroupName: n,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const _p = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function Sp(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${mt(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function _o(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || go.test(t))
    throw new Se({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (po(t))
    throw new Se({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function vp(e) {
  const t = mt(e.name), o = _o(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Io(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(o)}${n ? ` --worktree ${JSON.stringify(n)}` : ""}`;
}
function bp(e) {
  const t = mt(e.name), o = _o(e.purpose), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Io(e.worktreeSelector) : void 0;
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
function kp(e) {
  const t = mt(e.groupName), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? Io(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new Se({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const n = e.members.map((s, c) => {
    const i = mt(s.name), d = _o(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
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
const Bl = /^(?:chat:)?(?:orca_session_id:)?/i, Zl = /^bot-group-member-/i;
function ot(e) {
  return e.replace(Bl, "");
}
function Ca(e) {
  return Zl.test(ot(e.trim()));
}
function So(e, t = {}) {
  if (!e || /\s/.test(e)) return !1;
  const o = t.allowSessionPrefix ? ot(e) : e, n = at(o);
  return n.ok && n.value === o;
}
const j = (e = "identifier", t = 128) => a().min(1).max(t).refine((o) => So(o), `Invalid ${e}`), vo = (e = "sessionId") => a().min(1).max(144).refine(
  (t) => So(t, { allowSessionPrefix: !0 }),
  `Invalid ${e}`
), Ti = (e = 160) => a().min(1).max(e).refine((t) => So(t), "Invalid modelId"), Vl = a().min(1).max(1024).refine(
  (e) => !/[\0\r\n]/.test(e) && !e.trimStart().startsWith("-") && !/(?:^|[/\\])\.\.(?:$|[/\\])/.test(e) && !vt(e),
  "Invalid attachmentPath"
), Mt = b([
  "low",
  "medium",
  "high",
  "xhigh"
]), Gl = p({
  id: a().min(1),
  label: a().min(1),
  isLocal: v(),
  reachable: v(),
  appVersion: a().min(1).optional()
}).strict(), Hl = p({
  agentId: a().min(1),
  displayName: a().min(1),
  isDefault: v(),
  supportsExplicitModelFlag: v()
}).strict(), jl = p({
  modelId: a().min(1),
  label: a().min(1),
  isDefault: v(),
  efforts: _(Mt),
  defaultEffort: Mt.optional(),
  effortsKnown: v().optional()
}).strict(), Kl = b([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), zl = p({
  sessionId: a().min(1),
  title: a(),
  isHome: v(),
  isGroupReadonlyProxy: v(),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: Mt.optional(),
  state: Kl,
  lastActivityAtIso: a().min(1)
}).strict(), ql = p({
  environmentId: j("environmentId"),
  memberId: j("memberId"),
  preferredSessionId: vo("preferredSessionId").optional(),
  agentId: j("agentId", 64).optional(),
  modelId: Ti(160).optional(),
  effort: Mt.optional(),
  rotateOnModelChange: v().optional(),
  forceNewSession: v().optional(),
  sessionTitle: a().min(1).max(200).optional(),
  projectContextHeader: a().max(1024).optional()
}).strict(), Wl = b([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), Ei = p({
  kind: Wl,
  labelZh: a().min(1),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: Mt.optional()
}).strict(), Yl = p({
  ok: E(!0),
  session: zl,
  coldStarted: v(),
  rotatedForModelChange: v(),
  contextHeaderToInject: a().max(1024).optional()
}).strict(), Xl = p({
  ok: E(!1),
  errorCode: a().min(1),
  error: a().min(1),
  recoverableActions: _(Ei).optional()
}).strict(), yp = Ce("ok", [
  Yl,
  Xl
]), Cp = p({
  ok: v(),
  sessionId: a().min(1),
  title: a(),
  error: a().optional()
}).strict(), xi = b(["queue", "steer_now"]), Ql = p({
  environmentId: j("environmentId"),
  memberId: j("memberId").optional(),
  sessionId: vo("sessionId"),
  text: a().max(16e3),
  deliveryMode: xi.default("queue"),
  retryRequestId: j("retryRequestId").optional(),
  projectContextHeader: a().max(1024).optional(),
  attachmentPaths: _(Vl).max(16).optional(),
  skillId: Bo.optional(),
  selectedSkillId: Bo.optional()
}).strict().refine(
  (e) => e.selectedSkillId === void 0 || e.skillId === void 0 || e.selectedSkillId === e.skillId,
  {
    message: "Conflicting selectedSkillId and skillId",
    path: ["skillId"]
  }
), Jl = p({
  ok: E(!0),
  requestId: a().min(1),
  sessionId: a().min(1),
  deliveryMode: xi,
  replayed: v().optional(),
  replyText: a().optional()
}).strict(), em = p({
  ok: E(!1),
  errorCode: a().min(1),
  error: a().min(1),
  requestId: a().min(1).optional(),
  recoverableActions: _(Ei)
}).strict(), Ap = Ce("ok", [
  Jl,
  em
]), tm = Ce("kind", [
  p({
    kind: E("decision_gate"),
    environmentId: j("environmentId"),
    gateId: j("gateId"),
    resolution: a().min(1).max(4e3),
    retryRequestId: j("retryRequestId").optional()
  }).strict(),
  p({
    kind: E("worker_permission"),
    environmentId: j("environmentId"),
    dispatchId: j("dispatchId"),
    approvalId: j("approvalId"),
    decision: b(["approve", "deny"]),
    reason: a().min(1).max(2e3),
    retryRequestId: j("retryRequestId").optional()
  }).strict(),
  p({
    kind: E("chat_waiting_reply"),
    environmentId: j("environmentId"),
    sessionId: vo("sessionId"),
    replyText: a().min(1).max(8e3),
    retryRequestId: j("retryRequestId").optional()
  }).strict()
]), Tp = p({
  ok: v(),
  kind: b(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), Ep = p({
  skillId: a().min(1),
  name: a().min(1),
  description: a(),
  source: b(["builtin", "host"]),
  providers: _(a().min(1)).optional()
}).strict(), am = p({
  roleSlug: j("roleSlug", 64),
  displayName: a().trim().min(1).max(80),
  purpose: a().trim().min(1).max(500),
  agentId: j("agentId", 64).optional(),
  modelId: Ti(128).optional(),
  skills: _(j("skill", 80)).max(24).optional()
}).strict(), xp = p({
  teamId: j("teamId", 64),
  teamName: a().trim().min(1).max(100),
  environmentId: j("environmentId").default("local"),
  projectPath: a().min(1).nullable().optional(),
  projectId: j("projectId").optional(),
  roles: _(am).min(1).max(8)
}).strict(), om = p({
  roleSlug: a().min(1),
  displayName: a().min(1),
  roleDir: a().min(1),
  soulPath: a().min(1),
  registeredInOrca: v(),
  repoAddError: a().optional()
}).strict(), Rp = p({
  ok: v(),
  teamId: a().min(1),
  teamName: a().min(1),
  roles: _(om),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), Np = p({
  ok: v(),
  botId: a().min(1),
  soulPath: a().min(1),
  editableBody: a(),
  lockedRedLines: a(),
  redLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  installedSkills: _(a()),
  hasVideoStudioMcp: v(),
  error: a().optional()
}).strict(), Mp = p({
  botId: j("botId"),
  editableBody: a().max(48e3),
  expectedRedLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  enabledSkills: _(j("skill", 80)).max(24).optional()
}).strict(), Op = p({
  ok: v(),
  botId: a().min(1),
  soulPath: a().optional(),
  redLinesSha256: a().optional(),
  installedSkills: _(a()).optional(),
  errorCode: a().optional(),
  messageZh: a().min(1)
}).strict(), nm = ["video-studio"], im = b(nm), Pp = p({
  environmentId: j("environmentId").default("local"),
  botId: j("botId"),
  action: b(["add", "rm"]),
  toolName: im.default("video-studio")
}).strict(), $p = p({
  ok: v(),
  botId: a().min(1),
  action: b(["add", "rm"]),
  toolName: a().min(1),
  hasVideoStudioMcp: v(),
  messageZh: a().min(1),
  error: a().optional()
}).strict();
function wp(e) {
  const o = (e.projectPath?.trim() || e.projectId?.trim() || "untitled-project").replace(/[\r\n\0"]+/g, "_"), n = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop";
  return `[OVS-Context: project="${o}" rev=${n} carrier="${r}"]`;
}
const sm = /^##\s+Red\s*Lines\b[^\n]*$/im, rm = /^##\s+/m, dm = /^#{1,6}\s+Red\s*Lines\b/im, Dp = /^#{1,6}\s+Red\s*Lines\b/gim, cm = /^[ \t]*(`{3,}|~{3,})(.*)$/;
function Lp(e) {
  return dm.test(e);
}
function Fp(e) {
  let t = null, o = 0;
  for (const n of e.replace(/\r\n/g, `
`).split(`
`)) {
    const r = cm.exec(n);
    if (!r) continue;
    const s = r[1], c = r[2] ?? "", i = s[0];
    t === null ? (t = i, o = s.length) : i === t && s.length >= o && c.trim().length === 0 && (t = null, o = 0);
  }
  return t !== null;
}
function Up(e) {
  const t = e.replace(/\r\n/g, `
`), o = sm.exec(t);
  if (!o || o.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: pe("")
    };
  const n = o.index, r = n + o[0].length, s = t.slice(r), c = rm.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(n, i).trim(), l = t.slice(0, n).trimEnd(), m = t.slice(i).trimStart();
  return {
    editableBody: [l, m].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: pe(d)
  };
}
function Bp(e, t) {
  const o = e.replace(/\r\n/g, `
`).trimEnd(), n = t.replace(/\r\n/g, `
`).trim();
  return n ? o ? `${o}

${n}
` : `${n}
` : o ? `${o}
` : "";
}
function vt(e) {
  return po(e) || /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----/i.test(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const lm = Object.freeze([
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
  ...da.map((e) => ({
    skillId: e.skillId,
    name: e.skillId,
    description: `${e.labelZh}：${e.descriptionZh}`,
    source: "builtin"
  }))
]);
function Zp(e = {}) {
  const t = e.environments ? e.environments.map((i) => Gl.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], o = e.engines ? e.engines.map((i) => Hl.parse(i)) : [], n = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      n.set(
        i,
        d.map((l) => jl.parse(l))
      );
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let c = 0;
  return {
    providerId: "standalone",
    async listEnvironments() {
      return [...t];
    },
    async listInstalledEngines(i) {
      return se(i), [...o];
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
      const d = ql.parse(i), l = se(d.environmentId), m = se(d.memberId), h = d.preferredSessionId ? se(ot(d.preferredSessionId)) : void 0;
      if (d.agentId && o.length > 0) {
        const C = se(d.agentId);
        if (!o.find((S) => S.agentId === C)) {
          const S = o.find((N) => N.isDefault) ?? o[0];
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
        const C = h ? u.find(
          (R) => R.session.sessionId === h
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
      const g = (/* @__PURE__ */ new Date()).toISOString(), I = `standalone_${m}_${c}`, y = d.agentId ?? o.find((C) => C.isDefault)?.agentId ?? o[0]?.agentId ?? "standalone-builtin", A = {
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
        ot(d)
      );
      if (Ca(m))
        return {
          ok: !1,
          sessionId: m,
          title: l,
          error: "群代理会话为只读会话，不允许重命名"
        };
      const h = l.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
      if (!h || h.startsWith("-") || vt(h))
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
      const d = Ql.parse(i);
      se(d.environmentId);
      const l = se(
        ot(d.sessionId)
      );
      if (Ca(l))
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
      const h = `req_standalone_${c}`, u = (/* @__PURE__ */ new Date()).toISOString(), g = /^(\[OVS-Turn:[^\]\r\n]+\])\s*([\s\S]*)$/.exec(d.text), I = d.projectContextHeader ? g ? `${g[1]} ${d.projectContextHeader}

${g[2]}` : `${d.projectContextHeader}

${d.text}` : d.text;
      m.turns.push({
        requestId: h,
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
        requestId: h,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ...y?.replyText !== void 0 ? { replyText: y.replyText } : {}
      };
      return s.set(h, A), A;
    },
    async resolveRuntimeApproval(i) {
      const d = tm.parse(i);
      se(d.environmentId);
      const l = e.knownApprovalIds ? new Set(e.knownApprovalIds) : null;
      if (d.kind === "decision_gate") {
        const I = at(d.gateId), y = d.resolution.replace(/\0/g, "").trim();
        return !I.ok || l && !l.has(I.value) || !y || y.startsWith("-") || vt(y) ? {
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
        const I = at(d.dispatchId), y = at(d.approvalId), A = d.reason.replace(/\0/g, "").trim();
        return !I.ok || !y.ok || l && !l.has(y.value) || !A || A.startsWith("-") || vt(A) ? {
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
      const m = ot(d.sessionId), h = at(m), u = d.replyText.replace(/\0/g, "").trim(), g = h.ok ? r.get(h.value) : void 0;
      return !h.ok || Ca(h.value) || !g || g.session.state === "closed" || !u || u.startsWith("-") || vt(u) ? {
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
      return se(i), [...e.skills ?? lm];
    }
  };
}
function La(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((o) => La(o));
  const t = {};
  for (const [o, n] of Object.entries(e))
    t[o] = La(n);
  return t;
}
function st(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : La(e);
}
function _e(e) {
  return st(e);
}
class Vp {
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
    this._current = _e(t), this._maxDepth = n, this._now = o.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return _e(this._current);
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
    const n = _e(o), r = _e(this._current), s = _e(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: n,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, _e(this._current);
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
    return t ? (this._redoStack.push(t), this._current = _e(t.before), _e(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = _e(t.after), _e(this._current)) : null;
  }
  reset(t) {
    this._current = _e(t), this._undoStack = [], this._redoStack = [];
  }
}
const mm = "tl_main", Aa = (e, t, o) => ({
  id: e,
  name: t,
  kind: o,
  clips: [],
  markers: [],
  muted: !1,
  solo: !1,
  locked: !1,
  volumeDb: 0
}), um = () => [
  Aa("trk_v1", "V1 主画面", "video"),
  Aa("trk_a1", "A1 音频", "audio"),
  Aa("trk_s1", "S1 字幕", "subtitle")
], la = (e) => {
  const t = e.trim();
  if (!t || t.length > 160) throw new Error("Timeline name must be 1..160 chars");
  return t;
}, bo = (e, t) => {
  const o = t?.trim() || "tl";
  if (!e.has(o))
    return e.add(o), o;
  let n = 2;
  for (; e.has(`${o}_${n}`); ) n += 1;
  const r = `${o}_${n}`;
  return e.add(r), r;
}, He = (e, t, o) => ({
  ...e,
  timelines: o,
  activeTimelineId: t.id,
  settings: t.settings,
  tracks: t.tracks,
  playhead: t.playhead,
  selectedClipId: t.selectedClipId ?? null
});
function ma(e) {
  return e.activeTimelineId ?? e.timelines?.[0]?.id ?? mm;
}
function Ri(e) {
  return e.timelines?.length ? e.timelines : [{
    id: ma(e),
    name: "主时间轴",
    settings: e.settings,
    tracks: e.tracks,
    playhead: e.playhead,
    selectedClipId: e.selectedClipId ?? null,
    createdAt: e.createdAt,
    updatedAt: e.updatedAt
  }];
}
function ua(e) {
  const t = e.timelines;
  if (!t?.length) return e;
  const o = e.activeTimelineId ?? t[0].id, n = Math.max(0, t.findIndex((i) => i.id === o)), r = t[n], s = e.selectedClipId ?? null;
  if (e.activeTimelineId === r.id && r.settings === e.settings && r.tracks === e.tracks && r.playhead === e.playhead && (r.selectedClipId ?? null) === s) return e;
  const c = t.slice();
  return c[n] = { ...r, settings: e.settings, tracks: e.tracks, playhead: e.playhead, selectedClipId: s }, { ...e, timelines: c, activeTimelineId: r.id };
}
function pa(e) {
  const t = ua(e);
  if (t.timelines?.length)
    return { doc: t, tls: t.timelines.slice(), activeId: t.activeTimelineId ?? t.timelines[0].id };
  const o = ma(t), n = {
    id: o,
    name: "主时间轴",
    settings: t.settings,
    tracks: t.tracks,
    playhead: t.playhead,
    selectedClipId: t.selectedClipId ?? null,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt
  };
  return { doc: t, tls: [n], activeId: o };
}
function Gp(e, t) {
  const { doc: o, tls: n, activeId: r } = pa(e), s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = new Set(n.map((h) => h.id)), i = bo(c, t.id ?? `tl_${n.length + 1}`), d = ko.parse({ ...o.settings, ...t.settings }), l = Ni.parse({
    id: i,
    name: la(t.name),
    settings: d,
    tracks: t.tracks ? st(t.tracks) : um(),
    playhead: $(0, d.fps),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  }), m = [...n, l];
  if (t.switchTo === !1) {
    const h = m.find((u) => u.id === r) ?? m[0];
    return He(o, h, m);
  }
  return He(o, l, m);
}
function Hp(e, t, o) {
  const { doc: n, tls: r, activeId: s } = pa(e), c = r.findIndex((I) => I.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = r[c], d = o?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((I) => I.id)), m = bo(l, o?.id ?? `${i.id}_copy`), h = la((o?.name ?? `${i.name} 副本`).slice(0, 160)), u = { ...st(i), id: m, name: h, createdAt: d, updatedAt: d }, g = [...r.slice(0, c + 1), u, ...r.slice(c + 1)];
  if (o?.switchTo === !1) {
    const I = g.find((y) => y.id === s) ?? g[0];
    return He(n, I, g);
  }
  return He(n, u, g);
}
function jp(e, t) {
  const o = ua(e);
  if (!o.timelines?.length) {
    if (t === ma(o)) return o;
    throw new Error(`Timeline not found: ${t}`);
  }
  const n = o.timelines.find((r) => r.id === t);
  if (!n) throw new Error(`Timeline not found: ${t}`);
  return He(o, n, o.timelines);
}
function Kp(e, t, o) {
  const n = la(o), { doc: r, tls: s } = pa(e), c = s.findIndex((d) => d.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = (/* @__PURE__ */ new Date()).toISOString();
  return s[c] = { ...s[c], name: n, updatedAt: i }, { ...r, timelines: s, activeTimelineId: r.activeTimelineId ?? s[0].id };
}
function zp(e, t) {
  const o = e.timelines;
  if (!o || o.length <= 1) throw new Error("Cannot delete the last remaining timeline");
  const n = ua(e), r = n.timelines, s = r.findIndex((d) => d.id === t);
  if (s < 0) throw new Error(`Timeline not found: ${t}`);
  const c = r.filter((d) => d.id !== t), i = n.activeTimelineId === t ? c[Math.min(s, c.length - 1)] : c.find((d) => d.id === n.activeTimelineId) ?? c[0];
  return He(n, i, c);
}
function qp(e, t, o) {
  const { doc: n, tls: r, activeId: s } = pa(e), c = ua(t), i = Ri(c), d = o?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((S) => S.id)), m = o?.namePrefix?.trim(), h = i.map((S) => {
    const N = st(S), x = bo(l, N.id), T = m ? `${m} ${N.name}` : N.name;
    return { ...N, id: x, name: la(T.slice(0, 160)), updatedAt: d };
  }), u = new Set(n.luts.map((S) => S.id)), g = [...n.luts, ...c.luts.filter((S) => !u.has(S.id)).map(st)], I = new Set(n.nodeGraphs.map((S) => S.id)), y = [...n.nodeGraphs, ...c.nodeGraphs.filter((S) => !I.has(S.id)).map(st)], A = [...r, ...h], C = { ...n, luts: g, nodeGraphs: y }, R = o?.switchTo === !1 ? A.find((S) => S.id === s) ?? A[0] : h[0];
  return He(C, R, A);
}
const ko = p({
  width: f().int().positive(),
  height: f().int().positive(),
  fps: f().finite().positive().min(dt).max(Tt),
  sampleRate: f().int().positive().default(48e3),
  colorSpace: b(["rec709", "srgb", "p3"]).default("rec709")
}), Ni = p({
  id: a().min(1),
  name: a().trim().min(1).max(160),
  settings: ko,
  tracks: _(Ha),
  playhead: ee,
  selectedClipId: a().min(1).nullable().optional(),
  createdAt: a().min(1),
  updatedAt: a().min(1),
  metadata: Z(a(), re()).optional()
}), De = p({
  schemaVersion: E(Pe),
  id: a().min(1),
  name: a().min(1),
  revision: V,
  settings: ko,
  tracks: _(Ha),
  timelines: _(Ni).min(1).optional(),
  activeTimelineId: a().min(1).optional(),
  nodeGraphs: _(kn),
  luts: _(Ya),
  generationBatches: _(Ps),
  exportManifests: _(Zd),
  playhead: ee,
  selectedClipId: a().min(1).nullable().optional(),
  createdAt: a().min(1),
  updatedAt: a().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: _(qa).optional(),
  consistencyLocks: _(vn).optional(),
  voiceProfiles: _(ja).optional(),
  audioMixSpec: Ka.optional(),
  avSyncAnchors: _(In).optional(),
  referenceBreakdown: _r.optional(),
  brandReplicationBrief: Sr.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: _(Hs).optional(),
  botActions: _(js).optional(),
  pendingBotPatches: _(be).optional(),
  orcaConnection: Js.optional(),
  githubBinding: tr.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: ia.optional(),
  conflictSessions: _(it).optional(),
  conflictAuditLog: _(Dn).optional(),
  conflictSnapshots: _(Ln).optional(),
  rolledBackAuditIds: _(a().min(1)).optional(),
  permissionMode: ut.optional(),
  budgetGuard: $e.optional(),
  costLedger: _(Hn).optional(),
  stepFingerprintCache: _(jn).optional(),
  pendingNeedsMeCards: _(me).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: _(Yn).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: no.optional(),
  cycleSpentUsd: f().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: _(a().min(1)).optional(),
  defaultResponderBotId: a().min(1).nullable().optional(),
  collaborationRoom: cl.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: a().min(1).nullable().optional()
});
function Wp(e = {}) {
  const { name: t = "未命名工程", fps: o = 30, width: n = 1920, height: r = 1080, permissionMode: s } = e, c = (/* @__PURE__ */ new Date()).toISOString(), i = globalThis.crypto?.randomUUID?.(), d = Xa("lut_rec709_clean", "Rec709 Clean Identity", 2), l = (m, h, u) => ({
    id: m,
    name: h,
    kind: u,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return De.parse({
    schemaVersion: Pe,
    id: `proj_${i ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`,
    name: t,
    revision: 1,
    settings: { width: n, height: r, fps: o, sampleRate: 48e3, colorSpace: "rec709" },
    tracks: [l("trk_v1", "V1 主画面", "video"), l("trk_a1", "A1 音频", "audio"), l("trk_s1", "S1 字幕", "subtitle")],
    luts: [d],
    nodeGraphs: [{
      id: "graph_primary_grade",
      name: "Primary Grade + Clean Identity",
      nodes: [
        { id: "node_in", kind: "input", label: "Clip Input", position: { x: 40, y: 120 }, enabled: !0, params: { sourceSlot: "primary" } },
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: bn },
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
    playhead: $(0, o),
    selectedClipId: null,
    createdAt: c,
    updatedAt: c
  });
}
function Yp(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", o = e.name ?? "Orca Product Launch — 15s Promo", n = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(n)), d = i * 4, l = i * 6, m = i * 5, h = d + l + m, u = Xa(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), g = "graph_hero_grade", I = {
    schemaVersion: Pe,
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
              ...bn,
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
              $(0, n),
              $(d, n)
            ),
            timelineStart: $(0, n),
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
              $(0, n),
              $(l, n)
            ),
            timelineStart: $(d, n),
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
                time: $(d + i * 2, n),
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
              $(0, n),
              $(m, n)
            ),
            timelineStart: $(d + l, n),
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
              $(0, n),
              $(l, n)
            ),
            timelineStart: $(d, n),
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
              $(0, n),
              $(h, n)
            ),
            timelineStart: $(0, n),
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
                time: $(0, n),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: $(i * 2, n),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: $(d, n),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: $(d + l, n),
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
              $(0, n),
              $(h, n)
            ),
            timelineStart: $(0, n),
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
                  $(0, n),
                  $(d, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: B(
                  $(d, n),
                  $(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: B(
                  $(d + l, n),
                  $(m, n)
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
    playhead: $(d, n),
    selectedClipId: "clip_hero",
    createdAt: c,
    updatedAt: c
  };
  return De.parse(I);
}
const Qo = Object.freeze({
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
function je(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => je(i)).join(" + ");
  const o = t.startsWith("clip:") ? t.slice(5) : t, n = Qo[o] ?? Qo[o.toLowerCase()];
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
const Xp = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", Qp = [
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
class Ta extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, o, n, r) {
    super(n), this.name = "BotPatchApplyError", this.statusCode = t, this.code = o, r !== void 0 && (this.trackId = r);
  }
}
function pm(e, t) {
  const o = [], n = /* @__PURE__ */ new Set(), r = (i) => {
    !i || n.has(i.id) || (n.add(i.id), o.push(i));
  }, s = Mi(e, t.trackId);
  r(s);
  const c = t.clipId ?? X(t.payload.clipId);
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
function yo(e) {
  return JSON.parse(JSON.stringify(e));
}
function Mi(e, t) {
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
function Q(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function X(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function Oi(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, o) => t.timelineStart.value - o.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const o = e.clips[t - 1], n = e.clips[t], r = o.timelineStart.value + o.sourceRange.duration.value;
      n.timelineStart.value < r && (n.timelineStart = $(r, n.timelineStart.rate));
    }
  }
}
function fm(e, t, o) {
  const n = t.payload, r = t.clipId ?? X(n.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = X(n.name);
  c && (s.name = c);
  const i = X(n.activeTakeId) ?? X(n.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = yo(l.mediaRef);
    }
  }
  const d = n.mediaRef;
  if (d && typeof d == "object") {
    const l = d, m = X(l.uri), h = l.kind;
    if (m && (h === "video" || h === "audio" || h === "image" || h === "generated" || h === "missing")) {
      const u = {
        uri: m,
        kind: h,
        ...X(l.mimeType) ? { mimeType: X(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = X(n.mediaUri) ?? X(n.uri);
    if (l) {
      const m = n.mediaKind, h = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: h,
        ...X(n.mimeType) ? { mimeType: X(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: o.authorBotId,
    lastBotPatchId: o.patchId
  };
}
function hm(e, t, o) {
  const n = t.payload, r = t.clipId ?? X(n.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const c = Q(n.durationFrames), i = Q(n.durationSec) ?? Q(n.newDurationSec), d = Q(n.sourceStartFrames), l = Q(n.sourceStartSec), m = Q(n.timelineStartFrames), h = Q(n.timelineStartSec);
  if (c !== void 0) {
    const u = Math.max(1, Math.round(c));
    s.sourceRange = B(
      s.sourceRange.startTime,
      $(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = Ne(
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
    const u = Ne(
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
      o
    );
  else if (h !== void 0 && h >= 0) {
    const u = Ne(h, o);
    s.timelineStart = $(Math.max(0, u.value), o);
  }
  Oi(e);
}
function gm(e, t) {
  const o = e.settings.fps, n = t.payload, r = n.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, Ne(d, o).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const m = fe(l.time);
          c.push(Math.max(0, Ne(m, o).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function Im(e, t, o, n) {
  const r = e.settings.fps, s = gm(e, o), c = Q(o.payload.toleranceSec), i = Q(o.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], m = t.clips[d];
      if (o.clipId && m.id !== o.clipId && l.id !== o.clipId)
        continue;
      const h = m.timelineStart.value;
      let u, g = Number.POSITIVE_INFINITY;
      for (const N of s) {
        const x = Math.abs(N - h);
        x < g && x <= i && (g = x, u = N);
      }
      if (u === void 0 || u === h)
        continue;
      const I = l.timelineStart.value + 1, y = m.timelineStart.value + m.sourceRange.duration.value, A = y - 1, C = Math.max(I, Math.min(A, u));
      if (C < I || C > A)
        continue;
      const R = C - l.timelineStart.value, S = y - C;
      R >= 1 && S >= 1 && (l.sourceRange = B(
        l.sourceRange.startTime,
        $(R, l.sourceRange.duration.rate)
      ), m.timelineStart = $(C, r), m.sourceRange = B(
        m.sourceRange.startTime,
        $(S, m.sourceRange.duration.rate)
      ));
    }
    Oi(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function _m(e, t, o) {
  const n = e.settings.fps, r = o.payload, s = t.kind === "subtitle" ? t : e.tracks.find((x) => x.kind === "subtitle") ?? t, c = o.clipId ?? X(r.clipId), i = c ? s.clips.find((x) => x.id === c) : s.clips[0];
  if (!i)
    return;
  const d = X(r.cueId) ?? X(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = X(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, h = i.sourceRange.duration.value, u = m + h, g = Q(r.startFrames) ?? (Q(r.startSec) !== void 0 ? Ne(Q(r.startSec), n).value : m), I = Q(r.durationFrames) ?? (Q(r.durationSec) !== void 0 ? Ne(Q(r.durationSec), n).value : Q(r.endFrames) !== void 0 ? Q(r.endFrames) - g : Q(r.endSec) !== void 0 ? Ne(Q(r.endSec), n).value - g : Math.min(h, Math.max(1, Math.round(n * 2)))), y = Math.max(
    m,
    Math.min(u - 1, Math.round(g))
  ), A = Math.max(1, u - y), C = Math.max(1, Math.min(A, Math.round(I))), R = X(r.speaker), S = {
    id: d,
    range: B(
      $(y, n),
      $(C, n)
    ),
    text: l,
    ...R ? { speaker: R } : {}
  }, N = i.subtitleCues.findIndex((x) => x.id === d);
  N >= 0 ? i.subtitleCues[N] = S : i.subtitleCues.push(S);
}
function Sm(e, t, o, n) {
  const r = t.payload, s = t.clipId ?? X(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...yo(r),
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
function Co(e, t, o = {}) {
  const n = be.parse(t);
  if (n.mode !== "human_confirmed_apply")
    throw new Ta(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${n.patchId}' has mode '${n.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (n.expectedRevision !== e.revision)
    throw new Ta(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const i of n.timelineEdits) {
      const d = pm(
        e.tracks,
        i
      );
      for (const l of d)
        if (l.locked)
          throw new Ta(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = V.parse(e.revision + 1), s = o.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = yo(e);
  if (n.gradeParams) {
    const i = n.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((m) => m.clips).find((m) => m.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((m) => m.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const h = l.nodes.find((u) => u.kind === "lut_3d");
      h && h.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? h.params.lutId = null : (c.luts.some((u) => u.id === i.lutId) || c.luts.push(Xa(i.lutId, i.lutId, 2)), h.params.lutId = i.lutId)), i.lutStrength !== void 0 && (h.params.intensity = i.lutStrength));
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
      const d = Mi(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            fm(d, i, n);
            break;
          case "trim_clip":
            hm(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            Im(c, d, i, s);
            break;
          case "upsert_subtitle":
            _m(c, d, i);
            break;
          case "apply_ae_template":
            Sm(d, i, n, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== n.patchId
  )), c.revision = r, c.updatedAt = s, De.parse(c);
}
function rt(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      rt(t);
  else
    for (const t of Object.keys(e))
      rt(e[t]);
  return e;
}
function vm(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), o = t(e.avSyncAndBeatScore), n = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * o + 0.25 * n + 0.25 * r + 0.2 * s - i)
    )
  );
  return wn.parse({
    avSyncAndBeatScore: o,
    assetConsistencyScore: n,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function oe(e) {
  return JSON.parse(JSON.stringify(e));
}
function bm(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const o = t.timelineEdits?.find((n) => n.clipId)?.clipId;
  return o || (e.selectedClipId ?? e.tracks.find((n) => n.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function km(e) {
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
function Ot(e, t) {
  const o = [], n = bm(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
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
    const d = km(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : n);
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
function ym(e, t) {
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
function Cm(e, t) {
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
function Am(e, t) {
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
function Fa(e, t, o, n, r) {
  const s = Cm(e, t), c = s.hasDestructiveDelete || n?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || n?.hasNarrativeRewrite === !0, d = [...n?.hardViolations ?? []];
  let l = 76, m = 78, h = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const x = t.gradeParams.exposure ?? 0, T = t.gradeParams.saturation ?? 1;
    (Math.abs(x) > 1.5 || T > 1.8) && (m -= 14);
  }
  t.audioMixParams && (h += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (h += 4), t.audioMixParams.duckingEnabled && (h += 4));
  let g = !1, I = !1;
  for (const x of t.timelineEdits ?? []) {
    const T = x.payload;
    if (T.avDriftFrames !== void 0 && Number(T.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (T.createsGap === !0 || Number(T.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), T.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), T.truePeakDbtp !== void 0 && Number(T.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), x.action === "snap_to_beats" && (g = !0, l += 16), x.action === "trim_clip") {
      const w = typeof T.durationSec == "number" ? T.durationSec : typeof T.durationFrames == "number" ? T.durationFrames / Math.max(1, e.settings.fps) : void 0;
      w !== void 0 && w > 0 ? (I = !0, l += 10) : w !== void 0 && w <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    x.action === "upsert_subtitle" && (u += 10), x.action === "replace_clip" && (m += 6);
  }
  try {
    const T = Co(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((w) => w.kind === "video");
    if (T && T.clips.length >= 2) {
      const w = [...T.clips].sort(
        (M, k) => M.timelineStart.value - k.timelineStart.value
      );
      for (let M = 1; M < w.length; M += 1) {
        const k = w[M - 1].timelineStart.value + w[M - 1].sourceRange.duration.value;
        w[M].timelineStart.value > k + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const y = r?.allowHybridSynergy ?? !0;
  o === "hybrid_merged" && y && d.length === 0 && !c && !i && t.gradeParams && (g || I || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), h = Math.max(h, 92), u = Math.max(u, 91));
  const A = n?.avSyncAndBeatScore ?? l, C = n?.assetConsistencyScore ?? m, R = n?.broadcastAudioScore ?? h;
  let S = n?.narrativeIntegrityScore ?? u;
  return c && (S = Math.min(S, 52)), i && (S = Math.min(S, 55)), { score: vm({
    avSyncAndBeatScore: A,
    assetConsistencyScore: C,
    broadcastAudioScore: R,
    narrativeIntegrityScore: S,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function Jo(e, t, o) {
  const n = Ot(e, t), r = Ot(e, o);
  if (!Am(n, r))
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
    patchId: `hybrid_${pe(`${t.patchId}:${o.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${o.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? je(t.authorBotId)} 与 ${o.summaryZh ?? je(o.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? o.targetAnchor
  });
  try {
    return Co(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function Pi(e, t, o, n) {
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
function le(e, t = {}) {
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
        labelZh: `采用 ${l.authorBotIds.map((m) => je(m)).join(" + ")}（${l.score.weightedTotal}分）`,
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
function Tm(e, t, o = {}) {
  const n = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((x) => be.parse(x)), s = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = ia.parse(
    e.autoApprovePolicy ?? Ma
  ), i = [];
  let d = !1;
  for (const x of r)
    i.push(...Ot(e, x)), x.expectedRevision !== e.revision && (d = !0);
  const l = ym(i, d), m = [];
  if (r.forEach((x, T) => {
    const w = T === 0 ? "bot_a" : "bot_b", M = o.scoreHintsByPatchId?.[x.patchId], k = Fa(e, x, w, M);
    m.push(
      Jt.parse({
        candidateId: `cand_${x.patchId}`,
        origin: w,
        authorBotIds: [x.authorBotId],
        hasDestructiveDelete: k.hasDestructiveDelete,
        hasNarrativeRewrite: k.hasNarrativeRewrite,
        score: k.score,
        summaryZh: x.summaryZh ?? `${je(x.authorBotId)} 提案`,
        patchPayload: x
      })
    );
  }), r.length >= 2) {
    let x = Jo(e, r[0], r[1]);
    if (x && r.length > 2)
      for (let T = 2; T < r.length; T += 1) {
        const w = Jo(e, x, r[T]);
        w && (x = w);
      }
    if (x) {
      const T = Fa(
        e,
        x,
        "hybrid_merged",
        o.hybridScoreHint
      );
      m.push(
        Jt.parse({
          candidateId: `cand_${x.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((w) => w.authorBotId))],
          hasDestructiveDelete: T.hasDestructiveDelete,
          hasNarrativeRewrite: T.hasNarrativeRewrite,
          score: T.score,
          summaryZh: x.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: x
        })
      );
    }
  }
  m.sort((x, T) => T.score.weightedTotal !== x.score.weightedTotal ? T.score.weightedTotal - x.score.weightedTotal : x.origin === "hybrid_merged" && T.origin !== "hybrid_merged" ? -1 : T.origin === "hybrid_merged" && x.origin !== "hybrid_merged" ? 1 : x.candidateId.localeCompare(T.candidateId));
  const h = m.every(
    (x) => x.score.weightedTotal < 70 || x.score.hardViolations.length > 0
  ), u = m[0], g = m[1], I = g ? u.score.weightedTotal - g.score.weightedTotal : u.score.weightedTotal, { rationaleZh: y, failingQcItemsZh: A } = Pi(
    m,
    h,
    I,
    c
  ), C = o.conflictId ?? `conf_${pe(`${e.id}:${e.revision}:${r.map((x) => x.patchId).join("|")}`).slice(0, 10)}`, R = h ? "all_fail_qc" : I < c.minLeadMargin ? "escalated_manual" : "open", S = it.parse({
    conflictId: C,
    domains: l,
    baseRevision: e.revision,
    status: R,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: h ? null : u.candidateId,
    leadMargin: I,
    rationaleZh: y,
    ...A ? { failingQcItemsZh: A } : {},
    ...o.cascadingEvents && o.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...o.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), N = le(S, {
    createdAtIso: s
  });
  return {
    session: S,
    needsMeCard: N,
    elapsedMs: Date.now() - n
  };
}
function Jp(e, t, o, n = {}) {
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
  return Tm(e, Array.from(c.values()), {
    ...n,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const Em = p({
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
function xm(e, t) {
  return t.some((o) => e.has(o.clipId));
}
function ef(e, t) {
  const o = Em.safeParse(t);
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
  const d = it.safeParse(i);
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
  const m = ia.safeParse(
    e.autoApprovePolicy ?? Ma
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
  const h = m.success ? m.data : Ma, u = l.candidates.map(
    (L) => {
      const ae = be.parse(L.patchPayload), ft = L.origin === "hybrid_merged" && L.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, ze = Fa(
        e,
        ae,
        L.origin,
        void 0,
        { allowHybridSynergy: ft }
      );
      return Jt.parse({
        ...L,
        hasDestructiveDelete: ze.hasDestructiveDelete,
        hasNarrativeRewrite: ze.hasNarrativeRewrite,
        score: ze.score,
        patchPayload: ae
      });
    }
  );
  u.sort((L, ae) => ae.score.weightedTotal !== L.score.weightedTotal ? ae.score.weightedTotal - L.score.weightedTotal : L.origin === "hybrid_merged" && ae.origin !== "hybrid_merged" ? -1 : ae.origin === "hybrid_merged" && L.origin !== "hybrid_merged" ? 1 : L.candidateId.localeCompare(ae.candidateId));
  const g = u.every(
    (L) => L.score.weightedTotal < 70 || L.score.hardViolations.length > 0
  ), I = u[0], y = u[1], A = y ? I.score.weightedTotal - y.score.weightedTotal : I.score.weightedTotal, { rationaleZh: C, failingQcItemsZh: R } = Pi(
    u,
    g,
    A,
    h
  ), S = it.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: g ? null : I.candidateId,
    leadMargin: A,
    rationaleZh: C,
    ...R ? { failingQcItemsZh: R } : {},
    status: g ? "all_fail_qc" : l.status
  }), N = new Set(l.sourcePatches.map((L) => L.patchId)), x = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((L) => L.clipId) : l.sourcePatches.flatMap(
      (L) => Ot(e, L).map((ae) => ae.clipId)
    )
  ), T = (e.pendingBotPatches ?? []).find((L) => {
    if (N.has(L.patchId)) return !1;
    const ae = Ot(e, L);
    return xm(x, ae);
  }), w = c.find((L) => L.conflictId === l.conflictId || !L.touchedKeys.some(
    (ft) => x.has(ft.clipId)
  ) ? !1 : L.status === "open" || L.status === "pending_decision" || L.status === "resolved" && L.baseRevision >= l.baseRevision);
  if (T || w)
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
  let M, k;
  if (s) {
    if (h.mode !== "authorized_bot_auto")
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
    if (!n.arbiterActor || !h.allowedArbiterBotIds.includes(n.arbiterActor) || n.actor !== void 0 && n.actor !== "human-workbench" && n.actor !== n.arbiterActor)
      return {
        ok: !1,
        statusCode: 403,
        code: "UNAUTHORIZED_APPLY",
        messageZh: `仲裁角色「${n.arbiterActor ?? n.actor ?? "未知"}」不在自动审批白名单中，已拦截并转交创作者审批（UNAUTHORIZED_APPLY）。`,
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
    if (I.score.weightedTotal < h.minOutcomeScore)
      return {
        ok: !1,
        statusCode: 409,
        code: "OUTCOME_SCORE_BELOW_THRESHOLD",
        messageZh: `最优候选得分 ${I.score.weightedTotal} 低于自动审批门槛 ${h.minOutcomeScore}，已转交人工确认。`,
        needsMeCard: le(
          { ...S, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (y && A < h.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${A}（低于门槛 +${h.minLeadMargin}），已自动升级为人工分屏对比决策。`,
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
    M = I, k = `bot_auto:${n.arbiterActor}`;
  } else {
    const L = n.chosenCandidateId ?? S.recommendedCandidateId;
    if (M = u.find(
      (ae) => ae.candidateId === L
    ), !M)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${n.conflictId}」中找到候选方案「${String(L)}」。`
      };
    k = "human_manual";
  }
  if (M.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${M.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const F = `aud_${pe(`${l.conflictId}:${M.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, O = `snap_${pe(`${F}:${e.revision}`).slice(0, 12)}`, G = Ln.parse({
    snapshotId: O,
    conflictId: l.conflictId,
    auditId: F,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: oe(e.tracks),
    nodeGraphs: oe(e.nodeGraphs),
    luts: oe(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: oe(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: oe(e.voiceProfiles) } : {},
    pendingBotPatches: oe(e.pendingBotPatches ?? []),
    rolledBackProposals: oe(l.sourcePatches)
  }), P = Co(
    e,
    {
      ...M.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), D = (P.pendingBotPatches ?? []).filter(
    (L) => !N.has(L.patchId)
  ), U = u.find(
    (L) => L.candidateId !== M.candidateId
  ), z = U ? `${M.score.weightedTotal} vs ${U.score.weightedTotal} (delta ${M.score.weightedTotal - U.score.weightedTotal >= 0 ? "+" : ""}${M.score.weightedTotal - U.score.weightedTotal})` : `${M.score.weightedTotal}/100`, ce = Dn.parse({
    auditId: F,
    conflictId: l.conflictId,
    resolvedBy: k,
    conflictingActors: [...new Set(l.sourcePatches.map((L) => L.authorBotId))],
    chosenCandidateId: M.candidateId,
    scoreDeltaSummary: z,
    rationaleZh: S.rationaleZh,
    preMergeSnapshotId: O,
    resolvedAtIso: r,
    appliedRevision: P.revision,
    policySnapshot: oe(h)
  }), te = c.map(
    (L) => L.conflictId === l.conflictId ? it.parse({
      ...S,
      status: "resolved",
      resolvedAuditId: F,
      updatedAtIso: r
    }) : L
  ), Y = (P.pendingNeedsMeCards ?? []).filter(
    (L) => L.conflictId !== l.conflictId
  ), ie = De.parse({
    ...P,
    pendingBotPatches: D,
    conflictSessions: te,
    conflictAuditLog: [...P.conflictAuditLog ?? [], ce],
    conflictSnapshots: [...(P.conflictSnapshots ?? []).slice(-19), G],
    pendingNeedsMeCards: Y
  }), Le = rt(
    ie.conflictAuditLog[ie.conflictAuditLog.length - 1]
  );
  for (const L of ie.conflictAuditLog ?? [])
    rt(L);
  for (const L of ie.conflictSnapshots ?? [])
    rt(L);
  return {
    ok: !0,
    resolvedBy: k,
    auditRecord: Le,
    chosenCandidate: M,
    project: ie
  };
}
const Rm = p({
  auditId: a().min(1),
  expectedRevision: V,
  actor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function tf(e, t) {
  const o = Date.now(), n = Rm.safeParse(t);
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
  const d = e.conflictAuditLog ?? [], l = d.findIndex((M) => M.auditId === r), m = l >= 0 ? d[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const h = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (M) => M.conflictId === m.conflictId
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
    (M) => M.snapshotId === m.preMergeSnapshotId
  );
  if (!g)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const I = m.appliedRevision ?? g.baseRevision + 1, y = d.slice(l + 1).some((M) => !h.has(M.auditId));
  if (e.revision !== I || y)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${I}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const A = V.parse(e.revision + 1), C = /* @__PURE__ */ new Map();
  for (const M of g.pendingBotPatches)
    C.set(M.patchId, {
      ...oe(M),
      expectedRevision: A,
      mode: "propose_only"
    });
  for (const M of g.rolledBackProposals)
    C.set(M.patchId, {
      ...oe(M),
      expectedRevision: A,
      mode: "propose_only"
    });
  const R = Array.from(C.values()), S = (e.conflictSessions ?? []).map(
    (M) => M.conflictId === m.conflictId ? it.parse({
      ...M,
      status: "rolled_back",
      baseRevision: A,
      sourcePatches: M.sourcePatches.map((k) => ({
        ...oe(k),
        expectedRevision: A,
        mode: "propose_only"
      })),
      candidates: M.candidates.map((k) => ({
        ...oe(k),
        patchPayload: {
          ...oe(k.patchPayload),
          expectedRevision: A,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : M
  ), N = S.find(
    (M) => M.conflictId === m.conflictId
  ), x = (e.pendingNeedsMeCards ?? []).filter(
    (M) => M.conflictId !== m.conflictId
  ), T = N ? [
    ...x,
    le(N, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : x, w = De.parse({
    ...e,
    revision: A,
    updatedAt: i,
    tracks: oe(g.tracks),
    nodeGraphs: oe(g.nodeGraphs),
    luts: oe(g.luts),
    audioMixSpec: g.audioMixSpec ? oe(g.audioMixSpec) : void 0,
    voiceProfiles: g.voiceProfiles ? oe(g.voiceProfiles) : void 0,
    pendingBotPatches: R,
    conflictSessions: S,
    pendingNeedsMeCards: T,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const M of w.conflictAuditLog ?? [])
    rt(M);
  return {
    ok: !0,
    restoredSnapshotId: g.snapshotId,
    restoredProposalIds: g.rolledBackProposals.map((M) => M.patchId),
    elapsedMs: Date.now() - o,
    project: w
  };
}
function qe(e, t, o, n) {
  try {
    const r = ve(e), s = ve(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: o,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function Nm(e) {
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
function Mm(e) {
  const t = [], o = De.safeParse(e);
  if (!o.success) {
    for (const m of o.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: m.path.join(".") || "project",
        message: m.message
      });
    return { valid: !1, issues: t };
  }
  const n = (m, h, u, g) => {
    m.has(h) ? t.push({
      code: "DUPLICATE_ID",
      path: u,
      message: `Duplicate ${g} id "${h}"`
    }) : m.add(h);
  }, r = /* @__PURE__ */ new Set();
  e.luts.forEach((m, h) => {
    n(r, m.id, `luts[${h}].id`, "CubeLut3D");
  });
  const s = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((m, h) => {
    n(s, m.id, `nodeGraphs[${h}].id`, "NodeGraph");
    const u = /* @__PURE__ */ new Set();
    let g = !1;
    m.nodes.forEach((A, C) => {
      n(
        u,
        A.id,
        `nodeGraphs[${h}].nodes[${C}].id`,
        "CompositorNode"
      ), A.kind === "output" && (g = !0), A.kind === "lut_3d" && A.params.lutId !== null && (r.has(A.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${h}].nodes[${C}].params.lutId`,
        message: `LUT node "${A.id}" references missing CubeLut3D "${A.params.lutId}"`
      }));
    }), g || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${h}].nodes`,
      message: `NodeGraph "${m.id}" must contain at least one output node`
    });
    const I = /* @__PURE__ */ new Set();
    m.edges.forEach((A, C) => {
      n(
        I,
        A.id,
        `nodeGraphs[${h}].edges[${C}].id`,
        "CompositorEdge"
      ), u.has(A.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${h}].edges[${C}].fromNodeId`,
        message: `Edge "${A.id}" references missing fromNodeId "${A.fromNodeId}"`
      }), u.has(A.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${h}].edges[${C}].toNodeId`,
        message: `Edge "${A.id}" references missing toNodeId "${A.toNodeId}"`
      }), A.fromNodeId === A.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${h}].edges[${C}]`,
        message: `Edge "${A.id}" forms a self-loop on node "${A.fromNodeId}"`
      });
    });
    const y = Nm(m);
    y.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${h}].edges`,
      message: `NodeGraph "${m.id}" contains a cycle involving nodes: ${y.cycleNodeIds.join(", ")}`
    });
  });
  const c = (m, h) => {
    const u = m.settings.fps;
    m.playhead.value < 0 && t.push({
      code: "NEGATIVE_TIMELINE_START",
      path: `${h}playhead.value`,
      message: `Project playhead cannot be negative (${m.playhead.value})`
    }), qe(m.playhead.rate, u, `${h}playhead.rate`, t) || t.push({
      code: "RATE_MISMATCH",
      path: `${h}playhead.rate`,
      message: `Project playhead rate (${m.playhead.rate}) does not match project.settings.fps (${u})`
    });
    const g = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
    m.tracks.forEach((S, N) => {
      n(g, S.id, `${h}tracks[${N}].id`, "Track"), S.markers.forEach((T, w) => {
        n(
          A,
          T.id,
          `${h}tracks[${N}].markers[${w}].id`,
          "Marker"
        );
      });
      const x = [];
      if (S.clips.forEach((T, w) => {
        const M = `${h}tracks[${N}].clips[${w}]`;
        if (n(I, T.id, `${M}.id`, "Clip"), T.timelineStart.value < 0 && t.push({
          code: "NEGATIVE_TIMELINE_START",
          path: `${M}.timelineStart.value`,
          message: `Clip "${T.id}" has negative timelineStart (${T.timelineStart.value})`
        }), qe(
          T.timelineStart.rate,
          u,
          `${M}.timelineStart.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${M}.timelineStart.rate`,
          message: `Clip "${T.id}" timelineStart.rate (${T.timelineStart.rate}) does not match project.settings.fps (${u})`
        }), qe(
          T.sourceRange.startTime.rate,
          T.sourceRange.duration.rate,
          `${M}.sourceRange.duration.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${M}.sourceRange.duration.rate`,
          message: `Clip "${T.id}" sourceRange startTime.rate (${T.sourceRange.startTime.rate}) differs from duration.rate (${T.sourceRange.duration.rate})`
        }), T.sourceRange.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${M}.sourceRange.duration.value`,
            message: `Clip "${T.id}" must have positive duration (received ${T.sourceRange.duration.value})`
          });
        else
          try {
            const O = B(
              T.timelineStart,
              T.sourceRange.duration
            );
            Kt(O), Kt(T.sourceRange), x.push({
              clipId: T.id,
              index: w,
              range: O
            });
          } catch (O) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${M}.timelineStart`,
              message: O instanceof Error ? O.message : String(O)
            });
          }
        T.nodeGraphId && !s.has(T.nodeGraphId) && t.push({
          code: "MISSING_NODE_GRAPH",
          path: `${M}.nodeGraphId`,
          message: `Clip "${T.id}" references unknown nodeGraphId "${T.nodeGraphId}"`
        });
        const k = [], F = /* @__PURE__ */ new Set();
        T.takes.forEach((O, G) => {
          const P = `${M}.takes[${G}]`;
          n(y, O.id, `${P}.id`, "TakeCandidate"), F.add(O.id), O.clipId !== T.id && t.push({
            code: "TAKE_CLIP_MISMATCH",
            path: `${P}.clipId`,
            message: `Take "${O.id}" has clipId "${O.clipId}" but belongs to clip "${T.id}"`
          }), O.status === "active" && k.push(O.id);
        }), k.length > 1 && t.push({
          code: "MULTIPLE_ACTIVE_TAKES",
          path: `${M}.takes`,
          message: `Clip "${T.id}" has multiple active takes: ${k.join(", ")}`
        }), T.activeTakeId ? F.has(T.activeTakeId) ? k.includes(T.activeTakeId) || t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${M}.activeTakeId`,
          message: `Clip "${T.id}" activeTakeId "${T.activeTakeId}" does not have status="active"`
        }) : t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${M}.activeTakeId`,
          message: `Clip "${T.id}" activeTakeId "${T.activeTakeId}" does not exist in clip.takes`
        }) : k.length > 0 && t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${M}.activeTakeId`,
          message: `Clip "${T.id}" has active take "${k[0]}" but activeTakeId is unset`
        }), T.markers.forEach((O, G) => {
          n(
            A,
            O.id,
            `${M}.markers[${G}].id`,
            "Marker"
          );
        }), T.beatMarkers.forEach((O, G) => {
          const P = `${M}.beatMarkers[${G}]`;
          n(R, O.id, `${P}.id`, "AudioBeatMarker"), qe(O.time.rate, u, `${P}.time.rate`, t) || t.push({
            code: "RATE_MISMATCH",
            path: `${P}.time.rate`,
            message: `AudioBeatMarker "${O.id}" time.rate (${O.time.rate}) does not match project.settings.fps (${u})`
          });
        }), T.subtitleCues.forEach((O, G) => {
          const P = `${M}.subtitleCues[${G}]`;
          if (n(C, O.id, `${P}.id`, "SubtitleCue"), O.range.startTime.value < 0 && t.push({
            code: "SUBTITLE_CUE_OUT_OF_RANGE",
            path: `${P}.range.startTime.value`,
            message: `SubtitleCue "${O.id}" has negative start time`
          }), O.range.duration.value <= 0)
            t.push({
              code: "NON_POSITIVE_DURATION",
              path: `${P}.range.duration.value`,
              message: `SubtitleCue "${O.id}" must have positive duration`
            });
          else
            try {
              Kt(O.range);
            } catch (D) {
              t.push({
                code: "INVALID_TIME_RANGE",
                path: `${P}.range`,
                message: D instanceof Error ? D.message : String(D)
              });
            }
          (!qe(
            O.range.startTime.rate,
            u,
            `${P}.range.startTime.rate`,
            t
          ) || !qe(
            O.range.duration.rate,
            u,
            `${P}.range.duration.rate`,
            t
          )) && t.push({
            code: "RATE_MISMATCH",
            path: `${P}.range`,
            message: `SubtitleCue "${O.id}" range rate must match project.settings.fps (${u})`
          });
        });
      }), S.kind === "video" || S.kind === "subtitle")
        for (let T = 0; T < x.length; T++)
          for (let w = T + 1; w < x.length; w++) {
            const M = x[T], k = x[w];
            if (M && k)
              try {
                Va(M.range, k.range) && t.push({
                  code: "OVERLAPPING_CLIPS",
                  path: `${h}tracks[${N}].clips[${k.index}]`,
                  message: `Clip "${k.clipId}" overlaps clip "${M.clipId}" on ${S.kind} track "${S.id}"`
                });
              } catch (F) {
                t.push({
                  code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                  path: `${h}tracks[${N}].clips[${k.index}]`,
                  message: F instanceof Error ? F.message : String(F)
                });
              }
          }
    });
  };
  if (c({ settings: e.settings, playhead: e.playhead, tracks: e.tracks }, ""), e.timelines?.length) {
    const m = /* @__PURE__ */ new Set();
    e.timelines.forEach((h, u) => {
      n(m, h.id, `timelines[${u}].id`, "TimelineSequence"), c(h, `timelines[${u}].`);
    }), (!e.activeTimelineId || !m.has(e.activeTimelineId)) && t.push({
      code: "INVALID_ACTIVE_TIMELINE",
      path: "activeTimelineId",
      message: `activeTimelineId "${e.activeTimelineId ?? ""}" does not match any timeline in project.timelines`
    });
  }
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((m, h) => {
    n(
      i,
      m.id,
      `generationBatches[${h}].id`,
      "GenerationBatch"
    ), m.variants.forEach((u, g) => {
      n(
        d,
        u.id,
        `generationBatches[${h}].variants[${g}].id`,
        "TakeVariant"
      );
    });
  });
  const l = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((m, h) => {
    n(
      l,
      m.id,
      `exportManifests[${h}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function $i(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function Om(e, t, o) {
  const n = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(o) && o > 0 ? o : 24;
  return Math.max(1, Math.round(n / r * s));
}
const Vt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function af(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), o = Om(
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
    const I = Math.round(u), y = n.get(I);
    (y === void 0 || Vt[g] < Vt[y]) && n.set(I, g);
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
    const g = s[u], I = Math.abs(g - t);
    if (I > o) continue;
    const y = n.get(g);
    (l === null || I < m || I === m && h !== null && Vt[y] < Vt[h]) && (l = g, m = I, h = y);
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
function of(e) {
  const t = $i(e.fps), o = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), n = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const g = e.currentStartFrame - e.currentSourceInFrame, I = 0, y = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, A = Math.max(
      I,
      g,
      y
    ), C = Math.max(A, e.currentEndFrame - t);
    let R = n, S = null;
    n < A ? (R = A, A === y && y > I && y >= g ? S = "neighbor_bound" : A === g && g > 0 ? S = "source_in_bound" : n < 0 ? S = "timeline_zero" : S = "source_in_bound") : n > C && (R = C, S = "min_duration");
    const N = R - e.currentStartFrame, x = Math.max(0, e.currentSourceInFrame + N);
    return {
      clampedFrame: R,
      nextStartFrame: R,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: x,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: R !== n,
      clampReason: S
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
function At(e) {
  return JSON.parse(JSON.stringify(e));
}
function Pm(e, t) {
  const o = ve(e), n = ve(t);
  return o.num === n.num && o.den === n.den;
}
function ne(e, t) {
  return Pm(e.rate, t) ? { value: e.value, rate: t } : Za(e, t, "nearest");
}
function he(e, t) {
  return Math.max(1, ne(e.sourceRange.duration, t).value);
}
function nt(e, t) {
  return Math.max(0, ne(e.sourceRange.startTime, t).value);
}
function aa(e, t) {
  const o = nt(e, t) + he(e, t);
  if (e.mediaRef.availableRange) {
    const r = ne(Kt(e.mediaRef.availableRange), t).value;
    return Math.max(o, r);
  }
  const n = e.metadata?.mediaDurationFrames;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(o, Math.round(n)) : o;
}
function $m(e) {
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
function wi(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const o = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return o && o.length > 0 ? `media_${o}` : `media_${e.id}`;
}
function en(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Me(e) {
  e.sort((t, o) => t.timelineStart.value !== o.timelineStart.value ? t.timelineStart.value - o.timelineStart.value : t.id.localeCompare(o.id));
}
function Gt(e, t, o) {
  t !== 0 && (e.markers = e.markers.map((n) => {
    const r = ne(n.time, o);
    return {
      ...n,
      time: $(Math.max(0, r.value + t), o)
    };
  }), e.subtitleCues = e.subtitleCues.map((n) => ({
    ...n,
    range: B(
      $(
        Math.max(0, ne(n.range.startTime, o).value + t),
        o
      ),
      n.range.duration
    )
  })));
}
function Di(e) {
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
    let c = s.timelineStart.value + he(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && o.push({
        trackId: n.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + he(d, t));
    }
  }
  return o;
}
function Li(e) {
  const t = e.settings.fps, o = Math.max(1, Math.round(t)), n = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = wi(s);
        n.has(c) || n.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: en(s.mediaRef.kind),
          durationFrames: aa(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          n.has(d) || n.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: en(i.mediaRef.kind),
            durationFrames: aa(s, t)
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
function Fi(e, t = {}) {
  const o = e.settings.fps;
  let r = Math.max(1, Math.round(o)) * 15;
  const s = [], c = [], i = [];
  for (const y of e.tracks) {
    const A = [];
    for (const C of y.clips) {
      const R = Math.max(0, ne(C.timelineStart, o).value), S = he(C, o), N = R + S, x = nt(C, o), T = x + S;
      N > r && (r = N), A.push({
        clipId: C.id,
        label: C.name,
        mediaAssetId: wi(C),
        startFrame: R,
        endFrame: N,
        sourceInFrame: x,
        sourceOutFrame: T
      });
      for (const w of C.subtitleCues) {
        const M = Math.max(0, ne(w.range.startTime, o).value), k = Math.max(1, ne(w.range.duration, o).value), F = M + k;
        F > r && (r = F), c.push({
          cueId: w.id,
          startFrame: M,
          endFrame: F,
          text: w.text
        });
      }
      if (y.kind === "audio" && C.enabled)
        for (const w of C.beatMarkers) {
          const M = Et(C.timelineStart, w.time, o), k = Math.max(0, ne(M, o).value);
          i.push({
            frame: k,
            kind: w.isDownbeat ? "downbeat" : "beat",
            strength: w.strength
          });
        }
    }
    if (y.kind === "audio") {
      for (const C of y.markers)
        if (C.kind === "beat" && C.beat) {
          const R = Math.max(0, ne(C.time, o).value);
          i.push({
            frame: R,
            kind: C.beat.isDownbeat ? "downbeat" : "beat",
            strength: C.beat.strength
          });
        }
    }
    s.push({
      trackId: y.id,
      kind: $m(y.kind),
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
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = Di(e), m = Li(e), h = Ri(e), u = ma(e), g = h.find((y) => y.id === u) ?? h[0], I = h.map((y) => {
    const A = y.tracks.reduce((R, S) => R + S.clips.length, 0), C = y.tracks.reduce(
      (R, S) => S.clips.reduce(
        (N, x) => Math.max(N, fe(x.timelineStart) + fe(x.sourceRange.duration)),
        R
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
  return rc.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: o,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, ne(e.playhead, o).value),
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
class K extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function Ua(e, t) {
  for (const o of e) {
    const n = o.clips.findIndex((r) => r.id === t);
    if (n >= 0)
      return { track: o, clip: o.clips[n], clipIndex: n };
  }
  return null;
}
function Te(e, t) {
  if (e.locked)
    throw new K({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function tn(e, t, o, n, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = B(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Va(c, t))
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: o,
          operationIndex: n,
          messageZh: `片段 ${je(o)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function an(e) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.tracks)
    for (const n of o.clips) t.add(n.id);
  return t;
}
function on(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let o = 2;
  for (; t.has(`${e}_part${o}`); )
    o += 1;
  const n = `${e}_part${o}`;
  return t.add(n), n;
}
function wm(e, t, o, n, r) {
  const s = e.settings.fps, c = $i(s);
  switch (t.op) {
    case "split_clip": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Te(i, o);
      const d = i.clips.findIndex((T) => T.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const m = ne(l.timelineStart, s).value, h = he(l, s), u = m + h, g = t.atFrame - m, I = u - t.atFrame;
      if (g < c || I < c)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: o,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const y = an(e), A = on(`${l.id}_part2`, y), C = nt(l, s), R = {
        ...At(l),
        sourceRange: B(
          $(C, s),
          $(g, s)
        ),
        timelineStart: $(m, s),
        markers: l.markers.filter(
          (T) => ne(T.time, s).value < t.atFrame
        )
      }, S = l.takes.map((T) => ({
        ...At(T),
        id: `${T.id}_${A}`,
        clipId: A
      })), N = l.activeTakeId ? `${l.activeTakeId}_${A}` : null, x = {
        ...At(l),
        id: A,
        name: `${l.name} (2)`,
        sourceRange: B(
          $(C + g, s),
          $(I, s)
        ),
        timelineStart: $(t.atFrame, s),
        activeTakeId: N,
        takes: S,
        markers: l.markers.filter(
          (T) => ne(T.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, R, x), Me(i.clips);
      return;
    }
    case "move_clip": {
      const i = Ua(e.tracks, t.clipId);
      if (!i)
        throw new K({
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
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (Te(i.track, o), d.id !== i.track.id && (Te(d, o), d.kind !== i.track.kind))
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = $(t.newStartFrame, s), m = B(
        l,
        i.clip.sourceRange.duration
      );
      tn(
        d,
        m,
        i.clip.id,
        o,
        d.id === i.track.id ? i.clip.id : void 0
      );
      const h = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, Gt(i.clip, h, s), d.id === i.track.id ? Me(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), d.clips.push(i.clip), Me(d.clips));
      return;
    }
    case "trim_clip": {
      const i = Ua(e.tracks, t.clipId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      Te(i.track, o);
      const d = i.clip, l = ne(d.timelineStart, s).value, m = he(d, s), h = l + m, u = nt(d, s), g = u + m, I = aa(d, s);
      let y = l, A = h, C = u, R = g;
      if (t.edge === "in") {
        const x = t.newFrame - l;
        y = t.newFrame, C = u + x;
      } else {
        const x = t.newFrame - h;
        A = t.newFrame, R = g + x;
      }
      const S = A - y;
      if (y < 0 || C < 0 || R > I || S < c)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: o,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const N = B(
        $(y, s),
        $(S, s)
      );
      tn(
        i.track,
        N,
        d.id,
        o,
        d.id
      ), d.timelineStart = $(y, s), d.sourceRange = B(
        $(C, s),
        $(S, s)
      ), Me(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Te(i, o);
      const d = i.clips.findIndex((u) => u.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const m = he(l, s), h = ne(l.timelineStart, s).value + m;
      i.clips.splice(d, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= h) {
          const g = Math.max(0, u.timelineStart.value - m), I = g - u.timelineStart.value;
          u.timelineStart = $(g, s), Gt(u, I, s);
        }
      Me(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (Te(i, o), t.durationFrames < c || t.atFrame < 0)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: o,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = n.find(
        (y) => y.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new K({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: o,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new K({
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
          (C) => Va(
            B(C.timelineStart, C.sourceRange.duration),
            y
          )
        )) {
          for (const C of i.clips)
            if (C.timelineStart.value + he(C, s) > l) {
              const S = C.timelineStart.value + t.durationFrames;
              C.timelineStart = $(S, s), Gt(C, t.durationFrames, s);
            }
        }
      }
      const m = an(e), h = on(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), g = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), I = {
        id: h,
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
      i.clips.push(I), Me(i.clips);
      return;
    }
    case "close_gaps": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      Te(i, o), Me(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const m = he(l, s), h = d - l.timelineStart.value;
        h !== 0 && (l.timelineStart = $(d, s), Gt(l, h, s)), d += m;
      }
      return;
    }
    case "snap_to_beats": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      Te(i, o);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const g of u.clips)
            for (const I of g.beatMarkers)
              d === "downbeat" && !I.isDownbeat || l.push(
                Math.max(0, ne(Et(g.timelineStart, I.time, s), s).value)
              );
      if (l.sort((u, g) => u - g), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      Me(i.clips);
      const h = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const g = i.clips[u];
        if (m && !m.has(g.id)) continue;
        const I = g.timelineStart.value, y = he(g, s), A = I + y;
        let C = null, R = 1 / 0;
        for (const S of l) {
          const N = Math.abs(S - A);
          N <= h && N < R && (R = N, C = S);
        }
        if (C !== null && C !== A) {
          const S = i.clips[u + 1], N = C - I, x = aa(g, s), T = nt(g, s);
          if (N >= c && T + N <= x)
            if (S) {
              const M = S.timelineStart.value + he(S, s) - C, k = C - S.timelineStart.value, F = nt(S, s) + k;
              M >= c && F >= 0 && (g.sourceRange = B(
                $(T, s),
                $(N, s)
              ), S.timelineStart = $(C, s), S.sourceRange = B(
                $(F, s),
                $(M, s)
              ));
            } else
              g.sourceRange = B(
                $(T, s),
                $(N, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((u) => u.kind === "subtitle");
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: o,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (Te(i, o), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new K({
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
      const l = t.cueId ?? `cue_${pe(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: B(
          $(t.startFrame, s),
          $(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, h = d.subtitleCues.findIndex(
        (u) => u.id === l
      );
      h >= 0 ? d.subtitleCues.splice(h, 1, m) : d.subtitleCues.push(m), d.subtitleCues.sort(
        (u, g) => _s(u.range.startTime, g.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = Ue(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new K({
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
function Ui(e, t, o) {
  const n = At(e), r = Li(n);
  try {
    for (let l = 0; l < t.length; l += 1)
      wm(
        n,
        t[l],
        l,
        r,
        o
      );
  } catch (l) {
    if (l instanceof K)
      return l.failure;
    throw l;
  }
  const s = Mm(n), c = Di(n), i = s.issues.filter(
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
function Dm(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function nf(e, t) {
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
  const r = dc.safeParse(t);
  if (!r.success) {
    const S = r.error.issues.some(
      (N) => Dm(N.path)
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
  const c = Ui(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = pe(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, m = s.operations.filter(
    (S) => S.op === "ripple_delete_clip"
  ), h = m.length > 0;
  let u = null;
  if (h) {
    const S = m.map((x) => {
      const T = Ua(e.tracks, x.clipId);
      return T ? T.clip.name : je(x.clipId);
    }), N = Be[s.role];
    u = me.parse({
      decisionId: `needsme_tl_${d}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${N.displayNameZh} 请求波纹删除 ${S.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const g = Yn.parse({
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
  }), I = Be[s.role], y = {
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
  }, C = De.parse({
    ...At(e),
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
  }), R = Fi(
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
    project: C,
    elapsedMs: Date.now() - o
  };
}
function sf(e, t) {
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
  const r = Ui(
    e,
    o.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = De.parse({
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
  }), d = Fi(i);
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
const Lm = p({
  shotId: a().trim().min(1),
  shotTitle: a().default(""),
  prompt: a().default(""),
  shotSemanticClass: oi.optional(),
  requiresImageToVideo: v().optional(),
  videoIntent: so.optional(),
  startImageUrl: a().trim().min(1).optional(),
  endImageUrl: a().trim().min(1).optional(),
  referenceImageUrls: _(a().trim().min(1)).optional(),
  referenceVideoUrls: _(a().trim().min(1)).optional(),
  referenceAudioUrls: _(a().trim().min(1)).optional(),
  durationSec: f().finite().optional(),
  resolution: Ic.optional(),
  preferredStrengthTags: _(ti).optional(),
  dispatchMode: Xn.optional(),
  modelPool: no.optional(),
  catalog: _(sa).optional(),
  hasConfiguredFalKey: v().default(!0),
  offlineMode: v().default(!1),
  remainingBudgetUsd: f().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: v().default(!1)
}).strict(), Fm = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), Um = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], Bm = [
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
], Zm = [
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
], Vm = [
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
function Gm(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? Um.some((o) => o.test(t)) ? "brand_endcard" : Bm.some((o) => o.test(t)) ? "infographic_motion" : Zm.some((o) => o.test(t)) ? "title_typography" : Vm.some((o) => o.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function Hm(e, t, o) {
  if (o && o.length > 0)
    return o;
  const n = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && n.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && n.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && n.push("fast_draft"), e === "live_video_hero" ? n.push("cinematic_motion") : e === "still_reference" && n.push("photoreal"), n;
}
function nn(e, t, o, n) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return o && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, n * 2), r;
}
function Ht(e) {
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
function rf(e) {
  const t = Lm.parse(e), o = t.modelPool ?? Cc, n = Gm({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (Fm.has(n) && o.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Ht(n)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Ht(n)}」占位与包装画面。`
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
    o.enabledModelIds.filter((D) => !r.has(D))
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
  const i = Ac(
    o.customFalEndpoints,
    t.catalog ?? ra
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), l = !!(t.startImageUrl || t.endImageUrl), m = n === "still_reference" ? "image" : "video", h = t.videoIntent ?? (d ? "reference-to-video" : l || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = h === "image-to-video";
  let g = i.filter((D) => !c.has(D.modelId) || D.modality !== m || D.category === "vision" || D.category === "llm" ? !1 : ro(D.modelId) ? m === "video" && co(D.modelId) === h : h === "text-to-video" || h === "image-to-video");
  if (u) {
    const D = g.filter((U) => U.supportsImageToVideo);
    D.length > 0 && (g = D);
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
  const I = g.flatMap((D) => {
    const U = kc(D.modelId, { ...t, catalogEntry: D });
    return U === null ? [] : [{ entry: D, cost: U }];
  }), y = I.length < g.length, A = y ? "报价未知的 fal 模型已跳过。" : "", C = t.remainingBudgetUsd ?? 1 / 0, R = I.filter(({ cost: D }) => D <= C + 1e-12);
  if (R.length === 0) {
    const D = I.length > 0 ? `当前剩余额度（$${C.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: n,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...y ? { pricingUnknown: y } : {},
      rationaleZh: `${D}${A}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const S = `${t.shotTitle} ${t.prompt}`, N = Hm(
    n,
    S,
    t.preferredStrengthTags
  ), x = R.sort((D, U) => {
    const z = s.has(D.entry.modelId) ? 12 : 0, ce = s.has(U.entry.modelId) ? 12 : 0, te = nn(U.entry, N, u, U.cost) + ce - (nn(D.entry, N, u, D.cost) + z);
    return te !== 0 ? te : D.entry.modelId.localeCompare(U.entry.modelId);
  }), T = t.dispatchMode ?? o.defaultDispatchMode, w = Math.min(3, Math.max(1, o.maxConcurrentCompareModels)), M = T === "multi_model" ? w : 1, k = [];
  let F = 0;
  for (const { entry: D, cost: U } of x) {
    if (k.length >= M) break;
    F + U > C + 1e-12 || (k.push(D), F += U);
  }
  const O = Number(F.toFixed(6)), G = k.length >= 2 ? "fal_multi_model_compare" : "fal_single", P = k.map((D) => D.displayName).join("、");
  return Fe.parse({
    shotId: t.shotId,
    shotSemanticClass: n,
    chosenChannel: G,
    selectedModelIds: k.map((D) => D.modelId),
    estimatedCostUsd: O,
    ...y ? { pricingUnknown: y } : {},
    rationaleZh: (G === "fal_multi_model_compare" ? `识别为「${Ht(n)}」，从用户已勾选模型池中并发选择 ${k.length} 路模型对比（${P}），合计预估 $${O.toFixed(2)}。` : `识别为「${Ht(n)}」，从用户已勾选模型池中按需选用「${P}」，预估 $${O.toFixed(2)}。`) + A
  });
}
const jm = 65536;
p({
  text: a().min(1).max(jm)
}).strict();
p({
  ok: v(),
  error: a().optional()
}).strict();
const Km = b([
  "user",
  "virtual_group",
  "side_chat",
  "group_member_mirror"
]), zm = b([
  "user",
  "assistant",
  "bot",
  "system"
]), qm = p({
  seq: f().int().min(0),
  entryId: a().min(1),
  source: Km,
  senderId: a().min(1),
  senderName: a().min(1),
  role: zm,
  content: a(),
  createdAtIso: a().min(1),
  rootUserMessageId: a().min(1).optional(),
  hopIndex: f().int().min(0).optional(),
  fingerprint: a().min(1),
  roomMessageId: a().min(1).optional(),
  orcaChatId: a().min(1).optional()
}).strict();
p({
  schemaVersion: E(1).default(1),
  projectId: a().min(1),
  nextSeq: f().int().min(0),
  entries: _(qm),
  memberCursors: Z(a().min(1), f().int().min(0)).default({}),
  updatedAtIso: a().min(1).optional()
}).strict();
p({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  paused: v().default(!1),
  isDefaultLead: v().optional()
}).strict();
const Wm = p({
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
  queuedTargets: _(a().min(1)),
  activeRelays: _(Wm),
  cancelled: v(),
  stoppedReason: a().min(1).optional(),
  updatedAtIso: a().min(1)
}).strict();
const Ym = /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi;
Object.freeze([
  ...gi.map(
    (e) => new RegExp(
      e.source,
      e.flags.includes("g") ? e.flags : `${e.flags}g`
    )
  ),
  Ym
]);
const Xm = 85, Bi = [
  "D1_composition",
  "D2_color_lut",
  "D3_kinetic_type",
  "D4_rhythm_av",
  "D5_hook_arc",
  "D6_visual_purity"
], Qm = b(Bi), Jm = Object.freeze({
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
}), eu = p({
  meanYavg: f().finite().min(0).max(255),
  clipHighRatio: f().finite().min(0).max(1),
  maxSceneLumaJump: f().finite().min(0).max(255)
}).strict(), tu = p({
  integratedLufs: f().finite(),
  truePeakDbtp: f().finite(),
  meanBeatOffsetFrames: f().finite().min(0),
  midFilmSilenceGapCount: f().int().min(0).default(0),
  maxMidFilmSilenceGapSec: f().finite().min(0).default(0)
}).strict(), Zi = p({
  blackFrameRatio: f().finite().min(0).max(1),
  colorbarOrSyntheticDetected: v(),
  overlayCollisionCount: f().int().min(0),
  rawPromptLeakDetected: v(),
  missingClipDetected: v().default(!1),
  testsrc2Detected: v().default(!1),
  primitiveCgDetected: v().default(!1),
  faceOrAnatomyArtifactDetected: v().default(!1),
  aiSlopMgDetected: v().default(!1),
  lumaStats: eu,
  audioStats: tu
}).strict(), We = p({
  maxPoints: f().finite().positive(),
  floorPoints: f().finite().nonnegative(),
  earnedPoints: f().finite().min(0),
  passedFloor: v(),
  notesZh: a().min(1).optional()
}).strict().refine(
  (e) => e.floorPoints <= e.maxPoints && e.earnedPoints <= e.maxPoints,
  {
    message: "Dimension floorPoints and earnedPoints must not exceed maxPoints"
  }
), au = p({
  D1_composition: We,
  D2_color_lut: We,
  D3_kinetic_type: We,
  D4_rhythm_av: We,
  D5_hook_arc: We,
  D6_visual_purity: We
}).strict(), ou = b(["S", "A", "B", "REJECT"]), nu = ge([
  E(0),
  E(1),
  E(2)
]), iu = p({
  clipId: a().min(1),
  timecodeRange: a().min(1),
  ownerRoleKey: a().min(1),
  dimensionKey: Qm.optional(),
  issueZh: a().min(1),
  exactFixPrescriptionZh: a().min(1)
}).strict(), df = p({
  round: nu,
  totalScore: f().finite().min(0).max(100),
  gradeTier: ou,
  purityHardGatePassed: v(),
  passedReleaseGate: v(),
  purityViolationReasonsZh: _(a().min(1)).default([]),
  dimensions: au,
  telemetry: Zi,
  surgicalCritiques: _(iu),
  summaryZh: a().min(1).optional()
}).strict().superRefine((e, t) => {
  let o = 0, n = !0;
  for (const d of Bi) {
    const l = Jm[d], m = e.dimensions[d];
    m.maxPoints !== l.maxPoints && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "maxPoints"],
      message: `Dimension ${d} maxPoints must equal canonical spec (${l.maxPoints})`
    }), m.floorPoints !== l.floorPoints && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "floorPoints"],
      message: `Dimension ${d} floorPoints must equal canonical spec (${l.floorPoints})`
    }), m.earnedPoints > l.maxPoints && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "earnedPoints"],
      message: `Dimension ${d} earnedPoints (${m.earnedPoints}) exceeds maxPoints (${l.maxPoints})`
    });
    const h = m.earnedPoints >= l.floorPoints;
    m.passedFloor !== h && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "passedFloor"],
      message: `Dimension ${d} passedFloor must match earnedPoints >= ${l.floorPoints}`
    }), h || (n = !1), o += m.earnedPoints;
  }
  const r = Math.round(o * 100) / 100;
  Math.abs(e.totalScore - r) > 0.01 && t.addIssue({
    code: H.custom,
    path: ["totalScore"],
    message: `totalScore (${e.totalScore}) does not match dimension sum (${r})`
  });
  const s = su(e.telemetry);
  e.purityHardGatePassed !== s.passed && t.addIssue({
    code: H.custom,
    path: ["purityHardGatePassed"],
    message: `purityHardGatePassed (${String(e.purityHardGatePassed)}) does not match telemetry purity evaluation (${String(s.passed)})`
  }), !e.purityHardGatePassed && e.purityViolationReasonsZh.length === 0 && t.addIssue({
    code: H.custom,
    path: ["purityViolationReasonsZh"],
    message: "purityViolationReasonsZh must not be empty when purityHardGatePassed is false"
  }), !s.passed && e.dimensions.D6_visual_purity.earnedPoints !== 0 && t.addIssue({
    code: H.custom,
    path: ["dimensions", "D6_visual_purity", "earnedPoints"],
    message: "D6_visual_purity earnedPoints must be 0 when purity hard-gate fails"
  });
  const c = s.passed && e.purityHardGatePassed && e.totalScore >= Xm && n;
  e.passedReleaseGate !== c && t.addIssue({
    code: H.custom,
    path: ["passedReleaseGate"],
    message: `passedReleaseGate (${String(e.passedReleaseGate)}) violates purity/score/floor invariants`
  });
  let i;
  !s.passed || e.totalScore < 75 ? i = "REJECT" : n ? e.totalScore >= 90 ? i = "S" : e.totalScore >= 85 ? i = "A" : i = "B" : i = "B", e.gradeTier !== i && t.addIssue({
    code: H.custom,
    path: ["gradeTier"],
    message: `gradeTier ("${e.gradeTier}") does not match expected tier ("${i}")`
  });
});
function su(e) {
  const t = Zi.parse(e), o = [], n = [];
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
const cf = 5, ru = b(["ADOPTED", "ROLLED_BACK"]), du = p({
  ruleId: a().min(1),
  createdAtIso: a().min(1),
  scopeTag: a().min(1),
  problemClass: a().min(1),
  hypothesisZh: a().min(1),
  actionableDirectiveZh: a().trim().min(1).max(140),
  beforeScore: f().finite().min(0).max(100),
  afterScore: f().finite().min(0).max(100),
  rollbackSnapshotHash: a().min(1),
  status: ru
}).strict();
p({
  schemaVersion: E(1),
  updatedAtIso: a().min(1),
  snapshotHash: a().min(1),
  rules: _(du)
}).strict();
export {
  Li as $,
  gn as A,
  nm as ALLOWED_MUTATE_BOT_TOOLS,
  No as ASSET_KIND_SUBDIR_MAP,
  jl as AgentModelOptionSchema,
  im as AllowedMutateBotToolSchema,
  ud as AssetInjectionSummarySchema,
  Sn as AssetReferenceKindSchema,
  qa as AssetReferenceSchema,
  fe as B,
  Ii as BROADCAST_MENTION_ALIASES,
  lo as BUILTIN_DIRECTOR_SKILL_IDS,
  Tc as BuiltinDirectorSkillIdSchema,
  bu as C,
  am as ClientRoleSpecSchema,
  Es as ClipSchema,
  xp as CreateClientHostedTeamInputSchema,
  Rp as CreateClientHostedTeamResultSchema,
  om as CreatedClientRoleRecordSchema,
  Za as D,
  lm as DEFAULT_BUILTIN_OVS_SKILLS,
  $u as DEFAULT_UNKNOWN_PRICING_CEILING_USD,
  da as DIRECTOR_SKILLS_CATALOG,
  xe as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Rc as DirectorSkillCatalogEntrySchema,
  xc as DirectorSkillUpstreamSourceSchema,
  _u as E,
  Xl as EnsureSessionFailureSchema,
  ql as EnsureSessionInputSchema,
  yp as EnsureSessionResultSchema,
  Yl as EnsureSessionSuccessSchema,
  oo as F,
  za as FramingAnchorSchema,
  vu as G,
  Ic as H,
  Ep as HostSkillDescriptorSchema,
  un as I,
  mo as ImportLocalMediaActionSchema,
  Hl as InstalledAgentEngineSchema,
  In as J,
  yu as K,
  Ec as KNOWN_SELECTABLE_SKILL_IDS,
  Bo as KnownSelectableSkillIdSchema,
  Ud as L,
  Np as LocalRoleSoulStateSchema,
  es as M,
  fs as MATH_EXPLAINER_TEMPLATES,
  cs as MATH_EXPLAINER_TEMPLATE_IDS,
  pu as ManimConnectorProbeResultSchema,
  ms as MathExplainerEdgeSchema,
  ls as MathExplainerNodeSchema,
  Qe as MathExplainerSceneSchema,
  sn as MathExplainerTemplateIdSchema,
  Kl as MemberSessionStateSchema,
  zl as MemberSessionSummarySchema,
  Pp as MutateBotToolsInputSchema,
  $p as MutateBotToolsResultSchema,
  Va as N,
  Pe as O,
  Kc as OVS_CINEMA_QUALITY_INVARIANT_ZH,
  Gu as OVS_UNIVERSAL_PROVIDER_TOOL_DEFINITIONS,
  ha as OVS_UNIVERSAL_PROVIDER_TOOL_NAMES,
  Gl as OrchestrationHostEnvironmentSchema,
  $a as OvsChatActionSchema,
  Pt as P,
  md as PlaceOnTrackInputSchema,
  De as ProjectDocumentSchema,
  ko as ProjectSettingsSchema,
  rd as ProviderAssetKindSchema,
  id as ProviderAuthStatusSchema,
  wu as ProviderAuthVerifyResultSchema,
  ei as ProviderBalanceSnapshotSchema,
  lc as ProviderBalanceStatusSchema,
  Lo as ProviderInvokeOutputAssetSchema,
  sd as ProviderModelDescriptorSchema,
  Fu as ProviderModelSchemaResultSchema,
  Un as ProviderModelSourceSchema,
  Ya as Q,
  ee as R,
  Dp as RED_LINES_ANY_LEVEL_GLOBAL_RE,
  dm as RED_LINES_ANY_LEVEL_RE,
  Mt as ReasoningEffortLevelSchema,
  Wl as RecoverableActionKindSchema,
  Ei as RecoverableActionSchema,
  ld as RegisterAsAssetInputSchema,
  Cp as RenameSessionResultSchema,
  tm as ResolveRuntimeApprovalInputSchema,
  Tp as ResolveRuntimeApprovalResultSchema,
  Ts as S,
  ta as SafeAssetIdSchema,
  cd as SafeAssetIdsSchema,
  Mp as SaveLocalRoleSoulInputSchema,
  Op as SaveLocalRoleSoulResultSchema,
  dd as SchemaValidationIssueSchema,
  xi as SendTurnDeliveryModeSchema,
  em as SendTurnFailureSchema,
  Ql as SendTurnInputSchema,
  Ap as SendTurnResultSchema,
  Jl as SendTurnSuccessSchema,
  As as T,
  Ni as TimelineSequenceSchema,
  Nm as U,
  Zn as UniversalApprovalRequestSchema,
  eo as UniversalAssetModalitySchema,
  Bn as UniversalProviderBudgetSnapshotSchema,
  Zu as UniversalProviderInvokeRequestSchema,
  Vu as UniversalProviderInvokeResponseSchema,
  Uu as UniversalProviderSearchQuerySchema,
  Bu as UniversalProviderSearchResultSchema,
  ja as V,
  ku as W,
  Ss as X,
  gu as Y,
  Zd as Z,
  Be as _,
  de as a,
  Od as a$,
  af as a0,
  je as a1,
  $i as a2,
  of as a3,
  Ma as a4,
  Bi as a5,
  Jm as a6,
  Rt as a7,
  Xt as a8,
  Ko as a9,
  Xp as aA,
  Ku as aB,
  uc as aC,
  sa as aD,
  $e as aE,
  Ul as aF,
  pe as aG,
  zi as aH,
  Ha as aI,
  xo as aJ,
  rp as aK,
  Vp as aL,
  _r as aM,
  Sr as aN,
  Wa as aO,
  Ou as aP,
  Hs as aQ,
  js as aR,
  Js as aS,
  tr as aT,
  Fi as aU,
  nf as aV,
  sf as aW,
  ut as aX,
  no as aY,
  rf as aZ,
  ia as a_,
  dp as aa,
  pt as ab,
  sp as ac,
  ap as ad,
  Ro as ae,
  Co as af,
  Su as ag,
  Cc as ah,
  Ac as ai,
  df as aj,
  po as ak,
  cf as al,
  Nu as am,
  Mu as an,
  Sd as ao,
  q as ap,
  bn as aq,
  Cu as ar,
  Eu as as,
  ni as at,
  co as au,
  _c as av,
  qu as aw,
  ra as ax,
  bc as ay,
  Qp as az,
  _t as b,
  Hu as b0,
  ju as b1,
  xd as b2,
  Jp as b3,
  Tm as b4,
  ef as b5,
  tf as b6,
  me as b7,
  rl as b8,
  kl as b9,
  uu as bA,
  fp as bB,
  mi as bC,
  ca as bD,
  jo as bE,
  Se as bF,
  hp as bG,
  mt as bH,
  ip as bI,
  mu as bJ,
  Pu as bK,
  Iu as bL,
  Ai as bM,
  mp as ba,
  ul as bb,
  cp as bc,
  ep as bd,
  bp as be,
  Sp as bf,
  gp as bg,
  kp as bh,
  vp as bi,
  Ip as bj,
  _p as bk,
  Tu as bl,
  op as bm,
  pp as bn,
  wa as bo,
  be as bp,
  cn as bq,
  cl as br,
  lu as bs,
  nr as bt,
  Ki as bu,
  wp as buildOvsContextHeader,
  Du as buildUniversalProviderBudgetSnapshot,
  li as bv,
  Au as bw,
  np as bx,
  ts as by,
  tp as bz,
  oa as c,
  Lu as computeFitsRemainingBudget,
  vt as containsPlaintextApiCredential,
  Wp as createBlankStudioProject,
  Yp as createInitialProject,
  $ as createRationalTime,
  Zp as createStandaloneProvider,
  B as createTimeRange,
  Gp as createTimelineInProject,
  ns as d,
  zp as deleteTimelineInProject,
  ds as detectMathExplainerInjection,
  Hp as duplicateTimelineInProject,
  as as e,
  Qu as extractFallbackLocalMediaActionsFromReply,
  pl as extractRawMentionHandles,
  st as f,
  Ea as findForbiddenPrototypeKey,
  Ju as formatOvsChatContext,
  Ps as g,
  ma as getActiveTimelineId,
  xu as getAssetSubdirForKind,
  Wu as getDirectorSkillById,
  Yu as getDirectorSkillsForRole,
  fu as getMathExplainerTemplate,
  Ri as getProjectTimelines,
  Sc as h,
  Lp as hasRedLinesHeading,
  Fp as hasUnclosedCodeFence,
  zu as i,
  qp as importTimelinesIntoProject,
  Mc as isBuiltinDirectorSkillId,
  Ca as isGroupProxySessionId,
  So as isStrictCliIdentifier,
  hn as j,
  Ka as k,
  vn as l,
  fa as m,
  Xu as matchExplicitDirectorSkillIdInText,
  Ld as n,
  _s as o,
  up as orcaHistoryFingerprint,
  hu as p,
  bl as parseOrcaCreatorTurn,
  Bc as parseOvsActionsFromReply,
  Fd as q,
  Ru as r,
  Bp as reconstructRoleSoulMarkdown,
  Kp as renameTimelineInProject,
  lp as routeRoomMessage,
  Ne as s,
  Up as splitRoleSoulSections,
  ot as stripOrcaSessionPrefix,
  jp as switchTimelineInProject,
  ua as syncActiveTimelineSnapshot,
  Kt as t,
  Et as u,
  Mm as v,
  ve as w,
  Ga as x,
  Rs as y,
  fn as z
};
