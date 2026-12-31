/* Bundled offline from IcestoneTech/video-studio-core@e19bf72ab9d2cb752d2f48e8dd1665ee86830299 (@ovs/workbench-ui) */
import { C as Ii, P as Ea, O as _i, a as Si, OVS_UNIVERSAL_PROVIDER_TOOL_NAMES as wo, b as To, M as Wt, c as bn, d as Xt, e as Eo, MathExplainerSceneSchema as Ao, f as de, validateProjectInvariants as Aa, G as Pn, g as Co, createTimeRange as be, s as an, createRationalTime as Q, T as Ro, H as Oo, h as No, i as $o, F as Po, V as Ca, A as wi, j as Ti, k as Do, AssetReferenceSchema as Lo, l as Fo, r as Uo, m as on, FramingAnchorSchema as Ei, ProjectDocumentSchema as Dn, n as Bo, o as oe, p as Ce, t as Le, q as zo, u as We, v as nt, w as Ai, L as Ci, x as Vo, y as ca, z as Ue, B as De, D as Ri, R as Ln, E as jo, I as An, W as Bn, S as la, J as Ho, ClipSchema as Go, K as Wo, N as Xo, Q as Ko, U as qo } from "./core-schema.js";
import { e as Oe, d as mn, s as U, n as X, b as Ie, g as Oi, r as Fn, o as me, a as ue, l as Ze, f as Yo, Z as Qt, u as Ni } from "./zod-vendor.js";
import { c as Zo } from "./anime-vendor.js";
Oe([
  "DUPLICATE_CONNECTOR_ID",
  "CONNECTOR_NOT_FOUND",
  "INVALID_MANIFEST",
  "CAPABILITY_NOT_SUPPORTED",
  "CAPABILITY_UNAVAILABLE",
  "MOCK_FORBIDDEN_FOR_PRODUCTION",
  "SANDBOX_VIOLATION",
  "MISSING_SECRET_ENV",
  "HOST_BINARY_UNAVAILABLE",
  "CONNECTOR_UNAVAILABLE",
  "CONNECTOR_MISCONFIGURED",
  "TIMEOUT",
  "ABORTED",
  "FALLBACK_UNAVAILABLE",
  "INVOCATION_FAILED",
  "RESPONSE_TOO_LARGE",
  "REGISTRY_DISPOSED",
  "EXECUTION_APPROVAL_REQUIRED",
  "BUDGET_CAP_EXCEEDED",
  "RETRY_LIMIT_REACHED",
  "AUTO_APPROVE_POLICY_DISABLED"
]);
const Jo = mn([
  U(),
  X().finite(),
  Ie(),
  Oi()
]), Qo = Fn(U(), Jo), er = /* @__PURE__ */ new Set([
  "secret",
  "secrets",
  "token",
  "tokens",
  "password",
  "passwd",
  "pwd",
  "credential",
  "credentials",
  "bearer",
  "authorization",
  "cookie",
  "cookies",
  "apikey",
  "passphrase",
  "passcode"
]), tr = [
  ["api", "key"],
  ["access", "key"],
  ["private", "key"],
  ["signing", "key"],
  ["encryption", "key"],
  ["auth", "key"],
  ["auth", "header"],
  ["session", "id"],
  ["client", "key"],
  ["oauth", "key"]
], nr = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, ar = /(\b(?:https?|socks5h?|socks4a?|ftp):\/\/)[^\s/@:?#]+:[^\s/?#"'<>]+@/gi, ir = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)/i, vn = /(?<![A-Za-z0-9_.-])(["']?)([A-Za-z0-9_.-]+)\1\s*[:=]\s*/g, zn = /"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*'|[^\s,;'"}\][{]+/y, or = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g
], Ye = "[REDACTED]";
function $i(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function Vn(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function rr(t) {
  return $i(t).join("_");
}
function Tn(t, e) {
  const n = $i(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const a = n.join("_");
    for (const i of e.secretEnvVars)
      if (t.toLowerCase() === i.toLowerCase() || a === rr(i))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const a of n)
    if (er.has(a))
      return !0;
  for (let a = 0; a < n.length - 1; a += 1) {
    const i = n[a], o = n[a + 1];
    for (const [r, s] of tr)
      if (i === r && o === s)
        return !0;
  }
  return nr.test(t);
}
function Te(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const r = [...new Set(e.secretValues)].filter((s) => s.length > 0).sort((s, c) => c.length - s.length);
    for (const s of r) {
      if (n === s)
        return Ye;
      if (s.length >= 3)
        n.includes(s) && (n = n.split(s).join(Ye));
      else if (s.length === 2) {
        const c = new RegExp(
          `(?<![A-Za-z0-9])${Vn(s)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(c, Ye);
      } else {
        const c = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${Vn(s)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(c, Ye);
      }
    }
  }
  n = n.replace(ar, `$1${Ye}@`);
  for (const r of or)
    n = n.replace(r, Ye);
  vn.lastIndex = 0;
  let a = "", i = 0, o;
  for (; (o = vn.exec(n)) !== null; ) {
    const r = o[2] ?? "";
    if (!ir.test(r) || (zn.lastIndex = vn.lastIndex, !zn.exec(n)))
      continue;
    const c = o.index, l = zn.lastIndex;
    a += n.slice(i, c) + Ye, i = l, vn.lastIndex = l;
  }
  if (i > 0 && (n = a + n.slice(i)), e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const r of e.secretEnvVars) {
      if (!r)
        continue;
      const s = new RegExp(
        `(["']?${Vn(r)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(s, Ye);
    }
  return n;
}
const sr = 8;
function St(t, e, n = 0, a = /* @__PURE__ */ new WeakSet()) {
  if (n > sr)
    return "[TRUNCATED]";
  if (t == null || typeof t == "boolean")
    return t;
  if (typeof t == "number")
    return Number.isFinite(t) ? t : null;
  if (typeof t == "string")
    return Te(t, e);
  if (typeof t == "bigint")
    return t.toString();
  if (typeof t != "object")
    return Te(String(t), e);
  if (a.has(t))
    return "[CIRCULAR]";
  if (a.add(t), t instanceof Error) {
    const o = {
      name: Te(t.name || "Error", e),
      message: Te(t.message || "", e)
    }, r = t.code;
    r !== void 0 && (o.code = St(
      r,
      e,
      n + 1,
      a
    ));
    const s = t.cause;
    s !== void 0 && (o.cause = St(
      s,
      e,
      n + 1,
      a
    ));
    for (const [c, l] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (Tn(c, e) ? o[c] = Ye : o[c] = St(l, e, n + 1, a));
    return Object.freeze(o);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (o) => St(o, e, n + 1, a)
      )
    );
  if (t instanceof Map) {
    const o = {};
    for (const [r, s] of t.entries()) {
      const c = String(r);
      Tn(c, e) ? o[c] = Ye : o[c] = St(s, e, n + 1, a);
    }
    return Object.freeze(o);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (o) => St(o, e, n + 1, a)
      )
    );
  const i = {};
  for (const [o, r] of Object.entries(t))
    Tn(o, e) ? i[o] = Ye : i[o] = St(r, e, n + 1, a);
  return Object.freeze(i);
}
function Ra(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [a, i] of Object.entries(t))
    Tn(a, e) ? n[a] = Ye : typeof i == "string" ? n[a] = Te(i, e) : typeof i == "number" ? n[a] = Number.isFinite(i) ? i : null : n[a] = i;
  return Object.freeze(n);
}
class G extends Error {
  code;
  connectorId;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, a = {}) {
    super(Te(n, a.redactionContext)), this.name = "ConnectorError", this.code = e, this.connectorId = a.connectorId, this.retryable = a.retryable ?? cr(e), this.details = Ra(
      a.details,
      a.redactionContext
    ), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map(
        (i) => Te(i, a.redactionContext)
      )
    ), a.cause !== void 0 && (this.cause = St(
      a.cause,
      a.redactionContext
    ));
  }
  toJSON() {
    return {
      name: "ConnectorError",
      code: this.code,
      message: this.message,
      ...this.connectorId !== void 0 ? { connectorId: this.connectorId } : {},
      retryable: this.retryable,
      details: this.details,
      remediationHints: this.remediationHints
    };
  }
}
function cr(t) {
  switch (t) {
    case "TIMEOUT":
    case "CONNECTOR_UNAVAILABLE":
    case "HOST_BINARY_UNAVAILABLE":
      return !0;
    default:
      return !1;
  }
}
function He(t) {
  return t instanceof G;
}
function lr(t, e) {
  const n = [];
  if (e)
    for (const a of t) {
      const i = e(a);
      typeof i == "string" && i.length > 0 && n.push(i);
    }
  return {
    secretEnvVars: [...t],
    ...n.length > 0 ? { secretValues: n } : {}
  };
}
const Pi = "1.0.0", Di = Oe([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), dr = Oe([
  // AI Providers (OVS-4)
  "ai:text-to-video",
  "ai:image-to-video",
  "ai:text-to-image",
  "ai:video-to-video",
  "ai:inpaint",
  "ai:upscale",
  // Phase 2 Asset Consistency (OVS-13)
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock",
  // Local / Remote DCC Bridges (OVS-10, e.g. Adobe After Effects, optional Manim)
  "dcc:ae-bridge",
  "dcc:comp-roundtrip",
  "dcc:motion-graphics",
  "dcc:math-animation",
  "dcc:vfx-render",
  "dcc:host-ipc",
  // WebGPU Effect / LUT Packs (OVS-5)
  "gpu:wgsl-shader",
  "gpu:color-grade",
  "gpu:lut-3d",
  "gpu:transition",
  "gpu:optical-flow",
  // Audio & Subtitle Services (Phase 1 + OVS-14 / OVS-15)
  "audio:beat-detection",
  "audio:stem-separation",
  "audio:tts",
  "audio:voice-clone",
  "audio:auto-ducking",
  "audio:loudness-norm",
  "audio:sfx-generation",
  "subtitle:asr-transcribe",
  "subtitle:translate",
  "subtitle:alignment",
  // Phase 2 AV Sync & Headless MCP Proxy (OVS-15 / OVS-16)
  "video:lip-sync",
  "av:frame-locked-mux",
  "mcp:tool-proxy",
  // Interop Exporters (OVS-6)
  "export:otio",
  "export:fcpxml",
  "export:ffmpeg-render",
  "export:videotoolbox",
  "export:edl",
  // Phase 2.1 Bot-Managed VCS Sync (OVS-20)
  "vcs:github"
]), ur = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, mr = U().regex(
  ur,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), Li = mn([
  dr,
  mr
]), Fi = Oe([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), Ka = /^[a-z0-9][a-z0-9._-]{1,63}$/, fr = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, hr = /^[A-Z][A-Z0-9_]{1,127}$/, pr = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function gr(t) {
  if (!/^\d{1,5}$/.test(t))
    return !1;
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= 65535;
}
function Oa(t) {
  const e = t.trim();
  if (e.length === 0 || /[\s@/?#\\]/.test(e) || e.includes("://"))
    return null;
  const n = e.indexOf(":"), a = e.lastIndexOf(":");
  if (n !== a)
    return null;
  if (n !== -1) {
    const i = e.slice(0, n).toLowerCase(), o = e.slice(n + 1);
    return !i || !gr(o) ? null : { host: i, port: o };
  }
  return { host: e.toLowerCase() };
}
function Na(t, e) {
  if (t.length === 0 || t.length > 253)
    return !1;
  if (t === "localhost")
    return !0;
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(t))
    return t.split(".").map(Number).every((o) => o >= 0 && o <= 255);
  const n = e && t.startsWith("*.") ? t.slice(2) : t;
  if (n.includes("*"))
    return !1;
  const a = n.split(".");
  return e && t.startsWith("*.") && a.length < 2 ? !1 : a.every((i) => pr.test(i));
}
function br(t) {
  const e = Oa(t);
  return e ? Na(e.host, !0) : !1;
}
function Ui(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return null;
  let n = e;
  const a = n.indexOf("://");
  if (a !== -1) {
    const o = n.slice(0, a).toLowerCase();
    if (o !== "http" && o !== "https" && o !== "ws" && o !== "wss")
      return null;
    n = n.slice(a + 3);
    const r = n.search(/[/?#]/);
    r !== -1 && (n = n.slice(0, r));
  }
  if (n.includes("@"))
    return null;
  const i = Oa(n);
  return !i || !Na(i.host, !1) ? null : i;
}
function da(t, e) {
  const n = Ui(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = Oa(a);
    if (!(!i || !Na(i.host, !0)) && (i.port ?? void 0) === (n.port ?? void 0)) {
      if (i.host.startsWith("*.")) {
        const o = i.host.slice(1);
        if (n.host.endsWith(o) && n.host.length > o.length)
          return !0;
      } else if (i.host === n.host)
        return !0;
    }
  }
  return !1;
}
function ua(t) {
  if (t.length === 0 || t.includes("\0") || t.trim().length === 0)
    return null;
  const e = t.replace(/\\/g, "/");
  if (!e.startsWith("/"))
    return null;
  const n = e.split("/"), a = [];
  for (const i of n)
    if (!(i === "" || i === ".")) {
      if (i === "..")
        return null;
      a.push(i);
    }
  return `/${a.join("/")}`;
}
function qa(t, e) {
  const n = ua(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = ua(a);
    if (i && (i === "/" || n === i || n.startsWith(`${i}/`)))
      return !0;
  }
  return !1;
}
const vr = U().min(1).refine(br, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), yr = U().min(1).refine((t) => ua(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), Mr = U().regex(
  hr,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), xr = me({
  networkHosts: ue(vr).default([]),
  filesystemRoots: ue(yr).default([]),
  requiresHostBinary: Ie().default(!1),
  secretEnvVars: ue(Mr).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), Bi = me({
  id: U().regex(
    Ka,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: U().regex(fr, "Connector version must be valid SemVer"),
  displayName: U().min(1).max(120),
  description: U().max(500).optional(),
  kind: Di,
  capabilities: ue(Li).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: xr,
  fallbackStrategy: Fi,
  fallbackConnectorId: U().regex(
    Ka,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: Ie().default(!1),
  providerId: Ea.optional(),
  tier: Ii.optional(),
  headlessOnly: Ie().optional()
});
function zi(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: Qt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: Qt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: Qt.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: Qt.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: Qt.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const kr = Bi.superRefine(zi), Ir = me({
  kind: Ze("stdio"),
  command: U().min(1),
  args: ue(U()),
  cwd: U().min(1).optional()
}), _r = me({
  kind: Ze("streamable-http"),
  endpointUrl: U().url(),
  authHeaderName: U().min(1).optional(),
  authSecretEnvVar: U().min(1).optional()
}), Sr = Yo("kind", [
  Ir,
  _r
]), wr = Oe([
  "passthrough",
  "ovs_standard_adapter"
]), Tr = me({
  capability: U().min(1),
  mcpToolName: U().min(1),
  inputMappingMode: wr,
  timeoutMs: X().int().positive().optional()
}), Er = Bi.extend({
  kind: Ze("mcp-external"),
  headlessOnly: Ze(!0),
  tier: Ze("external_enhanced"),
  isMock: Ze(!1).default(!1),
  transport: Sr,
  toolBindings: ue(Tr).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine(zi);
function Vi(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function bt(t) {
  const e = kr.parse(t), n = Object.freeze({
    networkHosts: Object.freeze([...e.sandbox.networkHosts]),
    filesystemRoots: Object.freeze([...e.sandbox.filesystemRoots]),
    requiresHostBinary: e.sandbox.requiresHostBinary,
    secretEnvVars: Object.freeze([...e.sandbox.secretEnvVars])
  });
  return Object.freeze({
    ...e,
    capabilities: Object.freeze([...e.capabilities]),
    sandbox: n
  });
}
const Ar = "manim_python_renderer", ji = "ovs_builtin_math_explainer";
bt(
  {
    id: ji,
    version: "1.0.0",
    displayName: "Built-in Math & Architecture Explainer Engine",
    description: "Zero-config $0.00 deterministic offline math, vector, architecture, and algorithm matrix explainer renderer.",
    kind: "webgpu-effect",
    capabilities: ["dcc:math-animation", "dcc:motion-graphics"],
    sandbox: {
      networkHosts: [],
      filesystemRoots: [],
      requiresHostBinary: !1,
      secretEnvVars: []
    },
    fallbackStrategy: "none",
    isMock: !1,
    tier: "builtin_baseline"
  }
);
bt({
  id: Ar,
  version: "1.0.0",
  displayName: "Manim Python Renderer (Optional)",
  description: "Optional host-installed Manim Community Python renderer for formula, vector, architecture, and algorithm explainer animations. Silently falls back to built-in offline engines when absent.",
  kind: "dcc-bridge",
  capabilities: ["dcc:math-animation", "dcc:motion-graphics"],
  sandbox: {
    networkHosts: [],
    filesystemRoots: [],
    requiresHostBinary: !0,
    secretEnvVars: []
  },
  fallbackStrategy: "native_webgpu",
  fallbackConnectorId: ji,
  isMock: !1,
  tier: "external_enhanced"
});
const Hi = Oe([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), Cn = me({
  connectorId: U().min(1).optional(),
  status: Hi,
  latencyMs: X().finite().nonnegative(),
  checkedAt: U().min(1),
  diagnostics: Qo.default({}),
  remediationHints: ue(U().min(1)).default([])
}), Cr = me({
  total: X().int().nonnegative(),
  ready: X().int().nonnegative(),
  degraded: X().int().nonnegative(),
  unavailable: X().int().nonnegative(),
  misconfigured: X().int().nonnegative()
});
me({
  overallStatus: Hi,
  checkedAt: U().min(1),
  totalDurationMs: X().finite().nonnegative(),
  counts: Cr,
  reports: Fn(U(), Cn),
  entries: ue(Cn)
});
function Rr(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, a = 0;
  for (const i of t)
    i === "ready" ? e += 1 : i === "degraded" ? n += 1 : i === "misconfigured" && (a += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : a === t.length ? "misconfigured" : "unavailable";
}
function Ae(t, e, n) {
  const a = Cn.parse(e), i = Ra(
    a.diagnostics,
    n
  ), o = Object.freeze(
    a.remediationHints.map(
      (r) => Te(r, n)
    )
  );
  return Object.freeze({
    connectorId: t,
    status: a.status,
    latencyMs: a.latencyMs,
    checkedAt: a.checkedAt,
    diagnostics: i,
    remediationHints: o
  });
}
const Or = me({
  networkHosts: ue(U()),
  filesystemRoots: ue(U()),
  requiresHostBinary: Ie(),
  requiredSecretEnvVars: ue(U()),
  missingSecretEnvVars: ue(U())
}), Nr = me({
  id: U().min(1),
  version: U().min(1),
  displayName: U().min(1),
  kind: Di,
  tier: Ii.optional(),
  headlessOnly: Ie().optional(),
  capabilities: ue(Li),
  fallbackStrategy: Fi,
  fallbackConnectorId: U().nullable(),
  isMock: Ie(),
  sandboxSummary: Or,
  health: Cn.nullable()
}), $r = me({
  total: X().int().nonnegative(),
  ready: X().int().nonnegative(),
  degraded: X().int().nonnegative(),
  unavailable: X().int().nonnegative(),
  misconfigured: X().int().nonnegative(),
  unchecked: X().int().nonnegative(),
  byKind: me({
    "ai-provider": X().int().nonnegative(),
    "dcc-bridge": X().int().nonnegative(),
    "webgpu-effect": X().int().nonnegative(),
    "lut-pack": X().int().nonnegative(),
    "audio-subtitle": X().int().nonnegative(),
    exporter: X().int().nonnegative(),
    "mcp-external": X().int().nonnegative().default(0)
  })
}), Pr = me({
  schemaVersion: Ze(Si),
  coreSchemaVersion: Ze(_i),
  connectorSdkVersion: Ze(Pi),
  generatedAt: U().min(1),
  generatedAtMs: X().int().nonnegative(),
  summary: $r,
  connectors: ue(Nr)
});
function Ya() {
  return globalThis;
}
class Dr {
  _aborted = !1;
  _reason = void 0;
  listeners = /* @__PURE__ */ new Map();
  signal;
  constructor() {
    const e = this;
    this.signal = {
      get aborted() {
        return e._aborted;
      },
      get reason() {
        return e._reason;
      },
      addEventListener(n, a, i) {
        if (n === "abort") {
          if (e._aborted) {
            a();
            return;
          }
          e.listeners.set(a, !!i?.once);
        }
      },
      removeEventListener(n, a) {
        n === "abort" && e.listeners.delete(a);
      }
    };
  }
  abort(e) {
    if (this._aborted)
      return;
    this._aborted = !0, this._reason = e;
    const n = [...this.listeners.keys()];
    this.listeners.clear();
    for (const a of n)
      try {
        a();
      } catch {
      }
  }
}
function Za(t, e, n) {
  const a = new Dr();
  let i = !1, o = !1, r;
  const s = /* @__PURE__ */ new Set(), c = (f) => {
    const h = [...s];
    s.clear();
    for (const p of h)
      p(f);
  }, l = () => {
    if (a.signal.aborted)
      return;
    o = !0;
    const f = n("aborted");
    a.abort(f), c(f);
  }, u = () => {
    if (a.signal.aborted)
      return;
    i = !0;
    const f = n("timeout");
    a.abort(f), c(f);
  };
  if (t?.aborted)
    l();
  else {
    t?.addEventListener?.("abort", l, { once: !0 });
    const f = Ya();
    typeof f.setTimeout == "function" && Number.isFinite(e) && e > 0 && (r = f.setTimeout(u, e));
  }
  const m = () => {
    r !== void 0 && (Ya().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", l), s.clear();
  }, d = (f) => a.signal.aborted ? (f.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((h, p) => {
    let b = !1;
    const _ = (w) => {
      b || (b = !0, s.delete(_), p(w));
    };
    s.add(_), f.then(
      (w) => {
        s.delete(_), !b && (b = !0, h(w));
      },
      (w) => {
        s.delete(_), !b && (b = !0, p(w));
      }
    );
  });
  return {
    signal: a.signal,
    isTimedOut: () => i,
    isParentAborted: () => o,
    raceAbort: d,
    dispose: m
  };
}
const Lr = 5e3, Fr = 3e4;
function Ur(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function Ja(t, e, n) {
  if (t === void 0)
    return e;
  if (!Number.isFinite(t) || t <= 0)
    throw new G(
      "SANDBOX_VIOLATION",
      `timeoutMs must be a positive finite number (received ${String(t)})`,
      {
        connectorId: n,
        retryable: !1
      }
    );
  return t;
}
class Br {
  entries = /* @__PURE__ */ new Map();
  env;
  disposed = !1;
  requestCounter = 0;
  constructor(e = {}) {
    this.env = e;
  }
  now() {
    return this.env.now ? this.env.now() : Date.now();
  }
  assertActive() {
    if (this.disposed)
      throw new G(
        "REGISTRY_DISPOSED",
        "ConnectorRegistry has been disposed and can no longer accept operations",
        { retryable: !1 }
      );
  }
  hasEnvVar(e) {
    if (this.env.hasEnvVar)
      return !!this.env.hasEnvVar(e);
    if (this.env.getSecretValue) {
      const n = this.env.getSecretValue(e);
      return typeof n == "string" && n.length > 0;
    }
    return !1;
  }
  getMissingSecretEnvVars(e) {
    const n = [];
    for (const a of e.sandbox.secretEnvVars)
      this.hasEnvVar(a) || n.push(a);
    return n;
  }
  buildRedactionContext(e) {
    return lr(
      e.sandbox.secretEnvVars,
      this.env.getSecretValue
    );
  }
  async checkHostBinaryAvailable(e) {
    return !e.sandbox.requiresHostBinary || !this.env.isHostBinaryAvailable ? !0 : !!await this.env.isHostBinaryAvailable(e.id, e);
  }
  /**
   * Registers a connector atomically after validating and freezing its manifest.
   * Rejects duplicate IDs with `ConnectorError("DUPLICATE_CONNECTOR_ID")`.
   */
  register(e) {
    this.assertActive();
    let n;
    try {
      n = bt(e.manifest);
    } catch (a) {
      throw new G(
        "INVALID_MANIFEST",
        `Invalid connector manifest: ${a instanceof Error ? a.message : String(a)}`,
        {
          connectorId: typeof e?.manifest?.id == "string" ? e.manifest.id : void 0,
          retryable: !1,
          cause: a
        }
      );
    }
    if (this.entries.has(n.id))
      throw new G(
        "DUPLICATE_CONNECTOR_ID",
        `Connector '${n.id}' is already registered`,
        {
          connectorId: n.id,
          retryable: !1,
          remediationHints: [
            `Unregister '${n.id}' before re-registering or assign a distinct connector id.`
          ]
        }
      );
    return this.entries.set(n.id, {
      connector: e,
      manifest: n,
      lastHealth: null
    }), n;
  }
  /**
   * Atomically removes a connector from the registry and invokes its optional
   * `dispose()` hook. Safe against concurrent double-unregistration.
   */
  async unregister(e) {
    const n = this.entries.get(e);
    return n ? (this.entries.delete(e), typeof n.connector.dispose == "function" && await n.connector.dispose(), !0) : !1;
  }
  /**
   * Marks the registry disposed and disposes all registered connectors.
   */
  async disposeAll() {
    this.disposed = !0;
    const e = [...this.entries.values()];
    this.entries.clear(), await Promise.allSettled(
      e.map(async (n) => {
        typeof n.connector.dispose == "function" && await n.connector.dispose();
      })
    );
  }
  has(e) {
    return this.entries.has(e);
  }
  get(e) {
    return this.entries.get(e)?.connector;
  }
  /**
   * Returns the most recent cached health report for `connectorId`, or `null`
   * if not yet health-checked (or not registered).
   */
  getLastHealth(e) {
    return this.entries.get(e)?.lastHealth ?? null;
  }
  /**
   * Returns frozen manifests in deterministic ID-sorted order.
   */
  list() {
    const e = [...this.entries.values()].map((n) => n.manifest).sort((n, a) => n.id.localeCompare(a.id));
    return Object.freeze(e);
  }
  findByKind(e, n = {}) {
    const a = [...this.entries.values()].filter((i) => !(i.manifest.kind !== e || n.excludeMock && i.manifest.isMock)).sort((i, o) => i.manifest.id.localeCompare(o.manifest.id)).map((i) => i.connector);
    return Object.freeze(a);
  }
  findByCapability(e, n = {}) {
    return this.findByCapabilities([e], n);
  }
  findByCapabilities(e, n = {}) {
    const a = [...this.entries.values()].filter((i) => n.kind && i.manifest.kind !== n.kind || n.excludeMock && i.manifest.isMock ? !1 : e.every(
      (o) => i.manifest.capabilities.includes(o)
    )).sort((i, o) => i.manifest.id.localeCompare(o.manifest.id)).map((i) => i.connector);
    return Object.freeze(a);
  }
  /**
   * Runs a policy-bounded health check for a single connector, isolating
   * thrown errors/timeouts into a structured `ConnectorHealthReport`.
   */
  async healthCheck(e, n = {}) {
    this.assertActive();
    const a = this.entries.get(e);
    if (!a)
      throw new G(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    const i = Ja(
      n.timeoutMs,
      Lr,
      e
    ), o = this.now(), r = this.getMissingSecretEnvVars(a.manifest), s = Za(
      n.signal,
      i,
      (l) => new G(
        l === "aborted" ? "ABORTED" : "TIMEOUT",
        l === "aborted" ? `Health check for '${e}' was aborted by caller` : `Health check for '${e}' timed out after ${i}ms`,
        { connectorId: e }
      )
    ), c = this.buildRedactionContext(a.manifest);
    try {
      const l = {
        signal: s.signal,
        timeoutMs: i,
        hasSecretEnv: (b) => a.manifest.sandbox.secretEnvVars.includes(b) ? this.hasEnvVar(b) : !1,
        isHostBinaryAvailable: () => s.raceAbort(this.checkHostBinaryAvailable(a.manifest))
      }, u = await s.raceAbort(
        a.connector.healthCheck(l)
      ), m = Math.max(0, this.now() - o);
      let d = u.status;
      const f = [...u.remediationHints ?? []], h = {
        ...u.diagnostics ?? {}
      };
      r.length > 0 && d === "ready" && (d = "misconfigured", h.missingSecretCount = r.length, f.push(
        `Configure required environment variable(s): ${r.join(", ")}`
      )), a.manifest.sandbox.requiresHostBinary && d === "ready" && !await s.raceAbort(
        this.checkHostBinaryAvailable(a.manifest)
      ) && (d = "unavailable", h.hostBinaryAvailable = !1, f.push(
        `Install or start the required host application for '${a.manifest.displayName}'.`
      ));
      const p = Ae(
        e,
        {
          ...u,
          connectorId: e,
          status: d,
          latencyMs: Number.isFinite(u.latencyMs) && u.latencyMs >= 0 ? u.latencyMs : m,
          checkedAt: u.checkedAt || new Date(this.now()).toISOString(),
          diagnostics: h,
          remediationHints: f
        },
        c
      );
      return this.entries.get(e) === a && (a.lastHealth = p), p;
    } catch (l) {
      const u = Math.max(0, this.now() - o), m = s.isTimedOut() || He(l) && l.code === "TIMEOUT", d = s.isParentAborted() || He(l) && l.code === "ABORTED", f = He(l) && (l.code === "MISSING_SECRET_ENV" || l.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", h = l instanceof Error ? Te(l.message, c) : Te(String(l), c), p = Ae(
        e,
        {
          connectorId: e,
          status: f,
          latencyMs: u,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: He(l) ? l.code : m ? "TIMEOUT" : d ? "ABORTED" : "HEALTH_CHECK_ERROR",
            errorMessage: h
          },
          remediationHints: m ? [
            `Verify '${a.manifest.displayName}' is responsive or increase health check timeout.`
          ] : d ? ["Health check cancelled before completion."] : [
            `Inspect '${a.manifest.displayName}' host/network connectivity and configuration.`
          ]
        },
        c
      );
      return this.entries.get(e) === a && (a.lastHealth = p), p;
    } finally {
      s.dispose();
    }
  }
  /**
   * Executes health checks across all registered connectors concurrently and
   * returns an aggregated status report.
   */
  async healthCheckAll(e = {}) {
    this.assertActive();
    const n = this.now(), a = [...this.entries.keys()].sort((l, u) => l.localeCompare(u)), i = await Promise.all(
      a.map((l) => this.healthCheck(l, e))
    ), o = {}, r = {
      total: i.length,
      ready: 0,
      degraded: 0,
      unavailable: 0,
      misconfigured: 0
    };
    for (const l of i) {
      const u = l.connectorId ?? "unknown";
      o[u] = l, r[l.status] += 1;
    }
    const s = Rr(
      i.map((l) => l.status)
    ), c = this.now();
    return Object.freeze({
      overallStatus: s,
      checkedAt: new Date(c).toISOString(),
      totalDurationMs: Math.max(0, c - n),
      counts: Object.freeze(r),
      reports: Object.freeze(o),
      entries: Object.freeze(i)
    });
  }
  /**
   * Enforces capability checks, sandbox boundaries, timeout/abort propagation,
   * and explicit fallback routing when invoking a connector.
   */
  async invokeWithPolicy(e, n, a = {}) {
    this.assertActive();
    const i = this.entries.get(e);
    if (!i)
      throw new G(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    if (a.signal?.aborted)
      throw new G(
        "ABORTED",
        `Invocation of '${e}' aborted before start`,
        { connectorId: e, retryable: !1 }
      );
    const o = Ja(
      a.timeoutMs,
      Fr,
      e
    );
    this.assertCapabilities(i.manifest, a.requiredCapabilities), this.assertSandboxRequestPolicy(i.manifest, a);
    const r = this.now();
    let s = null;
    try {
      await this.assertRuntimeAvailability(i.manifest);
      const k = await this.executeSingle(
        i,
        n,
        a,
        o,
        !1
      ), T = Math.max(0, this.now() - r), D = i.manifest.isMock, I = Object.freeze(D ? [
        `Executed mock connector '${i.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: i.manifest.id,
        requestedConnectorId: i.manifest.id,
        output: k,
        durationMs: T,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: D,
        warnings: I
      });
    } catch (k) {
      if (s = this.normalizeInvocationError(k, i.manifest), !this.isFallbackEligibleError(s, a))
        throw s;
    }
    const c = i.manifest.fallbackStrategy;
    if (!(a.allowFallback ?? !0) || c === "none")
      throw s;
    const u = this.buildRedactionContext(i.manifest), m = a.allowMockFallback ?? this.env.allowMockFallback ?? !0;
    if (c === "mock_sandbox" && !m)
      throw new G(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${i.manifest.id}' failed (${s.code}) and mock_sandbox fallback is disabled by policy`,
        {
          connectorId: i.manifest.id,
          retryable: !1,
          details: {
            primaryErrorCode: s.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            "Enable allowMockFallback or configure a production fallback connector."
          ],
          redactionContext: u,
          cause: s
        }
      );
    const d = this.resolveFallbackEntry(
      i.manifest,
      c,
      a,
      m
    );
    if (!d)
      throw new G(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${i.manifest.id}' failed (${s.code}) and no eligible '${c}' fallback connector is registered`,
        {
          connectorId: i.manifest.id,
          retryable: !1,
          details: {
            primaryErrorCode: s.code,
            fallbackStrategy: c,
            allowMockFallback: m
          },
          remediationHints: [
            ...s.remediationHints,
            `Register an eligible '${c}' fallback connector for '${i.manifest.kind}'.`
          ],
          redactionContext: u,
          cause: s
        }
      );
    if (d.manifest.isMock && (!m || c !== "mock_sandbox"))
      throw new G(
        "FALLBACK_UNAVAILABLE",
        `Fallback connector '${d.manifest.id}' is marked isMock=true and cannot satisfy '${c}' fallback (allowMockFallback=${String(m)})`,
        {
          connectorId: d.manifest.id,
          retryable: !1,
          details: {
            primaryConnectorId: i.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: d.manifest.id,
            fallbackStrategy: c,
            allowMockFallback: m
          },
          remediationHints: [
            ...s.remediationHints,
            "Configure a non-mock fallback connector or explicitly use fallbackStrategy: 'mock_sandbox' with allowMockFallback enabled."
          ],
          redactionContext: u,
          cause: s
        }
      );
    this.assertCapabilities(d.manifest, a.requiredCapabilities), this.assertSandboxRequestPolicy(d.manifest, a);
    try {
      await this.assertRuntimeAvailability(d.manifest);
    } catch (k) {
      const T = this.normalizeInvocationError(
        k,
        d.manifest
      );
      throw new G(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${i.manifest.id}' failed (${s.code}) and fallback '${d.manifest.id}' is unavailable (${T.code})`,
        {
          connectorId: d.manifest.id,
          retryable: T.retryable,
          details: {
            primaryConnectorId: i.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: d.manifest.id,
            fallbackErrorCode: T.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            ...T.remediationHints
          ],
          redactionContext: this.buildRedactionContext(d.manifest),
          cause: T
        }
      );
    }
    const f = Math.max(0, this.now() - r), h = s.code === "TIMEOUT" ? o : Math.max(1, o - f), p = await this.executeSingle(
      d,
      n,
      a,
      h,
      !0
    ), b = Math.max(0, this.now() - r), _ = d.manifest.isMock || c === "mock_sandbox", w = `${s.code}: ${s.message}`, g = [
      `Routed '${i.manifest.id}' to fallback '${d.manifest.id}' via '${c}' (${s.code}).`
    ];
    return _ && g.push(
      "Fallback output was generated by a mock sandbox connector and is not a production render/generation."
    ), Object.freeze({
      ok: !0,
      connectorId: d.manifest.id,
      requestedConnectorId: i.manifest.id,
      output: p,
      durationMs: b,
      fallbackUsed: !0,
      fallbackStrategyUsed: c,
      fallbackReason: w,
      isMock: _,
      warnings: Object.freeze(g)
    });
  }
  /**
   * Exports a read-only, deep-frozen diagnostics snapshot compatible with the
   * `orca-video-studio` bridge (`ovs.bridge.v1`, OVS-8). Contains zero secrets.
   */
  getDiagnosticsSnapshot() {
    const e = this.now(), n = [...this.entries.values()].sort(
      (m, d) => m.manifest.id.localeCompare(d.manifest.id)
    ), a = {
      "ai-provider": 0,
      "dcc-bridge": 0,
      "webgpu-effect": 0,
      "lut-pack": 0,
      "audio-subtitle": 0,
      exporter: 0,
      "mcp-external": 0
    };
    let i = 0, o = 0, r = 0, s = 0, c = 0;
    const l = n.map(
      (m) => {
        a[m.manifest.kind] += 1;
        const d = m.lastHealth ? Ae(
          m.manifest.id,
          m.lastHealth,
          this.buildRedactionContext(m.manifest)
        ) : null;
        d ? d.status === "ready" ? i += 1 : d.status === "degraded" ? o += 1 : d.status === "unavailable" ? r += 1 : s += 1 : c += 1;
        const f = this.getMissingSecretEnvVars(
          m.manifest
        );
        return {
          id: m.manifest.id,
          version: m.manifest.version,
          displayName: m.manifest.displayName,
          kind: m.manifest.kind,
          tier: Vi(m.manifest),
          ...m.manifest.headlessOnly !== void 0 ? { headlessOnly: m.manifest.headlessOnly } : {},
          capabilities: [...m.manifest.capabilities],
          fallbackStrategy: m.manifest.fallbackStrategy,
          fallbackConnectorId: m.manifest.fallbackConnectorId ?? null,
          isMock: m.manifest.isMock,
          sandboxSummary: {
            networkHosts: [...m.manifest.sandbox.networkHosts],
            filesystemRoots: [...m.manifest.sandbox.filesystemRoots],
            requiresHostBinary: m.manifest.sandbox.requiresHostBinary,
            requiredSecretEnvVars: [...m.manifest.sandbox.secretEnvVars],
            missingSecretEnvVars: f
          },
          health: d
        };
      }
    ), u = Pr.parse({
      schemaVersion: Si,
      coreSchemaVersion: _i,
      connectorSdkVersion: Pi,
      generatedAt: new Date(e).toISOString(),
      generatedAtMs: Math.max(0, Math.floor(e)),
      summary: {
        total: l.length,
        ready: i,
        degraded: o,
        unavailable: r,
        misconfigured: s,
        unchecked: c,
        byKind: a
      },
      connectors: l
    });
    return Ur(u);
  }
  assertCapabilities(e, n) {
    if (!n || n.length === 0)
      return;
    const a = n.filter(
      (i) => !e.capabilities.includes(i)
    );
    if (a.length > 0)
      throw new G(
        "CAPABILITY_NOT_SUPPORTED",
        `Connector '${e.id}' does not declare required capability(ies): ${a.join(", ")}`,
        {
          connectorId: e.id,
          retryable: !1,
          details: { missingCapabilities: a.join(",") },
          remediationHints: [
            `Select a connector declaring: ${a.join(", ")}`
          ]
        }
      );
  }
  assertSandboxRequestPolicy(e, n) {
    if (n.requestedNetworkHosts)
      for (const a of n.requestedNetworkHosts) {
        if (!da(a, e.sandbox.networkHosts))
          throw new G(
            "SANDBOX_VIOLATION",
            `Connector '${e.id}' is not permitted by its manifest sandbox to access network host '${a}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: { violationType: "network_host", requestedHost: a },
              remediationHints: [
                `Add '${a}' to sandbox.networkHosts only if trusted for '${e.id}'.`
              ]
            }
          );
        if (this.env.allowedNetworkHosts && !da(a, this.env.allowedNetworkHosts))
          throw new G(
            "SANDBOX_VIOLATION",
            `Host policy blocks network access to '${a}' for connector '${e.id}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: {
                violationType: "host_network_policy",
                requestedHost: a
              },
              remediationHints: [
                `Allow '${a}' in the host environment network policy if required.`
              ]
            }
          );
      }
    if (n.requestedFilesystemPaths)
      for (const a of n.requestedFilesystemPaths) {
        if (!qa(a, e.sandbox.filesystemRoots))
          throw new G(
            "SANDBOX_VIOLATION",
            `Connector '${e.id}' is not permitted by its manifest sandbox to access path '${a}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: {
                violationType: "filesystem_root",
                requestedPath: a
              },
              remediationHints: [
                `Keep file access within declared sandbox.filesystemRoots for '${e.id}'.`
              ]
            }
          );
        if (this.env.allowedFilesystemRoots && !qa(a, this.env.allowedFilesystemRoots))
          throw new G(
            "SANDBOX_VIOLATION",
            `Host policy blocks filesystem access to '${a}' for connector '${e.id}'`,
            {
              connectorId: e.id,
              retryable: !1,
              details: {
                violationType: "host_filesystem_policy",
                requestedPath: a
              },
              remediationHints: [
                "Restrict paths to host-approved workspace directories."
              ]
            }
          );
      }
  }
  async assertRuntimeAvailability(e) {
    const n = this.getMissingSecretEnvVars(e);
    if (n.length > 0)
      throw new G(
        "MISSING_SECRET_ENV",
        `Connector '${e.id}' is missing required secret environment variable(s): ${n.join(", ")}`,
        {
          connectorId: e.id,
          retryable: !1,
          details: { missingSecretCount: n.length },
          remediationHints: [
            `Export ${n.join(", ")} in the local execution environment (never store secrets in project files).`
          ]
        }
      );
    if (e.sandbox.requiresHostBinary && !await this.checkHostBinaryAvailable(e))
      throw new G(
        "HOST_BINARY_UNAVAILABLE",
        `Required local host binary for '${e.displayName}' ('${e.id}') is unavailable`,
        {
          connectorId: e.id,
          retryable: !0,
          details: { requiresHostBinary: !0 },
          remediationHints: [
            `Install or start the required host application for '${e.displayName}', or route via '${e.fallbackStrategy}'.`
          ]
        }
      );
  }
  async executeSingle(e, n, a, i, o) {
    const r = e.manifest.id, s = `req_${r}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), l = Za(
      a.signal,
      i,
      (d) => new G(
        d === "aborted" ? "ABORTED" : "TIMEOUT",
        d === "aborted" ? `Invocation '${s}' on '${r}' was aborted by caller` : `Invocation '${s}' on '${r}' timed out after ${i}ms`,
        {
          connectorId: r,
          retryable: d === "timeout",
          details: { requestId: s, timeoutMs: i }
        }
      )
    ), u = a.onProgress ? (d) => {
      const f = Number.isFinite(d.progress) ? Math.min(1, Math.max(0, d.progress)) : 0;
      a.onProgress?.({
        ...d,
        progress: f,
        isMock: d.isMock ?? e.manifest.isMock
      });
    } : void 0, m = {
      requestId: s,
      signal: l.signal,
      timeoutMs: i,
      isFallbackExecution: o,
      ...u ? { onProgress: u } : {},
      getSecretEnv: (d) => {
        if (!c.has(d))
          throw new G(
            "SANDBOX_VIOLATION",
            `Connector '${r}' attempted to read undeclared secret environment variable '${d}'`,
            {
              connectorId: r,
              retryable: !1,
              details: {
                violationType: "undeclared_secret_env",
                envVarName: d
              },
              remediationHints: [
                `Declare '${d}' in manifest.sandbox.secretEnvVars if this connector requires it.`
              ]
            }
          );
        return this.env.getSecretValue?.(d);
      },
      hasSecretEnv: (d) => {
        if (!c.has(d))
          throw new G(
            "SANDBOX_VIOLATION",
            `Connector '${r}' attempted to probe undeclared secret environment variable '${d}'`,
            {
              connectorId: r,
              retryable: !1,
              details: {
                violationType: "undeclared_secret_env",
                envVarName: d
              }
            }
          );
        return this.hasEnvVar(d);
      }
    };
    try {
      const d = Promise.resolve().then(
        () => e.connector.invoke(n, m)
      );
      return await l.raceAbort(d);
    } catch (d) {
      const f = this.buildRedactionContext(e.manifest);
      throw l.isParentAborted() ? new G(
        "ABORTED",
        `Invocation '${s}' on '${r}' was aborted by caller`,
        { connectorId: r, retryable: !1, redactionContext: f, cause: d }
      ) : l.isTimedOut() ? new G(
        "TIMEOUT",
        `Invocation '${s}' on '${r}' timed out after ${i}ms`,
        {
          connectorId: r,
          retryable: !0,
          details: { timeoutMs: i },
          redactionContext: f,
          cause: d
        }
      ) : this.normalizeInvocationError(d, e.manifest);
    } finally {
      l.dispose();
    }
  }
  normalizeInvocationError(e, n) {
    const a = n.id, i = this.buildRedactionContext(n);
    if (He(e))
      return new G(e.code, e.message, {
        connectorId: e.connectorId ?? a,
        retryable: e.retryable,
        details: e.details,
        remediationHints: e.remediationHints,
        redactionContext: i,
        cause: e.cause ?? e
      });
    const o = e instanceof Error ? Te(e.message, i) : Te(String(e), i);
    return new G(
      "INVOCATION_FAILED",
      `Connector '${a}' failed: ${o}`,
      {
        connectorId: a,
        retryable: !1,
        redactionContext: i,
        cause: e
      }
    );
  }
  isFallbackEligibleError(e, n) {
    if (n.signal?.aborted)
      return !1;
    switch (e.code) {
      case "HOST_BINARY_UNAVAILABLE":
      case "CONNECTOR_UNAVAILABLE":
      case "MISSING_SECRET_ENV":
      case "TIMEOUT":
        return !0;
      default:
        return !1;
    }
  }
  resolveFallbackEntry(e, n, a, i) {
    const o = a.fallbackConnectorId ?? e.fallbackConnectorId;
    if (o) {
      if (o === e.id)
        return;
      const s = this.entries.get(o);
      if (!s)
        return;
      if (s.manifest.isMock) {
        if (!i || n !== "mock_sandbox")
          return;
      } else if (n === "mock_sandbox")
        return;
      return s;
    }
    const r = [...this.entries.values()].filter((s) => s.manifest.id !== e.id).filter((s) => i || !s.manifest.isMock).filter((s) => a.requiredCapabilities && a.requiredCapabilities.length > 0 ? a.requiredCapabilities.every(
      (c) => s.manifest.capabilities.includes(c)
    ) : s.manifest.capabilities.some(
      (c) => e.capabilities.includes(c)
    )).sort((s, c) => s.manifest.id.localeCompare(c.manifest.id));
    if (n === "mock_sandbox")
      return r.find(
        (s) => s.manifest.isMock && s.manifest.kind === e.kind
      ) ?? r.find((s) => s.manifest.isMock);
    if (n === "native_webgpu")
      return r.find(
        (s) => !s.manifest.isMock && !s.manifest.sandbox.requiresHostBinary && s.manifest.kind === "webgpu-effect"
      ) ?? r.find(
        (s) => !s.manifest.isMock && !s.manifest.sandbox.requiresHostBinary
      );
    if (n === "remote_node")
      return r.find(
        (s) => !s.manifest.isMock && !s.manifest.sandbox.requiresHostBinary && s.manifest.sandbox.networkHosts.length > 0
      );
  }
}
const zr = me({
  preferExternalEnhanced: Ie().default(!0),
  silentBuiltinFallback: Ie().default(!0),
  forbidMockForProductionOutput: Ie().default(!0)
}), Vr = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), rn = "Using built-in engine (optional external MCP upgrades available)", Qa = "Built-in offline motion engine active ($0.00); optional local Manim upgrade available for formula/architecture animations.";
function jr(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function jn(t, e, n, a) {
  if (a.checkHealth === !1) {
    const i = t.getLastHealth(e.id), o = jr(i);
    return {
      manifest: e,
      tier: n,
      healthy: o,
      statusLabel: i?.status ?? "unchecked",
      ...i && !o && i.diagnostics.errorMessage ? { failureDetail: String(i.diagnostics.errorMessage) } : {}
    };
  }
  try {
    const i = await t.healthCheck(e.id, {
      ...a.healthTimeoutMs !== void 0 ? { timeoutMs: a.healthTimeoutMs } : {},
      ...a.signal !== void 0 ? { signal: a.signal } : {}
    }), o = i.status === "ready" || i.status === "degraded";
    return {
      manifest: e,
      tier: n,
      healthy: o,
      statusLabel: i.status,
      ...i.diagnostics.errorMessage ? { failureDetail: String(i.diagnostics.errorMessage) } : {}
    };
  } catch (i) {
    const o = i instanceof Error ? i.message : String(i);
    return {
      manifest: e,
      tier: n,
      healthy: !1,
      statusLabel: "unavailable",
      failureDetail: o
    };
  }
}
async function Hn(t, e, n = {}) {
  const a = zr.parse({
    ...Vr,
    ...n.policy ?? {}
  }), i = t.list().filter(
    (f) => f.capabilities.includes(e)
  ), o = [], r = [], s = [];
  for (const f of i) {
    const h = Vi(f);
    h === "external_enhanced" ? o.push(f) : h === "builtin_baseline" ? r.push(f) : s.push(f);
  }
  const [c, l] = await Promise.all([
    Promise.all(
      o.map(
        (f) => jn(t, f, "external_enhanced", n)
      )
    ),
    Promise.all(
      r.map(
        (f) => jn(t, f, "builtin_baseline", n)
      )
    )
  ]), u = c.filter((f) => f.healthy), m = c.filter((f) => !f.healthy), d = l.filter((f) => f.healthy);
  if (a.preferExternalEnhanced) {
    const f = u[0];
    if (f)
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        connectorId: f.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: d.length > 0,
        silentBuiltinFallback: !1
      });
    const h = d[0];
    if (h) {
      if (m.length > 0 && !a.silentBuiltinFallback) {
        const _ = m.map((w) => `${w.manifest.id} (${w.statusLabel})`).join(", ");
        throw new G(
          "CONNECTOR_UNAVAILABLE",
          `External enhanced connector(s) unavailable for '${e}' [${_}] and silentBuiltinFallback is disabled`,
          {
            retryable: !0,
            details: {
              capability: e,
              failedExternalCount: m.length
            }
          }
        );
      }
      const p = m.length > 0 ? `External connector(s) unavailable [${m.map(
        (_) => _.failureDetail ? `${_.manifest.id}: ${_.statusLabel} (${_.failureDetail})` : `${_.manifest.id}: ${_.statusLabel}`
      ).join("; ")}]; silently fell back to built-in baseline` : void 0, b = e === "dcc:math-animation" ? Qa : rn;
      return Object.freeze({
        capability: e,
        selectedConnectorId: h.manifest.id,
        connectorId: h.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !0,
        ...p !== void 0 ? { fallbackReason: p } : {},
        notice: b
      });
    }
  } else {
    const f = d[0];
    if (f) {
      const p = e === "dcc:math-animation" ? Qa : rn;
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        connectorId: f.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !0,
        notice: p
      });
    }
    const h = u[0];
    if (h)
      return Object.freeze({
        capability: e,
        selectedConnectorId: h.manifest.id,
        connectorId: h.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !1
      });
  }
  if (s.length > 0) {
    if (a.forbidMockForProductionOutput)
      throw new G(
        "MOCK_FORBIDDEN_FOR_PRODUCTION",
        `Capability '${e}' has only dev_mock_only connector(s) [${s.map((p) => p.id).join(", ")}] which are forbidden for production output`,
        {
          retryable: !1,
          details: {
            capability: e,
            forbidMockForProductionOutput: !0,
            mockCandidateCount: s.length
          },
          remediationHints: [
            `Register a healthy builtin_baseline or external_enhanced connector for '${e}'.`
          ]
        }
      );
    const h = (await Promise.all(
      s.map(
        (p) => jn(t, p, "dev_mock_only", n)
      )
    )).find((p) => p.healthy);
    if (h)
      return Object.freeze({
        capability: e,
        selectedConnectorId: h.manifest.id,
        connectorId: h.manifest.id,
        tier: "dev_mock_only",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !1,
        notice: "Using dev_mock_only connector (non-production mode)"
      });
  }
  throw new G(
    "CAPABILITY_UNAVAILABLE",
    `No healthy production connector is available for capability '${e}'`,
    {
      retryable: !0,
      details: {
        capability: e,
        externalCandidateCount: o.length,
        builtinCandidateCount: r.length
      },
      remediationHints: [
        `Ensure the built-in baseline connector for '${e}' is registered and healthy.`
      ]
    }
  );
}
const Hr = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), Gr = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), Wr = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model",
  ...wo
});
Object.freeze({
  ...Hr,
  ...Gr,
  ...Wr,
  ...To
});
const Xr = "1.0.0", Kr = Oe([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), Gi = Oe([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), qr = Oe([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
Oe([
  "AE_PROPRIETARY_PLUGIN_REQUIRED",
  "AEP_BINARY_REQUIRES_AE_HOST",
  "INVALID_AE_BINARY_PATH",
  "PATH_OUTSIDE_SANDBOX",
  "UNSAFE_ARCHIVE_ENTRY",
  "ARCHIVE_SIZE_LIMIT_EXCEEDED",
  "MOGRT_INVALID_ARCHIVE",
  "MOGRT_MAPPED_TO_NATIVE_FALLBACK",
  "REMOTE_AE_NODE_UNREACHABLE",
  "REMOTE_AE_AUTH_MISSING",
  "AE_RENDER_FAILED",
  "AE_RENDER_CANCELLED",
  "AE_RENDER_TIMEOUT",
  "LOTTIE_PARSE_ERROR",
  "TEMPLATE_NOT_FOUND",
  "REVISION_CONFLICT",
  "UNAUTHORIZED_APPLY",
  "CLIP_NOT_FOUND"
]);
const Yr = Oe([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), Wi = mn([
  U(),
  X().finite(),
  Ie()
]), Zr = me({
  id: U().min(1),
  name: U().min(1),
  kind: Yr,
  defaultValue: Wi,
  required: Ie().default(!1),
  min: X().finite().optional(),
  max: X().finite().optional(),
  description: U().optional()
}), Xi = me({
  id: U().min(1),
  name: U().min(1),
  format: Gi,
  requiredPlugins: ue(U().min(1)).default([]),
  params: ue(Zr).default([]),
  sourcePath: U().min(1).optional(),
  compName: U().min(1).optional(),
  width: X().int().positive().default(1920),
  height: X().int().positive().default(1080),
  fps: X().finite().positive().default(24),
  durationSec: X().finite().positive().default(5)
}), Jr = me({
  status: qr,
  platform: U().min(1),
  aerenderPath: U().min(1).nullable(),
  version: U().min(1).nullable(),
  installedPlugins: ue(U().min(1)).default([]),
  probeDurationMs: X().finite().nonnegative(),
  diagnostics: Fn(
    U(),
    mn([U(), X().finite(), Ie(), Oi()])
  ).default({})
}), Qr = /^[A-Z][A-Z0-9_]{1,127}$/;
function es(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const a = n[2];
  return !(!a || a.includes("@"));
}
const ts = me({
  endpoint: U().min(1).refine(es, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: U().regex(
    Qr,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: ue(U().min(1)).default([]),
  enabled: Ie().default(!0),
  healthy: Ie().optional(),
  timeoutMs: X().int().positive().max(6e5).default(3e4)
}), ns = Oe([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), Gt = me({
  compId: U().min(1),
  templateId: U().min(1),
  templateFormat: Gi,
  executionMode: Kr,
  fidelity: ns,
  isMock: Ie(),
  projectPath: U().min(1).optional(),
  compName: U().min(1).optional(),
  outputUri: U().min(1),
  paramValues: Fn(U(), Wi).default({}),
  renderedAt: U().min(1),
  warnings: ue(U()).default([]),
  mappedParams: ue(U()).optional(),
  unmappedParams: ue(U()).optional()
});
class ht extends Error {
  code;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, a = {}) {
    super(Te(n)), this.name = "AeBridgeError", this.code = e, this.retryable = a.retryable ?? (e === "REMOTE_AE_NODE_UNREACHABLE" || e === "AE_RENDER_TIMEOUT"), this.details = Ra(a.details), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map((i) => Te(i))
    ), a.cause !== void 0 && (this.cause = a.cause);
  }
}
function ei(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function Gn(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(ei)), a = [], i = /* @__PURE__ */ new Set();
  for (const o of t) {
    const r = ei(o);
    !r || i.has(r) || (i.add(r), n.has(r) || a.push(o.trim()));
  }
  return a;
}
function as(t) {
  const e = t.join(", ");
  return Object.freeze([
    {
      tier: "remote_ae_node",
      action: "configure_remote_ae_node",
      label: "Route to Remote AE Render Node (Tier 4)",
      description: `Configure or select a licensed Remote After Effects node with [${e}] installed.`
    },
    {
      tier: "ai_vfx_and_ffmpeg",
      action: "switch_to_ai_vfx",
      label: "Regenerate with AI VFX + FFmpeg (Tier 3)",
      description: `Replace the plugin-dependent VFX pass (${e}) with an AI VFX generation and FFmpeg alpha composite.`
    },
    {
      tier: "local_aerender",
      action: "install_local_ae_plugins",
      label: "Install Required Plugins on Local AE Host (Tier 1)",
      description: `Install Adobe After Effects and licensed plugins [${e}] on the local host, then re-run host discovery.`
    }
  ]);
}
function ti() {
  return Object.freeze([
    {
      tier: "remote_ae_node",
      action: "configure_remote_ae_node",
      label: "Route to Remote AE Render Node (Tier 4)",
      description: "Dispatch binary .aep compositions to a licensed Remote After Effects render node."
    },
    {
      tier: "native_motion_webgpu",
      action: "switch_to_native_motion",
      label: "Switch to Native Motion / Lottie (Tier 2)",
      description: "Export the comp as Bodymovin Lottie JSON or choose one of the 6 built-in commercial native motion templates."
    },
    {
      tier: "ai_vfx_and_ffmpeg",
      action: "switch_to_ai_vfx",
      label: "Use AI VFX + FFmpeg Pipeline (Tier 3)",
      description: "Use AI video/VFX generation with FFmpeg compositing instead of local After Effects."
    },
    {
      tier: "local_aerender",
      action: "install_local_after_effects",
      label: "Install Local Adobe After Effects (Tier 1)",
      description: "Install Adobe After Effects in /Applications on macOS so local aerender discovery succeeds."
    }
  ]);
}
function is(t) {
  const e = Xi.parse(t.template), n = Jr.parse(t.hostDiscovery), a = t.remoteNode ? ts.parse(t.remoteNode) : null, i = n.status === "ready" && n.aerenderPath !== null, o = !!(a && a.enabled && a.healthy !== !1), r = e.requiredPlugins, s = i ? Gn(r, n.installedPlugins) : [...r], c = o ? Gn(r, a?.availablePlugins ?? []) : [...r], l = i && s.length === 0, u = o && c.length === 0;
  if (r.length > 0) {
    if (t.preferredMode === "remote_ae_node" && u)
      return Object.freeze({
        canExecute: !0,
        selectedMode: "remote_ae_node",
        fidelity: "exact_ae_render",
        diagnosticCode: null,
        reason: `Remote AE node satisfies all required plugins (${r.join(", ")}).`,
        missingPlugins: Object.freeze([]),
        remediationOptions: Object.freeze([]),
        warnings: Object.freeze([])
      });
    if (l)
      return Object.freeze({
        canExecute: !0,
        selectedMode: "local_aerender",
        fidelity: "exact_ae_render",
        diagnosticCode: null,
        reason: `Local After Effects (${n.version ?? "installed"}) satisfies all required plugins (${r.join(", ")}).`,
        missingPlugins: Object.freeze([]),
        remediationOptions: Object.freeze([]),
        warnings: Object.freeze([])
      });
    if (u)
      return Object.freeze({
        canExecute: !0,
        selectedMode: "remote_ae_node",
        fidelity: "exact_ae_render",
        diagnosticCode: null,
        reason: `Local host cannot satisfy required plugins; routed to Remote AE node supporting (${r.join(", ")}).`,
        missingPlugins: Object.freeze([]),
        remediationOptions: Object.freeze([]),
        warnings: Object.freeze([
          "Routed to Tier 4 Remote AE Node because local host lacks required proprietary AE plugins."
        ])
      });
    const m = i ? s : o ? c : Gn(r, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${m.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(m),
      remediationOptions: as(m),
      warnings: Object.freeze([
        `Missing proprietary AE plugins: ${m.join(", ")}.`
      ])
    });
  }
  return t.preferredMode === "ai_vfx_and_ffmpeg" && t.allowAiVfxFallback !== !1 ? Object.freeze({
    canExecute: !0,
    selectedMode: "ai_vfx_and_ffmpeg",
    fidelity: "ai_vfx_proxy",
    diagnosticCode: null,
    reason: "Explicitly routed to Tier 3 AI VFX + FFmpeg compositing pipeline.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([
      "Tier 3 AI VFX + FFmpeg produces an AI-assisted proxy rather than an exact AE project render."
    ])
  }) : e.format === "aep" ? t.preferredMode === "remote_ae_node" && o ? Object.freeze({
    canExecute: !0,
    selectedMode: "remote_ae_node",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: "Binary .aep routed to preferred Tier 4 Remote AE Node.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  }) : Object.freeze(i ? {
    canExecute: !0,
    selectedMode: "local_aerender",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: `Binary .aep routed to local Adobe After Effects (${n.version ?? "ready"}).`,
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  } : o ? {
    canExecute: !0,
    selectedMode: "remote_ae_node",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: "Local After Effects is unavailable; binary .aep routed to Tier 4 Remote AE Node.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([
      "Local AE host not installed; using Tier 4 Remote AE Node for exact .aep render."
    ])
  } : {
    canExecute: !1,
    selectedMode: null,
    fidelity: null,
    diagnosticCode: "AEP_BINARY_REQUIRES_AE_HOST",
    reason: `Binary .aep project '${e.name}' cannot be rendered without a local Adobe After Effects installation or a configured Remote AE Render Node (host status: ${n.status}).`,
    missingPlugins: Object.freeze([]),
    remediationOptions: ti(),
    warnings: Object.freeze([
      `Local AE host status is '${n.status}' and no healthy Remote AE Node is configured.`
    ])
  }) : e.format === "ovs_native_template" || e.format === "lottie_json" ? Object.freeze({
    canExecute: !0,
    selectedMode: "native_motion_webgpu",
    fidelity: "native_motion_exact",
    diagnosticCode: null,
    reason: `Format '${e.format}' executes natively in Tier 2 WebGPU / Canvas2D motion engine without After Effects.`,
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  }) : t.preferredMode === "native_motion_webgpu" ? Object.freeze({
    canExecute: !0,
    selectedMode: "native_motion_webgpu",
    fidelity: "native_motion_mapped_fallback",
    diagnosticCode: "MOGRT_MAPPED_TO_NATIVE_FALLBACK",
    reason: "MOGRT template explicitly routed to Tier 2 Native Motion slot-mapped fallback.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([
      "MOGRT parameters mapped to Tier 2 Native Motion fallback; verify unmapped slots."
    ])
  }) : t.preferredMode === "remote_ae_node" && o ? Object.freeze({
    canExecute: !0,
    selectedMode: "remote_ae_node",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: "MOGRT template routed to preferred Tier 4 Remote AE Node.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  }) : i ? Object.freeze({
    canExecute: !0,
    selectedMode: "local_aerender",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: `MOGRT template routed to local Adobe After Effects (${n.version ?? "ready"}).`,
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  }) : t.hasNativeFallbackMapping !== !1 ? Object.freeze({
    canExecute: !0,
    selectedMode: "native_motion_webgpu",
    fidelity: "native_motion_mapped_fallback",
    diagnosticCode: "MOGRT_MAPPED_TO_NATIVE_FALLBACK",
    reason: `Local After Effects is '${n.status}'; MOGRT '${e.name}' mapped to Tier 2 Native Motion fallback.`,
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze(o ? [
      {
        tier: "remote_ae_node",
        action: "prefer_remote_ae_node",
        label: "Use Remote AE Node for Exact Render (Tier 4)",
        description: "Switch preferred execution mode to Remote AE Node for pixel-exact MOGRT rendering."
      }
    ] : []),
    warnings: Object.freeze([
      "Local AE host unavailable; MOGRT mapped to Tier 2 Native Motion fallback."
    ])
  }) : o ? Object.freeze({
    canExecute: !0,
    selectedMode: "remote_ae_node",
    fidelity: "exact_ae_render",
    diagnosticCode: null,
    reason: "Local AE unavailable and native MOGRT mapping disabled; routed to Tier 4 Remote AE Node.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([])
  }) : t.allowAiVfxFallback ? Object.freeze({
    canExecute: !0,
    selectedMode: "ai_vfx_and_ffmpeg",
    fidelity: "ai_vfx_proxy",
    diagnosticCode: null,
    reason: "Local AE, native mapping, and Remote AE unavailable; routed to Tier 3 AI VFX + FFmpeg.",
    missingPlugins: Object.freeze([]),
    remediationOptions: Object.freeze([]),
    warnings: Object.freeze([
      "Using Tier 3 AI VFX + FFmpeg proxy fallback."
    ])
  }) : Object.freeze({
    canExecute: !1,
    selectedMode: null,
    fidelity: null,
    diagnosticCode: "AEP_BINARY_REQUIRES_AE_HOST",
    reason: `MOGRT '${e.name}' could not be executed: local AE is '${n.status}', native fallback mapping is disabled, and no Remote AE Node is available.`,
    missingPlugins: Object.freeze([]),
    remediationOptions: ti(),
    warnings: Object.freeze([])
  });
}
const os = Object.freeze({
  cinematicExpoOut: Object.freeze([0.16, 1, 0.3, 1]),
  whipSnapInOut: Object.freeze([0.87, 0, 0.13, 1]),
  precisionQuartOut: Object.freeze([0.25, 1, 0.5, 1]),
  anamorphicDrift: Object.freeze([0.33, 0, 0.67, 1]),
  impactOvershoot: Object.freeze([0.34, 1.42, 0.64, 1])
});
function yn(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function rs(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * e + 6 * a * t * (n - e) + 3 * t * t * (1 - n);
}
function ss(t, e, n, a, i) {
  if (!Number.isFinite(i) || i <= 0) return 0;
  if (i >= 1) return 1;
  let o = 0, r = 1, s = i;
  for (let c = 0; c < 8; c++) {
    const l = yn(s, t, n) - i;
    if (Math.abs(l) < 1e-7)
      return yn(s, e, a);
    l < 0 ? o = s : r = s;
    const u = rs(s, t, n);
    if (Math.abs(u) < 1e-6) break;
    const m = s - l / u;
    if (m <= o || m >= r) break;
    s = m;
  }
  for (let c = 0; c < 24; c++) {
    s = 0.5 * (o + r);
    const l = yn(s, t, n) - i;
    if (Math.abs(l) < 1e-7) break;
    l < 0 ? o = s : r = s;
  }
  return yn(s, e, a);
}
function fn(t, e) {
  const [n, a, i, o] = os[t];
  return ss(n, a, i, o, e);
}
function fe(t) {
  return Object.freeze(t);
}
const cs = Object.freeze([
  Object.freeze({
    id: "ovs_tpl_kinetic_title",
    name: "Kinetic Title Reveal",
    format: "ovs_native_template",
    category: "typography",
    description: "High-impact animated commercial headline + accent reveal bar with transparent Straight-Alpha background.",
    requiredPlugins: [],
    width: 1920,
    height: 1080,
    fps: 24,
    durationSec: 4,
    params: Object.freeze([
      fe({
        id: "headline",
        name: "Headline Text",
        kind: "text",
        defaultValue: "BUILT FOR SPEED",
        required: !0
      }),
      fe({
        id: "subheadline",
        name: "Subheadline Text",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !1
      }),
      fe({
        id: "primaryColor",
        name: "Headline Color",
        kind: "color",
        defaultValue: "#F4F2EE",
        required: !1
      }),
      fe({
        id: "accentColor",
        name: "Accent Bar Color",
        kind: "color",
        defaultValue: "#CBD5E1",
        required: !1
      }),
      fe({
        id: "fontSize",
        name: "Headline Size (px)",
        kind: "number",
        defaultValue: 92,
        required: !1,
        min: 24,
        max: 240
      }),
      fe({
        id: "transparentBg",
        name: "Transparent Background",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  }),
  Object.freeze({
    id: "ovs_tpl_brand_lower_third",
    name: "Brand Lower Third",
    format: "ovs_native_template",
    category: "lower-third",
    description: "Broadcast-ready speaker lower-third card with animated brand accent rail and subtitle plate.",
    requiredPlugins: [],
    width: 1920,
    height: 1080,
    fps: 24,
    durationSec: 5,
    params: Object.freeze([
      fe({
        id: "speakerName",
        name: "Speaker Name",
        kind: "text",
        defaultValue: "ALEX CHEN",
        required: !0
      }),
      fe({
        id: "speakerRole",
        name: "Title / Role",
        kind: "text",
        defaultValue: "HEAD OF PRODUCT DESIGN",
        required: !1
      }),
      fe({
        id: "brandColor",
        name: "Brand Accent Color",
        kind: "color",
        defaultValue: "#D97706",
        required: !1
      }),
      fe({
        id: "textColor",
        name: "Text Color",
        kind: "color",
        defaultValue: "#F4F2EE",
        required: !1
      }),
      fe({
        id: "offsetX",
        name: "Horizontal Inset (px)",
        kind: "number",
        defaultValue: 96,
        required: !1,
        min: 0,
        max: 600
      }),
      fe({
        id: "showAccentRail",
        name: "Show Accent Rail",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  }),
  Object.freeze({
    id: "ovs_tpl_product_callout",
    name: "Product Feature Callout",
    format: "ovs_native_template",
    category: "callout",
    description: "Floating spec callout badge with animated target pulse dot and feature descriptor.",
    requiredPlugins: [],
    width: 1920,
    height: 1080,
    fps: 24,
    durationSec: 4,
    params: Object.freeze([
      fe({
        id: "featureTitle",
        name: "Feature Title",
        kind: "text",
        defaultValue: "ANODIZED TITANIUM SHELL",
        required: !0
      }),
      fe({
        id: "badgeLabel",
        name: "Badge Tag",
        kind: "text",
        defaultValue: "NEW",
        required: !1
      }),
      fe({
        id: "accentColor",
        name: "Callout Accent Color",
        kind: "color",
        defaultValue: "#CBD5E1",
        required: !1
      }),
      fe({
        id: "anchorX",
        name: "Target X (0-1)",
        kind: "number",
        defaultValue: 0.62,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      fe({
        id: "anchorY",
        name: "Target Y (0-1)",
        kind: "number",
        defaultValue: 0.42,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      fe({
        id: "showPulse",
        name: "Animate Target Pulse",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  }),
  Object.freeze({
    id: "ovs_tpl_kpi_badge",
    name: "Commercial KPI Badge",
    format: "ovs_native_template",
    category: "data-badge",
    description: "Animated metric pill with count-up numeric interpolation and high-contrast label.",
    requiredPlugins: [],
    width: 1920,
    height: 1080,
    fps: 24,
    durationSec: 4,
    params: Object.freeze([
      fe({
        id: "metricTarget",
        name: "Metric Value",
        kind: "number",
        defaultValue: 10,
        required: !0,
        min: 0,
        max: 1e6
      }),
      fe({
        id: "metricSuffix",
        name: "Metric Suffix",
        kind: "text",
        defaultValue: "x FASTER",
        required: !1
      }),
      fe({
        id: "metricLabel",
        name: "Metric Subtitle",
        kind: "text",
        defaultValue: "REAL-TIME WEBGPU RENDER",
        required: !1
      }),
      fe({
        id: "accentColor",
        name: "Badge Accent Color",
        kind: "color",
        defaultValue: "#D97706",
        required: !1
      }),
      fe({
        id: "animateCountUp",
        name: "Animate Count-Up",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  }),
  Object.freeze({
    id: "ovs_tpl_brand_wipe",
    name: "Branded Directional Wipe",
    format: "ovs_native_template",
    category: "transition",
    description: "Two-tone branded wipe transition sweep with Straight-Alpha edges for cut-to-cut bridging.",
    requiredPlugins: [],
    width: 1920,
    height: 1080,
    fps: 24,
    durationSec: 1.5,
    params: Object.freeze([
      fe({
        id: "primaryColor",
        name: "Primary Sweep Color",
        kind: "color",
        defaultValue: "#C81E1E",
        required: !0
      }),
      fe({
        id: "secondaryColor",
        name: "Secondary Sweep Color",
        kind: "color",
        defaultValue: "#141416",
        required: !1
      }),
      fe({
        id: "brandMarkText",
        name: "Center Sweep Label",
        kind: "text",
        defaultValue: "ORCA",
        required: !1
      }),
      fe({
        id: "stripeWidthRatio",
        name: "Lead Stripe Ratio",
        kind: "number",
        defaultValue: 0.18,
        required: !1,
        min: 0.05,
        max: 0.5
      }),
      fe({
        id: "reverseDirection",
        name: "Reverse Sweep Direction",
        kind: "boolean",
        defaultValue: !1,
        required: !1
      })
    ])
  }),
  Object.freeze({
    id: "ovs_tpl_logo_endcard",
    name: "Logo Lockup & CTA Endcard",
    format: "ovs_native_template",
    category: "endcard",
    description: "Commercial closing slate with logo media slot, brand wordmark, and call-to-action pill.",
    requiredPlugins: [],
    width: 1920,
    height: 1080,
    fps: 24,
    durationSec: 5,
    params: Object.freeze([
      fe({
        id: "brandName",
        name: "Brand Wordmark",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !0
      }),
      fe({
        id: "ctaText",
        name: "Call To Action",
        kind: "text",
        defaultValue: "START CREATING TODAY",
        required: !1
      }),
      fe({
        id: "primaryColor",
        name: "Primary Brand Color",
        kind: "color",
        defaultValue: "#CBD5E1",
        required: !1
      }),
      fe({
        id: "backgroundColor",
        name: "Slate Backdrop Color",
        kind: "color",
        defaultValue: "#141416",
        required: !1
      }),
      fe({
        id: "logoMediaUri",
        name: "Logo Asset URI",
        kind: "media",
        defaultValue: "ovs://media/brand-logo.png",
        required: !1
      }),
      fe({
        id: "solidBackdrop",
        name: "Opaque Endcard Backdrop",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  })
]);
function Ki(t) {
  return cs.find((e) => e.id === t);
}
function _e(t, e = { r: 255, g: 255, b: 255, a: 255 }) {
  const n = t.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(n)) {
    const a = Number.parseInt(n[0] + n[0], 16), i = Number.parseInt(n[1] + n[1], 16), o = Number.parseInt(n[2] + n[2], 16);
    return { r: a, g: i, b: o, a: 255 };
  }
  if (/^[0-9a-fA-F]{6}$/.test(n)) {
    const a = Number.parseInt(n.slice(0, 2), 16), i = Number.parseInt(n.slice(2, 4), 16), o = Number.parseInt(n.slice(4, 6), 16);
    return { r: a, g: i, b: o, a: 255 };
  }
  if (/^[0-9a-fA-F]{8}$/.test(n)) {
    const a = Number.parseInt(n.slice(0, 2), 16), i = Number.parseInt(n.slice(2, 4), 16), o = Number.parseInt(n.slice(4, 6), 16), r = Number.parseInt(n.slice(6, 8), 16);
    return { r: a, g: i, b: o, a: r };
  }
  return e;
}
function Ke(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function ls(t) {
  return fn("precisionQuartOut", Ke(t));
}
function ds(t) {
  return fn("whipSnapInOut", Ke(t));
}
function Wn(t, e, n, a) {
  const i = Ke(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, l = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + l * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function qi(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = Ke(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), l = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < l; u++)
          for (let m = r; m < c; m++)
            Wn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), l = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let d = l; d < m; d++)
          for (let f = c; f < u; f++) {
            const h = f + 0.5 - i.cx, p = d + 0.5 - i.cy;
            h * h + p * p <= s && Wn(a, (d * t + f) * 4, i.color, o);
          }
      } else if (i.kind === "text") {
        const r = i.text;
        if (r.length === 0) continue;
        const s = Math.max(2, Math.round(i.fontSize * 0.55)), c = Math.max(3, Math.round(i.fontSize * 0.8)), l = r.length * s;
        let u = i.x;
        i.align === "center" ? u = i.x - l / 2 : i.align === "right" && (u = i.x - l);
        for (let m = 0; m < r.length; m++) {
          const d = r.charCodeAt(m);
          if (d === 32) continue;
          const f = Math.max(0, Math.floor(u + m * s)), h = Math.min(t, Math.ceil(u + m * s + Math.max(1, s - 1))), p = d % 3, b = Math.max(0, Math.floor(i.y - c + p)), _ = Math.min(e, Math.ceil(i.y));
          for (let w = b; w < _; w++)
            for (let g = f; g < h; g++)
              (g - f + (w - b) + d) % 5 !== 0 && Wn(a, (w * t + g) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function us(t, e) {
  const n = {};
  for (const a of t.params) {
    const i = e?.[a.id];
    if (i !== void 0)
      if (a.kind === "number" && typeof i == "number" && Number.isFinite(i)) {
        const o = a.min !== void 0 ? Math.max(a.min, i) : i;
        n[a.id] = a.max !== void 0 ? Math.min(a.max, o) : o;
      } else a.kind === "boolean" && typeof i == "boolean" || (a.kind === "text" || a.kind === "color" || a.kind === "media") && typeof i == "string" ? n[a.id] = i : n[a.id] = a.defaultValue;
    else
      n[a.id] = a.defaultValue;
  }
  return n;
}
function ms(t) {
  const e = Ki(t.templateId);
  if (!e)
    throw new ht(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), a = Math.max(16, Math.round(t.height ?? e.height)), i = t.fps ?? e.fps, o = t.durationSec ?? e.durationSec, r = Math.max(1, Math.round(i * o)), s = Math.max(0, Math.min(r - 1, Math.floor(t.frameIndex))), c = s / i, l = r > 1 ? s / (r - 1) : 1, u = ls(Math.min(1, l / 0.25)), m = us(e, t.params), d = n / 1920, f = a / 1080, h = [], p = { r: 244, g: 242, b: 238, a: 72 }, b = { r: 244, g: 242, b: 238, a: 255 }, _ = { r: 20, g: 20, b: 22, a: 255 }, w = { r: 20, g: 20, b: 22, a: 64 };
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const k = String(m.headline ?? ""), T = String(m.subheadline ?? ""), D = _e(String(m.primaryColor ?? "#F4F2EE"), b), I = _e(String(m.accentColor ?? "#CBD5E1"), { r: 203, g: 213, b: 225, a: 255 }), A = Number(m.fontSize ?? 92) * f;
      !!(m.transparentBg ?? !0) || h.push({
        kind: "rect",
        id: "bg",
        x: 0,
        y: 0,
        width: n,
        height: a,
        color: _,
        opacity: 1
      });
      const R = Math.round(n * 0.38 * u);
      h.push({
        kind: "rect",
        id: "accent_bar",
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.32),
        width: R,
        height: Math.max(1, Math.round(2 * f)),
        color: I,
        opacity: u * 0.85
      }), h.push({
        kind: "text",
        id: "headline",
        text: k,
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.28 + (1 - u) * 28 * f),
        fontSize: A,
        color: D,
        opacity: u,
        align: "left"
      }), T.length > 0 && h.push({
        kind: "text",
        id: "subheadline",
        text: T,
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.37),
        fontSize: Math.max(8, A * 0.34),
        color: I,
        opacity: fn("cinematicExpoOut", Math.max(0, (l - 0.1) / 0.25)),
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const k = String(m.speakerName ?? ""), T = String(m.speakerRole ?? ""), D = _e(String(m.brandColor ?? "#D97706"), { r: 217, g: 119, b: 6, a: 255 }), I = _e(String(m.textColor ?? "#F4F2EE"), b), A = Number(m.offsetX ?? 96) * d, S = !!(m.showAccentRail ?? !0), R = Math.round(n * 0.36 * u), L = Math.max(12, Math.round(a * 0.12)), M = Math.round(a * 0.64);
      h.push({
        kind: "rect",
        id: "plate",
        x: A,
        y: M,
        width: R,
        height: L,
        color: w,
        opacity: u * 0.4
      }), S && h.push({
        kind: "rect",
        id: "rail",
        x: A,
        y: M,
        width: Math.max(1, Math.round(2 * d)),
        height: L,
        color: D,
        opacity: u
      }), h.push({
        kind: "rect",
        id: "hairline_divider",
        x: A,
        y: M,
        width: R,
        height: 1,
        color: p,
        opacity: u
      }), h.push({
        kind: "text",
        id: "speaker_name",
        text: k,
        x: A + Math.round(20 * d),
        y: M + Math.round(L * 0.46),
        fontSize: Math.max(8, 40 * f),
        color: I,
        opacity: u,
        align: "left"
      }), h.push({
        kind: "text",
        id: "speaker_role",
        text: T,
        x: A + Math.round(20 * d),
        y: M + Math.round(L * 0.82),
        fontSize: Math.max(6, 22 * f),
        color: D,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const k = String(m.featureTitle ?? ""), T = String(m.badgeLabel ?? ""), D = _e(String(m.accentColor ?? "#CBD5E1"), { r: 203, g: 213, b: 225, a: 255 }), I = Math.round(Number(m.anchorX ?? 0.62) * n), A = Math.round(Number(m.anchorY ?? 0.42) * a);
      !!(m.showPulse ?? !0) && h.push({
        kind: "circle",
        id: "pulse_ring",
        cx: I,
        cy: A,
        radius: Math.max(3, 14 * f * u),
        color: p,
        opacity: 0.4 * u
      }), h.push({
        kind: "circle",
        id: "target_dot",
        cx: I,
        cy: A,
        radius: Math.max(2, 6 * f),
        color: D,
        opacity: u
      });
      const R = Math.min(n - Math.round(n * 0.3), I + Math.round(28 * d)), L = Math.max(8, A - Math.round(40 * f)), M = Math.max(20, Math.round(n * 0.28 * u));
      h.push({
        kind: "rect",
        id: "callout_vignette",
        x: R,
        y: L,
        width: M,
        height: Math.max(12, Math.round(80 * f)),
        color: w,
        opacity: u * 0.38
      }), h.push({
        kind: "rect",
        id: "callout_hairline",
        x: R,
        y: L,
        width: M,
        height: 1,
        color: p,
        opacity: u
      }), h.push({
        kind: "text",
        id: "callout_badge",
        text: T,
        x: R + Math.round(12 * d),
        y: L + Math.round(28 * f),
        fontSize: Math.max(6, 18 * f),
        color: D,
        opacity: u,
        align: "left"
      }), h.push({
        kind: "text",
        id: "callout_title",
        text: k,
        x: R + Math.round(12 * d),
        y: L + Math.round(62 * f),
        fontSize: Math.max(7, 25 * f),
        color: b,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_kpi_badge": {
      const k = Number(m.metricTarget ?? 10), T = String(m.metricSuffix ?? ""), D = String(m.metricLabel ?? ""), I = _e(String(m.accentColor ?? "#D97706"), { r: 217, g: 119, b: 6, a: 255 }), S = !!(m.animateCountUp ?? !0) ? Math.round(k * u) : k, R = Math.round(n * 0.3), L = Math.round(a * 0.2), M = Math.round(n * 0.56), v = Math.round(a * 0.14);
      h.push({
        kind: "rect",
        id: "kpi_vignette",
        x: M,
        y: v,
        width: R,
        height: L,
        color: w,
        opacity: u * 0.38
      }), h.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: M,
        y: v,
        width: Math.round(R * u),
        height: 1,
        color: p,
        opacity: 1
      }), h.push({
        kind: "text",
        id: "kpi_value",
        text: `${S}${T}`,
        x: M + Math.round(12 * d),
        y: v + Math.round(L * 0.54),
        fontSize: Math.max(10, 62 * f),
        color: I,
        opacity: u,
        align: "left"
      }), h.push({
        kind: "text",
        id: "kpi_label",
        text: D,
        x: M + Math.round(12 * d),
        y: v + Math.round(L * 0.84),
        fontSize: Math.max(6, 22 * f),
        color: b,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const k = _e(String(m.primaryColor ?? "#C81E1E"), { r: 200, g: 30, b: 30, a: 255 }), T = _e(String(m.secondaryColor ?? "#141416"), _), D = String(m.brandMarkText ?? "ORCA"), I = Number(m.stripeWidthRatio ?? 0.18), A = !!(m.reverseDirection ?? !1), S = ds(l), R = n * (1 + I), L = A ? n - S * R : S * R - n * I, M = Math.max(4, Math.round(n * I));
      h.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(L - (A ? -M : n * 0.45)),
        y: 0,
        width: Math.round(n * 0.45),
        height: a,
        color: T,
        opacity: 0.96
      }), h.push({
        kind: "rect",
        id: "wipe_primary",
        x: Math.round(L),
        y: 0,
        width: M,
        height: a,
        color: k,
        opacity: 1
      }), D.length > 0 && l >= 0.25 && l <= 0.75 && h.push({
        kind: "text",
        id: "wipe_label",
        text: D,
        x: n / 2,
        y: a * 0.54,
        fontSize: Math.max(10, 72 * f),
        color: b,
        opacity: 1 - Math.abs(l - 0.5) * 4,
        align: "center"
      });
      break;
    }
    case "ovs_tpl_logo_endcard": {
      const k = String(m.brandName ?? ""), T = String(m.ctaText ?? ""), D = _e(String(m.primaryColor ?? "#CBD5E1"), { r: 203, g: 213, b: 225, a: 255 }), I = _e(String(m.backgroundColor ?? "#141416"), _);
      !!(m.solidBackdrop ?? !0) && h.push({
        kind: "rect",
        id: "endcard_bg",
        x: 0,
        y: 0,
        width: n,
        height: a,
        color: I,
        opacity: 1
      }), h.push({
        kind: "rect",
        id: "endcard_hairline",
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.42),
        width: Math.round(n * 0.36 * u),
        height: 1,
        color: p,
        opacity: u
      }), h.push({
        kind: "text",
        id: "brand_wordmark",
        text: k,
        x: Math.round(n * 0.08),
        y: a * 0.54,
        fontSize: Math.max(10, 64 * f),
        color: b,
        opacity: u,
        align: "left"
      }), h.push({
        kind: "text",
        id: "cta_text",
        text: T,
        x: Math.round(n * 0.08),
        y: Math.round(a * 0.65),
        fontSize: Math.max(6, 26 * f),
        color: D,
        opacity: u,
        align: "left"
      });
      break;
    }
  }
  const g = qi(n, a, h);
  return Object.freeze({
    templateId: e.id,
    frameIndex: s,
    totalFrames: r,
    timeSec: c,
    progress: l,
    width: n,
    height: a,
    alphaMode: "straight",
    rgba: g,
    drawOps: Object.freeze(h),
    resolvedParams: Object.freeze(m)
  });
}
function ud(t, e) {
  t.clearRect(0, 0, e.width, e.height);
  for (const n of e.drawOps) {
    if (t.save(), t.globalAlpha = Ke(n.opacity), t.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(n.color.a / 255).toFixed(3)})`, n.kind === "rect")
      t.fillRect(n.x, n.y, n.width, n.height);
    else if (n.kind === "circle")
      t.beginPath(), t.arc(n.cx, n.cy, n.radius, 0, Math.PI * 2), t.fill();
    else if (n.kind === "text")
      if (t.font = `600 ${Math.round(n.fontSize)}px Inter, sans-serif`, t.textAlign = n.align ?? "left", n.bounds) {
        const { x: a, y: i, width: o, height: r } = n.bounds;
        t.beginPath(), t.rect?.(a, i, o, r), t.clip?.(), o > 0 && t.fillText(n.text, n.x, n.y, o);
      } else t.fillText(n.text, n.x, n.y);
    t.restore();
  }
}
function Se(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) ? t : null;
}
function Rn(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((o) => Number(o));
  return e.some((o) => !Number.isFinite(o)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((o) => Math.round(Ke(o) * 255)) : e.map((o) => Math.max(0, Math.min(255, Math.round(o))))).map((o) => o.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function On(t) {
  const e = Se(t);
  if (!e) return;
  const n = Array.isArray(e.x) ? Number(e.x[0]) : Number(e.x), a = Array.isArray(e.y) ? Number(e.y[0]) : Number(e.y);
  if (!(!Number.isFinite(n) || !Number.isFinite(a)))
    return { x: Ke(n), y: a };
}
function ni(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function Yi(t, e, n) {
  const a = Ke(t);
  if (!e || !n) return a;
  const i = Ke(e.x), o = e.y, r = Ke(n.x), s = n.y;
  if (Math.abs(i - o) < 1e-6 && Math.abs(r - s) < 1e-6)
    return a;
  let c = 0, l = 1;
  for (let u = 0; u < 16; u++) {
    const m = (c + l) * 0.5;
    ni(m, i, r) < a ? c = m : l = m;
  }
  return ni((c + l) * 0.5, o, s);
}
function ma(t, e) {
  const n = Se(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const o = n.k.map((r) => Se(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const s = Array.isArray(r.s) ? Number(r.s[0]) : Number(r.s ?? e), c = r.e !== void 0 ? Array.isArray(r.e) ? Number(r.e[0]) : Number(r.e) : void 0, l = On(r.o), u = On(r.i), m = r.h === 1 || r.h === !0;
      return {
        t: Number(r.t),
        s: Number.isFinite(s) ? s : e,
        ...c !== void 0 && Number.isFinite(c) ? { e: c } : {},
        ...m ? { h: !0 } : {},
        ...l ? { o: l } : {},
        ...u ? { i: u } : {}
      };
    }).sort((r, s) => r.t - s.t);
    return {
      animated: o.length > 0,
      staticValue: o[0]?.s ?? e,
      keyframes: o
    };
  }
  const i = Array.isArray(n.k) ? Number(n.k[0]) : Number(n.k ?? e);
  return {
    animated: !1,
    staticValue: Number.isFinite(i) ? i : e,
    keyframes: []
  };
}
function En(t, e) {
  const n = Se(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const i = n.k.map((o) => Se(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const r = Array.isArray(o.s) ? o.s : e, s = Array.isArray(o.e) ? o.e : void 0, c = Number(r[0] ?? e[0]), l = Number(r[1] ?? e[1]), u = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(l) ? l : e[1]
      ];
      let m;
      if (s) {
        const p = Number(s[0] ?? u[0]), b = Number(s[1] ?? u[1]);
        m = [Number.isFinite(p) ? p : u[0], Number.isFinite(b) ? b : u[1]];
      }
      const d = On(o.o), f = On(o.i), h = o.h === 1 || o.h === !0;
      return {
        t: Number(o.t),
        s: u,
        ...m ? { e: m } : {},
        ...h ? { h: !0 } : {},
        ...d ? { o: d } : {},
        ...f ? { i: f } : {}
      };
    }).sort((o, r) => o.t - r.t);
    return {
      animated: i.length > 0,
      staticValue: i[0]?.s ?? e,
      keyframes: i
    };
  }
  if (Array.isArray(n.k)) {
    const i = Number(n.k[0] ?? e[0]), o = Number(n.k[1] ?? e[1]);
    return {
      animated: !1,
      staticValue: [
        Number.isFinite(i) ? i : e[0],
        Number.isFinite(o) ? o : e[1]
      ],
      keyframes: []
    };
  }
  return { animated: !1, staticValue: e, keyframes: [] };
}
function zt(t, e) {
  return En(t, e).staticValue;
}
function Mn(t, e) {
  return ma(t, e).staticValue;
}
function Zi(t, e = "Group") {
  if (!Array.isArray(t)) return [];
  const n = [], a = [];
  let i, o = 1, r, s = 0, c = 1, l = [0, 0], u = [100, 100];
  for (const m of t) {
    const d = Se(m);
    if (!d) continue;
    const f = d.ty, h = typeof d.nm == "string" && d.nm.length > 0 ? d.nm : e;
    if (f === "gr" && Array.isArray(d.it))
      n.push(...Zi(d.it, h));
    else if (f === "rc")
      a.push({
        kind: "rect",
        name: h,
        position: zt(d.p, [0, 0]),
        size: zt(d.s, [120, 80]),
        roundness: Mn(d.r, 0)
      });
    else if (f === "el")
      a.push({
        kind: "ellipse",
        name: h,
        position: zt(d.p, [0, 0]),
        size: zt(d.s, [100, 100])
      });
    else if (f === "sh") {
      const p = Se(d.ks), b = Se(p?.k), _ = Array.isArray(b?.v) ? b.v : [], w = [];
      for (const g of _)
        if (Array.isArray(g) && g.length >= 2) {
          const k = Number(g[0]), T = Number(g[1]);
          Number.isFinite(k) && Number.isFinite(T) && w.push([k, T]);
        }
      w.length >= 2 && a.push({
        kind: "path",
        name: h,
        vertices: w,
        closed: !!(b?.c ?? !0)
      });
    } else if (f === "fl") {
      const p = Se(d.c);
      if (p && Array.isArray(p.k)) {
        const b = Rn(p.k);
        b && (i = b);
      }
      o = Ke(Mn(d.o, 100) / 100);
    } else if (f === "st") {
      const p = Se(d.c);
      if (p && Array.isArray(p.k)) {
        const b = Rn(p.k);
        b && (r = b);
      }
      s = Math.max(1, Mn(d.w, 2)), c = Ke(Mn(d.o, 100) / 100);
    } else f === "tr" && (l = zt(d.p, [0, 0]), u = zt(d.s, [100, 100]));
  }
  return (a.length > 0 || i || r) && n.push(
    Object.freeze({
      name: e,
      items: Object.freeze(a),
      ...i ? { fillHex: i } : {},
      fillOpacity: o,
      ...r ? { strokeHex: r } : {},
      strokeWidth: s,
      strokeOpacity: c,
      offset: l,
      scale: u
    })
  ), n;
}
function Ji(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = Se(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const a = Se(n.c);
          if (a && Array.isArray(a.k)) {
            const i = Rn(a.k);
            if (i) return i;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const a = Ji(n.it);
          if (a) return a;
        }
      }
    }
}
function fs(t) {
  let e;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch (m) {
      throw new ht(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${m instanceof Error ? m.message : String(m)}`,
        { cause: m }
      );
    }
  else
    e = t;
  const n = Se(e);
  if (!n)
    throw new ht(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const a = Number(n.w), i = Number(n.h), o = Number(n.fr), r = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(a) || a <= 0 || !Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o <= 0 || !Number.isFinite(s) || s <= r)
    throw new ht(
      "LOTTIE_PARSE_ERROR",
      "Lottie document requires valid positive w, h, fr, and op > ip",
      {
        details: {
          w: Number.isFinite(a) ? a : null,
          h: Number.isFinite(i) ? i : null,
          fr: Number.isFinite(o) ? o : null
        }
      }
    );
  if (!Array.isArray(n.layers))
    throw new ht(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], l = [], u = [];
  for (let m = 0; m < n.layers.length; m++) {
    const d = Se(n.layers[m]);
    if (!d) continue;
    const f = typeof d.ind == "number" ? d.ind : m + 1, h = typeof d.nm == "string" && d.nm.trim().length > 0 ? d.nm : `Layer ${f}`, p = d.ty, b = p === 1 ? "solid" : p === 3 ? "null" : p === 4 ? "shape" : p === 5 ? "text" : "other", _ = Se(d.ks) ?? {}, w = ma(_.o, 100), g = En(_.p, [a / 2, i / 2]), k = En(_.s, [100, 100]), T = ma(_.r, 0), D = En(_.a, [0, 0]);
    let I, A, S, R, L, M;
    if (b === "solid")
      typeof d.sc == "string" && (S = d.sc, u.push(h)), R = typeof d.sw == "number" ? d.sw : a, L = typeof d.sh == "number" ? d.sh : i;
    else if (b === "shape")
      M = Zi(d.shapes, h), S = Ji(d.shapes), S && u.push(h);
    else if (b === "text") {
      const v = Se(d.t), P = Se(v?.d), $ = Array.isArray(P?.k) ? P.k : [], x = Se($[0]), E = Se(x?.s);
      E && (typeof E.t == "string" && (I = E.t, l.push(h)), typeof E.s == "number" && E.s > 0 && (A = E.s), S = Rn(E.fc) ?? "#FFFFFF", u.push(h));
    }
    c.push(
      Object.freeze({
        ind: f,
        name: h,
        kind: b,
        inPoint: typeof d.ip == "number" ? d.ip : r,
        outPoint: typeof d.op == "number" ? d.op : s,
        opacity: w,
        position: g,
        scale: k,
        rotation: T,
        anchor: D,
        ...M && M.length > 0 ? { shapeGroups: M } : {},
        ...I !== void 0 ? { text: I } : {},
        ...A !== void 0 ? { fontSize: A } : {},
        ...S !== void 0 ? { colorHex: S } : {},
        ...R !== void 0 ? { solidWidth: R } : {},
        ...L !== void 0 ? { solidHeight: L } : {}
      })
    );
  }
  return Object.freeze({
    version: typeof n.v == "string" ? n.v : "5.9.0",
    name: typeof n.nm == "string" && n.nm.length > 0 ? n.nm : "Lottie Comp",
    frameRate: o,
    inPoint: r,
    outPoint: s,
    width: a,
    height: i,
    layers: Object.freeze(c),
    editableTextLayers: Object.freeze([...new Set(l)]),
    editableColorLayers: Object.freeze([...new Set(u)])
  });
}
function ai(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, l = Yi(c, o.o, o.i), u = o.e ?? r.s;
      return o.s + (u - o.s) * l;
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function Xn(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, l = Yi(c, o.o, o.i), u = o.e ?? r.s;
      return [
        o.s[0] + (u[0] - o.s[0]) * l,
        o.s[1] + (u[1] - o.s[1]) * l
      ];
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function Vt(t, e, n, a, i, o, r, s, c) {
  const l = (t - i) * r, u = (e - o) * s, m = Math.cos(c), d = Math.sin(c);
  return [n + l * m - u * d, a + l * d + u * m];
}
function hs(t, e, n = {}) {
  const a = Math.max(16, Math.round(n.width ?? t.width)), i = Math.max(16, Math.round(n.height ?? t.height)), o = a / t.width, r = i / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], l = [];
  for (let m = t.layers.length - 1; m >= 0; m--) {
    const d = t.layers[m], f = s >= d.inPoint && s < d.outPoint, h = Ke(ai(d.opacity, s) / 100), p = Xn(d.position, s), b = Xn(d.scale, s), _ = ai(d.rotation, s), w = Xn(d.anchor, s), g = n.textOverrides?.[d.name], k = n.colorOverrides?.[d.name], T = g ?? d.text, D = _e(k ?? d.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: d.name,
        kind: d.kind,
        visible: f,
        opacity: h,
        position: p,
        scale: b,
        rotationDeg: _,
        anchor: w,
        ...T !== void 0 ? { text: T } : {},
        color: D
      })
    ), !f || h <= 0) continue;
    const I = p[0] * o, A = p[1] * r, S = w[0] * o, R = w[1] * r, L = Math.max(0.05, b[0] / 100), M = Math.max(0.05, b[1] / 100), v = _ * Math.PI / 180;
    if (d.kind === "solid") {
      const P = (d.solidWidth ?? t.width) * o * L, $ = (d.solidHeight ?? t.height) * r * M, [x, E] = Vt(0, 0, I, A, S, R, L, M, v);
      l.push({
        kind: "rect",
        id: `lottie_${d.ind}`,
        x: x - P / 2,
        y: E - $ / 2,
        width: P,
        height: $,
        color: D,
        opacity: h
      });
    } else if (d.kind === "shape")
      if (d.shapeGroups && d.shapeGroups.length > 0) {
        let P = 0;
        for (const $ of d.shapeGroups) {
          const x = $.offset[0] * o, E = $.offset[1] * r, y = L * Math.max(0.05, $.scale[0] / 100), C = M * Math.max(0.05, $.scale[1] / 100), N = k ? D : _e($.fillHex ?? $.strokeHex ?? d.colorHex ?? "#FFFFFF"), F = h * ($.fillHex ? $.fillOpacity : $.strokeOpacity);
          for (const O of $.items)
            if (P += 1, O.kind === "rect") {
              const [B, W] = Vt(
                x + O.position[0] * o,
                E + O.position[1] * r,
                I,
                A,
                S,
                R,
                y,
                C,
                v
              ), Y = Math.max(2, O.size[0] * o * y), q = Math.max(2, O.size[1] * r * C);
              l.push({
                kind: "rect",
                id: `lottie_${d.ind}_rc_${P}`,
                x: B - Y / 2,
                y: W - q / 2,
                width: Y,
                height: q,
                color: N,
                opacity: F,
                cornerRadius: O.roundness * Math.min(o, r)
              });
            } else if (O.kind === "ellipse") {
              const [B, W] = Vt(
                x + O.position[0] * o,
                E + O.position[1] * r,
                I,
                A,
                S,
                R,
                y,
                C,
                v
              ), Y = Math.max(
                2,
                (O.size[0] * o * y + O.size[1] * r * C) / 4
              );
              l.push({
                kind: "circle",
                id: `lottie_${d.ind}_el_${P}`,
                cx: B,
                cy: W,
                radius: Y,
                color: N,
                opacity: F
              });
            } else if (O.kind === "path" && O.vertices.length >= 2) {
              let B = 1 / 0, W = 1 / 0, Y = -1 / 0, q = -1 / 0;
              for (const [ge, le] of O.vertices) {
                const [pe, se] = Vt(
                  x + ge * o,
                  E + le * r,
                  I,
                  A,
                  S,
                  R,
                  y,
                  C,
                  v
                );
                B = Math.min(B, pe), W = Math.min(W, se), Y = Math.max(Y, pe), q = Math.max(q, se);
              }
              l.push({
                kind: "rect",
                id: `lottie_${d.ind}_sh_${P}`,
                x: B,
                y: W,
                width: Math.max(2, Y - B),
                height: Math.max(2, q - W),
                color: N,
                opacity: F
              });
            }
        }
      } else {
        const P = Math.max(8, t.width * 0.25 * o * L), $ = Math.max(8, t.height * 0.12 * r * M), [x, E] = Vt(0, 0, I, A, S, R, L, M, v);
        l.push({
          kind: "rect",
          id: `lottie_${d.ind}`,
          x: x - P / 2,
          y: E - $ / 2,
          width: P,
          height: $,
          color: D,
          opacity: h
        });
      }
    else if (d.kind === "text" && T !== void 0) {
      const [P, $] = Vt(0, 0, I, A, S, R, L, M, v);
      l.push({
        kind: "text",
        id: `lottie_${d.ind}`,
        text: T,
        x: P,
        y: $,
        fontSize: Math.max(8, (d.fontSize ?? 48) * r * M),
        color: D,
        opacity: h,
        align: "center"
      });
    }
  }
  const u = qi(a, i, l);
  return Object.freeze({
    name: t.name,
    frameIndex: s,
    timeSec: (s - t.inPoint) / t.frameRate,
    width: a,
    height: i,
    alphaMode: "straight",
    layers: Object.freeze(c),
    drawOps: Object.freeze(l),
    rgba: u
  });
}
const ps = [
  "kinetic_title",
  "glass_lower_third",
  "product_callout_pin",
  "kpi_counter_bar",
  "social_hook_badge",
  "geometric_wipe_card",
  "bold_cta_endcard",
  "beat_caption_highlight"
], gs = Oe(
  ps
), Kn = U().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex string like #38BDF8"), Qi = me({
  title: U().trim().min(1).max(120).default("BUILT FOR CREATORS"),
  subtitle: U().trim().max(160).default("ORCA VIDEO STUDIO"),
  accentColor: Kn.default("#38BDF8"),
  textColor: Kn.default("#F8FAFC"),
  backdropColor: Kn.default("#0F172A"),
  kpiValue: X().finite().min(0).max(1e6).default(98),
  kpiSuffix: U().trim().max(24).default("%"),
  progress: X().finite().min(0).max(1).default(0.86),
  badgeLabel: U().trim().max(40).default("NEW"),
  ctaText: U().trim().max(64).default("立即体验"),
  anchorX: X().finite().min(0.08).max(0.92).default(0.58),
  anchorY: X().finite().min(0.12).max(0.88).default(0.42),
  captionWords: ue(U().trim().min(1).max(32)).min(1).max(12).default(["AI", "一键", "电影级", "商业成片"]),
  durationSec: X().finite().min(0.5).max(30).default(3),
  transparentBg: Ie().default(!0)
}).strict();
function Mt(t) {
  return Object.freeze(Qi.parse(t));
}
const $a = Object.freeze([
  Object.freeze({
    id: "kinetic_title",
    nameZh: "动态排版主标题",
    nameEn: "Kinetic Typography Hero Title",
    category: "typography",
    descriptionZh: "商业级动态入场主标题 + 品牌流光强调条（Straight-Alpha）",
    descriptionEn: "High-impact kinetic hero headline with animated accent rail.",
    defaultParams: Mt({
      title: "全新世代影像引擎",
      subtitle: "ORCA VIDEO STUDIO · 4K 实时渲染",
      accentColor: "#38BDF8",
      textColor: "#F8FAFC",
      durationSec: 3
    })
  }),
  Object.freeze({
    id: "glass_lower_third",
    nameZh: "磨砂玻璃人名条",
    nameEn: "Glassmorphism Lower-Third Speaker Card",
    category: "lower-third",
    descriptionZh: "半透明玻璃态主讲人信息卡 + 左侧品牌指示竖条",
    descriptionEn: "Glassmorphism lower-third speaker card with animated accent rail.",
    defaultParams: Mt({
      title: "林夕 · 创意总监",
      subtitle: "BRAND FILM & COMMERCIAL DIRECTION",
      accentColor: "#A78BFA",
      textColor: "#EEF2FF",
      backdropColor: "#111827",
      durationSec: 4
    })
  }),
  Object.freeze({
    id: "product_callout_pin",
    nameZh: "商品卖点标尺指示",
    nameEn: "Product Callout Pin + Leader Line",
    category: "callout",
    descriptionZh: "带脉冲锚点与折线引出的商业商品特写卖点标注",
    descriptionEn: "Product callout pin with pulse ring, leader line, and spec card.",
    defaultParams: Mt({
      title: "航空级钛合金机身",
      subtitle: "CNC 一体精雕 · 仅重 168g",
      badgeLabel: "亮点",
      accentColor: "#34D399",
      anchorX: 0.42,
      anchorY: 0.48,
      durationSec: 3.5
    })
  }),
  Object.freeze({
    id: "kpi_counter_bar",
    nameZh: "动态 KPI 计数进度条",
    nameEn: "Animated KPI Counter & Progress Bar",
    category: "data-kpi",
    descriptionZh: "实时数字滚动计数 + 品牌能量进度条数据动效卡",
    descriptionEn: "Animated count-up KPI readout paired with smooth progress bar.",
    defaultParams: Mt({
      title: "转化率提升",
      subtitle: "本地零成本实时渲染",
      kpiValue: 320,
      kpiSuffix: "%",
      progress: 0.88,
      accentColor: "#FBBF24",
      durationSec: 3
    })
  }),
  Object.freeze({
    id: "social_hook_badge",
    nameZh: "爆款开头钩子胶囊",
    nameEn: "Social Hook Pill Badge",
    category: "social-hook",
    descriptionZh: "短视频黄金 3 秒顶部弹入式胶囊标签徽章",
    descriptionEn: "High-retention top pill hook badge for social short-form openers.",
    defaultParams: Mt({
      title: "3 秒抓住观众注意力",
      subtitle: "热门爆款模板",
      badgeLabel: "HOT",
      accentColor: "#FB7185",
      durationSec: 2.5
    })
  }),
  Object.freeze({
    id: "geometric_wipe_card",
    nameZh: "几何品牌遮罩切场卡",
    nameEn: "Geometric Brand Wipe Card",
    category: "wipe-card",
    descriptionZh: "双层几何色块扫掠过场卡片，无缝衔接章节转场",
    descriptionEn: "Two-layer geometric brand sweep card for bold chapter transitions.",
    defaultParams: Mt({
      title: "CHAPTER 02",
      subtitle: "核心功能展示",
      accentColor: "#22D3EE",
      backdropColor: "#0F172A",
      durationSec: 2
    })
  }),
  Object.freeze({
    id: "bold_cta_endcard",
    nameZh: "强转化品牌落版尾卡",
    nameEn: "Bold CTA Endcard",
    category: "endcard",
    descriptionZh: "品牌标志 + 行动号召按钮落版收尾画面",
    descriptionEn: "Bold brand closing slate with animated emblem and CTA button.",
    defaultParams: Mt({
      title: "ORCA VIDEO STUDIO",
      subtitle: "开启高效商业视频创作",
      ctaText: "立即免费体验",
      accentColor: "#38BDF8",
      backdropColor: "#090D16",
      transparentBg: !1,
      durationSec: 4
    })
  }),
  Object.freeze({
    id: "beat_caption_highlight",
    nameZh: "卡点逐词高亮字幕",
    nameEn: "Beat-Synced Word-by-Word Caption Highlight",
    category: "caption",
    descriptionZh: "随时间轴节奏逐词高亮放大的短视频口播花字",
    descriptionEn: "Beat-synced kinetic word-by-word highlighted caption strip.",
    defaultParams: Mt({
      title: "逐词高亮花字",
      captionWords: ["AI", "一键", "电影级", "商业成片"],
      accentColor: "#F59E0B",
      textColor: "#FFFFFF",
      durationSec: 2.4
    })
  })
]), bs = new Map($a.map((t) => [t.id, t]));
function md() {
  return $a;
}
function vs(t) {
  return bs.get(t) ?? $a[0];
}
function wt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function qn(t, e, n, a) {
  const i = wt(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, l = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + l * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function ys(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = wt(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), l = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < l; u++)
          for (let m = r; m < c; m++)
            qn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), l = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let d = l; d < m; d++)
          for (let f = c; f < u; f++) {
            const h = f + 0.5 - i.cx, p = d + 0.5 - i.cy;
            h * h + p * p <= s && qn(a, (d * t + f) * 4, i.color, o);
          }
      } else if (i.kind === "text") {
        const r = i.text;
        if (r.length === 0) continue;
        const s = Math.max(2, Math.round(i.fontSize * 0.54)), c = Math.max(3, Math.round(i.fontSize * 0.78)), l = r.length * s;
        let u = i.x;
        i.align === "center" ? u = i.x - l / 2 : i.align === "right" && (u = i.x - l);
        for (let m = 0; m < r.length; m++) {
          const d = r.charCodeAt(m);
          if (d === 32) continue;
          const f = Math.max(0, Math.floor(u + m * s)), h = Math.min(
            i.bounds ? Math.min(t, i.bounds.x + i.bounds.width) : t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), p = d % 3, b = Math.max(0, Math.floor(i.y - c + p)), _ = Math.min(e, Math.ceil(i.y));
          for (let w = b; w < _; w++)
            for (let g = f; g < h; g++)
              (g - f + (w - b) + d) % 5 !== 0 && qn(a, (w * t + g) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function Ms(t) {
  const e = gs.parse(t.templateId), n = vs(e), a = Qi.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = Math.max(32, Math.round(t.width ?? 480)), o = Math.max(32, Math.round(t.height ?? 270)), r = Math.max(500, Math.round(a.durationSec * 1e3)), s = Math.min(800, Math.round(r * 0.35)), c = Math.min(220, Math.round(r * 0.1)), l = Math.max(s, r - Math.min(350, Math.round(r * 0.15))), u = {
    intro: 0,
    subIntro: 0,
    slideOffset: 1,
    barProgress: 0,
    kpiCurrent: 0,
    pulseScale: 1,
    wipeSweep: 0,
    wordCursor: 0,
    outroOpacity: 1
  }, m = Zo({ autoplay: !1 });
  m.add(
    u,
    {
      intro: [0, 1],
      slideOffset: [1, 0],
      duration: s,
      ease: "outCubic"
    },
    0
  ).add(
    u,
    {
      subIntro: [0, 1],
      duration: Math.max(250, s),
      ease: "outQuad"
    },
    c
  ).add(
    u,
    {
      barProgress: [0, a.progress],
      kpiCurrent: [0, a.kpiValue],
      duration: Math.max(400, Math.round(r * 0.55)),
      ease: "outExpo"
    },
    c
  ).add(
    u,
    {
      pulseScale: [1, 1.45, 1],
      duration: Math.max(400, Math.round(r * 0.6)),
      ease: "inOutSine"
    },
    0
  ).add(
    u,
    {
      wipeSweep: [0, 1],
      duration: r,
      ease: "inOutCubic"
    },
    0
  ).add(
    u,
    {
      wordCursor: [0, Math.max(1, a.captionWords.length)],
      duration: Math.max(400, r - 150),
      ease: "linear"
    },
    0
  ).add(
    u,
    {
      outroOpacity: [1, 0.92],
      duration: Math.max(100, r - l),
      ease: "linear"
    },
    l
  );
  const d = _e(a.accentColor), f = _e(a.textColor), h = _e(a.backdropColor), p = i / 480, b = o / 270;
  return {
    templateId: e,
    params: a,
    width: i,
    height: o,
    seek(_) {
      const w = Number.isFinite(_) ? Math.max(0, Math.min(a.durationSec, _)) : 0, g = Math.round(w * 1e3);
      m.seek(g);
      const k = wt(u.intro), T = wt(u.subIntro), D = wt(u.slideOffset), I = wt(u.barProgress), A = Math.max(0, Math.round(u.kpiCurrent)), S = Number.isFinite(u.pulseScale) ? u.pulseScale : 1, R = wt(u.wipeSweep), L = Math.max(0, u.wordCursor), M = wt(u.outroOpacity), v = [];
      switch (a.transparentBg || v.push({
        kind: "rect",
        id: "bg_solid",
        x: 0,
        y: 0,
        width: i,
        height: o,
        color: h,
        opacity: 1
      }), e) {
        case "kinetic_title": {
          const $ = Math.round(i * 0.48 * k);
          v.push({
            kind: "rect",
            id: "kt_plate",
            x: Math.round(i * 0.12),
            y: Math.round(o * 0.3),
            width: Math.round(i * 0.76),
            height: Math.round(o * 0.4),
            color: { r: h.r, g: h.g, b: h.b, a: 195 },
            opacity: k * M
          }), v.push({
            kind: "rect",
            id: "kt_bar",
            x: Math.round((i - $) / 2),
            y: Math.round(o * 0.53),
            width: $,
            height: Math.max(3, Math.round(4 * b)),
            color: d,
            opacity: k * M
          }), v.push({
            kind: "text",
            id: "kt_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.48 + D * 22 * b),
            fontSize: Math.max(12, Math.round(28 * b)),
            color: f,
            opacity: k * M,
            align: "center"
          }), a.subtitle.length > 0 && v.push({
            kind: "text",
            id: "kt_subtitle",
            text: a.subtitle,
            x: i / 2,
            y: Math.round(o * 0.64),
            fontSize: Math.max(9, Math.round(12 * b)),
            color: d,
            opacity: T * M,
            align: "center"
          });
          break;
        }
        case "glass_lower_third": {
          const $ = Math.round(24 * p - D * 40 * p), x = Math.ceil(o * 0.56), E = Math.round(i * 0.56 * Math.max(0.2, k)), y = Math.floor(o * 0.74) - x, C = Math.max(5, Math.round(16 * p)), N = { x: $ + C, y: x, width: Math.max(0, E - 2 * C), height: y };
          v.push({
            kind: "rect",
            id: "glt_glass",
            x: $,
            y: x,
            width: E,
            height: y,
            color: { r: 22, g: 28, b: 42, a: 215 },
            opacity: k * M
          }), v.push({
            kind: "rect",
            id: "glt_rail",
            x: $,
            y: x,
            width: Math.max(4, Math.round(6 * p)),
            height: y,
            color: d,
            opacity: k * M
          }), v.push({
            kind: "text",
            id: "glt_name",
            bounds: N,
            text: a.title,
            x: N.x,
            y: x + Math.round(y * 0.48),
            fontSize: Math.max(1, Math.round(16 * b)),
            color: f,
            opacity: k * M,
            align: "left"
          }), v.push({
            kind: "text",
            id: "glt_role",
            bounds: N,
            text: a.subtitle,
            x: N.x,
            y: x + Math.round(y * 0.8),
            fontSize: Math.max(1, Math.round(10 * b)),
            color: d,
            opacity: T * M,
            align: "left"
          });
          break;
        }
        case "product_callout_pin": {
          const $ = Math.round(a.anchorX * i), x = Math.round(a.anchorY * o);
          v.push({
            kind: "circle",
            id: "pcp_pulse",
            cx: $,
            cy: x,
            radius: Math.max(5, 13 * b * S),
            color: d,
            opacity: 0.35 * k * M
          }), v.push({
            kind: "circle",
            id: "pcp_pin",
            cx: $,
            cy: x,
            radius: Math.max(3, 5 * b),
            color: d,
            opacity: k * M
          });
          const E = Math.round(32 * p * k);
          v.push({
            kind: "rect",
            id: "pcp_leader",
            x: $ + Math.round(5 * p),
            y: x - Math.max(1, Math.round(1 * b)),
            width: E,
            height: Math.max(2, Math.round(2 * b)),
            color: d,
            opacity: k * M
          });
          const y = Math.min(i - Math.round(i * 0.4), $ + E + Math.round(6 * p)), C = Math.max(8, x - Math.round(24 * b));
          v.push({
            kind: "rect",
            id: "pcp_card",
            x: y,
            y: C,
            width: Math.round(i * 0.38 * Math.max(0.25, k)),
            height: Math.round(48 * b),
            color: { r: 15, g: 23, b: 42, a: 230 },
            opacity: k * M
          }), v.push({
            kind: "text",
            id: "pcp_badge",
            text: a.badgeLabel,
            x: y + Math.round(10 * p),
            y: C + Math.round(16 * b),
            fontSize: Math.max(7, Math.round(9 * b)),
            color: d,
            opacity: k * M,
            align: "left"
          }), v.push({
            kind: "text",
            id: "pcp_title",
            text: a.title,
            x: y + Math.round(10 * p),
            y: C + Math.round(36 * b),
            fontSize: Math.max(9, Math.round(13 * b)),
            color: f,
            opacity: T * M,
            align: "left"
          });
          break;
        }
        case "kpi_counter_bar": {
          const $ = Math.round(i * 0.08), x = Math.round(o * 0.14), E = Math.round(i * 0.44), y = Math.round(o * 0.34);
          v.push({
            kind: "rect",
            id: "kpi_plate",
            x: $,
            y: x,
            width: E,
            height: y,
            color: { r: 15, g: 23, b: 42, a: 235 },
            opacity: k * M
          }), v.push({
            kind: "text",
            id: "kpi_number",
            text: `${A}${a.kpiSuffix}`,
            x: $ + Math.round(16 * p),
            y: x + Math.round(y * 0.46),
            fontSize: Math.max(14, Math.round(28 * b)),
            color: d,
            opacity: k * M,
            align: "left"
          }), v.push({
            kind: "text",
            id: "kpi_title",
            text: a.title,
            x: $ + Math.round(16 * p),
            y: x + Math.round(y * 0.68),
            fontSize: Math.max(8, Math.round(11 * b)),
            color: f,
            opacity: T * M,
            align: "left"
          });
          const C = E - Math.round(32 * p), N = x + Math.round(y * 0.8);
          v.push({
            kind: "rect",
            id: "kpi_track",
            x: $ + Math.round(16 * p),
            y: N,
            width: C,
            height: Math.max(4, Math.round(7 * b)),
            color: { r: 51, g: 65, b: 85, a: 220 },
            opacity: k * M
          }), v.push({
            kind: "rect",
            id: "kpi_fill",
            x: $ + Math.round(16 * p),
            y: N,
            width: Math.max(2, Math.round(C * I)),
            height: Math.max(4, Math.round(7 * b)),
            color: d,
            opacity: k * M
          });
          break;
        }
        case "social_hook_badge": {
          const $ = Math.round(i * 0.64 * Math.max(0.3, k)), x = Math.round(34 * b), E = Math.round((i - $) / 2), y = Math.round(18 * b - D * 28 * b);
          v.push({
            kind: "rect",
            id: "shb_pill",
            x: E,
            y,
            width: $,
            height: x,
            color: { r: 17, g: 24, b: 39, a: 235 },
            opacity: k * M
          }), v.push({
            kind: "rect",
            id: "shb_tag_bg",
            x: E + Math.round(6 * p),
            y: y + Math.round(6 * b),
            width: Math.round(42 * p),
            height: x - Math.round(12 * b),
            color: d,
            opacity: k * M
          }), v.push({
            kind: "text",
            id: "shb_tag",
            text: a.badgeLabel,
            x: E + Math.round(27 * p),
            y: y + Math.round(x * 0.66),
            fontSize: Math.max(7, Math.round(10 * b)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: k * M,
            align: "center"
          }), v.push({
            kind: "text",
            id: "shb_title",
            text: a.title,
            x: E + Math.round(58 * p),
            y: y + Math.round(x * 0.66),
            fontSize: Math.max(9, Math.round(13 * b)),
            color: f,
            opacity: T * M,
            align: "left"
          });
          break;
        }
        case "geometric_wipe_card": {
          const $ = Math.round(i * 0.22), x = Math.round(R * (i + $) - $);
          v.push({
            kind: "rect",
            id: "gwc_back",
            x: Math.max(0, x - Math.round(i * 0.55)),
            y: 0,
            width: Math.round(i * 0.55),
            height: o,
            color: { r: h.r, g: h.g, b: h.b, a: 235 },
            opacity: 0.95 * M
          }), v.push({
            kind: "rect",
            id: "gwc_lead",
            x,
            y: 0,
            width: $,
            height: o,
            color: d,
            opacity: M
          }), v.push({
            kind: "text",
            id: "gwc_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.5),
            fontSize: Math.max(12, Math.round(24 * b)),
            color: f,
            opacity: Math.sin(R * Math.PI) * M,
            align: "center"
          });
          break;
        }
        case "bold_cta_endcard": {
          v.push({
            kind: "circle",
            id: "cta_emblem",
            cx: i / 2,
            cy: Math.round(o * 0.3),
            radius: Math.max(8, 22 * b * k),
            color: d,
            opacity: k * M
          }), v.push({
            kind: "text",
            id: "cta_brand",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.53),
            fontSize: Math.max(12, Math.round(24 * b)),
            color: f,
            opacity: k * M,
            align: "center"
          });
          const $ = Math.round(i * 0.36), x = Math.round(30 * b);
          v.push({
            kind: "rect",
            id: "cta_btn",
            x: Math.round((i - $) / 2),
            y: Math.round(o * 0.64),
            width: $,
            height: x,
            color: d,
            opacity: T * M
          }), v.push({
            kind: "text",
            id: "cta_label",
            text: a.ctaText,
            x: i / 2,
            y: Math.round(o * 0.64 + x * 0.68),
            fontSize: Math.max(9, Math.round(13 * b)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: T * M,
            align: "center"
          });
          break;
        }
        case "beat_caption_highlight": {
          const $ = a.captionWords, x = Math.min($.length - 1, Math.floor(L)), E = Math.round(i * 0.82), y = Math.round(42 * b), C = Math.round((i - E) / 2), N = Math.round(o * 0.74);
          v.push({
            kind: "rect",
            id: "bch_bg",
            x: C,
            y: N,
            width: E,
            height: y,
            color: { r: 12, g: 16, b: 28, a: 225 },
            opacity: k * M
          });
          const F = E / $.length;
          for (let O = 0; O < $.length; O++) {
            const B = O === x, W = C + F * (O + 0.5);
            B && v.push({
              kind: "rect",
              id: `bch_hi_${O}`,
              x: Math.round(C + F * O + 4 * p),
              y: N + Math.round(5 * b),
              width: Math.max(8, Math.round(F - 8 * p)),
              height: y - Math.round(10 * b),
              color: d,
              opacity: M
            }), v.push({
              kind: "text",
              id: `bch_w_${O}`,
              text: $[O],
              x: W,
              y: N + Math.round(y * 0.68),
              fontSize: Math.max(9, Math.round((B ? 16 : 13) * b)),
              color: B ? { r: 12, g: 14, b: 19, a: 255 } : f,
              opacity: (B ? 1 : 0.75) * M,
              align: "center"
            });
          }
          break;
        }
      }
      const P = ys(i, o, v);
      return Object.freeze({
        templateId: e,
        engine: "animejs-v4",
        timeSec: w,
        durationSec: a.durationSec,
        progress: a.durationSec > 0 ? w / a.durationSec : 1,
        width: i,
        height: o,
        alphaMode: "straight",
        params: a,
        animState: Object.freeze({
          intro: k,
          subIntro: T,
          slideOffset: D,
          barProgress: I,
          kpiCurrent: A,
          pulseScale: S,
          wipeSweep: R,
          wordCursor: L,
          outroOpacity: M
        }),
        drawOps: Object.freeze(v),
        rgba: P
      });
    }
  };
}
function fd(t) {
  return Ms({
    templateId: t.templateId,
    params: t.params,
    width: t.width,
    height: t.height
  }).seek(t.timeSec);
}
function xn(t) {
  return Object.freeze(Wt.parse(t));
}
const Pa = Object.freeze([
  Object.freeze({
    id: "hero_kinetic_3d_bloom",
    title: "3D 霓虹主标题 · 辉光",
    titleEn: "Hero Kinetic 3D + Bloom",
    description: "空间透视 3D 标题搭配高光 Bloom 辉光与微光射线",
    descriptionEn: "Perspective 3D kinetic typography stage with luminous Bloom and subtle GodRays.",
    defaultPostprocessing: Object.freeze(
      bn.parse({
        bloom: { enabled: !0, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
        godRays: { enabled: !0, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 },
        vignette: { enabled: !0, offset: 0.3, darkness: 0.42 }
      })
    ),
    defaultScene: xn({
      presetId: "hero_kinetic_3d_bloom",
      headline: "ORCA STUDIO 3D",
      subtitle: "REALTIME CINEMA ENGINE",
      accentColor: "#38BDF8",
      cameraOrbitDeg: 22,
      fov: 45,
      fontScale: 1.05,
      durationSec: 3,
      postprocessing: {
        bloom: { enabled: !0, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
        godRays: { enabled: !0, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 },
        vignette: { enabled: !0, offset: 0.3, darkness: 0.42 }
      }
    }),
    paramsSchema: Wt
  }),
  Object.freeze({
    id: "product_showcase_orbit_dof",
    title: "3D 商品环绕 · 景深",
    titleEn: "Product Showcase Orbit + DOF",
    description: "3D 环绕镜轨道与浅景深虚化，突出产品核心卖点",
    descriptionEn: "Orbiting 3D showcase plinth with shallow Depth-of-Field bokeh and clean Bloom.",
    defaultPostprocessing: Object.freeze(
      bn.parse({
        depthOfField: {
          enabled: !0,
          focusDistance: 0.02,
          focalLength: 0.05,
          bokehScale: 3
        },
        bloom: { enabled: !0, intensity: 0.85, luminanceThreshold: 0.42, radius: 0.55 },
        vignette: { enabled: !0, offset: 0.35, darkness: 0.38 }
      })
    ),
    defaultScene: xn({
      presetId: "product_showcase_orbit_dof",
      headline: "TITANIUM PRO",
      subtitle: "PRECISION CRAFTED · 4K 60FPS",
      accentColor: "#34D399",
      cameraOrbitDeg: 38,
      fov: 40,
      fontScale: 0.95,
      durationSec: 3.5,
      postprocessing: {
        depthOfField: {
          enabled: !0,
          focusDistance: 0.02,
          focalLength: 0.05,
          bokehScale: 3
        },
        bloom: { enabled: !0, intensity: 0.85, luminanceThreshold: 0.42, radius: 0.55 },
        vignette: { enabled: !0, offset: 0.35, darkness: 0.38 }
      }
    }),
    paramsSchema: Wt
  }),
  Object.freeze({
    id: "glitch_tech_bumper_grain",
    title: "故障风片头 · 胶片颗粒",
    titleEn: "Glitch Tech Bumper + Film Grain",
    description: "数字故障色散冲击与细腻胶片颗粒质感，适合科技转场片头",
    descriptionEn: "High-energy cyber bumper combining RGB Glitch pulses, Film Grain Noise, and Bloom.",
    defaultPostprocessing: Object.freeze(
      bn.parse({
        glitch: { enabled: !0, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 },
        noise: { enabled: !0, opacity: 0.24, premultiply: !0 },
        bloom: { enabled: !0, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }
      })
    ),
    defaultScene: xn({
      presetId: "glitch_tech_bumper_grain",
      headline: "NEXT GEN VFX",
      subtitle: "ZERO LATENCY · LOCAL GPU",
      accentColor: "#A78BFA",
      cameraOrbitDeg: -26,
      fov: 50,
      fontScale: 1.1,
      durationSec: 2.5,
      postprocessing: {
        glitch: { enabled: !0, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 },
        noise: { enabled: !0, opacity: 0.24, premultiply: !0 },
        bloom: { enabled: !0, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }
      }
    }),
    paramsSchema: Wt
  }),
  Object.freeze({
    id: "metric_wall_vignette",
    title: "3D 数据指标墙 · 暗角",
    titleEn: "3D Metric Wall + Vignette",
    description: "立体柱状数据墙 + 电影暗角聚光，适用于商业战报与复盘",
    descriptionEn: "3D spatial metric wall with volumetric bars, crisp typography, and cinematic Vignette.",
    defaultPostprocessing: Object.freeze(
      bn.parse({
        vignette: { enabled: !0, offset: 0.28, darkness: 0.62 },
        bloom: { enabled: !0, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 },
        noise: { enabled: !0, opacity: 0.12, premultiply: !0 }
      })
    ),
    defaultScene: xn({
      presetId: "metric_wall_vignette",
      headline: "+320% GROWTH",
      subtitle: "Q4 CONVERSION VELOCITY",
      accentColor: "#FBBF24",
      cameraOrbitDeg: 18,
      fov: 42,
      fontScale: 1,
      durationSec: 3,
      postprocessing: {
        vignette: { enabled: !0, offset: 0.28, darkness: 0.62 },
        bloom: { enabled: !0, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 },
        noise: { enabled: !0, opacity: 0.12, premultiply: !0 }
      }
    }),
    paramsSchema: Wt
  })
]), xs = new Map(
  Pa.map((t) => [t.id, t])
);
function hd() {
  return Pa;
}
function pd(t) {
  return xs.get(t) ?? Pa[0];
}
function Un(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ks(t) {
  const e = Un(t);
  return 1 - Math.pow(1 - e, 3);
}
function Yn(t, e, n, a) {
  const i = Un(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) return;
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, l = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + l * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function Da(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = Un(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), l = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < l; u++)
          for (let m = r; m < c; m++)
            Yn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), l = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let d = l; d < m; d++)
          for (let f = c; f < u; f++) {
            const h = f + 0.5 - i.cx, p = d + 0.5 - i.cy;
            h * h + p * p <= s && Yn(a, (d * t + f) * 4, i.color, o);
          }
      } else if (i.kind === "text") {
        const r = i.text;
        if (r.length === 0) continue;
        const s = Math.max(2, Math.round(i.fontSize * 0.54)), c = Math.max(3, Math.round(i.fontSize * 0.78)), l = r.length * s;
        let u = i.x;
        i.align === "center" ? u = i.x - l / 2 : i.align === "right" && (u = i.x - l);
        for (let m = 0; m < r.length; m++) {
          const d = r.charCodeAt(m);
          if (d === 32) continue;
          const f = Math.max(0, Math.floor(u + m * s)), h = Math.min(
            t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), p = d % 3, b = Math.max(0, Math.floor(i.y - c + p)), _ = Math.min(e, Math.ceil(i.y));
          for (let w = b; w < _; w++)
            for (let g = f; g < h; g++)
              (g - f + (w - b) + d) % 5 !== 0 && Yn(a, (w * t + g) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function gd(t) {
  const e = Wt.parse(t.scene), n = t.width, a = t.height, i = typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(64, Math.min(3840, Math.round(n))) : 640, o = typeof a == "number" && Number.isFinite(a) && a > 0 ? Math.max(64, Math.min(2160, Math.round(a))) : 360, r = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), s = Un(r / e.durationSec), c = 0.35 + 0.65 * ks(Math.min(1, s * 2.2)), l = _e(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), u = { r: 248, g: 250, b: 252, a: 255 }, m = { r: 15, g: 23, b: 42, a: 218 }, d = e.cameraOrbitDeg * (s - 0.5) * 1.4 * Math.PI / 180, f = Math.sin(d) * i * 0.08, h = 0.88 + 0.12 * Math.cos(d) * (45 / e.fov), p = [], b = e.postprocessing;
  if (b.godRays.enabled || b.bloom.enabled) {
    const A = Math.min(i, o) * (0.24 + 0.1 * c), S = Math.min(
      0.55,
      (b.bloom.enabled ? b.bloom.intensity * 0.14 : 0) + (b.godRays.enabled ? b.godRays.exposure * 0.25 : 0)
    );
    p.push({
      id: "m3d_glow",
      kind: "circle",
      cx: i * 0.5 + f * 0.6,
      cy: o * 0.44,
      radius: A,
      color: l,
      opacity: S * c
    });
  }
  const _ = i * 0.68 * h, w = o * 0.42 * h, g = i * 0.5 - _ / 2 + f, k = o * 0.5 - w / 2 + (1 - c) * o * 0.08;
  if (p.push({
    id: "m3d_shadow",
    kind: "rect",
    x: g - f * 0.22 + 8,
    y: k + 10,
    width: _,
    height: w,
    cornerRadius: 14,
    color: { r: 6, g: 10, b: 20, a: 180 },
    opacity: c * 0.85
  }), p.push({
    id: "m3d_card",
    kind: "rect",
    x: g,
    y: k,
    width: _,
    height: w,
    cornerRadius: 12,
    color: m,
    opacity: c * 0.92
  }), p.push({
    id: "m3d_rail",
    kind: "rect",
    x: g,
    y: k,
    width: Math.max(8, _ * c),
    height: Math.max(4, Math.round(o * 0.016)),
    cornerRadius: 3,
    color: l,
    opacity: c
  }), e.presetId === "product_showcase_orbit_dof")
    for (let S = 0; S < 3; S++) {
      const R = d + S * Math.PI * 2 / 3;
      p.push({
        id: `m3d_orbit_${S}`,
        kind: "circle",
        cx: i * 0.5 + Math.cos(R) * _ * 0.44,
        cy: o * 0.5 + Math.sin(R) * w * 0.28,
        radius: Math.max(6, Math.round(o * (b.depthOfField.enabled ? 0.036 : 0.022))),
        color: l,
        opacity: c * (b.depthOfField.enabled ? 0.42 : 0.72)
      });
    }
  else if (e.presetId === "metric_wall_vignette") {
    const A = [0.42, 0.65, 0.82, 0.96], S = _ * 0.04, R = _ * 0.44 / A.length, L = k + w - o * 0.04;
    for (let M = 0; M < A.length; M++) {
      const v = w * 0.34 * A[M] * c;
      p.push({
        id: `m3d_bar_${M}`,
        kind: "rect",
        x: g + _ * 0.5 + M * (R + S * 0.4),
        y: L - v,
        width: R,
        height: v,
        cornerRadius: 4,
        color: l,
        opacity: 0.88 * c
      });
    }
  } else if (e.presetId === "glitch_tech_bumper_grain" && b.glitch.enabled) {
    const A = Math.round(Math.sin(s * Math.PI * 10) * i * 0.02 * b.glitch.intensity);
    p.push({
      id: "m3d_glitch_r",
      kind: "rect",
      x: g + A,
      y: k + w * 0.3,
      width: _ * 0.86,
      height: Math.max(3, Math.round(o * 0.018)),
      color: { r: 244, g: 63, b: 94, a: 210 },
      opacity: c * 0.75
    }), p.push({
      id: "m3d_glitch_c",
      kind: "rect",
      x: g - A,
      y: k + w * 0.68,
      width: _ * 0.72,
      height: Math.max(3, Math.round(o * 0.016)),
      color: { r: 34, g: 211, b: 238, a: 210 },
      opacity: c * 0.75
    });
  }
  const T = Math.max(14, Math.round(o * 0.088 * e.fontScale)), D = Math.max(10, Math.round(o * 0.042 * e.fontScale));
  if (p.push({
    id: "m3d_headline",
    kind: "text",
    text: e.headline,
    x: i * 0.5 + f,
    y: k + w * 0.48,
    fontSize: T,
    color: u,
    opacity: c,
    align: "center"
  }), e.subtitle.length > 0 && p.push({
    id: "m3d_subtitle",
    kind: "text",
    text: e.subtitle,
    x: i * 0.5 + f,
    y: k + w * 0.72,
    fontSize: D,
    color: l,
    opacity: c * 0.92,
    align: "center"
  }), b.vignette.enabled && b.vignette.darkness > 0.01) {
    const A = Math.max(6, Math.round(o * 0.05 * b.vignette.darkness));
    p.push({
      id: "m3d_vig_top",
      kind: "rect",
      x: 0,
      y: 0,
      width: i,
      height: A,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * b.vignette.darkness) },
      opacity: 1
    }), p.push({
      id: "m3d_vig_bot",
      kind: "rect",
      x: 0,
      y: o - A,
      width: i,
      height: A,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * b.vignette.darkness) },
      opacity: 1
    });
  }
  const I = Da(i, o, p);
  if (b.noise.enabled && b.noise.opacity > 5e-3) {
    const A = Math.round(28 * b.noise.opacity), S = Math.round(r * 60) * 7919 + 17;
    for (let R = 0; R < I.length; R += 4) {
      if ((I[R + 3] ?? 0) === 0) continue;
      const M = R * 2654435761 + S >>> 24 & 255, v = Math.round((M / 255 - 0.5) * A);
      I[R] = Math.max(0, Math.min(255, (I[R] ?? 0) + v)), I[R + 1] = Math.max(0, Math.min(255, (I[R + 1] ?? 0) + v)), I[R + 2] = Math.max(0, Math.min(255, (I[R + 2] ?? 0) + v));
    }
  }
  return {
    presetId: e.presetId,
    scene: e,
    timeSec: r,
    progress: s,
    width: i,
    height: o,
    alphaMode: "straight",
    engine: "ae-bridge-3d-fallback",
    drawOps: p,
    rgba: I
  };
}
function kn(t) {
  return Object.freeze(Xt.parse(t));
}
const La = Object.freeze([
  Object.freeze({
    id: "beat_explainer_sequence",
    title: "节拍同步解说序列",
    titleEn: "Beat-Synced Explainer Sequence",
    description: "按 BPM 与音频节拍脉冲依次展开核心解说卡片与高亮进度条",
    descriptionEn: "Generator-driven beat-synced explainer sequence with reactive BPM pulse and staged callouts.",
    defaultParams: kn({
      title: "AI 智能分镜卡点",
      subtitle: "120 BPM · 节拍自动对齐",
      accentColor: "#D97706",
      secondaryColor: "#CBD5E1",
      textColor: "#F4F2EE",
      bpm: 120,
      beatTimesSec: [0, 0.5, 1, 1.5, 2, 2.5],
      steps: ["识别重拍", "切点吸附", "字幕同步", "一键成片"],
      durationSec: 3
    }),
    paramsSchema: Xt
  }),
  Object.freeze({
    id: "animated_kpi_chart",
    title: "动态 KPI 柱状 / 折线图",
    titleEn: "Animated KPI Bar / Line Chart",
    description: "程序化数据增长柱状与趋势折线动效，支持实时数值与配色定制",
    descriptionEn: "Programmatic animated KPI bar and trend line chart with smooth tweened milestones.",
    defaultParams: kn({
      title: "季度转化率趋势",
      subtitle: "Q1 — Q4 商业增长指标",
      accentColor: "#CBD5E1",
      secondaryColor: "#D97706",
      textColor: "#F4F2EE",
      chartStyle: "bar",
      series: [
        { label: "Q1", value: 42 },
        { label: "Q2", value: 68 },
        { label: "Q3", value: 84 },
        { label: "Q4", value: 98 }
      ],
      durationSec: 3
    }),
    paramsSchema: Xt
  }),
  Object.freeze({
    id: "workflow_step_flow",
    title: "架构 / 流程步骤图",
    titleEn: "Architecture / Workflow Step Flow",
    description: "分步点亮节点与连线的商业架构流程演示动画",
    descriptionEn: "Staged workflow node-and-connector sequence driven by deterministic generator steps.",
    defaultParams: kn({
      title: "多 Bot 协同制片流",
      subtitle: "LOCAL GPU · ZERO CLOUD COST",
      accentColor: "#C81E1E",
      secondaryColor: "#CBD5E1",
      textColor: "#F4F2EE",
      steps: ["脚本拆解", "分镜初剪", "调色混音", "成片交付"],
      durationSec: 3.5
    }),
    paramsSchema: Xt
  }),
  Object.freeze({
    id: "code_terminal_reveal",
    title: "代码 / 终端功能演示",
    titleEn: "Code / Terminal Feature Reveal",
    description: "打字机逐行揭示 CLI 与代码亮点的开发者产品动效卡",
    descriptionEn: "Crisp terminal feature reveal with deterministic line-by-line generator typing and cursor pulse.",
    defaultParams: kn({
      title: "ORCA CLI PIPELINE",
      subtitle: "DETERMINISTIC OFFLINE RENDER",
      accentColor: "#D97706",
      secondaryColor: "#CBD5E1",
      textColor: "#F4F2EE",
      codeLines: [
        "$ ovs render --preset studio-4k",
        "[OK] beat-sync locked @ 120 BPM",
        "[OK] straight-alpha overlay ready",
        "[OK] export complete ($0.00 local)"
      ],
      durationSec: 3
    }),
    paramsSchema: Xt
  })
]), Is = new Map(La.map((t) => [t.id, t]));
function bd() {
  return La;
}
function _s(t) {
  return Is.get(t) ?? La[0];
}
function Rt(t) {
  let e = t;
  return ((...n) => {
    if (n.length > 0) {
      e = n[0];
      return;
    }
    return e;
  });
}
function Ss(t, e, n) {
  const a = 60 / Math.max(40, Math.min(240, e));
  let i = Number.POSITIVE_INFINITY;
  if (n.length > 0)
    for (const s of n) {
      const c = Math.abs(t - s);
      c < i && (i = c);
    }
  else {
    const s = t % a;
    i = Math.min(s, a - s);
  }
  const o = Math.min(0.18, a * 0.35);
  if (i >= o) return 0;
  const r = 1 - i / o;
  return Number((r * r).toFixed(5));
}
function xe(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function eo(t) {
  return fn("precisionQuartOut", xe(t));
}
function ws(t) {
  return fn("cinematicExpoOut", xe(t));
}
function* Ot(t, e, n, a = eo) {
  const i = Math.max(1, Math.round(t * e));
  for (let o = 0; o <= i; o++)
    n(a(o / i)), yield;
}
function Zn(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function Ts(t) {
  const { templateId: e, width: n, height: a, params: i, signals: o } = t, r = xe(o.headerReveal), s = xe(o.bodyReveal), c = xe(o.highlightProgress), l = xe(o.beatPulse), u = xe(o.railProgress), m = xe(o.kpiGrowth), d = xe(o.activeStepProgress), f = xe(o.terminalCharProgress), h = _e(i.accentColor, { r: 217, g: 119, b: 6, a: 255 }), p = _e(i.secondaryColor, {
    r: 203,
    g: 213,
    b: 225,
    a: 255
  }), b = _e(i.textColor, { r: 244, g: 242, b: 238, a: 255 }), _ = { r: 244, g: 242, b: 238, a: 72 }, w = { r: 20, g: 20, b: 22, a: 64 }, g = [];
  i.transparentBg || g.push({
    id: "mc_bg",
    kind: "rect",
    x: 0,
    y: 0,
    width: n,
    height: a,
    color: { r: 20, g: 20, b: 22, a: 255 },
    opacity: 1
  });
  const k = n * 0.08, T = a * 0.12, D = n - k * 2, I = a - T * 2, A = (1 - r) * Math.max(6, a * 0.032);
  if (g.push({
    id: "mc_vignette",
    kind: "rect",
    x: k,
    y: T + A * 0.3,
    width: D,
    height: I,
    color: w,
    opacity: r * 0.28
  }), g.push({
    id: "mc_hairline_rule",
    kind: "rect",
    x: k,
    y: T + A * 0.3,
    width: Math.max(8, D * xe(0.08 + u * 0.92)),
    height: 1,
    color: _,
    opacity: Math.max(0.28, r)
  }), g.push({
    id: "mc_accent_tick",
    kind: "rect",
    x: k,
    y: T + A * 0.3,
    width: Math.max(6, D * 0.12 * xe(r)),
    height: 1,
    color: h,
    opacity: Math.max(0.35, r)
  }), g.push({
    id: "mc_title",
    kind: "text",
    text: i.title,
    x: k,
    y: T + I * 0.2 + A,
    fontSize: Math.max(14, Math.round(a * 0.07)),
    color: b,
    opacity: Math.max(0.2, r),
    align: "left"
  }), i.subtitle.length > 0 && g.push({
    id: "mc_subtitle",
    kind: "text",
    text: i.subtitle,
    x: k,
    y: T + I * 0.31 + A * 0.8,
    fontSize: Math.max(10, Math.round(a * 0.032)),
    color: h,
    opacity: Math.max(0.2, r * 0.9),
    align: "left"
  }), e === "beat_explainer_sequence") {
    const S = i.steps.length, R = Math.min(
      S - 1,
      Math.floor(d * S)
    ), L = D * 0.035, M = (D - L * (S - 1)) / S, v = T + I * 0.5, P = I * 0.34;
    for (let $ = 0; $ < S; $++) {
      const x = $ === R, E = $ <= R, y = k + $ * (M + L), C = x ? l * 4 + c * 3 : 0;
      g.push({
        id: `mc_beat_rule_${$}`,
        kind: "rect",
        x: y,
        y: v - C,
        width: M * (E ? Math.max(0.2, s) : 0.6),
        height: x ? 2 : 1,
        color: x ? h : _,
        opacity: E ? Math.max(0.45, 0.5 + s * 0.5) : 0.28
      }), g.push({
        id: `mc_beat_txt_${$}`,
        kind: "text",
        text: i.steps[$],
        x: y,
        y: v + P * 0.42 - C,
        fontSize: Math.max(10, Math.round(a * 0.036)),
        color: x ? h : b,
        opacity: E ? 1 : 0.48,
        align: "left"
      });
    }
    g.push({
      id: "mc_beat_dot",
      kind: "circle",
      cx: k + D - 6,
      cy: T + I * 0.16,
      radius: Math.max(3, Math.round(a * (0.01 + l * 8e-3))),
      color: h,
      opacity: Math.min(1, 0.45 + l * 0.35 + c * 0.2)
    });
  } else if (e === "animated_kpi_chart") {
    const S = i.series, R = Math.max(1, ...S.map((E) => E.value)), L = k, M = D, v = T + I * 0.84, P = I * 0.42, $ = M / S.length, x = Math.max(0.08, m);
    g.push({
      id: "mc_kpi_baseline",
      kind: "rect",
      x: L,
      y: v,
      width: M * Math.max(0.15, r),
      height: 1,
      color: _,
      opacity: 0.7
    });
    for (let E = 0; E < S.length; E++) {
      const y = S[E], C = y.value / R, N = E === S.length - 1, F = N ? 1 + c * 0.05 : 1, O = Math.max(8, P * C * x * F), B = Math.max(8, $ * 0.44), W = L + E * $, Y = Math.max(0.35, 0.45 + s * 0.5);
      i.chartStyle === "bar" ? g.push({
        id: `mc_bar_${E}`,
        kind: "rect",
        x: W,
        y: v - O,
        width: B,
        height: O,
        color: N ? p : h,
        opacity: Y
      }) : (g.push({
        id: `mc_pt_${E}`,
        kind: "circle",
        cx: W + B * 0.5,
        cy: v - O,
        radius: Math.max(4, Math.round(a * 0.016)),
        color: N ? p : h,
        opacity: Math.min(1, Y + 0.05)
      }), g.push({
        id: `mc_stem_${E}`,
        kind: "rect",
        x: W + B * 0.48,
        y: v - O,
        width: 1,
        height: O,
        color: _,
        opacity: Math.max(0.28, s * 0.65)
      })), g.push({
        id: `mc_lbl_${E}`,
        kind: "text",
        text: `${y.label} ${Math.round(y.value * x)}`,
        x: W,
        y: v + Math.max(12, Math.round(a * 0.045)),
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: b,
        opacity: Math.max(0.35, r * 0.92),
        align: "left"
      });
    }
  } else if (e === "workflow_step_flow") {
    const S = i.steps.length, R = k, L = D, M = Math.max(32, L / S * 0.74), v = S > 1 ? (L - M * S) / (S - 1) : 0, P = T + I * 0.52, $ = I * 0.24;
    for (let x = 0; x < S; x++) {
      const E = x / Math.max(1, S), y = eo(
        xe((d - E * 0.65) * 2.2)
      ), C = R + x * (M + v), N = x === S - 1 ? c * 3 : 0;
      x < S - 1 && g.push({
        id: `mc_wf_edge_${x}`,
        kind: "rect",
        x: C + M,
        y: P + $ * 0.5,
        width: Math.max(2, v * y),
        height: 1,
        color: _,
        opacity: Math.max(0.28, y * Math.max(0.35, s))
      }), g.push({
        id: `mc_wf_rule_${x}`,
        kind: "rect",
        x: C,
        y: P - N,
        width: M * Math.max(0.15, y),
        height: y > 0.5 ? 2 : 1,
        color: y > 0.5 ? h : _,
        opacity: Math.max(0.32, y)
      }), g.push({
        id: `mc_wf_txt_${x}`,
        kind: "text",
        text: `${String(x + 1).padStart(2, "0")} ${i.steps[x]}`,
        x: C,
        y: P + $ * 0.58 - N,
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: y > 0.5 ? b : p,
        opacity: Math.max(0.35, y),
        align: "left"
      });
    }
  } else {
    const S = k, R = T + I * 0.42, L = D, M = I * 0.46;
    g.push({
      id: "mc_term_bg",
      kind: "rect",
      x: S,
      y: R,
      width: L,
      height: M,
      color: { r: 20, g: 20, b: 22, a: 150 },
      opacity: Math.max(0.25, r * 0.85)
    }), g.push({
      id: "mc_term_hairline",
      kind: "rect",
      x: S,
      y: R,
      width: L * Math.max(0.1, r),
      height: 1,
      color: _,
      opacity: Math.max(0.3, r)
    });
    const v = i.codeLines.reduce((y, C) => y + C.length, 0);
    let P = Math.max(
      1,
      Math.round(v * xe(0.08 + f * 0.92))
    );
    const $ = Math.max(14, Math.round(M / Math.max(3, i.codeLines.length + 1)));
    let x = 0, E = 0;
    for (let y = 0; y < i.codeLines.length; y++) {
      const C = i.codeLines[y];
      if (P <= 0) break;
      const N = C.slice(0, P);
      P -= C.length, x = y, E = N.length, g.push({
        id: `mc_term_line_${y}`,
        kind: "text",
        text: N,
        x: S + 12,
        y: R + 26 + y * $,
        fontSize: Math.max(10, Math.round(a * 0.032)),
        color: y === 0 ? h : b,
        opacity: Math.max(0.45, 0.55 + s * 0.45),
        align: "left"
      });
    }
    g.push({
      id: "mc_term_cursor",
      kind: "rect",
      x: Math.min(S + L - 12, S + 14 + E * Math.max(5, Math.round(a * 0.019))),
      y: R + 16 + x * $,
      width: Math.max(2, Math.round(a * 8e-3)),
      height: Math.max(10, Math.round(a * 0.032)),
      color: h,
      opacity: Math.max(0.45, 0.5 + c * 0.5)
    });
  }
  return g;
}
function Es(t) {
  const { templateId: e, timeSec: n, frameIndex: a, width: i, height: o, engine: r, params: s, signals: c } = t, l = Ts({
    templateId: e,
    width: i,
    height: o,
    params: s,
    signals: c
  }), u = Da(i, o, l);
  return {
    templateId: e,
    timeSec: n,
    frameIndex: a,
    progress: xe(c.railProgress),
    beatPulse: xe(c.beatPulse),
    width: i,
    height: o,
    alphaMode: "straight",
    engine: r,
    params: s,
    signalSnapshot: {
      headerReveal: Number(xe(c.headerReveal).toFixed(5)),
      bodyReveal: Number(xe(c.bodyReveal).toFixed(5)),
      highlightProgress: Number(xe(c.highlightProgress).toFixed(5)),
      beatPulse: Number(xe(c.beatPulse).toFixed(5)),
      railProgress: Number(xe(c.railProgress).toFixed(5)),
      kpiGrowth: Number(xe(c.kpiGrowth).toFixed(5)),
      activeStepProgress: Number(xe(c.activeStepProgress).toFixed(5)),
      terminalCharProgress: Number(xe(c.terminalCharProgress).toFixed(5))
    },
    drawOps: l,
    rgba: u
  };
}
function vd(t) {
  const e = Eo.parse(t.templateId), n = _s(e), a = Xt.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = Zn(t.width, 640, 64, 3840), o = Zn(t.height, 360, 64, 2160), r = Zn(t.fps, 30, 12, 120), s = Math.max(
    0,
    Math.min(a.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), c = Math.max(0, Math.round(s * r)), l = Ss(s, a.bpm, a.beatTimesSec), u = Rt(0), m = Rt(0), d = Rt(0), f = Rt(0), h = Rt(0), p = Rt(0), b = Rt(0);
  function* _() {
    yield* Ot(
      a.durationSec * 0.28,
      r,
      (I) => u(I)
    ), yield* Ot(
      a.durationSec * 0.44,
      r,
      (I) => m(I)
    ), yield* Ot(
      a.durationSec * 0.28,
      r,
      (I) => d(I)
    );
  }
  const w = _(), g = Ot(a.durationSec, r, (I) => f(I), (I) => xe(I)), k = Ot(a.durationSec * 0.85, r, (I) => h(I), ws), T = Ot(a.durationSec, r, (I) => p(I), (I) => xe(I)), D = Ot(a.durationSec * 0.95, r, (I) => b(I), (I) => xe(I));
  for (let I = 0; I <= c; I++)
    w.next(), g.next(), k.next(), T.next(), D.next();
  return Es({
    templateId: e,
    timeSec: s,
    frameIndex: c,
    width: i,
    height: o,
    engine: "ae-bridge-generator-fallback",
    params: a,
    signals: {
      headerReveal: u(),
      bodyReveal: m(),
      highlightProgress: d(),
      beatPulse: l,
      railProgress: f(),
      kpiGrowth: h(),
      activeStepProgress: p(),
      terminalCharProgress: b()
    }
  });
}
function Kt(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Jn(t) {
  const e = Kt(t);
  return 1 - Math.pow(1 - e, 3);
}
function Fe(t, e) {
  return { r: t.r, g: t.g, b: t.b, a: Math.round(Kt(e) * 255) };
}
function ii(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function yd(t) {
  const e = Ao.parse(t.scene), n = ii(t.width, 640, 64, 3840), a = ii(t.height, 360, 64, 2160), i = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), o = Kt(e.durationSec > 0 ? i / e.durationSec : 0), r = _e(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), s = { r: 10, g: 15, b: 28, a: 255 }, c = { r: 18, g: 26, b: 44, a: 235 }, l = { r: 248, g: 250, b: 252, a: 255 }, u = { r: 148, g: 163, b: 184, a: 235 }, m = { r: 52, g: 211, b: 153, a: 255 }, d = Math.round(n * 0.06), f = Math.round(a * 0.07), h = n - d * 2, p = a - f * 2, b = Jn(Kt(o / 0.22)), _ = [];
  let w = 0;
  const g = (M) => `${M}_${++w}`, k = Math.max(2, Math.round(n * 3e-3));
  _.push({
    kind: "rect",
    id: g("card_border"),
    x: d - k,
    y: f - k,
    width: h + k * 2,
    height: p + k * 2,
    cornerRadius: Math.round(Math.min(n, a) * 0.035),
    color: Fe(r, 0.55),
    opacity: Math.max(0.25, b)
  }), _.push({
    kind: "rect",
    id: g("card_bg"),
    x: d,
    y: f,
    width: h,
    height: p,
    cornerRadius: Math.round(Math.min(n, a) * 0.03),
    color: Fe(s, 0.88),
    opacity: Math.max(0.25, b)
  }), _.push({
    kind: "rect",
    id: g("progress_rail"),
    x: d + Math.round(h * 0.03),
    y: f + Math.round(p * 0.035),
    width: Math.max(8, Math.round(h * 0.94 * Math.max(0.08, o))),
    height: Math.max(3, Math.round(a * 0.012)),
    cornerRadius: 3,
    color: r,
    opacity: 0.96
  });
  const T = Math.max(14, Math.round(a * 0.062)), D = Math.max(10, Math.round(a * 0.03));
  _.push({
    kind: "text",
    id: g("title"),
    x: d + Math.round(h * 0.04),
    y: f + Math.round(p * 0.14),
    text: e.title,
    fontSize: T,
    color: l,
    align: "left",
    opacity: Math.max(0.35, b)
  }), e.subtitle.trim().length > 0 && _.push({
    kind: "text",
    id: g("subtitle"),
    x: d + Math.round(h * 0.04),
    y: f + Math.round(p * 0.22),
    text: e.subtitle,
    fontSize: D,
    color: u,
    align: "left",
    opacity: Math.max(0.3, b)
  });
  const I = d + Math.round(h * 0.04), A = f + Math.round(p * 0.29), S = Math.round(h * 0.92), R = Math.round(p * 0.62);
  if (e.templateId === "formula_derivation") {
    const M = e.equations.slice(0, 5), v = Math.max(1, M.length), P = Math.floor((R - (v - 1) * 10) / v), $ = Math.min(v - 1, Math.floor(o * v));
    for (let x = 0; x < v; x++) {
      const E = x / v, y = Jn(Kt((o - E * 0.72) / 0.28)), C = x === $, N = A + x * (P + 10), F = Math.round((1 - y) * 28);
      C && _.push({
        kind: "rect",
        id: g("eq_glow"),
        x: I + F - 2,
        y: N - 2,
        width: S + 4,
        height: P + 4,
        cornerRadius: 11,
        color: r,
        opacity: 0.72 * Math.max(0.15, y)
      }), _.push({
        kind: "rect",
        id: g("eq_row"),
        x: I + F,
        y: N,
        width: S,
        height: P,
        cornerRadius: 10,
        color: C ? Fe(r, 0.28) : c,
        opacity: Math.max(0.15, y)
      }), _.push({
        kind: "rect",
        id: g("eq_pill"),
        x: I + F + 12,
        y: N + Math.round(P * 0.24),
        width: Math.max(44, Math.round(S * 0.09)),
        height: Math.max(20, Math.round(P * 0.52)),
        cornerRadius: 6,
        color: C ? r : Fe(r, 0.35),
        opacity: Math.max(0.18, y)
      }), _.push({
        kind: "text",
        id: g("eq_step_num"),
        x: I + F + 20,
        y: N + Math.round(P * 0.6),
        text: `S${x + 1}`,
        fontSize: Math.max(11, Math.round(P * 0.34)),
        color: C ? s : l,
        align: "left",
        opacity: Math.max(0.18, y)
      }), _.push({
        kind: "text",
        id: g("eq_expr"),
        x: I + F + Math.max(66, Math.round(S * 0.13)),
        y: N + Math.round(P * 0.62),
        text: M[x],
        fontSize: Math.max(13, Math.round(P * 0.4)),
        color: l,
        align: "left",
        opacity: Math.max(0.18, y)
      });
      const O = e.steps[x];
      O && _.push({
        kind: "text",
        id: g("eq_note"),
        x: I + F + S - 14,
        y: N + Math.round(P * 0.6),
        text: O,
        fontSize: Math.max(10, Math.round(P * 0.28)),
        color: C ? r : u,
        align: "right",
        opacity: Math.max(0.18, y)
      });
    }
  } else if (e.templateId === "vector_coordinate_transform") {
    const M = I + Math.round(S * 0.5), v = A + Math.round(R * 0.54), P = Math.min(S, R) * 0.19, $ = Jn(o), x = e.matrixValues[0]?.[0] ?? 2, E = e.matrixValues[0]?.[1] ?? 0.5, y = e.matrixValues[1]?.[0] ?? 0, C = e.matrixValues[1]?.[1] ?? 1.5, N = 1 + (x - 1) * $, F = 0 + E * $, O = 0 + y * $, B = 1 + (C - 1) * $;
    _.push({
      kind: "rect",
      id: g("vec_box"),
      x: I,
      y: A,
      width: S,
      height: R,
      cornerRadius: 10,
      color: c,
      opacity: 0.92
    });
    for (let q = -3; q <= 3; q++) {
      const ge = M + Math.round(q * P);
      ge > I + 6 && ge < I + S - 6 && _.push({
        kind: "rect",
        id: g("grid_v"),
        x: ge,
        y: A + 8,
        width: q === 0 ? 2 : 1,
        height: R - 16,
        color: q === 0 ? Fe(u, 0.7) : Fe(u, 0.24),
        opacity: 1
      });
      const le = v - Math.round(q * P * 0.72);
      le > A + 8 && le < A + R - 8 && _.push({
        kind: "rect",
        id: g("grid_h"),
        x: I + 8,
        y: le,
        width: S - 16,
        height: q === 0 ? 2 : 1,
        color: q === 0 ? Fe(u, 0.7) : Fe(u, 0.24),
        opacity: 1
      });
    }
    const W = (q, ge, le, pe) => {
      const se = Math.max(I + 18, Math.min(I + S - 18, M + q * P)), ee = Math.max(A + 18, Math.min(A + R - 18, v - ge * P * 0.72)), mt = 10;
      for (let Ne = 1; Ne <= mt; Ne++) {
        const vt = Ne / mt, z = M + (se - M) * vt, Z = v + (ee - v) * vt;
        _.push({
          kind: "rect",
          id: g("vec_seg"),
          x: Math.round(z - 4),
          y: Math.round(Z - 4),
          width: 8,
          height: 8,
          cornerRadius: 4,
          color: le,
          opacity: 0.92
        });
      }
      _.push({
        kind: "rect",
        id: g("vec_tip_rim"),
        x: Math.round(se - 9),
        y: Math.round(ee - 9),
        width: 18,
        height: 18,
        cornerRadius: 9,
        color: l,
        opacity: 0.95
      }), _.push({
        kind: "rect",
        id: g("vec_tip"),
        x: Math.round(se - 7),
        y: Math.round(ee - 7),
        width: 14,
        height: 14,
        cornerRadius: 7,
        color: le,
        opacity: 1
      }), _.push({
        kind: "text",
        id: g("vec_lbl"),
        x: Math.round(se + 12),
        y: Math.round(ee + 4),
        text: pe,
        fontSize: Math.max(12, Math.round(a * 0.036)),
        color: le,
        align: "left",
        opacity: 1
      });
    };
    W(N, O, r, `i'(${N.toFixed(1)}, ${O.toFixed(1)})`), W(F, B, m, `j'(${F.toFixed(1)}, ${B.toFixed(1)})`);
    const Y = N * B - F * O;
    _.push({
      kind: "text",
      id: g("vec_det"),
      x: I + 14,
      y: A + 26,
      text: `det(A) = ${Y.toFixed(2)}  |  t=${i.toFixed(2)}s`,
      fontSize: Math.max(12, Math.round(a * 0.034)),
      color: l,
      align: "left",
      opacity: 1
    });
  } else if (e.templateId === "architecture_data_flow") {
    const M = e.nodes.length > 0 ? e.nodes.slice(0, 6) : [
      { id: "n1", label: "输入" },
      { id: "n2", label: "处理" },
      { id: "n3", label: "输出" }
    ], v = M.length, P = Math.max(14, Math.round(S * 0.04)), $ = Math.floor((S - P * (v - 1)) / v), x = Math.round(R * 0.44), E = A + Math.round((R - x) * 0.45), y = o * Math.max(1, v - 1);
    for (let N = 0; N < v; N++) {
      const F = I + N * ($ + P), O = y >= N - 0.35, B = Math.abs(y - N) < 0.55;
      if (N < v - 1) {
        const W = F + $, Y = E + Math.round(x * 0.5) - 2;
        if (_.push({
          kind: "rect",
          id: g("arch_edge"),
          x: W,
          y: Y,
          width: P,
          height: 4,
          cornerRadius: 2,
          color: y >= N ? Fe(r, 0.85) : Fe(u, 0.35),
          opacity: 1
        }), y >= N && y <= N + 1) {
          const q = Kt(y - N);
          _.push({
            kind: "rect",
            id: g("arch_pkt"),
            x: Math.round(W + q * Math.max(4, P - 10)),
            y: Y - 5,
            width: 14,
            height: 14,
            cornerRadius: 7,
            color: m,
            opacity: 1
          });
        }
      }
      B && _.push({
        kind: "rect",
        id: g("arch_node_rim"),
        x: F - 3,
        y: E - 3,
        width: $ + 6,
        height: x + 6,
        cornerRadius: 14,
        color: r,
        opacity: 0.85
      }), _.push({
        kind: "rect",
        id: g("arch_node"),
        x: F,
        y: E,
        width: $,
        height: x,
        cornerRadius: 12,
        color: B ? Fe(r, 0.82) : c,
        opacity: 0.96
      }), _.push({
        kind: "text",
        id: g("arch_lbl"),
        x: F + Math.round($ * 0.5),
        y: E + Math.round(x * 0.54),
        text: M[N].label,
        fontSize: Math.max(12, Math.round(a * 0.038)),
        color: O ? l : u,
        align: "center",
        opacity: 1
      });
    }
    const C = e.edges.slice(0, 4).map((N) => `${N.from}->${N.to}${N.label ? `(${N.label})` : ""}`).join("   ·   ");
    C && _.push({
      kind: "text",
      id: g("arch_legend"),
      x: I + Math.round(S * 0.5),
      y: A + R - 8,
      text: C,
      fontSize: Math.max(10, Math.round(a * 0.028)),
      color: r,
      align: "center",
      opacity: 0.92
    });
  } else {
    const M = e.matrixValues.slice(0, 5), v = Math.max(1, M.length), P = Math.max(1, Math.min(5, M[0]?.length ?? 1)), $ = v * P, x = Math.min($ - 1, Math.floor(o * $)), E = Math.round(S * 0.64), y = Math.round(R * 0.84), C = 8, N = Math.floor((E - C * (P - 1)) / P), F = Math.floor((y - C * (v - 1)) / v), O = I + 12, B = A + Math.round((R - y) * 0.5);
    _.push({
      kind: "rect",
      id: g("mat_bracket_l"),
      x: O - 10,
      y: B - 4,
      width: 4,
      height: y + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    }), _.push({
      kind: "rect",
      id: g("mat_bracket_r"),
      x: O + E + 6,
      y: B - 4,
      width: 4,
      height: y + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    });
    for (let pe = 0; pe < v; pe++) {
      const se = M[pe] ?? [];
      for (let ee = 0; ee < P; ee++) {
        const mt = pe * P + ee, Ne = se[ee] ?? 0, vt = mt === x, z = mt <= x, Z = O + ee * (N + C), J = B + pe * (F + C);
        vt && _.push({
          kind: "rect",
          id: g("mat_cell_rim"),
          x: Z - 2,
          y: J - 2,
          width: N + 4,
          height: F + 4,
          cornerRadius: 9,
          color: r,
          opacity: 0.9
        }), _.push({
          kind: "rect",
          id: g("mat_cell"),
          x: Z,
          y: J,
          width: N,
          height: F,
          cornerRadius: 8,
          color: vt ? Fe(r, 0.36) : z ? c : Fe(c, 0.65),
          opacity: 1
        }), _.push({
          kind: "text",
          id: g("mat_val"),
          x: Z + Math.round(N * 0.5),
          y: J + Math.round(F * 0.62),
          text: Number.isInteger(Ne) ? String(Ne) : Ne.toFixed(2),
          fontSize: Math.max(12, Math.round(F * 0.42)),
          color: vt ? l : z ? r : u,
          align: "center",
          opacity: 1
        });
      }
    }
    const W = O + E + 24, Y = Math.max(80, I + S - W), q = e.steps.slice(0, 4), ge = Math.min(
      Math.max(0, q.length - 1),
      Math.floor(o * Math.max(1, q.length))
    ), le = Math.max(26, Math.round(y / Math.max(1, q.length)) - 8);
    for (let pe = 0; pe < q.length; pe++) {
      const se = B + pe * Math.round(y / Math.max(1, q.length)), ee = pe === ge;
      _.push({
        kind: "rect",
        id: g("mat_step"),
        x: W,
        y: se,
        width: Y,
        height: le,
        cornerRadius: 8,
        color: ee ? Fe(r, 0.3) : Fe(c, 0.8),
        opacity: 1
      }), _.push({
        kind: "text",
        id: g("mat_step_lbl"),
        x: W + 10,
        y: se + Math.round(le * 0.62),
        text: `${pe + 1}. ${q[pe]}`,
        fontSize: Math.max(11, Math.round(a * 0.032)),
        color: ee ? l : u,
        align: "left",
        opacity: 1
      });
    }
  }
  const L = Da(n, a, _);
  return {
    templateId: e.templateId,
    timeSec: i,
    progress: o,
    width: n,
    height: a,
    alphaMode: "straight",
    engine: "builtin_offline_math_explainer",
    scene: e,
    drawOps: _,
    rgba: L
  };
}
function oi(t, e) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_${n}`); )
    n += 1;
  const a = `${e}_${n}`;
  return t.add(a), a;
}
function As(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tracks)
    for (const a of n.clips)
      for (const i of a.takes)
        e.add(i.id);
  return e;
}
function Md(t) {
  const { project: e, clipId: n, expectedProjectRevision: a, actor: i, applyMode: o } = t;
  if (a !== e.revision)
    return {
      ok: !1,
      code: "REVISION_CONFLICT",
      currentRevision: e.revision,
      message: `Expected project revision ${a}, but current revision is ${e.revision}.`
    };
  if (i === "orca-plugin" && o === "commit")
    return {
      ok: !1,
      code: "UNAUTHORIZED_APPLY",
      currentRevision: e.revision,
      message: "Actor 'orca-plugin' cannot directly commit AE round-trip mutations; use applyMode='propose_only' and require human confirmation."
    };
  const r = Gt.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = de(e), l = de(e);
  let u = null, m = null;
  for (const T of l.tracks) {
    const D = T.clips.find((I) => I.id === n);
    if (D) {
      u = T.id, m = D;
      break;
    }
  }
  if (!m || !u)
    return {
      ok: !1,
      code: "CLIP_NOT_FOUND",
      currentRevision: e.revision,
      message: `Clip '${n}' was not found in project '${e.id}'.`
    };
  const d = As(l), f = m.takes.map(
    (T) => T.status === "active" ? { ...T, status: "candidate" } : { ...T }
  );
  if (f.length === 0) {
    const T = oi(
      d,
      `take_${m.id}_original`
    );
    f.push({
      id: T,
      clipId: m.id,
      providerId: "comfyui",
      label: `Original Media (${m.name})`,
      status: "candidate",
      mediaRef: de(m.mediaRef),
      createdAt: e.updatedAt
    });
  }
  const h = oi(
    d,
    t.renderTakeId ?? `take_ae_${r.compId}`
  ), p = t.renderTakeLabel ?? `AE Bridge (${r.executionMode}${r.isMock ? " · MOCK" : ""})`, b = {
    uri: r.outputUri,
    kind: "generated",
    mimeType: "video/quicktime",
    metadata: {
      aeCompRef: r
    }
  }, _ = {
    id: h,
    clipId: m.id,
    providerId: r.isMock ? "mock" : "comfyui",
    label: p,
    status: "active",
    mediaRef: de(b),
    createdAt: r.renderedAt
  };
  f.push(_);
  const w = m.metadata ?? {}, g = w.originalMediaRef ?? de(m.mediaRef);
  if (m.takes = f, m.activeTakeId = h, m.mediaRef = b, m.metadata = {
    ...w,
    originalMediaRef: g,
    aeCompRef: r
  }, o === "propose_only")
    return {
      ok: !0,
      applied: !1,
      project: c,
      proposal: {
        clipId: m.id,
        trackId: u,
        expectedProjectRevision: a,
        proposedTakeId: h,
        proposedClip: de(m),
        provenance: r
      }
    };
  if (!Number.isSafeInteger(l.revision + 1) || l.revision + 1 >= Number.MAX_SAFE_INTEGER)
    throw new RangeError(
      `Project revision ${l.revision} cannot be safely incremented.`
    );
  l.revision = e.revision + 1, l.updatedAt = s;
  const k = Aa(l);
  return k.valid ? {
    ok: !0,
    applied: !0,
    project: l,
    previousProject: c,
    trackId: u,
    clipId: m.id,
    takeId: h,
    provenance: r
  } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    currentRevision: e.revision,
    message: `AE round-trip commit violated project invariants: ${k.issues.map((T) => `${T.code}@${T.path}: ${T.message}`).join("; ")}`
  };
}
const ri = bt({
  id: "dcc.adobe.after-effects",
  version: Xr,
  displayName: "Adobe After Effects 4-Tier Bridge",
  description: "4-tier After Effects DCC connector with local aerender, zero-AE Tier 2 Native Motion & Lottie engine, Tier 3 AI VFX remediation, and Tier 4 Remote AE Node transport.",
  kind: "dcc-bridge",
  capabilities: [
    "dcc:ae-bridge",
    "dcc:comp-roundtrip",
    "dcc:motion-graphics",
    "dcc:vfx-render",
    "dcc:host-ipc"
  ],
  sandbox: {
    networkHosts: ["localhost", "127.0.0.1"],
    filesystemRoots: ["/Applications", "/tmp"],
    requiresHostBinary: !1,
    secretEnvVars: []
  },
  fallbackStrategy: "native_webgpu",
  isMock: !1
});
function Cs() {
  return {
    status: "not_installed",
    platform: "browser",
    aerenderPath: null,
    version: null,
    installedPlugins: [],
    probeDurationMs: 0,
    diagnostics: {
      reason: "Browser runtime has no local aerender binary; Tier 2 Native Motion is active."
    }
  };
}
function Rs(t) {
  return /^https?:\/\/([^/?#]+)/i.exec(t.trim())?.[1] ?? null;
}
class xd {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? Cs, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? Rs(this.remoteNodeConfig.endpoint) : null, a = ri.sandbox, i = [
      .../* @__PURE__ */ new Set([
        ...a.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], o = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = bt({
      ...ri,
      ...e.manifestOverrides,
      isMock: e.manifestOverrides?.isMock ?? !!e.localRunner?.isMock,
      sandbox: {
        ...a,
        ...e.manifestOverrides?.sandbox,
        networkHosts: i,
        secretEnvVars: o
      }
    });
  }
  async healthCheck(e) {
    const n = this.now(), a = await this.discoverHostFn();
    let i = null;
    this.remoteTransport && !e.signal.aborted && (i = (await this.remoteTransport.healthCheck(e.signal)).healthy);
    const o = a.status === "ready" && a.aerenderPath !== null, r = o || i === !0 ? "ready" : "degraded", s = [];
    return o || (s.push(
      "Local Adobe After Effects was not found; Tier 2 Native Motion & Lottie engine is active for zero-AE rendering."
    ), i || s.push(
      "Configure a Tier 4 Remote AE Render Node or install Adobe After Effects locally to render binary .aep projects or proprietary AE plugins."
    )), Ae(this.manifest.id, {
      connectorId: this.manifest.id,
      status: r,
      latencyMs: Math.max(0, this.now() - n),
      checkedAt: new Date(this.now()).toISOString(),
      diagnostics: {
        localAeStatus: a.status,
        localAeVersion: a.version,
        installedPluginCount: a.installedPlugins.length,
        tier2NativeMotionReady: !0,
        remoteNodeHealthy: i,
        activeDefaultTier: o ? "local_aerender" : i ? "remote_ae_node" : "native_motion_webgpu"
      },
      remediationHints: s
    });
  }
  async invoke(e, n) {
    if (n.signal.aborted)
      throw new G(
        "ABORTED",
        "After Effects bridge invocation was aborted before start.",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = Xi.parse(e.template), i = await this.discoverHostFn(), o = is({
      template: a,
      hostDiscovery: i,
      remoteNode: this.remoteNodeConfig,
      preferredMode: e.preferredMode,
      allowAiVfxFallback: e.allowAiVfxFallback,
      hasNativeFallbackMapping: e.hasNativeFallbackMapping ?? !0
    });
    if (e.operation === "plan_route" || !o.canExecute || !o.selectedMode)
      return Object.freeze({
        executed: !1,
        hostDiscovery: i,
        route: o,
        provenance: null,
        isMock: this.manifest.isMock,
        warnings: o.warnings
      });
    const r = e.jobId ?? `ae_job_${n.requestId}`, s = new Date(this.now()).toISOString(), c = e.params ?? {};
    if (o.selectedMode === "local_aerender") {
      if (!this.localRunner)
        throw new ht(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!i.aerenderPath)
        throw new ht(
          "INVALID_AE_BINARY_PATH",
          "Tier 1 local_aerender selected without a valid aerender binary path."
        );
      const u = await this.localRunner.render({
        jobId: r,
        aerenderPath: i.aerenderPath,
        template: a,
        params: c,
        outputPath: e.outputPath ?? `/tmp/${r}.mov`,
        signal: n.signal,
        onProgress: (d, f) => {
          n.onProgress?.({
            progress: d,
            stage: "local_aerender",
            message: f,
            isMock: this.localRunner?.isMock
          });
        }
      }), m = Gt.parse({
        compId: r,
        templateId: a.id,
        templateFormat: a.format,
        executionMode: "local_aerender",
        fidelity: u.isMock ? "mock_render" : "exact_ae_render",
        isMock: u.isMock,
        projectPath: a.sourcePath,
        compName: a.compName ?? a.name,
        outputUri: u.outputUri,
        paramValues: c,
        renderedAt: s,
        warnings: [...o.warnings, ...u.warnings]
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: i,
        route: o,
        provenance: m,
        isMock: u.isMock,
        warnings: Object.freeze([...o.warnings, ...u.warnings])
      });
    }
    if (o.selectedMode === "native_motion_webgpu") {
      n.onProgress?.({
        progress: 0.25,
        stage: "native_motion_webgpu",
        message: `Evaluating Tier 2 motion frame for '${a.id}'`,
        isMock: !1
      });
      const u = e.previewFrameIndex ?? 12;
      if (a.format === "lottie_json") {
        if (e.lottieDocument === void 0)
          throw new ht(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const h = fs(e.lottieDocument), p = {}, b = {};
        for (const [g, k] of Object.entries(c))
          typeof k == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(k.trim()) ? b[g] = k : p[g] = k);
        const _ = hs(h, u, {
          textOverrides: p,
          colorOverrides: b,
          width: e.width,
          height: e.height
        });
        n.onProgress?.({
          progress: 1,
          stage: "native_motion_webgpu",
          message: "Lottie frame evaluation complete",
          isMock: !1
        });
        const w = Gt.parse({
          compId: r,
          templateId: a.id,
          templateFormat: a.format,
          executionMode: "native_motion_webgpu",
          fidelity: "native_motion_exact",
          isMock: !1,
          compName: h.name,
          outputUri: `ovs://native-motion/lottie/${encodeURIComponent(r)}.rgba`,
          paramValues: c,
          renderedAt: s,
          warnings: [...o.warnings]
        });
        return Object.freeze({
          executed: !0,
          hostDiscovery: i,
          route: o,
          provenance: w,
          lottieFrame: _,
          isMock: !1,
          warnings: o.warnings
        });
      }
      const m = a.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : Ki(a.id)?.id ?? "ovs_tpl_kinetic_title", d = ms({
        templateId: m,
        frameIndex: u,
        width: e.width ?? a.width,
        height: e.height ?? a.height,
        fps: a.fps,
        durationSec: a.durationSec,
        params: c
      });
      n.onProgress?.({
        progress: 1,
        stage: "native_motion_webgpu",
        message: "Tier 2 Native Motion frame evaluation complete",
        isMock: !1
      });
      const f = Gt.parse({
        compId: r,
        templateId: a.id,
        templateFormat: a.format,
        executionMode: "native_motion_webgpu",
        fidelity: o.fidelity ?? "native_motion_exact",
        isMock: !1,
        compName: m,
        outputUri: `ovs://native-motion/${encodeURIComponent(m)}/${encodeURIComponent(r)}.rgba`,
        paramValues: d.resolvedParams,
        renderedAt: s,
        warnings: [...o.warnings],
        ...e.mappedParams ? { mappedParams: [...e.mappedParams] } : {},
        ...e.unmappedParams ? { unmappedParams: [...e.unmappedParams] } : {}
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: i,
        route: o,
        provenance: f,
        nativeFrame: d,
        isMock: !1,
        warnings: o.warnings
      });
    }
    if (o.selectedMode === "remote_ae_node") {
      if (!this.remoteTransport)
        throw new ht(
          "REMOTE_AE_NODE_UNREACHABLE",
          "Tier 4 remote_ae_node selected, but no RemoteAeTransport was configured."
        );
      n.onProgress?.({
        progress: 0.2,
        stage: "remote_ae_node",
        message: `Submitting job '${r}' to Remote AE Node`,
        isMock: !1
      });
      const u = await this.remoteTransport.submitJob(
        {
          jobId: r,
          templateId: a.id,
          templateFormat: a.format,
          compName: a.compName ?? a.name,
          params: c,
          width: e.width ?? a.width,
          height: e.height ?? a.height,
          fps: a.fps,
          durationSec: a.durationSec
        },
        n.signal
      );
      n.onProgress?.({
        progress: 1,
        stage: "remote_ae_node",
        message: `Remote AE job '${u.jobId}' ${u.status}`,
        isMock: !1
      });
      const m = Gt.parse({
        compId: u.jobId,
        templateId: a.id,
        templateFormat: a.format,
        executionMode: "remote_ae_node",
        fidelity: "exact_ae_render",
        isMock: !1,
        compName: a.compName ?? a.name,
        outputUri: u.outputUri,
        paramValues: c,
        renderedAt: s,
        warnings: [...o.warnings, ...u.warnings]
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: i,
        route: o,
        provenance: m,
        isMock: !1,
        warnings: Object.freeze([...o.warnings, ...u.warnings])
      });
    }
    n.onProgress?.({
      progress: 1,
      stage: "ai_vfx_and_ffmpeg",
      message: "Prepared Tier 3 AI VFX + FFmpeg proxy job descriptor",
      isMock: !1
    });
    const l = Gt.parse({
      compId: r,
      templateId: a.id,
      templateFormat: a.format,
      executionMode: "ai_vfx_and_ffmpeg",
      fidelity: "ai_vfx_proxy",
      isMock: !1,
      compName: a.compName ?? a.name,
      outputUri: `ovs://ai-vfx-ffmpeg/${encodeURIComponent(r)}.mov`,
      paramValues: c,
      renderedAt: s,
      warnings: [...o.warnings]
    });
    return Object.freeze({
      executed: !0,
      hostDiscovery: i,
      route: o,
      provenance: l,
      isMock: !1,
      warnings: o.warnings
    });
  }
  async dispose() {
    this.localRunner?.dispose && await this.localRunner.dispose();
  }
}
const Je = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), to = me({
  width: X().int().positive(),
  height: X().int().positive()
}), Os = Oe([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), no = me({
  request: Pn,
  batchId: U().min(1).optional(),
  variantId: U().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: Ie().optional()
}), fa = me({
  jobId: U().min(1),
  providerId: Ea,
  modelName: U().min(1),
  assetUri: U().min(1),
  thumbnailUri: U().min(1).optional(),
  mimeType: U().min(1),
  mediaKind: Oe(["video", "image", "generated"]),
  seed: X().int(),
  latencyMs: X().finite().nonnegative(),
  costEstimateUsd: X().finite().nonnegative(),
  resolution: to,
  durationSeconds: X().finite().positive(),
  fps: X().finite().positive(),
  isMock: Ie(),
  executionMode: Os,
  warnings: ue(U()).default([]),
  completedAt: U().min(1)
});
function ha() {
  return globalThis;
}
class ao {
  _aborted = !1;
  _reason = void 0;
  listeners = /* @__PURE__ */ new Map();
  signal;
  constructor() {
    const e = this;
    this.signal = {
      get aborted() {
        return e._aborted;
      },
      get reason() {
        return e._reason;
      },
      addEventListener(n, a, i) {
        if (n === "abort") {
          if (e._aborted) {
            a();
            return;
          }
          e.listeners.set(a, !!i?.once);
        }
      },
      removeEventListener(n, a) {
        n === "abort" && e.listeners.delete(a);
      }
    };
  }
  abort(e) {
    if (this._aborted) return;
    this._aborted = !0, this._reason = e;
    const n = [...this.listeners.keys()];
    this.listeners.clear();
    for (const a of n)
      try {
        a();
      } catch {
      }
  }
}
function Fa(t) {
  const e = new ao();
  if (!t)
    return { controller: e, dispose: () => {
    } };
  const n = () => {
    e.abort(t.reason ?? "aborted");
  };
  return t.aborted ? (n(), { controller: e, dispose: () => {
  } }) : (t.addEventListener?.("abort", n, { once: !0 }), {
    controller: e,
    dispose: () => {
      t.removeEventListener?.("abort", n);
    }
  });
}
function Ua(t, e, n) {
  if (e?.aborted)
    return Promise.reject(n());
  const a = Math.max(0, Math.floor(t));
  if (a === 0)
    return Promise.resolve();
  const i = ha(), o = i.setTimeout;
  return typeof o != "function" ? Promise.resolve() : new Promise((r, s) => {
    let c = !1, l;
    const u = () => {
      l !== void 0 && (i.clearTimeout?.(l), l = void 0), e?.removeEventListener?.("abort", m);
    }, m = () => {
      c || (c = !0, u(), s(n()));
    };
    e?.addEventListener?.("abort", m, { once: !0 }), l = o(() => {
      c || (c = !0, u(), r());
    }, a);
  });
}
function lt(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Et(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const a = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return lt(a) % 9e5 + 1e5;
}
function Qe(t, e) {
  const n = e === "flux";
  switch (t) {
    case "9:16":
      return n ? { width: 1024, height: 1792 } : { width: 1080, height: 1920 };
    case "1:1":
      return n ? { width: 1024, height: 1024 } : { width: 1080, height: 1080 };
    case "4:5":
      return n ? { width: 1024, height: 1280 } : { width: 1080, height: 1350 };
    case "2.39:1":
      return n ? { width: 1536, height: 640 } : { width: 1920, height: 804 };
    case "16:9":
    default:
      return n ? { width: 1792, height: 1024 } : { width: 1920, height: 1080 };
  }
}
function Ns(t) {
  return `${t.width}x${t.height}`;
}
function $s(t, e, n) {
  const a = new ao();
  let i = !1, o = !1, r, s;
  const c = () => {
    if (a.signal.aborted) return;
    o = !0;
    const d = n("aborted");
    a.abort(d), s?.(d);
  }, l = () => {
    if (a.signal.aborted) return;
    i = !0;
    const d = n("timeout");
    a.abort(d), s?.(d);
  };
  if (t?.aborted)
    c();
  else {
    t?.addEventListener?.("abort", c, {
      once: !0
    });
    const f = ha().setTimeout;
    typeof f == "function" && Number.isFinite(e) && e > 0 && (r = f(l, e));
  }
  const u = () => {
    r !== void 0 && (ha().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", c), s = void 0;
  }, m = (d) => a.signal.aborted ? (d.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((f, h) => {
    let p = !1;
    s = (b) => {
      p || (p = !0, h(b));
    }, d.then(
      (b) => {
        p || (p = !0, f(b));
      },
      (b) => {
        p || (p = !0, h(b));
      }
    );
  });
  return {
    signal: a.signal,
    isTimedOut: () => i,
    isParentAborted: () => o,
    raceAbort: m,
    dispose: u
  };
}
function In(t, e = [], n = []) {
  const a = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return Te(t, a);
}
function si(t, e) {
  if (!t || t.trim().length === 0)
    return { valid: !1, reason: "Endpoint URL is empty or not configured." };
  const n = t.trim();
  if (!/^https?:\/\//i.test(n))
    return {
      valid: !1,
      reason: "Endpoint URL must start with ovs-offline:// or ovs-offline://."
    };
  if ((n.replace(/^https?:\/\//i, "").split(/[/?#]/)[0] ?? "").includes("@"))
    return {
      valid: !1,
      reason: "Endpoint URL must not embed credentials (user:pass@host); supply secrets via environment variables only."
    };
  const i = Ui(n);
  return i ? e.length > 0 && !da(n, e) ? {
    valid: !1,
    reason: `Endpoint host '${i.host}${i.port ? `:${i.port}` : ""}' is outside the connector sandbox networkHosts allowlist.`
  } : {
    valid: !0,
    host: i.port ? `${i.host}:${i.port}` : i.host
  } : {
    valid: !1,
    reason: "Endpoint URL contains an invalid host or port."
  };
}
class hn {
  id;
  providerId;
  displayName;
  modelName;
  endpointUrl;
  capabilities;
  manifest;
  isMock;
  descriptor;
  defaultMockMode;
  mockLatencyMs;
  nowFn;
  // Private fields so credentials/transports are never enumerable or JSON-serialized.
  #t;
  #e;
  #n = /* @__PURE__ */ new Map();
  #i = 0;
  #a = !1;
  constructor(e, n = {}) {
    this.descriptor = e, this.id = e.providerId, this.providerId = e.providerId, this.displayName = e.displayName, this.modelName = n.modelName?.trim() || e.defaultModelName, this.endpointUrl = n.endpointUrl !== void 0 ? n.endpointUrl.trim() || null : e.defaultEndpointUrl, this.capabilities = Object.freeze({
      ...e.providerCapabilities,
      ...n.capabilities ?? {}
    }), this.defaultMockMode = !!n.mockMode, this.isMock = this.defaultMockMode, this.mockLatencyMs = Math.max(0, n.mockLatencyMs ?? 0), this.nowFn = n.now ?? (() => Date.now()), this.#t = n.secretLookup, this.#e = n.transport;
    const a = Array.from(
      /* @__PURE__ */ new Set([
        ...e.defaultNetworkHosts,
        ...n.allowedNetworkHosts ?? []
      ])
    );
    this.manifest = bt({
      id: e.connectorId,
      version: e.version,
      displayName: e.displayName,
      description: e.description,
      kind: "ai-provider",
      capabilities: [...e.capabilities],
      sandbox: this.defaultMockMode ? {
        networkHosts: [],
        filesystemRoots: [],
        requiresHostBinary: !1,
        secretEnvVars: []
      } : {
        networkHosts: a,
        filesystemRoots: [],
        requiresHostBinary: e.requiresHostBinary,
        secretEnvVars: [...e.secretEnvVars]
      },
      fallbackStrategy: this.defaultMockMode ? "none" : e.fallbackStrategy,
      ...!this.defaultMockMode && e.fallbackConnectorId !== void 0 ? { fallbackConnectorId: e.fallbackConnectorId } : {},
      isMock: this.defaultMockMode,
      providerId: e.providerId
    });
  }
  /**
   * Guarantees zero secret or transport leakage if an adapter is serialized.
   */
  toJSON() {
    return {
      connectorId: this.manifest.id,
      providerId: this.providerId,
      displayName: this.displayName,
      modelName: this.modelName,
      isMock: this.isMock,
      capabilities: this.capabilities,
      sandboxNetworkHosts: this.manifest.sandbox.networkHosts,
      requiredSecretEnvVars: this.manifest.sandbox.secretEnvVars
    };
  }
  estimateCostUsd(e) {
    const n = this.descriptor.flatCostUsd + this.descriptor.costPerSecondUsd * e.durationSeconds;
    return Math.round(n * 1e3) / 1e3;
  }
  hasDeclaredSecret(e, n) {
    if (n && n.hasSecretEnv(e))
      return !0;
    const a = this.#t?.(e);
    return typeof a == "string" && a.trim().length > 0;
  }
  readDeclaredSecret(e, n) {
    const a = n?.getSecretEnv(e);
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
    const i = this.#t?.(e);
    if (typeof i == "string" && i.trim().length > 0)
      return i.trim();
  }
  collectActiveSecrets(e) {
    const n = [];
    for (const a of this.manifest.sandbox.secretEnvVars) {
      const i = this.readDeclaredSecret(a, e);
      i && n.push(i);
    }
    return n;
  }
  buildRedactionContext(e) {
    const n = e ?? this.collectActiveSecrets();
    return {
      secretEnvVars: this.descriptor.secretEnvVars,
      ...n.length > 0 ? { secretValues: n } : {}
    };
  }
  async healthCheck(e) {
    const n = this.nowFn(), a = new Date(n).toISOString(), i = this.buildRedactionContext();
    if (this.#a)
      return Ae(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "unavailable",
          latencyMs: 0,
          checkedAt: a,
          diagnostics: { disposed: !0, providerId: this.providerId },
          remediationHints: [
            `Recreate or re-register '${this.displayName}' before invoking.`
          ]
        },
        i
      );
    if (e.signal.aborted)
      return Ae(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "unavailable",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: a,
          diagnostics: { aborted: !0, providerId: this.providerId },
          remediationHints: ["Health check was cancelled before completion."]
        },
        i
      );
    if (this.defaultMockMode)
      return Ae(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "ready",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: new Date(this.nowFn()).toISOString(),
          diagnostics: {
            providerId: this.providerId,
            modelName: this.modelName,
            isMock: !0,
            mockMode: !0
          },
          remediationHints: []
        },
        i
      );
    const o = si(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!o.valid)
      return Ae(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "misconfigured",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: a,
          diagnostics: {
            providerId: this.providerId,
            endpointValid: !1,
            reason: o.reason ?? "Invalid endpoint configuration"
          },
          remediationHints: [
            o.reason ?? `Configure a valid endpoint URL for '${this.displayName}'.`,
            "Or select MockSandboxProvider for deterministic offline testing."
          ]
        },
        i
      );
    const r = this.manifest.sandbox.secretEnvVars.filter(
      (s) => !this.hasDeclaredSecret(s, e)
    );
    if (r.length > 0)
      return Ae(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "misconfigured",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: a,
          diagnostics: {
            providerId: this.providerId,
            endpointHost: o.host ?? null,
            missingSecretCount: r.length,
            mockModeConfigured: this.defaultMockMode
          },
          remediationHints: [
            `Set ${r.join(", ")} in your local environment (never store API keys in ProjectDocument or logs).`,
            "Use MockSandboxProvider or explicit mockMode: true for deterministic offline generation."
          ]
        },
        i
      );
    if (this.manifest.sandbox.requiresHostBinary && !await e.isHostBinaryAvailable())
      return Ae(
        this.manifest.id,
        {
          connectorId: this.manifest.id,
          status: "unavailable",
          latencyMs: Math.max(0, this.nowFn() - n),
          checkedAt: a,
          diagnostics: {
            providerId: this.providerId,
            endpointHost: o.host ?? null,
            hostBinaryAvailable: !1
          },
          remediationHints: [
            `Start local ${this.displayName} server at ${this.endpointUrl ?? "http://127.0.0.1:8188"}.`,
            "Or select MockSandboxProvider for deterministic offline testing."
          ]
        },
        i
      );
    if (this.descriptor.healthProbePath && this.endpointUrl) {
      if (!this.#e)
        return Ae(
          this.manifest.id,
          {
            connectorId: this.manifest.id,
            status: "unavailable",
            latencyMs: Math.max(0, this.nowFn() - n),
            checkedAt: new Date(this.nowFn()).toISOString(),
            diagnostics: {
              providerId: this.providerId,
              endpointHost: o.host ?? null,
              transportConfigured: !1,
              probePath: this.descriptor.healthProbePath
            },
            remediationHints: [
              `Start local ${this.displayName} server at ${this.endpointUrl} and configure an AiHttpTransport to verify ${this.descriptor.healthProbePath}.`,
              "Or select MockSandboxProvider / mockMode: true for deterministic offline testing."
            ]
          },
          i
        );
      try {
        const s = `${this.endpointUrl.replace(/\/+$/, "")}${this.descriptor.healthProbePath}`, c = await this.#e({
          method: "GET",
          url: s,
          headers: { Accept: "application/json" },
          signal: e.signal,
          timeoutMs: e.timeoutMs
        }), l = Math.max(0, this.nowFn() - n);
        if (!c.ok) {
          const u = c.status === 401 || c.status === 403;
          return Ae(
            this.manifest.id,
            {
              connectorId: this.manifest.id,
              status: u ? "misconfigured" : "unavailable",
              latencyMs: l,
              checkedAt: new Date(this.nowFn()).toISOString(),
              diagnostics: {
                providerId: this.providerId,
                endpointHost: o.host ?? null,
                httpStatus: c.status
              },
              remediationHints: u ? [
                `Verify credentials for '${this.displayName}' (${this.manifest.sandbox.secretEnvVars.join(", ") || "local auth"}).`
              ] : [
                `Ensure '${this.displayName}' service at ${o.host ?? "configured host"} is reachable (HTTP ${c.status}).`
              ]
            },
            i
          );
        }
      } catch (s) {
        const c = Math.max(0, this.nowFn() - n), l = In(
          s instanceof Error ? s.message : String(s),
          i.secretValues,
          this.descriptor.secretEnvVars
        );
        return Ae(
          this.manifest.id,
          {
            connectorId: this.manifest.id,
            status: "unavailable",
            latencyMs: c,
            checkedAt: new Date(this.nowFn()).toISOString(),
            diagnostics: {
              providerId: this.providerId,
              endpointHost: o.host ?? null,
              probeError: l
            },
            remediationHints: [
              `Start or verify network reachability for '${this.displayName}' (${o.host ?? "configured endpoint"}).`,
              "Or switch to MockSandboxProvider for offline testing."
            ]
          },
          i
        );
      }
    }
    return Ae(
      this.manifest.id,
      {
        connectorId: this.manifest.id,
        status: "ready",
        latencyMs: Math.max(0, this.nowFn() - n),
        checkedAt: new Date(this.nowFn()).toISOString(),
        diagnostics: {
          providerId: this.providerId,
          modelName: this.modelName,
          endpointHost: o.host ?? null,
          transportConfigured: !!this.#e,
          ...this.descriptor.healthProbePath ? { probeVerified: !0 } : {}
        },
        remediationHints: []
      },
      i
    );
  }
  async invoke(e, n) {
    if (this.#a)
      throw new G(
        "CONNECTOR_UNAVAILABLE",
        `Provider '${this.manifest.id}' has been disposed`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new G(
        "ABORTED",
        `Generation on '${this.manifest.id}' was aborted before execution`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = no.parse(e);
    if (a.request.durationSeconds > this.capabilities.maxDurationSeconds)
      throw new G(
        "INVOCATION_FAILED",
        `Requested duration ${a.request.durationSeconds}s exceeds ${this.displayName} maximum of ${this.capabilities.maxDurationSeconds}s`,
        {
          connectorId: this.manifest.id,
          retryable: !1,
          details: {
            requestedDurationSeconds: a.request.durationSeconds,
            maxDurationSeconds: this.capabilities.maxDurationSeconds
          },
          remediationHints: [
            `Reduce durationSeconds to <= ${this.capabilities.maxDurationSeconds}s for '${this.providerId}'.`
          ]
        }
      );
    if (a.mockMode === !0 || this.defaultMockMode)
      return this.executeExplicitMock(a, n);
    const o = si(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!o.valid || !this.endpointUrl)
      throw new G(
        "CONNECTOR_MISCONFIGURED",
        `Provider '${this.manifest.id}' endpoint is misconfigured: ${o.reason ?? "missing endpoint"}`,
        {
          connectorId: this.manifest.id,
          retryable: !1,
          remediationHints: [
            o.reason ?? `Configure a valid endpoint URL for '${this.displayName}'.`
          ]
        }
      );
    const r = {}, s = [];
    for (const m of this.manifest.sandbox.secretEnvVars) {
      const d = this.readDeclaredSecret(m, n);
      d ? r[m] = d : s.push(m);
    }
    if (s.length > 0)
      throw new G(
        "MISSING_SECRET_ENV",
        `Provider '${this.manifest.id}' is missing required secret environment variable(s): ${s.join(", ")}`,
        {
          connectorId: this.manifest.id,
          retryable: !1,
          details: { missingSecretCount: s.length },
          remediationHints: [
            `Set ${s.join(", ")} in your local environment (never persist secrets in ProjectDocument).`,
            "Or explicitly enable MockSandboxProvider / mockMode: true for sandbox testing."
          ]
        }
      );
    const c = Object.values(r), l = this.buildRedactionContext(c);
    if (!this.#e)
      throw new G(
        "CONNECTOR_UNAVAILABLE",
        `Provider '${this.manifest.id}' has no live HTTP transport configured; refusing to fabricate a live response`,
        {
          connectorId: this.manifest.id,
          retryable: !1,
          details: {
            providerId: this.providerId,
            endpointHost: o.host ?? null
          },
          remediationHints: [
            `Provide an AiHttpTransport to '${this.displayName}' for live API calls, or explicitly opt into MockSandboxProvider / mockMode: true.`
          ],
          redactionContext: l
        }
      );
    const u = this.nowFn();
    n.onProgress?.({
      progress: 0.1,
      stage: "submitting",
      message: `Dispatching generation request to ${this.displayName} (${this.modelName})`,
      isMock: !1
    });
    try {
      const m = this.buildLiveHttpRequest(
        a.request,
        this.endpointUrl,
        r,
        n
      ), d = await this.#e({
        ...m,
        signal: n.signal,
        timeoutMs: n.timeoutMs
      });
      if (n.signal.aborted)
        throw new G(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: l }
        );
      const f = Math.max(0, this.nowFn() - u);
      if (!d.ok) {
        const p = In(
          d.bodyText,
          c,
          this.descriptor.secretEnvVars
        ).slice(0, 240);
        throw d.status === 401 || d.status === 403 ? new G(
          "CONNECTOR_MISCONFIGURED",
          `${this.displayName} rejected authentication (HTTP ${d.status}): ${p}`,
          {
            connectorId: this.manifest.id,
            retryable: !1,
            details: { httpStatus: d.status },
            remediationHints: [
              `Verify ${this.manifest.sandbox.secretEnvVars.join(", ") || "provider credentials"} for '${this.displayName}'.`
            ],
            redactionContext: l
          }
        ) : d.status === 429 || d.status >= 500 ? new G(
          "CONNECTOR_UNAVAILABLE",
          `${this.displayName} returned transient HTTP ${d.status}: ${p}`,
          {
            connectorId: this.manifest.id,
            retryable: !0,
            details: {
              httpStatus: d.status,
              transientReason: d.status === 429 ? "rate_limit" : "upstream_5xx"
            },
            remediationHints: [
              `Retry generation for '${this.displayName}' after backoff.`
            ],
            redactionContext: l
          }
        ) : new G(
          "INVOCATION_FAILED",
          `${this.displayName} rejected request (HTTP ${d.status}): ${p}`,
          {
            connectorId: this.manifest.id,
            retryable: !1,
            details: { httpStatus: d.status },
            redactionContext: l
          }
        );
      }
      n.onProgress?.({
        progress: 0.9,
        stage: "parsing",
        message: `Parsing ${this.displayName} response`,
        isMock: !1
      });
      const h = fa.parse(
        this.parseLiveHttpResponse(d, a.request, f)
      );
      return n.onProgress?.({
        progress: 1,
        stage: "completed",
        message: `${this.displayName} generation complete`,
        isMock: h.isMock
      }), h;
    } catch (m) {
      if (n.signal.aborted)
        throw new G(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: l }
        );
      if (He(m))
        throw new G(m.code, m.message, {
          connectorId: m.connectorId ?? this.manifest.id,
          retryable: m.retryable,
          details: m.details,
          remediationHints: m.remediationHints,
          redactionContext: l
        });
      const d = m instanceof Error ? m.message : String(m), f = In(
        d,
        c,
        this.descriptor.secretEnvVars
      );
      throw new G(
        "CONNECTOR_UNAVAILABLE",
        `${this.displayName} network/transport error: ${f}`,
        {
          connectorId: this.manifest.id,
          retryable: !0,
          details: {
            providerId: this.providerId,
            transientReason: "network_error"
          },
          remediationHints: [
            `Check network connectivity to ${o.host ?? this.displayName} and retry.`
          ],
          redactionContext: l
        }
      );
    }
  }
  async executeExplicitMock(e, n) {
    const a = this.nowFn();
    if (n.onProgress?.({
      progress: 0.15,
      stage: "mock-queued",
      message: `Running ${this.displayName} in explicit mock mode (isMock=true)`,
      isMock: !0
    }), this.mockLatencyMs > 0 && await Ua(
      this.mockLatencyMs,
      n.signal,
      () => new G(
        "ABORTED",
        `Explicit mock generation on '${this.manifest.id}' was aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new G(
        "ABORTED",
        `Explicit mock generation on '${this.manifest.id}' was aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    n.onProgress?.({
      progress: 1,
      stage: "mock-completed",
      message: `Completed deterministic mock take for ${this.displayName}`,
      isMock: !0
    });
    const i = Et(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), o = lt(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${i}`
    ).toString(16).padStart(8, "0"), r = Qe(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - a), c = s > 0 ? s : 250 + lt(o) % 750;
    return fa.parse({
      jobId: `mock_${this.providerId}_${o}`,
      providerId: this.providerId,
      modelName: `${this.modelName}-mock`,
      assetUri: `ovs://mock/${this.providerId}/${o}.${this.descriptor.fileExtension}`,
      thumbnailUri: `ovs://mock/${this.providerId}/${o}.thumb.png`,
      mimeType: this.descriptor.mimeType,
      mediaKind: this.descriptor.mediaKind,
      seed: i,
      latencyMs: c,
      costEstimateUsd: 0,
      resolution: r,
      durationSeconds: e.request.durationSeconds,
      fps: e.request.fps,
      isMock: !0,
      executionMode: "mock-explicit",
      warnings: [
        `Explicit mockMode enabled on '${this.manifest.id}'; output is deterministic sandbox data, not a live ${this.displayName} response.`
      ],
      completedAt: new Date(this.nowFn()).toISOString()
    });
  }
  // ============================================================================
  // @ovs/core-schema GenerationProviderAdapter compatibility (submit/poll/cancel)
  // ============================================================================
  async submit(e, n) {
    const a = Pn.parse(e);
    if (n?.aborted)
      throw new G(
        "ABORTED",
        `Submission to '${this.manifest.id}' aborted before start`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = `job_${this.providerId}_${++this.#i}`, o = new Date(this.nowFn()).toISOString(), r = {
      jobId: i,
      providerId: this.providerId,
      modelName: this.modelName,
      submittedAt: o
    }, s = Fa(n), c = {
      handle: r,
      controller: s.controller,
      status: "running",
      progress: 0.05
    };
    this.#n.set(i, c);
    const l = {
      requestId: i,
      signal: s.controller.signal,
      timeoutMs: 6e4,
      isFallbackExecution: !1,
      onProgress: (u) => {
        c.status === "running" && (c.progress = u.progress);
      },
      getSecretEnv: (u) => {
        if (!this.manifest.sandbox.secretEnvVars.includes(u))
          throw new G(
            "SANDBOX_VIOLATION",
            `Connector '${this.manifest.id}' attempted to read undeclared secret '${u}'`,
            { connectorId: this.manifest.id, retryable: !1 }
          );
        return this.#t?.(u);
      },
      hasSecretEnv: (u) => {
        if (!this.manifest.sandbox.secretEnvVars.includes(u))
          return !1;
        const m = this.#t?.(u);
        return typeof m == "string" && m.trim().length > 0;
      }
    };
    return c.promise = this.invoke({ request: a }, l).then((u) => {
      c.status !== "cancelled" && (c.output = u, c.status = "succeeded", c.progress = 1);
    }).catch((u) => {
      if (c.status === "cancelled" || He(u) && u.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = In(
        u instanceof Error ? u.message : String(u),
        this.collectActiveSecrets(),
        this.descriptor.secretEnvVars
      );
    }).finally(() => {
      s.dispose();
    }), r;
  }
  async poll(e, n) {
    if (n?.aborted)
      throw new G(
        "ABORTED",
        `Poll for '${e}' on '${this.manifest.id}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = this.#n.get(e);
    if (!a)
      throw new G(
        "INVOCATION_FAILED",
        `Unknown jobId '${e}' for provider '${this.providerId}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    return a.promise && a.status === "running" && await a.promise, {
      jobId: e,
      status: a.status,
      progress: a.progress,
      ...a.output?.assetUri ? { assetUri: a.output.assetUri } : {},
      ...a.output?.thumbnailUri ? { thumbnailUri: a.output.thumbnailUri } : {},
      ...a.output?.latencyMs !== void 0 ? { latencyMs: a.output.latencyMs } : {},
      ...a.output?.costEstimateUsd !== void 0 ? { costEstimateUsd: a.output.costEstimateUsd } : {},
      ...a.error ? { error: a.error } : {}
    };
  }
  async cancel(e) {
    const n = this.#n.get(e);
    n && (n.status === "queued" || n.status === "running") && (n.status = "cancelled", n.controller.abort("cancelled"));
  }
  async dispose() {
    this.#a = !0;
    for (const e of this.#n.values())
      (e.status === "queued" || e.status === "running") && (e.status = "cancelled", e.controller.abort("disposed"));
    this.#n.clear();
  }
}
function pn(t, e) {
  if (!t.trim())
    return {};
  try {
    const n = JSON.parse(t);
    return n && typeof n == "object" && !Array.isArray(n) ? n : {};
  } catch {
    throw new G(
      "INVOCATION_FAILED",
      `${e} returned non-JSON payload`,
      { retryable: !1 }
    );
  }
}
function Be(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
  }
}
function gt(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "number" && Number.isFinite(a))
      return a;
  }
}
const Ps = {
  connectorId: Je.veo,
  providerId: "veo",
  displayName: "Google Veo",
  description: "Veo generative video adapter (text-to-video & image-to-video).",
  version: "1.0.0",
  defaultModelName: "veo-3-pro",
  defaultEndpointUrl: "ovs-offline://generativelanguage.googleapis.com",
  defaultNetworkHosts: [
    "generativelanguage.googleapis.com",
    "*.googleapis.com"
  ],
  secretEnvVars: ["VEO_API_KEY"],
  requiresHostBinary: !1,
  capabilities: ["ai:text-to-video", "ai:image-to-video"],
  providerCapabilities: {
    maxDurationSeconds: 16,
    supportsImageToVideo: !0,
    supportsNegativePrompt: !0,
    supportsSeed: !0,
    maxConcurrentJobs: 2
  },
  fallbackStrategy: "mock_sandbox",
  fallbackConnectorId: Je.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class Ds extends hn {
  constructor(e = {}) {
    super(Ps, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    return {
      method: "POST",
      url: `${n.replace(/\/+$/, "")}/v1beta/models/${encodeURIComponent(this.modelName)}:predictLongRunning`,
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": a.VEO_API_KEY ?? "",
        "X-Request-Id": i.requestId
      },
      body: JSON.stringify({
        instances: [
          {
            prompt: e.prompt,
            ...e.referenceImageUri ? { image: { uri: e.referenceImageUri } } : {}
          }
        ],
        parameters: {
          aspectRatio: e.aspectRatio,
          durationSeconds: e.durationSeconds,
          fps: e.fps,
          ...e.negativePrompt ? { negativePrompt: e.negativePrompt } : {},
          ...e.seed !== void 0 ? { seed: e.seed } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = pn(e.bodyText, this.displayName), o = gt(i, ["seed"]) ?? Et("veo", n), r = Be(i, ["name", "operationId", "jobId", "id"]) ?? `veo_${lt(`${n.prompt}|${o}`).toString(16)}`, s = Be(i, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(r)}`, c = Be(i, ["thumbnailUri", "posterUri"]);
    return {
      jobId: r,
      providerId: "veo",
      modelName: this.modelName,
      assetUri: s,
      ...c ? { thumbnailUri: c } : {},
      mimeType: "video/mp4",
      mediaKind: "video",
      seed: Math.trunc(o),
      latencyMs: a,
      costEstimateUsd: gt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Qe(n.aspectRatio, "veo"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Ls = {
  connectorId: Je.kling,
  providerId: "kling",
  displayName: "Kling AI",
  description: "Kling generative video adapter (text-to-video & image-to-video).",
  version: "1.0.0",
  defaultModelName: "kling-2.0-master",
  defaultEndpointUrl: "ovs-offline://api.klingai.com",
  defaultNetworkHosts: ["api.klingai.com", "*.klingai.com"],
  secretEnvVars: ["KLING_API_KEY"],
  requiresHostBinary: !1,
  capabilities: ["ai:text-to-video", "ai:image-to-video"],
  providerCapabilities: {
    maxDurationSeconds: 10,
    supportsImageToVideo: !0,
    supportsNegativePrompt: !0,
    supportsSeed: !0,
    maxConcurrentJobs: 2
  },
  fallbackStrategy: "mock_sandbox",
  fallbackConnectorId: Je.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class Fs extends hn {
  constructor(e = {}) {
    super(Ls, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = e.referenceImageUri ? "/v1/videos/image2video" : "/v1/videos/text2video";
    return {
      method: "POST",
      url: `${o}${r}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${a.KLING_API_KEY ?? ""}`,
        "X-Request-Id": i.requestId
      },
      body: JSON.stringify({
        model_name: this.modelName,
        prompt: e.prompt,
        ...e.negativePrompt ? { negative_prompt: e.negativePrompt } : {},
        aspect_ratio: e.aspectRatio,
        duration: String(e.durationSeconds),
        ...e.seed !== void 0 ? { seed: e.seed } : {},
        ...e.referenceImageUri ? { image: e.referenceImageUri } : {}
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = pn(e.bodyText, this.displayName), o = gt(i, ["seed"]) ?? Et("kling", n), r = Be(i, ["task_id", "jobId", "id"]) ?? `kling_${lt(`${n.prompt}|${o}`).toString(16)}`, s = Be(i, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(r)}`, c = Be(i, ["thumbnailUri", "cover_url"]);
    return {
      jobId: r,
      providerId: "kling",
      modelName: this.modelName,
      assetUri: s,
      ...c ? { thumbnailUri: c } : {},
      mimeType: "video/mp4",
      mediaKind: "video",
      seed: Math.trunc(o),
      latencyMs: a,
      costEstimateUsd: gt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Qe(n.aspectRatio, "kling"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Us = {
  connectorId: Je.runway,
  providerId: "runway",
  displayName: "Runway Gen-4",
  description: "Runway generative video adapter (text-to-video, image-to-video, video-to-video).",
  version: "1.0.0",
  defaultModelName: "gen-4-turbo",
  defaultEndpointUrl: "ovs-offline://api.dev.runwayml.com",
  defaultNetworkHosts: [
    "api.dev.runwayml.com",
    "api.runwayml.com",
    "*.runwayml.com"
  ],
  secretEnvVars: ["RUNWAY_API_KEY"],
  requiresHostBinary: !1,
  capabilities: ["ai:text-to-video", "ai:image-to-video", "ai:video-to-video"],
  providerCapabilities: {
    maxDurationSeconds: 10,
    supportsImageToVideo: !0,
    supportsNegativePrompt: !1,
    supportsSeed: !0,
    maxConcurrentJobs: 3
  },
  fallbackStrategy: "mock_sandbox",
  fallbackConnectorId: Je.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class Bs extends hn {
  constructor(e = {}) {
    super(Us, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = e.referenceImageUri ? "/v1/image_to_video" : "/v1/text_to_video";
    return {
      method: "POST",
      url: `${o}${r}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${a.RUNWAY_API_KEY ?? ""}`,
        "X-Runway-Version": "2024-11-06",
        "X-Request-Id": i.requestId
      },
      body: JSON.stringify({
        model: this.modelName,
        promptText: e.prompt,
        ratio: e.aspectRatio,
        duration: e.durationSeconds,
        ...e.seed !== void 0 ? { seed: e.seed } : {},
        ...e.referenceImageUri ? { promptImage: e.referenceImageUri } : {}
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = pn(e.bodyText, this.displayName), o = gt(i, ["seed"]) ?? Et("runway", n), r = Be(i, ["id", "taskId", "jobId"]) ?? `runway_${lt(`${n.prompt}|${o}`).toString(16)}`, s = Be(i, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(r)}`, c = Be(i, ["thumbnailUri", "previewUrl"]);
    return {
      jobId: r,
      providerId: "runway",
      modelName: this.modelName,
      assetUri: s,
      ...c ? { thumbnailUri: c } : {},
      mimeType: "video/mp4",
      mediaKind: "video",
      seed: Math.trunc(o),
      latencyMs: a,
      costEstimateUsd: gt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Qe(n.aspectRatio, "runway"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const zs = {
  connectorId: Je.flux,
  providerId: "flux",
  displayName: "Flux Pro",
  description: "Flux generative keyframe/image adapter (text-to-image, inpaint, upscale).",
  version: "1.0.0",
  defaultModelName: "flux-1.1-pro",
  defaultEndpointUrl: "ovs-offline://api.bfl.ml",
  defaultNetworkHosts: ["api.bfl.ml", "*.bfl.ml"],
  secretEnvVars: ["FLUX_API_KEY"],
  requiresHostBinary: !1,
  capabilities: ["ai:text-to-image", "ai:inpaint", "ai:upscale"],
  providerCapabilities: {
    maxDurationSeconds: 60,
    supportsImageToVideo: !1,
    supportsNegativePrompt: !0,
    supportsSeed: !0,
    maxConcurrentJobs: 4
  },
  fallbackStrategy: "mock_sandbox",
  fallbackConnectorId: Je.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class Vs extends hn {
  constructor(e = {}) {
    super(zs, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Qe(e.aspectRatio, "flux");
    return {
      method: "POST",
      url: `${o}/v1/${encodeURIComponent(this.modelName)}`,
      headers: {
        "Content-Type": "application/json",
        "x-key": a.FLUX_API_KEY ?? "",
        "X-Request-Id": i.requestId
      },
      body: JSON.stringify({
        prompt: e.prompt,
        width: r.width,
        height: r.height,
        ...e.seed !== void 0 ? { seed: e.seed } : {},
        ...e.negativePrompt ? { negative_prompt: e.negativePrompt } : {}
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = pn(e.bodyText, this.displayName), o = gt(i, ["seed"]) ?? Et("flux", n), r = Be(i, ["id", "jobId"]) ?? `flux_${lt(`${n.prompt}|${o}`).toString(16)}`, s = Be(i, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(r)}`, c = Be(i, ["thumbnailUri", "sample"]) ?? s;
    return {
      jobId: r,
      providerId: "flux",
      modelName: this.modelName,
      assetUri: s,
      thumbnailUri: c,
      mimeType: "image/png",
      mediaKind: "image",
      seed: Math.trunc(o),
      latencyMs: a,
      costEstimateUsd: gt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Qe(n.aspectRatio, "flux"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const js = {
  connectorId: Je.comfyui,
  providerId: "comfyui",
  displayName: "Local ComfyUI",
  description: "Local ComfyUI workflow graph adapter (text/image/video/upscale via localhost:8188).",
  version: "1.0.0",
  defaultModelName: "comfyui-workflow-default",
  defaultEndpointUrl: "http://127.0.0.1:8188",
  defaultNetworkHosts: ["127.0.0.1:8188", "localhost:8188"],
  secretEnvVars: [],
  requiresHostBinary: !0,
  capabilities: [
    "ai:text-to-video",
    "ai:image-to-video",
    "ai:text-to-image",
    "ai:video-to-video",
    "ai:upscale"
  ],
  providerCapabilities: {
    maxDurationSeconds: 30,
    supportsImageToVideo: !0,
    supportsNegativePrompt: !0,
    supportsSeed: !0,
    maxConcurrentJobs: 1
  },
  fallbackStrategy: "mock_sandbox",
  fallbackConnectorId: Je.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class Hs extends hn {
  constructor(e = {}) {
    super(js, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Qe(e.aspectRatio, "comfyui");
    return {
      method: "POST",
      url: `${o}/prompt`,
      headers: {
        "Content-Type": "application/json",
        "X-Request-Id": i.requestId
      },
      body: JSON.stringify({
        client_id: "ovs-ai-providers",
        prompt: {
          workflow: this.modelName,
          positive: e.prompt,
          negative: e.negativePrompt ?? "",
          width: r.width,
          height: r.height,
          duration_seconds: e.durationSeconds,
          fps: e.fps,
          seed: Et("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = pn(e.bodyText, this.displayName), o = gt(i, ["seed"]) ?? Et("comfyui", n), r = Be(i, ["prompt_id", "jobId", "id"]) ?? `comfyui_${lt(`${n.prompt}|${o}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = Be(i, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(r)}.mp4`, l = Be(i, ["thumbnailUri", "previewUri"]);
    return {
      jobId: r,
      providerId: "comfyui",
      modelName: this.modelName,
      assetUri: c,
      ...l ? { thumbnailUri: l } : {},
      mimeType: "video/mp4",
      mediaKind: "generated",
      seed: Math.trunc(o),
      latencyMs: a,
      costEstimateUsd: 0,
      resolution: Qe(n.aspectRatio, "comfyui"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
class Gs {
  id = "mock";
  providerId = "mock";
  displayName = "Mock Sandbox Provider";
  modelName;
  endpointUrl = null;
  isMock = !0;
  capabilities;
  manifest;
  simulatedDelayMs;
  reportedLatencyMs;
  onInvokeHook;
  nowFn;
  jobs = /* @__PURE__ */ new Map();
  invokeCount = 0;
  jobSeq = 0;
  disposed = !1;
  constructor(e = {}) {
    this.modelName = e.modelName?.trim() || "mock-sandbox-v1", this.simulatedDelayMs = Math.max(0, e.simulatedDelayMs ?? 0), this.reportedLatencyMs = e.reportedLatencyMs, this.onInvokeHook = e.onInvokeHook, this.nowFn = e.now ?? (() => Date.now()), this.capabilities = Object.freeze({
      maxDurationSeconds: 60,
      supportsImageToVideo: !0,
      supportsNegativePrompt: !0,
      supportsSeed: !0,
      maxConcurrentJobs: 4,
      ...e.capabilities ?? {}
    }), this.manifest = bt({
      id: Je.mock,
      version: "1.0.0",
      displayName: this.displayName,
      description: "Deterministic offline mock sandbox AI provider. Always tags takes with isMock: true.",
      kind: "ai-provider",
      capabilities: [
        "ai:text-to-video",
        "ai:image-to-video",
        "ai:text-to-image",
        "ai:video-to-video",
        "ai:inpaint",
        "ai:upscale"
      ],
      sandbox: {
        networkHosts: [],
        filesystemRoots: [],
        requiresHostBinary: !1,
        secretEnvVars: []
      },
      fallbackStrategy: "none",
      isMock: !0,
      providerId: "mock"
    });
  }
  estimateCostUsd(e) {
    return 0;
  }
  async healthCheck(e) {
    const n = this.nowFn();
    return this.disposed ? Ae(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, disposed: !0 },
      remediationHints: ["Recreate MockSandboxProvider before invoking."]
    }) : e.signal.aborted ? Ae(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, aborted: !0 },
      remediationHints: ["Health check aborted."]
    }) : Ae(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "ready",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: {
        providerId: "mock",
        modelName: this.modelName,
        isMock: !0,
        deterministic: !0
      },
      remediationHints: []
    });
  }
  async invoke(e, n) {
    if (this.disposed)
      throw new G(
        "CONNECTOR_UNAVAILABLE",
        "MockSandboxProvider has been disposed",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new G(
        "ABORTED",
        "MockSandboxProvider invocation aborted before start",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = no.parse(e), i = ++this.invokeCount, o = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(a, i), this.simulatedDelayMs > 0 && await Ua(
      this.simulatedDelayMs,
      n.signal,
      () => new G(
        "ABORTED",
        "MockSandboxProvider invocation aborted during simulated latency",
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new G(
        "ABORTED",
        "MockSandboxProvider invocation aborted",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    n.onProgress?.({
      progress: 1,
      stage: "mock-completed",
      message: "Deterministic mock take ready",
      isMock: !0
    });
    const r = Et(
      "mock",
      a.request,
      a.variantId ?? ""
    ), s = lt(
      `mock|${this.modelName}|${a.request.prompt}|${a.request.aspectRatio}|${a.request.durationSeconds}|${r}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - o), l = this.reportedLatencyMs ?? (c > 0 ? c : 180 + lt(s) % 420);
    return fa.parse({
      jobId: `mock_sandbox_${s}`,
      providerId: "mock",
      modelName: this.modelName,
      assetUri: `ovs://mock/sandbox/${s}.mp4`,
      thumbnailUri: `ovs://mock/sandbox/${s}.thumb.png`,
      mimeType: "video/mp4",
      mediaKind: "generated",
      seed: r,
      latencyMs: l,
      costEstimateUsd: 0,
      resolution: Qe(a.request.aspectRatio, "mock"),
      durationSeconds: a.request.durationSeconds,
      fps: a.request.fps,
      isMock: !0,
      executionMode: "mock-sandbox",
      warnings: [
        "Generated by MockSandboxProvider (isMock=true); not a live AI provider render."
      ],
      completedAt: new Date(this.nowFn()).toISOString()
    });
  }
  async submit(e, n) {
    const a = Pn.parse(e);
    if (n?.aborted)
      throw new G(
        "ABORTED",
        "MockSandboxProvider submit aborted",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = `job_mock_${++this.jobSeq}`, o = {
      jobId: i,
      providerId: "mock",
      modelName: this.modelName,
      submittedAt: new Date(this.nowFn()).toISOString()
    }, r = Fa(n), s = {
      handle: o,
      controller: r.controller,
      status: "running",
      progress: 0.1
    };
    this.jobs.set(i, s);
    const c = {
      requestId: i,
      signal: r.controller.signal,
      timeoutMs: 3e4,
      isFallbackExecution: !1,
      onProgress: (l) => {
        s.status === "running" && (s.progress = l.progress);
      },
      getSecretEnv: () => {
      },
      hasSecretEnv: () => !1
    };
    return s.promise = this.invoke({ request: a }, c).then((l) => {
      s.status !== "cancelled" && (s.output = l, s.status = "succeeded", s.progress = 1);
    }).catch((l) => {
      if (s.status === "cancelled" || He(l) && l.code === "ABORTED") {
        s.status = "cancelled";
        return;
      }
      s.status = "failed", s.error = l instanceof Error ? l.message : String(l);
    }).finally(() => {
      r.dispose();
    }), o;
  }
  async poll(e, n) {
    if (n?.aborted)
      throw new G(
        "ABORTED",
        `MockSandboxProvider poll for '${e}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = this.jobs.get(e);
    if (!a)
      throw new G(
        "INVOCATION_FAILED",
        `Unknown mock jobId '${e}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    return a.promise && a.status === "running" && await a.promise, {
      jobId: e,
      status: a.status,
      progress: a.progress,
      ...a.output?.assetUri ? { assetUri: a.output.assetUri } : {},
      ...a.output?.thumbnailUri ? { thumbnailUri: a.output.thumbnailUri } : {},
      ...a.output?.latencyMs !== void 0 ? { latencyMs: a.output.latencyMs } : {},
      ...a.output?.costEstimateUsd !== void 0 ? { costEstimateUsd: a.output.costEstimateUsd } : {},
      ...a.error ? { error: a.error } : {}
    };
  }
  async cancel(e) {
    const n = this.jobs.get(e);
    n && (n.status === "queued" || n.status === "running") && (n.status = "cancelled", n.controller.abort("cancelled"));
  }
  async dispose() {
    this.disposed = !0;
    for (const e of this.jobs.values())
      (e.status === "queued" || e.status === "running") && (e.status = "cancelled", e.controller.abort("disposed"));
    this.jobs.clear();
  }
}
function Ws(t = {}) {
  const e = t.shared ?? {};
  return Object.freeze({
    veo: new Ds({ ...e, ...t.veo }),
    kling: new Fs({ ...e, ...t.kling }),
    runway: new Bs({ ...e, ...t.runway }),
    flux: new Vs({ ...e, ...t.flux }),
    comfyui: new Hs({ ...e, ...t.comfyui }),
    mock: new Gs({
      ...e.now ? { now: e.now } : {},
      ...t.mock
    })
  });
}
function kd(t, e = {}) {
  const n = Ws(e);
  for (const a of Object.values(n))
    t.register(a);
  return n;
}
const Xs = Object.freeze({
  maxRetries: 2,
  baseDelayMs: 50,
  maxDelayMs: 1e3,
  backoffMultiplier: 2
});
class ci {
  limit;
  active = 0;
  waiters = [];
  constructor(e) {
    this.limit = Math.max(1, Math.floor(e));
  }
  async acquire(e, n) {
    if (e?.aborted)
      throw n();
    if (this.active < this.limit) {
      this.active += 1;
      return;
    }
    return new Promise((a, i) => {
      const o = () => {
        const s = this.waiters.indexOf(r);
        s !== -1 && this.waiters.splice(s, 1), r.cleanup(), i(n());
      }, r = {
        resolve: () => {
          r.cleanup(), a();
        },
        reject: (s) => {
          r.cleanup(), i(s);
        },
        cleanup: () => {
          e?.removeEventListener?.("abort", o);
        }
      };
      e?.addEventListener?.("abort", o, { once: !0 }), this.waiters.push(r);
    });
  }
  release() {
    const e = this.waiters.shift();
    if (e) {
      e.resolve();
      return;
    }
    this.active = Math.max(0, this.active - 1);
  }
}
const Ks = /* @__PURE__ */ new Set([
  "ABORTED",
  "SANDBOX_VIOLATION",
  "MISSING_SECRET_ENV",
  "CONNECTOR_MISCONFIGURED",
  "CAPABILITY_NOT_SUPPORTED",
  "FALLBACK_UNAVAILABLE",
  "INVALID_MANIFEST",
  "REGISTRY_DISPOSED",
  "CONNECTOR_NOT_FOUND",
  "DUPLICATE_CONNECTOR_ID"
]), qs = /* @__PURE__ */ new Set([
  "rate_limit",
  "upstream_5xx",
  "network_error",
  "network_timeout"
]);
function Ys(t) {
  if (!He(t) || Ks.has(t.code) || !t.retryable)
    return !1;
  if (t.code === "TIMEOUT")
    return !0;
  if (t.code === "CONNECTOR_UNAVAILABLE") {
    const e = t.details.httpStatus;
    if (typeof e == "number" && (e === 429 || e >= 500 && e <= 599))
      return !0;
    const n = t.details.transientReason;
    return !!(typeof n == "string" && qs.has(n));
  }
  return !1;
}
function li(t) {
  return Math.round(t * 1e4) / 1e4;
}
const Zs = {
  veo: 2,
  kling: 2,
  runway: 3,
  flux: 4,
  comfyui: 1,
  mock: 4
};
class Id {
  registry;
  adapters;
  connectorIdMap;
  perProviderLimits;
  providerSemaphores = /* @__PURE__ */ new Map();
  globalSemaphore;
  defaultRetryPolicy;
  nowFn;
  activeBatches = /* @__PURE__ */ new Map();
  batchSequence = 0;
  constructor(e) {
    if (!e.registry && !e.adapters)
      throw new Error(
        "BatchScheduler requires either a ConnectorRegistry or an adapters map"
      );
    this.registry = e.registry, this.adapters = { ...e.adapters ?? {} }, this.connectorIdMap = {
      ...Je,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new ci(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
      ...Xs,
      ...e.retryPolicy ?? {}
    }), this.nowFn = e.now ?? (() => Date.now());
  }
  /**
   * Cancels an in-flight batch by ID, aborting queued and active provider tasks.
   */
  cancelBatch(e) {
    const n = this.activeBatches.get(e);
    return n ? (n.abort("batch_cancelled"), !0) : !1;
  }
  getProviderSemaphore(e) {
    const n = this.providerSemaphores.get(e);
    if (n)
      return n;
    const a = this.perProviderLimits[e], i = this.resolveAdapter(e), o = a ?? i?.capabilities.maxConcurrentJobs ?? Zs[e] ?? 2, r = new ci(o);
    return this.providerSemaphores.set(e, r), r;
  }
  resolveAdapter(e) {
    const n = this.adapters[e];
    if (n)
      return n;
    if (this.registry) {
      const a = this.connectorIdMap[e], i = this.registry.get(a);
      if (i && "providerId" in i)
        return i;
    }
  }
  async dispatchBatch(e) {
    const n = Pn.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const a = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), i = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, o = new Date(this.nowFn()).toISOString(), r = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = Fa(e.signal), l = c.controller;
    this.activeBatches.set(i, l);
    const u = [], m = (h) => {
      u.push(h);
      try {
        e.onEvent?.(h);
      } catch {
      }
    }, d = [], f = /* @__PURE__ */ new Map();
    for (const h of e.providers)
      for (let p = 0; p < a; p += 1) {
        const b = (f.get(h) ?? 0) + 1;
        f.set(h, b);
        const _ = String(b).padStart(2, "0");
        d.push({
          providerId: h,
          variantId: `var_${i}_${h}_${_}`,
          slotIndex: b - 1
        });
      }
    m({
      type: "batch_started",
      batchId: i,
      providers: [...e.providers],
      totalVariants: d.length,
      timestamp: o
    });
    try {
      const p = (await Promise.allSettled(
        d.map(
          (M) => this.executeVariantSlot({
            batchId: i,
            slot: M,
            request: n,
            createdAt: o,
            mockMode: e.mockMode,
            allowMockFallback: e.allowMockFallback ?? !1,
            timeoutMs: e.timeoutMs ?? 3e4,
            retryPolicy: s,
            signal: l.signal,
            emit: m
          })
        )
      )).map((M, v) => {
        if (M.status === "fulfilled")
          return M.value;
        const P = d[v], $ = Te(
          M.reason instanceof Error ? M.reason.message : String(M.reason)
        );
        return {
          variant: {
            id: P.variantId,
            batchId: i,
            providerId: P.providerId,
            modelName: `${P.providerId}-unknown`,
            status: "failed",
            error: $,
            createdAt: o,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: P.providerId,
          connectorId: this.connectorIdMap[P.providerId],
          isMock: P.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Qe(
            n.aspectRatio,
            P.providerId
          ),
          durationSeconds: n.durationSeconds,
          fps: n.fps,
          attempts: 1,
          errorCode: "INVOCATION_FAILED",
          warnings: [],
          remediationHints: []
        };
      }), b = Math.max(0, this.nowFn() - r);
      let _ = 0, w = 0, g = 0, k = 0, T = 0, D = 0;
      const I = /* @__PURE__ */ new Map();
      for (const M of p) {
        const v = I.get(M.providerId) ?? {
          total: 0,
          succeeded: 0,
          failed: 0,
          cancelled: 0,
          latencySum: 0,
          costSum: 0,
          mockCount: 0
        };
        v.total += 1, v.latencySum += M.variant.latencyMs ?? 0;
        const P = M.variant.costEstimateUsd ?? 0;
        v.costSum += P, D += P, M.variant.status === "succeeded" ? (_ += 1, v.succeeded += 1, M.isMock ? (k += 1, v.mockCount += 1) : T += 1) : M.variant.status === "cancelled" ? (g += 1, v.cancelled += 1) : (w += 1, v.failed += 1), I.set(M.providerId, v);
      }
      const A = {};
      for (const [M, v] of I.entries())
        A[M] = Object.freeze({
          providerId: M,
          total: v.total,
          succeeded: v.succeeded,
          failed: v.failed,
          cancelled: v.cancelled,
          avgLatencyMs: v.total > 0 ? Math.round(v.latencySum / v.total) : 0,
          estimatedCostUsd: li(v.costSum),
          mockCount: v.mockCount
        });
      const S = Js(
        _,
        w,
        g,
        l.signal.aborted
      ), R = Co.parse({
        id: i,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: p.map((M) => M.variant),
        status: S,
        createdAt: o
      }), L = Object.freeze({
        totalDurationMs: b,
        totalEstimatedCostUsd: li(D),
        succeededCount: _,
        failedCount: w,
        cancelledCount: g,
        mockCount: k,
        liveCount: T,
        perProvider: Object.freeze(A)
      });
      return m({
        type: "batch_finished",
        batchId: i,
        status: S,
        totalDurationMs: b,
        totalEstimatedCostUsd: L.totalEstimatedCostUsd,
        succeededCount: _,
        failedCount: w,
        cancelledCount: g,
        mockCount: k,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: R,
        results: Object.freeze(p),
        telemetry: L,
        events: Object.freeze(u)
      });
    } finally {
      this.activeBatches.delete(i), c.dispose();
    }
  }
  async executeVariantSlot(e) {
    const {
      batchId: n,
      slot: a,
      request: i,
      createdAt: o,
      mockMode: r,
      allowMockFallback: s,
      timeoutMs: c,
      retryPolicy: l,
      signal: u,
      emit: m
    } = e, d = a.providerId, f = this.connectorIdMap[d], h = this.resolveAdapter(d), p = h?.modelName ?? `${d}-default`, b = !!(r || h?.isMock || h?.manifest.isMock || d === "mock"), _ = Qe(
      i.aspectRatio,
      d
    ), w = this.nowFn();
    m({
      type: "variant_queued",
      batchId: n,
      variantId: a.variantId,
      providerId: d,
      modelName: p,
      timestamp: new Date(w).toISOString()
    });
    const g = () => new G(
      "ABORTED",
      `Variant '${a.variantId}' (${d}) was cancelled`,
      { connectorId: f, retryable: !1 }
    );
    if (u.aborted)
      return this.buildCancelledRecord({
        batchId: n,
        variantId: a.variantId,
        providerId: d,
        connectorId: f,
        modelName: p,
        isMock: b,
        createdAt: o,
        latencyMs: 0,
        resolution: _,
        request: i,
        attempts: 0,
        emit: m
      });
    const k = this.getProviderSemaphore(d);
    let T = !1, D = !1;
    try {
      await k.acquire(u, g), T = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(u, g), D = !0);
      const I = Math.max(1, 1 + Math.floor(l.maxRetries));
      let A = 0, S;
      for (; A < I; ) {
        if (u.aborted)
          return this.buildCancelledRecord({
            batchId: n,
            variantId: a.variantId,
            providerId: d,
            connectorId: f,
            modelName: p,
            createdAt: o,
            latencyMs: Math.max(0, this.nowFn() - w),
            resolution: _,
            request: i,
            attempts: A,
            emit: m
          });
        A += 1;
        const $ = this.nowFn(), x = b ? 0 : h?.estimateCostUsd(i);
        m({
          type: "variant_started",
          batchId: n,
          variantId: a.variantId,
          providerId: d,
          modelName: p,
          attempt: A,
          isMock: b,
          timestamp: new Date($).toISOString()
        });
        try {
          const E = {
            request: a.slotIndex > 0 && i.seed !== void 0 ? { ...i, seed: i.seed + a.slotIndex } : i,
            batchId: n,
            variantId: a.variantId,
            ...r !== void 0 ? { mockMode: r } : {}
          }, y = await this.invokeSingleProvider({
            providerId: d,
            connectorId: f,
            adapter: h,
            input: E,
            allowMockFallback: s,
            timeoutMs: c,
            signal: u,
            onProgress: (O) => {
              m({
                type: "variant_progress",
                batchId: n,
                variantId: a.variantId,
                providerId: d,
                progress: O.progress,
                ...O.stage ? { stage: O.stage } : {},
                ...O.message ? { message: O.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - w),
                ...x !== void 0 ? { estimatedCostUsd: x } : {},
                isMock: O.isMock ?? b,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), C = Math.max(
            y.output.latencyMs,
            this.nowFn() - w
          ), N = y.isMock || y.output.isMock, F = {
            id: a.variantId,
            batchId: n,
            providerId: d,
            modelName: y.output.modelName,
            status: "succeeded",
            seed: y.output.seed,
            costEstimateUsd: y.output.costEstimateUsd,
            latencyMs: C,
            assetUri: y.output.assetUri,
            ...y.output.thumbnailUri ? { thumbnailUri: y.output.thumbnailUri } : {},
            createdAt: o,
            completedAt: y.output.completedAt
          };
          return m({
            type: "variant_completed",
            batchId: n,
            variantId: a.variantId,
            providerId: d,
            modelName: F.modelName,
            latencyMs: C,
            costEstimateUsd: y.output.costEstimateUsd,
            seed: y.output.seed,
            isMock: N,
            fallbackUsed: y.fallbackUsed,
            assetUri: y.output.assetUri,
            attempts: A,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: F,
            providerId: d,
            connectorId: y.executedConnectorId,
            isMock: N,
            executionMode: y.output.executionMode,
            fallbackUsed: y.fallbackUsed,
            fallbackStrategyUsed: y.fallbackStrategyUsed,
            ...y.fallbackReason ? { fallbackReason: y.fallbackReason } : {},
            resolution: y.output.resolution,
            durationSeconds: y.output.durationSeconds,
            fps: y.output.fps,
            attempts: A,
            warnings: Object.freeze([
              ...y.warnings,
              ...y.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch (E) {
          if (S = E, u.aborted || He(E) && E.code === "ABORTED")
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: d,
              connectorId: f,
              modelName: p,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - w),
              resolution: _,
              request: i,
              attempts: A,
              emit: m
            });
          if (!(A < I && Ys(E)))
            break;
          const C = Math.min(
            l.maxDelayMs,
            Math.round(
              l.baseDelayMs * Math.pow(l.backoffMultiplier, A - 1)
            )
          ), N = Te(
            E instanceof Error ? E.message : String(E)
          );
          m({
            type: "variant_retrying",
            batchId: n,
            variantId: a.variantId,
            providerId: d,
            attempt: A,
            maxRetries: l.maxRetries,
            delayMs: C,
            reason: N,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await Ua(C, u, g);
          } catch {
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: d,
              connectorId: f,
              modelName: p,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - w),
              resolution: _,
              request: i,
              attempts: A,
              emit: m
            });
          }
        }
      }
      const R = Math.max(0, this.nowFn() - w), L = He(S) ? S.code : "INVOCATION_FAILED", M = Te(
        S instanceof Error ? S.message : String(S)
      ), v = He(S) ? [...S.remediationHints] : [], P = {
        id: a.variantId,
        batchId: n,
        providerId: d,
        modelName: p,
        status: "failed",
        latencyMs: R,
        error: M,
        createdAt: o,
        completedAt: new Date(this.nowFn()).toISOString()
      };
      return m({
        type: "variant_failed",
        batchId: n,
        variantId: a.variantId,
        providerId: d,
        modelName: p,
        latencyMs: R,
        errorCode: L,
        error: M,
        attempts: A,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: P,
        providerId: d,
        connectorId: f,
        isMock: b,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: _,
        durationSeconds: i.durationSeconds,
        fps: i.fps,
        attempts: A,
        errorCode: L,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(v)
      });
    } catch (I) {
      if (u.aborted || He(I) && I.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: a.variantId,
          providerId: d,
          connectorId: f,
          modelName: p,
          isMock: b,
          createdAt: o,
          latencyMs: Math.max(0, this.nowFn() - w),
          resolution: _,
          request: i,
          attempts: 0,
          emit: m
        });
      throw I;
    } finally {
      D && this.globalSemaphore && this.globalSemaphore.release(), T && k.release();
    }
  }
  async invokeSingleProvider(e) {
    const {
      providerId: n,
      connectorId: a,
      adapter: i,
      input: o,
      allowMockFallback: r,
      timeoutMs: s,
      signal: c,
      onProgress: l
    } = e, u = o.mockMode === !0 && !i?.isMock && !i?.manifest.isMock;
    if (this.registry && this.registry.has(a) && !u) {
      const h = await this.registry.invokeWithPolicy(a, o, {
        timeoutMs: s,
        signal: c,
        onProgress: l,
        allowFallback: r,
        allowMockFallback: r
      });
      return {
        output: h.output,
        executedConnectorId: h.connectorId,
        fallbackUsed: h.fallbackUsed,
        fallbackStrategyUsed: h.fallbackStrategyUsed,
        ...h.fallbackReason ? { fallbackReason: h.fallbackReason } : {},
        isMock: h.isMock || h.output.isMock,
        warnings: h.warnings
      };
    }
    if (!i)
      throw new G(
        "CONNECTOR_NOT_FOUND",
        `No AI provider adapter registered for '${n}' ('${a}')`,
        {
          connectorId: a,
          retryable: !1,
          remediationHints: [
            `Register '${a}' in ConnectorRegistry or pass an adapter for '${n}'.`
          ]
        }
      );
    if (!Number.isFinite(s) || s <= 0)
      throw new G(
        "SANDBOX_VIOLATION",
        `timeoutMs must be a positive finite number (received ${String(s)})`,
        { connectorId: a, retryable: !1 }
      );
    const m = `direct_${a}_${this.nowFn()}`, d = $s(
      c,
      s,
      (h) => new G(
        h === "aborted" ? "ABORTED" : "TIMEOUT",
        h === "aborted" ? `Direct invocation '${m}' on '${a}' was aborted by caller` : `Direct invocation '${m}' on '${a}' timed out after ${s}ms`,
        {
          connectorId: a,
          retryable: h === "timeout",
          details: { requestId: m, timeoutMs: s }
        }
      )
    ), f = {
      requestId: m,
      signal: d.signal,
      timeoutMs: s,
      isFallbackExecution: !1,
      onProgress: l,
      getSecretEnv: () => {
      },
      hasSecretEnv: () => !1
    };
    try {
      const h = Promise.resolve().then(
        () => i.invoke(o, f)
      ), p = await d.raceAbort(h);
      return {
        output: p,
        executedConnectorId: i.manifest.id,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: i.isMock || i.manifest.isMock || p.isMock,
        warnings: []
      };
    } catch (h) {
      throw d.isParentAborted() ? new G(
        "ABORTED",
        `Direct invocation '${m}' on '${a}' was aborted by caller`,
        { connectorId: a, retryable: !1, cause: h }
      ) : d.isTimedOut() ? new G(
        "TIMEOUT",
        `Direct invocation '${m}' on '${a}' timed out after ${s}ms`,
        { connectorId: a, retryable: !0, details: { requestId: m, timeoutMs: s }, cause: h }
      ) : h;
    } finally {
      d.dispose();
    }
  }
  buildCancelledRecord(e) {
    const n = {
      id: e.variantId,
      batchId: e.batchId,
      providerId: e.providerId,
      modelName: e.modelName,
      status: "cancelled",
      latencyMs: e.latencyMs,
      createdAt: e.createdAt,
      completedAt: new Date(this.nowFn()).toISOString()
    };
    return e.emit({
      type: "variant_cancelled",
      batchId: e.batchId,
      variantId: e.variantId,
      providerId: e.providerId,
      modelName: e.modelName,
      latencyMs: e.latencyMs,
      timestamp: new Date(this.nowFn()).toISOString()
    }), Object.freeze({
      variant: n,
      providerId: e.providerId,
      connectorId: e.connectorId,
      isMock: !!(e.isMock || e.providerId === "mock"),
      executionMode: "cancelled",
      fallbackUsed: !1,
      fallbackStrategyUsed: "none",
      resolution: e.resolution,
      durationSeconds: e.request.durationSeconds,
      fps: e.request.fps,
      attempts: e.attempts,
      errorCode: "ABORTED",
      warnings: Object.freeze([]),
      remediationHints: Object.freeze([])
    });
  }
}
function Js(t, e, n, a) {
  return a && n > 0 ? "cancelled" : t > 0 && e === 0 && n === 0 ? "completed" : t > 0 && (e > 0 || n > 0) ? "partial" : n > 0 && e === 0 ? "cancelled" : "failed";
}
const io = me({
  takeId: U().min(1),
  batchId: U().min(1),
  variantId: U().min(1),
  providerId: Ea,
  modelName: U().min(1),
  label: U().min(1),
  prompt: U().min(1),
  seed: X().int().nullable(),
  latencyMs: X().finite().nonnegative().nullable(),
  costEstimateUsd: X().finite().nonnegative().nullable(),
  resolution: to,
  durationSeconds: X().finite().positive(),
  fps: X().finite().positive(),
  isMock: Ie(),
  assetUri: U().min(1).optional(),
  thumbnailUri: U().min(1).optional(),
  mimeType: U().min(1).optional(),
  score: X().min(0).max(1).optional(),
  createdAt: U().min(1)
});
function Qs(t, e, n = {}) {
  const a = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), i = n.resolution ?? Qe(e.aspectRatio, t.providerId), o = n.fps ?? 24;
  return io.parse({
    takeId: n.takeId ?? `take_${t.id}`,
    batchId: e.id,
    variantId: t.id,
    providerId: t.providerId,
    modelName: t.modelName,
    label: n.label ?? `${t.providerId} · ${t.modelName}${a ? " [MOCK]" : ""}`,
    prompt: e.prompt,
    seed: t.seed ?? null,
    latencyMs: t.latencyMs ?? null,
    costEstimateUsd: t.costEstimateUsd ?? null,
    resolution: i,
    durationSeconds: e.durationSeconds,
    fps: o,
    isMock: a,
    ...t.assetUri ? { assetUri: t.assetUri } : {},
    ...t.thumbnailUri ? { thumbnailUri: t.thumbnailUri } : {},
    ...n.mimeType ? { mimeType: n.mimeType } : {},
    ...n.score !== void 0 ? { score: n.score } : {},
    createdAt: t.createdAt
  });
}
function _d(t, e, n = {}) {
  return Qs(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function Sd(t) {
  const e = io.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, a = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), i = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), o = be(
    Q(0, e.fps),
    an(e.durationSeconds, e.fps)
  );
  return Ro.parse({
    id: e.takeId,
    clipId: t.targetClipId,
    batchId: e.batchId,
    variantId: e.variantId,
    providerId: e.providerId,
    label: e.label,
    status: t.status ?? "candidate",
    mediaRef: {
      uri: n,
      kind: a,
      availableRange: o,
      mimeType: i,
      metadata: {
        modelName: e.modelName,
        isMock: e.isMock,
        resolution: Ns(e.resolution),
        width: e.resolution.width,
        height: e.resolution.height,
        durationSeconds: e.durationSeconds,
        fps: e.fps,
        ...e.latencyMs !== null ? { latencyMs: e.latencyMs } : {},
        ...e.costEstimateUsd !== null ? { costEstimateUsd: e.costEstimateUsd } : {}
      }
    },
    prompt: e.prompt,
    ...e.seed !== null ? { seed: e.seed } : {},
    ...e.score !== void 0 ? { score: e.score } : {},
    createdAt: e.createdAt
  });
}
class ft extends Error {
  code = "SSRF_HOST_BLOCKED";
  status = 403;
  statusCode = 403;
  blockedUrl;
  constructor(e, n) {
    super(e), this.name = "FalSsrfBlockedError", this.blockedUrl = n;
  }
}
const ec = /^\d{1,3}(?:\.\d{1,3}){3}$/, tc = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
function nc(t) {
  const e = t.toLowerCase().replace(/\.$/, "");
  return !!(e.startsWith("[") || e.includes(":") || ec.test(e) || /^0x[0-9a-f]+$/i.test(e) || /^\d+$/.test(e) || e === "localhost" || e.endsWith(".localhost") || e.endsWith(".local"));
}
function ac() {
  return globalThis;
}
function ic(t, e) {
  if (typeof t != "string" || t.trim().length === 0)
    throw new ft(
      `SSRF_HOST_BLOCKED: empty ${e} URL`,
      String(t ?? "")
    );
  if (/[\u0000-\u0020\u007f-\u009f\s]/.test(t))
    throw new ft(
      `SSRF_HOST_BLOCKED: ${e} URL contains whitespace or control characters`,
      t
    );
  const n = ac().URL;
  if (typeof n != "function")
    throw new ft(
      `SSRF_HOST_BLOCKED: URL parser unavailable for ${e}`,
      t
    );
  let a;
  try {
    a = new n(t);
  } catch {
    throw new ft(
      `SSRF_HOST_BLOCKED: malformed ${e} URL`,
      t
    );
  }
  if (a.protocol !== "https:")
    throw new ft(
      `SSRF_HOST_BLOCKED: ${e} URL must use strict https: protocol (received "${a.protocol}")`,
      t
    );
  if (a.username.length > 0 || a.password.length > 0)
    throw new ft(
      `SSRF_HOST_BLOCKED: ${e} URL must not embed credentials`,
      t
    );
  if (a.port !== "" && a.port !== "443")
    throw new ft(
      `SSRF_HOST_BLOCKED: ${e} URL must use default HTTPS port 443 (received port "${a.port}")`,
      t
    );
  if (nc(a.hostname))
    throw new ft(
      `SSRF_HOST_BLOCKED: IP literal or loopback/private host "${a.hostname}" is strictly forbidden`,
      t
    );
  return a;
}
function oc(t) {
  const n = ic(t, "fal media reference").hostname.replace(/\.$/, "").split(".");
  if (!/^https:\/\/[^/?#@\\]+(?=[/?#]|$)/i.test(t) || t.includes("\\") || n.length < 2 || n.some((a) => !tc.test(a)))
    throw new ft("SSRF_HOST_BLOCKED: invalid fal media reference URL", t);
  return t;
}
const Pt = U().transform(oc), pa = me({
  prompt: U().refine((t) => t.trim().length > 0, "must not be blank"),
  resolution: Oo.optional(),
  audio: Ie().optional(),
  enable_safety_checker: Ie().optional()
}), oo = X().finite().transform(No).optional(), di = pa.extend({
  duration: oo,
  aspect_ratio: $o.optional()
}), Qn = {
  reference_image_urls: ue(Pt).max(50).optional(),
  reference_video_urls: ue(Pt).max(10).optional(),
  reference_audio_urls: ue(Pt).max(10).optional()
};
di.extend({
  start_image_url: Pt.optional(),
  end_image_url: Pt.optional()
}), di.extend(Qn), pa.extend({
  ...Qn,
  video_url: Pt
}), pa.extend({
  video_url: Pt,
  reference_video_urls: Qn.reference_video_urls,
  duration: oo
});
me({
  endpoint_id: U(),
  kind: U().nullish(),
  metadata: me({
    display_name: U(),
    category: Po,
    description: U().nullish(),
    status: U().nullish(),
    tags: ue(U()).nullish(),
    thumbnail_url: U().nullish(),
    model_url: U().nullish(),
    license_type: U().nullish(),
    kind: U().nullish()
  })
});
me({
  models: ue(Ni()),
  next_cursor: U().min(1).max(2048).nullish(),
  has_more: Ie().optional()
});
me({
  endpoint_id: U(),
  unit_price: X().finite().nonnegative().nullish(),
  unit: U().nullish(),
  currency: U()
});
me({ prices: ue(Ni()) });
const ro = "builtin.local-tts", rc = "Samantha", sc = "Tingting", cc = Oe([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), so = mn([Ze(1), Ze(2)]);
me({
  text: U().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: Ca,
  outputPath: U().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: wi.default(48e3),
  channels: so.default(2)
});
me({
  outputPath: U().min(1),
  sampleRateHz: wi,
  channels: so,
  durationSeconds: X().finite().positive(),
  rmsDb: X().finite(),
  tier: Ti,
  connectorId: U().min(1),
  synthesisBackend: cc,
  isMock: Ze(!1),
  voiceProfileId: U().min(1),
  voiceName: U().min(1),
  warnings: ue(U()).default([])
});
function lc(t) {
  return t.trim().toLowerCase().startsWith("zh") ? sc : rc;
}
function wd(t = {}) {
  const e = t.language ?? "en-US", n = lc(e), a = t.externalVoiceId ?? n, i = t.displayName ?? `Built-in Narrator (${a})`, o = Ca.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: i,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? ro,
    externalVoiceId: a,
    ...t.referenceSampleUri !== void 0 ? { referenceSampleUri: t.referenceSampleUri } : {},
    language: e,
    speakingRate: t.speakingRate ?? 1,
    emotion: t.emotion ?? "neutral",
    pitchSemitones: t.pitchSemitones ?? 0,
    locked: t.locked ?? !0
  });
  return Object.freeze(o);
}
function Td(t) {
  return Object.freeze(Ca.parse(t));
}
const dc = -14, uc = -1, mc = 11;
me({
  input_i: X().finite(),
  input_tp: X().finite(),
  input_lra: X().finite(),
  input_thresh: X().finite(),
  target_offset: X().finite(),
  output_i: X().finite().optional(),
  output_tp: X().finite().optional(),
  output_lra: X().finite().optional(),
  output_thresh: X().finite().optional(),
  normalization_type: U().min(1).optional()
});
function Ed(t = dc, e = {}) {
  const n = Do.parse({
    sampleRateHz: e.sampleRateHz ?? 48e3,
    targetLufs: e.targetLufs ?? t,
    truePeakDbtp: e.truePeakDbtp ?? uc,
    loudnessRangeLu: e.loudnessRangeLu ?? mc,
    ducking: {
      enabled: e.ducking?.enabled ?? !0,
      dialogueTrackIds: e.ducking?.dialogueTrackIds ?? [
        "track-dialogue-1"
      ],
      bgmTrackIds: e.ducking?.bgmTrackIds ?? ["track-bgm-1"],
      attenuationDb: e.ducking?.attenuationDb ?? -12,
      attackMs: e.ducking?.attackMs ?? 25,
      releaseMs: e.ducking?.releaseMs ?? 250,
      thresholdDb: e.ducking?.thresholdDb ?? -24
    }
  });
  return Object.freeze({
    ...n,
    ducking: Object.freeze({
      ...n.ducking,
      dialogueTrackIds: Object.freeze([...n.ducking.dialogueTrackIds]),
      bgmTrackIds: Object.freeze([...n.ducking.bgmTrackIds])
    })
  });
}
const fc = Object.freeze(["audio:tts", "audio:auto-ducking", "audio:loudness-norm"]);
class Ad {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? ro;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = bt({
      id: n,
      version: "1.0.0",
      displayName: e.displayName ?? "OVS Built-in Audio Consistency (Local TTS + FFmpeg Ducking & Loudnorm)",
      description: "Zero-external-MCP baseline audio consistency engine providing real 48kHz voiceover synthesis, sidechain auto-ducking, and dual-pass EBU R128 loudness normalization.",
      kind: "audio-subtitle",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...fc],
      sandbox: {
        networkHosts: [],
        filesystemRoots: [...e.filesystemRoots ?? []],
        requiresHostBinary: !1,
        secretEnvVars: []
      },
      fallbackStrategy: "none"
    });
  }
  async healthCheck(e) {
    const n = this.now(), a = this.isHealthyCheck ? await this.isHealthyCheck(e) : !0, i = Math.max(0, this.now() - n);
    return {
      connectorId: this.manifest.id,
      status: a ? "ready" : "unavailable",
      latencyMs: i,
      checkedAt: new Date(this.now()).toISOString(),
      diagnostics: {
        tier: "builtin_baseline",
        headlessOnly: !0,
        capabilitiesCount: this.manifest.capabilities.length
      },
      remediationHints: a ? [] : [
        "Ensure the local audio toolchain (macOS say / FFmpeg or built-in PCM cadence fallback) is operational."
      ]
    };
  }
  async invoke(e, n) {
    if (this.executor) {
      const a = await this.executor(e, n);
      return {
        connectorId: this.manifest.id,
        tier: "builtin_baseline",
        capability: e.capability,
        isMock: !1,
        executedLocally: !0,
        result: a
      };
    }
    return {
      connectorId: this.manifest.id,
      tier: "builtin_baseline",
      capability: e.capability,
      isMock: !1,
      executedLocally: !1,
      result: {
        planned: !0,
        capability: e.capability,
        payload: e.payload
      }
    };
  }
}
const hc = 5, co = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), pc = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, gc = /^(?:javascript|vbscript):/i, bc = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function ui() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function Ba(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || gc.test(e) ? !1 : e.startsWith("data:") ? bc.test(e) : e.startsWith("/") ? e.length > 1 : pc.test(e);
}
function vc(t) {
  return co.has(t);
}
class lo extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function yc(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function _n(t, e, n, a, i, o) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: a,
    scope: i,
    message: o
  });
}
function za(t, e, n = {}, a = {}) {
  const i = ui(), o = a.validateSchemas ?? !0, r = a.requireVisualReferenceUris ?? !0, s = a.budgetMs ?? hc, c = o ? t.map((w) => Lo.parse(w)) : t.map((w) => ({
    ...w,
    canonicalTraitTokens: w.canonicalTraitTokens ?? [],
    referenceUris: w.referenceUris ?? []
  })), l = o ? e.map((w) => Fo.parse(w)) : [...e], u = [], m = [];
  for (const w of l)
    w.enabled ? yc(w, n) || m.push(w.id) : u.push(w.id);
  const d = Uo(
    c,
    l,
    n
  ), f = [], h = [];
  for (const w of d.warnings)
    w.code === "DUPLICATE_LOCK_SAME_SCOPE" && h.push(Object.freeze({ ...w }));
  for (const w of d.effectiveLocks) {
    const { lock: g, asset: k, assetId: T } = w;
    if (!k) {
      f.push(
        _n(
          "ASSET_REFERENCE_MISSING",
          "error",
          g.id,
          T,
          g.scope,
          `ConsistencyLock '${g.id}' references missing assetId '${T}'.`
        )
      );
      continue;
    }
    if (co.has(k.kind)) {
      if (k.referenceUris.filter(Ba).length === 0) {
        const I = g.strength === "strict" && r ? "error" : "warning", A = _n(
          "ASSET_REFERENCE_MISSING",
          I,
          g.id,
          k.id,
          g.scope,
          `Visual asset '${k.id}' (${k.kind}) has no usable referenceUris for ${g.strength} ConsistencyLock '${g.id}'.`
        );
        I === "error" ? f.push(A) : h.push(A);
      }
      continue;
    }
    if (k.kind === "brand_palette" && (!k.brandHexColors || k.brandHexColors.length === 0)) {
      const D = g.strength === "strict" ? "error" : "warning", I = _n(
        "ASSET_REFERENCE_MISSING",
        D,
        g.id,
        k.id,
        g.scope,
        `Brand palette asset '${k.id}' has no brandHexColors defined for ${g.strength} ConsistencyLock '${g.id}'.`
      );
      D === "error" ? f.push(I) : h.push(I);
      continue;
    }
    if (k.kind === "lut_preset" && !k.lutId) {
      const D = g.strength === "strict" ? "error" : "warning", I = _n(
        "ASSET_REFERENCE_MISSING",
        D,
        g.id,
        k.id,
        g.scope,
        `LUT preset asset '${k.id}' is missing lutId for ${g.strength} ConsistencyLock '${g.id}'.`
      );
      D === "error" ? f.push(I) : h.push(I);
    }
  }
  const p = Object.freeze(
    d.effectiveLocks.map(
      (w) => Object.freeze({
        assetId: w.assetId,
        lock: on(w.lock),
        asset: w.asset ? on(w.asset) : null,
        effectiveScope: w.effectiveScope,
        overriddenLockIds: Object.freeze([...w.overriddenLockIds])
      })
    )
  ), b = Math.max(0, ui() - i), _ = Object.freeze([...f, ...h]);
  return Object.freeze({
    target: on(d.target),
    effectiveLocks: p,
    valid: f.length === 0,
    errors: Object.freeze(f),
    warnings: Object.freeze(h),
    issues: _,
    ignoredDisabledLockIds: Object.freeze(u),
    nonMatchingScopeLockIds: Object.freeze(m),
    resolutionDurationMs: b,
    budgetMs: s,
    withinLatencyBudget: b <= s
  });
}
const Mc = Oe([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), xc = me({
  code: Mc,
  message: U().min(1),
  lockIds: ue(U().min(1)),
  assetIds: ue(U().min(1)).optional(),
  providerId: U().min(1).optional()
}), kc = me({
  lutId: U().min(1).optional(),
  brandHexColors: ue(U().min(1)).optional()
});
me({
  appliedLockIds: ue(U().min(1)),
  visualReferenceLockIds: ue(U().min(1)).optional(),
  canonicalTraitTokens: ue(U().min(1)),
  promptConstraintBlock: U(),
  primaryReferenceUris: ue(U().min(1)),
  seedAnchor: X().int().optional(),
  framingAnchor: Ei.optional(),
  paletteLutRef: kc.optional(),
  tier: Ti,
  warnings: ue(xc)
});
const ga = {
  project: 1,
  track: 2,
  clip: 3
}, mi = {
  guided: 1,
  strict: 2
};
function Ic(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const a = ga[n.effectiveScope] - ga[e.effectiveScope];
      if (a !== 0)
        return a;
      const i = mi[n.lock.strength] - mi[e.lock.strength];
      if (i !== 0)
        return i;
      const o = n.lock.weight - e.lock.weight;
      if (o !== 0)
        return o;
      const r = e.assetId.localeCompare(n.assetId);
      return r !== 0 ? r : e.lock.id.localeCompare(n.lock.id);
    })
  );
}
function Dt(t) {
  return Object.freeze({
    code: t.code,
    message: t.message,
    lockIds: Object.freeze([...t.lockIds]),
    ...t.assetIds !== void 0 ? { assetIds: Object.freeze([...t.assetIds]) } : {},
    ...t.providerId !== void 0 ? { providerId: t.providerId } : {}
  });
}
function _c(t) {
  if (t.assetSummaries.length === 0)
    return "";
  const e = [
    "[OVS_CONSISTENCY_CONSTRAINTS]",
    `[ASSETS] ${t.assetSummaries.join("; ")}`
  ];
  return t.canonicalTraitTokens.length > 0 && e.push(`[TRAITS] ${t.canonicalTraitTokens.join(", ")}`), t.framingAnchor !== void 0 && e.push(`[FRAMING] ${t.framingAnchor}`), t.paletteLutRef?.brandHexColors && t.paletteLutRef.brandHexColors.length > 0 && e.push(`[PALETTE] ${t.paletteLutRef.brandHexColors.join(", ")}`), t.paletteLutRef?.lutId !== void 0 && e.push(`[LUT] ${t.paletteLutRef.lutId}`), t.seedAnchor !== void 0 && e.push(`[SEED_ANCHOR] ${String(t.seedAnchor)}`), e.push("[/OVS_CONSISTENCY_CONSTRAINTS]"), e.join(`
`);
}
function Sc(t) {
  return "effectiveLocks" in t && Array.isArray(t.effectiveLocks);
}
function wc(t) {
  return "resolutionDurationMs" in t && "ignoredDisabledLockIds" in t && "nonMatchingScopeLockIds" in t && "budgetMs" in t && "withinLatencyBudget" in t;
}
function uo(t, e = {}) {
  const n = Sc(t) ? t : za(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const M = wc(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new lo(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((v) => v.message).join("; ")}`,
      M
    );
  }
  const a = e.tier ?? "builtin_baseline", i = Ic(n.effectiveLocks), o = [], r = [], s = [], c = /* @__PURE__ */ new Map(), l = [], u = [], m = /* @__PURE__ */ new Set(), d = [];
  for (const M of n.issues)
    d.push(
      Dt({
        code: M.code,
        message: M.message,
        lockIds: [M.lockId],
        assetIds: [M.assetId]
      })
    );
  let f;
  const h = [];
  let p;
  const b = [];
  let _;
  const w = [], g = /* @__PURE__ */ new Set();
  let k = 0;
  for (const M of i) {
    const { lock: v, asset: P } = M;
    if (!P)
      continue;
    o.push(v.id);
    const $ = P.referenceUris.map((y) => y.trim()).filter(Ba);
    (vc(P.kind) || $.length > 0) && r.push(v.id), s.push(
      `${P.name} (${P.kind}, ${v.strength}, w=${v.weight.toFixed(2)})`
    );
    const x = (v.strength === "strict" ? 2 : 1) * Math.max(0, v.weight), E = ga[M.effectiveScope];
    for (const y of P.canonicalTraitTokens) {
      const C = y.trim();
      if (C.length === 0)
        continue;
      const N = C.toLowerCase(), F = c.get(N);
      F ? (x > F.score || x === F.score && E > F.scopeRank) && (F.token = C, F.score = x, F.scopeRank = E) : (c.set(N, {
        token: C,
        score: x,
        scopeRank: E,
        order: k
      }), k += 1);
    }
    if ($.length > 0) {
      l.push($[0]);
      for (let y = 1; y < $.length; y += 1)
        u.push($[y]);
    }
    if (typeof P.seedAnchor == "number" && Number.isInteger(P.seedAnchor) && (h.push({
      lockId: v.id,
      assetId: P.id,
      value: P.seedAnchor
    }), f === void 0 && (f = P.seedAnchor)), P.framingAnchor !== void 0 && (b.push({
      lockId: v.id,
      assetId: P.id,
      value: P.framingAnchor
    }), p === void 0 && (p = P.framingAnchor)), P.lutId !== void 0 && _ === void 0 && (_ = P.lutId), P.brandHexColors)
      for (const y of P.brandHexColors) {
        const C = y.trim().toUpperCase();
        C.length > 0 && !g.has(C) && (g.add(C), w.push(C));
      }
  }
  const T = new Set(h.map((M) => M.value));
  T.size > 1 && f !== void 0 && d.push(
    Dt({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[...T].join(", ")}); selected highest-priority seedAnchor ${f}.`,
      lockIds: h.map((M) => M.lockId),
      assetIds: h.map((M) => M.assetId)
    })
  );
  const D = new Set(b.map((M) => M.value));
  D.size > 1 && p !== void 0 && d.push(
    Dt({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...D].join(", ")}); selected highest-priority framingAnchor '${p}'.`,
      lockIds: b.map((M) => M.lockId),
      assetIds: b.map((M) => M.assetId)
    })
  );
  const I = [];
  for (const M of [...l, ...u])
    m.has(M) || (m.add(M), I.push(M));
  const A = [...c.values()].sort((M, v) => v.score !== M.score ? v.score - M.score : v.scopeRank !== M.scopeRank ? v.scopeRank - M.scopeRank : M.order - v.order).map((M) => M.token), S = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? A.slice(0, e.maxTraitTokens) : A, R = _ !== void 0 || w.length > 0 ? Object.freeze({
    ..._ !== void 0 ? { lutId: _ } : {},
    ...w.length > 0 ? { brandHexColors: Object.freeze(w) } : {}
  }) : void 0, L = _c({
    assetSummaries: s,
    canonicalTraitTokens: S,
    framingAnchor: p,
    paletteLutRef: R,
    seedAnchor: f
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(o),
    visualReferenceLockIds: Object.freeze(r),
    canonicalTraitTokens: Object.freeze(S),
    promptConstraintBlock: L,
    primaryReferenceUris: Object.freeze(I),
    ...f !== void 0 ? { seedAnchor: f } : {},
    ...p !== void 0 ? { framingAnchor: p } : {},
    ...R !== void 0 ? { paletteLutRef: R } : {},
    tier: a,
    warnings: Object.freeze(d)
  });
}
function Tc(t, e, n, a = {}) {
  const i = n.trim(), o = a.promptPlacement ?? "prefix", r = t.warnings.map(Dt), s = t.promptConstraintBlock.length === 0 ? i : i.length === 0 ? t.promptConstraintBlock : o === "suffix" ? `${i}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${i}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, r.push(
    Dt({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const d = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, f = d !== void 0 && t.primaryReferenceUris.length > d ? t.primaryReferenceUris.slice(0, d) : [...t.primaryReferenceUris];
    return d !== void 0 && t.primaryReferenceUris.length > d && r.push(
      Dt({
        code: "REFERENCE_IMAGES_TRUNCATED",
        providerId: e.providerId,
        lockIds: t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? t.visualReferenceLockIds : t.appliedLockIds,
        message: `Provider '${e.providerId}' accepts at most ${d} reference image(s); truncated ${t.primaryReferenceUris.length} URI(s) to top ${d} by priority.`
      })
    ), Object.freeze({
      providerId: e.providerId,
      prompt: s,
      basePrompt: i,
      promptConstraintBlock: t.promptConstraintBlock,
      canonicalTraitTokens: Object.freeze([...t.canonicalTraitTokens]),
      referenceImageUris: Object.freeze(f),
      ...f[0] !== void 0 ? { referenceImageUri: f[0] } : {},
      ...c !== void 0 ? { seed: c } : {},
      ...t.framingAnchor !== void 0 ? { framing: t.framingAnchor } : {},
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: on(t.paletteLutRef) } : {},
      appliedLockIds: Object.freeze([...t.appliedLockIds]),
      ignoredLockIds: Object.freeze([]),
      referenceImagesApplied: f.length > 0,
      tier: t.tier,
      warnings: Object.freeze(r)
    });
  }
  const l = t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? [...t.visualReferenceLockIds] : t.primaryReferenceUris.length > 0 ? [...t.appliedLockIds] : [], u = new Set(l), m = t.appliedLockIds.filter(
    (d) => !u.has(d)
  );
  return (l.length > 0 || t.primaryReferenceUris.length > 0) && r.push(
    Dt({
      code: "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: l,
      message: `Provider '${e.providerId}' does not support reference images; visual consistency lock(s) [${l.join(", ")}] were NOT applied as reference images (prompt constraint tokens only).`
    })
  ), Object.freeze({
    providerId: e.providerId,
    prompt: s,
    basePrompt: i,
    promptConstraintBlock: t.promptConstraintBlock,
    canonicalTraitTokens: Object.freeze([...t.canonicalTraitTokens]),
    referenceImageUris: Object.freeze([]),
    ...c !== void 0 ? { seed: c } : {},
    ...t.framingAnchor !== void 0 ? { framing: t.framingAnchor } : {},
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: on(t.paletteLutRef) } : {},
    appliedLockIds: Object.freeze(m),
    ignoredLockIds: Object.freeze(l),
    referenceImagesApplied: !1,
    tier: t.tier,
    warnings: Object.freeze(r)
  });
}
const Ec = Object.freeze([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock"
]), Ac = "builtin.ovs.consistency.reference-pack", Cc = /(?:node[_-]?graph|infinite[_-]?canvas|canvas[_-]?(?:ui|editor|view)|workflow[_-]?(?:ui|editor|canvas)|open[_-]?ui|comfy[_-]?ui[_-]?graph)/i;
class Rc {
  manifest;
  nowFn;
  constructor(e = {}) {
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = bt({
      id: e.id ?? Ac,
      version: e.version ?? "1.0.0",
      displayName: e.displayName ?? "Built-in Reference Pack Consistency Engine",
      description: "Zero-MCP built-in consistency engine compiling layered asset locks into structured Reference Packs.",
      kind: "ai-provider",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...Ec],
      sandbox: {
        networkHosts: [],
        filesystemRoots: [],
        requiresHostBinary: !1,
        secretEnvVars: []
      },
      fallbackStrategy: "none"
    });
  }
  async healthCheck(e) {
    if (e.signal.aborted)
      throw new G(
        "ABORTED",
        `Health check aborted for '${this.manifest.id}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    return Object.freeze({
      connectorId: this.manifest.id,
      status: "ready",
      latencyMs: 0,
      checkedAt: new Date(this.nowFn()).toISOString(),
      diagnostics: {
        tier: "builtin_baseline",
        headlessOnly: !0,
        externalMcpRequired: !1,
        apiKeysRequired: 0
      },
      remediationHints: []
    });
  }
  async invoke(e, n) {
    if (n.signal.aborted)
      throw new G(
        "ABORTED",
        `Reference pack compilation aborted for '${this.manifest.id}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = za(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), i = uo(a, {
      ...e.buildOptions,
      tier: "builtin_baseline"
    });
    return n.onProgress?.({
      progress: 1,
      stage: "reference_pack_compiled",
      message: `Compiled ${i.appliedLockIds.length} consistency lock(s) via builtin_baseline`,
      isMock: !1
    }), i;
  }
}
function Oc(t, e) {
  for (const n of e)
    if (Cc.test(n.mcpToolName))
      throw new G(
        "SANDBOX_VIOLATION",
        `MCP tool '${n.mcpToolName}' on '${t}' violates headlessOnly boundary (UI node-graph / infinite-canvas tools are strictly forbidden)`,
        {
          connectorId: t,
          retryable: !1,
          details: {
            violationType: "headless_ux_boundary_violation",
            mcpToolName: n.mcpToolName
          }
        }
      );
}
function Nc(t) {
  if (t.headlessOnly !== !0)
    throw new G(
      "INVALID_MANIFEST",
      `Consistency connector '${t.id}' must declare headlessOnly: true`,
      { connectorId: t.id, retryable: !1 }
    );
  if (t.kind === "mcp-external") {
    const e = Er.parse(t);
    Oc(e.id, e.toolBindings);
  }
}
function $c(t) {
  for (const e of t.effectiveLocks)
    if (e.asset?.kind === "character")
      return "ai:character-consistency";
  for (const e of t.effectiveLocks)
    if (e.asset?.kind === "product_sku")
      return "ai:product-sku-consistency";
  for (const e of t.effectiveLocks)
    if (e.asset?.kind === "brand_palette" || e.asset?.kind === "lut_preset")
      return "ai:style-palette-lock";
  return "ai:character-consistency";
}
function ba(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function mo(t) {
  return ba(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function Pc(t, e) {
  const n = mo(e) ? e.structuredContent : e;
  if (!ba(n))
    return Object.freeze({
      ...t,
      tier: "external_enhanced"
    });
  const a = new Set(
    t.canonicalTraitTokens.map((h) => h.toLowerCase())
  ), i = [...t.canonicalTraitTokens], o = n.additionalTraitTokens ?? n.canonicalTraitTokens;
  if (Array.isArray(o)) {
    for (const h of o)
      if (typeof h == "string") {
        const p = h.trim();
        p.length > 0 && !a.has(p.toLowerCase()) && (a.add(p.toLowerCase()), i.push(p));
      }
  }
  const r = /* @__PURE__ */ new Set(), s = [], c = n.enhancedReferenceUris ?? n.primaryReferenceUris;
  if (Array.isArray(c))
    for (const h of c)
      typeof h == "string" && Ba(h) && !r.has(h.trim()) && (r.add(h.trim()), s.push(h.trim()));
  for (const h of t.primaryReferenceUris)
    r.has(h) || (r.add(h), s.push(h));
  const l = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, u = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, m = Ei.safeParse(n.framingAnchor), d = m.success ? m.data : t.framingAnchor;
  let f = t.paletteLutRef;
  if (ba(n.paletteLutRef)) {
    const h = n.paletteLutRef, p = typeof h.lutId == "string" && h.lutId.trim().length > 0 ? h.lutId.trim() : t.paletteLutRef?.lutId, b = Array.isArray(h.brandHexColors) ? h.brandHexColors.filter(
      (_) => typeof _ == "string" && _.trim().length > 0
    ) : t.paletteLutRef?.brandHexColors;
    (p !== void 0 || b && b.length > 0) && (f = Object.freeze({
      ...p !== void 0 ? { lutId: p } : {},
      ...b && b.length > 0 ? { brandHexColors: Object.freeze([...b]) } : {}
    }));
  }
  return Object.freeze({
    appliedLockIds: t.appliedLockIds,
    ...t.visualReferenceLockIds !== void 0 ? { visualReferenceLockIds: t.visualReferenceLockIds } : {},
    canonicalTraitTokens: Object.freeze(i),
    promptConstraintBlock: l,
    primaryReferenceUris: Object.freeze(s),
    ...u !== void 0 ? { seedAnchor: u } : {},
    ...d !== void 0 ? { framingAnchor: d } : {},
    ...f !== void 0 ? { paletteLutRef: f } : {},
    tier: "external_enhanced",
    warnings: t.warnings
  });
}
class Cd {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new Br(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.builtinConnector = e.builtinConnector ?? new Rc(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.defaultPolicy = Object.freeze({
      preferExternalEnhanced: e.policy?.preferExternalEnhanced ?? !0,
      silentBuiltinFallback: e.policy?.silentBuiltinFallback ?? !0,
      forbidMockForProductionOutput: e.policy?.forbidMockForProductionOutput ?? !0
    }), e.autoRegisterBuiltin !== !1 && !this.registry.has(this.builtinConnector.manifest.id) && this.registry.register(this.builtinConnector);
  }
  getRegistry() {
    return this.registry;
  }
  getBuiltinConnector() {
    return this.builtinConnector;
  }
  async resolveCapability(e, n = {}) {
    const a = {
      ...this.defaultPolicy,
      ...n.policy ?? {}
    };
    return Hn(this.registry, e, {
      policy: a,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, a, i) {
    const o = await Hn(
      this.registry,
      e,
      {
        policy: {
          preferExternalEnhanced: !1,
          silentBuiltinFallback: !0,
          forbidMockForProductionOutput: !0
        },
        ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
        ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
        ...n.signal !== void 0 ? { signal: n.signal } : {}
      }
    );
    if (o.tier !== "builtin_baseline")
      throw new G(
        "CAPABILITY_UNAVAILABLE",
        `External connector failed and no healthy builtin_baseline connector is available for '${e}'`,
        { retryable: !0 }
      );
    const r = await this.registry.invokeWithPolicy(
      o.selectedConnectorId,
      {
        assets: n.assets,
        locks: n.locks,
        target: n.target,
        resolverOptions: n.resolverOptions,
        buildOptions: n.buildOptions
      },
      {
        requiredCapabilities: [e],
        allowFallback: !1,
        allowMockFallback: !1,
        ...n.invokeTimeoutMs !== void 0 ? { timeoutMs: n.invokeTimeoutMs } : {},
        ...n.signal !== void 0 ? { signal: n.signal } : {}
      }
    ), s = Object.freeze({
      capability: e,
      selectedConnectorId: o.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      fallbackReason: i,
      notice: rn
    });
    return Object.freeze({
      capability: e,
      pack: r.output,
      lockResolution: a,
      resolution: s,
      connectorId: o.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: rn,
      fallbackReason: i
    });
  }
  async compile(e) {
    const n = za(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new lo(
        `Consistency lock preflight failed (${n.errors.map((l) => `${l.code}: ${l.message}`).join("; ")})`,
        n
      );
    const a = e.capability ?? $c(n), i = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, o = await Hn(
      this.registry,
      a,
      {
        policy: i,
        ...e.checkHealth !== void 0 ? { checkHealth: e.checkHealth } : {},
        ...e.healthTimeoutMs !== void 0 ? { healthTimeoutMs: e.healthTimeoutMs } : {},
        ...e.signal !== void 0 ? { signal: e.signal } : {}
      }
    );
    if (o.tier === "dev_mock_only")
      throw new G(
        "MOCK_FORBIDDEN_FOR_PRODUCTION",
        `ConsistencyEngine refuses dev_mock_only connector '${o.selectedConnectorId}' for production consistency compilation`,
        {
          connectorId: o.selectedConnectorId,
          retryable: !1
        }
      );
    const r = this.registry.get(o.selectedConnectorId);
    if (!r)
      throw new G(
        "CONNECTOR_NOT_FOUND",
        `Resolved connector '${o.selectedConnectorId}' is no longer registered`,
        { connectorId: o.selectedConnectorId, retryable: !0 }
      );
    if (Nc(r.manifest), o.tier === "builtin_baseline") {
      const l = await this.registry.invokeWithPolicy(
        o.selectedConnectorId,
        {
          assets: e.assets,
          locks: e.locks,
          target: e.target,
          resolverOptions: e.resolverOptions,
          buildOptions: e.buildOptions
        },
        {
          requiredCapabilities: [a],
          allowFallback: !1,
          allowMockFallback: !1,
          ...e.invokeTimeoutMs !== void 0 ? { timeoutMs: e.invokeTimeoutMs } : {},
          ...e.signal !== void 0 ? { signal: e.signal } : {}
        }
      );
      return Object.freeze({
        capability: a,
        pack: l.output,
        lockResolution: n,
        resolution: o,
        connectorId: o.selectedConnectorId,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        notice: o.notice ?? rn,
        ...o.fallbackReason !== void 0 ? { fallbackReason: o.fallbackReason } : {}
      });
    }
    const s = uo(n, {
      ...e.buildOptions,
      tier: "builtin_baseline"
    }), c = r.manifest.kind === "mcp-external" ? {
      capability: a,
      arguments: {
        target: n.target,
        appliedLockIds: [...s.appliedLockIds],
        canonicalTraitTokens: [...s.canonicalTraitTokens],
        primaryReferenceUris: [...s.primaryReferenceUris],
        promptConstraintBlock: s.promptConstraintBlock,
        ...s.seedAnchor !== void 0 ? { seedAnchor: s.seedAnchor } : {},
        ...s.framingAnchor !== void 0 ? { framingAnchor: s.framingAnchor } : {},
        ...s.paletteLutRef !== void 0 ? { paletteLutRef: s.paletteLutRef } : {}
      }
    } : {
      capability: a,
      target: n.target,
      baselinePack: s,
      assets: e.assets,
      locks: e.locks
    };
    try {
      const l = await this.registry.invokeWithPolicy(o.selectedConnectorId, c, {
        requiredCapabilities: [a],
        allowFallback: !1,
        allowMockFallback: !1,
        ...e.invokeTimeoutMs !== void 0 ? { timeoutMs: e.invokeTimeoutMs } : {},
        ...e.signal !== void 0 ? { signal: e.signal } : {}
      });
      if (mo(l.output) && l.output.isError)
        throw new G(
          "INVOCATION_FAILED",
          `External MCP tool '${l.output.toolName}' on '${o.selectedConnectorId}' returned isError=true`,
          { connectorId: o.selectedConnectorId, retryable: !0 }
        );
      const u = Pc(
        s,
        l.output
      );
      return Object.freeze({
        capability: a,
        pack: u,
        lockResolution: n,
        resolution: o,
        connectorId: o.selectedConnectorId,
        tier: "external_enhanced",
        upgradedFromBuiltin: o.upgradedFromBuiltin,
        externalResult: l.output
      });
    } catch (l) {
      if (He(l) && (l.code === "ABORTED" || l.code === "SANDBOX_VIOLATION") || !i.silentBuiltinFallback)
        throw l;
      const u = `External connector '${o.selectedConnectorId}' failed during invocation (${l instanceof Error ? l.message : String(l)}); silently fell back to built-in baseline`;
      return this.invokeBuiltinFallback(
        a,
        e,
        n,
        u
      );
    }
  }
  async compileAndApplyToProvider(e, n, a, i) {
    const o = await this.compile(e), r = Tc(
      o.pack,
      n,
      a,
      i
    );
    return Object.freeze({
      ...o,
      providerRequest: r
    });
  }
}
const Dc = /* @__PURE__ */ new Set([
  "RED",
  "PINK",
  "ORANGE",
  "YELLOW",
  "GREEN",
  "CYAN",
  "BLUE",
  "PURPLE",
  "MAGENTA",
  "BLACK",
  "WHITE"
]);
function je(t) {
  return JSON.parse(JSON.stringify(t));
}
function Yt(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function Lt(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: Yt(t.startTime),
    duration: Yt(t.duration)
  };
}
function Lc(t) {
  if (!t) return "CYAN";
  const e = t.trim().toUpperCase();
  if (Dc.has(e))
    return e;
  const n = /^#?([0-9A-F]{6})$/.exec(e);
  if (!n?.[1])
    return "CYAN";
  const a = n[1], i = Number.parseInt(a.slice(0, 2), 16), o = Number.parseInt(a.slice(2, 4), 16), r = Number.parseInt(a.slice(4, 6), 16);
  return i > 210 && o > 210 && r > 210 ? "WHITE" : i < 45 && o < 45 && r < 45 ? "BLACK" : i >= 200 && o >= 160 && r < 100 ? "YELLOW" : i >= 200 && o >= 90 && o < 160 && r < 90 ? "ORANGE" : i >= 180 && o < 110 && r < 110 ? "RED" : i >= 180 && r >= 160 && o < 130 ? "MAGENTA" : r >= 160 && i >= 120 && o < 160 ? "PURPLE" : o >= 160 && r >= 160 && i < 140 ? "CYAN" : o >= 150 && i < 140 && r < 160 ? "GREEN" : r >= 160 && i < 120 ? "BLUE" : "PINK";
}
function fi(t, e) {
  const n = t.availableRange ? Lt(t.availableRange) : null, a = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (a.mimeType = t.mimeType), t.metadata !== void 0 && (a.mediaMetadata = je(t.metadata)), t.kind === "missing" ? {
    OTIO_SCHEMA: "MissingReference.1",
    name: e,
    available_range: n,
    metadata: { ovs: a }
  } : {
    OTIO_SCHEMA: "ExternalReference.1",
    name: e,
    available_range: n,
    target_url: t.uri,
    metadata: { ovs: a }
  };
}
function fo(t) {
  const e = t.duration ?? Q(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = je(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: Lc(t.color),
    marked_range: Lt(be(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function Fc(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: Lt(
      be(t.time, Q(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: je(t)
      }
    }
  };
}
function Uc(t, e) {
  if (!t) return [];
  const n = [];
  for (const a of t.nodes)
    if (a.kind === "lut_3d" && a.params.lutId !== null) {
      const i = e.get(a.params.lutId);
      i && n.push({
        lutId: i.id,
        title: i.title,
        size: i.size,
        sidecarFile: `luts/${i.id}.cube`,
        intensity: a.params.intensity
      });
    }
  return n;
}
function Bc(t) {
  return t === "audio" ? "Audio" : "Video";
}
function zc(t, e, n, a, i) {
  const o = fi(t.mediaRef, t.name), r = {
    DEFAULT_MEDIA: o
  }, s = a.includeTakeCandidates ? t.takes.map((f) => je(f)) : t.takes.filter((f) => f.id === t.activeTakeId).map((f) => je(f));
  for (const f of s)
    r[f.id] = fi(f.mediaRef, f.label);
  const c = t.nodeGraphId ? e.get(t.nodeGraphId) : void 0, l = Uc(c, n), u = [];
  c && u.push({
    OTIO_SCHEMA: "Effect.1",
    name: c.name,
    effect_name: "OVS.NodeGraph",
    metadata: {
      ovs: {
        nodeGraphId: c.id,
        nodeGraphName: c.name,
        nodeCount: c.nodes.length,
        edgeCount: c.edges.length,
        lutSidecars: l
      }
    }
  });
  const m = [];
  if (a.includeMarkers) {
    for (const f of t.markers)
      m.push(fo(f));
    for (const f of t.beatMarkers)
      m.push(Fc(f));
  }
  const d = {
    clipId: t.id,
    timelineStart: Yt(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: l,
    subtitleCues: t.subtitleCues.map((f) => ({
      ...je(f),
      range: Lt(f.range)
    })),
    beatMarkers: t.beatMarkers.map((f) => ({
      ...je(f),
      time: Yt(f.time)
    }))
  };
  return i && (d.overlapsPrevious = !0), t.metadata !== void 0 && (d.clipMetadata = je(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (d.aeCompRef = je(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: Lt(t.sourceRange),
    media_reference: o,
    active_media_reference_key: "DEFAULT_MEDIA",
    media_references: r,
    effects: u,
    markers: m,
    enabled: t.enabled,
    metadata: { ovs: d }
  };
}
function Vc(t, e, n, a, i, o) {
  const r = t.clips.map((m, d) => ({ clip: m, index: d }));
  r.sort((m, d) => {
    const f = oe(m.clip.timelineStart, d.clip.timelineStart);
    return f !== 0 ? f : m.index - d.index;
  });
  const s = [];
  let c = Q(0, e);
  for (const { clip: m } of r) {
    const d = oe(m.timelineStart, c);
    let f = !1;
    if (d > 0) {
      const p = Ce(m.timelineStart, c);
      p.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: Lt(
          be(Q(0, p.rate), p)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: Yt(c)
          }
        }
      });
    } else d < 0 && (f = !0, o.push(
      `Track "${t.id}" (${t.kind}) clip "${m.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      zc(m, n, a, i, f)
    );
    const h = Le(
      be(m.timelineStart, m.sourceRange.duration)
    );
    oe(h, c) > 0 && (c = h);
  }
  const l = i.includeMarkers ? t.markers.map((m) => fo(m)) : [], u = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (u.trackMetadata = je(t.metadata)), {
    OTIO_SCHEMA: "Track.1",
    name: t.name,
    kind: Bc(t.kind),
    source_range: null,
    children: s,
    effects: [],
    markers: l,
    enabled: !t.muted,
    metadata: { ovs: u }
  };
}
function Rd(t, e = {}) {
  const n = Dn.parse(t), a = Bo.parse({
    schemaVersion: e.schemaVersion,
    includeTakeCandidates: e.includeTakeCandidates,
    includeMarkers: e.includeMarkers,
    prettyPrint: e.prettyPrint
  }), i = e.embedLutData ?? !0, o = [], r = new Map(
    n.nodeGraphs.map((f) => [f.id, f])
  ), s = new Map(
    n.luts.map((f) => [f.id, f])
  ), c = [];
  for (const f of n.tracks)
    f.kind === "take-candidates" && !a.includeTakeCandidates || c.push(
      Vc(
        f,
        n.settings.fps,
        r,
        s,
        a,
        o
      )
    );
  const l = n.luts.map((f) => ({
    id: f.id,
    title: f.title,
    size: f.size,
    domainMin: [...f.domainMin],
    domainMax: [...f.domainMax],
    sidecarFile: `luts/${f.id}.cube`,
    ...i ? { data: [...f.data] } : {}
  })), u = {
    schemaVersion: n.schemaVersion,
    otioExportVersion: a.schemaVersion,
    projectId: n.id,
    projectRevision: n.revision,
    settings: je(n.settings),
    playhead: Yt(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: je(n.nodeGraphs),
    luts: l,
    generationBatches: a.includeTakeCandidates ? je(n.generationBatches) : [],
    exportManifests: je(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (u.exportRange = Lt(e.range));
  const m = {
    OTIO_SCHEMA: "Timeline.1",
    name: n.name,
    global_start_time: {
      OTIO_SCHEMA: "RationalTime.1",
      value: 0,
      rate: n.settings.fps
    },
    tracks: {
      OTIO_SCHEMA: "Stack.1",
      name: "tracks",
      source_range: null,
      children: c,
      effects: [],
      markers: [],
      metadata: {}
    },
    metadata: {
      ovs: u
    }
  }, d = a.prettyPrint ? JSON.stringify(m, null, 2) : JSON.stringify(m);
  return { document: m, json: d, warnings: o };
}
function et(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function va(t, e, n) {
  if (!et(t) || t.OTIO_SCHEMA !== "RationalTime.1")
    return n.push({
      code: "INVALID_RATIONAL_TIME",
      path: e,
      message: `Expected RationalTime.1 at ${e}`
    }), !1;
  const a = t.value, i = t.rate;
  return typeof a != "number" || !Number.isSafeInteger(a) ? (n.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${e}.value`,
    message: `RationalTime.value must be a safe integer, received ${String(a)}`
  }), !1) : typeof i != "number" || !Number.isFinite(i) || i <= 0 ? (n.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${e}.rate`,
    message: `RationalTime.rate must be a positive finite number, received ${String(i)}`
  }), !1) : !0;
}
function Nn(t, e, n, a) {
  if (!et(t) || t.OTIO_SCHEMA !== "TimeRange.1")
    return a.push({
      code: "INVALID_TIME_RANGE",
      path: e,
      message: `Expected TimeRange.1 at ${e}`
    }), !1;
  const i = va(
    t.start_time,
    `${e}.start_time`,
    a
  ), o = va(
    t.duration,
    `${e}.duration`,
    a
  );
  if (!i || !o)
    return !1;
  const r = t.duration.value;
  return (n ? r <= 0 : r < 0) ? (a.push({
    code: "INVALID_TIME_RANGE",
    path: `${e}.duration.value`,
    message: n ? `TimeRange duration must be strictly positive at ${e}` : `TimeRange duration must be non-negative at ${e}`
  }), !1) : !0;
}
function hi(t, e, n) {
  if (!et(t)) {
    n.push({
      code: "INVALID_MEDIA_REFERENCE",
      path: e,
      message: `Expected media reference object at ${e}`
    });
    return;
  }
  const a = t.OTIO_SCHEMA;
  if (a === "ExternalReference.1")
    (typeof t.target_url != "string" || t.target_url.trim().length === 0) && n.push({
      code: "INVALID_MEDIA_REFERENCE",
      path: `${e}.target_url`,
      message: "ExternalReference.1 requires a non-empty target_url"
    });
  else if (a !== "MissingReference.1") {
    n.push({
      code: "INVALID_MEDIA_REFERENCE",
      path: `${e}.OTIO_SCHEMA`,
      message: `Unsupported media reference schema "${String(a)}"`
    });
    return;
  }
  t.available_range !== null && t.available_range !== void 0 && Nn(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function pi(t, e, n) {
  if (!et(t) || t.OTIO_SCHEMA !== "Marker.2") {
    n.push({
      code: "INVALID_MARKER",
      path: e,
      message: `Expected Marker.2 at ${e}`
    });
    return;
  }
  typeof t.name != "string" && n.push({
    code: "INVALID_MARKER",
    path: `${e}.name`,
    message: "Marker.2 requires string name"
  }), Nn(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function Od(t) {
  const e = [];
  let n = t;
  if (typeof t == "string")
    try {
      n = JSON.parse(t);
    } catch (l) {
      return {
        valid: !1,
        issues: [
          {
            code: "INVALID_JSON",
            path: "$",
            message: l instanceof Error ? l.message : "Failed to parse JSON"
          }
        ],
        summary: {
          trackCount: 0,
          clipCount: 0,
          gapCount: 0,
          markerCount: 0,
          hasTakeCandidateTracks: !1
        }
      };
    }
  let a = 0, i = 0, o = 0, r = 0, s = !1;
  if (!et(n) || n.OTIO_SCHEMA !== "Timeline.1")
    return e.push({
      code: "INVALID_SCHEMA",
      path: "$.OTIO_SCHEMA",
      message: 'Root object must have OTIO_SCHEMA === "Timeline.1"'
    }), {
      valid: !1,
      issues: e,
      summary: {
        trackCount: a,
        clipCount: i,
        gapCount: o,
        markerCount: r,
        hasTakeCandidateTracks: s
      }
    };
  (typeof n.name != "string" || n.name.trim().length === 0) && e.push({
    code: "INVALID_STRUCTURE",
    path: "$.name",
    message: "Timeline.1 requires a non-empty string name"
  }), n.global_start_time !== null && n.global_start_time !== void 0 && va(
    n.global_start_time,
    "$.global_start_time",
    e
  );
  const c = n.tracks;
  if (!et(c) || c.OTIO_SCHEMA !== "Stack.1")
    e.push({
      code: "INVALID_SCHEMA",
      path: "$.tracks",
      message: 'Timeline.tracks must have OTIO_SCHEMA === "Stack.1"'
    });
  else if (!Array.isArray(c.children))
    e.push({
      code: "INVALID_STRUCTURE",
      path: "$.tracks.children",
      message: "Stack.1 children must be an array"
    });
  else {
    const l = c.children;
    a = l.length, l.forEach((u, m) => {
      const d = `$.tracks.children[${m}]`;
      if (!et(u) || u.OTIO_SCHEMA !== "Track.1") {
        e.push({
          code: "INVALID_SCHEMA",
          path: d,
          message: `Expected Track.1 at ${d}`
        });
        return;
      }
      u.kind !== "Video" && u.kind !== "Audio" && e.push({
        code: "INVALID_TRACK_KIND",
        path: `${d}.kind`,
        message: `Track.1 kind must be "Video" or "Audio", received "${String(u.kind)}"`
      });
      const f = et(u.metadata) ? u.metadata.ovs : void 0;
      if (et(f) && f.trackKind === "take-candidates" && (s = !0), Array.isArray(u.markers) && u.markers.forEach((h, p) => {
        r += 1, pi(h, `${d}.markers[${p}]`, e);
      }), !Array.isArray(u.children)) {
        e.push({
          code: "INVALID_STRUCTURE",
          path: `${d}.children`,
          message: `Track.1 children must be an array at ${d}`
        });
        return;
      }
      u.children.forEach((h, p) => {
        const b = `${d}.children[${p}]`;
        if (!et(h)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: b,
            message: `Expected Clip.2 or Gap.1 object at ${b}`
          });
          return;
        }
        if (h.OTIO_SCHEMA === "Clip.2") {
          if (i += 1, Nn(
            h.source_range,
            `${b}.source_range`,
            !0,
            e
          ), hi(
            h.media_reference,
            `${b}.media_reference`,
            e
          ), et(h.media_references))
            for (const [_, w] of Object.entries(h.media_references))
              hi(
                w,
                `${b}.media_references.${_}`,
                e
              );
          Array.isArray(h.markers) && h.markers.forEach((_, w) => {
            r += 1, pi(_, `${b}.markers[${w}]`, e);
          });
        } else h.OTIO_SCHEMA === "Gap.1" ? (o += 1, Nn(
          h.source_range,
          `${b}.source_range`,
          !1,
          e
        )) : e.push({
          code: "INVALID_SCHEMA",
          path: `${b}.OTIO_SCHEMA`,
          message: `Unsupported Track child schema "${String(h.OTIO_SCHEMA)}"`
        });
      });
    });
  }
  return {
    valid: e.length === 0,
    issues: e,
    summary: {
      trackCount: a,
      clipCount: i,
      gapCount: o,
      markerCount: r,
      hasTakeCandidateTracks: s
    }
  };
}
function $n(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function j(t, e) {
  return `${t}="${$n(e)}"`;
}
function ke(t) {
  const e = nt(t.rate), n = BigInt(t.value) * e.den, a = e.num;
  return `${n.toString()}/${a.toString()}s`;
}
function jc(t) {
  const e = nt(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function Hc(t, e, n) {
  const a = nt(n), i = a.den === 1n ? a.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
  return t === 1920 && e === 1080 ? `FFVideoFormat1080p${i}` : t === 3840 && e === 2160 ? `FFVideoFormat2160p${i}` : t === 1280 && e === 720 ? `FFVideoFormat720p${i}` : `FFVideoFormat${t}x${e}p${i}`;
}
function Gc(t) {
  switch (t) {
    case "rec709":
      return "1-1-1 (Rec. 709)";
    case "srgb":
      return "1-13-1 (sRGB)";
    case "p3":
      return "11-1-1 (Display P3)";
  }
}
function Wc(t) {
  return t % 1e3 === 0 ? `${t / 1e3}k` : `${(t / 1e3).toFixed(1)}k`;
}
function Xc(t, e, n) {
  if (t.startsWith("file://"))
    return t;
  if (t.startsWith("ovs://")) {
    const a = t.slice(6).replace(/^\/+/, "");
    return e === "relative" ? `./${a}` : `file://${(n ?? "/ovs-media").replace(/\/+$/, "")}/${a}`;
  }
  return t.startsWith("/") ? e === "absolute" ? `file://${t}` : `.${t}` : e === "absolute" && n ? `file://${n.replace(/\/+$/, "")}/${t.replace(/^\.\//, "")}` : t;
}
function gi(t, e, n) {
  const a = [
    { key: "com.ovs.clipId", value: t.id }
  ], i = [];
  if (t.nodeGraphId) {
    const o = e.get(t.nodeGraphId);
    if (a.push({ key: "com.ovs.nodeGraphId", value: t.nodeGraphId }), o) {
      i.push(`OVS NodeGraph: ${o.name}`);
      for (const r of o.nodes)
        if (r.enabled) {
          if (r.kind === "lut_3d" && r.params.lutId) {
            const s = n.get(r.params.lutId), c = s ? s.title : r.params.lutId, l = Math.round(r.params.intensity * 100), u = `luts/${r.params.lutId}.cube`;
            i.push(`LUT: ${c} (${u} @ ${l}%)`), a.push({
              key: "com.ovs.lutSidecar",
              value: `${u};intensity=${r.params.intensity.toFixed(2)}`
            });
          }
          if (r.kind === "color_grade") {
            const s = r.params;
            i.push(
              `Grade: exp=${s.exposure}, contrast=${s.contrast}, sat=${s.saturation}, temp=${s.temperature}, tint=${s.tint}`
            ), a.push({
              key: "com.ovs.colorGrade",
              value: `exposure=${s.exposure};contrast=${s.contrast};saturation=${s.saturation};temperature=${s.temperature};tint=${s.tint}`
            });
          }
        }
    }
  }
  if (t.metadata && "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0) {
    const o = typeof t.metadata.aeCompRef == "string" ? t.metadata.aeCompRef : JSON.stringify(t.metadata.aeCompRef);
    i.push(`AE Comp: ${o}`), a.push({ key: "com.ovs.aeCompRef", value: o });
  }
  return {
    note: i.length > 0 ? i.join(" | ") : null,
    metadataEntries: a
  };
}
function sn(t, e, n) {
  const a = Ce(n, e);
  return We(t, a);
}
function ea(t, e, n, a, i, o) {
  const r = [], s = Q(1, i);
  for (const c of t) {
    const l = c.duration && c.duration.value > 0 ? c.duration : s, u = sn(
      n,
      a,
      c.time
    ), m = [
      j("start", ke(u)),
      j("duration", ke(l)),
      j("value", c.name)
    ];
    c.note && m.push(j("note", c.note)), r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  for (const c of e) {
    const l = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, u = sn(
      n,
      a,
      c.time
    ), m = [
      j("start", ke(u)),
      j("duration", ke(s)),
      j("value", l),
      j("note", `strength=${c.strength.toFixed(2)}`)
    ];
    r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  return { lines: r, count: r.length };
}
function Kc(t, e, n, a, i) {
  const o = t.style?.fontSize ?? 24, r = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = Q(0, t.range.startTime.rate), l = [
    j("lane", String(n)),
    j("name", t.id),
    j("offset", ke(e)),
    j("duration", ke(t.range.duration)),
    j("start", ke(c)),
    j("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${i}<caption ${l.join(" ")}>`,
    `${i}  <text><text-style ${j("ref", a)}>${$n(s)}</text-style></text>`,
    `${i}  <text-style-def ${j("id", a)}>`,
    `${i}    <text-style font="Helvetica" ${j("fontSize", String(o))} ${j("fontColor", r)}/>`,
    `${i}  </text-style-def>`,
    `${i}</caption>`
  ].join(`
`);
}
function ta(t, e) {
  for (const n of t)
    if (oe(e, n.start) >= 0 && oe(e, n.end) < 0)
      return n;
  return t[0];
}
function qc(t, e) {
  let n = Q(0, e);
  for (const a of t)
    if (a.kind !== "take-candidates")
      for (const i of a.clips) {
        const o = Le(
          be(i.timelineStart, i.sourceRange.duration)
        );
        oe(o, n) > 0 && (n = o);
        for (const r of i.subtitleCues) {
          const s = Le(r.range);
          oe(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function Nd(t, e = {}) {
  const n = Dn.parse(t), a = zo.parse({
    version: e.version,
    targetApp: e.targetApp,
    mediaPathMode: e.mediaPathMode,
    includeSubtitles: e.includeSubtitles
  }), i = [], o = n.settings.fps, r = new Map(
    n.nodeGraphs.map((y) => [y.id, y])
  ), s = new Map(
    n.luts.map((y) => [y.id, y])
  ), c = [], l = [], u = [];
  let m = 0, d = 0;
  for (const y of n.tracks) {
    if (y.kind === "take-candidates") {
      m += 1;
      for (const C of y.clips)
        d += Math.max(1, C.takes.length);
      continue;
    }
    for (const C of y.clips)
      for (const N of C.takes)
        (N.status !== "active" || N.id !== C.activeTakeId) && (d += 1);
    y.kind === "video" ? c.push(y) : y.kind === "audio" ? l.push(y) : y.kind === "subtitle" && u.push(y);
  }
  let f = 2;
  const h = "r1", p = /* @__PURE__ */ new Map(), b = (y, C, N) => {
    const F = Xc(
      y.mediaRef.uri,
      a.mediaPathMode,
      e.mediaRootDir
    ), O = `${F}|${C ? "V" : ""}${N ? "A" : ""}`, B = p.get(O);
    if (B)
      return B.id;
    const W = `r${f++}`, Y = y.mediaRef.availableRange ?? y.sourceRange, q = [
      j("id", W),
      j("name", y.name),
      j("uid", `ovs-${n.id}-${y.id}`),
      j("start", ke(Y.startTime)),
      j("duration", ke(Y.duration)),
      j("hasVideo", C ? "1" : "0"),
      j("hasAudio", N ? "1" : "0")
    ];
    C && q.push(j("format", h)), N && (q.push(j("audioSources", "1")), q.push(j("audioChannels", "2")), q.push(
      j("audioRate", String(n.settings.sampleRate))
    ));
    const ge = [
      `    <asset ${q.join(" ")}>`,
      `      <media-rep kind="original-media" ${j("src", F)}/>`,
      "    </asset>"
    ].join(`
`);
    return p.set(O, { id: W, xml: ge }), W;
  }, _ = [
    ...c,
    ...l,
    ...u
  ], w = qc(_, o), g = w.value > 0 ? w : Q(Math.max(1, Math.round(o)), o), k = [];
  let T = 0, D = 0, I = 0, A = 0, S = 0;
  const R = c[0];
  if (R && R.clips.length > 0) {
    const y = [...R.clips].sort(
      (N, F) => oe(N.timelineStart, F.timelineStart)
    );
    let C = Q(0, o);
    for (const N of y) {
      if (oe(N.timelineStart, C) > 0) {
        const B = Ce(N.timelineStart, C);
        B.value > 0 && (T += 1, k.push({
          kind: "gap",
          start: C,
          end: N.timelineStart,
          duration: B,
          mediaStart: Q(0, o),
          attachedLines: []
        }));
      }
      const F = b(N, !0, !1), O = Le(
        be(N.timelineStart, N.sourceRange.duration)
      );
      D += 1, k.push({
        kind: "clip",
        start: N.timelineStart,
        end: O,
        duration: N.sourceRange.duration,
        mediaStart: N.sourceRange.startTime,
        clip: N,
        assetId: F,
        attachedLines: []
      }), oe(O, C) > 0 && (C = O);
    }
    if (oe(g, C) > 0) {
      const N = Ce(g, C);
      N.value > 0 && (T += 1, k.push({
        kind: "gap",
        start: C,
        end: g,
        duration: N,
        mediaStart: Q(0, o),
        attachedLines: []
      }));
    }
  } else
    T += 1, k.push({
      kind: "gap",
      start: Q(0, o),
      end: g,
      duration: g,
      mediaStart: Q(0, o),
      attachedLines: []
    });
  if (c.slice(1).forEach((y, C) => {
    const N = C + 1, F = [...y.clips].sort(
      (O, B) => oe(O.timelineStart, B.timelineStart)
    );
    for (const O of F) {
      const B = b(O, !0, !1);
      D += 1;
      const W = ta(k, O.timelineStart), Y = sn(
        W.mediaStart,
        W.start,
        O.timelineStart
      ), q = [
        j("ref", B),
        j("lane", String(N)),
        j("offset", ke(Y)),
        j("name", O.name),
        j("start", ke(O.sourceRange.startTime)),
        j("duration", ke(O.sourceRange.duration)),
        j("tcFormat", "NDF")
      ];
      (!O.enabled || y.muted) && q.push(j("enabled", "0"));
      const { note: ge, metadataEntries: le } = gi(O, r, s), pe = ea(
        O.markers,
        O.beatMarkers,
        O.sourceRange.startTime,
        O.timelineStart,
        o,
        "                "
      );
      A += pe.count;
      const se = [];
      if (ge && se.push(`                <note>${$n(ge)}</note>`), se.push(...pe.lines), le.length > 0) {
        se.push("                <metadata>");
        for (const ee of le)
          se.push(
            `                  <md ${j("key", ee.key)} ${j("value", ee.value)}/>`
          );
        se.push("                </metadata>");
      }
      se.length === 0 ? W.attachedLines.push(`              <asset-clip ${q.join(" ")}/>`) : W.attachedLines.push(
        [
          `              <asset-clip ${q.join(" ")}>`,
          ...se,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), l.forEach((y, C) => {
    const N = -(C + 1), F = `music.A${C + 1}`, O = [...y.clips].sort(
      (B, W) => oe(B.timelineStart, W.timelineStart)
    );
    for (const B of O) {
      const W = b(B, !1, !0);
      I += 1;
      const Y = ta(k, B.timelineStart), q = sn(
        Y.mediaStart,
        Y.start,
        B.timelineStart
      ), ge = [
        j("ref", W),
        j("lane", String(N)),
        j("offset", ke(q)),
        j("name", B.name),
        j("start", ke(B.sourceRange.startTime)),
        j("duration", ke(B.sourceRange.duration)),
        j("audioRole", F),
        j("tcFormat", "NDF")
      ];
      (!B.enabled || y.muted) && ge.push(j("enabled", "0"));
      const le = ea(
        B.markers,
        B.beatMarkers,
        B.sourceRange.startTime,
        B.timelineStart,
        o,
        "                "
      );
      A += le.count, le.lines.length === 0 ? Y.attachedLines.push(`              <asset-clip ${ge.join(" ")}/>`) : Y.attachedLines.push(
        [
          `              <asset-clip ${ge.join(" ")}>`,
          ...le.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), a.includeSubtitles) {
    let y = 1;
    const C = Math.max(1, c.length);
    u.forEach((N, F) => {
      if (N.muted) {
        i.push(`Muted subtitle track "${N.id}" omitted from captions.`);
        return;
      }
      const O = C + F;
      for (const B of N.clips)
        if (B.enabled)
          for (const W of B.subtitleCues) {
            S += 1;
            const Y = ta(k, W.range.startTime), q = sn(
              Y.mediaStart,
              Y.start,
              W.range.startTime
            ), ge = `ts${y++}`;
            Y.attachedLines.push(
              Kc(W, q, O, ge, "              ")
            );
          }
    });
  }
  const L = [];
  for (const y of k) {
    if (y.kind === "gap") {
      const Y = [
        j("name", "Gap"),
        j("offset", ke(y.start)),
        j("duration", ke(y.duration)),
        j("start", ke(y.mediaStart))
      ];
      y.attachedLines.length === 0 ? L.push(`            <gap ${Y.join(" ")}/>`) : L.push(
        [
          `            <gap ${Y.join(" ")}>`,
          ...y.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const C = y.clip, N = [
      j("ref", y.assetId),
      j("offset", ke(C.timelineStart)),
      j("name", C.name),
      j("start", ke(C.sourceRange.startTime)),
      j("duration", ke(C.sourceRange.duration)),
      j("tcFormat", "NDF")
    ];
    (!C.enabled || R?.muted) && N.push(j("enabled", "0"));
    const { note: F, metadataEntries: O } = gi(C, r, s), B = ea(
      C.markers,
      C.beatMarkers,
      C.sourceRange.startTime,
      C.timelineStart,
      o,
      "              "
    );
    A += B.count;
    const W = [];
    if (F && W.push(`              <note>${$n(F)}</note>`), W.push(...y.attachedLines), W.push(...B.lines), O.length > 0) {
      W.push("              <metadata>");
      for (const Y of O)
        W.push(
          `                <md ${j("key", Y.key)} ${j("value", Y.value)}/>`
        );
      W.push("              </metadata>");
    }
    W.length === 0 ? L.push(`            <asset-clip ${N.join(" ")}/>`) : L.push(
      [
        `            <asset-clip ${N.join(" ")}>`,
        ...W,
        "            </asset-clip>"
      ].join(`
`)
    );
  }
  const v = [
    `    <format ${[
      j("id", h),
      j(
        "name",
        Hc(
          n.settings.width,
          n.settings.height,
          o
        )
      ),
      j("frameDuration", jc(o)),
      j("width", String(n.settings.width)),
      j("height", String(n.settings.height)),
      j(
        "colorSpace",
        Gc(n.settings.colorSpace)
      )
    ].join(" ")}/>`,
    ...[...p.values()].map((y) => y.xml)
  ], P = e.eventName ?? (a.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), $ = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, x = [
    j("format", h),
    j("duration", ke(g)),
    j("tcStart", ke(Q(0, o))),
    j("tcFormat", "NDF"),
    j("audioLayout", "stereo"),
    j("audioRate", Wc(n.settings.sampleRate))
  ];
  return {
    xml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<!DOCTYPE fcpxml>",
      `<fcpxml ${j("version", a.version)}>`,
      "  <resources>",
      ...v,
      "  </resources>",
      `  <library ${j("location", $)}>`,
      `    <event ${j("name", P)}>`,
      `      <project ${j("name", n.name)}>`,
      `        <sequence ${x.join(" ")}>`,
      "          <spine>",
      ...L,
      "          </spine>",
      "        </sequence>",
      "      </project>",
      "    </event>",
      "  </library>",
      "</fcpxml>"
    ].join(`
`),
    summary: {
      formatVersion: a.version,
      resourceCount: 1 + p.size,
      committedVideoClips: D,
      committedAudioClips: I,
      subtitleCues: S,
      gapCount: T,
      markerCount: A,
      excludedTakeCandidateTracks: m,
      excludedUnadoptedTakes: d
    },
    warnings: i
  };
}
const Yc = /^(-?\d+)(?:\/([1-9]\d*))?s$/, Zc = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
function Jc(t) {
  return t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function ho(t, e, n) {
  for (let a = 0; a < t.length; a++)
    if (t[a] === "&" && !Zc.test(t.slice(a))) {
      n.push({
        code: "MALFORMED_XML",
        path: e,
        message: `Unescaped '&' detected in XML content at ${e}`
      });
      return;
    }
}
function Qc(t, e, n) {
  const a = {}, i = /([A-Za-z_][\w:.-]*)\s*=\s*"([^"]*)"/g;
  let o = "", r = i.exec(t);
  for (; r !== null; ) {
    const l = r[1], u = r[2];
    l in a && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${l}`,
      message: `Duplicate attribute "${l}" on ${e}`
    }), ho(u, `${e}/@${l}`, n), u.includes("<") && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${l}`,
      message: `Unescaped '<' in attribute "${l}" on ${e}`
    }), a[l] = Jc(u), o += r[0], r = i.exec(t);
  }
  const s = t.replace(/\s+/g, ""), c = o.replace(/\s+/g, "");
  return s.length !== c.length && n.push({
    code: "MALFORMED_XML",
    path: e,
    message: `Malformed attribute syntax on element ${e}`
  }), a;
}
function en(t, e, n, a, i, o) {
  if (t === void 0) return;
  const r = Yc.exec(t);
  if (!r?.[1]) {
    o.push({
      code: "INVALID_RATIONAL_TIME",
      path: `${n}/@${e}`,
      message: `Invalid FCPXML rational time "${t}"`
    });
    return;
  }
  const s = BigInt(r[1]);
  !a && s < 0n && o.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${n}/@${e}`,
    message: `Negative rational time "${t}" not permitted for ${e}`
  }), i && s <= 0n && o.push({
    code: "INVALID_RATIONAL_TIME",
    path: `${n}/@${e}`,
    message: `Rational time "${t}" must be strictly positive for ${e}`
  });
}
function $d(t, e) {
  const n = [], a = t.trim();
  a.startsWith("<?xml") || n.push({
    code: "MISSING_DECLARATION",
    path: "/",
    message: 'FCPXML document must begin with <?xml version="1.0" encoding="UTF-8"?>'
  }), /<!DOCTYPE\s+fcpxml\b/i.test(a) || n.push({
    code: "MISSING_DOCTYPE",
    path: "/",
    message: "FCPXML document must include <!DOCTYPE fcpxml>"
  });
  const i = [], o = [];
  let r = null;
  const s = /(<\?[\s\S]*?\?>|<!DOCTYPE[\s\S]*?>|<!--[\s\S]*?-->|<\/?[A-Za-z_][\w:.-]*(?:\s+[^<>]*)?\/?>)|([^<]+)/g;
  let c = 0, l = s.exec(a);
  for (; l !== null; ) {
    if (l.index !== c) {
      n.push({
        code: "MALFORMED_XML",
        path: `/${i.join("/")}`,
        message: `Unexpected XML token near offset ${c}`
      });
      break;
    }
    c = s.lastIndex;
    const g = l[1], k = l[2];
    if (k !== void 0)
      k.trim().length > 0 && ho(k, `/${i.join("/")}`, n);
    else if (g !== void 0 && !(g.startsWith("<?") || g.startsWith("<!DOCTYPE") || g.startsWith("<!--")))
      if (g.startsWith("</")) {
        const T = g.slice(2, -1).trim(), D = i.pop();
        D !== T && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...i, D ?? ""].join("/")}`,
          message: `Mismatched closing tag </${T}>; expected </${D ?? "EOF"}>`
        });
      } else {
        const T = g.endsWith("/>"), D = g.slice(1, T ? -2 : -1).trim(), I = D.search(/\s/), A = I === -1 ? D : D.slice(0, I), S = I === -1 ? "" : D.slice(I + 1), R = i[i.length - 1] ?? null, L = `/${[...i, A].join("/")}`, M = Qc(S, L, n), v = {
          tagName: A,
          attrs: M,
          parentTag: R,
          insideResources: i.includes("resources"),
          insideSpine: i.includes("spine"),
          path: L
        };
        i.length === 0 && (r !== null && n.push({
          code: "INVALID_ROOT",
          path: L,
          message: "FCPXML document must have exactly one root element"
        }), r = v), o.push(v), T || i.push(A);
      }
    l = s.exec(a);
  }
  c !== a.length && n.push({
    code: "MALFORMED_XML",
    path: `/${i.join("/")}`,
    message: `Unparsed trailing XML content at offset ${c}`
  }), i.length > 0 && n.push({
    code: "UNBALANCED_TAGS",
    path: `/${i.join("/")}`,
    message: `Unclosed XML tag(s): ${i.join(", ")}`
  }), !r || r.tagName !== "fcpxml" ? n.push({
    code: "INVALID_ROOT",
    path: "/",
    message: "Root element must be <fcpxml>"
  }) : r.attrs.version !== "1.10" && r.attrs.version !== "1.11" && n.push({
    code: "INVALID_ROOT",
    path: "/fcpxml/@version",
    message: `Expected FCPXML version "1.10" or "1.11", received "${String(r.attrs.version)}"`
  });
  const u = ["resources", "library", "event", "project", "sequence", "spine"];
  for (const g of u)
    o.some((k) => k.tagName === g) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${g}`,
      message: `Missing required FCPXML element <${g}>`
    });
  const m = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set();
  let h = 0, p = 0, b = 0, _ = 0, w = 0;
  for (const g of o) {
    if (g.insideResources && (g.tagName === "format" || g.tagName === "asset" || g.tagName === "effect")) {
      const k = g.attrs.id;
      k ? m.has(k) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${g.path}/@id`,
        message: `Duplicate resource id "${k}" in <resources>`
      }) : (m.add(k), g.tagName === "format" && d.add(k), g.tagName === "asset" && f.add(k)) : n.push({
        code: "MALFORMED_XML",
        path: g.path,
        message: `Resource <${g.tagName}> is missing required id attribute`
      });
    }
    g.parentTag === "spine" && (h += 1), g.tagName === "asset-clip" && (p += 1), g.tagName === "gap" && (b += 1), g.tagName === "marker" && (_ += 1), g.tagName === "caption" && (w += 1), en(
      g.attrs.frameDuration,
      "frameDuration",
      g.path,
      !1,
      !0,
      n
    ), en(
      g.attrs.duration,
      "duration",
      g.path,
      !1,
      g.tagName === "asset-clip" || g.tagName === "gap" || g.tagName === "caption",
      n
    ), en(
      g.attrs.offset,
      "offset",
      g.path,
      !1,
      !1,
      n
    ), en(
      g.attrs.start,
      "start",
      g.path,
      !0,
      !1,
      n
    ), en(
      g.attrs.tcStart,
      "tcStart",
      g.path,
      !1,
      !1,
      n
    );
    for (const [k, T] of Object.entries(g.attrs))
      (g.insideSpine || g.insideResources) && T.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${g.path}/@${k}`,
        message: `Forbidden take-candidates attribute value "${T}" leaked into FCPXML`
      });
  }
  for (const g of o) {
    if (g.tagName === "asset-clip") {
      const k = g.attrs.ref;
      (!k || !f.has(k)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${g.path}/@ref`,
        message: `<asset-clip ref="${String(k)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (g.tagName === "sequence" || g.tagName === "asset") {
      const k = g.attrs.format;
      k && !d.has(k) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${g.path}/@format`,
        message: `<${g.tagName} format="${k}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set();
    for (const A of e.tracks)
      if (A.kind !== "take-candidates")
        for (const S of A.clips)
          g.add(S.id), k.add(S.mediaRef.uri);
    const T = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new Set();
    for (const A of e.tracks)
      if (A.kind === "take-candidates")
        for (const S of A.clips) {
          g.has(S.id) || T.add(S.id), k.has(S.mediaRef.uri) || D.add(S.mediaRef.uri);
          for (const R of S.takes)
            k.has(R.mediaRef.uri) || D.add(R.mediaRef.uri);
        }
      else
        for (const S of A.clips)
          for (const R of S.takes)
            (R.status !== "active" || R.id !== S.activeTakeId) && !k.has(R.mediaRef.uri) && D.add(R.mediaRef.uri);
    const I = [...D].map(
      (A) => A.startsWith("ovs://") ? A.slice(6) : A
    );
    for (const A of o) {
      if (!A.insideSpine && !A.insideResources) continue;
      const S = A.attrs.uid ?? "", R = A.attrs.src ?? "", L = A.attrs.value ?? "";
      for (const M of T)
        (S.endsWith(`-${M}`) || L === M) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: A.path,
          message: `Unadopted take-candidate clip "${M}" leaked into FCPXML ${A.tagName}`
        });
      for (const M of I)
        M.length > 0 && R.includes(M) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: `${A.path}/@src`,
          message: `Unadopted candidate media "${M}" leaked into FCPXML <resources>`
        });
    }
  }
  return {
    valid: n.length === 0,
    issues: n,
    summary: {
      resourceIds: [...m],
      spineElementCount: h,
      assetClipCount: p,
      gapCount: b,
      markerCount: _,
      captionCount: w
    }
  };
}
const el = /^[a-z0-9]+$/;
Object.freeze(
  Object.fromEntries(
    Ai.map((t) => [
      t.presetId,
      t.ffmpegXfadeName
    ])
  )
);
function tl(t) {
  const n = Ri(t).ffmpegXfadeName;
  if (!el.test(n))
    throw new Error(`Unsafe FFmpeg xfade transition name "${n}"`);
  return n;
}
function nl(t) {
  const e = t.match(/(?:^|[/\\_-])fps(\d+(?:\.\d+)?)(?:[/\\]|$)/i);
  if (!e || !e[1]) return null;
  const n = Number(e[1]);
  return !Number.isFinite(n) || n < 1 || n > 120 ? null : n;
}
function al(t) {
  const e = t.trim();
  if (e.length === 0)
    throw new Error("LocalRenderSpec.outputFileName must not be empty");
  if (e.includes("/") || e.includes("\\") || e.includes("..") || e.includes("\0"))
    throw new Error(
      `Unsafe outputFileName "${t}": path separators, "..", and null bytes are prohibited`
    );
  if (e.startsWith("-"))
    throw new Error(
      `Unsafe outputFileName "${t}": filename cannot start with "-" (flag injection guard)`
    );
  return e;
}
function il(t) {
  const e = t.trim();
  if (e.length === 0)
    throw new Error("FfmpegPlanOptions.outputDir must be a non-empty path");
  if (e.includes("\0"))
    throw new Error("FfmpegPlanOptions.outputDir must not contain null bytes");
  if (e.startsWith("-"))
    throw new Error(
      `Unsafe outputDir "${t}": directory cannot start with "-"`
    );
  return e.replace(/\/+$/, "") || "/";
}
function ol(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function rl(t) {
  if (t.startsWith("/")) return qt(t);
  if (!/^file:/i.test(t)) return null;
  const e = /^file:\/\/(?:localhost)?(\/[^?#]*)$/i.exec(t)?.[1];
  if (!e || e.startsWith("//") || /%2f|%5c/i.test(e))
    throw new Error("Invalid or non-local file URL");
  try {
    return qt(decodeURIComponent(e));
  } catch {
    throw new Error("Malformed local media file URL");
  }
}
function qt(t) {
  if (t.includes("\0"))
    throw new Error("Unsafe media input path containing null byte");
  return t.startsWith("-") ? `./${t}` : t;
}
function bi(t) {
  const e = nt(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function sl(t) {
  const e = nt(t);
  return `${e.den.toString()}/${e.num.toString()}`;
}
function we(t, e = 1e-3) {
  const n = Math.max(e, t);
  return Number(n.toFixed(6)).toString();
}
function jt(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function cl(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function ll(t, e) {
  const n = t.map((o) => ({
    clip: o,
    start: De(o.timelineStart, e).value,
    end: We(o.timelineStart, o.sourceRange.duration, e).value
  })).reverse(), a = [...new Set(n.flatMap((o) => [o.start, o.end]))].sort((o, r) => o - r), i = [];
  for (const [o, r] of a.entries()) {
    const s = n.find((l) => l.start <= r && r < l.end);
    if (!s) continue;
    const c = i.at(-1);
    c?.layer === s && c.end === r ? c.end = a[o + 1] : i.push({ layer: s, start: r, end: a[o + 1] });
  }
  return i.map(({ layer: o, start: r, end: s }) => ({
    ...o.clip,
    timelineStart: Q(r, e),
    sourceRange: be(
      We(o.clip.sourceRange.startTime, Q(r - o.start, e)),
      Q(s - r, e)
    ),
    transitionIn: r === o.start ? o.clip.transitionIn : void 0,
    transitionOut: s === o.end ? o.clip.transitionOut : void 0
  }));
}
function dl(t, e, n) {
  let a;
  if (e)
    a = Ue(e.duration);
  else {
    let i = Q(0, t.settings.fps);
    for (const o of t.tracks)
      if (!(o.kind === "take-candidates" || !ca(o)))
        for (const r of o.clips) {
          if (!r.enabled) continue;
          const s = Le(
            be(r.timelineStart, r.sourceRange.duration)
          );
          oe(s, i) > 0 && (i = s);
        }
    a = i.value > 0 ? Ue(i) : 1;
  }
  if (n !== void 0) {
    if (!Number.isFinite(n) || n <= 0)
      throw new RangeError(
        `maxDurationSeconds must be a positive finite number, received ${String(n)}`
      );
    a = Math.min(a, n);
  }
  return Math.max(0.04, a);
}
function ul(t, e, n) {
  const a = e.alphaMode === "straight" || e.pixelFormatOverride === "yuva444p10le" || t.videoCodec === "prores_ks" && t.pixelFormat === "bgra";
  return t.videoCodec === "prores_ks" ? a ? (t.container !== "mov" && n.push(
    `prores_ks with yuva444p10le Straight Alpha expects container "mov" (received "${t.container}").`
  ), { pixelFormat: "yuva444p10le", alphaMode: "straight" }) : (t.pixelFormat !== "yuv422p10le" && !e.pixelFormatOverride && n.push(
    `Adjusted pixel format from "${t.pixelFormat}" to "yuv422p10le" for prores_ks.`
  ), { pixelFormat: "yuv422p10le", alphaMode: "none" }) : t.videoCodec === "hevc_videotoolbox" ? a || t.pixelFormat === "bgra" ? { pixelFormat: "bgra", alphaMode: "straight" } : { pixelFormat: "yuv420p", alphaMode: "none" } : (a && n.push(
    `Codec "${t.videoCodec}" does not support Straight Alpha; falling back to opaque yuv420p.`
  ), e.pixelFormatOverride && e.pixelFormatOverride !== "yuv420p" && t.videoCodec === "h264_videotoolbox" && n.push(
    `h264_videotoolbox supports yuv420p/nv12; using yuv420p instead of "${e.pixelFormatOverride}".`
  ), { pixelFormat: "yuv420p", alphaMode: "none" });
}
function ml(t, e) {
  e === "rec709" ? t.push(
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    "-colorspace",
    "bt709"
  ) : e === "p3" ? t.push(
    "-color_primaries",
    "smpte432",
    "-color_trc",
    "iec61966-2-1",
    "-colorspace",
    "bt709"
  ) : t.push(
    "-color_primaries",
    "bt709",
    "-color_trc",
    "iec61966-2-1",
    "-colorspace",
    "bt709"
  );
}
function Pd(t, e = {}) {
  const n = Dn.parse(t), a = e.videoCodec ?? "h264_videotoolbox", i = e.container ?? (a === "prores_ks" ? "mov" : "mp4"), o = i;
  return Ci.parse({
    container: i,
    videoCodec: a,
    audioCodec: e.audioCodec ?? (a === "prores_ks" ? "pcm_s16le" : "aac"),
    width: e.width ?? n.settings.width,
    height: e.height ?? n.settings.height,
    fps: e.fps ?? n.settings.fps,
    bitrateKbps: e.bitrateKbps ?? 18e3,
    pixelFormat: e.pixelFormat ?? (a === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: e.outputFileName ?? `${n.id}-rev${n.revision}.${o}`
  });
}
function Dd(t, e, n) {
  const a = Dn.parse(t), i = Ci.parse(e), o = il(n.outputDir), r = al(i.outputFileName), s = ol(o, r), c = [];
  i.videoCodec === "prores_ks" && i.container !== "mov" && c.push(
    `ProRes output is recommended in a ".mov" container (spec container is "${i.container}").`
  );
  const l = i.container === "mp4" && i.audioCodec === "pcm_s16le" ? "aac" : i.audioCodec;
  i.container === "mp4" && i.audioCodec === "pcm_s16le" && c.push(
    "MP4 container does not standardly support pcm_s16le audio; converged to aac (aac_low)."
  );
  const { pixelFormat: u, alphaMode: m } = ul(
    i,
    n,
    c
  ), d = dl(
    a,
    n.range,
    n.maxDurationSeconds
  ), f = 1 / i.fps, h = we(d, f), p = bi(i.fps), b = sl(i.fps), _ = a.settings.sampleRate, w = n.mediaPathMap ?? {}, g = n.commercialMotionOverlayMap ?? {}, k = n.syntheticPattern ?? "testsrc2", T = n.allowSyntheticFallback === !1, D = !T && !n.useSilentAudioFallback, I = Vo(a.tracks), [A] = I.videoTracks, S = I.video, R = a.tracks.filter((z) => z.kind === "audio" && ca(z)), L = (I.anyAudioSolo ? R.filter((z) => z.solo) : R).flatMap((z) => z.clips.filter((Z) => Z.enabled)), M = (T ? I.audio : L).sort((z, Z) => oe(z.timelineStart, Z.timelineStart)), v = (z) => z === void 0 || !Number.isFinite(z) || z === 0 ? "" : z <= -120 ? ",volume=0" : `,volume=${Number(z.toFixed(4))}dB`, P = (z) => {
    if (z.mediaRef.kind === "missing") return null;
    const Z = Object.hasOwn(w, z.mediaRef.uri) ? w[z.mediaRef.uri] : void 0;
    return Z && Z.trim().length > 0 ? qt(Z.trim()) : T ? null : rl(z.mediaRef.uri);
  }, $ = (z) => {
    const Z = P(z), J = n.storyboardFrameMap?.[z.id], ye = !Z && typeof J == "string" && J.trim() !== "";
    return { clip: z, still: ye, localPath: ye ? qt(J) : Z };
  }, x = S.filter((z) => !$(z).localPath);
  if (n.allowStoryboardDraft || x.push(...M.filter((z) => !P(z))), T && (x.length || !S.length)) {
    const z = x.map((Z) => Z.name);
    throw Object.assign(new Error(`UNBOUND_MEDIA_CLIPS: ${z.join(", ")}`), {
      code: "UNBOUND_MEDIA_CLIPS",
      unboundClipNames: z,
      unboundClipIds: x.map((Z) => Z.id)
    });
  }
  const y = (I.videoTracks.length > 1 ? ll(S, i.fps) : S.sort((z, Z) => oe(z.timelineStart, Z.timelineStart))).map($), C = y.some((z) => z.localPath !== null), N = M.map((z) => ({
    clip: z,
    localPath: P(z)
  })), F = N.filter(
    (z) => z.localPath !== null
  ), O = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? O.push("-y") : O.push("-n");
  const B = [], W = [], Y = [];
  let q = d, ge = !1, le, pe, se = 0;
  const ee = [], mt = (z) => {
    const Z = [];
    for (let J = 0; J < F.length; J++) {
      const { clip: ye, localPath: Ee } = F[J], ne = se;
      se += 1, O.push("-i", Ee), B.push({
        kind: "local-file",
        sourceUri: ye.mediaRef.uri,
        resolvedInput: Ee,
        clipId: ye.id
      });
      const ve = Math.max(0, Ue(ye.sourceRange.startTime)), Me = Math.max(f, Ue(ye.sourceRange.duration)), $e = ve + Me, Pe = Math.max(
        0,
        Math.round(Ue(ye.timelineStart) * 1e3)
      ), at = Pe > 0 ? `,adelay=${Pe}|${Pe}` : "", Ft = v(I.clipVolumeDb[ye.id]), V = `atrk${J}`;
      ee.push(
        `[${ne}:a]atrim=start=${jt(ve)}:end=${we($e, f)},asetpts=PTS-STARTPTS,aresample=${_},aformat=sample_fmts=fltp:channel_layouts=stereo${Ft}${at}[${V}]`
      ), Z.push(`[${V}]`);
    }
    return Z.length === 1 ? ee.push(
      `${Z[0]}apad=whole_dur=${z},atrim=start=0:end=${z},asetpts=PTS-STARTPTS[aout]`
    ) : ee.push(
      `${Z.join("")}amix=inputs=${Z.length}:duration=longest:dropout_transition=0:normalize=0,alimiter=limit=0.95:attack=5:release=50,apad=whole_dur=${z},atrim=start=0:end=${z},asetpts=PTS-STARTPTS[aout]`
    ), "[aout]";
  };
  if (C) {
    const z = [];
    let Z = Q(0, a.settings.fps);
    for (const { clip: V, localPath: ie, still: te } of y) {
      if (oe(V.timelineStart, Z) > 0) {
        const ot = Ce(V.timelineStart, Z), Ct = Math.max(
          1,
          Math.round(Ue(ot) * i.fps)
        ), Ut = Ct / i.fps, Bt = we(Ut, f), Xa = `vgap${z.length}`;
        ee.push(
          `color=c=black:s=${i.width}x${i.height}:r=${p}:d=${Bt},trim=start_frame=0:end_frame=${Ct},setsar=1,format=${u},settb=${b},setpts=N,fps=${p}:eof_action=pass,settb=${b}[${Xa}]`
        ), z.push({
          label: `[${Xa}]`,
          durationSec: Ut,
          frames: Ct
        });
      }
      const K = Ue(V.sourceRange.startTime), re = Math.max(
        1,
        Math.round(Ue(V.sourceRange.duration) * i.fps)
      ), ce = re / i.fps, ae = te || V.mediaRef.kind === "image";
      ie && !ae && K > 0 && O.push("-ss", jt(K));
      const he = we(ce, f), Ve = ie ?? `${k}=size=${i.width}x${i.height}:rate=${p}:duration=${he}`;
      ie ? ae && O.push("-loop", "1", "-framerate", p, "-t", he) : (O.push("-f", "lavfi"), ge = !0), O.push("-i", Ve);
      const it = se;
      se += 1, B.push({
        kind: ie ? "local-file" : "synthetic-video",
        sourceUri: V.mediaRef.uri,
        resolvedInput: Ve,
        clipId: V.id
      });
      const Ge = `vseg${it}`;
      ee.push(
        `[${it}:v]fps=${p}:eof_action=pass,trim=start_frame=0:end_frame=${re},scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=${u},settb=${b},setpts=N,fps=${p}:eof_action=pass,settb=${b}[${Ge}]`
      ), z.push({
        label: `[${Ge}]`,
        durationSec: ce,
        frames: re,
        clip: V,
        inputIndex: it,
        localPath: ie ?? void 0
      });
      const yt = Le(
        be(V.timelineStart, V.sourceRange.duration)
      );
      oe(yt, Z) > 0 && (Z = yt);
    }
    const J = (V, ie) => !V.clip || !ie.clip ? null : V.clip.transitionOut ?? ie.clip.transitionIn ?? null, ye = Math.max(0, z.length - 1), Ee = [], ne = [], ve = [];
    for (let V = 0; V < ye; V++) {
      const ie = z[V], te = z[V + 1], K = J(ie, te);
      if (Ee.push(K), K && ie.clip && te.clip) {
        const re = K.durationSec, ce = Math.min(ie.durationSec, te.durationSec) * 0.5;
        let ae = re, he = !1;
        ae > ce + 1e-9 && (ae = Math.floor(ce * i.fps + 1e-9) / i.fps, he = !0), ae < f - 1e-9 && (ae = 0, he = !0), ne.push(ae), ve.push(he);
      } else
        ne.push(0), ve.push(!1);
    }
    for (let V = 0; V < z.length; V++) {
      const ie = Math.max(1, z[V].frames), te = Math.max(0, ie - 1) / i.fps, K = V > 0 ? ne[V - 1] : 0, re = V < ye ? ne[V] : 0;
      if (K + re > te + 1e-9)
        if (te <= 0)
          V > 0 && ne[V - 1] > 0 && (ne[V - 1] = 0, ve[V - 1] = !0), V < ye && ne[V] > 0 && (ne[V] = 0, ve[V] = !0);
        else {
          const ce = te / (K + re);
          V > 0 && ne[V - 1] > 0 && (ne[V - 1] = Math.floor(ne[V - 1] * ce * i.fps + 1e-9) / i.fps, ve[V - 1] = !0), V < ye && ne[V] > 0 && (ne[V] = Math.floor(ne[V] * ce * i.fps + 1e-9) / i.fps, ve[V] = !0);
        }
    }
    for (let V = 0; V < ye; V++)
      ne[V] > 0 && ne[V] < f - 1e-9 && (ne[V] = 0, ve[V] = !0);
    const Me = [];
    let $e = !1, Pe = z[0]?.durationSec ?? q;
    for (let V = 0; V < ye; V++) {
      const ie = z[V], te = z[V + 1], K = Ee[V], re = ne[V], ce = ve[V];
      if (K && ie.clip && te.clip && re >= f - 1e-9) {
        $e = !0, ce && c.push(
          `Clamped transition "${K.presetId}" between "${ie.clip.id}" and "${te.clip.id}" from ${K.durationSec.toFixed(3)}s to ${re.toFixed(3)}s (frame-aligned joint clip capacity).`
        );
        const ae = Math.max(0, Pe - re);
        if (!Number.isFinite(ae) || ae < 0)
          throw new Error(
            `Invalid xfade offset (${String(ae)}) between "${ie.clip.id}" and "${te.clip.id}"`
          );
        const he = {
          fromClipId: ie.clip.id,
          toClipId: te.clip.id,
          presetId: K.presetId,
          ffmpegXfadeName: tl(K.presetId),
          requestedDurationSec: K.durationSec,
          durationSec: Number(re.toFixed(6)),
          offsetSec: Number(ae.toFixed(6)),
          clamped: ce
        };
        W.push(he), Me.push(he), Pe = Math.max(
          f,
          Pe + te.durationSec - re
        );
      } else
        K && ie.clip && te.clip && c.push(
          `Clamped transition "${K.presetId}" between "${ie.clip.id}" and "${te.clip.id}" from ${K.durationSec.toFixed(3)}s to 0.000s (hard cut; insufficient adjacent clip frame capacity).`
        ), Me.push(null), Pe += te.durationSec;
    }
    if (z.length === 1)
      le = z[0].label, q = n.maxDurationSeconds !== void 0 ? Math.max(f, Math.min(Pe, n.maxDurationSeconds)) : Math.max(f, Pe);
    else if (!$e)
      ee.push(
        `${z.map((V) => V.label).join("")}concat=n=${z.length}:v=1:a=0,settb=${b},setpts=N,fps=${p}:eof_action=pass,settb=${b}[vout]`
      ), le = "[vout]", q = n.maxDurationSeconds !== void 0 ? Math.max(f, Math.min(Pe, n.maxDurationSeconds)) : Math.max(f, Pe);
    else {
      let V = z[0].label;
      for (let ie = 0; ie < Me.length; ie++) {
        const te = z[ie + 1].label, re = ie === Me.length - 1 ? "[vout]" : `[vxf${ie}]`, ce = Me[ie];
        ce ? ee.push(
          `${V}${te}xfade=transition=${ce.ffmpegXfadeName}:duration=${we(ce.durationSec, f)}:offset=${jt(ce.offsetSec)}${re}`
        ) : ee.push(
          `${V}${te}concat=n=2:v=1:a=0,settb=${b},setpts=N,fps=${p}:eof_action=pass,settb=${b}${re}`
        ), V = re;
      }
      le = "[vout]", q = n.maxDurationSeconds !== void 0 ? Math.max(f, Math.min(Pe, n.maxDurationSeconds)) : Math.max(f, Pe);
    }
    const at = we(
      q,
      f
    );
    if ($e && z.length > 1 && N.length === y.length && N.every((V) => V.localPath !== null)) {
      const V = [];
      let ie = 0;
      for (let K = 0; K < z.length; K++) {
        const re = z[K], ce = `aseg${K}`;
        if (re.clip) {
          const ae = N[ie];
          ie += 1;
          const he = Math.max(
            0,
            Ue(ae.clip.sourceRange.startTime)
          ), Ve = Math.max(
            0,
            Ue(ae.clip.sourceRange.duration)
          ), it = re.durationSec, Ge = we(it, f), yt = Math.min(Ve, it), ot = `,apad=whole_dur=${Ge},atrim=start=0:end=${Ge},asetpts=PTS-STARTPTS`, Ct = Math.max(
            0,
            Ue(re.clip.sourceRange.startTime)
          );
          if (yt <= 1e-9) {
            const Ut = se;
            se += 1;
            const Bt = `anullsrc=channel_layout=stereo:sample_rate=${_}:duration=${Ge}`;
            O.push("-f", "lavfi", "-i", Bt), B.push({
              kind: "synthetic-audio",
              sourceUri: "ovs://audio/silence",
              resolvedInput: Bt
            }), ee.push(
              `[${Ut}:a]aresample=${_},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${ce}]`
            );
          } else if (re.inputIndex !== void 0 && re.localPath === ae.localPath && Math.abs(Ct - he) < 1e-6)
            ee.push(
              `[${re.inputIndex}:a]asetpts=PTS-STARTPTS,atrim=start=0:end=${we(yt, f)},asetpts=PTS-STARTPTS,aresample=${_},aformat=sample_fmts=fltp:channel_layouts=stereo${v(I.clipVolumeDb[ae.clip.id])}${ot}[${ce}]`
            );
          else {
            const Ut = se;
            se += 1, O.push("-i", ae.localPath), B.push({
              kind: "local-file",
              sourceUri: ae.clip.mediaRef.uri,
              resolvedInput: ae.localPath,
              clipId: ae.clip.id
            });
            const Bt = he + yt;
            ee.push(
              `[${Ut}:a]atrim=start=${jt(he)}:end=${we(Bt, f)},asetpts=PTS-STARTPTS,aresample=${_},aformat=sample_fmts=fltp:channel_layouts=stereo${v(I.clipVolumeDb[ae.clip.id])}${ot}[${ce}]`
            );
          }
        } else {
          const ae = se;
          se += 1;
          const he = we(re.durationSec, f), Ve = `anullsrc=channel_layout=stereo:sample_rate=${_}:duration=${he}`;
          O.push("-f", "lavfi", "-i", Ve), B.push({
            kind: "synthetic-audio",
            sourceUri: "ovs://audio/silence",
            resolvedInput: Ve
          }), ee.push(
            `[${ae}:a]aresample=${_},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${ce}]`
          );
        }
        V.push(`[${ce}]`);
      }
      let te = V[0];
      for (let K = 0; K < Me.length; K++) {
        const re = V[K + 1], ae = K === Me.length - 1 ? "[aout]" : `[axf${K}]`, he = Me[K];
        he ? ee.push(
          `${te}${re}acrossfade=d=${we(he.durationSec, f)}:c1=tri:c2=tri${ae}`
        ) : ee.push(
          `${te}${re}concat=n=2:v=0:a=1${ae}`
        ), te = ae;
      }
      pe = "[aout]";
    } else if (n.embeddedAudioPaths?.size) {
      const V = I.anyAudioSolo && !A?.solo, ie = z.map((K, re) => {
        const ce = we(K.durationSec, f), ae = `[embedded${re}]`, he = `aresample=${_},aformat=sample_fmts=fltp:channel_layouts=stereo`;
        if (K.localPath && n.embeddedAudioPaths.has(K.localPath)) {
          const Ve = V ? ",volume=0" : v(K.clip ? I.clipVolumeDb[K.clip.id] : void 0);
          ee.push(
            `[${K.inputIndex}:a]asetpts=PTS-STARTPTS,atrim=duration=${ce},${he}${Ve},apad=whole_dur=${ce},atrim=duration=${ce},asetpts=PTS-STARTPTS${ae}`
          );
        } else
          ee.push(`anullsrc=channel_layout=stereo:sample_rate=${_}:duration=${ce},${he},asetpts=PTS-STARTPTS${ae}`);
        return ae;
      });
      let te = ie[0];
      for (let K = 0; K < Me.length; K++) {
        const re = `[embedded_join${K}]`, ce = Me[K], ae = ce ? `acrossfade=d=${we(ce.durationSec, f)}:c1=tri:c2=tri` : "concat=n=2:v=0:a=1";
        ee.push(`${te}${ie[K + 1]}${ae}${re}`), te = re;
      }
      if (F.length) {
        const K = mt(at);
        ee.push(`${te}${K}amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95:attack=5:release=50[audio_mix]`), pe = "[audio_mix]";
      } else
        pe = te;
    } else if (F.length > 0)
      pe = mt(at);
    else if ($e && z.length > 1) {
      const V = [];
      for (let te = 0; te < z.length; te++) {
        const K = z[te], re = `aseg${te}`;
        ge = !0;
        const ce = se;
        se += 1;
        const ae = we(K.durationSec, f), he = D && M.length > 0 && K.clip ? `sine=frequency=${440 + te * 110}:sample_rate=${_}:duration=${ae}` : `anullsrc=channel_layout=stereo:sample_rate=${_}:duration=${ae}`;
        O.push("-f", "lavfi", "-i", he), B.push({
          kind: "synthetic-audio",
          sourceUri: K.clip?.mediaRef.uri ?? "ovs://audio/silence",
          resolvedInput: he
        }), ee.push(
          `[${ce}:a]aresample=${_},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${re}]`
        ), V.push(`[${re}]`);
      }
      let ie = V[0];
      for (let te = 0; te < Me.length; te++) {
        const K = V[te + 1], ce = te === Me.length - 1 ? "[aout]" : `[axf${te}]`, ae = Me[te];
        ae ? ee.push(
          `${ie}${K}acrossfade=d=${we(ae.durationSec, f)}:c1=tri:c2=tri${ce}`
        ) : ee.push(
          `${ie}${K}concat=n=2:v=0:a=1${ce}`
        ), ie = ce;
      }
      pe = "[aout]";
    } else {
      ge = !0;
      const V = se;
      se += 1;
      const ie = D && M.length > 0 ? `sine=frequency=440:sample_rate=${_}:duration=${at}` : `anullsrc=channel_layout=stereo:sample_rate=${_}:duration=${at}`;
      O.push("-f", "lavfi", "-i", ie), B.push({
        kind: "synthetic-audio",
        sourceUri: M[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: ie
      }), pe = `${V}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    ge = !0;
    const z = `${k}=size=${i.width}x${i.height}:rate=${p}:duration=${h}`;
    if (O.push("-f", "lavfi", "-i", z), se += 1, B.push({
      kind: "synthetic-video",
      sourceUri: S[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: z
    }), F.length > 0)
      pe = mt(h);
    else {
      const Z = se;
      se += 1;
      const J = D && M.length > 0 ? `sine=frequency=440:sample_rate=${_}:duration=${h}` : `anullsrc=channel_layout=stereo:sample_rate=${_}:duration=${h}`;
      O.push("-f", "lavfi", "-i", J), B.push({
        kind: "synthetic-audio",
        sourceUri: M[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: J
      }), pe = `${Z}:a:0`;
    }
    m === "straight" ? (ee.push(`[0:v]format=${u}[vout]`), le = "[vout]") : le = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${k}" fallback.`
    );
  }
  const Ne = [];
  for (const z of a.tracks) {
    if (z.kind !== "video" || !ca(z)) continue;
    const Z = z === A;
    for (const J of z.clips) {
      if (!J.enabled) continue;
      if (J.mathExplainer) {
        Ne.push({
          clip: J,
          isPrimaryTrack: Z,
          templateId: `math:${J.mathExplainer.templateId}`,
          accentColorHex: J.mathExplainer.accentColor
        });
        continue;
      }
      if (J.motion3D) {
        Ne.push({
          clip: J,
          isPrimaryTrack: Z,
          templateId: `3d:${J.motion3D.presetId}`,
          accentColorHex: J.motion3D.accentColor
        });
        continue;
      }
      const ye = J.metadata?.programmaticMotion;
      if (ye && typeof ye == "object" && !Array.isArray(ye)) {
        const ne = ye, ve = typeof ne.templateId == "string" && ne.templateId.trim().length > 0 ? ne.templateId.trim() : null;
        if (ve) {
          const Me = ne.params && typeof ne.params == "object" && !Array.isArray(ne.params) ? ne.params : null, $e = typeof Me?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(Me.accentColor) ? Me.accentColor : "#38BDF8";
          Ne.push({
            clip: J,
            isPrimaryTrack: Z,
            templateId: `mc:${ve}`,
            accentColorHex: $e
          });
          continue;
        }
      }
      const Ee = J.metadata?.commercialMotion;
      if (Ee && typeof Ee == "object" && !Array.isArray(Ee)) {
        const ne = Ee, ve = typeof ne.templateId == "string" && ne.templateId.trim().length > 0 ? ne.templateId.trim() : null;
        if (!ve) continue;
        const Me = ne.params && typeof ne.params == "object" && !Array.isArray(ne.params) ? ne.params : null, $e = typeof Me?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(Me.accentColor) ? Me.accentColor : "#38BDF8";
        Ne.push({
          clip: J,
          isPrimaryTrack: Z,
          templateId: ve,
          accentColorHex: $e
        });
        continue;
      }
      !Z && (J.metadata?.transparentAlpha === !0 || J.metadata?.alphaHudOverlay && typeof J.metadata.alphaHudOverlay == "object") && Ne.push({
        clip: J,
        isPrimaryTrack: Z,
        templateId: "alpha_hud",
        accentColorHex: "#38BDF8"
      });
    }
  }
  if (Ne.length > 0) {
    let z = le;
    z.startsWith("[") || (ee.push(`[${z}]format=${u}[vbase0]`), z = "[vbase0]");
    for (let Z = 0; Z < Ne.length; Z++) {
      const { clip: J, isPrimaryTrack: ye, templateId: Ee, accentColorHex: ne } = Ne[Z], ve = Math.max(
        0,
        Math.min(
          q,
          Ue(J.timelineStart)
        )
      ), Me = Math.max(
        f,
        Ue(J.sourceRange.duration)
      ), $e = Math.min(q, ve + Me);
      if ($e <= ve + 1e-9)
        continue;
      const Pe = Math.max(f, $e - ve), at = we(Pe, f), Ft = jt(ve), V = jt($e), ie = ve > 1e-9 ? `,setpts=PTS-STARTPTS+${Ft}/TB` : ",setpts=PTS-STARTPTS", te = g[J.id] ?? w[`ovs://motion/${J.id}`] ?? (ye ? null : P(J)), K = te && te.trim().length > 0 ? qt(te.trim()) : null, re = `movl${Z}`, ce = `[vmo${Z}]`;
      if (K) {
        const ae = se;
        se += 1;
        const he = K.toLowerCase(), Ve = /%0?\d*d\.(?:png|webp|jpg|jpeg)$/i.test(he), it = !Ve && (he.endsWith(".png") || he.endsWith(".webp") || he.endsWith(".jpg") || he.endsWith(".jpeg"));
        let Ge;
        if (Ve) {
          const ot = n.commercialMotionOverlayFpsMap?.[J.id], Ct = nl(K);
          Ge = typeof ot == "number" && Number.isFinite(ot) && ot >= 1 && ot <= 120 ? ot : Ct ?? i.fps, O.push(
            "-framerate",
            bi(Ge),
            "-i",
            K
          );
        } else it ? O.push("-loop", "1", "-t", at, "-i", K) : (he.endsWith(".webm") && O.push("-c:v", "libvpx-vp9"), O.push("-t", at, "-i", K));
        B.push({
          kind: "local-file",
          sourceUri: `ovs://motion/${J.id}`,
          resolvedInput: K,
          clipId: J.id
        });
        const yt = Ee === "alpha_hud" || u !== "yuv420p" ? "format=auto:alpha=straight:" : "";
        ee.push(
          `[${ae}:v]scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba${ie}[${re}]`
        ), ee.push(
          `${z}[${re}]overlay=0:0:${yt}eof_action=pass:enable='between(t,${Ft},${V})',format=${u}${ce}`
        ), Y.push({
          clipId: J.id,
          templateId: Ee,
          startSec: Number(ve.toFixed(6)),
          endSec: Number($e.toFixed(6)),
          mode: "local-asset",
          overlayPath: K,
          ...Ge !== void 0 ? { overlayFps: Ge } : {}
        });
      } else {
        const ae = Math.max(64, Math.round(i.width * 0.42)), he = Math.max(1, Math.round(i.height * 0.14)), Ve = Math.max(0, Math.round(i.width * 0.06)), it = Math.round(i.height * 0.56), Ge = `0x${ne.slice(1)}`;
        ee.push(
          `color=c=${Ge}@0.88:s=${ae}x${he}:r=${p}:d=${at},format=rgba${ie}[${re}]`
        ), ee.push(
          `${z}[${re}]overlay=x=${Ve}:y=${it}:eof_action=pass:enable='between(t,${Ft},${V})',format=${u}${ce}`
        ), Y.push({
          clipId: J.id,
          templateId: Ee,
          startSec: Number(ve.toFixed(6)),
          endSec: Number($e.toFixed(6)),
          mode: "filter-fallback"
        });
      }
      z = ce;
    }
    le = z;
  }
  for (const z of n.subtitleOverlayCues ?? []) {
    if (!(z.endSec > z.startSec)) continue;
    const Z = Math.max(0, z.startSec), J = Math.min(q, z.endSec);
    if (!(J > Z)) continue;
    const ye = Math.ceil(Z * i.fps - 1e-7), Ee = Math.ceil(J * i.fps - 1e-7);
    if (Ee <= ye) continue;
    const ne = se++, ve = qt(z.pngPath);
    O.push("-loop", "1", "-framerate", p, "-t", we(J - Z, f), "-i", ve), B.push({ kind: "local-file", resolvedInput: ve, sourceUri: `ovs://subtitle/${ne}` });
    const Me = le.startsWith("[") ? le : `[${le}]`;
    ee.push(
      `[${ne}:v]scale=${i.width}:${i.height},format=rgba,settb=${b},setpts=N+${ye}[sub${ne}]`,
      `${Me}[sub${ne}]overlay=0:0:eof_action=pass:format=auto:alpha=straight:enable='between(n,${ye},${Ee - 1})',format=${u}[caption${ne}]`
    ), le = `[caption${ne}]`;
  }
  if (ee.length > 0 && O.push("-filter_complex", ee.join(";")), O.push("-map", le, "-map", pe), O.push("-t", we(q, f)), O.push("-r", p), i.videoCodec === "h264_videotoolbox")
    O.push(
      "-c:v",
      "h264_videotoolbox",
      "-b:v",
      `${i.bitrateKbps}k`,
      "-pix_fmt",
      u,
      "-allow_sw",
      "1"
    );
  else if (i.videoCodec === "hevc_videotoolbox")
    O.push(
      "-c:v",
      "hevc_videotoolbox",
      "-b:v",
      `${i.bitrateKbps}k`,
      "-tag:v",
      "hvc1",
      "-pix_fmt",
      u,
      "-allow_sw",
      "1"
    ), m === "straight" && O.push("-alpha_quality", "0.75");
  else if (i.videoCodec === "libx264")
    O.push(
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-b:v",
      `${i.bitrateKbps}k`,
      "-pix_fmt",
      u
    );
  else if (i.videoCodec === "prores_ks") {
    const z = n.proresProfile ?? (m === "straight" ? 4 : 3);
    O.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(z),
      "-vendor",
      "apl0",
      "-pix_fmt",
      u
    ), m === "straight" && O.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  ml(O, a.settings.colorSpace), l === "aac" ? O.push("-c:a", "aac", "-profile:a", "aac_low", "-b:a", "192k", "-ar", String(_), "-ac", "2") : O.push("-c:a", "pcm_s16le", "-ar", String(_), "-ac", "2"), (i.container === "mp4" || i.container === "mov") && O.push("-movflags", "+faststart"), O.push(s);
  const vt = [
    "ffmpeg",
    ...O.map(cl)
  ].join(" ");
  return {
    executable: "ffmpeg",
    args: O,
    outputDir: o,
    outputPath: s,
    container: i.container,
    videoCodec: i.videoCodec,
    audioCodec: l,
    pixelFormat: u,
    alphaMode: m,
    width: i.width,
    height: i.height,
    fps: i.fps,
    durationSeconds: q,
    usesSyntheticFallback: ge,
    inputs: B,
    plannedTransitions: W,
    plannedCommercialMotionOverlays: Y,
    warnings: c,
    displayCommand: vt
  };
}
class H extends Error {
  code;
  details;
  issues;
  constructor(e, n, a = {}) {
    super(n), this.name = "TimelineOperationError", this.code = e, a.details !== void 0 && (this.details = a.details), a.issues !== void 0 && (this.issues = a.issues);
  }
}
const po = 4;
function fl(t, e) {
  const n = nt(t), a = nt(e);
  return n.num === a.num && n.den === a.den;
}
function ya(t, e) {
  return fl(t.rate, e) ? { value: t.value, rate: e } : De(t, e, "nearest");
}
function go(t, e = {}) {
  const n = t.settings.fps, a = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const r = ya(o.time, n);
          r.value >= 0 && a.push({
            marker: de(o.beat),
            timelineTime: r,
            trackId: i.id,
            clipId: null
          });
        }
      for (const o of i.clips) {
        if (!o.enabled || o.id === e.excludeClipId) continue;
        const r = ya(o.sourceRange.duration, n);
        for (const s of o.beatMarkers) {
          if (s.time.value < 0 || oe(s.time, r) > 0) continue;
          const c = We(o.timelineStart, s.time, n);
          c.value >= 0 && a.push({
            marker: de(s),
            timelineTime: c,
            trackId: i.id,
            clipId: o.id
          });
        }
      }
    }
  return a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function hl(t, e, n = po, a = {}) {
  const i = Ln.safeParse(e);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid RationalTime passed to snapTimeToBeatMarkers: ${i.error.message}`
    );
  if (!Number.isFinite(n) || n < 0)
    throw new H(
      "INVALID_ARGUMENT",
      `snapTimeToBeatMarkers thresholdFrames must be a finite number >= 0 (received ${String(n)})`
    );
  const o = t.settings.fps, r = ya(i.data, o), s = go(t, a);
  let c = null;
  for (const l of s) {
    const u = Math.abs(l.timelineTime.value - r.value);
    if (u > n) continue;
    if (!c) {
      c = { point: l, distance: u };
      continue;
    }
    (u < c.distance || u === c.distance && (l.marker.isDownbeat && !c.point.marker.isDownbeat || l.marker.isDownbeat === c.point.marker.isDownbeat && (l.marker.strength > c.point.marker.strength || l.marker.strength === c.point.marker.strength && (l.timelineTime.value < c.point.timelineTime.value || l.timelineTime.value === c.point.timelineTime.value && l.marker.id.localeCompare(c.point.marker.id) < 0)))) && (c = { point: l, distance: u });
  }
  return c ? {
    snapped: !0,
    time: c.point.timelineTime,
    marker: c.point.marker,
    trackId: c.point.trackId,
    clipId: c.point.clipId,
    distanceFrames: c.distance
  } : {
    snapped: !1,
    time: r,
    marker: null,
    trackId: null,
    clipId: null,
    distanceFrames: null
  };
}
const pl = 1024, gl = 512, bl = 250, vl = 1.5, yl = 4, Ma = 32768, vi = Ma * Ma, cn = 1e-4;
function tn() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function Ml(t, e, n, a) {
  let i = 0;
  for (let c = e; c < n; c += 1) {
    const l = t[c] ?? 0, u = l < 0 ? -l : l;
    u > i && (i = u);
  }
  const o = i * 0.25, r = a ? cn * Ma : cn, s = o > r ? o : r;
  for (let c = e; c < n; c += 1) {
    const l = t[c] ?? 0;
    if ((l < 0 ? -l : l) >= s)
      return c;
  }
  return e;
}
function xl(t, e) {
  if (t.length < 2)
    return 0;
  const n = [];
  for (let u = 1; u < t.length; u += 1) {
    const m = t[u - 1], f = (t[u].sampleIndex - m.sampleIndex) / e;
    f >= 0.25 && f <= 2 && n.push(f);
  }
  if (n.length === 0)
    return 0;
  n.sort((u, m) => u - m);
  const a = Math.floor(n.length / 2), i = n.length % 2 === 1 ? n[a] : (n[a - 1] + n[a]) / 2, o = i * 0.85, r = i * 1.15;
  let s = 0, c = 0;
  for (let u = 0; u < n.length; u += 1) {
    const m = n[u];
    m >= o && m <= r && (s += m, c += 1);
  }
  const l = c > 0 ? s / c : i;
  return !Number.isFinite(l) || l <= 0 ? 0 : Math.round(60 / l * 100) / 100;
}
function kl(t, e) {
  if (e <= 1 || t.length < e)
    return 0;
  const n = new Float64Array(e), a = new Uint32Array(e);
  for (let s = 0; s < t.length; s += 1) {
    const c = s % e;
    n[c] = (n[c] ?? 0) + t[s].flux, a[c] = (a[c] ?? 0) + 1;
  }
  let i = 0, o = -1, r = -1;
  for (let s = 0; s < e; s += 1) {
    const c = a[s] ?? 0, l = c > 0 ? (n[s] ?? 0) / c : 0;
    l > o ? (r = o, o = l, i = s) : l > r && (r = l);
  }
  return r > 0 && o > r * 1.08 ? i : 0;
}
function Il(t) {
  const e = tn();
  if (!(t.samples instanceof Float32Array) && !(t.samples instanceof Int16Array))
    throw new H(
      "INVALID_ARGUMENT",
      "detectBeatsFromPcm requires samples to be a Float32Array or Int16Array"
    );
  if (!Number.isFinite(t.sampleRateHz) || t.sampleRateHz <= 0)
    throw new H(
      "INVALID_ARGUMENT",
      `detectBeatsFromPcm sampleRateHz must be a positive finite number (received ${String(t.sampleRateHz)})`
    );
  if (!Number.isFinite(t.fps) || t.fps <= 0)
    throw new H(
      "INVALID_ARGUMENT",
      `detectBeatsFromPcm fps must be a positive finite number (received ${String(t.fps)})`
    );
  const n = t.frameSize ?? pl, a = t.hopSize ?? gl, i = t.minBeatIntervalMs ?? bl, o = t.thresholdMultiplier ?? vl, r = t.beatsPerBar ?? yl, s = t.idPrefix?.trim() || "beat";
  if (!Number.isInteger(n) || n < 64)
    throw new H(
      "INVALID_ARGUMENT",
      `frameSize must be an integer >= 64 (received ${String(n)})`
    );
  if (!Number.isInteger(a) || a < 32 || a > n)
    throw new H(
      "INVALID_ARGUMENT",
      `hopSize must be an integer in [32, frameSize] (received ${String(a)})`
    );
  if (!Number.isFinite(i) || i <= 0)
    throw new H(
      "INVALID_ARGUMENT",
      `minBeatIntervalMs must be a positive finite number (received ${String(i)})`
    );
  if (!Number.isFinite(o) || o <= 0)
    throw new H(
      "INVALID_ARGUMENT",
      `thresholdMultiplier must be a positive finite number (received ${String(o)})`
    );
  if (!Number.isInteger(r) || r < 1)
    throw new H(
      "INVALID_ARGUMENT",
      `beatsPerBar must be an integer >= 1 (received ${String(r)})`
    );
  const c = t.samples, l = c.length, u = l / t.sampleRateHz;
  if (l < n)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, tn() - e),
      tier: "builtin_baseline",
      sampleCount: l,
      durationSec: u
    });
  const m = c instanceof Int16Array, d = Math.floor((l - n) / a) + 1, f = new Float64Array(d);
  let h = 0;
  if (n % a === 0) {
    const x = n / a, E = d + x - 1, y = new Float64Array(E);
    for (let F = 0; F < E; F += 1) {
      const O = F * a, B = O + a;
      let W = 0;
      for (let Y = O; Y < B; Y += 1) {
        const q = c[Y];
        W += q * q;
      }
      y[F] = m ? W / vi : W;
    }
    let C = 0;
    for (let F = 0; F < x; F += 1)
      C += y[F];
    const N = 1 / n;
    for (let F = 0; F < d; F += 1) {
      F > 0 && (C += y[F + x - 1] - y[F - 1]);
      const O = Math.sqrt(C > 0 ? C * N : 0);
      f[F] = O, O > h && (h = O);
    }
  } else {
    const x = m ? 1 / (n * vi) : 1 / n;
    for (let E = 0; E < d; E += 1) {
      const y = E * a, C = y + n;
      let N = 0;
      for (let O = y; O < C; O += 1) {
        const B = c[O];
        N += B * B;
      }
      const F = Math.sqrt(N * x);
      f[E] = F, F > h && (h = F);
    }
  }
  if (h < cn)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, tn() - e),
      tier: "builtin_baseline",
      sampleCount: l,
      durationSec: u
    });
  const p = new Float64Array(d), b = new Float64Array(d + 1), _ = new Float64Array(d + 1);
  let w = 0;
  for (let x = 0; x < d; x += 1) {
    const E = x === 0 ? f[0] : f[x] - f[x - 1], y = E > 0 ? E : 0;
    p[x] = y, y > w && (w = y), b[x + 1] = b[x] + y, _[x + 1] = _[x] + y * y;
  }
  if (w < cn)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, tn() - e),
      tier: "builtin_baseline",
      sampleCount: l,
      durationSec: u
    });
  const g = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / a)
  ), k = Math.max(cn, w * 0.12), T = [];
  for (let x = 0; x < d; x += 1) {
    const E = p[x];
    if (E <= k || x > 0 && E < p[x - 1] || x + 1 < d && E < p[x + 1])
      continue;
    const y = x > g ? x - g : 0, C = x + g < d ? x + g : d - 1, N = C - y + 1, F = b[C + 1] - b[y], O = _[C + 1] - _[y], B = F / N, W = Math.max(0, O / N - B * B), Y = Math.sqrt(W), q = Math.max(
      k,
      B * o + Y * 0.35
    );
    if (E > q) {
      const ge = x * a, le = Math.min(l, ge + n), pe = Ml(
        c,
        ge,
        le,
        m
      );
      T.push({
        frameIndex: x,
        sampleIndex: pe,
        flux: E
      });
    }
  }
  const D = Math.max(
    1,
    Math.round(i / 1e3 * t.sampleRateHz)
  ), I = [];
  for (let x = 0; x < T.length; x += 1) {
    const E = T[x], y = I[I.length - 1];
    if (!y) {
      I.push(E);
      continue;
    }
    E.sampleIndex - y.sampleIndex < D ? E.flux > y.flux && (I[I.length - 1] = E) : I.push(E);
  }
  const A = [];
  for (const x of I) {
    const E = x.sampleIndex / t.sampleRateHz, y = an(E, t.fps), C = A[A.length - 1];
    C && C.frameValue === y.value ? x.flux > C.peak.flux && (A[A.length - 1] = {
      peak: x,
      frameValue: y.value
    }) : A.push({ peak: x, frameValue: y.value });
  }
  const S = A.map((x) => x.peak), R = xl(S, t.sampleRateHz), L = kl(S, r);
  let M = 0;
  for (const x of S)
    x.flux > M && (M = x.flux);
  const v = M > 0 ? M : 1, P = A.map((x, E) => {
    const y = L === 0 ? E : E + (r - L), C = Math.floor(y / r), N = y % r, F = N === 0, O = Math.min(
      1,
      Math.max(0.05, Math.round(x.peak.flux / v * 1e4) / 1e4)
    );
    return jo.parse({
      id: `${s}_${String(E).padStart(4, "0")}`,
      time: { value: x.frameValue, rate: t.fps },
      strength: O,
      barIndex: C,
      beatIndex: N,
      isDownbeat: F,
      ...R > 0 ? { bpmEstimate: R } : {}
    });
  }), $ = Math.max(0, tn() - e);
  return Object.freeze({
    markers: Object.freeze(P),
    estimatedBpm: R,
    elapsedMs: $,
    tier: "builtin_baseline",
    sampleCount: l,
    durationSec: u
  });
}
const Va = "ovs.builtin.av-sync", bo = 6;
function ln(t, e) {
  const n = nt(t), a = nt(e);
  return n.num === a.num && n.den === a.den;
}
function xa(t, e) {
  return ln(t.rate, e) ? { value: t.value, rate: e } : De(t, e, "nearest");
}
function vo(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new H(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function ka(t) {
  const e = Aa(t);
  if (!e.valid) {
    const n = e.issues.map((a) => `[${a.code}] ${a.path}: ${a.message}`).join("; ");
    throw new H(
      "INVALID_PROJECT_STATE",
      `AV sync edit rejected by validateProjectInvariants(): ${n}`,
      { issues: e.issues }
    );
  }
  return t;
}
function ja(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new H(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function yo(t, e) {
  if (t.locked)
    throw new H(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function Ia(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = oe(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function Mo(t, e) {
  if (!e.has(t))
    return e.add(t), t;
  let n = 2;
  for (; e.has(`${t}_${n}`); )
    n += 1;
  const a = `${t}_${n}`;
  return e.add(a), a;
}
function _l(t, e) {
  const n = t.settings.fps;
  let a;
  if (e.beatMarkers !== void 0) {
    const i = e.audioTrackId ?? t.tracks.find((r) => r.kind === "audio")?.id ?? "trk_audio_external", o = e.audioClipId ?? t.tracks.find((r) => r.id === i)?.clips[0]?.id ?? "clip_audio_beats";
    a = e.beatMarkers.map((r) => ({
      marker: de(r),
      timelineTime: xa(r.time, n),
      trackId: i,
      clipId: o
    })).filter((r) => r.timelineTime.value >= 0);
  } else
    a = go(t), e.audioTrackId !== void 0 && (a = a.filter((i) => i.trackId === e.audioTrackId));
  return e.downbeatsOnly && (a = a.filter((i) => i.marker.isDownbeat)), a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function yi(t, e, n, a, i) {
  if (n > a)
    return null;
  let o = null;
  for (const r of t) {
    const s = r.timelineTime.value;
    if (s < n || s > a)
      continue;
    const c = Math.abs(s - e);
    if (c > i)
      continue;
    if (!o) {
      o = { point: r, distance: c };
      continue;
    }
    (c < o.distance || c === o.distance && (r.marker.isDownbeat && !o.point.marker.isDownbeat || r.marker.isDownbeat === o.point.marker.isDownbeat && (r.marker.strength > o.point.marker.strength || r.marker.strength === o.point.marker.strength && (s < o.point.timelineTime.value || s === o.point.timelineTime.value && r.marker.id.localeCompare(o.point.marker.id) < 0)))) && (o = { point: r, distance: c });
  }
  return o ? o.point : null;
}
function na(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const a = t.mediaRef.availableRange.startTime, i = Le(t.mediaRef.availableRange), o = Le(
    be(e, n)
  );
  return oe(e, a) >= 0 && oe(o, i) <= 0;
}
function aa(t, e) {
  const n = t.timelineStart, a = xa(t.sourceRange.duration, e), i = We(n, a, e);
  if (t.subtitleCues.length > 0) {
    const o = [];
    for (const r of t.subtitleCues) {
      const s = r.range.startTime, c = Le(r.range), l = oe(s, n) < 0 ? n : s, u = oe(c, i) > 0 ? i : c, m = Ce(u, l, e);
      m.value > 0 && o.push({
        ...r,
        range: be(xa(l, e), m)
      });
    }
    t.subtitleCues = o;
  }
  t.beatMarkers.length > 0 && (t.beatMarkers = t.beatMarkers.filter(
    (o) => o.time.value >= 0 && oe(o.time, a) <= 0
  ));
}
function dn(t, e) {
  return ln(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, De(t.sourceRange.duration, e, "floor").value);
}
function _a(t, e, n, a, i) {
  const o = e.timelineStart.value, r = dn(e, a), s = o + r, c = n - o;
  if (c === 0)
    return !0;
  const l = e.sourceRange.startTime.rate, u = Q(c, a);
  let m = e.sourceRange.startTime, d = e.sourceRange.duration;
  const f = Q(n, a);
  if (t !== null) {
    const p = t.timelineStart.value, b = dn(t, a), _ = p + b;
    if (_ === o) {
      const g = n - p, k = s - n;
      if (g < i || k < i)
        return !1;
      const T = t.sourceRange.startTime.rate, D = ln(T, a) ? Q(g, T) : De(
        Q(g, a),
        T,
        "floor"
      );
      if (!na(
        t,
        t.sourceRange.startTime,
        D
      ))
        return !1;
      const I = ln(l, a) ? Q(c, l) : De(u, l, "nearest");
      if (c > 0)
        m = We(
          e.sourceRange.startTime,
          I,
          l
        ), d = Ce(
          e.sourceRange.duration,
          I,
          l
        );
      else {
        const A = -I.value;
        e.sourceRange.startTime.value >= A ? m = Q(
          e.sourceRange.startTime.value - A,
          l
        ) : m = Q(0, l), d = Q(
          e.sourceRange.duration.value + A,
          l
        );
      }
      return na(
        e,
        m,
        d
      ) ? (t.sourceRange = be(
        t.sourceRange.startTime,
        D
      ), e.timelineStart = f, e.sourceRange = be(
        m,
        d
      ), aa(t, a), aa(e, a), !0) : !1;
    }
    if (n < _ || n > s - i)
      return !1;
  } else if (n < 0 || n > s - i)
    return !1;
  const h = ln(l, a) ? Q(c, l) : De(u, l, "nearest");
  if (c > 0)
    m = We(
      e.sourceRange.startTime,
      h,
      l
    ), d = Ce(
      e.sourceRange.duration,
      h,
      l
    );
  else {
    const p = -h.value;
    e.sourceRange.startTime.value >= p ? m = Q(
      e.sourceRange.startTime.value - p,
      l
    ) : m = Q(0, l), d = Q(
      e.sourceRange.duration.value + p,
      l
    );
  }
  return na(
    e,
    m,
    d
  ) ? (e.timelineStart = f, e.sourceRange = be(
    m,
    d
  ), aa(e, a), !0) : !1;
}
function Sl(t, e) {
  const n = t.settings.fps, { track: a } = ja(t, e.trackId), i = e.minClipDurationFrames ?? bo, o = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
  if (!Number.isInteger(i) || i < 1)
    throw new H(
      "INVALID_ARGUMENT",
      `minClipDurationFrames must be an integer >= 1 (received ${String(i)})`
    );
  if (!Number.isFinite(o) && o !== Number.POSITIVE_INFINITY)
    throw new H(
      "INVALID_ARGUMENT",
      `maxSnapDistanceFrames must be >= 0 or Infinity (received ${String(o)})`
    );
  if (o < 0)
    throw new H(
      "INVALID_ARGUMENT",
      `maxSnapDistanceFrames must be >= 0 (received ${String(o)})`
    );
  const r = _l(t, e), s = Ia(de(a.clips)), c = [];
  let l = 0;
  if (s.length === 0 || r.length === 0)
    return Object.freeze({
      trackId: a.id,
      fps: n,
      cuts: Object.freeze(c),
      skippedCuts: Math.max(0, s.length - 1)
    });
  const u = s[0];
  if (u.timelineStart.value > 0) {
    const m = u.timelineStart.value + dn(u, n), d = yi(
      r,
      u.timelineStart.value,
      0,
      m - i,
      o
    );
    if (d) {
      const f = u.timelineStart.value, h = d.timelineTime.value;
      _a(null, u, h, n, i) ? c.push({
        leftClipId: null,
        rightClipId: u.id,
        originalCutFrame: f,
        snappedCutFrame: h,
        deltaFrames: h - f,
        errorFrames: 0,
        beatMarkerId: d.marker.id,
        audioTrackId: d.trackId,
        audioClipId: d.clipId ?? e.audioClipId ?? "clip_audio_beats"
      }) : l += 1;
    } else
      l += 1;
  }
  for (let m = 1; m < s.length; m += 1) {
    const d = s[m - 1], f = s[m], h = d.timelineStart.value, p = dn(d, n), b = h + p, _ = f.timelineStart.value, w = dn(f, n), g = _ + w, T = b === _ ? h + i : b, D = g - i, I = yi(
      r,
      _,
      T,
      D,
      o
    );
    if (!I) {
      l += 1;
      continue;
    }
    const A = I.timelineTime.value;
    if (!_a(
      d,
      f,
      A,
      n,
      i
    )) {
      l += 1;
      continue;
    }
    c.push({
      leftClipId: d.id,
      rightClipId: f.id,
      originalCutFrame: _,
      snappedCutFrame: A,
      deltaFrames: A - _,
      errorFrames: 0,
      beatMarkerId: I.marker.id,
      audioTrackId: I.trackId,
      audioClipId: I.clipId ?? e.audioClipId ?? "clip_audio_beats"
    });
  }
  return Object.freeze({
    trackId: a.id,
    fps: n,
    cuts: Object.freeze(c),
    skippedCuts: l
  });
}
function Ld(t, e) {
  const n = de(t), a = n.settings.fps, { track: i } = ja(n, e.trackId);
  yo(i, "snap track cuts to beats");
  const o = e.minClipDurationFrames ?? bo, r = Sl(n, e);
  if (r.cuts.length === 0)
    return ka(n);
  i.clips = Ia(i.clips);
  const s = /* @__PURE__ */ new Map();
  for (const h of i.clips)
    s.set(h.id, h);
  const c = e.tier ?? "builtin_baseline", l = e.connectorId ?? Va, u = Math.max(1, Math.ceil(1e3 / a)), m = (n.avSyncAnchors ?? []).filter(
    (h) => !(h.kind === "beat_cut" && h.videoTrackId === i.id)
  ), d = new Set(m.map((h) => h.id)), f = [];
  for (const h of r.cuts) {
    const p = h.leftClipId !== null ? s.get(h.leftClipId) ?? null : null, b = s.get(h.rightClipId);
    if (!b || !_a(
      p,
      b,
      h.snappedCutFrame,
      a,
      o
    ))
      continue;
    const w = Mo(
      `anchor_beat_cut_${i.id}_${b.id}_${h.snappedCutFrame}`,
      d
    ), g = Q(h.snappedCutFrame, a);
    f.push(
      An.parse({
        id: w,
        kind: "beat_cut",
        videoTrackId: i.id,
        videoClipId: b.id,
        audioTrackId: h.audioTrackId,
        audioClipId: h.audioClipId,
        videoTime: g,
        audioTime: g,
        toleranceMs: u,
        provenance: {
          tier: c,
          connectorId: l,
          measuredDriftMs: 0
        }
      })
    );
  }
  return i.clips = Ia(i.clips), n.avSyncAnchors = [...m, ...f], n.revision = vo(n.revision), ka(n);
}
function wl(t) {
  return "startTime" in t && "endTime" in t;
}
function Tl(t, e, n = 1) {
  const a = t.length;
  if (a === 0) return [];
  if (e <= a * n)
    return new Array(a).fill(n);
  const i = e - a * n, o = t.reduce((u, m) => u + Math.max(1, m), 0), r = t.map((u) => Math.max(1, u) / o * i), s = r.map((u) => Math.floor(u));
  let c = i - s.reduce((u, m) => u + m, 0);
  const l = r.map((u, m) => ({ idx: m, frac: u - s[m] })).sort((u, m) => m.frac !== u.frac ? m.frac - u.frac : u.idx - m.idx);
  for (let u = 0; u < c; u += 1) {
    const m = l[u % l.length];
    s[m.idx] = s[m.idx] + 1;
  }
  return s.map((u) => n + u);
}
function El(t) {
  if (!Number.isFinite(t.audioDurationSec) || t.audioDurationSec <= 0)
    throw new H(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration audioDurationSec must be > 0 (received ${String(t.audioDurationSec)})`
    );
  if (!Number.isFinite(t.fps) || t.fps <= 0)
    throw new H(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration fps must be > 0 (received ${String(t.fps)})`
    );
  const e = t.timelineOffsetSec ?? 0;
  if (!Number.isFinite(e) || e < 0)
    throw new H(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration timelineOffsetSec must be >= 0 (received ${String(e)})`
    );
  if (t.targetSlotDurationSec !== void 0 && (!Number.isFinite(t.targetSlotDurationSec) || t.targetSlotDurationSec <= 0))
    throw new H(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration targetSlotDurationSec must be > 0 (received ${String(t.targetSlotDurationSec)})`
    );
  const n = t.fps, a = t.toleranceMs ?? 1e3 / n;
  if (!Number.isFinite(a) || a < 0)
    throw new H(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration toleranceMs must be >= 0 (received ${String(a)})`
    );
  const i = t.wordTimings !== void 0 && t.wordTimings.length > 0, o = t.tier ?? (i ? "external_enhanced" : "builtin_baseline"), r = t.connectorId ?? (o === "external_enhanced" ? "ovs.mcp.whisperx" : Va), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", l = t.audioTrackId ?? "trk_a1", u = t.audioClipId ?? "clip_audio_dialogue", m = t.cueIdPrefix?.trim() || "cue_sync", d = t.scriptLines.map((I) => I.trim()).filter((I) => I.length > 0), f = [], h = [], p = [], b = [], _ = [], w = an(e, n).value;
  let g = 0;
  if (i) {
    const I = [];
    for (const S of t.wordTimings) {
      let R, L, M, v;
      if (wl(S)) {
        const y = Bn.parse(S);
        R = y.word.trim(), L = Ue(y.startTime), M = Ue(y.endTime), v = y.confidence;
      } else
        R = S.word.trim(), L = S.startSec, M = S.endSec, v = S.confidence ?? 0.96;
      if (R.length === 0)
        throw new H(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite(L) || !Number.isFinite(M) || L < 0 || M < L)
        throw new H(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${R}": [${String(L)}, ${String(M)}]`
        );
      M > g && (g = M);
      const P = an(e + L, n), $ = an(e + M, n), x = $.value < P.value ? Q(P.value, n) : $, E = Bn.parse({
        word: R,
        startTime: P,
        endTime: x,
        confidence: Math.min(1, Math.max(0, v))
      });
      I.push({
        timing: E,
        rawStartRelSec: L,
        rawEndRelSec: M
      }), h.push(E);
    }
    const A = [];
    if (d.length > 0) {
      let S = 0;
      for (let R = 0; R < d.length; R += 1) {
        const L = d[R];
        if (S >= I.length) break;
        const M = R === d.length - 1, v = Math.max(
          1,
          L.split(/\s+/).filter(Boolean).length
        ), P = M ? I.length : Math.min(I.length, S + v), $ = I.slice(S, P);
        $.length > 0 && A.push({ text: L, entries: $ }), S = P;
      }
    } else {
      let R = [];
      for (const L of I) {
        R.push(L);
        const M = /[.!?。！？]$/.test(L.timing.word);
        (R.length >= 8 || M) && (A.push({
          text: R.map((v) => v.timing.word).join(" "),
          entries: R
        }), R = []);
      }
      R.length > 0 && A.push({
        text: R.map((L) => L.timing.word).join(" "),
        entries: R
      });
    }
    A.forEach((S, R) => {
      const L = S.entries[0], M = S.entries[S.entries.length - 1], v = L.timing.startTime.value, $ = Math.max(v + 1, M.timing.endTime.value) - v, x = la.parse({
        id: `${m}_${String(R + 1).padStart(3, "0")}`,
        range: be(
          Q(v, n),
          Q($, n)
        ),
        text: S.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      f.push(x);
      const E = (v - w) / n, y = Math.round(Math.abs(E - L.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      p.push(
        An.parse({
          id: `anchor_sub_${x.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: l,
          audioClipId: u,
          videoTime: x.range.startTime,
          audioTime: x.range.startTime,
          toleranceMs: Math.max(1, Math.ceil(a)),
          provenance: {
            tier: o,
            connectorId: r,
            measuredDriftMs: y
          }
        })
      );
    });
  } else if (d.length > 0) {
    const I = Math.max(1, Math.round(t.audioDurationSec * n)), A = d.map(
      (L) => Math.max(1, L.replace(/\s+/g, "").length)
    ), S = Tl(A, I, 1);
    let R = w;
    for (let L = 0; L < d.length; L += 1) {
      const M = d[L], v = S[L], P = Q(R, n), $ = la.parse({
        id: `${m}_${String(L + 1).padStart(3, "0")}`,
        range: be(P, Q(v, n)),
        text: M,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      f.push($);
      const x = M.split(/\s+/).filter(Boolean), E = x.map((F) => Math.max(1, F.length)), y = E.reduce((F, O) => F + O, 0);
      let C = 0, N = R;
      for (let F = 0; F < x.length; F += 1) {
        const O = x[F], B = E[F], W = N;
        C += B;
        const Y = F === x.length - 1 ? R + v : Math.min(
          R + v,
          Math.max(
            W,
            R + Math.round(C / y * v)
          )
        );
        h.push(
          Bn.parse({
            word: O,
            startTime: Q(W, n),
            endTime: Q(Y, n),
            confidence: 0.75
          })
        ), N = Y;
      }
      p.push(
        An.parse({
          id: `anchor_sub_${$.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: l,
          audioClipId: u,
          videoTime: P,
          audioTime: P,
          toleranceMs: Math.max(1, Math.ceil(a)),
          provenance: {
            tier: o,
            connectorId: r,
            measuredDriftMs: 0
          }
        })
      ), R += v;
    }
  }
  const k = f.length > 0 ? Math.max(
    ...f.map(
      (I) => (I.range.startTime.value + I.range.duration.value - w) / n
    )
  ) : 0, T = Math.max(
    t.audioDurationSec,
    g,
    k
  );
  if (t.targetSlotDurationSec !== void 0) {
    const I = (T - t.targetSlotDurationSec) * 1e3;
    I > a && b.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(T * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${I.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(T * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.targetSlotDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(I * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  } else if (i) {
    const I = (g - t.audioDurationSec) * 1e3;
    I > a && b.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `External wordTimings span (${(g * 1e3).toFixed(1)}ms) exceeds measured audioDurationSec (${(t.audioDurationSec * 1e3).toFixed(1)}ms) by ${I.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(g * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.audioDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(I * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  }
  const D = b.length === 0;
  return Object.freeze({
    ok: D,
    ...D ? {} : { errorCode: "DURATION_MISMATCH" },
    tier: o,
    connectorId: r,
    cues: Object.freeze(f),
    wordTimings: Object.freeze(h),
    anchors: Object.freeze(p),
    totalAlignedDurationSec: T,
    warnings: Object.freeze(_),
    errors: Object.freeze(b)
  });
}
function Fd(t, e) {
  if (!e.alignment.ok) {
    const u = e.alignment.errors[0];
    throw new H(
      "DURATION_MISMATCH",
      u?.message ?? "Cannot apply aligned subtitles: alignment reported DURATION_MISMATCH",
      {
        details: {
          errorCode: e.alignment.errorCode ?? "DURATION_MISMATCH",
          errors: e.alignment.errors
        }
      }
    );
  }
  const n = de(t), { track: a } = ja(n, e.trackId);
  yo(a, "apply aligned subtitles");
  const i = a.clips.find((u) => u.id === e.clipId);
  if (!i)
    throw new H(
      "CLIP_NOT_FOUND",
      `Clip "${e.clipId}" not found on track "${e.trackId}"`,
      { details: { trackId: e.trackId, clipId: e.clipId } }
    );
  const o = e.replaceExistingCues ?? !0, r = e.alignment.cues.map((u) => de(u));
  i.subtitleCues = o ? r : [...i.subtitleCues, ...r], i.subtitleCues.sort((u, m) => {
    const d = oe(u.range.startTime, m.range.startTime);
    return d !== 0 ? d : u.id.localeCompare(m.id);
  });
  const s = n.avSyncAnchors ?? [], c = new Set(s.map((u) => u.id)), l = e.alignment.anchors.map(
    (u) => An.parse({
      ...de(u),
      id: Mo(u.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...l], n.revision = vo(n.revision), ka(n);
}
const Al = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), Cl = Object.freeze({
  id: Va,
  version: "1.0.0",
  displayName: "OVS Built-in AV Sync Engine",
  description: "Zero-external-MCP local PCM beat detector, deterministic frame-locked subtitle aligner, and 24fps/48kHz AV frame-lock evaluator.",
  kind: "audio-subtitle",
  capabilities: Al,
  sandbox: Object.freeze({
    networkHosts: Object.freeze([]),
    filesystemRoots: Object.freeze([]),
    requiresHostBinary: !1,
    secretEnvVars: Object.freeze([])
  }),
  fallbackStrategy: "none",
  isMock: !1,
  tier: "builtin_baseline",
  headlessOnly: !0
});
class Rl {
  manifest = Cl;
  async healthCheck(e) {
    return Object.freeze({
      connectorId: this.manifest.id,
      status: "ready",
      latencyMs: 0,
      checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
      diagnostics: Object.freeze({
        engine: "builtin-ts-av-sync",
        tier: "builtin_baseline",
        headlessOnly: !0
      }),
      remediationHints: Object.freeze([])
    });
  }
  async invoke(e, n) {
    if (n?.signal?.aborted)
      throw new H(
        "INVALID_ARGUMENT",
        "BuiltinAvSyncConnector invocation aborted"
      );
    if (e.capability === "audio:beat-detection")
      return Il(e.payload);
    if (e.capability === "subtitle:alignment")
      return El(e.payload);
    if (e.capability === "av:frame-locked-mux") {
      const { videoDurationMs: a, audioDurationMs: i, fps: o, sampleRateHz: r, measuredAt: s } = e.payload;
      if (!Number.isFinite(o) || o <= 0)
        throw new H(
          "INVALID_ARGUMENT",
          `Invalid fps for av:frame-locked-mux verification: ${String(o)}`
        );
      const c = Math.abs(a - i), l = 1e3 / o;
      return Ho.parse({
        videoDurationMs: a,
        audioDurationMs: i,
        driftMs: c,
        fps: o,
        sampleRateHz: r,
        maxAllowedDriftMs: l,
        withinOneFrame: c <= l,
        ...s ? { measuredAt: s } : {}
      });
    }
    throw new H(
      "INVALID_ARGUMENT",
      `Unsupported BuiltinAvSyncConnector capability: ${String(e.capability)}`
    );
  }
}
function Ud() {
  return new Rl();
}
const qe = 6;
function Xe(t, e) {
  const n = nt(t), a = nt(e);
  return n.num === a.num && n.den === a.den;
}
function st(t, e) {
  return Xe(t.rate, e) ? { value: t.value, rate: e } : De(t, e, "nearest");
}
function Ol(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function ut(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new H(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function ze(t) {
  const e = Aa(t);
  if (!e.valid) {
    const n = e.issues.map((a) => `[${a.code}] ${a.path}: ${a.message}`).join("; ");
    throw new H(
      "INVALID_PROJECT_STATE",
      `Timeline edit rejected by validateProjectInvariants(): ${n}`,
      { issues: e.issues }
    );
  }
  return t;
}
function Zt(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new H(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function gn(t, e) {
  for (let n = 0; n < t.tracks.length; n++) {
    const a = t.tracks[n];
    if (!a) continue;
    const i = a.clips.findIndex((r) => r.id === e), o = i >= 0 ? a.clips[i] : void 0;
    if (o)
      return { track: a, trackIndex: n, clip: o, clipIndex: i };
  }
  throw new H(
    "CLIP_NOT_FOUND",
    `Clip "${e}" not found in project "${t.id}"`,
    { details: { clipId: e } }
  );
}
function dt(t, e) {
  if (t.locked)
    throw new H(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function At(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = oe(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function Ha(t, e, n, a) {
  if (Ol(t))
    for (const i of t.clips) {
      if (a !== void 0 && i.id === a) continue;
      const o = be(
        i.timelineStart,
        i.sourceRange.duration
      );
      if (Wo(o, e))
        throw new H(
          "CLIP_OVERLAP",
          `Clip "${n}" overlaps existing clip "${i.id}" on ${t.kind} track "${t.id}"`,
          {
            details: {
              trackId: t.id,
              clipId: n,
              conflictingClipId: i.id
            }
          }
        );
    }
}
function xo(t) {
  const e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const r of t.tracks) {
    for (const s of r.markers) i.add(s.id);
    for (const s of r.clips) {
      e.add(s.id);
      for (const c of s.takes) n.add(c.id);
      for (const c of s.subtitleCues) a.add(c.id);
      for (const c of s.markers) i.add(c.id);
      for (const c of s.beatMarkers) o.add(c.id);
    }
  }
  return { clipIds: e, takeIds: n, cueIds: a, markerIds: i, beatIds: o };
}
function ia(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let a = n;
  for (; e.has(`${t}_part${a}`); )
    a += 1;
  const i = `${t}_part${a}`;
  return e.add(i), i;
}
function Ga(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((a) => {
    const i = st(a.time, n);
    return {
      ...a,
      time: Q(Math.max(0, i.value + e), n)
    };
  }), t.subtitleCues = t.subtitleCues.map((a) => ({
    ...a,
    range: be(
      Q(Math.max(0, a.range.startTime.value + e), n),
      a.range.duration
    )
  })));
}
function Bd(t, e, n) {
  const a = Go.safeParse(n);
  if (!a.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${a.error.message}`
    );
  const i = de(t), o = i.settings.fps, { track: r } = Zt(i, e);
  dt(r, "add clip");
  const s = de(a.data);
  if (s.timelineStart.value < 0)
    throw new H(
      "NEGATIVE_TIMELINE_START",
      `Clip "${s.id}" timelineStart cannot be negative (${s.timelineStart.value})`,
      { details: { clipId: s.id } }
    );
  if (s.sourceRange.startTime.value < 0)
    throw new H(
      "SOURCE_RANGE_OUT_OF_BOUNDS",
      `Clip "${s.id}" sourceRange.startTime cannot be negative (${s.sourceRange.startTime.value})`,
      { details: { clipId: s.id } }
    );
  if (s.sourceRange.duration.value <= 0)
    throw new H(
      "NON_POSITIVE_DURATION",
      `Clip "${s.id}" duration must be positive (${s.sourceRange.duration.value})`,
      { details: { clipId: s.id } }
    );
  if (!Xe(s.timelineStart.rate, o))
    throw new H(
      "RATE_MISMATCH",
      `Clip "${s.id}" timelineStart.rate (${s.timelineStart.rate}) must match project fps (${o})`,
      { details: { clipId: s.id, rate: s.timelineStart.rate, fps: o } }
    );
  if (!Xe(
    s.sourceRange.startTime.rate,
    s.sourceRange.duration.rate
  ))
    throw new H(
      "RATE_MISMATCH",
      `Clip "${s.id}" sourceRange startTime.rate and duration.rate must match`,
      { details: { clipId: s.id } }
    );
  if (xo(i).clipIds.has(s.id))
    throw new H(
      "DUPLICATE_ID",
      `Clip id "${s.id}" already exists in project "${i.id}"`,
      { details: { clipId: s.id } }
    );
  const l = be(
    s.timelineStart,
    s.sourceRange.duration
  );
  if (s.mediaRef.availableRange) {
    const u = s.mediaRef.availableRange.startTime, m = Le(s.mediaRef.availableRange), d = Le(s.sourceRange);
    if (oe(s.sourceRange.startTime, u) < 0 || oe(d, m) > 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return Ha(r, l, s.id), r.clips = At([...r.clips, s]), i.revision = ut(i.revision), ze(i);
}
function zd(t, e, n, a, i = {}) {
  const o = Ln.safeParse(a);
  if (!o.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid newTimelineStart for moveClip: ${o.error.message}`
    );
  if (o.data.value < 0)
    throw new H(
      "NEGATIVE_TIMELINE_START",
      `Cannot move clip "${e}" to negative timeline start (${o.data.value})`,
      { details: { clipId: e, startValue: o.data.value } }
    );
  const r = de(t), s = r.settings.fps, { track: c, clip: l, clipIndex: u } = gn(r, e), { track: m } = Zt(r, n);
  if (dt(c, "move clip from source track"), m.id !== c.id && (dt(m, "move clip to target track"), c.kind !== m.kind))
    throw new H(
      "TRACK_KIND_MISMATCH",
      `Cannot move clip "${e}" across incompatible track kinds ("${c.kind}" -> "${m.kind}")`,
      {
        details: {
          clipId: e,
          sourceTrackId: c.id,
          sourceTrackKind: c.kind,
          targetTrackId: m.id,
          targetTrackKind: m.kind
        }
      }
    );
  let d = st(o.data, s);
  if (i.snapToBeats) {
    const b = i.snapThresholdFrames ?? po;
    d = hl(r, d, b, {
      excludeClipId: e
    }).time;
  }
  if (d.value < 0)
    throw new H(
      "NEGATIVE_TIMELINE_START",
      `Resolved timeline start for clip "${e}" cannot be negative (${d.value})`,
      { details: { clipId: e, startValue: d.value } }
    );
  const f = be(d, l.sourceRange.duration);
  Ha(
    m,
    f,
    l.id,
    m.id === c.id ? l.id : void 0
  );
  const h = d.value - l.timelineStart.value;
  return c.id === m.id && h === 0 || (l.timelineStart = d, Ga(l, h, s), c.id === m.id ? c.clips = At(c.clips) : (c.clips.splice(u, 1), m.clips = At([...m.clips, l])), r.revision = ut(r.revision)), ze(r);
}
function Vd(t, e, n, a) {
  if (n !== "in" && n !== "out")
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const i = Ln.safeParse(a);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${i.error.message}`
    );
  const o = de(t), r = o.settings.fps, { track: s, clip: c } = gn(o, e);
  if (dt(s, "trim clip"), i.data.value === 0)
    return ze(o);
  const l = c.sourceRange.startTime.rate, u = st(i.data, r);
  let m = c.timelineStart, d = c.sourceRange.startTime, f = c.sourceRange.duration;
  if (n === "in") {
    if (m = We(c.timelineStart, u, r), m.value < 0)
      throw new H(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${m.value})`,
        { details: { clipId: e, nextTimelineStart: m } }
      );
    const g = Xe(u.rate, l) ? Q(u.value, l) : De(u, l, "ceil");
    if (d = We(
      c.sourceRange.startTime,
      g,
      l
    ), d.value < 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${d.value})`,
        { details: { clipId: e, nextSourceStart: d } }
      );
    f = Ce(
      c.sourceRange.duration,
      g,
      l
    );
  } else {
    const g = Xe(i.data.rate, l) ? Q(i.data.value, l) : De(i.data, l, "floor");
    f = We(
      c.sourceRange.duration,
      g,
      l
    );
  }
  if (m.value === c.timelineStart.value && d.value === c.sourceRange.startTime.value && f.value === c.sourceRange.duration.value)
    return ze(o);
  if (f.value <= 0)
    throw new H(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${f.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: f } }
    );
  const h = Xe(f.rate, r) ? f : De(f, r, "floor");
  if (h.value < qe)
    throw new H(
      "MIN_CLIP_DURATION",
      `无法裁剪：片段时长不可短于 ${qe} 帧（当前结果 ${h.value} 帧）`,
      {
        details: {
          clipId: e,
          edge: n,
          minClipDurationFrames: qe,
          resultingFrames: h.value
        }
      }
    );
  const p = be(d, f);
  if (c.mediaRef.availableRange) {
    const g = c.mediaRef.availableRange.startTime, k = Le(c.mediaRef.availableRange), T = Le(p);
    if (oe(d, g) < 0 || oe(T, k) > 0)
      throw new H(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: p, availableRange: c.mediaRef.availableRange } }
      );
  }
  const b = be(m, f);
  Ha(s, b, c.id, c.id);
  const _ = st(f, r), w = We(
    m,
    _,
    r
  );
  if (c.beatMarkers.length > 0) {
    const g = [];
    for (const k of c.beatMarkers) {
      const T = n === "in" ? Ce(k.time, u, r) : st(k.time, r);
      T.value >= 0 && oe(T, _) <= 0 && g.push({
        ...k,
        time: T
      });
    }
    c.beatMarkers = g;
  }
  if (c.subtitleCues.length > 0) {
    const g = [];
    for (const k of c.subtitleCues) {
      const T = k.range.startTime, D = Le(k.range), I = oe(T, m) < 0 ? m : T, A = oe(D, w) > 0 ? w : D, S = Ce(A, I, r);
      S.value > 0 && g.push({
        ...k,
        range: be(st(I, r), S)
      });
    }
    c.subtitleCues = g;
  }
  return c.timelineStart = m, c.sourceRange = p, s.clips = At(s.clips), o.revision = ut(o.revision), ze(o);
}
function jd(t, e, n, a = {}) {
  const i = Ln.safeParse(n);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${i.error.message}`
    );
  const o = de(t), r = o.settings.fps, { track: s, clip: c, clipIndex: l } = gn(o, e);
  dt(s, "split clip");
  const u = c.timelineStart, m = Le(
    be(u, c.sourceRange.duration)
  );
  if (oe(i.data, u) <= 0 || oe(i.data, m) >= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `splitTime (${i.data.value}/${i.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: i.data, clipStart: u, origEnd: m } }
    );
  const d = st(i.data, r);
  if (oe(d, u) <= 0 || oe(d, m) >= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${d.value}/${r}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: d, clipStart: u, origEnd: m } }
    );
  const f = Ce(d, u, r), h = st(m, r), p = Ce(h, d, r);
  if (f.value < qe || p.value < qe)
    throw new H(
      "INVALID_SPLIT_TIME",
      `无法切分：切分点距离片段边缘不足 ${qe} 帧，切分后左右片段均需至少保留 ${qe} 帧`,
      {
        details: {
          clipId: e,
          splitAtFps: d,
          minClipDurationFrames: qe,
          leftFrames: f.value,
          rightFrames: p.value
        }
      }
    );
  const b = c.sourceRange.startTime.rate, _ = Xe(f.rate, b) ? Q(f.value, b) : De(f, b, "floor"), w = Xe(f.rate, b) ? Q(f.value, b) : De(f, b, "ceil"), g = Ce(
    c.sourceRange.duration,
    w,
    b
  );
  if (_.value <= 0 || g.value <= 0)
    throw new H(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${d.value}/${r} would produce a zero-duration segment at source rate ${b}`,
      { details: { clipId: e, leftSourceDuration: _, rightSourceDuration: g } }
    );
  const k = Xe(_.rate, r) ? _.value : De(_, r, "floor").value, T = Xe(g.rate, r) ? g.value : De(g, r, "floor").value;
  if (k < qe || T < qe)
    throw new H(
      "INVALID_SPLIT_TIME",
      `无法切分：切分后每段时长均不可短于 ${qe} 帧`,
      {
        details: {
          clipId: e,
          minClipDurationFrames: qe,
          leftResultTimelineFrames: k,
          rightResultTimelineFrames: T
        }
      }
    );
  const D = We(
    c.sourceRange.startTime,
    w,
    b
  ), I = xo(o);
  let A;
  if (a.rightClipId !== void 0) {
    if (a.rightClipId.trim().length === 0)
      throw new H(
        "INVALID_ARGUMENT",
        "options.rightClipId must be a non-empty string"
      );
    if (I.clipIds.has(a.rightClipId))
      throw new H(
        "DUPLICATE_ID",
        `Requested rightClipId "${a.rightClipId}" already exists`,
        { details: { rightClipId: a.rightClipId } }
      );
    A = a.rightClipId, I.clipIds.add(A);
  } else
    A = ia(`${c.id}_part2`, I.clipIds, 3);
  let S = null;
  const R = c.takes.map((C) => {
    const N = ia(`${C.id}_${A}`, I.takeIds);
    return c.activeTakeId === C.id && (S = N), {
      ...de(C),
      id: N,
      clipId: A
    };
  }), L = [], M = [];
  for (const C of c.markers)
    oe(C.time, d) < 0 ? L.push(de(C)) : M.push(de(C));
  const v = [], P = [];
  for (const C of c.beatMarkers)
    oe(C.time, f) < 0 ? v.push(de(C)) : P.push({
      ...de(C),
      time: Ce(C.time, f, r)
    });
  const $ = [], x = [];
  for (const C of c.subtitleCues) {
    const N = C.range.startTime, F = Le(C.range);
    if (oe(F, d) <= 0)
      $.push(de(C));
    else if (oe(N, d) >= 0)
      x.push(de(C));
    else {
      const O = Ce(d, N, r), B = Ce(F, d, r);
      if (O.value > 0 && $.push({
        ...de(C),
        range: be(st(N, r), O)
      }), B.value > 0) {
        const W = ia(`${C.id}_split`, I.cueIds);
        x.push({
          ...de(C),
          id: W,
          range: be(d, B)
        });
      }
    }
  }
  const E = {
    ...de(c),
    sourceRange: be(c.sourceRange.startTime, _),
    timelineStart: u,
    markers: L,
    beatMarkers: v,
    subtitleCues: $
  }, y = {
    ...de(c),
    id: A,
    name: `${c.name} (Part 2)`,
    sourceRange: be(D, g),
    timelineStart: d,
    activeTakeId: S,
    takes: R,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: M,
    beatMarkers: P,
    subtitleCues: x
  };
  return s.clips.splice(l, 1, E, y), s.clips = At(s.clips), o.revision = ut(o.revision), ze(o);
}
function Hd(t, e) {
  const n = de(t), a = n.settings.fps, { track: i, clip: o, clipIndex: r } = gn(n, e);
  dt(i, "ripple-delete clip");
  const s = st(o.sourceRange.duration, a), c = We(o.timelineStart, s, a);
  i.clips.splice(r, 1);
  for (const l of i.clips)
    if (oe(l.timelineStart, c) >= 0) {
      const u = Math.max(
        0,
        l.timelineStart.value - s.value
      ), m = u - l.timelineStart.value;
      l.timelineStart = Q(u, a), Ga(l, m, a);
    }
  return i.clips = At(i.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = ut(n.revision), ze(n);
}
function Gd(t, e) {
  const n = de(t), a = n.settings.fps, { track: i } = Zt(n, e);
  if (dt(i, "close track gaps"), i.clips.length === 0)
    return ze(n);
  const o = At(i.clips);
  let r = 0, s = 0, c = 0, l = !1;
  for (const u of o) {
    const m = u.timelineStart.value, d = Xe(u.sourceRange.duration.rate, a) ? u.sourceRange.duration.value : Math.max(1, De(u.sourceRange.duration, a, "ceil").value), f = m + d;
    let h;
    m >= r ? (h = s, c = m - h) : h = Math.max(0, m - c);
    const p = h - m;
    p !== 0 && (u.timelineStart = Q(h, a), Ga(u, p, a), l = !0), r = Math.max(r, f), s = Math.max(s, h + d);
  }
  return i.clips = At(o), l && (n.revision = ut(n.revision)), ze(n);
}
function Wd(t, e, n) {
  const a = de(t), { track: i, clip: o } = gn(a, e);
  dt(i, "promote take candidate");
  const r = o.takes.find((c) => c.id === n);
  if (!r)
    throw new H(
      "TAKE_NOT_FOUND",
      `Take "${n}" not found on clip "${e}"`,
      { details: { clipId: e, takeId: n } }
    );
  return o.activeTakeId === n && r.status === "active" && o.takes.filter((c) => c.status === "active").length === 1 && o.mediaRef.uri === r.mediaRef.uri || (o.activeTakeId = n, o.mediaRef = de(r.mediaRef), o.takes = o.takes.map((c) => ({
    ...c,
    status: c.id === n ? "active" : c.status === "active" ? "candidate" : c.status
  })), a.revision = ut(a.revision)), ze(a);
}
function Xd(t, e, n, a) {
  const i = la.safeParse(a);
  if (!i.success)
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${i.error.message}`
    );
  const o = de(t), r = o.settings.fps, { track: s } = Zt(o, e);
  dt(s, "upsert subtitle cue");
  const c = s.clips.find((m) => m.id === n);
  if (!c)
    throw new H(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const l = de(i.data);
  if (l.text.trim().length === 0)
    throw new H(
      "INVALID_ARGUMENT",
      `SubtitleCue "${l.id}" text must not be blank`
    );
  if (l.range.startTime.value < 0)
    throw new H(
      "NEGATIVE_TIMELINE_START",
      `SubtitleCue "${l.id}" startTime cannot be negative (${l.range.startTime.value})`
    );
  if (l.range.duration.value <= 0)
    throw new H(
      "NON_POSITIVE_DURATION",
      `SubtitleCue "${l.id}" duration must be positive (${l.range.duration.value})`
    );
  if (!Xe(l.range.startTime.rate, r) || !Xe(l.range.duration.rate, r))
    throw new H(
      "RATE_MISMATCH",
      `SubtitleCue "${l.id}" range rates must match project fps (${r})`
    );
  for (const m of o.tracks)
    for (const d of m.clips)
      if (!(d.id === c.id && m.id === s.id) && d.subtitleCues.some((f) => f.id === l.id))
        throw new H(
          "DUPLICATE_ID",
          `SubtitleCue id "${l.id}" already exists on clip "${d.id}"`,
          { details: { cueId: l.id, conflictingClipId: d.id } }
        );
  const u = c.subtitleCues.findIndex((m) => m.id === l.id);
  return u >= 0 ? c.subtitleCues.splice(u, 1, l) : c.subtitleCues.push(l), c.subtitleCues.sort((m, d) => {
    const f = oe(m.range.startTime, d.range.startTime);
    return f !== 0 ? f : m.id.localeCompare(d.id);
  }), o.revision = ut(o.revision), ze(o);
}
function Kd(t, e, n, a) {
  const i = de(t), { track: o } = Zt(i, e);
  dt(o, "delete subtitle cue");
  const r = o.clips.find((c) => c.id === n);
  if (!r)
    throw new H(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const s = r.subtitleCues.findIndex((c) => c.id === a);
  if (s < 0)
    throw new H(
      "SUBTITLE_CUE_NOT_FOUND",
      `SubtitleCue "${a}" not found on clip "${n}"`,
      { details: { trackId: e, clipId: n, cueId: a } }
    );
  return r.subtitleCues.splice(s, 1), i.revision = ut(i.revision), ze(i);
}
function qd(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new H(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const a = de(t), { track: i } = Zt(a, e);
  return i[n] = !i[n], a.revision = ut(a.revision), ze(a);
}
const Ht = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, Mi = {
  COPY_DST: 8,
  UNIFORM: 64
};
function ct(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function xt(t, e, n, a) {
  const i = ((a * t.size + n) * t.size + e) * 3;
  return [t.data[i] ?? 0, t.data[i + 1] ?? 0, t.data[i + 2] ?? 0];
}
function oa(t, e, n) {
  return t + (e - t) * n;
}
function Nt(t, e, n) {
  return [oa(t[0], e[0], n), oa(t[1], e[1], n), oa(t[2], e[2], n)];
}
function Nl(t, e, n, a) {
  const i = t.domainMax[0] - t.domainMin[0], o = t.domainMax[1] - t.domainMin[1], r = t.domainMax[2] - t.domainMin[2], s = ct(i > 0 ? (e - t.domainMin[0]) / i : 0), c = ct(o > 0 ? (n - t.domainMin[1]) / o : 0), l = ct(r > 0 ? (a - t.domainMin[2]) / r : 0), u = t.size - 1, m = s * u, d = c * u, f = l * u, h = Math.floor(m), p = Math.floor(d), b = Math.floor(f), _ = Math.min(u, h + 1), w = Math.min(u, p + 1), g = Math.min(u, b + 1), k = m - h, T = d - p, D = f - b, I = xt(t, h, p, b), A = xt(t, _, p, b), S = xt(t, h, w, b), R = xt(t, _, w, b), L = xt(t, h, p, g), M = xt(t, _, p, g), v = xt(t, h, w, g), P = xt(t, _, w, g), $ = Nt(I, A, k), x = Nt(S, R, k), E = Nt(L, M, k), y = Nt(v, P, k), C = Nt($, x, T), N = Nt(E, y, T);
  return Nt(C, N, D);
}
function $l(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let a = 0; a < e; a++) {
    const i = a * 3, o = a * 4;
    n[o] = Math.round(ct(t.data[i] ?? 0) * 255), n[o + 1] = Math.round(ct(t.data[i + 1] ?? 0) * 255), n[o + 2] = Math.round(ct(t.data[i + 2] ?? 0) * 255), n[o + 3] = 255;
  }
  return n;
}
function kt(t, e, n, a) {
  const i = [], o = Math.max(1, n - 1);
  for (let r = 0; r < n; r++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [l, u, m] = a(c / o, s / o, r / o);
        i.push(ct(l), ct(u), ct(m));
      }
  return Xo.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: i
  });
}
const nn = (t, e, n) => 0.2126 * t + 0.7152 * e + 0.0722 * n, Sn = (t, e, n) => t < 0.5 ? 0.5 * Math.pow(2 * t, e) : 1 - 0.5 * Math.pow(2 * (1 - t), n);
function ra(t, e, n, a, i) {
  const o = Math.max(t, e, n), r = Math.min(t, e, n), s = o - r;
  if (s <= 1e-6) return 0;
  let c = (o === t ? (e - n) / s % 6 : o === e ? (n - t) / s + 2 : (t - e) / s + 4) * 60;
  c < 0 && (c += 360);
  const l = Math.abs((c - a + 540) % 360 - 180);
  return (l >= i ? 0 : 1 - l / i) * (s / o);
}
function Pl() {
  const t = kt(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (c, l, u) => {
      const m = 0.2126 * c + 0.7152 * l + 0.0722 * u, d = Math.pow(1 - m, 1.5), f = Math.pow(m, 1.25), h = c - 0.1 * d + 0.14 * f, p = l + 0.03 * d + 0.03 * f, b = u + 0.14 * d - 0.12 * f;
      return [h, p, b];
    }
  ), e = kt(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (c, l, u) => {
      const d = (f) => 0.055 + f * 0.865;
      return [d(c) * 1.04, d(l) * 1.01, d(u) * 0.93];
    }
  ), n = kt(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (c, l, u) => {
      const m = 0.2126 * c + 0.7152 * l + 0.0722 * u, d = ct((m - 0.5) * 1.35 + 0.5);
      return [d, d, d];
    }
  ), a = kt("lut_kodak_2383_print", "Kodak 2383 Print Film (17³)", 17, (c, l, u) => {
    const m = nn(c, l, u), d = Math.min(1, ra(c, l, u, 28, 28) * 1.8), f = Math.pow(1 - m, 1.7) * (1 - d * 0.85), h = Math.pow(m, 1.4) * (1 - d * 0.35), p = (b, _) => 0.012 + 0.96 * Sn(b, 1.18, 1.28) + _;
    return [p(c, -0.03 * f + 0.035 * h), p(l, 0.01 * f + 0.012 * h), p(u, 0.035 * f - 0.045 * h)];
  }), i = kt("lut_touge_midnight_crimson", "Touge Midnight Crimson (17³)", 17, (c, l, u) => {
    const m = nn(c, l, u), d = Math.pow(1 - m, 1.55), f = Math.min(1, ra(c, l, u, 35, 30) * 1.6) + Math.pow(m, 1.8) * 0.25, h = Math.min(1, ra(c, l, u, 0, 22) * 1.9);
    return [c * 0.96 - 0.07 * d + 0.1 * f + 0.18 * h, l * 0.96 - 0.02 * d + 0.05 * f - 0.07 * h, u * 0.98 + 0.12 * d - 0.09 * f - 0.06 * h];
  }), o = kt("lut_apple_keynote_clean", "Apple Keynote Clean (17³)", 17, (c, l, u) => {
    const m = Sn(c, 1.12, 1.16), d = Sn(l, 1.12, 1.16), f = Sn(u, 1.12, 1.16), h = nn(m, d, f);
    return [h + (m - h) * 1.05, h + (d - h) * 1.05, h + (f - h) * 1.05];
  }), r = kt("lut_cyber_anamorphic_cyan", "Cyber Anamorphic Cyan (17³)", 17, (c, l, u) => {
    const m = nn(c, l, u), d = Math.pow(1 - m, 1.5), f = 4 * m * (1 - m), h = Math.pow(m, 1.8);
    return [c - 0.06 * d - 0.09 * f + 0.13 * h, l + 0.02 * d + 0.07 * f - 0.06 * h, u + 0.09 * d + 0.1 * f + 0.12 * h];
  }), s = kt("lut_bleach_bypass_grit", "Bleach Bypass Grit (17³)", 17, (c, l, u) => {
    const m = nn(c, l, u), d = (f) => {
      const h = m + (f - m) * 0.68;
      return h * 0.45 + h * h * (3 - 2 * h) * 0.55;
    };
    return [d(c) * 0.96, d(l) * 0.99, d(u) * 1.04 + 0.015 * (1 - m)];
  });
  return [t, e, n, a, i, o, r, s];
}
Object.freeze(Pl());
const Dl = (
  /* wgsl */
  `
struct TransitionVertexOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> TransitionVertexOutput {
  var pos = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -3.0),
    vec2<f32>(3.0, 1.0),
    vec2<f32>(-1.0, 1.0)
  );
  var uv = array<vec2<f32>, 3>(
    vec2<f32>(0.0, 2.0),
    vec2<f32>(2.0, 0.0),
    vec2<f32>(0.0, 0.0)
  );
  var out: TransitionVertexOutput;
  out.position = vec4<f32>(pos[vertexIndex], 0.0, 1.0);
  out.uv = uv[vertexIndex];
  return out;
}
`
), ko = (
  /* wgsl */
  `
// Ported from gl-transitions (MIT License)
// Copyright (c) 2017-present gl-transitions contributors (gre / Gaetan Renaudeau, Jake Nelson, Xaychru, rectalogic)
// Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
// documentation files (the "Software"), to deal in the Software without restriction, including without limitation
// the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software,
// and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
// THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
// TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
${Dl}

struct TransitionUniforms {
  params: vec4<f32>, // x = progress [0..1], y = presetIndex [0..13], z = smoothness, w = strength
  grid: vec4<f32>,   // x = squaresX, y = squaresY, z = aspect, w = reserved
};

@group(0) @binding(0) var srcSampler: sampler;
@group(0) @binding(1) var fromTex: texture_2d<f32>;
@group(0) @binding(2) var toTex: texture_2d<f32>;
@group(0) @binding(3) var<uniform> u: TransitionUniforms;

fn sampleClamped(tex: texture_2d<f32>, uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(tex, srcSampler, clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)), 0.0);
}

@fragment
fn fs_main(in: TransitionVertexOutput) -> @location(0) vec4<f32> {
  let p = clamp(u.params.x, 0.0, 1.0);
  let preset = i32(round(u.params.y));
  let smoothness = clamp(u.params.z, 0.001, 1.0);
  let strength = clamp(u.params.w, 0.05, 1.0);
  let uv = in.uv;
  let fromCol = sampleClamped(fromTex, uv);
  let toCol = sampleClamped(toTex, uv);

  // Exact endpoint identity across all 14 presets (P2-4)
  if (p <= 0.0) {
    return fromCol;
  }
  if (p >= 1.0) {
    return toCol;
  }

  // 0: fade
  if (preset == 0) {
    return mix(fromCol, toCol, p);
  }
  // 1: fadeblack
  if (preset == 1) {
    let black = vec4<f32>(0.0, 0.0, 0.0, 1.0);
    if (p < 0.5) {
      return mix(fromCol, black, p * 2.0);
    }
    return mix(black, toCol, (p - 0.5) * 2.0);
  }
  // 2: fadewhite
  if (preset == 2) {
    let white = vec4<f32>(1.0, 1.0, 1.0, 1.0);
    if (p < 0.5) {
      return mix(fromCol, white, p * 2.0);
    }
    return mix(white, toCol, (p - 0.5) * 2.0);
  }
  // 3: wipeleft
  if (preset == 3) {
    let edge = 1.0 - p;
    let m = smoothstep(edge - smoothness * 0.15, edge + smoothness * 0.15, uv.x);
    return mix(fromCol, toCol, m);
  }
  // 4: wiperight
  if (preset == 4) {
    let m = 1.0 - smoothstep(p - smoothness * 0.15, p + smoothness * 0.15, uv.x);
    return mix(fromCol, toCol, m);
  }
  // 5: wipeup
  if (preset == 5) {
    let edge = 1.0 - p;
    let m = smoothstep(edge - smoothness * 0.15, edge + smoothness * 0.15, uv.y);
    return mix(fromCol, toCol, m);
  }
  // 6: wipedown
  if (preset == 6) {
    let m = 1.0 - smoothstep(p - smoothness * 0.15, p + smoothness * 0.15, uv.y);
    return mix(fromCol, toCol, m);
  }
  // 7: slideleft
  if (preset == 7) {
    let shifted = uv + vec2<f32>(p, 0.0);
    if (shifted.x <= 1.0) {
      return sampleClamped(fromTex, shifted);
    }
    return sampleClamped(toTex, shifted - vec2<f32>(1.0, 0.0));
  }
  // 8: slideright
  if (preset == 8) {
    let shifted = uv - vec2<f32>(p, 0.0);
    if (shifted.x >= 0.0) {
      return sampleClamped(fromTex, shifted);
    }
    return sampleClamped(toTex, shifted + vec2<f32>(1.0, 0.0));
  }
  // 9: circleopen
  if (preset == 9) {
    let dist = length((uv - vec2<f32>(0.5)) * vec2<f32>(u.grid.z, 1.0));
    let maxR = length(vec2<f32>(0.5 * u.grid.z, 0.5));
    let r = p * (maxR + smoothness);
    let m = 1.0 - smoothstep(r - smoothness, r, dist);
    return mix(fromCol, toCol, m);
  }
  // 10: circleclose
  if (preset == 10) {
    let dist = length((uv - vec2<f32>(0.5)) * vec2<f32>(u.grid.z, 1.0));
    let maxR = length(vec2<f32>(0.5 * u.grid.z, 0.5));
    let r = (1.0 - p) * (maxR + smoothness);
    let m = smoothstep(r - smoothness, r, dist);
    return mix(fromCol, toCol, m);
  }
  // 11: pixelize
  if (preset == 11) {
    let d = min(p, 1.0 - p);
    let dist = ceil(d * 20.0) / 20.0;
    let sq = max(vec2<f32>(2.0), u.grid.xy);
    let steps = max(vec2<f32>(1.0), floor(sq * (1.0 - dist * 0.85)));
    let pUv = (floor(uv * steps) + vec2<f32>(0.5)) / steps;
    return mix(sampleClamped(fromTex, pUv), sampleClamped(toTex, pUv), p);
  }
  // 12: radial
  if (preset == 12) {
    let rp = uv - vec2<f32>(0.5);
    let angle = atan2(rp.y, rp.x);
    let normAngle = (angle + 3.14159265) / (2.0 * 3.14159265);
    let m = 1.0 - smoothstep(p - smoothness * 0.2, p + smoothness * 0.2, normAngle);
    return mix(fromCol, toCol, m);
  }
  // 13: crosszoom
  let center = vec2<f32>(0.5);
  let dissolve = smoothstep(0.15, 0.85, p);
  let zoomAmt = sin(p * 3.14159265) * strength;
  let fromUv = center + (uv - center) / (1.0 + zoomAmt * 1.4);
  let toUv = center + (uv - center) * (1.0 + (1.0 - p) * strength * 0.6);
  return mix(sampleClamped(fromTex, fromUv), sampleClamped(toTex, toUv), dissolve);
}
`
);
Object.freeze(
  Object.fromEntries(
    Ai.map((t) => [
      t.presetId,
      `// gl-transitions preset: ${t.presetId} (${t.glTransitionsSource})
// Author: ${t.author} | License: ${t.license}
// FFmpeg xfade parity: ${t.ffmpegXfadeName}
${ko}`
    ])
  )
);
function un(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function It(t) {
  const e = Math.round(t);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function _t(t, e, n) {
  if (e <= t) return n < t ? 0 : 1;
  const a = un((n - t) / (e - t));
  return a * a * (3 - 2 * a);
}
function Io(t, e = "easeInOut") {
  const n = un(t);
  switch (e) {
    case "linear":
      return n;
    case "easeIn":
      return n * n;
    case "easeOut":
      return 1 - (1 - n) * (1 - n);
    case "easeInOut":
      return n < 0.5 ? 2 * n * n : 1 - (-2 * n + 2) ** 2 / 2;
  }
}
function rt(t, e, n) {
  const a = t.width, i = t.height, o = un(e) * (a - 1), r = un(n) * (i - 1), s = Math.floor(o), c = Math.floor(r), l = Math.min(a - 1, s + 1), u = Math.min(i - 1, c + 1), m = o - s, d = r - c, f = (c * a + s) * 4, h = (c * a + l) * 4, p = (u * a + s) * 4, b = (u * a + l) * 4, _ = t.data, w = (g) => {
    const k = (_[f + g] ?? 0) * (1 - m) + (_[h + g] ?? 0) * m, T = (_[p + g] ?? 0) * (1 - m) + (_[b + g] ?? 0) * m;
    return k * (1 - d) + T * d;
  };
  return [w(0), w(1), w(2), w(3)];
}
function Ll(t, e, n) {
  const a = t.width, i = t.height, o = un(n.progress), r = Io(o, n.easing ?? "linear");
  if (o <= 0 || r <= 0)
    return { width: a, height: i, data: new Uint8ClampedArray(t.data) };
  if (o >= 1 || r >= 1) {
    if (e.width === a && e.height === i)
      return { width: a, height: i, data: new Uint8ClampedArray(e.data) };
    const p = new Uint8ClampedArray(a * i * 4);
    for (let b = 0; b < i; b++) {
      const _ = i > 1 ? b / (i - 1) : 0;
      for (let w = 0; w < a; w++) {
        const g = a > 1 ? w / (a - 1) : 0, k = (b * a + w) * 4, [T, D, I, A] = rt(e, g, _);
        p[k] = It(T), p[k + 1] = It(D), p[k + 2] = It(I), p[k + 3] = It(A);
      }
    }
    return { width: a, height: i, data: p };
  }
  const s = new Uint8ClampedArray(a * i * 4), c = Math.max(5e-3, Math.min(1, n.smoothness ?? 0.25)), l = Math.max(0.05, Math.min(1, n.strength ?? 0.4)), u = Math.max(2, Math.min(64, Math.round(n.squaresX ?? 16))), m = Math.max(2, Math.min(64, Math.round(n.squaresY ?? 10))), d = a / Math.max(1, i), f = Math.hypot(0.5 * d, 0.5), h = e.width === a && e.height === i;
  for (let p = 0; p < i; p++) {
    const b = i > 1 ? p / (i - 1) : 0;
    for (let _ = 0; _ < a; _++) {
      const w = a > 1 ? _ / (a - 1) : 0, g = (p * a + _) * 4, k = t.data[g] ?? 0, T = t.data[g + 1] ?? 0, D = t.data[g + 2] ?? 0, I = t.data[g + 3] ?? 255;
      let A, S, R, L;
      h ? (A = e.data[g] ?? 0, S = e.data[g + 1] ?? 0, R = e.data[g + 2] ?? 0, L = e.data[g + 3] ?? 255) : [A, S, R, L] = rt(e, w, b);
      let M = k, v = T, P = D, $ = I;
      switch (n.presetId) {
        case "fade": {
          M = k + (A - k) * r, v = T + (S - T) * r, P = D + (R - D) * r, $ = I + (L - I) * r;
          break;
        }
        case "fadeblack": {
          if (r < 0.5) {
            const x = r * 2;
            M = k * (1 - x), v = T * (1 - x), P = D * (1 - x), $ = I + (255 - I) * x;
          } else {
            const x = (r - 0.5) * 2;
            M = A * x, v = S * x, P = R * x, $ = 255 + (L - 255) * x;
          }
          break;
        }
        case "fadewhite": {
          if (r < 0.5) {
            const x = r * 2;
            M = k + (255 - k) * x, v = T + (255 - T) * x, P = D + (255 - D) * x, $ = I + (255 - I) * x;
          } else {
            const x = (r - 0.5) * 2;
            M = 255 + (A - 255) * x, v = 255 + (S - 255) * x, P = 255 + (R - 255) * x, $ = 255 + (L - 255) * x;
          }
          break;
        }
        case "wipeleft": {
          const x = 1 - r, E = _t(x - c * 0.15, x + c * 0.15, w);
          M = k + (A - k) * E, v = T + (S - T) * E, P = D + (R - D) * E, $ = I + (L - I) * E;
          break;
        }
        case "wiperight": {
          const x = 1 - _t(r - c * 0.15, r + c * 0.15, w);
          M = k + (A - k) * x, v = T + (S - T) * x, P = D + (R - D) * x, $ = I + (L - I) * x;
          break;
        }
        case "wipeup": {
          const x = 1 - r, E = _t(x - c * 0.15, x + c * 0.15, b);
          M = k + (A - k) * E, v = T + (S - T) * E, P = D + (R - D) * E, $ = I + (L - I) * E;
          break;
        }
        case "wipedown": {
          const x = 1 - _t(r - c * 0.15, r + c * 0.15, b);
          M = k + (A - k) * x, v = T + (S - T) * x, P = D + (R - D) * x, $ = I + (L - I) * x;
          break;
        }
        case "slideleft": {
          const x = w + r;
          [M, v, P, $] = x <= 1 ? rt(t, x, b) : rt(e, x - 1, b);
          break;
        }
        case "slideright": {
          const x = w - r;
          [M, v, P, $] = x >= 0 ? rt(t, x, b) : rt(e, x + 1, b);
          break;
        }
        case "circleopen": {
          const x = Math.hypot((w - 0.5) * d, b - 0.5), E = r * (f + c), y = 1 - _t(E - c, E, x);
          M = k + (A - k) * y, v = T + (S - T) * y, P = D + (R - D) * y, $ = I + (L - I) * y;
          break;
        }
        case "circleclose": {
          const x = Math.hypot((w - 0.5) * d, b - 0.5), E = (1 - r) * (f + c), y = _t(E - c, E, x);
          M = k + (A - k) * y, v = T + (S - T) * y, P = D + (R - D) * y, $ = I + (L - I) * y;
          break;
        }
        case "pixelize": {
          const x = Math.min(r, 1 - r), E = Math.ceil(x * 20) / 20, y = Math.max(1, Math.floor(u * (1 - E * 0.85))), C = Math.max(1, Math.floor(m * (1 - E * 0.85))), N = (Math.floor(w * y) + 0.5) / y, F = (Math.floor(b * C) + 0.5) / C, O = rt(t, N, F), B = rt(e, N, F);
          M = O[0] + (B[0] - O[0]) * r, v = O[1] + (B[1] - O[1]) * r, P = O[2] + (B[2] - O[2]) * r, $ = O[3] + (B[3] - O[3]) * r;
          break;
        }
        case "radial": {
          const E = (Math.atan2(b - 0.5, w - 0.5) + Math.PI) / (2 * Math.PI), y = 1 - _t(r - c * 0.2, r + c * 0.2, E);
          M = k + (A - k) * y, v = T + (S - T) * y, P = D + (R - D) * y, $ = I + (L - I) * y;
          break;
        }
        case "crosszoom": {
          const x = _t(0.15, 0.85, r), E = Math.sin(r * Math.PI) * l, y = 0.5 + (w - 0.5) / (1 + E * 1.4), C = 0.5 + (b - 0.5) / (1 + E * 1.4), N = 0.5 + (w - 0.5) * (1 + (1 - r) * l * 0.6), F = 0.5 + (b - 0.5) * (1 + (1 - r) * l * 0.6), O = rt(t, y, C), B = rt(e, N, F);
          M = O[0] + (B[0] - O[0]) * x, v = O[1] + (B[1] - O[1]) * x, P = O[2] + (B[2] - O[2]) * x, $ = O[3] + (B[3] - O[3]) * x;
          break;
        }
      }
      s[g] = It(M), s[g + 1] = It(v), s[g + 2] = It(P), s[g + 3] = It($);
    }
  }
  return { width: a, height: i, data: s };
}
class tt extends Error {
  code;
  nodeIds;
  constructor(e, n, a = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = a;
  }
}
function xi(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function Fl(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: a, tint: i } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(a) || a < 0 || a > 128 || !xi(i))
        throw new tt(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: a, spillSuppression: i } = t.params;
      if (!xi(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(a) || a < 0 || a > 1 || !Number.isFinite(i) || i < 0 || i > 1)
        throw new tt(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new tt(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_transition": {
      const { presetId: e, progress: n, smoothness: a, strength: i } = t.params;
      if (!qo.includes(e) || !Number.isFinite(n) || n < 0 || n > 1 || a !== void 0 && (!Number.isFinite(a) || a < 0 || a > 1) || i !== void 0 && (!Number.isFinite(i) || i < 0 || i > 1))
        throw new tt(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_transition) has invalid transition parameters`,
          [t.id]
        );
      break;
    }
  }
}
function Ul(t) {
  const e = t.nodes.map((n) => n.kind === "vfx_glow" || n.kind === "vfx_chroma_key" || n.kind === "vfx_gaussian_blur" || n.kind === "vfx_transition" ? {
    id: n.id,
    kind: "blur",
    label: n.label,
    position: n.position,
    enabled: n.enabled,
    params: { radius: 0, direction: "both" }
  } : n);
  return {
    id: t.id,
    name: t.name,
    nodes: e,
    edges: [...t.edges]
  };
}
function Bl(t) {
  const e = t.toLowerCase();
  return e === "overlay" || e === "b" || e === "in2" || e === "secondary" || e === "foreground";
}
function _o(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const h of t.nodes) {
    if (e.has(h.id))
      throw new tt(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${h.id}"`,
        [h.id]
      );
    (h.kind === "vfx_glow" || h.kind === "vfx_chroma_key" || h.kind === "vfx_gaussian_blur" || h.kind === "vfx_transition") && Fl(h), e.set(h.id, h), h.kind === "output" && n.push(h);
  }
  if (n.length === 0)
    throw new tt(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  for (const h of t.nodes)
    i.set(h.id, []);
  for (const h of t.edges) {
    if (a.has(h.id))
      throw new tt(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${h.id}"`
      );
    if (a.add(h.id), !e.has(h.fromNodeId))
      throw new tt(
        "MISSING_NODE_REFERENCE",
        `Edge "${h.id}" references missing source node "${h.fromNodeId}"`,
        [h.fromNodeId]
      );
    if (!e.has(h.toNodeId))
      throw new tt(
        "MISSING_NODE_REFERENCE",
        `Edge "${h.id}" references missing target node "${h.toNodeId}"`,
        [h.toNodeId]
      );
    if (h.fromNodeId === h.toNodeId)
      throw new tt(
        "SELF_LOOP",
        `Edge "${h.id}" forms a self-loop on node "${h.fromNodeId}"`,
        [h.fromNodeId]
      );
    const p = i.get(h.toNodeId);
    p && p.push(h);
  }
  const o = Ko(Ul(t));
  if (o.hasCycle)
    throw new tt(
      "CYCLE_DETECTED",
      `NodeGraph "${t.id}" contains a cycle involving nodes: ${o.cycleNodeIds.join(", ")}`,
      o.cycleNodeIds
    );
  const r = [], c = n.find((h) => h.enabled) ?? n[0];
  c.enabled || r.push(
    `Output node "${c.id}" is disabled; output pass will act as passthrough.`
  );
  const l = /* @__PURE__ */ new Set(), u = [c.id];
  for (l.add(c.id); u.length > 0; ) {
    const h = u.shift();
    if (h === void 0) break;
    const p = i.get(h) ?? [];
    for (const b of p)
      l.has(b.fromNodeId) || (l.add(b.fromNodeId), u.push(b.fromNodeId));
  }
  const m = {}, d = [], f = [];
  return o.topologicalOrder.forEach((h, p) => {
    m[h] = p;
    const b = e.get(h);
    if (!b) return;
    const _ = i.get(h) ?? [];
    let w = null, g = null;
    const k = [];
    for (const D of _)
      k.push(D.fromNodeId), Bl(D.toPort) ? g === null && (g = D.fromNodeId) : w === null ? w = D.fromNodeId : g === null && (g = D.fromNodeId);
    const T = l.has(h);
    T ? f.push(h) : r.push(
      `Node "${b.id}" (${b.label}) is not connected to output "${c.id}" and will be skipped.`
    ), d.push({
      index: p,
      node: b,
      shaderKey: b.kind,
      primaryInputNodeId: w,
      secondaryInputNodeId: g,
      inputNodeIds: k,
      reachable: T,
      willExecute: T && b.enabled
    });
  }), {
    graphId: t.id,
    graphName: t.name,
    topologicalOrder: o.topologicalOrder,
    topologicalIndexById: m,
    outputNodeId: c.id,
    reachableNodeIds: f,
    steps: d,
    warnings: r
  };
}
const Wa = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function pt(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Re(t) {
  const e = Math.round(pt(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function Sa(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (let i = 0; i < a.length; i += 4)
    a[i] = n[0], a[i + 1] = n[1], a[i + 2] = n[2], a[i + 3] = n[3];
  return { width: t, height: e, data: a };
}
function Tt(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function Yd(t, e) {
  const n = Sa(t, e, [15, 17, 22, 255]);
  for (let a = 0; a < e; a++)
    for (let i = 0; i < t; i++) {
      const o = 22 * (1 - a / e) + 9 * i / t, r = (a * t + i) * 4;
      n.data[r] = 15 + o, n.data[r + 1] = 17 + o, n.data[r + 2] = 22 + o;
    }
  return n;
}
function zl(t, e, n, a) {
  const i = Math.pow(2, a.exposure);
  let o = t * i, r = e * i, s = n * i;
  const c = a.temperature / 100, l = a.tint / 100;
  o *= 1 + c * 0.25 + l * 0.08, r *= 1 - l * 0.22, s *= 1 - c * 0.25 + l * 0.08, o = Math.max(0, o * a.gain[0] + a.lift[0]), r = Math.max(0, r * a.gain[1] + a.lift[1]), s = Math.max(0, s * a.gain[2] + a.lift[2]);
  const u = 1 / Math.max(0.05, a.gamma[0]), m = 1 / Math.max(0.05, a.gamma[1]), d = 1 / Math.max(0.05, a.gamma[2]);
  if (o = Math.pow(o, u), r = Math.pow(r, m), s = Math.pow(s, d), a.shadows !== 0 || a.highlights !== 0) {
    const h = pt(0.2126 * o + 0.7152 * r + 0.0722 * s), p = (1 - h) * (1 - h), b = h * h, _ = a.shadows * 0.35 * p + a.highlights * 0.35 * b;
    o += _, r += _, s += _;
  }
  o = (o - 0.5) * a.contrast + 0.5, r = (r - 0.5) * a.contrast + 0.5, s = (s - 0.5) * a.contrast + 0.5;
  const f = 0.2126 * o + 0.7152 * r + 0.0722 * s;
  return o = f + (o - f) * a.saturation, r = f + (r - f) * a.saturation, s = f + (s - f) * a.saturation, [pt(o), pt(r), pt(s)];
}
function Vl(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let a = 0; a < t.data.length; a += 4) {
    const i = (t.data[a] ?? 0) / 255, o = (t.data[a + 1] ?? 0) / 255, r = (t.data[a + 2] ?? 0) / 255, [s, c, l] = zl(i, o, r, e);
    n[a] = Re(s), n[a + 1] = Re(c), n[a + 2] = Re(l), n[a + 3] = t.data[a + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function jl(t, e, n) {
  const a = pt(n);
  if (a <= 0)
    return Tt(t);
  const i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, [l, u, m] = Nl(e, r, s, c);
    i[o] = Re(r + (l - r) * a), i[o + 1] = Re(s + (u - s) * a), i[o + 2] = Re(c + (m - c) * a), i[o + 3] = t.data[o + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: i };
}
function Hl(t, e) {
  const { width: n, height: a } = t, i = new Uint8ClampedArray(t.data.length), o = n * 0.5, r = a * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), l = Math.sin(s), u = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, m = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, d = pt(e.opacity);
  for (let f = 0; f < a; f++)
    for (let h = 0; h < n; h++) {
      const p = h - o - e.translateX, b = f - r - e.translateY, _ = p * c - b * l, w = p * l + b * c, g = _ * u + o, k = w * m + r, T = (f * n + h) * 4;
      if (g < 0 || k < 0 || g >= n || k >= a || u === 0 || m === 0) {
        i[T] = 0, i[T + 1] = 0, i[T + 2] = 0, i[T + 3] = 0;
        continue;
      }
      const D = Math.floor(g), I = Math.floor(k), A = Math.min(n - 1, D + 1), S = Math.min(a - 1, I + 1), R = g - D, L = k - I, M = (I * n + D) * 4, v = (I * n + A) * 4, P = (S * n + D) * 4, $ = (S * n + A) * 4;
      for (let x = 0; x < 4; x++) {
        const E = t.data[M + x] ?? 0, y = t.data[v + x] ?? 0, C = t.data[P + x] ?? 0, N = t.data[$ + x] ?? 0, F = E + (y - E) * R, O = C + (N - C) * R, B = F + (O - F) * L;
        i[T + x] = Math.round(x === 3 ? B * d : B);
      }
    }
  return { width: n, height: a, data: i };
}
function sa(t, e, n) {
  switch (n) {
    case "normal":
      return e;
    case "multiply":
      return t * e;
    case "screen":
      return 1 - (1 - t) * (1 - e);
    case "overlay":
      return t < 0.5 ? 2 * t * e : 1 - 2 * (1 - t) * (1 - e);
    case "add":
      return Math.min(1, t + e);
  }
}
function Gl(t, e, n, a) {
  const { width: i, height: o } = t, r = new Uint8ClampedArray(t.data.length), s = pt(a);
  for (let c = 0; c < o; c++) {
    const l = Math.min(e.height - 1, Math.floor(c / Math.max(1, o) * e.height));
    for (let u = 0; u < i; u++) {
      const m = Math.min(e.width - 1, Math.floor(u / Math.max(1, i) * e.width)), d = (c * i + u) * 4, f = (l * e.width + m) * 4, h = (t.data[d] ?? 0) / 255, p = (t.data[d + 1] ?? 0) / 255, b = (t.data[d + 2] ?? 0) / 255, _ = (t.data[d + 3] ?? 255) / 255, w = (e.data[f] ?? 0) / 255, g = (e.data[f + 1] ?? 0) / 255, k = (e.data[f + 2] ?? 0) / 255, T = (e.data[f + 3] ?? 255) / 255 * s, D = sa(h, w, n), I = sa(p, g, n), A = sa(b, k, n);
      r[d] = Re(h + (D - h) * T), r[d + 1] = Re(p + (I - p) * T), r[d + 2] = Re(b + (A - b) * T), r[d + 3] = Re(Math.min(1, _ + T * (1 - _)));
    }
  }
  return { width: i, height: o, data: r };
}
function Wl(t, e) {
  const n = Math.min(32, Math.max(1, Math.round(t))), a = Math.max(0.5, e), i = new Float32Array(n * 2 + 1);
  let o = 0;
  for (let r = -n; r <= n; r++) {
    const s = Math.exp(-(r * r) / (2 * a * a));
    i[r + n] = s, o += s;
  }
  for (let r = 0; r < i.length; r++)
    i[r] = (i[r] ?? 0) / o;
  return i;
}
function wn(t, e, n) {
  const { width: a, height: i } = t, o = new Uint8ClampedArray(t.data.length), r = e.length - 1 >> 1;
  for (let s = 0; s < i; s++)
    for (let c = 0; c < a; c++) {
      let l = 0, u = 0, m = 0, d = 0;
      for (let h = -r; h <= r; h++) {
        const p = e[h + r] ?? 0, b = n ? Math.min(a - 1, Math.max(0, c + h)) : c, w = ((n ? s : Math.min(i - 1, Math.max(0, s + h))) * a + b) * 4;
        l += (t.data[w] ?? 0) * p, u += (t.data[w + 1] ?? 0) * p, m += (t.data[w + 2] ?? 0) * p, d += (t.data[w + 3] ?? 0) * p;
      }
      const f = (s * a + c) * 4;
      o[f] = Math.round(l), o[f + 1] = Math.round(u), o[f + 2] = Math.round(m), o[f + 3] = Math.round(d);
    }
  return { width: a, height: i, data: o };
}
function wa(t, e) {
  if (e.radius <= 0)
    return Tt(t);
  const n = Wl(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return wn(t, n, !0);
  if (e.direction === "vertical")
    return wn(t, n, !1);
  const a = wn(t, n, !0);
  return wn(a, n, !1);
}
function Xl(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return Tt(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, l = 0.2126 * r + 0.7152 * s + 0.0722 * c;
    if (l > e.threshold) {
      const u = (l - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[o] = Re(r * u * e.tint[0]), n[o + 1] = Re(s * u * e.tint[1]), n[o + 2] = Re(c * u * e.tint[2]), n[o + 3] = 255;
    } else
      n[o] = 0, n[o + 1] = 0, n[o + 2] = 0, n[o + 3] = 255;
  }
  const a = wa(
    { width: t.width, height: t.height, data: n },
    {
      radius: e.radius,
      sigma: Math.max(0.75, e.radius * 0.5),
      direction: "both"
    }
  ), i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4)
    i[o] = Math.min(255, Math.round((t.data[o] ?? 0) + (a.data[o] ?? 0) * e.intensity)), i[o + 1] = Math.min(
      255,
      Math.round((t.data[o + 1] ?? 0) + (a.data[o + 1] ?? 0) * e.intensity)
    ), i[o + 2] = Math.min(
      255,
      Math.round((t.data[o + 2] ?? 0) + (a.data[o + 2] ?? 0) * e.intensity)
    ), i[o + 3] = t.data[o + 3] ?? 255;
  return { width: t.width, height: t.height, data: i };
}
function ki(t, e, n) {
  const a = -0.168736 * t - 0.331264 * e + 0.5 * n, i = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [a, i];
}
function Kl(t, e, n) {
  const a = Math.max(1e-5, e - t), i = pt((n - t) / a);
  return i * i * (3 - 2 * i);
}
function ql(t, e) {
  const [n, a] = ki(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    let r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255;
    const l = (t.data[o + 3] ?? 255) / 255, [u, m] = ki(r, s, c), d = Math.hypot(u - n, m - a), f = Kl(
      e.similarity,
      e.similarity + Math.max(1e-3, e.smoothness),
      d
    );
    if (e.spillSuppression > 0) {
      const h = (1 - f) * e.spillSuppression;
      if (e.keyColor[1] >= e.keyColor[2]) {
        const p = (r + c) * 0.5;
        s > p && (s = s - (s - p) * h);
      } else {
        const p = (r + s) * 0.5;
        c > p && (c = c - (c - p) * h);
      }
    }
    i[o] = Re(r), i[o + 1] = Re(s), i[o + 2] = Re(c), i[o + 3] = Re(l * f);
  }
  return { width: t.width, height: t.height, data: i };
}
function Ta(t, e = Wa) {
  const n = Date.now(), a = _o(t.graph), i = /* @__PURE__ */ new Map();
  for (const l of t.luts ?? [])
    i.set(l.id, l);
  const o = /* @__PURE__ */ new Map(), r = [], s = [];
  for (const l of a.steps) {
    if (!l.reachable) {
      s.push(l.node.id);
      continue;
    }
    const u = l.primaryInputNodeId !== null ? o.get(l.primaryInputNodeId) ?? t.sourceFrame : t.sourceFrame;
    if (!l.willExecute) {
      o.set(l.node.id, Tt(u)), s.push(l.node.id);
      continue;
    }
    r.push(l.node.id);
    const { node: m } = l;
    switch (m.kind) {
      case "input": {
        const d = t.secondarySources?.[m.params.sourceSlot] ?? t.sourceFrame;
        o.set(l.node.id, Tt(d));
        break;
      }
      case "color_grade": {
        o.set(l.node.id, Vl(u, m.params));
        break;
      }
      case "lut_3d": {
        const d = m.params.lutId !== null ? i.get(m.params.lutId) : void 0;
        d ? o.set(
          l.node.id,
          jl(u, d, m.params.intensity)
        ) : o.set(l.node.id, Tt(u));
        break;
      }
      case "transform": {
        o.set(l.node.id, Hl(u, m.params));
        break;
      }
      case "blend": {
        const d = l.secondaryInputNodeId !== null ? o.get(l.secondaryInputNodeId) ?? u : u;
        o.set(
          l.node.id,
          Gl(u, d, m.params.mode, m.params.opacity)
        );
        break;
      }
      case "blur": {
        o.set(
          l.node.id,
          wa(u, {
            radius: m.params.radius,
            sigma: Math.max(0.5, m.params.radius * 0.5),
            direction: m.params.direction
          })
        );
        break;
      }
      case "vfx_gaussian_blur": {
        o.set(l.node.id, wa(u, m.params));
        break;
      }
      case "vfx_glow": {
        o.set(l.node.id, Xl(u, m.params));
        break;
      }
      case "vfx_chroma_key": {
        o.set(l.node.id, ql(u, m.params));
        break;
      }
      case "vfx_transition": {
        const d = l.secondaryInputNodeId !== null ? o.get(l.secondaryInputNodeId) ?? t.secondarySources?.secondary ?? Sa(u.width, u.height, [0, 0, 0, 255]) : t.secondarySources?.secondary ?? Sa(u.width, u.height, [0, 0, 0, 255]);
        o.set(
          l.node.id,
          Ll(u, d, m.params)
        );
        break;
      }
      case "output": {
        o.set(l.node.id, Tt(u));
        break;
      }
    }
  }
  return {
    frame: o.get(a.outputNodeId) ?? Tt(t.sourceFrame),
    plan: a,
    executedPassIds: r,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class Yl {
  canvas = null;
  capability;
  constructor(e = Wa) {
    this.capability = e;
  }
  attachCanvas(e) {
    this.canvas = e;
  }
  setCapability(e) {
    this.capability = e;
  }
  getCapability() {
    return this.capability;
  }
  renderFrame(e) {
    const n = Ta(e, this.capability);
    return this.blitToCanvas(n.frame), n;
  }
  blitToCanvas(e) {
    if (!this.canvas) return !1;
    const n = this.canvas.getContext("2d");
    if (!n) return !1;
    this.canvas.width !== e.width && (this.canvas.width = e.width), this.canvas.height !== e.height && (this.canvas.height = e.height);
    const a = n.createImageData(e.width, e.height);
    return a.data.set(e.data), n.putImageData(a, 0, 0), !0;
  }
  dispose() {
    this.canvas = null;
  }
}
const Jt = (
  /* wgsl */
  `
struct VertexOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  var pos = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -3.0),
    vec2<f32>(3.0, 1.0),
    vec2<f32>(-1.0, 1.0)
  );
  var uv = array<vec2<f32>, 3>(
    vec2<f32>(0.0, 2.0),
    vec2<f32>(2.0, 0.0),
    vec2<f32>(0.0, 0.0)
  );

  var out: VertexOutput;
  out.position = vec4<f32>(pos[vertexIndex], 0.0, 1.0);
  out.uv = uv[vertexIndex];
  return out;
}
`
), Zl = (
  /* wgsl */
  `
${Jt}

struct ColorGradeUniforms {
  lift: vec4<f32>,       // xyz = lift RGB, w = exposure
  gamma: vec4<f32>,      // xyz = gamma RGB, w = contrast
  gain: vec4<f32>,       // xyz = gain RGB, w = saturation
  balance: vec4<f32>,    // x = temperature, y = tint, z = highlights, w = shadows
};

@group(0) @binding(0) var srcSampler: sampler;
@group(0) @binding(1) var srcTex: texture_2d<f32>;
@group(0) @binding(2) var<uniform> u: ColorGradeUniforms;

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
  let src = textureSample(srcTex, srcSampler, in.uv);
  var rgb = src.rgb * pow(2.0, u.lift.w);

  let temp = u.balance.x / 100.0;
  let tint = u.balance.y / 100.0;
  rgb.r = rgb.r * (1.0 + temp * 0.25 + tint * 0.08);
  rgb.g = rgb.g * (1.0 - tint * 0.22);
  rgb.b = rgb.b * (1.0 - temp * 0.25 + tint * 0.08);

  rgb = max(vec3<f32>(0.0), rgb * u.gain.xyz + u.lift.xyz);
  let invGamma = vec3<f32>(1.0) / max(vec3<f32>(0.05), u.gamma.xyz);
  rgb = pow(rgb, invGamma);

  let lumaTone = clamp(dot(rgb, vec3<f32>(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
  let shadowMask = (1.0 - lumaTone) * (1.0 - lumaTone);
  let highlightMask = lumaTone * lumaTone;
  let toneDelta = u.balance.w * 0.35 * shadowMask + u.balance.z * 0.35 * highlightMask;
  rgb = rgb + vec3<f32>(toneDelta);

  rgb = (rgb - vec3<f32>(0.5)) * u.gamma.w + vec3<f32>(0.5);

  let lumaOut = dot(rgb, vec3<f32>(0.2126, 0.7152, 0.0722));
  rgb = vec3<f32>(lumaOut) + (rgb - vec3<f32>(lumaOut)) * u.gain.w;

  return vec4<f32>(clamp(rgb, vec3<f32>(0.0), vec3<f32>(1.0)), src.a);
}
`
), Jl = (
  /* wgsl */
  `
${Jt}

struct Lut3DUniforms {
  domainMin: vec4<f32>,  // xyz = domainMin, w = lutSize
  domainMax: vec4<f32>,  // xyz = domainMax, w = intensity
};

@group(0) @binding(0) var srcSampler: sampler;
@group(0) @binding(1) var srcTex: texture_2d<f32>;
@group(0) @binding(2) var lutSampler: sampler;
@group(0) @binding(3) var lutTex: texture_3d<f32>;
@group(0) @binding(4) var<uniform> u: Lut3DUniforms;

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
  let src = textureSample(srcTex, srcSampler, in.uv);
  let span = max(vec3<f32>(1e-5), u.domainMax.xyz - u.domainMin.xyz);
  let normalized = clamp((src.rgb - u.domainMin.xyz) / span, vec3<f32>(0.0), vec3<f32>(1.0));
  let lutSize = max(2.0, u.domainMin.w);
  let uvw = (normalized * (lutSize - 1.0) + vec3<f32>(0.5)) / lutSize;
  let graded = textureSample(lutTex, lutSampler, uvw).rgb;
  let outRgb = mix(src.rgb, graded, clamp(u.domainMax.w, 0.0, 1.0));
  return vec4<f32>(clamp(outRgb, vec3<f32>(0.0), vec3<f32>(1.0)), src.a);
}
`
), Ql = (
  /* wgsl */
  `
${Jt}

struct TransformBlendUniforms {
  translateScale: vec4<f32>, // xy = translateNorm, zw = scaleXY
  rotOpacityMode: vec4<f32>, // x = rotRad, y = opacity, z = blendMode, w = aspect
};

@group(0) @binding(0) var srcSampler: sampler;
@group(0) @binding(1) var baseTex: texture_2d<f32>;
@group(0) @binding(2) var overlayTex: texture_2d<f32>;
@group(0) @binding(3) var<uniform> u: TransformBlendUniforms;

fn blendRgb(base: vec3<f32>, over: vec3<f32>, mode: i32) -> vec3<f32> {
  if (mode == 1) {
    return base * over;
  }
  if (mode == 2) {
    return vec3<f32>(1.0) - (vec3<f32>(1.0) - base) * (vec3<f32>(1.0) - over);
  }
  if (mode == 3) {
    let low = 2.0 * base * over;
    let high = vec3<f32>(1.0) - 2.0 * (vec3<f32>(1.0) - base) * (vec3<f32>(1.0) - over);
    return select(high, low, base < vec3<f32>(0.5));
  }
  if (mode == 4) {
    return min(vec3<f32>(1.0), base + over);
  }
  return over;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
  let base = textureSample(baseTex, srcSampler, in.uv);
  let centered = in.uv - vec2<f32>(0.5) - u.translateScale.xy;
  let c = cos(-u.rotOpacityMode.x);
  let s = sin(-u.rotOpacityMode.x);
  let rotated = vec2<f32>(centered.x * c - centered.y * s, centered.x * s + centered.y * c);
  let scale = max(vec2<f32>(1e-5), abs(u.translateScale.zw));
  let sampleUv = rotated / scale + vec2<f32>(0.5);

  let inBounds = sampleUv.x >= 0.0 && sampleUv.x <= 1.0 && sampleUv.y >= 0.0 && sampleUv.y <= 1.0;
  let over = select(vec4<f32>(0.0), textureSample(overlayTex, srcSampler, sampleUv), inBounds);
  let alpha = over.a * clamp(u.rotOpacityMode.y, 0.0, 1.0);
  let mode = i32(round(u.rotOpacityMode.z));
  if (mode < 0) {
    return vec4<f32>(clamp(over.rgb, vec3<f32>(0.0), vec3<f32>(1.0)), alpha);
  }
  let mixed = mix(base.rgb, blendRgb(base.rgb, over.rgb, mode), alpha);
  let outA = min(1.0, base.a + alpha * (1.0 - base.a));
  return vec4<f32>(clamp(mixed, vec3<f32>(0.0), vec3<f32>(1.0)), outA);
}
`
), ed = (
  /* wgsl */
  `
${Jt}

struct BlurUniforms {
  texelDirection: vec4<f32>, // xy = texelStep * dir, z = radius, w = sigma
};

@group(0) @binding(0) var srcSampler: sampler;
@group(0) @binding(1) var srcTex: texture_2d<f32>;
@group(0) @binding(2) var<uniform> u: BlurUniforms;

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
  let radius = i32(clamp(round(u.texelDirection.z), 0.0, 16.0));
  if (radius <= 0) {
    return textureSample(srcTex, srcSampler, in.uv);
  }
  let sigma = max(0.5, u.texelDirection.w);
  let twoSigmaSq = 2.0 * sigma * sigma;
  var accum = vec4<f32>(0.0);
  var weightSum = 0.0;

  for (var i: i32 = -16; i <= 16; i = i + 1) {
    if (i < -radius || i > radius) {
      continue;
    }
    let fi = f32(i);
    let w = exp(-(fi * fi) / twoSigmaSq);
    let offset = u.texelDirection.xy * fi;
    accum = accum + textureSample(srcTex, srcSampler, clamp(in.uv + offset, vec2<f32>(0.0), vec2<f32>(1.0))) * w;
    weightSum = weightSum + w;
  }

  return accum / max(1e-5, weightSum);
}
`
), td = (
  /* wgsl */
  `
${Jt}

struct GlowUniforms {
  params: vec4<f32>,    // x = threshold, y = intensity, z = radius, w = texelScale
  tintTexel: vec4<f32>, // xyz = tint RGB, w = aspect
};

@group(0) @binding(0) var srcSampler: sampler;
@group(0) @binding(1) var srcTex: texture_2d<f32>;
@group(0) @binding(2) var<uniform> u: GlowUniforms;

fn extractBright(rgb: vec3<f32>, threshold: f32) -> vec3<f32> {
  let luma = dot(rgb, vec3<f32>(0.2126, 0.7152, 0.0722));
  let excess = max(0.0, luma - threshold) / max(0.001, 1.0 - threshold);
  return rgb * excess;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
  let src = textureSample(srcTex, srcSampler, in.uv);
  let stepUv = u.params.z * u.params.w;
  var bloom = extractBright(src.rgb, u.params.x) * 0.25;

  var dirs = array<vec2<f32>, 8>(
    vec2<f32>(1.0, 0.0), vec2<f32>(-1.0, 0.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(0.0, -1.0),
    vec2<f32>(0.707, 0.707), vec2<f32>(-0.707, 0.707),
    vec2<f32>(0.707, -0.707), vec2<f32>(-0.707, -0.707)
  );

  for (var i: i32 = 0; i < 8; i = i + 1) {
    let sampleUv = clamp(in.uv + dirs[i] * stepUv, vec2<f32>(0.0), vec2<f32>(1.0));
    let s = textureSample(srcTex, srcSampler, sampleUv).rgb;
    bloom = bloom + extractBright(s, u.params.x) * 0.09375;
  }

  let outRgb = clamp(src.rgb + bloom * u.tintTexel.xyz * u.params.y, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(outRgb, src.a);
}
`
), nd = (
  /* wgsl */
  `
${Jt}

struct ChromaKeyUniforms {
  keyColorSim: vec4<f32>, // xyz = keyColor RGB, w = similarity
  smoothSpill: vec4<f32>, // x = smoothness, y = spillSuppression, zw = reserved
};

@group(0) @binding(0) var srcSampler: sampler;
@group(0) @binding(1) var srcTex: texture_2d<f32>;
@group(0) @binding(2) var<uniform> u: ChromaKeyUniforms;

fn toCbCr(rgb: vec3<f32>) -> vec2<f32> {
  let cb = -0.168736 * rgb.r - 0.331264 * rgb.g + 0.5 * rgb.b;
  let cr = 0.5 * rgb.r - 0.418688 * rgb.g - 0.081312 * rgb.b;
  return vec2<f32>(cb, cr);
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
  let src = textureSample(srcTex, srcSampler, in.uv);
  let dist = distance(toCbCr(src.rgb), toCbCr(u.keyColorSim.xyz));
  let alphaMask = smoothstep(
    u.keyColorSim.w,
    u.keyColorSim.w + max(0.001, u.smoothSpill.x),
    dist
  );

  var rgb = src.rgb;
  let spillWeight = (1.0 - alphaMask) * clamp(u.smoothSpill.y, 0.0, 1.0);
  if (u.keyColorSim.y >= u.keyColorSim.z) {
    let avgRB = (rgb.r + rgb.b) * 0.5;
    rgb.g = rgb.g - max(0.0, rgb.g - avgRB) * spillWeight;
  } else {
    let avgRG = (rgb.r + rgb.g) * 0.5;
    rgb.b = rgb.b - max(0.0, rgb.b - avgRG) * spillWeight;
  }

  return vec4<f32>(clamp(rgb, vec3<f32>(0.0), vec3<f32>(1.0)), src.a * alphaMask);
}
`
);
function ad(t) {
  return new Float32Array([
    t.lift[0],
    t.lift[1],
    t.lift[2],
    t.exposure,
    t.gamma[0],
    t.gamma[1],
    t.gamma[2],
    t.contrast,
    t.gain[0],
    t.gain[1],
    t.gain[2],
    t.saturation,
    t.temperature,
    t.tint,
    t.highlights,
    t.shadows
  ]);
}
function id(t, e) {
  return new Float32Array([
    t.domainMin[0],
    t.domainMin[1],
    t.domainMin[2],
    t.size,
    t.domainMax[0],
    t.domainMax[1],
    t.domainMax[2],
    e
  ]);
}
function So() {
  return globalThis.navigator ?? null;
}
function od(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((i) => i?.trim()).filter((i) => !!i), a = [...new Set(n)];
  return a.length > 0 ? e ? `${a.join(" · ")} (Fallback Adapter)` : a.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function rd(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : So();
  if (!e || !e.gpu || typeof e.gpu.requestAdapter != "function")
    return {
      supported: !1,
      backend: "canvas2d-fallback",
      adapterLabel: "Canvas2D Software Fallback",
      notice: "WebGPU unavailable (navigator.gpu not exposed in this runtime) — using Canvas2D fallback."
    };
  try {
    const n = await e.gpu.requestAdapter({
      powerPreference: t.powerPreference ?? "high-performance"
    });
    if (!n)
      return {
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: "WebGPU adapter request returned null (no compatible GPU adapter) — using Canvas2D fallback."
      };
    let a = n.info;
    if (!a && typeof n.requestAdapterInfo == "function")
      try {
        a = await n.requestAdapterInfo();
      } catch {
        a = void 0;
      }
    const i = od(a, n.isFallbackAdapter);
    return {
      supported: !0,
      backend: "webgpu",
      adapterLabel: i,
      notice: `WebGPU hardware compositor active (${i}).`
    };
  } catch (n) {
    return {
      supported: !1,
      backend: "canvas2d-fallback",
      adapterLabel: "Canvas2D Software Fallback",
      notice: `WebGPU adapter probe failed (${n instanceof Error ? n.message : String(n)}) — using Canvas2D fallback.`
    };
  }
}
function $t(t, e, n, a) {
  const i = t.createShaderModule({ label: `${e}-wgsl`, code: n });
  return t.createRenderPipeline({
    label: `${e}-pipeline`,
    layout: "auto",
    vertex: { module: i, entryPoint: "vs_main" },
    fragment: {
      module: i,
      entryPoint: "fs_main",
      targets: [{ format: a }]
    },
    primitive: { topology: "triangle-list" }
  });
}
function sd(t) {
  switch (t) {
    case "normal":
      return 0;
    case "multiply":
      return 1;
    case "screen":
      return 2;
    case "overlay":
      return 3;
    case "add":
      return 4;
  }
}
class Zd {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new Yl(Wa);
  attachedCanvas = null;
  initEpoch = 0;
  disposed = !1;
  initializing = !1;
  pendingFrame = null;
  getCapability() {
    return this.capability;
  }
  /**
   * Attaches a fresh canvas surface to the Canvas2D fallback renderer after a runtime
   * WebGPU fallback (needed in real browsers where a WebGPU-claimed `<canvas>` cannot
   * subsequently acquire a `"2d"` context on the same DOM element).
   */
  attachFallbackCanvas(e) {
    this.attachedCanvas = e, !this.gpuResources && !this.initializing && this.capability.backend === "canvas2d-fallback" && this.fallbackRenderer.attachCanvas(e);
  }
  releaseGpuResources() {
    if (this.gpuResources) {
      for (const e of this.gpuResources.lutTextureCache.values())
        e.destroy();
      this.gpuResources.lutTextureCache.clear(), this.gpuResources.device.destroy?.(), this.gpuResources = null;
    }
  }
  async initialize(e, n = {}) {
    const a = ++this.initEpoch;
    this.disposed = !1, this.initializing = !0, this.attachedCanvas = e ?? null, this.pendingFrame = null, this.releaseGpuResources(), this.fallbackRenderer.attachCanvas(null), this.capability = {
      supported: !1,
      backend: "uninitialized",
      adapterLabel: "Probing WebGPU Hardware…",
      notice: "Probing WebGPU adapter before selecting compositor backend."
    };
    const i = () => this.disposed || this.initEpoch !== a, o = (l) => {
      this.capability = l, this.initializing = !1, this.fallbackRenderer.setCapability(l), this.fallbackRenderer.attachCanvas(e ?? null);
      const u = this.pendingFrame;
      return this.pendingFrame = null, u && this.fallbackRenderer.renderFrame(u), this.capability;
    }, r = await rd(n);
    if (i())
      return this.capability;
    if (!r.supported)
      return o(r);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : So();
    if (!e || !s?.gpu)
      return o({
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: "WebGPU adapter detected, but no WebGPU-capable canvas surface was supplied — using Canvas2D fallback."
      });
    let c = null;
    try {
      const l = await s.gpu.requestAdapter({
        powerPreference: n.powerPreference ?? "high-performance"
      });
      if (i())
        return this.capability;
      if (!l)
        throw new Error("GPUAdapter unavailable during initialization");
      const u = await l.requestDevice({ label: "ovs-webgpu-compositor" });
      if (i())
        return u.destroy?.(), this.capability;
      c = u;
      const m = e.getContext("webgpu");
      if (!m)
        throw new Error('canvas.getContext("webgpu") returned null');
      const d = s.gpu.getPreferredCanvasFormat?.() ?? "bgra8unorm";
      m.configure({
        device: u,
        format: d,
        alphaMode: "opaque"
      });
      const f = $t(
        u,
        "ovs-color-grade",
        Zl,
        d
      ), h = $t(u, "ovs-lut-3d", Jl, d), p = $t(
        u,
        "ovs-transform-blend",
        Ql,
        d
      ), b = $t(u, "ovs-blur", ed, d), _ = $t(u, "ovs-vfx-glow", td, d), w = $t(
        u,
        "ovs-vfx-chroma-key",
        nd,
        d
      ), g = $t(
        u,
        "ovs-vfx-transition",
        ko,
        d
      ), k = u.createSampler({
        label: "ovs-linear-clamp-sampler",
        addressModeU: "clamp-to-edge",
        addressModeV: "clamp-to-edge",
        addressModeW: "clamp-to-edge",
        magFilter: "linear",
        minFilter: "linear"
      });
      this.gpuResources = {
        adapter: l,
        device: u,
        context: m,
        format: d,
        linearSampler: k,
        colorGradePipeline: f,
        lut3dPipeline: h,
        transformBlendPipeline: p,
        blurPipeline: b,
        vfxGlowPipeline: _,
        vfxChromaKeyPipeline: w,
        vfxTransitionPipeline: g,
        lutTextureCache: /* @__PURE__ */ new Map()
      }, this.capability = r, this.initializing = !1;
      const T = this.pendingFrame;
      return this.pendingFrame = null, T && this.renderFrame(T), this.capability;
    } catch (l) {
      if (c && (c.destroy?.(), c = null), i())
        return this.capability;
      const u = l instanceof Error ? l.message : String(l);
      return o({
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: `WebGPU device/context initialization failed (${u}) — using Canvas2D fallback.`
      });
    }
  }
  getOrUploadLutTexture(e, n) {
    const a = `${n.id}:${n.size}:${n.data.length}`, i = e.lutTextureCache.get(a);
    if (i) return i;
    const o = e.device.createTexture({
      label: `ovs-lut-3d-${n.id}`,
      dimension: "3d",
      size: {
        width: n.size,
        height: n.size,
        depthOrArrayLayers: n.size
      },
      format: "rgba8unorm",
      usage: Ht.TEXTURE_BINDING | Ht.COPY_DST
    }), r = $l(n);
    return e.device.queue.writeTexture(
      { texture: o },
      r,
      {
        bytesPerRow: n.size * 4,
        rowsPerImage: n.size
      },
      {
        width: n.size,
        height: n.size,
        depthOrArrayLayers: n.size
      }
    ), e.lutTextureCache.set(a, o), o;
  }
  createUniformBuffer(e, n, a) {
    const i = Math.max(16, Math.ceil(a.byteLength / 16) * 16), o = e.createBuffer({
      label: n,
      size: i,
      usage: Mi.UNIFORM | Mi.COPY_DST
    });
    return e.queue.writeBuffer(o, 0, a), o;
  }
  /**
   * Renders a compositor `NodeGraph` frame:
   * - While WebGPU initialization is pending/uninitialized, queues the frame and computes CPU parity
   *   without touching `canvas.getContext("2d")` so WebGPU context acquisition is never locked out.
   * - On active WebGPU devices, executes topological multi-pass WGSL render passes with per-node
   *   texture bindings, transparent transform background, and 2-pass separable H+V blur.
   * - On fallback hosts, executes the deterministic Canvas2D / CPU RGBA compositor.
   */
  renderFrame(e) {
    if (this.initializing || this.capability.backend === "uninitialized")
      return this.pendingFrame = e, Ta(e, this.capability);
    if (!this.gpuResources)
      return this.fallbackRenderer.renderFrame(e);
    const n = Date.now(), a = this.gpuResources, i = _o(e.graph), o = Ta(e, this.capability), r = [], s = [], c = (l, u) => {
      const m = a.device.createTexture({
        label: l,
        dimension: "2d",
        size: { width: u.width, height: u.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: Ht.TEXTURE_BINDING | Ht.COPY_DST
      });
      return r.push(m), a.device.queue.writeTexture(
        { texture: m },
        u.data,
        { bytesPerRow: u.width * 4, rowsPerImage: u.height },
        { width: u.width, height: u.height, depthOrArrayLayers: 1 }
      ), m;
    };
    try {
      const { width: l, height: u } = e.sourceFrame, m = c("ovs-source-primary", e.sourceFrame), d = /* @__PURE__ */ new Map();
      if (d.set("primary", m), e.secondarySources)
        for (const [S, R] of Object.entries(e.secondarySources))
          d.set(S, c(`ovs-source-${S}`, R));
      let f = null;
      const h = () => (f || (f = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), f), p = /* @__PURE__ */ new Map();
      for (const S of e.luts ?? [])
        p.set(S.id, S);
      const b = (S) => {
        const R = a.device.createTexture({
          label: S,
          dimension: "2d",
          size: { width: l, height: u, depthOrArrayLayers: 1 },
          format: a.format,
          usage: Ht.RENDER_ATTACHMENT | Ht.TEXTURE_BINDING
        });
        return r.push(R), R;
      }, _ = a.device.createCommandEncoder({ label: "ovs-frame-encoder" }), w = a.context.getCurrentTexture().createView(), g = /* @__PURE__ */ new Map(), k = i.steps.filter(
        (S) => S.willExecute && S.node.kind !== "input" && S.node.kind !== "output"
      ), T = k.length > 0 ? k[k.length - 1].node.id : null, D = (S, R) => {
        for (let L = R + 1; L < i.steps.length; L++) {
          const M = i.steps[L];
          if (!(!M || !M.reachable || M.node.kind === "output") && (M.primaryInputNodeId === S || M.secondaryInputNodeId === S))
            return !0;
        }
        return !1;
      }, I = (S, R, L) => {
        const M = this.createUniformBuffer(
          a.device,
          `ovs-u-identity-${S}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(M);
        const v = a.device.createBindGroup({
          label: `ovs-bg-identity-${S}`,
          layout: a.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: a.linearSampler },
            { binding: 1, resource: R.createView() },
            { binding: 2, resource: { buffer: M } }
          ]
        }), P = _.beginRenderPass({
          label: `ovs-pass-identity-${S}`,
          colorAttachments: [
            {
              view: L,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        P.setPipeline(a.colorGradePipeline), P.setBindGroup(0, v), P.draw(3, 1, 0, 0), P.end();
      };
      let A = !1;
      for (let S = 0; S < i.steps.length; S++) {
        const R = i.steps[S];
        if (!R.reachable) continue;
        const L = R.primaryInputNodeId !== null ? g.get(R.primaryInputNodeId) ?? m : m, M = R.secondaryInputNodeId !== null ? g.get(R.secondaryInputNodeId) ?? L : L;
        if (!R.willExecute) {
          g.set(R.node.id, L);
          continue;
        }
        const { node: v } = R;
        if (v.kind === "input") {
          const y = d.get(v.params.sourceSlot) ?? m;
          g.set(v.id, y);
          continue;
        }
        if (v.kind === "output") {
          g.set(v.id, L);
          continue;
        }
        const P = v.id === T && !D(v.id, S), $ = P ? null : b(`ovs-node-${v.id}`), x = $ ? $.createView() : w;
        if (P && (A = !0), v.kind === "blur" || v.kind === "vfx_gaussian_blur") {
          const y = v.params.radius, C = v.kind === "vfx_gaussian_blur" ? v.params.sigma : Math.max(0.5, v.params.radius * 0.5), N = (F, O, B, W, Y) => {
            const q = this.createUniformBuffer(
              a.device,
              `ovs-u-blur-${F}`,
              new Float32Array([W, Y, y, C])
            );
            s.push(q);
            const ge = a.device.createBindGroup({
              label: `ovs-bg-blur-${F}`,
              layout: a.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: O.createView() },
                { binding: 2, resource: { buffer: q } }
              ]
            }), le = _.beginRenderPass({
              label: `ovs-pass-blur-${F}`,
              colorAttachments: [
                {
                  view: B,
                  loadOp: "clear",
                  storeOp: "store",
                  clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
                }
              ]
            });
            le.setPipeline(a.blurPipeline), le.setBindGroup(0, ge), le.draw(3, 1, 0, 0), le.end();
          };
          if (v.params.direction === "both" && y > 0) {
            const F = b(`ovs-blur-h-${v.id}`);
            N(`${v.id}-h`, L, F.createView(), 1 / Math.max(1, l), 0), N(`${v.id}-v`, F, x, 0, 1 / Math.max(1, u));
          } else {
            const F = v.params.direction === "vertical" ? 0 : 1 / Math.max(1, l), O = v.params.direction === "horizontal" ? 0 : 1 / Math.max(1, u);
            N(v.id, L, x, F, O);
          }
          $ && g.set(v.id, $);
          continue;
        }
        const E = _.beginRenderPass({
          label: `ovs-pass-${v.id}`,
          colorAttachments: [
            {
              view: x,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        if (v.kind === "color_grade") {
          const y = this.createUniformBuffer(
            a.device,
            `ovs-u-grade-${v.id}`,
            ad(v.params)
          );
          s.push(y);
          const C = a.device.createBindGroup({
            label: `ovs-bg-grade-${v.id}`,
            layout: a.colorGradePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          E.setPipeline(a.colorGradePipeline), E.setBindGroup(0, C), E.draw(3, 1, 0, 0);
        } else if (v.kind === "lut_3d") {
          const y = v.params.lutId ? p.get(v.params.lutId) : void 0;
          if (y) {
            const C = this.getOrUploadLutTexture(a, y), N = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-${v.id}`,
              id(y, v.params.intensity)
            );
            s.push(N);
            const F = a.device.createBindGroup({
              label: `ovs-bg-lut-${v.id}`,
              layout: a.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: L.createView() },
                { binding: 2, resource: a.linearSampler },
                { binding: 3, resource: C.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: N } }
              ]
            });
            E.setPipeline(a.lut3dPipeline), E.setBindGroup(0, F), E.draw(3, 1, 0, 0);
          } else {
            const C = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-passthrough-${v.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(C);
            const N = a.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${v.id}`,
              layout: a.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: L.createView() },
                { binding: 2, resource: { buffer: C } }
              ]
            });
            E.setPipeline(a.colorGradePipeline), E.setBindGroup(0, N), E.draw(3, 1, 0, 0);
          }
        } else if (v.kind === "transform") {
          const y = new Float32Array([
            v.params.translateX / Math.max(1, l),
            v.params.translateY / Math.max(1, u),
            v.params.scaleX,
            v.params.scaleY,
            v.params.rotationDeg * Math.PI / 180,
            v.params.opacity,
            -1,
            // transform-only mode: transparent empty background, no baseTex bleed
            l / Math.max(1, u)
          ]), C = this.createUniformBuffer(
            a.device,
            `ovs-u-xform-${v.id}`,
            y
          );
          s.push(C);
          const N = a.device.createBindGroup({
            label: `ovs-bg-xform-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: h().createView() },
              { binding: 2, resource: L.createView() },
              { binding: 3, resource: { buffer: C } }
            ]
          });
          E.setPipeline(a.transformBlendPipeline), E.setBindGroup(0, N), E.draw(3, 1, 0, 0);
        } else if (v.kind === "blend") {
          const y = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            v.params.opacity,
            sd(v.params.mode),
            l / Math.max(1, u)
          ]), C = this.createUniformBuffer(
            a.device,
            `ovs-u-blend-${v.id}`,
            y
          );
          s.push(C);
          const N = a.device.createBindGroup({
            label: `ovs-bg-blend-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: M.createView() },
              { binding: 3, resource: { buffer: C } }
            ]
          });
          E.setPipeline(a.transformBlendPipeline), E.setBindGroup(0, N), E.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_glow") {
          const y = this.createUniformBuffer(
            a.device,
            `ovs-u-glow-${v.id}`,
            new Float32Array([
              v.params.threshold,
              v.params.intensity,
              v.params.radius,
              1 / Math.max(1, Math.min(l, u)),
              v.params.tint[0],
              v.params.tint[1],
              v.params.tint[2],
              l / Math.max(1, u)
            ])
          );
          s.push(y);
          const C = a.device.createBindGroup({
            label: `ovs-bg-glow-${v.id}`,
            layout: a.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          E.setPipeline(a.vfxGlowPipeline), E.setBindGroup(0, C), E.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_chroma_key") {
          const y = this.createUniformBuffer(
            a.device,
            `ovs-u-chroma-${v.id}`,
            new Float32Array([
              v.params.keyColor[0],
              v.params.keyColor[1],
              v.params.keyColor[2],
              v.params.similarity,
              v.params.smoothness,
              v.params.spillSuppression,
              0,
              0
            ])
          );
          s.push(y);
          const C = a.device.createBindGroup({
            label: `ovs-bg-chroma-${v.id}`,
            layout: a.vfxChromaKeyPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          E.setPipeline(a.vfxChromaKeyPipeline), E.setBindGroup(0, C), E.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_transition") {
          const y = Ri(v.params.presetId), C = Io(
            v.params.progress,
            v.params.easing ?? "linear"
          ), N = this.createUniformBuffer(
            a.device,
            `ovs-u-transition-${v.id}`,
            new Float32Array([
              C,
              y.wgslIndex,
              v.params.smoothness ?? 0.25,
              v.params.strength ?? 0.4,
              v.params.squaresX ?? 16,
              v.params.squaresY ?? 10,
              l / Math.max(1, u),
              0
            ])
          );
          s.push(N);
          const F = a.device.createBindGroup({
            label: `ovs-bg-transition-${v.id}`,
            layout: a.vfxTransitionPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: L.createView() },
              { binding: 2, resource: M.createView() },
              { binding: 3, resource: { buffer: N } }
            ]
          });
          E.setPipeline(a.vfxTransitionPipeline), E.setBindGroup(0, F), E.draw(3, 1, 0, 0);
        }
        E.end(), $ && g.set(v.id, $);
      }
      if (!A) {
        const S = g.get(i.outputNodeId) ?? m;
        I(i.outputNodeId, S, w);
      }
      a.device.queue.submit([_.finish()]);
      for (const S of r)
        S.destroy();
      for (const S of s)
        S.destroy();
      return {
        ...o,
        capability: this.capability,
        renderTimeMs: Math.max(0, Date.now() - n)
      };
    } catch (l) {
      for (const f of r)
        f.destroy();
      for (const f of s)
        f.destroy();
      const u = l instanceof Error ? l.message : String(l), m = this.attachedCanvas;
      this.releaseGpuResources();
      const d = {
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: `WebGPU render pass failed (${u}) — switched to Canvas2D fallback.`
      };
      return this.capability = d, this.fallbackRenderer.setCapability(d), this.fallbackRenderer.attachCanvas(m), this.fallbackRenderer.renderFrame(e);
    }
  }
  dispose() {
    this.initEpoch += 1, this.disposed = !0, this.initializing = !1, this.pendingFrame = null, this.attachedCanvas = null, this.releaseGpuResources(), this.fallbackRenderer.dispose();
  }
}
export {
  Fd as $,
  xd as A,
  Rc as B,
  Wa as C,
  ri as D,
  Ud as E,
  rn as F,
  G,
  Bd as H,
  jd as I,
  zd as J,
  Vd as K,
  Wd as L,
  Pa as M,
  tt as N,
  Cd as O,
  La as P,
  za as Q,
  uo as R,
  Td as S,
  H as T,
  Ed as U,
  wd as V,
  Zd as W,
  Il as X,
  Sl as Y,
  Ld as Z,
  El as _,
  Yd as a,
  Id as a0,
  _d as a1,
  Sd as a2,
  is as a3,
  Md as a4,
  qd as a5,
  Hd as a6,
  Gd as a7,
  Xd as a8,
  Kd as a9,
  ps as aa,
  md as ab,
  hd as ac,
  bd as ad,
  Sa as b,
  Pl as c,
  yd as d,
  _o as e,
  ud as f,
  gd as g,
  vd as h,
  fd as i,
  pd as j,
  gs as k,
  vs as l,
  Qi as m,
  _s as n,
  $a as o,
  rd as p,
  Dd as q,
  Ta as r,
  Pd as s,
  Nd as t,
  Od as u,
  $d as v,
  Rd as w,
  Br as x,
  kd as y,
  Ad as z
};
