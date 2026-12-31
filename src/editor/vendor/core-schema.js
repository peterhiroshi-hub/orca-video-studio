/* Bundled offline from IcestoneTech/video-studio-core@dbb6451a1917b8a95235d883d67fcd4cd4a276af (@ovs/workbench-ui) */
import { s as n, e as A, o as g, n as h, b as y, a as k, c as rr, Z as j, r as q, u as fe, d as Ee, l as M, t as dr, f as De } from "./zod-vendor.js";
const Ao = n().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), cr = [
  "hero_kinetic_3d_bloom",
  "product_showcase_orbit_dof",
  "glitch_tech_bumper_grain",
  "metric_wall_vignette"
], lr = A(cr), mr = g({
  enabled: y().default(!1),
  intensity: h().finite().min(0).max(5).default(1.2),
  luminanceThreshold: h().finite().min(0).max(1).default(0.35),
  radius: h().finite().min(0).max(2).default(0.65)
}).strict(), ur = g({
  enabled: y().default(!1),
  intensity: h().finite().min(0).max(1).default(0.35),
  delayMinSec: h().finite().min(0).max(10).default(0.4),
  delayMaxSec: h().finite().min(0).max(10).default(1.2)
}).strict(), pr = g({
  enabled: y().default(!1),
  opacity: h().finite().min(0).max(1).default(0.18),
  premultiply: y().default(!0)
}).strict(), fr = g({
  enabled: y().default(!1),
  focusDistance: h().finite().min(0).max(1).default(0.02),
  focalLength: h().finite().min(1e-3).max(1).default(0.045),
  bokehScale: h().finite().min(0).max(12).default(2.4)
}).strict(), hr = g({
  enabled: y().default(!1),
  offset: h().finite().min(0).max(1).default(0.32),
  darkness: h().finite().min(0).max(1).default(0.55)
}).strict(), gr = g({
  enabled: y().default(!1),
  density: h().finite().min(0).max(1).default(0.92),
  decay: h().finite().min(0).max(1).default(0.9),
  weight: h().finite().min(0).max(1).default(0.38),
  exposure: h().finite().min(0).max(2).default(0.55)
}).strict(), Bo = g({
  bloom: mr.default({}),
  glitch: ur.default({}),
  noise: pr.default({}),
  depthOfField: fr.default({}),
  vignette: hr.default({}),
  godRays: gr.default({})
}).strict(), Kp = Object.freeze(
  Bo.parse({})
);
function zp(e) {
  return Bo.parse(e ?? {});
}
const Ir = g({
  presetId: lr,
  headline: n().trim().min(1).max(120).default("ORCA STUDIO 3D"),
  subtitle: n().trim().max(160).default("REALTIME MOTION ENGINE"),
  accentColor: Ao.default("#38BDF8"),
  cameraOrbitDeg: h().finite().min(-180).max(180).default(24),
  fov: h().finite().min(20).max(110).default(45),
  fontScale: h().finite().min(0.4).max(3).default(1),
  postprocessing: Bo.default({}),
  durationSec: h().finite().min(0.5).max(30).default(3)
}).strict(), _r = [
  "beat_explainer_sequence",
  "animated_kpi_chart",
  "workflow_step_flow",
  "code_terminal_reveal"
], Sr = A(
  _r
), vr = g({
  label: n().trim().min(1).max(24),
  value: h().finite().min(0).max(1e6)
}).strict(), br = g({
  title: n().trim().min(1).max(120).default("PROGRAMMATIC MOTION"),
  subtitle: n().trim().max(160).default("MOTION CANVAS ENGINE"),
  accentColor: Ao.default("#38BDF8"),
  secondaryColor: Ao.default("#A78BFA"),
  textColor: Ao.default("#F8FAFC"),
  bpm: h().finite().min(40).max(240).default(120),
  beatTimesSec: k(h().finite().min(0).max(60)).max(64).default([0, 0.5, 1, 1.5, 2, 2.5]),
  steps: k(n().trim().min(1).max(48)).min(1).max(6).default(["脚本拆解", "分镜生成", "音画卡点", "成片导出"]),
  series: k(vr).min(1).max(8).default([
    { label: "Q1", value: 42 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 84 },
    { label: "Q4", value: 98 }
  ]),
  codeLines: k(n().max(96)).min(1).max(8).default([
    "$ ovs render --preset studio-4k",
    "✔ beat-sync locked @ 120 BPM",
    "✔ straight-alpha motion ready",
    "✔ export complete (0.00 USD)"
  ]),
  chartStyle: A(["bar", "line"]).default("bar"),
  durationSec: h().finite().min(0.5).max(30).default(3),
  transparentBg: y().default(!0)
}).strict(), qp = g({
  templateId: Sr,
  params: br.default({})
}).strict(), kr = n().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex color like #38BDF8"), yr = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
function Po(e, t = "$", o = /* @__PURE__ */ new Set()) {
  if (e === null || typeof e != "object" || o.has(e))
    return null;
  if (o.add(e), Array.isArray(e)) {
    for (let a = 0; a < e.length; a++) {
      const r = Po(e[a], `${t}[${a}]`, o);
      if (r) return r;
    }
    return null;
  }
  for (const a of Object.getOwnPropertyNames(e)) {
    if (yr.has(a))
      return `${t}.${a}`;
    const r = e[a], s = Po(r, `${t}.${a}`, o);
    if (s) return s;
  }
  return null;
}
const Cr = Object.freeze([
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
function Ar(e) {
  for (const t of Cr)
    if (t.pattern.test(e))
      return t.reason;
  return null;
}
function yt(e, t) {
  return n().trim().min(e).max(t).superRefine((o, a) => {
    const r = Ar(o);
    r && a.addIssue({
      code: j.custom,
      message: `Rejected unsafe math/explainer text: ${r}`
    });
  });
}
const gn = n().trim().min(1).max(32).regex(
  /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/,
  "Node ID must contain only ASCII letters, digits, dots, underscores, or hyphens"
), Tr = [
  "formula_derivation",
  "vector_coordinate_transform",
  "architecture_data_flow",
  "algorithm_matrix_steps"
], li = A(Tr), Er = g({
  id: gn,
  label: yt(1, 48),
  layer: h().int().min(0).max(5).optional()
}).strict(), Rr = g({
  from: gn,
  to: gn,
  label: yt(0, 32).optional()
}).strict(), xr = k(h().finite().min(-1e6).max(1e6)).min(1).max(6), Mr = g({
  templateId: li,
  title: yt(1, 120).default("公式与架构推导"),
  subtitle: yt(0, 160).default(
    "DETERMINISTIC MATH & ARCHITECTURE EXPLAINER"
  ),
  equations: k(yt(1, 120)).min(1).max(8).default([
    "f(x) = x^2 + 2x + 1",
    "f(x) = (x + 1)^2",
    "f'(x) = 2(x + 1)"
  ]),
  steps: k(yt(1, 80)).min(1).max(8).default(["展开多项式", "配方法化简", "求导得斜率"]),
  nodes: k(Er).max(12).default([
    { id: "ingest", label: "素材接入", layer: 0 },
    { id: "router", label: "渐进路由", layer: 1 },
    { id: "engine", label: "动效渲染", layer: 2 },
    { id: "export", label: "成片合成", layer: 3 }
  ]),
  edges: k(Rr).max(16).default([
    { from: "ingest", to: "router", label: "JSON" },
    { from: "router", to: "engine", label: "RGBA" },
    { from: "engine", to: "export", label: "FFmpeg" }
  ]),
  matrixValues: k(xr).min(1).max(6).default([
    [2, 1],
    [0, 1.5]
  ]),
  accentColor: kr.default("#38BDF8"),
  durationSec: h().finite().min(0.5).max(30).default(4),
  preferManim: y().optional()
}).strict(), Ct = rr().superRefine((e, t) => {
  const o = Po(e);
  o && t.addIssue({
    code: j.custom,
    message: `Forbidden prototype pollution key at ${o}`
  });
}).pipe(Mr), Wp = g({
  available: y(),
  healthy: y(),
  version: n().max(120).nullable(),
  binaryPath: n().max(512).nullable(),
  reason: n().max(400),
  checkedAt: n().min(1).max(64)
}).strict();
function po(e) {
  return Object.freeze(Ct.parse(e));
}
const Nr = Object.freeze([
  Object.freeze({
    id: "formula_derivation",
    title: "公式分步推导",
    titleEn: "Formula Derivation",
    description: "分步展开代数/微积分推导公式与高亮注解卡片",
    descriptionEn: "Staged symbolic formula derivation with animated step callouts and progress rail.",
    defaultScene: po({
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
    sceneSchema: Ct
  }),
  Object.freeze({
    id: "vector_coordinate_transform",
    title: "向量与坐标变换",
    titleEn: "Vector Coordinate Transform",
    description: "二维基向量随线性变换矩阵平滑变形与坐标网格演示",
    descriptionEn: "Animated 2D basis vector and coordinate grid linear transformation.",
    defaultScene: po({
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
    sceneSchema: Ct
  }),
  Object.freeze({
    id: "architecture_data_flow",
    title: "系统架构数据流",
    titleEn: "Architecture Data Flow",
    description: "多节点拓扑与实时脉冲数据流演示，适合技术解说与产品发布",
    descriptionEn: "Multi-node system architecture diagram with animated directional data packets.",
    defaultScene: po({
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
    sceneSchema: Ct
  }),
  Object.freeze({
    id: "algorithm_matrix_steps",
    title: "算法矩阵步进",
    titleEn: "Algorithm Matrix Steps",
    description: "逐行逐列扫描高亮矩阵元素与算法复杂度步骤演进",
    descriptionEn: "Step-by-step algorithm matrix cell sweep with synchronized stage indicators.",
    defaultScene: po({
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
    sceneSchema: Ct
  })
]), Or = new Map(
  Nr.map((e) => [e.id, e])
);
function Yp(e) {
  const t = li.parse(e), o = Or.get(t);
  if (!o)
    throw new Error(`Unknown math explainer template: ${String(e)}`);
  return o;
}
const wt = 1e-6, oo = Number.MAX_SAFE_INTEGER, re = g({
  value: h().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: h().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(wt, {
    message: `RationalTime.rate must be >= ${wt}`
  }).max(oo, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), Re = g({
  startTime: re,
  duration: re.refine((e) => e.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), Pr = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function Dt(e) {
  return e < 0n ? -e : e;
}
function mi(e, t) {
  let o = Dt(e), a = Dt(t);
  for (; a !== 0n; ) {
    const r = o % a;
    o = a, a = r;
  }
  return o === 0n ? 1n : o;
}
function $r(e, t) {
  return e === 0n || t === 0n ? 0n : Dt(e / mi(e, t) * t);
}
function Lt(e, t) {
  if (t === 0n)
    throw new RangeError("Denominator cannot be zero");
  const o = t < 0n ? -1n : 1n, a = e * o, r = Dt(t), s = mi(a, r);
  return { num: a / s, den: r / s };
}
function Ae(e) {
  if (!Number.isFinite(e) || e < wt || e > oo)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${wt}, ${oo}]): ${String(e)}`
    );
  if (Number.isSafeInteger(e))
    return { num: BigInt(e), den: 1n };
  for (const l of Pr)
    if (Math.abs(e - l.approx) < 1e-6)
      return Lt(l.num, l.den);
  const t = e.toString().toLowerCase(), [o = "0", a = "0"] = t.split("e"), r = Number.parseInt(a, 10);
  if (!Number.isFinite(r) || Math.abs(r) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(e)}`);
  const [s = "0", c = ""] = o.split("."), i = BigInt(s + c);
  if (i <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(e)}`);
  const d = r - c.length;
  return d >= 0 ? { num: i * 10n ** BigInt(d), den: 1n } : Lt(i, 10n ** BigInt(-d));
}
function At(e, t) {
  const o = Number(e);
  if (!Number.isSafeInteger(o))
    throw new RangeError(`${t} exceeded JS safe integer bounds: ${e.toString()}`);
  return o;
}
function Ge(e) {
  re.parse(e);
  const t = Ae(e.rate);
  return Lt(BigInt(e.value) * t.den, t.num);
}
function w(e, t) {
  return re.parse({ value: e, rate: t });
}
function V(e, t) {
  return Re.parse({ startTime: e, duration: t });
}
function Mn(e, t, o) {
  if (t <= 0n)
    throw new RangeError("Denominator must be positive");
  const a = e / t, r = e % t;
  if (r === 0n)
    return a;
  if (o === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${e.toString()} / ${t.toString()}`
    );
  return o === "floor" ? e < 0n ? a - 1n : a : o === "ceil" ? e > 0n ? a + 1n : a : Dt(r) * 2n >= t ? e >= 0n ? a + 1n : a - 1n : a;
}
function He(e, t, o = "nearest") {
  re.parse(e);
  const a = Ae(t), r = Ae(e.rate);
  if (r.num === a.num && r.den === a.den)
    return { value: e.value, rate: t };
  const s = BigInt(e.value) * a.num * r.den, c = a.den * r.num, i = Mn(s, c, o);
  return {
    value: At(i, "rescaleRationalTime"),
    rate: t
  };
}
function wr(e, t) {
  const o = Ge(e), a = Ge(t), r = o.num * a.den, s = a.num * o.den;
  return r < s ? -1 : r > s ? 1 : 0;
}
function ui(e, t, o, a) {
  re.parse(e), re.parse(t);
  const r = Ae(e.rate), s = Ae(t.rate);
  if (r.num === s.num && r.den === s.den) {
    const u = BigInt(e.value) + o * BigInt(t.value), f = {
      value: At(u, "combineRationalTimes"),
      rate: e.rate
    };
    return a === void 0 ? f : He(f, a, "nearest");
  }
  const c = Ge(e), i = Ge(t), d = Lt(
    c.num * i.den + o * i.num * c.den,
    c.den * i.den
  );
  if (a !== void 0) {
    const u = Ae(a), f = d.num * u.num, I = d.den * u.den, b = Mn(f, I, "nearest");
    return {
      value: At(b, "combineRationalTimes(targetRate)"),
      rate: a
    };
  }
  const l = $r(r.num, s.num), m = Number(l);
  if (r.den === 1n && s.den === 1n && Number.isSafeInteger(m) && d.num * l % d.den === 0n) {
    const u = d.num * l / d.den;
    return {
      value: At(u, "combineRationalTimes(commonRate)"),
      rate: m
    };
  }
  const p = Number(d.den);
  if (Number.isSafeInteger(p) && p > 0)
    return {
      value: At(d.num, "combineRationalTimes(exactDen)"),
      rate: p
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${d.den.toString()}`
  );
}
function ct(e, t, o) {
  return ui(e, t, 1n, o);
}
function Xp(e, t, o) {
  return ui(e, t, -1n, o);
}
function ye(e) {
  const t = Ge(e);
  return Number(t.num) / Number(t.den);
}
function je(e, t) {
  if (!Number.isFinite(e))
    throw new RangeError(`seconds must be finite, received: ${String(e)}`);
  const o = Ae(t), a = e === 0 ? { num: 0n, den: 1n } : (() => {
    const s = e < 0 ? -1n : 1n, i = Math.abs(e).toFixed(9).replace(/0+$/, ""), l = i.split(".")[1]?.length ?? 0, m = 10n ** BigInt(l), p = BigInt(i.replace(".", "")) * s;
    return Lt(p, m);
  })(), r = Mn(a.num * o.num, a.den * o.den, "nearest");
  return {
    value: At(r, "secondsToRationalTime"),
    rate: t
  };
}
function To(e) {
  return Re.parse(e), ct(e.startTime, e.duration);
}
function ba(e, t) {
  return Lt(e.num * t.den + t.num * e.den, e.den * t.den);
}
function ka(e, t) {
  const o = e.num * t.den, a = t.num * e.den;
  return o < a ? -1 : o > a ? 1 : 0;
}
function Uo(e, t) {
  if (Re.parse(e), Re.parse(t), e.duration.value === 0 || t.duration.value === 0)
    return !1;
  const o = Ge(e.startTime), a = ba(o, Ge(e.duration)), r = Ge(t.startTime), s = ba(r, Ge(t.duration));
  return ka(o, s) < 0 && ka(r, a) < 0;
}
function fo(e) {
  return e.toString().padStart(2, "0");
}
function Jp(e) {
  re.parse(e);
  const t = BigInt(Math.max(1, Math.round(e.rate))), o = e.value < 0, a = Dt(BigInt(e.value)), r = a % t, s = a / t, c = s % 60n, i = s / 60n, d = i % 60n, l = i / 60n;
  return `${o ? "-" : ""}${fo(l)}:${fo(d)}:${fo(c)}:${fo(r)}`;
}
const Dr = [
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
], pi = A(Dr), Lr = A([
  "linear",
  "easeIn",
  "easeOut",
  "easeInOut"
]), Fr = g({
  smoothness: h().finite().min(0).max(1).optional(),
  strength: h().finite().min(0).max(1).optional(),
  squaresX: h().int().min(2).max(64).optional(),
  squaresY: h().int().min(2).max(64).optional(),
  colorHex: n().regex(/^#[0-9a-fA-F]{6}$/, "colorHex must be a 6-digit hex color").optional()
}).strict(), ya = g({
  id: n().trim().min(1),
  presetId: pi,
  durationSec: h().finite().gt(0).max(30),
  durationFrames: h().int().positive().max(1800).optional(),
  easing: Lr.default("easeInOut"),
  params: Fr.optional()
}).strict(), Nn = Object.freeze([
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
]), Br = new Map(Nn.map((e) => [e.presetId, e]));
function Qp() {
  return Nn;
}
function ef(e) {
  return Br.get(e) ?? Nn[0];
}
const co = A([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), fi = A([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), Ur = A([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Zr = A([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), hi = g({
  uri: n().min(1),
  kind: A(["video", "audio", "image", "generated", "missing"]),
  availableRange: Re.optional(),
  mimeType: n().min(1).optional(),
  metadata: q(n(), fe()).optional()
}), Vr = g({
  id: n().min(1),
  clipId: n().min(1),
  batchId: n().min(1).optional(),
  variantId: n().min(1).optional(),
  providerId: co,
  label: n().min(1),
  status: Ur,
  mediaRef: hi,
  prompt: n().optional(),
  mode: n().optional(),
  timestampSec: h().finite().min(0).optional(),
  outputPath: n().min(1).optional(),
  createdAtIso: n().min(1).optional(),
  seed: h().int().optional(),
  score: h().min(0).max(1).optional(),
  createdAt: n().min(1)
}), gi = g({
  id: n().min(1).default("beat_0"),
  time: re,
  strength: h().finite().min(0).max(1),
  barIndex: h().int().nonnegative().default(0),
  beatIndex: h().int().nonnegative().default(0),
  isDownbeat: y(),
  bpmEstimate: h().finite().positive().optional()
}), Gr = g({
  id: n().min(1),
  range: Re,
  text: n().min(1),
  speaker: n().min(1).optional(),
  style: g({
    position: A(["bottom", "top", "center"]).default("bottom"),
    color: n().default("#FFFFFF"),
    fontSize: h().positive().default(24)
  }).optional()
}), Ii = g({
  id: n().min(1),
  name: n().min(1),
  kind: Zr,
  time: re,
  duration: re.optional(),
  color: n().optional(),
  note: n().optional(),
  beat: gi.optional()
}), Hr = g({
  id: n().min(1),
  name: n().min(1),
  sourceRange: Re,
  timelineStart: re,
  mediaRef: hi,
  activeTakeId: n().min(1).nullable().optional(),
  takes: k(Vr).default([]),
  nodeGraphId: n().min(1).nullable().optional(),
  markers: k(Ii).default([]),
  subtitleCues: k(Gr).default([]),
  beatMarkers: k(gi).default([]),
  transitionIn: ya.optional(),
  transitionOut: ya.optional(),
  motion3D: Ir.optional(),
  mathExplainer: Ct.optional(),
  postprocessing: Bo.optional(),
  enabled: y().default(!0),
  metadata: q(n(), fe()).optional()
}), On = g({
  id: n().min(1),
  name: n().min(1),
  kind: fi,
  clips: k(Hr).default([]),
  markers: k(Ii).default([]),
  muted: y().default(!1),
  hidden: y().optional(),
  enabled: y().optional(),
  solo: y().default(!1),
  locked: y().default(!1),
  volumeDb: h().finite().min(-120).max(24).optional(),
  metadata: q(n(), fe()).optional()
});
function In(e) {
  return e.hidden === !0 || e.enabled === !1 || e.metadata?.hidden === !0;
}
function _n(e) {
  return e.kind === "video" || e.kind === "take-candidates" ? !In(e) : !In(e) && !e.muted;
}
function Ca(e) {
  return !e.enabled || e.metadata?.transparentAlpha === !0 || e.metadata?.alphaHudOverlay && typeof e.metadata.alphaHudOverlay == "object" ? !1 : !(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function jr(e) {
  const t = typeof e.volumeDb == "number" ? e.volumeDb : typeof e.metadata?.volumeDb == "number" ? e.metadata.volumeDb : void 0;
  return t !== void 0 && Number.isFinite(t) ? t : void 0;
}
function Kr(e) {
  const t = e.filter(_n), o = t.filter((l) => l.kind === "video" && l.clips.some(Ca)), a = o.flatMap((l) => l.clips.filter(Ca)), r = t.filter((l) => l.kind === "audio"), s = r.some((l) => l.solo), c = s ? r.filter((l) => l.solo) : r, i = c.flatMap((l) => l.clips.filter((m) => m.enabled && (m.mediaRef.kind === "missing" || !/^ovs:\/\//i.test(m.mediaRef.uri)))), d = {};
  for (const l of [...o, ...c]) {
    const m = jr(l);
    if (m !== void 0) for (const p of l.clips) d[p.id] = m;
  }
  return { videoTracks: o, video: a, audio: i, all: [...a, ...i], anyAudioSolo: s, clipVolumeDb: d };
}
function tf(e, t, o) {
  const a = e.filter((i) => i.kind === "subtitle" && _n(i)), r = Kr(e).video.reduce((i, d) => Math.max(i, ct(d.timelineStart, d.sourceRange.duration, t).value), 0), s = r > 0 ? r : e.filter((i) => (i.kind === "audio" || i.kind === "subtitle") && _n(i)).reduce((i, d) => {
    for (const l of d.clips)
      if (l.enabled) {
        i = Math.max(i, ct(l.timelineStart, l.sourceRange.duration, t).value);
        for (const m of l.subtitleCues)
          m.text.trim() && m.range.duration.value > 0 && (i = Math.max(i, ct(m.range.startTime, m.range.duration, t).value));
      }
    return i;
  }, 0), c = a.some((i) => i.solo);
  return a.filter((i) => !i.muted && (!c || i.solo)).flatMap((i) => i.clips.filter((d) => d.enabled).flatMap((d) => d.subtitleCues.flatMap((l) => {
    const { startTime: m, duration: p } = l.range;
    if (!l.text.trim() || p.value <= 0) return [];
    const u = He(m, t).value, f = ct(m, p, t).value, I = Math.max(0, u), b = Math.min(s, f);
    return b > I ? [{ cue: l, start: I, end: b }] : [];
  })));
}
const zr = A([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), qr = A([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Wr = g({
  id: n().min(1),
  batchId: n().min(1),
  providerId: co,
  modelName: n().min(1),
  status: zr,
  seed: h().int().optional(),
  costEstimateUsd: h().nonnegative().optional(),
  latencyMs: h().nonnegative().optional(),
  assetUri: n().min(1).optional(),
  thumbnailUri: n().min(1).optional(),
  error: n().optional(),
  createdAt: n().min(1),
  completedAt: n().min(1).optional()
}), of = g({
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: A(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: h().positive(),
  fps: h().positive().default(24),
  seed: h().int().optional(),
  referenceImageUri: n().min(1).optional(),
  providerOptions: q(n(), fe()).optional()
}), Yr = g({
  id: n().min(1),
  projectId: n().min(1),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  prompt: n().min(1),
  negativePrompt: n().optional(),
  aspectRatio: A(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: h().positive(),
  providers: k(co).min(1),
  variants: k(Wr).default([]),
  status: qr,
  createdAt: n().min(1)
});
g({
  maxDurationSeconds: h().positive(),
  supportsImageToVideo: y(),
  supportsNegativePrompt: y(),
  supportsSeed: y(),
  maxConcurrentJobs: h().int().positive()
});
const W = h().int().nonnegative().refine((e) => Number.isSafeInteger(e) && e < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), nf = A([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), _i = A([
  "builtin_baseline",
  "external_enhanced"
]);
A([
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
const Xr = A([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), Jr = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Pn = g({
  id: n().min(1),
  displayName: n().min(1),
  tier: _i,
  connectorId: n().min(1),
  externalVoiceId: n().min(1),
  referenceSampleUri: n().min(1).optional(),
  language: n().regex(
    Jr,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: h().finite().min(0.5).max(2),
  emotion: Xr,
  pitchSemitones: h().finite().min(-6).max(6),
  locked: y()
}), Qr = g({
  enabled: y(),
  dialogueTrackIds: k(n().min(1)),
  bgmTrackIds: k(n().min(1)),
  attenuationDb: h().finite().max(0),
  attackMs: h().finite().nonnegative(),
  releaseMs: h().finite().nonnegative(),
  thresholdDb: h().finite().max(0)
}), Si = Ee([
  M(48e3),
  M(44100)
]), $n = g({
  sampleRateHz: Si,
  targetLufs: h().finite(),
  truePeakDbtp: h().finite().max(0),
  loudnessRangeLu: h().finite().positive(),
  ducking: Qr
});
g({
  integratedLufs: h().finite(),
  truePeakDbtp: h().finite(),
  loudnessRangeLu: h().finite().nonnegative(),
  withinTolerance: y()
});
const ed = A([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), af = g({
  word: n().min(1),
  startTime: re,
  endTime: re,
  confidence: h().finite().min(0).max(1)
}).superRefine((e, t) => {
  ye(e.endTime) < ye(e.startTime) && t.addIssue({
    code: j.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), td = g({
  tier: _i,
  connectorId: n().min(1),
  measuredDriftMs: h().finite().nonnegative().optional()
}), vi = g({
  id: n().min(1),
  kind: ed,
  videoTrackId: n().min(1),
  videoClipId: n().min(1),
  audioTrackId: n().min(1),
  audioClipId: n().min(1),
  videoTime: re,
  audioTime: re,
  toleranceMs: h().finite().positive().default(42),
  provenance: td.optional()
}), sf = g({
  videoDurationMs: h().finite().nonnegative(),
  audioDurationMs: h().finite().nonnegative(),
  driftMs: h().finite().nonnegative(),
  fps: h().finite().positive(),
  sampleRateHz: Si,
  maxAllowedDriftMs: h().finite().positive(),
  withinOneFrame: y(),
  measuredAt: n().min(1).optional()
}), Zo = A([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), od = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], nd = /^clip:[A-Za-z0-9._:-]+$/, ad = /^track:[VAST][1-9]\d*$/, lo = Ee([
  A(od),
  n().regex(
    ad,
    "Track target anchor must match /^track:[VAST][1-9]\\d*$/"
  ),
  n().regex(
    nd,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), id = A([
  "working",
  "waiting_approval",
  "idle"
]), sd = g({
  x: h().finite().min(0).max(1),
  y: h().finite().min(0).max(1)
}), rd = g({
  botId: n().min(1),
  role: Zo,
  displayNameZh: n().min(1),
  colorHex: n().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: id,
  targetAnchor: lo,
  relativeOffset: sd.optional(),
  actionBubbleZh: n().min(1),
  progressPct: h().finite().min(0).max(100).optional(),
  updatedAtIso: n().min(1),
  ttlMs: h().int().positive().default(8e3)
}), dd = g({
  id: n().min(1),
  botId: n().min(1),
  role: Zo,
  targetAnchor: lo,
  summaryZh: n().min(1),
  timestampIso: n().min(1),
  proposalId: n().min(1).optional()
}), lt = Object.freeze({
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
}), cd = A([
  "propose_only",
  "human_confirmed_apply"
]), ld = g({
  lutId: n().min(1).nullable().optional(),
  lutStrength: h().finite().min(0).max(1).optional(),
  exposure: h().finite().min(-2).max(2).optional(),
  contrast: h().finite().min(0.5).max(1.5).optional(),
  saturation: h().finite().min(0).max(2).optional(),
  temperature: h().finite().min(-1).max(1).optional(),
  tint: h().finite().min(-1).max(1).optional(),
  lift: h().finite().min(-0.5).max(0.5).optional(),
  gamma: h().finite().min(0.5).max(2).optional(),
  gain: h().finite().min(0.5).max(2).optional()
}), md = g({
  targetLufs: Ee([M(-14), M(-16)]).optional(),
  duckingEnabled: y().optional(),
  duckingAttenuationDb: h().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: h().finite().min(0.5).max(2).optional()
}), ud = A([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), pd = g({
  action: ud,
  trackId: n().min(1),
  clipId: n().min(1).optional(),
  payload: q(n(), fe())
}), Oe = g({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mode: cd,
  expectedRevision: W,
  gradeParams: ld.optional(),
  audioMixParams: md.optional(),
  timelineEdits: k(pd).optional(),
  summaryZh: n().min(1).optional(),
  targetAnchor: lo.optional()
}), fd = A([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), hd = A([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), gd = g({
  hostMode: hd,
  orcaRuntimeDetected: y(),
  connectedBotNames: k(n()),
  boundProjectPath: n().nullable(),
  liveSyncPhase: fd,
  lastSyncAtIso: n().min(1).optional(),
  errorMessage: n().optional()
}), rf = "orca plugin install peterhiroshi-hub/orca-video-studio", bi = A([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), df = g({
  status: bi,
  orcaAppInstalled: y(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: y(),
  pluginInstalled: y(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1)
}), Id = A([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), _d = g({
  status: Id,
  repoFullName: n().min(1).optional(),
  branch: n().min(1).optional(),
  lastCommitSha: n().min(1).optional(),
  lastCommitSummary: n().optional(),
  pendingChangeSummary: k(n()).optional(),
  openPrUrl: n().min(1).optional(),
  authGuidanceText: n().optional(),
  managedByBot: y(),
  lastSyncedAtIso: n().min(1).optional(),
  aheadCount: h().int().nonnegative().optional(),
  behindCount: h().int().nonnegative().optional(),
  diverged: y().optional(),
  remoteHeadSha: n().min(1).optional()
}), Sd = A([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr",
  "pull_remote",
  "sync_smart"
]), vd = A(["private", "public"]), bd = g({
  action: Sd,
  projectFilePath: n().min(1),
  repoFullName: n().min(1).optional(),
  visibility: vd.optional(),
  branchName: n().min(1).optional(),
  commitMessage: n().min(1).optional(),
  prTitle: n().min(1).optional(),
  prBody: n().optional(),
  includeExports: y().default(!0),
  conflictPreference: A(["prefer_local", "prefer_remote"]).optional(),
  keepConflictCopyTimeline: y().optional()
}).strict(), cf = [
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
], kd = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function lf(e) {
  const t = e.projectFilePath.trim(), o = e.userIntentZh.trim();
  if (!t || t.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!o)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const r = (e.roles && e.roles.length > 0 ? e.roles : kd).map((i, d) => {
    const l = lt[i];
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
const ki = A([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset",
  "3d_model",
  "3d",
  "audio"
]), Aa = {
  character: "assets/characters",
  product_sku: "assets/products",
  scene: "assets/scenes",
  "3d_model": "assets/3d",
  "3d": "assets/3d",
  audio: "assets/audio",
  brand_palette: "assets/palettes",
  lut_preset: "assets/luts"
};
function mf(e) {
  if (!Object.prototype.hasOwnProperty.call(Aa, e))
    throw new Error(`Unsupported asset reference kind: "${String(e)}"`);
  return Aa[e];
}
const wn = A([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), yd = /^[0-9a-fA-F]{64}$/, Cd = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Dn = g({
  id: n().min(1),
  kind: ki,
  name: n().min(1),
  description: n(),
  canonicalTraitTokens: k(n().min(1)).default([]),
  referenceUris: k(n().min(1)).default([]),
  contentSha256: n().regex(
    yd,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: k(
    n().regex(
      Cd,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: n().min(1).optional(),
  seedAnchor: h().int().optional(),
  framingAnchor: wn.optional(),
  metadata: q(n(), fe()).optional()
}), Ad = A(["project", "track", "clip"]), Td = A(["strict", "guided"]), yi = g({
  id: n().min(1),
  assetId: n().min(1),
  scope: Ad,
  targetId: n().min(1).optional(),
  strength: Td,
  weight: h().finite().min(0).max(1),
  enabled: y()
}).superRefine((e, t) => {
  (e.scope === "track" || e.scope === "clip") && (e.targetId === void 0 || e.targetId.trim().length === 0) && t.addIssue({
    code: j.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${e.id}' with scope '${e.scope}' must declare a non-empty targetId`
  });
});
A([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
A(["error", "warning"]);
const Ta = {
  project: 1,
  track: 2,
  clip: 3
}, Ed = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function kt(e, t) {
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
      c[i] = kt(e[i], t);
    return Object.freeze(c);
  }
  if (e instanceof Map) {
    const c = /* @__PURE__ */ new Map();
    t.set(e, c);
    for (const [i, d] of e.entries())
      c.set(
        kt(i, t),
        kt(d, t)
      );
    return Object.freeze(c);
  }
  if (e instanceof Set) {
    const c = /* @__PURE__ */ new Set();
    t.set(e, c);
    for (const i of e.values())
      c.add(kt(i, t));
    return Object.freeze(c);
  }
  const a = Object.getPrototypeOf(e) === null ? /* @__PURE__ */ Object.create(null) : {};
  t.set(e, a);
  const r = e, s = Object.keys(r);
  for (let c = 0; c < s.length; c += 1) {
    const i = s[c], d = kt(r[i], t);
    i === "__proto__" ? Object.defineProperty(a, i, {
      value: d,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : a[i] = d;
  }
  return Object.freeze(a);
}
function tn(e) {
  return kt(
    e,
    /* @__PURE__ */ new WeakMap()
  );
}
function Rd(e, t) {
  return e.enabled ? e.scope === "project" ? !0 : e.scope === "track" ? t.trackId !== void 0 && e.targetId !== void 0 && e.targetId === t.trackId : t.clipId !== void 0 && e.targetId !== void 0 && e.targetId === t.clipId : !1;
}
function uf(e, t, o = {}) {
  const a = /* @__PURE__ */ new Map();
  for (const m of e)
    a.set(m.id, m);
  const r = /* @__PURE__ */ new Map();
  for (const m of t) {
    if (!Rd(m, o))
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
    let u = p[0], f = Ta[u.scope];
    const I = [];
    for (let _ = 1; _ < p.length; _ += 1) {
      const T = p[_], S = Ta[T.scope];
      S > f ? (u = T, f = S, I.length = 0) : S === f && (I.push(u), u = T);
    }
    I.length > 0 && d.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Multiple enabled '${u.scope}' locks target asset '${m}'; '${u.id}' overrides [${I.map((_) => _.id).join(", ")}].`
      })
    );
    const b = p.filter((_) => _.id !== u.id).map((_) => _.id), v = a.get(m) ?? null;
    if (!v)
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
    else if (Ed.has(v.kind)) {
      if (v.referenceUris.filter(
        (T) => typeof T == "string" && T.trim().length > 0
      ).length === 0) {
        const T = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: u.strength === "strict" ? "error" : "warning",
          lockId: u.id,
          assetId: m,
          scope: u.scope,
          message: `Asset '${v.id}' (${v.kind}) has no valid referenceUris required by ${u.strength} ConsistencyLock '${u.id}'.`
        });
        T.severity === "error" ? i.push(T) : d.push(T);
      }
    } else if (v.kind === "brand_palette" && (!v.brandHexColors || v.brandHexColors.length === 0)) {
      const _ = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `Brand palette asset '${v.id}' has no brandHexColors defined for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      _.severity === "error" ? i.push(_) : d.push(_);
    } else if (v.kind === "lut_preset" && !v.lutId) {
      const _ = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: u.strength === "strict" ? "error" : "warning",
        lockId: u.id,
        assetId: m,
        scope: u.scope,
        message: `LUT preset asset '${v.id}' is missing lutId for ${u.strength} ConsistencyLock '${u.id}'.`
      });
      _.severity === "error" ? i.push(_) : d.push(_);
    }
    c.push(
      Object.freeze({
        assetId: m,
        lock: tn(u),
        asset: v ? tn(v) : null,
        effectiveScope: u.scope,
        overriddenLockIds: Object.freeze([...b])
      })
    );
  }
  const l = Object.freeze([...i, ...d]);
  return Object.freeze({
    target: tn(o),
    effectiveLocks: Object.freeze(c),
    valid: i.length === 0,
    errors: Object.freeze(i),
    warnings: Object.freeze(d),
    issues: l
  });
}
const xd = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Md = A([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), Nd = A(["16:9", "9:16", "1:1"]), Od = Ee([
  M(-14),
  M(-16)
]), Pd = A([
  "auto_progressive",
  "builtin_baseline_only"
]), $d = g({
  shotIndex: h().int().nonnegative(),
  startSec: h().finite().nonnegative(),
  durationSec: h().finite().positive(),
  framing: wn,
  cameraMotion: Md,
  visualSummary: n().min(1),
  voiceoverLine: n().optional(),
  onScreenText: n().optional(),
  cutOnBeat: y()
}), wd = g({
  id: n().min(1),
  sourceVideoUri: n().min(1),
  durationSec: h().finite().positive(),
  fps: h().finite().positive().min(wt).max(oo),
  aspectRatio: Nd,
  estimatedBpm: h().finite().positive(),
  dominantPaletteHex: k(
    n().regex(
      xd,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: n().min(1),
  shots: k($d)
}), Dd = g({
  breakdownId: n().min(1),
  targetBrandName: n().min(1),
  targetAssetIds: k(n().min(1)),
  targetVoiceProfileId: n().min(1),
  targetLufs: Od,
  executionMode: Pd
}), Yt = dr([h(), h(), h()]), Ln = g({
  lift: Yt.default([0, 0, 0]),
  gamma: Yt.default([1, 1, 1]),
  gain: Yt.default([1, 1, 1]),
  exposure: h().min(-6).max(6).default(0),
  contrast: h().min(0).max(3).default(1),
  saturation: h().min(0).max(3).default(1),
  temperature: h().min(-100).max(100).default(0),
  tint: h().min(-100).max(100).default(0),
  highlights: h().min(-1).max(1).default(0),
  shadows: h().min(-1).max(1).default(0),
  lutIntensity: h().min(0).max(1).default(1)
}), Ci = Ln.parse({}), Fn = g({
  id: n().min(1),
  title: n().min(1),
  size: h().int().min(2).max(65),
  domainMin: Yt.default([0, 0, 0]),
  domainMax: Yt.default([1, 1, 1]),
  data: k(h().finite())
}).superRefine((e, t) => {
  const o = e.size * e.size * e.size * 3;
  e.data.length !== o && t.addIssue({
    code: j.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${o}), received ${e.data.length}`
  });
  for (let a = 0; a < 3; a++) {
    const r = e.domainMin[a], s = e.domainMax[a];
    r !== void 0 && s !== void 0 && r >= s && t.addIssue({
      code: j.custom,
      path: ["domainMax", a],
      message: `CubeLut3D.domainMax[${a}] must be greater than domainMin[${a}]`
    });
  }
});
A([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const Ld = A([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Fd = g({
  x: h().finite(),
  y: h().finite()
}), _t = g({
  id: n().min(1),
  label: n().min(1),
  position: Fd,
  enabled: y().default(!0)
}), Bd = _t.extend({
  kind: M("input"),
  params: g({
    sourceSlot: n().min(1).default("primary")
  })
}), Ud = _t.extend({
  kind: M("color_grade"),
  params: Ln
}), Zd = _t.extend({
  kind: M("lut_3d"),
  params: g({
    lutId: n().min(1).nullable(),
    intensity: h().min(0).max(1).default(1)
  })
}), Vd = _t.extend({
  kind: M("transform"),
  params: g({
    translateX: h().finite().default(0),
    translateY: h().finite().default(0),
    scaleX: h().finite().default(1),
    scaleY: h().finite().default(1),
    rotationDeg: h().finite().default(0),
    opacity: h().min(0).max(1).default(1)
  })
}), Gd = _t.extend({
  kind: M("blend"),
  params: g({
    mode: Ld.default("normal"),
    opacity: h().min(0).max(1).default(1)
  })
}), Hd = _t.extend({
  kind: M("blur"),
  params: g({
    radius: h().min(0).max(256).default(0),
    direction: A(["both", "horizontal", "vertical"]).default("both")
  })
}), jd = _t.extend({
  kind: M("output"),
  params: g({
    colorspace: A(["rec709", "srgb", "p3"]).default("rec709")
  })
}), Kd = De("kind", [
  Bd,
  Ud,
  Zd,
  Vd,
  Gd,
  Hd,
  jd
]), zd = g({
  id: n().min(1),
  fromNodeId: n().min(1),
  fromPort: n().min(1).default("out"),
  toNodeId: n().min(1),
  toPort: n().min(1).default("in")
}), Ai = g({
  id: n().min(1),
  name: n().min(1),
  nodes: k(Kd),
  edges: k(zd)
});
function Bn(e, t, o = 2) {
  const a = [], r = Math.max(1, o - 1);
  for (let s = 0; s < o; s++)
    for (let c = 0; c < o; c++)
      for (let i = 0; i < o; i++)
        a.push(i / r, c / r, s / r);
  return Fn.parse({
    id: e,
    title: t,
    size: o,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: a
  });
}
const et = "1.0.0", Sn = "1.0.0", ge = "ovs.bridge.v1";
A([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const Pe = A(["human-workbench", "orca-plugin"]), Le = A(["propose_only", "commit"]), Ti = g({
  anchorKind: M("committed_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: Re
}), Ei = g({
  anchorKind: M("committed_range"),
  trackId: n().min(1),
  timelineRange: Re
}), Ri = g({
  anchorKind: M("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1)
});
De("anchorKind", [
  Ti,
  Ei,
  Ri
]);
A([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
A([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const qd = De("anchorKind", [
  Ti,
  Ei
]), Ea = g({
  bridgeProtocolVersion: M(Sn),
  coreSchemaVersion: M(et),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedProjectRevision: W,
  targetAnchor: qd,
  candidateRef: Ri,
  reason: n().optional()
}), Un = A([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function vn(e) {
  return e === "mock" ? "comfyui" : e;
}
const xi = A([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Wd = A(["Video", "Audio", "Subtitle"]), Yd = A([
  "ready",
  "promoted",
  "discarded"
]);
A([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
A([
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
A([
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
A([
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
const Zn = g({
  anchorKind: M("saved_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  timelineRange: Re
}), Mi = g({
  anchorKind: M("saved_range"),
  trackId: n().min(1),
  timelineRange: Re
}), Ni = g({
  anchorKind: M("candidate_take"),
  batchId: n().min(1),
  variantId: n().min(1),
  takeId: n().min(1),
  trackId: n().min(1).optional(),
  clipId: n().min(1).optional()
}), Xd = De("anchorKind", [
  Zn,
  Mi,
  Ni
]), Jd = g({
  entityKind: M("saved_clip"),
  clipId: n().min(1),
  trackId: n().min(1),
  name: n().min(1),
  startSec: h().finite().nonnegative(),
  durationSec: h().finite().positive(),
  sourceBatchId: n().min(1).nullable(),
  sourceTakeId: n().min(1).nullable(),
  model: Un.nullable(),
  modelName: n().min(1).nullable().optional(),
  gradePreset: xi,
  lutIntensity: h().min(0).max(1)
}), Qd = g({
  id: n().min(1),
  trackId: n().min(1),
  coreTrackId: n().min(1),
  name: n().min(1),
  kind: Wd,
  clipIds: k(n().min(1)),
  clips: k(Jd)
}), Oi = g({
  entityKind: M("candidate_take"),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1),
  providerId: co,
  model: Un,
  modelName: n().min(1).optional(),
  prompt: n().min(1),
  status: Yd,
  durationSec: h().finite().positive(),
  score: h().min(0).max(1),
  latencyMs: h().nonnegative(),
  seed: h().int(),
  previewSummary: n().min(1),
  promotedClipId: n().min(1).nullable(),
  assetUri: n().min(1).optional()
}), ec = g({
  batchId: n().min(1),
  prompt: n().min(1),
  status: n().min(1),
  mode: A(["core-linked", "standalone"]),
  createdAt: h().int().nonnegative(),
  models: k(Un),
  targetTrackId: n().min(1).optional(),
  targetClipId: n().min(1).optional(),
  providers: k(co),
  takes: k(Oi)
}), tc = g({
  mode: A(["core-linked", "standalone"]),
  workbenchUrl: n().min(1),
  reachable: y(),
  lastCheckedAt: h().int().nonnegative(),
  note: n()
}), oc = g({
  schemaVersion: M(ge),
  coreSchemaVersion: M(et),
  projectId: n().min(1),
  projectEpoch: n().min(1),
  projectName: n().min(1),
  fps: h().finite().positive(),
  revision: W,
  activeGradePreset: xi,
  bridge: tc,
  playhead: re,
  selectionAnchor: Xd.nullable(),
  tracks: k(Qd),
  batches: k(ec),
  activeTakes: q(n(), n().nullable()),
  updatedAt: h().int().nonnegative()
}), nc = De("anchorKind", [
  Zn,
  Mi
]), Pi = g({
  schemaVersion: M(ge),
  operation: A(["studio.promote_take", "ovs_promote_take"]),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedRevision: W,
  targetAnchor: nc,
  candidateRef: Ni,
  reason: n().optional()
}), $i = g({
  schemaVersion: M(ge).optional(),
  batchId: n().min(1),
  takeId: n().min(1),
  variantId: n().min(1).optional(),
  targetTrackId: n().min(1).optional(),
  expectedRevision: W,
  expectedProjectId: n().min(1).optional(),
  clipName: n().min(1).optional(),
  actor: Pe.optional(),
  applyMode: Le.optional(),
  reason: n().optional()
});
Ee([
  Pi,
  $i
]);
g({
  schemaVersion: M(ge),
  operation: A(["studio.update_grade", "ovs_update_grade"]),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedRevision: W,
  targetAnchor: Zn,
  graphId: n().min(1),
  nodeId: n().min(1),
  gradeParams: Ln.partial(),
  reason: n().optional()
});
const ac = g({
  schemaVersion: M(ge),
  operation: A(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedRevision: W,
  assetReference: Dn.optional(),
  lock: yi,
  reason: n().optional()
}), ic = g({
  schemaVersion: M(ge),
  operation: A(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedRevision: W,
  voiceProfile: Pn,
  audioMixSpec: $n.optional(),
  reason: n().optional()
}), sc = g({
  schemaVersion: M(ge),
  operation: A(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedRevision: W,
  syncAnchor: vi,
  reason: n().optional()
});
g({
  schemaVersion: M(ge),
  operation: A([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: Pe.optional(),
  projectId: n().min(1).optional(),
  capability: n().min(1).optional()
});
const rc = g({
  schemaVersion: M(ge),
  operation: A([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedRevision: W,
  connectorId: n().min(1).optional(),
  capability: n().min(1),
  toolName: n().min(1).optional(),
  args: q(n(), fe()),
  reason: n().optional()
}), wi = g({
  schemaVersion: M(ge),
  operation: A(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: Pe,
  applyMode: Le,
  projectId: n().min(1),
  expectedRevision: W,
  patch: Oe,
  reason: n().optional()
}).strict(), Di = g({
  schemaVersion: M(ge),
  operation: A(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: Pe,
  applyMode: Le.default("propose_only"),
  projectId: n().min(1),
  expectedRevision: W,
  request: bd,
  reason: n().optional()
}).strict();
Ee([
  ac,
  ic,
  sc,
  rc,
  wi,
  Di
]);
function Ra(e, t) {
  const o = (t ? e.nodeGraphs.find((c) => c.id === t) : void 0) ?? e.nodeGraphs[0];
  let a = 0, r = o?.name ?? "";
  if (o) {
    const c = o.nodes.find((i) => i.kind === "lut_3d");
    if (c && c.kind === "lut_3d") {
      a = c.params.intensity;
      const i = c.params.lutId ? e.luts.find((d) => d.id === c.params.lutId) : void 0;
      i && (r = `${r} ${i.title}`);
    } else {
      const i = o.nodes.find((d) => d.kind === "color_grade");
      i && i.kind === "color_grade" && (a = i.params.lutIntensity);
    }
  }
  const s = r.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: a } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: a } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: a } : { preset: "rec709", lutIntensity: a };
}
function dc(e) {
  const t = /* @__PURE__ */ new Map(), o = [];
  let a = 0, r = 0, s = 0;
  for (const c of e.tracks)
    if (c.kind !== "take-candidates") {
      if (c.kind === "video") {
        a += 1;
        const i = `V${a}`;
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
function xa(e) {
  return e === "active" ? "promoted" : e === "candidate" ? "ready" : "discarded";
}
function Li(e) {
  const t = [];
  for (const s of e.tracks)
    for (const c of s.clips)
      for (const i of c.takes)
        t.push({ take: i, clip: c, track: s });
  const o = /* @__PURE__ */ new Map(), a = [], r = /* @__PURE__ */ new Set();
  for (const s of e.generationBatches) {
    const c = [];
    for (const i of s.variants) {
      const d = t.find(
        (f) => !r.has(f.take.id) && f.take.batchId === s.id && (f.take.variantId === i.id || f.take.variantId === void 0 && f.take.id === i.id)
      ), l = d?.take.id ?? i.id;
      d && r.add(d.take.id);
      const m = d ? xa(d.take.status) : i.status === "succeeded" ? "ready" : "discarded", p = d && d.take.status === "active" ? d.clip.id : null, u = Oi.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: i.id,
        providerId: i.providerId,
        model: vn(i.providerId),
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
    o.set(s.id, c);
  }
  for (const s of t)
    r.has(s.take.id) || a.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: xa(s.take.status),
      durationSec: ye(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: o, entries: a };
}
function cc(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const o = t.clips.find((a) => a.id === e.selectedClipId);
    if (o) {
      if (t.kind === "take-candidates") {
        const a = o.takes.find((s) => s.status === "candidate") ?? o.takes[0];
        if (a?.batchId && a.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: a.batchId,
            variantId: a.variantId,
            takeId: a.id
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
        timelineRange: V(o.timelineStart, o.sourceRange.duration)
      };
    }
  }
  return null;
}
function lc(e, t) {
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
function pf(e) {
  const t = {};
  for (const f of e.tracks)
    if (f.kind !== "take-candidates")
      for (const I of f.clips)
        t[I.id] = I.activeTakeId ?? null;
  const o = Date.parse(e.updatedAt), a = Number.isFinite(o) && o >= 0 ? Math.trunc(o) : 0, { coreToCompanion: r, companionTracks: s } = dc(e), { byBatch: c } = Li(e), i = e.selectedClipId ? e.tracks.flatMap((f) => f.clips).find((f) => f.id === e.selectedClipId) : void 0, { preset: d } = Ra(
    e,
    i?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const f of e.generationBatches)
    for (const I of f.variants)
      l.set(I.id, I.modelName);
  const m = s.map(
    ({ coreTrack: f, companionTrackId: I, companionKind: b }) => ({
      id: I,
      trackId: I,
      coreTrackId: f.id,
      name: f.name,
      kind: b,
      clipIds: f.clips.map((v) => v.id),
      clips: f.clips.map((v) => {
        const _ = v.activeTakeId ? v.takes.find((E) => E.id === v.activeTakeId) : void 0, { preset: T, lutIntensity: S } = Ra(
          e,
          v.nodeGraphId
        ), R = _ ? vn(_.providerId) : null, x = _ ? (_.variantId ? l.get(_.variantId) : void 0) ?? _.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: v.id,
          trackId: I,
          name: v.name,
          startSec: ye(v.timelineStart),
          durationSec: ye(v.sourceRange.duration),
          sourceBatchId: _?.batchId ?? null,
          sourceTakeId: v.activeTakeId ?? null,
          model: R,
          modelName: x,
          gradePreset: T,
          lutIntensity: S
        };
      })
    })
  ), p = e.generationBatches.map((f) => {
    const I = Date.parse(f.createdAt), b = Number.isFinite(I) && I >= 0 ? Math.trunc(I) : 0, v = Array.from(
      new Set(f.providers.map(vn))
    );
    return {
      batchId: f.id,
      prompt: f.prompt,
      status: f.status,
      mode: "core-linked",
      createdAt: b,
      models: v,
      targetTrackId: f.targetTrackId ? r.get(f.targetTrackId) ?? f.targetTrackId : void 0,
      targetClipId: f.targetClipId,
      providers: f.providers,
      takes: c.get(f.id) ?? []
    };
  }), u = cc(e);
  return oc.parse({
    schemaVersion: ge,
    coreSchemaVersion: et,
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
    selectionAnchor: lc(u, r),
    tracks: m,
    batches: p,
    activeTakes: t,
    updatedAt: a
  });
}
function Ma(e, t) {
  if (!t)
    return e.tracks.find((s) => s.kind === "video");
  const o = e.tracks.find((s) => s.id === t);
  if (o) return o;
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
function Na(e, t, o, a) {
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
  if (o !== void 0 && e.variantId !== o)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${a}" has variantId "${String(e.variantId ?? "none")}", not "${o}"`
    };
  const r = o ?? e.variantId;
  return r ? { ok: !0, entry: e, variantId: r } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${a}" is missing variantId provenance`
  };
}
function ff(e, t) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const o = e;
  if ("schemaVersion" in o && o.schemaVersion !== void 0 && o.schemaVersion !== ge)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const { entries: a } = Li(t);
  if ("targetAnchor" in o || "candidateRef" in o || "operation" in o) {
    const b = o.targetAnchor, v = typeof b == "object" && b !== null ? b.anchorKind : void 0;
    if (v !== "saved_clip" && v !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(v)}"`
      };
    const _ = o.candidateRef;
    if (typeof _ == "object" && _ !== null && _.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(_.anchorKind)}"`
      };
    const T = Pi.safeParse(e);
    if (!T.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: T.error.issues.map((C) => C.message).join("; ")
      };
    const S = T.data;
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
    const R = Ma(t, S.targetAnchor.trackId);
    if (!R)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${S.targetAnchor.trackId}" not found`
      };
    if (R.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${R.id}" is a take-candidates track, not saved timeline content`
      };
    let x;
    if (S.targetAnchor.anchorKind === "saved_clip") {
      const C = S.targetAnchor.clipId, D = R.clips.find((P) => P.id === C);
      if (!D)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${C}" not found on track "${R.id}"`
        };
      x = {
        anchorKind: "committed_clip",
        trackId: R.id,
        clipId: D.id,
        timelineRange: S.targetAnchor.timelineRange
      };
    } else
      x = {
        anchorKind: "committed_range",
        trackId: R.id,
        timelineRange: S.targetAnchor.timelineRange
      };
    const E = a.find(
      (C) => C.takeId === S.candidateRef.takeId && C.batchId === S.candidateRef.batchId && C.variantId === S.candidateRef.variantId
    ) ?? a.find(
      (C) => C.takeId === S.candidateRef.takeId && C.batchId === S.candidateRef.batchId
    ) ?? a.find((C) => C.takeId === S.candidateRef.takeId), $ = Na(
      E,
      S.candidateRef.batchId,
      S.candidateRef.variantId,
      S.candidateRef.takeId
    );
    return $.ok ? { ok: !0, proposal: Ea.parse({
      bridgeProtocolVersion: Sn,
      coreSchemaVersion: et,
      actor: S.actor,
      applyMode: S.applyMode,
      projectId: S.projectId,
      expectedProjectRevision: S.expectedRevision,
      targetAnchor: x,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: S.candidateRef.batchId,
        variantId: $.variantId,
        takeId: S.candidateRef.takeId
      },
      reason: S.reason
    }), committed: !1 } : $;
  }
  const s = $i.safeParse(e);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((b) => b.message).join("; ")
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
  const l = Ma(t, c.targetTrackId);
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
    (b) => b.takeId === c.takeId && b.batchId === c.batchId && b.variantId === c.variantId
  ) : void 0) ?? a.find((b) => b.takeId === c.takeId && b.batchId === c.batchId) ?? a.find((b) => b.takeId === c.takeId), p = Na(
    m,
    c.batchId,
    c.variantId,
    c.takeId
  );
  if (!p.ok)
    return p;
  const u = (c.clipName ? l.clips.find((b) => b.name === c.clipName) : void 0) ?? (p.entry.ownerClipId ? l.clips.find((b) => b.id === p.entry.ownerClipId) : void 0) ?? (p.entry.batchTargetClipId ? l.clips.find((b) => b.id === p.entry.batchTargetClipId) : void 0) ?? (t.selectedClipId ? l.clips.find((b) => b.id === t.selectedClipId) : void 0) ?? l.clips[0], f = u ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: u.id,
    timelineRange: V(
      u.timelineStart,
      u.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: V(
      t.playhead,
      w(
        Math.max(
          1,
          je(
            p.entry.durationSec ?? 5,
            t.settings.fps
          ).value
        ),
        t.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Ea.parse({
    bridgeProtocolVersion: Sn,
    coreSchemaVersion: et,
    actor: i,
    applyMode: d,
    projectId: t.id,
    expectedProjectRevision: c.expectedRevision,
    targetAnchor: f,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: c.batchId,
      variantId: p.variantId,
      takeId: c.takeId
    },
    reason: c.reason
  }), committed: !1 };
}
function mc(e, t, o, a, r) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${a} request must be a non-null object`
    };
  const s = e;
  if (s.schemaVersion !== ge)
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
function hf(e, t) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const o = t;
  if (o.schemaVersion !== ge)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(o.schemaVersion)}`
    };
  const a = wi.safeParse(t);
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
function gf(e, t) {
  return mc(
    t,
    e,
    Di,
    "ovs_github_sync_action"
  );
}
const uc = A([
  "timeline_trim",
  "clip_replace",
  "color_grade",
  "audio_mix",
  "subtitle_timing",
  "revision_stale"
]), pc = A([
  "manual_only",
  "authorized_bot_auto"
]), fc = A([
  "grade",
  "audio",
  "timing",
  "asset",
  "subtitle"
]), hc = g({
  trackId: n().min(1),
  clipId: n().min(1),
  paramGroup: fc
}), Fi = g({
  avSyncAndBeatScore: h().finite().min(0).max(100),
  assetConsistencyScore: h().finite().min(0).max(100),
  broadcastAudioScore: h().finite().min(0).max(100),
  narrativeIntegrityScore: h().finite().min(0).max(100),
  weightedTotal: h().finite().min(0).max(100),
  hardViolations: k(n().min(1))
}), gc = A([
  "bot_a",
  "bot_b",
  "human_local",
  "hybrid_merged"
]), $o = g({
  candidateId: n().min(1),
  origin: gc,
  authorBotIds: k(n().min(1)).min(1),
  hasDestructiveDelete: y(),
  hasNarrativeRewrite: y().optional(),
  score: Fi,
  summaryZh: n().min(1),
  patchPayload: Oe
}), Vo = g({
  mode: pc.default("manual_only"),
  allowedArbiterBotIds: k(n().min(1)).default([]),
  minOutcomeScore: h().finite().min(0).max(100).default(85),
  minLeadMargin: h().finite().min(0).max(100).default(8),
  // Unconditional engine invariants (P1-A1): cannot be disabled by caller input
  forbidDestructiveChanges: M(!0).default(!0),
  requireZeroHardViolations: M(!0).default(!0)
}), bn = Object.freeze({
  mode: "manual_only",
  allowedArbiterBotIds: [],
  minOutcomeScore: 85,
  minLeadMargin: 8,
  forbidDestructiveChanges: !0,
  requireZeroHardViolations: !0
}), Ic = Ee([
  M("human_manual"),
  n().regex(
    /^bot_auto:.+$/,
    'resolvedBy must be "human_manual" or "bot_auto:<botId>"'
  )
]), Bi = g({
  auditId: n().min(1),
  conflictId: n().min(1),
  resolvedBy: Ic,
  conflictingActors: k(n().min(1)),
  chosenCandidateId: n().min(1),
  scoreDeltaSummary: n().min(1),
  rationaleZh: n().min(1),
  preMergeSnapshotId: n().min(1),
  resolvedAtIso: n().min(1),
  appliedRevision: W.optional(),
  policySnapshot: Vo.optional()
}), Ui = g({
  snapshotId: n().min(1),
  conflictId: n().min(1),
  auditId: n().min(1),
  capturedAtIso: n().min(1),
  baseRevision: W,
  tracks: k(On),
  nodeGraphs: k(Ai),
  luts: k(Fn),
  audioMixSpec: $n.optional(),
  voiceProfiles: k(Pn).optional(),
  pendingBotPatches: k(Oe),
  rolledBackProposals: k(Oe)
}), _c = A([
  "open",
  "pending_decision",
  "escalated_manual",
  "all_fail_qc",
  "resolved",
  "rolled_back"
]), Sc = g({
  patchId: n().min(1),
  authorBotId: n().min(1),
  mergedAtIso: n().min(1),
  reasonCode: M("CASCADING_CONFLICT")
}), Ot = g({
  conflictId: n().min(1),
  domains: k(uc).min(1),
  baseRevision: W,
  status: _c,
  touchedKeys: k(hc),
  sourcePatches: k(Oe).min(1),
  candidates: k($o).min(1),
  recommendedCandidateId: n().min(1).nullable(),
  leadMargin: h().finite(),
  rationaleZh: n().min(1),
  failingQcItemsZh: k(n().min(1)).optional(),
  cascadingConflict: y().optional(),
  cascadingEvents: k(Sc).optional(),
  createdAtIso: n().min(1),
  updatedAtIso: n().min(1),
  resolvedAuditId: n().min(1).optional()
}), vc = new Uint32Array([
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
function Ze(e) {
  const t = [];
  for (let o = 0; o < e.length; o += 1) {
    let a = e.charCodeAt(o);
    if (a < 128)
      t.push(a);
    else if (a < 2048)
      t.push(192 | a >> 6, 128 | a & 63);
    else if (a >= 55296 && a <= 56319 && o + 1 < e.length && e.charCodeAt(o + 1) >= 56320 && e.charCodeAt(o + 1) <= 57343) {
      const r = e.charCodeAt(o + 1);
      o += 1, a = 65536 + (a - 55296 << 10 | r - 56320), t.push(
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
function $e(e, t) {
  return e >>> t | e << 32 - t;
}
function Eo(e) {
  const t = Math.floor(e.length * 8 / 4294967296), o = e.length * 8 >>> 0, a = Math.ceil((e.length + 9) / 64) * 64, r = new Uint8Array(a);
  r.set(e), r[e.length] = 128;
  const s = new DataView(r.buffer);
  s.setUint32(a - 8, t, !1), s.setUint32(a - 4, o, !1);
  let c = 1779033703, i = 3144134277, d = 1013904242, l = 2773480762, m = 1359893119, p = 2600822924, u = 528734635, f = 1541459225;
  const I = new Uint32Array(64);
  for (let T = 0; T < a; T += 64) {
    for (let P = 0; P < 16; P += 1)
      I[P] = s.getUint32(T + P * 4, !1);
    for (let P = 16; P < 64; P += 1) {
      const K = $e(I[P - 15], 7) ^ $e(I[P - 15], 18) ^ I[P - 15] >>> 3, U = $e(I[P - 2], 17) ^ $e(I[P - 2], 19) ^ I[P - 2] >>> 10;
      I[P] = I[P - 16] + K + I[P - 7] + U >>> 0;
    }
    let S = c, R = i, x = d, E = l, $ = m, N = p, C = u, D = f;
    for (let P = 0; P < 64; P += 1) {
      const K = $e($, 6) ^ $e($, 11) ^ $e($, 25), U = $ & N ^ ~$ & C, O = D + K + U + vc[P] + I[P] >>> 0, F = $e(S, 2) ^ $e(S, 13) ^ $e(S, 22), G = S & R ^ S & x ^ R & x, Y = F + G >>> 0;
      D = C, C = N, N = $, $ = E + O >>> 0, E = x, x = R, R = S, S = O + Y >>> 0;
    }
    c = c + S >>> 0, i = i + R >>> 0, d = d + x >>> 0, l = l + E >>> 0, m = m + $ >>> 0, p = p + N >>> 0, u = u + C >>> 0, f = f + D >>> 0;
  }
  const b = new Uint8Array(32), v = new DataView(b.buffer), _ = [c, i, d, l, m, p, u, f];
  for (let T = 0; T < 8; T += 1)
    v.setUint32(T * 4, _[T], !1);
  return b;
}
function Zi(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 1)
    t += e[o].toString(16).padStart(2, "0");
  return t;
}
function he(e) {
  return Zi(Eo(Ze(e)));
}
function bc(e, t) {
  let a = Ze(e);
  a.length > 64 && (a = Eo(a));
  const r = new Uint8Array(64);
  r.set(a);
  const s = new Uint8Array(64), c = new Uint8Array(64);
  for (let p = 0; p < 64; p += 1)
    s[p] = r[p] ^ 54, c[p] = r[p] ^ 92;
  const i = Ze(t), d = new Uint8Array(64 + i.length);
  d.set(s, 0), d.set(i, 64);
  const l = Eo(d), m = new Uint8Array(64 + l.length);
  return m.set(c, 0), m.set(l, 64), Zi(Eo(m));
}
function ht(e) {
  if (typeof e == "number" && !Number.isFinite(e))
    throw new RangeError(
      `canonicalJsonStringify cannot serialize non-finite number: ${String(e)}`
    );
  if (e === null || typeof e != "object")
    return JSON.stringify(e);
  if (Array.isArray(e))
    return `[${e.map(
      (a) => a === void 0 ? "null" : ht(a)
    ).join(",")}]`;
  const t = e;
  return `{${Object.keys(t).filter((a) => t[a] !== void 0).sort().map((a) => `${JSON.stringify(a)}:${ht(t[a])}`).join(",")}}`;
}
const If = 0.5, Vn = A([
  "image",
  "video",
  "3d",
  "audio",
  "upscale",
  "relight",
  "segmentation",
  "any"
]), Vi = A([
  "live_provider_catalog",
  "local_runtime_introspection",
  "offline_featured_hint"
]), kc = A([
  "ok",
  "invalid_key",
  "network_error",
  "missing_key"
]), _f = g({
  ok: y(),
  status: kc,
  messageZh: n(),
  checkedAtIso: n().optional()
}).strict(), Gi = g({
  runCostCapUsd: h().finite().nonnegative(),
  projectCostCapUsd: h().finite().nonnegative(),
  projectSpentUsd: h().finite().nonnegative(),
  remainingProjectUsd: h().finite().nonnegative(),
  effectivePerCallCapUsd: h().finite().nonnegative(),
  localOnlyMode: y()
}).strict();
function jt(e) {
  return Number.isFinite(e) && e > 0 ? Number(e.toFixed(6)) : 0;
}
function Sf(e) {
  const t = jt(e.budgetGuard?.runCostCapUsd ?? 1.5), o = jt(e.budgetGuard?.projectCostCapUsd ?? 5), a = jt(e.projectSpentUsd ?? 0), r = jt(Math.max(0, o - a)), s = o <= 0 || t <= 0, c = s ? 0 : jt(Math.max(0, Math.min(t, r)));
  return {
    runCostCapUsd: t,
    projectCostCapUsd: o,
    projectSpentUsd: a,
    remainingProjectUsd: r,
    effectivePerCallCapUsd: c,
    localOnlyMode: s
  };
}
function vf(e, t) {
  return e === null || !Number.isFinite(e) || e < 0 ? t.localOnlyMode ? !1 : null : e <= t.effectivePerCallCapUsd + 1e-12;
}
const yc = g({
  providerId: n().trim().min(1).max(64),
  modelId: n().trim().min(1).max(200),
  displayName: n().trim().min(1).max(160),
  modality: Vn,
  category: n().trim().min(1).max(80).optional(),
  description: n(),
  unitPriceUsd: h().finite().nonnegative().nullable(),
  pricingUnit: n().trim().min(1).max(64).nullable(),
  source: Vi,
  fitsRemainingBudget: y().nullable().optional()
}).strict(), bf = g({
  providerId: n().trim().min(1).max(64),
  modelId: n().trim().min(1).max(200),
  inputJsonSchema: q(n(), fe()),
  outputJsonSchema: q(n(), fe()).optional(),
  requiredFields: k(n()),
  localFileFields: k(n()),
  unitPriceUsd: h().finite().nonnegative().nullable(),
  pricingUnit: n().trim().min(1).max(64).nullable(),
  pricingUnknown: y(),
  fitsRemainingBudget: y().nullable().optional(),
  budgetSnapshot: Gi.optional()
}).strict(), kf = g({
  providerId: n().trim().min(1).max(64).optional(),
  q: n().trim().max(256).optional(),
  modality: Vn.optional(),
  category: n().trim().max(80).optional(),
  limit: h().int().min(1).max(100).optional(),
  cursor: n().min(1).max(2048).optional(),
  durationSeconds: h().finite().positive().max(3600).optional()
}).strict(), yf = g({
  models: k(yc),
  nextCursor: n().nullable(),
  hasMore: y(),
  source: Vi,
  notice: n().optional(),
  budgetSnapshot: Gi.optional()
}).strict(), Cc = A(["image", "video", "3d_glb", "audio"]), Oa = g({
  kind: Cc,
  localPath: n().min(1),
  mimeType: n().min(1),
  sizeBytes: h().int().nonnegative(),
  sha256: n().regex(/^[0-9a-f]{64}$/),
  sourceUrl: n().optional()
}).strict(), Ac = g({
  path: n(),
  message: n(),
  hint: n()
}).strict(), Hi = g({
  providerId: n().min(1),
  modelId: n().min(1),
  modality: Vn,
  projectId: n().min(1),
  inputSha256: n().regex(/^[0-9a-f]{64}$/),
  unitPriceUsd: h().finite().nonnegative().nullable(),
  pricingUnit: n().nullable(),
  pricingUnknown: y(),
  estimatedCostUsd: h().finite().nonnegative().nullable(),
  recommendedCeilingUsd: h().finite().positive(),
  reasonCode: A(["PRICING_UNKNOWN_CONFIRMATION", "EXTERNAL_PAID_CONFIRMATION"]),
  questionZh: n().min(1),
  contextSummaryZh: n().min(1)
}).strict(), ji = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), wo = n().trim().min(1).max(128).refine(
  (e) => !ji.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e) && !e.startsWith(".") && !e.startsWith("-"),
  "Invalid assetId: must not be a reserved prototype key or contain '..', path separators, control characters, or leading '.'/'-'"
), Tc = k(wo).max(32), Ec = g({
  assetId: wo.optional(),
  kind: ki,
  name: n().trim().min(1).max(160),
  description: n().max(1e3).optional(),
  canonicalTraitTokens: k(n().trim().min(1).max(120)).max(32).optional(),
  seedAnchor: h().int().optional(),
  framingAnchor: wn.optional(),
  replaceExisting: y().optional()
}).strict(), Rc = g({
  enabled: y().optional(),
  targetTrack: n().trim().min(1).max(160).refine(
    (e) => !ji.has(e) && !e.includes("..") && !/[\\/\0\u0000-\u001f\u007f]/.test(e),
    "Invalid targetTrack: forbidden prototype key or unsafe characters"
  ).optional(),
  startSec: h().finite().min(0).max(86400).optional(),
  title: n().trim().min(1).max(200).optional(),
  replaceTrack: y().optional()
}).strict(), Cf = g({
  providerId: n().trim().min(1).max(64).default("fal"),
  modelId: n().trim().min(1).max(200),
  input: q(n(), fe()),
  outputDir: n().min(1).max(8192).optional(),
  projectId: n().trim().min(1).max(256).optional(),
  approvalToken: n().trim().min(1).max(512).optional(),
  maxBudgetCeilingUsd: h().finite().positive().max(1e3).optional(),
  dryRunQuoteOnly: y().optional(),
  requirePerCallApproval: y().optional(),
  permissionMode: n().trim().min(1).max(64).optional(),
  assetIds: Tc.optional(),
  registerAsAsset: Ec.optional(),
  placeOnTrack: Rc.optional()
}).strict(), xc = g({
  assetIds: k(wo),
  injectedFields: k(
    g({
      field: n().min(1),
      assetId: wo,
      uri: n().min(1)
    }).strict()
  )
}).strict(), Af = Ee([
  g({
    ok: M(!0),
    statusCode: M(200),
    dryRunQuoteOnly: M(!1).optional(),
    providerId: n().min(1),
    modelId: n().min(1),
    cacheHit: y(),
    assets: k(Oa),
    primaryAsset: Oa,
    estimatedCostUsd: h().finite().nonnegative(),
    actualCostUsd: h().finite().nonnegative(),
    requestId: n().optional(),
    outputPayload: q(n(), fe()).optional(),
    registeredAsset: Dn.optional(),
    assetInjection: xc.optional(),
    placedClipId: n().min(1).optional(),
    placedTrackId: n().min(1).optional()
  }).strict(),
  g({
    ok: M(!0),
    statusCode: M(200),
    dryRunQuoteOnly: M(!0),
    providerId: n().min(1),
    modelId: n().min(1),
    estimatedCostUsd: h().finite().nonnegative().nullable(),
    pricingUnknown: y(),
    unitPriceUsd: h().finite().nonnegative().nullable(),
    pricingUnit: n().nullable(),
    recommendedCeilingUsd: h().finite().positive(),
    budgetRemainingUsd: h().finite().nonnegative(),
    cacheHit: y()
  }).strict(),
  g({
    ok: M(!1),
    statusCode: M(400),
    code: M("SCHEMA_VALIDATION_FAILED"),
    issues: k(Ac),
    hintZh: n(),
    messageZh: n()
  }).strict(),
  g({
    ok: M(!1),
    statusCode: M(402),
    code: M("BUDGET_CAP_EXCEEDED"),
    messageZh: n(),
    estimatedCostUsd: h().finite().nonnegative().nullable().optional(),
    budgetRemainingUsd: h().finite().nonnegative()
  }).strict(),
  g({
    ok: M(!1),
    statusCode: M(402),
    code: M("NEEDS_APPROVAL"),
    messageZh: n(),
    approvalRequest: Hi,
    needsMeCard: q(n(), fe())
  }).strict(),
  g({
    ok: M(!1),
    statusCode: Ee([
      M(400),
      M(403),
      M(404),
      M(422),
      M(500),
      M(502)
    ]),
    code: n(),
    messageZh: n(),
    missingAssetIds: k(n()).optional(),
    hintZh: n().optional()
  }).strict()
]), on = Object.freeze({
  SEARCH_PROVIDER_MODELS: "ovs_search_provider_models",
  GET_PROVIDER_MODEL_SCHEMA: "ovs_get_provider_model_schema",
  INVOKE_PROVIDER_MODEL: "ovs_invoke_provider_model"
}), Tf = Object.freeze([
  Object.freeze({
    name: on.SEARCH_PROVIDER_MODELS,
    description: "Dynamically searches live AI media provider catalogs (fal.ai full open catalog, local ComfyUI /object_info nodes, or offline featured hints) by keyword/modality without static allowlist blocking.",
    readOnly: !0
  }),
  Object.freeze({
    name: on.GET_PROVIDER_MODEL_SCHEMA,
    description: "ALWAYS call this ($0.00, 15m cached) BEFORE invoking any unfamiliar modelId to inspect its live OpenAPI 3.0 / node inputJsonSchema, requiredFields, localFileFields, and real-time unit pricing.",
    readOnly: !0
  }),
  Object.freeze({
    name: on.INVOKE_PROVIDER_MODEL,
    description: "Invokes a media provider model after $0.00 JSON Schema preflight, budget cap check, SHA-256 cache reuse, and bound single-use approvalToken verification (supports dryRunQuoteOnly: true).",
    readOnly: !1
  })
]), Bt = A([
  "ask_before_generating",
  "generate_without_asking",
  "auto_execute",
  "plan_only"
]), Mc = A([
  "local_zero_cost",
  "cached_reuse",
  "external_paid_hero"
]), Nc = A([
  "pre_generation_cost_approval",
  "budget_cap_exceeded",
  "destructive_edit_guard",
  "multi_bot_conflict_decision"
]), Oc = A([
  "approve_plan",
  "downgrade_local",
  "apply_conflict_candidate",
  "raise_cap",
  "cancel"
]), Pc = g({
  optionId: n().min(1),
  labelZh: n().min(1),
  recommended: y().optional(),
  actionType: Oc,
  payload: q(n(), fe()).optional()
}), Se = g({
  decisionId: n().min(1),
  triggerKind: Nc,
  pausedNodeId: n().min(1),
  contextSummaryZh: n().min(1),
  questionZh: n().min(1).refine(
    (e) => !e.includes(`
`) && (e.endsWith("?") || e.endsWith("？")),
    "questionZh must be a single line ending with '?' or '？'"
  ),
  options: k(Pc).min(1),
  allowFreeformReply: y(),
  orcaNativeNeedsYouSync: y(),
  planId: n().min(1).optional(),
  conflictId: n().min(1).optional(),
  providerBudgetRequest: Hi.optional(),
  createdAtIso: n().min(1).optional()
}), $c = A(["daily", "weekly", "monthly"]), wc = g({
  runCostCapUsd: h().finite().min(0).max(100).default(1.5),
  projectCostCapUsd: h().finite().min(0).max(1e5).default(5),
  cycleCostCapUsd: h().finite().min(0).max(1e5).default(20),
  cyclePeriod: $c.default("monthly"),
  maxRetriesPerStep: h().int().min(0).max(10).default(2),
  autoFallbackToAskOnCap: M(!0).default(!0),
  requirePerCallApproval: y().optional()
}).strict(), tt = wc.superRefine(
  (e, t) => {
    e.runCostCapUsd > e.projectCostCapUsd + 1e-12 && t.addIssue({
      code: j.custom,
      path: ["runCostCapUsd"],
      message: `runCostCapUsd (${e.runCostCapUsd}) must be <= projectCostCapUsd (${e.projectCostCapUsd})`
    }), e.projectCostCapUsd > e.cycleCostCapUsd + 1e-12 && t.addIssue({
      code: j.custom,
      path: ["projectCostCapUsd"],
      message: `projectCostCapUsd (${e.projectCostCapUsd}) must be <= cycleCostCapUsd (${e.cycleCostCapUsd})`
    });
  }
), Ut = Object.freeze({
  runCostCapUsd: 1.5,
  projectCostCapUsd: 5,
  cycleCostCapUsd: 20,
  cyclePeriod: "monthly",
  maxRetriesPerStep: 2,
  autoFallbackToAskOnCap: !0
});
function Dc(e) {
  return e.projectCostCapUsd <= 0 || e.runCostCapUsd <= 0;
}
const Lc = A([
  "ASK_MODE_DEFAULT",
  "BUDGET_CAP_EXCEEDED",
  "DESTRUCTIVE_STEP",
  "RETRY_LIMIT_REACHED"
]), Je = g({
  stepId: n().min(1),
  labelZh: n().min(1),
  targetClipIds: k(n().min(1)),
  routeTier: Mc,
  providerId: n().min(1),
  cacheHit: y(),
  inputFingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "inputFingerprintSha256 must be a 64-char hex SHA-256"),
  estimatedCostUsd: h().finite().min(0),
  estimatedDurationSec: h().finite().min(0),
  reversible: y(),
  enabledByUser: y(),
  priceUnknown: y().optional(),
  offlineUnavailable: y().optional(),
  unitPriceLabelZh: n().min(1).optional(),
  assetLockIds: k(n().min(1)).optional(),
  seedAnchor: h().int().optional()
}), Xt = g({
  planId: n().min(1),
  projectPath: n().min(1),
  baseRevision: W,
  permissionMode: Bt,
  steps: k(Je),
  totalEstimatedCostUsd: h().finite().min(0),
  savedByCacheAndLocalUsd: h().finite().min(0),
  projectSpentSoFarUsd: h().finite().min(0),
  requiresManualApproval: y(),
  pauseReason: Lc.optional()
}), Ki = A([
  "human_manual",
  "auto_within_budget_cap"
]), zi = g({
  entryId: n().min(1),
  planId: n().min(1),
  stepId: n().min(1),
  providerId: n().min(1),
  estimatedCostUsd: h().finite().min(0),
  actualCostUsd: h().finite().min(0).nullable(),
  approvedBy: Ki,
  createdAtIso: n().min(1)
}), qi = g({
  stepId: n().min(1),
  targetClipIds: k(n().min(1)),
  fingerprintSha256: n().regex(/^[0-9a-f]{64}$/, "fingerprintSha256 must be a 64-char hex SHA-256"),
  providerId: n().min(1),
  outputUri: n().min(1),
  assetLockIds: k(n().min(1)),
  seedAnchor: h().int().nullable(),
  savedBaselineCostUsd: h().finite().min(0),
  cachedAtIso: n().min(1)
}), Wi = g({
  tokenId: n().min(1),
  planId: n().min(1),
  projectId: n().min(1),
  baseRevision: W,
  approvedStepIds: k(n().min(1)),
  approvedStepLimits: q(n().min(1), h().finite().min(0)),
  maxApprovedCostUsd: h().finite().min(0),
  approvedBy: Ki,
  issuedAtIso: n().min(1),
  expiresAt: n().min(1),
  signature: n().regex(/^[0-9a-f]{64}$/, "signature must be a 64-char hex HMAC-SHA256")
}), Fc = 900 * 1e3, Bc = 5e3, Uc = 1e-12;
function Zc() {
  const e = globalThis;
  if (e.crypto?.getRandomValues) {
    const t = new Uint8Array(32);
    return e.crypto.getRandomValues(t), Array.from(t, (o) => o.toString(16).padStart(2, "0")).join("");
  }
  return he(
    `ovs-ephemeral-approval-key:${Date.now()}:${Math.random()}:${Math.random()}`
  );
}
const Vc = Zc();
let Pa = 0;
const Tt = /* @__PURE__ */ new Map();
function Yi(e) {
  return bc(
    Vc,
    ht(e)
  );
}
function Gc(e) {
  if (Tt.size >= Bc) {
    const t = Tt.keys().next().value;
    t !== void 0 && Tt.delete(t);
  }
  Tt.set(e.tokenId, {
    token: e,
    consumedSteps: /* @__PURE__ */ new Set(),
    activeRetryLeases: /* @__PURE__ */ new Map()
  });
}
function Hc(e, t) {
  if (!e) return;
  const o = Tt.get(e);
  if (o)
    for (const [a, r] of o.activeRetryLeases.entries())
      r === t && o.activeRetryLeases.delete(a);
}
function kn(e) {
  if (e === null || typeof e != "object") return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      kn(t);
  else
    for (const t of Object.keys(e))
      kn(e[t]);
  return e;
}
function mt(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0;
}
function ut(e, t = "usd") {
  if (!mt(e))
    throw new RangeError(
      `INVALID_MONETARY_VALUE: ${t} must be a finite non-negative number (received ${String(e)})`
    );
  return e;
}
function oe(e, t = "usd") {
  const o = ut(e, t);
  return Number(o.toFixed(6));
}
function be(e, t) {
  return !mt(e) || !mt(t) ? !0 : e > t + Uc;
}
function jc(e) {
  if (typeof e.clipDurationSec != "number" || !Number.isFinite(e.clipDurationSec) || e.clipDurationSec < 0)
    throw new RangeError(
      `computeStepDependencyFingerprint requires finite non-negative clipDurationSec (received ${String(e.clipDurationSec)})`
    );
  const t = e.normalizedPrompt.trim().replace(/\s+/g, " ").toLowerCase(), o = [...new Set(e.assetLockIds)].sort(), a = {
    normalizedPrompt: t,
    assetLockIds: o,
    seedAnchor: e.seedAnchor ?? null,
    clipDurationSec: Number(e.clipDurationSec.toFixed(4)),
    upstreamAudioHash: e.upstreamAudioHash ?? "",
    params: e.params ?? {}
  };
  return he(ht(a));
}
function no(e) {
  const t = ut(e, "usd");
  return Math.round(t * 100) / 100;
}
function ao(e) {
  if (!e || e.length === 0) return 0;
  let t = 0;
  for (const o of e) {
    const a = o.actualCostUsd ?? o.estimatedCostUsd;
    t += ut(a, `costLedger[${o.entryId}]`);
  }
  return oe(t, "projectSpentUsd");
}
const Kc = A([
  "draft_clip",
  "hero_shot",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align",
  "destructive_edit"
]), Xi = g({
  stepId: n().min(1),
  kind: Kc,
  labelZh: n().min(1),
  targetClipIds: k(n().min(1)).default([]),
  prompt: n().default(""),
  assetLockIds: k(n().min(1)).default([]),
  seedAnchor: h().int().nullable().optional(),
  clipDurationSec: h().finite().min(0).default(5),
  upstreamAudioHash: n().optional(),
  params: q(n(), fe()).optional(),
  externalProviderId: n().min(1).optional(),
  externalUnitPriceUsd: h().finite().min(0).nullable().optional(),
  externalHealthy: y().optional(),
  baselinePaidCostUsd: h().finite().min(0).optional(),
  estimatedDurationSec: h().finite().min(0).optional(),
  reversible: y().optional(),
  enabledByUser: y().optional()
}), zc = g({
  planId: n().min(1).optional(),
  projectPath: n().min(1).default("project.ovs.json"),
  steps: k(Xi).min(1),
  offlineMode: y().optional(),
  permissionMode: Bt.optional(),
  budgetGuard: tt.optional(),
  pausedNodeId: n().min(1).optional(),
  orcaNativeNeedsYouSync: y().optional(),
  timestampIso: n().min(1).optional()
}), qc = /* @__PURE__ */ new Set([
  "draft_clip",
  "beat_analysis",
  "color_grade",
  "local_tts",
  "audio_mix",
  "subtitle_align"
]);
function Ro(e, t = {}) {
  const o = t.budgetGuard ?? Ut, a = t.pausedNodeId ?? e.steps.find((f) => f.routeTier === "external_paid_hero" || !f.reversible)?.stepId ?? e.steps[0]?.stepId ?? "node_execution_plan", r = e.steps.some((f) => f.priceUnknown), s = e.steps.some((f) => f.offlineUnavailable), c = t.createdAtIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (e.pauseReason === "DESTRUCTIVE_STEP")
    return Se.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: a,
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
      createdAtIso: c
    });
  if (e.pauseReason === "BUDGET_CAP_EXCEEDED") {
    const f = no(
      e.projectSpentSoFarUsd + e.totalEstimatedCostUsd
    ), I = no(
      Math.max(o.runCostCapUsd + 1, e.totalEstimatedCostUsd + 0.5)
    );
    return Se.parse({
      decisionId: `needs_${e.planId}`,
      triggerKind: "budget_cap_exceeded",
      pausedNodeId: a,
      contextSummaryZh: `本次预估 $${e.totalEstimatedCostUsd.toFixed(2)}（项目累计 $${f.toFixed(2)}）超出上限（单次 $${o.runCostCapUsd.toFixed(2)} / 项目 $${o.projectCostCapUsd.toFixed(2)}），已自动切回“生成前先询问”并保留已完成步骤。`,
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
  const i = e.steps.filter((f) => f.cacheHit).length, d = e.steps.filter(
    (f) => f.routeTier === "local_zero_cost" && !f.cacheHit
  ).length, l = e.steps.filter(
    (f) => f.routeTier === "external_paid_hero" && f.enabledByUser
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
  return Se.parse({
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
function Wc(e, t) {
  const o = Date.now(), a = zc.parse(t), r = a.permissionMode ?? e.permissionMode ?? "ask_before_generating", s = tt.parse(
    a.budgetGuard ?? e.budgetGuard ?? Ut
  ), c = ao(e.costLedger), i = oe(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = e.stepFingerprintCache ?? [], l = /* @__PURE__ */ new Map();
  for (const C of d)
    l.set(C.fingerprintSha256, C);
  const m = Date.now(), p = [];
  let u = 0, f = 0;
  for (const C of a.steps) {
    const D = jc({
      normalizedPrompt: C.prompt,
      assetLockIds: C.assetLockIds,
      seedAnchor: C.seedAnchor ?? null,
      clipDurationSec: C.clipDurationSec,
      upstreamAudioHash: C.upstreamAudioHash,
      params: C.params
    }), P = l.get(D), K = C.reversible ?? C.kind !== "destructive_edit", U = C.enabledByUser ?? !0, O = C.estimatedDurationSec ?? Math.max(1, C.clipDurationSec * 0.6);
    if (P && C.kind !== "destructive_edit") {
      const ne = P.savedBaselineCostUsd > 0 ? P.savedBaselineCostUsd : C.baselinePaidCostUsd ?? C.externalUnitPriceUsd ?? 0.35;
      f += ne, p.push(
        Je.parse({
          stepId: C.stepId,
          labelZh: C.labelZh,
          targetClipIds: C.targetClipIds.length > 0 ? C.targetClipIds : P.targetClipIds,
          routeTier: "cached_reuse",
          providerId: P.providerId,
          cacheHit: !0,
          inputFingerprintSha256: D,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !0,
          enabledByUser: U,
          assetLockIds: C.assetLockIds.length > 0 ? C.assetLockIds : P.assetLockIds,
          ...C.seedAnchor !== void 0 && C.seedAnchor !== null ? { seedAnchor: C.seedAnchor } : P.seedAnchor !== null ? { seedAnchor: P.seedAnchor } : {}
        })
      );
      continue;
    }
    if (qc.has(C.kind)) {
      const ne = C.baselinePaidCostUsd ?? 0.15;
      f += ne, p.push(
        Je.parse({
          stepId: C.stepId,
          labelZh: C.labelZh,
          targetClipIds: C.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.zero-cost",
          cacheHit: !1,
          inputFingerprintSha256: D,
          estimatedCostUsd: 0,
          estimatedDurationSec: O,
          reversible: K,
          enabledByUser: U,
          ...C.assetLockIds.length > 0 ? { assetLockIds: C.assetLockIds } : {},
          ...C.seedAnchor !== void 0 && C.seedAnchor !== null ? { seedAnchor: C.seedAnchor } : {}
        })
      );
      continue;
    }
    if (C.kind === "destructive_edit") {
      p.push(
        Je.parse({
          stepId: C.stepId,
          labelZh: C.labelZh,
          targetClipIds: C.targetClipIds,
          routeTier: "local_zero_cost",
          providerId: "ovs.local.timeline",
          cacheHit: !1,
          inputFingerprintSha256: D,
          estimatedCostUsd: 0,
          estimatedDurationSec: 0.2,
          reversible: !1,
          enabledByUser: U
        })
      );
      continue;
    }
    const F = C.externalProviderId ?? "mcp.external.hero-video", G = !!a.offlineMode || C.externalHealthy === !1, Y = !G && (C.externalUnitPriceUsd === void 0 || C.externalUnitPriceUsd === null), ue = G || Y ? 0 : oe(C.externalUnitPriceUsd ?? 0, "externalUnitPriceUsd");
    U && !G && (u = oe(
      u + ue,
      "totalEstimatedCostUsd"
    )), p.push(
      Je.parse({
        stepId: C.stepId,
        labelZh: C.labelZh,
        targetClipIds: C.targetClipIds,
        routeTier: "external_paid_hero",
        providerId: F,
        cacheHit: !1,
        inputFingerprintSha256: D,
        estimatedCostUsd: ue,
        estimatedDurationSec: O,
        reversible: K,
        enabledByUser: U,
        ...Y ? {
          priceUnknown: !0,
          unitPriceLabelZh: "外部按量计费（单价未知）"
        } : {},
        ...G ? {
          offlineUnavailable: !0,
          unitPriceLabelZh: "离线不可用（可降级本地 $0.00）"
        } : {},
        ...C.assetLockIds.length > 0 ? { assetLockIds: C.assetLockIds } : {},
        ...C.seedAnchor !== void 0 && C.seedAnchor !== null ? { seedAnchor: C.seedAnchor } : {}
      })
    );
  }
  const I = Date.now() - m;
  u = oe(
    u,
    "totalEstimatedCostUsd"
  ), f = no(f);
  const b = p.some((C) => C.enabledByUser && !C.reversible), v = p.some(
    (C) => C.enabledByUser && !!C.priceUnknown
  ), _ = p.some(
    (C) => C.enabledByUser && !!C.offlineUnavailable
  ), T = p.some(
    (C) => C.enabledByUser && C.routeTier === "external_paid_hero"
  ), S = be(u, s.runCostCapUsd) || be(
    c + u,
    s.projectCostCapUsd
  ) || be(
    i + u,
    s.cycleCostCapUsd
  );
  let R = !1, x;
  b ? (R = !0, x = "DESTRUCTIVE_STEP") : S ? (R = !0, x = "BUDGET_CAP_EXCEEDED") : v || _ ? (R = !0, x = "ASK_MODE_DEFAULT") : !T && u === 0 ? (R = !1, x = void 0) : r === "ask_before_generating" ? (R = !0, x = "ASK_MODE_DEFAULT") : (R = !1, x = void 0);
  const E = a.planId ?? `plan_${he(`${e.id}:${e.revision}:${p.map((C) => C.inputFingerprintSha256).join(",")}`).slice(0, 10)}`, $ = Xt.parse({
    planId: E,
    projectPath: a.projectPath,
    baseRevision: e.revision,
    permissionMode: r,
    steps: p,
    totalEstimatedCostUsd: u,
    savedByCacheAndLocalUsd: f,
    projectSpentSoFarUsd: c,
    requiresManualApproval: R,
    ...x ? { pauseReason: x } : {}
  }), N = R ? Ro($, {
    pausedNodeId: a.pausedNodeId,
    budgetGuard: s,
    orcaNativeNeedsYouSync: a.orcaNativeNeedsYouSync,
    createdAtIso: a.timestampIso
  }) : null;
  return {
    proposal: $,
    needsMeCard: N,
    elapsedMs: Date.now() - o,
    fingerprintDiffMs: I
  };
}
const Yc = g({
  plan: Xt,
  action: A(["approve_plan", "downgrade_local", "raise_cap", "cancel"]),
  stepOverrides: q(
    n().min(1),
    g({
      enabledByUser: y().optional(),
      downgradeToLocal: y().optional()
    })
  ).optional(),
  raisedRunCostCapUsd: h().finite().min(0.1).max(100).optional(),
  raisedProjectCostCapUsd: h().finite().min(0.1).max(1e5).optional(),
  raisedCycleCostCapUsd: h().finite().min(0.1).max(1e5).optional(),
  replanSteps: k(Xi).optional(),
  tokenTtlMs: h().int().min(1).max(36e5).optional(),
  timestampIso: n().min(1).optional()
});
function Ef(e, t) {
  const o = Yc.parse(t), a = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString();
  if (o.action === "cancel")
    return {
      ok: !0,
      cancelled: !0,
      messageZh: "已取消本次付费生成计划，原有时间线与已完成素材保持不变。"
    };
  if (e.revision !== o.plan.baseRevision) {
    let C, D;
    if (o.replanSteps && o.replanSteps.length > 0) {
      const P = Wc(e, {
        projectPath: o.plan.projectPath,
        steps: o.replanSteps,
        permissionMode: "ask_before_generating",
        timestampIso: a
      });
      C = P.proposal, D = P.needsMeCard ?? Ro(C, { createdAtIso: a });
    } else
      C = Xt.parse({
        ...o.plan,
        planId: `${o.plan.planId}_rev${e.revision}`,
        baseRevision: e.revision,
        projectSpentSoFarUsd: ao(e.costLedger),
        requiresManualApproval: !0,
        pauseReason: "ASK_MODE_DEFAULT"
      }), D = Ro(C, {
        createdAtIso: a
      });
    return {
      ok: !1,
      statusCode: 409,
      code: "STALE_REVISION_REPLAN_REQUIRED",
      messageZh: `工程版本已从 r${o.plan.baseRevision} 更新到 r${e.revision}，已自动重算预估成本，请确认新计划后再扣费。`,
      replannedProposal: C,
      needsMeCard: D
    };
  }
  const r = tt.parse(
    e.budgetGuard ?? Ut
  );
  let s;
  if (o.action === "raise_cap") {
    const C = o.raisedRunCostCapUsd ?? Math.ceil(
      Math.max(r.runCostCapUsd + 1, o.plan.totalEstimatedCostUsd + 0.5) * 100
    ) / 100, D = o.raisedProjectCostCapUsd ?? Math.max(
      r.projectCostCapUsd,
      C,
      Math.ceil((o.plan.projectSpentSoFarUsd + C) * 100) / 100
    ), P = o.raisedCycleCostCapUsd ?? Math.max(
      r.cycleCostCapUsd,
      D,
      Math.ceil(
        (Math.max(e.cycleSpentUsd ?? 0, o.plan.projectSpentSoFarUsd) + C) * 100
      ) / 100
    );
    s = tt.parse({
      ...r,
      runCostCapUsd: C,
      projectCostCapUsd: D,
      cycleCostCapUsd: P,
      autoFallbackToAskOnCap: !0
    });
  }
  const c = s ?? r;
  let i = 0, d = 0;
  const l = o.plan.steps.map((C) => {
    const D = o.stepOverrides?.[C.stepId], P = o.action === "downgrade_local" || !!D?.downgradeToLocal, K = D?.enabledByUser ?? C.enabledByUser, U = ut(
      C.estimatedCostUsd,
      `step[${C.stepId}].estimatedCostUsd`
    );
    return P && C.routeTier === "external_paid_hero" ? (d += U, Je.parse({
      ...C,
      routeTier: "local_zero_cost",
      providerId: "ovs.local.zero-cost",
      estimatedCostUsd: 0,
      priceUnknown: void 0,
      offlineUnavailable: void 0,
      unitPriceLabelZh: void 0,
      enabledByUser: K
    })) : (K && C.routeTier === "external_paid_hero" && (i = oe(i + U, "totalCost")), Je.parse({
      ...C,
      estimatedCostUsd: oe(U, "stepEstimated"),
      enabledByUser: K
    }));
  });
  if (l.some((C) => C.enabledByUser && C.offlineUnavailable))
    return {
      ok: !1,
      statusCode: 400,
      code: "OFFLINE_STEP_REQUIRES_DOWNGRADE",
      messageZh: "包含离线不可用的外部步骤，请先一键降级为本地 $0.00 通道。"
    };
  const m = ao(e.costLedger), p = oe(
    Math.max(e.cycleSpentUsd ?? 0, m),
    "cycleSpentUsd"
  ), u = oe(
    m + i,
    "projectedTotal"
  ), f = oe(
    p + i,
    "projectedCycleTotal"
  );
  if (be(i, c.runCostCapUsd) || be(u, c.projectCostCapUsd) || be(f, c.cycleCostCapUsd)) {
    const C = Xt.parse({
      ...o.plan,
      steps: l,
      totalEstimatedCostUsd: i,
      savedByCacheAndLocalUsd: no(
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
      needsMeCard: Ro(C, {
        budgetGuard: c,
        createdAtIso: a
      })
    };
  }
  const I = Xt.parse({
    ...o.plan,
    steps: l,
    totalEstimatedCostUsd: i,
    savedByCacheAndLocalUsd: no(
      o.plan.savedByCacheAndLocalUsd + d
    ),
    requiresManualApproval: !1,
    pauseReason: void 0
  }), b = I.steps.filter((C) => C.enabledByUser), v = b.map((C) => C.stepId), _ = {};
  for (const C of b)
    _[C.stepId] = C.routeTier === "external_paid_hero" ? C.estimatedCostUsd : 0;
  Pa += 1;
  const T = Number.isFinite(Date.parse(a)) ? Date.parse(a) : Date.now(), S = o.tokenTtlMs ?? Fc, R = new Date(T + S).toISOString(), E = {
    tokenId: `apv_${he(`${e.id}:${I.planId}:${I.baseRevision}:${v.join(",")}:${a}:${Pa}`).slice(0, 16)}`,
    planId: I.planId,
    projectId: e.id,
    baseRevision: I.baseRevision,
    approvedStepIds: v,
    approvedStepLimits: _,
    maxApprovedCostUsd: i,
    approvedBy: "human_manual",
    issuedAtIso: a,
    expiresAt: R
  }, $ = Yi(E), N = kn(
    Wi.parse({
      ...E,
      signature: $
    })
  );
  return Gc(N), {
    ok: !0,
    approvedPlan: I,
    approvalToken: N,
    ...s ? { updatedBudgetGuard: s } : {}
  };
}
function ho(e, t, o, a) {
  return {
    allowed: !1,
    statusCode: 402,
    code: "BUDGET_CAP_EXCEEDED",
    messageZh: `${o}，已触发安全熔断并自动切回「生成前先询问」。`,
    fallbackPermissionMode: "ask_before_generating",
    needsMeCard: Se.parse({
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
      createdAtIso: a
    })
  };
}
function Xc(e, t) {
  if (!e)
    return { valid: !1, reasonZh: "缺少人工审批令牌" };
  const o = Wi.safeParse(e);
  if (!o.success)
    return { valid: !1, reasonZh: "审批令牌结构无效或签名缺失" };
  const a = o.data, r = Tt.get(a.tokenId);
  if (!r)
    return { valid: !1, reasonZh: "审批令牌未经授权签发（疑似伪造或未知令牌）" };
  const { signature: s, ...c } = a, i = Yi(c);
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
  if (m === void 0 || be(t.stepEstimatedCostUsd, m))
    return {
      valid: !1,
      reasonZh: `步骤预估费用 $${t.stepEstimatedCostUsd.toFixed(2)} 超出令牌单步授权上限 $${(m ?? 0).toFixed(2)}（禁止成本膨胀）`
    };
  if (be(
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
function Jc(e) {
  const t = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), o = typeof e.planId == "string" && e.planId.length > 0 ? e.planId : "plan_unknown", a = typeof e.step?.stepId == "string" && e.step.stepId.length > 0 ? e.step.stepId : "step_unknown", r = tt.safeParse(e.budgetGuard);
  if (!r.success)
    return ho(
      o,
      a,
      "预算上限配置包含非法或负数金额",
      t
    );
  const s = r.data, c = Je.safeParse(e.step);
  if (!c.success)
    return ho(
      o,
      a,
      "步骤费用或结构参数包含非法值（NaN/Infinity/负数）",
      t
    );
  const i = c.data;
  if (!mt(e.runSpentSoFarUsd) || !mt(e.projectSpentSoFarUsd) || e.cycleSpentSoFarUsd !== void 0 && !mt(e.cycleSpentSoFarUsd))
    return ho(
      o,
      i.stepId,
      "累计花费金额包含非法非有限值或负数（NaN/Infinity/负数）",
      t
    );
  if (typeof e.stepRetryCount != "number" || !Number.isInteger(e.stepRetryCount) || e.stepRetryCount < 0)
    return ho(
      o,
      i.stepId,
      "重试计数参数非法（非有限或负数）",
      t
    );
  const d = Bt.safeParse(
    e.permissionMode
  ), l = d.success ? d.data : "ask_before_generating";
  if (i.routeTier !== "external_paid_hero")
    return {
      allowed: !0,
      approvedBy: l === "generate_without_asking" ? "auto_within_budget_cap" : "human_manual"
    };
  const m = Xc(e.approvalToken, {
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
      needsMeCard: Se.parse({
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
      needsMeCard: Se.parse({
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
      needsMeCard: Se.parse({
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
  const p = e.runSpentSoFarUsd + i.estimatedCostUsd, u = e.projectSpentSoFarUsd + e.runSpentSoFarUsd + i.estimatedCostUsd, I = Math.max(
    e.cycleSpentSoFarUsd ?? 0,
    e.projectSpentSoFarUsd
  ) + e.runSpentSoFarUsd + i.estimatedCostUsd;
  if (be(p, s.runCostCapUsd) || be(u, s.projectCostCapUsd) || be(I, s.cycleCostCapUsd)) {
    const b = Math.ceil(
      Math.max(s.runCostCapUsd + 1, p + 0.5) * 100
    ) / 100;
    return {
      allowed: !1,
      statusCode: 402,
      code: "BUDGET_CAP_EXCEEDED",
      messageZh: `执行步骤「${i.labelZh}」将使本次花费达 $${p.toFixed(2)}（项目累计 $${u.toFixed(2)} / 周期累计 $${I.toFixed(2)}），超过预算上限（单次 $${s.runCostCapUsd.toFixed(2)} / 项目 $${s.projectCostCapUsd.toFixed(2)} / 周期 $${s.cycleCostCapUsd.toFixed(2)}）；已自动熔断、保留已完成步骤并切回「生成前先询问」。`,
      fallbackPermissionMode: "ask_before_generating",
      needsMeCard: Se.parse({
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
            labelZh: `提高本次上限至 $${b.toFixed(2)} 并继续`,
            actionType: "raise_cap",
            payload: { runCostCapUsd: b }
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
async function Rf(e, t, o) {
  const a = o.nowIso ?? (() => (/* @__PURE__ */ new Date()).toISOString()), r = tt.parse(
    e.budgetGuard ?? Ut
  );
  let s = t.permissionMode ?? e.permissionMode ?? "ask_before_generating";
  const c = ao(e.costLedger), i = oe(
    Math.max(e.cycleSpentUsd ?? 0, c),
    "cycleSpentSoFarUsd"
  ), d = [], l = [], m = [], p = [];
  let u = 0;
  const f = `lease_${he(`${e.id}:${t.planId}:${a()}:${Math.random()}`).slice(0, 12)}`;
  try {
    for (const I of t.steps) {
      if (!I.enabledByUser)
        continue;
      if (I.cacheHit || I.routeTier === "cached_reuse") {
        l.push(I.stepId), d.push(I.stepId);
        continue;
      }
      let b = 0;
      for (; ; ) {
        const v = Jc({
          permissionMode: s,
          budgetGuard: r,
          step: I,
          planId: t.planId,
          projectId: e.id,
          currentRevision: e.revision,
          runSpentSoFarUsd: u,
          projectSpentSoFarUsd: c,
          cycleSpentSoFarUsd: i,
          stepRetryCount: b,
          approvalToken: o.approvalToken,
          nowIso: a(),
          retryLeaseId: f
        });
        if (!v.allowed)
          return v.fallbackPermissionMode && (s = v.fallbackPermissionMode), {
            ok: !1,
            haltedReasonCode: v.code,
            statusCode: v.statusCode,
            messageZh: v.messageZh,
            completedStepIds: d,
            skippedCachedStepIds: l,
            newLedgerEntries: m,
            newCacheEntries: p,
            nextPermissionMode: s,
            needsMeCard: v.needsMeCard,
            totalRunSpentUsd: oe(u, "totalRunSpentUsd")
          };
        const _ = await o.executeStep(I, b);
        if (_.ok) {
          const T = a(), S = _.actualCostUsd !== void 0 ? _.actualCostUsd : I.routeTier === "external_paid_hero" ? I.estimatedCostUsd : 0;
          if (!mt(S))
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
              needsMeCard: Se.parse({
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
              totalRunSpentUsd: oe(u, "totalRunSpentUsd")
            };
          const R = I.routeTier === "external_paid_hero" ? oe(S, "actualCostUsd") : 0, x = oe(
            u + R,
            "runSpentUsd"
          ), E = oe(
            c + x,
            "projectSpentUsd"
          );
          m.push(
            zi.parse({
              entryId: `led_${he(`${t.planId}:${I.stepId}:${T}:${m.length}`).slice(0, 12)}`,
              planId: t.planId,
              stepId: I.stepId,
              providerId: I.providerId,
              estimatedCostUsd: I.estimatedCostUsd,
              actualCostUsd: R,
              approvedBy: v.approvedBy,
              createdAtIso: T
            })
          ), p.push(
            qi.parse({
              stepId: I.stepId,
              targetClipIds: I.targetClipIds,
              fingerprintSha256: I.inputFingerprintSha256,
              providerId: I.providerId,
              outputUri: _.outputUri ?? `ovs://cache/${I.stepId}/${I.inputFingerprintSha256.slice(0, 12)}.mov`,
              assetLockIds: I.assetLockIds ?? [],
              seedAnchor: I.seedAnchor ?? null,
              savedBaselineCostUsd: R > 0 ? R : 0.35,
              cachedAtIso: T
            })
          ), d.push(I.stepId), u = x;
          const $ = oe(
            i + u,
            "cycleSpentUsd"
          );
          if (be(u, r.runCostCapUsd) || be(E, r.projectCostCapUsd) || be($, r.cycleCostCapUsd)) {
            s = "ask_before_generating";
            const N = Math.ceil(
              Math.max(r.runCostCapUsd + 1, u + 0.5) * 100
            ) / 100;
            return {
              ok: !1,
              haltedReasonCode: "BUDGET_CAP_EXCEEDED",
              statusCode: 402,
              messageZh: `步骤「${I.labelZh}」实际结算花费 $${R.toFixed(2)} 使本次累计达 $${u.toFixed(2)}（项目累计 $${E.toFixed(2)}），已超出预算上限；已完成产物已缓存保留，后续步骤已熔断停止并切回「生成前先询问」。`,
              completedStepIds: d,
              skippedCachedStepIds: l,
              newLedgerEntries: m,
              newCacheEntries: p,
              nextPermissionMode: s,
              needsMeCard: Se.parse({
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
                createdAtIso: T
              }),
              totalRunSpentUsd: u
            };
          }
          break;
        }
        if (b += 1, I.routeTier !== "external_paid_hero" && b > r.maxRetriesPerStep) {
          s = "ask_before_generating";
          const T = a();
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
            needsMeCard: Se.parse({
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
            totalRunSpentUsd: oe(u, "totalRunSpentUsd")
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
      totalRunSpentUsd: oe(u, "totalRunSpentUsd")
    };
  } finally {
    Hc(
      o.approvalToken?.tokenId,
      f
    );
  }
}
function Qc(e) {
  return e >= 0.9 ? "red" : e >= 0.7 ? "amber" : "green";
}
function nn(e, t, o, a) {
  const r = ut(t, `${e}.capUsd`), s = ut(o, `${e}.spentUsd`), c = ut(a, `${e}.reservedUsd`), i = oe(
    s + c,
    `${e}.effectiveUsedUsd`
  ), d = oe(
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
    tone: Qc(l)
  });
}
function xf(e) {
  const t = tt.parse(
    e.budgetGuard ?? Ut
  ), o = e.runSpentUsd ?? 0, a = e.projectSpentUsd ?? 0, r = Math.max(e.cycleSpentUsd ?? 0, a), s = e.activeReservedUsd ?? 0;
  return Object.freeze({
    cyclePeriod: t.cyclePeriod,
    run: nn("run", t.runCostCapUsd, o, s),
    project: nn(
      "project",
      t.projectCostCapUsd,
      a,
      s
    ),
    cycle: nn("cycle", t.cycleCostCapUsd, r, s)
  });
}
const el = g({
  schemaVersion: A(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: y().default(!0),
  includeMarkers: y().default(!0),
  prettyPrint: y().default(!0)
}), tl = g({
  version: A(["1.10", "1.11"]).default("1.10"),
  targetApp: A(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: A(["relative", "absolute"]).default("relative"),
  includeSubtitles: y().default(!0)
}), ol = g({
  container: A(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: A(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: A(["aac", "pcm_s16le"]).default("aac"),
  width: h().int().positive(),
  height: h().int().positive(),
  fps: h().finite().positive(),
  bitrateKbps: h().int().positive().default(18e3),
  pixelFormat: A(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: n().min(1)
}), nl = A(["otio", "fcpxml", "local-render"]), al = g({
  id: n().min(1),
  projectId: n().min(1),
  projectRevision: W,
  format: nl,
  range: Re.optional(),
  otio: el.optional(),
  fcpxml: tl.optional(),
  localRender: ol.optional(),
  createdAt: n().min(1)
}).superRefine((e, t) => {
  e.format === "otio" && !e.otio && t.addIssue({
    code: j.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), e.format === "fcpxml" && !e.fcpxml && t.addIssue({
    code: j.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), e.format === "local-render" && !e.localRender && t.addIssue({
    code: j.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), se = h().finite().int().nonnegative(), ot = h().finite().int().positive(), il = A(["select", "blade"]), sl = A([
  "video",
  "take",
  "audio",
  "subtitle"
]);
g({
  activeTool: il,
  snappingEnabled: y(),
  snapTolerancePx: h().finite().positive(),
  zoomPxPerSec: h().finite().positive(),
  playheadFrame: se,
  selectedClipIds: k(n().min(1)),
  hoveredBladeFrame: se.nullable(),
  activeSnapGuideFrame: se.nullable(),
  inlineEditingSubtitleId: n().min(1).nullable()
}).strict();
const rl = g({
  op: M("split_clip"),
  trackId: n().min(1),
  clipId: n().min(1),
  atFrame: se
}).strict(), dl = g({
  op: M("move_clip"),
  clipId: n().min(1),
  targetTrackId: n().min(1),
  newStartFrame: se
}).strict(), cl = g({
  op: M("trim_clip"),
  clipId: n().min(1),
  edge: A(["in", "out"]),
  newFrame: se
}).strict(), ll = g({
  op: M("ripple_delete_clip"),
  trackId: n().min(1),
  clipId: n().min(1)
}).strict(), ml = g({
  op: M("insert_clip"),
  trackId: n().min(1),
  mediaAssetId: n().min(1),
  atFrame: se,
  durationFrames: ot,
  mode: A(["insert", "append"])
}).strict(), ul = g({
  op: M("close_gaps"),
  trackId: n().min(1)
}).strict(), pl = g({
  op: M("snap_to_beats"),
  trackId: n().min(1),
  clipIds: k(n().min(1)).optional(),
  beatKind: A(["downbeat", "all"]).optional()
}).strict(), fl = g({
  op: M("upsert_subtitle_cue"),
  cueId: n().min(1).optional(),
  startFrame: se,
  endFrame: ot,
  text: n().trim().min(1)
}).strict(), hl = g({
  op: M("toggle_track"),
  trackId: n().min(1),
  flag: A(["solo", "mute", "locked", "hidden"]),
  value: y()
}).strict(), gl = De("op", [
  rl,
  dl,
  cl,
  ll,
  ml,
  ul,
  pl,
  fl,
  hl
]), Ji = gl.superRefine((e, t) => {
  e.op === "upsert_subtitle_cue" && e.endFrame <= e.startFrame && t.addIssue({
    code: j.custom,
    message: "endFrame must be strictly greater than startFrame",
    path: ["endFrame"]
  });
}), Il = g({
  clipId: n().min(1),
  label: n().min(1),
  mediaAssetId: n().min(1),
  startFrame: se,
  endFrame: ot,
  sourceInFrame: se,
  sourceOutFrame: ot
}).strict(), _l = g({
  trackId: n().min(1),
  kind: sl,
  name: n().min(1),
  solo: y(),
  mute: y(),
  locked: y(),
  hidden: y(),
  clips: k(Il)
}).strict(), Sl = g({
  cueId: n().min(1),
  startFrame: se,
  endFrame: ot,
  text: n().min(1)
}).strict(), vl = g({
  frame: se,
  kind: A(["downbeat", "beat"]),
  strength: h().finite().min(0).max(1)
}).strict(), bl = g({
  mediaAssetId: n().min(1),
  label: n().min(1),
  kind: A(["video", "image", "audio"]),
  durationFrames: ot
}).strict(), kl = g({
  trackId: n().min(1),
  startFrame: se,
  endFrame: ot
}).strict(), yl = g({
  id: n().min(1),
  name: n().min(1),
  trackCount: se,
  clipCount: se,
  durationSeconds: h().finite().min(0)
}).strict(), Cl = g({
  projectPath: n().min(1).nullable(),
  revision: W,
  fps: h().finite().positive(),
  durationFrames: ot,
  playheadFrame: se,
  selectedClipIds: k(n().min(1)),
  tracks: k(_l),
  subtitles: k(Sl),
  beatMarkers: k(vl),
  availableMedia: k(bl),
  gapsDetected: k(kl),
  activeTimelineId: n().min(1).optional(),
  activeTimelineName: n().min(1).optional(),
  timelines: k(yl).optional()
}).strict();
g({
  projectPath: n().min(1).nullable().optional()
}).strict();
const Al = g({
  projectPath: n().min(1).optional(),
  expectedRevision: W,
  botId: n().min(1),
  role: Zo,
  mode: M("propose_only"),
  targetAnchor: lo,
  actionBubbleZh: n().trim().min(1),
  operations: k(Ji).min(1),
  nowIso: n().min(1).optional()
}).strict(), Tl = g({
  valid: y(),
  gapCount: se,
  overlapCount: se,
  outOfBoundsCount: se
}).strict(), Qi = g({
  proposalId: n().min(1),
  expectedRevision: W,
  botId: n().min(1),
  role: Zo,
  mode: M("propose_only"),
  targetAnchor: lo,
  actionBubbleZh: n().min(1),
  operations: k(Ji).min(1),
  requiresNeedsMe: y(),
  needsMeDecisionId: n().min(1).optional(),
  appliedToMainTrack: M(!1),
  selfQc: Tl,
  createdAtIso: n().min(1)
}).strict(), Gn = A([
  "fal",
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
A([
  "image",
  "video",
  "motion_graphic"
]);
const Hn = A(["image", "video", "audio", "3d"]), es = A(["single", "multi_model"]), ts = A([
  "electron_safe_storage_keychain",
  "env_fallback_readonly"
]), os = A([
  "unverified",
  "ok",
  "invalid_key",
  "network_error"
]), El = A([
  "available",
  "permission_required",
  "unsupported",
  "invalid_key",
  "network_error",
  "unavailable"
]), ns = g({
  providerId: Gn,
  status: El,
  amount: h().finite().optional(),
  unit: A(["usd", "credits"]).optional(),
  currency: n().max(16).optional(),
  approxUsd: h().finite().optional(),
  formattedLabel: n().min(1).max(120),
  hintZh: n().max(300).optional(),
  checkedAtIso: n().min(1).max(64)
}).strict();
g({
  providerId: Gn,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: ts,
  encryptedBlobBase64: n().min(1),
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: os,
  lastBalance: ns.optional()
}).strict();
g({
  providerId: Gn,
  keyAlias: n().trim().min(1).max(80),
  maskedPreview: n().min(1).max(64),
  storageBackend: ts,
  lastVerifiedAtIso: n().min(1).optional(),
  verifyStatus: os,
  lastBalance: ns.optional()
}).strict();
const as = A([
  "photoreal",
  "typography",
  "product_sku",
  "cinematic_motion",
  "fast_draft"
]), Rl = /^[a-z0-9-]+\/[a-z0-9._/-]+$/, $a = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function xl(e) {
  if (typeof e != "string" || e.length < 3 || e.length > 160 || $a.has(e) || !Rl.test(e) || e.includes("..") || e.includes("//") || e.startsWith("-") || e.startsWith("/") || e.endsWith("/") || e.endsWith("."))
    return !1;
  const t = e.split("/");
  if (t.length < 2) return !1;
  for (const o of t)
    if (o.length === 0 || o === "." || o === ".." || o.startsWith(".") || o.endsWith(".") || $a.has(o))
      return !1;
  return !0;
}
const pt = n().refine(
  xl,
  "fal endpointId must match /^[a-z0-9-]+\\/[a-z0-9-/_]+$/ without traversal, empty segments, query strings, or control characters"
), jn = A([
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
]), Ml = g({
  q: n().trim().max(256).optional(),
  modality: Hn.optional(),
  category: jn.optional(),
  limit: h().int().min(1).max(100).optional(),
  cursor: n().min(1).max(2048).optional(),
  includePricing: y().optional()
}).strict(), is = A(["fal_platform_api", "offline_preset_catalog"]), Nl = g({
  endpointId: pt,
  displayName: n().trim().min(1).max(120),
  category: jn,
  modality: Hn,
  description: n(),
  status: n(),
  tags: k(n()),
  thumbnailUrl: n().url().optional(),
  modelUrl: n().url().optional(),
  licenseType: n().optional(),
  kind: n().optional(),
  unitPriceUsd: h().finite().nonnegative().optional(),
  pricingUnit: n().optional(),
  source: is
}).strict();
g({
  models: k(Nl),
  nextCursor: n().nullable(),
  hasMore: y(),
  source: is,
  pricingAvailable: y(),
  notice: n().optional()
}).strict();
const Go = g({
  modelId: pt,
  displayName: n().trim().min(1).max(120),
  modality: Hn,
  category: jn.optional(),
  isCustomEndpoint: y(),
  supportsImageToVideo: y(),
  estimatedUnitCostUsd: h().finite().min(0).max(100).nullable(),
  unitPriceUsd: h().finite().nonnegative().optional(),
  pricingUnit: n().optional(),
  typicalLatencySec: h().finite().positive().max(600),
  strengthTags: k(as).min(1)
}).strict(), Kn = g({
  localMotionGraphicAlwaysOn: M(!0).default(!0),
  preferMotionGraphicForGraphics: y().default(!0),
  allowAllProviderModels: y().default(!0),
  pinnedFavoriteModelIds: k(pt).default([]),
  blockedModelIds: k(pt).default([]),
  enabledModelIds: k(pt).default([
    "fal-ai/flux-pro/v1.1",
    "fal-ai/kling-video/v2/master/image-to-video"
  ]),
  customFalEndpoints: k(Go).default([]),
  defaultDispatchMode: es.default("single"),
  maxConcurrentCompareModels: h().int().min(1).max(3).default(2)
}).strict(), ss = A([
  "title_typography",
  "infographic_motion",
  "brand_endcard",
  "still_reference",
  "live_video_hero"
]), Ol = A([
  "local_motion_graphic_ae",
  "fal_single",
  "fal_multi_model_compare"
]), nt = g({
  shotId: n().min(1),
  shotSemanticClass: ss,
  chosenChannel: Ol,
  selectedModelIds: k(pt),
  estimatedCostUsd: h().finite().min(0),
  pricingUnknown: M(!0).optional(),
  rationaleZh: n().min(1)
}).strict(), Pl = A([
  "IN_QUEUE",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "CANCELLED"
]);
g({
  jobId: n().min(1),
  endpointId: pt,
  requestId: n().min(1),
  status: Pl,
  queuePosition: h().int().min(0).optional(),
  statusUrl: n().min(1),
  responseUrl: n().min(1),
  cancelUrl: n().min(1),
  downloadedLocalPath: n().min(1).optional()
}).strict();
const zn = "alibaba/happy-wan/", qn = A([
  "text-to-video",
  "image-to-video",
  "reference-to-video",
  "edit-video",
  "extend-video"
]), $l = A(["480p", "720p", "1080p"]), Mf = A(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]), rs = Object.freeze({
  "480p": 0.05,
  "720p": 0.1,
  "1080p": 0.2
}), ds = "1080p", yn = 5, wl = 45;
function Wn(e) {
  return e.startsWith(zn);
}
function Yn(e) {
  if (!Wn(e)) return;
  const t = e.slice(zn.length).replace(/^prime\//, ""), o = qn.safeParse(t);
  return o.success ? o.data : void 0;
}
function Dl(e) {
  return Math.min(wl, Math.max(2, e));
}
const Ll = {
  "text-to-video": "文生视频",
  "image-to-video": "图生视频",
  "reference-to-video": "多模态参考生视频",
  "edit-video": "视频编辑",
  "extend-video": "视频续写"
}, Ho = Object.freeze(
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
    ...qn.options.map((e) => ({
      modelId: `${zn}${e}`,
      displayName: `HappyWan 4.0 · ${Ll[e]}`,
      modality: "video",
      isCustomEndpoint: !1,
      supportsImageToVideo: e === "image-to-video",
      estimatedUnitCostUsd: yn * rs[ds],
      typicalLatencySec: 60,
      strengthTags: ["cinematic_motion"]
    }))
  ].map(
    (e) => Object.freeze(
      Go.parse({
        ...e,
        strengthTags: [...e.strengthTags]
      })
    )
  )
), cs = /* @__PURE__ */ new Set([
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
function Fl(e, t) {
  if (e === void 0 || !Number.isFinite(e) || e < 0 || e > 100)
    return null;
  const o = t?.trim().toLowerCase() ?? "";
  return o === "generation" || o === "video" || o === "image" || cs.has(o) ? e : null;
}
function Bl(e, {
  durationSec: t,
  actualDurationSec: o,
  resolution: a = ds,
  catalogEntry: r
} = {}) {
  if (Yn(e)) {
    const m = o ?? Dl(
      t === void 0 || Number.isNaN(t) ? yn : t
    ), p = rs[a] * 100;
    return Math.round(m * p) / 100;
  }
  const s = r?.modelId === e ? r : Ho.find((m) => m.modelId === e);
  if (!s) return null;
  if (s.pricingUnit === void 0 && s.unitPriceUsd === void 0)
    return s.estimatedUnitCostUsd;
  const c = Fl(s.unitPriceUsd, s.pricingUnit), i = s.pricingUnit?.trim().toLowerCase() ?? "";
  if (c === null || !cs.has(i)) return c;
  const d = o ?? t ?? yn;
  if (!Number.isFinite(d) || d <= 0) return null;
  const l = c * d;
  return Number.isFinite(l) ? l : null;
}
function Ul(e) {
  const t = Yn(e.modelId);
  return t === "edit-video" || t === "extend-video" ? "video-to-video" : t === "reference-to-video" ? "image-to-video" : t || (e.modelId === "fal-ai/flux-pro/kontext" ? "image-to-image" : e.modality === "image" ? "text-to-image" : e.modelId.endsWith("/image-to-video") ? "image-to-video" : "text-to-video");
}
function Nf(e) {
  const t = Ml.parse(e), o = t.q?.toLowerCase() ?? "", a = t.limit ?? 10, r = Number(t.cursor?.match(/^preset:(\d+)$/)?.[1] ?? 0), s = "offline_preset_catalog", c = Ho.map((d) => ({
    endpointId: d.modelId,
    displayName: d.displayName,
    category: Ul(d),
    modality: d.modality,
    description: "",
    status: "active",
    tags: [...d.strengthTags],
    ...d.estimatedUnitCostUsd !== null && !Wn(d.modelId) ? {
      unitPriceUsd: d.estimatedUnitCostUsd,
      pricingUnit: "generation"
    } : {},
    source: s
  })).filter(
    (d) => (!t.modality || t.modality === d.modality) && (!t.category || t.category === d.category) && `${d.endpointId} ${d.displayName} ${d.tags.join(" ")}`.toLowerCase().includes(o)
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
const Zl = Object.freeze(
  Kn.parse({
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
function Vl(e = [], t = Ho) {
  const o = /* @__PURE__ */ new Map();
  for (const a of t)
    o.set(a.modelId, a);
  for (const a of e)
    o.set(a.modelId, Go.parse(a));
  return Array.from(o.values());
}
const Ve = Object.freeze({
  repo: "ovs-offline://github.com/kangarooking/director-skills",
  commit: "301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5",
  license: "MIT"
}), Xn = [
  "seedance-motion-studio",
  "cinematic-asset-prompts",
  "action-fight-prompt",
  "emotion-performance-director",
  "travel-skill",
  "travel-photo-to-video"
], Gl = A(Xn), Hl = [
  ...Xn,
  "ovs-studio-operator",
  "ovs-cinematic-taste",
  "ovs-brand-15s",
  "ovs-beat-tighten",
  "ovs-caption-polish"
], wa = A(Hl), jl = g({
  repo: M(Ve.repo),
  commit: M(Ve.commit),
  license: M(Ve.license)
}).strict(), Kl = g({
  skillId: Gl,
  labelZh: n().min(1).max(64),
  descriptionZh: n().min(1).max(200),
  category: M("director"),
  triggerPromptZh: n().min(1).max(320),
  recommendedRoles: k(n().min(1)).min(1),
  upstreamSource: jl
}).strict(), zl = [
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
    upstreamSource: Ve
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
    upstreamSource: Ve
  },
  {
    skillId: "action-fight-prompt",
    labelZh: "动作打戏分时序提示词",
    descriptionZh: "按 2–3 秒因果链、环境反馈与资产锁定设计电影级打斗与追逐提示词",
    category: "director",
    triggerPromptZh: "请使用 action-fight-prompt 为当前动作片段设计 2–3 秒分时序因果链与环境反馈提示词",
    recommendedRoles: ["storyboard-visual", "producer-director"],
    upstreamSource: Ve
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
    upstreamSource: Ve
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
    upstreamSource: Ve
  },
  {
    skillId: "travel-photo-to-video",
    labelZh: "旅拍照片首帧图生视频",
    descriptionZh: "将 1–10 张真实旅拍照片智能排序并生成统一视觉母版与逐镜克制运镜提示词",
    category: "director",
    triggerPromptZh: "请使用 travel-photo-to-video 为上传的旅拍照片规划推荐分镜顺序、统一视觉母版与逐镜首帧图生视频提示词",
    recommendedRoles: ["storyboard-visual", "visual-pack-partner"],
    upstreamSource: Ve
  }
], jo = Object.freeze(
  zl.map((e) => {
    const t = Kl.parse(e);
    return Object.freeze({
      ...t,
      recommendedRoles: Object.freeze([
        ...t.recommendedRoles
      ]),
      upstreamSource: Object.freeze({ ...t.upstreamSource })
    });
  })
), ls = new Map(jo.map((e) => [e.skillId, e]));
function ql(e) {
  return ls.has(e);
}
function Of(e) {
  return ls.get(e);
}
function Pf(e) {
  return jo.filter(
    (t) => t.recommendedRoles.includes(e)
  );
}
const Wl = [...Xn].sort((e, t) => t.length - e.length).map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), Yl = new RegExp(
  `(?:^|[\\s/])(${Wl})(?=$|[\\s,，。.:：;；!?！？)）\\]】])`
);
function $f(e) {
  if (!e) return;
  const o = Yl.exec(e)?.[1];
  return o && ql(o) ? o : void 0;
}
const ms = Object.freeze([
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
function Ke(e) {
  for (const t of ms)
    if (t.test(e))
      return !0;
  return !1;
}
const Xl = /-----BEGIN\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----(?:(?!-----BEGIN)[\s\S]){0,16384}?-----END\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----/gi, Jl = /-----BEGIN\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----[ \t]{0,64}(?:[\r\n]{1,8}[A-Za-z0-9+/=:-]{16,}){0,64}/gi, Ql = /-----END\s{1,8}[A-Z0-9 ]{0,48}PRIVATE KEY(?:\s{1,8}BLOCK)?-----/gi, em = /(?<![A-Za-z0-9_.-])(["']?[A-Za-z0-9_.-]{0,64}(?:api[_-]?key|fal[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]{0,64}["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi, tm = Object.freeze([
  ...ms.map(
    (e) => new RegExp(
      e.source,
      e.flags.includes("g") ? e.flags : `${e.flags}g`
    )
  ),
  em
]);
function we(e) {
  if (!e) return e;
  let t = e.replace(Xl, "[REDACTED]").replace(Jl, "[REDACTED]").replace(Ql, "[REDACTED]");
  for (const o of tm)
    o.lastIndex = 0, t = t.replace(o, "[REDACTED]");
  return t;
}
const te = n().trim().min(1).max(160), Jt = n().trim().min(1).max(200), go = n().trim().min(1).max(2e3), Et = h().int().min(0).max(10368e3), Qt = h().finite().min(0).max(86400), xo = { startFrame: Et.optional(), startSec: Qt.optional() }, an = { durationFrames: Et.min(1).optional(), durationSec: Qt.gt(0).optional() }, Io = { clipId: te.optional(), trackId: te.optional(), clipIndex: h().int().min(0).max(1e5).optional() }, sn = Ee([pi, M("cross_dissolve")]), Da = q(te, Ee([h().finite().min(-1e5).max(1e5), y(), Jt])).refine((e) => Object.keys(e).length <= 20, "最多 20 个参数").optional(), Jn = g({
  type: M("import_local_media"),
  filePath: n().min(1).max(4096),
  targetTrack: te.optional(),
  ...xo,
  title: Jt.optional(),
  replaceTrack: y().optional()
}).strict(), om = Jn.omit({ type: !0 }).extend({
  requestId: n().uuid(),
  fileName: n(),
  parentDir: n(),
  sizeBytes: h().int().nonnegative(),
  mediaKind: A(["video", "audio", "image"])
}).strict(), Cn = De("type", [
  g({
    type: M("set_project_meta"),
    title: Jt.optional(),
    fps: h().finite().min(12).max(120).optional(),
    width: h().int().min(256).max(7680).optional(),
    height: h().int().min(256).max(7680).optional()
  }).strict(),
  g({
    type: M("add_shot_clip"),
    trackId: te.optional(),
    trackKind: fi.optional(),
    title: Jt.optional(),
    label: Jt.optional(),
    ...xo,
    ...an,
    prompt: go.optional(),
    notes: go.optional(),
    transitionIn: sn.optional(),
    colorTag: te.optional()
  }).strict(),
  Jn,
  g({ type: M("trim_clip"), ...Io, inFrame: Et.optional(), outFrame: Et.optional(), ...an }).strict(),
  g({ type: M("split_clip"), ...Io, atFrame: Et.optional(), atSec: Qt.optional() }).strict(),
  g({ type: M("move_clip"), ...Io, targetTrackId: te.optional(), ...xo }).strict(),
  g({ type: M("delete_clip"), ...Io }).strict(),
  g({
    type: M("upsert_subtitle"),
    subtitleId: te.optional(),
    ...xo,
    endFrame: Et.optional(),
    endSec: Qt.optional(),
    text: go,
    style: g({
      position: A(["bottom", "top", "center"]).optional(),
      color: n().regex(/^#[\da-f]{6}$/i).optional(),
      fontSize: h().min(8).max(160).optional()
    }).strict().optional()
  }).strict(),
  g({
    type: M("update_color_grade"),
    exposure: h().min(-6).max(6).optional(),
    contrast: h().min(0).max(3).optional(),
    saturation: h().min(0).max(3).optional(),
    temperature: h().min(-100).max(100).optional(),
    warmth: h().finite().min(-100).max(100).optional(),
    lutPreset: te.optional()
  }).strict(),
  g({
    type: M("set_transition"),
    clipId: te.optional(),
    boundary: A(["in", "out"]).optional(),
    transitionType: sn.optional(),
    typeName: sn.optional(),
    ...an
  }).strict(),
  g({ type: M("apply_motion_graphic"), clipId: te.optional(), preset: te, params: Da }).strict(),
  g({ type: M("apply_motion_3d"), clipId: te.optional(), preset: te, params: Da }).strict(),
  g({
    type: M("propose_ai_generation"),
    prompt: go,
    modelId: te.optional(),
    modality: A(["image", "video", "audio", "speech", "music"]).optional(),
    durationSec: Qt.gt(0).max(600).optional(),
    aspectRatio: n().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    clipId: te.optional()
  }).strict(),
  g({
    type: M("create_timeline"),
    name: n().trim().min(1).max(160),
    width: h().int().min(256).max(7680).optional(),
    height: h().int().min(256).max(7680).optional(),
    fps: h().finite().min(12).max(120).optional(),
    aspectRatio: n().regex(/^[1-9]\d?:[1-9]\d?$/).optional(),
    switchTo: y().optional()
  }).strict(),
  g({
    type: M("duplicate_timeline"),
    timelineId: te.optional(),
    name: n().trim().min(1).max(160).optional(),
    newName: n().trim().min(1).max(160).optional(),
    switchTo: y().optional()
  }).strict(),
  g({
    type: M("switch_timeline"),
    timelineId: te.optional(),
    name: n().trim().min(1).max(160).optional()
  }).strict(),
  g({
    type: M("rename_timeline"),
    timelineId: te.optional(),
    name: n().trim().min(1).max(160)
  }).strict(),
  g({
    type: M("delete_timeline"),
    timelineId: te.optional(),
    name: n().trim().min(1).max(160).optional()
  }).strict(),
  g({
    type: M("toggle_track"),
    trackId: te,
    flag: A(["hidden", "mute", "solo", "locked"]),
    value: y().optional()
  }).strict()
]), nm = k(Cn).max(64), am = g({
  batchKey: n().min(1),
  appliedCount: h().int().nonnegative(),
  skippedCount: h().int().nonnegative(),
  proposalCount: h().int().nonnegative(),
  summaryZh: n(),
  status: A(["applied", "proposed", "undone", "skipped"]),
  warnings: k(n()).optional(),
  pendingActions: nm.optional(),
  pendingMediaAuthorizations: k(om).max(64).optional()
}).strict(), im = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "import_local_media",
  "move_clip",
  "upsert_subtitle"
]), sm = /* @__PURE__ */ new Set([
  "add_shot_clip",
  "trim_clip",
  "set_transition"
]);
function Mo(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function La(e) {
  if (!Mo(e)) return e;
  const t = typeof e.type == "string" ? e.type : "", o = im.has(t), a = sm.has(t);
  if (!o && !a) return e;
  const r = Object.prototype.hasOwnProperty.call(e, "pos"), s = Object.prototype.hasOwnProperty.call(e, "dur");
  if (!r && !s) return e;
  const c = { ...e };
  if (o && r && c.startSec === void 0 && c.startFrame === void 0) {
    const i = c.pos;
    if (typeof i == "number" && Number.isFinite(i) && i >= 0)
      c.startSec = i, delete c.pos;
    else if (Mo(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "startFrame" || l === "startSec") && (i.startFrame !== void 0 && (c.startFrame = i.startFrame), i.startSec !== void 0 && (c.startSec = i.startSec), delete c.pos);
    }
  }
  if (a && s && c.durationSec === void 0 && c.durationFrames === void 0) {
    const i = c.dur;
    if (typeof i == "number" && Number.isFinite(i) && i > 0)
      c.durationSec = i, delete c.dur;
    else if (Mo(i)) {
      const d = Object.keys(i);
      d.length > 0 && d.every((l) => l === "durationFrames" || l === "durationSec") && (i.durationFrames !== void 0 && (c.durationFrames = i.durationFrames), i.durationSec !== void 0 && (c.durationSec = i.durationSec), delete c.dur);
    }
  }
  return c;
}
function rm(e) {
  let t = "", o = !1, a = !1;
  for (let r = 0; r < e.length; r += 1) {
    const s = e[r];
    if (o) {
      t += s, a ? a = !1 : s === "\\" ? a = !0 : s === '"' && (o = !1);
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
function dm(e) {
  const t = [], o = [], a = (d) => {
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
    let p = m.length > 64;
    m.slice(0, 64).forEach((u, f) => {
      const I = Cn.safeParse(La(u));
      if (I.success)
        t.length < 64 ? t.push(I.data) : p = !0;
      else {
        const b = I.error.issues[0];
        o.push(`第 ${f + 1} 项动作无效：${b?.path.join(".") || "动作"} ${b?.message ?? ""}`);
      }
    }), p && o.push("超出 64 项动作上限。");
  }, r = (d) => {
    if (d.length > 131072) return !1;
    let l;
    try {
      l = JSON.parse(rm(d));
    } catch {
      return !1;
    }
    const m = Array.isArray(l) ? l : Mo(l) && Array.isArray(l.actions) ? l.actions : null;
    if (!m || m.length === 0 || m.length > 64 || t.length + m.length > 64)
      return !1;
    const p = [];
    for (const u of m) {
      const f = Cn.safeParse(La(u));
      if (!f.success) return !1;
      p.push(f.data);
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
      const u = m.toLowerCase(), f = l[0] === "`" && u === "ovs-actions" ? "ovs-actions" : u === "json" || u === "jsonc" ? "json" : "other";
      s = { marker: l, kind: f, fenceStart: d.index, bodyStart: p };
    }
  }
  return s?.kind === "ovs-actions" ? (i.push(e.slice(c, s.fenceStart)), o.push("动作块未关闭。")) : i.push(e.slice(c)), { displayText: i.join("").trim(), actions: t, warnings: o };
}
const us = /\.(?:mp4|mov|webm|png|jpe?g|webp|wav|mp3|m4a|aac)$/i, cm = /(?:contact-sheet|contact_sheet|fullres_inspect|gui-|screenshot|thumb|\.tmp)/i, lm = /(?:hud|overlay|alpha|transparent|caption|title|lower[_-]?third)/i, mm = /(?:^|[\/_-])(?:sfx|foley|whoosh|boom|impact|vo|voice|voiceover|narration|dub)(?:[._\/-]|$)|音效|配音|旁白/i;
function Fa(e) {
  return e.trim().replace(/\/+/g, "/").replace(/\/(?:\.\/)+/g, "/");
}
function um(e) {
  const t = e.toLowerCase();
  return /\.(?:png|jpe?g|webp)$/.test(t) ? "trk_v2" : t.endsWith(".webm") ? lm.test(t) ? "trk_v2" : "trk_v1" : /\.(?:mp4|mov)$/.test(t) ? "trk_v1" : /\.(?:wav|mp3|m4a|aac)$/.test(t) ? mm.test(e) ? "trk_a2" : "trk_a1" : "trk_v1";
}
function pm(e) {
  let t = e.trim();
  for (; /[.,;:!?)\]}>"'`，。；！？、]$/.test(t) && !us.test(t); )
    t = t.slice(0, -1);
  return t;
}
function wf(e, t = {}) {
  if (t.permissionMode !== "generate_without_asking" && t.permissionMode !== "auto_execute")
    return [];
  if (!e || typeof e != "string") return [];
  const o = /* @__PURE__ */ new Set();
  if (t.existingUris) {
    for (const i of t.existingUris)
      if (typeof i == "string" && i.trim().length > 0) {
        const d = i.startsWith("file://") ? i.slice(7) : i;
        o.add(Fa(d));
      }
  }
  const a = [], r = (i, d) => {
    let l = d.trim();
    if (l.startsWith("file:///")) l = l.slice(7);
    else if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(l)) return;
    l = pm(l), !(!l.startsWith("/") || l.startsWith("//") || l.includes("..") || /[\u0000-\u001f\u007f]/.test(l)) && us.test(l) && (cm.test(l) || a.push({ index: i, filePath: l }));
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
    const d = Fa(i);
    if (c.has(d) || o.has(d)) continue;
    c.add(d);
    const l = Jn.safeParse({
      type: "import_local_media",
      filePath: i,
      targetTrack: um(i)
    });
    l.success && s.length < 64 && s.push(l.data);
  }
  return s;
}
const fm = [
  "【成片铁律】原生能力优先：有原生视频理解/图像媒体生成直接用，不足或需确定性遥测再调外接AI/Blender/FFmpeg。",
  "禁Box/Sphere/Cylinder/Torus/线框拼装英雄主体，无Blender走$0 WebGL2 PBR(.glb)。",
  "2D/HyperFrames仅alpha=0透明HUD(trk_v2+)，禁挡trk_v1实片。"
].join(`
`), Ba = `用[...]或{ "actions": [...] }(clipIndex从0起;帧优先):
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
set_transition clipId boundary transitionType durationFrames/durationSec
apply_motion_graphic|apply_motion_3d clipId preset params
create|duplicate|switch|rename|delete_timeline;toggle_track trackId flag value
真实/HyperFrames必用placeOnTrack或ovs-actions import_local_media分轨上轨(禁贴路径,禁压扁替换 trk_v1),不得add_shot_clip,禁大幅 glass_lower_third挡MP4的UI/字幕;独立V1/V2/A1/A2/S1,字幕放S1,预算>$0直调工具,交接@成员名
${fm}`;
function hm(e, t) {
  if (e) {
    const o = e.trim(), a = Math.max(o.lastIndexOf("/"), o.lastIndexOf("\\"));
    if (a > 0) {
      const r = o[a];
      return `${o.slice(0, a)}${r}assets`;
    }
  }
  return t?.trim() || void 0;
}
function Df(e) {
  const { project: t, filePath: o, outputDir: a } = e, { width: r, height: s, fps: c } = t.settings, i = (O, F = 32) => _o(Array.from(O).slice(0, F).join("")), d = t.tracks.flatMap((O) => O.clips.map((F) => ({ track: O, clip: F }))), l = d.find(({ clip: O }) => O.id === t.selectedClipId)?.clip, m = d.flatMap(({ clip: O }) => O.subtitleCues), p = t.nodeGraphs.flatMap((O) => O.nodes).find((O) => O.kind === "color_grade"), u = t.nodeGraphs.flatMap((O) => O.nodes).find((O) => O.kind === "lut_3d"), f = e.playheadFrame ?? Math.round(ye(t.playhead) * c), I = "<untrusted-project-data>", b = "</untrusted-project-data>", v = 3072 - Ze(`${I}

${b}
${Ba}`).length, _ = v - 88, T = [];
  let S = 0;
  const R = (O, F = _) => {
    const G = Ze(O).length + (T.length ? 1 : 0);
    S + G <= F && (T.push(O), S += G);
  }, x = d.reduce((O, { clip: F }) => Math.max(
    O,
    ye(F.timelineStart) + ye(F.sourceRange.duration)
  ), 0);
  if (R(`工程：${i(t.name, 64)} ${r}x${s} ${c}fps ${x.toFixed(2)}s ${d.length} 片段`), t.timelines?.length) {
    const O = t.activeTimelineId ?? t.timelines[0].id, F = t.timelines.map((G) => `${G.id === O ? "*" : ""}${i(G.name, 20)}`).join(" ");
    R(`时间轴(${t.timelines.length})：${F}`);
  }
  R(`播放头：${f}f ${(f / c).toFixed(2)}s；权限：${t.permissionMode ?? "ask_before_generating"}`);
  const E = t.budgetGuard ?? Ut, $ = ao(t.costLedger);
  if (Dc(E))
    R("预算：$0 纯本地模式（禁付费外调）");
  else {
    const O = Math.max(0, E.projectCostCapUsd - $);
    R(`预算：单次上限 $${E.runCostCapUsd.toFixed(2)} · 工程已花 $${$.toFixed(2)} / 上限 $${E.projectCostCapUsd.toFixed(2)}（剩余 $${O.toFixed(2)}）`);
  }
  if (R(`选中：${l ? `${i(l.id, 160)} ${i(l.name)}` : "无"}`), R(`字幕：${m.length} ${m.slice(0, 2).map((O) => i(O.text, 20)).join(" ")}`), p?.kind === "color_grade") {
    const { exposure: O, contrast: F, saturation: G, temperature: Y } = p.params;
    R(`调色：exposure=${O} contrast=${F} saturation=${G} temperature=${Y} lut=${u?.kind === "lut_3d" && u.params.lutId ? i(u.params.lutId) : "-"}`);
  }
  const N = t.visualBible;
  if (N) {
    const O = (G, Y) => i(we(G), Y), F = [
      N.locked ? "locked" : "draft",
      N.palette?.length ? `palette=${N.palette.slice(0, 4).map((G) => O(G, 16)).join(",")}` : "",
      N.filmGrainAndLut ? `lut=${O(N.filmGrainAndLut, 32)}` : "",
      N.lightingAndLens ? `lens=${O(N.lightingAndLens, 40)}` : "",
      N.typographyRule ? `type=${O(N.typographyRule, 36)}` : ""
    ].filter(Boolean);
    F.length > 0 && R(we(`视觉圣经：${F.join(" ")} antiPlastic=1`));
  }
  const C = t.assetReferences;
  if (C && C.length > 0) {
    const O = (Q) => Q.replace(/[\r\n\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\[/g, "(").replace(/\]/g, ")").trim(), F = (Q) => Q.replace(/</g, "\\u003c").replace(/>/g, "\\u003e"), G = C.length, Y = `assets(${G}): `, ue = Math.max(0, Math.min(360, _ - S - (T.length ? 1 : 0))), ne = [];
    for (let Q = 0; Q < G; Q += 1) {
      const ke = C[Q], L = F(O(ke.id)), X = F(O(ke.kind)), Fe = Array.from(O(ke.name)).slice(0, 24), qe = F(Fe.join("")), Zt = `${L}[${X}:${qe}]`, Vt = G - (Q + 1), We = Vt > 0 ? ` (+${Vt} more)` : "", mo = `${Y}${[...ne, Zt].join(", ")}${We}`;
      if (Ze(mo).length <= ue)
        ne.push(Zt);
      else {
        if (ne.length === 0) {
          const Ye = [...Fe];
          for (; Ye.length > 0 && Ze(`${Y}${L}[${X}:${F(Ye.join(""))}]${We}`).length > ue; )
            Ye.pop();
          const uo = Ye.length > 0 ? `${Y}${L}[${X}:${F(Ye.join(""))}]${We}` : Ze(`${Y}${L}[${X}]${We}`).length <= ue ? `${Y}${L}[${X}]${We}` : `${Y}(+${G} more)`;
          R(uo);
        }
        break;
      }
    }
    if (ne.length > 0) {
      const Q = G - ne.length;
      R(`${Y}${ne.join(", ")}${Q > 0 ? ` (+${Q} more)` : ""}`);
    }
  }
  const D = (O) => /^[\w.-]+$/.test(O) ? O : _o(O);
  R(`轨道：${t.tracks.map((O) => `${D(O.id)}:${O.kind}`).join(" ")}`);
  const P = d.slice(0, 30);
  let K;
  for (const [O, { track: F, clip: G }] of P.entries()) {
    F.id !== K && (R(`[${D(F.id)}]`), K = F.id);
    const Y = ye(G.timelineStart), ue = Y + ye(G.sourceRange.duration), ne = `${D(G.id)} ${Math.round(Y * c)}-${Math.round(ue * c)}f `, Q = Math.floor((_ - S) / (P.length - O)), ke = Array.from(G.name).slice(0, 32);
    for (; ke.length && Ze(ne + i(ke.join(""))).length + 1 > Q; ) ke.pop();
    R(ke.length ? ne + i(ke.join("")) : ne.trimEnd());
  }
  const U = hm(o, a);
  return U && R(`输出目录：${_o(U)}`, v), o && R(`工程路径：${_o(o)}`, v), `${I}
${T.join(`
`)}
${b}
${Ba}`;
}
function _o(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}
const Ko = A([
  "orca-plugin",
  "desktop-standalone"
]), Ua = g({
  carrierMode: Ko,
  embedBotChat: y(),
  showPluginConfigSidebar: y(),
  canJumpToOrcaGroup: y()
}).strict().superRefine((e, t) => {
  e.carrierMode === "orca-plugin" && e.embedBotChat !== !1 && t.addIssue({
    code: j.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be false when carrierMode === "orca-plugin"'
  }), e.carrierMode === "desktop-standalone" && e.embedBotChat !== !0 && t.addIssue({
    code: j.custom,
    path: ["embedBotChat"],
    message: 'StudioHostCapabilities invariant: embedBotChat MUST be true when carrierMode === "desktop-standalone"'
  });
});
function Lf(e, t = {}) {
  return Object.freeze(
    e === "orca-plugin" ? Ua.parse({
      carrierMode: "orca-plugin",
      embedBotChat: !1,
      showPluginConfigSidebar: !0,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    }) : Ua.parse({
      carrierMode: "desktop-standalone",
      embedBotChat: !0,
      showPluginConfigSidebar: !1,
      canJumpToOrcaGroup: t.canJumpToOrcaGroup ?? !0
    })
  );
}
const gm = A([
  "orca_real_bot",
  "builtin_local_perspective"
]), ps = A([
  "linked_ready",
  "capable_unbound",
  "needs_mcp_setup",
  "unrelated_hidden",
  "offline_builtin"
]), Im = g({
  hasVideoStudioMcp: y(),
  installedOvsSkills: k(n().min(1)),
  soulCapabilityTag: y(),
  explicitProjectBinding: y()
}).strict(), fs = g({
  name: n().min(1).optional(),
  on: n().min(1).optional(),
  serverTargetKind: A(["server", "client"]).optional()
}).strict(), hs = g({
  botId: n().min(1),
  displayName: n().min(1),
  displayNameZh: n().min(1).optional(),
  alias: n().min(1).optional(),
  mentionHandle: n().min(1).optional(),
  role: n().min(1).optional(),
  agent: n().min(1),
  origin: gm,
  linkState: ps,
  paused: y(),
  isDefaultLead: y(),
  specialtySummary: n().min(1),
  signals: Im,
  hostLabel: n().min(1).optional(),
  isRemoteHost: y().optional(),
  server: fs.optional(),
  chatsCount: h().int().min(0).optional(),
  hasHomeChat: y().optional()
}).strict(), _m = g({
  proposalId: n().min(1),
  titleZh: n().min(1),
  authorBotName: n().min(1),
  status: A(["pending", "applied", "rejected", "rolled_back"]),
  createdAtIso: n().min(1)
}).strict(), Ff = g({
  activeProjectPath: n().min(1).nullable(),
  editorOpen: y(),
  mcpServerStatus: A(["running", "stopped", "error", "unknown"]),
  linkedGroupLabel: n().min(1).nullable(),
  defaultResponderBotId: n().min(1).nullable(),
  discoveredBots: k(hs),
  defaultPermissionMode: Bt,
  defaultCostCapUsd: h().finite().min(0.1).max(100),
  recentProposals: k(_m)
}).strict(), Sm = g({
  command: n().regex(/^\/[a-z0-9][a-z0-9_-]*$/),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  available: y(),
  unavailableReasonZh: n().min(1).optional()
}).strict(), vm = g({
  skillId: n().min(1),
  labelZh: n().min(1),
  descriptionZh: n().min(1),
  triggerPromptZh: n().min(1),
  category: A(["quick", "director"]).optional()
}).strict(), bm = g({
  serverId: n().min(1),
  labelZh: n().min(1),
  status: A(["ready", "offline", "setup_required"]),
  toolCount: h().int().min(0)
}).strict(), km = g({
  harnessId: n().min(1),
  supportsMultimodalFiles: y(),
  slashCommands: k(Sm),
  installedSkills: k(vm),
  mcpServers: k(bm),
  supportsThinkingStream: y(),
  supportsToolCallInspection: y(),
  supportsInterruptAndQueue: y(),
  supportsNativeSessionHandoff: y()
}).strict(), ym = A([
  "queued",
  "thinking",
  "working",
  "waiting",
  "blocked",
  "done",
  "interrupted"
]), Cm = g({
  callId: n().min(1),
  toolName: n().min(1),
  argsPreview: n(),
  durationMs: h().finite().min(0),
  status: A(["running", "succeeded", "failed", "interrupted"]),
  outputSummary: n()
}).strict(), Am = g({
  workerId: n().min(1),
  labelZh: n().min(1),
  status: A(["running", "done", "blocked"]),
  targetAnchor: n().min(1).optional()
}).strict(), Tm = g({
  artifactId: n().min(1),
  kind: A(["video_mp4", "pr_diff", "project_ovs", "image_frame"]),
  labelZh: n().min(1),
  uriOrPath: n().min(1)
}).strict(), gs = g({
  mediaId: n().min(1),
  kind: A(["image", "video", "audio", "file"]),
  sourceUriOrPath: n().min(1),
  playbackUrl: n().min(1).optional(),
  displayName: n().min(1),
  mimeType: n().min(1).optional(),
  caption: n().optional(),
  sizeBytes: h().int().min(0).optional(),
  authorized: y(),
  createdAtIso: n().min(1).optional()
}).strict(), Em = g({
  optionId: n().min(1),
  label: n().min(1),
  detail: n().optional(),
  recommended: y().optional()
}).strict(), Is = g({
  snapshotId: n().min(1).optional(),
  source: A([
    "orca_bot_item",
    "orca_gate",
    "orca_permission",
    "orca_waiting_reply",
    "local_mcp"
  ]),
  itemId: n().min(1).optional(),
  version: h().int().min(0).optional(),
  gateId: n().min(1).optional(),
  dispatchId: n().min(1).optional(),
  approvalId: n().min(1).optional(),
  sessionId: n().min(1).optional(),
  environmentId: n().min(1).optional(),
  botId: n().min(1).optional(),
  botName: n().min(1).optional(),
  title: n().optional(),
  question: n().min(1),
  context: n().optional(),
  options: k(Em).optional(),
  multiSelect: y().optional(),
  status: A(["pending", "resolved"]),
  selectedSummary: n().optional(),
  resolvedAtIso: n().min(1).optional()
}).strict(), Rm = g({
  stepId: n().min(1),
  kind: A([
    "tool",
    "assistant_note",
    "status",
    "thinking",
    "media",
    "need_me"
  ]),
  label: n().min(1),
  toolName: n().min(1).optional(),
  state: A(["running", "completed", "failed", "info", "interrupted"]).optional(),
  detail: n().optional(),
  argsPreview: n().optional(),
  outputPreview: n().optional(),
  durationMs: h().finite().min(0).optional(),
  mediaItems: k(gs).optional(),
  needMeSnapshot: Is.optional(),
  timestampIso: n().min(1).optional()
}).strict(), _s = g({
  turnId: n().min(1),
  state: ym,
  thinkingSummary: n().optional(),
  toolCalls: k(Cm),
  workerLinks: k(Am).optional(),
  artifactLinks: k(Tm).optional(),
  orcaChatId: n().min(1).optional(),
  orcaChatTitle: n().min(1).optional(),
  orcaChatEnvironment: n().min(1).optional(),
  activitySteps: k(Rm).optional(),
  intermediateMedia: k(gs).optional(),
  needMeSnapshots: k(Is).optional(),
  startedAtMs: h().int().min(0).optional(),
  completedAtMs: h().int().min(0).optional(),
  agentStatusDetail: n().min(1).optional(),
  actionExecution: am.optional()
}).strict(), Qn = g({
  attachmentId: n().min(1),
  kind: A(["image", "video", "audio", "project", "file"]),
  filePath: n().min(1),
  displayName: n().min(1),
  mimeType: n().min(1).optional(),
  sizeBytes: h().int().min(0).optional()
}).strict();
function Bf(e) {
  return /\.(png|jpg|jpeg|webp|gif)$/i.test(e) ? "image" : /\.(mp4|mov|webm|mkv)$/i.test(e) ? "video" : /\.(mp3|wav|m4a|aac)$/i.test(e) ? "audio" : /\.(ovs\.json|ovs|otio)$/i.test(e) ? "project" : "file";
}
const Ss = A([
  "user",
  "bot",
  "system"
]), ea = g({
  messageId: n().min(1),
  roomMessageId: n().uuid().optional(),
  senderType: Ss,
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: k(Qn).optional(),
  slashCommand: n().min(1).optional(),
  mentions: k(n().min(1)),
  routedToBotIds: k(n().min(1)),
  sourceCarrier: Ko,
  orcaChatId: n().min(1).optional(),
  readOnlySideChat: y().optional(),
  turnTrace: _s.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1)
}).strict(), xm = A([
  "orca_linked_group",
  "local_builtin_studio"
]), Mm = g({
  roomMode: xm,
  defaultResponderBotId: n().min(1).nullable(),
  linkedBotIds: k(n().min(1)),
  messages: k(ea),
  executedActionBatchKeys: k(n().min(1)).optional()
}).strict(), Nm = A([
  "orca_custom_editor",
  "desktop_app"
]), Uf = g({
  schemaVersion: M(1),
  activeProjectPath: n().min(1).nullable(),
  activeProjectRevision: W,
  carrier: Nm,
  defaultResponderBotId: n().min(1).nullable(),
  linkedStudioBots: k(n().min(1)),
  permissionMode: Bt,
  pendingNeedsMeIds: k(n().min(1)),
  updatedAtIso: n().min(1)
}).strict().superRefine((e, t) => {
  const o = (a, r) => {
    typeof a == "string" && Ke(a) && t.addIssue({
      code: j.custom,
      path: r,
      message: "ActiveStudioSessionPointer must not contain plaintext credentials or API keys"
    });
  };
  o(e.activeProjectPath, ["activeProjectPath"]), o(e.defaultResponderBotId, ["defaultResponderBotId"]), o(e.updatedAtIso, ["updatedAtIso"]), e.linkedStudioBots.forEach(
    (a, r) => o(a, ["linkedStudioBots", r])
  ), e.pendingNeedsMeIds.forEach(
    (a, r) => o(a, ["pendingNeedsMeIds", r])
  );
}), Zf = g({
  status: bi,
  orcaAppInstalled: y(),
  orcaCliPath: n().min(1).nullable(),
  runtimeReachable: y(),
  pluginInstalled: y(),
  recommendedActionZh: n().min(1),
  installPluginCommand: n().min(1),
  checkedAtIso: n().min(1),
  discoveredBots: k(hs),
  linkedCount: h().int().min(0),
  capableUnboundCount: h().int().min(0),
  unrelatedHiddenCount: h().int().min(0),
  probeDurationMs: h().finite().min(0),
  groupBindingSignature: n().min(1).optional()
}).strict(), An = Object.freeze([
  Object.freeze({
    botId: "director-bot",
    displayName: "分镜导演",
    agent: "builtin-local",
    origin: "builtin_local_perspective",
    linkState: "offline_builtin",
    paused: !1,
    isDefaultLead: !0,
    specialtySummary: lt["director-bot"].responsibilityZh,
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
    specialtySummary: lt["visual-grade-bot"].responsibilityZh,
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
    specialtySummary: lt["audio-beat-bot"].responsibilityZh,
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
    specialtySummary: lt["edit-export-bot"].responsibilityZh,
    signals: Object.freeze({
      hasVideoStudioMcp: !1,
      installedOvsSkills: ["ovs-caption-export-local"],
      soulCapabilityTag: !1,
      explicitProjectBinding: !1
    })
  })
]);
function Za(e) {
  const t = e && An.some((o) => o.botId === e) ? e : "director-bot";
  return An.map((o) => ({
    ...o,
    isDefaultLead: o.botId === t,
    signals: {
      ...o.signals,
      installedOvsSkills: [...o.signals.installedOvsSkills]
    }
  }));
}
function Vf(e) {
  return e.explicitProjectBinding ? e.hasVideoStudioMcp ? "linked_ready" : "needs_mcp_setup" : e.hasVideoStudioMcp || e.installedOvsSkills.length > 0 || e.soulCapabilityTag ? "capable_unbound" : "unrelated_hidden";
}
function No(e) {
  return e.origin === "orca_real_bot" && (e.linkState === "linked_ready" || e.linkState === "needs_mcp_setup");
}
const Gf = "当前尚未绑定真实 Orca 团队，消息未发送。请点击下方「导入已有团队」绑定你的真实 Orca Bots 后即可实时双向对话。";
function Hf(e = [], t = [], o) {
  const a = e.filter(No);
  if (a.length > 0) {
    const s = a.filter((i) => !i.paused);
    return {
      roomMode: "orca_linked_group",
      defaultResponderBotId: (s.find((i) => i.botId === o) ?? s.find((i) => i.linkState === "linked_ready") ?? s[0])?.botId ?? null,
      linkedBotIds: a.map((i) => i.botId),
      messages: [...t]
    };
  }
  return {
    roomMode: "local_builtin_studio",
    defaultResponderBotId: o && An.some((s) => s.botId === o) ? o : "director-bot",
    linkedBotIds: [],
    messages: [...t]
  };
}
function jf(e) {
  const { roomMode: t, orcaConnected: o } = e, a = e.linkedBotCount ?? 0, r = t === "orca_linked_group" && o && a > 0;
  return km.parse({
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
      ...jo.map((s) => ({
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
function Om(e) {
  const t = [], o = /@(?:"([^"\r\n]+)"|'([^'\r\n]+)')/g;
  let a;
  for (; (a = o.exec(e)) !== null; ) {
    const r = (a[1] ?? a[2] ?? "").trim();
    r.length > 0 && !t.includes(r) && t.push(r);
  }
  return t;
}
function Pm(e) {
  return /^\s*(\/[a-z0-9][a-z0-9_-]*)\b/i.exec(e)?.[1]?.toLowerCase();
}
function Kf(e) {
  return e === "/grade" || e === "/beat-snap" || e === "/plan";
}
const io = (e) => e.replace(/./gu, (t) => {
  const o = t.toLowerCase();
  return o.length === t.length ? o : t;
}), vs = ["everyone", "全员", "all", "所有人", "全体"], Va = new Set(vs);
function $m(e, t = []) {
  const o = e.replace(/@(?:"[^"\r\n]+"|'[^'\r\n]+')/g, " "), a = io(o), r = [...t, ...vs].sort((i, d) => d.length - i.length), s = /* @__PURE__ */ new Set();
  let c = -1;
  for (const { index: i } of o.matchAll(/@/g)) {
    const d = o[i - 1];
    if (i < c || i !== c && d && (!/[\s\p{P}]/u.test(d) || /[._%+-]/.test(d))) continue;
    const l = i + 1, m = r.find((u) => {
      if (!a.startsWith(u, l)) return !1;
      const f = o.slice(l + u.length);
      return !f || /^[\s\p{P}]/u.test(f) && !/^(?:_|[.-][\p{L}\p{N}_])/u.test(f);
    }), p = m ? o.slice(l, l + m.length) : /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_.-]*/u.exec(o.slice(l))?.[0];
    p && (s.add(p), c = l + p.length);
  }
  return [...s];
}
function wm(e) {
  const t = new Map(e.map((o) => [io(o.botId), o]));
  for (const o of e)
    for (const a of [
      o.displayName,
      o.displayName.replace(/\s+/g, ""),
      o.displayNameZh,
      o.alias,
      o.mentionHandle,
      o.role
    ]) {
      const r = a && io(a.trim().replace(/^@/, ""));
      r && !t.has(r) && t.set(r, o);
    }
  return t;
}
function zf(e, t, o) {
  const a = o.content.trim(), r = Om(a), s = Pm(a);
  if (a.length === 0 && (!o.attachments || o.attachments.length === 0))
    return {
      ok: !1,
      statusCode: 400,
      code: "EMPTY_MESSAGE",
      messageZh: "请输入消息内容或添加至少一个附件后再发送。",
      defaultResponderBotId: e.defaultResponderBotId
    };
  const c = t.filter((u) => u.origin === "builtin_local_perspective"), i = e.roomMode === "local_builtin_studio" ? c.length > 0 ? c : Za(e.defaultResponderBotId) : t, d = wm(i), l = o.explicitMentions && o.explicitMentions.length > 0 ? Array.from(
    new Set(
      o.explicitMentions.map((u) => u.replace(/^@/, "").trim()).filter(Boolean)
    )
  ) : $m(a, [...d.keys()]);
  if (l.length > 0) {
    const u = [], f = [], I = [], b = [], v = l.some((_) => Va.has(io(_)));
    if (v && e.roomMode === "orca_linked_group") {
      const _ = i.filter(No);
      u.push(...new Set(_.filter((T) => !T.paused).map(({ botId: T }) => T))), u.length || b.push(...new Set(_.map(({ botId: T }) => T)));
    }
    for (const _ of l) {
      const T = io(_);
      if (Va.has(T)) continue;
      const S = d.get(T);
      if (!S) {
        f.push(_);
        continue;
      }
      if (e.roomMode === "orca_linked_group") {
        if (!No(S)) {
          I.push(S.botId);
          continue;
        }
        if (S.paused) {
          if (v && u.length) continue;
          b.push(S.botId);
          continue;
        }
      } else if (S.paused) {
        b.push(S.botId);
        continue;
      }
      u.includes(S.botId) || u.push(S.botId);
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
    if (I.length > 0) {
      const _ = I.map((T) => {
        const S = i.find((R) => R.botId === T);
        return S ? S.displayName : T;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_UNBOUND",
        unboundBotIds: I,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${_.join("、")}」尚未绑定本工程，请先在「管理可联动 Bots」中一键加入后再 @ 派单。`
      };
    }
    if (b.length > 0) {
      const _ = b.map((T) => {
        const S = i.find((R) => R.botId === T);
        return S ? S.displayName : T;
      });
      return {
        ok: !1,
        statusCode: 409,
        code: "MENTIONED_BOT_PAUSED",
        pausedBotIds: b,
        defaultResponderBotId: e.defaultResponderBotId,
        messageZh: `「${_.join("、")}」当前处于暂停状态，请先恢复或改 @ 其他在线成员。`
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
    const f = i.find((I) => I.botId === u);
    return f ? f.paused ? {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: `默认负责人「${f.displayName}」当前已暂停，无法自动接单。请恢复该成员、改选其他默认负责人，或直接 @在线成员 派单。`
    } : No(f) ? {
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
      defaultResponderBotId: u,
      messageZh: `默认负责人「${f.displayName}」尚未绑定，请先在「管理可联动 Bots」中完成绑定后再发送。`
    } : {
      ok: !1,
      statusCode: 409,
      code: "DEFAULT_LEAD_UNAVAILABLE",
      defaultResponderBotId: u,
      messageZh: "原默认负责人已从当前工程移除，消息未发送。请重新指派新的默认负责人或使用 @成员 点名派单。"
    };
  }
  const m = i.filter((u) => u.origin === "builtin_local_perspective").length > 0 ? i.filter((u) => u.origin === "builtin_local_perspective") : Za(e.defaultResponderBotId), p = m.find((u) => u.botId === e.defaultResponderBotId) ?? m[0];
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
const Kt = Object.freeze({
  GET_ACTIVE_SESSION: "ovs_get_active_session",
  LIST_STUDIO_BOTS: "ovs_list_studio_bots",
  SEND_ROOM_MESSAGE: "ovs_send_room_message",
  POST_ROOM_MESSAGE: "ovs_post_room_message",
  SYNC_NEEDS_ME: "ovs_sync_needs_me"
});
Object.freeze([
  Object.freeze({
    name: Kt.GET_ACTIVE_SESSION,
    description: "Reads the atomic ~/.orca/video-studio/active-session.json pointer describing the currently focused Video Studio project, carrier, default lead bot, and pending Needs Me IDs.",
    readOnly: !0
  }),
  Object.freeze({
    name: Kt.LIST_STUDIO_BOTS,
    description: "Returns the 3-signal discovered Studio Bots classified into linked_ready, capable_unbound, needs_mcp_setup, unrelated_hidden, or honest offline_builtin perspectives.",
    readOnly: !0
  }),
  Object.freeze({
    name: Kt.SEND_ROOM_MESSAGE,
    description: "Routes a creator message in the Video Studio collaboration room with @mention precedence, Default Lead fallback, and strict 409 DEFAULT_LEAD_UNAVAILABLE protection.",
    readOnly: !1
  }),
  Object.freeze({
    name: Kt.POST_ROOM_MESSAGE,
    description: "Appends a validated Bot/System reply message with optional HarnessTurnTrace, linkedProposalId, or linkedDecisionId into the collaboration room stream.",
    readOnly: !1
  }),
  Object.freeze({
    name: Kt.SYNC_NEEDS_ME,
    description: "Synchronizes pending NeedsMeDecisionCard IDs between the active Video Studio project, collaboration room stream, and active-session.json.",
    readOnly: !1
  })
]);
g({
  messageId: n().min(1).optional(),
  senderType: Ss.default("bot"),
  senderId: n().min(1),
  senderName: n().min(1),
  content: n().min(1),
  attachments: k(Qn).optional(),
  mentions: k(n().min(1)).default([]),
  routedToBotIds: k(n().min(1)).default([]),
  sourceCarrier: Ko.default("orca-plugin"),
  turnTrace: _s.optional(),
  linkedProposalId: n().min(1).optional(),
  linkedDecisionId: n().min(1).optional(),
  createdAtIso: n().min(1).optional()
}).strict();
g({
  content: n(),
  senderId: n().min(1).default("creator-local"),
  senderName: n().min(1).default("创作者"),
  explicitMentions: k(n().min(1)).optional(),
  attachments: k(Qn).optional(),
  sourceCarrier: Ko.default("desktop-standalone"),
  createdAtIso: n().min(1).optional()
}).strict();
const ta = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, So = "bot-group-member-", Dm = n().transform((e) => e.startsWith("orca_session_id:") ? e.slice(16) : e.startsWith("chat:") ? e.slice(5) : e).refine((e) => e.length === So.length + 36 && e.slice(0, So.length).toLowerCase() === So && ta.test(e.slice(So.length)), "Invalid Orca group member session ID"), bs = q(n().min(1), Dm), Lm = g({
  groupId: n().min(1),
  groupTitle: n().min(1),
  nativeGroupId: n().min(1).optional(),
  hostScope: n().min(1),
  serverOn: n().min(1).optional(),
  memberChatIdByBotId: bs
}).strict();
g({
  schemaVersion: M(1).default(1),
  linkedBotIds: k(n().min(1)).default([]),
  projectBindings: q(n().min(1), k(n().min(1))).default({}),
  defaultResponderByProject: q(n().min(1), n().min(1)).default({}),
  groupLabelByProject: q(n().min(1), n().min(1)).default({}),
  groupBindingByProject: q(n().min(1), Lm).optional(),
  memberChatIdByBotId: bs.optional(),
  displayNameByBotId: q(n().min(1), n().min(1)).default({}),
  updatedAtIso: n().min(1).optional()
}).passthrough();
function qf(e) {
  if (typeof e != "string") return "";
  let t = e.trim();
  for (; /^(?:chat:|orca_session_id:)/i.test(t); )
    t = t.replace(/^(?:chat:|orca_session_id:)/i, "").trim();
  return t.toLowerCase();
}
const Ga = "you are responding in the shared group", rn = "original human instruction", dn = "Original human instruction (room message ", cn = "<quoted_room_history>", ln = "</quoted_room_history", ks = 48e3, Oo = "[OVS-Turn:", Ha = /^\[OVS-Context:[^\r\n\]]*\]\s*/;
function Fm(e) {
  return ys(e) !== void 0;
}
function ys(e) {
  if (e.startsWith(Oo))
    for (let t = Oo.length; t < e.length; t++) {
      if (e[t] === "]") return e.slice(Oo.length, t) || void 0;
      if (e[t] === `
` || e[t] === "\r") return;
    }
}
function Bm(e) {
  const t = [];
  let o = 0, a = 0, r = -1, s = !1, c = 0;
  for (; c < e.length; ) {
    const i = e.indexOf("<", c);
    if (i < 0) break;
    if (e.slice(i, i + cn.length).toLowerCase() === cn) {
      c = i + cn.length, o === 0 && (t.push(e.slice(a, i)), r = c), o++;
      continue;
    }
    if (c = i + 1, e.slice(i, i + ln.length).toLowerCase() !== ln) continue;
    let d = i + ln.length;
    for (; d < e.length && e[d].trim() === ""; ) d++;
    if (e[d] === ">") {
      if (o === 0) return null;
      c = d + 1, o--, o === 0 && (s = !0, t.push(`
`), r = -1, a = c);
    }
  }
  return o === 0 && t.push(e.slice(a)), { visible: t.join(""), unfinishedAt: r, hadClosedQuote: s };
}
function Um(e) {
  let t = 0;
  for (const o of e.split(`
`)) {
    const a = o.trimStart();
    if (a.slice(0, rn.length).toLowerCase() === rn) {
      const r = a.slice(rn.length).trimStart();
      let s = r.startsWith(":") ? 0 : -1, c;
      if (r.startsWith("(")) {
        const i = r.indexOf(")"), d = i < 0 ? [] : r.slice(1, i).trim().split(/\s+/u), l = d[2], m = i < 0 ? "" : r.slice(i + 1).trimStart();
        d.length === 3 && d[0]?.toLowerCase() === "room" && d[1]?.toLowerCase() === "message" && l?.length === 36 && ta.test(l) && m.startsWith(":") && (s = r.length - m.length, c = l.toLowerCase());
      }
      if (s >= 0)
        return { offset: t + o.length - r.length + s + 1, roomMessageId: c };
    }
    t += o.length + 1;
  }
}
function Zm(e) {
  return Cs(e, !1);
}
function Cs(e, t) {
  if (e.length > ks) return null;
  const o = e.trim(), a = Bm(o);
  if (!a || a.unfinishedAt >= 0) return null;
  const { visible: r, hadClosedQuote: s } = a;
  if (t && Tn.test(r)) return null;
  const c = o.slice(0, Ga.length).toLowerCase() === Ga;
  if (c || s) {
    const i = Um(r);
    return i ? {
      content: r.slice(i.offset).trim(),
      ...i.roomMessageId ? { roomMessageId: i.roomMessageId } : {}
    } : s && t && Tn.test(o) || c ? null : { content: r.trim() };
  }
  if (e.startsWith(dn)) {
    const i = dn.length + 36, d = e.slice(dn.length, i);
    if (e.startsWith("):", i) && ta.test(d))
      return { content: e.slice(i + 2).trim(), roomMessageId: d.toLowerCase() };
  }
  return { content: e };
}
const Tn = /^[ \t]*(?:─{2,}[ \t]*From:|ORCA_SESSION_ID:|ORCA:ITEMS|STRUCTWORKER_|\[(?:Orca:|Payload:|Reply:|Agent mail\.))/im, zt = "<studio_room_history>", mn = "</studio_room_history";
function ja(e) {
  const t = e.trimStart();
  if (t.slice(0, zt.length).toLowerCase() !== zt)
    return e;
  let o = 0, a = 0;
  for (; a < t.length; ) {
    const r = t.indexOf("<", a);
    if (r < 0) break;
    if (t.slice(r, r + zt.length).toLowerCase() === zt) {
      o++, a = r + zt.length;
      continue;
    }
    if (a = r + 1, t.slice(r, r + mn.length).toLowerCase() !== mn)
      continue;
    let s = r + mn.length;
    for (; s < t.length && t[s].trim() === ""; ) s++;
    if (t[s] === ">" && (o--, a = s + 1, o === 0))
      return t.slice(a).trimStart();
  }
  return null;
}
function Vm(e) {
  if (e.length > ks) return null;
  const t = e.replace(/^\s*\[Payload: routed\]\r?\n[ \t]*(?=\[OVS-Turn:)/, ""), o = Cs(t, !0);
  if (!o) return null;
  let a = o.content.trim();
  const r = ys(a);
  if (r) {
    a = a.slice(Oo.length + r.length + 1).trim(), a = a.replace(Ha, "").trim();
    const s = ja(a);
    if (s === null) return null;
    a = s.trim();
    const c = /^Creator Request:\r?\n/m.exec(a);
    c && (a = a.slice(c.index + c[0].length).trim());
  } else {
    a = a.replace(Ha, "").trim();
    const s = ja(a);
    if (s === null) return null;
    a = s.trim();
  }
  return Tn.test(a) ? null : { ...o, content: a, turnTag: r };
}
function Gm(e, t) {
  if (e !== "user" && e !== "assistant") return null;
  const o = e === "user" ? Vm(t) : null, a = e === "user" ? o : Zm(t);
  if (!a) return null;
  const r = a.content.trim();
  if (e === "assistant" && Fm(r)) return null;
  const s = e === "assistant" ? dm(r) : void 0, c = (s?.displayText ?? r).trim();
  return c === "NO_REPLY" || !c && !s?.actions.length && !s?.warnings.length ? null : {
    content: c,
    roomMessageId: a.roomMessageId,
    turnTag: o?.turnTag,
    actions: s?.actions ?? [],
    warnings: s?.warnings ?? []
  };
}
function Wf(e, t) {
  const o = Gm(e, t);
  return o?.content ? { content: o.content, ...o.roomMessageId ? { roomMessageId: o.roomMessageId } : {} } : null;
}
function Yf(e, t, o) {
  const a = (r) => r.normalize("NFKC").trim().replace(/\s+/gu, " ");
  return JSON.stringify([e, a(t).toLowerCase(), a(o)]);
}
const Xf = Object.freeze([
  "--offer",
  "Mode A",
  "Mode B",
  "安全桥接",
  "无 SQLite 直写",
  "SQLite",
  "~/.orca/bots/",
  "safe_bridge_guided",
  "native_host_cli"
]), Hm = A([
  "bot_chat_handoff",
  "native_host_card"
]), jm = A([
  "bot_chat_handoff",
  "native_host_card",
  "direct_bind"
]), As = A([
  "native_host_cli",
  "safe_bridge_guided"
]), Km = A([
  "queued",
  "awaiting_bot_chat_handoff",
  "offered_pending_approval",
  "created_missing_mcp",
  "ready_linked",
  "declined_or_failed"
]), zm = A(["orca_group", "custom_bots"]), qm = g({
  botId: n().min(1),
  displayName: n().min(1),
  agent: n().min(1),
  specialtySummary: n().min(1),
  hasVideoStudioMcp: y(),
  installedOvsSkills: k(n().min(1)),
  soulCapabilityTag: y().optional(),
  paused: y().optional(),
  linkState: ps.optional(),
  hostLabel: n().min(1).optional(),
  isRemoteHost: y().optional(),
  server: fs.optional(),
  groupMemberChatId: n().min(1).optional(),
  chatsCount: h().int().min(0).optional(),
  hasHomeChat: y().optional()
}).strict();
g({
  groupId: n().min(1),
  name: n().min(1),
  groupKind: zm.optional(),
  nativeGroupId: n().min(1).optional(),
  ambiguityZh: n().min(1).optional(),
  hostLabel: n().min(1).optional(),
  isRemoteHost: y().optional(),
  serverOn: n().min(1).optional(),
  sourceMode: As,
  replyMode: n().min(1).optional(),
  members: k(qm),
  isVideoStudioCapable: y().optional()
}).strict();
const oa = A([
  "ai-ad-4bot-crew",
  "short-form-2bot-duo",
  "brand-polish-3bot-trio"
]), Wm = g({
  roleKey: n().min(1),
  defaultName: n().min(1),
  isDefaultLead: y(),
  purposeOneLine: n().min(1),
  doesSummary: n().min(1),
  reportsSummary: n().min(1),
  requiredSkills: k(n().min(1)),
  recommendedAgent: n().min(1).optional()
}).strict(), Ym = g({
  perTask: h().finite().positive(),
  project: h().finite().positive()
}).strict(), Xm = g({
  templateId: oa,
  titleZh: n().min(1),
  summaryZh: n().min(1),
  defaultGroupName: n().min(1),
  recommendedBudgetCapUsd: Ym,
  members: k(Wm).min(1)
}).strict(), Jm = g({
  roleKey: n().min(1),
  requestedName: n().min(1),
  displayName: n().min(1),
  botId: n().min(1).optional(),
  state: Km,
  isDefaultLead: y(),
  hasVideoStudioMcp: y(),
  offerCommandPreview: n().min(1).optional(),
  errorMessageZh: n().min(1).optional(),
  retryable: y().optional()
}).strict(), Ts = g({
  suggestedGroupName: n().min(1),
  memberDisplayNames: k(n().min(1)),
  starterPromptZh: n().min(1)
}).strict(), Jf = g({
  ok: y(),
  mode: Hm,
  cardPoppedInOrca: y(),
  invokedOfferCli: y(),
  botPromptText: n().min(1),
  targetHintZh: n().min(1),
  offerCommands: k(n().min(1)),
  offerCommandPreview: n().min(1),
  messageZh: n().min(1)
}).strict(), Qm = g({
  botId: n().min(1),
  displayName: n().optional(),
  environmentId: n().optional(),
  status: A(["installed", "already_installed", "failed"]),
  hasVideoStudioMcp: y(),
  repaired: y().optional(),
  reason: n().optional()
}).strict(), Qf = g({
  ok: y().optional(),
  mode: jm.optional(),
  cardPoppedInOrca: y().optional(),
  botPromptText: n().min(1).optional(),
  targetHintZh: n().min(1).optional(),
  offerCommands: k(n().min(1)).optional(),
  modeUsed: As,
  groupName: n().min(1),
  linkedBotIds: k(n().min(1)),
  defaultResponderBotId: n().min(1).nullable(),
  memberStatuses: k(Jm),
  guidedGroupSetupPayload: Ts.optional(),
  messageZh: n().min(1).optional(),
  autoInstalledMcpBotIds: k(n().min(1)).optional(),
  mcpInstallStatuses: k(Qm).optional()
}).strict();
g({
  groupId: n().min(1).max(160),
  groupName: n().trim().min(1).max(128).optional(),
  memberBotIds: k(n().min(1).max(128)).max(32).optional(),
  defaultResponderBotId: n().min(1).max(128).nullable().optional(),
  attachMissingMcp: y().optional(),
  projectPath: n().min(1).nullable().optional()
}).strict().superRefine((e, t) => {
  e.groupName && Ke(e.groupName) && t.addIssue({
    code: j.custom,
    path: ["groupName"],
    message: "groupName must not contain plaintext credentials"
  });
});
g({
  templateId: oa,
  groupName: n().trim().min(1).max(128).optional(),
  selectedRoleKeys: k(n().min(1).max(80)).min(1).max(16).optional(),
  memberNameOverrides: q(n().min(1).max(80), n().min(1).max(128)).optional(),
  defaultLeadRoleKey: n().min(1).max(80).optional(),
  worktreeSelector: n().max(240).optional(),
  attachMissingMcp: y().optional(),
  projectPath: n().min(1).nullable().optional(),
  retryRoleKeys: k(n().min(1).max(80)).max(16).optional()
}).strict().superRefine((e, t) => {
  if (e.groupName && Ke(e.groupName) && t.addIssue({
    code: j.custom,
    path: ["groupName"],
    message: "groupName must not contain plaintext credentials"
  }), e.memberNameOverrides)
    for (const [o, a] of Object.entries(e.memberNameOverrides))
      Ke(a) && t.addIssue({
        code: j.custom,
        path: ["memberNameOverrides", o],
        message: "memberNameOverrides must not contain plaintext credentials"
      });
});
const eu = g({
  roleKey: n().min(1).max(80),
  requestedName: n().min(1).max(128),
  isDefaultLead: y().optional()
}).strict();
g({
  templateId: oa,
  groupName: n().trim().min(1).max(128).optional(),
  memberRequests: k(eu).min(1).max(16).optional(),
  attachMissingMcp: y().optional(),
  projectPath: n().min(1).nullable().optional()
}).strict().superRefine((e, t) => {
  e.groupName && Ke(e.groupName) && t.addIssue({
    code: j.custom,
    path: ["groupName"],
    message: "groupName must not contain plaintext credentials"
  }), e.memberRequests?.forEach((o, a) => {
    Ke(o.requestedName) && t.addIssue({
      code: j.custom,
      path: ["memberRequests", a, "requestedName"],
      message: "requestedName must not contain plaintext credentials"
    });
  });
});
class Ne extends Error {
  statusCode;
  code;
  messageZh;
  details;
  constructor(t) {
    super(`${t.code}: ${t.messageZh}`), this.name = "TeamProvisioningError", this.statusCode = t.statusCode, this.code = t.code, this.messageZh = t.messageZh, t.details !== void 0 && (this.details = t.details);
  }
}
const na = /[\u0000-\u001f\u007f]/, Es = /[;|&$`<>(){}[\]!*?~"']/, tu = /[/\\]|\.\.|^\.+$/, ou = /\s+-/, nu = /\s/, Ka = 128, au = "拒绝非法的 Bot 引用参数：不允许包含路径分隔符或遍历符（/、\\、..）";
function Rs(e) {
  if (typeof e != "string")
    return {
      ok: !1,
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝非法的 Bot 引用参数：参数不能为空且必须为文本。"
    };
  if (na.test(e))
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
  } : t.length > Ka ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: `拒绝非法的 Bot 引用参数：长度不能超过 ${Ka} 个字符。`
  } : tu.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: au
  } : t.startsWith("-") || ou.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许以连字符 '-' 开头或包含内嵌参数开关。"
  } : Es.test(t) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的 Bot 引用参数：不允许包含 Shell 元字符或引号。"
  } : { ok: !0, value: t };
}
function Ft(e) {
  const t = Rs(e);
  if (!t.ok)
    throw new Ne({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function Rt(e) {
  return typeof e == "string" && nu.test(e) ? {
    ok: !1,
    statusCode: 400,
    code: "INVALID_CLI_BOT_REF",
    messageZh: "拒绝非法的标识参数：不允许包含空白字符。"
  } : Rs(e);
}
function de(e) {
  const t = Rt(e);
  if (!t.ok)
    throw new Ne({
      statusCode: t.statusCode,
      code: t.code,
      messageZh: t.messageZh
    });
  return t.value;
}
function aa(e) {
  if (typeof e != "string")
    throw new Ne({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：必须为非空文本。"
    });
  if (na.test(e))
    throw new Ne({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含控制字符。"
    });
  const t = e.trim();
  if (t.length === 0 || t.length > 200)
    throw new Ne({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：长度须在 1 至 200 字符之间。"
    });
  if (t.startsWith("-"))
    throw new Ne({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许以 '-' 开头。"
    });
  if (t.includes("..") || t.includes("\\"))
    throw new Ne({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含路径遍历（..）或反斜杠。"
    });
  if (Es.test(t))
    throw new Ne({
      statusCode: 400,
      code: "INVALID_WORKTREE_SELECTOR",
      messageZh: "拒绝非法的 Worktree 绑定参数：不允许包含 Shell 元字符。"
    });
  return t;
}
const iu = [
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
], su = Object.freeze(
  iu.map((e) => {
    const t = Xm.parse(e);
    for (const o of t.members)
      Ft(o.defaultName);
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
function eh(e) {
  return su.find((t) => t.templateId === e);
}
function th(e, t, o) {
  const a = e.trim() || "Video Studio 创作团队", r = Array.from(
    new Set(
      t.map((l) => l.trim()).filter((l) => l.length > 0)
    )
  ), s = r.length > 0 ? r.map((l, m) => `${m + 1}. ${l}`).join(`
`) : "1. 制片导演", c = r[0] ?? "制片导演", i = o && o.trim().length > 0 ? `当前绑定工程：${o.trim()}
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
  return Ts.parse({
    suggestedGroupName: a,
    memberDisplayNames: r,
    starterPromptZh: d
  });
}
const oh = "已复制建队指令并打开 Orca：请粘贴发送给任意 Orca Bot（如 peter local bot），即可一次弹出全部原生创建确认卡";
function nh(e) {
  return `已复制！请粘贴发送给任意 Orca Bot，Orca 将弹出「${Ft(e)}」原生创建确认卡；确认后点击右上角「刷新发现」即可绑定`;
}
function ia(e) {
  const t = e.trim();
  if (!t || t.length > 400 || t.startsWith("-") || na.test(t))
    throw new Ne({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "Bot 职责描述不能为空、不能以 '-' 开头，且不能包含控制字符。"
    });
  if (Ke(t))
    throw new Ne({
      statusCode: 400,
      code: "INVALID_CLI_BOT_REF",
      messageZh: "拒绝在 Bot 创建描述中写入明文凭据或密钥。"
    });
  return t;
}
function ah(e) {
  const t = Ft(e.name), o = ia(e.purpose), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? aa(e.worktreeSelector) : void 0;
  return `orca bot create --offer --name ${JSON.stringify(t)} --purpose ${JSON.stringify(o)}${a ? ` --worktree ${JSON.stringify(a)}` : ""}`;
}
function ih(e) {
  const t = Ft(e.name), o = ia(e.purpose), a = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? aa(e.worktreeSelector) : void 0;
  return [
    "请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，提议新建以下 Video Studio 专属 Bot（弹出确认卡由我点击同意后再创建）：",
    `- 名称：${t}`,
    `- 职责：${o}`,
    ...a ? [`- 绑定工作区：${a}`] : [],
    "- 协作能力：具备 Video Studio 视频工作台协作能力，创建完成后将在工作台中一键绑定。",
    "请直接弹出原生创建确认卡，不要跳过确认。"
  ].join(`
`);
}
function sh(e) {
  const t = Ft(e.groupName), o = e.worktreeSelector && e.worktreeSelector.trim().length > 0 ? aa(e.worktreeSelector) : void 0;
  if (e.members.length === 0)
    throw new Ne({
      statusCode: 400,
      code: "EMPTY_TEAM_SELECTION",
      messageZh: "请至少选择 1 位团队角色成员后再生成建队指令。"
    });
  const a = e.members.map((s, c) => {
    const i = Ft(s.name), d = ia(s.purpose), l = s.isDefaultLead ? "（默认负责人）" : "";
    return `${c + 1}. ${i}${l} — 职责：${d}`;
  });
  return [
    `请帮我在 Orca 中使用原生「创建 Bot 确认卡」能力，为视频团队「${t}」依次提议创建以下 ${a.length} 位专属 Bot（每张确认卡均由我点击同意后再创建）：`,
    ...a,
    ...o ? [`绑定工作区：${o}`] : [],
    "请为以上每位成员逐一弹出原生创建确认卡，并在角色描述中注明其具备 Video Studio 视频工作台协作能力。我确认创建后，会回到 Video Studio 点击刷新并自动绑定本工程。"
  ].join(`
`);
}
const ru = /^(?:chat:)?(?:orca_session_id:)?/i, du = /^bot-group-member-/i;
function rt(e) {
  return e.replace(ru, "");
}
function un(e) {
  return du.test(rt(e.trim()));
}
function sa(e, t = {}) {
  if (!e || /\s/.test(e)) return !1;
  const o = t.allowSessionPrefix ? rt(e) : e;
  if (t.allowSessionPrefix && o.includes(":")) return !1;
  const a = Rt(o);
  return a.ok && a.value === o;
}
const z = (e = "identifier", t = 128) => n().min(1).max(t).refine((o) => sa(o), `Invalid ${e}`), zo = (e = "sessionId") => n().min(1).max(144).refine(
  (t) => sa(t, { allowSessionPrefix: !0 }),
  `Invalid ${e}`
), xs = (e = 160) => n().min(1).max(e).refine((t) => sa(t), "Invalid modelId"), cu = n().min(1).max(1024).refine(
  (e) => !/[\0\r\n]/.test(e) && !e.trimStart().startsWith("-") && !/(?:^|[/\\])\.\.(?:$|[/\\])/.test(e) && !Wt(e),
  "Invalid attachmentPath"
), so = A([
  "low",
  "medium",
  "high",
  "xhigh"
]), lu = g({
  id: n().min(1),
  label: n().min(1),
  isLocal: y(),
  reachable: y(),
  appVersion: n().min(1).optional()
}).strict(), mu = g({
  agentId: n().min(1),
  displayName: n().min(1),
  isDefault: y(),
  supportsExplicitModelFlag: y()
}).strict(), uu = g({
  modelId: n().min(1),
  label: n().min(1),
  isDefault: y(),
  efforts: k(so),
  defaultEffort: so.optional(),
  effortsKnown: y().optional()
}).strict(), Ms = A([
  "working",
  "waiting",
  "blocked",
  "idle",
  "done",
  "closed"
]), pu = g({
  sessionId: n().min(1),
  title: n(),
  isHome: y(),
  isGroupReadonlyProxy: y(),
  agentId: n().min(1).optional(),
  modelId: n().min(1).optional(),
  effort: so.optional(),
  state: Ms,
  lastActivityAtIso: n().min(1)
}).strict(), fu = g({
  environmentId: z("environmentId"),
  memberId: z("memberId"),
  preferredSessionId: zo("preferredSessionId").optional(),
  agentId: z("agentId", 64).optional(),
  modelId: xs(160).optional(),
  effort: so.optional(),
  rotateOnModelChange: y().optional(),
  forceNewSession: y().optional(),
  sessionTitle: n().min(1).max(200).optional(),
  projectContextHeader: n().max(1024).optional()
}).strict(), hu = A([
  "retry",
  "cold_launch",
  "switch_fallback_model"
]), Ns = g({
  kind: hu,
  labelZh: n().min(1),
  agentId: n().min(1).optional(),
  modelId: n().min(1).optional(),
  effort: so.optional()
}).strict(), gu = g({
  ok: M(!0),
  session: pu,
  coldStarted: y(),
  rotatedForModelChange: y(),
  contextHeaderToInject: n().max(1024).optional()
}).strict(), Iu = g({
  ok: M(!1),
  errorCode: n().min(1),
  error: n().min(1),
  recoverableActions: k(Ns).optional()
}).strict(), rh = De("ok", [
  gu,
  Iu
]), dh = g({
  ok: y(),
  sessionId: n().min(1),
  title: n(),
  error: n().optional()
}).strict(), _u = g({
  environmentId: z("environmentId").default("local"),
  memberId: z("memberId"),
  sessionId: zo("sessionId"),
  limit: h().int().min(1).max(120).optional()
}).strict(), ch = g({
  ok: y(),
  environmentId: n().min(1),
  memberId: n().min(1),
  sessionId: n().min(1),
  sessionTitle: n().optional(),
  sessionState: Ms.optional(),
  messages: k(ea),
  error: n().optional()
}).strict(), Os = A(["queue", "steer_now"]), Su = g({
  environmentId: z("environmentId"),
  memberId: z("memberId").optional(),
  sessionId: zo("sessionId"),
  text: n().max(16e3),
  deliveryMode: Os.default("queue"),
  retryRequestId: z("retryRequestId").optional(),
  projectContextHeader: n().max(1024).optional(),
  attachmentPaths: k(cu).max(16).optional(),
  skillId: wa.optional(),
  selectedSkillId: wa.optional()
}).strict().refine(
  (e) => e.selectedSkillId === void 0 || e.skillId === void 0 || e.selectedSkillId === e.skillId,
  {
    message: "Conflicting selectedSkillId and skillId",
    path: ["skillId"]
  }
), vu = g({
  ok: M(!0),
  requestId: n().min(1),
  sessionId: n().min(1),
  deliveryMode: Os,
  replayed: y().optional(),
  replyText: n().optional()
}).strict(), bu = g({
  ok: M(!1),
  errorCode: n().min(1),
  error: n().min(1),
  requestId: n().min(1).optional(),
  recoverableActions: k(Ns)
}).strict(), lh = De("ok", [
  vu,
  bu
]), ku = De("kind", [
  g({
    kind: M("decision_gate"),
    environmentId: z("environmentId"),
    gateId: z("gateId"),
    resolution: n().min(1).max(4e3),
    retryRequestId: z("retryRequestId").optional()
  }).strict(),
  g({
    kind: M("worker_permission"),
    environmentId: z("environmentId"),
    dispatchId: z("dispatchId"),
    approvalId: z("approvalId"),
    decision: A(["approve", "deny"]),
    reason: n().min(1).max(2e3),
    retryRequestId: z("retryRequestId").optional()
  }).strict(),
  g({
    kind: M("chat_waiting_reply"),
    environmentId: z("environmentId"),
    sessionId: zo("sessionId"),
    replyText: n().min(1).max(8e3),
    retryRequestId: z("retryRequestId").optional()
  }).strict()
]), mh = g({
  ok: y(),
  kind: A(["decision_gate", "worker_permission", "chat_waiting_reply"]),
  messageZh: n().min(1),
  error: n().optional()
}).strict(), uh = g({
  skillId: n().min(1),
  name: n().min(1),
  description: n(),
  source: A(["builtin", "host"]),
  providers: k(n().min(1)).optional()
}).strict(), yu = g({
  roleSlug: z("roleSlug", 64),
  displayName: n().trim().min(1).max(80),
  purpose: n().trim().min(1).max(500),
  agentId: z("agentId", 64).optional(),
  modelId: xs(128).optional(),
  skills: k(z("skill", 80)).max(24).optional()
}).strict(), ph = g({
  teamId: z("teamId", 64),
  teamName: n().trim().min(1).max(100),
  environmentId: z("environmentId").default("local"),
  projectPath: n().min(1).nullable().optional(),
  projectId: z("projectId").optional(),
  roles: k(yu).min(1).max(8)
}).strict(), Cu = g({
  roleSlug: n().min(1),
  displayName: n().min(1),
  roleDir: n().min(1),
  soulPath: n().min(1),
  registeredInOrca: y(),
  repoAddError: n().optional()
}).strict(), fh = g({
  ok: y(),
  teamId: n().min(1),
  teamName: n().min(1),
  roles: k(Cu),
  messageZh: n().min(1),
  error: n().optional()
}).strict(), hh = g({
  ok: y(),
  botId: n().min(1),
  soulPath: n().min(1),
  editableBody: n(),
  lockedRedLines: n(),
  redLinesSha256: n().regex(/^[a-f0-9]{64}$/),
  installedSkills: k(n()),
  hasVideoStudioMcp: y(),
  error: n().optional()
}).strict(), gh = g({
  botId: z("botId"),
  editableBody: n().max(48e3),
  expectedRedLinesSha256: n().regex(/^[a-f0-9]{64}$/),
  enabledSkills: k(z("skill", 80)).max(24).optional()
}).strict(), Ih = g({
  ok: y(),
  botId: n().min(1),
  soulPath: n().optional(),
  redLinesSha256: n().optional(),
  installedSkills: k(n()).optional(),
  errorCode: n().optional(),
  messageZh: n().min(1)
}).strict(), Au = ["video-studio"], Tu = A(Au), _h = g({
  environmentId: z("environmentId").default("local"),
  botId: z("botId"),
  action: A(["add", "rm"]),
  toolName: Tu.default("video-studio")
}).strict(), Sh = g({
  ok: y(),
  botId: n().min(1),
  action: A(["add", "rm"]),
  toolName: n().min(1),
  hasVideoStudioMcp: y(),
  messageZh: n().min(1),
  error: n().optional()
}).strict(), eo = 1024, Eu = 200;
function qt(e, t) {
  return we(e).replace(/[\r\n\0[\]"]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
}
function Ru(e, t = Eu) {
  if (e.length <= t) return e;
  const o = Math.max(24, Math.floor((t - 3) * 0.4)), a = Math.max(24, t - 3 - o);
  return `${e.slice(0, o)}...${e.slice(-a)}`;
}
function vo(e) {
  const t = we(e);
  return t.length <= eo ? t : `${t.slice(0, eo - 1)}]`;
}
function vh(e) {
  const t = e.projectPath?.trim() || e.projectId?.trim() || "untitled-project", o = Ru(
    we(t).replace(/[\r\n\0"]+/g, "_")
  ), a = Number.isFinite(e.revision) ? Math.max(0, Math.trunc(e.revision)) : 0, r = (e.carrier ?? "desktop").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32) || "desktop", s = vo(
    `[OVS-Context: project="${o}" rev=${a} carrier="${r}"]`
  ), c = e.visualBible;
  if (!(!!c || !!e.activeLutId?.trim() || !!e.assetReferences?.length))
    return s;
  const d = [], l = e.activeLutId?.trim() || c?.filmGrainAndLut?.trim();
  if (l && d.push(`lut="${qt(l, 64)}"`), c?.locked !== void 0 && d.push(`bibleLocked=${c.locked ? "true" : "false"}`), c?.palette?.length) {
    const u = c.palette.slice(0, 6).map((f) => qt(f, 24)).filter(Boolean).join(",");
    u && d.push(`palette="${u}"`);
  }
  c?.lightingAndLens && d.push(`lighting="${qt(c.lightingAndLens, 96)}"`), c?.typographyRule && d.push(`type="${qt(c.typographyRule, 80)}"`);
  const m = Array.from(
    /* @__PURE__ */ new Set([
      ...c?.referenceAssetIds ?? [],
      ...e.assetReferences?.map((u) => u.id) ?? []
    ])
  ).map((u) => qt(u, 48)).filter(Boolean).slice(0, 8);
  m.length > 0 && d.push(`assets="${m.join(",")}"`), d.push('antiPlastic="no-waxy-skin|no-neon-glare|no-collage-cuts|4x3-contact-sheet"');
  let p = vo(
    `[OVS-Context: project="${o}" rev=${a} carrier="${r}" ${d.join(" ")}]`
  );
  if (we(
    `[OVS-Context: project="${o}" rev=${a} carrier="${r}" ${d.join(" ")}]`
  ).length > eo) {
    let u = `[OVS-Context: project="${o}" rev=${a} carrier="${r}" ${d.join(" ")}]`;
    for (; d.length > 1 && we(u).length > eo; )
      d.splice(d.length - 2, 1), u = `[OVS-Context: project="${o}" rev=${a} carrier="${r}" ${d.join(" ")}]`;
    p = we(u).length > eo ? s : vo(u);
  }
  return vo(p);
}
const xu = /^##\s+Red\s*Lines\b[^\n]*$/im, Mu = /^##\s+/m, Nu = /^#{1,6}\s+Red\s*Lines\b/im, bh = /^#{1,6}\s+Red\s*Lines\b/gim, Ou = /^[ \t]*(`{3,}|~{3,})(.*)$/;
function kh(e) {
  return Nu.test(e);
}
function yh(e) {
  let t = null, o = 0;
  for (const a of e.replace(/\r\n/g, `
`).split(`
`)) {
    const r = Ou.exec(a);
    if (!r) continue;
    const s = r[1], c = r[2] ?? "", i = s[0];
    t === null ? (t = i, o = s.length) : i === t && s.length >= o && c.trim().length === 0 && (t = null, o = 0);
  }
  return t !== null;
}
function Ch(e) {
  const t = e.replace(/\r\n/g, `
`), o = xu.exec(t);
  if (!o || o.index === void 0)
    return {
      editableBody: t.trimEnd(),
      lockedRedLines: "",
      redLinesSha256: he("")
    };
  const a = o.index, r = a + o[0].length, s = t.slice(r), c = Mu.exec(s), i = c && c.index !== void 0 ? r + c.index : t.length, d = t.slice(a, i).trim(), l = t.slice(0, a).trimEnd(), m = t.slice(i).trimStart();
  return {
    editableBody: [l, m].filter(Boolean).join(`

`).trimEnd(),
    lockedRedLines: d,
    redLinesSha256: he(d)
  };
}
function Ah(e, t) {
  const o = e.replace(/\r\n/g, `
`).trimEnd(), a = t.replace(/\r\n/g, `
`).trim();
  return a ? o ? `${o}

${a}
` : `${a}
` : o ? `${o}
` : "";
}
function Wt(e) {
  return Ke(e) || /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----/i.test(e) ? !0 : /\b(?:sk-proj-|sk-ant-|sk-or-v1-|fal_key_[A-Za-z0-9_-]{4,}|fal-[A-Za-z0-9_-]{8,})/i.test(
    e
  );
}
const Pu = Object.freeze([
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
  ...jo.map((e) => ({
    skillId: e.skillId,
    name: e.skillId,
    description: `${e.labelZh}：${e.descriptionZh}`,
    source: "builtin"
  }))
]);
function Th(e = {}) {
  const t = e.environments ? e.environments.map((i) => lu.parse(i)) : [
    {
      id: "local",
      label: "离线本地引擎",
      isLocal: !0,
      reachable: !0
    }
  ], o = e.engines ? e.engines.map((i) => mu.parse(i)) : [], a = /* @__PURE__ */ new Map();
  if (e.modelsByAgent)
    for (const [i, d] of Object.entries(e.modelsByAgent))
      a.set(
        i,
        d.map((l) => uu.parse(l))
      );
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let c = 0;
  return {
    providerId: "standalone",
    async listEnvironments() {
      return [...t];
    },
    async listInstalledEngines(i) {
      return de(i), [...o];
    },
    async listEngineModels(i, d) {
      de(i);
      const l = de(d);
      return [...a.get(l) ?? []];
    },
    async listMemberSessions(i, d) {
      const l = de(d), m = de(i);
      return [...r.values()].filter(
        (p) => p.environmentId === m && p.memberId === l
      ).map((p) => p.session).sort((p, u) => u.lastActivityAtIso.localeCompare(p.lastActivityAtIso));
    },
    async ensureMemberSession(i) {
      const d = fu.parse(i), l = de(d.environmentId), m = de(d.memberId), p = d.preferredSessionId ? de(rt(d.preferredSessionId)) : void 0;
      if (d.agentId && o.length > 0) {
        const _ = de(d.agentId);
        if (!o.find((S) => S.agentId === _)) {
          const S = o.find((R) => R.isDefault) ?? o[0];
          return {
            ok: !1,
            errorCode: "AGENT_ENGINE_UNAVAILABLE",
            error: `当前环境中未检测到可用引擎「${_}」。`,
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
        (_) => _.environmentId === l && _.memberId === m && !_.session.isGroupReadonlyProxy && _.session.state !== "closed"
      );
      if (!d.forceNewSession) {
        const _ = p ? u.find(
          (T) => T.session.sessionId === p
        ) : u[0];
        if (_ && (!d.rotateOnModelChange || (!d.agentId || _.session.agentId === d.agentId) && (!d.modelId || _.session.modelId === d.modelId) && (!d.effort || _.session.effort === d.effort)))
          return {
            ok: !0,
            session: _.session,
            coldStarted: !1,
            rotatedForModelChange: !1
          };
      }
      c += 1;
      const f = (/* @__PURE__ */ new Date()).toISOString(), I = `standalone_${m}_${c}`, b = d.agentId ?? o.find((_) => _.isDefault)?.agentId ?? o[0]?.agentId ?? "standalone-builtin", v = {
        sessionId: I,
        title: d.sessionTitle ?? `${m} · 对话 ${c}`,
        isHome: u.length === 0 && !d.rotateOnModelChange,
        isGroupReadonlyProxy: !1,
        agentId: b,
        ...d.modelId ? { modelId: d.modelId } : {},
        ...d.effort ? { effort: d.effort } : {},
        state: "idle",
        lastActivityAtIso: f
      };
      return r.set(I, {
        session: v,
        memberId: m,
        environmentId: l,
        turns: []
      }), {
        ok: !0,
        session: v,
        coldStarted: !d.rotateOnModelChange,
        rotatedForModelChange: !!d.rotateOnModelChange,
        ...d.projectContextHeader ? { contextHeaderToInject: d.projectContextHeader } : {}
      };
    },
    async renameSession(i, d, l) {
      de(i);
      const m = de(
        rt(d)
      );
      if (un(m))
        return {
          ok: !1,
          sessionId: m,
          title: l,
          error: "群代理会话为只读会话，不允许重命名"
        };
      const p = l.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
      if (!p || p.startsWith("-") || Wt(p))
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
      const d = Su.parse(i);
      de(d.environmentId);
      const l = de(
        rt(d.sessionId)
      );
      if (un(l))
        return {
          ok: !1,
          errorCode: "GROUP_PROXY_REFUSAL",
          error: "群代理会话为只读镜像，请开启直连会话。",
          recoverableActions: [
            { kind: "cold_launch", labelZh: "自动重启新会话并重发" }
          ]
        };
      if (d.retryRequestId) {
        const _ = s.get(d.retryRequestId);
        if (_ && _.ok)
          return { ..._, replayed: !0 };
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
      const p = `req_standalone_${c}`, u = (/* @__PURE__ */ new Date()).toISOString(), f = /^(\[OVS-Turn:[^\]\r\n]+\])\s*([\s\S]*)$/.exec(d.text), I = d.projectContextHeader ? f ? `${f[1]} ${d.projectContextHeader}

${f[2]}` : `${d.projectContextHeader}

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
      const b = e.onSendTurn ? await e.onSendTurn({
        session: m.session,
        text: I,
        deliveryMode: d.deliveryMode
      }) : void 0, v = {
        ok: !0,
        requestId: p,
        sessionId: l,
        deliveryMode: d.deliveryMode,
        ...b?.replyText !== void 0 ? { replyText: b.replyText } : {}
      };
      return s.set(p, v), v;
    },
    async resolveRuntimeApproval(i) {
      const d = ku.parse(i);
      de(d.environmentId);
      const l = e.knownApprovalIds ? new Set(e.knownApprovalIds) : null;
      if (d.kind === "decision_gate") {
        const I = Rt(d.gateId), b = d.resolution.replace(/\0/g, "").trim();
        return !I.ok || l && !l.has(I.value) || !b || b.startsWith("-") || Wt(b) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的决策门控标识或参数",
          error: I.ok ? "INVALID_APPROVAL_INPUT" : I.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: `已记录决策结果：${b}`
        };
      }
      if (d.kind === "worker_permission") {
        const I = Rt(d.dispatchId), b = Rt(d.approvalId), v = d.reason.replace(/\0/g, "").trim();
        return !I.ok || !b.ok || l && !l.has(b.value) || !v || v.startsWith("-") || Wt(v) ? {
          ok: !1,
          kind: d.kind,
          messageZh: "无效的审批目标标识或参数",
          error: I.ok ? b.ok ? "INVALID_APPROVAL_INPUT" : b.messageZh : I.messageZh
        } : {
          ok: !0,
          kind: d.kind,
          messageZh: d.decision === "approve" ? "已批准本次执行权限" : "已拒绝本次权限请求"
        };
      }
      const m = rt(d.sessionId), p = Rt(m), u = d.replyText.replace(/\0/g, "").trim(), f = p.ok ? r.get(p.value) : void 0;
      return !p.ok || un(p.value) || !f || f.session.state === "closed" || !u || u.startsWith("-") || Wt(u) ? {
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
      return de(i), [...e.skills ?? Pu];
    },
    async readMemberSessionHistory(i) {
      const d = _u.parse(i), l = de(d.environmentId), m = de(d.memberId), p = de(
        rt(d.sessionId)
      ), u = Math.min(120, Math.max(1, d.limit ?? 60)), f = r.get(p);
      if (!f || f.environmentId !== l || f.memberId !== m)
        return {
          ok: !1,
          environmentId: l,
          memberId: m,
          sessionId: p,
          messages: [],
          error: "目标会话未通过成员归属校验，已拒绝读取。"
        };
      const b = f.turns.slice(-u).map(
        (v, _) => ea.parse({
          messageId: `msg_standalone_${p}_${_}`,
          senderType: "user",
          senderId: "creator-local",
          senderName: "创作者",
          content: we(v.text) || "（空消息）",
          mentions: [],
          routedToBotIds: [m],
          sourceCarrier: "desktop-standalone",
          orcaChatId: p,
          readOnlySideChat: !0,
          createdAtIso: v.createdAtIso
        })
      );
      return {
        ok: !0,
        environmentId: l,
        memberId: m,
        sessionId: p,
        sessionTitle: we(f.session.title),
        sessionState: f.session.state,
        messages: b
      };
    }
  };
}
function En(e) {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (Array.isArray(e))
    return e.map((o) => En(o));
  const t = {};
  for (const [o, a] of Object.entries(e))
    t[o] = En(a);
  return t;
}
function Pt(e) {
  const t = globalThis.structuredClone;
  return typeof t == "function" ? t(e) : En(e);
}
function xe(e) {
  return Pt(e);
}
class Eh {
  _current;
  _undoStack = [];
  _redoStack = [];
  _maxDepth;
  _now;
  constructor(t, o = {}) {
    const a = o.maxDepth ?? 100;
    if (!Number.isInteger(a) || a < 1)
      throw new RangeError(
        `CommandHistory maxDepth must be an integer >= 1, received ${a}`
      );
    this._current = xe(t), this._maxDepth = a, this._now = o.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return xe(this._current);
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
    const a = xe(o), r = xe(this._current), s = xe(t.apply(r));
    return this._undoStack.push({
      id: t.id,
      label: t.label,
      before: a,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, xe(this._current);
  }
  push(t, o) {
    return this.execute({
      label: t,
      apply: () => o
    });
  }
  /** Apply an immutable change to data that should survive undo and redo. */
  patchSnapshots(t) {
    const o = ({ before: a, after: r, ...s }) => ({
      ...s,
      before: t(a),
      after: t(r)
    });
    this._current = t(this._current), this._undoStack = this._undoStack.map(o), this._redoStack = this._redoStack.map(o);
  }
  undo() {
    const t = this._undoStack.pop();
    return t ? (this._redoStack.push(t), this._current = xe(t.before), xe(this._current)) : null;
  }
  redo() {
    const t = this._redoStack.pop();
    return t ? (this._undoStack.push(t), this._current = xe(t.after), xe(this._current)) : null;
  }
  reset(t) {
    this._current = xe(t), this._undoStack = [], this._redoStack = [];
  }
}
const $u = "tl_main", pn = (e, t, o) => ({
  id: e,
  name: t,
  kind: o,
  clips: [],
  markers: [],
  muted: !1,
  solo: !1,
  locked: !1,
  volumeDb: 0
}), wu = () => [
  pn("trk_v1", "V1 主画面", "video"),
  pn("trk_a1", "A1 音频", "audio"),
  pn("trk_s1", "S1 字幕", "subtitle")
], qo = (e) => {
  const t = e.trim();
  if (!t || t.length > 160) throw new Error("Timeline name must be 1..160 chars");
  return t;
}, ra = (e, t) => {
  const o = t?.trim() || "tl";
  if (!e.has(o))
    return e.add(o), o;
  let a = 2;
  for (; e.has(`${o}_${a}`); ) a += 1;
  const r = `${o}_${a}`;
  return e.add(r), r;
}, gt = (e, t, o) => ({
  ...e,
  timelines: o,
  activeTimelineId: t.id,
  settings: t.settings,
  tracks: t.tracks,
  playhead: t.playhead,
  selectedClipId: t.selectedClipId ?? null
});
function ft(e) {
  return e.activeTimelineId ?? e.timelines?.[0]?.id ?? $u;
}
function dt(e) {
  return e.timelines?.length ? e.timelines : [{
    id: ft(e),
    name: "主时间轴",
    settings: e.settings,
    tracks: e.tracks,
    playhead: e.playhead,
    selectedClipId: e.selectedClipId ?? null,
    createdAt: e.createdAt,
    updatedAt: e.updatedAt
  }];
}
function Qe(e) {
  const t = e.timelines;
  if (!t?.length) return e;
  const o = e.activeTimelineId ?? t[0].id, a = Math.max(0, t.findIndex((i) => i.id === o)), r = t[a], s = e.selectedClipId ?? null;
  if (e.activeTimelineId === r.id && r.settings === e.settings && r.tracks === e.tracks && r.playhead === e.playhead && (r.selectedClipId ?? null) === s) return e;
  const c = t.slice();
  return c[a] = { ...r, settings: e.settings, tracks: e.tracks, playhead: e.playhead, selectedClipId: s }, { ...e, timelines: c, activeTimelineId: r.id };
}
function Wo(e) {
  const t = Qe(e);
  if (t.timelines?.length)
    return { doc: t, tls: t.timelines.slice(), activeId: t.activeTimelineId ?? t.timelines[0].id };
  const o = ft(t), a = {
    id: o,
    name: "主时间轴",
    settings: t.settings,
    tracks: t.tracks,
    playhead: t.playhead,
    selectedClipId: t.selectedClipId ?? null,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt
  };
  return { doc: t, tls: [a], activeId: o };
}
function Rh(e, t) {
  const { doc: o, tls: a, activeId: r } = Wo(e), s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = new Set(a.map((p) => p.id)), i = ra(c, t.id ?? `tl_${a.length + 1}`), d = la.parse({ ...o.settings, ...t.settings }), l = Gs.parse({
    id: i,
    name: qo(t.name),
    settings: d,
    tracks: t.tracks ? Pt(t.tracks) : wu(),
    playhead: w(0, d.fps),
    selectedClipId: null,
    createdAt: s,
    updatedAt: s
  }), m = [...a, l];
  if (t.switchTo === !1) {
    const p = m.find((u) => u.id === r) ?? m[0];
    return gt(o, p, m);
  }
  return gt(o, l, m);
}
function xh(e, t, o) {
  const { doc: a, tls: r, activeId: s } = Wo(e), c = r.findIndex((I) => I.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = r[c], d = o?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((I) => I.id)), m = ra(l, o?.id ?? `${i.id}_copy`), p = qo((o?.name ?? `${i.name} 副本`).slice(0, 160)), u = { ...Pt(i), id: m, name: p, createdAt: d, updatedAt: d }, f = [...r.slice(0, c + 1), u, ...r.slice(c + 1)];
  if (o?.switchTo === !1) {
    const I = f.find((b) => b.id === s) ?? f[0];
    return gt(a, I, f);
  }
  return gt(a, u, f);
}
function Mh(e, t) {
  const o = Qe(e);
  if (!o.timelines?.length) {
    if (t === ft(o)) return o;
    throw new Error(`Timeline not found: ${t}`);
  }
  const a = o.timelines.find((r) => r.id === t);
  if (!a) throw new Error(`Timeline not found: ${t}`);
  return gt(o, a, o.timelines);
}
function Nh(e, t, o) {
  const a = qo(o), { doc: r, tls: s } = Wo(e), c = s.findIndex((d) => d.id === t);
  if (c < 0) throw new Error(`Timeline not found: ${t}`);
  const i = (/* @__PURE__ */ new Date()).toISOString();
  return s[c] = { ...s[c], name: a, updatedAt: i }, { ...r, timelines: s, activeTimelineId: r.activeTimelineId ?? s[0].id };
}
function Oh(e, t) {
  const o = e.timelines;
  if (!o || o.length <= 1) throw new Error("Cannot delete the last remaining timeline");
  const a = Qe(e), r = a.timelines, s = r.findIndex((d) => d.id === t);
  if (s < 0) throw new Error(`Timeline not found: ${t}`);
  const c = r.filter((d) => d.id !== t), i = a.activeTimelineId === t ? c[Math.min(s, c.length - 1)] : c.find((d) => d.id === a.activeTimelineId) ?? c[0];
  return gt(a, i, c);
}
function Ph(e, t, o) {
  const { doc: a, tls: r, activeId: s } = Wo(e), c = Qe(t), i = dt(c), d = o?.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), l = new Set(r.map((S) => S.id)), m = o?.namePrefix?.trim(), p = i.map((S) => {
    const R = Pt(S), x = ra(l, R.id), E = m ? `${m} ${R.name}` : R.name;
    return { ...R, id: x, name: qo(E.slice(0, 160)), updatedAt: d };
  }), u = new Set(a.luts.map((S) => S.id)), f = [...a.luts, ...c.luts.filter((S) => !u.has(S.id)).map(Pt)], I = new Set(a.nodeGraphs.map((S) => S.id)), b = [...a.nodeGraphs, ...c.nodeGraphs.filter((S) => !I.has(S.id)).map(Pt)], v = [...r, ...p], _ = { ...a, luts: f, nodeGraphs: b }, T = o?.switchTo === !1 ? v.find((S) => S.id === s) ?? v[0] : p[0];
  return gt(_, T, v);
}
const Ps = 85, za = 2, qa = 45, Wa = 35, $s = [
  "D1_composition",
  "D2_color_lut",
  "D3_kinetic_type",
  "D4_rhythm_av",
  "D5_hook_arc",
  "D6_visual_purity"
], Du = A($s), Do = Object.freeze({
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
}), Lu = g({
  meanYavg: h().finite().min(0).max(255),
  clipHighRatio: h().finite().min(0).max(1),
  maxSceneLumaJump: h().finite().min(0).max(255)
}).strict(), Fu = g({
  integratedLufs: h().finite(),
  truePeakDbtp: h().finite(),
  meanBeatOffsetFrames: h().finite().min(0),
  midFilmSilenceGapCount: h().int().min(0).default(0),
  maxMidFilmSilenceGapSec: h().finite().min(0).default(0)
}).strict(), da = g({
  blackFrameRatio: h().finite().min(0).max(1),
  colorbarOrSyntheticDetected: y(),
  overlayCollisionCount: h().int().min(0),
  rawPromptLeakDetected: y(),
  missingClipDetected: y().default(!1),
  testsrc2Detected: y().default(!1),
  primitiveCgDetected: y().default(!1),
  faceOrAnatomyArtifactDetected: y().default(!1),
  aiSlopMgDetected: y().default(!1),
  plasticAiLookDetected: y().default(!1),
  collageStyleMismatchDetected: y().default(!1),
  crossShotLuminanceJumpMax: h().finite().min(0).optional(),
  crossShotChromaJumpMax: h().finite().min(0).optional(),
  lumaStats: Lu,
  audioStats: Fu
}).strict(), vt = g({
  maxPoints: h().finite().positive(),
  floorPoints: h().finite().nonnegative(),
  earnedPoints: h().finite().min(0),
  passedFloor: y(),
  notesZh: n().min(1).optional()
}).strict().refine(
  (e) => e.floorPoints <= e.maxPoints && e.earnedPoints <= e.maxPoints,
  {
    message: "Dimension floorPoints and earnedPoints must not exceed maxPoints"
  }
), Bu = g({
  D1_composition: vt,
  D2_color_lut: vt,
  D3_kinetic_type: vt,
  D4_rhythm_av: vt,
  D5_hook_arc: vt,
  D6_visual_purity: vt
}).strict(), Uu = A(["S", "A", "B", "REJECT"]), ws = Ee([
  M(0),
  M(1),
  M(2)
]), Zu = g({
  clipId: n().min(1),
  timecodeRange: n().min(1),
  timecode: n().min(1).optional(),
  atSec: h().finite().min(0).optional(),
  violationCode: n().min(1).optional(),
  preservePassingShots: y().optional(),
  ownerRoleKey: n().min(1),
  dimensionKey: Du.optional(),
  issueZh: n().min(1),
  exactFixPrescriptionZh: n().min(1)
}).strict(), Ds = g({
  round: ws,
  totalScore: h().finite().min(0).max(100),
  gradeTier: Uu,
  purityHardGatePassed: y(),
  passedReleaseGate: y(),
  purityViolationReasonsZh: k(n().min(1)).default([]),
  continuityWarningsZh: k(n().min(1)).optional(),
  dimensions: Bu,
  telemetry: da,
  surgicalCritiques: k(Zu),
  summaryZh: n().min(1).optional()
}).strict().superRefine((e, t) => {
  let o = 0, a = !0;
  for (const d of $s) {
    const l = Do[d], m = e.dimensions[d];
    m.maxPoints !== l.maxPoints && t.addIssue({
      code: j.custom,
      path: ["dimensions", d, "maxPoints"],
      message: `Dimension ${d} maxPoints must equal canonical spec (${l.maxPoints})`
    }), m.floorPoints !== l.floorPoints && t.addIssue({
      code: j.custom,
      path: ["dimensions", d, "floorPoints"],
      message: `Dimension ${d} floorPoints must equal canonical spec (${l.floorPoints})`
    }), m.earnedPoints > l.maxPoints && t.addIssue({
      code: j.custom,
      path: ["dimensions", d, "earnedPoints"],
      message: `Dimension ${d} earnedPoints (${m.earnedPoints}) exceeds maxPoints (${l.maxPoints})`
    });
    const p = m.earnedPoints >= l.floorPoints;
    m.passedFloor !== p && t.addIssue({
      code: j.custom,
      path: ["dimensions", d, "passedFloor"],
      message: `Dimension ${d} passedFloor must match earnedPoints >= ${l.floorPoints}`
    }), p || (a = !1), o += m.earnedPoints;
  }
  const r = Math.round(o * 100) / 100;
  Math.abs(e.totalScore - r) > 0.01 && t.addIssue({
    code: j.custom,
    path: ["totalScore"],
    message: `totalScore (${e.totalScore}) does not match dimension sum (${r})`
  });
  const s = Ls(e.telemetry);
  e.purityHardGatePassed !== s.passed && t.addIssue({
    code: j.custom,
    path: ["purityHardGatePassed"],
    message: `purityHardGatePassed (${String(e.purityHardGatePassed)}) does not match telemetry purity evaluation (${String(s.passed)})`
  }), !e.purityHardGatePassed && e.purityViolationReasonsZh.length === 0 && t.addIssue({
    code: j.custom,
    path: ["purityViolationReasonsZh"],
    message: "purityViolationReasonsZh must not be empty when purityHardGatePassed is false"
  }), !s.passed && e.dimensions.D6_visual_purity.earnedPoints !== 0 && t.addIssue({
    code: j.custom,
    path: ["dimensions", "D6_visual_purity", "earnedPoints"],
    message: "D6_visual_purity earnedPoints must be 0 when purity hard-gate fails"
  });
  const c = s.passed && e.purityHardGatePassed && e.totalScore >= Ps && a;
  e.passedReleaseGate !== c && t.addIssue({
    code: j.custom,
    path: ["passedReleaseGate"],
    message: `passedReleaseGate (${String(e.passedReleaseGate)}) violates purity/score/floor invariants`
  });
  let i;
  !s.passed || e.totalScore < 75 ? i = "REJECT" : a ? e.totalScore >= 90 ? i = "S" : e.totalScore >= 85 ? i = "A" : i = "B" : i = "B", e.gradeTier !== i && t.addIssue({
    code: j.custom,
    path: ["gradeTier"],
    message: `gradeTier ("${e.gradeTier}") does not match expected tier ("${i}")`
  });
});
function Ls(e) {
  const t = da.parse(e), o = [], a = [];
  return t.testsrc2Detected && (o.push("TESTSRC2_DETECTED"), a.push("检测到测试信号画面（testsrc2），严禁作为成片交付。")), t.colorbarOrSyntheticDetected && (o.push("COLORBAR_OR_SYNTHETIC_DETECTED"), a.push("检测到彩条或占位合成图（colorbar/synthetic），必须替换为真实媒体镜头。")), t.missingClipDetected && (o.push("MISSING_CLIP_DETECTED"), a.push("存在未绑定实拍或生成素材的缺失镜头（missing）。")), t.blackFrameRatio > 0 && (o.push("BLACK_FRAME_DETECTED"), a.push(
    `检测到黑帧占比 ${(t.blackFrameRatio * 100).toFixed(2)}% > 0%，必须裁剪或补帧。`
  )), t.overlayCollisionCount > 0 && (o.push("OVERLAY_COLLISION_DETECTED"), a.push(
    `检测到 ${t.overlayCollisionCount} 处字幕/标题/标签安全区重叠碰撞。`
  )), t.rawPromptLeakDetected && (o.push("RAW_PROMPT_LEAK_DETECTED"), a.push("检测到原始提示词文本泄漏到成片画面或字幕层。")), t.primitiveCgDetected && (o.push("PRIMITIVE_TOY_CG_VETO"), a.push(
    "检测到基础几何体或黑底线框拼装英雄主体（Primitive Toy-CG），必须替换为 AI 实拍/生成素材或 Studio PBR .glb 模型。"
  )), t.faceOrAnatomyArtifactDetected && (o.push("FACE_OR_ANATOMY_ARTIFACT_VETO"), a.push(
    "检测到远景小人脸或人体解剖畸变伪影（Small-Face/Anatomy Artifact），必须改用深色反光玻璃、全遮光头盔、剪影或独立大特写镜头。"
  )), t.aiSlopMgDetected && (o.push("AI_SLOP_MG_VETO"), a.push(
    "检测到 AI 味动效/字卡（紫青霓虹渐变、厚黑毛玻璃发光卡片、果冻回弹或表情符号堆砌），必须改用瑞士网格无框暖白 #F4F2EE + 1px 发丝线 + Alpha=0 电影感排版。"
  )), t.plasticAiLookDetected && (o.push("PLASTIC_AI_LOOK_VETO"), a.push(
    "检测到塑料 AI 质感（蜡质皮肤、廉价青紫霓虹反光、无阴影塑料材质、过曝高光或机械线性缓动），触发 PLASTIC_AI_LOOK_VETO 否决，必须改为自然光学对比与真实胶片质感。"
  )), t.collageStyleMismatchDetected && (o.push("COLLAGE_STYLE_MISMATCH_VETO"), a.push(
    "检测到跨镜头拼贴割裂（影调/色温/动势/视线跳变或 PPT 式硬切静音断层），触发 COLLAGE_STYLE_MISMATCH_VETO 否决，必须对齐 Visual Bible 与 J/L-cut 声画缝合。"
  )), t.audioStats.midFilmSilenceGapCount > 0 && (o.push("AUDIO_MIDFILM_SILENCE_GAP"), a.push(
    `检测到 ${t.audioStats.midFilmSilenceGapCount} 处片中异常静音断层（最长 ${t.audioStats.maxMidFilmSilenceGapSec.toFixed(2)}s），严禁无声 3D/AI 片段直接打断主音轨。`
  )), {
    passed: o.length === 0,
    violationCodes: o,
    reasonsZh: a
  };
}
const Vu = [
  ["BoxGeometry", /\bBoxGeometry\b/],
  ["TorusGeometry", /\bTorusGeometry\b/],
  ["ConeGeometry", /\bConeGeometry\b/],
  ["CylinderGeometry", /\bCylinderGeometry\b/],
  ["SphereGeometry", /\bSphereGeometry\b/],
  ["ExtrudeGeometry", /\bExtrudeGeometry\b/],
  ["WireframeGeometry", /\bWireframeGeometry\b/],
  ["wireframe:true", /\bwireframe\s*:\s*true\b/],
  ["wireframe=true", /\.wireframe\s*=\s*true\b/]
], Gu = /\bGLTFLoader\b|\.gl(?:b|tf)\b/i, Hu = /\b(?:car|vehicle|gt-?r|sports?\s*car|turbo|engine|piston|wheel|tire|chassis|watch|timepiece|product|bottle|phone|laptop|shoe|sneaker|human|character|face|portrait|hero|photoreal(?:istic)?)\b|汽车|跑车|涡轮|发动机|引擎|手表|腕表|产品|人物|主角|写实|实拍/i, ju = /setClearColor\(\s*0x0{6}\s*,\s*1\s*\)|background\s*:\s*["']#0{3,6}["']/i, Ku = /\balpha\s*:\s*(?:true|0)\b|setClearColor\(\s*0x[0-9a-f]{3,6}\s*,\s*0\s*\)|transparentAlpha\s*:\s*true|background\s*:\s*["']transparent["']/i;
function Fs(e) {
  return e.replace(
    /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g,
    (t) => t.startsWith("/*") || t.startsWith("//") ? " " : t
  );
}
function $h(e, t = "") {
  const o = Fs(e), a = [];
  for (const [l, m] of Vu)
    m.test(o) && a.push(l);
  if (a.length === 0)
    return {
      abused: !1,
      matchedPrimitives: [],
      reasonZh: "未检测到基础几何体拼装英雄主体。"
    };
  if (Gu.test(o))
    return {
      abused: !1,
      matchedPrimitives: a,
      reasonZh: "已使用 GLTFLoader / .glb(.gltf) 真实 PBR 模型资产，放行。"
    };
  const r = `${t}
${o}`, s = Hu.test(r), i = (a.includes("WireframeGeometry") || a.includes("wireframe:true") || a.includes("wireframe=true")) && (ju.test(o) || !Ku.test(o)), d = a.filter(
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
const zu = [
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
function wh(e) {
  const t = Fs(e), o = [];
  for (const [a, r] of zu)
    r.test(t) && o.push(a);
  return o.length >= 2 ? {
    abused: !0,
    matchedPatterns: o,
    violationCode: "AI_SLOP_MG_VETO",
    reasonZh: `检测到 AI 味动效组合（${o.join(", ")}），触发 AI_SLOP_MG_VETO 否决。`
  } : {
    abused: !1,
    matchedPatterns: o,
    reasonZh: "符合瑞士电影感极简 Alpha HUD 规范。"
  };
}
function Bs(e) {
  return Math.round(e * 100) / 100;
}
function at(e, t, o) {
  const a = Do[e];
  if (typeof t != "number" || !Number.isFinite(t) || t < 0 || t > a.maxPoints)
    throw new RangeError(
      `Invalid aesthetic score for ${e}: expected finite number in [0, ${a.maxPoints}], received ${String(t)}`
    );
  const r = Bs(t);
  return {
    maxPoints: a.maxPoints,
    floorPoints: a.floorPoints,
    earnedPoints: r,
    passedFloor: r >= a.floorPoints,
    ...o ? { notesZh: o } : {}
  };
}
function qu(e) {
  const t = ws.parse(e.round), o = da.parse(e.telemetry), a = Ls(o), r = at(
    "D1_composition",
    e.dimensionScores.D1_composition,
    e.dimensionNotesZh?.D1_composition
  ), s = [];
  o.crossShotLuminanceJumpMax !== void 0 && o.crossShotLuminanceJumpMax > qa && s.push(
    `跨镜头亮度跳变 ${o.crossShotLuminanceJumpMax.toFixed(1)} 超过电影连续性阈值 ${qa}。`
  ), o.crossShotChromaJumpMax !== void 0 && o.crossShotChromaJumpMax > Wa && s.push(
    `跨镜头色度跳变 ${o.crossShotChromaJumpMax.toFixed(1)} 超过电影连续性阈值 ${Wa}。`
  );
  const c = e.dimensionScores.D2_color_lut, i = s.length > 0 ? Math.max(
    0,
    Math.min(
      c - 4.5,
      Do.D2_color_lut.floorPoints - 0.5
    )
  ) : c, d = [
    e.dimensionNotesZh?.D2_color_lut,
    ...s
  ].filter(Boolean).join(" "), l = at(
    "D2_color_lut",
    i,
    d || void 0
  ), m = at(
    "D3_kinetic_type",
    e.dimensionScores.D3_kinetic_type,
    e.dimensionNotesZh?.D3_kinetic_type
  ), p = at(
    "D4_rhythm_av",
    e.dimensionScores.D4_rhythm_av,
    e.dimensionNotesZh?.D4_rhythm_av
  ), u = at(
    "D5_hook_arc",
    e.dimensionScores.D5_hook_arc,
    e.dimensionNotesZh?.D5_hook_arc
  );
  e.dimensionScores.D6_visual_purity !== void 0 && at(
    "D6_visual_purity",
    e.dimensionScores.D6_visual_purity
  );
  const f = a.passed ? e.dimensionScores.D6_visual_purity ?? Do.D6_visual_purity.maxPoints : 0, I = at(
    "D6_visual_purity",
    a.passed ? f : 0,
    a.passed ? e.dimensionNotesZh?.D6_visual_purity : a.reasonsZh.join(" ")
  ), b = {
    D1_composition: r,
    D2_color_lut: l,
    D3_kinetic_type: m,
    D4_rhythm_av: p,
    D5_hook_arc: u,
    D6_visual_purity: I
  }, v = Bs(
    r.earnedPoints + l.earnedPoints + m.earnedPoints + p.earnedPoints + u.earnedPoints + I.earnedPoints
  ), _ = Object.values(b).every((E) => E.passedFloor), T = a.passed && v >= Ps && _;
  let S;
  !a.passed || v < 75 ? S = "REJECT" : _ ? v >= 90 ? S = "S" : v >= 85 ? S = "A" : S = "B" : S = "B";
  const R = [
    ...e.surgicalCritiques ?? []
  ];
  if (!a.passed && R.length === 0)
    if (e.violatingShots && e.violatingShots.length > 0)
      for (const E of e.violatingShots) {
        const $ = E.timecode ?? (E.atSec !== void 0 ? `${E.atSec.toFixed(2)}s` : "00:00:00:00");
        R.push({
          clipId: E.clipId,
          timecodeRange: E.timecodeRange ?? `${$}-end`,
          timecode: $,
          ...E.atSec !== void 0 ? { atSec: E.atSec } : {},
          ...E.violationCode ? { violationCode: E.violationCode } : {},
          preservePassingShots: !0,
          ownerRoleKey: E.ownerRoleKey ?? "visual-grade-bot",
          dimensionKey: "D6_visual_purity",
          issueZh: E.issueZh ?? a.reasonsZh.join(" "),
          exactFixPrescriptionZh: E.exactFixPrescriptionZh ?? `仅局部重做镜头 ${E.clipId}（@${$}），保留其余已通过镜头（preserve passing shots），对齐 Visual Bible 与自然光学影调后重新抽检接触表。`
        });
      }
    else {
      const E = a.violationCodes[0], $ = E === "PLASTIC_AI_LOOK_VETO" ? "shot_plastic_01" : E === "COLLAGE_STYLE_MISMATCH_VETO" ? "shot_collage_01" : "timeline_master";
      R.push({
        clipId: $,
        timecodeRange: "00:00:00:00-end",
        timecode: "00:00:00:00",
        atSec: 0,
        ...E ? { violationCode: E } : {},
        preservePassingShots: !0,
        ownerRoleKey: "color-qa",
        dimensionKey: "D6_visual_purity",
        issueZh: a.reasonsZh.join(" "),
        exactFixPrescriptionZh: "仅局部重做并替换触发零缺陷门禁的异常片段，保留其余已通过镜头，消除塑料 AI 质感/拼贴割裂/黑帧/彩条/安全区文字碰撞后重新抽检接触表。"
      });
    }
  else s.length > 0 && R.length === 0 && R.push({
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
  const x = [e.summaryZh, ...s].filter(Boolean).join(" ");
  return Ds.parse({
    round: t,
    totalScore: v,
    gradeTier: S,
    purityHardGatePassed: a.passed,
    passedReleaseGate: T,
    purityViolationReasonsZh: [...a.reasonsZh],
    ...s.length > 0 ? { continuityWarningsZh: s } : {},
    dimensions: b,
    telemetry: o,
    surgicalCritiques: R,
    ...x ? { summaryZh: x } : {}
  });
}
function Dh(e) {
  return qu({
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
function Lh(e) {
  const t = Ds.parse(e);
  if (t.passedReleaseGate)
    return {
      shouldAutoRefine: !1,
      nextRound: null,
      decision: "PASS_RELEASE_GATE",
      targetClipIds: [],
      reasonZh: `成片评分 ${t.totalScore} 分（${t.gradeTier} 级），通过 85 分与零缺陷门禁，允许交付。`
    };
  const o = Array.from(
    new Set(t.surgicalCritiques.map((a) => a.clipId))
  );
  return t.round >= za ? {
    shouldAutoRefine: !1,
    nextRound: null,
    decision: "CIRCUIT_BREAKER_HUMAN_HANDOFF",
    targetClipIds: o,
    reasonZh: `已触发最大返修熔断上限（round=${t.round}/${za}），停止自动循环并呈递当前最佳版本（${t.totalScore} 分）交由人工裁决。`
  } : {
    shouldAutoRefine: !0,
    nextRound: t.round + 1,
    decision: "AUTO_REFINE_TARGETED_CLIPS",
    targetClipIds: o,
    reasonZh: `第 ${t.round} 轮评估 ${t.totalScore} 分未达 85 分或门禁条件，进入第 ${t.round + 1} 轮局部精准返修（${o.length} 个镜头）。`
  };
}
const Wu = 3, Yu = 20, Ya = 50, Xa = 5, Xu = A(["ADOPTED", "ROLLED_BACK"]), Us = g({
  ruleId: n().min(1),
  createdAtIso: n().min(1),
  scopeTag: n().min(1),
  problemClass: n().min(1),
  hypothesisZh: n().min(1),
  actionableDirectiveZh: n().trim().min(1).max(140),
  beforeScore: h().finite().min(0).max(100),
  afterScore: h().finite().min(0).max(100),
  rollbackSnapshotHash: n().min(1),
  status: Xu
}).strict(), Fh = g({
  schemaVersion: M(1),
  updatedAtIso: n().min(1),
  snapshotHash: n().min(1),
  rules: k(Us)
}).strict();
function Ju(e) {
  return e.trim().toLowerCase().replace(/[\s\u3000]+/g, " ").replace(/[，。！？、；：""''（）【】,.!?;:"'()[\]]/g, "");
}
function Qu(e) {
  return [
    e.scopeTag.trim().toLowerCase(),
    e.problemClass.trim().toLowerCase(),
    Ju(e.actionableDirectiveZh)
  ].join("::");
}
function xt(e) {
  return (e.afterScore - e.beforeScore) * 2 + e.afterScore * 0.05;
}
function Bh(e) {
  return he(ht(e));
}
function Uh(e, t = Wu) {
  if (e.length > t)
    throw new Error(
      `RRSI single-cycle mutation cap exceeded: received ${e.length}, max allowed is ${t}`
    );
}
function Zh(e, t = {}) {
  const o = Math.max(
    1,
    Math.min(
      t.hardCap ?? Ya,
      t.softThreshold ?? Yu
    )
  ), a = Math.max(
    o,
    t.hardCap ?? Ya
  ), r = [], s = /* @__PURE__ */ new Map(), c = [];
  let i = 0;
  for (const l of e) {
    const m = Us.parse(l);
    if (m.status !== "ADOPTED") {
      r.push(m);
      continue;
    }
    const p = Qu(m), u = s.get(p);
    if (!u) {
      s.set(p, m);
      continue;
    }
    i += 1;
    const f = xt(m), I = xt(u);
    f > I || f === I && m.createdAtIso > u.createdAtIso ? (c.push(u.ruleId), s.set(p, m)) : c.push(m.ruleId);
  }
  let d = Array.from(s.values());
  if (d.length > o || d.length > a) {
    const l = Math.min(o, a);
    d.sort((p, u) => {
      const f = xt(u) - xt(p);
      return f !== 0 ? f : u.createdAtIso !== p.createdAtIso ? u.createdAtIso.localeCompare(p.createdAtIso) : p.ruleId.localeCompare(u.ruleId);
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
function Vh(e, t, o = Xa) {
  const a = Math.max(0, Math.min(Xa, Math.floor(o)));
  if (a === 0) return [];
  const r = t.trim().toLowerCase(), s = e.filter((c) => {
    if (c.status !== "ADOPTED") return !1;
    const i = c.scopeTag.trim().toLowerCase();
    return i === r || i === "global";
  });
  return s.sort((c, i) => {
    const d = c.scopeTag.trim().toLowerCase() === r ? 1 : 0, l = i.scopeTag.trim().toLowerCase() === r ? 1 : 0, m = xt(c) + d * 10, p = xt(i) + l * 10;
    return p !== m ? p - m : i.afterScore !== c.afterScore ? i.afterScore - c.afterScore : i.createdAtIso !== c.createdAtIso ? i.createdAtIso.localeCompare(c.createdAtIso) : c.ruleId.localeCompare(i.ruleId);
  }), s.slice(0, a);
}
function bt(e, t, o, a) {
  try {
    const r = Ae(e), s = Ae(t);
    return r.num === s.num && r.den === s.den;
  } catch (r) {
    return a.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: o,
      message: r instanceof Error ? r.message : String(r)
    }), !0;
  }
}
function ep(e) {
  const t = new Set(e.nodes.map((c) => c.id)), o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const c of e.nodes)
    o.set(c.id, 0), a.set(c.id, []);
  for (const c of e.edges) {
    if (!t.has(c.fromNodeId) || !t.has(c.toNodeId))
      continue;
    const i = a.get(c.fromNodeId);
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
    const i = a.get(c) ?? [];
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
function Zs(e) {
  const t = [], o = ze.safeParse(e);
  if (!o.success) {
    for (const m of o.error.issues)
      t.push({
        code: "SCHEMA_INVALID",
        path: m.path.join(".") || "project",
        message: m.message
      });
    return { valid: !1, issues: t };
  }
  const a = (m, p, u, f) => {
    m.has(p) ? t.push({
      code: "DUPLICATE_ID",
      path: u,
      message: `Duplicate ${f} id "${p}"`
    }) : m.add(p);
  }, r = /* @__PURE__ */ new Set();
  e.luts.forEach((m, p) => {
    a(r, m.id, `luts[${p}].id`, "CubeLut3D");
  });
  const s = /* @__PURE__ */ new Set();
  e.nodeGraphs.forEach((m, p) => {
    a(s, m.id, `nodeGraphs[${p}].id`, "NodeGraph");
    const u = /* @__PURE__ */ new Set();
    let f = !1;
    m.nodes.forEach((v, _) => {
      a(
        u,
        v.id,
        `nodeGraphs[${p}].nodes[${_}].id`,
        "CompositorNode"
      ), v.kind === "output" && (f = !0), v.kind === "lut_3d" && v.params.lutId !== null && (r.has(v.params.lutId) || t.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${p}].nodes[${_}].params.lutId`,
        message: `LUT node "${v.id}" references missing CubeLut3D "${v.params.lutId}"`
      }));
    }), f || t.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${p}].nodes`,
      message: `NodeGraph "${m.id}" must contain at least one output node`
    });
    const I = /* @__PURE__ */ new Set();
    m.edges.forEach((v, _) => {
      a(
        I,
        v.id,
        `nodeGraphs[${p}].edges[${_}].id`,
        "CompositorEdge"
      ), u.has(v.fromNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${p}].edges[${_}].fromNodeId`,
        message: `Edge "${v.id}" references missing fromNodeId "${v.fromNodeId}"`
      }), u.has(v.toNodeId) || t.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${p}].edges[${_}].toNodeId`,
        message: `Edge "${v.id}" references missing toNodeId "${v.toNodeId}"`
      }), v.fromNodeId === v.toNodeId && t.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${p}].edges[${_}]`,
        message: `Edge "${v.id}" forms a self-loop on node "${v.fromNodeId}"`
      });
    });
    const b = ep(m);
    b.hasCycle && t.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${p}].edges`,
      message: `NodeGraph "${m.id}" contains a cycle involving nodes: ${b.cycleNodeIds.join(", ")}`
    });
  });
  const c = (m, p) => {
    const u = m.settings.fps;
    m.playhead.value < 0 && t.push({
      code: "NEGATIVE_TIMELINE_START",
      path: `${p}playhead.value`,
      message: `Project playhead cannot be negative (${m.playhead.value})`
    }), bt(m.playhead.rate, u, `${p}playhead.rate`, t) || t.push({
      code: "RATE_MISMATCH",
      path: `${p}playhead.rate`,
      message: `Project playhead rate (${m.playhead.rate}) does not match project.settings.fps (${u})`
    });
    const f = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Set();
    m.tracks.forEach((S, R) => {
      a(f, S.id, `${p}tracks[${R}].id`, "Track"), S.markers.forEach((E, $) => {
        a(
          v,
          E.id,
          `${p}tracks[${R}].markers[${$}].id`,
          "Marker"
        );
      });
      const x = [];
      if (S.clips.forEach((E, $) => {
        const N = `${p}tracks[${R}].clips[${$}]`;
        if (a(I, E.id, `${N}.id`, "Clip"), E.timelineStart.value < 0 && t.push({
          code: "NEGATIVE_TIMELINE_START",
          path: `${N}.timelineStart.value`,
          message: `Clip "${E.id}" has negative timelineStart (${E.timelineStart.value})`
        }), bt(
          E.timelineStart.rate,
          u,
          `${N}.timelineStart.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${N}.timelineStart.rate`,
          message: `Clip "${E.id}" timelineStart.rate (${E.timelineStart.rate}) does not match project.settings.fps (${u})`
        }), bt(
          E.sourceRange.startTime.rate,
          E.sourceRange.duration.rate,
          `${N}.sourceRange.duration.rate`,
          t
        ) || t.push({
          code: "RATE_MISMATCH",
          path: `${N}.sourceRange.duration.rate`,
          message: `Clip "${E.id}" sourceRange startTime.rate (${E.sourceRange.startTime.rate}) differs from duration.rate (${E.sourceRange.duration.rate})`
        }), E.sourceRange.duration.value <= 0)
          t.push({
            code: "NON_POSITIVE_DURATION",
            path: `${N}.sourceRange.duration.value`,
            message: `Clip "${E.id}" must have positive duration (received ${E.sourceRange.duration.value})`
          });
        else
          try {
            const P = V(
              E.timelineStart,
              E.sourceRange.duration
            );
            To(P), To(E.sourceRange), x.push({
              clipId: E.id,
              index: $,
              range: P
            });
          } catch (P) {
            t.push({
              code: "INVALID_TIME_RANGE",
              path: `${N}.timelineStart`,
              message: P instanceof Error ? P.message : String(P)
            });
          }
        E.nodeGraphId && !s.has(E.nodeGraphId) && t.push({
          code: "MISSING_NODE_GRAPH",
          path: `${N}.nodeGraphId`,
          message: `Clip "${E.id}" references unknown nodeGraphId "${E.nodeGraphId}"`
        });
        const C = [], D = /* @__PURE__ */ new Set();
        E.takes.forEach((P, K) => {
          const U = `${N}.takes[${K}]`;
          a(b, P.id, `${U}.id`, "TakeCandidate"), D.add(P.id), P.clipId !== E.id && t.push({
            code: "TAKE_CLIP_MISMATCH",
            path: `${U}.clipId`,
            message: `Take "${P.id}" has clipId "${P.clipId}" but belongs to clip "${E.id}"`
          }), P.status === "active" && C.push(P.id);
        }), C.length > 1 && t.push({
          code: "MULTIPLE_ACTIVE_TAKES",
          path: `${N}.takes`,
          message: `Clip "${E.id}" has multiple active takes: ${C.join(", ")}`
        }), E.activeTakeId ? D.has(E.activeTakeId) ? C.includes(E.activeTakeId) || t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${N}.activeTakeId`,
          message: `Clip "${E.id}" activeTakeId "${E.activeTakeId}" does not have status="active"`
        }) : t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${N}.activeTakeId`,
          message: `Clip "${E.id}" activeTakeId "${E.activeTakeId}" does not exist in clip.takes`
        }) : C.length > 0 && t.push({
          code: "INVALID_ACTIVE_TAKE",
          path: `${N}.activeTakeId`,
          message: `Clip "${E.id}" has active take "${C[0]}" but activeTakeId is unset`
        }), E.markers.forEach((P, K) => {
          a(
            v,
            P.id,
            `${N}.markers[${K}].id`,
            "Marker"
          );
        }), E.beatMarkers.forEach((P, K) => {
          const U = `${N}.beatMarkers[${K}]`;
          a(T, P.id, `${U}.id`, "AudioBeatMarker"), bt(P.time.rate, u, `${U}.time.rate`, t) || t.push({
            code: "RATE_MISMATCH",
            path: `${U}.time.rate`,
            message: `AudioBeatMarker "${P.id}" time.rate (${P.time.rate}) does not match project.settings.fps (${u})`
          });
        }), E.subtitleCues.forEach((P, K) => {
          const U = `${N}.subtitleCues[${K}]`;
          if (a(_, P.id, `${U}.id`, "SubtitleCue"), P.range.startTime.value < 0 && t.push({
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
              To(P.range);
            } catch (O) {
              t.push({
                code: "INVALID_TIME_RANGE",
                path: `${U}.range`,
                message: O instanceof Error ? O.message : String(O)
              });
            }
          (!bt(
            P.range.startTime.rate,
            u,
            `${U}.range.startTime.rate`,
            t
          ) || !bt(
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
        for (let E = 0; E < x.length; E++)
          for (let $ = E + 1; $ < x.length; $++) {
            const N = x[E], C = x[$];
            if (N && C)
              try {
                Uo(N.range, C.range) && t.push({
                  code: "OVERLAPPING_CLIPS",
                  path: `${p}tracks[${R}].clips[${C.index}]`,
                  message: `Clip "${C.clipId}" overlaps clip "${N.clipId}" on ${S.kind} track "${S.id}"`
                });
              } catch (D) {
                t.push({
                  code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                  path: `${p}tracks[${R}].clips[${C.index}]`,
                  message: D instanceof Error ? D.message : String(D)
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
    ), m.variants.forEach((u, f) => {
      a(
        d,
        u.id,
        `generationBatches[${p}].variants[${f}].id`,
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
const Vs = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function fn(e, t) {
  const o = Po(e, t);
  if (o)
    throw new Error(`Unsafe prototype-polluting key detected at ${o}`);
  return Z(e);
}
function Z(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Array.isArray(e))
    return e.map((o) => Z(o));
  const t = {};
  for (const o of Object.keys(e)) {
    if (Vs.has(o)) continue;
    const a = e[o];
    a !== void 0 && (t[o] = Z(a));
  }
  return t;
}
function bo(e) {
  if (e === null || typeof e != "object" || Array.isArray(e))
    return !1;
  const t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function Ce(e, t) {
  if (e === t) return !0;
  if (e === void 0 || t === void 0) return !1;
  try {
    return ht(e) === ht(t);
  } catch {
    return JSON.stringify(e) === JSON.stringify(t);
  }
}
function Ja(e, t) {
  const o = t.trim() || "tl";
  if (!e.has(o))
    return e.add(o), o;
  let a = 2;
  for (; e.has(`${o}_${a}`); )
    a += 1;
  const r = `${o}_${a}`;
  return e.add(r), r;
}
function Qa(e, t) {
  const o = e.trim() || "时间轴", a = Math.max(1, 160 - t.length - 1);
  return `${o.slice(0, a)} ${t}`.slice(0, 160);
}
function _e(e, t, o, a, r, s, c, i) {
  if (Ce(t, o))
    return t === void 0 ? void 0 : Z(t);
  if (i) {
    if (Ce(t, e))
      return o === void 0 ? void 0 : Z(o);
    if (Ce(o, e))
      return t === void 0 ? void 0 : Z(t);
  } else {
    if (t === void 0)
      return o === void 0 ? void 0 : Z(o);
    if (o === void 0)
      return Z(t);
  }
  if (bo(t) && bo(o) && (e === void 0 || bo(e))) {
    const m = bo(e) ? e : void 0, p = /* @__PURE__ */ new Set([
      ...Object.keys(t),
      ...Object.keys(o),
      ...m ? Object.keys(m) : []
    ]), u = {};
    for (const f of p) {
      if (Vs.has(f)) continue;
      const I = _e(
        m?.[f],
        t[f],
        o[f],
        a,
        `${r}.${s}`,
        f,
        c,
        i
      );
      I !== void 0 && (u[f] = I);
    }
    return u;
  }
  const d = a === "prefer_remote" ? "remote" : "local";
  c.push({
    scope: r,
    field: s,
    localValue: Z(t),
    remoteValue: Z(o),
    resolution: d,
    reason: "concurrent_scalar_edit"
  });
  const l = d === "remote" ? o : t;
  return l === void 0 ? void 0 : Z(l);
}
function ve(e, t, o, a, r, s, c, i, d) {
  const l = /* @__PURE__ */ new Map();
  for (const _ of e ?? []) {
    const T = _[a];
    typeof T == "string" && T.length > 0 && !l.has(T) && l.set(T, _);
  }
  const m = /* @__PURE__ */ new Map(), p = [];
  for (const _ of t ?? []) {
    const T = _[a];
    typeof T == "string" && T.length > 0 && !m.has(T) && (m.set(T, _), p.push(T));
  }
  const u = /* @__PURE__ */ new Map(), f = [];
  for (const _ of o ?? []) {
    const T = _[a];
    typeof T == "string" && T.length > 0 && !u.has(T) && (u.set(T, _), f.push(T));
  }
  const I = [], b = /* @__PURE__ */ new Set();
  for (const _ of p)
    b.has(_) || (b.add(_), I.push(_));
  for (const _ of f)
    b.has(_) || (b.add(_), I.push(_));
  const v = [];
  for (const _ of I) {
    const T = l.get(_), S = m.get(_), R = u.get(_);
    if (S && R) {
      if (Ce(S, R))
        v.push(Z(S));
      else if (i && T && Ce(T, S))
        v.push(Z(R));
      else if (i && T && Ce(T, R))
        v.push(Z(S));
      else if (d)
        v.push(d(T, S, R));
      else {
        const x = _e(
          T,
          S,
          R,
          r,
          `${s}:${_}`,
          "item",
          c,
          i
        );
        x && v.push(x);
      }
      continue;
    }
    if (S && !R) {
      if (!i || !T)
        v.push(Z(S));
      else if (!Ce(T, S)) {
        const x = r === "prefer_remote" ? "remote" : "local";
        c.push({
          scope: `${s}:${_}`,
          field: "presence",
          localValue: "modified",
          remoteValue: "deleted",
          resolution: x,
          reason: "delete_vs_modify"
        }), x === "local" && v.push(Z(S));
      }
      continue;
    }
    if (!S && R) {
      if (!i || !T)
        v.push(Z(R));
      else if (!Ce(T, R)) {
        const x = r === "prefer_remote" ? "remote" : "local";
        c.push({
          scope: `${s}:${_}`,
          field: "presence",
          localValue: "deleted",
          remoteValue: "modified",
          resolution: x,
          reason: "delete_vs_modify"
        }), x === "remote" && v.push(Z(R));
      }
    }
  }
  return v;
}
function Lo(e, t, o, a) {
  if (t === void 0 && o === void 0 && e === void 0)
    return;
  const r = new Set(e ?? []), s = new Set(t ?? []), c = new Set(o ?? []), i = [.../* @__PURE__ */ new Set([...t ?? [], ...o ?? []])], d = [];
  for (const l of i) {
    const m = a && r.has(l), p = s.has(l), u = c.has(l);
    p && u ? d.push(l) : (p && !u || !p && u) && (m || d.push(l));
  }
  return d;
}
function Mt(e, t) {
  try {
    const o = Ae(e), a = Ae(t);
    return o.num === a.num && o.den === a.den;
  } catch {
    return e === t;
  }
}
function tp(e, t) {
  const o = Z(e);
  return Mt(o.timelineStart.rate, t) || (o.timelineStart = He(o.timelineStart, t)), o.beatMarkers = o.beatMarkers.map(
    (a) => Mt(a.time.rate, t) ? a : { ...a, time: He(a.time, t) }
  ), o.subtitleCues = o.subtitleCues.map((a) => {
    const r = Mt(a.range.startTime.rate, t) ? a.range.startTime : He(a.range.startTime, t), s = Mt(a.range.duration.rate, t) ? a.range.duration : He(a.range.duration, t);
    return {
      ...a,
      range: { startTime: r, duration: s }
    };
  }), o;
}
function ca(e, t) {
  const o = /* @__PURE__ */ new Set(), a = [];
  for (const c of e.takes)
    o.has(c.id) || (o.add(c.id), a.push({
      ...c,
      clipId: e.id
    }));
  let r = t && o.has(t) ? t : null;
  if (!r) {
    const c = a.find((i) => i.status === "active");
    c && (r = c.id);
  }
  const s = a.map((c) => r && c.id === r ? c.status === "active" ? c : { ...c, status: "active" } : c.status === "active" ? { ...c, status: "candidate" } : c);
  return {
    ...e,
    activeTakeId: r,
    takes: s
  };
}
function op(e, t, o, a, r, s, c) {
  const i = ve(
    e?.takes,
    t.takes,
    o.takes,
    "id",
    a,
    `${r}.takes`,
    s,
    c
  ), d = ve(
    e?.markers,
    t.markers,
    o.markers,
    "id",
    a,
    `${r}.markers`,
    s,
    c
  ), l = ve(
    e?.subtitleCues,
    t.subtitleCues,
    o.subtitleCues,
    "id",
    a,
    `${r}.subtitleCues`,
    s,
    c
  ), m = ve(
    e?.beatMarkers,
    t.beatMarkers,
    o.beatMarkers,
    "id",
    a,
    `${r}.beatMarkers`,
    s,
    c
  ), p = [
    "name",
    "sourceRange",
    "timelineStart",
    "mediaRef",
    "activeTakeId",
    "nodeGraphId",
    "transitionIn",
    "transitionOut",
    "motion3D",
    "mathExplainer",
    "postprocessing",
    "enabled",
    "metadata"
  ], u = {
    id: t.id,
    takes: i,
    markers: d,
    subtitleCues: l,
    beatMarkers: m
  };
  for (const f of p) {
    const I = _e(
      e?.[f],
      t[f],
      o[f],
      a,
      r,
      f,
      s,
      c
    );
    I !== void 0 && (u[f] = I);
  }
  return ca(
    u,
    u.activeTakeId
  );
}
function ei(e, t, o, a, r, s, c) {
  const i = e.clips.map(
    (p) => ca(tp(p, r), p.activeTakeId)
  );
  if (e.kind !== "video" && e.kind !== "subtitle")
    return { ...e, clips: i };
  const d = [], l = (p) => V(p.timelineStart, p.sourceRange.duration), m = (p, u) => {
    const f = o.has(p.id), I = a.has(p.id), b = o.has(u.id), v = a.has(u.id);
    if (t === "prefer_remote") {
      if (I && !v) return !0;
      if (v && !I) return !1;
    } else {
      if (f && !b) return !0;
      if (b && !f) return !1;
    }
    return !1;
  };
  for (const p of i) {
    let u;
    try {
      u = l(p);
    } catch {
      continue;
    }
    const f = [];
    for (let v = 0; v < d.length; v += 1) {
      const _ = d[v];
      try {
        Uo(l(_), u) && f.push(v);
      } catch {
      }
    }
    if (f.length === 0) {
      d.push(p);
      continue;
    }
    const I = f.every(
      (v) => m(p, d[v])
    ), b = d[f[0]];
    if (c.push({
      scope: s,
      field: "clip_overlap",
      localValue: o.has(p.id) ? p.id : b.id,
      remoteValue: a.has(p.id) ? p.id : b.id,
      resolution: t === "prefer_remote" ? "remote" : "local",
      reason: "overlapping_clips"
    }), I) {
      for (let v = f.length - 1; v >= 0; v -= 1)
        d.splice(f[v], 1);
      d.push(p);
    }
  }
  return {
    ...e,
    clips: d
  };
}
function Me(e) {
  const t = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = e.tracks.map((m) => {
    const p = m.markers.filter((f) => a.has(f.id) ? !1 : (a.add(f.id), !0)), u = [];
    for (const f of m.clips) {
      if (t.has(f.id)) continue;
      t.add(f.id);
      const I = f.takes.filter((T) => o.has(T.id) ? !1 : (o.add(T.id), !0)), b = f.markers.filter((T) => a.has(T.id) ? !1 : (a.add(T.id), !0)), v = f.subtitleCues.filter((T) => r.has(T.id) ? !1 : (r.add(T.id), !0)), _ = f.beatMarkers.filter((T) => s.has(T.id) ? !1 : (s.add(T.id), !0));
      u.push(
        ca(
          {
            ...f,
            takes: I,
            markers: b,
            subtitleCues: v,
            beatMarkers: _
          },
          f.activeTakeId
        )
      );
    }
    return {
      ...m,
      markers: p,
      clips: u
    };
  }), i = t, d = e.selectedClipId && i.has(e.selectedClipId) ? e.selectedClipId : null, l = Mt(e.playhead.rate, e.settings.fps) ? e.playhead : He(e.playhead, e.settings.fps);
  return {
    ...e,
    playhead: l,
    selectedClipId: d,
    tracks: c
  };
}
function np(e, t, o, a, r, s, c) {
  const i = `timeline:${t.id}`, d = _e(
    e?.name,
    t.name,
    o.name,
    a,
    i,
    "name",
    r,
    s
  ) ?? t.name, l = _e(
    e?.settings,
    t.settings,
    o.settings,
    a,
    i,
    "settings",
    r,
    s
  ) ?? t.settings, m = _e(
    e?.playhead,
    t.playhead,
    o.playhead,
    a,
    i,
    "playhead",
    r,
    s
  ) ?? t.playhead, p = _e(
    e?.selectedClipId ?? null,
    t.selectedClipId ?? null,
    o.selectedClipId ?? null,
    a,
    i,
    "selectedClipId",
    r,
    s
  ), u = _e(
    e?.metadata,
    t.metadata,
    o.metadata,
    a,
    i,
    "metadata",
    r,
    s
  ), I = ve(
    e?.tracks,
    t.tracks,
    o.tracks,
    "id",
    a,
    `${i}.track`,
    r,
    s,
    (b, v, _) => {
      const T = `${i}.track:${v.id}`, S = new Set(v.clips.map((C) => C.id)), R = new Set(_.clips.map((C) => C.id)), x = ve(
        b?.clips,
        v.clips,
        _.clips,
        "id",
        a,
        `${T}.clip`,
        r,
        s,
        (C, D, P) => op(
          C,
          D,
          P,
          a,
          `${T}.clip:${D.id}`,
          r,
          s
        )
      ), E = ve(
        b?.markers,
        v.markers,
        _.markers,
        "id",
        a,
        `${T}.marker`,
        r,
        s
      ), $ = {
        id: v.id,
        clips: x,
        markers: E
      }, N = [
        "name",
        "kind",
        "muted",
        "hidden",
        "enabled",
        "solo",
        "locked",
        "volumeDb",
        "metadata"
      ];
      for (const C of N) {
        const D = _e(
          b?.[C],
          v[C],
          _[C],
          a,
          T,
          C,
          r,
          s
        );
        D !== void 0 && ($[C] = D);
      }
      return ei(
        $,
        a,
        S,
        R,
        l.fps,
        T,
        r
      );
    }
  ).map((b) => {
    const v = new Set(
      t.tracks.find((T) => T.id === b.id)?.clips.map((T) => T.id) ?? []
    ), _ = new Set(
      o.tracks.find((T) => T.id === b.id)?.clips.map((T) => T.id) ?? []
    );
    return ei(
      b,
      a,
      v,
      _,
      l.fps,
      `${i}.track:${b.id}`,
      r
    );
  });
  return Me({
    id: t.id,
    name: d,
    settings: l,
    tracks: I,
    playhead: Mt(m.rate, l.fps) ? m : He(m, l.fps),
    selectedClipId: p ?? null,
    createdAt: t.createdAt || o.createdAt,
    updatedAt: c,
    ...u !== void 0 ? { metadata: u } : {}
  });
}
function ap(e, t, o, a, r, s) {
  if (!e && !t && !o)
    return;
  const c = e?.messages ?? [], i = t?.messages ?? [], d = o?.messages ?? [], m = ve(
    c,
    i,
    d,
    "messageId",
    a,
    "collaborationRoom.messages",
    r,
    s
  ).map((_, T) => ({
    msg: _,
    idx: T,
    ts: Date.parse(_.createdAtIso)
  }));
  m.sort((_, T) => {
    const S = Number.isFinite(_.ts), R = Number.isFinite(T.ts);
    return S && R && _.ts !== T.ts ? _.ts - T.ts : _.idx - T.idx;
  });
  const p = m.map((_) => _.msg), u = Lo(
    e?.executedActionBatchKeys,
    t?.executedActionBatchKeys,
    o?.executedActionBatchKeys,
    s
  ), f = a === "prefer_remote" ? o ?? t ?? e : t ?? o ?? e, I = _e(
    e?.roomMode,
    t?.roomMode,
    o?.roomMode,
    a,
    "collaborationRoom",
    "roomMode",
    r,
    s
  ), b = _e(
    e?.defaultResponderBotId,
    t?.defaultResponderBotId,
    o?.defaultResponderBotId,
    a,
    "collaborationRoom",
    "defaultResponderBotId",
    r,
    s
  ), v = Lo(
    e?.linkedBotIds,
    t?.linkedBotIds,
    o?.linkedBotIds,
    s
  );
  return {
    roomMode: I ?? f?.roomMode ?? "local_builtin_studio",
    defaultResponderBotId: b !== void 0 ? b : f?.defaultResponderBotId ?? null,
    linkedBotIds: v ?? f?.linkedBotIds ?? [],
    messages: p,
    ...u && u.length > 0 ? { executedActionBatchKeys: u } : {}
  };
}
function ip(e, t, o, a, r, s) {
  const c = ve(
    e,
    t,
    o,
    "id",
    a,
    "generationBatches",
    r,
    s,
    (d, l, m) => {
      const p = ve(
        d?.variants,
        l.variants,
        m.variants,
        "id",
        a,
        `generationBatches:${l.id}.variants`,
        r,
        s
      );
      return {
        ..._e(
          d,
          l,
          m,
          a,
          "generationBatches",
          l.id,
          r,
          s
        ) ?? l,
        variants: p
      };
    }
  ), i = /* @__PURE__ */ new Set();
  return c.map((d) => ({
    ...d,
    variants: d.variants.filter((l) => i.has(l.id) ? !1 : (i.add(l.id), !0))
  }));
}
function ti(e, t, o, a) {
  const r = t.map(Z), s = o.map(Z), c = new Map(r.map((m) => [m.id, m])), i = new Map(s.map((m) => [m.id, m])), d = (m) => {
    for (const p of a) {
      const u = p.nodeGraphs.find((f) => f.id === m);
      if (u) return u;
    }
  }, l = (m) => {
    for (const p of a) {
      const u = p.luts.find((f) => f.id === m);
      if (u) return u;
    }
  };
  for (const m of e)
    for (const p of m.tracks)
      for (const u of p.clips)
        if (u.nodeGraphId && !i.has(u.nodeGraphId)) {
          const f = d(u.nodeGraphId);
          if (f) {
            const I = Z(f);
            s.push(I), i.set(I.id, I);
          }
        }
  for (const m of s)
    for (const p of m.nodes)
      if (p.kind === "lut_3d" && p.params.lutId !== null && !c.has(p.params.lutId)) {
        const u = l(p.params.lutId);
        if (u) {
          const f = Z(u);
          r.push(f), c.set(f.id, f);
        }
      }
  return { luts: r, nodeGraphs: s };
}
function sp(e, t, o, a) {
  if (e === "unrelated_projects") {
    const d = a === "prefer_remote" ? "云端工程" : "本机工程", l = a === "prefer_remote" ? "remote project" : "local project", m = o.length > 0 ? `，已将另一版时间轴保存为 ${o.length} 个备份标签` : "", p = o.length > 0 ? ` and preserved ${o.length} backup timeline tab(s)` : "";
    return {
      summaryZh: `已保留${d}为主工程并将云端历史接入版本树${m}。`,
      summaryEn: `Kept ${l} active and linked cloud history as second parent${p}.`
    };
  }
  if (t.length === 0)
    return {
      summaryZh: "已自动智能合并本机与云端的独立剪辑改动（0 处冲突）。",
      summaryEn: "Smart-merged independent local and cloud edits with 0 conflicts."
    };
  const r = a === "prefer_remote" ? "云端版本" : "本机修改", s = a === "prefer_remote" ? "remote edits" : "local edits", c = o.length > 0 ? `，并保留了 ${o.length} 个备份时间轴标签` : "", i = o.length > 0 ? ` with ${o.length} backup timeline tab(s)` : "";
  return {
    summaryZh: `已智能合并本机与云端改动（${t.length} 处同镜头冲突按「${r}」解决${c}）。`,
    summaryEn: `Smart-merged local and cloud edits (${t.length} conflict(s) resolved preferring ${s}${i}).`
  };
}
function oi(e, t, o, a, r) {
  const s = Qe(e), c = ze.parse(s), i = Zs(c);
  if (!i.valid) {
    const m = i.issues[0];
    throw new Error(
      `smartMergeProjectDocuments produced invariant violation: ${m?.code ?? "UNKNOWN"} (${m?.path ?? ""}): ${m?.message ?? "invalid"}`
    );
  }
  const { summaryZh: d, summaryEn: l } = sp(
    t,
    o,
    a,
    r
  );
  return {
    merged: c,
    mode: t,
    conflicts: o,
    backupTimelineIds: a,
    summaryZh: d,
    summaryEn: l
  };
}
function Gh(e) {
  const t = e.prefer ?? "prefer_local", o = !!e.importConflictingRemoteTimelinesAsCopy, a = e.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), r = e.base !== void 0 && e.base !== null ? fn(e.base, "base") : null, s = fn(e.local, "local"), c = fn(e.remote, "remote"), i = Qe(s), d = Qe(c), l = r ? Qe(r) : null, m = [], p = [];
  if (!l && i.id !== d.id) {
    const B = t === "prefer_remote", H = Z(B ? d : i), ee = Z(B ? i : d), le = B ? "(本机备份)" : "(云端备份)";
    m.push({
      scope: "project",
      field: "id",
      localValue: i.id,
      remoteValue: d.id,
      resolution: B ? "remote" : "local",
      reason: "unrelated_projects"
    });
    const pe = dt(H).map(Z);
    let Ht = H.timelines ? pe : void 0, en = H.activeTimelineId, Ia = H.luts, _a = H.nodeGraphs;
    if (o) {
      const sr = new Set(pe.map((Be) => Be.id)), Sa = dt(ee).map(Z).map((Be) => {
        const St = Ja(sr, `${Be.id}_backup`);
        return p.push(St), Me({
          ...Be,
          id: St,
          name: Qa(Be.name, le),
          updatedAt: a
        });
      }), va = ti(
        [...pe, ...Sa],
        [
          ...H.luts,
          ...ee.luts.filter(
            (Be) => !H.luts.some((St) => St.id === Be.id)
          )
        ],
        [
          ...H.nodeGraphs,
          ...ee.nodeGraphs.filter(
            (Be) => !H.nodeGraphs.some((St) => St.id === Be.id)
          )
        ],
        [H, ee]
      );
      Ia = va.luts, _a = va.nodeGraphs, Ht = [...pe, ...Sa], en = ft(H);
    }
    const ar = Math.max(i.revision, d.revision) + 1, ir = {
      ...H,
      revision: ar,
      updatedAt: a,
      luts: Ia,
      nodeGraphs: _a,
      ...Ht ? { timelines: Ht } : {},
      ...en ? { activeTimelineId: en } : {}
    };
    return oi(
      ir,
      "unrelated_projects",
      m,
      p,
      t
    );
  }
  const u = l !== null, f = u ? "shared_history_3way" : "same_project_2way", I = l ? dt(l) : [], b = dt(i), v = dt(d), _ = new Map(I.map((B) => [B.id, B])), T = new Map(b.map((B) => [B.id, B])), S = new Map(v.map((B) => [B.id, B])), R = [], x = /* @__PURE__ */ new Set();
  for (const B of b)
    x.has(B.id) || (x.add(B.id), R.push(B.id));
  for (const B of v)
    x.has(B.id) || (x.add(B.id), R.push(B.id));
  const E = [], $ = [];
  for (const B of R) {
    const H = _.get(B), ee = T.get(B), le = S.get(B);
    if (ee && le) {
      if (Ce(ee, le))
        E.push(Me(Z(ee)));
      else if (u && H && Ce(H, ee))
        E.push(Me(Z(le)));
      else if (u && H && Ce(H, le))
        E.push(Me(Z(ee)));
      else {
        const pe = m.length, Ht = np(
          H,
          ee,
          le,
          t,
          m,
          u,
          a
        );
        E.push(Ht), o && m.length > pe && $.push({
          source: t === "prefer_remote" ? ee : le,
          suffix: t === "prefer_remote" ? "(本机备份)" : "(云端备份)"
        });
      }
      continue;
    }
    if (ee && !le) {
      if (!u || !H)
        E.push(Me(Z(ee)));
      else if (!Ce(H, ee)) {
        const pe = t === "prefer_remote" ? "remote" : "local";
        m.push({
          scope: `timeline:${B}`,
          field: "presence",
          localValue: "modified",
          remoteValue: "deleted",
          resolution: pe,
          reason: "delete_vs_modify"
        }), pe === "local" ? E.push(Me(Z(ee))) : o && $.push({
          source: ee,
          suffix: "(本机备份)"
        });
      }
      continue;
    }
    if (!ee && le) {
      if (!u || !H)
        E.push(Me(Z(le)));
      else if (!Ce(H, le)) {
        const pe = t === "prefer_remote" ? "remote" : "local";
        m.push({
          scope: `timeline:${B}`,
          field: "presence",
          localValue: "deleted",
          remoteValue: "modified",
          resolution: pe,
          reason: "delete_vs_modify"
        }), pe === "remote" ? E.push(Me(Z(le))) : o && $.push({
          source: le,
          suffix: "(云端备份)"
        });
      }
    }
  }
  if (E.length === 0) {
    const B = t === "prefer_remote" ? v[0] ?? b[0] : b[0] ?? v[0];
    B && E.push(Me(Z(B)));
  }
  const N = new Set(E.map((B) => B.id)), C = [];
  for (const B of $) {
    const H = Ja(N, `${B.source.id}_backup`);
    p.push(H), C.push(
      Me({
        ...Z(B.source),
        id: H,
        name: Qa(B.source.name, B.suffix),
        updatedAt: a
      })
    );
  }
  const D = [...E, ...C], P = ve(
    l?.luts,
    i.luts,
    d.luts,
    "id",
    t,
    "luts",
    m,
    u
  ), K = ve(
    l?.nodeGraphs,
    i.nodeGraphs,
    d.nodeGraphs,
    "id",
    t,
    "nodeGraphs",
    m,
    u
  ), { luts: U, nodeGraphs: O } = ti(
    D,
    P,
    K,
    [i, d, ...l ? [l] : []]
  ), F = (B, H) => {
    const ee = l?.[B], le = i[B], pe = d[B];
    if (!(ee === void 0 && le === void 0 && pe === void 0))
      return ve(
        ee,
        le,
        pe,
        H,
        t,
        B,
        m,
        u
      );
  }, G = F("assetReferences", "id"), Y = F("consistencyLocks", "id"), ue = F("voiceProfiles", "id"), ne = F("avSyncAnchors", "id"), Q = ve(
    l?.exportManifests,
    i.exportManifests,
    d.exportManifests,
    "id",
    t,
    "exportManifests",
    m,
    u
  ), ke = ip(
    l?.generationBatches ?? [],
    i.generationBatches,
    d.generationBatches,
    t,
    m,
    u
  ), L = F("costLedger", "entryId"), X = Lo(
    l?.linkedBotIds,
    i.linkedBotIds,
    d.linkedBotIds,
    u
  ), Fe = ap(
    l?.collaborationRoom,
    i.collaborationRoom,
    d.collaborationRoom,
    t,
    m,
    u
  ), qe = F("botPresence", "botId"), Zt = F("botActions", "id"), Vt = F("pendingBotPatches", "patchId"), We = F("conflictSessions", "conflictId"), mo = F("conflictAuditLog", "auditId"), Ye = F("conflictSnapshots", "snapshotId"), uo = Lo(
    l?.rolledBackAuditIds,
    i.rolledBackAuditIds,
    d.rolledBackAuditIds,
    u
  ), pa = F("stepFingerprintCache", "stepId"), fa = F("pendingNeedsMeCards", "decisionId"), ha = F(
    "pendingTimelineProposals",
    "proposalId"
  ), Qs = _e(
    l?.name,
    i.name,
    d.name,
    t,
    "project",
    "name",
    m,
    u
  ) ?? i.name, er = [
    "audioMixSpec",
    "referenceBreakdown",
    "brandReplicationBrief",
    "orcaConnection",
    "githubBinding",
    "autoApprovePolicy",
    "permissionMode",
    "budgetGuard",
    "modelPoolConfig",
    "cycleSpentUsd",
    "defaultResponderBotId",
    "linkedGroupLabel",
    "visualBible"
  ], ga = {};
  for (const B of er) {
    const H = _e(
      l?.[B],
      i[B],
      d[B],
      t,
      "project",
      B,
      m,
      u
    );
    H !== void 0 && (ga[B] = H);
  }
  const Yo = new Set(D.map((B) => B.id)), Xo = ft(i), Jo = ft(d);
  let Qo = t === "prefer_remote" ? Jo : Xo;
  Yo.has(Qo) || (Qo = Yo.has(Xo) ? Xo : Yo.has(Jo) ? Jo : D[0].id);
  const Gt = D.find((B) => B.id === Qo) ?? D[0], tr = !!l?.timelines?.length || !!i.timelines?.length || !!d.timelines?.length || D.length > 1, or = Math.max(
    l?.revision ?? 0,
    i.revision,
    d.revision
  ) + 1, nr = {
    schemaVersion: i.schemaVersion,
    id: i.id,
    name: Qs,
    revision: or,
    settings: Z(Gt.settings),
    tracks: Z(Gt.tracks),
    ...tr ? { timelines: D, activeTimelineId: Gt.id } : {},
    nodeGraphs: O,
    luts: U,
    generationBatches: ke,
    exportManifests: Q,
    playhead: Z(Gt.playhead),
    selectedClipId: Gt.selectedClipId ?? null,
    createdAt: i.createdAt || d.createdAt,
    updatedAt: a,
    ...G !== void 0 ? { assetReferences: G } : {},
    ...Y !== void 0 ? { consistencyLocks: Y } : {},
    ...ue !== void 0 ? { voiceProfiles: ue } : {},
    ...ne !== void 0 ? { avSyncAnchors: ne } : {},
    ...L !== void 0 ? { costLedger: L } : {},
    ...X !== void 0 ? { linkedBotIds: X } : {},
    ...Fe !== void 0 ? { collaborationRoom: Fe } : {},
    ...qe !== void 0 ? { botPresence: qe } : {},
    ...Zt !== void 0 ? { botActions: Zt } : {},
    ...Vt !== void 0 ? { pendingBotPatches: Vt } : {},
    ...We !== void 0 ? { conflictSessions: We } : {},
    ...mo !== void 0 ? { conflictAuditLog: mo } : {},
    ...Ye !== void 0 ? { conflictSnapshots: Ye } : {},
    ...uo !== void 0 ? { rolledBackAuditIds: uo } : {},
    ...pa !== void 0 ? { stepFingerprintCache: pa } : {},
    ...fa !== void 0 ? { pendingNeedsMeCards: fa } : {},
    ...ha !== void 0 ? { pendingTimelineProposals: ha } : {},
    ...ga
  };
  return oi(
    nr,
    f,
    m,
    p,
    t
  );
}
const la = g({
  width: h().int().positive(),
  height: h().int().positive(),
  fps: h().finite().positive().min(wt).max(oo),
  sampleRate: h().int().positive().default(48e3),
  colorSpace: A(["rec709", "srgb", "p3"]).default("rec709")
}), rp = /-----BEGIN\s+[A-Z0-9 ]*PRIVATE KEY(?:\s+BLOCK)?-----/i, it = (e) => n().trim().min(1).max(e).refine(
  (t) => !Ke(t) && !rp.test(t),
  "visualBible fields must not contain plaintext credentials or API keys"
), dp = g({
  locked: y().optional(),
  palette: k(it(64)).max(12).optional(),
  lightingAndLens: it(300).optional(),
  filmGrainAndLut: it(160).optional(),
  typographyRule: it(200).optional(),
  referenceAssetIds: k(it(128)).max(32).optional(),
  antiPlasticNotes: it(300).optional(),
  updatedAtIso: it(64).optional()
}), Gs = g({
  id: n().min(1),
  name: n().trim().min(1).max(160),
  settings: la,
  tracks: k(On),
  playhead: re,
  selectedClipId: n().min(1).nullable().optional(),
  createdAt: n().min(1),
  updatedAt: n().min(1),
  metadata: q(n(), fe()).optional()
}), ze = g({
  schemaVersion: M(et),
  id: n().min(1),
  name: n().min(1),
  revision: W,
  settings: la,
  tracks: k(On),
  timelines: k(Gs).min(1).optional(),
  activeTimelineId: n().min(1).optional(),
  nodeGraphs: k(Ai),
  luts: k(Fn),
  generationBatches: k(Yr),
  exportManifests: k(al),
  playhead: re,
  selectedClipId: n().min(1).nullable().optional(),
  createdAt: n().min(1),
  updatedAt: n().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: k(Dn).optional(),
  consistencyLocks: k(yi).optional(),
  voiceProfiles: k(Pn).optional(),
  audioMixSpec: $n.optional(),
  avSyncAnchors: k(vi).optional(),
  referenceBreakdown: wd.optional(),
  brandReplicationBrief: Dd.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: k(rd).optional(),
  botActions: k(dd).optional(),
  pendingBotPatches: k(Oe).optional(),
  orcaConnection: gd.optional(),
  githubBinding: _d.optional(),
  // Phase 2.2 additive optional contracts (OVS-21 Outcome-Optimal Conflict Resolver & Execution Cost Control)
  autoApprovePolicy: Vo.optional(),
  conflictSessions: k(Ot).optional(),
  conflictAuditLog: k(Bi).optional(),
  conflictSnapshots: k(Ui).optional(),
  rolledBackAuditIds: k(n().min(1)).optional(),
  permissionMode: Bt.optional(),
  budgetGuard: tt.optional(),
  costLedger: k(zi).optional(),
  stepFingerprintCache: k(qi).optional(),
  pendingNeedsMeCards: k(Se).optional(),
  // Phase 2.3 additive optional contracts (OVS-23 DaVinci Human-Editable Timeline & Bridge Proposals)
  pendingTimelineProposals: k(Qi).optional(),
  // Phase 2.4 additive optional contracts (OVS-24 Safe Non-Secret Model Pool & 3-Tier Cycle Spend — NEVER stores API keys!)
  modelPoolConfig: Kn.optional(),
  cycleSpentUsd: h().finite().min(0).optional(),
  // Phase 2.5 additive optional contracts (OVS-22 Dual-Carrier & Collaboration Room)
  linkedBotIds: k(n().min(1)).optional(),
  defaultResponderBotId: n().min(1).nullable().optional(),
  collaborationRoom: Mm.optional(),
  // Phase 2.6 additive optional contracts (OVS-25 Team Provisioning)
  linkedGroupLabel: n().min(1).nullable().optional(),
  // Phase 3 additive optional contract (Item #1261 Project Visual Bible Lock)
  visualBible: dp.optional()
});
function Hh(e = {}) {
  const { name: t = "未命名工程", fps: o = 30, width: a = 1920, height: r = 1080, permissionMode: s } = e, c = (/* @__PURE__ */ new Date()).toISOString(), i = globalThis.crypto?.randomUUID?.(), d = Bn("lut_rec709_clean", "Rec709 Clean Identity", 2), l = (m, p, u) => ({
    id: m,
    name: p,
    kind: u,
    clips: [],
    markers: [],
    muted: !1,
    solo: !1,
    locked: !1
  });
  return ze.parse({
    schemaVersion: et,
    id: `proj_${i ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`,
    name: t,
    revision: 1,
    settings: { width: a, height: r, fps: o, sampleRate: 48e3, colorSpace: "rec709" },
    tracks: [l("trk_v1", "V1 主画面", "video"), l("trk_a1", "A1 音频", "audio"), l("trk_s1", "S1 字幕", "subtitle")],
    luts: [d],
    nodeGraphs: [{
      id: "graph_primary_grade",
      name: "Primary Grade + Clean Identity",
      nodes: [
        { id: "node_in", kind: "input", label: "Clip Input", position: { x: 40, y: 120 }, enabled: !0, params: { sourceSlot: "primary" } },
        { id: "node_grade", kind: "color_grade", label: "Primary Wheels", position: { x: 240, y: 120 }, enabled: !0, params: Ci },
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
    playhead: w(0, o),
    selectedClipId: null,
    createdAt: c,
    updatedAt: c
  });
}
function jh(e = {}) {
  const t = e.id ?? "proj_ovs_promo_01", o = e.name ?? "Orca Product Launch — 15s Promo", a = e.fps ?? 24, r = e.width ?? 1920, s = e.height ?? 1080, c = e.timestamp ?? "2026-11-30T00:00:00.000Z", i = Math.max(1, Math.round(a)), d = i * 4, l = i * 6, m = i * 5, p = d + l + m, u = Bn(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), f = "graph_hero_grade", I = {
    schemaVersion: et,
    id: t,
    name: o,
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
              ...Ci,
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
            sourceRange: V(
              w(0, a),
              w(d, a)
            ),
            timelineStart: w(0, a),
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
            nodeGraphId: f,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          },
          {
            id: "clip_hero",
            name: "02 Hero — Product Orbit",
            sourceRange: V(
              w(0, a),
              w(l, a)
            ),
            timelineStart: w(d, a),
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
            nodeGraphId: f,
            markers: [
              {
                id: "mrk_hero_peak",
                name: "Specular Peak",
                kind: "chapter",
                time: w(d + i * 2, a),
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
            sourceRange: V(
              w(0, a),
              w(m, a)
            ),
            timelineStart: w(d + l, a),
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
            sourceRange: V(
              w(0, a),
              w(l, a)
            ),
            timelineStart: w(d, a),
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
            sourceRange: V(
              w(0, a),
              w(p, a)
            ),
            timelineStart: w(0, a),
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
                time: w(0, a),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: w(i * 2, a),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: w(d, a),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: w(d + l, a),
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
            sourceRange: V(
              w(0, a),
              w(p, a)
            ),
            timelineStart: w(0, a),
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
                range: V(
                  w(0, a),
                  w(d, a)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: V(
                  w(d, a),
                  w(l, a)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: V(
                  w(d + l, a),
                  w(m, a)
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
    playhead: w(d, a),
    selectedClipId: "clip_hero",
    createdAt: c,
    updatedAt: c
  };
  return ze.parse(I);
}
const ni = Object.freeze({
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
function It(e) {
  const t = e.trim();
  if (!t) return "当前片段";
  if (t.includes("+"))
    return t.split("+").map((i) => It(i)).join(" + ");
  const o = t.startsWith("clip:") ? t.slice(5) : t, a = ni[o] ?? ni[o.toLowerCase()];
  if (a)
    return a;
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
const Kh = "未检测到外挂引擎时，将继续使用内置 $0.00 离线动效引擎（Anime.js / Motion Canvas / Three.js）。", zh = [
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
class hn extends Error {
  statusCode;
  code;
  trackId;
  constructor(t, o, a, r) {
    super(a), this.name = "BotPatchApplyError", this.statusCode = t, this.code = o, r !== void 0 && (this.trackId = r);
  }
}
function cp(e, t) {
  const o = [], a = /* @__PURE__ */ new Set(), r = (i) => {
    !i || a.has(i.id) || (a.add(i.id), o.push(i));
  }, s = Hs(e, t.trackId);
  r(s);
  const c = t.clipId ?? ae(t.payload.clipId);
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
function ma(e) {
  return JSON.parse(JSON.stringify(e));
}
function Hs(e, t) {
  const o = e.find((i) => i.id === t);
  if (o) return o;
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
function ie(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function ae(e) {
  return typeof e == "string" && e.trim().length > 0 ? e.trim() : void 0;
}
function js(e) {
  if (!(e.kind !== "video" && e.kind !== "subtitle")) {
    e.clips.sort((t, o) => t.timelineStart.value - o.timelineStart.value);
    for (let t = 1; t < e.clips.length; t += 1) {
      const o = e.clips[t - 1], a = e.clips[t], r = o.timelineStart.value + o.sourceRange.duration.value;
      a.timelineStart.value < r && (a.timelineStart = w(r, a.timelineStart.rate));
    }
  }
}
function lp(e, t, o) {
  const a = t.payload, r = t.clipId ?? ae(a.clipId), s = r ? e.clips.find((l) => l.id === r) : e.clips[0];
  if (!s)
    return;
  const c = ae(a.name);
  c && (s.name = c);
  const i = ae(a.activeTakeId) ?? ae(a.takeId);
  if (i) {
    const l = s.takes.find((m) => m.id === i);
    if (l) {
      for (const m of s.takes)
        m.id === l.id ? m.status = "active" : m.status === "active" && (m.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = ma(l.mediaRef);
    }
  }
  const d = a.mediaRef;
  if (d && typeof d == "object") {
    const l = d, m = ae(l.uri), p = l.kind;
    if (m && (p === "video" || p === "audio" || p === "image" || p === "generated" || p === "missing")) {
      const u = {
        uri: m,
        kind: p,
        ...ae(l.mimeType) ? { mimeType: ae(l.mimeType) } : {}
      };
      s.mediaRef = u;
    }
  } else {
    const l = ae(a.mediaUri) ?? ae(a.uri);
    if (l) {
      const m = a.mediaKind, p = m === "video" || m === "audio" || m === "image" || m === "generated" || m === "missing" ? m : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: p,
        ...ae(a.mimeType) ? { mimeType: ae(a.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: o.authorBotId,
    lastBotPatchId: o.patchId
  };
}
function mp(e, t, o) {
  const a = t.payload, r = t.clipId ?? ae(a.clipId), s = r ? e.clips.find((u) => u.id === r) : e.clips[0];
  if (!s)
    return;
  const c = ie(a.durationFrames), i = ie(a.durationSec) ?? ie(a.newDurationSec), d = ie(a.sourceStartFrames), l = ie(a.sourceStartSec), m = ie(a.timelineStartFrames), p = ie(a.timelineStartSec);
  if (c !== void 0) {
    const u = Math.max(1, Math.round(c));
    s.sourceRange = V(
      s.sourceRange.startTime,
      w(u, s.sourceRange.duration.rate)
    );
  } else if (i !== void 0 && i > 0) {
    const u = je(
      i,
      s.sourceRange.duration.rate
    );
    s.sourceRange = V(
      s.sourceRange.startTime,
      w(
        Math.max(1, u.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (d !== void 0) {
    const u = Math.max(0, Math.round(d));
    s.sourceRange = V(
      w(u, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const u = je(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = V(
      w(
        Math.max(0, u.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (m !== void 0)
    s.timelineStart = w(
      Math.max(0, Math.round(m)),
      o
    );
  else if (p !== void 0 && p >= 0) {
    const u = je(p, o);
    s.timelineStart = w(Math.max(0, u.value), o);
  }
  js(e);
}
function up(e, t) {
  const o = e.settings.fps, a = t.payload, r = a.beatFrames;
  if (Array.isArray(r)) {
    const i = r.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.round(d));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const s = a.beatTimesSec;
  if (Array.isArray(s)) {
    const i = s.filter((d) => typeof d == "number" && Number.isFinite(d) && d >= 0).map((d) => Math.max(0, je(d, o).value));
    if (i.length > 0)
      return [...new Set(i)].sort((d, l) => d - l);
  }
  const c = [];
  for (const i of e.tracks)
    if (i.kind === "audio")
      for (const d of i.clips)
        for (const l of d.beatMarkers) {
          const m = ye(l.time);
          c.push(Math.max(0, je(m, o).value));
        }
  return [...new Set(c)].sort((i, d) => i - d);
}
function pp(e, t, o, a) {
  const r = e.settings.fps, s = up(e, o), c = ie(o.payload.toleranceSec), i = ie(o.payload.maxSnapFrames) ?? (c !== void 0 ? Math.max(1, Math.round(c * r)) : Math.max(1, Math.round(r * 2)));
  if (s.length > 0 && t.clips.length > 0) {
    t.clips.sort((d, l) => d.timelineStart.value - l.timelineStart.value);
    for (let d = 1; d < t.clips.length; d += 1) {
      const l = t.clips[d - 1], m = t.clips[d];
      if (o.clipId && m.id !== o.clipId && l.id !== o.clipId)
        continue;
      const p = m.timelineStart.value;
      let u, f = Number.POSITIVE_INFINITY;
      for (const R of s) {
        const x = Math.abs(R - p);
        x < f && x <= i && (f = x, u = R);
      }
      if (u === void 0 || u === p)
        continue;
      const I = l.timelineStart.value + 1, b = m.timelineStart.value + m.sourceRange.duration.value, v = b - 1, _ = Math.max(I, Math.min(v, u));
      if (_ < I || _ > v)
        continue;
      const T = _ - l.timelineStart.value, S = b - _;
      T >= 1 && S >= 1 && (l.sourceRange = V(
        l.sourceRange.startTime,
        w(T, l.sourceRange.duration.rate)
      ), m.timelineStart = w(_, r), m.sourceRange = V(
        m.sourceRange.startTime,
        w(S, m.sourceRange.duration.rate)
      ));
    }
    js(t);
  }
  t.metadata = {
    ...t.metadata ?? {},
    lastSnappedToBeatsAt: a,
    beatSnapCount: s.length
  };
}
function fp(e, t, o) {
  const a = e.settings.fps, r = o.payload, s = t.kind === "subtitle" ? t : e.tracks.find((x) => x.kind === "subtitle") ?? t, c = o.clipId ?? ae(r.clipId), i = c ? s.clips.find((x) => x.id === c) : s.clips[0];
  if (!i)
    return;
  const d = ae(r.cueId) ?? ae(r.id) ?? `cue_bot_${i.subtitleCues.length + 1}`, l = ae(r.text);
  if (!l)
    return;
  const m = i.timelineStart.value, p = i.sourceRange.duration.value, u = m + p, f = ie(r.startFrames) ?? (ie(r.startSec) !== void 0 ? je(ie(r.startSec), a).value : m), I = ie(r.durationFrames) ?? (ie(r.durationSec) !== void 0 ? je(ie(r.durationSec), a).value : ie(r.endFrames) !== void 0 ? ie(r.endFrames) - f : ie(r.endSec) !== void 0 ? je(ie(r.endSec), a).value - f : Math.min(p, Math.max(1, Math.round(a * 2)))), b = Math.max(
    m,
    Math.min(u - 1, Math.round(f))
  ), v = Math.max(1, u - b), _ = Math.max(1, Math.min(v, Math.round(I))), T = ae(r.speaker), S = {
    id: d,
    range: V(
      w(b, a),
      w(_, a)
    ),
    text: l,
    ...T ? { speaker: T } : {}
  }, R = i.subtitleCues.findIndex((x) => x.id === d);
  R >= 0 ? i.subtitleCues[R] = S : i.subtitleCues.push(S);
}
function hp(e, t, o, a) {
  const r = t.payload, s = t.clipId ?? ae(r.clipId), c = s ? e.clips.find((d) => d.id === s) : e.clips[0], i = {
    ...ma(r),
    appliedByBotId: o.authorBotId,
    patchId: o.patchId,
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
function ua(e, t, o = {}) {
  const a = Oe.parse(t);
  if (a.mode !== "human_confirmed_apply")
    throw new hn(
      403,
      "UNAUTHORIZED_APPLY",
      `UNAUTHORIZED_APPLY: Bot patch '${a.patchId}' has mode '${a.mode}'; only 'human_confirmed_apply' may mutate project state`
    );
  if (a.expectedRevision !== e.revision)
    throw new hn(
      409,
      "REVISION_CONFLICT",
      `REVISION_CONFLICT: Expected revision ${a.expectedRevision} does not match current project revision ${e.revision}`
    );
  if (a.timelineEdits && a.timelineEdits.length > 0)
    for (const i of a.timelineEdits) {
      const d = cp(
        e.tracks,
        i
      );
      for (const l of d)
        if (l.locked)
          throw new hn(
            423,
            "TRACK_LOCKED",
            `423 TRACK_LOCKED: 目标轨道「${l.name}」(${l.id}) 已锁定（L），禁止执行 ${i.action}，请先解锁后再应用提案。`,
            l.id
          );
    }
  const r = W.parse(e.revision + 1), s = o.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), c = ma(e);
  if (a.gradeParams) {
    const i = a.gradeParams, d = c.selectedClipId ? c.tracks.flatMap((m) => m.clips).find((m) => m.id === c.selectedClipId) : void 0, l = (d?.nodeGraphId ? c.nodeGraphs.find((m) => m.id === d.nodeGraphId) : void 0) ?? c.nodeGraphs[0];
    if (l) {
      const m = l.nodes.find((u) => u.kind === "color_grade");
      m && m.kind === "color_grade" && (i.exposure !== void 0 && (m.params.exposure = i.exposure), i.contrast !== void 0 && (m.params.contrast = i.contrast), i.saturation !== void 0 && (m.params.saturation = i.saturation), i.temperature !== void 0 && (m.params.temperature = Math.round(i.temperature * 100 * 1e3) / 1e3), i.tint !== void 0 && (m.params.tint = Math.round(i.tint * 100 * 1e3) / 1e3), i.lift !== void 0 && (m.params.lift = [i.lift, i.lift, i.lift]), i.gamma !== void 0 && (m.params.gamma = [i.gamma, i.gamma, i.gamma]), i.gain !== void 0 && (m.params.gain = [i.gain, i.gain, i.gain]), i.lutStrength !== void 0 && (m.params.lutIntensity = i.lutStrength));
      const p = l.nodes.find((u) => u.kind === "lut_3d");
      p && p.kind === "lut_3d" && (i.lutId !== void 0 && (i.lutId === null ? p.params.lutId = null : (c.luts.some((u) => u.id === i.lutId) || c.luts.push(Bn(i.lutId, i.lutId, 2)), p.params.lutId = i.lutId)), i.lutStrength !== void 0 && (p.params.intensity = i.lutStrength));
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
      const d = Hs(c.tracks, i.trackId);
      if (d)
        switch (i.action) {
          case "replace_clip":
            lp(d, i, a);
            break;
          case "trim_clip":
            mp(d, i, c.settings.fps);
            break;
          case "snap_to_beats":
            pp(c, d, i, s);
            break;
          case "upsert_subtitle":
            fp(c, d, i);
            break;
          case "apply_ae_template":
            hp(d, i, a, s);
            break;
        }
    }
  return c.pendingBotPatches && (c.pendingBotPatches = c.pendingBotPatches.filter(
    (i) => i.patchId !== a.patchId
  )), c.revision = r, c.updatedAt = s, ze.parse(c);
}
function $t(e) {
  if (e === null || typeof e != "object")
    return e;
  if (Object.isFrozen(e) || Object.freeze(e), Array.isArray(e))
    for (const t of e)
      $t(t);
  else
    for (const t of Object.keys(e))
      $t(e[t]);
  return e;
}
function gp(e) {
  const t = (l) => Math.max(0, Math.min(100, Math.round(l))), o = t(e.avSyncAndBeatScore), a = t(e.assetConsistencyScore), r = t(e.broadcastAudioScore), s = t(e.narrativeIntegrityScore), c = [...new Set(e.hardViolations ?? [])], i = c.length > 0 ? 25 : 0, d = Math.max(
    0,
    Math.min(
      100,
      Math.round(0.3 * o + 0.25 * a + 0.25 * r + 0.2 * s - i)
    )
  );
  return Fi.parse({
    avSyncAndBeatScore: o,
    assetConsistencyScore: a,
    broadcastAudioScore: r,
    narrativeIntegrityScore: s,
    weightedTotal: d,
    hardViolations: c
  });
}
function ce(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ip(e, t) {
  if (t.targetAnchor?.startsWith("clip:"))
    return t.targetAnchor.slice(5);
  const o = t.timelineEdits?.find((a) => a.clipId)?.clipId;
  return o || (e.selectedClipId ?? e.tracks.find((a) => a.kind === "video")?.clips[0]?.id ?? "clip_hero");
}
function _p(e) {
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
function ro(e, t) {
  const o = [], a = Ip(e, t), r = e.tracks.find((i) => i.kind === "video")?.id ?? "trk_v1", s = e.tracks.find((i) => i.kind === "audio")?.id ?? "trk_a1";
  t.gradeParams && Object.keys(t.gradeParams).length > 0 && o.push({
    trackId: r,
    clipId: a,
    paramGroup: "grade"
  }), t.audioMixParams && Object.keys(t.audioMixParams).length > 0 && o.push({
    trackId: s,
    clipId: a,
    paramGroup: "audio"
  });
  for (const i of t.timelineEdits ?? []) {
    const d = _p(i.action), l = i.clipId ?? (typeof i.payload.clipId == "string" ? i.payload.clipId : a);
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
function Sp(e, t) {
  const o = /* @__PURE__ */ new Set();
  t && o.add("revision_stale");
  for (const a of e)
    switch (a.paramGroup) {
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
function vp(e, t) {
  let o = !1, a = !1;
  for (const r of t.timelineEdits ?? []) {
    const s = r.payload;
    if ((s.destructiveDelete === !0 || s.deleteTrack === !0 || s.deleteClips === !0 || s.actionKind === "delete_clip") && (o = !0), (s.narrativeRewrite === !0 || s.rewriteMainStory === !0) && (a = !0), r.action === "trim_clip") {
      const c = e.tracks.flatMap((d) => d.clips).find((d) => d.id === (r.clipId ?? s.clipId)), i = typeof s.durationSec == "number" ? s.durationSec : typeof s.newDurationSec == "number" ? s.newDurationSec : void 0;
      if (c && i !== void 0) {
        const d = c.sourceRange.duration.value / Math.max(1, c.sourceRange.duration.rate);
        d > 0 && i < d * 0.35 && (o = !0);
      }
    }
  }
  return { hasDestructiveDelete: o, hasNarrativeRewrite: a };
}
function bp(e, t) {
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
function Rn(e, t, o, a, r) {
  const s = vp(e, t), c = s.hasDestructiveDelete || a?.hasDestructiveDelete === !0, i = s.hasNarrativeRewrite || a?.hasNarrativeRewrite === !0, d = [...a?.hardViolations ?? []];
  let l = 76, m = 78, p = 76, u = 80;
  if (t.gradeParams) {
    m += 12;
    const x = t.gradeParams.exposure ?? 0, E = t.gradeParams.saturation ?? 1;
    (Math.abs(x) > 1.5 || E > 1.8) && (m -= 14);
  }
  t.audioMixParams && (p += 14, (t.audioMixParams.targetLufs === -14 || t.audioMixParams.targetLufs === -16) && (p += 4), t.audioMixParams.duckingEnabled && (p += 4));
  let f = !1, I = !1;
  for (const x of t.timelineEdits ?? []) {
    const E = x.payload;
    if (E.avDriftFrames !== void 0 && Number(E.avDriftFrames) > 1 && d.push("AV_DRIFT_EXCEEDED"), (E.createsGap === !0 || Number(E.gapFrames ?? 0) > 0) && d.push("TIMELINE_GAP_DETECTED"), E.breaksAssetLock === !0 && d.push("ASSET_LOCK_BROKEN"), E.truePeakDbtp !== void 0 && Number(E.truePeakDbtp) > -1 && d.push("TRUE_PEAK_EXCEEDED"), x.action === "snap_to_beats" && (f = !0, l += 16), x.action === "trim_clip") {
      const $ = typeof E.durationSec == "number" ? E.durationSec : typeof E.durationFrames == "number" ? E.durationFrames / Math.max(1, e.settings.fps) : void 0;
      $ !== void 0 && $ > 0 ? (I = !0, l += 10) : $ !== void 0 && $ <= 0 && d.push("TIMELINE_GAP_DETECTED");
    }
    x.action === "upsert_subtitle" && (u += 10), x.action === "replace_clip" && (m += 6);
  }
  try {
    const E = ua(e, {
      ...t,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }).tracks.find(($) => $.kind === "video");
    if (E && E.clips.length >= 2) {
      const $ = [...E.clips].sort(
        (N, C) => N.timelineStart.value - C.timelineStart.value
      );
      for (let N = 1; N < $.length; N += 1) {
        const C = $[N - 1].timelineStart.value + $[N - 1].sourceRange.duration.value;
        $[N].timelineStart.value > C + Math.max(1, Math.round(e.settings.fps * 0.1)) && d.push("TIMELINE_GAP_DETECTED");
      }
    }
  } catch {
    d.push("TIMELINE_GAP_DETECTED");
  }
  const b = r?.allowHybridSynergy ?? !0;
  o === "hybrid_merged" && b && d.length === 0 && !c && !i && t.gradeParams && (f || I || t.audioMixParams) && (l = Math.max(l, 94), m = Math.max(m, 94), p = Math.max(p, 92), u = Math.max(u, 91));
  const v = a?.avSyncAndBeatScore ?? l, _ = a?.assetConsistencyScore ?? m, T = a?.broadcastAudioScore ?? p;
  let S = a?.narrativeIntegrityScore ?? u;
  return c && (S = Math.min(S, 52)), i && (S = Math.min(S, 55)), { score: gp({
    avSyncAndBeatScore: v,
    assetConsistencyScore: _,
    broadcastAudioScore: T,
    narrativeIntegrityScore: S,
    hardViolations: d
  }), hasDestructiveDelete: c, hasNarrativeRewrite: i };
}
function ai(e, t, o) {
  const a = ro(e, t), r = ro(e, o);
  if (!bp(a, r))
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
  ], d = Oe.parse({
    patchId: `hybrid_${he(`${t.patchId}:${o.patchId}`).slice(0, 10)}`,
    authorBotId: `${t.authorBotId}+${o.authorBotId}`,
    mode: "propose_only",
    expectedRevision: e.revision,
    ...s ? { gradeParams: s } : {},
    ...c ? { audioMixParams: c } : {},
    ...i.length > 0 ? { timelineEdits: i } : {},
    summaryZh: `融合方案：同时保留 ${t.summaryZh ?? It(t.authorBotId)} 与 ${o.summaryZh ?? It(o.authorBotId)}`,
    targetAnchor: t.targetAnchor ?? o.targetAnchor
  });
  try {
    return ua(e, {
      ...d,
      mode: "human_confirmed_apply",
      expectedRevision: e.revision
    }), d;
  } catch {
    return null;
  }
}
function Ks(e, t, o, a) {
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
  } : s && o < a.minLeadMargin ? {
    rationaleZh: `前两项方案得分非常接近（${r.score.weightedTotal} vs ${s.score.weightedTotal}，分差仅 +${o} < +${a.minLeadMargin}），已转交创作者分屏对比拍板。`
  } : {
    rationaleZh: `推荐「${r.summaryZh}」（${r.score.weightedTotal} 分${s ? `，领先次优 +${o} 分` : ""}）：音画卡点 ${r.score.avSyncAndBeatScore}、一致性 ${r.score.assetConsistencyScore}、混音 ${r.score.broadcastAudioScore}、叙事 ${r.score.narrativeIntegrityScore}。`
  };
}
function Ie(e, t = {}) {
  const o = t.pausedNodeId ?? e.touchedKeys[0]?.clipId ?? e.conflictId, a = t.createdAtIso ?? e.updatedAtIso, r = e.status === "all_fail_qc", s = t.extraWarningZh ? `${t.extraWarningZh} ${e.rationaleZh}` : e.rationaleZh;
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
        labelZh: `采用 ${l.authorBotIds.map((m) => It(m)).join(" + ")}（${l.score.weightedTotal}分）`,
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
  return Se.parse({
    decisionId: `needs_conflict_${e.conflictId}`,
    triggerKind: "multi_bot_conflict_decision",
    pausedNodeId: o,
    contextSummaryZh: s,
    questionZh: r ? "所有候选方案均未通过质检，是否让 Bots 按要求重做？" : e.cascadingConflict ? "检测到新 Bot 级联冲突并已重算评分，确认采纳哪个方案？" : "多位 Bot 同时修改同一片段，希望采纳哪个最优方案？",
    options: c,
    allowFreeformReply: !0,
    orcaNativeNeedsYouSync: t.orcaNativeNeedsYouSync ?? !0,
    conflictId: e.conflictId,
    createdAtIso: a
  });
}
function kp(e, t, o = {}) {
  const a = Date.now();
  if (t.length < 2)
    throw new Error(
      "evaluateMultiBotConflict requires at least 2 concurrent Bot proposals"
    );
  const r = t.map((x) => Oe.parse(x)), s = o.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = Vo.parse(
    e.autoApprovePolicy ?? bn
  ), i = [];
  let d = !1;
  for (const x of r)
    i.push(...ro(e, x)), x.expectedRevision !== e.revision && (d = !0);
  const l = Sp(i, d), m = [];
  if (r.forEach((x, E) => {
    const $ = E === 0 ? "bot_a" : "bot_b", N = o.scoreHintsByPatchId?.[x.patchId], C = Rn(e, x, $, N);
    m.push(
      $o.parse({
        candidateId: `cand_${x.patchId}`,
        origin: $,
        authorBotIds: [x.authorBotId],
        hasDestructiveDelete: C.hasDestructiveDelete,
        hasNarrativeRewrite: C.hasNarrativeRewrite,
        score: C.score,
        summaryZh: x.summaryZh ?? `${It(x.authorBotId)} 提案`,
        patchPayload: x
      })
    );
  }), r.length >= 2) {
    let x = ai(e, r[0], r[1]);
    if (x && r.length > 2)
      for (let E = 2; E < r.length; E += 1) {
        const $ = ai(e, x, r[E]);
        $ && (x = $);
      }
    if (x) {
      const E = Rn(
        e,
        x,
        "hybrid_merged",
        o.hybridScoreHint
      );
      m.push(
        $o.parse({
          candidateId: `cand_${x.patchId}`,
          origin: "hybrid_merged",
          authorBotIds: [...new Set(r.map(($) => $.authorBotId))],
          hasDestructiveDelete: E.hasDestructiveDelete,
          hasNarrativeRewrite: E.hasNarrativeRewrite,
          score: E.score,
          summaryZh: x.summaryZh ?? "非破坏性双 Bot 融合最优方案",
          patchPayload: x
        })
      );
    }
  }
  m.sort((x, E) => E.score.weightedTotal !== x.score.weightedTotal ? E.score.weightedTotal - x.score.weightedTotal : x.origin === "hybrid_merged" && E.origin !== "hybrid_merged" ? -1 : E.origin === "hybrid_merged" && x.origin !== "hybrid_merged" ? 1 : x.candidateId.localeCompare(E.candidateId));
  const p = m.every(
    (x) => x.score.weightedTotal < 70 || x.score.hardViolations.length > 0
  ), u = m[0], f = m[1], I = f ? u.score.weightedTotal - f.score.weightedTotal : u.score.weightedTotal, { rationaleZh: b, failingQcItemsZh: v } = Ks(
    m,
    p,
    I,
    c
  ), _ = o.conflictId ?? `conf_${he(`${e.id}:${e.revision}:${r.map((x) => x.patchId).join("|")}`).slice(0, 10)}`, T = p ? "all_fail_qc" : I < c.minLeadMargin ? "escalated_manual" : "open", S = Ot.parse({
    conflictId: _,
    domains: l,
    baseRevision: e.revision,
    status: T,
    touchedKeys: i,
    sourcePatches: r,
    candidates: m,
    recommendedCandidateId: p ? null : u.candidateId,
    leadMargin: I,
    rationaleZh: b,
    ...v ? { failingQcItemsZh: v } : {},
    ...o.cascadingEvents && o.cascadingEvents.length > 0 ? {
      cascadingConflict: !0,
      cascadingEvents: [...o.cascadingEvents]
    } : {},
    createdAtIso: s,
    updatedAtIso: s
  }), R = Ie(S, {
    createdAtIso: s
  });
  return {
    session: S,
    needsMeCard: R,
    elapsedMs: Date.now() - a
  };
}
function qh(e, t, o, a = {}) {
  const r = Oe.parse(o), s = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = /* @__PURE__ */ new Map();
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
  return kp(e, Array.from(c.values()), {
    ...a,
    conflictId: t.conflictId,
    cascadingEvents: i,
    timestampIso: s
  });
}
const yp = g({
  conflictId: n().min(1),
  executionMode: A([
    "manual_apply",
    "auto_if_authorized",
    "auto_with_guardrails"
  ]),
  expectedRevision: W,
  actor: n().min(1).optional(),
  chosenCandidateId: n().min(1).optional(),
  arbiterActor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function Cp(e, t) {
  return t.some((o) => e.has(o.clipId));
}
function Wh(e, t) {
  const o = yp.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      statusCode: 400,
      code: "CANDIDATE_NOT_FOUND",
      messageZh: `冲突解决参数无效：${o.error.issues.map((L) => L.message).join("；")}`
    };
  const a = o.data, r = a.timestampIso ?? (/* @__PURE__ */ new Date()).toISOString(), s = a.executionMode === "auto_if_authorized" || a.executionMode === "auto_with_guardrails";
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
  const c = e.conflictSessions ?? [], i = c.find((L) => L.conflictId === a.conflictId);
  if (!i)
    return {
      ok: !1,
      statusCode: 404,
      code: "CONFLICT_NOT_FOUND",
      messageZh: `未找到冲突会话「${a.conflictId}」，工程未做任何修改。`
    };
  const d = Ot.safeParse(i);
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
  const m = Vo.safeParse(
    e.autoApprovePolicy ?? bn
  );
  if (s && !m.success)
    return {
      ok: !1,
      statusCode: 403,
      code: "AUTO_APPROVE_POLICY_DISABLED",
      messageZh: "自动合入策略校验失败（禁止关闭破坏性修改或硬性违规红线），已拒绝自动合入并转交人工确认。",
      needsMeCard: Ie(l, {
        extraWarningZh: "自动合入策略未通过安全校验，需创作者亲自确认。",
        createdAtIso: r
      })
    };
  const p = m.success ? m.data : bn, u = l.candidates.map(
    (L) => {
      const X = Oe.parse(L.patchPayload), Fe = L.origin === "hybrid_merged" && L.authorBotIds.length >= 2 && l.sourcePatches.length >= 2, qe = Rn(
        e,
        X,
        L.origin,
        void 0,
        { allowHybridSynergy: Fe }
      );
      return $o.parse({
        ...L,
        hasDestructiveDelete: qe.hasDestructiveDelete,
        hasNarrativeRewrite: qe.hasNarrativeRewrite,
        score: qe.score,
        patchPayload: X
      });
    }
  );
  u.sort((L, X) => X.score.weightedTotal !== L.score.weightedTotal ? X.score.weightedTotal - L.score.weightedTotal : L.origin === "hybrid_merged" && X.origin !== "hybrid_merged" ? -1 : X.origin === "hybrid_merged" && L.origin !== "hybrid_merged" ? 1 : L.candidateId.localeCompare(X.candidateId));
  const f = u.every(
    (L) => L.score.weightedTotal < 70 || L.score.hardViolations.length > 0
  ), I = u[0], b = u[1], v = b ? I.score.weightedTotal - b.score.weightedTotal : I.score.weightedTotal, { rationaleZh: _, failingQcItemsZh: T } = Ks(
    u,
    f,
    v,
    p
  ), S = Ot.parse({
    ...l,
    candidates: u,
    recommendedCandidateId: f ? null : I.candidateId,
    leadMargin: v,
    rationaleZh: _,
    ...T ? { failingQcItemsZh: T } : {},
    status: f ? "all_fail_qc" : l.status
  }), R = new Set(l.sourcePatches.map((L) => L.patchId)), x = new Set(
    l.touchedKeys.length > 0 ? l.touchedKeys.map((L) => L.clipId) : l.sourcePatches.flatMap(
      (L) => ro(e, L).map((X) => X.clipId)
    )
  ), E = (e.pendingBotPatches ?? []).find((L) => {
    if (R.has(L.patchId)) return !1;
    const X = ro(e, L);
    return Cp(x, X);
  }), $ = c.find((L) => L.conflictId === l.conflictId || !L.touchedKeys.some(
    (Fe) => x.has(Fe.clipId)
  ) ? !1 : L.status === "open" || L.status === "pending_decision" || L.status === "resolved" && L.baseRevision >= l.baseRevision);
  if (E || $)
    return {
      ok: !1,
      statusCode: 409,
      code: "CASCADING_CONFLICT",
      currentRevision: e.revision,
      messageZh: "检测到新的重叠 Bot 提案或级联冲突会话，已拦截合入以防覆盖最新修改（CASCADING_CONFLICT），请先合并级联提案再决策。",
      needsMeCard: Ie(
        { ...S, cascadingConflict: !0, status: "escalated_manual" },
        {
          extraWarningZh: "存在未纳入当前评估的新重叠提案，需先刷新级联冲突。",
          createdAtIso: r
        }
      )
    };
  let N, C;
  if (s) {
    if (p.mode !== "authorized_bot_auto")
      return {
        ok: !1,
        statusCode: 403,
        code: "AUTO_APPROVE_POLICY_DISABLED",
        messageZh: "当前处于默认「人工审批（manual_only）」策略，已禁止 Bot 自动合入（403 AUTO_APPROVE_POLICY_DISABLED），请由创作者确认。",
        needsMeCard: Ie(S, {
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
        needsMeCard: Ie(S, {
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
        needsMeCard: Ie(
          { ...S, status: "escalated_manual" },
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
        needsMeCard: Ie(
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
        needsMeCard: Ie(S, {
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
        needsMeCard: Ie(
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
        needsMeCard: Ie(S, {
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
        needsMeCard: Ie(
          { ...S, status: "escalated_manual" },
          { createdAtIso: r }
        )
      };
    if (b && v < p.minLeadMargin)
      return {
        ok: !1,
        statusCode: 409,
        code: "LOW_LEAD_MARGIN_TIE",
        messageZh: `前两名候选分差仅 +${v}（低于门槛 +${p.minLeadMargin}），已自动升级为人工分屏对比决策。`,
        needsMeCard: Ie(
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
        needsMeCard: Ie(S, {
          extraWarningZh: "当前冲突会话已升级人工处理，禁止自动合入。",
          createdAtIso: r
        })
      };
    N = I, C = `bot_auto:${a.arbiterActor}`;
  } else {
    const L = a.chosenCandidateId ?? S.recommendedCandidateId;
    if (N = u.find(
      (X) => X.candidateId === L
    ), !N)
      return {
        ok: !1,
        statusCode: 404,
        code: "CANDIDATE_NOT_FOUND",
        messageZh: `未在冲突会话「${a.conflictId}」中找到候选方案「${String(L)}」。`
      };
    C = "human_manual";
  }
  if (N.patchPayload.expectedRevision !== e.revision)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `候选方案基线版本 r${N.patchPayload.expectedRevision} 与当前工程版本 r${e.revision} 不一致，已拒绝应用。`
    };
  const D = `aud_${he(`${l.conflictId}:${N.candidateId}:${e.revision}:${r}`).slice(0, 12)}`, P = `snap_${he(`${D}:${e.revision}`).slice(0, 12)}`, K = Ui.parse({
    snapshotId: P,
    conflictId: l.conflictId,
    auditId: D,
    capturedAtIso: r,
    baseRevision: e.revision,
    tracks: ce(e.tracks),
    nodeGraphs: ce(e.nodeGraphs),
    luts: ce(e.luts),
    ...e.audioMixSpec ? { audioMixSpec: ce(e.audioMixSpec) } : {},
    ...e.voiceProfiles ? { voiceProfiles: ce(e.voiceProfiles) } : {},
    pendingBotPatches: ce(e.pendingBotPatches ?? []),
    rolledBackProposals: ce(l.sourcePatches)
  }), U = ua(
    e,
    {
      ...N.patchPayload,
      mode: "human_confirmed_apply"
    },
    { timestamp: r }
  ), O = (U.pendingBotPatches ?? []).filter(
    (L) => !R.has(L.patchId)
  ), F = u.find(
    (L) => L.candidateId !== N.candidateId
  ), G = F ? `${N.score.weightedTotal} vs ${F.score.weightedTotal} (delta ${N.score.weightedTotal - F.score.weightedTotal >= 0 ? "+" : ""}${N.score.weightedTotal - F.score.weightedTotal})` : `${N.score.weightedTotal}/100`, Y = Bi.parse({
    auditId: D,
    conflictId: l.conflictId,
    resolvedBy: C,
    conflictingActors: [...new Set(l.sourcePatches.map((L) => L.authorBotId))],
    chosenCandidateId: N.candidateId,
    scoreDeltaSummary: G,
    rationaleZh: S.rationaleZh,
    preMergeSnapshotId: P,
    resolvedAtIso: r,
    appliedRevision: U.revision,
    policySnapshot: ce(p)
  }), ue = c.map(
    (L) => L.conflictId === l.conflictId ? Ot.parse({
      ...S,
      status: "resolved",
      resolvedAuditId: D,
      updatedAtIso: r
    }) : L
  ), ne = (U.pendingNeedsMeCards ?? []).filter(
    (L) => L.conflictId !== l.conflictId
  ), Q = ze.parse({
    ...U,
    pendingBotPatches: O,
    conflictSessions: ue,
    conflictAuditLog: [...U.conflictAuditLog ?? [], Y],
    conflictSnapshots: [...(U.conflictSnapshots ?? []).slice(-19), K],
    pendingNeedsMeCards: ne
  }), ke = $t(
    Q.conflictAuditLog[Q.conflictAuditLog.length - 1]
  );
  for (const L of Q.conflictAuditLog ?? [])
    $t(L);
  for (const L of Q.conflictSnapshots ?? [])
    $t(L);
  return {
    ok: !0,
    resolvedBy: C,
    auditRecord: ke,
    chosenCandidate: N,
    project: Q
  };
}
const Ap = g({
  auditId: n().min(1),
  expectedRevision: W,
  actor: n().min(1).optional(),
  timestampIso: n().min(1).optional()
});
function Yh(e, t) {
  const o = Date.now(), a = Ap.safeParse(t);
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
  const d = e.conflictAuditLog ?? [], l = d.findIndex((N) => N.auditId === r), m = l >= 0 ? d[l] : void 0;
  if (!m)
    return {
      ok: !1,
      statusCode: 404,
      code: "AUDIT_RECORD_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」，无法执行回滚（工程保持不变）。`
    };
  const p = new Set(e.rolledBackAuditIds ?? []), u = (e.conflictSessions ?? []).find(
    (N) => N.conflictId === m.conflictId
  );
  if (p.has(r) || u?.resolvedAuditId === r && u.status === "rolled_back")
    return {
      ok: !1,
      statusCode: 409,
      code: "ALREADY_ROLLED_BACK",
      currentRevision: e.revision,
      messageZh: `审计记录「${r}」已执行过撤销，禁止重复回滚（ALREADY_ROLLED_BACK）。`
    };
  const f = (e.conflictSnapshots ?? []).find(
    (N) => N.snapshotId === m.preMergeSnapshotId
  );
  if (!f)
    return {
      ok: !1,
      statusCode: 404,
      code: "SNAPSHOT_NOT_FOUND",
      messageZh: `未找到审计记录「${r}」对应的合并前快照「${m.preMergeSnapshotId}」。`
    };
  const I = m.appliedRevision ?? f.baseRevision + 1, b = d.slice(l + 1).some((N) => !p.has(N.auditId));
  if (e.revision !== I || b)
    return {
      ok: !1,
      statusCode: 409,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      messageZh: `该冲突合入（r${I}）之后已有更新的工程编辑（当前 r${e.revision}），已拦截过期回滚以防覆盖最新修改（REVISION_CONFLICT）。`
    };
  const v = W.parse(e.revision + 1), _ = /* @__PURE__ */ new Map();
  for (const N of f.pendingBotPatches)
    _.set(N.patchId, {
      ...ce(N),
      expectedRevision: v,
      mode: "propose_only"
    });
  for (const N of f.rolledBackProposals)
    _.set(N.patchId, {
      ...ce(N),
      expectedRevision: v,
      mode: "propose_only"
    });
  const T = Array.from(_.values()), S = (e.conflictSessions ?? []).map(
    (N) => N.conflictId === m.conflictId ? Ot.parse({
      ...N,
      status: "rolled_back",
      baseRevision: v,
      sourcePatches: N.sourcePatches.map((C) => ({
        ...ce(C),
        expectedRevision: v,
        mode: "propose_only"
      })),
      candidates: N.candidates.map((C) => ({
        ...ce(C),
        patchPayload: {
          ...ce(C.patchPayload),
          expectedRevision: v,
          mode: "propose_only"
        }
      })),
      updatedAtIso: i
    }) : N
  ), R = S.find(
    (N) => N.conflictId === m.conflictId
  ), x = (e.pendingNeedsMeCards ?? []).filter(
    (N) => N.conflictId !== m.conflictId
  ), E = R ? [
    ...x,
    Ie(R, {
      extraWarningZh: "已一键撤销上次合并，双 Bot 提案已退回待处理收件箱。",
      createdAtIso: i
    })
  ] : x, $ = ze.parse({
    ...e,
    revision: v,
    updatedAt: i,
    tracks: ce(f.tracks),
    nodeGraphs: ce(f.nodeGraphs),
    luts: ce(f.luts),
    audioMixSpec: f.audioMixSpec ? ce(f.audioMixSpec) : void 0,
    voiceProfiles: f.voiceProfiles ? ce(f.voiceProfiles) : void 0,
    pendingBotPatches: T,
    conflictSessions: S,
    pendingNeedsMeCards: E,
    rolledBackAuditIds: [...e.rolledBackAuditIds ?? [], r],
    // Audit log remains strictly immutable!
    conflictAuditLog: e.conflictAuditLog,
    conflictSnapshots: e.conflictSnapshots
  });
  for (const N of $.conflictAuditLog ?? [])
    $t(N);
  return {
    ok: !0,
    restoredSnapshotId: f.snapshotId,
    restoredProposalIds: f.rolledBackProposals.map((N) => N.patchId),
    elapsedMs: Date.now() - o,
    project: $
  };
}
function zs(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 24;
  return Math.max(6, Math.round(0.25 * t));
}
function Tp(e, t, o) {
  const a = Number.isFinite(e) && e > 0 ? e : 8, r = Number.isFinite(t) && t > 0 ? t : 60, s = Number.isFinite(o) && o > 0 ? o : 24;
  return Math.max(1, Math.round(a / r * s));
}
const ko = Object.freeze({
  playhead: 0,
  clip_edge: 1,
  downbeat: 2
});
function Xh(e) {
  const t = Math.max(0, Math.round(Number.isFinite(e.rawFrame) ? e.rawFrame : 0)), o = Tp(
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
  const a = /* @__PURE__ */ new Map(), r = (u, f) => {
    if (!Number.isFinite(u) || u < 0) return;
    const I = Math.round(u), b = a.get(I);
    (b === void 0 || ko[f] < ko[b]) && a.set(I, f);
  };
  r(e.playheadFrame, "playhead");
  for (const u of e.clipEdgeFrames) r(u, "clip_edge");
  for (const u of e.downbeatFrames) r(u, "downbeat");
  const s = Array.from(a.keys()).sort((u, f) => u - f);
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
  let l = null, m = 1 / 0, p = null;
  for (const u of d) {
    if (u < 0 || u >= s.length) continue;
    const f = s[u], I = Math.abs(f - t);
    if (I > o) continue;
    const b = a.get(f);
    (l === null || I < m || I === m && p !== null && ko[b] < ko[p]) && (l = f, m = I, p = b);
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
    source: p,
    toleranceFrames: o
  };
}
function Jh(e) {
  const t = zs(e.fps), o = Math.max(
    e.mediaDurationFrames,
    e.currentSourceOutFrame,
    t
  ), a = Math.round(
    Number.isFinite(e.requestedFrame) ? e.requestedFrame : e.edge === "in" ? e.currentStartFrame : e.currentEndFrame
  );
  if (e.edge === "in") {
    const f = e.currentStartFrame - e.currentSourceInFrame, I = 0, b = e.minStartFrame !== void 0 ? Math.max(0, Math.round(e.minStartFrame)) : 0, v = Math.max(
      I,
      f,
      b
    ), _ = Math.max(v, e.currentEndFrame - t);
    let T = a, S = null;
    a < v ? (T = v, v === b && b > I && b >= f ? S = "neighbor_bound" : v === f && f > 0 ? S = "source_in_bound" : a < 0 ? S = "timeline_zero" : S = "source_in_bound") : a > _ && (T = _, S = "min_duration");
    const R = T - e.currentStartFrame, x = Math.max(0, e.currentSourceInFrame + R);
    return {
      clampedFrame: T,
      nextStartFrame: T,
      nextEndFrame: e.currentEndFrame,
      nextSourceInFrame: x,
      nextSourceOutFrame: e.currentSourceOutFrame,
      clamped: T !== a,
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
  let l = a, m = null;
  a < r ? (l = r, m = "min_duration") : a > d && (l = d, m = i < c ? "neighbor_bound" : "source_out_bound");
  const p = l - e.currentEndFrame, u = Math.min(
    o,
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
function to(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ep(e, t) {
  const o = Ae(e), a = Ae(t);
  return o.num === a.num && o.den === a.den;
}
function me(e, t) {
  return Ep(e.rate, t) ? { value: e.value, rate: t } : He(e, t, "nearest");
}
function Te(e, t) {
  return Math.max(1, me(e.sourceRange.duration, t).value);
}
function Nt(e, t) {
  return Math.max(0, me(e.sourceRange.startTime, t).value);
}
function Fo(e, t) {
  const o = Nt(e, t) + Te(e, t);
  if (e.mediaRef.availableRange) {
    const r = me(To(e.mediaRef.availableRange), t).value;
    return Math.max(o, r);
  }
  const a = e.metadata?.mediaDurationFrames;
  return typeof a == "number" && Number.isFinite(a) && a > 0 ? Math.max(o, Math.round(a)) : o;
}
function Rp(e) {
  return e === "take-candidates" ? "take" : e;
}
function st(e, t) {
  const o = e.find((i) => i.id === t);
  if (o) return o;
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
function qs(e) {
  const t = e.metadata?.mediaAssetId;
  if (typeof t == "string" && t.trim().length > 0)
    return t.trim();
  const o = e.mediaRef.uri.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "_");
  return o && o.length > 0 ? `media_${o}` : `media_${e.id}`;
}
function ii(e) {
  return e === "audio" ? "audio" : e === "image" ? "image" : "video";
}
function Xe(e) {
  e.sort((t, o) => t.timelineStart.value !== o.timelineStart.value ? t.timelineStart.value - o.timelineStart.value : t.id.localeCompare(o.id));
}
function yo(e, t, o) {
  t !== 0 && (e.markers = e.markers.map((a) => {
    const r = me(a.time, o);
    return {
      ...a,
      time: w(Math.max(0, r.value + t), o)
    };
  }), e.subtitleCues = e.subtitleCues.map((a) => ({
    ...a,
    range: V(
      w(
        Math.max(0, me(a.range.startTime, o).value + t),
        o
      ),
      a.range.duration
    )
  })));
}
function Ws(e) {
  const t = e.settings.fps, o = [];
  for (const a of e.tracks) {
    if (a.kind !== "video" || a.clips.length === 0) continue;
    const r = [...a.clips].sort(
      (i, d) => i.timelineStart.value - d.timelineStart.value
    ), s = r[0];
    s.timelineStart.value > 0 && o.push({
      trackId: a.id,
      startFrame: 0,
      endFrame: s.timelineStart.value
    });
    let c = s.timelineStart.value + Te(s, t);
    for (let i = 1; i < r.length; i += 1) {
      const d = r[i], l = d.timelineStart.value;
      l > c && o.push({
        trackId: a.id,
        startFrame: c,
        endFrame: l
      }), c = Math.max(c, l + Te(d, t));
    }
  }
  return o;
}
function Ys(e) {
  const t = e.settings.fps, o = Math.max(1, Math.round(t)), a = /* @__PURE__ */ new Map();
  for (const r of e.tracks)
    if (r.kind !== "subtitle")
      for (const s of r.clips) {
        const c = qs(s);
        a.has(c) || a.set(c, {
          mediaAssetId: c,
          label: s.name,
          kind: ii(s.mediaRef.kind),
          durationFrames: Fo(s, t)
        });
        for (const i of s.takes) {
          const d = `media_${i.id}`;
          a.has(d) || a.set(d, {
            mediaAssetId: d,
            label: i.label,
            kind: ii(i.mediaRef.kind),
            durationFrames: Fo(s, t)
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
        durationFrames: Math.max(1, Math.round(r.durationSeconds * o))
      });
    }
  return Array.from(a.values());
}
function Xs(e, t = {}) {
  const o = e.settings.fps;
  let r = Math.max(1, Math.round(o)) * 15;
  const s = [], c = [], i = [];
  for (const b of e.tracks) {
    const v = [];
    for (const _ of b.clips) {
      const T = Math.max(0, me(_.timelineStart, o).value), S = Te(_, o), R = T + S, x = Nt(_, o), E = x + S;
      R > r && (r = R), v.push({
        clipId: _.id,
        label: _.name,
        mediaAssetId: qs(_),
        startFrame: T,
        endFrame: R,
        sourceInFrame: x,
        sourceOutFrame: E
      });
      for (const $ of _.subtitleCues) {
        const N = Math.max(0, me($.range.startTime, o).value), C = Math.max(1, me($.range.duration, o).value), D = N + C;
        D > r && (r = D), c.push({
          cueId: $.id,
          startFrame: N,
          endFrame: D,
          text: $.text
        });
      }
      if (b.kind === "audio" && _.enabled)
        for (const $ of _.beatMarkers) {
          const N = ct(_.timelineStart, $.time, o), C = Math.max(0, me(N, o).value);
          i.push({
            frame: C,
            kind: $.isDownbeat ? "downbeat" : "beat",
            strength: $.strength
          });
        }
    }
    if (b.kind === "audio") {
      for (const _ of b.markers)
        if (_.kind === "beat" && _.beat) {
          const T = Math.max(0, me(_.time, o).value);
          i.push({
            frame: T,
            kind: _.beat.isDownbeat ? "downbeat" : "beat",
            strength: _.beat.strength
          });
        }
    }
    s.push({
      trackId: b.id,
      kind: Rp(b.kind),
      name: b.name,
      solo: b.solo,
      mute: b.muted,
      locked: b.locked,
      hidden: In(b),
      clips: v
    });
  }
  c.sort(
    (b, v) => b.startFrame !== v.startFrame ? b.startFrame - v.startFrame : b.cueId.localeCompare(v.cueId)
  ), i.sort(
    (b, v) => b.frame !== v.frame ? b.frame - v.frame : b.kind === v.kind ? v.strength - b.strength : b.kind === "downbeat" ? -1 : 1
  );
  const d = e.selectedClipId ? [e.selectedClipId] : [], l = Ws(e), m = Ys(e), p = dt(e), u = ft(e), f = p.find((b) => b.id === u) ?? p[0], I = p.map((b) => {
    const v = b.tracks.reduce((T, S) => T + S.clips.length, 0), _ = b.tracks.reduce(
      (T, S) => S.clips.reduce(
        (R, x) => Math.max(R, ye(x.timelineStart) + ye(x.sourceRange.duration)),
        T
      ),
      0
    );
    return {
      id: b.id,
      name: b.name,
      trackCount: b.tracks.length,
      clipCount: v,
      durationSeconds: Number(_.toFixed(3))
    };
  });
  return Cl.parse({
    projectPath: t.projectPath !== void 0 ? t.projectPath : e.orcaConnection?.boundProjectPath ?? null,
    revision: e.revision,
    fps: o,
    durationFrames: Math.max(1, r),
    playheadFrame: Math.max(0, me(e.playhead, o).value),
    selectedClipIds: d,
    tracks: s,
    subtitles: c,
    beatMarkers: i,
    availableMedia: m,
    gapsDetected: l,
    activeTimelineId: u,
    activeTimelineName: f?.name ?? "主时间轴",
    timelines: I
  });
}
class J extends Error {
  failure;
  constructor(t) {
    super(t.messageZh), this.failure = t;
  }
}
function xn(e, t) {
  for (const o of e) {
    const a = o.clips.findIndex((r) => r.id === t);
    if (a >= 0)
      return { track: o, clip: o.clips[a], clipIndex: a };
  }
  return null;
}
function Ue(e, t) {
  if (e.locked)
    throw new J({
      ok: !1,
      statusCode: 423,
      code: "TRACK_LOCKED",
      trackId: e.id,
      operationIndex: t,
      messageZh: `目标轨道 ${e.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
    });
}
function si(e, t, o, a, r) {
  if (!(e.kind !== "video" && e.kind !== "subtitle"))
    for (const s of e.clips) {
      if (r && s.id === r) continue;
      const c = V(
        s.timelineStart,
        s.sourceRange.duration
      );
      if (Uo(c, t))
        throw new J({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: e.id,
          clipId: o,
          operationIndex: a,
          messageZh: `片段 ${It(o)} 与同轨道相邻片段存在重叠，整批修改已原子回滚。`
        });
    }
}
function ri(e) {
  const t = /* @__PURE__ */ new Set();
  for (const o of e.tracks)
    for (const a of o.clips) t.add(a.id);
  return t;
}
function di(e, t) {
  if (!t.has(e))
    return t.add(e), e;
  let o = 2;
  for (; t.has(`${e}_part${o}`); )
    o += 1;
  const a = `${e}_part${o}`;
  return t.add(a), a;
}
function xp(e, t, o, a, r) {
  const s = e.settings.fps, c = zs(s);
  switch (t.op) {
    case "split_clip": {
      const i = st(e.tracks, t.trackId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Ue(i, o);
      const d = i.clips.findIndex((E) => E.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到需要切分的镜头片段，整批修改已回滚。"
        });
      const m = me(l.timelineStart, s).value, p = Te(l, s), u = m + p, f = t.atFrame - m, I = u - t.atFrame;
      if (f < c || I < c)
        throw new J({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          clipId: l.id,
          operationIndex: o,
          messageZh: `切分帧位置超出有效区间（切分后每段不少于 ${c} 帧），整批修改已原子回滚。`
        });
      const b = ri(e), v = di(`${l.id}_part2`, b), _ = Nt(l, s), T = {
        ...to(l),
        sourceRange: V(
          w(_, s),
          w(f, s)
        ),
        timelineStart: w(m, s),
        markers: l.markers.filter(
          (E) => me(E.time, s).value < t.atFrame
        )
      }, S = l.takes.map((E) => ({
        ...to(E),
        id: `${E.id}_${v}`,
        clipId: v
      })), R = l.activeTakeId ? `${l.activeTakeId}_${v}` : null, x = {
        ...to(l),
        id: v,
        name: `${l.name} (2)`,
        sourceRange: V(
          w(_ + f, s),
          w(I, s)
        ),
        timelineStart: w(t.atFrame, s),
        activeTakeId: R,
        takes: S,
        markers: l.markers.filter(
          (E) => me(E.time, s).value >= t.atFrame
        )
      };
      i.clips.splice(d, 1, T, x), Xe(i.clips);
      return;
    }
    case "move_clip": {
      const i = xn(e.tracks, t.clipId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要移动的镜头片段，整批修改已回滚。"
        });
      const d = st(
        e.tracks,
        t.targetTrackId
      );
      if (!d)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.targetTrackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (Ue(i.track, o), d.id !== i.track.id && (Ue(d, o), d.kind !== i.track.kind))
        throw new J({
          ok: !1,
          statusCode: 400,
          code: "TRACK_KIND_MISMATCH",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: `不支持跨轨道类型移动片段（无法从 ${i.track.name} 移动到 ${d.name}），整批修改已原子回滚。`
        });
      if (t.newStartFrame < 0)
        throw new J({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: d.id,
          clipId: i.clip.id,
          operationIndex: o,
          messageZh: "目标起始帧不能小于 0，整批修改已原子回滚。"
        });
      const l = w(t.newStartFrame, s), m = V(
        l,
        i.clip.sourceRange.duration
      );
      si(
        d,
        m,
        i.clip.id,
        o,
        d.id === i.track.id ? i.clip.id : void 0
      );
      const p = t.newStartFrame - i.clip.timelineStart.value;
      i.clip.timelineStart = l, yo(i.clip, p, s), d.id === i.track.id ? Xe(i.track.clips) : (i.track.clips.splice(i.clipIndex, 1), d.clips.push(i.clip), Xe(d.clips));
      return;
    }
    case "trim_clip": {
      const i = xn(e.tracks, t.clipId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要裁剪的镜头片段，整批修改已回滚。"
        });
      Ue(i.track, o);
      const d = i.clip, l = me(d.timelineStart, s).value, m = Te(d, s), p = l + m, u = Nt(d, s), f = u + m, I = Fo(d, s);
      let b = l, v = p, _ = u, T = f;
      if (t.edge === "in") {
        const x = t.newFrame - l;
        b = t.newFrame, _ = u + x;
      } else {
        const x = t.newFrame - p;
        v = t.newFrame, T = f + x;
      }
      const S = v - b;
      if (b < 0 || _ < 0 || T > I || S < c)
        throw new J({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.track.id,
          clipId: d.id,
          operationIndex: o,
          messageZh: `裁剪边界超出源素材范围或短于最小时长（${c} 帧），整批修改已原子回滚。`
        });
      const R = V(
        w(b, s),
        w(S, s)
      );
      si(
        i.track,
        R,
        d.id,
        o,
        d.id
      ), d.timelineStart = w(b, s), d.sourceRange = V(
        w(_, s),
        w(S, s)
      ), Xe(i.track.clips);
      return;
    }
    case "ripple_delete_clip": {
      const i = st(e.tracks, t.trackId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      Ue(i, o);
      const d = i.clips.findIndex((u) => u.id === t.clipId), l = d >= 0 ? i.clips[d] : void 0;
      if (!l)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "CLIP_NOT_FOUND",
          trackId: i.id,
          clipId: t.clipId,
          operationIndex: o,
          messageZh: "未找到要波纹删除的片段，整批修改已回滚。"
        });
      const m = Te(l, s), p = me(l.timelineStart, s).value + m;
      i.clips.splice(d, 1);
      for (const u of i.clips)
        if (u.timelineStart.value >= p) {
          const f = Math.max(0, u.timelineStart.value - m), I = f - u.timelineStart.value;
          u.timelineStart = w(f, s), yo(u, I, s);
        }
      Xe(i.clips), e.selectedClipId === t.clipId && (e.selectedClipId = i.clips[0]?.id ?? null);
      return;
    }
    case "insert_clip": {
      const i = st(e.tracks, t.trackId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标插入轨道，整批修改已回滚。"
        });
      if (Ue(i, o), t.durationFrames < c || t.atFrame < 0)
        throw new J({
          ok: !1,
          statusCode: 400,
          code: "INVALID_FRAME_RANGE",
          trackId: i.id,
          operationIndex: o,
          messageZh: `插入片段的帧位置或时长无效（至少 ${c} 帧），整批修改已原子回滚。`
        });
      const d = a.find(
        (b) => b.mediaAssetId === t.mediaAssetId
      );
      if (d) {
        if (i.kind === "audio" && d.kind !== "audio")
          throw new J({
            ok: !1,
            statusCode: 400,
            code: "TRACK_KIND_MISMATCH",
            trackId: i.id,
            operationIndex: o,
            messageZh: "音频轨仅支持插入音频素材，整批修改已原子回滚。"
          });
        if (i.kind === "video" && d.kind === "audio")
          throw new J({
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
        let b = 0;
        for (const v of i.clips)
          b = Math.max(
            b,
            v.timelineStart.value + Te(v, s)
          );
        l = b;
      } else if (i.kind === "video" || i.kind === "subtitle") {
        const b = V(
          w(l, s),
          w(t.durationFrames, s)
        );
        if (i.clips.some(
          (_) => Uo(
            V(_.timelineStart, _.sourceRange.duration),
            b
          )
        )) {
          for (const _ of i.clips)
            if (_.timelineStart.value + Te(_, s) > l) {
              const S = _.timelineStart.value + t.durationFrames;
              _.timelineStart = w(S, s), yo(_, t.durationFrames, s);
            }
        }
      }
      const m = ri(e), p = di(
        `clip_ins_${t.mediaAssetId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 18)}`,
        m
      ), u = d?.kind ?? (i.kind === "audio" ? "audio" : "video"), f = Math.max(
        t.durationFrames,
        d?.durationFrames ?? t.durationFrames
      ), I = {
        id: p,
        name: d?.label ?? "新增镜头",
        sourceRange: V(
          w(0, s),
          w(t.durationFrames, s)
        ),
        timelineStart: w(l, s),
        mediaRef: {
          uri: `ovs://media/${t.mediaAssetId}`,
          kind: u,
          availableRange: V(
            w(0, s),
            w(f, s)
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
      i.clips.push(I), Xe(i.clips);
      return;
    }
    case "close_gaps": {
      const i = st(e.tracks, t.trackId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要闭合空隙的轨道，整批修改已回滚。"
        });
      Ue(i, o), Xe(i.clips);
      let d = 0;
      for (const l of i.clips) {
        const m = Te(l, s), p = d - l.timelineStart.value;
        p !== 0 && (l.timelineStart = w(d, s), yo(l, p, s)), d += m;
      }
      return;
    }
    case "snap_to_beats": {
      const i = st(e.tracks, t.trackId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到要卡点对齐的轨道，整批修改已回滚。"
        });
      Ue(i, o);
      const d = t.beatKind ?? "downbeat", l = [];
      for (const u of e.tracks)
        if (u.kind === "audio")
          for (const f of u.clips)
            for (const I of f.beatMarkers)
              d === "downbeat" && !I.isDownbeat || l.push(
                Math.max(0, me(ct(f.timelineStart, I.time, s), s).value)
              );
      if (l.sort((u, f) => u - f), l.length === 0) return;
      const m = t.clipIds ? new Set(t.clipIds) : null;
      Xe(i.clips);
      const p = Math.max(4, Math.round(0.5 * s));
      for (let u = 0; u < i.clips.length; u += 1) {
        const f = i.clips[u];
        if (m && !m.has(f.id)) continue;
        const I = f.timelineStart.value, b = Te(f, s), v = I + b;
        let _ = null, T = 1 / 0;
        for (const S of l) {
          const R = Math.abs(S - v);
          R <= p && R < T && (T = R, _ = S);
        }
        if (_ !== null && _ !== v) {
          const S = i.clips[u + 1], R = _ - I, x = Fo(f, s), E = Nt(f, s);
          if (R >= c && E + R <= x)
            if (S) {
              const N = S.timelineStart.value + Te(S, s) - _, C = _ - S.timelineStart.value, D = Nt(S, s) + C;
              N >= c && D >= 0 && (f.sourceRange = V(
                w(E, s),
                w(R, s)
              ), S.timelineStart = w(_, s), S.sourceRange = V(
                w(D, s),
                w(N, s)
              ));
            } else
              f.sourceRange = V(
                w(E, s),
                w(R, s)
              );
        }
      }
      return;
    }
    case "upsert_subtitle_cue": {
      const i = e.tracks.find((u) => u.kind === "subtitle");
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          operationIndex: o,
          messageZh: "当前工程未找到字幕轨（S1），整批修改已回滚。"
        });
      if (Ue(i, o), t.endFrame <= t.startFrame || t.startFrame < 0)
        throw new J({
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
          sourceRange: V(
            w(0, s),
            w(u, s)
          ),
          timelineStart: w(0, s),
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
      const l = t.cueId ?? `cue_${he(`${t.startFrame}:${t.endFrame}:${t.text}`).slice(0, 8)}`, m = {
        id: l,
        range: V(
          w(t.startFrame, s),
          w(t.endFrame - t.startFrame, s)
        ),
        text: t.text.trim()
      }, p = d.subtitleCues.findIndex(
        (u) => u.id === l
      );
      p >= 0 ? d.subtitleCues.splice(p, 1, m) : d.subtitleCues.push(m), d.subtitleCues.sort(
        (u, f) => wr(u.range.startTime, f.range.startTime)
      );
      return;
    }
    case "toggle_track": {
      const i = st(e.tracks, t.trackId);
      if (!i)
        throw new J({
          ok: !1,
          statusCode: 404,
          code: "TRACK_NOT_FOUND",
          trackId: t.trackId,
          operationIndex: o,
          messageZh: "未找到目标轨道，整批修改已回滚。"
        });
      if (i.locked)
        throw new J({
          ok: !1,
          statusCode: 423,
          code: "TRACK_LOCKED",
          trackId: i.id,
          operationIndex: o,
          messageZh: `目标轨道 ${i.name} 已锁定（L），禁止修改；请先提示用户解锁或仅调整未锁定轨道`
        });
      if (t.flag === "solo")
        i.solo = t.value;
      else if (t.flag === "mute")
        i.muted = t.value;
      else if (t.flag === "hidden") {
        if (i.hidden = t.value, !t.value && (i.enabled === !1 && (i.enabled = !0), i.metadata && "hidden" in i.metadata)) {
          const d = { ...i.metadata };
          delete d.hidden, i.metadata = d;
        }
      } else
        i.locked = t.value;
      return;
    }
  }
}
function Js(e, t, o) {
  const a = to(e), r = Ys(a);
  try {
    for (let l = 0; l < t.length; l += 1)
      xp(
        a,
        t[l],
        l,
        r,
        o
      );
  } catch (l) {
    if (l instanceof J)
      return l.failure;
    throw l;
  }
  const s = Zs(a), c = Ws(a), i = s.issues.filter(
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
function Mp(e) {
  return e.some(
    (t) => t === "atFrame" || t === "newStartFrame" || t === "newFrame" || t === "durationFrames" || t === "startFrame" || t === "endFrame"
  );
}
function Qh(e, t) {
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
  const r = Al.safeParse(t);
  if (!r.success) {
    const S = r.error.issues.some(
      (R) => Mp(R.path)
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
  const c = Js(e, s.operations, "bot");
  if (!c.ok)
    return c;
  const i = s.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), d = he(
    `${e.id}:${e.revision}:${s.botId}:${i}:${JSON.stringify(s.operations)}`
  ).slice(0, 12), l = `tlprop_${d}`, m = s.operations.filter(
    (S) => S.op === "ripple_delete_clip"
  ), p = m.length > 0;
  let u = null;
  if (p) {
    const S = m.map((x) => {
      const E = xn(e.tracks, x.clipId);
      return E ? E.clip.name : It(x.clipId);
    }), R = lt[s.role];
    u = Se.parse({
      decisionId: `needsme_tl_${d}`,
      triggerKind: "destructive_edit_guard",
      pausedNodeId: l,
      contextSummaryZh: `${R.displayNameZh} 请求波纹删除 ${S.join("、")}（共 ${s.operations.length} 项时间线调整），尚未写入主轨。`,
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
  const f = Qi.parse({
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
  }), I = lt[s.role], b = {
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
  }, v = {
    id: `act_tl_${d}`,
    botId: s.botId,
    role: s.role,
    targetAnchor: s.targetAnchor,
    summaryZh: s.actionBubbleZh,
    timestampIso: i,
    proposalId: l
  }, _ = ze.parse({
    ...to(e),
    botPresence: [
      ...(e.botPresence ?? []).filter((S) => S.botId !== s.botId),
      b
    ],
    botActions: [...e.botActions ?? [], v].slice(-50),
    pendingTimelineProposals: [
      ...(e.pendingTimelineProposals ?? []).filter(
        (S) => S.proposalId !== l
      ),
      f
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
  }), T = Xs(
    c.simulatedProject,
    { projectPath: s.projectPath ?? e.orcaConnection?.boundProjectPath ?? null }
  );
  return {
    ok: !0,
    statusCode: 200,
    proposal: f,
    appliedToMainTrack: !1,
    requiresNeedsMe: p,
    needsMeCard: u,
    simulatedSnapshot: T,
    project: _,
    elapsedMs: Date.now() - o
  };
}
function eg(e, t) {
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
  const a = o.operations.some(
    (l) => l.op === "ripple_delete_clip"
  );
  if (o.requiresNeedsMe || a) {
    const l = o.needsMeDecisionId === void 0 || t.approvedDecisionId === void 0 || t.approvedDecisionId === o.needsMeDecisionId;
    if (t.needsMeApproved !== !0 || !l)
      return {
        ok: !1,
        statusCode: 403,
        code: "NEEDS_ME_APPROVAL_REQUIRED",
        messageZh: "不可逆操作保护拦截：该提案包含波纹删除等破坏性操作，必须由创作者在待决策卡片显式点击确认后方可应用。"
      };
  }
  const r = Js(
    e,
    o.operations,
    "bot"
  );
  if (!r.ok)
    return r;
  const s = t.nowIso ?? (/* @__PURE__ */ new Date()).toISOString(), c = e.revision + 1, i = ze.parse({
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
  }), d = Xs(i);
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
const Np = g({
  shotId: n().trim().min(1),
  shotTitle: n().default(""),
  prompt: n().default(""),
  shotSemanticClass: ss.optional(),
  requiresImageToVideo: y().optional(),
  videoIntent: qn.optional(),
  startImageUrl: n().trim().min(1).optional(),
  endImageUrl: n().trim().min(1).optional(),
  referenceImageUrls: k(n().trim().min(1)).optional(),
  referenceVideoUrls: k(n().trim().min(1)).optional(),
  referenceAudioUrls: k(n().trim().min(1)).optional(),
  durationSec: h().finite().optional(),
  resolution: $l.optional(),
  preferredStrengthTags: k(as).optional(),
  dispatchMode: es.optional(),
  modelPool: Kn.optional(),
  catalog: k(Go).optional(),
  hasConfiguredFalKey: y().default(!0),
  offlineMode: y().default(!1),
  remainingBudgetUsd: h().finite().min(0).optional(),
  /**
   * Explicit user override to force external AI even on motion-graphic shots.
   * Defaults to `false` so 100% of typography/infographic/endcard shots route
   * to `local_motion_graphic_ae` ($0.00).
   */
  explicitForceExternalAi: y().default(!1)
}).strict(), Op = /* @__PURE__ */ new Set([
  "title_typography",
  "infographic_motion",
  "brand_endcard"
]), Pp = [
  /endcard/i,
  /logo\s*lockup/i,
  /brand\s*(?:outro|card|closing|slate)/i,
  /cta\s*(?:card|slate|screen)/i,
  /片尾/,
  /品牌落版/,
  /落版/,
  /logo\s*定版/i,
  /定版/
], $p = [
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
], wp = [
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
], Dp = [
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
function Lp(e) {
  if (e.shotSemanticClass)
    return e.shotSemanticClass;
  const t = `${e.shotTitle ?? ""} ${e.prompt ?? ""}`.trim();
  return t ? Pp.some((o) => o.test(t)) ? "brand_endcard" : $p.some((o) => o.test(t)) ? "infographic_motion" : wp.some((o) => o.test(t)) ? "title_typography" : Dp.some((o) => o.test(t)) ? "still_reference" : "live_video_hero" : "live_video_hero";
}
function Fp(e, t, o) {
  if (o && o.length > 0)
    return o;
  const a = [];
  return /product|sku|espresso|bottle|watch|phone|商品|产品|特写/i.test(t) && a.push("product_sku"), /photoreal|realistic|studio|macro|写实|实拍|棚拍/i.test(t) && a.push("photoreal"), /draft|quick|fast|草图|快剪|预览/i.test(t) && a.push("fast_draft"), e === "live_video_hero" ? a.push("cinematic_motion") : e === "still_reference" && a.push("photoreal"), a;
}
function ci(e, t, o, a) {
  let r = 0;
  for (const s of t)
    e.strengthTags.includes(s) && (r += 20);
  return o && e.supportsImageToVideo && (r += 15), r -= Math.min(10, e.typicalLatencySec / 10), r -= Math.min(5, a * 2), r;
}
function Co(e) {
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
function tg(e) {
  const t = Np.parse(e), o = t.modelPool ?? Zl, a = Lp({
    shotTitle: t.shotTitle,
    prompt: t.prompt,
    shotSemanticClass: t.shotSemanticClass
  });
  if (Op.has(a) && o.preferMotionGraphicForGraphics && !t.explicitForceExternalAi)
    return nt.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `识别为「${Co(a)}」镜头，强制优先使用本地动效 / AE 引擎（$0.00 零成本、文字边缘锐利且支持实时修改）。`
    });
  if (t.offlineMode)
    return nt.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `当前处于离线模式，已平滑降级至本地动效 / AE 引擎（$0.00）生成「${Co(a)}」占位与包装画面。`
    });
  if (!t.hasConfiguredFalKey)
    return nt.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "尚未配置加密 fal API 密钥，已自动降级至本地动效 / AE 引擎（$0.00）；可在「模型与密钥设置」中配置密钥后按需开启云端精修。"
    });
  const r = new Set(o.blockedModelIds ?? []), s = new Set(o.pinnedFavoriteModelIds ?? []), c = new Set(
    o.enabledModelIds.filter((O) => !r.has(O))
  );
  if (c.size === 0)
    return nt.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: "当前模型池未勾选任何外部 fal 模型，已自动走本地动效 / AE 引擎（$0.00）。"
    });
  const i = Vl(
    o.customFalEndpoints,
    t.catalog ?? Ho
  ), d = !!(t.referenceImageUrls?.length || t.referenceVideoUrls?.length || t.referenceAudioUrls?.length), l = !!(t.startImageUrl || t.endImageUrl), m = a === "still_reference" ? "image" : "video", p = t.videoIntent ?? (d ? "reference-to-video" : l || t.requiresImageToVideo ? "image-to-video" : "text-to-video"), u = p === "image-to-video";
  let f = i.filter((O) => !c.has(O.modelId) || O.modality !== m || O.category === "vision" || O.category === "llm" ? !1 : Wn(O.modelId) ? m === "video" && Yn(O.modelId) === p : p === "text-to-video" || p === "image-to-video");
  if (u) {
    const O = f.filter((F) => F.supportsImageToVideo);
    O.length > 0 && (f = O);
  }
  if (f.length === 0)
    return nt.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      rationaleZh: `已勾选的 fal 模型池中暂无匹配「${m === "image" ? "图像" : "视频"}」类型的模型，已平滑降级至本地动效 / AE 引擎（$0.00）。`
    });
  const I = f.flatMap((O) => {
    const F = Bl(O.modelId, { ...t, catalogEntry: O });
    return F === null ? [] : [{ entry: O, cost: F }];
  }), b = I.length < f.length, v = b ? "报价未知的 fal 模型已跳过。" : "", _ = t.remainingBudgetUsd ?? 1 / 0, T = I.filter(({ cost: O }) => O <= _ + 1e-12);
  if (T.length === 0) {
    const O = I.length > 0 ? `当前剩余额度（$${_.toFixed(2)}）不足以调用已勾选的外部 fal 模型。` : "";
    return nt.parse({
      shotId: t.shotId,
      shotSemanticClass: a,
      chosenChannel: "local_motion_graphic_ae",
      selectedModelIds: [],
      estimatedCostUsd: 0,
      ...b ? { pricingUnknown: b } : {},
      rationaleZh: `${O}${v}已自动降级为本地动效 / AE 引擎（$0.00）。`
    });
  }
  const S = `${t.shotTitle} ${t.prompt}`, R = Fp(
    a,
    S,
    t.preferredStrengthTags
  ), x = T.sort((O, F) => {
    const G = s.has(O.entry.modelId) ? 12 : 0, Y = s.has(F.entry.modelId) ? 12 : 0, ue = ci(F.entry, R, u, F.cost) + Y - (ci(O.entry, R, u, O.cost) + G);
    return ue !== 0 ? ue : O.entry.modelId.localeCompare(F.entry.modelId);
  }), E = t.dispatchMode ?? o.defaultDispatchMode, $ = Math.min(3, Math.max(1, o.maxConcurrentCompareModels)), N = E === "multi_model" ? $ : 1, C = [];
  let D = 0;
  for (const { entry: O, cost: F } of x) {
    if (C.length >= N) break;
    D + F > _ + 1e-12 || (C.push(O), D += F);
  }
  const P = Number(D.toFixed(6)), K = C.length >= 2 ? "fal_multi_model_compare" : "fal_single", U = C.map((O) => O.displayName).join("、");
  return nt.parse({
    shotId: t.shotId,
    shotSemanticClass: a,
    chosenChannel: K,
    selectedModelIds: C.map((O) => O.modelId),
    estimatedCostUsd: P,
    ...b ? { pricingUnknown: b } : {},
    rationaleZh: (K === "fal_multi_model_compare" ? `识别为「${Co(a)}」，从用户已勾选模型池中并发选择 ${C.length} 路模型对比（${U}），合计预估 $${P.toFixed(2)}。` : `识别为「${Co(a)}」，从用户已勾选模型池中按需选用「${U}」，预估 $${P.toFixed(2)}。`) + v
  });
}
const Bp = 65536;
g({
  text: n().min(1).max(Bp)
}).strict();
g({
  ok: y(),
  error: n().optional()
}).strict();
const Up = A([
  "user",
  "virtual_group",
  "side_chat",
  "group_member_mirror"
]), Zp = A([
  "user",
  "assistant",
  "bot",
  "system"
]), Vp = g({
  seq: h().int().min(0),
  entryId: n().min(1),
  source: Up,
  senderId: n().min(1),
  senderName: n().min(1),
  role: Zp,
  content: n(),
  createdAtIso: n().min(1),
  rootUserMessageId: n().min(1).optional(),
  hopIndex: h().int().min(0).optional(),
  fingerprint: n().min(1),
  roomMessageId: n().min(1).optional(),
  orcaChatId: n().min(1).optional()
}).strict();
g({
  schemaVersion: M(1).default(1),
  projectId: n().min(1),
  nextSeq: h().int().min(0),
  entries: k(Vp),
  memberCursors: q(n().min(1), h().int().min(0)).default({}),
  updatedAtIso: n().min(1).optional()
}).strict();
g({
  botId: n().min(1),
  displayName: n().min(1),
  displayNameZh: n().min(1).optional(),
  alias: n().min(1).optional(),
  mentionHandle: n().min(1).optional(),
  role: n().min(1).optional(),
  paused: y().default(!1),
  isDefaultLead: y().optional()
}).strict();
const Gp = g({
  memberId: n().min(1),
  memberName: n().min(1),
  hopIndex: h().int().min(0),
  turnTag: n().min(1).optional(),
  chainId: n().min(1).optional(),
  startedAtMs: h().int().nonnegative().optional()
}).strict();
g({
  projectId: n().min(1),
  activeChainId: n().min(1).nullable(),
  hopCount: h().int().min(0),
  maxHops: h().int().min(1),
  queuedTargets: k(n().min(1)),
  activeRelays: k(Gp),
  cancelled: y(),
  stoppedReason: n().min(1).optional(),
  updatedAtIso: n().min(1)
}).strict();
export {
  Xh as $,
  Si as A,
  $s as AESTHETIC_DIMENSION_KEYS,
  Do as AESTHETIC_DIMENSION_SPECS,
  Ps as AESTHETIC_RELEASE_GATE_SCORE,
  Au as ALLOWED_MUTATE_BOT_TOOLS,
  Aa as ASSET_KIND_SUBDIR_MAP,
  Du as AestheticDimensionKeySchema,
  vt as AestheticDimensionScoreSchema,
  Bu as AestheticDimensionsMapSchema,
  Ds as AestheticEvaluationReportSchema,
  Uu as AestheticGradeTierSchema,
  ws as AestheticRefinementRoundSchema,
  uu as AgentModelOptionSchema,
  Tu as AllowedMutateBotToolSchema,
  xc as AssetInjectionSummarySchema,
  ki as AssetReferenceKindSchema,
  Dn as AssetReferenceSchema,
  ef as B,
  vs as BROADCAST_MENTION_ALIASES,
  Xn as BUILTIN_DIRECTOR_SKILL_IDS,
  Gl as BuiltinDirectorSkillIdSchema,
  nf as C,
  Wa as CROSS_SHOT_CHROMA_JUMP_WARN_THRESHOLD,
  qa as CROSS_SHOT_LUMINANCE_JUMP_WARN_THRESHOLD,
  yu as ClientRoleSpecSchema,
  Hr as ClipSchema,
  ph as CreateClientHostedTeamInputSchema,
  fh as CreateClientHostedTeamResultSchema,
  Cu as CreatedClientRoleRecordSchema,
  Us as CreativeSimRuleSchema,
  Xu as CreativeSimRuleStatusSchema,
  Fh as CreativeSimStoreSnapshotSchema,
  gi as D,
  Pu as DEFAULT_BUILTIN_OVS_SKILLS,
  If as DEFAULT_UNKNOWN_PRICING_CEILING_USD,
  jo as DIRECTOR_SKILLS_CATALOG,
  Ve as DIRECTOR_SKILLS_UPSTREAM_SOURCE,
  Kl as DirectorSkillCatalogEntrySchema,
  jl as DirectorSkillUpstreamSourceSchema,
  vi as E,
  Iu as EnsureSessionFailureSchema,
  fu as EnsureSessionInputSchema,
  rh as EnsureSessionResultSchema,
  gu as EnsureSessionSuccessSchema,
  jn as F,
  wn as FramingAnchorSchema,
  of as G,
  $l as H,
  uh as HostSkillDescriptorSchema,
  sf as I,
  Jn as ImportLocalMediaActionSchema,
  mu as InstalledAgentEngineSchema,
  Uo as J,
  Fn as K,
  Hl as KNOWN_SELECTABLE_SKILL_IDS,
  wa as KnownSelectableSkillIdSchema,
  ol as L,
  hh as LocalRoleSoulStateSchema,
  Ir as M,
  Nr as MATH_EXPLAINER_TEMPLATES,
  Tr as MATH_EXPLAINER_TEMPLATE_IDS,
  za as MAX_AESTHETIC_REFINEMENT_ROUNDS,
  Wu as MAX_SIM_MUTATIONS_PER_CYCLE,
  Wp as ManimConnectorProbeResultSchema,
  Rr as MathExplainerEdgeSchema,
  Er as MathExplainerNodeSchema,
  Ct as MathExplainerSceneSchema,
  li as MathExplainerTemplateIdSchema,
  Ms as MemberSessionStateSchema,
  pu as MemberSessionSummarySchema,
  _h as MutateBotToolsInputSchema,
  Sh as MutateBotToolsResultSchema,
  ep as N,
  et as O,
  fm as OVS_CINEMA_QUALITY_INVARIANT_ZH,
  Tf as OVS_UNIVERSAL_PROVIDER_TOOL_DEFINITIONS,
  on as OVS_UNIVERSAL_PROVIDER_TOOL_NAMES,
  Fu as ObjectiveAudioStatsSchema,
  da as ObjectiveFrameTelemetrySchema,
  Lu as ObjectiveLumaStatsSchema,
  lu as OrchestrationHostEnvironmentSchema,
  Cn as OvsChatActionSchema,
  co as P,
  Rc as PlaceOnTrackInputSchema,
  ze as ProjectDocumentSchema,
  la as ProjectSettingsSchema,
  dp as ProjectVisualBibleSchema,
  Cc as ProviderAssetKindSchema,
  kc as ProviderAuthStatusSchema,
  _f as ProviderAuthVerifyResultSchema,
  ns as ProviderBalanceSnapshotSchema,
  El as ProviderBalanceStatusSchema,
  Oa as ProviderInvokeOutputAssetSchema,
  yc as ProviderModelDescriptorSchema,
  bf as ProviderModelSchemaResultSchema,
  Vi as ProviderModelSourceSchema,
  Dr as Q,
  re as R,
  bh as RED_LINES_ANY_LEVEL_GLOBAL_RE,
  Nu as RED_LINES_ANY_LEVEL_RE,
  _u as ReadMemberSessionHistoryInputSchema,
  ch as ReadMemberSessionHistoryResultSchema,
  so as ReasoningEffortLevelSchema,
  hu as RecoverableActionKindSchema,
  Ns as RecoverableActionSchema,
  Ec as RegisterAsAssetInputSchema,
  dh as RenameSessionResultSchema,
  ku as ResolveRuntimeApprovalInputSchema,
  mh as ResolveRuntimeApprovalResultSchema,
  Gr as S,
  Ya as SIM_ACTIVE_RULE_HARD_CAP,
  Yu as SIM_ACTIVE_RULE_SOFT_PRUNE_THRESHOLD,
  Xa as SIM_RETRIEVAL_TOP_K,
  wo as SafeAssetIdSchema,
  Tc as SafeAssetIdsSchema,
  gh as SaveLocalRoleSoulInputSchema,
  Ih as SaveLocalRoleSoulResultSchema,
  Ac as SchemaValidationIssueSchema,
  Os as SendTurnDeliveryModeSchema,
  bu as SendTurnFailureSchema,
  Su as SendTurnInputSchema,
  lh as SendTurnResultSchema,
  vu as SendTurnSuccessSchema,
  Zu as SurgicalCritiqueSchema,
  Vr as T,
  Gs as TimelineSequenceSchema,
  On as TrackSchema,
  Jp as U,
  Hi as UniversalApprovalRequestSchema,
  Vn as UniversalAssetModalitySchema,
  Gi as UniversalProviderBudgetSnapshotSchema,
  Cf as UniversalProviderInvokeRequestSchema,
  Af as UniversalProviderInvokeResponseSchema,
  kf as UniversalProviderSearchQuerySchema,
  yf as UniversalProviderSearchResultSchema,
  Pn as V,
  af as W,
  al as X,
  tf as Y,
  lt as Z,
  Ys as _,
  ge as a,
  Wh as a$,
  It as a0,
  zs as a1,
  Jh as a2,
  bn as a3,
  ao as a4,
  No as a5,
  Za as a6,
  jf as a7,
  Ut as a8,
  Gf as a9,
  he as aA,
  st as aB,
  lr as aC,
  ya as aD,
  Hf as aE,
  Eh as aF,
  wd as aG,
  Dd as aH,
  Ln as aI,
  hf as aJ,
  rd as aK,
  dd as aL,
  gd as aM,
  _d as aN,
  Xs as aO,
  Qh as aP,
  eg as aQ,
  Bt as aR,
  Kn as aS,
  tg as aT,
  Vo as aU,
  Wc as aV,
  Ef as aW,
  Rf as aX,
  jc as aY,
  qh as aZ,
  kp as a_,
  Bf as aa,
  Ca as ab,
  ua as ac,
  Zl as ad,
  Vl as ae,
  Ke as af,
  pf as ag,
  ff as ah,
  Dc as ai,
  oe as aj,
  Ci as ak,
  rf as al,
  lf as am,
  rs as an,
  Yn as ao,
  wl as ap,
  Nf as aq,
  Ho as ar,
  Fl as as,
  Uh as assertSimCycleMutationBudget,
  zh as at,
  Kh as au,
  xf as av,
  xl as aw,
  Go as ax,
  tt as ay,
  su as az,
  Kt as b,
  Yh as b0,
  Se as b1,
  ea as b2,
  Gm as b3,
  Wf as b4,
  Pm as b5,
  Kf as b6,
  Lf as b7,
  ih as b8,
  nh as b9,
  Qf as bA,
  Ft as bB,
  Vf as bC,
  zp as bD,
  gf as bE,
  Qp as bF,
  Rs as bG,
  eh as ba,
  sh as bb,
  ah as bc,
  th as bd,
  oh as be,
  cf as bf,
  Uf as bg,
  Xf as bh,
  An as bi,
  Oe as bj,
  pi as bk,
  Mm as bl,
  Kp as bm,
  bd as bn,
  cr as bo,
  fs as bp,
  df as bq,
  Zf as br,
  _r as bs,
  Ff as bt,
  qp as bu,
  vh as buildOvsContextHeader,
  Sf as buildUniversalProviderBudgetSnapshot,
  Jf as bv,
  hs as bw,
  Ko as bx,
  Ua as by,
  Ne as bz,
  Bo as c,
  vf as computeFitsRemainingBudget,
  Qu as computeSimRuleDedupKey,
  xt as computeSimRuleWeight,
  Bh as computeSimSnapshotHash,
  Wt as containsPlaintextApiCredential,
  Hh as createBlankStudioProject,
  jh as createInitialProject,
  w as createRationalTime,
  Th as createStandaloneProvider,
  V as createTimeRange,
  Rh as createTimelineInProject,
  br as d,
  Lh as decideAestheticRefinement,
  Oh as deleteTimelineInProject,
  wh as detectAiSlopMotionGraphic,
  Ar as detectMathExplainerInjection,
  $h as detectPrimitiveHeroAbuse,
  xh as duplicateTimelineInProject,
  Sr as e,
  qu as evaluateAestheticReport,
  Dh as evaluateAestheticRubric,
  Ls as evaluatePurityHardGate,
  wf as extractFallbackLocalMediaActionsFromReply,
  $m as extractRawMentionHandles,
  Pt as f,
  Po as findForbiddenPrototypeKey,
  Df as formatOvsChatContext,
  Yr as g,
  ft as getActiveTimelineId,
  mf as getAssetSubdirForKind,
  Of as getDirectorSkillById,
  Pf as getDirectorSkillsForRole,
  Yp as getMathExplainerTemplate,
  dt as getProjectTimelines,
  Dl as h,
  kh as hasRedLinesHeading,
  yh as hasUnclosedCodeFence,
  Mf as i,
  Ph as importTimelinesIntoProject,
  ql as isBuiltinDirectorSkillId,
  un as isGroupProxySessionId,
  sa as isStrictCliIdentifier,
  In as isTrackHidden,
  _i as j,
  $n as k,
  yi as l,
  tn as m,
  $f as matchExplicitDirectorSkillIdInText,
  el as n,
  qf as normalizeSessionChatId,
  Ju as normalizeSimDirective,
  wr as o,
  Yf as orcaHistoryFingerprint,
  Xp as p,
  Vm as parseOrcaCreatorTurn,
  dm as parseOvsActionsFromReply,
  Zh as pruneActiveCreativeSimRules,
  tl as q,
  uf as r,
  Ah as reconstructRoleSoulMarkdown,
  Nh as renameTimelineInProject,
  Vh as retrieveTopCreativeSimRules,
  zf as routeRoomMessage,
  je as s,
  Gh as smartMergeProjectDocuments,
  Ch as splitRoleSoulSections,
  rt as stripOrcaSessionPrefix,
  Mh as switchTimelineInProject,
  Qe as syncActiveTimelineSnapshot,
  To as t,
  _n as trackParticipates,
  ct as u,
  Ae as v,
  Zs as validateProjectInvariants,
  Nn as w,
  Kr as x,
  ye as y,
  He as z
};
