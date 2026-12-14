/* Bundled offline from IcestoneTech/video-studio-core@7c3a81e45148ee3790e2f6e7fc440e006552b5b6 (@ovs/workbench-ui) */
import { C as di, P as fa, O as ui, a as mi, b as mo, M as Lt, c as sn, d as Dt, e as fo, MathExplainerSceneSchema as ho, f as ce, v as ha, G as kn, g as po, h as pe, s as qt, i as ie, T as go, H as bo, j as vo, k as yo, F as Mo, V as pa, A as fi, l as hi, m as xo, n as ko, o as Io, r as _o, p as Yt, q as pi, ProjectDocumentSchema as In, t as So, u as oe, w as Ee, x as Re, y as wo, z as Ke, B as Ze, D as gi, L as bi, E as Ne, I as vi, R as _n, J as $e, K as To, N as gn, W as Tn, S as qn, Q as Eo, U as Ao, X as Co, Y as Ro, Z as Oo, _ as No } from "./core-schema.js";
import { e as Ce, d as nn, s as U, n as q, b as Me, g as yi, r as Sn, o as de, a as le, l as Ge, f as $o, Z as Gt, u as Mi } from "./zod-vendor.js";
import { c as Po } from "./anime-vendor.js";
Ce([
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
const Fo = nn([
  U(),
  q().finite(),
  Me(),
  yi()
]), Lo = Sn(U(), Fo), Do = /* @__PURE__ */ new Set([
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
]), Uo = [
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
], Bo = /(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|password|passwd|credential|authorization)/i, zo = [
  /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi,
  /\bsk-[A-Za-z0-9_-]{12,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{16,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bAIza[0-9A-Za-z_-]{16,}\b/g,
  /\bya29\.[0-9A-Za-z._-]{8,}\b/g,
  /(["']?[A-Za-z0-9_.-]*(?:api[_-]?key|access[_-]?token|refresh[_-]?token|bearer[_-]?token|auth[_-]?token|client[_-]?secret|private[_-]?key|access[_-]?key|secret|token|password|passwd|pwd|credential|authorization)[A-Za-z0-9_.-]*["']?)\s*[:=]\s*(["']?)[^\s,;'"}\]]+\2/gi
], tt = "[REDACTED]";
function xi(t) {
  return t.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase().split(/[^a-z0-9]+/).filter((e) => e.length > 0);
}
function En(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Vo(t) {
  return xi(t).join("_");
}
function hn(t, e) {
  const n = xi(t);
  if (n.length === 0)
    return !1;
  if (e?.secretEnvVars && e.secretEnvVars.length > 0) {
    const a = n.join("_");
    for (const i of e.secretEnvVars)
      if (t.toLowerCase() === i.toLowerCase() || a === Vo(i))
        return !0;
  }
  if (n.length > 1 && n[n.length - 1] === "count")
    return !1;
  for (const a of n)
    if (Do.has(a))
      return !0;
  for (let a = 0; a < n.length - 1; a += 1) {
    const i = n[a], o = n[a + 1];
    for (const [r, s] of Uo)
      if (i === r && o === s)
        return !0;
  }
  return Bo.test(t);
}
function we(t, e) {
  let n = t;
  if (e?.secretValues && e.secretValues.length > 0) {
    const a = [...new Set(e.secretValues)].filter((i) => i.length > 0).sort((i, o) => o.length - i.length);
    for (const i of a) {
      if (n === i)
        return tt;
      if (i.length >= 3)
        n.includes(i) && (n = n.split(i).join(tt));
      else if (i.length === 2) {
        const o = new RegExp(
          `(?<![A-Za-z0-9])${En(i)}(?![A-Za-z0-9])`,
          "g"
        );
        n = n.replace(o, tt);
      } else {
        const o = new RegExp(
          `(\\b(?:Bearer|Basic|Authorization|x-api-key)\\s*[:=]?\\s*)${En(i)}(?![A-Za-z0-9])`,
          "gi"
        );
        n = n.replace(o, tt);
      }
    }
  }
  for (const a of zo)
    n = n.replace(a, tt);
  if (e?.secretEnvVars && e.secretEnvVars.length > 0)
    for (const a of e.secretEnvVars) {
      if (!a)
        continue;
      const i = new RegExp(
        `(["']?${En(a)}["']?)\\s*[:=]\\s*(["']?)[^\\s,;'"}\\]]+\\2`,
        "gi"
      );
      n = n.replace(i, tt);
    }
  return n;
}
const jo = 8;
function gt(t, e, n = 0, a = /* @__PURE__ */ new WeakSet()) {
  if (n > jo)
    return "[TRUNCATED]";
  if (t == null || typeof t == "boolean")
    return t;
  if (typeof t == "number")
    return Number.isFinite(t) ? t : null;
  if (typeof t == "string")
    return we(t, e);
  if (typeof t == "bigint")
    return t.toString();
  if (typeof t != "object")
    return we(String(t), e);
  if (a.has(t))
    return "[CIRCULAR]";
  if (a.add(t), t instanceof Error) {
    const o = {
      name: we(t.name || "Error", e),
      message: we(t.message || "", e)
    }, r = t.code;
    r !== void 0 && (o.code = gt(
      r,
      e,
      n + 1,
      a
    ));
    const s = t.cause;
    s !== void 0 && (o.cause = gt(
      s,
      e,
      n + 1,
      a
    ));
    for (const [c, d] of Object.entries(
      t
    ))
      c === "name" || c === "message" || c === "code" || c === "cause" || c === "stack" || (hn(c, e) ? o[c] = tt : o[c] = gt(d, e, n + 1, a));
    return Object.freeze(o);
  }
  if (Array.isArray(t))
    return Object.freeze(
      t.map(
        (o) => gt(o, e, n + 1, a)
      )
    );
  if (t instanceof Map) {
    const o = {};
    for (const [r, s] of t.entries()) {
      const c = String(r);
      hn(c, e) ? o[c] = tt : o[c] = gt(s, e, n + 1, a);
    }
    return Object.freeze(o);
  }
  if (t instanceof Set)
    return Object.freeze(
      [...t.values()].map(
        (o) => gt(o, e, n + 1, a)
      )
    );
  const i = {};
  for (const [o, r] of Object.entries(t))
    hn(o, e) ? i[o] = tt : i[o] = gt(r, e, n + 1, a);
  return Object.freeze(i);
}
function ga(t, e) {
  if (!t)
    return Object.freeze({});
  const n = {};
  for (const [a, i] of Object.entries(t))
    hn(a, e) ? n[a] = tt : typeof i == "string" ? n[a] = we(i, e) : typeof i == "number" ? n[a] = Number.isFinite(i) ? i : null : n[a] = i;
  return Object.freeze(n);
}
class W extends Error {
  code;
  connectorId;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, a = {}) {
    super(we(n, a.redactionContext)), this.name = "ConnectorError", this.code = e, this.connectorId = a.connectorId, this.retryable = a.retryable ?? Ho(e), this.details = ga(
      a.details,
      a.redactionContext
    ), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map(
        (i) => we(i, a.redactionContext)
      )
    ), a.cause !== void 0 && (this.cause = gt(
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
function Ho(t) {
  switch (t) {
    case "TIMEOUT":
    case "CONNECTOR_UNAVAILABLE":
    case "HOST_BINARY_UNAVAILABLE":
      return !0;
    default:
      return !1;
  }
}
function De(t) {
  return t instanceof W;
}
function Go(t, e) {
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
const ki = "1.0.0", Ii = Ce([
  "ai-provider",
  "dcc-bridge",
  "webgpu-effect",
  "lut-pack",
  "audio-subtitle",
  "exporter",
  "mcp-external"
]), Wo = Ce([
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
]), Xo = /^x-[a-z0-9][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/, qo = U().regex(
  Xo,
  "Custom capability tags must follow 'x-<vendor>:<capability>' lowercase format"
), _i = nn([
  Wo,
  qo
]), Si = Ce([
  "native_webgpu",
  "remote_node",
  "mock_sandbox",
  "none"
]), $a = /^[a-z0-9][a-z0-9._-]{1,63}$/, Yo = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, Ko = /^[A-Z][A-Z0-9_]{1,127}$/, Zo = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
function Jo(t) {
  if (!/^\d{1,5}$/.test(t))
    return !1;
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= 65535;
}
function ba(t) {
  const e = t.trim();
  if (e.length === 0 || /[\s@/?#\\]/.test(e) || e.includes("://"))
    return null;
  const n = e.indexOf(":"), a = e.lastIndexOf(":");
  if (n !== a)
    return null;
  if (n !== -1) {
    const i = e.slice(0, n).toLowerCase(), o = e.slice(n + 1);
    return !i || !Jo(o) ? null : { host: i, port: o };
  }
  return { host: e.toLowerCase() };
}
function va(t, e) {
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
  return e && t.startsWith("*.") && a.length < 2 ? !1 : a.every((i) => Zo.test(i));
}
function Qo(t) {
  const e = ba(t);
  return e ? va(e.host, !0) : !1;
}
function wi(t) {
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
  const i = ba(n);
  return !i || !va(i.host, !1) ? null : i;
}
function Yn(t, e) {
  const n = wi(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = ba(a);
    if (!(!i || !va(i.host, !0)) && (i.port ?? void 0) === (n.port ?? void 0)) {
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
function Kn(t) {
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
function Pa(t, e) {
  const n = Kn(t);
  if (!n)
    return !1;
  for (const a of e) {
    const i = Kn(a);
    if (i && (i === "/" || n === i || n.startsWith(`${i}/`)))
      return !0;
  }
  return !1;
}
const er = U().min(1).refine(Qo, {
  message: "Network host allowlist entry must be a valid host, wildcard subdomain (*.domain), or host:port without scheme or credentials"
}), tr = U().min(1).refine((t) => Kn(t) !== null, {
  message: "Filesystem root must be an absolute path without null bytes or '..' traversal segments"
}), nr = U().regex(
  Ko,
  "secretEnvVars must declare uppercase environment variable names only (e.g. RUNWAY_API_KEY); never embed secret values"
), ar = de({
  networkHosts: le(er).default([]),
  filesystemRoots: le(tr).default([]),
  requiresHostBinary: Me().default(!1),
  secretEnvVars: le(nr).default([]).refine((t) => new Set(t).size === t.length, {
    message: "sandbox.secretEnvVars must not contain duplicates"
  })
}), Ti = de({
  id: U().regex(
    $a,
    "Connector id must be 2-64 lowercase alphanumeric characters, dots, underscores, or hyphens"
  ),
  version: U().regex(Yo, "Connector version must be valid SemVer"),
  displayName: U().min(1).max(120),
  description: U().max(500).optional(),
  kind: Ii,
  capabilities: le(_i).min(1, "Connector must declare at least one capability").refine((t) => new Set(t).size === t.length, {
    message: "Connector capabilities must not contain duplicate tags"
  }),
  sandbox: ar,
  fallbackStrategy: Si,
  fallbackConnectorId: U().regex(
    $a,
    "fallbackConnectorId must be a valid connector id"
  ).optional(),
  isMock: Me().default(!1),
  providerId: fa.optional(),
  tier: di.optional(),
  headlessOnly: Me().optional()
});
function Ei(t, e) {
  t.fallbackConnectorId !== void 0 && t.fallbackConnectorId === t.id && e.addIssue({
    code: Gt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId cannot reference the connector itself"
  }), t.fallbackStrategy === "none" && t.fallbackConnectorId !== void 0 && e.addIssue({
    code: Gt.custom,
    path: ["fallbackConnectorId"],
    message: "fallbackConnectorId must not be set when fallbackStrategy is 'none'"
  }), t.isMock && t.tier !== void 0 && t.tier !== "dev_mock_only" && e.addIssue({
    code: Gt.custom,
    path: ["tier"],
    message: "Connectors marked isMock=true must use tier 'dev_mock_only' (or omit tier)"
  }), t.kind === "mcp-external" && (t.headlessOnly !== !0 && e.addIssue({
    code: Gt.custom,
    path: ["headlessOnly"],
    message: "External MCP connectors MUST declare headlessOnly: true (hard UX boundary)"
  }), t.tier !== void 0 && t.tier !== "external_enhanced" && e.addIssue({
    code: Gt.custom,
    path: ["tier"],
    message: "External MCP connectors MUST declare tier: 'external_enhanced'"
  }));
}
const ir = Ti.superRefine(Ei), or = de({
  kind: Ge("stdio"),
  command: U().min(1),
  args: le(U()),
  cwd: U().min(1).optional()
}), rr = de({
  kind: Ge("streamable-http"),
  endpointUrl: U().url(),
  authHeaderName: U().min(1).optional(),
  authSecretEnvVar: U().min(1).optional()
}), sr = $o("kind", [
  or,
  rr
]), cr = Ce([
  "passthrough",
  "ovs_standard_adapter"
]), lr = de({
  capability: U().min(1),
  mcpToolName: U().min(1),
  inputMappingMode: cr,
  timeoutMs: q().int().positive().optional()
}), dr = Ti.extend({
  kind: Ge("mcp-external"),
  headlessOnly: Ge(!0),
  tier: Ge("external_enhanced"),
  isMock: Ge(!1).default(!1),
  transport: sr,
  toolBindings: le(lr).min(1, "MCP external connector must declare at least one toolBinding")
}).superRefine(Ei);
function Ai(t) {
  return t.isMock ? "dev_mock_only" : t.tier !== void 0 ? t.tier : t.kind === "mcp-external" ? "external_enhanced" : "builtin_baseline";
}
function ut(t) {
  const e = ir.parse(t), n = Object.freeze({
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
const ur = "manim_python_renderer", Ci = "ovs_builtin_math_explainer";
ut(
  {
    id: Ci,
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
ut({
  id: ur,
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
  fallbackConnectorId: Ci,
  isMock: !1,
  tier: "external_enhanced"
});
const Ri = Ce([
  "ready",
  "degraded",
  "unavailable",
  "misconfigured"
]), bn = de({
  connectorId: U().min(1).optional(),
  status: Ri,
  latencyMs: q().finite().nonnegative(),
  checkedAt: U().min(1),
  diagnostics: Lo.default({}),
  remediationHints: le(U().min(1)).default([])
}), mr = de({
  total: q().int().nonnegative(),
  ready: q().int().nonnegative(),
  degraded: q().int().nonnegative(),
  unavailable: q().int().nonnegative(),
  misconfigured: q().int().nonnegative()
});
de({
  overallStatus: Ri,
  checkedAt: U().min(1),
  totalDurationMs: q().finite().nonnegative(),
  counts: mr,
  reports: Sn(U(), bn),
  entries: le(bn)
});
function fr(t) {
  if (t.length === 0)
    return "unavailable";
  let e = 0, n = 0, a = 0;
  for (const i of t)
    i === "ready" ? e += 1 : i === "degraded" ? n += 1 : i === "misconfigured" && (a += 1);
  return e === t.length ? "ready" : e > 0 || n > 0 ? "degraded" : a === t.length ? "misconfigured" : "unavailable";
}
function Te(t, e, n) {
  const a = bn.parse(e), i = ga(
    a.diagnostics,
    n
  ), o = Object.freeze(
    a.remediationHints.map(
      (r) => we(r, n)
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
const hr = de({
  networkHosts: le(U()),
  filesystemRoots: le(U()),
  requiresHostBinary: Me(),
  requiredSecretEnvVars: le(U()),
  missingSecretEnvVars: le(U())
}), pr = de({
  id: U().min(1),
  version: U().min(1),
  displayName: U().min(1),
  kind: Ii,
  tier: di.optional(),
  headlessOnly: Me().optional(),
  capabilities: le(_i),
  fallbackStrategy: Si,
  fallbackConnectorId: U().nullable(),
  isMock: Me(),
  sandboxSummary: hr,
  health: bn.nullable()
}), gr = de({
  total: q().int().nonnegative(),
  ready: q().int().nonnegative(),
  degraded: q().int().nonnegative(),
  unavailable: q().int().nonnegative(),
  misconfigured: q().int().nonnegative(),
  unchecked: q().int().nonnegative(),
  byKind: de({
    "ai-provider": q().int().nonnegative(),
    "dcc-bridge": q().int().nonnegative(),
    "webgpu-effect": q().int().nonnegative(),
    "lut-pack": q().int().nonnegative(),
    "audio-subtitle": q().int().nonnegative(),
    exporter: q().int().nonnegative(),
    "mcp-external": q().int().nonnegative().default(0)
  })
}), br = de({
  schemaVersion: Ge(mi),
  coreSchemaVersion: Ge(ui),
  connectorSdkVersion: Ge(ki),
  generatedAt: U().min(1),
  generatedAtMs: q().int().nonnegative(),
  summary: gr,
  connectors: le(pr)
});
function Fa() {
  return globalThis;
}
class vr {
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
function La(t, e, n) {
  const a = new vr();
  let i = !1, o = !1, r;
  const s = /* @__PURE__ */ new Set(), c = (h) => {
    const f = [...s];
    s.clear();
    for (const b of f)
      b(h);
  }, d = () => {
    if (a.signal.aborted)
      return;
    o = !0;
    const h = n("aborted");
    a.abort(h), c(h);
  }, u = () => {
    if (a.signal.aborted)
      return;
    i = !0;
    const h = n("timeout");
    a.abort(h), c(h);
  };
  if (t?.aborted)
    d();
  else {
    t?.addEventListener?.("abort", d, { once: !0 });
    const h = Fa();
    typeof h.setTimeout == "function" && Number.isFinite(e) && e > 0 && (r = h.setTimeout(u, e));
  }
  const m = () => {
    r !== void 0 && (Fa().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", d), s.clear();
  }, l = (h) => a.signal.aborted ? (h.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((f, b) => {
    let g = !1;
    const S = (I) => {
      g || (g = !0, s.delete(S), b(I));
    };
    s.add(S), h.then(
      (I) => {
        s.delete(S), !g && (g = !0, f(I));
      },
      (I) => {
        s.delete(S), !g && (g = !0, b(I));
      }
    );
  });
  return {
    signal: a.signal,
    isTimedOut: () => i,
    isParentAborted: () => o,
    raceAbort: l,
    dispose: m
  };
}
const yr = 5e3, Mr = 3e4;
function xr(t) {
  for (const e of t.connectors)
    Object.freeze(e.capabilities), Object.freeze(e.sandboxSummary.networkHosts), Object.freeze(e.sandboxSummary.filesystemRoots), Object.freeze(e.sandboxSummary.requiredSecretEnvVars), Object.freeze(e.sandboxSummary.missingSecretEnvVars), Object.freeze(e.sandboxSummary), e.health && (Object.freeze(e.health.diagnostics), Object.freeze(e.health.remediationHints), Object.freeze(e.health)), Object.freeze(e);
  return Object.freeze(t.connectors), Object.freeze(t.summary.byKind), Object.freeze(t.summary), Object.freeze(t);
}
function Da(t, e, n) {
  if (t === void 0)
    return e;
  if (!Number.isFinite(t) || t <= 0)
    throw new W(
      "SANDBOX_VIOLATION",
      `timeoutMs must be a positive finite number (received ${String(t)})`,
      {
        connectorId: n,
        retryable: !1
      }
    );
  return t;
}
class kr {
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
      throw new W(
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
    return Go(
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
      n = ut(e.manifest);
    } catch (a) {
      throw new W(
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
      throw new W(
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
      throw new W(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    const i = Da(
      n.timeoutMs,
      yr,
      e
    ), o = this.now(), r = this.getMissingSecretEnvVars(a.manifest), s = La(
      n.signal,
      i,
      (d) => new W(
        d === "aborted" ? "ABORTED" : "TIMEOUT",
        d === "aborted" ? `Health check for '${e}' was aborted by caller` : `Health check for '${e}' timed out after ${i}ms`,
        { connectorId: e }
      )
    ), c = this.buildRedactionContext(a.manifest);
    try {
      const d = {
        signal: s.signal,
        timeoutMs: i,
        hasSecretEnv: (g) => a.manifest.sandbox.secretEnvVars.includes(g) ? this.hasEnvVar(g) : !1,
        isHostBinaryAvailable: () => s.raceAbort(this.checkHostBinaryAvailable(a.manifest))
      }, u = await s.raceAbort(
        a.connector.healthCheck(d)
      ), m = Math.max(0, this.now() - o);
      let l = u.status;
      const h = [...u.remediationHints ?? []], f = {
        ...u.diagnostics ?? {}
      };
      r.length > 0 && l === "ready" && (l = "misconfigured", f.missingSecretCount = r.length, h.push(
        `Configure required environment variable(s): ${r.join(", ")}`
      )), a.manifest.sandbox.requiresHostBinary && l === "ready" && !await s.raceAbort(
        this.checkHostBinaryAvailable(a.manifest)
      ) && (l = "unavailable", f.hostBinaryAvailable = !1, h.push(
        `Install or start the required host application for '${a.manifest.displayName}'.`
      ));
      const b = Te(
        e,
        {
          ...u,
          connectorId: e,
          status: l,
          latencyMs: Number.isFinite(u.latencyMs) && u.latencyMs >= 0 ? u.latencyMs : m,
          checkedAt: u.checkedAt || new Date(this.now()).toISOString(),
          diagnostics: f,
          remediationHints: h
        },
        c
      );
      return this.entries.get(e) === a && (a.lastHealth = b), b;
    } catch (d) {
      const u = Math.max(0, this.now() - o), m = s.isTimedOut() || De(d) && d.code === "TIMEOUT", l = s.isParentAborted() || De(d) && d.code === "ABORTED", h = De(d) && (d.code === "MISSING_SECRET_ENV" || d.code === "CONNECTOR_MISCONFIGURED") ? "misconfigured" : "unavailable", f = d instanceof Error ? we(d.message, c) : we(String(d), c), b = Te(
        e,
        {
          connectorId: e,
          status: h,
          latencyMs: u,
          checkedAt: new Date(this.now()).toISOString(),
          diagnostics: {
            errorCode: De(d) ? d.code : m ? "TIMEOUT" : l ? "ABORTED" : "HEALTH_CHECK_ERROR",
            errorMessage: f
          },
          remediationHints: m ? [
            `Verify '${a.manifest.displayName}' is responsive or increase health check timeout.`
          ] : l ? ["Health check cancelled before completion."] : [
            `Inspect '${a.manifest.displayName}' host/network connectivity and configuration.`
          ]
        },
        c
      );
      return this.entries.get(e) === a && (a.lastHealth = b), b;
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
    const n = this.now(), a = [...this.entries.keys()].sort((d, u) => d.localeCompare(u)), i = await Promise.all(
      a.map((d) => this.healthCheck(d, e))
    ), o = {}, r = {
      total: i.length,
      ready: 0,
      degraded: 0,
      unavailable: 0,
      misconfigured: 0
    };
    for (const d of i) {
      const u = d.connectorId ?? "unknown";
      o[u] = d, r[d.status] += 1;
    }
    const s = fr(
      i.map((d) => d.status)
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
      throw new W(
        "CONNECTOR_NOT_FOUND",
        `Connector '${e}' is not registered`,
        { connectorId: e, retryable: !1 }
      );
    if (a.signal?.aborted)
      throw new W(
        "ABORTED",
        `Invocation of '${e}' aborted before start`,
        { connectorId: e, retryable: !1 }
      );
    const o = Da(
      a.timeoutMs,
      Mr,
      e
    );
    this.assertCapabilities(i.manifest, a.requiredCapabilities), this.assertSandboxRequestPolicy(i.manifest, a);
    const r = this.now();
    let s = null;
    try {
      await this.assertRuntimeAvailability(i.manifest);
      const x = await this.executeSingle(
        i,
        n,
        a,
        o,
        !1
      ), C = Math.max(0, this.now() - r), $ = i.manifest.isMock, _ = Object.freeze($ ? [
        `Executed mock connector '${i.manifest.id}' (non-production sandbox output).`
      ] : []);
      return Object.freeze({
        ok: !0,
        connectorId: i.manifest.id,
        requestedConnectorId: i.manifest.id,
        output: x,
        durationMs: C,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: $,
        warnings: _
      });
    } catch (x) {
      if (s = this.normalizeInvocationError(x, i.manifest), !this.isFallbackEligibleError(s, a))
        throw s;
    }
    const c = i.manifest.fallbackStrategy;
    if (!(a.allowFallback ?? !0) || c === "none")
      throw s;
    const u = this.buildRedactionContext(i.manifest), m = a.allowMockFallback ?? this.env.allowMockFallback ?? !0;
    if (c === "mock_sandbox" && !m)
      throw new W(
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
    const l = this.resolveFallbackEntry(
      i.manifest,
      c,
      a,
      m
    );
    if (!l)
      throw new W(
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
    if (l.manifest.isMock && (!m || c !== "mock_sandbox"))
      throw new W(
        "FALLBACK_UNAVAILABLE",
        `Fallback connector '${l.manifest.id}' is marked isMock=true and cannot satisfy '${c}' fallback (allowMockFallback=${String(m)})`,
        {
          connectorId: l.manifest.id,
          retryable: !1,
          details: {
            primaryConnectorId: i.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: l.manifest.id,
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
    this.assertCapabilities(l.manifest, a.requiredCapabilities), this.assertSandboxRequestPolicy(l.manifest, a);
    try {
      await this.assertRuntimeAvailability(l.manifest);
    } catch (x) {
      const C = this.normalizeInvocationError(
        x,
        l.manifest
      );
      throw new W(
        "FALLBACK_UNAVAILABLE",
        `Primary connector '${i.manifest.id}' failed (${s.code}) and fallback '${l.manifest.id}' is unavailable (${C.code})`,
        {
          connectorId: l.manifest.id,
          retryable: C.retryable,
          details: {
            primaryConnectorId: i.manifest.id,
            primaryErrorCode: s.code,
            fallbackConnectorId: l.manifest.id,
            fallbackErrorCode: C.code,
            fallbackStrategy: c
          },
          remediationHints: [
            ...s.remediationHints,
            ...C.remediationHints
          ],
          redactionContext: this.buildRedactionContext(l.manifest),
          cause: C
        }
      );
    }
    const h = Math.max(0, this.now() - r), f = s.code === "TIMEOUT" ? o : Math.max(1, o - h), b = await this.executeSingle(
      l,
      n,
      a,
      f,
      !0
    ), g = Math.max(0, this.now() - r), S = l.manifest.isMock || c === "mock_sandbox", I = `${s.code}: ${s.message}`, p = [
      `Routed '${i.manifest.id}' to fallback '${l.manifest.id}' via '${c}' (${s.code}).`
    ];
    return S && p.push(
      "Fallback output was generated by a mock sandbox connector and is not a production render/generation."
    ), Object.freeze({
      ok: !0,
      connectorId: l.manifest.id,
      requestedConnectorId: i.manifest.id,
      output: b,
      durationMs: g,
      fallbackUsed: !0,
      fallbackStrategyUsed: c,
      fallbackReason: I,
      isMock: S,
      warnings: Object.freeze(p)
    });
  }
  /**
   * Exports a read-only, deep-frozen diagnostics snapshot compatible with the
   * `orca-video-studio` bridge (`ovs.bridge.v1`, OVS-8). Contains zero secrets.
   */
  getDiagnosticsSnapshot() {
    const e = this.now(), n = [...this.entries.values()].sort(
      (m, l) => m.manifest.id.localeCompare(l.manifest.id)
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
    const d = n.map(
      (m) => {
        a[m.manifest.kind] += 1;
        const l = m.lastHealth ? Te(
          m.manifest.id,
          m.lastHealth,
          this.buildRedactionContext(m.manifest)
        ) : null;
        l ? l.status === "ready" ? i += 1 : l.status === "degraded" ? o += 1 : l.status === "unavailable" ? r += 1 : s += 1 : c += 1;
        const h = this.getMissingSecretEnvVars(
          m.manifest
        );
        return {
          id: m.manifest.id,
          version: m.manifest.version,
          displayName: m.manifest.displayName,
          kind: m.manifest.kind,
          tier: Ai(m.manifest),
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
            missingSecretEnvVars: h
          },
          health: l
        };
      }
    ), u = br.parse({
      schemaVersion: mi,
      coreSchemaVersion: ui,
      connectorSdkVersion: ki,
      generatedAt: new Date(e).toISOString(),
      generatedAtMs: Math.max(0, Math.floor(e)),
      summary: {
        total: d.length,
        ready: i,
        degraded: o,
        unavailable: r,
        misconfigured: s,
        unchecked: c,
        byKind: a
      },
      connectors: d
    });
    return xr(u);
  }
  assertCapabilities(e, n) {
    if (!n || n.length === 0)
      return;
    const a = n.filter(
      (i) => !e.capabilities.includes(i)
    );
    if (a.length > 0)
      throw new W(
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
        if (!Yn(a, e.sandbox.networkHosts))
          throw new W(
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
        if (this.env.allowedNetworkHosts && !Yn(a, this.env.allowedNetworkHosts))
          throw new W(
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
        if (!Pa(a, e.sandbox.filesystemRoots))
          throw new W(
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
        if (this.env.allowedFilesystemRoots && !Pa(a, this.env.allowedFilesystemRoots))
          throw new W(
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
      throw new W(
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
      throw new W(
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
    const r = e.manifest.id, s = `req_${r}_${++this.requestCounter}`, c = new Set(e.manifest.sandbox.secretEnvVars), d = La(
      a.signal,
      i,
      (l) => new W(
        l === "aborted" ? "ABORTED" : "TIMEOUT",
        l === "aborted" ? `Invocation '${s}' on '${r}' was aborted by caller` : `Invocation '${s}' on '${r}' timed out after ${i}ms`,
        {
          connectorId: r,
          retryable: l === "timeout",
          details: { requestId: s, timeoutMs: i }
        }
      )
    ), u = a.onProgress ? (l) => {
      const h = Number.isFinite(l.progress) ? Math.min(1, Math.max(0, l.progress)) : 0;
      a.onProgress?.({
        ...l,
        progress: h,
        isMock: l.isMock ?? e.manifest.isMock
      });
    } : void 0, m = {
      requestId: s,
      signal: d.signal,
      timeoutMs: i,
      isFallbackExecution: o,
      ...u ? { onProgress: u } : {},
      getSecretEnv: (l) => {
        if (!c.has(l))
          throw new W(
            "SANDBOX_VIOLATION",
            `Connector '${r}' attempted to read undeclared secret environment variable '${l}'`,
            {
              connectorId: r,
              retryable: !1,
              details: {
                violationType: "undeclared_secret_env",
                envVarName: l
              },
              remediationHints: [
                `Declare '${l}' in manifest.sandbox.secretEnvVars if this connector requires it.`
              ]
            }
          );
        return this.env.getSecretValue?.(l);
      },
      hasSecretEnv: (l) => {
        if (!c.has(l))
          throw new W(
            "SANDBOX_VIOLATION",
            `Connector '${r}' attempted to probe undeclared secret environment variable '${l}'`,
            {
              connectorId: r,
              retryable: !1,
              details: {
                violationType: "undeclared_secret_env",
                envVarName: l
              }
            }
          );
        return this.hasEnvVar(l);
      }
    };
    try {
      const l = Promise.resolve().then(
        () => e.connector.invoke(n, m)
      );
      return await d.raceAbort(l);
    } catch (l) {
      const h = this.buildRedactionContext(e.manifest);
      throw d.isParentAborted() ? new W(
        "ABORTED",
        `Invocation '${s}' on '${r}' was aborted by caller`,
        { connectorId: r, retryable: !1, redactionContext: h, cause: l }
      ) : d.isTimedOut() ? new W(
        "TIMEOUT",
        `Invocation '${s}' on '${r}' timed out after ${i}ms`,
        {
          connectorId: r,
          retryable: !0,
          details: { timeoutMs: i },
          redactionContext: h,
          cause: l
        }
      ) : this.normalizeInvocationError(l, e.manifest);
    } finally {
      d.dispose();
    }
  }
  normalizeInvocationError(e, n) {
    const a = n.id, i = this.buildRedactionContext(n);
    if (De(e))
      return new W(e.code, e.message, {
        connectorId: e.connectorId ?? a,
        retryable: e.retryable,
        details: e.details,
        remediationHints: e.remediationHints,
        redactionContext: i,
        cause: e.cause ?? e
      });
    const o = e instanceof Error ? we(e.message, i) : we(String(e), i);
    return new W(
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
const Ir = de({
  preferExternalEnhanced: Me().default(!0),
  silentBuiltinFallback: Me().default(!0),
  forbidMockForProductionOutput: Me().default(!0)
}), _r = Object.freeze({
  preferExternalEnhanced: !0,
  silentBuiltinFallback: !0,
  forbidMockForProductionOutput: !0
}), Kt = "Using built-in engine (optional external MCP upgrades available)", Ua = "Built-in offline motion engine active ($0.00); optional local Manim upgrade available for formula/architecture animations.";
function Sr(t) {
  return t ? t.status === "ready" || t.status === "degraded" : !0;
}
async function An(t, e, n, a) {
  if (a.checkHealth === !1) {
    const i = t.getLastHealth(e.id), o = Sr(i);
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
async function Cn(t, e, n = {}) {
  const a = Ir.parse({
    ..._r,
    ...n.policy ?? {}
  }), i = t.list().filter(
    (h) => h.capabilities.includes(e)
  ), o = [], r = [], s = [];
  for (const h of i) {
    const f = Ai(h);
    f === "external_enhanced" ? o.push(h) : f === "builtin_baseline" ? r.push(h) : s.push(h);
  }
  const [c, d] = await Promise.all([
    Promise.all(
      o.map(
        (h) => An(t, h, "external_enhanced", n)
      )
    ),
    Promise.all(
      r.map(
        (h) => An(t, h, "builtin_baseline", n)
      )
    )
  ]), u = c.filter((h) => h.healthy), m = c.filter((h) => !h.healthy), l = d.filter((h) => h.healthy);
  if (a.preferExternalEnhanced) {
    const h = u[0];
    if (h)
      return Object.freeze({
        capability: e,
        selectedConnectorId: h.manifest.id,
        connectorId: h.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: l.length > 0,
        silentBuiltinFallback: !1
      });
    const f = l[0];
    if (f) {
      if (m.length > 0 && !a.silentBuiltinFallback) {
        const S = m.map((I) => `${I.manifest.id} (${I.statusLabel})`).join(", ");
        throw new W(
          "CONNECTOR_UNAVAILABLE",
          `External enhanced connector(s) unavailable for '${e}' [${S}] and silentBuiltinFallback is disabled`,
          {
            retryable: !0,
            details: {
              capability: e,
              failedExternalCount: m.length
            }
          }
        );
      }
      const b = m.length > 0 ? `External connector(s) unavailable [${m.map(
        (S) => S.failureDetail ? `${S.manifest.id}: ${S.statusLabel} (${S.failureDetail})` : `${S.manifest.id}: ${S.statusLabel}`
      ).join("; ")}]; silently fell back to built-in baseline` : void 0, g = e === "dcc:math-animation" ? Ua : Kt;
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        connectorId: f.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !0,
        ...b !== void 0 ? { fallbackReason: b } : {},
        notice: g
      });
    }
  } else {
    const h = l[0];
    if (h) {
      const b = e === "dcc:math-animation" ? Ua : Kt;
      return Object.freeze({
        capability: e,
        selectedConnectorId: h.manifest.id,
        connectorId: h.manifest.id,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !0,
        notice: b
      });
    }
    const f = u[0];
    if (f)
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        connectorId: f.manifest.id,
        tier: "external_enhanced",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !1
      });
  }
  if (s.length > 0) {
    if (a.forbidMockForProductionOutput)
      throw new W(
        "MOCK_FORBIDDEN_FOR_PRODUCTION",
        `Capability '${e}' has only dev_mock_only connector(s) [${s.map((b) => b.id).join(", ")}] which are forbidden for production output`,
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
    const f = (await Promise.all(
      s.map(
        (b) => An(t, b, "dev_mock_only", n)
      )
    )).find((b) => b.healthy);
    if (f)
      return Object.freeze({
        capability: e,
        selectedConnectorId: f.manifest.id,
        connectorId: f.manifest.id,
        tier: "dev_mock_only",
        upgradedFromBuiltin: !1,
        silentBuiltinFallback: !1,
        notice: "Using dev_mock_only connector (non-production mode)"
      });
  }
  throw new W(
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
const wr = Object.freeze({
  PLAN_EXECUTION: "ovs_plan_execution",
  APPROVE_EXECUTION_PLAN: "ovs_approve_execution_plan",
  RESOLVE_CONFLICT: "ovs_resolve_conflict",
  ROLLBACK_CONFLICT_RESOLUTION: "ovs_rollback_conflict_resolution"
}), Tr = Object.freeze({
  TIMELINE_INSPECT: "ovs_timeline_inspect",
  PROPOSE_TIMELINE_EDIT: "ovs_propose_timeline_edit"
}), Er = Object.freeze({
  SELECT_SHOT_MODEL: "ovs_select_shot_model"
});
Object.freeze({
  ...wr,
  ...Tr,
  ...Er,
  ...mo
});
const Ar = "1.0.0", Cr = Ce([
  "local_aerender",
  "native_motion_webgpu",
  "ai_vfx_and_ffmpeg",
  "remote_ae_node"
]), Oi = Ce([
  "mogrt",
  "aep",
  "lottie_json",
  "ovs_native_template"
]), Rr = Ce([
  "ready",
  "not_installed",
  "binary_not_executable",
  "unsupported_platform"
]);
Ce([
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
const Or = Ce([
  "text",
  "color",
  "number",
  "boolean",
  "media"
]), Ni = nn([
  U(),
  q().finite(),
  Me()
]), Nr = de({
  id: U().min(1),
  name: U().min(1),
  kind: Or,
  defaultValue: Ni,
  required: Me().default(!1),
  min: q().finite().optional(),
  max: q().finite().optional(),
  description: U().optional()
}), $i = de({
  id: U().min(1),
  name: U().min(1),
  format: Oi,
  requiredPlugins: le(U().min(1)).default([]),
  params: le(Nr).default([]),
  sourcePath: U().min(1).optional(),
  compName: U().min(1).optional(),
  width: q().int().positive().default(1920),
  height: q().int().positive().default(1080),
  fps: q().finite().positive().default(24),
  durationSec: q().finite().positive().default(5)
}), $r = de({
  status: Rr,
  platform: U().min(1),
  aerenderPath: U().min(1).nullable(),
  version: U().min(1).nullable(),
  installedPlugins: le(U().min(1)).default([]),
  probeDurationMs: q().finite().nonnegative(),
  diagnostics: Sn(
    U(),
    nn([U(), q().finite(), Me(), yi()])
  ).default({})
}), Pr = /^[A-Z][A-Z0-9_]{1,127}$/;
function Fr(t) {
  const e = t.trim();
  if (e.length === 0 || /\s/.test(e))
    return !1;
  const n = /^(https?):\/\/([^/?#]+)(?:[/?#].*)?$/i.exec(e);
  if (!n)
    return !1;
  const a = n[2];
  return !(!a || a.includes("@"));
}
const Lr = de({
  endpoint: U().min(1).refine(Fr, {
    message: "Remote AE endpoint must be a valid http(s):// URL without embedded credentials"
  }),
  authTokenEnvVar: U().regex(
    Pr,
    "authTokenEnvVar must be an uppercase environment variable name (never a raw token value)"
  ).default("OVS_REMOTE_AE_TOKEN"),
  availablePlugins: le(U().min(1)).default([]),
  enabled: Me().default(!0),
  healthy: Me().optional(),
  timeoutMs: q().int().positive().max(6e5).default(3e4)
}), Dr = Ce([
  "exact_ae_render",
  "native_motion_exact",
  "native_motion_mapped_fallback",
  "ai_vfx_proxy",
  "mock_render"
]), Ft = de({
  compId: U().min(1),
  templateId: U().min(1),
  templateFormat: Oi,
  executionMode: Cr,
  fidelity: Dr,
  isMock: Me(),
  projectPath: U().min(1).optional(),
  compName: U().min(1).optional(),
  outputUri: U().min(1),
  paramValues: Sn(U(), Ni).default({}),
  renderedAt: U().min(1),
  warnings: le(U()).default([]),
  mappedParams: le(U()).optional(),
  unmappedParams: le(U()).optional()
});
class ct extends Error {
  code;
  retryable;
  details;
  remediationHints;
  cause;
  constructor(e, n, a = {}) {
    super(we(n)), this.name = "AeBridgeError", this.code = e, this.retryable = a.retryable ?? (e === "REMOTE_AE_NODE_UNREACHABLE" || e === "AE_RENDER_TIMEOUT"), this.details = ga(a.details), this.remediationHints = Object.freeze(
      (a.remediationHints ?? []).map((i) => we(i))
    ), a.cause !== void 0 && (this.cause = a.cause);
  }
}
function Ba(t) {
  return t.trim().toLowerCase().replace(/\s+/g, " ");
}
function Rn(t, e) {
  if (t.length === 0)
    return [];
  const n = new Set(e.map(Ba)), a = [], i = /* @__PURE__ */ new Set();
  for (const o of t) {
    const r = Ba(o);
    !r || i.has(r) || (i.add(r), n.has(r) || a.push(o.trim()));
  }
  return a;
}
function Ur(t) {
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
function za() {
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
function Br(t) {
  const e = $i.parse(t.template), n = $r.parse(t.hostDiscovery), a = t.remoteNode ? Lr.parse(t.remoteNode) : null, i = n.status === "ready" && n.aerenderPath !== null, o = !!(a && a.enabled && a.healthy !== !1), r = e.requiredPlugins, s = i ? Rn(r, n.installedPlugins) : [...r], c = o ? Rn(r, a?.availablePlugins ?? []) : [...r], d = i && s.length === 0, u = o && c.length === 0;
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
    if (d)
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
    const m = i ? s : o ? c : Rn(r, []);
    return Object.freeze({
      canExecute: !1,
      selectedMode: null,
      fidelity: null,
      diagnosticCode: "AE_PROPRIETARY_PLUGIN_REQUIRED",
      reason: `Template '${e.name}' requires proprietary After Effects plugin(s) [${m.join(", ")}] unavailable on local or remote AE hosts. Execution blocked to prevent silent black frames.`,
      missingPlugins: Object.freeze(m),
      remediationOptions: Ur(m),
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
    remediationOptions: za(),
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
    remediationOptions: za(),
    warnings: Object.freeze([])
  });
}
function me(t) {
  return Object.freeze(t);
}
const zr = Object.freeze([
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
      me({
        id: "headline",
        name: "Headline Text",
        kind: "text",
        defaultValue: "BUILT FOR SPEED",
        required: !0
      }),
      me({
        id: "subheadline",
        name: "Subheadline Text",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !1
      }),
      me({
        id: "primaryColor",
        name: "Headline Color",
        kind: "color",
        defaultValue: "#F8FAFC",
        required: !1
      }),
      me({
        id: "accentColor",
        name: "Accent Bar Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      me({
        id: "fontSize",
        name: "Headline Size (px)",
        kind: "number",
        defaultValue: 92,
        required: !1,
        min: 24,
        max: 240
      }),
      me({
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
      me({
        id: "speakerName",
        name: "Speaker Name",
        kind: "text",
        defaultValue: "ALEX CHEN",
        required: !0
      }),
      me({
        id: "speakerRole",
        name: "Title / Role",
        kind: "text",
        defaultValue: "HEAD OF PRODUCT DESIGN",
        required: !1
      }),
      me({
        id: "brandColor",
        name: "Brand Accent Color",
        kind: "color",
        defaultValue: "#A78BFA",
        required: !1
      }),
      me({
        id: "textColor",
        name: "Text Color",
        kind: "color",
        defaultValue: "#EEF2FF",
        required: !1
      }),
      me({
        id: "offsetX",
        name: "Horizontal Inset (px)",
        kind: "number",
        defaultValue: 96,
        required: !1,
        min: 0,
        max: 600
      }),
      me({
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
      me({
        id: "featureTitle",
        name: "Feature Title",
        kind: "text",
        defaultValue: "ANODIZED TITANIUM SHELL",
        required: !0
      }),
      me({
        id: "badgeLabel",
        name: "Badge Tag",
        kind: "text",
        defaultValue: "NEW",
        required: !1
      }),
      me({
        id: "accentColor",
        name: "Callout Accent Color",
        kind: "color",
        defaultValue: "#34D399",
        required: !1
      }),
      me({
        id: "anchorX",
        name: "Target X (0-1)",
        kind: "number",
        defaultValue: 0.62,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      me({
        id: "anchorY",
        name: "Target Y (0-1)",
        kind: "number",
        defaultValue: 0.42,
        required: !1,
        min: 0.05,
        max: 0.95
      }),
      me({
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
      me({
        id: "metricTarget",
        name: "Metric Value",
        kind: "number",
        defaultValue: 10,
        required: !0,
        min: 0,
        max: 1e6
      }),
      me({
        id: "metricSuffix",
        name: "Metric Suffix",
        kind: "text",
        defaultValue: "x FASTER",
        required: !1
      }),
      me({
        id: "metricLabel",
        name: "Metric Subtitle",
        kind: "text",
        defaultValue: "REAL-TIME WEBGPU RENDER",
        required: !1
      }),
      me({
        id: "accentColor",
        name: "Badge Accent Color",
        kind: "color",
        defaultValue: "#FBBF24",
        required: !1
      }),
      me({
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
      me({
        id: "primaryColor",
        name: "Primary Sweep Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !0
      }),
      me({
        id: "secondaryColor",
        name: "Secondary Sweep Color",
        kind: "color",
        defaultValue: "#0F172A",
        required: !1
      }),
      me({
        id: "brandMarkText",
        name: "Center Sweep Label",
        kind: "text",
        defaultValue: "ORCA",
        required: !1
      }),
      me({
        id: "stripeWidthRatio",
        name: "Lead Stripe Ratio",
        kind: "number",
        defaultValue: 0.18,
        required: !1,
        min: 0.05,
        max: 0.5
      }),
      me({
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
      me({
        id: "brandName",
        name: "Brand Wordmark",
        kind: "text",
        defaultValue: "ORCA VIDEO STUDIO",
        required: !0
      }),
      me({
        id: "ctaText",
        name: "Call To Action",
        kind: "text",
        defaultValue: "START CREATING TODAY",
        required: !1
      }),
      me({
        id: "primaryColor",
        name: "Primary Brand Color",
        kind: "color",
        defaultValue: "#38BDF8",
        required: !1
      }),
      me({
        id: "backgroundColor",
        name: "Slate Backdrop Color",
        kind: "color",
        defaultValue: "#0C0E13",
        required: !1
      }),
      me({
        id: "logoMediaUri",
        name: "Logo Asset URI",
        kind: "media",
        defaultValue: "ovs://media/brand-logo.png",
        required: !1
      }),
      me({
        id: "solidBackdrop",
        name: "Opaque Endcard Backdrop",
        kind: "boolean",
        defaultValue: !0,
        required: !1
      })
    ])
  })
]);
function Pi(t) {
  return zr.find((e) => e.id === t);
}
function Ie(t, e = { r: 255, g: 255, b: 255, a: 255 }) {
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
function ze(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Va(t) {
  return 1 - (1 - ze(t)) ** 3;
}
function Vr(t) {
  const e = ze(t);
  return e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function On(t, e, n, a) {
  const i = ze(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function Fi(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = ze(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            On(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && On(a, (l * t + h) * 4, i.color, o);
          }
      } else if (i.kind === "text") {
        const r = i.text;
        if (r.length === 0) continue;
        const s = Math.max(2, Math.round(i.fontSize * 0.55)), c = Math.max(3, Math.round(i.fontSize * 0.8)), d = r.length * s;
        let u = i.x;
        i.align === "center" ? u = i.x - d / 2 : i.align === "right" && (u = i.x - d);
        for (let m = 0; m < r.length; m++) {
          const l = r.charCodeAt(m);
          if (l === 32) continue;
          const h = Math.max(0, Math.floor(u + m * s)), f = Math.min(t, Math.ceil(u + m * s + Math.max(1, s - 1))), b = l % 3, g = Math.max(0, Math.floor(i.y - c + b)), S = Math.min(e, Math.ceil(i.y));
          for (let I = g; I < S; I++)
            for (let p = h; p < f; p++)
              (p - h + (I - g) + l) % 5 !== 0 && On(a, (I * t + p) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function jr(t, e) {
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
function Hr(t) {
  const e = Pi(t.templateId);
  if (!e)
    throw new ct(
      "TEMPLATE_NOT_FOUND",
      `Unknown Tier 2 native motion template '${t.templateId}'`,
      { details: { templateId: t.templateId } }
    );
  const n = Math.max(16, Math.round(t.width ?? e.width)), a = Math.max(16, Math.round(t.height ?? e.height)), i = t.fps ?? e.fps, o = t.durationSec ?? e.durationSec, r = Math.max(1, Math.round(i * o)), s = Math.max(0, Math.min(r - 1, Math.floor(t.frameIndex))), c = s / i, d = r > 1 ? s / (r - 1) : 1, u = Va(Math.min(1, d / 0.25)), m = jr(e, t.params), l = n / 1920, h = a / 1080, f = [];
  switch (e.id) {
    case "ovs_tpl_kinetic_title": {
      const g = String(m.headline ?? ""), S = String(m.subheadline ?? ""), I = Ie(String(m.primaryColor ?? "#F8FAFC")), p = Ie(String(m.accentColor ?? "#38BDF8")), x = Number(m.fontSize ?? 92) * h;
      !!(m.transparentBg ?? !0) || f.push({
        kind: "rect",
        id: "bg",
        x: 0,
        y: 0,
        width: n,
        height: a,
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: 1
      });
      const $ = Math.round(n * 0.42 * u);
      f.push({
        kind: "rect",
        id: "accent_bar",
        x: Math.round((n - $) / 2),
        y: Math.round(a * 0.52),
        width: $,
        height: Math.max(2, Math.round(10 * h)),
        color: p,
        opacity: u
      }), f.push({
        kind: "text",
        id: "headline",
        text: g,
        x: n / 2,
        y: Math.round(a * 0.48 + (1 - u) * 40 * h),
        fontSize: x,
        color: I,
        opacity: u,
        align: "center"
      }), S.length > 0 && f.push({
        kind: "text",
        id: "subheadline",
        text: S,
        x: n / 2,
        y: Math.round(a * 0.62),
        fontSize: Math.max(8, x * 0.38),
        color: p,
        opacity: Va(Math.max(0, (d - 0.1) / 0.25)),
        align: "center"
      });
      break;
    }
    case "ovs_tpl_brand_lower_third": {
      const g = String(m.speakerName ?? ""), S = String(m.speakerRole ?? ""), I = Ie(String(m.brandColor ?? "#A78BFA")), p = Ie(String(m.textColor ?? "#EEF2FF")), x = Number(m.offsetX ?? 96) * l, C = !!(m.showAccentRail ?? !0), $ = Math.round(n * 0.38 * u), _ = Math.max(12, Math.round(a * 0.14)), R = Math.round(a * 0.78);
      f.push({
        kind: "rect",
        id: "plate",
        x,
        y: R,
        width: $,
        height: _,
        color: { r: 20, g: 24, b: 33, a: 230 },
        opacity: u
      }), C && f.push({
        kind: "rect",
        id: "rail",
        x,
        y: R,
        width: Math.max(2, Math.round(12 * l)),
        height: _,
        color: I,
        opacity: u
      }), f.push({
        kind: "text",
        id: "speaker_name",
        text: g,
        x: x + Math.round(32 * l),
        y: R + Math.round(_ * 0.48),
        fontSize: Math.max(8, 42 * h),
        color: p,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "speaker_role",
        text: S,
        x: x + Math.round(32 * l),
        y: R + Math.round(_ * 0.82),
        fontSize: Math.max(6, 24 * h),
        color: I,
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_product_callout": {
      const g = String(m.featureTitle ?? ""), S = String(m.badgeLabel ?? ""), I = Ie(String(m.accentColor ?? "#34D399")), p = Math.round(Number(m.anchorX ?? 0.62) * n), x = Math.round(Number(m.anchorY ?? 0.42) * a);
      if (!!(m.showPulse ?? !0)) {
        const R = 1 + 0.35 * Math.sin(d * Math.PI * 4);
        f.push({
          kind: "circle",
          id: "pulse_ring",
          cx: p,
          cy: x,
          radius: Math.max(3, 24 * h * R),
          color: I,
          opacity: 0.35 * u
        });
      }
      f.push({
        kind: "circle",
        id: "target_dot",
        cx: p,
        cy: x,
        radius: Math.max(2, 10 * h),
        color: I,
        opacity: u
      });
      const $ = Math.min(n - Math.round(n * 0.3), p + Math.round(36 * l)), _ = Math.max(8, x - Math.round(44 * h));
      f.push({
        kind: "rect",
        id: "callout_box",
        x: $,
        y: _,
        width: Math.max(20, Math.round(n * 0.28 * u)),
        height: Math.max(12, Math.round(88 * h)),
        color: { r: 15, g: 23, b: 42, a: 235 },
        opacity: u
      }), f.push({
        kind: "text",
        id: "callout_badge",
        text: S,
        x: $ + Math.round(18 * l),
        y: _ + Math.round(32 * h),
        fontSize: Math.max(6, 20 * h),
        color: I,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "callout_title",
        text: g,
        x: $ + Math.round(18 * l),
        y: _ + Math.round(68 * h),
        fontSize: Math.max(7, 26 * h),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_kpi_badge": {
      const g = Number(m.metricTarget ?? 10), S = String(m.metricSuffix ?? ""), I = String(m.metricLabel ?? ""), p = Ie(String(m.accentColor ?? "#FBBF24")), C = !!(m.animateCountUp ?? !0) ? Math.round(g * u) : g, $ = Math.round(n * 0.32), _ = Math.round(a * 0.22), R = Math.round(n * 0.08), T = Math.round(a * 0.12);
      f.push({
        kind: "rect",
        id: "kpi_card",
        x: R,
        y: T,
        width: $,
        height: _,
        color: { r: 20, g: 24, b: 33, a: 240 },
        opacity: u
      }), f.push({
        kind: "rect",
        id: "kpi_top_bar",
        x: R,
        y: T,
        width: Math.round($ * u),
        height: Math.max(2, Math.round(8 * h)),
        color: p,
        opacity: 1
      }), f.push({
        kind: "text",
        id: "kpi_value",
        text: `${C}${S}`,
        x: R + Math.round(28 * l),
        y: T + Math.round(_ * 0.56),
        fontSize: Math.max(10, 64 * h),
        color: p,
        opacity: u,
        align: "left"
      }), f.push({
        kind: "text",
        id: "kpi_label",
        text: I,
        x: R + Math.round(28 * l),
        y: T + Math.round(_ * 0.84),
        fontSize: Math.max(6, 24 * h),
        color: { r: 238, g: 242, b: 255, a: 255 },
        opacity: u,
        align: "left"
      });
      break;
    }
    case "ovs_tpl_brand_wipe": {
      const g = Ie(String(m.primaryColor ?? "#38BDF8")), S = Ie(String(m.secondaryColor ?? "#0F172A")), I = String(m.brandMarkText ?? "ORCA"), p = Number(m.stripeWidthRatio ?? 0.18), x = !!(m.reverseDirection ?? !1), C = Vr(d), $ = n * (1 + p), _ = x ? n - C * $ : C * $ - n * p, R = Math.max(4, Math.round(n * p));
      f.push({
        kind: "rect",
        id: "wipe_secondary",
        x: Math.round(_ - (x ? -R : n * 0.45)),
        y: 0,
        width: Math.round(n * 0.45),
        height: a,
        color: S,
        opacity: 0.95
      }), f.push({
        kind: "rect",
        id: "wipe_primary",
        x: Math.round(_),
        y: 0,
        width: R,
        height: a,
        color: g,
        opacity: 1
      }), I.length > 0 && d >= 0.25 && d <= 0.75 && f.push({
        kind: "text",
        id: "wipe_label",
        text: I,
        x: n / 2,
        y: a * 0.54,
        fontSize: Math.max(10, 72 * h),
        color: { r: 255, g: 255, b: 255, a: 255 },
        opacity: 1 - Math.abs(d - 0.5) * 4,
        align: "center"
      });
      break;
    }
    case "ovs_tpl_logo_endcard": {
      const g = String(m.brandName ?? ""), S = String(m.ctaText ?? ""), I = Ie(String(m.primaryColor ?? "#38BDF8")), p = Ie(String(m.backgroundColor ?? "#0C0E13"));
      !!(m.solidBackdrop ?? !0) && f.push({
        kind: "rect",
        id: "endcard_bg",
        x: 0,
        y: 0,
        width: n,
        height: a,
        color: p,
        opacity: 1
      }), f.push({
        kind: "circle",
        id: "logo_emblem",
        cx: n / 2,
        cy: a * 0.36,
        radius: Math.max(6, 56 * h * u),
        color: I,
        opacity: u
      }), f.push({
        kind: "text",
        id: "brand_wordmark",
        text: g,
        x: n / 2,
        y: a * 0.56,
        fontSize: Math.max(10, 68 * h),
        color: { r: 248, g: 250, b: 252, a: 255 },
        opacity: u,
        align: "center"
      });
      const C = Math.round(n * 0.28), $ = Math.max(10, Math.round(64 * h));
      f.push({
        kind: "rect",
        id: "cta_pill",
        x: Math.round((n - C) / 2),
        y: Math.round(a * 0.66),
        width: C,
        height: $,
        color: I,
        opacity: u
      }), f.push({
        kind: "text",
        id: "cta_text",
        text: S,
        x: n / 2,
        y: Math.round(a * 0.66 + $ * 0.7),
        fontSize: Math.max(6, 26 * h),
        color: { r: 12, g: 14, b: 19, a: 255 },
        opacity: u,
        align: "center"
      });
      break;
    }
  }
  const b = Fi(n, a, f);
  return Object.freeze({
    templateId: e.id,
    frameIndex: s,
    totalFrames: r,
    timeSec: c,
    progress: d,
    width: n,
    height: a,
    alphaMode: "straight",
    rgba: b,
    drawOps: Object.freeze(f),
    resolvedParams: Object.freeze(m)
  });
}
function Bl(t, e) {
  t.clearRect(0, 0, e.width, e.height);
  for (const n of e.drawOps) {
    if (t.save(), t.globalAlpha = ze(n.opacity), t.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(n.color.a / 255).toFixed(3)})`, n.kind === "rect")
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
function _e(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) ? t : null;
}
function vn(t) {
  if (!Array.isArray(t) || t.length < 3) return;
  const e = t.slice(0, 3).map((o) => Number(o));
  return e.some((o) => !Number.isFinite(o)) ? void 0 : `#${(Math.max(...e) <= 1 ? e.map((o) => Math.round(ze(o) * 255)) : e.map((o) => Math.max(0, Math.min(255, Math.round(o))))).map((o) => o.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function yn(t) {
  const e = _e(t);
  if (!e) return;
  const n = Array.isArray(e.x) ? Number(e.x[0]) : Number(e.x), a = Array.isArray(e.y) ? Number(e.y[0]) : Number(e.y);
  if (!(!Number.isFinite(n) || !Number.isFinite(a)))
    return { x: ze(n), y: a };
}
function ja(t, e, n) {
  const a = 1 - t;
  return 3 * a * a * t * e + 3 * a * t * t * n + t * t * t;
}
function Li(t, e, n) {
  const a = ze(t);
  if (!e || !n) return a;
  const i = ze(e.x), o = e.y, r = ze(n.x), s = n.y;
  if (Math.abs(i - o) < 1e-6 && Math.abs(r - s) < 1e-6)
    return a;
  let c = 0, d = 1;
  for (let u = 0; u < 16; u++) {
    const m = (c + d) * 0.5;
    ja(m, i, r) < a ? c = m : d = m;
  }
  return ja((c + d) * 0.5, o, s);
}
function Zn(t, e) {
  const n = _e(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const o = n.k.map((r) => _e(r)).filter((r) => r !== null && typeof r.t == "number").map((r) => {
      const s = Array.isArray(r.s) ? Number(r.s[0]) : Number(r.s ?? e), c = r.e !== void 0 ? Array.isArray(r.e) ? Number(r.e[0]) : Number(r.e) : void 0, d = yn(r.o), u = yn(r.i), m = r.h === 1 || r.h === !0;
      return {
        t: Number(r.t),
        s: Number.isFinite(s) ? s : e,
        ...c !== void 0 && Number.isFinite(c) ? { e: c } : {},
        ...m ? { h: !0 } : {},
        ...d ? { o: d } : {},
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
function pn(t, e) {
  const n = _e(t);
  if (!n)
    return { animated: !1, staticValue: e, keyframes: [] };
  if (n.a === 1 && Array.isArray(n.k)) {
    const i = n.k.map((o) => _e(o)).filter((o) => o !== null && typeof o.t == "number").map((o) => {
      const r = Array.isArray(o.s) ? o.s : e, s = Array.isArray(o.e) ? o.e : void 0, c = Number(r[0] ?? e[0]), d = Number(r[1] ?? e[1]), u = [
        Number.isFinite(c) ? c : e[0],
        Number.isFinite(d) ? d : e[1]
      ];
      let m;
      if (s) {
        const b = Number(s[0] ?? u[0]), g = Number(s[1] ?? u[1]);
        m = [Number.isFinite(b) ? b : u[0], Number.isFinite(g) ? g : u[1]];
      }
      const l = yn(o.o), h = yn(o.i), f = o.h === 1 || o.h === !0;
      return {
        t: Number(o.t),
        s: u,
        ...m ? { e: m } : {},
        ...f ? { h: !0 } : {},
        ...l ? { o: l } : {},
        ...h ? { i: h } : {}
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
function Ot(t, e) {
  return pn(t, e).staticValue;
}
function cn(t, e) {
  return Zn(t, e).staticValue;
}
function Di(t, e = "Group") {
  if (!Array.isArray(t)) return [];
  const n = [], a = [];
  let i, o = 1, r, s = 0, c = 1, d = [0, 0], u = [100, 100];
  for (const m of t) {
    const l = _e(m);
    if (!l) continue;
    const h = l.ty, f = typeof l.nm == "string" && l.nm.length > 0 ? l.nm : e;
    if (h === "gr" && Array.isArray(l.it))
      n.push(...Di(l.it, f));
    else if (h === "rc")
      a.push({
        kind: "rect",
        name: f,
        position: Ot(l.p, [0, 0]),
        size: Ot(l.s, [120, 80]),
        roundness: cn(l.r, 0)
      });
    else if (h === "el")
      a.push({
        kind: "ellipse",
        name: f,
        position: Ot(l.p, [0, 0]),
        size: Ot(l.s, [100, 100])
      });
    else if (h === "sh") {
      const b = _e(l.ks), g = _e(b?.k), S = Array.isArray(g?.v) ? g.v : [], I = [];
      for (const p of S)
        if (Array.isArray(p) && p.length >= 2) {
          const x = Number(p[0]), C = Number(p[1]);
          Number.isFinite(x) && Number.isFinite(C) && I.push([x, C]);
        }
      I.length >= 2 && a.push({
        kind: "path",
        name: f,
        vertices: I,
        closed: !!(g?.c ?? !0)
      });
    } else if (h === "fl") {
      const b = _e(l.c);
      if (b && Array.isArray(b.k)) {
        const g = vn(b.k);
        g && (i = g);
      }
      o = ze(cn(l.o, 100) / 100);
    } else if (h === "st") {
      const b = _e(l.c);
      if (b && Array.isArray(b.k)) {
        const g = vn(b.k);
        g && (r = g);
      }
      s = Math.max(1, cn(l.w, 2)), c = ze(cn(l.o, 100) / 100);
    } else h === "tr" && (d = Ot(l.p, [0, 0]), u = Ot(l.s, [100, 100]));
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
      offset: d,
      scale: u
    })
  ), n;
}
function Ui(t) {
  if (Array.isArray(t))
    for (const e of t) {
      const n = _e(e);
      if (n) {
        if (n.ty === "fl" || n.ty === "st") {
          const a = _e(n.c);
          if (a && Array.isArray(a.k)) {
            const i = vn(a.k);
            if (i) return i;
          }
        }
        if (n.ty === "gr" && Array.isArray(n.it)) {
          const a = Ui(n.it);
          if (a) return a;
        }
      }
    }
}
function Gr(t) {
  let e;
  if (typeof t == "string")
    try {
      e = JSON.parse(t);
    } catch (m) {
      throw new ct(
        "LOTTIE_PARSE_ERROR",
        `Invalid Lottie JSON syntax: ${m instanceof Error ? m.message : String(m)}`,
        { cause: m }
      );
    }
  else
    e = t;
  const n = _e(e);
  if (!n)
    throw new ct(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must be a JSON object"
    );
  const a = Number(n.w), i = Number(n.h), o = Number(n.fr), r = Number(n.ip ?? 0), s = Number(n.op);
  if (!Number.isFinite(a) || a <= 0 || !Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o <= 0 || !Number.isFinite(s) || s <= r)
    throw new ct(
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
    throw new ct(
      "LOTTIE_PARSE_ERROR",
      "Lottie document must contain a 'layers' array"
    );
  const c = [], d = [], u = [];
  for (let m = 0; m < n.layers.length; m++) {
    const l = _e(n.layers[m]);
    if (!l) continue;
    const h = typeof l.ind == "number" ? l.ind : m + 1, f = typeof l.nm == "string" && l.nm.trim().length > 0 ? l.nm : `Layer ${h}`, b = l.ty, g = b === 1 ? "solid" : b === 3 ? "null" : b === 4 ? "shape" : b === 5 ? "text" : "other", S = _e(l.ks) ?? {}, I = Zn(S.o, 100), p = pn(S.p, [a / 2, i / 2]), x = pn(S.s, [100, 100]), C = Zn(S.r, 0), $ = pn(S.a, [0, 0]);
    let _, R, T, N, D, k;
    if (g === "solid")
      typeof l.sc == "string" && (T = l.sc, u.push(f)), N = typeof l.sw == "number" ? l.sw : a, D = typeof l.sh == "number" ? l.sh : i;
    else if (g === "shape")
      k = Di(l.shapes, f), T = Ui(l.shapes), T && u.push(f);
    else if (g === "text") {
      const v = _e(l.t), P = _e(v?.d), E = Array.isArray(P?.k) ? P.k : [], M = _e(E[0]), A = _e(M?.s);
      A && (typeof A.t == "string" && (_ = A.t, d.push(f)), typeof A.s == "number" && A.s > 0 && (R = A.s), T = vn(A.fc) ?? "#FFFFFF", u.push(f));
    }
    c.push(
      Object.freeze({
        ind: h,
        name: f,
        kind: g,
        inPoint: typeof l.ip == "number" ? l.ip : r,
        outPoint: typeof l.op == "number" ? l.op : s,
        opacity: I,
        position: p,
        scale: x,
        rotation: C,
        anchor: $,
        ...k && k.length > 0 ? { shapeGroups: k } : {},
        ..._ !== void 0 ? { text: _ } : {},
        ...R !== void 0 ? { fontSize: R } : {},
        ...T !== void 0 ? { colorHex: T } : {},
        ...N !== void 0 ? { solidWidth: N } : {},
        ...D !== void 0 ? { solidHeight: D } : {}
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
    editableTextLayers: Object.freeze([...new Set(d)]),
    editableColorLayers: Object.freeze([...new Set(u)])
  });
}
function Ha(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = Li(c, o.o, o.i), u = o.e ?? r.s;
      return o.s + (u - o.s) * d;
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function Nn(t, e) {
  if (!t.animated || t.keyframes.length === 0)
    return t.staticValue;
  const n = t.keyframes[0];
  if (e <= n.t) return n.s;
  for (let i = 0; i < t.keyframes.length - 1; i++) {
    const o = t.keyframes[i], r = t.keyframes[i + 1];
    if (e >= o.t && e < r.t) {
      if (o.h) return o.s;
      const s = r.t - o.t, c = s > 0 ? (e - o.t) / s : 1, d = Li(c, o.o, o.i), u = o.e ?? r.s;
      return [
        o.s[0] + (u[0] - o.s[0]) * d,
        o.s[1] + (u[1] - o.s[1]) * d
      ];
    }
  }
  const a = t.keyframes[t.keyframes.length - 1];
  return a.e ?? a.s;
}
function Nt(t, e, n, a, i, o, r, s, c) {
  const d = (t - i) * r, u = (e - o) * s, m = Math.cos(c), l = Math.sin(c);
  return [n + d * m - u * l, a + d * l + u * m];
}
function Wr(t, e, n = {}) {
  const a = Math.max(16, Math.round(n.width ?? t.width)), i = Math.max(16, Math.round(n.height ?? t.height)), o = a / t.width, r = i / t.height, s = Math.max(t.inPoint, Math.min(t.outPoint, e)), c = [], d = [];
  for (let m = t.layers.length - 1; m >= 0; m--) {
    const l = t.layers[m], h = s >= l.inPoint && s < l.outPoint, f = ze(Ha(l.opacity, s) / 100), b = Nn(l.position, s), g = Nn(l.scale, s), S = Ha(l.rotation, s), I = Nn(l.anchor, s), p = n.textOverrides?.[l.name], x = n.colorOverrides?.[l.name], C = p ?? l.text, $ = Ie(x ?? l.colorHex ?? "#FFFFFF");
    if (c.push(
      Object.freeze({
        name: l.name,
        kind: l.kind,
        visible: h,
        opacity: f,
        position: b,
        scale: g,
        rotationDeg: S,
        anchor: I,
        ...C !== void 0 ? { text: C } : {},
        color: $
      })
    ), !h || f <= 0) continue;
    const _ = b[0] * o, R = b[1] * r, T = I[0] * o, N = I[1] * r, D = Math.max(0.05, g[0] / 100), k = Math.max(0.05, g[1] / 100), v = S * Math.PI / 180;
    if (l.kind === "solid") {
      const P = (l.solidWidth ?? t.width) * o * D, E = (l.solidHeight ?? t.height) * r * k, [M, A] = Nt(0, 0, _, R, T, N, D, k, v);
      d.push({
        kind: "rect",
        id: `lottie_${l.ind}`,
        x: M - P / 2,
        y: A - E / 2,
        width: P,
        height: E,
        color: $,
        opacity: f
      });
    } else if (l.kind === "shape")
      if (l.shapeGroups && l.shapeGroups.length > 0) {
        let P = 0;
        for (const E of l.shapeGroups) {
          const M = E.offset[0] * o, A = E.offset[1] * r, y = D * Math.max(0.05, E.scale[0] / 100), w = k * Math.max(0.05, E.scale[1] / 100), O = x ? $ : Ie(E.fillHex ?? E.strokeHex ?? l.colorHex ?? "#FFFFFF"), L = f * (E.fillHex ? E.fillOpacity : E.strokeOpacity);
          for (const F of E.items)
            if (P += 1, F.kind === "rect") {
              const [B, V] = Nt(
                M + F.position[0] * o,
                A + F.position[1] * r,
                _,
                R,
                T,
                N,
                y,
                w,
                v
              ), J = Math.max(2, F.size[0] * o * y), K = Math.max(2, F.size[1] * r * w);
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_rc_${P}`,
                x: B - J / 2,
                y: V - K / 2,
                width: J,
                height: K,
                color: O,
                opacity: L,
                cornerRadius: F.roundness * Math.min(o, r)
              });
            } else if (F.kind === "ellipse") {
              const [B, V] = Nt(
                M + F.position[0] * o,
                A + F.position[1] * r,
                _,
                R,
                T,
                N,
                y,
                w,
                v
              ), J = Math.max(
                2,
                (F.size[0] * o * y + F.size[1] * r * w) / 4
              );
              d.push({
                kind: "circle",
                id: `lottie_${l.ind}_el_${P}`,
                cx: B,
                cy: V,
                radius: J,
                color: O,
                opacity: L
              });
            } else if (F.kind === "path" && F.vertices.length >= 2) {
              let B = 1 / 0, V = 1 / 0, J = -1 / 0, K = -1 / 0;
              for (const [ge, z] of F.vertices) {
                const [X, Y] = Nt(
                  M + ge * o,
                  A + z * r,
                  _,
                  R,
                  T,
                  N,
                  y,
                  w,
                  v
                );
                B = Math.min(B, X), V = Math.min(V, Y), J = Math.max(J, X), K = Math.max(K, Y);
              }
              d.push({
                kind: "rect",
                id: `lottie_${l.ind}_sh_${P}`,
                x: B,
                y: V,
                width: Math.max(2, J - B),
                height: Math.max(2, K - V),
                color: O,
                opacity: L
              });
            }
        }
      } else {
        const P = Math.max(8, t.width * 0.25 * o * D), E = Math.max(8, t.height * 0.12 * r * k), [M, A] = Nt(0, 0, _, R, T, N, D, k, v);
        d.push({
          kind: "rect",
          id: `lottie_${l.ind}`,
          x: M - P / 2,
          y: A - E / 2,
          width: P,
          height: E,
          color: $,
          opacity: f
        });
      }
    else if (l.kind === "text" && C !== void 0) {
      const [P, E] = Nt(0, 0, _, R, T, N, D, k, v);
      d.push({
        kind: "text",
        id: `lottie_${l.ind}`,
        text: C,
        x: P,
        y: E,
        fontSize: Math.max(8, (l.fontSize ?? 48) * r * k),
        color: $,
        opacity: f,
        align: "center"
      });
    }
  }
  const u = Fi(a, i, d);
  return Object.freeze({
    name: t.name,
    frameIndex: s,
    timeSec: (s - t.inPoint) / t.frameRate,
    width: a,
    height: i,
    alphaMode: "straight",
    layers: Object.freeze(c),
    drawOps: Object.freeze(d),
    rgba: u
  });
}
const Xr = [
  "kinetic_title",
  "glass_lower_third",
  "product_callout_pin",
  "kpi_counter_bar",
  "social_hook_badge",
  "geometric_wipe_card",
  "bold_cta_endcard",
  "beat_caption_highlight"
], qr = Ce(
  Xr
), $n = U().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be a 6-digit hex string like #38BDF8"), Bi = de({
  title: U().trim().min(1).max(120).default("BUILT FOR CREATORS"),
  subtitle: U().trim().max(160).default("ORCA VIDEO STUDIO"),
  accentColor: $n.default("#38BDF8"),
  textColor: $n.default("#F8FAFC"),
  backdropColor: $n.default("#0F172A"),
  kpiValue: q().finite().min(0).max(1e6).default(98),
  kpiSuffix: U().trim().max(24).default("%"),
  progress: q().finite().min(0).max(1).default(0.86),
  badgeLabel: U().trim().max(40).default("NEW"),
  ctaText: U().trim().max(64).default("立即体验"),
  anchorX: q().finite().min(0.08).max(0.92).default(0.58),
  anchorY: q().finite().min(0.12).max(0.88).default(0.42),
  captionWords: le(U().trim().min(1).max(32)).min(1).max(12).default(["AI", "一键", "电影级", "商业成片"]),
  durationSec: q().finite().min(0.5).max(30).default(3),
  transparentBg: Me().default(!0)
}).strict();
function mt(t) {
  return Object.freeze(Bi.parse(t));
}
const ya = Object.freeze([
  Object.freeze({
    id: "kinetic_title",
    nameZh: "动态排版主标题",
    nameEn: "Kinetic Typography Hero Title",
    category: "typography",
    descriptionZh: "商业级动态入场主标题 + 品牌流光强调条（Straight-Alpha）",
    descriptionEn: "High-impact kinetic hero headline with animated accent rail.",
    defaultParams: mt({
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
    defaultParams: mt({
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
    defaultParams: mt({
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
    defaultParams: mt({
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
    defaultParams: mt({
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
    defaultParams: mt({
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
    defaultParams: mt({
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
    defaultParams: mt({
      title: "逐词高亮花字",
      captionWords: ["AI", "一键", "电影级", "商业成片"],
      accentColor: "#F59E0B",
      textColor: "#FFFFFF",
      durationSec: 2.4
    })
  })
]), Yr = new Map(ya.map((t) => [t.id, t]));
function zl() {
  return ya;
}
function Kr(t) {
  return Yr.get(t) ?? ya[0];
}
function bt(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Pn(t, e, n, a) {
  const i = bt(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) {
    t[e] = 0, t[e + 1] = 0, t[e + 2] = 0, t[e + 3] = 0;
    return;
  }
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function Zr(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = bt(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            Pn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && Pn(a, (l * t + h) * 4, i.color, o);
          }
      } else if (i.kind === "text") {
        const r = i.text;
        if (r.length === 0) continue;
        const s = Math.max(2, Math.round(i.fontSize * 0.54)), c = Math.max(3, Math.round(i.fontSize * 0.78)), d = r.length * s;
        let u = i.x;
        i.align === "center" ? u = i.x - d / 2 : i.align === "right" && (u = i.x - d);
        for (let m = 0; m < r.length; m++) {
          const l = r.charCodeAt(m);
          if (l === 32) continue;
          const h = Math.max(0, Math.floor(u + m * s)), f = Math.min(
            i.bounds ? Math.min(t, i.bounds.x + i.bounds.width) : t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), b = l % 3, g = Math.max(0, Math.floor(i.y - c + b)), S = Math.min(e, Math.ceil(i.y));
          for (let I = g; I < S; I++)
            for (let p = h; p < f; p++)
              (p - h + (I - g) + l) % 5 !== 0 && Pn(a, (I * t + p) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function Jr(t) {
  const e = qr.parse(t.templateId), n = Kr(e), a = Bi.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = Math.max(32, Math.round(t.width)), o = Math.max(32, Math.round(t.height)), r = Math.max(500, Math.round(a.durationSec * 1e3)), s = Math.min(800, Math.round(r * 0.35)), c = Math.min(220, Math.round(r * 0.1)), d = Math.max(s, r - Math.min(350, Math.round(r * 0.15))), u = {
    intro: 0,
    subIntro: 0,
    slideOffset: 1,
    barProgress: 0,
    kpiCurrent: 0,
    pulseScale: 1,
    wipeSweep: 0,
    wordCursor: 0,
    outroOpacity: 1
  }, m = Po({ autoplay: !1 });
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
      duration: Math.max(100, r - d),
      ease: "linear"
    },
    d
  );
  const l = Ie(a.accentColor), h = Ie(a.textColor), f = Ie(a.backdropColor), b = i / 480, g = o / 270;
  return {
    templateId: e,
    params: a,
    width: i,
    height: o,
    seek(S) {
      const I = Number.isFinite(S) ? Math.max(0, Math.min(a.durationSec, S)) : 0, p = Math.round(I * 1e3);
      m.seek(p);
      const x = bt(u.intro), C = bt(u.subIntro), $ = bt(u.slideOffset), _ = bt(u.barProgress), R = Math.max(0, Math.round(u.kpiCurrent)), T = Number.isFinite(u.pulseScale) ? u.pulseScale : 1, N = bt(u.wipeSweep), D = Math.max(0, u.wordCursor), k = bt(u.outroOpacity), v = [];
      switch (a.transparentBg || v.push({
        kind: "rect",
        id: "bg_solid",
        x: 0,
        y: 0,
        width: i,
        height: o,
        color: f,
        opacity: 1
      }), e) {
        case "kinetic_title": {
          const E = Math.round(i * 0.48 * x);
          v.push({
            kind: "rect",
            id: "kt_plate",
            x: Math.round(i * 0.12),
            y: Math.round(o * 0.3),
            width: Math.round(i * 0.76),
            height: Math.round(o * 0.4),
            color: { r: f.r, g: f.g, b: f.b, a: 195 },
            opacity: x * k
          }), v.push({
            kind: "rect",
            id: "kt_bar",
            x: Math.round((i - E) / 2),
            y: Math.round(o * 0.53),
            width: E,
            height: Math.max(3, Math.round(4 * g)),
            color: l,
            opacity: x * k
          }), v.push({
            kind: "text",
            id: "kt_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.48 + $ * 22 * g),
            fontSize: Math.max(12, Math.round(28 * g)),
            color: h,
            opacity: x * k,
            align: "center"
          }), a.subtitle.length > 0 && v.push({
            kind: "text",
            id: "kt_subtitle",
            text: a.subtitle,
            x: i / 2,
            y: Math.round(o * 0.64),
            fontSize: Math.max(9, Math.round(12 * g)),
            color: l,
            opacity: C * k,
            align: "center"
          });
          break;
        }
        case "glass_lower_third": {
          const E = Math.round(24 * b - $ * 40 * b), M = Math.ceil(o * 0.56), A = Math.round(i * 0.56 * Math.max(0.2, x)), y = Math.floor(o * 0.74) - M, w = Math.max(5, Math.round(16 * b)), O = { x: E + w, y: M, width: Math.max(0, A - 2 * w), height: y };
          v.push({
            kind: "rect",
            id: "glt_glass",
            x: E,
            y: M,
            width: A,
            height: y,
            color: { r: 22, g: 28, b: 42, a: 215 },
            opacity: x * k
          }), v.push({
            kind: "rect",
            id: "glt_rail",
            x: E,
            y: M,
            width: Math.max(4, Math.round(6 * b)),
            height: y,
            color: l,
            opacity: x * k
          }), v.push({
            kind: "text",
            id: "glt_name",
            bounds: O,
            text: a.title,
            x: O.x,
            y: M + Math.round(y * 0.48),
            fontSize: Math.max(1, Math.round(16 * g)),
            color: h,
            opacity: x * k,
            align: "left"
          }), v.push({
            kind: "text",
            id: "glt_role",
            bounds: O,
            text: a.subtitle,
            x: O.x,
            y: M + Math.round(y * 0.8),
            fontSize: Math.max(1, Math.round(10 * g)),
            color: l,
            opacity: C * k,
            align: "left"
          });
          break;
        }
        case "product_callout_pin": {
          const E = Math.round(a.anchorX * i), M = Math.round(a.anchorY * o);
          v.push({
            kind: "circle",
            id: "pcp_pulse",
            cx: E,
            cy: M,
            radius: Math.max(5, 13 * g * T),
            color: l,
            opacity: 0.35 * x * k
          }), v.push({
            kind: "circle",
            id: "pcp_pin",
            cx: E,
            cy: M,
            radius: Math.max(3, 5 * g),
            color: l,
            opacity: x * k
          });
          const A = Math.round(32 * b * x);
          v.push({
            kind: "rect",
            id: "pcp_leader",
            x: E + Math.round(5 * b),
            y: M - Math.max(1, Math.round(1 * g)),
            width: A,
            height: Math.max(2, Math.round(2 * g)),
            color: l,
            opacity: x * k
          });
          const y = Math.min(i - Math.round(i * 0.4), E + A + Math.round(6 * b)), w = Math.max(8, M - Math.round(24 * g));
          v.push({
            kind: "rect",
            id: "pcp_card",
            x: y,
            y: w,
            width: Math.round(i * 0.38 * Math.max(0.25, x)),
            height: Math.round(48 * g),
            color: { r: 15, g: 23, b: 42, a: 230 },
            opacity: x * k
          }), v.push({
            kind: "text",
            id: "pcp_badge",
            text: a.badgeLabel,
            x: y + Math.round(10 * b),
            y: w + Math.round(16 * g),
            fontSize: Math.max(7, Math.round(9 * g)),
            color: l,
            opacity: x * k,
            align: "left"
          }), v.push({
            kind: "text",
            id: "pcp_title",
            text: a.title,
            x: y + Math.round(10 * b),
            y: w + Math.round(36 * g),
            fontSize: Math.max(9, Math.round(13 * g)),
            color: h,
            opacity: C * k,
            align: "left"
          });
          break;
        }
        case "kpi_counter_bar": {
          const E = Math.round(i * 0.08), M = Math.round(o * 0.14), A = Math.round(i * 0.44), y = Math.round(o * 0.34);
          v.push({
            kind: "rect",
            id: "kpi_plate",
            x: E,
            y: M,
            width: A,
            height: y,
            color: { r: 15, g: 23, b: 42, a: 235 },
            opacity: x * k
          }), v.push({
            kind: "text",
            id: "kpi_number",
            text: `${R}${a.kpiSuffix}`,
            x: E + Math.round(16 * b),
            y: M + Math.round(y * 0.46),
            fontSize: Math.max(14, Math.round(28 * g)),
            color: l,
            opacity: x * k,
            align: "left"
          }), v.push({
            kind: "text",
            id: "kpi_title",
            text: a.title,
            x: E + Math.round(16 * b),
            y: M + Math.round(y * 0.68),
            fontSize: Math.max(8, Math.round(11 * g)),
            color: h,
            opacity: C * k,
            align: "left"
          });
          const w = A - Math.round(32 * b), O = M + Math.round(y * 0.8);
          v.push({
            kind: "rect",
            id: "kpi_track",
            x: E + Math.round(16 * b),
            y: O,
            width: w,
            height: Math.max(4, Math.round(7 * g)),
            color: { r: 51, g: 65, b: 85, a: 220 },
            opacity: x * k
          }), v.push({
            kind: "rect",
            id: "kpi_fill",
            x: E + Math.round(16 * b),
            y: O,
            width: Math.max(2, Math.round(w * _)),
            height: Math.max(4, Math.round(7 * g)),
            color: l,
            opacity: x * k
          });
          break;
        }
        case "social_hook_badge": {
          const E = Math.round(i * 0.64 * Math.max(0.3, x)), M = Math.round(34 * g), A = Math.round((i - E) / 2), y = Math.round(18 * g - $ * 28 * g);
          v.push({
            kind: "rect",
            id: "shb_pill",
            x: A,
            y,
            width: E,
            height: M,
            color: { r: 17, g: 24, b: 39, a: 235 },
            opacity: x * k
          }), v.push({
            kind: "rect",
            id: "shb_tag_bg",
            x: A + Math.round(6 * b),
            y: y + Math.round(6 * g),
            width: Math.round(42 * b),
            height: M - Math.round(12 * g),
            color: l,
            opacity: x * k
          }), v.push({
            kind: "text",
            id: "shb_tag",
            text: a.badgeLabel,
            x: A + Math.round(27 * b),
            y: y + Math.round(M * 0.66),
            fontSize: Math.max(7, Math.round(10 * g)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: x * k,
            align: "center"
          }), v.push({
            kind: "text",
            id: "shb_title",
            text: a.title,
            x: A + Math.round(58 * b),
            y: y + Math.round(M * 0.66),
            fontSize: Math.max(9, Math.round(13 * g)),
            color: h,
            opacity: C * k,
            align: "left"
          });
          break;
        }
        case "geometric_wipe_card": {
          const E = Math.round(i * 0.22), M = Math.round(N * (i + E) - E);
          v.push({
            kind: "rect",
            id: "gwc_back",
            x: Math.max(0, M - Math.round(i * 0.55)),
            y: 0,
            width: Math.round(i * 0.55),
            height: o,
            color: { r: f.r, g: f.g, b: f.b, a: 235 },
            opacity: 0.95 * k
          }), v.push({
            kind: "rect",
            id: "gwc_lead",
            x: M,
            y: 0,
            width: E,
            height: o,
            color: l,
            opacity: k
          }), v.push({
            kind: "text",
            id: "gwc_title",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.5),
            fontSize: Math.max(12, Math.round(24 * g)),
            color: h,
            opacity: Math.sin(N * Math.PI) * k,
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
            radius: Math.max(8, 22 * g * x),
            color: l,
            opacity: x * k
          }), v.push({
            kind: "text",
            id: "cta_brand",
            text: a.title,
            x: i / 2,
            y: Math.round(o * 0.53),
            fontSize: Math.max(12, Math.round(24 * g)),
            color: h,
            opacity: x * k,
            align: "center"
          });
          const E = Math.round(i * 0.36), M = Math.round(30 * g);
          v.push({
            kind: "rect",
            id: "cta_btn",
            x: Math.round((i - E) / 2),
            y: Math.round(o * 0.64),
            width: E,
            height: M,
            color: l,
            opacity: C * k
          }), v.push({
            kind: "text",
            id: "cta_label",
            text: a.ctaText,
            x: i / 2,
            y: Math.round(o * 0.64 + M * 0.68),
            fontSize: Math.max(9, Math.round(13 * g)),
            color: { r: 12, g: 14, b: 19, a: 255 },
            opacity: C * k,
            align: "center"
          });
          break;
        }
        case "beat_caption_highlight": {
          const E = a.captionWords, M = Math.min(E.length - 1, Math.floor(D)), A = Math.round(i * 0.82), y = Math.round(42 * g), w = Math.round((i - A) / 2), O = Math.round(o * 0.74);
          v.push({
            kind: "rect",
            id: "bch_bg",
            x: w,
            y: O,
            width: A,
            height: y,
            color: { r: 12, g: 16, b: 28, a: 225 },
            opacity: x * k
          });
          const L = A / E.length;
          for (let F = 0; F < E.length; F++) {
            const B = F === M, V = w + L * (F + 0.5);
            B && v.push({
              kind: "rect",
              id: `bch_hi_${F}`,
              x: Math.round(w + L * F + 4 * b),
              y: O + Math.round(5 * g),
              width: Math.max(8, Math.round(L - 8 * b)),
              height: y - Math.round(10 * g),
              color: l,
              opacity: k
            }), v.push({
              kind: "text",
              id: `bch_w_${F}`,
              text: E[F],
              x: V,
              y: O + Math.round(y * 0.68),
              fontSize: Math.max(9, Math.round((B ? 16 : 13) * g)),
              color: B ? { r: 12, g: 14, b: 19, a: 255 } : h,
              opacity: (B ? 1 : 0.75) * k,
              align: "center"
            });
          }
          break;
        }
      }
      const P = Zr(i, o, v);
      return Object.freeze({
        templateId: e,
        engine: "animejs-v4",
        timeSec: I,
        durationSec: a.durationSec,
        progress: a.durationSec > 0 ? I / a.durationSec : 1,
        width: i,
        height: o,
        alphaMode: "straight",
        params: a,
        animState: Object.freeze({
          intro: x,
          subIntro: C,
          slideOffset: $,
          barProgress: _,
          kpiCurrent: R,
          pulseScale: T,
          wipeSweep: N,
          wordCursor: D,
          outroOpacity: k
        }),
        drawOps: Object.freeze(v),
        rgba: P
      });
    }
  };
}
function Vl(t) {
  return Jr({
    templateId: t.templateId,
    params: t.params,
    width: t.width,
    height: t.height
  }).seek(t.timeSec);
}
function ln(t) {
  return Object.freeze(Lt.parse(t));
}
const Ma = Object.freeze([
  Object.freeze({
    id: "hero_kinetic_3d_bloom",
    title: "3D 霓虹主标题 · 辉光",
    titleEn: "Hero Kinetic 3D + Bloom",
    description: "空间透视 3D 标题搭配高光 Bloom 辉光与微光射线",
    descriptionEn: "Perspective 3D kinetic typography stage with luminous Bloom and subtle GodRays.",
    defaultPostprocessing: Object.freeze(
      sn.parse({
        bloom: { enabled: !0, intensity: 1.45, luminanceThreshold: 0.28, radius: 0.72 },
        godRays: { enabled: !0, density: 0.9, decay: 0.9, weight: 0.32, exposure: 0.5 },
        vignette: { enabled: !0, offset: 0.3, darkness: 0.42 }
      })
    ),
    defaultScene: ln({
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
    paramsSchema: Lt
  }),
  Object.freeze({
    id: "product_showcase_orbit_dof",
    title: "3D 商品环绕 · 景深",
    titleEn: "Product Showcase Orbit + DOF",
    description: "3D 环绕镜轨道与浅景深虚化，突出产品核心卖点",
    descriptionEn: "Orbiting 3D showcase plinth with shallow Depth-of-Field bokeh and clean Bloom.",
    defaultPostprocessing: Object.freeze(
      sn.parse({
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
    defaultScene: ln({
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
    paramsSchema: Lt
  }),
  Object.freeze({
    id: "glitch_tech_bumper_grain",
    title: "故障风片头 · 胶片颗粒",
    titleEn: "Glitch Tech Bumper + Film Grain",
    description: "数字故障色散冲击与细腻胶片颗粒质感，适合科技转场片头",
    descriptionEn: "High-energy cyber bumper combining RGB Glitch pulses, Film Grain Noise, and Bloom.",
    defaultPostprocessing: Object.freeze(
      sn.parse({
        glitch: { enabled: !0, intensity: 0.48, delayMinSec: 0.35, delayMaxSec: 0.95 },
        noise: { enabled: !0, opacity: 0.24, premultiply: !0 },
        bloom: { enabled: !0, intensity: 1.15, luminanceThreshold: 0.35, radius: 0.6 }
      })
    ),
    defaultScene: ln({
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
    paramsSchema: Lt
  }),
  Object.freeze({
    id: "metric_wall_vignette",
    title: "3D 数据指标墙 · 暗角",
    titleEn: "3D Metric Wall + Vignette",
    description: "立体柱状数据墙 + 电影暗角聚光，适用于商业战报与复盘",
    descriptionEn: "3D spatial metric wall with volumetric bars, crisp typography, and cinematic Vignette.",
    defaultPostprocessing: Object.freeze(
      sn.parse({
        vignette: { enabled: !0, offset: 0.28, darkness: 0.62 },
        bloom: { enabled: !0, intensity: 0.95, luminanceThreshold: 0.4, radius: 0.58 },
        noise: { enabled: !0, opacity: 0.12, premultiply: !0 }
      })
    ),
    defaultScene: ln({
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
    paramsSchema: Lt
  })
]), Qr = new Map(
  Ma.map((t) => [t.id, t])
);
function jl() {
  return Ma;
}
function Hl(t) {
  return Qr.get(t) ?? Ma[0];
}
function wn(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function es(t) {
  const e = wn(t);
  return 1 - Math.pow(1 - e, 3);
}
function Fn(t, e, n, a) {
  const i = wn(n.a / 255 * a);
  if (i <= 0) return;
  const o = (t[e + 3] ?? 0) / 255, r = i + o * (1 - i);
  if (r <= 0) return;
  const s = t[e] ?? 0, c = t[e + 1] ?? 0, d = t[e + 2] ?? 0;
  t[e] = Math.round((n.r * i + s * o * (1 - i)) / r), t[e + 1] = Math.round((n.g * i + c * o * (1 - i)) / r), t[e + 2] = Math.round((n.b * i + d * o * (1 - i)) / r), t[e + 3] = Math.round(r * 255);
}
function xa(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (const i of n) {
    const o = wn(i.opacity);
    if (!(o <= 0)) {
      if (i.kind === "rect") {
        const r = Math.max(0, Math.floor(i.x)), s = Math.max(0, Math.floor(i.y)), c = Math.min(t, Math.ceil(i.x + i.width)), d = Math.min(e, Math.ceil(i.y + i.height));
        for (let u = s; u < d; u++)
          for (let m = r; m < c; m++)
            Fn(a, (u * t + m) * 4, i.color, o);
      } else if (i.kind === "circle") {
        const r = Math.max(0, i.radius), s = r * r, c = Math.max(0, Math.floor(i.cx - r)), d = Math.max(0, Math.floor(i.cy - r)), u = Math.min(t, Math.ceil(i.cx + r)), m = Math.min(e, Math.ceil(i.cy + r));
        for (let l = d; l < m; l++)
          for (let h = c; h < u; h++) {
            const f = h + 0.5 - i.cx, b = l + 0.5 - i.cy;
            f * f + b * b <= s && Fn(a, (l * t + h) * 4, i.color, o);
          }
      } else if (i.kind === "text") {
        const r = i.text;
        if (r.length === 0) continue;
        const s = Math.max(2, Math.round(i.fontSize * 0.54)), c = Math.max(3, Math.round(i.fontSize * 0.78)), d = r.length * s;
        let u = i.x;
        i.align === "center" ? u = i.x - d / 2 : i.align === "right" && (u = i.x - d);
        for (let m = 0; m < r.length; m++) {
          const l = r.charCodeAt(m);
          if (l === 32) continue;
          const h = Math.max(0, Math.floor(u + m * s)), f = Math.min(
            t,
            Math.ceil(u + m * s + Math.max(1, s - 1))
          ), b = l % 3, g = Math.max(0, Math.floor(i.y - c + b)), S = Math.min(e, Math.ceil(i.y));
          for (let I = g; I < S; I++)
            for (let p = h; p < f; p++)
              (p - h + (I - g) + l) % 5 !== 0 && Fn(a, (I * t + p) * 4, i.color, o);
        }
      }
    }
  }
  return a;
}
function Gl(t) {
  const e = Lt.parse(t.scene), n = t.width, a = t.height, i = typeof n == "number" && Number.isFinite(n) && n > 0 ? Math.max(64, Math.min(3840, Math.round(n))) : 640, o = typeof a == "number" && Number.isFinite(a) && a > 0 ? Math.max(64, Math.min(2160, Math.round(a))) : 360, r = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), s = wn(r / e.durationSec), c = 0.35 + 0.65 * es(Math.min(1, s * 2.2)), d = Ie(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), u = { r: 248, g: 250, b: 252, a: 255 }, m = { r: 15, g: 23, b: 42, a: 218 }, l = e.cameraOrbitDeg * (s - 0.5) * 1.4 * Math.PI / 180, h = Math.sin(l) * i * 0.08, f = 0.88 + 0.12 * Math.cos(l) * (45 / e.fov), b = [], g = e.postprocessing;
  if (g.godRays.enabled || g.bloom.enabled) {
    const R = Math.min(i, o) * (0.24 + 0.1 * c), T = Math.min(
      0.55,
      (g.bloom.enabled ? g.bloom.intensity * 0.14 : 0) + (g.godRays.enabled ? g.godRays.exposure * 0.25 : 0)
    );
    b.push({
      id: "m3d_glow",
      kind: "circle",
      cx: i * 0.5 + h * 0.6,
      cy: o * 0.44,
      radius: R,
      color: d,
      opacity: T * c
    });
  }
  const S = i * 0.68 * f, I = o * 0.42 * f, p = i * 0.5 - S / 2 + h, x = o * 0.5 - I / 2 + (1 - c) * o * 0.08;
  if (b.push({
    id: "m3d_shadow",
    kind: "rect",
    x: p - h * 0.22 + 8,
    y: x + 10,
    width: S,
    height: I,
    cornerRadius: 14,
    color: { r: 6, g: 10, b: 20, a: 180 },
    opacity: c * 0.85
  }), b.push({
    id: "m3d_card",
    kind: "rect",
    x: p,
    y: x,
    width: S,
    height: I,
    cornerRadius: 12,
    color: m,
    opacity: c * 0.92
  }), b.push({
    id: "m3d_rail",
    kind: "rect",
    x: p,
    y: x,
    width: Math.max(8, S * c),
    height: Math.max(4, Math.round(o * 0.016)),
    cornerRadius: 3,
    color: d,
    opacity: c
  }), e.presetId === "product_showcase_orbit_dof")
    for (let T = 0; T < 3; T++) {
      const N = l + T * Math.PI * 2 / 3;
      b.push({
        id: `m3d_orbit_${T}`,
        kind: "circle",
        cx: i * 0.5 + Math.cos(N) * S * 0.44,
        cy: o * 0.5 + Math.sin(N) * I * 0.28,
        radius: Math.max(6, Math.round(o * (g.depthOfField.enabled ? 0.036 : 0.022))),
        color: d,
        opacity: c * (g.depthOfField.enabled ? 0.42 : 0.72)
      });
    }
  else if (e.presetId === "metric_wall_vignette") {
    const R = [0.42, 0.65, 0.82, 0.96], T = S * 0.04, N = S * 0.44 / R.length, D = x + I - o * 0.04;
    for (let k = 0; k < R.length; k++) {
      const v = I * 0.34 * R[k] * c;
      b.push({
        id: `m3d_bar_${k}`,
        kind: "rect",
        x: p + S * 0.5 + k * (N + T * 0.4),
        y: D - v,
        width: N,
        height: v,
        cornerRadius: 4,
        color: d,
        opacity: 0.88 * c
      });
    }
  } else if (e.presetId === "glitch_tech_bumper_grain" && g.glitch.enabled) {
    const R = Math.round(Math.sin(s * Math.PI * 10) * i * 0.02 * g.glitch.intensity);
    b.push({
      id: "m3d_glitch_r",
      kind: "rect",
      x: p + R,
      y: x + I * 0.3,
      width: S * 0.86,
      height: Math.max(3, Math.round(o * 0.018)),
      color: { r: 244, g: 63, b: 94, a: 210 },
      opacity: c * 0.75
    }), b.push({
      id: "m3d_glitch_c",
      kind: "rect",
      x: p - R,
      y: x + I * 0.68,
      width: S * 0.72,
      height: Math.max(3, Math.round(o * 0.016)),
      color: { r: 34, g: 211, b: 238, a: 210 },
      opacity: c * 0.75
    });
  }
  const C = Math.max(14, Math.round(o * 0.088 * e.fontScale)), $ = Math.max(10, Math.round(o * 0.042 * e.fontScale));
  if (b.push({
    id: "m3d_headline",
    kind: "text",
    text: e.headline,
    x: i * 0.5 + h,
    y: x + I * 0.48,
    fontSize: C,
    color: u,
    opacity: c,
    align: "center"
  }), e.subtitle.length > 0 && b.push({
    id: "m3d_subtitle",
    kind: "text",
    text: e.subtitle,
    x: i * 0.5 + h,
    y: x + I * 0.72,
    fontSize: $,
    color: d,
    opacity: c * 0.92,
    align: "center"
  }), g.vignette.enabled && g.vignette.darkness > 0.01) {
    const R = Math.max(6, Math.round(o * 0.05 * g.vignette.darkness));
    b.push({
      id: "m3d_vig_top",
      kind: "rect",
      x: 0,
      y: 0,
      width: i,
      height: R,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * g.vignette.darkness) },
      opacity: 1
    }), b.push({
      id: "m3d_vig_bot",
      kind: "rect",
      x: 0,
      y: o - R,
      width: i,
      height: R,
      color: { r: 2, g: 6, b: 14, a: Math.round(140 * g.vignette.darkness) },
      opacity: 1
    });
  }
  const _ = xa(i, o, b);
  if (g.noise.enabled && g.noise.opacity > 5e-3) {
    const R = Math.round(28 * g.noise.opacity), T = Math.round(r * 60) * 7919 + 17;
    for (let N = 0; N < _.length; N += 4) {
      if ((_[N + 3] ?? 0) === 0) continue;
      const k = N * 2654435761 + T >>> 24 & 255, v = Math.round((k / 255 - 0.5) * R);
      _[N] = Math.max(0, Math.min(255, (_[N] ?? 0) + v)), _[N + 1] = Math.max(0, Math.min(255, (_[N + 1] ?? 0) + v)), _[N + 2] = Math.max(0, Math.min(255, (_[N + 2] ?? 0) + v));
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
    drawOps: b,
    rgba: _
  };
}
function dn(t) {
  return Object.freeze(Dt.parse(t));
}
const ka = Object.freeze([
  Object.freeze({
    id: "beat_explainer_sequence",
    title: "节拍同步解说序列",
    titleEn: "Beat-Synced Explainer Sequence",
    description: "按 BPM 与音频节拍脉冲依次展开核心解说卡片与高亮进度条",
    descriptionEn: "Generator-driven beat-synced explainer sequence with reactive BPM pulse and staged callouts.",
    defaultParams: dn({
      title: "AI 智能分镜卡点",
      subtitle: "120 BPM · 节拍自动对齐",
      accentColor: "#38BDF8",
      secondaryColor: "#A78BFA",
      bpm: 120,
      beatTimesSec: [0, 0.5, 1, 1.5, 2, 2.5],
      steps: ["识别重拍", "切点吸附", "字幕同步", "一键成片"],
      durationSec: 3
    }),
    paramsSchema: Dt
  }),
  Object.freeze({
    id: "animated_kpi_chart",
    title: "动态 KPI 柱状 / 折线图",
    titleEn: "Animated KPI Bar / Line Chart",
    description: "程序化数据增长柱状与趋势折线动效，支持实时数值与配色定制",
    descriptionEn: "Programmatic animated KPI bar and trend line chart with smooth tweened milestones.",
    defaultParams: dn({
      title: "季度转化率趋势",
      subtitle: "Q1 — Q4 商业增长指标",
      accentColor: "#34D399",
      secondaryColor: "#38BDF8",
      chartStyle: "bar",
      series: [
        { label: "Q1", value: 42 },
        { label: "Q2", value: 68 },
        { label: "Q3", value: 84 },
        { label: "Q4", value: 98 }
      ],
      durationSec: 3
    }),
    paramsSchema: Dt
  }),
  Object.freeze({
    id: "workflow_step_flow",
    title: "架构 / 流程步骤图",
    titleEn: "Architecture / Workflow Step Flow",
    description: "分步点亮节点与连线的商业架构流程演示动画",
    descriptionEn: "Staged workflow node-and-connector sequence driven by deterministic generator steps.",
    defaultParams: dn({
      title: "多 Bot 协同制片流",
      subtitle: "LOCAL GPU · ZERO CLOUD COST",
      accentColor: "#A78BFA",
      secondaryColor: "#38BDF8",
      steps: ["脚本拆解", "分镜初剪", "调色混音", "成片交付"],
      durationSec: 3.5
    }),
    paramsSchema: Dt
  }),
  Object.freeze({
    id: "code_terminal_reveal",
    title: "代码 / 终端功能演示",
    titleEn: "Code / Terminal Feature Reveal",
    description: "打字机逐行揭示 CLI 与代码亮点的开发者产品动效卡",
    descriptionEn: "Crisp terminal feature reveal with deterministic line-by-line generator typing and cursor pulse.",
    defaultParams: dn({
      title: "ORCA CLI PIPELINE",
      subtitle: "DETERMINISTIC OFFLINE RENDER",
      accentColor: "#FBBF24",
      secondaryColor: "#34D399",
      codeLines: [
        "$ ovs render --preset studio-4k",
        "✔ beat-sync locked @ 120 BPM",
        "✔ straight-alpha overlay ready",
        "✔ export complete ($0.00 local)"
      ],
      durationSec: 3
    }),
    paramsSchema: Dt
  })
]), ts = new Map(ka.map((t) => [t.id, t]));
function Wl() {
  return ka;
}
function ns(t) {
  return ts.get(t) ?? ka[0];
}
function kt(t) {
  let e = t;
  return ((...n) => {
    if (n.length > 0) {
      e = n[0];
      return;
    }
    return e;
  });
}
function as(t, e, n) {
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
function be(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Ia(t) {
  const e = be(t);
  return 1 - Math.pow(1 - e, 3);
}
function* It(t, e, n, a = Ia) {
  const i = Math.max(1, Math.round(t * e));
  for (let o = 0; o <= i; o++)
    n(a(o / i)), yield;
}
function Ln(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function is(t) {
  const { templateId: e, width: n, height: a, params: i, signals: o } = t, r = be(o.headerReveal), s = be(o.bodyReveal), c = be(o.highlightProgress), d = be(o.beatPulse), u = be(o.railProgress), m = be(o.kpiGrowth), l = be(o.activeStepProgress), h = be(o.terminalCharProgress), f = Ie(i.accentColor, { r: 56, g: 189, b: 248, a: 255 }), b = Ie(i.secondaryColor, {
    r: 167,
    g: 139,
    b: 250,
    a: 255
  }), g = Ie(i.textColor, { r: 248, g: 250, b: 252, a: 255 }), S = { r: 15, g: 23, b: 42, a: 226 }, I = [];
  i.transparentBg || I.push({
    id: "mc_bg",
    kind: "rect",
    x: 0,
    y: 0,
    width: n,
    height: a,
    color: { r: 10, g: 14, b: 24, a: 255 },
    opacity: 1
  });
  const p = n * 0.08, x = a * 0.12, C = n - p * 2, $ = a - x * 2, _ = d * Math.min(n, a) * 0.012, R = (1 - r) * Math.max(8, a * 0.045);
  if (I.push({
    id: "mc_card",
    kind: "rect",
    x: p - _,
    y: x + R * 0.5 - _ * 0.5,
    width: C + _ * 2,
    height: $ + _,
    cornerRadius: 12,
    color: S,
    opacity: Math.max(0.18, r * 0.94)
  }), I.push({
    id: "mc_rail",
    kind: "rect",
    x: p,
    y: x + R * 0.5,
    width: Math.max(8, C * be(0.08 + u * 0.92)),
    height: Math.max(4, Math.round(a * 0.016)),
    cornerRadius: 3,
    color: f,
    opacity: Math.max(0.25, r)
  }), I.push({
    id: "mc_title",
    kind: "text",
    text: i.title,
    x: p + C * 0.05,
    y: x + $ * 0.22 + R,
    fontSize: Math.max(14, Math.round(a * 0.068)),
    color: g,
    opacity: Math.max(0.2, r),
    align: "left"
  }), i.subtitle.length > 0 && I.push({
    id: "mc_subtitle",
    kind: "text",
    text: i.subtitle,
    x: p + C * 0.05,
    y: x + $ * 0.33 + R * 0.8,
    fontSize: Math.max(10, Math.round(a * 0.036)),
    color: f,
    opacity: Math.max(0.2, r * 0.9),
    align: "left"
  }), e === "beat_explainer_sequence") {
    const T = i.steps.length, N = Math.min(
      T - 1,
      Math.floor(l * T)
    ), D = C * 0.03, k = (C * 0.9 - D * (T - 1)) / T, v = x + $ * 0.48, P = $ * 0.36;
    for (let E = 0; E < T; E++) {
      const M = E === N, A = E <= N, y = p + C * 0.05 + E * (k + D), w = M ? d * 10 + c * 6 : 0, O = A ? P * (0.72 + 0.28 * Math.max(0.2, s)) : P * 0.72;
      I.push({
        id: `mc_beat_box_${E}`,
        kind: "rect",
        x: y,
        y: v + (P - O) - w,
        width: k,
        height: O,
        cornerRadius: 8,
        color: M ? f : A ? b : { r: 30, g: 41, b: 59, a: 210 },
        opacity: A ? Math.max(0.4, 0.45 + s * 0.55) : 0.32
      }), I.push({
        id: `mc_beat_txt_${E}`,
        kind: "text",
        text: i.steps[E],
        x: y + k * 0.5,
        y: v + (P - O) + O * 0.58 - w,
        fontSize: Math.max(10, Math.round(a * 0.038)),
        color: M ? { r: 10, g: 15, b: 28, a: 255 } : g,
        opacity: A ? 1 : 0.6,
        align: "center"
      });
    }
    I.push({
      id: "mc_beat_dot",
      kind: "circle",
      cx: p + C * 0.92,
      cy: x + $ * 0.18,
      radius: Math.max(
        5,
        Math.round(a * (0.018 + d * 0.016 + c * 0.01))
      ),
      color: f,
      opacity: Math.min(1, 0.45 + d * 0.35 + c * 0.2)
    });
  } else if (e === "animated_kpi_chart") {
    const T = i.series, N = Math.max(1, ...T.map((A) => A.value)), D = p + C * 0.06, k = C * 0.88, v = x + $ * 0.84, P = $ * 0.42, E = k / T.length, M = Math.max(0.08, m);
    for (let A = 0; A < T.length; A++) {
      const y = T[A], w = y.value / N, O = A === T.length - 1, L = O ? 1 + c * 0.08 : 1, F = Math.max(8, P * w * M * L), B = Math.max(10, E * 0.56), V = D + A * E + (E - B) * 0.5, J = Math.max(0.35, 0.45 + s * 0.5);
      i.chartStyle === "bar" ? I.push({
        id: `mc_bar_${A}`,
        kind: "rect",
        x: V,
        y: v - F,
        width: B,
        height: F,
        cornerRadius: 5,
        color: O ? f : b,
        opacity: J
      }) : (I.push({
        id: `mc_pt_${A}`,
        kind: "circle",
        cx: V + B * 0.5,
        cy: v - F,
        radius: Math.max(
          6,
          Math.round(a * (0.022 + (O ? c * 8e-3 : 0)))
        ),
        color: f,
        opacity: Math.min(1, J + 0.05)
      }), I.push({
        id: `mc_stem_${A}`,
        kind: "rect",
        x: V + B * 0.42,
        y: v - F,
        width: Math.max(3, B * 0.16),
        height: F,
        color: b,
        opacity: Math.max(0.25, s * 0.55)
      })), I.push({
        id: `mc_lbl_${A}`,
        kind: "text",
        text: `${y.label} ${Math.round(y.value * M)}`,
        x: V + B * 0.5,
        y: v + Math.max(12, Math.round(a * 0.045)),
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: g,
        opacity: Math.max(0.35, r * 0.92),
        align: "center"
      });
    }
  } else if (e === "workflow_step_flow") {
    const T = i.steps.length, N = p + C * 0.06, D = C * 0.88, k = Math.max(32, D / T * 0.72), v = T > 1 ? (D - k * T) / (T - 1) : 0, P = x + $ * 0.5, E = $ * 0.28;
    for (let M = 0; M < T; M++) {
      const A = M / Math.max(1, T), y = Ia(
        be((l - A * 0.65) * 2.2)
      ), w = N + M * (k + v), O = M === T - 1 ? c * 6 : 0;
      M < T - 1 && I.push({
        id: `mc_wf_edge_${M}`,
        kind: "rect",
        x: w + k,
        y: P + E * 0.45,
        width: Math.max(2, v * y),
        height: Math.max(3, Math.round(a * 0.014)),
        color: f,
        opacity: Math.max(0.2, y * Math.max(0.35, s))
      }), I.push({
        id: `mc_wf_node_${M}`,
        kind: "rect",
        x: w,
        y: P - O,
        width: k,
        height: E,
        cornerRadius: 8,
        color: y > 0.5 ? f : { r: 30, g: 41, b: 59, a: 220 },
        opacity: Math.max(0.28, y)
      }), I.push({
        id: `mc_wf_txt_${M}`,
        kind: "text",
        text: `${M + 1}. ${i.steps[M]}`,
        x: w + k * 0.5,
        y: P + E * 0.6 - O,
        fontSize: Math.max(9, Math.round(a * 0.032)),
        color: y > 0.5 ? { r: 10, g: 15, b: 28, a: 255 } : g,
        opacity: Math.max(0.35, y),
        align: "center"
      });
    }
  } else {
    const T = p + C * 0.05, N = x + $ * 0.42, D = C * 0.9, k = $ * 0.48;
    I.push({
      id: "mc_term_bg",
      kind: "rect",
      x: T,
      y: N,
      width: D,
      height: k,
      cornerRadius: 8,
      color: { r: 7, g: 11, b: 20, a: 242 },
      opacity: Math.max(0.3, r)
    });
    const v = [
      { r: 248, g: 113, b: 113, a: 255 },
      { r: 251, g: 191, b: 36, a: 255 },
      { r: 52, g: 211, b: 153, a: 255 }
    ];
    for (let w = 0; w < 3; w++)
      I.push({
        id: `mc_term_dot_${w}`,
        kind: "circle",
        cx: T + 16 + w * 14,
        cy: N + 14,
        radius: 4,
        color: v[w],
        opacity: Math.max(0.4, r)
      });
    const P = i.codeLines.reduce((w, O) => w + O.length, 0);
    let E = Math.max(
      1,
      Math.round(P * be(0.08 + h * 0.92))
    );
    const M = Math.max(14, Math.round(k / Math.max(3, i.codeLines.length + 1)));
    let A = 0, y = 0;
    for (let w = 0; w < i.codeLines.length; w++) {
      const O = i.codeLines[w];
      if (E <= 0) break;
      const L = O.slice(0, E);
      E -= O.length, A = w, y = L.length, I.push({
        id: `mc_term_line_${w}`,
        kind: "text",
        text: L,
        x: T + 16,
        y: N + 34 + w * M,
        fontSize: Math.max(10, Math.round(a * 0.032)),
        color: w === 0 ? f : b,
        opacity: Math.max(0.45, 0.55 + s * 0.45),
        align: "left"
      });
    }
    I.push({
      id: "mc_term_cursor",
      kind: "rect",
      x: Math.min(T + D - 14, T + 18 + y * Math.max(5, Math.round(a * 0.019))),
      y: N + 24 + A * M,
      width: Math.max(5, Math.round(a * 0.016)),
      height: Math.max(10, Math.round(a * 0.034)),
      color: f,
      opacity: Math.max(0.45, 0.5 + c * 0.5)
    });
  }
  return I;
}
function os(t) {
  const { templateId: e, timeSec: n, frameIndex: a, width: i, height: o, engine: r, params: s, signals: c } = t, d = is({
    templateId: e,
    width: i,
    height: o,
    params: s,
    signals: c
  }), u = xa(i, o, d);
  return {
    templateId: e,
    timeSec: n,
    frameIndex: a,
    progress: be(c.railProgress),
    beatPulse: be(c.beatPulse),
    width: i,
    height: o,
    alphaMode: "straight",
    engine: r,
    params: s,
    signalSnapshot: {
      headerReveal: Number(be(c.headerReveal).toFixed(5)),
      bodyReveal: Number(be(c.bodyReveal).toFixed(5)),
      highlightProgress: Number(be(c.highlightProgress).toFixed(5)),
      beatPulse: Number(be(c.beatPulse).toFixed(5)),
      railProgress: Number(be(c.railProgress).toFixed(5)),
      kpiGrowth: Number(be(c.kpiGrowth).toFixed(5)),
      activeStepProgress: Number(be(c.activeStepProgress).toFixed(5)),
      terminalCharProgress: Number(be(c.terminalCharProgress).toFixed(5))
    },
    drawOps: d,
    rgba: u
  };
}
function Xl(t) {
  const e = fo.parse(t.templateId), n = ns(e), a = Dt.parse({
    ...n.defaultParams,
    ...t.params ?? {}
  }), i = Ln(t.width, 640, 64, 3840), o = Ln(t.height, 360, 64, 2160), r = Ln(t.fps, 30, 12, 120), s = Math.max(
    0,
    Math.min(a.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), c = Math.max(0, Math.round(s * r)), d = as(s, a.bpm, a.beatTimesSec), u = kt(0), m = kt(0), l = kt(0), h = kt(0), f = kt(0), b = kt(0), g = kt(0);
  function* S() {
    yield* It(
      a.durationSec * 0.28,
      r,
      (_) => u(_)
    ), yield* It(
      a.durationSec * 0.44,
      r,
      (_) => m(_)
    ), yield* It(
      a.durationSec * 0.28,
      r,
      (_) => l(_)
    );
  }
  const I = S(), p = It(a.durationSec, r, (_) => h(_), (_) => be(_)), x = It(a.durationSec * 0.85, r, (_) => f(_), Ia), C = It(a.durationSec, r, (_) => b(_), (_) => be(_)), $ = It(a.durationSec * 0.95, r, (_) => g(_), (_) => be(_));
  for (let _ = 0; _ <= c; _++)
    I.next(), p.next(), x.next(), C.next(), $.next();
  return os({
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
      highlightProgress: l(),
      beatPulse: d,
      railProgress: h(),
      kpiGrowth: f(),
      activeStepProgress: b(),
      terminalCharProgress: g()
    }
  });
}
function Ut(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
}
function Dn(t) {
  const e = Ut(t);
  return 1 - Math.pow(1 - e, 3);
}
function Oe(t, e) {
  return { r: t.r, g: t.g, b: t.b, a: Math.round(Ut(e) * 255) };
}
function Ga(t, e, n, a) {
  return typeof t != "number" || !Number.isFinite(t) ? e : Math.max(n, Math.min(a, Math.round(t)));
}
function ql(t) {
  const e = ho.parse(t.scene), n = Ga(t.width, 640, 64, 3840), a = Ga(t.height, 360, 64, 2160), i = Math.max(
    0,
    Math.min(e.durationSec, Number.isFinite(t.timeSec) ? t.timeSec : 0)
  ), o = Ut(e.durationSec > 0 ? i / e.durationSec : 0), r = Ie(e.accentColor, { r: 56, g: 189, b: 248, a: 255 }), s = { r: 10, g: 15, b: 28, a: 255 }, c = { r: 18, g: 26, b: 44, a: 235 }, d = { r: 248, g: 250, b: 252, a: 255 }, u = { r: 148, g: 163, b: 184, a: 235 }, m = { r: 52, g: 211, b: 153, a: 255 }, l = Math.round(n * 0.06), h = Math.round(a * 0.07), f = n - l * 2, b = a - h * 2, g = Dn(Ut(o / 0.22)), S = [];
  let I = 0;
  const p = (k) => `${k}_${++I}`, x = Math.max(2, Math.round(n * 3e-3));
  S.push({
    kind: "rect",
    id: p("card_border"),
    x: l - x,
    y: h - x,
    width: f + x * 2,
    height: b + x * 2,
    cornerRadius: Math.round(Math.min(n, a) * 0.035),
    color: Oe(r, 0.55),
    opacity: Math.max(0.25, g)
  }), S.push({
    kind: "rect",
    id: p("card_bg"),
    x: l,
    y: h,
    width: f,
    height: b,
    cornerRadius: Math.round(Math.min(n, a) * 0.03),
    color: Oe(s, 0.88),
    opacity: Math.max(0.25, g)
  }), S.push({
    kind: "rect",
    id: p("progress_rail"),
    x: l + Math.round(f * 0.03),
    y: h + Math.round(b * 0.035),
    width: Math.max(8, Math.round(f * 0.94 * Math.max(0.08, o))),
    height: Math.max(3, Math.round(a * 0.012)),
    cornerRadius: 3,
    color: r,
    opacity: 0.96
  });
  const C = Math.max(14, Math.round(a * 0.062)), $ = Math.max(10, Math.round(a * 0.03));
  S.push({
    kind: "text",
    id: p("title"),
    x: l + Math.round(f * 0.04),
    y: h + Math.round(b * 0.14),
    text: e.title,
    fontSize: C,
    color: d,
    align: "left",
    opacity: Math.max(0.35, g)
  }), e.subtitle.trim().length > 0 && S.push({
    kind: "text",
    id: p("subtitle"),
    x: l + Math.round(f * 0.04),
    y: h + Math.round(b * 0.22),
    text: e.subtitle,
    fontSize: $,
    color: u,
    align: "left",
    opacity: Math.max(0.3, g)
  });
  const _ = l + Math.round(f * 0.04), R = h + Math.round(b * 0.29), T = Math.round(f * 0.92), N = Math.round(b * 0.62);
  if (e.templateId === "formula_derivation") {
    const k = e.equations.slice(0, 5), v = Math.max(1, k.length), P = Math.floor((N - (v - 1) * 10) / v), E = Math.min(v - 1, Math.floor(o * v));
    for (let M = 0; M < v; M++) {
      const A = M / v, y = Dn(Ut((o - A * 0.72) / 0.28)), w = M === E, O = R + M * (P + 10), L = Math.round((1 - y) * 28);
      w && S.push({
        kind: "rect",
        id: p("eq_glow"),
        x: _ + L - 2,
        y: O - 2,
        width: T + 4,
        height: P + 4,
        cornerRadius: 11,
        color: r,
        opacity: 0.72 * Math.max(0.15, y)
      }), S.push({
        kind: "rect",
        id: p("eq_row"),
        x: _ + L,
        y: O,
        width: T,
        height: P,
        cornerRadius: 10,
        color: w ? Oe(r, 0.28) : c,
        opacity: Math.max(0.15, y)
      }), S.push({
        kind: "rect",
        id: p("eq_pill"),
        x: _ + L + 12,
        y: O + Math.round(P * 0.24),
        width: Math.max(44, Math.round(T * 0.09)),
        height: Math.max(20, Math.round(P * 0.52)),
        cornerRadius: 6,
        color: w ? r : Oe(r, 0.35),
        opacity: Math.max(0.18, y)
      }), S.push({
        kind: "text",
        id: p("eq_step_num"),
        x: _ + L + 20,
        y: O + Math.round(P * 0.6),
        text: `S${M + 1}`,
        fontSize: Math.max(11, Math.round(P * 0.34)),
        color: w ? s : d,
        align: "left",
        opacity: Math.max(0.18, y)
      }), S.push({
        kind: "text",
        id: p("eq_expr"),
        x: _ + L + Math.max(66, Math.round(T * 0.13)),
        y: O + Math.round(P * 0.62),
        text: k[M],
        fontSize: Math.max(13, Math.round(P * 0.4)),
        color: d,
        align: "left",
        opacity: Math.max(0.18, y)
      });
      const F = e.steps[M];
      F && S.push({
        kind: "text",
        id: p("eq_note"),
        x: _ + L + T - 14,
        y: O + Math.round(P * 0.6),
        text: F,
        fontSize: Math.max(10, Math.round(P * 0.28)),
        color: w ? r : u,
        align: "right",
        opacity: Math.max(0.18, y)
      });
    }
  } else if (e.templateId === "vector_coordinate_transform") {
    const k = _ + Math.round(T * 0.5), v = R + Math.round(N * 0.54), P = Math.min(T, N) * 0.19, E = Dn(o), M = e.matrixValues[0]?.[0] ?? 2, A = e.matrixValues[0]?.[1] ?? 0.5, y = e.matrixValues[1]?.[0] ?? 0, w = e.matrixValues[1]?.[1] ?? 1.5, O = 1 + (M - 1) * E, L = 0 + A * E, F = 0 + y * E, B = 1 + (w - 1) * E;
    S.push({
      kind: "rect",
      id: p("vec_box"),
      x: _,
      y: R,
      width: T,
      height: N,
      cornerRadius: 10,
      color: c,
      opacity: 0.92
    });
    for (let K = -3; K <= 3; K++) {
      const ge = k + Math.round(K * P);
      ge > _ + 6 && ge < _ + T - 6 && S.push({
        kind: "rect",
        id: p("grid_v"),
        x: ge,
        y: R + 8,
        width: K === 0 ? 2 : 1,
        height: N - 16,
        color: K === 0 ? Oe(u, 0.7) : Oe(u, 0.24),
        opacity: 1
      });
      const z = v - Math.round(K * P * 0.72);
      z > R + 8 && z < R + N - 8 && S.push({
        kind: "rect",
        id: p("grid_h"),
        x: _ + 8,
        y: z,
        width: T - 16,
        height: K === 0 ? 2 : 1,
        color: K === 0 ? Oe(u, 0.7) : Oe(u, 0.24),
        opacity: 1
      });
    }
    const V = (K, ge, z, X) => {
      const Y = Math.max(_ + 18, Math.min(_ + T - 18, k + K * P)), te = Math.max(R + 18, Math.min(R + N - 18, v - ge * P * 0.72)), ve = 10;
      for (let ee = 1; ee <= ve; ee++) {
        const ue = ee / ve, fe = k + (Y - k) * ue, xe = v + (te - v) * ue;
        S.push({
          kind: "rect",
          id: p("vec_seg"),
          x: Math.round(fe - 4),
          y: Math.round(xe - 4),
          width: 8,
          height: 8,
          cornerRadius: 4,
          color: z,
          opacity: 0.92
        });
      }
      S.push({
        kind: "rect",
        id: p("vec_tip_rim"),
        x: Math.round(Y - 9),
        y: Math.round(te - 9),
        width: 18,
        height: 18,
        cornerRadius: 9,
        color: d,
        opacity: 0.95
      }), S.push({
        kind: "rect",
        id: p("vec_tip"),
        x: Math.round(Y - 7),
        y: Math.round(te - 7),
        width: 14,
        height: 14,
        cornerRadius: 7,
        color: z,
        opacity: 1
      }), S.push({
        kind: "text",
        id: p("vec_lbl"),
        x: Math.round(Y + 12),
        y: Math.round(te + 4),
        text: X,
        fontSize: Math.max(12, Math.round(a * 0.036)),
        color: z,
        align: "left",
        opacity: 1
      });
    };
    V(O, F, r, `i'(${O.toFixed(1)}, ${F.toFixed(1)})`), V(L, B, m, `j'(${L.toFixed(1)}, ${B.toFixed(1)})`);
    const J = O * B - L * F;
    S.push({
      kind: "text",
      id: p("vec_det"),
      x: _ + 14,
      y: R + 26,
      text: `det(A) = ${J.toFixed(2)}  |  t=${i.toFixed(2)}s`,
      fontSize: Math.max(12, Math.round(a * 0.034)),
      color: d,
      align: "left",
      opacity: 1
    });
  } else if (e.templateId === "architecture_data_flow") {
    const k = e.nodes.length > 0 ? e.nodes.slice(0, 6) : [
      { id: "n1", label: "输入" },
      { id: "n2", label: "处理" },
      { id: "n3", label: "输出" }
    ], v = k.length, P = Math.max(14, Math.round(T * 0.04)), E = Math.floor((T - P * (v - 1)) / v), M = Math.round(N * 0.44), A = R + Math.round((N - M) * 0.45), y = o * Math.max(1, v - 1);
    for (let O = 0; O < v; O++) {
      const L = _ + O * (E + P), F = y >= O - 0.35, B = Math.abs(y - O) < 0.55;
      if (O < v - 1) {
        const V = L + E, J = A + Math.round(M * 0.5) - 2;
        if (S.push({
          kind: "rect",
          id: p("arch_edge"),
          x: V,
          y: J,
          width: P,
          height: 4,
          cornerRadius: 2,
          color: y >= O ? Oe(r, 0.85) : Oe(u, 0.35),
          opacity: 1
        }), y >= O && y <= O + 1) {
          const K = Ut(y - O);
          S.push({
            kind: "rect",
            id: p("arch_pkt"),
            x: Math.round(V + K * Math.max(4, P - 10)),
            y: J - 5,
            width: 14,
            height: 14,
            cornerRadius: 7,
            color: m,
            opacity: 1
          });
        }
      }
      B && S.push({
        kind: "rect",
        id: p("arch_node_rim"),
        x: L - 3,
        y: A - 3,
        width: E + 6,
        height: M + 6,
        cornerRadius: 14,
        color: r,
        opacity: 0.85
      }), S.push({
        kind: "rect",
        id: p("arch_node"),
        x: L,
        y: A,
        width: E,
        height: M,
        cornerRadius: 12,
        color: B ? Oe(r, 0.82) : c,
        opacity: 0.96
      }), S.push({
        kind: "text",
        id: p("arch_lbl"),
        x: L + Math.round(E * 0.5),
        y: A + Math.round(M * 0.54),
        text: k[O].label,
        fontSize: Math.max(12, Math.round(a * 0.038)),
        color: F ? d : u,
        align: "center",
        opacity: 1
      });
    }
    const w = e.edges.slice(0, 4).map((O) => `${O.from}->${O.to}${O.label ? `(${O.label})` : ""}`).join("   ·   ");
    w && S.push({
      kind: "text",
      id: p("arch_legend"),
      x: _ + Math.round(T * 0.5),
      y: R + N - 8,
      text: w,
      fontSize: Math.max(10, Math.round(a * 0.028)),
      color: r,
      align: "center",
      opacity: 0.92
    });
  } else {
    const k = e.matrixValues.slice(0, 5), v = Math.max(1, k.length), P = Math.max(1, Math.min(5, k[0]?.length ?? 1)), E = v * P, M = Math.min(E - 1, Math.floor(o * E)), A = Math.round(T * 0.64), y = Math.round(N * 0.84), w = 8, O = Math.floor((A - w * (P - 1)) / P), L = Math.floor((y - w * (v - 1)) / v), F = _ + 12, B = R + Math.round((N - y) * 0.5);
    S.push({
      kind: "rect",
      id: p("mat_bracket_l"),
      x: F - 10,
      y: B - 4,
      width: 4,
      height: y + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    }), S.push({
      kind: "rect",
      id: p("mat_bracket_r"),
      x: F + A + 6,
      y: B - 4,
      width: 4,
      height: y + 8,
      cornerRadius: 2,
      color: r,
      opacity: 0.9
    });
    for (let X = 0; X < v; X++) {
      const Y = k[X] ?? [];
      for (let te = 0; te < P; te++) {
        const ve = X * P + te, ee = Y[te] ?? 0, ue = ve === M, fe = ve <= M, xe = F + te * (O + w), ke = B + X * (L + w);
        ue && S.push({
          kind: "rect",
          id: p("mat_cell_rim"),
          x: xe - 2,
          y: ke - 2,
          width: O + 4,
          height: L + 4,
          cornerRadius: 9,
          color: r,
          opacity: 0.9
        }), S.push({
          kind: "rect",
          id: p("mat_cell"),
          x: xe,
          y: ke,
          width: O,
          height: L,
          cornerRadius: 8,
          color: ue ? Oe(r, 0.36) : fe ? c : Oe(c, 0.65),
          opacity: 1
        }), S.push({
          kind: "text",
          id: p("mat_val"),
          x: xe + Math.round(O * 0.5),
          y: ke + Math.round(L * 0.62),
          text: Number.isInteger(ee) ? String(ee) : ee.toFixed(2),
          fontSize: Math.max(12, Math.round(L * 0.42)),
          color: ue ? d : fe ? r : u,
          align: "center",
          opacity: 1
        });
      }
    }
    const V = F + A + 24, J = Math.max(80, _ + T - V), K = e.steps.slice(0, 4), ge = Math.min(
      Math.max(0, K.length - 1),
      Math.floor(o * Math.max(1, K.length))
    ), z = Math.max(26, Math.round(y / Math.max(1, K.length)) - 8);
    for (let X = 0; X < K.length; X++) {
      const Y = B + X * Math.round(y / Math.max(1, K.length)), te = X === ge;
      S.push({
        kind: "rect",
        id: p("mat_step"),
        x: V,
        y: Y,
        width: J,
        height: z,
        cornerRadius: 8,
        color: te ? Oe(r, 0.3) : Oe(c, 0.8),
        opacity: 1
      }), S.push({
        kind: "text",
        id: p("mat_step_lbl"),
        x: V + 10,
        y: Y + Math.round(z * 0.62),
        text: `${X + 1}. ${K[X]}`,
        fontSize: Math.max(11, Math.round(a * 0.032)),
        color: te ? d : u,
        align: "left",
        opacity: 1
      });
    }
  }
  const D = xa(n, a, S);
  return {
    templateId: e.templateId,
    timeSec: i,
    progress: o,
    width: n,
    height: a,
    alphaMode: "straight",
    engine: "builtin_offline_math_explainer",
    scene: e,
    drawOps: S,
    rgba: D
  };
}
function Wa(t, e) {
  if (!t.has(e))
    return t.add(e), e;
  let n = 2;
  for (; t.has(`${e}_${n}`); )
    n += 1;
  const a = `${e}_${n}`;
  return t.add(a), a;
}
function rs(t) {
  const e = /* @__PURE__ */ new Set();
  for (const n of t.tracks)
    for (const a of n.clips)
      for (const i of a.takes)
        e.add(i.id);
  return e;
}
function Yl(t) {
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
  const r = Ft.parse(t.provenance), s = (t.now ?? (() => (/* @__PURE__ */ new Date()).toISOString()))(), c = ce(e), d = ce(e);
  let u = null, m = null;
  for (const C of d.tracks) {
    const $ = C.clips.find((_) => _.id === n);
    if ($) {
      u = C.id, m = $;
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
  const l = rs(d), h = m.takes.map(
    (C) => C.status === "active" ? { ...C, status: "candidate" } : { ...C }
  );
  if (h.length === 0) {
    const C = Wa(
      l,
      `take_${m.id}_original`
    );
    h.push({
      id: C,
      clipId: m.id,
      providerId: "comfyui",
      label: `Original Media (${m.name})`,
      status: "candidate",
      mediaRef: ce(m.mediaRef),
      createdAt: e.updatedAt
    });
  }
  const f = Wa(
    l,
    t.renderTakeId ?? `take_ae_${r.compId}`
  ), b = t.renderTakeLabel ?? `AE Bridge (${r.executionMode}${r.isMock ? " · MOCK" : ""})`, g = {
    uri: r.outputUri,
    kind: "generated",
    mimeType: "video/quicktime",
    metadata: {
      aeCompRef: r
    }
  }, S = {
    id: f,
    clipId: m.id,
    providerId: r.isMock ? "mock" : "comfyui",
    label: b,
    status: "active",
    mediaRef: ce(g),
    createdAt: r.renderedAt
  };
  h.push(S);
  const I = m.metadata ?? {}, p = I.originalMediaRef ?? ce(m.mediaRef);
  if (m.takes = h, m.activeTakeId = f, m.mediaRef = g, m.metadata = {
    ...I,
    originalMediaRef: p,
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
        proposedTakeId: f,
        proposedClip: ce(m),
        provenance: r
      }
    };
  if (!Number.isSafeInteger(d.revision + 1) || d.revision + 1 >= Number.MAX_SAFE_INTEGER)
    throw new RangeError(
      `Project revision ${d.revision} cannot be safely incremented.`
    );
  d.revision = e.revision + 1, d.updatedAt = s;
  const x = ha(d);
  return x.valid ? {
    ok: !0,
    applied: !0,
    project: d,
    previousProject: c,
    trackId: u,
    clipId: m.id,
    takeId: f,
    provenance: r
  } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    currentRevision: e.revision,
    message: `AE round-trip commit violated project invariants: ${x.issues.map((C) => `${C.code}@${C.path}: ${C.message}`).join("; ")}`
  };
}
const Xa = ut({
  id: "dcc.adobe.after-effects",
  version: Ar,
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
function ss() {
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
function cs(t) {
  return /^https?:\/\/([^/?#]+)/i.exec(t.trim())?.[1] ?? null;
}
class Kl {
  manifest;
  discoverHostFn;
  localRunner;
  remoteTransport;
  remoteNodeConfig;
  now;
  constructor(e = {}) {
    this.discoverHostFn = e.discoverHost ?? ss, this.localRunner = e.localRunner, this.remoteTransport = e.remoteTransport, this.remoteNodeConfig = e.remoteNodeConfig ?? e.remoteTransport?.config ?? null, this.now = e.now ?? (() => Date.now());
    const n = this.remoteNodeConfig?.endpoint ? cs(this.remoteNodeConfig.endpoint) : null, a = Xa.sandbox, i = [
      .../* @__PURE__ */ new Set([
        ...a.networkHosts,
        ...n ? [n] : [],
        ...e.manifestOverrides?.sandbox?.networkHosts ?? []
      ])
    ], o = e.manifestOverrides?.sandbox?.secretEnvVars ?? (this.remoteNodeConfig?.authTokenEnvVar ? [this.remoteNodeConfig.authTokenEnvVar] : []);
    this.manifest = ut({
      ...Xa,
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
    )), Te(this.manifest.id, {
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
      throw new W(
        "ABORTED",
        "After Effects bridge invocation was aborted before start.",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = $i.parse(e.template), i = await this.discoverHostFn(), o = Br({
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
        throw new ct(
          "AE_RENDER_FAILED",
          "Tier 1 local_aerender selected, but no localRunner was configured on AeBridgeConnector.",
          {
            remediationHints: [
              "Instantiate via @ovs/ae-bridge/node createNodeAeBridgeConnector() or provide a localRunner."
            ]
          }
        );
      if (!i.aerenderPath)
        throw new ct(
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
        onProgress: (l, h) => {
          n.onProgress?.({
            progress: l,
            stage: "local_aerender",
            message: h,
            isMock: this.localRunner?.isMock
          });
        }
      }), m = Ft.parse({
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
          throw new ct(
            "LOTTIE_PARSE_ERROR",
            "Template format is 'lottie_json' but no lottieDocument payload was supplied."
          );
        const f = Gr(e.lottieDocument), b = {}, g = {};
        for (const [p, x] of Object.entries(c))
          typeof x == "string" && (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(x.trim()) ? g[p] = x : b[p] = x);
        const S = Wr(f, u, {
          textOverrides: b,
          colorOverrides: g,
          width: e.width,
          height: e.height
        });
        n.onProgress?.({
          progress: 1,
          stage: "native_motion_webgpu",
          message: "Lottie frame evaluation complete",
          isMock: !1
        });
        const I = Ft.parse({
          compId: r,
          templateId: a.id,
          templateFormat: a.format,
          executionMode: "native_motion_webgpu",
          fidelity: "native_motion_exact",
          isMock: !1,
          compName: f.name,
          outputUri: `ovs://native-motion/lottie/${encodeURIComponent(r)}.rgba`,
          paramValues: c,
          renderedAt: s,
          warnings: [...o.warnings]
        });
        return Object.freeze({
          executed: !0,
          hostDiscovery: i,
          route: o,
          provenance: I,
          lottieFrame: S,
          isMock: !1,
          warnings: o.warnings
        });
      }
      const m = a.format === "mogrt" ? e.fallbackNativeTemplateId ?? "ovs_tpl_kinetic_title" : Pi(a.id)?.id ?? "ovs_tpl_kinetic_title", l = Hr({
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
      const h = Ft.parse({
        compId: r,
        templateId: a.id,
        templateFormat: a.format,
        executionMode: "native_motion_webgpu",
        fidelity: o.fidelity ?? "native_motion_exact",
        isMock: !1,
        compName: m,
        outputUri: `ovs://native-motion/${encodeURIComponent(m)}/${encodeURIComponent(r)}.rgba`,
        paramValues: l.resolvedParams,
        renderedAt: s,
        warnings: [...o.warnings],
        ...e.mappedParams ? { mappedParams: [...e.mappedParams] } : {},
        ...e.unmappedParams ? { unmappedParams: [...e.unmappedParams] } : {}
      });
      return Object.freeze({
        executed: !0,
        hostDiscovery: i,
        route: o,
        provenance: h,
        nativeFrame: l,
        isMock: !1,
        warnings: o.warnings
      });
    }
    if (o.selectedMode === "remote_ae_node") {
      if (!this.remoteTransport)
        throw new ct(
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
      const m = Ft.parse({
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
    const d = Ft.parse({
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
      provenance: d,
      isMock: !1,
      warnings: o.warnings
    });
  }
  async dispose() {
    this.localRunner?.dispose && await this.localRunner.dispose();
  }
}
const We = Object.freeze({
  veo: "ai.provider.veo",
  kling: "ai.provider.kling",
  runway: "ai.provider.runway",
  flux: "ai.provider.flux",
  comfyui: "ai.provider.comfyui",
  mock: "ai.provider.mock"
}), zi = de({
  width: q().int().positive(),
  height: q().int().positive()
}), ls = Ce([
  "live",
  "mock-sandbox",
  "mock-explicit"
]), Vi = de({
  request: kn,
  batchId: U().min(1).optional(),
  variantId: U().min(1).optional(),
  /**
   * Explicit opt-in to run deterministic sandbox generation on a real adapter.
   * Output is ALWAYS tagged with `isMock: true` and `executionMode: "mock-explicit"`.
   */
  mockMode: Me().optional()
}), Jn = de({
  jobId: U().min(1),
  providerId: fa,
  modelName: U().min(1),
  assetUri: U().min(1),
  thumbnailUri: U().min(1).optional(),
  mimeType: U().min(1),
  mediaKind: Ce(["video", "image", "generated"]),
  seed: q().int(),
  latencyMs: q().finite().nonnegative(),
  costEstimateUsd: q().finite().nonnegative(),
  resolution: zi,
  durationSeconds: q().finite().positive(),
  fps: q().finite().positive(),
  isMock: Me(),
  executionMode: ls,
  warnings: le(U()).default([]),
  completedAt: U().min(1)
});
function Qn() {
  return globalThis;
}
class ji {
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
function _a(t) {
  const e = new ji();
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
function Sa(t, e, n) {
  if (e?.aborted)
    return Promise.reject(n());
  const a = Math.max(0, Math.floor(t));
  if (a === 0)
    return Promise.resolve();
  const i = Qn(), o = i.setTimeout;
  return typeof o != "function" ? Promise.resolve() : new Promise((r, s) => {
    let c = !1, d;
    const u = () => {
      d !== void 0 && (i.clearTimeout?.(d), d = void 0), e?.removeEventListener?.("abort", m);
    }, m = () => {
      c || (c = !0, u(), s(n()));
    };
    e?.addEventListener?.("abort", m, { once: !0 }), d = o(() => {
      c || (c = !0, u(), r());
    }, a);
  });
}
function it(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n += 1)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function yt(t, e, n = "") {
  if (e.seed !== void 0)
    return e.seed;
  const a = `${t}|${e.prompt}|${e.aspectRatio}|${e.durationSeconds}|${n}`;
  return it(a) % 9e5 + 1e5;
}
function Xe(t, e) {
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
function ds(t) {
  return `${t.width}x${t.height}`;
}
function us(t, e, n) {
  const a = new ji();
  let i = !1, o = !1, r, s;
  const c = () => {
    if (a.signal.aborted) return;
    o = !0;
    const l = n("aborted");
    a.abort(l), s?.(l);
  }, d = () => {
    if (a.signal.aborted) return;
    i = !0;
    const l = n("timeout");
    a.abort(l), s?.(l);
  };
  if (t?.aborted)
    c();
  else {
    t?.addEventListener?.("abort", c, {
      once: !0
    });
    const h = Qn().setTimeout;
    typeof h == "function" && Number.isFinite(e) && e > 0 && (r = h(d, e));
  }
  const u = () => {
    r !== void 0 && (Qn().clearTimeout?.(r), r = void 0), t?.removeEventListener?.("abort", c), s = void 0;
  }, m = (l) => a.signal.aborted ? (l.catch(() => {
  }), Promise.reject(
    n(o ? "aborted" : "timeout")
  )) : new Promise((h, f) => {
    let b = !1;
    s = (g) => {
      b || (b = !0, f(g));
    }, l.then(
      (g) => {
        b || (b = !0, h(g));
      },
      (g) => {
        b || (b = !0, f(g));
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
function un(t, e = [], n = []) {
  const a = {
    ...e.length > 0 ? { secretValues: e } : {},
    ...n.length > 0 ? { secretEnvVars: n } : {}
  };
  return we(t, a);
}
function qa(t, e) {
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
  const i = wi(n);
  return i ? e.length > 0 && !Yn(n, e) ? {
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
class an {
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
    this.manifest = ut({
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
      return Te(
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
      return Te(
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
      return Te(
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
    const o = qa(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!o.valid)
      return Te(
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
      return Te(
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
      return Te(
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
        return Te(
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
        }), d = Math.max(0, this.nowFn() - n);
        if (!c.ok) {
          const u = c.status === 401 || c.status === 403;
          return Te(
            this.manifest.id,
            {
              connectorId: this.manifest.id,
              status: u ? "misconfigured" : "unavailable",
              latencyMs: d,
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
        const c = Math.max(0, this.nowFn() - n), d = un(
          s instanceof Error ? s.message : String(s),
          i.secretValues,
          this.descriptor.secretEnvVars
        );
        return Te(
          this.manifest.id,
          {
            connectorId: this.manifest.id,
            status: "unavailable",
            latencyMs: c,
            checkedAt: new Date(this.nowFn()).toISOString(),
            diagnostics: {
              providerId: this.providerId,
              endpointHost: o.host ?? null,
              probeError: d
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
    return Te(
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
      throw new W(
        "CONNECTOR_UNAVAILABLE",
        `Provider '${this.manifest.id}' has been disposed`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new W(
        "ABORTED",
        `Generation on '${this.manifest.id}' was aborted before execution`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = Vi.parse(e);
    if (a.request.durationSeconds > this.capabilities.maxDurationSeconds)
      throw new W(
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
    const o = qa(
      this.endpointUrl ?? void 0,
      this.manifest.sandbox.networkHosts
    );
    if (!o.valid || !this.endpointUrl)
      throw new W(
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
      const l = this.readDeclaredSecret(m, n);
      l ? r[m] = l : s.push(m);
    }
    if (s.length > 0)
      throw new W(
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
    const c = Object.values(r), d = this.buildRedactionContext(c);
    if (!this.#e)
      throw new W(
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
          redactionContext: d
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
      ), l = await this.#e({
        ...m,
        signal: n.signal,
        timeoutMs: n.timeoutMs
      });
      if (n.signal.aborted)
        throw new W(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      const h = Math.max(0, this.nowFn() - u);
      if (!l.ok) {
        const b = un(
          l.bodyText,
          c,
          this.descriptor.secretEnvVars
        ).slice(0, 240);
        throw l.status === 401 || l.status === 403 ? new W(
          "CONNECTOR_MISCONFIGURED",
          `${this.displayName} rejected authentication (HTTP ${l.status}): ${b}`,
          {
            connectorId: this.manifest.id,
            retryable: !1,
            details: { httpStatus: l.status },
            remediationHints: [
              `Verify ${this.manifest.sandbox.secretEnvVars.join(", ") || "provider credentials"} for '${this.displayName}'.`
            ],
            redactionContext: d
          }
        ) : l.status === 429 || l.status >= 500 ? new W(
          "CONNECTOR_UNAVAILABLE",
          `${this.displayName} returned transient HTTP ${l.status}: ${b}`,
          {
            connectorId: this.manifest.id,
            retryable: !0,
            details: {
              httpStatus: l.status,
              transientReason: l.status === 429 ? "rate_limit" : "upstream_5xx"
            },
            remediationHints: [
              `Retry generation for '${this.displayName}' after backoff.`
            ],
            redactionContext: d
          }
        ) : new W(
          "INVOCATION_FAILED",
          `${this.displayName} rejected request (HTTP ${l.status}): ${b}`,
          {
            connectorId: this.manifest.id,
            retryable: !1,
            details: { httpStatus: l.status },
            redactionContext: d
          }
        );
      }
      n.onProgress?.({
        progress: 0.9,
        stage: "parsing",
        message: `Parsing ${this.displayName} response`,
        isMock: !1
      });
      const f = Jn.parse(
        this.parseLiveHttpResponse(l, a.request, h)
      );
      return n.onProgress?.({
        progress: 1,
        stage: "completed",
        message: `${this.displayName} generation complete`,
        isMock: f.isMock
      }), f;
    } catch (m) {
      if (n.signal.aborted)
        throw new W(
          "ABORTED",
          `Generation on '${this.manifest.id}' was aborted`,
          { connectorId: this.manifest.id, retryable: !1, redactionContext: d }
        );
      if (De(m))
        throw new W(m.code, m.message, {
          connectorId: m.connectorId ?? this.manifest.id,
          retryable: m.retryable,
          details: m.details,
          remediationHints: m.remediationHints,
          redactionContext: d
        });
      const l = m instanceof Error ? m.message : String(m), h = un(
        l,
        c,
        this.descriptor.secretEnvVars
      );
      throw new W(
        "CONNECTOR_UNAVAILABLE",
        `${this.displayName} network/transport error: ${h}`,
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
          redactionContext: d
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
    }), this.mockLatencyMs > 0 && await Sa(
      this.mockLatencyMs,
      n.signal,
      () => new W(
        "ABORTED",
        `Explicit mock generation on '${this.manifest.id}' was aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new W(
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
    const i = yt(
      this.providerId,
      e.request,
      e.variantId ?? ""
    ), o = it(
      `${this.providerId}|${this.modelName}|${e.request.prompt}|${i}`
    ).toString(16).padStart(8, "0"), r = Xe(
      e.request.aspectRatio,
      this.providerId
    ), s = Math.max(0, this.nowFn() - a), c = s > 0 ? s : 250 + it(o) % 750;
    return Jn.parse({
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
    const a = kn.parse(e);
    if (n?.aborted)
      throw new W(
        "ABORTED",
        `Submission to '${this.manifest.id}' aborted before start`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = `job_${this.providerId}_${++this.#i}`, o = new Date(this.nowFn()).toISOString(), r = {
      jobId: i,
      providerId: this.providerId,
      modelName: this.modelName,
      submittedAt: o
    }, s = _a(n), c = {
      handle: r,
      controller: s.controller,
      status: "running",
      progress: 0.05
    };
    this.#n.set(i, c);
    const d = {
      requestId: i,
      signal: s.controller.signal,
      timeoutMs: 6e4,
      isFallbackExecution: !1,
      onProgress: (u) => {
        c.status === "running" && (c.progress = u.progress);
      },
      getSecretEnv: (u) => {
        if (!this.manifest.sandbox.secretEnvVars.includes(u))
          throw new W(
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
    return c.promise = this.invoke({ request: a }, d).then((u) => {
      c.status !== "cancelled" && (c.output = u, c.status = "succeeded", c.progress = 1);
    }).catch((u) => {
      if (c.status === "cancelled" || De(u) && u.code === "ABORTED") {
        c.status = "cancelled";
        return;
      }
      c.status = "failed", c.error = un(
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
      throw new W(
        "ABORTED",
        `Poll for '${e}' on '${this.manifest.id}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = this.#n.get(e);
    if (!a)
      throw new W(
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
function on(t, e) {
  if (!t.trim())
    return {};
  try {
    const n = JSON.parse(t);
    return n && typeof n == "object" && !Array.isArray(n) ? n : {};
  } catch {
    throw new W(
      "INVOCATION_FAILED",
      `${e} returned non-JSON payload`,
      { retryable: !1 }
    );
  }
}
function Pe(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "string" && a.trim().length > 0)
      return a.trim();
  }
}
function dt(t, e) {
  for (const n of e) {
    const a = t[n];
    if (typeof a == "number" && Number.isFinite(a))
      return a;
  }
}
const ms = {
  connectorId: We.veo,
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
  fallbackConnectorId: We.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.075,
  flatCostUsd: 0
};
class fs extends an {
  constructor(e = {}) {
    super(ms, e);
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
    const i = on(e.bodyText, this.displayName), o = dt(i, ["seed"]) ?? yt("veo", n), r = Pe(i, ["name", "operationId", "jobId", "id"]) ?? `veo_${it(`${n.prompt}|${o}`).toString(16)}`, s = Pe(i, ["assetUri", "videoUri", "uri"]) ?? `ovs-offline://generativelanguage.googleapis.com/v1beta/operations/${encodeURIComponent(r)}`, c = Pe(i, ["thumbnailUri", "posterUri"]);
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
      costEstimateUsd: dt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Xe(n.aspectRatio, "veo"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const hs = {
  connectorId: We.kling,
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
  fallbackConnectorId: We.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.053,
  flatCostUsd: 0
};
class ps extends an {
  constructor(e = {}) {
    super(hs, e);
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
    const i = on(e.bodyText, this.displayName), o = dt(i, ["seed"]) ?? yt("kling", n), r = Pe(i, ["task_id", "jobId", "id"]) ?? `kling_${it(`${n.prompt}|${o}`).toString(16)}`, s = Pe(i, ["assetUri", "video_url", "uri"]) ?? `ovs-offline://api.klingai.com/v1/videos/tasks/${encodeURIComponent(r)}`, c = Pe(i, ["thumbnailUri", "cover_url"]);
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
      costEstimateUsd: dt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Xe(n.aspectRatio, "kling"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const gs = {
  connectorId: We.runway,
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
  fallbackConnectorId: We.mock,
  mediaKind: "video",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0.047,
  flatCostUsd: 0
};
class bs extends an {
  constructor(e = {}) {
    super(gs, e);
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
    const i = on(e.bodyText, this.displayName), o = dt(i, ["seed"]) ?? yt("runway", n), r = Pe(i, ["id", "taskId", "jobId"]) ?? `runway_${it(`${n.prompt}|${o}`).toString(16)}`, s = Pe(i, ["assetUri", "outputUrl", "uri"]) ?? `ovs-offline://api.dev.runwayml.com/v1/tasks/${encodeURIComponent(r)}`, c = Pe(i, ["thumbnailUri", "previewUrl"]);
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
      costEstimateUsd: dt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Xe(n.aspectRatio, "runway"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const vs = {
  connectorId: We.flux,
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
  fallbackConnectorId: We.mock,
  mediaKind: "image",
  mimeType: "image/png",
  fileExtension: "png",
  costPerSecondUsd: 0,
  flatCostUsd: 0.06
};
class ys extends an {
  constructor(e = {}) {
    super(vs, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Xe(e.aspectRatio, "flux");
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
    const i = on(e.bodyText, this.displayName), o = dt(i, ["seed"]) ?? yt("flux", n), r = Pe(i, ["id", "jobId"]) ?? `flux_${it(`${n.prompt}|${o}`).toString(16)}`, s = Pe(i, ["assetUri", "sample", "imageUrl", "uri"]) ?? `ovs-offline://api.bfl.ml/v1/get_result?id=${encodeURIComponent(r)}`, c = Pe(i, ["thumbnailUri", "sample"]) ?? s;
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
      costEstimateUsd: dt(i, ["costEstimateUsd", "costUsd"]) ?? this.estimateCostUsd(n),
      resolution: Xe(n.aspectRatio, "flux"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
const Ms = {
  connectorId: We.comfyui,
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
  fallbackConnectorId: We.mock,
  mediaKind: "generated",
  mimeType: "video/mp4",
  fileExtension: "mp4",
  costPerSecondUsd: 0,
  flatCostUsd: 0,
  healthProbePath: "/system_stats"
};
class xs extends an {
  constructor(e = {}) {
    super(Ms, e);
  }
  buildLiveHttpRequest(e, n, a, i) {
    const o = n.replace(/\/+$/, ""), r = Xe(e.aspectRatio, "comfyui");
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
          seed: yt("comfyui", e),
          ...e.referenceImageUri ? { reference_image: e.referenceImageUri } : {}
        }
      })
    };
  }
  parseLiveHttpResponse(e, n, a) {
    const i = on(e.bodyText, this.displayName), o = dt(i, ["seed"]) ?? yt("comfyui", n), r = Pe(i, ["prompt_id", "jobId", "id"]) ?? `comfyui_${it(`${n.prompt}|${o}`).toString(16)}`, s = (this.endpointUrl ?? "http://127.0.0.1:8188").replace(/\/+$/, ""), c = Pe(i, ["assetUri", "outputUri", "uri"]) ?? `${s}/view?filename=${encodeURIComponent(r)}.mp4`, d = Pe(i, ["thumbnailUri", "previewUri"]);
    return {
      jobId: r,
      providerId: "comfyui",
      modelName: this.modelName,
      assetUri: c,
      ...d ? { thumbnailUri: d } : {},
      mimeType: "video/mp4",
      mediaKind: "generated",
      seed: Math.trunc(o),
      latencyMs: a,
      costEstimateUsd: 0,
      resolution: Xe(n.aspectRatio, "comfyui"),
      durationSeconds: n.durationSeconds,
      fps: n.fps,
      isMock: !1,
      executionMode: "live",
      warnings: [],
      completedAt: new Date(this.nowFn()).toISOString()
    };
  }
}
class ks {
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
    }), this.manifest = ut({
      id: We.mock,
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
    return this.disposed ? Te(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, disposed: !0 },
      remediationHints: ["Recreate MockSandboxProvider before invoking."]
    }) : e.signal.aborted ? Te(this.manifest.id, {
      connectorId: this.manifest.id,
      status: "unavailable",
      latencyMs: 0,
      checkedAt: new Date(n).toISOString(),
      diagnostics: { isMock: !0, aborted: !0 },
      remediationHints: ["Health check aborted."]
    }) : Te(this.manifest.id, {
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
      throw new W(
        "CONNECTOR_UNAVAILABLE",
        "MockSandboxProvider has been disposed",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    if (n.signal.aborted)
      throw new W(
        "ABORTED",
        "MockSandboxProvider invocation aborted before start",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = Vi.parse(e), i = ++this.invokeCount, o = this.nowFn();
    if (n.onProgress?.({
      progress: 0.2,
      stage: "mock-synthesizing",
      message: "Synthesizing deterministic mock take (isMock=true)",
      isMock: !0
    }), this.onInvokeHook && await this.onInvokeHook(a, i), this.simulatedDelayMs > 0 && await Sa(
      this.simulatedDelayMs,
      n.signal,
      () => new W(
        "ABORTED",
        "MockSandboxProvider invocation aborted during simulated latency",
        { connectorId: this.manifest.id, retryable: !1 }
      )
    ), n.signal.aborted)
      throw new W(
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
    const r = yt(
      "mock",
      a.request,
      a.variantId ?? ""
    ), s = it(
      `mock|${this.modelName}|${a.request.prompt}|${a.request.aspectRatio}|${a.request.durationSeconds}|${r}`
    ).toString(16).padStart(8, "0"), c = Math.max(0, this.nowFn() - o), d = this.reportedLatencyMs ?? (c > 0 ? c : 180 + it(s) % 420);
    return Jn.parse({
      jobId: `mock_sandbox_${s}`,
      providerId: "mock",
      modelName: this.modelName,
      assetUri: `ovs://mock/sandbox/${s}.mp4`,
      thumbnailUri: `ovs://mock/sandbox/${s}.thumb.png`,
      mimeType: "video/mp4",
      mediaKind: "generated",
      seed: r,
      latencyMs: d,
      costEstimateUsd: 0,
      resolution: Xe(a.request.aspectRatio, "mock"),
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
    const a = kn.parse(e);
    if (n?.aborted)
      throw new W(
        "ABORTED",
        "MockSandboxProvider submit aborted",
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const i = `job_mock_${++this.jobSeq}`, o = {
      jobId: i,
      providerId: "mock",
      modelName: this.modelName,
      submittedAt: new Date(this.nowFn()).toISOString()
    }, r = _a(n), s = {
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
      onProgress: (d) => {
        s.status === "running" && (s.progress = d.progress);
      },
      getSecretEnv: () => {
      },
      hasSecretEnv: () => !1
    };
    return s.promise = this.invoke({ request: a }, c).then((d) => {
      s.status !== "cancelled" && (s.output = d, s.status = "succeeded", s.progress = 1);
    }).catch((d) => {
      if (s.status === "cancelled" || De(d) && d.code === "ABORTED") {
        s.status = "cancelled";
        return;
      }
      s.status = "failed", s.error = d instanceof Error ? d.message : String(d);
    }).finally(() => {
      r.dispose();
    }), o;
  }
  async poll(e, n) {
    if (n?.aborted)
      throw new W(
        "ABORTED",
        `MockSandboxProvider poll for '${e}' aborted`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = this.jobs.get(e);
    if (!a)
      throw new W(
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
function Is(t = {}) {
  const e = t.shared ?? {};
  return Object.freeze({
    veo: new fs({ ...e, ...t.veo }),
    kling: new ps({ ...e, ...t.kling }),
    runway: new bs({ ...e, ...t.runway }),
    flux: new ys({ ...e, ...t.flux }),
    comfyui: new xs({ ...e, ...t.comfyui }),
    mock: new ks({
      ...e.now ? { now: e.now } : {},
      ...t.mock
    })
  });
}
function Zl(t, e = {}) {
  const n = Is(e);
  for (const a of Object.values(n))
    t.register(a);
  return n;
}
const _s = Object.freeze({
  maxRetries: 2,
  baseDelayMs: 50,
  maxDelayMs: 1e3,
  backoffMultiplier: 2
});
class Ya {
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
const Ss = /* @__PURE__ */ new Set([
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
]), ws = /* @__PURE__ */ new Set([
  "rate_limit",
  "upstream_5xx",
  "network_error",
  "network_timeout"
]);
function Ts(t) {
  if (!De(t) || Ss.has(t.code) || !t.retryable)
    return !1;
  if (t.code === "TIMEOUT")
    return !0;
  if (t.code === "CONNECTOR_UNAVAILABLE") {
    const e = t.details.httpStatus;
    if (typeof e == "number" && (e === 429 || e >= 500 && e <= 599))
      return !0;
    const n = t.details.transientReason;
    return !!(typeof n == "string" && ws.has(n));
  }
  return !1;
}
function Ka(t) {
  return Math.round(t * 1e4) / 1e4;
}
const Es = {
  veo: 2,
  kling: 2,
  runway: 3,
  flux: 4,
  comfyui: 1,
  mock: 4
};
class Jl {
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
      ...We,
      ...e.connectorIdMap ?? {}
    }, this.perProviderLimits = { ...e.perProviderConcurrency ?? {} }, e.globalMaxConcurrency !== void 0 && e.globalMaxConcurrency > 0 && (this.globalSemaphore = new Ya(e.globalMaxConcurrency)), this.defaultRetryPolicy = Object.freeze({
      ..._s,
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
    const a = this.perProviderLimits[e], i = this.resolveAdapter(e), o = a ?? i?.capabilities.maxConcurrentJobs ?? Es[e] ?? 2, r = new Ya(o);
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
    const n = kn.parse(e.request);
    if (e.providers.length === 0)
      throw new Error("dispatchBatch requires at least one provider");
    const a = Math.max(
      1,
      Math.floor(e.variantsPerProvider ?? 1)
    ), i = e.batchId?.trim() || `batch_${++this.batchSequence}_${this.nowFn()}`, o = new Date(this.nowFn()).toISOString(), r = this.nowFn(), s = {
      ...this.defaultRetryPolicy,
      ...e.retryPolicy ?? {}
    }, c = _a(e.signal), d = c.controller;
    this.activeBatches.set(i, d);
    const u = [], m = (f) => {
      u.push(f);
      try {
        e.onEvent?.(f);
      } catch {
      }
    }, l = [], h = /* @__PURE__ */ new Map();
    for (const f of e.providers)
      for (let b = 0; b < a; b += 1) {
        const g = (h.get(f) ?? 0) + 1;
        h.set(f, g);
        const S = String(g).padStart(2, "0");
        l.push({
          providerId: f,
          variantId: `var_${i}_${f}_${S}`,
          slotIndex: g - 1
        });
      }
    m({
      type: "batch_started",
      batchId: i,
      providers: [...e.providers],
      totalVariants: l.length,
      timestamp: o
    });
    try {
      const b = (await Promise.allSettled(
        l.map(
          (k) => this.executeVariantSlot({
            batchId: i,
            slot: k,
            request: n,
            createdAt: o,
            mockMode: e.mockMode,
            allowMockFallback: e.allowMockFallback ?? !1,
            timeoutMs: e.timeoutMs ?? 3e4,
            retryPolicy: s,
            signal: d.signal,
            emit: m
          })
        )
      )).map((k, v) => {
        if (k.status === "fulfilled")
          return k.value;
        const P = l[v], E = we(
          k.reason instanceof Error ? k.reason.message : String(k.reason)
        );
        return {
          variant: {
            id: P.variantId,
            batchId: i,
            providerId: P.providerId,
            modelName: `${P.providerId}-unknown`,
            status: "failed",
            error: E,
            createdAt: o,
            completedAt: new Date(this.nowFn()).toISOString()
          },
          providerId: P.providerId,
          connectorId: this.connectorIdMap[P.providerId],
          isMock: P.providerId === "mock" || !!e.mockMode,
          executionMode: "failed",
          fallbackUsed: !1,
          fallbackStrategyUsed: "none",
          resolution: Xe(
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
      }), g = Math.max(0, this.nowFn() - r);
      let S = 0, I = 0, p = 0, x = 0, C = 0, $ = 0;
      const _ = /* @__PURE__ */ new Map();
      for (const k of b) {
        const v = _.get(k.providerId) ?? {
          total: 0,
          succeeded: 0,
          failed: 0,
          cancelled: 0,
          latencySum: 0,
          costSum: 0,
          mockCount: 0
        };
        v.total += 1, v.latencySum += k.variant.latencyMs ?? 0;
        const P = k.variant.costEstimateUsd ?? 0;
        v.costSum += P, $ += P, k.variant.status === "succeeded" ? (S += 1, v.succeeded += 1, k.isMock ? (x += 1, v.mockCount += 1) : C += 1) : k.variant.status === "cancelled" ? (p += 1, v.cancelled += 1) : (I += 1, v.failed += 1), _.set(k.providerId, v);
      }
      const R = {};
      for (const [k, v] of _.entries())
        R[k] = Object.freeze({
          providerId: k,
          total: v.total,
          succeeded: v.succeeded,
          failed: v.failed,
          cancelled: v.cancelled,
          avgLatencyMs: v.total > 0 ? Math.round(v.latencySum / v.total) : 0,
          estimatedCostUsd: Ka(v.costSum),
          mockCount: v.mockCount
        });
      const T = As(
        S,
        I,
        p,
        d.signal.aborted
      ), N = po.parse({
        id: i,
        projectId: e.projectId,
        ...e.targetTrackId ? { targetTrackId: e.targetTrackId } : {},
        ...e.targetClipId ? { targetClipId: e.targetClipId } : {},
        prompt: n.prompt,
        ...n.negativePrompt ? { negativePrompt: n.negativePrompt } : {},
        aspectRatio: n.aspectRatio,
        durationSeconds: n.durationSeconds,
        providers: [...e.providers],
        variants: b.map((k) => k.variant),
        status: T,
        createdAt: o
      }), D = Object.freeze({
        totalDurationMs: g,
        totalEstimatedCostUsd: Ka($),
        succeededCount: S,
        failedCount: I,
        cancelledCount: p,
        mockCount: x,
        liveCount: C,
        perProvider: Object.freeze(R)
      });
      return m({
        type: "batch_finished",
        batchId: i,
        status: T,
        totalDurationMs: g,
        totalEstimatedCostUsd: D.totalEstimatedCostUsd,
        succeededCount: S,
        failedCount: I,
        cancelledCount: p,
        mockCount: x,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        batch: N,
        results: Object.freeze(b),
        telemetry: D,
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
      retryPolicy: d,
      signal: u,
      emit: m
    } = e, l = a.providerId, h = this.connectorIdMap[l], f = this.resolveAdapter(l), b = f?.modelName ?? `${l}-default`, g = !!(r || f?.isMock || f?.manifest.isMock || l === "mock"), S = Xe(
      i.aspectRatio,
      l
    ), I = this.nowFn();
    m({
      type: "variant_queued",
      batchId: n,
      variantId: a.variantId,
      providerId: l,
      modelName: b,
      timestamp: new Date(I).toISOString()
    });
    const p = () => new W(
      "ABORTED",
      `Variant '${a.variantId}' (${l}) was cancelled`,
      { connectorId: h, retryable: !1 }
    );
    if (u.aborted)
      return this.buildCancelledRecord({
        batchId: n,
        variantId: a.variantId,
        providerId: l,
        connectorId: h,
        modelName: b,
        isMock: g,
        createdAt: o,
        latencyMs: 0,
        resolution: S,
        request: i,
        attempts: 0,
        emit: m
      });
    const x = this.getProviderSemaphore(l);
    let C = !1, $ = !1;
    try {
      await x.acquire(u, p), C = !0, this.globalSemaphore && (await this.globalSemaphore.acquire(u, p), $ = !0);
      const _ = Math.max(1, 1 + Math.floor(d.maxRetries));
      let R = 0, T;
      for (; R < _; ) {
        if (u.aborted)
          return this.buildCancelledRecord({
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            connectorId: h,
            modelName: b,
            createdAt: o,
            latencyMs: Math.max(0, this.nowFn() - I),
            resolution: S,
            request: i,
            attempts: R,
            emit: m
          });
        R += 1;
        const E = this.nowFn(), M = g ? 0 : f?.estimateCostUsd(i);
        m({
          type: "variant_started",
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          modelName: b,
          attempt: R,
          isMock: g,
          timestamp: new Date(E).toISOString()
        });
        try {
          const A = {
            request: a.slotIndex > 0 && i.seed !== void 0 ? { ...i, seed: i.seed + a.slotIndex } : i,
            batchId: n,
            variantId: a.variantId,
            ...r !== void 0 ? { mockMode: r } : {}
          }, y = await this.invokeSingleProvider({
            providerId: l,
            connectorId: h,
            adapter: f,
            input: A,
            allowMockFallback: s,
            timeoutMs: c,
            signal: u,
            onProgress: (F) => {
              m({
                type: "variant_progress",
                batchId: n,
                variantId: a.variantId,
                providerId: l,
                progress: F.progress,
                ...F.stage ? { stage: F.stage } : {},
                ...F.message ? { message: F.message } : {},
                elapsedMs: Math.max(0, this.nowFn() - I),
                ...M !== void 0 ? { estimatedCostUsd: M } : {},
                isMock: F.isMock ?? g,
                timestamp: new Date(this.nowFn()).toISOString()
              });
            }
          }), w = Math.max(
            y.output.latencyMs,
            this.nowFn() - I
          ), O = y.isMock || y.output.isMock, L = {
            id: a.variantId,
            batchId: n,
            providerId: l,
            modelName: y.output.modelName,
            status: "succeeded",
            seed: y.output.seed,
            costEstimateUsd: y.output.costEstimateUsd,
            latencyMs: w,
            assetUri: y.output.assetUri,
            ...y.output.thumbnailUri ? { thumbnailUri: y.output.thumbnailUri } : {},
            createdAt: o,
            completedAt: y.output.completedAt
          };
          return m({
            type: "variant_completed",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            modelName: L.modelName,
            latencyMs: w,
            costEstimateUsd: y.output.costEstimateUsd,
            seed: y.output.seed,
            isMock: O,
            fallbackUsed: y.fallbackUsed,
            assetUri: y.output.assetUri,
            attempts: R,
            timestamp: new Date(this.nowFn()).toISOString()
          }), Object.freeze({
            variant: L,
            providerId: l,
            connectorId: y.executedConnectorId,
            isMock: O,
            executionMode: y.output.executionMode,
            fallbackUsed: y.fallbackUsed,
            fallbackStrategyUsed: y.fallbackStrategyUsed,
            ...y.fallbackReason ? { fallbackReason: y.fallbackReason } : {},
            resolution: y.output.resolution,
            durationSeconds: y.output.durationSeconds,
            fps: y.output.fps,
            attempts: R,
            warnings: Object.freeze([
              ...y.warnings,
              ...y.output.warnings
            ]),
            remediationHints: Object.freeze([])
          });
        } catch (A) {
          if (T = A, u.aborted || De(A) && A.code === "ABORTED")
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: h,
              modelName: b,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - I),
              resolution: S,
              request: i,
              attempts: R,
              emit: m
            });
          if (!(R < _ && Ts(A)))
            break;
          const w = Math.min(
            d.maxDelayMs,
            Math.round(
              d.baseDelayMs * Math.pow(d.backoffMultiplier, R - 1)
            )
          ), O = we(
            A instanceof Error ? A.message : String(A)
          );
          m({
            type: "variant_retrying",
            batchId: n,
            variantId: a.variantId,
            providerId: l,
            attempt: R,
            maxRetries: d.maxRetries,
            delayMs: w,
            reason: O,
            timestamp: new Date(this.nowFn()).toISOString()
          });
          try {
            await Sa(w, u, p);
          } catch {
            return this.buildCancelledRecord({
              batchId: n,
              variantId: a.variantId,
              providerId: l,
              connectorId: h,
              modelName: b,
              createdAt: o,
              latencyMs: Math.max(0, this.nowFn() - I),
              resolution: S,
              request: i,
              attempts: R,
              emit: m
            });
          }
        }
      }
      const N = Math.max(0, this.nowFn() - I), D = De(T) ? T.code : "INVOCATION_FAILED", k = we(
        T instanceof Error ? T.message : String(T)
      ), v = De(T) ? [...T.remediationHints] : [], P = {
        id: a.variantId,
        batchId: n,
        providerId: l,
        modelName: b,
        status: "failed",
        latencyMs: N,
        error: k,
        createdAt: o,
        completedAt: new Date(this.nowFn()).toISOString()
      };
      return m({
        type: "variant_failed",
        batchId: n,
        variantId: a.variantId,
        providerId: l,
        modelName: b,
        latencyMs: N,
        errorCode: D,
        error: k,
        attempts: R,
        timestamp: new Date(this.nowFn()).toISOString()
      }), Object.freeze({
        variant: P,
        providerId: l,
        connectorId: h,
        isMock: g,
        executionMode: "failed",
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        resolution: S,
        durationSeconds: i.durationSeconds,
        fps: i.fps,
        attempts: R,
        errorCode: D,
        warnings: Object.freeze([]),
        remediationHints: Object.freeze(v)
      });
    } catch (_) {
      if (u.aborted || De(_) && _.code === "ABORTED")
        return this.buildCancelledRecord({
          batchId: n,
          variantId: a.variantId,
          providerId: l,
          connectorId: h,
          modelName: b,
          isMock: g,
          createdAt: o,
          latencyMs: Math.max(0, this.nowFn() - I),
          resolution: S,
          request: i,
          attempts: 0,
          emit: m
        });
      throw _;
    } finally {
      $ && this.globalSemaphore && this.globalSemaphore.release(), C && x.release();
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
      onProgress: d
    } = e, u = o.mockMode === !0 && !i?.isMock && !i?.manifest.isMock;
    if (this.registry && this.registry.has(a) && !u) {
      const f = await this.registry.invokeWithPolicy(a, o, {
        timeoutMs: s,
        signal: c,
        onProgress: d,
        allowFallback: r,
        allowMockFallback: r
      });
      return {
        output: f.output,
        executedConnectorId: f.connectorId,
        fallbackUsed: f.fallbackUsed,
        fallbackStrategyUsed: f.fallbackStrategyUsed,
        ...f.fallbackReason ? { fallbackReason: f.fallbackReason } : {},
        isMock: f.isMock || f.output.isMock,
        warnings: f.warnings
      };
    }
    if (!i)
      throw new W(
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
      throw new W(
        "SANDBOX_VIOLATION",
        `timeoutMs must be a positive finite number (received ${String(s)})`,
        { connectorId: a, retryable: !1 }
      );
    const m = `direct_${a}_${this.nowFn()}`, l = us(
      c,
      s,
      (f) => new W(
        f === "aborted" ? "ABORTED" : "TIMEOUT",
        f === "aborted" ? `Direct invocation '${m}' on '${a}' was aborted by caller` : `Direct invocation '${m}' on '${a}' timed out after ${s}ms`,
        {
          connectorId: a,
          retryable: f === "timeout",
          details: { requestId: m, timeoutMs: s }
        }
      )
    ), h = {
      requestId: m,
      signal: l.signal,
      timeoutMs: s,
      isFallbackExecution: !1,
      onProgress: d,
      getSecretEnv: () => {
      },
      hasSecretEnv: () => !1
    };
    try {
      const f = Promise.resolve().then(
        () => i.invoke(o, h)
      ), b = await l.raceAbort(f);
      return {
        output: b,
        executedConnectorId: i.manifest.id,
        fallbackUsed: !1,
        fallbackStrategyUsed: "none",
        isMock: i.isMock || i.manifest.isMock || b.isMock,
        warnings: []
      };
    } catch (f) {
      throw l.isParentAborted() ? new W(
        "ABORTED",
        `Direct invocation '${m}' on '${a}' was aborted by caller`,
        { connectorId: a, retryable: !1, cause: f }
      ) : l.isTimedOut() ? new W(
        "TIMEOUT",
        `Direct invocation '${m}' on '${a}' timed out after ${s}ms`,
        { connectorId: a, retryable: !0, details: { requestId: m, timeoutMs: s }, cause: f }
      ) : f;
    } finally {
      l.dispose();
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
function As(t, e, n, a) {
  return a && n > 0 ? "cancelled" : t > 0 && e === 0 && n === 0 ? "completed" : t > 0 && (e > 0 || n > 0) ? "partial" : n > 0 && e === 0 ? "cancelled" : "failed";
}
const Hi = de({
  takeId: U().min(1),
  batchId: U().min(1),
  variantId: U().min(1),
  providerId: fa,
  modelName: U().min(1),
  label: U().min(1),
  prompt: U().min(1),
  seed: q().int().nullable(),
  latencyMs: q().finite().nonnegative().nullable(),
  costEstimateUsd: q().finite().nonnegative().nullable(),
  resolution: zi,
  durationSeconds: q().finite().positive(),
  fps: q().finite().positive(),
  isMock: Me(),
  assetUri: U().min(1).optional(),
  thumbnailUri: U().min(1).optional(),
  mimeType: U().min(1).optional(),
  score: q().min(0).max(1).optional(),
  createdAt: U().min(1)
});
function Cs(t, e, n = {}) {
  const a = n.isMock ?? (t.providerId === "mock" || t.modelName.toLowerCase().includes("mock")), i = n.resolution ?? Xe(e.aspectRatio, t.providerId), o = n.fps ?? 24;
  return Hi.parse({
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
function Ql(t, e, n = {}) {
  return Cs(t.variant, e, {
    ...n,
    isMock: t.isMock,
    resolution: t.resolution,
    fps: t.fps
  });
}
function ed(t) {
  const e = Hi.parse(t.take), n = e.assetUri ?? `ovs://${e.isMock ? "mock" : "media"}/${e.providerId}/${e.variantId}`, a = e.providerId === "flux" ? "image" : (e.providerId === "mock", "generated"), i = e.mimeType ?? (e.providerId === "flux" ? "image/png" : "video/mp4"), o = pe(
    ie(0, e.fps),
    qt(e.durationSeconds, e.fps)
  );
  return go.parse({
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
        resolution: ds(e.resolution),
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
class st extends Error {
  code = "SSRF_HOST_BLOCKED";
  status = 403;
  statusCode = 403;
  blockedUrl;
  constructor(e, n) {
    super(e), this.name = "FalSsrfBlockedError", this.blockedUrl = n;
  }
}
const Rs = /^\d{1,3}(?:\.\d{1,3}){3}$/, Os = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
function Ns(t) {
  const e = t.toLowerCase().replace(/\.$/, "");
  return !!(e.startsWith("[") || e.includes(":") || Rs.test(e) || /^0x[0-9a-f]+$/i.test(e) || /^\d+$/.test(e) || e === "localhost" || e.endsWith(".localhost") || e.endsWith(".local"));
}
function $s() {
  return globalThis;
}
function Ps(t, e) {
  if (typeof t != "string" || t.trim().length === 0)
    throw new st(
      `SSRF_HOST_BLOCKED: empty ${e} URL`,
      String(t ?? "")
    );
  if (/[\u0000-\u0020\u007f-\u009f\s]/.test(t))
    throw new st(
      `SSRF_HOST_BLOCKED: ${e} URL contains whitespace or control characters`,
      t
    );
  const n = $s().URL;
  if (typeof n != "function")
    throw new st(
      `SSRF_HOST_BLOCKED: URL parser unavailable for ${e}`,
      t
    );
  let a;
  try {
    a = new n(t);
  } catch {
    throw new st(
      `SSRF_HOST_BLOCKED: malformed ${e} URL`,
      t
    );
  }
  if (a.protocol !== "https:")
    throw new st(
      `SSRF_HOST_BLOCKED: ${e} URL must use strict https: protocol (received "${a.protocol}")`,
      t
    );
  if (a.username.length > 0 || a.password.length > 0)
    throw new st(
      `SSRF_HOST_BLOCKED: ${e} URL must not embed credentials`,
      t
    );
  if (a.port !== "" && a.port !== "443")
    throw new st(
      `SSRF_HOST_BLOCKED: ${e} URL must use default HTTPS port 443 (received port "${a.port}")`,
      t
    );
  if (Ns(a.hostname))
    throw new st(
      `SSRF_HOST_BLOCKED: IP literal or loopback/private host "${a.hostname}" is strictly forbidden`,
      t
    );
  return a;
}
function Fs(t) {
  const n = Ps(t, "fal media reference").hostname.replace(/\.$/, "").split(".");
  if (!/^https:\/\/[^/?#@\\]+(?=[/?#]|$)/i.test(t) || t.includes("\\") || n.length < 2 || n.some((a) => !Os.test(a)))
    throw new st("SSRF_HOST_BLOCKED: invalid fal media reference URL", t);
  return t;
}
const wt = U().transform(Fs), ea = de({
  prompt: U().refine((t) => t.trim().length > 0, "must not be blank"),
  resolution: bo.optional(),
  audio: Me().optional(),
  enable_safety_checker: Me().optional()
}), Gi = q().finite().transform(vo).optional(), Za = ea.extend({
  duration: Gi,
  aspect_ratio: yo.optional()
}), Un = {
  reference_image_urls: le(wt).max(50).optional(),
  reference_video_urls: le(wt).max(10).optional(),
  reference_audio_urls: le(wt).max(10).optional()
};
Za.extend({
  start_image_url: wt.optional(),
  end_image_url: wt.optional()
}), Za.extend(Un), ea.extend({
  ...Un,
  video_url: wt
}), ea.extend({
  video_url: wt,
  reference_video_urls: Un.reference_video_urls,
  duration: Gi
});
de({
  endpoint_id: U(),
  kind: U().nullish(),
  metadata: de({
    display_name: U(),
    category: Mo,
    description: U().nullish(),
    status: U().nullish(),
    tags: le(U()).nullish(),
    thumbnail_url: U().nullish(),
    model_url: U().nullish(),
    license_type: U().nullish(),
    kind: U().nullish()
  })
});
de({
  models: le(Mi()),
  next_cursor: U().min(1).max(2048).nullish(),
  has_more: Me().optional()
});
de({
  endpoint_id: U(),
  unit_price: q().finite().nonnegative().nullish(),
  unit: U().nullish(),
  currency: U()
});
de({ prices: le(Mi()) });
const Wi = "builtin.local-tts", Ls = "Samantha", Ds = "Tingting", Us = Ce([
  "macos_say",
  "builtin_pcm_cadence",
  "external_mcp"
]), Xi = nn([Ge(1), Ge(2)]);
de({
  text: U().trim().min(1, "Voiceover synthesis text must be a non-empty string"),
  voiceProfile: pa,
  outputPath: U().min(1, "outputPath must be a non-empty filesystem path"),
  sampleRateHz: fi.default(48e3),
  channels: Xi.default(2)
});
de({
  outputPath: U().min(1),
  sampleRateHz: fi,
  channels: Xi,
  durationSeconds: q().finite().positive(),
  rmsDb: q().finite(),
  tier: hi,
  connectorId: U().min(1),
  synthesisBackend: Us,
  isMock: Ge(!1),
  voiceProfileId: U().min(1),
  voiceName: U().min(1),
  warnings: le(U()).default([])
});
function Bs(t) {
  return t.trim().toLowerCase().startsWith("zh") ? Ds : Ls;
}
function td(t = {}) {
  const e = t.language ?? "en-US", n = Bs(e), a = t.externalVoiceId ?? n, i = t.displayName ?? `Built-in Narrator (${a})`, o = pa.parse({
    id: t.id ?? "voice-builtin-default",
    displayName: i,
    tier: t.tier ?? "builtin_baseline",
    connectorId: t.connectorId ?? Wi,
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
function nd(t) {
  return Object.freeze(pa.parse(t));
}
const zs = -14, Vs = -1, js = 11;
de({
  input_i: q().finite(),
  input_tp: q().finite(),
  input_lra: q().finite(),
  input_thresh: q().finite(),
  target_offset: q().finite(),
  output_i: q().finite().optional(),
  output_tp: q().finite().optional(),
  output_lra: q().finite().optional(),
  output_thresh: q().finite().optional(),
  normalization_type: U().min(1).optional()
});
function ad(t = zs, e = {}) {
  const n = xo.parse({
    sampleRateHz: e.sampleRateHz ?? 48e3,
    targetLufs: e.targetLufs ?? t,
    truePeakDbtp: e.truePeakDbtp ?? Vs,
    loudnessRangeLu: e.loudnessRangeLu ?? js,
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
const Hs = Object.freeze(["audio:tts", "audio:auto-ducking", "audio:loudness-norm"]);
class id {
  manifest;
  isHealthyCheck;
  executor;
  now;
  constructor(e = {}) {
    const n = e.id ?? Wi;
    this.isHealthyCheck = e.isHealthy, this.executor = e.executor, this.now = e.now ?? (() => Date.now()), this.manifest = ut({
      id: n,
      version: "1.0.0",
      displayName: e.displayName ?? "OVS Built-in Audio Consistency (Local TTS + FFmpeg Ducking & Loudnorm)",
      description: "Zero-external-MCP baseline audio consistency engine providing real 48kHz voiceover synthesis, sidechain auto-ducking, and dual-pass EBU R128 loudness normalization.",
      kind: "audio-subtitle",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...Hs],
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
const Gs = 5, qi = /* @__PURE__ */ new Set([
  "character",
  "product_sku",
  "scene"
]), Ws = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/.+$/, Xs = /^(?:javascript|vbscript):/i, qs = /^data:image\/[a-zA-Z0-9.+-]+(?:;[a-zA-Z0-9=.+-]+)*,/;
function Ja() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function wa(t) {
  if (typeof t != "string")
    return !1;
  const e = t.trim();
  return e.length === 0 || /[\s\0]/.test(e) || Xs.test(e) ? !1 : e.startsWith("data:") ? qs.test(e) : e.startsWith("/") ? e.length > 1 : Ws.test(e);
}
function Ys(t) {
  return qi.has(t);
}
class Yi extends Error {
  code = "ASSET_REFERENCE_MISSING";
  issues;
  lockResolution;
  constructor(e, n) {
    super(e), this.name = "ConsistencyPreflightError", this.issues = n.errors, this.lockResolution = n;
  }
}
function Ks(t, e) {
  return t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId;
}
function mn(t, e, n, a, i, o) {
  return Object.freeze({
    code: t,
    severity: e,
    lockId: n,
    assetId: a,
    scope: i,
    message: o
  });
}
function Ta(t, e, n = {}, a = {}) {
  const i = Ja(), o = a.validateSchemas ?? !0, r = a.requireVisualReferenceUris ?? !0, s = a.budgetMs ?? Gs, c = o ? t.map((I) => ko.parse(I)) : t.map((I) => ({
    ...I,
    canonicalTraitTokens: I.canonicalTraitTokens ?? [],
    referenceUris: I.referenceUris ?? []
  })), d = o ? e.map((I) => Io.parse(I)) : [...e], u = [], m = [];
  for (const I of d)
    I.enabled ? Ks(I, n) || m.push(I.id) : u.push(I.id);
  const l = _o(
    c,
    d,
    n
  ), h = [], f = [];
  for (const I of l.warnings)
    I.code === "DUPLICATE_LOCK_SAME_SCOPE" && f.push(Object.freeze({ ...I }));
  for (const I of l.effectiveLocks) {
    const { lock: p, asset: x, assetId: C } = I;
    if (!x) {
      h.push(
        mn(
          "ASSET_REFERENCE_MISSING",
          "error",
          p.id,
          C,
          p.scope,
          `ConsistencyLock '${p.id}' references missing assetId '${C}'.`
        )
      );
      continue;
    }
    if (qi.has(x.kind)) {
      if (x.referenceUris.filter(wa).length === 0) {
        const _ = p.strength === "strict" && r ? "error" : "warning", R = mn(
          "ASSET_REFERENCE_MISSING",
          _,
          p.id,
          x.id,
          p.scope,
          `Visual asset '${x.id}' (${x.kind}) has no usable referenceUris for ${p.strength} ConsistencyLock '${p.id}'.`
        );
        _ === "error" ? h.push(R) : f.push(R);
      }
      continue;
    }
    if (x.kind === "brand_palette" && (!x.brandHexColors || x.brandHexColors.length === 0)) {
      const $ = p.strength === "strict" ? "error" : "warning", _ = mn(
        "ASSET_REFERENCE_MISSING",
        $,
        p.id,
        x.id,
        p.scope,
        `Brand palette asset '${x.id}' has no brandHexColors defined for ${p.strength} ConsistencyLock '${p.id}'.`
      );
      $ === "error" ? h.push(_) : f.push(_);
      continue;
    }
    if (x.kind === "lut_preset" && !x.lutId) {
      const $ = p.strength === "strict" ? "error" : "warning", _ = mn(
        "ASSET_REFERENCE_MISSING",
        $,
        p.id,
        x.id,
        p.scope,
        `LUT preset asset '${x.id}' is missing lutId for ${p.strength} ConsistencyLock '${p.id}'.`
      );
      $ === "error" ? h.push(_) : f.push(_);
    }
  }
  const b = Object.freeze(
    l.effectiveLocks.map(
      (I) => Object.freeze({
        assetId: I.assetId,
        lock: Yt(I.lock),
        asset: I.asset ? Yt(I.asset) : null,
        effectiveScope: I.effectiveScope,
        overriddenLockIds: Object.freeze([...I.overriddenLockIds])
      })
    )
  ), g = Math.max(0, Ja() - i), S = Object.freeze([...h, ...f]);
  return Object.freeze({
    target: Yt(l.target),
    effectiveLocks: b,
    valid: h.length === 0,
    errors: Object.freeze(h),
    warnings: Object.freeze(f),
    issues: S,
    ignoredDisabledLockIds: Object.freeze(u),
    nonMatchingScopeLockIds: Object.freeze(m),
    resolutionDurationMs: g,
    budgetMs: s,
    withinLatencyBudget: g <= s
  });
}
const Zs = Ce([
  "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE",
  "SEED_ANCHOR_CONFLICT",
  "FRAMING_ANCHOR_CONFLICT",
  "SEED_NOT_SUPPORTED_BY_PROVIDER",
  "REFERENCE_IMAGES_TRUNCATED"
]), Js = de({
  code: Zs,
  message: U().min(1),
  lockIds: le(U().min(1)),
  assetIds: le(U().min(1)).optional(),
  providerId: U().min(1).optional()
}), Qs = de({
  lutId: U().min(1).optional(),
  brandHexColors: le(U().min(1)).optional()
});
de({
  appliedLockIds: le(U().min(1)),
  visualReferenceLockIds: le(U().min(1)).optional(),
  canonicalTraitTokens: le(U().min(1)),
  promptConstraintBlock: U(),
  primaryReferenceUris: le(U().min(1)),
  seedAnchor: q().int().optional(),
  framingAnchor: pi.optional(),
  paletteLutRef: Qs.optional(),
  tier: hi,
  warnings: le(Js)
});
const ta = {
  project: 1,
  track: 2,
  clip: 3
}, Qa = {
  guided: 1,
  strict: 2
};
function ec(t) {
  return Object.freeze(
    [...t].sort((e, n) => {
      const a = ta[n.effectiveScope] - ta[e.effectiveScope];
      if (a !== 0)
        return a;
      const i = Qa[n.lock.strength] - Qa[e.lock.strength];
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
function Tt(t) {
  return Object.freeze({
    code: t.code,
    message: t.message,
    lockIds: Object.freeze([...t.lockIds]),
    ...t.assetIds !== void 0 ? { assetIds: Object.freeze([...t.assetIds]) } : {},
    ...t.providerId !== void 0 ? { providerId: t.providerId } : {}
  });
}
function tc(t) {
  if (t.assetSummaries.length === 0)
    return "";
  const e = [
    "[OVS_CONSISTENCY_CONSTRAINTS]",
    `[ASSETS] ${t.assetSummaries.join("; ")}`
  ];
  return t.canonicalTraitTokens.length > 0 && e.push(`[TRAITS] ${t.canonicalTraitTokens.join(", ")}`), t.framingAnchor !== void 0 && e.push(`[FRAMING] ${t.framingAnchor}`), t.paletteLutRef?.brandHexColors && t.paletteLutRef.brandHexColors.length > 0 && e.push(`[PALETTE] ${t.paletteLutRef.brandHexColors.join(", ")}`), t.paletteLutRef?.lutId !== void 0 && e.push(`[LUT] ${t.paletteLutRef.lutId}`), t.seedAnchor !== void 0 && e.push(`[SEED_ANCHOR] ${String(t.seedAnchor)}`), e.push("[/OVS_CONSISTENCY_CONSTRAINTS]"), e.join(`
`);
}
function nc(t) {
  return "effectiveLocks" in t && Array.isArray(t.effectiveLocks);
}
function ac(t) {
  return "resolutionDurationMs" in t && "ignoredDisabledLockIds" in t && "nonMatchingScopeLockIds" in t && "budgetMs" in t && "withinLatencyBudget" in t;
}
function Ki(t, e = {}) {
  const n = nc(t) ? t : Ta(
    t.assets,
    t.locks,
    t.target,
    t.resolverOptions
  );
  if (e.strictPreflight && !n.valid) {
    const k = ac(n) ? n : Object.freeze({
      ...n,
      ignoredDisabledLockIds: Object.freeze([]),
      nonMatchingScopeLockIds: Object.freeze([]),
      resolutionDurationMs: 0,
      budgetMs: 5,
      withinLatencyBudget: !0
    });
    throw new Yi(
      `Consistency preflight failed with ${n.errors.length} error(s): ${n.errors.map((v) => v.message).join("; ")}`,
      k
    );
  }
  const a = e.tier ?? "builtin_baseline", i = ec(n.effectiveLocks), o = [], r = [], s = [], c = /* @__PURE__ */ new Map(), d = [], u = [], m = /* @__PURE__ */ new Set(), l = [];
  for (const k of n.issues)
    l.push(
      Tt({
        code: k.code,
        message: k.message,
        lockIds: [k.lockId],
        assetIds: [k.assetId]
      })
    );
  let h;
  const f = [];
  let b;
  const g = [];
  let S;
  const I = [], p = /* @__PURE__ */ new Set();
  let x = 0;
  for (const k of i) {
    const { lock: v, asset: P } = k;
    if (!P)
      continue;
    o.push(v.id);
    const E = P.referenceUris.map((y) => y.trim()).filter(wa);
    (Ys(P.kind) || E.length > 0) && r.push(v.id), s.push(
      `${P.name} (${P.kind}, ${v.strength}, w=${v.weight.toFixed(2)})`
    );
    const M = (v.strength === "strict" ? 2 : 1) * Math.max(0, v.weight), A = ta[k.effectiveScope];
    for (const y of P.canonicalTraitTokens) {
      const w = y.trim();
      if (w.length === 0)
        continue;
      const O = w.toLowerCase(), L = c.get(O);
      L ? (M > L.score || M === L.score && A > L.scopeRank) && (L.token = w, L.score = M, L.scopeRank = A) : (c.set(O, {
        token: w,
        score: M,
        scopeRank: A,
        order: x
      }), x += 1);
    }
    if (E.length > 0) {
      d.push(E[0]);
      for (let y = 1; y < E.length; y += 1)
        u.push(E[y]);
    }
    if (typeof P.seedAnchor == "number" && Number.isInteger(P.seedAnchor) && (f.push({
      lockId: v.id,
      assetId: P.id,
      value: P.seedAnchor
    }), h === void 0 && (h = P.seedAnchor)), P.framingAnchor !== void 0 && (g.push({
      lockId: v.id,
      assetId: P.id,
      value: P.framingAnchor
    }), b === void 0 && (b = P.framingAnchor)), P.lutId !== void 0 && S === void 0 && (S = P.lutId), P.brandHexColors)
      for (const y of P.brandHexColors) {
        const w = y.trim().toUpperCase();
        w.length > 0 && !p.has(w) && (p.add(w), I.push(w));
      }
  }
  const C = new Set(f.map((k) => k.value));
  C.size > 1 && h !== void 0 && l.push(
    Tt({
      code: "SEED_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting seedAnchor values (${[...C].join(", ")}); selected highest-priority seedAnchor ${h}.`,
      lockIds: f.map((k) => k.lockId),
      assetIds: f.map((k) => k.assetId)
    })
  );
  const $ = new Set(g.map((k) => k.value));
  $.size > 1 && b !== void 0 && l.push(
    Tt({
      code: "FRAMING_ANCHOR_CONFLICT",
      message: `Multiple consistency locks specify conflicting framingAnchor values (${[...$].join(", ")}); selected highest-priority framingAnchor '${b}'.`,
      lockIds: g.map((k) => k.lockId),
      assetIds: g.map((k) => k.assetId)
    })
  );
  const _ = [];
  for (const k of [...d, ...u])
    m.has(k) || (m.add(k), _.push(k));
  const R = [...c.values()].sort((k, v) => v.score !== k.score ? v.score - k.score : v.scopeRank !== k.scopeRank ? v.scopeRank - k.scopeRank : k.order - v.order).map((k) => k.token), T = e.maxTraitTokens !== void 0 && e.maxTraitTokens >= 0 ? R.slice(0, e.maxTraitTokens) : R, N = S !== void 0 || I.length > 0 ? Object.freeze({
    ...S !== void 0 ? { lutId: S } : {},
    ...I.length > 0 ? { brandHexColors: Object.freeze(I) } : {}
  }) : void 0, D = tc({
    assetSummaries: s,
    canonicalTraitTokens: T,
    framingAnchor: b,
    paletteLutRef: N,
    seedAnchor: h
  });
  return Object.freeze({
    appliedLockIds: Object.freeze(o),
    visualReferenceLockIds: Object.freeze(r),
    canonicalTraitTokens: Object.freeze(T),
    promptConstraintBlock: D,
    primaryReferenceUris: Object.freeze(_),
    ...h !== void 0 ? { seedAnchor: h } : {},
    ...b !== void 0 ? { framingAnchor: b } : {},
    ...N !== void 0 ? { paletteLutRef: N } : {},
    tier: a,
    warnings: Object.freeze(l)
  });
}
function ic(t, e, n, a = {}) {
  const i = n.trim(), o = a.promptPlacement ?? "prefix", r = t.warnings.map(Tt), s = t.promptConstraintBlock.length === 0 ? i : i.length === 0 ? t.promptConstraintBlock : o === "suffix" ? `${i}

${t.promptConstraintBlock}` : `${t.promptConstraintBlock}

${i}`;
  let c = t.seedAnchor;
  if (t.seedAnchor !== void 0 && e.supportsSeed === !1 && (c = void 0, r.push(
    Tt({
      code: "SEED_NOT_SUPPORTED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: t.appliedLockIds,
      message: `Provider '${e.providerId}' does not support deterministic seed control; seedAnchor ${t.seedAnchor} was omitted.`
    })
  )), e.supportsReferenceImages) {
    const l = e.maxReferenceImages !== void 0 && Number.isInteger(e.maxReferenceImages) && e.maxReferenceImages > 0 ? e.maxReferenceImages : void 0, h = l !== void 0 && t.primaryReferenceUris.length > l ? t.primaryReferenceUris.slice(0, l) : [...t.primaryReferenceUris];
    return l !== void 0 && t.primaryReferenceUris.length > l && r.push(
      Tt({
        code: "REFERENCE_IMAGES_TRUNCATED",
        providerId: e.providerId,
        lockIds: t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? t.visualReferenceLockIds : t.appliedLockIds,
        message: `Provider '${e.providerId}' accepts at most ${l} reference image(s); truncated ${t.primaryReferenceUris.length} URI(s) to top ${l} by priority.`
      })
    ), Object.freeze({
      providerId: e.providerId,
      prompt: s,
      basePrompt: i,
      promptConstraintBlock: t.promptConstraintBlock,
      canonicalTraitTokens: Object.freeze([...t.canonicalTraitTokens]),
      referenceImageUris: Object.freeze(h),
      ...h[0] !== void 0 ? { referenceImageUri: h[0] } : {},
      ...c !== void 0 ? { seed: c } : {},
      ...t.framingAnchor !== void 0 ? { framing: t.framingAnchor } : {},
      ...t.paletteLutRef !== void 0 ? { paletteLutRef: Yt(t.paletteLutRef) } : {},
      appliedLockIds: Object.freeze([...t.appliedLockIds]),
      ignoredLockIds: Object.freeze([]),
      referenceImagesApplied: h.length > 0,
      tier: t.tier,
      warnings: Object.freeze(r)
    });
  }
  const d = t.visualReferenceLockIds && t.visualReferenceLockIds.length > 0 ? [...t.visualReferenceLockIds] : t.primaryReferenceUris.length > 0 ? [...t.appliedLockIds] : [], u = new Set(d), m = t.appliedLockIds.filter(
    (l) => !u.has(l)
  );
  return (d.length > 0 || t.primaryReferenceUris.length > 0) && r.push(
    Tt({
      code: "CONSISTENCY_LOCK_IGNORED_BY_PROVIDER",
      providerId: e.providerId,
      lockIds: d,
      message: `Provider '${e.providerId}' does not support reference images; visual consistency lock(s) [${d.join(", ")}] were NOT applied as reference images (prompt constraint tokens only).`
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
    ...t.paletteLutRef !== void 0 ? { paletteLutRef: Yt(t.paletteLutRef) } : {},
    appliedLockIds: Object.freeze(m),
    ignoredLockIds: Object.freeze(d),
    referenceImagesApplied: !1,
    tier: t.tier,
    warnings: Object.freeze(r)
  });
}
const oc = Object.freeze([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock"
]), rc = "builtin.ovs.consistency.reference-pack", sc = /(?:node[_-]?graph|infinite[_-]?canvas|canvas[_-]?(?:ui|editor|view)|workflow[_-]?(?:ui|editor|canvas)|open[_-]?ui|comfy[_-]?ui[_-]?graph)/i;
class cc {
  manifest;
  nowFn;
  constructor(e = {}) {
    this.nowFn = e.now ?? (() => Date.now()), this.manifest = ut({
      id: e.id ?? rc,
      version: e.version ?? "1.0.0",
      displayName: e.displayName ?? "Built-in Reference Pack Consistency Engine",
      description: "Zero-MCP built-in consistency engine compiling layered asset locks into structured Reference Packs.",
      kind: "ai-provider",
      tier: "builtin_baseline",
      headlessOnly: !0,
      isMock: !1,
      capabilities: [...oc],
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
      throw new W(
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
      throw new W(
        "ABORTED",
        `Reference pack compilation aborted for '${this.manifest.id}'`,
        { connectorId: this.manifest.id, retryable: !1 }
      );
    const a = Ta(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    ), i = Ki(a, {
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
function lc(t, e) {
  for (const n of e)
    if (sc.test(n.mcpToolName))
      throw new W(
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
function dc(t) {
  if (t.headlessOnly !== !0)
    throw new W(
      "INVALID_MANIFEST",
      `Consistency connector '${t.id}' must declare headlessOnly: true`,
      { connectorId: t.id, retryable: !1 }
    );
  if (t.kind === "mcp-external") {
    const e = dr.parse(t);
    lc(e.id, e.toolBindings);
  }
}
function uc(t) {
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
function na(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Zi(t) {
  return na(t) && t.tier === "external_enhanced" && typeof t.connectorId == "string" && typeof t.toolName == "string" && Array.isArray(t.content) && typeof t.isError == "boolean";
}
function mc(t, e) {
  const n = Zi(e) ? e.structuredContent : e;
  if (!na(n))
    return Object.freeze({
      ...t,
      tier: "external_enhanced"
    });
  const a = new Set(
    t.canonicalTraitTokens.map((f) => f.toLowerCase())
  ), i = [...t.canonicalTraitTokens], o = n.additionalTraitTokens ?? n.canonicalTraitTokens;
  if (Array.isArray(o)) {
    for (const f of o)
      if (typeof f == "string") {
        const b = f.trim();
        b.length > 0 && !a.has(b.toLowerCase()) && (a.add(b.toLowerCase()), i.push(b));
      }
  }
  const r = /* @__PURE__ */ new Set(), s = [], c = n.enhancedReferenceUris ?? n.primaryReferenceUris;
  if (Array.isArray(c))
    for (const f of c)
      typeof f == "string" && wa(f) && !r.has(f.trim()) && (r.add(f.trim()), s.push(f.trim()));
  for (const f of t.primaryReferenceUris)
    r.has(f) || (r.add(f), s.push(f));
  const d = typeof n.promptConstraintBlock == "string" && n.promptConstraintBlock.trim().length > 0 ? n.promptConstraintBlock : t.promptConstraintBlock, u = typeof n.seedAnchor == "number" && Number.isInteger(n.seedAnchor) ? n.seedAnchor : t.seedAnchor, m = pi.safeParse(n.framingAnchor), l = m.success ? m.data : t.framingAnchor;
  let h = t.paletteLutRef;
  if (na(n.paletteLutRef)) {
    const f = n.paletteLutRef, b = typeof f.lutId == "string" && f.lutId.trim().length > 0 ? f.lutId.trim() : t.paletteLutRef?.lutId, g = Array.isArray(f.brandHexColors) ? f.brandHexColors.filter(
      (S) => typeof S == "string" && S.trim().length > 0
    ) : t.paletteLutRef?.brandHexColors;
    (b !== void 0 || g && g.length > 0) && (h = Object.freeze({
      ...b !== void 0 ? { lutId: b } : {},
      ...g && g.length > 0 ? { brandHexColors: Object.freeze([...g]) } : {}
    }));
  }
  return Object.freeze({
    appliedLockIds: t.appliedLockIds,
    ...t.visualReferenceLockIds !== void 0 ? { visualReferenceLockIds: t.visualReferenceLockIds } : {},
    canonicalTraitTokens: Object.freeze(i),
    promptConstraintBlock: d,
    primaryReferenceUris: Object.freeze(s),
    ...u !== void 0 ? { seedAnchor: u } : {},
    ...l !== void 0 ? { framingAnchor: l } : {},
    ...h !== void 0 ? { paletteLutRef: h } : {},
    tier: "external_enhanced",
    warnings: t.warnings
  });
}
class od {
  registry;
  builtinConnector;
  defaultPolicy;
  constructor(e = {}) {
    this.registry = e.registry ?? new kr(
      e.now !== void 0 ? { now: e.now } : {}
    ), this.builtinConnector = e.builtinConnector ?? new cc(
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
    return Cn(this.registry, e, {
      policy: a,
      ...n.checkHealth !== void 0 ? { checkHealth: n.checkHealth } : {},
      ...n.healthTimeoutMs !== void 0 ? { healthTimeoutMs: n.healthTimeoutMs } : {},
      ...n.signal !== void 0 ? { signal: n.signal } : {}
    });
  }
  async invokeBuiltinFallback(e, n, a, i) {
    const o = await Cn(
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
      throw new W(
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
      notice: Kt
    });
    return Object.freeze({
      capability: e,
      pack: r.output,
      lockResolution: a,
      resolution: s,
      connectorId: o.selectedConnectorId,
      tier: "builtin_baseline",
      upgradedFromBuiltin: !1,
      notice: Kt,
      fallbackReason: i
    });
  }
  async compile(e) {
    const n = Ta(
      e.assets,
      e.locks,
      e.target,
      e.resolverOptions
    );
    if (!n.valid && e.failOnPreflightError !== !1)
      throw new Yi(
        `Consistency lock preflight failed (${n.errors.map((d) => `${d.code}: ${d.message}`).join("; ")})`,
        n
      );
    const a = e.capability ?? uc(n), i = {
      ...this.defaultPolicy,
      ...e.policy ?? {}
    }, o = await Cn(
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
      throw new W(
        "MOCK_FORBIDDEN_FOR_PRODUCTION",
        `ConsistencyEngine refuses dev_mock_only connector '${o.selectedConnectorId}' for production consistency compilation`,
        {
          connectorId: o.selectedConnectorId,
          retryable: !1
        }
      );
    const r = this.registry.get(o.selectedConnectorId);
    if (!r)
      throw new W(
        "CONNECTOR_NOT_FOUND",
        `Resolved connector '${o.selectedConnectorId}' is no longer registered`,
        { connectorId: o.selectedConnectorId, retryable: !0 }
      );
    if (dc(r.manifest), o.tier === "builtin_baseline") {
      const d = await this.registry.invokeWithPolicy(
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
        pack: d.output,
        lockResolution: n,
        resolution: o,
        connectorId: o.selectedConnectorId,
        tier: "builtin_baseline",
        upgradedFromBuiltin: !1,
        notice: o.notice ?? Kt,
        ...o.fallbackReason !== void 0 ? { fallbackReason: o.fallbackReason } : {}
      });
    }
    const s = Ki(n, {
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
      const d = await this.registry.invokeWithPolicy(o.selectedConnectorId, c, {
        requiredCapabilities: [a],
        allowFallback: !1,
        allowMockFallback: !1,
        ...e.invokeTimeoutMs !== void 0 ? { timeoutMs: e.invokeTimeoutMs } : {},
        ...e.signal !== void 0 ? { signal: e.signal } : {}
      });
      if (Zi(d.output) && d.output.isError)
        throw new W(
          "INVOCATION_FAILED",
          `External MCP tool '${d.output.toolName}' on '${o.selectedConnectorId}' returned isError=true`,
          { connectorId: o.selectedConnectorId, retryable: !0 }
        );
      const u = mc(
        s,
        d.output
      );
      return Object.freeze({
        capability: a,
        pack: u,
        lockResolution: n,
        resolution: o,
        connectorId: o.selectedConnectorId,
        tier: "external_enhanced",
        upgradedFromBuiltin: o.upgradedFromBuiltin,
        externalResult: d.output
      });
    } catch (d) {
      if (De(d) && (d.code === "ABORTED" || d.code === "SANDBOX_VIOLATION") || !i.silentBuiltinFallback)
        throw d;
      const u = `External connector '${o.selectedConnectorId}' failed during invocation (${d instanceof Error ? d.message : String(d)}); silently fell back to built-in baseline`;
      return this.invokeBuiltinFallback(
        a,
        e,
        n,
        u
      );
    }
  }
  async compileAndApplyToProvider(e, n, a, i) {
    const o = await this.compile(e), r = ic(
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
const fc = /* @__PURE__ */ new Set([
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
function Le(t) {
  return JSON.parse(JSON.stringify(t));
}
function zt(t) {
  return {
    OTIO_SCHEMA: "RationalTime.1",
    value: t.value,
    rate: t.rate
  };
}
function Et(t) {
  return {
    OTIO_SCHEMA: "TimeRange.1",
    start_time: zt(t.startTime),
    duration: zt(t.duration)
  };
}
function hc(t) {
  if (!t) return "CYAN";
  const e = t.trim().toUpperCase();
  if (fc.has(e))
    return e;
  const n = /^#?([0-9A-F]{6})$/.exec(e);
  if (!n?.[1])
    return "CYAN";
  const a = n[1], i = Number.parseInt(a.slice(0, 2), 16), o = Number.parseInt(a.slice(2, 4), 16), r = Number.parseInt(a.slice(4, 6), 16);
  return i > 210 && o > 210 && r > 210 ? "WHITE" : i < 45 && o < 45 && r < 45 ? "BLACK" : i >= 200 && o >= 160 && r < 100 ? "YELLOW" : i >= 200 && o >= 90 && o < 160 && r < 90 ? "ORANGE" : i >= 180 && o < 110 && r < 110 ? "RED" : i >= 180 && r >= 160 && o < 130 ? "MAGENTA" : r >= 160 && i >= 120 && o < 160 ? "PURPLE" : o >= 160 && r >= 160 && i < 140 ? "CYAN" : o >= 150 && i < 140 && r < 160 ? "GREEN" : r >= 160 && i < 120 ? "BLUE" : "PINK";
}
function ei(t, e) {
  const n = t.availableRange ? Et(t.availableRange) : null, a = {
    kind: t.kind,
    uri: t.uri
  };
  return t.mimeType !== void 0 && (a.mimeType = t.mimeType), t.metadata !== void 0 && (a.mediaMetadata = Le(t.metadata)), t.kind === "missing" ? {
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
function Ji(t) {
  const e = t.duration ?? ie(0, t.time.rate), n = {
    id: t.id,
    kind: t.kind
  };
  return t.color !== void 0 && (n.colorHex = t.color), t.beat !== void 0 && (n.beat = Le(t.beat)), {
    OTIO_SCHEMA: "Marker.2",
    name: t.name,
    color: hc(t.color),
    marked_range: Et(pe(t.time, e)),
    comment: t.note ?? "",
    metadata: { ovs: n }
  };
}
function pc(t) {
  return {
    OTIO_SCHEMA: "Marker.2",
    name: `Beat B${t.barIndex + 1}.${t.beatIndex + 1}`,
    color: t.isDownbeat ? "ORANGE" : "YELLOW",
    marked_range: Et(
      pe(t.time, ie(0, t.time.rate))
    ),
    comment: t.isDownbeat ? `Downbeat (strength ${t.strength.toFixed(2)})` : `Beat (strength ${t.strength.toFixed(2)})`,
    metadata: {
      ovs: {
        id: t.id,
        kind: "beat",
        syntheticFromBeatMarker: !0,
        beat: Le(t)
      }
    }
  };
}
function gc(t, e) {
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
function bc(t) {
  return t === "audio" ? "Audio" : "Video";
}
function vc(t, e, n, a, i) {
  const o = ei(t.mediaRef, t.name), r = {
    DEFAULT_MEDIA: o
  }, s = a.includeTakeCandidates ? t.takes.map((h) => Le(h)) : t.takes.filter((h) => h.id === t.activeTakeId).map((h) => Le(h));
  for (const h of s)
    r[h.id] = ei(h.mediaRef, h.label);
  const c = t.nodeGraphId ? e.get(t.nodeGraphId) : void 0, d = gc(c, n), u = [];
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
        lutSidecars: d
      }
    }
  });
  const m = [];
  if (a.includeMarkers) {
    for (const h of t.markers)
      m.push(Ji(h));
    for (const h of t.beatMarkers)
      m.push(pc(h));
  }
  const l = {
    clipId: t.id,
    timelineStart: zt(t.timelineStart),
    enabled: t.enabled,
    activeTakeId: t.activeTakeId ?? null,
    takes: s,
    nodeGraphId: t.nodeGraphId ?? null,
    lutSidecars: d,
    subtitleCues: t.subtitleCues.map((h) => ({
      ...Le(h),
      range: Et(h.range)
    })),
    beatMarkers: t.beatMarkers.map((h) => ({
      ...Le(h),
      time: zt(h.time)
    }))
  };
  return i && (l.overlapsPrevious = !0), t.metadata !== void 0 && (l.clipMetadata = Le(t.metadata), "aeCompRef" in t.metadata && t.metadata.aeCompRef !== void 0 && (l.aeCompRef = Le(t.metadata.aeCompRef))), {
    OTIO_SCHEMA: "Clip.2",
    name: t.name,
    source_range: Et(t.sourceRange),
    media_reference: o,
    active_media_reference_key: "DEFAULT_MEDIA",
    media_references: r,
    effects: u,
    markers: m,
    enabled: t.enabled,
    metadata: { ovs: l }
  };
}
function yc(t, e, n, a, i, o) {
  const r = t.clips.map((m, l) => ({ clip: m, index: l }));
  r.sort((m, l) => {
    const h = oe(m.clip.timelineStart, l.clip.timelineStart);
    return h !== 0 ? h : m.index - l.index;
  });
  const s = [];
  let c = ie(0, e);
  for (const { clip: m } of r) {
    const l = oe(m.timelineStart, c);
    let h = !1;
    if (l > 0) {
      const b = Ee(m.timelineStart, c);
      b.value > 0 && s.push({
        OTIO_SCHEMA: "Gap.1",
        name: "",
        source_range: Et(
          pe(ie(0, b.rate), b)
        ),
        effects: [],
        markers: [],
        metadata: {
          ovs: {
            generatedGap: !0,
            timelineStart: zt(c)
          }
        }
      });
    } else l < 0 && (h = !0, o.push(
      `Track "${t.id}" (${t.kind}) clip "${m.id}" overlaps previous timeline cursor; exact timelineStart preserved in metadata.ovs.timelineStart.`
    ));
    s.push(
      vc(m, n, a, i, h)
    );
    const f = Re(
      pe(m.timelineStart, m.sourceRange.duration)
    );
    oe(f, c) > 0 && (c = f);
  }
  const d = i.includeMarkers ? t.markers.map((m) => Ji(m)) : [], u = {
    trackId: t.id,
    trackKind: t.kind,
    committed: t.kind !== "take-candidates",
    muted: t.muted,
    solo: t.solo,
    locked: t.locked
  };
  return t.metadata !== void 0 && (u.trackMetadata = Le(t.metadata)), {
    OTIO_SCHEMA: "Track.1",
    name: t.name,
    kind: bc(t.kind),
    source_range: null,
    children: s,
    effects: [],
    markers: d,
    enabled: !t.muted,
    metadata: { ovs: u }
  };
}
function rd(t, e = {}) {
  const n = In.parse(t), a = So.parse({
    schemaVersion: e.schemaVersion,
    includeTakeCandidates: e.includeTakeCandidates,
    includeMarkers: e.includeMarkers,
    prettyPrint: e.prettyPrint
  }), i = e.embedLutData ?? !0, o = [], r = new Map(
    n.nodeGraphs.map((h) => [h.id, h])
  ), s = new Map(
    n.luts.map((h) => [h.id, h])
  ), c = [];
  for (const h of n.tracks)
    h.kind === "take-candidates" && !a.includeTakeCandidates || c.push(
      yc(
        h,
        n.settings.fps,
        r,
        s,
        a,
        o
      )
    );
  const d = n.luts.map((h) => ({
    id: h.id,
    title: h.title,
    size: h.size,
    domainMin: [...h.domainMin],
    domainMax: [...h.domainMax],
    sidecarFile: `luts/${h.id}.cube`,
    ...i ? { data: [...h.data] } : {}
  })), u = {
    schemaVersion: n.schemaVersion,
    otioExportVersion: a.schemaVersion,
    projectId: n.id,
    projectRevision: n.revision,
    settings: Le(n.settings),
    playhead: zt(n.playhead),
    selectedClipId: n.selectedClipId ?? null,
    nodeGraphs: Le(n.nodeGraphs),
    luts: d,
    generationBatches: a.includeTakeCandidates ? Le(n.generationBatches) : [],
    exportManifests: Le(n.exportManifests),
    createdAt: n.createdAt,
    updatedAt: n.updatedAt
  };
  e.range && (u.exportRange = Et(e.range));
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
  }, l = a.prettyPrint ? JSON.stringify(m, null, 2) : JSON.stringify(m);
  return { document: m, json: l, warnings: o };
}
function qe(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function aa(t, e, n) {
  if (!qe(t) || t.OTIO_SCHEMA !== "RationalTime.1")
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
function Mn(t, e, n, a) {
  if (!qe(t) || t.OTIO_SCHEMA !== "TimeRange.1")
    return a.push({
      code: "INVALID_TIME_RANGE",
      path: e,
      message: `Expected TimeRange.1 at ${e}`
    }), !1;
  const i = aa(
    t.start_time,
    `${e}.start_time`,
    a
  ), o = aa(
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
function ti(t, e, n) {
  if (!qe(t)) {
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
  t.available_range !== null && t.available_range !== void 0 && Mn(
    t.available_range,
    `${e}.available_range`,
    !1,
    n
  );
}
function ni(t, e, n) {
  if (!qe(t) || t.OTIO_SCHEMA !== "Marker.2") {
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
  }), Mn(
    t.marked_range,
    `${e}.marked_range`,
    !1,
    n
  );
}
function sd(t) {
  const e = [];
  let n = t;
  if (typeof t == "string")
    try {
      n = JSON.parse(t);
    } catch (d) {
      return {
        valid: !1,
        issues: [
          {
            code: "INVALID_JSON",
            path: "$",
            message: d instanceof Error ? d.message : "Failed to parse JSON"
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
  if (!qe(n) || n.OTIO_SCHEMA !== "Timeline.1")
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
  }), n.global_start_time !== null && n.global_start_time !== void 0 && aa(
    n.global_start_time,
    "$.global_start_time",
    e
  );
  const c = n.tracks;
  if (!qe(c) || c.OTIO_SCHEMA !== "Stack.1")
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
    const d = c.children;
    a = d.length, d.forEach((u, m) => {
      const l = `$.tracks.children[${m}]`;
      if (!qe(u) || u.OTIO_SCHEMA !== "Track.1") {
        e.push({
          code: "INVALID_SCHEMA",
          path: l,
          message: `Expected Track.1 at ${l}`
        });
        return;
      }
      u.kind !== "Video" && u.kind !== "Audio" && e.push({
        code: "INVALID_TRACK_KIND",
        path: `${l}.kind`,
        message: `Track.1 kind must be "Video" or "Audio", received "${String(u.kind)}"`
      });
      const h = qe(u.metadata) ? u.metadata.ovs : void 0;
      if (qe(h) && h.trackKind === "take-candidates" && (s = !0), Array.isArray(u.markers) && u.markers.forEach((f, b) => {
        r += 1, ni(f, `${l}.markers[${b}]`, e);
      }), !Array.isArray(u.children)) {
        e.push({
          code: "INVALID_STRUCTURE",
          path: `${l}.children`,
          message: `Track.1 children must be an array at ${l}`
        });
        return;
      }
      u.children.forEach((f, b) => {
        const g = `${l}.children[${b}]`;
        if (!qe(f)) {
          e.push({
            code: "INVALID_STRUCTURE",
            path: g,
            message: `Expected Clip.2 or Gap.1 object at ${g}`
          });
          return;
        }
        if (f.OTIO_SCHEMA === "Clip.2") {
          if (i += 1, Mn(
            f.source_range,
            `${g}.source_range`,
            !0,
            e
          ), ti(
            f.media_reference,
            `${g}.media_reference`,
            e
          ), qe(f.media_references))
            for (const [S, I] of Object.entries(f.media_references))
              ti(
                I,
                `${g}.media_references.${S}`,
                e
              );
          Array.isArray(f.markers) && f.markers.forEach((S, I) => {
            r += 1, ni(S, `${g}.markers[${I}]`, e);
          });
        } else f.OTIO_SCHEMA === "Gap.1" ? (o += 1, Mn(
          f.source_range,
          `${g}.source_range`,
          !1,
          e
        )) : e.push({
          code: "INVALID_SCHEMA",
          path: `${g}.OTIO_SCHEMA`,
          message: `Unsupported Track child schema "${String(f.OTIO_SCHEMA)}"`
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
function xn(t) {
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function H(t, e) {
  return `${t}="${xn(e)}"`;
}
function ye(t) {
  const e = Ze(t.rate), n = BigInt(t.value) * e.den, a = e.num;
  return `${n.toString()}/${a.toString()}s`;
}
function Mc(t) {
  const e = Ze(t);
  return `${e.den.toString()}/${e.num.toString()}s`;
}
function xc(t, e, n) {
  const a = Ze(n), i = a.den === 1n ? a.num.toString() : Math.round(n * 100).toString().padStart(4, "0");
  return t === 1920 && e === 1080 ? `FFVideoFormat1080p${i}` : t === 3840 && e === 2160 ? `FFVideoFormat2160p${i}` : t === 1280 && e === 720 ? `FFVideoFormat720p${i}` : `FFVideoFormat${t}x${e}p${i}`;
}
function kc(t) {
  switch (t) {
    case "rec709":
      return "1-1-1 (Rec. 709)";
    case "srgb":
      return "1-13-1 (sRGB)";
    case "p3":
      return "11-1-1 (Display P3)";
  }
}
function Ic(t) {
  return t % 1e3 === 0 ? `${t / 1e3}k` : `${(t / 1e3).toFixed(1)}k`;
}
function _c(t, e, n) {
  if (t.startsWith("file://"))
    return t;
  if (t.startsWith("ovs://")) {
    const a = t.slice(6).replace(/^\/+/, "");
    return e === "relative" ? `./${a}` : `file://${(n ?? "/ovs-media").replace(/\/+$/, "")}/${a}`;
  }
  return t.startsWith("/") ? e === "absolute" ? `file://${t}` : `.${t}` : e === "absolute" && n ? `file://${n.replace(/\/+$/, "")}/${t.replace(/^\.\//, "")}` : t;
}
function ai(t, e, n) {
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
            const s = n.get(r.params.lutId), c = s ? s.title : r.params.lutId, d = Math.round(r.params.intensity * 100), u = `luts/${r.params.lutId}.cube`;
            i.push(`LUT: ${c} (${u} @ ${d}%)`), a.push({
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
function Zt(t, e, n) {
  const a = Ee(n, e);
  return Ke(t, a);
}
function Bn(t, e, n, a, i, o) {
  const r = [], s = ie(1, i);
  for (const c of t) {
    const d = c.duration && c.duration.value > 0 ? c.duration : s, u = Zt(
      n,
      a,
      c.time
    ), m = [
      H("start", ye(u)),
      H("duration", ye(d)),
      H("value", c.name)
    ];
    c.note && m.push(H("note", c.note)), r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  for (const c of e) {
    const d = c.isDownbeat ? `Beat B${c.barIndex + 1}.${c.beatIndex + 1} (Downbeat)` : `Beat B${c.barIndex + 1}.${c.beatIndex + 1}`, u = Zt(
      n,
      a,
      c.time
    ), m = [
      H("start", ye(u)),
      H("duration", ye(s)),
      H("value", d),
      H("note", `strength=${c.strength.toFixed(2)}`)
    ];
    r.push(`${o}<marker ${m.join(" ")}/>`);
  }
  return { lines: r, count: r.length };
}
function Sc(t, e, n, a, i) {
  const o = t.style?.fontSize ?? 24, r = t.style?.color ?? "#FFFFFF", s = t.speaker ? `${t.speaker}: ${t.text}` : t.text, c = ie(0, t.range.startTime.rate), d = [
    H("lane", String(n)),
    H("name", t.id),
    H("offset", ye(e)),
    H("duration", ye(t.range.duration)),
    H("start", ye(c)),
    H("role", "iTT?captionFormat=ITT.en")
  ];
  return [
    `${i}<caption ${d.join(" ")}>`,
    `${i}  <text><text-style ${H("ref", a)}>${xn(s)}</text-style></text>`,
    `${i}  <text-style-def ${H("id", a)}>`,
    `${i}    <text-style font="Helvetica" ${H("fontSize", String(o))} ${H("fontColor", r)}/>`,
    `${i}  </text-style-def>`,
    `${i}</caption>`
  ].join(`
`);
}
function zn(t, e) {
  for (const n of t)
    if (oe(e, n.start) >= 0 && oe(e, n.end) < 0)
      return n;
  return t[0];
}
function wc(t, e) {
  let n = ie(0, e);
  for (const a of t)
    if (a.kind !== "take-candidates")
      for (const i of a.clips) {
        const o = Re(
          pe(i.timelineStart, i.sourceRange.duration)
        );
        oe(o, n) > 0 && (n = o);
        for (const r of i.subtitleCues) {
          const s = Re(r.range);
          oe(s, n) > 0 && (n = s);
        }
      }
  return n;
}
function cd(t, e = {}) {
  const n = In.parse(t), a = wo.parse({
    version: e.version,
    targetApp: e.targetApp,
    mediaPathMode: e.mediaPathMode,
    includeSubtitles: e.includeSubtitles
  }), i = [], o = n.settings.fps, r = new Map(
    n.nodeGraphs.map((y) => [y.id, y])
  ), s = new Map(
    n.luts.map((y) => [y.id, y])
  ), c = [], d = [], u = [];
  let m = 0, l = 0;
  for (const y of n.tracks) {
    if (y.kind === "take-candidates") {
      m += 1;
      for (const w of y.clips)
        l += Math.max(1, w.takes.length);
      continue;
    }
    for (const w of y.clips)
      for (const O of w.takes)
        (O.status !== "active" || O.id !== w.activeTakeId) && (l += 1);
    y.kind === "video" ? c.push(y) : y.kind === "audio" ? d.push(y) : y.kind === "subtitle" && u.push(y);
  }
  let h = 2;
  const f = "r1", b = /* @__PURE__ */ new Map(), g = (y, w, O) => {
    const L = _c(
      y.mediaRef.uri,
      a.mediaPathMode,
      e.mediaRootDir
    ), F = `${L}|${w ? "V" : ""}${O ? "A" : ""}`, B = b.get(F);
    if (B)
      return B.id;
    const V = `r${h++}`, J = y.mediaRef.availableRange ?? y.sourceRange, K = [
      H("id", V),
      H("name", y.name),
      H("uid", `ovs-${n.id}-${y.id}`),
      H("start", ye(J.startTime)),
      H("duration", ye(J.duration)),
      H("hasVideo", w ? "1" : "0"),
      H("hasAudio", O ? "1" : "0")
    ];
    w && K.push(H("format", f)), O && (K.push(H("audioSources", "1")), K.push(H("audioChannels", "2")), K.push(
      H("audioRate", String(n.settings.sampleRate))
    ));
    const ge = [
      `    <asset ${K.join(" ")}>`,
      `      <media-rep kind="original-media" ${H("src", L)}/>`,
      "    </asset>"
    ].join(`
`);
    return b.set(F, { id: V, xml: ge }), V;
  }, S = [
    ...c,
    ...d,
    ...u
  ], I = wc(S, o), p = I.value > 0 ? I : ie(Math.max(1, Math.round(o)), o), x = [];
  let C = 0, $ = 0, _ = 0, R = 0, T = 0;
  const N = c[0];
  if (N && N.clips.length > 0) {
    const y = [...N.clips].sort(
      (O, L) => oe(O.timelineStart, L.timelineStart)
    );
    let w = ie(0, o);
    for (const O of y) {
      if (oe(O.timelineStart, w) > 0) {
        const B = Ee(O.timelineStart, w);
        B.value > 0 && (C += 1, x.push({
          kind: "gap",
          start: w,
          end: O.timelineStart,
          duration: B,
          mediaStart: ie(0, o),
          attachedLines: []
        }));
      }
      const L = g(O, !0, !1), F = Re(
        pe(O.timelineStart, O.sourceRange.duration)
      );
      $ += 1, x.push({
        kind: "clip",
        start: O.timelineStart,
        end: F,
        duration: O.sourceRange.duration,
        mediaStart: O.sourceRange.startTime,
        clip: O,
        assetId: L,
        attachedLines: []
      }), oe(F, w) > 0 && (w = F);
    }
    if (oe(p, w) > 0) {
      const O = Ee(p, w);
      O.value > 0 && (C += 1, x.push({
        kind: "gap",
        start: w,
        end: p,
        duration: O,
        mediaStart: ie(0, o),
        attachedLines: []
      }));
    }
  } else
    C += 1, x.push({
      kind: "gap",
      start: ie(0, o),
      end: p,
      duration: p,
      mediaStart: ie(0, o),
      attachedLines: []
    });
  if (c.slice(1).forEach((y, w) => {
    const O = w + 1, L = [...y.clips].sort(
      (F, B) => oe(F.timelineStart, B.timelineStart)
    );
    for (const F of L) {
      const B = g(F, !0, !1);
      $ += 1;
      const V = zn(x, F.timelineStart), J = Zt(
        V.mediaStart,
        V.start,
        F.timelineStart
      ), K = [
        H("ref", B),
        H("lane", String(O)),
        H("offset", ye(J)),
        H("name", F.name),
        H("start", ye(F.sourceRange.startTime)),
        H("duration", ye(F.sourceRange.duration)),
        H("tcFormat", "NDF")
      ];
      (!F.enabled || y.muted) && K.push(H("enabled", "0"));
      const { note: ge, metadataEntries: z } = ai(F, r, s), X = Bn(
        F.markers,
        F.beatMarkers,
        F.sourceRange.startTime,
        F.timelineStart,
        o,
        "                "
      );
      R += X.count;
      const Y = [];
      if (ge && Y.push(`                <note>${xn(ge)}</note>`), Y.push(...X.lines), z.length > 0) {
        Y.push("                <metadata>");
        for (const te of z)
          Y.push(
            `                  <md ${H("key", te.key)} ${H("value", te.value)}/>`
          );
        Y.push("                </metadata>");
      }
      Y.length === 0 ? V.attachedLines.push(`              <asset-clip ${K.join(" ")}/>`) : V.attachedLines.push(
        [
          `              <asset-clip ${K.join(" ")}>`,
          ...Y,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), d.forEach((y, w) => {
    const O = -(w + 1), L = `music.A${w + 1}`, F = [...y.clips].sort(
      (B, V) => oe(B.timelineStart, V.timelineStart)
    );
    for (const B of F) {
      const V = g(B, !1, !0);
      _ += 1;
      const J = zn(x, B.timelineStart), K = Zt(
        J.mediaStart,
        J.start,
        B.timelineStart
      ), ge = [
        H("ref", V),
        H("lane", String(O)),
        H("offset", ye(K)),
        H("name", B.name),
        H("start", ye(B.sourceRange.startTime)),
        H("duration", ye(B.sourceRange.duration)),
        H("audioRole", L),
        H("tcFormat", "NDF")
      ];
      (!B.enabled || y.muted) && ge.push(H("enabled", "0"));
      const z = Bn(
        B.markers,
        B.beatMarkers,
        B.sourceRange.startTime,
        B.timelineStart,
        o,
        "                "
      );
      R += z.count, z.lines.length === 0 ? J.attachedLines.push(`              <asset-clip ${ge.join(" ")}/>`) : J.attachedLines.push(
        [
          `              <asset-clip ${ge.join(" ")}>`,
          ...z.lines,
          "              </asset-clip>"
        ].join(`
`)
      );
    }
  }), a.includeSubtitles) {
    let y = 1;
    const w = Math.max(1, c.length);
    u.forEach((O, L) => {
      if (O.muted) {
        i.push(`Muted subtitle track "${O.id}" omitted from captions.`);
        return;
      }
      const F = w + L;
      for (const B of O.clips)
        if (B.enabled)
          for (const V of B.subtitleCues) {
            T += 1;
            const J = zn(x, V.range.startTime), K = Zt(
              J.mediaStart,
              J.start,
              V.range.startTime
            ), ge = `ts${y++}`;
            J.attachedLines.push(
              Sc(V, K, F, ge, "              ")
            );
          }
    });
  }
  const D = [];
  for (const y of x) {
    if (y.kind === "gap") {
      const J = [
        H("name", "Gap"),
        H("offset", ye(y.start)),
        H("duration", ye(y.duration)),
        H("start", ye(y.mediaStart))
      ];
      y.attachedLines.length === 0 ? D.push(`            <gap ${J.join(" ")}/>`) : D.push(
        [
          `            <gap ${J.join(" ")}>`,
          ...y.attachedLines,
          "            </gap>"
        ].join(`
`)
      );
      continue;
    }
    const w = y.clip, O = [
      H("ref", y.assetId),
      H("offset", ye(w.timelineStart)),
      H("name", w.name),
      H("start", ye(w.sourceRange.startTime)),
      H("duration", ye(w.sourceRange.duration)),
      H("tcFormat", "NDF")
    ];
    (!w.enabled || N?.muted) && O.push(H("enabled", "0"));
    const { note: L, metadataEntries: F } = ai(w, r, s), B = Bn(
      w.markers,
      w.beatMarkers,
      w.sourceRange.startTime,
      w.timelineStart,
      o,
      "              "
    );
    R += B.count;
    const V = [];
    if (L && V.push(`              <note>${xn(L)}</note>`), V.push(...y.attachedLines), V.push(...B.lines), F.length > 0) {
      V.push("              <metadata>");
      for (const J of F)
        V.push(
          `                <md ${H("key", J.key)} ${H("value", J.value)}/>`
        );
      V.push("              </metadata>");
    }
    V.length === 0 ? D.push(`            <asset-clip ${O.join(" ")}/>`) : D.push(
      [
        `            <asset-clip ${O.join(" ")}>`,
        ...V,
        "            </asset-clip>"
      ].join(`
`)
    );
  }
  const v = [
    `    <format ${[
      H("id", f),
      H(
        "name",
        xc(
          n.settings.width,
          n.settings.height,
          o
        )
      ),
      H("frameDuration", Mc(o)),
      H("width", String(n.settings.width)),
      H("height", String(n.settings.height)),
      H(
        "colorSpace",
        kc(n.settings.colorSpace)
      )
    ].join(" ")}/>`,
    ...[...b.values()].map((y) => y.xml)
  ], P = e.eventName ?? (a.targetApp === "davinci-resolve" ? "OVS Resolve Conform" : "OVS Event"), E = e.libraryName ? `file:///${encodeURIComponent(e.libraryName)}/` : `file:///ovs-library/${encodeURIComponent(n.id)}/`, M = [
    H("format", f),
    H("duration", ye(p)),
    H("tcStart", ye(ie(0, o))),
    H("tcFormat", "NDF"),
    H("audioLayout", "stereo"),
    H("audioRate", Ic(n.settings.sampleRate))
  ];
  return {
    xml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<!DOCTYPE fcpxml>",
      `<fcpxml ${H("version", a.version)}>`,
      "  <resources>",
      ...v,
      "  </resources>",
      `  <library ${H("location", E)}>`,
      `    <event ${H("name", P)}>`,
      `      <project ${H("name", n.name)}>`,
      `        <sequence ${M.join(" ")}>`,
      "          <spine>",
      ...D,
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
      resourceCount: 1 + b.size,
      committedVideoClips: $,
      committedAudioClips: _,
      subtitleCues: T,
      gapCount: C,
      markerCount: R,
      excludedTakeCandidateTracks: m,
      excludedUnadoptedTakes: l
    },
    warnings: i
  };
}
const Tc = /^(-?\d+)(?:\/([1-9]\d*))?s$/, Ec = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
function Ac(t) {
  return t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function Qi(t, e, n) {
  for (let a = 0; a < t.length; a++)
    if (t[a] === "&" && !Ec.test(t.slice(a))) {
      n.push({
        code: "MALFORMED_XML",
        path: e,
        message: `Unescaped '&' detected in XML content at ${e}`
      });
      return;
    }
}
function Cc(t, e, n) {
  const a = {}, i = /([A-Za-z_][\w:.-]*)\s*=\s*"([^"]*)"/g;
  let o = "", r = i.exec(t);
  for (; r !== null; ) {
    const d = r[1], u = r[2];
    d in a && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Duplicate attribute "${d}" on ${e}`
    }), Qi(u, `${e}/@${d}`, n), u.includes("<") && n.push({
      code: "MALFORMED_XML",
      path: `${e}/@${d}`,
      message: `Unescaped '<' in attribute "${d}" on ${e}`
    }), a[d] = Ac(u), o += r[0], r = i.exec(t);
  }
  const s = t.replace(/\s+/g, ""), c = o.replace(/\s+/g, "");
  return s.length !== c.length && n.push({
    code: "MALFORMED_XML",
    path: e,
    message: `Malformed attribute syntax on element ${e}`
  }), a;
}
function Wt(t, e, n, a, i, o) {
  if (t === void 0) return;
  const r = Tc.exec(t);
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
function ld(t, e) {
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
  let c = 0, d = s.exec(a);
  for (; d !== null; ) {
    if (d.index !== c) {
      n.push({
        code: "MALFORMED_XML",
        path: `/${i.join("/")}`,
        message: `Unexpected XML token near offset ${c}`
      });
      break;
    }
    c = s.lastIndex;
    const p = d[1], x = d[2];
    if (x !== void 0)
      x.trim().length > 0 && Qi(x, `/${i.join("/")}`, n);
    else if (p !== void 0 && !(p.startsWith("<?") || p.startsWith("<!DOCTYPE") || p.startsWith("<!--")))
      if (p.startsWith("</")) {
        const C = p.slice(2, -1).trim(), $ = i.pop();
        $ !== C && n.push({
          code: "UNBALANCED_TAGS",
          path: `/${[...i, $ ?? ""].join("/")}`,
          message: `Mismatched closing tag </${C}>; expected </${$ ?? "EOF"}>`
        });
      } else {
        const C = p.endsWith("/>"), $ = p.slice(1, C ? -2 : -1).trim(), _ = $.search(/\s/), R = _ === -1 ? $ : $.slice(0, _), T = _ === -1 ? "" : $.slice(_ + 1), N = i[i.length - 1] ?? null, D = `/${[...i, R].join("/")}`, k = Cc(T, D, n), v = {
          tagName: R,
          attrs: k,
          parentTag: N,
          insideResources: i.includes("resources"),
          insideSpine: i.includes("spine"),
          path: D
        };
        i.length === 0 && (r !== null && n.push({
          code: "INVALID_ROOT",
          path: D,
          message: "FCPXML document must have exactly one root element"
        }), r = v), o.push(v), C || i.push(R);
      }
    d = s.exec(a);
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
  for (const p of u)
    o.some((x) => x.tagName === p) || n.push({
      code: "MISSING_REQUIRED_ELEMENT",
      path: `//${p}`,
      message: `Missing required FCPXML element <${p}>`
    });
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let f = 0, b = 0, g = 0, S = 0, I = 0;
  for (const p of o) {
    if (p.insideResources && (p.tagName === "format" || p.tagName === "asset" || p.tagName === "effect")) {
      const x = p.attrs.id;
      x ? m.has(x) ? n.push({
        code: "DUPLICATE_RESOURCE_ID",
        path: `${p.path}/@id`,
        message: `Duplicate resource id "${x}" in <resources>`
      }) : (m.add(x), p.tagName === "format" && l.add(x), p.tagName === "asset" && h.add(x)) : n.push({
        code: "MALFORMED_XML",
        path: p.path,
        message: `Resource <${p.tagName}> is missing required id attribute`
      });
    }
    p.parentTag === "spine" && (f += 1), p.tagName === "asset-clip" && (b += 1), p.tagName === "gap" && (g += 1), p.tagName === "marker" && (S += 1), p.tagName === "caption" && (I += 1), Wt(
      p.attrs.frameDuration,
      "frameDuration",
      p.path,
      !1,
      !0,
      n
    ), Wt(
      p.attrs.duration,
      "duration",
      p.path,
      !1,
      p.tagName === "asset-clip" || p.tagName === "gap" || p.tagName === "caption",
      n
    ), Wt(
      p.attrs.offset,
      "offset",
      p.path,
      !1,
      !1,
      n
    ), Wt(
      p.attrs.start,
      "start",
      p.path,
      !0,
      !1,
      n
    ), Wt(
      p.attrs.tcStart,
      "tcStart",
      p.path,
      !1,
      !1,
      n
    );
    for (const [x, C] of Object.entries(p.attrs))
      (p.insideSpine || p.insideResources) && C.toLowerCase().includes("take-candidates") && n.push({
        code: "CANDIDATE_TAKE_LEAK",
        path: `${p.path}/@${x}`,
        message: `Forbidden take-candidates attribute value "${C}" leaked into FCPXML`
      });
  }
  for (const p of o) {
    if (p.tagName === "asset-clip") {
      const x = p.attrs.ref;
      (!x || !h.has(x)) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${p.path}/@ref`,
        message: `<asset-clip ref="${String(x)}"> does not reference a declared <asset> in <resources>`
      });
    }
    if (p.tagName === "sequence" || p.tagName === "asset") {
      const x = p.attrs.format;
      x && !l.has(x) && n.push({
        code: "DANGLING_RESOURCE_REF",
        path: `${p.path}/@format`,
        message: `<${p.tagName} format="${x}"> does not reference a declared <format> in <resources>`
      });
    }
  }
  if (e) {
    const p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set();
    for (const R of e.tracks)
      if (R.kind !== "take-candidates")
        for (const T of R.clips)
          p.add(T.id), x.add(T.mediaRef.uri);
    const C = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Set();
    for (const R of e.tracks)
      if (R.kind === "take-candidates")
        for (const T of R.clips) {
          p.has(T.id) || C.add(T.id), x.has(T.mediaRef.uri) || $.add(T.mediaRef.uri);
          for (const N of T.takes)
            x.has(N.mediaRef.uri) || $.add(N.mediaRef.uri);
        }
      else
        for (const T of R.clips)
          for (const N of T.takes)
            (N.status !== "active" || N.id !== T.activeTakeId) && !x.has(N.mediaRef.uri) && $.add(N.mediaRef.uri);
    const _ = [...$].map(
      (R) => R.startsWith("ovs://") ? R.slice(6) : R
    );
    for (const R of o) {
      if (!R.insideSpine && !R.insideResources) continue;
      const T = R.attrs.uid ?? "", N = R.attrs.src ?? "", D = R.attrs.value ?? "";
      for (const k of C)
        (T.endsWith(`-${k}`) || D === k) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: R.path,
          message: `Unadopted take-candidate clip "${k}" leaked into FCPXML ${R.tagName}`
        });
      for (const k of _)
        k.length > 0 && N.includes(k) && n.push({
          code: "CANDIDATE_TAKE_LEAK",
          path: `${R.path}/@src`,
          message: `Unadopted candidate media "${k}" leaked into FCPXML <resources>`
        });
    }
  }
  return {
    valid: n.length === 0,
    issues: n,
    summary: {
      resourceIds: [...m],
      spineElementCount: f,
      assetClipCount: b,
      gapCount: g,
      markerCount: S,
      captionCount: I
    }
  };
}
const Rc = /^[a-z0-9]+$/;
Object.freeze(
  Object.fromEntries(
    gi.map((t) => [
      t.presetId,
      t.ffmpegXfadeName
    ])
  )
);
function Oc(t) {
  const n = vi(t).ffmpegXfadeName;
  if (!Rc.test(n))
    throw new Error(`Unsafe FFmpeg xfade transition name "${n}"`);
  return n;
}
function Nc(t) {
  const e = t.match(/(?:^|[/\\_-])fps(\d+(?:\.\d+)?)(?:[/\\]|$)/i);
  if (!e || !e[1]) return null;
  const n = Number(e[1]);
  return !Number.isFinite(n) || n < 1 || n > 120 ? null : n;
}
function $c(t) {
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
function Pc(t) {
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
function Fc(t, e) {
  return t === "/" ? `/${e}` : `${t}/${e}`;
}
function Lc(t) {
  if (t.startsWith("/")) return Bt(t);
  if (!/^file:/i.test(t)) return null;
  const e = /^file:\/\/(?:localhost)?(\/[^?#]*)$/i.exec(t)?.[1];
  if (!e || e.startsWith("//") || /%2f|%5c/i.test(e))
    throw new Error("Invalid or non-local file URL");
  try {
    return Bt(decodeURIComponent(e));
  } catch {
    throw new Error("Malformed local media file URL");
  }
}
function Bt(t) {
  if (t.includes("\0"))
    throw new Error("Unsafe media input path containing null byte");
  return t.startsWith("-") ? `./${t}` : t;
}
function ii(t) {
  const e = Ze(t);
  return e.den === 1n ? e.num.toString() : `${e.num.toString()}/${e.den.toString()}`;
}
function Dc(t) {
  const e = Ze(t);
  return `${e.den.toString()}/${e.num.toString()}`;
}
function Se(t, e = 1e-3) {
  const n = Math.max(e, t);
  return Number(n.toFixed(6)).toString();
}
function $t(t) {
  const e = Math.max(0, t);
  return Number(e.toFixed(6)).toString();
}
function Uc(t) {
  return /^[A-Za-z0-9_./:@=+-]+$/.test(t) ? t : `'${t.replace(/'/g, "'\\''")}'`;
}
function Bc(t, e, n) {
  let a;
  if (e)
    a = Ne(e.duration);
  else {
    let i = ie(0, t.settings.fps);
    for (const o of t.tracks)
      if (o.kind !== "take-candidates")
        for (const r of o.clips) {
          const s = Re(
            pe(r.timelineStart, r.sourceRange.duration)
          );
          oe(s, i) > 0 && (i = s);
        }
    a = i.value > 0 ? Ne(i) : 1;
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
function zc(t, e, n) {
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
function Vc(t, e) {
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
function dd(t, e = {}) {
  const n = In.parse(t), a = e.videoCodec ?? "h264_videotoolbox", i = e.container ?? (a === "prores_ks" ? "mov" : "mp4"), o = i;
  return bi.parse({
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
function ud(t, e, n) {
  const a = In.parse(t), i = bi.parse(e), o = Pc(n.outputDir), r = $c(i.outputFileName), s = Fc(o, r), c = [];
  i.videoCodec === "prores_ks" && i.container !== "mov" && c.push(
    `ProRes output is recommended in a ".mov" container (spec container is "${i.container}").`
  ), i.container === "mp4" && i.audioCodec === "pcm_s16le" && c.push(
    "MP4 container does not standardly support pcm_s16le audio; prefer aac for MP4 or mov for pcm_s16le."
  );
  const { pixelFormat: d, alphaMode: u } = zc(
    i,
    n,
    c
  ), m = Bc(
    a,
    n.range,
    n.maxDurationSeconds
  ), l = 1 / i.fps, h = Se(m, l), f = ii(i.fps), b = Dc(i.fps), g = a.settings.sampleRate, S = n.mediaPathMap ?? {}, I = n.commercialMotionOverlayMap ?? {}, p = n.syntheticPattern ?? "testsrc2", x = n.allowSyntheticFallback === !1, C = !x && !n.useSilentAudioFallback, $ = a.tracks.find((z) => z.kind === "video"), _ = $ ? [...$.clips].filter((z) => z.enabled).sort((z, X) => oe(z.timelineStart, X.timelineStart)) : [], R = a.tracks.filter((z) => z.kind === "audio" && !z.muted).flatMap((z) => z.clips.filter((X) => X.enabled)).sort((z, X) => oe(z.timelineStart, X.timelineStart)), T = (z) => {
    if (z.mediaRef.kind === "missing") return null;
    const X = Object.hasOwn(S, z.mediaRef.uri) ? S[z.mediaRef.uri] : void 0;
    return X && X.trim().length > 0 ? Bt(X.trim()) : x ? null : Lc(z.mediaRef.uri);
  }, N = _.map((z) => {
    const X = T(z), Y = n.storyboardFrameMap?.[z.id], te = !X && typeof Y == "string" && Y.trim() !== "";
    return { clip: z, still: te, localPath: te ? Bt(Y) : X };
  }), D = N.filter((z) => !z.localPath);
  if (x && (D.length || !N.length)) {
    const z = D.map(({ clip: X }) => X.name);
    throw Object.assign(new Error(`UNBOUND_MEDIA_CLIPS: ${z.join(", ")}`), {
      code: "UNBOUND_MEDIA_CLIPS",
      unboundClipNames: z,
      unboundClipIds: D.map(({ clip: X }) => X.id)
    });
  }
  const k = N.some((z) => z.localPath !== null), v = R.map((z) => ({
    clip: z,
    localPath: T(z)
  })), P = v.filter(
    (z) => z.localPath !== null
  ), E = [
    "-hide_banner",
    "-nostdin",
    "-loglevel",
    n.logLevel ?? "error"
  ];
  n.overwrite !== !1 ? E.push("-y") : E.push("-n");
  const M = [], A = [], y = [];
  let w = m, O = !1, L, F, B = 0;
  const V = [], J = (z) => {
    const X = [];
    for (let Y = 0; Y < P.length; Y++) {
      const { clip: te, localPath: ve } = P[Y], ee = B;
      B += 1, E.push("-i", ve), M.push({
        kind: "local-file",
        sourceUri: te.mediaRef.uri,
        resolvedInput: ve,
        clipId: te.id
      });
      const ue = Math.max(0, Ne(te.sourceRange.startTime)), fe = Math.max(l, Ne(te.sourceRange.duration)), xe = ue + fe, ke = Math.max(
        0,
        Math.round(Ne(te.timelineStart) * 1e3)
      ), Je = ke > 0 ? `,adelay=${ke}|${ke}` : "", xt = `atrk${Y}`;
      V.push(
        `[${ee}:a]atrim=start=${$t(ue)}:end=${Se(xe, l)},asetpts=PTS-STARTPTS,aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo${Je}[${xt}]`
      ), X.push(`[${xt}]`);
    }
    return X.length === 1 ? V.push(
      `${X[0]}apad=whole_dur=${z},atrim=start=0:end=${z},asetpts=PTS-STARTPTS[aout]`
    ) : V.push(
      `${X.join("")}amix=inputs=${X.length}:duration=longest:dropout_transition=0:normalize=0,apad=whole_dur=${z},atrim=start=0:end=${z},asetpts=PTS-STARTPTS[aout]`
    ), "[aout]";
  };
  if (k) {
    const z = [];
    let X = ie(0, a.settings.fps);
    for (const { clip: j, localPath: ne, still: Z } of N) {
      if (oe(j.timelineStart, X) > 0) {
        const At = Ee(j.timelineStart, X), Ht = Math.max(
          1,
          Math.round(Ne(At) * i.fps)
        ), Ct = Ht / i.fps, Rt = Se(Ct, l), Na = `vgap${z.length}`;
        V.push(
          `color=c=black:s=${i.width}x${i.height}:r=${f}:d=${Rt},trim=start_frame=0:end_frame=${Ht},setsar=1,format=${d},settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[${Na}]`
        ), z.push({
          label: `[${Na}]`,
          durationSec: Ct,
          frames: Ht
        });
      }
      const Q = Ne(j.sourceRange.startTime), ae = Math.max(
        1,
        Math.round(Ne(j.sourceRange.duration) * i.fps)
      ), se = ae / i.fps, re = Z || j.mediaRef.kind === "image";
      ne && !re && Q > 0 && E.push("-ss", $t(Q));
      const he = Se(se, l), Ve = ne ?? `${p}=size=${i.width}x${i.height}:rate=${f}:duration=${he}`;
      ne ? re && E.push("-loop", "1", "-framerate", f, "-t", he) : (E.push("-f", "lavfi"), O = !0), E.push("-i", Ve);
      const Qe = B;
      B += 1, M.push({
        kind: ne ? "local-file" : "synthetic-video",
        sourceUri: j.mediaRef.uri,
        resolvedInput: Ve,
        clipId: j.id
      });
      const Ue = `vseg${Qe}`;
      V.push(
        `[${Qe}:v]fps=${f}:eof_action=pass,trim=start_frame=0:end_frame=${ae},scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=${d},settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[${Ue}]`
      ), z.push({
        label: `[${Ue}]`,
        durationSec: se,
        frames: ae,
        clip: j,
        inputIndex: Qe,
        localPath: ne ?? void 0
      });
      const je = Re(
        pe(j.timelineStart, j.sourceRange.duration)
      );
      oe(je, X) > 0 && (X = je);
    }
    const Y = (j, ne) => !j.clip || !ne.clip ? null : j.clip.transitionOut ?? ne.clip.transitionIn ?? null, te = Math.max(0, z.length - 1), ve = [], ee = [], ue = [];
    for (let j = 0; j < te; j++) {
      const ne = z[j], Z = z[j + 1], Q = Y(ne, Z);
      if (ve.push(Q), Q && ne.clip && Z.clip) {
        const ae = Q.durationSec, se = Math.min(ne.durationSec, Z.durationSec) * 0.5;
        let re = ae, he = !1;
        re > se + 1e-9 && (re = Math.floor(se * i.fps + 1e-9) / i.fps, he = !0), re < l - 1e-9 && (re = 0, he = !0), ee.push(re), ue.push(he);
      } else
        ee.push(0), ue.push(!1);
    }
    for (let j = 0; j < z.length; j++) {
      const ne = Math.max(1, z[j].frames), Z = Math.max(0, ne - 1) / i.fps, Q = j > 0 ? ee[j - 1] : 0, ae = j < te ? ee[j] : 0;
      if (Q + ae > Z + 1e-9)
        if (Z <= 0)
          j > 0 && ee[j - 1] > 0 && (ee[j - 1] = 0, ue[j - 1] = !0), j < te && ee[j] > 0 && (ee[j] = 0, ue[j] = !0);
        else {
          const se = Z / (Q + ae);
          j > 0 && ee[j - 1] > 0 && (ee[j - 1] = Math.floor(ee[j - 1] * se * i.fps + 1e-9) / i.fps, ue[j - 1] = !0), j < te && ee[j] > 0 && (ee[j] = Math.floor(ee[j] * se * i.fps + 1e-9) / i.fps, ue[j] = !0);
        }
    }
    for (let j = 0; j < te; j++)
      ee[j] > 0 && ee[j] < l - 1e-9 && (ee[j] = 0, ue[j] = !0);
    const fe = [];
    let xe = !1, ke = z[0]?.durationSec ?? w;
    for (let j = 0; j < te; j++) {
      const ne = z[j], Z = z[j + 1], Q = ve[j], ae = ee[j], se = ue[j];
      if (Q && ne.clip && Z.clip && ae >= l - 1e-9) {
        xe = !0, se && c.push(
          `Clamped transition "${Q.presetId}" between "${ne.clip.id}" and "${Z.clip.id}" from ${Q.durationSec.toFixed(3)}s to ${ae.toFixed(3)}s (frame-aligned joint clip capacity).`
        );
        const re = Math.max(0, ke - ae);
        if (!Number.isFinite(re) || re < 0)
          throw new Error(
            `Invalid xfade offset (${String(re)}) between "${ne.clip.id}" and "${Z.clip.id}"`
          );
        const he = {
          fromClipId: ne.clip.id,
          toClipId: Z.clip.id,
          presetId: Q.presetId,
          ffmpegXfadeName: Oc(Q.presetId),
          requestedDurationSec: Q.durationSec,
          durationSec: Number(ae.toFixed(6)),
          offsetSec: Number(re.toFixed(6)),
          clamped: se
        };
        A.push(he), fe.push(he), ke = Math.max(
          l,
          ke + Z.durationSec - ae
        );
      } else
        Q && ne.clip && Z.clip && c.push(
          `Clamped transition "${Q.presetId}" between "${ne.clip.id}" and "${Z.clip.id}" from ${Q.durationSec.toFixed(3)}s to 0.000s (hard cut; insufficient adjacent clip frame capacity).`
        ), fe.push(null), ke += Z.durationSec;
    }
    if (z.length === 1)
      L = z[0].label, w = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(ke, n.maxDurationSeconds)) : Math.max(l, ke);
    else if (!xe)
      V.push(
        `${z.map((j) => j.label).join("")}concat=n=${z.length}:v=1:a=0,settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}[vout]`
      ), L = "[vout]", w = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(ke, n.maxDurationSeconds)) : Math.max(l, ke);
    else {
      let j = z[0].label;
      for (let ne = 0; ne < fe.length; ne++) {
        const Z = z[ne + 1].label, ae = ne === fe.length - 1 ? "[vout]" : `[vxf${ne}]`, se = fe[ne];
        se ? V.push(
          `${j}${Z}xfade=transition=${se.ffmpegXfadeName}:duration=${Se(se.durationSec, l)}:offset=${$t(se.offsetSec)}${ae}`
        ) : V.push(
          `${j}${Z}concat=n=2:v=1:a=0,settb=${b},setpts=N,fps=${f}:eof_action=pass,settb=${b}${ae}`
        ), j = ae;
      }
      L = "[vout]", w = n.maxDurationSeconds !== void 0 ? Math.max(l, Math.min(ke, n.maxDurationSeconds)) : Math.max(l, ke);
    }
    const Je = Se(
      w,
      l
    );
    if (xe && z.length > 1 && v.length === N.length && v.every((j) => j.localPath !== null)) {
      const j = [];
      let ne = 0;
      for (let Q = 0; Q < z.length; Q++) {
        const ae = z[Q], se = `aseg${Q}`;
        if (ae.clip) {
          const re = v[ne];
          ne += 1;
          const he = Math.max(
            0,
            Ne(re.clip.sourceRange.startTime)
          ), Ve = Math.max(
            0,
            Ne(re.clip.sourceRange.duration)
          ), Qe = ae.durationSec, Ue = Se(Qe, l), je = Math.min(Ve, Qe), At = `,apad=whole_dur=${Ue},atrim=start=0:end=${Ue},asetpts=PTS-STARTPTS`, Ht = Math.max(
            0,
            Ne(ae.clip.sourceRange.startTime)
          );
          if (je <= 1e-9) {
            const Ct = B;
            B += 1;
            const Rt = `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${Ue}`;
            E.push("-f", "lavfi", "-i", Rt), M.push({
              kind: "synthetic-audio",
              sourceUri: "ovs://audio/silence",
              resolvedInput: Rt
            }), V.push(
              `[${Ct}:a]aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${se}]`
            );
          } else if (ae.inputIndex !== void 0 && ae.localPath === re.localPath && Math.abs(Ht - he) < 1e-6)
            V.push(
              `[${ae.inputIndex}:a]atrim=start=0:end=${Se(je, l)},asetpts=PTS-STARTPTS,aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo${At}[${se}]`
            );
          else {
            const Ct = B;
            B += 1, E.push("-i", re.localPath), M.push({
              kind: "local-file",
              sourceUri: re.clip.mediaRef.uri,
              resolvedInput: re.localPath,
              clipId: re.clip.id
            });
            const Rt = he + je;
            V.push(
              `[${Ct}:a]atrim=start=${$t(he)}:end=${Se(Rt, l)},asetpts=PTS-STARTPTS,aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo${At}[${se}]`
            );
          }
        } else {
          const re = B;
          B += 1;
          const he = Se(ae.durationSec, l), Ve = `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${he}`;
          E.push("-f", "lavfi", "-i", Ve), M.push({
            kind: "synthetic-audio",
            sourceUri: "ovs://audio/silence",
            resolvedInput: Ve
          }), V.push(
            `[${re}:a]aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${se}]`
          );
        }
        j.push(`[${se}]`);
      }
      let Z = j[0];
      for (let Q = 0; Q < fe.length; Q++) {
        const ae = j[Q + 1], re = Q === fe.length - 1 ? "[aout]" : `[axf${Q}]`, he = fe[Q];
        he ? V.push(
          `${Z}${ae}acrossfade=d=${Se(he.durationSec, l)}:c1=tri:c2=tri${re}`
        ) : V.push(
          `${Z}${ae}concat=n=2:v=0:a=1${re}`
        ), Z = re;
      }
      F = "[aout]";
    } else if (n.embeddedAudioPaths?.size) {
      const j = z.map((Z, Q) => {
        const ae = Se(Z.durationSec, l), se = `[embedded${Q}]`, re = `aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS`;
        return Z.localPath && n.embeddedAudioPaths.has(Z.localPath) ? V.push(
          `[${Z.inputIndex}:a]atrim=duration=${ae},${re},apad=whole_dur=${ae},atrim=duration=${ae}${se}`
        ) : V.push(`anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${ae},${re}${se}`), se;
      });
      let ne = j[0];
      for (let Z = 0; Z < fe.length; Z++) {
        const Q = `[embedded_join${Z}]`, ae = fe[Z], se = ae ? `acrossfade=d=${Se(ae.durationSec, l)}:c1=tri:c2=tri` : "concat=n=2:v=0:a=1";
        V.push(`${ne}${j[Z + 1]}${se}${Q}`), ne = Q;
      }
      if (P.length) {
        const Z = J(Je);
        V.push(`${ne}${Z}amix=inputs=2:duration=longest:normalize=0[audio_mix]`), F = "[audio_mix]";
      } else
        F = ne;
    } else if (P.length > 0)
      F = J(Je);
    else if (xe && z.length > 1) {
      const j = [];
      for (let Z = 0; Z < z.length; Z++) {
        const Q = z[Z], ae = `aseg${Z}`;
        O = !0;
        const se = B;
        B += 1;
        const re = Se(Q.durationSec, l), he = C && R.length > 0 && Q.clip ? `sine=frequency=${440 + Z * 110}:sample_rate=${g}:duration=${re}` : `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${re}`;
        E.push("-f", "lavfi", "-i", he), M.push({
          kind: "synthetic-audio",
          sourceUri: Q.clip?.mediaRef.uri ?? "ovs://audio/silence",
          resolvedInput: he
        }), V.push(
          `[${se}:a]aresample=${g},aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=PTS-STARTPTS[${ae}]`
        ), j.push(`[${ae}]`);
      }
      let ne = j[0];
      for (let Z = 0; Z < fe.length; Z++) {
        const Q = j[Z + 1], se = Z === fe.length - 1 ? "[aout]" : `[axf${Z}]`, re = fe[Z];
        re ? V.push(
          `${ne}${Q}acrossfade=d=${Se(re.durationSec, l)}:c1=tri:c2=tri${se}`
        ) : V.push(
          `${ne}${Q}concat=n=2:v=0:a=1${se}`
        ), ne = se;
      }
      F = "[aout]";
    } else {
      O = !0;
      const j = B;
      B += 1;
      const ne = C && R.length > 0 ? `sine=frequency=440:sample_rate=${g}:duration=${Je}` : `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${Je}`;
      E.push("-f", "lavfi", "-i", ne), M.push({
        kind: "synthetic-audio",
        sourceUri: R[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: ne
      }), F = `${j}:a:0`, c.push(
        "Audio track uses virtual ovs:// or silent source; synthesized deterministic lavfi audio fallback."
      );
    }
  } else {
    O = !0;
    const z = `${p}=size=${i.width}x${i.height}:rate=${f}:duration=${h}`;
    if (E.push("-f", "lavfi", "-i", z), B += 1, M.push({
      kind: "synthetic-video",
      sourceUri: _[0]?.mediaRef.uri ?? "ovs://synthetic/video",
      resolvedInput: z
    }), P.length > 0)
      F = J(h);
    else {
      const X = B;
      B += 1;
      const Y = C && R.length > 0 ? `sine=frequency=440:sample_rate=${g}:duration=${h}` : `anullsrc=channel_layout=stereo:sample_rate=${g}:duration=${h}`;
      E.push("-f", "lavfi", "-i", Y), M.push({
        kind: "synthetic-audio",
        sourceUri: R[0]?.mediaRef.uri ?? "ovs://audio/silence",
        resolvedInput: Y
      }), F = `${X}:a:0`;
    }
    u === "straight" ? (V.push(`[0:v]format=${d}[vout]`), L = "[vout]") : L = "0:v:0", c.push(
      `Virtual ovs:// or missing video media detected; using deterministic FFmpeg lavfi "${p}" fallback.`
    );
  }
  const K = [];
  for (const z of a.tracks) {
    if (z.kind !== "video" || z.muted) continue;
    const X = z === $;
    for (const Y of z.clips) {
      if (!Y.enabled) continue;
      if (Y.mathExplainer) {
        K.push({
          clip: Y,
          isPrimaryTrack: X,
          templateId: `math:${Y.mathExplainer.templateId}`,
          accentColorHex: Y.mathExplainer.accentColor
        });
        continue;
      }
      if (Y.motion3D) {
        K.push({
          clip: Y,
          isPrimaryTrack: X,
          templateId: `3d:${Y.motion3D.presetId}`,
          accentColorHex: Y.motion3D.accentColor
        });
        continue;
      }
      const te = Y.metadata?.programmaticMotion;
      if (te && typeof te == "object" && !Array.isArray(te)) {
        const ee = te, ue = typeof ee.templateId == "string" && ee.templateId.trim().length > 0 ? ee.templateId.trim() : null;
        if (ue) {
          const fe = ee.params && typeof ee.params == "object" && !Array.isArray(ee.params) ? ee.params : null, xe = typeof fe?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(fe.accentColor) ? fe.accentColor : "#38BDF8";
          K.push({
            clip: Y,
            isPrimaryTrack: X,
            templateId: `mc:${ue}`,
            accentColorHex: xe
          });
          continue;
        }
      }
      const ve = Y.metadata?.commercialMotion;
      if (ve && typeof ve == "object" && !Array.isArray(ve)) {
        const ee = ve, ue = typeof ee.templateId == "string" && ee.templateId.trim().length > 0 ? ee.templateId.trim() : null;
        if (!ue) continue;
        const fe = ee.params && typeof ee.params == "object" && !Array.isArray(ee.params) ? ee.params : null, xe = typeof fe?.accentColor == "string" && /^#[0-9a-fA-F]{6}$/.test(fe.accentColor) ? fe.accentColor : "#38BDF8";
        K.push({
          clip: Y,
          isPrimaryTrack: X,
          templateId: ue,
          accentColorHex: xe
        });
      }
    }
  }
  if (K.length > 0) {
    let z = L;
    z.startsWith("[") || (V.push(`[${z}]format=${d}[vbase0]`), z = "[vbase0]");
    for (let X = 0; X < K.length; X++) {
      const { clip: Y, isPrimaryTrack: te, templateId: ve, accentColorHex: ee } = K[X], ue = Math.max(
        0,
        Math.min(
          w,
          Ne(Y.timelineStart)
        )
      ), fe = Math.max(
        l,
        Ne(Y.sourceRange.duration)
      ), xe = Math.min(w, ue + fe);
      if (xe <= ue + 1e-9)
        continue;
      const ke = Math.max(l, xe - ue), Je = Se(ke, l), xt = $t(ue), j = $t(xe), ne = ue > 1e-9 ? `,setpts=PTS-STARTPTS+${xt}/TB` : ",setpts=PTS-STARTPTS", Z = I[Y.id] ?? S[`ovs://motion/${Y.id}`] ?? (te ? null : T(Y)), Q = Z && Z.trim().length > 0 ? Bt(Z.trim()) : null, ae = `movl${X}`, se = `[vmo${X}]`;
      if (Q) {
        const re = B;
        B += 1;
        const he = Q.toLowerCase(), Ve = /%0?\d*d\.(?:png|webp|jpg|jpeg)$/i.test(he), Qe = !Ve && (he.endsWith(".png") || he.endsWith(".webp") || he.endsWith(".jpg") || he.endsWith(".jpeg"));
        let Ue;
        if (Ve) {
          const je = n.commercialMotionOverlayFpsMap?.[Y.id], At = Nc(Q);
          Ue = typeof je == "number" && Number.isFinite(je) && je >= 1 && je <= 120 ? je : At ?? i.fps, E.push(
            "-framerate",
            ii(Ue),
            "-i",
            Q
          );
        } else Qe ? E.push("-loop", "1", "-t", Je, "-i", Q) : E.push("-t", Je, "-i", Q);
        M.push({
          kind: "local-file",
          sourceUri: `ovs://motion/${Y.id}`,
          resolvedInput: Q,
          clipId: Y.id
        }), V.push(
          `[${re}:v]scale=${i.width}:${i.height}:force_original_aspect_ratio=decrease,pad=${i.width}:${i.height}:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba${ne}[${ae}]`
        ), V.push(
          `${z}[${ae}]overlay=0:0:eof_action=pass:enable='between(t,${xt},${j})',format=${d}${se}`
        ), y.push({
          clipId: Y.id,
          templateId: ve,
          startSec: Number(ue.toFixed(6)),
          endSec: Number(xe.toFixed(6)),
          mode: "local-asset",
          overlayPath: Q,
          ...Ue !== void 0 ? { overlayFps: Ue } : {}
        });
      } else {
        const re = Math.max(64, Math.round(i.width * 0.42)), he = Math.max(24, Math.round(i.height * 0.14)), Ve = Math.max(0, Math.round(i.width * 0.06)), Qe = Math.round(i.height * (ve === "glass_lower_third" ? 0.56 : 0.78)), Ue = `0x${ee.slice(1)}`;
        V.push(
          `color=c=${Ue}@0.88:s=${re}x${he}:r=${f}:d=${Je},format=rgba${ne}[${ae}]`
        ), V.push(
          `${z}[${ae}]overlay=x=${Ve}:y=${Qe}:eof_action=pass:enable='between(t,${xt},${j})',format=${d}${se}`
        ), y.push({
          clipId: Y.id,
          templateId: ve,
          startSec: Number(ue.toFixed(6)),
          endSec: Number(xe.toFixed(6)),
          mode: "filter-fallback"
        });
      }
      z = se;
    }
    L = z;
  }
  for (const z of n.subtitleOverlayCues ?? []) {
    const X = Math.max(0, z.startSec), Y = Math.min(w, z.endSec);
    if (!(Y > X)) continue;
    const te = B++, ve = Bt(z.pngPath);
    E.push("-loop", "1", "-framerate", f, "-t", Se(Y - X, l), "-i", ve), M.push({ kind: "local-file", resolvedInput: ve, sourceUri: `ovs://subtitle/${te}` });
    const ee = Math.ceil(X * i.fps - 1e-7), ue = Math.ceil(Y * i.fps - 1e-7), fe = L.startsWith("[") ? L : `[${L}]`;
    V.push(
      `[${te}:v]scale=${i.width}:${i.height},format=rgba,settb=${b},setpts=N+${ee}[sub${te}]`,
      `${fe}[sub${te}]overlay=0:0:eof_action=pass:format=auto:alpha=straight:enable='between(n,${ee},${ue - 1})',format=${d}[caption${te}]`
    ), L = `[caption${te}]`;
  }
  if (V.length > 0 && E.push("-filter_complex", V.join(";")), E.push("-map", L, "-map", F), E.push("-t", Se(w, l)), E.push("-r", f), i.videoCodec === "h264_videotoolbox")
    E.push(
      "-c:v",
      "h264_videotoolbox",
      "-b:v",
      `${i.bitrateKbps}k`,
      "-pix_fmt",
      d,
      "-allow_sw",
      "1"
    );
  else if (i.videoCodec === "hevc_videotoolbox")
    E.push(
      "-c:v",
      "hevc_videotoolbox",
      "-b:v",
      `${i.bitrateKbps}k`,
      "-tag:v",
      "hvc1",
      "-pix_fmt",
      d,
      "-allow_sw",
      "1"
    ), u === "straight" && E.push("-alpha_quality", "0.75");
  else if (i.videoCodec === "libx264")
    E.push(
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-b:v",
      `${i.bitrateKbps}k`,
      "-pix_fmt",
      d
    );
  else if (i.videoCodec === "prores_ks") {
    const z = n.proresProfile ?? (u === "straight" ? 4 : 3);
    E.push(
      "-c:v",
      "prores_ks",
      "-profile:v",
      String(z),
      "-vendor",
      "apl0",
      "-pix_fmt",
      d
    ), u === "straight" && E.push("-alpha_bits", "16", "-metadata:s:v:0", "alpha_mode=1");
  }
  Vc(E, a.settings.colorSpace), i.audioCodec === "aac" ? E.push("-c:a", "aac", "-b:a", "192k", "-ar", String(g), "-ac", "2") : E.push("-c:a", "pcm_s16le", "-ar", String(g), "-ac", "2"), (i.container === "mp4" || i.container === "mov") && E.push("-movflags", "+faststart"), E.push(s);
  const ge = [
    "ffmpeg",
    ...E.map(Uc)
  ].join(" ");
  return {
    executable: "ffmpeg",
    args: E,
    outputDir: o,
    outputPath: s,
    container: i.container,
    videoCodec: i.videoCodec,
    audioCodec: i.audioCodec,
    pixelFormat: d,
    alphaMode: u,
    width: i.width,
    height: i.height,
    fps: i.fps,
    durationSeconds: w,
    usesSyntheticFallback: O,
    inputs: M,
    plannedTransitions: A,
    plannedCommercialMotionOverlays: y,
    warnings: c,
    displayCommand: ge
  };
}
class G extends Error {
  code;
  details;
  issues;
  constructor(e, n, a = {}) {
    super(n), this.name = "TimelineOperationError", this.code = e, a.details !== void 0 && (this.details = a.details), a.issues !== void 0 && (this.issues = a.issues);
  }
}
const eo = 4;
function jc(t, e) {
  const n = Ze(t), a = Ze(e);
  return n.num === a.num && n.den === a.den;
}
function ia(t, e) {
  return jc(t.rate, e) ? { value: t.value, rate: e } : $e(t, e, "nearest");
}
function to(t, e = {}) {
  const n = t.settings.fps, a = [];
  for (const i of t.tracks)
    if (i.kind === "audio") {
      for (const o of i.markers)
        if (o.kind === "beat" && o.beat) {
          const r = ia(o.time, n);
          r.value >= 0 && a.push({
            marker: ce(o.beat),
            timelineTime: r,
            trackId: i.id,
            clipId: null
          });
        }
      for (const o of i.clips) {
        if (!o.enabled || o.id === e.excludeClipId) continue;
        const r = ia(o.sourceRange.duration, n);
        for (const s of o.beatMarkers) {
          if (s.time.value < 0 || oe(s.time, r) > 0) continue;
          const c = Ke(o.timelineStart, s.time, n);
          c.value >= 0 && a.push({
            marker: ce(s),
            timelineTime: c,
            trackId: i.id,
            clipId: o.id
          });
        }
      }
    }
  return a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function Hc(t, e, n = eo, a = {}) {
  const i = _n.safeParse(e);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid RationalTime passed to snapTimeToBeatMarkers: ${i.error.message}`
    );
  if (!Number.isFinite(n) || n < 0)
    throw new G(
      "INVALID_ARGUMENT",
      `snapTimeToBeatMarkers thresholdFrames must be a finite number >= 0 (received ${String(n)})`
    );
  const o = t.settings.fps, r = ia(i.data, o), s = to(t, a);
  let c = null;
  for (const d of s) {
    const u = Math.abs(d.timelineTime.value - r.value);
    if (u > n) continue;
    if (!c) {
      c = { point: d, distance: u };
      continue;
    }
    (u < c.distance || u === c.distance && (d.marker.isDownbeat && !c.point.marker.isDownbeat || d.marker.isDownbeat === c.point.marker.isDownbeat && (d.marker.strength > c.point.marker.strength || d.marker.strength === c.point.marker.strength && (d.timelineTime.value < c.point.timelineTime.value || d.timelineTime.value === c.point.timelineTime.value && d.marker.id.localeCompare(c.point.marker.id) < 0)))) && (c = { point: d, distance: u });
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
const Gc = 1024, Wc = 512, Xc = 250, qc = 1.5, Yc = 4, oa = 32768, oi = oa * oa, Jt = 1e-4;
function Xt() {
  const t = globalThis.performance;
  return t && typeof t.now == "function" ? t.now() : Date.now();
}
function Kc(t, e, n, a) {
  let i = 0;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0, u = d < 0 ? -d : d;
    u > i && (i = u);
  }
  const o = i * 0.25, r = a ? Jt * oa : Jt, s = o > r ? o : r;
  for (let c = e; c < n; c += 1) {
    const d = t[c] ?? 0;
    if ((d < 0 ? -d : d) >= s)
      return c;
  }
  return e;
}
function Zc(t, e) {
  if (t.length < 2)
    return 0;
  const n = [];
  for (let u = 1; u < t.length; u += 1) {
    const m = t[u - 1], h = (t[u].sampleIndex - m.sampleIndex) / e;
    h >= 0.25 && h <= 2 && n.push(h);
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
  const d = c > 0 ? s / c : i;
  return !Number.isFinite(d) || d <= 0 ? 0 : Math.round(60 / d * 100) / 100;
}
function Jc(t, e) {
  if (e <= 1 || t.length < e)
    return 0;
  const n = new Float64Array(e), a = new Uint32Array(e);
  for (let s = 0; s < t.length; s += 1) {
    const c = s % e;
    n[c] = (n[c] ?? 0) + t[s].flux, a[c] = (a[c] ?? 0) + 1;
  }
  let i = 0, o = -1, r = -1;
  for (let s = 0; s < e; s += 1) {
    const c = a[s] ?? 0, d = c > 0 ? (n[s] ?? 0) / c : 0;
    d > o ? (r = o, o = d, i = s) : d > r && (r = d);
  }
  return r > 0 && o > r * 1.08 ? i : 0;
}
function Qc(t) {
  const e = Xt();
  if (!(t.samples instanceof Float32Array) && !(t.samples instanceof Int16Array))
    throw new G(
      "INVALID_ARGUMENT",
      "detectBeatsFromPcm requires samples to be a Float32Array or Int16Array"
    );
  if (!Number.isFinite(t.sampleRateHz) || t.sampleRateHz <= 0)
    throw new G(
      "INVALID_ARGUMENT",
      `detectBeatsFromPcm sampleRateHz must be a positive finite number (received ${String(t.sampleRateHz)})`
    );
  if (!Number.isFinite(t.fps) || t.fps <= 0)
    throw new G(
      "INVALID_ARGUMENT",
      `detectBeatsFromPcm fps must be a positive finite number (received ${String(t.fps)})`
    );
  const n = t.frameSize ?? Gc, a = t.hopSize ?? Wc, i = t.minBeatIntervalMs ?? Xc, o = t.thresholdMultiplier ?? qc, r = t.beatsPerBar ?? Yc, s = t.idPrefix?.trim() || "beat";
  if (!Number.isInteger(n) || n < 64)
    throw new G(
      "INVALID_ARGUMENT",
      `frameSize must be an integer >= 64 (received ${String(n)})`
    );
  if (!Number.isInteger(a) || a < 32 || a > n)
    throw new G(
      "INVALID_ARGUMENT",
      `hopSize must be an integer in [32, frameSize] (received ${String(a)})`
    );
  if (!Number.isFinite(i) || i <= 0)
    throw new G(
      "INVALID_ARGUMENT",
      `minBeatIntervalMs must be a positive finite number (received ${String(i)})`
    );
  if (!Number.isFinite(o) || o <= 0)
    throw new G(
      "INVALID_ARGUMENT",
      `thresholdMultiplier must be a positive finite number (received ${String(o)})`
    );
  if (!Number.isInteger(r) || r < 1)
    throw new G(
      "INVALID_ARGUMENT",
      `beatsPerBar must be an integer >= 1 (received ${String(r)})`
    );
  const c = t.samples, d = c.length, u = d / t.sampleRateHz;
  if (d < n)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, Xt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const m = c instanceof Int16Array, l = Math.floor((d - n) / a) + 1, h = new Float64Array(l);
  let f = 0;
  if (n % a === 0) {
    const M = n / a, A = l + M - 1, y = new Float64Array(A);
    for (let L = 0; L < A; L += 1) {
      const F = L * a, B = F + a;
      let V = 0;
      for (let J = F; J < B; J += 1) {
        const K = c[J];
        V += K * K;
      }
      y[L] = m ? V / oi : V;
    }
    let w = 0;
    for (let L = 0; L < M; L += 1)
      w += y[L];
    const O = 1 / n;
    for (let L = 0; L < l; L += 1) {
      L > 0 && (w += y[L + M - 1] - y[L - 1]);
      const F = Math.sqrt(w > 0 ? w * O : 0);
      h[L] = F, F > f && (f = F);
    }
  } else {
    const M = m ? 1 / (n * oi) : 1 / n;
    for (let A = 0; A < l; A += 1) {
      const y = A * a, w = y + n;
      let O = 0;
      for (let F = y; F < w; F += 1) {
        const B = c[F];
        O += B * B;
      }
      const L = Math.sqrt(O * M);
      h[A] = L, L > f && (f = L);
    }
  }
  if (f < Jt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, Xt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const b = new Float64Array(l), g = new Float64Array(l + 1), S = new Float64Array(l + 1);
  let I = 0;
  for (let M = 0; M < l; M += 1) {
    const A = M === 0 ? h[0] : h[M] - h[M - 1], y = A > 0 ? A : 0;
    b[M] = y, y > I && (I = y), g[M + 1] = g[M] + y, S[M + 1] = S[M] + y * y;
  }
  if (I < Jt)
    return Object.freeze({
      markers: Object.freeze([]),
      estimatedBpm: 0,
      elapsedMs: Math.max(0, Xt() - e),
      tier: "builtin_baseline",
      sampleCount: d,
      durationSec: u
    });
  const p = Math.max(
    4,
    Math.round(0.5 * t.sampleRateHz / a)
  ), x = Math.max(Jt, I * 0.12), C = [];
  for (let M = 0; M < l; M += 1) {
    const A = b[M];
    if (A <= x || M > 0 && A < b[M - 1] || M + 1 < l && A < b[M + 1])
      continue;
    const y = M > p ? M - p : 0, w = M + p < l ? M + p : l - 1, O = w - y + 1, L = g[w + 1] - g[y], F = S[w + 1] - S[y], B = L / O, V = Math.max(0, F / O - B * B), J = Math.sqrt(V), K = Math.max(
      x,
      B * o + J * 0.35
    );
    if (A > K) {
      const ge = M * a, z = Math.min(d, ge + n), X = Kc(
        c,
        ge,
        z,
        m
      );
      C.push({
        frameIndex: M,
        sampleIndex: X,
        flux: A
      });
    }
  }
  const $ = Math.max(
    1,
    Math.round(i / 1e3 * t.sampleRateHz)
  ), _ = [];
  for (let M = 0; M < C.length; M += 1) {
    const A = C[M], y = _[_.length - 1];
    if (!y) {
      _.push(A);
      continue;
    }
    A.sampleIndex - y.sampleIndex < $ ? A.flux > y.flux && (_[_.length - 1] = A) : _.push(A);
  }
  const R = [];
  for (const M of _) {
    const A = M.sampleIndex / t.sampleRateHz, y = qt(A, t.fps), w = R[R.length - 1];
    w && w.frameValue === y.value ? M.flux > w.peak.flux && (R[R.length - 1] = {
      peak: M,
      frameValue: y.value
    }) : R.push({ peak: M, frameValue: y.value });
  }
  const T = R.map((M) => M.peak), N = Zc(T, t.sampleRateHz), D = Jc(T, r);
  let k = 0;
  for (const M of T)
    M.flux > k && (k = M.flux);
  const v = k > 0 ? k : 1, P = R.map((M, A) => {
    const y = D === 0 ? A : A + (r - D), w = Math.floor(y / r), O = y % r, L = O === 0, F = Math.min(
      1,
      Math.max(0.05, Math.round(M.peak.flux / v * 1e4) / 1e4)
    );
    return To.parse({
      id: `${s}_${String(A).padStart(4, "0")}`,
      time: { value: M.frameValue, rate: t.fps },
      strength: F,
      barIndex: w,
      beatIndex: O,
      isDownbeat: L,
      ...N > 0 ? { bpmEstimate: N } : {}
    });
  }), E = Math.max(0, Xt() - e);
  return Object.freeze({
    markers: Object.freeze(P),
    estimatedBpm: N,
    elapsedMs: E,
    tier: "builtin_baseline",
    sampleCount: d,
    durationSec: u
  });
}
const Ea = "ovs.builtin.av-sync", no = 6;
function Qt(t, e) {
  const n = Ze(t), a = Ze(e);
  return n.num === a.num && n.den === a.den;
}
function ra(t, e) {
  return Qt(t.rate, e) ? { value: t.value, rate: e } : $e(t, e, "nearest");
}
function ao(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new G(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function sa(t) {
  const e = ha(t);
  if (!e.valid) {
    const n = e.issues.map((a) => `[${a.code}] ${a.path}: ${a.message}`).join("; ");
    throw new G(
      "INVALID_PROJECT_STATE",
      `AV sync edit rejected by validateProjectInvariants(): ${n}`,
      { issues: e.issues }
    );
  }
  return t;
}
function Aa(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new G(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function io(t, e) {
  if (t.locked)
    throw new G(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function ca(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = oe(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function oo(t, e) {
  if (!e.has(t))
    return e.add(t), t;
  let n = 2;
  for (; e.has(`${t}_${n}`); )
    n += 1;
  const a = `${t}_${n}`;
  return e.add(a), a;
}
function el(t, e) {
  const n = t.settings.fps;
  let a;
  if (e.beatMarkers !== void 0) {
    const i = e.audioTrackId ?? t.tracks.find((r) => r.kind === "audio")?.id ?? "trk_audio_external", o = e.audioClipId ?? t.tracks.find((r) => r.id === i)?.clips[0]?.id ?? "clip_audio_beats";
    a = e.beatMarkers.map((r) => ({
      marker: ce(r),
      timelineTime: ra(r.time, n),
      trackId: i,
      clipId: o
    })).filter((r) => r.timelineTime.value >= 0);
  } else
    a = to(t), e.audioTrackId !== void 0 && (a = a.filter((i) => i.trackId === e.audioTrackId));
  return e.downbeatsOnly && (a = a.filter((i) => i.marker.isDownbeat)), a.sort((i, o) => i.timelineTime.value !== o.timelineTime.value ? i.timelineTime.value - o.timelineTime.value : i.marker.isDownbeat !== o.marker.isDownbeat ? i.marker.isDownbeat ? -1 : 1 : i.marker.strength !== o.marker.strength ? o.marker.strength - i.marker.strength : i.marker.id.localeCompare(o.marker.id)), a;
}
function ri(t, e, n, a, i) {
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
function Vn(t, e, n) {
  if (e.value < 0 || n.value <= 0)
    return !1;
  if (!t.mediaRef.availableRange)
    return !0;
  const a = t.mediaRef.availableRange.startTime, i = Re(t.mediaRef.availableRange), o = Re(
    pe(e, n)
  );
  return oe(e, a) >= 0 && oe(o, i) <= 0;
}
function jn(t, e) {
  const n = t.timelineStart, a = ra(t.sourceRange.duration, e), i = Ke(n, a, e);
  if (t.subtitleCues.length > 0) {
    const o = [];
    for (const r of t.subtitleCues) {
      const s = r.range.startTime, c = Re(r.range), d = oe(s, n) < 0 ? n : s, u = oe(c, i) > 0 ? i : c, m = Ee(u, d, e);
      m.value > 0 && o.push({
        ...r,
        range: pe(ra(d, e), m)
      });
    }
    t.subtitleCues = o;
  }
  t.beatMarkers.length > 0 && (t.beatMarkers = t.beatMarkers.filter(
    (o) => o.time.value >= 0 && oe(o.time, a) <= 0
  ));
}
function en(t, e) {
  return Qt(t.sourceRange.duration.rate, e) ? t.sourceRange.duration.value : Math.max(1, $e(t.sourceRange.duration, e, "floor").value);
}
function la(t, e, n, a, i) {
  const o = e.timelineStart.value, r = en(e, a), s = o + r, c = n - o;
  if (c === 0)
    return !0;
  const d = e.sourceRange.startTime.rate, u = ie(c, a);
  let m = e.sourceRange.startTime, l = e.sourceRange.duration;
  const h = ie(n, a);
  if (t !== null) {
    const b = t.timelineStart.value, g = en(t, a), S = b + g;
    if (S === o) {
      const p = n - b, x = s - n;
      if (p < i || x < i)
        return !1;
      const C = t.sourceRange.startTime.rate, $ = Qt(C, a) ? ie(p, C) : $e(
        ie(p, a),
        C,
        "floor"
      );
      if (!Vn(
        t,
        t.sourceRange.startTime,
        $
      ))
        return !1;
      const _ = Qt(d, a) ? ie(c, d) : $e(u, d, "nearest");
      if (c > 0)
        m = Ke(
          e.sourceRange.startTime,
          _,
          d
        ), l = Ee(
          e.sourceRange.duration,
          _,
          d
        );
      else {
        const R = -_.value;
        e.sourceRange.startTime.value >= R ? m = ie(
          e.sourceRange.startTime.value - R,
          d
        ) : m = ie(0, d), l = ie(
          e.sourceRange.duration.value + R,
          d
        );
      }
      return Vn(
        e,
        m,
        l
      ) ? (t.sourceRange = pe(
        t.sourceRange.startTime,
        $
      ), e.timelineStart = h, e.sourceRange = pe(
        m,
        l
      ), jn(t, a), jn(e, a), !0) : !1;
    }
    if (n < S || n > s - i)
      return !1;
  } else if (n < 0 || n > s - i)
    return !1;
  const f = Qt(d, a) ? ie(c, d) : $e(u, d, "nearest");
  if (c > 0)
    m = Ke(
      e.sourceRange.startTime,
      f,
      d
    ), l = Ee(
      e.sourceRange.duration,
      f,
      d
    );
  else {
    const b = -f.value;
    e.sourceRange.startTime.value >= b ? m = ie(
      e.sourceRange.startTime.value - b,
      d
    ) : m = ie(0, d), l = ie(
      e.sourceRange.duration.value + b,
      d
    );
  }
  return Vn(
    e,
    m,
    l
  ) ? (e.timelineStart = h, e.sourceRange = pe(
    m,
    l
  ), jn(e, a), !0) : !1;
}
function tl(t, e) {
  const n = t.settings.fps, { track: a } = Aa(t, e.trackId), i = e.minClipDurationFrames ?? no, o = e.maxSnapDistanceFrames ?? Number.POSITIVE_INFINITY;
  if (!Number.isInteger(i) || i < 1)
    throw new G(
      "INVALID_ARGUMENT",
      `minClipDurationFrames must be an integer >= 1 (received ${String(i)})`
    );
  if (!Number.isFinite(o) && o !== Number.POSITIVE_INFINITY)
    throw new G(
      "INVALID_ARGUMENT",
      `maxSnapDistanceFrames must be >= 0 or Infinity (received ${String(o)})`
    );
  if (o < 0)
    throw new G(
      "INVALID_ARGUMENT",
      `maxSnapDistanceFrames must be >= 0 (received ${String(o)})`
    );
  const r = el(t, e), s = ca(ce(a.clips)), c = [];
  let d = 0;
  if (s.length === 0 || r.length === 0)
    return Object.freeze({
      trackId: a.id,
      fps: n,
      cuts: Object.freeze(c),
      skippedCuts: Math.max(0, s.length - 1)
    });
  const u = s[0];
  if (u.timelineStart.value > 0) {
    const m = u.timelineStart.value + en(u, n), l = ri(
      r,
      u.timelineStart.value,
      0,
      m - i,
      o
    );
    if (l) {
      const h = u.timelineStart.value, f = l.timelineTime.value;
      la(null, u, f, n, i) ? c.push({
        leftClipId: null,
        rightClipId: u.id,
        originalCutFrame: h,
        snappedCutFrame: f,
        deltaFrames: f - h,
        errorFrames: 0,
        beatMarkerId: l.marker.id,
        audioTrackId: l.trackId,
        audioClipId: l.clipId ?? e.audioClipId ?? "clip_audio_beats"
      }) : d += 1;
    } else
      d += 1;
  }
  for (let m = 1; m < s.length; m += 1) {
    const l = s[m - 1], h = s[m], f = l.timelineStart.value, b = en(l, n), g = f + b, S = h.timelineStart.value, I = en(h, n), p = S + I, C = g === S ? f + i : g, $ = p - i, _ = ri(
      r,
      S,
      C,
      $,
      o
    );
    if (!_) {
      d += 1;
      continue;
    }
    const R = _.timelineTime.value;
    if (!la(
      l,
      h,
      R,
      n,
      i
    )) {
      d += 1;
      continue;
    }
    c.push({
      leftClipId: l.id,
      rightClipId: h.id,
      originalCutFrame: S,
      snappedCutFrame: R,
      deltaFrames: R - S,
      errorFrames: 0,
      beatMarkerId: _.marker.id,
      audioTrackId: _.trackId,
      audioClipId: _.clipId ?? e.audioClipId ?? "clip_audio_beats"
    });
  }
  return Object.freeze({
    trackId: a.id,
    fps: n,
    cuts: Object.freeze(c),
    skippedCuts: d
  });
}
function md(t, e) {
  const n = ce(t), a = n.settings.fps, { track: i } = Aa(n, e.trackId);
  io(i, "snap track cuts to beats");
  const o = e.minClipDurationFrames ?? no, r = tl(n, e);
  if (r.cuts.length === 0)
    return sa(n);
  i.clips = ca(i.clips);
  const s = /* @__PURE__ */ new Map();
  for (const f of i.clips)
    s.set(f.id, f);
  const c = e.tier ?? "builtin_baseline", d = e.connectorId ?? Ea, u = Math.max(1, Math.ceil(1e3 / a)), m = (n.avSyncAnchors ?? []).filter(
    (f) => !(f.kind === "beat_cut" && f.videoTrackId === i.id)
  ), l = new Set(m.map((f) => f.id)), h = [];
  for (const f of r.cuts) {
    const b = f.leftClipId !== null ? s.get(f.leftClipId) ?? null : null, g = s.get(f.rightClipId);
    if (!g || !la(
      b,
      g,
      f.snappedCutFrame,
      a,
      o
    ))
      continue;
    const I = oo(
      `anchor_beat_cut_${i.id}_${g.id}_${f.snappedCutFrame}`,
      l
    ), p = ie(f.snappedCutFrame, a);
    h.push(
      gn.parse({
        id: I,
        kind: "beat_cut",
        videoTrackId: i.id,
        videoClipId: g.id,
        audioTrackId: f.audioTrackId,
        audioClipId: f.audioClipId,
        videoTime: p,
        audioTime: p,
        toleranceMs: u,
        provenance: {
          tier: c,
          connectorId: d,
          measuredDriftMs: 0
        }
      })
    );
  }
  return i.clips = ca(i.clips), n.avSyncAnchors = [...m, ...h], n.revision = ao(n.revision), sa(n);
}
function nl(t) {
  return "startTime" in t && "endTime" in t;
}
function al(t, e, n = 1) {
  const a = t.length;
  if (a === 0) return [];
  if (e <= a * n)
    return new Array(a).fill(n);
  const i = e - a * n, o = t.reduce((u, m) => u + Math.max(1, m), 0), r = t.map((u) => Math.max(1, u) / o * i), s = r.map((u) => Math.floor(u));
  let c = i - s.reduce((u, m) => u + m, 0);
  const d = r.map((u, m) => ({ idx: m, frac: u - s[m] })).sort((u, m) => m.frac !== u.frac ? m.frac - u.frac : u.idx - m.idx);
  for (let u = 0; u < c; u += 1) {
    const m = d[u % d.length];
    s[m.idx] = s[m.idx] + 1;
  }
  return s.map((u) => n + u);
}
function il(t) {
  if (!Number.isFinite(t.audioDurationSec) || t.audioDurationSec <= 0)
    throw new G(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration audioDurationSec must be > 0 (received ${String(t.audioDurationSec)})`
    );
  if (!Number.isFinite(t.fps) || t.fps <= 0)
    throw new G(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration fps must be > 0 (received ${String(t.fps)})`
    );
  const e = t.timelineOffsetSec ?? 0;
  if (!Number.isFinite(e) || e < 0)
    throw new G(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration timelineOffsetSec must be >= 0 (received ${String(e)})`
    );
  if (t.targetSlotDurationSec !== void 0 && (!Number.isFinite(t.targetSlotDurationSec) || t.targetSlotDurationSec <= 0))
    throw new G(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration targetSlotDurationSec must be > 0 (received ${String(t.targetSlotDurationSec)})`
    );
  const n = t.fps, a = t.toleranceMs ?? 1e3 / n;
  if (!Number.isFinite(a) || a < 0)
    throw new G(
      "INVALID_ARGUMENT",
      `alignSubtitlesToAudioDuration toleranceMs must be >= 0 (received ${String(a)})`
    );
  const i = t.wordTimings !== void 0 && t.wordTimings.length > 0, o = t.tier ?? (i ? "external_enhanced" : "builtin_baseline"), r = t.connectorId ?? (o === "external_enhanced" ? "ovs.mcp.whisperx" : Ea), s = t.videoTrackId ?? "trk_v1", c = t.videoClipId ?? "clip_video_target", d = t.audioTrackId ?? "trk_a1", u = t.audioClipId ?? "clip_audio_dialogue", m = t.cueIdPrefix?.trim() || "cue_sync", l = t.scriptLines.map((_) => _.trim()).filter((_) => _.length > 0), h = [], f = [], b = [], g = [], S = [], I = qt(e, n).value;
  let p = 0;
  if (i) {
    const _ = [];
    for (const T of t.wordTimings) {
      let N, D, k, v;
      if (nl(T)) {
        const y = Tn.parse(T);
        N = y.word.trim(), D = Ne(y.startTime), k = Ne(y.endTime), v = y.confidence;
      } else
        N = T.word.trim(), D = T.startSec, k = T.endSec, v = T.confidence ?? 0.96;
      if (N.length === 0)
        throw new G(
          "INVALID_ARGUMENT",
          "WordTiming.word must not be empty"
        );
      if (!Number.isFinite(D) || !Number.isFinite(k) || D < 0 || k < D)
        throw new G(
          "INVALID_ARGUMENT",
          `Invalid word timing span for "${N}": [${String(D)}, ${String(k)}]`
        );
      k > p && (p = k);
      const P = qt(e + D, n), E = qt(e + k, n), M = E.value < P.value ? ie(P.value, n) : E, A = Tn.parse({
        word: N,
        startTime: P,
        endTime: M,
        confidence: Math.min(1, Math.max(0, v))
      });
      _.push({
        timing: A,
        rawStartRelSec: D,
        rawEndRelSec: k
      }), f.push(A);
    }
    const R = [];
    if (l.length > 0) {
      let T = 0;
      for (let N = 0; N < l.length; N += 1) {
        const D = l[N];
        if (T >= _.length) break;
        const k = N === l.length - 1, v = Math.max(
          1,
          D.split(/\s+/).filter(Boolean).length
        ), P = k ? _.length : Math.min(_.length, T + v), E = _.slice(T, P);
        E.length > 0 && R.push({ text: D, entries: E }), T = P;
      }
    } else {
      let N = [];
      for (const D of _) {
        N.push(D);
        const k = /[.!?。！？]$/.test(D.timing.word);
        (N.length >= 8 || k) && (R.push({
          text: N.map((v) => v.timing.word).join(" "),
          entries: N
        }), N = []);
      }
      N.length > 0 && R.push({
        text: N.map((D) => D.timing.word).join(" "),
        entries: N
      });
    }
    R.forEach((T, N) => {
      const D = T.entries[0], k = T.entries[T.entries.length - 1], v = D.timing.startTime.value, E = Math.max(v + 1, k.timing.endTime.value) - v, M = qn.parse({
        id: `${m}_${String(N + 1).padStart(3, "0")}`,
        range: pe(
          ie(v, n),
          ie(E, n)
        ),
        text: T.text,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      h.push(M);
      const A = (v - I) / n, y = Math.round(Math.abs(A - D.rawStartRelSec) * 1e3 * 1e3) / 1e3;
      b.push(
        gn.parse({
          id: `anchor_sub_${M.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
          audioClipId: u,
          videoTime: M.range.startTime,
          audioTime: M.range.startTime,
          toleranceMs: Math.max(1, Math.ceil(a)),
          provenance: {
            tier: o,
            connectorId: r,
            measuredDriftMs: y
          }
        })
      );
    });
  } else if (l.length > 0) {
    const _ = Math.max(1, Math.round(t.audioDurationSec * n)), R = l.map(
      (D) => Math.max(1, D.replace(/\s+/g, "").length)
    ), T = al(R, _, 1);
    let N = I;
    for (let D = 0; D < l.length; D += 1) {
      const k = l[D], v = T[D], P = ie(N, n), E = qn.parse({
        id: `${m}_${String(D + 1).padStart(3, "0")}`,
        range: pe(P, ie(v, n)),
        text: k,
        ...t.speaker ? { speaker: t.speaker } : {}
      });
      h.push(E);
      const M = k.split(/\s+/).filter(Boolean), A = M.map((L) => Math.max(1, L.length)), y = A.reduce((L, F) => L + F, 0);
      let w = 0, O = N;
      for (let L = 0; L < M.length; L += 1) {
        const F = M[L], B = A[L], V = O;
        w += B;
        const J = L === M.length - 1 ? N + v : Math.min(
          N + v,
          Math.max(
            V,
            N + Math.round(w / y * v)
          )
        );
        f.push(
          Tn.parse({
            word: F,
            startTime: ie(V, n),
            endTime: ie(J, n),
            confidence: 0.75
          })
        ), O = J;
      }
      b.push(
        gn.parse({
          id: `anchor_sub_${E.id}`,
          kind: "word_subtitle",
          videoTrackId: s,
          videoClipId: c,
          audioTrackId: d,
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
      ), N += v;
    }
  }
  const x = h.length > 0 ? Math.max(
    ...h.map(
      (_) => (_.range.startTime.value + _.range.duration.value - I) / n
    )
  ) : 0, C = Math.max(
    t.audioDurationSec,
    p,
    x
  );
  if (t.targetSlotDurationSec !== void 0) {
    const _ = (C - t.targetSlotDurationSec) * 1e3;
    _ > a && g.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `Aligned audio/subtitle duration (${(C * 1e3).toFixed(1)}ms) exceeds target slot (${(t.targetSlotDurationSec * 1e3).toFixed(1)}ms) by ${_.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(C * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.targetSlotDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(_ * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  } else if (i) {
    const _ = (p - t.audioDurationSec) * 1e3;
    _ > a && g.push({
      code: "DURATION_MISMATCH",
      severity: "error",
      message: `External wordTimings span (${(p * 1e3).toFixed(1)}ms) exceeds measured audioDurationSec (${(t.audioDurationSec * 1e3).toFixed(1)}ms) by ${_.toFixed(1)}ms (tolerance ${a.toFixed(1)}ms).`,
      measuredDurationMs: Math.round(p * 1e3 * 1e3) / 1e3,
      targetSlotDurationMs: Math.round(t.audioDurationSec * 1e3 * 1e3) / 1e3,
      overflowMs: Math.round(_ * 1e3) / 1e3,
      toleranceMs: Math.round(a * 1e3) / 1e3
    });
  }
  const $ = g.length === 0;
  return Object.freeze({
    ok: $,
    ...$ ? {} : { errorCode: "DURATION_MISMATCH" },
    tier: o,
    connectorId: r,
    cues: Object.freeze(h),
    wordTimings: Object.freeze(f),
    anchors: Object.freeze(b),
    totalAlignedDurationSec: C,
    warnings: Object.freeze(S),
    errors: Object.freeze(g)
  });
}
function fd(t, e) {
  if (!e.alignment.ok) {
    const u = e.alignment.errors[0];
    throw new G(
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
  const n = ce(t), { track: a } = Aa(n, e.trackId);
  io(a, "apply aligned subtitles");
  const i = a.clips.find((u) => u.id === e.clipId);
  if (!i)
    throw new G(
      "CLIP_NOT_FOUND",
      `Clip "${e.clipId}" not found on track "${e.trackId}"`,
      { details: { trackId: e.trackId, clipId: e.clipId } }
    );
  const o = e.replaceExistingCues ?? !0, r = e.alignment.cues.map((u) => ce(u));
  i.subtitleCues = o ? r : [...i.subtitleCues, ...r], i.subtitleCues.sort((u, m) => {
    const l = oe(u.range.startTime, m.range.startTime);
    return l !== 0 ? l : u.id.localeCompare(m.id);
  });
  const s = n.avSyncAnchors ?? [], c = new Set(s.map((u) => u.id)), d = e.alignment.anchors.map(
    (u) => gn.parse({
      ...ce(u),
      id: oo(u.id, c)
    })
  );
  return n.avSyncAnchors = [...s, ...d], n.revision = ao(n.revision), sa(n);
}
const ol = Object.freeze([
  "audio:beat-detection",
  "subtitle:alignment",
  "av:frame-locked-mux"
]), rl = Object.freeze({
  id: Ea,
  version: "1.0.0",
  displayName: "OVS Built-in AV Sync Engine",
  description: "Zero-external-MCP local PCM beat detector, deterministic frame-locked subtitle aligner, and 24fps/48kHz AV frame-lock evaluator.",
  kind: "audio-subtitle",
  capabilities: ol,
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
class sl {
  manifest = rl;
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
      throw new G(
        "INVALID_ARGUMENT",
        "BuiltinAvSyncConnector invocation aborted"
      );
    if (e.capability === "audio:beat-detection")
      return Qc(e.payload);
    if (e.capability === "subtitle:alignment")
      return il(e.payload);
    if (e.capability === "av:frame-locked-mux") {
      const { videoDurationMs: a, audioDurationMs: i, fps: o, sampleRateHz: r, measuredAt: s } = e.payload;
      if (!Number.isFinite(o) || o <= 0)
        throw new G(
          "INVALID_ARGUMENT",
          `Invalid fps for av:frame-locked-mux verification: ${String(o)}`
        );
      const c = Math.abs(a - i), d = 1e3 / o;
      return Eo.parse({
        videoDurationMs: a,
        audioDurationMs: i,
        driftMs: c,
        fps: o,
        sampleRateHz: r,
        maxAllowedDriftMs: d,
        withinOneFrame: c <= d,
        ...s ? { measuredAt: s } : {}
      });
    }
    throw new G(
      "INVALID_ARGUMENT",
      `Unsupported BuiltinAvSyncConnector capability: ${String(e.capability)}`
    );
  }
}
function hd() {
  return new sl();
}
const He = 6;
function Be(t, e) {
  const n = Ze(t), a = Ze(e);
  return n.num === a.num && n.den === a.den;
}
function nt(t, e) {
  return Be(t.rate, e) ? { value: t.value, rate: e } : $e(t, e, "nearest");
}
function cl(t) {
  return t.kind === "video" || t.kind === "subtitle";
}
function rt(t) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER - 1)
    throw new G(
      "REVISION_OVERFLOW",
      `Cannot advance project.revision safely beyond ${String(t)}`
    );
  return t + 1;
}
function Fe(t) {
  const e = ha(t);
  if (!e.valid) {
    const n = e.issues.map((a) => `[${a.code}] ${a.path}: ${a.message}`).join("; ");
    throw new G(
      "INVALID_PROJECT_STATE",
      `Timeline edit rejected by validateProjectInvariants(): ${n}`,
      { issues: e.issues }
    );
  }
  return t;
}
function Vt(t, e) {
  const n = t.tracks.findIndex((i) => i.id === e), a = n >= 0 ? t.tracks[n] : void 0;
  if (!a)
    throw new G(
      "TRACK_NOT_FOUND",
      `Track "${e}" not found in project "${t.id}"`,
      { details: { trackId: e } }
    );
  return { track: a, trackIndex: n };
}
function rn(t, e) {
  for (let n = 0; n < t.tracks.length; n++) {
    const a = t.tracks[n];
    if (!a) continue;
    const i = a.clips.findIndex((r) => r.id === e), o = i >= 0 ? a.clips[i] : void 0;
    if (o)
      return { track: a, trackIndex: n, clip: o, clipIndex: i };
  }
  throw new G(
    "CLIP_NOT_FOUND",
    `Clip "${e}" not found in project "${t.id}"`,
    { details: { clipId: e } }
  );
}
function ot(t, e) {
  if (t.locked)
    throw new G(
      "TRACK_LOCKED",
      `Cannot ${e}: track "${t.id}" (${t.name}) is locked`,
      { details: { trackId: t.id, operation: e } }
    );
}
function Mt(t) {
  return t.map((e, n) => ({ clip: e, originalIndex: n })).sort((e, n) => {
    const a = oe(e.clip.timelineStart, n.clip.timelineStart);
    return a !== 0 ? a : e.originalIndex - n.originalIndex;
  }).map((e) => e.clip);
}
function Ca(t, e, n, a) {
  if (cl(t))
    for (const i of t.clips) {
      if (a !== void 0 && i.id === a) continue;
      const o = pe(
        i.timelineStart,
        i.sourceRange.duration
      );
      if (Co(o, e))
        throw new G(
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
function ro(t) {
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
function Hn(t, e, n = 2) {
  if (!e.has(t))
    return e.add(t), t;
  let a = n;
  for (; e.has(`${t}_part${a}`); )
    a += 1;
  const i = `${t}_part${a}`;
  return e.add(i), i;
}
function Ra(t, e, n) {
  e !== 0 && (t.markers = t.markers.map((a) => {
    const i = nt(a.time, n);
    return {
      ...a,
      time: ie(Math.max(0, i.value + e), n)
    };
  }), t.subtitleCues = t.subtitleCues.map((a) => ({
    ...a,
    range: pe(
      ie(Math.max(0, a.range.startTime.value + e), n),
      a.range.duration
    )
  })));
}
function pd(t, e, n) {
  const a = Ao.safeParse(n);
  if (!a.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid clip payload for addClipToTrack: ${a.error.message}`
    );
  const i = ce(t), o = i.settings.fps, { track: r } = Vt(i, e);
  ot(r, "add clip");
  const s = ce(a.data);
  if (s.timelineStart.value < 0)
    throw new G(
      "NEGATIVE_TIMELINE_START",
      `Clip "${s.id}" timelineStart cannot be negative (${s.timelineStart.value})`,
      { details: { clipId: s.id } }
    );
  if (s.sourceRange.startTime.value < 0)
    throw new G(
      "SOURCE_RANGE_OUT_OF_BOUNDS",
      `Clip "${s.id}" sourceRange.startTime cannot be negative (${s.sourceRange.startTime.value})`,
      { details: { clipId: s.id } }
    );
  if (s.sourceRange.duration.value <= 0)
    throw new G(
      "NON_POSITIVE_DURATION",
      `Clip "${s.id}" duration must be positive (${s.sourceRange.duration.value})`,
      { details: { clipId: s.id } }
    );
  if (!Be(s.timelineStart.rate, o))
    throw new G(
      "RATE_MISMATCH",
      `Clip "${s.id}" timelineStart.rate (${s.timelineStart.rate}) must match project fps (${o})`,
      { details: { clipId: s.id, rate: s.timelineStart.rate, fps: o } }
    );
  if (!Be(
    s.sourceRange.startTime.rate,
    s.sourceRange.duration.rate
  ))
    throw new G(
      "RATE_MISMATCH",
      `Clip "${s.id}" sourceRange startTime.rate and duration.rate must match`,
      { details: { clipId: s.id } }
    );
  if (ro(i).clipIds.has(s.id))
    throw new G(
      "DUPLICATE_ID",
      `Clip id "${s.id}" already exists in project "${i.id}"`,
      { details: { clipId: s.id } }
    );
  const d = pe(
    s.timelineStart,
    s.sourceRange.duration
  );
  if (s.mediaRef.availableRange) {
    const u = s.mediaRef.availableRange.startTime, m = Re(s.mediaRef.availableRange), l = Re(s.sourceRange);
    if (oe(s.sourceRange.startTime, u) < 0 || oe(l, m) > 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Clip "${s.id}" sourceRange exceeds mediaRef.availableRange`,
        { details: { clipId: s.id } }
      );
  }
  return Ca(r, d, s.id), r.clips = Mt([...r.clips, s]), i.revision = rt(i.revision), Fe(i);
}
function gd(t, e, n, a, i = {}) {
  const o = _n.safeParse(a);
  if (!o.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid newTimelineStart for moveClip: ${o.error.message}`
    );
  if (o.data.value < 0)
    throw new G(
      "NEGATIVE_TIMELINE_START",
      `Cannot move clip "${e}" to negative timeline start (${o.data.value})`,
      { details: { clipId: e, startValue: o.data.value } }
    );
  const r = ce(t), s = r.settings.fps, { track: c, clip: d, clipIndex: u } = rn(r, e), { track: m } = Vt(r, n);
  if (ot(c, "move clip from source track"), m.id !== c.id && (ot(m, "move clip to target track"), c.kind !== m.kind))
    throw new G(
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
  let l = nt(o.data, s);
  if (i.snapToBeats) {
    const g = i.snapThresholdFrames ?? eo;
    l = Hc(r, l, g, {
      excludeClipId: e
    }).time;
  }
  if (l.value < 0)
    throw new G(
      "NEGATIVE_TIMELINE_START",
      `Resolved timeline start for clip "${e}" cannot be negative (${l.value})`,
      { details: { clipId: e, startValue: l.value } }
    );
  const h = pe(l, d.sourceRange.duration);
  Ca(
    m,
    h,
    d.id,
    m.id === c.id ? d.id : void 0
  );
  const f = l.value - d.timelineStart.value;
  return c.id === m.id && f === 0 || (d.timelineStart = l, Ra(d, f, s), c.id === m.id ? c.clips = Mt(c.clips) : (c.clips.splice(u, 1), m.clips = Mt([...m.clips, d])), r.revision = rt(r.revision)), Fe(r);
}
function bd(t, e, n, a) {
  if (n !== "in" && n !== "out")
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid trim edge "${String(n)}"; expected "in" or "out"`
    );
  const i = _n.safeParse(a);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid delta for trimClip: ${i.error.message}`
    );
  const o = ce(t), r = o.settings.fps, { track: s, clip: c } = rn(o, e);
  if (ot(s, "trim clip"), i.data.value === 0)
    return Fe(o);
  const d = c.sourceRange.startTime.rate, u = nt(i.data, r);
  let m = c.timelineStart, l = c.sourceRange.startTime, h = c.sourceRange.duration;
  if (n === "in") {
    if (m = Ke(c.timelineStart, u, r), m.value < 0)
      throw new G(
        "NEGATIVE_TIMELINE_START",
        `Trimming in-edge of clip "${e}" would move timelineStart below 0 (${m.value})`,
        { details: { clipId: e, nextTimelineStart: m } }
      );
    const p = Be(u.rate, d) ? ie(u.value, d) : $e(u, d, "ceil");
    if (l = Ke(
      c.sourceRange.startTime,
      p,
      d
    ), l.value < 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming in-edge of clip "${e}" would move sourceRange.startTime below 0 (${l.value})`,
        { details: { clipId: e, nextSourceStart: l } }
      );
    h = Ee(
      c.sourceRange.duration,
      p,
      d
    );
  } else {
    const p = Be(i.data.rate, d) ? ie(i.data.value, d) : $e(i.data, d, "floor");
    h = Ke(
      c.sourceRange.duration,
      p,
      d
    );
  }
  if (m.value === c.timelineStart.value && l.value === c.sourceRange.startTime.value && h.value === c.sourceRange.duration.value)
    return Fe(o);
  if (h.value <= 0)
    throw new G(
      "NON_POSITIVE_DURATION",
      `Trimming ${n}-edge of clip "${e}" would produce non-positive duration (${h.value})`,
      { details: { clipId: e, edge: n, nextSourceDuration: h } }
    );
  const f = Be(h.rate, r) ? h : $e(h, r, "floor");
  if (f.value < He)
    throw new G(
      "MIN_CLIP_DURATION",
      `无法裁剪：片段时长不可短于 ${He} 帧（当前结果 ${f.value} 帧）`,
      {
        details: {
          clipId: e,
          edge: n,
          minClipDurationFrames: He,
          resultingFrames: f.value
        }
      }
    );
  const b = pe(l, h);
  if (c.mediaRef.availableRange) {
    const p = c.mediaRef.availableRange.startTime, x = Re(c.mediaRef.availableRange), C = Re(b);
    if (oe(l, p) < 0 || oe(C, x) > 0)
      throw new G(
        "SOURCE_RANGE_OUT_OF_BOUNDS",
        `Trimming ${n}-edge of clip "${e}" exceeds mediaRef.availableRange bounds`,
        { details: { clipId: e, edge: n, nextSourceRange: b, availableRange: c.mediaRef.availableRange } }
      );
  }
  const g = pe(m, h);
  Ca(s, g, c.id, c.id);
  const S = nt(h, r), I = Ke(
    m,
    S,
    r
  );
  if (c.beatMarkers.length > 0) {
    const p = [];
    for (const x of c.beatMarkers) {
      const C = n === "in" ? Ee(x.time, u, r) : nt(x.time, r);
      C.value >= 0 && oe(C, S) <= 0 && p.push({
        ...x,
        time: C
      });
    }
    c.beatMarkers = p;
  }
  if (c.subtitleCues.length > 0) {
    const p = [];
    for (const x of c.subtitleCues) {
      const C = x.range.startTime, $ = Re(x.range), _ = oe(C, m) < 0 ? m : C, R = oe($, I) > 0 ? I : $, T = Ee(R, _, r);
      T.value > 0 && p.push({
        ...x,
        range: pe(nt(_, r), T)
      });
    }
    c.subtitleCues = p;
  }
  return c.timelineStart = m, c.sourceRange = b, s.clips = Mt(s.clips), o.revision = rt(o.revision), Fe(o);
}
function vd(t, e, n, a = {}) {
  const i = _n.safeParse(n);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid splitTime for splitClipAtTime: ${i.error.message}`
    );
  const o = ce(t), r = o.settings.fps, { track: s, clip: c, clipIndex: d } = rn(o, e);
  ot(s, "split clip");
  const u = c.timelineStart, m = Re(
    pe(u, c.sourceRange.duration)
  );
  if (oe(i.data, u) <= 0 || oe(i.data, m) >= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `splitTime (${i.data.value}/${i.data.rate}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitTime: i.data, clipStart: u, origEnd: m } }
    );
  const l = nt(i.data, r);
  if (oe(l, u) <= 0 || oe(l, m) >= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `Rescaled splitTime (${l.value}/${r}) must lie strictly inside clip "${e}"`,
      { details: { clipId: e, splitAtFps: l, clipStart: u, origEnd: m } }
    );
  const h = Ee(l, u, r), f = nt(m, r), b = Ee(f, l, r);
  if (h.value < He || b.value < He)
    throw new G(
      "INVALID_SPLIT_TIME",
      `无法切分：切分点距离片段边缘不足 ${He} 帧，切分后左右片段均需至少保留 ${He} 帧`,
      {
        details: {
          clipId: e,
          splitAtFps: l,
          minClipDurationFrames: He,
          leftFrames: h.value,
          rightFrames: b.value
        }
      }
    );
  const g = c.sourceRange.startTime.rate, S = Be(h.rate, g) ? ie(h.value, g) : $e(h, g, "floor"), I = Be(h.rate, g) ? ie(h.value, g) : $e(h, g, "ceil"), p = Ee(
    c.sourceRange.duration,
    I,
    g
  );
  if (S.value <= 0 || p.value <= 0)
    throw new G(
      "INVALID_SPLIT_TIME",
      `Splitting clip "${e}" at ${l.value}/${r} would produce a zero-duration segment at source rate ${g}`,
      { details: { clipId: e, leftSourceDuration: S, rightSourceDuration: p } }
    );
  const x = Be(S.rate, r) ? S.value : $e(S, r, "floor").value, C = Be(p.rate, r) ? p.value : $e(p, r, "floor").value;
  if (x < He || C < He)
    throw new G(
      "INVALID_SPLIT_TIME",
      `无法切分：切分后每段时长均不可短于 ${He} 帧`,
      {
        details: {
          clipId: e,
          minClipDurationFrames: He,
          leftResultTimelineFrames: x,
          rightResultTimelineFrames: C
        }
      }
    );
  const $ = Ke(
    c.sourceRange.startTime,
    I,
    g
  ), _ = ro(o);
  let R;
  if (a.rightClipId !== void 0) {
    if (a.rightClipId.trim().length === 0)
      throw new G(
        "INVALID_ARGUMENT",
        "options.rightClipId must be a non-empty string"
      );
    if (_.clipIds.has(a.rightClipId))
      throw new G(
        "DUPLICATE_ID",
        `Requested rightClipId "${a.rightClipId}" already exists`,
        { details: { rightClipId: a.rightClipId } }
      );
    R = a.rightClipId, _.clipIds.add(R);
  } else
    R = Hn(`${c.id}_part2`, _.clipIds, 3);
  let T = null;
  const N = c.takes.map((w) => {
    const O = Hn(`${w.id}_${R}`, _.takeIds);
    return c.activeTakeId === w.id && (T = O), {
      ...ce(w),
      id: O,
      clipId: R
    };
  }), D = [], k = [];
  for (const w of c.markers)
    oe(w.time, l) < 0 ? D.push(ce(w)) : k.push(ce(w));
  const v = [], P = [];
  for (const w of c.beatMarkers)
    oe(w.time, h) < 0 ? v.push(ce(w)) : P.push({
      ...ce(w),
      time: Ee(w.time, h, r)
    });
  const E = [], M = [];
  for (const w of c.subtitleCues) {
    const O = w.range.startTime, L = Re(w.range);
    if (oe(L, l) <= 0)
      E.push(ce(w));
    else if (oe(O, l) >= 0)
      M.push(ce(w));
    else {
      const F = Ee(l, O, r), B = Ee(L, l, r);
      if (F.value > 0 && E.push({
        ...ce(w),
        range: pe(nt(O, r), F)
      }), B.value > 0) {
        const V = Hn(`${w.id}_split`, _.cueIds);
        M.push({
          ...ce(w),
          id: V,
          range: pe(l, B)
        });
      }
    }
  }
  const A = {
    ...ce(c),
    sourceRange: pe(c.sourceRange.startTime, S),
    timelineStart: u,
    markers: D,
    beatMarkers: v,
    subtitleCues: E
  }, y = {
    ...ce(c),
    id: R,
    name: `${c.name} (Part 2)`,
    sourceRange: pe($, p),
    timelineStart: l,
    activeTakeId: T,
    takes: N,
    nodeGraphId: c.nodeGraphId ?? null,
    markers: k,
    beatMarkers: P,
    subtitleCues: M
  };
  return s.clips.splice(d, 1, A, y), s.clips = Mt(s.clips), o.revision = rt(o.revision), Fe(o);
}
function yd(t, e) {
  const n = ce(t), a = n.settings.fps, { track: i, clip: o, clipIndex: r } = rn(n, e);
  ot(i, "ripple-delete clip");
  const s = nt(o.sourceRange.duration, a), c = Ke(o.timelineStart, s, a);
  i.clips.splice(r, 1);
  for (const d of i.clips)
    if (oe(d.timelineStart, c) >= 0) {
      const u = Math.max(
        0,
        d.timelineStart.value - s.value
      ), m = u - d.timelineStart.value;
      d.timelineStart = ie(u, a), Ra(d, m, a);
    }
  return i.clips = Mt(i.clips), n.selectedClipId === e && (n.selectedClipId = null), n.revision = rt(n.revision), Fe(n);
}
function Md(t, e) {
  const n = ce(t), a = n.settings.fps, { track: i } = Vt(n, e);
  if (ot(i, "close track gaps"), i.clips.length === 0)
    return Fe(n);
  const o = Mt(i.clips);
  let r = 0, s = 0, c = 0, d = !1;
  for (const u of o) {
    const m = u.timelineStart.value, l = Be(u.sourceRange.duration.rate, a) ? u.sourceRange.duration.value : Math.max(1, $e(u.sourceRange.duration, a, "ceil").value), h = m + l;
    let f;
    m >= r ? (f = s, c = m - f) : f = Math.max(0, m - c);
    const b = f - m;
    b !== 0 && (u.timelineStart = ie(f, a), Ra(u, b, a), d = !0), r = Math.max(r, h), s = Math.max(s, f + l);
  }
  return i.clips = Mt(o), d && (n.revision = rt(n.revision)), Fe(n);
}
function xd(t, e, n) {
  const a = ce(t), { track: i, clip: o } = rn(a, e);
  ot(i, "promote take candidate");
  const r = o.takes.find((c) => c.id === n);
  if (!r)
    throw new G(
      "TAKE_NOT_FOUND",
      `Take "${n}" not found on clip "${e}"`,
      { details: { clipId: e, takeId: n } }
    );
  return o.activeTakeId === n && r.status === "active" && o.takes.filter((c) => c.status === "active").length === 1 && o.mediaRef.uri === r.mediaRef.uri || (o.activeTakeId = n, o.mediaRef = ce(r.mediaRef), o.takes = o.takes.map((c) => ({
    ...c,
    status: c.id === n ? "active" : c.status === "active" ? "candidate" : c.status
  })), a.revision = rt(a.revision)), Fe(a);
}
function kd(t, e, n, a) {
  const i = qn.safeParse(a);
  if (!i.success)
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid subtitle cue for upsertSubtitleCue: ${i.error.message}`
    );
  const o = ce(t), r = o.settings.fps, { track: s } = Vt(o, e);
  ot(s, "upsert subtitle cue");
  const c = s.clips.find((m) => m.id === n);
  if (!c)
    throw new G(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const d = ce(i.data);
  if (d.text.trim().length === 0)
    throw new G(
      "INVALID_ARGUMENT",
      `SubtitleCue "${d.id}" text must not be blank`
    );
  if (d.range.startTime.value < 0)
    throw new G(
      "NEGATIVE_TIMELINE_START",
      `SubtitleCue "${d.id}" startTime cannot be negative (${d.range.startTime.value})`
    );
  if (d.range.duration.value <= 0)
    throw new G(
      "NON_POSITIVE_DURATION",
      `SubtitleCue "${d.id}" duration must be positive (${d.range.duration.value})`
    );
  if (!Be(d.range.startTime.rate, r) || !Be(d.range.duration.rate, r))
    throw new G(
      "RATE_MISMATCH",
      `SubtitleCue "${d.id}" range rates must match project fps (${r})`
    );
  for (const m of o.tracks)
    for (const l of m.clips)
      if (!(l.id === c.id && m.id === s.id) && l.subtitleCues.some((h) => h.id === d.id))
        throw new G(
          "DUPLICATE_ID",
          `SubtitleCue id "${d.id}" already exists on clip "${l.id}"`,
          { details: { cueId: d.id, conflictingClipId: l.id } }
        );
  const u = c.subtitleCues.findIndex((m) => m.id === d.id);
  return u >= 0 ? c.subtitleCues.splice(u, 1, d) : c.subtitleCues.push(d), c.subtitleCues.sort((m, l) => {
    const h = oe(m.range.startTime, l.range.startTime);
    return h !== 0 ? h : m.id.localeCompare(l.id);
  }), o.revision = rt(o.revision), Fe(o);
}
function Id(t, e, n, a) {
  const i = ce(t), { track: o } = Vt(i, e);
  ot(o, "delete subtitle cue");
  const r = o.clips.find((c) => c.id === n);
  if (!r)
    throw new G(
      "CLIP_NOT_FOUND",
      `Clip "${n}" not found on track "${e}"`,
      { details: { trackId: e, clipId: n } }
    );
  const s = r.subtitleCues.findIndex((c) => c.id === a);
  if (s < 0)
    throw new G(
      "SUBTITLE_CUE_NOT_FOUND",
      `SubtitleCue "${a}" not found on clip "${n}"`,
      { details: { trackId: e, clipId: n, cueId: a } }
    );
  return r.subtitleCues.splice(s, 1), i.revision = rt(i.revision), Fe(i);
}
function _d(t, e, n) {
  if (n !== "muted" && n !== "solo" && n !== "locked")
    throw new G(
      "INVALID_ARGUMENT",
      `Invalid track toggle field "${String(n)}"`
    );
  const a = ce(t), { track: i } = Vt(a, e);
  return i[n] = !i[n], a.revision = rt(a.revision), Fe(a);
}
const Pt = {
  COPY_SRC: 1,
  COPY_DST: 2,
  TEXTURE_BINDING: 4,
  STORAGE_BINDING: 8,
  RENDER_ATTACHMENT: 16
}, si = {
  COPY_DST: 8,
  UNIFORM: 64
};
function at(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ft(t, e, n, a) {
  const i = ((a * t.size + n) * t.size + e) * 3;
  return [t.data[i] ?? 0, t.data[i + 1] ?? 0, t.data[i + 2] ?? 0];
}
function Gn(t, e, n) {
  return t + (e - t) * n;
}
function _t(t, e, n) {
  return [Gn(t[0], e[0], n), Gn(t[1], e[1], n), Gn(t[2], e[2], n)];
}
function ll(t, e, n, a) {
  const i = t.domainMax[0] - t.domainMin[0], o = t.domainMax[1] - t.domainMin[1], r = t.domainMax[2] - t.domainMin[2], s = at(i > 0 ? (e - t.domainMin[0]) / i : 0), c = at(o > 0 ? (n - t.domainMin[1]) / o : 0), d = at(r > 0 ? (a - t.domainMin[2]) / r : 0), u = t.size - 1, m = s * u, l = c * u, h = d * u, f = Math.floor(m), b = Math.floor(l), g = Math.floor(h), S = Math.min(u, f + 1), I = Math.min(u, b + 1), p = Math.min(u, g + 1), x = m - f, C = l - b, $ = h - g, _ = ft(t, f, b, g), R = ft(t, S, b, g), T = ft(t, f, I, g), N = ft(t, S, I, g), D = ft(t, f, b, p), k = ft(t, S, b, p), v = ft(t, f, I, p), P = ft(t, S, I, p), E = _t(_, R, x), M = _t(T, N, x), A = _t(D, k, x), y = _t(v, P, x), w = _t(E, M, C), O = _t(A, y, C);
  return _t(w, O, $);
}
function dl(t) {
  const e = t.size * t.size * t.size, n = new Uint8Array(e * 4);
  for (let a = 0; a < e; a++) {
    const i = a * 3, o = a * 4;
    n[o] = Math.round(at(t.data[i] ?? 0) * 255), n[o + 1] = Math.round(at(t.data[i + 1] ?? 0) * 255), n[o + 2] = Math.round(at(t.data[i + 2] ?? 0) * 255), n[o + 3] = 255;
  }
  return n;
}
function Wn(t, e, n, a) {
  const i = [], o = Math.max(1, n - 1);
  for (let r = 0; r < n; r++)
    for (let s = 0; s < n; s++)
      for (let c = 0; c < n; c++) {
        const [d, u, m] = a(c / o, s / o, r / o);
        i.push(at(d), at(u), at(m));
      }
  return Ro.parse({
    id: t,
    title: e,
    size: n,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: i
  });
}
function Sd() {
  const t = Wn(
    "lut_preset_teal_orange",
    "Cinematic Teal & Orange (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = Math.pow(1 - r, 1.5), c = Math.pow(r, 1.25), d = a - 0.1 * s + 0.14 * c, u = i + 0.03 * s + 0.03 * c, m = o + 0.14 * s - 0.12 * c;
      return [d, u, m];
    }
  ), e = Wn(
    "lut_preset_film_matte",
    "Warm Film Matte (17³)",
    17,
    (a, i, o) => {
      const s = (c) => 0.055 + c * 0.865;
      return [s(a) * 1.04, s(i) * 1.01, s(o) * 0.93];
    }
  ), n = Wn(
    "lut_preset_noir_mono",
    "High-Contrast Noir Mono (17³)",
    17,
    (a, i, o) => {
      const r = 0.2126 * a + 0.7152 * i + 0.0722 * o, s = at((r - 0.5) * 1.35 + 0.5);
      return [s, s, s];
    }
  );
  return [t, e, n];
}
const ul = (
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
), so = (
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
${ul}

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
    gi.map((t) => [
      t.presetId,
      `// gl-transitions preset: ${t.presetId} (${t.glTransitionsSource})
// Author: ${t.author} | License: ${t.license}
// FFmpeg xfade parity: ${t.ffmpegXfadeName}
${so}`
    ])
  )
);
function tn(t) {
  return !Number.isFinite(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function ht(t) {
  const e = Math.round(t);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function pt(t, e, n) {
  if (e <= t) return n < t ? 0 : 1;
  const a = tn((n - t) / (e - t));
  return a * a * (3 - 2 * a);
}
function co(t, e = "easeInOut") {
  const n = tn(t);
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
function et(t, e, n) {
  const a = t.width, i = t.height, o = tn(e) * (a - 1), r = tn(n) * (i - 1), s = Math.floor(o), c = Math.floor(r), d = Math.min(a - 1, s + 1), u = Math.min(i - 1, c + 1), m = o - s, l = r - c, h = (c * a + s) * 4, f = (c * a + d) * 4, b = (u * a + s) * 4, g = (u * a + d) * 4, S = t.data, I = (p) => {
    const x = (S[h + p] ?? 0) * (1 - m) + (S[f + p] ?? 0) * m, C = (S[b + p] ?? 0) * (1 - m) + (S[g + p] ?? 0) * m;
    return x * (1 - l) + C * l;
  };
  return [I(0), I(1), I(2), I(3)];
}
function ml(t, e, n) {
  const a = t.width, i = t.height, o = tn(n.progress), r = co(o, n.easing ?? "linear");
  if (o <= 0 || r <= 0)
    return { width: a, height: i, data: new Uint8ClampedArray(t.data) };
  if (o >= 1 || r >= 1) {
    if (e.width === a && e.height === i)
      return { width: a, height: i, data: new Uint8ClampedArray(e.data) };
    const b = new Uint8ClampedArray(a * i * 4);
    for (let g = 0; g < i; g++) {
      const S = i > 1 ? g / (i - 1) : 0;
      for (let I = 0; I < a; I++) {
        const p = a > 1 ? I / (a - 1) : 0, x = (g * a + I) * 4, [C, $, _, R] = et(e, p, S);
        b[x] = ht(C), b[x + 1] = ht($), b[x + 2] = ht(_), b[x + 3] = ht(R);
      }
    }
    return { width: a, height: i, data: b };
  }
  const s = new Uint8ClampedArray(a * i * 4), c = Math.max(5e-3, Math.min(1, n.smoothness ?? 0.25)), d = Math.max(0.05, Math.min(1, n.strength ?? 0.4)), u = Math.max(2, Math.min(64, Math.round(n.squaresX ?? 16))), m = Math.max(2, Math.min(64, Math.round(n.squaresY ?? 10))), l = a / Math.max(1, i), h = Math.hypot(0.5 * l, 0.5), f = e.width === a && e.height === i;
  for (let b = 0; b < i; b++) {
    const g = i > 1 ? b / (i - 1) : 0;
    for (let S = 0; S < a; S++) {
      const I = a > 1 ? S / (a - 1) : 0, p = (b * a + S) * 4, x = t.data[p] ?? 0, C = t.data[p + 1] ?? 0, $ = t.data[p + 2] ?? 0, _ = t.data[p + 3] ?? 255;
      let R, T, N, D;
      f ? (R = e.data[p] ?? 0, T = e.data[p + 1] ?? 0, N = e.data[p + 2] ?? 0, D = e.data[p + 3] ?? 255) : [R, T, N, D] = et(e, I, g);
      let k = x, v = C, P = $, E = _;
      switch (n.presetId) {
        case "fade": {
          k = x + (R - x) * r, v = C + (T - C) * r, P = $ + (N - $) * r, E = _ + (D - _) * r;
          break;
        }
        case "fadeblack": {
          if (r < 0.5) {
            const M = r * 2;
            k = x * (1 - M), v = C * (1 - M), P = $ * (1 - M), E = _ + (255 - _) * M;
          } else {
            const M = (r - 0.5) * 2;
            k = R * M, v = T * M, P = N * M, E = 255 + (D - 255) * M;
          }
          break;
        }
        case "fadewhite": {
          if (r < 0.5) {
            const M = r * 2;
            k = x + (255 - x) * M, v = C + (255 - C) * M, P = $ + (255 - $) * M, E = _ + (255 - _) * M;
          } else {
            const M = (r - 0.5) * 2;
            k = 255 + (R - 255) * M, v = 255 + (T - 255) * M, P = 255 + (N - 255) * M, E = 255 + (D - 255) * M;
          }
          break;
        }
        case "wipeleft": {
          const M = 1 - r, A = pt(M - c * 0.15, M + c * 0.15, I);
          k = x + (R - x) * A, v = C + (T - C) * A, P = $ + (N - $) * A, E = _ + (D - _) * A;
          break;
        }
        case "wiperight": {
          const M = 1 - pt(r - c * 0.15, r + c * 0.15, I);
          k = x + (R - x) * M, v = C + (T - C) * M, P = $ + (N - $) * M, E = _ + (D - _) * M;
          break;
        }
        case "wipeup": {
          const M = 1 - r, A = pt(M - c * 0.15, M + c * 0.15, g);
          k = x + (R - x) * A, v = C + (T - C) * A, P = $ + (N - $) * A, E = _ + (D - _) * A;
          break;
        }
        case "wipedown": {
          const M = 1 - pt(r - c * 0.15, r + c * 0.15, g);
          k = x + (R - x) * M, v = C + (T - C) * M, P = $ + (N - $) * M, E = _ + (D - _) * M;
          break;
        }
        case "slideleft": {
          const M = I + r;
          [k, v, P, E] = M <= 1 ? et(t, M, g) : et(e, M - 1, g);
          break;
        }
        case "slideright": {
          const M = I - r;
          [k, v, P, E] = M >= 0 ? et(t, M, g) : et(e, M + 1, g);
          break;
        }
        case "circleopen": {
          const M = Math.hypot((I - 0.5) * l, g - 0.5), A = r * (h + c), y = 1 - pt(A - c, A, M);
          k = x + (R - x) * y, v = C + (T - C) * y, P = $ + (N - $) * y, E = _ + (D - _) * y;
          break;
        }
        case "circleclose": {
          const M = Math.hypot((I - 0.5) * l, g - 0.5), A = (1 - r) * (h + c), y = pt(A - c, A, M);
          k = x + (R - x) * y, v = C + (T - C) * y, P = $ + (N - $) * y, E = _ + (D - _) * y;
          break;
        }
        case "pixelize": {
          const M = Math.min(r, 1 - r), A = Math.ceil(M * 20) / 20, y = Math.max(1, Math.floor(u * (1 - A * 0.85))), w = Math.max(1, Math.floor(m * (1 - A * 0.85))), O = (Math.floor(I * y) + 0.5) / y, L = (Math.floor(g * w) + 0.5) / w, F = et(t, O, L), B = et(e, O, L);
          k = F[0] + (B[0] - F[0]) * r, v = F[1] + (B[1] - F[1]) * r, P = F[2] + (B[2] - F[2]) * r, E = F[3] + (B[3] - F[3]) * r;
          break;
        }
        case "radial": {
          const A = (Math.atan2(g - 0.5, I - 0.5) + Math.PI) / (2 * Math.PI), y = 1 - pt(r - c * 0.2, r + c * 0.2, A);
          k = x + (R - x) * y, v = C + (T - C) * y, P = $ + (N - $) * y, E = _ + (D - _) * y;
          break;
        }
        case "crosszoom": {
          const M = pt(0.15, 0.85, r), A = Math.sin(r * Math.PI) * d, y = 0.5 + (I - 0.5) / (1 + A * 1.4), w = 0.5 + (g - 0.5) / (1 + A * 1.4), O = 0.5 + (I - 0.5) * (1 + (1 - r) * d * 0.6), L = 0.5 + (g - 0.5) * (1 + (1 - r) * d * 0.6), F = et(t, y, w), B = et(e, O, L);
          k = F[0] + (B[0] - F[0]) * M, v = F[1] + (B[1] - F[1]) * M, P = F[2] + (B[2] - F[2]) * M, E = F[3] + (B[3] - F[3]) * M;
          break;
        }
      }
      s[p] = ht(k), s[p + 1] = ht(v), s[p + 2] = ht(P), s[p + 3] = ht(E);
    }
  }
  return { width: a, height: i, data: s };
}
class Ye extends Error {
  code;
  nodeIds;
  constructor(e, n, a = []) {
    super(n), this.name = "NodeGraphEvaluationError", this.code = e, this.nodeIds = a;
  }
}
function ci(t) {
  return Number.isFinite(t[0]) && Number.isFinite(t[1]) && Number.isFinite(t[2]);
}
function fl(t) {
  switch (t.kind) {
    case "vfx_glow": {
      const { threshold: e, intensity: n, radius: a, tint: i } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 1 || !Number.isFinite(n) || n < 0 || n > 5 || !Number.isFinite(a) || a < 0 || a > 128 || !ci(i))
        throw new Ye(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_glow) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_chroma_key": {
      const { keyColor: e, similarity: n, smoothness: a, spillSuppression: i } = t.params;
      if (!ci(e) || !Number.isFinite(n) || n < 0 || n > 1 || !Number.isFinite(a) || a < 0 || a > 1 || !Number.isFinite(i) || i < 0 || i > 1)
        throw new Ye(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_chroma_key) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_gaussian_blur": {
      const { radius: e, sigma: n } = t.params;
      if (!Number.isFinite(e) || e < 0 || e > 256 || !Number.isFinite(n) || n <= 0 || n > 128)
        throw new Ye(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_gaussian_blur) has out-of-range parameters`,
          [t.id]
        );
      break;
    }
    case "vfx_transition": {
      const { presetId: e, progress: n, smoothness: a, strength: i } = t.params;
      if (!No.includes(e) || !Number.isFinite(n) || n < 0 || n > 1 || a !== void 0 && (!Number.isFinite(a) || a < 0 || a > 1) || i !== void 0 && (!Number.isFinite(i) || i < 0 || i > 1))
        throw new Ye(
          "INVALID_VFX_PARAMS",
          `Node "${t.id}" (vfx_transition) has invalid transition parameters`,
          [t.id]
        );
      break;
    }
  }
}
function hl(t) {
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
function pl(t) {
  const e = t.toLowerCase();
  return e === "overlay" || e === "b" || e === "in2" || e === "secondary" || e === "foreground";
}
function lo(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const f of t.nodes) {
    if (e.has(f.id))
      throw new Ye(
        "DUPLICATE_NODE_ID",
        `NodeGraph "${t.id}" contains duplicate node id "${f.id}"`,
        [f.id]
      );
    (f.kind === "vfx_glow" || f.kind === "vfx_chroma_key" || f.kind === "vfx_gaussian_blur" || f.kind === "vfx_transition") && fl(f), e.set(f.id, f), f.kind === "output" && n.push(f);
  }
  if (n.length === 0)
    throw new Ye(
      "MISSING_OUTPUT_NODE",
      `NodeGraph "${t.id}" must contain at least one "output" node`
    );
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  for (const f of t.nodes)
    i.set(f.id, []);
  for (const f of t.edges) {
    if (a.has(f.id))
      throw new Ye(
        "DUPLICATE_EDGE_ID",
        `NodeGraph "${t.id}" contains duplicate edge id "${f.id}"`
      );
    if (a.add(f.id), !e.has(f.fromNodeId))
      throw new Ye(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing source node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    if (!e.has(f.toNodeId))
      throw new Ye(
        "MISSING_NODE_REFERENCE",
        `Edge "${f.id}" references missing target node "${f.toNodeId}"`,
        [f.toNodeId]
      );
    if (f.fromNodeId === f.toNodeId)
      throw new Ye(
        "SELF_LOOP",
        `Edge "${f.id}" forms a self-loop on node "${f.fromNodeId}"`,
        [f.fromNodeId]
      );
    const b = i.get(f.toNodeId);
    b && b.push(f);
  }
  const o = Oo(hl(t));
  if (o.hasCycle)
    throw new Ye(
      "CYCLE_DETECTED",
      `NodeGraph "${t.id}" contains a cycle involving nodes: ${o.cycleNodeIds.join(", ")}`,
      o.cycleNodeIds
    );
  const r = [], c = n.find((f) => f.enabled) ?? n[0];
  c.enabled || r.push(
    `Output node "${c.id}" is disabled; output pass will act as passthrough.`
  );
  const d = /* @__PURE__ */ new Set(), u = [c.id];
  for (d.add(c.id); u.length > 0; ) {
    const f = u.shift();
    if (f === void 0) break;
    const b = i.get(f) ?? [];
    for (const g of b)
      d.has(g.fromNodeId) || (d.add(g.fromNodeId), u.push(g.fromNodeId));
  }
  const m = {}, l = [], h = [];
  return o.topologicalOrder.forEach((f, b) => {
    m[f] = b;
    const g = e.get(f);
    if (!g) return;
    const S = i.get(f) ?? [];
    let I = null, p = null;
    const x = [];
    for (const $ of S)
      x.push($.fromNodeId), pl($.toPort) ? p === null && (p = $.fromNodeId) : I === null ? I = $.fromNodeId : p === null && (p = $.fromNodeId);
    const C = d.has(f);
    C ? h.push(f) : r.push(
      `Node "${g.id}" (${g.label}) is not connected to output "${c.id}" and will be skipped.`
    ), l.push({
      index: b,
      node: g,
      shaderKey: g.kind,
      primaryInputNodeId: I,
      secondaryInputNodeId: p,
      inputNodeIds: x,
      reachable: C,
      willExecute: C && g.enabled
    });
  }), {
    graphId: t.id,
    graphName: t.name,
    topologicalOrder: o.topologicalOrder,
    topologicalIndexById: m,
    outputNodeId: c.id,
    reachableNodeIds: h,
    steps: l,
    warnings: r
  };
}
const Oa = {
  supported: !1,
  backend: "canvas2d-fallback",
  adapterLabel: "Canvas2D Software Fallback",
  notice: "WebGPU unavailable — rendering with deterministic Canvas2D / CPU RGBA fallback pipeline."
};
function lt(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}
function Ae(t) {
  const e = Math.round(lt(t) * 255);
  return e <= 0 ? 0 : e >= 255 ? 255 : e;
}
function da(t, e, n) {
  const a = new Uint8ClampedArray(t * e * 4);
  for (let i = 0; i < a.length; i += 4)
    a[i] = n[0], a[i + 1] = n[1], a[i + 2] = n[2], a[i + 3] = n[3];
  return { width: t, height: e, data: a };
}
function vt(t) {
  return {
    width: t.width,
    height: t.height,
    data: new Uint8ClampedArray(t.data)
  };
}
function wd(t, e) {
  const n = da(t, e, [15, 17, 22, 255]);
  for (let a = 0; a < e; a++)
    for (let i = 0; i < t; i++) {
      const o = 22 * (1 - a / e) + 9 * i / t, r = (a * t + i) * 4;
      n.data[r] = 15 + o, n.data[r + 1] = 17 + o, n.data[r + 2] = 22 + o;
    }
  return n;
}
function gl(t, e, n, a) {
  const i = Math.pow(2, a.exposure);
  let o = t * i, r = e * i, s = n * i;
  const c = a.temperature / 100, d = a.tint / 100;
  o *= 1 + c * 0.25 + d * 0.08, r *= 1 - d * 0.22, s *= 1 - c * 0.25 + d * 0.08, o = Math.max(0, o * a.gain[0] + a.lift[0]), r = Math.max(0, r * a.gain[1] + a.lift[1]), s = Math.max(0, s * a.gain[2] + a.lift[2]);
  const u = 1 / Math.max(0.05, a.gamma[0]), m = 1 / Math.max(0.05, a.gamma[1]), l = 1 / Math.max(0.05, a.gamma[2]);
  if (o = Math.pow(o, u), r = Math.pow(r, m), s = Math.pow(s, l), a.shadows !== 0 || a.highlights !== 0) {
    const f = lt(0.2126 * o + 0.7152 * r + 0.0722 * s), b = (1 - f) * (1 - f), g = f * f, S = a.shadows * 0.35 * b + a.highlights * 0.35 * g;
    o += S, r += S, s += S;
  }
  o = (o - 0.5) * a.contrast + 0.5, r = (r - 0.5) * a.contrast + 0.5, s = (s - 0.5) * a.contrast + 0.5;
  const h = 0.2126 * o + 0.7152 * r + 0.0722 * s;
  return o = h + (o - h) * a.saturation, r = h + (r - h) * a.saturation, s = h + (s - h) * a.saturation, [lt(o), lt(r), lt(s)];
}
function bl(t, e) {
  const n = new Uint8ClampedArray(t.data.length);
  for (let a = 0; a < t.data.length; a += 4) {
    const i = (t.data[a] ?? 0) / 255, o = (t.data[a + 1] ?? 0) / 255, r = (t.data[a + 2] ?? 0) / 255, [s, c, d] = gl(i, o, r, e);
    n[a] = Ae(s), n[a + 1] = Ae(c), n[a + 2] = Ae(d), n[a + 3] = t.data[a + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: n };
}
function vl(t, e, n) {
  const a = lt(n);
  if (a <= 0)
    return vt(t);
  const i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, [d, u, m] = ll(e, r, s, c);
    i[o] = Ae(r + (d - r) * a), i[o + 1] = Ae(s + (u - s) * a), i[o + 2] = Ae(c + (m - c) * a), i[o + 3] = t.data[o + 3] ?? 255;
  }
  return { width: t.width, height: t.height, data: i };
}
function yl(t, e) {
  const { width: n, height: a } = t, i = new Uint8ClampedArray(t.data.length), o = n * 0.5, r = a * 0.5, s = -e.rotationDeg * Math.PI / 180, c = Math.cos(s), d = Math.sin(s), u = Math.abs(e.scaleX) > 1e-5 ? 1 / e.scaleX : 0, m = Math.abs(e.scaleY) > 1e-5 ? 1 / e.scaleY : 0, l = lt(e.opacity);
  for (let h = 0; h < a; h++)
    for (let f = 0; f < n; f++) {
      const b = f - o - e.translateX, g = h - r - e.translateY, S = b * c - g * d, I = b * d + g * c, p = S * u + o, x = I * m + r, C = (h * n + f) * 4;
      if (p < 0 || x < 0 || p >= n || x >= a || u === 0 || m === 0) {
        i[C] = 0, i[C + 1] = 0, i[C + 2] = 0, i[C + 3] = 0;
        continue;
      }
      const $ = Math.floor(p), _ = Math.floor(x), R = Math.min(n - 1, $ + 1), T = Math.min(a - 1, _ + 1), N = p - $, D = x - _, k = (_ * n + $) * 4, v = (_ * n + R) * 4, P = (T * n + $) * 4, E = (T * n + R) * 4;
      for (let M = 0; M < 4; M++) {
        const A = t.data[k + M] ?? 0, y = t.data[v + M] ?? 0, w = t.data[P + M] ?? 0, O = t.data[E + M] ?? 0, L = A + (y - A) * N, F = w + (O - w) * N, B = L + (F - L) * D;
        i[C + M] = Math.round(M === 3 ? B * l : B);
      }
    }
  return { width: n, height: a, data: i };
}
function Xn(t, e, n) {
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
function Ml(t, e, n, a) {
  const { width: i, height: o } = t, r = new Uint8ClampedArray(t.data.length), s = lt(a);
  for (let c = 0; c < o; c++) {
    const d = Math.min(e.height - 1, Math.floor(c / Math.max(1, o) * e.height));
    for (let u = 0; u < i; u++) {
      const m = Math.min(e.width - 1, Math.floor(u / Math.max(1, i) * e.width)), l = (c * i + u) * 4, h = (d * e.width + m) * 4, f = (t.data[l] ?? 0) / 255, b = (t.data[l + 1] ?? 0) / 255, g = (t.data[l + 2] ?? 0) / 255, S = (t.data[l + 3] ?? 255) / 255, I = (e.data[h] ?? 0) / 255, p = (e.data[h + 1] ?? 0) / 255, x = (e.data[h + 2] ?? 0) / 255, C = (e.data[h + 3] ?? 255) / 255 * s, $ = Xn(f, I, n), _ = Xn(b, p, n), R = Xn(g, x, n);
      r[l] = Ae(f + ($ - f) * C), r[l + 1] = Ae(b + (_ - b) * C), r[l + 2] = Ae(g + (R - g) * C), r[l + 3] = Ae(Math.min(1, S + C * (1 - S)));
    }
  }
  return { width: i, height: o, data: r };
}
function xl(t, e) {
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
function fn(t, e, n) {
  const { width: a, height: i } = t, o = new Uint8ClampedArray(t.data.length), r = e.length - 1 >> 1;
  for (let s = 0; s < i; s++)
    for (let c = 0; c < a; c++) {
      let d = 0, u = 0, m = 0, l = 0;
      for (let f = -r; f <= r; f++) {
        const b = e[f + r] ?? 0, g = n ? Math.min(a - 1, Math.max(0, c + f)) : c, I = ((n ? s : Math.min(i - 1, Math.max(0, s + f))) * a + g) * 4;
        d += (t.data[I] ?? 0) * b, u += (t.data[I + 1] ?? 0) * b, m += (t.data[I + 2] ?? 0) * b, l += (t.data[I + 3] ?? 0) * b;
      }
      const h = (s * a + c) * 4;
      o[h] = Math.round(d), o[h + 1] = Math.round(u), o[h + 2] = Math.round(m), o[h + 3] = Math.round(l);
    }
  return { width: a, height: i, data: o };
}
function ua(t, e) {
  if (e.radius <= 0)
    return vt(t);
  const n = xl(e.radius, e.sigma);
  if (e.direction === "horizontal")
    return fn(t, n, !0);
  if (e.direction === "vertical")
    return fn(t, n, !1);
  const a = fn(t, n, !0);
  return fn(a, n, !1);
}
function kl(t, e) {
  if (e.intensity <= 0 || e.radius <= 0)
    return vt(t);
  const n = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    const r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255, d = 0.2126 * r + 0.7152 * s + 0.0722 * c;
    if (d > e.threshold) {
      const u = (d - e.threshold) / Math.max(1e-3, 1 - e.threshold);
      n[o] = Ae(r * u * e.tint[0]), n[o + 1] = Ae(s * u * e.tint[1]), n[o + 2] = Ae(c * u * e.tint[2]), n[o + 3] = 255;
    } else
      n[o] = 0, n[o + 1] = 0, n[o + 2] = 0, n[o + 3] = 255;
  }
  const a = ua(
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
function li(t, e, n) {
  const a = -0.168736 * t - 0.331264 * e + 0.5 * n, i = 0.5 * t - 0.418688 * e - 0.081312 * n;
  return [a, i];
}
function Il(t, e, n) {
  const a = Math.max(1e-5, e - t), i = lt((n - t) / a);
  return i * i * (3 - 2 * i);
}
function _l(t, e) {
  const [n, a] = li(
    e.keyColor[0],
    e.keyColor[1],
    e.keyColor[2]
  ), i = new Uint8ClampedArray(t.data.length);
  for (let o = 0; o < t.data.length; o += 4) {
    let r = (t.data[o] ?? 0) / 255, s = (t.data[o + 1] ?? 0) / 255, c = (t.data[o + 2] ?? 0) / 255;
    const d = (t.data[o + 3] ?? 255) / 255, [u, m] = li(r, s, c), l = Math.hypot(u - n, m - a), h = Il(
      e.similarity,
      e.similarity + Math.max(1e-3, e.smoothness),
      l
    );
    if (e.spillSuppression > 0) {
      const f = (1 - h) * e.spillSuppression;
      if (e.keyColor[1] >= e.keyColor[2]) {
        const b = (r + c) * 0.5;
        s > b && (s = s - (s - b) * f);
      } else {
        const b = (r + s) * 0.5;
        c > b && (c = c - (c - b) * f);
      }
    }
    i[o] = Ae(r), i[o + 1] = Ae(s), i[o + 2] = Ae(c), i[o + 3] = Ae(d * h);
  }
  return { width: t.width, height: t.height, data: i };
}
function ma(t, e = Oa) {
  const n = Date.now(), a = lo(t.graph), i = /* @__PURE__ */ new Map();
  for (const d of t.luts ?? [])
    i.set(d.id, d);
  const o = /* @__PURE__ */ new Map(), r = [], s = [];
  for (const d of a.steps) {
    if (!d.reachable) {
      s.push(d.node.id);
      continue;
    }
    const u = d.primaryInputNodeId !== null ? o.get(d.primaryInputNodeId) ?? t.sourceFrame : t.sourceFrame;
    if (!d.willExecute) {
      o.set(d.node.id, vt(u)), s.push(d.node.id);
      continue;
    }
    r.push(d.node.id);
    const { node: m } = d;
    switch (m.kind) {
      case "input": {
        const l = t.secondarySources?.[m.params.sourceSlot] ?? t.sourceFrame;
        o.set(d.node.id, vt(l));
        break;
      }
      case "color_grade": {
        o.set(d.node.id, bl(u, m.params));
        break;
      }
      case "lut_3d": {
        const l = m.params.lutId !== null ? i.get(m.params.lutId) : void 0;
        l ? o.set(
          d.node.id,
          vl(u, l, m.params.intensity)
        ) : o.set(d.node.id, vt(u));
        break;
      }
      case "transform": {
        o.set(d.node.id, yl(u, m.params));
        break;
      }
      case "blend": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? u : u;
        o.set(
          d.node.id,
          Ml(u, l, m.params.mode, m.params.opacity)
        );
        break;
      }
      case "blur": {
        o.set(
          d.node.id,
          ua(u, {
            radius: m.params.radius,
            sigma: Math.max(0.5, m.params.radius * 0.5),
            direction: m.params.direction
          })
        );
        break;
      }
      case "vfx_gaussian_blur": {
        o.set(d.node.id, ua(u, m.params));
        break;
      }
      case "vfx_glow": {
        o.set(d.node.id, kl(u, m.params));
        break;
      }
      case "vfx_chroma_key": {
        o.set(d.node.id, _l(u, m.params));
        break;
      }
      case "vfx_transition": {
        const l = d.secondaryInputNodeId !== null ? o.get(d.secondaryInputNodeId) ?? t.secondarySources?.secondary ?? da(u.width, u.height, [0, 0, 0, 255]) : t.secondarySources?.secondary ?? da(u.width, u.height, [0, 0, 0, 255]);
        o.set(
          d.node.id,
          ml(u, l, m.params)
        );
        break;
      }
      case "output": {
        o.set(d.node.id, vt(u));
        break;
      }
    }
  }
  return {
    frame: o.get(a.outputNodeId) ?? vt(t.sourceFrame),
    plan: a,
    executedPassIds: r,
    skippedPassIds: s,
    capability: e,
    renderTimeMs: Math.max(0, Date.now() - n)
  };
}
class Sl {
  canvas = null;
  capability;
  constructor(e = Oa) {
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
    const n = ma(e, this.capability);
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
const jt = (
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
), wl = (
  /* wgsl */
  `
${jt}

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
), Tl = (
  /* wgsl */
  `
${jt}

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
), El = (
  /* wgsl */
  `
${jt}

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
), Al = (
  /* wgsl */
  `
${jt}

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
), Cl = (
  /* wgsl */
  `
${jt}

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
), Rl = (
  /* wgsl */
  `
${jt}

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
function Ol(t) {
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
function Nl(t, e) {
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
function uo() {
  return globalThis.navigator ?? null;
}
function $l(t, e) {
  const n = [t?.description, t?.vendor, t?.architecture, t?.device].map((i) => i?.trim()).filter((i) => !!i), a = [...new Set(n)];
  return a.length > 0 ? e ? `${a.join(" · ")} (Fallback Adapter)` : a.join(" · ") : e ? "WebGPU Software Adapter" : "WebGPU Hardware Adapter";
}
async function Pl(t = {}) {
  const e = t.navigatorOverride !== void 0 ? t.navigatorOverride : uo();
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
    const i = $l(a, n.isFallbackAdapter);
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
function St(t, e, n, a) {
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
function Fl(t) {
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
class Td {
  capability = {
    supported: !1,
    backend: "uninitialized",
    adapterLabel: "Uninitialized",
    notice: "Compositor renderer not yet initialized."
  };
  gpuResources = null;
  fallbackRenderer = new Sl(Oa);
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
    const i = () => this.disposed || this.initEpoch !== a, o = (d) => {
      this.capability = d, this.initializing = !1, this.fallbackRenderer.setCapability(d), this.fallbackRenderer.attachCanvas(e ?? null);
      const u = this.pendingFrame;
      return this.pendingFrame = null, u && this.fallbackRenderer.renderFrame(u), this.capability;
    }, r = await Pl(n);
    if (i())
      return this.capability;
    if (!r.supported)
      return o(r);
    const s = n.navigatorOverride !== void 0 ? n.navigatorOverride : uo();
    if (!e || !s?.gpu)
      return o({
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: "WebGPU adapter detected, but no WebGPU-capable canvas surface was supplied — using Canvas2D fallback."
      });
    let c = null;
    try {
      const d = await s.gpu.requestAdapter({
        powerPreference: n.powerPreference ?? "high-performance"
      });
      if (i())
        return this.capability;
      if (!d)
        throw new Error("GPUAdapter unavailable during initialization");
      const u = await d.requestDevice({ label: "ovs-webgpu-compositor" });
      if (i())
        return u.destroy?.(), this.capability;
      c = u;
      const m = e.getContext("webgpu");
      if (!m)
        throw new Error('canvas.getContext("webgpu") returned null');
      const l = s.gpu.getPreferredCanvasFormat?.() ?? "bgra8unorm";
      m.configure({
        device: u,
        format: l,
        alphaMode: "opaque"
      });
      const h = St(
        u,
        "ovs-color-grade",
        wl,
        l
      ), f = St(u, "ovs-lut-3d", Tl, l), b = St(
        u,
        "ovs-transform-blend",
        El,
        l
      ), g = St(u, "ovs-blur", Al, l), S = St(u, "ovs-vfx-glow", Cl, l), I = St(
        u,
        "ovs-vfx-chroma-key",
        Rl,
        l
      ), p = St(
        u,
        "ovs-vfx-transition",
        so,
        l
      ), x = u.createSampler({
        label: "ovs-linear-clamp-sampler",
        addressModeU: "clamp-to-edge",
        addressModeV: "clamp-to-edge",
        addressModeW: "clamp-to-edge",
        magFilter: "linear",
        minFilter: "linear"
      });
      this.gpuResources = {
        adapter: d,
        device: u,
        context: m,
        format: l,
        linearSampler: x,
        colorGradePipeline: h,
        lut3dPipeline: f,
        transformBlendPipeline: b,
        blurPipeline: g,
        vfxGlowPipeline: S,
        vfxChromaKeyPipeline: I,
        vfxTransitionPipeline: p,
        lutTextureCache: /* @__PURE__ */ new Map()
      }, this.capability = r, this.initializing = !1;
      const C = this.pendingFrame;
      return this.pendingFrame = null, C && this.renderFrame(C), this.capability;
    } catch (d) {
      if (c && (c.destroy?.(), c = null), i())
        return this.capability;
      const u = d instanceof Error ? d.message : String(d);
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
      usage: Pt.TEXTURE_BINDING | Pt.COPY_DST
    }), r = dl(n);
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
      usage: si.UNIFORM | si.COPY_DST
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
      return this.pendingFrame = e, ma(e, this.capability);
    if (!this.gpuResources)
      return this.fallbackRenderer.renderFrame(e);
    const n = Date.now(), a = this.gpuResources, i = lo(e.graph), o = ma(e, this.capability), r = [], s = [], c = (d, u) => {
      const m = a.device.createTexture({
        label: d,
        dimension: "2d",
        size: { width: u.width, height: u.height, depthOrArrayLayers: 1 },
        format: "rgba8unorm",
        usage: Pt.TEXTURE_BINDING | Pt.COPY_DST
      });
      return r.push(m), a.device.queue.writeTexture(
        { texture: m },
        u.data,
        { bytesPerRow: u.width * 4, rowsPerImage: u.height },
        { width: u.width, height: u.height, depthOrArrayLayers: 1 }
      ), m;
    };
    try {
      const { width: d, height: u } = e.sourceFrame, m = c("ovs-source-primary", e.sourceFrame), l = /* @__PURE__ */ new Map();
      if (l.set("primary", m), e.secondarySources)
        for (const [T, N] of Object.entries(e.secondarySources))
          l.set(T, c(`ovs-source-${T}`, N));
      let h = null;
      const f = () => (h || (h = c("ovs-transparent-1x1", {
        width: 1,
        height: 1,
        data: new Uint8ClampedArray([0, 0, 0, 0])
      })), h), b = /* @__PURE__ */ new Map();
      for (const T of e.luts ?? [])
        b.set(T.id, T);
      const g = (T) => {
        const N = a.device.createTexture({
          label: T,
          dimension: "2d",
          size: { width: d, height: u, depthOrArrayLayers: 1 },
          format: a.format,
          usage: Pt.RENDER_ATTACHMENT | Pt.TEXTURE_BINDING
        });
        return r.push(N), N;
      }, S = a.device.createCommandEncoder({ label: "ovs-frame-encoder" }), I = a.context.getCurrentTexture().createView(), p = /* @__PURE__ */ new Map(), x = i.steps.filter(
        (T) => T.willExecute && T.node.kind !== "input" && T.node.kind !== "output"
      ), C = x.length > 0 ? x[x.length - 1].node.id : null, $ = (T, N) => {
        for (let D = N + 1; D < i.steps.length; D++) {
          const k = i.steps[D];
          if (!(!k || !k.reachable || k.node.kind === "output") && (k.primaryInputNodeId === T || k.secondaryInputNodeId === T))
            return !0;
        }
        return !1;
      }, _ = (T, N, D) => {
        const k = this.createUniformBuffer(
          a.device,
          `ovs-u-identity-${T}`,
          new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
        );
        s.push(k);
        const v = a.device.createBindGroup({
          label: `ovs-bg-identity-${T}`,
          layout: a.colorGradePipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: a.linearSampler },
            { binding: 1, resource: N.createView() },
            { binding: 2, resource: { buffer: k } }
          ]
        }), P = S.beginRenderPass({
          label: `ovs-pass-identity-${T}`,
          colorAttachments: [
            {
              view: D,
              loadOp: "clear",
              storeOp: "store",
              clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
            }
          ]
        });
        P.setPipeline(a.colorGradePipeline), P.setBindGroup(0, v), P.draw(3, 1, 0, 0), P.end();
      };
      let R = !1;
      for (let T = 0; T < i.steps.length; T++) {
        const N = i.steps[T];
        if (!N.reachable) continue;
        const D = N.primaryInputNodeId !== null ? p.get(N.primaryInputNodeId) ?? m : m, k = N.secondaryInputNodeId !== null ? p.get(N.secondaryInputNodeId) ?? D : D;
        if (!N.willExecute) {
          p.set(N.node.id, D);
          continue;
        }
        const { node: v } = N;
        if (v.kind === "input") {
          const y = l.get(v.params.sourceSlot) ?? m;
          p.set(v.id, y);
          continue;
        }
        if (v.kind === "output") {
          p.set(v.id, D);
          continue;
        }
        const P = v.id === C && !$(v.id, T), E = P ? null : g(`ovs-node-${v.id}`), M = E ? E.createView() : I;
        if (P && (R = !0), v.kind === "blur" || v.kind === "vfx_gaussian_blur") {
          const y = v.params.radius, w = v.kind === "vfx_gaussian_blur" ? v.params.sigma : Math.max(0.5, v.params.radius * 0.5), O = (L, F, B, V, J) => {
            const K = this.createUniformBuffer(
              a.device,
              `ovs-u-blur-${L}`,
              new Float32Array([V, J, y, w])
            );
            s.push(K);
            const ge = a.device.createBindGroup({
              label: `ovs-bg-blur-${L}`,
              layout: a.blurPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: F.createView() },
                { binding: 2, resource: { buffer: K } }
              ]
            }), z = S.beginRenderPass({
              label: `ovs-pass-blur-${L}`,
              colorAttachments: [
                {
                  view: B,
                  loadOp: "clear",
                  storeOp: "store",
                  clearValue: { r: 0.04, g: 0.05, b: 0.07, a: 1 }
                }
              ]
            });
            z.setPipeline(a.blurPipeline), z.setBindGroup(0, ge), z.draw(3, 1, 0, 0), z.end();
          };
          if (v.params.direction === "both" && y > 0) {
            const L = g(`ovs-blur-h-${v.id}`);
            O(`${v.id}-h`, D, L.createView(), 1 / Math.max(1, d), 0), O(`${v.id}-v`, L, M, 0, 1 / Math.max(1, u));
          } else {
            const L = v.params.direction === "vertical" ? 0 : 1 / Math.max(1, d), F = v.params.direction === "horizontal" ? 0 : 1 / Math.max(1, u);
            O(v.id, D, M, L, F);
          }
          E && p.set(v.id, E);
          continue;
        }
        const A = S.beginRenderPass({
          label: `ovs-pass-${v.id}`,
          colorAttachments: [
            {
              view: M,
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
            Ol(v.params)
          );
          s.push(y);
          const w = a.device.createBindGroup({
            label: `ovs-bg-grade-${v.id}`,
            layout: a.colorGradePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: D.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          A.setPipeline(a.colorGradePipeline), A.setBindGroup(0, w), A.draw(3, 1, 0, 0);
        } else if (v.kind === "lut_3d") {
          const y = v.params.lutId ? b.get(v.params.lutId) : void 0;
          if (y) {
            const w = this.getOrUploadLutTexture(a, y), O = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-${v.id}`,
              Nl(y, v.params.intensity)
            );
            s.push(O);
            const L = a.device.createBindGroup({
              label: `ovs-bg-lut-${v.id}`,
              layout: a.lut3dPipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: D.createView() },
                { binding: 2, resource: a.linearSampler },
                { binding: 3, resource: w.createView({ dimension: "3d" }) },
                { binding: 4, resource: { buffer: O } }
              ]
            });
            A.setPipeline(a.lut3dPipeline), A.setBindGroup(0, L), A.draw(3, 1, 0, 0);
          } else {
            const w = this.createUniformBuffer(
              a.device,
              `ovs-u-lut-passthrough-${v.id}`,
              new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0])
            );
            s.push(w);
            const O = a.device.createBindGroup({
              label: `ovs-bg-lut-passthrough-${v.id}`,
              layout: a.colorGradePipeline.getBindGroupLayout(0),
              entries: [
                { binding: 0, resource: a.linearSampler },
                { binding: 1, resource: D.createView() },
                { binding: 2, resource: { buffer: w } }
              ]
            });
            A.setPipeline(a.colorGradePipeline), A.setBindGroup(0, O), A.draw(3, 1, 0, 0);
          }
        } else if (v.kind === "transform") {
          const y = new Float32Array([
            v.params.translateX / Math.max(1, d),
            v.params.translateY / Math.max(1, u),
            v.params.scaleX,
            v.params.scaleY,
            v.params.rotationDeg * Math.PI / 180,
            v.params.opacity,
            -1,
            // transform-only mode: transparent empty background, no baseTex bleed
            d / Math.max(1, u)
          ]), w = this.createUniformBuffer(
            a.device,
            `ovs-u-xform-${v.id}`,
            y
          );
          s.push(w);
          const O = a.device.createBindGroup({
            label: `ovs-bg-xform-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: f().createView() },
              { binding: 2, resource: D.createView() },
              { binding: 3, resource: { buffer: w } }
            ]
          });
          A.setPipeline(a.transformBlendPipeline), A.setBindGroup(0, O), A.draw(3, 1, 0, 0);
        } else if (v.kind === "blend") {
          const y = new Float32Array([
            0,
            0,
            1,
            1,
            0,
            v.params.opacity,
            Fl(v.params.mode),
            d / Math.max(1, u)
          ]), w = this.createUniformBuffer(
            a.device,
            `ovs-u-blend-${v.id}`,
            y
          );
          s.push(w);
          const O = a.device.createBindGroup({
            label: `ovs-bg-blend-${v.id}`,
            layout: a.transformBlendPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: D.createView() },
              { binding: 2, resource: k.createView() },
              { binding: 3, resource: { buffer: w } }
            ]
          });
          A.setPipeline(a.transformBlendPipeline), A.setBindGroup(0, O), A.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_glow") {
          const y = this.createUniformBuffer(
            a.device,
            `ovs-u-glow-${v.id}`,
            new Float32Array([
              v.params.threshold,
              v.params.intensity,
              v.params.radius,
              1 / Math.max(1, Math.min(d, u)),
              v.params.tint[0],
              v.params.tint[1],
              v.params.tint[2],
              d / Math.max(1, u)
            ])
          );
          s.push(y);
          const w = a.device.createBindGroup({
            label: `ovs-bg-glow-${v.id}`,
            layout: a.vfxGlowPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: D.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          A.setPipeline(a.vfxGlowPipeline), A.setBindGroup(0, w), A.draw(3, 1, 0, 0);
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
          const w = a.device.createBindGroup({
            label: `ovs-bg-chroma-${v.id}`,
            layout: a.vfxChromaKeyPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: D.createView() },
              { binding: 2, resource: { buffer: y } }
            ]
          });
          A.setPipeline(a.vfxChromaKeyPipeline), A.setBindGroup(0, w), A.draw(3, 1, 0, 0);
        } else if (v.kind === "vfx_transition") {
          const y = vi(v.params.presetId), w = co(
            v.params.progress,
            v.params.easing ?? "linear"
          ), O = this.createUniformBuffer(
            a.device,
            `ovs-u-transition-${v.id}`,
            new Float32Array([
              w,
              y.wgslIndex,
              v.params.smoothness ?? 0.25,
              v.params.strength ?? 0.4,
              v.params.squaresX ?? 16,
              v.params.squaresY ?? 10,
              d / Math.max(1, u),
              0
            ])
          );
          s.push(O);
          const L = a.device.createBindGroup({
            label: `ovs-bg-transition-${v.id}`,
            layout: a.vfxTransitionPipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: a.linearSampler },
              { binding: 1, resource: D.createView() },
              { binding: 2, resource: k.createView() },
              { binding: 3, resource: { buffer: O } }
            ]
          });
          A.setPipeline(a.vfxTransitionPipeline), A.setBindGroup(0, L), A.draw(3, 1, 0, 0);
        }
        A.end(), E && p.set(v.id, E);
      }
      if (!R) {
        const T = p.get(i.outputNodeId) ?? m;
        _(i.outputNodeId, T, I);
      }
      a.device.queue.submit([S.finish()]);
      for (const T of r)
        T.destroy();
      for (const T of s)
        T.destroy();
      return {
        ...o,
        capability: this.capability,
        renderTimeMs: Math.max(0, Date.now() - n)
      };
    } catch (d) {
      for (const h of r)
        h.destroy();
      for (const h of s)
        h.destroy();
      const u = d instanceof Error ? d.message : String(d), m = this.attachedCanvas;
      this.releaseGpuResources();
      const l = {
        supported: !1,
        backend: "canvas2d-fallback",
        adapterLabel: "Canvas2D Software Fallback",
        notice: `WebGPU render pass failed (${u}) — switched to Canvas2D fallback.`
      };
      return this.capability = l, this.fallbackRenderer.setCapability(l), this.fallbackRenderer.attachCanvas(m), this.fallbackRenderer.renderFrame(e);
    }
  }
  dispose() {
    this.initEpoch += 1, this.disposed = !0, this.initializing = !1, this.pendingFrame = null, this.attachedCanvas = null, this.releaseGpuResources(), this.fallbackRenderer.dispose();
  }
}
export {
  fd as $,
  Kl as A,
  cc as B,
  Oa as C,
  Xa as D,
  hd as E,
  Kt as F,
  W as G,
  pd as H,
  vd as I,
  gd as J,
  bd as K,
  xd as L,
  Ma as M,
  Ye as N,
  od as O,
  ka as P,
  Ta as Q,
  Ki as R,
  nd as S,
  G as T,
  ad as U,
  td as V,
  Td as W,
  Qc as X,
  tl as Y,
  md as Z,
  il as _,
  wd as a,
  Jl as a0,
  Ql as a1,
  ed as a2,
  Br as a3,
  Yl as a4,
  _d as a5,
  yd as a6,
  Md as a7,
  kd as a8,
  Id as a9,
  Xr as aa,
  zl as ab,
  jl as ac,
  Wl as ad,
  da as b,
  Sd as c,
  qr as d,
  lo as e,
  Bi as f,
  Kr as g,
  ql as h,
  Bl as i,
  Gl as j,
  Xl as k,
  Vl as l,
  Hl as m,
  ns as n,
  ya as o,
  Pl as p,
  ud as q,
  ma as r,
  dd as s,
  cd as t,
  sd as u,
  ld as v,
  rd as w,
  kr as x,
  Zl as y,
  id as z
};
