/* Bundled offline from IcestoneTech/video-studio-core@548996b98ce161111f5ed04b6dbaac35f41ce4ad (@ovs/workbench-ui) */
import { s as a, e as y, o as f, n as p, b as k, a as _, c as Vi, Z as H, r as V, u as re, d as ge, l as E, t as Gi, f as Ce } from "./zod-vendor.js";
const jt = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), Hi = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], ji = y(Hi), Ki = f({
  enabled: k().default(!1),
  intensity: p().finite().min(0).max(5).default(1.2),
  luminanceThreshold: p().finite().min(0).max(1).default(0.35),
  radius: p().finite().min(0).max(2).default(0.65)
}).strict(), zi = f({
  enabled: k().default(!1),
  intensity: p().finite().min(0).max(1).default(0.35),
  delayMinSec: p().finite().min(0).max(10).default(0.4),
  delayMaxSec: p().finite().min(0).max(10).default(1.2)
}).strict(), qi = f({
  enabled: k().default(!1),
  opacity: p().finite().min(0).max(1).default(0.18),
  premultiply: k().default(!0)
}).strict(), Wi = f({
  enabled: k().default(!1),
  focusDistance: p().finite().min(0).max(1).default(0.02),
  focalLength: p().finite().min(1e-3).max(1).default(0.045),
  bokehScale: p().finite().min(0).max(12).default(2.4)
}).strict(), Yi = f({
  enabled: k().default(!1),
  offset: p().finite().min(0).max(1).default(0.32),
  darkness: p().finite().min(0).max(1).default(0.55)
}).strict(), Xi = f({
  enabled: k().default(!1),
  density: p().finite().min(0).max(1).default(0.92),
  decay: p().finite().min(0).max(1).default(0.9),
  weight: p().finite().min(0).max(1).default(0.38),
  exposure: p().finite().min(0).max(2).default(0.55)
}).strict(), na = f({
  bloom: Ki.default({}),
  glitch: zi.default({}),
  noise: qi.default({}),
  depthOfField: Wi.default({}),
  vignette: Yi.default({}),
  godRays: Xi.default({})
}).strict(), su = Object.freeze(
  na.parse({})
);
function ru(e) {
  return na.parse(e ?? {});
}
const Qi = f({
  presetId: ji,
  headline: a().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: a().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: jt.default("#38BDF8"),
  cameraOrbitDeg: p().finite().min(-180).max(180).default(24),
  fov: p().finite().min(20).max(110).default(45),
  fontScale: p().finite().min(0.4).max(3).default(1),
  postprocessing: na.default({}),
  durationSec: p().finite().min(0.5).max(30).default(3)
}).strict(), Ji = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], es = y(
  Ji
), ts = f({
  label: a().trim().min(1).max(24),
  value: p().finite().min(0).max(1e6)
}).strict(), as = f({
  title: a().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: a().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: jt.default("#38BDF8"),
  secondaryColor: jt.default("#A78BFA"),
  textColor: jt.default("#F8FAFC"),
  bpm: p().finite().min(40).max(240).default(120),
  beatTimesSec: _(p().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: _(a().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: _(ts).min(1).max(8).default([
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
  chartStyle: y(["bar", "line"]).default("bar"),
  durationSec: p().finite().min(0.5).max(30).default(3),
  transparentBg: k().default(!0)
}).strict(), du = f({
  templateId: es,
  params: as.default({})
}).strict(), ns = a().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), os = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function Ea(e, t = "$", n = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || n.has(e))
    return null;
  if (n.add(e), Array.isArray(e)) {
    for (let o = 0; o < e.length; o++) {
      const r = Ea(e[o], `${t}[${o}]`, n);
      if (r) return r;
    }
    return null;
  }
  for (const o of Object.getOwnPropertyNames(e)) {
    if (os.has(o))
      return `${t}.${o}`;
    const r = e[o], s = Ea(r, `${t}.${o}`, n);
    if (s) return s;
  }
  return null;
}
const is = Object.freeze([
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
function ss(e) {
  for (const t of is)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function Xe(e, t) {
  return a().trim().min(e).max(t).superRefine((n, o) => {
    const r = ss(n);
    r && o.addIssue({
      code: H.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const Ra = a().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), rs = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], io = y(rs), ds = f({
  id: Ra,
  label: Xe(1, 48),
  layer: p().int().min(0).max(5).optional()
}).strict(), cs = f({
  from: Ra,
  to: Ra,
  label: Xe(0, 32).optional()
}).strict(), ls = _(p().finite().min(-1e6).max(1e6)).min(1).max(6), ms = f({
  templateId: io,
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
  nodes: _(ds).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: _(cs).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: _(ls).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: ns.default("#38BDF8"),
  durationSec: p().finite().min(0.5).max(30).default(4),
  preferManim: k().optional()
}).strict(), Qe = Vi().superRefine((e, t) => {
  const n = Ea(e);
  n && t.addIssue({
    code: H.custom,
    message: `Forbidden prototype pollution key at ${n}`
  });
}).pipe(ms), cu = f({
  available: k(),
  healthy: k(),
  version: a().max(120).nullable(),
  binaryPath: a().max(512).nullable(),
  reason: a().max(400),
  checkedAt: a().min(1).max(64)
}).strict();
function wt(e) {
  return Object.freeze(Qe.parse(e));
}
const us = Object.freeze([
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
]), ps = new Map(
  us.map((e) => [e.id, e])
);
function lu(e) {
  const t = io.parse(e), n = ps.get(t);
  if (!n)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return n;
}
const dt = 1e-6, Tt = Number.MAX_SAFE_INTEGER, ee = f({
  value: p().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: p().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(dt, {
    message: `RationalTime.rate must be >= ${dt}`
  }).max(Tt, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), Ie = f({
  startTime: ee,
  duration: ee.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), fs = [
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
function so(e, t) {
  let n = ct(e), o = ct(t);
  for (; o !== 0n; ) {
    const r = n % o;
    n = o, o = r;
  }
  return n === 0n ? 1n : n;
}
function hs(e, t) {
  return e === 0n || t === 0n ? 0n : ct(e / so(e, t) * t);
}
function lt(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const n = t < 0n ? -1n : 1n, o = e * n, r = ct(t), s = so(o, r);
  return { num: o / s, den: r / s };
}
function ve(e) {
  if (!Number.isFinite(e) || e < dt || e > Tt)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${dt}, ${Tt}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of fs)
    if (Math.abs(e - l.approx) < 1e-6)
      return lt(l.num, l.den);
  const t = e.toString().toLowerCase(), [n = "0", o = "0"] = t.split("e"), r = Number.parseInt(o, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = n.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : lt(i, 10n ** BigInt(-d));
}
function Je(e, t) {
  const n = Number(e);
  if (!Number.isSafeInteger(n))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return n;
}
function xe(e) {
  ee.parse(e);
  const t = ve(e.rate);
  return lt(BigInt(e.value) * t.den, t.num);
}
function P(e, t) {
  return ee.parse({ value: e, rate: t });
}
function Z(e, t) {
  return Ie.parse({ startTime: e, duration: t });
}
function Ba(e, t, n) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const o = e / t, r = e % t;
  if (r === 0n)
    return o;
  if (n === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return n === "floor" ? e < 0n ? o - 1n : o : n === "ceil" ? e > 0n ? o + 1n : o : ct(r) * 2n >= t ? e >= 0n ? o + 1n : o - 1n : o;
}
function Za(e, t, n = "nearest") {
  ee.parse(e);
  const o = ve(t), r = ve(e.rate);
  if (r.num === o.num && r.den === o.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * o.num * r.den, c = o.den * r.num, i = Ba(s, c, n);
  return {
    value: Je(i, "rescaleRationalTime"),
    rate: t
  };
}
function gs(e, t) {
  const n = xe(e), o = xe(t), r = n.num * o.den, s = o.num * n.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function ro(e, t, n, o) {
  ee.parse(e), ee.parse(t);
  const r = ve(e.rate), s = ve(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const m = BigInt(e.value) + n * BigInt(t.value), g = {
      value: Je(m, "combineRationalTimes"),
      rate: e.rate
    };
    return o === void 0 ? g : Za(g, o, "nearest");
  }
  const c = xe(e), i = xe(t), d = lt(
    c.num * i.den + n * i.num * c.den,
    c.den * i.den
  );
  if (o !== void 0) {
    const m = ve(o), g = d.num * m.num, I = d.den * m.den, C = Ba(g, I, "nearest");
    return {
      value: Je(C, "combineRationalTimes(targetRate)"),
      rate: o
    };
  }
  const l = hs(r.num, s.num), u = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(u) && d.num * l % d.den === 0n) {
    const m = d.num * l / d.den;
    return {
      value: Je(m, "combineRationalTimes(commonRate)"),
      rate: u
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
function Et(e, t, n) {
  return ro(e, t, 1n, n);
}
function mu(e, t, n) {
  return ro(e, t, -1n, n);
}
function fe(e) {
  const t = xe(e);
  return Number(t.num) / Number(t.den);
}
function Ne(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const n = ve(t), o = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, u = 10n ** BigInt(l), h = BigInt(i.replace(".", "")) * s;
    return lt(h, u);
  })(), r = Ba(o.num * n.num, o.den * n.den, "nearest");
  return {
    value: Je(r, "secondsToRationalTime"),
    rate: t
  };
}
function Kt(e) {
  return Ie.parse(e), Et(e.startTime, e.duration);
}
function Tn(e, t) {
  return lt(e.num * t.den + t.num * e.den, e.den * t.den);
}
function En(e, t) {
  const n = e.num * t.den, o = t.num * e.den;
  return n < o ? -1 : n > o ? 1 : 0;
}
function Va(e, t) {
  if (Ie.parse(e), Ie.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const n = xe(e.startTime), o = Tn(n, xe(e.duration)), r = xe(t.startTime), s = Tn(r, xe(t.duration));
  return En(n, s) < 0 && En(r, o) < 0;
}
function Dt(e) {
  return e.toString().padStart(2, "0");
}
function uu(e) {
  ee.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), n = e.value < 0, o = ct(BigInt(e.value)), r = o % t, s = o / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${n ? "-" : ""}${Dt(l)}:${Dt(d)}:${Dt(c)}:${Dt(r)}`;
}
const Is = [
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
], co = y(Is), _s = y([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), Ss = f({
  smoothness: p().finite().min(0).max(1).optional(),
  strength: p().finite().min(0).max(1).optional(),
  squaresX: p().int().min(2).max(64).optional(),
  squaresY: p().int().min(2).max(64).optional(),
  colorHex: a().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), Rn = f({
  id: a().trim().min(1),
  presetId: co,
  durationSec: p().finite().gt(0).max(30),
  durationFrames: p().int().positive().max(1800).optional(),
  easing: _s.default("easeInOut"),
  params: Ss.optional()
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
]), vs = new Map(Ga.map((e) => [e.presetId, e]));
function pu() {
  return Ga;
}
function fu(e) {
  return vs.get(e) ?? Ga[0];
}
const Pt = y([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), lo = y([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), bs = y([
  "candidate",
  "active",
  "rejected",
  "archived"
]), ks = y([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), mo = f({
  uri: a().min(1),
  kind: y(["video", "audio", "image", "generated", "missing"]),
  availableRange: Ie.optional(),
  mimeType: a().min(1).optional(),
  metadata: V(a(), re()).optional()
}), ys = f({
  id: a().min(1),
  clipId: a().min(1),
  batchId: a().min(1).optional(),
  variantId: a().min(1).optional(),
  providerId: Pt,
  label: a().min(1),
  status: bs,
  mediaRef: mo,
  prompt: a().optional(),
  seed: p().int().optional(),
  score: p().min(0).max(1).optional(),
  createdAt: a().min(1)
}), uo = f({
  id: a().min(1).default("beat_0"),
  time: ee,
  strength: p().finite().min(0).max(1),
  barIndex: p().int().nonnegative().default(0),
  beatIndex: p().int().nonnegative().default(0),
  isDownbeat: k(),
  bpmEstimate: p().finite().positive().optional()
}), Cs = f({
  id: a().min(1),
  range: Ie,
  text: a().min(1),
  speaker: a().min(1).optional(),
  style: f({
    position: y(["bottom", "top", "center"]).default("bottom"),
    color: a().default("#FFFFFF"),
    fontSize: p().positive().default(24)
  }).optional()
}), po = f({
  id: a().min(1),
  name: a().min(1),
  kind: ks,
  time: ee,
  duration: ee.optional(),
  color: a().optional(),
  note: a().optional(),
  beat: uo.optional()
}), As = f({
  id: a().min(1),
  name: a().min(1),
  sourceRange: Ie,
  timelineStart: ee,
  mediaRef: mo,
  activeTakeId: a().min(1).nullable().optional(),
  takes: _(ys).default([]),
  nodeGraphId: a().min(1).nullable().optional(),
  markers: _(po).default([]),
  subtitleCues: _(Cs).default([]),
  beatMarkers: _(uo).default([]),
  transitionIn: Rn.optional(),
  transitionOut: Rn.optional(),
  motion3D: Qi.optional(),
  mathExplainer: Qe.optional(),
  postprocessing: na.optional(),
  enabled: k().default(!0),
  metadata: V(a(), re()).optional()
}), Ha = f({
  id: a().min(1),
  name: a().min(1),
  kind: lo,
  clips: _(As).default([]),
  markers: _(po).default([]),
  muted: k().default(!1),
  hidden: k().optional(),
  enabled: k().optional(),
  solo: k().default(!1),
  locked: k().default(!1),
  volumeDb: p().finite().min(-120).max(24).optional(),
  metadata: V(a(), re()).optional()
});
function fo(e) {
  return e.enabled !== !1 && !e.muted && !e.hidden && e.metadata?.hidden !== !0;
}
function xn(e) {
  return !e.enabled || e.metadata?.transparentAlpha === !0 || e.metadata?.alphaHudOverlay && typeof e.metadata.alphaHudOverlay == "object" ? !1 : !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Ts(e) {
  const t = typeof e.volumeDb == "number" ? e.volumeDb : typeof e.metadata?.volumeDb == "number" ? e.metadata.volumeDb : void 0;
  return t !== void 0 && Number.isFinite(t) ? t : void 0;
}
function Es(e) {
  const t = e.filter(fo), n = t.filter((l) => l.kind === "video" && l.clips.some(xn)), o = n.flatMap((l) => l.clips.filter(xn)), r = t.filter((l) => l.kind === "audio"), s = r.some((l) => l.solo), c = s ? r.filter((l) => l.solo) : r, i = c.flatMap((l) => l.clips.filter((u) => u.enabled && (u.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(u.mediaRef.uri)))), d = {};
  for (const l of [...n, ...c]) {
    const u = Ts(l);
    if (u !== void 0) for (const h of l.clips) d[h.id] = u;
  }
  return { videoTracks: n, video: o, audio: i, all: [...o, ...i], anyAudioSolo: s, clipVolumeDb: d };
}
function hu(e, t, n) {
  const o = e.filter((c) => c.kind === "subtitle" && fo(c)), r = Es(e).video.reduce((c, i) => Math.max(c, Et(i.timelineStart, i.sourceRange.duration, t).value), 0), s = o.some((c) => c.solo);
  return o.filter((c) => !c.muted && (!s || c.solo)).flatMap((c) => c.clips.filter((i) => i.enabled).flatMap((i) => i.subtitleCues.flatMap((d) => {
    const { startTime: l, duration: u } = d.range;
    if (!d.text.trim() || u.value <= 0) return [];
    const h = Za(l, t).value, m = Et(l, u, t).value, g = Math.max(0, h), I = Math.min(r, m);
    return I > g ? [{ cue: d, start: g, end: I }] : [];
  })));
}
const Rs = y([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), xs = y([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Ns = f({
  id: a().min(1),
  batchId: a().min(1),
  providerId: Pt,
  modelName: a().min(1),
  status: Rs,
  seed: p().int().optional(),
  costEstimateUsd: p().nonnegative().optional(),
  latencyMs: p().nonnegative().optional(),
  assetUri: a().min(1).optional(),
  thumbnailUri: a().min(1).optional(),
  error: a().optional(),
  createdAt: a().min(1),
  completedAt: a().min(1).optional()
}), gu = f({
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: y(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  fps: p().positive().default(24),
  seed: p().int().optional(),
  referenceImageUri: a().min(1).optional(),
  providerOptions: V(a(), re()).optional()
}), Ms = f({
  id: a().min(1),
  projectId: a().min(1),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  prompt: a().min(1),
  negativePrompt: a().optional(),
  aspectRatio: y(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: p().positive(),
  providers: _(Pt).min(1),
  variants: _(Ns).default([]),
  status: xs,
  createdAt: a().min(1)
});
f({
  maxDurationSeconds: p().positive(),
  supportsImageToVideo: k(),
  supportsNegativePrompt: k(),
  supportsSeed: k(),
  maxConcurrentJobs: p().int().positive()
});
const G = p().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), Iu = y([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), ho = y([
  "builtin_baseline",
  "external_enhanced"
]);
y([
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
const Os = y([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), Ps = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, ja = f({
  id: a().min(1),
  displayName: a().min(1),
  tier: ho,
  connectorId: a().min(1),
  externalVoiceId: a().min(1),
  referenceSampleUri: a().min(1).optional(),
  language: a().regex(
    Ps,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: p().finite().min(0.5).max(2),
  emotion: Os,
  pitchSemitones: p().finite().min(-6).max(6),
  locked: k()
}), $s = f({
  enabled: k(),
  dialogueTrackIds: _(a().min(1)),
  bgmTrackIds: _(a().min(1)),
  attenuationDb: p().finite().max(0),
  attackMs: p().finite().nonnegative(),
  releaseMs: p().finite().nonnegative(),
  thresholdDb: p().finite().max(0)
}), go = ge([
  E(48e3),
  E(44100)
]), Ka = f({
  sampleRateHz: go,
  targetLufs: p().finite(),
  truePeakDbtp: p().finite().max(0),
  loudnessRangeLu: p().finite().positive(),
  ducking: $s
});
f({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  loudnessRangeLu: p().finite().nonnegative(),
  withinTolerance: k()
});
const ws = y([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), _u = f({
  word: a().min(1),
  startTime: ee,
  endTime: ee,
  confidence: p().finite().min(0).max(1)
}).superRefine((e, t) => {
  fe(e.endTime) < fe(e.startTime) && t.addIssue({
    code: H.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), Ds = f({
  tier: ho,
  connectorId: a().min(1),
  measuredDriftMs: p().finite().nonnegative().optional()
}), Io = f({
  id: a().min(1),
  kind: ws,
  videoTrackId: a().min(1),
  videoClipId: a().min(1),
  audioTrackId: a().min(1),
  audioClipId: a().min(1),
  videoTime: ee,
  audioTime: ee,
  toleranceMs: p().finite().positive().default(42),
  provenance: Ds.optional()
}), Su = f({
  videoDurationMs: p().finite().nonnegative(),
  audioDurationMs: p().finite().nonnegative(),
  driftMs: p().finite().nonnegative(),
  fps: p().finite().positive(),
  sampleRateHz: go,
  maxAllowedDriftMs: p().finite().positive(),
  withinOneFrame: k(),
  measuredAt: a().min(1).optional()
}), oa = y([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), Ls = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], Fs = /^clip:[A-Za-z0-9._:-]+$/, Us = /^track:[VAST][1-9]\d*$/, $t = ge([
  y(Ls),
  a().regex(
    Us,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  a().regex(
    Fs,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), Bs = y([
  "working",
  "waiting_approval",
  "idle"
]), Zs = f({
  x: p().finite().min(0).max(1),
  y: p().finite().min(0).max(1)
}), Vs = f({
  botId: a().min(1),
  role: oa,
  displayNameZh: a().min(1),
  colorHex: a().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: Bs,
  targetAnchor: $t,
  relativeOffset: Zs.optional(),
  actionBubbleZh: a().min(1),
  progressPct: p().finite().min(0).max(100).optional(),
  updatedAtIso: a().min(1),
  ttlMs: p().int().positive().default(8e3)
}), Gs = f({
  id: a().min(1),
  botId: a().min(1),
  role: oa,
  targetAnchor: $t,
  summaryZh: a().min(1),
  timestampIso: a().min(1),
  proposalId: a().min(1).optional()
}), Ze = Object.freeze({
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
}), Hs = y([
  "propose_only",
  "human_confirmed_apply"
]), js = f({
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
}), Ks = f({
  targetLufs: ge([E(-14), E(-16)]).optional(),
  duckingEnabled: k().optional(),
  duckingAttenuationDb: p().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: p().finite().min(0.5).max(2).optional()
}), zs = y([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), qs = f({
  action: zs,
  trackId: a().min(1),
  clipId: a().min(1).optional(),
  payload: V(a(), re())
}), be = f({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mode: Hs,
  expectedRevision: G,
  gradeParams: js.optional(),
  audioMixParams: Ks.optional(),
  timelineEdits: _(qs).optional(),
  summaryZh: a().min(1).optional(),
  targetAnchor: $t.optional()
}), Ws = y([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Ys = y([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), Xs = f({
  hostMode: Ys,
  orcaRuntimeDetected: k(),
  connectedBotNames: _(a()),
  boundProjectPath: a().nullable(),
  liveSyncPhase: Ws,
  lastSyncAtIso: a().min(1).optional(),
  errorMessage: a().optional()
}), vu = "orca plugin install peterhiroshi-hub/orca-video-studio", _o = y([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), bu = f({
  status: _o,
  orcaAppInstalled: k(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: k(),
  pluginInstalled: k(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1)
}), Qs = y([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), Js = f({
  status: Qs,
  repoFullName: a().min(1).optional(),
  branch: a().min(1).optional(),
  lastCommitSha: a().min(1).optional(),
  lastCommitSummary: a().optional(),
  pendingChangeSummary: _(a()).optional(),
  openPrUrl: a().min(1).optional(),
  authGuidanceText: a().optional(),
  managedByBot: k(),
  lastSyncedAtIso: a().min(1).optional()
}), er = y([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), tr = y(["private", "public"]), ar = f({
  action: er,
  projectFilePath: a().min(1),
  repoFullName: a().min(1).optional(),
  visibility: tr.optional(),
  branchName: a().min(1).optional(),
  commitMessage: a().min(1).optional(),
  prTitle: a().min(1).optional(),
  prBody: a().optional(),
  includeExports: k().default(!0)
}).strict(), ku = [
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
], nr = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function yu(e) {
  const t = e.projectFilePath.trim(), n = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!n)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : nr).map((i, d) => {
    const l = Ze[i];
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
const So = y([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset",
  "3d_model",
  "3d",
  "audio"
]), Nn = {
  character: "assets/characters",
  product_sku: "assets/products",
  scene: "assets/scenes",
  "3d_model": "assets/3d",
  "3d": "assets/3d",
  audio: "assets/audio",
  brand_palette: "assets/palettes",
  lut_preset: "assets/luts"
};
function Cu(e) {
  if (!Object.prototype.hasOwnProperty.call(Nn, e))
    throw new Error(`Unsupported asset reference kind: "${String(e)}"`);
  return Nn[e];
}
const za = y([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), or = /^[0-9a-fA-F]{64}$/, ir = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, qa = f({
  id: a().min(1),
  kind: So,
  name: a().min(1),
  description: a(),
  canonicalTraitTokens: _(a().min(1)).default([]),
  referenceUris: _(a().min(1)).default([]),
  contentSha256: a().regex(
    or,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: _(
    a().regex(
      ir,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: a().min(1).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: za.optional(),
  metadata: V(a(), re()).optional()
}), sr = y(["project", "track", "clip"]), rr = y(["strict", "guided"]), vo = f({
  id: a().min(1),
  assetId: a().min(1),
  scope: sr,
  targetId: a().min(1).optional(),
  strength: rr,
  weight: p().finite().min(0).max(1),
  enabled: k()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: H.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
y([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
y(["error", "warning"]);
const Mn = {
  project: 1,
  track: 2,
  clip: 3
}, dr = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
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
  const o = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, o);
  const r = e, s = Object.keys(r);
  for (let c = 0; c < s.length; c += 1) {
    const i = s[c], d = Ye(r[i], t);
    i === "__proto__" ? Object.defineProperty(o, i, {
      value: d,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : o[i] = d;
  }
  return Object.freeze(o);
}
function fa(e) {
  return Ye(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function cr(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function Au(e, t, n = {}) {
  const o = /* @__PURE__ */ new Map();
  for (const u of e)
    o.set(u.id, u);
  const r = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!cr(u, n))
      continue;
    const h = r.get(u.assetId);
    h ? h.push(u) : r.set(u.assetId, [u]);
  }
  const s = [...r.keys()].sort(
    (u, h) => u.localeCompare(h)
  ), c = [], i = [], d = [];
  for (const u of s) {
    const h = r.get(u) ?? [];
    if (h.length === 0)
      continue;
    let m = h[0], g = Mn[m.scope];
    const I = [];
    for (let b = 1; b < h.length; b += 1) {
      const T = h[b], v = Mn[T.scope];
      v > g ? (m = T, g = v, I.length = 0) : v === g && (I.push(m), m = T);
    }
    I.length > 0 && d.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Multiple enabled '${m.scope}' locks target asset '${u}'; '${m.id}' overrides [${I.map((b) => b.id).join(", ")}].`
      })
    );
    const C = h.filter((b) => b.id !== m.id).map((b) => b.id), A = o.get(u) ?? null;
    if (!A)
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
    else if (dr.has(A.kind)) {
      if (A.referenceUris.filter(
        (T) => typeof T == "string" && T.trim().length > 0
      ).length === 0) {
        const T = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: m.strength === "strict" ? "error" : "warning",
          lockId: m.id,
          assetId: u,
          scope: m.scope,
          message: `Asset '${A.id}' (${A.kind}) has no valid referenceUris required by ${m.strength} ConsistencyLock '${m.id}'.`
        });
        T.severity === "error" ? i.push(T) : d.push(T);
      }
    } else if (A.kind === "brand_palette" && (!A.brandHexColors || A.brandHexColors.length === 0)) {
      const b = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `Brand palette asset '${A.id}' has no brandHexColors defined for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      b.severity === "error" ? i.push(b) : d.push(b);
    } else if (A.kind === "lut_preset" && !A.lutId) {
      const b = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: m.strength === "strict" ? "error" : "warning",
        lockId: m.id,
        assetId: u,
        scope: m.scope,
        message: `LUT preset asset '${A.id}' is missing lutId for ${m.strength} ConsistencyLock '${m.id}'.`
      });
      b.severity === "error" ? i.push(b) : d.push(b);
    }
    c.push(
      Object.freeze({
        assetId: u,
        lock: fa(m),
        asset: A ? fa(A) : null,
        effectiveScope: m.scope,
        overriddenLockIds: Object.freeze([...C])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: fa(n),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const lr = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, mr = y([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), ur = y(["16:9", "9:16", "1:1"]), pr = ge([
  E(-14),
  E(-16)
]), fr = y([
  "auto_progressive",
  "builtin_baseline_only"
]), hr = f({
  shotIndex: p().int().nonnegative(),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  framing: za,
  cameraMotion: mr,
  visualSummary: a().min(1),
  voiceoverLine: a().optional(),
  onScreenText: a().optional(),
  cutOnBeat: k()
}), gr = f({
  id: a().min(1),
  sourceVideoUri: a().min(1),
  durationSec: p().finite().positive(),
  fps: p().finite().positive().min(dt).max(Tt),
  aspectRatio: ur,
  estimatedBpm: p().finite().positive(),
  dominantPaletteHex: _(
    a().regex(
      lr,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: a().min(1),
  shots: _(hr)
}), Ir = f({
  breakdownId: a().min(1),
  targetBrandName: a().min(1),
  targetAssetIds: _(a().min(1)),
  targetVoiceProfileId: a().min(1),
  targetLufs: pr,
  executionMode: fr
}), bt = Gi([p(), p(), p()]), Wa = f({
  lift: bt.default([0, 0, 0]),
  gamma: bt.default([1, 1, 1]),
  gain: bt.default([1, 1, 1]),
  exposure: p().min(-6).max(6).default(0),
  contrast: p().min(0).max(3).default(1),
  saturation: p().min(0).max(3).default(1),
  temperature: p().min(-100).max(100).default(0),
  tint: p().min(-100).max(100).default(0),
  highlights: p().min(-1).max(1).default(0),
  shadows: p().min(-1).max(1).default(0),
  lutIntensity: p().min(0).max(1).default(1)
}), bo = Wa.parse({}), Ya = f({
  id: a().min(1),
  title: a().min(1),
  size: p().int().min(2).max(65),
  domainMin: bt.default([0, 0, 0]),
  domainMax: bt.default([1, 1, 1]),
  data: _(p().finite())
}).superRefine((e, t) => {
  const n = e.size * e.size * e.size * 3;
  e.data.length !== n && t.addIssue({
    code: H.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${n}), received ${e.data.length}`
  });
  for (let o = 0; o < 3; o++) {
    const r = e.domainMin[o], s = e.domainMax[o];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: H.custom,
      path: ["domainMax", o],
      message: `CubeLut3D.domainMax[${o}] must be greater than domainMin[${o}]`
    });
  }
});
y([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const _r = y([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Sr = f({
  x: p().finite(),
  y: p().finite()
}), ze = f({
  id: a().min(1),
  label: a().min(1),
  position: Sr,
  enabled: k().default(!0)
}), vr = ze.extend({
  kind: E("input"),
  params: f({
    sourceSlot: a().min(1).default("primary")
  })
}), br = ze.extend({
  kind: E("color_grade"),
  params: Wa
}), kr = ze.extend({
  kind: E("lut_3d"),
  params: f({
    lutId: a().min(1).nullable(),
    intensity: p().min(0).max(1).default(1)
  })
}), yr = ze.extend({
  kind: E("transform"),
  params: f({
    translateX: p().finite().default(0),
    translateY: p().finite().default(0),
    scaleX: p().finite().default(1),
    scaleY: p().finite().default(1),
    rotationDeg: p().finite().default(0),
    opacity: p().min(0).max(1).default(1)
  })
}), Cr = ze.extend({
  kind: E("blend"),
  params: f({
    mode: _r.default("normal"),
    opacity: p().min(0).max(1).default(1)
  })
}), Ar = ze.extend({
  kind: E("blur"),
  params: f({
    radius: p().min(0).max(256).default(0),
    direction: y(["both", "horizontal", "vertical"]).default("both")
  })
}), Tr = ze.extend({
  kind: E("output"),
  params: f({
    colorspace: y(["rec709", "srgb", "p3"]).default("rec709")
  })
}), Er = Ce("kind", [
  vr,
  br,
  kr,
  yr,
  Cr,
  Ar,
  Tr
]), Rr = f({
  id: a().min(1),
  fromNodeId: a().min(1),
  fromPort: a().min(1).default("out"),
  toNodeId: a().min(1),
  toPort: a().min(1).default("in")
}), ko = f({
  id: a().min(1),
  name: a().min(1),
  nodes: _(Er),
  edges: _(Rr)
});
function Xa(e, t, n = 2) {
  const o = [], r = Math.max(1, n - 1);
  for (let s = 0; s < n; s++)
    for (let c = 0; c < n; c++)
      for (let i = 0; i < n; i++)
        o.push(i / r, c / r, s / r);
  return Ya.parse({
    id: e,
    title: t,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: o
  });
}
const Pe = "1.0.0", xa = "1.0.0", de = "ovs.bridge.v1";
y([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const ke = y(["human-workbench", "orca-plugin"]), Ae = y(["propose_only", "commit"]), yo = f({
  anchorKind: E("committed_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: Ie
}), Co = f({
  anchorKind: E("committed_range"),
  trackId: a().min(1),
  timelineRange: Ie
}), Ao = f({
  anchorKind: E("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1)
});
Ce("anchorKind", [
  yo,
  Co,
  Ao
]);
y([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
y([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const xr = Ce("anchorKind", [
  yo,
  Co
]), On = f({
  bridgeProtocolVersion: E(xa),
  coreSchemaVersion: E(Pe),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedProjectRevision: G,
  targetAnchor: xr,
  candidateRef: Ao,
  reason: a().optional()
}), Qa = y([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function Na(e) {
  return e === "mock" ? "comfyui" : e;
}
const To = y([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Nr = y(["Video", "Audio", "Subtitle"]), Mr = y([
  "ready",
  "promoted",
  "discarded"
]);
y([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
y([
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
y([
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
y([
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
const Ja = f({
  anchorKind: E("saved_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  timelineRange: Ie
}), Eo = f({
  anchorKind: E("saved_range"),
  trackId: a().min(1),
  timelineRange: Ie
}), Ro = f({
  anchorKind: E("candidate_take"),
  batchId: a().min(1),
  variantId: a().min(1),
  takeId: a().min(1),
  trackId: a().min(1).optional(),
  clipId: a().min(1).optional()
}), Or = Ce("anchorKind", [
  Ja,
  Eo,
  Ro
]), Pr = f({
  entityKind: E("saved_clip"),
  clipId: a().min(1),
  trackId: a().min(1),
  name: a().min(1),
  startSec: p().finite().nonnegative(),
  durationSec: p().finite().positive(),
  sourceBatchId: a().min(1).nullable(),
  sourceTakeId: a().min(1).nullable(),
  model: Qa.nullable(),
  modelName: a().min(1).nullable().optional(),
  gradePreset: To,
  lutIntensity: p().min(0).max(1)
}), $r = f({
  id: a().min(1),
  trackId: a().min(1),
  coreTrackId: a().min(1),
  name: a().min(1),
  kind: Nr,
  clipIds: _(a().min(1)),
  clips: _(Pr)
}), xo = f({
  entityKind: E("candidate_take"),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1),
  providerId: Pt,
  model: Qa,
  modelName: a().min(1).optional(),
  prompt: a().min(1),
  status: Mr,
  durationSec: p().finite().positive(),
  score: p().min(0).max(1),
  latencyMs: p().nonnegative(),
  seed: p().int(),
  previewSummary: a().min(1),
  promotedClipId: a().min(1).nullable(),
  assetUri: a().min(1).optional()
}), wr = f({
  batchId: a().min(1),
  prompt: a().min(1),
  status: a().min(1),
  mode: y(["core-linked", "standalone"]),
  createdAt: p().int().nonnegative(),
  models: _(Qa),
  targetTrackId: a().min(1).optional(),
  targetClipId: a().min(1).optional(),
  providers: _(Pt),
  takes: _(xo)
}), Dr = f({
  mode: y(["core-linked", "standalone"]),
  workbenchUrl: a().min(1),
  reachable: k(),
  lastCheckedAt: p().int().nonnegative(),
  note: a()
}), Lr = f({
  schemaVersion: E(de),
  coreSchemaVersion: E(Pe),
  projectId: a().min(1),
  projectEpoch: a().min(1),
  projectName: a().min(1),
  fps: p().finite().positive(),
  revision: G,
  activeGradePreset: To,
  bridge: Dr,
  playhead: ee,
  selectionAnchor: Or.nullable(),
  tracks: _($r),
  batches: _(wr),
  activeTakes: V(a(), a().nullable()),
  updatedAt: p().int().nonnegative()
}), Fr = Ce("anchorKind", [
  Ja,
  Eo
]), No = f({
  schemaVersion: E(de),
  operation: y(["studio.promote_take", "ovs_promote_take"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: G,
  targetAnchor: Fr,
  candidateRef: Ro,
  reason: a().optional()
}), Mo = f({
  schemaVersion: E(de).optional(),
  batchId: a().min(1),
  takeId: a().min(1),
  variantId: a().min(1).optional(),
  targetTrackId: a().min(1).optional(),
  expectedRevision: G,
  expectedProjectId: a().min(1).optional(),
  clipName: a().min(1).optional(),
  actor: ke.optional(),
  applyMode: Ae.optional(),
  reason: a().optional()
});
ge([
  No,
  Mo
]);
f({
  schemaVersion: E(de),
  operation: y(["studio.update_grade", "ovs_update_grade"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: G,
  targetAnchor: Ja,
  graphId: a().min(1),
  nodeId: a().min(1),
  gradeParams: Wa.partial(),
  reason: a().optional()
});
const Ur = f({
  schemaVersion: E(de),
  operation: y(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: G,
  assetReference: qa.optional(),
  lock: vo,
  reason: a().optional()
}), Br = f({
  schemaVersion: E(de),
  operation: y(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: G,
  voiceProfile: ja,
  audioMixSpec: Ka.optional(),
  reason: a().optional()
}), Zr = f({
  schemaVersion: E(de),
  operation: y(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: G,
  syncAnchor: Io,
  reason: a().optional()
});
f({
  schemaVersion: E(de),
  operation: y([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: ke.optional(),
  projectId: a().min(1).optional(),
  capability: a().min(1).optional()
});
const Vr = f({
  schemaVersion: E(de),
  operation: y([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: G,
  connectorId: a().min(1).optional(),
  capability: a().min(1),
  toolName: a().min(1).optional(),
  args: V(a(), re()),
  reason: a().optional()
}), Oo = f({
  schemaVersion: E(de),
  operation: y(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: ke,
  applyMode: Ae,
  projectId: a().min(1),
  expectedRevision: G,
  patch: be,
  reason: a().optional()
}).strict(), Po = f({
  schemaVersion: E(de),
  operation: y(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: ke,
  applyMode: Ae.default("propose_only"),
  projectId: a().min(1),
  expectedRevision: G,
  request: ar,
  reason: a().optional()
}).strict();
ge([
  Ur,
  Br,
  Zr,
  Vr,
  Oo,
  Po
]);
function Pn(e, t) {
  const n = (t ? e.nodeGraphs.find((c) => c.id === t) : void 0) ?? e.nodeGraphs[0];
  let o = 0, r = n?.name ?? "";
  if (n) {
    const c = n.nodes.find((i) => i.kind === "lut_3d");
    if (c && c.kind === "lut_3d") {
      o = c.params.intensity;
      const i = c.params.lutId ? e.luts.find((d) => d.id === c.params.lutId) : void 0;
      i && (r = `${r} ${i.title}`);
    } else {
      const i = n.nodes.find((d) => d.kind === "color_grade");
      i && i.kind === "color_grade" && (o = i.params.lutIntensity);
    }
  }
  const s = r.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: o } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: o } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: o } : { preset: "rec709", lutIntensity: o };
}
function Gr(e) {
  const t = /* @__PURE__ */ new Map(), n = [];
  let o = 0, r = 0, s = 0;
  for (const c of e.tracks)
    if (c.kind !== "take-candidates") {
      if (c.kind === "video") {
        o += 1;
        const i = `V${o}`;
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
function $n(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function $o(e) {
  const t = [];
  for (const s of e.tracks)
    for (const c of s.clips)
      for (const i of c.takes)
        t.push({ take: i, clip: c, track: s });
  const n = /* @__PURE__ */ new Map(), o = [], r = /* @__PURE__ */ new Set();
  for (const s of e.generationBatches) {
    const c = [];
    for (const i of s.variants) {
      const d = t.find(
        (g) => !r.has(g.take.id) && g.take.batchId === s.id && (g.take.variantId === i.id || g.take.variantId === void 0 && g.take.id === i.id)
      ), l = d?.take.id ?? i.id;
      d && r.add(d.take.id);
      const u = d ? $n(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", h = d && d.take.status === "active" ? d.clip.id : null, m = xo.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: Na(i.providerId),
        modelName: i.modelName,
        prompt: d?.take.prompt ?? s.prompt,
        status: u,
        durationSec: s.durationSeconds,
        score: d?.take.score ?? 0,
        latencyMs: i.latencyMs ?? 0,
        seed: d?.take.seed ?? i.seed ?? 0,
        previewSummary: d?.take.label ?? `${i.providerId} (${i.modelName})`,
        promotedClipId: h,
        assetUri: d?.take.mediaRef.uri ?? i.assetUri
      });
      c.push(m), o.push({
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
    n.set(s.id, c);
  }
  for (const s of t)
    r.has(s.take.id) || o.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: $n(s.take.status),
      durationSec: fe(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: n, entries: o };
}
function Hr(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const n = t.clips.find((o) => o.id === e.selectedClipId);
    if (n) {
      if (t.kind === "take-candidates") {
        const o = n.takes.find((s) => s.status === "candidate") ?? n.takes[0];
        if (o?.batchId && o.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: o.batchId,
            variantId: o.variantId,
            takeId: o.id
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
        timelineRange: Z(n.timelineStart, n.sourceRange.duration)
      };
    }
  }
  return null;
}
function jr(e, t) {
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
function Tu(e) {
  const t = {};
  for (const g of e.tracks)
    if (g.kind !== "take-candidates")
      for (const I of g.clips)
        t[I.id] = I.activeTakeId ?? null;
  const n = Date.parse(e.updatedAt), o = Number.isFinite(n) && n >= 0 ? Math.trunc(n) : 0, { coreToCompanion: r, companionTracks: s } = Gr(e), { byBatch: c } = $o(e), i = e.selectedClipId ? e.tracks.flatMap((g) => g.clips).find((g) => g.id === e.selectedClipId) : void 0, { preset: d } = Pn(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const g of e.generationBatches)
    for (const I of g.variants)
      l.set(I.id, I.modelName);
  const u = s.map(
    ({ coreTrack: g, companionTrackId: I, companionKind: C }) => ({
      id: I,
      trackId: I,
      coreTrackId: g.id,
      name: g.name,
      kind: C,
      clipIds: g.clips.map((A) => A.id),
      clips: g.clips.map((A) => {
        const b = A.activeTakeId ? A.takes.find((O) => O.id === A.activeTakeId) : void 0, { preset: T, lutIntensity: v } = Pn(
          e,
          A.nodeGraphId
        ), x = b ? Na(b.providerId) : null, R = b ? (b.variantId ? l.get(b.variantId) : void 0) ?? b.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: A.id,
          trackId: I,
          name: A.name,
          startSec: fe(A.timelineStart),
          durationSec: fe(A.sourceRange.duration),
          sourceBatchId: b?.batchId ?? null,
          sourceTakeId: A.activeTakeId ?? null,
          model: x,
          modelName: R,
          gradePreset: T,
          lutIntensity: v
        };
      })
    })
  ), h = e.generationBatches.map((g) => {
    const I = Date.parse(g.createdAt), C = Number.isFinite(I) && I >= 0 ? Math.trunc(I) : 0, A = Array.from(
      new Set(g.providers.map(Na))
    );
    return {
      batchId: g.id,
      prompt: g.prompt,
      status: g.status,
      mode: "core-linked",
      createdAt: C,
      models: A,
      targetTrackId: g.targetTrackId ? r.get(g.targetTrackId) ?? g.targetTrackId : void 0,
      targetClipId: g.targetClipId,
      providers: g.providers,
      takes: c.get(g.id) ?? []
    };
  }), m = Hr(e);
  return Lr.parse({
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
      lastCheckedAt: o,
      note: "video-studio-core authoritative; plugin proposals use propose_only"
    },
    playhead: e.playhead,
    selectionAnchor: jr(m, r),
    tracks: u,
    batches: h,
    activeTakes: t,
    updatedAt: o
  });
}
function wn(e, t) {
  if (!t)
    return e.tracks.find((s) => s.kind === "video");
  const n = e.tracks.find((s) => s.id === t);
  if (n) return n;
  const o = t.toUpperCase(), r = /^([VAST])(\d+)$/.exec(o);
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
function Dn(e, t, n, o) {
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
  if (n !== void 0 && e.variantId !== n)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${o}" has variantId "${String(e.variantId ?? "none")}", not "${n}"`
    };
  const r = n ?? e.variantId;
  return r ? { ok: !0, entry: e, variantId: r } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${o}" is missing variantId provenance`
  };
}
function Eu(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const n = e;
  if ("schemaVersion" in n && n.schemaVersion !== void 0 && n.schemaVersion !== de)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(n.schemaVersion)}`
    };
  const { entries: o } = $o(t);
  if ("targetAnchor" in n || "candidateRef" in n || "operation" in n) {
    const C = n.targetAnchor, A = typeof C == "object" && C !== null ? C.anchorKind : void 0;
    if (A !== "saved_clip" && A !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(A)}"`
      };
    const b = n.candidateRef;
    if (typeof b == "object" && b !== null && b.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(b.anchorKind)}"`
      };
    const T = No.safeParse(e);
    if (!T.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: T.error.issues.map((S) => S.message).join("; ")
      };
    const v = T.data;
    if (v.projectId !== t.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${t.id}", received "${v.projectId}"`
      };
    if (v.expectedRevision !== t.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${v.expectedRevision} does not match current project revision ${t.revision}`,
        currentRevision: t.revision
      };
    if (v.actor === "orca-plugin" && v.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const x = wn(t, v.targetAnchor.trackId);
    if (!x)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${v.targetAnchor.trackId}" not found`
      };
    if (x.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${x.id}" is a take-candidates track, not saved timeline content`
      };
    let R;
    if (v.targetAnchor.anchorKind === "saved_clip") {
      const S = v.targetAnchor.clipId, F = x.clips.find((L) => L.id === S);
      if (!F)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${S}" not found on track "${x.id}"`
        };
      R = {
        anchorKind: "committed_clip",
        trackId: x.id,
        clipId: F.id,
        timelineRange: v.targetAnchor.timelineRange
      };
    } else
      R = {
        anchorKind: "committed_range",
        trackId: x.id,
        timelineRange: v.targetAnchor.timelineRange
      };
    const O = o.find(
      (S) => S.takeId === v.candidateRef.takeId && S.batchId === v.candidateRef.batchId && S.variantId === v.candidateRef.variantId
    ) ?? o.find(
      (S) => S.takeId === v.candidateRef.takeId && S.batchId === v.candidateRef.batchId
    ) ?? o.find((S) => S.takeId === v.candidateRef.takeId), N = Dn(
      O,
      v.candidateRef.batchId,
      v.candidateRef.variantId,
      v.candidateRef.takeId
    );
    return N.ok ? { ok: !0, proposal: On.parse({
      bridgeProtocolVersion: xa,
      coreSchemaVersion: Pe,
      actor: v.actor,
      applyMode: v.applyMode,
      projectId: v.projectId,
      expectedProjectRevision: v.expectedRevision,
      targetAnchor: R,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: v.candidateRef.batchId,
        variantId: N.variantId,
        takeId: v.candidateRef.takeId
      },
      reason: v.reason
    }), committed: !1 } : N;
  }
  const s = Mo.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((C) => C.message).join("; ")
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
  const l = wn(t, c.targetTrackId);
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
  const u = (c.variantId ? o.find(
    (C) => C.takeId === c.takeId && C.batchId === c.batchId && C.variantId === c.variantId
  ) : void 0) ?? o.find((C) => C.takeId === c.takeId && C.batchId === c.batchId) ?? o.find((C) => C.takeId === c.takeId), h = Dn(
    u,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!h.ok)
    return h;
  const m = (c.clipName ? l.clips.find((C) => C.name === c.clipName) : void 0) ?? (h.entry.ownerClipId ? l.clips.find((C) => C.id === h.entry.ownerClipId) : void 0) ?? (h.entry.batchTargetClipId ? l.clips.find((C) => C.id === h.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((C) => C.id === t.selectedClipId) : void 0) ?? l.clips[0], g = m ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: m.id,
    timelineRange: Z(
      m.timelineStart,
      m.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: Z(
      t.playhead,
      P(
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
  return { ok: !0, proposal: On.parse({
    bridgeProtocolVersion: xa,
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
function Kr(e, t, n, o, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${o} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== de)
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
function Ru(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const n = t;
  if (n.schemaVersion !== de)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(n.schemaVersion)}`
    };
  const o = Oo.safeParse(t);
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
function xu(e, t) {
  return Kr(
    t,
    e,
    Po,
    "ovs_github_sync_action"
  );
}
const zr = y([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), qr = y([
  "manual_only",
  "authorized_bot_auto"
]), Wr = y([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), Yr = f({
  trackId: a().min(1),
  clipId: a().min(1),
  paramGroup: Wr
}), wo = f({
  avSyncAndBeatScore: p().finite().min(0).max(100),
  assetConsistencyScore: p().finite().min(0).max(100),
  broadcastAudioScore: p().finite().min(0).max(100),
  narrativeIntegrityScore: p().finite().min(0).max(100),
  weightedTotal: p().finite().min(0).max(100),
  hardViolations: _(a().min(1))
}), Xr = y([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), Jt = f({
  candidateId: a().min(1),
  origin: Xr,
  authorBotIds: _(a().min(1)).min(1),
  hasDestructiveDelete: k(),
  hasNarrativeRewrite: k().optional(),
  score: wo,
  summaryZh: a().min(1),
  patchPayload: be
}), ia = f({
  mode: qr.default("manual_only"),
  allowedArbiterBotIds: _(a().min(1)).default([]),
  minOutcomeScore: p().finite().min(0).max(100).default(85),
  minLeadMargin: p().finite().min(0).max(100).default(8),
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
}), Qr = ge([
  E("human_manual"),
  a().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Do = f({
  auditId: a().min(1),
  conflictId: a().min(1),
  resolvedBy: Qr,
  conflictingActors: _(a().min(1)),
  chosenCandidateId: a().min(1),
  scoreDeltaSummary: a().min(1),
  rationaleZh: a().min(1),
  preMergeSnapshotId: a().min(1),
  resolvedAtIso: a().min(1),
  appliedRevision: G.optional(),
  policySnapshot: ia.optional()
}), Lo = f({
  snapshotId: a().min(1),
  conflictId: a().min(1),
  auditId: a().min(1),
  capturedAtIso: a().min(1),
  baseRevision: G,
  tracks: _(Ha),
  nodeGraphs: _(ko),
  luts: _(Ya),
  audioMixSpec: Ka.optional(),
  voiceProfiles: _(ja).optional(),
  pendingBotPatches: _(be),
  rolledBackProposals: _(be)
}), Jr = y([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), ed = f({
  patchId: a().min(1),
  authorBotId: a().min(1),
  mergedAtIso: a().min(1),
  reasonCode: E("CASCADING_CONFLICT")
}), it = f({
  conflictId: a().min(1),
  domains: _(zr).min(1),
  baseRevision: G,
  status: Jr,
  touchedKeys: _(Yr),
  sourcePatches: _(be).min(1),
  candidates: _(Jt).min(1),
  recommendedCandidateId: a().min(1).nullable(),
  leadMargin: p().finite(),
  rationaleZh: a().min(1),
  failingQcItemsZh: _(a().min(1)).optional(),
  cascadingConflict: k().optional(),
  cascadingEvents: _(ed).optional(),
  createdAtIso: a().min(1),
  updatedAtIso: a().min(1),
  resolvedAuditId: a().min(1).optional()
}), td = new Uint32Array([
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
  for (let n = 0; n < e.length; n += 1) {
    let o = e.charCodeAt(n);
    if (o < 128)
      t.push(o);
    else if (o < 2048)
      t.push(192 | o >> 6, 128 | o & 63);
    else if (o >= 55296 && o <= 56319 && n + 1 < e.length && e.charCodeAt(n + 1) >= 56320 && e.charCodeAt(n + 1) <= 57343) {
      const r = e.charCodeAt(n + 1);
      n += 1, o = 65536 + (o - 55296 << 10 | r - 56320), t.push(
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
function ye(e, t) {
  return e >>> t | e << 32 - t;
}
function zt(e) {
  const t = Math.floor(e.length * 8 / 4294967296), n = e.length * 8 >>> 0, o = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(o);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(o - 8, t, !1), s.setUint32(o - 4, n, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, u = 1359893119, h = 2600822924, m = 528734635, g = 1541459225;
  const I = new Uint32Array(64);
  for (let T = 0; T < o; T += 64) {
    for (let L = 0; L < 16; L += 1)
      I[L] = s.getUint32(T + L * 4, !1);
    for (let L = 16; L < 64; L += 1) {
      const U = ye(I[L - 15], 7) ^ ye(I[L - 15], 18) ^ I[L - 15] >>> 3, w = ye(I[L - 2], 17) ^ ye(I[L - 2], 19) ^ I[L - 2] >>> 10;
      I[L] = I[L - 16] + U + I[L - 7] + w >>> 0;
    }
    let v = c, x = i, R = d, O = l, N = u, M = h, S = m, F = g;
    for (let L = 0; L < 64; L += 1) {
      const U = ye(N, 6) ^ ye(N, 11) ^ ye(N, 25), w = N & M ^ ~N & S, $ = F + U + w + td[L] + I[L] >>> 0, B = ye(v, 2) ^ ye(v, 13) ^ ye(v, 22), z = v & x ^ v & R ^ x & R, ce = B + z >>> 0;
      F = S, S = M, M = N, N = O + $ >>> 0, O = R, R = x, x = v, v = $ + ce >>> 0;
    }
    c = c + v >>> 0, i = i + x >>> 0, d = d + R >>> 0, l = l + O >>> 0, u = u + N >>> 0, h = h + M >>> 0, m = m + S >>> 0, g = g + F >>> 0;
  }
  const C = new Uint8Array(32), A = new DataView(C.buffer), b = [c, i, d, l, u, h, m, g];
  for (let T = 0; T < 8; T += 1)
    A.setUint32(T * 4, b[T], !1);
  return C;
}
function Fo(e) {
  let t = "";
  for (let n = 0; n < e.length; n += 1)
    t += e[n].toString(16).padStart(2, "0");
  return t;
}
function pe(e) {
  return Fo(zt(Ee(e)));
}
function ad(e, t) {
  let o = Ee(e);
  o.length > 64 && (o = zt(o));
  const r = new Uint8Array(64);
  r.set(o);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let h = 0; h < 64; h += 1)
    s[h] = r[h] ^ 54, c[h] = r[h] ^ 92;
  const i = Ee(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = zt(d), u = new Uint8Array(64 + l.length);
  return u.set(c, 0), u.set(l, 64), Fo(zt(u));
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
      (o) => o === void 0 ? "null" : ea(o)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((o) => t[o] !== void 0).sort().map((o) => `${JSON.stringify(o)}:${ea(t[o])}`).join(",")}}`;
}
const Nu = 0.5, en = y([
  "image",
  "video",
  "3d",
  "audio",
  "upscale",
  "relight",
  "segmentation",
  "any"
]), Uo = y([
  "live_provider_catalog",
  "local_runtime_introspection",
  "offline_featured_hint"
]), nd = y([
  "ok",
  "invalid_key",
  "network_error",
  "missing_key"
]), Mu = f({
  ok: k(),
  status: nd,
  messageZh: a(),
  checkedAtIso: a().optional()
}).strict(), Bo = f({
  runCostCapUsd: p().finite().nonnegative(),
  projectCostCapUsd: p().finite().nonnegative(),
  projectSpentUsd: p().finite().nonnegative(),
  remainingProjectUsd: p().finite().nonnegative(),
  effectivePerCallCapUsd: p().finite().nonnegative(),
  localOnlyMode: k()
}).strict();
function It(e) {
  return Number.isFinite(e) && e > 0 ? Number(e.toFixed(6)) : 0;
}
function Ou(e) {
  const t = It(e.budgetGuard?.runCostCapUsd ?? 1.5), n = It(e.budgetGuard?.projectCostCapUsd ?? 5), o = It(e.projectSpentUsd ?? 0), r = It(Math.max(0, n - o)), s = n <= 0 || t <= 0, c = s ? 0 : It(Math.max(0, Math.min(t, r)));
  return {
    runCostCapUsd: t,
    projectCostCapUsd: n,
    projectSpentUsd: o,
    remainingProjectUsd: r,
    effectivePerCallCapUsd: c,
    localOnlyMode: s
  };
}
function Pu(e, t) {
  return e === null || !Number.isFinite(e) || e < 0 ? t.localOnlyMode ? !1 : null : e <= t.effectivePerCallCapUsd + 1e-12;
}
const od = f({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  displayName: a().trim().min(1).max(160),
  modality: en,
  category: a().trim().min(1).max(80).optional(),
  description: a(),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  source: Uo,
  fitsRemainingBudget: k().nullable().optional()
}).strict(), $u = f({
  providerId: a().trim().min(1).max(64),
  modelId: a().trim().min(1).max(200),
  inputJsonSchema: V(a(), re()),
  outputJsonSchema: V(a(), re()).optional(),
  requiredFields: _(a()),
  localFileFields: _(a()),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: a().trim().min(1).max(64).nullable(),
  pricingUnknown: k(),
  fitsRemainingBudget: k().nullable().optional(),
  budgetSnapshot: Bo.optional()
}).strict(), wu = f({
  providerId: a().trim().min(1).max(64).optional(),
  q: a().trim().max(256).optional(),
  modality: en.optional(),
  category: a().trim().max(80).optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  durationSeconds: p().finite().positive().max(3600).optional()
}).strict(), Du = f({
  models: _(od),
  nextCursor: a().nullable(),
  hasMore: k(),
  source: Uo,
  notice: a().optional(),
  budgetSnapshot: Bo.optional()
}).strict(), id = y(["image", "video", "3d_glb", "audio"]), Ln = f({
  kind: id,
  localPath: a().min(1),
  mimeType: a().min(1),
  sizeBytes: p().int().nonnegative(),
  sha256: a().regex(/^[0-9a-f]{64}$/),
  sourceUrl: a().optional()
}).strict(), sd = f({
  path: a(),
  message: a(),
  hint: a()
}).strict(), Zo = f({
  providerId: a().min(1),
  modelId: a().min(1),
  modality: en,
  projectId: a().min(1),
  inputSha256: a().regex(/^[0-9a-f]{64}$/),
  unitPriceUsd: p().finite().nonnegative().nullable(),
  pricingUnit: a().nullable(),
  pricingUnknown: k(),
  estimatedCostUsd: p().finite().nonnegative().nullable(),
  recommendedCeilingUsd: p().finite().positive(),
  reasonCode: y(["PRICING_UNKNOWN_CONFIRMATION", "EXTERNAL_PAID_CONFIRMATION"]),
  questionZh: a().min(1),
  contextSummaryZh: a().min(1)
}).strict(), Vo = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), ta = a().trim().min(1).max(128).refine(
  (e) => !Vo.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e) && !e.startsWith(".") && !e.startsWith("-"),
  "Invalid assetId: must not be a reserved prototype key or contain '..', path separators, control characters, or leading '.'/'-'"
), rd = _(ta).max(32), dd = f({
  assetId: ta.optional(),
  kind: So,
  name: a().trim().min(1).max(160),
  description: a().max(1e3).optional(),
  canonicalTraitTokens: _(a().trim().min(1).max(120)).max(32).optional(),
  seedAnchor: p().int().optional(),
  framingAnchor: za.optional(),
  replaceExisting: k().optional()
}).strict(), cd = f({
  enabled: k().optional(),
  targetTrack: a().trim().min(1).max(160).refine(
    (e) => !Vo.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e),
    "Invalid targetTrack: forbidden prototype key or unsafe characters"
  ).optional(),
  startSec: p().finite().min(0).max(86400).optional(),
  title: a().trim().min(1).max(200).optional(),
  replaceTrack: k().optional()
}).strict(), Lu = f({
  providerId: a().trim().min(1).max(64).default("fal"),
  modelId: a().trim().min(1).max(200),
  input: V(a(), re()),
  outputDir: a().min(1).max(8192).optional(),
  projectId: a().trim().min(1).max(256).optional(),
  approvalToken: a().trim().min(1).max(512).optional(),
  maxBudgetCeilingUsd: p().finite().positive().max(1e3).optional(),
  dryRunQuoteOnly: k().optional(),
  requirePerCallApproval: k().optional(),
  permissionMode: a().trim().min(1).max(64).optional(),
  assetIds: rd.optional(),
  registerAsAsset: dd.optional(),
  placeOnTrack: cd.optional()
}).strict(), ld = f({
  assetIds: _(ta),
  injectedFields: _(
    f({
      field: a().min(1),
      assetId: ta,
      uri: a().min(1)
    }).strict()
  )
}).strict(), Fu = ge([
  f({
    ok: E(!0),
    statusCode: E(200),
    dryRunQuoteOnly: E(!1).optional(),
    providerId: a().min(1),
    modelId: a().min(1),
    cacheHit: k(),
    assets: _(Ln),
    primaryAsset: Ln,
    estimatedCostUsd: p().finite().nonnegative(),
    actualCostUsd: p().finite().nonnegative(),
    requestId: a().optional(),
    outputPayload: V(a(), re()).optional(),
    registeredAsset: qa.optional(),
    assetInjection: ld.optional(),
    placedClipId: a().min(1).optional(),
    placedTrackId: a().min(1).optional()
  }).strict(),
  f({
    ok: E(!0),
    statusCode: E(200),
    dryRunQuoteOnly: E(!0),
    providerId: a().min(1),
    modelId: a().min(1),
    estimatedCostUsd: p().finite().nonnegative().nullable(),
    pricingUnknown: k(),
    unitPriceUsd: p().finite().nonnegative().nullable(),
    pricingUnit: a().nullable(),
    recommendedCeilingUsd: p().finite().positive(),
    budgetRemainingUsd: p().finite().nonnegative(),
    cacheHit: k()
  }).strict(),
  f({
    ok: E(!1),
    statusCode: E(400),
    code: E("SCHEMA_VALIDATION_FAILED"),
    issues: _(sd),
    hintZh: a(),
    messageZh: a()
  }).strict(),
  f({
    ok: E(!1),
    statusCode: E(402),
    code: E("BUDGET_CAP_EXCEEDED"),
    messageZh: a(),
    estimatedCostUsd: p().finite().nonnegative().nullable().optional(),
    budgetRemainingUsd: p().finite().nonnegative()
  }).strict(),
  f({
    ok: E(!1),
    statusCode: E(402),
    code: E("NEEDS_APPROVAL"),
    messageZh: a(),
    approvalRequest: Zo,
    needsMeCard: V(a(), re())
  }).strict(),
  f({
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
}), Uu = Object.freeze([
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
]), ut = y([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), md = y([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), ud = y([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), pd = y([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), fd = f({
  optionId: a().min(1),
  labelZh: a().min(1),
  recommended: k().optional(),
  actionType: pd,
  payload: V(a(), re()).optional()
}), me = f({
  decisionId: a().min(1),
  triggerKind: ud,
  pausedNodeId: a().min(1),
  contextSummaryZh: a().min(1),
  questionZh: a().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: _(fd).min(1),
  allowFreeformReply: k(),
  orcaNativeNeedsYouSync: k(),
  planId: a().min(1).optional(),
  conflictId: a().min(1).optional(),
  providerBudgetRequest: Zo.optional(),
  createdAtIso: a().min(1).optional()
}), hd = y(["daily", "weekly", "monthly"]), gd = f({
  runCostCapUsd: p().finite().min(0).max(100).default(1.5),
  projectCostCapUsd: p().finite().min(0).max(1e5).default(5),
  cycleCostCapUsd: p().finite().min(0).max(1e5).default(20),
  cyclePeriod: hd.default("monthly"),
  maxRetriesPerStep: p().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: E(!0).default(!0),
  requirePerCallApproval: k().optional()
}).strict(), $e = gd.superRefine(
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
function Id(e) {
  return e.projectCostCapUsd <= 0 || e.runCostCapUsd <= 0;
}
const _d = y([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Oe = f({
  stepId: a().min(1),
  labelZh: a().min(1),
  targetClipIds: _(a().min(1)),
  routeTier: md,
  providerId: a().min(1),
  cacheHit: k(),
  inputFingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: p().finite().min(0),
  estimatedDurationSec: p().finite().min(0),
  reversible: k(),
  enabledByUser: k(),
  priceUnknown: k().optional(),
  offlineUnavailable: k().optional(),
  unitPriceLabelZh: a().min(1).optional(),
  assetLockIds: _(a().min(1)).optional(),
  seedAnchor: p().int().optional()
}), kt = f({
  planId: a().min(1),
  projectPath: a().min(1),
  baseRevision: G,
  permissionMode: ut,
  steps: _(Oe),
  totalEstimatedCostUsd: p().finite().min(0),
  savedByCacheAndLocalUsd: p().finite().min(0),
  projectSpentSoFarUsd: p().finite().min(0),
  requiresManualApproval: k(),
  pauseReason: _d.optional()
}), Go = y([
  "human_manual",
  "auto_within_budget_cap"
]), Ho = f({
  entryId: a().min(1),
  planId: a().min(1),
  stepId: a().min(1),
  providerId: a().min(1),
  estimatedCostUsd: p().finite().min(0),
  actualCostUsd: p().finite().min(0).nullable(),
  approvedBy: Go,
  createdAtIso: a().min(1)
}), jo = f({
  stepId: a().min(1),
  targetClipIds: _(a().min(1)),
  fingerprintSha256: a().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: a().min(1),
  outputUri: a().min(1),
  assetLockIds: _(a().min(1)),
  seedAnchor: p().int().nullable(),
  savedBaselineCostUsd: p().finite().min(0),
  cachedAtIso: a().min(1)
}), Ko = f({
  tokenId: a().min(1),
  planId: a().min(1),
  projectId: a().min(1),
  baseRevision: G,
  approvedStepIds: _(a().min(1)),
  approvedStepLimits: V(a().min(1), p().finite().min(0)),
  maxApprovedCostUsd: p().finite().min(0),
  approvedBy: Go,
  issuedAtIso: a().min(1),
  expiresAt: a().min(1),
  signature: a().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), Sd = 900 * 1e3, vd = 5e3, bd = 1e-12;
function kd() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (n) => n.toString(16).padStart(2, "0")).join("");
  }
  return pe(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const yd = kd();
let Fn = 0;
const et = /* @__PURE__ */ new Map();
function zo(e) {
  return ad(
    yd,
    ea(e)
  );
}
function Cd(e) {
  if (et.size >= vd) {
    const t = et.keys().next().value;
    t !== void 0 && et.delete(t);
  }
  et.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function Ad(e, t) {
  if (!e) return;
  const n = et.get(e);
  if (n)
    for (const [o, r] of n.activeRetryLeases.entries())
      r === t && n.activeRetryLeases.delete(o);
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
function Ve(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function Ge(e, t = "usd") {
  if (!Ve(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function q(e, t = "usd") {
  const n = Ge(e, t);
  return Number(n.toFixed(6));
}
function ue(e, t) {
  return !Ve(e) || !Ve(t) ? !0 : e > t + bd;
}
function Td(e) {
  if (typeof e.clipDurationSec != "number" || !Number.isFinite(e.clipDurationSec) || e.clipDurationSec < 0)
    throw new RangeError(
      `computeStepDependencyFingerprint requires finite non-negative clipDurationSec (received ${String(e.clipDurationSec)})`
    );
  const t = e.normalizedPrompt.trim().replace(/\s+/g, " ").toLowerCase(), n = [...new Set(e.assetLockIds)].sort(), o = {
    normalizedPrompt: t,
    assetLockIds: n,
    seedAnchor: e.seedAnchor ?? null,
    clipDurationSec: Number(e.clipDurationSec.toFixed(4)),
    upstreamAudioHash: e.upstreamAudioHash ?? "",
    params: e.params ?? {}
  };
  return pe(ea(o));
}
function Rt(e) {
  const t = Ge(e, "usd");
  return Math.round(t * 100) / 100;
}
function xt(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const n of e) {
    const o = n.actualCostUsd ?? n.estimatedCostUsd;
    t += Ge(o, `costLedger[${n.entryId}]`);
  }
  return q(t, "projectSpentUsd");
}
const Ed = y([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), qo = f({
  stepId: a().min(1),
  kind: Ed,
  labelZh: a().min(1),
  targetClipIds: _(a().min(1)).default([]),
  prompt: a().default(""),
  assetLockIds: _(a().min(1)).default([]),
  seedAnchor: p().int().nullable().optional(),
  clipDurationSec: p().finite().min(0).default(5),
  upstreamAudioHash: a().optional(),
  params: V(a(), re()).optional(),
  externalProviderId: a().min(1).optional(),
  externalUnitPriceUsd: p().finite().min(0).nullable().optional(),
  externalHealthy: k().optional(),
  baselinePaidCostUsd: p().finite().min(0).optional(),
  estimatedDurationSec: p().finite().min(0).optional(),
  reversible: k().optional(),
  enabledByUser: k().optional()
}), Rd = f({
  planId: a().min(1).optional(),
  projectPath: a().min(1).default("project.ovs.json"),
  steps: _(qo).min(1),
  offlineMode: k().optional(),
  permissionMode: ut.optional(),
  budgetGuard: $e.optional(),
  pausedNodeId: a().min(1).optional(),
  orcaNativeNeedsYouSync: k().optional(),
  timestampIso: a().min(1).optional()
}), xd = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function qt(e, t = {}) {
  const n = t.budgetGuard ?? pt, o = t.pausedNodeId ?? e.steps.find((g) => g.routeTier === "external_paid_hero" || !g.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((g) => g.priceUnknown), s = e.steps.some((g) => g.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return me.parse({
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
      createdAtIso: c
    });
  if (e.pauseReason === "BUDGET_CAP_EXCEEDED") {
    const g = Rt(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), I = Rt(
      Math.max(n.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return me.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: o,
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
  ).length, u = [
    `共 ${e.steps.length} 步`,
    ...i > 0 ? [`缓存复用 ${i} 步 ($0.00)`] : [],
    ...d > 0 ? [`本地零成本 ${d} 步 ($0.00)`] : [],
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
  return me.parse({
    decisionId: `needs_${e.planId}`,
    triggerKind: "pre_generation_cost_approval",
    pausedNodeId: o,
    contextSummaryZh: u.join(" · "),
    questionZh: s ? "当前处于离线模式，是否一键降级为本地 $0.00 通道继续？" : r ? "外部按量计费单价未知，确认继续执行或改走本地 $0.00 通道？" : `本次精修预计花费 $${e.totalEstimatedCostUsd.toFixed(2)}，确认开始生成吗？`,
    options: m,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    planId: e.planId,
    createdAtIso: c
  });
}
function Nd(e, t) {
  const n = Date.now(), o = Rd.parse(t), r = o.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = $e.parse(
    o.budgetGuard ?? e.budgetGuard ?? pt
  ), c = xt(e.costLedger), i = q(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const S of d)
    l.set(S.fingerprintSha256, S);
  const u = Date.now(), h = [];
  let m = 0, g = 0;
  for (const S of o.steps) {
    const F = Td({
      normalizedPrompt: S.prompt,
      assetLockIds: S.assetLockIds,
      seedAnchor: S.seedAnchor ?? null,
      clipDurationSec: S.clipDurationSec,
      upstreamAudioHash: S.upstreamAudioHash,
      params: S.params
    }), L = l.get(F), U = S.reversible ?? S.kind !== "destructive_edit", w = S.enabledByUser ?? !0, $ = S.estimatedDurationSec ?? Math.max(1, S.clipDurationSec * 0.6);
    if (L && S.kind !== "destructive_edit") {
      const Y = L.savedBaselineCostUsd > 0 ? L.savedBaselineCostUsd : S.baselinePaidCostUsd ?? S.externalUnitPriceUsd ?? 0.35;
      g += Y, h.push(
        Oe.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds.length > 0 ? S.targetClipIds : L.targetClipIds,
          routeTier: "cached_reuse",
          providerId: L.providerId,
          cacheHit: !0,
          inputFingerprintSha256: F,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: w,
          assetLockIds: S.assetLockIds.length > 0 ? S.assetLockIds : L.assetLockIds,
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : L.seedAnchor !== null ? { seedAnchor: L.seedAnchor } : {}
        })
      );
      continue;
    }
    if (xd.has(S.kind)) {
      const Y = S.baselinePaidCostUsd ?? 0.15;
      g += Y, h.push(
        Oe.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: F,
          estimatedCostUsd: 0,
          estimatedDurationSec: $,
          reversible: U,
          enabledByUser: w,
          ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
          ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
        })
      );
      continue;
    }
    if (S.kind === "destructive_edit") {
      h.push(
        Oe.parse({
          stepId: S.stepId,
          labelZh: S.labelZh,
          targetClipIds: S.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: F,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: w
        })
      );
      continue;
    }
    const B = S.externalProviderId ?? "mcp.external.hero-video", z = !!o.offlineMode || S.externalHealthy === !1, ce = !z && (S.externalUnitPriceUsd === void 0 || S.externalUnitPriceUsd === null), te = z || ce ? 0 : q(S.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    w && !z && (m = q(
      m + te,
      "totalEstimatedCostUsd"
    )), h.push(
      Oe.parse({
        stepId: S.stepId,
        labelZh: S.labelZh,
        targetClipIds: S.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: B,
        cacheHit: !1,
        inputFingerprintSha256: F,
        estimatedCostUsd: te,
        estimatedDurationSec: $,
        reversible: U,
        enabledByUser: w,
        ...ce ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...z ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...S.assetLockIds.length > 0 ? { assetLockIds: S.assetLockIds } : {},
        ...S.seedAnchor !== void 0 && S.seedAnchor !== null ? { seedAnchor: S.seedAnchor } : {}
      })
    );
  }
  const I = Date.now() - u;
  m = q(
    m,
    "totalEstimatedCostUsd"
  ), g = Rt(g);
  const C = h.some((S) => S.enabledByUser && !S.reversible), A = h.some(
    (S) => S.enabledByUser && !!S.priceUnknown
  ), b = h.some(
    (S) => S.enabledByUser && !!S.offlineUnavailable
  ), T = h.some(
    (S) => S.enabledByUser && S.routeTier === "external_paid_hero"
  ), v = ue(m, s.runCostCapUsd) || ue(
    c + m,
    s.projectCostCapUsd
  ) || ue(
    i + m,
    s.cycleCostCapUsd
  );
  let x = !1, R;
  C ? (x = !0, R = "DESTRUCTIVE_STEP") : v ? (x = !0, R = "BUDGET_CAP_EXCEEDED") : A || b ? (x = !0, R = "ASK_MODE_DEFAULT") : !T && m === 0 ? (x = !1, R = void 0) : r === "ask_before_generating" ? (x = !0, R = "ASK_MODE_DEFAULT") : (x = !1, R = void 0);
  const O = o.planId ?? `plan_${pe(`${e.id}:${e.revision}:${h.map((S) => S.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, N = kt.parse({
    planId: O,
    projectPath: o.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: h,
    totalEstimatedCostUsd: m,
    savedByCacheAndLocalUsd: g,
    projectSpentSoFarUsd: c,
    requiresManualApproval: x,
    ...R ? { pauseReason: R } : {}
  }), M = x ? qt(N, {
    pausedNodeId: o.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: o.orcaNativeNeedsYouSync,
    createdAtIso: o.timestampIso
  }) : null;
  return {
    proposal: N,
    needsMeCard: M,
    elapsedMs: Date.now() - n,
    fingerprintDiffMs: I
  };
}
const Md = f({
  plan: kt,
  action: y(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: V(
    a().min(1),
    f({
      enabledByUser: k().optional(),
      downgradeToLocal: k().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: p().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: p().finite().min(0.1).max(1e5).optional(),
  replanSteps: _(qo).optional(),
  tokenTtlMs: p().int().min(1).max(36e5).optional(),
  timestampIso: a().min(1).optional()
});
function Bu(e, t) {
  const n = Md.parse(t), o = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== n.plan.baseRevision) {
    let S, F;
    if (n.replanSteps && n.replanSteps.length > 0) {
      const L = Nd(e, {
        projectPath: n.plan.projectPath,
        steps: n.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: o
      });
      S = L.proposal, F = L.needsMeCard ?? qt(S, { createdAtIso: o });
    } else
      S = kt.parse({
        ...n.plan,
        planId: `${n.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: xt(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), F = qt(S, {
        createdAtIso: o
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${n.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: S,
      needsMeCard: F
    };
  }
  const r = $e.parse(
    e.budgetGuard ?? pt
  );
  let s;
  if (n.action === "raise_cap") {
    const S = n.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, n.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, F = n.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      S,
      Math.ceil((n.plan.projectSpentSoFarUsd + S) * 100) / 100
    ), L = n.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      F,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, n.plan.projectSpentSoFarUsd) + S) * 100
      ) / 100
    );
    s = $e.parse({
      ...r,
      runCostCapUsd: S,
      projectCostCapUsd: F,
      cycleCostCapUsd: L,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = n.plan.steps.map((S) => {
    const F = n.stepOverrides?.[S.stepId], L = n.action === "downgrade_local" || !!F?.downgradeToLocal, U = F?.enabledByUser ?? S.enabledByUser, w = Ge(
      S.estimatedCostUsd,
      `step[${S.stepId}].estimatedCostUsd`
    );
    return L && S.routeTier === "external_paid_hero" ? (d += w, Oe.parse({
      ...S,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: U
    })) : (U && S.routeTier === "external_paid_hero" && (i = q(i + w, "totalCost")), Oe.parse({
      ...S,
      estimatedCostUsd: q(w, "stepEstimated"),
      enabledByUser: U
    }));
  });
  if (l.some((S) => S.enabledByUser && S.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const u = xt(e.costLedger), h = q(
    Math.max(e.cycleSpentUsd ?? 0, u),
    "cycleSpentUsd"
  ), m = q(
    u + i,
    "projectedTotal"
  ), g = q(
    h + i,
    "projectedCycleTotal"
  );
  if (ue(i, c.runCostCapUsd) || ue(m, c.projectCostCapUsd) || ue(g, c.cycleCostCapUsd)) {
    const S = kt.parse({
      ...n.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: Rt(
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
      needsMeCard: qt(S, {
        budgetGuard: c,
        createdAtIso: o
      })
    };
  }
  const I = kt.parse({
    ...n.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: Rt(
      n.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), C = I.steps.filter((S) => S.enabledByUser), A = C.map((S) => S.stepId), b = {};
  for (const S of C)
    b[S.stepId] = S.routeTier === "external_paid_hero" ? S.estimatedCostUsd : 0;
  Fn += 1;
  const T = Number.isFinite(Date.parse(o)) ? Date.parse(o) : Date.now(), v = n.tokenTtlMs ?? Sd, x = new Date(T + v).toISOString(), O = {
    tokenId: `apv_${pe(`${e.id}:${I.planId}:${I.baseRevision}:${A.join(",")}:${o}:${Fn}`).slice(0, 16)}`,
    planId: I.planId,
    projectId: e.id,
    baseRevision: I.baseRevision,
    approvedStepIds: A,
    approvedStepLimits: b,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: o,
    expiresAt: x
  }, N = zo(O), M = Oa(
    Ko.parse({
      ...O,
      signature: N
    })
  );
  return Cd(M), {
    ok: !0,
    approvedPlan: I,
    approvalToken: M,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function Lt(e, t, n, o) {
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
      createdAtIso: o
    })
  };
}
function Od(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const n = Ko.safeParse(e);
  if (!n.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const o = n.data, r = et.get(o.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = o, i = zo(c);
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
  const d = Date.parse(t.nowIso), l = Date.parse(o.expiresAt);
  if (!Number.isFinite(d) || !Number.isFinite(l) || d > l)
    return { valid: !1, reasonZh: "审批令牌已过期，请重新确认费用" };
  if (!o.approvedStepIds.includes(t.stepId) || !Object.prototype.hasOwnProperty.call(o.approvedStepLimits, t.stepId))
    return { valid: !1, reasonZh: "审批令牌未覆盖当前步骤" };
  const u = r.token.approvedStepLimits[t.stepId];
  if (u === void 0 || ue(t.stepEstimatedCostUsd, u))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(u ?? 0).toFixed(2)}（禁止成本膨胀）`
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
function Pd(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), n = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", o = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = $e.safeParse(e.budgetGuard);
  if (!r.success)
    return Lt(
      n,
      o,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = Oe.safeParse(e.step);
  if (!c.success)
    return Lt(
      n,
      o,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!Ve(e.runSpentSoFarUsd) || !Ve(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !Ve(e.cycleSpentSoFarUsd))
    return Lt(
      n,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return Lt(
      n,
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
  const u = Od(e.approvalToken, {
    planId: n,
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
  if (l === "ask_before_generating" && !u.valid)
    return {
      allowed: !1,
      statusCode: 403,
      code: "EXECUTION_APPROVAL_REQUIRED",
      messageZh: `当前处于「生成前先询问」默认模式，已拦截外部付费步骤「${i.labelZh}」（预估 $${i.estimatedCostUsd.toFixed(2)}）：${u.reasonZh ?? "未经人工确认"}。`,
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
  const h = e.runSpentSoFarUsd + i.estimatedCostUsd, m = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, I = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (ue(h, s.runCostCapUsd) || ue(m, s.projectCostCapUsd) || ue(I, s.cycleCostCapUsd)) {
    const C = Math.ceil(
      Math.max(s.runCostCapUsd + 1, h + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${h.toFixed(2)}（项目累计 $${m.toFixed(2)} / 周期累计 $${I.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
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
        planId: n,
        createdAtIso: t
      })
    };
  }
  return u.valid && u.record && (u.record.consumedSteps.add(i.stepId), e.retryLeaseId && u.record.activeRetryLeases.set(i.stepId, e.retryLeaseId)), {
    allowed: !0,
    approvedBy: u.valid ? u.record.token.approvedBy : "auto_within_budget_cap"
  };
}
async function Zu(e, t, n) {
  const o = n.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = $e.parse(
    e.budgetGuard ?? pt
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = xt(e.costLedger), i = q(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], u = [], h = [];
  let m = 0;
  const g = `lease_${pe(`${e.id}:${t.planId}:${o()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const I of t.steps) {
      if (!I.enabledByUser)
        continue;
      if (I.cacheHit || I.routeTier === "cached_reuse") {
        l.push(I.stepId), d.push(I.stepId);
        continue;
      }
      let C = 0;
      for (; ; ) {
        const A = Pd({
          permissionMode: s,
          budgetGuard: r,
          step: I,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: m,
          projectSpentSoFarUsd: c,
          cycleSpentSoFarUsd: i,
          stepRetryCount: C,
          approvalToken: n.approvalToken,
          nowIso: o(),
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
            newLedgerEntries: u,
            newCacheEntries: h,
            nextPermissionMode: s,
            needsMeCard: A.needsMeCard,
            totalRunSpentUsd: q(m, "totalRunSpentUsd")
          };
        const b = await n.executeStep(I, C);
        if (b.ok) {
          const T = o(), v = b.actualCostUsd !== void 0 ? b.actualCostUsd : I.routeTier === "external_paid_hero" ? I.estimatedCostUsd : 0;
          if (!Ve(v))
            return s = "ask_before_generating", {
              ok: !1,
              haltedReasonCode: "INVALID_PROVIDER_COST",
              statusCode: 400,
              messageZh: `步骤「${I.labelZh}」外部服务返回异常费用（${String(v)}），已拦截非法记账、保留此前已完成步骤并自动切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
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
                createdAtIso: T
              }),
              totalRunSpentUsd: q(m, "totalRunSpentUsd")
            };
          const x = I.routeTier === "external_paid_hero" ? q(v, "actualCostUsd") : 0, R = q(
            m + x,
            "runSpentUsd"
          ), O = q(
            c + R,
            "projectSpentUsd"
          );
          u.push(
            Ho.parse({
              entryId: `led_${pe(`${t.planId}:${I.stepId}:${T}:${u.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: I.stepId,
              providerId: I.providerId,
              estimatedCostUsd: I.estimatedCostUsd,
              actualCostUsd: x,
              approvedBy: A.approvedBy,
              createdAtIso: T
            })
          ), h.push(
            jo.parse({
              stepId: I.stepId,
              targetClipIds: I.targetClipIds,
              fingerprintSha256: I.inputFingerprintSha256,
              providerId: I.providerId,
              outputUri: b.outputUri ?? `ovs://cache/${I.stepId}/${I.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: I.assetLockIds ?? [],
              seedAnchor: I.seedAnchor ?? null,
              savedBaselineCostUsd: x > 0 ? x : 0.35,
              cachedAtIso: T
            })
          ), d.push(I.stepId), m = R;
          const N = q(
            i + m,
            "cycleSpentUsd"
          );
          if (ue(m, r.runCostCapUsd) || ue(O, r.projectCostCapUsd) || ue(N, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const M = Math.ceil(
              Math.max(r.runCostCapUsd + 1, m + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${I.labelZh}」实际结算花费 $${x.toFixed(2)} 使本次累计达 $${m.toFixed(2)}（项目累计 $${O.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: u,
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
                createdAtIso: T
              }),
              totalRunSpentUsd: m
            };
          }
          break;
        }
        if (C += 1, I.routeTier !== "external_paid_hero" && C > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const T = o();
          return {
            ok: !1,
            haltedReasonCode: "RETRY_LIMIT_REACHED",
            statusCode: 429,
            messageZh: `步骤「${I.labelZh}」连续失败超过上限（${r.maxRetriesPerStep} 次），已暂停并保留已完成步骤。`,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: u,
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
              createdAtIso: T
            }),
            totalRunSpentUsd: q(m, "totalRunSpentUsd")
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
      newCacheEntries: h,
      nextPermissionMode: s,
      needsMeCard: null,
      totalRunSpentUsd: q(m, "totalRunSpentUsd")
    };
  } finally {
    Ad(
      n.approvalToken?.tokenId,
      g
    );
  }
}
function $d(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function ga(e, t, n, o) {
  const r = Ge(t, `${e}.capUsd`), s = Ge(n, `${e}.spentUsd`), c = Ge(o, `${e}.reservedUsd`), i = q(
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
    tone: $d(l)
  });
}
function Vu(e) {
  const t = $e.parse(
    e.budgetGuard ?? pt
  ), n = e.runSpentUsd ?? 0, o = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, o), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: ga("run", t.runCostCapUsd, n, s),
    project: ga(
      "project",
      t.projectCostCapUsd,
      o,
      s
    ),
    cycle: ga("cycle", t.cycleCostCapUsd, r, s)
  });
}
const wd = f({
  schemaVersion: y(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: k().default(!0),
  includeMarkers: k().default(!0),
  prettyPrint: k().default(!0)
}), Dd = f({
  version: y(["1.10", "1.11"]).default("1.10"),
  targetApp: y(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: y(["relative", "absolute"]).default("relative"),
  includeSubtitles: k().default(!0)
}), Ld = f({
  container: y(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: y(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: y(["aac", "pcm_s16le"]).default("aac"),
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive(),
  bitrateKbps: p().int().positive().default(18e3),
  pixelFormat: y(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: a().min(1)
}), Fd = y(["otio", "fcpxml", "local-render"]), Ud = f({
  id: a().min(1),
  projectId: a().min(1),
  projectRevision: G,
  format: Fd,
  range: Ie.optional(),
  otio: wd.optional(),
  fcpxml: Dd.optional(),
  localRender: Ld.optional(),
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
}), J = p().finite().int().nonnegative(), we = p().finite().int().positive(), Bd = y(["select", "blade"]), Zd = y([
  "video",
  "take",
  "audio",
  "subtitle"
]);
f({
  activeTool: Bd,
  snappingEnabled: k(),
  snapTolerancePx: p().finite().positive(),
  zoomPxPerSec: p().finite().positive(),
  playheadFrame: J,
  selectedClipIds: _(a().min(1)),
  hoveredBladeFrame: J.nullable(),
  activeSnapGuideFrame: J.nullable(),
  inlineEditingSubtitleId: a().min(1).nullable()
}).strict();
const Vd = f({
  op: E("split_clip"),
  trackId: a().min(1),
  clipId: a().min(1),
  atFrame: J
}).strict(), Gd = f({
  op: E("move_clip"),
  clipId: a().min(1),
  targetTrackId: a().min(1),
  newStartFrame: J
}).strict(), Hd = f({
  op: E("trim_clip"),
  clipId: a().min(1),
  edge: y(["in", "out"]),
  newFrame: J
}).strict(), jd = f({
  op: E("ripple_delete_clip"),
  trackId: a().min(1),
  clipId: a().min(1)
}).strict(), Kd = f({
  op: E("insert_clip"),
  trackId: a().min(1),
  mediaAssetId: a().min(1),
  atFrame: J,
  durationFrames: we,
  mode: y(["insert", "append"])
}).strict(), zd = f({
  op: E("close_gaps"),
  trackId: a().min(1)
}).strict(), qd = f({
  op: E("snap_to_beats"),
  trackId: a().min(1),
  clipIds: _(a().min(1)).optional(),
  beatKind: y(["downbeat", "all"]).optional()
}).strict(), Wd = f({
  op: E("upsert_subtitle_cue"),
  cueId: a().min(1).optional(),
  startFrame: J,
  endFrame: we,
  text: a().trim().min(1)
}).strict(), Yd = f({
  op: E("toggle_track"),
  trackId: a().min(1),
  flag: y(["solo", "mute", "locked"]),
  value: k()
}).strict(), Xd = Ce("op", [
  Vd,
  Gd,
  Hd,
  jd,
  Kd,
  zd,
  qd,
  Wd,
  Yd
]), Wo = Xd.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: H.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Qd = f({
  clipId: a().min(1),
  label: a().min(1),
  mediaAssetId: a().min(1),
  startFrame: J,
  endFrame: we,
  sourceInFrame: J,
  sourceOutFrame: we
}).strict(), Jd = f({
  trackId: a().min(1),
  kind: Zd,
  name: a().min(1),
  solo: k(),
  mute: k(),
  locked: k(),
  clips: _(Qd)
}).strict(), ec = f({
  cueId: a().min(1),
  startFrame: J,
  endFrame: we,
  text: a().min(1)
}).strict(), tc = f({
  frame: J,
  kind: y(["downbeat", "beat"]),
  strength: p().finite().min(0).max(1)
}).strict(), ac = f({
  mediaAssetId: a().min(1),
  label: a().min(1),
  kind: y(["video", "image", "audio"]),
  durationFrames: we
}).strict(), nc = f({
  trackId: a().min(1),
  startFrame: J,
  endFrame: we
}).strict(), oc = f({
  id: a().min(1),
  name: a().min(1),
  trackCount: J,
  clipCount: J,
  durationSeconds: p().finite().min(0)
}).strict(), ic = f({
  projectPath: a().min(1).nullable(),
  revision: G,
  fps: p().finite().positive(),
  durationFrames: we,
  playheadFrame: J,
  selectedClipIds: _(a().min(1)),
  tracks: _(Jd),
  subtitles: _(ec),
  beatMarkers: _(tc),
  availableMedia: _(ac),
  gapsDetected: _(nc),
  activeTimelineId: a().min(1).optional(),
  activeTimelineName: a().min(1).optional(),
  timelines: _(oc).optional()
}).strict();
f({
  projectPath: a().min(1).nullable().optional()
}).strict();
const sc = f({
  projectPath: a().min(1).optional(),
  expectedRevision: G,
  botId: a().min(1),
  role: oa,
  mode: E("propose_only"),
  targetAnchor: $t,
  actionBubbleZh: a().trim().min(1),
  operations: _(Wo).min(1),
  nowIso: a().min(1).optional()
}).strict(), rc = f({
  valid: k(),
  gapCount: J,
  overlapCount: J,
  outOfBoundsCount: J
}).strict(), Yo = f({
  proposalId: a().min(1),
  expectedRevision: G,
  botId: a().min(1),
  role: oa,
  mode: E("propose_only"),
  targetAnchor: $t,
  actionBubbleZh: a().min(1),
  operations: _(Wo).min(1),
  requiresNeedsMe: k(),
  needsMeDecisionId: a().min(1).optional(),
  appliedToMainTrack: E(!1),
  selfQc: rc,
  createdAtIso: a().min(1)
}).strict(), tn = y([
  "fal",
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
y([
  "image",
  "video",
  "motion_graphic"
]);
const an = y(["image", "video", "audio", "3d"]), Xo = y(["single", "multi_model"]), Qo = y([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), Jo = y([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]), dc = y([
  "available",
  "permission_required",
  "unsupported",
  "invalid_key",
  "network_error",
  "unavailable"
]), ei = f({
  providerId: tn,
  status: dc,
  amount: p().finite().optional(),
  unit: y(["usd", "credits"]).optional(),
  currency: a().max(16).optional(),
  approxUsd: p().finite().optional(),
  formattedLabel: a().min(1).max(120),
  hintZh: a().max(300).optional(),
  checkedAtIso: a().min(1).max(64)
}).strict();
f({
  providerId: tn,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Qo,
  encryptedBlobBase64: a().min(1),
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: Jo,
  lastBalance: ei.optional()
}).strict();
f({
  providerId: tn,
  keyAlias: a().trim().min(1).max(80),
  maskedPreview: a().min(1).max(64),
  storageBackend: Qo,
  lastVerifiedAtIso: a().min(1).optional(),
  verifyStatus: Jo,
  lastBalance: ei.optional()
}).strict();
const ti = y([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), cc = /^[a-z0-9-]+\/[a-z0-9._/-]+$/, Un = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function lc(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || Un.has(e) || !cc.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const n of t)
    if (n.length === 0 || n === "." || n === ".." || n.startsWith(".") || n.endsWith(".") || Un.has(n))
      return !1;
  return !0;
}
const He = a().refine(
  lc,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), nn = y([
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
]), mc = f({
  q: a().trim().max(256).optional(),
  modality: an.optional(),
  category: nn.optional(),
  limit: p().int().min(1).max(100).optional(),
  cursor: a().min(1).max(2048).optional(),
  includePricing: k().optional()
}).strict(), ai = y(["fal_platform_api", "offline_preset_catalog"]), uc = f({
  endpointId: He,
  displayName: a().trim().min(1).max(120),
  category: nn,
  modality: an,
  description: a(),
  status: a(),
  tags: _(a()),
  thumbnailUrl: a().url().optional(),
  modelUrl: a().url().optional(),
  licenseType: a().optional(),
  kind: a().optional(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  source: ai
}).strict();
f({
  models: _(uc),
  nextCursor: a().nullable(),
  hasMore: k(),
  source: ai,
  pricingAvailable: k(),
  notice: a().optional()
}).strict();
const sa = f({
  modelId: He,
  displayName: a().trim().min(1).max(120),
  modality: an,
  category: nn.optional(),
  isCustomEndpoint: k(),
  supportsImageToVideo: k(),
  estimatedUnitCostUsd: p().finite().min(0).max(100).nullable(),
  unitPriceUsd: p().finite().nonnegative().optional(),
  pricingUnit: a().optional(),
  typicalLatencySec: p().finite().positive().max(600),
  strengthTags: _(ti).min(1)
}).strict(), on = f({
  localMotionGraphicAlwaysOn: E(!0).default(!0),
  preferMotionGraphicForGraphics: k().default(!0),
  allowAllProviderModels: k().default(!0),
  pinnedFavoriteModelIds: _(He).default([]),
  blockedModelIds: _(He).default([]),
  enabledModelIds: _(He).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: _(sa).default([]),
  defaultDispatchMode: Xo.default("single"),
  maxConcurrentCompareModels: p().int().min(1).max(3).default(2)
}).strict(), ni = y([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), pc = y([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), Fe = f({
  shotId: a().min(1),
  shotSemanticClass: ni,
  chosenChannel: pc,
  selectedModelIds: _(He),
  estimatedCostUsd: p().finite().min(0),
  pricingUnknown: E(!0).optional(),
  rationaleZh: a().min(1)
}).strict(), fc = y([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
f({
  jobId: a().min(1),
  endpointId: He,
  requestId: a().min(1),
  status: fc,
  queuePosition: p().int().min(0).optional(),
  statusUrl: a().min(1),
  responseUrl: a().min(1),
  cancelUrl: a().min(1),
  downloadedLocalPath: a().min(1).optional()
}).strict();
const sn = "alibaba/happy-wan/", rn = y([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), hc = y(["480p", "720p", "1080p"]), Gu = y(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), oi = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), ii = "1080p", Pa = 5, gc = 45;
function dn(e) {
  return e.startsWith(sn);
}
function cn(e) {
  if (!dn(e)) return;
  const t = e.slice(sn.length).replace(/^prime\//, ""), n = rn.safeParse(t);
  return n.success ? n.data : void 0;
}
function Ic(e) {
  return Math.min(gc, Math.max(2, e));
}
const _c = {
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
    ...rn.options.map((e) => ({
      modelId: `${sn}${e}`,
      displayName: `HappyWan 4.0 · ${_c[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: Pa * oi[ii],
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
function Sc(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const n = t?.trim().toLowerCase() ?? "";
  return n === "generation" || n === "video" || n === "image" || si.has(n) ? e : null;
}
function vc(e, {
  durationSec: t,
  actualDurationSec: n,
  resolution: o = ii,
  catalogEntry: r
} = {}) {
  if (cn(e)) {
    const u = n ?? Ic(
      t === void 0 || Number.isNaN(t) ? Pa : t
    ), h = oi[o] * 100;
    return Math.round(u * h) / 100;
  }
  const s = r?.modelId === e ? r : ra.find((u) => u.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = Sc(s.unitPriceUsd, s.pricingUnit), i = s.pricingUnit?.trim().toLowerCase() ?? "";
  if (c === null || !si.has(i)) return c;
  const d = n ?? t ?? Pa;
  if (!Number.isFinite(d) || d <= 0) return null;
  const l = c * d;
  return Number.isFinite(l) ? l : null;
}
function bc(e) {
  const t = cn(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function Hu(e) {
  const t = mc.parse(e), n = t.q?.toLowerCase() ?? "", o = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = ra.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: bc(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !dn(d.modelId) ? {
      unitPriceUsd: d.estimatedUnitCostUsd,
      pricingUnit: "generation"
    } : {},
    source: s
  })).filter(
    (d) => (!t.modality || t.modality === d.modality) && (!t.category || t.category === d.category) && `${d.endpointId} ${d.displayName} ${d.tags.join(" ")}`.toLowerCase().includes(n)
  ), i = r + o < c.length;
  return {
    models: c.slice(r, r + o),
    hasMore: i,
    nextCursor: i ? `preset:${r + o}` : null,
    source: s,
    pricingAvailable: !1,
    notice: "当前仅搜索内置模型。在桌面版保存 fal 密钥后可搜索全部模型。"
  };
}
const kc = Object.freeze(
  on.parse({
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
function yc(e = [], t = ra) {
  const n = /* @__PURE__ */ new Map();
  for (const o of t)
    n.set(o.modelId, o);
  for (const o of e)
    n.set(o.modelId, sa.parse(o));
  return Array.from(n.values());
}
const Re = Object.freeze({
  repo: "ovs-offline://github.com/kangarooking/director-skills",
  commit: "301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5",
  license: "MIT"
}), ln = [
  "seedance-motion-studio",
  "cinematic-asset-prompts",
  "action-fight-prompt",
  "emotion-performance-director",
  "travel-skill",
  "travel-photo-to-video"
], Cc = y(ln), Ac = [
  ...ln,
  "ovs-cinematic-taste",
  "ovs-brand-15s",
  "ovs-beat-tighten",
  "ovs-caption-polish"
], Bn = y(Ac), Tc = f({
  repo: E(Re.repo),
  commit: E(Re.commit),
  license: E(Re.license)
}).strict(), Ec = f({
  skillId: Cc,
  labelZh: a().min(1).max(64),
  descriptionZh: a().min(1).max(200),
  category: E("director"),
  triggerPromptZh: a().min(1).max(320),
  recommendedRoles: _(a().min(1)).min(1),
  upstreamSource: Tc
}).strict(), Rc = [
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
    upstreamSource: Re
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
    upstreamSource: Re
  },
  {
    skillId: "action-fight-prompt",
    labelZh: "动作打戏分时序提示词",
    descriptionZh: "按 2–3 秒因果链、环境反馈与资产锁定设计电影级打斗与追逐提示词",
    category: "director",
    triggerPromptZh: "请使用 action-fight-prompt 为当前动作片段设计 2–3 秒分时序因果链与环境反馈提示词",
    recommendedRoles: ["storyboard-visual", "producer-director"],
    upstreamSource: Re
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
    upstreamSource: Re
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
    upstreamSource: Re
  },
  {
    skillId: "travel-photo-to-video",
    labelZh: "旅拍照片首帧图生视频",
    descriptionZh: "将 1–10 张真实旅拍照片智能排序并生成统一视觉母版与逐镜克制运镜提示词",
    category: "director",
    triggerPromptZh: "请使用 travel-photo-to-video 为上传的旅拍照片规划推荐分镜顺序、统一视觉母版与逐镜首帧图生视频提示词",
    recommendedRoles: ["storyboard-visual", "visual-pack-partner"],
    upstreamSource: Re
  }
], da = Object.freeze(
  Rc.map((e) => {
    const t = Ec.parse(e);
    return Object.freeze({
      ...t,
      recommendedRoles: Object.freeze([
        ...t.recommendedRoles
      ]),
      upstreamSource: Object.freeze({ ...t.upstreamSource })
    });
  })
), ri = new Map(da.map((e) => [e.skillId, e]));
function xc(e) {
  return ri.has(e);
}
function ju(e) {
  return ri.get(e);
}
function Ku(e) {
  return da.filter(
    (t) => t.recommendedRoles.includes(e)
  );
}
const Nc = [...ln].sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), Mc = new RegExp(
  `(?:^|[\\s/])(${Nc})(?=$|[\\s,，。.:：;；!?！？)）\\]】])`
);
function zu(e) {
  if (!e) return;
  const n = Mc.exec(e)?.[1];
  return n && xc(n) ? n : void 0;
}
const W = a().trim().min(1).max(160), yt = a().trim().min(1).max(200), Ft = a().trim().min(1).max(2e3), tt = p().int().min(0).max(10368e3), Ct = p().finite().min(0).max(86400), Wt = { startFrame: tt.optional(), startSec: Ct.optional() }, Ia = { durationFrames: tt.min(1).optional(), durationSec: Ct.gt(0).optional() }, Ut = { clipId: W.optional(), trackId: W.optional(), clipIndex: p().int().min(0).max(1e5).optional() }, _a = ge([co, E("cross_dissolve")]), Zn = V(W, ge([p().finite().min(-1e5).max(1e5), k(), yt])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), mn = f({
  type: E("import_local_media"),
  filePath: a().min(1).max(4096),
  targetTrack: W.optional(),
  ...Wt,
  title: yt.optional(),
  replaceTrack: k().optional()
}).strict(), Oc = mn.omit({ type: !0 }).extend({
  requestId: a().uuid(),
  fileName: a(),
  parentDir: a(),
  sizeBytes: p().int().nonnegative(),
  mediaKind: y(["video", "audio", "image"])
}).strict(), $a = Ce("type", [
  f({
    type: E("set_project_meta"),
    title: yt.optional(),
    fps: p().finite().min(12).max(120).optional(),
    width: p().int().min(256).max(7680).optional(),
    height: p().int().min(256).max(7680).optional()
  }).strict(),
  f({
    type: E("add_shot_clip"),
    trackId: W.optional(),
    trackKind: lo.optional(),
    title: yt.optional(),
    label: yt.optional(),
    ...Wt,
    ...Ia,
    prompt: Ft.optional(),
    notes: Ft.optional(),
    transitionIn: _a.optional(),
    colorTag: W.optional()
  }).strict(),
  mn,
  f({ type: E("trim_clip"), ...Ut, inFrame: tt.optional(), outFrame: tt.optional(), ...Ia }).strict(),
  f({ type: E("split_clip"), ...Ut, atFrame: tt.optional(), atSec: Ct.optional() }).strict(),
  f({ type: E("move_clip"), ...Ut, targetTrackId: W.optional(), ...Wt }).strict(),
  f({ type: E("delete_clip"), ...Ut }).strict(),
  f({
    type: E("upsert_subtitle"),
    subtitleId: W.optional(),
    ...Wt,
    endFrame: tt.optional(),
    endSec: Ct.optional(),
    text: Ft,
    style: f({
      position: y(["bottom", "top", "center"]).optional(),
      color: a().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: p().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  f({
    type: E("update_color_grade"),
    exposure: p().min(-6).max(6).optional(),
    contrast: p().min(0).max(3).optional(),
    saturation: p().min(0).max(3).optional(),
    temperature: p().min(-100).max(100).optional(),
    warmth: p().finite().min(-100).max(100).optional(),
    lutPreset: W.optional()
  }).strict(),
  f({
    type: E("set_transition"),
    clipId: W.optional(),
    boundary: y(["in", "out"]).optional(),
    transitionType: _a.optional(),
    typeName: _a.optional(),
    ...Ia
  }).strict(),
  f({ type: E("apply_motion_graphic"), clipId: W.optional(), preset: W, params: Zn }).strict(),
  f({ type: E("apply_motion_3d"), clipId: W.optional(), preset: W, params: Zn }).strict(),
  f({
    type: E("propose_ai_generation"),
    prompt: Ft,
    modelId: W.optional(),
    modality: y(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: Ct.gt(0).max(600).optional(),
    aspectRatio: a().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: W.optional()
  }).strict(),
  f({
    type: E("create_timeline"),
    name: a().trim().min(1).max(160),
    width: p().int().min(256).max(7680).optional(),
    height: p().int().min(256).max(7680).optional(),
    fps: p().finite().min(12).max(120).optional(),
    aspectRatio: a().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    switchTo: k().optional()
  }).strict(),
  f({
    type: E("duplicate_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160).optional(),
    newName: a().trim().min(1).max(160).optional(),
    switchTo: k().optional()
  }).strict(),
  f({
    type: E("switch_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160).optional()
  }).strict(),
  f({
    type: E("rename_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160)
  }).strict(),
  f({
    type: E("delete_timeline"),
    timelineId: W.optional(),
    name: a().trim().min(1).max(160).optional()
  }).strict()
]), Pc = _($a).max(64), $c = f({
  batchKey: a().min(1),
  appliedCount: p().int().nonnegative(),
  skippedCount: p().int().nonnegative(),
  proposalCount: p().int().nonnegative(),
  summaryZh: a(),
  status: y(["applied", "proposed", "undone", "skipped"]),
  warnings: _(a()).optional(),
  pendingActions: Pc.optional(),
  pendingMediaAuthorizations: _(Oc).max(64).optional()
}).strict(), wc = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "import_local_media",
  "move_clip",
  "upsert_subtitle"
]), Dc = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "trim_clip",
  "set_transition"
]);
function Yt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Vn(e) {
  if (!Yt(e)) return e;
  const t = typeof e.type == "string" ? e.type : "", n = wc.has(t), o = Dc.has(t);
  if (!n && !o) return e;
  const r = Object.prototype.hasOwnProperty.call(e, "pos"), s = Object.prototype.hasOwnProperty.call(e, "dur");
  if (!r && !s) return e;
  const c = { ...e };
  if (n && r && c.startSec === void 0 && c.startFrame === void 0) {
    const i = c.pos;
    if (typeof i == "number" && Number.isFinite(i) && i >= 0)
      c.startSec = i, delete c.pos;
    else if (Yt(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "startFrame" || l === "startSec") && (i.startFrame !== void 0 && (c.startFrame = i.startFrame), i.startSec !== void 0 && (c.startSec = i.startSec), delete c.pos);
    }
  }
  if (o && s && c.durationSec === void 0 && c.durationFrames === void 0) {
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
function Lc(e) {
  let t = "", n = !1, o = !1;
  for (let r = 0; r < e.length; r += 1) {
    const s = e[r];
    if (n) {
      t += s, o ? o = !1 : s === "\\" ? o = !0 : s === '"' && (n = !1);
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
function Fc(e) {
  const t = [], n = [], o = (d) => {
    let l;
    try {
      l = JSON.parse(d.length <= 131072 ? d : "");
    } catch {
      n.push("动作块不是有效的 JSON。");
      return;
    }
    const u = l && typeof l == "object" && "actions" in l ? l.actions : l;
    if (!Array.isArray(u)) {
      n.push("动作块必须是 JSON 数组或包含 actions 数组的对象。");
      return;
    }
    let h = u.length > 64;
    u.slice(0, 64).forEach((m, g) => {
      const I = $a.safeParse(Vn(m));
      if (I.success)
        t.length < 64 ? t.push(I.data) : h = !0;
      else {
        const C = I.error.issues[0];
        n.push(`第 ${g + 1} 项动作无效：${C?.path.join(".") || "动作"} ${C?.message ?? ""}`);
      }
    }), h && n.push("超出 64 项动作上限。");
  }, r = (d) => {
    if (d.length > 131072) return !1;
    let l;
    try {
      l = JSON.parse(Lc(d));
    } catch {
      return !1;
    }
    const u = Array.isArray(l) ? l : Yt(l) && Array.isArray(l.actions) ? l.actions : null;
    if (!u || u.length === 0 || u.length > 64 || t.length + u.length > 64)
      return !1;
    const h = [];
    for (const m of u) {
      const g = $a.safeParse(Vn(m));
      if (!g.success) return !1;
      h.push(g.data);
    }
    return t.push(...h), !0;
  };
  let s, c = 0;
  const i = [];
  for (const d of e.matchAll(/^ {0,3}(`{3,}|~{3,})([^\r\n]*)(?:\r?\n|$)/gm)) {
    const l = d[1], u = d[2].trim(), h = d.index + d[0].length;
    if (s) {
      if (u || l[0] !== s.marker[0] || l.length < s.marker.length) continue;
      const m = e.slice(s.bodyStart, d.index);
      s.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), o(m), c = h) : s.kind === "json" && r(m) && (i.push(e.slice(c, s.fenceStart)), c = h), s = void 0;
    } else {
      const m = u.toLowerCase(), g = l[0] === "`" && m === "ovs-actions" ? "ovs-actions" : m === "json" || m === "jsonc" ? "json" : "other";
      s = { marker: l, kind: g, fenceStart: d.index, bodyStart: h };
    }
  }
  return s?.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), n.push("动作块未关闭。")) : i.push(e.slice(c)), { displayText: i.join("").trim(), actions: t, warnings: n };
}
const di = /\.(?:mp4|mov|webm|png|jpe?g|webp|wav|mp3|m4a|aac)$/i, Uc = /(?:contact-sheet|contact_sheet|fullres_inspect|gui-|screenshot|thumb|\.tmp)/i, Bc = /(?:hud|overlay|alpha|transparent|caption|title|lower[_-]?third)/i, Zc = /(?:^|[\/_-])(?:sfx|foley|whoosh|boom|impact|vo|voice|voiceover|narration|dub)(?:[._\/-]|$)|音效|配音|旁白/i;
function Gn(e) {
  return e.trim().replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function Vc(e) {
  const t = e.toLowerCase();
  return /\.(?:png|jpe?g|webp)$/.test(t) ? "trk_v2" : t.endsWith(".webm") ? Bc.test(t) ? "trk_v2" : "trk_v1" : /\.(?:mp4|mov)$/.test(t) ? "trk_v1" : /\.(?:wav|mp3|m4a|aac)$/.test(t) ? Zc.test(e) ? "trk_a2" : "trk_a1" : "trk_v1";
}
function Gc(e) {
  let t = e.trim();
  for (; /[.,;:!?)\]}>"'`，。；！？、]$/.test(t) && !di.test(t); )
    t = t.slice(0, -1);
  return t;
}
function qu(e, t = {}) {
  if (t.permissionMode !== "generate_without_asking" && t.permissionMode !== "auto_execute")
    return [];
  if (!e || typeof e != "string") return [];
  const n = /* @__PURE__ */ new Set();
  if (t.existingUris) {
    for (const i of t.existingUris)
      if (typeof i == "string" && i.trim().length > 0) {
        const d = i.startsWith("file://") ? i.slice(7) : i;
        n.add(Gn(d));
      }
  }
  const o = [], r = (i, d) => {
    let l = d.trim();
    if (l.startsWith("file:///")) l = l.slice(7);
    else if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(l)) return;
    l = Gc(l), !(!l.startsWith("/") || l.startsWith("//") || l.includes("..") || /[\u0000-\u001f\u007f]/.test(l)) && di.test(l) && (Uc.test(l) || o.push({ index: i, filePath: l }));
  };
  for (const i of e.matchAll(/`([^`\r\n]+)`|"([^"\r\n]+)"|'([^'\r\n]+)'|\]\(([^)\r\n]+)\)/g)) {
    const d = i[1] ?? i[2] ?? i[3] ?? i[4] ?? "";
    r(i.index ?? 0, d);
  }
  for (const i of e.matchAll(/(?:^|[\s(:：=,\[，、])((?:file:\/\/)?\/[^\s`"'()<>\[\]{}]+)/g)) {
    const d = i.index ?? 0, l = Math.max(0, d - 24), u = d + i[0].length - i[1].length, h = e.slice(l, u);
    /(?:[a-zA-Z][a-zA-Z\d+.-]*:\/\/)\S*$/i.test(h) || r(d, i[1]);
  }
  o.sort((i, d) => i.index - d.index);
  const s = [], c = /* @__PURE__ */ new Set();
  for (const { filePath: i } of o) {
    const d = Gn(i);
    if (c.has(d) || n.has(d)) continue;
    c.add(d);
    const l = mn.safeParse({
      type: "import_local_media",
      filePath: i,
      targetTrack: Vc(i)
    });
    l.success && s.length < 64 && s.push(l.data);
  }
  return s;
}
const Hc = [
  "【成片铁律】原生能力优先：有原生视频理解/图像媒体生成直接用，不足或需确定性遥测再调外接AI/Blender/FFmpeg。",
  "禁Box/Sphere/Cylinder/Torus/线框拼装英雄主体，无Blender走$0 WebGL2 PBR(.glb)。",
  "2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"
].join(`
`), Hn = `用[...]或{ "actions": [...] }(clipIndex从0起;帧优先):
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
${Hc}`;
function jc(e, t) {
  if (e) {
    const n = e.trim(), o = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\"));
    if (o > 0) {
      const r = n[o];
      return `${n.slice(0, o)}${r}assets`;
    }
  }
  return t?.trim() || void 0;
}
function Wu(e) {
  const { project: t, filePath: n, outputDir: o } = e, { width: r, height: s, fps: c } = t.settings, i = (w, $ = 32) => Bt(Array.from(w).slice(0, $).join("")), d = t.tracks.flatMap((w) => w.clips.map(($) => ({ track: w, clip: $ }))), l = d.find(({ clip: w }) => w.id === t.selectedClipId)?.clip, u = d.flatMap(({ clip: w }) => w.subtitleCues), h = t.nodeGraphs.flatMap((w) => w.nodes).find((w) => w.kind === "color_grade"), m = t.nodeGraphs.flatMap((w) => w.nodes).find((w) => w.kind === "lut_3d"), g = e.playheadFrame ?? Math.round(fe(t.playhead) * c), I = "<untrusted-project-data>", C = "</untrusted-project-data>", A = 3072 - Ee(`${I}

${C}
${Hn}`).length, b = A - 88, T = [];
  let v = 0;
  const x = (w, $ = b) => {
    const B = Ee(w).length + (T.length ? 1 : 0);
    v + B <= $ && (T.push(w), v += B);
  }, R = d.reduce((w, { clip: $ }) => Math.max(
    w,
    fe($.timelineStart) + fe($.sourceRange.duration)
  ), 0);
  if (x(`工程：${i(t.name, 64)} ${r}x${s} ${c}fps ${R.toFixed(2)}s ${d.length} 片段`), t.timelines?.length) {
    const w = t.activeTimelineId ?? t.timelines[0].id, $ = t.timelines.map((B) => `${B.id === w ? "*" : ""}${i(B.name, 20)}`).join(" ");
    x(`时间轴(${t.timelines.length})：${$}`);
  }
  x(`播放头：${g}f ${(g / c).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`);
  const O = t.budgetGuard ?? pt, N = xt(t.costLedger);
  if (Id(O))
    x("预算：$0 纯本地模式（禁付费外调）");
  else {
    const w = Math.max(0, O.projectCostCapUsd - N);
    x(`预算：单次上限 $${O.runCostCapUsd.toFixed(2)} · 工程已花 $${N.toFixed(2)} / 上限 $${O.projectCostCapUsd.toFixed(2)}（剩余 $${w.toFixed(2)}）`);
  }
  if (x(`选中：${l ? `${i(l.id, 160)} ${i(l.name)}` : "无"}`), x(`字幕：${u.length} ${u.slice(0, 2).map((w) => i(w.text, 20)).join(" ")}`), h?.kind === "color_grade") {
    const { exposure: w, contrast: $, saturation: B, temperature: z } = h.params;
    x(`调色：exposure=${w} contrast=${$} saturation=${B} temperature=${z} lut=${m?.kind === "lut_3d" && m.params.lutId ? i(m.params.lutId) : "-"}`);
  }
  const M = t.assetReferences;
  if (M && M.length > 0) {
    const w = (Y) => Y.replace(/[\r\n\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\[/g, "(").replace(/\]/g, ")").trim(), $ = (Y) => Y.replace(/</g, "\\u003c").replace(/>/g, "\\u003e"), B = M.length, z = `assets(${B}): `, ce = Math.max(0, Math.min(360, b - v - (T.length ? 1 : 0))), te = [];
    for (let Y = 0; Y < B; Y += 1) {
      const ie = M[Y], Le = $(w(ie.id)), D = $(w(ie.kind)), ae = Array.from(w(ie.name)).slice(0, 24), ft = $(ae.join("")), qe = `${Le}[${D}:${ft}]`, An = B - (Y + 1), ht = An > 0 ? ` (+${An} more)` : "", Bi = `${z}${[...te, qe].join(", ")}${ht}`;
      if (Ee(Bi).length <= ce)
        te.push(qe);
      else {
        if (te.length === 0) {
          const gt = [...ae];
          for (; gt.length > 0 && Ee(`${z}${Le}[${D}:${$(gt.join(""))}]${ht}`).length > ce; )
            gt.pop();
          const Zi = gt.length > 0 ? `${z}${Le}[${D}:${$(gt.join(""))}]${ht}` : Ee(`${z}${Le}[${D}]${ht}`).length <= ce ? `${z}${Le}[${D}]${ht}` : `${z}(+${B} more)`;
          x(Zi);
        }
        break;
      }
    }
    if (te.length > 0) {
      const Y = B - te.length;
      x(`${z}${te.join(", ")}${Y > 0 ? ` (+${Y} more)` : ""}`);
    }
  }
  const S = (w) => /^[\w.-]+$/.test(w) ? w : Bt(w);
  x(`轨道：${t.tracks.map((w) => `${S(w.id)}:${w.kind}`).join(" ")}`);
  const F = d.slice(0, 30);
  let L;
  for (const [w, { track: $, clip: B }] of F.entries()) {
    $.id !== L && (x(`[${S($.id)}]`), L = $.id);
    const z = fe(B.timelineStart), ce = z + fe(B.sourceRange.duration), te = `${S(B.id)} ${Math.round(z * c)}-${Math.round(ce * c)}f `, Y = Math.floor((b - v) / (F.length - w)), ie = Array.from(B.name).slice(0, 32);
    for (; ie.length && Ee(te + i(ie.join(""))).length + 1 > Y; ) ie.pop();
    x(ie.length ? te + i(ie.join("")) : te.trimEnd());
  }
  const U = jc(n, o);
  return U && x(`输出目录：${Bt(U)}`, A), n && x(`工程路径：${Bt(n)}`, A), `${I}
${T.join(`
`)}
${C}
${Hn}`;
}
function Bt(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const ca = y([
  "orca-plugin",
  "desktop-standalone"
]), jn = f({
  carrierMode: ca,
  embedBotChat: k(),
  showPluginConfigSidebar: k(),
  canJumpToOrcaGroup: k()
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
function Yu(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? jn.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : jn.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const Kc = y([
  "orca_real_bot",
  "builtin_local_perspective"
]), ci = y([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), zc = f({
  hasVideoStudioMcp: k(),
  installedOvsSkills: _(a().min(1)),
  soulCapabilityTag: k(),
  explicitProjectBinding: k()
}).strict(), li = f({
  name: a().min(1).optional(),
  on: a().min(1).optional(),
  serverTargetKind: y(["server", "client"]).optional()
}).strict(), mi = f({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  agent: a().min(1),
  origin: Kc,
  linkState: ci,
  paused: k(),
  isDefaultLead: k(),
  specialtySummary: a().min(1),
  signals: zc,
  hostLabel: a().min(1).optional(),
  isRemoteHost: k().optional(),
  server: li.optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: k().optional()
}).strict(), qc = f({
  proposalId: a().min(1),
  titleZh: a().min(1),
  authorBotName: a().min(1),
  status: y(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: a().min(1)
}).strict(), Xu = f({
  activeProjectPath: a().min(1).nullable(),
  editorOpen: k(),
  mcpServerStatus: y(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: a().min(1).nullable(),
  defaultResponderBotId: a().min(1).nullable(),
  discoveredBots: _(mi),
  defaultPermissionMode: ut,
  defaultCostCapUsd: p().finite().min(0.1).max(100),
  recentProposals: _(qc)
}).strict(), Wc = f({
  command: a().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  available: k(),
  unavailableReasonZh: a().min(1).optional()
}).strict(), Yc = f({
  skillId: a().min(1),
  labelZh: a().min(1),
  descriptionZh: a().min(1),
  triggerPromptZh: a().min(1),
  category: y(["quick", "director"]).optional()
}).strict(), Xc = f({
  serverId: a().min(1),
  labelZh: a().min(1),
  status: y(["ready", "offline", "setup_required"]),
  toolCount: p().int().min(0)
}).strict(), Qc = f({
  harnessId: a().min(1),
  supportsMultimodalFiles: k(),
  slashCommands: _(Wc),
  installedSkills: _(Yc),
  mcpServers: _(Xc),
  supportsThinkingStream: k(),
  supportsToolCallInspection: k(),
  supportsInterruptAndQueue: k(),
  supportsNativeSessionHandoff: k()
}).strict(), Jc = y([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), el = f({
  callId: a().min(1),
  toolName: a().min(1),
  argsPreview: a(),
  durationMs: p().finite().min(0),
  status: y(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: a()
}).strict(), tl = f({
  workerId: a().min(1),
  labelZh: a().min(1),
  status: y(["running", "done", "blocked"]),
  targetAnchor: a().min(1).optional()
}).strict(), al = f({
  artifactId: a().min(1),
  kind: y(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: a().min(1),
  uriOrPath: a().min(1)
}).strict(), nl = f({
  stepId: a().min(1),
  kind: y(["tool", "assistant_note", "status"]),
  label: a().min(1),
  toolName: a().min(1).optional(),
  state: y(["running", "completed", "failed", "info", "interrupted"]).optional(),
  detail: a().optional()
}).strict(), ui = f({
  turnId: a().min(1),
  state: Jc,
  thinkingSummary: a().optional(),
  toolCalls: _(el),
  workerLinks: _(tl).optional(),
  artifactLinks: _(al).optional(),
  orcaChatId: a().min(1).optional(),
  orcaChatEnvironment: a().min(1).optional(),
  activitySteps: _(nl).optional(),
  startedAtMs: p().int().min(0).optional(),
  completedAtMs: p().int().min(0).optional(),
  agentStatusDetail: a().min(1).optional(),
  actionExecution: $c.optional()
}).strict(), un = f({
  attachmentId: a().min(1),
  kind: y(["image", "video", "audio", "project", "file"]),
  filePath: a().min(1),
  displayName: a().min(1),
  mimeType: a().min(1).optional(),
  sizeBytes: p().int().min(0).optional()
}).strict();
function Qu(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const pi = y([
  "user",
  "bot",
  "system"
]), ol = f({
  messageId: a().min(1),
  roomMessageId: a().uuid().optional(),
  senderType: pi,
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: _(un).optional(),
  slashCommand: a().min(1).optional(),
  mentions: _(a().min(1)),
  routedToBotIds: _(a().min(1)),
  sourceCarrier: ca,
  orcaChatId: a().min(1).optional(),
  readOnlySideChat: k().optional(),
  turnTrace: ui.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1)
}).strict(), il = y([
  "orca_linked_group",
  "local_builtin_studio"
]), sl = f({
  roomMode: il,
  defaultResponderBotId: a().min(1).nullable(),
  linkedBotIds: _(a().min(1)),
  messages: _(ol),
  executedActionBatchKeys: _(a().min(1)).optional()
}).strict(), fi = Object.freeze([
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
function pn(e) {
  for (const t of fi)
    if (t.test(e))
      return !0;
  return !1;
}
const rl = y([
  "orca_custom_editor",
  "desktop_app"
]), Ju = f({
  schemaVersion: E(1),
  activeProjectPath: a().min(1).nullable(),
  activeProjectRevision: G,
  carrier: rl,
  defaultResponderBotId: a().min(1).nullable(),
  linkedStudioBots: _(a().min(1)),
  permissionMode: ut,
  pendingNeedsMeIds: _(a().min(1)),
  updatedAtIso: a().min(1)
}).strict().superRefine((e, t) => {
  const n = (o, r) => {
    typeof o == "string" && pn(o) && t.addIssue({
      code: H.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  n(e.activeProjectPath, ["activeProjectPath"]), n(e.defaultResponderBotId, ["defaultResponderBotId"]), n(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (o, r) => n(o, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (o, r) => n(o, ["pendingNeedsMeIds", r])
  );
}), ep = f({
  status: _o,
  orcaAppInstalled: k(),
  orcaCliPath: a().min(1).nullable(),
  runtimeReachable: k(),
  pluginInstalled: k(),
  recommendedActionZh: a().min(1),
  installPluginCommand: a().min(1),
  checkedAtIso: a().min(1),
  discoveredBots: _(mi),
  linkedCount: p().int().min(0),
  capableUnboundCount: p().int().min(0),
  unrelatedHiddenCount: p().int().min(0),
  probeDurationMs: p().finite().min(0),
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
    specialtySummary: Ze["director-bot"].responsibilityZh,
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
    specialtySummary: Ze["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: Ze["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: Ze["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function Kn(e) {
  const t = e && wa.some((n) => n.botId === e) ? e : "director-bot";
  return wa.map((n) => ({
    ...n,
    isDefaultLead: n.botId === t,
    signals: {
      ...n.signals,
      installedOvsSkills: [...n.signals.installedOvsSkills]
    }
  }));
}
function tp(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function Xt(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const ap = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function np(e = [], t = [], n) {
  const o = e.filter(Xt);
  if (o.length > 0) {
    const s = o.filter((i) => !i.paused);
    return {
      roomMode: "orca_linked_group",
      defaultResponderBotId: (s.find((i) => i.botId === n) ?? s.find((i) => i.linkState === "linked_ready") ?? s[0])?.botId ?? null,
      linkedBotIds: o.map((i) => i.botId),
      messages: [...t]
    };
  }
  return {
    roomMode: "local_builtin_studio",
    defaultResponderBotId: n && wa.some((s) => s.botId === n) ? n : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function op(e) {
  const { roomMode: t, orcaConnected: n } = e, o = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && n && o > 0;
  return Qc.parse({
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
    supportsNativeSessionHandoff: n
  });
}
function dl(e) {
  const t = [], n = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let o;
  for (; (o = n.exec(e)) !== null; ) {
    const r = (o[1] ?? o[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function cl(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function ip(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const Nt = (e) => e.replace(/./gu, (t) => {
  const n = t.toLowerCase();
  return n.length === t.length ? n : t;
}), hi = ["everyone", "全员", "all", "所有人", "全体"], zn = new Set(hi);
function ll(e, t = []) {
  const n = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), o = Nt(n), r = [...t, ...hi].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
  let c = -1;
  for (const { index: i } of n.matchAll(/@/g)) {
    const d = n[i - 1];
    if (i < c || i !== c && d && (!/[\s\p{P}]/u.test(d) || /[._%+-]/.test(d))) continue;
    const l = i + 1, u = r.find((m) => {
      if (!o.startsWith(m, l)) return !1;
      const g = n.slice(l + m.length);
      return !g || /^[\s\p{P}]/u.test(g) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(g);
    }), h = u ? n.slice(l, l + u.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(n.slice(l))?.[0];
    h && (s.add(h), c = l + h.length);
  }
  return [...s];
}
function ml(e) {
  const t = new Map(e.map((n) => [Nt(n.botId), n]));
  for (const n of e)
    for (const o of [
      n.displayName,
      n.displayName.replace(/\s+/g, ""),
      n.displayNameZh,
      n.alias,
      n.mentionHandle,
      n.role
    ]) {
      const r = o && Nt(o.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, n);
    }
  return t;
}
function sp(e, t, n) {
  const o = n.content.trim(), r = dl(o), s = cl(o);
  if (o.length === 0 && (!n.attachments || n.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((m) => m.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : Kn(e.defaultResponderBotId) : t, d = ml(i), l = n.explicitMentions && n.explicitMentions.length > 0 ? Array.from(
    new Set(
      n.explicitMentions.map((m) => m.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : ll(o, [...d.keys()]);
  if (l.length > 0) {
    const m = [], g = [], I = [], C = [], A = l.some((b) => zn.has(Nt(b)));
    if (A && e.roomMode === "orca_linked_group") {
      const b = i.filter(Xt);
      m.push(...new Set(b.filter((T) => !T.paused).map(({ botId: T }) => T))), m.length || C.push(...new Set(b.map(({ botId: T }) => T)));
    }
    for (const b of l) {
      const T = Nt(b);
      if (zn.has(T)) continue;
      const v = d.get(T);
      if (!v) {
        g.push(b);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!Xt(v)) {
          I.push(v.botId);
          continue;
        }
        if (v.paused) {
          if (A && m.length) continue;
          C.push(v.botId);
          continue;
        }
      } else if (v.paused) {
        C.push(v.botId);
        continue;
      }
      m.includes(v.botId) || m.push(v.botId);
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
      const b = I.map((T) => {
        const v = i.find((x) => x.botId === T);
        return v ? v.displayName : T;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_UNBOUND",
        unboundBotIds: I,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${b.join("、")}」尚未绑定本工程，请先在「管理可联动 Bots」中一键加入后再 @ 派单。`
      };
    }
    if (C.length > 0) {
      const b = C.map((T) => {
        const v = i.find((x) => x.botId === T);
        return v ? v.displayName : T;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: C,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${b.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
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
    const g = i.find((I) => I.botId === m);
    return g ? g.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: m,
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
  const u = i.filter((m) => m.origin === "builtin_local_perspective").length > 0 ? i.filter((m) => m.origin === "builtin_local_perspective") : Kn(e.defaultResponderBotId), h = u.find((m) => m.botId === e.defaultResponderBotId) ?? u[0];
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
f({
  messageId: a().min(1).optional(),
  senderType: pi.default("bot"),
  senderId: a().min(1),
  senderName: a().min(1),
  content: a().min(1),
  attachments: _(un).optional(),
  mentions: _(a().min(1)).default([]),
  routedToBotIds: _(a().min(1)).default([]),
  sourceCarrier: ca.default("orca-plugin"),
  turnTrace: ui.optional(),
  linkedProposalId: a().min(1).optional(),
  linkedDecisionId: a().min(1).optional(),
  createdAtIso: a().min(1).optional()
}).strict();
f({
  content: a(),
  senderId: a().min(1).default("creator-local"),
  senderName: a().min(1).default("创作者"),
  explicitMentions: _(a().min(1)).optional(),
  attachments: _(un).optional(),
  sourceCarrier: ca.default("desktop-standalone"),
  createdAtIso: a().min(1).optional()
}).strict();
const fn = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Zt = "bot-group-member-", ul = a().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === Zt.length + 36 && e.slice(0, Zt.length).toLowerCase() === Zt && fn.test(e.slice(Zt.length)), "Invalid Orca group member session ID"), gi = V(a().min(1), ul), pl = f({
  groupId: a().min(1),
  groupTitle: a().min(1),
  nativeGroupId: a().min(1).optional(),
  hostScope: a().min(1),
  serverOn: a().min(1).optional(),
  memberChatIdByBotId: gi
}).strict();
f({
  schemaVersion: E(1).default(1),
  linkedBotIds: _(a().min(1)).default([]),
  projectBindings: V(a().min(1), _(a().min(1))).default({}),
  defaultResponderByProject: V(a().min(1), a().min(1)).default({}),
  groupLabelByProject: V(a().min(1), a().min(1)).default({}),
  groupBindingByProject: V(a().min(1), pl).optional(),
  memberChatIdByBotId: gi.optional(),
  displayNameByBotId: V(a().min(1), a().min(1)).default({}),
  updatedAtIso: a().min(1).optional()
}).passthrough();
const qn = "you are responding in the shared group", Sa = "original human instruction", va = "Original human instruction (room message ", ba = "<quoted_room_history>", ka = "</quoted_room_history", Ii = 48e3, Qt = "[OVS-Turn:", Wn = /^\[OVS-Context:[^\r\n\]]*\]\s*/;
function fl(e) {
  return _i(e) !== void 0;
}
function _i(e) {
  if (e.startsWith(Qt))
    for (let t = Qt.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(Qt.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function hl(e) {
  const t = [];
  let n = 0, o = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + ba.length).toLowerCase() === ba) {
      c = i + ba.length, n === 0 && (t.push(e.slice(o, i)), r = c), n++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + ka.length).toLowerCase() !== ka) continue;
    let d = i + ka.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (n === 0) return null;
      c = d + 1, n--, n === 0 && (s = !0, t.push(`
`), r = -1, o = c);
    }
  }
  return n === 0 && t.push(e.slice(o)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function gl(e) {
  let t = 0;
  for (const n of e.split(`
`)) {
    const o = n.trimStart();
    if (o.slice(0, Sa.length).toLowerCase() === Sa) {
      const r = o.slice(Sa.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], u = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && fn.test(l) && u.startsWith(":") && (s = r.length - u.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + n.length - r.length + s + 1, roomMessageId: c };
    }
    t += n.length + 1;
  }
}
function Il(e) {
  return Si(e, !1);
}
function Si(e, t) {
  if (e.length > Ii) return null;
  const n = e.trim(), o = hl(n);
  if (!o || o.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = o;
  if (t && Da.test(r)) return null;
  const c = n.slice(0, qn.length).toLowerCase() === qn;
  if (c || s) {
    const i = gl(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && Da.test(n) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(va)) {
    const i = va.length + 36, d = e.slice(va.length, i);
    if (e.startsWith("):", i) && fn.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const Da = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im, St = "<studio_room_history>", ya = "</studio_room_history";
function Yn(e) {
  const t = e.trimStart();
  if (t.slice(0, St.length).toLowerCase() !== St)
    return e;
  let n = 0, o = 0;
  for (; o < t.length; ) {
    const r = t.indexOf("<", o);
    if (r < 0) break;
    if (t.slice(r, r + St.length).toLowerCase() === St) {
      n++, o = r + St.length;
      continue;
    }
    if (o = r + 1, t.slice(r, r + ya.length).toLowerCase() !== ya)
      continue;
    let s = r + ya.length;
    for (; s < t.length && t[s].trim() === ""; ) s++;
    if (t[s] === ">" && (n--, o = s + 1, n === 0))
      return t.slice(o).trimStart();
  }
  return null;
}
function _l(e) {
  if (e.length > Ii) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), n = Si(t, !0);
  if (!n) return null;
  let o = n.content.trim();
  const r = _i(o);
  if (r) {
    o = o.slice(Qt.length + r.length + 1).trim(), o = o.replace(Wn, "").trim();
    const s = Yn(o);
    if (s === null) return null;
    o = s.trim();
    const c = /^Creator Request:\r?\n/m.exec(o);
    c && (o = o.slice(c.index + c[0].length).trim());
  } else {
    o = o.replace(Wn, "").trim();
    const s = Yn(o);
    if (s === null) return null;
    o = s.trim();
  }
  return Da.test(o) ? null : { ...n, content: o, turnTag: r };
}
function Sl(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const n = e === "user" ? _l(t) : null, o = e === "user" ? n : Il(t);
  if (!o) return null;
  const r = o.content.trim();
  if (e === "assistant" && fl(r)) return null;
  const s = e === "assistant" ? Fc(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: o.roomMessageId,
    turnTag: n?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function rp(e, t) {
  const n = Sl(e, t);
  return n?.content ? { content: n.content, ...n.roomMessageId ? { roomMessageId: n.roomMessageId } : {} } : null;
}
function dp(e, t, n) {
  const o = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, o(t).toLowerCase(), o(n)]);
}
const cp = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), vl = y([
  "bot_chat_handoff",
  "native_host_card"
]), bl = y([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), vi = y([
  "native_host_cli",
  "safe_bridge_guided"
]), kl = y([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), yl = y(["orca_group", "custom_bots"]), Cl = f({
  botId: a().min(1),
  displayName: a().min(1),
  agent: a().min(1),
  specialtySummary: a().min(1),
  hasVideoStudioMcp: k(),
  installedOvsSkills: _(a().min(1)),
  soulCapabilityTag: k().optional(),
  paused: k().optional(),
  linkState: ci.optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: k().optional(),
  server: li.optional(),
  groupMemberChatId: a().min(1).optional(),
  chatsCount: p().int().min(0).optional(),
  hasHomeChat: k().optional()
}).strict();
f({
  groupId: a().min(1),
  name: a().min(1),
  groupKind: yl.optional(),
  nativeGroupId: a().min(1).optional(),
  ambiguityZh: a().min(1).optional(),
  hostLabel: a().min(1).optional(),
  isRemoteHost: k().optional(),
  serverOn: a().min(1).optional(),
  sourceMode: vi,
  replyMode: a().min(1).optional(),
  members: _(Cl),
  isVideoStudioCapable: k().optional()
}).strict();
const hn = y([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Al = f({
  roleKey: a().min(1),
  defaultName: a().min(1),
  isDefaultLead: k(),
  purposeOneLine: a().min(1),
  doesSummary: a().min(1),
  reportsSummary: a().min(1),
  requiredSkills: _(a().min(1)),
  recommendedAgent: a().min(1).optional()
}).strict(), Tl = f({
  perTask: p().finite().positive(),
  project: p().finite().positive()
}).strict(), El = f({
  templateId: hn,
  titleZh: a().min(1),
  summaryZh: a().min(1),
  defaultGroupName: a().min(1),
  recommendedBudgetCapUsd: Tl,
  members: _(Al).min(1)
}).strict(), Rl = f({
  roleKey: a().min(1),
  requestedName: a().min(1),
  displayName: a().min(1),
  botId: a().min(1).optional(),
  state: kl,
  isDefaultLead: k(),
  hasVideoStudioMcp: k(),
  offerCommandPreview: a().min(1).optional(),
  errorMessageZh: a().min(1).optional(),
  retryable: k().optional()
}).strict(), bi = f({
  suggestedGroupName: a().min(1),
  memberDisplayNames: _(a().min(1)),
  starterPromptZh: a().min(1)
}).strict(), lp = f({
  ok: k(),
  mode: vl,
  cardPoppedInOrca: k(),
  invokedOfferCli: k(),
  botPromptText: a().min(1),
  targetHintZh: a().min(1),
  offerCommands: _(a().min(1)),
  offerCommandPreview: a().min(1),
  messageZh: a().min(1)
}).strict(), mp = f({
  ok: k().optional(),
  mode: bl.optional(),
  cardPoppedInOrca: k().optional(),
  botPromptText: a().min(1).optional(),
  targetHintZh: a().min(1).optional(),
  offerCommands: _(a().min(1)).optional(),
  modeUsed: vi,
  groupName: a().min(1),
  linkedBotIds: _(a().min(1)),
  defaultResponderBotId: a().min(1).nullable(),
  memberStatuses: _(Rl),
  guidedGroupSetupPayload: bi.optional(),
  messageZh: a().min(1).optional()
}).strict();
f({
  groupId: a().min(1).max(160),
  groupName: a().trim().min(1).max(128).optional(),
  memberBotIds: _(a().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: a().min(1).max(128).nullable().optional(),
  attachMissingMcp: k().optional(),
  projectPath: a().min(1).nullable().optional()
}).strict();
f({
  templateId: hn,
  groupName: a().trim().min(1).max(128).optional(),
  selectedRoleKeys: _(a().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: V(a().min(1).max(80), a().min(1).max(128)).optional(),
  defaultLeadRoleKey: a().min(1).max(80).optional(),
  worktreeSelector: a().max(240).optional(),
  attachMissingMcp: k().optional(),
  projectPath: a().min(1).nullable().optional(),
  retryRoleKeys: _(a().min(1).max(80)).max(16).optional()
}).strict();
const xl = f({
  roleKey: a().min(1).max(80),
  requestedName: a().min(1).max(128),
  isDefaultLead: k().optional()
}).strict();
f({
  templateId: hn,
  groupName: a().trim().min(1).max(128).optional(),
  memberRequests: _(xl).min(1).max(16).optional(),
  attachMissingMcp: k().optional(),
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
const gn = /[\u0000-\u001f\u007f]/, ki = /[;|&$`<>(){}[\]!*?~"']/, Nl = /[/\\]|\.\.|^\.+$/, Ml = /\s+-/, Ol = /\s/, Xn = 128, Pl = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function yi(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (gn.test(e))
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
  } : t.length > Xn ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Xn} 个字符。`
  } : Nl.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: Pl
  } : t.startsWith("-") || Ml.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头或包含内嵌参数开关。"
  } : ki.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function mt(e) {
  const t = yi(e);
  if (!t.ok)
    throw new Se({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function at(e) {
  return typeof e == "string" && Ol.test(e) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的标识参数：不允许包含空白字符。"
  } : yi(e);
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
function In(e) {
  if (typeof e != "string")
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (gn.test(e))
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
  if (ki.test(t))
    throw new Se({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const $l = [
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
], wl = Object.freeze(
  $l.map((e) => {
    const t = El.parse(e);
    for (const n of t.members)
      mt(n.defaultName);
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
function up(e) {
  return wl.find((t) => t.templateId === e);
}
function pp(e, t, n) {
  const o = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, u) => `${u + 1}. ${l}`).join(`
`) : "1. 制片导演", c = r[0] ?? "制片导演", i = n && n.trim().length > 0 ? `当前绑定工程：${n.trim()}
` : "", d = [
    "【Orca 建群与团队启动引导】",
    `建议群名称：${o}`,
    i ? i.trimEnd() : "当前工程：已通过 active-session.json 实时同步",
    `拉入成员（共 ${r.length} 位）：`,
    s,
    `默认负责人（★ Lead）：${c}`,
    "",
    "建群后可发送开场指令：",
    `@${c} 请先读取当前 Video Studio 工程（ovs_get_active_session），在预算上限内直接调用工具检索生成素材并按 V1/V2/A1/A2/S1 多轨落轨剪辑成片；交接成员必显式 @成员名 唤醒，严禁纯文字空转。`
  ].join(`
`);
  return bi.parse({
    suggestedGroupName: o,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const fp = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function hp(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${mt(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function _n(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || gn.test(t))
    throw new Se({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (pn(t))
    throw new Se({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function gp(e) {
  const t = mt(e.name), n = _n(e.purpose), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? In(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(n)}${o ? ` --worktree ${JSON.stringify(o)}` : ""}`;
}
function Ip(e) {
  const t = mt(e.name), n = _n(e.purpose), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? In(e.worktreeSelector) : void 0;
  return [
    "请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建以下 Video Studio 专属 Bot（弹出确认卡由我点击同意后再创建）：",
    `- 名称：${t}`,
    `- 职责：${n}`,
    ...o ? [`- 绑定工作区：${o}`] : [],
    "- 协作能力：具备 Video Studio 视频工作台协作能力，创建完成后将在工作台中一键绑定。",
    "请直接弹出原生创建确认卡，不要跳过确认。"
  ].join(`
`);
}
function _p(e) {
  const t = mt(e.groupName), n = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? In(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new Se({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const o = e.members.map((s, c) => {
    const i = mt(s.name), d = _n(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
    return `${c + 1}. ${i}${l} — 职责：${d}`;
  });
  return [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${t}」依次提议创建以下 ${o.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...o,
    ...n ? [`绑定工作区：${n}`] : [],
    "请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。"
  ].join(`
`);
}
const Dl = /^(?:chat:)?(?:orca_session_id:)?/i, Ll = /^bot-group-member-/i;
function nt(e) {
  return e.replace(Dl, "");
}
function Ca(e) {
  return Ll.test(nt(e.trim()));
}
function Sn(e, t = {}) {
  if (!e || /\s/.test(e)) return !1;
  const n = t.allowSessionPrefix ? nt(e) : e, o = at(n);
  return o.ok && o.value === n;
}
const j = (e = "identifier", t = 128) => a().min(1).max(t).refine((n) => Sn(n), `Invalid ${e}`), vn = (e = "sessionId") => a().min(1).max(144).refine(
  (t) => Sn(t, { allowSessionPrefix: !0 }),
  `Invalid ${e}`
), Ci = (e = 160) => a().min(1).max(e).refine((t) => Sn(t), "Invalid modelId"), Fl = a().min(1).max(1024).refine(
  (e) => !/[\0\r\n]/.test(e) && !e.trimStart().startsWith("-") && !/(?:^|[/\\])\.\.(?:$|[/\\])/.test(e) && !vt(e),
  "Invalid attachmentPath"
), Mt = y([
  "low",
  "medium",
  "high",
  "xhigh"
]), Ul = f({
  id: a().min(1),
  label: a().min(1),
  isLocal: k(),
  reachable: k(),
  appVersion: a().min(1).optional()
}).strict(), Bl = f({
  agentId: a().min(1),
  displayName: a().min(1),
  isDefault: k(),
  supportsExplicitModelFlag: k()
}).strict(), Zl = f({
  modelId: a().min(1),
  label: a().min(1),
  isDefault: k(),
  efforts: _(Mt),
  defaultEffort: Mt.optional(),
  effortsKnown: k().optional()
}).strict(), Vl = y([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), Gl = f({
  sessionId: a().min(1),
  title: a(),
  isHome: k(),
  isGroupReadonlyProxy: k(),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: Mt.optional(),
  state: Vl,
  lastActivityAtIso: a().min(1)
}).strict(), Hl = f({
  environmentId: j("environmentId"),
  memberId: j("memberId"),
  preferredSessionId: vn("preferredSessionId").optional(),
  agentId: j("agentId", 64).optional(),
  modelId: Ci(160).optional(),
  effort: Mt.optional(),
  rotateOnModelChange: k().optional(),
  forceNewSession: k().optional(),
  sessionTitle: a().min(1).max(200).optional(),
  projectContextHeader: a().max(1024).optional()
}).strict(), jl = y([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), Ai = f({
  kind: jl,
  labelZh: a().min(1),
  agentId: a().min(1).optional(),
  modelId: a().min(1).optional(),
  effort: Mt.optional()
}).strict(), Kl = f({
  ok: E(!0),
  session: Gl,
  coldStarted: k(),
  rotatedForModelChange: k(),
  contextHeaderToInject: a().max(1024).optional()
}).strict(), zl = f({
  ok: E(!1),
  errorCode: a().min(1),
  error: a().min(1),
  recoverableActions: _(Ai).optional()
}).strict(), Sp = Ce("ok", [
  Kl,
  zl
]), vp = f({
  ok: k(),
  sessionId: a().min(1),
  title: a(),
  error: a().optional()
}).strict(), Ti = y(["queue", "steer_now"]), ql = f({
  environmentId: j("environmentId"),
  memberId: j("memberId").optional(),
  sessionId: vn("sessionId"),
  text: a().max(16e3),
  deliveryMode: Ti.default("queue"),
  retryRequestId: j("retryRequestId").optional(),
  projectContextHeader: a().max(1024).optional(),
  attachmentPaths: _(Fl).max(16).optional(),
  skillId: Bn.optional(),
  selectedSkillId: Bn.optional()
}).strict().refine(
  (e) => e.selectedSkillId === void 0 || e.skillId === void 0 || e.selectedSkillId === e.skillId,
  {
    message: "Conflicting selectedSkillId and skillId",
    path: ["skillId"]
  }
), Wl = f({
  ok: E(!0),
  requestId: a().min(1),
  sessionId: a().min(1),
  deliveryMode: Ti,
  replayed: k().optional(),
  replyText: a().optional()
}).strict(), Yl = f({
  ok: E(!1),
  errorCode: a().min(1),
  error: a().min(1),
  requestId: a().min(1).optional(),
  recoverableActions: _(Ai)
}).strict(), bp = Ce("ok", [
  Wl,
  Yl
]), Xl = Ce("kind", [
  f({
    kind: E("decision_gate"),
    environmentId: j("environmentId"),
    gateId: j("gateId"),
    resolution: a().min(1).max(4e3),
    retryRequestId: j("retryRequestId").optional()
  }).strict(),
  f({
    kind: E("worker_permission"),
    environmentId: j("environmentId"),
    dispatchId: j("dispatchId"),
    approvalId: j("approvalId"),
    decision: y(["approve", "deny"]),
    reason: a().min(1).max(2e3),
    retryRequestId: j("retryRequestId").optional()
  }).strict(),
  f({
    kind: E("chat_waiting_reply"),
    environmentId: j("environmentId"),
    sessionId: vn("sessionId"),
    replyText: a().min(1).max(8e3),
    retryRequestId: j("retryRequestId").optional()
  }).strict()
]), kp = f({
  ok: k(),
  kind: y(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), yp = f({
  skillId: a().min(1),
  name: a().min(1),
  description: a(),
  source: y(["builtin", "host"]),
  providers: _(a().min(1)).optional()
}).strict(), Ql = f({
  roleSlug: j("roleSlug", 64),
  displayName: a().trim().min(1).max(80),
  purpose: a().trim().min(1).max(500),
  agentId: j("agentId", 64).optional(),
  modelId: Ci(128).optional(),
  skills: _(j("skill", 80)).max(24).optional()
}).strict(), Cp = f({
  teamId: j("teamId", 64),
  teamName: a().trim().min(1).max(100),
  environmentId: j("environmentId").default("local"),
  projectPath: a().min(1).nullable().optional(),
  projectId: j("projectId").optional(),
  roles: _(Ql).min(1).max(8)
}).strict(), Jl = f({
  roleSlug: a().min(1),
  displayName: a().min(1),
  roleDir: a().min(1),
  soulPath: a().min(1),
  registeredInOrca: k(),
  repoAddError: a().optional()
}).strict(), Ap = f({
  ok: k(),
  teamId: a().min(1),
  teamName: a().min(1),
  roles: _(Jl),
  messageZh: a().min(1),
  error: a().optional()
}).strict(), Tp = f({
  ok: k(),
  botId: a().min(1),
  soulPath: a().min(1),
  editableBody: a(),
  lockedRedLines: a(),
  redLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  installedSkills: _(a()),
  hasVideoStudioMcp: k(),
  error: a().optional()
}).strict(), Ep = f({
  botId: j("botId"),
  editableBody: a().max(48e3),
  expectedRedLinesSha256: a().regex(/^[a-f0-9]{64}$/),
  enabledSkills: _(j("skill", 80)).max(24).optional()
}).strict(), Rp = f({
  ok: k(),
  botId: a().min(1),
  soulPath: a().optional(),
  redLinesSha256: a().optional(),
  installedSkills: _(a()).optional(),
  errorCode: a().optional(),
  messageZh: a().min(1)
}).strict(), em = ["video-studio"], tm = y(em), xp = f({
  environmentId: j("environmentId").default("local"),
  botId: j("botId"),
  action: y(["add", "rm"]),
  toolName: tm.default("video-studio")
}).strict(), Np = f({
  ok: k(),
  botId: a().min(1),
  action: y(["add", "rm"]),
  toolName: a().min(1),
  hasVideoStudioMcp: k(),
  messageZh: a().min(1),
  error: a().optional()
}).strict();
function Mp(e) {
  const n = (e.projectPath?.trim() || e.projectId?.trim() || "untitled-project").replace(/[\r\n\0"]+/g, "_"), o = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop";
  return `[OVS-Context: project="${n}" rev=${o} carrier="${r}"]`;
}
const am = /^##\s+Red\s*Lines\b[^\n]*$/im, nm = /^##\s+/m, om = /^#{1,6}\s+Red\s*Lines\b/im, Op = /^#{1,6}\s+Red\s*Lines\b/gim, im = /^[ \t]*(`{3,}|~{3,})(.*)$/;
function Pp(e) {
  return om.test(e);
}
function $p(e) {
  let t = null, n = 0;
  for (const o of e.replace(/\r\n/g, `
`).split(`
`)) {
    const r = im.exec(o);
    if (!r) continue;
    const s = r[1], c = r[2] ?? "", i = s[0];
    t === null ? (t = i, n = s.length) : i === t && s.length >= n && c.trim().length === 0 && (t = null, n = 0);
  }
  return t !== null;
}
function wp(e) {
  const t = e.replace(/\r\n/g, `
`), n = am.exec(t);
  if (!n || n.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: pe("")
    };
  const o = n.index, r = o + n[0].length, s = t.slice(r), c = nm.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(o, i).trim(), l = t.slice(0, o).trimEnd(), u = t.slice(i).trimStart();
  return {
    editableBody: [l, u].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: pe(d)
  };
}
function Dp(e, t) {
  const n = e.replace(/\r\n/g, `
`).trimEnd(), o = t.replace(/\r\n/g, `
`).trim();
  return o ? n ? `${n}

${o}
` : `${o}
` : n ? `${n}
` : "";
}
function vt(e) {
  return pn(e) || /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----/i.test(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const sm = Object.freeze([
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
  ...da.map((e) => ({
    skillId: e.skillId,
    name: e.skillId,
    description: `${e.labelZh}：${e.descriptionZh}`,
    source: "builtin"
  }))
]);
function Lp(e = {}) {
  const t = e.environments ? e.environments.map((i) => Ul.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], n = e.engines ? e.engines.map((i) => Bl.parse(i)) : [], o = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      o.set(
        i,
        d.map((l) => Zl.parse(l))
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
      return [...o.get(l) ?? []];
    },
    async listMemberSessions(i, d) {
      const l = se(d), u = se(i);
      return [...r.values()].filter(
        (h) => h.environmentId === u && h.memberId === l
      ).map((h) => h.session).sort((h, m) => m.lastActivityAtIso.localeCompare(h.lastActivityAtIso));
    },
    async ensureMemberSession(i) {
      const d = Hl.parse(i), l = se(d.environmentId), u = se(d.memberId), h = d.preferredSessionId ? se(nt(d.preferredSessionId)) : void 0;
      if (d.agentId && n.length > 0) {
        const b = se(d.agentId);
        if (!n.find((v) => v.agentId === b)) {
          const v = n.find((x) => x.isDefault) ?? n[0];
          return {
            ok: !1,
            errorCode: "AGENT_ENGINE_UNAVAILABLE",
            error: `当前环境中未检测到可用引擎「${b}」。`,
            recoverableActions: v ? [
              {
                kind: "switch_fallback_model",
                labelZh: `切换至「${v.displayName}」重试`,
                agentId: v.agentId
              }
            ] : []
          };
        }
      }
      const m = [...r.values()].filter(
        (b) => b.environmentId === l && b.memberId === u && !b.session.isGroupReadonlyProxy && b.session.state !== "closed"
      );
      if (!d.forceNewSession) {
        const b = h ? m.find(
          (T) => T.session.sessionId === h
        ) : m[0];
        if (b && (!d.rotateOnModelChange || (!d.agentId || b.session.agentId === d.agentId) && (!d.modelId || b.session.modelId === d.modelId) && (!d.effort || b.session.effort === d.effort)))
          return {
            ok: !0,
            session: b.session,
            coldStarted: !1,
            rotatedForModelChange: !1
          };
      }
      c += 1;
      const g = (/* @__PURE__ */ new Date()).toISOString(), I = `standalone_${u}_${c}`, C = d.agentId ?? n.find((b) => b.isDefault)?.agentId ?? n[0]?.agentId ?? "standalone-builtin", A = {
        sessionId: I,
        title: d.sessionTitle ?? `${u} · 对话 ${c}`,
        isHome: m.length === 0 && !d.rotateOnModelChange,
        isGroupReadonlyProxy: !1,
        agentId: C,
        ...d.modelId ? { modelId: d.modelId } : {},
        ...d.effort ? { effort: d.effort } : {},
        state: "idle",
        lastActivityAtIso: g
      };
      return r.set(I, {
        session: A,
        memberId: u,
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
      const u = se(
        nt(d)
      );
      if (Ca(u))
        return {
          ok: !1,
          sessionId: u,
          title: l,
          error: "群代理会话为只读会话，不允许重命名"
        };
      const h = l.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
      if (!h || h.startsWith("-") || vt(h))
        return {
          ok: !1,
          sessionId: u,
          title: h,
          error: "非法的会话标题"
        };
      const m = r.get(u);
      return m ? (m.session = { ...m.session, title: h }, {
        ok: !0,
        sessionId: u,
        title: h
      }) : {
        ok: !1,
        sessionId: u,
        title: h,
        error: "会话不存在"
      };
    },
    async sendTurn(i) {
      const d = ql.parse(i);
      se(d.environmentId);
      const l = se(
        nt(d.sessionId)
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
        const b = s.get(d.retryRequestId);
        if (b && b.ok)
          return { ...b, replayed: !0 };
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
      const h = `req_standalone_${c}`, m = (/* @__PURE__ */ new Date()).toISOString(), g = /^(\[OVS-Turn:[^\]\r\n]+\])\s*([\s\S]*)$/.exec(d.text), I = d.projectContextHeader ? g ? `${g[1]} ${d.projectContextHeader}

${g[2]}` : `${d.projectContextHeader}

${d.text}` : d.text;
      u.turns.push({
        requestId: h,
        text: I,
        deliveryMode: d.deliveryMode,
        createdAtIso: m
      }), u.session = {
        ...u.session,
        state: "done",
        lastActivityAtIso: m
      };
      const C = e.onSendTurn ? await e.onSendTurn({
        session: u.session,
        text: I,
        deliveryMode: d.deliveryMode
      }) : void 0, A = {
        ok: !0,
        requestId: h,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ...C?.replyText !== void 0 ? { replyText: C.replyText } : {}
      };
      return s.set(h, A), A;
    },
    async resolveRuntimeApproval(i) {
      const d = Xl.parse(i);
      se(d.environmentId);
      const l = e.knownApprovalIds ? new Set(e.knownApprovalIds) : null;
      if (d.kind === "decision_gate") {
        const I = at(d.gateId), C = d.resolution.replace(/\0/g, "").trim();
        return !I.ok || l && !l.has(I.value) || !C || C.startsWith("-") || vt(C) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的决策门控标识或参数",
          error: I.ok ? "INVALID_APPROVAL_INPUT" : I.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: `已记录决策结果：${C}`
        };
      }
      if (d.kind === "worker_permission") {
        const I = at(d.dispatchId), C = at(d.approvalId), A = d.reason.replace(/\0/g, "").trim();
        return !I.ok || !C.ok || l && !l.has(C.value) || !A || A.startsWith("-") || vt(A) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的审批目标标识或参数",
          error: I.ok ? C.ok ? "INVALID_APPROVAL_INPUT" : C.messageZh : I.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: d.decision === "approve" ? "已批准本次执行权限" : "已拒绝本次权限请求"
        };
      }
      const u = nt(d.sessionId), h = at(u), m = d.replyText.replace(/\0/g, "").trim(), g = h.ok ? r.get(h.value) : void 0;
      return !h.ok || Ca(h.value) || !g || g.session.state === "closed" || !m || m.startsWith("-") || vt(m) ? {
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
      return se(i), [...e.skills ?? sm];
    }
  };
}
function La(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((n) => La(n));
  const t = {};
  for (const [n, o] of Object.entries(e))
    t[n] = La(o);
  return t;
}
function st(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : La(e);
}
function _e(e) {
  return st(e);
}
class Fp {
  _current;
  _undoStack = [];
  _redoStack = [];
  _maxDepth;
  _now;
  constructor(t, n = {}) {
    const o = n.maxDepth ?? 100;
    if (!Number.isInteger(o) || o < 1)
      throw new RangeError(
        `CommandHistory maxDepth must be an integer >= 1, received ${o}`
      );
    this._current = _e(t), this._maxDepth = o, this._now = n.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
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
  execute(t, n = this._current) {
    const o = _e(n), r = _e(this._current), s = _e(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: o,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, _e(this._current);
  }
  push(t, n) {
    return this.execute({
      label: t,
      apply: () => n
    });
  }
  /** Apply an immutable change to data that should survive undo and redo. */
  patchSnapshots(t) {
    const n = ({ before: o, after: r, ...s }) => ({
      ...s,
      before: t(o),
      after: t(r)
    });
    this._current = t(this._current), this._undoStack = this._undoStack.map(n), this._redoStack = this._redoStack.map(n);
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
const rm = "tl_main", Aa = (e, t, n) => ({
  id: e,
  name: t,
  kind: n,
  clips: [],
  markers: [],
  muted: !1,
  solo: !1,
  locked: !1,
  volumeDb: 0
}), dm = () => [
  Aa("trk_v1", "V1 主画面", "video"),
  Aa("trk_a1", "A1 音频", "audio"),
  Aa("trk_s1", "S1 字幕", "subtitle")
], la = (e) => {
  const t = e.trim();
  if (!t || t.length > 160) throw new Error("Timeline name must be 1..160 chars");
  return t;
}, bn = (e, t) => {
  const n = t?.trim() || "tl";
  if (!e.has(n))
    return e.add(n), n;
  let o = 2;
  for (; e.has(`${n}_${o}`); ) o += 1;
  const r = `${n}_${o}`;
  return e.add(r), r;
}, je = (e, t, n) => ({
  ...e,
  timelines: n,
  activeTimelineId: t.id,
  settings: t.settings,
  tracks: t.tracks,
  playhead: t.playhead,
  selectedClipId: t.selectedClipId ?? null
});
function ma(e) {
  return e.activeTimelineId ?? e.timelines?.[0]?.id ?? rm;
}
function Ei(e) {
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
  const n = e.activeTimelineId ?? t[0].id, o = Math.max(0, t.findIndex((i) => i.id === n)), r = t[o], s = e.selectedClipId ?? null;
  if (e.activeTimelineId === r.id && r.settings === e.settings && r.tracks === e.tracks && r.playhead === e.playhead && (r.selectedClipId ?? null) === s) return e;
  const c = t.slice();
  return c[o] = { ...r, settings: e.settings, tracks: e.tracks, playhead: e.playhead, selectedClipId: s }, { ...e, timelines: c, activeTimelineId: r.id };
}
function pa(e) {
  const t = ua(e);
  if (t.timelines?.length)
    return { doc: t, tls: t.timelines.slice(), activeId: t.activeTimelineId ?? t.timelines[0].id };
  const n = ma(t), o = {
    id: n,
    name: "主时间轴",
    settings: t.settings,
    tracks: t.tracks,
    playhead: t.playhead,
    selectedClipId: t.selectedClipId ?? null,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt
  };
  return { doc: t, tls: [o], activeId: n };
}
function Up(e, t) {
  const { doc: n, tls: o, activeId: r } = pa(e), s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = new Set(o.map((h) => h.id)), i = bn(c, t.id ?? `tl_${o.length + 1}`), d = kn.parse({ ...n.settings, ...t.settings }), l = Ri.parse({
    id: i,
    name: la(t.name),
    settings: d,
    tracks: t.tracks ? st(t.tracks) : dm(),
    playhead: P(0, d.fps),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  }), u = [...o, l];
  if (t.switchTo === !1) {
    const h = u.find((m) => m.id === r) ?? u[0];
    return je(n, h, u);
  }
  return je(n, l, u);
}
function Bp(e, t, n) {
  const { doc: o, tls: r, activeId: s } = pa(e), c = r.findIndex((I) => I.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = r[c], d = n?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((I) => I.id)), u = bn(l, n?.id ?? `${i.id}_copy`), h = la((n?.name ?? `${i.name} 副本`).slice(0, 160)), m = { ...st(i), id: u, name: h, createdAt: d, updatedAt: d }, g = [...r.slice(0, c + 1), m, ...r.slice(c + 1)];
  if (n?.switchTo === !1) {
    const I = g.find((C) => C.id === s) ?? g[0];
    return je(o, I, g);
  }
  return je(o, m, g);
}
function Zp(e, t) {
  const n = ua(e);
  if (!n.timelines?.length) {
    if (t === ma(n)) return n;
    throw new Error(`Timeline not found: ${t}`);
  }
  const o = n.timelines.find((r) => r.id === t);
  if (!o) throw new Error(`Timeline not found: ${t}`);
  return je(n, o, n.timelines);
}
function Vp(e, t, n) {
  const o = la(n), { doc: r, tls: s } = pa(e), c = s.findIndex((d) => d.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = (/* @__PURE__ */ new Date()).toISOString();
  return s[c] = { ...s[c], name: o, updatedAt: i }, { ...r, timelines: s, activeTimelineId: r.activeTimelineId ?? s[0].id };
}
function Gp(e, t) {
  const n = e.timelines;
  if (!n || n.length <= 1) throw new Error("Cannot delete the last remaining timeline");
  const o = ua(e), r = o.timelines, s = r.findIndex((d) => d.id === t);
  if (s < 0) throw new Error(`Timeline not found: ${t}`);
  const c = r.filter((d) => d.id !== t), i = o.activeTimelineId === t ? c[Math.min(s, c.length - 1)] : c.find((d) => d.id === o.activeTimelineId) ?? c[0];
  return je(o, i, c);
}
function Hp(e, t, n) {
  const { doc: o, tls: r, activeId: s } = pa(e), c = ua(t), i = Ei(c), d = n?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((v) => v.id)), u = n?.namePrefix?.trim(), h = i.map((v) => {
    const x = st(v), R = bn(l, x.id), O = u ? `${u} ${x.name}` : x.name;
    return { ...x, id: R, name: la(O.slice(0, 160)), updatedAt: d };
  }), m = new Set(o.luts.map((v) => v.id)), g = [...o.luts, ...c.luts.filter((v) => !m.has(v.id)).map(st)], I = new Set(o.nodeGraphs.map((v) => v.id)), C = [...o.nodeGraphs, ...c.nodeGraphs.filter((v) => !I.has(v.id)).map(st)], A = [...r, ...h], b = { ...o, luts: g, nodeGraphs: C }, T = n?.switchTo === !1 ? A.find((v) => v.id === s) ?? A[0] : h[0];
  return je(b, T, A);
}
const kn = f({
  width: p().int().positive(),
  height: p().int().positive(),
  fps: p().finite().positive().min(dt).max(Tt),
  sampleRate: p().int().positive().default(48e3),
  colorSpace: y(["rec709", "srgb", "p3"]).default("rec709")
}), Ri = f({
  id: a().min(1),
  name: a().trim().min(1).max(160),
  settings: kn,
  tracks: _(Ha),
  playhead: ee,
  selectedClipId: a().min(1).nullable().optional(),
  createdAt: a().min(1),
  updatedAt: a().min(1),
  metadata: V(a(), re()).optional()
}), De = f({
  schemaVersion: E(Pe),
  id: a().min(1),
  name: a().min(1),
  revision: G,
  settings: kn,
  tracks: _(Ha),
  timelines: _(Ri).min(1).optional(),
  activeTimelineId: a().min(1).optional(),
  nodeGraphs: _(ko),
  luts: _(Ya),
  generationBatches: _(Ms),
  exportManifests: _(Ud),
  playhead: ee,
  selectedClipId: a().min(1).nullable().optional(),
  createdAt: a().min(1),
  updatedAt: a().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: _(qa).optional(),
  consistencyLocks: _(vo).optional(),
  voiceProfiles: _(ja).optional(),
  audioMixSpec: Ka.optional(),
  avSyncAnchors: _(Io).optional(),
  referenceBreakdown: gr.optional(),
  brandReplicationBrief: Ir.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: _(Vs).optional(),
  botActions: _(Gs).optional(),
  pendingBotPatches: _(be).optional(),
  orcaConnection: Xs.optional(),
  githubBinding: Js.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: ia.optional(),
  conflictSessions: _(it).optional(),
  conflictAuditLog: _(Do).optional(),
  conflictSnapshots: _(Lo).optional(),
  rolledBackAuditIds: _(a().min(1)).optional(),
  permissionMode: ut.optional(),
  budgetGuard: $e.optional(),
  costLedger: _(Ho).optional(),
  stepFingerprintCache: _(jo).optional(),
  pendingNeedsMeCards: _(me).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: _(Yo).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: on.optional(),
  cycleSpentUsd: p().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: _(a().min(1)).optional(),
  defaultResponderBotId: a().min(1).nullable().optional(),
  collaborationRoom: sl.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: a().min(1).nullable().optional()
});
function jp(e = {}) {
  const { name: t = "未命名工程", fps: n = 30, width: o = 1920, height: r = 1080, permissionMode: s } = e, c = (/* @__PURE__ */ new Date()).toISOString(), i = globalThis.crypto?.randomUUID?.(), d = Xa("lut_rec709_clean", "Rec709 Clean Identity", 2), l = (u, h, m) => ({
    id: u,
    name: h,
    kind: m,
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
    settings: { width: o, height: r, fps: n, sampleRate: 48e3, colorSpace: "rec709" },
    tracks: [l("trk_v1", "V1 主画面", "video"), l("trk_a1", "A1 音频", "audio"), l("trk_s1", "S1 字幕", "subtitle")],
    luts: [d],
    nodeGraphs: [{
      id: "graph_primary_grade",
      name: "Primary Grade + Clean Identity",
      nodes: [
        { id: "node_in", kind: "input", label: "Clip Input", position: { x: 40, y: 120 }, enabled: !0, params: { sourceSlot: "primary" } },
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: bo },
        { id: "node_lut", kind: "lut_3d", label: "3D LUT", position: { x: 440, y: 120 }, enabled: !0, params: { lutId: d.id, intensity: 1 } },
        { id: "node_out", kind: "output", label: "Display Output", position: { x: 640, y: 120 }, enabled: !0, params: { colorspace: "rec709" } }
      ],
      edges: [["node_in", "node_grade"], ["node_grade", "node_lut"], ["node_lut", "node_out"]].map(([u, h]) => ({
        id: `edge_${u}_${h}`,
        fromNodeId: u,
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
    playhead: P(0, n),
    selectedClipId: null,
    createdAt: c,
    updatedAt: c
  });
}
function Kp(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", n = e.name ?? "Orca Product Launch — 15s Promo", o = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(o)), d = i * 4, l = i * 6, u = i * 5, h = d + l + u, m = Xa(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), g = "graph_hero_grade", I = {
    schemaVersion: Pe,
    id: t,
    name: n,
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
              ...bo,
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
            sourceRange: Z(
              P(0, o),
              P(d, o)
            ),
            timelineStart: P(0, o),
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
            sourceRange: Z(
              P(0, o),
              P(l, o)
            ),
            timelineStart: P(d, o),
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
                time: P(d + i * 2, o),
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
            sourceRange: Z(
              P(0, o),
              P(u, o)
            ),
            timelineStart: P(d + l, o),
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
            sourceRange: Z(
              P(0, o),
              P(l, o)
            ),
            timelineStart: P(d, o),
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
            sourceRange: Z(
              P(0, o),
              P(h, o)
            ),
            timelineStart: P(0, o),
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
                time: P(0, o),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: P(i * 2, o),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: P(d, o),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: P(d + l, o),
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
            sourceRange: Z(
              P(0, o),
              P(h, o)
            ),
            timelineStart: P(0, o),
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
                range: Z(
                  P(0, o),
                  P(d, o)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: Z(
                  P(d, o),
                  P(l, o)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: Z(
                  P(d + l, o),
                  P(u, o)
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
    playhead: P(d, o),
    selectedClipId: "clip_hero",
    createdAt: c,
    updatedAt: c
  };
  return De.parse(I);
}
const Qn = Object.freeze({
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
function Ke(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => Ke(i)).join(" + ");
  const n = t.startsWith("clip:") ? t.slice(5) : t, o = Qn[n] ?? Qn[n.toLowerCase()];
  if (o)
    return o;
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
const zp = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", qp = [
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
  constructor(t, n, o, r) {
    super(o), this.name = "BotPatchApplyError", this.statusCode = t, this.code = n, r !== void 0 && (this.trackId = r);
  }
}
function cm(e, t) {
  const n = [], o = /* @__PURE__ */ new Set(), r = (i) => {
    !i || o.has(i.id) || (o.add(i.id), n.push(i));
  }, s = xi(e, t.trackId);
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
  return n;
}
function yn(e) {
  return JSON.parse(JSON.stringify(e));
}
function xi(e, t) {
  const n = e.find((i) => i.id === t);
  if (n) return n;
  const o = t.toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(o);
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
function Ni(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, n) => t.timelineStart.value - n.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const n = e.clips[t - 1], o = e.clips[t], r = n.timelineStart.value + n.sourceRange.duration.value;
      o.timelineStart.value < r && (o.timelineStart = P(r, o.timelineStart.rate));
    }
  }
}
function lm(e, t, n) {
  const o = t.payload, r = t.clipId ?? X(o.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = X(o.name);
  c && (s.name = c);
  const i = X(o.activeTakeId) ?? X(o.takeId);
  if (i) {
    const l = s.takes.find((u) => u.id === i);
    if (l) {
      for (const u of s.takes)
        u.id === l.id ? u.status = "active" : u.status === "active" && (u.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = yn(l.mediaRef);
    }
  }
  const d = o.mediaRef;
  if (d && typeof d == "object") {
    const l = d, u = X(l.uri), h = l.kind;
    if (u && (h === "video" || h === "audio" || h === "image" || h === "generated" || h === "missing")) {
      const m = {
        uri: u,
        kind: h,
        ...X(l.mimeType) ? { mimeType: X(l.mimeType) } : {}
      };
      s.mediaRef = m;
    }
  } else {
    const l = X(o.mediaUri) ?? X(o.uri);
    if (l) {
      const u = o.mediaKind, h = u === "video" || u === "audio" || u === "image" || u === "generated" || u === "missing" ? u : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: h,
        ...X(o.mimeType) ? { mimeType: X(o.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: n.authorBotId,
    lastBotPatchId: n.patchId
  };
}
function mm(e, t, n) {
  const o = t.payload, r = t.clipId ?? X(o.clipId), s = r ? e.clips.find((m) => m.id === r) : e.clips[0];
  if (!s)
    return;
  const c = Q(o.durationFrames), i = Q(o.durationSec) ?? Q(o.newDurationSec), d = Q(o.sourceStartFrames), l = Q(o.sourceStartSec), u = Q(o.timelineStartFrames), h = Q(o.timelineStartSec);
  if (c !== void 0) {
    const m = Math.max(1, Math.round(c));
    s.sourceRange = Z(
      s.sourceRange.startTime,
      P(m, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const m = Ne(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = Z(
      s.sourceRange.startTime,
      P(
        Math.max(1, m.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (d !== void 0) {
    const m = Math.max(0, Math.round(d));
    s.sourceRange = Z(
      P(m, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const m = Ne(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = Z(
      P(
        Math.max(0, m.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (u !== void 0)
    s.timelineStart = P(
      Math.max(0, Math.round(u)),
      n
    );
  else if (h !== void 0 && h >= 0) {
    const m = Ne(h, n);
    s.timelineStart = P(Math.max(0, m.value), n);
  }
  Ni(e);
}
function um(e, t) {
  const n = e.settings.fps, o = t.payload, r = o.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = o.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, Ne(d, n).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const u = fe(l.time);
          c.push(Math.max(0, Ne(u, n).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function pm(e, t, n, o) {
  const r = e.settings.fps, s = um(e, n), c = Q(n.payload.toleranceSec), i = Q(n.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], u = t.clips[d];
      if (n.clipId && u.id !== n.clipId && l.id !== n.clipId)
        continue;
      const h = u.timelineStart.value;
      let m, g = Number.POSITIVE_INFINITY;
      for (const x of s) {
        const R = Math.abs(x - h);
        R < g && R <= i && (g = R, m = x);
      }
      if (m === void 0 || m === h)
        continue;
      const I = l.timelineStart.value + 1, C = u.timelineStart.value + u.sourceRange.duration.value, A = C - 1, b = Math.max(I, Math.min(A, m));
      if (b < I || b > A)
        continue;
      const T = b - l.timelineStart.value, v = C - b;
      T >= 1 && v >= 1 && (l.sourceRange = Z(
        l.sourceRange.startTime,
        P(T, l.sourceRange.duration.rate)
      ), u.timelineStart = P(b, r), u.sourceRange = Z(
        u.sourceRange.startTime,
        P(v, u.sourceRange.duration.rate)
      ));
    }
    Ni(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: o,
    beatSnapCount: s.length
  };
}
function fm(e, t, n) {
  const o = e.settings.fps, r = n.payload, s = t.kind === "subtitle" ? t : e.tracks.find((R) => R.kind === "subtitle") ?? t, c = n.clipId ?? X(r.clipId), i = c ? s.clips.find((R) => R.id === c) : s.clips[0];
  if (!i)
    return;
  const d = X(r.cueId) ?? X(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = X(r.text);
  if (!l)
    return;
  const u = i.timelineStart.value, h = i.sourceRange.duration.value, m = u + h, g = Q(r.startFrames) ?? (Q(r.startSec) !== void 0 ? Ne(Q(r.startSec), o).value : u), I = Q(r.durationFrames) ?? (Q(r.durationSec) !== void 0 ? Ne(Q(r.durationSec), o).value : Q(r.endFrames) !== void 0 ? Q(r.endFrames) - g : Q(r.endSec) !== void 0 ? Ne(Q(r.endSec), o).value - g : Math.min(h, Math.max(1, Math.round(o * 2)))), C = Math.max(
    u,
    Math.min(m - 1, Math.round(g))
  ), A = Math.max(1, m - C), b = Math.max(1, Math.min(A, Math.round(I))), T = X(r.speaker), v = {
    id: d,
    range: Z(
      P(C, o),
      P(b, o)
    ),
    text: l,
    ...T ? { speaker: T } : {}
  }, x = i.subtitleCues.findIndex((R) => R.id === d);
  x >= 0 ? i.subtitleCues[x] = v : i.subtitleCues.push(v);
}
function hm(e, t, n, o) {
  const r = t.payload, s = t.clipId ?? X(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...yn(r),
    appliedByBotId: n.authorBotId,
    patchId: n.patchId,
    appliedAt: o
  };
  c ? c.metadata = {
    ...c.metadata ?? {},
    aeTemplate: i
  } : e.metadata = {
    ...e.metadata ?? {},
    aeTemplate: i
  };
}
function Cn(e, t, n = {}) {
  const o = be.parse(t);
  if (o.mode !== "human_confirmed_apply")
    throw new Ta(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${o.patchId}' has mode '${o.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (o.expectedRevision !== e.revision)
    throw new Ta(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${o.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (o.timelineEdits && o.timelineEdits.length > 0)
    for (const i of o.timelineEdits) {
      const d = cm(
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
  const r = G.parse(e.revision + 1), s = n.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = yn(e);
  if (o.gradeParams) {
    const i = o.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((u) => u.clips).find((u) => u.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((u) => u.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const u = l.nodes.find((m) => m.kind === "color_grade");
      u && u.kind === "color_grade" && (i.exposure !== void 0 && (u.params.exposure = i.exposure), i.contrast !== void 0 && (u.params.contrast = i.contrast), i.saturation !== void 0 && (u.params.saturation = i.saturation), i.temperature !== void 0 && (u.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (u.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (u.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (u.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (u.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (u.params.lutIntensity = i.lutStrength));
      const h = l.nodes.find((m) => m.kind === "lut_3d");
      h && h.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? h.params.lutId = null : (c.luts.some((m) => m.id === i.lutId) || c.luts.push(Xa(i.lutId, i.lutId, 2)), h.params.lutId = i.lutId)), i.lutStrength !== void 0 && (h.params.intensity = i.lutStrength));
    }
  }
  if (o.audioMixParams) {
    const i = o.audioMixParams;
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
  if (o.timelineEdits && o.timelineEdits.length > 0)
    for (const i of o.timelineEdits) {
      const d = xi(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            lm(d, i, o);
            break;
          case "trim_clip":
            mm(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            pm(c, d, i, s);
            break;
          case "upsert_subtitle":
            fm(c, d, i);
            break;
          case "apply_ae_template":
            hm(d, i, o, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== o.patchId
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
function gm(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), n = t(e.avSyncAndBeatScore), o = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * n + 0.25 * o + 0.25 * r + 0.2 * s - i)
    )
  );
  return wo.parse({
    avSyncAndBeatScore: n,
    assetConsistencyScore: o,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function ne(e) {
  return JSON.parse(JSON.stringify(e));
}
function Im(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const n = t.timelineEdits?.find((o) => o.clipId)?.clipId;
  return n || (e.selectedClipId ?? e.tracks.find((o) => o.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function _m(e) {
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
  const n = [], o = Im(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
  t.gradeParams && Object.keys(t.gradeParams).length > 0 && n.push({
    trackId: r,
    clipId: o,
    paramGroup: "grade"
  }), t.audioMixParams && Object.keys(t.audioMixParams).length > 0 && n.push({
    trackId: s,
    clipId: o,
    paramGroup: "audio"
  });
  for (const i of t.timelineEdits ?? []) {
    const d = _m(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : o);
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
function Sm(e, t) {
  const n = /* @__PURE__ */ new Set();
  t && n.add("revision_stale");
  for (const o of e)
    switch (o.paramGroup) {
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
function vm(e, t) {
  let n = !1, o = !1;
  for (const r of t.timelineEdits ?? []) {
    const s = r.payload;
    if ((s.destructiveDelete === !0 || s.deleteTrack === !0 || s.deleteClips === !0 || s.actionKind === "delete_clip") && (n = !0), (s.narrativeRewrite === !0 || s.rewriteMainStory === !0) && (o = !0), r.action === "trim_clip") {
      const c = e.tracks.flatMap((d) => d.clips).find((d) => d.id === (r.clipId ?? s.clipId)), i = typeof s.durationSec == "number" ? s.durationSec : typeof s.newDurationSec == "number" ? s.newDurationSec : void 0;
      if (c && i !== void 0) {
        const d = c.sourceRange.duration.value / Math.max(1, c.sourceRange.duration.rate);
        d > 0 && i < d * 0.35 && (n = !0);
      }
    }
  }
  return { hasDestructiveDelete: n, hasNarrativeRewrite: o };
}
function bm(e, t) {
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
function Fa(e, t, n, o, r) {
  const s = vm(e, t), c = s.hasDestructiveDelete || o?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || o?.hasNarrativeRewrite === !0, d = [...o?.hardViolations ?? []];
  let l = 76, u = 78, h = 76, m = 80;
  if (t.gradeParams) {
    u += 12;
    const R = t.gradeParams.exposure ?? 0, O = t.gradeParams.saturation ?? 1;
    (Math.abs(R) > 1.5 || O > 1.8) && (u -= 14);
  }
  t.audioMixParams && (h += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (h += 4), t.audioMixParams.duckingEnabled && (h += 4));
  let g = !1, I = !1;
  for (const R of t.timelineEdits ?? []) {
    const O = R.payload;
    if (O.avDriftFrames !== void 0 && Number(O.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (O.createsGap === !0 || Number(O.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), O.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), O.truePeakDbtp !== void 0 && Number(O.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), R.action === "snap_to_beats" && (g = !0, l += 16), R.action === "trim_clip") {
      const N = typeof O.durationSec == "number" ? O.durationSec : typeof O.durationFrames == "number" ? O.durationFrames / Math.max(1, e.settings.fps) : void 0;
      N !== void 0 && N > 0 ? (I = !0, l += 10) : N !== void 0 && N <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    R.action === "upsert_subtitle" && (m += 10), R.action === "replace_clip" && (u += 6);
  }
  try {
    const O = Cn(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find((N) => N.kind === "video");
    if (O && O.clips.length >= 2) {
      const N = [...O.clips].sort(
        (M, S) => M.timelineStart.value - S.timelineStart.value
      );
      for (let M = 1; M < N.length; M += 1) {
        const S = N[M - 1].timelineStart.value + N[M - 1].sourceRange.duration.value;
        N[M].timelineStart.value > S + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const C = r?.allowHybridSynergy ?? !0;
  n === "hybrid_merged" && C && d.length === 0 && !c && !i && t.gradeParams && (g || I || t.audioMixParams) && (l = Math.max(l, 94), u = Math.max(u, 94), h = Math.max(h, 92), m = Math.max(m, 91));
  const A = o?.avSyncAndBeatScore ?? l, b = o?.assetConsistencyScore ?? u, T = o?.broadcastAudioScore ?? h;
  let v = o?.narrativeIntegrityScore ?? m;
  return c && (v = Math.min(v, 52)), i && (v = Math.min(v, 55)), { score: gm({
    avSyncAndBeatScore: A,
    assetConsistencyScore: b,
    broadcastAudioScore: T,
    narrativeIntegrityScore: v,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function Jn(e, t, n) {
  const o = Ot(e, t), r = Ot(e, n);
  if (!bm(o, r))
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
  ], d = be.parse({
    patchId: `hybrid_${pe(`${t.patchId}:${n.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${n.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? Ke(t.authorBotId)} 与 ${n.summaryZh ?? Ke(n.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? n.targetAnchor
  });
  try {
    return Cn(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function Mi(e, t, n, o) {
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
  } : s && n < o.minLeadMargin ? {
    rationaleZh: `前两项方案得分非常接近（${r.score.weightedTotal} vs ${s.score.weightedTotal}，分差仅 +${n} < +${o.minLeadMargin}），已转交创作者分屏对比拍板。`
  } : {
    rationaleZh: `推荐「${r.summaryZh}」（${r.score.weightedTotal} 分${s ? `，领先次优 +${n} 分` : ""}）：音画卡点 ${r.score.avSyncAndBeatScore}、一致性 ${r.score.assetConsistencyScore}、混音 ${r.score.broadcastAudioScore}、叙事 ${r.score.narrativeIntegrityScore}。`
  };
}
function le(e, t = {}) {
  const n = t.pausedNodeId ?? e.touchedKeys[0]?.clipId ?? e.conflictId, o = t.createdAtIso ?? e.updatedAtIso, r = e.status === "all_fail_qc", s = t.extraWarningZh ? `${t.extraWarningZh} ${e.rationaleZh}` : e.rationaleZh;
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
        labelZh: `采用 ${l.authorBotIds.map((u) => Ke(u)).join(" + ")}（${l.score.weightedTotal}分）`,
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
    createdAtIso: o
  });
}
function km(e, t, n = {}) {
  const o = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((R) => be.parse(R)), s = n.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = ia.parse(
    e.autoApprovePolicy ?? Ma
  ), i = [];
  let d = !1;
  for (const R of r)
    i.push(...Ot(e, R)), R.expectedRevision !== e.revision && (d = !0);
  const l = Sm(i, d), u = [];
  if (r.forEach((R, O) => {
    const N = O === 0 ? "bot_a" : "bot_b", M = n.scoreHintsByPatchId?.[R.patchId], S = Fa(e, R, N, M);
    u.push(
      Jt.parse({
        candidateId: `cand_${R.patchId}`,
        origin: N,
        authorBotIds: [R.authorBotId],
        hasDestructiveDelete: S.hasDestructiveDelete,
        hasNarrativeRewrite: S.hasNarrativeRewrite,
        score: S.score,
        summaryZh: R.summaryZh ?? `${Ke(R.authorBotId)} 提案`,
        patchPayload: R
      })
    );
  }), r.length >= 2) {
    let R = Jn(e, r[0], r[1]);
    if (R && r.length > 2)
      for (let O = 2; O < r.length; O += 1) {
        const N = Jn(e, R, r[O]);
        N && (R = N);
      }
    if (R) {
      const O = Fa(
        e,
        R,
        "hybrid_merged",
        n.hybridScoreHint
      );
      u.push(
        Jt.parse({
          candidateId: `cand_${R.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map((N) => N.authorBotId))],
          hasDestructiveDelete: O.hasDestructiveDelete,
          hasNarrativeRewrite: O.hasNarrativeRewrite,
          score: O.score,
          summaryZh: R.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: R
        })
      );
    }
  }
  u.sort((R, O) => O.score.weightedTotal !== R.score.weightedTotal ? O.score.weightedTotal - R.score.weightedTotal : R.origin === "hybrid_merged" && O.origin !== "hybrid_merged" ? -1 : O.origin === "hybrid_merged" && R.origin !== "hybrid_merged" ? 1 : R.candidateId.localeCompare(O.candidateId));
  const h = u.every(
    (R) => R.score.weightedTotal < 70 || R.score.hardViolations.length > 0
  ), m = u[0], g = u[1], I = g ? m.score.weightedTotal - g.score.weightedTotal : m.score.weightedTotal, { rationaleZh: C, failingQcItemsZh: A } = Mi(
    u,
    h,
    I,
    c
  ), b = n.conflictId ?? `conf_${pe(`${e.id}:${e.revision}:${r.map((R) => R.patchId).join("|")}`).slice(0, 10)}`, T = h ? "all_fail_qc" : I < c.minLeadMargin ? "escalated_manual" : "open", v = it.parse({
    conflictId: b,
    domains: l,
    baseRevision: e.revision,
    status: T,
    touchedKeys: i,
    sourcePatches: r,
    candidates: u,
    recommendedCandidateId: h ? null : m.candidateId,
    leadMargin: I,
    rationaleZh: C,
    ...A ? { failingQcItemsZh: A } : {},
    ...n.cascadingEvents && n.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...n.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), x = le(v, {
    createdAtIso: s
  });
  return {
    session: v,
    needsMeCard: x,
    elapsedMs: Date.now() - o
  };
}
function Wp(e, t, n, o = {}) {
  const r = be.parse(n), s = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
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
  return km(e, Array.from(c.values()), {
    ...o,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const ym = f({
  conflictId: a().min(1),
  executionMode: y([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: G,
  actor: a().min(1).optional(),
  chosenCandidateId: a().min(1).optional(),
  arbiterActor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function Cm(e, t) {
  return t.some((n) => e.has(n.clipId));
}
function Yp(e, t) {
  const n = ym.safeParse(t);
  if (!n.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${n.error.issues.map((D) => D.message).join("；")}`
    };
  const o = n.data, r = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), s = o.executionMode === "auto_if_authorized" || o.executionMode === "auto_with_guardrails";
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
  const c = e.conflictSessions ?? [], i = c.find((D) => D.conflictId === o.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${o.conflictId}」，工程未做任何修改。`
    };
  const d = it.safeParse(i);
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
  const u = ia.safeParse(
    e.autoApprovePolicy ?? Ma
  );
  if (s && !u.success)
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
  const h = u.success ? u.data : Ma, m = l.candidates.map(
    (D) => {
      const ae = be.parse(D.patchPayload), ft = D.origin === "hybrid_merged" && D.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, qe = Fa(
        e,
        ae,
        D.origin,
        void 0,
        { allowHybridSynergy: ft }
      );
      return Jt.parse({
        ...D,
        hasDestructiveDelete: qe.hasDestructiveDelete,
        hasNarrativeRewrite: qe.hasNarrativeRewrite,
        score: qe.score,
        patchPayload: ae
      });
    }
  );
  m.sort((D, ae) => ae.score.weightedTotal !== D.score.weightedTotal ? ae.score.weightedTotal - D.score.weightedTotal : D.origin === "hybrid_merged" && ae.origin !== "hybrid_merged" ? -1 : ae.origin === "hybrid_merged" && D.origin !== "hybrid_merged" ? 1 : D.candidateId.localeCompare(ae.candidateId));
  const g = m.every(
    (D) => D.score.weightedTotal < 70 || D.score.hardViolations.length > 0
  ), I = m[0], C = m[1], A = C ? I.score.weightedTotal - C.score.weightedTotal : I.score.weightedTotal, { rationaleZh: b, failingQcItemsZh: T } = Mi(
    m,
    g,
    A,
    h
  ), v = it.parse({
    ...l,
    candidates: m,
    recommendedCandidateId: g ? null : I.candidateId,
    leadMargin: A,
    rationaleZh: b,
    ...T ? { failingQcItemsZh: T } : {},
    status: g ? "all_fail_qc" : l.status
  }), x = new Set(l.sourcePatches.map((D) => D.patchId)), R = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((D) => D.clipId) : l.sourcePatches.flatMap(
      (D) => Ot(e, D).map((ae) => ae.clipId)
    )
  ), O = (e.pendingBotPatches ?? []).find((D) => {
    if (x.has(D.patchId)) return !1;
    const ae = Ot(e, D);
    return Cm(R, ae);
  }), N = c.find((D) => D.conflictId === l.conflictId || !D.touchedKeys.some(
    (ft) => R.has(ft.clipId)
  ) ? !1 : D.status === "open" || D.status === "pending_decision" || D.status === "resolved" && D.baseRevision >= l.baseRevision);
  if (O || N)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: le(
        { ...v, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let M, S;
  if (s) {
    if (h.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: le(v, {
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
        needsMeCard: le(v, {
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
          { ...v, status: "escalated_manual" },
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
          { ...v, status: "all_fail_qc" },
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
        needsMeCard: le(v, {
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
          { ...v, status: "escalated_manual" },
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
        needsMeCard: le(v, {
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
          { ...v, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (C && A < h.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${A}（低于门槛 +${h.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: le(
          { ...v, status: "escalated_manual" },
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
        needsMeCard: le(v, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    M = I, S = `bot_auto:${o.arbiterActor}`;
  } else {
    const D = o.chosenCandidateId ?? v.recommendedCandidateId;
    if (M = m.find(
      (ae) => ae.candidateId === D
    ), !M)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${o.conflictId}」中找到候选方案「${String(D)}」。`
      };
    S = "human_manual";
  }
  if (M.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${M.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const F = `aud_${pe(`${l.conflictId}:${M.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, L = `snap_${pe(`${F}:${e.revision}`).slice(0, 12)}`, U = Lo.parse({
    snapshotId: L,
    conflictId: l.conflictId,
    auditId: F,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: ne(e.tracks),
    nodeGraphs: ne(e.nodeGraphs),
    luts: ne(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: ne(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: ne(e.voiceProfiles) } : {},
    pendingBotPatches: ne(e.pendingBotPatches ?? []),
    rolledBackProposals: ne(l.sourcePatches)
  }), w = Cn(
    e,
    {
      ...M.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), $ = (w.pendingBotPatches ?? []).filter(
    (D) => !x.has(D.patchId)
  ), B = m.find(
    (D) => D.candidateId !== M.candidateId
  ), z = B ? `${M.score.weightedTotal} vs ${B.score.weightedTotal} (delta ${M.score.weightedTotal - B.score.weightedTotal >= 0 ? "+" : ""}${M.score.weightedTotal - B.score.weightedTotal})` : `${M.score.weightedTotal}/100`, ce = Do.parse({
    auditId: F,
    conflictId: l.conflictId,
    resolvedBy: S,
    conflictingActors: [...new Set(l.sourcePatches.map((D) => D.authorBotId))],
    chosenCandidateId: M.candidateId,
    scoreDeltaSummary: z,
    rationaleZh: v.rationaleZh,
    preMergeSnapshotId: L,
    resolvedAtIso: r,
    appliedRevision: w.revision,
    policySnapshot: ne(h)
  }), te = c.map(
    (D) => D.conflictId === l.conflictId ? it.parse({
      ...v,
      status: "resolved",
      resolvedAuditId: F,
      updatedAtIso: r
    }) : D
  ), Y = (w.pendingNeedsMeCards ?? []).filter(
    (D) => D.conflictId !== l.conflictId
  ), ie = De.parse({
    ...w,
    pendingBotPatches: $,
    conflictSessions: te,
    conflictAuditLog: [...w.conflictAuditLog ?? [], ce],
    conflictSnapshots: [...(w.conflictSnapshots ?? []).slice(-19), U],
    pendingNeedsMeCards: Y
  }), Le = rt(
    ie.conflictAuditLog[ie.conflictAuditLog.length - 1]
  );
  for (const D of ie.conflictAuditLog ?? [])
    rt(D);
  for (const D of ie.conflictSnapshots ?? [])
    rt(D);
  return {
    ok: !0,
    resolvedBy: S,
    auditRecord: Le,
    chosenCandidate: M,
    project: ie
  };
}
const Am = f({
  auditId: a().min(1),
  expectedRevision: G,
  actor: a().min(1).optional(),
  timestampIso: a().min(1).optional()
});
function Xp(e, t) {
  const n = Date.now(), o = Am.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_AUDIT_ID",
      messageZh: "请提供有效的审计记录 ID（auditId）与工程版本号（expectedRevision）以执行冲突回滚。"
    };
  const { auditId: r, expectedRevision: s, actor: c } = o.data, i = o.data.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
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
  const d = e.conflictAuditLog ?? [], l = d.findIndex((M) => M.auditId === r), u = l >= 0 ? d[l] : void 0;
  if (!u)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const h = new Set(e.rolledBackAuditIds ?? []), m = (e.conflictSessions ?? []).find(
    (M) => M.conflictId === u.conflictId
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
    (M) => M.snapshotId === u.preMergeSnapshotId
  );
  if (!g)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${u.preMergeSnapshotId}」。`
    };
  const I = u.appliedRevision ?? g.baseRevision + 1, C = d.slice(l + 1).some((M) => !h.has(M.auditId));
  if (e.revision !== I || C)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${I}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const A = G.parse(e.revision + 1), b = /* @__PURE__ */ new Map();
  for (const M of g.pendingBotPatches)
    b.set(M.patchId, {
      ...ne(M),
      expectedRevision: A,
      mode: "propose_only"
    });
  for (const M of g.rolledBackProposals)
    b.set(M.patchId, {
      ...ne(M),
      expectedRevision: A,
      mode: "propose_only"
    });
  const T = Array.from(b.values()), v = (e.conflictSessions ?? []).map(
    (M) => M.conflictId === u.conflictId ? it.parse({
      ...M,
      status: "rolled_back",
      baseRevision: A,
      sourcePatches: M.sourcePatches.map((S) => ({
        ...ne(S),
        expectedRevision: A,
        mode: "propose_only"
      })),
      candidates: M.candidates.map((S) => ({
        ...ne(S),
        patchPayload: {
          ...ne(S.patchPayload),
          expectedRevision: A,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : M
  ), x = v.find(
    (M) => M.conflictId === u.conflictId
  ), R = (e.pendingNeedsMeCards ?? []).filter(
    (M) => M.conflictId !== u.conflictId
  ), O = x ? [
    ...R,
    le(x, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : R, N = De.parse({
    ...e,
    revision: A,
    updatedAt: i,
    tracks: ne(g.tracks),
    nodeGraphs: ne(g.nodeGraphs),
    luts: ne(g.luts),
    audioMixSpec: g.audioMixSpec ? ne(g.audioMixSpec) : void 0,
    voiceProfiles: g.voiceProfiles ? ne(g.voiceProfiles) : void 0,
    pendingBotPatches: T,
    conflictSessions: v,
    pendingNeedsMeCards: O,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const M of N.conflictAuditLog ?? [])
    rt(M);
  return {
    ok: !0,
    restoredSnapshotId: g.snapshotId,
    restoredProposalIds: g.rolledBackProposals.map((M) => M.patchId),
    elapsedMs: Date.now() - n,
    project: N
  };
}
function Ue(e, t, n, o) {
  try {
    const r = ve(e), s = ve(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return o.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: n,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function Tm(e) {
  const t = new Set(e.nodes.map((c) => c.id)), n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const c of e.nodes)
    n.set(c.id, 0), o.set(c.id, []);
  for (const c of e.edges) {
    if (!t.has(c.fromNodeId) || !t.has(c.toNodeId))
      continue;
    const i = o.get(c.fromNodeId);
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
    const i = o.get(c) ?? [];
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
function Em(e) {
  const t = [], n = De.safeParse(e);
  if (!n.success) {
    for (const h of n.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: h.path.join(".") || "project",
        message: h.message
      });
    return { valid: !1, issues: t };
  }
  const o = (h, m, g, I) => {
    h.has(m) ? t.push({
      code: "DUPLICATE_ID",
      path: g,
      message: `Duplicate ${I} id "${m}"`
    }) : h.add(m);
  }, r = e.settings.fps, s = /* @__PURE__ */ new Set();
  e.luts.forEach((h, m) => {
    o(s, h.id, `luts[${m}].id`, "CubeLut3D");
  });
  const c = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((h, m) => {
    o(c, h.id, `nodeGraphs[${m}].id`, "NodeGraph");
    const g = /* @__PURE__ */ new Set();
    let I = !1;
    h.nodes.forEach((b, T) => {
      o(
        g,
        b.id,
        `nodeGraphs[${m}].nodes[${T}].id`,
        "CompositorNode"
      ), b.kind === "output" && (I = !0), b.kind === "lut_3d" && b.params.lutId !== null && (s.has(b.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${m}].nodes[${T}].params.lutId`,
        message: `LUT node "${b.id}" references missing CubeLut3D "${b.params.lutId}"`
      }));
    }), I || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${m}].nodes`,
      message: `NodeGraph "${h.id}" must contain at least one output node`
    });
    const C = /* @__PURE__ */ new Set();
    h.edges.forEach((b, T) => {
      o(
        C,
        b.id,
        `nodeGraphs[${m}].edges[${T}].id`,
        "CompositorEdge"
      ), g.has(b.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${m}].edges[${T}].fromNodeId`,
        message: `Edge "${b.id}" references missing fromNodeId "${b.fromNodeId}"`
      }), g.has(b.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${m}].edges[${T}].toNodeId`,
        message: `Edge "${b.id}" references missing toNodeId "${b.toNodeId}"`
      }), b.fromNodeId === b.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${m}].edges[${T}]`,
        message: `Edge "${b.id}" forms a self-loop on node "${b.fromNodeId}"`
      });
    });
    const A = Tm(h);
    A.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${m}].edges`,
      message: `NodeGraph "${h.id}" contains a cycle involving nodes: ${A.cycleNodeIds.join(", ")}`
    });
  });
  const i = (h, m) => {
    const g = h.settings.fps;
    h.playhead.value < 0 && t.push({
      code: "NEGATIVE_TIMELINE_START",
      path: `${m}playhead.value`,
      message: `Project playhead cannot be negative (${h.playhead.value})`
    }), Ue(h.playhead.rate, g, `${m}playhead.rate`, t) || t.push({
      code: "RATE_MISMATCH",
      path: `${m}playhead.rate`,
      message: `Project playhead rate (${h.playhead.rate}) does not match project.settings.fps (${g})`
    });
    const I = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set();
    h.tracks.forEach((x, R) => {
      o(I, x.id, `${m}tracks[${R}].id`, "Track"), x.markers.forEach((N, M) => {
        o(
          b,
          N.id,
          `${m}tracks[${R}].markers[${M}].id`,
          "Marker"
        );
      });
      const O = [];
      if (x.clips.forEach((N, M) => {
        const S = `${m}tracks[${R}].clips[${M}]`;
        if (o(C, N.id, `${S}.id`, "Clip"), N.timelineStart.value < 0 && t.push({
          code: "NEGATIVE_TIMELINE_START",
          path: `${S}.timelineStart.value`,
          message: `Clip "${N.id}" has negative timelineStart (${N.timelineStart.value})`
        }), Ue(
          N.timelineStart.rate,
          g,
          `${S}.timelineStart.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${S}.timelineStart.rate`,
          message: `Clip "${N.id}" timelineStart.rate (${N.timelineStart.rate}) does not match project.settings.fps (${g})`
        }), Ue(
          N.sourceRange.startTime.rate,
          N.sourceRange.duration.rate,
          `${S}.sourceRange.duration.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${S}.sourceRange.duration.rate`,
          message: `Clip "${N.id}" sourceRange startTime.rate (${N.sourceRange.startTime.rate}) differs from duration.rate (${N.sourceRange.duration.rate})`
        }), N.sourceRange.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${S}.sourceRange.duration.value`,
            message: `Clip "${N.id}" must have positive duration (received ${N.sourceRange.duration.value})`
          });
        else
          try {
            const U = Z(
              N.timelineStart,
              N.sourceRange.duration
            );
            Kt(U), Kt(N.sourceRange), O.push({
              clipId: N.id,
              index: M,
              range: U
            });
          } catch (U) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${S}.timelineStart`,
              message: U instanceof Error ? U.message : String(U)
            });
          }
        N.nodeGraphId && !c.has(N.nodeGraphId) && t.push({
          code: "MISSING_NODE_GRAPH",
          path: `${S}.nodeGraphId`,
          message: `Clip "${N.id}" references unknown nodeGraphId "${N.nodeGraphId}"`
        });
        const F = [], L = /* @__PURE__ */ new Set();
        N.takes.forEach((U, w) => {
          const $ = `${S}.takes[${w}]`;
          o(A, U.id, `${$}.id`, "TakeCandidate"), L.add(U.id), U.clipId !== N.id && t.push({
            code: "TAKE_CLIP_MISMATCH",
            path: `${$}.clipId`,
            message: `Take "${U.id}" has clipId "${U.clipId}" but belongs to clip "${N.id}"`
          }), U.status === "active" && F.push(U.id);
        }), F.length > 1 && t.push({
          code: "MULTIPLE_ACTIVE_TAKES",
          path: `${S}.takes`,
          message: `Clip "${N.id}" has multiple active takes: ${F.join(", ")}`
        }), N.activeTakeId ? L.has(N.activeTakeId) ? F.includes(N.activeTakeId) || t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${S}.activeTakeId`,
          message: `Clip "${N.id}" activeTakeId "${N.activeTakeId}" does not have status="active"`
        }) : t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${S}.activeTakeId`,
          message: `Clip "${N.id}" activeTakeId "${N.activeTakeId}" does not exist in clip.takes`
        }) : F.length > 0 && t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${S}.activeTakeId`,
          message: `Clip "${N.id}" has active take "${F[0]}" but activeTakeId is unset`
        }), N.markers.forEach((U, w) => {
          o(
            b,
            U.id,
            `${S}.markers[${w}].id`,
            "Marker"
          );
        }), N.beatMarkers.forEach((U, w) => {
          const $ = `${S}.beatMarkers[${w}]`;
          o(v, U.id, `${$}.id`, "AudioBeatMarker"), Ue(U.time.rate, g, `${$}.time.rate`, t) || t.push({
            code: "RATE_MISMATCH",
            path: `${$}.time.rate`,
            message: `AudioBeatMarker "${U.id}" time.rate (${U.time.rate}) does not match project.settings.fps (${g})`
          });
        }), N.subtitleCues.forEach((U, w) => {
          const $ = `${S}.subtitleCues[${w}]`;
          if (o(T, U.id, `${$}.id`, "SubtitleCue"), U.range.startTime.value < 0 && t.push({
            code: "SUBTITLE_CUE_OUT_OF_RANGE",
            path: `${$}.range.startTime.value`,
            message: `SubtitleCue "${U.id}" has negative start time`
          }), U.range.duration.value <= 0)
            t.push({
              code: "NON_POSITIVE_DURATION",
              path: `${$}.range.duration.value`,
              message: `SubtitleCue "${U.id}" must have positive duration`
            });
          else
            try {
              Kt(U.range);
            } catch (B) {
              t.push({
                code: "INVALID_TIME_RANGE",
                path: `${$}.range`,
                message: B instanceof Error ? B.message : String(B)
              });
            }
          (!Ue(
            U.range.startTime.rate,
            g,
            `${$}.range.startTime.rate`,
            t
          ) || !Ue(
            U.range.duration.rate,
            g,
            `${$}.range.duration.rate`,
            t
          )) && t.push({
            code: "RATE_MISMATCH",
            path: `${$}.range`,
            message: `SubtitleCue "${U.id}" range rate must match project.settings.fps (${g})`
          });
        });
      }), x.kind === "video" || x.kind === "subtitle")
        for (let N = 0; N < O.length; N++)
          for (let M = N + 1; M < O.length; M++) {
            const S = O[N], F = O[M];
            if (S && F)
              try {
                Va(S.range, F.range) && t.push({
                  code: "OVERLAPPING_CLIPS",
                  path: `${m}tracks[${R}].clips[${F.index}]`,
                  message: `Clip "${F.clipId}" overlaps clip "${S.clipId}" on ${x.kind} track "${x.id}"`
                });
              } catch (L) {
                t.push({
                  code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                  path: `${m}tracks[${R}].clips[${F.index}]`,
                  message: L instanceof Error ? L.message : String(L)
                });
              }
          }
    });
  };
  if (e.timelines?.length) {
    e.playhead.value < 0 && t.push({
      code: "NEGATIVE_TIMELINE_START",
      path: "playhead.value",
      message: `Project playhead cannot be negative (${e.playhead.value})`
    }), Ue(e.playhead.rate, r, "playhead.rate", t) || t.push({
      code: "RATE_MISMATCH",
      path: "playhead.rate",
      message: `Project playhead rate (${e.playhead.rate}) does not match project.settings.fps (${r})`
    });
    const h = /* @__PURE__ */ new Set();
    e.timelines.forEach((m, g) => {
      o(h, m.id, `timelines[${g}].id`, "TimelineSequence"), i(m, `timelines[${g}].`);
    }), (!e.activeTimelineId || !h.has(e.activeTimelineId)) && t.push({
      code: "INVALID_ACTIVE_TIMELINE",
      path: "activeTimelineId",
      message: `activeTimelineId "${e.activeTimelineId ?? ""}" does not match any timeline in project.timelines`
    });
  } else
    i({ settings: e.settings, playhead: e.playhead, tracks: e.tracks }, "");
  const d = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
  e.generationBatches.forEach((h, m) => {
    o(
      d,
      h.id,
      `generationBatches[${m}].id`,
      "GenerationBatch"
    ), h.variants.forEach((g, I) => {
      o(
        l,
        g.id,
        `generationBatches[${m}].variants[${I}].id`,
        "TakeVariant"
      );
    });
  });
  const u = /* @__PURE__ */ new Set();
  return e.exportManifests.forEach((h, m) => {
    o(
      u,
      h.id,
      `exportManifests[${m}].id`,
      "ExportManifest"
    );
  }), {
    valid: t.length === 0,
    issues: t
  };
}
function Oi(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function Rm(e, t, n) {
  const o = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(n) && n > 0 ? n : 24;
  return Math.max(1, Math.round(o / r * s));
}
const Vt = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function Qp(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), n = Rm(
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
  const o = /* @__PURE__ */ new Map(), r = (m, g) => {
    if (!Number.isFinite(m) || m < 0) return;
    const I = Math.round(m), C = o.get(I);
    (C === void 0 || Vt[g] < Vt[C]) && o.set(I, g);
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
      toleranceFrames: n
    };
  let c = 0, i = s.length;
  for (; c < i; ) {
    const m = c + i >>> 1;
    s[m] < t ? c = m + 1 : i = m;
  }
  const d = [c - 1, c, c + 1];
  let l = null, u = 1 / 0, h = null;
  for (const m of d) {
    if (m < 0 || m >= s.length) continue;
    const g = s[m], I = Math.abs(g - t);
    if (I > n) continue;
    const C = o.get(g);
    (l === null || I < u || I === u && h !== null && Vt[C] < Vt[h]) && (l = g, u = I, h = C);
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
    source: h,
    toleranceFrames: n
  };
}
function Jp(e) {
  const t = Oi(e.fps), n = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), o = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const g = e.currentStartFrame - e.currentSourceInFrame, I = 0, C = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, A = Math.max(
      I,
      g,
      C
    ), b = Math.max(A, e.currentEndFrame - t);
    let T = o, v = null;
    o < A ? (T = A, A === C && C > I && C >= g ? v = "neighbor_bound" : A === g && g > 0 ? v = "source_in_bound" : o < 0 ? v = "timeline_zero" : v = "source_in_bound") : o > b && (T = b, v = "min_duration");
    const x = T - e.currentStartFrame, R = Math.max(0, e.currentSourceInFrame + x);
    return {
      clampedFrame: T,
      nextStartFrame: T,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: R,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: T !== o,
      clampReason: v
    };
  }
  const r = e.currentStartFrame + t, s = Math.max(
    0,
    n - e.currentSourceOutFrame
  ), c = e.currentEndFrame + s, i = e.maxEndFrame !== void 0 ? Math.max(r, Math.round(e.maxEndFrame)) : 1 / 0, d = Math.max(
    r,
    Math.min(c, i)
  );
  let l = o, u = null;
  o < r ? (l = r, u = "min_duration") : o > d && (l = d, u = i < c ? "neighbor_bound" : "source_out_bound");
  const h = l - e.currentEndFrame, m = Math.min(
    n,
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
function At(e) {
  return JSON.parse(JSON.stringify(e));
}
function xm(e, t) {
  const n = ve(e), o = ve(t);
  return n.num === o.num && n.den === o.den;
}
function oe(e, t) {
  return xm(e.rate, t) ? { value: e.value, rate: t } : Za(e, t, "nearest");
}
function he(e, t) {
  return Math.max(1, oe(e.sourceRange.duration, t).value);
}
function ot(e, t) {
  return Math.max(0, oe(e.sourceRange.startTime, t).value);
}
function aa(e, t) {
  const n = ot(e, t) + he(e, t);
  if (e.mediaRef.availableRange) {
    const r = oe(Kt(e.mediaRef.availableRange), t).value;
    return Math.max(n, r);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(n, Math.round(o)) : n;
}
function Nm(e) {
  return e === "take-candidates" ? "take" : e;
}
function Be(e, t) {
  const n = e.find((i) => i.id === t);
  if (n) return n;
  const o = t.trim().toUpperCase(), r = /^(?:TRACK:)?([VAST])(\d+)$/.exec(o);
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
function Pi(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const n = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return n && n.length > 0 ? `media_${n}` : `media_${e.id}`;
}
function eo(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Me(e) {
  e.sort((t, n) => t.timelineStart.value !== n.timelineStart.value ? t.timelineStart.value - n.timelineStart.value : t.id.localeCompare(n.id));
}
function Gt(e, t, n) {
  t !== 0 && (e.markers = e.markers.map((o) => {
    const r = oe(o.time, n);
    return {
      ...o,
      time: P(Math.max(0, r.value + t), n)
    };
  }), e.subtitleCues = e.subtitleCues.map((o) => ({
    ...o,
    range: Z(
      P(
        Math.max(0, oe(o.range.startTime, n).value + t),
        n
      ),
      o.range.duration
    )
  })));
}
function $i(e) {
  const t = e.settings.fps, n = [];
  for (const o of e.tracks) {
    if (o.kind !== "video" || o.clips.length === 0) continue;
    const r = [...o.clips].sort(
      (i, d) => i.timelineStart.value - d.timelineStart.value
    ), s = r[0];
    s.timelineStart.value > 0 && n.push({
      trackId: o.id,
      startFrame: 0,
      endFrame: s.timelineStart.value
    });
    let c = s.timelineStart.value + he(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && n.push({
        trackId: o.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + he(d, t));
    }
  }
  return n;
}
function wi(e) {
  const t = e.settings.fps, n = Math.max(1, Math.round(t)), o = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = Pi(s);
        o.has(c) || o.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: eo(s.mediaRef.kind),
          durationFrames: aa(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          o.has(d) || o.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: eo(i.mediaRef.kind),
            durationFrames: aa(s, t)
          });
        }
      }
  for (const r of e.generationBatches)
    for (const s of r.variants) {
      if (s.status !== "succeeded" || !s.assetUri) continue;
      const c = `media_${s.id}`;
      o.has(c) || o.set(c, {
        mediaAssetId: c,
        label: `${s.modelName} 候选镜头`,
        kind: s.assetUri.endsWith(".png") ? "image" : "video",
        durationFrames: Math.max(1, Math.round(r.durationSeconds * n))
      });
    }
  return Array.from(o.values());
}
function Di(e, t = {}) {
  const n = e.settings.fps;
  let r = Math.max(1, Math.round(n)) * 15;
  const s = [], c = [], i = [];
  for (const C of e.tracks) {
    const A = [];
    for (const b of C.clips) {
      const T = Math.max(0, oe(b.timelineStart, n).value), v = he(b, n), x = T + v, R = ot(b, n), O = R + v;
      x > r && (r = x), A.push({
        clipId: b.id,
        label: b.name,
        mediaAssetId: Pi(b),
        startFrame: T,
        endFrame: x,
        sourceInFrame: R,
        sourceOutFrame: O
      });
      for (const N of b.subtitleCues) {
        const M = Math.max(0, oe(N.range.startTime, n).value), S = Math.max(1, oe(N.range.duration, n).value), F = M + S;
        F > r && (r = F), c.push({
          cueId: N.id,
          startFrame: M,
          endFrame: F,
          text: N.text
        });
      }
      if (C.kind === "audio" && b.enabled)
        for (const N of b.beatMarkers) {
          const M = Et(b.timelineStart, N.time, n), S = Math.max(0, oe(M, n).value);
          i.push({
            frame: S,
            kind: N.isDownbeat ? "downbeat" : "beat",
            strength: N.strength
          });
        }
    }
    if (C.kind === "audio") {
      for (const b of C.markers)
        if (b.kind === "beat" && b.beat) {
          const T = Math.max(0, oe(b.time, n).value);
          i.push({
            frame: T,
            kind: b.beat.isDownbeat ? "downbeat" : "beat",
            strength: b.beat.strength
          });
        }
    }
    s.push({
      trackId: C.id,
      kind: Nm(C.kind),
      name: C.name,
      solo: C.solo,
      mute: C.muted,
      locked: C.locked,
      clips: A
    });
  }
  c.sort(
    (C, A) => C.startFrame !== A.startFrame ? C.startFrame - A.startFrame : C.cueId.localeCompare(A.cueId)
  ), i.sort(
    (C, A) => C.frame !== A.frame ? C.frame - A.frame : C.kind === A.kind ? A.strength - C.strength : C.kind === "downbeat" ? -1 : 1
  );
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = $i(e), u = wi(e), h = Ei(e), m = ma(e), g = h.find((C) => C.id === m) ?? h[0], I = h.map((C) => {
    const A = C.tracks.reduce((T, v) => T + v.clips.length, 0), b = C.tracks.reduce(
      (T, v) => v.clips.reduce(
        (x, R) => Math.max(x, fe(R.timelineStart) + fe(R.sourceRange.duration)),
        T
      ),
      0
    );
    return {
      id: C.id,
      name: C.name,
      trackCount: C.tracks.length,
      clipCount: A,
      durationSeconds: Number(b.toFixed(3))
    };
  });
  return ic.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: n,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, oe(e.playhead, n).value),
    selectedClipIds: d,
    tracks: s,
    subtitles: c,
    beatMarkers: i,
    availableMedia: u,
    gapsDetected: l,
    activeTimelineId: m,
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
  for (const n of e) {
    const o = n.clips.findIndex((r) => r.id === t);
    if (o >= 0)
      return { track: n, clip: n.clips[o], clipIndex: o };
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
function to(e, t, n, o, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = Z(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Va(c, t))
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: n,
          operationIndex: o,
          messageZh: `片段 ${Ke(n)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function ao(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.tracks)
    for (const o of n.clips) t.add(o.id);
  return t;
}
function no(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_part${n}`); )
    n += 1;
  const o = `${e}_part${n}`;
  return t.add(o), o;
}
function Mm(e, t, n, o, r) {
  const s = e.settings.fps, c = Oi(s);
  switch (t.op) {
    case "split_clip": {
      const i = Be(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Te(i, n);
      const d = i.clips.findIndex((O) => O.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: n,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const u = oe(l.timelineStart, s).value, h = he(l, s), m = u + h, g = t.atFrame - u, I = m - t.atFrame;
      if (g < c || I < c)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: n,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const C = ao(e), A = no(`${l.id}_part2`, C), b = ot(l, s), T = {
        ...At(l),
        sourceRange: Z(
          P(b, s),
          P(g, s)
        ),
        timelineStart: P(u, s),
        markers: l.markers.filter(
          (O) => oe(O.time, s).value < t.atFrame
        )
      }, v = l.takes.map((O) => ({
        ...At(O),
        id: `${O.id}_${A}`,
        clipId: A
      })), x = l.activeTakeId ? `${l.activeTakeId}_${A}` : null, R = {
        ...At(l),
        id: A,
        name: `${l.name} (2)`,
        sourceRange: Z(
          P(b + g, s),
          P(I, s)
        ),
        timelineStart: P(t.atFrame, s),
        activeTakeId: x,
        takes: v,
        markers: l.markers.filter(
          (O) => oe(O.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, T, R), Me(i.clips);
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
          operationIndex: n,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const d = Be(
        e.tracks,
        t.targetTrackId
      );
      if (!d)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (Te(i.track, n), d.id !== i.track.id && (Te(d, n), d.kind !== i.track.kind))
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: n,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: n,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = P(t.newStartFrame, s), u = Z(
        l,
        i.clip.sourceRange.duration
      );
      to(
        d,
        u,
        i.clip.id,
        n,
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
          operationIndex: n,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      Te(i.track, n);
      const d = i.clip, l = oe(d.timelineStart, s).value, u = he(d, s), h = l + u, m = ot(d, s), g = m + u, I = aa(d, s);
      let C = l, A = h, b = m, T = g;
      if (t.edge === "in") {
        const R = t.newFrame - l;
        C = t.newFrame, b = m + R;
      } else {
        const R = t.newFrame - h;
        A = t.newFrame, T = g + R;
      }
      const v = A - C;
      if (C < 0 || b < 0 || T > I || v < c)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: n,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const x = Z(
        P(C, s),
        P(v, s)
      );
      to(
        i.track,
        x,
        d.id,
        n,
        d.id
      ), d.timelineStart = P(C, s), d.sourceRange = Z(
        P(b, s),
        P(v, s)
      ), Me(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = Be(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Te(i, n);
      const d = i.clips.findIndex((m) => m.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: n,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const u = he(l, s), h = oe(l.timelineStart, s).value + u;
      i.clips.splice(d, 1);
      for (const m of i.clips)
        if (m.timelineStart.value >= h) {
          const g = Math.max(0, m.timelineStart.value - u), I = g - m.timelineStart.value;
          m.timelineStart = P(g, s), Gt(m, I, s);
        }
      Me(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = Be(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (Te(i, n), t.durationFrames < c || t.atFrame < 0)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: n,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = o.find(
        (C) => C.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new K({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: n,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new K({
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
        let C = 0;
        for (const A of i.clips)
          C = Math.max(
            C,
            A.timelineStart.value + he(A, s)
          );
        l = C;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const C = Z(
          P(l, s),
          P(t.durationFrames, s)
        );
        if (i.clips.some(
          (b) => Va(
            Z(b.timelineStart, b.sourceRange.duration),
            C
          )
        )) {
          for (const b of i.clips)
            if (b.timelineStart.value + he(b, s) > l) {
              const v = b.timelineStart.value + t.durationFrames;
              b.timelineStart = P(v, s), Gt(b, t.durationFrames, s);
            }
        }
      }
      const u = ao(e), h = no(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        u
      ), m = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), g = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), I = {
        id: h,
        name: d?.label ?? "新增镜头",
        sourceRange: Z(
          P(0, s),
          P(t.durationFrames, s)
        ),
        timelineStart: P(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: m,
          availableRange: Z(
            P(0, s),
            P(g, s)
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
      const i = Be(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      Te(i, n), Me(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const u = he(l, s), h = d - l.timelineStart.value;
        h !== 0 && (l.timelineStart = P(d, s), Gt(l, h, s)), d += u;
      }
      return;
    }
    case "snap_to_beats": {
      const i = Be(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      Te(i, n);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const m of e.tracks)
        if (m.kind === "audio")
          for (const g of m.clips)
            for (const I of g.beatMarkers)
              d === "downbeat" && !I.isDownbeat || l.push(
                Math.max(0, oe(Et(g.timelineStart, I.time, s), s).value)
              );
      if (l.sort((m, g) => m - g), l.length === 0) return;
      const u = t.clipIds ? new Set(t.clipIds) : null;
      Me(i.clips);
      const h = Math.max(4, Math.round(0.5 * s));
      for (let m = 0; m < i.clips.length; m += 1) {
        const g = i.clips[m];
        if (u && !u.has(g.id)) continue;
        const I = g.timelineStart.value, C = he(g, s), A = I + C;
        let b = null, T = 1 / 0;
        for (const v of l) {
          const x = Math.abs(v - A);
          x <= h && x < T && (T = x, b = v);
        }
        if (b !== null && b !== A) {
          const v = i.clips[m + 1], x = b - I, R = aa(g, s), O = ot(g, s);
          if (x >= c && O + x <= R)
            if (v) {
              const M = v.timelineStart.value + he(v, s) - b, S = b - v.timelineStart.value, F = ot(v, s) + S;
              M >= c && F >= 0 && (g.sourceRange = Z(
                P(O, s),
                P(x, s)
              ), v.timelineStart = P(b, s), v.sourceRange = Z(
                P(F, s),
                P(M, s)
              ));
            } else
              g.sourceRange = Z(
                P(O, s),
                P(x, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((m) => m.kind === "subtitle");
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: n,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (Te(i, n), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new K({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: n,
          messageZh: "字幕起止帧区间无效，整批修改已原子回滚。"
        });
      let d = i.clips[0];
      if (!d) {
        const m = Math.max(t.endFrame, Math.round(s * 15));
        d = {
          id: "clip_sub_01",
          name: "主字幕",
          sourceRange: Z(
            P(0, s),
            P(m, s)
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
      const l = t.cueId ?? `cue_${pe(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, u = {
        id: l,
        range: Z(
          P(t.startFrame, s),
          P(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, h = d.subtitleCues.findIndex(
        (m) => m.id === l
      );
      h >= 0 ? d.subtitleCues.splice(h, 1, u) : d.subtitleCues.push(u), d.subtitleCues.sort(
        (m, g) => gs(m.range.startTime, g.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = Be(e.tracks, t.trackId);
      if (!i)
        throw new K({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: n,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new K({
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
function Li(e, t, n) {
  const o = At(e), r = wi(o);
  try {
    for (let l = 0; l < t.length; l += 1)
      Mm(
        o,
        t[l],
        l,
        r,
        n
      );
  } catch (l) {
    if (l instanceof K)
      return l.failure;
    throw l;
  }
  const s = Em(o), c = $i(o), i = s.issues.filter(
    (l) => l.code.includes("OVERLAP")
  ).length, d = s.issues.filter(
    (l) => l.code.includes("NEGATIVE") || l.code.includes("BOUNDS") || l.code.includes("DURATION")
  ).length;
  return s.valid ? {
    ok: !0,
    simulatedProject: o,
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
function Om(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function ef(e, t) {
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
  const r = sc.safeParse(t);
  if (!r.success) {
    const v = r.error.issues.some(
      (x) => Om(x.path)
    );
    return {
      ok: !1,
      statusCode: 400,
      code: v ? "INVALID_FRAME_RANGE" : "INVALID_REQUEST",
      messageZh: v ? "时间线帧范围参数无效（帧号必须为非负整数且结束帧大于起始帧），整批提案已拦截。" : `时间线编辑提案格式校验失败：${r.error.issues[0]?.message ?? "非法字段"}`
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
  const c = Li(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = pe(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, u = s.operations.filter(
    (v) => v.op === "ripple_delete_clip"
  ), h = u.length > 0;
  let m = null;
  if (h) {
    const v = u.map((R) => {
      const O = Ua(e.tracks, R.clipId);
      return O ? O.clip.name : Ke(R.clipId);
    }), x = Ze[s.role];
    m = me.parse({
      decisionId: `needsme_tl_${d}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${x.displayNameZh} 请求波纹删除 ${v.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const g = Yo.parse({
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
    selfQc: c.selfQc,
    createdAtIso: i
  }), I = Ze[s.role], C = {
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
  }, b = De.parse({
    ...At(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((v) => v.botId !== s.botId),
      C
    ],
    botActions: [...e.botActions ?? [], A].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (v) => v.proposalId !== l
      ),
      g
    ],
    ...m ? {
      pendingNeedsMeCards: [
        ...(e.pendingNeedsMeCards ?? []).filter(
          (v) => v.decisionId !== m.decisionId
        ),
        m
      ]
    } : {},
    updatedAt: i
  }), T = Di(
    c.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: g,
    appliedToMainTrack: !1,
    requiresNeedsMe: h,
    needsMeCard: m,
    simulatedSnapshot: T,
    project: b,
    elapsedMs: Date.now() - n
  };
}
function tf(e, t) {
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
  const o = n.operations.some(
    (l) => l.op === "ripple_delete_clip"
  );
  if (n.requiresNeedsMe || o) {
    const l = n.needsMeDecisionId === void 0 || t.approvedDecisionId === void 0 || t.approvedDecisionId === n.needsMeDecisionId;
    if (t.needsMeApproved !== !0 || !l)
      return {
        ok: !1,
        statusCode: 403,
        code: "NEEDS_ME_APPROVAL_REQUIRED",
        messageZh: "不可逆操作保护拦截：该提案包含波纹删除等破坏性操作，必须由创作者在待决策卡片显式点击确认后方可应用。"
      };
  }
  const r = Li(
    e,
    n.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = De.parse({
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
  }), d = Di(i);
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
const Pm = f({
  shotId: a().trim().min(1),
  shotTitle: a().default(""),
  prompt: a().default(""),
  shotSemanticClass: ni.optional(),
  requiresImageToVideo: k().optional(),
  videoIntent: rn.optional(),
  startImageUrl: a().trim().min(1).optional(),
  endImageUrl: a().trim().min(1).optional(),
  referenceImageUrls: _(a().trim().min(1)).optional(),
  referenceVideoUrls: _(a().trim().min(1)).optional(),
  referenceAudioUrls: _(a().trim().min(1)).optional(),
  durationSec: p().finite().optional(),
  resolution: hc.optional(),
  preferredStrengthTags: _(ti).optional(),
  dispatchMode: Xo.optional(),
  modelPool: on.optional(),
  catalog: _(sa).optional(),
  hasConfiguredFalKey: k().default(!0),
  offlineMode: k().default(!1),
  remainingBudgetUsd: p().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: k().default(!1)
}).strict(), $m = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), wm = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], Dm = [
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
], Lm = [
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
], Fm = [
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
function Um(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? wm.some((n) => n.test(t)) ? "brand_endcard" : Dm.some((n) => n.test(t)) ? "infographic_motion" : Lm.some((n) => n.test(t)) ? "title_typography" : Fm.some((n) => n.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function Bm(e, t, n) {
  if (n && n.length > 0)
    return n;
  const o = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && o.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && o.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && o.push("fast_draft"), e === "live_video_hero" ? o.push("cinematic_motion") : e === "still_reference" && o.push("photoreal"), o;
}
function oo(e, t, n, o) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return n && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, o * 2), r;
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
function af(e) {
  const t = Pm.parse(e), n = t.modelPool ?? kc, o = Um({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if ($m.has(o) && n.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Ht(o)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Ht(o)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(n.blockedModelIds ?? []), s = new Set(n.pinnedFavoriteModelIds ?? []), c = new Set(
    n.enabledModelIds.filter(($) => !r.has($))
  );
  if (c.size === 0)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const i = yc(
    n.customFalEndpoints,
    t.catalog ?? ra
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), l = !!(t.startImageUrl || t.endImageUrl), u = o === "still_reference" ? "image" : "video", h = t.videoIntent ?? (d ? "reference-to-video" : l || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), m = h === "image-to-video";
  let g = i.filter(($) => !c.has($.modelId) || $.modality !== u || $.category === "vision" || $.category === "llm" ? !1 : dn($.modelId) ? u === "video" && cn($.modelId) === h : h === "text-to-video" || h === "image-to-video");
  if (m) {
    const $ = g.filter((B) => B.supportsImageToVideo);
    $.length > 0 && (g = $);
  }
  if (g.length === 0)
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${u === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const I = g.flatMap(($) => {
    const B = vc($.modelId, { ...t, catalogEntry: $ });
    return B === null ? [] : [{ entry: $, cost: B }];
  }), C = I.length < g.length, A = C ? "报价未知的 fal 模型已跳过。" : "", b = t.remainingBudgetUsd ?? 1 / 0, T = I.filter(({ cost: $ }) => $ <= b + 1e-12);
  if (T.length === 0) {
    const $ = I.length > 0 ? `当前剩余额度（$${b.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return Fe.parse({
      shotId: t.shotId,
      shotSemanticClass: o,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...C ? { pricingUnknown: C } : {},
      rationaleZh: `${$}${A}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const v = `${t.shotTitle} ${t.prompt}`, x = Bm(
    o,
    v,
    t.preferredStrengthTags
  ), R = T.sort(($, B) => {
    const z = s.has($.entry.modelId) ? 12 : 0, ce = s.has(B.entry.modelId) ? 12 : 0, te = oo(B.entry, x, m, B.cost) + ce - (oo($.entry, x, m, $.cost) + z);
    return te !== 0 ? te : $.entry.modelId.localeCompare(B.entry.modelId);
  }), O = t.dispatchMode ?? n.defaultDispatchMode, N = Math.min(3, Math.max(1, n.maxConcurrentCompareModels)), M = O === "multi_model" ? N : 1, S = [];
  let F = 0;
  for (const { entry: $, cost: B } of R) {
    if (S.length >= M) break;
    F + B > b + 1e-12 || (S.push($), F += B);
  }
  const L = Number(F.toFixed(6)), U = S.length >= 2 ? "fal_multi_model_compare" : "fal_single", w = S.map(($) => $.displayName).join("、");
  return Fe.parse({
    shotId: t.shotId,
    shotSemanticClass: o,
    chosenChannel: U,
    selectedModelIds: S.map(($) => $.modelId),
    estimatedCostUsd: L,
    ...C ? { pricingUnknown: C } : {},
    rationaleZh: (U === "fal_multi_model_compare" ? `识别为「${Ht(o)}」，从用户已勾选模型池中并发选择 ${S.length} 路模型对比（${w}），合计预估 $${L.toFixed(2)}。` : `识别为「${Ht(o)}」，从用户已勾选模型池中按需选用「${w}」，预估 $${L.toFixed(2)}。`) + A
  });
}
const Zm = 65536;
f({
  text: a().min(1).max(Zm)
}).strict();
f({
  ok: k(),
  error: a().optional()
}).strict();
const Vm = y([
  "user",
  "virtual_group",
  "side_chat",
  "group_member_mirror"
]), Gm = y([
  "user",
  "assistant",
  "bot",
  "system"
]), Hm = f({
  seq: p().int().min(0),
  entryId: a().min(1),
  source: Vm,
  senderId: a().min(1),
  senderName: a().min(1),
  role: Gm,
  content: a(),
  createdAtIso: a().min(1),
  rootUserMessageId: a().min(1).optional(),
  hopIndex: p().int().min(0).optional(),
  fingerprint: a().min(1),
  roomMessageId: a().min(1).optional(),
  orcaChatId: a().min(1).optional()
}).strict();
f({
  schemaVersion: E(1).default(1),
  projectId: a().min(1),
  nextSeq: p().int().min(0),
  entries: _(Hm),
  memberCursors: V(a().min(1), p().int().min(0)).default({}),
  updatedAtIso: a().min(1).optional()
}).strict();
f({
  botId: a().min(1),
  displayName: a().min(1),
  displayNameZh: a().min(1).optional(),
  alias: a().min(1).optional(),
  mentionHandle: a().min(1).optional(),
  role: a().min(1).optional(),
  paused: k().default(!1),
  isDefaultLead: k().optional()
}).strict();
const jm = f({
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
  queuedTargets: _(a().min(1)),
  activeRelays: _(jm),
  cancelled: k(),
  stoppedReason: a().min(1).optional(),
  updatedAtIso: a().min(1)
}).strict();
const Km = /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi;
Object.freeze([
  ...fi.map(
    (e) => new RegExp(
      e.source,
      e.flags.includes("g") ? e.flags : `${e.flags}g`
    )
  ),
  Km
]);
const zm = 85, Fi = [
  "D1_composition",
  "D2_color_lut",
  "D3_kinetic_type",
  "D4_rhythm_av",
  "D5_hook_arc",
  "D6_visual_purity"
], qm = y(Fi), Wm = Object.freeze({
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
}), Ym = f({
  meanYavg: p().finite().min(0).max(255),
  clipHighRatio: p().finite().min(0).max(1),
  maxSceneLumaJump: p().finite().min(0).max(255)
}).strict(), Xm = f({
  integratedLufs: p().finite(),
  truePeakDbtp: p().finite(),
  meanBeatOffsetFrames: p().finite().min(0),
  midFilmSilenceGapCount: p().int().min(0).default(0),
  maxMidFilmSilenceGapSec: p().finite().min(0).default(0)
}).strict(), Ui = f({
  blackFrameRatio: p().finite().min(0).max(1),
  colorbarOrSyntheticDetected: k(),
  overlayCollisionCount: p().int().min(0),
  rawPromptLeakDetected: k(),
  missingClipDetected: k().default(!1),
  testsrc2Detected: k().default(!1),
  primitiveCgDetected: k().default(!1),
  faceOrAnatomyArtifactDetected: k().default(!1),
  aiSlopMgDetected: k().default(!1),
  lumaStats: Ym,
  audioStats: Xm
}).strict(), We = f({
  maxPoints: p().finite().positive(),
  floorPoints: p().finite().nonnegative(),
  earnedPoints: p().finite().min(0),
  passedFloor: k(),
  notesZh: a().min(1).optional()
}).strict().refine(
  (e) => e.floorPoints <= e.maxPoints && e.earnedPoints <= e.maxPoints,
  {
    message: "Dimension floorPoints and earnedPoints must not exceed maxPoints"
  }
), Qm = f({
  D1_composition: We,
  D2_color_lut: We,
  D3_kinetic_type: We,
  D4_rhythm_av: We,
  D5_hook_arc: We,
  D6_visual_purity: We
}).strict(), Jm = y(["S", "A", "B", "REJECT"]), eu = ge([
  E(0),
  E(1),
  E(2)
]), tu = f({
  clipId: a().min(1),
  timecodeRange: a().min(1),
  ownerRoleKey: a().min(1),
  dimensionKey: qm.optional(),
  issueZh: a().min(1),
  exactFixPrescriptionZh: a().min(1)
}).strict(), nf = f({
  round: eu,
  totalScore: p().finite().min(0).max(100),
  gradeTier: Jm,
  purityHardGatePassed: k(),
  passedReleaseGate: k(),
  purityViolationReasonsZh: _(a().min(1)).default([]),
  dimensions: Qm,
  telemetry: Ui,
  surgicalCritiques: _(tu),
  summaryZh: a().min(1).optional()
}).strict().superRefine((e, t) => {
  let n = 0, o = !0;
  for (const d of Fi) {
    const l = Wm[d], u = e.dimensions[d];
    u.maxPoints !== l.maxPoints && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "maxPoints"],
      message: `Dimension ${d} maxPoints must equal canonical spec (${l.maxPoints})`
    }), u.floorPoints !== l.floorPoints && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "floorPoints"],
      message: `Dimension ${d} floorPoints must equal canonical spec (${l.floorPoints})`
    }), u.earnedPoints > l.maxPoints && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "earnedPoints"],
      message: `Dimension ${d} earnedPoints (${u.earnedPoints}) exceeds maxPoints (${l.maxPoints})`
    });
    const h = u.earnedPoints >= l.floorPoints;
    u.passedFloor !== h && t.addIssue({
      code: H.custom,
      path: ["dimensions", d, "passedFloor"],
      message: `Dimension ${d} passedFloor must match earnedPoints >= ${l.floorPoints}`
    }), h || (o = !1), n += u.earnedPoints;
  }
  const r = Math.round(n * 100) / 100;
  Math.abs(e.totalScore - r) > 0.01 && t.addIssue({
    code: H.custom,
    path: ["totalScore"],
    message: `totalScore (${e.totalScore}) does not match dimension sum (${r})`
  });
  const s = au(e.telemetry);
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
  const c = s.passed && e.purityHardGatePassed && e.totalScore >= zm && o;
  e.passedReleaseGate !== c && t.addIssue({
    code: H.custom,
    path: ["passedReleaseGate"],
    message: `passedReleaseGate (${String(e.passedReleaseGate)}) violates purity/score/floor invariants`
  });
  let i;
  !s.passed || e.totalScore < 75 ? i = "REJECT" : o ? e.totalScore >= 90 ? i = "S" : e.totalScore >= 85 ? i = "A" : i = "B" : i = "B", e.gradeTier !== i && t.addIssue({
    code: H.custom,
    path: ["gradeTier"],
    message: `gradeTier ("${e.gradeTier}") does not match expected tier ("${i}")`
  });
});
function au(e) {
  const t = Ui.parse(e), n = [], o = [];
  return t.testsrc2Detected && (n.push("TESTSRC2_DETECTED"), o.push("检测到测试信号画面（testsrc2），严禁作为成片交付。")), t.colorbarOrSyntheticDetected && (n.push("COLORBAR_OR_SYNTHETIC_DETECTED"), o.push("检测到彩条或占位合成图（colorbar/synthetic），必须替换为真实媒体镜头。")), t.missingClipDetected && (n.push("MISSING_CLIP_DETECTED"), o.push("存在未绑定实拍或生成素材的缺失镜头（missing）。")), t.blackFrameRatio > 0 && (n.push("BLACK_FRAME_DETECTED"), o.push(
    `检测到黑帧占比 ${(t.blackFrameRatio * 100).toFixed(2)}% > 0%，必须裁剪或补帧。`
  )), t.overlayCollisionCount > 0 && (n.push("OVERLAY_COLLISION_DETECTED"), o.push(
    `检测到 ${t.overlayCollisionCount} 处字幕/标题/标签安全区重叠碰撞。`
  )), t.rawPromptLeakDetected && (n.push("RAW_PROMPT_LEAK_DETECTED"), o.push("检测到原始提示词文本泄漏到成片画面或字幕层。")), t.primitiveCgDetected && (n.push("PRIMITIVE_TOY_CG_VETO"), o.push(
    "检测到基础几何体或黑底线框拼装英雄主体（Primitive Toy-CG），必须替换为 AI 实拍/生成素材或 Studio PBR .glb 模型。"
  )), t.faceOrAnatomyArtifactDetected && (n.push("FACE_OR_ANATOMY_ARTIFACT_VETO"), o.push(
    "检测到远景小人脸或人体解剖畸变伪影（Small-Face/Anatomy Artifact），必须改用深色反光玻璃、全遮光头盔、剪影或独立大特写镜头。"
  )), t.aiSlopMgDetected && (n.push("AI_SLOP_MG_VETO"), o.push(
    "检测到 AI 味动效/字卡（紫青霓虹渐变、厚黑毛玻璃发光卡片、果冻回弹或表情符号堆砌），必须改用瑞士网格无框暖白 #F4F2EE + 1px 发丝线 + Alpha=0 电影感排版。"
  )), t.audioStats.midFilmSilenceGapCount > 0 && (n.push("AUDIO_MIDFILM_SILENCE_GAP"), o.push(
    `检测到 ${t.audioStats.midFilmSilenceGapCount} 处片中异常静音断层（最长 ${t.audioStats.maxMidFilmSilenceGapSec.toFixed(2)}s），严禁无声 3D/AI 片段直接打断主音轨。`
  )), {
    passed: n.length === 0,
    violationCodes: n,
    reasonsZh: o
  };
}
const of = 5, nu = y(["ADOPTED", "ROLLED_BACK"]), ou = f({
  ruleId: a().min(1),
  createdAtIso: a().min(1),
  scopeTag: a().min(1),
  problemClass: a().min(1),
  hypothesisZh: a().min(1),
  actionableDirectiveZh: a().trim().min(1).max(140),
  beforeScore: p().finite().min(0).max(100),
  afterScore: p().finite().min(0).max(100),
  rollbackSnapshotHash: a().min(1),
  status: nu
}).strict();
f({
  schemaVersion: E(1),
  updatedAtIso: a().min(1),
  snapshotHash: a().min(1),
  rules: _(ou)
}).strict();
export {
  wi as $,
  go as A,
  em as ALLOWED_MUTATE_BOT_TOOLS,
  Nn as ASSET_KIND_SUBDIR_MAP,
  Zl as AgentModelOptionSchema,
  tm as AllowedMutateBotToolSchema,
  ld as AssetInjectionSummarySchema,
  So as AssetReferenceKindSchema,
  qa as AssetReferenceSchema,
  fe as B,
  hi as BROADCAST_MENTION_ALIASES,
  ln as BUILTIN_DIRECTOR_SKILL_IDS,
  Cc as BuiltinDirectorSkillIdSchema,
  Iu as C,
  Ql as ClientRoleSpecSchema,
  As as ClipSchema,
  Cp as CreateClientHostedTeamInputSchema,
  Ap as CreateClientHostedTeamResultSchema,
  Jl as CreatedClientRoleRecordSchema,
  Za as D,
  sm as DEFAULT_BUILTIN_OVS_SKILLS,
  Nu as DEFAULT_UNKNOWN_PRICING_CEILING_USD,
  da as DIRECTOR_SKILLS_CATALOG,
  Re as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Ec as DirectorSkillCatalogEntrySchema,
  Tc as DirectorSkillUpstreamSourceSchema,
  fu as E,
  zl as EnsureSessionFailureSchema,
  Hl as EnsureSessionInputSchema,
  Sp as EnsureSessionResultSchema,
  Kl as EnsureSessionSuccessSchema,
  nn as F,
  za as FramingAnchorSchema,
  gu as G,
  hc as H,
  yp as HostSkillDescriptorSchema,
  uo as I,
  mn as ImportLocalMediaActionSchema,
  Bl as InstalledAgentEngineSchema,
  Io as J,
  Su as K,
  Ac as KNOWN_SELECTABLE_SKILL_IDS,
  Bn as KnownSelectableSkillIdSchema,
  Ld as L,
  Tp as LocalRoleSoulStateSchema,
  Qi as M,
  us as MATH_EXPLAINER_TEMPLATES,
  rs as MATH_EXPLAINER_TEMPLATE_IDS,
  cu as ManimConnectorProbeResultSchema,
  cs as MathExplainerEdgeSchema,
  ds as MathExplainerNodeSchema,
  Qe as MathExplainerSceneSchema,
  io as MathExplainerTemplateIdSchema,
  Vl as MemberSessionStateSchema,
  Gl as MemberSessionSummarySchema,
  xp as MutateBotToolsInputSchema,
  Np as MutateBotToolsResultSchema,
  Va as N,
  Pe as O,
  Hc as OVS_CINEMA_QUALITY_INVARIANT_ZH,
  Uu as OVS_UNIVERSAL_PROVIDER_TOOL_DEFINITIONS,
  ha as OVS_UNIVERSAL_PROVIDER_TOOL_NAMES,
  Ul as OrchestrationHostEnvironmentSchema,
  $a as OvsChatActionSchema,
  Pt as P,
  cd as PlaceOnTrackInputSchema,
  De as ProjectDocumentSchema,
  kn as ProjectSettingsSchema,
  id as ProviderAssetKindSchema,
  nd as ProviderAuthStatusSchema,
  Mu as ProviderAuthVerifyResultSchema,
  ei as ProviderBalanceSnapshotSchema,
  dc as ProviderBalanceStatusSchema,
  Ln as ProviderInvokeOutputAssetSchema,
  od as ProviderModelDescriptorSchema,
  $u as ProviderModelSchemaResultSchema,
  Uo as ProviderModelSourceSchema,
  Ya as Q,
  ee as R,
  Op as RED_LINES_ANY_LEVEL_GLOBAL_RE,
  om as RED_LINES_ANY_LEVEL_RE,
  Mt as ReasoningEffortLevelSchema,
  jl as RecoverableActionKindSchema,
  Ai as RecoverableActionSchema,
  dd as RegisterAsAssetInputSchema,
  vp as RenameSessionResultSchema,
  Xl as ResolveRuntimeApprovalInputSchema,
  kp as ResolveRuntimeApprovalResultSchema,
  Cs as S,
  ta as SafeAssetIdSchema,
  rd as SafeAssetIdsSchema,
  Ep as SaveLocalRoleSoulInputSchema,
  Rp as SaveLocalRoleSoulResultSchema,
  sd as SchemaValidationIssueSchema,
  Ti as SendTurnDeliveryModeSchema,
  Yl as SendTurnFailureSchema,
  ql as SendTurnInputSchema,
  bp as SendTurnResultSchema,
  Wl as SendTurnSuccessSchema,
  ys as T,
  Ri as TimelineSequenceSchema,
  Tm as U,
  Zo as UniversalApprovalRequestSchema,
  en as UniversalAssetModalitySchema,
  Bo as UniversalProviderBudgetSnapshotSchema,
  Lu as UniversalProviderInvokeRequestSchema,
  Fu as UniversalProviderInvokeResponseSchema,
  wu as UniversalProviderSearchQuerySchema,
  Du as UniversalProviderSearchResultSchema,
  ja as V,
  _u as W,
  Is as X,
  uu as Y,
  Ud as Z,
  Ze as _,
  de as a,
  Nd as a$,
  Qp as a0,
  Ke as a1,
  Oi as a2,
  Jp as a3,
  Ma as a4,
  Fi as a5,
  Wm as a6,
  xt as a7,
  Xt as a8,
  Kn as a9,
  zp as aA,
  Vu as aB,
  lc as aC,
  sa as aD,
  $e as aE,
  wl as aF,
  pe as aG,
  ji as aH,
  Ha as aI,
  Rn as aJ,
  np as aK,
  Fp as aL,
  gr as aM,
  Ir as aN,
  Wa as aO,
  Ru as aP,
  Vs as aQ,
  Gs as aR,
  Xs as aS,
  Js as aT,
  Di as aU,
  ef as aV,
  tf as aW,
  ut as aX,
  on as aY,
  af as aZ,
  ia as a_,
  op as aa,
  pt as ab,
  ap as ac,
  Qu as ad,
  xn as ae,
  Cn as af,
  hu as ag,
  kc as ah,
  yc as ai,
  nf as aj,
  pn as ak,
  of as al,
  Tu as am,
  Eu as an,
  Id as ao,
  q as ap,
  bo as aq,
  vu as ar,
  yu as as,
  oi as at,
  cn as au,
  gc as av,
  Hu as aw,
  ra as ax,
  Sc as ay,
  qp as az,
  _t as b,
  Bu as b0,
  Zu as b1,
  Td as b2,
  Wp as b3,
  km as b4,
  Yp as b5,
  Xp as b6,
  me as b7,
  ol as b8,
  Sl as b9,
  du as bA,
  lp as bB,
  mi as bC,
  ca as bD,
  jn as bE,
  Se as bF,
  mp as bG,
  mt as bH,
  tp as bI,
  ru as bJ,
  xu as bK,
  pu as bL,
  yi as bM,
  rp as ba,
  cl as bb,
  ip as bc,
  Yu as bd,
  Ip as be,
  hp as bf,
  up as bg,
  _p as bh,
  gp as bi,
  pp as bj,
  fp as bk,
  ku as bl,
  Ju as bm,
  cp as bn,
  wa as bo,
  be as bp,
  co as bq,
  sl as br,
  su as bs,
  ar as bt,
  Hi as bu,
  Mp as buildOvsContextHeader,
  Ou as buildUniversalProviderBudgetSnapshot,
  li as bv,
  bu as bw,
  ep as bx,
  Ji as by,
  Xu as bz,
  na as c,
  Pu as computeFitsRemainingBudget,
  vt as containsPlaintextApiCredential,
  jp as createBlankStudioProject,
  Kp as createInitialProject,
  P as createRationalTime,
  Lp as createStandaloneProvider,
  Z as createTimeRange,
  Up as createTimelineInProject,
  as as d,
  Gp as deleteTimelineInProject,
  ss as detectMathExplainerInjection,
  Bp as duplicateTimelineInProject,
  es as e,
  qu as extractFallbackLocalMediaActionsFromReply,
  ll as extractRawMentionHandles,
  st as f,
  Ea as findForbiddenPrototypeKey,
  Wu as formatOvsChatContext,
  Ms as g,
  ma as getActiveTimelineId,
  Cu as getAssetSubdirForKind,
  ju as getDirectorSkillById,
  Ku as getDirectorSkillsForRole,
  lu as getMathExplainerTemplate,
  Ei as getProjectTimelines,
  Ic as h,
  Pp as hasRedLinesHeading,
  $p as hasUnclosedCodeFence,
  Gu as i,
  Hp as importTimelinesIntoProject,
  xc as isBuiltinDirectorSkillId,
  Ca as isGroupProxySessionId,
  Sn as isStrictCliIdentifier,
  ho as j,
  Ka as k,
  vo as l,
  fa as m,
  zu as matchExplicitDirectorSkillIdInText,
  wd as n,
  gs as o,
  dp as orcaHistoryFingerprint,
  mu as p,
  _l as parseOrcaCreatorTurn,
  Fc as parseOvsActionsFromReply,
  Dd as q,
  Au as r,
  Dp as reconstructRoleSoulMarkdown,
  Vp as renameTimelineInProject,
  sp as routeRoomMessage,
  Ne as s,
  wp as splitRoleSoulSections,
  nt as stripOrcaSessionPrefix,
  Zp as switchTimelineInProject,
  ua as syncActiveTimelineSnapshot,
  Kt as t,
  Et as u,
  Em as v,
  ve as w,
  Ga as x,
  Es as y,
  fo as z
};
